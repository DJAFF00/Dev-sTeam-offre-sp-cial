/**
 * ============================================================
 *  DEV'S TEAM : DONNÉES MODIFIABLES DU SITE
 *  Tout ce que vous pouvez avoir envie de changer est ici :
 *  numéro WhatsApp, équipe, photos, projets du portfolio, prix…
 *  Les images se placent dans /public/images/
 * ============================================================
 */

export type PortfolioCategory = "pack" | "site";

export interface PortfolioLink {
  label: string;
  href: string;
}

export interface PortfolioProject {
  id: string;
  category: PortfolioCategory;
  name: string;
  sector: string;
  description: string;
  /** Pack complet : [capture fiche Google, capture site]. Site seul : [capture site]. */
  images: string[];
  links: PortfolioLink[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo: string;
}

export interface Benefit {
  icon: "map" | "globe" | "star" | "qr";
  title: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteData = {
  brand: {
    name: "Dev's Team",
    location: "Cotonou, Bénin",
    year: 2026,
  },

  /** Numéro au format international, sans « + » ni espaces. Ex : 22997000000 */
  whatsapp: {
    number: "2290190036274",
    display: "+229 01 90 03 62 74",
  },

  /** Messages pré-remplis à l'ouverture de WhatsApp */
  messages: {
    general: "Bonjour Dev's Team ! Je souhaite en savoir plus sur votre offre spéciale fêtes.",
    offer:
      "Bonjour Dev's Team ! Je souhaite profiter de l'offre spéciale fêtes (Site Web + Fiche Google + QR Code) à 60 000 FCFA pour mon entreprise.",
  },

  nav: [
    { label: "Avantages", href: "#avantages" },
    { label: "Nos Réalisations", href: "#realisations" },
    { label: "L’Offre Fêtes", href: "#offre" },
  ],

  hero: {
    badge: "OFFRE SPÉCIALE FÊTES • PLACES LIMITÉES",
    title:
      "Rendez votre entreprise visible sur Google et attirez plus de clients dès cette semaine.",
    subtitle:
      "Le pack digital tout-en-un conçu par Dev's Team pour les entreprises au Bénin : votre Fiche Google Maps officielle, votre Site Web professionnel et votre plaque QR Code pour récolter des avis clients.",
    primaryCta: "Profiter de l’offre à 60 000 FCFA",
    secondaryCta: "Voir nos réalisations",
    deliveryBadge: "Livraison complète en 3 à 5 jours",
  },

  benefits: [
    {
      icon: "map",
      title: "Visibilité immédiate sur Google & Maps",
      text: "Quand un client cherche votre activité à Cotonou ou Calavi, votre adresse exacte, votre numéro et l’itinéraire GPS s’affichent en premier.",
    },
    {
      icon: "globe",
      title: "Un Site Web professionnel qui rassure",
      text: "Fini d’envoyer des photos en vrac sur WhatsApp. Partagez un lien officiel avec vos services, vos réalisations et un bouton de contact direct.",
    },
    {
      icon: "star",
      title: "Jusqu’à 10 premiers avis offerts",
      text: "Nous vous accompagnons dès le lancement pour obtenir vos premiers avis positifs authentiques afin d’inspirer confiance immédiatement.",
    },
    {
      icon: "qr",
      title: "Votre Affiche QR Code prête à imprimer",
      text: "Nous générons votre plaque visuelle personnalisée (PDF haute qualité) à tirer et coller dans votre établissement : vos clients scannent et laissent leur note sur Google Maps en 10 secondes.",
    },
  ] as Benefit[],

  portfolio: {
    title: "Des projets réels, en ligne et visibles sur Google.",
    subtitle: "Voici ce que nous livrons à nos clients au Bénin.",
    filters: [
      { id: "all", label: "Tout voir" },
      { id: "pack", label: "Pack Complet (Google + Site)" },
      { id: "site", label: "Sites Web" },
    ],
    projects: [
      {
        id: "nova-patrimoine",
        category: "pack",
        name: "NOVA PATRIMOINE GROUPE",
        sector: "Agence immobilière à Cotonou",
        description:
          "Fiche Google validée et site vitrine en ligne : adresse, itinéraire, biens présentés et contact WhatsApp direct, le tout accessible depuis un seul lien à partager.",
        images: ["/images/nova-google.jpg", "/images/nova-site.jpg"],
        links: [
          { label: "Voir le site en direct", href: "https://nova-patrimoine-groupe.vercel.app/" },
          {
            label: "Voir sur Google Maps",
            href: "https://www.google.com/maps/place/NOVA+PATRIMOINE+GROUPE/@6.3816253,2.4845056,17z/data=!3m1!4b1!4m6!3m5!1s0x103cab504b5824b9:0x6d2955028f74132b!8m2!3d6.3816253!4d2.4845056!16s%2Fg%2F11p7fg_5kx?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D",
          },
        ],
      },
      {
        id: "projet-2",
        category: "site",
        name: "Hookwise Agency",
        sector: "Agence de publicités UGC",
        description:
          "Site de présentation d’une agence qui transforme ce que disent les clientes en publicités testables, le plus vite possible. Offres claires, méthode en 7 jours et prise de contact directe.",
        images: ["/images/projet-2.jpg"],
        links: [{ label: "Visiter le site ↗", href: "https://hookwise-site.vercel.app/" }],
      },
      {
        id: "projet-3",
        category: "site",
        name: "Lac de Beauté",
        sector: "Salon de coiffure et de beauté",
        description:
          "Site d’un salon mixte : coiffure, soins du visage, ongles, cils, sourcils et maquillage. Prestations, tarifs, galerie et réservation en quelques clics.",
        images: ["/images/projet-3.jpg"],
        links: [{ label: "Visiter le site ↗", href: "https://lac-de-beaute.vercel.app/" }],
      },
      {
        id: "projet-4",
        category: "site",
        name: "Lyte Avotrou",
        sector: "Restaurant & café",
        description:
          "Site d’un restaurant au cadre calme et confortable : riz, plats africains, pâtes, salades, cafés et smoothies. Menu, horaires et commande ou réservation sur WhatsApp.",
        images: ["/images/projet-4.jpg"],
        links: [{ label: "Visiter le site ↗", href: "https://lyte-avotrou.vercel.app/" }],
      },
    ] as PortfolioProject[],
  },

  /* Section équipe désactivée (non affichée). Pour la remettre : importer <Team /> dans app/page.tsx
     et ajouter le lien { label: "L’Équipe", href: "#equipe" } dans `nav`. */
  team: {
    title: "Trois développeurs passionnés dédiés à votre visibilité en ligne.",
    subtitle:
      "Pas d’intermédiaires ni de sous-traitance : vous échangez directement avec les concepteurs de votre projet à Cotonou.",
    members: [
      {
        name: "Jean-Claude HOUESSOU",
        role: "Co-fondateur & Développeur Full-Stack",
        bio: "Il conçoit l’architecture de chaque projet pour que votre site reste rapide, stable et facile à faire évoluer. Il vous accompagne de la première discussion jusqu’à la mise en ligne.",
        photo: "/images/jean-claude.jpg",
      },
      {
        name: "Gérick LATE",
        role: "Co-fondateur & Développeur Frontend / UI-UX",
        bio: "Il dessine des interfaces modernes pensées d’abord pour le smartphone. Son objectif : que vos clients trouvent l’information et vous contactent en quelques secondes.",
        photo: "/images/gerick.jpg",
      },
      {
        name: "Yahya AMOUSSA",
        role: "Co-fondateur & Développeur Web / Visibilité Locale",
        bio: "Il s’occupe de votre présence sur Google : fiche d’établissement, référencement, optimisation et vitesse du site, pour que vous apparaissiez quand on vous cherche.",
        photo: "/images/yahya.jpg",
      },
    ] as TeamMember[],
  },

  offer: {
    title: "Un tarif exceptionnel pour bien démarrer la nouvelle année.",
    intro:
      "Une seule somme, un seul interlocuteur, et votre entreprise est visible sur Google, avec un site à partager et un moyen simple de collecter des avis.",
    badge: "PROMO FIN D’ANNÉE",
    oldPrice: "120 000 FCFA — 150 000 FCFA",
    price: "60 000",
    currency: "FCFA",
    priceNote: "Paiement unique",
    includes: [
      "Création, configuration et validation de votre Fiche d’établissement Google",
      "Conception de votre Site Web vitrine moderne (100 % adapté mobile & ordinateur)",
      "Nom de domaine .com offert pendant 1 an + Hébergement rapide inclus",
      "Génération de votre Affiche QR Code personnalisée (prête à imprimer et coller dans votre local)",
      "Accompagnement pour vos 10 premiers avis Google",
      "Boutons de contact WhatsApp direct intégrés",
      "Livraison rapide sous 3 à 5 jours ouvrés",
    ],
    cta: "Réserver mon pack sur WhatsApp",
  },

  howItWorks: {
    title: "Comment ça marche ?",
    steps: [
      {
        title: "Échange sur WhatsApp & envoi de vos infos",
        text: "Vous nous écrivez, on vous pose quelques questions simples et vous nous envoyez vos informations.",
      },
      {
        title: "Création du site, de la fiche Google et du QR Code",
        text: "Nous construisons votre pack complet et vous montrons le résultat avant la mise en ligne.",
      },
      {
        title: "Mise en ligne & lancement de vos premiers avis",
        text: "Votre site et votre fiche sont en ligne, votre affiche est prête, et nous vous guidons pour vos 10 premiers avis.",
      },
    ] as Step[],
  },

  faq: {
    title: "Questions fréquentes",
    items: [
      {
        question: "Combien de temps ça prend ?",
        answer:
          "Comptez 3 à 5 jours ouvrés à partir du moment où vous nous avez envoyé vos informations. Plus vous répondez vite, plus la mise en ligne est rapide.",
      },
      {
        question: "Que dois-je fournir ?",
        answer:
          "Le nom de votre entreprise, votre adresse, votre numéro, vos horaires, votre logo si vous en avez un, quelques photos de votre activité et la liste de vos services. Si vous n’avez pas tout, on vous aide à compléter.",
      },
      {
        question: "Y a-t-il des frais mensuels cachés ?",
        answer:
          "Non. Tout est inclus la première année. Seul le renouvellement annuel du nom de domaine, environ 10 000 FCFA, sera à prévoir l’année suivante.",
      },
    ] as FaqItem[],
  },

  ctaBand: {
    title: "Prêt à rendre votre entreprise visible sur Google ?",
    text: "Écrivez-nous sur WhatsApp : nous vous répondons directement et lançons votre projet dès cette semaine.",
    button: "Lancer mon projet",
  },

  footer: {
    description: "Fiche Google, site web et avis clients pour les entreprises du Bénin, depuis Cotonou.",
  },
};
