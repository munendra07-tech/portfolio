import { useState, useEffect, useRef } from "react";
import "./App.css";

/* ---------- Site settings (edit these) ---------- */
const FORMSPREE_ID = "xppdvpov"; // Formspree form ID (public, safe to commit)
const RESUME_URL = process.env.PUBLIC_URL + "/B_V_Munendra_Resume.pdf"; // file in /public
const EMAIL = "munendrabv07@gmail.com";
const LINKEDIN = "https://linkedin.com/in/munendra-b-v-0889b6228";
const X_URL = "https://x.com/MunendraRavi1";
const GITHUB = "https://github.com/munendra07-tech";

const SKILLS = [
  { cat: "AI & Agents", items: ["LLM apps", "MCP", "RAG", "Qdrant", "LLM evals", "TensorFlow", "Keras", "scikit-learn", "OpenCV"] },
  { cat: "Backend", items: ["Python", "FastAPI", "REST APIs", "PostgreSQL", "MySQL", "SQL", "Flask", "pytest"] },
  { cat: "Web & Mobile", items: ["React", "TypeScript", "JavaScript", "HTML / CSS", "Flutter", "Dart"] },
  { cat: "Tooling", items: ["Git & GitHub", "GitHub Actions", "Docker", "Linux", "AWS (EC2, S3)", "Vercel"] },
];

const FEATURED = [
  {
    title: "Dalal Street Pro",
    tag: "Full stack · Indian markets",
    link: "https://github.com/munendra07-tech/dalal-street-pro",
    live: "https://dalal-street-pro.vercel.app",
    desc: "Paper-trading portfolio tracker for Indian stocks: real NSE charges, SIPs, XIRR vs NIFTY, FIFO capital-gains tax.",
    points: [
      "Trades fill at market prices with full NSE charges (STT, stamp duty, GST...), in locked database transactions",
      "Automatic SIPs with catch-up, XIRR benchmarked against the NIFTY 50, and a FIFO STCG/LTCG tax report per financial year",
      "Secure cookie sessions with refresh rotation, CSRF and lockout; backend tests and Playwright browser tests run in CI",
    ],
    tech: ["FastAPI", "PostgreSQL", "React", "Docker", "GitHub Actions"],
  },
  {
    title: "agent-crashtest",
    tag: "Open source · AI reliability",
    link: "https://github.com/munendra07-tech/agent-crashtest",
    live: "https://pypi.org/project/agent-crashtest/",
    liveLabel: "PyPI",
    desc: "Breaks an AI agent's MCP tool call on purpose and checks the database to see whether the refund happened once, twice or not at all.",
    points: [
      "Four fault scenarios: lost response, cut before the request, cut mid-stream, and an agent killed and restarted",
      "PASS/FAIL comes from the database rows, not from what the agent says, with JSON and JUnit reports for CI",
      "Examples for Pydantic AI, LangGraph and the OpenAI Agents SDK",
    ],
    tech: ["Python", "MCP", "PostgreSQL", "GitHub Actions", "PyPI"],
  },
  {
    title: "memory-assistant",
    tag: "LLM · Retrieval and evaluation",
    link: "https://github.com/munendra07-tech/memory-assistant",
    desc: "Per-user long-term memory for AI assistants, served over a REST API and an MCP server that works with Claude Desktop.",
    points: [
      "LoCoMo evidence recall@5 of 0.561 with hybrid search (offline baseline 0.233)",
      "LongMemEval-S session recall_all@10 of 0.938; no cross-user results in 1,536 queries",
      "364 tests, with CI against a real Qdrant server and the Docker stack",
    ],
    tech: ["Python", "FastAPI", "Qdrant", "MCP", "Docker"],
  },
];

const EARLIER = [
  { title: "Federated Fraud Detection", desc: "Privacy-preserving fraud detection trained across institutions without sharing raw data. Compared FedProx with FedAvg on non-IID data.", tech: ["Flower", "FATE", "Differential Privacy"] },
  { title: "Brain Stroke Detection", desc: "CNN classifier with transfer learning on imbalanced clinical images, served as a Flask REST API.", tech: ["TensorFlow", "Keras", "OpenCV", "Flask"] },
];

const NAV = [["about", "About"], ["experience", "Experience"], ["skills", "Skills"], ["projects", "Projects"], ["contact", "Contact"]];

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={"reveal" + (shown ? " in" : "")} style={{ transitionDelay: `${delay}s` }}>{children}</div>;
}

