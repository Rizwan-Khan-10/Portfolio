import { motion } from "motion/react";

export default function SectionHeading({ title, sub }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="overflow-hidden pb-1">
        <motion.h2
          initial={{ y: "105%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl md:text-6xl font-bold tracking-tight"
        >
          {title}
        </motion.h2>
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="origin-left h-px w-full bg-line mt-4"
      />
      {sub && <p className="mt-4 max-w-xl text-muted text-base md:text-lg">{sub}</p>}
    </div>
  );
}
