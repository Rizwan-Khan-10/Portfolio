import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Page background: faint grid, two slow colour glows and a soft spotlight that follows the mouse.
// Glows are plain radial gradients (no blur filter) and everything moves with transform only,
// so the browser never has to repaint this layer while scrolling.
export default function Backdrop() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 120, damping: 25 });
  const sy = useSpring(y, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - 300);
      y.set(e.clientY - 300);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 75%)",
        }}
      />
      <motion.div
        className="absolute -top-60 -left-60 w-[44rem] h-[44rem] rounded-full will-change-transform"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 26%, transparent), transparent)" }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/4 -right-60 w-[40rem] h-[40rem] rounded-full will-change-transform"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--warm) 16%, transparent), transparent)" }}
        animate={{ x: [0, -50, 0], y: [0, -60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full will-change-transform"
        style={{
          x: sx,
          y: sy,
          background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 16%, transparent), transparent)",
        }}
      />
    </div>
  );
}
