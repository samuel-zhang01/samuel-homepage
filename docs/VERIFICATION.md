# Verification and maintenance

## System 7 and UltraConvert release — 29 December 2026

The [protected workflow](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/52620722552)
verified and deployed `cce0e7481a81bfffc2535f1e687e05907cc95e7e` at
22:00 UTC. This release includes the three local reviews immediately below.

- All 51 public HTTPS checks passed across `samuelzhang.dev`,
  `www.samuelzhang.dev` and the legacy UK hostname. Each host served the
  homepage, five [project](https://samuelzhang.dev/en-gb/projects?project=ultra-convert)
  routes and five direct demo redirects, plus robots.txt, 290 canonical
  sitemap entries and all four versioned CVs with matching SHA-256 hashes.
- Chromium, Firefox and WebKit passed 24 public visits across four locales
  and two widths on [samuelzhang.dev](https://samuelzhang.dev). They checked
  14 desktop items, icon decoding, the live link, Mac download URL and
  project canonical. All six UK English mouse or emulated touch launches
  reached [UltraConvert](https://ultraconvert.samuelzhang.dev/) in a separate tab.
- The initial HTTP script expected a trailing slash on the homepage origin
  and desktop markup in the boot screen. It recorded 48 of 51 passes.
  The corrected root check accepts the emitted origin. Fresh Chromium visits
  verified startup and the hydrated shortcut separately on each host.
  The private archive `release-s7-20261229-cce0e74.tar.gz` includes both
  runs, the browser receipts and the workflow result. Archive contents and
  the saved SHA-256 checksum passed readback.

## Project shortcuts on the desktop — 29 December 2026

The UltraConvert shortcut uses the existing 48px project artwork and the
catalogue website URL. It appears after the built-in applications. A first
layout placed it behind About at 1024 × 600. The revised grid keeps the last
project at the right edge on desktop. Windows can still cover desktop items,
including About at 721 × 540. Closing the window reveals the grid.

Chromium, Firefox and WebKit opened the real site from a mouse click at
1024 × 600, keyboard activation at 1440 × 900 and an emulated touch tap at
320 × 568. The new tab had no opener. About stayed open after the mouse
launch and the caption retained its navy selection. In each engine, seven
viewport sizes fit 14 items and simulated counts of 15, 16 and 18 using
copies of the same shortcut. Longer future labels still need visual review.
An additional Chromium sweep checked 28 viewport sizes in all four locales,
including both sides of the height breakpoints. All 112 cases passed
without desktop scrolling or clipped captions.

The local production build, prebuild, lint, desktop loading, mobile navigation
and 264 System 7 design checks passed. The English Chromium icon audits at
1440px and 320px covered 182 identity states with no failed images or page
errors. UltraConvert is the only pinned project. A simulated local shortcut
opened the VideoMate article in English and Traditional Chinese by changing
the test link in the browser. The private evidence archive is
`desktop-shortcuts-20261229.tar.gz`. No deployment was made.

## UltraConvert and the portfolio domain — 29 December 2026

The compiled portfolio opens the [UltraConvert product tour](https://ultraconvert.samuelzhang.dev/)
from its primary link. Chromium reached the real site by keyboard and by
following a bookmarked demo URL. Search found both spellings of the name.
The overview keeps the Mac download, repository and screenshots. The old
studio contributes examples to search without shipping as a demo.

- Production build, lint, prebuild, project activity, 85 request checks
  and 28 local deployment simulations passed. The HTTP crawl passed 290
  route groups, 301 asset groups and 141 challenges. All five route forms
  returned a 307 with the exact product URL for the former demo.
- Chromium, Firefox and WebKit passed 48 overview and launch journeys across
  four locales at 1440px and 320px. The automated new-tab checks used a
  destination fixture. The separate real-site check above used Chromium.
  The 248 System 7 checks, six Chromium history journeys and focused phone
  checks passed before the final adjustment aligning the folder diagram
  beside the second screenshot. The final build repeated the 48 journeys
  and the HTTP crawl. We also inspected layouts at 390px and 1050px.
- Chromium mapped all three public hostnames to the local build. Canonical
  and Open Graph URLs and copied project, demo and graph links used
  `samuelzhang.dev`. The repository scan found no explicit links to the
  former host. All nine PDFs passed a text and link scan. Each rebuilt CV
  retained its two pages, text and link destinations after normalising
  whitespace and substituting the domain. File pins and cache versions match.
- The private review archive `ultra-domain-20261229.tar.gz` retains initial
  failures, including a malformed copy edit and an ambiguous test selector,
  alongside passing reruns. Portfolio checks used local builds. No deployment
  or infrastructure change was made.

## System 7 desktop and projects — 29 December 2026

The original compiled site at `ea56580` and the revised standalone builds ran
on separate loopback ports. No deployment was made. The
[design benchmark](SYSTEM7_DESIGN_BENCHMARK.md#desktop-and-menu-details)
records the decisions. The review included Finder windows and menus in
Infinite Mac, a MacEmu desktop and Apple's interface guidance. The Archive.org
7.0.1 preview did not establish a successful boot.

Nine local council rounds covered priorities, captions, project controls,
menus, live website buttons, browser Back, the revised launcher layout,
application interiors and desktop help. Each round used three independent
OpenAI reviewers from the same model family, anonymised peer rankings and
a chair's decision. No external model provider was used.

The owner's review of the earlier preview changed the treatment of launcher
names. The final build draws names directly on the wallpaper, keeps all
13 launchers in view in the tested sizes and reserves help for an empty
desktop. The new comparison includes the original, earlier and revised views
at 1280 × 720 and 320 × 568. The offline viewer passed 720 state checks
across Chromium, Firefox and WebKit. It uses 90 real screenshots from 15
views. The shared browser size of 1439 × 799 was also checked separately.

### Compiled checks

Lint, TypeScript, whitespace, profile, graph, locale and icon checks passed.
The full prebuild, optimised build and output gate passed with 125 browser
files, 5.18 MiB in total and 254.6 KiB of initial gzipped JavaScript.
The HTTP crawl passed 290 route, 301 asset and 136 challenge groups.
The profile and graph checks cover 19 capabilities, six documents, 42
projects, 110 nodes and 402 edges. Use `REVIEW_ORIGIN` for the compiled
preview, `PLAYWRIGHT_CORE_PATH` for the external Playwright installation
and `BROWSER_ENGINE` for each browser when running `npm run check:design`.

- The design check passed 240 assertions per engine. All four locales ran
  at 1280 and 320 CSS pixels with additional launcher sizes, the molecular
  label at 768px and a narrow COVERD field check. Each engine also passed
  24 groups of checkbox and radio interactions. Menu checks included 48
  mixed keyboard and pointer cases across the engines, with forced colours
  in Chromium. The 144 website button tests checked focus, press and
  cancellation. External navigation was intercepted for the release tests.
- The launcher grid passed 348 viewport, input and language cases. Each
  checked the 13 icons, their labels and hit areas on an empty desktop.
  Separate runs covered 72 help cases including two open windows, keyboard
  return and the 721px boundary. Compact phones keep the balloon hidden.
  Extreme zoom and exceptionally short viewports retain an overflow
  fallback. Windows can still cover icons when dragged across them.
- Across the three engines, 480 visits covered ten app layouts at 320, 390,
  768 and 1280px. These verified heading and file icon sizes, the three
  rows of accessories at the default desktop size and horizontal fit.
  Another 36 grouped journeys covered COVERD, Home Lab, Desk Arcade, graph
  reset and the compact demo switcher. Scientific controls passed 792
  initial and interacted measurements. Screenshot review included English
  and Chinese phones, desktop windows and real resized panes.
- All 84 window resize journeys, 24 mobile navigation journeys, four
  loading scenarios, 24 PDF reader cases and eight deferred Find loading
  and recovery checks passed. The smallest reader still needs scrolling.
  On phones the horizontally scrollable file strip takes the place of the
  separate Library heading. The longer US English title can wrap at 640px.
  The initial 320px COVERD sample grew from five to six visible lines
  after a focused test exposed its hidden final line.

The final phone review found a fixed 18ch cap on window-switcher text.
The 154px COVERD name was truncated to 120px with 256px available at 320px.
Removing the cap keeps the full title when there is space. When windows
share the strip, long names can still use an ellipsis. The layout build
passed 768 switcher combinations covering 16 routes in portrait and
landscape across four locales and three engines. The earlier desktop,
pop-up and caption checks below used the same desktop CSS and controls.

### Accessibility and responsive layout

The axe-core 4.10.3 scan ran the WCAG 2.0 and 2.1 A and AA rule tags on
2,040 initial states, including Find and the language menu. It reported no
violations. In 288 states axe marked `aria-valid-attr-value` incomplete.
A focused rerun traced every one to `aria-controls` on a pop-up trigger.
Direct checks of those states found 648 listbox references and 24 menu
references, each with a single target of the correct role. Of these controls,
24 were disabled. For the 648 enabled controls, opening with the keyboard,
checking the active item and screen bounds, moving with the arrow key and
using Escape to return focus all passed. This is automated coverage. It
does not certify conformance or substitute for assistive technology testing.

The layout checks covered 768 phone-space cases and 36 mobile UI journeys.
A separate 960-visit check used ten viewport and pixel-density combinations
from 320 to 1536 CSS pixels. It covered the 720/721px layout boundary,
landscape phones, coarse pointers on tablets and fractional scale factors.
The title positions, bounded 14px stripe bands, menus and pane widths passed.

Caption contrast was calculated from rendered wallpaper pixels and the
computed foreground colour in 72 combinations of theme, engine, language and
screen size. The lowest ratios were 7.07 to 1 on Classic, 7.81 to 1 on Paper
and 5.81 to 1 on Blue. All 936 keyboard destinations had visible white
text on navy at 14.71 to 1 without scrolling the icon grid. The first run
queried focus styling before Firefox and WebKit painted it. The repeated
check waited for two animation frames after each key and kept the first
measurements for comparison.

### Project inventory and icon checks

The original and revised builds each completed 3,984 visits. Every run
covered 17 app or view routes, 42 project documents and 24 local demos in
four locales, three engines and four viewports. The sizes were 320 × 568,
390 × 844, 768 × 1024 and 1280 × 900. All active panes fit horizontally.
The checks counted 1,176 visible phone checkbox or radio labels per build.
The number shorter than 44px fell from 336 to zero.

A separate check for child elements wider than their own boxes fell from
222 observations to 184, with no new cases. Text-range measurements on
the remaining timeline connectors, orbital arrows and range inputs found
no label protruding by more than a pixel horizontally. These findings are
specific to the routes and states tested. Internal reader scrolling, the
phone file list and crowded switcher labels remain deliberate.

The compiled `scripts/check-system7-browser.mjs` audit passed 736 icon
checks per engine, with no failed images or page errors. Find checked 184
application rows, 368 visible fields, 520 image decodes and 286 searches
per engine. The final width adjustment left the accessibility findings
unchanged across all 2,040 states.

### Returning to a source document

WebKit sometimes reached Projects when going back immediately from
Parliamo to the Italian reading document. This occurred in 6 of 24 rapid
trials on the original build and 2 of 24 before the navigation fix.
A delayed title refresh wrote the outgoing path after the browser had
exposed the destination and before it dispatched `popstate`.

The scheduled frame and head observer now check that the original pathname
still owns the refresh. Explicit window changes and same-path project updates
still synchronise. The first corrected build passed 64 rapid and 20 paced
WebKit Back and Forward trials. Separate frame and observer tests passed
144 simulated transitions across engines, widths and locales. This guard
only covers changes of pathname.

The revised Documents journey exposed another timing issue in Firefox.
After Forward from the graph, a pending focus restoration could override
the next keyboard move and skip a file. The new regression failed on all
three engines before the fix. Deferred focus now yields to a new destination
or intervening focus move. The corrected preview passed 24 delayed and 36
ordinary graph citation returns plus another 24 fast WebKit project returns.
Those corrections passed 11 profile and five history journeys per engine,
including source selection, focus, title and canonical address.

### Window opening and long sessions

The complete layout build passed 958 deep browser cases per engine,
2,874 in all. This included sections, projects, demos, PDFs, games,
system apps, fallback routes, themes and missing pages. The full inventory,
icon, accessibility and deep runs above preceded one last change to keyboard
focus. That change did not alter CSS, images, layouts or content.

The first long session on the earlier preview passed 430 of 432 planned
steps. One Chromium session timed out at step 35 of 36 after Space in Ultra
Convert. The remaining step in that session did not run. Later timed runs
passed 288, 216 and 72 steps on three revisions. A targeted trace on the complete
layout build reproduced the close box taking focus from a newly selected
checkbox in all 30 deliberately delayed openings and one of 30 ordinary
openings. The new history regression failed in all three engines.

The final opening callback now preserves an intervening focus move.
All 144 delayed and ordinary opening checks passed, along with 48 default
focus checks and 432 steps in repeated keyboard sequences. The last build
also passed prebuild, the production output gate, lint, TypeScript, source
checks, mobile navigation, the mixed-input tests, 240 design assertions,
11 profile journeys and six history journeys per engine. The multi-hour
runs were on earlier builds. The 432-step replay used short pauses. A
further 12 sessions on the final build each held the launcher and a changed
Ultra Convert checkbox for 65 seconds apiece. All retained focus, value,
page and scroll position across clock updates and returned to the project
using Back. The separately checksummed `final-focus` receipts sit beside
the main archive.

### Evidence and limits

The local evidence includes the failed translation gates for the shortcut
and PDF labels, earlier layout attempts, the interrupted comparison runs,
the timed failure and the targeted reproductions. The final gallery reuses
the original and first-pass images after their original capture had finished.
It pairs them with 30 fresh screenshots from the last focus build. The
earlier trial that attempted to reconnect to the stopped baseline is
retained. The full gallery check passed on the refreshed file.

Only the local production builds were exercised. Website links were checked
for destination, input feedback and opening behaviour. No third-party
application was tested or changed.

The private archive `system7-tuning-20261229-ea56580.tar.gz` is kept outside
the checkout in the local review archive. All 37,327 members, including
34,785 screenshots, were read back and checked against the file manifest.
Live preview output and process identifiers were excluded. The SHA-256 is
`01a20429e3d6e78cc731d27a36b904ec7fa888c90ed09214964e5ff542acf6c4`.

## RegionSpoof UK — 29 December 2026

The [source record](PROJECT_SOURCE_RECORD.md#regionspoof-uk--29-december-2026)
describes Samuel’s attempt to enable Apple Intelligence by spoofing his Mac’s
sales region. All 12 files in the source checksum list matched. Bash parsed
the three commands and the build script. This review ran on Linux. The
M4 Pro results come from the repository. No extension was loaded here.

With just GREYMATTER selected, both runs pass the visitor’s rule even
though the original Mac could not use the model. Adding Foundation Models
separates the two runs. Tests cover all eight selections, including the
empty state, and check the six recorded readings independently. The
article explains the reduced kernel protections on the test machine.

### Compiled site

- Lint, TypeScript, the isolated production build and its checks passed.
  The build used 125 of 130 browser files and 254.5 of 260 KiB of initial
  compressed JavaScript. The graph has 42 projects, 110 nodes and 402 edges.
- Chromium, Firefox and WebKit each passed 16 article and demo journeys
  across four locales, plus eight phone checks at 320 × 568 and 390 × 844.
  Chromium review covered nine layouts from 320 to 1440 pixels, keyboard
  operation, reduced motion, the four concept steps, reset and return.
- In each locale, searching for Apple Intelligence opened the project.
  The graph linked the macOS capability, test record and independent work.
  Checks covered both directions, keyboard search, archive history, graph
  export and the profile anchor. The repository, pinned test record,
  upstream project and profile citation opened in a signed-out browser.
- The first graph check rejected a commit hash in a profile URL. That
  citation now follows the main branch while the article pins the evidence.
  The generic demo test missed checkbox changes, so the browser runner now
  checks keyboard selection and the two predictions directly. Early review
  scripts also assumed separate windows and history entries for graph nodes.
  The corrected checks follow the embedded article and archive history.
  Initial icon and resize sweeps lost their preview server. The failed
  receipts remain with the review evidence.
- Completed sweeps covered 736 Chromium icon states across all four locales
  at 320 and 1440 pixels, with no failed images or page errors. The three
  engines passed all 84 keyboard resize checks at 320 × 240 and 640 × 240.
  All eight local article and demo URLs served the expected project title.
  The delivered icon matched the [artwork manifest](SYSTEM7_ICON_PROMPTS.json).
- The local HTTP crawl passed 290 route groups, 301 asset groups and 136
  challenge groups. All 33 profile and navigation journeys passed across
  the three engines without a page error or failed request.
- In all four locales Chromium kept the two predictions readable in a
  320 × 240 demo window and at 720 × 500 CSS pixels, the viewport equivalent
  of 200% zoom on a 1440 × 1000 display. This tested reflow in the browser.
  The first two attempts missed the phone guide or sent resize keys before
  the previous frame had rendered. After dismissing the guide and waiting
  for each frame, all eight cases reached the last disclosure and reset.

### Public release

The [protected workflow](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/52450276372)
verified and deployed `0973a3fc040b357d041f1edc0fa0d76d77b696e1` at
04:52 UTC. The [article](https://samuelzhang.dev/en-gb/projects?project=regionspoof-uk)
and [comparison](https://samuelzhang.dev/en-gb/projects?project=regionspoof-uk&view=demo)
returned the expected titles in all four locales on `me.samuelzhang.co.uk`,
`samuelzhang.dev` and `www.samuelzhang.dev`. Each host served the reviewed
icon with SHA-256 `40f48d0d139ab4dbfeae0b6b5750e798fefa8002eedc95120ef559c0d39e72c5`.
All 27 HTTPS checks passed directly. Chromium opened the article and changed
the comparison on every host. On the main site I inspected the live article
and compared the changed readings at desktop and phone widths.

Nine live layout journeys, four search and graph journeys and four GitHub
destinations passed. The unmodified browser suite passed all 16 article
and demo journeys on each of the two `.dev` domains. On the UK domain,
the final network assertion failed on all 16 visits. The review network
refused the external Cloudflare Insights script. The recorded checks,
readings, links, image paths and layout measurements matched the passing
local results for every visit.

An independent repeat on the UK domain covered four locales at both
1440 and 320 pixels. All eight sessions opened the article, changed the
prediction and returned keyboard focus to the launcher. The site returned
204 HTTP 200 responses and eight redirects, with no failed requests to
the site or JavaScript errors. The external script remained unavailable
to this client. The default Python HTTP client also received 403 on the
article on each domain. The identified release client and real browsers
received 200. An earlier probe stopped before sending a request because
its wrapper dropped an argument.

The private archive `regionspoof-uk-20261229-0973a3f.tar.gz` includes the
failed and interrupted attempts. All 567 files matched their SHA-256
hashes on readback. The archive SHA-256 is
`6c9b7518dc9f5f0662d0833a42e05859df6c04108c970ce396e0f3f5f2b3727b`.

## Desktop performance and project delivery — 26 December 2026

| Deployment | Verified UTC | Running revision | Rollback image |
| --- | --- | --- | --- |
| [Desktop, graph and search](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/51888994398) | 03:30 | `0836f15742cb365fae89bdec5de42a0f4618e0ca` | `2fbee7b` |
| [Project packaging and search readiness](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/51900583459) | 05:24 | `fa86fcd01ecf7725a9a10ec91676a9288c381ea0` | `0836f15` |

Both protected workflows passed. The release record and running image agreed
on each revision. Each deployment passed seven canary and seven active
checks. The previous image was present after each switch.

### Downloads and responsiveness

Chromium 156 alternated between production builds of `4eeddac` and `fa86fcd`
in fresh browser contexts. The table shows UK English at 1440 × 1000. Sizes
are medians of five cold visits per build and count encoded response bodies
for the page and its same-origin resources. Times mark the last resource
download, which can finish after a page becomes usable. Each time is the
median of three visits per build at 10 Mbps, 35 ms latency and 3× CPU
slowdown.

| Direct view | Original KiB | Release KiB | Original time | Release time |
| --- | ---: | ---: | ---: | ---: |
| About | 4,418 | 4,404 | 4.18 s | 4.15 s |
| Project list | 6,221 | 2,926 | 5.57 s | 2.89 s |
| Am I Broke? article | 5,891 | 997 | 5.24 s | 1.25 s |
| Am I Broke? demo | 6,281 | 1,018 | 5.57 s | 1.39 s |
| Knowledge graph | 4,358 | 1,064 | 4.05 s | 1.38 s |

A second sweep covered all 41 articles and 23 embedded demos with one cold
visit per build at 1440 and 320 px. All 256 visits succeeded. The release
transferred fewer bytes in every one of the 128 comparisons. The median
reductions across routes were 85.2% for articles and 86.5% for demos on
desktop, and 2.8% and 16.3% at 320 px. The four external destinations were
tested as links.

The demo mounted in 744 ms under throttling, down from 961 ms. Without
throttling, it mounted in 169 ms, down from 218 ms, while the last response
took 500 ms, up from 458 ms. The unthrottled largest contentful paint for
About rose from 96 to 132 ms.

Closing a directly opened demo now loads the article on demand. On the
throttled connection, the median time from close to the first frame showing
the article changed from 56 to 689 ms. The next transition to the project
list changed from 56 to 60 ms. The release keeps figures in the article
bundle. In an intermediate build, the figures queued behind the desktop icons
and the article took 3,295 ms to appear. A browser check guards request
order.

Warm project search used 144 matched inputs per build per language. Median
time from input through layout fell by 58–62% across the four locales.

| Locale | Original | Release |
| --- | ---: | ---: |
| UK English | 27.0 ms | 11.3 ms |
| US English | 34.3 ms | 13.1 ms |
| Simplified Chinese | 34.2 ms | 13.1 ms |
| Traditional Chinese | 34.6 ms | 13.1 ms |

The queries and result counts matched. A seeded comparison of 300 frames with
80 graph markers returned identical caption positions. The placement routine
took 128 ms in place of 1,000 ms. These synthetic measurements use a shared
host. Timings vary with CPU and network contention.

### Changes and limits

A maximised window defers covered artwork and the contents of unseen windows.
Windows retain state after their first appearance. About keeps the visible
desktop artwork. Games and profiles load on demand. The initial JavaScript
budget fell from 270 to 260 KiB gzip. Measured startup JavaScript went from
267.9 to 253.8 KiB on `0836f15` and 253.5 KiB on the final release.

The first release increased the browser file count from 125 to 130. The
second removed four unreachable demo imports. The remaining 23 embedded demos
have a typed registry. The four website examples still supply search text at
build time. Browser output fell by 431,585 bytes to 123 files (5.15 MiB).
Traced application output fell by 315,950 bytes. A cold visit already skipped
those four demos. The second release alone saved 650 bytes on the sample
article and 6,316 bytes on its demo at both widths. Request counts stayed the
same. In this separate three-run comparison the desktop demo mounted in 788
ms, up from 753 ms. The article appeared after closing it in 720 ms, up from
719 ms. The application still enforces the 130-file limit.

The repository inventory found 240 application sources and 28 further sources
used by indexing or checks. The audit identified a consumer for every managed
source, public asset and script within its scope. Retired demo sources still
support localisation checks. The three pairs of matching microrobot images
keep their distinct public addresses.

Projects and Find share a validated index per language. The four search files
matched the original build byte for byte. Each window keeps its own query.
Project filters remain shareable. With scripts held back, all three browsers
let visitors type into the original server-rendered field, then discarded the
edit when the app took over. The field now stays read-only until the shared
URL is applied. The first accepted edit updates results and the URL.

### Verification

Both releases passed the profile, graph, locale, catalogue, icon, search,
security and production build gates. Upgrading three transitive `semver`
entries cleared the one moderate audit finding. The final dependency check
verified 306 signatures and 60 attestations. Each local HTTP sweep passed 285
route groups, 300 asset groups and 136 challenge groups.

Chromium, Firefox and WebKit each passed 942 journeys per release. Per engine
these covered 328 articles, 136 sections, 216 demos or website destinations,
40 PDFs, 56 games, 96 system apps, eight no-JavaScript pages, 56 missing
routes and six themes. The release passed ten loading checks per engine plus
the recovery, resize, phone layout, arcade, mobile navigation, profile,
history, Finder and locale suites. Some supplemental checks used the same
application source before the last two test edits. The PDF and maths checks
passed 24 reader cases and 27 equation and CV cases. Four PDF fault-injection
cases recorded expected worker errors. Retry restored the real worker without
additional page errors.

After fixes to headings and landmark names, axe 4.14.1 reported no violations
or incomplete results in 162 Chromium audits. These cover the automated rules
and tested states. The compiled icon check passed 720 checks across eight
profiles, with 7,786 image observations, 7,046 visible decodes, no failed
images and no page errors.

#### Visual comparisons

Of 62 fixed-time screenshots at 320–1440 px, 61 matched the first release
pixel for pixel. One pixel in the 1440 px Traditional Chinese Experience view
differed by one level per colour channel. Against the original build, all 62
matched active window, text and geometry, and 57 matched every pixel. Two
About views had six different button-edge pixels each. Two views at 1024 px
differed by one or two colour levels in their outer shadows. The review
included real narrow-screen captures in UK English and both Chinese editions.
All 46 full demo comparisons at 320 and 1440 px matched on text, styles and
geometry across 13,917 rendered elements. An intermediate stylesheet order
changed the coverage experiment's height by 4.75 px on desktop and 23.75 px
on phones. Restoring the base styles before shared controls corrected the
change. The loading suite now checks control spacing. Ten additional demo
pairs matched text, font and geometry. The desktop CFD view differed at one
edge pixel.

Contact and YASA share a booking URL. The unused YASA toolbar action was
removed because YASA opens its own website. All 24 Contact screenshot pairs
matched the first release exactly. Keyboard checks used a local response at
the published address and confirmed a separate tab with no access to the
opener. No bookings were made.

#### Council review and failure recovery

Two three-stage councils each used three independent OpenAI reviewers from
one model family, anonymous rankings and a chair's synthesis. Their reviews
guided the loading, focus, retry and packaging checks. In an early build,
retrying from Find left Projects showing an error. Another test found
keyboard focus on a launcher behind a maximised window. Shared search state
and inert hidden launchers fixed both. Synthetic tests covered delayed and
missing scripts, locale switches, last-reader cancellation, timeouts and
shared recovery. A tab left open across releases may request an obsolete
script. In a simulated switch from the original build, Chromium and Firefox
recorded two browser error events each and WebKit recorded one when that
script returned 404. Other windows remained usable. Reloading restored the
affected view in all three browsers.

#### Test stability and repeatability

The two commits after `a438a35` changed tests only. When a profile test
selected a new document before the first page had rendered, WebKit cancelled
the previous PDF and its worker. The test now waits for the selected page.
Five consecutive runs passed 55 interactions with no failed requests. In
three of 20 starts on a 390 px WebKit screen, the initial filter check ran
while Projects still displayed its loading state. All 20 visits accepted a
search once the field appeared. The same race appeared in an intermediate US
English landscape run. The final mobile test waits for the editable field and
checks the same keyboard and size requirements. The full 12-case set passed
twice in WebKit and Firefox.

One intermediate WebKit run failed to detect the close button outline after
programmatic focus at 320 px. Keyboard navigation away from the button and
back showed the 2 px outline on all 32 repeats, including 20 in WebKit, with
and without the phone guide. A Firefox run timed out opening Quick List after
the guide. The same 320 px keyboard journey passed 24 repeats in Firefox and
six each in the other browsers. Event traces showed that Enter activated the
correct button in every repeat. The cause of the timeout remains unconfirmed.
The superseded Firefox run was stopped after that failure and recorded two
additional page closures during shutdown. A fresh full crawl on `fa86fcd`
passed in all three engines.

Two builds from different directories shared all 300 public files. A strict
filename comparison failed on 25 generated JavaScript chunks. The only
differences were four generated entry IDs, factory order and four local
variable names. Static scope checks confirmed that references still resolved
to the same declarations. Rebuilding the final revision in the same directory
reproduced all 123 browser files and all 300 public files after accounting
for the build ID in the manifest paths.

The archive retains failed and interrupted attempts. Some preview processes
stopped after termination signals. This interrupted recovery, CI, visual and
browser runs. One intermediate CI process finished the checks but stopped
while archiving its results. The final CI archive passed a full readback.
Browser reruns used isolated loopback previews. The test fixes cover PDF
selection by name, visible equations, CV destinations, the phone guide and
timed game controls. A search probe initially required a unique result for
terms that occur in five projects. Adding “SARSA” isolated the Study RL
example.

#### Public checks

After the second release the public checks passed on `me.samuelzhang.co.uk`,
`samuelzhang.dev` and `www.samuelzhang.dev`. The 75 HTTP checks covered
language and security headers, regional CVs, search indexes and static
assets. Desktop Chromium and 320 px WebKit passed 45 browser assertions and
72 destination and search checks. All ten sampled production visits
transferred less data than before the first release. On desktop the sample
article went from 5,891 to 996 KiB and its demo from 6,280 to 1,017 KiB.
These were single visits per URL and width.

The first public probe navigated away as soon as a PDF button received focus.
Two of the three WebKit profiles reported a cancelled worker and PDF fetch.
The final run required a rendered first page on each host and recorded no
page errors. In 12 separate 320 px WebKit visits to the public sites, one of
six immediate departures reported these errors during navigation. All six
that waited for the first page were clean. All 12 reached Skills without an
HTTP error. On loopback, 20 visits per build covered both ordinary and
deliberately delayed downloads. Each visit reached Skills and reopened the
PDF successfully. The intermittent public cancellation remains a limitation
of rapid navigation.

### Recovery and evidence

The application container had no mounted data volumes. No live rollback was
performed. Simulated rollback checks passed. The source archive for `2fbee7b`
matched all 714 Git blobs. A second export of `0836f15` matched its source
archive byte for byte. Both runtime archives matched their stream digests.
Desk data stays in each browser. Each engine exported a synthetic bilingual
note, imported it in a fresh profile on the release build, reloaded and
reopened it. No visitor data was copied.

| Private recovery file | SHA-256 |
| --- | --- |
| `2fbee7b` source | `40bc4b86044e7dc630601d73d032f627e03d5e32e4e71a9a3063459e441fd159` |
| `2fbee7b` runtime | `e9547bcc0fb67f1963ea298f8224003b1448e008b0582927e4c68c74bd3e3fe8` |
| `0836f15` source | `b4bb0d03492f7a8a9b8a66f143720554e44078f111e03159a9de434ff2cb6cf2` |
| `0836f15` runtime | `25cc80024ff8a7adceb2e2f6cb6c30e643364ae11a7c0d0751f16b91161fdc1b` |
| `0836f15` local CI, 435 files | `693ea59f2bcec0132b75a0aa1e7974d065411e90f28e018ebc40834d9ea4a42e` |
| `fa86fcd` local CI, 435 files | `9df5b6390f8e5daa7a1be3ebb948d73146952123ab7d0d6dfb99f3c8237809f7` |

The private QA archive is
`~/.local/share/samuel-homepage/review-archive/desktop-performance-20261226-fa86fcd.tar.gz`.
All 7,240 files matched their manifest on readback. Its SHA-256 is
`7f5af9e89ad18df8ba8fdae3f3a6cdfce34c82126c7679b2193ba3bce5ca78e8`.

## Project article layout production release — 14 December 2026

The protected workflow deployed `2fbee7b5a3449bc7a1d5284eb2ee6b72ea8136a5`
at 19:22 UTC. The VPS reports the same revision as healthy, with seven
passing canary checks and seven passing active-release checks. The preceding
application release is recoverable at `9f31c49`.
[Deployment run](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/49368901317)

The exact-commit workflow passed 942 Chromium journeys and the recovery,
resize, phone-space, game and mobile checks. The public sweep passed
36 HTTP checks and 42 browser journeys across `me.samuelzhang.co.uk`,
`samuelzhang.dev` and `www.samuelzhang.dev`. Each host served the revised
article in UK English, US English, Simplified Chinese and Traditional
Chinese. Six original gallery images matched their reviewed source bytes
on every host. Desktop Chromium and 320px Traditional Chinese WebKit
exercised the visible story sections, inline figures, full-size inspection
and keyboard focus, concept steps and responsive microscope comparison.

The 42-file release archive was read back and checked against its member
hashes. It is stored at
`~/.local/share/samuel-homepage/review-archive/project-reading-production-20261214-2fbee7b.tar.gz`
with SHA-256
`f67ba1da71207b57cc7466b9f026cde530ca3fde14a6f1c7efdc9ac4ca8f08cb`.

## Project article and figure layout — 14 December 2026

Project documents place the motivation, contribution and method directly in
the reading order. Figures use titles and captions and keep inspection and
source links below the image. Small comparison figures share a row on wide
windows and stack on phones. The concept diagram has an article section with
all four explanations and retains playback and manual step selection.
The project toolbar retains the System 7 launch controls. The design
review used [Unslop by Damir Sokolovsky](https://heydamir.design/unslop)
and Astryx’s documentation layout as references.

The first compiled layout passed 584 Chromium journeys across all four
locales at 320px and 1440px, covering 328 project documents, 216 demo or
site journeys and 40 PDF journeys. The focused article suite passed
56 desktop Chromium and narrow WebKit journeys. These exercised the text
sections, image sizing and decoding, keyboard inspection, paired microscope
images and manual diagram steps. The follow-up compiled image-inspection
pass verified keyboard focus on the native-size frame and repeated all
328 project document journeys. Keyboard playback, pause, replay and
reduced-motion checks passed. The review is local to
`review/portfolio-copy-20261213`.

The final Ultra Convert method rewrite passed the production build and
eight compiled browser journeys covering all four locale editions.
The 39-file review archive includes the production before-state captures,
compiled screenshots and failed browser fixture attempts. Every member
matched the original and its recorded SHA-256. The archive is
`~/.local/share/samuel-homepage/review-archive/project-reading-layout-20261214.tar.gz`
with SHA-256
`c6af6e1e953d8ec4d758d181bc92cb25f38f2948bddc899ff61307c9a16ad94e`.

## Project stories production release — 14 December 2026

The protected workflow deployed `9f31c4942e2e06599169029b9d58ae5a958589e8`
at 17:15 UTC. The VPS activation receipt identifies that revision as healthy,
with seven passing canary checks and seven passing active-release checks.
The previous application revision remains recoverable in Git at `ad88523`.
[Deployment run](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/49342235342)

The release includes 34 main projects, seven linked chapters, two retired
project redirects, updated stories in all four locales and four refreshed
CVs. The exact-commit CI run passed 942 Chromium journeys and the recovery,
resize, phone-space, game and mobile checks. Its HTTP crawl passed 285
route groups, 300 asset groups and 136 request challenge groups.

The public verification passed 54 HTTP checks and 30 browser journeys
across `me.samuelzhang.co.uk`, `samuelzhang.dev` and `www.samuelzhang.dev`.
All three hosts passed TLS, transport and security-header checks. The two
retired links redirected within the same host in all four locales.
The four CVs and four new gallery images matched their reviewed bytes on
every host. Desktop Chromium and 320px Traditional Chinese WebKit
exercised chapter and parent links, figure sizing, COVERD and GROWMAT
descriptions, and the MeshGraphNet result. Finance and CFD screenshots
were captured at phone width.

The 342-file archive was read back and verified against its original
members and adjacent manifest. It is stored at
`~/.local/share/samuel-homepage/review-archive/portfolio-production-20261214-9f31c49.tar.gz`.
Its SHA-256 is `3a9956fd1bd76a83f48b01549e39ff1bdb3ce6ae6faad8d451bbf8425eaea8fd`.

## Questionnaire cross-check — 14 December 2026

Rechecked the 44 filled entries in the owner’s project-questions CSV against
the assembled stories, demos, figures and archive. Five entries received
further edits. Browser View explains the shared code-server session.
GROWMAT describes the former manual workload calculation and continued
Analytical R&D use. Am I Broke? describes the proposed assistant for tax
and investment questions, and Sequential Decisions places the founder
example during COVERD’s operation.

The original MeshGraphNet notebook at `4833a1a` contains the saved
relative-L2 value of 0.0165. Its edited counterpart has no saved output
for that evaluation. Both public CFD demo views now name the original
notebook and state that the evaluation set was also checked during training.
See [the CFD source notes](ACADEMIC_PROJECT_RESEARCH.md#neural-cfd-surrogates).

The full prebuild, standalone compilation and output gates passed. The
compiled preview passed 48 scoped browser checks across all four locales
at 320px and 1440px. The checks cover the four changed openings, the
finance gallery image, and the CFD Results and Architecture views. The
first run timed out once opening the results before the active view had
finished loading. The final run waited for the motion player before
activating the results with the keyboard. The Traditional Chinese phone
screenshots were visually checked.

The 11-file archive, including the row-by-row review and both browser
receipts, was checked against its original members. It is stored at
`~/.local/share/samuel-homepage/review-archive/portfolio-question-crosscheck-20261214.tar.gz`
with SHA-256
`763c0d61cef6ef2e09015d26e51e1eab2ea6edf045f6a68d235fe2f5fe77b120`.

## Project stories and chapters — 14 December 2026

The project windows open with Samuel’s first-person descriptions in all four
locales. Three parallel project reviews used the 44 completed owner answers,
source repositories, public tools and selected research reports. Named
collaborators, simulated reviewers and documented measurements retain their
scope. COVERD’s completed pilot and October 2026 closure appear in the project,
profile and four CV editions. GROWMAT records use in Analytical R&D after
handover. An infrastructure inventory check and bounded incident searches
did not establish a public-safe date or recovery duration for the Home Lab IP
change. The story uses Samuel’s account of restoring access to most services.

Files shows 34 main projects. Seven chapters retain their original addresses
and demos and appear in their parent projects, search and the graph. The
Venture Planning address redirects to Coursework & Ideas. The Accelerator
Environment Planner address redirects to Files. Their unused implementation
modules remain in the repository and the public routes no longer load them.
The previous review revision is recoverable at `fea5530`.

The project windows retain their System 7 controls and icons. Figures fit
their source proportions within the window and retain keyboard-scrollable
inspection at original resolution. Two new Am I Broke? captures show the
fictional net-worth and annual renewal views. Two Parliamo captures show
the public Word Quest and Course 3 views. The source dimensions and hashes
are in [Original showcase image sources](VISUAL_SHOWCASE_SOURCES.md).
The Traditional Chinese CV was rebuilt with its maintained fallback fonts
because the original faces were unavailable. All four CVs retain two A4
pages and the six other link targets.

The full prebuild, lint and compiled standalone output checks passed. The
graph gate passed 41 checks with 108 nodes and 396 edges. The final compiled
Chromium matrix passed every route at 320px and 1440px across UK English, US
English, Simplified Chinese and Traditional Chinese.

| Browser journey group | Passed |
| --- | ---: |
| Project documents | 328 |
| Demos and linked sites | 216 |
| PDF journeys | 40 |
| Desktop utilities | 96 |
| Site sections | 136 |

An additional 50 journeys checked keyboard chapter links, legacy redirects,
and embedded archive navigation. Another 333 checks covered all 37 entries
in 22 galleries, including original-size inspection and a 320px Traditional
Chinese WebKit sweep. Focused review passes on the earlier compiled build
covered 44 product, 48 research and 40 learning journeys. The saved receipts
include the gallery frame correction and WebKit fixture attempts before the
final check waited for the active view and lazy media to load.

The 151-file review archive is stored outside the checkout at
`~/.local/share/samuel-homepage/review-archive/portfolio-stories-20261214.tar.gz`.
Every member was read back and checked against the original and its SHA-256.
The adjacent manifest records each file. The archive SHA-256 is
`e9f422e68c9f32764b2eb6801697689bbce84fbd4fb4095569b3daab5826ad30`.
The review is local to `review/portfolio-copy-20261213`.

## Expanded project audit — 13 December 2026

The audit covered all 43 catalogue projects and the SideQuest field journal.
It compared contributions, public descriptions, software behaviour, figures
and relationships with the project repositories, published documents,
recorded experiments, or Samuel’s firsthand account. The portfolio now says
SCDF Personnel used the tool Samuel built to assess exposure risk and estimate
possible staff isolation. YASA is recorded as independent work. The research
projects state Samuel’s end-to-end responsibility and illustrate specific
model comparisons. The Microrobot retraining table reports RMSE 0.0204 and
MAE 0.0141 on its normalised depth scale. Safe Learning to Defer retains all
three authors, names Samuel’s architecture contribution and identifies the
simulated reviewer.

Corrections also cover the seven Parliamo programmes, the Bandit Lab’s paired
Bernoulli runs, STUDY-RL’s scoring, CV Studio’s workspace boundary, GROWMAT’s
configured schedules and the venture critique’s authorship. An unresolvable
SideQuest host was replaced with the final event-day commit. Orbital Lab
references now point to OpenStax and NIST after the original host’s certificate
check failed. The private infrastructure map passed structural validation
with partial coverage. The public lab demo represents a saved Compose
configuration and simulated backup behaviour.

The full prebuild, lint and standalone output checks passed. The expanded
Chromium crawl passed all 856 journeys in UK English, US English, Simplified
Chinese and Traditional Chinese at 320px and desktop widths.

| Journey group | Passed |
| --- | --- |
| Project descriptions, metadata, resources and navigation | 344 |
| Working demo controls and external project destinations | 240 |
| PDF opens and reads | 40 |
| Desktop utilities and related application routes | 96 |
| Desktop sections and case stories | 136 |

Another 297 checks exercised every one of 33 image entries across 21
galleries, including the original dimensions, alt text, captions, source
links and full-size controls. That sweep includes a 320px Traditional
Chinese WebKit pass. Focused browser checks included
20 research journeys and eight keyboard journeys for graph and profile
relationships. The graph has 110 nodes and 398 links. Eight additional
journeys exercised the insurance experiment’s controls and confirmed the
Orbital Lab references. All 61
checked public destinations passed after the link repairs. CV Studio backend
behaviour was exercised with synthetic local fixtures. Native installs,
new model training and home-lab restore tests were outside the review.

The local 135-file archive includes the report, project questions, screenshots,
public source and path checks, and failed and final browser receipts. Every
archive member was read back and verified against its SHA-256. The archive is
`~/.local/share/samuel-homepage/review-archive/portfolio-expanded-audit-20261213.tar.gz`
with SHA-256
`412aac2ab9745ca995285655578f9522e615a67dcb61c49f57998258e9371fd9`.
The production release record is shown below.

## Project figure sizing and owner confirmations — 13 December 2026

Project galleries, CFD forecasts and the MRI source comparison share a figure
viewer. It fits the original proportions inside the window and opens a
keyboard-scrollable view at original size. On the 320px check, the CFD
forecast now fits at 242px instead of opening at 700px. The MRI comparison
shows the whole sheet in 224px. Its full-size view displays the original
2,200px image. On narrow windows, stacked microscope comparisons give each
image more space. The first image measured 220px at a 320px viewport, up from
119px. The interactive spectroscopy chart still pans at its readable width.

Samuel confirmed that COVERD is in pilot, and that he contributed data to the
molecular-recognition study as a co-author. The portfolio reflects both in
its four locales. Marsh’s operational use remains private.

The complete prebuild, lint and compiled output check passed. The final build
passed 27 focused browser journeys across Chromium and WebKit, 18 geometry
samples across three widths, and two live keyboard window resizes of the
CFD and MRI figures. The maintained archive-window resize checks passed 56
journeys across both engines. An earlier WebKit check tried to decode an image
as its source attached. The final check waits for the current image to load.
Figure inspection shows the original pixel dimensions and permits local
keyboard panning. All checks ran on previews.

The 88-file local archive includes the project fact checklist, comparative
screenshots and failed and final runs. Its members passed a SHA-256 read-back.
The archive is
`~/.local/share/samuel-homepage/review-archive/portfolio-figure-sizing-20261213.tar.gz`
with SHA-256
`b3685230123183489efa3e8fea2cfecff1f1e44e4085be7d214b57b94726c5c4`.

## Project copy and translations — 13 December 2026

Three reviewers traced 43 catalogue entries, 29 project experiences, 10 career
and education records, 18 skills and six documents to their source. Nine
catalogue entries needed corrections. YASA opens a real calendar, Ultra Convert
now links to the release series, and the current Parliamo course has 91 short
lessons and 65 grammar units. The finance import exercise identifies its
September version and explains two cases where the December importer behaves
differently. The MRI plot identifies the model behind a correlation of 0.193.
Samuel confirmed that the GROWMAT team switched from its spreadsheet for daily
planning. The lab map describes a six-service configuration and a backup schedule.
The private inventory passed its structural check with partial coverage.
Runtime availability and a completed restore were outside this review.

Reviewed UK and US English, Simplified Chinese and Traditional Chinese. The
translator returned localised descriptions and explanations for every one of
the graph’s 109 nodes and 404 links. Education and all four downloadable CVs
omit the Imperial MSc result at Samuel’s request. PDF text comparisons, rendered
page comparisons and the 32 original link targets and rectangles passed. The
Traditional Chinese PDF retained its embedded typeface through a direct edit
to the text stream. Its corresponding TeX source was updated too.

The complete prebuild, lint and compiled production-output check passed on
the local review branch. The browser checks exercised the following paths.

| Journey | Result |
| --- | --- |
| Project detail, titles, summaries, sharing descriptions, source links and document sections | 172 of 172, covering 43 projects in four locales |
| About, RUN/HACK, Home Lab, Documents, Contact, COVERD, Education and YASA | 32 of 32, including phone layouts, keyboard navigation and a sample run |
| Graph to CV, timeline and related project | 12 of 12 in Chromium, Firefox and WebKit, including a 320px window |
| Ultra Convert, finance import and venture exercise controls | 12 of 12 across four locales |
| Initial HTML sharing descriptions and downloadable CV byte hashes | 24 of 24 route responses and four of four PDFs |

A first-load check reproduced duplicate page descriptions when the desktop
mounted before streamed route metadata arrived. The server now includes the
metadata in the initial head. Browser checks assert a single description that
matches the visible project in each locale. Historical study metrics were
compared with the recorded studies. Model training, live customer outcomes
and operational recovery were outside the test scope.

The local archive contains 100 files, including the seven-page review, per-project
source notes, failed runs and final screenshots. Every archived member was read
back and verified against its SHA-256. The archive is
`~/.local/share/samuel-homepage/review-archive/portfolio-copy-review-20261213.tar.gz`
with an adjacent manifest. Its SHA-256 is
`8931695248678dc62cf6b9e4379421cb044e9c860ba42589189280634fab61c8`.
The December 12 production release is recorded below.

## Navy controls production release — 12 December 2026

The protected workflow deployed `ad885235e031a6c762fa4e893fd8d6540e6b5647`
at 14:00 UTC. The main verification and deployment jobs both passed. The VPS
activation receipt identifies the same revision and healthy image, with seven
successful canary checks and seven release checks. The original version remains
available on GitHub at `system7-before-harmonisation-20261212` (`683589f`).
[Deployment run](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/48981334106)

Before release, the About drawer showed a 3px navy left edge on all three public
hostnames. After release, `me.samuelzhang.co.uk`, `samuelzhang.dev` and
`www.samuelzhang.dev` served matching hashes for all four stylesheets on About.
Each hostname passed certificate, homepage, Arcade, security-header and
same-host HTTP-to-HTTPS redirect checks.

Seven routes passed on each hostname in English desktop Chromium and
Traditional Chinese WebKit at 320px, for 42 public route checks. The drawer
edge was gone, the active phone switcher was navy with one or multiple windows
open, and both buttons in the Neural CFD toolbar measured 284px wide on phones.
The gold Arcade hint cleared the last game button. No page errors or horizontal
document overflow were observed. Phone checks used browser emulation. An initial
WebKit check sampled the toolbar before a button was visible on the UK host.
The final check waited for a visible button and the screenshot waited for visible
icons to load.

The 40 release evidence files were read back and hash-verified in
`~/.local/share/samuel-homepage/review-archive/navy-controls-production-20261212-ad88523.tar.gz`.
The adjacent manifest records each file hash. The archive SHA-256 is
`b8331eaea17b6d4e5289bffc06bfa2bac4846dfc5414d1feebfb4b97d64213fd`.

## Navy controls and button layouts — 12 December 2026

The revised proposal restores the original navy window switcher, raised
Skills summaries, cabinet, patterned tabs and instrument captions. A pixel
comparison of the resting Projects drawer in About at 320px and 1280px found
differences only in its first three pixel columns. With keyboard focus, the
drawer showed white type on `#11177a` and Enter opened Projects in Chromium
and WebKit. Both single-window and multi-window phone switchers retained the
navy current app.

About, Skills, Documents, Contact and project windows share action-row
spacing and compact wrapping. At 320px, the standalone Neural CFD document's
Back button grew from 139px to the launch row's 284px. CV navigation fitted
three buttons into two rows. Contact's two email commands measured 104×44px
each on the phone, and the desktop retained both original label widths.
The phone Arcade kept its navy and gold colours. Its scroll hint measured
12px and cleared the rightmost game button.
[Design guidance](SYSTEM7_DESIGN_BENCHMARK.md#navy-controls-and-button-placement)

The final compiled build passed lint, TypeScript and the output budget
(263.6 KiB initial JavaScript gzip). Prebuild covered icons, profile, graph,
locales and the other static gates. Keyboard, control sizing, focus, current
window and wrapping checks covered seven routes in five viewport/locale
profiles across all four locales. The project catalogue verified the visible
buttons in 112 action groups across all 43 documents in each of Chromium
at 320px (English) and WebKit at 390px (Traditional Chinese). Every measured
target fitted its row and was at least 44px in both dimensions. All 11
profile journeys and four maintained WebKit mobile UI profiles passed.
Phone measurements use browser emulation. Copy feedback was tested with a
disposable clipboard stub.

Two early checks ran before the requested DOM or focus style had settled.
The catalogue now waits for hydration and the open disclosure. The focus
check waits for its applied colour. An initial mobile UI run also sampled
Search before it was visible in one landscape profile. That profile passed
on the baseline and in the final maintained suite.

The icon runner initially timed out at the final keyboard shortcut after a
project window closed. Window closing returns focus on the next animation
frame. The check now waits for the menu or desktop launcher to regain focus
before sending the standalone shortcut. A separate close-and-reopen journey
observed the Apple menu receive focus and the shortcut open the secret window
at both 320px and 1440px. The corrected compiled audits passed all 188 identity
states and 1,848 visible image decodes with zero image failures or page errors.

The three-page visual comparison, original and revised screenshots, failed
receipts and final checks are among 254 files read back and hash-verified in
`~/.local/share/samuel-homepage/review-archive/system7-navy-controls-20261212.tar.gz`.
The adjacent manifest contains the per-file hashes. Archive SHA-256
`9de504f0e65d106d6a1ffcda43b76de749697c218834e82bd075d7e6f4376ceb`.

## System 7 accent-bar review — 12 December 2026

The review starts at `683589f`, tagged `system7-before-harmonisation-20261212`.
The standalone Git bundle at
`~/.local/share/samuel-homepage/review-archive/system7-before-harmonisation-20261212.bundle`
passed Git verification and restored that revision into an empty repository.
The proposed styling is on `design/system7-harmonisation`.

The CSS inventory covered all 60 tracked stylesheets and identified 179
declarations to inspect. Matched browser captures covered 16 English desktop
entries, six English phone entries and seven Traditional Chinese phone entries.
All 29 comparisons loaded without page errors or horizontal document overflow.
The catalogue also captured all 43 project documents and all 25 embedded demos
before and after, at their initial views. The visual report contains eight
annotated comparisons and the screenshot catalogue.

On the 320px Projects screen, a selected file now carries the navy highlight
and a sole open window is recessed gray. In Desk Arcade the phone scroll cue
previously covered the last game button. The revised tray gives the hint its
own space at both ends. Skills retained keyboard-operated disclosures and a
44px minimum target. The four scientific exhibits passed 16 Chromium/WebKit
checks at 320px and 1440px for their revised captions and controls.
[Revised design guidance](SYSTEM7_DESIGN_BENCHMARK.md#navy-controls-and-button-placement)

Prebuild and the optimized production build passed, including profile, graph,
locales, icons and output budgets (263.6 KiB initial JavaScript gzip). The final
compiled Chromium icon check passed all 188 identity states at 320px and
1440px, with 1,848 visible image decodes and zero image failures or page errors.
All 11 profile browser journeys passed after correcting two checks that also
failed on the original revision. Those checks assumed the CV immediately
preceded Growmat and that Growmat was the first project in Recovery.
The mobile chrome changes also passed four Chromium/WebKit navigation profiles,
four startup checks and four WebKit phone UI profiles before the final
scientific-caption edits. Phone results use browser emulation.

The original failing receipts, compiled checks, screenshots and 21-page
visual report are among 336 files read back and hash-verified in
`~/.local/share/samuel-homepage/review-archive/system7-harmonisation-20261212.tar.gz`.
The adjacent manifest records each member hash. The archive SHA-256 is
`b8b9585ab651ea025afdd688bb468435a1ff4e632067ebe5ce9f485dbcf915b6`.

## Minefield production release — 4 December 2026

Revision `8e2404710323a298e5153e4717513302a2df84bd` was pushed to `main` and
deployed at 12:49 UTC. Both GitHub Actions jobs passed and the VPS activation
receipt reports the exact revision healthy after seven canary and seven
release checks. [Deployment run](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/47335502035)

The initial local release audit stopped on new advisories. The release updates
Next.js and its ESLint configuration to `15.5.29`, the scoped TypeScript ESLint
minimatch override to `11.0.10` and ESLint's locked cross-spawn to `7.1.2`.
All 52 distributed Next lint plugin files match the previous version byte for
byte. The locked install and `check:release` passed, including the optimized
build, output budgets, 306 verified registry signatures and 58 verified
attestations. The updated audit reported zero vulnerabilities.
[Next.js advisory](https://github.com/advisories/GHSA-7qx7-33qx-rqx2) · [minimatch advisory](https://github.com/advisories/GHSA-cf2h-pxjq-68xw) · [cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)

All 12 compiled arcade profiles passed across four locales in Chromium at
320px and 1440px and in WebKit at 320px. Six public browser profiles across
`samuelzhang.dev`, `www.samuelzhang.dev` and `me.samuelzhang.co.uk` confirmed
blank opening squares with numbered edges. The desktop centre click revealed
33 squares on each hostname. The Traditional Chinese 320×568 WebKit corner
tap revealed 32 and displayed the updated help. The narrow screenshot shows
the board and its clues within the window. Each hostname passed certificate
verification, home and arcade HTTPS responses, security headers and same-host
HTTP redirects. The public phone checks used browser emulation.

The 26 release evidence files, including the initial failed audit, passing
local and public checks, screenshots and the exact VPS receipt, were read
back and hash-verified in
`~/.local/share/samuel-homepage/review-archive/minefield-release-20261204-8e24047.tar.gz`.
The adjacent manifest records each member hash. The archive SHA-256 is
`fff733cc73f3a31da405efe7cf245b414e7894eef4dfec83ecc04a02b6baa966`.

## Minefield opening reveal — 27 November 2026

The live `samuelzhang.dev` arcade reproduced a one-square opening. A desktop
click on the fourth row and fourth column and a phone-sized tap on the top-right
corner each revealed a single `1`. The existing generator already protected
the selected square. For the default seed, 44 of 64 possible starting squares
had at least one neighbouring mine and opened as a lone number.
Early Windows Minesweeper also protected the first square by relocating a mine
if needed. [Donner interview](https://www.shacknews.com/article/120300/bet-on-black-how-microsoft-and-xbox-changed-pop-culture?page=4)

Minefield now places its ten mines on the first unflagged reveal, outside the
selected square and its in-bounds neighbours. Connected blank squares and their
numbered edges open together. Flags placed beforehand stay covered. The same
opening rule applies after New field. The arcade help describes the rule in all
four locales.

The compiled build revealed 33 and 32 squares for the same two starting moves.
The desktop and 320×568 screenshots show both the cleared area and its clues.
Across 6,400 starts on 100 seeds, each opening square had zero adjacent mines
and every board had exactly ten mines and accurate clues. The automated reveal
check covers the connected blank area, its numbered edge and a flag within the
opening. Production compilation, output budgets, lint, TypeScript and the
profile, graph and locale gates passed.

All 12 arcade profiles passed across four locales in Chromium at 320/1440px
and WebKit at 320px. They exercised centre, edge and corner openings, a flag
placed before the first reveal, touch and keyboard input, focus, wins, losses
and resets. Four additional Traditional Chinese mobile UI profiles passed
at 320×568 and 844×390 across both engines. These are emulated phone checks.

The 50 pre-release evidence files, including screenshots, the tested patch and
passing build and browser receipts, were read back and hash-verified in
`~/.local/share/samuel-homepage/review-archive/minefield-opening-20261127.tar.gz`.
The adjacent manifest records every file hash. Archive SHA-256 is
`df30c36fde3c33059d065cd9e13cfc268b654cb72b3534f1f9167931bce6cdfb`.

## Symmetric public-domain verification — 13 November 2026

Fresh independent checks pass for both `https://samuelzhang.dev` and
`me.samuelzhang.co.uk`. Each hostname has a currently valid TLS 1.3
connection, returns the expected security headers and upgrades HTTP to HTTPS with
a 301 on the same hostname. All 12 initial JavaScript/CSS asset paths and body
hashes agree between the domains. On each host, all 43 canonical icon PNGs plus
the favicon and touch icon match the reviewed source bytes. The generated app
manifest passes schema, same-host icon URL and cross-domain body-parity checks.

Each domain passes the same 24 functional profiles: eight Chromium and eight
WebKit phone UI journeys in four locales at 320/390px, four detailed game profiles
and four 12-window navigation/focus journeys. Two additional origin journeys
verify a fresh root startup/guide, actual Traditional Chinese PDF canvas rendering
and a desktop Ultra Convert direct demo link. Total: 50 public journeys, with no
JavaScript errors. Actual PDFs on both hosts, narrow Traditional Chinese Projects
and the desktop interactive demo were visually reviewed. This is public browser
emulation and served-byte verification, not a physical-device or field-performance
qualification. Hosting and application changes were unnecessary.

The initial parity helper incorrectly treated the generated manifest as a static
`public/manifest.webmanifest`; its failed log/partial receipt are retained. The
corrected helper checks the actual generated response rather than omitting it.

All 261 evidence files are read-back hash-verified outside the checkout at
`~/.local/share/samuel-homepage/review-archive/dual-domain-verification-20261113.tar.gz`,
with member hashes in the adjacent manifest. Archive SHA-256:
`6b8303fa7dffe519aaca13e2e7e774a112d8d7f4dba6185eb345c0985c4bd0c7`.
Owned test browsers are closed, temporary QA files are removed after verification
and the shared browser is preserved. The receipt-only publication changes no
application or hosting inputs.

## Mobile UX release — 13 November 2026

The owner authorized commit, push and production release after the implementation
review. Pre-push `check:release` passes, including deployment/security checks,
registry signatures, lint, all prebuild families, types, optimized build and
unchanged byte budgets. Nine VPS activation/rollback regressions also pass.

The fresh dependency gate identified
[GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249)
in the lint parser's minimatch dependency. A scoped typescript-estree override
pins the upstream fix, minimatch 11.0.1, without changing the application or
unrelated ESLint/Next matchers. Eighteen parser-matching regressions exercise the
actual consumer resolutions; all existing lint rule/root/glob checks still pass.
The refreshed audit reports zero vulnerabilities, 306 verified registry signatures
and 56 verified attestations. Existing native-package platform metadata was
preserved when updating the lockfile. The original failed audit receipt is
retained with the passing checks; it is not evidence of application exploitation.

Application revision `fc517a8cf933a7f1839dc775657be546c507b7db` is deployed through
successful protected workflow
[43353293491](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/43353293491).
Both `verify-main` and `deploy` pass. The host receipt, immutable image identity,
container revision label and healthy running container independently agree on
that exact revision. All seven canary and seven release gates pass.

Public HTTPS verification passes 27 journeys: 16 phone UI profiles in Chromium
and WebKit across all four locales at 320/390px, four detailed game profiles,
four 12-window navigation/focus journeys and one Projects/header/artwork journey
on each of `samuelzhang.dev`, `www.samuelzhang.dev` and `me.samuelzhang.co.uk`.
All 43 canonical icon responses on the primary alias match their reviewed
SHA-256 values; three selected icons on each other hostname also match (49
served-image checks). No JavaScript errors occurred. Actual public 320px Projects,
390px Traditional Chinese paused Snake and the primary-domain Projects screenshots
were inspected. The public game fixtures retain the source-derived scoring
qualification in the implementation receipt below; this is not physical-device
or field-performance testing.

All 144 release/public-review evidence files, including the original failed
dependency audit and corrected receipt-summary helper assumption, are read-back
hash-verified in
`~/.local/share/samuel-homepage/review-archive/uiux-release-20261113-fc517a8.tar.gz`.
The adjacent manifest records each member hash. Archive SHA-256:
`9d07a79219b42a07d569257366f33e8c50dc14a162ef66862e136fe3fa1d88d7`.
Temporary QA files are removed after verification and the user's shared browser
is preserved. The follow-up documentation-only publication does not change the
deployed application revision.

## Mobile UX and performance implementation — 13 November 2026

The owner's automatic implementation goal applies the audit below while retaining
the System 7 design and anticipation startup. Changes remain in the working tree;
no commit or deployment was made. The earlier audit receipt describes the
pre-change application and is preserved as baseline evidence.

Startup now prepares the current destination's canonical icon and About portrait
while its sequence runs, then optionally warms Find/Settings with spare capacity.
It respects reduced motion, immediate skip and constrained-network preferences.
Restart from a direct route prepares About rather than the original route.
Covered phone desktop launchers do not mount image requests or accept hidden
keyboard input. A shared IntersectionObserver defers other offscreen icon PNGs.
The 42 native PNGs were reencoded without resizing or changing any decoded RGBA
byte, saving 2,093,312 bytes (13.4%). Original provenance hashes remain recorded;
delivery hashes, decoded-pixel pins and versioned URLs were updated. COVERD's
owned image, white backing and all measured alpha bounds remain intact.

Observed completed first-screen resource transfers at 390x844 in isolated Chromium
contexts compare with the archived audit baseline:

| Route | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| About, returning/direct entry | 8,266,390 bytes | 834,475 bytes | 89.91% |
| Projects | 9,462,323 bytes | 2,455,642 bytes | 74.05% |

First-visit startup transfers 1,316,465 bytes in the same check, including its
computer artwork and useful preparation. These are local resource measurements,
not field loading times or claimed time-speedup percentages. First-open Menu and
Finder can still fetch more of the authentic native artwork; hidden-image demand
is deferred rather than converted into smaller alternate images. New maintained
checks wait for visible images and enforce first-screen resource budgets.

The phone dock reveals its active item after opening, switching, closing and
resizing, exposes semantic current state and indicates overflow. Closing the last
window restores usable focus. Menu height and stacking reserve the phone dock so
its final action is reachable. Pointer drag/resize updates are coalesced to one
animation frame without losing the final pointer position. Projects keeps search
visible, places secondary filters behind a keyboard-accessible disclosure and
defers Knowledge Graph code until it is visited. Shared primary/default button
semantics and phone editable-text sizing now agree across app families.

Arcade's repeated introductory chrome is compact on phones. Complete portrait
boards and play controls fit together, including paused/Resume states; real-time
boards and controls also fit short landscape views. Short landscape Minefield
and Sliding Puzzle preserve readable grids with contained vertical scrolling.
Toolbar and direction controls retain 44px targets; this is not a claim that
every spatial grid cell is 44px. Localized How to play disclosures retain the
instructions and pause live play. Minefield mixes nearby seeds and guarantees a
safe first reveal while retaining preplaced flags. Sliding Puzzle keeps keyboard
focus through moves. Snake, Brick Breaker and Peak Dock retain sessions when
switching games; inactive real-time games pause. Brick Breaker mouse holds survive
focus changes inside the game. SideQuest pauses on window changes. Focus Clock
stops hidden periodic redraw/storage updates while its absolute deadline and
exactly-once completion remain correct.

Fresh full prebuild, production compilation, lint/types and output gates pass.
The final layout candidate was built separately in `.next-ux-final`; its generated
temporary TypeScript include was removed afterward, and standalone TypeScript
validation passes. Output is 130 browser files, 263.4 KiB initial JavaScript gzip
and 5.38 MiB application runtime. The file-count allowance rises by exactly the
graph's deferred script/style pair; every byte and initial-JavaScript budget is
unchanged. Initial JS is slightly larger than the baseline's 261.8 KiB; the large
measured gains are image demand and deferred archive work. Security's 80 cases,
27 deployment-helper cases and repository ownership inventory also pass.

Compiled verification:

- Final layout candidate: all 982 maintained Chromium journeys pass with no page
  errors, covering four locales, desktop/phone routes, projects, demos, PDFs,
  games, native apps, history-related navigation and recovery surfaces. HTTP
  checks pass 295 route groups, 296 asset groups and 136 challenge groups.
- New game regressions: nine pure groups and 12 compiled Chromium/WebKit profiles
  pass across four locales, with 84 behavior groups and 36 exact Peak Dock fits.
  They cover safe first reveals, completed games, continuous Puzzle keyboard
  play, session preservation, internal-focus holds, Help pause and reset. These
  run on the final game-logic candidate; the subsequent three-declaration fit
  correction is independently covered by the final layout matrix and crawl.
- Final phone UI: 32 compiled Chromium/WebKit journeys pass across four locales
  at 320x568, 390x844, 844x390 and 568x320. This includes 128 board profiles and
  64 paused profiles, filters/search/Tab order, lazy graph navigation and Help.
  Two complete project rows are visible at 320px and three at 390px. English,
  Simplified Chinese and Traditional Chinese screenshots were inspected.
- Final navigation: 16 Chromium/WebKit profiles verify 1/3/6/12 windows, selected
  dock visibility, viewport changes and close-last focus. Four Chromium loading
  cases pass, including actual pre-reveal image preparation on first visit and
  Restart. Twenty-eight real short-window keyboard-resize journeys and an actual
  mouse drag/resize regression also pass.
- Icon audit: eight unique locale/viewport profiles cover 752 identity states,
  all 43 canonical kinds and 7,404 visible PNG decodes, with zero JavaScript/image
  failures. It scrolls offscreen rows into view and requires visible frames to
  contain decoded canonical images. The full icon matrix uses the preceding
  candidate's unchanged icon code/art; final phone Menu/Finder/Arcade artwork was
  independently rechecked after the last CSS corrections. Compiled Focus Clock
  and SideQuest lifecycle checks pass against their unchanged final app logic.

`check:games` is part of prebuild. The new `check:games:browser`, `check:mobile-ui`
and `check:mobile-navigation` commands are wired into each configured CI browser
phase, with isolated report paths and inherited narrowing filters cleared. Local
equivalent checks and Python syntax validation pass; no new remote CI run is
claimed. The HTTP runner now honors its existing caller's report-directory
setting instead of overwriting an unrelated default report.

Failed receipts are retained: an initial TypeScript fallback-narrowing error,
test-helper syntax/readiness/order/breakpoint assumptions, and genuine phone
Resume overflow/filter focus/Menu occlusion found and fixed during review. Icon
fixtures were repaired for intentional deferred loading and a stale demo DOM
assumption while strengthening visible-frame decoding assertions. Game solutions
use production seeded generators; they establish attainable UI outcomes rather
than independent scientific validation. Physical-phone keyboards, hardware
performance, assistive-technology studies, field Core Web Vitals and a numerical
9.9/10 visitor rating remain outside this qualification. The PDF reader's existing
whole-fetch cancellation safeguard remains intact.

All 522 task-evidence files, including failed receipts, screenshots, source/build
fingerprints, the complete binary working-tree patch and five new maintained test
files, are read-back hash-verified outside the checkout at
`~/.local/share/samuel-homepage/review-archive/uiux-implementation-20261113-working-tree.tar.gz`.
The adjacent manifest records each member's SHA-256. Archive SHA-256:
`3e17f55e2f43697a522688538691f6df0e9a5d142bf8fa30649fbb97cbdd6496`.
Owned previews are stopped and temporary QA files removed after verification;
the shared browser and unrelated work remain intact. This implementation receipt
adds no deployment or public-production qualification.

## Mobile UX, loading and games audit — 13 November 2026

Three parallel reviews covered performance, mobile interaction/consistency and
games against application revision `497ef1b`. This is an investigation and advice
pass: no application, icon, dependency or deployment changes were made. The owner
explicitly wants to keep the anticipation startup and use its time for useful
asynchronous preparation. Removing that sequence is not a recommendation.

Fresh `npm run build:isolated` passes the full prebuild families, production
compilation, lint/type validation and output gate: 128 browser files, 261.8 KiB
initial JavaScript gzip and 5.36 MiB application runtime. The initial shared
desktop chunk accounts for about 156 KiB gzip; initial CSS is 20.8 KiB gzip.
These output budgets do not measure public-image loading.

Compiled browser coverage comprises the maintained 982 Chromium 153 journeys
(926 non-game and 56 game journeys), plus 28 WebKit 26.6 phone game journeys.
The game matrices cover all seven games and four locales, with Chromium at
1440/320px and WebKit at 320px. A separate 25-profile rendered review covers
About, Projects, Contact and the initial Arcade screen in Chromium at
320/390/768/1440px and WebKit at 390px, including Traditional Chinese Projects.
It finds no JavaScript errors or document/main-pane horizontal overflow. Sixteen
maintained phone working-area journeys pass for Documents, Desk, Knowledge Graph
and Orbitals in English/Traditional Chinese at 320x568 and 390x844. Screenshots
were inspected, including the narrow layouts and Snake/Brick Breaker play areas.
Passing these checks does not establish excellent usability: the issues below
were reproduced in deeper diagnostics.

Game completion checks exercise Minefield win/loss/reset, an inverse-scramble
Sliding Puzzle completion/reset, SamWord six-guess loss/next-answer win/secret
launch and all eight Profile Pairs matches/reset. Source-derived reducer checks
complete Snake's 100-point win and Brick Breaker's 350-point win, including
collision, life-loss, pause and reset. Generated-state checks cover 1,000
Minefields, 1,000 solvable puzzle shuffles, 1,000 matching decks and all 20
SamWord answers. Six additional Peak Dock browser journeys cover Easy, Standard
and Expert in Chromium/WebKit at 390px: attainable 100-point fits, edit
invalidation, same-sample reset and new-sample controls. Those targets come from
the application's generator; this verifies UI/scoring reachability, not an
independent chromatography model. Both realtime games freeze when another app
is active or the document is hidden and require manual resume. Document hiding
in the custom lifecycle check is simulated.

Prioritized findings and proposed work:

1. **Make the retained startup prepare the destination.** The early boot return
   in `SystemSevenDesktop.tsx:2909` renders only the startup, including its large
   computer PNG. The main JavaScript loads, but About's priority headshot and most
   app/icon elements are mounted afterward. Begin bounded, first-screen image
   loading/decoding and selected shell preparation during startup. Warm Find or
   Projects afterward when appropriate; leave demos, PDF.js and full-text indexes
   demand-loaded. Keep immediate skip and reduced-motion behavior. The boot's
   advertised Enter button is small, although tapping anywhere already skips it.
   Avoid preloading every asset: that would compete with the intended reveal.

2. **Reduce image demand before chasing small script savings.** The observed
   returning-session 390px About profile transfers about 7.9 MiB of resources;
   Projects transfers about 9.0 MiB. Images account for about 7.6/8.5 MiB
   respectively. Covered desktop launchers and below-fold illustrations are
   requested despite being of no immediate use. Defer these until their surface
   is exposed, while preserving window state and canonical identities. All 42
   original icon PNGs total 14.85 MiB. An in-memory Pillow recompression trial
   preserves native dimensions and every decoded RGBA byte while saving
   2,093,312 bytes (13.4%) across the family. This is a measured encoding saving,
   not a measured page-speed improvement; no assets were changed. A smaller
   Sharp result failed pixel equality and was rejected. Any implementation must
   update hashes/version URLs and pass icon/browser audits. Add route-level
   image/request and readiness budgets alongside the existing JS budget.

3. **Fix phone navigation state.** At 390px, opening several apps leaves the
   active Contact dock item entirely offscreen at x460-572 with scrollLeft zero;
   closing another app does not reveal it. `SystemSevenDesktop.tsx:3109` has no
   semantic current/pressed state on dock items. Automatically reveal the active
   destination, expose its state and show overflow affordances. Test 1/3/6/12
   open windows, all locales, history, opening and closing. Closing the final
   window correctly restores the desktop, but keyboard focus falls to BODY;
   return focus to a connected launcher or Menu. Prototype stable Home/Find
   access only after these immediate repairs, preserving the System 7 shell.

4. **Put useful content and game controls on the first phone screen.** At
   320x568, Projects shows only one result below its tabs/filters. Keep search
   visible and place secondary filters in a clear disclosure with a result count.
   Arcade repeats the selected game name/introduction before the game's own
   header. At 390x844, Snake controls occupy y811-899 and Brick Breaker controls
   y894-938, below a content pane ending at y781; the Brick Breaker paddle is
   initially clipped. Consolidate repeated introductions, size boards to the
   available play area and keep play/direction controls visible. At 320px,
   Minefield cells are 32x32px. This exceeds WCAG's 24px minimum but falls short
   of its 44px enhanced target; consider magnification or a smaller-board mode,
   rather than forcing eight 44px columns into a narrow viewport.

5. **Repair the verified game behavior gaps.** Sliding Puzzle's
   `${tile}-${index}` key at `SystemSevenDesktop.tsx:1744` replaces a focused tile
   after Enter: focus becomes BODY and subsequent arrows do nothing. Use stable
   identities and preserve focus. Minefield's deterministic initial seed and
   following 1,905 fields all place a mine at cell zero; initial/reset first-cell
   reveals reproduce instant loss. Improve seed mixing and ensure a safe first
   reveal. Brick Breaker's bubbling section blur at `ArcadeClassicGames.tsx:664`
   cancels a mouse hold when focus changes between controls inside the game;
   repeated holds on the same control work and touch hold works. Stop on blur
   when focus actually leaves the game. Switching away from Snake and back
   silently resets score 10 to zero; the conditional unmount at
   `SystemSevenDesktop.tsx:1845` also applies to Brick Breaker/Peak Dock. Preserve
   per-game sessions and pause inactive games consistently.

6. **Unify controls and restrained motion through existing primitives.**
   `MacButton primary` uses `is-default`, while prominent project actions use
   `is-primary`. Establish one button emphasis API with explicit default/toggle
   states, shared field/label/feedback styles and shared short motion timings.
   Preserve hard shadows, icon identities and scientific/game state colors.
   Reuse the existing reduced-motion/effects preferences. Phone text inputs vary
   between 12-15px while Finder explicitly uses 16px; standardize editable text
   and verify actual iPhone keyboard/zoom behavior. Auto-zoom was not reproduced
   on a physical iPhone in this review.

7. **Then reduce optional code and hidden work.** Extract eager game/profile/
   Lab/Interests modules and locale dictionaries from the desktop shell, and
   defer the Knowledge Graph import until needed. Source review finds that
   SideQuest receives no outer active-window state, allowing its replay to
   continue behind another phone window. Share the existing inactive/hidden
   lifecycle pattern; reduce hidden Focus Clock display updates while retaining
   deadline/completion correctness. Consider shared search-index caching and
   precomputed localized search metadata. Improve heavy PDF first-page readiness
   separately, retaining the current whole-fetch cancellation safety and its
   documented PDF.js teardown qualification.

The recommended implementation order is startup/image demand, phone navigation
and playable game layouts, game behavior repairs, then shared-control/motion and
optional-code refinements. For acceptance, repeat these journeys and test real
iPhone/Android keyboards, orientation, thumb use and interrupted sessions; observe
visitors finding a project, opening its evidence/demo, returning, contacting and
playing a game without coaching. A numerical 9.9/10 pleasantness claim is not
established by automation. Track field loading, responsiveness and stability
against [Core Web Vitals](https://web.dev/articles/vitals); the retained first-visit
startup remains part of the visitor's actual loading experience. Use the
[44px enhanced target guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
for ordinary phone controls while distinguishing it from the
[24px minimum and its exceptions](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

Three initial exploratory load traces are retained, but they do not assert image
readiness: a post-startup `networkidle` snapshot can omit unfinished lazy images.
Their throttled byte totals/timings are not used as performance acceptance
results. The resource totals above come from completed unthrottled rendered
profiles. Initial custom game helper failures (lazy readiness, a nonexistent
desktop control and pause-effect settling) are preserved alongside the corrected
checks, rather than presented as application failures. This review does not
qualify physical phones, assistive technology, field Core Web Vitals, every game
completion on every browser/locale, or new public-production behavior.

All 112 task-evidence files, including failed helpers, source-derived fixtures,
raw load traces and inspected screenshots, are archived outside the checkout at
`~/.local/share/samuel-homepage/review-archive/uiux-audit-20261113-497ef1b.tar.gz`.
Every member was read back and verified against its original SHA-256; the
adjacent manifest records all hashes. Archive SHA-256:
`2746f1d92a2c5d50200e5bee90da98801bd47c8f23d69a3c22317e4b2ea6e204`.
The owned loopback preview and temporary review files are removed after
verification; the user's shared browser and unrelated work are preserved.


## Browser View demo removal and purpose correction — 26 October 2026

The owner clarified that the extension gives headless Linux/code-server computer
use a browser GUI for agents to inspect/control websites and humans to view and
interact with them. The portfolio handoff simulation did not represent that core
purpose, despite its passing behavior/layout checks. It and the animated sign-up
concept are removed, together with their lazy module, model, copy and fixtures.

The four-locale project description and case study now explain the virtual-display
runtime, agent page/screenshot access and human GUI interaction. Original extension
screenshots, source, VSIX and installation links remain. Old demo URLs use the
existing overview fallback. The visual gate explicitly requires original media for
this gallery-only project; all other concept requirements remain enforced. The
browser-file budget decreases from 130 to 128 without changing byte budgets.

Local `check:release` passes: deployment/security/dependency gates, lint, all
prebuild checks, types, production build and output budgets. Output is 128 browser
files, 261.8 KiB initial JavaScript gzip and 5.36 MiB application runtime. Repository
ownership inventory passes. The build manifest has no Browser View demo module.

Compiled Chromium 153 passes eight maintained overview journeys and 16 additional
normal/old-demo URL journeys across en-GB, en-US, zh-CN and zh-TW at 1440/320px.
They verify the corrected purpose, absent demo/concept controls, source/setup/VSIX
links, all three decoded original images, keyboard gallery selection, full-size
inspection and contained layout. English desktop/phone and Traditional Chinese
phone screenshots were inspected. This is portfolio verification; it does not
claim new extension-runtime or physical-monitor tests.

Application revision `c87affd251f292bd73765727f41682674fc4e1ce` is live through
successful protected workflow [40330947375](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/40330947375).
Full CI passes 982 Chromium journeys, 295 HTTP route groups, 296 asset groups and
136 challenge groups. Public review passes all eight maintained overview journeys
and all 16 normal/old-demo route profiles. The public phone old-demo URL was
visually confirmed to show the corrected overview and VSIX action.

All 50 evidence files are read-back verified in
`~/.local/share/samuel-homepage/review-archive/browser-view-remove-demo-20261026-c87affd.tar.gz`,
SHA-256 `a83a3fed0c56a24c8184ff675f75cd8467c13b403f88881830eb31a503b4d2ba`,
with member hashes in the adjacent manifest. Owned preview/review files are cleaned
up after verification. The user's shared browser is preserved. This follow-up
receipt changes documentation only.

## Browser View guided demo revision — 26 October 2026

The owner rejected the initial interaction as poor and confusing. Its previous
passing control checks establish functional coverage, not visitor comprehension.
The revised experience uses one recognizable sign-up page, a three-part progress
indicator and one contextual next action. The scripted agent fills the form; the
visitor changes its fields; the agent reads those exact values. Closing the panel
then lets the agent create a preview before reopening with the same details.
Second-screen viewing and implementation context are optional disclosures. The
transport queue controls and duplicated editable forms have been removed. The
overview concept, story, README and four-locale copy follow the same scenario.

Keyboard focus moves from the first action to the name, through the reminder to
the read action, and back to the visible readback/next step. Blank names receive
inline feedback; edits invalidate stale readback; early reopen, repeat and reset
remain usable. User-entered values are preserved verbatim in Mandarin.

Local `check:release` passes: deployment/security checks, dependency and registry
signature audits, lint, prebuild, types, production build and byte budgets. The
final scroll/focus adjustment also passes fresh lint and the complete isolated
build/prebuild. Output remains 130 browser files, 261.8 KiB initial JavaScript
gzip and 5.38 MiB application runtime. Repository ownership inventory passes.

The final compiled Chromium 153 candidate passes 16 maintained project/demo
journeys in four locales at 1440/320px, plus 18 layout profiles: four locales at
1440/320/390/768px, an actual keyboard-resized 320×240 window and CSS 200% zoom.
They exercise blank-name recovery, exact user values in both Mandarin editions,
Tab/Enter/Space order, focus restoration, stale-readback invalidation, optional
second-view consistency, early reopening, completion while closed and reset.
All four overview concept stages work manually under reduced motion. The regular
and zoomed profiles verify the actual readback text and next button are on screen.
The short resized window verifies reachability by scrolling, not simultaneous
visibility of all content. Rendered start/edit/readback/return screenshots were
reviewed, including phone and Mandarin views.

Screenshot review exposed readback partly above the visible area after focus:
the final version centers its instruction group and restores focus after early
reopen. This finding was not detected by the earlier functional checks. Retained
failed receipts also include two removed unused CSS references, a scratch root
selector mistake, a missing phone-guide wait and unscoped/not-yet-hydrated concept
tab helpers. The corrected helpers keep their behavioral assertions.

This is a Chromium review, not a human usability study or new physical-monitor,
Firefox/WebKit, assistive-technology or extension-runtime qualification. It starts
no browser backend, makes no agent calls and sends no registration data.
Protected workflow [40321782754](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/40321782754)
succeeded for application revision `380e07ba1d90f38baf5ea13189f6501c2e9151f9`.
Full CI passes 990 Chromium journeys and HTTP families covering 295 route groups,
296 asset groups and 136 challenge groups. All 16 maintained public project/demo
journeys and all 18 public layout profiles pass. Both served demo files match the
final compiled SHA-256 hashes. The initial public custom helper matched two demo
roots; scoping to the intended activity window passes its original assertions.
The failed helper receipt is retained. Final public phone screenshots were reviewed.

All 365 task evidence files are read-back verified in
`~/.local/share/samuel-homepage/review-archive/browser-view-redesign-20261026-380e07b-final.tar.gz`,
SHA-256 `eb1d3d8cab042c1f20c4e0577e76222ca410869aa8cd50fc0e6577f4d6444cd3`.
The adjacent manifest records member hashes. This preserves initial screenshots,
failed checks, the discovered scroll issue, final compiled/public receipts and an
archive-helper import-shadow failure with its restored working-copy side effect.
Task-owned previews and temporary review files are removed after verification;
the user's shared browser remains running. This documentation-only receipt does
not alter the deployed application.

## Browser View portfolio integration — 26 October 2026

The new `browser-view` project presents the public VS Code/code-server extension
with three original synthetic-test screenshots, a four-stage session explanation,
a working shared-session model and a separate bounded-transport experiment.
The catalogue, demo, gallery, accessibility labels and dynamic states cover
en-GB, en-US, zh-CN and zh-TW. Installation, release and validation links point
to the actual public source; no hosted Chromium service or Marketplace listing
is implied. The [source record](PROJECT_SOURCE_RECORD.md#browser-view--26-october-2026)
and [media provenance](VISUAL_SHOWCASE_SOURCES.md#browser-view--26-october-2026) pin
revision `32ac21b66ff153b1f5ead74a52bfa72d76bf55ee`, claims and exact image hashes.

Declarative graph additions connect independent technical projects, computing,
local persistence and recovery, with Python-services/reliability capability
evidence. They add no employment or degree provenance. The canonical computer
PNG is reused unchanged. A dedicated state regression and a maintained deep
browser fixture exercise shared edits, local view-only guards, disconnected
snapshots, agent continuation, reconnect, reset, four-slot backpressure,
acknowledgement and timeout recovery. No real agent or VNC traffic runs in the
portfolio model.

Local `check:release` passes: deployment/security checks, dependency audit,
registry signatures/attestations, lint, full prebuild, types, optimized build
and output budgets. The build has 130 browser files, 261.8 KiB initial JavaScript
gzip and 5.37 MiB application runtime. Only the file-count inventory increases
by the demo's deferred script/style pair; all byte limits remain unchanged.
A separate clean locked install passes. Repository ownership inventory passes.

Compiled Chromium 153 verification passes 16 maintained catalogue/demo journeys
(all four locales at 1440px and 320px) and 22 additional affected profiles:
four locales at 1440/320/390/768px, four graph journeys, a real keyboard-resized
320×240 desktop window, and CSS 200% zoom. They cover all three decoded images,
full-size inspection, keyboard tabs and concept stages, canonical icon sizing,
shared session/transport behavior, keyboard launch/close focus restoration,
contained layout, capability → project → independent-work navigation, JSON
export, source destinations, clipboard sharing, Back/Forward and shared node URLs.
Reduced-motion mode retains manual operation. Screenshots were inspected,
including both Mandarin editions and narrow views; heading balancing repairs
a one-character Mandarin orphan; eight final-build 320/390px profiles pass
after that CSS adjustment. Public GitHub source, release and validation
pages render anonymously with HTTP 200.

Initial custom-audit failures are retained: ambiguous heading/scene selectors,
missing first-visit guide dismissal, lazy-gallery readiness, an incorrect
expectation that graph node changes push history, and a focus-restoration
assertion made before the UI animation frame. The corrected tests retain their
behavioral assertions. The existing 16-journey fixture passed throughout. These
receipts are not presented as application regressions. The original failed
dependency gate is retained separately.

The dependency gate identified advisories against pinned Next.js 15.5.27.
Next.js and its ESLint configuration now pin 15.5.28, the upstream fix for
[image-optimization RCE](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw)
and [Server Action denial of service](https://github.com/vercel/next.js/security/advisories/GHSA-p3m5-59mp-jv5r).
The existing sharp 0.35.5 override already meets the image advisory's workaround;
this finding is a package audit, not evidence of exploitation or a demonstrated
application attack. All 52 ESLint plugin rule/helper files are byte-identical
across the patch; the version pin and existing glob/rule regression remain
enforced. The final audit reports zero vulnerabilities, 302 verified signatures
and 55 verified attestations.

Scope limits: this is Chromium viewport/window testing, not new Firefox/WebKit,
physical mixed-DPI, screen-reader or hardware testing. The extension's original
Linux/WSL/Remote SSH qualifications remain in its validation document. CSS zoom
is not browser-native zoom or device DPI.

Application revision `ce78c3426b093cd58f244e145044f45b14dd6d6c` is published by
successful [protected workflow 40314625281](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/40314625281).
Both `verify-main` and production deployment passed. The full CI Chromium crawl
passes **990 journeys** with no failures; HTTP checks pass 295 route groups,
296 asset groups and 136 challenge groups. The CI build remains within the same
byte budgets (5.41 MiB application runtime on its Node 24 toolchain).

The [public Browser View project](https://samuelzhang.dev/en-gb/projects?project=browser-view)
and [interactive model](https://samuelzhang.dev/en-gb/projects?project=browser-view&view=demo)
pass all **22 public Chromium profiles** described above, with zero JavaScript
errors or failed HTTP responses. Public desktop and Mandarin phone screenshots
were inspected. All three served WebP files and both lazy demo JS/CSS files
match the reviewed local SHA-256 values exactly. The four-language graph export
and shared-node routes preserve the intended provenance. The new source remains
public at [samuel-zhang01/browser-view](https://github.com/samuel-zhang01/browser-view);
its release/setup destinations were independently opened without authentication.

All 230 task-evidence files, including failed helper rounds and the initial
advisory gate, are archived outside the checkout at
`~/.local/share/samuel-homepage/review-archive/browser-view-20261026-ce78c34.tar.gz`.
Every member was read back and compared with its original bytes and SHA-256;
the adjacent `.manifest.json` records all members. Archive SHA-256:
`752b1f7568e30e7524918e34e56bf5f036e4bb3fce7df342a7001793f197d218`.
Task-owned compiled previews are stopped; the user's shared browser is preserved.
The release-record commit changes documentation only and skips redundant CI.

## CV Studio public workspace — 21 October 2026

The existing `cv-keyword-automator` project is refreshed as **CV Studio**, with
https://cv-studio.samuelzhang.co.uk as its sole live-demo destination. The project,
source and graph IDs remain stable. Its two original screenshots show synthetic
keyword review and an actually rendered generated PDF. Source attribution,
behaviour, limits, owned files and image hashes are pinned in
[the source record](PROJECT_SOURCE_RECORD.md#cv-studio-public-workspace--21-october-2026)
and [media provenance](VISUAL_SHOWCASE_SOURCES.md#cv-studio-public-workspace--21-october-2026).

The separately deployed application's exact revision is
`c37c3a29e9b0e321a660759c9ff74d28b433a704`. Public Chromium acceptance verifies
HTTPS, secure signed visitor cookies, independent profiles, ATS records and PDFs,
cross-origin/body rejection, real analysis-to-generation handoff, a downloaded
LuaLaTeX PDF, module MIME and actual PDF canvas pixels, and 390px layouts without
application exceptions. Independent text extraction finds the fictional candidate
and reviewed skills in the produced PDF. All eight neutral CV styles and the
cover-letter layout compile using synthetic inputs in the installed runtime.
No paid AI/provider call was made; visitor-owned AI keys are optional. Public
mode never consumes an operator key. Data is browser-bound, with deletion,
inactivity expiry and capacity limits; it has no account recovery or cross-device sync.

Twelve public-mode security regressions and 53 existing generation/API/WebSocket
contracts pass, alongside frontend lint, types, 26 unit tests and 58 shared-CDP
Chromium browser journeys. The public runtime lock contains 30 exact packages with
official PyPI hashes; the dated Python audit and frontend production audit report
no known vulnerabilities. Docker inspection confirms separate unprivileged users,
read-only roots, dropped capabilities, no-new-privileges and no published app ports.
Origin TLS hostname verification and certificate-renewal dry run pass. The private
stack map is refreshed and structurally PASS while retaining its broader PARTIAL
coverage qualification. No private inputs, templates, outputs or stored profiles
were transferred from the personal installation.

Portfolio lint, the full isolated prebuild/build and final locale/copy/type/compile
checks pass. Output remains within unchanged budgets: 128 browser files / 5.69 MiB,
261.0 KiB initial JavaScript gzip and 5.34 MiB application runtime. Existing graph,
profile, catalogue, navigation, artifact, icon, media and translation gates pass.
A focused regression preserves the CV Studio brand in US English while ordinary
CV references still localise to resume.

Eight compiled Chromium project/gallery/concept/keyboard-launch journeys pass
across four locales at 1440px and 320px. Four additional graph journeys verify the
stable node, existing language-processing edge, JSON export, embedded project
opening and Back. The launch button is black, at least 52px high and the only demo
destination. External launch responses in these portfolio checks are intercepted;
separate real public-application checks establish the destination's behaviour.
Actual desktop and Traditional Chinese 320px screenshots were inspected. This
scoped browser review does not claim physical devices or public Firefox/WebKit
coverage. Temporary test selector/translation expectations and an earlier worker
MIME failure are retained in private evidence.

Homepage content revision `efb7ab5535b8f58144580792493f7ebfd2632afe` was
published by successful protected [workflow 39626832029](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39626832029).
Both `verify-main` and `deploy` passed. The live release receipt and healthy
container label match that exact revision; all seven canary and seven active
release gates passed. The subsequent documentation-only publication does not
change application or build inputs.

Public Chromium verification passes **12 affected journeys**: eight project,
translated gallery/concept and keyboard-launch/return cases across four locales
at desktop and 320px, plus four stable graph/export/embedded-project/Back cases.
All eight launches open the actual CV Studio application without request
interception and verify its public branding. Public desktop and Traditional
Chinese phone screenshots were inspected. The final application also passes its
real synthetic analysis → PDF download → PDF canvas workflow with two independent
visitors, and its expanded privacy disclosure accurately describes profile and
application saving as well as generation.

The final compiler hardening explicitly passes restrictive TeX file-access
settings into the subprocess. Ten installed-runtime checks pass: all eight CV
styles, the cover-letter layout, and rejection of a synthetic input file outside
the template directory. This uses no real secret or stored visitor document. The
source Local CI mount omission was corrected after an initial failed run; the
repaired isolated ATS job passes. Source three-engine browser checks passed on
the reviewed workspace code. These are distinct from the public Chromium scope.

Completed scoped evidence, including failed development receipts, original
screenshots, exact media hashes, exported public graph data and final public
receipts, is retained in the private review archive with verified hashes.
Provider calls, physical devices, saturation and an exhaustive OS/security audit
are outside this acceptance scope.


## STUDY-RL teaching portal — 20 October 2026

The existing [STUDY-RL project](https://samuelzhang.dev/en-gb/projects?project=study-rl) now points to the complete [teaching portal](https://study-rl.samuelzhang.co.uk), with the public GitHub repository and current syllabus alongside it. The [source record](PROJECT_SOURCE_RECORD.md#study-rl-teaching-portal-refresh--20-october-2026) pins public revision `382be343e6b3a656cffe6712b7671e535f58c73e`, contribution limits, graph provenance and PDF hash. All four homepage locales describe the 26-week English course, visual experiments, local Jupyter workflow and causal-learning extension. Existing project, source and graph identities remain stable.

The integration preserves the concurrent sole-live-website policy and its native-section fixture repair through `5762f50`. The course has one prominent live-site launch; old demo links return to that overview. The new teaching-capability evidence remains independent of KCL employment provenance. Exploratory native-atlas enhancements were discarded once the owner's live-site preference was established; their earlier test results are retained as development evidence and are not claimed as the released visitor experience.

Lint and the complete isolated production build pass with all maintained prebuild families. Output remains within unchanged limits: 128 browser files / 5.68 MiB, including 257.1 KiB demand-loaded mathematics; 260.6 KiB initial JavaScript gzip and 5.32 MiB application runtime. Graph checks pass with the explicit independent-course relationship assertion. The dependency audit reports zero vulnerabilities, 302 verified registry signatures and 55 attestations; 27 deployment scenarios and 72 request-security cases pass.

Compiled Chromium checks pass all 24 scoped journeys: eight project documents, eight live-site/legacy-address launches and eight actual syllabus readers, across four locales at 1440px and 320px. Four further graph journeys traverse the course and teaching capability, retain the stable shared address and export the causal-inference relationship. The launch checks verify the black 52px control, exact keyboard/new-tab destination and absence of duplicate demos. Their external response is intercepted; separate public-course checks establish actual service behavior. Responsive Chromium coverage does not claim physical devices, native zoom, Firefox or WebKit.

Homepage application revision `c64ea8b1b868672ae447853d62994332cceefc35` was deployed by successful [protected workflow `39420091646`](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39420091646). Both the complete `verify-main` job and production deployment passed. A bounded read of the live release receipt confirms that exact revision with `status: healthy`; the portfolio container is healthy.

Public Chromium verification on `me.samuelzhang.co.uk` passes the same **24 affected journeys** across four locales at 1440px and 320px. Eight additional keyboard launches open and render the actual public course without request interception, preserve the exact GitHub destination and return focus to the launch link. Four public graph journeys follow the teaching capability and its source, return through browser history, copy the stable course-node address, export the causal-inference and teaching relationships, and open the course's embedded catalogue detail. The exported graph preserves independent-project provenance. There are no JavaScript errors or unexpected failed requests in these checks. The served eight-page syllabus matches the reviewed 225,241-byte source and SHA-256 in the source record.

Actual desktop and 320px screenshots were inspected for the primary launch, translated copy, embedded project and rendered PDF. These checks establish homepage behavior and external navigation; portal-wide visual and curriculum acceptance belongs to the source repository. The course itself remains in English. This is responsive Chromium coverage, not a native-device or three-engine result. Initial harness receipts are retained: readiness needed to handle two loading elements, and graph navigation correctly opens an embedded catalogue detail rather than the separate window first assumed by the check. Both assertions were corrected to match the maintained navigation contract.

The independent narrow-screen screenshot review also found and referred a portal introduction defect: a wrapped floating label squeezed the hero to 47px. The separately published source follow-up `878d1fa` replaces that float with a wrapping row and adds clipping/navigation regressions. The final public screenshot and exact-revision check confirm a 265px hero filling its available width at 320px, a readable heading, and working Start navigation with reduced motion. The [source record](PROJECT_SOURCE_RECORD.md#study-rl-teaching-portal-refresh--20-october-2026) pins the new static artifact separately from the unchanged homepage application.

All **148 evidence files** were archived outside the checkout with individual member hashes and successful read-back verification; final archive SHA-256 is `ef849e5977c957a4b663450aedc2eeb1681f085d05fc02797be3f539ad239021`. Earlier failure receipts and screenshots remain in that archive. This later documentation-only receipt records the verified application revision above; it changes no application or build input.


## Live websites as the sole demo destination — 20 October 2026

Projects with a declared public website now use one prominent black “Open live website” button with white text, the existing double frame and a minimum 52px height. It is first in the toolbar and spans the narrow layout. Their reduced demo and duplicate playground actions are removed from the project page. Old shared `view=demo` URLs open the project overview and its live-site action; supporting PDFs, source links, screenshots and stable project/graph IDs remain available. Projects without a website retain their embedded demos. The shared policy also applies to future catalogue entries with a website URL.

YASA opens its existing public booking page, `https://schedule.coverd.ai/book/samuel/30mins-chat`, instead of its administrative sign-in root. That page and the Italian portal returned 200 and rendered their intended public interfaces in fresh browser contexts; no bookings or user data were submitted. COVERD's existing `https://coverd.ai/` destination remains unchanged at the owner's explicit request despite its observed 502 response; the owner is handling that service separately. No original service or infrastructure was modified. The local `repo2website` guidance now preserves this live-site-first preference.

Lint and the full isolated production build pass, including the maintained profile, graph, locale, catalogue, source-copy, activity and output gates. Output remains within existing limits: 128 browser files / 5.67 MiB, 260.5 KiB initial JavaScript gzip and 5.32 MiB application runtime. Activity regressions verify legacy live-site routes, future catalogue policy, unchanged embedded demos and exact PDF allowlisting. Browser matrices use the same launch policy; the live-site journey asserts one black/white 52px control, no reduced demo, keyboard navigation and its exact new-tab destination. External navigation is intercepted in the maintained runner so CI does not depend on another service; the separate real-site checks above establish actual destination status.

Local compiled Chromium checks cover 32 project documents, 24 live-site launch journeys, eight retained VideoMate demo journeys and sixteen workbook journeys across four locales at 1440px and 320px. Two initial YASA launch checks sampled the server-rendered link before client hydration replaced the loading surface. The corrected check waits for the existing hydration and module-loading states; all 24 live-site launches pass on recheck. Both failed receipts are retained. All 24 additional phone profiles (three websites × four locales × 320/390px) pass for large reachable launch controls and legacy-address fallback. English COVERD/YASA and Traditional Chinese Parliamo screenshots were directly inspected. This is Chromium responsive-layout coverage, not a native-device or three-engine claim.

The first publication attempt, [workflow `39417729640`](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39417729640), stopped before deployment. Its full crawl passed 966 journeys, including all 240 demo/live-site journeys, but eight independent COVERD application checks still expected the removed related-application button. The fixture now opens that retained desktop section through its declared route and still checks all six review dimensions, evidence editing, JSON export, reset and keyboard close. All eight affected compiled profiles pass, and the changed script passes lint. No application assertion or required check family was removed. The failed CI receipt remains in the runner’s verified archive and a bounded diagnostic is retained with this task.

Application revision `5762f506adabb489ea9a11185319d2bdd2c81f2b` passed the complete verification and production jobs in [protected workflow `39419253862`](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39419253862). The [Parliamo project](https://samuelzhang.dev/en-gb/projects?project=parliamo-italian-learning), YASA and COVERD now expose their real websites through the black launch control. The later STUDY-RL integration and documentation through `f0023bd` preserve this behavior; [workflow `39448101122`](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39448101122) also passed. This closeout fast-forwarded its isolated worktree to that remote revision before publishing documentation and did not change application files.

Public Chromium acceptance covers all **88 scoped journeys**: 32 project documents, 24 live-site launches, eight retained VideoMate demos, sixteen workbook readers and eight independent COVERD application journeys, across four locales at desktop and 320px. The first pass completed 87 journeys; a Cloudflare analytics `ERR_NETWORK_CHANGED` interrupted one English-US 320px VideoMate journey, which passes its targeted recheck. All **24 phone profiles** pass across the three websites, four locales and 320/390px viewports. The initial phone run passed 21 profiles before seven interrupted stylesheet requests left the Traditional Chinese 390px COVERD page unstyled; that profile and the two unreached profiles pass the targeted recheck. Each of the seven recovered stylesheets returns 200 in Chromium and matches the compiled bytes exactly. A direct Python HTTP probe received 403 and is retained as a probe limitation. No application change or weakened assertion was needed for these transport failures.

Public desktop Parliamo/YASA, English 320px YASA and Traditional Chinese 390px COVERD/Parliamo screenshots were directly inspected. The black launch remains visible, clearly distinguished and reachable; translated content and retained galleries fit the window. Rechecks report no JavaScript or failed-resource errors. These results retain the responsive-Chromium limits stated above. COVERD's earlier observed 502 and the owner's separate service repair remain outside this homepage acceptance.

All **159 task evidence files**, including initial local/CI/public failures, screenshots, exact release metadata, recovered-asset comparisons and the passing repository inventory audit, are archived with member hashes and successful read-back verification in `~/.local/share/samuel-homepage/review-archive/live-sites-complete-20261020.tar.gz` (SHA-256 `514c627f59908f936d2637aa3141363a468964409ed84edacdcf019c975955be`). An adjacent manifest records every member. Owned temporary preview and worktree files are removed after archival and documentation publication; unrelated active checkouts and user browser sessions are preserved. This final documentation-only receipt changes no application or build inputs.

## Parliamo academy refresh — 20 October 2026

The portfolio now presents the expanded [live A1 academy](https://italian.samuelzhang.co.uk) through its existing `parliamo-italian-learning` identity. The [integration record](PARLIAMO_SOURCE_INTEGRATION.md) pins the deployed source working snapshot with hashes: the public source base remains `5fd6fdf`, and that commit alone does not identify the academy additions. The project describes 28 grammar units (25 core and 3 stretch), 224 exercises, three study programmes, seven daily budgets, word banks and page companions. It explicitly distinguishes 730 practice cards reusing 113 patterns from 206 reference cards. Writing is self-assessed and diagnostics do not certify proficiency.

The native System 7 demo compares the actual first study day of all three programmes at 30/45/60 minutes. It demonstrates hints, corrections and independent recall with the original `past-avere-2` item, while retaining the earlier greeting, writing and delayed-review journey. An independent source comparison verified all nine recipes and identified a bounded-history edge case: old assistance could be forgotten after its attempt row was evicted. A persistent support flag now matches the source's retained hint evidence; independent checks cover both evicted hints and evicted repairs, first-attempt retention, duplicate guards and later blind recall. This is a disposable adaptation, not the complete course or a learner-data import.

Three authentic source screenshots show the selected intensive route, grammar correction and a page companion. Lossless WebP conversion preserves identical decoded pixels; the outputs total 194,744 bytes. [Exact media provenance](VISUAL_SHOWCASE_SOURCES.md#parliamo-academy-refresh--20-october-2026), per-file byte limits and reviewed descriptions cover all four locales. The two superseded gallery files were removed after checking consumers. Stable graph, source, icon, workbook and activity identities remain unchanged.

Local lint and the full isolated production build pass, including source-copy, locale, profile, graph, catalogue, artifact, visual and other maintained prebuild gates. Production output stays within existing limits: 128 browser files / 5.67 MiB including the separately bounded 257.1 KiB math renderer, 260.5 KiB initial JavaScript gzip and 5.32 MiB application runtime. The learning localisation runner includes 520 rendered cases across ten components, with all four Parliamo locales. The compiled maintained crawler passes all 32 scoped journeys: eight project pages, eight complete daily/academy demos and sixteen workbook journeys at desktop and 320px across all four locales.

Eight additional local Chromium profiles pass all three gallery images, full-size inspection, keyboard image/concept tabs and four manual concept stages. English and Traditional Chinese demos work after the actual window is resized to 320×240, including programme selection and hinted grammar submission. The stable graph route traverses learning-tools and independent-project provenance, renders the workbook, preserves graph-to-document Back navigation and exports the project node. Original graph selections deliberately replace the address; the review was corrected to use graph breadcrumbs when returning between nodes. Desktop, phone and resized-window screenshots were directly inspected. These checks do not claim native mobile-device, native browser zoom, Firefox or WebKit coverage. Initial local harness failures (browser-tool paths, gallery selector timing/specificity and a mistaken graph-history expectation) are retained; they did not require application changes.

The final Mandarin wording polish passed the complete build and eight fresh compiled demo profiles.

[Protected VPS workflow `39414136282`](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39414136282) passed full verification and production deployment for exact application revision `61a29961bec1b0c90bd3e96eb02531947f9aea00` on 20 October. Local and remote Git trees match `cac7e14c7c5032744015ec195d813806aadd00b4`. The public [project page](https://samuelzhang.dev/en-gb/projects?project=parliamo-italian-learning) and [interactive demo](https://samuelzhang.dev/en-gb/projects?project=parliamo-italian-learning&view=demo) serve the academy refresh.

Public HTTPS Chromium checks cover all 32 scoped journeys. The first run passed eight project pages, eight demos and fifteen of sixteen workbook journeys; one Simplified Chinese 320px workbook journey received HTTP 502 for a stylesheet. Both workbook journeys in that locale/width pass on the targeted recheck, and the recovered stylesheet matches the compiled asset byte for byte. The original failure remains in the evidence. Eight further gallery/concept profiles, two actual 320×240 demo windows and the graph/workbook/history/export journey pass. All four project routes return 200, and all three public screenshots match their reviewed bytes and SHA-256 hashes. Public desktop, Traditional Chinese phone, resized-window and workbook screenshots were directly inspected. Browser coverage has the same limits stated above.

All 102 task evidence files, including initial failures, source parity checks, local/public screenshots, asset comparisons and the exact successful release metadata, are read-back/hash verified in `~/.local/share/samuel-homepage/review-archive/parliamo-academy-complete-20261020.tar.gz` (SHA-256 `ea0cf410fa539cb0a6961e430f88f02878c9db57d751f2fa01a509216d77b3fb`), with an adjacent member manifest. Owned temporary previews and review files are removed after archival. The final documentation-only commit changes no application or build inputs.

## Parliamo daily-learning portal — 18 October 2026

The portfolio now describes and links to the [published daily portal](https://italian.samuelzhang.co.uk), based on source revision [`5fd6fdf`](https://github.com/samuel-zhang01/Italian-Learning-Portal/tree/5fd6fdf259ee00fda07f8fc6501759d6695f19fb). The source review and public-claim limits are recorded in [the integration record](PARLIAMO_SOURCE_INTEGRATION.md). Thirty-six original five-minute missions complement 47 supplied PDFs/presentations; daily plans, first-attempt evidence and delayed recall replace the portfolio’s obsolete 56-day/XP/sync description. The live portal has complete English/Italian teaching and UI, local browser persistence and backup/restore. Writing is self-assessed, and the selected outcomes do not certify proficiency. Class PDFs remain private. The earlier workbook artifacts retain their exact IDs and are described as supplementary practice.

The System 7 demo now provides a budget comparison, a complete greeting mission and simulated next-day reviews. Pure checks cover time-budget boundaries, rest days, accents, empty attempts, first-mistake retention after retries, output gating, duplicate completion and the 1/3/7/14-day review rules. Twenty rendered Mandarin state checks cover current teaching, feedback and review states. All four portfolio locales include the new narrative, dynamic UI and reviewed media text. Two fresh original interface captures total 142,828 bytes as lossless WebP; [provenance and exact hashes](VISUAL_SHOWCASE_SOURCES.md#parliamo-daily-learning-refresh--18-october-2026) bind them to the reviewed source.

Local verification passed whole-tree lint and `build:isolated`, including all maintained prebuild families and TypeScript compilation. Output remains within existing limits: 128 browser files / 5.65 MiB; 260.2 KiB initial JavaScript gzip; 2,064 traced runtime files / 5.29 MiB application runtime. The first prebuild caught a missing desktop-menu translation; it was added and the full build passed. No limits were loosened.

Eight compiled Chromium profiles cover all four locales at 1440px and 320px: gallery image decoding/full-size inspection, keyboard tabs, every concept stage, source/live links, budget/rest day, empty-answer gating, a mistake followed by a successful retry, personal output and self-check, preserved 1/2 first-attempt score, failed/successful reviews and reset. Desktop and narrow screenshots were directly inspected. A further journey checks graph search, forward/reverse connections to learning tools and independent work, graph-to-project Back/Forward, JSON export, the existing workbook citation and its actual rendered PDF pixels. The demo also works in a real keyboard-resized 320×240 window. A 720 CSS-pixel viewport tests the effective width of a 1440px screen at 200% zoom; native browser zoom and Firefox/WebKit are not claimed. Early browser harness assumptions about selectors, the phone guide, graph replacement history, embedded documents and capped neighbours were corrected; their failed receipts remain with the task evidence.

The first release attempt, [`39137206356`](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39137206356), stopped before deployment: all 958 other crawl journeys passed, but eight Parliamo demo journeys needed an explicit fixture because the generic crawler only recognises tab, pressed-button or range actions. `check-deep-browser.mjs` now exercises the complete daily flow with translated keyboard controls and asserted outcomes, including preserved 1/2 first-attempt score and day-3 → day-6 review scheduling. All eight targeted maintained-crawler profiles pass on the compiled candidate, and lint passes. No assertions or gates were removed. The failed CI receipt is retained in the runner’s verified archive and the bounded diagnosis in this task’s evidence.

[Protected VPS workflow `39137925641`](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39137925641) passed both full verification and deployment for exact application revision `4645673967d0de067826614566a01d98a7e84e52`. Strict authenticated SSH confirms that revision in both the VPS release receipt and the active container image label, with `healthy` status and seven canary plus seven active-release checks. The learning portal’s static release remains `20261018T141815Z`; its public JavaScript/CSS match the reviewed source build, its retired progress API returns 404, and [source CI `39135459279`](https://github.com/samuel-zhang01/Italian-Learning-Portal/actions/runs/39135459279) passes for `5fd6fdf`.

Eight further public HTTPS Chromium profiles pass the same four-locale desktop/320px gallery, lesson, review and reset journeys. The public graph/PDF/real-window-resize journey also passes. All four [project routes](https://samuelzhang.dev/en-gb/projects?project=parliamo-italian-learning) return 200, and both public screenshot responses match their reviewed SHA-256 hashes and byte sizes. Public desktop and narrow Mandarin screenshots were directly inspected. The local and public checks do not claim native browser zoom or Firefox/WebKit coverage.

All 97 task evidence files, including initial failures, targeted maintained-crawler receipts, local/public screenshots, served-asset hashes and the selected VPS release metadata, are read-back/hash verified in `~/.local/share/samuel-homepage/review-archive/parliamo-daily-complete-20261018.tar.gz` (SHA-256 `2920f4f0d1794c836b60c0f2159ae04551eeee31118cc0a2910b7240b7aafb46`), with an adjacent member manifest. Owned temporary previews and review files are removed after archival. The final documentation-only commit changes no application or build inputs.

## Parliamo public source refresh — 17 October 2026

The [Italian Learning Portal](https://github.com/samuel-zhang01/Italian-Learning-Portal) retains its public `main` history. Cleanup revision `82674f3` reconnects the extracted local checkout, removes archive/starter duplicates, separates incoming materials and preserves the curriculum and original workbooks. Visual revision `61625e27bab3d44d0ce4ae97edef1acf2a7f3b3d` adds a daily notebook with timed study steps, bilingual actions and a distinct progress strip, plus a narrow-screen practice-control fix. [Maintained portal CI passes](https://github.com/samuel-zhang01/Italian-Learning-Portal/actions/runs/39028994537): lint, type checking, build and three curriculum contracts. The reviewed cleanup snapshot passed a redacted secret scan; learner databases, backups, course extracts and incoming materials are excluded from Git. Seventeen preserved data, database and workbook files still match their pre-cleanup SHA-256 hashes. The full app remains a single-learner local application; no new publicly hosted service or explicit source licence is claimed.

Portal Chromium checks cover all six views at 1440, 768, 390 and 320px, keyboard task completion and its notebook summary, bilingual/immersion switching and reduced motion. The initial 320px practice-session selector overflow was fixed by allowing its label and select to wrap; the passing rerun and original failure screenshot/receipt are retained. Desktop dashboard, lesson library and narrow-phone notebook screenshots were directly reviewed. The isolated preview used only disposable learner state. Fifteen portal evidence files are read-back/hash verified in `~/.local/share/parliamo/review-archive/visuals-20261017.tar.gz` (SHA-256 `3756f2bab9b141f7192bd43c090666e8af2c83d1a38a9e88f3e958c64bcf2fd2`).

The portfolio preserves the repository URL, project/graph ID, canonical book icon, System 7 chrome and interactive demo. Reviewed copy in all four locales explains the full app, setup and workbooks. The existing image gallery now includes two actual interface screenshots, with reviewed English and CN/TW captions, alt text and labels. Their [provenance](VISUAL_SHOWCASE_SOURCES.md#parliamo-interface-additions--17-october-2026), exact hashes and per-file byte limits are recorded; the unchanged original screenshot pixels total 178,378 bytes in lossless WebP.

Full prebuild, profile, graph, locales, project-copy, lint, optimized build and output checks pass: 128 browser files / 5.75 MiB, 260.0 KiB initial JavaScript gzip and 5.32 MiB application runtime. Eight compiled Chromium profiles cover all four locales at desktop/320px: both images load at their expected intrinsic size, gallery selection and full-size inspection work, keyboard arrows switch images/concept tabs, the public repository destination remains accessible, the practice-workbook canvas renders and the demo opens. English profiles also activate the source link with Enter and inspect its GitHub tab. Desktop, English phone and Traditional Chinese phone gallery screenshots were directly reviewed. A first harness locator incorrectly depended on the currently selected image; its failed receipt is retained separately from the corrected eight passing profiles. This is focused Chromium coverage, not a cross-engine or physical-device audit.

All 36 local portfolio evidence files are read-back/hash verified in `~/.local/share/samuel-homepage/review-archive/parliamo-visual-local-20261017.tar.gz` (SHA-256 `b678b692e69c19d3b9f0681810ffd3977a8b0cf04d39ef59c59d5341e569f71d`), with an adjacent member manifest. The earlier source-link-only receipt remains in `parliamo-local-20261017.tar.gz` (SHA-256 `1aab3f35de18ee84ca4accf91798c507c0a600ec75ac57ecc6940709b361606c`). Gallery revision `53fcd250df17101f0b5dcd6cbca00499dd4b6884` is deployed through the successful [protected VPS workflow run 39029327101](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39029327101). Both the full maintained verification job and the production deployment pass. Eight further public HTTPS Chromium profiles pass the same gallery, keyboard, source-link, workbook and demo journeys across all four locales at desktop/320px. The original unprefixed project route returns 200 with its CSP and `nosniff` headers; both public screenshot responses match the reviewed SHA-256 hashes and byte sizes exactly. Public desktop and narrow-phone screenshots were directly inspected.

All 59 final local/public evidence files, including the initial harness failure, are read-back/hash verified in `~/.local/share/samuel-homepage/review-archive/parliamo-complete-20261017.tar.gz` (SHA-256 `dd325c8637ddc20d6db1eae07983d11304ab033ce05ee441e96f7b3b7fc64b5b`), with an adjacent member manifest. The owned local previews and disposable portal database were removed; the shared browser is left on the public gallery. The later verification-documentation commit changes no application or build inputs.

## Am I Broke? public repository — 17 October 2026

The existing `ocean-depths-finance` project now links to the anonymously accessible [Am I Broke? repository](https://github.com/samuel-zhang01/im-i-broke), marks its source as public and explicitly open source, and mentions its AGPL-3.0 licence and setup/self-hosting guides. The repository README, public metadata and licence were read before updating the catalogue. Its published name is consistent across the project, finance demo, menus and home-page teaser, with reviewed copy in all four locales. Existing project/graph IDs, artwork and demo behavior are preserved. No GitHub Pages website is claimed; the published destination is the repository.

Full prebuild, profile, graph, locale, catalogue, project-copy, icon and lint checks pass, followed by the isolated optimized build, build-time types and output gate: 128 browser files / 5.75 MiB, 260.0 KiB initial JavaScript gzip and 5.32 MiB application runtime. Eight compiled Chromium profiles cover all four locales at 1440px and 320px. They verify the repository destination, keyboard focus, licence note, canonical finance PNG with pixelated sampling, contained page/window widths and the renamed finance demo opening. English desktop and phone profiles activate the repository with Enter and inspect the actual GitHub tab. Desktop and narrow-phone screenshots were directly reviewed. This is focused Chromium coverage, not a new cross-engine or physical-device audit.

Initial local build/lint attempts found stale installed Next dependencies; `npm ci` restored the unchanged lockfile versions. The copy audit's two existing proper-name exceptions were updated for the published name. Temporary browser harness assumptions about an exact demo heading and an interior icon were corrected, and the real phone first-visit guide was dismissed before keyboard checks. Retained failed receipts remain distinct from the final eight passing profiles. All 25 evidence files were read back and SHA-256 verified in `~/.local/share/samuel-homepage/review-archive/am-i-broke-local-20261017.tar.gz` (SHA-256 `9e05175b6815eb3d4243cf5371ce820b76507ef59d568b5e47e2312a36a1e729`), with an adjacent member manifest.

Revision `7fee4ee6ecc4751f40fc6d9ee634111621efcf72` is deployed through the successful [protected VPS workflow run 39025463679](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39025463679). All maintained CI families pass, including the full release gate, repository inventory, nine deployment-helper fixtures, 290 HTTP route groups / 288 asset groups / 136 challenge groups, all 966 Chromium journeys, recovery, resizing and phone layouts. The runner hash-verified 347 evidence files in `/home/runner/.local/share/samuel-homepage/review-archive/ci-7fee4ee6ecc4751f40fc6d9ee634111621efcf72-39025463679-1.tar.gz` (SHA-256 `f453909670510a7f75008ec342f31efd7670165de4e98e54c5ff9c99ea364c90`). The VPS receipt confirms that exact revision is healthy after all seven canary and seven release gates.

Eight further **public HTTPS Chromium profiles** pass the focused repository/keyboard/licence/icon/layout/demo checks across all four locales at desktop/320px. The original unprefixed project URL and all four locale routes return 200 with the expected security headers in the browser. A separate plain Python urllib probe received 403; its failed receipt is retained, and public acceptance is based on the actual browser journeys and browser HTTP responses. The final phone repository screenshot was directly inspected. All 40 local/public/publication evidence files were read back and SHA-256 verified in `~/.local/share/samuel-homepage/review-archive/am-i-broke-deployment-20261017.tar.gz` (SHA-256 `72f1f83c3665928fc0d43c671561b9f2e8b3b0b3ab9882d13035f9f53aaa889d`), with an adjacent member manifest. The owned local preview and its review tabs were removed; the shared browser remains on the production project. This subsequent verification-documentation publication changes no application/build inputs.

## Local CI check routing — 13 October 2026

Trusted pushes to `main` and explicit `main` dispatch run on the dedicated `[deploy-vps, portfolio]` runner. The protected VPS deployment depends on successful verification. Public pull request checks use GitHub-hosted Linux; they receive no VPS deployment environment or transport secret. Runner labels route work and do not isolate repositories that share the runner Unix account and Docker daemon.

`python3 scripts/ci-verify.py` executes the maintained strict release gate (deployment fixtures, request security, dependency audit/signatures, lint, all prebuild source checks and isolated optimized build/output), repository inventory, nine VPS helper fixtures, deep HTTP, deep browser, recovery, window resize and phone working-area scripts. Browser checks use Chromium and their default project/locale/size matrices with inherited coverage filters cleared. This does not claim a fresh Firefox/WebKit matrix, manual screenshot grading, external-provider writes or public production testing. An optional `--engines chromium,firefox,webkit` replay runs the same browser families in all three engines when their external tools are installed.

CI pins Node 24.21.0 and installs Playwright 1.64.0/esbuild 0.28.2 outside application dependencies. The compiled preview binds a temporary loopback port and is stopped after checks. Passing and failed logs, JSON and screenshots are archived under the runner user's `~/.local/share/samuel-homepage/review-archive/` with archive/member SHA-256 verification before temporary report removal. The exact-main first run and any repairs are recorded in the separate publication receipt; adding the workflow alone is not a passing result. The first full local run at `fbbdc29` passed release/output, inventory, nine helper fixtures and 714 HTTP groups, then reported 80 failed browser journeys out of 966. Those failures used older product-region, demo-marker and related-application launch assumptions. The maintained fixtures now verify current visible product features and keyboard method disclosure, actual translated activity content and the declared related-app control; no journey is excluded and application sources are unchanged. The failed run archive and screenshots are retained.


This guide records current verification scope, reproduction and known limits. It replaces the cumulative dated audit and repeated handoff history. The complete pre-cleanup narrative remains in [Git at effc55f](https://github.com/samuel-zhang01/samuel-homepage/blob/effc55f/docs/DEEP_AUDIT_2026-10-04.md); deleting it from the working tree does not delete that record.

## VPS migration candidate 13 October 2026

Read-only preflight verified the home deployment at `6fe5f25` with only the seven audited `search: ""` configuration additions. Reconstructing that exact change reproduces the live configuration SHA-256 `04a6d41cebc9aac5ea6bb657f279d8fdec5effc8c2487d5f23c40fd0e57b27b8`. Selected main revision `429fb63e3f73b826b586adeeb8463da42987b3ad` is its direct child and preserves all deployed application features and reviewed PDFs. The live home checkout's untracked `.claude/` was neither read nor transferred. The portfolio has no database or persistent server mounts; browser-local tools remain part of the existing application.

The exact tracked source archive passed SHA-256 verification before transfer. A dedicated x86-64 runner built the pinned Dockerfile for AMD64 with successful locked-dependency auditing, prebuild, optimized compilation and output gates. The image is `sha256:d02de1ce421250b1e993049e316836d465c9e13a4f3f32575d5313c9f1651e15`, labelled with the selected revision. Its two-member bundle is 109,076,480 bytes, SHA-256 `7a9e8a65c6bc17d0ca617188e2dfd4f205c9a59f2632a0ce87722909f574d3bb`. The target independently verified the bundle, all 16 OCI blobs and their descriptor references, platform, label and imported image ID before activation. Docker's OCI index ID differs from its image-configuration digest; the shared receiver's real-archive compatibility check is a separate coordinator-owned gate.

Nine focused helper regressions and thirteen workflow/fixed-Compose checks pass. The candidate and active isolated app each pass seven HTTP gates: root 200 with CSP/nosniff/frame-denial headers; Orbitals 200; unknown route 404; foreign host 421; approved optimizer source 200; harmless query variant 400; and the served headshot hash matching the image. Container health is healthy with zero restarts. The target is nonroot, read-only, limited to 512 MiB / half a CPU / 100 processes, attached only to the owned internal `portfolio_edge` bridge, with no published host ports or persistent mounts. Temporary canary removal and the dedicated immutable-image `.env` are verified. Failed canary isolation, post-replacement rollback, first-release cleanup and explicit failed-rollback recovery are covered by the retained regression suite; this is not a destructive production rollback rehearsal.

The first canary was healthy internally but loopback publication was refused on the target's Docker 29 internal bridge. It failed before replacement and was removed. An owned temporary connectivity check confirmed internal origin 200 while that loopback port remained refused. The corrected helper probes only the inspected private IPv4 address on the exact portfolio bridge, with proxy use disabled, and the passing candidate publishes no host port. Failed receipts remain separate from the passing gates.

The coordinator subsequently installed the corrected receiver after **42 offline archive gates**, including this real OCI index archive, legacy Docker archives and a two-image OCI bundle. Configurations, manifests and layers are cryptographically bound with strict tag/platform/attestation and size/depth limits. The actual forced portfolio-only SSH transfer then succeeded with the exact candidate bundle; the imported ID and all canary/release gates passed. Interactive shell commands remain prohibited by the separately verified forced-key policy. The supplied workflow known-hosts file matches the existing trusted SSH host entry.

Public migration is now accepted: the coordinator persistently joined NPM to `portfolio_edge`, created native proxy route 7, verified the official DNS record's VPS origin and preservation of all other 82 records, and enabled the activation marker. Native renewing certificate 25 uses the existing production ACME account and is valid until 11 January 2027; other hosts and certificates are preserved. Trusted public HTTPS checks pass root/Orbitals/headshot 200 and missing-route 404, with the original headshot hash unchanged. Original home files/container remain preserved pending the coordinator's final retirement gate. Certificate issuance, NPM/DNS changes and canonical client-IP trust are coordinator-owned infrastructure changes; application configuration is unchanged by this migration.

The main-only workflow, scoped runner, exact revision packaging, environment-bound forced-command transport and fixed root-owned activation contract are documented in [VPS deployment](VPS_DEPLOYMENT.md). The first scheduled workflow run is recorded separately after publication in the owner's audit workspace. This scope does not add visual/browser coverage or establish capacity under public saturation. Metadata and passing/failed receipts live there: `migration-preflight-homepage-2026-10-13.json`, `portfolio-vps-bundle-receipt-2026-10-13.json`, `portfolio-vps-candidate-2026-10-13.json`, `portfolio-vps-failed-loopback-2026-10-13.json`, `portfolio-vps-forced-transfer-2026-10-13.json`, `vps-deploy-receiver-oci-tests-2026-10-13.json`, `migration-portfolio-public-acceptance-2026-10-13.json` and `migration-portfolio-renewing-tls-2026-10-13.json`.

## Security assessment and optimizer hardening 12 October 2026

The security assessment saved as `samuel-homepage-security-audit-2026-10-12.md` in the owner's `gitbubsecurity` audit workspace confirms that the public image optimizer accepts arbitrary query variants of an approved image. All seven local patterns now require an empty search string. The unchanged approved sources return 200 in a fresh standalone production preview; fourteen benign query variants return 400. All 72 request regressions, 27 deployment fixtures, the public artifact gate, changed-file lint, prebuild and the isolated optimized build pass. The complete local HTTP crawl passes 290 route groups, 288 asset groups and 136 challenge groups with zero failures. Output remains within the current budget at 128 browser files / 5.75 MiB, 259.1 KiB initial JavaScript gzip and 5.33 MiB application runtime. Locked auditing reports zero advisories, 299 verified signatures and 53 attestations. The existing development and compiled preview directories are preserved. The temporary build-generated TypeScript include was removed afterward.

All 11 receipts / 190,248 bytes were read back and SHA-256 verified in `~/.local/share/samuel-homepage/review-archive/security-20261012.tar.gz`. Archive SHA-256: `a1c2f3a0f3546a03d41fc9743af8787e26a42d264658740dbb5d363dbc558b3a`; its neighboring `security-20261012.tar.manifest.json` records every member. Read-only LAN SSH subsequently confirmed a clean `main` deployment checkout at `6fe5f25`, Node 24.19.0 and Next.js 15.5.27 in the live container, published on all host interfaces at port 5174. The coordinator subsequently deployed only the seven configuration restrictions on the existing server revision `6fe5f25`. Its production build, lint, types and output checks passed. Canary and final public retests returned root 200, approved image 200 and query variant 400. The public receipt retains an initial transient root 502 during replacement before the final passing retest. The previous configuration is backed up at `/home/samuel/security-backups/owner-web-audit-20261012/homepage-next.config.ts.before` and the old image is tagged `samuel-homepage:pre-security-20261012`. The deployed scope excludes unrelated local portfolio changes and does not establish public capacity.

## Docker document packaging repair — 11 October 2026

Deployment of `ff89d39` passed the host checks but the real pinned Node 24 Alpine build failed in `check:artifacts`: `.dockerignore` excluded the existing reviewed `public/projects/innovation/four-models.pdf`. Its SHA-256 remains `c69b6dd84f701c6b04d57a3657b5111ffd5b701befbe23806b1ca4b417a53fac`, matching the artifact review. The failed build left the previous production service healthy.

Added that exact public PDF to the Docker allowlist and the context regression's required document set. The strengthened check reproduces the omission against the old allowlist, then passes after repair: **638 files**, three reviewed CV sources, one icon manifest and ten document/data inputs. Existing private-file exclusions remain enforced. All 27 deployment scenarios, targeted lint and whitespace checks pass. The initial deployment also passed dependency audits (zero vulnerabilities, 302 verified signatures and 55 attestations), full lint, profile, graph and locales. The packaging patch changes no application source, document bytes or profile records.

Live document checks then exposed a separate fitted-page render cycle in the Simplified Chinese library: native scrollbar appearance alternated the page width between **589px and 574px**, with **61 changes in one second**, repeatedly cancelling the render. Reserving a stable scrollbar gutter in the PDF stage fixes the cycle. The retained `landscape document` case in `scripts/check-pdf-reader-browser.mjs` checks completed visible painting and a stable canvas width; Chromium runs now remove its default hidden-scrollbar flag, and an optional executable path supports the installed browser. The real visible-scrollbar regression fails against the old image and passes against the repaired compiled candidate and final deployment. A preliminary passing run with hidden scrollbars is preserved and does not substantiate that fix.

Packaging revision `f5f3314` and reader revision `cc3c03c` were pushed to `origin/main`. A separate Docker candidate passed the full build and eight library profiles before the reader repair was published. Final `VERIFY_PUBLIC_ORIGIN=1 ./deploy.sh` succeeds using host Node 22 and pinned Node 24 Alpine. Full prebuild, lint, types, **87 generated pages** and output validation pass: **128 browser files / 5.75 MiB**, including 257.1 KiB deferred math, **259.9 KiB initial JavaScript gzip**, and **2,055 traced runtime files / 5.29 MiB application runtime**. Profile and graph retain 12/38 checks, six documents and 108 nodes / 392 edges. The healthy final image is `sha256:01700ef2b6c5044f7a67a29bf20dc823fd8f17191853556f45ef3bd30489c018`; build ID `xQyGHkFQ1PpS2wUND67sn` matches the verified candidate. Container routes, unknown-route 404, untrusted-host 421, security headers and canonical public HTTPS verification pass.

Final **Chromium 154.0.8037.92** checks cover eight public HTTPS Documents profiles across four locales at 1440×1000 and 320×568, plus eight project-PDF journeys against the production container's loopback origin. Library selection by keyboard, completed rendering, exact served PDF hashes, bounded layouts, project source links, keyboard zoom/fit, close and restored focus pass. The retained visible-scrollbar regression also passes on production. English desktop, Simplified Chinese desktop and Traditional Chinese phone screenshots were directly inspected; the original diagram colours, native icons, title bars, hard shadows and phone controls remain visible. These are focused reader checks, not a new full-site, multi-engine or physical-device review. The first public project matrix passed seven cases but failed one strict request check because an external Cloudflare analytics script had a TLS error; that failed receipt and its isolated replay with inert analytics are preserved. Final project checks use the container origin, so third-party analytics remains outside their scope.

All **63 evidence files / 2,588,427 bytes**, including failed builds, the context regression failure, reader failures, diagnostic screenshots, the hidden-scrollbar qualification and candidate/final successes, are archived at `~/.local/share/samuel-homepage/review-archive/deployment-documents-cc3c03c-20261011.tar.gz` with a neighboring manifest. Every member was read back and hash-verified before temporary reports were removed. Archive SHA-256: `853e14eb4ee6819ab234b3f25e855f86202bfb04c5afa151acb6e10915663f26`. Restore with `tar -xzf "$HOME/.local/share/samuel-homepage/review-archive/deployment-documents-cc3c03c-20261011.tar.gz" -C .codex/reports` after creating that ignored directory. Only the owned verification container/tag was removed; production and unrelated development previews remain available. The subsequent documentation publication changes no application/build inputs.

## Secret applied nonsense laboratory — 11 October 2026

The hidden universe now has **30 mathematical families** and **128 oracle answers**. Eleven new worlds add Hilbert and dragon curves, a Koch snowflake, a Rössler path, three-dimensional Lissajous loops, a helical ladder, orbital-inspired lobes, moiré crystal interference, a fivefold quasicrystal, Voronoi foam and splitting/merging Cassini ovals. Cached curve paths morph their actual vertices; shader calculations remain bounded. The distant corridor uses at most 40 ray steps, while morphing solid sculptures retain 64. The ladder and lobes are artistic mathematical forms, rather than DNA or quantum probability models. Continuous shuffled playback, random restart and the 2.8-second oracle ceremony remain intact.

The opening and ceremony now belong to the fictional Institute of Applied Nonsense. Computer-science and chemistry jokes expand the advice library, with UK/US English spelling and authored Simplified/Traditional Mandarin. Independent agents read all 128 English answers and **154 Mandarin pairs / 308 strings**, and inspected compiled desktop and phone screens. They corrected awkward hidden-feature and off-by-one phrasing, an unresolved-Promise premise, mismatched shared encryption keys and temperature-dependent pH wording. No blocking editorial or translation findings remain. The humour reviewer grades voice, variety and technical clarity 4/5, and action clarity 5/5; these are scoped agent judgments, not recruited user research.

The responsive review covers all four locales at **320×568, 360×640, 390×844, 430×932, 667×375, 844×390, 768×1024 and 1440×1000**. All Secret buttons and the curvature input have at least **44×44px** targets on touch layouts; the slider's earlier 28px target was repaired. Longest-answer, ceremony, portrait, landscape, tablet, overflow and close-during-consultation checks pass. Touch discovery uses Desk Arcade → SamWord → `SAMUEL`; entering the password preserves the arcade's public address. An independent reviewer passes **12 Chromium/WebKit phone configurations**, including same-session resizing, all three Mandarin ceremony stages, the longest quote, touch slider, restart, manual stepping and state preservation.

The compiled evidence distinguishes **37 initial SwiftShader profiles**, **13 final native-Metal profiles** and **eight final combined-build profiles**. The Metal pass covers all four locales at desktop/320px, both reduced-motion preferences, all 30 worlds and their merges, actual GPU gathering/release, graphics-context recovery and no-GPU consultation. There are zero observed page/HTTP errors in those passing matrices. A separate **1,536 rendered-answer check** exercises all 128 answers in all four locales at 320, 390 and 1440px, checking exact translated text and containment. That library-only check accelerates oracle timers and disables WebGL; real 2.8-second delay and withheld-answer behavior are verified separately. Generator checks cover 160 circuits and 729 finite curve projections into reused buffers. Final clean Metal top captures cover the full eight-size/four-locale matrix.

Final 736×310 transition samples on **Apple M4 Pro / ANGLE Metal** measure **29.8–30.3 fps**, with a maximum sampled p95 interval of **35.4 ms**. The earlier software-renderer samples, before the corridor reduction, were 17.9–30.1 fps. Those backends are not a before/after performance comparison. SwiftShader produced white/transparent rectangles in some narrow PNG captures despite correct opaque shader framebuffer pixels and no overlapping DOM. Independent native Metal and WebKit captures are clean. CSS containment, layer transforms, redraw and retained-buffer experiments did not resolve that software-compositor capture limitation, so no speculative paint workaround remains in the implementation. Failed/helper/prototype receipts are preserved; synchronous prototype timing values of zero are not used as performance evidence. These are local browser-engine and viewport checks, not a physical-phone, hardware-wide or full-site usability guarantee.

Targeted lint, locale/profile/graph/style gates, complete shared prebuild gates, build-time types, lint and optimized Next compilation pass. The **combined checkout build passes at 128 browser files / 5.75 MiB**, including the separately bounded 257.1 KiB math renderer, **259.1 KiB initial JavaScript gzip** and **5.33 MiB application runtime**. The file allowance registers the Secret's two deferred JavaScript/CSS files (126 → 128); browser-byte, runtime-byte and 270 KiB initial-JavaScript limits are unchanged. An isolated `5dc2666` + Secret build also passes at 124 files / 5.28 MiB, 260.3 KiB initial gzip and 4.84 MiB application runtime; its symlinked dependencies do not establish standalone deployment readiness. All five Secret implementation files match that final compiled snapshot. The combined patch and integration snapshots retain concurrent work for provenance. The temporary Next-generated review-types include was removed after verification. No production deployment was performed.

Final publication verification freezes the staged Secret changes on `3f58d9f`, excluding the remaining readability/navigation edits. Full prebuild, optimized compilation, lint, types and output checks pass at **128 browser files / 5.74 MiB**, **259.9 KiB initial JavaScript gzip** and **5.22 MiB application runtime**. Shared symlinked dependencies retain the standalone-readiness qualification. The exact staged patch, source hashes and successful build log are read-back/hash-verified in `~/.local/share/samuel-homepage/review-archive/secret-push-20261011.tar.gz` (SHA-256 `948292401febb91a25a0d288a210ac76ee90b6ba1c52e69efbca866cdc9ff4ac`). This publication receipt is added afterward and changes no built application/check input.

All **456 evidence files / 84,218,560 bytes** were read back and SHA-256 verified in `~/.local/share/samuel-homepage/review-archive/secret-lab-20261011.tar.gz`. Archive SHA-256: `99faa54423aa057a87d5d6ac78b0cfd9a44cdf2ed9e656aa3cd40e395a1a3336`; its neighboring `secret-lab-20261011.tar.manifest.json` lists every member. The archive contains independent reviews, source hashes/snapshots, exact helpers, successful and failed logs, shader/paint experiments and screenshots. Restore under ignored `.codex/reports/`, apply the recorded snapshot and run `polished-review.cjs`, `combined-review.cjs` or `quote-library-review.cjs` with the recorded external Playwright installation. The final combined compiled preview is available at `http://127.0.0.1:5188/en-gb`; the existing port-3000 development session is preserved.

## Readability and navigation refinement — 11 October 2026

Three parallel reviewers examined profile copy, navigation and interactive explanations, then independently checked each other's changes. [The review notes](READABILITY_NAVIGATION_REVIEW.md) record **17 confusing points and repairs**. About and Contact now lead with plain descriptions and clear destinations; profile links reach concrete work before the optional relationship map. Graph exits clear stale node state, Connections focuses the active map tab, and returning from a demo restores a matching originating archive instead of opening a duplicate project window. Finder includes visible desktop names. Course Inspect opens and focuses the chosen explanation, including courses outside the recommendation shortlist. Spectrum reset and empty-interval advice describe the actual sampled trace; Italian practice and recall copy describe the actual five-question and four-card demonstrations. All changed copy has explicit Mandarin equivalents. Existing source evidence, qualifiers, calculations and System 7 chrome are preserved.

Real **Computer Use in connected Edge** supplied the visitor review. Final checks use an optimized local preview at **1466×858 and 320×740**. The About/Contact matrix covers **16 states** across all four locales and both sizes, with contained document widths and the new visible wording. Course Inspect opens the actual Data Structures explanation in all four phone locales, with its 91.9 score below the window chrome; an earlier compiled desktop journey also verifies selection outside the top four and the corresponding What if view. Final narrow English journeys verify the full **1,201-row / 2,000–8,000 MHz** spectrum reset, an empty interval centred between samples with honest recovery advice, a correct Italian answer with **+8 XP**, and a revealed-card Easy rating with a changed interval and **+6 XP**. These are changed-state checks, not just opening screens.

Final desktop journeys additionally verify `Start Here` search followed by Enter, the `Close All Windows` label, a filtered archive → course demo → return with the same query/selection and only the archive window remaining, and Connections → All projects → browser Back/Forward → reload. The selected graph tab receives keyboard focus; the reloaded list has no stale node and the correct browser title. Final phone explanation and Mandarin profile/contact screenshots were directly inspected. Source review also covered experience, education, skills, Documents and representative scientific/decision explanations; those source reviews are not counted as additional live journeys. This is a focused local Edge review, not a full-state, cross-engine, physical-device, assistive-technology or recruited-user study.

Full lint and prebuild gates pass, including profile, graph, Finder, navigation/activity, locale, numerical and narrative checks. Subsequent focused copy/search/locale/style checks and lint pass after the final wording and scrolling repairs. Optimized Next compilation and build-time types pass on a recorded **658-input** combined checkout. At archival, **656 inputs still match**; concurrent `SecretUniverseCanvas.tsx` and `secretReality.ts` changes are preserved and excluded from the current-source build claim. Every refinement implementation/check file matches the reviewed build. The completion-time source snapshot includes the later Secret files and is explicitly labelled separately from the compiled hash manifest. Cleanup then restores the original `tsconfig.json` by removing Next's temporary build-directory type include; a final `npx tsc --noEmit` passes with that standard configuration.

The actual output gate **fails at 128 browser files against the unchanged 126 budget**. A temporary count-only diagnostic, stored with the evidence, lets the other original output checks finish: **5.75 MiB** total browser output including **257.1 KiB** deferred math, **259.1 KiB** initial JavaScript gzip, **2,056** traced runtime files and **5.33 MiB** application runtime. That diagnostic does not make the real file-count gate pass and is not a release approval. This request changes neither the production output budget nor unrelated implementation. No deployment, external booking or message was performed.

Failed/superseded attempts remain distinct: hot-reload locator/layout transients, a launch made before its selected document settled, onboarding blocking an initial phone interaction, a wait using the wrong button label, early Contact captures before image decoding, both source-freeze recheck failures and the real output-gate failures. The settled captures and successful visible-UI repeats supply the final claims. Desk-tool reload and ordinary window-focus browser history remain documented navigation boundaries in the notes.

All **106 evidence files / 5,498,170 bytes** are archived at `~/.local/share/samuel-homepage/review-archive/readability-navigation-20261011.tar.gz`. Every member was read back and SHA-256 verified; archive SHA-256: `4e2e01580758a2947ca6d1e348d533267b2efbfd7a62affcbaf1d827b3b26fe4`. The neighboring `readability-navigation-20261011.tar.manifest.json` records every member; a directly inspected phone proof remains as `readability-navigation-20261011-preview.jpg`. The adjacent cleanup JSON records the standard-config type check and its log hash. Restore receipts under ignored `.codex/reports/` to inspect the exact scope, inputs and failures; repeat the named journeys through Computer Use after a fresh isolated build. The owned port-5203 preview, build directory and temporary evidence are removed, the viewport is reset, and the existing development server on port 3000 and unrelated previews remain available. Completion documentation changes no reviewed implementation.

## Prominent project launches — 11 October 2026

Project overviews now put the runnable demo, native application or public website in the first toolbar, before the title and write-up. The primary launch uses a black face, white text, a double frame and a **52px** target; at narrow widths it occupies the full row. The nine browser-native app launches no longer sit in Read more. YASA distinguishes its interactive demonstration from its public scheduling website. Downloads, PDFs and repositories keep accurate destination labels; Home Lab, Experience and COVERD context windows are explicitly related applications rather than the project's live app. Both Mandarin editions cover the changed labels.

Compiled layout inspection covers **all 42 overviews at 1466×858 and 320×568**: 29 demonstrations, nine applications, one website-only primary destination and three projects without a live launch. Each available live destination has one pronounced primary action; the three other pages do not invent one. All launch targets appear before the write-up, with no document or toolbar horizontal overflow. A further **48 profiles** cover six representative destination types across all four locales and both sizes. These are geometry/label checks, not 132 successful launches. The latter matrix retained the existing first-visit mobile guide; clean phone screenshots and functional checks dismiss it normally.

An independent adversarial reviewer grades the requested prominence and reviewed journeys **9.3/10 desktop and 9.4/10 phone**, with no remaining launch defect found. Ten challenges include Space/Enter launches, native-app close/return focus, the embedded STUDY-RL list → detail → atlas → overview journey, Traditional Chinese YASA's fictional booking demo, separate Ultra Convert/VideoMate installation links, actual public COVERD website activation and GROWMAT's 24-page PDF reader. The focus indicator remains visible around the primary frame. These are scoped agent judgments, not recruited user research or an exhaustive audit of every demo state, browser engine or physical device. No external form or booking was submitted.

Shared-checkout lint, all prebuild/content gates, build-time types and optimized Next compilation pass. Its final output gate stops at **128 browser files against the existing 126 limit**. The limit was not changed for this request. A frozen worktree of **`28a2a24` plus 24 project-wording/public-link/launch implementation files**, excluding concurrent Secret changes, passes the complete isolated build and output gate: **126 browser files / 5.68 MiB**, including the separately bounded **257.1 KiB** deferred math renderer, **260.4 KiB** initial JavaScript gzip and **5.22 MiB** application runtime. Dependencies are symlinked, so this does not establish standalone deployment readiness. The full 42-page matrix uses the compiled combined preview; the locale and independent journey review use the passing frozen preview. Both launch source files match the frozen snapshot. Two Italian implementation/copy files changed concurrently afterward and are outside its current-source claim; their work is preserved. No production deployment was performed.

The archive preserves the combined output-gate failure, initial matrix-helper failure, source-recheck mismatch, onboarding captures, clean independent captures, exact frozen sources and all successful receipts. All **53 files / 2,093,691 bytes** were read back and SHA-256 verified in `~/.local/share/samuel-homepage/review-archive/launch-action-20261011.tar.gz`; archive SHA-256: `a244855faebe4951c1cc8a377233f91b712d93c4826a207048374e8bfd0dd02e`. The neighboring `launch-action-20261011.tar.manifest.json` lists every member. A clean phone proof remains as `launch-action-20261011-preview.jpg` in the same directory. Temporary compiled previews/worktree were removed, browser tabs closed and viewport reset; the existing development server on port 3000 remains available. To reproduce, restore the archive under ignored `.codex/reports/`, apply its exact source snapshot to the recorded base, run `npm run build:isolated`, and inspect the catalogue cases and recorded keyboard journeys on the compiled preview.

## Secret oracle ritual — 11 October 2026

The continuous universe expands from eight to **nineteen mathematical families**. Eleven additions include a Menger sponge, trefoil and (3,5) torus knots, a Möbius-strip boundary, a Lorenz path, cubic Newton basins, circle inversions, a superformula bloom, wave interference, logarithmic spirals and kaleidoscopic folding. Knotted families morph their actual 3D vertices before projection. The Lorenz orbit is integrated and cached once per seed; short sampling around a passage between wings keeps its curves legible. Shader iterations and drawing resolution remain bounded, with reused GPU uniform buffers and the existing 30 fps playback cap.

Ask the orb now begins a **2.8-second consultation**. Three localized invocation messages and an orbiting seal accompany the mathematical scene gathering into a luminous oracle orb, followed by the answer's reveal and the scene unfolding. Requests are disabled during consultation, and starting another during the reveal clears the prior settle timer. Closing cleans up the pending timers. Pause, inactive state and both reduced-motion preferences suppress the seal animation; reduced motion retains a still oracle state. The ritual and delayed answer also work without WebGL. New copy covers all four locales; the existing 64-answer library is unchanged.

All prebuild gates and the isolated optimized compile, lint and build-time types pass on **`5dc2666` plus the Secret follow-ups**, excluding concurrent COVERD/product/research/public-link work. Final targeted shared lint, locale, profile and graph gates also pass. Output passes at **124 browser files / 5.26 MiB**, including 257.1 KiB deferred math, **260.3 KiB initial JavaScript gzip** and **4.84 MiB application runtime**. This review uses the shared checkout's already existing 5.5 MiB application allowance and unchanged 270 KiB initial-JavaScript limit; this request changes neither. The traced runtime count reflects symlinked dependencies, so standalone deployment readiness is not established. The source receipt identifies the concurrent shared desktop and package differences; all five Secret implementation files match the compiled snapshot.

The final **Chromium 156** review passes **20 profiles**: all four locales at 1440×1000, 390×844 and 320×568, device and saved reduced motion, nineteen complete scene/merge samples, actual GPU invocation/release with graphics-context recovery, a no-GPU consultation, and three settled English-desktop/Mandarin-phone captures. Checks cover all ritual stages, withheld answers, repeated requests, a request during the prior reveal, pause, keyboard invocation, narrow containment and closing during consultation. There are zero observed page or HTTP errors. Generator checks cover 160 circuits and 144 finite curve projections into reused output buffers. The earlier 768-answer receipt remains scoped to the unchanged library rather than being counted again here.

Short SwiftShader transition samples at 736×310 measured **25.8–30.1 fps**, with a maximum sampled p95 frame interval of **50.7 ms**. Direct visual review covers the new families, refinements, the oracle's GPU gathering, phone ritual stages and settled English/Simplified/Traditional text. These are focused local Chromium/headless viewport checks, not hardware-wide performance, physical-phone, cross-engine, assistive-technology, full-site or production-deployment claims.

The archive retains two helper failures (an implicit status-role collision and a seal-style check made after its removal), the first successful matrix before mathematical refinements, shader prototypes and transient answer-reveal captures. The final Lorenz sampling and inversion colour/depth were refined after direct review; the complete matrix was rerun. Settled captures establish final quote readability separately from the intended blur/fade transition.

All **191 evidence files / 35,794,226 bytes**, including successful/failed receipts, exact helpers, screenshots, source snapshots and integration patch, are archived at `~/.local/share/samuel-homepage/review-archive/secret-oracle-20261011.tar.gz`. Every member was read back and SHA-256 verified. Archive SHA-256: `964df73995fc58e5d452fb5a42dafc58c3951ce374a90f14b8eaa1695cbb6c08`; the neighboring `secret-oracle-20261011.tar.manifest.json` records each member. Restore into `.codex/reports/` and run `ritual-review.cjs` and `settled-review.cjs` with the recorded external Playwright installation against a fresh compiled preview. The updated isolated preview remains at `http://127.0.0.1:5188/en-gb`, through Special → About This Secret…; the shared development preview is preserved.

## Secret universe — 11 October 2026

The hidden About window now contains one continuous, shuffled animation: a maze-orb, Mandelbrot and Julia sets, Sierpiński triangle, fractal tree, projected four-dimensional tesseract, curved corridor and hollow gyroid labyrinth. Families merge over four seconds; the quadratic sets also morph their parameters. Restart chooses a new seed and resets the sequence, rather than offering separate scene choices. The hyperbolic-looking lens and corridor are artistic spatial warps, not a metric simulation. The oracle has **64 absurd life-advice answers**, with explicit, naturally phrased Simplified and Traditional Mandarin copy and UK/US English spelling. The System 7 chrome, canonical secret icon and keyboard controls remain intact.

The lazy-loaded WebGL renderer caps drawing resolution and animation at 30 fps, suspends when inactive or hidden, supports Pause and respects both device and saved desktop reduced-motion preferences. Reduced motion offers manual stepping; a static drawing remains available without WebGL. Tesseract projection runs once per frame on the CPU and reuses its uniform buffer. A short Chromium SwiftShader sample of its transition improved from **17.2 to 29.7 fps** after that change; final family samples were approximately **29.7–30.3 fps**, with a maximum sampled p95 frame interval of 36.5 ms at 736×310. These are local software-renderer samples, not a guarantee for every device.

Verification uses an isolated checkout of **`5dc2666` plus the Secret changes**, excluding the concurrent product, COVERD and public-link work. All prebuild gates, optimized compilation, lint and build-time types pass. Output passes at **124 browser files / 5.25 MiB**, including 257.1 KiB demand-loaded math, **260.3 KiB initial JavaScript gzip** and **4.84 MiB application runtime**. The file-count allowance increases by two for the Secret JavaScript and CSS; this isolated check retains the original 5 MiB application-browser and 270 KiB initial-JavaScript limits. Symlinked dependencies affect the traced-file count, so this build receipt does not establish standalone deployment readiness. Focused shared-checkout lint, locale, profile and graph checks also pass; unrelated shared changes are preserved.

The compiled **Chromium 156** review passes **17 profiles**: all four locales at 1440×1000, 390×844 and 320×568, plus device reduced motion, saved reduced motion, the complete animation circuit, WebGL context recovery and the no-GPU fallback. It checks **768 rendered oracle states**, keyboard curvature limits, live and paused pixels, seeded restart, inactive-window suspension, all eight families and their merges, icon decoding, contained layouts and unchanged public navigation. There are zero observed page or HTTP errors. A separate generator check covers 160 circuits, with every family present once, the quadratic pair adjacent and no repeated family across circuit boundaries. Final English desktop and Mandarin phone layouts, the mathematical families and the tesseract transition were directly inspected. This is a focused local compiled review, not a full-site, cross-engine or production-deployment claim.

Failed and superseded receipts remain separate: the earlier three-choice design, initial browser-helper assertions, byte/file-count gate failures, the tree-fold correction, the slower tesseract and a phone capture artifact around overlaid instrument labels. The final labels sit in an opaque strip below the canvas, and the complete matrix was rerun after that correction. No failed attempt is counted as a passing profile.

All **132 evidence files / 20,981,047 bytes**, including helpers, screenshots, successful and failed logs, reports, source snapshots and the integration patch, are archived at `~/.local/share/samuel-homepage/review-archive/secret-universe-20261011.tar.gz`. Every archive member was read back and SHA-256 verified. Archive SHA-256: `f491b31bee9c5acc38412e85cda1e79dc2453f9b02a0cc7d29c715a6e8599f0d`; the neighboring `secret-universe-20261011.tar.manifest.json` records every member. Restore the archive into `.codex/reports/` and use its `cosmic-review.cjs` with an external Playwright installation against a fresh compiled preview to reproduce the focused checks. The isolated local preview is available at `http://127.0.0.1:5188/en-gb`, through Special → About This Secret…; the shared development preview remains untouched.

## Project wording and public links — 11 October 2026

This follow-up removes visitor-facing artifact/manifest language from the project archive, portfolio map, STUDY-RL, CV output files, Italian work samples, installer planner and RUN/HACK app chapter. Project descriptions remain in my voice; scientific evidence and actual evaluation limitations retain their meaning. Both Mandarin editions cover the changed copy.

The repository audit inspected **71 local Git working directories / 65 unique remotes** beneath the GitHub and OneDrive Courses roots, and compared the relevant original projects with authenticated GitHub repository metadata. Public access is checked separately with anonymous HTTP requests. The catalogue declares source visibility separately from demo access: **20 entries link to 10 verified public repository pages**, while **22 keep their original source private or unpublished**. Those 22 statuses describe source availability, not a claim that every project has a hosted GitHub repository. The local safety-course parent remote returns 404 and stays unlinked; the separate private course repositories remain distinguishable. No employer, client or local course file becomes a public URL.

STUDY-RL was made public at the user’s explicit request. GitHub confirms `private: false`, `visibility: public` and an MIT licence; anonymous access returns 200. The latest history-secret workflow passed at revision `04936cf1cb694873e2857aa9a316ae520ad2c43a`; the checked release tree contains 634 files and reports zero issues when run with its existing Python environment. Its current course has 26 weeks; the homepage atlas still maps the first 25 and labels that scope. A first attempt with the system Python lacked `nbformat`; the existing project environment resolved that check.

The microrobot report link was removed because its repository is private. The public Parliamo repository, STUDY-RL and its bandit/OPE companions, and the homepage source for native desk apps are now linked. YASA also links its existing live scheduling website. Repository navigation opens the canonical repository page; immutable links used by scientific method/source references remain intact. The homepage’s custom non-commercial source-available licence stays distinct from MIT/open-source code and repositories with no declared licence.

All **14 unique catalogue repository, release and website destinations** return HTTP 200 without authentication. None of the checked public repositories has a configured GitHub Pages deployment; no guessed Pages URL was added. Public repository pages and existing live websites are used instead.

| Project | Original source availability | Public repository |
| --- | --- | --- |
| Ultra Convert | Public | [UltraConvert](https://github.com/samuel-zhang01/UltraConvert) |
| VideoMate | Public | [VideoMate](https://github.com/samuel-zhang01/VideoMate) |
| Orbital Lab | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Note Pad | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Sketch Pad | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Quick List | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Focus Clock | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Pocket Calendar | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Desk Calculator | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Unit Converter | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| Colour Studio | Public | [samuel-homepage](https://github.com/samuel-zhang01/samuel-homepage) |
| coverd.ai | Private / unpublished | — |
| GROWMAT | Private / unpublished | — |
| Insurance Lead-Market Matching | Private / unpublished | — |
| CV Keyword Automator | Private / unpublished | — |
| Im I Broke? | Private / unpublished | — |
| COVERD-YASA Scheduling | Private / unpublished | — |
| Parliamo! Italian Learning Portal | Public | [Italian-Learning-Portal](https://github.com/samuel-zhang01/Italian-Learning-Portal) |
| Course Recommendation Prototype | Public | [Demo-Course-Recommender](https://github.com/samuel-zhang01/Demo-Course-Recommender) |
| STUDY-RL | Public | [STUDY-RL](https://github.com/samuel-zhang01/STUDY-RL) |
| Sequential Decisions Lab | Public | [STUDY-RL](https://github.com/samuel-zhang01/STUDY-RL) |
| Microrobot Pose & Depth | Private / unpublished | — |
| Trustworthy MRI Reconstruction | Public | [IX-Medical-Imaging](https://github.com/samuel-zhang01/IX-Medical-Imaging) |
| Neural CFD Surrogates | Private / unpublished | — |
| Air-Quality Sensor Optimisation | Private / unpublished | — |
| Cost-Sensitive Cyber Detection | Private / unpublished | — |
| Regularisation Paths · Air-Quality Companion | Private / unpublished | — |
| Safety-Critical AI Studies | Private / unpublished | — |
| Safe Learning to Defer for Insurance Fraud Detection | Public | [IX-Safety-Latex](https://github.com/samuel-zhang01/IX-Safety-Latex) |
| Causal Adjustment & OPE Lab | Public | [STUDY-RL](https://github.com/samuel-zhang01/STUDY-RL) |
| Four Models of Corporate Innovation | Private / unpublished | — |
| Venture Planning | Private / unpublished | — |
| PC-SAFT Thermodynamics Workbench | Private / unpublished | — |
| Solid–Liquid Solubility Workflow | Private / unpublished | — |
| Molecular Recognition Pipeline | Private / unpublished | — |
| CPROT Spectroscopy Plotter | Public | [CPROT-Spec-Fast-Plotter](https://github.com/samuel-zhang01/CPROT-Spec-Fast-Plotter) |
| Accelerator Environment Planner | Private / unpublished | — |
| WSL 2 + GROMACS GPU Setup Notes | Public | [WSL-GROMACS-Docker](https://github.com/samuel-zhang01/WSL-GROMACS-Docker) |
| Home Lab Infrastructure & Recovery | Private / unpublished | — |
| Stochastic Market Impact Simulator | Private / unpublished | — |
| COVID-19 Decision Support | Private / unpublished | — |
| Computational Chemistry Coding Labs | Private / unpublished | — |

Verification uses an isolated checkout of `5dc2666` plus this follow-up, because unrelated product/showcase and Secret app work was in progress in the shared checkout. Lint and the optimized isolated build pass, including all prebuild profile, graph, catalogue, source-file, icon, numeric, locale and copy gates. The build output gate passes at **122 browser files / 5.22 MiB**, **260.7 KiB initial JavaScript gzip**, and **4.84 MiB application runtime**. A first full-copy attempt in the shared tree met the temporarily removed VideoMate component; it was preserved as concurrent work and was not restored or bypassed. This scoped verification does not certify the other in-progress changes or claim a production deployment.

Connected Edge review of the compiled preview verifies the STUDY-RL materials panel on desktop and at **320×740** in English and both Mandarin editions. The English desktop and English/Traditional Chinese phone layouts were directly viewed; the final phone panels wrap without page overflow. Repository links have the correct translated label and destination in all four locales at 320px. The microrobot panel shows private source and has zero links into its private repository; YASA exposes the correct live website. Pressing Enter on Parliamo’s repository link opens its public GitHub page, with the Public badge visible. The phone onboarding dialog was dismissed through its normal control. Temporary viewport overrides and owned tabs were cleaned up. These are focused changed-state checks, not a full browser or interaction matrix.

All 42 catalogue repository fields in the shared checkout match the verified snapshot. Concurrent additions to the project preview type and screenshot presentation are retained; they are outside this isolated build scope. The first exact whole-file hash comparison exposed those additions, rather than silently treating the combined checkout as the frozen build.

The **39 files / 1214361 bytes** of metadata, anonymous-link receipts, failed attempts, scripts, browser observations, build/lint logs and scoped source snapshots are archived at `~/.local/share/samuel-homepage/review-archive/project-links-20261011.tar.gz`, with a neighboring manifest. Every archive member was read back and SHA-256 verified. Archive SHA-256: `ad45ff97124c867c3226b7b6fa54f07b05ab10d417f8d79991a64c18a290e481`. Screenshots were inspected directly through Computer Use; the archive’s browser receipt records those observations. The temporary isolated checkout and preview are removed. The existing development server and other in-progress work remain available.

The final UK-English private-source description was aligned with the already compiled US-English first-person text. A focused check passes that alignment and all four result-label editions; the live catalogue and whitespace gates also pass. The subsequent combined locale gate encountered three missing translations and unused keys in the concurrently revised Secret app. That unrelated work is preserved and does not change the earlier isolated pass; the combined tree awaits its own completed verification. The final literal and failure observation are archived in `~/.local/share/samuel-homepage/review-archive/project-links-copy-followup-20261011.tar.gz` with verified members and SHA-256 `8daf9e531603455280ddbc6a6d4a7af40d9cf8ed5ae54c4cb6c26ea296482273`.

## Interactive products and ML/AI — 11 October 2026

The completed follow-up covers **Ultra Convert, VideoMate and YASA, all 15 routed ML/decision demos, and the COVERD application**. Decorative vertical accent bars are removed. Short product openings use real app views or a playable workflow; research openings explain my question and direct the visitor to an experiment. All additions use first-person descriptions, reviewed four-locale copy and the existing System 7 controls. [The implementation record](INTERACTIVE_RESEARCH_ROOT.md) maps each task to its original repository material; [the product checkpoint](INTERACTIVE_PRODUCT_CHECKPOINT.md) records native capture and installation details.

Independent agents used the described changed-state journeys at **desktop, 390px and 320px**. Every final grade is **9.1–9.4/10**. The [decision review](INTERACTIVE_RESEARCH_DECISIONS.md), [science review](INTERACTIVE_SCIENCE_CROSS_REVIEW.md) and [learning review](PROJECT_VISITOR_REVIEW_LEARNING.md) retain outcomes and limitations. Initial OPE guidance scored 8.8 and was replaced with the correct chapter-specific action; the unexplained SARSA greedy-loop failure was also rejected and repaired. These are scoped adversarial agent judgments, not a recruited user study or a complete state/locale matrix.

The frozen optimized export contains the owned implementation from pushed checkpoints `ac50764` and `148f7e5`, plus the final scientific-clock repair. **592 staged source, asset and check inputs** match that export byte for byte. It excludes unrelated public-link and Secret app working changes. Deployment/request-security/Finder/dependency phases passed before the hook-only repair, with **zero vulnerabilities, 299 verified signatures and 53 attestations**. Full lint, prebuild, build-time types, optimized compilation and output checks passed again afterward. Numeric gates exercise actual parameter updates, queue/publication boundaries, booking invariants and the scientific hook's browser-event/timer cleanup. Copy checks include **8,386 bilingual entries in 45 registered sources**, **350 learning/decision locale states**, **36 new science locale states**, and **715 narrative strings**.

Final output passes at **124 browser files / 5.47 MiB**, including **257.1 KiB demand-loaded math**, **259.5 KiB initial JavaScript gzip**, and **2,055 traced runtime files / 5.18 MiB application runtime**. The separately loaded COVERD workflow accounts for the two-file increase since the product checkpoint. The lazy application/browser allowance is 5.5 MiB; the initial-JavaScript ceiling remains 270 KiB. The compiled HTTP crawl passes **290 route groups, 270 asset groups and 134 challenge groups with zero failures**. The scoped inventory reaches **246/246 application sources** and assigns owners to **242 public files**, with no unresolved imports or ownership gaps. Its first attempt lacked Git metadata in the source export; initializing only that isolated inventory resolved the harness failure.

The compiled learning repeat on port 3108 verifies actual lazy CSS and uninterrupted ten-step adapter/DPO updates, pause retention, saved CV comparison and changed course ranks at desktop/320px. The final hook build on port 3109 starts the CFD trace at step zero and retains its paused step 16/error 0.1864 across later reads. Hook tests cover three hide/resume cycles, initial-hidden mount, inactive focus, changing reduced-motion preference, manual pause and unmount cleanup. A separate compiled resize regression starts with the undismissed 320px onboarding guide and an inert desktop, then returns to 1466px: the guide disappears, the inert lock clears and Finder actions respond. Earlier development HMR stylesheet/remount observations did not reproduce in the compiled learning journeys.

Native Ultra Convert captures use generated files and isolated configuration. YASA's public page was viewed without booking. The native VideoMate capture attempt did not complete; its published showcase is explicitly a generated-example animation. Saved MRI/flow/Grad-CAM pixels and their evaluation/colour-scale limits remain distinct from labelled browser calculations. Original native repos, operator media, accounts and private raw research were read-only inputs and were not published.

All **151 completed QA files / 7,184,382 bytes**, including passing/failed logs, screenshots, review snapshots, numerical receipts, source manifest and isolated native harnesses, are archived at `~/.local/share/samuel-homepage/review-archive/interactive-showcases-20261011.tar.gz`. Every member was read back and SHA-256 verified; the neighboring manifest records every file. Archive SHA-256: `76fbe00e20945fc1773e706cc6a0ad110c9063736ec1ef5e5e89898b4af7fb1f`. The live development preview remains on port 3000; owned compiled/native fixture processes are stopped. The final completion documentation changes no validated application/build inputs. This follow-up establishes committed/pushed source and local review, not a new public production deployment.

## Interactive product checkpoint — 11 October 2026

Rule automation, Finder review, actual browser image conversion, VideoMate queue/verification animation and YASA guest booking now have meaningful state changes. Authentic native Ultra Convert screenshots, a live public YASA capture and a playable VideoMate explanation lead the shorter overviews. [The checkpoint receipt](INTERACTIVE_PRODUCT_CHECKPOINT.md) records precise source, review, fixture and native-capture limits. The expanded ML/AI batch and final release verification remain in progress.

## Project explanation pass — 11 October 2026

The portfolio now opens with Selected work and explains each project through what I built, why, a purposeful action and an interpretable result. Optional methods follow the task. The catalogue has **42 projects / 29 routed demos**, six library documents and a **108-node / 392-edge** graph. Ultra Convert and VideoMate have separate product walkthroughs with accurate preview/source installation links. Original IX repositories, course presentations, reports and thesis material informed the first-person copy; saved flow/MRI/microscope results replace decorative benchmark drawings. The innovation reading document uses the untouched original four-model diagram. Private raw research and operator data were not published.

Independent agents reviewed **all 29 routed demo journeys on desktop and phone**, tried named controls and recorded changed results. Every final journey reaches at least **9/10** at both sizes. The [first eight](PROJECT_VISITOR_REVIEW.md), [15 additional](PROJECT_VISITOR_REVIEW_ADDITIONAL.md) and [six decision/research](PROJECT_VISITOR_REVIEW_DECISIONS.md) reviews retain initial failures, repairs and remaining boundaries. These are adversarial editorial/usability judgments, not recruited human research, scientific certification or a complete state/locale matrix.

The final `npm run check:release` passes locked advisory/signature checks (**zero vulnerabilities, 299 signatures, 53 attestations**), all **27 deployment scenarios**, request-security/Finder checks, guarded Next lint, prebuild gates, build-time types and the isolated optimized **87-page** build. Profile (12), graph (38), catalogue, source/artifact, icon, numerical-model, controls, locale and copy gates pass. Current copy includes **7,681 bilingual entries across 41 registered tables** and **705 current narrative strings**; 268 provably unused translation rows and dead generic phases/audience/objective metadata were removed. All **43 canonical PNG identities** pass native-image validation. Separate TypeScript, scoped lint, CSS-reference/PostCSS and whitespace checks pass.

Output passes at **122 browser files / 5.22 MiB**, including **257.1 KiB deferred math**, **259.9 KiB initial JavaScript gzip**, and **2,054 traced runtime files / 4.94 MiB application runtime**. The browser file-count limit changes from 120 to 122 solely for Ultra Convert's deferred JavaScript and CSS; the application-byte, initial-JavaScript and runtime-byte limits remain unchanged. Next.js/eslint-config-next are pinned to [15.5.27](https://github.com/vercel/next.js/releases/tag/v15.5.27) and sharp to [0.35.5](https://github.com/lovell/sharp/releases/tag/v0.35.5); the guarded lint dependency contract was rechecked against the installed plugin. Deployment environment parsing uses portable `declare -p`, passing the existing fixtures on macOS Bash 3.

Focused checks against the **compiled standalone preview** cover all four locales at normal desktop size and **320×740**: Selected work labels, product download destinations, the untouched 1024px Ultra icon and contained layouts. The phone checks dismiss the normal onboarding dialog, run Preview batch and confirm the resulting `Photo.webp` in every locale with zero page/pane overflow. The original innovation PDF opens and finishes rendering in the shared reader; its completed page was directly inspected. Final desktop Selected work and Traditional Chinese phone screenshots were also directly viewed. Agent journeys use the development preview, primarily 390×844, with their extra sizes/locales specified in the individual reviews. This pass does not rerun the historical three-engine browser matrices; maintained browser runners were updated and syntax-checked without claiming a new full execution.

The compiled read-only HTTP crawl passes **290 route groups, 267 asset groups and 134 challenge groups with zero failures**, including served-asset hashes and security behavior. The final repository inventory reaches **230/230 application sources** and assigns owners to **239 managed public files** and 31 check-only translation receipts, with no unresolved imports or ownership gaps. Milestones `aa82639` and `21dc587` were pushed during implementation. The live development server remains on port 3000; this pass does not establish a new production deployment.

Failed rounds include the original below-target visitor grades, an installed/locked dependency mismatch, advisory failures, Bash 3's rejection of `[[ -v ]]`, temporary stale generated-search indexes and output-budget failures before unused-copy pruning. The first compiled phone helper tried a control behind onboarding; its rejected JSON is retained separately from the successful visible-UI run. Intermediate edit-helper/syntax failures and the initial release receipt retain their qualifications. The final frozen rerun resolves these failures; historical checks below retain their original scope.

All **73 local QA files / 4,879,182 bytes** are archived at `~/.local/share/samuel-homepage/review-archive/2026-10-11-project-explanations/`. Every copied file was read back and SHA-256 verified before the three owned temporary report directories were removed. The manifest hash is `a599ab9b05439c98a36be84b5aca1b9fc51a129c363176e614fcfa895a87eae3`; it includes a **585-input** frozen source/build manifest, final and intermediate logs, phone failure/passing receipts and screenshots. The subsequent completion-documentation edits do not change these application/build inputs. The archive remains local and is not published with the website.

## Deployment locale repair — 6 October 2026

The current-role label added at `8f668a4` introduced `Stealth Startup` without a Mandarin translation. Both the host prebuild and the real pinned Node 24 Alpine Docker build failed in `check:locales`, naming that label at `SystemSevenDesktop.tsx:685`. Added Simplified Chinese copy and an explicit Taiwan wording override in the existing translation dictionary; both English locales retain the reviewed source label. No deployment-script or profile-record change was needed. The pre-existing `package-lock.json` edit is preserved.

Locale validation, all 12 profile checks, all 38 graph checks, targeted lint and whitespace checks pass. The 27 deployment scenarios pass with real temporary Git repositories and mocked Docker/npm; the actual Docker context passes on 567 files. Host dependency auditing reports zero vulnerabilities, 307 verified registry signatures and 58 attestations. These checks do not establish a new production deployment; `deploy.sh` still requires a clean checkout and Node 20.16 or newer.

The repaired production Docker build passes full lint, all prebuild gates, type checking, 87 generated pages and output validation: **120 browser files / 5.22 MiB**, **262.9 KiB initial JavaScript gzip**, and **2,054 traced runtime files / 4.90 MiB application runtime**. Verification image `sha256:e94d218932435cc98960bd9e60708922773788092fc83c0c79f59c6faa42f5e4` ran healthy on a temporary loopback-only port with read-only runtime settings; the canonical-host About response retained its security headers. Only that temporary container and image were removed. Production image `sha256:acd712be24215f6bd78456675869b76416db1c6e9d7e08f5acd6a13417f5a71e` remained healthy and was not replaced.

Focused compiled Chromium checks pass **eight profiles across four locales at 1440×1000 and 320×568**. The current-role copy is visible and correct, page/pane widths remain contained, keyboard navigation opens Documents, the first PDF page finishes rendering, and each locale's source PDF returns HTTP 200 with PDF headers and bytes. No page or HTTP errors were recorded. English desktop and Traditional Chinese phone screenshots were directly reviewed; a Simplified Chinese phone capture was also inspected during the first passing run. Text-only striped title bars, native icons, hard shadows and phone controls remain visible. The initial helper incorrectly imported an assertion API from Playwright; its failed receipt is preserved. An intermediate passing run checked canvas visibility only; the final run waits for completed rendering. This focused check does not replace historical multi-engine verification.

All **26 evidence files / 1,340,739 bytes**, including both failed build receipts and browser-helper qualifications, are archived at `~/.local/share/samuel-homepage/review-archive/deployment-locale-20261006.tar.gz` with a neighboring manifest. Every member was read back and hash-verified before temporary reports were removed. Archive SHA-256: `99f15b71741dd89f28003ceee98ea3d0fe5fa97b91a9b73c0f93646d427ea9cc`. Restore with `tar -xzf "$HOME/.local/share/samuel-homepage/review-archive/deployment-locale-20261006.tar.gz" -C .codex/reports` after creating that ignored directory.

## 6 October production redeployment

The owner requested publication and redeployment. The reviewed lockfile update was committed separately as `7aa160d`; the locale repair and its verification were committed as `71e58c0`. Both were pushed to `origin/main`, then the clean checkout deployed successfully through `VERIFY_PUBLIC_ORIGIN=1 ./deploy.sh` using host Node 22. Locked installation, dependency advisory/signature verification, lint, source/profile/graph/locale gates and the real Docker-context check passed. Docker reused the verified production build layers recorded above.

Revision `71e58c0` is live in healthy image `sha256:8ea5feeef8b43127dc671a235ee3422f6fd66a0534ad066eab27bb8421a219f2`, build ID `EE4uNqL39xzh-OXnjQGl5`. Container route probes, unknown-route HTTP 404, untrusted-host HTTP 421, production security headers and canonical public HTTPS route/header checks passed. This redeployment includes the earlier phone working-area, Contact and calculator follow-ups; their implementation and broader historical browser evidence retain their original scopes.

Fresh checks against **the public HTTPS site** pass eight Chromium profiles across all four locales at 1440×1000 and 320×568. They verify visible current-role translations, contained About layouts, keyboard Documents navigation, completed first-page PDF rendering and each locale's source PDF response. No page or HTTP errors were recorded. English desktop and Traditional Chinese phone screenshots were directly inspected. These are focused live About/document checks, not a new full-site or multi-engine matrix.

All **15 evidence files / 1,275,329 bytes** are archived at `~/.local/share/samuel-homepage/review-archive/redeploy-71e58c0-20261006.tar.gz`, with a neighboring manifest. Every member was read back and hash-verified before temporary reports were removed. Archive SHA-256: `0664355ea81f9366085c9daf3dc5d2094a93957c5a7011c2958d4dcd88591c45`. Restore with `tar -xzf "$HOME/.local/share/samuel-homepage/review-archive/redeploy-71e58c0-20261006.tar.gz" -C .codex/reports` after creating that ignored directory. The subsequent deployment-documentation commit does not change application/build inputs.

## Phone working areas — 5 October follow-up

All 28 routed demos receive separate adversarial reviews against the shared phone contract in [the design benchmark](SYSTEM7_DESIGN_BENCHMARK.md). The threshold is 9/10 for coherence, readability and useful display space, with at most 15 repair rounds. Reviews include English and Traditional Chinese at 320×568 and 390×844, changed or populated states and desktop references. The earlier artwork-release grades above do not grade this follow-up.

Phone demo navigation removes the repeated visible heading while preserving the accessible title, Back, Share and YASA booking. The normal toolbar occupies approximately 65px; YASA retains its full booking row at approximately 111px. Short-phone content panes retain approximately 404px, with 680px on the taller phone. Compounded gutters are removed from affected instruments. Full labels wrap, form/navigation actions retain 44px targets, and wide data or equations retain native geometry with localized pan instructions and keyboard focus. Scientific values, source qualifications, full project copy, colourful palettes and authentic artwork remain intact.

The deeper reviews repaired secondary states as well as first-open views: Bandit ledgers, Study RL filters and equations, MRI captions and annotations, coverage-shift plots, fraud calculation contrast, air-quality tables, regularisation controls, causal and drug data wells, molecular tabs, chemistry energy plots, finance and insurance tables, Italian lesson tabs, course source labels, environment import probes, home-lab service names, market summaries and full event columns, innovation headers and venture formulas. Formerly hidden import/group and market event columns remain available through labelled local panning. Unnecessary phone vertical wells become natural document flow; desktop wells remain where useful.

Documents opens the PDF before its contextual description and evidence links; the reader provides approximately 259/411px at the two phone heights. Both destinations for other library documents remain full-width 44px controls. Desk Accessories opens with its nine launchers and a keyboard-accessible backup jump. Graph and Orbital Lab expose direct focus/scroll jumps to their working surfaces. HPLC preserves a 760×304 chromatogram with readable native axes and local panning; Quick List retains a useful task area and full-size delete controls. Authored CFD flow images retain their aspect ratio, text-led tools use reading area instead of a forced chart minimum, and dense game/scientific cells retain their semantic geometry.

The final optimized build passes `npm run check:release`, including lint, security/deployment fixtures, dependency verification, build-time types and all prebuild gates. Its output is **120 browser files / 5.22 MiB including 257.1 KiB deferred math**, **262.8 KiB initial JavaScript gzip**, and **2,063 traced runtime files / 4.94 MiB application runtime**, within unchanged limits. A standalone preview binds **589 tracked/new source and build inputs** to SHA-256 hashes; only this verification narrative and `continue.md` are excluded for the subsequent evidence update. The final venture hint-placement adjustment is recorded before compilation, and the served build is checked against the resulting frozen inputs.

The final independent judge passes **all 28 demos at 9+/10 in each category**; its highest recorded review round is **7 of 15**. Direct review covers **112 fresh primary phone instrument frames**, **42 supplementary repair frames** and **35 current main-page phone/desktop frames**, plus repaired native tools and boards. Each case retains reasons, selectors, source hashes and rejected rounds. Compiled confirmations resolve earlier development-only or compiled-pending verdicts; no reviewed blocker remains.

The final working-area matrix passes **512 distinct profiles**: Chromium 153.0.8010.12 covers all four locales at both phone sizes (256); Firefox 155.0 and WebKit 26.6 each cover English/Traditional Chinese at both sizes (128 each). All 28 demos and four shared-page journeys are included, with zero page/resource errors. A separate current-build crawl passes **68 main-section journeys**. Science confirmation covers 186 scoped state profiles and 338 native pans; products confirm 180 effective interactions across three engines, 48 primary phone captures and 20 targeted detail checks. Matrix markers, Quick List, HPLC, graph controls, native boards and document selection/zoom/navigation have separate actual receipts. Documents rail keyboard/touch panning reveals complete subsequent cards rather than treating a partially visible next card as lost content.

The compiled icon audit passes **190 identity states**, **3,728 rendered observations**, **3,120 visible decodes** and **42 exact served artwork hashes**, with zero failed images/page errors. All original art and renderer inputs remain unchanged. Automated axe checks find zero WCAG 2/2.1 A/AA violations in **32 profiles** across Documents, Desk Accessories, graph and Orbital Lab. Incomplete automated contrast checks and manual visual scope remain qualified; this is not a claim of exhaustive accessibility compliance.

The archive preserves failed gates, failed visual rounds and helper failures. The first two build attempts found missing real imports in scientific-media and MRI test loaders; those loaders now execute the shared pan component. An earlier geometry helper sampled an unmounted pane after Back, and a backup-jump check sampled before native scrolling painted; the repaired helpers wait for the actual relevant state. A conservative summary-height assertion rejected a 321.6px full-width card against an arbitrary 320px ceiling; the preserved screenshot showed the correct layout, and the final check uses a justified 350px ceiling within the 404px pane. A venture screenshot captured transient unstyled HMR output; settled captures and source hashes are retained separately. The final preview process also stopped during supplemental checks; interrupted transport receipts remain preserved and only those checks were replayed against the identical restarted standalone. Three WebKit Italian action checks sampled feedback before the visible update; their original receipts remain separate from the settled-state repeats. These failures are not counted as passing profiles.

These are headless Linux browser and direct screenshot checks, not physical-phone, assistive-technology or production-deployment claims. External booking and messaging are not submitted. Earlier qualified source-document and full VideoMate completion limitations remain in the case receipts; reviewed local states do not prove an unobserved external journey.

All **8,662 evidence files / 552,757,474 bytes**, including successful and failed receipts, exact helpers, source hashes and final scorecards, are archived outside the checkout at `~/.local/share/samuel-homepage/review-archive/phone-space-20261005.tar.gz`. Every archive member was read back and SHA-256 verified, and the source file was checked again before removal. Archive SHA-256 is `e8da413714f394656b0ea3f9f753a47033aeecc78982474a769d8658bba95ee6`. The neighboring manifest records every member's bytes and hash. Temporary QA and build worktrees are removed after publication; the verified standalone preview remains available.

## Current implementation

The portfolio contains 41 project records, five library documents, 18 evidence-backed capabilities and a schema-v2 graph with **106 nodes / 387 edges**. Profile, project and document references derive their relationships from stable source records. Direct work remains distinct from coursework and related later projects. LinkedIn access returned HTTP 999 during authoring; no unprovided export or inaccessible profile supplied new claims.

The 5 October cleanup and fidelity work restores all **41 untouched 1254×1254 generated originals**, while retaining the owner's original 512px COVERD logo. The canonical family totals **14,964,330 bytes**. The former export reduced thirty drawings to a 24×24 art field before enlarging them to 128px; that detail loss is now removed. Eleven earlier seed originals were recovered by exact pixel correspondence. Source hashes, delivery hashes and the recovery record are maintained in [the artwork guide](PROJECT_ARTWORK.md) and icon manifest.

The renderer uses native dimensions, equal scaling and optical alpha bounds at a 90% span. The alpha cutoff measures placement only; it does not alter original PNG pixels. Generated art uses pixelated browser sampling. COVERD retains smooth rendering on white. Source-hash URL revisions refresh cached artwork. Required favicon/PWA sizes sample directly from the native original with the same optical framing; they are separate constrained delivery formats.

The black person mark is restored at the top left. Education uses official King's College London and Imperial logos with preserved vector proportions. Icon roles remain **16/32/48px**; centered window titles retain their 14px gray stripe band and hard shadows.

Automated development captures cover the primary views of all **28 routed project demos** at 1440, 390 and 320px. The first nineteen have full en-GB/zh-TW capture matrices; the other nine have complete English matrices and additional Mandarin affected-state coverage. Changes stay in project modules: contrast, wrapping, controls, navigation and chart viewports. Scientific values, evidence qualifications and meaningful project colours are preserved. The independent judge directly inspected one desktop and one phone content state for each of all 28 demos, plus additional plot, interaction, Mandarin and branding samples. The first pass scored 9.2 coherence  / 8.7 readability and exposed calibration hover, framework metadata, insurance labels and course score-badge issues. A fresh affected-state re-review scored **9.2/10 coherence, 9.0/10 readability and 9.3/10 native icon fidelity** after repair. These are representative development grades. Independent compiled cross-review later exposed crowded Home map labels, undersized CFD schematic text and Insurance selected-state contrast. Those repairs preserve scientific values and project palettes. Compiled checks are recorded separately and screenshots do not establish production deployment.

## README screenshot refresh (5 October 2026)

Replaced the desktop and project-archive README captures at **1440×1000**, and the Traditional Chinese Note Pad capture at **390×844**, using an isolated optimized production build. These are native browser screenshots at device-pixel ratio 1, with no image retouching or rescaling. The desktop shows all 13 launcher identities, including COVERD's owned logo; the archive shows all 41 files beside the selected Neural CFD Surrogates document. README image URLs have a new cache revision and the captions distinguish these captures from the retained earlier orbital image/animation and the recorded production deployment.

The build uses `a50289f` plus the existing working-tree changes. All **466 frozen source/asset inputs** match before compilation and after capture. `NEXT_DIST_DIR=.next-readme-screenshots npm run build` passed every prebuild gate, lint, types, optimized compilation and output validation, including the profile, graph, locale and icon checks. Output remains within unchanged limits: **120 browser files / 5.19 MiB**, **262.8 KiB initial JavaScript gzip**, and **2,063 runtime files / 4.92 MiB application runtime**. The build's temporary TypeScript include was removed afterward, restoring the original file's exact hash while preserving unrelated changes.

Focused compiled **Chromium 153.0.8010.12** checks passed four capture states: English desktop/About and archive, plus Traditional Chinese Note Pad at 390px and 320px. They include **32 unoccluded canonical-icon decodes** and **19 served artwork hashes** matching the checkout, with zero page, console, HTTP or request errors and no page/pane horizontal overflow. Archive keyboard selection, search-index loading and clearing, mobile Find launch, saved note content and keyboard page turns passed. All four final images were directly viewed; the 320px supplement stays in the evidence archive. Titles, bounded stripe bands, active-app menu icons, hard shadows and phone controls remain visible. This is a focused screenshot check, not a new deployment or replacement for the historical multi-engine matrices.

Failed helper receipts remain separate: waits on off-screen lazy images, including an image clipped by its scroll pane; a textbox selector for the actual searchbox; and an expected aborted index request when the helper cleared search before loading finished. The final helper waits for painted images and fonts, checks icon occlusion and completes index loading before clearing. These helper failures do not establish application defects.

All **28 evidence files / 1,464,981 bytes**, including failed attempts, final captures, the runner, build log and source hashes, are archived at `~/.local/share/samuel-homepage/review-archive/readme-screenshots-20261005.tar.gz`. Every member was verified against its manifest. Archive SHA-256: `81ce2c6b2842ff3fa07ad64d26173f2cc3e47ae54d7e6a9b820c7608b0b7b7b7`. Restore into `.codex/reports/` to inspect the capture runner and receipts. Only the owned preview and capture tab were closed; the existing shared browser tab and browser data remain preserved.

For the documentation publication at `1616a80`, calculator code and its companion copy were left unstaged. The published versions of all three READMEs had **50 resolving local links**; screenshot/export hashes and whitespace checks passed. Earlier receipts retain their recorded working-tree scope.

## README refresh — 5 October 2026

All three README files now describe the current checkout: call-booking links, calculator precision, localised Orbital Lab names, native artwork, the recorded Docker deployment, release gates and translation-fixture maintenance. The documentation index links the icon manifest, active audit receipts, licence and reproduction instructions. Existing implementation receipts, failed attempts and known limits remain intact.

Fresh checks passed: `npm run check:profile` (12 checks), `npm run check:graph` (38 checks; 106 nodes / 387 edges), `npm run check:locales`, `npm run check:catalogue`, `npm run check:project-copy` and `npm run audit:repository`. The inventory reaches all **225 application sources**, identifies all **237 public assets** and retains **30 translation receipts**, with no unresolved imports or unowned sources/assets. All **51 local file, image and heading links** in the three READMEs resolve; `git diff --check` passes. This documentation pass adds no browser, production-build or deployment evidence. The calculator precision description was checked against its current source; earlier runtime receipts retain their own scope.

## Desk Calculator precision repair

Desk Calculator now stores the full JavaScript numeric value alongside its rounded display text. Previously, a completed result became a new operand through `Number(display)`: `100 ÷ 3 =`, followed by `× 3 =`, produced `99.9999999999`. The same sequence now produces **100** in the screen and paper tape. Chaining, sign changes, percentages and memory use the retained numeric value; accepted digit/decimal entry replaces it. Redundant decimal keys and rejected digits preserve it. Display formatting and saved tape remain compatible; this is ordinary floating-point arithmetic, not arbitrary-precision arithmetic.

The retained browser regression reproduces the original failure against the earlier compiled preview. The repaired optimized build passes **eight Chromium 153 profiles**, covering all four locales at 1440 and 320px. Keyboard launch, basic arithmetic/clear, result reuse, chaining, sign/percent, memory addition/subtraction/recall, scientific display, fresh input, error recovery, paper-tape results, bounded layouts and close/focus restoration pass with zero page/resource errors. Eight result screenshots were captured; the English desktop and Traditional Chinese phone screenshots were directly inspected. Targeted lint, every prebuild gate (including desk, profile, graph and locales), build-time types, optimized compilation and output validation pass. Output remains **120 browser files / 5.19 MiB**, **262.9 KiB initial JavaScript gzip**, and **2,063 runtime files / 4.92 MiB application runtime**. This focused repair does not establish a new production deployment or replace the historical multi-engine matrices.

All **22 evidence files / 764,049 bytes**, including the original failing regression, final screenshots, build receipts and source hashes, are archived at `~/.local/share/samuel-homepage/review-archive/calculator-precision-20261005.tar.gz`. Every member was verified against its manifest. Archive SHA-256: `4606af25c22f1d8d8716e17f6fd19774bd6ef1bae6ac62dc05b59ca3ea718416`. Reproduce with `scripts/check-deep-browser.mjs`, an external Playwright installation, `DEEP_GROUP=systemApps` and `DEEP_SLUGS=desk-calculator` against a fresh compiled preview.

Before committing the repair, a fresh isolated build combined it with the intervening phone-layout changes at `1616a80`. All **469 frozen source/build inputs** remained unchanged through verification. Desk checks (28 arithmetic/timer checks and 18 persistence checks), targeted lint, profile, graph and locales pass, alongside every prebuild gate, build-time types and optimized compilation. Output passes the unchanged limits: **120 browser files / 5.22 MiB**, **262.8 KiB initial JavaScript gzip**, and **2,063 runtime files / 4.93 MiB application runtime**. The calculator regression again passes **eight Chromium 153 profiles** across all four locales at 1440/320px, with zero page/resource errors and contained layouts. English desktop and Traditional Chinese phone screenshots were directly reviewed. This publication check adds no production deployment or multi-engine evidence; earlier receipts retain their recorded inputs.

The publication recheck's **17 evidence files / 591,690 bytes** are archived at `~/.local/share/samuel-homepage/review-archive/calculator-publication-20261005.tar.gz`, with every member verified against its manifest. Archive SHA-256: `1d58f7c58405f99e97586e2ca79eccca22c62802ddc1f16f93a7af528f74f4c9`. The original failing regression remains preserved in the earlier repair archive. Only the owned preview was stopped.

## Contact layout simplification

Contact now presents two direct destinations: a 30-minute call through YASA and email with its full address, write action and copy action. LinkedIn, GitHub and COVERD share one profile row; London remains visible. The duplicate service tabs, machine badge, network boilerplate and decorative AppleTalk status are removed. The introduction retains the same conversation topics in shorter copy, with reviewed labels in all four locales. Five explicit Contact identities reuse the native canonical artwork at 32px, including the YASA calendar and owned COVERD logo; no new artwork or sampling changes were needed. The YASA overview/demo retain their full scheduling label and exact booking URL.

An isolated optimized build based on `a50289f` plus these Contact changes passed lint, all prebuild gates (including profile, graph, locales and icons), build-time types and output validation. All six changed source files matched their frozen hashes throughout the compiled review. Output remains within unchanged limits: **120 browser files / 5.19 MiB including 257.1 KiB deferred math**, **262.8 KiB initial JavaScript gzip**, and **2,062 traced runtime files / 4.91 MiB application runtime**.

Focused compiled checks passed **24 profiles** across Chromium 153.0.8010.12, Firefox 155.0 and WebKit 26.6, all four locales and 1440×1000/320×568 viewports. They verify **120 Contact icon decodes and served hashes**, **72 clipboard cases**, **72 actual keyboard popups** and **36 contained layouts**, including twelve desktop windows resized with the keyboard to 320×240. The five native icons retain proportions, optical bounds and their reviewed sampling. Every action keeps a 44px minimum touch target; shorter phone windows scroll to the profile row. COVERD launch/close, keyboard focus, copy feedback and recovery pass with zero page/resource errors. Direct screenshot review covered English desktop and phone, Traditional Chinese phone and its scrolled profile row, including a taller 320×740 phone view.

The initial Firefox/WebKit resize helpers sent keys faster than visible layout updates and failed the target-size assertion. Their failed receipts and debug frames are preserved. Passing helpers wait for each rendered resize step; no application change was made for that mismatch. Clipboard cases control browser API responses and do not establish operating-system permissions. External popup responses are intercepted; no booking or email is submitted. This focused review establishes neither a new production deployment nor a replacement for the broader historical matrices.

All **59 evidence files / 4,638,865 bytes**, including passing and failed receipts, screenshots, exact helper, source hashes and build logs, are archived outside the checkout at `~/.local/share/samuel-homepage/review-archive/contact-clarity-20261005.tar.gz`. Every member was hash-verified before removal; archive SHA-256 is `acb8db9eebf8492a830591efede7fef43dace30e2e74b4cb903dcef8999a8e14`. The neighboring manifest and archived reproduction notes retain the local preview and helper scope.

## Call scheduling follow-up

At `a50289f`, Contact added a small shared System 7 link on all three service tabs; the simplification above supersedes that tab layout. The YASA overview and interactive-demo toolbar expose the same link to `https://schedule.coverd.ai/book/samuel/30mins-chat`. It opens in a new tab, preserves the desktop/demo state, and has reviewed English/CN/TW labels and a localized 30-minute/new-tab tooltip. Phone project toolbars give the label its own row while retaining 44px touch targets.

This follow-up passed lint and an optimized production build, including all prebuild profile, graph, locale, copy, icon, scientific and navigation gates and build-time types. Output remains within unchanged limits: **120 browser files / 5.19 MiB**, **262.9 KiB initial JavaScript gzip**, **2,063 runtime files / 4.92 MiB application runtime**. Current ownership reaches **225/225 application sources and 237 public assets**, with zero unresolved imports or unowned assets.

Compiled Chromium verification passed **16/16 YASA overview/demo journeys** across all four locales at 1440 and 320px. A separate button review passed **eight profiles / 24 link surfaces**, **24 Contact tab checks** and **24 actual keyboard popup activations**, with zero page/resource errors, contained layouts and restored demo-launcher focus. Twenty-four screenshots were captured; direct visual inspection covered English phone Contact/overview, English desktop demo and Traditional Chinese phone demo. The live booking URL returned HTTP 200. Popup routing checks intercepted its response; calendar availability and booking confirmation are outside this scope.

Helper failures are retained separately: an overly specific dotted-focus assertion, an undismissed first-visit mobile guide, an early focus-restoration sample and an invalid comma-separated regular-expression filter. Corrected helpers passed without another application change. These focused checks do not replace the broader native-artwork release evidence below.

The 42 completed follow-up files (2,840,698 bytes) are archived locally outside the checkout at `~/.local/share/samuel-homepage/review-archive/schedule-call-20261005.tar.gz`, with a neighboring manifest. Every member hash was verified before removal; archive SHA-256 is `931c0b7278140c261c0590ff2829b46f6752fd62d8719b685918bbfd2e840abb`. The temporary build cache was pruned; the reviewed preview remains outside the checkout.

## Native artwork release verification (`d29d92d`)

The restored native-artwork implementation passed `npm run check:release` on **587 frozen inputs**, using dependencies physically inside the build tracing root. Deployment/security fixtures, dependency advisory/signature checks, lint, types, source/scientific/profile/graph/locale gates, optimized compilation and output gates passed. Results include zero vulnerabilities, 307 registry signatures and 58 attestations. The existing limits remain unchanged: **120 browser files / 5.19 MiB including 257.1 KiB deferred math**, **262.5 KiB initial JavaScript gzip**, **2,063 traced runtime files** and **4.92 MiB application runtime**. The initial JavaScript and runtime limits remain 270 KiB and 5 MiB respectively.

All **224 application inputs plus `next.config.ts`** match the frozen build through compiled review. Documentation and its preview image are updated afterward. The development-only generated TypeScript glob was removed after stopping that preview; fresh TypeScript verification passed before the final snapshot. The final snapshot includes the corrected GET/HEAD redirect helper.

Compiled Chromium journeys passed **160/160**: all 28 demos and 12 native system-app records in en-GB/zh-TW at 1440 and 320px. Keyboard launch, actual state changes, layout/resource checks, close and focus restoration passed, with zero page errors or unexpected resource failures. This is a Chromium journey matrix; the separate three-engine matrix verifies icon surfaces.

The three-engine icon matrix on the first strict native-artwork build passed **2,280 states across 24 profiles**, **44,712 canonical DOM observations**, **36,982 visible decodes** and **72 screenshots**, with zero page/image errors or checked pane overflow. All 42 served PNGs match the reviewed bytes, dimensions and source revisions. This matrix precedes the four local diagram/selected-state refinements; canonical assets, icon renderer, registry, chrome and branding remain unchanged. The affected surfaces receive final focused checks separately.

Final focused verification on the final implementation passed **48 profiles in Chromium, Firefox and WebKit**, **3,129 visible canonical-icon decodes** and **114 screenshots**, with zero page/resource errors or outside-pane overflow. It covers Home, CFD, Insurance and Air in English/TW at 1440 and 320px. Home names use the shared 13px UI size with complete ink; metadata retains the shared 12px size. FNO annotations measure at least 14px after SVG transforms. Insurance active-title normal/hover contrast is at least **14.71:1**; selected evidence captions reach **17.42:1**. Original Air prices/RMSE remain intact and currency labels no longer touch. All 18 phone diagram cases pan with real keyboard arrows. Chromium reserves a 15px native gutter; Firefox/WebKit use zero-gutter behaviour in this headless environment, with actual panning and screenshots checked separately.

Independent compiled cross-review directly viewed one desktop and one phone content state for each of all 28 demos, split between reviewers of the other author's work. Fresh affected-state reviews retain the requested **9+/10** threshold: Home **9.2 coherence / 9.1 readability**, CFD viewport **9.3 / 9.2**, Insurance **9.2 / 9.2** and Air **9.3 / 9.3**. The native gallery and its 18 UI contexts scored **9.3 / 9.2**; university branding scored **9.3 / 9.3**. These are scoped representative judgments, not every camera position or possible interaction.

The compiled HTTP crawl passed **684 groups / 1,258 requests**: 285 route groups, 265 registered/generated public assets and 134 challenges. Served file bytes and MIME types match the current sources. Both GET and HEAD preserve the legacy `/icon.png` redirect and resolve to the reviewed public PNG. The compiled native gallery decoded all 42 subjects in four display roles, **168 images**, alongside **18 actual desktop/phone UI captures**. Official university branding passed six English/TW viewport profiles with 12 screenshots; selected calibration hover/focus passed eight states with minimum **14.45:1** contrast.

Failed release attempts remain archived: the isolated profile renderer initially lacked its new `Image` dependency; the duplicate embedded favicon exceeded the runtime budget by 8,738 bytes; a dedicated redirect route then added an unnecessary 121st browser file. The final configuration redirect removes the duplicate binary and route bundle. Failed compiled visual rounds also retain the Home/CFD diagram and Insurance selected-row/active-title counterexamples. The final focused gates distinguish their repairs from overstrict helper assumptions about fixed control widths, every metadata label being 14px and mandatory reserved scrollbars on overlay platforms. The first HTTP comparison used four stale working-tree search indexes and wrongly required an empty GET redirect body. Fresh generated indexes and a HEAD-specific assertion resolve those harness mismatches. These failed receipts remain distinct from the passing final checks.

## Earlier visual checkpoint

The following grades describe `effc55f` only. The subsequent user review identified unacceptable lost icon detail despite these representative screenshot grades; they are not the grade for the restored native family.

Independent judging directly inspected **22 final development images and 21 compiled images**. Decode counts were not converted into visual scores.

| Review | Coherence | Visibility | Finding |
| --- | ---: | ---: | --- |
| Baseline | 7.5 | 6.0 | Incorrect COVERD identity and weak compact silhouettes |
| Round 1 | 8.8 | 8.0 | Hidden Find actions and phone Contact destination |
| Round 2 | 9.1 | 8.5 | Overlapping scrolled 320px graph captions |
| Round 3 | **9.1** | **9.1** | Reviewed material blockers resolved |
| Compiled reconfirmation | **9.1** | **9.1** | Scores retained on the compiled build |

The pass is representative visual evidence, not exhaustive inspection of every camera position. Complete intended captions include the UI label **Scientific ML**, rather than every longer author-facing subject title. Long secondary Find summaries and phone switcher names can ellipsize while primary identity and actions remain usable.

## Dependencies and output

The scoped Next lint-plugin override replaces its `fast-glob` dependency with `tinyglobby 0.2.17`; Next and its lint configuration are pinned at 15.5.27 after the October patch review. This supports the default repository root, not general `fast-glob` compatibility. [The compatibility guard](../scripts/check-next-lint-dependency.mjs) rejects configured `settings.next.rootDir`, verifies the reviewed versions and preserves Next's rules. Changing roots or pinned versions requires another compatibility review. [Third-party notices](../THIRD_PARTY_NOTICES.md) retain attribution and licensing.

The visual checkpoint passed `npm run check:release` on **587 frozen inputs**: deployment/request-security fixtures, dependency advisory and signature verification, lint, types, all source/scientific/locale gates, optimized build and output limits. Results included **zero vulnerabilities, 307 verified registry signatures and 58 attestations**. All frozen inputs matched through compilation; documentation updates followed afterward. All **225 scored application source hashes** stayed unchanged through the compiled visual checks.

| Visual checkpoint output | Result | Maintained limit |
| --- | ---: | ---: |
| Generated pages | 88 | Route inventory |
| Browser files | 120 | 120 |
| Total browser output, including deferred math | 5.18 MiB | Application 5 MiB plus separately bounded math |
| Deferred math chunk | 257.1 KiB | 300 KiB; absent from initial entries |
| Initial JavaScript gzip | 261.5 KiB | 270 KiB |
| Traced runtime files | 2,067 | 2,500 |
| Application runtime | 4.98 MiB | 5 MiB |

Limits were not raised during the visual or cleanup work. Registered translation gates cover bilingual entries and rendered cases; they do not prove every possible runtime string or interaction is covered. Original scientific values, source-language samples, filenames, proper names and placeholders retain their reviewed meaning.

## Recorded compiled verification

The following checks cover the visual implementation at `effc55f`, before this documentation/inventory cleanup. Engines were Chromium 153.0.8010.12, Firefox 155.0 and WebKit 26.6 through external Playwright 1.63.0.

| Visual checkpoint checks | Passed scope |
| --- | --- |
| Three-engine icon inventory; four locales; desktop/320px | **2,280 states**, 47,016 observations, **39,288 visible decodes**, 72 screenshots; zero image/page errors |
| Actual final compiled visual capture | 45 UI states, 252 gallery decodes, five scrolled graph supplements |
| Chrome, Contact and graph; three engines; en-GB/zh-TW; 1440/390/320px | **54 primary profiles**; Contact 54 pointer and 126 keyboard activations; graph 198 states, 198 legend-position checks and 36 exact Products/Data center selections |
| Selected graph returned to the canvas | **18 supplemental profiles / 126 states**, 36 further exact center selections; selected and neighboring captions visible |
| Find titles, descriptions, aliases, search, footer and focus | **24 profiles**, four locales and three engines; 1,104 visible fields, 552 decodes and 858 search checks |
| Find index loading, HTTP failure, retry and empty results | **16 Chromium 320×568 cases**, four locales; contained actions/status and restored focus |
| Optional Find chunk delay/failure | **8 Chromium cases**; dismissal, Escape, cleared inert state and no late reopening; axe 4.13.0 reported zero violations or incomplete results |
| Routes, registered public assets and HTTP challenges | **680 groups / 1,250 requests**, zero failures; expected MIME types and delivered PNG hashes |

The icon inventory explicitly uses **250ms navigation pacing**. This avoids overdriving WebKit's measured history-write quota; it does not repair that platform limit. No complete historical journey, PDF-worker or native-history matrix was rerun during the visual task.

Earlier verification remains scoped to its own frozen implementation:

| Historical checkpoint | Preserved scope |
| --- | --- |
| Original cleanup/translation release | 548 frozen inputs; **2,826 three-engine journeys**, 694 HTTP groups, 172 Chromium axe states, and per-engine 15 recovery, eight equation, 12 locale, seven preference and 12 historical groups |
| Profile refinement | 24 four-locale phone journeys, 96 Chromium desktop/phone cases, 46 core/expanded axe audits and four linked skill/project/CV/graph profiles |
| Reader/layout repair, preview 5194 | **33 navigation, 84 actual window-resize and 21 real PDF-worker journeys** across three engines; three PDF import-recovery and eight Find chunk cases |
| Graph history repair, preview 5195 | **33 navigation and nine native-history regressions** across three engines; 75 genuine graph changes made exactly 75 history replacements; 12 expanded axe audits |
| First icon unification | 2,280 states / 39,636 visible decodes on 582 inputs; final Finder-only delta on 583 inputs; distinct from the later visibility checkpoint |
| Combined publication, `71f910c` | Fresh strict release on 587 inputs; zero vulnerabilities, 307 signatures and 58 attestations; prior browser scopes retained |
| Docker repair/deployment, `c3f462b` | Actual ARM64 Alpine build/context; 27 deployment scenarios; eight focused Chromium profiles across four locales, 16 CV/GROWMAT renders and public route/security probes |

The earlier Docker repair included a required build-only CV source and exact nearest-neighbor ICO sampling at rational pixel boundaries, with reviewed-file hashes and corruption fixtures. It changed neither artwork nor application source. Deployment evidence for that earlier checkpoint was recorded at `ef6d106`; later Git publication alone did not establish a new live deployment.

## 5 October Docker context repair

The real pinned Node 24 Alpine build failed in `check:icons` because `check-system7-icons.mjs` now reads `docs/SYSTEM7_ICON_PROMPTS.json`, while `.dockerignore` excluded the entire documentation directory. The npm update notice was informational; the preceding `ENOENT` named the missing manifest.

The builder now receives that single manifest. The real Docker-context regression requires it and rejects every other `docs/` file; `deploy.sh` runs the context check before building. The final runtime copy boundary is unchanged. No application, artwork, locale or evidence records changed. The actual Docker context passes on **563 files**, including the three reviewed CV sources, icon manifest and nine reviewed document/data inputs. The same checker rejects an archived pre-fix checkout specifically for the missing manifest. **All 27 deployment scenarios**, targeted lint and syntax/whitespace checks pass.

The next real Alpine build exposed a separate maskable-icon assertion: native float compositing differs at exact integer colour boundaries. The gate now checks canonical source-over arithmetic directly and pins the reviewed PNG's exact SHA-256. Only semi-transparent blends at exact integer results admit rounding one value down; the reviewed image contains 13 such channels. No delivered image changed. Host and pinned Alpine icon checks pass, and disposable one-bit RGB/alpha corruption fixtures are rejected. Both failed real builds remain separate receipts.

Implementation `aed8ebc` deployed successfully through `VERIFY_PUBLIC_ORIGIN=1 ./deploy.sh --local`, using Node 22 on the host and pinned Node 24 Alpine in Docker. Locked installation, lint, all prebuild gates, type checking, **88 generated pages** and output validation passed. Fresh host dependency verification found **zero vulnerabilities, 307 verified signatures and 58 attestations**. Output remains within unchanged limits: **120 browser files / 5.19 MiB, 262.5 KiB initial JavaScript gzip, 2,054 traced runtime files and 4.88 MiB application runtime**. Profile/graph gates retain **12/38 checks** and graph counts **106/387**.

The deployed image `sha256:35f4313a580974e69fb7ae030ff0b73d6249984a2eb9ebb69ad32bd5b158b16b` is healthy, with build ID `JygquO-P_oxRTzaaL-VHE`. Container routes, unknown-route 404, untrusted-host 421, security headers and canonical public HTTPS probes passed. Runtime inspection confirmed that build-only `docs` and `others`, `.git`, `.codex` and `.env` are absent. Public/local compiled script sets match at eight URLs, and all **42 served artwork hashes** match the repository on both origins.

Focused **Chromium 154** checks passed **eight profiles across four locales at 1440px/320px**, with **16 CV/GROWMAT canvas renders, 32 icon states and 716 visible decodes**. Source PDF headers, keyboard selection/zoom/fit/focus/close and bounded layout passed, with no page, console or HTTP errors. The en-GB GROWMAT and zh-TW CV phone screenshots were directly viewed; controls, text-only striped title bars and hard shadows remain contained. This is a focused deployment check, not a replacement for the historical multi-engine matrices.

All **31 evidence files / 536,206 bytes**, including the two failed builds and disposable corruption fixtures, are archived at `~/.local/share/samuel-homepage/review-archive/deploy-fix-20261005.tar.gz`. Every member was verified against its manifest. Archive SHA-256: `e3f5fba52015a40a93e029c7b129cc00af7dc345bd1edb5662394b9a59779964`. Restore with `tar -xzf "$HOME/.local/share/samuel-homepage/review-archive/deploy-fix-20261005.tar.gz" -C .codex/reports` after creating that ignored directory.

## Known limits

- **WebKit history quota:** duplicate and unchanged graph replacements were removed, but 102 genuine archive edits in 8.81s still reproduced the browser's native limit. Pacing is recorded separately from the application repair.
- **Unexplained timeouts:** an early WebKit dual-draft failure lost its disposed context; an independent concurrent Chromium second-native-tab timeout retained its receipt. Unchanged passing reruns do not establish either cause or a proven fix.
- **Accessibility scope:** Linux browser/axe coverage is not a physical-device or native screen-reader study. The original broad run retained **22 incomplete axe results for 52 closed-combobox references**; a later Orbital pass retained two separate incomplete results. Their referenced listboxes were checked separately.
- **PDF delivery:** the reader downloads a complete file before preview; visibility-based page painting does not make it a range-streaming reader. GROWMAT is **8,312,640 bytes (7.93 MiB)**.
- **Equation recovery scope:** the original matrix did not inject consecutive invalid-TeX transitions or a second later font-loading cycle.
- **Optional Find recovery:** dismissal restores focus after a cached optional-chunk failure, but reopening still requires the displayed **Reload Page** recovery action.
- **Storage outage:** eight-key backup restore uses best-effort rollback when storage persistently fails. Exported backup data remains necessary for durable recovery.
- **Graph scale and viewport:** selection intentionally scrolls to subject details; selected-caption checks return to the canvas first. Synthetic denser layouts may exhaust safe caption centers. A 50,032-node/175,023-edge fixture measured approximately 507ms construction and 22.9ms interpolation per frame on its test host; this is not a supported capacity. Current data has 106 nodes.
- **Missing shallow image paths:** absent two-segment `.png` URLs bypass finite-page middleware and render HTML recovery with HTTP 200. The retired generated COVERD PNG is absent from the reviewed build; its old public URL returned earlier PNG bytes through a Cloudflare cache HIT on 4 October. That cache observation does not identify the origin-container revision or establish a missing-asset 404.
- **QA harness qualifications:** baseline JSON aggregates were accidentally overwritten while extending two development capture helpers; original screenshots and stdout receipts remain, and final aggregates were captured afresh. Headless Chromium initially hid scrollbars via Playwright's default flag; visible-scrollbar supplements remove that flag. Failed server-refused, guessed-slug, generic selector and desktop 44px-overreach attempts are retained rather than attributed to application failures. The preliminary cleanup build used externally symlinked dependencies and lost its terminal exit receipt; it does not establish deployable standalone output. The final release build keeps dependencies physically inside its tracing root.
- **Evidence privacy:** private research, LinkedIn exports, bank statements and unreviewed photographs are not public artifacts. Reviewed source records and licence boundaries remain maintained.

## Repository cleanup

The initial cleanup checked actual module reachability and literal/computed consumers before deletion: **225/225 application sources and 235 public files** had owners. The subsequent fidelity/UI work changes source and artwork and adds two official university assets. Consolidating the duplicate framework icon into a configuration redirect removes one binary source. The fidelity-pass inventory had **224 reachable application sources and 237 owned public files**, with no unresolved imports or unowned runtime assets.

False positives were reviewed and retained:

- Thirty `scripts/fixtures/project-copy-audits/*.audit.json` files are consumed by directory scanning in `check-project-copy.mjs`. They register dictionaries, sources and reviewed source-language exceptions. The inventory now identifies that consumer instead of presenting 23 of them as unowned scripts.
- The legacy `/icon.png` endpoint redirects to the single reviewed `public/favicon.png` derivative. This preserves the URL without embedding another PNG copy in the server runtime. Computed icon identities require explicit registry entries.
- The duplicate pose/depth source images belong to reviewed scientific provenance and pinned asset checks; byte equality alone does not make them removable.
- `others/CVtemplateAI.tex` is a small compatibility entry point for the maintained CV source and remains referenced by the CV exhibit. Localized authoring files and public PDFs have separate authoring/rendering roles.
- Browser files named `review` or `audit` contain reusable regression checks. Their consumers and reproduction commands remain below.

The obsolete source-audit exemption and removed `docs/reviews/` exclusion were deleted from the inventory. A future unimported JSON under `src/` now remains an ownership candidate rather than being excused by its filename. The inactive media wishlist was removed; its full text is recoverable from Git at `effc55f`. The README, design guide and handoff now describe the maintained system instead of repeating superseded rollout instructions and counts.

Completed raw reports were archived **outside the checkout**: **1,418 files / 149,461,422 bytes**, including failed/pre-repair captures. Every archived member's SHA-256 was verified against the original before its working copy was removed. The local archive is `~/.local/share/samuel-homepage/review-archive/reviews-through-effc55f-20261005.tar.gz`, with a neighboring manifest; archive SHA-256 is `28b7f52bb8a7893e61c23ea72fa247fd776cb3d94334f3ac1a5ad7a1c4421c38`. This is a local evidence archive, not a public release asset or a file available in a fresh clone. Restore it when those raw receipts are needed:

```sh
mkdir -p .codex/reports
tar -xzf "$HOME/.local/share/samuel-homepage/review-archive/reviews-through-effc55f-20261005.tar.gz" -C .codex/reports
```

The completed native-icon/UI review is also archived outside the checkout: **6,133 files / 616,449,478 bytes**, including all failed builds, visual rounds and helper qualifications. Its archive is `~/.local/share/samuel-homepage/review-archive/native-icon-ui-polish-20261005.tar.gz`, with every member hash verified and a neighboring manifest; archive SHA-256 is `e4b29de9f5c928ca44c97fe17f24501c70dce1d1ee7595fd0f8d6bdaae99049a`. No raw QA directory remains tracked or pending in the checkout.

The cleanup retained application sources, scientific assets and authored documents; the separately requested fidelity/UI work then changed relevant sources and artwork. Unrelated development caches and dependencies remain preserved. New temporary reports stay under ignored `.codex/reports/`; completed evidence should be archived with hashes instead of growing tracked review directories. Archived failed frame drafts and helper failures remain distinguishable from their passing reruns.

## Reproduce

Use locked dependencies and Node 22. Ordinary release checks do not need external browser packages or change a production server:

```sh
npm ci
npm run check:release
npm run --silent audit:repository
```

If a dev server uses `.next`, `check:release` builds separately under `.next-build`. Keep browser tools outside application dependencies:

```sh
qa_tools=$(mktemp -d)
npm install --prefix "$qa_tools" --no-save playwright@1.63.0 esbuild@0.28.2 axe-core@4.13.0
"$qa_tools/node_modules/.bin/playwright" install chromium firefox webkit
export PLAYWRIGHT_CORE_PATH="$qa_tools/node_modules/playwright"
audit_preview=$(mktemp -d)
cp -a .next-build/standalone/. "$audit_preview/"
mkdir -p "$audit_preview/.next-build"
cp -a .next-build/static "$audit_preview/.next-build/static"
cp -a .next-build/react-loadable-manifest.json "$audit_preview/.next-build/"
cp -a public "$audit_preview/public"
(cd "$audit_preview" && PORT=5189 HOSTNAME=127.0.0.1 NODE_ENV=production node server.js)
```

In another shell, export the same Playwright path and `REVIEW_ORIGIN=http://127.0.0.1:5189`. Install Linux browser libraries when required. Clear coverage filters (`DEEP_GROUP`, `DEEP_LOCALES`, `DEEP_WIDTHS`, `DEEP_SLUGS`, `REVIEW_GROUP`, `LOCALE_PATTERN`, `AXE_GROUP`, `AXE_PROJECTS`, `ICON_LOCALES`, `ICON_WIDTHS`) before claiming complete matrices.

| Reusable runner | Purpose |
| --- | --- |
| `npm run check:deep:http` | Registered routes, public bytes/MIME and request challenges |
| `scripts/check-deep-browser.mjs` | Catalogue-derived sections, projects, demos, PDFs, games, apps and recovery |
| `npm run check:phone-space` | Phone working areas, compact navigation, unclipped filters, secondary plots and keyboard display jumps |
| `scripts/check-deep-recovery.mjs` | Actual mounted hooks, recovery and controls |
| `scripts/check-deep-math.mjs` | Equation focus, keyboard pan and resize |
| `scripts/check-deep-locale.mjs` | Locale bootstrap poisoning and precedence |
| `scripts/check-app-improvements.mjs` | Settings, preferences, reset and narrow layouts |
| `scripts/check-review-browser.mjs` | Historical storage/concurrency and interaction regressions |
| `scripts/check-deep-accessibility.mjs` | Maintained axe states and referenced controls |
| `scripts/check-adversarial-browser.mjs` | Chunk failures, PDF/Find retry and insecure-context fixtures; Settings fixture needs the reviewed `SETTINGS_CHUNK_PATH` |
| `scripts/check-profile-browser.mjs` | Profile, skill, graph, document, focus and browser-history navigation |
| `npm run check:resize` | Actual 320×240/640×240 desktop windows and reachable content |
| `scripts/check-pdf-reader-browser.mjs` | Real PDF worker cancellation, disposal, active faults and retry |
| `scripts/check-history-browser.mjs` | Native-history URL replacement regressions |
| `scripts/check-system7-browser.mjs` | Explicit identity paths and decoded icons across app surfaces |
| `scripts/check-finder-labels.mjs` | Four-locale Find labels, aliases, actions, search and focus |
| `scripts/check-finder-loading.mjs` | Optional Find chunk delay/failure, modal focus and axe |

Most runners use `BROWSER_ENGINE=chromium|firefox|webkit`; the resize and PDF runners instead accept `PROJECT_RESIZE_ENGINES` and `PDF_READER_ENGINES`. Review each helper's filters before recording scope. Icon reports can use `ICON_REPORT_DIR`; general crawls use `DEEP_REPORT_DIR` / `REVIEW_SCREENSHOT_DIR`. Stop only the preview you started, then remove its owned temporary copy after preserving the receipts.

## 2026-10-11 — expanded visual overviews and independent review

All 42 stable project IDs now have distinctive four-step visual explanations in all four locales. Eighteen original screenshots/figures were added for 13 further projects (0.53 MiB combined). The shared lazy overview preserves native image proportions, offers original-pixel inspection for every image and replaces the separate VideoMate animation. Explicit Play/Pause, manual stages and reset work with keyboard navigation; playback suspends for inactive, hidden, offscreen or motion-reduced views. The original-image sources and publication limits are recorded in `VISUAL_SHOWCASE_SOURCES.md`.

Three agents reviewed work authored by other agents: 45 science concept journeys, 81 product concept journeys and 39 gallery journeys at desktop 1466×858, phone 390×844 and narrow phone 320×740. All final clarity and appearance scores meet 9.3 separately. These are qualitative adversarial agent judgments, not a human user-study measurement. Every concept journey operated all four stages; gallery review selected and inspected all 18 original images. English UK received the full browser matrix; additional locale spots and the four-locale render/copy gates do not imply a complete four-locale manual browser matrix. Individual scores, actions, failures and limits are in `VISUAL_CONCEPT_SCIENCE_REVIEW.md`, `VISUAL_CONCEPT_PRODUCTS_REVIEW.md` and `VISUAL_SHOWCASE_CROSS_REVIEW.md`.

Rejected rounds prompted concrete repairs: missing inspection on smaller figures; 32px common controls; oversized Sketch Pad framing; Note Pad's decorative rail; colliding narrow COVERD, insurance and CV states; and unnamed causal percentages. All affected compiled journeys were repeated. Failed development lazy styles and invalid old-origin/phone-guide attempts remain in the review record. Dense source lettering still needs original-pixel inspection on a phone; the fitted frame preserves the original rather than inventing new lettering or measured results.

Validation passed: whole-tree lint and TypeScript; all prebuild gates, including 672 scene/locale states and 168 initial overview/locale states; numeric/source regressions; deployment and 72 request-security regressions; dependency audit (zero vulnerabilities, 299 signatures, 53 attestations); isolated production compilation and output scan; final 2,448 CSS references. The frozen export was checked against 625 compiled input hashes; only three Next-generated TypeScript include globs differed from source. Inventory resolves all 256 managed sources with no unreachable owner or unresolved import. The final compiled HTTP crawl covered 290 route groups, 288 asset groups and 134 challenge groups with zero failures.

The output remains within the existing byte limits: 126 browser files / 5.68 MiB total, including 257.1 KiB separately bounded math; 259.5 KiB initial JavaScript gzip, unchanged; 2,056 traced runtime files / 5.37 MiB application runtime. The file-count allowance grew by exactly the shared lazy script/style pair; byte limits did not grow. Code checkpoints `8e3c297` and `7dc2b47` were pushed to main. The live port-3000 development server is retained; temporary compiled review servers 3210–3213 and the isolated export were removed after verified archival. Concurrent public-link and Secret-app changes were preserved outside these commits.

The 319 QA files, including rejected rounds, invalidated attempts, source extraction manifests and compiled checks, were archived outside the checkout at `/Users/samuel/.local/share/samuel-homepage/review-archive/visual-showcases-20261011.tar.gz`. Every archive member was read back and checked against its SHA-256 and the original file before temporary cleanup. Archive SHA-256: `cb863a90acb01f5cfdd1d3e5eda06dd5333acc4baad32b81f89638c774591576`. The adjacent `visual-showcases-20261011.manifest.json` lists every member and hash.

The second full local CI attempt (`38363077876`, `d383c1a`) retained 966 journeys and failed 15: eight obsolete COVERD pipeline fixtures and seven owned-loopback `ERR_NETWORK_CHANGED` interruptions. The fixture now exercises the current six-dimension review, keyboard stages, follow-up, exact JSON download and reset. A pure network-change failure can receive one fresh-context retry; the complete failed attempt remains in the report and every final journey must pass. Application assertions, HTTP errors and page errors are ineligible. The healthy earlier production revision remains active while these full gates are pending.

The third local run (`38365955745`, `a09a556`) passed 965 of 966 journeys; all 96 system-app fixtures passed. One layout assertion failed after four requested stylesheets were interrupted by host `ERR_NETWORK_CHANGED` events. Its failed archive remains retained. Linux CI now runs the preview and every HTTP/browser family together in a process-owned network namespace with loopback only, no external route, and the original runner UID restored before testing. Build/audit remain outside for dependency access. Transport retries were removed; every journey and resource/layout assertion remains mandatory. The namespace is temporary and changes no host interfaces, applications or routing.

The fourth local run (`38368317670`, `55f8f83`) passed all 966 deep-browser journeys without retries, plus HTTP, recovery and resize. Its final phone family exposed a stale Study RL fixture that searched for curriculum filters while the current default workspace was the live agent lab. The fixture now uses the real keyboard workspace control before inspecting every filter. A complete 132-profile Chromium phone rehearsal (29 demos and four pages, two locales, two portrait sizes) passed in an owned loopback namespace with zero page/resource errors. The failed full-run archive remains retained; the subsequent exact-main workflow still must pass all families before deployment.

## Additive domain aliases — 29 October 2026

The production Host guard and development-origin allowlist accept exactly
`samuelzhang.dev` and `www.samuelzhang.dev` alongside `me.samuelzhang.co.uk`.
Locale redirects retain the validated alias and force HTTPS; both aliases receive
the public transport headers. Arbitrary subdomains, suffix lookalikes and spoofed
forwarded hosts remain rejected. SEO metadata retains the existing canonical
URL during this additive migration. No broad CORS grant is required for the
portfolio's same-origin resources.

Local validation: 80 request-security regressions, profile, graph, locale checks
and TypeScript pass. Application revision `34af4c559fe6793adf1b039790bd4c871259eb1a`
is deployed by successful protected workflow
[40861718596](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/40861718596).
Both public aliases return 200 with valid TLS. Nine HTTP checks cover both aliases
and the old domain, including HTTP-to-HTTPS and locale redirects with preserved
paths and queries. Ten public browser journeys cover both aliases, all four
locales, desktop and mobile; there are no page errors or failed first-party
responses. Desktop and mobile screenshots were visually reviewed and archived
outside the checkout with matching SHA-256 hashes.

Both configured proxy paths were checked separately with hostname-correct TLS.
Cloudflare Full (strict) and Always Use HTTPS are now enabled and confirmed by
API readback after the owner updated token permissions. Both public hostnames
still return HTTP 200 with valid TLS. The earlier 403 restriction is resolved.
DNSSEC remains pending with no parent DS observed; Cloudflare Registrar DS
publication is asynchronous. Other service origins, OAuth callbacks and CORS
policies remain outside this initial alias deployment.
