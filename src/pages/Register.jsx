import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { RegisterForm } from '../components/auth/RegisterForm'

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-lg">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">HMIS</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">ثبت نام در سامانه مدیریت بیمارستان</p>
        </div>
        <RegisterForm />
        <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          قبلاً ثبت نام کرده‌اید؟{' '}
          <Link to="/login" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
            ورود
          </Link>
        </div>
      </Card>
    </div>
  )
}
