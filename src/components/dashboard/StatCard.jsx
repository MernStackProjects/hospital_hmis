import { Card, CardTitle } from '../ui/Card'

export function StatCard({ title, value, icon, color = 'blue' }) {



  const colors = {
    blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    purple: 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    orange: 'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    red: 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  }

  return (
    <Card>
      <div className="flex items-center gap-4">

 <div className={`p-3 rounded-lg ${colors[color]}`}>
          <span className="text-xl">{icon}</span>
        </div>
       
        <div>
          <CardTitle className="text-gray-500 dark:text-gray-400 text-sm font-normal">{title}</CardTitle>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value ?? '...'}</p>
        </div>

      </div>
    </Card>
  )

}
