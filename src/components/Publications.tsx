import { publications } from "@/data/publications";
import FadeUp from "@/components/FadeUp";

export default function Publications() {
  return (
    <section id="publications" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <FadeUp>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Publications
          </h2>
        </FadeUp>
        <div className="mt-12 space-y-8">
          {publications.map((pub, i) => (
            <FadeUp key={pub.title} delay={100 + i * 100}>
              <div>
                <h3 className="font-bold text-foreground">
                  {pub.link ? (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
                    >
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  {pub.authors.split("Omar Gutiérrez").map((part, j, arr) =>
                    j < arr.length - 1 ? (
                      <span key={j}>
                        {part}
                        <strong className="text-foreground">
                          Omar Gutiérrez
                        </strong>
                      </span>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </p>
                <p className="mt-1 text-sm text-text-muted">
                  {pub.venue}, {pub.year}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
