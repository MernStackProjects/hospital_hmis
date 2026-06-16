import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { Spinner } from '../components/ui/Spinner'
import { EmployeeForm } from '../components/employees/EmployeeForm'
import { useEmployee, useUpdateEmployee } from '../hooks/useEmployees'

export default function EmployeeEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: employee, isLoading } = useEmployee(id)
  const updateEmployee = useUpdateEmployee()

  const onSubmit = (data) => {
    updateEmployee.mutate(
      { id, data },
      { onSuccess: () => navigate('/employees') }
    )
  }

  if (isLoading) return <Spinner className="py-8" />

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">ویرایش کارمند</h1>
      <Card>
        <CardHeader>
          <CardTitle>اطلاعات کارمند</CardTitle>
        </CardHeader>
        <EmployeeForm
          defaultValues={employee}
          onSubmit={onSubmit}
          isPending={updateEmployee.isPending}
        />
      </Card>
    </div>
  )
}
