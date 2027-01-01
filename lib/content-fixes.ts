// lib/content-fixes.ts
// Corrects known mistakes in the Supabase rows before they are displayed.
// Each fix does nothing once the row itself is corrected in the admin panel.
import type { Achievement, Project } from '@/lib/types'

/** Trims a link, and keeps only the first address if it was pasted twice. */
function cleanUrl(url: string | null): string | null {
  const value = url?.trim()
  if (!value) return null
  const second = value.slice(1).search(/https?:\/\//)
  // Only when the same address repeats: some valid links contain another URL
  return second !== -1 && value.slice(0, second + 1) === value.slice(second + 1)
    ? value.slice(0, second + 1)
    : value
}

export function fixProject(p: Project): Project {
  return { ...p, github_url: cleanUrl(p.github_url), live_demo_url: cleanUrl(p.live_demo_url) }
}

/** The SIH win was the 2025 edition (finale 9 Dec 2025); the row says 2026. */
export function fixAchievement(a: Achievement): Achievement {
  return a.date?.startsWith('2025')
    ? { ...a, title: a.title.replace('Smart India Hackathon 2026', 'Smart India Hackathon 2025') }
    : a
}
