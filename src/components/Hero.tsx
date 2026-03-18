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

      {/* Role */}
      <p className="mt-5 text-center text-lg text-text-secondary">
        {profile.role}
      </p>

      {/* Bio */}
      <p className="mt-3 max-w-xl text-center text-base leading-relaxed text-text-muted">
        {profile.bio}
      </p>
    </section>
  );
}
