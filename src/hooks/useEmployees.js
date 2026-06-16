import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { fetchEmployees, fetchEmployeeById, createEmployee, updateEmployee, deleteEmployee } from '../api/employees'

export function useEmployees(filters = {}) {
  return useQuery({
    queryKey: ['employees', filters],
    queryFn: () => fetchEmployees(filters),
    staleTime: 30 * 1000,
  })
}

export function useEmployee(id) {
  return useQuery({
    queryKey: ['employee', id],
    queryFn: () => fetchEmployeeById(id),
    enabled: !!id,
    staleTime: 30 * 1000,
  })
}

export function useCreateEmployee() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      toast.success('کارمند با موفقیت اضافه شد')
    },
    onError: (error) => {
      toast.error(error.message || 'خطا در ایجاد کارمند')
    },
  })
}

export function useUpdateEmployee() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }) => updateEmployee(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      toast.success('اطلاعات کارمند با موفقیت به‌روزرسانی شد')
    },
    onError: (error) => {
      toast.error(error.message || 'خطا در به‌روزرسانی')
    },
  })
}

export function useDeleteEmployee() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      toast.success('کارمند با موفقیت حذف شد')
    },
    onError: (error) => {
      toast.error(error.message || 'خطا در حذف کارمند')
    },
  })
}
