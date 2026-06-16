import { supabase } from '../lib/supabase'
import { MAX_SHIFTS_PER_MONTH } from '../utils/constants'

export async function fetchShiftsByWeek(dates) {
  const { data, error } = await supabase
    .from('shifts')
    .select('*, employee(name, last_name, role)')
    .in('date', dates)

  if (error) throw error
  return data
}

export async function fetchMyShifts(dates, employeeId) {
  const { data, error } = await supabase
    .from('shifts')
    .select('*, employee(name, last_name, role)')
    .in('date', dates)
    .eq('employee_id', employeeId)

  if (error) throw error
  return data
}

export async function createShift(shiftData) {
  const startOfMonth = new Date(shiftData.date)
  startOfMonth.setDate(1)
  const endOfMonth = new Date(startOfMonth)
  endOfMonth.setMonth(endOfMonth.getMonth() + 1)

  const { count, error: countError } = await supabase
    .from('shifts')
    .select('*', { count: 'exact', head: true })
    .eq('employee_id', shiftData.employee_id)
    .gte('date', startOfMonth.toISOString().split('T')[0])
    .lt('date', endOfMonth.toISOString().split('T')[0])

  if (countError) throw countError

  if (count >= MAX_SHIFTS_PER_MONTH) {
    throw new Error(`کارمند نمی‌تواند بیش از ${MAX_SHIFTS_PER_MONTH} شیفت در ماه داشته باشد`)
  }

  const { data, error } = await supabase
    .from('shifts')
    .insert([shiftData])
    .select()
    .single()

  if (error) {
    if (error.code === '23505') {
      throw new Error('این کارمند قبلاً برای این تاریخ شیفت ثبت کرده است')
    }
    throw error
  }

  return data
}

export async function updateShiftStatus(id, status) {
  const { data, error } = await supabase
    .from('shifts')
    .update({ status })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteShift(id) {
  const { error } = await supabase
    .from('shifts')
    .delete()
    .eq('id', id)

  if (error) throw error
}

export async function fetchShiftById(id) {
  const { data, error } = await supabase
    .from('shifts')
    .select('*, employee(name, last_name, role)')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}
