"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { arcadeIconKinds, getApplicationIcon } from "@/lib/iconIdentity";
import type { Locale } from "@/lib/i18n";
import { ClassicModuleLoading, PixelIcon, TranslationBoundary, translateText } from "./DesktopPresentation";
import { System7Icon } from "./System7Icon";
import type { AppId, ArcadeGameId } from "./SystemSevenDesktop";

const SnakeGame = dynamic(
  () => import("@/components/ArcadeClassicGames").then((module) => module.SnakeGame),
  { loading: ClassicModuleLoading },
);

const BrickBreakerGame = dynamic(
  () => import("@/components/ArcadeClassicGames").then((module) => module.BrickBreakerGame),
  { loading: ClassicModuleLoading },
);

const HplcPeakDock = dynamic(() => import("@/components/HplcPeakDock"), {
  loading: ClassicModuleLoading,
});

function localiseGameMessage(locale: Locale, message: string): string {
  if (locale === "en-GB" || locale === "en-US") return translateText(locale, message);
  const lengthMatch = message.match(/^Please enter exactly (\d+) letters\.$/);
  if (lengthMatch) return locale === "zh-CN" ? `请输入恰好 ${lengthMatch[1]} 个字母。` : `請輸入恰好 ${lengthMatch[1]} 個字母。`;
  const attemptMatch = message.match(/^(\d+) attempts? remaining\.$/);
  if (attemptMatch) return locale === "zh-CN" ? `还剩 ${attemptMatch[1]} 次机会。` : `還剩 ${attemptMatch[1]} 次機會。`;
  const answerMatch = message.match(/^The answer was ([A-Z]+)\. (.+)$/);
  if (answerMatch) {
    const prefix = locale === "zh-CN" ? `答案是 ${answerMatch[1]}。` : `答案是 ${answerMatch[1]}。`;
    return `${prefix}${translateText(locale, answerMatch[2])}`;
  }
  return translateText(locale, message);
}

type MineCell = {
  mine: boolean;
  revealed: boolean;
  flagged: boolean;
  adjacent: number;
};

type MineRound = {
  seed: number;
  cells: MineCell[];
  status: "playing" | "won" | "lost";
};

const MINEFIELD_SIZE = 8;
const MINE_COUNT = 10;

function mineCellLabel(locale: Locale, cell: MineCell, index: number) {
  if (locale === "zh-CN") {
    if (cell.flagged && !cell.revealed) return `格子 ${index + 1}，已标记`;
    if (!cell.revealed) return `格子 ${index + 1}，未揭开`;
    if (cell.mine) return `格子 ${index + 1}，地雷`;
    return cell.adjacent
      ? `格子 ${index + 1}，相邻 ${cell.adjacent} 枚地雷`
      : `格子 ${index + 1}，已揭开，无相邻地雷`;
  }
  if (locale === "zh-TW") {
    if (cell.flagged && !cell.revealed) return `格子 ${index + 1}，已標記`;
    if (!cell.revealed) return `格子 ${index + 1}，未揭開`;
    if (cell.mine) return `格子 ${index + 1}，地雷`;
    return cell.adjacent
      ? `格子 ${index + 1}，相鄰 ${cell.adjacent} 顆地雷`
      : `格子 ${index + 1}，已揭開，無相鄰地雷`;
  }
  if (cell.flagged && !cell.revealed) return `Cell ${index + 1}, flagged`;
  if (!cell.revealed) return `Cell ${index + 1}, hidden`;
  if (cell.mine) return `Cell ${index + 1}, mine`;
  return cell.adjacent
    ? `Cell ${index + 1}, ${cell.adjacent} adjacent mines`
    : `Cell ${index + 1}, revealed, no adjacent mines`;
}

function seededRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => ((value = (value * 16807) % 2147483647) - 1) / 2147483646;
}

function mineNeighbours(index: number) {
  const row = Math.floor(index / MINEFIELD_SIZE);
  const column = index % MINEFIELD_SIZE;
  const neighbours: number[] = [];
  for (let y = -1; y <= 1; y += 1) {
    for (let x = -1; x <= 1; x += 1) {
      if (x === 0 && y === 0) continue;
      const nextRow = row + y;
      const nextColumn = column + x;
      if (nextRow >= 0 && nextRow < MINEFIELD_SIZE && nextColumn >= 0 && nextColumn < MINEFIELD_SIZE) {
        neighbours.push(nextRow * MINEFIELD_SIZE + nextColumn);
      }
    }
  }
  return neighbours;
}

