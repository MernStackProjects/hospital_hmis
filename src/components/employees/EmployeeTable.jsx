import { Badge } from '../ui/Badge'

const roleBadgeVariant = {
  doctor: 'blue',
  nurse: 'green',
  admin: 'purple',
  hr: 'orange',
  staff: 'gray',
}

const statusBadgeVariant = {
  active: 'green',
  inactive: 'red',
  on_leave: 'yellow',
}

export function EmployeeTable({ employees, onView, onEdit, onDelete }) {
  if (!employees?.length) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        هیچ کارمندی یافت نشد
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">نام</th>
            <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">ایمیل</th>
            <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400 hidden sm:table-cell">نقش</th>
            <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell">دپارتمان</th>
            <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">وضعیت</th>
            <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <td className="py-3 px-4">
                <div className="font-medium text-gray-900 dark:text-gray-100">
                  {emp.name} {emp.last_name}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 md:hidden">{emp.email}</div>
              </td>
              <td className="py-3 px-4 text-gray-600 dark:text-gray-400 hidden md:table-cell">{emp.email}</td>
              <td className="py-3 px-4 hidden sm:table-cell">
                <Badge variant={roleBadgeVariant[emp.role]}>{emp.role}</Badge>
              </td>
              <td className="py-3 px-4 text-gray-600 dark:text-gray-400 hidden lg:table-cell">{emp.department}</td>
              <td className="py-3 px-4">
                <Badge variant={statusBadgeVariant[emp.status]}>{emp.status}</Badge>
              </td>
              <td className="py-3 px-4">
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => onView(emp.id)}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-xs font-medium cursor-pointer"
                  >
                    مشاهده
                  </button>
                  <button
                    onClick={() => onEdit(emp.id)}
                    className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-300 text-xs font-medium cursor-pointer"
                  >
                    ویرایش
                  </button>
                  <button
                    onClick={() => onDelete(emp)}
                    className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 text-xs font-medium cursor-pointer"
                  >
                    حذف
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
