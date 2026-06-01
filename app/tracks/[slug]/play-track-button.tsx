"use client";
import { Play } from 'lucide-react'; import type { Track } from '@/types/track'; import { useRadio } from '@/components/radio/radio-provider';
export function PlayTrackButton({track}:{track:Track}){ const {playTrack}=useRadio(); return <button className="btn btn-primary" onClick={()=>playTrack(track)}><Play size={18}/> Play transmission</button> }
