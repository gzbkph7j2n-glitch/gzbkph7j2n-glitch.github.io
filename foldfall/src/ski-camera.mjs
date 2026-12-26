const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const radians=n=>n*Math.PI/180
export const cameraDefaults=Object.freeze({distance:1.25,fov:67,tilt:0,sensitivity:1})
export const cameraKey='sc.foldfall.ski.camera.2'
export function validateCamera(raw={}){
 const field=(k,min,max)=>typeof raw?.[k]==='number'&&Number.isFinite(raw[k])?clamp(raw[k],min,max):cameraDefaults[k]
 return {distance:field('distance',.65,2.6),fov:field('fov',45,90),tilt:field('tilt',-65,60),sensitivity:field('sensitivity',.45,1.8)}
}
export function readCamera(storage){
 try{return validateCamera(JSON.parse(storage.getItem(cameraKey)||'{}'))}catch{return {...cameraDefaults}}
}
export function saveCamera(storage,settings){
 try{storage.setItem(cameraKey,JSON.stringify(validateCamera(settings)));return true}catch{return false}
}
export function skiView(settings,pitch=0,lensPitch=0,photo=false){
 const {distance,fov,tilt}=validateCamera(settings)
 const aim=clamp(.176+pitch+lensPitch+radians(tilt),radians(-86),radians(87))
 return {aim,boom:clamp(aim,.14,1.52),distance,fov}
}
export function skiDrag(pitch,dy,sensitivity=1,tilt=0){
 const base=.176+radians(tilt)
 return clamp(pitch+dy*.0056*sensitivity,-1.5-base,1.52-base)
}
