/* ============================================================================
   Sprint Sathi — Structured Domain Data (JavaScript)
   Student career roadmaps, high-salary professional skills, business blueprints
   ============================================================================ */

window.SPRINT_SATHI_DATA = {
  timeSlots: [
    { id: 'morning', label: 'Morning Deep Work', window: '6:00 AM – 11:00 AM', tip: 'Best for hard concepts, DSA, math & architecture' },
    { id: 'afternoon', label: 'Afternoon Practice', window: '12:00 PM – 4:00 PM', tip: 'Best for projects, coding labs & execution' },
    { id: 'evening', label: 'Evening Sprint', window: '5:00 PM – 8:00 PM', tip: 'Best for career skills, outreach & business setup' },
    { id: 'night', label: 'Night Review', window: '9:00 PM – 11:30 PM', tip: 'Best for flashcards, light reading & planning tomorrow' }
  ],

  studentFields: [
    {
      id: 'swe',
      name: 'Software Engineering & Full-Stack',
      short: 'Build web, mobile & backend systems',
      salary: '₹6–28 LPA (India) | $85k–$180k+ (Global)',
      dailyHours: '3–4 hrs/day',
      roles: ['Frontend Dev', 'Backend Engineer', 'Full-Stack Engineer', 'Mobile Dev'],
      tools: ['VS Code', 'Git & GitHub', 'Docker', 'PostgreSQL', 'Postman', 'Linux CLI'],
      phases: [
        {
          phase: 'Phase 1 • Foundations (Weeks 1–6)',
          focus: 'Programming fluency + computer science basics',
          topics: [
            'Master one language deeply (Python, Java, or TypeScript/JavaScript)',
            'Git & GitHub branching, pull requests, and clean commits',
            'HTML5, semantic CSS3, Flexbox/Grid, and responsive design',
            'Linux shell commands, HTTP/REST fundamentals & JSON'
          ]
        },
        {
          phase: 'Phase 2 • Core Engineering (Weeks 7–14)',
          focus: 'DSA, databases, and full-stack architecture',
          topics: [
            'Arrays, HashMaps, Stacks, Queues, Trees, Graphs & Dynamic Programming',
            'SQL & Relational DB design (PostgreSQL) + Indexing & Joins',
            'Backend API framework (Node/Express, FastAPI, or Spring Boot)',
            'Frontend framework (React / Next.js) with state & API integration'
          ]
        },
        {
          phase: 'Phase 3 • Production Projects (Weeks 15–20)',
          focus: 'Proof of work that recruiters notice',
          topics: [
            'Ship 2 deployed full-stack apps with auth, DB, and clean README',
            'Add automated unit/integration tests & CI/CD via GitHub Actions',
            'Containerize with Docker and deploy on cloud (Render/Vercel/AWS)',
            'Learn caching (Redis), rate limiting & security basics (OWASP Top 10)'
          ]
        },
        {
          phase: 'Phase 4 • Placements & Interviews (Weeks 21–24)',
          focus: 'Crack coding rounds and system interviews',
          topics: [
            'Solve 150 curated LeetCode problems (Blind 75 / NeetCode 150)',
            'Study OOP, DBMS, OS & Computer Networks viva/interview notes',
            'Build resume with quantified project impact + LinkedIn/GitHub polish',
            'Run 6 mock interviews (DSA + behavioral STAR answers)'
          ]
        }
      ]
    },
    {
      id: 'ai',
      name: 'AI, Machine Learning & Data Science',
      short: 'Models, LLMs, analytics & automation',
      salary: '₹8–35 LPA (India) | $100k–$210k+ (Global)',
      dailyHours: '3–5 hrs/day',
      roles: ['Data Analyst', 'ML Engineer', 'GenAI Engineer', 'Data Scientist'],
      tools: ['Python', 'Jupyter', 'PyTorch', 'scikit-learn', 'SQL', 'Hugging Face'],
      phases: [
        {
          phase: 'Phase 1 • Math & Python Core (Weeks 1–6)',
          focus: 'Analytical & statistical base',
          topics: [
            'Python, NumPy, Pandas & data cleaning workflows',
            'Linear algebra (vectors, matrices, dot products, eigenvalues)',
            'Probability, distributions, hypothesis testing & A/B testing',
            'SQL window functions, CTEs & data visualization (Matplotlib/PowerBI)'
          ]
        },
        {
          phase: 'Phase 2 • Classical ML (Weeks 7–12)',
          focus: 'End-to-end modeling discipline',
          topics: [
            'Regression, Logistic Regression, Decision Trees & Random Forests',
            'Feature engineering, cross-validation & handling imbalanced data',
            'Clustering (K-Means), PCA & evaluation metrics (ROC-AUC, F1, RMSE)',
            'Build & deploy a churn/pricing prediction pipeline with FastAPI'
          ]
        },
        {
          phase: 'Phase 3 • Deep Learning & GenAI (Weeks 13–18)',
          focus: 'Modern neural nets & LLM systems',
          topics: [
            'Neural networks, backpropagation & CNN/RNN fundamentals in PyTorch',
            'Transformers, embeddings, attention & prompt engineering patterns',
            'RAG (Retrieval-Augmented Generation) with vector DBs & evaluation',
            'AI Agents, tool-calling, fine-tuning (LoRA) & hallucination checks'
          ]
        },
        {
          phase: 'Phase 4 • MLOps & Portfolio (Weeks 19–24)',
          focus: 'Ship real AI products',
          topics: [
            'Track experiments & model versioning (MLflow / Weights & Biases)',
            'Build 2 domain AI portfolio apps with live demos & latency metrics',
            'Participate in 1 Kaggle competition and document insights cleanly',
            'Prepare ML system design, SQL & Python coding interviews'
          ]
        }
      ]
    },
    {
      id: 'cyber',
      name: 'Cybersecurity & Cloud Architecture',
      short: 'Defend networks, apps & cloud infra',
      salary: '₹7–30 LPA (India) | $95k–$190k+ (Global)',
      dailyHours: '3 hrs/day',
      roles: ['SOC Analyst', 'Cloud Engineer', 'Penetration Tester', 'DevSecOps'],
      tools: ['Linux', 'Wireshark', 'AWS/Azure', 'Terraform', 'Burp Suite', 'Nmap'],
      phases: [
        {
          phase: 'Phase 1 • Networking & OS (Weeks 1–6)',
          focus: 'How packets, servers & identities work',
          topics: [
            'TCP/IP, DNS, HTTP/HTTPS, TLS, subnets, firewalls & VPNs',
            'Linux administration, permissions, systemd, logs & bash scripting',
            'Windows Active Directory basics & authentication flows',
            'Complete TryHackMe Pre-Security or equivalent hands-on labs'
          ]
        },
        {
          phase: 'Phase 2 • Cloud Fundamentals (Weeks 7–12)',
          focus: 'Infrastructure as code & resilience',
          topics: [
            'AWS or Azure core: IAM, VPC, EC2, S3, Lambda, RDS & CloudWatch',
            'Docker, Kubernetes fundamentals & CI/CD security checks',
            'Terraform basics to provision repeatable cloud environments',
            'Target certification: AWS Solutions Architect Associate or AZ-900'
          ]
        },
        {
          phase: 'Phase 3 • Security Offense & Defense (Weeks 13–19)',
          focus: 'Threat hunting & vulnerability testing',
          topics: [
            'OWASP Top 10 web exploits (XSS, SQLi, SSRF, Auth bypass)',
            'SIEM log analysis, incident response playbooks & SOC triage',
            'Burp Suite, Nmap & ethical hacking labs (HackTheBox / PortSwigger)',
            'Cloud security posture: least-privilege IAM, secrets management'
          ]
        },
        {
          phase: 'Phase 4 • Certifications & Career Launch (Weeks 20–24)',
          focus: 'Industry proof & lab writeups',
          topics: [
            'Earn CompTIA Security+ or cloud security specialty badge',
            'Publish 5 clean lab writeups & home-lab architecture diagram',
            'Practice scenario-based security & cloud troubleshooting interviews',
            'Contribute to open-source hardening checklists or bug bounty triage'
          ]
        }
      ]
    },
    {
      id: 'pm',
      name: 'Product Management & Analytics',
      short: 'Lead strategy, UX, metrics & launches',
      salary: '₹10–35 LPA (India) | $100k–$185k+ (Global)',
      dailyHours: '2–3 hrs/day',
      roles: ['Associate PM', 'Business Analyst', 'Product Analyst', 'Growth PM'],
      tools: ['Figma', 'SQL', 'Notion', 'Mixpanel', 'Jira', 'Excel/Sheets'],
      phases: [
        {
          phase: 'Phase 1 • Product Thinking (Weeks 1–5)',
          focus: 'User empathy & problem discovery',
          topics: [
            'User research, customer interviews & Jobs-To-Be-Done framework',
            'Competitive teardown of 3 favorite apps (strengths, UX, monetization)',
            'Writing crisp PRDs (Problem, Goals, User Stories, Edge Cases)',
            'Prioritization frameworks: RICE, ICE, MoSCoW & opportunity trees'
          ]
        },
        {
          phase: 'Phase 2 • Data & Tech Literacy (Weeks 6–11)',
          focus: 'Speak fluent data and engineering',
          topics: [
            'SQL queries for funnels, retention cohorts & conversion rates',
            'North Star Metric, AARRR piracy metrics & unit economics (CAC/LTV)',
            'Experiment design & A/B test statistical significance basics',
            'Understand APIs, databases, cloud basics & agile sprint rituals'
          ]
        },
        {
          phase: 'Phase 3 • Design, GTM & Execution (Weeks 12–17)',
          focus: 'From wireframe to revenue launch',
          topics: [
            'Build clickable low-fi wireframes in Figma',
            'Pricing strategy, positioning, onboarding loops & GTM launch plan',
            'Stakeholder communication, roadmap defense & tradeoff memos',
            'Publish 3 detailed Product Case Studies on Notion/LinkedIn'
          ]
        },
        {
          phase: 'Phase 4 • PM Interview Mastery (Weeks 18–22)',
          focus: 'Case interviews & portfolio pitch',
          topics: [
            'Master product sense, metrics RCA, guesstimates & strategy cases',
            'Build a 2-minute narrative for shipped student/side projects',
            'Do 10 peer mock PM interviews with structured feedback notes',
            'Network with APMs/PMs via thoughtful product teardown messages'
          ]
        }
      ]
    },
    {
      id: 'finance',
      name: 'Finance, FinTech & Investment Banking',
      short: 'Markets, valuation, accounting & modeling',
      salary: '₹7–32 LPA (India) | $90k–$180k+ (Global)',
      dailyHours: '3 hrs/day',
      roles: ['Financial Analyst', 'FP&A Analyst', 'IB Analyst', 'FinTech Ops'],
      tools: ['Excel', 'Power BI', 'Python', 'SQL', 'Bloomberg/Screener', 'Tally/ERP'],
      phases: [
        {
          phase: 'Phase 1 • Accounting & Finance Core (Weeks 1–6)',
          focus: 'Read any company like a book',
          topics: [
            'Three-statement mastery: Income Statement, Balance Sheet, Cash Flow',
            'Time value of money, NPV, IRR, WACC & risk-return basics',
            'Financial ratios (ROE, ROCE, Margins, Liquidity, Leverage)',
            'Advanced Excel: XLOOKUP, Pivot Tables, Index-Match & shortcuts'
          ]
        },
        {
          phase: 'Phase 2 • Modeling & Valuation (Weeks 7–13)',
          focus: 'Core analyst skillset',
          topics: [
            'Build a dynamic 3-statement financial model from scratch',
            'DCF (Discounted Cash Flow) valuation & sensitivity tables',
            'Comparable company (Comps) & precedent transaction analysis',
            'Equity research report writing on 2 real public companies'
          ]
        },
        {
          phase: 'Phase 3 • FinTech & Analytics Edge (Weeks 14–19)',
          focus: 'Stand out from traditional grads',
          topics: [
            'SQL + Python (Pandas) for automated financial dashboards',
            'Understand digital payments, lending, risk scoring & regulations',
            'Power BI / Tableau executive KPI & variance reporting',
            'Macroeconomics basics: inflation, interest rates & FX impact'
          ]
        },
        {
          phase: 'Phase 4 • Certifications & Interviews (Weeks 20–24)',
          focus: 'Credentials + technical drills',
          topics: [
            'Consider CFA Level 1, NISM, or Financial Modeling cert (FMVA)',
            'Drill 100 core accounting, valuation & M&A interview questions',
            'Keep a concise 1-page market thesis pitch for 2 industries',
            'Apply to analyst internships & boutique advisory firms early'
          ]
        }
      ]
    },
    {
      id: 'design',
      name: 'UI/UX Design & Digital Product',
      short: 'Interfaces, research, prototyping & motion',
      salary: '₹5–24 LPA (India) | $75k–$155k+ (Global)',
      dailyHours: '2.5–3.5 hrs/day',
      roles: ['UI/UX Designer', 'Product Designer', 'Design Systems', 'Brand Designer'],
      tools: ['Figma', 'Framer', 'Maze', 'Notion', 'Adobe Suite', 'HTML/CSS basics'],
      phases: [
        {
          phase: 'Phase 1 • Visual Foundations (Weeks 1–5)',
          focus: 'Sharp taste and layout discipline',
          topics: [
            'Typography scale, color contrast, spacing grids (8pt) & hierarchy',
            'Master Figma auto-layout, components, variants & design tokens',
            'WCAG accessibility standards & mobile-first responsive layouts',
            'Recreate 5 best-in-class app screens pixel-accurately for practice'
          ]
        },
        {
          phase: 'Phase 2 • UX Research & Systems (Weeks 6–11)',
          focus: 'Design for real behavior, not Dribbble shots',
          topics: [
            'User interviews, empathy maps, user journeys & information architecture',
            'Wireframing, interactive prototyping & usability testing scripts',
            'Build a mini design system (buttons, forms, modals, icons, states)',
            'Micro-interactions, empty states, error handling & UX writing'
          ]
        },
        {
          phase: 'Phase 3 • Portfolio Case Studies (Weeks 12–17)',
          focus: '3 problem-to-impact stories',
          topics: [
            'Case Study 1: Redesign an existing app flow with usability evidence',
            'Case Study 2: End-to-end mobile/SaaS product from problem to prototype',
            'Case Study 3: Design system or conversion optimization project',
            'Publish live portfolio on Framer, Webflow, or custom HTML/CSS site'
          ]
        },
        {
          phase: 'Phase 4 • Career & Freelance Prep (Weeks 18–22)',
          focus: 'Land internships, jobs, or first clients',
          topics: [
            'Practice whiteboard design challenges & app critique sessions',
            'Learn basic HTML/CSS handoff terminology to collaborate with devs',
            'Collect feedback from senior designers via design communities',
            'Package a starter UI audit offer for freelance/agency income'
          ]
        }
      ]
    },
    {
      id: 'core',
      name: 'Core Engineering, Robotics & IoT',
      short: 'Embedded systems, CAD, EV & smart hardware',
      salary: '₹5–22 LPA (India) | $80k–$150k+ (Global)',
      dailyHours: '3 hrs/day',
      roles: ['Embedded Engineer', 'Robotics Engineer', 'CAD/Design Eng', 'IoT Developer'],
      tools: ['C/C++', 'Arduino/ESP32', 'ROS 2', 'SolidWorks/Fusion360', 'MATLAB', 'KiCad'],
      phases: [
        {
          phase: 'Phase 1 • Hardware & Code Basics (Weeks 1–6)',
          focus: 'Bridge electronics with firmware',
          topics: [
            'C & embedded C fundamentals (pointers, bitwise ops, structs)',
            'Digital electronics, sensors, actuators, PWM, ADC & circuit analysis',
            'Microcontroller hands-on with Arduino / ESP32 / STM32 boards',
            'CAD fundamentals in Fusion 360 or SolidWorks (parts & assemblies)'
          ]
        },
        {
          phase: 'Phase 2 • Communication & Control (Weeks 7–13)',
          focus: 'Make devices talk & stay stable',
          topics: [
            'Protocols: UART, I2C, SPI, CAN bus & MQTT for IoT cloud',
            'Control theory basics & PID tuning on a motor/robot demo',
            'PCB design fundamentals in KiCad & soldering/testing best practices',
            'RTOS basics (FreeRTOS tasks, queues, interrupts, power modes)'
          ]
        },
        {
          phase: 'Phase 3 • Robotics / EV Specialization (Weeks 14–19)',
          focus: 'High-demand industry niche',
          topics: [
            'ROS 2 basics, simulation in Gazebo & Python/C++ node messaging',
            'Edge AI basics (camera/vision or anomaly detection on Raspberry Pi)',
            'Battery management (BMS) or industrial automation (PLC) overview',
            'Build 2 documented hardware + firmware prototypes with demo videos'
          ]
        },
        {
          phase: 'Phase 4 • Industry Placement (Weeks 20–24)',
          focus: 'Convert builds into offers',
          topics: [
            'Document BOM, schematics, code & test results on GitHub/portfolio',
            'Review core thermodynamics/circuits/mechanics interview fundamentals',
            'Target EV startups, defense/aerospace, IoT & manufacturing R&D',
            'Network via hackathons, robotics clubs & alumni referrals'
          ]
        }
      ]
    },
    {
      id: 'health',
      name: 'Healthcare Tech, Biotech & Med Prep',
      short: 'Clinical exams, bioinformatics & health AI',
      salary: '₹6–26 LPA (India) | $85k–$165k+ (Global)',
      dailyHours: '3–4 hrs/day',
      roles: ['Bioinformatics Analyst', 'Clinical Research', 'HealthTech PM', 'Medical Specialist'],
      tools: ['Python/R', 'Bioconductor', 'SQL', 'Excel', 'Anki', 'PubMed'],
      phases: [
        {
          phase: 'Phase 1 • Domain & Exam Discipline (Weeks 1–6)',
          focus: 'High-retention study systems',
          topics: [
            'Core biology/anatomy/biochemistry or pharmacology structured notes',
            'Active recall & spaced repetition schedules (Anki daily blocks)',
            'Scientific literature reading & critical appraisal on PubMed',
            'Statistics fundamentals for clinical trials & lab interpretation'
          ]
        },
        {
          phase: 'Phase 2 • Digital & Data Skills (Weeks 7–13)',
          focus: 'Combine domain knowledge with tech',
          topics: [
            'Python or R basics for biological/clinical dataset analysis',
            'SQL & dashboarding for hospital/pharma outcomes tracking',
            'Understand healthcare standards: HL7/FHIR, HIPAA & EHR workflows',
            'Intro to bioinformatics pipelines or clinical trial phases (I–IV)'
          ]
        },
        {
          phase: 'Phase 3 • Applied Projects / Internships (Weeks 14–19)',
          focus: 'Real-world clinical or biotech evidence',
          topics: [
            'Analyze an open biomedical dataset & publish visual findings',
            'Complete GCP (Good Clinical Practice) or regulatory basics module',
            'Join a lab, clinic shadowing program, or HealthTech startup sprint',
            'Practice concise case presentation & evidence communication'
          ]
        },
        {
          phase: 'Phase 4 • Exams & Role Transition (Weeks 20–24)',
          focus: 'Peak readiness & timed mocks',
          topics: [
            'Run weekly timed mock exams & maintain an error-log notebook',
            'Tailor resume for Pharma, Biotech, Digital Health, or Med entrance',
            'Prepare behavioral & clinical ethics interview scenarios',
            'Build connections with researchers, clinicians & HealthTech founders'
          ]
        }
      ]
    }
  ],

  proTracks: [
    {
      id: 'eng',
      name: 'Software & Cloud Engineering',
      roleTargets: {
        Senior: '₹25–48 LPA | $140k–$210k',
        Lead: '₹45–80 LPA | $200k–$320k',
        Director: '₹75L–1.5Cr | $280k–$450k',
        Executive: '₹1.5Cr+ | $400k+ (VP/CTO)'
      },
      skills: [
        { name: 'System Design & Distributed Architecture', impact: '+30–55%', level: 'Senior', defaultProf: 45, why: 'Biggest separator between mid-level coders and high-paying Staff/Principal engineers.', action: 'Design 1 real-world system weekly (URL shortener, chat, payments) and study scaling tradeoffs.' },
        { name: 'Cloud & DevOps (AWS / K8s / Terraform)', impact: '+20–35%', level: 'Senior', defaultProf: 50, why: 'Teams pay a premium for engineers who can ship, scale, and debug production reliably.', action: 'Containerize a service, write Terraform infra, and add observability dashboards.' },
        { name: 'AI-Assisted Engineering & LLM Integration', impact: '+25–45%', level: 'Lead', defaultProf: 40, why: 'Shipping reliable RAG, evals, and AI automation turns you into a 10x product builder.', action: 'Build one production-grade LLM workflow with eval metrics, cost tracking & guardrails.' },
        { name: 'Technical Leadership & RFC Writing', impact: '+35–60%', level: 'Lead', defaultProf: 35, why: 'High salaries reward engineers who multiply entire teams via clear architecture docs.', action: 'Write a 2-page RFC proposal for a bottleneck at work with risks, metrics & phased rollout.' },
        { name: 'Performance, Security & Reliability', impact: '+18–30%', level: 'Senior', defaultProf: 55, why: 'Cutting cloud bills 30% or preventing downtime creates measurable ROI for bonuses.', action: 'Profile a slow endpoint, optimize DB indexes/caching, and document savings.' },
        { name: 'Org Strategy, Hiring & Business Metrics', impact: '+40–80%', level: 'Director', defaultProf: 25, why: 'Director/VP/CTO roles tie compensation directly to revenue, retention & team execution.', action: 'Map your current roadmap directly to revenue, cost, or activation KPIs.' }
      ]
    },
    {
      id: 'data',
      name: 'Data, AI & Analytics',
      roleTargets: {
        Senior: '₹24–45 LPA | $135k–$200k',
        Lead: '₹42–75 LPA | $190k–$310k',
        Director: '₹70L–1.4Cr | $260k–$420k',
        Executive: '₹1.4Cr+ | $380k+ (CDO/VP AI)'
      },
      skills: [
        { name: 'LLM Systems, RAG & Evaluation', impact: '+35–65%', level: 'Senior', defaultProf: 40, why: 'Highest demand niche across startups and enterprises deploying generative AI.', action: 'Build an automated eval harness measuring accuracy, latency, and cost per query.' },
        { name: 'MLOps & Production Pipelines', impact: '+25–40%', level: 'Senior', defaultProf: 35, why: 'Models stuck in notebooks earn zero; deployed, monitored pipelines command top pay.', action: 'Deploy a versioned model pipeline with drift alerts and CI/CD retraining.' },
        { name: 'Causal Inference & Experimentation', impact: '+22–38%', level: 'Lead', defaultProf: 45, why: 'Separates strategic decision scientists from basic dashboard reporters.', action: 'Run a structured A/B or uplift test proposal with power analysis & guardrails.' },
        { name: 'Data Engineering (Spark / dbt / Warehouses)', impact: '+20–35%', level: 'Senior', defaultProf: 50, why: 'Clean reliable data layers unlock every analytics and AI initiative.', action: 'Refactor a messy report query into tested dbt models with lineage docs.' },
        { name: 'Executive Storytelling & ROI Framing', impact: '+30–50%', level: 'Director', defaultProf: 42, why: 'Leaders fund insights they understand and trust in 3 minutes.', action: 'Rewrite your next analysis as a 1-slide exec memo: Insight → Dollar Impact → Action.' },
        { name: 'AI Governance, Risk & Build-vs-Buy', impact: '+35–60%', level: 'Executive', defaultProf: 20, why: 'Critical capability for Head of AI / VP Data roles managing enterprise risk.', action: 'Draft a vendor/model evaluation matrix covering privacy, latency, accuracy & TCO.' }
      ]
    },
    {
      id: 'product',
      name: 'Product, Strategy & Operations',
      roleTargets: {
        Senior: '₹22–42 LPA | $130k–$195k',
        Lead: '₹40–72 LPA | $185k–$285k',
        Director: '₹68L–1.3Cr | $250k–$400k',
        Executive: '₹1.3Cr+ | $360k+ (CPO/COO)'
      },
      skills: [
        { name: 'Monetization, Pricing & P&L Ownership', impact: '+30–55%', level: 'Lead', defaultProf: 35, why: 'Closest skill to company revenue — fastest route to Director/VP comp.', action: 'Model pricing tiers and retention impact on a product you work on.' },
        { name: 'Growth Loops & Retention Analytics', impact: '+25–42%', level: 'Senior', defaultProf: 50, why: 'Compounding activation and retention makes you irreplaceable in any market.', action: 'Instrument a full activation funnel and ship 2 friction-removal experiments.' },
        { name: 'AI Product Strategy & Prototyping', impact: '+25–45%', level: 'Senior', defaultProf: 38, why: 'PMs who can rapidly prototype AI workflows cut cycle times dramatically.', action: 'Turn one repetitive customer pain point into a clickable AI workflow prototype.' },
        { name: 'Executive Communication & Influence', impact: '+30–50%', level: 'Director', defaultProf: 48, why: 'Senior roles win alignment across Eng, Design, Sales, and Legal without authority.', action: 'Practice writing 1-page crisp decision memos with clear recommendation + dissent.' },
        { name: 'Enterprise GTM & Customer Discovery', impact: '+20–35%', level: 'Lead', defaultProf: 40, why: 'Direct customer proximity builds sharper intuition than internal debate.', action: 'Shadow 3 sales/support calls weekly and synthesize top 3 lost-deal reasons.' },
        { name: 'Cross-Org Portfolio Strategy & M&A', impact: '+40–75%', level: 'Executive', defaultProf: 22, why: 'Required to steer multi-product investments and board-level bets.', action: 'Prepare a mock annual investment memo allocating budget across 3 bets.' }
      ]
    },
    {
      id: 'growth',
      name: 'Sales, Marketing & Revenue Growth',
      roleTargets: {
        Senior: '₹18–38 LPA | $110k–$180k',
        Lead: '₹35–65 LPA | $165k–$260k',
        Director: '₹60L–1.2Cr | $230k–$380k',
        Executive: '₹1.2Cr+ | $340k+ (CMO/CRO)'
      },
      skills: [
        { name: 'B2B Enterprise Closing & Negotiation', impact: '+35–70%', level: 'Senior', defaultProf: 42, why: 'High-ticket revenue generators consistently earn top base + variable compensation.', action: 'Master MEDDIC qualification and map multi-stakeholder buying committees.' },
        { name: 'Attribution, CAC/LTV & Paid Funnel Math', impact: '+25–45%', level: 'Senior', defaultProf: 48, why: 'Separates performance marketers from vanity-metric campaign runners.', action: 'Audit your top 3 channels by payback period and net revenue retained.' },
        { name: 'Category Positioning & Messaging', impact: '+22–40%', level: 'Lead', defaultProf: 45, why: 'Clear positioning lifts conversion rates across ads, sales decks, and landing pages.', action: 'Interview 5 best customers to capture exact phrasing of why they switched.' },
        { name: 'AI Content & Outbound Automation', impact: '+20–38%', level: 'Senior', defaultProf: 36, why: 'Small teams armed with smart enrichment & personalization out-produce big teams.', action: 'Build one automated lead-research + personalized outreach test sequence.' },
        { name: 'Revenue Operations & Forecasting', impact: '+30–50%', level: 'Director', defaultProf: 30, why: 'Predictable pipeline forecasting wins board trust and executive promotions.', action: 'Build a stage-conversion velocity report spotting where deals stall.' },
        { name: 'Channel Partnerships & Strategic Alliances', impact: '+25–45%', level: 'Executive', defaultProf: 28, why: 'Unlocks nonlinear enterprise growth without ballooning ad spend.', action: 'Identify 5 complementary tools/agencies sharing your ideal customer profile.' }
      ]
    },
    {
      id: 'finance',
      name: 'Finance, Consulting & Strategy',
      roleTargets: {
        Senior: '₹20–42 LPA | $125k–$195k',
        Lead: '₹38–72 LPA | $180k–$290k',
        Director: '₹68L–1.35Cr | $250k–$420k',
        Executive: '₹1.4Cr+ | $380k+ (CFO/Partner)'
      },
      skills: [
        { name: 'FP&A, Scenario Modeling & Unit Economics', impact: '+25–45%', level: 'Senior', defaultProf: 52, why: 'Founders & CEOs rely on sharp scenario models for hiring and burn decisions.', action: 'Build a driver-based 12-month forecast with base, upside & downside levers.' },
        { name: 'SQL / Python Financial Automation', impact: '+22–40%', level: 'Senior', defaultProf: 32, why: 'Automating close & variance reporting cuts days off monthly cycles.', action: 'Automate one recurring Excel report using Python/Power Query.' },
        { name: 'M&A, Fundraising & Investor Relations', impact: '+35–65%', level: 'Lead', defaultProf: 28, why: 'Capital allocation expertise drives executive compensation & equity upside.', action: 'Study 3 public S-1/DRHP filings and break down valuation drivers.' },
        { name: 'Board Narrative & Decision Framing', impact: '+30–50%', level: 'Director', defaultProf: 40, why: 'Translating numbers into crisp strategic choices elevates you to advisor status.', action: 'Lead every deck with the 3 decisions needed today, then supporting tables.' },
        { name: 'Tax, Compliance & Risk Architecture', impact: '+18–32%', level: 'Lead', defaultProf: 45, why: 'Protects company margins during cross-border growth and audits.', action: 'Create a risk register mapping top 5 margin/compliance exposures + owners.' },
        { name: 'Capital Allocation & Turnaround Strategy', impact: '+40–80%', level: 'Executive', defaultProf: 22, why: 'Core CFO/Partner skill that drives long-term enterprise value creation.', action: 'Evaluate every business unit on ROIC vs. growth investment priority.' }
      ]
    }
  ],

  businessIndustries: [
    {
      id: 'microsaas',
      name: 'AI Automation & Micro-SaaS',
      emoji: '🤖',
      bestFor: 'Both (Strongest for Dev/Product Pros & Tech Students)',
      capital: '₹0 – ₹15,000 ($0–$180)',
      time: '8–15 hrs/week',
      margin: '75–90% Gross Margin',
      skills: ['Problem Discovery', 'No-Code / Coding', 'AI APIs', 'Landing Page Copy', 'Customer Support'],
      revenue: 'Monthly subscriptions ($15–$99/mo) or setup retainer + monthly maintenance',
      why: 'Huge global demand from small businesses wanting automated leads, invoices, support, and content without hiring full-time engineers.',
      steps: [
        'Interview 10 owners in 1 boring niche (clinics, real estate, coaching, logistics) to find a costly manual task.',
        'Build a narrow v1 workflow/web tool in 2 weeks solving JUST that one pain point.',
        'Pre-sell to 3 pilot users at a founding discount before polishing extras.',
        'Document results as short Loom/case-study videos to attract recurring inbound clients.',
        'Systematize onboarding, payments (Stripe/Razorpay), and analytics; reinvest profits.'
      ],
      tools: ['Cursor / VS Code', 'Supabase / Firebase', 'n8n / Make', 'Stripe / Razorpay', 'Vercel / Netlify']
    },
    {
      id: 'edtech',
      name: 'EdTech, Cohort Coaching & Digital Products',
      emoji: '📚',
      bestFor: 'Both (Ideal for Students topping exams & Experienced Pros)',
      capital: '₹0 – ₹8,000 ($0–$100)',
      time: '5–12 hrs/week',
      margin: '80–95% Gross Margin',
      skills: ['Structured Teaching', 'Content Distribution', 'Community Building', 'Sales Pages'],
      revenue: 'Templates/playbooks, live weekend cohorts, mock interview prep, 1:1 mentorship',
      why: 'People gladly pay to compress 6 months of confusion into a clear roadmap, template pack, or accountability sprint.',
      steps: [
        'Pick one specific outcome (e.g., "Crack SQL Interviews in 14 Days" or "Exam Sprint System").',
        'Share daily short actionable lessons publicly on LinkedIn, YouTube, or Instagram for 30 days.',
        'Launch a low-cost starter kit (PDF/Notion template/guide) to validate willingness to pay.',
        'Run a live 2-week paid cohort for 10–20 learners and collect video testimonials.',
        'Turn the best recorded modules into an evergreen self-paced course + community.'
      ],
      tools: ['Notion', 'Canva', 'Zoom / Meet', 'Gumroad / Topmate / Razorpay', 'WhatsApp/Discord Community']
    },
    {
      id: 'agency',
      name: 'Productized Freelance Agency',
      emoji: '💼',
      bestFor: 'Both (Fastest path to first cashflow)',
      capital: '₹0 – ₹5,000 ($0–$60)',
      time: '10–20 hrs/week',
      margin: '60–80% Net Margin',
      skills: ['1 High-Value Skill (Web/Design/Video/SEO/Ads)', 'Cold Outreach', 'Client Delivery', 'SOPs'],
      revenue: 'Fixed-scope monthly retainers ($500–$3,000+/client or ₹15k–₹1.5L/mo)',
      why: 'Zero inventory, instant cashflow, and teaches you real sales, pricing, and operations skills that pay dividends forever.',
      steps: [
        'Package 1 crystal-clear offer (e.g., "4 Short-Form Reels/wk" or "High-Converting Landing Page in 7 Days").',
        'Build 2–3 sharp sample deliverables or mock redesigns to prove quality.',
        'Send 15 personalized value-first audits/messages per day to target decision-makers.',
        'Close your first 2 retainer clients, deliver obsessively, and ask for referrals.',
        'Write repeatable SOP checklists and hire part-time freelancers to scale beyond your own hours.'
      ],
      tools: ['Figma / CapCut / Webflow', 'Loom', 'Notion CRM', 'Calendly', 'Wise / Razorpay']
    },
    {
      id: 'd2c',
      name: 'E-Commerce, D2C & Print-on-Demand',
      emoji: '🛍️',
      bestFor: 'Both (Great for creative marketers & ops-minded builders)',
      capital: '₹5,000 – ₹75,000 ($60–$900)',
      time: '10–15 hrs/week',
      margin: '30–55% Gross Margin',
      skills: ['Niche Branding', 'Short-Form Video Marketing', 'Supplier Sourcing', 'Unit Economics'],
      revenue: 'Direct product sales, bundles, subscriptions & repeat WhatsApp/email orders',
      why: 'Focused micro-brands solving niche identity or utility problems thrive online without needing massive retail distribution.',
      steps: [
        'Validate demand first with 1 hero SKU or print-on-demand designs (avoid heavy dead stock).',
        'Calculate exact unit economics: Price − COGS − Shipping − Payment Fee − Ads = Profit.',
        'Shoot 20 authentic short demo/UGC videos showing real use cases.',
        'Launch a clean single-product storefront with COD/UPI/card checkout and fast support.',
        'Track repeat orders and introduce complementary bundles once first SKU sells consistently.'
      ],
      tools: ['Shopify / WooCommerce', 'Printrove / Qikink / Local Suppliers', 'Meta Ads', 'Canva', 'Shiprocket']
    },
    {
      id: 'b2bdata',
      name: 'B2B Research, FinTech Tools & Newsletters',
      emoji: '📊',
      bestFor: 'Working Professionals & Analytical Students',
      capital: '₹0 – ₹10,000 ($0–$120)',
      time: '6–10 hrs/week',
      margin: '75–90% Gross Margin',
      skills: ['Research Synthesis', 'Data Visualization', 'Writing', 'Audience Growth'],
      revenue: 'Sponsorships, paid pro tier subscriptions, niche consulting & tool affiliates',
      why: 'Decision-makers pay handsomely for signal over noise — curated industry briefs, benchmarks, and spreadsheets save them hours.',
      steps: [
        'Choose a sharp industry vertical (EV supply chain, Indian SaaS, Healthcare AI, Personal Finance).',
        'Publish a consistent weekly brief with original charts, benchmarks, or curated deals.',
        'Grow your first 1,000 targeted subscribers via LinkedIn summaries & cross-promotions.',
        'Monetize with niche sponsors, a paid deep-dive report, or advisory calls.',
        'Convert popular spreadsheets/trackers into a lightweight paid SaaS dashboard.'
      ],
      tools: ['Beehiiv / Substack', 'Google Sheets / Python', 'Figma / Datawrapper', 'LinkedIn', 'Stripe / Razorpay']
    },
    {
      id: 'localtech',
      name: 'Local Services + Digital Upgrade',
      emoji: '⚡',
      bestFor: 'Both (Low competition, high real-world trust)',
      capital: '₹10,000 – ₹50,000 ($120–$600)',
      time: '10–18 hrs/week',
      margin: '40–65% Net Margin',
      skills: ['Local SEO', 'WhatsApp Automation', 'Operations', 'Trust & Follow-up'],
      revenue: 'Per-booking commission, monthly subscription packages, or managed service fee',
      why: 'Most offline businesses (salons, gyms, clinics, tutoring, cleaning, repairs) still run on missed calls and paper registers.',
      steps: [
        'Pick 1 local service category within 5–10 km where repeat bookings happen monthly.',
        'Set up Google Business Profile, online booking, automated WhatsApp reminders & QR reviews.',
        'Offer a free 7-day pilot or commission-per-booked-customer deal to your first 2 partners.',
        'Measure extra bookings generated and lock in a monthly management or profit-share plan.',
        'Duplicate the exact playbook across 10+ businesses in nearby neighborhoods.'
      ],
      tools: ['Google Business Profile', 'WhatsApp Business API', 'Google Sheets / CRM', 'Razorpay Payment Links', 'Canva']
    }
  ],

  createDemoTasks() {
    const now = Date.now();
    const min = 60 * 1000;
    const hr = 60 * min;
    const isoLocal = (ms) => {
      const d = new Date(ms);
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };

    return [
      {
        id: 't-1',
        title: 'Revise Graphs (BFS/DFS) & Solve 3 Timed Problems',
        category: 'student',
        impact: 4,
        deadline: isoLocal(now + 45 * min),
        duration: 75,
        slot: 'morning',
        subject: 'DSA & Placement',
        notes: 'Notice: Only ~45m left for a 75m estimate — triggers Sprint Sathi "Can\'t finish on time" alert!',
        done: false,
        createdAt: now - 3 * hr
      },
      {
        id: 't-2',
        title: 'Draft System Design Notes: Caching & Rate Limiting',
        category: 'pro',
        impact: 4,
        deadline: isoLocal(now + 5 * hr),
        duration: 60,
        slot: 'afternoon',
        subject: 'High-Salary Skill',
        notes: 'Compare Redis TTL strategies, token bucket vs sliding window, and failure fallbacks.',
        done: false,
        createdAt: now - 2 * hr
      },
      {
        id: 't-3',
        title: 'Validate 1 Business Niche & DM 5 Potential Pilot Users',
        category: 'business',
        impact: 3,
        deadline: isoLocal(now + 18 * hr),
        duration: 45,
        slot: 'evening',
        subject: 'Business Setup',
        notes: 'Ask about their most repetitive weekly workflow and whether they would pay for automation.',
        done: false,
        createdAt: now - 90 * min
      },
      {
        id: 't-4',
        title: 'Complete SQL Window Functions Practice Sheet',
        category: 'student',
        impact: 3,
        deadline: isoLocal(now + 26 * hr),
        duration: 50,
        slot: 'night',
        subject: 'Databases / Analytics',
        notes: 'Focus on ROW_NUMBER, RANK, LAG/LEAD, and running totals for interviews.',
        done: false,
        createdAt: now - 60 * min
      },
      {
        id: 't-5',
        title: 'Update Resume Metrics & LinkedIn Headline',
        category: 'pro',
        impact: 2,
        deadline: isoLocal(now - 2 * hr),
        duration: 30,
        slot: 'evening',
        subject: 'Career Growth',
        notes: 'Example completed/overdue item to test quick reschedule or mark done actions.',
        done: true,
        createdAt: now - 24 * hr
      }
    ];
  }
};
