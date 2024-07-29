import { DateTime } from 'luxon'

export const dateToStr = (dateString?: string) => {
  if (!dateString) return ''
  return DateTime.fromISO(dateString).toFormat("dd/MM/yy - HH'h'mm")
}
