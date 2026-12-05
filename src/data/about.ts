export type Skill = { name: string; icon: string; note?: string }

export const about = {
  tagline: "Backend roots, frontend craft.",
  paragraphs: [
    "I started on the backend, building APIs and systems with Laravel and Go. Over time I moved closer to what people actually see, and today I build full web apps with React on the front.",
    "I care about the details that make software feel reliable: clear structure, fast pages, and interfaces that behave the way people expect.",
    "Lately I’ve been exploring AI engineering, with an eye on bringing models into real products.",
  ],

  skills: [
    { name: "Laravel", icon: "laravel" },
    { name: "Go", icon: "go" },
    { name: "React", icon: "react" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Inertia.js", icon: "inertia" },
    { name: "TanStack", icon: "tanstack" },
    { name: "shadcn/ui", icon: "shadcn" },
    { name: "Nuxt", icon: "nuxt" },
    { name: "Astro", icon: "astro" },
    { name: "Git", icon: "git" },
    { name: "GitHub Actions", icon: "githubActions" },
    { name: "AI engineering", icon: "ai", note: "learning" },
  ] satisfies Skill[],
}