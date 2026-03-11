import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-text-secondary">
          {profile.bio}
        </p>
      </div>
    </section>
  );
}
