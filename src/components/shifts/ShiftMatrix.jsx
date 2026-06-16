import { WEEKDAYS } from '../../utils/constants'
import { useUpdateShiftStatus } from '../../hooks/useShifts'
import { SHIFT_STATUSES } from '../../utils/constants'

const shiftColors = {
  morning: 'bg-blue-500 text-white',
  evening: 'bg-orange-500 text-white',
  night: 'bg-purple-500 text-white',
}

export function ShiftMatrix({ weekDates, employees, shifts, onCellClick }) {
  const updateStatus = useUpdateShiftStatus()

  const getShift = (employeeId, dateStr) => {
    return shifts?.find((s) => s.employee_id === employeeId && s.date === dateStr)
  }

  const handleStatusChange = (shiftId, newStatus) => {
    updateStatus.mutate({ id: shiftId, status: newStatus })
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr>
            <th className="sticky right-0 bg-white dark:bg-gray-800 z-10 text-right py-3 px-4 border-b border-gray-200 dark:border-gray-700 min-w-[180px]">
              <div className="font-medium text-gray-600 dark:text-gray-400">کارمند</div>
            </th>
            {weekDates.map((day) => (
              <th
                key={day.dateStr}
                className="text-center py-3 px-2 border-b border-gray-200 dark:border-gray-700 min-w-[100px]"
              >
                <div className="font-medium text-gray-600 dark:text-gray-400">
                  {WEEKDAYS.find((w) => w.key === day.dayName)?.label || day.dayName}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500">
                  {day.date.toLocaleDateString('fa-IR', { day: 'numeric', month: '2-digit' })}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees?.map((emp) => (
            <tr key={emp.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <td className="sticky right-0 bg-white dark:bg-gray-800 z-10 py-3 px-4">
                <div className="font-medium text-gray-900 dark:text-gray-100">
                  {emp.name} {emp.last_name}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{emp.role}</div>
              </td>
              {weekDates.map((day) => {
                const shift = getShift(emp.id, day.dateStr)
                return (
                  <td key={day.dateStr} className="text-center py-2 px-1">
                    {shift ? (
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            shiftColors[shift.shift_type] || 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200'
                          }`}
                        >
                          {shift.shift_type === 'morning' && 'صبح'}
                          {shift.shift_type === 'evening' && 'عصر'}
                          {shift.shift_type === 'night' && 'شب'}
                        </span>
                        <div className="flex gap-1">
                          {SHIFT_STATUSES.map((s) => (
                            <button
                              key={s.value}
                              onClick={() => handleStatusChange(shift.id, s.value)}
                              className={`w-2 h-2 rounded-full cursor-pointer ${
                                shift.status === s.value
                                  ? (s.value === 'present' ? 'bg-green-500' : s.value === 'absent' ? 'bg-red-500' : 'bg-yellow-500')
                                  : 'bg-gray-300 dark:bg-gray-600'
                              }`}
                              title={s.label}
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => onCellClick?.(emp.id, day.dateStr)}
                        className="w-full h-full min-h-[48px] rounded border-2 border-dashed border-gray-200 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-xs text-gray-400 dark:text-gray-500 cursor-pointer"
                      >
                        + افزودن
                      </button>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
