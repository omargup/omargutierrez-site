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
        <a
          href="/files/cv.pdf"
          download
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
        >
          Download CV
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </a>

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
