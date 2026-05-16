import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import bedroom from "@/assets/project-bedroom.jpg";
import kitchen from "@/assets/project-kitchen.jpg";
import cafe from "@/assets/project-cafe.jpg";
import office from "@/assets/project-office.jpg";
import stairs from "@/assets/project-stairs.jpg";
import bath from "@/assets/project-bath.jpg";
import hero from "@/assets/hero.jpg";

type Cat = "All" | "Residential" | "Commercial" | "Renovation";

type Project = {
  id: string;
  title: string;
  location: string;
  year: string;
  category: Exclude<Cat, "All">;
  image: string;
  span: "tall" | "wide" | "square";
};

const projects: Project[] = [
  { id: "1", title: "Casa Lina", location: "Lisbon, PT", year: "2024", category: "Residential", image: hero, span: "wide" },
  { id: "2", title: "Hinoki Suite", location: "Kyoto, JP", year: "2023", category: "Residential", image: bedroom, span: "tall" },
  { id: "3", title: "Marble & Oak", location: "Copenhagen, DK", year: "2024", category: "Renovation", image: kitchen, span: "square" },
  { id: "4", title: "Café Vesta", location: "Porto, PT", year: "2023", category: "Commercial", image: cafe, span: "wide" },
  { id: "5", title: "Atelier Nord", location: "Oslo, NO", year: "2022", category: "Commercial", image: office, span: "tall" },
  { id: "6", title: "Spiral House", location: "Milan, IT", year: "2024", category: "Renovation", image: stairs, span: "tall" },
  { id: "7", title: "Stone Bath", location: "Athens, GR", year: "2023", category: "Residential", image: bath, span: "square" },
];

const cats: Cat[] = ["All", "Residential", "Commercial", "Renovation"];

export function Projects() {
  const [active, setActive] = useState<Cat>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative py-32 lg:py-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Selected Work
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-balance max-w-2xl">
              Spaces shaped by{" "}
              <span className="italic text-clay">light & restraint.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`text-xs uppercase tracking-[0.2em] px-5 py-2.5 rounded-full border transition-all duration-500 ${
                  active === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          <AnimatePresence>
            {list.map((p, i) => (
              <motion.button
                layout
                key={p.id}
                onClick={() => setOpen(p)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative mb-6 block w-full overflow-hidden rounded-md break-inside-avoid bg-muted shadow-soft hover:shadow-lift transition-shadow duration-700 ${
                  p.span === "tall" ? "aspect-[3/4]" : p.span === "wide" ? "aspect-[4/3]" : "aspect-square"
                }`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-left text-ivory translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] opacity-80">
                        {p.category} · {p.year}
                      </div>
                      <div className="font-serif text-2xl mt-1">{p.title}</div>
                      <div className="text-xs opacity-80">{p.location}</div>
                    </div>
                    <span className="grid place-items-center h-10 w-10 rounded-full border border-ivory/40">
                      <Plus size={16} />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] bg-charcoal/80 backdrop-blur-md p-4 lg:p-10 grid place-items-center"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-background rounded-md overflow-hidden shadow-lift"
            >
              <img src={open.image} alt={open.title} className="w-full max-h-[70vh] object-cover" />
              <div className="p-8 lg:p-12">
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {open.category} · {open.year}
                </div>
                <h3 className="font-serif text-3xl lg:text-5xl mt-3">{open.title}</h3>
                <p className="text-muted-foreground mt-2">{open.location}</p>
                <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
                  A study in patience and proportion. We worked closely with
                  the owners to preserve the original architecture while
                  introducing soft new materials — limewash plaster, raw oak,
                  and unbleached linen.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
