import type { Project, ProjectDemoId } from "@/data/projects";

export type ProjectStory = {
  problem: string;
  contribution: string;
  pipeline: string;
  walkthrough: string;
};

// Editorial records for every executable chapter. They stay separate from the
// catalogue card so the archive can explain the human problem before launching
// a dense workbench, while detailed method explanations remain reusable.
export const projectStories: Record<ProjectDemoId, ProjectStory> = {


  "ultra-convert": {
  "problem": "Converting a photo, a recording and a document usually sends me through three different apps. I wanted one place to review the whole batch before creating the new files.",
  "contribution": "I built a Mac app that turns a Finder selection into one conversion queue. It recognises each file category, explains the available output formats and shows where the new files will be saved. Try the example batch to see a photo, recording and document prepared together.",
  "pipeline": "Finder selection → recognise file categories → choose formats → review destinations → create separate converted files",
  "walkthrough": "Change the puzzle rule, save it and drop a new example file into the watched folder. Reorder Convert and Rename to see why action order matters. Try Finder actions, or convert and download an image in the image tab."
},
  "videomate": {
    problem: "A video can look like a normal file and still stop partway through. I wanted to find out what was readable, recover it where possible and keep uncertain results out of a finished collection.",
    contribution: "I built VideoMate to answer three questions about a video collection: what still plays, what can be recovered, and what should go into a new collection. It creates checked copies and leaves originals in place. The walkthrough lets you compare those choices on five example files.",
    pipeline: "local selection → full software decode → copy, remux or qualified encode → independent output verification → published result or review",
    walkthrough: "Select Broken MP4 index and play the repair. Step through inspection, the candidate and verification: the new collection stays empty until the copy passes. Try damaged frames with remux, or adjust the shortening limit for an incomplete recording.",
  },
  "insurance-matching": {
    problem: "Brokers must match a risk to suitable markets using placement history, market appetite and policy wording that can be incomplete or out of date.",
    contribution: "I studied insurer selection for my MSc thesis and built a broker-facing prototype. It brings together a ranking learned from past placements, each insurer’s lead history, and relevant policy wording. I keep the three views separate so a broker can understand why an insurer appears and decide what to investigate next.",
    pipeline: "risk and candidate insurers → compare placement history, lead share and wording → flag missing checks → broker review",
    walkthrough: "Select Market 06 and load its missing history and wording. Authority must still be confirmed before you can pin it; undo a check to see why the gate returns.",
  },
  "cv-keywords": {
    problem: "Adapting a CV to each role takes time, and important experience can be overlooked when the job description uses different language.",
    contribution: "I connected local document imports and keyword review to CV generation, document history and application tracking. The same draft moves between tools. The public deployment uses neutral layouts and isolates each visitor’s profile, tracker, documents and progress stream.",
    pipeline: "CV and job description → local keyword review → visitor-owned text and selected layout → PDF → application timeline",
    walkthrough: "Open CV Studio, paste a CV and job description into Keyword studio, and review their keyword coverage. Send the reviewed draft to Document builder for a CV without an AI call, or track the application with its dates and notes.",
  },
  "finance": {
    problem: "Different bank formats, overlapping exports and transfers between accounts make it difficult to see what was actually earned or spent.",
    contribution: "I built provider parsers, transaction deduplication, balance checks and analytical views using FastAPI, SQLite and React. The demo uses a fictional ledger and lets visitors examine how repeated imports and changed transaction details are handled.",
    pipeline: "statements → normalisation, duplicate and balance checks → recurring, transfer and anomaly analysis → spending and investment views",
    walkthrough: "Import an example statement twice to check that repeated rows are recognised, then explore recurring payments, transfers and the investment view.",
  },
  "scheduling": {
    problem: "A valid meeting time must work across time zones, busy calendars and allocation rules, even when two visitors try to book it together.",
    contribution: "I implemented individual, weighted round-robin, collective and first-available scheduling, with local working hours, buffers, UTC reservations and final conflict checks. The product also connects calendar events, email and booking-management links.",
    pipeline: "working hours and busy calendars → host allocation → UTC reservation with ten-minute expiry → database conflict check → calendar, email and ICS",
    walkthrough: "Open my booking page and choose your time zone to see the available times. Confirming the form books a meeting with me.",
  },
  "italian-learning": {
    problem: "At mid-A1, a grammar slide often needs a simpler explanation, a worked example and several chances to use the pattern. Learners also need a realistic route through their materials when daily study time changes.",
    contribution: "I built grammar lessons tied to my class materials, seven study routes and a personal word bank. The portal saves unfinished exercises, keeps your first answer alongside any prompted corrections, and schedules review. Older saved progress still works in the expanded course.",
    pipeline: "reviewed page or slide → bilingual explanation and original practice → first-attempt or supported answer → personal use and delayed recall",
    walkthrough: "Open Today for a short Italian lesson, or try Word Quest under Practice. Type a word from its English clue, check your first answer and see when it comes up for review.",
  },
  "course-recommender": {
    problem: "A course catalogue can offer many options without making it clear which ones suit a learner’s interests and constraints.",
    contribution: "I built a four-step course-discovery prototype with a React interface and supporting API services. Its initial ranking was random; the browser companion adds an illustrative weighted comparison so visitors can examine how preference choices affect the order.",
    pipeline: "learner preferences → browser filters and random ordering → separate API contract check → illustrative weighted comparison",
    walkthrough: "Save a ranking, change one preference and compare which courses moved. Open Explain to see how the weighted example differs from the original random ordering.",
  },
  "rl-atlas": {
    problem: "An agent must learn from the consequences of its actions while balancing uncertain rewards, delayed outcomes and limited feedback.",
    contribution: "I wrote a 26-week course that connects detailed explanations, interactive plots and local Jupyter experiments. The teaching portal brings the lessons together, while the public repository contains the notebooks, Python projects and tests. The full course is available in English.",
    pipeline: "bandits and value updates → policy and deep RL → offline and model-based learning → language-model post-training → applied decision problems",
    walkthrough: "Open the teaching portal and follow How to use this guide. Read a lesson, predict a plot’s response and change a setting. Then download its notebook and project files to run the exercise in Jupyter.",
  },
  "bandits": {
    problem: "Trying an unfamiliar option may reveal a better reward, but spending too long exploring can sacrifice good choices already known.",
    contribution: "I built a browser companion to the first STUDY-RL module with epsilon-greedy, UCB1 and Thompson Sampling, seeded rewards and twelve paired runs for comparison.",
    pipeline: "available actions → policy choice → reward → updated estimates → regret and repeated-run comparison",
    walkthrough: "Choose an action-selection rule and play the rounds. Inspect its estimates, uncertainty and next choice, then compare policies on the same seeded rewards.",
  },
  "microrobot-vision": {
    problem: "A tiny robot is hard to guide if I cannot tell how it is tilted or how far it sits below the microscope. I wanted an image model to estimate both from the same type of picture.",
    contribution: "I prepared the microscope images, trained the pose and depth models, and evaluated their predictions. I designed a CNN and compared it with four adapted image models using about 2,000 images across 40 orientations. I used a grid search and early training runs to check which learning rates gave stable convergence. Here you can inspect saved microscope images and compare the models’ recorded results.",
    pipeline: "orientation-corrected image → grayscale backbone → pose or depth head → checkpoint, error and split checks",
    walkthrough: "Compare pose and depth responses for the same microscope image. Blend the overlay, then compare a compact model with the larger reference to see the size and error trade-off.",
  },
  "mri-trust": {
    problem: "Taking fewer MRI measurements could shorten a scan, but it leaves gaps in the image. I wanted to recover the heart’s structure while identifying places where the model might be wrong.",
    contribution: "I prepared cardiac images from the MM-WHS research dataset, simulated using fewer measurements, and trained a model to reconstruct the images. I used a ten-trial Bayesian search to choose training settings, then tested image quality, uncertainty and how well the reconstructions supported segmentation of heart structures. The saved images show individual examples.",
    pipeline: "undersampled k-space → zero-filled image → residual U-Net → three soft data-consistency steps → uncertainty and segmentation checks",
    walkthrough: "Drag the divider across the saved heart image. Switch from fourfold to eightfold undersampling and compare the reconstruction with its incomplete input and remaining errors.",
  },
  "cfd-surrogates": {
    problem: "Calculating a detailed fluid simulation takes time. I wanted to see how well a trained model could predict the next state, and where its predictions would start to fail.",
    contribution: "I prepared the cylinder-flow data, trained the Fourier operator, MeshGraphNet and U-Net, and evaluated their forecasts. I tried different Fourier architectures, including a deeper residual model, and read each result in the context of its own test conditions. Here you can play the saved MeshGraphNet sequence or open still forecasts from the other two models.",
    pipeline: "previous mesh or grid flow fields → spectral, graph or convolutional model → future velocity and pressure → single-step and rollout evaluation",
    walkthrough: "Play the saved wake and compare its first and final frames. Then step through the separate error-growth exercise to see why repeatedly feeding back a prediction can amplify mistakes.",
  },
  "reliability": {
    problem: "A confident prediction can still be wrong, and a model that works on familiar data may become unreliable as the inputs change.",
    contribution: "I studied bootstrap and Bayesian uncertainty, temperature scaling and split-conformal prediction through computational exercises. The work records a small ECE improvement and 95.75% empirical coverage under exchangeability, alongside cases where calibration or shift worsens other measures.",
    pipeline: "model scores and labels → uncertainty and calibration → prediction sets → coverage and distribution-shift checks",
    walkthrough: "Save the current coverage, then sweep the input shift. Watch more residuals fall outside the same interval; change the requested coverage to see what recalibration changes.",
  },
  "air-quality": {
    problem: "Using every available sensor can be expensive, while a small or opaque model may miss important patterns in pollution measurements.",
    contribution: "I analysed 7,674 ambient observations, fitted training-only imputation and scaling, and compared OLS, Ridge, LASSO and two kernel models. A later exercise connects selected signals to assumed hardware prices; the random split does not establish future-time or new-site performance.",
    pipeline: "sensor and environmental observations → missing-value handling and scaling → five regression models → error and sensor-cost comparison",
    walkthrough: "Disconnect a sensor in the browser experiment and compare the missing information and assumed cost. Keep the recorded model results beside it to separate a cheaper setup from a tested prediction.",
  },
  "cyber-threshold": {
    problem: "A detection threshold controls which network flows trigger attention, balancing missed threats against the cost of investigating benign traffic.",
    contribution: "I compared logistic and kernel classifiers on 10,000 labelled network-flow rows. Later review found repeated rows across the split, preprocessing leakage and test-selected thresholds, so the historical curves are useful for learning the workflow but do not establish held-out detection performance.",
    pipeline: "network-flow features → classifier score → alert threshold → false alarms, missed attacks and expected cost",
    walkthrough: "Change attack prevalence and the cost of missed attacks. See how the same threshold creates a different alert workload, then compare the threshold choices.",
  },
  "regularisation": {
    problem: "Correlated or weak predictors can make a regression model unstable and encourage it to fit noise.",
    contribution: "I compared regularised regressions in the air-quality study and built a browser companion with an orthonormal synthetic example, where the shrinkage calculations can be followed exactly.",
    pipeline: "illustrative standardised coefficients → chosen penalty strength → shrinkage or soft threshold → coefficient paths and active features",
    walkthrough: "Change an input measurement, then increase the penalty. Compare how Ridge and LASSO change the prediction and which coefficients disappear.",
  },
  "deferral-risk": {
    problem: "Automating too many uncertain cases can leave costly errors unreviewed, while sending everything to a person overwhelms the review process.",
    contribution: "I led and implemented the underlying architecture for our fraud-screening study. We compared having a model decide every claim with handing some claims to a simulated reviewer. The exercise helps show how reviewing more claims changes the number of automatic decisions and the risk of costly mistakes.",
    pipeline: "claim features → calibrated score and uncertainty → deferral rule → automated decisions or human review → coverage and tail risk",
    walkthrough: "Send uncertain cases to review, then reduce reviewer capacity. Watch the pending queue grow and compare automatic coverage, missed fraud and tail loss.",
  },
  "causal-ope": {
    problem: "Observed outcomes mix the effects of decisions with the circumstances that caused those decisions to be made.",
    contribution: "I built a synthetic causal example and adapted the STUDY-RL off-policy estimators into an interactive lab. It compares IPS, SNIPS, Direct, doubly robust and SWITCH-DR estimates while making overlap and sample-weight concentration visible.",
    pipeline: "observations or logged context, action, reward and propensity → adjustment or ridge reward model → effect and value estimates → overlap and effective sample size",
    walkthrough: "Compare pooled and grouped outcomes to see a confounder reverse the conclusion. Then change reward-model bias and inspect one policy-value calculation from its logged rows.",
  },
  "innovation-models": {
    problem: "New ventures need resources and freedom to explore, but they also need a workable relationship with the existing organisation.",
    contribution: "I compared the Opportunist, Enabler, Advocate and Producer models in an Imperial reflection, using my Pfizer automation work to question what the two-axis framework leaves out. I built this matrix so you can see how responsibility and funding change the way a new idea is supported.",
    pipeline: "ownership and resource authority → organisational model → portfolio allocation, concentration and effective model count → transition questions",
    walkthrough: "Give an idea a dedicated budget, then give it a named owner. Watch the selected model change from Opportunist to Enabler to Producer. These are different ways to support an idea, not a league table of good and bad companies.",
  },
  "venture-reasoning": {
    problem: "A promising pitch still needs credible demand, a realistic route to customers and enough funding to reach the next useful milestone.",
    contribution: "I prompted a language model to draft a venture explanation, then wrote my own critique of its pitch. I built this calculator to explore how assumptions about reachable customers affect sales, monthly spending and funding needs.",
    pipeline: "potential customers → expected sales → monthly costs → available funding → months to the next milestone",
    walkthrough: "Save a funding plan, increase monthly spending and play the cash timeline. Compare the saved plan with the new balance when the next milestone arrives.",
  },
  "thermodynamics": {
    problem: "Predicting pressure and phase behaviour requires a model that connects temperature, density and composition with molecular size and attraction.",
    contribution: "I used Julia to study how molecular size and attraction change a fluid’s pressure. This browser exposes that part of the model with two example fluids: change their interaction and watch the pressure respond.",
    pipeline: "molecular parameters and state → effective diameters and Lorentz–Berthelot mixing → hard-chain and dispersion Helmholtz terms → compressibility and pressure",
    walkthrough: "Change density and mixture interaction strength, inspect the pressure curve, then follow the equations to see which energy contribution changes.",
  },
  "solubility-workflow": {
    problem: "Solubility depends on both the solid’s fusion thermodynamics and interactions in the liquid, and model outputs must be converted into laboratory reporting units.",
    contribution: "I built Julia solid–liquid equilibrium workflows using fusion-property and liquid-phase models in Clapeyron. The public companion uses invented compounds to demonstrate a log-space solver, mole-to-mass conversion and separate calibration and holdout rows.",
    pipeline: "fusion properties, liquid interactions and temperature → equilibrium concentration → reporting-unit conversion → calibration and holdout comparison",
    walkthrough: "Change temperature, inspect the solver residual, switch between mole fraction and mg per gram of solvent, then fit the fictional calibration rows and compare the holdout.",
  },
  "molecular-recognition": {
    problem: "Macrocyclic molecules can adopt many conformations whose spectral lines overlap, making a single peak insufficient to identify a structure.",
    contribution: "I contributed data to the molecular-recognition study at King’s College London and am listed as a co-author. I built this interactive example to show how several matching spectral lines can help identify a molecular shape.",
    pipeline: "conformer search → predicted spectroscopic parameters → CP-FTMW measurements → multiple line matches → candidate structure",
    walkthrough: "Compare a candidate with a decoy, offset the synthetic spectrum and inspect several matched lines. Then rotate the conformer view and test how matching order changes coverage.",
  },
  "spectroscopy": {
    problem: "Inspecting narrow frequency windows and producing consistent plots can take repeated manual work in a general-purpose plotting tool.",
    contribution: "I built a MATLAB App Designer utility with titles, axis labels, colours, exact frequency panning and high-resolution export. The browser reproduces the plotting controls using a generated trace.",
    pipeline: "frequency and intensity columns → labels and plot settings → selected frequency window → exported figure",
    walkthrough: "Centre the trace on a frequency, pan by 0.1 and 100 MHz, change the visible range and inspect the export dimensions.",
  },
  "dl-environment": {
    problem: "Operating systems, processor architectures and accelerator drivers require different installation routes, and a completed install may still lack usable GPU support.",
    contribution: "I built a Bash installer for a Python 3.13 Conda environment, scientific packages, PyTorch, TensorFlow and the Hugging Face CLI. The browser planner explains those branches and lets visitors simulate failures without installing anything.",
    pipeline: "host and accelerator → platform and CUDA/MPS route → 19 core, four framework and one CLI target → fallbacks → import and device checks",
    walkthrough: "Choose an Apple Silicon or CUDA example, simulate a framework failure and compare the resulting package and verification route.",
  },
  "home-lab-topology": {
    problem: "Applications depend on networks, databases and scheduled jobs; a failure can affect several services and make recovery difficult.",
    contribution: "I built my home lab to host applications and automate recurring work. This small browser model lets you follow a request from scheduler to API to database and see why a failure in one service affects another.",
    pipeline: "Compose services, networks and mounts → declared dependency paths → simulated failure → backup capacity → recovery and health-check gaps",
    walkthrough: "Trace the scheduler-to-database connection, fail the database and inspect the affected paths, then change backup size and retention to estimate storage.",
  },
  "stock-market-engine": {
    problem: "Buy/sell direction, trade size and random impact can combine to produce price paths that are difficult to understand from a formula alone.",
    contribution: "I wrote a Julia single-stock simulation with sentiment-biased events and random, quantity-scaled price impact. The browser adds seeded replay and compares the original partial-day statistics with a corrected full-day window; it is a toy model rather than a market forecast.",
    pipeline: "sentiment and five traders × ten loops → quantity-scaled random price impact → 50-event ledger → original and full-day statistics",
    walkthrough: "Run a seeded day, change sentiment or the price-floor scenario, then compare the event trace and the two daily-statistic windows.",
  },
  "chemistry-coding": {
    problem: "Ideas such as thermal sampling, polymer shape and molecular motion become clearer when their update rules and numerical consequences can be explored.",
    contribution: "I completed and extended scientific-computing course exercises, then added Julia and React experiments. The browser combines seeded Lennard-Jones sampling, three polymer models, a four-particle velocity-Verlet trajectory and recorded basis-set and cation–π calculations.",
    pipeline: "molecular model and parameters → sampling, integration or energy calculation → configurations and readouts → physical interpretation",
    walkthrough: "Run the Metropolis sampler, compare polymer shapes, step through velocity Verlet and inspect energy drift, then calculate a basis-set or cation–π energy difference.",
  },
};

