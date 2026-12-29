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


  "regionspoof-uk": {
    problem: "My Mac reported CH/A, the sales code for mainland China. One Apple Intelligence check already said yes, yet the local model said the device was ineligible. I wanted to see whether reporting the UK sales code would change what I could actually use.",
    contribution: "I adapted SkyBlue997’s enableMacosAI kernel extension for the UK. I narrowed it to one property, checked that the write succeeded and added tools to install, check and remove this build.",
    pipeline: "Read the sales code → compare three checks → wait for the download → test the model and Siri",
    walkthrough: "Start with GREYMATTER alone. Both runs pass. Add Foundation Models and see which prediction now agrees with the Mac’s actual response.",
  },
  "ultra-convert": {
  "problem": "I started with a folder full of HEIC photos and needed PNGs and JPEGs. Later, I kept hitting the same snag with voice notes before sending them to my transcription app. I wanted to queue different formats together in Finder.",
  "contribution": "I built a Mac app that sorts a mixed Finder selection into one queue, shows which formats each file can use and gives me a chance to check the destination. I added reusable rules for conversions I do every week.",
  "pipeline": "Finder selection → recognise file categories → choose formats → review destinations → create separate converted files",
  "walkthrough": "Change the puzzle rule, save it and drop a new example file into the watched folder. Reorder Convert and Rename to see why action order matters. Try Finder actions, or convert and download an image in the image tab."
},
  "videomate": {
    problem: "I dug out an old hard drive and found terabytes of footage I’d shot for film class. I’d used several cameras, and some clips no longer played properly. I wanted to work through the collection without opening and repairing every file by hand.",
    contribution: "I built VideoMate to tell me which clips still play, which ones I can recover, and what’s ready to move into a new collection. I wanted it to check a copy before I trusted it. You can walk through five sample files here.",
    pipeline: "local selection → full software decode → copy, remux or qualified encode → independent output verification → published result or review",
    walkthrough: "Select Broken MP4 index and play the repair. Step through inspection, the candidate and verification: the new collection stays empty until the copy passes. Try damaged frames with remux, or adjust the shortening limit for an incomplete recording.",
  },
  "insurance-matching": {
    problem: "I went in thinking about model choice. I came away thinking about what happens when a broker has very little placement history for an insurer. A pilot only stays useful if somebody keeps improving the data and the workflow after the demo.",
    contribution: "I built a prototype for comparing past placements, previous lead roles and policy wording. I let the broker see what information is missing for each insurer and marked the points that still need a person’s judgement.",
    pipeline: "risk and candidate insurers → compare placement history, lead share and wording → flag missing checks → broker review",
    walkthrough: "Select Market 06 and load its missing history and wording. Authority must still be confirmed before you can pin it; undo a check to see why the gate returns.",
  },
  "cv-keywords": {
    problem: "I started with my own CV and a pile of job descriptions. I wanted to compare my wording with each role without copying the same information into another tracker. Meeting people opened more doors for me in the end, but it was still worth making the paperwork easier.",
    contribution: "I linked keyword review, PDF generation and application tracking so I could carry the same draft from one step to the next. It later gave me a starting point for my first startup idea, which began on the candidate side.",
    pipeline: "CV and job description → local keyword review → visitor-owned text and selected layout → PDF → application timeline",
    walkthrough: "Open CV Studio, paste a CV and job description into Keyword studio, and review their keyword coverage. Send the reviewed draft to Document builder for a CV without an AI call, or track the application with its dates and notes.",
  },
  "finance": {
    problem: "I wanted to open one app and know where I stood. I was switching between accounts, currencies and portfolios, and I kept missing subscriptions that only appeared once a year.",
    contribution: "I use it every day. Seeing annual renewals and price changes in one place helped me spend less. I’d like to add an AI assistant that explains what moved my net worth and helps me work through questions about tax and investing. You can try how I review renewals today with fictional accounts.",
    pipeline: "statements → normalisation, duplicate and balance checks → recurring, transfer and anomaly analysis → spending and investment views",
    walkthrough: "Start with the sample net worth timeline. Open Recurring to see which payments repeat and which have changed price. Try importing an example statement twice to see how the demo handles repeated rows.",
  },
  "scheduling": {
    problem: "I was booking meetings for my startup and didn’t want another subscription just to find a time. I needed one link that took my different calendars and the guest’s time zone into account.",
    contribution: "I built YASA and now use it for work and personal meetings. Time-zone conversions and calendar conflicts are handled before I send a slot to someone. I added team allocation, calendar invitations and booking links so the whole meeting can be managed in one place.",
    pipeline: "working hours and busy calendars → host allocation → UTC reservation with ten-minute expiry → database conflict check → calendar, email and ICS",
    walkthrough: "Open my booking page and choose your time zone to see the available times. Confirming the form books a meeting with me.",
  },
  "italian-learning": {
    problem: "When I took a break from Italian classes, I still had a pile of homework. I wanted to get back into it without deciding from scratch what to study each day.",
    contribution: "I built a daily plan that points me to one lesson and brings words back when it’s time to review. It grew into seven study routes, 91 short lessons and Word Quest. I can read or listen to a short scene, practise a response, and save lessons for a day when I’m offline.",
    pipeline: "reviewed page or slide → bilingual explanation and original practice → first-attempt or supported answer → personal use and delayed recall",
    walkthrough: "Open Today to see what fits your time, or choose Study Weeks 6–9 for the latest Course 3 lessons. In Practice, Word Quest starts with a clue and keeps your first answer even after you correct it.",
  },
  "course-recommender": {
    problem: "A course catalogue can offer many options without making it clear which ones suit a learner’s interests and constraints.",
    contribution: "I made this as a small prototype. My first pass filtered courses and shuffled the matching ones. I added a second ranking to the browser demo so I could see whether someone’s priorities actually changed what came first.",
    pipeline: "learner preferences → browser filters and random ordering → separate API contract check → illustrative weighted comparison",
    walkthrough: "Save a ranking, change one preference and compare which courses moved. Open Explain to see how the weighted example differs from the original random ordering.",
  },
  "rl-atlas": {
    problem: "I wanted to learn reinforcement learning for myself. Reading a definition was rarely enough to tell me what an agent would do after the next reward.",
    contribution: "I built a course I could work through on my own, with a notebook for each of its 26 weeks. I also brought two experiments into this portfolio. In the Bandit Lab I can compare the cost of exploring and the reward from sticking with a good option. In the Causal Adjustment and OPE Lab I can test what I’m able to infer from earlier decisions.",
    pipeline: "bandits and value updates → policy and deep RL → offline and model-based learning → language-model post-training → applied decision problems",
    walkthrough: "Start the course on the teaching site, or try one of the labs here first. I like to predict what a plot will do, change one setting and run the corresponding Jupyter notebook when the result surprises me.",
  },
  "bandits": {
    problem: "I wanted to see when it was worth testing something new and when it was better to stick with what worked. I faced the same choice while running my startup. I used the numbers I had and my judgement about what was worth trying next.",
    contribution: "I made this as a small experiment for the first week of STUDY-RL. It puts epsilon-greedy, UCB1 and Thompson Sampling on the same seeded binary rewards for twelve paired runs. I can slow it down and watch each rule learn.",
    pipeline: "available actions → policy choice → reward → updated estimates → regret and repeated-run comparison",
    walkthrough: "Choose an action-selection rule and play the rounds. Inspect its estimates, uncertainty and next choice, then compare policies on the same seeded rewards.",
  },
  "microrobot-vision": {
    problem: "A tiny robot is hard to guide if I cannot tell how it is tilted or how far it sits below the microscope. I wanted an image model to estimate both from the same type of picture.",
    contribution: "I most enjoyed putting together the transformer layers, but MobileNetV3 was the run that surprised me. The compact model worked better than I expected, so I kept testing it alongside the architectures I was more excited to build. I prepared the images, trained the pose and depth models and compared their predictions on the same data. That was how I decided where another round of tuning was worth my time.",
    pipeline: "orientation-corrected image → grayscale backbone → pose or depth head → checkpoint, error and split checks",
    walkthrough: "Compare pose and depth responses for the same microscope image. Blend the overlay, then compare a compact model with the larger reference to see the size and error trade-off.",
  },
  "mri-trust": {
    problem: "Taking fewer MRI measurements could shorten a scan, but it leaves gaps in the image. I wanted to recover the heart’s structure while identifying places where the model might be wrong.",
    contribution: "I prepared cardiac images from the MM-WHS research dataset, removed measurements in software and trained a U-Net to reconstruct the images. I used ten Bayesian tuning trials to choose the settings. I compared the reconstructions with their references, then checked whether a segmentation model could still pick out the heart structures. Looking at the image and its downstream result side by side was the part I wanted to make visible.",
    pipeline: "undersampled k-space → zero-filled image → residual U-Net → three soft data-consistency steps → uncertainty and segmentation checks",
    walkthrough: "Drag the divider across the saved heart image. Switch from fourfold to eightfold undersampling and compare the reconstruction with its incomplete input and remaining errors.",
  },
  "cfd-surrogates": {
    problem: "Calculating a detailed fluid simulation takes time. I wanted to see how well a trained model could predict the next state, and where its predictions would start to fail.",
    contribution: "I trained three ways to predict flow around the same cylinder. The Fourier model worked on a grid, MeshGraphNet used the original mesh, and U-Net read a rasterised field. I tried a deeper residual Fourier model and checked what each test actually measured before comparing the numbers. Play my saved MeshGraphNet sequence to follow the wake, or look at the still forecasts from the other two models.",
    pipeline: "previous mesh or grid flow fields → spectral, graph or convolutional model → future velocity and pressure → single-step and rollout evaluation",
    walkthrough: "Play the saved wake and compare its first and final frames. Then step through the separate error-growth exercise to see why repeatedly feeding back a prediction can amplify mistakes.",
  },
  "reliability": {
    problem: "A confident prediction can still be wrong, and a model that works on familiar data may become unreliable as the inputs change.",
    contribution: "I wanted to see what confidence still tells me after the inputs change. In these exercises I tried bootstrap and Bayesian uncertainty, then temperature scaling and conformal prediction. In the original exercise the prediction sets covered 95.75% of outcomes under the stated exchangeability assumption. The browser lets me save a baseline and compare what happens when I shift the inputs.",
    pipeline: "model scores and labels → uncertainty and calibration → prediction sets → coverage and distribution-shift checks",
    walkthrough: "Save the current coverage, then sweep the input shift. Watch more residuals fall outside the same interval; change the requested coverage to see what recalibration changes.",
  },
  "air-quality": {
    problem: "Using every available sensor can be expensive, while a small or opaque model may miss important patterns in pollution measurements.",
    contribution: "The part I cared about was the decision at the end of the report. I would spend the extra £1,000 to get a second signal under the study’s £4,000 cap. I used LASSO to see which measurements could drop out and a separate model comparison to see what I gained by keeping every signal. Try the sensor controls, then open the regularisation chapter to see how Ridge and LASSO treat the coefficients.",
    pipeline: "sensor and environmental observations → missing-value handling and scaling → five regression models → error and sensor-cost comparison",
    walkthrough: "Disconnect a sensor in the browser experiment and compare the missing information and assumed cost. Keep the recorded model results beside it to separate a cheaper setup from a tested prediction.",
  },
  "cyber-threshold": {
    problem: "A detection threshold controls which network flows trigger attention, balancing missed threats against the cost of investigating benign traffic.",
    contribution: "My recommendation was to use an interpretable first check and give the analyst a second opinion from a kernel classifier. I also wanted to watch when the models disagreed and when the traffic changed. I found repeated records across the original split during a later review. The browser uses a separate example to let you work through the decision again with your own costs.",
    pipeline: "network-flow features → classifier score → alert threshold → false alarms, missed attacks and expected cost",
    walkthrough: "Change attack prevalence and the cost of missed attacks. See how the same threshold creates a different alert workload, then compare the threshold choices.",
  },
  "regularisation": {
    problem: "Correlated or weak predictors can make a regression model unstable and encourage it to fit noise.",
    contribution: "I needed to see what I would lose when a sensor had to come out of my budget. I compared how Ridge and LASSO adjust the same set of coefficients. I made this smaller example so you can increase the penalty and catch the moment LASSO sets a coefficient to zero.",
    pipeline: "illustrative standardised coefficients → chosen penalty strength → shrinkage or soft threshold → coefficient paths and active features",
    walkthrough: "Change an input measurement, then increase the penalty. Compare how Ridge and LASSO change the prediction and which coefficients disappear.",
  },
  "deferral-risk": {
    problem: "Automating too many uncertain cases can leave costly errors unreviewed, while sending everything to a person overwhelms the review process.",
    contribution: "I built the architecture so I could change the review rule without retraining the classifier. That let us compare how often the model could make its own decision against the cost of leaving difficult cases in its hands. We used a simulated reviewer for those comparisons.",
    pipeline: "claim features → calibrated score and uncertainty → deferral rule → automated decisions or human review → coverage and tail risk",
    walkthrough: "Send uncertain cases to review, then reduce reviewer capacity. Watch the pending queue grow and compare automatic coverage, missed fraud and tail loss.",
  },
  "causal-ope": {
    problem: "I wanted to separate two questions that are easy to confuse. Did an action change an outcome? And how might a different rule have behaved on the same decisions?",
    contribution: "I made an adjustment example with invented observations and a second chapter that adapts the off-policy estimators from STUDY-RL. Try IPS, SNIPS, Direct, doubly robust and SWITCH-DR and watch how overlap affects the estimates.",
    pipeline: "observations or logged context, action, reward and propensity → adjustment or ridge reward model → effect and value estimates → overlap and effective sample size",
    walkthrough: "Compare pooled and grouped outcomes to see a confounder reverse the conclusion. Then change reward-model bias and inspect one policy-value calculation from its logged rows.",
  },
  "innovation-models": {
    problem: "New ventures need resources and freedom to explore, but they also need a workable relationship with the existing organisation.",
    contribution: "I used an Imperial coursework reflection to ask who gets to try a new idea at work. I compared four ways to give someone ownership and money, then tested what the framework left out against what I had seen at Pfizer.",
    pipeline: "ownership and resource authority → organisational model → portfolio allocation, concentration and effective model count → transition questions",
    walkthrough: "Give an idea a dedicated budget, then give it a named owner. Watch the selected model change from Opportunist to Enabler to Producer. These are different ways to support an idea, not a league table of good and bad companies.",
  },
  "thermodynamics": {
    problem: "Predicting pressure and phase behaviour requires a model that connects temperature, density and composition with molecular size and attraction.",
    contribution: "I used a collaborator’s Julia implementation to work through the calculations and check the results. I made this browser model to isolate one thing I kept coming back to. Change the attraction between two example fluids and the pressure curve moves.",
    pipeline: "molecular parameters and state → effective diameters and Lorentz–Berthelot mixing → hard-chain and dispersion Helmholtz terms → compressibility and pressure",
    walkthrough: "Change density and mixture interaction strength, inspect the pressure curve, then follow the equations to see which energy contribution changes.",
  },
  "solubility-workflow": {
    problem: "Solubility depends on both the solid’s fusion thermodynamics and interactions in the liquid, and model outputs must be converted into laboratory reporting units.",
    contribution: "At Pfizer I was responsible for checking the calculations against solubility measurements from the lab. I compared model curves with those measurements and explored how to fit the model’s parameters. I built this smaller example to let you repeat the calculation and check the fit against measurements you haven’t used to tune it.",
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
    contribution: "The PhD students in my spectroscopy group used this tool to look through measurement traces. I built it in MATLAB App Designer to make three repeated steps quicker. Move to a frequency window, set the labels and export the figure. The browser uses a generated spectrum so you can try the same controls.",
    pipeline: "frequency and intensity columns → labels and plot settings → selected frequency window → exported figure",
    walkthrough: "Centre the trace on a frequency, pan by 0.1 and 100 MHz, change the visible range and inspect the export dimensions.",
  },
  "home-lab-topology": {
    problem: "An IP address change once cut off access to my home lab. Getting back to my own services made me think about which parts of the setup I depended on without noticing.",
    contribution: "I built the lab to run my own services and automate jobs I would otherwise do by hand. In this smaller browser model, I map the dependencies in a saved setup and run through a simulated failure.",
    pipeline: "Compose services, networks and mounts → declared dependency paths → simulated failure → backup capacity → recovery and health-check gaps",
    walkthrough: "Trace the scheduler-to-database connection, fail the database and inspect the affected paths, then change backup size and retention to estimate storage.",
  },
  "stock-market-engine": {
    problem: "I wanted something small to play with in Julia. A made-up stock gave me a way to put a few rules into code and see what they did.",
    contribution: "I wrote the original one-stock simulation in Julia and added a browser replay afterwards. One detail turned out to matter more than I expected: the original daily totals sample ten prices, while the revised window follows all 50 changes.",
    pipeline: "sentiment and five traders × ten loops → quantity-scaled random price impact → 50-event ledger → original and full-day statistics",
    walkthrough: "Run a seeded day, change sentiment or the price-floor scenario, then compare the event trace and the two daily-statistic windows.",
  },
  "chemistry-coding": {
    problem: "When I taught coding basics, I found it easier to explain a rule with something you could change and run. I wanted the same thing when I was learning how molecules move and how simulations sample them.",
    contribution: "I taught the basics with Python, MATLAB and Excel, including how to read and work with data. Here I took exercises I had completed and extended in chemistry and made them into browser labs.",
    pipeline: "molecular model and parameters → sampling, integration or energy calculation → configurations and readouts → physical interpretation",
    walkthrough: "Run the Metropolis sampler, compare polymer shapes, step through velocity Verlet and inspect energy drift, then calculate a basis-set or cation–π energy difference.",
  },
};

