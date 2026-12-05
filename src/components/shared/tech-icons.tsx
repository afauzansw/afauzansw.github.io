import {
  SiLaravel,
  SiGo,
  SiReact,
  SiTailwindcss,
  SiInertia,
  SiTanstack,
  SiShadcnui,
  SiNuxt,
  SiAstro,
  SiGit,
  SiGithubactions,
} from "react-icons/si"

function SparkIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      <path d="m12 7 1.8 3.2L17 12l-3.2 1.8L12 17l-1.8-3.2L7 12l3.2-1.8z" />
    </svg>
  )
}

export const techIcons = {
  laravel: SiLaravel,
  go: SiGo,
  react: SiReact,
  tailwind: SiTailwindcss,
  inertia: SiInertia,
  tanstack: SiTanstack,
  shadcn: SiShadcnui,
  nuxt: SiNuxt,
  astro: SiAstro,
  git: SiGit,
  githubActions: SiGithubactions,
  ai: SparkIcon,
}

export type IconKey = keyof typeof techIcons