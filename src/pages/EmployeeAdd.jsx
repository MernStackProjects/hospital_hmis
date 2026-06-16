import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { EmployeeForm } from '../components/employees/EmployeeForm'
import { useCreateEmployee } from '../hooks/useEmployees'

export default function EmployeeAdd() {
  const navigate = useNavigate()
  const createEmployee = useCreateEmployee()

  const onSubmit = (data) => {
    createEmployee.mutate(data, {
      onSuccess: () => navigate('/employees'),
    })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">افزودن کارمند جدید</h1>
      <Card>
        <CardHeader>
          <CardTitle>اطلاعات کارمند</CardTitle>
        </CardHeader>
        <EmployeeForm onSubmit={onSubmit} isPending={createEmployee.isPending} />
      </Card>
    </div>
  )
}
