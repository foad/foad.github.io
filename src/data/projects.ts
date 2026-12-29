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
      "An offline-first community-focused progressive web app for crowdsourced damage assessment in the aftermath of a crisis. Built for UNDP's 'Build the Future of Crisis Mapping' challenge. 2nd place winner.",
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
];

export const allProjects = (): Project[] => PROJECTS;

export const featuredProjects = (): Project[] =>
  PROJECTS.filter((p) => p.featured);