function createMineRound(seed: number): MineRound {
  const cells = Array.from({ length: MINEFIELD_SIZE ** 2 }, () => ({ mine: false, revealed: false, flagged: false, adjacent: 0 }));
  return { seed, cells, status: "playing" };
}

function createMinefield(seed: number, firstIndex: number): MineCell[] {
  // Mix nearby field seeds before the generator's first draw. Small sequential
  // seeds otherwise put their first mine in the same corner for many rounds.
  const mixedSeed = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
  const random = seededRandom(mixedSeed);
  // Keep the opening square blank so the first reveal always spreads.
  const safe = new Set([firstIndex, ...mineNeighbours(firstIndex)]);
  const mines = new Set<number>();
  while (mines.size < MINE_COUNT) {
    const index = Math.floor(random() * MINEFIELD_SIZE ** 2);
    if (!safe.has(index)) mines.add(index);
  }

  return Array.from({ length: MINEFIELD_SIZE ** 2 }, (_, index) => {
    const adjacent = mineNeighbours(index).filter((neighbour) => mines.has(neighbour)).length;
    return { mine: mines.has(index), revealed: false, flagged: false, adjacent };
  });
}

function revealMineCell(round: MineRound, index: number): MineRound {
  const { cells, seed, status } = round;
  if (status !== "playing" || cells[index].revealed || cells[index].flagged) return round;

  const next = cells.some((cell) => cell.revealed)
    ? cells.map((cell) => ({ ...cell }))
    : createMinefield(seed, index).map((cell, cellIndex) => ({ ...cell, flagged: cells[cellIndex].flagged }));
  if (next[index].mine) {
    next.forEach((cell) => { if (cell.mine) cell.revealed = true; });
    return { ...round, cells: next, status: "lost" };
  }

  const pending = [index];
  const visited = new Set([index]);
  while (pending.length) {
    const current = pending.pop()!;
    next[current].revealed = true;
    if (next[current].adjacent !== 0) continue;
    for (const neighbour of mineNeighbours(current)) {
      if (visited.has(neighbour) || next[neighbour].mine || next[neighbour].flagged) continue;
      visited.add(neighbour);
      pending.push(neighbour);
    }
  }
  const won = next.every((cell) => cell.mine || cell.revealed);
  return { ...round, cells: next, status: won ? "won" : "playing" };
}

function createPuzzle(seed = 1991) {
  const random = seededRandom(seed);
  const tiles = Array.from({ length: 16 }, (_, index) => (index + 1) % 16);
  let blank = 15;
  for (let move = 0; move < 180; move += 1) {
    const row = Math.floor(blank / 4);
    const column = blank % 4;
    const neighbours = [
      row > 0 ? blank - 4 : -1,
      row < 3 ? blank + 4 : -1,
      column > 0 ? blank - 1 : -1,
      column < 3 ? blank + 1 : -1,
    ].filter((index) => index >= 0);
    const next = neighbours[Math.floor(random() * neighbours.length)];
    [tiles[blank], tiles[next]] = [tiles[next], tiles[blank]];
    blank = next;
  }
  return tiles;
}

