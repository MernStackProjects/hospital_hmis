import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-gray-300 dark:text-gray-600 mb-4">404</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">صفحه مورد نظر یافت نشد</p>
      <Link to="/dashboard">
        <Button>بازگشت به داشبورد</Button>
      </Link>
    </div>
  )
}
