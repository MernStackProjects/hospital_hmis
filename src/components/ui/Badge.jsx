const variants = {
  blue: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200',
  green: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200',
  red: 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200',
  yellow: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200',
  purple: 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200',
  orange: 'bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200',
  gray: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
}

export function Badge({ children, variant = 'blue', className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
