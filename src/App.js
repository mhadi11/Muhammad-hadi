import { useState, useEffect } from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams,
} from "react-router-dom";

/* ─────────────────────────────────────────────
   DESIGN TOKENS & GLOBAL STYLES
───────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0d0f14;
      --surface: #141720;
      --surface2: #1c2030;
      --border: #252a3a;
      --accent: #e8ff47;
      --accent2: #47b8ff;
      --accent3: #ff6b6b;
      --text: #e8eaf0;
      --muted: #6b7394;
      --sidebar-w: 260px;
      --radius: 12px;
      --font-head: 'Syne', sans-serif;
      --font-mono: 'DM Mono', monospace;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-head);
      min-height: 100vh;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

    .app-shell {
      display: flex;
      min-height: 100vh;
    }

    /* ── SIDEBAR ── */
    .sidebar {
      width: var(--sidebar-w);
      background: var(--surface);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0;
      height: 100vh;
      z-index: 100;
      overflow-y: auto;
    }

    .sidebar-brand {
      padding: 28px 20px 20px;
      border-bottom: 1px solid var(--border);
    }

    .sidebar-brand .logo-mark {
      font-family: var(--font-head);
      font-weight: 800;
      font-size: 20px;
      color: var(--accent);
      letter-spacing: -0.5px;
    }

    .sidebar-brand .logo-sub {
      font-size: 11px;
      color: var(--muted);
      font-family: var(--font-mono);
      margin-top: 4px;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .sidebar-nav {
      padding: 16px 12px;
      flex: 1;
    }

    .sidebar-nav .nav-label {
      font-size: 10px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--muted);
      font-family: var(--font-mono);
      padding: 8px 8px 6px;
    }

    .sidebar-nav a {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 8px;
      text-decoration: none;
      color: var(--muted);
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 2px;
      transition: all 0.2s;
      line-height: 1.3;
    }

    .sidebar-nav a:hover {
      background: var(--surface2);
      color: var(--text);
    }

    .sidebar-nav a.active {
      background: rgba(232,255,71,0.1);
      color: var(--accent);
      border-left: 2px solid var(--accent);
    }

    .nav-icon {
      font-size: 16px;
      width: 20px;
      text-align: center;
      flex-shrink: 0;
    }

    .nav-num {
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--muted);
      margin-left: auto;
    }

    /* ── MAIN ── */
    .main {
      margin-left: var(--sidebar-w);
      flex: 1;
      padding: 40px;
      min-height: 100vh;
    }

    /* ── PAGE HEADER ── */
    .page-header {
      margin-bottom: 32px;
    }

    .page-tag {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 8px;
    }

    .page-title {
      font-size: 32px;
      font-weight: 800;
      color: var(--text);
      line-height: 1.1;
    }

    .page-desc {
      color: var(--muted);
      font-size: 14px;
      margin-top: 8px;
      font-family: var(--font-mono);
    }

    /* ── CARD ── */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
      margin-bottom: 20px;
    }

    .card-title {
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--muted);
      margin-bottom: 16px;
      font-family: var(--font-mono);
    }

    /* ── INPUTS ── */
    .input-group {
      margin-bottom: 16px;
    }

    .input-group label {
      display: block;
      font-size: 12px;
      font-family: var(--font-mono);
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 6px;
    }

    .input-group input,
    .input-group textarea,
    .input-group select {
      width: 100%;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 14px;
      color: var(--text);
      font-family: var(--font-mono);
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }

    .input-group input:focus,
    .input-group textarea:focus {
      border-color: var(--accent);
    }

    .input-group textarea {
      resize: vertical;
      min-height: 120px;
    }

    /* ── BUTTON ── */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 8px;
      font-family: var(--font-head);
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      border: none;
      transition: all 0.2s;
      text-decoration: none;
    }

    .btn-primary {
      background: var(--accent);
      color: #0d0f14;
    }

    .btn-primary:hover {
      background: #d4e83f;
      transform: translateY(-1px);
    }

    .btn-ghost {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
    }

    .btn-ghost:hover {
      border-color: var(--accent2);
      color: var(--accent2);
    }

    .btn-danger {
      background: rgba(255,107,107,0.1);
      border: 1px solid rgba(255,107,107,0.3);
      color: var(--accent3);
    }

    .btn-danger:hover {
      background: rgba(255,107,107,0.2);
    }

    .btn-sm {
      padding: 6px 12px;
      font-size: 12px;
    }

    /* ── RESULT GRID ── */
    .result-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 12px;
      margin-top: 20px;
    }

    .result-item {
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
    }

    .result-item .r-label {
      font-size: 11px;
      font-family: var(--font-mono);
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .result-item .r-value {
      font-size: 22px;
      font-weight: 800;
      color: var(--accent);
      margin-top: 4px;
    }

    .result-item.highlight {
      border-color: var(--accent);
      background: rgba(232,255,71,0.06);
    }

    .result-item.highlight .r-value {
      color: var(--accent);
      font-size: 26px;
    }

    /* ── TODO ── */
    .todo-list { list-style: none; }

    .todo-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 8px;
      margin-bottom: 8px;
      transition: border-color 0.2s;
    }

    .todo-item:hover { border-color: var(--accent2); }

    .todo-item.done .todo-text {
      text-decoration: line-through;
      color: var(--muted);
    }

    .todo-check {
      width: 18px; height: 18px;
      border-radius: 50%;
      border: 2px solid var(--border);
      cursor: pointer;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    .todo-check.checked {
      background: var(--accent);
      border-color: var(--accent);
    }

    .todo-text { flex: 1; font-size: 14px; }

    .todo-actions { display: flex; gap: 6px; }

    .add-todo {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .add-todo input {
      flex: 1;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 14px;
      color: var(--text);
      font-family: var(--font-mono);
      font-size: 14px;
      outline: none;
    }

    .add-todo input:focus { border-color: var(--accent); }

    /* ── STATS GRID ── */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }

    .stat-box {
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 20px 16px;
      text-align: center;
    }

    .stat-box .s-val {
      font-size: 32px;
      font-weight: 800;
      color: var(--accent2);
    }

    .stat-box .s-label {
      font-size: 11px;
      font-family: var(--font-mono);
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: 4px;
    }

    /* ── TOPICS ── */
    .topics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 16px;
    }

    .topic-card {
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 20px;
      cursor: pointer;
      transition: all 0.25s;
      text-decoration: none;
      color: var(--text);
      display: block;
    }

    .topic-card:hover {
      border-color: var(--accent);
      transform: translateY(-3px);
      background: rgba(232,255,71,0.04);
    }

    .topic-num {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--accent);
      margin-bottom: 8px;
    }

    .topic-name {
      font-size: 16px;
      font-weight: 700;
      margin-bottom: 6px;
    }

    .topic-preview {
      font-size: 12px;
      color: var(--muted);
      font-family: var(--font-mono);
      line-height: 1.5;
    }

    /* ── QUIZ ── */
    .quiz-options {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin: 16px 0;
    }

    .quiz-opt {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 18px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 14px;
      font-weight: 600;
    }

    .quiz-opt:hover { border-color: var(--accent2); }
    .quiz-opt.correct { border-color: var(--accent); background: rgba(232,255,71,0.1); color: var(--accent); }
    .quiz-opt.wrong { border-color: var(--accent3); background: rgba(255,107,107,0.1); color: var(--accent3); }
    .quiz-opt.disabled { pointer-events: none; }

    .quiz-opt .opt-letter {
      width: 26px; height: 26px;
      border-radius: 50%;
      background: var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-family: var(--font-mono);
      flex-shrink: 0;
    }

    .quiz-progress {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
    }

    .quiz-bar {
      flex: 1;
      height: 4px;
      background: var(--surface2);
      border-radius: 2px;
      overflow: hidden;
    }

    .quiz-bar-fill {
      height: 100%;
      background: var(--accent);
      transition: width 0.4s ease;
    }

    .quiz-score-screen {
      text-align: center;
      padding: 40px 20px;
    }

    .quiz-score-num {
      font-size: 72px;
      font-weight: 800;
      color: var(--accent);
      line-height: 1;
    }

    /* ── BACK BTN ── */
    .back-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-family: var(--font-mono);
      color: var(--muted);
      cursor: pointer;
      margin-bottom: 24px;
      border: none;
      background: none;
      transition: color 0.2s;
    }

    .back-btn:hover { color: var(--accent); }

    /* ── DIVIDER ── */
    .divider {
      border: none;
      border-top: 1px solid var(--border);
      margin: 20px 0;
    }

    /* ── PRIVACY ── */
    .policy-section { margin-bottom: 28px; }
    .policy-section h3 {
      font-size: 15px;
      font-weight: 700;
      color: var(--accent2);
      margin-bottom: 10px;
    }
    .policy-section p {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.8;
      font-family: var(--font-mono);
    }

    .badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-family: var(--font-mono);
      font-weight: 500;
    }

    .badge-green { background: rgba(232,255,71,0.15); color: var(--accent); }
    .badge-blue { background: rgba(71,184,255,0.15); color: var(--accent2); }

    @media (max-width: 768px) {
      .sidebar { transform: translateX(-100%); }
      .main { margin-left: 0; padding: 20px; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   SIDEBAR
───────────────────────────────────────────── */
const navItems = [
  { to: "/salary", icon: "💰", label: "Salary Calculator", tag: "useState" },
  { to: "/todo", icon: "✅", label: "To-Do List", tag: "CRUD" },
  { to: "/word-summary", icon: "📝", label: "Word Summary", tag: "Analysis" },
  { to: "/privacy", icon: "🔒", label: "Privacy Policy", tag: "Props" },
  { to: "/topics", icon: "⚛️", label: "React Topics", tag: "Routing" },
  { to: "/quiz", icon: "🎯", label: "Quiz App", tag: "State" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo-mark">ReactLab</div>
        <div className="logo-sub">Component Showcase</div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-label">Modules</div>
        {navItems.map((item, i) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "active" : ""}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            <span className="nav-num">0{i + 1}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

/* ─────────────────────────────────────────────
   PAGE 1: SALARY CALCULATOR
───────────────────────────────────────────── */
function SalaryPage() {
  const [days, setDays] = useState("");
  const [perDay, setPerDay] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const d = parseFloat(days);
    const p = parseFloat(perDay);
    if (!d || !p || d <= 0 || p <= 0) return;
    const basic = d * p;
    const fuel = basic * 0.05;
    const medical = basic * 0.08;
    const house = basic * 0.07;
    const net = basic + fuel + medical + house;
    setResult({ basic, fuel, medical, house, net });
  };

  const fmt = (n) => "PKR " + n.toLocaleString("en-PK", { minimumFractionDigits: 2 });

  return (
    <div>
      <div className="page-header">
        <div className="page-tag">Module 01 · useState</div>
        <div className="page-title">Salary Calculator</div>
        <div className="page-desc">Calculate net salary with allowances</div>
      </div>

      <div className="card">
        <div className="card-title">Employee Input</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div className="input-group">
            <label>Working Days</label>
            <input type="number" placeholder="e.g. 26" value={days} onChange={e => setDays(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Per Day Salary (PKR)</label>
            <input type="number" placeholder="e.g. 2000" value={perDay} onChange={e => setPerDay(e.target.value)} />
          </div>
        </div>
        <button className="btn btn-primary" onClick={calculate}>Calculate Salary →</button>
      </div>

      {result && (
        <div className="card">
          <div className="card-title">Salary Breakdown</div>
          <div className="result-grid">
            <div className="result-item">
              <div className="r-label">Basic Salary</div>
              <div className="r-value" style={{ fontSize: 18 }}>{fmt(result.basic)}</div>
            </div>
            <div className="result-item">
              <div className="r-label">Fuel (5%)</div>
              <div className="r-value" style={{ fontSize: 18, color: "var(--accent2)" }}>{fmt(result.fuel)}</div>
            </div>
            <div className="result-item">
              <div className="r-label">Medical (8%)</div>
              <div className="r-value" style={{ fontSize: 18, color: "var(--accent2)" }}>{fmt(result.medical)}</div>
            </div>
            <div className="result-item">
              <div className="r-label">House (7%)</div>
              <div className="r-value" style={{ fontSize: 18, color: "var(--accent2)" }}>{fmt(result.house)}</div>
            </div>
            <div className="result-item highlight" style={{ gridColumn: "span 2" }}>
              <div className="r-label">Net Salary</div>
              <div className="r-value">{fmt(result.net)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 2: TO-DO LIST
───────────────────────────────────────────── */
function TodoPage() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React Hooks", done: true },
    { id: 2, text: "Build a sidebar project", done: false },
    { id: 3, text: "Master React Router", done: false },
  ]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const add = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false }]);
    setInput("");
  };

  const toggle = (id) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTodos(todos.filter(t => t.id !== id));

  const startEdit = (t) => { setEditId(t.id); setEditText(t.text); };
  const saveEdit = () => {
    setTodos(todos.map(t => t.id === editId ? { ...t, text: editText } : t));
    setEditId(null);
  };

  const done = todos.filter(t => t.done).length;

  return (
    <div>
      <div className="page-header">
        <div className="page-tag">Module 02 · CRUD</div>
        <div className="page-title">To-Do List</div>
        <div className="page-desc">{done}/{todos.length} tasks completed</div>
      </div>

      <div className="card">
        <div className="add-todo">
          <input
            placeholder="Add a new task..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && add()}
          />
          <button className="btn btn-primary" onClick={add}>+ Add</button>
        </div>

        <ul className="todo-list">
          {todos.map(t => (
            <li key={t.id} className={`todo-item ${t.done ? "done" : ""}`}>
              <div
                className={`todo-check ${t.done ? "checked" : ""}`}
                onClick={() => toggle(t.id)}
              >
                {t.done && <span style={{ fontSize: 10, color: "#0d0f14" }}>✓</span>}
              </div>
              {editId === t.id ? (
                <input
                  style={{ flex: 1, background: "var(--surface)", border: "1px solid var(--accent)", borderRadius: 6, padding: "4px 8px", color: "var(--text)", fontFamily: "var(--font-mono)", fontSize: 14, outline: "none" }}
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && saveEdit()}
                />
              ) : (
                <span className="todo-text">{t.text}</span>
              )}
              <div className="todo-actions">
                {editId === t.id
                  ? <button className="btn btn-ghost btn-sm" onClick={saveEdit}>Save</button>
                  : <button className="btn btn-ghost btn-sm" onClick={() => startEdit(t)}>✏️</button>
                }
                <button className="btn btn-danger btn-sm" onClick={() => remove(t.id)}>🗑️</button>
              </div>
            </li>
          ))}
          {todos.length === 0 && (
            <div style={{ textAlign: "center", color: "var(--muted)", padding: "40px", fontFamily: "var(--font-mono)", fontSize: 13 }}>
              No tasks yet. Add one above!
            </div>
          )}
        </ul>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 3: WORD SUMMARY
───────────────────────────────────────────── */
function WordSummaryPage() {
  const [text, setText] = useState("");

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const upper = (text.match(/[A-Z]/g) || []).length;
  const lower = (text.match(/[a-z]/g) || []).length;
  const sentences = text.trim() === "" ? 0 : (text.match(/[.!?]+/g) || []).length;

  return (
    <div>
      <div className="page-header">
        <div className="page-tag">Module 03 · Analysis</div>
        <div className="page-title">Word Summary</div>
        <div className="page-desc">Analyze your text in real-time</div>
      </div>

      <div className="card">
        <div className="input-group">
          <label>Your Text</label>
          <textarea
            placeholder="Start typing or paste text here..."
            value={text}
            onChange={e => setText(e.target.value)}
            style={{ minHeight: 160 }}
          />
        </div>
        {text && (
          <button className="btn btn-ghost btn-sm" onClick={() => setText("")}>Clear</button>
        )}
      </div>

      <div className="card">
        <div className="card-title">Analysis Results</div>
        <div className="stats-grid">
          {[
            { label: "Words", val: words, color: "var(--accent)" },
            { label: "Characters", val: chars, color: "var(--accent2)" },
            { label: "Uppercase", val: upper, color: "#ff9f47" },
            { label: "Lowercase", val: lower, color: "#47ff9f" },
            { label: "Sentences", val: sentences, color: "#c47bff" },
            { label: "Avg Word Length", val: words > 0 ? ((chars - (text.match(/\s/g) || []).length) / words).toFixed(1) : 0, color: "var(--accent3)" },
          ].map(s => (
            <div key={s.label} className="stat-box">
              <div className="s-val" style={{ color: s.color }}>{s.val}</div>
              <div className="s-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 4: PRIVACY POLICY (Props)
───────────────────────────────────────────── */
function PolicySection({ title, content }) {
  return (
    <div className="policy-section">
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
}

function PrivacyBadge({ label, type }) {
  return <span className={`badge badge-${type}`}>{label}</span>;
}

const privacyData = {
  company: "ReactLab Inc.",
  lastUpdated: "April 22, 2026",
  badges: [
    { label: "GDPR Compliant", type: "green" },
    { label: "ISO 27001", type: "blue" },
  ],
  sections: [
    {
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support. This may include your name, email address, and usage data generated through your interaction with our platform.",
    },
    {
      title: "2. How We Use Your Information",
      content: "We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and respond to your comments and questions.",
    },
    {
      title: "3. Information Sharing",
      content: "We do not share, sell, or rent your personal information to third parties for their marketing purposes. We may share your information with service providers who assist in our operations, subject to confidentiality agreements.",
    },
    {
      title: "4. Data Security",
      content: "We implement appropriate technical and organizational measures to protect the security of your personal information. However, no method of transmission over the Internet is 100% secure.",
    },
    {
      title: "5. Your Rights",
      content: "You have the right to access, correct, or delete your personal data at any time. You may also object to processing, request restriction, and request data portability where applicable under relevant data protection laws.",
    },
    {
      title: "6. Contact Us",
      content: "If you have any questions about this Privacy Policy, please contact our Data Protection Officer at privacy@reactlab.io or write to us at ReactLab Inc., Karachi, Pakistan.",
    },
  ],
};

function PrivacyPolicyComponent({ data }) {
  return (
    <div>
      <div className="page-header">
        <div className="page-tag">Module 04 · Props</div>
        <div className="page-title">Privacy Policy</div>
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          {data.badges.map(b => <PrivacyBadge key={b.label} {...b} />)}
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted)", marginLeft: 8, alignSelf: "center" }}>
            Last updated: {data.lastUpdated}
          </span>
        </div>
      </div>
      <div className="card">
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted)", lineHeight: 1.8, marginBottom: 24 }}>
          This Privacy Policy describes how <strong style={{ color: "var(--text)" }}>{data.company}</strong> collects, uses, and shares information about you when you use our services.
        </p>
        <hr className="divider" />
        {data.sections.map(s => <PolicySection key={s.title} title={s.title} content={s.content} />)}
      </div>
    </div>
  );
}

function PrivacyPage() {
  return <PrivacyPolicyComponent data={privacyData} />;
}

/* ─────────────────────────────────────────────
   PAGE 5: REACT TOPICS (Array + Routing)
───────────────────────────────────────────── */
const reactTopics = [
  {
    id: "jsx",
    name: "JSX",
    preview: "HTML-like syntax in JS",
    description: "JSX stands for JavaScript XML. It allows you to write HTML elements inside JavaScript and place them in the DOM without using createElement() or appendChild(). JSX converts HTML tags into React elements, making it easier to write and add HTML in React.",
    color: "var(--accent)",
  },
  {
    id: "state",
    name: "State & useState",
    preview: "Component memory",
    description: "State is a JavaScript object that stores a component's dynamic data and determines how it renders. useState is a Hook that allows functional components to have state. When state changes, React re-renders the component to reflect the new state in the UI.",
    color: "var(--accent2)",
  },
  {
    id: "props",
    name: "Props",
    preview: "Passing data down",
    description: "Props (short for properties) are read-only inputs passed from parent to child components. They allow data to flow down the component tree and make components reusable. Props are immutable — a component cannot change its own props.",
    color: "#ff9f47",
  },
  {
    id: "hooks",
    name: "React Hooks",
    preview: "useEffect, useRef & more",
    description: "Hooks are functions that let functional components use state and lifecycle features. useEffect handles side effects like data fetching. useRef stores mutable values. useContext accesses context. useMemo and useCallback optimize performance.",
    color: "#47ff9f",
  },
  {
    id: "router",
    name: "React Router",
    preview: "Client-side navigation",
    description: "React Router is a standard library for routing in React. It enables navigation among views of various components, allows changing the browser URL, and keeps the UI in sync with the URL using BrowserRouter, Routes, Route, Link, and NavLink.",
    color: "#c47bff",
  },
  {
    id: "context",
    name: "Context API",
    preview: "Global state without Redux",
    description: "Context provides a way to pass data through the component tree without having to pass props manually at every level. It's ideal for global data like themes, language preferences, or the current authenticated user.",
    color: "var(--accent3)",
  },
];

function TopicsPage() {
  const navigate = useNavigate();
  return (
    <div>
      <div className="page-header">
        <div className="page-tag">Module 05 · Array Rendering + Routing</div>
        <div className="page-title">React Topics</div>
        <div className="page-desc">Click a topic to learn more</div>
      </div>
      <div className="topics-grid">
        {reactTopics.map((t, i) => (
          <div
            key={t.id}
            className="topic-card"
            onClick={() => navigate(`/topics/${t.id}`)}
            style={{ cursor: "pointer" }}
          >
            <div className="topic-num" style={{ color: t.color }}>Topic {String(i + 1).padStart(2, "0")}</div>
            <div className="topic-name">{t.name}</div>
            <div className="topic-preview">{t.preview}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopicDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const topic = reactTopics.find(t => t.id === id);

  if (!topic) return <div style={{ color: "var(--muted)", padding: 40 }}>Topic not found.</div>;

  return (
    <div>
      <button className="back-btn" onClick={() => navigate("/topics")}>← Back to Topics</button>
      <div className="page-header">
        <div className="page-tag" style={{ color: topic.color }}>React Core Concepts</div>
        <div className="page-title">{topic.name}</div>
      </div>
      <div className="card">
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: "var(--muted)", lineHeight: 2 }}>
          {topic.description}
        </p>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        {reactTopics.map(t => (
          <div
            key={t.id}
            onClick={() => navigate(`/topics/${t.id}`)}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              fontSize: 12,
              fontFamily: "var(--font-mono)",
              cursor: "pointer",
              border: `1px solid ${t.id === id ? topic.color : "var(--border)"}`,
              color: t.id === id ? topic.color : "var(--muted)",
              background: t.id === id ? `rgba(232,255,71,0.06)` : "transparent",
              transition: "all 0.2s",
            }}
          >
            {t.name}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 6: QUIZ APP
───────────────────────────────────────────── */
const quizQuestions = [
  {
    q: "What hook is used to manage state in functional components?",
    opts: ["useEffect", "useState", "useContext", "useRef"],
    ans: 1,
  },
  {
    q: "Which component in React Router v6 wraps the entire app for routing?",
    opts: ["Route", "Switch", "BrowserRouter", "Link"],
    ans: 2,
  },
  {
    q: "What does JSX stand for?",
    opts: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extra"],
    ans: 0,
  },
  {
    q: "Which hook runs a function after every render?",
    opts: ["useState", "useMemo", "useEffect", "useCallback"],
    ans: 2,
  },
  {
    q: "Props in React are:",
    opts: ["Mutable", "Read-only", "State-based", "Asynchronous"],
    ans: 1,
  },
  {
    q: "What is the correct way to render a list in React?",
    opts: [".forEach()", ".filter()", ".map()", ".reduce()"],
    ans: 2,
  },
];

function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = quizQuestions[current];

  const choose = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.ans) setScore(s => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 >= quizQuestions.length) setFinished(true);
    else setCurrent(c => c + 1);
  };

  const restart = () => {
    setCurrent(0); setSelected(null); setScore(0); setFinished(false);
  };

  const pct = Math.round((score / quizQuestions.length) * 100);

  if (finished) {
    return (
      <div>
        <div className="page-header">
          <div className="page-tag">Module 06 · State Management</div>
          <div className="page-title">Quiz Complete!</div>
        </div>
        <div className="card quiz-score-screen">
          <div className="quiz-score-num">{pct}%</div>
          <p style={{ fontFamily: "var(--font-mono)", color: "var(--muted)", marginTop: 12, fontSize: 14 }}>
            {score} out of {quizQuestions.length} correct
          </p>
          <p style={{ marginTop: 8, fontSize: 16, fontWeight: 700, color: pct >= 80 ? "var(--accent)" : pct >= 50 ? "var(--accent2)" : "var(--accent3)" }}>
            {pct >= 80 ? "🎉 Excellent!" : pct >= 50 ? "👍 Good Job!" : "📚 Keep Practicing!"}
          </p>
          <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={restart}>Retake Quiz</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-tag">Module 06 · State Management</div>
        <div className="page-title">React Quiz</div>
        <div className="page-desc">Test your React knowledge</div>
      </div>

      <div className="card">
        <div className="quiz-progress">
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted)", whiteSpace: "nowrap" }}>
            {current + 1} / {quizQuestions.length}
          </span>
          <div className="quiz-bar">
            <div className="quiz-bar-fill" style={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }} />
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent)" }}>
            Score: {score}
          </span>
        </div>

        <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.4, marginBottom: 8 }}>{q.q}</div>

        <div className="quiz-options">
          {q.opts.map((opt, i) => {
            let cls = "quiz-opt";
            if (selected !== null) {
              cls += " disabled";
              if (i === q.ans) cls += " correct";
              else if (i === selected) cls += " wrong";
            }
            return (
              <div key={i} className={cls} onClick={() => choose(i)}>
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                {opt}
              </div>
            );
          })}
        </div>

        {selected !== null && (
          <div style={{ marginTop: 8 }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: selected === q.ans ? "var(--accent)" : "var(--accent3)", marginBottom: 12 }}>
              {selected === q.ans ? "✓ Correct!" : `✗ The answer is: ${q.opts[q.ans]}`}
            </p>
            <button className="btn btn-primary" onClick={next}>
              {current + 1 === quizQuestions.length ? "See Results →" : "Next Question →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   HOME / WELCOME
───────────────────────────────────────────── */
function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <div className="page-header">
        <div className="page-tag">Welcome to ReactLab</div>
        <div className="page-title">Component<br />Showcase</div>
        <div className="page-desc">6 interactive React modules — pick one from the sidebar</div>
      </div>
      <div className="topics-grid">
        {navItems.map((item, i) => (
          <div
            key={item.to}
            className="topic-card"
            onClick={() => navigate(item.to)}
            style={{ cursor: "pointer" }}
          >
            <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
            <div className="topic-name">{item.label}</div>
            <div className="topic-preview" style={{ color: "var(--accent)", marginTop: 6 }}>{item.tag}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────── */
export default function App() {
  return (
    <Router>
      <GlobalStyle />
      <div className="app-shell">
        <Sidebar />
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/salary" element={<SalaryPage />} />
            <Route path="/todo" element={<TodoPage />} />
            <Route path="/word-summary" element={<WordSummaryPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/topics" element={<TopicsPage />} />
            <Route path="/topics/:id" element={<TopicDetailPage />} />
            <Route path="/quiz" element={<QuizPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}