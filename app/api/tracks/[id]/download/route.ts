import { NextResponse } from 'next/server'; import { createAdminClient } from '@/lib/supabase/admin';
export async function POST(_:Request,{params}:{params:Promise<{id:string}>}){ const {id}=await params; const supabase=createAdminClient(); await supabase.rpc('increment_track_download',{track_id:id}); return NextResponse.json({ok:true}); }
