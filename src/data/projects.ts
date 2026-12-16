import ariaImage from "./aria.png";
import clinicalaiImage from "./clinical.png";
import fakeJobImage from "./fakejobdetecor.png";
import unhChatbotImage from "./unh-chatbot.png";
import paysplitImage from "./paysplit.png";
import caseReviewImage from "./bank transaction.png";
import foodTrackerImage from "./food-tracker.png";

export const projects = [
  {
    id: "food-tracker",
    title: "Food Tracker — Photo to Calories & Macros",
    subtitle:
      "Snap a meal. A vision model names each food, estimates grams, and logs calories, protein, carbs, and fat.",
    description:
      "A photo-to-nutrition app. Qwen2.5-VL identifies foods and estimates portions, USDA FoodData Central supplies nutrients per 100 g, and each user's meals, goals, and custom foods are stored in Supabase.",
    highlights: [
      "Open-source vision model (Qwen2.5-VL-7B-Instruct) returns foods and grams as JSON; USDA lookup supplies calories and macros",
      "Per-item breakdown with \"Maybe\" alternatives, saved My Foods that override the model, and manual cooking-oil entry",
      "Email/password auth with Row Level Security so meals, goals, and My Foods stay per user",
      "Measured on the Nutrition5k test split (30 plates): calorie MAE dropped from 133 kcal to 45 kcal",
    ],
    tech: [
      "Qwen2.5-VL",
      "FastAPI",
      "React",
      "Modal",
      "Supabase",
      "USDA FoodData Central",
      "Vite",
    ],
    image: foodTrackerImage,
    githubUrl: "https://github.com/raju8309/Food_tracking_app",
    demoUrl: "https://foodtrackingapp-psi.vercel.app/",
    implementation: [
      {
        title: "Step 1: Vision model on serverless GPU",
        bullets: [
          "Loaded Qwen2.5-VL-7B-Instruct in bf16 with Hugging Face Transformers",
          "Hosted FastAPI on Modal with L4 / A10G / L40S fallback, scale-to-zero, and weights cached on a Volume",
          "Prompt returns a JSON list of foods and estimated grams",
        ],
      },
      {
        title: "Step 2: USDA nutrient lookup",
        bullets: [
          "Matched each food to USDA FoodData Central (Foundation, SR Legacy, FNDDS)",
          "Computed calories, protein, carbs, and fat from per-100 g values and the estimated mass",
          "Rejected oil and dressing mismatches so a misread condiment cannot dominate the meal",
        ],
      },
      {
        title: "Step 3: Corrections a person can trust",
        bullets: [
          "Per-item breakdown with Maybe alternatives when the model is unsure",
          "My Foods stores label values (for example 1 slice of bread = 60 kcal, 3 g protein) and overrides the estimate",
          "Cooking oil is added by hand instead of guessed",
        ],
      },
      {
        title: "Step 4: Auth and per-user storage",
        bullets: [
          "React + Vite frontend on Vercel",
          "Supabase Postgres and email/password auth, with Row Level Security on meals, profiles, and my_foods",
          "Only the Supabase anon key ships in the frontend; USDA and model secrets stay in Modal",
        ],
      },
      {
        title: "Step 5: Evaluation before each change",
        bullets: [
          "Re-ran eval_baseline.py on 30 Nutrition5k plates before shipping a prompt or matching change",
          "Baseline calorie MAE was 133 kcal; the shipped version is 45 kcal",
          "A piece-counting prompt that counted every item regressed to 90 kcal and 109 g and was reverted",
        ],
      },
    ],
  },
  {
    id: "aria-customer-support",
    title: "Aria — Autonomous Customer Support Agent",
    subtitle: "LangGraph · FastAPI · React · Anthropic Claude · Chroma",
    description:
      "An autonomous customer support agent that resolves tickets end-to-end without human handoff on the happy path. Built with a 5-node LangGraph state machine, two-layer escalation system, and retrieval-augmented generation with citation grounding.",
    highlights: [
      "Built 5-node LangGraph state machine with stateful checkpointing for pause/resume/inspect capabilities",
      "Implemented two-layer escalation system (regex pre-checks + LLM evaluation) with 7 trigger types to prevent over-escalation",
      "Retrieval-augmented generation with Chroma vector store — every claim cited, zero ungrounded responses",
      "27-test pytest suite with deterministic conversation fixtures for regression testing without API calls",
    ],
    tech: ["Python", "LangGraph", "FastAPI", "React", "Anthropic Claude Sonnet", "Chroma", "pytest", "Vite", "Tailwind"],
    image: ariaImage,
    githubUrl: "https://github.com/raju8309/Aria_agent-",
    demoUrl: "",
    implementation: [
      {
        title: "Step 1: LangGraph State Machine Design",
        bullets: [
          "Structured Aria as a 5-node graph: triage → retrieve → agent → evaluate → (reply | escalate)",
          "Implemented stateful checkpointing for pause/resume/inspect capabilities",
          "Each node as pure function over conversation state with explicit routing logic",
        ],
      },
      {
        title: "Step 2: Triage & Intent Classification",
        bullets: [
          "Built triage node to classify intent and assess risk level",
          "Implemented initial routing decisions based on user message analysis",
        ],
      },
      {
        title: "Step 3: Retrieval-Augmented Generation",
        bullets: [
          "Integrated Chroma vector store for knowledge base citations",
          "Required citation IDs for all factual claims in agent responses",
          "Built retrieval node to pull relevant context before agent generation",
        ],
      },
      {
        title: "Step 4: Agent Node with Claude Sonnet",
        bullets: [
          "Implemented agent node using Anthropic Claude Sonnet 4.5",
          "Generated responses grounded in retrieved citations",
          "Attached citation IDs to every factual claim",
        ],
      },
      {
        title: "Step 5: Two-Layer Escalation System",
        bullets: [
          "Layer 1: Regex pre-checks for fast/cheap detection (legal language, profanity, explicit human request)",
          "Layer 2: LLM contextual evaluation for nuanced triggers (frustration patterns, repeated failures)",
          "7 trigger types: legal threats, severe sentiment, low confidence, repeated failures, sensitive topics, policy edges, explicit user request",
        ],
      },
      {
        title: "Step 6: Evaluation & Confidence Checking",
        bullets: [
          "Built evaluator node for confidence scoring and output validation",
          "Implemented criteria for determining when to reply vs escalate",
          "Validated response quality before sending to user",
        ],
      },
      {
        title: "Step 7: Testing Infrastructure",
        bullets: [
          "Created 27-test pytest suite covering routing logic and output parsing",
          "Built end-to-end graph execution tests with mocked LLM at LangChain interface",
          "Deterministic conversation fixtures for regression testing without API calls",
        ],
      },
      {
        title: "Step 8: Frontend Operations Console",
        bullets: [
          "Built Vite + Tailwind React console with 6 navigable views",
          "Live backend health, KB citation display, escalation-trigger panel",
          "Conversation history, knowledge base browser, and metrics dashboard",
        ],
      },
      {
        title: "Step 9: Backend API with FastAPI",
        bullets: [
          "Implemented FastAPI backend for conversation state management",
          "Built REST endpoints for graph execution and state inspection",
          "Integrated with LangGraph runtime for production deployment",
        ],
      },
    ],
  },
  {
    id: "clinical-ai",
    title: "ClinicalAI — Multilingual Patient Assistant",
    subtitle: "AI-Powered Clinical Documentation & Diagnosis Support for Small Clinics",
    description:
      "A full-stack multilingual patient assistant designed specifically for small and independent clinics. Gives doctors AI-powered symptom analysis with explainable diagnosis, automated SOAP note generation from doctor-patient conversations, and voice-to-text symptom input in English, Hindi, and Spanish — all deployable for under $7/month.",
    highlights: [
      "Achieved 98% cross-validated accuracy on symptom classification using Logistic Regression with TF-IDF across 41 diseases and 131 symptoms",
      "Reduced SOAP note documentation time from 10 minutes to under 30 seconds per patient visit — recovering over 3 hours daily for clinics seeing 20 patients",
      "Multilingual voice support in English, Hindi, and Spanish using OpenAI Whisper API — removing language barriers for 67M+ non-English speakers in the US",
      "Lightweight Docker deployment under 300MB on Render — making enterprise-grade clinical AI accessible to small clinics at 1/100th the cost of alternatives",
    ],
    tech: ["Python", "FastAPI", "React", "Anthropic Claude Sonnet", "OpenAI Whisper API", "scikit-learn", "PostgreSQL", "Docker", "GitHub Actions", "Render"],
    image: clinicalaiImage,
    githubUrl: "https://github.com/raju8309/Clinical_AI",
    demoUrl: "https://clinical-ai-1.onrender.com",
    implementation: [
      {
        title: "Step 1: ML Symptom Classification",
        bullets: [
          "Trained on Kaggle Disease-Symptom dataset: 4,920 samples, 41 diseases, 131 symptom features",
          "Evaluated Random Forest, SVM, XGBoost — Logistic Regression + TF-IDF achieved best 98% accuracy",
          "Outputs ranked conditions with confidence scores, triggered symptoms, and plain-language explanations",
        ],
      },
      {
        title: "Step 2: Claude Sonnet LLM Pipelines",
        bullets: [
          "Symptom Analysis Pipeline: Takes patient description, runs ML classifier, generates structured diagnosis with urgency and next steps",
          "SOAP Note Pipeline: Transforms raw doctor-patient conversation into structured Subjective, Objective, Assessment, and Plan notes",
          "Clinical accuracy prompts flag uncertainty, avoid overconfidence, and always recommend professional review",
        ],
      },
      {
        title: "Step 3: Voice Input with OpenAI Whisper",
        bullets: [
          "Routed audio through OpenAI Whisper API instead of local 2GB+ model",
          "Kept Docker image under 300MB for deployment on standard web hosts",
          "Multilingual support: English, Hindi, Spanish for both text and voice transcription",
        ],
      },
      {
        title: "Step 4: FastAPI Backend Architecture",
        bullets: [
          "Built FastAPI app with JWT authentication and SQLAlchemy ORM",
          "PostgreSQL for persistent patient history with isolated records per doctor account",
          "API endpoints for symptom checking, SOAP generation, voice transcription, and history retrieval",
          "Docker container deployed on Render Web Service with environment variable management",
        ],
      },
      {
        title: "Step 5: React Frontend Development",
        bullets: [
          "Single-page React app with three core views: Symptom Checker, Note Writer, Patient History",
          "Persistent language selection across sessions",
          "SOAP note PDF download using jsPDF",
          "Static site deployed on Render",
        ],
      },
      {
        title: "Step 6: CI/CD Pipeline with GitHub Actions",
        bullets: [
          "Five-stage pipeline triggered on every push to main",
          "Backend tests with pytest, React frontend build",
          "Docker image build and push to registry",
          "Backend deploy to Render, frontend static site update",
          "Full pipeline completes in under 3 minutes",
        ],
      },
      {
        title: "Step 7: Testing & Quality Assurance",
        bullets: [
          "5 automated pytest tests with 100% pass rate",
          "API response time under 500ms",
          "Cross-validated ML model accuracy verification",
        ],
      },
      {
        title: "Step 8: Results & Impact Analysis",
        bullets: [
          "Metric: 98% symptom classifier accuracy, 41 diseases covered, 131 symptoms recognized",
          "Metric: 3 languages supported, Docker image under 300MB, CI/CD under 3 minutes",
          "Impact: Doctors save 3+ hours daily, patients overcome language barriers, clinics deploy for $7/month",
          "Impact: Demonstrates explainable clinical AI without massive infrastructure requirements",
        ],
      },
    ],
  },
  {
    id: "fake-job-detector",
    title: "Fake Job Posting Detector",
    subtitle: "Python, NLP, TF-IDF, Logistic Regression, RAG, MLflow • Aug. 2025 – Dec. 2025",
    description:
      "An advanced security tool that utilizes Natural Language Processing (NLP) and machine learning to classify online job postings as real or fraudulent with probability-based risk scoring.",
    highlights: [
      "Built an AI-powered fake job detection system with NLP/ML classification, probability-based risk scoring, and SHAP model explainability for transparent fraud detection",
      "Implemented multi-agent verification (web search investigator, email/domain auditor) and RAG memory bank with TF-IDF similarity search to identify fraud patterns from historical data",
      "Developed production-ready FastAPI backend with MLflow experiment tracking, Docker containerization, async pipelines, and memory-optimized deployment (512Mi) using lazy loading and chunked processing"
    ],
    tech: ["Python", "NLP", "TF-IDF", "Logistic Regression", "RAG", "MLflow", "SHAP", "FastAPI", "Docker", "Next.js", "Render", "Vercel"],
    image: fakeJobImage,
    githubUrl: "https://github.com/raju8309/fake-job-detector",
    demoUrl: "https://fake-job-detector-iota.vercel.app",
    implementation: [
      {
        title: "Step 1: Data Prep & Labeling",
        bullets: [
          "Prepared a dataset of job postings with real/fake labels.",
          "Cleaned and normalized text fields for consistent feature extraction.",
        ],
      },
      {
        title: "Step 2: Feature Engineering (TF-IDF)",
        bullets: [
          "Engineered TF-IDF features to capture scam-like linguistic patterns.",
          "Tuned vectorizer settings (n-grams/stopwords) for better signal.",
        ],
      },
      {
        title: "Step 3: Model Training & Evaluation",
        bullets: [
          "Trained a Logistic Regression classifier for fraud detection.",
          "Evaluated performance and calibrated outputs for probability-based scoring.",
        ],
      },
      {
        title: "Step 4: FastAPI Inference Service",
        bullets: [
          "Built a FastAPI backend for model inference.",
          "Created endpoints to accept posting text and return risk probability.",
        ],
      },
      {
        title: "Step 5: Optional Live Scanning Integration",
        bullets: [
          "Structured the backend to integrate with external job board APIs for live scanning.",
          "Designed the system for scalable request handling.",
        ],
      },
      {
        title: "Step 6: Frontend UI",
        bullets: [
          "Built a Next.js frontend to submit job posting text and view results.",
          "Displayed probability score and interpretation for end users.",
        ],
      },
      {
        title: "Step 7: Deployment",
        bullets: [
          "Deployed backend on Render.",
          "Deployed frontend on Vercel.",
          "Verified end-to-end inference in production.",
        ],
      },
    ],
  },
  {
    id: "unh-graduate-catalog-chatbot",
    title: "ASK UNH: Graduate Catalog Chatbot",
    subtitle: "AI Internship Project • Aug – Dec 2025",
    description:
      "An AI-powered information retrieval chatbot for the UNH Graduate Catalog, designed to improve answer relevance through structured chunking and ranking-based retrieval boosts.",
    highlights: [
      "Worked in a 4-member Agile team using GitHub, feature branches, and code reviews",
      "Processed UNH Graduate Catalog into structured chunks using contextual headers",
      "Enhanced retrieval quality using tier ranking and program-based boosts",
      "Achieved ~95% accuracy using BERTScore, SBERT similarity, and recall@k",
      "Integrated evaluation dashboards to visualize results and track progress",
    ],
    tech: ["Python", "RAG", "NLP", "SBERT", "BERTScore", "Recall@K", "GitHub", "Agile"],
    image: unhChatbotImage,
    githubUrl: "https://github.com/raju8309/UNH-chatbot",
    demoUrl: "",
    implementation: [
      {
        title: "Step 1: Catalog Ingestion & Chunking",
        bullets: [
          "Converted catalog content into structured chunks using contextual headers.",
          "Standardized chunk metadata to support ranking and filtering.",
        ],
      },
      {
        title: "Step 2: Retrieval Ranking",
        bullets: [
          "Implemented tier-based ranking and program-based boosts to improve relevance.",
          "Iterated on ranking logic based on evaluation feedback.",
        ],
      },
      {
        title: "Step 3: Evaluation",
        bullets: [
          "Measured retrieval/answer quality with BERTScore, SBERT similarity, and recall@k.",
          "Tracked progress and regressions with consistent evaluation runs.",
        ],
      },
      {
        title: "Step 4: Dashboarding",
        bullets: [
          "Built evaluation dashboards to visualize metrics and compare iterations.",
          "Shared results with the team to align on improvements.",
        ],
      },
      {
        title: "Step 5: Team Workflow",
        bullets: [
          "Delivered features through GitHub branching strategy and code reviews.",
          "Collaborated in an Agile process with consistent iteration cycles.",
        ],
      },
    ],
  },
  {
    id: "paysplit-ai",
    title: "PaySplit AI — Multi-Card Payment Splitting",
    subtitle: "Fintech Web Application & Chrome Extension • AI-Powered Payment Optimization",
    description:
      "A fintech web application and Chrome extension that uses AI to automatically split a single online payment across multiple credit cards, maximizing cashback rewards and preventing declined transactions — built by a 3-person founding team while completing graduate school.",
    highlights: [
      "Built AI recommendation engine analyzing card balance, rewards rate, and merchant category for optimal split allocation",
      "Integrated XGBoost fraud detection with sub-50ms inference using FastAPI app.state optimization",
      "Developed Chrome Extension with MutationObserver for SPA-aware checkout detection across 500+ sites",
      "Achieved 95%+ fraud detection accuracy and deployed full Stripe payment flow with real-time monitoring"
    ],
    tech: ["React", "FastAPI", "XGBoost", "PyTorch", "Chrome Extension", "DynamoDB", "Stripe", "AWS", "Docker", "CI/CD"],
    image: paysplitImage,
    githubUrl: "https://github.com/raju8309/PaySplit.AI-startup",
    demoUrl: "https://www.paysplit.in/",
    implementation: [
      {
        title: "Step 1: Architecture Design",
        bullets: [
          "Designed full-stack fintech architecture with AI recommendation engine",
          "Planned multi-card allocation system with fraud detection integration",
        ],
      },
      {
        title: "Step 2: AI Recommendation Engine",
        bullets: [
          "Built SVD-based card allocation engine optimizing limit, balance, and category multipliers",
          "Implemented real-time analysis of connected cards for optimal split recommendations",
        ],
      },
      {
        title: "Step 3: Fraud Detection Integration",
        bullets: [
          "Embedded XGBoost + PyTorch fraud model in FastAPI app.state for sub-50ms inference",
          "Achieved 95%+ fraud detection accuracy on held-out transaction data",
        ],
      },
      {
        title: "Step 4: Chrome Extension Development",
        bullets: [
          "Built extension with MutationObserver for SPA-aware checkout detection",
          "Implemented automatic detection across React and Next.js storefronts on 500+ sites",
        ],
      },
      {
        title: "Step 5: Payment Processing",
        bullets: [
          "Integrated Stripe webhooks for real-time payment event processing",
          "Implemented complete checkout session management with success/cancel handling",
        ],
      },
      {
        title: "Step 6: Database & Storage",
        bullets: [
          "Utilized DynamoDB for flexible schema and horizontal scaling of card/transaction data",
          "Designed data architecture for high-throughput payment processing",
        ],
      },
      {
        title: "Step 7: Deployment & Infrastructure",
        bullets: [
          "Deployed on AWS with PostgreSQL + Redis data layer",
          "Implemented Docker + GitHub Actions CI/CD across 8+ feature branches",
        ],
      },
      {
        title: "Step 8: Monitoring & Dashboard",
        bullets: [
          "Built real-time fraud monitoring dashboard with live ML inference",
          "Implemented comprehensive logging and error tracking for production stability",
        ],
      },
    ],
  },
  {
    id: "case-review-agent",
    title: "Case Review Agent — AI Compliance System",
    subtitle: "AI-Powered Transaction Investigation & Citation Verification System for Banking Compliance",
    description:
      "An AI agent that investigates flagged bank transactions, decides whether to escalate or clear them, and writes up its reasoning — plus an eval harness that checks whether its reasoning actually matches the records it looked at. That second part is the point: an agent can reach the right decision for a reason it invented. For a bank that's a compliance failure even when the answer is correct, because the audit trail is fiction.",
    highlights: [
      "Built tool-based architecture with source tracking (S1, S2, etc.) for every agent decision",
      "Implemented mechanical verification system that parses claims and validates against cited records without LLM judgment",
      "Achieved 100% decision accuracy (25/25) and 95% citation support rate (69/73) on test cases with planted suspicious patterns",
      "Identified key insight: correctness alone is insufficient — verification revealed even right decisions can have wrong reasoning",
    ],
    tech: ["Python", "FastAPI", "Anthropic Claude", "Mechanical Verification", "Web UI", "Uvicorn"],
    image: caseReviewImage,
    githubUrl: "https://github.com/raju8309/Review_agent",
    demoUrl: "",
    implementation: [
      {
        title: "Step 1: Tool-Based Architecture Design",
        bullets: [
          "Designed four structured tools: customer lookup, transaction history, policy search, watchlist screening",
          "All tools return JSON records, not prose, for mechanical verification",
          "Every tool call logged with unique source_id (S1, S2, etc.) for citation tracking",
        ],
      },
      {
        title: "Step 2: Agent Decision Engine",
        bullets: [
          "Built investigator agent using Anthropic Claude for escalate/clear decisions",
          "Agent makes decisions with proper policy citations from AML regulations",
          "Implemented mock mode with rule-based logic for testing without API costs",
        ],
      },
      {
        title: "Step 3: Mechanical Verification System",
        bullets: [
          "Built checker that parses claims for numbers, entities, and IDs",
          "Validates each claim against the cited record with three verdicts: SUPPORTED, WRONG_SOURCE, UNSUPPORTED",
          "No LLM judgment in verification for reproducibility and auditability",
        ],
      },
      {
        title: "Step 4: Test Case Generation",
        bullets: [
          "Created 25 test cases with planted suspicious patterns: structuring, circular flows, watchlist matches, volume spikes",
          "Deliberately planted broken citations to demonstrate verification system catching audit trail failures",
        ],
      },
      {
        title: "Step 5: Evaluation & Results",
        bullets: [
          "Achieved 100% decision accuracy (25/25 correct escalate/clear decisions)",
          "Achieved 95% citation support rate (69/73 claims backed by cited record)",
          "5% broken citations were caught by verification system, demonstrating audit failure detection",
        ],
      },
      {
        title: "Step 6: Web UI Development",
        bullets: [
          "Built analyst review queue interface showing case details, agent decisions, and verification results",
          "Displays claims with source citations and verdicts (SUPPORTED, WRONG_SOURCE, UNSUPPORTED)",
          "Analyst can approve or reject agent decisions with full audit trail visibility",
        ],
      },
      {
        title: "Step 7: Key Insight & Impact",
        bullets: [
          "Finding: correctness alone is insufficient — even right decisions can have wrong reasoning",
          "This is the failure mode that passes casual review but fails an audit",
          "Prototype for real compliance problem: ensuring AI agents can prove their work in regulated industries",
        ],
      },
    ],
  },
];