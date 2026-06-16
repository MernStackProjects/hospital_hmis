import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Card, CardTitle, CardContent } from '../ui/Card'
import { Spinner } from '../ui/Spinner'

// const LABEL_MAP = {
//   icu: 'ICU',
//   emergency: 'emergency',
//   internal: 'internal',
//   surgery: 'surgery',
//   administration: 'administrative',
// }

export function DepartmentBarChart({ data, isLoading }) {

console.log("this is the data inside the graph");
console.log(data);





  if (isLoading) return <Spinner className="py-8" />

  // const chartData = data?.map((d) => ({
  //   ...d,
  //   name: LABEL_MAP[d.name] || d.name,
  // }))


  // console.log("this is the charData inside graph");
  // console.log(chartData);
  
  



  return (
    <Card>
      <CardTitle>Distribution of the employees based on roles</CardTitle>
      <CardContent className="h-[300px] ">
        {data?.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
            داده‌ای موجود نیست
          </div>
        )}
      </CardContent>
    </Card>
  )
}
