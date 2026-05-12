import { CheckCircle2, Search, Star } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

/* ─── fade-up helper ─────────────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

/* ─── avatar stack ───────────────────────────────────────────────────────── */
const AVATARS = [
  { src: "https://i.pravatar.cc/40?img=11", alt: "Mohammed R." },
  { src: "https://i.pravatar.cc/40?img=47", alt: "Sara A." },
  { src: "https://i.pravatar.cc/40?img=26", alt: "Fatima Z." },
  { src: "https://i.pravatar.cc/40?img=12", alt: "Hassan B." },
  { src: "https://i.pravatar.cc/40?img=32", alt: "Karima A." },
];

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════════════════════════ */
const Hero = () => (
  <ScrollReveal
    id="hero"
    className="relative overflow-hidden font-sans"
    style={{
      /* subtle dot-grid — matches inspiration's light pattern background */
      backgroundColor: "#f0f6fa",
      backgroundImage:
        "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
      backgroundSize: "22px 22px",
    }}
  >
    {/* ── pt-16 pushes content below the fixed navbar ── */}
    <div className="mx-auto flex max-w-screen-2xl flex-col items-center gap-0 px-5 pt-[4.25rem] md:px-10 md:pt-20 lg:flex-row lg:gap-16 lg:px-12 lg:pt-24 lg:pb-10 xl:gap-20 xl:px-16">
      {/* ═══════════════════════════════════════════════════════════
          LEFT — text content
      ═══════════════════════════════════════════════════════════ */}
      <div className="flex w-full flex-col items-start pb-10 md:pb-6 lg:w-[60%] lg:py-14 lg:pr-10 xl:pr-14">


        {/* ① Premium Badge - Clean & Impressive */}
        <motion.div {...fadeUp(0)} className="mb-5 md:mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-3xl border border-[#0170A7]/30 bg-white px-3 py-1.5 text-[10px] font-semibold text-[#0170A7] shadow-lg shadow-[#0170A7]/10 md:gap-2.5 md:px-6 md:py-2.5 md:text-sm">
            <span className="relative flex h-2 w-2 md:h-3 md:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0170A7] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0170A7] md:h-3 md:w-3"></span>
            </span>
            1ère Plateforme d'Emploi Restauration au Maroc
          </span>
        </motion.div>

        {/* ② Headline — two lines like the inspiration */}
        <motion.h1
          {...fadeUp(0.1)}
          className="font-display text-[1.45rem] font-extrabold leading-[1.14] tracking-[-0.02em] text-gray-900 md:text-[2.6rem] md:leading-[1.08] md:tracking-[-0.03em] lg:text-[3.5rem]"
          aria-label="Recrute ton équipe. Le bon candidat. En 48h, pas 2 semaines."
        >
          Recrutez du personnel sérieux{" "}
          <span className="text-[#0170A7]">plus vite</span>
        </motion.h1>

        {/* ③ Sub-headline */}
        <motion.p
          {...fadeUp(0.18)}
          className="mt-4 max-w-lg text-xs leading-[1.85] text-gray-500 md:mt-6 md:text-base md:leading-[1.75] lg:text-lg lg:leading-[1.8]"
        >
          CoinCarrière filtre et vous envoie uniquement les candidats fiables, motivés et adaptés à la réalité{" "}
          <span className="font-semibold text-gray-700">
            des restaurants marocains
          </span>
        </motion.p>

        {/* ④ Buttons */}
        <motion.div
          {...fadeUp(0.26)}
          className="mt-7 flex w-full flex-wrap items-center gap-4 md:mt-8"
        >
          {/* Primary */}
          <motion.a
            href="https://coincarriere.com/register?type=company"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0170A7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_24px_-6px_rgba(1,112,167,0.55)] transition-all duration-200 hover:bg-[#015f92] hover:shadow-[0_10px_32px_-6px_rgba(1,112,167,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0170A7]/40 md:w-auto md:min-h-[48px] md:justify-start"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.6, ease: "easeInOut", repeat: Infinity }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Search className="h-4 w-4 shrink-0" />
            Publier Gratuitement
          </motion.a>

        </motion.div>

        {/* ⑤ Trust row */}
        <motion.div
          {...fadeUp(0.34)}
          className="mt-8 flex items-center gap-4 md:mt-9 md:gap-4"
        >
          <div className="flex -space-x-2">
              {AVATARS.map((a) => (
                <img
                  key={a.alt}
                  src={a.src}
                  alt={a.alt}
                  className="h-7 w-7 rounded-full border-2 border-white object-cover shadow-sm md:h-9 md:w-9"
                />
              ))}
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400 md:h-3.5 md:w-3.5" />
              ))}
            </div>
            <p className="text-[9px] leading-snug text-gray-500 md:text-[11px]">
              <span className="font-bold text-gray-900">4.9/5</span>
              &nbsp;·&nbsp;127 avis vérifiés
            </p>
          </div>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          RIGHT — image in rounded card (desktop)
      ═══════════════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative mt-2 w-full md:mt-0 lg:w-[56%]"
      >
        {/* rounded image card */}
        <div className="relative overflow-hidden rounded-2xl shadow-[0_24px_64px_-16px_rgba(1,112,167,0.18)] md:rounded-3xl" style={{ height: "clamp(240px, 56vw, 540px)" }}>
          <img
            src="/images/hero.webp"
            alt="Équipe de restauration recrutée via CoinCarrière"
            className="h-full w-full object-cover object-center"
          />



          {/* Floating badge — bottom left */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.75 }}
            className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.18)] md:bottom-4 md:left-4 md:gap-2.5 md:rounded-2xl md:px-3.5 md:py-2.5"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 md:h-8 md:w-8 md:rounded-xl">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 md:h-4 md:w-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold leading-tight text-gray-900 md:text-[11px]">100% gratuit</p>
              <p className="text-[9px] leading-snug text-gray-500 md:text-[10px] md:leading-tight">Aucune carte requise</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>


    {/* ── scroll-cue chevron ─────────────────────────────────────────────── */}
    <motion.div
      className="hidden justify-center pb-6 lg:flex"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
    >
      <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </motion.div>
  </ScrollReveal>
);

export default Hero;