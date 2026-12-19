import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { FiArrowUpRight } from 'react-icons/fi';
import projectData from '../assets/index';
import SectionHeading from './SectionHeading';
import { StatusBadge, ProjectLogo, ImagePlaceholder } from './ProjectBits';
import { techTags } from './projectUtils';

const LIMIT = 6;
const GRID = 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6';

function Card({ project, index }) {
    const ref = useRef(null);
    const { shown, extra } = techTags(project, 4);
    const count = project.img.length;
    const [hovered, setHovered] = useState(false);
    const [slide, setSlide] = useState(0);

    // while the mouse is on the card, flip through the screenshots
    useEffect(() => {
        if (!hovered || count < 2) return;
        const t = setInterval(() => setSlide((v) => (v + 1) % count), 1200);
        return () => clearInterval(t);
    }, [hovered, count]);

    const onEnter = () => {
        project.img.forEach((src) => { new Image().src = src; });
        setSlide((v) => (count > 1 ? (v + 1) % count : v));
        setHovered(true);
    };
    const onLeave = () => { setHovered(false); setSlide(0); };

    // spotlight follows the mouse inside the card
    const onMove = (e) => {
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
        ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    return (
        <motion.article
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
            onMouseMove={onMove}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            className="group relative flex flex-col rounded-2xl border border-line bg-surface overflow-hidden transition-[border-color,transform,box-shadow] duration-300 hover:border-accent/60 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/10"
        >
            <Link
                to={`/project?id=${project.id}`}
                aria-label={`${project.name}: view details`}
                className="absolute inset-0 z-20 rounded-2xl"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)' }}
            />

            <div className="relative overflow-hidden border-b border-line aspect-[16/10] bg-bg">
                {count > 0 ? (
                    <AnimatePresence initial={false}>
                        <motion.img
                            key={slide}
                            src={project.img[slide]}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                    </AnimatePresence>
                ) : (
                    <ImagePlaceholder project={project} className="h-full" />
                )}
                <div className="absolute top-3 left-3 z-10"><StatusBadge status={project.status} /></div>
                <span className="absolute top-3 right-3 z-10 w-9 h-9 grid place-items-center rounded-full bg-accent text-accent-ink opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition duration-300">
                    <FiArrowUpRight className="text-lg" />
                </span>
                {count > 1 && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 px-2 py-1 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        {project.img.map((_, n) => (
                            <span key={n} className={`h-1.5 rounded-full transition-all duration-300 ${n === slide ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`} />
                        ))}
                    </div>
                )}
            </div>

            <div className="relative p-5 flex flex-col gap-3 grow">
                <div className="flex items-center gap-3">
                    <ProjectLogo project={project} />
                    <div className="min-w-0">
                        <h3 className="font-display text-xl font-bold leading-tight">{project.name}</h3>
                        <p className="text-sm text-muted">{project.category}</p>
                    </div>
                </div>

                <p className="text-sm leading-relaxed text-muted line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                    {shown.map((t) => (
                        <span key={t} className="px-2.5 py-0.5 rounded-full border border-line text-xs font-medium">{t}</span>
                    ))}
                    {extra > 0 && <span className="px-1.5 py-0.5 text-xs text-muted">+{extra}</span>}
                </div>
            </div>
        </motion.article>
    );
}

export default function Project() {
    const [filter, setFilter] = useState('All');
    const categories = useMemo(() => ['All', ...new Set(projectData.map((p) => p.category))], []);
    const [expanded, setExpanded] = useState(false);
    const filtered = filter === 'All' ? projectData : projectData.filter((p) => p.category === filter);
    const canCollapse = filter === 'All' && filtered.length > LIMIT;
    const first = canCollapse ? filtered.slice(0, LIMIT) : filtered;
    const rest = canCollapse ? filtered.slice(LIMIT) : [];
    const toggle = () => {
        if (expanded) document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        setExpanded(!expanded);
    };

    return (
        <section id="projects" className="px-6 md:px-10 py-20">
            <div className="max-w-6xl mx-auto">
                <SectionHeading title="Projects" sub="Client websites, college projects and things I build for myself. Newest first." />

                <div className="flex gap-2 mb-10 overflow-x-auto md:flex-wrap -mx-6 px-6 md:mx-0 md:px-0 pb-1 [scrollbar-width:none]" role="tablist" aria-label="Filter projects">
                    {categories.map((c) => (
                        <button
                            key={c}
                            role="tab"
                            aria-selected={filter === c}
                            onClick={() => setFilter(c)}
                            className={`relative shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium border transition-colors ${filter === c ? 'border-transparent text-accent-ink' : 'border-line text-muted hover:text-ink hover:border-accent/60'}`}
                        >
                            {filter === c && (
                                <motion.span
                                    layoutId="filter-pill"
                                    className="absolute inset-0 rounded-full bg-accent"
                                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                />
                            )}
                            <span className="relative">{c}</span>
                        </button>
                    ))}
                </div>

                <div key={filter} className={GRID}>
                    {first.map((p, i) => (
                        <Card key={p.id} project={p} index={i} />
                    ))}
                </div>

                <AnimatePresence initial={false}>
                    {canCollapse && expanded && (
                        <motion.div
                            key="more"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden -mx-3 px-3 -mb-3 pb-3"
                        >
                            <div className={`${GRID} pt-6`}>
                                {rest.map((p, i) => (
                                    <Card key={p.id} project={p} index={i} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {canCollapse && (
                    <div className="mt-10 flex justify-center">
                        <button
                            onClick={toggle}
                            className="px-6 py-3 rounded-xl border border-line bg-surface/80 font-semibold hover:border-accent hover:-translate-y-0.5 transition"
                        >
                            {expanded ? 'Show fewer projects' : `Show all ${filtered.length} projects`}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
