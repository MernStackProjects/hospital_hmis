import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { fetchShiftsByWeek, fetchMyShifts, createShift, updateShiftStatus, deleteShift } from '../api/shifts'

export function useWeekShifts(dates) {
  return useQuery({
    queryKey: ['shifts', 'week', dates],
    queryFn: () => fetchShiftsByWeek(dates),
    enabled: dates.length > 0,
    staleTime: 30 * 1000,
  })
}

export function useMyShifts(dates, employeeId) {
  return useQuery({
    queryKey: ['myShifts', 'week', dates, employeeId],
    queryFn: () => fetchMyShifts(dates, employeeId),
    enabled: dates.length > 0 && !!employeeId,
    staleTime: 30 * 1000,
  })
}

export function useCreateShift() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createShift,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shifts'] })
      queryClient.invalidateQueries({ queryKey: ['myShifts'] })
      toast.success('شیفت با موفقیت ثبت شد')
    },
    onError: (error) => {
      toast.error(error.message || 'خطا در ثبت شیفت')
    },
  })
}

export function useUpdateShiftStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status }) => updateShiftStatus(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ['shifts'] })
      const previousShifts = queryClient.getQueriesData({ queryKey: ['shifts'] })

      queryClient.setQueriesData({ queryKey: ['shifts'] }, (old) => {
        if (!old) return old
        return old.map((shift) =>
          shift.id === id ? { ...shift, status } : shift
        )
      })

      return { previousShifts }
    },
    onError: (error, variables, context) => {
      if (context?.previousShifts) {
        context.previousShifts.forEach(([key, data]) => {
          queryClient.setQueryData(key, data)
        })
      }
      toast.error(error.message || 'خطا در به‌روزرسانی وضعیت شیفت')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['shifts'] })
      queryClient.invalidateQueries({ queryKey: ['myShifts'] })
    },
    onSuccess: () => {
      toast.success('وضعیت شیفت با موفقیت به‌روزرسانی شد')
    },
  })
}

export function useDeleteShift() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteShift,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shifts'] })
      queryClient.invalidateQueries({ queryKey: ['myShifts'] })
      toast.success('شیفت با موفقیت حذف شد')
    },
    onError: (error) => {
      toast.error(error.message || 'خطا در حذف شیفت')
    },
  })
}
