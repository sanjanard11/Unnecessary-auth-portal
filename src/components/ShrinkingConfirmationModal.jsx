import {useEffect,useRef} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
export const MESSAGES=['Are you sure?','Really sure?','Like, REALLY sure?','Are you absolutely certain?',"We still don't trust you.",'Why are you doing this to yourself?','Fine. We give up.']
const EMOJIS=['🤔','😏','🧐','😒','😠','😭','🏳️']
const MAX=MESSAGES.length
const COLORS=['from-pink-500 to-orange-400','from-fuchsia-500 to-purple-600','from-blue-500 to-cyan-400','from-emerald-500 to-lime-400','from-yellow-400 to-orange-500','from-rose-500 to-red-500','from-violet-600 to-pink-500']
export default function ShrinkingConfirmationModal({level,onYes,onNo}){
  const yes=useRef(null);const scale=1-(level-1)*0.12
  useEffect(()=>{yes.current?.focus()},[level])
  useEffect(()=>{if(level===MAX){const t=setTimeout(onYes,1800);return()=>clearTimeout(t)}},[level])
  useEffect(()=>{const k=e=>e.key==='Escape'&&onNo();window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[])
  return <div className="fixed inset-0 z-30 grid place-items-center bg-slate-900/60 backdrop-blur-sm">
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait">
        <motion.div key={level} role="dialog" aria-modal="true" aria-label={MESSAGES[level-1]} initial={{scale:scale+.15,opacity:0}} animate={{scale,opacity:1}} exit={{scale:scale*.8,opacity:0}} transition={{type:'spring',stiffness:200,damping:18}}
          className={`w-[min(92vw,26rem)] p-8 text-center origin-center rounded-[2rem] border-4 border-white shadow-2xl text-white bg-gradient-to-br ${COLORS[level-1]}`}>
          <motion.div aria-hidden="true" className="text-6xl mb-2" animate={{rotate:[-8,8,-8]}} transition={{repeat:Infinity,duration:1.2}}>{EMOJIS[level-1]}</motion.div>
          <h2 className="text-2xl font-extrabold">{level===1?'ARE YOU SURE?':MESSAGES[level-1]}</h2>
          <p className="mt-3 text-white/90">{level===1?'Are you absolutely sure you want to submit your information?':level===MAX?'Submitting automatically...':'Please confirm. Again.'}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <button ref={yes} onClick={onYes} className="rounded-full bg-white text-fuchsia-700 font-bold px-5 py-2 text-sm hover:scale-105 transition focus:outline-none focus-visible:ring-4 ring-white/70">YES, I'M SURE</button>
            <button onClick={onNo} className="rounded-full border-2 border-white text-white font-bold px-5 py-2 text-sm hover:bg-white/20 transition focus:outline-none focus-visible:ring-4 ring-white/70">NO, TAKE ME BACK</button></div>
        </motion.div></AnimatePresence>
      <p className="mt-6 font-bold text-white text-sm">CONFIRMATION LEVEL: {level}/{MAX}</p>
      <p className="text-white/80 text-sm italic" aria-live="polite">Our trust in you is decreasing.</p>
    </div></div>
}
