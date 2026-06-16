import { StatCard } from '../components/dashboard/StatCard'
import { RolePieChart } from '../components/dashboard/RolePieChart'
import { DepartmentBarChart } from '../components/dashboard/DepartmentBarChart'
import { useDashboardStats, useEmployeesByRole, useEmployeesByDepartment, useGetDashboard } from '../hooks/useDashboard'
import { useQuery } from '@tanstack/react-query'
import { getAllEmp } from '../api/dashboard'

export default function Dashboard() {



const {data,error}=useQuery({
  queryKey:["employee"],
  queryFn:()=>getAllEmp()
})
if(error) console.log(error);







//all staff
const allEmp=data?.length;

//filtering doctors
const doctors=data?.filter((e)=>e.role==="doctor");
const doctorAmount=doctors?.length;


//filtering nurses

const nurses=data?.filter((e)=>e.role==="nurse");
const nurseAmount=nurses?.length;

//filtering the active employee

const actives=data?.filter((e)=>e.status==="active");
const active=actives?.length;






  const { data: stats, isLoading: statsLoading } = useDashboardStats()
  const { data: roleData, isLoading: roleLoading } = useEmployeesByRole()
  const {data:dashboardData}=useGetDashboard();






  console.log("this is the dashaboard data inside jsx");

  console.log(dashboardData);
  // filtering


  const doctor=dashboardData?.filter((data)=>data.role==="doctor");
  const nurse=dashboardData?.filter((data)=>data.department==="nurse" || data.role=="nurse");
  const hr=dashboardData?.filter((data)=>data.role==="hr");
  const icu=dashboardData?.filter((data)=>data.department==="icu" || data.department=="ICU");
  const inner=dashboardData?.filter((data)=>data.department==="inner");
  const emergency=dashboardData?.filter((data)=>data.department==="emergency");
  const internal=dashboardData?.filter((data)=>data.department==="internal");
  const surgery=dashboardData?.filter((data)=>data.department==="surgery");
  const administration=dashboardData?.filter((data)=>data.department=="administration");

console.log("dcotrt ");
console.log(doctor?.[0] || "j");
console.log("nurse");
console.log(nurse);


console.log("hr");
console.log(hr);

console.log("icu");
console.log(icu);






const objectData=[
  {name:doctor?.[0]?.role ,value:doctor?.length}
  ,{name:nurse?.[0]?.department  ,value:nurse?.length}
  ,{name:hr?.[0]?.department ,value:hr?.length}
  ,{name:inner?.[0]?.department,value:inner?.length}
  ,{name:internal?.[0]?.department ,value:internal?.length}
  ,{name:surgery?.[0]?.department ,value:surgery?.length}
];



console.log("this is the array that I created");
console.log(objectData);





  const { data: deptData, isLoading: deptLoading } = useEmployeesByDepartment()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="all staff"
          value={allEmp}
          icon="👥"
          color="blue"
        />
        <StatCard
          title="Doctors"
          value={doctorAmount}
          icon="🩺"
          color="green"
        />
        <StatCard
          title="Nurses"
          value={nurseAmount}
          icon="💉"
          color="purple"
        />
        <StatCard
          title="Active Employee"
          value={active}
          icon="✅"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RolePieChart data={roleData} isLoading={roleLoading} />
        <DepartmentBarChart
        //  data={deptData}
        data={objectData} 
         isLoading={deptLoading} />
      </div>
    </div>
  )
}
