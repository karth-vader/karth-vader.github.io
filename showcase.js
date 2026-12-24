/* Work showcase write-ups for CV entries that do not have a template on portfolio.html.
   Keyed by entry id (see entries.js). Shape: {cat, t, p:[paragraphs as HTML]} */
var SC = {
"act-employment-anxiety":{cat:"Research",t:"Asking Whether Paid Work Is Tied to Anxiety in College",p:[
"Many UW undergraduates work while they study, and I wanted to see whether the hours they put in are linked to how anxious they feel. I ran a cross-sectional survey of 81 students that asked about paid work hours and measured generalized anxiety with the GAD-7.",
"Because money shapes both who has to work and how stressed they are, I stratified by socioeconomic status and compared crude prevalence ratios with Mantel-Haenszel adjusted ones. The paper is still in progress, and the full draft is below.",
"The project taught me how much a study depends on its comparison groups, and how much student wellbeing depends on circumstances that never show up in a single survey question. That is part of why I want to keep teaching and mentoring."
],a:'<div class="rail" data-rail="employment" data-cap="The draft paper, page by page. Click a page to enlarge." hidden></div>'},
"act-research-assistant-olsen-lab-jun-2026":{cat:"Research",t:"Writing a Machine-Readable Language for Protein Bioconjugates",p:[
"Proteins linked to polymers, called bioconjugates, are used in medicine and materials, but they are hard to describe on a computer. Each batch is a mixture of slightly different molecules, and standard text notations like SMILES assume one exact structure. Since June 2026 I have been a research assistant in the Olsen Lab in MIT&rsquo;s Department of Chemical Engineering, working on a line notation that extends BigSMILES, the lab&rsquo;s notation for polymers, so these stochastic structures can be written as text and read by software.",
"The work has three parts. The first is the notation itself. The second is an interface that lets people build and edit these structures, designed for biochemists who do not code, because a notation only helps if the people who make these molecules can actually use it. The third extends BioBIGSMILES to peptoids as part of the DOE Genesis Mission&rsquo;s multi-agent AI workflow, with collaborators at NVIDIA, PNNL, and MIT. I am first author on the in-preparation paper for the notation.",
"The biggest lesson has been that a representation is a design decision, not just a format. Choices about grammar decide what a model can and cannot learn later. I also learned to build for a user who is not me. Both ideas connect my computing work to the people it is meant to serve, and to why I want to teach chemistry in ways that start from what the learner already knows. <a href=\"index.html#/publications/pub-biobigsmiles\">See it under Publications</a>."]},

"act-research-assistant-njuguna-lab-sep-2025":{cat:"Research",t:"Cleaning a Maternal Viral Load Dataset So Researchers Can Trust It",p:[
"The Njuguna Lab at the Global Center for Integrated Health of Women, Adolescents and Children (WACh) studies HIV in pregnancy. From September 2025 to September 2026 I worked on a dataset of viral load measurements from more than 2,000 mothers, used to study mother-to-child transmission. Raw clinical data like this arrives in a shape built for data entry, not analysis, and mistakes in it can quietly change a result.",
"I restructured the data from wide to long format in R, applied time-window restrictions around pregnancy, and set clinical filtering rules. I created indicators for viral suppression at 50 and 200 copies per milliliter so the team could pick out mothers with detectable virus during pregnancy. I also wrote an automated cleaning and validation pipeline that flags records that disagree with each other across visits, so a person can check them rather than trust or discard them blindly.",
"I learned that careful data work is a form of care for the people behind the numbers. Every row was a mother and a clinic visit. Writing checks that catch inconsistencies taught me to ask what a clean dataset is allowed to claim. A manuscript from this work is in preparation. <a href=\"index.html#/publications/pub-mortality\">See it under Publications</a>."]},

"act-research-assistant-lawley-lab-sep-2025":{cat:"Research",t:"Mapping What Is Known About HPV Prevention Among Bisexual Adults",p:[
"People who identify as bisexual face gaps in HPV awareness, vaccination, and cervical and anal cancer screening, and these gaps are often hidden when studies group everyone into broader categories. From September 2025 to September 2026 I worked with a PhD candidate in the Lawley Lab at the UW School of Public Health on a systematic review of this literature, registered in PROSPERO (CRD420251252015).",
"My part was the groundwork that makes a review reproducible. I ran searches across PubMed, CINAHL, and PsycINFO and screened studies against our eligibility criteria. Screening is slow and repetitive, but each inclusion decision shapes what the final review can say, so I learned to write down the reason for every call and to check my judgments against a collaborator&rsquo;s.",
"Our protocol for the review is published in PLOS ONE (doi:10.1371/journal.pone.0360427), and the review itself is still in progress. It was my first experience seeing a protocol through to publication, and it showed me how evidence synthesis can point public health programs toward the groups they are missing. <a href=\"index.html#/publications/pub-hpv\">See it under Publications</a>."]},

"act-research-assistant-firearm-injury-and-policy-research-program-jul-2025":{cat:"Research",t:"Linking Gun Violence Incident Data to Hospital Patient Records",p:[
"From July to October 2025 I was a research assistant with the Firearm Injury and Policy Research Program at the University of Washington School of Public Health. My work was on the data side: connecting two kinds of records so researchers could ask questions about firearm injury that neither source could answer alone.",
"I linked gun violence incident data to more than 5,000 patient cases at Harborview Medical Center. Records collected for different purposes rarely line up cleanly, so most of the work happened in R. I merged the datasets, cleaned them, and checked that the links made sense before any analysis began. We then used the combined data to look at community-level risk factors and health disparities.",
"What I took from this is that a finding is only as trustworthy as the steps before the model. Careful linkage and clear cleaning decisions are what let other people rely on a result about something as serious as firearm injury. I use the same habit in my other data work, including the maternal viral load pipeline in the Njuguna Lab."]},

"act-research-assistant-pemp-lab-mar-2025":{cat:"Research",t:"Studying How Dopamine Signals Reward in the Rat Brain",p:[
"The PEMP Lab in the UW Department of Psychiatry and Behavioral Sciences studies how phasic dopamine signaling in the nucleus accumbens shapes the way the brain processes reward. From March to October 2025 I worked there as a research assistant.",
"I took part in more than ten perfusions, stereotaxic viral injections, and cranial implant surgeries on rats, and I preprocessed neurochemical time-series data so it was ready for analysis. Surgical work leaves no room for sloppiness, and I learned to follow protocol exactly and to treat animal research as a responsibility.",
"It showed me how a chemical signal becomes data, and how much cleaning that data needs before it means anything. I carry that habit of asking where a measurement came from into my computational work."]},

"act-member-active-minds-sep-2025":{cat:"Health advocacy and outreach",t:"Making Mental Health Conversations Easier on Campus",p:[
"Active Minds is a student organization at UW focused on mental health awareness. I have been a member since September 2025 and have co-led awareness initiatives and planned community events, including a therapy dog de-stress event for students.",
"Planning an event meant thinking about what makes it easy for someone to show up. A therapy dog event works because it asks nothing of the student. They do not have to explain why they came or admit they are struggling. We worked on the logistics of space, timing, and outreach so students would find it during a busy quarter.",
"I learned that small, low-pressure moments are often how people start to feel supported, and that good programming begins with how a student actually experiences their week. That lesson carries into my tutoring and mentoring work."]},

"act-volunteer-math-tutor-sep-2025":{cat:"Health advocacy and outreach",t:"Tutoring Sixth Graders in Math at Washington Middle School",p:[
"From September to December 2025 I volunteered as a math tutor at Washington Middle School in Seattle, working with 6th-grade students for 50 hours over the quarter. Sixth grade is when fractions, ratios, and early algebra start to build on each other, and a missed idea tends to show up again later.",
"I adapted my explanations to each student&rsquo;s level. Some needed a different picture of the same idea, and some needed to see that a mistake was a normal part of the process. I learned to ask students to explain their thinking before I explained mine, because their answer usually showed me where the confusion started.",
"Tutoring is where my interest in education became concrete. It taught me that confidence and understanding grow together, and that patient explanation is a skill worth practicing. I want mentorship to stay part of my career alongside research."]},

"act-clinical-volunteer-colorectal-surgery-unit-sep-2024":{cat:"Health advocacy and outreach",t:"Learning How a Surgical Care Team Works Together",p:[
"From September 2024 to March 2025 I completed 100 volunteer hours in the Colorectal Surgery Unit at Virginia Mason in Seattle, shadowing clinicians in a surgical care setting.",
"I watched how a unit runs: who coordinates with whom, how information moves between nurses, surgeons, and support staff, and how the team keeps patients informed through a hard stretch of their care. I paid attention to the routines that keep a unit safe and steady, because they are rarely visible from outside.",
"This experience shaped how I think about science that is meant to help patients. Good ideas reach people only when they fit into the daily workflow of a care team. That perspective is part of why I want my research to stay connected to real clinical needs."]},

"act-per-diem-medical-assistant-feb-2024":{cat:"Health advocacy and outreach",t:"Supporting Patients and Neurologists at a Neuroscience Clinic",p:[
"Since February 2024 I have worked as a per diem medical assistant at Evergreen Neuroscience Institute in Kirkland, Washington. I have contributed more than 1,500 clinical hours supporting more than 1,000 patients, many of whom come with conditions that affect memory, movement, or daily independence.",
"I have assisted more than 15 neurologists with over 200 neurological examinations, including skin biopsies, MoCA cognitive assessments, Botox, Xeomin, and trigger point injections. Much of the job is keeping a sterile field and a smooth workflow so the physician can focus on the patient, and helping patients feel at ease before a procedure.",
"Working with patients every week taught me how it feels to receive care, and how small acts of explanation matter. It also showed me problems that better materials and better tools could help solve, which is part of why I am drawn to research that helps people."]},

"act-clinical-volunteer-2023":{cat:"Health advocacy and outreach",t:"Seeing Clinical Care and Research Side by Side at Evergreen Health",p:[
"In 2023 and 2024 I completed 100 volunteer hours at Evergreen Health in Kirkland across the research, neuroscience, and family medicine departments. It gave me a look at both patient care and clinical research in the same health system.",
"I supported staff with medical paperwork and organization, and I learned how IRB compliance works in practice. Clinical research depends on accurate documentation, informed consent, and records that match what actually happened, and I learned why those details are taken so seriously.",
"It showed me that research and care are connected, and that the people doing paperwork carefully are part of how new knowledge reaches patients."]},

"act-project-team-member-nextgen-undergraduate-policy-competition-nov-2026":{cat:"Professional communication",t:"Organizing a Campus Policy Competition for 100+ Undergraduates",p:[
"The NextGen Undergraduate Policy Competition is a campus-wide case competition run through UW Community Engagement and Leadership Education (CELE), with the Civic Health Initiative as sponsor. Since November 2026 I have been on the student project team helping organize it. We expect more than 100 undergraduates to take part.",
"A large part of my role is recruiting judges. I reach out to faculty and staff across academic departments and campus units, explain what the competition is, and ask them to give their time. That means writing clear requests, following up politely, and matching the ask to what each person can offer. I am also interested in curriculum development and in learning how to manage a small team.",
"The project is practice in organizing people, which matters for any kind of teaching or program building. It also lets me bring students from many majors into a conversation about public problems, which is a kind of mentorship in itself."]},

"act-student-advisory-board-member-nextgen-nov-2026":{cat:"Professional communication",t:"Advising on Civic Engagement Programming for UW Students",p:[
"I joined the 2026-27 NextGen Student Advisory Board at UW CELE in November 2026. The term runs through May 2027. The board advises staff on civic engagement programming for undergraduates.",
"My job is to bring a student&rsquo;s view to decisions about what gets offered and how it is described. Students often skip programs because they cannot tell what the program asks of them, so I try to point out where wording, timing, or format could keep someone from joining.",
"Advisory work has taught me to give feedback that staff can act on and to listen to students whose experience differs from mine. It connects to my interest in education, where good programs begin with the learner."]},

"act-gtm-and-strategy-associate-jan-2026":{cat:"Professional communication",t:"Helping Early-Stage Social Impact Ventures Find Their First Customers",p:[
"From January to April 2026 I was a go-to-market and strategy associate at 360 Social Impact Venture Studio in Seattle, working directly with founders of early-stage ventures built around social problems. Early ventures have good ideas but few customers and little time, and the first question is usually who needs this most.",
"I led go-to-market work by building university-level partnerships as a way to reach customers and distribute products. I ran customer discovery, market feasibility research, and competitive analysis to sharpen each venture&rsquo;s ideal customer, positioning, and early growth hypotheses, and I supported pilot programs that tested whether demand was real.",
"I learned to separate what founders hope is true from what customers actually say. I also saw how an organization can help people only if it reaches them in a form they can use. That applies to products, and to the way I want to share science."]},

"act-student-advisory-board-member-arch-committee-2025":{cat:"Health advocacy and outreach",t:"Contributing to Equity and Anti-Racism Work in the School of Public Health",p:[
"From 2025 to 2026 I served as a student advisory board member on the ARCH Committee at the UW School of Public Health. The committee works on equity and anti-racism in the school and its programs.",
"I contributed to the equity and anti-racism workgroup&rsquo;s development, including academic support programming, building coalitions with campus student organizations and community-based organizations, and initiatives on critical thinking about the use of AI.",
"I learned that equity work moves slowly and depends on relationships. It also made me think about who gets access to science and mentorship, a question I want to keep asking as I move toward graduate research."]},

"act-social-media-manager-and-editor-neuronotebook-jul-2024":{cat:"Professional communication",t:"Running a Science Education Platform With 25,000+ Followers",p:[
"NeuroNotebook is a science education platform that publishes student research and explainers. From July 2024 to December 2025 I was its social media manager and an editor, working remotely with other students.",
"On the social side, I managed product strategy and tested content formats and storytelling styles, using engagement data to decide what to keep. Engagement rose 25% on a platform with more than 25,000 followers. On the editorial side, I edited more than 50 student research articles and set up new editorial processes that made our publication pipeline more efficient.",
"Editing student writers taught me how to give feedback that makes a piece clearer without taking over the author&rsquo;s voice. Explaining science to a general audience is a skill I want to keep building, since teaching and mentoring depend on it."],
 a:'<div class="art"><div class="ty">Instagram</div><a href="https://www.instagram.com/neuro.notebook/" target="_blank" rel="noopener">@neuro.notebook</a><p>NeuroNotebook&rsquo;s Instagram account, where the platform shares student research and explainers.</p></div>'},

"act-reducing-two-qubit-gate-count-in-an-h2-vqe-circuit":{cat:"Research",t:"Cutting Two-Qubit Gates From a Small Chemistry Circuit",p:[
"Quantum computers may one day calculate molecular energies, but today&rsquo;s hardware is noisy, and two-qubit gates cause most of the error. I built the variational (VQE) circuit for the hydrogen molecule in Cirq to see how much a simple compiler pass could help. As first written, the circuit has 48 two-qubit gates.",
"The pass sorts the circuit&rsquo;s eight commuting terms so that matching gates line up, then cancels pairs of gates that undo each other. That takes the count from 48 to 40, and compiling to CZ gates with Cirq afterward takes it to 34. Tests check that every optimized version has the same unitary as the original, because a smaller circuit only matters if it still computes the same thing. Under simulated depolarizing noise, the energy error drops about 14% with my pass and about 20% with CZ compilation added. I also tried a small machine-learning model that corrects the noisy energy and compared it with zero-noise extrapolation.",
"I built this at the end of autumn quarter 2026 to apply two graduate courses, CHEM 550 (Quantum Mechanics) and CHEM 541 (Machine Learning for Materials Science), to a new problem. The gains are modest, and the README says plainly where the method falls short. <a href=\"https://github.com/karth-vader/h2-circuit-compilation\" target=\"_blank\" rel=\"noopener\">Code on GitHub</a>."]},

"act-machine-learned-interatomic-potentials-for-molecular-dynamics":{cat:"Research",t:"Comparing Three Ways to Compute the Forces Between Atoms",p:[
"Molecular dynamics simulates how atoms move, and it needs a force on every atom at every step. Quantum chemistry gives accurate forces but is far too slow for long simulations, so people use cheaper models. I built a project to compare three of them on DFT-quality data from the rMD17 benchmark: a classical force field, a Behler-Parrinello neural network, and NequIP, an E(3)-equivariant graph neural network.",
"I started with a NumPy simulation engine and rewrote it in JAX with JIT-compiled force evaluation, which made it roughly 100 times faster. The equivariant model reduced force error about 16 times, from 11.89 to 0.73 kcal/mol/&Aring;, compared with the baseline. I checked all three force fields by running 20,000-step trajectories at 300 K and comparing bond-length distributions to DFT, because a low error number does not guarantee physically sensible dynamics.",
"I did this project to learn how machine-learned potentials work from the inside before using them in research. It is the foundation for my current work at PNNL, and for my goal of studying energy storage materials like battery electrolytes with simulation. <a href=\"https://github.com/karth-vader/ethanol-forcefield-comparison\" target=\"_blank\" rel=\"noopener\">Code on GitHub</a>."]},

"act-hydrogel-polymer-inverse-design-via-conditional-vae":{cat:"Research",t:"Designing Hydrogel Polymers by Starting From the Properties We Want",p:[
"Hydrogels are soft, water-rich polymers used in medical devices and neural interfaces. Finding one with the right conductivity, stiffness, and breakdown rate usually means trial and error. This project turns the question around: given the properties we want, what molecule could produce them? That is called inverse design.",
"I built a conditional variational autoencoder that maps target properties to molecular structures. Molecules are written as SELFIES, and Fourier Neural Operator layers handle the decoding. To balance the five property targets (conductivity, elastic modulus, glass transition temperature, cytotoxicity, and degradability), I used Kendall uncertainty weighting. It is a proof of concept: so far it has only been trained on synthetic data.",
"I learned that a generative model needs a representation the model can respect, which is the same problem I work on in the Olsen Lab. The project also made me think about what makes a generated molecule useful, since a plausible structure is not the same as one a chemist could make. I want to apply this kind of design to biocompatible and energy materials. <a href=\"https://github.com/karth-vader/multi_objective_material_profiler\" target=\"_blank\" rel=\"noopener\">Code on GitHub</a>."]},

"act-proteincage-symmetric-self-assembling-nanocages":{cat:"Research",t:"Designing Protein Cages That Assemble Themselves",p:[
"Protein nanocages are hollow structures built from repeated protein subunits, and they are studied for uses such as carrying drugs or displaying vaccine components. Because the subunits repeat in a symmetric pattern, a design only needs to specify one piece, but the pieces must fit together in just the right way.",
"I built a pipeline that generates cage scaffolds from procedural geometry, designs amino acid sequences for them with ProteinMPNN, and checks the predicted structures with ESMFold. Each step filters the last: geometry gives a shape, sequence design asks whether a protein could form it, and structure prediction asks whether that protein would actually fold into it.",
"The project gave me hands-on experience with the tools of computational protein design. It also taught me to be honest about what a predicted structure can and cannot show without experiments. <a href=\"https://github.com/karth-vader/ProteinCage\" target=\"_blank\" rel=\"noopener\">Code on GitHub</a>."]},

"act-lattice-boltzmann-fluid-simulation-cylinder-wake":{cat:"Research",t:"Simulating the Swirling Wake Behind a Cylinder",p:[
"When fluid flows past a cylinder at the right speed, it sheds alternating swirls downstream, a pattern called a von K&aacute;rm&aacute;n vortex street. I built a simulation of this from scratch to understand how fluids can be modeled without solving the usual equations directly.",
"The solver uses the lattice Boltzmann method on a 400 by 100 grid, with D2Q9 velocity discretization and a BGK collision operator. I applied reflective boundary conditions around the obstacle, computed how vorticity changes over time, and exported an 80-frame GIF in which the vortex street forms.",
"The same ideas about flow connect to the microfluidics modeling I do in the Yang Lab. It also taught me to test a simulation against what I expect to see physically before trusting it."]}
};

