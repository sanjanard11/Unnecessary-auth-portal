import {useRef,useState} from 'react'
import {motion} from 'framer-motion'
export const SECRET_OTP='4826'
export default function OTPVerification({english,onSubmit,disabled}){
  const [d,setD]=useState(['','','','']);const [err,setErr]=useState(false);const [resent,setResent]=useState(false);const refs=useRef([])
  const full=d.every(Boolean)
  const set=(i,val)=>{setErr(false);setD(p=>p.map((x,j)=>j===i?val:x))}
  const change=(i,e)=>{const v=e.target.value.replace(/\D/g,'').slice(-1);set(i,v);if(v&&i<3)refs.current[i+1].focus()}
  const key=(i,e)=>{if(e.key==='Backspace'&&!d[i]&&i>0){refs.current[i-1].focus();set(i-1,'')}
    if(e.key==='ArrowLeft'&&i>0)refs.current[i-1].focus();if(e.key==='ArrowRight'&&i<3)refs.current[i+1].focus()}
  const paste=e=>{const p=e.clipboardData.getData('text').replace(/\D/g,'').slice(0,4);if(!p)return;e.preventDefault()
    setErr(false);setD([0,1,2,3].map(i=>p[i]||''));refs.current[Math.min(p.length,3)].focus()}
  const submit=e=>{e.preventDefault();if(!full)return
    if(d.join('')===SECRET_OTP)onSubmit();else{setErr(true);setD(['','','','']);refs.current[0].focus()}}
  return <motion.form onSubmit={submit} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="glass max-w-md mx-auto p-8 sm:p-10 mt-8 text-center" aria-hidden={disabled}>
    <p className="text-sm text-[#7a6350]">Signed in as <span className="font-semibold text-[#a9651f] break-words">{english}</span></p>
    <h2 className="text-2xl font-semibold text-[#3b2314] mt-4">One last thing. Prove you are you.</h2>
    <p className="mt-2 text-sm text-[#5e4838]">Your secret OTP has been generated.</p>
    <p className="text-xs text-[#7a6350]">Please don't share this highly confidential four-digit secret with anyone.</p>
    <p className="text-xs text-[#9a8168] mt-1">(Demo OTP: <span className="font-mono text-[#4a3728]">{SECRET_OTP}</span>)</p>
    <motion.div animate={err?{x:[0,-12,12,-8,8,0]}:{}} className="flex justify-center gap-3 my-6" onPaste={paste}>
      {d.map((v,i)=><input key={i} ref={el=>refs.current[i]=el} value={v} onChange={e=>change(i,e)} onKeyDown={e=>key(i,e)} inputMode="numeric" maxLength={1} autoFocus={i===0} disabled={disabled}
        aria-label={`OTP digit ${i+1}`} className={`h-14 w-14 rounded-full text-center text-xl font-semibold border outline-none transition ${v?'bg-[#2b1810] text-white border-[#2b1810]':'bg-[#fffaf2] border-[#cdb392] text-[#2b1810]'} focus:border-[#7a4b2a]`}/>)}
    </motion.div>
    {err&&<p role="alert" className="text-rose-600 font-semibold text-sm mb-3">ACCESS DENIED. Even we expected better.</p>}
    <button className="neon-btn w-full" disabled={!full||disabled}>SUBMIT</button>
    <p className="text-sm text-[#7a6350] mt-4">Didn't receive the code? <button type="button" onClick={()=>setResent(true)} className="text-[#3b2314] font-semibold underline">Resend</button></p>
    {resent&&<p className="text-xs text-[#7a6350] mt-1" role="status">We sent the exact same code again. Creative, right?</p>}
  </motion.form>
}