const SAM_WORDS = [
  { answer: "COVERD", clue: "My recruitment intelligence startup.", fact: "COVERD connects to existing ATS workflows, reviews applications across specialist dimensions and keeps recruiters responsible for the decision." },
  { answer: "PFIZER", clue: "Where I worked on a private enterprise product.", fact: "At Pfizer, I delivered GROWMAT; its external showcase is public while live data and source remain private." },
  { answer: "PYTHON", clue: "A language threading through my research, teaching and AI work.", fact: "I have taught programming and data analysis to more than 80 students." },
  { answer: "LONDON", clue: "The city connecting King’s, Imperial, Marsh and COVERD.", fact: "My work spans research, insurance, education and responsible AI across London." },
  { answer: "DOCKER", clue: "The container tool linking shipped products, the home lab and reproducible environments.", fact: "I use Docker for product services, deployments and a home lab that connects data, automation and everyday tools." },
  { answer: "BANDIT", clue: "A sequential-decision problem balancing exploration with exploitation.", fact: "The Sequential Decisions Lab compares epsilon-greedy, UCB1 and Thompson Sampling over paired synthetic seeds." },
  { answer: "CAUSAL", clue: "The adjustment lens kept separate from off-policy evaluation.", fact: "The lab uses past decisions and outcomes to estimate how a different policy might perform." },
  { answer: "POLICY", clue: "What the OPE workbench evaluates without deploying it.", fact: "The demo compares several ways to estimate a new policy’s value from past decisions." },
  { answer: "SENSOR", clue: "What the air-quality decision lab tries to choose economically.", fact: "The Air-Quality ML Decision Lab joins source data QA and model results to an explicit sensor-budget trade-off." },
  { answer: "NEURAL", clue: "A family of scientific models whose internal structure I open for inspection.", fact: "I explore neural networks for locating microrobots, reconstructing MRI images and approximating fluid flow." },
  { answer: "BROKER", clue: "The human who retains authority in the insurance decision-support workflow.", fact: "Brokers compare the model’s suggestions and decide which insurers to approach." },
  { answer: "MARKET", clue: "A candidate destination for an insurance risk—and the subject of a tiny Julia simulator.", fact: "My projects include insurance-market decision support and a small stochastic model of stock-price impact." },
  { answer: "SOLUTE", clue: "The dissolved component in the solid–liquid equilibrium workbench.", fact: "The solubility exhibit solves an invented solute workflow in log-composition space and reconciles mole and mass reporting bases." },
  { answer: "ENERGY", clue: "A quantity tracked while simulating molecular motion.", fact: "The computational-chemistry exhibit reports deterministic velocity-Verlet energy drift so integrator error stays visible." },
  { answer: "CAMERA", clue: "A tool from my former professional life that I now keep for friends and nature.", fact: "I previously photographed weddings professionally and now keep photography playful and personal." },
  { answer: "HIKING", clue: "An unhurried interest involving boots, conversation and somewhere new.", fact: "I value long walks for curiosity, shared conversation and the story on the way home." },
  { answer: "LAMBDA", clue: "A symbol connecting regularisation paths and an insurance ranking model.", fact: "The archive discusses lambda shrinkage in the air-quality companion and LambdaRank in insurance decision support." },
  { answer: "TENSOR", clue: "The object followed through several rotatable model-architecture diagrams.", fact: "The scientific models show how tensors pass through layers, skip connections and steps that preserve measured data." },
  { answer: "RECALL", clue: "The spaced-practice loop inside the Italian learning portal.", fact: "In Parliamo, you can practise recalling words from your own word bank." },
  { answer: "CARBON", clue: "The element named in the air-quality telemetry’s CO₂ signal.", fact: "My home telemetry includes Bluetooth air-quality measurements flowing into SQL-backed dashboards." },
] as const;

function validateSamWords() {
  const answers = new Set<string>();
  for (const entry of SAM_WORDS) {
    if (!/^[A-Z]{6}$/.test(entry.answer)) {
      throw new Error(`SamWord answer must contain exactly six A–Z letters: ${entry.answer}`);
    }
    if (answers.has(entry.answer)) throw new Error(`Duplicate SamWord answer: ${entry.answer}`);
    if (!entry.clue.trim() || !entry.fact.trim()) throw new Error(`SamWord entry needs a clue and fact: ${entry.answer}`);
    answers.add(entry.answer);
  }
}

validateSamWords();

const MEMORY_PAIRS = [
  { id: "coverd", left: "ATS LAYER", right: "COVERD", fact: "COVERD reviews applications across specialist dimensions and uses voice interviews as an enrichment path." },
  { id: "growmat", left: "EXTERNAL", right: "GROWMAT", fact: "GROWMAT has an external showcase; source code, live data and credentials remain private." },
  { id: "gpu", left: "PRIVATE", right: "LOCAL AI", fact: "My private home-lab inventory includes local model-training and inference systems." },
  { id: "scdf", left: "SCDF", right: "OPERATIONS", fact: "Emergency planning systems supported protected operations in Singapore." },
  { id: "teaching", left: "80+ STUDENTS", right: "CODING", fact: "I designed an accessible programming and data curriculum." },
  { id: "science", left: "SCIENCE", right: "MODELLING", fact: "Scientific computing supported research inside a regulated environment." },
  { id: "infra", left: "DOCKER", right: "HOME LAB", fact: "My home lab connects local AI, storage and automation. Its interactive map follows six connected Docker services." },
  { id: "air", left: "CO₂", right: "GRAFANA", fact: "Bluetooth air-quality telemetry flows into SQL dashboards." },
] as const;

