import Reveal from "@/components/shared/reveal"
import { techIcons } from "@/components/shared/tech-icons"
import type { Skill } from "@/data/about"

type Props = {
  tagline: string
  paragraphs: string[]
  skills: Skill[]
}

export default function About({ tagline, paragraphs, skills }: Props) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-5xl px-6 py-16 md:py-20"
    >
      <h2 id="about-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
        About
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">{tagline}</p>

      <Reveal>
        <div className="mt-10 max-w-2xl space-y-4 leading-relaxed">
          {paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lg" : "text-muted-foreground"}>
              {p}
            </p>
          ))}
        </div>
      </Reveal>

      <h3 className="mt-14 text-sm text-muted-foreground">Skills</h3>
      <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {skills.map((s, i) => {
          const Icon = techIcons[s.icon]
          return (
            <li key={s.name}>
              <Reveal delay={Math.min(i, 11) * 0.04} className="h-full">
                <div className="group flex h-full flex-col items-center justify-center gap-2.5 rounded-2xl border border-border bg-card px-2 py-5 text-center transition-colors duration-200 hover:border-primary/50">
                  <span
                    aria-hidden="true"
                    className="text-muted-foreground transition-colors duration-200 group-hover:text-primary"
                  >
                    <Icon className="size-7" />
                  </span>
                  <span className="text-sm font-medium leading-tight">{s.name}</span>
                  {s.note && <span className="text-xs text-muted-foreground">{s.note}</span>}
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
} 