export class Soundscape {
 constructor(){this.muted=false}
 start(){
  if(!this.ctx){
   const a=this.ctx=new AudioContext()
   this.master=a.createGain();this.master.connect(a.destination)
   this.filter=a.createBiquadFilter();this.filter.type='lowpass'
   this.music=a.createGain();this.filter.connect(this.music).connect(this.master)
   this.track=new Audio('./assets/skysong.mp3');this.track.loop=true
   this.source=a.createMediaElementSource(this.track);this.source.connect(this.filter)
   const noise=this.noise=a.createBuffer(1,a.sampleRate*1.1,a.sampleRate),data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   this.master.gain.value=this.muted?0:.72;this.adapt(0,false)
  }
  this.ctx.resume().catch(()=>{});this.track.play().catch(()=>{})
 }
 adapt(level,side,quiet=false){
  if(!this.ctx)return
  const t=this.ctx.currentTime
  this.filter.frequency.setTargetAtTime(side?1270:4400+level*1820,t,.38)
  this.music.gain.setTargetAtTime(quiet?.12:side?.39:.52+level*.055,t,.51)
 }
 toggle(){this.muted=!this.muted;if(this.ctx)this.master.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.04)}
 fx(kind,note){
  if(!this.ctx||this.muted)return
  const a=this.ctx,t=a.currentTime
  const swoosh=(dur,f,g,delay=0,end=f,type='bandpass')=>{
   let n=a.createBufferSource(),b=a.createBiquadFilter(),v=a.createGain(),u=t+delay
   n.buffer=this.noise;b.type=type;b.frequency.setValueAtTime(f,u);b.frequency.exponentialRampToValueAtTime(end,u+dur)
   v.gain.setValueAtTime(.0001,u);v.gain.linearRampToValueAtTime(g,u+dur*.18);v.gain.exponentialRampToValueAtTime(.0001,u+dur)
   n.connect(b).connect(v).connect(this.master);n.start(u,Math.random()*.05);n.stop(u+dur)
  }
  if(kind==='grind'){swoosh(.43,3400,.066,0,1800);swoosh(.24,730,.08,.02,1230);return}
  if(kind==='swing'){swoosh(1.3,510,.17,0,2600);swoosh(.77,1730,.12,.54,320);return}
  if(kind==='clasp'){swoosh(.125,855,.14,0,293);return}
  if(kind==='step'||kind==='land'||kind==='jump'){
   swoosh(.15,420,.19,0,140,'lowpass');swoosh(.18,2600+Math.random()*2300,kind==='land'?.089:.048,.022,850);return
  }
  if(kind==='shift'){swoosh(1,180,.19,0,4800);swoosh(.62,6700,.065,.42,600)}
  const hz=note!=null?[523,659,784][note%3]:kind==='light'?1220:kind==='shift'?480:kind==='final'?320:720
  for(let j=0;j<4;j++){
   let o=a.createOscillator(),v=a.createGain(),d=t+j*.063
   o.frequency.value=hz*(1+j*.991)
   if(kind==='shift')o.frequency.exponentialRampToValueAtTime(o.frequency.value*1.96,d+.89)
   v.gain.setValueAtTime(0,d);v.gain.linearRampToValueAtTime(.066/(j+1),d+.034);v.gain.exponentialRampToValueAtTime(.0001,d+1.7)
   o.connect(v).connect(this.master);o.start(d);o.stop(d+1.8)
  }
 }
}

