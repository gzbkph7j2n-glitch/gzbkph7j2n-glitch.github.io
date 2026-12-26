import * as T from './vendor/three.module.min.js'

// Three views around the same optical centre. Every output column corresponds
// to a constant angle. Overscan keeps bilinear filtering inside each slice.
export function capture180({renderer,scene,camera},zoom=1){
 const width=2400,half=Math.min(.72,Math.max(.25,zoom*.55)),height=2*Math.round(width*half/Math.PI)
 const out=document.createElement('canvas')
 out.width=width;out.height=height
 const ctx=out.getContext('2d'),img=ctx.createImageData(width,height)
 // Shift the sensor vertically for typical landscape shots, keeping the
 // cylinder upright and the sea horizon level. Pitch only for steep views.
 const tilt=-Math.asin(camera.getWorldDirection(new T.Vector3()).y)
 const correction=Math.max(-.53,Math.min(.53,tilt))
 const offset=-Math.tan(correction)
 const w=960,h=Math.ceil(w*(half*2.05+Math.abs(offset)*.16)),sx=.58,sy=sx*h/w
 const view=new T.PerspectiveCamera(Math.atan(sy)*360/Math.PI,w/h,camera.near,camera.far)
 view.position.copy(camera.position)
 const shift=offset*1.077
 view.projectionMatrix.elements[9]=shift/sy
 view.projectionMatrixInverse.copy(view.projectionMatrix).invert()
 const tile=new T.WebGLRenderTarget(w,h,{colorSpace:T.SRGBColorSpace})
 const previous=renderer.getRenderTarget(),pixels=new Uint8Array(w*h*4)
 try{
  renderer.setRenderTarget(tile)
  for(let part=0;part<3;part++){
   view.quaternion.copy(camera.quaternion)
   view.rotateX(correction)
   view.rotateY((1-part)*Math.PI/3)
   renderer.render(scene,view)
   renderer.readRenderTargetPixels(tile,0,0,w,h,pixels)
   for(let col=0;col<width/3;col++){
    const angle=((col+.5)/width-1/6)*Math.PI
    const u=(1+Math.tan(angle)/sx)*w*.5-.5,x=Math.floor(u),fx=u-x
    const sec=1/Math.cos(angle)
    const center=h*.5-.5+(offset*sec-shift)*h/(2*sy)
    const scale=Math.PI*h*sec/(2*sy*width)
    for(let row=0;row<height;row++){
     const v=center+scale*(height*.5-.5-row),y=Math.floor(v),fy=v-y
     const a=4*(y*w+x),b=a+4*w,dst=4*(row*width+part*width/3+col)
     for(let c=0;c<3;c++)img.data[dst+c]=(1-fy)*((1-fx)*pixels[a+c]+fx*pixels[a+c+4])+fy*((1-fx)*pixels[b+c]+fx*pixels[b+c+4])
     img.data[dst+3]=255
    }
   }
  }
 }finally{renderer.setRenderTarget(previous);tile.dispose()}
 ctx.putImageData(img,0,0)
 return out
}
