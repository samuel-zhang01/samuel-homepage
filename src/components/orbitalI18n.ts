import type { Locale } from "@/lib/i18n";

const english = {
  title: "Orbital Lab", strap: "ATOMIC STUDIES · NO. 01", intro: "A little quantum mechanics, in fine print or sculpted light.",
  renderMode: "Rendering", asciiMode: "ASCII", surfaceMode: "Smooth 3D", detail: "Detail", fine: "Fine", ultra: "Ultra",
  surfaceCanvas: "Shaded three-dimensional orbital surface", loading: "Calculating orbital surface…", unavailable: "3D rendering is unavailable here. ASCII remains ready to use.",
  saveImage: "Save image…", imageSaved: "Orbital image exported.",
  surfaceNote: "A lit constant-density surface at 1% of the sampled peak |ψ|², not an electron boundary or a probability enclosure. Small features below the grid resolution may be omitted. A slice clips the surface to a thin slab; it does not fill the cut faces.",
  pointsMode: "Density 3D", pointsCanvas: "Transparent three-dimensional orbital probability samples", opacity: "Dot opacity",
  singleElectron: "1 electron",
  pointsNote: "12,000 equal-weight samples of |ψ|². Dots are probability samples, not individual electrons. Transparent overlaps reveal density; opacity changes visibility, not the wavefunction.",
  group: "Group", period: "Period", block: "Block", shells: "Electrons per shell", electrons: "electrons", unpairedCount: "unpaired in this subshell", chooseTable: "Choose from the table", blockKey: "Colour key: orbital blocks", selectedElement: "Selected element", referenceDetails: "Element reference",
  element: "Element", previous: "Previous element", next: "Next element", configuration: "Neutral-atom configuration",
  reference: "Reference compilation", illustrative: "Illustrative Aufbau filling", subshell: "Inspect a subshell", component: "Real orbital component",
  density: "PROBABILITY CLOUD", phase: "Phase ink", slice: "Central slice", rotate: "Auto-rotate", pause: "Pause rotation", reset: "Reset view",
  left: "Turn left", right: "Turn right", up: "Tilt up", down: "Tilt down", save: "Save ASCII…", saved: "ASCII study exported.",
  drag: "Drag to turn. Arrow keys also rotate the view.", positive: "+ phase", negative: "− phase", scale: "Hydrogen-like model · Z = 1 · a₀ units",
  radial: "Radial nodes", angular: "Angular nodes", total: "Total nodes", radialTitle: "RADIAL PROBABILITY", radius: "Radius / a₀",
  periodic: "Periodic table", tableHint: "Choose an element; scroll the table sideways on small screens.", lanthanoids: "Lanthanoids", actinoids: "Actinoids",
  model: "What is being modelled?", modelBody: "These are analytic one-electron hydrogen-like orbitals, sampled from |ψ|². Selecting an element shows its neutral configuration, then lets you study occupied subshell shapes at Z = 1. It does not solve that many-electron atom or a molecule.",
  phaseBody: "The two inks show wavefunction sign, not electric charge. For nonzero m, the real components are sine/cosine combinations, not states with a single Lz value. Node counts describe the analytic orbital; projection may hide a node.",
  scaleBody: "Each cloud is fitted to the viewing frame, so sizes across orbitals are not directly comparable. A slice shows points close to the fixed model z = 0 plane; it is not a new orbital.",
  configBody: "Configurations through element 104 follow a NIST reference compilation, including its exceptions. Heavier elements use an explicitly illustrative filling rule, not a claim of their measured or relativistic ground states.",
  sources: "Sources & model notes", sourceNist: "NIST atomic reference data", sourceMath: "Hydrogenic wavefunctions", sourceHarmonics: "NIST spherical harmonics", empty: "No points in this slice.",
  occupancy: "Subshell electrons", capacity: "Capacity", unpaired: "Orbital boxes · Hund filling illustration", boxNote: "The boxes illustrate filling within this subshell; they are not a computed many-electron wavefunction.",
  motion: "Rotation is off initially and pauses when this app or browser tab is hidden.", canvas: "ASCII orbital probability cloud", componentHint: "Choose a real angular basis component; occupancies apply to the whole subshell.",
  projectionBody: "The cloud contains the inner 99.5% of radial probability. Overlapping points use the majority phase for their ink; this projection does not calculate quantum interference. The graph shows P(r) = r²|R(r)|², not local three-dimensional density.",
  viewOrbital: "View orbital", radialAxis: "P(r) = r²|R(r)|²",
  sliceNote: "Thin slab near model z = 0, not an exact plane. Contrast is rescaled for this view.",
} as const;

