import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { Select } from '../ui/Select'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { SHIFT_TYPES } from '../../utils/constants'
import { useEmployees } from '../../hooks/useEmployees'
import { useCreateShift } from '../../hooks/useShifts'

const shiftSchema = z.object({
  employee_id: z.string({ message: 'کارمند الزامی است' }),
  date: z.string({ message: 'تاریخ الزامی است' }),
  shift_type: z.string({ message: 'نوع شیفت الزامی است' }),
})

export function AddShiftForm({ defaultDate, defaultEmployeeId, onSuccess }) {
  const { data: employees } = useEmployees({ status: 'active' })
  const createShift = useCreateShift()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(shiftSchema),
    defaultValues: {
      date: defaultDate || '',
      employee_id: defaultEmployeeId || '',
      shift_type: '',
    },
  })

  const onSubmit = (data) => {
    createShift.mutate(data, {
      onSuccess: () => {
        reset()
        onSuccess?.()
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select
        label="کارمند"
        options={employees?.map((e) => ({ value: e.id, label: `${e.name} ${e.last_name} - ${e.role}` })) || []}
        placeholder="انتخاب کارمند"
        error={errors.employee_id?.message}
        {...register('employee_id')}
      />
      <Input label="تاریخ" type="date" error={errors.date?.message} {...register('date')} />
      <Select
        label="نوع شیفت"
        options={SHIFT_TYPES}
        placeholder="انتخاب نوع شیفت"
        error={errors.shift_type?.message}
        {...register('shift_type')}
      />
      <div className="flex gap-3 justify-end">
        <Button type="submit" disabled={createShift.isPending}>
          {createShift.isPending ? 'در حال ثبت...' : 'ثبت شیفت'}
        </Button>
      </div>
    </form>
  )
}
