import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Header, About, Skill, Project, Contact } from "../components/index";
import useSeo from "../useSeo";
import { SITE } from "../config";

export default function App() {
  const location = useLocation();
  useSeo({ title: SITE.title, description: SITE.description, path: "/" });

  // coming back from a project page: jump to the section we left
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) setTimeout(() => document.getElementById(target)?.scrollIntoView(), 120);
  }, [location.state]);

  return (
    <div className="relative w-full min-h-screen text-ink">
      <Header />
      <main>
        <About />
        <Project />
        <Skill />
        <Contact />
      </main>
      <footer className="px-6 md:px-10 pb-10">
        <div className="max-w-6xl mx-auto border-t border-line pt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} Rizwan Khan</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-accent transition-colors">
            Back to top
          </button>
        </div>
      </footer>
    </div>
  );
}
