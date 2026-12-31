import type { Skill } from "@/types/about";
import { SiAstro, SiGit, SiGithubactions, SiGo, SiInertia, SiLaravel, SiNuxt, SiPhp, SiReact, SiShadcnui, SiTailwindcss, SiTanstack, SiTypescript, SiVuedotjs, SiVuetify } from "react-icons/si";

export const about = {
  tagline: "Backend roots, frontend craft.",
  paragraphs: [
    "I started on the backend, building APIs and systems with Laravel and Go. Over time I moved closer to what people actually see, and today I build full web apps with React on the front.",
    "I care about the details that make software feel reliable: clear structure, fast pages, and interfaces that behave the way people expect.",
    "Lately I’ve been exploring AI engineering, with an eye on bringing models into real products.",
  ],

  skills: [
    { name: "PHP", icon: SiPhp },
    { name: "Laravel", icon: SiLaravel },
    { name: "Go", icon: SiGo },
    { name: "TypeScript", icon: SiTypescript },
    { name: "React", icon: SiReact },
    { name: "Vue.js", icon: SiVuedotjs },
    { name: "Vuetify", icon: SiVuetify },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Inertia.js", icon: SiInertia },
    { name: "TanStack", icon: SiTanstack },
    { name: "shadcn/ui", icon: SiShadcnui },
    { name: "Nuxt", icon: SiNuxt },
    { name: "Astro", icon: SiAstro },
    { name: "Git", icon: SiGit },
    { name: "GitHub Actions", icon: SiGithubactions },
  ] satisfies Skill[],
}