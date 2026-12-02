export const navLinks = [
  { label: "Solution", href: "#solution" },
  { label: "Fonctionnalités", href: "#fonctionnalites" },
  { label: "Tableau de bord", href: "#tableau-de-bord" },
  { label: "Conformité", href: "#conformite" },
  { label: "Parcours", href: "#parcours" },
];

export const heroStats = [
  { value: "100%", label: "Données pseudonymisées" },
  { value: "HDS", label: "Hébergement certifié" },
  { value: "MFA", label: "Authentification renforcée" },
  { value: "24/7", label: "Supervision & audit" },
];

export const features = [
  {
    title: "Authentification sécurisée",
    description:
      "Connexion MFA, gestion fine des rôles et principe du moindre privilège pour chaque professionnel de santé.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    accent: "#5ecfc4",
  },
  {
    title: "Données non identifiantes",
    description:
      "Saisie et traitement de données de santé anonymisées ou pseudonymisées, conformément au RGPD.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    accent: "#98FF98",
  },
  {
    title: "Modules d'intelligence artificielle",
    description:
      "Analyse, aide à la décision et génération de résultats via un pipeline d'inférence isolé en environnement HDS.",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    accent: "#ADD8E6",
  },
  {
    title: "Journalisation & audit",
    description:
      "Traçabilité complète des accès et des actions, avec restitution claire pour les équipes qualité et sécurité.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    accent: "#E6E6FA",
  },
];

export const dashboardMetrics = [
  { label: "Analyses IA", value: 1284, delta: "+18%", color: "#1a5f5a" },
  { label: "Professionnels actifs", value: 96, delta: "+6%", color: "#5ecfc4" },
  { label: "Alertes conformité", value: 3, delta: "-40%", color: "#98FF98" },
  { label: "Sessions auditées", value: 4521, delta: "+12%", color: "#7b8fd4" },
];

export const chartWeekly = [
  { day: "Lun", analyses: 42, validations: 28 },
  { day: "Mar", analyses: 58, validations: 36 },
  { day: "Mer", analyses: 51, validations: 40 },
  { day: "Jeu", analyses: 74, validations: 52 },
  { day: "Ven", analyses: 68, validations: 48 },
  { day: "Sam", analyses: 32, validations: 20 },
  { day: "Dim", analyses: 24, validations: 16 },
];

export const aiInsights = [
  {
    title: "Score de risque clinique",
    score: 87,
    detail: "Cohorte pseudonymisée — tendance stable",
  },
  {
    title: "Qualité des saisies",
    score: 94,
    detail: "Taux de complétude des dossiers",
  },
  {
    title: "Couverture MFA",
    score: 99,
    detail: "Comptes professionnels sécurisés",
  },
];

export const complianceItems = [
  {
    title: "Hébergement HDS",
    text: "Infrastructure conteneurisée chez un hébergeur certifié, avec cloisonnement des environnements.",
  },
  {
    title: "Chiffrement bout en bout",
    text: "TLS en transit, chiffrement au repos, sauvegardes chiffrées et gestion sécurisée des secrets.",
  },
  {
    title: "RGPD & minimisation",
    text: "Pseudonymisation, registre des traitements et analyse d'impact selon les exigences métier.",
  },
  {
    title: "Plan de reprise",
    text: "Supervision continue, tests de vulnérabilité et procédures de reprise d'activité documentées.",
  },
];

export const workflowSteps = [
  {
    step: "01",
    title: "Accord & prototype",
    text: "Signature de l'accord de confidentialité et présentation du dossier de conception.",
  },
  {
    step: "02",
    title: "Étude & devis",
    text: "Analyse du besoin, chiffrage détaillé des coûts et des délais de la V1.",
  },
  {
    step: "03",
    title: "Développement itératif",
    text: "Livraisons intermédiaires, recettes métier et ajustements continus.",
  },
  {
    step: "04",
    title: "Mise en ligne HDS",
    text: "Déploiement sécurisé, maintenance corrective et évolutive.",
  },
];

export const footerLinks = {
  produit: [
    { label: "Espace professionnel", href: "#solution" },
    { label: "Administration", href: "#fonctionnalites" },
    { label: "Modules IA", href: "#tableau-de-bord" },
  ],
  legal: [
    { label: "Mentions légales", href: "#mentions" },
    { label: "Politique de confidentialité", href: "#mentions" },
    { label: "RGPD", href: "#conformite" },
  ],
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};
