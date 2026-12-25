export type RoleId =
  | 'all'
  | 'ai-ml'
  | 'genai-agents'
  | 'sde-fullstack'
  | 'data-analytics'
  | 'qa-cloud-auto';

export interface RoleLens {
  id: RoleId;
  label: string;
  shortLabel: string;
  targetTitles: string[];
  summary: string;
  priorityFocus: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  roleTitle: string;
  category:
    | 'Selected Role'
    | 'Internship'
    | 'Summer Internship Programme'
    | 'Virtual Internship / Training Program'
    | 'Technical Training Program';
  period: string;
  trackNote?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  roles: RoleId[];
}

export interface CaseStudy {
  problemStatement: string;
  whyNeeded: string;
  individualContribution: string[];
  architectureSteps: {
    stage: string;
    detail: string;
  }[];
  implementationDetails: string[];
  challengesAndDebugging: string[];
  resultsAndLimitations: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  status: string;
  shortProblem: string;
  description: string;
  technologies: string[];
  roles: RoleId[];
  githubUrl?: string;
  githubNote: string;
  screenshotUrl?: string;
  screenshotAlt?: string;
  previewKind:
    | 'nutrition'
    | 'coding-agent'
    | 'threat'
    | 'taskflow'
    | 'food-rescue'
    | 'rfq'
    | 'onboarding'
    | 'nova';
  caseStudy: CaseStudy;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  roles: RoleId[];
}

export interface LeadershipItem {
  id: string;
  title: string;
  type: string;
  description: string;
}

export interface CertificationCategory {
  id: string;
  category: string;
  items: {
    name: string;
    issuer: string;
    details: string;
  }[];
}

