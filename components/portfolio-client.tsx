"use client";

import Image from "next/image";
import { AnimatePresence, animate, domAnimation, LazyMotion, m, MotionConfig, useInView, useReducedMotion } from "framer-motion";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness,
  Check, ChevronRight, Code2, Database, Download, Github, Layers3, Linkedin, Mail,
  MapPin, Menu, Moon, Network, Send, Sparkles, Sun, X, Zap
} from "lucide-react";
import { FormEvent, CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

type Theme = "dark" | "light";
const THEME_STORAGE_KEY = "portfolio-theme";

type Project = {
  title: string;
  category: "AI" | "DATA" | "GRAPH";
  image: string;
  summary: string;
  impact: string;
  stack: string[];
  accent: string;
};

type Note = { href: string; tag: string; title: string; excerpt: string };

const projects: Project[] = [
  { title: "Story Reviewer Agent", category: "AI", image: "/images/ai-agents.jpg", summary: "A structured review workflow that turns ambiguous user stories into delivery-ready inputs—checking acceptance criteria, surfacing gaps and adding context for estimation and planning.", impact: "Designed to improve story readiness, reduce avoidable rework and give teams clearer inputs for predictable delivery.", stack: ["LangGraph", "Python", "AI Agents"], accent: "cyan" },
  
  { title: "QE Agent", category: "AI", image: "/images/ai-agentsx.jpg", summary: "A quality-engineering assistant for navigating test context and repeatable verification tasks.", impact: "A more consistent path to test context and reusable checks.", stack: ["AI Agents", "Python", "Quality Engineering"], accent: "violet" },
  
  { title: "Synthetic Test Data Generator", category: "AI", image: "/images/data-platform2.jpg", summary: "An agent concept for turning schemas, ER models and common data definitions into realistic, schema-aware test datasets for development and demonstrations.", impact: "Designed to reduce manual test-data preparation while supporting safer validation and stakeholder demos.", stack: ["Python", "AI Agent", "Data Quality"], accent: "blue" },
  
  { title: "Data Reconciliation Agent", category: "AI", image: "/images/data-platform.jpg", summary: "A release-validation concept for comparing production and pre-production data, identifying variances and producing a clear reconciliation view.", impact: "Designed to help teams spot data anomalies earlier and make release decisions with greater confidence.", stack: ["AI Agents", "Python", "LLM"], accent: "cyan" },
  
  { title: "Stardog Knowledge Graphs", category: "GRAPH", image: "/images/knowledge-graph.jpg", summary: "Knowledge-graph solutions that connect enterprise entities and give teams a relationship-aware view of their data.", impact: "More connected context for analytics and AI use cases.", stack: ["Stardog", "SPARQL", "Knowledge Graphs"], accent: "violet" },
  
  { title: "Databricks Data Platform", category: "DATA", image: "/images/data-platform.jpg", summary: "Cloud-native data engineering across Databricks, Spark, Delta Lake and Azure storage, from ingestion to curated data products.", impact: "Reliable, analytics-ready data at enterprise scale.", stack: ["Databricks", "PySpark", "Delta Lake", "ADLS Gen2"], accent: "blue" },
  
  { title: "ETL Automation Framework", category: "DATA", image: "/images/data-platform2.jpg", summary: "Reusable automation patterns for dependable ingestion, scheduled jobs and production monitoring across data pipelines.", impact: "Less manual intervention and more resilient operations.", stack: ["Azure Data Factory", "Talend", "Spark", "SQL"], accent: "cyan" },
  
  { title: "Marketing Analytics Solutions", category: "DATA", image: "/images/data-platform.jpg", summary: "Analytics-ready datasets and reporting foundations that help business teams explore performance and customer trends.", impact: "A clearer path from operational data to decisions.", stack: ["SQL", "Power BI", "Data Modeling"], accent: "violet" },
  
  { title: "Azure Data Factory Pipelines", category: "DATA", image: "/images/data-platform2.jpg", summary: "Orchestrated ADF and Databricks workflows with dependency management, retries and automated failure recovery.", impact: "More predictable scheduled data delivery.", stack: ["ADF", "Databricks Jobs", "Azure SQL"], accent: "blue" },
  
  { title: "Customer Volume Analytics", category: "DATA", image: "/images/data-platform.jpg", summary: "A cloud analytics platform for customer growth, churn, revenue and shipment trends, built around curated data marts.", impact: "Standardized reporting and analytics-ready datasets.", stack: ["PySpark", "Spark SQL", "Delta Lake", "Azure SQL"], accent: "cyan" }
];

const skillNodes = [
  { id: "databricks", name: "Databricks", x: 14, y: 26, area: "Data platform", detail: "Azure Databricks delivery across ETL/ELT, curated data marts, Databricks Jobs and production data platforms.", projects: "Customer Volume Analytics · Databricks Data Platform", related: ["Delta Lake", "Spark SQL", "ADLS Gen2"] },
  { id: "pyspark", name: "PySpark", x: 31, y: 17, area: "Distributed processing", detail: "PySpark and Apache Spark for large-scale transformations, pipeline engineering and workload optimization.", projects: "Customer Volume Analytics · Spark ETL modernization", related: ["Apache Spark", "Scala", "AQE"] },
  { id: "adf", name: "Azure Data Factory", x: 51, y: 16, area: "Orchestration", detail: "Pipeline orchestration with dependencies, scheduling, retry patterns and automated failure recovery.", projects: "ADF Pipelines · Customer Volume Analytics", related: ["Databricks Jobs", "Azure SQL", "ADLS Gen2"] },
  { id: "sql", name: "SQL", x: 73, y: 19, area: "Query & modeling", detail: "SQL and T-SQL for data transformation, analytics-ready models, reconciliation and reporting foundations.", projects: "Spend Analyzer · Customer Volume Analytics", related: ["Spark SQL", "T-SQL", "Data Modeling"] },
  { id: "python", name: "Python", x: 85, y: 37, area: "Engineering", detail: "Python is part of the broader AI-agent and automation toolkit described for this portfolio.", projects: "Story Reviewer Agent · QE Agent", related: ["LangGraph", "AI Agents", "Automation"] },
  { id: "powerbi", name: "Power BI", x: 76, y: 63, area: "Business intelligence", detail: "Data modeling, enterprise reporting, dashboard design and usage analytics, including row-level security.", projects: "Power BI Usage Report · Marketing Analytics", related: ["T-SQL", "SSAS", "Data Warehousing"] },
  { id: "stardog", name: "Stardog", x: 54, y: 38, area: "Knowledge graphs", detail: "Stardog knowledge-graph solutions and graph-aware access to connected enterprise information.", projects: "Stardog Knowledge Graph Solutions", related: ["SPARQL", "Knowledge Graphs", "Semantic Modeling"] },
  { id: "graphs", name: "Knowledge Graphs", x: 50, y: 55, area: "Connected context", detail: "Knowledge-graph thinking for linking entities, relationships and context across enterprise data.", projects: "Stardog Knowledge Graph Solutions · AI agent concepts", related: ["Stardog", "SPARQL", "AI Agents"] },
  { id: "langgraph", name: "LangGraph", x: 41, y: 77, area: "Agent orchestration", detail: "LangGraph is included in the requested AI engineering focus for structured, stateful agent workflows.", projects: "Story Reviewer Agent · QE Agent", related: ["Python", "AI Agents", "Tool Use"] },
  { id: "agents", name: "AI Agents", x: 23, y: 68, area: "AI engineering", detail: "Portfolio work spans review, quality engineering, synthetic test data and reconciliation agent concepts.", projects: "Story Reviewer · QE · Synthetic Data · Reconciliation", related: ["LangGraph", "Python", "Knowledge Graphs"] },
  { id: "devops", name: "Azure DevOps", x: 88, y: 82, area: "Delivery practices", detail: "Engineering delivery across CI/CD and production release practices, alongside Jenkins and Talend tooling.", projects: "Pipeline automation · Production delivery", related: ["CI/CD", "Jenkins", "Release Automation"] },
  { id: "delta", name: "Delta Lake", x: 14, y: 48, area: "Lakehouse", detail: "Delta Lake and medallion architecture for layered, reliable data processing from ingestion to curated marts.", projects: "Customer Volume Analytics · Databricks Data Platform", related: ["Bronze / Silver / Gold", "Databricks", "ADLS Gen2"] }
];

const skillEdges = [
  ["databricks", "pyspark"], ["databricks", "delta"], ["pyspark", "adf"], ["pyspark", "stardog"], ["adf", "sql"],["pyspark", "delta"],
  ["sql", "python"], ["python", "powerbi"], ["powerbi", "devops"], ["stardog", "graphs"], ["graphs", "langgraph"],
  ["langgraph", "agents"], ["agents", "pyspark"], ["databricks", "stardog"], ["sql", "stardog"], ["delta", "agents"], ["powerbi", "databricks"]
];

const roles = [
  {
    company: "UPS India Technology Center", role: "Senior Data & Business Intelligence Analyst", date: "SEP 2024 — PRESENT", place: "Chennai, India", mark: "UPS",
    summary: "Building cloud data products and analytics foundations for a global logistics network.",
    wins: ["Designed end-to-end ETL/ELT from Silver to curated data marts.", "Orchestrated ADF and Databricks jobs with retries and automated failure recovery.", "Delivered Customer Volume Analytics for growth, churn, revenue and shipment trends."],
    stack: ["Azure Databricks", "PySpark", "ADF", "Delta Lake", "ADLS Gen2", "Azure SQL"]
  },
  {
    company: "Société Générale Global Solution Center", role: "Specialist Software Engineer — Big Data", date: "NOV 2019 — SEP 2024", place: "Bengaluru, India", mark: "SG",
    summary: "Production data engineering across a hybrid big-data ecosystem, from ingestion through enterprise reporting.",
    wins: ["Processed multi-terabyte datasets and optimized Spark workloads; the resume reports 40% faster execution, 30% better resource utilization and 15% lower compute cost.", "Delivered Spark/Talend pipelines across Bronze, Silver and Gold data-lake layers.", "Led a Talend-to-Spark Scala proof of concept, eliminating 10 licenses and saving €110k annually.", "Automated static-file ingestion, saving developers six hours per month."],
    stack: ["Apache Spark", "Scala", "Talend", "Hive / HDFS", "Power BI", "T-SQL"]
  },
  {
    company: "Transcentra FTS (Exela Technologies)", role: "Software Engineer", date: "NOV 2017 — NOV 2019", place: "India", mark: "TX",
    summary: "Early-career software and data engineering experience in billing and payments technology.",
    wins: ["Progressed into big-data engineering and enterprise pipeline delivery.", "Built a foundation across data integration, reporting and production support."],
    stack: ["Data Engineering", "ETL", "SQL", "Reporting"]
  }
];


const notes: Note[] = [
  {
    href: asset("/html/cloud-cluster-setup-guide.html"),
    tag: "Domain · VPC · Deployments · Machines",
    title: "Instabox Cloud Setup Guide.",
    excerpt: "A practical guide to a reliable cloud workspace for sustained coding-agent and compute workloads."
  },
  {
    href: asset("/html/AI_roadmap.jpg"),
    tag: "AI Roadmap",
    title: "AI ROADMAP",
    excerpt: "A step-by-step plan for the AI projects and skills to build—in sequence, with clear goals."
  },
  {
    href: asset("/html/AI_Concepts.html"),
    tag: "AI ENGINEERING · FIELD GUIDE",
    title: "LEARN AI CONCEPTS",
    excerpt: "45 essential concepts. One practical roadmap from LLM fundamentals to production AI engineering."
  },
  {
    href: asset("/html/System%20Design.html"),
    tag: "Learn System Design",
    title: "Relationships can be a first-class data product.",
    excerpt: "A graph can give analytics and AI systems a connected view of enterprise entities."
  }
  
];

const metrics = [
  { value: 9, suffix: "+", label: "Years in data engineering", detail: "Across enterprise data platforms" },
  { value: 40, suffix: "%", label: "Faster Spark execution", detail: "Resume-reported workload result" },
  { value: 30, suffix: "%", label: "Better resource utilization", detail: "Resume-reported workload result" },
  { value: 15, suffix: "%", label: "Lower compute cost", detail: "Resume-reported workload result" },
  { value: 110, suffix: "k", label: "Annual migration savings", detail: "€110k reported Talend → Spark" }
];

function MetricCard({ item, index }: { item: (typeof metrics)[number]; index: number }) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (reducedMotion) { setCount(item.value); return; }
    if (!inView) return;
    const controls = animate(0, item.value, { duration: 1.1 + index * 0.08, ease: "easeOut", onUpdate: (n) => setCount(Math.round(n)) });
    return () => controls.stop();
  }, [inView, item.value, index, reducedMotion]);
  return (
    <m.div ref={ref} className={`metric-card metric-card-${index + 1}`} initial={reducedMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, delay: index * 0.06 }}>
      <div className="metric-top"><span className="metric-index">0{index + 1}</span><ArrowUpRight size={15} aria-hidden="true" /></div>
      <strong className="metric-value">{item.value === 110 ? "€" : ""}{count}{item.suffix}</strong>
      <span className="metric-label">{item.label}</span>
      <span className="metric-detail">{item.detail}</span>
    </m.div>
  );
}

