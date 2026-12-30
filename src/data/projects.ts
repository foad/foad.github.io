export type ProjectLink = {
  label: string;
  href?: string;
  pending?: boolean;
  note?: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  blurb: string;
  image?: string;
  imageAlt?: string;
  darkImage?: boolean;
  links: ProjectLink[];
  featured: boolean;
};

const PROJECTS: Project[] = [
  {
    id: "format-sensitivity-reranking",
    title: "Format Sensitivity in Reranking",
    subtitle: "MSc dissertation, University of Bath",
    blurb:
      "A two-phase study of how the serialisation of metadata affects cross-encoder reranker scores. The first phase characterises the effect, the second trains a LoRA adapter with a combined ranking-and-invariance objective.",
    image: "/reranking.png",
    imageAlt: "Scatter plot of the six models across the two failure modes.",
    links: [
      {
        label: "Companion repository",
        href: "https://github.com/foad/format-sensitivity-reranking",
      },
      {
        label: "Paper",
        pending: true,
        note: "awaiting grading",
      },
    ],
    featured: true,
  },
  {
    id: "terra",
    title: "TERRA",
    subtitle: "UNDP, Build the Future of Crisis Mapping Challenge",
    blurb:
      "An offline-first community-focused progressive web app for crowdsourced damage assessment in the aftermath of a crisis. 2nd place finisher.",
    image: "/terra.webp",
    imageAlt:
      "The TERRA dashboard showing a live damage heatmap on a map, alongside the mobile reporting flow.",
    links: [
      { label: "Project Write-up", href: "https://terra.foad.dev" },
      {
        label: "Challenge Details",
        href: "https://www.undp.org/news/undp-calls-innovators-build-digital-tools-crisis-impact-reporting",
      },
    ],
    featured: true,
  },
  {
    id: "cleanair-milan",
    title: "CleanAir Milan",
    subtitle: "A2A International Innovation Challenge",
    blurb:
      "A prototype for turning electricity substations into neighbourhood air quality displays, with local walking routes, a CO2 savings leaderboard, and a companion mobile app. Top 5 finalist.",
    image: "/cleanair.webp",
    imageAlt:
      "An air quality map of the Milan area beside a neighbourhood map with a marked walking route.",
    links: [
      {
        label: "Challenge Details",
        href: "https://www.innocentive.com/challenges/integrating-community-services-into-above-ground-secondary-substations/",
      },
    ],
    featured: false,
  },
  {
    id: "eslint-plugin-listeners",
    title: "eslint-plugin-listeners",
    subtitle: "Open source",
    blurb:
      "An ESLint plugin that prevents memory leaks by catching event listeners which are never removed. ~200,000 downloads a month on npm.",
    image: "/eslint-listeners.webp",
    imageAlt:
      "Code adding an event listener which is never removed, with the ESLint error shown beneath it.",
    darkImage: true,
    links: [
      {
        label: "npm",
        href: "https://www.npmjs.com/package/eslint-plugin-listeners",
      },
      {
        label: "Source",
        href: "https://github.com/foad/eslint-plugin-listeners",
      },
    ],
    featured: false,
  },
];

export const allProjects = (): Project[] => PROJECTS;

export const featuredProjects = (): Project[] =>
  PROJECTS.filter((p) => p.featured);
