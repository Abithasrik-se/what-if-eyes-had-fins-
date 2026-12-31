import {useEffect,useState} from 'react'
import {motion} from 'motion/react'
import {config} from './config'
type P={step:{current:((d:number)=>boolean)|null},unlock:()=>void,next:()=>void,done:boolean}
const fade={initial:{opacity:0,y:8},animate:{opacity:1,y:0},transition:{duration:1.4}}
function useLines(total:number,p:P){
 const {unlock,done}=p
 const [n,setN]=useState(done?total:1)
 useEffect(()=>{if(n>=total){unlock();return}const t=setTimeout(()=>setN(n+1),n===total-1?config.linePause*1.8:config.linePause);return()=>clearTimeout(t)},[n])
 useEffect(()=>{p.step.current=d=>{if(d>0&&n<total){setN(n+1);return true}return false}})
 return n}
export function Intro({next}:P){
 const [o,setO]=useState(false)
 return <><svg viewBox="0 0 200 30" className="w-40 float" fill="none" stroke="#fff" opacity=".6"><path d="M5 15q25-18 50 0t50 0t50 0q15-12 35-6"/><circle cx="185" cy="22" r="3"/></svg>
 <h1 className="text-5xl">What if eyes had fins?</h1><p className="text-xl italic text-[#B8C3D1]">Some things are too beautiful to simply look at.</p>
 <svg viewBox="0 0 120 110" className="w-32 mt-4" stroke="#C9AD82" fill="#10243B" aria-hidden>
  <motion.rect x="25" width="70" height="55" fill="#F5F0E7" initial={{y:45,opacity:0}} animate={o?{y:5,opacity:1}:{}} transition={{delay:.6,duration:1}}/>
  <path d="M10 40L60 75L110 40V105H10Z"/><path d="M10 105L60 70L110 105" fill="none"/>
  <motion.path d="M10 40H110L60 75Z" style={{originY:0}} animate={{scaleY:o?0:1}} transition={{duration:.6}}/></svg>
 <button className="btn" disabled={o} onClick={()=>{setO(true);setTimeout(next,2200)}}>There's something for you</button></>}
const pages=[[0,1,2],[3],[4,5],[6,7],[8,9],[10,11,12],[13,14,15]]
export function Letter(p:P){
 const [g,setG]=useState(0),end=pages.length-1
 useEffect(()=>{if(g===end)p.unlock();p.step.current=d=>{const n=g+d;if(n<0||n>end)return false;setG(n);return true}})
 return <><div className="paper w-full min-h-[60dvh] flex flex-col justify-center text-left p-7 rounded-sm">
  <motion.div key={g} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.8}}>
   {pages[g].map(k=><p key={k} className={k===0||k===13?'hand text-3xl mb-5':'text-[1.4rem] leading-relaxed mb-5'}>{config.letter[k]}</p>)}
   {g===end&&<><p className="hand text-3xl text-right">Yours ♡</p><button className="btn !text-[#2b2925] mt-5" onClick={p.next}>Listen to my favourite part →</button></>}
  </motion.div></div>
  {g<end&&<p className="ui text-xs text-[#B8C3D1]">Swipe up or tap for the next page</p>}</>}
const Fish=({top,d}:{top:string,d:number})=><motion.svg viewBox="0 0 40 16" className="absolute w-8 pointer-events-none" style={{top}} fill="none" stroke="#fff" initial={{left:'-10%'}} animate={{left:'105%'}} transition={{duration:d,repeat:Infinity,ease:'linear'}}><path d="M10 8Q22-2 38 8Q22 18 10 8L2 2V14Z"/></motion.svg>
export function Eyes(p:P){
 const L=config.eyes,n=useLines(L.length,p)
 return <><div className="relative w-screen max-w-3xl shrink-0 overflow-hidden"><img src={config.image} alt="His eyes, with white fins drawn around one and little fish swimming by" className="w-full h-auto float"/><Fish top="6%" d={19}/><Fish top="86%" d={27}/></div>
 {L.slice(0,n).map((t,k)=><motion.p key={t} {...fade} className={k===3?'text-4xl text-[#C9AD82]':'text-2xl italic'}>{t}</motion.p>)}</>}
export function Dino(p:P){
 const L=config.dino,n=useLines(L.length,p)
 return <><svg viewBox="0 0 220 150" className="w-64" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" role="img" aria-label="A little dinosaur under a crescent moon">
  <path d="M190 12a20 20 0 1 0 18 30a17 17 0 0 1-18-30" stroke="#C9AD82"/><path d="M15 30l28-14 22 20" strokeWidth=".5"/>
  <motion.g animate={{y:[0,-5,0]}} transition={{duration:3,repeat:Infinity}}><path d="M25 112q30 8 45-18q12-24 42-22q8-42 40-38q24 6 14 24q-6 8-24 6q4 30-10 48l2 22h-14l-4-14q-14 6-26 0l-4 14H72l-2-22q-22 14-45 0M80 80l6-12 8 7 7-11 9 8M128 82q10 8 18 2"/>
  <motion.circle cx="146" cy="50" r="3" fill="#fff" animate={{scaleY:[1,1,.1,1]}} transition={{duration:4,repeat:Infinity,times:[0,.9,.95,1]}}/><path d="M149 62q6 5 12 0"/></motion.g></svg>
 {L.slice(0,n).map((t,k)=><motion.p key={t} {...fade} className={k===L.length-1?'hand text-5xl text-[#C9AD82]':'text-2xl italic'}>{t}</motion.p>)}</>}
export function Forever(p:P){
 const L=config.forever,n=useLines(L.length+1,p)
 const s=Math.min(n,L.length)
 const group=s<=5?0:s<=7?5:7
 return <>{L.slice(group,s).map((t,k)=>{const x=group+k;return <motion.p key={t} {...fade} className={[5,7,8].includes(x)?'text-4xl text-[#C9AD82] my-3':'text-2xl'}>{t}</motion.p>})}
 {n>L.length&&<motion.div {...fade}><p className="hand text-3xl mt-6">Yours, in this life and all the seven after.</p><a className="btn inline-block mt-8 text-lg" href="https://wa.me/918072005733?text=%F0%9F%92%8F">Kiss??</a><motion.svg viewBox="0 0 40 36" className="w-12 mx-auto mt-4" fill="none" stroke="#C9AD82"><motion.path d="M20 33C-12 14 8-7 20 9C32-7 52 14 20 33Z" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2.5}}/></motion.svg></motion.div>}</>}
