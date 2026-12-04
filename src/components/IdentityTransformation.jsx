import {useEffect,useState} from 'react'
import {motion} from 'framer-motion'
const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ#@%&$?'
export default function IdentityTransformation({word,english,onDone}){
  const [text,setText]=useState(word.toUpperCase());const [phase,setPhase]=useState(0)
  useEffect(()=>{
    let n=0;const t=setInterval(()=>{n++;const r=n/22
      setText(english.split('').map((c,i)=>c===' '||i<english.length*r?c:CH[Math.floor(Math.random()*CH.length)]).join(''))
      if(n>=22){clearInterval(t);setText(english);setPhase(1)}},80)
    const a=setTimeout(onDone,5200);return()=>{clearInterval(t);clearTimeout(a)}},[])
  return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-center mt-10 px-4" aria-live="polite">
    <p className="font-semibold text-rose-600 animate-pulse">IDENTITY CRISIS DETECTED.</p>
    <motion.div animate={{rotateY:phase?360:0}} transition={{duration:1}} className="glass max-w-md mx-auto mt-6 p-8">
      <p className="text-[#7a6350] text-sm">ORIGINAL: {word}</p>
      <p className="font-semibold text-2xl sm:text-3xl mt-3 text-[#3b2314] break-words">{text}</p></motion.div>
    {phase===1&&<motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="mt-6">
      <p className="font-semibold text-[#7a4b2a]">IDENTITY SUCCESSFULLY TRANSLATED.</p><p className="text-[#7a6350] italic">Your anonymity is now questionable.</p></motion.div>}
  </motion.div>
}
