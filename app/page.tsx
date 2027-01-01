"use client";
import { useState, useEffect } from "react";
import { motion, MotionConfig, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  ArrowUp,
  Download,
  Menu,
  X,
  Mail,
  Brain,
  Network,
  Code,
  Database,
  Plus,
  Armchair,
  GraduationCap,
  Layers,
  Building,
  Shield,
  BookOpen,
} from "lucide-react";
import * as d from "./data";
const nav = ["Home", "About", "Research", "Projects", "Experience", "Contact"];
function CV() {
  return (
    <a className="btn" download href="/Madina_Akbari_CV.pdf">
      Download CV <Download size={17} />
    </a>
  );
}
function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Madina Akbari home">
      MA<span>.</span>
    </a>
  );
}
function Navbar() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  useEffect(() => {
    function track() {
      set(
        nav
          .filter(
            (n) =>
              document.getElementById(n.toLowerCase())!.getBoundingClientRect()
                .top <=
              innerHeight * 0.33,
          )
          .pop() || "Home",
      );
    }
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          toggle(false);
          document.querySelector<HTMLButtonElement>(".menu")?.focus();
        }
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Logo />
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""} onClick={() => toggle(false)}>
          {nav.map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              aria-current={active === n ? "location" : undefined}
            >
              {n}
            </a>
          ))}
          <CV />
        </nav>
      </div>
    </header>
  );
}
function Social() {
  return (
    <div className="flex flex-wrap gap-5 items-center">
      <a href={d.social.github}>
        GitHub <ArrowUpRight />
      </a>
      <a href={"mailto:" + d.social.email}>
        <Mail /> {d.social.email}
      </a>
      {d.social.linkedin && <a href={d.social.linkedin}>LinkedIn</a>}
    </div>
  );
}
function Hero() {
  const x = useSpring(0, { stiffness: 70, damping: 19 });
  const y = useSpring(0, { stiffness: 70, damping: 19 });
  return (
    <section
      id="home"
      className="wrap"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          !matchMedia(
            "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
          ).matches
        )
          return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - box.left) / box.width - 0.5) * 24);
        y.set(((e.clientY - box.top) / box.height - 0.5) * 18);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div className="intro">
        <div className="hello">Hello, I'm</div>
        <h1>
          Madina Akbari<span>.</span>
        </h1>
        <p className="roles">
          Engineer <span>&middot;</span> Researcher <span>&middot;</span> Developer
        </p>
        <p>
          Exploring artificial intelligence, cybersecurity, and human-centered
          technology.
        </p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            Explore My Work <ArrowUpRight />
          </a>
          <CV />
        </div>
        <Social />
      </div>
      {d.portrait ? (
        <img className="portrait" src={d.portrait} alt="Madina Akbari" />
      ) : (
        <motion.div style={{ x, y }} className="scene" aria-hidden="true">
          <div className="planet">
            <div className="orbit" />
            <div className="globe" />
            <div className="orbit front" />
            <div className="moon" />
            <div className="pearl" />
            <div className="spark">&#10022;</div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
function Section({
  id,
  title,
  children,
  tinted = false,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section id={id} className={tinted ? "tinted" : ""}>
      <motion.div
        className="wrap"
        initial={{ opacity: 0.75, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5 }}
      >
        <h2>
          {title}
          <span>.</span>
        </h2>
        {children}
      </motion.div>
    </section>
  );
}
function About() {
  return (
    <Section tinted title="About me" id="about">
      <div className="pair">
        <div>
          {d.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside>
          Based in Dhaka, Bangladesh
          <br />
          Computer Science & Engineering
          <p>
            Research interests include AI, multilingual language models,
            computer vision and cybersecurity.
          </p>
          <i /> Open to research collaboration and professional opportunities
        </aside>
      </div>
    </Section>
  );
}
function Tags({ text }: { text: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {text.split(", ").map((t) => (
        <small key={t}>{t}</small>
      ))}
    </div>
  );
}
function Research() {
  return (
    <Section id="research" title="Research">
      {d.research.map((r, i) => (
        <article className="pair" key={r.name}>
          <div>
            <label>
              0{i + 1} / {r.type}
            </label>
            <h3>{r.name}</h3>
            <strong>{r.role}</strong>
          </div>
          <div>
            <p>{r.summary}</p>
            {i === 0 ? (
              <Tags text={r.stack} />
            ) : (
              d.accuracy.map((v, j) => (
                <div className="bar" key={v}>
                  {j ? "Improved" : "Initial"} accuracy <b>{v.toFixed(2)}%</b>
                  <div style={{ width: v + "%" }} />
                </div>
              ))
            )}
          </div>
        </article>
      ))}
    </Section>
  );
}
const icons = [Armchair, GraduationCap, Layers, Building, Shield, BookOpen];
function Projects() {
  const [category, set] = useState("All");
  return (
    <Section tinted id="projects" title="Featured projects">
      <div className="flex flex-wrap gap-2 mb-10">
        {["All", "AI & Research", "Full-Stack", "Backend", "Cybersecurity"].map(
          (c) => (
            <button
              className="filter"
              key={c}
              aria-pressed={category === c}
              onClick={() => set(c)}
            >
              {c}
            </button>
          ),
        )}
      </div>
      <div className="gallery">
        {[...d.projects, ...d.research]
          .filter((p) => category === "All" || p.categories.includes(category))
          .map((p, i) => {
            const Icon = icons[d.projects.indexOf(p)] || Brain;
            return (
              <article key={p.name} className="project">
                <div className="cover">
                  {p.image ? (
                    <img
                      loading="lazy"
                      src={p.image}
                      alt={p.name + " screenshot"}
                    />
                  ) : (
                    <>
                      <Icon strokeWidth={0.8} />
                      <small>0{i + 1} / Image placeholder</small>
                    </>
                  )}
                </div>
                <div>
                  <label>{p.type}</label>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <details>
                    <summary>
                      Project details <Plus />
                    </summary>
                    <p>{p.role}</p>
                    <Tags text={p.stack} />
                    {p.repo && <a href={p.repo}>GitHub ↗</a>}{" "}
                    {p.demo && <a href={p.demo}>Live demo ↗</a>}
                  </details>
                </div>
              </article>
            );
          })}
      </div>
    </Section>
  );
}
function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      {d.skills.map(([name, text], i) => {
        const Icon = [Brain, Network, Code, Database][i];
        return (
          <article className="pair" key={name}>
            <h4>
              <Icon /> {name}
            </h4>
            <Tags text={text} />
          </article>
        );
      })}
    </Section>
  );
}
function Rows({ items }: { items: string[][] }) {
  return (
    <div>
      {items.map(([name, ...lines]) => (
        <article className="pair" key={name}>
          <h4>{name}</h4>
          <div>
            {lines.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
function Experience() {
  return (
    <Section tinted id="experience" title="Experience">
      <Rows items={d.experience} />
    </Section>
  );
}
function Leadership() {
  return (
    <Section id="leadership" title="Leadership">
      <Rows items={d.leadership} />
    </Section>
  );
}
function Education() {
  return (
    <Section id="education" title="Education">
      <Rows items={d.education} />
    </Section>
  );
}
function Achievements() {
  return (
    <Section id="achievements" title="Honors & languages">
      <Rows items={d.honors} />
      <Tags text={d.languages.join(", ")} />
    </Section>
  );
}
function Contact() {
  return (
    <Section tinted id="contact" title="Let's build something meaningful">
      <div className="pair">
        <div>
          <Social />
          <br />
          <CV />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            location.href =
              "mailto:" +
              d.social.email +
              "?subject=" +
              encodeURIComponent(String(data.get("Subject"))) +
              "&body=" +
              encodeURIComponent(
                data.get("Message") +
                  "\n\n" +
                  data.get("Name") +
                  " · " +
                  data.get("Email"),
              );
          }}
        >
          {["Name", "Email", "Subject"].map((n) => (
            <label key={n}>
              {n}
              <input
                name={n}
                type={n === "Email" ? "email" : "text"}
                required
              />
            </label>
          ))}
          <label>
            Message
            <textarea name="Message" required rows={4} />
          </label>
          <button className="btn primary">
            Open email draft <ArrowUpRight />
          </button>
        </form>
      </div>
    </Section>
  );
}
function Footer() {
  return (
    <footer className="tinted">
      <div className="wrap flex justify-between items-center">
        <Logo />
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Research />
        <Projects />
        <Skills />
        <Experience />
        <Leadership />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
