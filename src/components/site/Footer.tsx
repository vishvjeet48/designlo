import { Instagram, Linkedin, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="font-serif italic text-3xl lg:text-4xl leading-snug text-balance max-w-xl">
              “We don’t decorate rooms. We listen to them.”
            </p>
            <div className="mt-10 flex gap-4">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid place-items-center h-10 w-10 rounded-full border border-ivory/20 hover:bg-ivory hover:text-charcoal transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] opacity-60">Studio</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#about" className="hover:opacity-100 opacity-80">About</a></li>
              <li><a href="#projects" className="hover:opacity-100 opacity-80">Projects</a></li>
              <li><a href="#process" className="hover:opacity-100 opacity-80">Process</a></li>
              <li><a href="#contact" className="hover:opacity-100 opacity-80">Contact</a></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] opacity-60">Visit</div>
            <p className="mt-4 text-sm opacity-80 leading-relaxed">
              Rua das Flores 22<br />
              1200 Lisboa, Portugal<br />
              Mon–Fri · 10–18
            </p>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-60">
          <div>© {new Date().getFullYear()} The Design Story</div>
          <div className="font-serif text-base tracking-tight">The Design Story</div>
          <div>Crafted with care</div>
        </div>
      </div>
    </footer>
  );
}
