import {Check} from 'lucide-react'
const STEPS=['Anonymous Identity','OTP Verification','Excessive Confirmation','Access Granted']
export default function ProgressIndicator({current}){
  return <ol aria-label="Progress" className="flex justify-center gap-2 sm:gap-6 px-4 pt-6">
    {STEPS.map((s,i)=><li key={s} aria-current={i===current?'step':undefined} className="flex flex-col items-center gap-1 w-16 sm:w-28 text-center">
      <span className={`h-8 w-8 rounded-full grid place-items-center text-xs font-semibold border ${i<current?'bg-[#3b2314] border-[#3b2314] text-white':i===current?'border-[#3b2314] bg-[#fffaf2] text-[#3b2314]':'border-[#cdb392] text-[#9a8168]'}`}>{i<current?<Check size={14}/>:i+1}</span>
      <span className={`text-[10px] sm:text-xs ${i<=current?'text-[#3b2314]':'text-[#7a6350]'}`}>{s}</span></li>)}
  </ol>
}
