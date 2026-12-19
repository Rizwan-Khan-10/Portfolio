import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { FaGithub, FaExternalLinkAlt, FaCheckCircle, FaTimes, FaInfoCircle, FaArrowLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import projectData from '../assets/index';
import useSeo from '../useSeo';
import { SITE } from '../config';
import { StatusBadge, ProjectLogo, ImagePlaceholder } from '../components/ProjectBits';

const LABELS = { db: 'Database', library: 'Libraries', tools: 'Tools' };
const EASE = [0.22, 1, 0.36, 1];

const rise = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: d, duration: 0.6, ease: EASE },
});

export default function Project() {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('id');
  const [index, setIndex] = useState(0);
  const [modal, setModal] = useState(false);
  const navigate = useNavigate();

  const project = projectData.find((p) => p.id === projectId);
  const back = () => navigate('/', { state: { scrollTo: 'projects' } });
  const count = project?.img.length || 0;

  const techList = project?.techStack ? Object.values(project.techStack).flat().filter(Boolean) : [];
  useSeo({
    title: project ? `${project.name} | Rizwan Khan` : 'Project not found | Rizwan Khan',
    description: project ? project.description.slice(0, 200) : SITE.description,
    path: project ? `/project?id=${project.id}` : '/',
    image: project?.img[0] ? new URL(project.img[0], window.location.origin).href : undefined,
    jsonLd: project && {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.name,
      description: project.description,
      url: `${SITE.url}/project?id=${project.id}`,
      keywords: techList.join(', '),
      author: { '@type': 'Person', name: SITE.name, url: SITE.url },
      ...(project.links?.liveUrl ? { sameAs: project.links.liveUrl } : {}),
    },
  });

  useEffect(() => {
    if (!modal) return;
    const onKey = (e) => e.key === 'Escape' && setModal(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  if (!project) {
    return (
      <div className="min-h-screen grid place-items-center px-6 text-center">
        <div>
          <h1 className="font-display text-4xl font-bold">Project not found</h1>
          <p className="mt-3 text-muted">This project does not exist or the link is wrong.</p>
          <button onClick={back} className="mt-6 px-6 py-3 rounded-xl bg-accent text-accent-ink font-semibold">Back to all projects</button>
        </div>
      </div>
    );
  }

  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const hasLinks = project.links?.github || project.links?.liveUrl;

  return (
    <div className="relative min-h-screen text-ink px-6 md:px-10 pt-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <motion.button
          {...rise(0)}
          onClick={back}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-line bg-surface/80 backdrop-blur text-sm font-medium hover:border-accent transition"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> All projects
        </motion.button>

        <div className="mt-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-start">
          {/* gallery */}
          <motion.div {...rise(0.1)}>
            <div className="relative rounded-2xl border border-line bg-surface overflow-hidden">
              {count > 0 ? (
                <>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={index}
                      src={project.img[index]}
                      alt={`${project.name} screenshot ${index + 1} of ${count}`}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => setModal(true)}
                      className="w-full aspect-[16/10] object-contain cursor-zoom-in bg-bg"
                    />
                  </AnimatePresence>
                  {count > 1 && (
                    <>
                      <button onClick={prev} aria-label="Previous screenshot" className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-black/50 hover:bg-black/75 text-white transition"><FaChevronLeft /></button>
                      <button onClick={next} aria-label="Next screenshot" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-black/50 hover:bg-black/75 text-white transition"><FaChevronRight /></button>
                    </>
                  )}
                </>
              ) : (
                <ImagePlaceholder project={project} className="aspect-[16/10]" />
              )}
            </div>

            {count > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {project.img.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Show screenshot ${i + 1}`}
                    className={`shrink-0 w-24 aspect-[16/10] rounded-lg overflow-hidden border-2 transition ${i === index ? 'border-accent' : 'border-line opacity-60 hover:opacity-100'}`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* info */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-8">
            <motion.div {...rise(0.15)} className="flex items-center gap-4">
              <ProjectLogo project={project} size="lg" />
              <div>
                <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-tight">{project.name}</h1>
              </div>
            </motion.div>

            <motion.div {...rise(0.2)} className="flex flex-wrap items-center gap-2">
              <StatusBadge status={project.status} />
              {project.category && (
                <span className="px-2.5 py-1 rounded-full border border-line text-xs font-semibold text-muted">{project.category}</span>
              )}
            </motion.div>

            <motion.p {...rise(0.25)} className="text-lg leading-relaxed text-muted">{project.description}</motion.p>

            {project.note && (
              <motion.div {...rise(0.3)} className="flex gap-3 items-start text-sm p-4 rounded-xl border border-line bg-surface/80">
                <FaInfoCircle className="mt-0.5 shrink-0 text-accent" />
                <span>{project.note}</span>
              </motion.div>
            )}

            {hasLinks && (
              <motion.div {...rise(0.35)} className="flex flex-wrap gap-3">
                {project.links.liveUrl && (
                  <a href={project.links.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-ink font-semibold shadow-lg shadow-accent/25 hover:-translate-y-0.5 transition">
                    <FaExternalLinkAlt className="text-sm" /> Visit live site
                  </a>
                )}
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-xl border border-line bg-surface/80 font-semibold hover:border-accent hover:-translate-y-0.5 transition">
                    <FaGithub /> Source code
                  </a>
                )}
              </motion.div>
            )}
          </div>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          {project.techStack && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: EASE }}
              className="p-6 md:p-8 rounded-2xl border border-line bg-surface/80 backdrop-blur"
            >
              <h2 className="font-display text-2xl font-bold mb-6">Tech stack</h2>
              <div className="flex flex-col gap-5">
                {Object.entries(project.techStack).map(([category, items]) => (
                  <div key={category}>
                    <h3 className="text-sm font-semibold text-muted mb-2">{LABELS[category] || category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(items) ? items : [items]).map((item) => (
                        <span key={item} className="px-3 py-1 rounded-full border border-line bg-bg/60 text-sm font-medium">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {project.features && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="p-6 md:p-8 rounded-2xl border border-line bg-surface/80 backdrop-blur"
            >
              <h2 className="font-display text-2xl font-bold mb-6">Key features</h2>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{ show: { transition: { staggerChildren: 0.06 } } }}
                className="space-y-3"
              >
                {project.features.map((f) => (
                  <motion.li
                    key={f}
                    variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                    className="flex items-start gap-3"
                  >
                    <FaCheckCircle className="text-accent mt-1 shrink-0" />
                    <span>{f}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.section>
          )}
        </div>
      </div>

      <AnimatePresence>
        {modal && count > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4"
            onClick={() => setModal(false)}
          >
            <button onClick={() => setModal(false)} aria-label="Close" className="absolute top-4 right-4 w-10 h-10 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 text-white"><FaTimes /></button>
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              src={project.img[index]}
              alt={`${project.name} full size`}
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
