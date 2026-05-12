import { BadgeCheck, BriefcaseBusiness, Hotel } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  {
    value: 457,
    suffix: "+",
    label: "Restaurants & Hôtels qui recrutent avec nous",
    icon: Hotel,
  },
  {
    value: 4942,
    suffix: "+",
    label: "Offres publiées ce mois-ci",
    icon: BriefcaseBusiness,
  },
  {
    value: 100,
    suffix: "%",
    label: "Gratuit pour commencer • Aucun frais caché",
    icon: BadgeCheck,
  },
];

type CounterProps = {
  value: number;
  suffix: string;
  shouldAnimate: boolean;
};

const easePremium: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const AnimatedCounter = ({ value, suffix, shouldAnimate }: CounterProps) => {
  const count = useMotionValue(0);
  const smoothCount = useSpring(count, { damping: 26, stiffness: 90, mass: 0.85 });
  const displayValue = useTransform(smoothCount, (latest) =>
    Math.round(latest).toLocaleString("fr-FR"),
  );

  useEffect(() => {
    if (!shouldAnimate) return;
    const controls = animate(count, value, { duration: 2, ease: easePremium });
    return () => controls.stop();
  }, [count, shouldAnimate, value]);

  return (
    <p className="mt-2.5 font-display text-2xl font-bold leading-none tracking-tight text-[#0170A7] md:mt-4 md:text-[38px] lg:text-5xl">
      <motion.span>{displayValue}</motion.span>
      <span>{suffix}</span>
    </p>
  );
};

const Statistics = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <motion.section
      id="resultats"
      ref={sectionRef}
      aria-label="Statistiques CoinCarrière"
      className="relative overflow-hidden font-sans [will-change:transform,opacity] [transform:translateZ(0)]"
      style={{
        backgroundColor: "#f0f6fa",
        backgroundImage: "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="mx-auto max-w-screen-2xl px-5 py-14 md:px-10 md:py-20 lg:px-12 xl:px-16">

        {/* ── heading ─────────────────────────────────────────────────── */}
        <div className="mb-10 text-center md:mb-12">
          <span className="inline-flex items-center rounded-full border border-[#0170A7]/20 bg-[#0170A7]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0170A7] md:px-4 md:py-1.5 md:text-xs md:tracking-[0.18em]">
            COINCARRIÈRE EN CHIFFRES
          </span>
          <h2 className="mt-3 font-display text-lg font-bold leading-[1.12] tracking-tight text-gray-900 md:mt-5 md:text-3xl lg:text-4xl xl:text-5xl">
            <span className="font-extrabold text-[#046A9A]">Résultats</span>{" "}
            réels
          </h2>
        </div>

        {/* ── two-column layout ────────────────────────────────────────── */}
        <div className="flex flex-col items-center gap-12 md:gap-10 lg:flex-row lg:items-stretch lg:gap-14">

          {/* LEFT — stat cards */}
          <motion.div
            className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:w-[55%] lg:grid-cols-1 lg:gap-5"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: easePremium }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.article
                  key={`${stat.value}-${stat.suffix}`}
                  className="group flex flex-col rounded-2xl border border-[#0170A7]/12 bg-white/90 px-4 py-6 shadow-[0_4px_24px_-8px_rgba(1,112,167,0.12)] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0170A7]/30 hover:shadow-[0_16px_40px_-12px_rgba(1,112,167,0.22)] [transform:translateZ(0)] md:flex-row md:items-center md:gap-6 md:px-6 md:py-6 lg:flex-row lg:items-center lg:gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: easePremium }}
                >
                  {/* icon */}
                  <div className="mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0170A7]/10 ring-1 ring-[#0170A7]/20 transition-colors duration-300 group-hover:bg-[#0170A7]/15 md:mb-0 md:h-14 md:w-14 md:rounded-xl">
                    <Icon className="h-5 w-5 text-[#0170A7] md:h-7 md:w-7" aria-hidden="true" />
                  </div>

                  {/* text */}
                  <div>
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      shouldAnimate={isInView}
                    />
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-500 md:text-base">
                      {stat.label}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          {/* RIGHT — image */}
          <motion.div
            className="w-full lg:w-[45%]"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easePremium, delay: 0.15 }}
          >
            <div className="relative h-48 w-full overflow-hidden rounded-2xl shadow-[0_24px_64px_-16px_rgba(1,112,167,0.20)] md:h-72 md:rounded-3xl lg:h-full lg:min-h-[420px]">
              <img
                src="/images/image2.webp"
                alt="Équipe de restauration heureuse recrutée via CoinCarrière"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              {/* subtle gradient overlay at bottom for polish */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0170A7]/15 to-transparent"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default Statistics;