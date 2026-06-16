import { format, startOfWeek, addDays, parseISO } from 'date-fns'

export function getWeekDates(date = new Date()) {
  const start = startOfWeek(date, { weekStartsOn: 6 })
  return Array.from({ length: 6 }, (_, i) => {
    const day = addDays(start, i)
    return {
      date: day,
      dateStr: format(day, 'yyyy-MM-dd'),
      dayName: format(day, 'EEEE').toLowerCase(),
    }
  })
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  return format(parseISO(dateStr), 'yyyy/MM/dd')
}

export function getPersianDate(dateStr) {
  if (!dateStr) return ''
  const date = parseISO(dateStr)
  return date.toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export function getShiftColor(type, status) {
  if (status && status !== 'present' && status !== 'morning' && status !== 'evening' && status !== 'night') {
    const colors = {
      absent: 'bg-red-100 text-red-800',
      leave: 'bg-yellow-100 text-yellow-800',
      present: 'bg-green-100 text-green-800',
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }
  const colors = {
    morning: 'bg-blue-100 text-blue-800',
    evening: 'bg-orange-100 text-orange-800',
    night: 'bg-purple-100 text-purple-800',
  }
  return colors[type] || 'bg-gray-100 text-gray-800'
}
