import Reveal from "@/components/shared/reveal"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import { about } from "@/data/about"

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-5xl px-6 py-16 md:py-20"
    >
      <div>
        <h2 id="about-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          About
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{about.tagline}</p>

        <Reveal>
        <div className="mt-10 max-w-2xl space-y-4 leading-relaxed">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lg" : "text-muted-foreground"}>
              {p}
            </p>
          ))}
        </div>
        </Reveal>
      </div>

      <div className="w-3/6">
        <h3 className="mt-14 text-sm text-muted-foreground">Tools</h3>
        <ul className="mt-4 grid grid-cols-5 gap-3">
          {about.skills.map((s, i) => {
            const Icon = s.icon
            return (
              <li key={s.name}>
                <Reveal delay={Math.min(i, 11) * 0.04} className="h-full">
                <Tooltip>
                  <TooltipTrigger>
                    <div className="items-center justify-center rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/50">
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground transition-colors duration-200 group-hover:text-primary"
                      >
                        <Icon className="size-7" />
                      </span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{s.name}</p>
                  </TooltipContent>
                </Tooltip>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section >
  )
} 