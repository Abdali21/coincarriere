import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const FAQ_ITEMS = [
  {
    q: "Comment fonctionne CoinCarrière ?",
    a: "Vous publiez votre offre en moins de 2 minutes. Nous envoyons votre annonce aux candidats sérieux et vérifiés. Vous recevez uniquement des candidatures qualifiées et vous pouvez embaucher en moins de 48h.",
  },
  {
    q: "Est-ce vraiment 100% gratuit pour commencer ?",
    a: "Oui, c'est totalement gratuit pour publier votre première offre. Aucune carte bancaire n'est requise et il n'y a aucun frais caché.",
  },
  {
    q: "Combien de temps faut-il pour recevoir des candidats ?",
    a: "La plupart des restaurateurs reçoivent leurs premiers candidats dans les 24 à 48 heures après publication.",
  },
  {
    q: "Les candidats sont-ils vérifiés ?",
    a: "Oui. Nous vérifions l'expérience et la fiabilité des candidats afin de vous éviter les no-shows et les profils peu sérieux.",
  },
  {
    q: "Est-ce adapté aux hôtels, riads et restaurants ?",
    a: "Absolument. La plateforme est conçue spécialement pour le secteur de l'hôtellerie-restauration au Maroc (restaurants, riads, hôtels, cafés…).",
  },
  {
    q: "Que se passe-t-il en période de pointe (Ramadan, été) ?",
    a: "Nous donnons la priorité aux annonces pendant les périodes chargées pour que vous puissiez recruter rapidement quand vous en avez le plus besoin.",
  },
  {
    q: "Puis-je supprimer ou modifier mon offre à tout moment ?",
    a: "Oui, vous pouvez modifier, mettre en pause ou supprimer votre offre quand vous le souhaitez, sans aucun frais.",
  },
];

/* ─── single accordion item ─────────────────────────────────────────────── */
const FaqItem = ({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: (typeof FAQ_ITEMS)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
      className={`overflow-hidden rounded-xl border transition-colors duration-200 md:rounded-2xl ${isOpen
        ? "border-brand/25 bg-white shadow-[0_8px_32px_-8px_rgba(1,112,167,0.12)]"
        : "border-gray-100 bg-white shadow-sm hover:border-brand/15 hover:shadow-md"
      }`}
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex w-full min-h-[52px] items-center justify-between gap-3 px-4 py-4 text-left md:gap-6 md:px-7 md:py-5"
    >
      <span
        className={`text-xs font-semibold leading-snug transition-colors duration-200 md:text-[15px] lg:text-[17px] ${isOpen ? "text-brand" : "text-foreground"
          }`}
      >
        {item.q}
      </span>

      {/* icon */}
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 md:h-9 md:w-9 ${isOpen
            ? "border-brand/20 bg-brand/8 text-brand"
            : "border-gray-200 bg-gray-50 text-gray-400"
          }`}
      >
        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
      </span>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="px-4 pb-5 text-[11px] leading-relaxed text-muted-foreground md:px-7 md:pb-6 md:text-sm md:leading-[1.75] lg:text-base">
            {item.a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

/* ─── main section ───────────────────────────────────────────────────────── */
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <ScrollReveal
      id="faq"
      className="relative overflow-hidden font-sans"
      style={{
        backgroundColor: "#f0f6fa",
        backgroundImage: "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
        backgroundSize: "22px 22px",
      }}
    >

      <div className="relative mx-auto max-w-screen-2xl px-5 py-14 md:px-10 md:py-14 lg:px-12 xl:px-16 lg:py-28">
        {/* ── heading ───────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-center md:mb-14"
        >
          {/* eyebrow */}
          <span className="mb-3 inline-flex items-center rounded-full border border-brand/20 bg-brand/6 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand md:mb-4 md:px-4 md:py-1.5 md:text-xs">
            FAQ
          </span>

          <h2
            className="mt-3 font-display text-[1.45rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-foreground md:mt-4 md:text-3xl md:leading-tight lg:text-4xl xl:text-5xl"
          >
            Questions fréquentes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-muted-foreground md:mt-4 md:text-base lg:text-lg">
            Tout ce que vous devez savoir sur CoinCarrière
          </p>
        </motion.div>

        {/* ── accordion list ─────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">
          {FAQ_ITEMS.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
};

export default FAQ;
