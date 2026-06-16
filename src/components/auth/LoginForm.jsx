import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { useSignIn } from '../../hooks/useAuth'

const loginSchema = z.object({
  email: z.string({ message: 'ایمیل الزامی است' }).email('ایمیل معتبر نیست'),
  password: z.string({ message: 'رمز عبور الزامی است' }).min(6, 'حداقل ۶ کاراکتر'),
})

export function LoginForm() {
  const signIn = useSignIn()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data) => {
    signIn.mutate(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="ایمیل"
        type="email"
        placeholder="example@email.com"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="رمز عبور"
        type="password"
        placeholder="********"
        error={errors.password?.message}
        {...register('password')}
      />
      <Button
        type="submit"
        className="w-full"
        disabled={signIn.isPending}
      >
        {signIn.isPending ? 'در حال ورود...' : 'ورود'}
      </Button>
    </form>
  )
}
