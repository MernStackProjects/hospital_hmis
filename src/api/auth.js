import { data } from 'react-router-dom';
import { supabase } from '../lib/supabase'

export async function signUp({ email, password, ...userData }) {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

console.log("this is the data");
console.log(data);



  if (authError) throw authError

  if (authData.user) {
    const { error: profileError } = await supabase.from('employee').insert([
      {
        id: authData.user.id,
        email,
        ...userData,
      },
    ])
    if (profileError) throw profileError
  }

  return authData
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function getCurrentEmployee() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data } = await supabase
    .from('employee')
    .select('*')
    .eq('id', user?.id)
    .single()

  return data
}
