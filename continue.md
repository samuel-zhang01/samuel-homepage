# Continue here

## System 7 and UltraConvert release — 29 December 2026

The [live desktop](https://samuelzhang.dev) runs application revision
`cce0e74`. The [protected release](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/52620722552)
passed at 22:00 UTC. [Public verification](docs/VERIFICATION.md#system-7-and-ultraconvert-release--29-december-2026)
covered the desktop, UltraConvert launches, all four CV downloads, canonical
metadata and the existing portfolio hostnames.

## Project shortcuts on the desktop — 29 December 2026

UltraConvert is the first catalogue shortcut after the 13 built-in apps.
Set `desktopShortcut: true` on another project in `src/data/projects.ts`
to add it in catalogue order. A website opens directly in a new tab.
Without a website, the link uses the localised article route. Reuse each
project’s canonical icon and a short, translated caption. The launcher grid
adjusts its column count as the collection grows. The release includes 14 desktop items.
See the [shortcut checks](docs/VERIFICATION.md#project-shortcuts-on-the-desktop--29-december-2026).

## UltraConvert and the portfolio domain — 29 December 2026

[UltraConvert](https://ultraconvert.samuelzhang.dev/) now opens from the
primary website button. Its former `view=demo` URLs redirect there directly.
Keep the overview, Mac download, repository and existing project slug.
The old studio is a build-time search source only. The catalogue now has
five website launches and 23 embedded demos.

Use [samuelzhang.dev](https://samuelzhang.dev) for public links and canonical
metadata. The legacy host remains valid for incoming requests. All four
CV sources, PDFs, cache versions and integrity checks were updated together.
The changes passed [local verification](docs/VERIFICATION.md#ultraconvert-and-the-portfolio-domain--29-december-2026)
before release.

## System 7 desktop and projects — 29 December 2026

The release has an adaptive grid for the 14
desktop icons, captions directly on the wallpaper and an empty-desktop help
balloon. Keep the existing 48px and 32px subject artwork, 14px stripe band,
navy selection and hard shadows. Use the Desk Accessories heading and its
three balanced rows as the directory reference. Skills uses aligned disclosure
rows. Documents has larger file icons and a wrapped title. COVERD shows all
six review topics before playback. Live website buttons keep their
52px black face. Internal launch buttons use the outlined white face.

See the [design benchmark](docs/SYSTEM7_DESIGN_BENCHMARK.md#desktop-and-menu-details)
and [verification record](docs/VERIFICATION.md#system-7-desktop-and-projects--29-december-2026).
Run `npm run check:design` against a compiled preview with the external
Playwright installation. Keep the history tests for the delayed WebKit title
refresh, keyboard focus after Forward to a cited file, and the first focus
move inside a new demo. Review the empty desktop and the full window at
320px, 721px and laptop sizes. Keep the launcher names directly on the
wallpaper as requested after the first preview.

## RegionSpoof UK — 29 December 2026

The [project](https://samuelzhang.dev/en-gb/projects?project=regionspoof-uk)
and [interactive comparison](https://samuelzhang.dev/en-gb/projects?project=regionspoof-uk&view=demo)
went live in application revision `0973a3f`. The
[protected workflow](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/52450276372)
passed at 04:52 UTC. All four locales and the reviewed icon passed the
27 public HTTPS checks across the three domains. The strict browser
suite passed all 32 visits on the two `.dev` domains. On the UK site the
review network refused an external Cloudflare analytics script on all
16 visits. Site requests and interactions passed the follow-up check.

The Systems shelf includes `regionspoof-uk`, the 42nd project and 24th
embedded demo. The article explains why Samuel spoofed his Mac’s reported
sales region to enable Apple Intelligence. Keep the two recorded M4 Pro
results in `src/data/regionSpoof.ts` separate from the visitor’s rule.
The original and UK observations share a macOS build. The earlier US test
changed another property as well. The [source record](docs/PROJECT_SOURCE_RECORD.md#regionspoof-uk--29-december-2026)
and [verification notes](docs/VERIFICATION.md#regionspoof-uk--29-december-2026)
cover the evidence, security trade-off, graph and three-engine browser review.

## Desktop performance and project delivery — 26 December 2026

The protected release of `fa86fcd` went live on
`me.samuelzhang.co.uk`, [samuelzhang.dev](https://samuelzhang.dev)
and `www.samuelzhang.dev`. The production check at 05:24 UTC on
26 December 2026 matched the running image to the release. The rollback
image was `0836f15`. The application has no mounted data volumes.
Desk saves its data in the visitor’s browser.

On desktop, the median download reduction across 41 project articles
was 85.2%. Across 23 embedded demos it was 86.5%.
The corresponding phone figures were 2.8% and 16.3%.
When someone opens a demo directly and closes it, the article now loads
on first use. At 10 Mbps it took 689 ms to appear, up from 56 ms.
Keep the figure code with the article so desktop icons do not delay it.
Preserve the original System 7 window chrome.

The typed demo registry then contained 23 embedded views. Four websites
still contribute text to the search indexes through
`scripts/prepare-project-search.mjs`. Their former browser entries and
an unreachable booking control are gone. That build used 123 of
130 permitted files and 253.5 of 260 KiB of initial compressed JavaScript.
The inventory distinguishes application imports from checks and indexing.
Run `npm run audit:repository` before removing a source that appears unused.

Chromium, Firefox and WebKit passed 942 journeys each. The public sweep
passed 75 HTTP checks, 45 browser assertions and 72 destination and search
checks. A tab kept open through an update can need a reload for a
script from the old release. In WebKit, leaving while a PDF is loading
can report a cancelled download. The next page opened in all 12 checks.
[Measurements, visual comparisons and recovery records](docs/VERIFICATION.md#desktop-performance-and-project-delivery--26-december-2026)

The 14 December project article layout was deployed on `me.samuelzhang.co.uk`,
`samuelzhang.dev` and `www.samuelzhang.dev` as application revision
`2fbee7b`. The protected workflow and VPS checks passed at 19:22 UTC
on 14 December. The public sweep passed 36 HTTP checks and 42 browser
journeys, including captioned inline figures, keyboard image inspection and
the visible project methods.
[Article layout production verification](docs/VERIFICATION.md#project-article-layout-production-release--14-december-2026)

The project article layout review on `review/portfolio-copy-20261213`
shows the project story as readable sections. Figures have captions and
text links, and the concept steps appear alongside their interactive
diagram. The System 7 toolbar retains the main launch action.
[Article layout verification](docs/VERIFICATION.md#project-article-and-figure-layout--14-december-2026)

The 14 December project story and questionnaire updates were deployed on
`me.samuelzhang.co.uk`, `samuelzhang.dev` and `www.samuelzhang.dev`
as application revision `9f31c49`. The protected workflow completed
at 17:15 UTC, and the VPS accepted the same revision. All 54 HTTP checks
and 30 public browser journeys passed, including the chapter links,
retired redirects and original-size figures. The four CVs and four new
gallery images matched their reviewed hashes on all three hostnames.
[Production verification](docs/VERIFICATION.md#project-stories-production-release--14-december-2026)

The 44-response questionnaire cross-check added a follow-up on
`review/portfolio-copy-20261213`. Browser View, GROWMAT, Am I Broke? and
Sequential Decisions have clearer openings. Both CFD views identify the
original MeshGraphNet notebook that saved the 0.0165 evaluation result.
The full build and 48 scoped compiled browser checks passed.
[Questionnaire cross-check](docs/VERIFICATION.md#questionnaire-cross-check--14-december-2026)

The 14 December story review is on `review/portfolio-copy-20261213`.
Project pages open in Samuel’s voice, with four reviewed locale editions.
Files shows 34 main projects and seven chapters with their original demo
addresses. The old Venture Planning and Accelerator Environment Planner
addresses redirect. The project windows retain their System 7 controls and
fit original screenshots and plots within the window. Am I Broke? and
Parliamo have fresh captures. COVERD’s October 2026 closure is reflected
throughout the site and CVs. The prebuild, standalone output and 816-route
compiled browser sweep passed. The chapter and gallery checks also passed.
[Story review and source checks](docs/VERIFICATION.md#project-stories-and-chapters--14-december-2026)

The expanded 13 December project audit is on `review/portfolio-copy-20261213`.
It follows all 43 projects from their overview and graph to the actual demo
or linked project. Samuel confirmed that YASA is standalone, that SCDF
Personnel used the COVID tool for staff exposure and isolation planning,
and that he led the Safe Learning to Defer architecture. The research copy
describes end-to-end work and specific experimental choices. The branch is
ready for review. The public release record remains below.
[Expanded audit scope](docs/VERIFICATION.md#expanded-project-audit--13-december-2026)

The figure follow-up on `review/portfolio-copy-20261213` fits saved frames to
the current window and offers full-size inspection. The CFD, MRI and
microscopy layouts were checked on phones and in resized desktop windows.
COVERD is identified as a pilot and the molecular-recognition project records
Samuel’s data contribution and co-authorship.
[Figure and copy verification](docs/VERIFICATION.md#project-figure-sizing-and-owner-confirmations--13-december-2026)

The 13 December copy review is on the local branch
`review/portfolio-copy-20261213`, based on `256f3ac`. It covers all 43 projects,
the public demos and profile graph in four locales. GROWMAT’s adoption is
confirmed. The Imperial MSc classification is omitted from the education
entry and downloadable CVs. The complete prebuild and compiled browser
checks passed. The public domains are on the 12 December release.
[Review scope and verification](docs/VERIFICATION.md#project-copy-and-translations--13-december-2026)

The 12 December navy-controls design shipped at 14:00 UTC as `ad88523` on
`me.samuelzhang.co.uk`, `samuelzhang.dev` and `www.samuelzhang.dev`. It keeps
the navy selection, raised Skills controls, original cabinet and instrument
colours. The permanent 3px navy edge on About’s Projects drawer is gone. About,
Skills, Documents, Contact and project windows share button spacing and wrapping.
[Production checks](docs/VERIFICATION.md#navy-controls-production-release--12-december-2026)
· [Design and visual comparisons](docs/VERIFICATION.md#navy-controls-and-button-layouts--12-december-2026)

The first, grayer proposal and its 21-page visual audit are preserved at
`54bdb4a` on `design/system7-harmonisation`. The original homepage is tagged
`system7-before-harmonisation-20261212` at `683589f` and was restored from a
standalone Git bundle. The recovery tag is also on GitHub.
[First design review](docs/VERIFICATION.md#system-7-accent-bar-review--12-december-2026)

Minefield shipped on 4 December at production revision `8e24047`. The VPS
passed seven canary and seven release checks. On all three public hostnames,
the centre click opens 33 squares and the 320px corner tap opens 32. The
release audit passed after patching Next.js, minimatch and cross-spawn.
[Release evidence](docs/VERIFICATION.md#minefield-production-release--4-december-2026)

Minefield opening (27 November) now guarantees a blank first reveal and opens
the connected safe area with its numbered edge. The live baseline already
protected the first square, but 44 of 64 starts on the default seed opened
a lone number. Build and static gates passed, along with 12 Chromium/WebKit
arcade profiles in four locales and four additional mobile UI profiles before
release. [Verification and evidence](docs/VERIFICATION.md#minefield-opening-reveal--27-november-2026)

Both public domains rechecked (13 November): `samuelzhang.dev` and
`me.samuelzhang.co.uk` independently pass the same 24 functional phone/game/window
profiles, plus startup/PDF/desktop origin journeys (50 total). TLS, same-host HTTP
upgrades, security headers, all 43 canonical icons, site icons and generated
manifest pass on both. The 12 initial JS/CSS assets have identical hashes across
hosts. No app/hosting repair was needed. See
[the symmetric domain receipt](docs/VERIFICATION.md#symmetric-public-domain-verification--13-november-2026).

Mobile UX release (13 November): application `fc517a8` is live through successful
protected workflow `43353293491`. CI and deployment pass; the host confirms the
exact healthy revision and all 14 canary/release gates. Public checks pass 27
journeys across four locales, phone Chromium/WebKit and all three HTTPS hostnames;
49 served icon hashes match. Fresh release checks and nine VPS helper regressions
pass. A new lint-toolchain advisory is fixed with scoped minimatch 11.0.1 and 18
consumer-matching regressions; dependency audit/signatures pass. See
[the release receipt](docs/VERIFICATION.md#mobile-ux-release--13-november-2026)
for archive details and qualifications. Earlier no-deployment statements below
describe the implementation/audit checkpoints, not the current release status.

Mobile UX/performance implementation (13 November): the automatic goal is
implemented and verified in the working tree; no commit/deployment was made.
See [the implementation receipt](docs/VERIFICATION.md#mobile-ux-and-performance-implementation--13-november-2026).
The startup remains and prepares useful images; covered/offscreen icon requests
defer, and native PNG reencoding saves 13.4% with identical pixels. Observed phone
About/Projects resource transfers fall about 90%/74%. Dock/current-state/focus and
Menu reachability are repaired; filters, mobile inputs, game layouts and button
semantics are improved. Puzzle focus, Minefield first reveal, Brick mouse holds
and game-switch sessions are fixed. Hidden Focus/SideQuest work is controlled,
and Knowledge Graph code loads when visited. Final build/lint/types/static gates,
982 Chromium journeys, 32 Chromium/WebKit phone UI journeys, 16 navigation profiles,
12 detailed game profiles, 28 resize journeys and HTTP groups pass. The icon audit
covers 752 identity states and 7,404 visible decodes. New maintained game/mobile
regressions are wired into prebuild/browser CI. Exact scopes, failed receipts,
pixel provenance and physical-phone/field-performance limits are preserved in
verification. The earlier advice-only audit below is historical baseline context.

Mobile UX/loading/games audit (13 November): three parallel reviews and a fresh
compiled build establish a prioritized improvement plan in
[verification](docs/VERIFICATION.md#mobile-ux-loading-and-games-audit--13-november-2026).
Application source is unchanged; this is an advice pass. Keep the owner's
anticipation startup and use it for selective first-screen preloading. Highest
value follow-up: defer covered phone launcher images (observed About resource
transfer about 7.9 MiB), apply pixel-checked native PNG recompression (measured
13.4% family saving), reveal/announce the active phone dock item, reduce stacked
mobile filters/game headers and keep game controls onscreen. Repair confirmed
Puzzle focus loss, Minefield's deterministic first-cell trap, Brick Breaker's
internal-focus mouse-hold cancellation and game-switch progress loss. Then unify
button/input/motion primitives and optional-code/hidden-work behavior. Fresh
prebuild/build/type/output checks, 982 maintained Chromium journeys, 28 WebKit
phone game journeys, 25 rendered profiles and 16 phone working-area journeys pass;
deeper diagnostics retain the known bugs and source-derived scoring qualifications.
Peak Dock's three difficulties pass six Chromium/WebKit scoring/reset/new-sample
journeys. No numerical 9.9/10 usability claim, physical-phone qualification or
deployment is made. Evidence/archive details are recorded in verification.

Domain aliases (29 October): add `samuelzhang.dev` and `www.samuelzhang.dev`
to the production Host guard and development-origin list. Locale redirects keep
the alias and HTTPS. Canonical metadata stays on the old domain for this additive
phase. Local request-security, profile, graph, locale and TypeScript checks pass.
See [the verification scope](docs/VERIFICATION.md#additive-domain-aliases--29-october-2026);
release workflow `40861718596` succeeded for `34af4c5`. Both aliases are live;
ten public browser journeys and nine HTTP checks pass. Cloudflare Full (strict)
and Always Use HTTPS are now enabled after the owner updated token permissions;
both public hostnames still return 200. DNSSEC publication remains pending.
Other service migrations have not been applied.

Browser View purpose correction (26 October): remove the interactive demo and
animated form example at the owner's request. The extension provides a browser
GUI on headless Linux/code-server for agent inspection/control and human visual
interaction. The project now uses actual screenshots, a four-locale case study
and real installation/source links. Old demo URLs fall back to the overview.
See [the current removal receipt](docs/VERIFICATION.md#browser-view-demo-removal-and-purpose-correction--26-october-2026)
for verification and release status. Local release gates, eight maintained
overview journeys and 16 compiled normal/old-demo URL profiles pass. Earlier demo
receipts below are superseded. Application revision
`c87affd251f292bd73765727f41682674fc4e1ce` is deployed by successful workflow
`40330947375`; full CI passes 982 journeys. Public checks pass eight maintained
overviews and 16 normal/old-demo URL profiles. The 50-file evidence archive is
hash-verified and task previews/review files are cleaned up.

Browser View demo revision (26 October): the owner found the previous demo
confusing. A guided agent → visitor → agent handoff now uses one sample form,
current-value readback, closing/reopening with retained details and an optional
second viewer. The duplicate forms and packet-queue experiment are removed.
All four locales, the overview concept and the maintained regression fixture
follow the revised flow. Local release gates, the final isolated build, 16
maintained journeys and 18 compiled layout profiles pass. Screenshot review also
found and repaired an off-screen readback after focus. See [the current receipt](docs/VERIFICATION.md#browser-view-guided-demo-revision--26-october-2026)
for verification and publication status. The earlier integration receipt below
remains historical evidence; its mechanical checks did not establish clarity.
Application revision `380e07ba1d90f38baf5ea13189f6501c2e9151f9` is live through
successful protected workflow `40321782754`. Full CI passes 990 browser journeys;
public checks pass all 16 maintained journeys and 18 layout profiles. Both served
demo files match the tested build. The verification record links the hash-verified
365-file evidence archive; task previews and temporary reviews are cleaned up.

Browser View integration (26 October): the new `browser-view` entry has original
editor screenshots, four-locale session/transport experiments, independent-work
graph connections and real VSIX/setup links. The source is the public v0.3.0
revision recorded in `docs/PROJECT_SOURCE_RECORD.md`. Local release gates, clean
locked installation, 16 maintained browser journeys and 22 affected profiles
pass; source links render anonymously. Next.js 15.5.28 clears the newly reported
package advisories while preserving the existing lint override checks.
See [verification](docs/VERIFICATION.md#browser-view-portfolio-integration--26-october-2026)
for exact scope, retained failed helpers and remaining limits. Protected
publication passed in workflow `40314625281` for application revision
`ce78c3426b093cd58f244e145044f45b14dd6d6c`: 990 full-site browser journeys and all
HTTP families pass. The public Browser View page passes all 22 affected profiles;
three screenshot and two demo-file hashes match. All 230 task receipts are in
the verified external archive recorded there. Owned previews are stopped and the
user's shared browser remains running.


The [CV Studio refresh](docs/VERIFICATION.md#cv-studio-public-workspace--21-october-2026) deploys the real application at https://cv-studio.samuelzhang.co.uk as revision `c37c3a2`, with isolated public visitor workspaces, neutral templates and visitor-owned optional AI credentials. The existing portfolio entry keeps its stable IDs and now has the sole live-site launch, original synthetic screenshots and four-locale copy. Application security, real PDFs, renewal and stack-map checks pass; compiled portfolio review passes eight project/launch/gallery journeys plus four graph/export/history journeys. Portfolio content revision `efb7ab5` is live through successful protected workflow [39626832029](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39626832029). All 12 affected public project/real-launch/gallery/graph journeys pass across the four locales. The final compiler boundary, explicit privacy disclosure, exact source/site revisions and verification limits are recorded in the linked section.

The [STUDY-RL portal refresh](docs/VERIFICATION.md#study-rl-teaching-portal--20-october-2026) is live as application revision `c64ea8b`, released by successful protected workflow [39420091646](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39420091646). It follows the sole-live-website policy, links the complete 26-week course and public Jupyter materials, updates the syllabus and adds independently sourced teaching/causal graph relationships. The homepage source record pins reviewed course revision `382be34` and the separately published mobile-layout follow-up `878d1fa`, each with its own static artifact. All 24 affected public project/launch/PDF journeys pass across four locales at desktop and 320px, with eight additional real course launches and four graph/source/history/share/export journeys. The live release is healthy and the served syllabus matches its source hash. The portal's discovered 320px introduction clipping is repaired and independently rechecked in production. All 148 evidence files, including failure receipts, are hash-verified outside the checkout. This integration preserves concurrent homepage work through `5762f50`; the final documentation-only receipt changes no application or build inputs.

The [live-website launch update](docs/VERIFICATION.md#live-websites-as-the-sole-demo-destination--20-october-2026) is deployed as `5762f50` by successful protected workflow [39419253862](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39419253862) and preserved through the later deployed `f0023bd`. Every project with a website has one large black live-site button; old demo links open that overview. YASA uses its public booking page, while COVERD keeps its existing destination at the owner’s request. All 88 scoped public journeys and 24 phone profiles pass after targeted transport rechecks; seven recovered stylesheets match compiled bytes. Desktop and narrow screenshots were inspected. The initial stale native-app fixtures and public network interruptions remain recorded with their passing rechecks. All 159 evidence files are hash-verified outside the checkout. The isolated worktree incorporated concurrent STUDY-RL changes before this documentation-only closeout; unrelated working files and browser sessions are preserved.

The [20 October Parliamo academy refresh](docs/VERIFICATION.md#parliamo-academy-refresh--20-october-2026) is live as `61a2996`, deployed by successful protected workflow [39414136282](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39414136282). It adds source-backed programme/time recipes, assisted and independent grammar practice, four-locale copy and three original live screenshots to the existing project. Independent source parity, maintained checks and compiled browser journeys pass. Public checks cover 32 scoped journeys; one temporary stylesheet 502 is retained with a successful targeted workbook recheck and an exact recovered-asset comparison. Eight public gallery profiles, two real 320×240 windows, graph/workbook/history/export and all three served media hashes pass. Stable project, graph and workbook IDs remain unchanged. The source academy is a deployed working snapshot over `5fd6fdf`, pinned by hashes in the integration record; this task does not publish the source checkout. All 102 evidence files are hash-verified outside the checkout, and owned temporary reviews are removed. The final documentation commit changes no application or build inputs.

The [18 October Parliamo daily-learning refresh](docs/VERIFICATION.md#parliamo-daily-learning-portal--18-october-2026) is live on the VPS as `4645673`, deployed by successful protected workflow [39137925641](https://github.com/samuel-zhang01/samuel-homepage/actions/runs/39137925641). It links to the 36-mission English–Italian portal and replaces the legacy demo with daily budgets, first-attempt recall, personal output and delayed review. The initial missing-crawler-fixture failure was fixed with a complete keyboard learning journey; all maintained CI checks pass. Eight local and eight public locale/width profiles, graph/PDF/real-window journeys and exact public media hashes pass. SSH confirms the healthy active revision and 14 release probes. The learning portal remains live at italian.samuelzhang.co.uk. All 97 local/public evidence files and failed receipts are hash-verified outside the checkout; task-owned previews/review files are removed. The final documentation commit changes no build inputs.

The [Parliamo public source and visual refresh](docs/VERIFICATION.md#parliamo-public-source-refresh--17-october-2026) publishes the cleaned app and daily notebook at `61625e2`, with passing portal CI and all six views checked at four widths. The homepage adds two actual interface screenshots to its existing System 7 gallery, reviewed captions in all four locales, and public source/setup/workbook copy. Prebuild, lint, optimized build/output and eight desktop/320px Chromium profiles pass, including gallery keyboard/inspection, public source, rendered workbook and demo launch. Local evidence and retained initial failures are hash-verified outside the checkout. Gallery revision `53fcd25` is deployed through successful workflow 39029327101; all maintained CI checks and production deployment pass. Eight public HTTPS desktop/320px locale profiles also pass, and both served screenshot hashes match their reviewed files. Final evidence is hash-verified outside the checkout; owned temporary previews are removed and the shared browser is on production. The subsequent documentation commit changes no application or build inputs.

Production revision `7fee4ee` is [deployed on 17 October](docs/VERIFICATION.md#am-i-broke-public-repository--17-october-2026). The existing finance project now links to the newly public Am I Broke? repository, declares open-source status and explains its AGPL-3.0 licence and setup guides. The published name matches across the portfolio. All maintained CI checks pass, including 966 Chromium journeys, HTTP, recovery, resize and phone matrices. Seven canary and seven release gates confirm the exact healthy VPS revision; eight local and eight public desktop/320px locale profiles verify the repository, keyboard navigation and working demo. Passing and failed evidence, including a plain urllib 403 followed by successful browser HTTPS checks, is hash-verified outside the checkout. The temporary local preview is removed and the shared browser remains on production. The later verification-documentation publication changes no application/build inputs.

The [13 October local CI routing](docs/VERIFICATION.md#local-ci-check-routing--13-october-2026) runs every maintained npm check family on the dedicated portfolio runner for trusted main pushes/manual dispatch, before the protected VPS deployment. Public pull requests retain hosted checks without deployment secrets. CI uses a disposable loopback preview and Chromium's maintained default matrices; it does not imply a fresh three-engine or manual visual review. Passing and failed evidence is hash-verified outside the checkout. The first complete browser crawl exposed stale fixtures on 80 journeys; the fixtures are aligned with current product features, activity surfaces and related-app controls without narrowing coverage or changing application behavior. The failed archive remains preserved. See the exact-main publication receipt for the completed run status.


The [13 October VPS migration](docs/VERIFICATION.md#vps-migration-candidate-13-october-2026) preserves the current portfolio features and optimizer fix at `429fb63`. Its AMD64 build on the dedicated runner, nine activation-helper regressions, thirteen workflow/configuration checks and seven HTTP gates on both canary and release pass. Public routing now uses the VPS through the internal bridge, with no published app port and a renewing trusted certificate; the original home service is preserved pending the coordinator's final retirement check. Actual restricted-key transfer also passed after all 42 receiver archive gates, including the real OCI build. The main-only deployment workflow and fixed host activation/rollback contract are described in [VPS deployment](docs/VPS_DEPLOYMENT.md); its first scheduled run is tracked in the owner's audit workspace after publication. The retained initial loopback-publication failure did not replace a live application.

The [12 October security assessment](docs/VERIFICATION.md#security-assessment-and-optimizer-hardening-12-october-2026) adds `search: ""` to every approved optimizer source after two harmless production probes confirmed acceptance of arbitrary query variants. All seven original sources still optimize successfully; fourteen variants fail with 400 in the corrected standalone preview. Security, artifact, deployment, lint, prebuild, optimized build and the complete local HTTP crawl pass. The report lives in the owner's `gitbubsecurity` audit workspace. Publication status is recorded in that audit workspace. The coordinator deployed only the seven configuration restrictions to the existing LAN revision `6fe5f25`; final live root/original-image/query-variant checks return 200/200/400. Unrelated local portfolio changes are outside that deployment. Public saturation was not tested. Verification receipts are hash-archived as recorded in the linked section.

Production revision `cc3c03c` is pushed and [deployed on 11 October](docs/VERIFICATION.md#docker-document-packaging-repair--11-october-2026). The Docker allowlist now includes the reviewed innovation four-model PDF; the context regression requires it. Live checks also found and repaired a PDF width/render cycle caused by native scrollbar appearance. The retained browser regression uses visible scrollbars, fails on the old image and passes on the compiled candidate and final deployment. Full Docker build, prebuild/lint/type/output gates, all 27 deployment scenarios, container health/routes/security and public HTTPS checks pass. Eight public library and eight container-origin project-PDF profiles cover all four locales at desktop/320px, including served hashes, keyboard navigation and completed library rendering. Failed receipts, analytics and hidden-scrollbar qualifications are preserved in the hash-verified archive recorded there. The temporary candidate was removed; unrelated previews remain available. This deployment includes the current Secret, readability, launch and product refinements; earlier "no deployment" statements below describe their original review checkpoints. The later documentation publication changes no application/build inputs.

The [readability/navigation refinement](docs/VERIFICATION.md#readability-and-navigation-refinement--11-october-2026) resolves [17 confusing points](docs/READABILITY_NAVIGATION_REVIEW.md) after three parallel reviews, independent peer checks and real Edge desktop/320px experiments. Plain profile/contact copy, graph/history cleanup, archive return, Finder labels and course/spectrum/Italian explanations now match their behavior in all four locales. Lint, prebuild and optimized compilation pass. Its original 128-versus-126 output failure and concurrent-source boundaries remain in that receipt; the later [Secret laboratory combined check](docs/VERIFICATION.md#secret-applied-nonsense-laboratory--11-october-2026) registers the two deferred Secret files and passes the output gate with byte limits unchanged. Publication review confirms all pending application/check files match those combined and Secret source receipts; only the temporary Next type-directory include was removed afterward. Hash-verified evidence preserves failures. The owned temporary preview is removed; port 3000 and unrelated previews are preserved. No deployment was made.

The [project-launch follow-up](docs/VERIFICATION.md#prominent-project-launches--11-october-2026) moves runnable demos/apps and public websites to the first toolbar with a black, double-framed 52px primary button and a full-width phone row. All 42 overview layouts and representative four-locale layouts pass; an independent keyboard/destination review scores 9.3 desktop and 9.4 phone. The frozen owned-source optimized build passes. The combined checkout still exceeds its unchanged browser-file count limit; concurrent Secret/Italian work is preserved and the exact scope is recorded. Completed receipts and clean screenshot proof are hash-verified outside the checkout. Port 3000 remains available; temporary review previews are removed.

The [Secret applied-nonsense laboratory follow-up](docs/VERIFICATION.md#secret-applied-nonsense-laboratory--11-october-2026) now has 30 continuously morphing mathematical worlds and 128 nerdier English/Mandarin oracle answers. Independent agents audited all humour, all 308 Mandarin strings and Chromium/WebKit phone layouts. Eight screen sizes, portrait/landscape ceremonies, 44px controls and 1,536 rendered answers pass. Native Metal samples all 30 transitions at about 30 fps. The current combined optimized build/output gate passes with the two deferred Secret files registered and byte limits unchanged. Completed evidence is hash-verified outside the checkout; the software-renderer screenshot qualification and exact scope are recorded. The final combined preview remains on port 5188 (Special → About This Secret…; phone: Desk Arcade → SamWord → SAMUEL). Concurrent changes and the shared port-3000 session are preserved.

The [project wording/public-link follow-up](docs/VERIFICATION.md#project-wording-and-public-links--11-october-2026) replaces audit-style project labels, distinguishes original-source visibility from browser demo access, removes the private microrobot-report link and links 20 entries to 10 verified public repositories. STUDY-RL is now public under MIT at the user’s request. All 14 unique catalogue destinations work anonymously; no guessed GitHub Pages links were added. Verification is isolated from the concurrent product/showcase work; see the linked receipt for the exact build/browser scope.

The [interactive product and ML/AI follow-up](docs/VERIFICATION.md#interactive-products-and-mlai--11-october-2026) is complete: Ultra Convert rule/watch/Finder/image tasks, VideoMate repair/migration phases, YASA booking lifecycle, 15 enriched research/decision demos and an editable COVERD review. Independent desktop/390px/320px journeys score 9.1–9.4. The owned frozen build, numerical/locale checks, compiled learning replay, guide-resize regression and 290-route-group HTTP crawl pass. Completed QA is hash-verified outside the checkout; failed rounds and native-capture limits remain recorded. Implementation checkpoints and final repairs are committed and pushed; the live development preview remains on port 3000. Unrelated public-link/Secret working changes remain outside this build scope.

The [11 October project explanation pass](docs/PROJECT_REFINEMENT.md) is complete: 42 project records, 29 routed demos, six library documents and a Selected work opening. Shared introductions explain what I built, why and one useful demo action; methods follow in optional detail. Original IX/course reports and saved science results inform the explanations. Ultra Convert and VideoMate have separate practical previews and accurate installation/source links. Generic stages, duplicate promotion and AI-writing provenance are removed; first-person copy covers all four locales.

All 29 reviewed desktop/phone journeys reach at least 9/10 in the scoped adversarial agent reviews. The final release gate, 290-route-group HTTP crawl and ownership inventory pass. Focused compiled four-locale checks confirm product links, native artwork, original-PDF rendering and the Ultra Convert batch outcome at 320px. [The current verification record](docs/VERIFICATION.md#project-explanation-pass--11-october-2026) preserves the precise scope and failed rounds. Completed QA is hash-verified outside the checkout. During this pass the live development preview used port 3000; production remains the separately recorded 6 October deployment below.

Production revision `71e58c0` was pushed to `origin/main` and [redeployed on 6 October](docs/VERIFICATION.md#6-october-production-redeployment) through `VERIFY_PUBLIC_ORIGIN=1 ./deploy.sh`. The missing Mandarin copy for `Stealth Startup` is repaired; the reviewed pre-existing lockfile update was committed separately as `7aa160d`. Locked installation, audits, lint, source/profile/graph/locale gates, Docker-context validation, container health/security/routes and canonical public HTTPS checks pass. Eight live Chromium profiles across four locales at desktop/320px verify visible About copy, contained layouts, keyboard Documents navigation and completed source-PDF rendering. Deployment logs and public screenshots are hash-verified in the archive recorded there. Historical failed receipts and broader browser scopes remain intact. The documentation publication after deployment changes no application/build inputs.

The phone working-area follow-up covers all 28 routed demos plus Documents, Desk Accessories, graph, Orbital Lab and native tools/games. Separate adversarial reviews use the shared System 7 phone contract and preserve full content, data and native artwork. Final build/browser evidence, failed rounds and limitations are recorded in [verification](docs/VERIFICATION.md); reproduce the working-area regression with `npm run check:phone-space` and an external Playwright installation. Completed QA is hash-verified outside the checkout. This follow-up is included in the 6 October redeployment; its original verification scope remains separate.

The [README screenshot refresh](docs/VERIFICATION.md#readme-screenshot-refresh-5-october-2026) replaces the desktop, 41-file archive/document and Traditional Chinese mobile Note Pad images from a fresh isolated production build. All 13 desktop launchers are visible. Four Chromium capture states, including a 320px phone supplement, pass icon hashes, layout/resource and focused keyboard checks; all final images were directly viewed. The build and all prebuild gates pass on 466 unchanged source/asset inputs. Raw evidence and failed helpers are hash-verified in the archive recorded there. This does not establish another production deployment; earlier orbital captures and historical browser scopes retain their qualifications.

The [Contact layout simplification](docs/VERIFICATION.md#contact-layout-simplification) replaces redundant service tabs with direct call/email actions, a visible email address and one LinkedIn/GitHub/COVERD row. It reuses five canonical 32px icons and reviewed four-locale copy. An isolated optimized build and all prebuild gates pass; 24 profiles across three browsers verify 120 icons, 72 clipboard cases, 72 keyboard popups and 36 layouts. Completed evidence, including failed resize-helper attempts, is hash-verified outside the checkout. The YASA booking destination is unchanged; this follow-up is included in the 6 October redeployment.

The [Desk Calculator precision repair](docs/VERIFICATION.md#desk-calculator-precision-repair) keeps unrounded numeric results separate from display text, including sign/percent and memory operations. `100 ÷ 3 = × 3 =` now gives **100**. A fresh publication build incorporating the phone-layout updates passes all prebuild gates and eight four-locale Chromium desktop/320px regression profiles. The original failure, repair evidence and publication recheck are hash-verified in the local archives recorded there. This repair is included in the 6 October redeployment.

Read [verification and known limits](docs/VERIFICATION.md), [README](README.md) and [the documentation index](docs/README.md). This handoff records current maintenance instructions; earlier chronological reviews remain recoverable from Git history.

All three README files now reflect the current features, localised Orbital Lab names, calculator precision, native artwork, deployment repairs and translation-fixture contracts. Fresh profile, graph, locale, catalogue, project-copy and ownership checks pass, along with all 51 local README links and whitespace checks. This was a documentation-only pass; browser, build and deployment evidence retains its recorded scope in [the README refresh receipt](docs/VERIFICATION.md#readme-refresh--5-october-2026).

The earlier call-scheduling follow-up at `a50289f` added a shared, localized System 7 link to every Contact service tab, the YASA overview and its interactive-demo toolbar. The current Contact layout above replaces those tabs. Its exact destination is `https://schedule.coverd.ai/book/samuel/30mins-chat`, opening a new tab. Lint, production build/prebuild gates and output limits pass. Compiled Chromium checks pass 16 YASA journeys plus eight button profiles with 24 link surfaces, Contact tab checks and keyboard popups across all four locales at 1440/320px. Screenshot review confirms the phone and desktop layouts. The remote GET returned 200; routing checks intercept the popup response and do not test booking confirmation. Failed helper attempts remain distinct from passing receipts.

The current implementation restores all 41 untouched 1254px generated icon originals. The previous export crushed thirty drawings into 24px art fields and enlarged them afterward. Native dimensions, optical framing, source-hash URLs and direct native favicon/PWA derivatives now preserve detail. COVERD retains its owned logo; the menu uses the black person mark and education displays official university vector logos. [Artwork provenance](docs/PROJECT_ARTWORK.md) records recovery and source hashes.

All 28 routed demos receive desktop and narrow mobile readability review across their primary views. Contrast, chart viewports, navigation, wrapping and controls change locally; scientific values, content and meaningful project palettes remain. The strict release, three-engine icon matrix and compiled demo/app journeys pass. The final 48-profile three-engine diagram/selected-state review also passes; independent affected-state visual grades meet 9+/10. Fresh scopes and historical limitations are kept separately in the verification guide. Earlier 9.1 grades at `effc55f` do not grade the restored native artwork.

Cleanup consolidates the dated audit, removes the inactive media wishlist and obsolete inventory exclusions. The current inventory reaches all 225 application sources, including the shared call link, and finds owners for all 237 public assets. Thirty translation audit JSONs are active gate inputs; scientific originals, CV authoring sources, browser derivatives and reusable QA runners remain. Git history retains the full earlier documentation at `effc55f`.

Completed raw reviews move outside the checkout into hash-verified local archives under `~/.local/share/samuel-homepage/review-archive/`, preserving failures as well as passing evidence. Temporary receipts belong under ignored `.codex/reports/`.

Follow [AGENTS.md](AGENTS.md), [profile graph maintenance](docs/KNOWLEDGE_GRAPH_WORKFLOW.md) and [translation workflow](docs/PROJECT_COPY_WORKFLOW.md). Keep qualifiers, stable IDs, licences and confidential boundaries. Run `npm run check:release` before release and `npm run audit:repository` before deleting candidates; review affected browser behavior.

Earlier production implementation `aed8ebc` deployed successfully with public HTTPS verification. The [5 October Docker repair](docs/VERIFICATION.md#5-october-docker-context-repair) includes the required icon manifest, validates filtered build inputs and makes the maskable-icon check portable while retaining exact file hashes. Artwork and application source are unchanged. The full Docker build, 27 deployment scenarios and eight four-locale desktop/320px browser profiles pass; all 42 public artwork hashes and compiled scripts match the new deployment. Passing and failed evidence is hash-verified in the local archive recorded there. Historical multi-engine scopes remain separate. Staging was explicitly canceled by the owner.

Visual overview pass completed (2026-10-11): 42 distinctive four-stage core-concept explanations in all four locales, plus 18 original images across 13 additional projects. Galleries preserve aspect and offer full-size inspection; the shared player provides explicit playback, keyboard/manual stages, pause/reset and motion/activity guards. All 126 concept and 39 gallery journeys passed independent agent clarity / appearance scores of at least 9.3 at desktop, 390px and 320px after the documented rejected rounds. This is qualitative agent review, not a human user study. See docs/VISUAL_SHOWCASE_REFINEMENT.md and the three independent review documents for actions, grades and limits.

All required gates and the frozen compiled-source check passed: 672 translated scenes, 168 initial overview states, full prebuild/lint/TypeScript/source checks, dependency and security audits, production build/output, inventory and final HTTP crawl (290 routes / 288 assets / 134 challenge groups, zero failures). Initial JavaScript remains 259.5 KiB gzip; application runtime is 5.37 MiB; exactly two additional lazy files bring browser files to 126 without increasing byte limits. Code checkpoints 8e3c297 and 7dc2b47 were pushed. The live dev server remains at http://127.0.0.1:3000; compiled review servers 3210–3213 and the isolated export were cleaned up. Unrelated public-link/Secret work remains preserved and excluded.

The 319 QA files, including rejected rounds, invalidated attempts, source extraction manifests and compiled checks, were archived outside the checkout at `/Users/samuel/.local/share/samuel-homepage/review-archive/visual-showcases-20261011.tar.gz`. Every archive member was read back and checked against its SHA-256 and the original file before temporary cleanup. Archive SHA-256: `cb863a90acb01f5cfdd1d3e5eda06dd5333acc4baad32b81f89638c774591576`. The adjacent `visual-showcases-20261011.manifest.json` lists every member and hash.

The second full local CI attempt (`38363077876`, `d383c1a`) retained 966 journeys and failed 15: eight obsolete COVERD pipeline fixtures and seven owned-loopback `ERR_NETWORK_CHANGED` interruptions. The fixture now exercises the current six-dimension review, keyboard stages, follow-up, exact JSON download and reset. A pure network-change failure can receive one fresh-context retry; the complete failed attempt remains in the report and every final journey must pass. Application assertions, HTTP errors and page errors are ineligible. The healthy earlier production revision remains active while these full gates are pending.

The third local run (`38365955745`, `a09a556`) passed 965 of 966 journeys; all 96 system-app fixtures passed. One layout assertion failed after four requested stylesheets were interrupted by host `ERR_NETWORK_CHANGED` events. Its failed archive remains retained. Linux CI now runs the preview and every HTTP/browser family together in a process-owned network namespace with loopback only, no external route, and the original runner UID restored before testing. Build/audit remain outside for dependency access. Transport retries were removed; every journey and resource/layout assertion remains mandatory. The namespace is temporary and changes no host interfaces, applications or routing.

The fourth local run (`38368317670`, `55f8f83`) passed all 966 deep-browser journeys without retries, plus HTTP, recovery and resize. Its final phone family exposed a stale Study RL fixture that searched for curriculum filters while the current default workspace was the live agent lab. The fixture now uses the real keyboard workspace control before inspecting every filter. A complete 132-profile Chromium phone rehearsal (29 demos and four pages, two locales, two portrait sizes) passed in an owned loopback namespace with zero page/resource errors. The failed full-run archive remains retained; the subsequent exact-main workflow still must pass all families before deployment.
