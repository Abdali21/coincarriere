import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";

const LOGOS = [
  { name: "La Mamounia", logo: "/images/logos/la-mamounia.webp" },
  { name: "Royal Mansour Marrakech", logo: "/images/logos/royal-mansour.webp" },
  { name: "Four Seasons Resort Marrakech", logo: "/images/logos/four-seasons.webp" },
  { name: "Sofitel Marrakech", logo: "/images/logos/sofitel.webp" },
  { name: "Hilton Tangier", logo: "/images/logos/hilton.webp" },
  { name: "Marriott Rabat", logo: "/images/logos/marriott.webp" },
  { name: "Kasbah Tamadot", logo: "/images/logos/kasbah-tamadot.webp" },
  { name: "Dar Ahlam", logo: "/images/logos/dar-ahlam.webp" },
  { name: "La Grande Brasserie", logo: "/images/logos/la-grande-brasserie.webp" },
];

const SocialProof = () => {
  return (
    <ScrollReveal
      id="ils-nous-font-confiance"
      aria-label="Ils nous font confiance"
      className="relative overflow-hidden font-sans"
      style={{
        backgroundColor: "#f0f6fa",
        backgroundImage: "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="mx-auto max-w-screen-2xl px-5 py-14 md:px-10 md:py-20 lg:px-12 lg:py-24 xl:px-16">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand md:px-4 md:py-1.5 md:text-xs md:tracking-[0.18em]">
            ILS NOUS FONT CONFIANCE
          </span>

          <h2 className="mt-4 font-display text-lg font-bold leading-[1.15] tracking-tight text-foreground md:mt-6 md:text-3xl lg:text-4xl xl:text-5xl">
            <span className="font-extrabold" style={{ color: "#076A98" }}>
              +500
            </span>{" "}
            Restaurants &amp; Hôtels
          </h2>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground md:mt-4 md:text-base lg:text-lg">
            Nous font confiance pour recruter du personnel fiable
          </p>
        </div>

        {/* Premium Marquee with Logos */}
        <div className="mt-14 overflow-hidden md:mt-12">
          <div className="flex w-max animate-marquee-slow gap-4 md:gap-5 lg:gap-8 [will-change:transform]">
            {[...LOGOS, ...LOGOS].map((company, index) => (
              <motion.div
                key={index}
                className="group flex h-12 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-white px-5 shadow-sm transition-all duration-300 md:h-16 md:rounded-2xl md:px-8"
                whileHover={{
                  scale: 1.08,
                  y: -4,
                  boxShadow: "0 20px 50px -12px rgba(1, 112, 167, 0.25)",
                  borderColor: "#0170A7",
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-7 w-auto object-contain grayscale-[0.35] transition-all duration-500 group-hover:grayscale-0 md:h-9"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

export default SocialProof;