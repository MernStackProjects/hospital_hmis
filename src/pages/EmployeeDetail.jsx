import { useParams, useNavigate } from 'react-router-dom'
import { Spinner } from '../components/ui/Spinner'
import { EmployeeCard } from '../components/employees/EmployeeCard'
import { useEmployee } from '../hooks/useEmployees'

export default function EmployeeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: employee, isLoading } = useEmployee(id)

  if (isLoading) return <Spinner className="py-8" />

  if (!employee) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        کارمند یافت نشد
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <EmployeeCard
        employee={employee}
        onBack={() => navigate('/employees')}
        onEdit={() => navigate(`/employees/edit/${id}`)}
      />
    </div>
  )
}
