import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/* ─── Privacy Policy Modal ──────────────────────────────────────────────── */
const PrivacyModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  /* close on Escape key */
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKey]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ─────────────────────────────────────────────── */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* ── Modal panel ──────────────────────────────────────────── */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-title"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-0 top-[5vh] z-[70] mx-auto flex max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_32px_80px_-16px_rgba(0,0,0,0.35)] sm:inset-x-auto sm:inset-y-[5vh] sm:w-full sm:rounded-3xl"
          >
            {/* header */}
            <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7 sm:py-5">
              <h2
                id="privacy-title"
                className="font-display text-base font-bold tracking-tight text-gray-900 sm:text-lg lg:text-xl"
              >
                Politique de Confidentialité
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-all duration-150 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0170A7]/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 text-sm leading-relaxed text-gray-600 sm:px-7 sm:py-6 sm:text-[15px] sm:leading-[1.75]">
              <p className="mb-4 rounded-xl border border-[#0170A7]/15 bg-[#0170A7]/5 px-4 py-3 text-xs text-[#0170A7]">
                Ce contenu sera mis à jour avec le texte officiel de votre politique de confidentialité.
              </p>

              <h3 className="mb-2 mt-6 font-semibold text-gray-900">1. Collecte des données</h3>
              <p>
                CoinCarrière collecte uniquement les informations nécessaires au fonctionnement de la plateforme :
                nom, adresse e-mail, et informations professionnelles renseignées lors de l'inscription.
              </p>

              <h3 className="mb-2 mt-6 font-semibold text-gray-900">2. Utilisation des données</h3>
              <p>
                Vos données sont utilisées exclusivement pour vous mettre en relation avec des employeurs ou des
                candidats, et pour améliorer nos services. Nous ne vendons ni ne partageons vos données avec des
                tiers à des fins commerciales.
              </p>

              <h3 className="mb-2 mt-6 font-semibold text-gray-900">3. Conservation</h3>
              <p>
                Vos données sont conservées le temps nécessaire à la fourniture des services. Vous pouvez demander
                la suppression de votre compte et de vos données à tout moment en nous contactant.
              </p>

              <h3 className="mb-2 mt-6 font-semibold text-gray-900">4. Cookies</h3>
              <p>
                Nous utilisons des cookies techniques indispensables au fonctionnement du site et des cookies
                analytiques anonymisés pour améliorer l'expérience utilisateur.
              </p>

              <h3 className="mb-2 mt-6 font-semibold text-gray-900">5. Vos droits</h3>
              <p>
                Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification,
                de suppression et de portabilité de vos données. Pour exercer ces droits, contactez-nous à :{" "}
                <a
                  href="mailto:contact@coincarriere.com"
                  className="text-[#0170A7] underline underline-offset-2"
                >
                  contact@coincarriere.com
                </a>
              </p>

              <h3 className="mb-2 mt-6 font-semibold text-gray-900">6. Contact</h3>
              <p>
                Pour toute question relative à notre politique de confidentialité, vous pouvez nous écrire à
                contact@coincarriere.com.
              </p>

              <p className="mt-8 text-xs text-gray-400">Dernière mise à jour : Mai 2026</p>
            </div>

            {/* footer action */}
            <div className="shrink-0 border-t border-gray-100 px-7 py-4">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl bg-[#0170A7] py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#015f92] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0170A7]/30"
              >
                J'ai compris
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

/* ─── Footer ────────────────────────────────────────────────────────────── */
const Footer = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer
        className="relative font-sans"
        style={{
          backgroundColor: "#f0f6fa",
          backgroundImage: "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
          backgroundSize: "22px 22px",
        }}
      >
        {/* top separator */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0170A7]/20 to-transparent" />

        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-5 md:px-10 md:py-5 lg:px-12 xl:px-16">
          {/* Logo */}
          <a href="/" aria-label="CoinCarrière — Accueil" className="shrink-0">
            <img
              src="/images/logo.webp"
              alt="CoinCarrière"
              className="h-7 w-auto object-contain md:h-9"
            />
          </a>

          {/* Privacy link */}
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="text-[11px] text-gray-400 transition-colors duration-150 hover:text-[#0170A7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0170A7]/40 focus-visible:rounded md:text-sm"
          >
            Confidentialité
          </button>
        </div>
      </footer>

      {/* Privacy modal — rendered outside footer so it sits above everything */}
      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
};

export default Footer;
