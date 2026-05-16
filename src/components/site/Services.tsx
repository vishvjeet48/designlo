import { Sofa, LayoutGrid, Lamp, Hammer, Sparkles, Building2 } from "lucide-react";

const services = [
  { icon: Sofa, title: "Interior Design", desc: "Full residential design, from concept to final styling." },
  { icon: LayoutGrid, title: "Space Planning", desc: "Considered layouts that follow how you actually live." },
  { icon: Sparkles, title: "Furniture Styling", desc: "Curated pieces sourced from artisans and ateliers." },
  { icon: Hammer, title: "Renovation", desc: "Architectural reworks with careful, lasting craft." },
  { icon: Lamp, title: "Lighting Design", desc: "Layered light schemes for warmth and atmosphere." },
  { icon: Building2, title: "Commercial Design", desc: "Retail, hospitality and workspace interiors." },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 lg:py-44 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Services
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-balance">
            A practice built around the{" "}
            <span className="italic text-clay">whole space.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-md overflow-hidden">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative bg-background p-10 lg:p-12 transition-colors duration-700 hover:bg-card"
            >
              <div className="flex items-start justify-between">
                <s.icon className="text-clay" size={28} strokeWidth={1.2} />
                <span className="text-xs text-muted-foreground tabular-nums">
                  0{services.indexOf(s) + 1}
                </span>
              </div>
              <h3 className="mt-12 font-serif text-2xl lg:text-3xl">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xs">
                {s.desc}
              </p>
              <div className="mt-10 h-px w-8 bg-foreground/40 group-hover:w-20 transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
