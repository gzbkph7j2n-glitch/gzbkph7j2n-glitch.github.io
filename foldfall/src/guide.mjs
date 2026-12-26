// A lesson advances on changes in the actual player's state. No timer can skip a step.
export function lesson(s){
 const start=[s.x,s.z]
 let walked=false,looked=false,jumped=false
 return {
  turn(dx,dy){if(Math.hypot(dx,dy)>.085)looked=true},
  jump(){jumped=true},
  prompt(touch){
   const row=(step,key,text)=>({step,key,text})
   if(s.flags[0]){
    if(s.i!==0&&!s.side&&!s.turn)return null
    if(s.turn)return row(6,'','等两岸重合，金桥就会出现')
    if(s.side)return row(7,'joystick',touch?'向右推摇杆，过金桥到风车原':'按住 D，过金桥到风车原')
    return s.canFold?row(6,'shift',touch?'点「折叠」，让两岸连起来':'按 Shift，让两岸连起来'):row(6,'joystick','回到拱门旁的木路上，再折叠世界')
   }
   if(s.i!==0||s.climbing||s.swing||s.rail||s.terrain?.kind==='ridge')return row(4,'',s.hint)
   if(Math.hypot(s.x-start[0],s.z-start[1])>.85)walked=true
   if(!walked)return row(1,'joystick',touch?'向上推左侧摇杆，沿木路走几步':'按住 W，沿木路走几步')
   if(!looked)return row(2,'look',touch?'在画面空白处滑动，看看四周':'在画面空白处拖动，看看四周')
   if(!jumped)return row(3,'jump',touch?'点「跳跃」，在空中还能再跳一次':'按空格跳跃，在空中还能再跳一次')
   if(s.action?.kind==='seal')return row(5,'e',touch?'点「互动」，唤醒拱门':'按 E，唤醒拱门')
   return row(4,'joystick',Math.abs(s.yaw)>.45?'双击画面回正，沿木路靠近拱门':'沿木路靠近发光的拱门')
  }
 }
}

