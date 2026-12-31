import {useEffect,useRef,useState} from 'react'
import {AnimatePresence,MotionConfig,motion} from 'motion/react'
import {ChevronLeft,ChevronRight} from 'lucide-react'
import {config} from './config'
import {Intro,Letter,Eyes,Dino,Forever} from './chapters'
import Music,{useSong} from './Music'
export default function App(){
 const [i,setI]=useState(0),[open,setOpen]=useState<Record<number,boolean>>({0:false})
 const song=useSong(),lock=useRef(0),touch=useRef<{x:number,y:number,top:boolean,end:boolean}|null>(null)
 const last=config.chapters.length-1
 const step=useRef<((d:number)=>boolean)|null>(null)
 const unlock=()=>setOpen(o=>o[i]?o:{...o,[i]:true})
 const go=(d:number)=>{const n=i+d;if(n<0||n>last||(d>0&&!open[i])||Date.now()<lock.current)return;lock.current=Date.now()+700;step.current=null;setI(n)}
 const move=(d:number)=>{if(Date.now()<lock.current)return;if(step.current?.(d)){lock.current=Date.now()+450;return}go(d)}
 const next=()=>{lock.current=0;step.current=null;setOpen(o=>({...o,[i]:true}));setI(Math.min(i+1,last))}
 const edges=()=>{const p=[...document.querySelectorAll('.page')].pop()!;return{top:p.scrollTop<=8,end:p.scrollTop+p.clientHeight>=p.scrollHeight-8}}
 useEffect(()=>{const k=(e:KeyboardEvent)=>{if((e.target as Element).closest('input,button'))return;if(['ArrowDown','PageDown'].includes(e.key))move(1);if(['ArrowUp','PageUp'].includes(e.key))move(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)})
 const props={step,unlock,next,done:!!open[i]}
 const Page=[Intro,Letter,null,Eyes,Dino,Forever][i]
 return <MotionConfig reducedMotion="user"><main className="sky relative"
  onWheel={e=>{const g=edges();const quiet=Date.now()>lock.current;if(Math.abs(e.deltaY)<30)return;if(quiet&&(e.deltaY>0?g.end:g.top))move(e.deltaY>0?1:-1);else if(!quiet)lock.current=Math.max(lock.current,Date.now()+250)}}
  onTouchStart={e=>{const t=e.touches[0];touch.current=(e.target as Element).closest('input,[data-noswipe]')?null:{x:t.clientX,y:t.clientY,...edges()}}}
  onTouchEnd={e=>{const s=touch.current;if(!s)return;const t=e.changedTouches[0],dy=s.y-t.clientY;if(Math.abs(dy)<35||Math.abs(dy)<Math.abs(s.x-t.clientX))return;if(dy>0?s.end:s.top)move(dy>0?1:-1)}}
  onClick={e=>{if(!(e.target as Element).closest('button,a,input,label')&&Date.now()>lock.current)step.current?.(1)}}>
  {Array.from({length:45},(_,n)=><i key={n} className="star" style={{left:`${n*37%100}%`,top:`${n*61%97}%`,animationDelay:`${n%7*.6}s`}}/>)}
  <audio {...song.bind}/>
  <AnimatePresence mode="wait"><motion.section key={i} className="page" initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:1.02}} transition={{duration:config.fade}}>
   <div className="inner">{Page?<Page {...props}/>:<Music song={song} {...props}/>}</div></motion.section></AnimatePresence>
  {i>0&&<nav className="absolute bottom-0 inset-x-0 flex justify-center items-center gap-3 pt-2" style={{paddingBottom:'max(.75rem,env(safe-area-inset-bottom))'}}>
   <button className="p-3" aria-label="Previous chapter" onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
   {config.chapters.map((c,n)=><span key={c} className="h-1.5 w-1.5 rounded-full" style={{background:n===i?'#C9AD82':'#B8C3D144'}}/>)}
   <button className="btn min-w-24 disabled:opacity-20" disabled={i===last&&!!open[i]} onClick={()=>move(1)}>Next</button></nav>}
 </main></MotionConfig>
}
