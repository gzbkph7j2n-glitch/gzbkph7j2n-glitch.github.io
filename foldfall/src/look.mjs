// dx is always measured along the displayed game's right edge, even on portrait-locked screens.
export function lookRight(dx,rate=.007){return dx*rate}
export function azimuth(yaw,viewYaw,swing,endPan,fold){
 return (-Math.PI/2+swing-yaw-viewYaw+endPan*1.07)*(1-fold)
}

