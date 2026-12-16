import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, BrainCircuit, ChartNoAxesCombined,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Flame,
  LayoutDashboard, LogOut, Menu, MessageSquareText, Play, Plus,
  Search, Settings, ShieldCheck, Sparkles, Target, Trophy, X,
  Zap, Bell, BookOpen, CalendarDays, TrendingUp, Mic, Star,
  LockKeyhole, FileText, Code2
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import { api } from "./api";
import "./App.css";

const weeklyData = [
  { day: "Mon", score: 42 },
  { day: "Tue", score: 58 },
  { day: "Wed", score: 52 },
  { day: "Thu", score: 68 },
  { day: "Fri", score: 61 },
  { day: "Sat", score: 82 },
  { day: "Sun", score: 89 }
];

const skillData = [
  { skill: "Technical", score: 85 },
  { skill: "Communication", score: 72 },
  { skill: "Problem solving", score: 91 },
  { skill: "HR", score: 68 }
];

const initialHistory = [
  { role: "Frontend Developer", type: "Technical", date: "Today", score: 86, status: "Completed" },
  { role: "Software Engineer", type: "HR Round", date: "Yesterday", score: 78, status: "Completed" },
  { role: "Data Analyst", type: "Technical", date: "12 Dec", score: 92, status: "Completed" }
];

const features = [
  { icon: BrainCircuit, title: "AI Mock Interviews", desc: "Practice realistic interviews with intelligent AI feedback and personalized questions." },
  { icon: ChartNoAxesCombined, title: "Performance Analytics", desc: "Understand your strengths, track your progress and identify skills to improve." },
  { icon: FileText, title: "Smart Resume Builder", desc: "Build professional resumes and get actionable ATS improvement suggestions." },
  { icon: Code2, title: "Technical Preparation", desc: "Prepare for coding, computer science fundamentals and role-specific questions." },
  { icon: MessageSquareText, title: "HR Preparation", desc: "Practice behavioral questions and communicate your experiences with confidence." },
  { icon: Target, title: "Personalized Learning", desc: "Follow a focused preparation plan based on your goals and performance." }
];

function Brand({ light = false }) {
  return (
    <div className={`brand ${light ? "brand-light" : ""}`}>
      <div className="brand-icon"><BrainCircuit size={23} /></div>
      <span>VivaForge<span className="brand-ai"> AI</span></span>
    </div>
  );
}

