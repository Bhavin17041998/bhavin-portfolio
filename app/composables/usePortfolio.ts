import { SITE, CONTACT_OPTIONS } from '~/data/site'

/** Months between a start date and now. */
export function monthsSince(from: string, now = new Date()) {
  const s = new Date(from)
  return (now.getFullYear() - s.getFullYear()) * 12 + now.getMonth() - s.getMonth()
}

/** "4 years 9 months" style label. */
export function durLabel(mm: number) {
  const y = Math.floor(mm / 12)
  const n = mm % 12
  return (y ? y + ' year' + (y > 1 ? 's' : '') : '') + (y && n ? ' ' : '') + (n ? n + ' month' + (n > 1 ? 's' : '') : '')
}

export const careerMonths = () => monthsSince(SITE.since)
export const careerYears = () => Math.floor(careerMonths() / 12)

export const mailto = (subject = 'Project enquiry') =>
  'mailto:' + SITE.email + '?subject=' + encodeURIComponent(subject)

/** Tech-stack skill currently selected (null = none); highlights matching Work cards. */
export const useSkill = () => useState<string | null>('skill', () => null)

/** Contact form "What do you need?" value, also set by the Services "Start a project" buttons. */
export const useNeed = () => useState<string>('need', () => CONTACT_OPTIONS.need[0]!)

export const reducedMotion = () =>
  import.meta.client && matchMedia('(prefers-reduced-motion:reduce)').matches
