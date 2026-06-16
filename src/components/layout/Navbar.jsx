import { Link, useLocation } from 'react-router-dom'
import { useCurrentUser, useSignOut, useCurrentEmployee } from '../../hooks/useAuth'
import { useTheme } from '../../hooks/useTheme.jsx'

const navItems = [
  { path: '/dashboard', label: 'dashbaord', icon: '📊' },
  { path: '/employees', label: 'employee', icon: '👥' },
  { path: '/shifts', label: 'shifts', icon: '📅' },
  { path: '/my-shifts', label: 'my shifts', icon: '👤' },
]

export function Navbar() {
  const location = useLocation()
  const { data: user } = useCurrentUser()
  const { data: employee } = useCurrentEmployee()
  const signOut = useSignOut()
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname.startsWith(item.path)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                      ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                      >
                      {item.label}
                      </Link>
                      )
                      })}

                

            </div>

                      <Link to="/dashboard" className="text-xl font-bold text-blue-600 dark:text-blue-400">
                        HMIS
                      </Link>


          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
              title={theme === 'dark' ? 'lightMode' : 'darkMode'}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            {user && (
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {employee?.name} {employee?.last_name}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-600">|</span>
              </div>
            )}
            {user && (
              <button
                onClick={() => signOut.mutate()}
                disabled={signOut.isPending}
                className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium cursor-pointer"
              >
                log out
              </button>
            )}
          </div>
        </div>
      </div>

      

      <div className="md:hidden border-t border-gray-200 dark:border-gray-800">
        <div className="flex overflow-x-auto px-2 py-1 gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                {item.icon} {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