function LandingPage({ onStart, onLogin }) {
  return (
    <div className="landing">
      <nav className="navbar">
        <Brand />
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>
        <div className="nav-actions">
          <button className="nav-login" onClick={onLogin}>Log in</button>
          <button className="btn-primary nav-cta" onClick={onStart}>
            Get started <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-content">
            <motion.div className="announcement" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <Sparkles size={14} /> Your career journey, upgraded <ArrowRight size={14} />
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              Don't just prepare.<br />
              <span>Become interview-ready.</span>
            </motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              Your all-in-one AI career companion. Practice interviews,
              sharpen your skills and build the confidence to land your
              next opportunity.
            </motion.p>
            <div className="hero-buttons">
              <button className="btn-primary btn-large" onClick={onStart}>
                Start preparing <ArrowRight size={18} />
              </button>
              <button className="btn-outline btn-large" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
                <Play size={16} /> Explore features
              </button>
            </div>
            <div className="hero-trust">
              <div className="trust-avatars"><span>A</span><span>J</span><span>S</span><span>+</span></div>
              <div><div className="trust-stars">★★★★★</div><p>Built for ambitious career starters</p></div>
            </div>
          </div>

          <motion.div className="hero-visual" initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="visual-top">
              <div><span className="eyebrow">YOUR OVERVIEW</span><h3>Performance snapshot</h3></div>
              <div className="live-indicator"><span /> LIVE PREVIEW</div>
            </div>
            <div className="visual-score">
              <div>
                <span className="muted-label">Overall readiness</span>
                <h2>86<span>/100</span></h2>
                <div className="positive-change"><TrendingUp size={14} /> +12% this week</div>
              </div>
              <div className="score-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" className="ring-bg" />
                  <circle cx="50" cy="50" r="42" className="ring-progress" />
                </svg>
                <div className="ring-center"><Zap size={23} /></div>
              </div>
            </div>
            <div className="visual-chart">
              <div className="chart-heading"><span>Weekly progress</span><span className="chart-tag">+24.5%</span></div>
              <ResponsiveContainer width="100%" height={145}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9675ff" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#9675ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#85849b", fontSize: 10 }} />
                  <Tooltip contentStyle={{ background: "#171629", border: "1px solid #34304d", borderRadius: 10, color: "#fff" }} />
                  <Area type="monotone" dataKey="score" stroke="#a78bfa" strokeWidth={3} fill="url(#heroGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="visual-bottom">
              <div className="mini-stat"><div className="mini-icon purple"><BrainCircuit size={16} /></div><div><strong>12</strong><small>Interviews</small></div></div>
              <div className="mini-stat"><div className="mini-icon green"><Trophy size={16} /></div><div><strong>86%</strong><small>Avg. score</small></div></div>
              <div className="mini-stat"><div className="mini-icon orange"><Flame size={16} /></div><div><strong>7 days</strong><small>Streak</small></div></div>
            </div>
          </motion.div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-kicker"><Sparkles size={14} /> EVERYTHING YOU NEED</span>
            <h2>One platform. <span>Every advantage.</span></h2>
            <p>Everything you need to move from preparation to confidence.</p>
          </div>
          <div className="features-grid">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div className="feature-card" key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                  <div className="feature-icon"><Icon size={23} /></div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                  <div className="feature-arrow"><ArrowUpRight size={17} /></div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="cta-section" id="how-it-works">
          <div className="cta-glow" />
          <span className="section-kicker"><Zap size={14} /> YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Ready to make your<br /><span>next move count?</span></h2>
          <p>Take control of your preparation. Build skills. Build confidence.</p>
          <button className="btn-primary btn-large" onClick={onStart}>Enter your workspace <ArrowRight size={18} /></button>
        </section>
      </main>

      <footer className="footer" id="about">
        <Brand />
        <p>Built to help you become your best professional self.</p>
        <span>© 2026 VivaForge AI. All rights reserved.</span>
      </footer>
    </div>
  );
}

function Sidebar({ active, setActive, onHome, onLogout, mobileOpen, setMobileOpen, user }) {
  const navItems = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "AI Interviews", icon: BrainCircuit },
    { label: "My Progress", icon: ChartNoAxesCombined },
    { label: "Resume Builder", icon: FileText },
    { label: "Question Bank", icon: BookOpen },
    { label: "Study Planner", icon: CalendarDays }
  ];

  return (
    <>
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand-row">
          <div onClick={onHome} className="brand-click"><Brand /></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={19} /></button>
        </div>
        <div className="sidebar-profile">
          <div className="profile-avatar">{user?.name?.charAt(0)?.toUpperCase() || "U"}</div>
          <div><strong>{user?.name || "Welcome!"}</strong><span>Your workspace</span></div>
          <ChevronDown size={15} />
        </div>
        <div className="sidebar-group-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.label} className={`sidebar-link ${active === item.label ? "active" : ""}`} onClick={() => { setActive(item.label); setMobileOpen(false); }}>
                <Icon size={18} /><span>{item.label}</span>
                {item.label === "AI Interviews" && <span className="nav-new">AI</span>}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-group-label">ACCOUNT</div>
        <nav className="sidebar-nav">
          <button className={`sidebar-link ${active === "Settings" ? "active" : ""}`} onClick={() => { setActive("Settings"); setMobileOpen(false); }}><Settings size={18} /><span>Settings</span></button>
          <button className={`sidebar-link ${active === "Help & Support" ? "active" : ""}`} onClick={() => { setActive("Help & Support"); setMobileOpen(false); }}><CircleHelp size={18} /><span>Help & Support</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Sparkles size={17} /></div>
            <strong>Level up your career</strong>
            <p>Keep building skills and stay interview-ready.</p>
            <button onClick={() => setActive("AI Interviews")}>Explore features <ArrowRight size={14} /></button>
          </div>
          <button className="sidebar-link logout-link" onClick={onLogout}><LogOut size={18} /><span>Log out</span></button>
          <div className="sidebar-version">VivaForge AI <span>v1.0.0</span></div>
        </div>
      </aside>
    </>
  );
}

