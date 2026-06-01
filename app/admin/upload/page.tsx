import { requireAdmin } from '@/lib/auth'; import { UploadForm } from './upload-form';
export const metadata={title:'Upload Track'};
export default async function Upload(){ await requireAdmin(); return <section className="mx-auto max-w-3xl px-4 py-12"><p className="text-xs uppercase tracking-[.35em] text-cyan-200/60">Admin</p><h1 className="font-display text-5xl chrome-text">Upload Transmission</h1><p className="mt-4 text-slate-300">MP3 and cover art upload directly into Supabase Storage, then metadata lands in the database.</p><UploadForm/></section> }
