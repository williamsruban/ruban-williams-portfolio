import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Command,
  ChevronRight,
  Copy,
  Check,
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  Server,
  Code2,
  Database,
  ShieldCheck,
  Layers3,
  BriefcaseBusiness,
  GraduationCap,
  Send,
} from "lucide-react";
import "./styles.css";

const P = {
  name: "Ruban Williams",
  email: "rubanwilliams09@gmail.com",
  phone: "+91 6374868767",
  linkedin: "https://linkedin.com/in/rubanwilliams",
  github: "https://github.com/williamsruban",
  role: "Full-Stack Software Developer",
};
const skills = [
  [
    "Backend",
    Server,
    "Java",
    "Spring Boot",
    "Hibernate",
    "PHP",
    "Laravel",
    "CodeIgniter",
    "Node.js",
  ],
  [
    "Frontend",
    Code2,
    "React.js",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "MUI",
    "Ant Design",
  ],
  [
    "Data & APIs",
    Database,
    "MySQL",
    "MongoDB",
    "REST APIs",
    "JWT",
    "SAP API Integration",
    "WebSocket",
  ],
  [
    "Engineering",
    ShieldCheck,
    "Git",
    "Postman",
    "RBAC",
    "Agile/Scrum",
    "Microservices",
    "Server-side Pagination",
  ],
];
const projects = [
  [
    "01",
    "Blue Taxi",
    "Driver & Trip Management",
    "Laravel REST backend for driver onboarding, authentication and trip lifecycle workflows.",
    "20+ REST endpoints · 35% faster driver onboarding",
    ["Laravel", "PHP", "MySQL", "JWT"],
    "blue",
  ],
  [
    "02",
    "Asset Management",
    "Enterprise Asset Lifecycle",
    "Centralized platform for transfers, scrapping, replacements and renewals with auditor, manager and finance views.",
    "200+ assets · 5 departments · 40% less audit preparation",
    ["Java", "Spring Boot", "React", "MongoDB"],
    "violet",
  ],
  [
    "03",
    "Audit Log Dashboard",
    "Security Log Investigation",
    "Full-stack dashboard for bulk log ingestion, server-side search, filtering, sorting and pagination.",
    "Bulk upload · server-side operations · auto refresh",
    ["React", "Node.js", "Express", "MongoDB"],
    "cyan",
  ],
  [
    "04",
    "Neram",
    "Task & Timesheet Manager",
    "Workflow platform for daily task logging, timesheets, reports and three-tier role-based access.",
    "50+ employees · 30% less reporting overhead",
    ["Spring Boot", "React", "MongoDB", "JWT"],
    "orange",
  ],
  [
    "05",
    "Trove",
    "Internal Knowledge & Chat",
    "Real-time knowledge-sharing platform with direct messages, groups, read receipts and message history.",
    "30+ team members · 60% fewer email threads",
    ["Spring Boot", "TypeScript", "MongoDB", "WebSocket"],
    "pink",
  ],
  [
    "06",
    "Agreement & Compliance",
    "Policy & Document Workflow",
    "Compliance portal for agreements, document versions, policy distribution and role-based access.",
    "150+ agreements · 80% policy distribution automated",
    ["Laravel", "PHP", "MySQL", "RBAC"],
    "green",
  ],
];
const jobs = [
  [
    "Mar 2025 — Present",
    "VNET Cloud Private Limited",
    "Software Developer",
    "Puducherry, India",
    [
      "Lead development of 3 enterprise applications with a team of 4.",
      "Design APIs and role-based access systems serving 500+ daily active users.",
      "Architect Laravel, Spring Boot, React.js and MongoDB solutions.",
      "Mentor 2 junior developers through code reviews and pair programming.",
      "Coordinate with stakeholders on scope, estimates and Agile delivery.",
    ],
  ],
  [
    "Oct 2024 — Feb 2025",
    "Freelancer",
    "Software Developer",
    "Remote",
    [
      "Built role-based Laravel/MySQL admin applications.",
      "Developed logistics tracking with SMS notifications.",
      "Delivered a Bootstrap/AJAX CMS for an education client.",
      "Completed 5+ client projects within scope and budget.",
    ],
  ],
  [
    "Jul 2022 — Sep 2024",
    "Hema's Enterprises Private Limited",
    "Jr. Developer",
    "Cuddalore, Tamil Nadu",
    [
      "Built full-stack applications with Java, Spring Boot and React.js.",
      "Integrated SAP APIs for ERP synchronization.",
      "Delivered Laravel/MySQL solutions for compliance, tasks, transport and meetings.",
      "Automated policy distribution across 150+ agreements.",
    ],
  ],
];

