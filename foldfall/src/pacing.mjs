// Measure delivered frames, including missed deadlines, before game-time clamping.
// The monitor has no access to renderer settings. It can only suggest one step.
export const lower=[null,0,4,2,1]
export function frameAdvisor(){
 let previous=null,readyAt=0,silentUntil=0,muted=false
 let duration,count,delays,streak,result,tier
 function reset(){
  previous=null;duration=count=delays=streak=0;result=null
 }
 reset()
 function sample(now,index,safe){
  const next=lower[index]
  if(muted||next==null||now<silentUntil)return null
  if(tier!==index||previous===null||now-previous>1200||now<previous){
   reset();tier=index;previous=now;readyAt=now+4000;return null
  }
  const dt=now-previous
  previous=now
  if(now<readyAt||dt<=0)return null
  duration+=dt;count++
  if(dt>40)delays++
  if(duration>=2000){
   const fps=1000*count/duration
   streak=fps<25&&delays/count>=.25?streak+1:0
   result=streak>=3?{next,fps:Math.round(fps)}:null
   count=duration=delays=0
  }
  if(!safe||!result)return null
  const suggestion=result
  snooze(now)
  return suggestion
 }
 function snooze(now,ms=180000){silentUntil=now+ms;reset()}
 function mute(){muted=true;reset()}
 return {sample,reset,snooze,mute,get muted(){return muted},enable(){muted=false;snooze(0,0)}}
}
