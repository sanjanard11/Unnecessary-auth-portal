import {useEffect} from 'react'
import {motion} from 'framer-motion'
import {Bell} from 'lucide-react'
export default function ToastNotification({message,onDone}){
  useEffect(()=>{const t=setTimeout(onDone,3500);return()=>clearTimeout(t)},[message])
  return <motion.div role="status" aria-live="polite" initial={{x:80,opacity:0}} animate={{x:0,opacity:1}} exit={{x:80,opacity:0}}
    className="fixed top-4 right-4 z-40 max-w-xs glass !rounded-2xl px-4 py-3 text-sm flex gap-2 items-center"><Bell size={16} className="text-[#3b2314] shrink-0"/>{message}</motion.div>
}
