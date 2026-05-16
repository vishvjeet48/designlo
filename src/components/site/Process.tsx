import { motion } from "framer-motion";

const steps = [
  { n: "01", t: "Consultation", d: "We listen — to the room, the rituals, and the intentions behind them." },
  { n: "02", t: "Moodboarding", d: "Material samples, references and palettes assembled by hand." },
  { n: "03", t: "Planning", d: "Spatial plans drawn around how you actually live." },
  { n: "04", t: "3D Visualization", d: "Quiet, photoreal renders to feel the space before we build." },
  { n: "05", t: "Execution", d: "On-site coordination with trusted craftspeople." },
  { n: "06", t: "Final Styling", d: "The last layer — objects, light, and small, considered details." },
];

export function Process() {
  return (
    <section id="process" className="relative py-32 lg:py-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Our Process
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-balance">
            A slow, six-step{" "}
            <span className="italic text-clay">conversation.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-8 h-px bg-border hidden lg:block" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-y-14 gap-x-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="relative z-10 mb-6 grid place-items-center h-4 w-4 rounded-full bg-background border border-foreground">
                  <div className="h-1.5 w-1.5 rounded-full bg-clay" />
                </div>
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {s.n}
                </div>
                <h3 className="mt-2 font-serif text-2xl">{s.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {s.d}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
