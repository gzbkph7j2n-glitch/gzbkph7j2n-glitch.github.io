function _h(r,e=.007){return r*e}function dp(r,e,t,n,i){return(-Math.PI/2+t-r-e+n*1.07)*(1-i)}function vh(r){let e=[r.x,r.z],t=!1,n=!1,i=!1;return{turn(s,a){Math.hypot(s,a)>.085&&(n=!0)},jump(){i=!0},prompt(s){let a=(o,l,c)=>({step:o,key:l,text:c});return r.flags[0]?r.i!==0&&!r.side&&!r.turn?null:r.turn?a(6,"","\u7B49\u4E24\u5CB8\u91CD\u5408\uFF0C\u91D1\u6865\u5C31\u4F1A\u51FA\u73B0"):r.side?a(7,"joystick",s?"\u5411\u53F3\u63A8\u6447\u6746\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F":"\u6309\u4F4F D\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F"):r.canFold?a(6,"shift",s?"\u70B9\u300C\u6298\u53E0\u300D\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765":"\u6309 Shift\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765"):a(6,"joystick","\u56DE\u5230\u62F1\u95E8\u65C1\u7684\u6728\u8DEF\u4E0A\uFF0C\u518D\u6298\u53E0\u4E16\u754C"):r.i!==0||r.climbing||r.swing||r.rail||r.terrain?.kind==="ridge"?a(4,"",r.hint):(Math.hypot(r.x-e[0],r.z-e[1])>.85&&(t=!0),t?n?i?r.action?.kind==="seal"?a(5,"e",s?"\u70B9\u300C\u4E92\u52A8\u300D\uFF0C\u5524\u9192\u62F1\u95E8":"\u6309 E\uFF0C\u5524\u9192\u62F1\u95E8"):a(4,"joystick",Math.abs(r.yaw)>.45?"\u53CC\u51FB\u753B\u9762\u56DE\u6B63\uFF0C\u6CBF\u6728\u8DEF\u9760\u8FD1\u62F1\u95E8":"\u6CBF\u6728\u8DEF\u9760\u8FD1\u53D1\u5149\u7684\u62F1\u95E8"):a(3,"jump",s?"\u70B9\u300C\u8DF3\u8DC3\u300D\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21":"\u6309\u7A7A\u683C\u8DF3\u8DC3\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21"):a(2,"look",s?"\u5728\u753B\u9762\u7A7A\u767D\u5904\u6ED1\u52A8\uFF0C\u770B\u770B\u56DB\u5468":"\u5728\u753B\u9762\u7A7A\u767D\u5904\u62D6\u52A8\uFF0C\u770B\u770B\u56DB\u5468"):a(1,"joystick",s?"\u5411\u4E0A\u63A8\u5DE6\u4FA7\u6447\u6746\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65":"\u6309\u4F4F W\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65"))}}}var{sin:xi,cos:$r,PI:Qr,hypot:_r,abs:$t}=Math,At=(r,e,t)=>Math.min(t,Math.max(e,r)),es=["\u521D\u9192\u5EAD","\u98CE\u8F66\u539F","\u9E23\u949F\u53F0","\u53CC\u751F\u5C7F","\u5F52\u706F\u5CAC"],Qt=es.map((r,e)=>({name:r,x:e*20,z:e%2?-28:0})),jn=(r,e)=>r===3&&$t(e)<2.46,ml=[[4,0],[5,0],[2.6,0],[7,0],[5,0]],Xn=[0,20,40,55,80].map((r,e)=>({x:r,z:-14,y:[6,6,10,10,5][e],i:e,sign:e%2?-1:1,name:["\u8537\u8587\u5D16","\u98CE\u6816\u5CAD","\u767D\u6866\u5929\u53F0","\u6708\u6842\u53F0","\u6F6E\u6C50\u82B1\u56ED"][e]})),Qa=[[4.55,15.45,-14,6],[44.55,50.45,-14,10],[56.45,63.55,-28,0]],eo=[[8,32,0,0,0,12],[28,52,-28,0,0,-12],[48,72,0,0,0,14],[59,76,-14,10,5,-5]],qs=[[24,36,-14,6,10],[5,35,0,0,0,18],[25,55,-28,0,0,-18],[45,75,0,0,0,20]];function Dn([r,e,t,n,i,s=0],a,o=!1){let l=xi(Qr*a),c=xi(2*Qr*a),h=o?a:At((a-.16)/.68,0,1);return{x:r+(e-r)*a,y:n+(i-n)*h+(o?.12+l*(3.6+1.6*c):-.85*xi(Qr*h)),z:t+s*l+(o?1.45*c:0)}}var pp=qs.map(r=>Array.from({length:101},(e,t)=>Dn(r,t/100))),gl=Qt.map(({x:r,z:e},t)=>[[-6,-1.9],[Xn[t].x-r,-14-e,Xn[t].y],[7.4,2.3]]),fl=(r,e,t)=>r===2&&$t(e-2.6)<=1.68&&$t(t)<=2?2.18:0;function xh(r,e){let t=null,n=(i,s,a)=>{(!t||s>t.h)&&(t={i,h:s,kind:a})};for(let[i,s]of Qt.entries()){let a=r-s.x,o=e-s.z,l=Xn[i];$t(o)<=5.1&&$t(a)+Math.max(0,$t(o)-1.55)*.76<10.39&&!jn(i,a)&&n(i,fl(i,a,o),"village"),$t(r-l.x)<=1.56&&(e+14)*l.sign>=4.1&&(e+14)*l.sign<=10&&n(i,0,"jetty"),((r-l.x)/5.62)**2+((e+14)/4.52)**2<=1&&n(i,l.y,"ridge")}for(let i=0;i<pp.length;i++){let[s,a]=qs[i];if(r<s-1.3||r>a+1.3)continue;let o=pp[i],l=At(Math.round((r-s)/(a-s)*100),0,100),c=1.39,h;for(let u=Math.max(0,l-12);u<=Math.min(100,l+12);u++){let d=o[u],p=_r(d.x-r,d.z-e);p<c&&(c=p,h=d.y)}h!==void 0&&n(i===0?r<30?1:2:i-1+(l>=50?2:0),h,"bridge")}return t}var yh=r=>r*r*(3-2*r),Mh=(r,e,t)=>{r.yaw+=Math.atan2(xi(e-r.yaw),$r(e-r.yaw))*(1-Math.exp(-t*4))},ts=class{constructor(e={},t=()=>{}){this.emit=t,this.flags=es.map((s,a)=>!!e.flags?.[a]),this.collected=new Set(e.collected||[]),this.i=At(e.i|0,0,4),this.clock=this.env=this.stepTime=0,this.twin=!!e.twin;let n=e.camp,i=n&&xh(n.x,n.z);this.camp=i&&$t(n.y-i.h)<.12?{...n,i:i.i}:null,this.reset()}save(){return{flags:this.flags,collected:[...this.collected],i:this.i,camp:this.camp,twin:this.twin}}reset(){let e=Qt[this.i];this.camp??={x:e.x-6.9,z:e.z,y:0,i:this.i},Object.assign(this,this.camp,{speed:0,vy:0,air:0,dir:[1,0],ground:!0,side:!1,turn:null,fold:0,climbing:null,swing:null,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,drift:0,grace:.09,auto:0})}get u(){return this.x-Qt[this.i].x}get v(){return this.z-Qt[this.i].z}get terrain(){return xh(this.x,this.z)}get location(){return this.rail?"\u6D41\u661F\u94DC\u8F68":this.swing?"\u56DE\u58F0\u8C37":this.climbing?"\u85E4\u8513\u5D16\u58C1":this.terrain?.kind==="ridge"?Xn[this.i].name:this.terrain?.kind==="bridge"?"\u98CE\u94C3\u6808\u9053":es[this.i]}near(e,t,n=0,i=1.52){return _r(e-this.x,t-this.z)<i&&$t(n-this.y)<1.25}get canFold(){return this.flags[0]&&this.ground&&$t(this.v)<2.45&&!fl(this.i,this.u,this.v)&&!jn(this.i,this.u)}get action(){if(!this.ground||this.side||this.turn)return null;for(let n of Xn)for(let i of[!1,!0])if(this.near(n.x,-14+n.sign*(i?3.58:5.31),i?n.y:0,1.84))return{kind:"climb",r:n,top:i};if(this.near(55,-28,0,1.12)&&!this.twin)return{kind:"sun"};for(let n of Qa)for(let i of[0,1])if(this.near(n[i],n[2],n[3],1.66))return{kind:"rope",line:n,end:i};for(let n of eo)for(let i of[0,1])if(this.near(n[i],n[2],n[3+i],1.68))return{kind:"rail",line:n,end:i};let[e,t]=ml[this.i];if(!this.flags[this.i]&&this.near(e+this.i*20,t+Qt[this.i].z,this.i===2?2.18:0))return{kind:"seal"}}get hint(){if(this.turn)return"\u8BA9\u4E24\u5CB8\u7684\u8F6E\u5ED3\u91CD\u53E0";if(this.side)return this.i===3&&this.u<0?"\u5C55\u5F00\u540E\u6293\u7EF3\u524D\u5F80\u4E1C\u5CB8":this.i===2&&this.u<1?"\u5C55\u5F00\u540E\u7ED5\u8FC7\u53E4\u949F":"\u5DE6\u53F3\u79FB\u52A8\u8FC7\u6865\u3000\xB7\u3000\u6298\u53E0\u952E\u5C55\u5F00";if(this.climbing)return"\u63A8\u6447\u6746\u4E0A\u4E0B\u6500\u722C\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B";if(this.rail)return"\u51B2\u523A\u52A0\u901F\u3000\xB7\u3000\u4E92\u52A8\u6389\u5934\u3000\xB7\u3000\u8DF3\u8DC3\u79BB\u8F68";if(this.swing)return"\u5411\u524D\u63A8\u52A0\u5FEB\u6446\u8361\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B\u6216\u968F\u7EF3\u843D\u5730";let e=this.action;return e?.kind==="rail"?"\u6309\u4E92\u52A8\u6ED1\u4E0A\u94DC\u8F68":e?.kind==="rope"?"\u6309\u4E92\u52A8\u6293\u7EF3\u8361\u8FC7\u5CE1\u8C37":e?.kind==="climb"?e.top?"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0B\u6ED1\u56DE\u6751\u5E84":"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0A\u6500\u5230\u5C71\u810A":e?.kind==="sun"?"\u6309\u4E92\u52A8\u6536\u4E0B\u65E5\u5149\uFF0C\u5E26\u5230\u5BF9\u5CB8":e?.kind==="seal"?["\u6309\u4E92\u52A8\u5524\u9192\u62F1\u95E8\uFF0C\u89E3\u9501\u6298\u53E0",this.wind?"\u6309\u4E92\u52A8\u63A5\u901A\u98CE\u8F66":"\u5728\u84DD\u76D8\u7559\u5F71\uFF0C\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600","\u8DF3\u8D77\u4E0B\u7838\uFF0C\u6572\u54CD\u53E4\u949F",this.twin?"\u6309\u4E92\u52A8\u8BA9\u65E5\u6708\u91CD\u9022":"\u5148\u53BB\u5BF9\u5CB8\u5BFB\u627E\u65E5\u5149",this.flags.slice(0,4).every(Boolean)?"\u6309\u4E92\u52A8\u70B9\u4EAE\u706F\u5854":"\u6CBF\u7F57\u76D8\u627E\u56DE\u6C89\u7761\u7684\u5370\u8BB0"][this.i]:this.terrain?.kind==="bridge"?"\u62D6\u52A8\u753B\u9762\u8F6C\u5411\uFF0C\u6CBF\u98CE\u94C3\u6808\u9053\u524D\u884C":this.terrain?.kind==="ridge"?"\u91D1\u73AF\u53EF\u8361\u7EF3\u3000\xB7\u3000\u85E4\u68AF\u901A\u5411\u5C71\u4E0B":this.i===1&&!this.flags[1]?this.wind?"\u5F71\u5B50\u5DF2\u538B\u4F4F\u98CE\u9600\uFF0C\u53BB\u98CE\u8F66\u65C1\u4E92\u52A8":"\u7AD9\u5230\u84DD\u8272\u98CE\u9600\u4E0A\uFF0C\u6309\u7559\u5F71":this.i===2&&!this.flags[2]?"\u501F\u7EA2\u83C7\u5F39\u4E0A\u949F\u53F0\uFF0C\u8DF3\u8D77\u4E0B\u7838":this.i===3&&!this.flags[3]?this.twin?"\u5E26\u7740\u65E5\u5149\u8361\u5230\u6708\u5370\u65C1":"\u5230\u65AD\u5D16\u897F\u5CB8\u62FE\u53D6\u65E5\u5149":!this.flags[0]&&this.i===0&&this.u<1?"\u6CBF\u6728\u8DEF\u8D70\u5411\u62F1\u95E8\u3000\xB7\u3000\u5411\u5DE6\u8F6C\u53EF\u89C1\u85E4\u68AF":this.i===0&&this.flags[0]&&this.u<6?"\u5411\u524D\u6ED1\u8F68\u3000\xB7\u3000\u5411\u5DE6\u722C\u5C71\u3000\xB7\u3000\u6298\u53E0\u53BB\u98CE\u8F66\u539F":this.flags[4]?"\u987A\u7740\u98CE\u58F0\uFF0C\u5BFB\u627E\u85CF\u5728\u5C71\u95F4\u7684\u5149\u7075":"\u770B\u7F57\u76D8\u5BFB\u5370\u3000\xB7\u3000\u9760\u8FD1\u91D1\u73AF\u3001\u85E4\u68AF\u6216\u94DC\u8F68\u4E92\u52A8"}get wind(){return this.echo&&_r(this.echo.x-17,this.echo.z+28)<1.42}get objective(){let e=this.flags.findIndex(n=>!n);if(e<0){let n=Array.from({length:15},(a,o)=>o).find(a=>!this.collected.has(a));if(n===void 0)return null;e=Math.floor(n/3);let[i,s]=gl[e][n%3];return{x:i+e*20,z:s+Qt[e].z,name:"\u5149\u7075"}}let t=e===1&&!this.wind?-3:e===3&&!this.twin?-5:ml[e][0];return{x:e*20+t,z:Qt[e].z,name:es[e]}}seal(){let e=this.i;return this.flags[e]||e===1&&!this.wind||e===3&&!this.twin||e===4&&!this.flags.slice(0,4).every(Boolean)?!1:(this.flags[e]=!0,this.impact=.4,this.emit(e===4?"final":"seal",e),!0)}press(e){if(this.turn)return!1;if(this.side)return e==="shift"&&$t(this.u)<=9.05&&!jn(this.i,this.u)&&!fl(this.i,this.u,0)?(this.turn={t:0},this.auto=0,this.emit("shift",!1),!0):!1;if(this.rail||this.swing||this.climbing)return e==="e"&&this.rail?(this.rail.d*=-1,!0):e==="dash"&&this.rail?(this.rail.boost=1.2,this.emit("boost"),!0):e!=="jump"?!1:(this.drift=this.climbing?0:this.rail?.5:.62,this.rail=this.climbing=this.swing=null,this.vy=8.25,this.air=1,this.emit("jump"),!0);if(e==="shift"&&this.canFold)return this.turn={t:0},this.emit("shift",!0),!0;if(e==="jump"&&(this.ground||this.air<2))return this.air=this.ground?1:this.air+1,this.ground=!1,this.slam=!1,this.vy=8.42,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="echo"&&this.ground)return this.echo={x:this.x,y:this.y,z:this.z},this.emit("tone",1),!0;if(e==="freeze"&&!this.freezeCD)return this.freeze=3.8,this.freezeCD=6,this.emit("tone",2),!0;if(e!=="e")return!1;let t=this.action;return t?t.kind==="sun"?(this.twin=!0,this.emit("sun"),!0):t.kind==="seal"?this.i!==2&&this.seal():(this.remember(),this.ground=!1,this.air=0,this.dash=this.vy=this.drift=0,t.kind==="climb"?(this.climbing={...t,t:t.top?1:0},this.dir=[0,-t.r.sign]):t.kind==="rope"?(this.swing={...t,t:0},this.dir=[t.end?-1:1,0]):this.rail={...t,t:t.end,d:t.end?-1:1,boost:0},this.emit(this.rail?"grind":this.swing?"swing":"clasp"),!0):!1}remember(){this.camp={x:this.x,y:this.y,z:this.z,i:this.i},this.emit("camp")}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}step(e,t,n){this.clock+=e;for(let f of["freeze","freezeCD","dash","cool","impact","hit"])this[f]=Math.max(0,this[f]-e);if(this.freeze||(this.env+=e),this.turn){let f=At(this.turn.t+=e*1.42,0,1);this.fold=this.side?1-yh(f):yh(f),f===1&&(this.side=!this.side,this.turn=null,this.yaw=this.pitch=0,this.z=Qt[this.i].z,this.emit("settled",this.side));return}if(this.side){let f=$t(t)>.08?t:-n,g=this.u+e*5.5*f;if(this.i===3&&$t(g)<2.54||this.i===2&&fl(2,g,0))return;if($t(g)>10){let m=this.i+Math.sign(g);if(m<0||m>4||!this.flags[Math.min(this.i,m)])return;this.i=m,this.z=Qt[m].z,this.auto=Math.sign(g),this.emit("arrive",m)}this.x+=e*5.5*f,this.speed=$t(f),this.dir=[Math.sign(f)||1,0],this.auto&&$t(this.u)<=8.97&&(this.remember(),this.press("shift"));return}if(this.climbing){let f=this.climbing,{r:g}=f,m=$t(n)>.1?-n:t;f.t=At(f.t+m*e*3.9/g.y,0,1),m&&(this.stepTime-=e)<=0&&(this.emit("clasp"),this.stepTime=.32),this.x=g.x,this.y=f.t*g.y,this.z=-14+g.sign*(5.12-1.65*yh(At((f.t-.84)/.16,0,1))),Mh(this,-g.sign*Qr/2,e),(m>0&&f.t===1||m<0&&f.t===0)&&(this.climbing=null,this.ground=!0,this.remember(),this.emit("land"));return}if(this.rail||this.swing){let f=!1;if(this.rail){let g=this.rail,[m,_]=g.line;(this.stepTime-=e)<=0&&(this.emit("grind"),this.stepTime=g.boost?.18:.31),g.boost=Math.max(0,g.boost-e),g.t=At(g.t+g.d*e*(g.boost?18:10)/(_-m+$t(g.line[5])*.62),0,1);let v=Dn(g.line,g.t,!0),y=Dn(g.line,g.t+g.d*.001,!0);Object.assign(this,v);let S=Math.atan2(y.z-v.z,y.x-v.x);this.dir=[$r(S),xi(S)],Mh(this,S,e),f=g.d>0?g.t===1:g.t===0}else{let g=this.swing,[m,_,v,y]=g.line;g.t=At(g.t+e*(.53-.13*n+.07*$t(t)),0,1);let S=.87*$r(Qr*g.t)*(g.end?1:-1),C=(_-m)/2/xi(.87);this.x=(m+_)/2+xi(S)*C,this.y=y+C*($r(.87)-$r(S))+.79*xi(Qr*g.t),this.z=v,Mh(this,g.end?Qr:0,e),f=g.t===1}f&&(this.rail=this.swing=null,this.ground=!0,this.y=this.terrain.h,this.i=this.terrain.i,this.remember(),this.emit("land"),this.emit("arrive",this.i));return}let i=Math.max(1,_r(t,n)),s=this.yaw,a=(-n*$r(s)-t*xi(s))/i,o=(t*$r(s)-n*xi(s))/i,l=_r(a,o);l>.025&&!this.dash&&!this.drift&&(this.dir=[a/l,o/l]);let c=5.6;(this.dash||this.drift)&&([a,o]=this.dir,c=this.dash?15:8.6,this.drift=Math.max(0,this.drift-e)),this.speed=l;let h=(f,g)=>{let m=xh(f,g);if(!(m&&m.h>this.y+.36)){for(let[_,v,y]of dg)if(this.y<3&&_r(f-_,g-v)<y)return;this.x=f,this.z=g}};h(this.x+a*c*e,this.z),h(this.x,this.z+o*c*e);let u=this.terrain,d=this.y,p=this.ground;if(this.vy-=22*e,this.y+=this.vy*e,this.ground=!1,u&&this.vy<=0&&d>=u.h-.38&&(this.y<=u.h||p&&this.y<u.h+.38)&&(this.ground=!0,this.y=u.h,this.vy=0,this.air=0,this.drift=0,this.i!==u.i&&(this.i=u.i,this.emit("arrive",this.i)),p||(this.emit(this.slam?"crash":"land"),this.slam&&this.near(42.6,0,2.18,1.96)&&this.seal(),this.slam=!1),l&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.29),_r(this.x-38.85,this.z)<.72&&(this.vy=13,this.ground=!1,this.air=1,this.emit("boost")),this.ground&&u.kind!=="bridge"&&_r(this.camp.x-this.x,this.camp.z-this.z)>4.2&&this.remember()),this.y<-5||this.y<this.camp.y-6&&!u){this.reset(),this.hit=.42,this.emit("tip","\u98CE\u628A\u4F60\u9001\u56DE\u4E86\u843D\u811A\u5904");return}gl.forEach((f,g)=>f.forEach(([m,_,v=0],y)=>{let S=g*3+y;!this.collected.has(S)&&this.near(m+g*20,_+Qt[g].z,v,1.17)&&(this.collected.add(S),this.emit("light"))}))}},dg=[[1.64,4.29,1.43],[5.2,-4.15,1.32],[22.86,-32.05,1.25],[26,-23.83,1.2],[16.25,-32.36,1.25],[44.35,-4.32,1.33],[65.3,-32.23,1.25],[83,4.25,1.27],[85.8,-4.1,1.29]];var is=["\u98CE\u8C37\u7FA4\u5C9B","\u5723\u8BDE\u96EA\u9547","\u6708\u6D77\u661F\u5BAB"],no=[null,["\u96EA\u677E\u90AE\u5C40","\u53CC\u94C3\u5E7F\u573A","\u51B0\u5C01\u6E56","\u6781\u5149\u5C71\u5DC5","\u5E73\u5B89\u591C\u4E4B\u6811"],["\u6708\u76F8\u5EAD","\u6D41\u661F\u6E7E","\u53CC\u661F\u955C","\u661F\u76D8\u5854","\u9CB8\u6B4C\u795E\u6BBF"]],{sin:vr,cos:to,PI:_l,hypot:Sh,abs:fp}=Math,Yi=(r,e)=>({x:e*34,y:(r===1?[0,-4,-7,-5,-9]:[0,4,7,11,16])[e],z:[0,-8,5,-6,0][e]}),ai=(r,e,t)=>{let n=Yi(r,e),i=Yi(r,e+1),s=vr(t*_l);return{x:n.x+6.5+21*t,z:n.z+(i.z-n.z)*t+(e%2?-1:1)*(yi(r,e)?1:4)*s,y:n.y+(i.y-n.y)*t+s*(r===1?2.3+1.8*vr(2*t*_l):yi(r,e)?2.5:5)}},yi=(r,e)=>r===2&&(e===1||e===3),vl=r=>[.2,.4,.6,.8].map((e,t)=>({...ai(2,r,e),phase:t%2})),pg=[[[-2,-3,0,"e","\u7EA2\u793C\u76D2"],[0,3,0,"e","\u7EFF\u793C\u76D2"],[3,-1,0,"e","\u91D1\u793C\u76D2"]],[[-2,-2,0,"echo","\u94F6\u94C3"],[2,2,0,"e","\u91D1\u94C3"]],[[-2,2,0,"slam","\u51B0\u6676"],[0,-3,0,"slam","\u51B0\u6676"],[3,1,0,"slam","\u51B0\u6676"]],[[0,0,0,"freeze","\u98DE\u661F"]],[[-2,3,0,"e","\u5F69\u706F"],[-1,-3,0,"e","\u82B1\u73AF"],[1,0,0,"e","\u6811\u9876\u661F"]]],fg=[[[-2,-2,1.05,"e","\u65B0\u6708",0],[1,2,1.75,"e","\u6EE1\u6708",1],[4,-1,2.45,"e","\u6B8B\u6708",0]],[[0,0,0,"freeze","\u6D41\u661F"]],[[-2,3,0,"echo","\u84DD\u661F",0],[2,-3,0,"e","\u91D1\u661F",1]],[[-2,-2,1.2,"slam","\u5185\u73AF",1],[0,2,2.1,"slam","\u4E2D\u73AF",0],[3,-1,2.9,"slam","\u5916\u73AF",1]],[[-2,2,1.7,"e","\u9CB8\u6B4C",1],[1,-2,3,"e","\u6F6E\u58F0",0],[4,0,4.2,"e","\u661F\u95E8",1]]];function ns(r,e,t=0){let n=Yi(r,e);return(r===1?pg:fg)[e].map(([i,s,a,o,l,c],h)=>(o==="freeze"&&(i=3.5*to(t*1.17),s=3.5*vr(t*1.17)),{x:i+n.x,y:a+n.y,z:s+n.z,act:o,name:l,phase:c,j:h}))}function xl(r,e){let t=Yi(r,e);return[[-4,3.8],[3,-4.6],[-3,-4]].map(([n,i],s)=>{if(s===2&&e<4){let a=ai(r,e,yi(r,e)?.6:.55);return yi(r,e)||(a.z+=e%2?-1.6:1.6),a}return{x:t.x+n,z:t.z+i,y:t.y}})}var mg={e:"\u4E92\u52A8",echo:"\u7559\u5F71",slam:"\u8DF3\u8D77\u4E0B\u7838",freeze:"\u5B9A\u65F6\u540E\u4E92\u52A8"},bh=(r,e)=>Sh(r.x-e.x,r.z-e.z),io=class{constructor(e,t={},n=()=>{}){this.level=e,this.emit=n,this.flags=no[e].map((i,s)=>!!t.flags?.[s]),this.collected=new Set(t.collected||[]),this.i=At(t.i|0,0,4),this.phase=t.phase===1?1:0,this.parts=no[e].map((i,s)=>this.flags[s]?ns(e,s).length:At(t.parts?.[s]|0,0,ns(e,s).length-1)),this.clock=this.env=this.stepTime=this.fold=0,this.side=!1,this.reset()}save(){return{flags:this.flags,parts:this.parts,collected:[...this.collected],i:this.i,phase:this.phase}}reset(){let e=this.base;Object.assign(this,{...e,x:e.x-5.25,speed:0,vy:0,air:0,dir:[1,0],ground:!0,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,magnet:0}),this.parts[this.i]===1&&this.items[0].act==="echo"&&(this.echo=this.items[0])}get base(){return Yi(this.level,this.i)}get items(){return ns(this.level,this.i,this.env)}get task(){return this.items[this.parts[this.i]]}get location(){return no[this.level][this.i]}get canFold(){return!this.magnet}get terrain(){if(this.rail)return{h:this.y};let e=null,t=(n,i,s)=>{bh(this,n)<=i&&(!e||n.y>e.h)&&(e={h:n.y,i:s})};for(let n=Math.max(0,this.i-1);n<=Math.min(4,this.i+1);n++){let i=Yi(this.level,n);if(t(i,8.1,n),this.level===2){for(let s of ns(2,n,this.env))s.y>i.y&&this.y>=s.y-.23&&t(s,1.54,n);if(yi(2,n)&&this.flags[n])for(let s of vl(n))this.phase===s.phase&&this.y>=s.y-.23&&t(s,1.94,this.i)}}return e}near(e,t=1.58){return!!e&&bh(this,e)<t&&fp(this.y-e.y)<1}get action(){if(!this.ground||this.rail)return null;if(this.near(this.task))return{kind:"task"};for(let e of[1,-1]){let t=this.i-(e<0?1:0);if(!(t<0||t>3||!this.flags[t]||yi(this.level,t))&&this.near(ai(this.level,t,e>0?0:1),1.82))return{kind:"ride",d:e,i:t}}return null}get objective(){if(this.rail)return null;if(this.task)return this.task;let e=this.i;if(yi(this.level,e)){let n=vl(e).find(i=>i.x>this.x+1.4);return n?{...n,name:n.phase?"\u91D1\u8272\u661F\u9636":"\u84DD\u8272\u661F\u9636"}:{...ai(2,e,1),name:"\u5BF9\u5CB8"}}if(e<4)return{...ai(this.level,e,0),name:this.level===1?"\u96EA\u6A47":"\u661F\u8F68"};let t=xl(this.level,e).find((n,i)=>!this.collected.has(e*3+i));return t?{...t,name:"\u5149\u7075"}:null}get hint(){let e=this.task,t=this.action;if(this.rail)return"\u5DE6\u53F3\u79FB\u52A8\u6536\u96C6\u5149\u7075\u3000\xB7\u3000\u51B2\u523A\u52A0\u901F";if(t?.kind==="ride"&&(!e||t.d>0))return"\u6309\u4E92\u52A8"+(this.level===1?"\u4E58\u96EA\u6A47":"\u4E58\u661F\u8F68")+(t.d>0?"\u51FA\u53D1":"\u8FD4\u56DE");if(this.level===2){for(let s of[1,3])if(s===this.i&&this.flags[s]&&this.x>34*s+5&&this.x<34*(s+1)-5)return this.objective.name==="\u5BF9\u5CB8"?"\u8DF3\u5411\u5BF9\u5CB8\u7684\u661F\u95E8":"\u8DF3\u5411"+this.objective.name+"\uFF0C\u843D\u5730\u524D\u5207\u6210\u540C\u8272"}if(!e)return this.i===4?"\u70B9\u5730\u540D\u5207\u6362\u5173\u5361\uFF0C\u6216\u7EE7\u7EED\u627E\u5149\u7075":yi(this.level,this.i)?"\u53BB\u524D\u65B9\u84DD\u8272\u661F\u9636\uFF0C\u8DF3\u8DC3\u5207\u6362\u6708\u76F8":"\u8D70\u5230\u524D\u65B9\u91D1\u73AF\uFF0C\u6309\u4E92\u52A8\u51FA\u53D1";if(e.act==="freeze")return this.freeze?"\u9760\u8FD1"+e.name+"\uFF0C\u6309\u4E92\u52A8\u6355\u83B7":"\u9760\u8FD1\u65CB\u8F6C\u7684"+e.name+"\uFF0C\u6309\u5B9A\u65F6\u8BA9\u5B83\u505C\u4F4F";let n=e.phase===void 0||e.phase===this.phase?"":"\u5207\u6362\u5230"+(e.phase?"\u91D1\u6708":"\u84DD\u6708")+" \xB7 ",i=this.items.length>1?" "+(this.parts[this.i]+1)+"/"+this.items.length:"";return n+e.name+i+" \xB7 "+(e.act==="echo"?"\u7AD9\u5728\u5149\u5708\u91CC\u7559\u5F71":e.act==="slam"?"\u5728\u5149\u5708\u4E0A\u65B9\u8DF3\u8D77\u4E0B\u7838":e.y>this.y+.45?"\u8DF3\u4E0A\u77F3\u53F0\u4E92\u52A8":"\u9760\u8FD1\u5149\u67F1\u6309\u4E92\u52A8")}solve(e){let t=this.task;return!this.near(t)||!this.ground?!1:t.phase!==void 0&&this.phase!==t.phase?(this.emit("tip","\u5207\u6362\u5230"+(t.phase?"\u91D1\u6708":"\u84DD\u6708")),!1):t.act==="freeze"&&!this.freeze?(this.emit("tip","\u5148\u6309\u5B9A\u65F6"),!1):e!==(t.act==="freeze"?"e":t.act)?(this.emit("tip",mg[t.act]),!1):(t.act==="echo"&&(this.echo={...t}),this.parts[this.i]++,this.impact=.34,this.task?(this.emit("tone",t.j),this.emit("tip",t.act==="echo"?"\u5F71\u5B50\u7559\u4E0B\u4E86\uFF0C\u53BB\u53E6\u4E00\u8FB9\u4E92\u52A8":t.name+"\u5DF2\u70B9\u4EAE"),this.emit("camp")):(this.flags[this.i]=!0,this.echo=null,this.emit(this.i===4?"final":"seal",this.i)),!0)}press(e){if(this.rail)return e==="dash"?(this.rail.boost=1,this.emit("boost"),!0):!1;if(e==="shift"){if(this.level===2)this.phase=1-this.phase,this.emit("tip",this.phase?"\u91D1\u6708":"\u84DD\u6708");else if(!this.magnet)this.magnet=3,this.emit("tip","\u94C3\u58F0\u5438\u5F15\u9644\u8FD1\u7684\u5149\u7075");else return!1;return this.emit("shift",!1),!0}if(e==="jump"&&(this.ground||this.air<2))return this.air=this.ground?1:this.air+1,this.ground=!1,this.vy=8.4,this.slam=!1,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="freeze"&&!this.freezeCD)return this.freeze=4,this.freezeCD=5.5,this.emit("tone",2),!0;if(e==="echo"||e==="e"){let t=this.action;if(e==="e"&&t?.kind==="ride")return this.rail={...t,t:t.d>0?0:1,lane:0,boost:0},this.ground=!1,this.dash=0,this.emit("grind"),!0;if(t?.kind==="task")return this.solve(e);this.emit("tip",this.hint)}return!1}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}step(e,t,n){this.clock+=e;for(let i of["freeze","freezeCD","dash","cool","impact","hit","magnet"])this[i]=Math.max(0,this[i]-e);if(this.freeze||(this.env+=e),this.rail){let i=this.rail;i.t=At(i.t+e*i.d*(i.boost?.49:.255),0,1),i.boost=Math.max(0,i.boost-e),i.lane=At(i.lane+t*e*i.d*3.8,-2,2);let s=ai(this.level,i.i,i.t),a=ai(this.level,i.i,i.t+.005*i.d);Object.assign(this,s),this.z+=i.lane*vr(_l*i.t);let o=Math.atan2(a.z-s.z,a.x-s.x);this.dir=[to(o),vr(o)],this.yaw+=Math.atan2(vr(o-this.yaw),to(o-this.yaw))*(1-Math.exp(-e*6)),(i.t===0||i.t===1)&&(this.i=i.i+i.t,this.rail=null,this.ground=!0,this.yaw=i.d===1?0:_l,this.vy=0,this.speed=0,this.emit("land"),this.emit("arrive",this.i))}else{let i=Math.max(1,Sh(t,n)),s=this.yaw,a=(-n*to(s)-t*vr(s))/i,o=(t*to(s)-n*vr(s))/i;this.speed=Sh(a,o),this.speed>.025&&!this.dash&&(this.dir=[a/this.speed,o/this.speed]),this.dash&&([a,o]=this.dir),this.x+=a*e*(this.dash?15:5.6),this.z+=o*e*(this.dash?15:5.6);let l=this.terrain,c=this.ground;if(this.vy-=e*(this.level===2?10:22),this.y+=this.vy*e,this.ground=!1,l&&this.vy<=0&&this.y<=l.h&&this.y>l.h-.48&&(this.ground=!0,this.air=0,this.y=l.h,this.vy=0,l.i!==this.i&&(this.i=l.i,this.emit("arrive",l.i)),c||(this.emit(this.slam?"crash":"land"),this.slam&&this.solve("slam"),this.slam=!1),this.speed&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.3)),this.y<this.base.y-5){this.reset(),this.hit=.36,this.emit("tip","\u56DE\u5230\u4E86"+this.location);return}}for(let i of new Set([this.i,this.i-1]))i>=0&&xl(this.level,i).forEach((s,a)=>{let o=i*3+a;!this.collected.has(o)&&bh(this,s)<(this.magnet?4.5:1.25)&&fp(s.y-this.y)<2&&(this.collected.add(o),this.emit("light"))})}};var yl="sc.foldfall.wildwood.2";function mp(r){let e=l=>l?yl+".chapter"+(l+1):yl,t=l=>{try{return JSON.parse(r.getItem(l))||{}}catch{return{}}},n=[0,1,2].map(l=>t(e(l))),i=t(yl+".journey"),s=i.active||0,a=Math.max(i.unlocked||0,n[1].flags?.[4]?2:n[0].flags?.[4]?1:0);s>a&&(s=0);function o(l,c){try{return r.setItem(l,JSON.stringify(c)),!0}catch{return!1}}return{get active(){return s},get unlocked(){return a},get next(){return s<2&&n[s].flags?.[4]?s+1:s},load(l=s){return n[l]},save(l,c){return s=l,n[l]=c,c.flags[4]&&(a=Math.max(a,Math.min(2,l+1))),o(e(l),c)&&o(yl+".journey",{active:s,unlocked:a})}}}function gg(r,e){let t=Math.round(r),n=Math.round(e);return t>0&&n>0?{width:Math.max(t,n),height:Math.min(t,n),turned:n>t}:null}function gp(r,e){let t,n,i=window.visualViewport;function s(){let o=window.innerWidth||document.documentElement.clientWidth,l=window.innerHeight||document.documentElement.clientHeight,c=i&&i.width>0&&i.height>0&&Math.abs(i.width-o)<2&&Math.abs(i.scale-1)<.01,h=gg(o,c?Math.min(l,i.height):l);if(!h||t&&h.width===t.width&&h.height===t.height&&h.turned===t.turned)return;let u=!t||h.width!==t.width||h.height!==t.height;t=h,r.style.setProperty("--stage-width",h.width+"px"),r.style.setProperty("--stage-height",h.height+"px"),r.classList.toggle("turned",h.turned),e(u)}function a(){s(),clearTimeout(n),n=setTimeout(s,350)}for(let o of["resize","orientationchange","pageshow","focus"])window.addEventListener(o,a);return i?.addEventListener("resize",a),document.addEventListener("visibilitychange",()=>{document.hidden||a()}),window.ResizeObserver&&new ResizeObserver(a).observe(document.documentElement),s(),{turned:()=>!!t?.turned,point:o=>t?.turned?[o.clientY,t.height-o.clientX]:[o.clientX,o.clientY]}}var lf=0,_u=1,cf=2;var Jo=1,hf=2,Ni=3,Fr=0,Gn=1,qt=2,Br=0,$o=1,zr=2,vu=3,xu=4,uf=5,Pa=100,df=101,pf=102,ff=103,mf=104,gf=200,_f=201,vf=202,xf=203,yf=204,Mf=205,bf=206,Sf=207,Tf=208,wf=209,Ef=210,Af=211,Rf=212,Cf=213,If=214,Pc=0,Dc=1,Nc=2,Qo=3,Uc=4,Oc=5,Fc=6,Bc=7,Lf=0,Pf=1,Df=2,hr=0,Nf=1,Uf=2,Of=3,Ff=4,Bf=5,zf=6,kf=7,iu="attached",Gf="detached",yu=300,Da=301,Ss=302,zc=303,kc=304,el=306,Ei=1e3,wr=1001,Er=1002,Bn=1003,Gc=1004;var Ts=1005;var An=1006,Na=1007;var Ui=1008;var Kn=1009,Mu=1010,bu=1011,Ua=1012,Vc=1013,ws=1014,Jn=1015,Oa=1016,Hc=1017,Wc=1018,Fa=1020,Su=35902,Tu=35899,Vf=1021,Hf=1022,$n=1023,tl=1026,nl=1027,jc=1028,Xc=1029,Wf=1030,wu=1031;var Eu=1033,qc=33776,Yc=33777,Zc=33778,Kc=33779,Au=35840,Ru=35841,Cu=35842,Iu=35843,Lu=36196,Pu=37492,Du=37496,Nu=37808,Uu=37809,Ou=37810,Fu=37811,Bu=37812,zu=37813,ku=37814,Gu=37815,Vu=37816,Hu=37817,Wu=37818,ju=37819,Xu=37820,qu=37821,Yu=36492,Zu=36494,Ku=36495,Ju=36283,$u=36284,Qu=36285,ed=36286;var cs=2300,hs=2301,ec=2302,ru=2400,su=2401,au=2402;var td=0,il=1,Ba=2;var jf=3201;var Xf=0,qf=1,Es="",Ht="srgb",ln="srgb-linear",yo="linear",Tt="srgb";var ls=7680;var Yf=512,Zf=513,Kf=514,nd=515,Jf=516,$f=517,Qf=518,em=519,tc=35044;var id="300 es",rr=2e3,Mo=2001;var sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,ua=Math.PI/180,us=180/Math.PI;function Yn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(hn[255&r]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]+"-"+hn[255&e]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[63&t|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[255&n]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ut(r,e,t){return Math.max(e,Math.min(t,r))}function ou(r,e){return(r%e+e)%e}function _o(r,e,t){return(1-t)*r+t*e}function hi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function St(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var rd={DEG2RAD:ua,RAD2DEG:us,generateUUID:Yn,clamp:ut,euclideanModulo:ou,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:_o,damp:function(r,e,t,n){return _o(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(ou(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(_p=r);let e=_p+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*ua},radToDeg:function(r){return r*us},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:St,denormalize:hi},_e=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,_=l*d+c*p+h*f+u*g,v=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){let C=Math.sqrt(y),L=Math.atan2(C,_*v);m=Math.sin(m*L)/C,o=Math.sin(o*L)/C}let S=o*v;if(l=l*m+d*S,c=c*m+p*S,h=h*m+f*S,u=u*m+g*S,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new R,vp=new dn,ot=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=i[0],m=i[3],_=i[6],v=i[1],y=i[4],S=i[7],C=i[2],L=i[5],D=i[8];return s[0]=a*g+o*v+l*C,s[3]=a*m+o*y+l*L,s[6]=a*_+o*S+l*D,s[1]=c*g+h*v+u*C,s[4]=c*m+h*y+u*L,s[7]=c*_+h*S+u*D,s[2]=d*g+p*v+f*C,s[5]=d*m+p*y+f*L,s[8]=d*_+p*S+f*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wh.makeScale(e,t)),this}rotate(e){return this.premultiply(wh.makeRotation(-e)),this}translate(e,t){return this.premultiply(wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wh=new ot;function sd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function pa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function tm(){let r=pa("canvas");return r.style.display="block",r}var xp={};function fa(r){r in xp||(xp[r]=!0,console.warn(r))}function nm(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var yp=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){let r={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Tt&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(i.r=da(i.r),i.g=da(i.g),i.b=da(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?yo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ln]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:yp,fromXYZ:Mp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:yp,fromXYZ:Mp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),r}var mt=_g();function ir(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function da(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Ys,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=pa("canvas")),Ys.width=e.width,Ys.height=e.height;let i=Ys.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ir(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ir(t[n]/255)):t[n]=ir(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vg=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Eh(i[a].image)):s.push(Eh(i[a]))}else s=Eh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Eh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xg=0,Ah=new R,en=class r extends sr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Yn(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case Er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case Er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null,en.DEFAULT_MAPPING=yu,en.DEFAULT_ANISOTROPY=1;var yt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(p+1)/2,C=(_+1)/2,L=(h+d)/4,D=(u+g)/4,G=(f+m)/4;return y>S&&y>C?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=L/n,s=D/n):S>C?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=L/i,s=G/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=D/s,i=G/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new en(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ml.copy(n.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),bl.subVectors(this.max,ro),Zs.subVectors(e.a,ro),Ks.subVectors(e.b,ro),Js.subVectors(e.c,ro),xr.subVectors(Ks,Zs),yr.subVectors(Js,Ks),rs.subVectors(Zs,Js);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-rs.z,rs.y,xr.z,0,-xr.x,yr.z,0,-yr.x,rs.z,0,-rs.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-rs.y,rs.x,0];return!!Rh(t,Zs,Ks,Js,bl)&&(t=[1,0,0,0,1,0,0,0,1],!!Rh(t,Zs,Ks,Js,bl)&&(Sl.crossVectors(xr,yr),t=[Sl.x,Sl.y,Sl.z],Rh(t,Zs,Ks,Js,bl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(oi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new R,new R,new R,new R,new R,new R,new R,new R],oi=new R,Ml=new xn,Zs=new R,Ks=new R,Js=new R,xr=new R,yr=new R,rs=new R,ro=new R,bl=new R,Sl=new R,ss=new R;function Rh(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ss.fromArray(r,s);let o=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yg=new xn,so=new R,Ch=new R,yn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(so,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(Ch)),this.expandByPoint(so.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ki=new R,Ih=new R,Tl=new R,Mr=new R,Lh=new R,wl=new R,Ph=new R,ds=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ih.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Ih);let s=.5*e.distanceTo(t),a=-this.direction.dot(Tl),o=Mr.dot(this.direction),l=-Mr.dot(Tl),c=Mr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ih).addScaledVector(Tl,d),p}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),i=Ki.dot(Ki)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,i,s){Lh.subVectors(t,e),wl.subVectors(n,e),Ph.crossVectors(Lh,wl);let a,o=this.direction.dot(Ph);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Mr.subVectors(this.origin,e);let l=a*this.direction.dot(wl.crossVectors(Mr,wl));if(l<0)return null;let c=a*this.direction.dot(Lh.cross(Mr));if(c<0||l+c>o)return null;let h=-a*Mr.dot(Ph);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=f,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,bg)}lookAt(e,t,n){let i=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),br.crossVectors(n,Nn),br.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),br.crossVectors(n,Nn)),br.normalize(),El.crossVectors(Nn,br),i[0]=br.x,i[4]=El.x,i[8]=Nn.x,i[1]=br.y,i[5]=El.y,i[9]=Nn.y,i[2]=br.z,i[6]=El.z,i[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],_=n[14],v=n[3],y=n[7],S=n[11],C=n[15],L=i[0],D=i[4],G=i[8],z=i[12],j=i[1],q=i[5],H=i[9],he=i[13],K=i[2],re=i[6],ce=i[10],Q=i[14],ue=i[3],Ce=i[7],Ge=i[11],De=i[15];return s[0]=a*L+o*j+l*K+c*ue,s[4]=a*D+o*q+l*re+c*Ce,s[8]=a*G+o*H+l*ce+c*Ge,s[12]=a*z+o*he+l*Q+c*De,s[1]=h*L+u*j+d*K+p*ue,s[5]=h*D+u*q+d*re+p*Ce,s[9]=h*G+u*H+d*ce+p*Ge,s[13]=h*z+u*he+d*Q+p*De,s[2]=f*L+g*j+m*K+_*ue,s[6]=f*D+g*q+m*re+_*Ce,s[10]=f*G+g*H+m*ce+_*Ge,s[14]=f*z+g*he+m*Q+_*De,s[3]=v*L+y*j+S*K+C*ue,s[7]=v*D+y*q+S*re+C*Ce,s[11]=v*G+y*H+S*ce+C*Ge,s[15]=v*z+y*he+S*Q+C*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],_=e[15],v=u*m*c-g*d*c+g*l*p-o*m*p-u*l*_+o*d*_,y=f*d*c-h*m*c-f*l*p+a*m*p+h*l*_-a*d*_,S=h*g*c-f*u*c+f*o*p-a*g*p-h*o*_+a*u*_,C=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,L=t*v+n*y+i*S+s*C;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=v*D,e[1]=(g*d*s-u*m*s-g*i*p+n*m*p+u*i*_-n*d*_)*D,e[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*_+n*l*_)*D,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*D,e[4]=y*D,e[5]=(h*m*s-f*d*s+f*i*p-t*m*p-h*i*_+t*d*_)*D,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*_-t*l*_)*D,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*D,e[8]=S*D,e[9]=(f*u*s-h*g*s-f*n*p+t*g*p+h*n*_-t*u*_)*D,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*_+t*o*_)*D,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*D,e[12]=C*D,e[13]=(h*g*i-f*u*i+f*n*d-t*g*d-h*n*m+t*u*m)*D,e[14]=(f*o*i-a*g*i-f*n*l+t*g*l+a*n*m-t*o*m)*D,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,_=o*u,v=l*c,y=l*h,S=l*u,C=n.x,L=n.y,D=n.z;return i[0]=(1-(g+_))*C,i[1]=(p+S)*C,i[2]=(f-y)*C,i[3]=0,i[4]=(p-S)*L,i[5]=(1-(d+_))*L,i[6]=(m+v)*L,i[7]=0,i[8]=(f+y)*D,i[9]=(m-v)*D,i[10]=(1-(d+g))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),o=$s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],li.copy(this);let l=1/s,c=1/a,h=1/o;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=c,li.elements[5]*=c,li.elements[6]*=c,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),f,g;if(l)f=s/(a-s),g=a*s/(a-s);else if(o===rr)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==Mo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),g=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),f,g;if(l)f=1/(a-s),g=a/(a-s);else if(o===rr)f=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==Mo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-s),g=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new R,li=new je,Mg=new R(0,0,0),bg=new R(1,1,1),br=new R,El=new R,Nn=new R,bp=new je,Sp=new dn,Rn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sg=0,Tp=new R,Qs=new dn,Ji=new je,Al=new R,ao=new R,Tg=new R,wg=new dn,wp=new R(1,0,0),Ep=new R(0,1,0),Ap=new R(0,0,1),Rp={type:"added"},Eg={type:"removed"},ea={type:"childadded",child:null},Dh={type:"childremoved",child:null},Ot=class r extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new Rn,n=new dn,i=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new ot}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Ep,e)}rotateZ(e){return this.rotateOnAxis(Ap,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Ep,e)}translateZ(e){return this.translateOnAxis(Ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Al.copy(e):Al.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ao,Al,this.up):Ji.lookAt(Al,ao,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Ji),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rp),ea.child=e,this.dispatchEvent(ea),ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eg),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rp),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new R(0,1,0),Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new R,$i=new R,Nh=new R,Qi=new R,ta=new R,na=new R,Cp=new R,Uh=new R,Oh=new R,Fh=new R,Bh=new yt,zh=new yt,kh=new yt,Si=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ci.subVectors(i,t),$i.subVectors(n,t),Nh.subVectors(e,t);let a=ci.dot(ci),o=ci.dot($i),l=ci.dot(Nh),c=$i.dot($i),h=$i.dot(Nh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)!==null&&Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Bh.setScalar(0),zh.setScalar(0),kh.setScalar(0),Bh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,n),kh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Bh,s.x),a.addScaledVector(zh,s.y),a.addScaledVector(kh,s.z),a}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),$i.subVectors(e,t),ci.cross($i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),.5*ci.cross($i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;ta.subVectors(i,n),na.subVectors(s,n),Uh.subVectors(e,n);let l=ta.dot(Uh),c=na.dot(Uh);if(l<=0&&c<=0)return t.copy(n);Oh.subVectors(e,i);let h=ta.dot(Oh),u=na.dot(Oh);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ta,a);Fh.subVectors(e,s);let p=ta.dot(Fh),f=na.dot(Fh);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(na,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Cp.subVectors(s,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Cp,o);let _=1/(m+g+d);return a=g*_,o=d*_,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function Gh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=ou(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Gh(a,s,e+1/3),this.g=Gh(a,s,e),this.b=Gh(a,s,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=im[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return mt.workingToColorSpace(un.copy(this),e),65536*Math.round(ut(255*un.r,0,255))+256*Math.round(ut(255*un.g,0,255))+Math.round(ut(255*un.b,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,s=un.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Ht){mt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,i=un.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Rl);let n=_o(Sr.h,Rl.h,t),i=_o(Sr.s,Rl.s,t),s=_o(Sr.l,Rl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ke;ke.NAMES=im;var Ag=0,pn=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},on=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Q_=Rg();function Rg(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Kt=new R,Cl=new _e,Cg=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var To=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ig=0,qn=new je,Vh=new Ot,ia=new R,Un=new xn,oo=new xn,an=new R,_t=class r extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sd(e)?wo:To)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ot().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];oo.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Un.min,oo.min),Un.expandByPoint(an),an.addVectors(Un.max,oo.max),Un.expandByPoint(an)):(Un.expandByPoint(oo.min),Un.expandByPoint(oo.max))}Un.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(an));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(e,c),an.add(ia)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<n.count;G++)o[G]=new R,l[G]=new R;let c=new R,h=new R,u=new R,d=new _e,p=new _e,f=new _e,g=new R,m=new R;function _(G,z,j){c.fromBufferAttribute(n,G),h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,j),d.fromBufferAttribute(s,G),p.fromBufferAttribute(s,z),f.fromBufferAttribute(s,j),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let q=1/(p.x*f.y-f.x*p.y);isFinite(q)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(q),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(q),o[G].add(g),o[z].add(g),o[j].add(g),l[G].add(m),l[z].add(m),l[j].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let G=0,z=v.length;G<z;++G){let j=v[G],q=j.start;for(let H=q,he=q+j.count;H<he;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new R,S=new R,C=new R,L=new R;function D(G){C.fromBufferAttribute(i,G),L.copy(C);let z=o[G];y.copy(z),y.sub(C.multiplyScalar(C.dot(z))).normalize(),S.crossVectors(L,z);let j=S.dot(l[G])<0?-1:1;a.setXYZW(G,y.x,y.y,y.z,j)}for(let G=0,z=v.length;G<z;++G){let j=v[G],q=j.start;for(let H=q,he=q+j.count;H<he;H+=3)D(e.getX(H+0)),D(e.getX(H+1)),D(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let _=0;_<h;_++)d[f++]=c[p++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ip=new je,as=new ds,Il=new yn,Lp=new R,Ll=new R,Pl=new R,Dl=new R,Hh=new R,Nl=new R,Pp=new R,Ul=new R,wt=class extends Ot{constructor(e=new _t,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Nl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Hh.fromBufferAttribute(u,e),a?Nl.addScaledVector(Hh,h):Nl.addScaledVector(Hh.sub(t),h))}t.add(Nl)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),as.copy(e.ray).recast(e.near),Il.containsPoint(as.origin)===!1&&(as.intersectSphere(Il,Lp)===null||as.origin.distanceToSquared(Lp)>(e.far-e.near)**2))return;Ip.copy(s).invert(),as.copy(e.ray).applyMatrix4(Ip),n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,as)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],_=a[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)i=Ol(this,_,e,n,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)i=Ol(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],_=a[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)i=Ol(this,_,e,n,c,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=Ol(this,a,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Ol(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ll),r.getVertexPosition(l,Pl),r.getVertexPosition(c,Dl);let h=(function(u,d,p,f,g,m,_,v){let y;if(y=d.side===1?f.intersectTriangle(_,m,g,!0,v):f.intersectTriangle(g,m,_,d.side===0,v),y===null)return null;Ul.copy(v),Ul.applyMatrix4(u.matrixWorld);let S=p.ray.origin.distanceTo(Ul);return S<p.near||S>p.far?null:{distance:S,point:Ul.clone(),object:u}})(r,e,t,n,Ll,Pl,Dl,Pp);if(h){let u=new R;Si.getBarycoord(Pp,Ll,Pl,Dl,u),i&&(h.uv=Si.getInterpolatedAttribute(i,o,l,c,u,new _e)),s&&(h.uv1=Si.getInterpolatedAttribute(s,o,l,c,u,new _e)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Si.getNormal(Ll,Pl,Dl,d.normal),h.face=d,h.barycoord=u}return h}var ar=class r extends _t{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,_,v,y,S,C,L,D,G,z){let j=S/D,q=C/G,H=S/2,he=C/2,K=L/2,re=D+1,ce=G+1,Q=0,ue=0,Ce=new R;for(let Ge=0;Ge<ce;Ge++){let De=Ge*q-he;for(let Xe=0;Xe<re;Xe++){let U=Xe*j-H;Ce[g]=U*v,Ce[m]=De*y,Ce[_]=K,c.push(Ce.x,Ce.y,Ce.z),Ce[g]=0,Ce[m]=0,Ce[_]=L>0?1:-1,h.push(Ce.x,Ce.y,Ce.z),u.push(Xe/D),u.push(1-Ge/G),Q+=1}}for(let Ge=0;Ge<G;Ge++)for(let De=0;De<D;De++){let Xe=d+De+re*Ge,U=d+De+re*(Ge+1),se=d+(De+1)+re*(Ge+1),ne=d+(De+1)+re*Ge;l.push(Xe,U,ne),l.push(U,se,ne),ue+=6}o.addGroup(p,ue,z),p+=ue,d+=Q}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fn(r){let e={};for(let t=0;t<r.length;t++){let n=As(r[t]);for(let i in n)e[i]=n[i]}return e}function ad(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var rm={clone:As,merge:fn},zn=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ga=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tr=new R,Dp=new _e,Np=new _e,Zt=class extends ga{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*us*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ua*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*us*Math.atan(Math.tan(.5*ua*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Np),t.subVectors(Np,Dp)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ua*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ra=-90,sc=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(ra,1,e,t);i.layers=this.layers,this.add(i);let s=new Zt(ra,1,e,t);s.layers=this.layers,this.add(s);let a=new Zt(ra,1,e,t);a.layers=this.layers,this.add(a);let o=new Zt(ra,1,e,t);o.layers=this.layers,this.add(o);let l=new Zt(ra,1,e,t);l.layers=this.layers,this.add(l);let c=new Zt(ra,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===rr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Mo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Eo=class extends en{constructor(e=[],t=301,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Eo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ar(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new wt(i,s),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=An),new sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Fn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ao=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var va=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new R,Ar=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fs=class extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sa,lo=new R,aa=new R,oa=new R,la=new _e,co=new _e,sm=new je,Fl=new R,ho=new R,Bl=new R,Up=new _e,Wh=new _e,Op=new _e,xa=class extends Ot{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",sa===void 0){sa=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ps(t,5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute("position",new Ar(n,3,0,!1)),sa.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=sa,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),aa.setFromMatrixScale(this.matrixWorld),sm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&aa.multiplyScalar(-oa.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;zl(Fl.set(-.5,-.5,0),oa,a,aa,i,s),zl(ho.set(.5,-.5,0),oa,a,aa,i,s),zl(Bl.set(.5,.5,0),oa,a,aa,i,s),Up.set(0,0),Wh.set(1,0),Op.set(1,1);let o=e.ray.intersectTriangle(Fl,ho,Bl,!1,lo);if(o===null&&(zl(ho.set(-.5,.5,0),oa,a,aa,i,s),Wh.set(0,1),o=e.ray.intersectTriangle(Fl,Bl,ho,!1,lo),o===null))return;let l=e.ray.origin.distanceTo(lo);l<e.near||l>e.far||t.push({distance:l,point:lo.clone(),uv:Si.getInterpolation(lo,Fl,ho,Bl,Up,Wh,Op,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function zl(r,e,t,n,i,s){la.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(co.x=s*la.x-i*la.y,co.y=i*la.x+s*la.y):co.copy(la),r.copy(e),r.x+=co.x,r.y+=co.y,r.applyMatrix4(sm)}var ev=new R,tv=new R;var Fp=new R,Bp=new yt,zp=new yt,Pg=new R,kp=new je,kl=new R,jh=new yn,Gp=new je,Xh=new ds,Ro=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=iu,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kl),this.boundingBox.expandByPoint(kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kl),this.boundingSphere.expandByPoint(kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jh.copy(this.boundingSphere),jh.applyMatrix4(i),e.ray.intersectsSphere(jh)!==!1&&(Gp.copy(i).invert(),Xh.copy(e.ray).applyMatrix4(Gp),this.boundingBox!==null&&Xh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Bp.fromBufferAttribute(i.attributes.skinIndex,e),zp.fromBufferAttribute(i.attributes.skinWeight,e),Fp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=zp.getComponent(s);if(a!==0){let o=Bp.getComponent(s);kp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pg.copy(Fp).applyMatrix4(kp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ya=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Co=class extends en{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vp=new je,Dg=new je,Io=class r{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Dg;Vp.multiplyMatrices(o,t[s]),Vp.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Co(t,e,e,$n,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ya),this.bones.push(a),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Rr=class extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ca=new je,Hp=new je,Gl=[],Wp=new xn,Ng=new je,uo=new wt,po=new yn,Lo=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ca),Wp.copy(e.boundingBox).applyMatrix4(ca),this.boundingBox.union(Wp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ca),po.copy(e.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),e.ray.intersectsSphere(po)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ca),Hp.multiplyMatrices(n,ca),uo.matrixWorld=Hp,uo.raycast(e,Gl);for(let a=0,o=Gl.length;a<o;a++){let l=Gl[a];l.instanceId=s,l.object=this,t.push(l)}Gl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(i*this.count),i,this.count,jc,Jn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qh=new R,Ug=new R,Og=new ot,On=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qh.subVectors(n,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Og.getNormalMatrix(e),i=this.coplanarPoint(qh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new yn,Fg=new _e(.5,.5),Vl=new R,Cr=class{constructor(e=new On,t=new On,n=new On,i=new On,s=new On,a=new On){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],g=s[9],m=s[10],_=s[11],v=s[12],y=s[13],S=s[14],C=s[15];if(i[0].setComponents(c-a,p-h,_-f,C-v).normalize(),i[1].setComponents(c+a,p+h,_+f,C+v).normalize(),i[2].setComponents(c+o,p+u,_+g,C+y).normalize(),i[3].setComponents(c-o,p-u,_-g,C-y).normalize(),n)i[4].setComponents(l,d,m,S).normalize(),i[5].setComponents(c-l,p-d,_-m,C-S).normalize();else if(i[4].setComponents(c-l,p-d,_-m,C-S).normalize(),t===rr)i[5].setComponents(c+l,p+d,_+m,C+S).normalize();else{if(t!==Mo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,d,m,S).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Fg.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Vl.x=i.normal.x>0?e.max.x:e.min.x,Vl.y=i.normal.y>0?e.max.y:e.min.y,Vl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mi=new je,bi=new Cr,oc=class r{constructor(){this.coordinateSystem=rr}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Mi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),bi.setFromProjectionMatrix(Mi,i.coordinateSystem,i.reversedDepth),bi.containsPoint(e))return!0}return!1}clone(){return new r}};var lu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},nv=new je,iv=new ke(1,1,1),rv=new Cr,sv=new oc,av=new xn,ov=new yn,lv=new R,cv=new R,hv=new R,uv=new lu,dv=new wt;var Ma=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new R,cc=new R,jp=new je,fo=new ds,Hl=new yn,Yh=new R,Xp=new R,ms=class extends Ot{constructor(e=new _t,t=new Ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)lc.fromBufferAttribute(t,i-1),cc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=lc.distanceTo(cc);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(i),Hl.radius+=s,e.ray.intersectsSphere(Hl)===!1)return;jp.copy(i).invert(),fo.copy(e.ray).applyMatrix4(jp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=h.getX(f),_=h.getX(f+1),v=Wl(this,e,fo,l,m,_,f);v&&t.push(v)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(d),m=Wl(this,e,fo,l,f,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=Wl(this,e,fo,l,f,f+1,f);m&&t.push(m)}if(this.isLineLoop){let f=Wl(this,e,fo,l,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Wl(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(lc.fromBufferAttribute(o,i),cc.fromBufferAttribute(o,s),t.distanceSqToSegment(lc,cc,Yh,Xp)>n)return;Yh.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Yh);return l<e.near||l>e.far?void 0:{distance:l,point:Xp.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var qp=new R,Yp=new R,Po=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)qp.fromBufferAttribute(t,i),Yp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qp.distanceTo(Yp);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zp=new je,cu=new ds,jl=new yn,Xl=new R,gs=class extends Ot{constructor(e=new _t,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(i),jl.radius+=s,e.ray.intersectsSphere(jl)===!1)return;Zp.copy(i).invert(),cu.copy(e.ray).applyMatrix4(Zp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Xl.fromBufferAttribute(h,p),Kp(Xl,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Xl.fromBufferAttribute(h,u),Kp(Xl,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Kp(r,e,t,n,i,s,a){let o=cu.distanceSqToPoint(r);if(o<t){let l=new R;cu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var No=class extends en{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_s=class extends en{constructor(e,t,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==tl&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uo=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class r extends _t{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=2*n+s,g=i+1,m=new R,_=new R;for(let v=0;v<=f;v++){let y=0,S=0,C=0,L=0;if(v<=n){let z=v/n,j=z*Math.PI/2;S=-h-e*Math.cos(j),C=e*Math.sin(j),L=-e*Math.cos(j),y=z*u}else if(v<=n+s){let z=(v-n)/s;S=z*t-h,C=e,L=0,y=u+z*d}else{let z=(v-n-s)/n,j=z*Math.PI/2;S=h+e*Math.sin(j),C=e*Math.cos(j),L=e*Math.sin(j),y=u+d+z*u}let D=Math.max(0,Math.min(1,y/p)),G=0;v===0?G=.5/i:v===f&&(G=-.5/i);for(let z=0;z<=i;z++){let j=z/i,q=j*Math.PI*2,H=Math.sin(q),he=Math.cos(q);_.x=-C*he,_.y=S,_.z=C*H,o.push(_.x,_.y,_.z),m.set(-C*he,L,C*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(j+G,D)}if(v>0){let z=(v-1)*g;for(let j=0;j<i;j++){let q=z+j,H=z+j+1,he=v*g+j,K=v*g+j+1;a.push(q,H,he),a.push(H,K,he)}}}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ba=class r extends _t{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new R,h=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vs=class r extends _t{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,_=0;function v(y){let S=f,C=new _e,L=new R,D=0,G=y===!0?e:t,z=y===!0?1:-1;for(let q=1;q<=i;q++)u.push(0,m*z,0),d.push(0,z,0),p.push(.5,.5),f++;let j=f;for(let q=0;q<=i;q++){let H=q/i*l+o,he=Math.cos(H),K=Math.sin(H);L.x=G*K,L.y=m*z,L.z=G*he,u.push(L.x,L.y,L.z),d.push(0,z,0),C.x=.5*he+.5,C.y=.5*K*z+.5,p.push(C.x,C.y),f++}for(let q=0;q<i;q++){let H=S+q,he=j+q;y===!0?h.push(he,he+1,H):h.push(he+1,he,H),D+=3}c.addGroup(_,D,y===!0?1:2),_+=D}(function(){let y=new R,S=new R,C=0,L=(t-e)/n;for(let D=0;D<=s;D++){let G=[],z=D/s,j=z*(t-e)+e;for(let q=0;q<=i;q++){let H=q/i,he=H*l+o,K=Math.sin(he),re=Math.cos(he);S.x=j*K,S.y=-z*n+m,S.z=j*re,u.push(S.x,S.y,S.z),y.set(K,L,re).normalize(),d.push(y.x,y.y,y.z),p.push(H,1-z),G.push(f++)}g.push(G)}for(let D=0;D<i;D++)for(let G=0;G<s;G++){let z=g[G][D],j=g[G+1][D],q=g[G+1][D+1],H=g[G][D+1];(e>0||G!==0)&&(h.push(z,j,H),C+=3),(t>0||G!==s-1)&&(h.push(j,q,H),C+=3)}c.addGroup(_,C,0),_+=C})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class r extends vs{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class r extends _t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,f,g,m){let _=m+1,v=[];for(let y=0;y<=_;y++){v[y]=[];let S=p.clone().lerp(g,y/_),C=f.clone().lerp(g,y/_),L=_-y;for(let D=0;D<=L;D++)v[y][D]=D===0&&y===_?S:S.clone().lerp(C,D/L)}for(let y=0;y<_;y++)for(let S=0;S<2*(_-y)-1;S++){let C=Math.floor(S/2);S%2==0?(l(v[y][C+1]),l(v[y+1][C]),l(v[y][C])):(l(v[y][C+1]),l(v[y+1][C+1]),l(v[y+1][C]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,f){let g=3*p;f.x=e[g+0],f.y=e[g+1],f.z=e[g+2]}function h(p,f,g,m){m<0&&p.x===1&&(a[f]=p.x-1),g.x===0&&g.z===0&&(a[f]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new R,g=new R,m=new R;for(let _=0;_<t.length;_+=3)c(t[_+0],f),c(t[_+1],g),c(t[_+2],m),o(f,g,m,p)})(i),(function(p){let f=new R;for(let g=0;g<s.length;g+=3)f.x=s[g+0],f.y=s[g+1],f.z=s[g+2],f.normalize().multiplyScalar(p),s[g+0]=f.x,s[g+1]=f.y,s[g+2]=f.z})(n),(function(){let p=new R;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let g=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(g,1-m)}(function(){let f=new R,g=new R,m=new R,_=new R,v=new _e,y=new _e,S=new _e;for(let C=0,L=0;C<s.length;C+=9,L+=6){f.set(s[C+0],s[C+1],s[C+2]),g.set(s[C+3],s[C+4],s[C+5]),m.set(s[C+6],s[C+7],s[C+8]),v.set(a[L+0],a[L+1]),y.set(a[L+2],a[L+3]),S.set(a[L+4],a[L+5]),_.copy(f).add(g).add(m).divideScalar(3);let D=u(_);h(v,L+0,f,D),h(y,L+2,g,D),h(S,L+4,m,D)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],_=a[f+4],v=Math.max(g,m,_),y=Math.min(g,m,_);v>.9&&y<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),_<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},uc=class r extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ql=new R,Yl=new R,Zh=new R,Zl=new Si,dc=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ua*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:_}=Zl;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Zl.getNormal(Zh),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let y=(v+1)%3,S=u[v],C=u[y],L=Zl[h[v]],D=Zl[h[y]],G=`${S}_${C}`,z=`${C}_${S}`;z in d&&d[z]?(Zh.dot(d[z].normal)<=s&&(p.push(L.x,L.y,L.z),p.push(D.x,D.y,D.z)),d[z]=null):G in d||(d[G]={index0:c[v],index1:c[y],normal:Zh.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];ql.fromBufferAttribute(o,g),Yl.fromBufferAttribute(o,m),p.push(ql.x,ql.y,ql.z),p.push(Yl.x,Yl.y,Yl.z)}this.setAttribute("position",new Ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new _e:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],s=[],a=[],o=new R,l=new je;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ut(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(ut(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ta=class extends kn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends Ta{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function od(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Kl=new R,Kh=new od,Jh=new od,$h=new od,wa=class extends kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Kl.subVectors(i[0],i[1]).add(i[0]),o=Kl);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Kl.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Kl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Kh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),Jh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),$h.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Jh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),$h.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Kh.calc(h),Jh.calc(h),$h.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jp(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function vo(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function xo(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Oo=class extends kn{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,i.x,s.x,a.x,o.x),xo(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends kn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,i.x,s.x,a.x,o.x),xo(e,i.y,s.y,a.y,o.y),xo(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends kn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends kn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends kn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(vo(e,i.x,s.x,a.x),vo(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends kn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(vo(e,i.x,s.x,a.x),vo(e,i.y,s.y,a.y),vo(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Jp(o,l.x,c.x,h.x,u.x),Jp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:wa,CubicBezierCurve:Oo,CubicBezierCurve3:fc,EllipseCurve:Ta,LineCurve:Fo,LineCurve3:mc,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:zo,SplineCurve:ko}),_c=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new gc[i.type]().fromJSON(i))}return this}},Go=class extends _c{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fo(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Bo(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Oo(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Ta(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class extends Go{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Go().fromJSON(i))}return this}};function Bg(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=$p(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,p){let f=[];for(let g=0,m=u.length;g<m;g++){let _=$p(h,u[g]*p,g<m-1?u[g+1]*p:h.length,p,!1);_===_.next&&(_.steiner=!0),f.push(Xg(_))}f.sort(Hg);for(let g=0;g<f.length;g++)d=Wg(f[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],f=r[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Vo(s,a,t,o,l,c,0),a}function $p(r,e,t,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Qp(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Qp(a/n|0,r[a],r[a+1],s);return s&&Ea(s,s.next)&&(Wo(s),s=s.next),s}function xs(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Ea(n,n.next)&&Wt(n.prev,n,n.next)!==0)n=n.next;else{if(Wo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Vo(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=hu(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,g=1;do{let m,_=p;p=null;let v=null;for(f=0;_;){f++;let y=_,S=0;for(let L=0;L<g&&(S++,y=y.nextZ,y);L++);let C=g;for(;S>0||C>0&&y;)S!==0&&(C===0||!y||_.z<=y.z)?(m=_,_=_.nextZ,S--):(m=y,y=y.nextZ,C--),v?v.nextZ=m:p=m,m.prevZ=v,v=m;_=y}v.nextZ=null,g*=2}while(f>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?kg(r,n,i,s):zg(r))e.push(l.i,r.i,c.i),Wo(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?Vo(r=Gg(xs(r),e),e,t,n,i,s,2):a===2&&Vg(r,e,t,n,i,s):Vo(xs(r),e,t,n,i,s,1);break}}}function zg(r){let e=r.prev,t=r,n=r.next;if(Wt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),p=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&go(i,o,s,l,a,c,f.x,f.y)&&Wt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function kg(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Wt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,l,c),f=Math.min(h,u,d),g=Math.max(o,l,c),m=Math.max(h,u,d),_=hu(p,f,e,t,n),v=hu(g,m,e,t,n),y=r.prevZ,S=r.nextZ;for(;y&&y.z>=_&&S&&S.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&go(o,h,l,u,c,d,y.x,y.y)&&Wt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==i&&S!==a&&go(o,h,l,u,c,d,S.x,S.y)&&Wt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&go(o,h,l,u,c,d,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==i&&S!==a&&go(o,h,l,u,c,d,S.x,S.y)&&Wt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Gg(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Ea(n,i)&&om(n,t,t.next,i)&&Ho(n,i)&&Ho(i,n)&&(e.push(n.i,t.i,i.i),Wo(t),Wo(t.next),t=r=i),t=t.next}while(t!==r);return xs(t)}function Vg(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qg(a,o)){let l=lm(a,o);return a=xs(a,a.next),l=xs(l,l.next),Vo(a,e,t,n,i,s,0),void Vo(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Hg(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Wg(r,e){let t=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(Ea(i,a))return a;do{if(Ea(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let g=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,c=a.x<a.next.x?a:a.next,g===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,p=c.y,f=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&am(l<p?o:h,l,d,p,l<p?h:o,l,a.x,a.y)){let g=Math.abs(l-a.y)/(o-a.x);Ho(a,i)&&(g<f||g===f&&(a.x>c.x||a.x===c.x&&jg(c,a)))&&(c=a,f=g)}a=a.next}while(a!==u);return c})(r,e);if(!t)return e;let n=lm(t,r);return xs(n,n.next),xs(t,t.next)}function jg(r,e){return Wt(r.prev,r,e.prev)<0&&Wt(e.next,r,r.next)<0}function hu(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Xg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function am(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function go(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&am(r,e,t,n,i,s,a,o)}function qg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&om(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Ho(r,e)&&Ho(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Wt(r.prev,r,e.prev)||Wt(r,e.prev,e))||Ea(r,e)&&Wt(r.prev,r,r.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ea(r,e){return r.x===e.x&&r.y===e.y}function om(r,e,t,n){let i=$l(Wt(r,e,t)),s=$l(Wt(r,e,n)),a=$l(Wt(t,n,r)),o=$l(Wt(t,n,e));return i!==s&&a!==o||!(i!==0||!Jl(r,t,e))||!(s!==0||!Jl(r,n,e))||!(a!==0||!Jl(t,r,n))||!(o!==0||!Jl(t,e,n))}function Jl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function $l(r){return r>0?1:r<0?-1:0}function Ho(r,e){return Wt(r.prev,r,r.next)<0?Wt(r,e,r.next)>=0&&Wt(r,r.prev,e)>=0:Wt(r,e,r.prev)<0||Wt(r,r.next,e)<0}function lm(r,e){let t=uu(r.i,r.x,r.y),n=uu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qp(r,e,t,n){let i=uu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Wo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function uu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var du=class{static triangulate(e,t,n=2){return Bg(e,t,n)}},Ti=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];ef(e),tf(n,e);let a=e.length;t.forEach(ef);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,tf(n,t[l]);let o=du.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function ef(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function tf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ys=class r extends _t{constructor(e=new Pr([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Yg,y,S,C,L,D,G=!1;_&&(y=_.getSpacedPoints(h),G=!0,d=!1,S=_.computeFrenetFrames(h,!1),C=new R,L=new R,D=new R),d||(m=0,p=0,f=0,g=0);let z=o.extractPoints(c),j=z.shape,q=z.holes;if(!Ti.isClockWise(j)){j=j.reverse();for(let w=0,M=q.length;w<M;w++){let E=q[w];Ti.isClockWise(E)&&(q[w]=E.reverse())}}function H(w){let M=10000000000000001e-36,E=w[0];for(let N=1;N<=w.length;N++){let P=N%w.length,ae=w[P],W=ae.x-E.x,Y=ae.y-E.y,be=W*W+Y*Y,Ae=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(E.x),Math.abs(E.y));be<=M*Ae*Ae?(w.splice(P,1),N--):E=ae}}H(j),q.forEach(H);let he=q.length,K=j;for(let w=0;w<he;w++){let M=q[w];j=j.concat(M)}function re(w,M,E){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(M,E)}let ce=j.length;function Q(w,M,E){let N,P,ae,W=w.x-M.x,Y=w.y-M.y,be=E.x-w.x,Ae=E.y-w.y,Se=W*W+Y*Y,Pe=W*Ae-Y*be;if(Math.abs(Pe)>Number.EPSILON){let Be=Math.sqrt(Se),He=Math.sqrt(be*be+Ae*Ae),$e=M.x-Y/Be,st=M.y+W/Be,gt=((E.x-Ae/He-$e)*Ae-(E.y+be/He-st)*be)/(W*Ae-Y*be);N=$e+W*gt-w.x,P=st+Y*gt-w.y;let Le=N*N+P*P;if(Le<=2)return new _e(N,P);ae=Math.sqrt(Le/2)}else{let Be=!1;W>Number.EPSILON?be>Number.EPSILON&&(Be=!0):W<-Number.EPSILON?be<-Number.EPSILON&&(Be=!0):Math.sign(Y)===Math.sign(Ae)&&(Be=!0),Be?(N=-Y,P=W,ae=Math.sqrt(Se)):(N=W,P=Y,ae=Math.sqrt(Se/2))}return new _e(N/ae,P/ae)}let ue=[];for(let w=0,M=K.length,E=M-1,N=w+1;w<M;w++,E++,N++)E===M&&(E=0),N===M&&(N=0),ue[w]=Q(K[w],K[E],K[N]);let Ce=[],Ge,De,Xe=ue.concat();for(let w=0,M=he;w<M;w++){let E=q[w];Ge=[];for(let N=0,P=E.length,ae=P-1,W=N+1;N<P;N++,ae++,W++)ae===P&&(ae=0),W===P&&(W=0),Ge[N]=Q(E[N],E[ae],E[W]);Ce.push(Ge),Xe=Xe.concat(Ge)}if(m===0)De=Ti.triangulateShape(K,q);else{let w=[],M=[];for(let E=0;E<m;E++){let N=E/m,P=p*Math.cos(N*Math.PI/2),ae=f*Math.sin(N*Math.PI/2)+g;for(let W=0,Y=K.length;W<Y;W++){let be=re(K[W],ue[W],ae);ee(be.x,be.y,-P),N===0&&w.push(be)}for(let W=0,Y=he;W<Y;W++){let be=q[W];Ge=Ce[W];let Ae=[];for(let Se=0,Pe=be.length;Se<Pe;Se++){let Be=re(be[Se],Ge[Se],ae);ee(Be.x,Be.y,-P),N===0&&Ae.push(Be)}N===0&&M.push(Ae)}}De=Ti.triangulateShape(w,M)}let U=De.length,se=f+g;for(let w=0;w<ce;w++){let M=d?re(j[w],Xe[w],se):j[w];G?(L.copy(S.normals[0]).multiplyScalar(M.x),C.copy(S.binormals[0]).multiplyScalar(M.y),D.copy(y[0]).add(L).add(C),ee(D.x,D.y,D.z)):ee(M.x,M.y,0)}for(let w=1;w<=h;w++)for(let M=0;M<ce;M++){let E=d?re(j[M],Xe[M],se):j[M];G?(L.copy(S.normals[w]).multiplyScalar(E.x),C.copy(S.binormals[w]).multiplyScalar(E.y),D.copy(y[w]).add(L).add(C),ee(D.x,D.y,D.z)):ee(E.x,E.y,u/h*w)}for(let w=m-1;w>=0;w--){let M=w/m,E=p*Math.cos(M*Math.PI/2),N=f*Math.sin(M*Math.PI/2)+g;for(let P=0,ae=K.length;P<ae;P++){let W=re(K[P],ue[P],N);ee(W.x,W.y,u+E)}for(let P=0,ae=q.length;P<ae;P++){let W=q[P];Ge=Ce[P];for(let Y=0,be=W.length;Y<be;Y++){let Ae=re(W[Y],Ge[Y],N);G?ee(Ae.x,Ae.y+y[h-1].y,y[h-1].x+E):ee(Ae.x,Ae.y,u+E)}}}function ne(w,M){let E=w.length;for(;--E>=0;){let N=E,P=E-1;P<0&&(P=w.length-1);for(let ae=0,W=h+2*m;ae<W;ae++){let Y=ce*ae,be=ce*(ae+1);b(M+N+Y,M+P+Y,M+P+be,M+N+be)}}}function ee(w,M,E){l.push(w),l.push(M),l.push(E)}function de(w,M,E){x(w),x(M),x(E);let N=i.length/3,P=v.generateTopUV(n,i,N-3,N-2,N-1);I(P[0]),I(P[1]),I(P[2])}function b(w,M,E,N){x(w),x(M),x(N),x(M),x(E),x(N);let P=i.length/3,ae=v.generateSideWallUV(n,i,P-6,P-3,P-2,P-1);I(ae[0]),I(ae[1]),I(ae[3]),I(ae[1]),I(ae[2]),I(ae[3])}function x(w){i.push(l[3*w+0]),i.push(l[3*w+1]),i.push(l[3*w+2])}function I(w){s.push(w.x),s.push(w.y)}(function(){let w=i.length/3;if(d){let M=0,E=ce*M;for(let N=0;N<U;N++){let P=De[N];de(P[2]+E,P[1]+E,P[0]+E)}M=h+2*m,E=ce*M;for(let N=0;N<U;N++){let P=De[N];de(P[0]+E,P[1]+E,P[2]+E)}}else{for(let M=0;M<U;M++){let E=De[M];de(E[2],E[1],E[0])}for(let M=0;M<U;M++){let E=De[M];de(E[0]+ce*h,E[1]+ce*h,E[2]+ce*h)}}n.addGroup(w,i.length/3-w,0)})(),(function(){let w=i.length/3,M=0;ne(K,M),M+=K.length;for(let E=0,N=q.length;E<N;E++){let P=q[E];ne(P,M),M+=P.length}n.addGroup(w,i.length/3-w,1)})()}this.setAttribute("position",new Ve(i,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new gc[i.type]().fromJSON(i)),new r(n,e.options)}},Yg={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new _e(s,a),new _e(o,l),new _e(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],g=e[3*s],m=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-u),new _e(d,1-f),new _e(g,1-_)]:[new _e(o,1-l),new _e(h,1-u),new _e(p,1-f),new _e(m,1-_)]}},Dr=class r extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Aa=class r extends _t{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new _e,p=new R,f=new R,g=new R,m=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,p.x=1*_,p.y=-m,p.z=0*_,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,p.x=1*_,p.y=-m,p.z=0*_,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let v=0;v<=t;v++){let y=n+v*h*i,S=Math.sin(y),C=Math.cos(y);for(let L=0;L<=e.length-1;L++){u.x=e[L].x*S,u.y=e[L].y,u.z=e[L].x*C,a.push(u.x,u.y,u.z),d.x=v/t,d.y=L/(e.length-1),o.push(d.x,d.y);let D=l[3*L+0]*S,G=l[3*L+1],z=l[3*L+0]*C;c.push(D,G,z)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let S=y+v*e.length,C=S,L=S+e.length,D=S+e.length+1,G=S+1;s.push(C,L,G),s.push(D,G,L)}this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ra=class r extends Lr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ai=class r extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let _=0;_<h;_++){let v=_*d-a;for(let y=0;y<c;y++){let S=y*u-s;f.push(S,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let y=v+c*_,S=v+c*(_+1),C=v+1+c*(_+1),L=v+1+c*_;p.push(y,S,L),p.push(S,C,L)}this.setIndex(p),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},vc=class r extends _t{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new R,f=new _e;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let _=s+m/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let _=0;_<n;_++){let v=_+m,y=v,S=v+n+1,C=v+n+2,L=v+1;o.push(y,S,L),o.push(S,C,L)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xc=class r extends _t{constructor(e=new Pr([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ti.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=f.length;m<_;m++){let v=f[m];Ti.isClockWise(v)===!0&&(f[m]=v.reverse())}let g=Ti.triangulateShape(p,f);for(let m=0,_=f.length;m<_;m++){let v=f[m];p=p.concat(v)}for(let m=0,_=p.length;m<_;m++){let v=p[m];i.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let m=0,_=g.length;m<_;m++){let v=g[m],y=v[0]+u,S=v[1]+u,C=v[2]+u;n.push(y,S,C),l+=3}}this.setIndex(n),this.setAttribute("position",new Ve(i,3)),this.setAttribute("normal",new Ve(s,3)),this.setAttribute("uv",new Ve(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Ca=class r extends _t{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,p=[],f=[],g=[],m=[];for(let _=0;_<=n;_++){let v=[],y=_/n,S=0;_===0&&a===0?S=.5/t:_===n&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){let L=C/t;u.x=-e*Math.cos(i+L*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(i+L*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(L+S,1-y),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let y=h[_][v+1],S=h[_][v],C=h[_+1][v],L=h[_+1][v+1];(_!==0||a>0)&&p.push(y,S,L),(_!==n-1||l<Math.PI)&&p.push(S,C,L)}this.setIndex(p),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},yc=class r extends Lr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},or=class r extends _t{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let g=f/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,_=(i+1)*(p-1)+f,v=(i+1)*p+f;a.push(g,m,v),a.push(m,_,v)}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Mc=class r extends _t{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new R,d=new R,p=new R,f=new R,g=new R,m=new R,_=new R;for(let y=0;y<=n;++y){let S=y/n*s*Math.PI*2;v(S,s,a,e,p),v(S+.01,s,a,e,f),m.subVectors(f,p),_.addVectors(f,p),g.crossVectors(m,_),_.crossVectors(g,m),g.normalize(),_.normalize();for(let C=0;C<=i;++C){let L=C/i*Math.PI*2,D=-t*Math.cos(L),G=t*Math.sin(L);u.x=p.x+(D*_.x+G*g.x),u.y=p.y+(D*_.y+G*g.y),u.z=p.z+(D*_.z+G*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(C/i)}}for(let y=1;y<=n;y++)for(let S=1;S<=i;S++){let C=(i+1)*(y-1)+(S-1),L=(i+1)*y+(S-1),D=(i+1)*y+S,G=(i+1)*(y-1)+S;o.push(C,L,G),o.push(L,D,G)}function v(y,S,C,L,D){let G=Math.cos(y),z=Math.sin(y),j=C/S*y,q=Math.cos(j);D.x=L*(2+q)*.5*G,D.y=L*(2+q)*z*.5,D.z=L*Math.sin(j)*.5}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ia=class r extends _t{constructor(e=new zo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new _e,h=new R,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let _=a.normals[m],v=a.binormals[m];for(let y=0;y<=i;y++){let S=y/i*Math.PI*2,C=Math.sin(S),L=-Math.cos(S);l.x=L*_.x+C*v.x,l.y=L*_.y+C*v.y,l.z=L*_.z+C*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let _=0;_<=i;_++)c.x=m/t,c.y=_/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let _=1;_<=i;_++){let v=(i+1)*(m-1)+(_-1),y=(i+1)*m+(_-1),S=(i+1)*m+_,C=(i+1)*(m-1)+_;f.push(v,y,C),f.push(y,S,C)}})()})(),this.setIndex(f),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},bc=class extends _t{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,_),nf(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),nf(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function nf(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var pv=Object.freeze({__proto__:null,BoxGeometry:ar,CapsuleGeometry:hc,CircleGeometry:ba,ConeGeometry:Sa,CylinderGeometry:vs,DodecahedronGeometry:uc,EdgesGeometry:dc,ExtrudeGeometry:ys,IcosahedronGeometry:Dr,LatheGeometry:Aa,OctahedronGeometry:Ra,PlaneGeometry:Ai,PolyhedronGeometry:Lr,RingGeometry:vc,ShapeGeometry:xc,SphereGeometry:Ca,TetrahedronGeometry:yc,TorusGeometry:or,TorusKnotGeometry:Mc,TubeGeometry:Ia,WireframeGeometry:bc});var Ri=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nr=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sc=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ql(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Zg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Kg(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function rf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function cm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var lr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends lr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:s=e,o=2*t-n;break;case au:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case su:a=e,l=2*n-t;break;case au:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),g=f*f,m=g*f,_=-d*m+2*d*g-d*f,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,S=p*m-p*g;for(let C=0;C!==o;++C)s[C]=_*a[h+C]+v*a[c+C]+y*a[l+C]+S*a[u+C];return s}},Ec=class extends lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Ac=class extends lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ql(t,this.TimeBufferType),this.values=Ql(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ql(e.times,Array),values:Ql(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case hs:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return hs;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Zg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ec,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};En.prototype.ValueTypeName="",En.prototype.TimeBufferType=Float32Array,En.prototype.ValueBufferType=Float32Array,En.prototype.DefaultInterpolation=hs;var tr=class extends En{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=cs,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};jo.prototype.ValueTypeName="color";var Ci=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Ci.prototype.ValueTypeName="number";var Rc=class extends lr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ii=class extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion",Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends En{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=cs,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Li.prototype.ValueTypeName="vector";var Xo=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jg(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(En.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Kg(l);l=rf(l,1,h),c=rf(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Ci(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let g=[],m=[];cm(d,g,m,p),g.length!==0&&f.push(new h(u,g,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let g=[],m=[];for(let _=0;_!==u[p].morphTargets.length;++_){let v=u[p];g.push(v.time),m.push(v.morphTarget===f?1:0)}i.push(new Ci(".morphTargetInfluence["+f+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(Li,d+".position",u,"pos",i),n(Ii,d+".quaternion",u,"rot",i),n(Li,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Jg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Li;case"color":return jo;case"quaternion":return Ii;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];cm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var wi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Cc=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hm=new Cc,Pi=class{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var er={},pu=class extends Error{constructor(e,t){super(e),this.response=t}},La=class extends Pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=wi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(er[e]!==void 0)return void er[e].push({onLoad:t,onProgress:n,onError:i});er[e]=[],er[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=er[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,g=0,m=new ReadableStream({start(_){(function v(){u.read().then(({done:y,value:S})=>{if(y)_.close();else{g+=S.byteLength;let C=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:p});for(let L=0,D=h.length;L<D;L++){let G=h[L];G.onProgress&&G.onProgress(C)}_.enqueue(S),v()}},y=>{_.error(y)})})()}});return new Response(m)}throw new pu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wi.add(`file:${e}`,c);let h=er[e];delete er[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=er[e];if(h===void 0)throw this.manager.itemError(e),c;delete er[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ha=new WeakMap,Ic=class extends Pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=ha.get(a);u===void 0&&(u=[],ha.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=pa("img");function l(){h(),t&&t(this);let u=ha.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}ha.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),wi.remove(`image:${e}`);let d=ha.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}ha.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Ur=class extends Pi{constructor(e){super(e)}load(e,t,n,i){let s=new en,a=new Ic(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ms=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qo=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qh=new je,sf=new R,af=new R,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fu=class extends Yo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*us*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zo=class extends Ms{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},of=new je,mo=new R,eu=new R,mu=class extends Yo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(mo),eu.copy(n.position),eu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eu),n.updateMatrixWorld(),i.makeTranslation(-mo.x,-mo.y,-mo.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,n.coordinateSystem,n.reversedDepth)}},bs=class extends Ms{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Di=class extends ga{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gu=class extends Yo{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new gu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tu=new WeakMap,Ko=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(c=>{if(tu.has(a)!==!0)return t&&t(c),s.manager.itemEnd(e),c;i&&i(tu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),tu.set(l,c),wi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fv=new je,mv=new je,gv=new je;var Lc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _v=new R,vv=new dn,xv=new R,yv=new R,Mv=new R;var bv=new R,Sv=new dn,Tv=new R,wv=new R;var ld="\\[\\]\\.:\\/",$g=new RegExp("["+ld+"]","g"),nu="[^"+ld+"]",Qg="[^"+ld.replace("\\.","")+"]",e0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",nu)+/(WCOD+)?/.source.replace("WCOD",Qg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu)+"$"),t0=["material","materials","bones","map"],Lt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=e0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);t0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=class{constructor(r,e,t){let n=t||Lt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray],Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);var Av=new je;var Rv=new _e;var Cv=new R,Iv=new R,Lv=new R,Pv=new R,Dv=new R,Nv=new R,Uv=new R;var Ov=new R;var Fv=new R,Bv=new je,zv=new je;var kv=new R,Gv=new ke,Vv=new ke;var Hv=new R,Wv=new R,jv=new R;var Xv=new R,qv=new ga;var Yv=new xn;var Zv=new R;function cd(r,e,t,n){let i=(function(s){switch(s){case Kn:case Mu:return{byteLength:1,components:1};case Ua:case bu:case Oa:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case ws:case Vc:case Jn:return{byteLength:4,components:1};case Su:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case jc:case Xc:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case $n:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nm(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function i0(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var dt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Ee={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Oi={basic:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:fn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:fn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:fn([Ee.points,Ee.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:fn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:fn([Ee.common,Ee.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:fn([Ee.sprite,Ee.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:fn([Ee.common,Ee.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:fn([Ee.lights,Ee.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Oi.physical={uniforms:fn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Jc={r:0,b:0,g:0},Rs=new Rn,r0=new je;function s0(r,e,t,n,i,s,a){let o=new ke(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_}function g(m,_){m.getRGB(Jc,ad(r)),n.buffers.color.setClear(Jc.r,Jc.g,Jc.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),h=_,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let _=!1,v=f(m);v===null?g(o,h):v&&v.isColor&&(g(v,1),_=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,_){let v=f(_);v&&(v.isCubeTexture||v.mapping===el)?(c===void 0&&(c=new wt(new ar(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:As(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Rs.copy(_.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(Rs)),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Tt,u===v&&d===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new wt(new Ai(2,2),new zn({name:"BackgroundMaterial",uniforms:As(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function a0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(_){return r.bindVertexArray(_)}function l(_){return r.deleteVertexArray(_)}function c(_){let v=[],y=[],S=[];for(let C=0;C<t;C++)v[C]=0,y[C]=0,S[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:y,attributeDivisors:S,object:_,attributes:{},index:null}}function h(){let _=s.newAttributes;for(let v=0,y=_.length;v<y;v++)_[v]=0}function u(_){d(_,0)}function d(_,v){let y=s.newAttributes,S=s.enabledAttributes,C=s.attributeDivisors;y[_]=1,S[_]===0&&(r.enableVertexAttribArray(_),S[_]=1),C[_]!==v&&(r.vertexAttribDivisor(_,v),C[_]=v)}function p(){let _=s.newAttributes,v=s.enabledAttributes;for(let y=0,S=v.length;y<S;y++)v[y]!==_[y]&&(r.disableVertexAttribArray(y),v[y]=0)}function f(_,v,y,S,C,L,D){D===!0?r.vertexAttribIPointer(_,v,y,C,L):r.vertexAttribPointer(_,v,y,S,C,L)}function g(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(_,v,y,S,C){let L=!1,D=(function(G,z,j){let q=j.wireframe===!0,H=n[G.id];H===void 0&&(H={},n[G.id]=H);let he=H[z.id];he===void 0&&(he={},H[z.id]=he);let K=he[q];return K===void 0&&(K=c(r.createVertexArray()),he[q]=K),K})(S,y,v);s!==D&&(s=D,o(s.object)),L=(function(G,z,j,q){let H=s.attributes,he=z.attributes,K=0,re=j.getAttributes();for(let ce in re)if(re[ce].location>=0){let Q=H[ce],ue=he[ce];if(ue===void 0&&(ce==="instanceMatrix"&&G.instanceMatrix&&(ue=G.instanceMatrix),ce==="instanceColor"&&G.instanceColor&&(ue=G.instanceColor)),Q===void 0||Q.attribute!==ue||ue&&Q.data!==ue.data)return!0;K++}return s.attributesNum!==K||s.index!==q})(_,S,y,C),L&&(function(G,z,j,q){let H={},he=z.attributes,K=0,re=j.getAttributes();for(let ce in re)if(re[ce].location>=0){let Q=he[ce];Q===void 0&&(ce==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),ce==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor));let ue={};ue.attribute=Q,Q&&Q.data&&(ue.data=Q.data),H[ce]=ue,K++}s.attributes=H,s.attributesNum=K,s.index=q})(_,S,y,C),C!==null&&e.update(C,r.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,(function(G,z,j,q){h();let H=q.attributes,he=j.getAttributes(),K=z.defaultAttributeValues;for(let re in he){let ce=he[re];if(ce.location>=0){let Q=H[re];if(Q===void 0&&(re==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),re==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),Q!==void 0){let ue=Q.normalized,Ce=Q.itemSize,Ge=e.get(Q);if(Ge===void 0)continue;let De=Ge.buffer,Xe=Ge.type,U=Ge.bytesPerElement,se=Xe===r.INT||Xe===r.UNSIGNED_INT||Q.gpuType===Vc;if(Q.isInterleavedBufferAttribute){let ne=Q.data,ee=ne.stride,de=Q.offset;if(ne.isInstancedInterleavedBuffer){for(let b=0;b<ce.locationSize;b++)d(ce.location+b,ne.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let b=0;b<ce.locationSize;b++)u(ce.location+b);r.bindBuffer(r.ARRAY_BUFFER,De);for(let b=0;b<ce.locationSize;b++)f(ce.location+b,Ce/ce.locationSize,Xe,ue,ee*U,(de+Ce/ce.locationSize*b)*U,se)}else{if(Q.isInstancedBufferAttribute){for(let ne=0;ne<ce.locationSize;ne++)d(ce.location+ne,Q.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ne=0;ne<ce.locationSize;ne++)u(ce.location+ne);r.bindBuffer(r.ARRAY_BUFFER,De);for(let ne=0;ne<ce.locationSize;ne++)f(ce.location+ne,Ce/ce.locationSize,Xe,ue,Ce*U,Ce/ce.locationSize*ne*U,se)}}else if(K!==void 0){let ue=K[re];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(ce.location,ue);break;case 3:r.vertexAttrib3fv(ce.location,ue);break;case 4:r.vertexAttrib4fv(ce.location,ue);break;default:r.vertexAttrib1fv(ce.location,ue)}}}}p()})(_,v,y,S),C!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let _ in n){let v=n[_];for(let y in v){let S=v[y];for(let C in S)l(S[C].object),delete S[C];delete v[y]}delete n[_]}},releaseStatesOfGeometry:function(_){if(n[_.id]===void 0)return;let v=n[_.id];for(let y in v){let S=v[y];for(let C in S)l(S[C].object),delete S[C];delete v[y]}delete n[_.id]},releaseStatesOfProgram:function(_){for(let v in n){let y=n[v];if(y[_.id]===void 0)continue;let S=y[_.id];for(let C in S)l(S[C].object),delete S[C];delete y[_.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function o0(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function l0(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===$n||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Kn&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Jn&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function c0(r){let e=this,t=null,n=0,i=!1,s=!1,a=new On,o=new ot,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==f;++v,y+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=s?0:n,v=4*_,y=m.clippingState||null;l.value=y,y=c(p,u,v,d);for(let S=0;S!==v;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function h0(r){let e=new WeakMap;function t(i,s){return s===zc?i.mapping=Da:s===kc&&(i.mapping=Ss),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===zc||s===kc){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ac(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var um=[.125,.215,.35,.446,.526,.582],rl=20,hd=new Di,dm=new ke,ud=null,dd=0,pd=0,fd=!1,Is=(1+Math.sqrt(5))/2,za=1/Is,pm=[new R(-Is,za,0),new R(Is,za,0),new R(-za,0,Is),new R(za,0,Is),new R(0,Is,-za),new R(0,Is,za),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],u0=new R,eh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=u0}=s;ud=this._renderer.getRenderTarget(),dd=this._renderer.getActiveCubeFace(),pd=this._renderer.getActiveMipmapLevel(),fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ud,dd,pd),this._renderer.xr.enabled=fd,e.scissorTest=!1,$c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Da||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ud=this._renderer.getRenderTarget(),dd=this._renderer.getActiveCubeFace(),pd=this._renderer.getActiveMipmapLevel(),fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Oa,format:$n,colorSpace:ln,depthBuffer:!1},i=fm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+um.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=um[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,_=1+g,v=[m,m,_,m,_,_,m,m,_,_,m,_],y=6,S=6,C=3,L=2,D=1,G=new Float32Array(C*S*y),z=new Float32Array(L*S*y),j=new Float32Array(D*S*y);for(let H=0;H<y;H++){let he=H%3*2/3-1,K=H>2?0:-1,re=[he,K,0,he+2/3,K,0,he+2/3,K+1,0,he,K,0,he+2/3,K+1,0,he,K+1,0];G.set(re,C*S*H),z.set(v,L*S*H);let ce=[H,H,H,H,H,H];j.set(ce,D*S*H)}let q=new _t;q.setAttribute("position",new Ft(G,C)),q.setAttribute("uv",new Ft(z,L)),q.setAttribute("faceIndex",new Ft(j,D)),o.push(q),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(rl),h=new R(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:rl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Br,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,hd)}_sceneToCubeUV(e,t,n,i,s){let a=new Zt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(dm),c.toneMapping=hr,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null));let d=new on({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),p=new wt(new ar,d),f=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,f=!0):(d.color.copy(dm),f=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[m],s.y,s.z)):_===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[m]));let v=this._cubeSize;$c(i,_*v,m>2?v:0,v,v),c.setRenderTarget(i),f&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Da||e.mapping===Ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mm());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;$c(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,hd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=pm[(i-s-1)%pm.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new wt(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):rl;g>rl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],_=0;for(let S=0;S<rl;++S){let C=S/f,L=Math.exp(-C*C/2);m.push(L),S===0?_+=L:S<g&&(_+=2*L)}for(let S=0;S<m.length;S++)m[S]=m[S]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let y=this._sizeLods[i];$c(t,3*y*(i>v-4?i-v+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,hd)}};function fm(r,e,t){let n=new Zn(r,e,t);return n.texture.mapping=el,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $c(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function mm(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Br,depthTest:!1,depthWrite:!1})}function gm(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Br,depthTest:!1,depthWrite:!1})}function Td(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function d0(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===zc||s===kc,o=s===Da||s===Ss;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new eh(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new eh(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function p0(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&fa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function f0(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,_=g.length;m<_;m+=3){let v=g[m+0],y=g[m+1],S=g[m+2];c.push(v,y,y,S,S,v)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,_=g.length/3-1;m<_;m+=3){let v=m+0,y=m+1,S=m+2;c.push(v,y,y,S,S,v)}}}let p=new(sd(c)?wo:To)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function m0(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function g0(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function _0(r,e,t){let n=new WeakMap,i=new yt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let G=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",G)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),f===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*S*4*h),L=new bo(C,y,S,h);L.type=Jn,L.needsUpdate=!0;let D=4*v;for(let z=0;z<h;z++){let j=g[z],q=m[z],H=_[z],he=y*S*4*z;for(let K=0;K<j.count;K++){let re=K*D;d===!0&&(i.fromBufferAttribute(j,K),C[he+re+0]=i.x,C[he+re+1]=i.y,C[he+re+2]=i.z,C[he+re+3]=0),p===!0&&(i.fromBufferAttribute(q,K),C[he+re+4]=i.x,C[he+re+5]=i.y,C[he+re+6]=i.z,C[he+re+7]=0),f===!0&&(i.fromBufferAttribute(H,K),C[he+re+8]=i.x,C[he+re+9]=i.y,C[he+re+10]=i.z,C[he+re+11]=H.itemSize===4?i.w:1)}}u={count:h,texture:L,size:new _e(y,S)},n.set(a,u),a.addEventListener("dispose",G)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function v0(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Um=new en,_m=new _s(1,1),Om=new bo,Fm=new rc,Bm=new Eo,vm=[],xm=[],ym=new Float32Array(16),Mm=new Float32Array(9),bm=new Float32Array(4);function Ga(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=vm[i];if(s===void 0&&(s=new Float32Array(i),vm[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function tn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function nn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function nh(r,e){let t=xm[e];t===void 0&&(t=new Int32Array(e),xm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function x0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function y0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2fv(this.addr,e),nn(t,e)}}function M0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;r.uniform3fv(this.addr,e),nn(t,e)}}function b0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4fv(this.addr,e),nn(t,e)}}function S0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;bm.set(n),r.uniformMatrix2fv(this.addr,!1,bm),nn(t,n)}}function T0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Mm.set(n),r.uniformMatrix3fv(this.addr,!1,Mm),nn(t,n)}}function w0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;ym.set(n),r.uniformMatrix4fv(this.addr,!1,ym),nn(t,n)}}function E0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function A0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2iv(this.addr,e),nn(t,e)}}function R0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3iv(this.addr,e),nn(t,e)}}function C0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4iv(this.addr,e),nn(t,e)}}function I0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function L0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2uiv(this.addr,e),nn(t,e)}}function P0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3uiv(this.addr,e),nn(t,e)}}function D0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4uiv(this.addr,e),nn(t,e)}}function N0(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(_m.compareFunction=nd,s=_m):s=Um,t.setTexture2D(e||s,i)}function U0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fm,i)}function O0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bm,i)}function F0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Om,i)}function B0(r,e){r.uniform1fv(this.addr,e)}function z0(r,e){let t=Ga(e,this.size,2);r.uniform2fv(this.addr,t)}function k0(r,e){let t=Ga(e,this.size,3);r.uniform3fv(this.addr,t)}function G0(r,e){let t=Ga(e,this.size,4);r.uniform4fv(this.addr,t)}function V0(r,e){let t=Ga(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function H0(r,e){let t=Ga(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function W0(r,e){let t=Ga(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function j0(r,e){r.uniform1iv(this.addr,e)}function X0(r,e){r.uniform2iv(this.addr,e)}function q0(r,e){r.uniform3iv(this.addr,e)}function Y0(r,e){r.uniform4iv(this.addr,e)}function Z0(r,e){r.uniform1uiv(this.addr,e)}function K0(r,e){r.uniform2uiv(this.addr,e)}function J0(r,e){r.uniform3uiv(this.addr,e)}function $0(r,e){r.uniform4uiv(this.addr,e)}function Q0(r,e,t){let n=this.cache,i=e.length,s=nh(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Um,s[a])}function e_(r,e,t){let n=this.cache,i=e.length,s=nh(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Fm,s[a])}function t_(r,e,t){let n=this.cache,i=e.length,s=nh(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Bm,s[a])}function n_(r,e,t){let n=this.cache,i=e.length,s=nh(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Om,s[a])}var gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return x0;case 35664:return y0;case 35665:return M0;case 35666:return b0;case 35674:return S0;case 35675:return T0;case 35676:return w0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return I0;case 36294:return L0;case 36295:return P0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return F0}})(t.type)}},_d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return G0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return j0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return K0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}})(t.type)}},vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},md=/(\w+)(\])?(\[|\.)?/g;function Sm(r,e){r.seq.push(e),r.map[e.id]=e}function i_(r,e,t){let n=r.name,i=n.length;for(md.lastIndex=0;;){let s=md.exec(n),a=md.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Sm(t,c===void 0?new gd(o,r,e):new _d(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new vd(o),Sm(t,h)),t=h}}}var ka=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);i_(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Tm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var r_=0,wm=new ot;function Em(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function s_(r,e){let t=(function(n){mt._getMatrix(wm,mt.workingColorSpace,n);let i=`mat3( ${wm.elements.map(s=>s.toFixed(4))} )`;switch(mt.getTransfer(n)){case yo:return[i,"LinearTransferOETF"];case Tt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a_(r,e){let t;switch(e){case Nf:t="Linear";break;case Uf:t="Reinhard";break;case Of:t="Cineon";break;case Ff:t="ACESFilmic";break;case zf:t="AgX";break;case kf:t="Neutral";break;case Bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new R;function o_(){return mt.getLuminanceCoefficients(Qc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Qc.x.toFixed(4)}, ${Qc.y.toFixed(4)}, ${Qc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sl(r){return r!==""}function Am(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(r){return r.replace(l_,h_)}var c_=new Map;function h_(r,e){let t=dt[e];if(t===void 0){let n=c_.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return xd(t)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(r){return r.replace(u_,d_)}function d_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Im(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function p_(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(q){let H="SHADOWMAP_TYPE_BASIC";return q.shadowMapType===Jo?H="SHADOWMAP_TYPE_PCF":q.shadowMapType===hf?H="SHADOWMAP_TYPE_PCF_SOFT":q.shadowMapType===Ni&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(q){let H="ENVMAP_TYPE_CUBE";if(q.envMap)switch(q.envMapMode){case Da:case Ss:H="ENVMAP_TYPE_CUBE";break;case el:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(q){let H="ENVMAP_MODE_REFLECTION";return q.envMap&&q.envMapMode===Ss&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(q){let H="ENVMAP_BLENDING_NONE";if(q.envMap)switch(q.combine){case Lf:H="ENVMAP_BLENDING_MULTIPLY";break;case Pf:H="ENVMAP_BLENDING_MIX";break;case Df:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(q){let H=q.envMapCubeUVHeight;if(H===null)return null;let he=Math.log2(H)-2,K=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,he),112)),texelHeight:K,maxMip:he}})(t),p=(function(q){return[q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)})(t),f=(function(q){let H=[];for(let he in q){let K=q[he];K!==!1&&H.push("#define "+he+" "+K)}return H.join(`
`)})(s),g=i.createProgram(),m,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),_.length>0&&(_+=`
`)):(m=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),_=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?dt.tonemapping_pars_fragment:"",t.toneMapping!==hr?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,s_("linearToOutputTexel",t.outputColorSpace),o_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),a=xd(a),a=Am(a,t),a=Rm(a,t),o=xd(o),o=Am(o,t),o=Rm(o,t),a=Cm(a),o=Cm(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=v+m+a,S=v+_+o,C=Tm(i,i.VERTEX_SHADER,y),L=Tm(i,i.FRAGMENT_SHADER,S);function D(q){if(r.debug.checkShaderErrors){let H=i.getProgramInfoLog(g)||"",he=i.getShaderInfoLog(C)||"",K=i.getShaderInfoLog(L)||"",re=H.trim(),ce=he.trim(),Q=K.trim(),ue=!0,Ce=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,C,L);else{let Ge=Em(i,C,"vertex"),De=Em(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+re+`
`+Ge+`
`+De)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):ce!==""&&Q!==""||(Ce=!1);Ce&&(q.diagnostics={runnable:ue,programLog:re,vertexShader:{log:ce,prefix:m},fragmentShader:{log:Q,prefix:_}})}i.deleteShader(C),i.deleteShader(L),G=new ka(i,g),z=(function(H,he){let K={},re=H.getProgramParameter(he,H.ACTIVE_ATTRIBUTES);for(let ce=0;ce<re;ce++){let Q=H.getActiveAttrib(he,ce),ue=Q.name,Ce=1;Q.type===H.FLOAT_MAT2&&(Ce=2),Q.type===H.FLOAT_MAT3&&(Ce=3),Q.type===H.FLOAT_MAT4&&(Ce=4),K[ue]={type:Q.type,location:H.getAttribLocation(he,ue),locationSize:Ce}}return K})(i,g)}let G,z;i.attachShader(g,C),i.attachShader(g,L),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return G===void 0&&D(this),G},this.getAttributes=function(){return z===void 0&&D(this),z};let j=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=i.getProgramParameter(g,37297)),j},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=L,this}var f_=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}},Md=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function m_(r,e,t,n,i,s,a){let o=new So,l=new yd,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,_,v,y,S){let C=y.fog,L=S.geometry,D=m.isMeshStandardMaterial?y.environment:null,G=(m.isMeshStandardMaterial?t:e).get(m.envMap||D),z=G&&G.mapping===el?G.image.height:null,j=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,H=q!==void 0?q.length:0,he,K,re,ce,Q=0;if(L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3),j){let jt=Oi[j];he=jt.vertexShader,K=jt.fragmentShader}else he=m.vertexShader,K=m.fragmentShader,l.update(m),re=l.getVertexShaderID(m),ce=l.getFragmentShaderID(m);let ue=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),Ge=S.isInstancedMesh===!0,De=S.isBatchedMesh===!0,Xe=!!m.map,U=!!m.matcap,se=!!G,ne=!!m.aoMap,ee=!!m.lightMap,de=!!m.bumpMap,b=!!m.normalMap,x=!!m.displacementMap,I=!!m.emissiveMap,w=!!m.metalnessMap,M=!!m.roughnessMap,E=m.anisotropy>0,N=m.clearcoat>0,P=m.dispersion>0,ae=m.iridescence>0,W=m.sheen>0,Y=m.transmission>0,be=E&&!!m.anisotropyMap,Ae=N&&!!m.clearcoatMap,Se=N&&!!m.clearcoatNormalMap,Pe=N&&!!m.clearcoatRoughnessMap,Be=ae&&!!m.iridescenceMap,He=ae&&!!m.iridescenceThicknessMap,$e=W&&!!m.sheenColorMap,st=W&&!!m.sheenRoughnessMap,gt=!!m.specularMap,Le=!!m.specularColorMap,qe=!!m.specularIntensityMap,ht=Y&&!!m.transmissionMap,Vt=Y&&!!m.thicknessMap,ze=!!m.gradientMap,xt=!!m.alphaMap,pt=m.alphaTest>0,cn=!!m.alphaHash,ii=!!m.extensions,B=hr;m.toneMapped&&(ue!==null&&ue.isXRRenderTarget!==!0||(B=r.toneMapping));let Bt={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:he,fragmentShader:K,defines:m.defines,customVertexShaderID:re,customFragmentShaderID:ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:De,batchingColor:De&&S._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&S.instanceColor!==null,instancingMorph:Ge&&S.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?r.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ln,alphaToCoverage:!!m.alphaToCoverage,map:Xe,matcap:U,envMap:se,envMapMode:se&&G.mapping,envMapCubeUVHeight:z,aoMap:ne,lightMap:ee,bumpMap:de,normalMap:b,displacementMap:d&&x,emissiveMap:I,normalMapObjectSpace:b&&m.normalMapType===qf,normalMapTangentSpace:b&&m.normalMapType===Xf,metalnessMap:w,roughnessMap:M,anisotropy:E,anisotropyMap:be,clearcoat:N,clearcoatMap:Ae,clearcoatNormalMap:Se,clearcoatRoughnessMap:Pe,dispersion:P,iridescence:ae,iridescenceMap:Be,iridescenceThicknessMap:He,sheen:W,sheenColorMap:$e,sheenRoughnessMap:st,specularMap:gt,specularColorMap:Le,specularIntensityMap:qe,transmission:Y,transmissionMap:ht,thicknessMap:Vt,gradientMap:ze,opaque:m.transparent===!1&&m.blending===$o&&m.alphaToCoverage===!1,alphaMap:xt,alphaTest:pt,alphaHash:cn,combine:m.combine,mapUv:Xe&&g(m.map.channel),aoMapUv:ne&&g(m.aoMap.channel),lightMapUv:ee&&g(m.lightMap.channel),bumpMapUv:de&&g(m.bumpMap.channel),normalMapUv:b&&g(m.normalMap.channel),displacementMapUv:x&&g(m.displacementMap.channel),emissiveMapUv:I&&g(m.emissiveMap.channel),metalnessMapUv:w&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:be&&g(m.anisotropyMap.channel),clearcoatMapUv:Ae&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:He&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(m.sheenRoughnessMap.channel),specularMapUv:gt&&g(m.specularMap.channel),specularColorMapUv:Le&&g(m.specularColorMap.channel),specularIntensityMapUv:qe&&g(m.specularIntensityMap.channel),transmissionMapUv:ht&&g(m.transmissionMap.channel),thicknessMapUv:Vt&&g(m.thicknessMap.channel),alphaMapUv:xt&&g(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(b||E),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!L.attributes.uv&&(Xe||xt),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:S.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Q,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:B,decodeVideoTexture:Xe&&m.map.isVideoTexture===!0&&mt.getTransfer(m.map.colorSpace)===Tt,decodeVideoTextureEmissive:I&&m.emissiveMap.isVideoTexture===!0&&mt.getTransfer(m.emissiveMap.colorSpace)===Tt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===qt,flipSided:m.side===Gn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ii&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ii&&m.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)_.push(v),_.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)})(_,m),(function(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)})(_,m),_.push(r.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=f[m.type],v;if(_){let y=Oi[_];v=rm.clone(y.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,_){let v;for(let y=0,S=h.length;y<S;y++){let C=h[y];if(C.cacheKey===_){v=C,++v.usedTimes;break}}return v===void 0&&(v=new p_(r,_,m,s),h.push(v)),v},releaseProgram:function(m){if(--m.usedTimes===0){let _=h.indexOf(m);h[_]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function g_(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function __(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Lm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Pm(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||__),n.length>1&&n.sort(o||Lm),i.length>1&&i.sort(o||Lm)}}}function v_(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Pm,r.set(e,[i])):t>=n.length?(i=new Pm,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function x_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new ke};break;case"SpotLight":t={position:new R,direction:new R,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var y_=0;function M_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function b_(r){let e=new x_,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new R);let i=new R,s=new je,a=new je;return{setup:function(o){let l=0,c=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,_=0,v=0,y=0,S=0,C=0;o.sort(M_);for(let D=0,G=o.length;D<G;D++){let z=o[D],j=z.color,q=z.intensity,H=z.distance,he=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)l+=j.r*q,c+=j.g*q,h+=j.b*q;else if(z.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(z.sh.coefficients[K],q);C++}else if(z.isDirectionalLight){let K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let re=z.shadow,ce=t.get(z);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,n.directionalShadow[u]=ce,n.directionalShadowMap[u]=he,n.directionalShadowMatrix[u]=z.shadow.matrix,m++}n.directional[u]=K,u++}else if(z.isSpotLight){let K=e.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(j).multiplyScalar(q),K.distance=H,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,n.spot[p]=K;let re=z.shadow;if(z.map&&(n.spotLightMap[y]=z.map,y++,re.updateMatrices(z),z.castShadow&&S++),n.spotLightMatrix[p]=re.matrix,z.castShadow){let ce=t.get(z);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,n.spotShadow[p]=ce,n.spotShadowMap[p]=he,v++}p++}else if(z.isRectAreaLight){let K=e.get(z);K.color.copy(j).multiplyScalar(q),K.halfWidth.set(.5*z.width,0,0),K.halfHeight.set(0,.5*z.height,0),n.rectArea[f]=K,f++}else if(z.isPointLight){let K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),K.distance=z.distance,K.decay=z.decay,z.castShadow){let re=z.shadow,ce=t.get(z);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,ce.shadowCameraNear=re.camera.near,ce.shadowCameraFar=re.camera.far,n.pointShadow[d]=ce,n.pointShadowMap[d]=he,n.pointShadowMatrix[d]=z.shadow.matrix,_++}n.point[d]=K,d++}else if(z.isHemisphereLight){let K=e.get(z);K.skyColor.copy(z.color).multiplyScalar(q),K.groundColor.copy(z.groundColor).multiplyScalar(q),n.hemi[g]=K,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let L=n.hash;L.directionalLength===u&&L.pointLength===d&&L.spotLength===p&&L.rectAreaLength===f&&L.hemiLength===g&&L.numDirectionalShadows===m&&L.numPointShadows===_&&L.numSpotShadows===v&&L.numSpotMaps===y&&L.numLightProbes===C||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,L.directionalLength=u,L.pointLength=d,L.spotLength=p,L.rectAreaLength=f,L.hemiLength=g,L.numDirectionalShadows=m,L.numPointShadows=_,L.numSpotShadows=v,L.numSpotMaps=y,L.numLightProbes=C,n.version=y_++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let _=o[g];if(_.isDirectionalLight){let v=n.directional[c];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),c++}else if(_.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),u++}else if(_.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(f),a.identity(),s.copy(_.matrixWorld),s.premultiply(f),a.extractRotation(s),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(f),h++}else if(_.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(f),p++}}},state:n}}function Dm(r){let e=new b_(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function S_(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Dm(r),e.set(t,[s])):n>=i.length?(s=new Dm(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function T_(r,e,t){let n=new Cr,i=new _e,s=new _e,a=new yt,o=new Sc({depthPacking:jf}),l=new Tc,c={},h=t.maxTextureSize,u={[Fr]:Gn,[Gn]:Fr,[qt]:qt},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new _t;f.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new wt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let _=this.type;function v(L,D){let G=e.update(g);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Zn(i.x,i.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(D,null,G,d,g,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(D,null,G,p,g,null)}function y(L,D,G,z){let j=null,q=G.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(q!==void 0)j=q;else if(j=G.isPointLight===!0?l:o,r.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let H=j.uuid,he=D.uuid,K=c[H];K===void 0&&(K={},c[H]=K);let re=K[he];re===void 0&&(re=j.clone(),K[he]=re,D.addEventListener("dispose",C)),j=re}return j.visible=D.visible,j.wireframe=D.wireframe,j.side=z===Ni?D.shadowSide!==null?D.shadowSide:D.side:D.shadowSide!==null?D.shadowSide:u[D.side],j.alphaMap=D.alphaMap,j.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,j.map=D.map,j.clipShadows=D.clipShadows,j.clippingPlanes=D.clippingPlanes,j.clipIntersection=D.clipIntersection,j.displacementMap=D.displacementMap,j.displacementScale=D.displacementScale,j.displacementBias=D.displacementBias,j.wireframeLinewidth=D.wireframeLinewidth,j.linewidth=D.linewidth,G.isPointLight===!0&&j.isMeshDistanceMaterial===!0&&(r.properties.get(j).light=G),j}function S(L,D,G,z,j){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&j===Ni)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,L.matrixWorld);let H=e.update(L),he=L.material;if(Array.isArray(he)){let K=H.groups;for(let re=0,ce=K.length;re<ce;re++){let Q=K[re],ue=he[Q.materialIndex];if(ue&&ue.visible){let Ce=y(L,ue,z,j);L.onBeforeShadow(r,L,D,G,H,Ce,Q),r.renderBufferDirect(G,null,H,Ce,L,Q),L.onAfterShadow(r,L,D,G,H,Ce,Q)}}}else if(he.visible){let K=y(L,he,z,j);L.onBeforeShadow(r,L,D,G,H,K,null),r.renderBufferDirect(G,null,H,K,L,null),L.onAfterShadow(r,L,D,G,H,K,null)}}let q=L.children;for(let H=0,he=q.length;H<he;H++)S(q[H],D,G,z,j)}function C(L){L.target.removeEventListener("dispose",C);for(let D in c){let G=c[D],z=L.target.uuid;z in G&&(G[z].dispose(),delete G[z])}}this.render=function(L,D,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let z=r.getRenderTarget(),j=r.getActiveCubeFace(),q=r.getActiveMipmapLevel(),H=r.state;H.setBlending(Br),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let he=_!==Ni&&this.type===Ni,K=_===Ni&&this.type!==Ni;for(let re=0,ce=L.length;re<ce;re++){let Q=L[re],ue=Q.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;i.copy(ue.mapSize);let Ce=ue.getFrameExtents();if(i.multiply(Ce),s.copy(ue.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Ce.x),i.x=s.x*Ce.x,ue.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Ce.y),i.y=s.y*Ce.y,ue.mapSize.y=s.y)),ue.map===null||he===!0||K===!0){let De=this.type!==Ni?{minFilter:Bn,magFilter:Bn}:{};ue.map!==null&&ue.map.dispose(),ue.map=new Zn(i.x,i.y,De),ue.map.texture.name=Q.name+".shadowMap",ue.camera.updateProjectionMatrix()}r.setRenderTarget(ue.map),r.clear();let Ge=ue.getViewportCount();for(let De=0;De<Ge;De++){let Xe=ue.getViewport(De);a.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),H.viewport(a),ue.updateMatrices(Q,De),n=ue.getFrustum(),S(D,G,ue.camera,Q,this.type)}ue.isPointLightShadow!==!0&&this.type===Ni&&v(ue,G),ue.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(z,j,q)}}var w_={[Pc]:Dc,[Nc]:Fc,[Uc]:Bc,[Qo]:Oc,[Dc]:Pc,[Fc]:Nc,[Bc]:Uc,[Oc]:Qo};function E_(r,e){let t=new function(){let M=!1,E=new yt,N=null,P=new yt(0,0,0,0);return{setMask:function(ae){N===ae||M||(r.colorMask(ae,ae,ae,ae),N=ae)},setLocked:function(ae){M=ae},setClear:function(ae,W,Y,be,Ae){Ae===!0&&(ae*=be,W*=be,Y*=be),E.set(ae,W,Y,be),P.equals(E)===!1&&(r.clearColor(ae,W,Y,be),P.copy(E))},reset:function(){M=!1,N=null,P.set(-1,0,0,0)}}},n=new function(){let M=!1,E=!1,N=null,P=null,ae=null;return{setReversed:function(W){if(E!==W){let Y=e.get("EXT_clip_control");W?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),E=W;let be=ae;ae=null,this.setClear(be)}},getReversed:function(){return E},setTest:function(W){W?se(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(W){N===W||M||(r.depthMask(W),N=W)},setFunc:function(W){if(E&&(W=w_[W]),P!==W){switch(W){case Pc:r.depthFunc(r.NEVER);break;case Dc:r.depthFunc(r.ALWAYS);break;case Nc:r.depthFunc(r.LESS);break;case Qo:r.depthFunc(r.LEQUAL);break;case Uc:r.depthFunc(r.EQUAL);break;case Oc:r.depthFunc(r.GEQUAL);break;case Fc:r.depthFunc(r.GREATER);break;case Bc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}P=W}},setLocked:function(W){M=W},setClear:function(W){ae!==W&&(E&&(W=1-W),r.clearDepth(W),ae=W)},reset:function(){M=!1,N=null,P=null,ae=null,E=!1}}},i=new function(){let M=!1,E=null,N=null,P=null,ae=null,W=null,Y=null,be=null,Ae=null;return{setTest:function(Se){M||(Se?se(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(Se){E===Se||M||(r.stencilMask(Se),E=Se)},setFunc:function(Se,Pe,Be){N===Se&&P===Pe&&ae===Be||(r.stencilFunc(Se,Pe,Be),N=Se,P=Pe,ae=Be)},setOp:function(Se,Pe,Be){W===Se&&Y===Pe&&be===Be||(r.stencilOp(Se,Pe,Be),W=Se,Y=Pe,be=Be)},setLocked:function(Se){M=Se},setClear:function(Se){Ae!==Se&&(r.clearStencil(Se),Ae=Se)},reset:function(){M=!1,E=null,N=null,P=null,ae=null,W=null,Y=null,be=null,Ae=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,_=null,v=null,y=null,S=new ke(0,0,0),C=0,L=!1,D=null,G=null,z=null,j=null,q=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,K=0,re=r.getParameter(r.VERSION);re.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(re)[1]),he=K>=1):re.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),he=K>=2);let ce=null,Q={},ue=r.getParameter(r.SCISSOR_BOX),Ce=r.getParameter(r.VIEWPORT),Ge=new yt().fromArray(ue),De=new yt().fromArray(Ce);function Xe(M,E,N,P){let ae=new Uint8Array(4),W=r.createTexture();r.bindTexture(M,W),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Y=0;Y<N;Y++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(E,0,r.RGBA,1,1,P,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(E+Y,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return W}let U={};function se(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function ne(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}U[r.TEXTURE_2D]=Xe(r.TEXTURE_2D,r.TEXTURE_2D,1),U[r.TEXTURE_CUBE_MAP]=Xe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[r.TEXTURE_2D_ARRAY]=Xe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),U[r.TEXTURE_3D]=Xe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),se(r.DEPTH_TEST),n.setFunc(Qo),x(!1),I(_u),se(r.CULL_FACE),b(Br);let ee={[Pa]:r.FUNC_ADD,[df]:r.FUNC_SUBTRACT,[pf]:r.FUNC_REVERSE_SUBTRACT};ee[ff]=r.MIN,ee[mf]=r.MAX;let de={[gf]:r.ZERO,[_f]:r.ONE,[vf]:r.SRC_COLOR,[yf]:r.SRC_ALPHA,[Ef]:r.SRC_ALPHA_SATURATE,[Tf]:r.DST_COLOR,[bf]:r.DST_ALPHA,[xf]:r.ONE_MINUS_SRC_COLOR,[Mf]:r.ONE_MINUS_SRC_ALPHA,[wf]:r.ONE_MINUS_DST_COLOR,[Sf]:r.ONE_MINUS_DST_ALPHA,[Af]:r.CONSTANT_COLOR,[Rf]:r.ONE_MINUS_CONSTANT_COLOR,[Cf]:r.CONSTANT_ALPHA,[If]:r.ONE_MINUS_CONSTANT_ALPHA};function b(M,E,N,P,ae,W,Y,be,Ae,Se){if(M!==Br){if(d===!1&&(se(r.BLEND),d=!0),M===uf)ae=ae||E,W=W||N,Y=Y||P,E===f&&ae===_||(r.blendEquationSeparate(ee[E],ee[ae]),f=E,_=ae),N===g&&P===m&&W===v&&Y===y||(r.blendFuncSeparate(de[N],de[P],de[W],de[Y]),g=N,m=P,v=W,y=Y),be.equals(S)!==!1&&Ae===C||(r.blendColor(be.r,be.g,be.b,Ae),S.copy(be),C=Ae),p=M,L=!1;else if(M!==p||Se!==L){if(f===Pa&&_===Pa||(r.blendEquation(r.FUNC_ADD),f=Pa,_=Pa),Se)switch(M){case $o:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zr:r.blendFunc(r.ONE,r.ONE);break;case vu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case $o:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case vu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,m=null,v=null,y=null,S.set(0,0,0),C=0,p=M,L=Se}}else d===!0&&(ne(r.BLEND),d=!1)}function x(M){D!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),D=M)}function I(M){M!==lf?(se(r.CULL_FACE),M!==G&&(M===_u?r.cullFace(r.BACK):M===cf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),G=M}function w(M,E,N){M?(se(r.POLYGON_OFFSET_FILL),j===E&&q===N||(r.polygonOffset(E,N),j=E,q=N)):ne(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:se,disable:ne,bindFramebuffer:function(M,E){return l[M]!==E&&(r.bindFramebuffer(M,E),l[M]=E,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=E),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=E),!0)},drawBuffers:function(M,E){let N=h,P=!1;if(M){N=c.get(E),N===void 0&&(N=[],c.set(E,N));let ae=M.textures;if(N.length!==ae.length||N[0]!==r.COLOR_ATTACHMENT0){for(let W=0,Y=ae.length;W<Y;W++)N[W]=r.COLOR_ATTACHMENT0+W;N.length=ae.length,P=!0}}else N[0]!==r.BACK&&(N[0]=r.BACK,P=!0);P&&r.drawBuffers(N)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:b,setMaterial:function(M,E){M.side===qt?ne(r.CULL_FACE):se(r.CULL_FACE);let N=M.side===Gn;E&&(N=!N),x(N),M.blending===$o&&M.transparent===!1?b(Br):b(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let P=M.stencilWrite;i.setTest(P),P&&(i.setMask(M.stencilWriteMask),i.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),i.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),w(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:x,setCullFace:I,setLineWidth:function(M){M!==z&&(he&&r.lineWidth(M),z=M)},setPolygonOffset:w,setScissorTest:function(M){M?se(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+H-1),ce!==M&&(r.activeTexture(M),ce=M)},bindTexture:function(M,E,N){N===void 0&&(N=ce===null?r.TEXTURE0+H-1:ce);let P=Q[N];P===void 0&&(P={type:void 0,texture:void 0},Q[N]=P),P.type===M&&P.texture===E||(ce!==N&&(r.activeTexture(N),ce=N),r.bindTexture(M,E||U[M]),P.type=M,P.texture=E)},unbindTexture:function(){let M=Q[ce];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,E){let N=a.get(E);N===void 0&&(N=new WeakMap,a.set(E,N));let P=N.get(M);P===void 0&&(P=r.getUniformBlockIndex(E,M.name),N.set(M,P))},uniformBlockBinding:function(M,E){let N=a.get(E).get(M);s.get(E)!==N&&(r.uniformBlockBinding(E,N,M.__bindingPointIndex),s.set(E,N))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){Ge.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),Ge.copy(M))},viewport:function(M){De.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),De.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},ce=null,Q={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,_=null,v=null,y=null,S=new ke(0,0,0),C=0,L=!1,D=null,G=null,z=null,j=null,q=null,Ge.set(0,0,r.canvas.width,r.canvas.height),De.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function A_(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,x){return p?new OffscreenCanvas(b,x):pa("canvas")}function g(b,x,I){let w=1,M=de(b);if((M.width>I||M.height>I)&&(w=I/Math.max(M.width,M.height)),w<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let E=Math.floor(w*M.width),N=Math.floor(w*M.height);u===void 0&&(u=f(E,N));let P=x?f(E,N):u;return P.width=E,P.height=N,P.getContext("2d").drawImage(b,0,0,E,N),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+E+"x"+N+")."),P}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),b}return b}function m(b){return b.generateMipmaps}function _(b){r.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(b,x,I,w,M=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let E=x;if(x===r.RED&&(I===r.FLOAT&&(E=r.R32F),I===r.HALF_FLOAT&&(E=r.R16F),I===r.UNSIGNED_BYTE&&(E=r.R8)),x===r.RED_INTEGER&&(I===r.UNSIGNED_BYTE&&(E=r.R8UI),I===r.UNSIGNED_SHORT&&(E=r.R16UI),I===r.UNSIGNED_INT&&(E=r.R32UI),I===r.BYTE&&(E=r.R8I),I===r.SHORT&&(E=r.R16I),I===r.INT&&(E=r.R32I)),x===r.RG&&(I===r.FLOAT&&(E=r.RG32F),I===r.HALF_FLOAT&&(E=r.RG16F),I===r.UNSIGNED_BYTE&&(E=r.RG8)),x===r.RG_INTEGER&&(I===r.UNSIGNED_BYTE&&(E=r.RG8UI),I===r.UNSIGNED_SHORT&&(E=r.RG16UI),I===r.UNSIGNED_INT&&(E=r.RG32UI),I===r.BYTE&&(E=r.RG8I),I===r.SHORT&&(E=r.RG16I),I===r.INT&&(E=r.RG32I)),x===r.RGB_INTEGER&&(I===r.UNSIGNED_BYTE&&(E=r.RGB8UI),I===r.UNSIGNED_SHORT&&(E=r.RGB16UI),I===r.UNSIGNED_INT&&(E=r.RGB32UI),I===r.BYTE&&(E=r.RGB8I),I===r.SHORT&&(E=r.RGB16I),I===r.INT&&(E=r.RGB32I)),x===r.RGBA_INTEGER&&(I===r.UNSIGNED_BYTE&&(E=r.RGBA8UI),I===r.UNSIGNED_SHORT&&(E=r.RGBA16UI),I===r.UNSIGNED_INT&&(E=r.RGBA32UI),I===r.BYTE&&(E=r.RGBA8I),I===r.SHORT&&(E=r.RGBA16I),I===r.INT&&(E=r.RGBA32I)),x===r.RGB&&(I===r.UNSIGNED_INT_5_9_9_9_REV&&(E=r.RGB9_E5),I===r.UNSIGNED_INT_10F_11F_11F_REV&&(E=r.R11F_G11F_B10F)),x===r.RGBA){let N=M?yo:mt.getTransfer(w);I===r.FLOAT&&(E=r.RGBA32F),I===r.HALF_FLOAT&&(E=r.RGBA16F),I===r.UNSIGNED_BYTE&&(E=N===Tt?r.SRGB8_ALPHA8:r.RGBA8),I===r.UNSIGNED_SHORT_4_4_4_4&&(E=r.RGBA4),I===r.UNSIGNED_SHORT_5_5_5_1&&(E=r.RGB5_A1)}return E!==r.R16F&&E!==r.R32F&&E!==r.RG16F&&E!==r.RG32F&&E!==r.RGBA16F&&E!==r.RGBA32F||e.get("EXT_color_buffer_float"),E}function S(b,x){let I;return b?x===null||x===ws||x===Fa?I=r.DEPTH24_STENCIL8:x===Jn?I=r.DEPTH32F_STENCIL8:x===Ua&&(I=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ws||x===Fa?I=r.DEPTH_COMPONENT24:x===Jn?I=r.DEPTH_COMPONENT32F:x===Ua&&(I=r.DEPTH_COMPONENT16),I}function C(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Bn&&b.minFilter!==An?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function L(b){let x=b.target;x.removeEventListener("dispose",L),(function(I){let w=n.get(I);if(w.__webglInit===void 0)return;let M=I.source,E=d.get(M);if(E){let N=E[w.__cacheKey];N.usedTimes--,N.usedTimes===0&&G(I),Object.keys(E).length===0&&d.delete(M)}n.remove(I)})(x),x.isVideoTexture&&h.delete(x)}function D(b){let x=b.target;x.removeEventListener("dispose",D),(function(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(w.__webglFramebuffer[E]))for(let N=0;N<w.__webglFramebuffer[E].length;N++)r.deleteFramebuffer(w.__webglFramebuffer[E][N]);else r.deleteFramebuffer(w.__webglFramebuffer[E]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[E])}else{if(Array.isArray(w.__webglFramebuffer))for(let E=0;E<w.__webglFramebuffer.length;E++)r.deleteFramebuffer(w.__webglFramebuffer[E]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let E=0;E<w.__webglColorRenderbuffer.length;E++)w.__webglColorRenderbuffer[E]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[E]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let M=I.textures;for(let E=0,N=M.length;E<N;E++){let P=n.get(M[E]);P.__webglTexture&&(r.deleteTexture(P.__webglTexture),a.memory.textures--),n.remove(M[E])}n.remove(I)})(x)}function G(b){let x=n.get(b);r.deleteTexture(x.__webglTexture);let I=b.source;delete d.get(I)[x.__cacheKey],a.memory.textures--}let z=0;function j(b,x){let I=n.get(b);if(b.isVideoTexture&&(function(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())})(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&I.__version!==b.version){let w=b.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(w.complete!==!1)return void Q(I,b,x);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else b.isExternalTexture&&(I.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,I.__webglTexture,r.TEXTURE0+x)}let q={[Ei]:r.REPEAT,[wr]:r.CLAMP_TO_EDGE,[Er]:r.MIRRORED_REPEAT},H={[Bn]:r.NEAREST,[Gc]:r.NEAREST_MIPMAP_NEAREST,[Ts]:r.NEAREST_MIPMAP_LINEAR,[An]:r.LINEAR,[Na]:r.LINEAR_MIPMAP_NEAREST,[Ui]:r.LINEAR_MIPMAP_LINEAR},he={[Yf]:r.NEVER,[em]:r.ALWAYS,[Zf]:r.LESS,[nd]:r.LEQUAL,[Kf]:r.EQUAL,[Qf]:r.GEQUAL,[Jf]:r.GREATER,[$f]:r.NOTEQUAL};function K(b,x){if(x.type!==Jn||e.has("OES_texture_float_linear")!==!1||x.magFilter!==An&&x.magFilter!==Na&&x.magFilter!==Ts&&x.magFilter!==Ui&&x.minFilter!==An&&x.minFilter!==Na&&x.minFilter!==Ts&&x.minFilter!==Ui||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,q[x.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,q[x.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,q[x.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,H[x.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,H[x.minFilter]),x.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Bn||x.minFilter!==Ts&&x.minFilter!==Ui||x.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function re(b,x){let I=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",L));let w=x.source,M=d.get(w);M===void 0&&(M={},d.set(w,M));let E=(function(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()})(x);if(E!==b.__cacheKey){M[E]===void 0&&(M[E]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,I=!0),M[E].usedTimes++;let N=M[b.__cacheKey];N!==void 0&&(M[b.__cacheKey].usedTimes--,N.usedTimes===0&&G(x)),b.__cacheKey=E,b.__webglTexture=M[E].texture}return I}function ce(b,x,I){return Math.floor(Math.floor(b/I)/x)}function Q(b,x,I){let w=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(w=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(w=r.TEXTURE_3D);let M=re(b,x),E=x.source;t.bindTexture(w,b.__webglTexture,r.TEXTURE0+I);let N=n.get(E);if(E.version!==N.__version||M===!0){t.activeTexture(r.TEXTURE0+I);let P=mt.getPrimaries(mt.workingColorSpace),ae=x.colorSpace===Es?null:mt.getPrimaries(x.colorSpace),W=x.colorSpace===Es||P===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let Y=g(x.image,!1,i.maxTextureSize);Y=ee(x,Y);let be=s.convert(x.format,x.colorSpace),Ae=s.convert(x.type),Se,Pe=y(x.internalFormat,be,Ae,x.colorSpace,x.isVideoTexture);K(w,x);let Be=x.mipmaps,He=x.isVideoTexture!==!0,$e=N.__version===void 0||M===!0,st=E.dataReady,gt=C(x,Y);if(x.isDepthTexture)Pe=S(x.format===nl,x.type),$e&&(He?t.texStorage2D(r.TEXTURE_2D,1,Pe,Y.width,Y.height):t.texImage2D(r.TEXTURE_2D,0,Pe,Y.width,Y.height,0,be,Ae,null));else if(x.isDataTexture)if(Be.length>0){He&&$e&&t.texStorage2D(r.TEXTURE_2D,gt,Pe,Be[0].width,Be[0].height);for(let Le=0,qe=Be.length;Le<qe;Le++)Se=Be[Le],He?st&&t.texSubImage2D(r.TEXTURE_2D,Le,0,0,Se.width,Se.height,be,Ae,Se.data):t.texImage2D(r.TEXTURE_2D,Le,Pe,Se.width,Se.height,0,be,Ae,Se.data);x.generateMipmaps=!1}else He?($e&&t.texStorage2D(r.TEXTURE_2D,gt,Pe,Y.width,Y.height),st&&(function(Le,qe,ht,Vt){let ze=Le.updateRanges;if(ze.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,qe.width,qe.height,ht,Vt,qe.data);else{ze.sort((B,Bt)=>B.start-Bt.start);let xt=0;for(let B=1;B<ze.length;B++){let Bt=ze[xt],jt=ze[B],Ut=Bt.start+Bt.count,fi=ce(jt.start,qe.width,4),ji=ce(Bt.start,qe.width,4);jt.start<=Ut+1&&fi===ji&&ce(jt.start+jt.count-1,qe.width,4)===fi?Bt.count=Math.max(Bt.count,jt.start+jt.count-Bt.start):(++xt,ze[xt]=jt)}ze.length=xt+1;let pt=r.getParameter(r.UNPACK_ROW_LENGTH),cn=r.getParameter(r.UNPACK_SKIP_PIXELS),ii=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,qe.width);for(let B=0,Bt=ze.length;B<Bt;B++){let jt=ze[B],Ut=Math.floor(jt.start/4),fi=Math.ceil(jt.count/4),ji=Ut%qe.width,Wr=Math.floor(Ut/qe.width),jr=fi;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ji),r.pixelStorei(r.UNPACK_SKIP_ROWS,Wr),t.texSubImage2D(r.TEXTURE_2D,0,ji,Wr,jr,1,ht,Vt,qe.data)}Le.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,pt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,cn),r.pixelStorei(r.UNPACK_SKIP_ROWS,ii)}})(x,Y,be,Ae)):t.texImage2D(r.TEXTURE_2D,0,Pe,Y.width,Y.height,0,be,Ae,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){He&&$e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,gt,Pe,Be[0].width,Be[0].height,Y.depth);for(let Le=0,qe=Be.length;Le<qe;Le++)if(Se=Be[Le],x.format!==$n)if(be!==null)if(He){if(st)if(x.layerUpdates.size>0){let ht=cd(Se.width,Se.height,x.format,x.type);for(let Vt of x.layerUpdates){let ze=Se.data.subarray(Vt*ht/Se.data.BYTES_PER_ELEMENT,(Vt+1)*ht/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Le,0,0,Vt,Se.width,Se.height,1,be,ze)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Le,0,0,0,Se.width,Se.height,Y.depth,be,Se.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Le,Pe,Se.width,Se.height,Y.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?st&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Le,0,0,0,Se.width,Se.height,Y.depth,be,Ae,Se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Le,Pe,Se.width,Se.height,Y.depth,0,be,Ae,Se.data)}else{He&&$e&&t.texStorage2D(r.TEXTURE_2D,gt,Pe,Be[0].width,Be[0].height);for(let Le=0,qe=Be.length;Le<qe;Le++)Se=Be[Le],x.format!==$n?be!==null?He?st&&t.compressedTexSubImage2D(r.TEXTURE_2D,Le,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(r.TEXTURE_2D,Le,Pe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?st&&t.texSubImage2D(r.TEXTURE_2D,Le,0,0,Se.width,Se.height,be,Ae,Se.data):t.texImage2D(r.TEXTURE_2D,Le,Pe,Se.width,Se.height,0,be,Ae,Se.data)}else if(x.isDataArrayTexture)if(He){if($e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,gt,Pe,Y.width,Y.height,Y.depth),st)if(x.layerUpdates.size>0){let Le=cd(Y.width,Y.height,x.format,x.type);for(let qe of x.layerUpdates){let ht=Y.data.subarray(qe*Le/Y.data.BYTES_PER_ELEMENT,(qe+1)*Le/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,qe,Y.width,Y.height,1,be,Ae,ht)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,be,Ae,Y.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Pe,Y.width,Y.height,Y.depth,0,be,Ae,Y.data);else if(x.isData3DTexture)He?($e&&t.texStorage3D(r.TEXTURE_3D,gt,Pe,Y.width,Y.height,Y.depth),st&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,be,Ae,Y.data)):t.texImage3D(r.TEXTURE_3D,0,Pe,Y.width,Y.height,Y.depth,0,be,Ae,Y.data);else if(x.isFramebufferTexture){if($e)if(He)t.texStorage2D(r.TEXTURE_2D,gt,Pe,Y.width,Y.height);else{let Le=Y.width,qe=Y.height;for(let ht=0;ht<gt;ht++)t.texImage2D(r.TEXTURE_2D,ht,Pe,Le,qe,0,be,Ae,null),Le>>=1,qe>>=1}}else if(Be.length>0){if(He&&$e){let Le=de(Be[0]);t.texStorage2D(r.TEXTURE_2D,gt,Pe,Le.width,Le.height)}for(let Le=0,qe=Be.length;Le<qe;Le++)Se=Be[Le],He?st&&t.texSubImage2D(r.TEXTURE_2D,Le,0,0,be,Ae,Se):t.texImage2D(r.TEXTURE_2D,Le,Pe,be,Ae,Se);x.generateMipmaps=!1}else if(He){if($e){let Le=de(Y);t.texStorage2D(r.TEXTURE_2D,gt,Pe,Le.width,Le.height)}st&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,be,Ae,Y)}else t.texImage2D(r.TEXTURE_2D,0,Pe,be,Ae,Y);m(x)&&_(w),N.__version=E.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ue(b,x,I,w,M,E){let N=s.convert(I.format,I.colorSpace),P=s.convert(I.type),ae=y(I.internalFormat,N,P,I.colorSpace),W=n.get(x),Y=n.get(I);if(Y.__renderTarget=x,!W.__hasExternalTextures){let be=Math.max(1,x.width>>E),Ae=Math.max(1,x.height>>E);M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?t.texImage3D(M,E,ae,be,Ae,x.depth,0,N,P,null):t.texImage2D(M,E,ae,be,Ae,0,N,P,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),ne(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,w,M,Y.__webglTexture,0,se(x)):(M===r.TEXTURE_2D||M>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,w,M,Y.__webglTexture,E),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(b,x,I){if(r.bindRenderbuffer(r.RENDERBUFFER,b),x.depthBuffer){let w=x.depthTexture,M=w&&w.isDepthTexture?w.type:null,E=S(x.stencilBuffer,M),N=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=se(x);ne(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,P,E,x.width,x.height):I?r.renderbufferStorageMultisample(r.RENDERBUFFER,P,E,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,E,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,b)}else{let w=x.textures;for(let M=0;M<w.length;M++){let E=w[M],N=s.convert(E.format,E.colorSpace),P=s.convert(E.type),ae=y(E.internalFormat,N,P,E.colorSpace),W=se(x);I&&ne(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,W,ae,x.width,x.height):ne(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,W,ae,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,ae,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ge(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,b),!x.depthTexture||!x.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let I=n.get(x.depthTexture);I.__renderTarget=x,I.__webglTexture&&x.depthTexture.image.width===x.width&&x.depthTexture.image.height===x.height||(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);let w=I.__webglTexture,M=se(x);if(x.depthTexture.format===tl)ne(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0);else{if(x.depthTexture.format!==nl)throw new Error("Unknown depthTexture format");ne(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0)}}function De(b){let x=n.get(b),I=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let w=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),w){let M=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,w.removeEventListener("dispose",M)};w.addEventListener("dispose",M),x.__depthDisposeCallback=M}x.__boundDepthTexture=w}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");let w=b.texture.mipmaps;w&&w.length>0?Ge(x.__webglFramebuffer[0],b):Ge(x.__webglFramebuffer,b)}else if(I){x.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[w]),x.__webglDepthbuffer[w]===void 0)x.__webglDepthbuffer[w]=r.createRenderbuffer(),Ce(x.__webglDepthbuffer[w],b,!1);else{let M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,E=x.__webglDepthbuffer[w];r.bindRenderbuffer(r.RENDERBUFFER,E),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,E)}}else{let w=b.texture.mipmaps;if(w&&w.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Ce(x.__webglDepthbuffer,b,!1);else{let M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,E=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,E),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,E)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Xe=[],U=[];function se(b){return Math.min(i.maxSamples,b.samples)}function ne(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ee(b,x){let I=b.colorSpace,w=b.format,M=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||I!==ln&&I!==Es&&(mt.getTransfer(I)===Tt?w===$n&&M===Kn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),x}function de(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=function(){let b=z;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),z+=1,b},this.resetTextureUnits=function(){z=0},this.setTexture2D=j,this.setTexture2DArray=function(b,x){let I=n.get(b);b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version?Q(I,b,x):t.bindTexture(r.TEXTURE_2D_ARRAY,I.__webglTexture,r.TEXTURE0+x)},this.setTexture3D=function(b,x){let I=n.get(b);b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version?Q(I,b,x):t.bindTexture(r.TEXTURE_3D,I.__webglTexture,r.TEXTURE0+x)},this.setTextureCube=function(b,x){let I=n.get(b);b.version>0&&I.__version!==b.version?(function(w,M,E){if(M.image.length!==6)return;let N=re(w,M),P=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+E);let ae=n.get(P);if(P.version!==ae.__version||N===!0){t.activeTexture(r.TEXTURE0+E);let W=mt.getPrimaries(mt.workingColorSpace),Y=M.colorSpace===Es?null:mt.getPrimaries(M.colorSpace),be=M.colorSpace===Es||W===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,Se=M.image[0]&&M.image[0].isDataTexture,Pe=[];for(let ze=0;ze<6;ze++)Pe[ze]=Ae||Se?Se?M.image[ze].image:M.image[ze]:g(M.image[ze],!0,i.maxCubemapSize),Pe[ze]=ee(M,Pe[ze]);let Be=Pe[0],He=s.convert(M.format,M.colorSpace),$e=s.convert(M.type),st=y(M.internalFormat,He,$e,M.colorSpace),gt=M.isVideoTexture!==!0,Le=ae.__version===void 0||N===!0,qe=P.dataReady,ht,Vt=C(M,Be);if(K(r.TEXTURE_CUBE_MAP,M),Ae){gt&&Le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,st,Be.width,Be.height);for(let ze=0;ze<6;ze++){ht=Pe[ze].mipmaps;for(let xt=0;xt<ht.length;xt++){let pt=ht[xt];M.format!==$n?He!==null?gt?qe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,pt.width,pt.height,He,pt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,st,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,pt.width,pt.height,He,$e,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,st,pt.width,pt.height,0,He,$e,pt.data)}}}else{if(ht=M.mipmaps,gt&&Le){ht.length>0&&Vt++;let ze=de(Pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,st,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Se){gt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Pe[ze].width,Pe[ze].height,He,$e,Pe[ze].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,st,Pe[ze].width,Pe[ze].height,0,He,$e,Pe[ze].data);for(let xt=0;xt<ht.length;xt++){let pt=ht[xt].image[ze].image;gt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,pt.width,pt.height,He,$e,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,st,pt.width,pt.height,0,He,$e,pt.data)}}else{gt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,He,$e,Pe[ze]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,st,He,$e,Pe[ze]);for(let xt=0;xt<ht.length;xt++){let pt=ht[xt];gt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,He,$e,pt.image[ze]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,st,He,$e,pt.image[ze])}}}m(M)&&_(r.TEXTURE_CUBE_MAP),ae.__version=P.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version})(I,b,x):t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+x)},this.rebindTextures=function(b,x,I){let w=n.get(b);x!==void 0&&ue(w.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),I!==void 0&&De(b)},this.setupRenderTarget=function(b){let x=b.texture,I=n.get(b),w=n.get(x);b.addEventListener("dispose",D);let M=b.textures,E=b.isWebGLCubeRenderTarget===!0,N=M.length>1;if(N||(w.__webglTexture===void 0&&(w.__webglTexture=r.createTexture()),w.__version=x.version,a.memory.textures++),E){I.__webglFramebuffer=[];for(let P=0;P<6;P++)if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer[P]=[];for(let ae=0;ae<x.mipmaps.length;ae++)I.__webglFramebuffer[P][ae]=r.createFramebuffer()}else I.__webglFramebuffer[P]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer=[];for(let P=0;P<x.mipmaps.length;P++)I.__webglFramebuffer[P]=r.createFramebuffer()}else I.__webglFramebuffer=r.createFramebuffer();if(N)for(let P=0,ae=M.length;P<ae;P++){let W=n.get(M[P]);W.__webglTexture===void 0&&(W.__webglTexture=r.createTexture(),a.memory.textures++)}if(b.samples>0&&ne(b)===!1){I.__webglMultisampledFramebuffer=r.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let P=0;P<M.length;P++){let ae=M[P];I.__webglColorRenderbuffer[P]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,I.__webglColorRenderbuffer[P]);let W=s.convert(ae.format,ae.colorSpace),Y=s.convert(ae.type),be=y(ae.internalFormat,W,Y,ae.colorSpace,b.isXRRenderTarget===!0),Ae=se(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,be,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.RENDERBUFFER,I.__webglColorRenderbuffer[P])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(I.__webglDepthRenderbuffer=r.createRenderbuffer(),Ce(I.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(E){t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture),K(r.TEXTURE_CUBE_MAP,x);for(let P=0;P<6;P++)if(x.mipmaps&&x.mipmaps.length>0)for(let ae=0;ae<x.mipmaps.length;ae++)ue(I.__webglFramebuffer[P][ae],b,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,ae);else ue(I.__webglFramebuffer[P],b,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);m(x)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(N){for(let P=0,ae=M.length;P<ae;P++){let W=M[P],Y=n.get(W),be=r.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(be=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(be,Y.__webglTexture),K(be,W),ue(I.__webglFramebuffer,b,W,r.COLOR_ATTACHMENT0+P,be,0),m(W)&&_(be)}t.unbindTexture()}else{let P=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(P=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(P,w.__webglTexture),K(P,x),x.mipmaps&&x.mipmaps.length>0)for(let ae=0;ae<x.mipmaps.length;ae++)ue(I.__webglFramebuffer[ae],b,x,r.COLOR_ATTACHMENT0,P,ae);else ue(I.__webglFramebuffer,b,x,r.COLOR_ATTACHMENT0,P,0);m(x)&&_(P),t.unbindTexture()}b.depthBuffer&&De(b)},this.updateRenderTargetMipmap=function(b){let x=b.textures;for(let I=0,w=x.length;I<w;I++){let M=x[I];if(m(M)){let E=v(b),N=n.get(M).__webglTexture;t.bindTexture(E,N),_(E),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(ne(b)===!1){let x=b.textures,I=b.width,w=b.height,M=r.COLOR_BUFFER_BIT,E=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=n.get(b),P=x.length>1;if(P)for(let W=0;W<x.length;W++)t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer);let ae=b.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let W=0;W<x.length;W++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(M|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(M|=r.STENCIL_BUFFER_BIT)),P){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,N.__webglColorRenderbuffer[W]);let Y=n.get(x[W]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Y,0)}r.blitFramebuffer(0,0,I,w,0,0,I,w,M,r.NEAREST),l===!0&&(Xe.length=0,U.length=0,Xe.push(r.COLOR_ATTACHMENT0+W),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Xe.push(E),U.push(E),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),P)for(let W=0;W<x.length;W++){t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,N.__webglColorRenderbuffer[W]);let Y=n.get(x[W]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.TEXTURE_2D,Y,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let x=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ne}function R_(r,e){return{convert:function(t,n=Es){let i,s=mt.getTransfer(n);if(t===Kn)return r.UNSIGNED_BYTE;if(t===Hc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Wc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Su)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Tu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Mu)return r.BYTE;if(t===bu)return r.SHORT;if(t===Ua)return r.UNSIGNED_SHORT;if(t===Vc)return r.INT;if(t===ws)return r.UNSIGNED_INT;if(t===Jn)return r.FLOAT;if(t===Oa)return r.HALF_FLOAT;if(t===Vf)return r.ALPHA;if(t===Hf)return r.RGB;if(t===$n)return r.RGBA;if(t===tl)return r.DEPTH_COMPONENT;if(t===nl)return r.DEPTH_STENCIL;if(t===jc)return r.RED;if(t===Xc)return r.RED_INTEGER;if(t===Wf)return r.RG;if(t===wu)return r.RG_INTEGER;if(t===Eu)return r.RGBA_INTEGER;if(t===qc||t===Yc||t===Zc||t===Kc)if(s===Tt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===qc)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Yc)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Zc)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Kc)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===qc)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Yc)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Zc)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Kc)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Au||t===Ru||t===Cu||t===Iu){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Au)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ru)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Cu)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Iu)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Lu||t===Pu||t===Du){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Lu||t===Pu)return s===Tt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Du)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Nu||t===Uu||t===Ou||t===Fu||t===Bu||t===zu||t===ku||t===Gu||t===Vu||t===Hu||t===Wu||t===ju||t===Xu||t===qu){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Nu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Uu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ou)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Fu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Bu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===zu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ku)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Gu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Vu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Hu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Wu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ju)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Xu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===qu)return s===Tt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Yu||t===Zu||t===Ku){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Yu)return s===Tt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Zu)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ku)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ju||t===$u||t===Qu||t===ed){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Ju)return i.COMPRESSED_RED_RGTC1_EXT;if(t===$u)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Qu)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ed)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Fa?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Uo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends sr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=typeof XRWebGLBinding<"u",m=new bd,_={},v=t.getContextAttributes(),y=null,S=null,C=[],L=[],D=new _e,G=null,z=new Zt;z.viewport=new yt;let j=new Zt;j.viewport=new yt;let q=[z,j],H=new Lc,he=null,K=null;function re(U){let se=L.indexOf(U.inputSource);if(se===-1)return;let ne=C[se];ne!==void 0&&(ne.update(U.inputSource,U.frame,c||a),ne.dispatchEvent({type:U.type,data:U.inputSource}))}function ce(){i.removeEventListener("select",re),i.removeEventListener("selectstart",re),i.removeEventListener("selectend",re),i.removeEventListener("squeeze",re),i.removeEventListener("squeezestart",re),i.removeEventListener("squeezeend",re),i.removeEventListener("end",ce),i.removeEventListener("inputsourceschange",Q);for(let U=0;U<C.length;U++){let se=L[U];se!==null&&(L[U]=null,C[U].disconnect(se))}he=null,K=null,m.reset();for(let U in _)delete _[U];e.setRenderTarget(y),p=null,d=null,u=null,i=null,S=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}function Q(U){for(let se=0;se<U.removed.length;se++){let ne=U.removed[se],ee=L.indexOf(ne);ee>=0&&(L[ee]=null,C[ee].disconnect(ne))}for(let se=0;se<U.added.length;se++){let ne=U.added[se],ee=L.indexOf(ne);if(ee===-1){for(let b=0;b<C.length;b++){if(b>=L.length){L.push(ne),ee=b;break}if(L[b]===null){L[b]=ne,ee=b;break}}if(ee===-1)break}let de=C[ee];de&&de.connect(ne)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let se=C[U];return se===void 0&&(se=new _a,C[U]=se),se.getTargetRaySpace()},this.getControllerGrip=function(U){let se=C[U];return se===void 0&&(se=new _a,C[U]=se),se.getGripSpace()},this.getHand=function(U){let se=C[U];return se===void 0&&(se=new _a,C[U]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(U){s=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",re),i.addEventListener("selectstart",re),i.addEventListener("selectend",re),i.addEventListener("squeeze",re),i.addEventListener("squeezestart",re),i.addEventListener("squeezeend",re),i.addEventListener("end",ce),i.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(D),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ne=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?nl:tl,ne=v.stencil?Fa:ws);let de={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(de),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Zn(d.textureWidth,d.textureHeight,{format:$n,type:Kn,depthTexture:new _s(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Xe.setContext(i),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let ue=new R,Ce=new R;function Ge(U,se){se===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(se.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let se=U.near,ne=U.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),H.near=j.near=z.near=se,H.far=j.far=z.far=ne,he===H.near&&K===H.far||(i.updateRenderState({depthNear:H.near,depthFar:H.far}),he=H.near,K=H.far),H.layers.mask=6|U.layers.mask,z.layers.mask=3&H.layers.mask,j.layers.mask=5&H.layers.mask;let ee=U.parent,de=H.cameras;Ge(H,ee);for(let b=0;b<de.length;b++)Ge(de[b],ee);de.length===2?(function(b,x,I){ue.setFromMatrixPosition(x.matrixWorld),Ce.setFromMatrixPosition(I.matrixWorld);let w=ue.distanceTo(Ce),M=x.projectionMatrix.elements,E=I.projectionMatrix.elements,N=M[14]/(M[10]-1),P=M[14]/(M[10]+1),ae=(M[9]+1)/M[5],W=(M[9]-1)/M[5],Y=(M[8]-1)/M[0],be=(E[8]+1)/E[0],Ae=N*Y,Se=N*be,Pe=w/(-Y+be),Be=Pe*-Y;if(x.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(Be),b.translateZ(Pe),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),M[10]===-1)b.projectionMatrix.copy(x.projectionMatrix),b.projectionMatrixInverse.copy(x.projectionMatrixInverse);else{let He=N+Pe,$e=P+Pe,st=Ae-Be,gt=Se+(w-Be),Le=ae*P/$e*He,qe=W*P/$e*He;b.projectionMatrix.makePerspective(st,gt,Le,qe,He,$e),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}})(H,z,j):H.projectionMatrix.copy(z.projectionMatrix),(function(b,x,I){I===null?b.matrix.copy(x.matrixWorld):(b.matrix.copy(I.matrixWorld),b.matrix.invert(),b.matrix.multiply(x.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(x.projectionMatrix),b.projectionMatrixInverse.copy(x.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*us*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(U,H,ee)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(U){return _[U]};let De=null,Xe=new Nm;Xe.setAnimationLoop(function(U,se){if(h=se.getViewerPose(c||a),f=se,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ee=!1;ne.length!==H.cameras.length&&(H.cameras.length=0,ee=!0);for(let b=0;b<ne.length;b++){let x=ne[b],I=null;if(p!==null)I=p.getViewport(x);else{let M=u.getViewSubImage(d,x);I=M.viewport,b===0&&(e.setRenderTargetTextures(S,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(S))}let w=q[b];w===void 0&&(w=new Zt,w.layers.enable(b),w.viewport=new yt,q[b]=w),w.matrix.fromArray(x.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(x.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(I.x,I.y,I.width,I.height),b===0&&(H.matrix.copy(w.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ee===!0&&H.cameras.push(w)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let b=u.getDepthInformation(ne[0]);b&&b.isValid&&b.texture&&m.init(b,i.renderState)}if(de&&de.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let b=0;b<ne.length;b++){let x=ne[b].camera;if(x){let I=_[x];I||(I=new Uo,_[x]=I);let w=u.getCameraImage(x);I.sourceTexture=w}}}}for(let ne=0;ne<C.length;ne++){let ee=L[ne],de=C[ne];ee!==null&&de!==void 0&&de.update(ee,se,c||a)}De&&De(U,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),f=null}),this.setAnimationLoop=function(U){De=U},this.dispose=function(){}}},Cs=new Rn,C_=new je;function I_(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Gn&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Gn&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Cs.copy(l),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),i.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Cs)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,ad(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function L_(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let _=f[m];if(typeof g=="number"||typeof g=="boolean"){if(_!==g)return f[m]=g,!0}else if(_.equals(g)===!1)return _.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let _=m.uniforms,v=0,y=16;for(let C=0,L=_.length;C<L;C++){let D=Array.isArray(_[C])?_[C]:[_[C]];for(let G=0,z=D.length;G<z;G++){let j=D[G],q=Array.isArray(j.value)?j.value:[j.value];for(let H=0,he=q.length;H<he;H++){let K=c(q[H]),re=v%y,ce=re%K.boundary,Q=re+ce;v+=ce,Q!==0&&y-Q<K.storage&&(v+=y-Q),j.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=v,v+=K.storage}}}let S=v%y;S>0&&(v+=y-S),m.__size=v,m.__cache={}})(u),p=(function(m){let _=(function(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let v=r.createBuffer(),y=m.__size,S=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,y,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let _=i[m.id],v=m.uniforms,y=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let S=0,C=v.length;S<C;S++){let L=Array.isArray(v[S])?v[S]:[v[S]];for(let D=0,G=L.length;D<G;D++){let z=L[D];if(l(z,S,D,y)===!0){let j=z.__offset,q=Array.isArray(z.value)?z.value:[z.value],H=0;for(let he=0;he<q.length;he++){let K=q[he],re=c(K);typeof K=="number"||typeof K=="boolean"?(z.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,j+H,z.__data)):K.isMatrix3?(z.__data[0]=K.elements[0],z.__data[1]=K.elements[1],z.__data[2]=K.elements[2],z.__data[3]=0,z.__data[4]=K.elements[3],z.__data[5]=K.elements[4],z.__data[6]=K.elements[5],z.__data[7]=0,z.__data[8]=K.elements[6],z.__data[9]=K.elements[7],z.__data[10]=K.elements[8],z.__data[11]=0):(K.toArray(z.__data,H),H+=re.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,j,z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var th=class{constructor(e={}){let{canvas:t=tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,_=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=Ht;let L=0,D=0,G=null,z=-1,j=null,q=new yt,H=new yt,he=null,K=new ke(0),re=0,ce=t.width,Q=t.height,ue=1,Ce=null,Ge=null,De=new yt(0,0,ce,Q),Xe=new yt(0,0,ce,Q),U=!1,se=new Cr,ne=!1,ee=!1,de=new je,b=new R,x=new yt,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function M(){return G===null?ue:1}let E,N,P,ae,W,Y,be,Ae,Se,Pe,Be,He,$e,st,gt,Le,qe,ht,Vt,ze,xt,pt,cn,ii,B=n;function Bt(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fi,!1),t.addEventListener("webglcontextrestored",ji,!1),t.addEventListener("webglcontextcreationerror",Wr,!1),B===null){let $="webgl2";if(B=Bt($,A),B===null)throw Bt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function jt(){E=new p0(B),E.init(),pt=new R_(B,E),N=new l0(B,E,e,pt),P=new E_(B,E),N.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),ae=new g0(B),W=new g_,Y=new A_(B,E,P,W,N,pt,ae),be=new h0(S),Ae=new d0(S),Se=new i0(B),cn=new a0(B,Se),Pe=new f0(B,Se,ae,cn),Be=new v0(B,Pe,Se,ae),Vt=new _0(B,N,Y),Le=new c0(W),He=new m_(S,be,Ae,E,N,cn,Le),$e=new I_(S,W),st=new v_,gt=new S_(E),ht=new s0(S,be,Ae,P,Be,p,l),qe=new T_(S,Be,N),ii=new L_(B,ae,N,P),ze=new o0(B,E,ae),xt=new m0(B,E,ae),ae.programs=He.programs,S.capabilities=N,S.extensions=E,S.properties=W,S.renderLists=st,S.shadowMap=qe,S.state=P,S.info=ae}jt();let Ut=new Sd(S,B);function fi(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ji(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=ae.autoReset,$=qe.enabled,le=qe.autoUpdate,fe=qe.needsUpdate,te=qe.type;jt(),ae.autoReset=A,qe.enabled=$,qe.autoUpdate=le,qe.needsUpdate=fe,qe.type=te}function Wr(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function jr(A){let $=A.target;$.removeEventListener("dispose",jr),(function(le){(function(fe){let te=W.get(fe).programs;te!==void 0&&(te.forEach(function(ve){He.releaseProgram(ve)}),fe.isShaderMaterial&&He.releaseShaderCache(fe))})(le),W.remove(le)})($)}function Fs(A,$,le){A.transparent===!0&&A.side===qt&&A.forceSinglePass===!1?(A.side=Gn,A.needsUpdate=!0,Bs(A,$,le),A.side=Fr,A.needsUpdate=!0,Bs(A,$,le),A.side=qt):Bs(A,$,le)}this.xr=Ut,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=E.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=E.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A!==void 0&&(ue=A,this.setSize(ce,Q,!1))},this.getSize=function(A){return A.set(ce,Q)},this.setSize=function(A,$,le=!0){Ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ce=A,Q=$,t.width=Math.floor(A*ue),t.height=Math.floor($*ue),le===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$))},this.getDrawingBufferSize=function(A){return A.set(ce*ue,Q*ue).floor()},this.setDrawingBufferSize=function(A,$,le){ce=A,Q=$,ue=le,t.width=Math.floor(A*le),t.height=Math.floor($*le),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(De)},this.setViewport=function(A,$,le,fe){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,$,le,fe),P.viewport(q.copy(De).multiplyScalar(ue).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,$,le,fe){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,$,le,fe),P.scissor(H.copy(Xe).multiplyScalar(ue).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(A){P.setScissorTest(U=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){Ge=A},this.getClearColor=function(A){return A.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,le=!0){let fe=0;if(A){let te=!1;if(G!==null){let ve=G.texture.format;te=ve===Eu||ve===wu||ve===Xc}if(te){let ve=G.texture.type,Ie=ve===Kn||ve===ws||ve===Ua||ve===Fa||ve===Hc||ve===Wc,Oe=ht.getClearColor(),Fe=ht.getClearAlpha(),Qe=Oe.r,et=Oe.g,Ke=Oe.b;Ie?(f[0]=Qe,f[1]=et,f[2]=Ke,f[3]=Fe,B.clearBufferuiv(B.COLOR,0,f)):(g[0]=Qe,g[1]=et,g[2]=Ke,g[3]=Fe,B.clearBufferiv(B.COLOR,0,g))}else fe|=B.COLOR_BUFFER_BIT}$&&(fe|=B.DEPTH_BUFFER_BIT),le&&(fe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fi,!1),t.removeEventListener("webglcontextrestored",ji,!1),t.removeEventListener("webglcontextcreationerror",Wr,!1),ht.dispose(),st.dispose(),gt.dispose(),W.dispose(),be.dispose(),Ae.dispose(),Be.dispose(),cn.dispose(),ii.dispose(),He.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Za),Ut.removeEventListener("sessionend",Ka),mi.stop()},this.renderBufferDirect=function(A,$,le,fe,te,ve){$===null&&($=I);let Ie=te.isMesh&&te.matrixWorld.determinant()<0,Oe=(function(at,It,Yt,lt,Je){It.isScene!==!0&&(It=I),Y.resetTextureUnits();let rn=It.fog,Vs=lt.isMeshStandardMaterial?It.environment:null,Zr=G===null?S.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ln,In=(lt.isMeshStandardMaterial?Ae:be).get(lt.envMap||Vs),Ln=lt.vertexColors===!0&&!!Yt.attributes.color&&Yt.attributes.color.itemSize===4,gi=!!Yt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Sn=!!Yt.morphAttributes.position,Hs=!!Yt.morphAttributes.normal,_i=!!Yt.morphAttributes.color,mr=hr;lt.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(mr=S.toneMapping));let Kr=Yt.morphAttributes.position||Yt.morphAttributes.normal||Yt.morphAttributes.color,Jr=Kr!==void 0?Kr.length:0,nt=W.get(lt),Ws=_.state.lights;if(ne===!0&&(ee===!0||at!==j)){let wn=at===j&&lt.id===z;Le.setState(lt,at,wn)}let gn=!1;lt.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Ws.state.version||nt.outputColorSpace!==Zr||Je.isBatchedMesh&&nt.batching===!1?gn=!0:Je.isBatchedMesh||nt.batching!==!0?Je.isBatchedMesh&&nt.batchingColor===!0&&Je.colorTexture===null||Je.isBatchedMesh&&nt.batchingColor===!1&&Je.colorTexture!==null||Je.isInstancedMesh&&nt.instancing===!1?gn=!0:Je.isInstancedMesh||nt.instancing!==!0?Je.isSkinnedMesh&&nt.skinning===!1?gn=!0:Je.isSkinnedMesh||nt.skinning!==!0?Je.isInstancedMesh&&nt.instancingColor===!0&&Je.instanceColor===null||Je.isInstancedMesh&&nt.instancingColor===!1&&Je.instanceColor!==null||Je.isInstancedMesh&&nt.instancingMorph===!0&&Je.morphTexture===null||Je.isInstancedMesh&&nt.instancingMorph===!1&&Je.morphTexture!==null||nt.envMap!==In||lt.fog===!0&&nt.fog!==rn?gn=!0:nt.numClippingPlanes===void 0||nt.numClippingPlanes===Le.numPlanes&&nt.numIntersection===Le.numIntersection?(nt.vertexAlphas!==Ln||nt.vertexTangents!==gi||nt.morphTargets!==Sn||nt.morphNormals!==Hs||nt.morphColors!==_i||nt.toneMapping!==mr||nt.morphTargetsCount!==Jr)&&(gn=!0):gn=!0:gn=!0:gn=!0:gn=!0:(gn=!0,nt.__version=lt.version);let ri=nt.currentProgram;gn===!0&&(ri=Bs(lt,It,Je));let mh=!1,gr=!1,vi=!1,Xt=ri.getUniforms(),Tn=nt.uniforms;if(P.useProgram(ri.program)&&(mh=!0,gr=!0,vi=!0),lt.id!==z&&(z=lt.id,gr=!0),mh||j!==at){P.buffers.depth.getReversed()&&at.reversedDepth!==!0&&(at._reversedDepth=!0,at.updateProjectionMatrix()),Xt.setValue(B,"projectionMatrix",at.projectionMatrix),Xt.setValue(B,"viewMatrix",at.matrixWorldInverse);let wn=Xt.map.cameraPosition;wn!==void 0&&wn.setValue(B,b.setFromMatrixPosition(at.matrixWorld)),N.logarithmicDepthBuffer&&Xt.setValue(B,"logDepthBufFC",2/(Math.log(at.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Xt.setValue(B,"isOrthographic",at.isOrthographicCamera===!0),j!==at&&(j=at,gr=!0,vi=!0)}if(Je.isSkinnedMesh){Xt.setOptional(B,Je,"bindMatrix"),Xt.setOptional(B,Je,"bindMatrixInverse");let wn=Je.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Xt.setValue(B,"boneTexture",wn.boneTexture,Y))}Je.isBatchedMesh&&(Xt.setOptional(B,Je,"batchingTexture"),Xt.setValue(B,"batchingTexture",Je._matricesTexture,Y),Xt.setOptional(B,Je,"batchingIdTexture"),Xt.setValue(B,"batchingIdTexture",Je._indirectTexture,Y),Xt.setOptional(B,Je,"batchingColorTexture"),Je._colorsTexture!==null&&Xt.setValue(B,"batchingColorTexture",Je._colorsTexture,Y));let js=Yt.morphAttributes;js.position===void 0&&js.normal===void 0&&js.color===void 0||Vt.update(Je,Yt,ri),(gr||nt.receiveShadow!==Je.receiveShadow)&&(nt.receiveShadow=Je.receiveShadow,Xt.setValue(B,"receiveShadow",Je.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Tn.envMap.value=In,Tn.flipEnvMap.value=In.isCubeTexture&&In.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&It.environment!==null&&(Tn.envMapIntensity.value=It.environmentIntensity),gr&&(Xt.setValue(B,"toneMappingExposure",S.toneMappingExposure),nt.needsLights&&(Jt=vi,(Hn=Tn).ambientLightColor.needsUpdate=Jt,Hn.lightProbe.needsUpdate=Jt,Hn.directionalLights.needsUpdate=Jt,Hn.directionalLightShadows.needsUpdate=Jt,Hn.pointLights.needsUpdate=Jt,Hn.pointLightShadows.needsUpdate=Jt,Hn.spotLights.needsUpdate=Jt,Hn.spotLightShadows.needsUpdate=Jt,Hn.rectAreaLights.needsUpdate=Jt,Hn.hemisphereLights.needsUpdate=Jt),rn&&lt.fog===!0&&$e.refreshFogUniforms(Tn,rn),$e.refreshMaterialUniforms(Tn,lt,ue,Q,_.state.transmissionRenderTarget[at.id]),ka.upload(B,zs(nt),Tn,Y));var Hn,Jt;if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ka.upload(B,zs(nt),Tn,Y),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Xt.setValue(B,"center",Je.center),Xt.setValue(B,"modelViewMatrix",Je.modelViewMatrix),Xt.setValue(B,"normalMatrix",Je.normalMatrix),Xt.setValue(B,"modelMatrix",Je.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let wn=lt.uniformsGroups;for(let Ja=0,gh=wn.length;Ja<gh;Ja++){let pl=wn[Ja];ii.update(pl,ri),ii.bind(pl,ri)}}return ri})(A,$,le,fe,te);P.setMaterial(fe,Ie);let Fe=le.index,Qe=1;if(fe.wireframe===!0){if(Fe=Pe.getWireframeAttribute(le),Fe===void 0)return;Qe=2}let et=le.drawRange,Ke=le.attributes.position,tt=et.start*Qe,Ct=(et.start+et.count)*Qe;ve!==null&&(tt=Math.max(tt,ve.start*Qe),Ct=Math.min(Ct,(ve.start+ve.count)*Qe)),Fe!==null?(tt=Math.max(tt,0),Ct=Math.min(Ct,Fe.count)):Ke!=null&&(tt=Math.max(tt,0),Ct=Math.min(Ct,Ke.count));let zt=Ct-tt;if(zt<0||zt===1/0)return;let kt;cn.setup(te,fe,Oe,le,Fe);let Mt=ze;if(Fe!==null&&(kt=Se.get(Fe),Mt=xt,Mt.setIndex(kt)),te.isMesh)fe.wireframe===!0?(P.setLineWidth(fe.wireframeLinewidth*M()),Mt.setMode(B.LINES)):Mt.setMode(B.TRIANGLES);else if(te.isLine){let at=fe.linewidth;at===void 0&&(at=1),P.setLineWidth(at*M()),te.isLineSegments?Mt.setMode(B.LINES):te.isLineLoop?Mt.setMode(B.LINE_LOOP):Mt.setMode(B.LINE_STRIP)}else te.isPoints?Mt.setMode(B.POINTS):te.isSprite&&Mt.setMode(B.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(E.get("WEBGL_multi_draw"))Mt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let at=te._multiDrawStarts,It=te._multiDrawCounts,Yt=te._multiDrawCount,lt=Fe?Se.get(Fe).bytesPerElement:1,Je=W.get(fe).currentProgram.getUniforms();for(let rn=0;rn<Yt;rn++)Je.setValue(B,"_gl_DrawID",rn),Mt.render(at[rn]/lt,It[rn])}else if(te.isInstancedMesh)Mt.renderInstances(tt,zt,te.count);else if(le.isInstancedBufferGeometry){let at=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,It=Math.min(le.instanceCount,at);Mt.renderInstances(tt,zt,It)}else Mt.render(tt,zt)},this.compile=function(A,$,le=null){le===null&&(le=A),_=gt.get(le),_.init($),y.push(_),le.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(_.pushLight(te),te.castShadow&&_.pushShadow(te))}),A!==le&&A.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(_.pushLight(te),te.castShadow&&_.pushShadow(te))}),_.setupLights();let fe=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let ve=te.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let Oe=ve[Ie];Fs(Oe,le,te),fe.add(Oe)}else Fs(ve,le,te),fe.add(ve)}),_=y.pop(),fe},this.compileAsync=function(A,$,le=null){let fe=this.compile(A,$,le);return new Promise(te=>{function ve(){fe.forEach(function(Ie){W.get(Ie).currentProgram.isReady()&&fe.delete(Ie)}),fe.size!==0?setTimeout(ve,10):te(A)}E.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Xi=null;function Za(){mi.stop()}function Ka(){mi.start()}let mi=new Nm;function Xr(A,$,le,fe){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||se.intersectsSprite(A)){fe&&x.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let ve=Be.update(A),Ie=A.material;Ie.visible&&m.push(A,ve,Ie,le,x.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||se.intersectsObject(A))){let ve=Be.update(A),Ie=A.material;if(fe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),x.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),x.copy(ve.boundingSphere.center)),x.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Ie)){let Oe=ve.groups;for(let Fe=0,Qe=Oe.length;Fe<Qe;Fe++){let et=Oe[Fe],Ke=Ie[et.materialIndex];Ke&&Ke.visible&&m.push(A,ve,Ke,le,x.z,et)}}else Ie.visible&&m.push(A,ve,Ie,le,x.z,null)}}let te=A.children;for(let ve=0,Ie=te.length;ve<Ie;ve++)Xr(te[ve],$,le,fe)}function ph(A,$,le,fe){let te=A.opaque,ve=A.transmissive,Ie=A.transparent;_.setupLightsView(le),ne===!0&&Le.setGlobalState(S.clippingPlanes,le),fe&&P.viewport(q.copy(fe)),te.length>0&&qi(te,$,le),ve.length>0&&qi(ve,$,le),Ie.length>0&&qi(Ie,$,le),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function qr(A,$,le,fe){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[fe.id]===void 0&&(_.state.transmissionRenderTarget[fe.id]=new Zn(1,1,{generateMipmaps:!0,type:E.has("EXT_color_buffer_half_float")||E.has("EXT_color_buffer_float")?Oa:Kn,minFilter:Ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let te=_.state.transmissionRenderTarget[fe.id],ve=fe.viewport||q;te.setSize(ve.z*S.transmissionResolutionScale,ve.w*S.transmissionResolutionScale);let Ie=S.getRenderTarget(),Oe=S.getActiveCubeFace(),Fe=S.getActiveMipmapLevel();S.setRenderTarget(te),S.getClearColor(K),re=S.getClearAlpha(),re<1&&S.setClearColor(16777215,.5),S.clear(),w&&ht.render(le);let Qe=S.toneMapping;S.toneMapping=hr;let et=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),_.setupLightsView(fe),ne===!0&&Le.setGlobalState(S.clippingPlanes,fe),qi(A,le,fe),Y.updateMultisampleRenderTarget(te),Y.updateRenderTargetMipmap(te),E.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let tt=0,Ct=$.length;tt<Ct;tt++){let zt=$[tt],kt=zt.object,Mt=zt.geometry,at=zt.material,It=zt.group;if(at.side===qt&&kt.layers.test(fe.layers)){let Yt=at.side;at.side=Gn,at.needsUpdate=!0,Yr(kt,le,fe,Mt,at,It),at.side=Yt,at.needsUpdate=!0,Ke=!0}}Ke===!0&&(Y.updateMultisampleRenderTarget(te),Y.updateRenderTargetMipmap(te))}S.setRenderTarget(Ie,Oe,Fe),S.setClearColor(K,re),et!==void 0&&(fe.viewport=et),S.toneMapping=Qe}function qi(A,$,le){let fe=$.isScene===!0?$.overrideMaterial:null;for(let te=0,ve=A.length;te<ve;te++){let Ie=A[te],Oe=Ie.object,Fe=Ie.geometry,Qe=Ie.group,et=Ie.material;et.allowOverride===!0&&fe!==null&&(et=fe),Oe.layers.test(le.layers)&&Yr(Oe,$,le,Fe,et,Qe)}}function Yr(A,$,le,fe,te,ve){A.onBeforeRender(S,$,le,fe,te,ve),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(S,$,le,fe,A,ve),te.transparent===!0&&te.side===qt&&te.forceSinglePass===!1?(te.side=Gn,te.needsUpdate=!0,S.renderBufferDirect(le,$,fe,te,A,ve),te.side=Fr,te.needsUpdate=!0,S.renderBufferDirect(le,$,fe,te,A,ve),te.side=qt):S.renderBufferDirect(le,$,fe,te,A,ve),A.onAfterRender(S,$,le,fe,te,ve)}function Bs(A,$,le){$.isScene!==!0&&($=I);let fe=W.get(A),te=_.state.lights,ve=_.state.shadowsArray,Ie=te.state.version,Oe=He.getParameters(A,te.state,ve,$,le),Fe=He.getProgramCacheKey(Oe),Qe=fe.programs;fe.environment=A.isMeshStandardMaterial?$.environment:null,fe.fog=$.fog,fe.envMap=(A.isMeshStandardMaterial?Ae:be).get(A.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",jr),Qe=new Map,fe.programs=Qe);let et=Qe.get(Fe);if(et!==void 0){if(fe.currentProgram===et&&fe.lightsStateVersion===Ie)return ks(A,Oe),et}else Oe.uniforms=He.getUniforms(A),A.onBeforeCompile(Oe,S),et=He.acquireProgram(Oe,Fe),Qe.set(Fe,et),fe.uniforms=Oe.uniforms;let Ke=fe.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ke.clippingPlanes=Le.uniform),ks(A,Oe),fe.needsLights=(function(tt){return tt.isMeshLambertMaterial||tt.isMeshToonMaterial||tt.isMeshPhongMaterial||tt.isMeshStandardMaterial||tt.isShadowMaterial||tt.isShaderMaterial&&tt.lights===!0})(A),fe.lightsStateVersion=Ie,fe.needsLights&&(Ke.ambientLightColor.value=te.state.ambient,Ke.lightProbe.value=te.state.probe,Ke.directionalLights.value=te.state.directional,Ke.directionalLightShadows.value=te.state.directionalShadow,Ke.spotLights.value=te.state.spot,Ke.spotLightShadows.value=te.state.spotShadow,Ke.rectAreaLights.value=te.state.rectArea,Ke.ltc_1.value=te.state.rectAreaLTC1,Ke.ltc_2.value=te.state.rectAreaLTC2,Ke.pointLights.value=te.state.point,Ke.pointLightShadows.value=te.state.pointShadow,Ke.hemisphereLights.value=te.state.hemi,Ke.directionalShadowMap.value=te.state.directionalShadowMap,Ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ke.spotShadowMap.value=te.state.spotShadowMap,Ke.spotLightMatrix.value=te.state.spotLightMatrix,Ke.spotLightMap.value=te.state.spotLightMap,Ke.pointShadowMap.value=te.state.pointShadowMap,Ke.pointShadowMatrix.value=te.state.pointShadowMatrix),fe.currentProgram=et,fe.uniformsList=null,et}function zs(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=ka.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function ks(A,$){let le=W.get(A);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}mi.setAnimationLoop(function(A){Xi&&Xi(A)}),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(A){Xi=A,Ut.setAnimationLoop(A),A===null?mi.stop():mi.start()},Ut.addEventListener("sessionstart",Za),Ut.addEventListener("sessionend",Ka),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera($),$=Ut.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,$,G),_=gt.get(A,y.length),_.init($),y.push(_),de.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),se.setFromProjectionMatrix(de,rr,$.reversedDepth),ee=this.localClippingEnabled,ne=Le.init(this.clippingPlanes,ee),m=st.get(A,v.length),m.init(),v.push(m),Ut.enabled===!0&&Ut.isPresenting===!0){let ve=S.xr.getDepthSensingMesh();ve!==null&&Xr(ve,$,-1/0,S.sortObjects)}Xr(A,$,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(Ce,Ge),w=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,w&&ht.addToRenderList(m,A),this.info.render.frame++,ne===!0&&Le.beginShadows();let le=_.state.shadowsArray;qe.render(le,A,$),ne===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=m.opaque,te=m.transmissive;if(_.setupLights(),$.isArrayCamera){let ve=$.cameras;if(te.length>0)for(let Ie=0,Oe=ve.length;Ie<Oe;Ie++)qr(fe,te,A,ve[Ie]);w&&ht.render(A);for(let Ie=0,Oe=ve.length;Ie<Oe;Ie++){let Fe=ve[Ie];ph(m,A,Fe,Fe.viewport)}}else te.length>0&&qr(fe,te,A,$),w&&ht.render(A),ph(m,A,$);G!==null&&D===0&&(Y.updateMultisampleRenderTarget(G),Y.updateRenderTargetMipmap(G)),A.isScene===!0&&A.onAfterRender(S,A,$),cn.resetDefaultState(),z=-1,j=null,y.pop(),y.length>0?(_=y[y.length-1],ne===!0&&Le.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,v.pop(),m=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,$,le){let fe=W.get(A);fe.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),W.get(A.texture).__webglTexture=$,W.get(A.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:le,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let le=W.get(A);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0};let fh=B.createFramebuffer();this.setRenderTarget=function(A,$=0,le=0){G=A,L=$,D=le;let fe=!0,te=null,ve=!1,Ie=!1;if(A){let Oe=W.get(A);if(Oe.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(B.FRAMEBUFFER,null),fe=!1;else if(Oe.__webglFramebuffer===void 0)Y.setupRenderTarget(A);else if(Oe.__hasExternalTextures)Y.rebindTextures(A,W.get(A.texture).__webglTexture,W.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let et=A.depthTexture;if(Oe.__boundDepthTexture!==et){if(et!==null&&W.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);let Qe=W.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(te=Array.isArray(Qe[$])?Qe[$][le]:Qe[$],ve=!0):te=A.samples>0&&Y.useMultisampledRTT(A)===!1?W.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?Qe[le]:Qe,q.copy(A.viewport),H.copy(A.scissor),he=A.scissorTest}else q.copy(De).multiplyScalar(ue).floor(),H.copy(Xe).multiplyScalar(ue).floor(),he=U;if(le!==0&&(te=fh),P.bindFramebuffer(B.FRAMEBUFFER,te)&&fe&&P.drawBuffers(A,te),P.viewport(q),P.scissor(H),P.setScissorTest(he),ve){let Oe=W.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,Oe.__webglTexture,le)}else if(Ie){let Oe=$;for(let Fe=0;Fe<A.textures.length;Fe++){let Qe=W.get(A.textures[Fe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Fe,Qe.__webglTexture,le,Oe)}}else if(A!==null&&le!==0){let Oe=W.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Oe.__webglTexture,le)}z=-1},this.readRenderTargetPixels=function(A,$,le,fe,te,ve,Ie,Oe=0){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){P.bindFramebuffer(B.FRAMEBUFFER,Fe);try{let Qe=A.textures[Oe],et=Qe.format,Ke=Qe.type;if(!N.textureFormatReadable(et))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=A.width-fe&&le>=0&&le<=A.height-te&&(A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Oe),B.readPixels($,le,fe,te,pt.convert(et),pt.convert(Ke),ve))}finally{let Qe=G!==null?W.get(G).__webglFramebuffer:null;P.bindFramebuffer(B.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(A,$,le,fe,te,ve,Ie,Oe=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){if($>=0&&$<=A.width-fe&&le>=0&&le<=A.height-te){P.bindFramebuffer(B.FRAMEBUFFER,Fe);let Qe=A.textures[Oe],et=Qe.format,Ke=Qe.type;if(!N.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,tt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Oe),B.readPixels($,le,fe,te,pt.convert(et),pt.convert(Ke),0);let Ct=G!==null?W.get(G).__webglFramebuffer:null;P.bindFramebuffer(B.FRAMEBUFFER,Ct);let zt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await nm(B,zt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,tt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.deleteBuffer(tt),B.deleteSync(zt),ve}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,le=0){let fe=Math.pow(2,-le),te=Math.floor(A.image.width*fe),ve=Math.floor(A.image.height*fe),Ie=$!==null?$.x:0,Oe=$!==null?$.y:0;Y.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,le,0,0,Ie,Oe,te,ve),P.unbindTexture()};let Gs=B.createFramebuffer(),dl=B.createFramebuffer();this.copyTextureToTexture=function(A,$,le=null,fe=null,te=0,ve=null){let Ie,Oe,Fe,Qe,et,Ke,tt,Ct,zt;ve===null&&(te!==0?(fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=te,te=0):ve=0);let kt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(le!==null)Ie=le.max.x-le.min.x,Oe=le.max.y-le.min.y,Fe=le.isBox3?le.max.z-le.min.z:1,Qe=le.min.x,et=le.min.y,Ke=le.isBox3?le.min.z:0;else{let Ln=Math.pow(2,-te);Ie=Math.floor(kt.width*Ln),Oe=Math.floor(kt.height*Ln),Fe=A.isDataArrayTexture?kt.depth:A.isData3DTexture?Math.floor(kt.depth*Ln):1,Qe=0,et=0,Ke=0}fe!==null?(tt=fe.x,Ct=fe.y,zt=fe.z):(tt=0,Ct=0,zt=0);let Mt=pt.convert($.format),at=pt.convert($.type),It;$.isData3DTexture?(Y.setTexture3D($,0),It=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Y.setTexture2DArray($,0),It=B.TEXTURE_2D_ARRAY):(Y.setTexture2D($,0),It=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);let Yt=B.getParameter(B.UNPACK_ROW_LENGTH),lt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Je=B.getParameter(B.UNPACK_SKIP_PIXELS),rn=B.getParameter(B.UNPACK_SKIP_ROWS),Vs=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,kt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,et),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);let Zr=A.isDataArrayTexture||A.isData3DTexture,In=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let Ln=W.get(A),gi=W.get($),Sn=W.get(Ln.__renderTarget),Hs=W.get(gi.__renderTarget);P.bindFramebuffer(B.READ_FRAMEBUFFER,Sn.__webglFramebuffer),P.bindFramebuffer(B.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let _i=0;_i<Fe;_i++)Zr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(A).__webglTexture,te,Ke+_i),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get($).__webglTexture,ve,zt+_i)),B.blitFramebuffer(Qe,et,Ie,Oe,tt,Ct,Ie,Oe,B.DEPTH_BUFFER_BIT,B.NEAREST);P.bindFramebuffer(B.READ_FRAMEBUFFER,null),P.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||W.has(A)){let Ln=W.get(A),gi=W.get($);P.bindFramebuffer(B.READ_FRAMEBUFFER,Gs),P.bindFramebuffer(B.DRAW_FRAMEBUFFER,dl);for(let Sn=0;Sn<Fe;Sn++)Zr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ln.__webglTexture,te,Ke+Sn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ln.__webglTexture,te),In?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gi.__webglTexture,ve,zt+Sn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gi.__webglTexture,ve),te!==0?B.blitFramebuffer(Qe,et,Ie,Oe,tt,Ct,Ie,Oe,B.COLOR_BUFFER_BIT,B.NEAREST):In?B.copyTexSubImage3D(It,ve,tt,Ct,zt+Sn,Qe,et,Ie,Oe):B.copyTexSubImage2D(It,ve,tt,Ct,Qe,et,Ie,Oe);P.bindFramebuffer(B.READ_FRAMEBUFFER,null),P.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else In?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(It,ve,tt,Ct,zt,Ie,Oe,Fe,Mt,at,kt.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(It,ve,tt,Ct,zt,Ie,Oe,Fe,Mt,kt.data):B.texSubImage3D(It,ve,tt,Ct,zt,Ie,Oe,Fe,Mt,at,kt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,tt,Ct,Ie,Oe,Mt,at,kt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,tt,Ct,kt.width,kt.height,Mt,kt.data):B.texSubImage2D(B.TEXTURE_2D,ve,tt,Ct,Ie,Oe,Mt,at,kt);B.pixelStorei(B.UNPACK_ROW_LENGTH,Yt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Je),B.pixelStorei(B.UNPACK_SKIP_ROWS,rn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vs),ve===0&&$.generateMipmaps&&B.generateMipmap(It),P.unbindTexture()},this.initRenderTarget=function(A){W.get(A).__webglFramebuffer===void 0&&Y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Y.setTextureCube(A,0):A.isData3DTexture?Y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Y.setTexture2DArray(A,0):Y.setTexture2D(A,0),P.unbindTexture()},this.resetState=function(){L=0,D=0,G=null,P.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var{sin:bt,cos:Vn,PI:Mn,hypot:m1}=Math,Ls=Mn*2,Fi=12985151,Va=1400917,Ps=15136511,al=2368076,Qn=13142343,Pt=16772524,kr=6745855,km=16355546,Gm=[kr,16757053];function Vm(r,e){let{scene:t,group:n,batch:i,mesh:s,box:a,rock:o,orb:l,beam:c,cyl:h,glow:u,texture:d,rand:p}=e,f=r===1,g=n(t),m=[],_=[],v=[],y=[],S=[],C=f?3493762:5324920,L=(U,se,ne,ee,de,b,x,I=!1)=>s(U,new or(de,b,6,48),x,se,ne,ee,1,1,1,I);function D(U,se,ne,ee,de,b,x,I){L(U,se,ne,ee,de,b,x,I).rotation.x=Mn/2}function G(U,se,ne,ee,de,b){let x=n(U,se,ne,ee);for(let I=0;I<5;I++){let w=Ls*I/5;h(x,.45*de*bt(w),.45*de*Vn(w),0,0,de*.34,de*1.04,b,5,!0).rotation.z=-w}return x.rotation.y=-Mn/2,x}function z(U,se,ne,ee,de,b){let x=n(U,se,ne,ee);x.scale.setScalar(de),a(x,0,.39,0,1,.78,1,b),a(x,0,.79,0,1.07,.16,1.07,b),a(x,0,.45,0,1.09,.89,.13,Pt,!0),a(x,0,.45,0,.13,.9,1.09,Pt,!0);for(let I of[-1,1])L(x,0,1,.16*I,.16,.043,Pt,!0).rotation.y=Mn/2}function j(U,se,ne,ee,de=!1){let b=n(U,se,0,ne);b.scale.setScalar(ee/5),h(b,0,.63,0,.18,.26,1.4,6698056,9);for(let x=0;x<4;x++){let I=1.58-.29*x,w=1.68+.84*x;if(h(b,0,w,0,.08,I,1.96,de?Va:1196881,11),h(b,0,w+.23,0,.04,I*.91,1.77,Ps,11),de)for(let M=0;M<20;M++){let E=M*Ls/20+x,N=I*(.94+.07*bt(4*E));l(b,N*bt(E),w-.78-.13*bt(4*E),N*Vn(E),.071,.071,.071,[Fi,Pt,16758568,Pt][M%4],!0)}}de&&G(b,0,5.34,0,.46,Pt)}function q(U,se,ne,ee){let de=n(U,se,0,ne);de.scale.setScalar(ee),de.rotation.y=ne>0?-2.54:-.46,a(de,0,1,0,3.6,2,2.6,Fi);for(let b=0;b<9;b++)a(de,0,2+b*.166,0,3.6-.4*b,.18,2.6,Fi);a(de,1,3,-.6,.5,1.7,.5,7357002),a(de,1,3.82,-.6,.68,.16,.68,Ps);for(let b of[-1,1]){a(de,b,2.78,0,2.84,.32,3.2,Ps).rotation.z=-b*.71,a(de,b,1,1.32,.68,.91,.08,Pt,!0),a(de,b,1,1.38,.062,.95,.07,Qn),a(de,b,1,1.38,.74,.07,.07,Qn);for(let x=0;x<10;x++)l(de,b*x*.21,3.38-x*.18,1.55,.062,.062,.062,x%3?Pt:16730148,!0)}a(de,0,.84,1.34,.83,1.68,.1,Va),L(de,0,1.26,1.44,.23,.05,Pt,!0),L(de,0,2.4,1.32,.29,.07,Pt,!0)}function H(U,se,ne,ee){let de=n(U,se,0,ne);de.scale.setScalar(ee),de.rotation.y=-Mn/2;for(let b of[-1,1])h(de,b*2,1.95,0,.18,.34,4,Qn,9),h(de,b*2,2,0,.13,.13,4,Pt,8,!0),o(de,b*2,4.9,0,.42,1,.42,kr,!0);for(let b of[1.74,2,2.24])L(de,0,3.5,0,b,b===2?.12:.025,b===2?Qn:Pt,b!==2);G(de,0,5.75,0,.53,Pt).rotation.y=0}let he=d(2048,1024,(U,se,ne)=>{let ee=U.createLinearGradient(0,0,0,ne);(f?["#060f35","#143667","#5888af","#967eaa","#2a4269"]:["#110935","#332359","#79459d","#e68daa","#362966"]).forEach((x,I)=>ee.addColorStop(I/4,x)),U.fillStyle=ee,U.fillRect(0,0,se,ne),U.globalCompositeOperation="lighter";for(let x=0;x<2;x++)for(let I=0;I<se;I+=2){let w=I/se,M=(.26+.09*x+.08*bt(w*12+x)+.029*bt(w*24))*ne,E=p(.14,.29)*ne,N=f?"74,254,204":"133,98,251",P=U.createLinearGradient(0,M-E,0,M+32);P.addColorStop(0,"rgba("+N+",0)"),P.addColorStop(.88,"rgba("+N+","+(.14+.12*bt(w*28))+")"),P.addColorStop(1,"rgba("+N+",0)"),U.fillStyle=P,U.fillRect(I,M-E,2,E+32)}for(let x=0;x<2400;x++){let I=p(0,se),w=p(0,ne*.74),M=p(.4,2.2);U.fillStyle="rgba(255,241,209,"+p(.2,.96)+")",U.fillRect(I,w,M,M),x%30===0&&(U.fillRect(I-5,w,12,1),U.fillRect(I,w-5,1,12))}if(U.globalCompositeOperation="source-over",f)for(let x=0;x<3;x++){U.fillStyle=["#6089a5","#415f8c","#304a74"][x],U.beginPath(),U.moveTo(0,ne);for(let I=0;I<=80;I++)U.lineTo(I*se/80,ne*(.52+.08*x+.05*bt(I*.5+x)+p(-.055,.06)));U.lineTo(se,ne),U.fill()}U.translate(se*.736,ne*.215),U.rotate(-.33);let de=f?58:136;U.shadowColor="#ffedc2",U.shadowBlur=37;let b=U.createLinearGradient(0,-de,0,de);if(b.addColorStop(0,"#fff5ca"),b.addColorStop(1,f?"#ffeacc":"#d87cbb"),U.fillStyle=b,U.beginPath(),U.arc(0,0,de,0,Ls),U.fill(),!f)for(let x=0;x<3;x++)U.beginPath(),U.ellipse(0,0,de*(1.62+.1*x),de*(.32+x*.024),0,-.93,Mn+.93),U.strokeStyle="#fff0c9",U.lineWidth=x===1?8:2,U.stroke()});for(let U=0;U<5;U++){let se=Yi(r,U),ne=n(g,se.x,se.y,se.z),ee=n(ne);m.push(ne),h(ee,0,-.34,0,8.13,7.92,.68,f?U===2?9296127:Ps:6640521,64),h(ee,0,-2.31,0,7.92,4.65,3.32,C,18);for(let x=0;x<30;x++){let I=Ls*x/30,w=p(6.38,7.18);o(ee,w*Vn(I),-1.95,w*bt(I),1.12,p(1.5,3.15),1.21,f?7707338:al),x%3===0&&o(ee,7.78*Vn(I),-1.3,7.78*bt(I),.27,p(.8,2.4),.27,f?11921151:12622587)}if(D(ee,0,.015,0,7.74,.038,Pt,!0),f){for(let x=0;x<10;x++){let I=.59+x%5*.47+(x>=5?Mn:0),w=7.53;x%5===2&&U!==2?q(ee,w*Vn(I),w*bt(I),1.04+U*.079):j(ee,w*Vn(I),w*bt(I),p(2.4,5.4),x%3===1)}for(let x=0;x<35;x++){let I=p(0,Ls),w=p(9,17);Math.abs(bt(I))>.66&&(o(ee,w*Vn(I),-2,w*bt(I),3,2.2,3,C),j(ee,w*Vn(I),w*bt(I),p(3,10)))}for(let x of[-3.9,4.5]){for(let w of[-1,1]){h(ee,x,2.6,5*w,.08,.1,5.2,Fi,10);for(let M=0;M<10;M++)h(ee,x,.27+M*.52,5*w,.11,.11,.18,Ps,8)}let I=w=>[x,4.22+.99*(w/15-1)**2,w/3-5];for(let w=0;w<30;w++){let M=I(w);c(ee,M,I(w+1),.019,Va),l(ee,M[0],M[1]-.08,M[2],.072,.115,.072,w%3?Pt:16732485,!0)}}for(let x of[-1,1])for(let I=0;I<27;I++){let w=I*.42-5.7;a(ee,w,.012,x*(.77+.15*bt(w)),.23,.025,.074,8824014)}if(U===4){j(ee,4.38,0,8.55,!0);for(let x=0;x<12;x++)z(ee,4.38+2.12*Vn(x*.524),0,2.12*bt(x*.524),p(.42,.92),[Fi,Va,Qn][x%3])}U===3&&D(ee,0,.028,0,3.5,.043,6854581)}else{for(let x=0;x<24;x++){let I=x*Mn/12,w=n(ee,0,0,0);if(w.rotation.y=I,a(w,0,.014,6.7,x%3?.044:.12,.03,x%3?.42:1.22,x%3?Qn:Pt,!0),x%3===0&&x%6!==0){let M=3.5+x%5;h(w,0,M/2,7.35,.2,.42,M,al,8),h(w,0,M,7.35,.5,.35,.3,Qn,8),o(w,0,M+.91,7.35,.35,.83,.35,x%2?kr:km,!0)}}for(let x of[2.35,3.5,5.93,7.3])D(ee,0,.026,0,x,.027,Qn,!0);H(ee,6.86,0,U===4?1.6:.92);for(let x=0;x<23;x++){let I=p(0,Ls),w=p(12,28),M=p(-10,8);Math.abs(bt(I))>.48&&o(ee,w*Vn(I),M,w*bt(I),1,p(1,4),1,x%2?6637963:10254494)}}if(i(ee),ns(r,U).forEach((x,I)=>{let w=n(ne,x.x-se.x,x.y-se.y,x.z-se.z),M=n(w),E=n(w),N=n(w),P=x.phase===void 0?Pt:Gm[x.phase];if(x.y>se.y&&(h(M,0,-.22,0,1.54,1.43,.44,al,24),h(M,0,-.44,0,1.44,1.26,.09,P,24,!0),h(M,0,-.82,0,1.22,.2,.7,C,8)),D(M,0,.046,0,1.16,.067,P,!0),D(M,0,.05,0,.94,.02,Qn),f&&U===0)z(E,0,0,0,.96,[Fi,Va,14647587][I]);else if(f&&U===1){h(E,0,.57,0,.31,.52,.79,16435782,18),l(E,0,.91,0,.32,.26,.32,Qn),l(E,0,.12,0,.15,.16,.15,Pt,!0),D(E,0,.18,0,.51,.06,Pt,!0);for(let W of[-1,1])l(E,0,1.21,.21*W,.12,.14,.28,Fi)}else if(f&&U===2)for(let W=-1;W<2;W++)o(E,0,.4,.36*W,.22,W?.44:.89,.23,5091306).rotation.x=W*.34;else f||x.act==="freeze"?G(E,0,.58,0,.6,P):(L(E,0,.59,0,.53,.043,P,!0).rotation.y=Mn/2,o(E,0,.59,0,.24,.43,.24,P,!0));D(N,0,.093,0,1.32,.039,P,!0);for(let W of[-1,1])h(N,0,1.33,W*1.18,.014,.014,2.5,P,6,!0);G(N,0,2.79,0,.25,P),i(M),i(E),i(N);let ae=u(N,0,.68,0,2.54,P);_.push({q:w,head:E,active:N,i:U,j:I,base:M,c:se,aura:ae,dynamic:x.act==="freeze"})}),xl(r,U).forEach((x,I)=>{let w=n(g,x.x,x.y+.8,x.z);o(w,0,0,0,.135,.26,.135,Pt,!0),i(w),u(w,0,0,0,1.42),S.push({g:w,p:x,k:U*3+I})}),U===4)continue;let de=n(g),b=n(de);if(y.push(de),yi(r,U))for(let x of vl(U)){let I=n(de,x.x,x.y,x.z),w=n(I),M=Gm[x.phase];h(w,0,-.22,0,1.94,1.73,.44,al,16),h(w,0,-.88,0,1.67,.23,.89,C,8),D(I,0,.02,0,1.88,.081,M,!0);for(let E of[.6,1.5])D(w,0,.018,0,E,.032,M,!0);i(w),K(I,w),v.push({disc:w,phase:x.phase})}else{for(let x=0;x<52;x++){let I=ai(r,U,x/52),w=ai(r,U,(x+1)/52);for(let M of[-1,1])c(b,[I.x,I.y-.04,I.z+2.28*M],[w.x,w.y-.04,w.z+2.28*M],.065,f?Qn:7786492),x%3===0&&l(b,I.x,I.y+.07,I.z+2.28*M,.112,.112,.112,Pt,!0);if(f){let M=a(b,(I.x+w.x)/2,(I.y+w.y)/2-.12,(I.z+w.z)/2,.58,.15,4.66,x%5===0?9916498:9523254);M.rotation.z=Math.atan2(w.y-I.y,w.x-I.x)}else x%4===0&&(L(b,I.x,I.y+1.37,I.z,2.71,.03,x%8?km:kr,!0).rotation.y=Mn/2)}for(let x of[0,1]){let I=ai(r,U,x);L(b,I.x,I.y+1.34,I.z,1.37,.081,Pt,!0).rotation.y=Mn/2}i(b)}}function K(U,se){U.remove(se),i(U),U.add(se)}let re=n(g);if(f){a(re,0,-.02,0,1.8,.13,.88,Fi);for(let U of[-1,1])a(re,0,-.12,U*.42,2,.11,.08,Qn),L(re,1,.14,.42*U,.27,.05,Pt,!0),a(re,-.12,.12,.42*U,1.56,.19,.06,Fi);z(re,-.66,0,0,.51,Va)}else D(re,0,0,0,.85,.052,kr,!0),D(re,0,0,0,1.11,.027,Pt,!0);i(re);let ce=n(g);if(D(ce,0,.12,0,.72,.036,kr,!0),f){l(ce,0,.48,0,.46,.5,.46,Ps),l(ce,0,1.1,0,.34,.34,.34,Ps),h(ce,0,.85,0,.38,.38,.14,Fi);for(let U of[-1,1])l(ce,-.3,1.16,.125*U,.038,.038,.038,al);h(ce,-.4,1.075,0,.01,.065,.29,16749857).rotation.z=Mn/2}else o(ce,0,.84,0,.46,.9,.46,kr,!0);i(ce);let Q=n(g),ue=Yi(r,4);Q.position.set(ue.x+(f?4.38:6.86),ue.y+(f?9.12:5.6),ue.z);for(let U=0;U<24;U++){let se=Ls*U/24;G(Q,4*Vn(se),4*bt(se),0,U%2?.13:.29,U%3?Pt:kr)}i(Q),u(Q,0,0,0,12);let Ce=n(g),Ge=n(Ce,-3.3,0,0),De=n(Ce);if(f)Ce.visible=!1;else{l(De,.5,0,0,3.05,1.12,1.17,5268402),l(De,.78,-.42,0,2.67,.77,1.09,12184319),h(De,-2.45,0,0,.25,.84,2.63,5268402).rotation.z=Mn/2;for(let U of[-1,1]){l(Ge,-.79,0,.87*U,1.1,.132,.54,9534668).rotation.y=U*.67,l(De,-.1,-.55,1.2*U,1.38,.16,.54,6840505).rotation.y=U*.71,l(De,2.09,.12,.96*U,.12,.12,.064,Pt,!0);for(let se=0;se<12;se++)l(De,1.65-se*.21,.3+.12*bt(se),1.11*U,.045,.045,.045,Pt,!0)}i(De),i(Ge)}function Xe(U,se,ne){m.forEach((ee,de)=>ee.visible=Math.abs(de-U.i)<2),y.forEach((ee,de)=>ee.visible=U.flags[de]&&Math.abs(de-U.i)<2);for(let{disc:ee,phase:de}of v)ee.visible=U.phase===de;for(let{q:ee,i:de,j:b,head:x,active:I,base:w,c:M,aura:E,dynamic:N}of _){if(N){let P=ns(r,de,U.env)[b];ee.position.set(P.x-M.x,0,P.z-M.z)}x.visible=b>=U.parts[de],I.visible=de===U.i&&b===U.parts[de],x.position.y=.24+.12*bt(se*2+b),x.rotation.y=.45*bt(se+b),E.material.opacity=.66+.27*bt(se*3),I.position.y=.06*bt(3*se)}re.visible=!!U.rail,re.position.set(U.x,U.y,U.z),re.rotation.y=-Math.atan2(U.dir[1],U.dir[0]),ce.visible=!!U.echo,U.echo&&ce.position.set(U.echo.x,U.echo.y,U.echo.z),S.forEach(({g:ee,k:de,p:b})=>{ee.visible=!U.collected.has(de)&&Math.abs(b.x-U.x)<32,ee.position.y=b.y+.82+.17*bt(se*2+de)}),Ce.position.set(U.x+16+4*bt(se*.19),U.y+4.7+1.43*bt(se*.67),U.z+10*Vn(se*.21)),Ce.rotation.y=Mn/2+.42*bt(se*.21),Ce.rotation.z=.14*Vn(se*.67),Ge.rotation.z=.42*bt(se*1.55),Q.visible=ne>0,Q.rotation.set(se*.4,Mn/2,.4),Q.scale.setScalar(.01+ne)}return{root:g,sky:he,draw:Xe}}function Wm(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new _t,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Hm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][d]);let f=Hm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Hm(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Ft(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let g=h.getComponent(d,f);o.setComponent(d+u,f,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function wd(r,e){if(e===td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ba||e===il){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Ba)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var ih=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Xd(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=cr.extractUrlBase(e);a=cr.resolveURL(c,this.path)}else a=cr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new La(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Zm){try{a[ft.KHR_BINARY_GLTF]=new qd(e)}catch(u){i&&i(u);return}s=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ep(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new Id;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new Yd(s,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new Zd;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new Kd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function P_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cd=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ln);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Or(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bs(h),c.distance=u;break;case"spot":c=new Zo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Id=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ln),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ht))}return Promise.all(i)}},Ld=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(o,o)}return Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ln)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ht)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(o[0],o[1],o[2],ln),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(o[0],o[1],o[2],ln),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ht)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Hd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Wd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},jd=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Xd=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let g=new je,m=new R,_=new dn,v=new R(1,1,1),y=new Lo(f.geometry,f.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&_.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),y.setMatrixAt(S,g.compose(m,_,v));for(let S in l)if(S==="_COLOR_0"){let C=l[S];y.instanceColor=new Rr(C.array,C.itemSize,C.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&f.geometry.setAttribute(S,l[S]);Ot.prototype.copy.call(y,f),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Zm="glTF",ol=12,jm={JSON:1313821514,BIN:5130562},qd=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ol),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ol,s=new DataView(e,ol),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===jm.JSON){let c=new Uint8Array(e,ol+a,o);this.content=n.decode(c)}else if(l===jm.BIN){let c=ol+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=$d[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=$d[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Ha[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let g=p.attributes[f],m=l[f];m!==void 0&&(g.normalized=m)}u(p)},o,c,ln,d)})})}},Zd=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kd=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},rh=class extends lr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,g=f-c,m=-2*p+3*d,_=p-d,v=1-m,y=_-d+u;for(let S=0;S!==o;S++){let C=a[g+S+o],L=a[g+S+l]*h,D=a[f+S+o],G=a[f+S]*h;s[S]=v*C+y*L+m*D+_*G}return s}},D_=new dn,Jd=class extends rh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return D_.fromArray(s).normalize().toArray(s),s}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:Bn,9729:An,9984:Gc,9985:Na,9986:Ts,9987:Ui},qm={33071:wr,33648:Er,10497:Ei},Ed={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},N_={CUBICSPLINE:void 0,LINEAR:hs,STEP:cs},Ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function U_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fr})),r.DefaultMaterial}function Ds(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function O_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function F_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function B_(r){let e,t=r.extensions&&r.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rd(t.attributes):e=r.indices+":"+Rd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Rd(r.targets[n]);return e}function Rd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Qd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function z_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var k_=new je,ep=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new P_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Ur(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new La(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ds(s,o,i),Bi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(cr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Ed[i.type],o=Ha[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ft(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Ed[i.type],c=Ha[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,g,m;if(p&&p!==u){let _=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,y=t.cache.get(v);y||(g=new c(o,_*p,i.count*p/h),y=new ps(g,p/h),t.cache.add(v,y)),m=new Ar(y,l,d%p/h,f)}else o===null?g=new c(i.count*l):g=new c(o,d,i.count*l),m=new Ft(g,l,f);if(i.sparse!==void 0){let _=Ed.SCALAR,v=Ha[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,C=new v(a[1],y,i.sparse.count*_),L=new c(a[2],S,i.sparse.count*l);o!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let D=0,G=C.length;D<G;D++){let z=C[D];if(m.setX(z,L[D*l]),l>=2&&m.setY(z,L[D*l+1]),l>=3&&m.setZ(z,L[D*l+2]),l>=4&&m.setW(z,L[D*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Xm[d.magFilter]||An,h.minFilter=Xm[d.minFilter]||Ui,h.wrapS=qm[d.wrapS]||Ei,h.wrapT=qm[d.wrapT]||Ei,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bn&&h.minFilter!==An,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(g){let m=new en(g);m.needsUpdate=!0,d(m)}),t.load(cr.resolveURL(u,s.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Bi(u,a),u.userData.mimeType=a.mimeType||z_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ir,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ma,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ri}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=i[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ln),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ht)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=qt);let h=s.alphaMode||Ad.OPAQUE;if(h===Ad.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ad.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==on){let u=s.emissiveFactor;o.emissive=new ke().setRGB(u[0],u[1],u[2],ln)}return s.emissiveTexture!==void 0&&a!==on&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ht)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Bi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ds(i,u,s),u})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ym(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=B_(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Ym(new _t,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?U_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let g=h[p],m=a[p],_,v=c[p];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0)_=s.isSkinnedMesh===!0?new Ro(g,v):new wt(g,v),_.isSkinnedMesh===!0&&_.normalizeSkinWeights(),m.mode===ei.TRIANGLE_STRIP?_.geometry=wd(_.geometry,il):m.mode===ei.TRIANGLE_FAN&&(_.geometry=wd(_.geometry,Ba));else if(m.mode===ei.LINES)_=new Po(g,v);else if(m.mode===ei.LINE_STRIP)_=new ms(g,v);else if(m.mode===ei.LINE_LOOP)_=new Do(g,v);else if(m.mode===ei.POINTS)_=new gs(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&F_(_,s),_.name=t.createUniqueName(s.name||"mesh_"+e),Bi(_,s),m.extensions&&Ds(i,_,m),t.assignFinalMaterial(_),u.push(_)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Ds(i,u[0],s),u[0];let d=new Fn;s.extensions&&Ds(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(rd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Di(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new je;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Io(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],g=p.target,m=g.node,_=i.parameters!==void 0?i.parameters[f.input]:f.input,v=i.parameters!==void 0?i.parameters[f.output]:f.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",_)),l.push(this.getDependency("accessor",v)),c.push(f),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],g=u[3],m=u[4],_=[];for(let y=0,S=d.length;y<S;y++){let C=d[y],L=p[y],D=f[y],G=g[y],z=m[y];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let j=n._createAnimationTracks(C,L,D,G,z);if(j)for(let q=0;q<j.length;q++)_.push(j[q])}let v=new Xo(s,void 0,_);return Bi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,k_)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new ya:c.length>1?h=new Fn:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Bi(h,s),s.extensions&&Ds(n,h,s),s.matrix!==void 0){let u=new je;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Fn;n.name&&(s.name=i.createUniqueName(n.name)),Bi(s,n),n.extensions&&Ds(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof pn||d instanceof en)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Gr[s.path]===Gr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Gr[s.path]){case Gr.weights:c=Ci;break;case Gr.rotation:c=Ii;break;case Gr.translation:case Gr.scale:c=Li;break;default:n.itemSize===1?c=Ci:c=Li;break}let h=i.interpolation!==void 0?N_[i.interpolation]:hs,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+Gr[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Qd(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ii?Jd:rh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function G_(r,e,t){let n=e.attributes,i=new xn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){let h=Qd(Ha[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new R,l=new R;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let g=Qd(Ha[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new yn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Ym(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=$d[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return mt.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Bi(r,e),G_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?O_(r,e.targets,t):r})}var Ns=Math.abs,{sin:Re,cos:vt,PI:ct}=Math,Vr=2*ct,ti=R,Km=32140;function xe(r=0,e=1){return r+(e-r)*(Km=Math.imul(Km,1664525)+1013904223>>>0)/4294967296}function Dt(r){return r[Math.floor(xe()*r.length)]}var V_=15982510,Rt=8674121,Wa=11511685,ur=2444352,tp=2120281,Nt=14853961;function dr(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new No(n);return i.colorSpace=Ht,i}async function Jm(r,e=()=>{}){let t=new th({canvas:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),n=new va,i=new Zt,s=new Di,a=1,[o,l,c]=await Promise.all([new Ur().loadAsync("./assets/garden.png"),new Ur().loadAsync("./assets/surfaces.png"),new ih().loadAsync("./assets/lumi.glb")]),h=o;h.colorSpace=Ht,n.background=h,t.shadowMap.enabled=!0,t.shadowMap.type=Jo;let u=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,d=u&&Math.min(innerWidth,innerHeight)<=390,p=d?.76:1;function f(){let T=r.clientWidth,X=r.clientHeight;if(!T||!X)return;a=T/X;let Z=Math.min(Math.max(1,window.devicePixelRatio||1),u?2.5:3,Math.sqrt((u?36e5:835e4)/(T*X)));t.setPixelRatio(Z*p),t.setSize(T,X,!1),h.repeat.set(Math.min(1,a*.425),Math.min(.85,1.98/a))}f(),n.fog=new Ao(16768692,.032);let g=new Or(16771778,2.6);n.add(g,g.target),g.castShadow=!0,g.shadow.mapSize.setScalar(d?768:u?1536:2048),Object.assign(g.shadow.camera,{left:-13,right:13,bottom:-13,top:13,near:.1,far:53}),g.shadow.bias=-28e-5,g.shadow.normalBias=.018,g.shadow.camera.updateProjectionMatrix();let m=new qo(16775935,9937865,1.43);n.add(m);let _=new Or(16767878,1.32);_.position.set(6,3,1),n.add(_);let v=new bs(16749092,1.24,2.26);n.add(v);function y(T,X=1,Z=X){let V=l.image,k=V.width*.5,F=V.height*.5,O=dr(Math.round(k)-8,Math.round(F)-8,(J,pe,ie)=>J.drawImage(V,T%2*k+4,(T>>1)*F+4,pe,ie,0,0,pe,ie));return O.wrapS=O.wrapT=Er,O.repeat.set(X,Z),O.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),O}let S=y(2),C=y(1,1,.48),L=y(3,4,2),D=y(0,.38),G=(T,X,Z=.83)=>new Ri({vertexColors:!0,map:T,bumpMap:T,bumpScale:X,roughness:Z,side:qt}),z=new Nr({vertexColors:!0,side:qt}),j=G(S,.047),q=G(C,.021),H=G(D,.032),he=new Ri({vertexColors:!0,roughness:.33,metalness:.35}),K=new on({vertexColors:!0,side:qt}),re=dr(96,96,(T,X)=>{let Z=T.createRadialGradient(48,48,1,48,48,47);Z.addColorStop(0,"#fffce8"),Z.addColorStop(.19,"#ffc45296"),Z.addColorStop(.52,"#fbce682e"),Z.addColorStop(1,"#ffb33100"),T.fillStyle=Z,T.fillRect(0,0,X,X)}),ce=dr(64,64,T=>{let X=T.createRadialGradient(32,32,0,32,32,32);X.addColorStop(0,"#112d26cf"),X.addColorStop(1,"#12272200"),T.fillStyle=X,T.fillRect(0,0,64,64)});function Q(T,X=0,Z=0,V=0){let k=new Fn;return k.position.set(X,Z,V),T.add(k),k}function ue(T,X,Z,V,k,F=16768900){let O=new xa(new fs({map:re,color:F,transparent:!0,depthWrite:!1,blending:zr}));return O.position.set(X,Z,V),O.scale.setScalar(k),T.add(O),O}function Ce(T,X,Z,V,k,F){let O=new wt(new Ai(k,F),new on({map:ce,transparent:!0,depthWrite:!1}));return O.rotation.x=-ct/2,O.position.set(X,Z,V),T.add(O),O}let Ge=new ar,De=new Dr(1,0),Xe=new Ca(1,12,8),U=new Dr(1,0),se=new Map([[Rt,q],[Wa,j],[Nt,he]]);function ne(T,X,Z,V,k,F,O,J,pe,ie=!1){let oe=new wt(X,ie===!0?K:ie||se.get(Z)||z);return oe.userData.col=Z,oe.position.set(V,k,F),oe.scale.set(O,J,pe),T.add(oe),oe}let ee=(T,X,Z,V,k,F,O,J,pe)=>ne(T,Ge,J,X,Z,V,k,F,O,pe),de=(T,X,Z,V,k,F,O,J,pe)=>ne(T,De,J,X,Z,V,k,F,O,pe),b=(T,X,Z,V,k,F,O,J,pe)=>ne(T,Xe,J,X,Z,V,k,F,O,pe),x=(T,X,Z,V,k,F,O,J,pe=18,ie)=>ne(T,new vs(k,F,1,pe),J,X,Z,V,1,O,1,ie);function I(T,X,Z,V,k){let F=new ti(...X),O=new ti(...Z),J=x(T,...F.clone().lerp(O,.5).toArray(),V,V,F.distanceTo(O),k,6);return J.quaternion.setFromUnitVectors(new ti(0,1,0),O.sub(F).normalize()),J}function w(T){let X=new Map;T.updateWorldMatrix(!0,!0);let Z=T.matrixWorld.clone().invert();T.traverse(V=>{if(V.userData.col===void 0)return;let k=V.geometry.clone();if(k.applyMatrix4(new je().multiplyMatrices(Z,V.matrixWorld)),V.material===q){let ie=k.attributes.uv,oe=xe(0,2),ye=xe(0,2);for(let Te=0;Te<ie.count;Te++)ie.setXY(Te,oe+ie.getX(Te)*.78,ye+ie.getY(Te)*.67)}let F=new ke(V.userData.col),O=k.attributes.position.count,J=new Float32Array(O*3),pe=k.attributes.normal;for(let ie=0;ie<O;ie++){let oe=.88+.12*pe.getY(ie);J[ie*3]=F.r*oe,J[ie*3+1]=F.g*oe,J[ie*3+2]=F.b*oe}k.setAttribute("color",new Ft(J,3)),X.has(V.material)||X.set(V.material,[]),X.get(V.material).push(k)}),T.clear(),X.forEach((V,k)=>{let F=V.some(J=>J.index)&&V.some(J=>!J.index),O=new wt(Wm(F?V.map(J=>J.index?J.toNonIndexed():J):V),k);O.receiveShadow=O.castShadow=k!==K,T.add(O)})}let M=[],E=[],N=[],P=[],ae=[],W=[],Y=[],be=[],Ae=[],Se=[];function Pe(T,X,Z,V,k,F){ee(T,X,Z,V,k+.095,F+.09,.09,Rt),ee(T,X,Z,V+.055,k,F,.04,16767865,!0),ee(T,X,Z,V+.085,.04,F,.04,Rt),ee(T,X,Z,V+.08,k,.04,.04,Rt),ee(T,X,Z-F*.55,V+.1,k*1.34,.08,.18,Rt)}function Be(T,X,Z,V){let k=Q(T,X,0,Z);k.scale.setScalar(V),k.rotation.y=Z>0?-2.1:-1.05,ee(k,0,.77,0,2.6,1.6,1.9,16771004,j);for(let F=0;F<10;F++)ee(k,0,1.64+F*.093,0,2.56-F*.25,.1,1.86,16771004,j);for(let F of[-1,1]){ee(k,.75*F,2.06,0,1.96,.19,2.26,tp).rotation.z=-F*.674;for(let O=0;O<6;O++)ee(k,F*(.17+O*.265),2.63-O*.207,0,.33,.07,2.3,Dt([3707268,4952189,3309694])).rotation.z=-F*.635;ee(k,F*1.24,.8,.97,.11,1.65,.11,Rt),Pe(k,.81*F,.9,1,.42,.61);for(let O=0;O<5;O++)ee(k,.81*F+.104*(O-2),.37,1.073,.092,.25,.14,Rt);for(let O=0;O<13;O++)de(k,.81*F+xe(-.26,.26),xe(.45,.59),1.16,.065,.062,.087,O%4?ur:V_);for(let O=0;O<4;O++)ee(k,F*1.25,.18+O*.19,1,.23,.152,.14,Wa);I(k,[F*.06,2.51,1.05],[F*.97,1.6,1.05],.046,Rt);for(let O=0;O<22;O++)de(k,F*(1.21+xe(-.17,.16)),xe(.12,1.33),1.11,.067,.116,.062,Dt([ur,6520904,7833660]))}ee(k,0,.54,1,.6,1.16,.09,Rt),b(k,.18,.55,1.06,.045,.045,.045,Nt),ee(k,0,1.6,1,2.6,.12,.1,Rt),Pe(k,0,1.98,1,.32,.35),ee(k,.8,2.43,-.39,.35,1.08,.35,Wa),ee(k,.8,2.98,-.39,.48,.14,.48,Rt)}function He(T,X,Z,V,k=!1){let F=Q(T,Z,0,V),O=k?5.9:4.1;x(F,0,O/2,0,.78,1.12,O,16773077,32,j);for(let J of[.18,O*.77,O])x(F,0,J,0,1.19-.33*J/O,1.19-.33*J/O,.14,ur,18);for(let J=0;J<88;J++){let pe=xe(0,6.28),ie=xe(.2,O),oe=1.13-ie/O*.34;ee(F,Re(pe)*oe,ie,vt(pe)*oe,xe(.125,.29),.087,.02,Dt([13285004,14799272,13347192])).rotation.y=pe}for(let J=0;J<3;J++)Pe(F,0,.73+J*1.19,1.08-J*.094,.3,.52);if(k){x(F,0,O,0,1.18,1.18,.2,Rt,20),x(F,0,O+.61,0,.72,.72,1.19,16768915,16,!0);for(let J=0;J<10;J++)x(F,.76*Re(Vr*J/10),O+.57,.76*vt(Vr*J/10),.052,.055,1.22,ur);O+=1.2}else{let J=Q(X,Z,O-.47,V+1.26);for(let pe=0;pe<4;pe++){let ie=Q(J);ie.rotation.z=pe*ct/2,ee(ie,0,1.33,0,.084,2.75,.082,Rt),ee(ie,-.26,1.73,.004,.48,1.77,.036,16772289),ee(ie,-.49,1.73,.017,.032,1.8,.038,Rt);for(let oe=0;oe<7;oe++)ee(ie,-.245,.86+oe*.29,.046,.53,.026,.03,Rt)}b(J,0,0,.04,.23,.23,.2,Nt),w(J),E.push(J),x(F,0,O-.47,.97,.1,.1,.74,Rt).rotation.x=ct/2}x(F,0,O+.55,0,.07,1.07,1.19,tp,36),x(F,0,O+1.12,0,.026,.047,.73,Nt),b(F,0,O+1.48,0,.105,.105,.105,Nt)}function $e(T,X,Z,V,k){let F=new wa(X.map(O=>new ti(...O)));return ne(T,new Ia(F,Math.max(8,X.length*3),Z,7,!1),V,0,0,0,1,1,1,k),F}let st=(T,X,Z,V,k,F,O,J=!1,pe=Vr)=>ne(T,new or(k,F,8,48,pe),O,X,Z,V,1,1,1,J);function gt(T,X,Z){let V=Q(T,X,0,Z);V.rotation.y=-ct/2;for(let k of[-1,1]){for(let F=0;F<7;F++)ee(V,k*1.65,.18+F*.346,0,.47,.344,.75,16773070,j);for(let F of[.08,.26,2.32,2.49])ee(V,k*1.65,F,0,.69,.139,.94,F===2.32?Nt:Wa);for(let F of[.3,.45])x(V,k*1.65,1.32,F,.087,.101,2.32,Nt);for(let F=0;F<19;F++)b(V,k*1.63,.35+F*.106,.534,.025,.036,.024,16772529,!0)}for(let k=0;k<19;k++){let F=(k+.5)*ct/19;ee(V,1.65*vt(F),2.5+1.65*Re(F),0,k===9?.9:.57,.277,.86,k===9?Nt:16772825,j).rotation.z=F}for(let k of[1.39,1.67,1.9])st(V,0,2.5,.45,k,.043,k===1.39?16770453:Nt,k===1.39,ct);for(let k=0;k<60;k++){let F=(k+.5)*ct/60;ee(V,1.8*vt(F),2.5+1.8*Re(F),.46,k%5?.062:.155,.031,.05,16773038,!0).rotation.z=F}for(let k=0;k<37;k++){let F=xe(.48,ct),O=1.92*vt(F),J=2.53+1.89*Re(F);if(de(V,O,J,xe(-.3,.35),.215,xe(.12,.28),.32,Dt([7441456,3560233,12371032])),k%3===0)for(let pe=0;pe<xe(3,11);pe++)ne(V,U,8498499,O+.11*Re(pe*2.37),J-pe*.109,.56,.09,.148,.034).rotation.z=.63*Re(pe*3.42)}}let Le=dr(256,256,(T,X,Z)=>{let V=T.createLinearGradient(0,Z,0,0);V.addColorStop(0,"#c85f24"),V.addColorStop(.54,"#ffe7bc"),V.addColorStop(.93,"#fffbee"),V.addColorStop(1,"#ffcfa3"),T.fillStyle=V,T.fillRect(0,0,X,Z);for(let k=0;k<265;k++){let F=xe(0,X);T.strokeStyle=Dt(["#ad331825","#f5712438","#ffffff4e","#ffda6640"]),T.beginPath(),T.moveTo(128+(F-128)*.64,Z),T.quadraticCurveTo(F,165,F+xe(-8,8),xe(-12,111)),T.lineWidth=xe(.35,1.75),T.stroke()}}),qe=dr(256,256,(T,X,Z)=>{let V=T.createLinearGradient(0,Z,0,0);V.addColorStop(0,"#737352"),V.addColorStop(.5,"#c9da89"),V.addColorStop(1,"#fff770"),T.fillStyle=V,T.fillRect(0,0,X,Z),T.strokeStyle="#fff6c083",T.lineWidth=5,T.beginPath(),T.moveTo(128,255),T.lineTo(128,0),T.stroke();for(let k=0;k<29;k++)for(let F of[-1,1])T.beginPath(),T.moveTo(128,k*10),T.quadraticCurveTo(128+55*F,k*10-14,128+133*F,k*10-92),T.strokeStyle="#edff9761",T.lineWidth=1,T.stroke()}),ht=new Nr({vertexColors:!0,side:qt,map:Le,emissive:4134921}),Vt=new Nr({vertexColors:!0,side:qt,map:qe}),ze={value:0};for(let T of[ht,Vt])T.onBeforeCompile=X=>{X.uniforms.breeze=ze,X.vertexShader=`uniform float breeze;
`+X.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float wind=breeze*1.63+position.x*1.7+position.z*1.34;
    transformed.x+=sin(wind)*uv.y*position.y*.013;
    transformed.y+=sin(1.31*wind)*uv.y*.017;
   `)};let xt=dr(512,512,(T,X,Z)=>{let V=T.createLinearGradient(0,Z,0,0);V.addColorStop(0,"#b16849"),V.addColorStop(.44,"#ffd59c"),V.addColorStop(1,"#ffebe2"),T.fillStyle=V,T.fillRect(0,0,X,Z);for(let k=0;k<2e4;k++)T.fillStyle=Dt(["#9c170728","#fffce334","#e643161c"]),T.fillRect(xe(0,X),xe(0,Z),xe(.4,3.1),xe(.5,4.9))}),pt=G(xt,.006,.5);function cn(T,X,Z){let V=[],k=[],F=[];for(let J=0;J<=7;J++)for(let pe=-1;pe<=1;pe++){let ie=J/7,oe=Math.pow(Math.max(.001,Re(ie*ct)),Z?.87:.52)*(.84+ie*.36);V.push(T*ie,T*(ie*ie*X+Re(ie*ct)*.19+.081*Math.abs(pe)*oe+.04*Re(ie*12)*pe),pe*oe*T*(Z?.26:.178)),k.push((pe+1)*.5,ie);let ye=J*3+pe+1;pe<1&&J<7&&F.push(ye,ye+1,ye+3,ye+1,ye+4,ye+3)}let O=new _t;return O.setAttribute("position",new Ve(V,3)),O.setAttribute("uv",new Ve(k,2)),O.setIndex(F),O.computeVertexNormals(),O}let ii=[cn(.28,.25),cn(.29,-.07),cn(.26,.38)],B=cn(.48,.065,!0),Bt=[[16737593,16759848,16774346,15488922],[16757033,16738826,16142897,16772245],[8741119,5403903,15236607,16763119],[6875610,5215483,13359871,12875238],[16730423,16760408,16745122,16773079]];function jt(T,X,Z,V,k,F=!0){let O=Q(T,X,0,Z);O.scale.setScalar(V),O.rotation.y=xe(-.95,.95);let J=$e(O,[[0,0,0],[.035,.5,0],[-.08,.86,0],[0,1,0]],.019,4550959);for(let ie=0;ie<4;ie++){let oe=ie*2.4,ye=J.getPoint(.2+ie*.146);ne(O,B,ie%2?9026105:5150523,ye.x,ye.y,0,1,1,1,Vt).rotation.set(0,-oe,.44)}if(!F)return;let pe=Q(O,0,1,0);pe.rotation.z=xe(.2,1.19),pe.rotation.x=xe(-.4,.4);for(let ie=0;ie<14;ie++){let oe=ie*Vr/14,ye=.041;ne(pe,Dt(ii),k,vt(oe)*ye,xe(-.01,.022),Re(oe)*ye,xe(.77,1.13),1,1.13,ht).rotation.set(xe(-.12,.12),-oe,xe(-.13,.12))}if(b(pe,15177750,0,.048,0,.086,.065,.086),V>1)for(let ie=0;ie<23;ie++){let oe=ie*2.4,ye=.018*Math.sqrt(ie);ne(pe,U,16768859,vt(oe)*ye,.116-ye*.34,Re(oe)*ye,.015,.021,.015)}}let Ut=new Aa([[0,-.04],[.31,-.031],[.52,-.016],[.549,.02],[.514,.08],[.43,.216],[.31,.308],[.163,.361],[0,.374]].map(T=>new _e(...T)),28);function fi(T,X,Z,V,k){let F=Q(T,X,0,Z);F.scale.setScalar(V),x(F,0,.325,0,.099,.173,.691,16769712,14,j),b(F,0,.558,0,.22,.059,.22,16767895);let O=Q(F,0,.64,0);O.rotation.z=xe(-.19,.19),ne(O,Ut,k,0,0,0,1,1,1,pt),b(O,0,0,0,.54,.087,.54,16764299);for(let J=0;J<24;J++){let pe=J*2.4,ie=Math.sqrt(J/24)*.48,oe=.374*Math.sqrt(1-(ie/.531)**2),ye=xe(.008,.034);ne(O,U,16771511,vt(pe)*ie,oe,Re(pe)*ie,ye,.011,ye).rotation.set(0,-pe,-ie*1.73)}return F}function ji(T,X){let Z=[],V=[],k=[],F=[],O=(ie,oe,ye,Te,me,Ne,We)=>{let we=Z.length/3,Ze=new ke(Ne),Et=Te*vt(me),si=Te*Re(me);for(let Pn=0;Pn<=We;Pn++){let _n=Pn/We,$a=(1-.996*_n)*(We>1?.26+1.58*Math.sin(_n*2.35):1),Ue=ye*_n*_n*.64;for(let sn of[-1,1]){Z.push(ie+sn*Et*$a+Re(me)*Ue,ye*_n*(1.18-_n*.26)-.018,oe+sn*si*$a-vt(me)*Ue);let Wn=(.24+_n*.88)*(sn<0?.87:1.1);V.push(Ze.r*Wn,Ze.g*Wn,Ze.b*Wn),k.push((sn+1)/2,_n)}let it=we+Pn*2;Pn<We&&F.push(it,it+1,it+2,it+2,it+1,it+3)}};for(let ie=0;ie<1200;ie++){let oe=xe(-9.95,9.95),ye=xe(-5,5);if(jn(X,oe)||Math.abs(oe)+.76*Math.max(0,Math.abs(ye)-1.45)>10.25||Math.abs(ye)<1.14)continue;let Te=xe(.09,.38)*Math.min(1,(Math.abs(ye)-.88)*.77);for(let me=0;me<6;me++)O(oe+xe(-.14,.14),ye+xe(-.14,.14),Te*xe(.55,1.56),xe(.012,.046),xe(0,Vr),Dt([9879346,9942081,5606171,3838511,11782716]),1)}for(let ie=0;ie<49;ie++){let oe=xe(-8.2,8.2),ye=Dt([-1,1])*xe(2,4.89);if(!jn(X,oe))for(let Te=0;Te<9;Te++)O(oe,ye,xe(.25,1.33)*(Math.abs(ye)-1)*.46,xe(.055,.225),Te*2.4,Dt([2126407,3573289,6860343,6589220,10270017]),6)}let J=new _t;J.setAttribute("position",new Ve(Z,3)),J.setAttribute("color",new Ve(V,3)),J.setAttribute("uv",new Ve(k,2)),J.setIndex(F),J.computeVertexNormals();let pe=new wt(J,z);pe.receiveShadow=!0,T.add(pe)}function Wr(T,X){for(let[Z,V]of X===3?[[-10.43,-2.54],[2.54,10.43]]:[[-10.43,10.43]]){let k=Z<-9?2.7:0,F=V>9?2.7:0,O=[[Z,-1.57],[Z+k,-5.14],[V-F,-5.14],[V,-1.57],[V,1.57],[V-F,5.14],[Z+k,5.14],[Z,1.57]],J=new Pr(O.map(([pe,ie])=>new _e(pe,-ie)));for(let[pe,ie,oe,ye]of[[-.09,.39,11394746,H],[-.51,1.66,11047809,j]]){let Te=new ys(J,{depth:ie,bevelEnabled:!0,bevelSize:.09,bevelThickness:.08,bevelSegments:3});ne(T,Te,oe,0,pe-ie,0,1,1,1,ye).rotation.x=-ct/2}for(let pe=0;pe<8;pe++){let[ie,oe]=O[pe],[ye,Te]=O[(pe+1)%8],me=Math.ceil(Math.hypot(ye-ie,Te-oe)*1.6);for(let Ne=0;Ne<me;Ne++){let We=ie+(ye-ie)*Ne/me,we=oe+(Te-oe)*Ne/me,Ze=xe(.54,1.04);if(de(T,We,-.96,we,.79,Ze,.76,Dt([9015939,8746600,9471608,7502711]),j).rotation.y=xe(0,3),de(T,We*.979,-2.01,we*.92,1.05,xe(.7,2.7),.84,7432033,j),de(T,We,-.32,we,.65,xe(.19,.44),.55,Dt([8494905,5601321,6850101])),we>2)for(let Et=0;Et<xe(4,17);Et++)ne(T,U,6397490,We+.09*Re(Et),-.34-Et*.155,we+.74,.115,.212,.08).rotation.z=Re(Et*3.61)}}}for(let Z=0;Z<46;Z++){let V=(Z-22.5)*.448;if(jn(X,V)||X===2&&V>-.22&&V<4.3)continue;let k=Q(T,V,.018,.122*Re(V)+xe(-.08,.08)),F=xe(2.02,2.66);k.rotation.y=ct/2+xe(-.028,.028),ee(k,0,-.032,0,F,.105,xe(.391,.431),Dt([15320219,16768953,16700061,14330758]),q);for(let O of[-1,1])x(k,O*(F*.5-.156),.022,0,.038,.04,.021,5517347,8),x(k,O*(F*.5-.156),.035,0,.023,.026,.017,Nt,8)}for(let Z of[-1,1])for(let V=0;V<34;V++){let k=xe(-8,8),F=Z*xe(1.55,4.2),O=xe(.07,.45);jn(X,k)||de(T,k,O*.35,F,O*1.28,O,O*1.35,11578004,j)}}function jr(T,X){let Z=Q(T,X,-.05,5.2),V=dr(128,256,(ie,oe,ye)=>{ie.fillStyle="#80b4ae",ie.fillRect(0,0,oe,ye);for(let Te=0;Te<140;Te++){ie.fillStyle=Dt(["#e4ffe594","#f7fff652","#508d9447"]);let me=xe(0,ye),Ne=xe(0,oe),We=xe(.3,4),we=xe(10,110);ie.fillRect(Ne,me,We,we),ie.fillRect(Ne,me-ye,We,we)}});V.wrapT=Ei,V.repeat.y=2;let k=new Ai(1.1,8,12,16),F=k.attributes.position;for(let ie=0;ie<F.count;ie++){let oe=4-F.getY(ie);F.setZ(ie,.29*(1-Math.exp(-2*oe))+.042*Re(ie*3.866)),F.setX(ie,F.getX(ie)*(1+oe*.055))}let O=dr(2,128,(ie,oe,ye)=>{let Te=ie.createLinearGradient(0,0,0,ye);Te.addColorStop(0,"white"),Te.addColorStop(.37,"#ddd"),Te.addColorStop(1,"black"),ie.fillStyle=Te,ie.fillRect(0,0,oe,ye)}),J=new wt(k,new on({map:V,alphaMap:O,transparent:!0,opacity:.84,side:qt,depthWrite:!1}));J.position.y=-3.96,Z.add(J),N.push(V);let pe=Q(Z);ee(pe,0,.063,-.59,1.07,.048,1.18,9094840);for(let ie=0;ie<28;ie++)de(pe,xe(-.61,.61),.016,xe(-.4,.21),.13,.098,.14,15660251,!0);w(pe)}function Fs(T,X,Z,V,k){let F=Q(T,X,V,Z),O=Q(F);x(O,0,.054,0,.62,.69,.1,Wa,16),x(O,0,.113,0,.5,.55,.053,ur,16);let J=Q(F,0,1.16,0),pe=Q(J);if(ne(pe,new Ra(.245),16769944,0,0,0,.74,1.6,.74,!0),ne(pe,new or(.455,.02,6,32),16771500,0,0,0,1,1,1,!0),k===2){x(O,0,1.95,0,.25,.42,.48,Nt);for(let ie of[-.64,.64])ee(O,ie,1.14,0,.12,2.3,.16,Rt);ee(O,0,2.25,0,1.69,.16,.28,tp)}k!==5&&(F.rotation.y=-ct/2),w(O),w(pe),ue(J,0,0,0,2.25),ae.push({jewel:J,i:k,glyph:F})}for(let[T,{x:X,z:Z}]of Qt.entries()){let ie=function(me,Ne=1.35){let We=Q(V);return Ae.push({g:We,i:T,pos:me,r:Ne}),We};e(T),await new Promise(me=>setTimeout(me,0));let V=Q(n,X,0,Z),k=Q(V),F=Q(V),O=Q(V);Y.push(V);let J=Q(V);Wr(J,T),w(J),ji(J,T);let pe=[new On(new ti(1,0,0),9.03-X),new On(new ti(-1,0,0),9.03+X)];if(J.children.forEach(me=>{me.material=me.material.clone(),me.material.clippingPlanes=pe}),M.push({i:T,g:k}),T===0){let me=ie(4,.69);gt(me,4,0),w(me),Be(O,1.64,4.29,1.37),He(F,V,5.2,-4.15)}if(T===1&&(He(F,V,2.86,-4.05),Be(O,6,4.17,1.15),Be(F,-3.75,-4.36,1.09)),T===2){Be(F,4.35,-4.32,1.43);let me=ie(2.6,1.84);for(let we=0;we<5;we++){ee(me,2.6,.217+we*.436,0,3.29,.428,3.96,11513507,j);for(let Ze of[-1,1])ee(me,2.6,.213+we*.435,Ze*1.98,3.34,.089,.1,Nt)}for(let we of[-1,1])ee(me,1,1.08,we*1.82,.25,2.17,.276,Rt);ee(me,2.6,2.147,0,3.43,.079,4.02,Rt);let Ne=Q(me,.948,1.09,0);Ne.rotation.y=-ct/2;for(let we of[.56,.68,.76])st(Ne,0,0,0,we,.026,Nt);for(let we=0;we<24;we++){let Ze=we*ct/12;ee(Ne,.618*vt(Ze),.618*Re(Ze),.033,we%3?.058:.143,.026,.037,16765793,!0).rotation.z=Ze}for(let we of[-1,1])for(let Ze=0;Ze<3;Ze++)ee(Ne,1.22*we,.35*(Ze-1),.013,.074,.074,.054,16767618,!0).rotation.z=.785;for(let we of[.36,2.36])ee(Ne,.216*vt(we),.216*Re(we),.054,.52,.047,.056,Nt).rotation.z=we;b(Ne,0,0,.083,.073,.073,.069,16771728,!0),w(me);let We=Q(V);fi(We,-1.15,0,2,14756896),We.scale.y=.224,M.push({i:T,g:We}),w(We),st(k,-1.15,.4,0,.69,.021,16772507,!0).rotation.x=ct/2,M.push({i:T,g:ue(V,-1.15,.48,0,1.29)})}T===3&&(He(F,V,5.3,-4.23),Fs(V,-5,0,0,5)),T===4&&(He(F,V,5.8,-4.1,!0),Be(O,3,4.25,1.26));for(let me of[-1,1]){let Ne=me>0?O:F,We=Dt(Bt[T]);for(let we=0;we<22;we++){let Ze=xe(-8.4,8.4),Et=me*xe(1.32,4.63);jn(T,Ze)||Math.abs(Ze+Qt[T].x-Xn[T].x)<1.54||jt(Ne,Ze,Et,xe(.2,.78),Dt(Bt[T]))}for(let we=0;we<6;we++){let Ze=xe(-7.24,7.24),Et=me*xe(3.55,5.07);jn(T,Ze)||Math.abs(Ze+Qt[T].x-Xn[T].x)<1.54||jt(Ne,Ze,Et,xe(.74,2.14),we%3?We:Dt(Bt[T]))}for(let we=0;we<12;we++){let Ze=xe(-8.68,8.68),Et=me*xe(2.03,4.37);jn(T,Ze)||Math.abs(Ze+Qt[T].x-Xn[T].x)<1.54||fi(Ne,Ze,Et,xe(.212,.74)*Math.min(2,Math.abs(Et)-1.4),Dt([15746592,15160622,16357160]))}for(let we=0;we<3;we++){let Ze=-5.8+we*.63;jt(Ne,Ze,me*(2.04+we*.31),.67+.21*we,Bt[T][we])}for(let we of[-3.05,3.72]){let Ze=me*3.88;x(Ne,we,2.65,Ze,.066,.123,5.45,Rt);for(let Et of[4.73,5.32])x(Ne,we,Et,Ze,.109,.109,.09,Nt)}}for(let me of[-3.05,3.72]){let Ne=$e(F,[[me,5.31,-3.88],[me+.21,4.02,0],[me,5.31,3.88]],.018,4663331);for(let We=0;We<16;We++){let we=Ne.getPoint((We+.5)/16);x(F,we.x,we.y-.064,we.z,.031,.055,.13,Rt,8),b(F,we.x,we.y-.18,we.z,.072,.102,.072,16773037,!0);let Ze=ue(V,we.x,we.y-.18,we.z,.83);Se.push({g:Ze,i:T})}}let[oe,ye]=ml[T];Fs(V,oe,ye,T===2?2.18:0,T),w(k),w(O),w(F),Ae.push({i:T,g:O,foreground:!0}),jr(V,T%2?-4.83:1.81);for(let me of[-1,1])for(let Ne of[-5,5])Ce(V,Ne,.031,me*3.78,7.25,3.18);let Te=Q(V);for(let me=0;me<18;me++){let Ne=xe(-8,8),We=Dt([-1,1])*xe(1.49,2.8);jn(T,Ne)||jt(Te,Ne,We,xe(.33,1.43),16777199)}if(w(Te),W.push(Te),gl[T].forEach(([me,Ne,We=0],we)=>{let Ze=Q(V,me,.55,Ne),Et=Q(Ze);Ze.userData.height=We,b(Et,0,0,0,.107,.176,.105,16774591,!0);for(let si of[-1,1])b(Et,si*.113,.084,0,.084,.117,.026,16764513,!0).rotation.z=-si*.58;w(Et),ue(Ze,0,0,0,1.52),P.push(Ze)}),T<4){let me=Q(n,X+10,.09,Z),Ne=Q(me);for(let We of[-1,1]){ee(Ne,We*.93,0,.1,2.06,.075,.142,16769688,!0);for(let we=0;we<10;we++)de(Ne,We*(.14+we*.18),.07,.21,.024,.096,.024,16774844,!0)}for(let We of[-1,1])ee(Ne,We*1.05,-.15,0,.23,.36,.61,Nt),ee(Ne,We*1.05,-.14,.34,.16,.11,.12,16771227,!0);w(Ne),ue(me,0,.1,.2,3.3),be.push(me)}}let Xi=Q(n),Za=[],Ka=[],mi=[],Xr=16766595,ph=4425593,qr=8844543,qi=(T,X,Z,V,k=.34)=>{st(T,X,Z,V,k,.039,Xr,!0).rotation.x=ct/2,st(T,X,Z-.01,V,k+.072,.028,Nt).rotation.x=ct/2;for(let F=0;F<4;F++)de(T,X+(k+.075)*vt(F*ct/2),Z,V+(k+.075)*Re(F*ct/2),.06,.09,.06,16773051,!0)},Yr=(T,X,Z)=>{let V=Q(Xi,T,X,Z);return Za.push(V),V};function Bs(T,X,Z,V){let k=Q(T,X,0,Z),F=[[11354964,16089709,16172177],[10769191,15504180,16237650],[6388854,12572091,16774606],[6705800,11766717,16760739],[2385497,8302173,14276729]][V];for(let O=0;O<7;O++){let J=O*2.4;$e(k,[[0,1,0],[.43*vt(J),.19,.45*Re(J)],[1.43*vt(J),-.06,1.33*Re(J)]],.126,Rt,q)}for(let O=0;O<8;O++){let J=O*2.4,pe=xe(1.6,3.23),ie=xe(3.4,5.38),oe=pe*vt(J),ye=pe*Re(J),Te=[[0,0,0],[.31,1.6,.02],[.27+oe*.22,2.47,ye*.32],[oe*.73,ie-.82,ye*.74],[oe,ie,ye]];$e(k,Te,O===0?.275:.134,Rt,q);for(let me=0;me<3;me++){let Ne=oe+xe(-.81,.81),We=ie+xe(-.5,.39),we=ye+xe(-.81,.81);I(k,Te[3],[Ne,We,we],.051,Rt);for(let Ze=0;Ze<23;Ze++){let Et=Ze*2.4,si=xe(.22,1.26),Pn=xe(-.31,.46)-si*.32;ne(k,B,F[Pn>.01?2:Pn>-.42?1:0],Ne+vt(Et)*si,We+Pn,we+Re(Et)*si,xe(1.15,2.1),xe(.96,1.8),1,Vt).rotation.set(xe(.76,2.3),-Et,xe(-1,1),"YXZ")}}if(O%2===0){let me=ie-xe(1.34,2.24);I(k,[oe,ie,ye],[oe,me,ye],.014,Nt),x(k,oe,me,ye,.109,.11,.26,16768393,8,!0);for(let Ne of[-.14,.14])x(k,oe,me+Ne,ye,.14,.14,.06,Nt,8)}}}for(let{x:T,z:X,y:Z,sign:V,i:k}of Xn){let F=Yr(T,Z,X),O=Q(F),J=new Pr;for(let oe=0;oe<90;oe++){let ye=oe*Vr/90,Te=1.02+.017*Re(7*ye)+.012*vt(11*ye);J[oe?"lineTo":"moveTo"](5.62*Te*vt(ye),4.52*Te*Re(ye))}for(let[oe,ye,Te,me]of[[.29,-.07,H,11058563],[Z+1.92,-.43,j,8549991]]){let Ne=new ys(J,{depth:oe,bevelEnabled:!0,bevelThickness:.074,bevelSize:.11,bevelSegments:2});ne(O,Ne,me,0,ye-oe,0,1,1,1,Te).rotation.x=-ct/2}for(let oe=0;oe<100;oe++){let ye=oe*Vr/100,Te=vt(ye)*5.62,me=Re(ye)*4.52;if(Ns(Te)<1.2&&V*me>0)continue;let Ne=xe(.9,2.4);ne(O,new Dr(1,1),Dt([9798257,11772812,7893606]),Te,-Ne-.33,me,.64,Ne,.61,j).rotation.y=ye,de(O,Te,-.24,me,.51,.32,.48,Dt([5665072,8690999,5400131]));for(let We=0;We<xe(3,14);We++)ne(O,B,Dt([5141053,7379259,11843148]),Te*1.095+.12*Re(We*2),-.28-We*.21,me*1.13,.89,.86,1,Vt).rotation.set(ct,ye,Re(We)*.67)}for(let oe=0;oe<46;oe++){let ye=oe*Vr/46,Te=xe(.63,.95),me=vt(ye)*Te*5.6,Ne=Re(ye)*Te*4.48;Ns(me)<1.46||Ns(Ne)<1.22||jt(O,me,Ne,xe(.23,1.05),Dt(Bt[k]),oe%3!==0)}for(let oe=0;oe<330;oe++){let ye=oe*2.4,Te=Math.sqrt(xe(.17,.98)),me=5.53*vt(ye)*Te,Ne=4.48*Re(ye)*Te;if(Ns(Ne)<.96||Ns(me)<1.13)continue;let We=ne(O,B,Dt([5278024,7507765,9942324,9807178]),me,.016,Ne,.36,xe(.23,1),.7,Vt);We.rotation.y=oe*2.4,We.rotation.z=.56*Re(oe*1.4),oe%6===0&&b(O,me,.16,Ne,.057,.062,.056,Dt([16768426,16767869,16774340]))}Bs(O,-2.35,-V*2.25,k);for(let oe of[-1,1]){let ye=oe*.71;$e(O,Array.from({length:23},(Te,me)=>[ye+.043*Re(me*1.14),-Z+(Z+.76)*me/22,V*4.93]),.069,ur);for(let Te=0;Te<Z*3;Te++){let me=ne(O,B,9616980,ye,-Te/3,V*5.04,.94,1.1,1,Vt);me.rotation.z=oe*1.16,me.rotation.y=V*.36}for(let Te of[-Z+.27,.44])x(O,ye,Te,V*4.93,.106,.106,.156,Nt)}for(let oe=0;oe<Z/.34;oe++){let ye=-oe*.34;I(O,[-.84,ye,V*4.94],[.84,ye,V*4.94],.062,oe%4?Rt:Nt)}for(let oe=0;oe<16;oe++)ee(O,0,-Z-.087,V*(4.43+oe*.371),3.16,.17,.365,14003591,q);qi(O,0,.07,V*3.48,.5),qi(O,0,-Z+.07,V*5.66,.55),w(O),Ce(F,-2.35,.042,-V*2.25,5.9,5),ue(F,0,-Z+.48,V*5.18,1.66);let pe=Q(F,2.34,0,-V*3.85);pe.rotation.y=V===1?ct:0,pe.translateZ(-5.2),jr(pe,0);let ie=new fs({map:re,color:15990777,transparent:!0,depthWrite:!1,opacity:.19});for(let oe=0;oe<7;oe++){let ye=new xa(ie);F.add(ye),ye.position.set(2.34+xe(-1.5,1.5),-5-xe(0,3),-V*4.5),mi.push(ye)}}for(let[T,X]of qs.entries()){let Z=Yr((X[0]+X[1])/2,0,X[2]+(X[5]||0)*.5),V=Q(Z,-Z.position.x,0,-Z.position.z),k=T===0?36:128;for(let F=0;F<k;F++){let O=(F+.5)/k,J=Dn(X,F/k),pe=Dn(X,(F+1)/k),ie=Dn(X,O),oe=Q(V,ie.x,ie.y-.079,ie.z);oe.rotation.y=-Math.atan2(pe.z-J.z,pe.x-J.x);let ye=Math.hypot(pe.z-J.z,pe.x-J.x);ee(oe,0,0,0,ye+.002,.16,xe(2.78,2.93),Dt([11831401,13673343,15187856,12881512]),q).rotation.z=Math.atan2(pe.y-J.y,ye);for(let Te of[-1,1])x(oe,0,.09,Te*1.155,.029,.034,.021,Nt,6),F%5===0&&(x(oe,0,.39,Te*1.31,.059,.083,1.16,Rt,8),x(oe,0,.91,Te*1.31,.09,.09,.12,Nt,8),F%15===0&&b(oe,0,1.05,Te*1.31,.085,.117,.085,16768392,!0))}for(let F of[-1,1])for(let O of[.82,-.22]){let J=Array.from({length:61},(pe,ie)=>{let oe=Dn(X,ie/60),ye=Dn(X,ie/60+.001),Te=Math.atan2(ye.z-oe.z,ye.x-oe.x);return[oe.x-F*1.31*Re(Te),oe.y+O-.077*Ns(Re(ct*ie*k/300)),oe.z+F*1.31*vt(Te)]});$e(V,J,O>0?.028:.105,9398085,q)}w(Z)}for(let T of eo){let X=Yr((T[0]+T[1])/2,0,T[2]),Z=Q(X,-X.position.x,0,-X.position.z),V=Array.from({length:80},(k,F)=>{let{x:O,y:J,z:pe}=Dn(T,F/79,!0);return[O,J-.09,pe]});$e(Z,V,.11,13599563,he),$e(Z,V.map(([k,F,O])=>[k,F+.087,O]),.034,16768898,!0),$e(Z,V.map(([k,F,O])=>[k,F-.42,O]),.068,ur);for(let k=0;k<80;k+=2){let[F,O,J]=V[k];x(Z,F,O-.25,J,.046,.046,.37,Nt,8),k%10===6&&(x(Z,F,O-1.04,J,.086,.108,1.16,ur),b(Z,F,O-1.66,J,.11,.16,.11,Xr,!0))}for(let k of[0,79]){let[F,O,J]=V[k];qi(Z,F,O+.116,J,.76);for(let pe=0;pe<3;pe++){let ie=V[k?79-pe:pe];de(Z,ie[0],ie[1]+.42,ie[2],.059,.093,.059,16772511,!0)}ue(X,F-X.position.x,O+.42,J-X.position.z,1.94)}w(Z)}for(let T of Qa){let[X,Z,V,k]=T,F=(Z-X)/2/Re(.87),O=F*vt(.87)+1.31,J=Yr((X+Z)/2,k,V),pe=Q(J);for(let ye of[-1,1]){let Te=ye*(Z-X)*.5;for(let me of[-1,1]){let Ne=[[Te,0,me*1.52],[Te*.95,O*.61,me*1.32],[Te*.66,O,me*.65],[0,O+.22,0]];$e(pe,Ne,.141,Rt,q),$e(pe,Ne.map(([We,we,Ze])=>[We,we+.145,Ze]),.033,Nt),x(pe,Te,.21,me*1.52,.21,.32,.42,Wa)}qi(pe,Te,.08,0,.57)}st(pe,0,O,0,.22,.065,Nt),w(pe);let ie=Q(J,0,O,0),oe=Q(J);x(ie,0,-.5,0,.046,.046,1,Rt,10),w(ie),st(oe,0,0,0,.22,.047,Xr,!0),w(oe),ue(oe,0,0,0,1.51),Ka.push({line:T,g:J,rope:ie,hook:oe,H:O})}let zs=Q(Xi,17,.08,-28),ks=Q(zs);x(ks,0,0,0,1.24,1.27,.16,ur);for(let T of[.49,.79,1.16])st(ks,0,.093,0,T,.024,qr,!0).rotation.x=ct/2;w(ks);let fh=ue(zs,0,.34,0,2.8,qr),Gs=Q(Xi),dl=Q(Gs);for(let T of[.42,.33,.24])st(dl,0,.05,0,T,.017,qr,!0).rotation.x=ct/2;w(dl),ue(Gs,0,.73,0,2.25,qr);let A=Q(zs,0,.14,0);for(let T=0;T<6;T++){let X=T*ct/3;ne(A,B,9764852,.7*vt(X),.04,.7*Re(X),.76,.94,.16,!0).rotation.set(ct/2,0,X-ct/4)}w(A);let $=Array.from({length:19},()=>{let T=new wt(U,new on({color:16768641}));return Xi.add(T),T});function le(T,X,Z){Xi.visible=Z<.66,Za.forEach(V=>V.visible=Math.hypot(V.position.x-T.x,V.position.z-T.z)<(u?35:54)),mi.forEach((V,k)=>{V.scale.setScalar(4+Re(X+k)),V.position.y=-6.3+1.55*Re(k*4.1+X*.75)});for(let{line:V,g:k,rope:F,hook:O,H:J}of Ka){let pe=T.swing?.line===V,ie=pe?T.x-k.position.x:V[T.x>k.position.x?1:0]-k.position.x;O.position.set(ie,pe?T.y-k.position.y+1.31:1.31+.05*Re(X*2.4),0);let oe=O.position.clone().sub(F.position);F.scale.y=oe.length(),F.quaternion.setFromUnitVectors(new ti(0,-1,0),oe.normalize())}$.forEach((V,k)=>{if(V.visible=!!T.rail,T.rail){let F=(X*2.5+k*.05263)%1,O=Dn(T.rail.line,At(T.rail.t-T.rail.d*.073*F,0,1),!0);V.position.set(O.x+.21*F*Re(k*13),O.y+.61*F*(1-F),O.z+.31*F*vt(k*5)),V.scale.setScalar(.05*(1-F))}}),A.rotation.y=T.env*1.68,fh.material.opacity=T.wind?1:.5+.15*Re(X*3),Gs.visible=!!T.echo,T.echo&&Gs.position.set(T.echo.x,T.echo.y+.19,T.echo.z)}let fe=ue(n,85.8,6.58,-4.1,7),te=Q(n,85.8,6.58,-4.1);for(let T=0;T<8;T++){let X=new wt(new Sa(.88,23,10,1,!0),new on({color:16770725,transparent:!0,opacity:.115,depthWrite:!1,blending:zr,side:qt})),Z=Q(te);Z.rotation.y=T*ct/4,X.rotation.z=ct/2,X.position.x=11.5,Z.add(X)}let ve=Q(n,4,1.76,0),Ie=new wt(new ba(1,48),new on({color:16770967,transparent:!0,opacity:.23,side:qt,depthWrite:!1,blending:zr}));ve.rotation.y=-ct/2,Ie.scale.set(1.49,1.85,1),ve.add(Ie),ue(ve,0,0,0,3.8);let Oe={value:100},Fe={value:new ti},Qe={value:new _e},et=new Set;n.traverse(T=>{let X=T.material;if(!T.isMesh||!X||X.transparent||et.has(X))return;et.add(X);let Z=X.onBeforeCompile,V=X.customProgramCacheKey();X.customProgramCacheKey=()=>V+"-windvale",X.onBeforeCompile=function(k,F){Z.call(this,k,F),Object.assign(k.uniforms,{eyeDepth:Oe,heroUV:Fe,windowSize:Qe}),k.fragmentShader=`uniform float eyeDepth;uniform vec3 heroUV;uniform vec2 windowSize;
`+k.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if (eyeDepth>0. && 1./gl_FragCoord.w < eyeDepth-.08) {
        vec2 delta=(gl_FragCoord.xy-heroUV.xy)/windowSize.y;
        float keep=smoothstep(.105,.25,length(delta));
        if(keep<fract(dot(gl_FragCoord.xy,vec2(.375,.625))))discard;
      }`)}});let Ke=Q(n),tt=[];for(let T of[...n.children])T!==Ke&&!T.isLight&&T!==g.target&&Ke.add(T);let Ct=-1;function zt(T){T!==Ct&&(Ct=T,ri=0,Ke.visible=!T,T&&!tt[T]&&(tt[T]=Vm(T,{scene:n,group:Q,batch:w,mesh:ne,box:ee,rock:de,orb:b,beam:I,cyl:x,glow:ue,texture:dr,rand:xe})),tt.forEach((X,Z)=>X.root.visible=T===Z),n.background=T?tt[T].sky:h,n.fog.color.set(T===1?5532051:T===2?7755928:16768692))}let kt=c.scene;kt.traverse(T=>{if(!T.isMesh)return;T.castShadow=T.receiveShadow=!0;let X=T.material;/wool|lining|silk/.test(X.name)&&(X.map=X.bumpMap=L,X.bumpScale=.016,X.roughness=.87,X.color.multiplyScalar(2.34)),X.name.includes("leather")&&(X.bumpMap=C,X.bumpScale=.014,X.roughness=.54)});let Mt=Q(n),at=Q(Mt);at.add(kt);let It={};kt.traverse(T=>{T.isBone&&(It[T.name]=T,T.userData.base=T.quaternion.clone())});let Yt=Ce(n,0,.04,0,1.28,1.12),lt=ue(at,.42,.26,.14,.94),Je=17,rn=new _t,Vs=new Float32Array(Je*6),Zr=[];for(let T=2;T<Je*2;T+=2)Zr.push(T-2,T,T+1,T+1,T-1,T-2);rn.setIndex(Zr),rn.setAttribute("position",new Ft(Vs,3));let In=new wt(rn,new Nr({color:16723228,side:qt}));In.frustumCulled=!1,at.add(In);let Ln=[];for(let T=0;T<Je;T++)Ln.push(T/12,0,T/12,.18);rn.setAttribute("uv",new Ve(Ln,2)),In.material.map=L,In.castShadow=!0;let gi=540,Sn=new Float32Array(gi*3),Hs=[];for(let T=0;T<gi;T++)Hs.push([xe(-13,13),xe(-2,8),xe(-11,11)]);let _i=new _t;_i.setAttribute("position",new Ft(Sn,3));let mr=new gs(_i,new Ir({size:.102,map:re,transparent:!0,depthWrite:!1,opacity:.92,color:16771997,blending:zr}));mr.frustumCulled=!1,n.add(mr);let Kr=new ti,Jr=new ti,nt=new ti,Ws=ct/2,gn=0,ri=0,mh=0,gr=0,vi=new Zt,Xt=new dn,Tn=new Zn(1,1,{depthTexture:new _s(1,1),type:Kn});Tn.texture.colorSpace=Ht;let js=new va,Hn=new Di(-1,1,1,-1,0,2),Jt={src:{value:Tn.texture},depth:{value:Tn.depthTexture},px:{value:new _e},focus:{value:5},fold:{value:0},tint:{value:new R(1,1,1)},hurt:{value:0},dark:{value:0}},wn=new zn({uniforms:Jt,depthTest:!1,depthWrite:!1,vertexShader:`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,fragmentShader:`
 uniform sampler2D src,depth;
 uniform vec2 px;
 uniform float focus,fold,hurt,dark;
 uniform vec3 tint;
 varying vec2 v;
 void main(){
  vec3 center=texture2D(src,v).rgb;
  float d=texture2D(depth,v).r;
  float z=16.2/(180.-d*179.91);
  float coc=clamp(abs(1.-focus/max(.1,z))-.23,0.,1.)*(1.-smoothstep(.0,.43,fold));
  float radius=.49+coc*2.47;
  vec3 col=center*2.,glare=vec3(0.);
  vec2 dir=vec2(1.,0.);
  for(int j=0;j<9;j++){
   dir=mat2(-.737,.675,-.675,-.737)*dir;
   float t=sqrt((float(j)+.5)/9.);
   vec3 c=texture2D(src,v+dir*t*radius*px).rgb;
   col+=c;
   vec3 b=texture2D(src,v+dir*t*11.*px).rgb;
   glare+=max(b-.64,0.);
  }
  col=col/11.+glare*.056;
  vec2 q=(v-.5)*vec2(1.13,1.);
  float edge=dot(q,q);
  float l=dot(col,vec3(.2126,.7152,.0722));
  col=mix(vec3(l),col,1.12);
  col=col*(.83+.37*smoothstep(.015,.62,l))*tint+vec3(.002,.005,.011);
  col+=vec3(1.,.52,.15)*exp(-length((v-vec2(.13,.98))*vec2(5.,4.)))*.21*(1.-dark);
  col*=1.-.73*edge;
  col+=vec3(1.,.13,.05)*hurt*edge;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`});js.add(new wt(new Ai(2,2),wn));let Ja=[[1.03,1.02,1],[1.16,.99,.94],[1,.98,1.22],[.83,1.08,1.19],[1.14,.91,.96]];function gh(T,X,Z,V,k,F){let O=r.width,J=r.height;if(p<.8){t.setRenderTarget(null),t.render(n,i);return}Tn.setSize(O,J),Jt.focus.value=T,Jt.fold.value=X,Jt.px.value.set(1/O,1/J),Jt.tint.value.lerp(new ti(...Ja[Z]).multiplyScalar(1+.14*F),.055),Jt.hurt.value=V,Jt.dark.value=k?1:0,t.setRenderTarget(Tn),t.render(n,i),t.setRenderTarget(null),t.render(js,Hn)}function pl(T,X,Z,V){let k=T.level||0,F=k===1;zt(k),gr+=X;let O=gr,J=T.fold,pe=k||Z.night,ie=T.flags[4]?At(V/4,0,1):0;ze.value=O;let oe=T.speed>.008&&T.ground;oe&&(gn+=X*13),Ws+=Math.atan2(Re(Math.atan2(...T.dir)-Ws),vt(Math.atan2(...T.dir)-Ws))*(1-Math.exp(-X*15)),Mt.position.set(T.x,T.y+.055,T.z),at.rotation.y=Ws;let ye=T.terrain?.h??-10;Yt.position.set(T.x,ye+.096,T.z),Yt.scale.setScalar(At(1-.14*(T.y-ye),.18,1)),Yt.visible=!T.swing&&!T.climbing&&!T.rail&&ye>-9,at.position.y=oe?.056*Math.abs(vt(gn)):.017*Re(O*2.6);let Te=oe?Re(gn):0,me=(Ue,it,sn=0)=>{let Wn=It[Ue];Wn.quaternion.copy(Wn.userData.base).multiply(Xt.setFromEuler(new Rn(it,0,sn)))};if(me("Boot_L",T.ground?Te*.69:.68),me("Boot_R",T.ground?-Te*.69:-.32),me("Arm_L",T.swing?-2.53:-Te*.51),me("Arm_R",T.swing?-.65:Te*.39),me("Lantern",-.58*Te),me("Head",.052*Re(O*1.9),.045*Re(O*1.8)),me("Chest",oe?-.095:0),T.climbing){let Ue=Re(9*T.y);me("Arm_L",-2.69+.37*Ue),me("Arm_R",-2.69-.37*Ue),me("Boot_L",.36+.51*Ue),me("Boot_R",.36-.51*Ue)}T.rail&&(me("Arm_L",-.15,1.04),me("Arm_R",-.19,-1.13),me("Boot_L",.47),me("Boot_R",-.42),me("Chest",-.31,.16*Re(O*5))),T.swing&&(me("Arm_R",-2.52),me("Boot_R",.32),me("Chest",.22*vt(T.swing.t*ct))),T.dash>0&&me("Chest",-.44),T.slam&&me("Chest",-.68),lt.material.opacity=.73+.12*Re(O*11);for(let Ue=0;Ue<Je;Ue++){let it=Ue/(Je-1),sn=it*8-O*7,Wn=(T.rail?1.84:oe||T.swing?1.28:.84)*it,Xs=-.26-.65*it+.16*it*Re(sn*.67),hp=.86+it*(oe||T.rail||T.swing?.045:-.38)+it*.13*Re(sn),up=-.2-Wn;Vs.set([Xs,hp+.085,up,Xs+.06*Re(sn),hp-.11,up-.053],Ue*6)}rn.attributes.position.needsUpdate=!0,rn.computeVertexNormals(),k||(E.forEach((Ue,it)=>Ue.rotation.z+=(T.freeze?0:X)*(.24+.15*it+(T.flags[[0,1,3][it]]?.59:0))),N.forEach((Ue,it)=>Ue.offset.y=O*(.64+it*.04)),P.forEach((Ue,it)=>{Ue.visible=!T.collected.has(it)&&!T.side,Ue.position.y=Ue.userData.height+.71+.138*Re(O*2.28+it),Ue.rotation.y=.62*Re(O*2.93+it)}),ae.forEach(({jewel:Ue,i:it,glyph:sn})=>{sn.visible=J<.62,Ue.position.y=(it===2?1:1.21)+.084*Re(O*2.3+it),Ue.rotation.y=O*1.23,Ue.visible=it===5?!T.twin&&!T.flags[3]:!T.flags[it]}),be.forEach((Ue,it)=>{Ue.visible=J>.76&&T.flags[it]&&Math.abs(Ue.position.x-T.x)<13,Ue.scale.setScalar(At((J-.76)*5.6,0,1)),Ue.position.z=5.24,Ue.children[1].material.opacity=.6+.29*Re(O*3)}),ve.visible=T.flags[0]&&T.i===0&&J<.5,Ie.material.opacity=.19+.09*Re(O*3.9),fe.material.opacity=.16+ie*.84,te.visible=ie>0,te.rotation.y=O*.58,te.scale.setScalar(ie),W.forEach((Ue,it)=>{Ue.scale.y=.001+Math.max(ie,T.flags[it]?.54:0),Ue.visible=Ue.scale.y>.01}));for(let Ue=0;Ue<gi;Ue++){let[it,sn,Wn]=Hs[Ue],Xs=T.turn?1-Math.abs(.5-J)*2:0;Sn[Ue*3]=it+.44*Re(O+Ue)+Xs*Re(Ue*4),Sn[Ue*3+1]=F?9-(sn+2+O*(1.5+Ue%4*.27))%12:(sn+2+O*(.114+ie*.25))%10-2,Sn[Ue*3+2]=Wn+.41*vt(O+Ue)}_i.attributes.position.needsUpdate=!0,mr.material.color.set(F?13301247:k?16759551:16771997),mr.material.size=(F?.208:.135)+.29*ie+Re(J*ct)*.45;let Ne=Z.final?At(V/5,0,1):0,We=T.x,we=T.z,Ze=At((T.climbing?.23:T.rail?.48:T.swing?.22:k===2?.49:F?.32:.404)+T.pitch+(Z.lensPitch??Z.pitch)+.18*Ne,-.13,1.22)*(1-J),Et=dp(T.yaw,Z.yaw,T.swing?1.41*Re(ct*T.swing.t)**.65:0,Ne,J),si=((k===2?9.4:F?7.85:6.58)+(T.rail?.96*Re(ct*T.rail.t):T.swing?2.4*Re(ct*T.swing.t):0))*(Z.lensZoom??Z.zoom)+Ne*10,Pn=(1-J)*si+J*Math.max(9.7,8.8/a)*(Z.lensZoom??Z.zoom),_n=(1-J)*si*(T.rail?.89:1.018)+J*48,$a=Z.on?0:J*1.25+(1-J)*(T.climbing?.08:T.rail?1.7:1.36);Kr.set(T.x+(Z.pan||0)*J+$a*vt(T.yaw),T.y+1.13+2.24*Ne-(T.swing?.31*Re(T.swing.t*ct):0)+(T.climbing?.68:0),T.z+$a*Re(T.yaw)*(1-J)),!ri||Math.abs(Kr.x-Jr.x)>5||T.turn||J>0||Z.on||Z.final||X>.18?(Jr.copy(Kr),ri=1):Jr.lerp(Kr,1-Math.exp(-X*12)),nt.set(Re(Et)*vt(Ze),Re(Ze),vt(Et)*vt(Ze)).multiplyScalar(_n),i.position.copy(Jr).add(nt),i.lookAt(Jr),i.near=.09,i.far=180,i.aspect=a,vi.aspect=a,vi.near=i.near,vi.far=180,vi.fov=Math.atan(Pn/(_n*2))*360/ct,vi.updateProjectionMatrix(),s.left=-(s.right=Pn*a/2),s.top=-(s.bottom=-Pn/2),s.near=.09,s.far=180,s.updateProjectionMatrix();for(let Ue=0;Ue<16;Ue++)i.projectionMatrix.elements[Ue]=(1-J)*vi.projectionMatrix.elements[Ue]/_n+J*s.projectionMatrix.elements[Ue];i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),Qe.value.set(r.width,r.height),Fe.value.copy(Mt.position),Fe.value.y+=.76,Oe.value=Z.on||J>.001?-1:-Fe.value.clone().applyMatrix4(i.matrixWorldInverse).z/_n,Fe.value.project(i),Fe.value.x=(Fe.value.x+1)*r.width/2,Fe.value.y=(Fe.value.y+1)*r.height/2,h.offset.x=(1-h.repeat.x)*(.52+.38*Re(Et+1.65)+.08*Re(T.x*.21)),h.offset.y=At(1-h.repeat.y-.05-(Ze-.2)*.48-.1*J,0,1-h.repeat.y),n.backgroundIntensity=pe?.21+.41*ie:.96+.15*ie,n.fog.density=(.035-.031*J)*(Z.final?.55:1),n.fog.color.lerp(new ke(pe?4486544:[16770235,16762769,14603775,9824239,16764847][T.i]),X*2),m.intensity=pe?1:1.34,m.color.lerp(new ke(pe?11649023:[14939647,16773850,13095423,12778236,16767944][T.i]),.055),g.intensity=(pe?1.12:2.91)+ie*.65,_.intensity=pe?.54:1.24,g.color.lerp(new ke(pe?11390975:[16772548,16764554,16768767,14876666,16762004][T.i]),.055),g.position.set(We+6,16+T.y,we-12),g.target.position.set(We,T.y,we),v.position.copy(Mt.position),v.position.y+=.46,v.position.z-=.49,v.intensity=pe?2:1,mr.position.set(We,T.y,we),t.localClippingEnabled=J>.76,k?(n.backgroundIntensity=1,n.fog.density=Z.final?.016:F?.032:.025,n.fog.color.set(F?5467290:7688345),m.color.set(F?12377343:14796799),m.intensity=F?1.54:1.86,g.color.set(F?16768968:16767727),g.intensity=(F?1.96:2.05)+ie*.66,_.intensity=1.45,tt[k].draw(T,O,ie)):(Y.forEach((Ue,it)=>{Ue.visible=J>.66?Math.abs(it-T.i)<2:Math.hypot(Ue.position.x-We,Ue.position.z-we)<(u?33:50)}),M.forEach(({g:Ue,i:it})=>Ue.visible=J<.66),le(T,O,J),fe.visible=te.visible=T.i===4&&ie>0,Ae.forEach(({g:Ue,i:it,pos:sn,r:Wn,foreground:Xs})=>{Xs?Ue.visible=J<.66&&!(T.i===it&&nt.z>2.4&&T.v+nt.z>3.15&&T.v<4.5&&nt.y<4.75&&!Z.final):Ue.visible=J<.61&&!(T.i===it&&Ns(T.v)<2&&Math.abs(sn-T.u)<Wn+Math.abs(nt.x)*.92&&(sn-T.u)*nt.x>0)}),Se.forEach(({g:Ue,i:it})=>Ue.visible=J<.62&&it===T.i),J>.99&&(Mt.position.z=7)),Z.wide&&(n.fog.density*=.68),T.freeze>0?(g.color.set(10806527),_.color.set(6677503)):_.color.set(k===2?9622783:16767878),gh(_n,J,T.i,T.hit,pe,ie)}return{draw:pl,resize:f,renderer:t,bones:It,scene:n,camera:i,setQuality(T){p=T,f()}}}var sh=class{constructor(){this.muted=!1}start(){if(!this.ctx){let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.connect(e.destination),this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.music=e.createGain(),this.filter.connect(this.music).connect(this.master),this.track=new Audio("./assets/skysong.mp3"),this.track.loop=!0,this.source=e.createMediaElementSource(this.track),this.source.connect(this.filter);let t=this.noise=e.createBuffer(1,e.sampleRate*1.1,e.sampleRate),n=t.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;this.master.gain.value=this.muted?0:.72,this.adapt(0,!1)}this.ctx.resume().catch(()=>{}),this.track.play().catch(()=>{})}adapt(e,t,n=!1){if(!this.ctx)return;let i=this.ctx.currentTime;this.filter.frequency.setTargetAtTime(t?1270:4400+e*1820,i,.38),this.music.gain.setTargetAtTime(n?.12:t?.39:.52+e*.055,i,.51)}toggle(){this.muted=!this.muted,this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.04)}fx(e,t){if(!this.ctx||this.muted)return;let n=this.ctx,i=n.currentTime,s=(o,l,c,h=0,u=l,d="bandpass")=>{let p=n.createBufferSource(),f=n.createBiquadFilter(),g=n.createGain(),m=i+h;p.buffer=this.noise,f.type=d,f.frequency.setValueAtTime(l,m),f.frequency.exponentialRampToValueAtTime(u,m+o),g.gain.setValueAtTime(1e-4,m),g.gain.linearRampToValueAtTime(c,m+o*.18),g.gain.exponentialRampToValueAtTime(1e-4,m+o),p.connect(f).connect(g).connect(this.master),p.start(m,Math.random()*.05),p.stop(m+o)};if(e==="grind"){s(.43,3400,.066,0,1800),s(.24,730,.08,.02,1230);return}if(e==="swing"){s(1.3,510,.17,0,2600),s(.77,1730,.12,.54,320);return}if(e==="clasp"){s(.125,855,.14,0,293);return}if(e==="step"||e==="land"||e==="jump"){s(.15,420,.19,0,140,"lowpass"),s(.18,2600+Math.random()*2300,e==="land"?.089:.048,.022,850);return}e==="shift"&&(s(1,180,.19,0,4800),s(.62,6700,.065,.42,600));let a=t!=null?[523,659,784][t%3]:e==="light"?1220:e==="shift"?480:e==="final"?320:720;for(let o=0;o<4;o++){let l=n.createOscillator(),c=n.createGain(),h=i+o*.063;l.frequency.value=a*(1+o*.991),e==="shift"&&l.frequency.exponentialRampToValueAtTime(l.frequency.value*1.96,h+.89),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(.066/(o+1),h+.034),c.gain.exponentialRampToValueAtTime(1e-4,h+1.7),l.connect(c).connect(this.master),l.start(h),l.stop(h+1.8)}}};var Hi=null,Vi=null,Hr=!1,zi=!1,eg="sc.foldfall.guide.1";function H_(){try{return!localStorage.getItem(eg)}catch{return!0}}function tg(){return navigator.maxTouchPoints>0||matchMedia("(any-pointer:coarse)").matches||cg()||innerWidth<=920}var ge=r=>document.getElementById(r),Gt=new sh,Us=new Set,di=mp({getItem:r=>localStorage.getItem(r),setItem:(r,e)=>localStorage.setItem(r,e)}),rt=di.active,$m=!1,lh=()=>di.load(rt),ah=()=>{Vi||Hr||!di.save(rt,Me.save())&&!$m&&($m=!0,pr("\u5F53\u524D\u7A97\u53E3\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8FDB\u5EA6\u4EC5\u5728\u672C\u6B21\u6E38\u620F\u6709\u6548"))},sp=()=>rt?no[rt]:es,ul=r=>["\u7B2C\u4E00\u5173","\u7B2C\u4E8C\u5173","\u7B2C\u4E09\u5173"][r]+" \xB7 "+is[r],ng=()=>di.next!==rt?"\u524D\u5F80"+is[di.next]:lh().flags?"\u7EE7\u7EED\u65C5\u9014":"\u5F00\u59CB\u5192\u9669",Os,Me,pi=!1,Gi=0,qa=0,ni=!1;var Ye={on:!1,night:new URLSearchParams(location.search).get("theme")==="night",yaw:0,pitch:0,zoom:1,final:!1};document.body.classList.toggle("night",Ye.night);function pr(r){ge("message").textContent=r,qa=2.4}function np(r,e){if(r==="jump"&&Hi?.jump(),r==="camp"){ah();return}if(r==="boost"||r==="crash"){Gt.fx(r==="boost"?"jump":"land");return}if(r==="tone"){Gt.fx("light",e);return}if(r==="tip")return pr(e);if(["step","jump","land","grind","clasp","swing"].includes(r)){Gt.fx(r);return}r==="light"&&(Gt.fx(r),pr(Me.collected.size===15?"\u5149\u7075\u90FD\u56DE\u5BB6\u4E86":"\u5149\u7075\u56DE\u5230\u4E86\u63D0\u706F\u91CC")),r==="shift"&&(Gt.fx(r),Gt.adapt(Me.i,e)),r==="arrive"&&pr(sp()[e]),r==="sun"&&(Gt.fx(r),pr("\u65E5\u4E4B\u5370\u5DF2\u4EAE\uFF0C\u8361\u5230\u5BF9\u5CB8\u5BFB\u627E\u6708\u5370")),r==="seal"&&(Gt.fx(r),pr(rt?(rt===1?["\u793C\u7269\u88C5\u4E0A\u4E86\u96EA\u6A47","\u53CC\u94C3\u9F50\u9E23","\u6E56\u9762\u7684\u51B0\u878D\u5316\u4E86","\u98DE\u661F\u843D\u8FDB\u4E86\u63D0\u706F"]:["\u4E09\u8F6E\u6708\u4EAE\u91CD\u5408\u4E86","\u6D41\u661F\u5316\u6210\u4E86\u661F\u9636","\u53CC\u661F\u76F8\u6620","\u661F\u76D8\u5DF2\u5F52\u4F4D"])[e]:["\u62F1\u95E8\u5DF2\u82CF\u9192\u3000\xB7\u3000\u53EF\u4EE5\u6298\u53E0\u4E16\u754C\u4E86","\u98CE\u5E06\u8F6C\u52A8\u4E86","\u949F\u58F0\u4F20\u904D\u5C71\u8C37","\u65E5\u6708\u91CD\u9022\u3000\xB7\u3000\u542C\u89C1\u6D77\u6F6E\u4E86\u5417"][e])),r==="final"&&(Gt.fx(r),Ye.final=!0,Gi=0,bn(),ge("hud").hidden=!0),r==="settled"&&(bn(),pr(e?"\u6CBF\u91D1\u6865\u8D70\u5230\u5BF9\u5CB8":"\u5C71\u8C37\u5DF2\u5C55\u5F00")),r!=="shift"&&Gt.adapt(Me.i+Number(Me.flags[4]),Me.side),["arrive","seal","light","sun","final"].includes(r)&&ah()}function bn(){hg(),fr=ki=null,Us.clear(),document.querySelectorAll(".pressed").forEach(r=>r.classList.remove("pressed"))}function ig(){let r=Hi?.prompt(tg());if(Hi&&!r){ch(!0);return}ge("coach").hidden=!r,ge("hud").classList.toggle("learning",!!r),ge("hud").classList.toggle("look",r?.key==="look"),ui.classList.toggle("teach",r?.key==="joystick");for(let t of document.querySelectorAll("[data-act]"))t.classList.toggle("teach",r?.key===t.dataset.act);if(!r)return;let e="\u5F15\u5BFC "+r.step+" / 7";ge("step").textContent!==e&&(ge("step").textContent=e),ge("cue").textContent!==r.text&&(ge("cue").textContent=r.text)}function ch(r){if(Vi){let e=Vi;Vi=null,Hi=null,Me=e.s,rt=e.level,Gi=e.end,ge("game").dataset.realm=rt,bn(),Gt.adapt(Me.i,Me.side)}else{try{localStorage.setItem(eg,r?"done":"skip")}catch{}Hi=null}ig(),pr(r?"\u6559\u5B66\u5B8C\u6210\uFF0C\u7EE7\u7EED\u65C5\u9014":"\u5DF2\u9000\u51FA\u6559\u5B66")}function Qm(){Vi||(Vi={s:Me,level:rt,end:Gi}),bn(),rt=0,Gi=0,Me=new ts({},np),Hi=vh(Me),ge("game").dataset.realm=0,Gt.adapt(0,!1),ap()}ge("skip").onclick=()=>ch(!1);function ap(){ig();let r=Me.objective,e=r?Math.atan2(r.z-Me.z,r.x-Me.x)-Me.yaw-Math.PI/2:0;ge("needle").style.transform="rotate("+e+"rad)",ge("needle").hidden=!r||Me.side,ge("chapter").textContent=r?r.name:is[rt],ge("name").textContent=Me.location,ge("count").textContent=Me.collected.size+" / 15";let t=Me.hint;tg()&&(t=t.replaceAll("\u6309 Shift ","\u70B9").replaceAll("Shift ","\u70B9").replaceAll("\u6309 E ","\u6309\u4E92\u52A8").replaceAll("\u7A7A\u683C","\u8DF3\u8DC3")),ge("hint").textContent=t,ge("progress").textContent=Me.flags.map(n=>n?"\u25C6":"\u25C7").join(" "),ge("view").textContent=Me.turn?"\u2727":Me.side?"\u4FA7 \u5F71":ul(rt);for(let n of document.querySelectorAll("[data-act]")){let i=n.dataset.act,s=i==="shift"?rt===1?"\u6447\u94C3":rt===2?Me.phase?"\u91D1\u6708":"\u84DD\u6708":Me.side?"\u5C55\u5F00":"\u6298\u53E0":i==="e"?rt?Me.action?.kind==="ride"?rt===1?"\u96EA\u6A47":"\u661F\u8F68":"\u4E92\u52A8":Me.rail?"\u6389\u5934":Me.climbing?"\u6500\u722C":{rail:"\u6ED1\u8F68",climb:"\u6500\u722C",rope:"\u8361\u7EF3"}[Me.action?.kind]||"\u4E92\u52A8":n.getAttribute("aria-label");n.dataset.label!==s&&(n.dataset.label=s,n.setAttribute("aria-label",s)),n.classList.toggle("dim",!!(Me.turn||Me.side&&i!=="shift"&&i!=="e"&&i!=="jump"||i==="freeze"&&Me.freezeCD&&!Me.freeze||i==="dash"&&Me.cool||i==="shift"&&!Me.canFold&&!Me.side)),n.classList.toggle("ready",!!(i==="freeze"&&Me.freeze||i==="e"&&(Me.action||Me.rail)||i==="echo"&&Me.echo||i==="shift"&&(Me.side||Me.magnet||Me.phase)))}ge("message").style.opacity=Math.min(1,qa*2)}function cl(){let r=['<path d="M4 48Q37 11 75 44T152 40V66H0Z" fill="#79a286"/><path d="M65 49L71 22H80L86 49M71 22L76 14L81 22" fill="#fbebbd"/><path d="M58 5L94 41M58 41L94 5" stroke="#ffe6a2" stroke-width="4"/>','<path d="M0 49Q48 31 90 44T152 36V66H0Z" fill="#cee6fa"/><path d="M75 7L57 34H64L51 48H99L86 34H93Z" fill="#185056"/><path d="M75 3L78 9L85 9L79 14L81 20L75 16L69 20L71 14L65 9L72 9Z" fill="#ffdf80"/><path d="M60 30L91 42M90 30L62 43" stroke="#ffbf72" stroke-dasharray="2 4" stroke-width="3"/>','<circle cx="76" cy="31" r="22" fill="#ffcab3"/><ellipse cx="76" cy="31" rx="43" ry="9" fill="none" stroke="#fff3b2" stroke-width="2" transform="rotate(-23 76 31)"/>'];Wi("\u9009\u62E9\u5173\u5361",'<div class="chapters">'+is.map((e,t)=>{let n=di.load(t),i=t>di.unlocked;return'<button data-level="'+t+'" '+(i?"disabled":"")+'><svg viewBox="0 0 152 62">'+r[t]+"</svg><strong>"+ul(t)+"</strong><span>"+(i?"\u901A\u5173\u4E0A\u4E00\u5173\u89E3\u9501":(n.flags?.[4]?"\u5DF2\u5524\u9192":n.flags?"\u7EE7\u7EED":"\u51FA\u53D1")+"\u3000\u2727 "+(n.collected?.length||0)+"/15")+"</span></button>"}).join("")+"</div>");for(let e of document.querySelectorAll("[data-level]"))e.onclick=()=>{ll(),hh(+e.dataset.level)}}function op(){if(Vi)return oh();if(rt)return Wi(ul(rt),'<div class="route">'+sp().map((s,a)=>'<span class="'+(Me.i===a?"here":"")+'">'+(Me.flags[a]?"\u2726 ":"\u25C7 ")+s+"</span>").join("")+"</div><p>"+Me.hint+"</p>",[["\u9009\u62E9\u5173\u5361",cl]]);let r=pi?Me:new ts(lh()),e=(s,a=!1)=>Array.from({length:48},(o,l)=>{let c=Dn(s,l/47,a);return c.x+","+c.z}).join(" "),t=(s,a,o,l=!1)=>s.map(c=>'<polyline points="'+e(c,l)+'" fill="none" stroke="'+a+'" stroke-width="'+o+'"/>').join(""),n=Qt.map(({x:s,z:a,name:o},l)=>'<g transform="translate('+s+" "+a+')"><ellipse rx="9.6" ry="4" fill="#31574d" stroke="#9d8254" stroke-width=".27"/><text fill="#fff1cb" y=".8">'+o+'</text><text fill="#9b6c2b" y="'+(a?-5.4:7)+'">'+(r.flags[l]?"\u2726":"\u25C7")+"</text></g>").join(""),i=Xn.map(s=>'<path d="M'+s.x+" -14 V"+Qt[s.i].z+'" stroke="#658964" stroke-width="1" stroke-dash=".5 .4"/><ellipse cx="'+s.x+'" cy="-14" rx="5" ry="3.6" fill="#75916e"/>').join("");Wi("\u98CE\u8C37\u624B\u7ED8\u56FE",'<svg class="chart" viewBox="-11 -48 102 72">'+t(qs,"#967653",.6)+i+t(eo,"#bc7031",.83,!0)+Qa.map(([s,a,o])=>'<path d="M'+s+" "+o+" Q"+(s+a)/2+" "+(o+3)+" "+a+" "+o+'" stroke="#276c79" stroke-width=".66" fill="none"/>').join("")+n+'<circle cx="'+r.x+'" cy="'+r.z+'" r="1.33" fill="#bf3b29" stroke="white" stroke-width=".52"/></svg><div class="legend">\u6731\u7EA2\u4E3A\u4F60\u6240\u5728\u7684\u4F4D\u7F6E\u3000\xB7\u3000\u25C7 \u6C89\u7761\u7684\u5370\u8BB0<br>\u94DC\u8272\u6ED1\u8F68\u3000\u68D5\u8272\u6808\u9053\u3000\u9752\u8272\u6446\u7EF3\u3000\u7EFF\u85E4\u901A\u5411\u5C71\u810A</div>',[["\u9009\u62E9\u5173\u5361",cl]])}ge("stages").onclick=cl;ge("location").onclick=op;function hh(r=di.next,e=!1){if(r<0||r>di.unlocked)return;bn(),Hi=null,Vi=null,Hr=zi=!1,rt=r,ni=!1,qa=0,ge("panel").hidden=ge("finish").hidden=ge("photos").hidden=!0,Object.assign(Ye,{on:!1,final:!1,yaw:0,pitch:0,zoom:1});let t=e?{}:lh();try{screen.orientation?.lock?.("landscape")?.catch(()=>{})}catch{}Me=rt?new io(rt,t,np):new ts(t,np),Gi=Me.flags[4]?6:0,Ye.final=!1,!rt&&!Me.flags[0]&&!Me.i&&H_()&&(Hi=vh(Me)),pi=!0,ge("title").hidden=!0,ge("hud").hidden=!1,ge("game").dataset.realm=rt,document.querySelector(".keyguide").textContent="WASD \u79FB\u52A8\u3000\u7A7A\u683C \u8FDE\u8DF3\u3000R \u51B2\u523A\u3000C \u4E0B\u7838\u3000Q \u7559\u5F71\u3000F \u5B9A\u65F6\u3000E \u4E92\u52A8\u3000Shift "+["\u6298\u53E0","\u6447\u94C3","\u5207\u6362\u6708\u76F8"][rt],pr(ul(rt)),ah(),Gt.start(),Gt.adapt(Me.i,Me.side),ap(),hl=performance.now()}function rg(){Vi&&ch(!1),Hi=null,pi=!1,Ye.final=!1,ni=!1,bn(),ge("hud").hidden=ge("finish").hidden=ge("panel").hidden=!0,ge("title").hidden=!1,Gt.track?.pause(),ge("start").textContent=ng()}function Wi(r,e,t=[]){bn(),ni=!0,Gt.adapt(0,!1,!0),ge("heading").textContent=r,ge("content").innerHTML=e,ge("menu").replaceChildren();for(let[n,i]of[...t,["\u8FD4\u56DE",null]]){let s=document.createElement("button");s.textContent=n,s.onclick=()=>{ll(),i?.()},ge("menu").append(s)}ge("panel").hidden=!1}function ll(){ni=!1,ge("panel").hidden=!0,Me&&Gt.adapt(Me.i,Me.side),hl=performance.now()}function oh(){if(pi&&rt)return Wi(ul(rt),"\u6447\u6746 / WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u8F6C\u5411\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u6309\u5730\u540D\u67E5\u770B\u8DEF\u7EBF\u3002<br>\u7A7A\u683C\u8FDE\u8DF3\uFF0CE \u4E92\u52A8\uFF0CR \u51B2\u523A\uFF0CC \u7A7A\u4E2D\u4E0B\u7838\uFF0CQ \u7559\u5F71\uFF0CF \u5B9A\u65F6\u3002<br>"+(rt===1?"\u6309\u6447\u94C3 / Shift \u5438\u5F15\u5149\u7075\u3002\u5FAA\u7740\u5149\u67F1\u89E3\u5F00\u673A\u5173\uFF0C\u518D\u5230\u91D1\u73AF\u5185\u4E58\u96EA\u6A47\uFF0C\u5DE6\u53F3\u63A7\u5236\u65B9\u5411\u3002":"\u6309\u84DD\u6708\u6216\u91D1\u6708 / Shift \u5207\u6362\u6708\u76F8\u3002\u5149\u5708\u7684\u989C\u8272\u8981\u548C\u4F60\u5F53\u524D\u7684\u6708\u76F8\u4E00\u81F4\u3002\u8DF3\u5411\u7A7A\u5FC3\u661F\u9636\u65F6\uFF0C\u5728\u843D\u5730\u524D\u5207\u6362\u989C\u8272\u3002"));Wi("\u64CD\u4F5C\u6307\u5357","<b>\u6447\u6746 / WASD</b>\u81EA\u7531\u79FB\u52A8\u3002\u5411\u53F3\u6ED1\u5411\u53F3\u770B\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u70B9\u89C2\u5BDF\u53EF\u62C9\u8FDC<br><b>\u5730\u540D / M</b>\u67E5\u770B\u5730\u56FE\u3002\u7F57\u76D8\u6307\u5411\u672A\u82CF\u9192\u7684\u5370\u8BB0<br><b>\u4E92\u52A8 / E</b>\u5728\u91D1\u73AF\u6293\u7EF3\u3001\u6ED1\u8F68\u6216\u6293\u85E4\uFF0C\u63A8\u6447\u6746\u4E0A\u4E0B\u722C<br><b>\u8DF3\u8DC3 / \u7A7A\u683C</b>\u7A7A\u4E2D\u53EF\u518D\u8DF3\uFF0C\u4E5F\u80FD\u63D0\u524D\u677E\u624B<br><b>\u51B2\u523A / R</b>\u52A0\u901F\u6ED1\u8F68\uFF0C\u6ED1\u884C\u4E2D\u6309\u4E92\u52A8\u53EF\u6389\u5934<br><b>\u4E0B\u7838 / C</b>\u817E\u7A7A\u540E\u6572\u54CD\u949F\u53F0<br><b>\u7559\u5F71 / Q</b>\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600<br><b>\u5B9A\u65F6 / F</b>\u6682\u505C\u98CE\u8F66\u548C\u98CE\u9600<br><b>\u6298\u53E0 / Shift</b>\u5524\u9192\u62F1\u95E8\u540E\u5728\u6751\u4E2D\u6728\u8DEF\u4E0A\u4F7F\u7528\uFF0C\u6CBF\u91D1\u6865\u6362\u5CB8<br><b>\u6444\u5F71 / P</b>\u65CB\u8F6C\u4E0E\u7F29\u653E\u3002Esc \u6682\u505C\u3002\u65C5\u9014\u81EA\u52A8\u4FDD\u5B58\u3002")}function sg(){Wi("\u6682\u6B47\u7247\u523B","\u7EC3\u4E60\u65B0\u624B\u6559\u5B66\u65F6\u4F1A\u4FDD\u7559\u539F\u6765\u7684\u4F4D\u7F6E\u548C\u8FDB\u5EA6\u3002",Vi?[["\u91CD\u65B0\u7EC3\u4E60",Qm],["\u9000\u51FA\u7EC3\u4E60",()=>ch(!1)],["\u64CD\u4F5C",oh]]:[["\u65B0\u624B\u6559\u5B66",Qm],["\u64CD\u4F5C",oh],["\u9009\u62E9\u5173\u5361",cl],["\u672C\u5173\u5730\u56FE",op],["\u955C\u5934\u56DE\u6B63",()=>{Me.yaw=Me.pitch=0}],["\u753B\u8D28",j_],["\u8FD4\u56DE\u843D\u811A\u5904",()=>{Me.reset(),Gt.adapt(Me.i,!1)}],["\u56DE\u6249\u9875",rg],["\u91CD\u73A9\u672C\u5173",()=>Wi("\u91CD\u73A9\u672C\u5173","\u4EC5\u91CD\u7F6E"+is[rt]+"\u7684\u8FDB\u5EA6\u548C\u5149\u7075\uFF0C\u4FDD\u7559\u5DF2\u89E3\u9501\u7684\u5173\u5361\u3002",[["\u786E\u8BA4\u91CD\u73A9",()=>hh(rt,!0)]])],...uh?[["\u8FD4\u56DE\u684C\u9762",lp]]:[]])}var uh=window.parent!==window&&new URLSearchParams(location.search).get("embed")==="phone";function lp(){bn(),Me&&pi&&ah(),Gt.track?.pause();try{screen.orientation?.unlock?.()}catch{}window.parent.postMessage("foldfall:close",location.origin)}uh&&(document.querySelector(".leave").hidden=!1,document.querySelector(".leave").onclick=lp);ge("manual").onclick=oh;ge("gallery").onclick=()=>Wi("\u7FA4\u5C9B\u753B\u5ECA",'<img src="assets/cover.png">\u98CE\u8F66\u539F \xB7 \u6982\u5FF5\u539F\u753B<br><a href="gallery/index.html" target="_blank" rel="noopener">\u67E5\u770B\u98CE\u666F\u4E0E\u89D2\u8272\u56FE\u518C \u2197</a>');ge("lights").onclick=()=>Wi("\u63D0\u706F\u91CC\u7684\u5149\u7075",sp().map((r,e)=>"<b>"+r+"</b>"+[0,1,2].map(t=>Me.collected.has(3*e+t)?"\u2726":"\u25C7").join("\u3000")).join("<br>")+(rt?"<br><br>\u7559\u610F\u5C9B\u5C7F\u8FB9\u7F18\u548C\u9014\u4E2D\u6F02\u6D6E\u7684\u5149\u7075\u3002":"<br><br>\u5230\u6751\u53E3\u3001\u5C71\u810A\u548C\u6C34\u5CB8\u542C\u4E00\u542C\u3002"));ge("pause").onclick=sg;ge("music").onclick=()=>{Gt.toggle(),ge("music").textContent=Gt.muted?"\xD7":"\u266B"};ge("explore").onclick=()=>{Ye.final=!1,ge("finish").hidden=!0,ge("hud").hidden=!1};ge("endhome").onclick=rg;ge("next").onclick=()=>rt<2?hh(rt+1):cl();function W_(){ge("finish").hidden=!1,ge("next").textContent=rt===2?"\u9009\u62E9\u5173\u5361":"\u4E0B\u4E00\u5173 \xB7 "+is[rt+1],ge("finishTitle").textContent=["\u7FA4\u5C9B\u590D\u82CF","\u5723\u8BDE\u5FEB\u4E50\uFF0CLumi","\u661F\u6D77\u82CF\u9192"][rt],ge("ending").textContent=["Where light returns","A Christmas wish","Beyond the tide"][rt],ge("finishMsg").textContent=["\u8D8A\u8FC7\u4E91\u6D77\uFF0C\u96EA\u9547\u7684\u7B2C\u4E00\u58F0\u94C3\u54CD\u4F20\u6765\u4E86\u3002","\u6811\u9876\u7684\u661F\u661F\u843D\u8FDB\u6708\u6D77\uFF0C\u9CB8\u7FA4\u6B63\u7B49\u4F60\u56DE\u5BB6\u3002","\u4E09\u6BB5\u65C5\u7A0B\uFF0C\u4E09\u76CF\u706F\u3002\u968F\u65F6\u53EF\u4EE5\u56DE\u6765\u770B\u770B\u3002"][rt]+"\u3000\u2727 "+Me.collected.size+" / 15"}function Ya(r,e=!1){if(!(r&&(Me.turn||Ye.final))){if(zi=r&&e,ge("photoTitle").textContent=zi?Me.side?"\u89C2\u5BDF \xB7 \u5DE6\u53F3\u67E5\u770B\u91D1\u6865\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u89C2\u5BDF \xB7 \u62D6\u52A8\u73AF\u987E\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2\u3000\xB7\u3000\u6EDA\u8F6E\u6216 \xB1 \u7F29\u653E",ge("centerCam").hidden=!zi,ge("shoot").hidden=zi,ge("pback").textContent=Hr?"\u56DE\u5230\u6249\u9875":zi?"\u56DE\u5230\u89D2\u8272":"\u8FD4\u56DE",zi&&ag(),Hr&&r&&(Ye.lensZoom=Ye.zoom,Ye.lensPitch=Ye.pitch),!r&&Hr){Hr=!1,pi=!1,Me=null,rt=di.active,Ye.on=!1,ge("photos").hidden=!0,ge("title").hidden=!1,Object.assign(Ye,{yaw:0,pitch:0,zoom:1,pan:0,wide:!1,lensZoom:1,lensPitch:0}),bn();return}Ye.wide=zi,Ye.pan=0,bn(),Ye.on=r,ge("hud").hidden=r,ge("photos").hidden=!r,r||Object.assign(Ye,{yaw:0,pitch:0,zoom:1})}}function ag(){Object.assign(Ye,{yaw:0,pitch:At(.36-Me.pitch,-.35,.9),zoom:1.95,pan:0})}ge("centerCam").onclick=ag;ge("observe").onclick=()=>Ya(!0,!0);ge("peek").onclick=()=>{Hr=!0,pi=!0,ni=!1,rt=di.next,Gi=0,qa=0;let r=lh();Me=rt?new io(rt,r):new ts(r),ge("title").hidden=!0,hl=performance.now(),Ya(!0,!0)};ge("photo").onclick=()=>Ya(!0);ge("pback").onclick=()=>Ya(!1);var cp=r=>Ye.zoom=At(Ye.zoom*r,zi?1:.36,zi?3.2:2.6);ge("closer").onclick=()=>cp(.85);ge("farther").onclick=()=>cp(1.15);ge("shoot").onclick=()=>{let r=document.createElement("a");r.href=ge("world").toDataURL("image/png"),r.download="Foldfall-"+(Me.i+1)+"-"+Date.now()+".png",r.click()};ge("photos").onwheel=r=>cp(r.deltaY<0?.92:1.08);var ki;ge("photos").onpointerdown=r=>{r.target.closest("button")||ki||(ki=[...Xa(r),r.pointerId],dh(ge("photos"),r.pointerId))};ge("photos").onpointermove=r=>{if(!ki||ki[2]!==r.pointerId)return;let e=Xa(r)[0]-ki[0];Me.side?Ye.pan=At((Ye.pan||0)+e*.025,-7,7):Ye.yaw+=_h(e,.009),Ye.pitch=At(Ye.pitch+(Xa(r)[1]-ki[1])*.005,-.34,.88),ki=[...Xa(r),r.pointerId]};ge("photos").onpointerup=ge("photos").onpointercancel=ge("photos").onlostpointercapture=r=>{ki?.[2]===r.pointerId&&(ki=null)};function og(r){pi&&!ni&&!Ye.on&&!Ye.final&&Me.press(r)}addEventListener("keydown",r=>{let e=r.key.toLowerCase();if(["w","s","a","d"," ","e","shift","p","escape"].includes(e)&&r.preventDefault(),!r.repeat&&!(r.key==="Enter"&&r.target.closest?.("button"))){if(!pi){e==="escape"&&(ni?ll():uh&&lp());return}if(e==="escape"&&ni){ll();return}if(e==="escape"&&!Ye.final){ni?ll():Ye.on?Ya(!1):sg();return}if(Ye.final&&!ni&&e==="enter"&&!ge("finish").hidden){r.preventDefault(),ge("next").click();return}if(!(ni||Ye.final)){if(e==="m"&&!Ye.on){op();return}if(e==="p"||e==="v"){Ya(!Ye.on,e==="v");return}Ye.on||(["a","s","d","w"].includes(e)?Us.add(e):og({" ":"jump",c:"slam",r:"dash",q:"echo",f:"freeze"}[e]||e))}}});addEventListener("keyup",r=>Us.delete(r.key.toLowerCase()));addEventListener("blur",bn);addEventListener("orientationchange",bn);document.addEventListener("visibilitychange",()=>{bn(),document.hidden?Gt.track?.pause():pi&&!Hr&&Gt.start()});var ui=ge("joystick"),lg=ge("knob"),mn={x:0,y:0},ja=null,fr=null,{turned:cg,point:Xa}=gp(ge("game"),()=>{bn(),Os?.resize()});function dh(r,e){try{r.setPointerCapture?.(e)}catch{}}function hg(){ja=null,mn.x=mn.y=0,lg.style.transform="translate(0,0)"}function ug(r){let e=ui.getBoundingClientRect(),t=r.clientX-e.left-e.width/2,n=r.clientY-e.top-e.height/2;if(!e.width||!e.height)return;cg()&&([t,n]=[n,-t]);let i=Math.hypot(t,n),s=e.width*.31,a=Math.min(1,i/s);lg.style.transform="translate("+t/Math.max(1,i)*a*s+"px,"+n/Math.max(1,i)*a*s+"px)";let o=At((a-.14)/.76,0,1)/Math.max(.01,i);mn.x=t*o,mn.y=n*o,Math.abs(mn.x)<.14&&(mn.x=0),Math.abs(mn.y)<.14&&(mn.y=0),Me&&!Me.side&&!Me.turn&&Math.hypot(mn.x,mn.y)>.2&&(Me.walkDir=[-mn.y*Math.cos(Me.yaw)-mn.x*Math.sin(Me.yaw),mn.x*Math.cos(Me.yaw)-mn.y*Math.sin(Me.yaw)])}ui.onpointerdown=r=>{r.preventDefault(),r.stopPropagation(),ja===null&&(ja=r.pointerId,dh(ui,ja),ug(r))};ui.onpointermove=r=>{ja===r.pointerId&&ug(r)};ui.onlostpointercapture=ui.onpointerup=ui.onpointercancel=r=>{r.pointerId===ja&&hg()};for(let r of document.querySelectorAll("[data-act]"))r.onpointerdown=e=>{e.stopPropagation(),e.preventDefault(),dh(r,e.pointerId),r.classList.add("pressed"),og(r.dataset.act)},r.onpointercancel=r.onpointerup=r.onlostpointercapture=()=>r.classList.remove("pressed");for(let r of["contextmenu","selectstart","dragstart"])document.addEventListener(r,e=>e.preventDefault(),{capture:!0});document.addEventListener("selectionchange",()=>{let r=window.getSelection();r&&!r.isCollapsed&&r.removeAllRanges()});for(let r of[ui,ge("skills")])r.addEventListener("touchstart",e=>{e.cancelable&&e.preventDefault()},{passive:!1});addEventListener("pagehide",bn);ge("hud").onpointerdown=r=>{r.target.closest("button,#joystick,#skills,#location,#coach")||Me.side||Me.turn||Ye.final||fr||(fr=[r.pointerId,...Xa(r)],dh(ge("hud"),r.pointerId))};ge("hud").onpointermove=r=>{if(fr?.[0]!==r.pointerId||Me.turn||Me.side)return;let[e,t]=Xa(r);Me.yaw+=_h(e-fr[1]),Me.pitch=At(Me.pitch+(t-fr[2])*.004,-.24,.84),Hi?.turn(Me.yaw,Me.pitch),fr=[r.pointerId,e,t]};ge("hud").onpointerup=ge("hud").onpointercancel=ge("hud").onlostpointercapture=r=>{r.pointerId===fr?.[0]&&(fr=null)};ge("hud").ondblclick=r=>{r.target.closest("button,#joystick")||(Me.yaw=Me.pitch=0)};if(!window.PointerEvent)for(let r of[ui,...document.querySelectorAll("[data-act]"),ge("hud"),ge("photos")])for(let[e,t]of[["touchstart","onpointerdown"],["touchmove","onpointermove"],["touchend","onpointerup"],["touchcancel","onpointercancel"]])r.addEventListener(e,n=>{if(!(n.target.closest("button,#joystick,#location,#coach")&&r!==ui&&!r.dataset.act)){n.stopPropagation(),n.cancelable&&n.preventDefault();for(let i of n.changedTouches)r[t]?.({target:n.target,pointerId:i.identifier,clientX:i.clientX,clientY:i.clientY,preventDefault(){},stopPropagation(){}})}},{passive:!1});var hl=0;function ip(r,e=!0){if(!(!pi||ni)){if(!Ye.on&&!Ye.final&&Me.tick(r,mn.x+Number(Us.has("d"))-Number(Us.has("a")),mn.y+Number(Us.has("s"))-Number(Us.has("w"))),Ye.final&&(Gi+=r,Gi>=4.2&&ge("finish").hidden&&W_()),qa=Math.max(0,qa-r),ge("flash").style.opacity=Math.max(Me.impact*.78,.51*Math.sin(Me.fold*Math.PI),Ye.final?.77*Math.max(0,1-Math.abs(Gi-.68)/.68):0),e){let t=1-Math.exp(-r*12);Ye.lensZoom=(Ye.lensZoom||1)+(Ye.zoom-(Ye.lensZoom||1))*t,Ye.lensPitch=(Ye.lensPitch||0)+(Ye.pitch-(Ye.lensPitch||0))*t,Os.draw(Me,Ye.on?0:r,Ye,Gi)}Ye.on||ap()}}function rp(r){let e=Math.min(.096,Math.max((r-hl)/1e3,0));hl=r,ip(e),requestAnimationFrame(rp)}try{ge("start").textContent="\u6B63\u5728\u8F7D\u5165\u6A21\u578B\u548C\u7EB9\u7406\u2026",Os=await Jm(ge("world"),r=>ge("start").textContent="\u6B63\u5728\u5524\u9192"+es[r]+"\u2026"),clearTimeout(window.loadDeadline),ge("retry").hidden=!0,ge("error").textContent="",ge("peek").disabled=!1,ge("stages").disabled=!1,ge("start").disabled=!1,ge("start").textContent=ng(),ge("start").onclick=()=>hh(),uh&&window.parent.postMessage("foldfall:ready",location.origin),new URLSearchParams(location.search).has("inspect")?window.inspector={get s(){return Me},step:ip,advance:r=>ip(r,!1),stage:Os,photo:Ye,sound:Gt,frame:rp}:requestAnimationFrame(rp)}catch(r){clearTimeout(window.loadDeadline),window.showLoadError(/webgl/i.test(String(r))?"\u65E0\u6CD5\u542F\u52A8 \u56FE\u5F62\u5F15\u64CE\uFF0C\u8BF7\u7528 Safari \u6253\u5F00\u7F51\u5740\u5E76\u5141\u8BB8\u56FE\u5F62\u52A0\u901F\u3002":"\u6E38\u620F\u8D44\u6E90\u8F7D\u5165\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002"),console.error(r)}function j_(){Wi("\u6E32\u67D3\u7CBE\u5EA6","\u9AD8\u6E05\u6A21\u5F0F\u6309\u8BBE\u5907\u50CF\u7D20\u5BC6\u5EA6\u6E32\u67D3\u3002\u7CBE\u7EC6\u6A21\u5F0F\u63D0\u9AD8\u91C7\u6837\u7CBE\u5EA6\uFF0C\u753B\u9762\u5361\u987F\u65F6\u53EF\u4EE5\u5207\u56DE\u6D41\u7545\u3002",[["\u6D41\u7545",()=>Os.setQuality(.76)],["\u9AD8\u6E05",()=>Os.setQuality(1)],["\u7CBE\u7EC6",()=>Os.setQuality(1.26)]])}
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
