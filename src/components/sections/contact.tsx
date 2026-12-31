import { motion, MotionConfig, type Variants } from "motion/react"
import { DISTANCE, DURATION, EASE, STAGGER, VIEWPORT } from "@/lib/motion"
import { contacts } from "@/data/contact"
import { Icon } from "lucide-react"

// Daftar menjadwalkan tile satu per satu; tiap tile menjalankan ikon lalu teks
const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
}
const tile: Variants = { hidden: {}, show: {} }
const chip: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: DURATION.pop, ease: EASE } },
}
const text: Variants = {
  hidden: { opacity: 0, x: -DISTANCE.side, clipPath: "inset(0 100% 0 0)" },
  show: {
    opacity: 1,
    x: 0,
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: DURATION.reveal, ease: EASE, delay: DURATION.pop },
  },
}

// Notes to refactor: move motion cofig to shared compoent; move contacts data to /data;

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-5xl px-6 py-16 md:py-20"
    >
      <h2 id="contact-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Contact
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Have a project in mind, or just want to talk shop? Email is the fastest way to reach me.
      </p>

      <MotionConfig reducedMotion="user">
        <motion.ul
          className="mt-10 grid gap-3 md:grid-cols-2"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {contacts.map((c) => {
            const Icon = c.icon
            const external = c.href.startsWith("http")
            return (
              <motion.li key={c.label} variants={tile}>
                <a
                  href={c.href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors duration-200 hover:border-primary/50"
                >
                  <motion.span
                    variants={chip}
                    className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-foreground transition-colors duration-200 group-hover:text-primary"
                  >
                    {}
                    <Icon className="size-7" />
                  </motion.span>

                  <motion.span variants={text} className="min-w-0">
                    <span className="block text-xs text-muted-foreground">{c.label}</span>
                    <span className="block text-base font-semibold tracking-tight [overflow-wrap:anywhere]">
                      {c.value}
                    </span>
                  </motion.span>

                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="ml-auto shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              </motion.li>
            )
          })}
        </motion.ul>
      </MotionConfig>
    </section>
  )
}