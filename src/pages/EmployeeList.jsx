import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Spinner } from '../components/ui/Spinner'
import { ConfirmDialog } from '../components/ui/Modal'
import { EmployeeTable } from '../components/employees/EmployeeTable'
import { EmployeeFilter } from '../components/employees/EmployeeFilter'
import { useEmployees, useDeleteEmployee } from '../hooks/useEmployees'

export default function EmployeeList() {
  const navigate = useNavigate()
  const [filters, setFilters] = useState({ search: '', role: '', department: '', status: '' })
  const [deleteTarget, setDeleteTarget] = useState(null)
  const { data: employees, isLoading } = useEmployees(filters)
  const deleteEmployee = useDeleteEmployee()

  const handleDelete = () => {
    if (deleteTarget) {
      deleteEmployee.mutate(deleteTarget.id, {
        onSuccess: () => setDeleteTarget(null),
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">مدیریت کارمندان</h1>
        <Button onClick={() => navigate('/employees/add')}>
              + new Employee    </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <EmployeeFilter filters={filters} onFilterChange={setFilters} />
      </Card>

      <Card>
        {isLoading ? (
          <Spinner className="py-8" />
        ) : (
          <EmployeeTable
            employees={employees}
            onView={(id) => navigate(`/employees/${id}`)}
            onEdit={(id) => navigate(`/employees/edit/${id}`)}
            onDelete={(emp) => setDeleteTarget(emp)}
          />
        )}
      </Card>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="حذف کارمند"
        message={`آیا از حذف ${deleteTarget?.name} ${deleteTarget?.last_name} اطمینان دارید؟`}
        loading={deleteEmployee.isPending}
      />
    </div>
  )
}
