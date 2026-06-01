"use server";
import { redirect } from 'next/navigation'; import { createClient } from '@/lib/supabase/server';
export async function login(formData:FormData){ const supabase=await createClient(); const email=String(formData.get('email')||''), password=String(formData.get('password')||''); const {error}=await supabase.auth.signInWithPassword({email,password}); if(error) redirect('/admin/login?error=bad-login'); redirect('/admin/dashboard'); }