/* Publications shown under their portfolio entry. Keyed by entry "ref" (matches ids on the Publications page). */
var PUBS = {
"pub-hpv":{st:"Published",u:"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0360427",t:"Prevalence of Human Papillomavirus and HPV Vaccination Among Cisgender Bisexual Women: Protocol for a Systematic Review and Meta-Analysis",o:"PLOS ONE, 2026. Lawley Lab, UW School of Public Health. doi:10.1371/journal.pone.0360427"},
"pub-lipidome":{st:"Published",u:"https://www.sciencedirect.com/science/article/pii/S0002916526004740",ci:"Navarro SL, Levy L, Woods P, Ivanov IV, Moosavi D, Djkovic D, Partida-Aguilar M, Mullens DA, Fan YY, <b>Kusuma K</b>, Zhang Z, Randolph TW, Hullar MA, Raftery D, Chapkin RS, Lampe JW. Combined fish oil and fermentable fiber supplementation substantially remodel the circulating lipidome in a randomized trial in older healthy adults. <i>Am J Clin Nutr</i>. 2026:101665. doi:<a href=\"https://doi.org/10.1016/j.ajcnut.2026.101665\">10.1016/j.ajcnut.2026.101665</a>. PMID: 43148836.",t:"Combined Fish Oil and Fermentable Fiber Supplementation Substantially Remodel the Circulating Lipidome in a Randomized Trial in Older Healthy Adults",o:"The American Journal of Clinical Nutrition, 2026, article 101665. Lampe Lab, Fred Hutchinson Cancer Center"},
"pub-mortality":{st:"In preparation",t:"Similar Post-Neonatal 3-Year Mortality Among Children With and Without Perinatal HIV Exposure",o:"Njuguna Lab, WACh. In prep, 2026"},
"pub-biobigsmiles":{st:"In progress",t:"BioBIGSMILES: A Line Notation for Polymers",o:"Karthikeya Kusuma (first author). Olsen Lab, MIT Chemical Engineering. In progress, 2026"},
"pub-employment":{st:"In progress",u:"employment-anxiety-study.pdf",t:"Employment Status and General Anxiety Among Undergraduate Students: A Cross-Sectional Study",o:"UW School of Public Health. In progress, 2026"},
"pub-al":{st:"In progress",t:"Al<sup>3+</sup> and Cl<sup>&minus;</sup> Ion Pairing in Water from Machine-Learned Interatomic Potentials (working title)",o:"Dinpajooh Group, Pacific Northwest National Laboratory. In progress, 2026"}
};

