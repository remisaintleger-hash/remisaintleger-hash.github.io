/* ============================================================
   AJOUTE TES PROJETS ICI.
   Pour un nouveau projet : copie un bloc { ... } entre les
   crochets. Le site génère automatiquement galerie, navigation
   et pages détail à partir de cette liste.
   ============================================================ */

const PROJECTS = [
      {
    slug: "Justine",
    title: "COMING SOON...",
    role: "Chef opérateur",
    year: "Dec. 2026 - Now",
    layout: "full",
    format: "16:9",
    image: "",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20JustineSite.mp4",
    videoStart: 0,
    videoLoop: 47.4,
    textAlign: "right",
    description: "LM Docu-Fiction - Faux documentaire horrifique."
  },
  {
    slug: "perdu-sans-toi",
    title: "Perdu sans toi",
    role: "Réalisateur / Chef opérateur",
    year: "Apr. 2026",
    layout: "half",
    format: "cinemascope",
    image: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/PST-StillHover.png",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20PST-Site.mp4",
    videoStart: 17,
    videoLoop: 26.88,
    textAlign: "right",
    description: "Réalisation d'un court métrage dans le cadre du concours pour la SATIS."
  },
        {
    slug: "Yumi",
    title: "Yumi",
    role: "Chef opérateur / Acteur",
    year: "Aug. 2025",
    layout: "half",
    image: "assets/projet-02.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20Yumi-Site2.mp4",
    videoStart: 0,
    videoLoop: 50,
    textAlign: "center",
    description: "Court métrage primé au Festival Frayeurs Phocéennes 2025 - Prix Citoyen."
  },
    {
    slug: "Under Eyes",
    title: "Under Eyes",
    role: "Réalisateur / Chef opérateur",
    year: "2025/26",
    layout: "two-thirds",
    image: "assets/projet-03.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20UnderEyes-Site.mp4",
    videoStart: 0,
    videoLoop: 58,
    textAlign: "left",
    description: "Réalisation d'un pilote de série. Des jeunes explorent un urbex, l'un d'eux disparaît. Entre drame et enquête, Arnault, l'épicier du coin, tente de démeler le vrai du faux."
  },
      {
    slug: "The Plan",
    title: "The Plan",
    role: "Monteur / 2nd Ass. Camera",
    year: "2026",
    layout: "third",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20ThePlanTeaser22-Final.mp4",
    videoStart: 0,
    videoLoop: 15,
    textAlign: "left",
    description: "Pilote de série, coming soon..."
  },
      {
    slug: "Tout en couleurs",
    title: "Tout en couleurs",
    role: "Réalisateur / Chef opérateur / Monteur",
    year: "Feb. 2026",
    layout: "third",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20TEC-Site.mp4",
    videoStart: 0,
    videoLoop: 31,
    textAlign: "left",
    description: "Film réalisé dans le cadre du 48h du BDE Arts du Spectacle - Thème : La couleur des sentiments"
  },
      ,{
    slug: "CLIP - Pas de Time",
    title: "CLIP - Pas de Time",
    role: "Réalisateur / Chef opérateur / Monteur",
    year: "2026",
    layout: "half",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20P2T-Site.mp4",
    videoStart: 0,
    videoLoop: 60,
    textAlign: "left",
    description: "Clip réalisé pour l'artiste émergent Peguy - Kompa."
  }
    ,{
    slug: "Last-summer",
    title: "Last Summer",
    role: "Chef opérateur",
    year: "Sept. 2026",
    layout: "half",
    image: "assets/projet-02.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20TGS-Site.mp4",
    videoStart: 0,
    videoLoop: 41.5,
    textAlign: "center",
    description: "Capturer les souvenirs d'un dernier été ensemble en 24 images par seconde."
  },
      {
    slug: "Les Faiseurs de mémoire",
    title: "Les Faiseurs de mémoire",
    role: "Réalisateur / Chef opérateur / Monteur",
    year: "Oct. > Dec.2024",
    layout: "two-thirds",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20F2M-Site.mp4",
    videoStart: 0,
    videoLoop: 24,
    textAlign: "left",
    description: "Entre héritage et magie, les faiseurs de mémoire perpétuent une mission mystique : celle de préserver les souvenirs des vivants pour les générations futures."
  }
      ,{
    slug: "Herrata",
    title: "Herrata",
    role: "Chef opérateur / Etalonneur",
    year: "Aug. 2026",
    layout: "third",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20Herrata-Site.mp4",
    videoStart: 0,
    videoLoop: 56,
    textAlign: "left",
    description: "Court métrage d'horreur pour le Festival Frayeurs Phocéennes 2026 - Selectionné."
  }
      ,{
    slug: "CLIP - Matin Velours",
    title: "CLIP - Matin Velours",
    role: "Chef opérateur / Monteur / Etalonneur",
    year: "2024",
    layout: "third",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20MV-Site.mp4",
    videoStart: 0,
    videoLoop: 34,
    textAlign: "left",
    description: "Clip réalisé avec Julien Richard-Thomson pour le groupe Ba Bahou."
  }
  ,{
    slug: "Comment j'ai adopté un gnou",
    title: "Comment j'ai adopté un gnou",
    role: "Réalisateur / Chef opérateur / Monteur",
    year: "2024",
    layout: "half",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20Gnou-Site.mp4",
    videoStart: 0,
    videoLoop: 56,
    textAlign: "left",
    description: "Mon tout premier court métrage, pour le Bac de spécialité cinéma."
  }
    ,{
    slug: "Genius Loci",
    title: "Genius Loci",
    role: "Réalisateur / Chef opérateur / Monteur",
    year: "2023",
    layout: "half",
    image: "assets/projet-04.jpg",
    video: "https://gdxihbknzvkqcmomjpov.supabase.co/storage/v1/object/public/Rems%20Portfolio/Adobe%20Express%20-%20Genius-Site.mp4",
    videoStart: 0,
    videoLoop: 60,
    textAlign: "left",
    description: "Court métrage de fin d'année de 1ère, Lycée Mendès."
  }
];