type Copy = { [K in keyof typeof english]: string };
const simplified: Copy = {
  title: "原子轨道实验室", strap: "原子研究 · 01", intro: "用细密字符或立体光影，描绘一点量子力学。",
  renderMode: "渲染方式", asciiMode: "ASCII 字符", surfaceMode: "平滑 3D", detail: "细节", fine: "精细", ultra: "超精细",
  surfaceCanvas: "明暗着色的三维原子轨道等值面", loading: "正在计算轨道等值面…", unavailable: "此处无法使用 3D 渲染，仍可使用 ASCII 字符视图。",
  saveImage: "保存图片…", imageSaved: "已导出轨道图片。",
  surfaceNote: "带光照的等密度面，阈值为网格采样峰值 |ψ|² 的 1%，并非电子边界，也不表示包围某一固定概率。小于网格分辨率的细节可能被省略。切片仅保留薄层中的表面，不填充切口。",
  pointsMode: "密度 3D", pointsCanvas: "透明三维原子轨道概率采样点", opacity: "点不透明度",
  singleElectron: "1 个电子",
  pointsNote: "12,000 个按 |ψ|² 分布的等权重采样点，并非单个电子。透明点叠加呈现概率密度；不透明度只改变显示效果，不改变波函数。",
  group: "族", period: "周期", block: "分区", shells: "各电子层的电子数", electrons: "个电子", unpairedCount: "个未成对电子（此亚层）", chooseTable: "从周期表选择", blockKey: "颜色说明：轨道分区", selectedElement: "已选元素", referenceDetails: "元素参考资料",
  element: "元素", previous: "上一个元素", next: "下一个元素", configuration: "中性原子的电子排布",
  reference: "参考资料汇编", illustrative: "示意性构造原理填充", subshell: "查看一个亚层", component: "实原子轨道分量",
  density: "概率云", phase: "相位双色", slice: "中央切片", rotate: "自动旋转", pause: "暂停旋转", reset: "重置视角",
  left: "向左转", right: "向右转", up: "向上倾斜", down: "向下倾斜", save: "保存 ASCII…", saved: "已导出 ASCII 轨道图。",
  drag: "拖动可旋转，也可使用方向键。", positive: "正相位", negative: "负相位", scale: "类氢模型 · Z = 1 · 单位 a₀",
  radial: "径向节点", angular: "角向节点", total: "节点总数", radialTitle: "径向概率", radius: "半径 / a₀",
  periodic: "元素周期表", tableHint: "选择元素；小屏幕上可横向滚动周期表。", lanthanoids: "镧系元素", actinoids: "锕系元素",
  model: "这里模拟的是什么？", modelBody: "这里展示解析的单电子类氢轨道，按 |ψ|² 采样。选中元素后，可查看其中性电子排布，并在 Z = 1 的模型下研究已占据亚层的形状。这并未求解该多电子原子或分子。",
  phaseBody: "两种颜色表示波函数的正负号，而非电荷。m 非零时，实分量是正弦或余弦组合，不是具有单一 Lz 值的态。节点数描述解析轨道；投影可能遮住节点。",
  scaleBody: "每个概率云都会缩放以适合画框，因此不能直接比较不同轨道的大小。切片显示固定模型 z = 0 平面附近的采样点，并非一个新轨道。",
  configBody: "前 104 号元素的排布依据 NIST 参考资料汇编，并保留其中的例外。更重的元素仅采用明确标注的示意性填充规则，不声称是其测得的或相对论基态。",
  sources: "来源与模型说明", sourceNist: "NIST 原子参考数据", sourceMath: "类氢波函数", sourceHarmonics: "NIST 球谐函数", empty: "此切片没有采样点。",
  occupancy: "亚层电子数", capacity: "容量", unpaired: "轨道方框 · 洪特规则填充示意", boxNote: "方框仅说明这个亚层的电子填充，不是计算得出的多电子波函数。",
  motion: "初始不自动旋转；此应用或浏览器标签页隐藏时会暂停。", canvas: "ASCII 原子轨道概率云", componentHint: "选择实角向基函数分量；电子数属于整个亚层。",
  projectionBody: "概率云取样范围包含径向概率的内侧 99.5%。采样点重叠时，颜色取多数点的相位；此投影不计算量子干涉。曲线表示 P(r) = r²|R(r)|²，而非局部三维概率密度。",
  viewOrbital: "查看轨道", radialAxis: "P(r) = r²|R(r)|²",
  sliceNote: "模型 z = 0 附近的薄层，并非精确平面。此视图会重新调整对比度。",
};

