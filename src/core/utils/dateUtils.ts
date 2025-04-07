import { DateTime } from 'luxon'

/**
 * Convertit un timestamp en une chaîne de caractères au format "dd/MM/yy - HH'h'mm".
 * @param {dateString} dateString - La chaîne de caractères représentant la date au format ISO.
 * @returns {string} La date formatée.
 */
export const dateToStr = (dateString?: string) => {
  if (!dateString) return ''
  return DateTime.fromISO(dateString).toFormat("dd/MM/yy - HH'h'mm")
}
