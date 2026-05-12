import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

/* ─── card palette — blue pastel family ─────────────────────────────────── */
const CARD_STYLES = [
  {
    bg: "bg-[#DBEAFE]",           // blue-100
    accent: "bg-[#BFDBFE]",       // blue-200
    border: "border-[#93C5FD]",   // blue-300
    quote: "text-[#2563EB]",
    tag: "bg-[#BFDBFE] text-[#1D4ED8]",
  },
  {
    bg: "bg-[#E0F2FE]",           // sky-100
    accent: "bg-[#BAE6FD]",
    border: "border-[#7DD3FC]",
    quote: "text-[#0284C7]",
    tag: "bg-[#BAE6FD] text-[#0369A1]",
  },
  {
    bg: "bg-[#EFF6FF]",           // blue-50
    accent: "bg-[#DBEAFE]",
    border: "border-[#93C5FD]",
    quote: "text-[#1D4ED8]",
    tag: "bg-[#DBEAFE] text-[#1E40AF]",
  },
  {
    bg: "bg-[#F0F9FF]",           // sky-50
    accent: "bg-[#E0F2FE]",
    border: "border-[#7DD3FC]",
    quote: "text-[#0369A1]",
    tag: "bg-[#BAE6FD] text-[#075985]",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "La qualité des candidats est exceptionnelle. J'ai enfin arrêté de former des gens qui partent après 2 semaines. Le turnover a baissé de 60% en 3 mois.",
    name: "Fatima Zahra El Amrani",
    title: "General Manager • La Sultana Marrakech",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    tag: "Fidélisation",
  },
  {
    quote:
      "En pleine saison (Ramadan + été), j'avais besoin de 7 personnes en urgence. CoinCarrière m'a sauvé la vie. J'ai reçu des profils vérifiés et j'ai tout embauché en 5 jours.",
    name: "Omar Benjelloun",
    title: "Propriétaire • Riad Fes",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200",
    tag: "Recrutement urgent",
  },
  {
    quote:
      "Le plus gros gain ? Le temps. Je passe de 12 heures par semaine à moins de 3 heures pour recruter. Les profils sont déjà vérifiés, le processus est ultra simple.",
    name: "Salma Tazi",
    title: "HR Director • Sofitel Marrakech",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=200",
    tag: "Gain de temps",
  },
];

