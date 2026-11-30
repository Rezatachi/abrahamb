export const profile = {
  name: "Abraham Belayneh",
  role: "Software engineer, designer, and photographer",
  city: "San Francisco",
  emails: [
    { label: "Work", address: "abraham@alumni.caltech.edu" },
    { label: "Creator / personal", address: "abrahambelaynehfilms@gmail.com" },
    { label: "Studio inquiries", address: "altera.worldwide@gmail.com" },
  ],
  resume: "/resume.pdf",
  links: {
    x: "https://x.com/abrahamdevs",
    github: "https://github.com/Rezatachi",
    linkedin: "https://linkedin.com/in/abraham-belayneh",
    altera: "https://alterastudios.org/",
    huggingFace: "https://huggingface.co/abr10",
  },
  interests: ["AI hardware", "design systems", "data"],
  bio: [
    "I spent five years in Los Angeles learning my craft as an engineer and finding my voice as an artist. Design and photography helped me figure out who I was and what I wanted to make. During those years, I grew my design firm, ALTERA Studios, to $50,000 in revenue and graduated from Caltech.",
    "I then moved to San Francisco to be closer to the people building the technology I care about. Today I build flagship systems at Snap and lead ALTERA Studios.",
    "I’m an avid builder. These days I’m drawn to AI hardware, design systems, and data. Away from the screen, I love jazz.",
    "Intellect is for the many!",
  ],
} as const;

type WorkItem = {
  id: string;
  title: string;
  organization: string;
  date: string;
  role?: string;
  contribution: string;
  link: { label: string; href: string };
};

type WorkGroup = {
  id: string;
  label: string;
  items: WorkItem[];
};

const snap = { label: "Snap company site", href: "https://www.snap.com/" };
const nvidia = {
  label: "NVIDIA company site",
  href: "https://www.nvidia.com/en-us/",
};

export const workGroups: WorkGroup[] = [
  {
    id: "experience",
    label: "Experience",
    items: [
      {
        id: "snap-latency-aware-ranker",
        organization: "Snap",
        title: "Led Snapchat’s latency-aware feed ranker",
        role: "Software Engineer II (L4)",
        date: "2025–present",
        contribution:
          "I led the rollout of a latency-aware ranker for Snapchat’s short-video feed to about 440 million users outside the US. On Android, it added about 37,000 daily active users. On iOS, it cut crashes by 1.4% across about 196 million users.",
        link: snap,
      },
      {
        id: "snap-ios",
        organization: "Snap",
        title: "Shipped Live Activities infrastructure on iOS",
        role: "Software Engineer II (L4)",
        date: "2025–present",
        contribution:
          "I build infrastructure serving 800M Snapchatters. I shipped Live Activities on iOS and improved dynamic video playback quality across changing network conditions. I also shipped storage cleanup to 8.2M iOS users, cutting Snapchat’s storage footprint by 26% at the 90th percentile.",
        link: snap,
      },
      {
        id: "snap-client-foundation",
        organization: "Snap",
        title: "Built real-time performance metrics",
        role: "Client Foundation Intern",
        date: "2024",
        contribution:
          "I contributed to Snapchat’s native iPad app and integrated real-time page metrics to help developers track feature performance.",
        link: snap,
      },
      {
        id: "nvidia-optimization",
        organization: "NVIDIA",
        title: "Reduced GPU lease congestion",
        role: "Cloud Optimization Intern",
        date: "2023",
        contribution:
          "I led development of GPU management tools that helped more than 2,000 NVIDIA employees find available machines and manage leases. Average lease time fell by 20% and equipment downtime fell by 15%.",
        link: nvidia,
      },
      {
        id: "nvidia-infrastructure",
        organization: "NVIDIA",
        title: "Shipped a CUDA simulation platform for Tegra engineers",
        role: "Cloud Infrastructure Intern",
        date: "2022",
        contribution:
          "I shipped an internal platform that NVIDIA’s Tegra engineers used to run CUDA simulations. I also automated web UI deployment with Docker and React, cutting pipeline load time by 70%.",
        link: nvidia,
      },
    ],
  },
  {
    id: "creative-work",
    label: "Creative Work",
    items: [
      {
        id: "altera-studios",
        organization: "ALTERA Studios",
        title: "Visual media for startups and brands",
        date: "Independent",
        contribution:
          "I grew ALTERA Studios to $50,000 in revenue. I lead the studio’s design and photography work for startups and brands.",
        link: { label: "Visit ALTERA Studios", href: profile.links.altera },
      },
    ],
  },
  {
    id: "building-next",
    label: "Explorations",
    items: [
      {
        id: "personal-ai",
        organization: "Personal tools",
        title: "Agents for personal planning",
        date: "Exploring",
        contribution:
          "I’m exploring how an agent might turn scattered notes into a plan, or help someone think through a decision.",
        link: {
          label: "Hugging Face profile",
          href: profile.links.huggingFace,
        },
      },
      {
        id: "creative-playgrounds",
        organization: "Visual systems",
        title: "Model controls for artists",
        date: "Exploring",
        contribution:
          "I’m interested in how artists might use image understanding and model controls to translate a mood into a visual direction.",
        link: {
          label: "Hugging Face Spaces",
          href: profile.links.huggingFace + "/spaces",
        },
      },
      {
        id: "ai-interfaces",
        organization: "Applied AI",
        title: "Interfaces for AI demos",
        date: "Exploring",
        contribution:
          "I’m exploring interface choices that make a model’s behavior easier to understand and adjust.",
        link: {
          label: "Hugging Face model profile",
          href: profile.links.huggingFace + "/models",
        },
      },
    ],
  },
];
