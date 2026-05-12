import { useEffect, useState } from "react";

/* ─── scroll threshold — roughly Hero section height ──────────────────────── */
const HERO_THRESHOLD = 80; // px from top before switching to solid white

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > HERO_THRESHOLD);
    onScroll(); // set on mount
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 font-sans",
        scrolled
          ? "bg-white shadow-[0_1px_16px_-4px_rgba(0,0,0,0.12)] border-b border-gray-100"
          : "bg-transparent",
      ].join(" ")}
    >
      {/* ── Hero-matching dot-grid background (only visible when at top) ──── */}
      {!scrolled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: "#f0f6fa",
            backgroundImage:
              "radial-gradient(circle, #c8dde8 1.2px, transparent 1.2px)",
            backgroundSize: "22px 22px",
          }}
        />
      )}

      {/* ── Inner layout ────────────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-14 w-full max-w-screen-2xl items-center justify-between px-5 md:h-16 md:px-10 lg:px-12 xl:px-16">
        {/* Logo */}
        <a href="/" className="shrink-0" aria-label="CoinCarrière — Accueil">
          <img
            src="/images/logo.webp"
            alt="CoinCarrière"
            className="h-7 w-auto object-contain md:h-10"
          />
        </a>

        {/* CTA */}
        <a
          href="https://coincarriere.com/register?type=company"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0170A7] px-5 py-2.5 text-[11px] font-semibold text-white shadow-[0_4px_20px_-6px_rgba(1,112,167,0.55)] transition-all duration-150 hover:bg-[#015f92] hover:shadow-[0_6px_24px_-6px_rgba(1,112,167,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0170A7]/40 md:px-5 md:py-2.5 md:text-sm"
        >
          Publier gratuitement
        </a>
      </div>
    </header>
  );
};

export default Header;
