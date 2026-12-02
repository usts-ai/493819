import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mock";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl shadow-[0_8px_40px_rgba(26,95,90,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-2.5"
        >
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a5f5a] to-[#5ecfc4] shadow-lg shadow-teal-900/20">
            <motion.span
              className="absolute inset-0 bg-gradient-to-tr from-[#98FF98]/40 to-transparent"
              animate={{ rotate: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative font-[Fraunces] text-lg font-bold text-white">
              M
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-[Fraunces] text-lg font-semibold tracking-tight text-[#0d3d3a] sm:text-xl">
              MedIA Secure
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#1a5f5a]/70">
              Santé · IA · HDS
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                goTo(link.href);
              }}
              className="group relative rounded-full px-4 py-2 text-sm font-medium text-[#1a5f5a]/85 transition-colors hover:text-[#0d3d3a]"
            >
              <span className="relative z-10">{link.label}</span>
              <span className="absolute inset-0 scale-75 rounded-full bg-[#E6E6FA]/0 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:bg-[#E6E6FA]/70 group-hover:opacity-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#parcours"
            onClick={(e) => {
              e.preventDefault();
              goTo("#parcours");
            }}
            className="rounded-full border border-[#1a5f5a]/20 px-4 py-2 text-sm font-medium text-[#1a5f5a] transition-all hover:border-[#1a5f5a]/40 hover:bg-white/60"
          >
            Demander un devis
          </a>
          <a
            href="#tableau-de-bord"
            onClick={(e) => {
              e.preventDefault();
              goTo("#tableau-de-bord");
            }}
            className="rounded-full bg-[#1a5f5a] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-900/25 transition-all hover:-translate-y-0.5 hover:bg-[#0d3d3a] hover:shadow-xl"
          >
            Voir l&apos;espace pro
          </a>
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl bg-white/70 shadow-sm ring-1 ring-[#1a5f5a]/10 lg:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 rounded bg-[#1a5f5a]"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block h-0.5 w-5 rounded bg-[#1a5f5a]"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 rounded bg-[#1a5f5a]"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#1a5f5a]/10 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(link.href);
                  }}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-[#0d3d3a] hover:bg-[#E6E6FA]/60"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#tableau-de-bord"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("#tableau-de-bord");
                }}
                className="mt-2 rounded-2xl bg-[#1a5f5a] px-4 py-3 text-center text-base font-semibold text-white"
              >
                Accéder à la démo visuelle
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
