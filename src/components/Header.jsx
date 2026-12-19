import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { FaBars, FaTimes, FaMoon, FaSun, FaDownload } from "react-icons/fa";
import useThemeStore from "../store/theme";
import { RESUME } from "../config";

const links = [
  { id: "about", name: "About" },
  { id: "projects", name: "Projects" },
  { id: "skills", name: "Skills" },
  { id: "contact", name: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  const { isDark, toggleTheme } = useThemeStore();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  // highlight the link of the section that is in the middle of the screen
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id) => {
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), wasOpen ? 250 : 0);
  };

  const themeBtn = (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-10 h-10 grid place-items-center rounded-xl text-lg hover:bg-line/60 transition-colors"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.25 }}
          className="block"
        >
          {isDark ? <FaSun /> : <FaMoon />}
        </motion.span>
      </AnimatePresence>
    </button>
  );

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left z-[60]" />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 inset-x-0 z-50 flex justify-center px-3"
      >
        <nav className="w-full max-w-3xl rounded-2xl border border-line bg-surface/75 backdrop-blur-xl shadow-lg shadow-black/5">
          <div className="flex items-center justify-between gap-2 px-3 py-2">
            <button onClick={() => go("about")} className="flex items-center gap-2.5 pl-1 font-display font-bold text-lg">
              <span className="w-9 h-9 grid place-items-center rounded-xl bg-accent text-accent-ink text-sm">RK</span>
              <span className="hidden sm:block">Rizwan Khan</span>
            </button>

            <div className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors ${active === l.id ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-line/70"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{l.name}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <a
                href={RESUME.url}
                download={RESUME.downloadName}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-accent-ink text-sm font-semibold hover:brightness-110 transition"
              >
                <FaDownload className="text-xs" /> Resume
              </a>
              {themeBtn}
              <button
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="md:hidden w-10 h-10 grid place-items-center rounded-xl hover:bg-line/60 text-lg"
              >
                {open ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="md:hidden overflow-hidden"
              >
                <div className="px-3 pb-3 pt-1 flex flex-col gap-1 border-t border-line">
                  {links.map((l, i) => (
                    <motion.button
                      key={l.id}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => go(l.id)}
                      className={`text-left px-4 py-3 rounded-xl font-medium ${active === l.id ? "bg-line/70" : "hover:bg-line/40"}`}
                    >
                      {l.name}
                    </motion.button>
                  ))}
                  <a
                    href={RESUME.url}
                    download={RESUME.downloadName}
                    className="mt-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent text-accent-ink font-semibold"
                  >
                    <FaDownload className="text-xs" /> Download resume
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>
    </>
  );
}
