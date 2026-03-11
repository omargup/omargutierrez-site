import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Contact
        </h2>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-text-secondary">
          Feel free to reach out if you&apos;d like to collaborate, discuss
          research, or just say hello.
        </p>
        <div className="mt-8 flex flex-wrap gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="text-sm font-medium text-foreground underline underline-offset-4 rounded-sm transition-colors hover:text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-text-muted rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
          >
            GitHub
          </a>
          <a
            href={profile.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-text-muted rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
          >
            Google Scholar
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-text-muted rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