const traditional: Copy = {
  title: "原子軌域實驗室", strap: "原子研究 · 01", intro: "用細密字元或立體光影，描繪一點量子力學。",
  renderMode: "繪製方式", asciiMode: "ASCII 字元", surfaceMode: "平滑 3D", detail: "細節", fine: "精細", ultra: "超精細",
  surfaceCanvas: "明暗著色的三維原子軌域等值面", loading: "正在計算軌域等值面…", unavailable: "此處無法使用 3D 繪製，仍可使用 ASCII 字元檢視。",
  saveImage: "儲存圖片…", imageSaved: "已匯出軌域圖片。",
  surfaceNote: "帶光照的等密度面，閾值為網格取樣峰值 |ψ|² 的 1%，並非電子邊界，也不代表包圍某個固定機率。小於網格解析度的細節可能被省略。切片僅保留薄層中的表面，不填滿切口。",
  pointsMode: "密度 3D", pointsCanvas: "透明三維原子軌域機率取樣點", opacity: "點不透明度",
  singleElectron: "1 個電子",
  pointsNote: "12,000 個依 |ψ|² 分布的等權重取樣點，並非單個電子。透明點疊加呈現機率密度；不透明度只改變顯示效果，不改變波函數。",
  group: "族", period: "週期", block: "分區", shells: "各電子層的電子數", electrons: "個電子", unpairedCount: "個未成對電子（此副殼層）", chooseTable: "從週期表選擇", blockKey: "顏色說明：軌域分區", selectedElement: "已選元素", referenceDetails: "元素參考資料",
  element: "元素", previous: "上一個元素", next: "下一個元素", configuration: "中性原子的電子組態",
  reference: "參考資料彙編", illustrative: "示意性遞建原理填充", subshell: "查看一個副殼層", component: "實原子軌域分量",
  density: "機率雲", phase: "相位雙色", slice: "中央切片", rotate: "自動旋轉", pause: "暫停旋轉", reset: "重設視角",
  left: "向左轉", right: "向右轉", up: "向上傾斜", down: "向下傾斜", save: "儲存 ASCII…", saved: "已匯出 ASCII 軌域圖。",
  drag: "拖曳可旋轉，也可使用方向鍵。", positive: "正相位", negative: "負相位", scale: "類氫模型 · Z = 1 · 單位 a₀",
  radial: "徑向節點", angular: "角向節點", total: "節點總數", radialTitle: "徑向機率", radius: "半徑 / a₀",
  periodic: "元素週期表", tableHint: "選擇元素；小螢幕上可橫向捲動週期表。", lanthanoids: "鑭系元素", actinoids: "錒系元素",
  model: "這裡模擬的是什麼？", modelBody: "這裡呈現解析的單電子類氫軌域，依 |ψ|² 取樣。選取元素後，可查看其中性電子組態，並在 Z = 1 的模型下研究已佔據副殼層的形狀。這並未求解該多電子原子或分子。",
  phaseBody: "兩種顏色代表波函數的正負號，而非電荷。m 非零時，實分量是正弦或餘弦組合，不是具有單一 Lz 值的態。節點數描述解析軌域；投影可能遮住節點。",
  scaleBody: "每個機率雲都會縮放以符合畫框，因此不能直接比較不同軌域的大小。切片顯示固定模型 z = 0 平面附近的取樣點，並非一個新軌域。",
  configBody: "前 104 號元素的組態依據 NIST 參考資料彙編，並保留其中的例外。更重的元素僅採用明確標示的示意性填充規則，不宣稱是其測得的或相對論基態。",
  sources: "來源與模型說明", sourceNist: "NIST 原子參考資料", sourceMath: "類氫波函數", sourceHarmonics: "NIST 球諧函數", empty: "此切片沒有取樣點。",
  occupancy: "副殼層電子數", capacity: "容量", unpaired: "軌域方框 · 洪德規則填充示意", boxNote: "方框僅說明這個副殼層的電子填充，不是計算所得的多電子波函數。",
  motion: "初始不自動旋轉；此應用程式或瀏覽器分頁隱藏時會暫停。", canvas: "ASCII 原子軌域機率雲", componentHint: "選擇實角向基底分量；電子數屬於整個副殼層。",
  projectionBody: "機率雲取樣範圍包含徑向機率的內側 99.5%。取樣點重疊時，顏色取多數點的相位；此投影不計算量子干涉。曲線表示 P(r) = r²|R(r)|²，而非局部三維機率密度。",
  viewOrbital: "查看軌域", radialAxis: "P(r) = r²|R(r)|²",
  sliceNote: "模型 z = 0 附近的薄層，並非精確平面。此檢視會重新調整對比度。",
};

