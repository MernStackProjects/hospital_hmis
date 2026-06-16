import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardTitle, CardContent } from '../ui/Card'
import { Spinner } from '../ui/Spinner'

const COLORS = ['#3b82f6', '#22c55e', '#a855f7', '#f97316', '#6b7280']


export function RolePieChart({ data, isLoading }) {
  if (isLoading) return <Spinner className="py-8" />

  
const charData=data?.reduce((acc,el)=>{
  acc[el.role]=(acc[el.role] || 0)+1;
  
  
  
  return acc;
},{})


const chartData=Object.entries((charData)).map(([name,value])=>({name,value}));



  return (
    <Card>
      <CardTitle>Employee Distribution by Role</CardTitle>
      <CardContent className="h-[300px] ">
        {chartData?.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart >
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                paddingAngle={2}
                label={({ name, value }) => `${name} : ${value}`}
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend  formatter={(value)=>(
                <span style={{margin:"6px"}}>{value}</span>
              )} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
            no Data
          </div>
        )}
      </CardContent>
    </Card>
  )
}
