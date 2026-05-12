import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const FinalCTA = () => (
  <ScrollReveal
    id="commencer-maintenant"
    aria-label="Appel à l'action final"
    className="relative overflow-hidden font-sans"
    style={{
      backgroundColor: "#f0f6fa",
      backgroundImage: "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
      backgroundSize: "22px 22px",
    }}
  >
    {/* top border glow line */}
    <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0170A7]/30 to-transparent" />

    {/* ── content ───────────────────────────────────────────────────────────── */}
    <div className="relative mx-auto max-w-screen-2xl px-5 py-16 text-center md:px-10 md:py-28 lg:px-12 lg:py-36 xl:px-16">

      {/* eyebrow badge */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0170A7]/20 bg-[#0170A7]/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0170A7] md:px-4 md:py-1.5 md:text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          Rejoignez +500 établissements
        </span>
      </motion.div>

      {/* headline */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 font-display text-[1.55rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-gray-900 md:text-4xl md:leading-[1.06] md:tracking-[-0.03em] lg:text-5xl xl:text-6xl"
      >
        Trouvez votre{" "}
        <span
          className="relative inline-block text-[#0170A7]"
          style={{ textShadow: "0 0 40px rgba(1,112,167,0.18)" }}
        >
          talent
          {/* underline accent */}
          <motion.span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-[#0170A7] to-[#4db8f0]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
          />
        </span>{" "}
        ici
      </motion.h2>

      {/* subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-5 max-w-lg text-xs leading-[1.8] text-gray-500 md:mt-6 md:text-base md:leading-[1.75] lg:text-lg"
      >
        Trouvez des candidats fiables plus vite.{" "}
        <span className="font-semibold text-gray-700">
          Fini le chaos WhatsApp.
        </span>
      </motion.p>

      {/* CTA button */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 md:mt-12"
      >
        <motion.a
          href="https://coincarriere.com/register?type=company"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#0170A7] px-8 py-3.5 text-base font-bold text-white shadow-[0_16px_48px_-12px_rgba(1,112,167,0.55)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#015f92] hover:shadow-[0_20px_56px_-12px_rgba(1,112,167,0.72)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0170A7]/35 md:w-auto md:min-h-[56px] md:min-w-[22rem] md:text-lg"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Publier gratuitement          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
        </motion.a>
      </motion.div>

      {/* trust line */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.34 }}
        className="mt-5 flex flex-wrap items-center justify-center gap-2 px-1 text-[11px] leading-snug text-gray-400 md:mt-5 md:px-0 md:text-sm lg:text-base"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0170A7]" />
        Gratuit pour commencer • Aucune carte bancaire requise
      </motion.p>

      {/* social proof mini row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.42 }}
        className="mt-10 grid grid-cols-3 items-center gap-5 border-t border-[#0170A7]/10 pt-10 md:mt-12 md:flex md:flex-wrap md:justify-center md:gap-6 md:pt-10"
      >
        {[
          { value: "+500", label: "Établissements actifs" },
          { value: "48h", label: "Temps de recrutement" },
          { value: "4.9★", label: "Note moyenne" },
        ].map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center gap-0.5">
            <span className="text-lg font-extrabold text-[#0170A7] md:text-2xl">
              {value}
            </span>
            <span className="text-[10px] font-medium leading-tight text-gray-400 md:text-xs">{label}</span>
          </div>
        ))}
      </motion.div>
    </div>

    {/* bottom border glow line */}
    <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0170A7]/20 to-transparent" />
  </ScrollReveal>
);

export default FinalCTA;