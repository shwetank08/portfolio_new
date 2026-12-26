import { profile } from "../data/profile";

/** React 19 hoists <title>/<meta> into <head> automatically. */
export default function Seo({ title, description }: { title?: string; description?: string }) {
  const full = title ? `${title} · ${profile.name}` : `${profile.name}: ${profile.role}`;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description ?? profile.intro} />
    </>
  );
}
