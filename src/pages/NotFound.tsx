import PillLink from "../components/PillLink";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-start justify-center px-5 sm:px-10">
      <Seo title="Page not found" />
      <p className="label mb-6">(404) — Lost in latent space</p>
      <h1 className="text-[22vw] leading-none font-bold tracking-tighter sm:text-[16vw]">404</h1>
      <p className="mt-4 mb-10 max-w-md text-lg text-zinc-400">This page hallucinated. It doesn't exist, but the rest of the site does.</p>
      <PillLink to="/" solid>← Back to index</PillLink>
    </div>
  );
}
