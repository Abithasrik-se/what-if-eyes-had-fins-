import {useEffect,useRef,useState} from 'react'
import {motion} from 'motion/react'
import {Play,Pause,RotateCcw,Volume2} from 'lucide-react'
import {config} from './config'
export function useSong(){
 const ref=useRef<HTMLAudioElement>(null),started=useRef(false)
 const [playing,setP]=useState(false),[time,setT]=useState(0),[dur,setD]=useState(0),[missing,setM]=useState(false),[heard,setH]=useState(0)
 const seek=(t:number)=>{if(ref.current){ref.current.currentTime=t;setT(t)}}
 const begin=()=>{const a=ref.current!;if(!started.current&&a.readyState>0){a.currentTime=config.start;started.current=true}}
 const toggle=()=>{const a=ref.current!;if(!a.paused)return a.pause();begin();a.play().catch(()=>setP(false))}
 const replay=()=>{started.current=true;seek(config.start);ref.current!.play().catch(()=>{})}
 const bind={ref,src:config.audio,preload:'metadata' as const,onLoadedMetadata:()=>{setD(ref.current!.duration);begin();setT(ref.current!.currentTime)},
  onPlay:()=>setP(true),onPause:()=>setP(false),onError:()=>setM(true),onTimeUpdate:()=>{setT(ref.current!.currentTime);if(!ref.current!.paused)setH(h=>h+1)}}
 return{ref,bind,playing,time,dur,missing,heard,seek,toggle,replay}}
const f=(s:number)=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`
export default function Music({song:s,unlock,next,done}:{song:ReturnType<typeof useSong>,unlock:()=>void,next:()=>void,done:boolean}){
 const [vol,setV]=useState(()=>s.ref.current?.volume??1)
 const [canVol]=useState(()=>{const a=new Audio();a.volume=.5;return a.volume===.5})
 useEffect(()=>{if(done)return;if(s.heard>60)unlock();if(s.missing){const t=setTimeout(unlock,6000);return()=>clearTimeout(t)}},[s.heard,s.missing,done])
 return <><img src={config.image} alt="" className="fixed inset-0 w-full h-full object-cover blur-3xl opacity-30 -z-10"/>
 <div className="float relative w-full max-w-[min(20rem,42vh)] aspect-square shrink-0 overflow-hidden rounded-lg shadow-2xl bg-black">
  <img src={config.image} alt="" className="absolute inset-0 h-full w-full object-cover blur-xl opacity-70"/><img src={config.image} alt="Album art: his eyes with fins and fish" className="relative h-full w-full object-contain"/></div>
 <div><h2 className="text-3xl">What if eyes had fins?</h2><p className="ui text-sm text-[#B8C3D1]">Suttum Vizhi · Ghajini</p></div>
 <div className="flex items-center gap-1 h-6" aria-hidden>{Array.from({length:28},(_,k)=><motion.i key={k} className="w-1 h-6 bg-[#C9AD82] rounded" animate={{scaleY:s.playing?[.2,1,.35,.8,.2]:.15}} transition={s.playing?{duration:1+k%5*.2,repeat:Infinity}:{}}/>)}</div>
 <div className="w-full ui text-xs" data-noswipe><input aria-label="Song position" type="range" className="w-full accent-[#F5F0E7]" min={0} max={s.dur||1} step={.1} value={s.time} disabled={!s.dur} onChange={e=>s.seek(+e.target.value)}/>
  <div className="flex justify-between"><span>{f(s.time)}</span><span>-{f(Math.max(0,s.dur-s.time))}</span></div></div>
 <div className="flex items-center gap-8"><button aria-label="Replay from the favourite part" className="p-3" disabled={s.missing} onClick={s.replay}><RotateCcw/></button>
  <button aria-label={s.playing?'Pause':'Play'} className="p-4 rounded-full bg-[#F5F0E7] text-[#091426] disabled:opacity-30" disabled={s.missing} onClick={s.toggle}>{s.playing?<Pause/>:<Play/>}</button><span className="w-12"/></div>
 {canVol&&<label className="flex gap-2 items-center" data-noswipe><Volume2 size={16}/><input aria-label="Volume" type="range" min={0} max={1} step={.05} value={vol} onChange={e=>{setV(+e.target.value);s.ref.current!.volume=+e.target.value}}/></label>}
 {s.missing&&<p role="status" className="ui text-sm">The song isn't here yet, so nothing is playing.</p>}
 <motion.p className="text-xl italic whitespace-pre-line" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2,duration:2}}>{"You are my favourite portion of that one song.\n\nI listen to the whole song just so that my favourite little portion gets to play.\n\nAnd somehow, every time it plays, I find myself thinking of you."}</motion.p>
 {done&&<button className="btn" onClick={next}>There's more I want to tell you.</button>}</>}
