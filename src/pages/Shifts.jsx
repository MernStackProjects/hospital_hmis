import { useState, useMemo } from 'react'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import { Modal } from '../components/ui/Modal'
import { WeekNavigation } from '../components/shifts/WeekNavigation'
import { ShiftMatrix } from '../components/shifts/ShiftMatrix'
import { AddShiftForm } from '../components/shifts/AddShiftForm'
import { useEmployees } from '../hooks/useEmployees'
import { useWeekShifts } from '../hooks/useShifts'
import { getWeekDates } from '../utils/helpers'

export default function Shifts() {
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const now = new Date()
    const day = now.getDay()
    const diff = day >= 6 ? 0 : 6 - day
    now.setDate(now.getDate() + diff)
    now.setHours(0, 0, 0, 0)
    return now
  })

  const [addShiftModal, setAddShiftModal] = useState({ open: false, employeeId: '', date: '' })

  const weekDates = useMemo(() => getWeekDates(currentWeekStart), [currentWeekStart])
  const dateStrs = useMemo(() => weekDates.map((d) => d.dateStr), [weekDates])

  const { data: employees, isLoading: empLoading } = useEmployees({ status: 'active' })
  const { data: shifts, isLoading: shiftsLoading } = useWeekShifts(dateStrs)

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

  const handleCellClick = (employeeId, date) => {
    setAddShiftModal({ open: true, employeeId, date })
  }

  const isLoading = empLoading || shiftsLoading

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">مدیریت شیفت‌ها</h1>

      <Card>
        <CardHeader>
          <CardTitle>تقویم شیفت‌ها</CardTitle>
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
            onCellClick={handleCellClick}
          />
        )}
      </Card>

      <Modal
        isOpen={addShiftModal.open}
        onClose={() => setAddShiftModal({ open: false, employeeId: '', date: '' })}
        title="افزودن شیفت"
      >
        <AddShiftForm
          defaultDate={addShiftModal.date}
          defaultEmployeeId={addShiftModal.employeeId}
          onSuccess={() => setAddShiftModal({ open: false, employeeId: '', date: '' })}
        />
      </Modal>
    </div>
  )
}
