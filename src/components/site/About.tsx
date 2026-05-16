import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import about from "@/assets/about.jpg";
import bedroom from "@/assets/project-bedroom.jpg";

const stats = [
  { value: 184, label: "Projects Completed", suffix: "+" },
  { value: 96, label: "Happy Clients", suffix: "" },
  { value: 11, label: "Years Crafting Spaces", suffix: "" },
];

export function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section id="about" className="relative py-32 lg:py-44 bg-gradient-warm">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Image collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md shadow-lift">
              <img
                src={about}
                alt="Studio founder portrait"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-12 -right-6 lg:-right-16 w-48 lg:w-64 aspect-[3/4] overflow-hidden rounded-md shadow-lift border-8 border-background">
              <img
                src={bedroom}
                alt="Detail of a minimalist bedroom interior"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -top-6 -left-4 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
          </div>

          {/* Text */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              The Studio
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
              A quiet practice in
              <span className="italic text-clay"> material honesty</span> and
              slow design.
            </h2>
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed max-w-xl">
              <p>
                Founded in a small studio overlooking the harbour, our practice
                draws from Scandinavian restraint and Japanese wabi-sabi —
                spaces shaped by light, texture and the people who live in them.
              </p>
              <p>
                We believe the best interiors are not decorated, but discovered:
                a slow conversation between architecture, material, and
                everyday rituals.
              </p>
            </div>

            <div ref={ref} className="mt-14 grid grid-cols-3 gap-6 lg:gap-10 border-t border-border pt-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-4xl lg:text-5xl text-foreground">
                    {inView ? (
                      <CountUp end={s.value} duration={2.4} suffix={s.suffix} />
                    ) : (
                      `0${s.suffix}`
                    )}
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground leading-snug">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
