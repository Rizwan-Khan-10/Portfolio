import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaGithub, FaLinkedin, FaCheck, FaEnvelope } from "react-icons/fa";
import { SITE } from "../config";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "./SectionHeading";

const field =
  "w-full px-4 py-3 rounded-xl border border-line bg-bg/60 placeholder:text-muted/70 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 transition";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const id = import.meta.env.VITE_FORMSPREE_ID;
    if (!id) {
      setError("The contact form is not set up yet. Please email me at " + SITE.email + " instead.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${id}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setError("Your message could not be sent. Check your connection and try again.");
      setStatus("error");
    }
  };

  const links = [
    { name: "Email", handle: SITE.email, href: `mailto:${SITE.email}`, Icon: FaEnvelope, external: false },
    { name: "GitHub", handle: "Rizwan-Khan-10", href: "https://github.com/Rizwan-Khan-10", Icon: FaGithub },
    { name: "LinkedIn", handle: "rizwan-khan", href: "https://linkedin.com/in/rizwan-khan-504b09339", Icon: FaLinkedin },
  ];

  return (
    <section id="contact" className="px-6 md:px-10 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Contact" sub="Have a website or web app in mind? Tell me what you need and I will reply with how I can help." />

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
          <div className="flex flex-col gap-3">
            {links.map(({ name, handle, href, Icon, external = true }, i) => (
              <motion.a
                key={name}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group flex items-center gap-4 p-4 rounded-2xl border border-line bg-surface/80 backdrop-blur hover:border-accent hover:translate-x-1 transition"
              >
                <span className="w-12 h-12 grid place-items-center rounded-xl bg-line/60 text-2xl group-hover:bg-accent group-hover:text-accent-ink transition-colors"><Icon /></span>
                <span className="grow">
                  <span className="block font-semibold">{name}</span>
                  <span className="block text-sm text-muted">{handle}</span>
                </span>
                <FiArrowUpRight className="text-xl text-muted group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
              </motion.a>
            ))}
          </div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col gap-5 p-6 md:p-8 rounded-2xl border border-line bg-surface/80 backdrop-blur overflow-hidden"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Name
                <input id="name" name="name" type="text" autoComplete="name" required placeholder="Your full name" className={field} />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Email
                <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={field} />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Message
              <textarea id="message" name="message" rows="5" required placeholder="What do you want to build?" className={`${field} resize-none`} />
            </label>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-7 py-3 rounded-xl bg-accent text-accent-ink font-semibold shadow-lg shadow-accent/25 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0 transition"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
              <AnimatePresence mode="wait">
                {status === "error" && (
                  <motion.p key="err" role="alert" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-sm text-red-500">
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {status === "sent" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 grid place-items-center bg-surface/95 backdrop-blur text-center p-6"
                >
                  <div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
                      className="w-16 h-16 mx-auto grid place-items-center rounded-full bg-green-500 text-white text-2xl"
                    >
                      <FaCheck />
                    </motion.div>
                    <p className="mt-5 font-display text-2xl font-bold">Message sent</p>
                    <p className="mt-1 text-muted">Thanks for reaching out. I will reply soon.</p>
                    <button type="button" onClick={() => setStatus("idle")} className="mt-5 text-sm font-semibold text-accent hover:underline">
                      Send another message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