type MemoryCard = {
  pairId: string;
  label: string;
  fact: string;
};

function createMemoryDeck(seed = 1991): MemoryCard[] {
  const random = seededRandom(seed);
  const deck = MEMORY_PAIRS.flatMap((pair) => [
    { pairId: pair.id, label: pair.left, fact: pair.fact },
    { pairId: pair.id, label: pair.right, fact: pair.fact },
  ]);
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }
  return deck;
}

function scoreWordGuess(guess: string, answer: string) {
  const score = Array<"correct" | "present" | "absent">(answer.length).fill("absent");
  const remaining = new Map<string, number>();

  answer.split("").forEach((letter, index) => {
    if (guess[index] === letter) score[index] = "correct";
    else remaining.set(letter, (remaining.get(letter) ?? 0) + 1);
  });
  guess.split("").forEach((letter, index) => {
    if (score[index] === "correct") return;
    if ((remaining.get(letter) ?? 0) > 0) {
      score[index] = "present";
      remaining.set(letter, (remaining.get(letter) ?? 0) - 1);
    }
  });
  return score;
}

function describeWordGuess(
  locale: Locale,
  guess: string,
  score: Array<"correct" | "present" | "absent">,
) {
  const describeState = (state: "correct" | "present" | "absent") => {
    if (locale === "zh-CN") {
      return state === "correct" ? "位置正确" : state === "present" ? "答案中有这个字母，但位置不同" : "答案中没有这个字母";
    }
    if (locale === "zh-TW") {
      return state === "correct" ? "位置正確" : state === "present" ? "答案中有這個字母，但位置不同" : "答案中沒有這個字母";
    }
    return state === "correct" ? "correct position" : state === "present" ? "present elsewhere" : "not in the answer";
  };
  const details = score.map((state, index) => `${index + 1}: ${guess[index]}, ${describeState(state)}`).join("; ");
  if (locale === "zh-CN") return `猜词 ${guess}。${details}`;
  if (locale === "zh-TW") return `猜詞 ${guess}。${details}`;
  return `Guess ${guess}. ${details}`;
}

type GamesAppProps = {
  games: readonly { id: ArcadeGameId; label: string; description: string }[];
  openApp: (id: AppId) => void;
  locale: Locale;
  active: boolean;
};

