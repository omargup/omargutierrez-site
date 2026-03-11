import { education } from "@/data/education";
import { experience } from "@/data/experience";

export default function About() {
  return (
    <section id="about" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          About
        </h2>

        {/* Education */}
        <div className="mt-12">
          <h3 className="text-lg font-bold text-foreground">Education</h3>
          <div className="mt-6 space-y-8">
            {education.map((item) => (
              <div key={item.degree} className="border-l-2 border-border pl-6">
                <p className="text-sm text-text-muted">{item.period}</p>
                <h4 className="mt-1 font-bold text-foreground">
                  {item.degree}
                </h4>
                <p className="text-text-secondary">{item.institution}</p>
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mt-16">
          <h3 className="text-lg font-bold text-foreground">Experience</h3>
          <div className="mt-6 space-y-8">
            {experience.map((item) => (
              <div key={item.title} className="border-l-2 border-border pl-6">
                <p className="text-sm text-text-muted">{item.period}</p>
                <h4 className="mt-1 font-bold text-foreground">{item.title}</h4>
                <p className="text-text-secondary">{item.organization}</p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
