import { useState, useEffect, useRef, useMemo } from "react";

/* ============================================================================
   INLINE VECTOR ICON SUITE (ZERO DEPENDENCY & INSTANT BUNDLING)
   ============================================================================ */
const createIcon = (paths) => {
  const IconComponent = ({ className = "w-4 h-4", size }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths}
    </svg>
  );
  return IconComponent;
};

const ChevronDown = createIcon(<path d="m6 9 6 6 6-6" />);
const ChevronRight = createIcon(<path d="m9 18 6-6-6-6" />);
const Code = createIcon(
  <>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </>
);
const LineChart = createIcon(
  <>
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </>
);
const Leaf = createIcon(
  <>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </>
);
const HeartHandshake = createIcon(
  <>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
  </>
);
const Trophy = createIcon(
  <>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </>
);
const Cpu = createIcon(
  <>
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <rect width="6" height="6" x="9" y="9" rx="1" />
    <path d="M15 2v2" />
    <path d="M15 20v2" />
    <path d="M2 15h2" />
    <path d="M2 9h2" />
    <path d="M20 15h2" />
    <path d="M20 9h2" />
    <path d="M9 2v2" />
    <path d="M9 20v2" />
  </>
);
const Database = createIcon(
  <>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5V19A9 3 0 0 0 21 19V5" />
    <path d="M3 12A9 3 0 0 0 21 12" />
  </>
);
const Sparkles = createIcon(
  <>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </>
);
const ExternalLink = createIcon(
  <>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </>
);
const Github = createIcon(
  <>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </>
);
const Linkedin = createIcon(
  <>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </>
);
const Mail = createIcon(
  <>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </>
);
const Phone = createIcon(
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
);
const FileText = createIcon(
  <>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </>
);
const Search = createIcon(
  <>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </>
);
const Zap = createIcon(
  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
);
const Layers = createIcon(
  <>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </>
);
const Activity = createIcon(
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
);
const Award = createIcon(
  <>
    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
    <circle cx="12" cy="8" r="6" />
  </>
);
const GraduationCap = createIcon(
  <>
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </>
);
const MapPin = createIcon(
  <>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </>
);
const X = createIcon(
  <>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </>
);
const Compass = createIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </>
);
const RotateCcw = createIcon(
  <>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </>
);
const Copy = createIcon(
  <>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>
);
const Check = createIcon(<path d="M20 6 9 17l-5-5" />);
const ArrowUpRight = createIcon(
  <>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </>
);
const GitBranch = createIcon(
  <>
    <line x1="6" x2="6" y1="3" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 0 1-9 9" />
  </>
);
const Server = createIcon(
  <>
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
    <line x1="6" x2="6.01" y1="6" y2="6" />
    <line x1="6" x2="6.01" y1="18" y2="18" />
  </>
);
const Briefcase = createIcon(
  <>
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </>
);

/* ============================================================================
   PERSONAL PORTFOLIO DATA — AMARTYA SEN
   ============================================================================ */

const PERSONAL_INFO = {
  name: "Amartya Sen",
  role: "AI & Machine Learning Engineer • Full-Stack Developer",
  tagline: "Designing intelligent software, deep-learning pipelines, and resilient full-stack systems.",
  university: "Lovely Professional University (LPU)",
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  graduation: "Class of 2028",
  cgpa: "8.41",
  matriculation: "91.6%",
  intermediate: "72.6%",
  email: "amartya.of.sen.is.18@gmail.com",
  phone: "+91-9877520709",
  linkedin: "https://www.linkedin.com/in/amartya-sen/",
  github: "https://github.com/AmartyaSen23/",
  cvUrl: "/Upgraded_CV_Amartya.pdf",
  avatarUrl: "/LinkedIn_Pfp.jpg",
  location: "Punjab / Assam, India",
};

