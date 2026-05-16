import { motion } from "framer-motion";
import bedroom from "@/assets/project-bedroom.jpg";
import bath from "@/assets/project-bath.jpg";
import stairs from "@/assets/project-stairs.jpg";
import cafe from "@/assets/project-cafe.jpg";
import office from "@/assets/project-office.jpg";

const tiles = [
  { type: "image" as const, src: bedroom, w: "w-64", h: "h-80", x: "left-[4%]", y: "top-[8%]", r: "-rotate-3" },
  { type: "swatch" as const, label: "Limewash 02", color: "oklch(0.93 0.018 75)", w: "w-44", h: "h-44", x: "left-[28%]", y: "top-[14%]", r: "rotate-2" },
  { type: "image" as const, src: stairs, w: "w-56", h: "h-72", x: "left-[44%]", y: "top-[2%]", r: "rotate-1" },
  { type: "image" as const, src: bath, w: "w-72", h: "h-52", x: "right-[4%]", y: "top-[10%]", r: "-rotate-2" },
  { type: "swatch" as const, label: "Clay Earth", color: "oklch(0.62 0.055 55)", w: "w-40", h: "h-56", x: "left-[10%]", y: "top-[58%]", r: "rotate-2" },
  { type: "image" as const, src: cafe, w: "w-72", h: "h-56", x: "left-[34%]", y: "top-[54%]", r: "-rotate-1" },
  { type: "swatch" as const, label: "Olive Mist", color: "oklch(0.55 0.04 110)", w: "w-36", h: "h-36", x: "right-[26%]", y: "top-[60%]", r: "-rotate-3" },
  { type: "image" as const, src: office, w: "w-52", h: "h-72", x: "right-[4%]", y: "top-[52%]", r: "rotate-2" },
];

export function Moodboard() {
  return (
    <section className="relative py-32 lg:py-44 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Inspiration
          </p>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-balance">
            A living{" "}
            <span className="italic text-clay">moodboard</span> of textures, tones and quiet ideas.
          </h2>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl h-[820px] sm:h-[900px] lg:h-[760px] hidden md:block">
        {tiles.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.03, rotate: 0 }}
            className={`absolute ${t.x} ${t.y} ${t.w} ${t.h} ${t.r} rounded-md overflow-hidden shadow-lift transition-shadow cursor-grab`}
          >
            {t.type === "image" ? (
              <img src={t.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div
                className="h-full w-full p-5 flex flex-col justify-end"
                style={{ background: t.color }}
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/90 font-sans">
                  {t.label}
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Mobile fallback grid */}
      <div className="md:hidden mx-auto max-w-7xl px-6 grid grid-cols-2 gap-3">
        {tiles.map((t, i) =>
          t.type === "image" ? (
            <img key={i} src={t.src} alt="" loading="lazy" className="aspect-square w-full object-cover rounded-md" />
          ) : (
            <div key={i} className="aspect-square rounded-md p-4 flex items-end" style={{ background: t.color }}>
              <span className="text-[10px] uppercase tracking-[0.3em] text-ivory">{t.label}</span>
            </div>
          )
        )}
      </div>
    </section>
  );
}
