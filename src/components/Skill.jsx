import { motion } from "motion/react";
import { skillGroups } from "./skillsData";
import SkillIcon from "./SkillIcon";
import SectionHeading from "./SectionHeading";

export default function Skills() {
    return (
        <section id="skills" className="px-6 md:px-10 py-20">
            <div className="max-w-6xl mx-auto">
                <SectionHeading title="Skills" sub="The tools I use day to day, from the screen the visitor sees to the server and database behind it." />

                <div>
                    {skillGroups.map((group) => (
                        <div key={group.id} className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-10 py-8 border-t border-line first:border-t-0 first:pt-0">
                            <motion.h3
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="font-display text-2xl font-bold"
                            >
                                {group.label}
                            </motion.h3>

                            <motion.ul
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: "-40px" }}
                                variants={{ show: { transition: { staggerChildren: 0.06 } } }}
                                className="flex flex-wrap gap-3"
                            >
                                {group.items.map((skill) => (
                                    <motion.li
                                        key={skill.name}
                                        variants={{
                                            hidden: { opacity: 0, scale: 0.7, y: 12 },
                                            show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 18 } },
                                        }}
                                        whileHover={{ y: -4, scale: 1.05 }}
                                        className="flex items-center gap-3 pl-3 pr-5 py-2.5 rounded-xl border border-line bg-surface/80 backdrop-blur shadow-sm hover:border-accent hover:shadow-lg hover:shadow-accent/10 transition-colors cursor-default"
                                    >
                                        <SkillIcon skill={skill} className="w-7 h-7 text-3xl" />
                                        <span className="font-medium">{skill.name}</span>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
