import { courses } from "@/data/teaching";
import FadeUp from "@/components/FadeUp";

export default function Teaching() {
  return (
    <section id="teaching" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <FadeUp>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Teaching
          </h2>
        </FadeUp>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {courses.map((course, i) => (
            <FadeUp key={course.title} delay={100 + i * 100}>
              <div className="h-full rounded-lg border border-border bg-surface p-6 transition hover:border-neutral-300">
                <h3 className="font-bold text-foreground">{course.title}</h3>
                <p className="mt-1 text-sm text-text-muted">
                  {course.role} &middot; {course.period}
                </p>
                <p className="mt-1 text-sm text-text-muted">
                  {course.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {course.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
