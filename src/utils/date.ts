import { format, formatDistance, isValid, parseISO } from 'date-fns'

export const formatDate = (date: string | Date): string => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date
  return isValid(parsedDate) ? format(parsedDate, 'MMM dd, yyyy') : 'Invalid date'
}

export const formatDateTime = (date: string | Date): string => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date
  return isValid(parsedDate) ? format(parsedDate, 'MMM dd, yyyy HH:mm') : 'Invalid date'
}

export const formatRelativeTime = (date: string | Date): string => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date
  return isValid(parsedDate) ? formatDistance(parsedDate, new Date(), { addSuffix: true }) : 'Invalid date'
}
