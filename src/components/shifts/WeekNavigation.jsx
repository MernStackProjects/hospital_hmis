import { Button } from '../ui/Button'

export function WeekNavigation({ currentWeekStart, onPrevWeek, onNextWeek, onThisWeek }) {
  const formatWeekRange = () => {
    if (!currentWeekStart) return ''
    const start = currentWeekStart.toLocaleDateString('fa-IR', {
      month: 'long',
      day: 'numeric',
    })
    const end = new Date(currentWeekStart)
    end.setDate(end.getDate() + 5)
    const endStr = end.toLocaleDateString('fa-IR', {
      month: 'long',
      day: 'numeric',
    })
    return `${start} - ${endStr}`
  }

  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onPrevWeek}>
          هفته قبل
        </Button>
        <Button variant="outline" size="sm" onClick={onNextWeek}>
          هفته بعد
        </Button>
      </div>
      <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {formatWeekRange()}
      </div>
      <Button variant="ghost" size="sm" onClick={onThisWeek}>
        این هفته
      </Button>
    </div>
  )
}
