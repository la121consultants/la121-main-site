import { articles } from "./articles";

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Write the page's content into its HTML file at build time, for Google and slow phones */
  prerender: boolean;
}

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "LA121 Consultants | Career consultations, CV help and work experience",
    description:
      "Not sure what to do next to get a job? Talk to a career consultant, free for 30 minutes. CV revamps for £50 and virtual work experience with a certificate and reference.",
    prerender: true,
  },
  {
    path: "/sign-up",
    title: "Sign up for personalised job search support | LA121 Consultants",
    description: "Tell us what you need help with and we’ll tailor our support to you. We reply by email.",
    prerender: true,
  },
  {
    path: "/quiz",
    title: "What’s stopping you getting hired? Free quiz | LA121 Consultants",
    description: "Answer three quick questions and see what to fix first in your job search. Free, no email needed.",
    prerender: true,
  },
  {
    path: "/advice",
    title: "Free job search advice | LA121 Consultants",
    description: "Short guides on AI interviews, CVs, changing career, redundancy and getting a job with no experience.",
    prerender: true,
  },
  {
    path: "/websites",
    title: "Website building from £199 | LA121 Consultants",
    description:
      "Need a website for your business or portfolio? Prices start from £199. Tell us what you need and we’ll send you a quote.",
    prerender: true,
  },
  ...articles.map((a) => ({ path: `/${a.slug}`, title: a.title, description: a.description, prerender: true })),
  {
    path: "/about",
    title: "About LA121 Consultants",
    description: "Who we are and how we help job seekers, career changers and graduates across the UK.",
    prerender: false,
  },
  {
    path: "/work-experience",
    title: "Digital marketing work experience for students | LA121 Consultants",
    description: "Join our live digital marketing team from home for £29.99 a month, with training and a reference.",
    prerender: false,
  },
  {
    path: "/book-call",
    title: "Book a free 30-minute career consultation | LA121 Consultants",
    description: "Pick a time that works for you and talk your next move through with a career consultant.",
    prerender: false,
  },
  {
    path: "/ebooks",
    title: "Job search eBooks from £1.99 | LA121 Consultants",
    description:
      "Short guides on using AI in your job search, finding work as an international student, returning after a baby and networking.",
    prerender: true,
  },
  {
    path: "/partnership",
    title: "Career support for organisations | LA121 Consultants",
    description: "Career services for recruiters, employers, colleges and universities.",
    prerender: false,
  },
  {
    path: "/jobs",
    title: "Job board | LA121 Consultants",
    description: "Browse current vacancies and apply online.",
    prerender: false,
  },
];
