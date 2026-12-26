import { Link } from "react-router";
import type { ReactNode } from "react";

/** Outlined pill that inverts on hover. Internal routes use <Link>, others <a>. */
export default function PillLink({ to, children, solid, download }: { to: string; children: ReactNode; solid?: boolean; download?: boolean }) {
  const cls = `group inline-flex items-center gap-3 rounded-full border px-6 py-3 font-mono text-xs tracking-widest uppercase transition-colors ${
    solid ? "border-white bg-white text-black hover:bg-transparent hover:text-white" : "border-white/30 text-white hover:bg-white hover:text-black"
  }`;
  const external = /^(https?:|mailto:)/.test(to);
  if (external || download)
    return (
      <a href={to} className={cls} download={download} {...(to.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
        {children}
      </a>
    );
  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  );
}