/* ─── single card ────────────────────────────────────────────────────────── */
const TestimonialCard = ({
  t,
  style,
  index,
}: {
  t: (typeof TESTIMONIALS)[0];
  style: (typeof CARD_STYLES)[0];
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      delay: index * 0.1,
    }}
    whileHover={{ y: -6, transition: { duration: 0.25 } }}
    className={`relative flex flex-col rounded-2xl border ${style.border} ${style.bg} p-5 shadow-[0_8px_32px_-8px_rgba(37,99,235,0.18)] transition-shadow duration-300 hover:shadow-[0_16px_48px_-12px_rgba(37,99,235,0.28)] md:rounded-3xl md:p-7`}
  >
    {/* large decorative open-quote */}
    <span
      className={`absolute -top-2 left-6 font-serif text-[80px] leading-none ${style.quote} opacity-25 select-none`}
      aria-hidden="true"
    >
      "
    </span>

    {/* tag + stars row */}
    <div className="flex items-center justify-between">
      <span
        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold md:px-3 md:py-1 md:text-[11px] ${style.tag}`}
      >
        {t.tag}
      </span>
      <div className="flex items-center gap-0.5">
        {[...Array(t.rating)].map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400 md:h-4 md:w-4" />
        ))}
      </div>
    </div>

    {/* quote body */}
    <p className="mt-4 flex-1 text-xs leading-relaxed text-gray-700 md:mt-5 md:text-[15px] md:leading-relaxed">
      &ldquo;{t.quote}&rdquo;
    </p>

    {/* ── premium author footer ── */}
    <div className={`mt-6 border-t ${style.border} pt-5 md:mt-7 md:pt-6`}>
      <div className="flex items-center gap-3 md:gap-4">

        {/* avatar — larger with layered rings + glow */}
        <div className="relative shrink-0">
          <div className="h-11 w-11 overflow-hidden rounded-full ring-2 ring-white ring-offset-2 ring-offset-transparent shadow-[0_4px_16px_-4px_rgba(37,99,235,0.35)] md:h-14 md:w-14">
            <img
              src={t.photo}
              alt={t.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          {/* online indicator */}
          <span className="absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400 shadow-sm" />
        </div>

        {/* name + title */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-extrabold leading-snug text-gray-900 md:text-base">
            {t.name}
          </p>
          <p className="mt-0.5 truncate text-[10px] font-medium leading-snug text-gray-500 tracking-wide md:text-xs">
            {t.title}
          </p>
        </div>

        {/* vérifié badge — redesigned */}
        <div className="ml-auto shrink-0 flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200 shadow-sm md:gap-1.5 md:rounded-lg md:px-3 md:py-1.5 md:text-[11px]">
          <svg
            className="h-3 w-3 text-emerald-500 md:h-3.5 md:w-3.5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clipRule="evenodd"
            />
          </svg>
          Vérifié
        </div>
      </div>
    </div>

    {/* large decorative close-quote */}
    <span
      className={`absolute -bottom-4 right-6 font-serif text-[80px] leading-none ${style.quote} opacity-25 select-none`}
      aria-hidden="true"
    >
      "
    </span>
  </motion.div>
);

/* ─── main section ───────────────────────────────────────────────────────── */
const Testimonials = () => (
  <ScrollReveal
    id="temoignages"
    className="relative overflow-hidden font-sans"
    style={{
      backgroundColor: "#f0f6fa",
      backgroundImage: "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
      backgroundSize: "22px 22px",
    }}
  >

    <div className="relative mx-auto max-w-screen-2xl px-5 py-14 md:px-10 md:py-14 lg:px-12 xl:px-16 lg:py-28">

      {/* ── header row ───────────────────────────────────────────────────────────────── */}
      <div className="mb-10 flex flex-col items-center text-center md:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* eyebrow */}
          <span className="mb-3 inline-flex items-center rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-700 md:px-4 md:py-1.5 md:text-xs">
            Témoignages clients
          </span>

          <h2
            className="mt-2 font-display text-[1.35rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-gray-900 md:text-3xl md:leading-tight lg:text-4xl xl:text-5xl"
          >
            CE QUE DISENT NOS{" "}
            <span className="text-[#0170A7]">RESTAURATEURS</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-gray-500 md:mt-3 md:text-base lg:text-lg">
            Ils ont arrêté le chaos WhatsApp et recruté du personnel fiable en
            moins de 48h.
          </p>
        </motion.div>

      </div>

      {/* ── cards grid ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard
            key={t.name}
            t={t}
            style={CARD_STYLES[i]}
            index={i}
          />
        ))}
      </div>

      {/* ── bottom aggregate stats ───────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 grid grid-cols-2 gap-5 rounded-2xl border border-blue-100 bg-white/70 px-4 py-6 shadow-sm backdrop-blur-sm md:mt-14 md:flex md:flex-wrap md:items-center md:justify-center md:gap-8 md:px-8"
      >
        {[
          { value: "4.9/5", label: "Note moyenne" },
          { value: "127", label: "Avis vérifiés" },
          { value: "98%", label: "Taux de satisfaction" },
          { value: "+500", label: "Établissements actifs" },
        ].map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center gap-0.5">
            <span className="text-lg font-extrabold text-[#0170A7] md:text-2xl lg:text-3xl">
              {value}
            </span>
            <span className="text-[10px] font-medium text-gray-500 md:text-xs">{label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  </ScrollReveal>
);

export default Testimonials;
