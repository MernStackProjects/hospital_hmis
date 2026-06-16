import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { signIn, signUp, signOut, getCurrentUser, getCurrentEmployee } from '../api/auth'

export function useCurrentUser() {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCurrentEmployee() {
  const { data: user } = useCurrentUser()
  return useQuery({
    queryKey: ['currentEmployee'],
    queryFn: getCurrentEmployee,
    retry: false,
    staleTime: 5 * 60 * 1000,
    enabled: !!user,
  })
}

export function useSignIn() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: signIn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      toast.success('You have succesfully logged in')
      navigate('/dashboard')
    },
    onError: (error) => {
      toast.error(error.message || 'error to log in')
    },
  })
}

export function useSignUp() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      toast.success('حساب کاربری با موفقیت ایجاد شد')
      navigate('/dashboard')
    },
    onError: (error) => {
      toast.error(error.message || 'خطا در ثبت نام')
    },
  })
}

export function useSignOut() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.clear()
      toast.success('با موفقیت خارج شدید')
      navigate('/login')
    },
    onError: (error) => {
      toast.error(error.message || 'خطا در خروج')
    },
  })
}