const PROJECTS = [
  {
    id: "socrates-ai",
    title: "Socrates AI",
    subtitle: "Autonomous Equity Research & SEC Filing RAG Platform",
    category: "ai",
    featured: true,
    badge: "Live Web App",
    date: "2025 – 2026",
    accent: "indigo",
    icon: Cpu,
    liveUrl: "https://socrates-frontend-blush.vercel.app/",
    apiUrl: "https://socrates-backend-kbyq.onrender.com",
    githubUrl: "https://github.com/AmartyaSen23",
    stats: [
      { label: "Cache Response", value: "< 450ms" },
      { label: "Filing Pipeline", value: "SEC EDGAR XBRL + RAG" },
      { label: "Vector Search", value: "Cohere v3 + pgvector" },
      { label: "Frontend", value: "Next.js 16 + React 19" },
    ],
    summary:
      "A full-stack AI financial research platform pairing an asynchronous FastAPI backend with a Next.js 16 & React 19 interface. Automatically ingests official SEC EDGAR filings, live macroeconomic indicators (FRED), and market news to synthesize cited research reports using multi-query vector RAG and Groq LLMs.",
    highlights: [
      "2-Phase SEC EDGAR XBRL & 5-Layer Valuation Pipeline: Extracts audited US-GAAP & IFRS revenue, diluted EPS, and debt directly from official SEC JSON filings with automatic multi-provider fallback.",
      "Memory-Safe Filing Scrubber & Vector RAG: Streams and cleans massive 10-K, 20-F, and 10-Q filings (<512MB RAM), chunks into 1500-character semantic windows, embeds via Cohere `embed-english-v3.0`, and retrieves context from Supabase `pgvector`.",
      "5-Model Groq LPU Failover Mesh: Automatically rotates across Llama-3.3-70B, GPT-OSS-120B, Qwen3-32B, and Llama-3.1-8B behind a sub-450ms PostgreSQL caching layer.",
      "Next.js 16 & React 19 Interface: Built with race-condition-proof telemetry polling, 3-tier state persistence, and interactive TradingView charts.",
    ],
    architectureFlow: [
      "Next.js 16 Web App (Search & Real-Time Telemetry)",
      "FastAPI Gateway + PostgreSQL Cache Layer (<450ms)",
      "SEC EDGAR XBRL Parser + 5-Layer Valuation + FRED Macro API",
      "10-K/20-F Scrubber → Cohere v3 Embeddings → Supabase pgvector",
      "Multi-Query RAG → Groq Llama-3.3-70B → Structured Research Report",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "FastAPI",
      "Supabase pgvector",
      "Groq Llama-3.3-70B",
      "Cohere Embed v3",
      "SEC EDGAR XBRL",
    ],
  },
  {
    id: "nvda-bot",
    title: "NVDA XGBoost Trader",
    subtitle: "Cloud-Native Dual-Model Algorithmic Trading & Risk Management System",
    category: "quant",
    featured: true,
    badge: "Deployed on Azure",
    date: "2025 – 2026",
    accent: "amber",
    icon: Activity,
    liveUrl: null,
    githubUrl: "https://github.com/AmartyaSen23",
    stats: [
      { label: "Out-of-Sample Return", value: "+30.95% ($130.9k)" },
      { label: "Sharpe / Sortino", value: "1.57 / 1.42" },
      { label: "5-Day Win Rate", value: "89.7% (2.08 PF)" },
      { label: "Max Drawdown", value: "-4.88%" },
    ],
    summary:
      "A containerized 3-service algorithmic trading architecture running automatically every US market day on Microsoft Azure. Combines a daily macro swing model (XGBoost + FinBERT news sentiment), a 6-phase hybrid risk manager, and a 5-minute intraday scalper.",
    highlights: [
      "Macro Swing Engine (`trade.py`): Computes 15 scale-invariant technical and cross-asset features ($NVDA, $QQQ, ^VIX), applies a 200-SMA regime filter, and scores live financial headlines with `ProsusAI/finbert` using exponential time decay.",
      "6-Phase Hybrid Risk Manager (`manager.py`): Replaces fragile fixed trailing stops with a state-machine ratchet (Standby → Step 1 → Step 2 → Step 3A/3B → Parabolic), verified across 389 out-of-sample trades to turn a -13.7% trailing-stop bleed into a +30.95% net return.",
      "Production Safeguards: Handles tick-size rounding, atomic in-place order replacements (0ms unprotected market exposure), and automated US market holiday shutdowns via Azure Logic Apps.",
      "Intraday Scalper (`day_trader.py`): 5-minute omnidirectional Long/Short XGBoost engine with session VWAP filtering and automated end-of-day position flattening.",
    ],
    architectureFlow: [
      "Market & News Ingestion (YFinance, Alpaca IEX, FinBERT NLP)",
      "15-Feature Engineering Pipeline + Cross-Asset Regime Filter",
      "Dual Inference: Daily Swing Model (Brain 1) & 5M Scalper (Brain 2)",
      "6-Phase Hybrid Stop-Loss Ratchet & Atomic Order Replacement",
      "Dockerized Execution on Microsoft Azure + Discord Notifications",
    ],
    tech: [
      "Python",
      "XGBoost",
      "PyTorch",
      "ProsusAI/FinBERT",
      "VADER NLP",
      "Alpaca API",
      "Supabase",
      "Docker",
      "Microsoft Azure",
    ],
  },
  {
    id: "omnistock-ai",
    title: "OmniStock AI",
    subtitle: "Deep Learning Stock Forecaster (12D LSTM + FinBERT Sentiment)",
    category: "quant",
    featured: true,
    badge: "Live Web App",
    date: "August 2025",
    accent: "violet",
    icon: LineChart,
    liveUrl: "https://omnistock-ai.streamlit.app/",
    githubUrl: "https://github.com/AmartyaSen23",
    stats: [
      { label: "Neural Model", value: "12D TensorFlow LSTM" },
      { label: "Lookback Window", value: "60 Days → T+1" },
      { label: "NLP Engine", value: "FinBERT + VADER" },
      { label: "Backtesting", value: "30-Day Strategy Sim" },
    ],
    summary:
      "An interactive market intelligence web app that pairs a 12-dimensional TensorFlow/Keras LSTM neural network with a real-time FinBERT + VADER news sentiment analyzer to forecast next-day (T+1) prices and spot divergence traps.",
    highlights: [
      "12-Feature LSTM Forecaster: Processes a 60-day rolling window of 12 technical indicators (SMA, EMA, MACD, RSI, volatility, volume) to predict T+1 closing prices for global tickers.",
      "Hybrid Sentiment Analysis: Combines financial transformer embeddings (`ProsusAI/finbert`) with lexical sentiment (`VADER`) to detect when crowd euphoria diverges from technical momentum.",
      "Interactive Analytics: Includes Plotly candlestick charts with moving average overlays, a fractional share simulator, a 30-day backtest engine, and CSV dataset export.",
    ],
    architectureFlow: [
      "Global Ticker Lookup & 60-Day OHLCV Data Pipeline",
      "12-Dimensional Technical Feature Matrix + MinMaxScaler",
      "Parallel Inference: TensorFlow LSTM + FinBERT/VADER News Scraper",
      "Signal Alignment & Divergence Trap Detection",
      "Interactive Plotly Dashboard & 30-Day Backtest Simulator",
    ],
    tech: [
      "Python",
      "TensorFlow / Keras",
      "LSTM Networks",
      "PyTorch",
      "ProsusAI/FinBERT",
      "Streamlit",
      "Plotly",
      "Scikit-Learn",
    ],
  },
  {
    id: "unirent",
    title: "UniRent — Campus P2P Marketplace",
    subtitle: "Full-Stack Java & Spring Boot Peer-to-Peer Lending Platform",
    category: "fullstack",
    featured: false,
    badge: "Full-Stack System",
    date: "April 2025",
    accent: "rose",
    icon: Server,
    liveUrl: "https://github.com/AmartyaSen23",
    githubUrl: "https://github.com/AmartyaSen23",
    stats: [
      { label: "Backend", value: "Java & Spring Boot" },
      { label: "Workflow", value: "State-Machine Logic" },
      { label: "Authentication", value: "Stateless JWT" },
      { label: "Database", value: "Supabase PostgreSQL" },
    ],
    summary:
      "A decoupled RESTful peer-to-peer lending platform built for university students, featuring review-weighted item recommendations, state-machine rental tracking, JWT authentication, and automated email notifications.",
    highlights: [
      "Designed a clean, decoupled client-server architecture in Java and Spring Boot with review-driven item ranking.",
      "Implemented deterministic state-machine business logic managing item listings, borrow requests, active handovers, and returns.",
      "Secured endpoints with stateless JWT authentication and deployed across Render, Vercel, and Supabase PostgreSQL with transactional email triggers.",
    ],
    architectureFlow: [
      "Web Client (Vercel) → Stateless JWT Authentication",
      "Spring Boot REST API & Business Logic Layer (Render)",
      "Rental State Machine + Review Recommendation Engine",
      "Supabase PostgreSQL Database + Transactional Email Service",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "JWT Security",
      "PostgreSQL",
      "Supabase",
      "JavaScript",
      "Vercel",
    ],
  },
  {
    id: "tripsync",
    title: "TripSync AI (200_OK)",
    subtitle: "Polyglot C++ Graph Router, ML Vibe Scorer & Gemini 2.5 Planner",
    category: "fullstack",
    featured: false,
    badge: "C++ & Python Hybrid",
    date: "2025",
    accent: "sky",
    icon: Compass,
    liveUrl: null,
    githubUrl: "https://github.com/AmartyaSen23",
    stats: [
      { label: "Route Optimizer", value: "Compiled C++ Binary" },
      { label: "Destination Rank", value: "Python ML Scorer" },
      { label: "Itinerary AI", value: "Gemini 2.5 Flash" },
      { label: "Frontend", value: "React + Vite" },
    ],
    summary:
      "A polyglot travel planning system that scores destinations with a Python ML model, pipes coordinates into a compiled C++ executable (`router.cpp`) for fast route optimization, calculates group expense splits, and generates daily itineraries with Gemini 2.5 Flash.",
    highlights: [
      "Python ↔ C++ Inter-Process Pipeline: FastAPI scores candidate locations (`ml_scorer.py`) and streams coordinate matrices over OS pipes into a compiled C++ binary for low-latency route optimization.",
      "Automated Group Budgeting & AI Synthesis: Calculates multi-person expense splits (`expense_splitter.py`) and generates tailored day-by-day travel plans with Google Gemini 2.5 Flash.",
    ],
    architectureFlow: [
      "React + Vite UI (Scenic, Budget & Pace Preferences)",
      "FastAPI Backend → Python ML Scorer (`ml_scorer.py`)",
      "Subprocess IPC Pipe → Compiled C++ Graph Router (`router.cpp`)",
      "Group Expense Splitter + Gemini 2.5 Flash Itinerary → Supabase",
    ],
    tech: [
      "C++",
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "Gemini 2.5 Flash",
      "Supabase",
    ],
  },
  {
    id: "github-analyzer",
    title: "GitHub Architecture Analyzer",
    subtitle: "Context-Aware Gemini 2.5 Flash Codebase & Repository Assistant",
    category: "ai",
    featured: false,
    badge: "Live Web App",
    date: "2025",
    accent: "indigo",
    icon: GitBranch,
    liveUrl: "https://geminichatbo-2xtnvtu7sjhsrgjdszw34n.streamlit.app/",
    githubUrl: "https://github.com/AmartyaSen23",
    stats: [
      { label: "LLM Engine", value: "Gemini 2.5 Flash" },
      { label: "Ingestion", value: "GitHub REST API" },
      { label: "Capabilities", value: "Architecture & Big-O" },
      { label: "Hosting", value: "Streamlit Cloud" },
    ],
    summary:
      "An interactive developer tool that fetches repository file trees, documentation, and language breakdowns via the GitHub REST API, injecting structural context into Gemini 2.5 Flash to answer architectural and code-quality questions.",
    highlights: [
      "Zero-Clone Repository Inspection: Dynamically retrieves directory structures, READMEs, and language distributions from any public GitHub URL.",
      "Architectural Q&A: Uses structured context injection with `gemini-2.5-flash` to explain module dependencies, evaluate complexity, and suggest refactoring improvements.",
    ],
    architectureFlow: [
      "Public GitHub Repository URL Input",
      "GitHub REST API Scraper (File Tree, README & Languages)",
      "Context Injection & System Prompt Builder",
      "Interactive Gemini 2.5 Flash Codebase Chat",
    ],
    tech: [
      "Python",
      "Google Gemini 2.5 SDK",
      "GitHub REST API",
      "Streamlit",
      "Prompt Engineering",
    ],
  },
  {
    id: "ecoguide-bloomnet",
    title: "EcoGuide AI & BloomNet",
    subtitle: "Sustainability NLP Assistant & Real-Time Community Food Sharing",
    category: "ai",
    featured: false,
    badge: "Social Impact",
    date: "2024 – 2025",
    accent: "amber",
    icon: Leaf,
    liveUrl: null,
    githubUrl: "https://github.com/AmartyaSen23",
    stats: [
      { label: "EcoGuide", value: "Waste Classification NLP" },
      { label: "BloomNet", value: "Real-Time Shelter Match" },
      { label: "Focus", value: "UN SDGs & Zero Waste" },
      { label: "Recognition", value: "1st Runner-Up SDG Award" },
    ],
    summary:
      "Two sustainability-focused web applications: EcoGuide AI helps users classify waste and adopt eco-friendly habits via domain-specific NLP, while BloomNet connects surplus food donors with local shelters in real time.",
    highlights: [
      "EcoGuide AI: Domain-focused natural language assistant built to classify household and campus waste streams and recommend actionable recycling practices.",
      "BloomNet: Real-time food-rescue web platform matching verified community donors with nearby shelters to reduce food waste.",
    ],
    architectureFlow: [
      "User Waste Query / Surplus Food Listing",
      "EcoGuide NLP Classifier & BloomNet Location Matcher",
      "Real-Time Database Sync & Community Impact Tracker",
    ],
    tech: ["Python", "NLP", "React", "Relational DB", "Tailwind CSS"],
  },
];

const INTERNSHIPS = [
  {
    company: "UPLYX",
    role: "Artificial Intelligence Intern",
    period: "Jun 2025 – Jul 2025",
    badge: "AI & Unsupervised Learning",
    points: [
      "Applied unsupervised machine learning using K-Means Clustering to uncover latent groupings and patterns in real-world datasets.",
      "Built an interactive stock prediction web application capable of forecasting next-day (T+1) prices for global ticker symbols via Yahoo Finance (`yfinance`).",
    ],
    tech: ["Python", "Unsupervised ML", "K-Means Clustering", "YFinance", "Jupyter"],
  },
  {
    company: "Corizo (in collaboration with IIT Bombay)",
    role: "Machine Learning Intern",
    period: "Jun 2025 – Jul 2025",
    badge: "ML Pipelines & Clustering",
    points: [
      "Engineered an end-to-end machine learning pipeline covering data ingestion, feature extraction, statistical cleaning, and multi-dimensional visualization.",
      "Developed predictive models and Student Performance Clustering systems using Agglomerative Hierarchical and K-Means Clustering.",
    ],
    tech: [
      "Machine Learning",
      "Agglomerative Clustering",
      "K-Means",
      "Data Visualization",
      "Python",
    ],
  },
];

