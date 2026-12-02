import React from "react";
import { motion } from "framer-motion";
import { footerLinks } from "../data/mock";

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0d3d3a] text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#98FF98]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#ADD8E6]/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6E6FA]/10 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5ecfc4] to-[#98FF98] font-[Fraunces] text-lg font-bold text-[#0d3d3a]">
                M
              </span>
              <span className="font-[Fraunces] text-xl font-semibold">
                MedIA Secure
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              Application web santé avec intelligence artificielle, conçue pour
              les professionnels et hébergée en environnement HDS.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#98FF98]">
              Produit
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.produit.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-[#5ecfc4] transition-all duration-300 group-hover:w-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#98FF98]">
              Mentions
            </h4>
            <ul className="space-y-2.5" id="mentions">
              {footerLinks.legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-[#5ecfc4] transition-all duration-300 group-hover:w-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#98FF98]">
              Réseaux
            </h4>
            <div className="flex flex-wrap gap-3">
              {footerLinks.social.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors hover:border-[#98FF98]/50 hover:bg-white/10"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-white/50">
              Données de santé non identifiantes · Conformité HDS & RGPD ·
              Traçabilité complète
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} MedIA Secure — Prototype visuel V1
          </p>
          <motion.div
            className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-[#98FF98]"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#98FF98]" />
            Environnement sécurisé HDS
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
