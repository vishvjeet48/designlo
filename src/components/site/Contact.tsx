import { useState } from "react";
import { ArrowRight } from "lucide-react";

function Field({ label, type = "text", as = "input" }: { label: string; type?: string; as?: "input" | "textarea" | "select"; }) {
  const [val, setVal] = useState("");
  const focused = val.length > 0;
  const baseCls = "peer w-full bg-transparent border-0 border-b border-border focus:border-foreground outline-none pt-7 pb-3 text-base transition-colors";
  return (
    <label className="relative block">
      <span
        className={`absolute left-0 transition-all duration-300 pointer-events-none text-muted-foreground ${
          focused ? "top-1 text-[10px] uppercase tracking-[0.25em]" : "top-7 text-base"
        } peer-focus:top-1 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.25em]`}
      >
        {label}
      </span>
      {as === "textarea" ? (
        <textarea
          rows={3}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={baseCls + " resize-none"}
        />
      ) : as === "select" ? (
        <select
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={baseCls + " appearance-none"}
        >
          <option value="" />
          <option>Residential</option>
          <option>Commercial</option>
          <option>Renovation</option>
          <option>Styling Only</option>
        </select>
      ) : (
        <input
          type={type}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={baseCls}
        />
      )}
    </label>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative py-32 lg:py-44 bg-secondary/40 overflow-hidden">
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-clay/20 blur-3xl" />
      <div className="absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Begin a Project
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-balance leading-[1.05]">
            Let’s shape a space that{" "}
            <span className="italic text-clay">feels like home.</span>
          </h2>
          <p className="mt-8 text-muted-foreground max-w-md leading-relaxed">
            Tell us a little about your space and intentions. We respond within
            two working days with a short proposal and next steps.
          </p>
          <div className="mt-12 space-y-4 text-sm">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Studio</div>
              <div className="mt-1">Rua das Flores 22, 1200 Lisboa</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Email</div>
              <div className="mt-1">hello@thedesignstory.studio</div>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-2"
        >
          <Field label="Your name" />
          <Field label="Email address" type="email" />
          <Field label="Project type" as="select" />
          <Field label="Approximate budget" />
          <Field label="Tell us about the space" as="textarea" />
          <button
            type="submit"
            className="mt-8 group inline-flex items-center gap-3 bg-foreground text-background rounded-full pl-6 pr-2 py-2 text-sm hover:bg-clay transition-colors duration-500"
          >
            Send Inquiry
            <span className="grid place-items-center h-9 w-9 rounded-full bg-background/10 group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={16} />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
