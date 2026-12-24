import type { Locale } from "@/i18n/locales";
import type { SiteConfig, SiteCopy } from "./site-config";

/**
 * Who this site is about, and the home page copy.
 *
 * The values are Haikal Ariff Halim's public profile
 * (https://www.linkedin.com/in/haikalariff/).
 * Every field is described in `src/lib/site-config.ts`.
 *
 * Everything else that is about you lives in `content/`:
 * projects in `content/projects`, work history in `content/experience`,
 * and posts in `content/blog`.
 */
export const site: SiteConfig = {
  name: "Haikal Ariff",
  url: "https://haikalariff.com",

  author: {
    name: "Haikal Ariff Halim",
    avatar: "/avatar.png",
  },

  profiles: {
    linkedin: "https://www.linkedin.com/in/haikalariff/",
  },

  contact: {
    primary: "linkedin",
    hero: "linkedin",
  },

  skills: [
    "Web Applications",
    "Next.js",
    "TypeScript",
    "Video Production",
    "Video Editing",
    "Creative Content Production",
    "Content Management",
    "Adobe Premiere Pro",
    "Adobe Photoshop",
    "Social Media",
  ],

  copy: {
    en: {
      description:
        "Creative Director and App Developer in Kajang, Malaysia. I build web applications with Next.js and produce video content.",
      tagline: "Creative Director & App Developer",
      contact:
        "Have a role, a project, or a question in mind? I'd be glad to hear about it. LinkedIn is the fastest way to reach me.",
      home: {
        headline: "Building web apps",
        headlineAccent: "and producing video content.",
        intro:
          "From a Mechanical Engineering graduate to a Digital Creative Producer, I have crafted engaging content, produced multiple video projects, and coded web applications. I am constantly exploring new frontiers in Malaysia's digital ecosystem.",
      },
      about: {
        paragraphs: [
          "I'm Haikal Ariff Halim, a Creative Director and App Developer based in Kajang, Selangor, Malaysia. I started as a Mechanical Engineering graduate and moved into digital creative production.",
          "I have crafted engaging content, produced multiple video projects, coded web applications, and I am constantly exploring new frontiers in Malaysia's digital ecosystem.",
          "Today I work as a Web Application Developer at IE Digital Services, building applications with [Next.js](https://nextjs.org) and TypeScript. Before that, I spent over five years at Wiser MY Sdn Bhd in Cyberjaya, as a Writer & Editor, a Video & Content Producer, and a General Manager.",
          "My first roles were in engineering: a Project Sales Engineer at EP Engineering Sdn Bhd, where I prepared commercial and technical proposals and worked on a new silo tank project, and a Mechanical Engineering intern at Kilang Gula Felda Chuping.",
          "I studied Mechanical Engineering at Universiti Teknologi MARA, where I was a Student Representative. In 2026 I earned the AWS Cloud Practitioner certification from Forward College.",
          "My work spans video production, video editing, creative content production, content management, and web applications.",
        ],
        journey: [
          {
            period: "2009 – 2014",
            title: "Mechanical Engineering at Universiti Teknologi MARA",
            description:
              "I studied Mechanical Engineering and was a Student Representative.",
          },
          {
            period: "2012",
            title: "Mechanical Engineering intern at Kilang Gula Felda Chuping",
            description: "A five-month internship in Perlis.",
          },
          {
            period: "2014 – 2016",
            title: "Project Sales Engineer at EP Engineering",
            description:
              "I prepared commercial and technical proposals and worked on workshop and maintenance engineering, including a new silo tank project.",
          },
          {
            period: "2016 – 2018",
            title: "Writer & Editor at Wiser MY",
            description:
              "I proofread and edited content writers, fact-checked research, and managed social media accounts.",
          },
          {
            period: "2018 – 2020",
            title: "Video & Content Producer at Wiser MY",
            description:
              "I helped create scripts, project concepts, and production budgets.",
          },
          {
            period: "2020 – 2022",
            title: "General Manager at Wiser MY",
            description:
              "I led the company's direction and growth, including yearly profit, media collaborations, and client relationships.",
          },
          {
            period: "2023 – today",
            title: "Web Application Developer at IE Digital Services",
            description:
              "I build applications with [Next.js](https://nextjs.org) and TypeScript.",
          },
          {
            period: "2026",
            title: "AWS Cloud Practitioner",
            description:
              "I earned the AWS Cloud Practitioner certification from Forward College.",
          },
        ],
      },
    },
  },
};

/** The copy of one language. */
export function siteCopy(locale: Locale): SiteCopy {
  return site.copy[locale];
}

/** The author's name in a language: `copy.<locale>.name`, else `author.name`. */
export function authorName(locale: Locale): string {
  return siteCopy(locale).name ?? site.author.name;
}

/** The whole hero title, for browser titles and share cards. */
export function headline(locale: Locale): string {
  const { home } = siteCopy(locale);
  return `${home.headline} ${home.headlineAccent}`;
}
