const prefix='sc.foldfall.wildwood.2'
export function campaign(storage){
 const slot=i=>i?prefix+'.chapter'+(i+1):prefix
 const read=k=>{try{return JSON.parse(storage.getItem(k))||{}}catch{return {}}}
 const saves=[0,1,2].map(i=>read(slot(i)))
 const meta=read(prefix+'.journey')
 let active=meta.active||0,unlocked=Math.max(meta.unlocked||0,saves[1].flags?.[4]?2:saves[0].flags?.[4]?1:0)
 if(active>unlocked)active=0
 function write(k,data){try{storage.setItem(k,JSON.stringify(data));return true}catch{return false}}
 return {
  get active(){return active},get unlocked(){return unlocked},
  get next(){return active<2&&saves[active].flags?.[4]?active+1:active},
  load(i=active){return saves[i]},
  save(i,file){
   active=i;saves[i]=file
   if(file.flags[4])unlocked=Math.max(unlocked,Math.min(2,i+1))
   return write(slot(i),file)&&write(prefix+'.journey',{active,unlocked})
  }
 }
}

