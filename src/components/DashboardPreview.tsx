import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  aiInsights,
  chartWeekly,
  dashboardMetrics,
} from "../data/mock";

const maxAnalyses = Math.max(...chartWeekly.map((d) => d.analyses));

const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"vue" | "ia" | "audit">("vue");

  return (
    <section
      id="tableau-de-bord"
      className="relative overflow-hidden bg-[#F5F5F5] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(173,216,230,0.35),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#1a5f5a]"
          >
            Espace professionnel
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="font-[Fraunces] text-3xl font-semibold tracking-tight text-[#0d3d3a] sm:text-4xl lg:text-5xl"
          >
            Un tableau de bord vivant, pensé pour décider vite
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-base leading-relaxed text-[#1a5f5a]/80 sm:text-lg"
          >
            Restitution des résultats IA, indicateurs de conformité et
            historique des actions — le tout dans une interface fluide et
            responsive.
          </motion.p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              { id: "vue", label: "Vue d'ensemble" },
              { id: "ia", label: "Insights IA" },
              { id: "audit", label: "Journal d'audit" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-[#1a5f5a] text-white shadow-lg shadow-teal-900/20"
                  : "bg-white text-[#1a5f5a] ring-1 ring-[#1a5f5a]/10 hover:bg-[#E6E6FA]/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "vue" && (
            <motion.div
              key="vue"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="grid gap-4 lg:grid-cols-12"
            >
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-4 lg:grid-cols-1">
                {dashboardMetrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="rounded-3xl bg-white p-4 shadow-[0_12px_40px_rgba(26,95,90,0.06)] ring-1 ring-[#1a5f5a]/6 sm:p-5"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#1a5f5a]/65">
                        {m.label}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor: `${m.color}22`,
                          color: m.color,
                        }}
                      >
                        {m.delta}
                      </span>
                    </div>
                    <p className="font-[Fraunces] text-2xl font-semibold text-[#0d3d3a] sm:text-3xl">
                      {m.value.toLocaleString("fr-FR")}
                    </p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#F5F5F5]">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: m.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${55 + i * 10}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="rounded-[2rem] bg-white p-5 shadow-[0_20px_60px_rgba(26,95,90,0.08)] ring-1 ring-[#1a5f5a]/6 sm:p-6 lg:col-span-8">
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-[Fraunces] text-xl font-semibold text-[#0d3d3a]">
                      Activité hebdomadaire
                    </h3>
                    <p className="text-sm text-[#1a5f5a]/65">
                      Analyses IA vs validations cliniques
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#1a5f5a]" />
                      Analyses
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#5ecfc4]" />
                      Validations
                    </span>
                  </div>
                </div>
                <div className="flex h-52 items-end gap-2 sm:h-64 sm:gap-3">
                  {chartWeekly.map((d, i) => (
                    <div
                      key={d.day}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <div className="relative flex h-40 w-full items-end justify-center gap-1 sm:h-48">
                        <motion.div
                          className="w-[42%] rounded-t-xl bg-gradient-to-t from-[#0d3d3a] to-[#1a5f5a]"
                          initial={{ height: 0 }}
                          whileInView={{
                            height: `${(d.analyses / maxAnalyses) * 100}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: i * 0.07,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{ filter: "brightness(1.15)" }}
                        />
                        <motion.div
                          className="w-[42%] rounded-t-xl bg-gradient-to-t from-[#3aa89e] to-[#5ecfc4]"
                          initial={{ height: 0 }}
                          whileInView={{
                            height: `${(d.validations / maxAnalyses) * 100}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: 0.1 + i * 0.07,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{ filter: "brightness(1.1)" }}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-[#1a5f5a]/70 sm:text-xs">
                        {d.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "ia" && (
            <motion.div
              key="ia"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="grid gap-4 md:grid-cols-3"
            >
              {aiInsights.map((insight, i) => (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_16px_50px_rgba(26,95,90,0.08)] ring-1 ring-[#1a5f5a]/6"
                >
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#E6E6FA]/80 blur-2xl" />
                  <div className="relative mb-6 flex items-center justify-center">
                    <svg viewBox="0 0 120 120" className="h-28 w-28">
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="#F5F5F5"
                        strokeWidth="10"
                      />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke={i === 1 ? "#98FF98" : "#5ecfc4"}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 52}
                        initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                        animate={{
                          strokeDashoffset:
                            2 * Math.PI * 52 * (1 - insight.score / 100),
                        }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        transform="rotate(-90 60 60)"
                      />
                      <text
                        x="60"
                        y="64"
                        textAnchor="middle"
                        className="fill-[#0d3d3a]"
                        style={{
                          fontFamily: "Fraunces, serif",
                          fontSize: "28px",
                          fontWeight: 600,
                        }}
                      >
                        {insight.score}
                      </text>
                    </svg>
                  </div>
                  <h3 className="font-[Fraunces] text-lg font-semibold text-[#0d3d3a]">
                    {insight.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#1a5f5a]/70">
                    {insight.detail}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "audit" && (
            <motion.div
              key="audit"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="overflow-hidden rounded-[2rem] bg-white shadow-[0_16px_50px_rgba(26,95,90,0.08)] ring-1 ring-[#1a5f5a]/6"
            >
              <div className="border-b border-[#1a5f5a]/8 px-5 py-4 sm:px-6">
                <h3 className="font-[Fraunces] text-xl font-semibold text-[#0d3d3a]">
                  Dernières actions tracées
                </h3>
                <p className="text-sm text-[#1a5f5a]/65">
                  Journalisation centralisée — données non identifiantes
                </p>
              </div>
              <ul className="divide-y divide-[#1a5f5a]/6">
                {[
                  {
                    time: "09:42",
                    actor: "Dr. Moreau",
                    action: "Validation d'un résultat IA",
                    level: "Info",
                  },
                  {
                    time: "09:18",
                    actor: "Admin système",
                    action: "Mise à jour des droits du rôle clinicien",
                    level: "Sécurité",
                  },
                  {
                    time: "08:55",
                    actor: "Dr. Benali",
                    action: "Saisie d'un dossier pseudonymisé",
                    level: "Info",
                  },
                  {
                    time: "08:31",
                    actor: "Module IA",
                    action: "Inférence terminée — cohorte #A-284",
                    level: "IA",
                  },
                  {
                    time: "08:02",
                    actor: "Supervision",
                    action: "Contrôle d'intégrité des sauvegardes",
                    level: "Conformité",
                  },
                ].map((row, i) => (
                  <motion.li
                    key={row.time + row.actor}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-[#F5F5F5]/80 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="flex items-start gap-3 sm:items-center">
                      <span className="mt-0.5 rounded-lg bg-[#E6E6FA] px-2 py-1 font-mono text-[11px] font-semibold text-[#1a5f5a] sm:mt-0">
                        {row.time}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#0d3d3a]">
                          {row.action}
                        </p>
                        <p className="text-xs text-[#1a5f5a]/60">{row.actor}</p>
                      </div>
                    </div>
                    <span className="w-fit rounded-full bg-[#ADD8E6]/40 px-3 py-1 text-[11px] font-semibold text-[#1a5f5a]">
                      {row.level}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DashboardPreview;
