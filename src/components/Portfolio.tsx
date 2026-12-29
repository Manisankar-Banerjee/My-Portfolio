"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  LockKeyhole,
  Mail,
  Menu,
  Network,
  Phone,
  Radar,
  ServerCog,
  ShieldCheck,
  Terminal,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import AppearancePanel from "@/components/AppearancePanel";
import ProjectArchitecture from "@/components/ProjectArchitecture";
import {
  achievements,
  additionalTraining,
  business,
  certifications,
  ctfWriteups,
  education,
  experience,
  labTracks,
  learningTopics,
  navigation,
  profile,
  projects,
  securityInterests,
  skillGroups,
} from "@/lib/portfolio-data";

const skillIcons: Record<string, LucideIcon> = {
  networking: Network,
  cybersecurity: ShieldCheck,
  cloud: Cloud,
  systems: ServerCog,
  virtualization: Layers,
  development: Terminal,
  ai: BrainCircuit,
};

const interestIcons: Record<string, LucideIcon> = {
  activity: Activity,
  cloud: Cloud,
  radar: Radar,
  network: Network,
  lock: LockKeyhole,
  terminal: Terminal,
  server: ServerCog,
  shield: ShieldCheck,
};

const learningIcons: LucideIcon[] = [
  ShieldCheck,
  Cloud,
  Network,
  Terminal,
  ServerCog,
];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [progress, setProgress] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState("cybersecurity");
  const [projectFilter, setProjectFilter] = useState("All");
  const [activeNetworkNode, setActiveNetworkNode] = useState("Cloud Infrastructure");

  useEffect(() => {
    const updateScrollState = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0,
      );

      let current = "home";
      navigation.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 180) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const hasFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!hasFinePointer) return;

    const trackPointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty(
        "--cursor-x",
        `${event.clientX}px`,
      );
      document.documentElement.style.setProperty(
        "--cursor-y",
        `${event.clientY}px`,
      );
    };

    window.addEventListener("pointermove", trackPointer, { passive: true });
    return () => window.removeEventListener("pointermove", trackPointer);
  }, []);

  const reveal = {
    initial: { opacity: 1, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.65 },
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-page min-h-screen">
        <div aria-hidden="true" className="ambient-particles">
          {Array.from({ length: 14 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
        <AppearancePanel />
        <div
          aria-label="Page scroll progress"
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.round(progress)}
          className="scroll-progress"
          role="progressbar"
          style={{ width: `${progress}%` }}
        />
        <div aria-hidden="true" className="cursor-aura" />

        <header className="site-header">
          <nav aria-label="Main navigation" className="section-shell nav-shell">
            <a aria-label="Manisankar Banerjee, home" className="brand-mark" href="#home">
              MB<span>.</span>
            </a>
            <div className="desktop-nav">
              {navigation.map(({ id, label }) => (
                <a
                  aria-current={activeSection === id ? "location" : undefined}
                  className={`nav-link ${activeSection === id ? "nav-link-active" : ""}`}
                  href={`#${id}`}
                  key={id}
                >
                  {label}
                  {activeSection === id && (
                    <motion.span
                      className="nav-indicator"
                      layoutId="active-navigation-indicator"
                    />
                  )}
                </a>
              ))}
            </div>
            <div className="nav-actions">
              <a className="resume-button" download href="/resume/Manisankar-Banerjee-CV.pdf">
                <Download size={14} />
                Resume
              </a>
              <button
                aria-controls="mobile-navigation"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="menu-toggle"
                onClick={() => setMenuOpen((open) => !open)}
                type="button"
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </nav>
          {menuOpen && (
            <div className="mobile-navigation" id="mobile-navigation">
              <div className="section-shell mobile-navigation-grid">
                {navigation.map(({ id, label }) => (
                  <a
                    className={activeSection === id ? "mobile-nav-active" : ""}
                    href={`#${id}`}
                    key={id}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </a>
                ))}
                <a download href="/resume/Manisankar-Banerjee-CV.pdf">
                  Download resume
                </a>
              </div>
            </div>
          )}
        </header>

        <main>
          <section className="hero-section technical-grid" id="home">
            <div className="hero-light" />
            <div className="section-shell hero-layout">
              <motion.div className="hero-copy" {...reveal}>
                <p className="eyebrow">
                  <span className="status-dot" />
                  SECURITY ENGINEERING / CLOUD INFRASTRUCTURE
                </p>
                <p className="hero-role">{profile.identity}</p>
                <h1 className="display-font hero-title">
                  Securing the digital
                  <br />
                  frontier.
                  <br />
                  <span>Engineering resilient systems.</span>
                </h1>
                <p className="hero-summary">
                  Engineering intelligent, resilient and secure digital experiences
                  across cybersecurity, cloud infrastructure and AI systems.
                </p>
                <div className="hero-actions">
                  <a className="action-button" href="#projects">
                    Explore My Work <ArrowDown size={15} />
                  </a>
                  <a
                    className="action-button action-button-secondary"
                    download
                    href="/resume/Manisankar-Banerjee-CV.pdf"
                  >
                    <Download size={15} /> Download Resume
                  </a>
                </div>
                <div aria-label="Social links" className="hero-social-links">
                  <a href={profile.githubUrl} rel="noreferrer" target="_blank">
                    <Terminal size={15} /> GitHub
                  </a>
                  <a href={profile.linkedinUrl} rel="noreferrer" target="_blank">
                    <ExternalLink size={15} /> LinkedIn
                  </a>
                  <a href="#contact">
                    <Mail size={15} /> Contact me
                  </a>
                </div>
              </motion.div>

              <motion.div
                animate={{ opacity: 1, scale: 1 }}
                className="hero-visual"
                initial={{ opacity: 1, scale: 0.96 }}
                transition={{ duration: 0.9 }}
              >
                <div className="hero-visual-frame">
                  <svg
                    aria-label="Abstract network security architecture visualization"
                    className="hero-network"
                    role="img"
                    viewBox="0 0 560 560"
                  >
                    <defs>
                      <radialGradient id="hero-core">
                        <stop offset="0" stopColor="#22d3ee" stopOpacity=".25" />
                        <stop offset=".7" stopColor="#22d3ee" stopOpacity=".035" />
                        <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="hero-links" x1="0" x2="1">
                        <stop stopColor="#22d3ee" stopOpacity=".12" />
                        <stop offset=".52" stopColor="#22d3ee" />
                        <stop offset="1" stopColor="#8b5cf6" stopOpacity=".2" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="280"
                      cy="280"
                      r="230"
                      className="hero-orbit"
                    />
                    <circle
                      cx="280"
                      cy="280"
                      r="174"
                      className="hero-orbit hero-orbit-inner"
                    />
                    <circle
                      cx="280"
                      cy="280"
                      r="110"
                      fill="url(#hero-core)"
                      stroke="#22d3ee"
                      strokeOpacity=".25"
                    />
                    <g fill="none" stroke="url(#hero-links)" strokeWidth="1.2">
                      <path d="M280 280L150 150M280 280L410 128M280 280L448 300M280 280L375 438M280 280L150 420M280 280L80 276" />
                      <path
                        d="M150 150L410 128L448 300L375 438L150 420L80 276Z"
                        strokeOpacity=".25"
                      />
                    </g>
                    {[
                      { cx: 150, cy: 150, label: "Identity & Access" },
                      { cx: 410, cy: 128, label: "Cloud Infrastructure" },
                      { cx: 448, cy: 300, label: "Application Security" },
                      { cx: 375, cy: 438, label: "AI Systems" },
                      { cx: 150, cy: 420, label: "Network Security" },
                      { cx: 80, cy: 276, label: "Infrastructure" },
                    ].map(({ cx, cy, label }) => (
                      <g
                        key={`${cx}-${cy}`}
                        onMouseEnter={() => setActiveNetworkNode(label)}
                        onFocus={() => setActiveNetworkNode(label)}
                        tabIndex={0}
                        role="button"
                        aria-label={label}
                      >
                        <circle
                          className="network-node-ring"
                          cx={cx}
                          cy={cy}
                          r="18"
                        />
                        <circle cx={cx} cy={cy} r="4" fill="#22d3ee" />
                      </g>
                    ))}
                    <g transform="translate(280 280)">
                      <path
                        d="M0-54L46-36V9C46 37 25 58 0 68C-25 58-46 37-46 9V-36Z"
                        fill="#0b1117"
                        stroke="#22d3ee"
                        strokeOpacity=".75"
                      />
                      <path
                        d="M0-38V52M-31-24H31M-31 8H31"
                        stroke="#22d3ee"
                        strokeOpacity=".2"
                      />
                      <rect
                        x="-10"
                        y="-10"
                        width="20"
                        height="20"
                        rx="3"
                        fill="#22d3ee"
                        fillOpacity=".12"
                        stroke="#22d3ee"
                      />
                      <path
                        d="M-5 1L-1 5L7-5"
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="2"
                      />
                    </g>
                  </svg>
                  <div className="network-node-detail" aria-live="polite">
                    <span>ACTIVE DOMAIN</span>
                    <strong>{activeNetworkNode}</strong>
                  </div>
                  <div className="visual-caption">
                    <span>ABSTRACT ARCHITECTURE</span>
                    <span>IDENTITY / NETWORK / CLOUD</span>
                  </div>
                  <div className="visual-index">FIG. 01 — SYSTEMS IN CONTEXT</div>
                </div>
              </motion.div>
            </div>
            <a className="scroll-cue" href="#about">
              SCROLL TO EXPLORE <ArrowDown size={13} />
            </a>
          </section>

          <section className="section-block about-section" id="about">
            <motion.div className="section-shell about-layout" {...reveal}>
              <div>
                <p className="section-kicker">01 / Profile</p>
                <h2 className="section-title display-font">
                  Infrastructure first.
                  <br />
                  <span>Security always.</span>
                </h2>
              </div>
              <div className="about-copy">
                <p className="about-professional-headline">{profile.headline}</p>
                <p>{profile.introduction}</p>
                <div className="about-focus-grid">
                  <div>
                    <span className="micro-label">CURRENT EDUCATION</span>
                    <p>MCA · Currently pursuing</p>
                  </div>
                  <div>
                    <span className="micro-label">FOUNDING</span>
                    <p>Founder · MB Tech Solutions</p>
                  </div>
                  <div>
                    <span className="micro-label">CAREER FOCUS</span>
                    <p>Cybersecurity · Cloud · Infrastructure</p>
                  </div>
                  <div>
                    <span className="micro-label">WORKING STYLE</span>
                    <p>Practical troubleshooting · Systems thinking</p>
                  </div>
                </div>
                <div className="education-inline">
                  <GraduationCap size={18} />
                  <span>
                    BCA · Cloud Computing & Cyber Security
                    <span className="education-inline-detail">
                      Jetking Infotrain Ltd / TMV
                    </span>
                  </span>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="section-block expertise-section" id="expertise">
            <div className="section-shell">
              <motion.div className="section-heading-row" {...reveal}>
                <div>
                  <p className="section-kicker">02 / Technical Expertise</p>
                  <h2 className="section-title display-font">
                    Capabilities across the
                    <br />
                    <span>technology stack.</span>
                  </h2>
                </div>
                <div aria-hidden="true" className="expertise-mark">
                  <Terminal size={34} />
                  <span>SKILLS / 07 DOMAINS</span>
                </div>
              </motion.div>
              <div className="skill-grid">
                {skillGroups.map((group, index) => {
                  const Icon = skillIcons[group.id];
                  return (
                    <motion.article
                      className={`skill-card fine-card ${selectedSkill === group.id ? "skill-card-active" : ""}`}
                      key={group.id}
                      onMouseEnter={() => setSelectedSkill(group.id)}
                      onFocus={() => setSelectedSkill(group.id)}
                      tabIndex={0}
                      {...reveal}
                    >
                      <div className="skill-card-heading" key={`${group.id}-heading`}>
                        <span className="skill-icon">
                          <Icon size={19} />
                        </span>
                        <span className="skill-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 key={`${group.id}-title`}>{group.title}</h3>
                      <p key={`${group.id}-description`}>{group.description}</p>
                      <div className="tag-cloud" key={`${group.id}-skills`}>
                        {group.skills.map((skill) => (
                          <span className="tech-tag" key={`${group.id}:${skill}`}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
              <p className="skills-footnote">
                Skill areas are shown without proficiency ratings. Add verified
                capabilities to <code>src/lib/portfolio-data.ts</code>.
              </p>
            </div>
          </section>

          <section className="section-block interests-section" id="security-interests">
            <div className="section-shell">
              <motion.div {...reveal}>
                <p className="section-kicker">03 / Areas of Interest</p>
                <h2 className="section-title display-font">
                  Security-focused
                  <br />
                  <span>learning and practice.</span>
                </h2>
              </motion.div>
              <div className="interest-grid">
                {securityInterests.map(({ id, label, icon }) => {
                  const Icon = interestIcons[icon];

                  return (
                    <motion.div
                      className="interest-card fine-card"
                      key={id}
                      {...reveal}
                    >
                      <Icon key={`${id}-icon`} size={20} />
                      <p key={`${id}-label`}>{label}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="section-block experience-section" id="experience">
            <div className="section-shell">
              <motion.div {...reveal}>
                <p className="section-kicker">04 / Career Timeline</p>
                <h2 className="section-title display-font">
                  Experience in
                  <br />
                  <span>technology and building.</span>
                </h2>
              </motion.div>
              <div className="experience-list">
                {experience.map((position, index) => (
                  <motion.article
                    className="experience-entry"
                    key={position.id}
                    {...reveal}
                  >
                    <div className="experience-marker" key={`${position.id}-marker`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="experience-main" key={`${position.id}-details`}>
                      <p className="micro-label">{position.organization}</p>
                      <h3>{position.title}</h3>
                      <p>{position.detail}</p>
                    </div>
                    <p className="experience-dates" key={`${position.id}-dates`}>
                      {position.dates}
                    </p>
                  </motion.article>
                ))}
              </div>
              <p className="verified-note">
                Dates and role-specific details are editable in the portfolio
                data file; no achievements have been inferred.
              </p>
            </div>
          </section>

          <section className="section-block projects-section" id="projects">
            <div className="section-shell">
              <motion.div className="section-heading-row" {...reveal}>
                <div>
                  <p className="section-kicker">05 / Selected Work</p>
                  <h2 className="section-title display-font">
                    Projects &amp;
                    <br />
                    <span>engineering concepts.</span>
                  </h2>
                </div>
                <p className="section-aside">
                  Case studies are editable.
                  <br />
                  No unverified repository or demo links.
                </p>
              </motion.div>
              <div className="project-filters" aria-label="Filter projects">
                {["All", "AI", "Agriculture", "Cybersecurity"].map((filter) => (
                  <button
                    aria-pressed={projectFilter === filter}
                    key={filter}
                    onClick={() => setProjectFilter(filter)}
                    type="button"
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <div className="project-grid">
                {projects
                  .filter((project) => {
                    if (projectFilter === "All") return true;
                    if (projectFilter === "AI") return /AI|OCR|RAG/i.test(project.category);
                    if (projectFilter === "Agriculture") return /Agricultural/i.test(project.category);
                    return /Cybersecurity/i.test(project.category);
                  })
                  .map((project) => (
                  <motion.article
                    className={`project-card fine-card ${project.featured ? "project-card-featured" : ""}`}
                    key={project.id}
                    {...reveal}
                  >
                    <div className="project-card-top" key={`${project.id}-top`}>
                      <span className="project-category">{project.category}</span>
                      <span className="project-card-index">{project.id}</span>
                    </div>
                    <h3 key={`${project.id}-title`}>{project.title}</h3>
                    <p className="project-description" key={`${project.id}-description`}>
                      {project.description}
                    </p>
                    <ProjectArchitecture
                      compact
                      idPrefix={`${project.id}-card`}
                      key={`${project.id}-architecture`}
                      label="Architecture overview"
                      nodes={project.architecture.nodes}
                    />
                    <div
                      className="tag-cloud project-technologies"
                      key={`${project.id}-technologies`}
                    >
                      {project.technologies.length ? (
                        project.technologies.map((technology) => (
                          <span
                            className="tech-tag"
                            key={`${project.id}:${technology}`}
                          >
                            {technology}
                          </span>
                        ))
                      ) : (
                        <span className="project-pending">
                          Technology details pending confirmation
                        </span>
                      )}
                    </div>
                    <div
                      className="project-card-actions"
                      key={`${project.id}-actions`}
                    >
                      <Link className="inline-link" href={`/projects/${project.slug}`}>
                        Detailed case study <ArrowUpRight size={14} />
                      </Link>
                      <div className="project-external-actions">
                        {project.githubUrl && (
                          <a href={project.githubUrl} rel="noreferrer" target="_blank">
                            Repository
                          </a>
                        )}
                        {project.liveUrl ? (
                          <a href={project.liveUrl} rel="noreferrer" target="_blank">
                            Live demo
                          </a>
                        ) : (
                          <span>Live Demo Coming Soon</span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
              <p className="verified-note">
                Diagrams are marked as illustrative when implementation details
                have not been verified. Update repositories, screenshots, and
                live URLs in <code>src/lib/portfolio-data.ts</code>.
              </p>
            </div>
          </section>

          <section className="section-block achievement-section" id="achievements">
            <div className="section-shell achievement-layout">
              <motion.div {...reveal}>
                <p className="section-kicker">06 / Achievement</p>
                <h2 className="section-title display-font">
                  Progress,
                  <br />
                  <span>verified.</span>
                </h2>
                <p className="section-intro">
                  Competition and career milestones are listed only when
                  supported by the information provided.
                </p>
              </motion.div>
              <div className="achievement-list">
                {achievements.map((achievement) => (
                  <motion.article
                    className="achievement-card fine-card"
                    key={achievement.id}
                    {...reveal}
                  >
                    <span className="achievement-icon" key={`${achievement.id}-icon`}>
                      <Trophy size={21} />
                    </span>
                    <div className="achievement-content" key={`${achievement.id}-content`}>
                      <p className="micro-label">{achievement.category}</p>
                      <h3>{achievement.name}</h3>
                      <p>{achievement.detail}</p>
                      <strong>{achievement.result}</strong>
                      <small>{achievement.note}</small>
                    </div>
                    <span className="achievement-check" key={`${achievement.id}-check`}>
                      <CheckCircle2 size={18} />
                    </span>
                  </motion.article>
                ))}
                <div className="future-achievements">
                  <p className="micro-label">FUTURE ENTRIES / EDITABLE</p>
                  <p>
                    CTF competitions · Security challenges · Assessment reports
                    · Certifications · Workshops · Research
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="section-block labs-section" id="labs">
            <div className="section-shell">
              <motion.div className="section-heading-row" {...reveal}>
                <div>
                  <p className="section-kicker">07 / Technical Labs</p>
                  <h2 className="section-title display-font">
                    Learn by
                    <br />
                    <span>building and testing.</span>
                  </h2>
                </div>
                <div className="labs-disclaimer">
                  <LockKeyhole size={17} />
                  Publish only authorized, non-confidential lab notes.
                </div>
              </motion.div>
              <div className="lab-layout">
                <div className="lab-track-grid">
                  {labTracks.map((track, index) => (
                    <div className="lab-track" key={track}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <p>{track}</p>
                      <span className="lab-track-status">LEARNING AREA</span>
                    </div>
                  ))}
                </div>
                <div className="ctf-panel glass-panel">
                  <div className="ctf-panel-heading">
                    <div>
                      <p className="micro-label">CTF &amp; SECURITY CHALLENGES</p>
                      <h3>Write-ups &amp; lab notes</h3>
                    </div>
                    <Radar size={22} />
                  </div>
                  {ctfWriteups.length ? (
                    <div className="ctf-writeup-list">
                      {ctfWriteups.map((writeup) => (
                        <article key={writeup.id}>
                          <h4>{writeup.challenge}</h4>
                          <p>
                            {writeup.platform} · {writeup.category} ·{" "}
                            {writeup.difficulty}
                          </p>
                          <div className="tag-cloud">
                            {writeup.techniques.map((technique) => (
                              <span className="tech-tag" key={technique}>
                                {technique}
                              </span>
                            ))}
                          </div>
                          {(writeup.writeupUrl || writeup.repositoryUrl) && (
                            <div className="ctf-links">
                              {writeup.writeupUrl && (
                                <a href={writeup.writeupUrl}>Write-up</a>
                              )}
                              {writeup.repositoryUrl && (
                                <a href={writeup.repositoryUrl}>Repository</a>
                              )}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="ctf-empty-state">
                      <BookOpen size={21} />
                      <p>No public write-ups have been provided yet.</p>
                      <span>
                        Add challenge, platform, category, difficulty, techniques,
                        and an authorized write-up link in the editable data
                        configuration.
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <p className="verified-note">
                Lab tracks indicate areas for hands-on practice, not completed
                exercises or published security findings.
              </p>
            </div>
          </section>

          <section className="section-block education-section" id="education">
            <div className="section-shell">
              <motion.div className="section-heading-row" {...reveal}>
                <div>
                  <p className="section-kicker">08 / Education &amp; Learning</p>
                  <h2 className="section-title display-font">
                    Keep learning.
                    <br />
                    <span>Keep engineering.</span>
                  </h2>
                </div>
                <div className="education-status">
                  <GraduationCap size={20} />
                  <span>MCA · Currently pursuing</span>
                </div>
              </motion.div>
              <div className="education-layout">
                <div className="education-list">
                  {education.map((item, index) => (
                    <motion.article
                      className="education-card"
                      key={item.qualification}
                      {...reveal}
                    >
                      <div
                        className="education-card-icon"
                        key={`${item.qualification}-icon`}
                      >
                        <GraduationCap size={18} />
                      </div>
                      <div key={`${item.qualification}-details`}>
                        <p className="micro-label">
                          {String(index + 1).padStart(2, "0")} / {item.status}
                        </p>
                        <h3>{item.qualification}</h3>
                        <p>{item.detail}</p>
                      </div>
                    </motion.article>
                  ))}
                </div>
                <div className="learning-panel">
                  <p className="micro-label">LEARNING JOURNEY</p>
                  <div className="learning-topics">
                    {learningTopics.map((topic, index) => {
                      const Icon = learningIcons[index];
                      return (
                        <div className="learning-topic" key={topic}>
                          <Icon size={17} />
                          <span>{topic}</span>
                          <ArrowUpRight size={13} />
                        </div>
                      );
                    })}
                  </div>
                  <div className="certifications-block">
                    <p className="micro-label">INDUSTRY CERTIFICATIONS</p>
                    {certifications.length ? (
                      certifications.map((certification) => (
                        <div className="credential-line" key={certification.name}>
                          <Award size={16} />
                          <span>
                            {certification.name}
                            {certification.issuer && ` · ${certification.issuer}`}
                          </span>
                          {certification.url && (
                            <a
                              aria-label={`View ${certification.name}`}
                              href={certification.url}
                              rel="noreferrer"
                              target="_blank"
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="credential-empty">
                        No industry certifications have been verified for display.
                      </p>
                    )}
                  </div>
                  <div className="training-block">
                    <p className="micro-label">DIPLOMAS &amp; TRAINING</p>
                    {additionalTraining.map((item) => (
                      <div className="training-line" key={item.name}>
                        <span>{item.name}</span>
                        <small>{item.type}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            className="section-block business-section"
            id="mb-tech-solutions"
          >
            <div className="business-glow" />
            <div className="section-shell business-content">
              <motion.div className="business-intro" {...reveal}>
                <p className="section-kicker">09 / Founder Profile</p>
                <p className="business-monogram">MB<span>TS</span></p>
                <h2 className="display-font">{business.name}</h2>
                <p className="business-tagline">
                  “{business.tagline}”
                </p>
                <p className="business-description">
                  An independent technology-services identity founded by{" "}
                  {business.founder}, alongside a career in IT engineering and
                  continued study in cybersecurity and cloud engineering.
                </p>
                <div className="business-actions">
                  <a
                    className="action-button"
                    href={`mailto:${profile.email}?subject=${encodeURIComponent("MB Tech Solutions enquiry")}`}
                  >
                    Business enquiry <ArrowUpRight size={15} />
                  </a>
                  {business.companyLinkedinUrl ? (
                    <a
                      className="action-button action-button-secondary"
                      href={business.companyLinkedinUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      LinkedIn Company Page <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="company-link-placeholder">
                      Company LinkedIn URL to be added
                    </span>
                  )}
                </div>
              </motion.div>
              <motion.div className="business-services" {...reveal}>
                <div className="services-heading">
                  <p className="micro-label">CAPABILITY AREAS</p>
                  <span>MBTS / SERVICES</span>
                </div>
                {business.services.map((service, index) => (
                  <div className="service-row" key={service}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{service}</h3>
                    <ArrowUpRight size={15} />
                  </div>
                ))}
                <p className="business-disclaimer">{business.note}</p>
              </motion.div>
            </div>
          </section>

          <section className="section-block contact-section" id="contact">
            <div className="section-shell contact-layout">
              <motion.div className="contact-copy" {...reveal}>
                <p className="section-kicker">10 / Contact</p>
                <h2 className="section-title display-font">
                  Let’s build and
                  <br />
                  <span>protect what matters.</span>
                </h2>
                <p className="section-intro">
                  For engineering opportunities, project discussions, or MB Tech
                  Solutions enquiries, reach out directly.
                </p>
                <div className="contact-links">
                  <a href={`mailto:${profile.email}`}>
                    <span><Mail size={16} /></span>
                    {profile.email}
                  </a>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                    <span><Phone size={16} /></span>
                    {profile.phone}
                  </a>
                  <a href={profile.githubUrl} rel="noreferrer" target="_blank">
                    <span><Terminal size={16} /></span>
                    GitHub profile
                    <ExternalLink size={12} />
                  </a>
                  <a href={profile.linkedinUrl} rel="noreferrer" target="_blank">
                    <span><ExternalLink size={16} /></span>
                    LinkedIn profile
                    <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
              <motion.div {...reveal}>
                <div className="form-heading">
                  <div>
                    <p className="micro-label">SEND A MESSAGE</p>
                    <h3>Start a conversation</h3>
                  </div>
                  <span><Mail size={17} /></span>
                </div>
                <ContactForm />
                <p className="form-configuration-note">
                  Email delivery requires your own provider credentials. The
                  form will never claim success until Resend accepts the message.
                </p>
              </motion.div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="section-shell footer-content">
            <a className="brand-mark" href="#home" aria-label="Back to top">
              MB<span>.</span>
            </a>
            <p>© 2026 {profile.name}</p>
            <p className="footer-brand">OBSIDIAN / CYBER OPERATIONS</p>
            <a className="footer-top-link" href="#home">
              Back to top <ArrowUpRight size={13} />
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
