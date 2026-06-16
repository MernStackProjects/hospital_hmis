import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { LoginForm } from '../components/auth/LoginForm'

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">HMIS</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">ورود به سامانه مدیریت بیمارستان</p>
        </div>
        <LoginForm />
        <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          حساب کاربری ندارید؟{' '}
          <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
            ثبت نام
          </Link>
        </div>
      </Card>
    </div>
  )
}
