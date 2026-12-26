import { motion } from "motion/react";

/** Big masked headline used at the top of inner pages. */
export default function PageHeader({ index, label, title, sub }: { index: string; label: string; title: string; sub?: string }) {
  return (
    <header className="px-5 pt-36 pb-16 sm:px-10 sm:pt-44">
      <p className="label mb-6">({index}) — {label}</p>
      <h1 className="overflow-hidden text-[16vw] leading-[0.9] font-bold tracking-tighter sm:text-[10vw]">
        <motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          {title}
        </motion.span>
      </h1>
      {sub && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-8 max-w-xl text-lg text-zinc-400">
          {sub}
        </motion.p>
      )}
    </header>
  );
}
