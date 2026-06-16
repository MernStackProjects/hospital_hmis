import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'
import { useSignUp } from '../../hooks/useAuth'
import { ROLES, DEPARTMENTS } from '../../utils/constants'

const registerSchema = z.object({
  email: z.string({ message: 'ایمیل الزامی است' }).email('ایمیل معتبر نیست'),
  password: z.string({ message: 'رمز عبور الزامی است' }).min(6, 'حداقل ۶ کاراکتر'),
  name: z.string({ message: 'نام الزامی است' }).min(2, 'حداقل ۲ کاراکتر'),
  last_name: z.string({ message: 'نام خانوادگی الزامی است' }).min(2, 'حداقل ۲ کاراکتر'),
  national_id: z.string({ message: 'کد ملی الزامی است' }).length(10, 'کد ملی باید ۱۰ رقم باشد'),
  phone: z.string({ message: 'شماره تماس الزامی است' }).min(10, 'شماره تماس معتبر نیست'),
  role: z.string({ message: 'نقش الزامی است' }),
  department: z.string({ message: 'دپارتمان الزامی است' }),
  hire_date: z.string({ message: 'تاریخ استخدام الزامی است' }),
})

export function RegisterForm() {
  const signUp = useSignUp()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = (data) => {
    signUp.mutate(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="نام" error={errors.name?.message} {...register('name')} />
        <Input label="نام خانوادگی" error={errors.last_name?.message} {...register('last_name')} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="کد ملی" maxLength={10} error={errors.national_id?.message} {...register('national_id')} />
        <Input label="شماره تماس" error={errors.phone?.message} {...register('phone')} />
      </div>
      <Input label="ایمیل" type="email" error={errors.email?.message} {...register('email')} />
      <Input label="رمز عبور" type="password" error={errors.password?.message} {...register('password')} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="نقش"
          options={ROLES}
          placeholder="انتخاب نقش"
          error={errors.role?.message}
          {...register('role')}
        />
        <Select
          label="دپارتمان"
          options={DEPARTMENTS}
          placeholder="انتخاب دپارتمان"
          error={errors.department?.message}
          {...register('department')}
        />
      </div>
      <Input label="تاریخ استخدام" type="date" error={errors.hire_date?.message} {...register('hire_date')} />
      <Button type="submit" className="w-full" disabled={signUp.isPending}>
        {signUp.isPending ? 'در حال ثبت نام...' : 'ثبت نام'}
      </Button>
    </form>
  )
}