function App() {
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState("home"),
    [modal, setModal] = useState(null),
    [cmd, setCmd] = useState(false),
    [copy, setCopy] = useState(false),
    [mouse, setMouse] = useState({ x: -500, y: -500 });
  const nav = ["home", "about", "skills", "projects", "experience", "contact"];
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
    setCmd(false);
  };
  useEffect(() => {
    const s = () => {
      const x = nav.find((n) => {
        let e = document.getElementById(n);
        return (
          e &&
          scrollY >= e.offsetTop - 180 &&
          scrollY < e.offsetTop + e.offsetHeight - 180
        );
      });
      if (x) setActive(x);
    };
    const m = (e) => setMouse({ x: e.clientX, y: e.clientY });
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() == "k") {
        e.preventDefault();
        setCmd((v) => !v);
      }
      if (e.key == "Escape") {
        setCmd(false);
        setModal(null);
      }
    };
    addEventListener("scroll", s, { passive: true });
    addEventListener("mousemove", m);
    addEventListener("keydown", k);
    return () => {
      removeEventListener("scroll", s);
      removeEventListener("mousemove", m);
      removeEventListener("keydown", k);
    };
  }, []);
  const copyMail = async () => {
    await navigator.clipboard?.writeText(P.email);
    setCopy(true);
    setTimeout(() => setCopy(false), 1500);
  };
  return (
    <div className="app">
      <div className="glow" style={{ left: mouse.x, top: mouse.y }} />
      <header>
        <button className="brand" onClick={() => go("home")}>
          <b>RW</b> RUBAN<span>.</span>
        </button>
        <nav className={menu ? "open" : ""}>
          {nav.map((n) => (
            <button
              className={active == n ? "on" : ""}
              onClick={() => go(n)}
              key={n}
            >
              {n}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="cmd" onClick={() => setCmd(true)}>
            <Command size={13} /> K
          </button>
          <a href="#contact">
            Let's talk <ArrowUpRight size={14} />
          </a>
          <button className="hamb" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="home" className="hero section">
          <div className="gridbg" />
          <div className="hero-copy">
            <small>● AVAILABLE FOR NEW OPPORTUNITIES</small>
            <label>JAVA / SPRING BOOT · LARAVEL · REACT</label>
            <h1>
              Software should feel <em>effortless.</em>
            </h1>
            <p>
              I'm <strong>Ruban Williams</strong>, a full-stack developer
              building scalable enterprise applications, reliable APIs and clean
              interfaces that solve real business problems.
            </p>
            <div className="actions">
              <button className="primary" onClick={() => go("projects")}>
                View my work <ArrowUpRight />
              </button>
              <a
                className="secondary"
                href="/Ruban_Williams_Resume.pdf"
                download
              >
                <Download /> Resume
              </a>
            </div>
            <div className="stats">
              <div>
                <b>3+</b>
                <span>Years experience</span>
              </div>
              <div>
                <b>500+</b>
                <span>Daily users</span>
              </div>
              <div>
                <b>20+</b>
                <span>REST endpoints</span>
              </div>
              <div>
                <b>5+</b>
                <span>Client projects</span>
              </div>
            </div>
          </div>
          <div className="terminal">
            <div className="term">
              <div className="bar">
                ● ● ● <span>ruban@developer:~</span>
              </div>
              <div className="term-body">
                <p>
                  <i>$</i> whoami
                </p>
                <h3>Ruban Williams</h3>
                <p>
                  <i>$</i> cat stack.json
                </p>
                <pre>{`{\n  "backend": ["Java","Spring Boot","Laravel"],\n  "frontend": ["React","TypeScript"],\n  "data": ["MongoDB","MySQL"],\n  "goal": "ship useful software"\n}`}</pre>
                <p>
                  <i>$</i> <blink>_</blink>
                </p>
              </div>
            </div>
            <div className="chip one">⚡ API-first</div>
            <div className="chip two">◈ RBAC</div>
          </div>
          <button className="scroll" onClick={() => go("about")}>
            SCROLL <ArrowDown />
          </button>
        </section>

        {/* <section id="about" className="section about">
          <small>01 / PROFILE</small>
          <div className="two">
            <div>
              <span className="water">01</span>
              <h2>
                More than code.
                <br />
                <em>Business impact.</em>
              </h2>
            </div>
            <div className="copy">
              <p className="lead">
                I enjoy taking ambiguous requirements and turning them into
                software that teams can depend on.
              </p>
              <p>
                Over 3+ years, I've worked across enterprise applications,
                compliance, asset management, logistics and taxi-dispatch
                workflows. My strength is moving comfortably between backend
                architecture, data, APIs and frontend delivery.
              </p>
              <p>
                Today I also contribute beyond implementation — mentoring
                developers, reviewing code, coordinating with stakeholders and
                helping teams ship in Agile environments.
              </p>
              <div className="signature">
                <b>RW</b>
                <span>
                  Ruban Williams<small>Full-Stack Software Developer</small>
                </span>
              </div>
            </div>
          </div>
        </section> */}
        <section id="about" className="section about">
          <div className="section-label">01 / PROFILE</div>

          <div className="about-grid">
            {/* LEFT */}
            <div className="about-left">
              <span className="water">01</span>

              <h2>
                More than code.
                <br />
                <em>Business impact.</em>
              </h2>

              <div className="profile-image-wrapper">
                <img
                  src="/profile2.png"
                  alt="Ruban Williams"
                  className="profile-image"
                />
              </div>
            </div>

            {/* RIGHT */}
            <div className="about-copy">
              <p className="about-intro">
                I enjoy taking ambiguous requirements and turning them into
                software that teams can depend on.
              </p>

              <p>
                Over 3+ years, I've worked across enterprise applications,
                compliance, asset management, logistics and taxi-dispatch
                workflows. My strength is moving comfortably between backend
                architecture, data, APIs and frontend delivery.
              </p>

              <p>
                Today I also contribute beyond implementation — mentoring
                developers, reviewing code, coordinating with stakeholders and
                helping teams ship in Agile environments.
              </p>

              <div className="about-person">
                <div className="about-avatar">RW</div>

                <div>
                  <strong>Ruban Williams</strong>
                  <span>Full-Stack Software Developer</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <small>02 / CAPABILITIES</small>
          <div className="heading">
            <h2>
              Built across
              <br />
              <em>the stack.</em>
            </h2>
            <p>
              Technology is the tool. The goal is maintainable software,
              predictable systems and better experiences.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map(([title, Icon, ...items], i) => (
              <article className="skill" key={title}>
                <label>0{i + 1}</label>
                <Icon />
                <h3>{title}</h3>
                <div>
                  {items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <small>03 / SELECTED WORK</small>
          <div className="heading">
            <h2>
              Work I'm
              <br />
              <em>proud of.</em>
            </h2>
            <p>
              Practical systems where workflows, scale, data and access control
              matter.
            </p>
          </div>
          <div className="projects">
            {projects.map((p) => (
              <article
                className={`project ${p[5]}`}
                key={p[1]}
                onClick={() => setModal(p)}
              >
                <div className="visual">
                  <span>{p[0]}</span>
                  <Layers3 />
                  <b>DETAILS ↗</b>
                </div>
                <div className="project-text">
                  <small>{p[2]}</small>
                  <h3>{p[1]}</h3>
                  <p>{p[3]}</p>
                  <strong>{p[4]}</strong>
                  <div>{p[5] && p[5].length ? null : p[5]}</div>
                  <aside>
                    {p[5] && p[5].length ? (p[5].split ? null : null) : null}
                    {p[5] && Array.isArray(p[5]) ? null : null}
                  </aside>
                  <div className="tags">
                    {p[5] && Array.isArray(p[5])
                      ? p[5].map((x) => <span key={x}>{x}</span>)
                      : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <small>04 / EXPERIENCE</small>
          <div className="heading">
            <h2>
              From shipping code
              <br />
              to <em>leading delivery.</em>
            </h2>
            <p>
              A progression into ownership, architecture, mentoring and
              stakeholder collaboration.
            </p>
          </div>
          <div className="timeline">
            {jobs.map((j, i) => (
              <article key={j[1]}>
                <b>0{i + 1}</b>
                <div>
                  <small>
                    {j[0]} · {j[3]}
                  </small>
                  <h3>{j[2]}</h3>
                  <strong>{j[1]}</strong>
                  <ul>
                    {j[4].map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section education">
          <div className="edu">
            <small>05 / EDUCATION</small>
            <div>
              <GraduationCap />
              <span>
                2020 — 2022<h3>M.Sc Computer Science</h3>
                <p>
                  St. Joseph's College of Arts and Science (Autonomous),
                  Cuddalore
                </p>
              </span>
              <b>81%</b>
            </div>
            <div>
              <GraduationCap />
              <span>
                2017 — 2020<h3>B.Sc Computer Science</h3>
                <p>
                  St. Joseph's College of Arts and Science (Autonomous),
                  Cuddalore
                </p>
              </span>
              <b>72%</b>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <small>06 / CONTACT</small>
          <div className="contact-grid">
            <div>
              <label>LET'S BUILD SOMETHING USEFUL</label>
              <h2>
                Good software starts with a <em>good conversation.</em>
              </h2>
              <p>
                Have a product, API, dashboard or enterprise workflow to build?
                Let's talk.
              </p>
              <a
                className="primary"
                href={`mailto:${P.email}?subject=Portfolio Opportunity`}
              >
                Start a conversation <Send />
              </a>
            </div>
            <div className="contacts">
              <a href={`mailto:${P.email}`}>
                <Mail />
                <span>
                  EMAIL<b>{P.email}</b>
                </span>
                <ArrowUpRight />
              </a>
              <a href={P.linkedin} target="_blank">
                <Linkedin />
                <span>
                  LINKEDIN<b>linkedin.com/in/rubanwilliams</b>
                </span>
                <ArrowUpRight />
              </a>
              <a href={P.github} target="_blank">
                <Github />
                <span>
                  GITHUB<b>github.com/williamsruban</b>
                </span>
                <ArrowUpRight />
              </a>
              <a href={`tel:${P.phone}`}>
                <Phone />
                <span>
                  PHONE<b>{P.phone}</b>
                </span>
                <ArrowUpRight />
              </a>
              <button onClick={copyMail}>
                {copy ? <Check /> : <Copy />}
                {copy ? "Email copied" : "Copy email"}
              </button>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <b>
          RW<span>.</span>
        </b>
        <span>Building useful software, one system at a time.</span>
        <button onClick={() => go("home")}>BACK TO TOP ↑</button>
      </footer>

      {modal && (
        <div className="backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setModal(null)}>
              <X />
            </button>
            <div className={`modal-art ${modal[5]}`}>
              <Layers3 />
            </div>
            <div className="modal-copy">
              <small>{modal[2]}</small>
              <h2>{modal[1]}</h2>
              <p>{modal[3]}</p>
              <strong>{modal[4]}</strong>
              <h4>My contribution</h4>
              <ul>
                <li>
                  Designed and implemented application workflows and APIs.
                </li>
                <li>Worked across backend, database and frontend layers.</li>
                <li>
                  Focused on role-based access, maintainability and operational
                  outcomes.
                </li>
              </ul>
              <div className="tags">
                {modal[5].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {cmd && (
        <div className="backdrop" onClick={() => setCmd(false)}>
          <div className="command">
            <header>
              Navigate portfolio <kbd>ESC</kbd>
            </header>
            {nav.map((n, i) => (
              <button key={n} onClick={() => go(n)}>
                <span>
                  <b>0{i + 1}</b> {n}
                </span>
                <ChevronRight />
              </button>
            ))}
            <footer>Press Ctrl + K anytime</footer>
          </div>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
