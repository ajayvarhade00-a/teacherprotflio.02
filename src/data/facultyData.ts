/**
 * CENTRAL EDITABLE FACULTY PORTFOLIO DATA
 * ---------------------------------------
 * Customize this single file to adapt the entire 8-page website
 * for any professor, lecturer, assistant professor, or researcher.
 *
 * NOTE: All names, institutions, projects, publications, DOIs, awards,
 * and contact details below are DEMO PLACEHOLDERS intended strictly
 * for template preview. Replace them with verified academic records
 * before publishing.
 */

export interface FacultyProfile {
  fullName: string;
  shortName: string;
  designation: string;
  department: string;
  institution: string;
  location: string;
  qualification: string;
  experienceYears: string;
  heroSummary: string;
  biographyParagraphs: string[];
  teachingPhilosophyQuote: string;
  teachingPhilosophyPillars: {
    number: string;
    title: string;
    description: string;
  }[];
  personalInterests: string[];
  email: string;
  phone: string;
  office: string;
  officeHours: string;
  addressLines: string[];
  mapConfig: {
    campusLabel: string;
    addressQuery: string;
    latitude: string;
    longitude: string;
    buildingNote: string;
  };
  socialLinks: {
    linkedin: string;
    googleScholar: string;
    orcid: string;
    researchGate: string;
    github: string;
  };
  images: {
    portrait: string;
    campus: string;
    researchLab: string;
    lectureHall: string;
    library: string;
  };
}

export interface StatItem {
  value: string;
  label: string;
  context: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  thesis?: string;
  honors?: string;
}

export interface CareerMilestone {
  year: string;
  title: string;
  organization: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  institution: string;
  department: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
}

