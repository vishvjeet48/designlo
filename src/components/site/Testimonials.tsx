import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { Quote } from "lucide-react";

const items = [
  {
    quote:
      "They turned a tired apartment into something that feels like a slow exhale. Every material has intention.",
    name: "Elena Marchetti",
    role: "Homeowner, Casa Lina",
  },
  {
    quote:
      "An unusually thoughtful studio. The renders looked beautiful — the rooms feel even better.",
    name: "Tomás Reis",
    role: "Founder, Café Vesta",
  },
  {
    quote:
      "Restraint, warmth and craft. Our home finally feels like ours.",
    name: "Astrid Lund",
    role: "Homeowner, Hinoki Suite",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32 lg:py-44 bg-gradient-warm overflow-hidden">
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-[40rem] rounded-full bg-accent/20 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Quote className="mx-auto text-clay" size={32} strokeWidth={1} />
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          loop
          className="mt-10"
        >
          {items.map((t) => (
            <SwiperSlide key={t.name}>
              <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl leading-[1.3] text-balance">
                “{t.quote}”
              </p>
              <div className="mt-10">
                <div className="text-sm">{t.name}</div>
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground mt-1">
                  {t.role}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
