import { Surface } from 'recharts'
import { supabase } from '../lib/supabase'

export async function fetchDashboardStats() {
    const { count: totalEmployees, error: err1 } = await supabase
        .from('employee')
        .select('*', { count: 'exact', head: true })

    if (err1) throw err1

    const { count: totalDoctors, error: err2 } = await supabase
        .from('employee')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'doctor')

    if (err2) throw err2

    const { count: totalNurses, error: err3 } = await supabase
        .from('employee')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'nurse')

    if (err3) throw err3

    const { count: activeEmployees, error: err4 } = await supabase
        .from('employee')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active')

    if (err4) throw err4

    return { totalEmployees, totalDoctors, totalNurses, activeEmployees }
}


// getting all employees

export async function getAllEmp() {

    const { data, error } = await supabase.from("employee")
        .select("*");

    if (error) {
        console.error(error)
        throw new Error(error.message)
    }

    console.log("this is the data inside the hook");
    console.log(data);



    return data;
}





export async function fetchEmployeesByRole() {

    const { data, error } = await supabase.from("employee").select("role");

    if (error) {
        console.error(error)
        throw new Error(error.message)
    }
    return data;
}



// export async function fetchEmployeesByRole() {
//     const { data, error } = await supabase
//         .from('employee')
//         .select('role')

//     if (error) throw error

//     const roleCount = {}
//     data.forEach((emp) => {
//         roleCount[emp.role] = (roleCount[emp.role] || 0) + 1
//     })

//     return Object.entries(roleCount).map(([name, value]) => ({ name, value }))
// }



export async function fetchEmployeesByDepartment() {
    const { data, error } = await supabase
        .from('employee')
        .select('department')

    if (error) throw error

    const deptCount = {}
    data.forEach((emp) => {
        deptCount[emp.department] = (deptCount[emp.department] || 0) + 1
    })

    return Object.entries(deptCount).map(([name, value]) => ({ name, value }))
}