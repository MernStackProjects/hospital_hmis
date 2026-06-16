import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { useCurrentUser } from '../../hooks/useAuth'
import { PageSpinner } from '../ui/Spinner'

export function Layout() {
  const { isLoading } = useCurrentUser()

  if (isLoading) {
    return <PageSpinner />
  }

  return (
    <div className="min-h-screen" >
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
    </div>
  )
}
