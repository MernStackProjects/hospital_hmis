import { useForm } from 'react-hook-form'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { ROLES, DEPARTMENTS, STATUSES } from '../../utils/constants'

export function EmployeeFilter({ filters, onFilterChange }) {
  const { register, watch } = useForm({
    defaultValues: filters,
  })

  const watchedValues = watch()

console.log("this is the filters");

console.log("this is the watch value");
console.log(watchedValues);



  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Input
        placeholder="جستجوی نام، ایمیل..."
        defaultValue={filters.search}
        {...register('search', {
          onChange: (e) => onFilterChange({ ...watchedValues, search: e.target.value }),
        })}
      />
      <Select
        options={ROLES}
        placeholder="همه نقش‌ها"
        {...register('role', {
          onChange: (e) => onFilterChange({ ...watchedValues, role: e.target.value }),
        })}
      />
      <Select
        options={DEPARTMENTS}
        placeholder="همه دپارتمان‌ها"
        {...register('department', {
          onChange: (e) => onFilterChange({ ...watchedValues, department: e.target.value }),
        })}
      />
      <Select
        options={STATUSES}
        placeholder="همه وضعیت‌ها"
        {...register('status', {
          onChange: (e) => onFilterChange({ ...watchedValues, status: e.target.value }),
        })}
      />
    </div>
  )
}
