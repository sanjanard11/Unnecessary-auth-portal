import {motion} from 'framer-motion'
export const PALETTE=['#3b2314','#6f4428','#a9744a','#c99a6b','#2b1810','#e0b98a','#8a5a36']
const STAR='polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)'
const SHAPES=[{w:12,h:12,r:'50%'},{w:6,h:18,r:'3px'},{w:14,h:14,r:'50%',ring:1},{w:14,h:14,c:'polygon(50% 0,100% 100%,0 100%)'},{w:17,h:17,c:STAR},{w:12,h:12,r:'2px'}]
export function Piece({i,style,...p}){
  const s=SHAPES[i%6],col=PALETTE[(i*3)%PALETTE.length]
  return <motion.span aria-hidden="true" style={{display:'block',width:s.w,height:s.h,borderRadius:s.r,clipPath:s.c,background:s.ring?'transparent':col,border:s.ring?`3px solid ${col}`:undefined,pointerEvents:'none',...style}} {...p}/>
}
export function ConfettiBackground(){
  return <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none">
    {Array.from({length:48}).map((_,i)=><Piece key={i} i={i} style={{position:'absolute',left:`${(i*47+13)%100}%`,top:`${(i*31+7)%100}%`,rotate:(i*53)%360,opacity:.4}}
      animate={{y:[0,-14,0]}} transition={{repeat:Infinity,duration:4+(i%5),delay:(i%7)*.3}}/>)}
  </div>
}
