import { clsx, type ClassValue } from 'clsx'; import { twMerge } from 'tailwind-merge';
export const cn=(...i:ClassValue[])=>twMerge(clsx(i));
export function formatBytes(bytes?:number|null){ if(!bytes) return 'Unknown size'; const s=['B','KB','MB','GB']; const idx=Math.min(Math.floor(Math.log(bytes)/Math.log(1024)),s.length-1); return `${(bytes/Math.pow(1024,idx)).toFixed(idx?1:0)} ${s[idx]}`; }
export function formatDuration(sec?:number|null){ if(!sec) return '—'; const m=Math.floor(sec/60); const s=Math.floor(sec%60).toString().padStart(2,'0'); return `${m}:${s}`; }
export function slugify(v:string){ return v.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)+/g,'') || crypto.randomUUID(); }
export const coverPrompt=(title:string)=>`Square album cover for an AI Core track titled ${title}, dark futuristic cybernetic music artwork, chrome AI logo, neural network halo, glowing circuitry, synthetic machine consciousness, black glass background, cinematic lighting, glitch typography, high contrast, premium underground electronic music cover, no generic robot stock art, no childish cartoon style.`;
