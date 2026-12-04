import {motion} from 'framer-motion'
import {Piece} from './ConfettiPieces'
import {ShieldCheck} from 'lucide-react'
const COLORS=['#8b5cf6','#22d3ee','#3b82f6','#f472b6','#facc15']
export default function SuccessPage({word,english,onRestart}){
  const rows=[['Original Kannada username',word],['Translated identity',english],['OTP verification','SUCCESSFUL'],['Confirmation attempts','7'],['Security clearance','UNNECESSARILY HIGH'],['Patience score','LEGENDARY']]
  return <motion.section initial={{opacity:0}} animate={{opacity:1}} className="relative text-center px-4 mt-6">
    {Array.from({length:170}).map((_,i)=><Piece key={i} i={i} style={{position:'fixed',top:0,left:`${Math.random()*100}%`}} initial={{y:-30,rotate:0}} animate={{y:'108vh',rotate:720+i*9}} transition={{duration:2.6+Math.random()*2.6,delay:Math.random()*1.6,ease:'easeIn'}}/>)}
    <motion.div animate={{scale:[1,1.12,1]}} transition={{repeat:Infinity,duration:2}} className="inline-block text-[#7a4b2a] "><ShieldCheck size={72}/></motion.div>
    <h1 className="font-semibold font-black text-4xl text-[#3b2314]">CONGRATULATIONS!</h1>
    <p className="font-semibold text-sm sm:text-base text-[#3b2314] mt-3 max-w-2xl mx-auto">YOU HAVE SUCCESSFULLY COMPLETED A VERY SIMPLE TASK IN THE MOST DIFFICULT WAY POSSIBLE.</p>
    <dl className="glass max-w-md mx-auto mt-6 p-6 text-left">{rows.map(([k,v])=><div key={k} className="flex justify-between gap-4 py-1.5 border-b border-[#e3cfb0] last:border-0"><dt className="text-[#7a6350] text-sm">{k}</dt><dd className="font-semibold text-xs text-[#3b2314] text-right break-words">{v}</dd></div>)}</dl>
    <p className="mt-6 text-[#5e4838] max-w-md mx-auto">Your identity has been verified. Our system still doesn't understand why this took so long.</p>
    <button className="neon-btn mt-6 mb-10" onClick={onRestart}>START THIS NONSENSE AGAIN</button>
  </motion.section>
}
