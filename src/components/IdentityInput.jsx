import {useState} from 'react'
import {motion} from 'framer-motion'
import {translate,SUGGESTIONS} from '../data/kannada'
export default function IdentityInput({initial,onContinue}){
  const [v,setV]=useState(initial||'');const [err,setErr]=useState('')
  const go=e=>{e.preventDefault()
    if(!v.trim())return setErr('Type something first, stranger.')
    const t=translate(v)
    if(!t)return setErr("We don't speak that Kannada word yet. Try one of the suggestions below.")
    onContinue(v.trim(),t)}
  return <motion.form onSubmit={go} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} className="glass max-w-lg mx-auto p-6 sm:p-10 mt-8">
    <h2 className="font-semibold text-2xl text-center text-[#3b2314]">WHO ARE YOU, STRANGER?</h2>
    <p className="text-[#7a6350] text-center mt-2">Choose an anonymous identity. Real names are strictly unnecessary here.</p>
    <label htmlFor="kw" className="block mt-6 mb-1 text-sm font-medium text-[#4a3728]">Kannada word (typed in English letters)</label>
    <input id="kw" value={v} onChange={e=>{setV(e.target.value);setErr('')}} placeholder="Enter a Kannada word... e.g. swalpa" aria-invalid={!!err} aria-describedby="kwerr"
      className="w-full rounded-lg px-4 bg-[#fffaf2] border border-[#cdb392] py-3 outline-none focus:border-[#7a4b2a]"/>
    <p id="kwerr" role="alert" className="text-rose-600 text-sm mt-2 min-h-[1.25rem]">{err}</p>
    <div className="flex flex-wrap gap-2 justify-center mt-3">{SUGGESTIONS.map(s=>
      <button type="button" key={s} onClick={()=>{setV(s);setErr('')}} className="px-3 py-1 rounded-full text-sm border border-[#cdb392] hover:bg-[#f1e0c8] focus:outline-none focus-visible:ring-2 ring-[#a9744a]">{s}</button>)}</div>
    <div className="mt-6"><button className="neon-btn w-full">CONTINUE</button></div>
  </motion.form>
}
