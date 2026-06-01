"use client";
import { Shuffle } from 'lucide-react'; import { useRadio } from '@/components/radio/radio-provider';
export function RadioLauncher({disabled}:{disabled:boolean}){ const {playRandom}=useRadio(); return <button disabled={disabled} onClick={playRandom} className="btn btn-primary disabled:opacity-40"><Shuffle size={18}/> Randomize the signal</button> }