function SectionHead({ kicker, title }) {
  return (
    <div className="sec-head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!FORMSPREE_ID) {
      const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + form.name)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (r.ok) { setStatus("sent"); setForm({ name: "", email: "", message: "" }); } else setStatus("error");
    } catch { setStatus("error"); }
  };

  if (status === "sent") return <div className="form-done">Thanks, your message is on its way. I'll reply soon.</div>;
  return (
    <form className="form" onSubmit={submit}>
      <label>Name<input required value={form.name} onChange={set("name")} placeholder="Your name" /></label>
      <label>Email<input required type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" /></label>
      <label>Message<textarea required rows={5} value={form.message} onChange={set("message")} placeholder="Tell me about the role or project" /></label>
      <button className="btn primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send message"}</button>
      {status === "error" && <p className="form-err">Something went wrong. Please email me directly at {EMAIL}.</p>}
    </form>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", s, { passive: true });
    return () => window.removeEventListener("scroll", s);
  }, []);

  return (
    <div className="app">
      <header className={"nav" + (scrolled ? " scrolled" : "")}>
        <a className="logo" href="#top">BV<span>.</span>Munendra</a>
        <nav className={"links" + (menu ? " open" : "")}>
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? "☀" : "☾"}</button>
          <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="badge"><i /> Open to full-time roles · Hyderabad, India</span>
              <h1>Hi, I'm <span className="grad">B V Munendra</span></h1>
              <p className="role">Python &amp; AI Developer</p>
              <p className="lead">
                I build reliable AI systems: testing how agents fail, giving assistants measurable long-term memory, and shipping everything with tests, CI and clear documentation.
              </p>
              <div className="cta">
                <a className="btn primary" href="#contact">Get in touch</a>
                <a className="btn" href="#projects">View projects</a>
                {RESUME_URL && <a className="btn" href={RESUME_URL} download>Resume ↓</a>}
              </div>
              <div className="socials">
                <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={X_URL} target="_blank" rel="noreferrer">X</a>
                <a href={`mailto:${EMAIL}`}>Email</a>
              </div>
            </div>
            <div className="avatar-wrap">
              <div className="avatar-glow" />
              <img src={process.env.PUBLIC_URL + "/avatar.svg"} alt="Illustrated avatar of B V Munendra" className="avatar" />
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <Reveal><SectionHead kicker="01 · About" title="Building software that keeps working when things go wrong" /></Reveal>
            <div className="about-grid">
              <Reveal>
                <p className="body">
                  I'm an AI &amp; Data Science graduate who likes the unglamorous part of AI: reliability. My recent projects test what happens when an agent's tool call fails halfway, and measure whether a chat assistant really remembers what users told it.
                </p>
                <p className="body">
                  I learn by shipping. Each project here is a working repository with tests and documentation, not a notebook. I'm looking for an AI, ML or backend engineering role where I can keep building and learning quickly.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="card edu">
                  <span className="kicker">Education</span>
                  <h3>B.Tech, Artificial Intelligence &amp; Data Science</h3>
                  <p>Woxsen University, Hyderabad</p>
                  <p className="muted">2021 – 2025</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <Reveal><SectionHead kicker="02 · Experience" title="Where I'm working now" /></Reveal>
            <Reveal>
              <div className="card">
                <span className="kicker">Dec 2026 – Present</span>
                <h3>Engineering Intern · Early-stage startup (pre-launch)</h3>
                <ul>
                  <li>Build agentic AI features for the company's unreleased product (Python, FastAPI).</li>
                  <li>Contribute full-stack code across the product with React, TypeScript, FastAPI and Flutter.</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section alt">
          <div className="container">
            <Reveal><SectionHead kicker="03 · Skills" title="Tools I work with" /></Reveal>
            <div className="skills-grid">
              {SKILLS.map((s, i) => (
                <Reveal key={s.cat} delay={i * 0.07}>
                  <div className="card">
                    <h3>{s.cat}</h3>
                    <div className="chips">{s.items.map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <Reveal><SectionHead kicker="04 · Projects" title="Things I've built" /></Reveal>
            <div className="featured">
              {FEATURED.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <article className="card project">
                    <span className="kicker">{p.tag}</span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                    <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                    <div className="proj-links">
                      <a href={p.link} target="_blank" rel="noreferrer">GitHub ↗</a>
                      {p.live && <a href={p.live} target="_blank" rel="noreferrer">{p.liveLabel || "Live demo"} ↗</a>}
                      {p.live2 && <a href={p.live2} target="_blank" rel="noreferrer">{p.live2Label} ↗</a>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <h3 className="sub-h">More work</h3>
            <div className="earlier">
              {EARLIER.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="card">
                    <h3>{p.title}</h3>
                    <p className="muted-p">{p.desc}</p>
                    <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                    {p.link && <div className="proj-links"><a href={p.link} target="_blank" rel="noreferrer">GitHub ↗</a></div>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section alt">
          <div className="container">
            <Reveal><SectionHead kicker="05 · Contact" title="Let's talk" /></Reveal>
            <div className="contact-grid">
              <Reveal>
                <p className="body">I'm a fresher looking for an entry-level role in AI/ML, backend or data work. Send a message or reach me directly.</p>
                <ul className="contact-list">
                  <li><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                  <li><span>LinkedIn</span><a href={LINKEDIN} target="_blank" rel="noreferrer">munendra-b-v</a></li>
                  <li><span>X</span><a href={X_URL} target="_blank" rel="noreferrer">@MunendraRavi1</a></li>
                  <li><span>GitHub</span><a href={GITHUB} target="_blank" rel="noreferrer">munendra07-tech</a></li>
                </ul>
              </Reveal>
              <Reveal delay={0.1}><div className="card"><ContactForm /></div></Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <span>© 2026 B V Munendra</span>
          <span>Built with React · Hosted on Vercel</span>
        </div>
      </footer>
    </div>
  );
}