/* Plain-language names for portfolio entries. The formal role still shows under each one. */
var TITLES = {
"act-employment-anxiety":"Does Working Through College Wear on Students?",
"act-undergraduate-researcher-dinpajooh-group-nov-2026":"Computing How Ions Pair Up in Water, With AI Agents",
"act-research-assistant-olsen-lab-jun-2026":"A Written Language for Messy Molecules",
"act-research-assistant-yang-baker-lab-mar-2026":"Catching Single Cancer Cells in Tiny Channels",
"act-research-assistant-njuguna-lab-sep-2025":"Making a Maternal Viral Load Dataset Trustworthy",
"act-research-assistant-lawley-lab-sep-2025":"Who HPV Prevention Is Missing",
"act-research-assistant-lampe-lab-aug-2025":"What Fish Oil and Fiber Do to the Fats in Our Blood",
"act-research-assistant-firearm-injury-and-policy-research-program-jul-2025":"Connecting Shooting Reports to Hospital Records",
"act-research-assistant-pemp-lab-mar-2025":"Watching Dopamine Respond to Reward",
"act-college-and-career-readiness-assistant-intern-dream-project-sep-2026":"Walking Seniors Through the Application Maze",
"act-co-director-of-education-u-district-street-medicine-sep-2025":"Teaching Health Where People Actually Are",
"act-member-active-minds-sep-2025":"Therapy Dogs and Easier Conversations About Mental Health",
"act-volunteer-math-tutor-sep-2025":"Fractions and Confidence With Sixth Graders",
"act-clinical-volunteer-colorectal-surgery-unit-sep-2024":"Watching a Surgical Team Work",
"act-per-diem-medical-assistant-feb-2024":"Helping Patients Through Neurology Exams",
"act-clinical-volunteer-2023":"Paperwork, Consent, and How Clinical Research Really Runs",
"act-project-team-member-nextgen-undergraduate-policy-competition-nov-2026":"Finding Judges for a 100-Student Policy Contest",
"act-student-advisory-board-member-nextgen-nov-2026":"A Student Voice in Campus Civic Programs",
"act-program-logistics-and-communications-intern-jan-2026":"Getting Teachers Through the Doors of Science Workplaces",
"act-gtm-and-strategy-associate-jan-2026":"Helping Social Ventures Find Their First Customers",
"act-werc-and-l-i-radio-script-internship-sep-2025":"Interviewing Grocery Workers to Write Them a Radio Show",
"act-student-advisory-board-member-arch-committee-2025":"Pushing for Equity in a Public Health School",
"act-social-media-manager-and-editor-neuronotebook-jul-2024":"Editing Student Science for 25,000 Followers",
"act-machine-learned-interatomic-potentials-for-molecular-dynamics":"Racing Three Kinds of Force Fields",
"act-hydrogel-polymer-inverse-design-via-conditional-vae":"Asking a Model for the Hydrogel We Want",
"act-proteincage-symmetric-self-assembling-nanocages":"Teaching Proteins to Build Hollow Cages",
"act-lattice-boltzmann-fluid-simulation-cylinder-wake":"Rebuilding the Swirl Behind a Cylinder"
};