function SectionIntro({ number, eyebrow, title, copy }: { number: string; eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-intro">
      <div className="section-index"><span>{number}</span><i /></div>
      <div className="section-heading-copy"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
    </div>
  );
}

function KnowledgeMap({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  const point = (id: string) => skillNodes.find((node) => node.id === id)!;
  return (
    <div className="skill-map-shell">
      <svg className="skill-edges" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="edge-glow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--accent)" stopOpacity=".46"/><stop offset="1" stopColor="var(--violet)" stopOpacity=".32"/></linearGradient></defs>
        {skillEdges.map(([a, b]) => { const first = point(a); const second = point(b); return <line key={`${a}-${b}`} x1={`${first.x}%`} y1={`${first.y}%`} x2={`${second.x}%`} y2={`${second.y}%`} stroke="url(#edge-glow)" strokeWidth="1.4" strokeDasharray="4 7" />; })}
      </svg>
      <div className="map-orbit map-orbit-one" /><div className="map-orbit map-orbit-two" />
      {skillNodes.map((node, index) => (
        <button key={node.id} type="button" className={`skill-node ${active === node.id ? "is-active" : ""} ${index % 3 === 0 ? "node-cyan" : index % 3 === 1 ? "node-violet" : "node-blue"}`} style={{ "--node-x": `${node.x}%`, "--node-y": `${node.y}%`, "--node-order": index } as CSSProperties} onClick={() => onSelect(node.id)} aria-pressed={active === node.id}>
          <span className="node-dot" /><span>{node.name}</span>
        </button>
      ))}
      <div className="map-center"><Network size={17} aria-hidden="true"/><span>CONNECTED<br/>EXPERTISE</span></div>
    </div>
  );
}

export default function PortfolioClient() {
  const reducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSkill, setActiveSkill] = useState("databricks");
  const [filter, setFilter] = useState("ALL");
  const [openRole, setOpenRole] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const projectDialogRef = useRef<HTMLElement>(null);
  const noteDialogRef = useRef<HTMLElement>(null);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<{ from: "assistant" | "you"; text: string }[]>([
    { from: "assistant", text: "Hi — I’m the local portfolio guide. Ask about projects, technologies, AI work, or credentials." }
  ]);
  const active = skillNodes.find((node) => node.id === activeSkill)!;
  const visibleProjects = filter === "ALL" ? projects : projects.filter((project) => project.category === filter);

  useLayoutEffect(() => {
    let initialTheme: Theme = "dark";
    try {
      if (window.localStorage.getItem(THEME_STORAGE_KEY) === "light") initialTheme = "light";
    } catch {
      // Keep the dark default when browser storage is unavailable.
    }
    document.documentElement.setAttribute("data-theme", initialTheme);
    setTheme(initialTheme);
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The current page still changes theme if storage is unavailable.
    }
  }

  useEffect(() => {
    const move = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMobileOpen(false); setAssistantOpen(false); setSelectedProject(null); setSelectedNote(null); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (!selectedProject && !selectedNote) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = projectDialogRef.current ?? noteDialogRef.current;
    const closeButton = dialog?.querySelector<HTMLElement>("[data-dialog-close]");
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex='-1'])") ?? []);
    closeButton?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trapFocus);
    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [Boolean(selectedProject), Boolean(selectedNote)]);

  function assistantReply(question: string) {
    const q = question.toLowerCase();
    if (q.includes("project") || q.includes("work")) return "Selected work includes Story Reviewer Agent, QE Agent, Synthetic Test Data Generator, Data Reconciliation Agent, Stardog Knowledge Graph solutions, Customer Volume Analytics, and Azure Databricks / ADF data platforms. Use the Projects section to explore each case.";
    if (q.includes("technolog") || q.includes("stack") || q.includes("skill")) return "Core data tools include Azure Databricks, PySpark, Apache Spark, SQL, Azure Data Factory, Delta Lake, ADLS Gen2 and Power BI. Knowledge-graph work includes Stardog and SPARQL; the AI focus includes Python, LangGraph and agent workflows.";
    if (q.includes("ai") || q.includes("agent") || q.includes("langgraph")) return "The AI portfolio focuses on practical agents: story review, quality engineering, synthetic test-data generation and data reconciliation. LangGraph and Python are part of the requested agent-engineering toolkit.";
    if (q.includes("cert") || q.includes("credential") || q.includes("award")) return "The Google Cloud Certified — Generative AI Leader credential was issued October 26, 2026 and is valid through October 26, 2029. The resume also lists H2R Star Performer of the Quarter for Q4 2022.";
    if (q.includes("experience") || q.includes("career")) return "Krishore has 9+ years in data engineering: UPS India Technology Center (Senior Data & Business Intelligence Analyst, 2024–present), Société Générale Global Solution Center (Big Data, 2019–2024), and Transcentra / Exela (Software Engineer, 2017–2019).";
    return "I’m a local, curated portfolio guide rather than a live LLM. Try asking about projects, technologies, AI experience, career history or credentials.";
  }

  function submitQuestion(event?: FormEvent) {
    event?.preventDefault();
    const question = draft.trim();
    if (!question) return;
    setMessages((current) => [...current, { from: "you", text: question }]);
    setDraft("");
    window.setTimeout(() => setMessages((current) => [...current, { from: "assistant", text: assistantReply(question) }]), 320);
  }

  const navLinks = [{ href: "#home", label: "Home" }, { href: "#about", label: "About" }, { href: "#skills", label: "Skills" }, { href: "#projects", label: "Projects" }, { href: "#journal", label: "Field notes" }];
  const openContact = () => { setMobileOpen(false); document.getElementById("contact")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }); };

  return (
    <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">
    <main className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true"/><div className="ambient ambient-two" aria-hidden="true"/><div className="pointer-glow" aria-hidden="true"/>
      <header className="topbar-wrap">
        <nav className="topbar glass" aria-label="Main navigation">
          <a href="#home" className="brand" aria-label="Krishore Kumar Vasudevan, home"><span className="brand-mark">KV<span>.</span></span><span className="brand-name">KRISHORE<span> / DATA × AI</span></span></a>
          <div className={`nav-links ${mobileOpen ? "nav-open" : ""}`}>
            {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>{link.label}</a>)}
          </div>
          <div className="nav-actions">
            <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={theme === "light"}>{theme === "dark" ? <Sun size={17} aria-hidden="true"/> : <Moon size={17} aria-hidden="true"/>}</button>
            <button type="button" className="nav-contact" onClick={openContact}>Let’s talk <ArrowUpRight size={14}/></button>
            <button type="button" className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>{mobileOpen ? <X size={19}/> : <Menu size={19}/>}</button>
          </div>
        </nav>
      </header>

      <section id="home" className="hero page-width">
        <div className="hero-copy">
          <div className="status-line"><span className="status-pulse"/> SENIOR DATA ENGINEER <span className="status-separator">/</span> AI ENGINEER</div>
          <h1><span>DATA</span><span>ENGINEER</span><em>AI BUILDER</em><span className="hero-small">KNOWLEDGE GRAPH EXPLORER</span></h1>
          <p className="hero-lede">Building intelligent data platforms, AI agents, and next-generation business solutions.</p>
          <div className="hero-actions">
            <a href="#projects" className="button-primary">Explore selected work <ArrowDownRight size={17}/></a>
            <a href={asset("/Lead_DataEngineer_KRISHOREKUMAR.pdf")} download="Krishore-Kumar-Vasudevan-Resume.pdf" className="button-secondary"><Download size={16}/> Download resume</a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/> Chennai, India</span><span className="meta-dot"/><span>9+ years building enterprise data platforms</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-ring hero-ring-one"/><div className="hero-ring hero-ring-two"/><div className="hero-spark hero-spark-one"/><div className="hero-spark hero-spark-two"/>
          <div className="profile-panel glass">
            <div className="profile-panel-top"><span className="tiny-label"><i/> SYSTEMS PROFILE</span><span className="profile-index">KV — 001</span></div>
            <div className="profile-art"><Image src={asset("/images/hero-orbit-optimized.webp")} alt="Abstract glass orbit with a luminous cyan core" fill priority fetchPriority="high" sizes="(max-width: 720px) 90vw, 520px"/><div className="profile-art-shade"/><div className="profile-monogram">K<span>V</span><i>.</i></div><div className="profile-chip"><span className="chip-signal"/> BUILDING IN PROGRESS</div></div>
            <div className="profile-panel-bottom"><div><span className="profile-caption">FOCUS</span><strong>Data platforms · AI systems</strong></div><div className="profile-arrow"><ArrowUpRight size={18}/></div></div>
          </div>
          <div className="orbit-tag orbit-tag-one"><Database size={13}/> DATA SYSTEMS</div><div className="orbit-tag orbit-tag-two"><Sparkles size={13}/> APPLIED AI</div>
          <div className="hero-visual-caption"><span>01 / ENGINEERING SIGNAL</span><span>CHENNAI · IN</span></div>
        </div>
        <a className="scroll-cue" href="#command" aria-label="Scroll to command center"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></a>
      </section>

      <section id="command" className="command page-width section-block">
        <div className="command-header"><div><span className="eyebrow">SELECTED OUTCOMES / RESUME-REPORTED</span><h2>Experience, translated<br/><span>into outcomes.</span></h2></div><div className="command-note"><Activity size={16}/><span>Data engineering × intelligence</span><span className="command-note-dot"/></div></div>
        <div className="metrics-grid">{metrics.map((item, index) => <MetricCard key={item.label} item={item} index={index}/>)}</div>
        <div className="metric-footnote"><span className="footnote-line"/>Reported outcomes from selected resume projects; percentages and savings retain their original project context.</div>
      </section>

      <section id="about" className="about page-width section-block">
        <SectionIntro number="01" eyebrow="THE ENGINEERING PRACTICE" title="Data is the substrate. Intelligence is the interface." copy="I build the connective layer between cloud data, operational workflows and AI—turning complex systems into reliable products teams can trust."/>
        <div className="bento-grid">
          <article className="bento-card about-card glass">
            <div className="card-topline"><span className="eyebrow">ABOUT / 001</span><ArrowUpRight size={16}/></div>
            <h3>From data<br/>foundations to<br/><span>intelligent systems.</span></h3>
            <p>9+ years designing and delivering enterprise data solutions. Today, the work stretches from cloud-native platforms and business intelligence into AI agents and knowledge graphs.</p>
            <div className="about-signature"><span className="signature-mark">K<span>V</span></span><span>KRISHORE KUMAR VASUDEVAN<br/><small>DATA × AI ENGINEERING</small></span></div>
            <div className="card-grid-dots" aria-hidden="true"/>
          </article>
          <article className="bento-card image-card glass">
            <Image src={asset("/images/data-platform.jpg")} alt="Abstract luminous data streams moving through a glass platform" fill sizes="(max-width: 760px) 100vw, 50vw"/>
            <div className="image-overlay"/><div className="image-card-content"><span className="eyebrow">DATA ENGINEERING / 002</span><h3>Reliable data.<br/>Ready for decisions.</h3><div className="tag-row"><span>AZURE</span><span>DATABRICKS</span><span>SPARK</span></div></div>
          </article>
          <article className="bento-card graph-card glass">
            <Image src={asset("/images/knowledge-graph.jpg")} alt="Connected cyan and violet nodes in a dark knowledge graph" fill sizes="(max-width: 760px) 100vw, 50vw"/>
            <div className="image-overlay graph-overlay"/><div className="graph-watermark"><Network size={18}/><span>ENTITY → RELATIONSHIP → CONTEXT</span></div><div className="graph-card-copy"><span className="eyebrow">KNOWLEDGE SYSTEMS / 003</span><h3>Make relationships<br/><span>queryable.</span></h3><p>Knowledge graphs add connected context to data and AI workflows.</p></div>
          </article>
          <article className="bento-card recognition-card glass">
            <div className="card-topline"><span className="eyebrow">RECOGNITION / 004</span><Award size={17}/></div><div className="award-halo"><Award size={24}/></div><span className="recognition-kicker">H2R · Q4 2022</span><h3>Star Performer<br/>of the Quarter</h3><p>Recognized as H2R Star Performer of the Quarter.</p><span className="recognition-foot">SOCIÉTÉ GÉNÉRALE</span>
          </article>
          <article className="bento-card stack-card glass">
            <div className="card-topline"><span className="eyebrow">PLATFORM DNA / 005</span><Layers3 size={16}/></div><h3>Built across<br/>the full stack.</h3><div className="stack-rail"><span className="stack-dot"/><div><b>01 / INGEST</b><p>ADF · Talend · ETL / ELT</p></div></div><div className="stack-rail"><span className="stack-dot violet-dot"/><div><b>02 / TRANSFORM</b><p>Databricks · Spark · Delta</p></div></div><div className="stack-rail"><span className="stack-dot blue-dot"/><div><b>03 / ACTIVATE</b><p>SQL · Power BI · AI agents</p></div></div>
          </article>
          <article className="bento-card credentials-card glass">
            <div className="card-topline"><span className="eyebrow">CERTIFICATION / 006</span><Code2 size={16}/></div><div className="credential-number">G</div><h3>Google Cloud Certified<br/><span>Generative AI Leader</span></h3><p>Issued October 2026 · valid through October 2029.</p><a href={asset("/CertGAIL.pdf")} download className="text-link">Review certificate <ArrowRight size={15}/></a>
          </article>
		  
		  <article className="bento-card stack-card glass">
            <div className="card-topline"><span className="eyebrow">DELIVERY PRINCIPLES / 007</span><Layers3 size={16}/></div><h3>Designed for<br/>dependable delivery.</h3><div className="stack-rail"><span className="stack-dot"/><div><b>01 / OWN THE LIFECYCLE</b><p>From requirements and solution design through production deployment.</p></div></div><div className="stack-rail"><span className="stack-dot violet-dot"/><div><b>02 / BUILD FOR RECOVERY</b><p>Orchestration with dependencies, retries and automated failure recovery.</p></div></div><div className="stack-rail"><span className="stack-dot blue-dot"/><div><b>03 / MEASURE PERFORMANCE</b><p>Spark optimization tied to execution, utilization and cost outcomes.</p></div></div>
          </article>
        </div>
      </section>

      <section id="skills" className="skills page-width section-block">
        <SectionIntro number="02" eyebrow="INTERACTIVE SKILLS MAP" title="A connected toolkit" copy="Select any node to see where it fits, the work it supports, and its closest related technologies."/>
        <div className="skills-layout">
          <div className="skill-map-card glass"><div className="map-toolbar"><span><i/> KNOWLEDGE GRAPH / ENGINEERING SKILLS</span><span>12 NODES · 17 LINKS</span></div><KnowledgeMap active={activeSkill} onSelect={setActiveSkill}/><div className="map-legend"><span><i className="legend-cyan"/> DATA ENGINEERING</span><span><i className="legend-violet"/> AI & SEMANTICS</span><span><i className="legend-blue"/> DELIVERY</span></div></div>
          <m.aside className="skill-inspector glass" key={active.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28 }}>
            <div className="inspector-top"><span className="eyebrow">SKILL NODE / SELECTED</span><span className="inspector-badge"><i/> CORE FOCUS</span></div><div className="inspector-icon"><Network size={23}/></div><span className="inspector-area">{active.area}</span><h3>{active.name}</h3><p>{active.detail}</p>
            <div className="inspector-block"><span>RELATED TECHNOLOGIES</span><div className="tag-row">{active.related.map((item) => <span key={item}>{item}</span>)}</div></div><div className="inspector-block"><span>CONNECTED PROJECTS</span><p>{active.projects}</p></div><div className="inspector-footer"><span>PROFILE-VERIFIED TOOLKIT</span><ArrowUpRight size={15}/></div>
          </m.aside>
        </div>
        <div className="skill-index">{skillNodes.map((node) => <button key={node.id} onClick={() => setActiveSkill(node.id)} className={activeSkill === node.id ? "is-selected" : ""}>{node.name}</button>)}</div>
      </section>

      <section id="projects" className="projects page-width section-block">
        <SectionIntro number="03" eyebrow="SELECTED PROJECTS" title="Systems built to matter." copy="A selection across agentic workflows, enterprise data platforms and connected knowledge. Impact statements are qualitative unless a resume result is shown explicitly."/>
        <div className="project-toolbar"><div className="project-filters" role="group" aria-label="Filter projects">{["ALL", "AI", "DATA", "GRAPH"].map((item) => <button key={item} className={filter === item ? "filter-active" : ""} onClick={() => setFilter(item)}>{item === "ALL" ? "All work" : item === "GRAPH" ? "Knowledge graphs" : item}</button>)}</div><span>{String(visibleProjects.length).padStart(2, "0")} CASES / 10</span></div>
        <m.div className="project-grid">{visibleProjects.map((project, index) => <m.button type="button" key={project.title} className={`project-card glass accent-${project.accent}`} initial={reducedMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.42, delay: Math.min(index * 0.035, 0.2) }} onClick={() => setSelectedProject(project)} aria-haspopup="dialog" aria-label={`View details for ${project.title}`}>
          <div className="project-art"><Image src={asset(project.image)} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 33vw"/><span className="project-category">{project.category === "GRAPH" ? "KNOWLEDGE GRAPH" : project.category === "AI" ? "AI ENGINEERING" : "DATA ENGINEERING"}</span><span className="project-art-index">0{projects.indexOf(project) + 1}</span><div className="project-art-shade"/></div>
          <div className="project-card-copy"><div className="project-title-row"><h3>{project.title}</h3><span className="project-arrow"><ArrowUpRight size={17}/></span></div><p>{project.summary}</p><div className="project-impact"><span>IMPACT</span><b>{project.impact}</b></div><div className="tag-row project-tags">{project.stack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div><span className="details-cue">VIEW CASE <ArrowRight size={13}/></span></div>
        </m.button>)}</m.div>
      </section>

      <section id="experience" className="experience page-width section-block">
        <SectionIntro number="04" eyebrow="CAREER JOURNEY" title="Experience, in three acts." copy="An evolving practice—from software foundations to big-data platforms and intelligent systems. Select an engagement to expand its detail."/>
        <div className="journey-grid"><div className="journey-intro glass"><span className="eyebrow">THE LONG VIEW</span><div className="journey-years">09<span>+</span></div><span className="journey-years-label">YEARS OF ENGINEERING</span><div className="journey-line"><i/><i/><i/></div><p>Build the foundation.<br/>Scale the platform.<br/><span>Connect the intelligence.</span></p><div className="journey-current"><span className="status-pulse"/> CURRENTLY / UPS INDIA TECHNOLOGY CENTER</div></div>
          <div className="journey-list">{roles.map((role, index) => <m.article key={role.company} className={`journey-card glass ${openRole === index ? "journey-open" : ""}`} initial={reducedMotion ? false : { opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.08 }}>
            <button className="journey-head" onClick={() => setOpenRole(openRole === index ? -1 : index)} aria-expanded={openRole === index}><span className="journey-ordinal">0{index + 1}</span><span className="company-mark">{role.mark}</span><span className="journey-main"><small>{role.date}</small><b>{role.company}</b><i>{role.role}</i></span><span className="journey-chevron"><ChevronRight size={17}/></span></button>
            <AnimatePresence initial={false}>{openRole === index && <m.div className="journey-detail" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}><p>{role.summary}</p><ul>{role.wins.map((win) => <li key={win}><Check size={14}/><span>{win}</span></li>)}</ul><div className="tag-row">{role.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="journey-place"><MapPin size={13}/>{role.place}</div></m.div>}</AnimatePresence>
          </m.article>)}</div></div>
      </section>

      <section id="journal" className="journal page-width section-block">
        <SectionIntro number="05" eyebrow="ENGINEERING NOTES" title="Signals worth following." copy="Field notes on the systems around the work: dependable data, useful AI and connected context."/>
        <div className="journal-grid">
          {notes.map((note, index) => (
            <m.button
              type="button"
              key={note.title}
              className={`journal-card glass journal-${index + 1}`}
              onClick={() => setSelectedNote(note)}
              aria-label={`Open guide for ${note.title}`}
              aria-haspopup="dialog"
              aria-expanded={selectedNote?.title === note.title}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span className="journal-number">0{index + 1} / FIELD NOTE</span>
              <span className="journal-tag">{note.tag}</span>
              <strong>{note.title}</strong>
              <span className="journal-excerpt">{note.excerpt}</span>
              <span className="journal-read">READ NOTE <ArrowUpRight size={14}/></span>
            </m.button>
          ))}
        </div>
      </section>

      <section id="contact" className="contact page-width section-block">
        <div className="contact-card glass"><div className="contact-ambient"/><div className="contact-main"><span className="eyebrow"><i/> THE NEXT SYSTEM STARTS WITH A CONVERSATION</span><h2>Let’s build what<br/><span>comes next.</span></h2><p>For data platforms, AI engineering, or knowledge-graph opportunities, get in touch.</p><a className="button-primary contact-cta" href="mailto:vkrishorekumar@gmail.com">Start a conversation <ArrowUpRight size={17}/></a></div>
          <div className="contact-links"><a className="contact-link" href="mailto:vkrishorekumar@gmail.com"><span className="contact-icon"><Mail size={17}/></span><span><small>EMAIL</small><b>vkrishorekumar@gmail.com</b></span><ArrowUpRight size={16}/></a><a className="contact-link" href="https://www.linkedin.com/in/vkrishorekumar/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={17}/></span><span><small>LINKEDIN</small><b>Connect with Krishore</b></span><ArrowUpRight size={16}/></a><a className="contact-link" href="https://github.com/kishore-dev-ai" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={17}/></span><span><small>GITHUB</small><b>View public repositories</b></span><ArrowUpRight size={16}/></a><a className="contact-link" href={asset("/Lead_DataEngineer_KRISHOREKUMAR.pdf")} download="Krishore-Kumar-Vasudevan-Resume.pdf"><span className="contact-icon"><Download size={17}/></span><span><small>ReSUMe</small><b>Download the full profile</b></span><ArrowUpRight size={16}/></a></div>
          <div className="contact-coordinate"><MapPin size={13}/> CHENNAI, INDIA <span/> AVAILABLE FOR A GOOD PROBLEM</div>
        </div>
      </section>

      <footer className="footer page-width"><a href="#home" className="footer-brand"><span className="brand-mark">KV<span>.</span></span><span>ENGINEERED WITH INTENT.</span></a><span>© {new Date().getFullYear()} KRISHORE KUMAR VASUDEVAN</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13}/></a></footer>

      <button className={`assistant-launcher ${assistantOpen ? "launcher-open" : ""}`} onClick={() => setAssistantOpen(!assistantOpen)} aria-label={assistantOpen ? "Close portfolio assistant" : "Open portfolio assistant"} aria-expanded={assistantOpen}>{assistantOpen ? <X size={19}/> : <><span className="assistant-launch-icon"><Sparkles size={16}/></span><span>Ask the guide</span><i/></>}</button>
      <AnimatePresence>{assistantOpen && <m.aside className="assistant-panel glass" initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.97 }} transition={{ duration: 0.2 }} aria-label="Local portfolio assistant"><div className="assistant-head"><span className="assistant-avatar"><Sparkles size={16}/></span><div><b>Portfolio guide</b><small><i/> CURATED · LOCAL</small></div><button onClick={() => setAssistantOpen(false)} aria-label="Close assistant"><X size={17}/></button></div><div className="assistant-messages" aria-live="polite">{messages.map((message, index) => <div key={`${message.from}-${index}`} className={`chat-bubble ${message.from === "you" ? "chat-you" : "chat-ai"}`}>{message.text}</div>)}</div><div className="suggested-questions"><span>QUICK ASK</span><div>{["Tell me about the projects", "What technologies do you use?", "Explain the AI work", "Show certifications"].map((q) => <button key={q} onClick={() => { setDraft(q); window.setTimeout(() => { const form = document.getElementById("assistant-form") as HTMLFormElement | null; form?.requestSubmit(); }, 0); }}>{q}</button>)}</div></div><form id="assistant-form" className="assistant-form" onSubmit={submitQuestion}><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about the work…" aria-label="Ask about the portfolio"/><button type="submit" aria-label="Send question"><Send size={16}/></button></form><span className="assistant-disclaimer">A local portfolio demo with curated answers — no external AI call.</span></m.aside>}</AnimatePresence>

      <AnimatePresence>
        {selectedNote && (
          <m.div
            className="modal-backdrop note-html-backdrop"
            role="presentation"
            onClick={() => setSelectedNote(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <m.section
              ref={noteDialogRef}
              className="note-html-modal glass"
              role="dialog"
              aria-modal="true"
              aria-labelledby="note-html-title"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
            >
              <div className="note-html-toolbar">
                <div>
                  <span className="eyebrow">FIELD NOTE / HTML PREVIEW</span>
                  <h2 id="note-html-title">{selectedNote.title}</h2>
                </div>
                <button type="button" className="modal-close" data-dialog-close onClick={() => setSelectedNote(null)} aria-label="Close field note">
                  <X size={18}/>
                </button>
              </div>
              <iframe
                className="note-html-frame"
                src={selectedNote.href}
                title={selectedNote.title}
                loading="lazy"
                sandbox="allow-scripts allow-forms allow-popups"
                referrerPolicy="no-referrer"
              />
            </m.section>
          </m.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{selectedProject && <m.div className="modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><m.section ref={projectDialogRef} className="detail-modal glass" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.98 }}><button className="modal-close" data-dialog-close onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={18}/></button><div className="modal-image"><Image src={asset(selectedProject.image)} alt="" fill sizes="(max-width: 640px) 100vw, 740px"/></div><span className="eyebrow">CASE STUDY / {selectedProject.category}</span><h2 id="project-modal-title">{selectedProject.title}</h2><p>{selectedProject.summary}</p><div className="modal-impact"><span>BUSINESS IMPACT</span><b>{selectedProject.impact}</b></div><div className="inspector-block"><span>TECHNOLOGY STACK</span><div className="tag-row">{selectedProject.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></div><a href="mailto:vkrishorekumar@gmail.com?subject=Portfolio%20project%20conversation" className="text-link">Discuss a similar challenge <ArrowUpRight size={15}/></a></m.section></m.div>}</AnimatePresence>
    </main>
    </MotionConfig>
    </LazyMotion>
  );
}