export default function GamesApp({ games, openApp, locale, active }: GamesAppProps) {
  const [game, setGame] = useState<ArcadeGameId>("minefield");
  const [visitedGames, setVisitedGames] = useState<ReadonlySet<ArcadeGameId>>(() => new Set(["minefield"]));
  const [mineRound, setMineRound] = useState(() => createMineRound(91));
  const { cells: minefield, status: mineStatus } = mineRound;
  const [flagMode, setFlagMode] = useState(false);
  const [puzzle, setPuzzle] = useState(() => createPuzzle());
  const [moves, setMoves] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordInput, setWordInput] = useState("");
  const [wordGuesses, setWordGuesses] = useState<string[]>([]);
  const [wordMessage, setWordMessage] = useState("Six letters. All clues lead back to me.");
  const [memoryDeck, setMemoryDeck] = useState(() => createMemoryDeck());
  const [memoryOpen, setMemoryOpen] = useState<number[]>([]);
  const [memoryMatched, setMemoryMatched] = useState<Set<string>>(() => new Set());
  const [memoryTurns, setMemoryTurns] = useState(0);
  const [memoryFact, setMemoryFact] = useState("");
  const [gamesMenuCue, setGamesMenuCue] = useState<"left" | "right" | "both" | "none">("right");
  const memoryTimer = useRef<number | null>(null);
  const gamesMenuRef = useRef<HTMLElement | null>(null);
  const gameStageRef = useRef<HTMLElement | null>(null);
  const puzzleBoardRef = useRef<HTMLDivElement | null>(null);
  const puzzleFocusRef = useRef<number | null>(null);
  useEffect(() => { if (gameStageRef.current) gameStageRef.current.scrollTop = 0; }, [game]);
  useEffect(() => {
    const tile = puzzleFocusRef.current;
    puzzleFocusRef.current = null;
    if (tile !== null) puzzleBoardRef.current?.querySelector<HTMLButtonElement>(`[data-puzzle-tile="${tile}"]`)?.focus({ preventScroll: true });
  }, [puzzle]);
  const puzzleSeed = useRef(1991);
  const memorySeed = useRef(1991);

  useEffect(() => () => {
    if (memoryTimer.current) window.clearTimeout(memoryTimer.current);
  }, []);

  useEffect(() => {
    const activeGameButton = gamesMenuRef.current?.querySelector<HTMLElement>(`[data-game-id="${game}"]`);
    activeGameButton?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.reduceEffects === "true" ? "auto" : "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [game]);

  useEffect(() => {
    const menu = gamesMenuRef.current;
    if (!menu) return;
    const updateCue = () => {
      const maximum = Math.max(0, menu.scrollWidth - menu.clientWidth);
      setGamesMenuCue(maximum <= 2
        ? "none"
        : menu.scrollLeft <= 2
          ? "right"
          : menu.scrollLeft >= maximum - 2
            ? "left"
            : "both");
    };
    const frame = window.requestAnimationFrame(updateCue);
    menu.addEventListener("scroll", updateCue, { passive: true });
    window.addEventListener("resize", updateCue);
    return () => {
      window.cancelAnimationFrame(frame);
      menu.removeEventListener("scroll", updateCue);
      window.removeEventListener("resize", updateCue);
    };
  }, []);

  const resetMines = () => {
    setMineRound((round) => createMineRound(round.seed + 1));
    setFlagMode(false);
  };

  const flagCell = (index: number) => {
    setMineRound((round) => {
      if (round.status !== "playing" || round.cells[index].revealed) return round;
      const cells = round.cells.map((cell, cellIndex) => cellIndex === index ? { ...cell, flagged: !cell.flagged } : cell);
      return { ...round, cells };
    });
  };

  const revealCell = (index: number) => {
    if (flagMode) flagCell(index);
    else setMineRound((round) => revealMineCell(round, index));
  };

  const resetPuzzle = () => {
    puzzleSeed.current += 1;
    setPuzzle(createPuzzle(puzzleSeed.current));
    setMoves(0);
  };

  const moveTile = (index: number) => {
    const blank = puzzle.indexOf(0);
    const row = Math.floor(index / 4);
    const column = index % 4;
    const blankRow = Math.floor(blank / 4);
    const blankColumn = blank % 4;
    if (Math.abs(row - blankRow) + Math.abs(column - blankColumn) !== 1) return;
    if (puzzleBoardRef.current?.contains(document.activeElement)) puzzleFocusRef.current = puzzle[index];
    setPuzzle((current) => {
      const next = [...current];
      [next[index], next[blank]] = [next[blank], next[index]];
      return next;
    });
    setMoves((current) => current + 1);
  };

  const movePuzzleWithArrow = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const blank = puzzle.indexOf(0);
    const row = Math.floor(blank / 4);
    const column = blank % 4;
    const targetByKey: Record<string, number | undefined> = {
      ArrowUp: row > 0 ? blank - 4 : undefined,
      ArrowDown: row < 3 ? blank + 4 : undefined,
      ArrowLeft: column > 0 ? blank - 1 : undefined,
      ArrowRight: column < 3 ? blank + 1 : undefined,
    };
    const target = targetByKey[event.key];
    if (target === undefined) return;
    event.preventDefault();
    moveTile(target);
  };

  const canMovePuzzleTile = (index: number) => {
    const blank = puzzle.indexOf(0);
    return Math.abs(Math.floor(index / 4) - Math.floor(blank / 4))
      + Math.abs((index % 4) - (blank % 4)) === 1;
  };

  const puzzleSolved = puzzle.every((tile, index) => tile === (index + 1) % 16);
  const flagged = minefield.filter((cell) => cell.flagged).length;
  const activeWord = SAM_WORDS[wordIndex];
  const wordSolved = wordGuesses.includes(activeWord.answer);

  const submitWord = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const guess = wordInput.trim().toUpperCase();
    if (guess === "SAMUEL") {
      setWordMessage("Profile override accepted. Opening the unnecessary secret...");
      openApp("secret");
      setWordInput("");
      return;
    }
    if (guess.length !== activeWord.answer.length) {
      setWordMessage(`Please enter exactly ${activeWord.answer.length} letters.`);
      return;
    }
    if (!/^[A-Z]+$/.test(guess)) {
      setWordMessage("Letters only. System 7 is particular about paperwork.");
      return;
    }
    if (wordSolved || wordGuesses.length >= 6) return;
    const nextGuesses = [...wordGuesses, guess];
    setWordGuesses(nextGuesses);
    setWordInput("");
    setWordMessage(
      guess === activeWord.answer
        ? activeWord.fact
        : nextGuesses.length === 6
          ? `The answer was ${activeWord.answer}. ${activeWord.fact}`
          : `${6 - nextGuesses.length} attempt${6 - nextGuesses.length === 1 ? "" : "s"} remaining.`,
    );
  };

  const nextWord = () => {
    setWordIndex((current) => (current + 1) % SAM_WORDS.length);
    setWordInput("");
    setWordGuesses([]);
    setWordMessage("New profile file loaded. Six letters.");
  };

  const previousWord = () => {
    setWordIndex((current) => (current - 1 + SAM_WORDS.length) % SAM_WORDS.length);
    setWordInput("");
    setWordGuesses([]);
    setWordMessage("New profile file loaded. Six letters.");
  };

  const resetMemory = () => {
    if (memoryTimer.current) window.clearTimeout(memoryTimer.current);
    memorySeed.current += 1;
    setMemoryDeck(createMemoryDeck(memorySeed.current));
    setMemoryOpen([]);
    setMemoryMatched(new Set());
    setMemoryTurns(0);
    setMemoryFact("");
  };

  const flipMemory = (index: number) => {
    if (memoryOpen.length >= 2 || memoryOpen.includes(index) || memoryMatched.has(memoryDeck[index].pairId)) return;
    if (memoryOpen.length === 0) {
      setMemoryOpen([index]);
      return;
    }

    const firstIndex = memoryOpen[0];
    const nextOpen = [firstIndex, index];
    setMemoryOpen(nextOpen);
    setMemoryTurns((current) => current + 1);
    const isMatch = memoryDeck[firstIndex].pairId === memoryDeck[index].pairId;
    memoryTimer.current = window.setTimeout(() => {
      if (isMatch) {
        setMemoryMatched((current) => new Set(current).add(memoryDeck[index].pairId));
        setMemoryFact(memoryDeck[index].fact);
      }
      setMemoryOpen([]);
      memoryTimer.current = null;
    }, isMatch ? 420 : 780);
  };

  const activeArcadeGame = games.find((item) => item.id === game) ?? games[0];

  return (
    <TranslationBoundary locale={locale}><div className="games-app" data-game={game}>
      <div className="games-sidebar">
        <div className="games-logo"><PixelIcon kind={getApplicationIcon("games")} /><span>Desk<br />Arcade</span></div>
        <nav ref={gamesMenuRef} className="games-menu" aria-label="Choose an arcade game">
          {games.map((item) => (
            <button
              key={item.id}
              type="button"
              data-game-id={item.id}
              className={game === item.id ? "is-active" : ""}
              onClick={() => {
                setGame(item.id);
                setVisitedGames((current) => current.has(item.id) ? current : new Set(current).add(item.id));
              }}
              aria-pressed={game === item.id}
            >
              <span className="game-mini-icon" aria-hidden="true"><System7Icon kind={arcadeIconKinds[item.id]} /></span>
              {item.label}
            </button>
          ))}
        </nav>
        {gamesMenuCue !== "none" && (
          <span className="games-scroll-cue" aria-hidden="true">
            {gamesMenuCue === "right" ? "MORE →" : gamesMenuCue === "left" ? "← GAMES" : "↔ GAMES"}
          </span>
        )}
        <p>Seven tiny distractions.<br />Local only. No tracking.<br />One suspicious password.</p>
      </div>
      <section ref={gameStageRef} className="game-stage">
        <div className="arcade-now-playing" aria-live="polite">
          <span><i aria-hidden="true" /> NOW PLAYING</span>
          <strong>{activeArcadeGame.label}</strong>
          <p>{activeArcadeGame.description}</p>
          <b aria-hidden="true"><System7Icon kind={arcadeIconKinds[activeArcadeGame.id]} /></b>
        </div>
        {game === "minefield" && (
          <>
            <div className="game-header">
              <div><span>DESK ACCESSORY 01</span><h3>Minefield</h3></div>
              <div className={`game-face game-face--${mineStatus}`}>{mineStatus === "lost" ? "x_x" : mineStatus === "won" ? "^_^" : ":)"}</div>
            </div>
            <div className="mine-toolbar">
              <strong aria-live="polite">{mineStatus === "playing"
                ? locale === "zh-CN" ? `${MINE_COUNT - flagged} 枚地雷` : locale === "zh-TW" ? `${MINE_COUNT - flagged} 顆地雷` : `${MINE_COUNT - flagged} mines`
                : mineStatus === "won" ? "You cleared it!" : "A small administrative error."}</strong>
              <button
                type="button"
                className={flagMode ? "is-active" : ""}
                aria-pressed={flagMode}
                onClick={() => setFlagMode((current) => !current)}
              >F Flag mode</button>
              <button type="button" onClick={resetMines}>New field</button>
            </div>
            <div className="minefield" role="group" aria-label="Minefield game board">
              {minefield.map((cell, index) => (
                <button
                  key={index}
                  className={`${cell.revealed ? "is-revealed" : ""}${cell.mine && cell.revealed ? " is-mine" : ""}`}
                  onClick={() => revealCell(index)}
                  onContextMenu={(event) => { event.preventDefault(); flagCell(index); }}
                  aria-label={mineCellLabel(locale, cell, index)}
                >
                  {cell.flagged && !cell.revealed ? "F" : cell.revealed && cell.mine ? "*" : cell.revealed && cell.adjacent ? cell.adjacent : ""}
                </button>
              ))}
            </div>
            <p className="game-help">Your first reveal opens a safe area. Right-click or use Flag mode to mark a mine.</p>
          </>
        )}
        {game === "puzzle" && (
          <>
            <div className="game-header">
              <div><span>DESK ACCESSORY 02</span><h3>Sliding Puzzle</h3></div>
              <div className="puzzle-counter">{moves}<small>MOVES</small></div>
            </div>
            <div className="puzzle-message" role="status">{puzzleSolved ? "Solved. The Macintosh is impressed." : "Put the numbers back in order."}</div>
            <div
              ref={puzzleBoardRef}
              className="puzzle-board"
              role="group"
              tabIndex={0}
              onKeyDown={movePuzzleWithArrow}
              aria-label="Sliding number puzzle. Use arrow keys to move the empty space."
            >
              {puzzle.map((tile, index) => (
                <button
                  key={tile}
                  data-puzzle-tile={tile}
                  className={tile === 0 ? "is-empty" : ""}
                  onClick={() => moveTile(index)}
                  disabled={tile === 0 || !canMovePuzzleTile(index)}
                  aria-label={tile === 0
                    ? locale === "zh-CN" ? "空白拼图位置" : locale === "zh-TW" ? "空白拼圖位置" : "Empty puzzle space"
                    : locale === "zh-CN" ? `拼图块 ${tile}` : locale === "zh-TW" ? `拼圖塊 ${tile}` : `Puzzle tile ${tile}`}
                >
                  {tile || ""}
                </button>
              ))}
            </div>
            <div className="puzzle-actions"><button className="mac-button" onClick={resetPuzzle}>Shuffle again</button></div>
          </>
        )}
        {game === "samword" && (
          <>
            <div className="game-header">
              <div><span>PROFILE ACCESSORY 03</span><h3>SamWord</h3></div>
              <div className="word-counter">{wordIndex + 1}<small>OF {SAM_WORDS.length}</small></div>
            </div>
            <div className="samword-clue"><strong>CLUE</strong><span>{activeWord.clue}</span></div>
            <div className="samword-grid" role="group" aria-label="SamWord guesses">
              {Array.from({ length: 6 }, (_, rowIndex) => {
                const guess = wordGuesses[rowIndex] ?? "";
                const score = guess ? scoreWordGuess(guess, activeWord.answer) : [];
                return (
                  <div
                    className="samword-row"
                    key={rowIndex}
                    role={guess ? "img" : undefined}
                    aria-label={guess ? describeWordGuess(locale, guess, score) : undefined}
                  >
                    {Array.from({ length: activeWord.answer.length }, (_, columnIndex) => (
                      <span
                        className={score[columnIndex] ? `is-${score[columnIndex]}` : ""}
                        key={columnIndex}
                        aria-hidden={guess ? true : undefined}
                      >
                        {guess[columnIndex] ?? ""}
                      </span>
                    ))}
                  </div>
                );
              })}
            </div>
            <form className="samword-form" onSubmit={submitWord}>
              <input
                value={wordInput}
                onChange={(event) => setWordInput(event.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, activeWord.answer.length))}
                maxLength={activeWord.answer.length}
                aria-label="Six-letter guess"
                inputMode="text"
                spellCheck={false}
                autoComplete="off"
                disabled={wordSolved || wordGuesses.length >= 6}
              />
              <button className="mac-button" type="submit" disabled={wordSolved || wordGuesses.length >= 6}>Enter</button>
            </form>
            <div role="group" className="samword-file-actions" aria-label="SamWord file navigation">
              <button className="mac-button" type="button" onClick={previousWord}>Previous file</button>
              <button className="mac-button" type="button" onClick={nextWord}>Next file</button>
            </div>
            <p className={`samword-message${wordSolved ? " is-solved" : ""}`} role="status">{localiseGameMessage(locale, wordMessage)}</p>
          </>
        )}
        {game === "memory" && (
          <>
            <div className="game-header">
              <div><span>PROFILE ACCESSORY 04</span><h3>Profile Pairs</h3></div>
              <div className="puzzle-counter">{memoryTurns}<small>TURNS</small></div>
            </div>
            <p className="memory-intro">Match each clue to the part of my profile it belongs to.</p>
            <div className="memory-grid" role="group" aria-label="My profile matching game">
              {memoryDeck.map((card, index) => {
                const visible = memoryOpen.includes(index) || memoryMatched.has(card.pairId);
                return (
                  <button
                    key={`${card.pairId}-${index}`}
                    className={`${visible ? "is-visible" : ""}${memoryMatched.has(card.pairId) ? " is-matched" : ""}`}
                    onClick={() => flipMemory(index)}
                    aria-label={visible
                      ? translateText(locale, card.label)
                      : locale === "zh-CN" ? `隐藏的个人资料卡 ${index + 1}` : locale === "zh-TW" ? `隱藏的個人資料卡 ${index + 1}` : `Hidden profile card ${index + 1}`}
                  >
                    <span>{visible ? card.label : "?"}</span>
                  </button>
                );
              })}
            </div>
            <div className="memory-status">
              <span aria-live="polite">{memoryMatched.size === MEMORY_PAIRS.length
                ? "You now know suspiciously much about me."
                : locale === "zh-CN" ? `已找到 ${memoryMatched.size} / ${MEMORY_PAIRS.length} 组配对` : locale === "zh-TW" ? `已找到 ${memoryMatched.size} / ${MEMORY_PAIRS.length} 組配對` : `${memoryMatched.size} of ${MEMORY_PAIRS.length} connections found`}</span>
              <button className="mac-button" onClick={resetMemory}>Shuffle cards</button>
            </div>
            {memoryFact && (
              <p className="memory-fact" role="status">{memoryFact}</p>
            )}
          </>
        )}
        {visitedGames.has("snake") && <div className="arcade-game-panel" hidden={game !== "snake"}><SnakeGame locale={locale} active={active && game === "snake"} /></div>}
        {visitedGames.has("brickbreaker") && <div className="arcade-game-panel" hidden={game !== "brickbreaker"}><BrickBreakerGame locale={locale} active={active && game === "brickbreaker"} /></div>}
        {visitedGames.has("spectrum") && <div className="arcade-game-panel" hidden={game !== "spectrum"}><HplcPeakDock locale={locale} /></div>}
      </section>
    </div></TranslationBoundary>
  );
}

// Service names retain their text identity; pictograms describe their function.