/* Portfolio order inside each section: entries with artifacts first, then most to least impactful. */
var ORDER = [
"act-research-assistant-olsen-lab-jun-2026","act-undergraduate-researcher-dinpajooh-group-nov-2026","act-research-assistant-yang-baker-lab-mar-2026",
"act-research-assistant-lawley-lab-sep-2025","act-research-assistant-lampe-lab-aug-2025","act-research-assistant-njuguna-lab-sep-2025","act-research-assistant-firearm-injury-and-policy-research-program-jul-2025","act-research-assistant-pemp-lab-mar-2025",
"act-per-diem-medical-assistant-feb-2024","act-clinical-volunteer-colorectal-surgery-unit-sep-2024","act-clinical-volunteer-2023",
"act-co-director-of-education-u-district-street-medicine-sep-2025","act-college-and-career-readiness-assistant-intern-dream-project-sep-2026","act-program-logistics-and-communications-intern-jan-2026","act-werc-and-l-i-radio-script-internship-sep-2025",
"act-volunteer-math-tutor-sep-2025","act-project-team-member-nextgen-undergraduate-policy-competition-nov-2026","act-social-media-manager-and-editor-neuronotebook-jul-2024","act-gtm-and-strategy-associate-jan-2026","act-student-advisory-board-member-arch-committee-2025","act-student-advisory-board-member-nextgen-nov-2026","act-member-active-minds-sep-2025",
"act-machine-learned-interatomic-potentials-for-molecular-dynamics","act-hydrogel-polymer-inverse-design-via-conditional-vae","act-proteincage-symmetric-self-assembling-nanocages","act-lattice-boltzmann-fluid-simulation-cylinder-wake"
];