export interface ResearchArea {
  number: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface ResearchProject {
  id: string;
  title: string;
  status: 'Ongoing' | 'Completed';
  role: string;
  fundingAgency: string;
  grantCode: string;
  period: string;
  summary: string;
  outcomes: string[];
  collaborators: string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  type: 'Journal' | 'Conference' | 'Book' | 'Book Chapter';
  venue: string;
  year: number;
  volume?: string;
  doi: string;
  externalUrl: string;
  citations: number;
  abstract: string;
  keywords: string[];
  featured?: boolean;
}

export interface Course {
  code: string;
  title: string;
  level: 'Undergraduate' | 'Graduate' | 'Doctoral Seminar';
  semester: string;
  credits: string;
  description: string;
  modules: string[];
  outcomes: string[];
}

export interface FeaturedLecture {
  title: string;
  event: string;
  format: string;
  year: string;
  audience: string;
  summary: string;
}

export interface TeachingResource {
  title: string;
  category: string;
  courseCode: string;
  format: string;
  description: string;
  previewNotes: string[];
}

export interface AwardItem {
  title: string;
  issuer: string;
  year: string;
  category: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  focus: string;
  summary: string;
}

export interface MembershipItem {
  organization: string;
  grade: string;
  period: string;
  role: string;
}

export interface WorkshopItem {
  title: string;
  organizer: string;
  role: 'Organizer' | 'Keynote Speaker' | 'Resource Person' | 'Participant';
  year: string;
  location: string;
}

export const facultyProfile: FacultyProfile = {
  fullName: 'Dr. Alex Johnson',
  shortName: 'Dr. Alex Johnson',
  designation: 'Associate Professor',
  department: 'Computer Science & Engineering',
  institution: 'ABC Institute of Technology',
  location: 'Sample Academic City, State',
  qualification: 'Ph.D. in Computer Science',
  experienceYears: '12+ Years',
  heroSummary:
    'Educator and researcher investigating interpretable artificial intelligence, dependable machine learning, and data-centric systems. Dedicated to rigorous mentorship, open scholarship, and bridging foundational theory with real-world engineering.',
  biographyParagraphs: [
    'Dr. Alex Johnson serves as an Associate Professor in the Department of Computer Science & Engineering at ABC Institute of Technology. With over twelve years of teaching, doctoral supervision, and applied research experience, their academic work focuses on making complex machine learning systems transparent, reliable, and equitable for high-stakes societal domains.',
    'Prior to joining ABC Institute of Technology, Dr. Johnson held postdoctoral and assistant faculty appointments at partner research institutions, where they led cross-disciplinary studies spanning healthcare analytics, scientific computing, and responsible AI governance. Their laboratory mentors undergraduate fellows, master’s researchers, and doctoral candidates from problem formulation through peer-reviewed publication.',
    'Beyond empirical research, Dr. Johnson contributes to curriculum modernization, accreditation reviews, and open educational courseware. This demo biography is structured as editable template copy—replace these paragraphs in src/data/facultyData.ts with an individual scholar’s verified record.',
  ],
  teachingPhilosophyQuote:
    'Clear thinking precedes capable engineering. When students derive the intuition behind an algorithm, they gain the judgment to question it, adapt it, and apply it responsibly.',
  teachingPhilosophyPillars: [
    {
      number: '01',
      title: 'Foundations Before Frameworks',
      description:
        'Every course anchors modern tooling in mathematical intuition, algorithmic trade-offs, and failure-mode analysis so knowledge outlasts shifting software stacks.',
    },
    {
      number: '02',
      title: 'Inquiry-Driven Laboratories',
      description:
        'Structured studio sessions replace rote recipes with reproducible experiments, ablation studies, and collaborative peer code critiques.',
    },
    {
      number: '03',
      title: 'Ethical & Societal Context',
      description:
        'Technical assignments explicitly weigh interpretability, privacy, energy efficiency, and stakeholder impact alongside benchmark accuracy.',
    },
  ],
  personalInterests: [
    'History of Computing & Scientific Instruments',
    'Open-Access Academic Publishing',
    'Architectural Photography',
    'Long-Distance Trail Running',
    'Classical Chamber Music',
    'Mentoring First-Generation Engineers',
  ],
  email: 'alex.johnson@abc-institute.edu',
  phone: '+1 (555) 010-2480',
  office: 'Academic Block C, Room 412',
  officeHours: 'Tuesdays & Thursdays, 2:00 PM – 4:00 PM (or by appointment)',
  addressLines: [
    'Department of Computer Science & Engineering',
    'ABC Institute of Technology',
    '100 University Avenue, Academic Block C',
    'Sample City, State 00000',
  ],
  mapConfig: {
    campusLabel: 'ABC Institute of Technology — Main Campus',
    addressQuery: 'University Avenue, Academic Campus',
    latitude: '00.0000° N',
    longitude: '00.0000° W',
    buildingNote: 'Academic Block C is adjacent to the Central Research Library courtyard, north entrance.',
  },
  socialLinks: {
    linkedin: 'https://linkedin.com',
    googleScholar: 'https://scholar.google.com',
    orcid: 'https://orcid.org',
    researchGate: 'https://researchgate.net',
    github: 'https://github.com',
  },
  images: {
    portrait: '/src/assets/images/faculty_portrait_1797959742171.jpg',
    campus: '/src/assets/images/university_campus_1797959743367.jpg',
    researchLab: '/src/assets/images/research_lab_ai_1797959741619.jpg',
    lectureHall: '/src/assets/images/academic_lecture_1797959742951.jpg',
    library: '/src/assets/images/library_archive_1797959742766.jpg',
  },
};

export const homeStats: StatItem[] = [
  {
    value: '12+',
    label: 'Years in Academia',
    context: 'Teaching & Research (Demo)',
  },
  {
    value: '48',
    label: 'Publications',
    context: 'Journals, Conferences & Books (Demo)',
  },
  {
    value: '06',
    label: 'Funded Projects',
    context: 'Institutional & Public Grants (Demo)',
  },
  {
    value: '1,800+',
    label: 'Students Mentored',
    context: 'UG, PG & Doctoral Scholars (Demo)',
  },
];

export const educationHistory: EducationItem[] = [
  {
    degree: 'Ph.D.',
    field: 'Computer Science (Machine Learning & Interpretability)',
    institution: 'Demo National University of Technology',
    period: '2011 – 2015',
    thesis: 'Placeholder Dissertation: Structured Uncertainty Estimation in High-Dimensional Predictive Models',
    honors: 'Demo Doctoral Research Fellowship',
  },
  {
    degree: 'M.S.',
    field: 'Computer Science & Data Engineering',
    institution: 'Sample State Institute of Science',
    period: '2009 – 2011',
    thesis: 'Placeholder Thesis: Distributed Graph Summarization for Large-Scale Sensor Streams',
    honors: 'Distinction in Graduate Coursework (Demo)',
  },
  {
    degree: 'B.Tech.',
    field: 'Computer Science & Engineering',
    institution: 'ABC College of Engineering (Demo)',
    period: '2005 – 2009',
    honors: 'First Class with Honors (Placeholder Record)',
  },
];

export const careerTimeline: CareerMilestone[] = [
  {
    year: '2021',
    title: 'Promoted to Associate Professor',
    organization: 'ABC Institute of Technology',
    description:
      'Appointed to lead the Intelligent Systems Research Group and chair the undergraduate AI curriculum modernization committee (demo milestone).',
  },
  {
    year: '2019',
    title: 'Established Applied Data Science Lab',
    organization: 'ABC Institute of Technology',
    description:
      'Launched a shared departmental laboratory supporting interdisciplinary capstone projects and graduate thesis work (demo milestone).',
  },
  {
    year: '2017',
    title: 'Joined as Assistant Professor',
    organization: 'ABC Institute of Technology',
    description:
      'Designed core modules in Machine Learning, Data Mining, and Statistical Methods while supervising initial master’s cohorts.',
  },
  {
    year: '2015',
    title: 'Postdoctoral Research Fellow',
    organization: 'Demo Institute for Computing Studies',
    description:
      'Conducted collaborative research on reliable inference for clinical and environmental time-series datasets.',
  },
  {
    year: '2012',
    title: 'Graduate Teaching Associate',
    organization: 'Demo National University of Technology',
    description:
      'Led laboratory tutorials and grading workshops for undergraduate algorithms and programming foundations.',
  },
];

export const experienceList: ExperienceItem[] = [
  {
    role: 'Associate Professor',
    institution: 'ABC Institute of Technology',
    department: 'Computer Science & Engineering',
    location: 'Sample Academic City',
    period: '2021 – Present',
    current: true,
    summary:
      'Leading graduate and undergraduate instruction, doctoral supervision, and sponsored research programs within the AI and Data Science specialization.',
    responsibilities: [
      'Faculty Coordinator for the Departmental Intelligent Systems Research Group (demo role).',
      'Chair of the Curriculum Review Panel overseeing AI, Machine Learning, and Ethics syllabi.',
      'Primary supervisor for 4 doctoral scholars and 12+ master’s thesis students annually.',
      'Editorial reviewer for peer-reviewed computing journals and international program committees.',
    ],
  },
  {
    role: 'Assistant Professor',
    institution: 'ABC Institute of Technology',
    department: 'Computer Science & Engineering',
    location: 'Sample Academic City',
    period: '2017 – 2021',
    summary:
      'Developed foundational machine learning coursework, initiated industry-academia capstone partnerships, and established open laboratory handbooks.',
    responsibilities: [
      'Designed and delivered 4 core undergraduate and postgraduate courses per academic year.',
      'Coordinated annual technical symposia and faculty development workshops (demo).',
      'Served on departmental examination, laboratory procurement, and academic advising boards.',
    ],
  },
  {
    role: 'Postdoctoral Research Fellow',
    institution: 'Demo Institute for Computing Studies',
    department: 'Center for Data & Decision Sciences',
    location: 'Sample Research Park',
    period: '2015 – 2017',
    summary:
      'Executed collaborative modeling projects combining statistical guarantees with scalable deep learning architectures.',
    responsibilities: [
      'Co-authored multi-institutional grant proposals and technical research reports.',
      'Mentored visiting summer interns and undergraduate research scholars.',
      'Maintained reproducible experimental benchmarks and open-source evaluation suites.',
    ],
  },
  {
    role: 'Visiting Lecturer (Adjunct)',
    institution: 'Sample Metropolitan University',
    department: 'School of Information Systems',
    location: 'Sample City',
    period: '2014 – 2015',
    summary:
      'Delivered evening graduate seminars on applied statistical learning and reproducible research practices.',
    responsibilities: [
      'Prepared lecture notes, problem sets, and applied case studies for working professionals.',
      'Supervised capstone analytics projects with regional civic organizations (demo).',
    ],
  },
];

export const partnerInstitutions: string[] = [
  'ABC Institute of Technology (Demo)',
  'Demo Institute for Computing Studies',
  'Sample State Institute of Science',
  'Demo National University of Technology',
  'Sample Metropolitan University',
];

export const administrativeResponsibilities: {
  title: string;
  scope: string;
  period: string;
  description: string;
}[] = [
  {
    title: 'Board of Studies Member',
    scope: 'Curriculum & Accreditation',
    period: '2021 – Present',
    description: 'Guides syllabus updates, outcome-based assessment rubrics, and elective tracks in AI & Data Science.',
  },
  {
    title: 'Faculty Advisor — Computing Society',
    scope: 'Student Mentorship',
    period: '2019 – Present',
    description: 'Advises student-led reading groups, coding clinics, and undergraduate research poster sessions.',
  },
  {
    title: 'Research Ethics Committee Liaison',
    scope: 'Academic Governance',
    period: '2022 – Present',
    description: 'Reviews data stewardship plans, consent procedures, and responsible deployment checklists for student studies.',
  },
  {
    title: 'Department Library Representative',
    scope: 'Scholarly Resources',
    period: '2018 – 2022',
    description: 'Curated annual journal acquisitions, textbook editions, and digital archive subscriptions.',
  },
];

export const researchAreas: ResearchArea[] = [
  {
    number: '01',
    title: 'Artificial Intelligence & Interpretable Models',
    summary:
      'Designing transparent inference mechanisms that provide human-verifiable explanations alongside calibrated confidence estimates.',
    topics: ['Explainable AI', 'Calibrated Uncertainty', 'Human-in-the-Loop Decisions', 'Model Auditing'],
  },
  {
    number: '02',
    title: 'Machine Learning for Structured & Temporal Data',
    summary:
      'Developing data-efficient learning algorithms tailored to irregular time series, relational graphs, and resource-constrained environments.',
    topics: ['Temporal Representation', 'Graph Neural Networks', 'Low-Resource Adaptation', 'Robust Generalization'],
  },
  {
    number: '03',
    title: 'Data Science & Responsible Computing',
    summary:
      'Establishing reproducible evaluation protocols, privacy-preserving analytics pipelines, and fairness diagnostics for public-interest datasets.',
    topics: ['Fairness Evaluation', 'Privacy-Preserving Analytics', 'Reproducible Benchmarks', 'Data Governance'],
  },
];

export const researchProjects: ResearchProject[] = [
  {
    id: 'proj-01',
    title: 'Calibrated Decision Support for Regional Environmental Monitoring',
    status: 'Ongoing',
    role: 'Principal Investigator',
    fundingAgency: 'Demo National Science Foundation (Placeholder)',
    grantCode: 'DEMO-GR-2024-118',
    period: '2024 – 2027',
    summary:
      'Developing lightweight spatiotemporal forecasting models that communicate predictive uncertainty clearly to municipal planners and environmental engineers.',
    outcomes: [
      'Open-source benchmark suite for sensor drift detection (demo deliverable)',
      'Two submitted journal manuscripts under peer review (placeholder)',
      'Graduate fellowship support for two doctoral researchers',
    ],
    collaborators: ['Dept. of Civil Engineering (Demo)', 'Sample Environmental Lab'],
  },
  {
    id: 'proj-02',
    title: 'Auditability Frameworks for Academic Learning Analytics',
    status: 'Ongoing',
    role: 'Co-Principal Investigator',
    fundingAgency: 'ABC Institute Internal Seed Grant (Demo)',
    grantCode: 'ABC-SEED-2025-04',
    period: '2025 – 2026',
    summary:
      'Investigating privacy-respecting early feedback models that support student retention without exposing sensitive personal learning records.',
    outcomes: [
      'Institutional data governance rubric draft for pilot courses',
      'Workshop report presented at the Faculty Teaching Colloquium (demo)',
    ],
    collaborators: ['Center for Teaching Excellence (Demo)', 'Sample EdTech Working Group'],
  },
  {
    id: 'proj-03',
    title: 'Energy-Aware Compression for Edge Machine Learning Systems',
    status: 'Completed',
    role: 'Principal Investigator',
    fundingAgency: 'Demo Engineering Research Council (Placeholder)',
    grantCode: 'DEMO-ERC-2021-072',
    period: '2021 – 2024',
    summary:
      'Evaluated structured pruning and quantization trade-offs for embedded inference devices operating under strict thermal and power envelopes.',
    outcomes: [
      'Four peer-reviewed demonstration papers (placeholder records)',
      'Reusable hardware benchmarking curriculum module adopted in CS-412',
      'Graduated three master’s theses on efficient neural architectures',
    ],
    collaborators: ['Embedded Systems Laboratory (Demo)', 'Sample Microelectronics Group'],
  },
  {
    id: 'proj-04',
    title: 'Multivariate Missing-Data Imputation in Clinical Archives',
    status: 'Completed',
    role: 'Research Lead',
    fundingAgency: 'Demo Collaborative Health Initiative (Placeholder)',
    grantCode: 'DEMO-CHI-2018-019',
    period: '2018 – 2021',
    summary:
      'Formulated uncertainty-preserving imputation methods for longitudinal observational records containing systematic measurement gaps.',
    outcomes: [
      'Published methodological review and synthetic validation toolkit (demo)',
      'Adopted as an illustrative case study in postgraduate data science coursework',
    ],
    collaborators: ['School of Public Health (Demo)', 'Sample Biostatistics Unit'],
  },
];

export const collaborations: {
  partner: string;
  type: string;
  focus: string;
}[] = [
  {
    partner: 'Center for Sustainable Infrastructure (Demo)',
    type: 'Interdisciplinary University Unit',
    focus: 'Spatiotemporal sensor modeling and energy-aware monitoring.',
  },
  {
    partner: 'Sample Open Science Collective',
    type: 'Academic Research Network',
    focus: 'Reproducibility guidelines and shared benchmark repositories.',
  },
  {
    partner: 'Demo Regional Hospital Analytics Group',
    type: 'Clinical Research Partner',
    focus: 'De-identified longitudinal modeling and model calibration audits.',
  },
  {
    partner: 'Applied Computing Industry Forum (Demo)',
    type: 'Industry Advisory Liaison',
    focus: 'Student capstone mentorship and seminar lecture exchange.',
  },
];

export const publications: Publication[] = [
  {
    id: 'pub-2025-01',
    title: 'Human-Verifiable Uncertainty Calibration for Non-Stationary Sensor Streams',
    authors: 'A. Johnson, M. Patel (Demo), R. Chen (Demo)',
    type: 'Journal',
    venue: 'Journal of Applied Intelligent Systems (Demo Venue)',
    year: 2025,
    volume: 'Vol. 18, Issue 2, pp. 114–132',
    doi: '10.1000/demo-portfolio-2025-01',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2025-01',
    citations: 18,
    featured: true,
    abstract:
      'Placeholder abstract: This study proposes a lightweight post-hoc calibration procedure designed for streaming environmental telemetry experiencing seasonal covariate shift. Experiments across synthetic and archival benchmarks illustrate consistent improvements in reliability diagrams with modest computational overhead.',
    keywords: ['Uncertainty Calibration', 'Time Series', 'Explainable AI'],
  },
  {
    id: 'pub-2024-01',
    title: 'Structured Attribution Audits for Tabular Decision Pipelines in Higher Education',
    authors: 'A. Johnson, S. Morales (Demo)',
    type: 'Conference',
    venue: 'Proceedings of the International Conference on Data-Centric Engineering (Demo)',
    year: 2024,
    volume: 'pp. 402–411',
    doi: '10.1000/demo-portfolio-2024-01',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2024-01',
    citations: 24,
    featured: true,
    abstract:
      'Placeholder abstract: We evaluate how feature-attribution methods behave under correlated academic indicators and propose an auditing checklist that helps faculty reviewers distinguish genuine signals from proxy artifacts before deploying predictive support tools.',
    keywords: ['Responsible AI', 'Learning Analytics', 'Fairness'],
  },
  {
    id: 'pub-2024-02',
    title: 'Foundations of Reliable Machine Learning: Theory, Practice, and Evaluation',
    authors: 'A. Johnson, K. Takahashi (Demo)',
    type: 'Book',
    venue: 'Academic Press Demo Series (Placeholder Edition)',
    year: 2024,
    volume: 'ISBN 978-0-0000-0000-0 (Demo)',
    doi: '10.1000/demo-portfolio-2024-book',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2024-book',
    citations: 42,
    featured: true,
    abstract:
      'Placeholder synopsis: A graduate-level textbook organizing statistical learning, calibration, interpretability, and reproducible experiment design into a cohesive two-semester course sequence with worked exercises and lab notebooks.',
    keywords: ['Textbook', 'Machine Learning', 'Reproducibility'],
  },
  {
    id: 'pub-2023-01',
    title: 'Quantization-Aware Regularization for Low-Power Edge Classifiers',
    authors: 'L. Gomez (Demo), A. Johnson, D. Okafor (Demo)',
    type: 'Journal',
    venue: 'Transactions on Embedded Computing & AI (Demo Venue)',
    year: 2023,
    volume: 'Vol. 9, Issue 4, pp. 251–269',
    doi: '10.1000/demo-portfolio-2023-01',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2023-01',
    citations: 31,
    abstract:
      'Placeholder abstract: We analyze regularization terms that preserve class-boundary stability under 8-bit integer quantization, enabling predictable inference accuracy on battery-powered microcontrollers.',
    keywords: ['Edge AI', 'Model Compression', 'Optimization'],
  },
  {
    id: 'pub-2023-02',
    title: 'Designing Reproducible Coursework Repositories for Undergraduate AI Labs',
    authors: 'A. Johnson',
    type: 'Conference',
    venue: 'Symposium on Computing Education & Pedagogy (Demo)',
    year: 2023,
    volume: 'pp. 88–95',
    doi: '10.1000/demo-portfolio-2023-02',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2023-02',
    citations: 14,
    abstract:
      'Placeholder abstract: Summarizes three years of classroom experience integrating lightweight version control, automated sanity checks, and structured lab reflection memos in undergraduate machine learning courses.',
    keywords: ['Computing Education', 'Pedagogy', 'Open Courseware'],
  },
  {
    id: 'pub-2022-01',
    title: 'Governance Patterns for Privacy-Preserving Institutional Data Sharing',
    authors: 'A. Johnson, H. Lindholm (Demo)',
    type: 'Book Chapter',
    venue: 'Handbook of Modern Data Stewardship, Ch. 7 (Demo Publisher)',
    year: 2022,
    volume: 'pp. 165–194',
    doi: '10.1000/demo-portfolio-2022-ch7',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2022-ch7',
    citations: 27,
    abstract:
      'Placeholder abstract: Reviews technical and organizational safeguards—including synthetic release testing and tiered data access agreements—that allow public institutions to support scholarly inquiry while protecting individual confidentiality.',
    keywords: ['Data Governance', 'Privacy', 'Policy'],
  },
  {
    id: 'pub-2021-01',
    title: 'Uncertainty-Aware Imputation for Irregularly Sampled Longitudinal Records',
    authors: 'A. Johnson, P. Nair (Demo), E. Brooks (Demo)',
    type: 'Journal',
    venue: 'International Review of Statistical Learning (Demo Venue)',
    year: 2021,
    volume: 'Vol. 14, Issue 1, pp. 42–67',
    doi: '10.1000/demo-portfolio-2021-01',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2021-01',
    citations: 53,
    abstract:
      'Placeholder abstract: Demonstrates that propagating imputation variance directly into downstream classifiers mitigates overconfident misclassifications when observation intervals are uneven.',
    keywords: ['Missing Data', 'Statistical Learning', 'Longitudinal Analysis'],
  },
  {
    id: 'pub-2020-01',
    title: 'Evaluating Graph Summarization Methods Under Streaming Memory Constraints',
    authors: 'R. Silva (Demo), A. Johnson',
    type: 'Conference',
    venue: 'International Workshop on Scalable Data Systems (Demo)',
    year: 2020,
    volume: 'pp. 210–218',
    doi: '10.1000/demo-portfolio-2020-01',
    externalUrl: 'https://doi.org/10.1000/demo-portfolio-2020-01',
    citations: 19,
    abstract:
      'Placeholder abstract: Compares sketch-based and community-preserving summarization algorithms on dynamic interaction graphs under bounded memory budgets.',
    keywords: ['Graph Mining', 'Streaming Algorithms', 'Scalability'],
  },
];

export const courses: Course[] = [
  {
    code: 'CS-304',
    title: 'Machine Learning Foundations',
    level: 'Undergraduate',
    semester: 'Autumn Semester',
    credits: '4 Credits',
    description:
      'Core introduction to supervised, unsupervised, and probabilistic learning methods with emphasis on mathematical derivation and empirical validation.',
    modules: [
      'Linear & Generalized Linear Models',
      'Decision Trees, Ensembles & Bias–Variance',
      'Neural Networks & Backpropagation Mechanics',
      'Model Evaluation, Calibration & Error Analysis',
    ],
    outcomes: [
      'Implement core estimators from first principles.',
      'Design fair, leakage-free experimental benchmarks.',
      'Communicate model limitations to non-technical audiences.',
    ],
  },
  {
    code: 'CS-208',
    title: 'Design & Analysis of Algorithms',
    level: 'Undergraduate',
    semester: 'Spring Semester',
    credits: '4 Credits',
    description:
      'Systematic study of asymptotic complexity, divide-and-conquer, dynamic programming, greedy strategies, and graph optimization algorithms.',
    modules: [
      'Recurrence Relations & Amortized Analysis',
      'Shortest Paths & Network Flow Foundations',
      'Dynamic Programming on Sequences & Trees',
      'NP-Completeness & Approximation Heuristics',
    ],
    outcomes: [
      'Prove correctness and worst-case runtime bounds.',
      'Select suitable data structures for large-scale workloads.',
    ],
  },
  {
    code: 'CS-612',
    title: 'Interpretable & Responsible AI',
    level: 'Graduate',
    semester: 'Autumn Semester',
    credits: '3 Credits',
    description:
      'Seminar and project course exploring explanation techniques, algorithmic fairness metrics, uncertainty quantification, and regulatory readiness.',
    modules: [
      'Intrinsic vs. Post-Hoc Explainability',
      'Distribution Shift & Conformal Prediction',
      'Group Fairness Definitions & Impossibility Results',
      'Model Cards, Auditing & Case Studies',
    ],
    outcomes: [
      'Conduct structured reliability audits on trained models.',
      'Author a conference-style empirical evaluation report.',
    ],
  },
  {
    code: 'CS-640',
    title: 'Applied Data Science Systems',
    level: 'Graduate',
    semester: 'Spring Semester',
    credits: '3 Credits',
    description:
      'End-to-end engineering of analytical workflows covering data curation, reproducible pipelines, statistical inference, and communication.',
    modules: [
      'Schema Design & Exploratory Data Auditing',
      'Missingness Mechanisms & Imputation Design',
      'Temporal Cross-Validation & Monitoring',
      'Reproducible Research Packaging & Ethics',
    ],
    outcomes: [
      'Architect transparent, repeatable data science pipelines.',
      'Present quantitative evidence with clear uncertainty bounds.',
    ],
  },
  {
    code: 'CS-801',
    title: 'Doctoral Reading Seminar: Trustworthy Computing',
    level: 'Doctoral Seminar',
    semester: 'Annual Rotation',
    credits: '2 Credits',
    description:
      'Intensive paper-reading colloquium critically examining recent literature in dependable machine learning, robustness, and scientific AI.',
    modules: [
      'Structured Literature Critique Protocols',
      'Replication & Ablation Study Design',
      'Peer Review Simulation & Editorial Writing',
    ],
    outcomes: [
      'Identify open research gaps with rigorous precision.',
      'Deliver clear, constructive technical seminar critiques.',
    ],
  },
];

export const teachingResources: TeachingResource[] = [
  {
    title: 'Course Syllabus & Reading List — Machine Learning Foundations',
    category: 'Syllabus Summary',
    courseCode: 'CS-304',
    format: 'Structured Guide',
    description: 'Week-by-week lecture schedule, textbook chapters, grading rubric, and laboratory integrity guidelines.',
    previewNotes: [
      'Weeks 1–3: Probability review, linear regression, and gradient descent.',
      'Weeks 4–7: Classification, regularization, kernels, and ensemble methods.',
      'Weeks 8–11: Representation learning, clustering, and dimensionality reduction.',
      'Weeks 12–14: Calibration, ethical impact memo, and capstone presentations.',
    ],
  },
  {
    title: 'Reproducible Research & Experiment Checklist',
    category: 'Laboratory Handbook',
    courseCode: 'CS-612 / CS-640',
    format: 'Checklist',
    description: 'A practical worksheet guiding graduate students through seed control, data splits, ablation documentation, and citation hygiene.',
    previewNotes: [
      'Lock raw dataset checksums and preprocessing scripts before tuning.',
      'Report variance across multiple random seeds and held-out splits.',
      'Document baseline hyperparameters alongside final proposed settings.',
      'Include a concise limitations section detailing known failure cases.',
    ],
  },
  {
    title: 'Academic Writing & Literature Review Guide',
    category: 'Mentorship Note',
    courseCode: 'CS-801',
    format: 'Guide',
    description: 'Concise framework for framing thesis chapters, structuring related-work matrices, and responding thoughtfully to peer reviewers.',
    previewNotes: [
      'Organize related literature by methodological trade-offs rather than chronology alone.',
      'Lead every paragraph with its analytical claim before citing supporting studies.',
      'Maintain a polite, evidence-backed response matrix for every revision round.',
    ],
  },
];

export const featuredLectures: FeaturedLecture[] = [
  {
    title: 'Beyond Accuracy: Communicating Uncertainty in Real-World AI',
    event: 'Annual Engineering Faculty Colloquium (Demo)',
    format: 'Invited Lecture',
    year: '2025',
    audience: 'Faculty & Graduate Scholars',
    summary: 'Examined why point predictions fail in high-stakes planning and demonstrated visual calibration tools accessible to domain experts.',
  },
  {
    title: 'Teaching Machine Learning in an Era of Rapid Tooling Change',
    event: 'Regional Computing Pedagogy Workshop (Demo)',
    format: 'Keynote Address',
    year: '2024',
    audience: 'College Lecturers & Curriculum Leads',
    summary: 'Shared classroom strategies that keep courses anchored in mathematical reasoning, empirical skepticism, and clear writing.',
  },
  {
    title: 'Reproducible Data Pipelines for Interdisciplinary Teams',
    event: 'Summer School on Scientific Computing (Demo)',
    format: 'Tutorial Session',
    year: '2023',
    audience: 'Master’s & Ph.D. Researchers',
    summary: 'Hands-on session covering structured repositories, automated validation checks, and archival documentation.',
  },
];

export const awards: AwardItem[] = [
  {
    title: 'Excellence in Undergraduate Teaching Award (Demo)',
    issuer: 'ABC Institute of Technology',
    year: '2024',
    category: 'Teaching Recognition',
    description:
      'Placeholder recognition honoring innovative laboratory pedagogy, clarity in foundational courses, and sustained student mentorship.',
  },
  {
    title: 'Best Paper Runner-Up — Demo Data-Centric Engineering Track',
    issuer: 'International Conference on Data-Centric Engineering (Demo)',
    year: '2024',
    category: 'Research Award',
    description:
      'Placeholder citation recognizing empirical rigor in auditing feature-attribution tools for academic analytics.',
  },
  {
    title: 'Young Faculty Research Commendation (Demo)',
    issuer: 'Sample State Engineering Council',
    year: '2020',
    category: 'Research Recognition',
    description:
      'Placeholder award acknowledging early-career contributions to interpretable modeling and open educational resources.',
  },
  {
    title: 'Doctoral Dissertation Fellowship (Demo)',
    issuer: 'Demo National University of Technology',
    year: '2014',
    category: 'Fellowship',
    description:
      'Placeholder competitive fellowship supporting final-year doctoral research in statistical learning.',
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'cert-01',
    title: 'Certificate in University Teaching & Outcome-Based Assessment',
    issuer: 'Center for Academic Leadership (Demo)',
    year: '2023',
    credentialId: 'DEMO-CAL-2023-419',
    focus: 'Higher Education Pedagogy',
    summary: 'Placeholder credential covering curriculum alignment, rubric design, active seminar facilitation, and inclusive classroom practices.',
  },
  {
    id: 'cert-02',
    title: 'Responsible AI & Data Governance Executive Program',
    issuer: 'Sample Computing Policy Institute (Demo)',
    year: '2022',
    credentialId: 'DEMO-CPI-2022-088',
    focus: 'AI Ethics & Policy',
    summary: 'Placeholder program exploring algorithmic auditing, documentation standards, risk framing, and privacy safeguards.',
  },
  {
    id: 'cert-03',
    title: 'Research Data Stewardship & Open Scholarship Workshop',
    issuer: 'Demo Open Science Consortium',
    year: '2021',
    credentialId: 'DEMO-OSC-2021-304',
    focus: 'Open Science',
    summary: 'Placeholder certification focused on FAIR data principles, long-term archival metadata, and reproducible code publication.',
  },
  {
    id: 'cert-04',
    title: 'Faculty Development Program: Modern Cloud & HPC Workflows',
    issuer: 'ABC Institute of Technology (Demo)',
    year: '2020',
    credentialId: 'DEMO-FDP-2020-112',
    focus: 'Scientific Computing',
    summary: 'Placeholder intensive program on reproducible containers, batch job scheduling, and scalable research infrastructure.',
  },
];

export const memberships: MembershipItem[] = [
  {
    organization: 'Association for Computing Machinery (Demo Listing)',
    grade: 'Senior Member (Placeholder)',
    period: '2016 – Present',
    role: 'Member, Special Interest Group on AI',
  },
  {
    organization: 'Institute of Electrical & Electronics Engineers (Demo Listing)',
    grade: 'Member (Placeholder)',
    period: '2015 – Present',
    role: 'Computer Society Reviewer',
  },
  {
    organization: 'Society for Computing Education (Demo Listing)',
    grade: 'Academic Member (Placeholder)',
    period: '2019 – Present',
    role: 'Curriculum Working Group Contributor',
  },
];

export const workshops: WorkshopItem[] = [
  {
    title: 'Faculty Development Program on Interpretable Machine Learning',
    organizer: 'ABC Institute of Technology (Demo)',
    role: 'Organizer',
    year: '2025',
    location: 'Sample Academic City',
  },
  {
    title: 'Regional Conference on Applied Data Systems',
    organizer: 'Sample State University Consortium (Demo)',
    role: 'Keynote Speaker',
    year: '2024',
    location: 'Sample Metro Center',
  },
  {
    title: 'National Workshop on Outcome-Based Engineering Curricula',
    organizer: 'Demo Engineering Education Forum',
    role: 'Resource Person',
    year: '2023',
    location: 'Virtual & On-Campus',
  },
  {
    title: 'Summer Colloquium on Privacy-Preserving Analytics',
    organizer: 'Demo Institute for Computing Studies',
    role: 'Participant',
    year: '2022',
    location: 'Sample Research Park',
  },
  {
    title: 'Symposium on Reproducible Computing Research',
    organizer: 'Sample Open Science Collective (Demo)',
    role: 'Resource Person',
    year: '2021',
    location: 'Virtual',
  },
];
