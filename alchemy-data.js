/* CV Alchemy data. Edit this file to change tiles, recipes, and what each tile reveals.

   How it fits together
   - ALCHEMY.center    the tile that sits in the middle of the screen and never gets used up.
   - ALCHEMY.tools     the tray of tiles along the bottom.
   - ALCHEMY.elements  every tile. Fields:
       sym    one or two letters shown big on the tile, like an element symbol
       name   label on the tile
       icon   unused now (kept in case icons come back)
       tint   muted accent shown on hover: b computation, g health research, r clinical,
              s publications, p teaching, l leadership, t projects, n neutral
       blurb  one or two sentences shown when the tile is opened
       show   list of things to list under it. Each is either
                an entry id from entries.js (the same act-... ids the site uses), or
                a key from ALCHEMY.items below
       link   optional [label, path]; path is relative to ALCHEMY.site
   - ALCHEMY.recipes   [first, second, result]. Order does not matter.
                       Center + tool makes a main part, which appears in a ring around the center.
                       Main part + tool makes a deeper find, listed inside that part.
                       The "What to combine" list is built from this list automatically.
   - ALCHEMY.finale    shown automatically once every tile in "after" has been found.
   - ALCHEMY.items     things that are not in entries.js (education, publications, talks).

   When this moves onto the site: set site to "" so links stay relative, and load the site's
   own entries.js instead of the copy that sits next to this file. */

