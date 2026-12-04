import {useEffect,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import LandingPage from './components/LandingPage'
import IdentityInput from './components/IdentityInput'
import IdentityTransformation from './components/IdentityTransformation'
import OTPVerification from './components/OTPVerification'
import ShrinkingConfirmationModal from './components/ShrinkingConfirmationModal'
import SuccessPage from './components/SuccessPage'
import ProgressIndicator from './components/ProgressIndicator'
import {ConfettiBackground} from './components/ConfettiPieces'
import ToastNotification from './components/ToastNotification'
const TOASTS=['System is reconsidering your existence.','Your patience is suspiciously high.','We are making this harder than necessary.','Authentication is getting unnecessarily personal.']
const SCAN=['Scanning your intentions...','Checking your patience...','Verifying your existence...','Measuring your determination...','Calculating your willingness to continue...']
export default function App(){
  const [step,setStep]=useState('landing');const [word,setWord]=useState('');const [english,setEnglish]=useState('')
  const [level,setLevel]=useState(1);const [toast,setToast]=useState(null);const [scan,setScan]=useState(0)
  const notify=m=>setToast({m,id:Date.now()})
  useEffect(()=>{const s=setInterval(()=>setScan(i=>(i+1)%SCAN.length),2500)
    const t=setInterval(()=>step!=='landing'&&notify(TOASTS[Math.floor(Math.random()*TOASTS.length)]),12000)
    return()=>{clearInterval(s);clearInterval(t)}},[step])
  const reset=()=>{setStep('landing');setWord('');setEnglish('');setLevel(1);setToast(null)}
  const yes=()=>level>=7?(setStep('success'),setLevel(1)):setLevel(l=>l+1)
  const no=()=>{setLevel(1);setStep('otp');notify('Coward. Back to the OTP you go.')}
  const idx={identity:0,transform:0,otp:1,confirm:2,success:3}[step]
  return <div className="min-h-screen grid-bg relative overflow-x-hidden bg-gradient-to-b from-[#e3c9a5] via-[#efdcc0] to-[#e3c9a5]">
    <ConfettiBackground/>
    <main className="relative z-10">
      {step!=='landing'&&<ProgressIndicator current={idx}/>}
      <AnimatePresence mode="wait">
        {step==='landing'&&<LandingPage key="l" onEnter={()=>setStep('identity')}/>}
        {step==='identity'&&<IdentityInput key="i" initial={word} onContinue={(w,e)=>{setWord(w);setEnglish(e);setStep('transform')}}/>}
        {step==='transform'&&<IdentityTransformation key="t" word={word} english={english} onDone={()=>setStep('otp')}/>}
        {(step==='otp'||step==='confirm')&&<OTPVerification key="o" english={english} disabled={step==='confirm'} onSubmit={()=>{setLevel(1);setStep('confirm')}}/>}
        {step==='success'&&<SuccessPage key="s" word={word} english={english} onRestart={reset}/>}
      </AnimatePresence>
    </main>
    {step==='confirm'&&<ShrinkingConfirmationModal level={level} onYes={yes} onNo={no}/>}
    {step!=='landing'&&step!=='success'&&<p className="fixed bottom-3 inset-x-0 text-center text-xs text-[#7a6350] font-mono z-10" aria-live="off">{SCAN[scan]}</p>}
    <AnimatePresence>{toast&&<ToastNotification key={toast.id} message={toast.m} onDone={()=>setToast(null)}/>}</AnimatePresence>
  </div>
}