export const projectCaseStudies: Record<string, ProjectStory> = {
  "browser-view": {
  "problem": "A headless Linux server running code-server has no local screen for a browser. Agents need to inspect websites, and humans need a way to see and interact with that browser.",
  "contribution": "I built a Linux browser runtime with a virtual display and an editor viewer. Agents can inspect pages, take screenshots and control Chromium through Playwright. Humans see the browser GUI through noVNC and can click and type in the same session. The extension manages the display connection and keeps the browser running when a viewer closes.",
  "pipeline": "Headless Linux host → Chromium on a virtual display → browser GUI in code-server or VS Code; agents inspect and control the same browser",
  "walkthrough": "View the actual editor screenshots, then follow the installation guide to run Browser View on a Linux host."
},

  "coverd-ai": {
    problem: "When applications and interview notes sit in different places, recruiters have to piece together why someone made the shortlist.",
    contribution: "I founded COVERD and led work on application review and company-aware voice interviews within recruiters’ existing applicant tracking systems.",
    pipeline: "application → specialist review → optional voice follow-up → shortlist with reasons → recruiter decision",
    walkthrough: "In the worked example, edit the application and see which statements appear under each of the six review questions. Add a follow-up answer and download the review notes.",
  },
  "gromacs-hpc": {
    problem: "Running GPU-assisted molecular simulation on a Windows workstation requires the Linux, driver and container layers to work together.",
    contribution: "I checked that an NVIDIA sample could use the GPU from a container, then used GROMACS to prepare the KALP-15 tutorial topology in a separate container.",
    pipeline: "WSL 2 and GPU configuration → container execution → GROMACS topology preparation",
    walkthrough: "Read how the environment layers fit together and what the completed topology-preparation step produces.",
  },
  "covid-decision-support": {
    problem: "Rapidly changing public epidemiological information needed to support operational decisions.",
    contribution: "I built and maintained the tool from end to end during national service. The SCDF Personnel Department used it to gauge COVID-19 exposure risk and estimate how many staff might need to isolate.",
    pipeline: "public epidemiological data → risk assessment → staffing estimate for isolation planning",
    walkthrough: "Read about the public data and my contribution.",
  },
};

export function getProjectStory(project: Project) {
  return project.demo ? projectStories[project.demo] : projectCaseStudies[project.slug] ?? null;
}
