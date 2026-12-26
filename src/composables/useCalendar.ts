import type { EventCalendarData, WeddingEventItem } from '@/data/wedding'

function toUtcCalendarStamp(isoString: string): string {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  )
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

export function buildGoogleCalendarUrl(calendar: EventCalendarData): string {
  const start = toUtcCalendarStamp(calendar.startIso)
  const end = toUtcCalendarStamp(calendar.endIso)

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: calendar.title,
    dates: `${start}/${end}`,
    details: calendar.description,
    location: calendar.location,
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function buildIcsContent(calendar: EventCalendarData, uidPrefix = 'ika-candra'): string {
  const dtStamp = toUtcCalendarStamp(new Date().toISOString())
  const dtStart = toUtcCalendarStamp(calendar.startIso)
  const dtEnd = toUtcCalendarStamp(calendar.endIso)
  const uid = `${uidPrefix}-${dtStart}@undangan-digital.local`

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Undangan Digital Ika & Candra//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(calendar.title)}`,
    `DESCRIPTION:${escapeIcsText(calendar.description)}`,
    `LOCATION:${escapeIcsText(calendar.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadEventIcs(event: WeddingEventItem) {
  if (typeof window === 'undefined') return
  const content = buildIcsContent(event.calendar, `ika-candra-${event.id}`)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${event.id}-ika-candra.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

export function useCalendar() {
  return {
    buildGoogleCalendarUrl,
    buildIcsContent,
    downloadEventIcs,
  }
}
