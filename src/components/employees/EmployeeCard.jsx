import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { formatDate } from '../../utils/helpers'

const roleBadgeVariant = {
  doctor: 'blue',
  nurse: 'green',
  admin: 'purple',
  hr: 'orange',
  staff: 'gray',
}

const statusVariant = {
  active: 'green',
  inactive: 'red',
  on_leave: 'yellow',
}

export function EmployeeCard({ employee, onBack, onEdit }) {
  if (!employee) return null

  const details = [
    { label: 'نام', value: employee.name },
    { label: 'نام خانوادگی', value: employee.last_name },
    { label: 'کد ملی', value: employee.national_id },
    { label: 'شماره تماس', value: employee.phone },
    { label: 'ایمیل', value: employee.email },
    { label: 'نقش', value: <Badge variant={roleBadgeVariant[employee.role]}>{employee.role}</Badge> },
    { label: 'دپارتمان', value: employee.department },
    { label: 'وضعیت', value: <Badge variant={statusVariant[employee.status]}>{employee.status}</Badge> },
    { label: 'تاریخ استخدام', value: formatDate(employee.hire_date) },
  ]

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          {employee.name} {employee.last_name}
        </h2>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onBack}>
            بازگشت
          </Button>
          <Button onClick={onEdit}>
            ویرایش
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {details.map((detail) => (
          <div key={detail.label} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{detail.label}</div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{detail.value}</div>
          </div>
        ))}
      </div>
    </Card>
  )
}
