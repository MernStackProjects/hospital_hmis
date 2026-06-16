import { useQuery } from '@tanstack/react-query'
import { fetchDashboardStats, fetchEmployeesByRole, fetchEmployeesByDepartment, getAllEmp } from '../api/dashboard'


export function useDashboardStats() {
    return useQuery({
        queryKey: ['dashboard', 'stats'],
        queryFn: fetchDashboardStats,
        staleTime: 60 * 1000,
    })
}


export function useGetDashboard() {
    const { data } = useQuery({
        queryKey: ['dashboard', 'employee'],
        queryFn: () => getAllEmp()
    })


    console.log("this is the useDashboard data");
    console.log(data);


    return { data };
}


export function useEmployeesByRole() {
    return useQuery({
        queryKey: ['dashboard', 'roles'],
        queryFn: fetchEmployeesByRole,
        staleTime: 60 * 1000,
    })
}

export function useEmployeesByDepartment() {
    return useQuery({
        queryKey: ['dashboard', 'departments'],
        queryFn: fetchEmployeesByDepartment,
        staleTime: 60 * 1000,
    })
}