export const projectCaseStudies: Record<string, ProjectStory> = {
  "browser-view": {
  "problem": "I can open my development environment from a browser, but my Linux server has no screen. I wanted to see the exact Chromium window my coding agent was working in, and click through the same page if it needed me.",
  "contribution": "I built a viewer that shares one Chromium session with my coding agent. I open my code-server workspace through my VPN, see the same page the agent sees and can take over with my keyboard and mouse. That lets me work with the browser on my headless server from any machine I’m using.",
  "pipeline": "Headless Linux host → Chromium on a virtual display → browser GUI in code-server or VS Code; agents inspect and control the same browser",
  "walkthrough": "View the actual editor screenshots, then follow the installation guide to run Browser View on a Linux host."
},

  "coverd-ai": {
    problem: "My first idea was a tool for jobseekers. I pivoted to recruiters after talking to design partners and wanted to make shortlist decisions easier to review.",
    contribution: "I founded COVERD and built a workflow for application review and optional voice follow-ups within a recruiter’s applicant tracking system. I ran a pilot with a small group, then shut the startup down. I hadn’t found enough users, and I realised it wasn’t the right market for me to build in.",
    pipeline: "application → specialist review → optional voice follow-up → shortlist with reasons → recruiter decision",
    walkthrough: "In the worked example, edit the application and see which statements appear under each of the six review questions. Add a follow-up answer and download the review notes.",
  },
  "gromacs-hpc": {
    problem: "I needed to run a molecular dynamics project from my Windows workstation. Before I could run a simulation, I had to make Linux containers and the GPU work together.",
    contribution: "I got an NVIDIA sample running on the GPU, then prepared a tutorial topology in a GROMACS container. I went on to run molecular dynamics for the university project. The public notes capture the setup and the preparation steps I used.",
    pipeline: "WSL 2 and GPU configuration → container execution → GROMACS topology preparation",
    walkthrough: "Read how the environment layers fit together and what the completed topology-preparation step produces.",
  },
  "covid-decision-support": {
    problem: "During national service, I saw our Personnel Department trying to plan for possible staff isolation while the public COVID-19 figures kept changing.",
    contribution: "I built and maintained the tool from end to end during national service. The SCDF Personnel Department used it to gauge COVID-19 exposure risk and estimate how many staff might need to isolate.",
    pipeline: "public epidemiological data → risk assessment → staffing estimate for isolation planning",
    walkthrough: "Read about the public data and my contribution.",
  },
};

export function getProjectStory(project: Project) {
  return project.demo ? projectStories[project.demo] : projectCaseStudies[project.slug] ?? null;
}