function Dashboard({ user, onLogout, onHome }) {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [history] = useState(initialHistory);
  const [showInterview, setShowInterview] = useState(false);
  const [role, setRole] = useState("Frontend Developer");
  const [interviewType, setInterviewType] = useState("Technical");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  const filteredHistory = history.filter(item =>
    item.role.toLowerCase().includes(search.toLowerCase()) ||
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  const pageTitles = {
    Overview: ["Dashboard overview", "Here's what's happening with your preparation."],
    "AI Interviews": ["AI Interview Studio", "Practice with a focused interview setup."],
    "My Progress": ["Your performance", "Track your growth and discover opportunities."],
    "Resume Builder": ["Resume workspace", "Create and improve your professional profile."],
    "Question Bank": ["Question library", "Explore the questions that help you prepare."],
    "Study Planner": ["Your study planner", "Build a consistent preparation routine."],
    Settings: ["Account settings", "Manage your workspace preferences."],
    "Help & Support": ["Help & Support", "Find guidance for your preparation journey."]
  };

  const [title, subtitle] = pageTitles[active] || pageTitles.Overview;

  const startInterview = () => {
    setShowInterview(false);
    setNotice("Interview setup saved. AI interview generation will be added in the next stage.");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar active={active} setActive={setActive} onHome={onHome} onLogout={onLogout} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} user={user} />
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={21} /></button>
            <div className="breadcrumb">Workspace <ChevronRight size={14} /> <strong>{active}</strong></div>
          </div>
          <div className="topbar-right">
            <div className="topbar-search"><Search size={16} /><input placeholder="Search workspace..." /></div>
            <button className="notification-btn" title="Notifications"><Bell size={19} /><i /></button>
            <div className="topbar-user">
              <div className="profile-avatar small">{user?.name?.charAt(0)?.toUpperCase() || "U"}</div>
              <div><strong>{user?.name}</strong><span>{user?.email}</span></div>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="dashboard-heading">
            <div>
              <span className="section-kicker"><Sparkles size={13} /> YOUR CAREER WORKSPACE</span>
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
            <button className="btn-primary" onClick={() => setShowInterview(true)}><Plus size={17} /> New interview</button>
          </div>

          {notice && <div className="notice-message"><CheckCircle2 size={17} />{notice}<button onClick={() => setNotice("")}><X size={16} /></button></div>}

          {active === "Overview" && (
            <>
              <div className="welcome-banner">
                <div className="welcome-copy">
                  <span>YOUR NEXT STEP AWAITS</span>
                  <h2>Great things happen<br />when you <em>keep showing up.</em></h2>
                  <p>Your career preparation journey is moving forward. Let's make today count.</p>
                  <button className="welcome-btn" onClick={() => setShowInterview(true)}>Start an interview <ArrowRight size={16} /></button>
                </div>
                <div className="welcome-art">
                  <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
                  <div className="art-core"><BrainCircuit size={57} /></div>
                  <div className="floating-chip chip-one"><Zap size={14} /> AI powered</div>
                  <div className="floating-chip chip-two"><Star size={14} /> Keep growing</div>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card"><div className="stat-top"><span>Total interviews</span><div className="stat-icon purple"><Mic size={18} /></div></div><h2>{history.length}</h2><div className="stat-foot">Your preparation sessions</div></div>
                <div className="stat-card"><div className="stat-top"><span>Average score</span><div className="stat-icon green"><Trophy size={18} /></div></div><h2>86<span className="stat-unit">/100</span></h2><div className="stat-foot">Demo performance data</div></div>
                <div className="stat-card"><div className="stat-top"><span>Preparation streak</span><div className="stat-icon orange"><Flame size={18} /></div></div><h2>7 <span className="stat-unit">days</span></h2><div className="stat-foot">Demo performance data</div></div>
                <div className="stat-card"><div className="stat-top"><span>Skills practiced</span><div className="stat-icon blue"><Target size={18} /></div></div><h2>12</h2><div className="stat-foot">Across 4 skill categories</div></div>
              </div>

              <div className="dashboard-grid">
                <section className="panel performance-panel">
                  <div className="panel-heading"><div><h3>Performance overview</h3><p>Your progress over the last 7 days</p></div><span className="panel-pill">This week <ChevronDown size={13} /></span></div>
                  <div className="performance-summary"><strong>89<span>/100</span></strong><span className="stat-positive"><TrendingUp size={14} /> 24.5%</span></div>
                  <ResponsiveContainer width="100%" height={225}>
                    <AreaChart data={weeklyData} margin={{ top: 15, right: 8, left: -22, bottom: 0 }}>
                      <defs><linearGradient id="dashGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9675ff" stopOpacity={0.25} /><stop offset="100%" stopColor="#9675ff" stopOpacity={0} /></linearGradient></defs>
                      <CartesianGrid stroke="#29283b" strokeDasharray="3 5" vertical={false} />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#85849b", fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#85849b", fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: "#171629", border: "1px solid #34304d", borderRadius: 10, color: "#fff" }} />
                      <Area type="monotone" dataKey="score" stroke="#a78bfa" strokeWidth={3} fill="url(#dashGradient)" activeDot={{ r: 5, fill: "#a78bfa" }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </section>

                <section className="panel skills-panel">
                  <div className="panel-heading"><div><h3>Skill breakdown</h3><p>Your strongest areas</p></div><button className="icon-plain" onClick={() => setActive("My Progress")}><ArrowUpRight size={18} /></button></div>
                  <div className="skills-list">
                    {skillData.map((item, i) => (
                      <div className="skill-row" key={item.skill}>
                        <div className="skill-label"><span>{item.skill}</span><strong>{item.score}%</strong></div>
                        <div className="skill-track"><div className={`skill-fill skill-${i}`} style={{ width: `${item.score}%` }} /></div>
                      </div>
                    ))}
                  </div>
                  <div className="skills-tip"><Sparkles size={17} /><div><strong>Room to grow</strong><p>Practice HR questions to strengthen your overall profile.</p></div></div>
                </section>
              </div>

              <section className="panel history-panel">
                <div className="panel-heading"><div><h3>Recent interviews</h3><p>Your latest preparation sessions (demo data)</p></div><button className="text-link" onClick={() => setActive("AI Interviews")}>View all <ArrowRight size={15} /></button></div>
                <div className="history-table">
                  <div className="history-row history-head"><span>INTERVIEW</span><span>TYPE</span><span>DATE</span><span>SCORE</span><span>STATUS</span></div>
                  {history.map((item, i) => (
                    <div className="history-row" key={i}><strong>{item.role}</strong><span>{item.type}</span><span>{item.date}</span><strong className="score-text">{item.score}/100</strong><span className="status-complete"><CheckCircle2 size={13} /> {item.status}</span></div>
                  ))}
                </div>
              </section>
            </>
          )}

          {active === "AI Interviews" && (
            <section className="panel page-panel">
              <div className="page-feature-icon"><BrainCircuit size={28} /></div>
              <h2>Make every answer count.</h2>
              <p>Set up a mock interview tailored to your target role and preparation goals.</p>
              <button className="btn-primary" onClick={() => setShowInterview(true)}><Plus size={17} /> Create interview</button>
              <div className="quick-options">
                {["Technical interview", "HR interview", "Behavioral interview"].map(x => (
                  <button key={x} onClick={() => { setInterviewType(x.split(" ")[0]); setShowInterview(true); }}>
                    <div className="quick-option-icon"><BrainCircuit size={19} /></div><strong>{x}</strong><ArrowUpRight size={17} />
                  </button>
                ))}
              </div>
              <h3 className="page-subheading">Your interview history</h3>
              <input className="table-search" placeholder="Search interviews..." value={search} onChange={e => setSearch(e.target.value)} />
              <div className="history-table">
                <div className="history-row history-head"><span>INTERVIEW</span><span>TYPE</span><span>DATE</span><span>SCORE</span><span>STATUS</span></div>
                {filteredHistory.map((item, i) => (
                  <div className="history-row" key={i}><strong>{item.role}</strong><span>{item.type}</span><span>{item.date}</span><strong className="score-text">{item.score}/100</strong><span className="status-complete"><CheckCircle2 size={13} /> {item.status}</span></div>
                ))}
                {filteredHistory.length === 0 && <p className="empty-state">No matching interviews found.</p>}
              </div>
            </section>
          )}

          {active === "My Progress" && (
            <section className="panel page-panel">
              <div className="panel-heading"><div><h3>Your growth journey</h3><p>Review your performance and skills.</p></div><span className="panel-pill">Last 7 days</span></div>
              <div className="performance-summary"><strong>89<span>/100</span></strong><span className="stat-positive"><TrendingUp size={14} /> 24.5%</span></div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={weeklyData}><CartesianGrid stroke="#29283b" strokeDasharray="3 5" vertical={false} /><XAxis dataKey="day" stroke="#85849b" /><YAxis stroke="#85849b" /><Tooltip contentStyle={{ background: "#171629", border: "1px solid #34304d", borderRadius: 10, color: "#fff" }} /><Area dataKey="score" stroke="#a78bfa" fill="#9675ff" fillOpacity={0.18} /></AreaChart>
              </ResponsiveContainer>
              <h3 className="page-subheading">Skill performance</h3>
              {skillData.map((s, i) => <div className="skill-row" key={s.skill}><div className="skill-label"><span>{s.skill}</span><strong>{s.score}%</strong></div><div className="skill-track"><div className={`skill-fill skill-${i}`} style={{ width: `${s.score}%` }} /></div></div>)}
            </section>
          )}

          {active === "Resume Builder" && (
            <section className="panel page-panel">
              <div className="page-feature-icon"><FileText size={28} /></div>
              <h2>Your next opportunity starts with your resume.</h2>
              <p>Prepare a structured professional resume and get ready for your next application.</p>
              <div className="placeholder-card"><LockKeyhole size={23} /><strong>Resume builder module</strong><span>Coming in the next development stage.</span></div>
            </section>
          )}

          {active === "Question Bank" && (
            <section className="panel page-panel">
              <div className="page-feature-icon"><BookOpen size={28} /></div>
              <h2>Learn. Practice. Improve.</h2>
              <p>Explore curated topics for your technical and behavioral preparation.</p>
              <div className="quick-options">{["Data Structures & Algorithms", "Database Management", "Operating Systems", "Computer Networks", "HR & Behavioral"].map(x => <button key={x} onClick={() => setNotice(`${x} question bank will be connected in the next stage.`)}><strong>{x}</strong><ArrowUpRight size={17} /></button>)}</div>
            </section>
          )}

          {active === "Study Planner" && (
            <section className="panel page-panel">
              <div className="page-feature-icon"><CalendarDays size={28} /></div>
              <h2>Consistency beats intensity.</h2>
              <p>Your study planner will help you organize preparation sessions.</p>
              <div className="placeholder-card"><CalendarDays size={23} /><strong>Study planner module</strong><span>Scheduling and reminders will be added in the next stage.</span></div>
            </section>
          )}

          {(active === "Settings" || active === "Help & Support") && (
            <section className="panel page-panel">
              <div className="page-feature-icon"><Settings size={28} /></div>
              <h2>{active}</h2>
              <p>This workspace section is being prepared for the full application.</p>
            </section>
          )}
        </div>
      </main>

      <AnimatePresence>
        {showInterview && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowInterview(false)}>
            <motion.div className="interview-modal" initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15 }} onClick={e => e.stopPropagation()}>
              <div className="modal-heading">
                <div><span className="section-kicker"><Sparkles size={13} /> AI INTERVIEW STUDIO</span><h2>Set up your interview</h2><p>Choose your target role and interview type.</p></div>
                <button className="icon-plain" onClick={() => setShowInterview(false)}><X size={20} /></button>
              </div>
              <label>Target job role</label>
              <input value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Software Engineer" />
              <label>Interview type</label>
              <div className="type-options">
                {["Technical", "HR", "Behavioral"].map(x => <button className={interviewType === x ? "type-active" : ""} key={x} onClick={() => setInterviewType(x)}>{x}</button>)}
              </div>
              <div className="modal-note"><ShieldCheck size={17} /><span>Your session setup is ready for the next development stage.</span></div>
              <button className="btn-primary modal-submit" disabled={!role.trim()} onClick={startInterview}>Continue <ArrowRight size={17} /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AuthScreen({ onBack, onSuccess }) {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isSignup && name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (isSignup && password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const result = isSignup
        ? await api.register({ name: name.trim(), email: email.trim(), password })
        : await api.login({ email: email.trim(), password });

      if (!result.token) {
        throw new Error("Authentication response did not include a token.");
      }

      sessionStorage.setItem("vivaforge_token", result.token);
      onSuccess(result.user);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <button className="auth-back" onClick={onBack}><ArrowRight size={16} /> Back to home</button>
      <form className="auth-card" onSubmit={handleSubmit}>
        <Brand />
        <div className="auth-heading">
          <span className="section-kicker"><Sparkles size={13} /> YOUR CAREER STARTS HERE</span>
          <h1>{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p>{isSignup ? "Start building your interview confidence." : "Sign in to continue your preparation."}</p>
        </div>

        {isSignup && (
          <>
            <label htmlFor="auth-name">Full name</label>
            <input id="auth-name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" autoComplete="name" />
          </>
        )}

        <label htmlFor="auth-email">Email address</label>
        <input id="auth-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />

        <label htmlFor="auth-password">Password</label>
        <input id="auth-password" type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" autoComplete={isSignup ? "new-password" : "current-password"} required />

        <label className="auth-switch">
          <input type="checkbox" checked={showPassword} onChange={e => setShowPassword(e.target.checked)} />
          Show password
        </label>

        {error && <div className="notice-message" role="alert">{error}</div>}

        <button className="btn-primary auth-submit" type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Create account" : "Sign in"}
          {!loading && <ArrowRight size={17} />}
        </button>

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "New to VivaForge AI?"}
          <button type="button" onClick={() => { setIsSignup(!isSignup); setError(""); }}>
            {isSignup ? "Log in" : "Create an account"}
          </button>
        </p>
        <div className="auth-disclaimer"><ShieldCheck size={15} /> Secure account authentication powered by VivaForge AI.</div>
      </form>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem("vivaforge_token");

    if (!token) {
      setCheckingSession(false);
      return;
    }

    api.getProfile(token)
      .then(result => {
        setUser(result.user);
        setScreen("dashboard");
      })
      .catch(() => {
        sessionStorage.removeItem("vivaforge_token");
      })
      .finally(() => setCheckingSession(false));
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("vivaforge_token");
    setUser(null);
    setScreen("landing");
  };

  if (checkingSession) {
    return <div className="auth-screen"><div className="auth-card"><Brand /><p>Loading your workspace...</p></div></div>;
  }

  return (
    <AnimatePresence mode="wait">
      {screen === "landing" && (
        <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <LandingPage
            onStart={() => setScreen("auth")}
            onLogin={() => setScreen("auth")}
          />
        </motion.div>
      )}

      {screen === "auth" && (
        <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <AuthScreen
            onBack={() => setScreen("landing")}
            onSuccess={(loggedInUser) => {
              setUser(loggedInUser);
              setScreen("dashboard");
            }}
          />
        </motion.div>
      )}

      {screen === "dashboard" && user && (
        <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Dashboard user={user} onLogout={handleLogout} onHome={() => setScreen("landing")} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
