import { supabase } from '../lib/supabase'

export async function fetchEmployees({ search, role, department, status } = {}) {
  let query = supabase.from('employee').select('*')

  if (search) {
    query = query.or(`name.ilike.%${search}%,last_name.ilike.%${search}%,email.ilike.%${search}%`)
  }
  if (role) query = query.eq('role', role)
  if (department) query = query.eq('department', department)
  if (status) query = query.eq('status', status)

  query = query.order('created_at', { ascending: false })

  const { data, error } = await query
  if (error) throw error
  return data
}

export async function fetchEmployeeById(id) {
  const { data, error } = await supabase
    .from('employee')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function createEmployee(employeeData) {
  const { data, error } = await supabase
    .from('employee')
    .insert([employeeData])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateEmployee(id, employeeData) {
  const { data, error } = await supabase
    .from('employee')
    .update(employeeData)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteEmployee(id) {
  const { error } = await supabase
    .from('employee')
    .delete()
    .eq('id', id)

  if (error) throw error
}
