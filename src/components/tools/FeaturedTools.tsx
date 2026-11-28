import { Project } from "@/types";

const FEATURED_PROJECTS: Project[] = [
  {
    id: "toolnova",
    title: "ToolNova",
    description:
      "A premium suite of 500+ free online tools for developers, designers, and professionals — fast, secure, and privacy-first.",
    overview:
      "A modern toolkit platform offering 500+ free online tools across 15 categories — from JSON formatting and QR generation to PDF editing and image compression — all running in the browser.",
    problem:
      "Professionals juggle dozens of scattered, signup-gated online tools, wasting time on ads, accounts, and privacy-hostile free utilities.",
    solution:
      "Built a single fast, privacy-first platform with 500+ tools organized into 15 categories. Everything runs client-side — no accounts, no data storage, and no usage limits.",
    architecture:
      "Next.js application with category-driven routing, lightweight client-side tool engines, and a responsive, accessible interface across desktop and mobile.",
    techStack: ["Next.js", "TypeScript", "Tailwind", "React", "Vercel"],
    screenshots: ["/I_need_looks_like_ads_202608101401.jpeg"],
    logo: "/Gemini_Generated_Image_l8kes8l8kes8l8ke-removebg-preview.png",
    image: "/I_need_looks_like_ads_202608101401.jpeg",
    github: "https://github.com/SarmadSalee",
    liveDemo: "https://toolnova-delta.vercel.app",
    results: [
      "500+ tools across 15 categories",
      "Serving 1M+ users",
      "100% free with no signup required",
    ],
    category: "SaaS",
  },
  {
    id: "paperhouse",
    title: "PaperHouse",
    description:
      "Pakistan's #1 free past papers library — Matric & FSc papers for all Punjab boards, free forever.",
    overview:
      "A free library of Matric and FSc past papers covering all Punjab boards and subjects from 2018–2026, built to make exam preparation accessible to every student.",
    problem:
      "Students across Punjab boards struggle to find past papers — sources are scattered, outdated, or behind signups and paywalls.",
    solution:
      "Centralized 30+ past papers across 12 subjects into one fast, searchable library. Papers are browsable by class, subject, and board, with a request flow that adds missing papers within 48 hours.",
    architecture:
      "Next.js application with category-based routing, full-text search, a blog, and a paper-request workflow — optimized for fast load times on low-end devices.",
    techStack: ["Next.js", "TypeScript", "Tailwind", "React", "Vercel"],
    screenshots: ["/Screenshot 2026-08-10 140920.png"],
    logo: "/enhance_this_image_2K_202608101414.jpeg",
    image: "/Screenshot 2026-08-10 140920.png",
    github: "https://github.com/SarmadSalee",
    liveDemo: "https://paper-house.vercel.app",
    results: [
      "30+ past papers across 12 subjects",
      "All Punjab boards, 2018–2026",
      "100% free with no signup or login",
    ],
    category: "SaaS",
  },
];

export function FeaturedTools() {
  return (
    <section className="bg-white dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Featured Tools
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Discover our most popular online tools — all free, no signup required
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group rounded-lg overflow-hidden hover:shadow-lg hover:transition-shadow duration-300 transition-colors"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
              />
              <div className="p-5">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 group-hover:underline group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}