import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import { WeekNavigation } from '../components/shifts/WeekNavigation'
import { ShiftMatrix } from '../components/shifts/ShiftMatrix'
import { useMyShifts } from '../hooks/useShifts'
import { useCurrentEmployee } from '../hooks/useAuth'
import { getWeekDates } from '../utils/helpers'

export default function MyShifts() {
  const { data: employee } = useCurrentEmployee()

  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const now = new Date()
    const day = now.getDay()
    const diff = day >= 6 ? 0 : 6 - day
    now.setDate(now.getDate() + diff)
    now.setHours(0, 0, 0, 0)
    return now
  })

  const weekDates = useMemo(() => getWeekDates(currentWeekStart), [currentWeekStart])
  const dateStrs = useMemo(() => weekDates.map((d) => d.dateStr), [weekDates])

  const { data: shifts, isLoading } = useMyShifts(dateStrs, employee?.id)

  const handlePrevWeek = () => {
    const prev = new Date(currentWeekStart)
    prev.setDate(prev.getDate() - 7)
    setCurrentWeekStart(prev)
  }

  const handleNextWeek = () => {
    const next = new Date(currentWeekStart)
    next.setDate(next.getDate() + 7)
    setCurrentWeekStart(next)
  }

  const handleThisWeek = () => {
    const now = new Date()
    const day = now.getDay()
    const diff = day >= 6 ? 0 : 6 - day
    now.setDate(now.getDate() + diff)
    now.setHours(0, 0, 0, 0)
    setCurrentWeekStart(now)
  }

  const employees = employee ? [employee] : []

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">شیفت‌های من</h1>

      <Card>
        <CardHeader>
          <CardTitle>تقویم شیفت‌های من</CardTitle>
        </CardHeader>
        <WeekNavigation
          currentWeekStart={currentWeekStart}
          onPrevWeek={handlePrevWeek}
          onNextWeek={handleNextWeek}
          onThisWeek={handleThisWeek}
        />
        {isLoading ? (
          <Spinner className="py-8" />
        ) : (
          <ShiftMatrix
            weekDates={weekDates}
            employees={employees}
            shifts={shifts}
          />
        )}
      </Card>
    </div>
  )
}