const ACHIEVEMENTS_AND_CERTS = [
  {
    type: "Hackathon Honor",
    title: "6th Place (Top 3% of 200+ Teams) — Microsoft CodeStorm",
    org: "Microsoft Student Ambassadors • 36-Hour Hackathon",
    date: "Sep 2024",
    badge: "Top 6 Finish",
    icon: Trophy,
    desc: "Competed against 200+ developers in a 36-hour continuous coding marathon hosted by Microsoft, designing and shipping a full-stack prototype under tight deadlines.",
  },
  {
    type: "Competition Trophy",
    title: "1st Runner-Up (Trophy Winner) — SDG Group Discussion",
    org: "UN Sustainable Development Goals Forum",
    date: "Mar 2025",
    badge: "1st Runner-Up",
    icon: Award,
    desc: "Awarded the 1st Runner-Up trophy for analytical discourse on technology-driven solutions to the United Nations Sustainable Development Goals.",
  },
  {
    type: "Certification",
    title: "Claude 101 — Anthropic AI Certification",
    org: "Anthropic",
    date: "Jun 2026",
    badge: "Anthropic Certified",
    icon: Sparkles,
    desc: "Certified in prompt engineering, constitutional AI principles, structured tool use, and building reliable LLM workflows with Claude.",
  },
  {
    type: "Certification",
    title: "Machine Learning & Artificial Intelligence",
    org: "Corizo in Collaboration with IIT Bombay",
    date: "Dec 2025",
    badge: "IIT Bombay Collab",
    icon: Cpu,
    desc: "Completed intensive training in supervised and unsupervised learning, clustering algorithms, and end-to-end model evaluation.",
  },
  {
    type: "Hackathon",
    title: "DevStorm 36-Hour Hackathon",
    org: "Spirit LPU • Lovely Professional University",
    date: "Aug 2026",
    badge: "36-Hour Sprint",
    icon: Zap,
    desc: "Collaborated in a 36-hour software engineering sprint to architect and deploy rapid AI and full-stack web features.",
  },
  {
    type: "Hackathon",
    title: "InfernoVerse 24-Hour Hackathon",
    org: "Lovely Professional University (LPU)",
    date: "Nov 2025",
    badge: "24-Hour Sprint",
    icon: Activity,
    desc: "Built and presented a functional software prototype during an intensive 24-hour overnight hackathon at LPU.",
  },
  {
    type: "Certification",
    title: "Artificial Intelligence Internship Completion",
    org: "UPLYX",
    date: "Jul 2025",
    badge: "Applied AI",
    icon: LineChart,
    desc: "Recognized for delivering universal ticker T+1 stock forecasting pipelines and unsupervised clustering models.",
  },
  {
    type: "Certification",
    title: "Hone Communication Skills",
    org: "Lovely Professional University (LPU)",
    date: "Oct 2024",
    badge: "Communication",
    icon: HeartHandshake,
    desc: "Certified in executive communication, technical presentation, and collaborative team leadership.",
  },
];

const EDUCATION = [
  {
    school: "Lovely Professional University (LPU)",
    location: "Phagwara, Punjab",
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    score: "CGPA: 8.41",
    period: "Aug 2024 – Present",
    detail: "Specialization in Artificial Intelligence & Machine Learning (Class of 2028)",
  },
  {
    school: "Kendriya Vidyalaya N.F.R. Maligaon",
    location: "Guwahati, Assam",
    degree: "Intermediate (Class XII — Science & Mathematics)",
    score: "72.6%",
    period: "Apr 2022 – Mar 2024",
    detail: "Physics, Chemistry, Mathematics & Computer Science",
  },
  {
    school: "Kendriya Vidyalaya New Bongaigaon",
    location: "New Bongaigaon, Assam",
    degree: "Matriculation (Class X)",
    score: "91.6%",
    period: "Apr 2020 – Mar 2022",
    detail: "Distinction across all core STEM subjects",
  },
];

const SKILL_CATEGORIES = [
  {
    title: "Languages & Systems",
    icon: Code,
    skills: ["Python", "C++", "Java", "C", "JavaScript (ES6+)", "TypeScript", "SQL", "Bash"],
  },
  {
    title: "AI, Machine Learning & NLP",
    icon: Cpu,
    skills: [
      "PyTorch",
      "TensorFlow / Keras (LSTM)",
      "XGBoost",
      "Scikit-Learn",
      "ProsusAI/FinBERT",
      "Cohere Embed v3",
      "Groq Llama-3.3-70B",
      "Google Gemini 2.5 SDK",
      "LangChain & Vector RAG",
      "K-Means & Agglomerative Clustering",
      "VADER Sentiment",
    ],
  },
  {
    title: "Web & Full-Stack Engineering",
    icon: Layers,
    skills: [
      "React 19",
      "Next.js 16 (App Router)",
      "FastAPI",
      "Spring Boot (Java)",
      "Tailwind CSS",
      "Vite",
      "Streamlit",
      "RESTful APIs",
      "JWT Authentication",
    ],
  },
  {
    title: "Cloud, Data & DevOps",
    icon: Database,
    skills: [
      "Microsoft Azure",
      "Supabase (PostgreSQL & pgvector)",
      "Docker",
      "Git & GitHub",
      "Vercel & Render",
      "Alpaca Markets API",
      "SEC EDGAR XBRL",
      "Plotly & Matplotlib",
    ],
  },
];

/* ============================================================================
   INTERACTIVE 3D ASYMMETRIC SPIRAL GALAXY ENGINE (GPT-6 ASTRA PHYSICS)
   - Phase 1 (0.0s - 0.9s): Individual glowing stars scattered across the entire webpage
   - Phase 2 (0.9s - 2.0s): Stars rush inward from all corners into a dense 3D central cluster
   - Phase 3 (1.8s - 3.3s): Cluster unfurls into the asymmetric 2-arm spiral galaxy
   - Velocity-Proportional Gravitational Attraction:
     * Moving cursor attracts nearby stars toward the cursor proportional to cursor speed
     * Stationary cursor exerts ZERO force (stars immediately relax back into orbit)
     * High-speed cursor sweeps are smoothly saturated/clamped so stars never jump unnaturally
   - Hand Cursor & Smooth 3D Grab-to-Rotate:
     * Shows `grab` hand cursor automatically when hovering over the galaxy
     * Shows `grabbing` cursor when holding left click, with smooth, weighted 3D rotation
   ============================================================================ */
