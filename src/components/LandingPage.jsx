import {useState} from 'react'
import {motion} from 'framer-motion'
export default function LandingPage({onEnter}){
  const [agree,setAgree]=useState(false);const [err,setErr]=useState('')
  const submit=e=>{e.preventDefault();agree?onEnter():setErr('Please tick the box. We insist.')}
  return <motion.form onSubmit={submit} noValidate initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="glass max-w-md mx-auto mt-12 p-8 sm:p-10">
    <h1 className="text-center text-2xl sm:text-3xl font-semibold text-[#3b2314]">The Unnecessary Authentication Portal</h1>
    <p className="text-center text-[#7a6350] mt-2">Your identity is simple. Proving it shouldn't be.</p>
    <p className="mt-6 text-sm text-[#5e4838]">Welcome to the most unnecessarily complicated identity verification system. We don't need your real name. We just need to make sure you're prepared for what comes next.</p>
    <label className="flex items-center gap-2 mt-6 text-sm text-[#4a3728] cursor-pointer">
      <input type="checkbox" checked={agree} onChange={e=>{setAgree(e.target.checked);setErr('')}} className="h-4 w-4 accent-[#3b2314]"/>
      <span>Agree with <span className="text-[#a9651f] underline decoration-[#c99a6b]">Terms & Condition</span> (there are none)</span></label>
    <p role="alert" className="text-rose-600 text-sm mt-2 min-h-[1.25rem]">{err}</p>
    <button className="neon-btn w-full mt-2">ENTER THE SYSTEM</button>
  </motion.form>
}