export const PROFILE = {
  name: 'Teju Priya Kukkala',
  monogram: 'TP',
  heroLabel: "HELLO, WORLD. I'M",
  heroHeadline: 'Building Intelligent Solutions Through Technology.',
  heroSupporting:
    'Exploring the intersection of Artificial Intelligence, Software Engineering, Generative AI, Data and modern application development.',
  positioningTitle:
    'AI & Software Engineer | Generative AI | Machine Learning | Full-Stack Development | Data & Automation',
  domains: [
    'AI & Machine Learning',
    'Generative AI',
    'Software Engineering',
    'Full-Stack Development',
    'Data & Automation',
  ],
  location: 'Hyderabad, Telangana, India',
  degree: 'B.Tech – Artificial Intelligence and Machine Learning',
  email: 'tejupriyakukkala@gmail.com',
  portfolioUrl: 'https://portfolio-phi-henna-53.vercel.app',
  linkedinUrl: 'https://www.linkedin.com/in/tejupriya/',
  githubUrl: 'https://github.com/tejupriyakukkala-creator',
  resumeFile: './Teju_Priya_Kukkala_Resume.pdf',
  photoUrl: './images/teju-priya.jpg',
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: 'all',
    label: 'All Disciplines',
    shortLabel: 'All Roles',
    targetTitles: [
      'AI / ML Engineer',
      'Generative & Agentic AI Engineer',
      'Software Development Engineer (SDE)',
      'Full-Stack / Backend Developer',
      'Data Engineer / Analyst',
      'QA / SDET & Cloud Entry',
    ],
    summary:
      'Complete multi-disciplinary engineering portfolio uniting practical AI/agentic systems, full-stack web engineering, backend APIs, data pipelines, and software quality workflows.',
    priorityFocus: [
      'End-to-end systems from data retrieval & ML models to APIs and UI',
      'Verified internship experience distinguished accurately from training programs',
      'Deep-dive technical case studies for every featured project',
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML Engineer & Research Intern',
    shortLabel: 'AI / ML',
    targetTitles: ['AI Engineer', 'ML Engineer', 'AI Research Intern'],
    summary:
      'Highlighting machine learning experimentation, anomaly detection, retrieval-augmented generation, vector indexing, and research-track internships.',
    priorityFocus: [
      'Machine Learning Internship at FlyRank.ai & IIT Ropar Vicharanashala Lab (VINS Track)',
      'Behavioral anomaly modeling & RAG knowledge retrieval architectures',
      'Python ML stack, feature engineering, and vector similarity search',
    ],
  },
  {
    id: 'genai-agents',
    label: 'Generative AI & Agentic AI',
    shortLabel: 'GenAI & Agents',
    targetTitles: [
      'Generative AI Engineer',
      'Agentic AI Engineer',
      'AI Platform Engineer',
    ],
    summary:
      'Highlighting multi-step agent loops, Execute–Observe–Self-Correct coding agents, RAG pipelines with watsonx.ai/Granite, and agent operating system concepts.',
    priorityFocus: [
      'Self-Correcting AI Coding Agent workflow from SkillAudit.ai internship',
      'RAG & multi-agent orchestration using LangFlow, FAISS/ChromaDB, and Granite',
      'Structured tool execution, observation parsing, and iterative repair loops',
    ],
  },
  {
    id: 'sde-fullstack',
    label: 'Software / Full-Stack / Backend SDE',
    shortLabel: 'SDE & Full-Stack',
    targetTitles: [
      'Software Development Engineer (SDE)',
      'Full-Stack Developer',
      'Backend Developer',
    ],
    summary:
      'Highlighting production-minded web architecture, RESTful FastAPI & Express services, JWT/RBAC security, TypeScript React applications, and clean debugging.',
    priorityFocus: [
      'Selected FDE Intern at Ziro.digital & Full-Stack MERN / React + TypeScript builds',
      'FastAPI marketplace APIs, relational/document schemas, and role-based approval flows',
      'Modular code organization, validation, and end-to-end state management',
    ],
  },
  {
    id: 'data-analytics',
    label: 'Data Engineer & Data Analyst',
    shortLabel: 'Data & Analytics',
    targetTitles: ['Data Engineer', 'Data Analyst'],
    summary:
      'Highlighting data ingestion, endpoint telemetry aggregation, vector/relational data pipelines, SOC dashboards, and structured reporting workflows.',
    priorityFocus: [
      'Endpoint behavioral telemetry analysis & Excel/SOC reporting in Python',
      'Surplus food matching data models, ETL pipelines, and API data flows',
      'Document chunking, embedding pipelines, and structured retrieval indexing',
    ],
  },
  {
    id: 'qa-cloud-auto',
    label: 'QA / SDET, Automation & Cloud',
    shortLabel: 'QA / Auto / Cloud',
    targetTitles: [
      'QA Engineer / SDET',
      'Automation Engineer',
      'Cloud / DevOps Entry-Level',
    ],
    summary:
      'Highlighting automated execution-observation verification loops, systematic debugging, role-based workflow validation, and Azure/IBM Cloud technical training.',
    priorityFocus: [
      'Automated Execute–Observe–Self-Correct test & verification loops (SkillAudit.ai)',
      'API schema validation with Pydantic, auth/RBAC edge-case verification',
      'Azure AICTE & IBM Cloud foundational deployment and cloud service workflows',
    ],
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Practical AI & Intelligent Agents',
    detail:
      'Builds grounded RAG systems and multi-step agentic workflows that execute tools, observe outputs, and self-correct rather than relying on single-shot prompts.',
  },
  {
    title: 'Backend Services & Full-Stack Apps',
    detail:
      'Develops structured REST APIs in Python/FastAPI and Node.js/Express alongside responsive React + TypeScript interfaces and MongoDB/SQL persistence.',
  },
  {
    title: 'ML, Data & Retrieval Systems',
    detail:
      'Works across data preprocessing, behavioral anomaly detection, vector databases (FAISS/ChromaDB), and analytical reporting pipelines.',
  },
  {
    title: 'Automation & AI-Assisted Workflows',
    detail:
      'Explores developer automation, multi-file code-repair loops, and agent orchestration architectures that reduce repetitive engineering friction.',
  },
  {
    title: 'Debugging, Testing & Delivery',
    detail:
      'Approaches software development systematically—tracing execution logs, validating API contracts, handling auth/RBAC edge cases, and iterating cleanly.',
  },
  {
    title: 'Continuous Implementation',
    detail:
      'Consolidates academic foundations in AI & ML with real internships, hackathons, and technical programs into durable, inspectable engineering work.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ziro-digital',
    organization: 'Ziro.digital',
    roleTitle: 'FDE Intern (Forward Deployed Engineer)',
    category: 'Selected Role',
    period: 'Selected · Onboarding & Active Track',
    trackNote: 'Selected role — onboarding and engineering deliverables progressing',
    description:
      'Selected for the Forward Deployed Engineer (FDE) Intern role, bridging applied software engineering, client-facing technical problem solving, and practical system delivery.',
    highlights: [
      'Selected through technical evaluation for an engineering-focused forward deployed track.',
      'Preparing onboarding foundations across full-stack integration, APIs, and applied AI workflows.',
      'Portfolio will be updated with concrete project deliverables as work progresses.',
    ],
    technologies: ['Software Engineering', 'Applied AI', 'APIs', 'System Integration'],
    roles: ['all', 'sde-fullstack', 'genai-agents', 'ai-ml', 'qa-cloud-auto'],
  },
  {
    id: 'skillaudit-ai',
    organization: 'SkillAudit.ai',
    roleTitle: 'AI Coding Agent Intern',
    category: 'Internship',
    period: 'Internship Experience',
    description:
      'Worked on autonomous coding-agent workflows centered on the Execute–Observe–Self-Correct paradigm for multi-file software engineering tasks.',
    highlights: [
      'Designed and tested iterative Execute–Observe–Self-Correct loops that run generated code, capture runtime/test diagnostics, and refine patches.',
      'Handled multi-file editing context so changes remain coherent across modules rather than isolated snippets.',
      'Evaluated failure modes in tool invocation, parsing error traces, and bounded retry logic.',
    ],
    technologies: ['Python', 'AI Coding Agents', 'Execute–Observe–Self-Correct', 'Debugging', 'Multi-File Workflows'],
    roles: ['all', 'genai-agents', 'ai-ml', 'sde-fullstack', 'qa-cloud-auto'],
  },
  {
    id: 'flyrank-ai',
    organization: 'FlyRank.ai',
    roleTitle: 'Machine Learning Intern',
    category: 'Internship',
    period: 'Internship Experience',
    description:
      'Completed a Machine Learning internship focused on applying data preparation, modeling workflows, and practical ML experimentation.',
    highlights: [
      'Worked on structured ML pipelines including dataset cleaning, feature preparation, and model evaluation workflows.',
      'Translated ML concepts into reproducible Python scripts and structured analytical outputs.',
      'Collaborated on iterative improvements based on observed model behavior and edge cases.',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Processing', 'Model Evaluation'],
    roles: ['all', 'ai-ml', 'data-analytics'],
  },
  {
    id: 'iit-ropar',
    organization: 'IIT Ropar – Vicharanashala Lab',
    roleTitle: 'Summer Internship Programme — VINS Online Track',
    category: 'Summer Internship Programme',
    period: 'Summer Programme',
    description:
      'Participated in the Vicharanashala Lab Summer Internship Programme under the VINS Online Track at IIT Ropar, strengthening foundational AI/ML and research-oriented engineering discipline.',
    highlights: [
      'Engaged in structured technical sessions and guided problem-solving within a research-lab track.',
      'Practiced translating theoretical algorithmic and ML principles into clean implementation exercises.',
    ],
    technologies: ['AI/ML Foundations', 'Research Methodology', 'Python', 'Problem Solving'],
    roles: ['all', 'ai-ml', 'data-analytics'],
  },
  {
    id: 'infosys-springboard',
    organization: 'Infosys Springboard VI 7.0',
    roleTitle: 'AI-Powered Insider Threat Detection & Behavioral Security Intelligence',
    category: 'Virtual Internship / Training Program',
    period: 'Cohort 7.0 Program',
    trackNote: 'Project-based virtual internship / training cohort',
    description:
      'Built an AI-Powered Insider Threat Detection and Behavioral Security Intelligence Platform combining Python-based endpoint monitoring, anomaly analytics, a SOC dashboard, and structured Excel reporting.',
    highlights: [
      'Implemented Python telemetry collection and behavioral feature extraction for user/endpoint activity patterns.',
      'Integrated anomaly scoring logic with a SOC-style visualization dashboard for analyst triage.',
      'Automated structured Excel report exports to document flagged behavioral events cleanly.',
    ],
    technologies: ['Python', 'Behavioral Analytics', 'Scikit-learn', 'SOC Dashboard', 'Excel Reporting'],
    roles: ['all', 'ai-ml', 'data-analytics', 'qa-cloud-auto'],
  },
  {
    id: 'ibm-skillsbuild',
    organization: 'IBM SkillsBuild / Edunet Foundation',
    roleTitle: 'AI & Cloud Technologies Trainee (Agentic AI & watsonx)',
    category: 'Technical Training Program',
    period: 'Training & Capstone Program',
    trackNote: 'Technical training program (distinguished from employment)',
    description:
      'Completed structured hands-on training covering AI and Cloud Technologies, Agentic AI concepts, IBM Cloud, LangFlow visual orchestration, and IBM watsonx.ai.',
    highlights: [
      'Built an AI-Powered Nutrition Intelligence Agent capstone using watsonx.ai, Granite models, LangFlow, and vector retrieval.',
      'Practiced multi-agent workflow composition and retrieval-augmented generation (RAG) grounding.',
    ],
    technologies: ['IBM watsonx.ai', 'Granite', 'LangFlow', 'IBM Cloud', 'Agentic AI'],
    roles: ['all', 'genai-agents', 'ai-ml', 'qa-cloud-auto'],
  },
  {
    id: 'azure-aicte',
    organization: 'Microsoft Azure – AICTE Program',
    roleTitle: 'Cloud & Azure Learning Program',
    category: 'Technical Learning Program' as ExperienceItem['category'],
    period: 'Technical Program',
    trackNote: 'Structured cloud learning program (distinguished from employment)',
    description:
      'Completed foundational cloud computing and Microsoft Azure learning modules under the AICTE-supported technical skilling track.',
    highlights: [
      'Studied core cloud service models (IaaS, PaaS, SaaS), resource management, storage, and deployment fundamentals on Azure.',
      'Connected cloud infrastructure concepts with application hosting, security boundaries, and scalable AI services.',
    ],
    technologies: ['Microsoft Azure', 'Cloud Fundamentals', 'Resource Architecture', 'Deployment Concepts'],
    roles: ['all', 'qa-cloud-auto', 'sde-fullstack', 'data-analytics'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ai-nutrition-intelligence-agent',
    title: 'AI-Powered Nutrition Intelligence Agent',
    category: 'AI/ML • Generative AI • RAG',
    status: 'Training Capstone Prototype',
    shortProblem:
      'Generic LLM nutrition responses often hallucinate macro/dietary facts when not grounded in verified nutrition references.',
    description:
      'A multi-agent RAG assistant built with IBM watsonx.ai, Granite, LangFlow, and FAISS/ChromaDB to retrieve grounded nutrition knowledge and generate structured dietary recommendations.',
    technologies: [
      'IBM watsonx.ai',
      'Granite',
      'LangFlow',
      'FAISS',
      'ChromaDB',
      'Python',
      'RAG',
      'Multi-Agent Workflows',
    ],
    roles: ['all', 'ai-ml', 'genai-agents', 'data-analytics'],
    githubNote: 'Repository coming soon · Concept / prototype',
    previewKind: 'nutrition',
    caseStudy: {
      problemStatement:
        'General-purpose conversational models frequently produce inconsistent calorie estimates or unverified dietary advice because they rely purely on parametric memory rather than curated nutrition reference documents.',
      whyNeeded:
        'Users seeking dietary guidance need responses anchored in inspectable nutritional datasets, with clear separation between retrieval, reasoning, and personalized recommendation formatting.',
      individualContribution: [
        'Designed the document ingestion and chunking pipeline for nutrition reference material into FAISS / ChromaDB vector stores.',
        'Configured LangFlow orchestration connecting retrieval nodes with IBM watsonx.ai Granite foundation models.',
        'Structured multi-step prompt workflows separating user profile parsing, knowledge lookup, and dietary summary generation.',
      ],
      architectureSteps: [
        {
          stage: '1. Query & Profile Intake',
          detail:
            'Captures user dietary preferences, restrictions, and nutrition questions through a structured LangFlow input schema.',
        },
        {
          stage: '2. Semantic Vector Retrieval',
          detail:
            'Embeds the query and retrieves top-k relevant food composition and dietary guideline chunks from FAISS / ChromaDB.',
        },
        {
          stage: '3. Multi-Agent Synthesis',
          detail:
            'IBM watsonx.ai (Granite) agent stages cross-check retrieved context against constraints before composing recommendations.',
        },
        {
          stage: '4. Grounded Response Output',
          detail:
            'Formats structured nutritional breakdowns and practical meal suggestions with transparent scope disclaimers.',
        },
      ],
      implementationDetails: [
        'Used LangFlow to modularize retrieval, context injection, and model inference blocks for rapid iteration.',
        'Experimented with FAISS and ChromaDB vector indexing to maintain fast top-k context lookup across nutrition records.',
        'Applied system-level prompt constraints instructing Granite to abstain or qualify answers when retrieved evidence was insufficient.',
      ],
      challengesAndDebugging: [
        'Chunk boundary splits initially severed food names from their nutrient tables; resolved by adjusting chunk sizing and metadata headers.',
        'Mitigated verbose or off-topic Granite outputs by tightening output schema templates inside the LangFlow chain.',
      ],
      resultsAndLimitations: [
        'Demonstrated a working end-to-end RAG and multi-agent nutrition retrieval workflow within the IBM SkillsBuild / Edunet training track.',
        'Prototype scope relies on curated reference subsets rather than a clinical EHR integration and is intended for informational guidance, not medical diagnosis.',
      ],
    },
  },
  {
    slug: 'self-correcting-ai-coding-agent',
    title: 'Self-Correcting AI Coding Agent',
    category: 'AI Agents • Software Engineering',
    status: 'Internship Engineering Work',
    shortProblem:
      'Single-pass code generation frequently fails on imports, syntax mismatches, or edge-case bugs across multi-file repositories.',
    description:
      'Engineering work from the SkillAudit.ai internship implementing an Execute–Observe–Self-Correct feedback loop capable of running code, analyzing errors, and patching multi-file workflows.',
    technologies: [
      'Python',
      'AI Coding Agents',
      'Execute–Observe–Self-Correct',
      'Multi-File Patching',
      'Test Feedback Loop',
      'CLI Automation',
    ],
    roles: ['all', 'genai-agents', 'ai-ml', 'sde-fullstack', 'qa-cloud-auto'],
    githubUrl: 'https://github.com/tejupriyakukkala-creator/-Self-Correcting-Code-Agent-Studio',
    githubNote: 'Public repository: -Self-Correcting-Code-Agent-Studio',
    previewKind: 'coding-agent',
    caseStudy: {
      problemStatement:
        'LLM code generators often hallucinate symbols or break cross-file interfaces when generating patches without executing tests or reading compiler/runtime feedback.',
      whyNeeded:
        'Reliable AI-assisted software engineering requires a closed verification loop where an agent executes its changes, observes concrete stdout/stderr or test failures, and iteratively repairs defects before finishing.',
      individualContribution: [
        'Contributed to the Execute–Observe–Self-Correct agent loop workflow during the SkillAudit.ai internship.',
        'Implemented structured observation parsing to extract actionable tracebacks, line numbers, and failing assertions.',
        'Worked on multi-file context handling so follow-up repair iterations preserve cross-module dependencies.',
      ],
      architectureSteps: [
        {
          stage: '1. Plan & Multi-File Edit',
          detail:
            'Agent inspects target repository files and proposes scoped edits across dependent modules.',
        },
        {
          stage: '2. Execute',
          detail:
            'Runs the target script, linter, or test suite in a controlled command runner to validate the current state.',
        },
        {
          stage: '3. Observe',
          detail:
            'Captures exit codes, stack traces, and assertion diffs into a concise structured diagnostic summary.',
        },
        {
          stage: '4. Self-Correct',
          detail:
            'Feeds diagnostics back into the agent to generate targeted patches until checks pass or max retry bounds trigger.',
        },
      ],
      implementationDetails: [
        'Separated execution runner, diagnostic parser, and patch synthesizer into distinct modules for maintainability.',
        'Added bounded iteration limits and state tracking to prevent infinite repair loops on ambiguous specifications.',
        'Focused on preserving surrounding code integrity when applying incremental multi-file updates.',
      ],
      challengesAndDebugging: [
        'Raw verbose stack traces consumed excessive context tokens; built filtering to surface root-cause frames and relevant file excerpts.',
        'Handled oscillating fixes (fixing file A breaking file B) by passing prior attempt summaries into the next observation step.',
      ],
      resultsAndLimitations: [
        'Validated the Execute–Observe–Self-Correct loop on structured multi-file debugging and repair scenarios.',
        'Success remains bounded by test coverage quality and environment determinism; code owned by SkillAudit.ai remains proprietary.',
      ],
    },
  },
  {
    slug: 'insider-threat-detection-platform',
    title: 'Insider Threat Detection Platform',
    category: 'Machine Learning • Cybersecurity • Analytics',
    status: 'Program Project (Infosys Springboard)',
    shortProblem:
      'Security analysts struggle to spot subtle behavioral anomalies across raw endpoint logs without structured scoring and triage dashboards.',
    description:
      'A behavioral security intelligence platform built in Python combining endpoint activity monitoring, ML anomaly detection, an interactive SOC dashboard, and automated Excel reporting.',
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'Behavioral Analytics',
      'SOC Dashboard',
      'Excel Reporting',
      'Cybersecurity',
    ],
    roles: ['all', 'ai-ml', 'data-analytics', 'qa-cloud-auto'],
    githubUrl: 'https://github.com/tejupriyakukkala-creator/infosys',
    githubNote: 'Public ITBIS repository (endpoint collector, backend & SOC dashboard)',
    previewKind: 'threat',
    caseStudy: {
      problemStatement:
        'Conventional rule-based alerts miss gradual or atypical insider behavior—such as off-hours access spikes or unusual file activity—while flooding analysts with noisy raw logs.',
      whyNeeded:
        'Organizations need behavioral baselines paired with readable security dashboards and exportable audit reports so analysts can investigate potential insider risks efficiently.',
      individualContribution: [
        'Built Python-based endpoint activity monitoring and behavioral feature aggregation scripts.',
        'Implemented anomaly scoring pipelines to surface unusual access and behavioral deviations.',
        'Created the SOC-oriented analytical dashboard view and automated Excel (.xlsx) incident summary reporting.',
      ],
      architectureSteps: [
        {
          stage: '1. Endpoint Telemetry Collection',
          detail:
            'Ingests simulated/monitored endpoint session logs, timestamps, resource access counts, and user activity events.',
        },
        {
          stage: '2. Behavioral Feature Engineering',
          detail:
            'Aggregates per-user baselines (access frequency, off-hours ratios, session anomalies) using Pandas.',
        },
        {
          stage: '3. Anomaly Scoring Engine',
          detail:
            'Applies ML-based outlier detection to assign risk indicators and prioritize unusual behavioral sequences.',
        },
        {
          stage: '4. SOC Dashboard & Excel Export',
          detail:
            'Presents flagged entities, timelines, and structured Excel audit reports for security review.',
        },
      ],
      implementationDetails: [
        'Structured modular Python pipelines separating log ingestion, feature transformation, scoring, and report generation.',
        'Designed clear risk-tier categorization so SOC analysts see why an event was flagged rather than an opaque score.',
        'Automated formatted Excel workbook generation for offline compliance and review workflows.',
      ],
      challengesAndDebugging: [
        'Noisy timestamps and irregular event formats initially skewed baseline calculations; added strict normalization and missing-value guards.',
        'Balanced alert sensitivity so routine administrative spikes did not overwhelm the SOC summary view.',
      ],
      resultsAndLimitations: [
        'Delivered a functional behavioral security intelligence prototype under Infosys Springboard VI 7.0 with end-to-end monitoring-to-reporting flow.',
        'Evaluated on controlled/cohort telemetry scenarios rather than live enterprise SIEM production traffic; requires SIEM connector hardening for enterprise deployment.',
      ],
    },
  },
  {
    slug: 'taskflow-ai-productivity',
    title: 'TaskFlow – AI Productivity Application',
    category: 'Full-Stack • React • TypeScript',
    status: 'Personal Engineering Build',
    shortProblem:
      'Disconnected to-do lists, calendars, and focus timers force users to context-switch constantly instead of executing planned work.',
    description:
      'A unified productivity workspace combining an AI Copilot, hierarchical subtasks, Kanban boards, calendar scheduling, and a built-in Pomodoro workflow in React and TypeScript.',
    technologies: [
      'React',
      'TypeScript',
      'AI Copilot',
      'Kanban Board',
      'Calendar View',
      'Pomodoro Timer',
      'Responsive UI',
    ],
    roles: ['all', 'sde-fullstack', 'genai-agents'],
    githubUrl: 'https://github.com/tejupriyakukkala-creator/to-do',
    githubNote: 'Public repository with screenshots & implementation notes',
    screenshotUrl: './images/projects/taskflow-dashboard.png',
    screenshotAlt: 'TaskFlow productivity application dashboard interface',
    previewKind: 'taskflow',
    caseStudy: {
      problemStatement:
        'Users managing multi-step academic and engineering work often juggle separate apps for Kanban tracking, subtasks, time-blocking calendars, and focus timers.',
      whyNeeded:
        'Integrating structured task decomposition, visual workflow states, time management, and an AI Copilot in one coherent interface streamlines daily execution.',
      individualContribution: [
        'Architected the React + TypeScript frontend component hierarchy and strongly typed task/subtask data models.',
        'Implemented synchronized Kanban board, task list with nested subtasks, calendar view, and Pomodoro focus timer.',
        'Integrated AI Copilot task-breakdown assistance to convert broad goals into actionable subtasks.',
      ],
      architectureSteps: [
        {
          stage: '1. Unified State Store',
          detail:
            'Centralized TypeScript state manages tasks, subtasks, status columns, due dates, and active timer sessions.',
        },
        {
          stage: '2. Multi-View Workspace',
          detail:
            'Projects identical task entities cleanly onto Kanban columns, checklist views, and calendar slots without duplication.',
        },
        {
          stage: '3. Focus Execution (Pomodoro)',
          detail:
            'Links Pomodoro intervals directly to selected tasks to maintain focused work cycles.',
        },
        {
          stage: '4. AI Copilot Assistance',
          detail:
            'Helps users break ambiguous objectives into structured, prioritized sub-items.',
        },
      ],
      implementationDetails: [
        'Enforced strict TypeScript interfaces for task status transitions, priority enums, and subtask progress calculation.',
        'Designed responsive layouts so Kanban columns, timers, and task editors adapt cleanly across desktop and smaller viewports.',
      ],
      challengesAndDebugging: [
        'Prevented state desynchronization between Kanban status updates and calendar/subtask completion percentages by normalizing the shared task store.',
        'Handled timer interval cleanup and tab-focus drift in the Pomodoro component.',
      ],
      resultsAndLimitations: [
        'Built a cohesive multi-view productivity application demonstrating strong frontend architecture and TypeScript discipline.',
        'AI Copilot assistance depends on configured API/model connectivity; designed cleanly for future multi-device cloud sync expansion.',
      ],
    },
  },
  {
    slug: 'food-rescue-surplus-management',
    title: 'Food Rescue and Surplus Management',
    category: 'Data Engineering • Backend • APIs',
    status: 'Platform Concept & System Design',
    shortProblem:
      'Edible surplus food from events and kitchens goes uncollected while local shelters lack real-time visibility into nearby availability.',
    description:
      'A platform concept and backend/data architecture designed to connect surplus food donors with verified community organizations through structured matching and time-sensitive APIs.',
    technologies: [
      'Python',
      'REST APIs',
      'Data Modeling',
      'Matching Workflows',
      'Location Indexing',
      'Backend Architecture',
    ],
    roles: ['all', 'data-analytics', 'sde-fullstack'],
    githubNote: 'Concept / prototype · Repository coming soon',
    previewKind: 'food-rescue',
    caseStudy: {
      problemStatement:
        'Surplus food loses usability within hours, yet coordination between donors, logistics volunteers, and recipient shelters typically relies on ad-hoc phone calls or scattered messages.',
      whyNeeded:
        'A structured data and API layer is required to track perishability windows, match quantity and dietary constraints, and maintain accountability from listing to pickup.',
      individualContribution: [
        'Defined the domain data model covering donors, surplus batches, expiry windows, recipient organizations, and claim states.',
        'Designed REST API endpoints and state-transition rules preventing double-claims on time-sensitive food listings.',
        'Outlined data pipeline logic for matching surplus inventory with nearby organizational capacity.',
      ],
      architectureSteps: [
        {
          stage: '1. Surplus Listing Ingestion',
          detail:
            'Donors log food type, portion estimate, storage requirements, pickup window, and location metadata.',
        },
        {
          stage: '2. Eligibility & Time-Window Filtering',
          detail:
            'Backend queries filter active batches before expiration and match against recipient capacity.',
        },
        {
          stage: '3. Atomic Claim & Dispatch State',
          detail:
            'Locking/status transitions move listings from Available → Claimed → Picked Up → Completed.',
        },
        {
          stage: '4. Impact & Waste Ledger',
          detail:
            'Aggregates batch records for analytical reporting on rescued surplus volume and fulfillment timing.',
        },
      ],
      implementationDetails: [
        'Modeled strict status lifecycles to avoid race conditions when multiple organizations request the same surplus listing.',
        'Structured relational entities so historical pickup and expiry metrics can be queried cleanly for operational analytics.',
      ],
      challengesAndDebugging: [
        'Addressed edge cases around partial batch claims and expired listings remaining visible in stale caches.',
        'Balanced simplicity for hurried donors with enough metadata for safe food handling.',
      ],
      resultsAndLimitations: [
        'Established a clear data engineering and backend blueprint for surplus-to-shelter coordination.',
        'Currently positioned as a platform concept and architecture; real-world rollout would require partner onboarding, food-safety verification, and live courier notifications.',
      ],
    },
  },
  {
    slug: 'mini-b2b-rfq-marketplace',
    title: 'Mini B2B RFQ Marketplace',
    category: 'Backend Engineering • FastAPI',
    status: 'Completed Backend Build',
    shortProblem:
      'Small B2B procurement workflows break down in email threads where Request for Quote (RFQ) specs, supplier bids, and statuses are hard to compare.',
    description:
      'A FastAPI-powered backend marketplace enabling buyers to publish structured RFQs, suppliers to submit itemized quotes, and teams to manage end-to-end quote comparison via REST APIs.',
    technologies: [
      'Python',
      'FastAPI',
      'Pydantic',
      'REST APIs',
      'SQL / ORM',
      'OpenAPI / Swagger',
      'Backend Validation',
    ],
    roles: ['all', 'sde-fullstack', 'data-analytics', 'qa-cloud-auto'],
    githubUrl: 'https://github.com/tejupriyakukkala-creator/Mini-B2B-RFQ-Marketplace',
    githubNote: 'Public repository: Mini-B2B-RFQ-Marketplace',
    previewKind: 'rfq',
    caseStudy: {
      problemStatement:
        'Procurement teams handling multi-vendor quotes over spreadsheets and emails face inconsistent quote formats, missing deadlines, and weak audit trails.',
      whyNeeded:
        'A typed API backend enforces consistent RFQ schemas, structured supplier quote submissions, and clear state transitions from draft to award.',
      individualContribution: [
        'Built FastAPI endpoints covering buyer RFQ creation, supplier quote submission, quote listing, and status lifecycle updates.',
        'Defined Pydantic request/response schemas for strict payload validation and automatic OpenAPI documentation.',
        'Implemented relational models linking buyers, RFQs, line items, and competing supplier bids.',
      ],
      architectureSteps: [
        {
          stage: '1. Buyer RFQ Publication',
          detail:
            'Buyer submits structured item specifications, quantities, and response deadlines validated by Pydantic.',
        },
        {
          stage: '2. Supplier Quote Submission',
          detail:
            'Suppliers query open RFQs and post unit pricing, lead times, and terms mapped to the target RFQ ID.',
        },
        {
          stage: '3. Quote Comparison & Selection',
          detail:
            'API aggregates competing supplier quotes for side-by-side comparison and award status updates.',
        },
        {
          stage: '4. OpenAPI Contract Verification',
          detail:
            'Interactive Swagger UI and structured HTTP status codes validate edge cases and invalid transitions.',
        },
      ],
      implementationDetails: [
        'Leveraged FastAPI dependency injection for clean separation between route handlers, business rules, and persistence.',
        'Enforced input constraints (positive quantities, valid deadlines, non-duplicate bid states) at schema and service layers.',
      ],
      challengesAndDebugging: [
        'Resolved state-transition edge cases such as preventing quotes on closed/awarded RFQs.',
        'Structured clean error responses (400/404/422) so frontend or API consumers receive deterministic feedback.',
      ],
      resultsAndLimitations: [
        'Delivered a clean, well-documented FastAPI backend supporting core buyer-supplier RFQ workflows.',
        'Focused on core procurement API mechanics; enterprise extensions such as multi-currency invoicing and ERP webhooks remain out of initial scope.',
      ],
    },
  },
  {
    slug: 'service-provider-onboarding-portal',
    title: 'Service Provider Onboarding Portal',
    category: 'Full-Stack • MERN',
    status: 'Completed Full-Stack Build',
    shortProblem:
      'Manual onboarding of external service providers via email attachments creates security gaps, lost compliance documents, and opaque approval statuses.',
    description:
      'A full-stack MERN portal featuring JWT authentication, role-based access control (RBAC), structured document uploads, and multi-stage admin approval workflows.',
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT Auth',
      'RBAC',
      'Document Uploads',
      'REST APIs',
    ],
    roles: ['all', 'sde-fullstack', 'qa-cloud-auto'],
    githubUrl: 'https://github.com/tejupriyakukkala-creator/Trizen-',
    githubNote: 'Public ServiceHub MERN repository (Trizen-)',
    previewKind: 'onboarding',
    caseStudy: {
      problemStatement:
        'Organizations onboarding vendors or field service providers need verified identity/compliance documents and clear reviewer accountability, which ad-hoc spreadsheets fail to provide.',
      whyNeeded:
        'A dedicated portal centralizes provider registration, enforces role boundaries between applicants and reviewers, and tracks every approval decision cleanly.',
      individualContribution: [
        'Built full-stack features across MongoDB schemas, Express API routes, JWT middleware, and React dashboard views.',
        'Implemented role-based access control separating Service Provider submission views from Admin review/approval consoles.',
        'Integrated secure file/document upload handling and status-driven UI updates (Pending, Under Review, Approved, Rejected).',
      ],
      architectureSteps: [
        {
          stage: '1. Authenticated Registration',
          detail:
            'Providers register and authenticate via hashed credentials and signed JWT session tokens.',
        },
        {
          stage: '2. Document & Profile Submission',
          detail:
            'React forms upload required verification documents and business metadata to Express endpoints.',
        },
        {
          stage: '3. RBAC Reviewer Console',
          detail:
            'Protected admin routes allow authorized reviewers to inspect uploaded records and record approval/rejection notes.',
        },
        {
          stage: '4. Audit & Status Tracking',
          detail:
            'MongoDB persistence updates onboarding status so applicants see real-time progress without manual follow-ups.',
        },
      ],
      implementationDetails: [
        'Built Express authorization middleware checking both token validity and user role claims before executing admin actions.',
        'Validated file types and payload sizes on upload endpoints to prevent malformed submissions.',
      ],
      challengesAndDebugging: [
        'Debugged multipart form-data handling alongside JWT headers and CORS configuration between React client and Express server.',
        'Hardened route guards so unauthorized provider accounts cannot hit review endpoints directly.',
      ],
      resultsAndLimitations: [
        'Successfully implemented end-to-end MERN onboarding with authentication, document uploads, and RBAC approvals.',
        'Built with local/development storage configuration; production deployment would pair file storage with managed object storage (e.g., S3/Azure Blob) and virus scanning.',
      ],
    },
  },
  {
    slug: 'nova-os-ai-agent-exploration',
    title: 'NOVA OS – AI Agent Exploration',
    category: 'AI Agents • Hackathon Project',
    status: 'Hackathon Exploration (Homingo Hack Days)',
    shortProblem:
      'Managing multiple specialized AI agents across disconnected browser tabs fragments context and forces users to copy-paste state manually.',
    description:
      'An AI-agent-oriented operating system concept explored and submitted during Homingo Hack Days, envisioning a unified workspace where coordinated agents share context and task state.',
    technologies: [
      'AI Agents',
      'Agent Orchestration',
      'Shared Context Design',
      'UI Architecture',
      'Hackathon Prototype',
    ],
    roles: ['all', 'genai-agents', 'sde-fullstack'],
    githubUrl: 'https://github.com/tejupriyakukkala-creator/NovaOS',
    githubNote: 'Public hackathon repository: NovaOS',
    previewKind: 'nova',
    caseStudy: {
      problemStatement:
        'As developers and knowledge workers run multiple AI tools for research, coding, and planning, each agent remains siloed without a shared workspace memory or unified supervision interface.',
      whyNeeded:
        'Exploring an "Agent OS" paradigm tests how human operators can supervise, route, and coordinate multiple agents on a single screen with shared context.',
      individualContribution: [
        'Co-conceptualized and built the NOVA OS hackathon prototype interface and agent-coordination concept for Homingo Hack Days.',
        'Designed the unified workspace layout showing active agents, shared context state, and task routing.',
        'Prepared the architectural narrative and submission framing within hackathon time constraints.',
      ],
      architectureSteps: [
        {
          stage: '1. Unified Workspace Shell',
          detail:
            'Presents an OS-inspired canvas hosting multiple agent modules and status monitors in one view.',
        },
        {
          stage: '2. Shared Context Bus Concept',
          detail:
            'Models a central workspace memory layer so outputs from one agent can inform downstream agents.',
        },
        {
          stage: '3. Human-in-the-Loop Control',
          detail:
            'Allows the user to inspect agent state, switch active tasks, and intervene cleanly.',
        },
      ],
      implementationDetails: [
        'Prioritized rapid UI/architectural prototyping suitable for demonstrating multi-agent coordination clearly during hackathon judging.',
        'Focused on clean state separation between individual agent panes and shared task context.',
      ],
      challengesAndDebugging: [
        'Scoped down overly ambitious OS features under hackathon time limits to keep the core multi-agent shared-context experience clear and demonstrable.',
      ],
      resultsAndLimitations: [
        'Completed and submitted during Homingo Hack Days as an exploratory AI-agent workspace concept.',
        'Designed as a hackathon exploration rather than a full kernel-level operating system; production orchestration would require sandboxed tool execution and persistent permissions.',
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-genai',
    title: 'AI, Generative AI & Agentic Systems',
    subtitle: 'Agentic loops, RAG retrieval & foundation model orchestration',
    items: [
      'Generative AI & LLMs',
      'AI Coding Agents',
      'Agentic AI & Multi-Agent Workflows',
      'Agent Orchestration & Shared Context Design',
      'Execute–Observe–Self-Correct Loops',
      'Retrieval-Augmented Generation (RAG)',
      'IBM watsonx.ai & Granite',
      'LangFlow',
      'FAISS & ChromaDB (Vector Search)',
      'Prompt & Context Engineering',
    ],
    roles: ['all', 'ai-ml', 'genai-agents'],
  },
  {
    id: 'ml-data',
    title: 'Machine Learning, Data & Security Analytics',
    subtitle: 'Modeling, behavioral analytics & structured pipelines',
    items: [
      'Python',
      'Scikit-learn',
      'Pandas & NumPy',
      'Model Evaluation & Experimentation',
      'Feature Engineering',
      'Data Cleaning & ETL Design',
      'Data Modeling & Location Indexing',
      'Behavioral Security & Anomaly Detection',
      'Cybersecurity & Endpoint Monitoring',
      'SOC Dashboard & Excel Reporting',
    ],
    roles: ['all', 'ai-ml', 'data-analytics'],
  },
  {
    id: 'backend-apis',
    title: 'Backend Engineering, APIs & Databases',
    subtitle: 'Typed services, REST APIs, auth & persistence',
    items: [
      'FastAPI',
      'Node.js & Express.js',
      'RESTful API Design & Backend Architecture',
      'Pydantic Schema Validation',
      'OpenAPI / Swagger',
      'JWT Authentication & RBAC',
      'MongoDB',
      'SQL, Relational Modeling & ORM',
      'Document Upload Pipelines',
      'System Integration',
    ],
    roles: ['all', 'sde-fullstack', 'data-analytics'],
  },
  {
    id: 'frontend-fullstack',
    title: 'Full-Stack & Frontend Development',
    subtitle: 'Interactive web applications & component architecture',
    items: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5 & Modern CSS',
      'MERN Stack',
      'UI Architecture & Responsive Design',
      'State Management',
      'Component Accessibility',
    ],
    roles: ['all', 'sde-fullstack'],
  },
  {
    id: 'qa-automation',
    title: 'Testing, Debugging & Automation',
    subtitle: 'Verification loops, code repair & quality engineering',
    items: [
      'Systematic Debugging & Log Tracing',
      'API & Schema Validation',
      'Automated Test-Loop Observation',
      'Test Feedback & Error Diagnostics',
      'Multi-File Code Patching Workflows',
      'CLI Automation',
    ],
    roles: ['all', 'qa-cloud-auto', 'sde-fullstack', 'genai-agents'],
  },
  {
    id: 'cloud-tooling',
    title: 'Cloud Platforms & Engineering Tooling',
    subtitle: 'Cloud foundations, version control & delivery practices',
    items: [
      'Microsoft Azure (AICTE Track)',
      'IBM Cloud Fundamentals',
      'Cloud & Resource Architecture',
      'Deployment Concepts',
      'Git & GitHub Workflows',
      'Linux / CLI Tooling',
      'Technical Documentation & Research Methodology',
    ],
    roles: ['all', 'qa-cloud-auto', 'sde-fullstack', 'ai-ml'],
  },
];

export const EDUCATION = {
  institution: 'Megha Institute of Engineering and Technology for Women',
  degree: 'Bachelor of Technology – Artificial Intelligence and Machine Learning',
  period: '2023–2027',
  periodNote: 'Final-year student · Official dates subject to verification before final publishing',
  cgpa: '8.05',
  cgpaNote: 'Subject to confirmation against latest official academic record',
  highlights: [
    'Focused academic foundation in Artificial Intelligence, Machine Learning, Data Structures, Algorithms, and Software Engineering.',
    'Applied classroom concepts through internships, research-track summer programmes, hackathons, and campus leadership.',
  ],
};

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'placement-coordinator',
    title: 'Placement Coordinator',
    type: 'Campus Leadership',
    description:
      'Managed placement communication and official announcements, keeping student cohorts informed and coordinated around recruitment updates.',
  },
  {
    id: 'scripts-coordinator',
    title: 'Scripts Coordinator',
    type: 'Academic & Event Coordination',
    description:
      'Coordinated scripting activities and structured content preparation across campus technical and community initiatives.',
  },
  {
    id: 'unstop-campus-champions',
    title: 'Unstop Campus Champions',
    type: 'Competition Finalist',
    description:
      'Reached the final round of Unstop Campus Champions, competing on structured problem solving and campus representation.',
  },
  {
    id: 'campuscrew-ambassador',
    title: 'CampusCrew Ambassador',
    type: 'Selected Ambassador',
    description:
      'Selected as a CampusCrew Ambassador to foster student technical outreach, peer engagement, and community participation.',
  },
];

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  {
    id: 'cert-ai-ml',
    category: 'Artificial Intelligence & Machine Learning',
    items: [
      {
        name: 'Summer Internship Programme — VINS Online Track',
        issuer: 'IIT Ropar – Vicharanashala Lab',
        details: 'Research-oriented AI/ML summer track focused on foundational technical exploration.',
      },
      {
        name: 'Machine Learning Internship & Core ML Coursework',
        issuer: 'FlyRank.ai / B.Tech AI & ML Curriculum',
        details: 'Practical model workflows, supervised/unsupervised concepts, and feature preparation.',
      },
    ],
  },
  {
    id: 'cert-genai-agents',
    category: 'Generative AI & AI Agents',
    items: [
      {
        name: '5-Day AI Agents Intensive Course',
        issuer: 'Google / Kaggle',
        details: 'Agent architectures, tool calling, context memory, and multi-step agent evaluation concepts.',
      },
      {
        name: 'AI & Cloud Technologies — Agentic AI, LangFlow & watsonx',
        issuer: 'IBM SkillsBuild / Edunet Foundation',
        details: 'Applied RAG and multi-agent workflow development with IBM watsonx.ai and Granite.',
      },
    ],
  },
  {
    id: 'cert-cloud-azure',
    category: 'Cloud Computing & Azure',
    items: [
      {
        name: 'Microsoft Azure Cloud Learning Program',
        issuer: 'AICTE / Microsoft Azure',
        details: 'Cloud fundamentals, Azure core services, resource management, and deployment architecture.',
      },
      {
        name: 'IBM Cloud Foundations',
        issuer: 'IBM SkillsBuild / Edunet',
        details: 'Cloud-native AI service integration and managed platform workflows.',
      },
    ],
  },
  {
    id: 'cert-cybersecurity',
    category: 'Cybersecurity',
    items: [
      {
        name: 'Behavioral Security Intelligence & Insider Threat Analytics',
        issuer: 'Infosys Springboard VI 7.0',
        details: 'Endpoint monitoring, behavioral anomaly analysis, SOC dashboarding, and security reporting.',
      },
    ],
  },
  {
    id: 'cert-python-data',
    category: 'Python & Data Analytics',
    items: [
      {
        name: 'Python Data Processing & Vector Retrieval Workflows',
        issuer: 'Applied Project & Program Track',
        details: 'Pandas data workflows, FAISS/ChromaDB vector indexing, and structured Excel reporting.',
      },
    ],
  },
  {
    id: 'cert-swe',
    category: 'Software Engineering & Development',
    items: [
      {
        name: 'Full-Stack & Backend API Engineering Practice',
        issuer: 'Applied Builds & Internship Work',
        details: 'React + TypeScript, MERN (MongoDB, Express, React, Node.js), FastAPI, JWT/RBAC, and debugging.',
      },
    ],
  },
];