function SpiralGalaxyCanvas({ formationKey }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = Math.max(1, (canvas.width = window.innerWidth));
    let height = Math.max(1, (canvas.height = window.innerHeight));

    // Cursor state: uses a 50ms sliding time-window (`history`) so 120Hz/144Hz/240Hz monitors
    // and 125Hz-1000Hz mice always produce full, consistent velocity & momentum while moving,
    // and drop immediately to 0 the instant the cursor stops!
    const pointer = {
      x: -9999,
      y: -9999,
      lastKnownX: -9999,
      lastKnownY: -9999,
      history: [],
      active: false,
      vx: 0,
      vy: 0,
      momentum: 0, // 0 when cursor stops -> 0 attraction force!
      lastMoveTime: 0,
      overGalaxy: false,
    };

    // 3D Grab-and-Rotate state with smooth target damping (never overly sensitive!)
    const BASE_ROT_X = 0.18;
    const BASE_ROT_Y = -0.06;
    const rotation3D = {
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      rotX: BASE_ROT_X,
      rotY: BASE_ROT_Y,
      targetRotX: BASE_ROT_X,
      targetRotY: BASE_ROT_Y,
      velX: 0,
      velY: 0,
    };

    let scrollY = window.scrollY || 0;

    const getGalaxyFrame = () => {
      const scrollBlend = Math.max(0, Math.min(1, scrollY / 700));
      const desktopBaseX = width * (0.64 - scrollBlend * 0.14);
      const centerX = width >= 1024 ? desktopBaseX : width * 0.50;
      const centerY = height * 0.48 - Math.min(70, scrollY * 0.035);
      const galaxyRadius = Math.max(150, Math.min(width, height) * 0.43);
      return { centerX, centerY, galaxyRadius };
    };

    const isInteractiveElement = (target) => {
      if (!target || typeof target.closest !== "function") return false;
      return Boolean(target.closest("a, button, input, textarea, select, [role='button']"));
    };

    const updateCursorStyle = (clientX, clientY, target) => {
      if (rotation3D.isDragging) {
        document.body.style.cursor = "grabbing";
        return;
      }
      if (isInteractiveElement(target)) {
        if (document.body.style.cursor === "grab" || document.body.style.cursor === "grabbing") {
          document.body.style.cursor = "";
        }
        pointer.overGalaxy = false;
        return;
      }
      const { centerX, centerY, galaxyRadius } = getGalaxyFrame();
      const dist = Math.hypot(clientX - centerX, clientY - centerY);
      // Show Hand Cursor (`grab`) whenever pointer is near/inside the galaxy without clicking!
      if (dist <= galaxyRadius * 1.15) {
        document.body.style.cursor = "grab";
        pointer.overGalaxy = true;
      } else {
        if (document.body.style.cursor === "grab") {
          document.body.style.cursor = "";
        }
        pointer.overGalaxy = false;
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = Math.max(1, (canvas.width = window.innerWidth));
      height = Math.max(1, (canvas.height = window.innerHeight));
    };

    const handlePointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (isInteractiveElement(e.target)) return;
      const { centerX, centerY, galaxyRadius } = getGalaxyFrame();
      const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
      // Allow grabbing anywhere near the galaxy or open background
      if (dist <= galaxyRadius * 1.35 || e.clientX > width * 0.35) {
        rotation3D.isDragging = true;
        rotation3D.dragStartX = e.clientX;
        rotation3D.dragStartY = e.clientY;
        rotation3D.targetRotX = rotation3D.rotX;
        rotation3D.targetRotY = rotation3D.rotY;
        rotation3D.velX = 0;
        rotation3D.velY = 0;
        document.body.style.cursor = "grabbing";
        document.body.style.userSelect = "none";
      }
    };

    const handlePointerMove = (e) => {
      const clientX = e.clientX;
      const clientY = e.clientY;
      const now = performance.now();

      if (pointer.history.length === 0 && pointer.lastKnownX !== -9999) {
        pointer.history.push({
          x: pointer.lastKnownX,
          y: pointer.lastKnownY,
          t: Math.max(0, now - 16.667),
        });
      }

      pointer.x = clientX;
      pointer.y = clientY;
      pointer.lastKnownX = clientX;
      pointer.lastKnownY = clientY;
      pointer.active = true;
      pointer.lastMoveTime = now;
      pointer.history.push({ x: clientX, y: clientY, t: now });
      if (pointer.history.length > 24) {
        pointer.history.shift();
      }

      updateCursorStyle(clientX, clientY, e.target);

      if (rotation3D.isDragging) {
        const dx = clientX - rotation3D.dragStartX;
        const dy = clientY - rotation3D.dragStartY;
        rotation3D.dragStartX = clientX;
        rotation3D.dragStartY = clientY;

        // Smooth, controlled 3D rotation sensitivity (0.0033 rad/px, matching GPT-6 Astra)
        const dY = dx * 0.0033;
        const dX = dy * 0.0033;
        rotation3D.targetRotY = Math.max(-1.42, Math.min(1.42, rotation3D.targetRotY + dY));
        rotation3D.targetRotX = Math.max(-1.32, Math.min(1.32, rotation3D.targetRotX + dX));
        rotation3D.velY = dY * 0.65;
        rotation3D.velX = dX * 0.65;
      }
    };

    const handlePointerUp = (e) => {
      if (rotation3D.isDragging) {
        rotation3D.isDragging = false;
        document.body.style.userSelect = "";
        updateCursorStyle(e.clientX || pointer.x, e.clientY || pointer.y, e.target);
      }
    };

    const handlePointerLeave = () => {
      pointer.momentum = 0;
      pointer.vx = 0;
      pointer.vy = 0;
      pointer.active = false;
      pointer.history.length = 0;
      pointer.x = -9999;
      pointer.y = -9999;
      if (!rotation3D.isDragging && document.body.style.cursor === "grab") {
        document.body.style.cursor = "";
      }
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Optional URL parameters for deterministic screenshot inspection
    const urlParams = new URLSearchParams(window.location.search);
    const simTimeParam = urlParams.get("simTime");
    const simOffset = simTimeParam ? parseFloat(simTimeParam) : 0;
    if (urlParams.get("simRotY")) {
      rotation3D.rotY = parseFloat(urlParams.get("simRotY"));
      rotation3D.targetRotY = rotation3D.rotY;
    }
    if (urlParams.get("simRotX")) {
      rotation3D.rotX = parseFloat(urlParams.get("simRotX"));
      rotation3D.targetRotX = rotation3D.rotX;
    }

    // Deterministic PRNG for organic, asymmetric spiral galaxy
    let seed = 739182;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const gauss = () => {
      const u1 = Math.max(0.00001, rand());
      const u2 = rand();
      return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    };

    // Pre-render crisp circular glowing star sprites + soft 3D nebula glow sprite
    const createStarSprite = (r, g, b, coreStop = 0.16, haloAlpha = 0.34) => {
      const sCanvas = document.createElement("canvas");
      sCanvas.width = 32;
      sCanvas.height = 32;
      const sCtx = sCanvas.getContext("2d");
      const grad = sCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(coreStop, "rgba(255, 255, 255, 0.95)");
      grad.addColorStop(0.34, `rgba(${r}, ${g}, ${b}, 0.80)`);
      grad.addColorStop(0.64, `rgba(${r}, ${g}, ${b}, ${haloAlpha})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 32, 32);
      return sCanvas;
    };

    const createSoftNebulaSprite = (r, g, b) => {
      const sCanvas = document.createElement("canvas");
      sCanvas.width = 64;
      sCanvas.height = 64;
      const sCtx = sCanvas.getContext("2d");
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
      grad.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, 0.52)`);
      grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, 0.15)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
      return sCanvas;
    };

    const sprites = [
      createStarSprite(255, 255, 255, 0.18, 0.36), // 0: Pure Diamond White
      createStarSprite(251, 146, 60, 0.15, 0.42),  // 1: Warm Amber / Orange Jewel
      createStarSprite(125, 211, 252, 0.16, 0.38), // 2: Crisp Sky / Ice Blue
      createStarSprite(254, 240, 138, 0.16, 0.34), // 3: Soft Champagne Gold
      createStarSprite(252, 165, 165, 0.15, 0.36), // 4: Soft Coral Rose
    ];

    const whiteCoreSprite = createSoftNebulaSprite(255, 255, 255);
    const blueMistSprite = createSoftNebulaSprite(216, 236, 255);

    // -------------------------------------------------------------------------
    // BUILD HIGH-DEFINITION ASYMMETRIC 2-ARM SPIRAL GALAXY (MATCHING GPT-6 VIDEO)
    // - Arm A (Primary Grand Arm): Emerges from core and winds 1.85 turns into
    //   the long sweeping upper-left/top arch (normR -> 1.08)
    // - Arm B (Companion Asymmetric Arm): Emerges 180° opposite from core and
    //   winds 1.30 turns into the fuller inner/lower-right coil (normR -> 0.76)
    // -------------------------------------------------------------------------
    const GALAXY_STAR_COUNT = 3800;
    const AMBIENT_STAR_COUNT = 950;
    const stars = new Array(GALAXY_STAR_COUNT);

    const armACurve = (t) => ({
      normR: 0.03 + Math.pow(t, 0.88) * 1.04,
      theta: 0.35 + Math.pow(t, 0.82) * Math.PI * 3.55,
    });

    const armBCurve = (t) => ({
      normR: 0.03 + Math.pow(t, 0.90) * 0.75,
      theta: 0.35 + Math.PI + Math.pow(t, 0.84) * Math.PI * 2.55,
    });

    for (let i = 0; i < GALAXY_STAR_COUNT; i++) {
      const p = i / GALAXY_STAR_COUNT;
      let normR;
      let targetTheta;
      let z;
      let colorIndex;
      let size;

      if (p < 0.14) {
        // 1. DENSE LUMINOUS CORE STARS (532 stars tightly concentrated at the center)
        normR = Math.pow(rand(), 1.95) * 0.15;
        targetTheta = rand() * Math.PI * 2;
        z = gauss() * 0.032 * (1 - normR * 3.5);
        const cRand = rand();
        colorIndex = cRand < 0.70 ? 0 : cRand < 0.86 ? 2 : 1;
        size = 2.0 + Math.pow(rand(), 2.4) * 5.2;
      } else if (p < 0.66) {
        // 2. ARM A: PRIMARY GRAND SWEEPING SPIRAL ARM (1,976 concentrated stars)
        const t = Math.pow(rand(), 0.86);
        const pt = armACurve(t);

        // Tight spine concentration (75% of stars sit right along the luminous ribbon!)
        const isSpine = rand() < 0.74;
        const radialWidth = (isSpine ? 0.015 : 0.038) * (0.8 + t * 0.55);
        const angularWidth = (isSpine ? 0.045 : 0.11) * (1 - t * 0.25);

        normR = Math.max(0.02, pt.normR + gauss() * radialWidth);
        targetTheta = pt.theta + gauss() * angularWidth;
        z = gauss() * (isSpine ? 0.018 : 0.032);

        const cRand = rand();
        colorIndex = cRand < 0.54 ? 0 : cRand < 0.78 ? 2 : cRand < 0.93 ? 1 : 4;
        // Mostly crisp fine pinpoint stars (2.0-4.2px) + ~7% bright jewel stars (6.5-11.5px)
        size = rand() < 0.075 ? 6.5 + rand() * 5.2 : 1.8 + Math.pow(rand(), 1.5) * 2.8;
      } else if (p < 0.93) {
        // 3. ARM B: COMPANION ASYMMETRIC INNER/RIGHT SPIRAL COIL (1,026 concentrated stars)
        const t = Math.pow(rand(), 0.88);
        const pt = armBCurve(t);

        const isSpine = rand() < 0.72;
        const radialWidth = (isSpine ? 0.016 : 0.042) * (0.85 + t * 0.5);
        const angularWidth = isSpine ? 0.05 : 0.12;

        normR = Math.max(0.02, pt.normR + gauss() * radialWidth);
        targetTheta = pt.theta + gauss() * angularWidth;
        z = gauss() * (isSpine ? 0.018 : 0.034);

        const cRand = rand();
        colorIndex = cRand < 0.52 ? 0 : cRand < 0.76 ? 2 : cRand < 0.92 ? 1 : 3;
        size = rand() < 0.075 ? 6.2 + rand() * 5.0 : 1.8 + Math.pow(rand(), 1.5) * 2.7;
      } else {
        // 4. DELICATE ASYMMETRIC HALO & INTER-ARM DUST STARS (266 stars)
        normR = 0.08 + Math.pow(rand(), 1.1) * 0.92;
        targetTheta = rand() * Math.PI * 2;
        z = gauss() * 0.065;
        colorIndex = rand() < 0.60 ? 0 : rand() < 0.82 ? 2 : 1;
        size = 1.6 + rand() * 2.4;
      }

      // Initial Scatter State (00:00 - 00:01): spread across the ENTIRE webpage!
      const scatterX = (rand() - 0.5) * 2.2;
      const scatterY = (rand() - 0.5) * 2.2;
      const scatterZ = (rand() - 0.5) * 1.3;

      // Intermediate 3D Swarm Cluster State (00:02 - 00:03):
      const clusterRadius = Math.pow(rand(), 0.95) * 0.30;
      const clusterTheta = rand() * Math.PI * 2;
      const clusterPhi = Math.acos(2 * rand() - 1);
      const clusterX = clusterRadius * Math.sin(clusterPhi) * Math.cos(clusterTheta);
      const clusterY = clusterRadius * Math.sin(clusterPhi) * Math.sin(clusterTheta);
      const clusterZ = clusterRadius * Math.cos(clusterPhi) * 0.65;

      const spinSpeed = 0.0022;
      // Innermost core stars stay anchored (0.35x - 0.65x) while spiral arm stars have full
      // responsiveness (0.88x - 1.38x) so every individual star point streams visibly with the cursor!
      const radialFlex = 0.36 + 0.64 * Math.min(1, Math.pow(normR / 0.20, 1.15));

      stars[i] = {
        normR,
        targetTheta,
        z,
        scatterX,
        scatterY,
        scatterZ,
        clusterX,
        clusterY,
        clusterZ,
        colorIndex,
        size,
        baseAlpha: 0.74 + rand() * 0.26,
        twinklePhase: rand() * Math.PI * 2,
        twinkleSpeed: 0.016 + rand() * 0.028,
        spinSpeed,
        gatherDelay: rand() * 0.15,
        unfurlDelay: normR * 0.14 + rand() * 0.07,
        responsiveness: (0.85 + rand() * 0.54) * radialFlex,
        swirl: (rand() - 0.5) * 1.4,
        // Co-moving volumetric stardust halo attached directly to ~4% of stars (0 ghost mist left behind!)
        hasMistHalo: i % 24 === 0,
        isCoreHalo: p < 0.14 && i % 16 === 0,
        dispX: 0,
        dispY: 0,
        velX: 0,
        velY: 0,
      };
    }

    // Full-webpage ambient deep-space stars
    const ambientStars = Array.from({ length: AMBIENT_STAR_COUNT }, () => ({
      xNorm: rand(),
      yNorm: rand(),
      size: rand() < 0.10 ? 2.6 + rand() * 2.0 : 1.0 + rand() * 1.3,
      colorIndex: rand() < 0.62 ? 0 : rand() < 0.84 ? 2 : 1,
      alpha: 0.24 + rand() * 0.52,
      twinklePhase: rand() * Math.PI * 2,
      twinkleSpeed: 0.012 + rand() * 0.024,
    }));

    const smootherstep = (t) => {
      const x = Math.max(0, Math.min(1, t));
      return x * x * x * (x * (x * 6 - 15) + 10);
    };

    // Helper: applies 1 frame of velocity-proportional gravitational attraction + cursor wake carry to a star
    // Normalized by `dtScale = dtMs / 16.667` so 60Hz, 120Hz, 144Hz, and 240Hz displays behave identically!
    const applyCursorGravityToStar = (
      s,
      curX,
      curY,
      cursorX,
      cursorY,
      cursorVx,
      cursorVy,
      momentum,
      attractRadius,
      attractRadiusSq,
      maxDisp,
      dtScale
    ) => {
      if (momentum > 0.008) {
        const toCursorX = cursorX - curX;
        const toCursorY = cursorY - curY;
        const distSq = toCursorX * toCursorX + toCursorY * toCursorY;

        if (distSq < attractRadiusSq && distSq > 4) {
          const dist = Math.sqrt(distSq);
          const proximity = 1 - dist / attractRadius;
          const falloff = Math.pow(proximity, 1.22);
          const nx = toCursorX / dist;
          const ny = toCursorY / dist;

          // Softened radial attraction: pulls stars strongly toward the cursor from 30px..175px,
          // and tapers smoothly inside 30px so stars never pinch into an unnatural single-pixel knot!
          const innerTaper = Math.min(1, Math.max(0, (dist - 16) / 34));
          const gravityPull =
            5.3 * falloff * innerTaper * momentum * s.responsiveness * dtScale;

          // Strong cursor wake entrainment: carries every nearby star point ALONG with the moving cursor!
          const wakeCarry = 0.78 * falloff * momentum * s.responsiveness * dtScale;

          // Gentle per-star vortex swirl so individual star points move organically
          const swirlPull = 1.25 * falloff * momentum * s.swirl * dtScale;

          s.velX += nx * gravityPull + cursorVx * wakeCarry - ny * swirlPull;
          s.velY += ny * gravityPull + cursorVy * wakeCarry + nx * swirlPull;
        }
      }

      // Frame-rate-independent spring return & damping back to spiral orbit (0, 0)
      const damp = Math.pow(0.86, dtScale);
      s.velX = (s.velX - s.dispX * 0.040 * dtScale) * damp;
      s.velY = (s.velY - s.dispY * 0.040 * dtScale) * damp;
      s.dispX += s.velX * dtScale;
      s.dispY += s.velY * dtScale;

      const dispMag = Math.hypot(s.dispX, s.dispY);
      if (dispMag > maxDisp) {
        const scale = maxDisp / dispMag;
        s.dispX *= scale;
        s.dispY *= scale;
        s.velX *= 0.78;
        s.velY *= 0.78;
      }
    };

    let startTime = null;
    let lastRenderTime = null;
    let simSweepApplied = false;

    const render = (now) => {
      const nowMs = typeof now === "number" && Number.isFinite(now) ? now : performance.now();
      if (startTime === null) {
        startTime = nowMs;
      }
      const dtMs =
        lastRenderTime === null ? 16.667 : Math.min(40, Math.max(2, nowMs - lastRenderTime));
      lastRenderTime = nowMs;
      const dtScale = dtMs / 16.667;

      const elapsed = Math.max(0, nowMs - startTime + simOffset);
      const sec = elapsed / 1000;

      // -----------------------------------------------------------------------
      // 1. 50ms SLIDING-WINDOW CURSOR VELOCITY & MOMENTUM (60Hz-240Hz SAFE!)
      //    - Measures cursor velocity over a 50ms window so intermediate 144Hz/240Hz
      //      frames between mouse events never drop momentum to 0 while moving!
      //    - Immediately drops to 0 the instant the cursor stops moving!
      // -----------------------------------------------------------------------
      while (pointer.history.length > 0 && nowMs - pointer.history[0].t > 55) {
        pointer.history.shift();
      }

      const timeSinceMove = nowMs - pointer.lastMoveTime;
      let speed60 = 0;
      let rawVx60 = 0;
      let rawVy60 = 0;

      if (pointer.active && timeSinceMove < 52 && pointer.history.length >= 1) {
        const oldest = pointer.history[0];
        const windowDt = Math.max(8, nowMs - oldest.t);
        rawVx60 = ((pointer.x - oldest.x) / windowDt) * 16.667;
        rawVy60 = ((pointer.y - oldest.y) / windowDt) * 16.667;
        speed60 = Math.hypot(rawVx60, rawVy60);
      }

      if (pointer.active && timeSinceMove < 52 && speed60 > 0.35) {
        // Smoothly cap speed at 22 px/(60Hz frame) so sudden fast sweeps never explode
        const cappedSpeed = Math.min(22, speed60);
        const speedScale = speed60 > 0 ? cappedSpeed / speed60 : 0;
        const stepVx = rawVx60 * speedScale;
        const stepVy = rawVy60 * speedScale;

        pointer.vx = pointer.vx * 0.40 + stepVx * 0.60;
        pointer.vy = pointer.vy * 0.40 + stepVy * 0.60;

        // Even gentle/moderate cursor motion builds strong attraction (0.80 - 1.0)
        const targetMomentum = Math.min(1.0, Math.pow(cappedSpeed / 6.5, 0.62));
        pointer.momentum = Math.min(1.0, pointer.momentum * 0.30 + targetMomentum * 0.70);
      } else {
        // Cursor stopped moving -> immediately decay momentum & velocity to 0!
        const stopDecay = Math.pow(0.68, dtScale);
        pointer.vx *= stopDecay;
        pointer.vy *= stopDecay;
        pointer.momentum *= stopDecay;
        if (pointer.momentum < 0.008) {
          pointer.momentum = 0;
          pointer.vx = 0;
          pointer.vy = 0;
        }
      }

      // -----------------------------------------------------------------------
      // 2. UPDATE 3D GRAB-AND-ROTATE PHYSICS (Smooth & Damped)
      // -----------------------------------------------------------------------
      if (rotation3D.isDragging) {
        rotation3D.rotX += (rotation3D.targetRotX - rotation3D.rotX) * 0.18;
        rotation3D.rotY += (rotation3D.targetRotY - rotation3D.rotY) * 0.18;
      } else if (!urlParams.get("simRotY") && !urlParams.get("simRotX")) {
        rotation3D.targetRotY += rotation3D.velY * dtScale;
        rotation3D.targetRotX += rotation3D.velX * dtScale;
        rotation3D.velY *= Math.pow(0.90, dtScale);
        rotation3D.velX *= Math.pow(0.90, dtScale);
        // Smoothly ease back toward the natural face-on angle
        rotation3D.targetRotY += (BASE_ROT_Y - rotation3D.targetRotY) * 0.022 * dtScale;
        rotation3D.targetRotX += (BASE_ROT_X - rotation3D.targetRotX) * 0.022 * dtScale;
        rotation3D.rotY += (rotation3D.targetRotY - rotation3D.rotY) * 0.14;
        rotation3D.rotX += (rotation3D.targetRotX - rotation3D.rotX) * 0.14;
      }

      // -----------------------------------------------------------------------
      // 3. CLEAR DEEP SPACE BACKDROP & DRAW AMBIENT BACKGROUND STARS
      // -----------------------------------------------------------------------
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#030308";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < AMBIENT_STAR_COUNT; i++) {
        const a = ambientStars[i];
        const sx = a.xNorm * width;
        const sy = a.yNorm * height;
        const tw = 0.74 + 0.26 * Math.sin(a.twinklePhase + sec * a.twinkleSpeed * 60);
        ctx.globalAlpha = a.alpha * tw;
        if (a.size > 2.1) {
          ctx.drawImage(
            sprites[a.colorIndex],
            sx - a.size,
            sy - a.size,
            a.size * 2,
            a.size * 2
          );
        } else {
          ctx.fillStyle =
            a.colorIndex === 1 ? "#fb923c" : a.colorIndex === 2 ? "#bae6fd" : "#ffffff";
          ctx.fillRect(sx, sy, a.size, a.size);
        }
      }

      const { centerX, centerY, galaxyRadius } = getGalaxyFrame();
      const cosX = Math.cos(rotation3D.rotX);
      const sinX = Math.sin(rotation3D.rotX);
      const cosY = Math.cos(rotation3D.rotY);
      const sinY = Math.sin(rotation3D.rotY);
      const fov = 980;
      const spinStep = elapsed * 0.055;
      const coreVisibility = smootherstep((sec - 1.15) / 1.75);

      const ATTRACT_RADIUS = Math.max(175, galaxyRadius * 0.40);
      const ATTRACT_RADIUS_SQ = ATTRACT_RADIUS * ATTRACT_RADIUS;
      const MAX_DISP = 64;

      // Optional deterministic multi-frame cursor sweep simulation for visual verification (?simSweep=1)
      if (!simSweepApplied && urlParams.get("simSweep") === "1") {
        simSweepApplied = true;
        for (let step = 0; step < 14; step++) {
          const prog = step / 13;
          const simCursorX = centerX + galaxyRadius * (0.18 + prog * 0.32);
          const simCursorY = centerY - galaxyRadius * (0.28 - prog * 0.34);
          const simVx = (galaxyRadius * 0.32) / 13;
          const simVy = (galaxyRadius * 0.34) / 13;
          for (let i = 0; i < GALAXY_STAR_COUNT; i++) {
            const s = stars[i];
            const spAng = s.targetTheta - s.spinSpeed * spinStep;
            const spR = s.normR * galaxyRadius;
            const gx = Math.cos(spAng) * spR;
            const gy = Math.sin(spAng) * spR;
            const gz = s.z * galaxyRadius;
            const x1 = gx * cosY + gz * sinY;
            const z1 = -gx * sinY + gz * cosY;
            const y2 = gy * cosX - z1 * sinX;
            const z2 = gy * sinX + z1 * cosX;
            const persp = fov / Math.max(180, fov + z2);
            const curX = centerX + x1 * persp + s.dispX;
            const curY = centerY + y2 * persp + s.dispY;
            applyCursorGravityToStar(
              s,
              curX,
              curY,
              simCursorX,
              simCursorY,
              simVx,
              simVy,
              0.95,
              ATTRACT_RADIUS,
              ATTRACT_RADIUS_SQ,
              MAX_DISP,
              1.0
            );
          }
        }
      }

      // -----------------------------------------------------------------------
      // 4. UPDATE & RENDER ALL 3,800 GALAXY STARS + CO-MOVING 3D MIST HALOS
      //    (Mist halos are attached directly to stars so they NEVER separate!)
      // -----------------------------------------------------------------------
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < GALAXY_STAR_COUNT; i++) {
        const s = stars[i];

        // Phase 1 -> 2: Gather from full-webpage scatter into 3D central cluster (0.50s -> 1.95s)
        const tGather = smootherstep((sec - 0.48 - s.gatherDelay) / 1.32);
        // Phase 2 -> 3: Unfurl from 3D central cluster into asymmetric spiral galaxy (1.65s -> 3.25s)
        const tUnfurl = smootherstep((sec - 1.62 - s.unfurlDelay) / 1.52);

        const spiralAngle = s.targetTheta - s.spinSpeed * spinStep - (1 - tUnfurl) * 2.2;
        const spiralR = s.normR * galaxyRadius;
        const galX = Math.cos(spiralAngle) * spiralR;
        const galY = Math.sin(spiralAngle) * spiralR;
        const galZ = s.z * galaxyRadius;

        const clusAngle = sec * 0.85;
        const clusCos = Math.cos(clusAngle);
        const clusSin = Math.sin(clusAngle);
        const cX = (s.clusterX * clusCos - s.clusterY * clusSin) * galaxyRadius;
        const cY = (s.clusterX * clusSin + s.clusterY * clusCos) * galaxyRadius;
        const cZ = s.clusterZ * galaxyRadius;

        const initX = s.scatterX * (width * 0.55);
        const initY = s.scatterY * (height * 0.55);
        const initZ = s.scatterZ * galaxyRadius;

        const midX = initX + (cX - initX) * tGather;
        const midY = initY + (cY - initY) * tGather;
        const midZ = initZ + (cZ - initZ) * tGather;

        const baseX = midX + (galX - midX) * tUnfurl;
        const baseY = midY + (galY - midY) * tUnfurl;
        const baseZ = midZ + (galZ - midZ) * tUnfurl;

        const rotInfluence = tGather;
        const effCosY = 1 + (cosY - 1) * rotInfluence;
        const effSinY = sinY * rotInfluence;
        const effCosX = 1 + (cosX - 1) * rotInfluence;
        const effSinX = sinX * rotInfluence;

        const x1 = baseX * effCosY + baseZ * effSinY;
        const z1 = -baseX * effSinY + baseZ * effCosY;
        const y2 = baseY * effCosX - z1 * effSinX;
        const z2 = baseY * effSinX + z1 * effCosX;

        const perspective = fov / Math.max(180, fov + z2);
        const baseScreenX = centerX + x1 * perspective;
        const baseScreenY = centerY + y2 * perspective;

        const curX = baseScreenX + s.dispX;
        const curY = baseScreenY + s.dispY;

        if (!rotation3D.isDragging) {
          applyCursorGravityToStar(
            s,
            curX,
            curY,
            pointer.x,
            pointer.y,
            pointer.vx,
            pointer.vy,
            pointer.momentum,
            ATTRACT_RADIUS,
            ATTRACT_RADIUS_SQ,
            MAX_DISP,
            dtScale
          );
        } else {
          const damp = Math.pow(0.84, dtScale);
          s.velX = (s.velX - s.dispX * 0.045 * dtScale) * damp;
          s.velY = (s.velY - s.dispY * 0.045 * dtScale) * damp;
          s.dispX += s.velX * dtScale;
          s.dispY += s.velY * dtScale;
        }

        const screenX = baseScreenX + s.dispX;
        const screenY = baseScreenY + s.dispY;

        if (screenX < -48 || screenX > width + 48 || screenY < -48 || screenY > height + 48) {
          continue;
        }

        // Draw co-moving volumetric mist halo directly on designated carrier stars
        if (coreVisibility > 0.02 && (s.isCoreHalo || s.hasMistHalo)) {
          const mistRad = s.isCoreHalo
            ? galaxyRadius * 0.13 * perspective * coreVisibility
            : galaxyRadius * 0.075 * perspective * coreVisibility;
          ctx.globalAlpha = (s.isCoreHalo ? 0.075 : 0.036) * coreVisibility;
          ctx.drawImage(
            s.isCoreHalo ? whiteCoreSprite : blueMistSprite,
            screenX - mistRad,
            screenY - mistRad,
            mistRad * 2,
            mistRad * 2
          );
        }

        const twinkle =
          0.78 + 0.22 * Math.sin(s.twinklePhase + sec * s.twinkleSpeed * 60);
        const drawSize = Math.max(1.8, s.size * perspective);
        ctx.globalAlpha = Math.min(1, s.baseAlpha * twinkle);

        ctx.drawImage(
          sprites[s.colorIndex],
          screenX - drawSize * 0.5,
          screenY - drawSize * 0.5,
          drawSize,
          drawSize
        );
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [formationKey]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

/* ============================================================================
   MAIN PORTFOLIO APPLICATION
   ============================================================================ */
export default function App() {
  const [formationKey, setFormationKey] = useState(0);
  const [projectFilter, setProjectFilter] = useState("all");
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [copiedField, setCopiedField] = useState(null);
  const [activeSection, setActiveSection] = useState("about");
  const [avatarError, setAvatarError] = useState(false);

  // Keyboard shortcuts: Ctrl+K opens Command Palette, Esc closes modals
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setActiveProjectModal(null);
        setProjectsDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll spy for navigation highlight
  useEffect(() => {
    const sections = ["about", "projects", "experience", "credentials", "skills", "contact"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;
      for (const secId of sections) {
        const el = document.getElementById(secId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(secId);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const commandActions = useMemo(() => {
    const q = commandQuery.toLowerCase().trim();
    const items = [
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        title: p.title,
        subtitle: p.subtitle,
        badge: p.badge,
        action: () => {
          setActiveProjectModal(p);
          setCommandOpen(false);
        },
      })),
      {
        id: "act-galaxy",
        title: "Replay Milky Way Galaxy Formation",
        subtitle: "Watch 5,200 concentrated stars spiral into the galactic core",
        badge: "GALAXY",
        action: () => {
          setFormationKey((prev) => prev + 1);
          setCommandOpen(false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
      {
        id: "act-socrates",
        title: "Open Socrates AI Live Application",
        subtitle: "https://socrates-frontend-blush.vercel.app/",
        badge: "LIVE WEB APP",
        action: () => {
          window.open("https://socrates-frontend-blush.vercel.app/", "_blank");
          setCommandOpen(false);
        },
      },
      {
        id: "act-omnistock",
        title: "Open OmniStock AI Live Application",
        subtitle: "https://omnistock-ai.streamlit.app/",
        badge: "LIVE WEB APP",
        action: () => {
          window.open("https://omnistock-ai.streamlit.app/", "_blank");
          setCommandOpen(false);
        },
      },
      {
        id: "act-cv",
        title: "View / Download Resume (PDF)",
        subtitle: "Upgraded_CV_Amartya.pdf • B.Tech CSE @ LPU (8.41 CGPA)",
        badge: "RESUME",
        action: () => {
          window.open(PERSONAL_INFO.cvUrl, "_blank");
          setCommandOpen(false);
        },
      },
      {
        id: "act-email",
        title: `Copy Email: ${PERSONAL_INFO.email}`,
        subtitle: "Direct contact for internships & software engineering roles",
        badge: "CONTACT",
        action: () => {
          copyToClipboard(PERSONAL_INFO.email, "email");
          setCommandOpen(false);
        },
      },
    ];
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
    );
  }, [commandQuery]);

  return (
    <div className="min-h-screen text-zinc-100 relative selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* ====================================================================
          1. 3D MILKY WAY SPIRAL GALAXY BACKGROUND (FORMATION + FACE-ON SPIN)
         ==================================================================== */}
      <SpiralGalaxyCanvas formationKey={formationKey} />

      {/* Subtle left-side readability gradient so the galaxy shines 100% unobstructed on the right & center */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(circle at 70% 47%, rgba(4, 4, 10, 0) 0%, rgba(4, 4, 10, 0.05) 45%, rgba(4, 4, 10, 0.42) 100%)",
        }}
      />

      {/* ====================================================================
          2. NON-OVERLAPPING DESIGNER TOP NAVIGATION BAR
         ==================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#05050d]/65 backdrop-blur-2xl border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Left: Profile Identity (No separate wide pill that collides with nav!) */}
          <a href="#about" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-white/25 group-hover:border-amber-200 transition-colors bg-zinc-900 flex items-center justify-center shrink-0">
              {!avatarError ? (
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  onError={() => setAvatarError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display font-bold text-xs text-amber-200">AS</span>
              )}
            </div>
            <div className="flex flex-col whitespace-nowrap">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm sm:text-base text-white tracking-tight leading-none">
                  Amartya Sen
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-300/30 text-[10px] font-semibold text-amber-200">
                  8.41 CGPA
                </span>
              </div>
              <span className="text-[11px] text-zinc-400 hidden sm:inline mt-0.5">
                B.Tech CSE (AI &amp; ML) • LPU &apos;28
              </span>
            </div>
          </a>

          {/* Center: Clean Section Navigation + Projects Quick-Jump Popover */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-xs font-medium whitespace-nowrap shrink-0">
            {[
              { id: "about", label: "About" },
              { id: "projects", label: "Projects" },
              { id: "experience", label: "Experience" },
              { id: "credentials", label: "Achievements" },
              { id: "skills", label: "Skills" },
              { id: "contact", label: "Contact" },
            ].map((nav) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                className={`px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
                  activeSection === nav.id
                    ? "bg-white/12 text-white font-semibold"
                    : "text-zinc-300 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                {nav.label}
              </a>
            ))}

            {/* All 7 Projects Quick-Jump Popover */}
            <div className="relative ml-1">
              <button
                onClick={() => setProjectsDropdownOpen((prev) => !prev)}
                className="px-3 py-1.5 rounded-full bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 text-indigo-200 font-medium flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>All 7 Projects</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    projectsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {projectsDropdownOpen && (
                <div
                  onMouseLeave={() => setProjectsDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#0b0b16]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.85)] p-2.5 z-50 space-y-1 whitespace-normal"
                >
                  <div className="px-2.5 py-1.5 text-[11px] font-medium text-zinc-400 flex items-center justify-between border-b border-white/[0.08]">
                    <span>Engineered Systems</span>
                    <span className="text-indigo-300">Select to Inspect</span>
                  </div>
                  {PROJECTS.map((proj) => {
                    const IconComponent = proj.icon;
                    return (
                      <button
                        key={proj.id}
                        onClick={() => {
                          setActiveProjectModal(proj);
                          setProjectsDropdownOpen(false);
                        }}
                        className="w-full text-left p-2 rounded-xl hover:bg-white/[0.06] transition-all flex items-start gap-2.5 group cursor-pointer"
                      >
                        <div className="p-2 rounded-lg bg-white/[0.05] text-indigo-200 group-hover:bg-indigo-500/20 group-hover:text-white transition-colors shrink-0">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-white flex items-center justify-between gap-2">
                            <span className="truncate">{proj.title}</span>
                            <span className="text-[10px] text-amber-200/90 shrink-0">
                              {proj.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                            {proj.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right: Replay Galaxy Formation + Search + Resume + Socials */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap">
            <button
              onClick={() => setFormationKey((prev) => prev + 1)}
              title="Replay Galaxy Formation Animation"
              className="px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-zinc-200 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-200" />
              <span className="hidden xl:inline">Replay Galaxy</span>
            </button>

            <button
              onClick={() => setCommandOpen(true)}
              title="Quick Search (Ctrl+K)"
              className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-zinc-300 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-indigo-300" />
              <span className="hidden md:inline text-zinc-400">⌘K</span>
            </button>

            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] text-zinc-300 hover:text-white transition-colors hidden sm:flex"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] text-zinc-300 hover:text-white transition-colors hidden sm:flex"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* ====================================================================
          3. MAIN EDITORIAL PORTFOLIO CONTENT
         ==================================================================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-24 space-y-32">
        {/* ==================================================================
            HERO SECTION: CLEAN, BREATHABLE & FRAMED OVER THE SPINNING GALAXY
           ================================================================== */}
        <section id="about" className="min-h-[76vh] flex flex-col justify-between scroll-mt-24">
          <div className="max-w-[610px] space-y-6 pt-4 sm:pt-6">
            {/* Subtle University & Specialization Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950/55 backdrop-blur-md border border-white/[0.12] text-xs text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
              <span>{PERSONAL_INFO.degree}</span>
              <span className="text-zinc-500">•</span>
              <span className="text-amber-200 font-semibold">LPU ({PERSONAL_INFO.cgpa} CGPA)</span>
            </div>

            {/* Editorial Headline */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
                Amartya Sen
              </h1>
              <p className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-zinc-200 leading-snug drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)]">
                Building intelligent{" "}
                <span className="bg-gradient-to-r from-amber-200 via-indigo-200 to-rose-200 bg-clip-text text-transparent">
                  AI &amp; Machine Learning
                </span>{" "}
                applications, quantitative models, and full-stack software.
              </p>
            </div>

            {/* Human-Readable Portfolio Introduction */}
            <p className="text-zinc-200/90 text-base sm:text-lg leading-relaxed max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
              I&apos;m a Computer Science &amp; Engineering undergraduate specializing in AI &amp;
              ML at Lovely Professional University. I enjoy taking complex ideas from research to
              production—whether that&apos;s deep-filing RAG platforms, cloud-deployed machine
              learning pipelines, or polyglot C++, Java, and Python web systems.
            </p>

            {/* Primary Calls to Action */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 text-sm font-semibold transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.22)]"
              >
                <span>Explore Selected Work</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="https://socrates-frontend-blush.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-zinc-950/60 hover:bg-zinc-900/80 backdrop-blur-md border border-white/20 text-white text-sm font-medium flex items-center gap-2 transition-all"
              >
                <span>Launch Socrates AI</span>
                <ArrowUpRight className="w-4 h-4 text-amber-200" />
              </a>

              <a
                href={PERSONAL_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-zinc-950/50 hover:bg-zinc-900/75 backdrop-blur-md border border-white/15 text-zinc-200 hover:text-white text-sm font-medium flex items-center gap-2 transition-all"
              >
                <FileText className="w-4 h-4 text-indigo-300" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Bottom Hero Strip: 4 Clean Personal & Engineering Highlights */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-12">
            {[
              {
                label: "Academic Standing",
                value: "8.41 CGPA",
                sub: "B.Tech CSE (AI & ML) • 91.6% Class X",
              },
              {
                label: "Engineered Systems",
                value: "7 Projects",
                sub: "AI RAG, Deep Learning, Java & C++",
              },
              {
                label: "Microsoft CodeStorm",
                value: "Top 3% (#6)",
                sub: "6th Place out of 200+ in 36h Hackathon",
              },
              {
                label: "Industry Experience",
                value: "2 Internships",
                sub: "UPLYX (AI) & Corizo / IIT Bombay (ML)",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-zinc-950/55 backdrop-blur-xl border border-white/[0.1] hover:border-white/[0.2] transition-all"
              >
                <div className="text-xs text-zinc-400">{item.label}</div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  {item.value}
                </div>
                <div className="text-xs text-zinc-400 mt-1">{item.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================================================================
            SECTION 2: SELECTED PROJECTS SHOWCASE (ALL 7 PROJECTS)
           ================================================================== */}
        <section id="projects" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.1] pb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-indigo-300 mb-2">
                Selected Engineering Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Featured Projects &amp; Architectures
              </h2>
            </div>

            {/* Clean Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 bg-zinc-950/65 backdrop-blur-md p-1.5 rounded-full border border-white/[0.1] text-xs">
              {[
                { id: "all", label: "All Work (7)" },
                { id: "ai", label: "AI & LLM Systems (3)" },
                { id: "quant", label: "Quantitative ML (2)" },
                { id: "fullstack", label: "Full-Stack & C++ (2)" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setProjectFilter(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                    projectFilter === cat.id
                      ? "bg-white text-zinc-950 font-semibold"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => {
              const IconComponent = project.icon;
              const isHeroCard = index === 0 && projectFilter === "all";
              return (
                <div
                  key={project.id}
                  className={`group rounded-3xl bg-zinc-950/60 backdrop-blur-2xl border border-white/[0.1] hover:border-white/[0.22] transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between ${
                    isHeroCard ? "lg:col-span-2" : ""
                  }`}
                >
                  <div className="space-y-5">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-amber-200 group-hover:scale-105 transition-transform">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-amber-100 transition-colors">
                              {project.title}
                            </h3>
                            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.06] text-amber-200 border border-white/[0.1]">
                              {project.badge}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-indigo-200/85 mt-0.5">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs text-zinc-400 font-mono shrink-0 hidden sm:inline">
                        {project.date}
                      </span>
                    </div>

                    {/* Key Metrics Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {project.stats.map((st, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                        >
                          <div className="text-[11px] text-zinc-400 truncate">{st.label}</div>
                          <div className="text-xs sm:text-sm font-semibold text-white mt-0.5 truncate">
                            {st.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Project Summary */}
                    <p className="text-zinc-200 text-sm sm:text-base leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Architectural Highlights */}
                    <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                      {project.highlights.slice(0, isHeroCard ? 3 : 2).map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-indigo-300 mt-1">•</span>
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer: Tech Tags + Actions */}
                  <div className="pt-6 mt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 6).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        onClick={() => setActiveProjectModal(project)}
                        className="px-4 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-xs font-medium text-white transition-all cursor-pointer"
                      >
                        Case Study &amp; Architecture
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-semibold flex items-center gap-1.5 transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-zinc-300 hover:text-white transition-colors"
                          title="View on GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================================================================
            SECTION 3: EXPERIENCE & EDUCATION
           ================================================================== */}
        <section id="experience" className="space-y-10 scroll-mt-24">
          <div className="border-b border-white/[0.1] pb-6">
            <p className="text-xs font-medium uppercase tracking-widest text-amber-200 mb-2">
              Career &amp; Academic Background
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Industry Internships &amp; Education
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left 7 Columns: Internships */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                <Briefcase className="w-4 h-4 text-amber-200" />
                <span>AI &amp; Machine Learning Internships</span>
              </div>

              {INTERNSHIPS.map((intern, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-zinc-950/60 backdrop-blur-2xl border border-white/[0.1] p-6 sm:p-7 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-200 border border-indigo-400/25">
                        {intern.badge}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white mt-2">
                        {intern.role}
                      </h3>
                      <p className="text-sm text-amber-200 font-medium">{intern.company}</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400">{intern.period}</span>
                  </div>

                  <ul className="space-y-2 text-sm text-zinc-200">
                    {intern.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-indigo-300 mt-1">•</span>
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {intern.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right 5 Columns: Education */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                <GraduationCap className="w-4 h-4 text-indigo-300" />
                <span>Academic Trajectory</span>
              </div>

              <div className="space-y-4">
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl bg-zinc-950/60 backdrop-blur-2xl border border-white/[0.1] p-6 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400 font-mono">{edu.period}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-200 border border-amber-300/25 font-semibold">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{edu.school}</h3>
                    <p className="text-sm text-zinc-200 font-medium">{edu.degree}</p>
                    <p className="text-xs text-zinc-400">{edu.detail}</p>
                    <p className="text-xs text-zinc-400 flex items-center gap-1 pt-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-300" />
                      <span>{edu.location}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 4: HACKATHONS, HONORS & CERTIFICATIONS
           ================================================================== */}
        <section id="credentials" className="space-y-8 scroll-mt-24">
          <div className="border-b border-white/[0.1] pb-6">
            <p className="text-xs font-medium uppercase tracking-widest text-indigo-300 mb-2">
              Recognition &amp; Continuous Learning
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Hackathons, Honors &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS_AND_CERTS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl bg-zinc-950/60 backdrop-blur-2xl border border-white/[0.1] hover:border-white/[0.2] p-5 flex flex-col justify-between space-y-4 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="p-2 rounded-xl bg-white/[0.05] text-amber-200 border border-white/[0.08]">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] text-indigo-200 border border-white/[0.08]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-amber-200/90">{item.org}</p>
                    <p className="text-xs text-zinc-300 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-400">
                    <span>{item.type}</span>
                    <span className="font-mono">{item.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================================================================
            SECTION 5: TECHNICAL SKILLS & TOOLKIT
           ================================================================== */}
        <section id="skills" className="space-y-8 scroll-mt-24">
          <div className="border-b border-white/[0.1] pb-6">
            <p className="text-xs font-medium uppercase tracking-widest text-amber-200 mb-2">
              Technical Toolkit
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Languages, Frameworks &amp; Cloud Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((group, idx) => {
              const IconComp = group.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl bg-zinc-950/60 backdrop-blur-2xl border border-white/[0.1] p-6 sm:p-7 space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/[0.05] text-indigo-200 border border-white/[0.08]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.09] text-xs text-zinc-200 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================================================================
            SECTION 6: CONTACT & COLLABORATION
           ================================================================== */}
        <section id="contact" className="scroll-mt-24">
          <div className="rounded-3xl bg-zinc-950/70 backdrop-blur-2xl border border-white/[0.14] p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-amber-200 text-xs">
                  ● Open to Software, AI/ML &amp; Quantitative Engineering Opportunities
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                  Let&apos;s build something remarkable together.
                </h2>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-xl">
                  Whether you&apos;re recruiting for AI/ML engineering, full-stack development, or
                  quantitative systems, I&apos;d love to connect and share more about my work.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => copyToClipboard(PERSONAL_INFO.email, "contact-email")}
                    className="px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-zinc-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-200" />
                    <span>{PERSONAL_INFO.email}</span>
                    {copiedField === "contact-email" ? (
                      <Check className="w-3.5 h-3.5 text-amber-200" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                    )}
                  </button>

                  <button
                    onClick={() => copyToClipboard(PERSONAL_INFO.phone, "contact-phone")}
                    className="px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-zinc-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-indigo-300" />
                    <span>{PERSONAL_INFO.phone}</span>
                    {copiedField === "contact-phone" ? (
                      <Check className="w-3.5 h-3.5 text-amber-200" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 text-xs">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-amber-200" />
                    <div>
                      <div className="text-[11px] text-zinc-400">Email</div>
                      <div className="text-white font-semibold">{PERSONAL_INFO.email}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-5 h-5 text-indigo-300" />
                    <div>
                      <div className="text-[11px] text-zinc-400">LinkedIn</div>
                      <div className="text-white font-semibold">linkedin.com/in/amartya-sen</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-zinc-200" />
                    <div>
                      <div className="text-[11px] text-zinc-400">GitHub</div>
                      <div className="text-white font-semibold">github.com/AmartyaSen23</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                </a>

                <a
                  href={PERSONAL_INFO.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Full Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          4. PROJECT CASE STUDY MODAL (CLEAN EDITORIAL DEEP DIVE)
         ==================================================================== */}
      {activeProjectModal && (
        <div
          onClick={() => setActiveProjectModal(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl bg-[#090913] border border-white/15 shadow-2xl overflow-hidden my-8"
          >
            <div className="px-6 py-4 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
              <div className="text-xs font-medium text-zinc-400">
                Project Case Study • {activeProjectModal.date}
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
              <div>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/[0.06] text-amber-200 border border-white/10">
                  {activeProjectModal.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                  {activeProjectModal.title}
                </h3>
                <p className="text-sm text-indigo-200 mt-0.5">{activeProjectModal.subtitle}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeProjectModal.stats.map((m, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]"
                  >
                    <div className="text-[11px] text-zinc-400">{m.label}</div>
                    <div className="text-sm font-semibold text-white mt-1">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs uppercase tracking-wider text-amber-200 font-semibold">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2.5 text-sm text-zinc-200">
                  {activeProjectModal.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-indigo-300 font-semibold">{i + 1}.</span>
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-2.5 text-xs">
                <div className="text-xs uppercase tracking-wider text-indigo-300 font-semibold">
                  System Architecture Flow
                </div>
                {activeProjectModal.architectureFlow.map((step, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-zinc-300">
                    <span className="text-amber-200 font-mono">0{i + 1} →</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {activeProjectModal.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  {activeProjectModal.liveUrl && (
                    <a
                      href={activeProjectModal.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <span>Open Live App</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={activeProjectModal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-medium flex items-center gap-1.5"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          5. QUICK SEARCH PALETTE (Ctrl+K)
         ==================================================================== */}
      {commandOpen && (
        <div
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-24 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#090913] border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="p-3.5 border-b border-white/10 flex items-center gap-3">
              <Search className="w-4 h-4 text-indigo-300" />
              <input
                autoFocus
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                placeholder="Search projects, replay galaxy animation, or open resume..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
              />
              <button
                onClick={() => setCommandOpen(false)}
                className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-zinc-400 cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {commandActions.map((item) => (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full text-left p-3 rounded-xl hover:bg-white/[0.06] flex items-center justify-between gap-3 transition-colors group cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white group-hover:text-amber-200 truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-zinc-400 truncate">{item.subtitle}</div>
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-indigo-200 shrink-0">
                    {item.badge}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          6. FOOTER
         ==================================================================== */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#04040a]/80 backdrop-blur-md py-8 px-4 sm:px-6 lg:px-8 text-xs text-zinc-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} Amartya Sen • B.Tech CSE (AI &amp; ML) @ Lovely
            Professional University
          </div>
          <div className="flex items-center gap-5">
            <button
              onClick={() => {
                setFormationKey((prev) => prev + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-amber-200 hover:underline cursor-pointer"
            >
              Replay Galaxy Formation
            </button>
            <a
              href="https://socrates-frontend-blush.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Socrates AI ↗
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn ↗
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