export const orbitalCopies: Record<Locale, Copy> = { "en-GB": english, "en-US": { ...english, model: "What is being modeled?", blockKey: "Color key: orbital blocks" }, "zh-CN": simplified, "zh-TW": traditional };

// Ordered by atomic number. Keep Taiwan's scientific terminology (for example
// 矽, 鎝, 鎦, 砈 and 鍅) explicit; a character-only conversion is insufficient.
// Names checked against https://ptable.com/?lang=zh-hans and ?lang=zh-hant,
// with Taiwan variants checked against https://physexp.thu.edu.tw/~mengwen/note/shs-note.pdf.
export const elementNames: Record<"zh-CN" | "zh-TW", readonly string[]> = {
  "zh-CN": [
    "氢", "氦", "锂", "铍", "硼", "碳", "氮", "氧", "氟", "氖",
    "钠", "镁", "铝", "硅", "磷", "硫", "氯", "氩", "钾", "钙",
    "钪", "钛", "钒", "铬", "锰", "铁", "钴", "镍", "铜", "锌",
    "镓", "锗", "砷", "硒", "溴", "氪", "铷", "锶", "钇", "锆",
    "铌", "钼", "锝", "钌", "铑", "钯", "银", "镉", "铟", "锡",
    "锑", "碲", "碘", "氙", "铯", "钡", "镧", "铈", "镨", "钕",
    "钷", "钐", "铕", "钆", "铽", "镝", "钬", "铒", "铥", "镱",
    "镥", "铪", "钽", "钨", "铼", "锇", "铱", "铂", "金", "汞",
    "铊", "铅", "铋", "钋", "砹", "氡", "钫", "镭", "锕", "钍",
    "镤", "铀", "镎", "钚", "镅", "锔", "锫", "锎", "锿", "镄",
    "钔", "锘", "铹", "𬬻", "𬭊", "𬭳", "𬭛", "𬭶", "鿏", "𫟼",
    "𬬭", "鿔", "鿭", "𫓧", "镆", "𫟷", "鿬", "鿫",
  ],
  "zh-TW": [
    "氫", "氦", "鋰", "鈹", "硼", "碳", "氮", "氧", "氟", "氖",
    "鈉", "鎂", "鋁", "矽", "磷", "硫", "氯", "氬", "鉀", "鈣",
    "鈧", "鈦", "釩", "鉻", "錳", "鐵", "鈷", "鎳", "銅", "鋅",
    "鎵", "鍺", "砷", "硒", "溴", "氪", "銣", "鍶", "釔", "鋯",
    "鈮", "鉬", "鎝", "釕", "銠", "鈀", "銀", "鎘", "銦", "錫",
    "銻", "碲", "碘", "氙", "銫", "鋇", "鑭", "鈰", "鐠", "釹",
    "鉕", "釤", "銪", "釓", "鋱", "鏑", "鈥", "鉺", "銩", "鐿",
    "鎦", "鉿", "鉭", "鎢", "錸", "鋨", "銥", "鉑", "金", "汞",
    "鉈", "鉛", "鉍", "釙", "砈", "氡", "鍅", "鐳", "錒", "釷",
    "鏷", "鈾", "錼", "鈽", "鋂", "鋦", "鉳", "鉲", "鑀", "鐨",
    "鍆", "鍩", "鐒", "鑪", "𨧀", "𨭎", "𨨏", "𨭆", "䥑", "鐽",
    "錀", "鎶", "鉨", "鈇", "鏌", "鉝", "鿬", "鿫",
  ],
};

export function localisedElementName(locale: Locale, atomicNumber: number, referenceName: string): string {
  if (locale === "zh-CN" || locale === "zh-TW") return elementNames[locale][atomicNumber - 1] ?? referenceName;
  if (locale === "en-US") {
    if (referenceName === "Aluminium") return "Aluminum";
    if (referenceName === "Caesium") return "Cesium";
  }
  return referenceName;
}