var ALCHEMY = {
 site: "",
 center: "cv",
 /* order of the parts in the list and around the orbit (the site's section order) */
 order: ["computation","research","clinical","teaching","leading","pubs","projects","school"],
 tools: ["education","stethoscope","laptop","flask","pen","people","megaphone","idea"],

 elements: {
  /* starting tiles */
  education:   {sym:"Ed", name:"Education", icon:"cap", tint:"n", blurb:"Where I learn."},
  stethoscope: {sym:"St", name:"Stethoscope", icon:"stethoscope", tint:"n", blurb:"Patient care, up close."},
  laptop:      {sym:"Lp", name:"Laptop", icon:"laptop", tint:"n", blurb:"Code, models, and simulations."},
  flask:       {sym:"Fk", name:"Flask", icon:"flask", tint:"n", blurb:"Questions you can actually test."},
  pen:         {sym:"Pn", name:"Pen", icon:"pen", tint:"n", blurb:"Things written down for other people to read."},
  people:      {sym:"Pp", name:"People", icon:"people", tint:"n", blurb:"Students, patients, and teams."},
  megaphone:   {sym:"Mg", name:"Megaphone", icon:"megaphone", tint:"n", blurb:"Getting a message to the people who need it."},
  idea:        {sym:"Lb", name:"Lightbulb", icon:"bulb", tint:"n", blurb:"Ideas I chased on my own."},

  /* first discovery */
  cv: {sym:"Cv", name:"CV", icon:"doc", tint:"n", blurb:"My whole record in one place. Drop any tool from the bottom onto it to open one part.", link:["Full CV (PDF)","Karthikeya_Kusuma_CV.pdf"]},
  school: {sym:"Uw", name:"Education", icon:"cap", tint:"n", blurb:"Public health and biochemistry at UW, with minors in statistics and applied math.", show:["edu-uw"]},

  /* the seven parts of the site */
  computation: {sym:"Cm", name:"Computation and ML", icon:"chip", tint:"b",
   blurb:"Free energy calculations with machine-learned potentials at PNNL, a line notation for protein bioconjugates at MIT, and surrogate models for microfluidic design at UW and the Institute for Protein Design.",
   show:["act-undergraduate-researcher-dinpajooh-group-nov-2026","act-research-assistant-olsen-lab-jun-2026","act-research-assistant-yang-baker-lab-mar-2026"],
   link:["Computation and ML on my site","#/computation"]},
  research: {sym:"Hr", name:"Health research", icon:"microscope", tint:"g",
   blurb:"Lipidomics from a randomized trial at Fred Hutch, data pipelines in R for maternal HIV and gun violence research, a systematic review, and bench work on dopamine signaling.",
   show:["act-research-assistant-njuguna-lab-sep-2025","act-research-assistant-lawley-lab-sep-2025","act-research-assistant-lampe-lab-aug-2025","act-research-assistant-firearm-injury-and-policy-research-program-jul-2025","act-research-assistant-pemp-lab-mar-2025"],
   link:["Health research on my site","#/research"]},
  clinical: {sym:"Cl", name:"Clinical work", icon:"pulse", tint:"r",
   blurb:"Over 1,500 hours in a neurology clinic, assisting 15+ neurologists, plus volunteer time in surgery, research, and family medicine.",
   show:["act-per-diem-medical-assistant-feb-2024","act-clinical-volunteer-colorectal-surgery-unit-sep-2024","act-clinical-volunteer-2023"],
   link:["Clinical work on my site","#/clinical"]},
  pubs: {sym:"Pb", name:"Publications and talks", icon:"book", tint:"s",
   blurb:"Papers in PLOS ONE and The American Journal of Clinical Nutrition, five more in preparation or in progress, and four talks.",
   show:["pub-hpv","pub-lipidome","pub-hpv-review","pub-mortality","pub-biobigsmiles","pub-al","pub-employment","talk-biobigsmiles","talk-microfluidics","talk-ceramides","talk-cele"],
   link:["Publications and talks on my site","#/publications"]},
  teaching: {sym:"Te", name:"Teaching and mentoring", icon:"board", tint:"p",
   blurb:"Running education for a street medicine team, helping high school seniors get to college, tutoring sixth graders, and mental health work on campus.",
   show:["act-college-and-career-readiness-assistant-intern-dream-project-sep-2026","act-co-director-of-education-u-district-street-medicine-sep-2025","act-member-active-minds-sep-2025","act-volunteer-math-tutor-sep-2025"],
   link:["Teaching and mentoring on my site","#/teaching"]},
  leading: {sym:"Ld", name:"Communication and leadership", icon:"flag", tint:"l",
   blurb:"Site tours for teachers, a radio script built from grocery worker interviews, go-to-market work for social ventures, a science platform with 25,000+ followers, and student advisory boards.",
   show:["act-project-team-member-nextgen-undergraduate-policy-competition-nov-2026","act-student-advisory-board-member-nextgen-nov-2026","act-program-logistics-and-communications-intern-jan-2026","act-gtm-and-strategy-associate-jan-2026","act-werc-and-l-i-radio-script-internship-sep-2025","act-student-advisory-board-member-arch-committee-2025","act-social-media-manager-and-editor-neuronotebook-jul-2024"],
   link:["Communication and leadership on my site","#/leading"]},
  projects: {sym:"Pj", name:"Projects", icon:"layers", tint:"t",
   blurb:"Things I built on my own: interatomic potential benchmarks, a hydrogel design model, protein nanocages, and a fluid simulation.",
   show:["act-machine-learned-interatomic-potentials-for-molecular-dynamics","act-hydrogel-polymer-inverse-design-via-conditional-vae","act-proteincage-symmetric-self-assembling-nanocages","act-lattice-boltzmann-fluid-simulation-cylinder-wake"],
   link:["Projects on my site","#/projects"]},

  /* deeper finds */
  atoms:     {sym:"Aq", name:"Atoms in water", icon:"atom", tint:"b", blurb:"How ions pair up in water, computed with machine-learned interatomic potentials, and the force field benchmark I built from scratch to learn the methods.",
              show:["act-undergraduate-researcher-dinpajooh-group-nov-2026","pub-al","act-machine-learned-interatomic-potentials-for-molecular-dynamics"]},
  notation:  {sym:"Bs", name:"A language for molecules", icon:"brackets", tint:"b", blurb:"BioBIGSMILES: a way to write messy protein bioconjugates as text a computer can read.",
              show:["act-research-assistant-olsen-lab-jun-2026","pub-biobigsmiles","talk-biobigsmiles"]},
  cells:     {sym:"Ct", name:"Catching tumor cells", icon:"cell", tint:"b", blurb:"Microfluidic traps for single circulating tumor cells, simulated in COMSOL, with deep learning surrogates for inverse design.",
              show:["act-research-assistant-yang-baker-lab-mar-2026","talk-microfluidics"]},
  shapes:    {sym:"Id", name:"Designing from the target", icon:"cube", tint:"t", blurb:"Start from the property or shape you want and work back to the molecule.",
              show:["act-hydrogel-polymer-inverse-design-via-conditional-vae","act-proteincage-symmetric-self-assembling-nanocages","act-lattice-boltzmann-fluid-simulation-cylinder-wake"]},
  data:      {sym:"Da", name:"Clean data", icon:"table", tint:"g", blurb:"Reshaping, cleaning, and modeling clinical and trial data so other researchers can trust it.",
              show:["act-research-assistant-njuguna-lab-sep-2025","act-research-assistant-lampe-lab-aug-2025","pub-lipidome","pub-employment"]},
  patients:  {sym:"Pt", name:"Patients behind the numbers", icon:"heart", tint:"g", blurb:"Research where every row is a person: mothers living with HIV and patients treated for gun injuries at Harborview.",
              show:["act-research-assistant-njuguna-lab-sep-2025","pub-mortality","act-research-assistant-firearm-injury-and-policy-research-program-jul-2025"]},
  review:    {sym:"Rv", name:"Reading everything", icon:"search", tint:"g", blurb:"A systematic review of HPV prevention among bisexual adults, with its protocol published in PLOS ONE.",
              show:["act-research-assistant-lawley-lab-sep-2025","pub-hpv","pub-hpv-review"]},
  bench:     {sym:"Bn", name:"At the bench", icon:"syringe", tint:"g", blurb:"Surgeries, injections, and neurochemical data on how dopamine shapes reward.",
              show:["act-research-assistant-pemp-lab-mar-2025"]},
  assistant: {sym:"Ma", name:"Medical assistant", icon:"clipboard", tint:"r", blurb:"Two years and 1,500+ hours supporting neurologists and their patients.",
              show:["act-per-diem-medical-assistant-feb-2024"]},
  shadowing: {sym:"Vo", name:"Clinical volunteering", icon:"eye", tint:"r", blurb:"Volunteer time alongside care teams in colorectal surgery at Virginia Mason and across research, neuroscience, and family medicine at Evergreen Health.",
              show:["act-clinical-volunteer-colorectal-surgery-unit-sep-2024","act-clinical-volunteer-2023"]},
  streetmed: {sym:"Sm", name:"Street medicine", icon:"house", tint:"p", blurb:"Education for a 40-person street medicine team: a resource pamphlet and a community podcast.",
              show:["act-co-director-of-education-u-district-street-medicine-sep-2025"]},
  college:   {sym:"Ca", name:"College access", icon:"compass", tint:"p", blurb:"FAFSA workshops and application help for seniors at Decatur High School.",
              show:["act-college-and-career-readiness-assistant-intern-dream-project-sep-2026"]},
  campus:    {sym:"Tu", name:"Campus and classroom", icon:"chat", tint:"p", blurb:"Math tutoring for sixth graders and mental health events for UW students.",
              show:["act-volunteer-math-tutor-sep-2025","act-member-active-minds-sep-2025"]},
  writing:   {sym:"Wr", name:"Writing for an audience", icon:"radio", tint:"l", blurb:"A radio script for grocery workers and 50+ edited student research articles.",
              show:["act-werc-and-l-i-radio-script-internship-sep-2025","act-social-media-manager-and-editor-neuronotebook-jul-2024"]},
  ventures:  {sym:"Vn", name:"Startups and nonprofits", icon:"rocket", tint:"l", blurb:"Go-to-market for early social ventures and a Seattle launch for an education nonprofit.",
              show:["act-gtm-and-strategy-associate-jan-2026","act-program-logistics-and-communications-intern-jan-2026","talk-cele"]},
  boards:    {sym:"Ab", name:"Advisory boards", icon:"columns", tint:"l", blurb:"Student voice on civic engagement, equity, and a campus-wide policy competition.",
              show:["act-student-advisory-board-member-nextgen-nov-2026","act-project-team-member-nextgen-undergraduate-policy-competition-nov-2026","act-student-advisory-board-member-arch-committee-2025"]},
  talks:     {sym:"Tk", name:"Talks", icon:"mic", tint:"s", blurb:"Four talks in 2026, from MIT to a UW community celebration.",
              show:["talk-biobigsmiles","talk-microfluidics","talk-ceramides","talk-cele"]},
  papers:    {sym:"Pa", name:"Papers", icon:"paper", tint:"s", blurb:"Published, accepted, and on the way.",
              show:["pub-hpv","pub-lipidome","pub-hpv-review","pub-mortality","pub-biobigsmiles","pub-al","pub-employment"]},

  whole: {sym:"Kk", name:"The whole picture", icon:"star", tint:"n",
   blurb:"You opened every part of my work. The site has the longer write-ups, the artifacts, and the people who made it possible.",
   link:["Go to karth-vader.github.io",""]}
 },

 recipes: [
  ["cv","stethoscope","clinical"],
  ["cv","laptop","computation"],
  ["cv","flask","research"],
  ["cv","pen","pubs"],
  ["cv","people","teaching"],
  ["cv","megaphone","leading"],
  ["cv","idea","projects"],
  ["cv","education","school"],

  ["clinical","stethoscope","assistant"],
  ["clinical","people","shadowing"],
  ["computation","flask","atoms"],
  ["computation","pen","notation"],
  ["computation","stethoscope","cells"],
  ["research","laptop","data"],
  ["research","stethoscope","patients"],
  ["research","pen","review"],
  ["research","flask","bench"],
  ["pubs","flask","papers"],
  ["pubs","megaphone","talks"],
  ["teaching","stethoscope","streetmed"],
  ["teaching","education","college"],
  ["teaching","people","campus"],
  ["leading","pen","writing"],
  ["leading","idea","ventures"],
  ["leading","education","boards"],
  ["projects","laptop","shapes"]
 ],

 finale: {after:["clinical","computation","research","pubs","teaching","leading","projects","school"], result:"whole"},

 items: {
  "edu-uw": {t:"University of Washington, Seattle", o:"B.S. in Public-Global Health and B.S. Biochemistry; Minors in Statistics and Applied Mathematics", d:"2025 – 2028",
   b:["Coursework: Biochemistry, Physical Chemistry, Advanced Bio-Organic Chemistry, Organic Chemistry, General Chemistry, General Biology, Calculus-Based Physics, Biostatistics, Graduate Global Health, Graduate Chemistry and Materials Science"]},

  "pub-hpv-review": {t:"HPV Awareness, Vaccination, and Screening Disparities Among Bisexual-Identifying Populations: A Systematic Review", o:"Lawley Lab, UW School of Public Health", d:"In progress", page:"#/publications"},
  "pub-hpv": {t:"Prevalence of Human Papillomavirus and HPV Vaccination Among Cisgender Bisexual Women: Protocol for a Systematic Review and Meta-Analysis", o:"PLOS ONE, 2026. Lawley Lab, UW School of Public Health", d:"Published",
   href:"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0360427", hl:"Read the paper"},
  "pub-lipidome": {t:"Combined Fish Oil and Fermentable Fiber Supplementation Substantially Remodel the Circulating Lipidome in a Randomized Trial in Older Healthy Adults", o:"The American Journal of Clinical Nutrition, 2026, article 101665. Lampe Lab, Fred Hutchinson Cancer Center", d:"Published", page:"#/publications"},
  "pub-mortality": {t:"Similar Post-Neonatal 3-Year Mortality Among Children With and Without Perinatal HIV Exposure", o:"Njuguna Lab, WACh", d:"In preparation", page:"#/publications"},
  "pub-biobigsmiles": {t:"BioBIGSMILES: A Line Notation for Polymers", o:"First author. Olsen Lab, MIT Chemical Engineering", d:"In progress", page:"#/publications"},
  "pub-al": {t:"Al<sup>3+</sup> and Cl<sup>−</sup> Ion Pairing in Water from Machine-Learned Interatomic Potentials (working title)", o:"Dinpajooh Group, Pacific Northwest National Laboratory", d:"In progress", page:"#/publications"},
  "pub-employment": {t:"Employment Status and General Anxiety Among Undergraduate Students: A Cross-Sectional Study", o:"UW School of Public Health. Survey of 81 undergraduates, GAD-7, Mantel-Haenszel prevalence ratios", d:"In progress", href:"employment-anxiety-study.pdf", hl:"Read the draft"},

  "talk-biobigsmiles": {t:"BioBIGSMILES: Extending Notation for Biomolecule-Polymer Systems", o:"MIT Chemical Engineering", d:"Talk, 2026"},
  "talk-microfluidics": {t:"Microfluidic Single-Cell Isolation of Circulating Tumor Cells", o:"UW Materials Science and Engineering", d:"Talk, 2026"},
  "talk-ceramides": {t:"Ceramides and Gut Health", o:"Fred Hutchinson Cancer Center and Texas A&amp;M", d:"Talk, 2026"},
  "talk-cele": {t:"Science-Backed Learning: Bringing Research Sites into Educator Programming at a Nonprofit", o:"CELEbration, UW CELE", d:"Talk, 2026"}
 }
};
