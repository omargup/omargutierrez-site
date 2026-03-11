import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          About
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
          {profile.bio}
        </p>
      </div>
    </section>
  );
}
