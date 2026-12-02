import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import DashboardPreview from "../components/DashboardPreview";
import {
  complianceItems,
  features,
  heroStats,
  workflowSteps,
} from "../data/mock";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const Home: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yImg = useSpring(useTransform(scrollYProgress, [0, 1], [0, 140]), {
    stiffness: 80,
    damping: 28,
  });
  const yBlob = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);
  const scaleHero = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#F5F5F5] font-[Outfit] text-[#0d3d3a]">
      <Header />

      <section
        ref={heroRef}
        className="relative min-h-[100svh] overflow-hidden pt-24"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#E6E6FA] via-[#F5F5F5] to-[#ADD8E6]/50" />
        <motion.div
          style={{ y: yImg, scale: scaleHero }}
          className="pointer-events-none absolute -right-20 top-20 h-[55vh] w-[55vh] rounded-full bg-[#98FF98]/25 blur-3xl sm:right-0"
        />
        <motion.div
          style={{ y: yBlob }}
          className="pointer-events-none absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-[#ADD8E6]/40 blur-3xl"
        />

        <motion.div
          style={{ opacity: opacityHero }}
          className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-12"
        >
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1a5f5a]/15 bg-white/70 px-3 py-1.5 text-xs font-medium text-[#1a5f5a] shadow-sm backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#98FF98] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5ecfc4]" />
              </span>
              Première version · Hébergement certifié HDS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-[Fraunces] text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-[#0d3d3a] sm:text-5xl lg:text-[3.4rem]"
            >
              L&apos;intelligence artificielle
              <span className="relative mx-1 inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#1a5f5a] to-[#5ecfc4] bg-clip-text text-transparent">
                  au service
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-[#98FF98]/70"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  style={{ originX: 0 }}
                />
              </span>
              des professionnels de santé
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#1a5f5a]/85 sm:text-lg"
            >
              MedIA Secure accompagne la saisie, l&apos;analyse et la restitution
              de données de santé non identifiantes — avec sécurité renforcée,
              conformité RGPD et modules IA isolés en environnement HDS.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#fonctionnalites"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#fonctionnalites")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center rounded-full bg-[#1a5f5a] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-teal-900/25 transition-all hover:-translate-y-0.5 hover:bg-[#0d3d3a]"
              >
                Découvrir la solution
              </a>
              <a
                href="#conformite"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#conformite")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center rounded-full border border-[#1a5f5a]/20 bg-white/60 px-7 py-3.5 text-sm font-semibold text-[#1a5f5a] backdrop-blur transition-all hover:border-[#1a5f5a]/40 hover:bg-white"
              >
                Conformité HDS & RGPD
              </a>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {heroStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className="rounded-2xl bg-white/70 p-3 shadow-sm ring-1 ring-[#1a5f5a]/8 backdrop-blur sm:p-4"
                >
                  <p className="font-[Fraunces] text-xl font-semibold text-[#0d3d3a] sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#1a5f5a]/70 sm:text-xs">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-[#98FF98]/50 via-[#ADD8E6]/40 to-[#E6E6FA]/60 blur-xl" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-teal-900/20 ring-1 ring-white/60">
                <motion.img
                  style={{ y: yPhoto }}
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&q=80"
                  alt="Professionnel de santé utilisant une interface numérique"
                  className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d3d3a]/55 via-transparent to-transparent" />
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5ecfc4]">
                    Pipeline IA isolé
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0d3d3a]">
                    Inférence sécurisée · résultats prêts pour validation
                    clinique
                  </p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#F5F5F5]">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#1a5f5a] to-[#98FF98]"
                      initial={{ width: "0%" }}
                      animate={{ width: "86%" }}
                      transition={{ delay: 1.1, duration: 1.2 }}
                    />
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -right-2 top-8 hidden rounded-2xl bg-[#0d3d3a] p-3 text-white shadow-xl sm:block lg:-right-4"
              >
                <p className="text-[10px] uppercase tracking-wider text-[#98FF98]">
                  Session MFA
                </p>
                <p className="text-sm font-semibold">Authentifié</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section id="solution" className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#1a5f5a]">
              La solution
            </p>
            <h2 className="font-[Fraunces] text-3xl font-semibold tracking-tight text-[#0d3d3a] sm:text-4xl">
              Une application web santé conçue pour l&apos;exigence clinique
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1a5f5a]/80 sm:text-lg">
              Espace professionnel pour la saisie et la consultation des
              résultats IA, interface d&apos;administration pour les comptes, les
              rôles et le suivi des logs — le tout sur une stack moderne et
              sécurisée.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Frontend React / TypeScript responsive et accessible",
                "API sécurisée, PostgreSQL chiffrée, CI/CD Docker",
                "Modèles IA hébergés dans l'environnement HDS",
              ].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 text-sm text-[#0d3d3a] sm:text-base"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#98FF98]/80 text-[10px] font-bold text-[#0d3d3a]">
                    ✓
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="overflow-hidden rounded-[1.75rem] shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80"
                    alt="Équipe médicale en environnement hospitalier"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="rounded-[1.75rem] bg-gradient-to-br from-[#1a5f5a] to-[#0d3d3a] p-5 text-white shadow-lg">
                  <p className="font-[Fraunces] text-3xl font-semibold">V1</p>
                  <p className="mt-1 text-sm text-white/75">
                    Mise en ligne & maintenance évolutive
                  </p>
                </div>
              </div>
              <div className="space-y-3 pt-8 sm:space-y-4 sm:pt-12">
                <div className="rounded-[1.75rem] bg-[#E6E6FA] p-5 shadow-md">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1a5f5a]/70">
                    Cloisonnement
                  </p>
                  <p className="mt-2 font-[Fraunces] text-lg font-semibold text-[#0d3d3a]">
                    Dev · Recette · Production
                  </p>
                </div>
                <div className="overflow-hidden rounded-[1.75rem] shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80"
                    alt="Visualisation de données médicales et innovation"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="fonctionnalites"
        className="relative overflow-hidden bg-[#0d3d3a] py-20 text-white sm:py-24"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#5ecfc4]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#98FF98]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#98FF98]"
            >
              Fonctionnalités principales
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-[Fraunces] text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Tout ce dont les équipes ont besoin pour une V1 solide
            </motion.h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature, i) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10 backdrop-blur-sm transition-shadow hover:shadow-2xl hover:shadow-black/20"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d3d3a] via-[#0d3d3a]/30 to-transparent" />
                  <span
                    className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold text-[#0d3d3a]"
                    style={{ backgroundColor: feature.accent }}
                  >
                    Module {i + 1}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-[Fraunces] text-xl font-semibold sm:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <DashboardPreview />

      <section
        id="conformite"
        className="relative bg-gradient-to-b from-white to-[#E6E6FA]/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#1a5f5a]">
                Sécurité & conformité
              </p>
              <h2 className="font-[Fraunces] text-3xl font-semibold tracking-tight text-[#0d3d3a] sm:text-4xl">
                HDS, RGPD et traçabilité au cœur de l&apos;architecture
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#1a5f5a]/80 lg:text-right">
              Chiffrement, cloisonnement des environnements, moindre privilège
              et documentation claire — une base sereine pour la production.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {complianceItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="rounded-[1.75rem] bg-white p-6 shadow-[0_12px_40px_rgba(26,95,90,0.06)] ring-1 ring-[#1a5f5a]/6"
              >
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold text-[#0d3d3a]"
                  style={{
                    backgroundColor:
                      i % 2 === 0 ? "#98FF98" : i === 1 ? "#ADD8E6" : "#E6E6FA",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-[Fraunces] text-lg font-semibold text-[#0d3d3a]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1a5f5a]/75">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-[#1a5f5a]/8"
          >
            <div className="grid lg:grid-cols-5">
              <div className="relative lg:col-span-2">
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=900&q=80"
                  alt="Environnement médical moderne et technologique"
                  className="h-56 w-full object-cover sm:h-72 lg:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10 lg:bg-gradient-to-r lg:from-transparent lg:to-white/30" />
              </div>
              <div className="flex flex-col justify-center bg-white p-6 sm:p-8 lg:col-span-3 lg:p-10">
                <h3 className="font-[Fraunces] text-2xl font-semibold text-[#0d3d3a]">
                  Confidentialité avant tout
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1a5f5a]/80 sm:text-base">
                  Accès au prototype conditionné par un accord de
                  confidentialité. Aucune donnée réelle hors production.
                  Journalisation complète des accès et des actions.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["TLS", "Chiffrement au repos", "MFA", "Audit trail", "HDS"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F5F5F5] px-3 py-1.5 text-xs font-semibold text-[#1a5f5a] ring-1 ring-[#1a5f5a]/10"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="parcours" className="relative bg-[#F5F5F5] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#1a5f5a]">
              Flux de travail
            </p>
            <h2 className="font-[Fraunces] text-3xl font-semibold tracking-tight text-[#0d3d3a] sm:text-4xl">
              Du devis à la mise en ligne HDS
            </h2>
          </div>

          <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-transparent via-[#5ecfc4] to-transparent lg:block" />
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative rounded-[1.75rem] bg-white p-6 shadow-[0_12px_40px_rgba(26,95,90,0.06)] ring-1 ring-[#1a5f5a]/6"
              >
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1a5f5a] to-[#5ecfc4] font-[Fraunces] text-lg font-semibold text-white shadow-lg shadow-teal-900/20">
                  {step.step}
                </span>
                <h3 className="font-[Fraunces] text-lg font-semibold text-[#0d3d3a]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1a5f5a]/75">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mt-14 overflow-hidden rounded-[2rem] bg-[#1a5f5a] px-6 py-10 text-center text-white shadow-2xl sm:px-10 sm:py-14"
          >
            <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-[#98FF98]/20 blur-2xl" />
            <div className="pointer-events-none absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-[#ADD8E6]/25 blur-2xl" />
            <h3 className="relative font-[Fraunces] text-2xl font-semibold sm:text-3xl lg:text-4xl">
              Prêt à lancer l&apos;étude de votre V1 ?
            </h3>
            <p className="relative mx-auto mt-3 max-w-xl text-sm text-white/75 sm:text-base">
              Prototype et dossier de conception déjà disponibles pour préparer
              le chiffrage détaillé, les délais et le déploiement HDS.
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0d3d3a] shadow-lg transition-all hover:-translate-y-0.5"
              >
                Revenir à la présentation
              </a>
              <span className="rounded-full border border-white/25 px-5 py-3 text-xs font-medium text-white/80">
                Accord de confidentialité requis
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
