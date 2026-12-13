import type { IconName } from "@/app/lib/icons";

export type Article = {
  slug: string;
  tag: string;
  tagBg: string;
  tagColor: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image?: string;
  body: {
    lead: string;
    sections: { subtitle?: string; content: string }[];
    quote?: { text: string; author: string };
    keyFacts: { icon: IconName; label: string; value: string }[];
  };
};

export const articles: Article[] = [
  {
    slug: "gitex-africa-2025",
    tag: "Événement",
    tagBg: "#FFF0E0",
    tagColor: "#E87020",
    title: "A'mansi met en lumière l'innovation laitière africaine à GITEX Africa",
    excerpt:
      "Présente à GITEX Africa, A'mansi a dévoilé Proxilait, sa solution numérique conçue pour moderniser la filière laitière et connecter les acteurs du secteur.",
    date: "12 mars 2025",
    readTime: "4 min",
    image: "/images/gitex.jpg",
    body: {
      lead: "Du 3 au 5 mars 2025, A'mansi a participé à GITEX Africa à Marrakech, l'un des plus grands événements technologiques du continent. Une présence remarquée qui a permis de faire rayonner l'innovation laitière nigérienne à l'échelle internationale.",
      sections: [
        {
          subtitle: "Proxilait au cœur de la démonstration",
          content:
            "Sur son stand, l'équipe A'mansi a présenté Proxilait, la plateforme numérique qui connecte éleveurs, transformateurs, distributeurs et consommateurs au sein d'une même chaîne de valeur. Les visiteurs ont pu découvrir en direct les fonctionnalités de traçabilité, de gestion des collectes et de suivi des livraisons.",
        },
        {
          subtitle: "Des rencontres qui ouvrent des portes",
          content:
            "L'événement a été l'occasion de nouer des contacts avec des investisseurs, des partenaires institutionnels et des acteurs du secteur agri-tech africain. Plusieurs discussions sont en cours pour des partenariats techniques et financiers qui pourraient accélérer le déploiement de Proxilait dans d'autres pays de la région.",
        },
        {
          subtitle: "Une vitrine pour le Niger",
          content:
            "La participation d'A'mansi à GITEX Africa illustre la capacité des entrepreneurs nigériens à développer des solutions numériques adaptées aux réalités locales et exportables à l'échelle du continent. Une fierté pour toute la filière.",
        },
      ],
      quote: {
        text: "Proxilait n'est pas seulement une application. C'est une infrastructure pour toute la filière laitière nigérienne. GITEX nous a permis de montrer que l'innovation vient aussi du Sahel.",
        author: "Équipe A'mansi, GITEX Africa 2025",
      },
      keyFacts: [
        { icon: "Globe2", label: "Lieu", value: "Marrakech, Maroc" },
        { icon: "Calendar", label: "Date", value: "3 – 5 mars 2025" },
        { icon: "Handshake", label: "Contacts établis", value: "12+ partenaires" },
      ],
    },
  },
  {
    slug: "formation-femmes-migrantes-p2p",
    tag: "Formation",
    tagBg: "#E8F1F7",
    tagColor: "#1A5276",
    title: "Trois femmes migrantes diplômées de la laiterie A'mansi grâce au projet Pathways to Protection",
    excerpt:
      "Dans le cadre du projet Pathways to Protection (P2P), A'mansi a formé pendant 90 jours trois femmes migrantes aux métiers de la transformation laitière — tchoukou, wagashi, fromage frais et yaourt — avant une remise de kits et d'attestations à Niamey.",
    date: "10 déc. 2026",
    readTime: "3 min",
    image: "/images/news/p2p.jpeg",
    body: {
      lead: "Il y a trois mois, trois femmes migrantes poussaient la porte de la laiterie-fromagerie A'mansi avec l'envie d'apprendre. Le jeudi 10 décembre 2026, au Complexe Ali Bandiaré à Niamey, elles ont reçu kits et attestations des mains de la Croix-Rouge nigérienne, au terme d'une formation de 90 jours menée dans le cadre du projet Pathways to Protection (P2P).",
      sections: [
        {
          subtitle: "Une formation complète aux métiers laitiers",
          content:
            "Pendant trois mois, les trois femmes ont appris pas à pas les techniques de transformation du lait local : tchoukou, wagashi, fromage frais et yaourt. Une formation pratique, transmise avec patience au sein de l'atelier A'mansi, pour leur donner un savoir-faire directement mobilisable.",
        },
        {
          subtitle: "Un partenariat au service de l'inclusion",
          content:
            "Le projet Pathways to Protection (P2P) est porté par la Croix-Rouge nigérienne et financé par la Croix-Rouge danoise, avec le soutien de l'incubateur CIPMEN qui a facilité la mise en relation avec A'mansi. Il s'appuie aussi sur un large réseau de partenaires humanitaires et institutionnels engagés auprès des personnes migrantes au Niger — CICR, OIM, HCR, Danish Refugee Council, Norwegian Refugee Council, Mixed Migration Centre et Caritas Niger.",
        },
        {
          subtitle: "Un kit pour se lancer",
          content:
            "Au-delà de l'attestation, chaque femme formée a reçu un kit de démarrage pour se lancer dans une activité de transformation laitière — une étape concrète vers l'autonomie économique.",
        },
      ],
      quote: {
        text: "Être l'une de leurs marraines est un immense honneur. Les voir fières, attestation en main, nous a fait chaud au cœur.",
        author: "Équipe A'mansi",
      },
      keyFacts: [
        { icon: "GraduationCap", label: "Femmes formées", value: "3" },
        { icon: "Calendar", label: "Durée", value: "90 jours de formation" },
        { icon: "MapPin", label: "Lieu", value: "Complexe Ali Bandiaré, Niamey" },
      ],
    },
  },
  {
    slug: "formation-proxilait-inno-past",
    tag: "Numérique",
    tagBg: "#F0EAFB",
    tagColor: "#6B3FA0",
    title: "Proxilait outille les acteurs de la filière lait lors d'une session de formation à Niamey",
    excerpt:
      "Le 21 septembre 2026 à Niamey, A'mansi a organisé, dans le cadre du projet INNO-PAST Réseau, une session de formation à la plateforme Proxilait pour rapprocher producteurs, transformateurs, distributeurs et consommateurs de la filière lait.",
    date: "21 sept. 2026",
    readTime: "3 min",
    image: "/images/news/formation-users.jpeg",
    body: {
      lead: "Et si le numérique devenait un véritable moteur pour la filière lait au Niger ? C'est tout l'enjeu de Proxilait. Ce lundi 21 septembre 2026 à Niamey, les acteurs de la filière ont participé à une session de formation consacrée à l'utilisation de cette plateforme, conçue pour rapprocher producteurs, transformateurs, distributeurs et consommateurs.",
      sections: [
        {
          subtitle: "Une plateforme pour connecter toute la filière",
          content:
            "Portée notamment par A'mansi, Proxilait ouvre de nouvelles possibilités pour mieux valoriser le lait local, améliorer la visibilité des produits et faciliter leur commercialisation auprès des acteurs du secteur.",
        },
        {
          subtitle: "Issue du Hackathon pastoral",
          content:
            "Cette formation marque une étape importante vers une meilleure appropriation des innovations issues du Hackathon pastoral et leur déploiement au bénéfice des acteurs de la filière, dans le cadre du projet INNO-PAST Réseau.",
        },
        {
          subtitle: "Un partenariat multi-acteurs",
          content:
            "A'mansi a mené cette session aux côtés du RBM (Réseau Billital Maroobé), de l'ANSI et du CIPMEN, avec l'appui de la Direction du développement et de la coopération suisse (DDC) — pour faire du numérique un levier au service d'une filière lait plus connectée, visible et accessible.",
        },
      ],
      keyFacts: [
        { icon: "CalendarDays", label: "Date", value: "21 septembre 2026" },
        { icon: "MapPin", label: "Lieu", value: "Niamey" },
        { icon: "Handshake", label: "Partenaires", value: "A'mansi, RBM, ANSI, CIPMEN, DDC" },
      ],
    },
  },
  {
    slug: "ag-ip-lait-2026",
    tag: "Filière",
    tagBg: "#F3EADB",
    tagColor: "#8A5A2B",
    title: "A'mansi prend part à l'Assemblée Générale de l'Interprofession Lait du Niger",
    excerpt:
      "Du 13 au 14 octobre 2026 à Niamey, A'mansi a participé, aux côtés des autres membres de l'IP-Lait, à l'Assemblée Générale Ordinaire consacrée à la gouvernance et au renforcement de la filière laitière nigérienne.",
    date: "14 oct. 2026",
    readTime: "3 min",
    image: "/images/news/AG-IP-Lait.jpeg",
    body: {
      lead: "Le lait local, une richesse à valoriser. Du 13 au 14 octobre 2026, A'mansi a pris part, au Grand Hôtel de Niamey, à l'Assemblée Générale Ordinaire de l'Interprofession Lait du Niger (IP-Lait), aux côtés des autres acteurs de la filière.",
      sections: [
        {
          subtitle: "Une gouvernance exemplaire pour une filière plus forte",
          content:
            "Cette rencontre a mis en lumière l'importance d'une gouvernance exemplaire pour bâtir une filière laitière plus forte, inclusive et performante, réunissant les acteurs de la production, de la collecte et de la transformation.",
        },
        {
          subtitle: "Transparence et redevabilité au cœur des échanges",
          content:
            "À travers l'examen des normes et procédures de l'interprofession, les membres — dont A'mansi — ont réaffirmé leur volonté de renforcer la transparence, la redevabilité et la collaboration entre les différents maillons de la chaîne de valeur laitière.",
        },
        {
          subtitle: "Valoriser le lait local, un enjeu de développement",
          content:
            "Pour A'mansi, valoriser le lait local, c'est soutenir les producteurs, créer des opportunités économiques et contribuer au développement du Niger — une conviction au cœur de son engagement au sein de l'IP-Lait.",
        },
      ],
      keyFacts: [
        { icon: "Calendar", label: "Dates", value: "13 – 14 octobre 2026" },
        { icon: "MapPin", label: "Lieu", value: "Grand Hôtel, Niamey" },
        { icon: "Landmark", label: "Organisation", value: "Interprofession Lait du Niger (IP-Lait)" },
      ],
    },
  },
];
