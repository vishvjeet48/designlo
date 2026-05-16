import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Sunlit minimalist interior with arched window, travertine table and boucle armchair"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background" />
        <div className="absolute inset-0 bg-gradient-glow" />
      </div>

      {/* Floating decor element (lightweight CSS 'object') */}
      <motion.div
        aria-hidden
        className="hidden md:block absolute right-[8%] top-[28%] w-40 h-40 rounded-full bg-gradient-to-br from-sand to-clay/40 blur-2xl opacity-70 animate-float-slow"
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.4 }}
        className="hidden md:block absolute left-[6%] bottom-[18%] h-24 w-24 rounded-full border border-foreground/20 animate-float-slow"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-40 pb-24 min-h-screen flex flex-col justify-between">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span className="h-px w-10 bg-foreground/40" />
          Interior Studio · Est. 2014
        </motion.div>

        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-7xl lg:text-[8.5rem] leading-[0.95] tracking-tight text-balance"
          >
            Every Space
            <br />
            <span className="italic text-clay">Has a Story.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 max-w-xl text-base lg:text-lg text-muted-foreground leading-relaxed"
          >
            We craft calm, considered interiors where light, material and
            memory live together — quiet rooms made to be lived in slowly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 bg-foreground text-background rounded-full pl-6 pr-2 py-2 text-sm hover:bg-clay transition-colors duration-500"
            >
              View Projects
              <span className="grid place-items-center h-9 w-9 rounded-full bg-background/10 group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={16} />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm border border-foreground/70 rounded-full px-6 py-3 hover:bg-foreground hover:text-background transition-colors duration-500"
            >
              Book Consultation
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-end justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground"
        >
          <div className="flex items-center gap-3">
            <ArrowDown size={14} className="animate-bounce" />
            Scroll
          </div>
          <div className="hidden sm:block max-w-xs text-right">
            Featured in Architectural Digest, Kinfolk, Dwell — 2023
          </div>
        </motion.div>
      </div>
    </section>
  );
}
