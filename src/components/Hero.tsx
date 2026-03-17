import Image from "next/image";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6">
      {/* Photo */}
      <div className="h-44 w-44 overflow-hidden rounded-full bg-surface md:h-52 md:w-52">
        <Image
          src="/omar-gutierrez.png"
          alt="Omar Gutiérrez portrait"
          width={208}
          height={208}
          className="h-full w-full object-cover"
          priority
        />
      </div>

      {/* Name */}
      <h1 className="mt-10 text-center text-5xl font-bold tracking-tight text-foreground md:text-6xl">
        {profile.name}
      </h1>

      {/* Tagline */}
      <p className="mt-5 max-w-md text-center text-lg leading-relaxed text-text-secondary">
        {profile.role}
      </p>

      {/* Links */}
      <div className="mt-8 flex flex-wrap justify-center gap-6">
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
        <a
          href={`mailto:${profile.email}`}
          className="text-sm font-medium text-text-muted rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
        >
          Email
        </a>
      </div>
    </section>
  );
}
