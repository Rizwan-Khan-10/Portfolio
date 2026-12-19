import { useEffect, useState, useRef } from "react";
import { motion, animate, useInView } from "motion/react";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { RESUME } from "../config";
import avatar from "../assets/avatar.webp";
import projectData from "../assets/index";
import { allSkills, skillByName } from "./skillsData";
import SkillIcon from "./SkillIcon";

const EASE = [0.22, 1, 0.36, 1];

// name letters rise one by one out of a mask
function Letters({ text, delay = 0 }) {
  return (
    <span aria-label={text} className="block">
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ delay: delay + i * 0.045, duration: 0.8, ease: EASE }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function CountUp({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

const OUTER = ["React", "Next.js", "TypeScript", "Node.js", "Tailwind", "MongoDB", "PostgreSQL", "Docker"];
const INNER = ["JavaScript", "HTML", "CSS", "Git"];

function Ring({ names, radius, duration, reverse, border }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      {border && <div className="absolute rounded-full border border-dashed border-line" style={{ width: `calc(${radius} * 2)`, height: `calc(${radius} * 2)` }} />}
      <div className={`absolute inset-0 ${reverse ? "orbit-rev" : "orbit"}`} style={{ "--d": duration }}>
        {names.map((name, i) => {
          const angle = (360 / names.length) * i;
          return (
            <div key={name} className="absolute top-1/2 left-1/2 w-0 h-0" style={{ transform: `rotate(${angle}deg) translateX(${radius}) rotate(${-angle}deg)` }}>
              <div className={`${reverse ? "orbit" : "orbit-rev"} -translate-x-1/2 -translate-y-1/2`} style={{ "--d": duration }}>
                <div title={name} className="w-11 h-11 md:w-12 md:h-12 grid place-items-center rounded-xl bg-surface border border-line shadow-md text-2xl md:text-[1.7rem]">
                  <SkillIcon skill={skillByName[name]} className="w-6 h-6 md:w-7 md:h-7" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Orbit() {
  const size = "min(86vw, 440px)";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: EASE }}
      className="orbit-wrap relative mx-auto overflow-hidden"
      style={{ width: size, height: size }}
    >
      <Ring names={OUTER} radius={`calc(${size} / 2 - 36px)`} duration="60s" border />
      <Ring names={INNER} radius={`calc(${size} * 0.33)`} duration="45s" reverse border />
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative w-[44%] aspect-square">
          <div className="absolute -inset-3 rounded-full bg-accent/30 blur-2xl" />
          <img src={avatar} alt="Rizwan Khan" className="relative w-full h-full rounded-full object-cover border-4 border-surface shadow-xl" />
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const live = projectData.filter((p) => p.status === "live").length;
  const stats = [
    { n: projectData.length, label: "Projects built" },
    { n: live, label: "Live websites" },
    { n: allSkills.length, label: "Technologies" },
  ];

  const fade = (d) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.7, ease: EASE } });

  return (
    <section id="about" className="min-h-screen px-6 md:px-10 pt-28 pb-16 flex items-center">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-8 items-center">
        <div>
          <motion.div {...fade(0)} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 backdrop-blur px-4 py-1.5 text-sm text-muted">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            Open to freelance projects
          </motion.div>

          <h1 className="font-display font-extrabold tracking-tighter leading-[0.92] text-[clamp(3.6rem,12vw,8.5rem)] mt-6">
            <Letters text="Rizwan" delay={0.2} />
            <Letters text="Khan" delay={0.45} />
          </h1>

          <motion.p {...fade(0.9)} className="mt-6 text-xl md:text-2xl font-medium">
            Full stack developer
          </motion.p>
          <motion.p {...fade(1.0)} className="mt-3 max-w-lg text-muted text-base md:text-lg leading-relaxed">
            I build fast, responsive websites and web apps with React, Next.js and Node.js. Final-year IT student, freelancing full-time and co-founder of Honesty Software.
          </motion.p>

          <motion.div {...fade(1.1)} className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="group relative overflow-hidden px-6 py-3 rounded-xl bg-accent text-accent-ink font-semibold shadow-lg shadow-accent/30 hover:-translate-y-0.5 transition-transform"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <span className="relative">View projects</span>
            </button>
            <a
              href={RESUME.url}
              download={RESUME.downloadName}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-line bg-surface/70 backdrop-blur font-semibold hover:border-accent hover:-translate-y-0.5 transition"
            >
              <FaDownload className="text-sm" /> Resume
            </a>
            <div className="flex items-center gap-1 ml-1 text-2xl">
              <a href="https://github.com/Rizwan-Khan-10" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 rounded-xl text-muted hover:text-ink hover:bg-line/60 hover:-translate-y-0.5 transition"><FaGithub /></a>
              <a href="https://linkedin.com/in/rizwan-khan-504b09339" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-xl text-muted hover:text-accent hover:bg-line/60 hover:-translate-y-0.5 transition"><FaLinkedin /></a>
            </div>
          </motion.div>

          <motion.dl {...fade(1.25)} className="mt-12 flex gap-10 sm:gap-14 border-t border-line pt-6 max-w-lg">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-bold"><CountUp to={s.n} /></dd>
                <p className="text-sm text-muted mt-1" aria-hidden>{s.label}</p>
              </div>
            ))}
          </motion.dl>
        </div>

        <Orbit />
      </div>
    </section>
  );
}
