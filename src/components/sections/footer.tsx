import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <div className="mx-auto px-6 py-12 border-t text-center text-sm text-muted-foreground">
      <p>&copy; {new Date().getFullYear()} {profile.name}. Built with Astro, React, and Tailwind CSS.</p>
    </div>
  )
}