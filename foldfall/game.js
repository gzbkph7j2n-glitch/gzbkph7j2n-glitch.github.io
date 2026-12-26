var{sin:Di,cos:xs,PI:vs,hypot:zr,abs:tn}=Math,ft=(r,e,t)=>Math.min(t,Math.max(e,r)),_s=["\u521D\u9192\u5EAD","\u98CE\u8F66\u539F","\u9E23\u949F\u53F0","\u53CC\u751F\u5C7F","\u5F52\u706F\u5CAC"],nn=_s.map((r,e)=>({name:r,x:e*20,z:e%2?-28:0})),ii=(r,e)=>r===3&&tn(e)<2.46,Yl=[[4,0],[5,0],[2.6,0],[7,0],[5,0]],ri=[0,20,40,55,80].map((r,e)=>({x:r,z:-14,y:[6,6,10,10,5][e],i:e,sign:e%2?-1:1,name:["\u8537\u8587\u5D16","\u98CE\u6816\u5CAD","\u767D\u6866\u5929\u53F0","\u6708\u6842\u53F0","\u6F6E\u6C50\u82B1\u56ED"][e]})),Eo=[[4.55,15.45,-14,6],[44.55,50.45,-14,10],[56.45,63.55,-28,0]],Ao=[[8,32,0,0,0,12],[28,52,-28,0,0,-12],[48,72,0,0,0,14],[59,76,-14,10,5,-5]],fa=[[24,36,-14,6,10],[5,35,0,0,0,18],[25,55,-28,0,0,-18],[45,75,0,0,0,20]];function jn([r,e,t,n,i,s=0],a,o=!1){let l=Di(vs*a),c=Di(2*vs*a),h=o?a:ft((a-.16)/.68,0,1);return{x:r+(e-r)*a,y:n+(i-n)*h+(o?.12+l*(3.6+1.6*c):-.85*Di(vs*h)),z:t+s*l+(o?1.45*c:0)}}var rf=fa.map(r=>Array.from({length:101},(e,t)=>jn(r,t/100))),Zl=nn.map(({x:r,z:e},t)=>[[-6,-1.9],[ri[t].x-r,-14-e,ri[t].y],[7.4,2.3]]),ql=(r,e,t)=>r===2&&tn(e-2.6)<=1.68&&tn(t)<=2?2.18:0;function Qh(r,e){let t=null,n=(i,s,a)=>{(!t||s>t.h)&&(t={i,h:s,kind:a})};for(let[i,s]of nn.entries()){let a=r-s.x,o=e-s.z,l=ri[i];tn(o)<=5.1&&tn(a)+Math.max(0,tn(o)-1.55)*.76<10.39&&!ii(i,a)&&n(i,ql(i,a,o),"village"),tn(r-l.x)<=1.56&&(e+14)*l.sign>=4.1&&(e+14)*l.sign<=10&&n(i,0,"jetty"),((r-l.x)/5.62)**2+((e+14)/4.52)**2<=1&&n(i,l.y,"ridge")}for(let i=0;i<rf.length;i++){let[s,a]=fa[i];if(r<s-1.3||r>a+1.3)continue;let o=rf[i],l=ft(Math.round((r-s)/(a-s)*100),0,100),c=1.39,h;for(let u=Math.max(0,l-12);u<=Math.min(100,l+12);u++){let d=o[u],p=zr(d.x-r,d.z-e);p<c&&(c=p,h=d.y)}h!==void 0&&n(i===0?r<30?1:2:i-1+(l>=50?2:0),h,"bridge")}return t}var eu=r=>r*r*(3-2*r),tu=(r,e,t)=>{r.yaw+=Math.atan2(Di(e-r.yaw),xs(e-r.yaw))*(1-Math.exp(-t*4))},ys=class{constructor(e={},t=()=>{}){this.emit=t,this.flags=_s.map((s,a)=>!!e.flags?.[a]),this.collected=new Set(e.collected||[]),this.i=ft(e.i|0,0,4),this.clock=this.env=this.stepTime=0,this.twin=!!e.twin;let n=e.camp,i=n&&Qh(n.x,n.z);this.camp=i&&tn(n.y-i.h)<.12?{...n,i:i.i}:null,this.reset()}save(){return{flags:this.flags,collected:[...this.collected],i:this.i,camp:this.camp,twin:this.twin}}reset(){let e=nn[this.i];this.camp??={x:e.x-6.9,z:e.z,y:0,i:this.i},Object.assign(this,this.camp,{speed:0,vy:0,air:0,dir:[1,0],ground:!0,side:!1,turn:null,fold:0,climbing:null,swing:null,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,drift:0,grace:.09,auto:0})}get u(){return this.x-nn[this.i].x}get v(){return this.z-nn[this.i].z}get terrain(){return Qh(this.x,this.z)}get location(){return this.rail?"\u6D41\u661F\u94DC\u8F68":this.swing?"\u56DE\u58F0\u8C37":this.climbing?"\u85E4\u8513\u5D16\u58C1":this.terrain?.kind==="ridge"?ri[this.i].name:this.terrain?.kind==="bridge"?"\u98CE\u94C3\u6808\u9053":_s[this.i]}near(e,t,n=0,i=1.52){return zr(e-this.x,t-this.z)<i&&tn(n-this.y)<1.25}get canFold(){return this.flags[0]&&this.ground&&tn(this.v)<2.45&&!ql(this.i,this.u,this.v)&&!ii(this.i,this.u)}get action(){if(!this.ground||this.side||this.turn)return null;for(let n of ri)for(let i of[!1,!0])if(this.near(n.x,-14+n.sign*(i?3.58:5.31),i?n.y:0,1.84))return{kind:"climb",r:n,top:i};if(this.near(55,-28,0,1.12)&&!this.twin)return{kind:"sun"};for(let n of Eo)for(let i of[0,1])if(this.near(n[i],n[2],n[3],1.66))return{kind:"rope",line:n,end:i};for(let n of Ao)for(let i of[0,1])if(this.near(n[i],n[2],n[3+i],1.68))return{kind:"rail",line:n,end:i};let[e,t]=Yl[this.i];if(!this.flags[this.i]&&this.near(e+this.i*20,t+nn[this.i].z,this.i===2?2.18:0))return{kind:"seal"}}get hint(){if(this.turn)return"\u8BA9\u4E24\u5CB8\u7684\u8F6E\u5ED3\u91CD\u53E0";if(this.side)return this.i===3&&this.u<0?"\u5C55\u5F00\u540E\u6293\u7EF3\u524D\u5F80\u4E1C\u5CB8":this.i===2&&this.u<1?"\u5C55\u5F00\u540E\u7ED5\u8FC7\u53E4\u949F":"\u5DE6\u53F3\u79FB\u52A8\u8FC7\u6865\u3000\xB7\u3000\u6298\u53E0\u952E\u5C55\u5F00";if(this.climbing)return"\u63A8\u6447\u6746\u4E0A\u4E0B\u6500\u722C\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B";if(this.rail)return"\u51B2\u523A\u52A0\u901F\u3000\xB7\u3000\u4E92\u52A8\u6389\u5934\u3000\xB7\u3000\u8DF3\u8DC3\u79BB\u8F68";if(this.swing)return"\u5411\u524D\u63A8\u52A0\u5FEB\u6446\u8361\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B\u6216\u968F\u7EF3\u843D\u5730";let e=this.action;return e?.kind==="rail"?"\u6309\u4E92\u52A8\u6ED1\u4E0A\u94DC\u8F68":e?.kind==="rope"?"\u6309\u4E92\u52A8\u6293\u7EF3\u8361\u8FC7\u5CE1\u8C37":e?.kind==="climb"?e.top?"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0B\u6ED1\u56DE\u6751\u5E84":"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0A\u6500\u5230\u5C71\u810A":e?.kind==="sun"?"\u6309\u4E92\u52A8\u6536\u4E0B\u65E5\u5149\uFF0C\u5E26\u5230\u5BF9\u5CB8":e?.kind==="seal"?["\u6309\u4E92\u52A8\u5524\u9192\u62F1\u95E8\uFF0C\u89E3\u9501\u6298\u53E0",this.wind?"\u6309\u4E92\u52A8\u63A5\u901A\u98CE\u8F66":"\u5728\u84DD\u76D8\u7559\u5F71\uFF0C\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600","\u8DF3\u8D77\u4E0B\u7838\uFF0C\u6572\u54CD\u53E4\u949F",this.twin?"\u6309\u4E92\u52A8\u8BA9\u65E5\u6708\u91CD\u9022":"\u5148\u53BB\u5BF9\u5CB8\u5BFB\u627E\u65E5\u5149",this.flags.slice(0,4).every(Boolean)?"\u6309\u4E92\u52A8\u70B9\u4EAE\u706F\u5854":"\u6CBF\u7F57\u76D8\u627E\u56DE\u6C89\u7761\u7684\u5370\u8BB0"][this.i]:this.terrain?.kind==="bridge"?"\u62D6\u52A8\u753B\u9762\u8F6C\u5411\uFF0C\u6CBF\u98CE\u94C3\u6808\u9053\u524D\u884C":this.terrain?.kind==="ridge"?"\u91D1\u73AF\u53EF\u8361\u7EF3\u3000\xB7\u3000\u85E4\u68AF\u901A\u5411\u5C71\u4E0B":this.i===1&&!this.flags[1]?this.wind?"\u5F71\u5B50\u5DF2\u538B\u4F4F\u98CE\u9600\uFF0C\u53BB\u98CE\u8F66\u65C1\u4E92\u52A8":"\u7AD9\u5230\u84DD\u8272\u98CE\u9600\u4E0A\uFF0C\u6309\u7559\u5F71":this.i===2&&!this.flags[2]?"\u501F\u7EA2\u83C7\u5F39\u4E0A\u949F\u53F0\uFF0C\u8DF3\u8D77\u4E0B\u7838":this.i===3&&!this.flags[3]?this.twin?"\u5E26\u7740\u65E5\u5149\u8361\u5230\u6708\u5370\u65C1":"\u5230\u65AD\u5D16\u897F\u5CB8\u62FE\u53D6\u65E5\u5149":!this.flags[0]&&this.i===0&&this.u<1?"\u6CBF\u6728\u8DEF\u8D70\u5411\u62F1\u95E8\u3000\xB7\u3000\u5411\u5DE6\u8F6C\u53EF\u89C1\u85E4\u68AF":this.i===0&&this.flags[0]&&this.u<6?"\u5411\u524D\u6ED1\u8F68\u3000\xB7\u3000\u5411\u5DE6\u722C\u5C71\u3000\xB7\u3000\u6298\u53E0\u53BB\u98CE\u8F66\u539F":this.flags[4]?"\u987A\u7740\u98CE\u58F0\uFF0C\u5BFB\u627E\u85CF\u5728\u5C71\u95F4\u7684\u5149\u7075":"\u770B\u7F57\u76D8\u5BFB\u5370\u3000\xB7\u3000\u9760\u8FD1\u91D1\u73AF\u3001\u85E4\u68AF\u6216\u94DC\u8F68\u4E92\u52A8"}get wind(){return this.echo&&zr(this.echo.x-17,this.echo.z+28)<1.42}get objective(){let e=this.flags.findIndex(n=>!n);if(e<0){let n=Array.from({length:15},(a,o)=>o).find(a=>!this.collected.has(a));if(n===void 0)return null;e=Math.floor(n/3);let[i,s]=Zl[e][n%3];return{x:i+e*20,z:s+nn[e].z,name:"\u5149\u7075"}}let t=e===1&&!this.wind?-3:e===3&&!this.twin?-5:Yl[e][0];return{x:e*20+t,z:nn[e].z,name:_s[e]}}seal(){let e=this.i;return this.flags[e]||e===1&&!this.wind||e===3&&!this.twin||e===4&&!this.flags.slice(0,4).every(Boolean)?!1:(this.flags[e]=!0,this.impact=.4,this.emit(e===4?"final":"seal",e),!0)}press(e){if(this.turn)return!1;if(this.side)return e==="shift"&&tn(this.u)<=9.05&&!ii(this.i,this.u)&&!ql(this.i,this.u,0)?(this.turn={t:0},this.auto=0,this.emit("shift",!1),!0):!1;if(this.rail||this.swing||this.climbing)return e==="e"&&this.rail?(this.rail.d*=-1,!0):e==="dash"&&this.rail?(this.rail.boost=1.2,this.emit("boost"),!0):e!=="jump"?!1:(this.drift=this.climbing?0:this.rail?.5:.62,this.rail=this.climbing=this.swing=null,this.vy=8.25,this.air=1,this.emit("jump"),!0);if(e==="shift"&&this.canFold)return this.turn={t:0},this.emit("shift",!0),!0;if(e==="jump"&&(this.ground||this.air<2))return this.air=this.ground?1:this.air+1,this.ground=!1,this.slam=!1,this.vy=8.42,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="echo"&&this.ground)return this.echo={x:this.x,y:this.y,z:this.z},this.emit("tone",1),!0;if(e==="freeze"&&!this.freezeCD)return this.freeze=3.8,this.freezeCD=6,this.emit("tone",2),!0;if(e!=="e")return!1;let t=this.action;return t?t.kind==="sun"?(this.twin=!0,this.emit("sun"),!0):t.kind==="seal"?this.i!==2&&this.seal():(this.remember(),this.ground=!1,this.air=0,this.dash=this.vy=this.drift=0,t.kind==="climb"?(this.climbing={...t,t:t.top?1:0},this.dir=[0,-t.r.sign]):t.kind==="rope"?(this.swing={...t,t:0},this.dir=[t.end?-1:1,0]):this.rail={...t,t:t.end,d:t.end?-1:1,boost:0},this.emit(this.rail?"grind":this.swing?"swing":"clasp"),!0):!1}remember(){this.camp={x:this.x,y:this.y,z:this.z,i:this.i},this.emit("camp")}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}step(e,t,n){this.clock+=e;for(let m of["freeze","freezeCD","dash","cool","impact","hit"])this[m]=Math.max(0,this[m]-e);if(this.freeze||(this.env+=e),this.turn){let m=ft(this.turn.t+=e*1.42,0,1);this.fold=this.side?1-eu(m):eu(m),m===1&&(this.side=!this.side,this.turn=null,this.yaw=this.pitch=0,this.z=nn[this.i].z,this.emit("settled",this.side));return}if(this.side){let m=tn(t)>.08?t:-n,g=this.u+e*5.5*m;if(this.i===3&&tn(g)<2.54||this.i===2&&ql(2,g,0))return;if(tn(g)>10){let f=this.i+Math.sign(g);if(f<0||f>4||!this.flags[Math.min(this.i,f)])return;this.i=f,this.z=nn[f].z,this.auto=Math.sign(g),this.emit("arrive",f)}this.x+=e*5.5*m,this.speed=tn(m),this.dir=[Math.sign(m)||1,0],this.auto&&tn(this.u)<=8.97&&(this.remember(),this.press("shift"));return}if(this.climbing){let m=this.climbing,{r:g}=m,f=tn(n)>.1?-n:t;m.t=ft(m.t+f*e*3.9/g.y,0,1),f&&(this.stepTime-=e)<=0&&(this.emit("clasp"),this.stepTime=.32),this.x=g.x,this.y=m.t*g.y,this.z=-14+g.sign*(5.12-1.65*eu(ft((m.t-.84)/.16,0,1))),tu(this,-g.sign*vs/2,e),(f>0&&m.t===1||f<0&&m.t===0)&&(this.climbing=null,this.ground=!0,this.remember(),this.emit("land"));return}if(this.rail||this.swing){let m=!1;if(this.rail){let g=this.rail,[f,x]=g.line;(this.stepTime-=e)<=0&&(this.emit("grind"),this.stepTime=g.boost?.18:.31),g.boost=Math.max(0,g.boost-e),g.t=ft(g.t+g.d*e*(g.boost?18:10)/(x-f+tn(g.line[5])*.62),0,1);let v=jn(g.line,g.t,!0),_=jn(g.line,g.t+g.d*.001,!0);Object.assign(this,v);let S=Math.atan2(_.z-v.z,_.x-v.x);this.dir=[xs(S),Di(S)],tu(this,S,e),m=g.d>0?g.t===1:g.t===0}else{let g=this.swing,[f,x,v,_]=g.line;g.t=ft(g.t+e*(.53-.13*n+.07*tn(t)),0,1);let S=.87*xs(vs*g.t)*(g.end?1:-1),A=(x-f)/2/Di(.87);this.x=(f+x)/2+Di(S)*A,this.y=_+A*(xs(.87)-xs(S))+.79*Di(vs*g.t),this.z=v,tu(this,g.end?vs:0,e),m=g.t===1}m&&(this.rail=this.swing=null,this.ground=!0,this.y=this.terrain.h,this.i=this.terrain.i,this.remember(),this.emit("land"),this.emit("arrive",this.i));return}let i=Math.max(1,zr(t,n)),s=this.yaw,a=(-n*xs(s)-t*Di(s))/i,o=(t*xs(s)-n*Di(s))/i,l=zr(a,o);l>.025&&!this.dash&&!this.drift&&(this.dir=[a/l,o/l]);let c=5.6;(this.dash||this.drift)&&([a,o]=this.dir,c=this.dash?15:8.6,this.drift=Math.max(0,this.drift-e)),this.speed=l;let h=(m,g)=>{let f=Qh(m,g);if(!(f&&f.h>this.y+.36)){for(let[x,v,_]of o0)if(this.y<3&&zr(m-x,g-v)<_)return;this.x=m,this.z=g}};h(this.x+a*c*e,this.z),h(this.x,this.z+o*c*e);let u=this.terrain,d=this.y,p=this.ground;if(this.vy-=22*e,this.y+=this.vy*e,this.ground=!1,u&&this.vy<=0&&d>=u.h-.38&&(this.y<=u.h||p&&this.y<u.h+.38)&&(this.ground=!0,this.y=u.h,this.vy=0,this.air=0,this.drift=0,this.i!==u.i&&(this.i=u.i,this.emit("arrive",this.i)),p||(this.emit(this.slam?"crash":"land"),this.slam&&this.near(42.6,0,2.18,1.96)&&this.seal(),this.slam=!1),l&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.29),zr(this.x-38.85,this.z)<.72&&(this.vy=13,this.ground=!1,this.air=1,this.emit("boost")),this.ground&&u.kind!=="bridge"&&zr(this.camp.x-this.x,this.camp.z-this.z)>4.2&&this.remember()),this.y<-5||this.y<this.camp.y-6&&!u){this.reset(),this.hit=.42,this.emit("tip","\u98CE\u628A\u4F60\u9001\u56DE\u4E86\u843D\u811A\u5904");return}Zl.forEach((m,g)=>m.forEach(([f,x,v=0],_)=>{let S=g*3+_;!this.collected.has(S)&&this.near(f+g*20,x+nn[g].z,v,1.17)&&(this.collected.add(S),this.emit("light"))}))}},o0=[[1.64,4.29,1.43],[5.2,-4.15,1.32],[22.86,-32.05,1.25],[26,-23.83,1.2],[16.25,-32.36,1.25],[44.35,-4.32,1.33],[65.3,-32.23,1.25],[83,4.25,1.27],[85.8,-4.1,1.29]];var Ms=-28,En={x:-4,y:1,z:-4,name:"\u6C89\u8239\u5B9D\u7BB1"},or={x:-8,y:5,z:7,name:"\u85CF\u73CD\u8D1D"},Ro=[{x:1,y:2,z:-4,end:7,pole:0,name:"\u6D77\u5E8A\u706F"},{x:7,y:6,z:4,end:-2,pole:1,name:"\u6D6E\u51B0\u706F"}],Ni={x:9,y:8,z:0,name:"\u5347\u6D41\u4E95"};function ga(r){let e=r.base;return{x:r.x-e.x,y:r.y-e.y-Ms,z:r.z-e.z}}var ma=(r,e)=>Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z);function Jl(r){if(!r.found)return En;let e,t=1/0;for(let[n,i]of Ro.entries()){if(r.cells[n]===1)continue;let s={...i,x:i.x+(i.end-i.x)*r.cells[n],j:n},a=ma(s,ga(r));a<t&&(t=a,e=s)}return e||Ni}function Kl(r){let e=Jl(r),t=ga(r),n=e.y-t.y;if(ma(t,or)<2&&!r.pearl)return"\u9690\u85CF\u7684\u73CD\u73E0\u8D1D \xB7 \u4E92\u52A8\u53D6\u51FA\u591C\u660E\u73E0";if(ma(t,e)<(e.j==null?2.1:3.85)){if(e===En)return"\u4E92\u52A8\u6253\u5F00\u6C89\u8239\u5B9D\u7BB1";if(e===Ni)return"\u4E24\u76CF\u706F\u5DF2\u4EAE \xB7 \u4E92\u52A8\u4E58\u6C34\u6D41\u56DE\u5230\u4E1C\u5CB8";if(Math.abs(e.y-t.y)>1.6||Math.abs(t.z-e.z)>2)return"\u6E38\u5230\u78C1\u8F68\u65C1\uFF0C\u548C\u78C1\u82AF\u4FDD\u6301\u540C\u4E00\u9AD8\u5EA6";if(Math.abs(t.x-e.x)<.48)return"\u6CBF\u8F68\u9053\u6E38\u5230\u78C1\u82AF\u7684\u4E00\u4FA7";let i=(t.x-e.x)*(e.end-e.x)<0;return(e.pole?"\u7EA2":"\u84DD")+"\u82AF \xB7 "+(i?"\u540E\u65B9\u540C\u8272\u63A8":"\u524D\u65B9\u5F02\u8272\u62C9")+" \xB7 \u5207\u6781\u540E\u4E92\u52A8"}return(n>1.3?"\u4E0A\u6D6E":n<-1.3?"\u4E0B\u6F5C":"\u5E73\u6E38")+" \xB7 "+(e===En?"\u627E\u6C89\u8239\u7684\u91D1\u5149":e===Ni?"\u524D\u5F80\u4E0A\u5347\u6C34\u6D41":"\u9760\u8FD1"+(e.pole?"\u7EA2":"\u84DD")+"\u82AF\uFF0C\u5411\u706F\u5EA7\u63A8\u62C9")+" \xB7 "+Math.round(ma(t,e))+" \u7C73"}function nu(r){let e=r.base;Object.assign(r,{x:e.x-9,y:e.y+Ms+8,z:e.z,wet:!0,ground:!1,slam:!1,vy:0,dash:0,air:0,yaw:0,pitch:0,standing:null}),r.emit("tip","\u51B0\u4E0B\u85CF\u6E7E \xB7 \u4E0A\u6D6E\u548C\u4E0B\u6F5C\u53EF\u4EE5\u8FDE\u7EED\u70B9\u6309")}function sf(r,e){let t=Jl(r),n=ga(r);if(e==="jump"||e==="slam")return r.vy=e==="jump"?6:-6,!0;if(e==="shift")return r.pole=1-r.pole,r.emit("tip",r.pole?"\u7EA2\u6781 \xB7 \u7EA2\u63A8\u84DD\u62C9":"\u84DD\u6781 \xB7 \u84DD\u63A8\u7EA2\u62C9"),!0;if(e==="echo")return r.emit("tip","\u6C34\u4E0B\u5BFB\u5B9D \xB7 "+(r.pearl?"\u5DF2\u627E\u5230\u591C\u660E\u73E0":"\u53F3\u4FA7\u73CA\u745A\u7901\u91CC\u8FD8\u6709\u4E00\u9897\u591C\u660E\u73E0")),!0;if(e!=="e")return!1;if(ma(n,or)<2&&!r.pearl)return r.pearl=!0,r.emit("tone",2),r.emit("camp"),r.emit("tip","\u62FF\u5230\u4E86\u591C\u660E\u73E0 \xB7 \u63D0\u706F\u591A\u4E86\u4E00\u5708\u73E0\u5149"),!0;if(ma(n,t)>(t.j==null?2.1:3.85))return r.fail(Kl(r));if(t===En)return r.found=!0,r.emit("camp"),r.emit("tip","\u5F97\u5230\u6781\u6027\u7F57\u76D8 \xB7 \u540C\u8272\u6392\u65A5\uFF0C\u5F02\u8272\u5438\u5F15"),!0;if(t===Ni){let s=r.base;return r.wet=!1,r.parts[2]=3,r.flags[2]=!0,Object.assign(r,{x:s.x+5.9,y:s.y,z:s.z,vy:0,ground:!0,yaw:0,pitch:0,dash:0}),r.emit("seal",2),!0}if(Math.abs(n.y-t.y)>1.6||Math.abs(n.z-t.z)>2)return r.fail(Kl(r));if(Math.abs(n.x-t.x)<.48)return r.fail("\u6CBF\u7740\u8F68\u9053\u6E38\u5230\u78C1\u82AF\u524D\u65B9\u6216\u540E\u65B9");let i=Math.sign((n.x-t.x)*(t.end-t.x))*(t.pole===r.pole?-1:1);return r.cells[t.j]=ft(r.cells[t.j]+i*.5,0,1),r.pulse=.5,r.pull=t.j,r.emit("tone",t.j),r.emit("camp"),r.emit("tip",r.cells[t.j]===1?t.name+"\u5DF2\u901A\u7535":i>0?"\u8DDF\u4E0A\u78C1\u82AF\uFF0C\u518D\u9001\u4E00\u6BB5":"\u78C1\u82AF\u53CD\u5411\u4E86 \xB7 \u5207\u6362\u78C1\u6781\u6216\u6362\u4E00\u8FB9"),!0}function af(r,e,t,n){let i=ga(r),s=Math.max(1,Math.hypot(t,n)),a=r.yaw,o=(-n*Math.cos(a)-t*Math.sin(a))/s,l=(t*Math.cos(a)-n*Math.sin(a))/s;r.speed=Math.hypot(o,l),r.speed>.02&&(r.dir=[o/r.speed,l/r.speed]),r.dash&&([o,l]=r.dir);let c=!r.freeze&&Math.abs(i.z)<1.6&&i.y<5?2.6:0,h=r.dash?12:4.8,u=r.base;r.x=u.x+ft(i.x+(h*o+c)*e,-11,11),r.z=u.z+ft(i.z+h*l*e,-9,9),r.y=u.y+Ms+ft(i.y+r.vy*e,.6,9.2),r.vy*=Math.exp(-e*2.45)}var Ts=["\u98CE\u8C37\u7FA4\u5C9B","\u5723\u8BDE\u96EA\u9547","\u6708\u6D77\u661F\u5BAB"],Io=[null,["\u96EA\u677E\u90AE\u5C40","\u53CC\u94C3\u949F\u697C","\u51B0\u4E0B\u85CF\u6E7E","\u6781\u5149\u60AC\u94FE\u7AD9","\u5E73\u5B89\u591C\u4E4B\u6811"],["\u6708\u76F8\u82B1\u56ED","\u6D41\u661F\u56DE\u5ECA","\u53CC\u751F\u955C\u6E56","\u9006\u8F6C\u661F\u76D8","\u9CB8\u6B4C\u795E\u6BBF"]],{sin:Kt,cos:kr,PI:bs,hypot:$l,abs:lr}=Math,An=(r,e)=>({x:e*34,y:(r===1?[0,-4,-7,-5,-9]:[0,4,7,11,16])[e],z:[0,-8,5,-6,0][e]});function pn(r,e,t){let n=An(r,e),i=An(r,e+1),s=Kt(t*bs);return{x:n.x+6.5+21*t,z:n.z+(i.z-n.z)*t+(e%2?-1:1)*(si(r,e)?1:4)*s,y:n.y+(i.y-n.y)*t+s*(r===1?2.3+1.8*Kt(2*t*bs):si(r,e)?2.5:5)}}var si=(r,e)=>r===2&&(e===1||e===3),xa=r=>[.2,.4,.6,.8].map((e,t)=>({...pn(2,r,e),phase:(r===1?[0,1,0,1]:[1,0,0,1])[t]})),hr=(r,e)=>r===1&&e===3,iu=(r,e)=>hr(r,e)?[{t:.32,type:"chain",side:1},{t:.68,type:"chain",side:0}]:r===1?[{t:.28,type:"lane",side:e%2?1:-1},{t:.56,type:"jump"},{t:.84,type:"lane",side:e%2?-1:1}]:[{t:.33,type:"phase",side:e?1:0},{t:.76,type:"phase",side:e?0:1}],l0=(r,e,t)=>9.65+1.16*Kt(3*t+e*2+r)+.54*Kt(7*t+e)+.34*kr(11*t+r),Po=(r,e)=>r===1?e===1?1.35:e===2?4.5:0:e===2?1.75:e===4?3.35:0,Do=(r,e,t)=>l0(r,e,t)*(r===1&&e===2?1.08:1);function yi(r,e,t,n){let i=$l(t,n);return i>Do(r,e,Math.atan2(n,t))||lr(t)<Po(r,e)?null:.17*Kt(t*.68+e)*Kt(n*.72)+.47*ft((lr(n)-4.7)*.62,0,1)+.12*kr(t*1.13-n)*ft(i-6,0,1)}var c0=[[[3.4,-3,1.25,"e","\u91D1\u5305\u88F9"],[-3.6,-4.4,.74,"e","\u7EA2\u5305\u88F9"],[.3,4.6,1.68,"e","\u7EFF\u5305\u88F9"]],[[-3.15,-3.85,1.38,"echo","\u897F\u949F"],[3.3,3.75,2.15,"e","\u4E1C\u949F"]],[[-3.15,2,.38,"slam","\u51B0\u95F8"],[-.1,-2.25,.62,"slam","\u51B0\u95F8"],[3.25,1.6,.28,"slam","\u51B0\u95F8"]],[[-3,-3.55,1.18,"e","\u7F06\u8F66\u95F8"],[2.8,1.35,4.25,"freeze","\u6781\u5149\u661F"]],[[-3.2,3.2,1.25,"echo","\u96EA\u4EBA\u57FA\u5EA7"],[2.9,-2.35,3.72,"e","\u6811\u706F"],[-.9,-3.5,6.12,"e","\u6811\u9876\u661F"]]],h0=[[[-3.3,-3.45,1.9,"e","\u65B0\u6708",0],[.4,2.6,3.52,"e","\u6EE1\u6708",1],[4.3,-1.8,5.3,"e","\u6B8B\u6708",0]],[[0,0,1.2,"freeze","\u84DD\u5F57\u661F",0],[0,0,1.2,"freeze","\u91D1\u5F57\u661F",1]],[[-3.85,0,.45,"echo","\u955C\u5FC3"],[-3.52,-4,1.75,"e","\u53CC\u751F\u5317\u955C",1],[-3.52,4,2.96,"e","\u53CC\u751F\u5357\u955C",0]],[[-3.85,-2.45,1.08,"slam","\u897F\u73AF"],[.1,3.55,1.08,"slam","\u5357\u73AF"],[3.85,-2.45,1.08,"slam","\u4E1C\u73AF"]],[[-4.8,-3.1,2,"echo","\u6F6E\u6C50\u4E4B\u773C",1],[.35,2.2,5.5,"e","\u9CB8\u80CC",0],[4.9,-1.5,8.6,"e","\u9CB8\u6B4C\u4E4B\u95E8",1]]],Co=(r,e)=>$l(r.x-e.x,r.z-e.z);function Ss(r,e,t=0){let n=An(r,e);return(r===1?c0:h0)[e].map(([i,s,a,o,l,c],h)=>{if(r===2&&e===1){let u=t*.82+h*bs;i=4.28*kr(u),s=4.28*Kt(u)}return r===1&&e===3&&h===1&&(i=2.8+1.96*kr(t*1.17),s=1.35+1.96*Kt(t*1.17)),r===2&&e===4&&h===1&&(i+=1.15*Kt(.7*t)),{x:i+n.x,y:a+n.y,z:s+n.z,act:o,name:l,phase:c,j:h,r:r===1&&e===2?1.75:r===2&&e===4?1.88:1.6}})}function cr(r,e,t=0){let n=An(r,e);return(r===1?[[[-1,3,.8,1.1],[3,4,1.2,1.1],[-.4,-5.65,1,1.3]],[[-1.65,-2.12,1.48,1.15],[0,0,1.65,1.55],[1.7,2,1.86,1.36]],[[-5.22,-2,.12,1.15],[5.18,-1,.23,1.26]],[[-.65,-2.6,2.32+1.48*Kt(t*1.03),1.52],[2.8,1.35,4.25,2.76]],[[-.75,4.17,2.35,1.33],[2.55,3.4,3.07,1.42],[4.15,.72,3.42,1.37],[1.85,-4.67,4.93,1.38]]]:[[[-.82,-.6,2.69,1.45,1],[3,1.8,4.22,1.22,0]],[[-4.28,0,1.16,1.98],[4.28,0,1.16,1.98]],[[3.52,4,1.75,1.6],[3.52,-4,2.96,1.6],[0,0,.5,2.08]],[[0,-.36,.23,1.62]],[[-2.45,.08,3.56,1.34,0],[2.64,-.36,6.84,1.28,1]]])[e].map(([s,a,o,l,c],h)=>({x:s+n.x,y:o+n.y,z:a+n.z,r:l,j:h,phase:c}))}var ru=(r,e,t,n)=>n[e]||t[e]>0,su=r=>Math.sin(r*2.12);function va(r,e){let t=An(r,e);return[[-5.2,4.3],[5.3,-3.85],[-5.1,-4.18]].map(([n,i],s)=>{if(s===2&&e<4){let a=pn(r,e,si(r,e)?.6:.55);return si(r,e)||(a.z+=hr(r,e)?1.35:r===1?e%2?-1.6:1.6:0),a}return{x:t.x+n,z:t.z+i,y:t.y+(yi(r,e,n,i)||0)}})}var Lo=class{constructor(e,t={},n=()=>{}){this.level=e,this.emit=n,this.flags=Io[e].map((i,s)=>!!t.flags?.[s]),this.collected=new Set(t.collected||[]),this.i=ft(t.i|0,0,4),this.phase=t.phase===1?1:0,this.parts=Io[e].map((i,s)=>this.flags[s]?Ss(e,s).length:ft(t.parts?.[s]|0,0,Ss(e,s).length-1)),this.found=!!t.found,this.pearl=!!t.pearl,this.pole=0,this.cells=[0,1].map(i=>ft(+t.cells?.[i]||0,0,1)),e===1&&!this.flags[2]&&(this.parts[2]=0),this.dials=t.dials==null?2:t.dials&7,this.clock=this.env=this.stepTime=this.fold=0,this.side=!1,this.reset()}save(){return{cells:this.cells,found:this.found,pearl:this.pearl,flags:this.flags,parts:this.parts,collected:[...this.collected],i:this.i,phase:this.phase,dials:this.dials}}reset(){let e=this.base;Object.assign(this,{...e,x:e.x-6.1,speed:0,vy:0,air:0,dir:[1,0],ground:!0,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,magnet:0,wet:!1,locked:null,pulse:0,grace:.12,standing:null}),this.y=e.y+yi(this.level,this.i,-6.1,0),this.resume()}resume(){this.echo=null,this.parts[this.i]&&!this.flags[this.i]&&this.items[0].act==="echo"&&(this.echo=this.items[0])}get base(){return An(this.level,this.i)}get items(){return Ss(this.level,this.i,this.env)}get hanging(){return this.rail&&hr(this.level,this.rail.i)}get task(){return this.flags[this.i]?null:this.items[this.parts[this.i]]}get location(){return Io[this.level][this.i]}get canFold(){return this.wet||this.hanging||!this.magnet}get lens(){return this.level===2&&this.i===2&&!!this.echo}get reflected(){if(this.locked&&this.freeze)return this.locked;let e=this.base;return{x:2*e.x-this.x,y:this.y,z:2*e.z-this.z}}get puzzle(){return this.level===2&&this.i===3&&!this.flags[3]}get sync(){return lr(su(this.env))<.36}get nearby(){return this.items.find(e=>this.near(e,e.act==="freeze"?1.39:1.66))}get terrain(){if(this.wet)return null;if(this.rail)return{h:this.y};let e=null,t=this.level,n=(i,s,a,o)=>{Co(this,i)<=s&&this.y>=i.y-.23&&(!e||i.y>e.h)&&(e={h:i.y,i:a,key:o})};for(let i=Math.max(0,this.i-1);i<=Math.min(4,this.i+1);i++){if(i>this.i&&!this.flags[this.i])continue;let s=An(t,i),a=this.x-s.x,o=this.z-s.z;if(lr(a)<12){let l=yi(t,i,a,o);if(l!=null&&this.y>=s.y+l-.23&&(!e||s.y+l>e.h)&&(e={h:s.y+l,i}),ru(t,i,this.parts,this.flags)||!(t===1&&(i===1||i===3||i===4)||t===2&&(i===2||i===4)))for(let h of cr(t,i,this.env))(h.phase==null||h.phase===this.phase||this.flags[i])&&n(h,h.r,i,"s"+h.j);for(let h of Ss(t,i,this.env))h.act==="freeze"||t===1&&i===2&&h.j!==0&&!this.flags[i]||t===2&&(i===0||i===4)&&h.phase!==this.phase&&!this.flags[i]||n(h,h.r,i,"p"+h.j)}if(si(t,i)&&this.flags[i])for(let l of xa(i))this.phase===l.phase&&this.y>=l.y-.23&&n(l,1.94,this.i)}return e}near(e,t=1.61){return!!e&&Co(this,e)<t&&lr(this.y-e.y)<.85}get action(){if(!this.ground||this.rail)return null;if(this.task&&(this.near(this.task)||this.nearby))return{kind:"task"};for(let e of[1,-1]){let t=this.i-(e<0?1:0);if(!(t<0||t>3||!this.flags[t]||si(this.level,t))&&this.near(pn(this.level,t,e>0?0:1),1.78))return{kind:"ride",d:e,i:t}}return null}get objective(){if(this.wet){let n=Jl(this),i=this.base;return{...n,x:n.x+i.x,y:n.y+i.y+Ms,z:n.z+i.z}}if(this.rail)return null;let e=this.i;if(this.puzzle)return{...this.base,name:"\u4E09\u73AF\u540C\u4EAE"};if(this.lens&&this.parts[2]===2&&!(this.locked&&this.freeze))return this.items[1];if(this.task)return!this.i&&this.level===1?{...this.base,name:"\u6295\u9012\u5BC6\u7801"}:this.i===1&&this.level===2?{...cr(2,1)[this.parts[1]],name:this.task.name}:this.task;if(si(this.level,e)){let n=xa(e).find(i=>i.x>this.x+1.4);return n?{...n,name:n.phase?"\u91D1\u8272\u661F\u9636":"\u84DD\u8272\u661F\u9636"}:{...pn(this.level,e,1),name:"\u5BF9\u5CB8"}}if(e<4)return{...pn(this.level,e,0),name:hr(this.level,e)?"\u60AC\u94FE":this.level===1?"\u96EA\u6A47":"\u661F\u8F68"};let t=va(this.level,e).find((n,i)=>!this.collected.has(e*3+i));return t?{...t,name:"\u5149\u7075"}:null}get hint(){if(this.wet)return Kl(this);let e=this.task,t=this.action,n=this.parts[this.i];if(this.rail){let i=this.rail,s=i.checks[i.next];return this.hanging&&s?"\u6362\u5230"+(s.side?"\u7EA2":"\u84DD")+"\u94FE \xB7 \u5207\u6210\u5F02\u8272\u6781 \xB7 "+(lr(s.t-i.t)<.135?"\u73B0\u5728\u8DF3\u8DC3\uFF01":"\u63A5\u8FD1\u65F6\u8DF3\u8DC3"):this.hanging?"\u60AC\u94FE\u5DF2\u63A5\u901A \xB7 \u51C6\u5907\u9760\u5CB8":s?s.type==="lane"?"\u524D\u65B9\u6728\u6805 \xB7 \u9760"+(s.side*i.d>0?"\u53F3":"\u5DE6")+"\u8D70":s.type==="jump"?"\u6A2A\u6746 \xB7 \u9760\u8FD1\u65F6\u8DF3\u8DC3":"\u7A7F\u8FC7\u661F\u95E8\u524D\u5207\u6210"+(s.side?"\u91D1\u6708":"\u84DD\u6708"):"\u524D\u65B9\u9760\u5CB8 \xB7 \u51B2\u523A\u52A0\u901F"}return t?.kind==="ride"&&(!e||t.d>0)?"\u6309\u4E92\u52A8"+(hr(this.level,t.i)?"\u6302\u4E0A\u60AC\u94FE":this.level===1?"\u4E58\u96EA\u6A47":"\u4E58\u661F\u8F68")+(t.d>0?"\u51FA\u53D1":"\u8FD4\u56DE"):this.level===1&&this.i===2&&this.flags[2]&&this.near(this.items[0])?"\u4ECE\u8FD9\u91CC\u518D\u6B21\u4E0B\u7838\uFF0C\u53EF\u4EE5\u8FD4\u56DE\u51B0\u4E0B\u5BFB\u5B9D":e?this.level===1?["\u90AE\u6233\u987A\u5E8F\uFF1A\u65E5\u5149\u3001\u7089\u706B\u3001\u677E\u9488 \xB7 "+n+"/3",n?this.near(e)?this.sync?"\u949F\u9524\u5C45\u4E2D\uFF01\u73B0\u5728\u6309\u4E92\u52A8":"\u7B49\u6446\u9524\u5212\u8FC7\u4E2D\u5FC3 \xB7 \u53EF\u7528\u5B9A\u65F6":"\u8E0F\u4E0A\u4EAE\u8D77\u7684\u6728\u6865\uFF0C\u53BB\u4E1C\u949F\u53F0":"\u8DF3\u4E0A\u897F\u949F\u53F0\uFF0C\u7559\u4E2A\u96EA\u4EBA\u538B\u4F4F\u7EF3\u7D22","\u8DF3\u5230\u84DD\u51B0\u4E0A\u65B9\uFF0C\u7A7A\u4E2D\u4E0B\u7838\u6F5C\u5165\u6C34\u5E95",n?this.freeze?"\u8DF3\u4E0A\u9AD8\u53F0\uFF0C\u9760\u8FD1\u98DE\u661F\u4E92\u52A8":"\u4E58\u5347\u964D\u53F0\u4E0A\u5C71\uFF0C\u5B9A\u4F4F\u98DE\u661F\u518D\u4E92\u52A8":"\u767B\u4E0A\u5DE6\u4FA7\u7EDE\u76D8\uFF0C\u4E92\u52A8\u542F\u52A8\u5347\u964D\u53F0",n?n===1?"\u6CBF\u6811\u65C1\u4EAE\u8D77\u7684\u6728\u53F0\u5411\u4E0A\uFF0C\u70B9\u4EAE\u6811\u706F":"\u4ECE\u6811\u706F\u540E\u65B9\u7ED5\u5230\u9876\u5C42\uFF0C\u6302\u4E0A\u661F\u661F":"\u7559\u5F71\u538B\u4F4F\u6811\u6839\u7684\u96EA\u82B1\u7EB9\u7AE0"][this.i]:["\u540C\u8272\u5E73\u53F0\u624D\u80FD\u843D\u811A \xB7 "+e.name+" \xB7 "+(e.phase?"\u91D1\u6708":"\u84DD\u6708"),(n?"\u91D1\u661F\u5165\u4E1C\u73AF":"\u84DD\u661F\u5165\u897F\u73AF")+"\u65F6\u5B9A\u4F4F\uFF0C\u518D\u540C\u8272\u4E92\u52A8",n?n===1?"\u767B\u5317\u955C\uFF0C\u5207\u91D1\u6708\u4E0E\u5BF9\u5CB8\u955C\u50CF\u5171\u9E23":this.locked&&this.freeze?"\u8D76\u5230\u5357\u955C\uFF0C\u5207\u84DD\u6708\u4E92\u52A8 \xB7 "+this.freeze.toFixed(1)+" \u79D2":this.freezeCD?"\u56DE\u5317\u955C\uFF0C\u7B49\u5B9A\u65F6\u6062\u590D":"\u7AD9\u56DE\u5317\u955C\uFF0C\u6309\u5B9A\u65F6\u9501\u4F4F\u5BF9\u5CB8\u7684\u5F71\u5B50":"\u5728\u897F\u5CB8\u955C\u5FC3\u7559\u5F71\uFF0C\u5524\u9192\u955C\u50CF","\u4E0B\u7838\u4F1A\u7FFB\u8F6C\u76F8\u90BB\u73AF \xB7 "+[1,2,4].map(i=>this.dials&i?"\u25C6":"\u25C7").join("  ")+" \xB7 \u5168\u4EAE\u89E3\u9501",n?n===1?"\u5207\u84DD\u6708\uFF0C\u501F\u4E0A\u5347\u6C14\u6D41\u8DF3\u4E0A\u9CB8\u80CC\u4E92\u52A8":"\u5411\u661F\u95E8\u8DF3\uFF0C\u843D\u5730\u524D\u5207\u91D1\u6708\u5E76\u4E92\u52A8":"\u5207\u91D1\u6708\uFF0C\u8DF3\u4E0A\u6F6E\u6C50\u4E4B\u773C\u7559\u5F71"][this.i]:this.i===4?"\u70B9\u5730\u540D\u67E5\u770B\u8DEF\u7EBF\uFF0C\u6216\u5BFB\u627E\u5149\u7075":si(this.level,this.i)?"\u770B\u661F\u9636\u7684\u989C\u8272\uFF0C\u843D\u5730\u524D\u5207\u6362\u6708\u76F8":"\u53BB\u524D\u65B9\u91D1\u73AF\uFF0C\u6309\u4E92\u52A8\u51FA\u53D1"}fail(e){return this.emit("tip",e),!1}solve(e){let t=this.i,n=this.level,i=this.parts[t],s=this.task,a=this.nearby;if(!s&&this.ground&&n===1&&t===2&&e==="slam"&&this.near(this.items[0]))return nu(this),!0;if(!s||!this.ground)return!1;if(this.puzzle&&a&&e==="slam"){if(this.dials^=[3,7,6][a.j],this.impact=.38,this.emit("tone",a.j),this.dials!==7)return this.emit("camp"),this.emit("tip","\u76F8\u90BB\u7684\u661F\u73AF\u4E5F\u53CD\u8F6C\u4E86"),!0}else{if(!this.near(s))return n===1&&t===0&&a&&e==="e"?this.fail("\u90AE\u6233\u4E0D\u7B26 \xB7 \u65E5\u5149\u3001\u7089\u706B\u3001\u677E\u9488\u5206\u522B\u5BF9\u5E94\u54EA\u79CD\u989C\u8272\uFF1F"):!1;if(s.phase!==void 0&&this.phase!==s.phase)return this.fail("\u5207\u6362\u5230"+(s.phase?"\u91D1\u6708":"\u84DD\u6708"));if(s.act==="freeze"){if(!this.freeze)return this.fail("\u5148\u6309\u5B9A\u65F6");if(n===2&&Co(s,cr(n,t)[i])>1.66)return this.fail("\u5F57\u661F\u6CA1\u6709\u5BF9\u51C6\u661F\u73AF\uFF0C\u518D\u8BD5\u4E00\u6B21")}if(e!==(s.act==="freeze"?"e":s.act))return this.fail(this.hint);if(n===1&&t===1&&i&&!this.sync)return this.fail("\u6CA1\u5BF9\u4E0A\u949F\u6446\uFF0C\u7B49\u5B83\u56DE\u5230\u4E2D\u95F4");if(n===2&&t===2&&i&&(!this.lens||!this.near(s,1.32)||Co(this.reflected,cr(n,t)[0])>1.32||i===2&&!(this.locked&&this.freeze)))return this.fail("\u79FB\u52A8\u5230\u955C\u53F0\u4E2D\u592E\uFF0C\u8BA9\u5BF9\u5CB8\u7684\u5F71\u5B50\u4E5F\u7AD9\u7A33");if(n===1&&t===2)return nu(this),!0;s.act==="echo"&&(this.echo={...s})}return this.parts[t]=this.puzzle?3:i+1,this.impact=.34,this.parts[t]===this.items.length?(this.flags[t]=!0,this.echo=null,this.emit(t===4?"final":"seal",t)):(this.emit("tone",s.j),this.emit("tip",s.act==="echo"?"\u7559\u5F71\u5DF2\u5C31\u4F4D":s.name+"\u5DF2\u542F\u52A8"),this.emit("camp")),!0}press(e){if(this.wet&&e!=="dash"&&e!=="freeze")return sf(this,e);if(this.hanging){let t=this.rail,n=t.checks[t.next];return e==="shift"?(this.pole=1-this.pole,!0):e==="jump"&&n?lr(n.t-t.t)>.135?this.fail("\u7B49\u4E24\u6761\u94FE\u9760\u8FD1\uFF0C\u518D\u8DF3\u8DC3"):this.pole===n.side?this.fail("\u540C\u8272\u4F1A\u5F39\u5F00\uFF0C\u5148\u5207\u6362\u5230\u5F02\u8272\u78C1\u6781"):(t.jump=1,t.next++,this.emit("jump"),!0):!1}if(this.rail){if(e==="dash")return this.rail.boost=.6,this.emit("boost"),!0;if(e==="jump"&&!this.rail.jump)return this.rail.jump=1,this.emit("jump"),!0;if(e!=="shift"||this.level!==2)return!1}if(e==="shift"){if(this.level===2)this.phase=1-this.phase,this.emit("tip",this.phase?"\u91D1\u6708":"\u84DD\u6708");else if(!this.magnet)this.magnet=3,this.emit("tip","\u94C3\u58F0\u5438\u5F15\u9644\u8FD1\u7684\u5149\u7075");else return!1;return this.emit("shift",!1),!0}if(e==="jump"&&(this.ground||this.grace>0||this.air<2))return this.air=this.ground||this.grace>0?1:this.air+1,this.grace=0,this.ground=!1,this.slam=!1,this.standing=null,this.vy=this.level===2&&this.i===4&&this.echo&&lr(this.x-this.base.x+2.45)<1.5?11.4:8.4,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="freeze"&&!this.freezeCD){if(this.locked=null,this.lens&&this.parts[2]===2){if(!this.near(this.items[1],1.32))return this.fail("\u5148\u7AD9\u5230\u5317\u955C\u4E2D\u5FC3\uFF0C\u518D\u5B9A\u4F4F\u5F71\u5B50");this.locked=this.reflected}return this.freeze=this.locked?6:4,this.freezeCD=this.freeze+1.5,this.emit("tone",2),!0}if(e==="echo"||e==="e"){let t=this.action;if(e==="e"&&t?.kind==="ride"){let n=iu(this.level,t.i);return t.d<0&&n.reverse(),this.rail={...t,t:t.d>0?0:1,lane:0,jump:0,boost:0,next:0,checks:n},this.hanging&&(this.pole=1,n[0].side=1,n[1].side=0),this.ground=!1,this.dash=0,this.emit("grind"),!0}return t?.kind==="task"?this.solve(e):this.fail(this.hint)}return!1}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}ride(e,t){let n=this.rail;n.t=ft(n.t+e*n.d*(n.boost?.29:.163),0,1),n.boost=Math.max(0,n.boost-e),this.hanging||(n.lane=ft(n.lane+t*e*n.d*4.6,-2,2)),n.jump=Math.max(0,n.jump-e*1.08);let i=n.checks[n.next];i&&(n.t-i.t)*n.d>=0&&(this.hanging?n.t=i.t-n.d*.015:(i.type==="jump"?Kt(bs*n.jump)<.38:i.type==="phase"?i.side!==this.phase:n.lane*i.side<.48)?(n.t=ft(i.t-n.d*.235,.02,.98),n.boost=0,n.jump=0,this.hit=.45,this.emit("tip",i.type==="lane"?"\u79FB\u5230\u706F\u7B3C\u4E00\u4FA7\u518D\u8FC7\u6805\u680F":i.type==="jump"?"\u79BB\u6A2A\u6746\u4E00\u8F86\u96EA\u6A47\u65F6\u8D77\u8DF3":"\u7A7F\u95E8\u524D\u5207\u6362\u6708\u76F8")):(n.next++,this.emit("tone",n.next)));let s=pn(this.level,n.i,n.t),a=pn(this.level,n.i,n.t+.005*n.d);if(this.hanging){let l=n.next===1?1:-1;n.lane+=(l*1.35-n.lane)*(1-Math.exp(-e*7))}Object.assign(this,s),this.z+=n.lane*Kt(bs*n.t),this.y+=1.95*Kt(bs*n.jump);let o=Math.atan2(a.z-s.z,a.x-s.x);this.dir=[kr(o),Kt(o)],this.yaw+=Math.atan2(Kt(o-this.yaw),kr(o-this.yaw))*(1-Math.exp(-e*6)),(n.t===0||n.t===1)&&(this.i=n.i+n.t,this.rail=null,this.ground=!0,this.yaw=n.d===1?0:bs,this.vy=0,this.speed=0,this.y=this.base.y+yi(this.level,this.i,this.x-this.base.x,0),this.resume(),this.emit("land"),this.emit("arrive",this.i))}step(e,t,n){this.clock+=e;for(let s of["freeze","freezeCD","dash","cool","impact","pulse","hit","magnet","grace"])this[s]=Math.max(0,this[s]-e);let i=this.env;if(this.freeze||(this.env+=e),this.wet)return af(this,e,t,n);if(this.rail)this.ride(e,t);else{this.ground&&this.standing==="s0"&&this.level===1&&this.i===3&&(this.y+=1.48*(Kt(this.env*1.03)-Kt(i*1.03))),this.ground&&this.standing==="p1"&&this.level===2&&this.i===4&&(this.x+=1.15*(Kt(this.env*.7)-Kt(i*.7)));let s=Math.max(1,$l(t,n)),a=this.yaw,o=(-n*kr(a)-t*Kt(a))/s,l=(t*kr(a)-n*Kt(a))/s;this.speed=$l(o,l),this.speed>.025&&!this.dash&&(this.dir=[o/this.speed,l/this.speed]),this.dash&&([o,l]=this.dir),this.x+=o*e*(this.dash?15:5.6),this.z+=l*e*(this.dash?15:5.6);let c=this.terrain,h=this.ground;if(this.vy-=e*(this.level===2?10:22),this.y+=this.vy*e,this.ground=!1,c&&this.vy<=0&&this.y<=c.h+(h?.14:0)&&this.y>c.h-.48&&(this.ground=!0,this.air=0,this.y=c.h,this.vy=0,this.grace=.11,this.standing=c.key,c.i!==this.i&&(this.i=c.i,this.resume(),this.emit("arrive",c.i)),h||(this.emit(this.slam?"crash":"land"),this.slam&&this.solve("slam"),this.slam=!1),this.speed&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.3)),this.wet)return;if(this.y<this.base.y-5){this.reset(),this.hit=.36,this.emit("tip","\u56DE\u5230\u4E86"+this.location);return}}for(let s of[this.i,this.i-1])s>=0&&va(this.level,s).forEach((a,o)=>{let l=s*3+o;!this.collected.has(l)&&Co(this,a)<(this.magnet?4.5:1.25)&&lr(a.y-this.y)<2.25&&(this.collected.add(l),this.emit("light"))})}};function of(r,e,t){return r.wet||r.hanging?e==="shift"?r.pole?"\u7EA2\u6781":"\u84DD\u6781":r.hanging?e==="jump"?"\u6362\u94FE":t:{jump:"\u4E0A\u6D6E",slam:"\u4E0B\u6F5C",echo:"\u5BFB\u5B9D",e:r.cells.every(n=>n===1)?"\u4E92\u52A8":r.found?"\u78C1\u529B":"\u5F00\u7BB1"}[e]||t:e==="e"&&r.action?.kind==="ride"&&hr(r.level,r.action.i)?"\u60AC\u94FE":t}function lf(r){let e=r.level,t=r.i,n=r.base,i="#00bdda",s="#ffae38",a="#fff3cc",o="#112c43",l="#20465b",c='<svg style="font-size:1.18px;height:min(37vh,245px)" class="chart" viewBox="-19 -12.5 38 25">';function h(g,f,x,v,_=a){c+='<circle cx="'+g+'" cy="'+f+'" r="'+x+'" fill="'+v+'" stroke="'+_+'" stroke-width=".116"/>'}function u(g,f,x,v=a){c+='<text y="'+f+'" x="'+g+'" fill="'+v+'">'+x+"</text>"}function d(g,f,x,v,_){c+='<path d="M'+g+" "+f+" L"+x+" "+v+'" stroke="'+_+'" fill="none" stroke-width=".3"/>'}let p=r.wet,m=p?ga(r):{x:r.x-n.x,z:r.z-n.z};if(p){c+='<rect x="-12" y="-10" width="24" height="20" rx="4" fill="'+l+'"/>';for(let[g,f]of Ro.entries())d(f.x,f.z,f.end,f.z,a),h(f.end,f.z,.93,r.cells[g]===1?s:o),h(f.x+(f.end-f.x)*r.cells[g],f.z,.54,g?"#ff5265":i),u((f.x+f.end)/2,f.z-1.56,f.name+" \xB7 \u9AD8 "+f.y);for(let g of[En,Ni])h(g.x,g.z,.63,s),u(g.x,g.z+1.96,g.name);u(-6,8,"\u73CA\u745A\u7901"),u(0,11.6,"\u5F53\u524D\u9AD8\u5EA6 "+m.y.toFixed(1)+"\u3000\xB7\u3000\u540C\u8272\u63A8\uFF0C\u5F02\u8272\u62C9",o)}else if(r.rail||Math.abs(m.x)>10){let g=r.rail?.i??(r.x<n.x?t-1:t);g=Math.max(0,Math.min(3,g));let f=pn(e,g,0),x;for(let _=0;_<=50;_++){let S=pn(e,g,_/50),A=[(S.x-f.x)*1.26-13.2,(S.z-f.z)*.86+(g%2?-4:4)];x&&d(...x,...A,l),x=A}let v=si(e,g)?xa(g):r.rail?.checks?.map(_=>({...pn(e,g,_.t),phase:_.side,name:{lane:_.side*r.rail.d>0?"\u53F3":"\u5DE6",jump:"\u8DF3",phase:_.side?"\u91D1":"\u84DD",chain:_.side?"\u7EA2\u94FE":"\u84DD\u94FE"}[_.type]}))||[];for(let _ of v){let S=(_.x-f.x)*1.26-13.2,A=(_.z-f.z)*.86+(g%2?-4:4);h(S,A,1.27,_.phase?s:i),u(S,A+.4,_.name||(_.phase?"\u91D1":"\u84DD"),l)}m.x=(r.x-f.x)*1.26-13.2,m.z=(r.z-f.z)*.86+(g%2?-4:4)}else{let g=Array.from({length:96},(x,v)=>{let _=v*Math.PI/48,S=Do(e,t,_);return S*Math.cos(_)+","+S*Math.sin(_)});c+='<polygon points="'+g.join(" ")+'" fill="'+l+'"/>';let f=Po(e,t);f&&(c+='<rect x="'+-f+'" y="-10" width="'+f*2+'" height="20" rx="1" fill="#71b9bc" opacity=".65"/>');for(let x of cr(e,t,r.env))h(x.x-n.x,x.z-n.z,x.r*.82,o,x.phase==null?a:x.phase?s:i);for(let x of r.items){if(e===1&&t===2&&x.j&&!r.flags[t])continue;let v=x.x-n.x,_=x.z-n.z;h(v,_,1.18,x.phase==null?o:x.phase?s:i),u(v,_+.38,x.name.replace("\u5305\u88F9","").replace("\u53CC\u751F",""),x.phase==null?a:o)}for(let[x,v]of va(e,t).entries())!r.collected.has(t*3+x)&&Math.abs(v.x-n.x)<11&&h(v.x-n.x,v.z-n.z,.25,s);t<4&&u(13,0,"\u5F80\u4E0B\u4E00\u7AD9 \u2192",o)}return h(m.x,m.z,.52,"#ea483d"),d(m.x,m.z,m.x+1.33*Math.cos(r.yaw),m.z+1.33*Math.sin(r.yaw),"#ea483d"),c+'</svg><div class="legend">\u7EA2\u70B9\u662F\u4F60\uFF0C\u77ED\u7EBF\u6307\u5411\u955C\u5934\u524D\u65B9\u3000\xB7\u3000'+r.hint+"</div>"}function au(r,e=.007){return r*e}function cf(r,e,t,n,i){return(-Math.PI/2+t-r-e+n*1.07)*(1-i)}function ou(r){let e=[r.x,r.z],t=!1,n=!1,i=!1;return{turn(s,a){Math.hypot(s,a)>.085&&(n=!0)},jump(){i=!0},prompt(s){let a=(o,l,c)=>({step:o,key:l,text:c});return r.flags[0]?r.i!==0&&!r.side&&!r.turn?null:r.turn?a(6,"","\u7B49\u4E24\u5CB8\u91CD\u5408\uFF0C\u91D1\u6865\u5C31\u4F1A\u51FA\u73B0"):r.side?a(7,"joystick",s?"\u5411\u53F3\u63A8\u6447\u6746\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F":"\u6309\u4F4F D\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F"):r.canFold?a(6,"shift",s?"\u70B9\u300C\u6298\u53E0\u300D\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765":"\u6309 Shift\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765"):a(6,"joystick","\u56DE\u5230\u62F1\u95E8\u65C1\u7684\u6728\u8DEF\u4E0A\uFF0C\u518D\u6298\u53E0\u4E16\u754C"):r.i!==0||r.climbing||r.swing||r.rail||r.terrain?.kind==="ridge"?a(4,"",r.hint):(Math.hypot(r.x-e[0],r.z-e[1])>.85&&(t=!0),t?n?i?r.action?.kind==="seal"?a(5,"e",s?"\u70B9\u300C\u4E92\u52A8\u300D\uFF0C\u5524\u9192\u62F1\u95E8":"\u6309 E\uFF0C\u5524\u9192\u62F1\u95E8"):a(4,"joystick",Math.abs(r.yaw)>.45?"\u53CC\u51FB\u753B\u9762\u56DE\u6B63\uFF0C\u6CBF\u6728\u8DEF\u9760\u8FD1\u62F1\u95E8":"\u6CBF\u6728\u8DEF\u9760\u8FD1\u53D1\u5149\u7684\u62F1\u95E8"):a(3,"jump",s?"\u70B9\u300C\u8DF3\u8DC3\u300D\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21":"\u6309\u7A7A\u683C\u8DF3\u8DC3\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21"):a(2,"look",s?"\u5728\u753B\u9762\u7A7A\u767D\u5904\u6ED1\u52A8\uFF0C\u770B\u770B\u56DB\u5468":"\u5728\u753B\u9762\u7A7A\u767D\u5904\u62D6\u52A8\uFF0C\u770B\u770B\u56DB\u5468"):a(1,"joystick",s?"\u5411\u4E0A\u63A8\u5DE6\u4FA7\u6447\u6746\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65":"\u6309\u4F4F W\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65"))}}}var Ql="sc.foldfall.wildwood.2";function hf(r){let e=l=>l?Ql+".chapter"+(l+1):Ql,t=l=>{try{return JSON.parse(r.getItem(l))||{}}catch{return{}}},n=[0,1,2].map(l=>t(e(l))),i=t(Ql+".journey"),s=i.active||0,a=Math.max(i.unlocked||0,n[1].flags?.[4]?2:n[0].flags?.[4]?1:0);s>a&&(s=0);function o(l,c){try{return r.setItem(l,JSON.stringify(c)),!0}catch{return!1}}return{get active(){return s},get unlocked(){return a},get next(){return s<2&&n[s].flags?.[4]?s+1:s},load(l=s){return n[l]},save(l,c){return s=l,n[l]=c,c.flags[4]&&(a=Math.max(a,Math.min(2,l+1))),o(e(l),c)&&o(Ql+".journey",{active:s,unlocked:a})}}}function u0(r,e){let t=Math.round(r),n=Math.round(e);return t>0&&n>0?{width:Math.max(t,n),height:Math.min(t,n),turned:n>t}:null}function uf(r,e){let t,n,i=window.visualViewport;function s(){let o=window.innerWidth||document.documentElement.clientWidth,l=window.innerHeight||document.documentElement.clientHeight,c=i&&i.width>0&&i.height>0&&Math.abs(i.width-o)<2&&Math.abs(i.scale-1)<.01,h=u0(o,c?Math.min(l,i.height):l);if(!h||t&&h.width===t.width&&h.height===t.height&&h.turned===t.turned)return;let u=!t||h.width!==t.width||h.height!==t.height;t=h,r.style.setProperty("--stage-width",h.width+"px"),r.style.setProperty("--stage-height",h.height+"px"),r.classList.toggle("turned",h.turned),e(u)}function a(){s(),clearTimeout(n),n=setTimeout(s,350)}for(let o of["resize","orientationchange","pageshow","focus"])window.addEventListener(o,a);return i?.addEventListener("resize",a),document.addEventListener("visibilitychange",()=>{document.hidden||a()}),window.ResizeObserver&&new ResizeObserver(a).observe(document.documentElement),s(),{turned:()=>!!t?.turned,point:o=>t?.turned?[o.clientY,t.height-o.clientX]:[o.clientX,o.clientY]}}var nm=0,td=1,im=2;var Al=1,rm=2,Yi=3,rs=0,ei=1,zt=2,ss=0,Rl=1,as=2,nd=3,id=4,sm=5,no=100,am=101,om=102,lm=103,cm=104,hm=200,um=201,dm=202,pm=203,fm=204,mm=205,gm=206,xm=207,vm=208,_m=209,ym=210,Mm=211,bm=212,Sm=213,Tm=214,uh=0,dh=1,ph=2,Cl=3,fh=4,mh=5,gh=6,xh=7,wm=0,Em=1,Am=2,Er=0,Rm=1,Cm=2,Im=3,Lm=4,Pm=5,Dm=6,Nm=7,Gu="attached",Um="detached",rd=300,io=301,Hs=302,vh=303,_h=304,Il=306,ki=1e3,qr=1001,Yr=1002,Kn=1003,yh=1004;var Ws=1005;var Fn=1006,ro=1007;var Zi=1008;var hi=1009,sd=1010,ad=1011,so=1012,Mh=1013,js=1014,ui=1015,ao=1016,bh=1017,Sh=1018,oo=1020,od=35902,ld=35899,Om=1021,Fm=1022,di=1023,Ll=1026,Pl=1027,Th=1028,wh=1029,Bm=1030,cd=1031;var hd=1033,Eh=33776,Ah=33777,Rh=33778,Ch=33779,ud=35840,dd=35841,pd=35842,fd=35843,md=36196,gd=37492,xd=37496,vd=37808,_d=37809,yd=37810,Md=37811,bd=37812,Sd=37813,Td=37814,wd=37815,Ed=37816,Ad=37817,Rd=37818,Cd=37819,Id=37820,Ld=37821,Pd=36492,Dd=36494,Nd=36495,Ud=36283,Od=36284,Fd=36285,Bd=36286;var Is=2300,Ls=2301,Dc=2302,Vu=2400,Hu=2401,Wu=2402;var zd=0,Dl=1,lo=2;var zm=3201;var km=0,Gm=1,Xs="",Ht="srgb",fn="srgb-linear",Zo="linear",wt="srgb";var Cs=7680;var Vm=512,Hm=513,Wm=514,kd=515,jm=516,Xm=517,qm=518,Ym=519,Nc=35044;var Gd="300 es",yr=2e3,Ko=2001;var Mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,Oa=Math.PI/180,Ps=180/Math.PI;function oi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(vn[255&r]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]+"-"+vn[255&e]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[63&t|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[255&n]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ut(r,e,t){return Math.max(e,Math.min(t,r))}function ju(r,e){return(r%e+e)%e}function Xo(r,e,t){return(1-t)*r+t*e}function Ti(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Tt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Vd={DEG2RAD:Oa,RAD2DEG:Ps,generateUUID:oi,clamp:ut,euclideanModulo:ju,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Xo,damp:function(r,e,t,n){return Xo(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(ju(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(df=r);let e=df+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Oa},radToDeg:function(r){return r*Ps},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Tt,denormalize:Ti},Me=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],m=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==m){let f=1-o,x=l*d+c*p+h*m+u*g,v=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let A=Math.sqrt(_),P=Math.atan2(A,x*v);f=Math.sin(f*P)/A,o=Math.sin(o*P)/A}let S=o*v;if(l=l*f+d*S,c=c*f+p*S,h=h*f+m*S,u=u*f+g*S,f===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new I,pf=new yn,ot=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],g=i[0],f=i[3],x=i[6],v=i[1],_=i[4],S=i[7],A=i[2],P=i[5],z=i[8];return s[0]=a*g+o*v+l*A,s[3]=a*f+o*_+l*P,s[6]=a*x+o*S+l*z,s[1]=c*g+h*v+u*A,s[4]=c*f+h*_+u*P,s[7]=c*x+h*S+u*z,s[2]=d*g+p*v+m*A,s[5]=d*f+p*_+m*P,s[8]=d*x+p*S+m*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cu.makeScale(e,t)),this}rotate(e){return this.premultiply(cu.makeRotation(-e)),this}translate(e,t){return this.premultiply(cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cu=new ot;function Hd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ba(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zm(){let r=Ba("canvas");return r.style.display="block",r}var ff={};function za(r){r in ff||(ff[r]=!0,console.warn(r))}function Km(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var mf=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let r={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===wt&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=Fa(i.r),i.g=Fa(i.g),i.b=Fa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Zo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return za("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return za("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[fn]:{primaries:e,whitePoint:n,transfer:Zo,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),r}var gt=d0();function _r(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Fa(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var _a,Uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_a===void 0&&(_a=Ba("canvas")),_a.width=e.width,_a.height=e.height;let i=_a.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_a}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*_r(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*_r(t[n]/255)):t[n]=_r(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p0=0,ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(hu(i[a].image)):s.push(hu(i[a]))}else s=hu(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function hu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Uc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f0=0,uu=new I,rn=class r extends Mr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=oi(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uu).x}get height(){return this.source.getSize(uu).y}get depth(){return this.source.getSize(uu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=rd,rn.DEFAULT_ANISOTROPY=1;var Mt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],g=l[2],f=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(p+1)/2,A=(x+1)/2,P=(h+d)/4,z=(u+g)/4,H=(m+f)/4;return _>S&&_>A?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=P/n,s=z/n):S>A?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=P/i,s=H/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=z/s,i=H/s),this.set(n,i,s,t),this}let v=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new rn(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ka(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jo=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(s,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),tc.subVectors(this.max,No),ya.subVectors(e.a,No),Ma.subVectors(e.b,No),ba.subVectors(e.c,No),Gr.subVectors(Ma,ya),Vr.subVectors(ba,Ma),ws.subVectors(ya,ba);let t=[0,-Gr.z,Gr.y,0,-Vr.z,Vr.y,0,-ws.z,ws.y,Gr.z,0,-Gr.x,Vr.z,0,-Vr.x,ws.z,0,-ws.x,-Gr.y,Gr.x,0,-Vr.y,Vr.x,0,-ws.y,ws.x,0];return!!du(t,ya,Ma,ba,tc)&&(t=[1,0,0,0,1,0,0,0,1],!!du(t,ya,Ma,ba,tc)&&(nc.crossVectors(Gr,Vr),t=[nc.x,nc.y,nc.z],du(t,ya,Ma,ba,tc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Mi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new I,new I,new I,new I,new I,new I,new I,new I],Mi=new I,ec=new Cn,ya=new I,Ma=new I,ba=new I,Gr=new I,Vr=new I,ws=new I,No=new I,tc=new I,nc=new I,Es=new I;function du(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Es.fromArray(r,s);let o=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var m0=new Cn,Uo=new I,pu=new I,In=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(pu)),this.expandByPoint(Uo.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=new I,fu=new I,ic=new I,Hr=new I,mu=new I,rc=new I,gu=new I,Ds=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fu.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(fu);let s=.5*e.distanceTo(t),a=-this.direction.dot(ic),o=Hr.dot(this.direction),l=-Hr.dot(ic),c=Hr.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fu).addScaledVector(ic,d),p}intersectSphere(e,t){dr.subVectors(e.center,this.origin);let n=dr.dot(this.direction),i=dr.dot(dr)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,n,i,s){mu.subVectors(t,e),rc.subVectors(n,e),gu.crossVectors(mu,rc);let a,o=this.direction.dot(gu);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Hr.subVectors(this.origin,e);let l=a*this.direction.dot(rc.crossVectors(Hr,rc));if(l<0)return null;let c=a*this.direction.dot(mu.cross(Hr));if(c<0||l+c>o)return null;let h=-a*Hr.dot(gu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,m,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,m,g,f)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,m,g,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=m,x[11]=g,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Sa.setFromMatrixColumn(e,0).length(),s=1/Sa.setFromMatrixColumn(e,1).length(),a=1/Sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,g=c*u;t[0]=d+g*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,x0)}lookAt(e,t,n){let i=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Wr.crossVectors(n,Xn),Wr.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Wr.crossVectors(n,Xn)),Wr.normalize(),sc.crossVectors(Xn,Wr),i[0]=Wr.x,i[4]=sc.x,i[8]=Xn.x,i[1]=Wr.y,i[5]=sc.y,i[9]=Xn.y,i[2]=Wr.z,i[6]=sc.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],g=n[6],f=n[10],x=n[14],v=n[3],_=n[7],S=n[11],A=n[15],P=i[0],z=i[4],H=i[8],V=i[12],J=i[1],B=i[5],F=i[9],ce=i[13],$=i[2],le=i[6],ne=i[10],re=i[14],Y=i[3],te=i[7],ue=i[11],be=i[15];return s[0]=a*P+o*J+l*$+c*Y,s[4]=a*z+o*B+l*le+c*te,s[8]=a*H+o*F+l*ne+c*ue,s[12]=a*V+o*ce+l*re+c*be,s[1]=h*P+u*J+d*$+p*Y,s[5]=h*z+u*B+d*le+p*te,s[9]=h*H+u*F+d*ne+p*ue,s[13]=h*V+u*ce+d*re+p*be,s[2]=m*P+g*J+f*$+x*Y,s[6]=m*z+g*B+f*le+x*te,s[10]=m*H+g*F+f*ne+x*ue,s[14]=m*V+g*ce+f*re+x*be,s[3]=v*P+_*J+S*$+A*Y,s[7]=v*z+_*B+S*le+A*te,s[11]=v*H+_*F+S*ne+A*ue,s[15]=v*V+_*ce+S*re+A*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],x=e[15],v=u*f*c-g*d*c+g*l*p-o*f*p-u*l*x+o*d*x,_=m*d*c-h*f*c-m*l*p+a*f*p+h*l*x-a*d*x,S=h*g*c-m*u*c+m*o*p-a*g*p-h*o*x+a*u*x,A=m*u*l-h*g*l-m*o*d+a*g*d+h*o*f-a*u*f,P=t*v+n*_+i*S+s*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return e[0]=v*z,e[1]=(g*d*s-u*f*s-g*i*p+n*f*p+u*i*x-n*d*x)*z,e[2]=(o*f*s-g*l*s+g*i*c-n*f*c-o*i*x+n*l*x)*z,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*z,e[4]=_*z,e[5]=(h*f*s-m*d*s+m*i*p-t*f*p-h*i*x+t*d*x)*z,e[6]=(m*l*s-a*f*s-m*i*c+t*f*c+a*i*x-t*l*x)*z,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*z,e[8]=S*z,e[9]=(m*u*s-h*g*s-m*n*p+t*g*p+h*n*x-t*u*x)*z,e[10]=(a*g*s-m*o*s+m*n*c-t*g*c-a*n*x+t*o*x)*z,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*z,e[12]=A*z,e[13]=(h*g*i-m*u*i+m*n*d-t*g*d-h*n*f+t*u*f)*z,e[14]=(m*o*i-a*g*i-m*n*l+t*g*l+a*n*f-t*o*f)*z,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,m=s*u,g=a*h,f=a*u,x=o*u,v=l*c,_=l*h,S=l*u,A=n.x,P=n.y,z=n.z;return i[0]=(1-(g+x))*A,i[1]=(p+S)*A,i[2]=(m-_)*A,i[3]=0,i[4]=(p-S)*P,i[5]=(1-(d+x))*P,i[6]=(f+v)*P,i[7]=0,i[8]=(m+_)*z,i[9]=(f-v)*z,i[10]=(1-(d+g))*z,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Sa.set(i[0],i[1],i[2]).length(),a=Sa.set(i[4],i[5],i[6]).length(),o=Sa.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],bi.copy(this);let l=1/s,c=1/a,h=1/o;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,t.setFromRotationMatrix(bi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,g;if(l)m=s/(a-s),g=a*s/(a-s);else if(o===yr)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==Ko)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),g=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),m,g;if(l)m=1/(a-s),g=a/(a-s);else if(o===yr)m=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==Ko)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),g=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sa=new I,bi=new Xe,g0=new I(0,0,0),x0=new I(1,1,1),Wr=new I,sc=new I,Xn=new I,xf=new Xe,vf=new yn,Ln=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},v0=0,_f=new I,Ta=new yn,pr=new Xe,ac=new I,Oo=new I,_0=new I,y0=new yn,yf=new I(1,0,0),Mf=new I(0,1,0),bf=new I(0,0,1),Sf={type:"added"},M0={type:"removed"},wa={type:"childadded",child:null},xu={type:"childremoved",child:null},Nt=class r extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new I,t=new Ln,n=new yn,i=new I(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ot}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(bf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ac.copy(e):ac.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Oo,ac,this.up):pr.lookAt(ac,Oo,this.up),this.quaternion.setFromRotationMatrix(pr),i&&(pr.extractRotation(i.matrixWorld),Ta.setFromRotationMatrix(pr),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),wa.child=e,this.dispatchEvent(wa),wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M0),xu.child=e,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,_0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Nt.DEFAULT_UP=new I(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new I,fr=new I,vu=new I,mr=new I,Ea=new I,Aa=new I,Tf=new I,_u=new I,yu=new I,Mu=new I,bu=new Mt,Su=new Mt,Tu=new Mt,Fi=class r{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Si.subVectors(e,t),i.cross(Si);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Si.subVectors(i,t),fr.subVectors(n,t),vu.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(fr),l=Si.dot(vu),c=fr.dot(fr),h=fr.dot(vu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mr)!==null&&mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mr.x),l.addScaledVector(a,mr.y),l.addScaledVector(o,mr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return bu.setScalar(0),Su.setScalar(0),Tu.setScalar(0),bu.fromBufferAttribute(e,t),Su.fromBufferAttribute(e,n),Tu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(bu,s.x),a.addScaledVector(Su,s.y),a.addScaledVector(Tu,s.z),a}static isFrontFacing(e,t,n,i){return Si.subVectors(n,t),fr.subVectors(e,t),Si.cross(fr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),.5*Si.cross(fr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ea.subVectors(i,n),Aa.subVectors(s,n),_u.subVectors(e,n);let l=Ea.dot(_u),c=Aa.dot(_u);if(l<=0&&c<=0)return t.copy(n);yu.subVectors(e,i);let h=Ea.dot(yu),u=Aa.dot(yu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ea,a);Mu.subVectors(e,s);let p=Ea.dot(Mu),m=Aa.dot(Mu);if(m>=0&&p<=m)return t.copy(s);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Aa,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Tf.subVectors(s,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(Tf,o);let x=1/(f+g+d);return a=g*x,o=d*x,t.copy(n).addScaledVector(Ea,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},oc={h:0,s:0,l:0};function wu(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=ju(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=wu(a,s,e+1/3),this.g=wu(a,s,e),this.b=wu(a,s,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Jm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=Fa(e.r),this.g=Fa(e.g),this.b=Fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return gt.workingToColorSpace(_n.copy(this),e),65536*Math.round(ut(255*_n.r,0,255))+256*Math.round(ut(255*_n.g,0,255))+Math.round(ut(255*_n.b,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,s=_n.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Ht){gt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,i=_n.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(oc);let n=Xo(jr.h,oc.h,t),i=Xo(jr.s,oc.s,t),s=Xo(jr.l,oc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ke;ke.NAMES=Jm;var b0=0,mn=class extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rv=S0();function S0(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Qt=new I,lc=new Me,T0=0,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nc&&(e.usage=this.usage),e}};var Qo=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var el=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},w0=0,ai=new Xe,Eu=new Nt,Ra=new I,qn=new Cn,Fo=new Cn,hn=new I,vt=class r extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?el:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ot().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(qn.min,Fo.min),qn.expandByPoint(hn),hn.addVectors(qn.max,Fo.max),qn.expandByPoint(hn)):(qn.expandByPoint(Fo.min),qn.expandByPoint(Fo.max))}qn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(e,c),hn.add(Ra)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<n.count;H++)o[H]=new I,l[H]=new I;let c=new I,h=new I,u=new I,d=new Me,p=new Me,m=new Me,g=new I,f=new I;function x(H,V,J){c.fromBufferAttribute(n,H),h.fromBufferAttribute(n,V),u.fromBufferAttribute(n,J),d.fromBufferAttribute(s,H),p.fromBufferAttribute(s,V),m.fromBufferAttribute(s,J),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let B=1/(p.x*m.y-m.x*p.y);isFinite(B)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(B),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(B),o[H].add(g),o[V].add(g),o[J].add(g),l[H].add(f),l[V].add(f),l[J].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let H=0,V=v.length;H<V;++H){let J=v[H],B=J.start;for(let F=B,ce=B+J.count;F<ce;F+=3)x(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new I,S=new I,A=new I,P=new I;function z(H){A.fromBufferAttribute(i,H),P.copy(A);let V=o[H];_.copy(V),_.sub(A.multiplyScalar(A.dot(V))).normalize(),S.crossVectors(P,V);let J=S.dot(l[H])<0?-1:1;a.setXYZW(H,_.x,_.y,_.z,J)}for(let H=0,V=v.length;H<V;++H){let J=v[H],B=J.start;for(let F=B,ce=B+J.count;F<ce;F+=3)z(e.getX(F+0)),z(e.getX(F+1)),z(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let x=0;x<h;x++)d[m++]=c[p++]}return new Ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new Xe,As=new Ds,cc=new In,Ef=new I,hc=new I,uc=new I,dc=new I,Au=new I,pc=new I,Af=new I,fc=new I,bt=class extends Nt{constructor(e=new vt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){pc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Au.fromBufferAttribute(u,e),a?pc.addScaledVector(Au,h):pc.addScaledVector(Au.sub(t),h))}t.add(pc)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(s),As.copy(e.ray).recast(e.near),cc.containsPoint(As.origin)===!1&&(As.intersectSphere(cc,Ef)===null||As.origin.distanceToSquared(Ef)>(e.far-e.near)**2))return;wf.copy(s).invert(),As.copy(e.ray).applyMatrix4(wf),n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,As)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],x=a[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)i=mc(this,x,e,n,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)i=mc(this,a,e,n,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],x=a[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)i=mc(this,x,e,n,c,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)i=mc(this,a,e,n,c,h,u,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function mc(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,hc),r.getVertexPosition(l,uc),r.getVertexPosition(c,dc);let h=(function(u,d,p,m,g,f,x,v){let _;if(_=d.side===1?m.intersectTriangle(x,f,g,!0,v):m.intersectTriangle(g,f,x,d.side===0,v),_===null)return null;fc.copy(v),fc.applyMatrix4(u.matrixWorld);let S=p.ray.origin.distanceTo(fc);return S<p.near||S>p.far?null:{distance:S,point:fc.clone(),object:u}})(r,e,t,n,hc,uc,dc,Af);if(h){let u=new I;Fi.getBarycoord(Af,hc,uc,dc,u),i&&(h.uv=Fi.getInterpolatedAttribute(i,o,l,c,u,new Me)),s&&(h.uv1=Fi.getInterpolatedAttribute(s,o,l,c,u,new Me)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Fi.getNormal(hc,uc,dc,d.normal),h.face=d,h.barycoord=u}return h}var br=class r extends vt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(g,f,x,v,_,S,A,P,z,H,V){let J=S/z,B=A/H,F=S/2,ce=A/2,$=P/2,le=z+1,ne=H+1,re=0,Y=0,te=new I;for(let ue=0;ue<ne;ue++){let be=ue*B-ce;for(let ge=0;ge<le;ge++){let O=ge*J-F;te[g]=O*v,te[f]=be*_,te[x]=$,c.push(te.x,te.y,te.z),te[g]=0,te[f]=0,te[x]=P>0?1:-1,h.push(te.x,te.y,te.z),u.push(ge/z),u.push(1-ue/H),re+=1}}for(let ue=0;ue<H;ue++)for(let be=0;be<z;be++){let ge=d+be+le*ue,O=d+be+le*(ue+1),X=d+(be+1)+le*(ue+1),L=d+(be+1)+le*ue;l.push(ge,O,L),l.push(O,X,L),Y+=6}o.addGroup(p,Y,V),p+=Y,d+=re}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Mn(r){let e={};for(let t=0;t<r.length;t++){let n=qs(r[t]);for(let i in n)e[i]=n[i]}return e}function Wd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var $m={clone:qs,merge:Mn},Jn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ga=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=yr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xr=new I,Rf=new Me,Cf=new Me,Jt=class extends Ga{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ps*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Oa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ps*Math.atan(Math.tan(.5*Oa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,Rf,Cf),t.subVectors(Cf,Rf)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Oa*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ca=-90,Bc=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Ca,1,e,t);i.layers=this.layers,this.add(i);let s=new Jt(Ca,1,e,t);s.layers=this.layers,this.add(s);let a=new Jt(Ca,1,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Ca,1,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Ca,1,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Ca,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===yr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ko)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},tl=class extends rn{constructor(e=[],t=301,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new tl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new br(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new bt(i,s),o=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Fn),new Bc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Zn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),x=this._getHandJoint(c,g);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nl=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ha=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new I,Zr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Us=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ia,Bo=new I,La=new I,Pa=new I,Da=new Me,zo=new Me,Qm=new Xe,gc=new I,ko=new I,xc=new I,If=new Me,Ru=new Me,Lf=new Me,Wa=class extends Nt{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",Ia===void 0){Ia=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ns(t,5);Ia.setIndex([0,1,2,0,2,3]),Ia.setAttribute("position",new Zr(n,3,0,!1)),Ia.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Ia,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),La.setFromMatrixScale(this.matrixWorld),Qm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&La.multiplyScalar(-Pa.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;vc(gc.set(-.5,-.5,0),Pa,a,La,i,s),vc(ko.set(.5,-.5,0),Pa,a,La,i,s),vc(xc.set(.5,.5,0),Pa,a,La,i,s),If.set(0,0),Ru.set(1,0),Lf.set(1,1);let o=e.ray.intersectTriangle(gc,ko,xc,!1,Bo);if(o===null&&(vc(ko.set(-.5,.5,0),Pa,a,La,i,s),Ru.set(0,1),o=e.ray.intersectTriangle(gc,xc,ko,!1,Bo),o===null))return;let l=e.ray.origin.distanceTo(Bo);l<e.near||l>e.far||t.push({distance:l,point:Bo.clone(),uv:Fi.getInterpolation(Bo,gc,ko,xc,If,Ru,Lf,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function vc(r,e,t,n,i,s){Da.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(zo.x=s*Da.x-i*Da.y,zo.y=i*Da.x+s*Da.y):zo.copy(Da),r.copy(e),r.x+=zo.x,r.y+=zo.y,r.applyMatrix4(Qm)}var sv=new I,av=new I;var Pf=new I,Df=new Mt,Nf=new Mt,A0=new I,Uf=new Xe,_c=new I,Cu=new In,Of=new Xe,Iu=new Ds,il=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cu.copy(this.boundingSphere),Cu.applyMatrix4(i),e.ray.intersectsSphere(Cu)!==!1&&(Of.copy(i).invert(),Iu.copy(e.ray).applyMatrix4(Of),this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Df.fromBufferAttribute(i.attributes.skinIndex,e),Nf.fromBufferAttribute(i.attributes.skinWeight,e),Pf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Nf.getComponent(s);if(a!==0){let o=Df.getComponent(s);Uf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(A0.copy(Pf).applyMatrix4(Uf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ja=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},rl=class extends rn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Xe,R0=new Xe,sl=class r{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:R0;Ff.multiplyMatrices(o,t[s]),Ff.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rl(t,e,e,di,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ja),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Kr=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Na=new Xe,Bf=new Xe,yc=[],zf=new Cn,C0=new Xe,Go=new bt,Vo=new In,al=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,C0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),zf.copy(e.boundingBox).applyMatrix4(Na),this.boundingBox.union(zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),Vo.copy(e.boundingSphere).applyMatrix4(Na),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Na),Bf.multiplyMatrices(n,Na),Go.matrixWorld=Bf,Go.raycast(e,yc);for(let a=0,o=yc.length;a<o;a++){let l=yc[a];l.instanceId=s,l.object=this,t.push(l)}yc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(i*this.count),i,this.count,Th,ui));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lu=new I,I0=new I,L0=new ot,Yn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Lu.subVectors(n,t).cross(I0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Lu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L0.getNormalMatrix(e),i=this.coplanarPoint(Lu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new In,P0=new Me(.5,.5),Mc=new I,Jr=class{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,s=new Yn,a=new Yn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],g=s[9],f=s[10],x=s[11],v=s[12],_=s[13],S=s[14],A=s[15];if(i[0].setComponents(c-a,p-h,x-m,A-v).normalize(),i[1].setComponents(c+a,p+h,x+m,A+v).normalize(),i[2].setComponents(c+o,p+u,x+g,A+_).normalize(),i[3].setComponents(c-o,p-u,x-g,A-_).normalize(),n)i[4].setComponents(l,d,f,S).normalize(),i[5].setComponents(c-l,p-d,x-f,A-S).normalize();else if(i[4].setComponents(c-l,p-d,x-f,A-S).normalize(),t===yr)i[5].setComponents(c+l,p+d,x+f,A+S).normalize();else{if(t!==Ko)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,d,f,S).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=P0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mc.x=i.normal.x>0?e.max.x:e.min.x,Mc.y=i.normal.y>0?e.max.y:e.min.y,Mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ui=new Xe,Oi=new Jr,kc=class r{constructor(){this.coordinateSystem=yr}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ui.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Oi.setFromProjectionMatrix(Ui,i.coordinateSystem,i.reversedDepth),Oi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ui.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Oi.setFromProjectionMatrix(Ui,i.coordinateSystem,i.reversedDepth),Oi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ui.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Oi.setFromProjectionMatrix(Ui,i.coordinateSystem,i.reversedDepth),Oi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ui.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Oi.setFromProjectionMatrix(Ui,i.coordinateSystem,i.reversedDepth),Oi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ui.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Oi.setFromProjectionMatrix(Ui,i.coordinateSystem,i.reversedDepth),Oi.containsPoint(e))return!0}return!1}clone(){return new r}};var Xu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},ov=new Xe,lv=new ke(1,1,1),cv=new Jr,hv=new kc,uv=new Cn,dv=new In,pv=new I,fv=new I,mv=new I,gv=new Xu,xv=new bt;var Xa=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gc=new I,Vc=new I,kf=new Xe,Ho=new Ds,bc=new In,Pu=new I,Gf=new I,Os=class extends Nt{constructor(e=new vt,t=new Xa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Gc.fromBufferAttribute(t,i-1),Vc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Gc.distanceTo(Vc);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(i),bc.radius+=s,e.ray.intersectsSphere(bc)===!1)return;kf.copy(i).invert(),Ho.copy(e.ray).applyMatrix4(kf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,g=p-1;m<g;m+=c){let f=h.getX(m),x=h.getX(m+1),v=Sc(this,e,Ho,l,f,x,m);v&&t.push(v)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(d),f=Sc(this,e,Ho,l,m,g,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,g=p-1;m<g;m+=c){let f=Sc(this,e,Ho,l,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){let m=Sc(this,e,Ho,l,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Sc(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Gc.fromBufferAttribute(o,i),Vc.fromBufferAttribute(o,s),t.distanceSqToSegment(Gc,Vc,Pu,Gf)>n)return;Pu.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Pu);return l<e.near||l>e.far?void 0:{distance:l,point:Gf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Vf=new I,Hf=new I,ol=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Vf.fromBufferAttribute(t,i),Hf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vf.distanceTo(Hf);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ll=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wf=new Xe,qu=new Ds,Tc=new In,wc=new I,Fs=class extends Nt{constructor(e=new vt,t=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(i),Tc.radius+=s,e.ray.intersectsSphere(Tc)===!1)return;Wf.copy(i).invert(),qu.copy(e.ray).applyMatrix4(Wf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);wc.fromBufferAttribute(h,p),jf(wc,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)wc.fromBufferAttribute(h,u),jf(wc,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function jf(r,e,t,n,i,s,a){let o=qu.distanceSqToPoint(r);if(o<t){let l=new I;qu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var cl=class extends rn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends rn{constructor(e,t,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==Ll&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hl=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hc=class r extends vt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*n+s,g=i+1,f=new I,x=new I;for(let v=0;v<=m;v++){let _=0,S=0,A=0,P=0;if(v<=n){let V=v/n,J=V*Math.PI/2;S=-h-e*Math.cos(J),A=e*Math.sin(J),P=-e*Math.cos(J),_=V*u}else if(v<=n+s){let V=(v-n)/s;S=V*t-h,A=e,P=0,_=u+V*d}else{let V=(v-n-s)/n,J=V*Math.PI/2;S=h+e*Math.sin(J),A=e*Math.cos(J),P=e*Math.sin(J),_=u+d+V*u}let z=Math.max(0,Math.min(1,_/p)),H=0;v===0?H=.5/i:v===m&&(H=-.5/i);for(let V=0;V<=i;V++){let J=V/i,B=J*Math.PI*2,F=Math.sin(B),ce=Math.cos(B);x.x=-A*ce,x.y=S,x.z=A*F,o.push(x.x,x.y,x.z),f.set(-A*ce,P,A*F),f.normalize(),l.push(f.x,f.y,f.z),c.push(J+H,z)}if(v>0){let V=(v-1)*g;for(let J=0;J<i;J++){let B=V+J,F=V+J+1,ce=v*g+J,$=v*g+J+1;a.push(B,F,ce),a.push(F,$,ce)}}}this.setIndex(a),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qa=class r extends vt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zs=class r extends vt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,g=[],f=n/2,x=0;function v(_){let S=m,A=new Me,P=new I,z=0,H=_===!0?e:t,V=_===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,f*V,0),d.push(0,V,0),p.push(.5,.5),m++;let J=m;for(let B=0;B<=i;B++){let F=B/i*l+o,ce=Math.cos(F),$=Math.sin(F);P.x=H*$,P.y=f*V,P.z=H*ce,u.push(P.x,P.y,P.z),d.push(0,V,0),A.x=.5*ce+.5,A.y=.5*$*V+.5,p.push(A.x,A.y),m++}for(let B=0;B<i;B++){let F=S+B,ce=J+B;_===!0?h.push(ce,ce+1,F):h.push(ce+1,ce,F),z+=3}c.addGroup(x,z,_===!0?1:2),x+=z}(function(){let _=new I,S=new I,A=0,P=(t-e)/n;for(let z=0;z<=s;z++){let H=[],V=z/s,J=V*(t-e)+e;for(let B=0;B<=i;B++){let F=B/i,ce=F*l+o,$=Math.sin(ce),le=Math.cos(ce);S.x=J*$,S.y=-V*n+f,S.z=J*le,u.push(S.x,S.y,S.z),_.set($,P,le).normalize(),d.push(_.x,_.y,_.z),p.push(F,1-V),H.push(m++)}g.push(H)}for(let z=0;z<i;z++)for(let H=0;H<s;H++){let V=g[H][z],J=g[H+1][z],B=g[H+1][z+1],F=g[H][z+1];(e>0||H!==0)&&(h.push(V,J,F),A+=3),(t>0||H!==s-1)&&(h.push(J,B,F),A+=3)}c.addGroup(x,A,0),x+=A})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class r extends zs{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class r extends vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,g,f){let x=f+1,v=[];for(let _=0;_<=x;_++){v[_]=[];let S=p.clone().lerp(g,_/x),A=m.clone().lerp(g,_/x),P=x-_;for(let z=0;z<=P;z++)v[_][z]=z===0&&_===x?S:S.clone().lerp(A,z/P)}for(let _=0;_<x;_++)for(let S=0;S<2*(x-_)-1;S++){let A=Math.floor(S/2);S%2==0?(l(v[_][A+1]),l(v[_+1][A]),l(v[_][A])):(l(v[_][A+1]),l(v[_+1][A+1]),l(v[_+1][A]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,m){let g=3*p;m.x=e[g+0],m.y=e[g+1],m.z=e[g+2]}function h(p,m,g,f){f<0&&p.x===1&&(a[m]=p.x-1),g.x===0&&g.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new I,g=new I,f=new I;for(let x=0;x<t.length;x+=3)c(t[x+0],m),c(t[x+1],g),c(t[x+2],f),o(m,g,f,p)})(i),(function(p){let m=new I;for(let g=0;g<s.length;g+=3)m.x=s[g+0],m.y=s[g+1],m.z=s[g+2],m.normalize().multiplyScalar(p),s[g+0]=m.x,s[g+1]=m.y,s[g+2]=m.z})(n),(function(){let p=new I;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let g=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(g,1-f)}(function(){let m=new I,g=new I,f=new I,x=new I,v=new Me,_=new Me,S=new Me;for(let A=0,P=0;A<s.length;A+=9,P+=6){m.set(s[A+0],s[A+1],s[A+2]),g.set(s[A+3],s[A+4],s[A+5]),f.set(s[A+6],s[A+7],s[A+8]),v.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),x.copy(m).add(g).add(f).divideScalar(3);let z=u(x);h(v,P+0,m,z),h(_,P+2,g,z),h(S,P+4,f,z)}})(),(function(){for(let m=0;m<a.length;m+=6){let g=a[m+0],f=a[m+2],x=a[m+4],v=Math.max(g,f,x),_=Math.min(g,f,x);v>.9&&_<.1&&(g<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),x<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(s.slice(),3)),this.setAttribute("uv",new He(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Wc=class r extends Qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ec=new I,Ac=new I,Du=new I,Rc=new Fi,jc=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Oa*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:f,c:x}=Rc;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),Rc.getNormal(Du),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let _=(v+1)%3,S=u[v],A=u[_],P=Rc[h[v]],z=Rc[h[_]],H=`${S}_${A}`,V=`${A}_${S}`;V in d&&d[V]?(Du.dot(d[V].normal)<=s&&(p.push(P.x,P.y,P.z),p.push(z.x,z.y,z.z)),d[V]=null):H in d||(d[H]={index0:c[v],index1:c[_],normal:Du.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];Ec.fromBufferAttribute(o,g),Ac.fromBufferAttribute(o,f),p.push(Ec.x,Ec.y,Ec.z),p.push(Ac.x,Ac.y,Ac.z)}this.setAttribute("position",new He(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Me:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],s=[],a=[],o=new I,l=new Xe;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(ut(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Za=class extends $n{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends Za{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jd(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Cc=new I,Nu=new jd,Uu=new jd,Ou=new jd,Ka=class extends $n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Cc.subVectors(i[0],i[1]).add(i[0]),o=Cc);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Cc.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Cc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),Nu.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,g,f),Uu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,g,f),Ou.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,g,f)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Uu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ou.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Nu.calc(h),Uu.calc(h),Ou.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xf(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function qo(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Yo(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var ul=class extends $n{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Yo(e,i.x,s.x,a.x,o.x),Yo(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qc=class extends $n{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Yo(e,i.x,s.x,a.x,o.x),Yo(e,i.y,s.y,a.y,o.y),Yo(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends $n{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends $n{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends $n{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(qo(e,i.x,s.x,a.x),qo(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends $n{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(qo(e,i.x,s.x,a.x),qo(e,i.y,s.y,a.y),qo(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Xf(o,l.x,c.x,h.x,u.x),Xf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:Ka,CubicBezierCurve:ul,CubicBezierCurve3:qc,EllipseCurve:Za,LineCurve:dl,LineCurve3:Yc,QuadraticBezierCurve:pl,QuadraticBezierCurve3:fl,SplineCurve:ml}),Kc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Zc[i.type]().fromJSON(i))}return this}},gl=class extends Kc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new pl(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new ul(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ml(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Za(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gi=class extends gl{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new gl().fromJSON(i))}return this}};function D0(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=qf(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,p){let m=[];for(let g=0,f=u.length;g<f;g++){let x=qf(h,u[g]*p,g<f-1?u[g+1]*p:h.length,p,!1);x===x.next&&(x.steiner=!0),m.push(G0(x))}m.sort(B0);for(let g=0;g<m.length;g++)d=z0(m[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return xl(s,a,t,o,l,c,0),a}function qf(r,e,t,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Yf(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Yf(a/n|0,r[a],r[a+1],s);return s&&Ja(s,s.next)&&(_l(s),s=s.next),s}function ks(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Ja(n,n.next)&&Wt(n.prev,n,n.next)!==0)n=n.next;else{if(_l(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function xl(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=Yu(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,g=1;do{let f,x=p;p=null;let v=null;for(m=0;x;){m++;let _=x,S=0;for(let P=0;P<g&&(S++,_=_.nextZ,_);P++);let A=g;for(;S>0||A>0&&_;)S!==0&&(A===0||!_||x.z<=_.z)?(f=x,x=x.nextZ,S--):(f=_,_=_.nextZ,A--),v?v.nextZ=f:p=f,f.prevZ=v,v=f;x=_}v.nextZ=null,g*=2}while(m>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?U0(r,n,i,s):N0(r))e.push(l.i,r.i,c.i),_l(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?xl(r=O0(ks(r),e),e,t,n,i,s,2):a===2&&F0(r,e,t,n,i,s):xl(ks(r),e,t,n,i,s,1);break}}}function N0(r){let e=r.prev,t=r,n=r.next;if(Wt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&jo(i,o,s,l,a,c,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function U0(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Wt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),g=Math.max(o,l,c),f=Math.max(h,u,d),x=Yu(p,m,e,t,n),v=Yu(g,f,e,t,n),_=r.prevZ,S=r.nextZ;for(;_&&_.z>=x&&S&&S.z<=v;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==i&&_!==a&&jo(o,h,l,u,c,d,_.x,_.y)&&Wt(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=p&&S.x<=g&&S.y>=m&&S.y<=f&&S!==i&&S!==a&&jo(o,h,l,u,c,d,S.x,S.y)&&Wt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==i&&_!==a&&jo(o,h,l,u,c,d,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=g&&S.y>=m&&S.y<=f&&S!==i&&S!==a&&jo(o,h,l,u,c,d,S.x,S.y)&&Wt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function O0(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Ja(n,i)&&tg(n,t,t.next,i)&&vl(n,i)&&vl(i,n)&&(e.push(n.i,t.i,i.i),_l(t),_l(t.next),t=r=i),t=t.next}while(t!==r);return ks(t)}function F0(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&V0(a,o)){let l=ng(a,o);return a=ks(a,a.next),l=ks(l,l.next),xl(a,e,t,n,i,s,0),void xl(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function B0(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function z0(r,e){let t=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(Ja(i,a))return a;do{if(Ja(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let g=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,c=a.x<a.next.x?a:a.next,g===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,p=c.y,m=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&eg(l<p?o:h,l,d,p,l<p?h:o,l,a.x,a.y)){let g=Math.abs(l-a.y)/(o-a.x);vl(a,i)&&(g<m||g===m&&(a.x>c.x||a.x===c.x&&k0(c,a)))&&(c=a,m=g)}a=a.next}while(a!==u);return c})(r,e);if(!t)return e;let n=ng(t,r);return ks(n,n.next),ks(t,t.next)}function k0(r,e){return Wt(r.prev,r,e.prev)<0&&Wt(e.next,r,r.next)<0}function Yu(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function G0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function eg(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function jo(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&eg(r,e,t,n,i,s,a,o)}function V0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&tg(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(vl(r,e)&&vl(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Wt(r.prev,r,e.prev)||Wt(r,e.prev,e))||Ja(r,e)&&Wt(r.prev,r,r.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ja(r,e){return r.x===e.x&&r.y===e.y}function tg(r,e,t,n){let i=Lc(Wt(r,e,t)),s=Lc(Wt(r,e,n)),a=Lc(Wt(t,n,r)),o=Lc(Wt(t,n,e));return i!==s&&a!==o||!(i!==0||!Ic(r,t,e))||!(s!==0||!Ic(r,n,e))||!(a!==0||!Ic(t,r,n))||!(o!==0||!Ic(t,e,n))}function Ic(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Lc(r){return r>0?1:r<0?-1:0}function vl(r,e){return Wt(r.prev,r,r.next)<0?Wt(r,e,r.next)>=0&&Wt(r,r.prev,e)>=0:Wt(r,e,r.prev)<0||Wt(r,r.next,e)<0}function ng(r,e){let t=Zu(r.i,r.x,r.y),n=Zu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Yf(r,e,t,n){let i=Zu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _l(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Ku=class{static triangulate(e,t,n=2){return D0(e,t,n)}},Bi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Zf(e),Kf(n,e);let a=e.length;t.forEach(Zf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Kf(n,t[l]);let o=Ku.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Zf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Kf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Sr=class r extends vt{constructor(e=new Gi([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:H0,_,S,A,P,z,H=!1;x&&(_=x.getSpacedPoints(h),H=!0,d=!1,S=x.computeFrenetFrames(h,!1),A=new I,P=new I,z=new I),d||(f=0,p=0,m=0,g=0);let V=o.extractPoints(c),J=V.shape,B=V.holes;if(!Bi.isClockWise(J)){J=J.reverse();for(let C=0,y=B.length;C<y;C++){let T=B[C];Bi.isClockWise(T)&&(B[C]=T.reverse())}}function F(C){let y=10000000000000001e-36,T=C[0];for(let U=1;U<=C.length;U++){let D=U%C.length,ae=C[D],K=ae.x-T.x,Q=ae.y-T.y,Te=K*K+Q*Q,Re=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(T.x),Math.abs(T.y));Te<=y*Re*Re?(C.splice(D,1),U--):T=ae}}F(J),B.forEach(F);let ce=B.length,$=J;for(let C=0;C<ce;C++){let y=B[C];J=J.concat(y)}function le(C,y,T){return y||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(y,T)}let ne=J.length;function re(C,y,T){let U,D,ae,K=C.x-y.x,Q=C.y-y.y,Te=T.x-C.x,Re=T.y-C.y,me=K*K+Q*Q,De=K*Re-Q*Te;if(Math.abs(De)>Number.EPSILON){let Ge=Math.sqrt(me),We=Math.sqrt(Te*Te+Re*Re),$e=y.x-Q/Ge,st=y.y+K/Ge,xt=((T.x-Re/We-$e)*Re-(T.y+Te/We-st)*Te)/(K*Re-Q*Te);U=$e+K*xt-C.x,D=st+Q*xt-C.y;let Ue=U*U+D*D;if(Ue<=2)return new Me(U,D);ae=Math.sqrt(Ue/2)}else{let Ge=!1;K>Number.EPSILON?Te>Number.EPSILON&&(Ge=!0):K<-Number.EPSILON?Te<-Number.EPSILON&&(Ge=!0):Math.sign(Q)===Math.sign(Re)&&(Ge=!0),Ge?(U=-Q,D=K,ae=Math.sqrt(me)):(U=K,D=Q,ae=Math.sqrt(me/2))}return new Me(U/ae,D/ae)}let Y=[];for(let C=0,y=$.length,T=y-1,U=C+1;C<y;C++,T++,U++)T===y&&(T=0),U===y&&(U=0),Y[C]=re($[C],$[T],$[U]);let te=[],ue,be,ge=Y.concat();for(let C=0,y=ce;C<y;C++){let T=B[C];ue=[];for(let U=0,D=T.length,ae=D-1,K=U+1;U<D;U++,ae++,K++)ae===D&&(ae=0),K===D&&(K=0),ue[U]=re(T[U],T[ae],T[K]);te.push(ue),ge=ge.concat(ue)}if(f===0)be=Bi.triangulateShape($,B);else{let C=[],y=[];for(let T=0;T<f;T++){let U=T/f,D=p*Math.cos(U*Math.PI/2),ae=m*Math.sin(U*Math.PI/2)+g;for(let K=0,Q=$.length;K<Q;K++){let Te=le($[K],Y[K],ae);E(Te.x,Te.y,-D),U===0&&C.push(Te)}for(let K=0,Q=ce;K<Q;K++){let Te=B[K];ue=te[K];let Re=[];for(let me=0,De=Te.length;me<De;me++){let Ge=le(Te[me],ue[me],ae);E(Ge.x,Ge.y,-D),U===0&&Re.push(Ge)}U===0&&y.push(Re)}}be=Bi.triangulateShape(C,y)}let O=be.length,X=m+g;for(let C=0;C<ne;C++){let y=d?le(J[C],ge[C],X):J[C];H?(P.copy(S.normals[0]).multiplyScalar(y.x),A.copy(S.binormals[0]).multiplyScalar(y.y),z.copy(_[0]).add(P).add(A),E(z.x,z.y,z.z)):E(y.x,y.y,0)}for(let C=1;C<=h;C++)for(let y=0;y<ne;y++){let T=d?le(J[y],ge[y],X):J[y];H?(P.copy(S.normals[C]).multiplyScalar(T.x),A.copy(S.binormals[C]).multiplyScalar(T.y),z.copy(_[C]).add(P).add(A),E(z.x,z.y,z.z)):E(T.x,T.y,u/h*C)}for(let C=f-1;C>=0;C--){let y=C/f,T=p*Math.cos(y*Math.PI/2),U=m*Math.sin(y*Math.PI/2)+g;for(let D=0,ae=$.length;D<ae;D++){let K=le($[D],Y[D],U);E(K.x,K.y,u+T)}for(let D=0,ae=B.length;D<ae;D++){let K=B[D];ue=te[D];for(let Q=0,Te=K.length;Q<Te;Q++){let Re=le(K[Q],ue[Q],U);H?E(Re.x,Re.y+_[h-1].y,_[h-1].x+T):E(Re.x,Re.y,u+T)}}}function L(C,y){let T=C.length;for(;--T>=0;){let U=T,D=T-1;D<0&&(D=C.length-1);for(let ae=0,K=h+2*f;ae<K;ae++){let Q=ne*ae,Te=ne*(ae+1);b(y+U+Q,y+D+Q,y+D+Te,y+U+Te)}}}function E(C,y,T){l.push(C),l.push(y),l.push(T)}function k(C,y,T){M(C),M(y),M(T);let U=i.length/3,D=v.generateTopUV(n,i,U-3,U-2,U-1);N(D[0]),N(D[1]),N(D[2])}function b(C,y,T,U){M(C),M(y),M(U),M(y),M(T),M(U);let D=i.length/3,ae=v.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);N(ae[0]),N(ae[1]),N(ae[3]),N(ae[1]),N(ae[2]),N(ae[3])}function M(C){i.push(l[3*C+0]),i.push(l[3*C+1]),i.push(l[3*C+2])}function N(C){s.push(C.x),s.push(C.y)}(function(){let C=i.length/3;if(d){let y=0,T=ne*y;for(let U=0;U<O;U++){let D=be[U];k(D[2]+T,D[1]+T,D[0]+T)}y=h+2*f,T=ne*y;for(let U=0;U<O;U++){let D=be[U];k(D[0]+T,D[1]+T,D[2]+T)}}else{for(let y=0;y<O;y++){let T=be[y];k(T[2],T[1],T[0])}for(let y=0;y<O;y++){let T=be[y];k(T[0]+ne*h,T[1]+ne*h,T[2]+ne*h)}}n.addGroup(C,i.length/3-C,0)})(),(function(){let C=i.length/3,y=0;L($,y),y+=$.length;for(let T=0,U=B.length;T<U;T++){let D=B[T];L(D,y),y+=D.length}n.addGroup(C,i.length/3-C,1)})()}this.setAttribute("position",new He(i,3)),this.setAttribute("uv",new He(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Zc[i.type]().fromJSON(i)),new r(n,e.options)}},H0={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new Me(s,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],g=e[3*s],f=e[3*s+1],x=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-u),new Me(d,1-m),new Me(g,1-x)]:[new Me(o,1-l),new Me(h,1-u),new Me(p,1-m),new Me(f,1-x)]}},Vi=class r extends Qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$a=class r extends vt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new Me,p=new I,m=new I,g=new I,f=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-f,p.z=0*x,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-f,p.z=0*x,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let v=0;v<=t;v++){let _=n+v*h*i,S=Math.sin(_),A=Math.cos(_);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*S,u.y=e[P].y,u.z=e[P].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=P/(e.length-1),o.push(d.x,d.y);let z=l[3*P+0]*S,H=l[3*P+1],V=l[3*P+0]*A;c.push(z,H,V)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let S=_+v*e.length,A=S,P=S+e.length,z=S+e.length+1,H=S+1;s.push(A,P,H),s.push(z,H,P)}this.setIndex(s),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Qa=class r extends Qr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Qn=class r extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],g=[],f=[];for(let x=0;x<h;x++){let v=x*d-a;for(let _=0;_<c;_++){let S=_*u-s;m.push(S,-v,0),g.push(0,0,1),f.push(_/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let _=v+c*x,S=v+c*(x+1),A=v+1+c*(x+1),P=v+1+c*x;p.push(_,S,P),p.push(S,A,P)}this.setIndex(p),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(g,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Jc=class r extends vt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new I,m=new Me;for(let g=0;g<=i;g++){for(let f=0;f<=n;f++){let x=s+f/n*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<i;g++){let f=g*(n+1);for(let x=0;x<n;x++){let v=x+f,_=v,S=v+n+1,A=v+n+2,P=v+1;o.push(_,S,P),o.push(S,A,P)}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$c=class r extends vt{constructor(e=new Gi([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Bi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=m.length;f<x;f++){let v=m[f];Bi.isClockWise(v)===!0&&(m[f]=v.reverse())}let g=Bi.triangulateShape(p,m);for(let f=0,x=m.length;f<x;f++){let v=m[f];p=p.concat(v)}for(let f=0,x=p.length;f<x;f++){let v=p[f];i.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let f=0,x=g.length;f<x;f++){let v=g[f],_=v[0]+u,S=v[1]+u,A=v[2]+u;n.push(_,S,A),l+=3}}this.setIndex(n),this.setAttribute("position",new He(i,3)),this.setAttribute("normal",new He(s,3)),this.setAttribute("uv",new He(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},es=class r extends vt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],m=[],g=[],f=[];for(let x=0;x<=n;x++){let v=[],_=x/n,S=0;x===0&&a===0?S=.5/t:x===n&&l===Math.PI&&(S=-.5/t);for(let A=0;A<=t;A++){let P=A/t;u.x=-e*Math.cos(i+P*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+P*s)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(P+S,1-_),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let _=h[x][v+1],S=h[x][v],A=h[x+1][v],P=h[x+1][v+1];(x!==0||a>0)&&p.push(_,S,P),(x!==n-1||l<Math.PI)&&p.push(S,A,P)}this.setIndex(p),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(g,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Qc=class r extends Qr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Bn=class r extends vt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let g=m/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let g=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,x=(i+1)*(p-1)+m,v=(i+1)*p+m;a.push(g,f,v),a.push(f,x,v)}this.setIndex(a),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},eh=class r extends vt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new I,d=new I,p=new I,m=new I,g=new I,f=new I,x=new I;for(let _=0;_<=n;++_){let S=_/n*s*Math.PI*2;v(S,s,a,e,p),v(S+.01,s,a,e,m),f.subVectors(m,p),x.addVectors(m,p),g.crossVectors(f,x),x.crossVectors(g,f),g.normalize(),x.normalize();for(let A=0;A<=i;++A){let P=A/i*Math.PI*2,z=-t*Math.cos(P),H=t*Math.sin(P);u.x=p.x+(z*x.x+H*g.x),u.y=p.y+(z*x.y+H*g.y),u.z=p.z+(z*x.z+H*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(A/i)}}for(let _=1;_<=n;_++)for(let S=1;S<=i;S++){let A=(i+1)*(_-1)+(S-1),P=(i+1)*_+(S-1),z=(i+1)*_+S,H=(i+1)*(_-1)+S;o.push(A,P,H),o.push(P,z,H)}function v(_,S,A,P,z){let H=Math.cos(_),V=Math.sin(_),J=A/S*_,B=Math.cos(J);z.x=P*(2+B)*.5*H,z.y=P*(2+B)*V*.5,z.z=P*Math.sin(J)*.5}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},eo=class r extends vt{constructor(e=new fl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new Me,h=new I,u=[],d=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,h);let x=a.normals[f],v=a.binormals[f];for(let _=0;_<=i;_++){let S=_/i*Math.PI*2,A=Math.sin(S),P=-Math.cos(S);l.x=P*x.x+A*v.x,l.y=P*x.y+A*v.y,l.z=P*x.z+A*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let x=0;x<=i;x++)c.x=f/t,c.y=x/i,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let x=1;x<=i;x++){let v=(i+1)*(f-1)+(x-1),_=(i+1)*f+(x-1),S=(i+1)*f+x,A=(i+1)*(f-1)+x;m.push(v,_,A),m.push(_,S,A)}})()})(),this.setIndex(m),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Zc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},th=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,s=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),x=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,x),Jf(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Jf(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new He(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Jf(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var vv=Object.freeze({__proto__:null,BoxGeometry:br,CapsuleGeometry:Hc,CircleGeometry:qa,ConeGeometry:Ya,CylinderGeometry:zs,DodecahedronGeometry:Wc,EdgesGeometry:jc,ExtrudeGeometry:Sr,IcosahedronGeometry:Vi,LatheGeometry:$a,OctahedronGeometry:Qa,PlaneGeometry:Qn,PolyhedronGeometry:Qr,RingGeometry:Jc,ShapeGeometry:$c,SphereGeometry:es,TetrahedronGeometry:Qc,TorusGeometry:Bn,TorusKnotGeometry:eh,TubeGeometry:eo,WireframeGeometry:th});var ci=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yl=class extends mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ts=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nh=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pc(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function W0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function j0(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function $f(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function ig(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Tr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends Tr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hu:s=e,o=2*t-n;break;case Wu:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hu:a=e,l=2*n-t;break;case Wu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),g=m*m,f=g*m,x=-d*f+2*d*g-d*m,v=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-p)*f+(1.5+p)*g+.5*m,S=p*f-p*g;for(let A=0;A!==o;++A)s[A]=x*a[h+A]+v*a[c+A]+_*a[l+A]+S*a[u+A];return s}},sh=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ah=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pc(t,this.TimeBufferType),this.values=Pc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pc(e.times,Array),values:Pc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&W0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};On.prototype.ValueTypeName="",On.prototype.TimeBufferType=Float32Array,On.prototype.ValueBufferType=Float32Array,On.prototype.DefaultInterpolation=Ls;var xr=class extends On{constructor(e,t,n){super(e,t,n)}};xr.prototype.ValueTypeName="bool",xr.prototype.ValueBufferType=Array,xr.prototype.DefaultInterpolation=Is,xr.prototype.InterpolantFactoryMethodLinear=void 0,xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};Ml.prototype.ValueTypeName="color";var Hi=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};Hi.prototype.ValueTypeName="number";var oh=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Wi=class extends On{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion",Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends On{constructor(e,t,n){super(e,t,n)}};vr.prototype.ValueTypeName="string",vr.prototype.ValueBufferType=Array,vr.prototype.DefaultInterpolation=Is,vr.prototype.InterpolantFactoryMethodLinear=void 0,vr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends On{constructor(e,t,n,i){super(e,t,n,i)}};ji.prototype.ValueTypeName="vector";var bl=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(X0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(On.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=j0(l);l=$f(l,1,h),c=$f(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Hi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,m){if(d.length!==0){let g=[],f=[];ig(d,g,f,p),g.length!==0&&m.push(new h(u,g,f))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let m=0;m<u[p].morphTargets.length;m++)d[u[p].morphTargets[m]]=-1;for(let m in d){let g=[],f=[];for(let x=0;x!==u[p].morphTargets.length;++x){let v=u[p];g.push(v.time),f.push(v.morphTarget===m?1:0)}i.push(new Hi(".morphTargetInfluence["+m+"]",g,f))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(ji,d+".position",u,"pos",i),n(Wi,d+".quaternion",u,"rot",i),n(ji,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function X0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return Ml;case"quaternion":return Wi;case"bool":case"boolean":return xr;case"string":return vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];ig(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var zi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},lh=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rg=new lh,Xi=class{constructor(e){this.manager=e!==void 0?e:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr={},Ju=class extends Error{constructor(e,t){super(e),this.response=t}},to=class extends Xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=zi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(gr[e]!==void 0)return void gr[e].push({onLoad:t,onProgress:n,onError:i});gr[e]=[],gr[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=gr[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,g=0,f=new ReadableStream({start(x){(function v(){u.read().then(({done:_,value:S})=>{if(_)x.close();else{g+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:p});for(let P=0,z=h.length;P<z;P++){let H=h[P];H.onProgress&&H.onProgress(A)}x.enqueue(S),v()}},_=>{x.error(_)})})()}});return new Response(f)}throw new Ju(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{zi.add(`file:${e}`,c);let h=gr[e];delete gr[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=gr[e];if(h===void 0)throw this.manager.itemError(e),c;delete gr[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ua=new WeakMap,ch=class extends Xi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Ua.get(a);u===void 0&&(u=[],Ua.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ba("img");function l(){h(),t&&t(this);let u=Ua.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ua.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),zi.remove(`image:${e}`);let d=Ua.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}Ua.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var ns=class extends Xi{constructor(e){super(e)}load(e,t,n,i){let s=new rn,a=new ch(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Gs=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sl=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fu=new Xe,Qf=new I,em=new I,Tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qf),em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(em),t.updateMatrixWorld(),Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$u=class extends Tl{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Ps*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wl=class extends Gs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tm=new Xe,Wo=new I,Bu=new I,Qu=class extends Tl{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wo),Bu.copy(n.position),Bu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bu),n.updateMatrixWorld(),i.makeTranslation(-Wo.x,-Wo.y,-Wo.z),tm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tm,n.coordinateSystem,n.reversedDepth)}},Vs=class extends Gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qi=class extends Ga{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=class extends Tl{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zu=new WeakMap,El=class extends Xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=zi.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(c=>{if(zu.has(a)!==!0)return t&&t(c),s.manager.itemEnd(e),c;i&&i(zu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),zu.set(l,c),zi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _v=new Xe,yv=new Xe,Mv=new Xe;var hh=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bv=new I,Sv=new yn,Tv=new I,wv=new I,Ev=new I;var Av=new I,Rv=new yn,Cv=new I,Iv=new I;var Xd="\\[\\]\\.:\\/",q0=new RegExp("["+Xd+"]","g"),ku="[^"+Xd+"]",Y0="[^"+Xd.replace("\\.","")+"]",Z0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ku)+/(WCOD+)?/.source.replace("WCOD",Y0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku)+"$"),K0=["material","materials","bones","map"],It=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(e){let t=Z0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);K0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=class{constructor(r,e,t){let n=t||It.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray],It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var Pv=new Xe;var Dv=new Me;var Nv=new I,Uv=new I,Ov=new I,Fv=new I,Bv=new I,zv=new I,kv=new I;var Gv=new I;var Vv=new I,Hv=new Xe,Wv=new Xe;var jv=new I,Xv=new ke,qv=new ke;var Yv=new I,Zv=new I,Kv=new I;var Jv=new I,$v=new Ga;var Qv=new Cn;var e_=new I;function qd(r,e,t,n){let i=(function(s){switch(s){case hi:case sd:return{byteLength:1,components:1};case so:case ad:case ao:return{byteLength:2,components:1};case bh:case Sh:return{byteLength:2,components:4};case js:case Mh:case ui:return{byteLength:4,components:1};case od:case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case Th:case wh:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case di:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rg(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function $0(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var dt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Pe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ki={basic:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Mn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Mn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Mn([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Mn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Mn([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Mn([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Mn([Pe.common,Pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Mn([Pe.lights,Pe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ki.physical={uniforms:Mn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ih={r:0,b:0,g:0},Ys=new Ln,Q0=new Xe;function ex(r,e,t,n,i,s,a){let o=new ke(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function m(f){let x=f.isScene===!0?f.background:null;return x&&x.isTexture&&(x=(f.backgroundBlurriness>0?t:e).get(x)),x}function g(f,x){f.getRGB(Ih,Wd(r)),n.buffers.color.setClear(Ih.r,Ih.g,Ih.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),h=x,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){let x=!1,v=m(f);v===null?g(o,h):v&&v.isColor&&(g(v,1),x=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,x){let v=m(x);v&&(v.isCubeTexture||v.mapping===Il)?(c===void 0&&(c=new bt(new br(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:qs(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ys.copy(x.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(Ys)),c.material.toneMapped=gt.getTransfer(v.colorSpace)!==wt,u===v&&d===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new bt(new Qn(2,2),new Jn({name:"BackgroundMaterial",uniforms:qs(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=gt.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function tx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(x){return r.bindVertexArray(x)}function l(x){return r.deleteVertexArray(x)}function c(x){let v=[],_=[],S=[];for(let A=0;A<t;A++)v[A]=0,_[A]=0,S[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:_,attributeDivisors:S,object:x,attributes:{},index:null}}function h(){let x=s.newAttributes;for(let v=0,_=x.length;v<_;v++)x[v]=0}function u(x){d(x,0)}function d(x,v){let _=s.newAttributes,S=s.enabledAttributes,A=s.attributeDivisors;_[x]=1,S[x]===0&&(r.enableVertexAttribArray(x),S[x]=1),A[x]!==v&&(r.vertexAttribDivisor(x,v),A[x]=v)}function p(){let x=s.newAttributes,v=s.enabledAttributes;for(let _=0,S=v.length;_<S;_++)v[_]!==x[_]&&(r.disableVertexAttribArray(_),v[_]=0)}function m(x,v,_,S,A,P,z){z===!0?r.vertexAttribIPointer(x,v,_,A,P):r.vertexAttribPointer(x,v,_,S,A,P)}function g(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(x,v,_,S,A){let P=!1,z=(function(H,V,J){let B=J.wireframe===!0,F=n[H.id];F===void 0&&(F={},n[H.id]=F);let ce=F[V.id];ce===void 0&&(ce={},F[V.id]=ce);let $=ce[B];return $===void 0&&($=c(r.createVertexArray()),ce[B]=$),$})(S,_,v);s!==z&&(s=z,o(s.object)),P=(function(H,V,J,B){let F=s.attributes,ce=V.attributes,$=0,le=J.getAttributes();for(let ne in le)if(le[ne].location>=0){let re=F[ne],Y=ce[ne];if(Y===void 0&&(ne==="instanceMatrix"&&H.instanceMatrix&&(Y=H.instanceMatrix),ne==="instanceColor"&&H.instanceColor&&(Y=H.instanceColor)),re===void 0||re.attribute!==Y||Y&&re.data!==Y.data)return!0;$++}return s.attributesNum!==$||s.index!==B})(x,S,_,A),P&&(function(H,V,J,B){let F={},ce=V.attributes,$=0,le=J.getAttributes();for(let ne in le)if(le[ne].location>=0){let re=ce[ne];re===void 0&&(ne==="instanceMatrix"&&H.instanceMatrix&&(re=H.instanceMatrix),ne==="instanceColor"&&H.instanceColor&&(re=H.instanceColor));let Y={};Y.attribute=re,re&&re.data&&(Y.data=re.data),F[ne]=Y,$++}s.attributes=F,s.attributesNum=$,s.index=B})(x,S,_,A),A!==null&&e.update(A,r.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,(function(H,V,J,B){h();let F=B.attributes,ce=J.getAttributes(),$=V.defaultAttributeValues;for(let le in ce){let ne=ce[le];if(ne.location>=0){let re=F[le];if(re===void 0&&(le==="instanceMatrix"&&H.instanceMatrix&&(re=H.instanceMatrix),le==="instanceColor"&&H.instanceColor&&(re=H.instanceColor)),re!==void 0){let Y=re.normalized,te=re.itemSize,ue=e.get(re);if(ue===void 0)continue;let be=ue.buffer,ge=ue.type,O=ue.bytesPerElement,X=ge===r.INT||ge===r.UNSIGNED_INT||re.gpuType===Mh;if(re.isInterleavedBufferAttribute){let L=re.data,E=L.stride,k=re.offset;if(L.isInstancedInterleavedBuffer){for(let b=0;b<ne.locationSize;b++)d(ne.location+b,L.meshPerAttribute);H.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let b=0;b<ne.locationSize;b++)u(ne.location+b);r.bindBuffer(r.ARRAY_BUFFER,be);for(let b=0;b<ne.locationSize;b++)m(ne.location+b,te/ne.locationSize,ge,Y,E*O,(k+te/ne.locationSize*b)*O,X)}else{if(re.isInstancedBufferAttribute){for(let L=0;L<ne.locationSize;L++)d(ne.location+L,re.meshPerAttribute);H.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let L=0;L<ne.locationSize;L++)u(ne.location+L);r.bindBuffer(r.ARRAY_BUFFER,be);for(let L=0;L<ne.locationSize;L++)m(ne.location+L,te/ne.locationSize,ge,Y,te*O,te/ne.locationSize*L*O,X)}}else if($!==void 0){let Y=$[le];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(ne.location,Y);break;case 3:r.vertexAttrib3fv(ne.location,Y);break;case 4:r.vertexAttrib4fv(ne.location,Y);break;default:r.vertexAttrib1fv(ne.location,Y)}}}}p()})(x,v,_,S),A!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let x in n){let v=n[x];for(let _ in v){let S=v[_];for(let A in S)l(S[A].object),delete S[A];delete v[_]}delete n[x]}},releaseStatesOfGeometry:function(x){if(n[x.id]===void 0)return;let v=n[x.id];for(let _ in v){let S=v[_];for(let A in S)l(S[A].object),delete S[A];delete v[_]}delete n[x.id]},releaseStatesOfProgram:function(x){for(let v in n){let _=n[v];if(_[x.id]===void 0)continue;let S=_[x.id];for(let A in S)l(S[A].object),delete S[A];delete _[x.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function nx(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function ix(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===di||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==hi&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ui&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function rx(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Yn,o=new ot,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=d+4*m,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,_=d;v!==m;++v,_+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=s?0:n,v=4*x,_=f.clippingState||null;l.value=_,_=c(p,u,v,d);for(let S=0;S!==v;++S)_[S]=t[S];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}}}function sx(r){let e=new WeakMap;function t(i,s){return s===vh?i.mapping=io:s===_h&&(i.mapping=Hs),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===vh||s===_h){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new zc(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var sg=[.125,.215,.35,.446,.526,.582],Nl=20,Yd=new qi,ag=new ke,Zd=null,Kd=0,Jd=0,$d=!1,Ks=(1+Math.sqrt(5))/2,co=1/Ks,og=[new I(-Ks,co,0),new I(Ks,co,0),new I(-co,0,Ks),new I(co,0,Ks),new I(0,Ks,-co),new I(0,Ks,co),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ax=new I,Dh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=ax}=s;Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zd,Kd,Jd),this._renderer.xr.enabled=$d,e.scissorTest=!1,Lh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===io||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ao,format:di,colorSpace:fn,depthBuffer:!1},i=lg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lg(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+sg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=sg[d-a+4-1]:d===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,x=1+g,v=[f,f,x,f,x,x,f,f,x,x,f,x],_=6,S=6,A=3,P=2,z=1,H=new Float32Array(A*S*_),V=new Float32Array(P*S*_),J=new Float32Array(z*S*_);for(let F=0;F<_;F++){let ce=F%3*2/3-1,$=F>2?0:-1,le=[ce,$,0,ce+2/3,$,0,ce+2/3,$+1,0,ce,$,0,ce+2/3,$+1,0,ce,$+1,0];H.set(le,A*S*F),V.set(v,P*S*F);let ne=[F,F,F,F,F,F];J.set(ne,z*S*F)}let B=new vt;B.setAttribute("position",new Ut(H,A)),B.setAttribute("uv",new Ut(V,P)),B.setAttribute("faceIndex",new Ut(J,z)),o.push(B),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Nl),h=new I(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Nl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:lp(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Yd)}_sceneToCubeUV(e,t,n,i,s){let a=new Jt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(ag),c.toneMapping=Er,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null));let d=new un({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),p=new bt(new br,d),m=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,m=!0):(d.color.copy(ag),m=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[f],s.y,s.z)):x===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[f]));let v=this._cubeSize;Lh(i,x*v,f>2?v:0,v,v),c.setRenderTarget(i),m&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===io||e.mapping===Hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cg());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Lh(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Yd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=og[(i-s-1)%og.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new bt(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,g=isFinite(s)?1+Math.floor(3*m):Nl;g>Nl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],x=0;for(let S=0;S<Nl;++S){let A=S/m,P=Math.exp(-A*A/2);f.push(P),S===0?x+=P:S<g&&(x+=2*P)}for(let S=0;S<f.length;S++)f[S]=f[S]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let _=this._sizeLods[i];Lh(t,3*_*(i>v-4?i-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Yd)}};function lg(r,e,t){let n=new li(r,e,t);return n.texture.mapping=Il,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lh(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function cg(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lp(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function hg(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function lp(){return`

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
	`}function ox(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===vh||s===_h,o=s===io||s===Hs;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Dh(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Dh(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function lx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&za("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cx(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,x=g.length;f<x;f+=3){let v=g[f+0],_=g[f+1],S=g[f+2];c.push(v,_,_,S,S,v)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,x=g.length/3-1;f<x;f+=3){let v=f+0,_=f+1,S=f+2;c.push(v,_,_,S,S,v)}}}let p=new(Hd(c)?el:Qo)(c,1);p.version=d;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function hx(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function ux(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function dx(r,e,t){let n=new WeakMap,i=new Mt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let H=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*S*4*h),P=new Jo(A,_,S,h);P.type=ui,P.needsUpdate=!0;let z=4*v;for(let V=0;V<h;V++){let J=g[V],B=f[V],F=x[V],ce=_*S*4*V;for(let $=0;$<J.count;$++){let le=$*z;d===!0&&(i.fromBufferAttribute(J,$),A[ce+le+0]=i.x,A[ce+le+1]=i.y,A[ce+le+2]=i.z,A[ce+le+3]=0),p===!0&&(i.fromBufferAttribute(B,$),A[ce+le+4]=i.x,A[ce+le+5]=i.y,A[ce+le+6]=i.z,A[ce+le+7]=0),m===!0&&(i.fromBufferAttribute(F,$),A[ce+le+8]=i.x,A[ce+le+9]=i.y,A[ce+le+10]=i.z,A[ce+le+11]=F.itemSize===4?i.w:1)}}u={count:h,texture:P,size:new Me(_,S)},n.set(a,u),a.addEventListener("dispose",H)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function px(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Cg=new rn,ug=new Bs(1,1),Ig=new Jo,Lg=new Fc,Pg=new tl,dg=[],pg=[],fg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function uo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=dg[i];if(s===void 0&&(s=new Float32Array(i),dg[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function sn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function an(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Uh(r,e){let t=pg[e];t===void 0&&(t=new Int32Array(e),pg[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function fx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function mx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2fv(this.addr,e),an(t,e)}}function gx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;r.uniform3fv(this.addr,e),an(t,e)}}function xx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4fv(this.addr,e),an(t,e)}}function vx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;gg.set(n),r.uniformMatrix2fv(this.addr,!1,gg),an(t,n)}}function _x(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;mg.set(n),r.uniformMatrix3fv(this.addr,!1,mg),an(t,n)}}function yx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;fg.set(n),r.uniformMatrix4fv(this.addr,!1,fg),an(t,n)}}function Mx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function bx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2iv(this.addr,e),an(t,e)}}function Sx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;r.uniform3iv(this.addr,e),an(t,e)}}function Tx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4iv(this.addr,e),an(t,e)}}function wx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ex(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2uiv(this.addr,e),an(t,e)}}function Ax(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;r.uniform3uiv(this.addr,e),an(t,e)}}function Rx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4uiv(this.addr,e),an(t,e)}}function Cx(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(ug.compareFunction=kd,s=ug):s=Cg,t.setTexture2D(e||s,i)}function Ix(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lg,i)}function Lx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pg,i)}function Px(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ig,i)}function Dx(r,e){r.uniform1fv(this.addr,e)}function Nx(r,e){let t=uo(e,this.size,2);r.uniform2fv(this.addr,t)}function Ux(r,e){let t=uo(e,this.size,3);r.uniform3fv(this.addr,t)}function Ox(r,e){let t=uo(e,this.size,4);r.uniform4fv(this.addr,t)}function Fx(r,e){let t=uo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Bx(r,e){let t=uo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function zx(r,e){let t=uo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function kx(r,e){r.uniform1iv(this.addr,e)}function Gx(r,e){r.uniform2iv(this.addr,e)}function Vx(r,e){r.uniform3iv(this.addr,e)}function Hx(r,e){r.uniform4iv(this.addr,e)}function Wx(r,e){r.uniform1uiv(this.addr,e)}function jx(r,e){r.uniform2uiv(this.addr,e)}function Xx(r,e){r.uniform3uiv(this.addr,e)}function qx(r,e){r.uniform4uiv(this.addr,e)}function Yx(r,e,t){let n=this.cache,i=e.length,s=Uh(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Cg,s[a])}function Zx(r,e,t){let n=this.cache,i=e.length,s=Uh(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Lg,s[a])}function Kx(r,e,t){let n=this.cache,i=e.length,s=Uh(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Pg,s[a])}function Jx(r,e,t){let n=this.cache,i=e.length,s=Uh(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ig,s[a])}var ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return fx;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Tx;case 5125:return wx;case 36294:return Ex;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Px}})(t.type)}},tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Ox;case 35674:return Fx;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return jx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}})(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function xg(r,e){r.seq.push(e),r.map[e.id]=e}function $x(r,e,t){let n=r.name,i=n.length;for(Qd.lastIndex=0;;){let s=Qd.exec(n),a=Qd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){xg(t,c===void 0?new ep(o,r,e):new tp(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new np(o),xg(t,h)),t=h}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);$x(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function vg(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Qx=0,_g=new ot;function yg(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function e1(r,e){let t=(function(n){gt._getMatrix(_g,gt.workingColorSpace,n);let i=`mat3( ${_g.elements.map(s=>s.toFixed(4))} )`;switch(gt.getTransfer(n)){case Zo:return[i,"LinearTransferOETF"];case wt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t1(r,e){let t;switch(e){case Rm:t="Linear";break;case Cm:t="Reinhard";break;case Im:t="Cineon";break;case Lm:t="ACESFilmic";break;case Dm:t="AgX";break;case Nm:t="Neutral";break;case Pm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ph=new I;function n1(){return gt.getLuminanceCoefficients(Ph),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ph.x.toFixed(4)}, ${Ph.y.toFixed(4)}, ${Ph.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ul(r){return r!==""}function Mg(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(r){return r.replace(i1,s1)}var r1=new Map;function s1(r,e){let t=dt[e];if(t===void 0){let n=r1.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ip(t)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(r){return r.replace(a1,o1)}function o1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Tg(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function l1(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(B){let F="SHADOWMAP_TYPE_BASIC";return B.shadowMapType===Al?F="SHADOWMAP_TYPE_PCF":B.shadowMapType===rm?F="SHADOWMAP_TYPE_PCF_SOFT":B.shadowMapType===Yi&&(F="SHADOWMAP_TYPE_VSM"),F})(t),c=(function(B){let F="ENVMAP_TYPE_CUBE";if(B.envMap)switch(B.envMapMode){case io:case Hs:F="ENVMAP_TYPE_CUBE";break;case Il:F="ENVMAP_TYPE_CUBE_UV"}return F})(t),h=(function(B){let F="ENVMAP_MODE_REFLECTION";return B.envMap&&B.envMapMode===Hs&&(F="ENVMAP_MODE_REFRACTION"),F})(t),u=(function(B){let F="ENVMAP_BLENDING_NONE";if(B.envMap)switch(B.combine){case wm:F="ENVMAP_BLENDING_MULTIPLY";break;case Em:F="ENVMAP_BLENDING_MIX";break;case Am:F="ENVMAP_BLENDING_ADD"}return F})(t),d=(function(B){let F=B.envMapCubeUVHeight;if(F===null)return null;let ce=Math.log2(F)-2,$=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,ce),112)),texelHeight:$,maxMip:ce}})(t),p=(function(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)})(t),m=(function(B){let F=[];for(let ce in B){let $=B[ce];$!==!1&&F.push("#define "+ce+" "+$)}return F.join(`
`)})(s),g=i.createProgram(),f,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ul).join(`
`),f.length>0&&(f+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ul).join(`
`),x.length>0&&(x+=`
`)):(f=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),x=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?dt.tonemapping_pars_fragment:"",t.toneMapping!==Er?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ul).join(`
`)),a=ip(a),a=Mg(a,t),a=bg(a,t),o=ip(o),o=Mg(o,t),o=bg(o,t),a=Sg(a),o=Sg(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["#define varying in",t.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=v+f+a,S=v+x+o,A=vg(i,i.VERTEX_SHADER,_),P=vg(i,i.FRAGMENT_SHADER,S);function z(B){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(g)||"",ce=i.getShaderInfoLog(A)||"",$=i.getShaderInfoLog(P)||"",le=F.trim(),ne=ce.trim(),re=$.trim(),Y=!0,te=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,A,P);else{let ue=yg(i,A,"vertex"),be=yg(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+le+`
`+ue+`
`+be)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):ne!==""&&re!==""||(te=!1);te&&(B.diagnostics={runnable:Y,programLog:le,vertexShader:{log:ne,prefix:f},fragmentShader:{log:re,prefix:x}})}i.deleteShader(A),i.deleteShader(P),H=new ho(i,g),V=(function(F,ce){let $={},le=F.getProgramParameter(ce,F.ACTIVE_ATTRIBUTES);for(let ne=0;ne<le;ne++){let re=F.getActiveAttrib(ce,ne),Y=re.name,te=1;re.type===F.FLOAT_MAT2&&(te=2),re.type===F.FLOAT_MAT3&&(te=3),re.type===F.FLOAT_MAT4&&(te=4),$[Y]={type:re.type,location:F.getAttribLocation(ce,Y),locationSize:te}}return $})(i,g)}let H,V;i.attachShader(g,A),i.attachShader(g,P),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return H===void 0&&z(this),H},this.getAttributes=function(){return V===void 0&&z(this),V};let J=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=i.getProgramParameter(g,37297)),J},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=P,this}var c1=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sp(e),t.set(e,n)),n}},sp=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};function h1(r,e,t,n,i,s,a){let o=new $o,l=new rp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,x,v,_,S){let A=_.fog,P=S.geometry,z=f.isMeshStandardMaterial?_.environment:null,H=(f.isMeshStandardMaterial?t:e).get(f.envMap||z),V=H&&H.mapping===Il?H.image.height:null,J=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let B=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,F=B!==void 0?B.length:0,ce,$,le,ne,re=0;if(P.morphAttributes.position!==void 0&&(re=1),P.morphAttributes.normal!==void 0&&(re=2),P.morphAttributes.color!==void 0&&(re=3),J){let Xt=Ki[J];ce=Xt.vertexShader,$=Xt.fragmentShader}else ce=f.vertexShader,$=f.fragmentShader,l.update(f),le=l.getVertexShaderID(f),ne=l.getFragmentShaderID(f);let Y=r.getRenderTarget(),te=r.state.buffers.depth.getReversed(),ue=S.isInstancedMesh===!0,be=S.isBatchedMesh===!0,ge=!!f.map,O=!!f.matcap,X=!!H,L=!!f.aoMap,E=!!f.lightMap,k=!!f.bumpMap,b=!!f.normalMap,M=!!f.displacementMap,N=!!f.emissiveMap,C=!!f.metalnessMap,y=!!f.roughnessMap,T=f.anisotropy>0,U=f.clearcoat>0,D=f.dispersion>0,ae=f.iridescence>0,K=f.sheen>0,Q=f.transmission>0,Te=T&&!!f.anisotropyMap,Re=U&&!!f.clearcoatMap,me=U&&!!f.clearcoatNormalMap,De=U&&!!f.clearcoatRoughnessMap,Ge=ae&&!!f.iridescenceMap,We=ae&&!!f.iridescenceThicknessMap,$e=K&&!!f.sheenColorMap,st=K&&!!f.sheenRoughnessMap,xt=!!f.specularMap,Ue=!!f.specularColorMap,qe=!!f.specularIntensityMap,ht=Q&&!!f.transmissionMap,Vt=Q&&!!f.thicknessMap,Ve=!!f.gradientMap,yt=!!f.alphaMap,pt=f.alphaTest>0,xn=!!f.alphaHash,xi=!!f.extensions,j=Er;f.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(j=r.toneMapping));let Ot={shaderID:J,shaderType:f.type,shaderName:f.name,vertexShader:ce,fragmentShader:$,defines:f.defines,customVertexShaderID:le,customFragmentShaderID:ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:be,batchingColor:be&&S._colorsTexture!==null,instancing:ue,instancingColor:ue&&S.instanceColor!==null,instancingMorph:ue&&S.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fn,alphaToCoverage:!!f.alphaToCoverage,map:ge,matcap:O,envMap:X,envMapMode:X&&H.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:E,bumpMap:k,normalMap:b,displacementMap:d&&M,emissiveMap:N,normalMapObjectSpace:b&&f.normalMapType===Gm,normalMapTangentSpace:b&&f.normalMapType===km,metalnessMap:C,roughnessMap:y,anisotropy:T,anisotropyMap:Te,clearcoat:U,clearcoatMap:Re,clearcoatNormalMap:me,clearcoatRoughnessMap:De,dispersion:D,iridescence:ae,iridescenceMap:Ge,iridescenceThicknessMap:We,sheen:K,sheenColorMap:$e,sheenRoughnessMap:st,specularMap:xt,specularColorMap:Ue,specularIntensityMap:qe,transmission:Q,transmissionMap:ht,thicknessMap:Vt,gradientMap:Ve,opaque:f.transparent===!1&&f.blending===Rl&&f.alphaToCoverage===!1,alphaMap:yt,alphaTest:pt,alphaHash:xn,combine:f.combine,mapUv:ge&&g(f.map.channel),aoMapUv:L&&g(f.aoMap.channel),lightMapUv:E&&g(f.lightMap.channel),bumpMapUv:k&&g(f.bumpMap.channel),normalMapUv:b&&g(f.normalMap.channel),displacementMapUv:M&&g(f.displacementMap.channel),emissiveMapUv:N&&g(f.emissiveMap.channel),metalnessMapUv:C&&g(f.metalnessMap.channel),roughnessMapUv:y&&g(f.roughnessMap.channel),anisotropyMapUv:Te&&g(f.anisotropyMap.channel),clearcoatMapUv:Re&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:me&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:We&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(f.sheenRoughnessMap.channel),specularMapUv:xt&&g(f.specularMap.channel),specularColorMapUv:Ue&&g(f.specularColorMap.channel),specularIntensityMapUv:qe&&g(f.specularIntensityMap.channel),transmissionMapUv:ht&&g(f.transmissionMap.channel),thicknessMapUv:Vt&&g(f.thicknessMap.channel),alphaMapUv:yt&&g(f.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(b||T),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!P.attributes.uv&&(ge||yt),fog:!!A,useFog:f.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:S.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:re,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:j,decodeVideoTexture:ge&&f.map.isVideoTexture===!0&&gt.getTransfer(f.map.colorSpace)===wt,decodeVideoTextureEmissive:N&&f.emissiveMap.isVideoTexture===!0&&gt.getTransfer(f.emissiveMap.colorSpace)===wt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===zt,flipSided:f.side===ei,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:xi&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xi&&f.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)x.push(v),x.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(x,f),(function(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)})(x,f),x.push(r.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=m[f.type],v;if(x){let _=Ki[x];v=$m.clone(_.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,x){let v;for(let _=0,S=h.length;_<S;_++){let A=h[_];if(A.cacheKey===x){v=A,++v.usedTimes;break}}return v===void 0&&(v=new l1(r,x,f,s),h.push(v)),v},releaseProgram:function(f){if(--f.usedTimes===0){let x=h.indexOf(f);h[x]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function u1(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function d1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function wg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Eg(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||d1),n.length>1&&n.sort(o||wg),i.length>1&&i.sort(o||wg)}}}function p1(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Eg,r.set(e,[i])):t>=n.length?(i=new Eg,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function f1(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ke};break;case"SpotLight":t={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new I,halfWidth:new I,halfHeight:new I}}return r[e.id]=t,t}}}var m1=0;function g1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function x1(r){let e=new f1,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new I);let i=new I,s=new Xe,a=new Xe;return{setup:function(o){let l=0,c=0,h=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let u=0,d=0,p=0,m=0,g=0,f=0,x=0,v=0,_=0,S=0,A=0;o.sort(g1);for(let z=0,H=o.length;z<H;z++){let V=o[z],J=V.color,B=V.intensity,F=V.distance,ce=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)l+=J.r*B,c+=J.g*B,h+=J.b*B;else if(V.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(V.sh.coefficients[$],B);A++}else if(V.isDirectionalLight){let $=e.get(V);if($.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let le=V.shadow,ne=t.get(V);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,n.directionalShadow[u]=ne,n.directionalShadowMap[u]=ce,n.directionalShadowMatrix[u]=V.shadow.matrix,f++}n.directional[u]=$,u++}else if(V.isSpotLight){let $=e.get(V);$.position.setFromMatrixPosition(V.matrixWorld),$.color.copy(J).multiplyScalar(B),$.distance=F,$.coneCos=Math.cos(V.angle),$.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),$.decay=V.decay,n.spot[p]=$;let le=V.shadow;if(V.map&&(n.spotLightMap[_]=V.map,_++,le.updateMatrices(V),V.castShadow&&S++),n.spotLightMatrix[p]=le.matrix,V.castShadow){let ne=t.get(V);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,n.spotShadow[p]=ne,n.spotShadowMap[p]=ce,v++}p++}else if(V.isRectAreaLight){let $=e.get(V);$.color.copy(J).multiplyScalar(B),$.halfWidth.set(.5*V.width,0,0),$.halfHeight.set(0,.5*V.height,0),n.rectArea[m]=$,m++}else if(V.isPointLight){let $=e.get(V);if($.color.copy(V.color).multiplyScalar(V.intensity),$.distance=V.distance,$.decay=V.decay,V.castShadow){let le=V.shadow,ne=t.get(V);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,ne.shadowCameraNear=le.camera.near,ne.shadowCameraFar=le.camera.far,n.pointShadow[d]=ne,n.pointShadowMap[d]=ce,n.pointShadowMatrix[d]=V.shadow.matrix,x++}n.point[d]=$,d++}else if(V.isHemisphereLight){let $=e.get(V);$.skyColor.copy(V.color).multiplyScalar(B),$.groundColor.copy(V.groundColor).multiplyScalar(B),n.hemi[g]=$,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let P=n.hash;P.directionalLength===u&&P.pointLength===d&&P.spotLength===p&&P.rectAreaLength===m&&P.hemiLength===g&&P.numDirectionalShadows===f&&P.numPointShadows===x&&P.numSpotShadows===v&&P.numSpotMaps===_&&P.numLightProbes===A||(n.directional.length=u,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+_-S,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,P.directionalLength=u,P.pointLength=d,P.spotLength=p,P.rectAreaLength=m,P.hemiLength=g,P.numDirectionalShadows=f,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=_,P.numLightProbes=A,n.version=m1++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let x=o[g];if(x.isDirectionalLight){let v=n.directional[c];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),c++}else if(x.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(.5*x.width,0,0),v.halfHeight.set(0,.5*x.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(x.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),p++}}},state:n}}function Ag(r){let e=new x1(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function v1(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Ag(r),e.set(t,[s])):n>=i.length?(s=new Ag(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function _1(r,e,t){let n=new Jr,i=new Me,s=new Me,a=new Mt,o=new nh({depthPacking:zm}),l=new ih,c={},h=t.maxTextureSize,u={[rs]:ei,[ei]:rs,[zt]:zt},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new bt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let x=this.type;function v(P,z){let H=e.update(g);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new li(i.x,i.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(z,null,H,d,g,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(z,null,H,p,g,null)}function _(P,z,H,V){let J=null,B=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)J=B;else if(J=H.isPointLight===!0?l:o,r.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){let F=J.uuid,ce=z.uuid,$=c[F];$===void 0&&($={},c[F]=$);let le=$[ce];le===void 0&&(le=J.clone(),$[ce]=le,z.addEventListener("dispose",A)),J=le}return J.visible=z.visible,J.wireframe=z.wireframe,J.side=V===Yi?z.shadowSide!==null?z.shadowSide:z.side:z.shadowSide!==null?z.shadowSide:u[z.side],J.alphaMap=z.alphaMap,J.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,J.map=z.map,J.clipShadows=z.clipShadows,J.clippingPlanes=z.clippingPlanes,J.clipIntersection=z.clipIntersection,J.displacementMap=z.displacementMap,J.displacementScale=z.displacementScale,J.displacementBias=z.displacementBias,J.wireframeLinewidth=z.wireframeLinewidth,J.linewidth=z.linewidth,H.isPointLight===!0&&J.isMeshDistanceMaterial===!0&&(r.properties.get(J).light=H),J}function S(P,z,H,V,J){if(P.visible===!1)return;if(P.layers.test(z.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&J===Yi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);let F=e.update(P),ce=P.material;if(Array.isArray(ce)){let $=F.groups;for(let le=0,ne=$.length;le<ne;le++){let re=$[le],Y=ce[re.materialIndex];if(Y&&Y.visible){let te=_(P,Y,V,J);P.onBeforeShadow(r,P,z,H,F,te,re),r.renderBufferDirect(H,null,F,te,P,re),P.onAfterShadow(r,P,z,H,F,te,re)}}}else if(ce.visible){let $=_(P,ce,V,J);P.onBeforeShadow(r,P,z,H,F,$,null),r.renderBufferDirect(H,null,F,$,P,null),P.onAfterShadow(r,P,z,H,F,$,null)}}let B=P.children;for(let F=0,ce=B.length;F<ce;F++)S(B[F],z,H,V,J)}function A(P){P.target.removeEventListener("dispose",A);for(let z in c){let H=c[z],V=P.target.uuid;V in H&&(H[V].dispose(),delete H[V])}}this.render=function(P,z,H){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;let V=r.getRenderTarget(),J=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),F=r.state;F.setBlending(ss),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let ce=x!==Yi&&this.type===Yi,$=x===Yi&&this.type!==Yi;for(let le=0,ne=P.length;le<ne;le++){let re=P[le],Y=re.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let te=Y.getFrameExtents();if(i.multiply(te),s.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/te.x),i.x=s.x*te.x,Y.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/te.y),i.y=s.y*te.y,Y.mapSize.y=s.y)),Y.map===null||ce===!0||$===!0){let be=this.type!==Yi?{minFilter:Kn,magFilter:Kn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new li(i.x,i.y,be),Y.map.texture.name=re.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let ue=Y.getViewportCount();for(let be=0;be<ue;be++){let ge=Y.getViewport(be);a.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),F.viewport(a),Y.updateMatrices(re,be),n=Y.getFrustum(),S(z,H,Y.camera,re,this.type)}Y.isPointLightShadow!==!0&&this.type===Yi&&v(Y,H),Y.needsUpdate=!1}x=this.type,f.needsUpdate=!1,r.setRenderTarget(V,J,B)}}var y1={[uh]:dh,[ph]:gh,[fh]:xh,[Cl]:mh,[dh]:uh,[gh]:ph,[xh]:fh,[mh]:Cl};function M1(r,e){let t=new function(){let y=!1,T=new Mt,U=null,D=new Mt(0,0,0,0);return{setMask:function(ae){U===ae||y||(r.colorMask(ae,ae,ae,ae),U=ae)},setLocked:function(ae){y=ae},setClear:function(ae,K,Q,Te,Re){Re===!0&&(ae*=Te,K*=Te,Q*=Te),T.set(ae,K,Q,Te),D.equals(T)===!1&&(r.clearColor(ae,K,Q,Te),D.copy(T))},reset:function(){y=!1,U=null,D.set(-1,0,0,0)}}},n=new function(){let y=!1,T=!1,U=null,D=null,ae=null;return{setReversed:function(K){if(T!==K){let Q=e.get("EXT_clip_control");K?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),T=K;let Te=ae;ae=null,this.setClear(Te)}},getReversed:function(){return T},setTest:function(K){K?X(r.DEPTH_TEST):L(r.DEPTH_TEST)},setMask:function(K){U===K||y||(r.depthMask(K),U=K)},setFunc:function(K){if(T&&(K=y1[K]),D!==K){switch(K){case uh:r.depthFunc(r.NEVER);break;case dh:r.depthFunc(r.ALWAYS);break;case ph:r.depthFunc(r.LESS);break;case Cl:r.depthFunc(r.LEQUAL);break;case fh:r.depthFunc(r.EQUAL);break;case mh:r.depthFunc(r.GEQUAL);break;case gh:r.depthFunc(r.GREATER);break;case xh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}D=K}},setLocked:function(K){y=K},setClear:function(K){ae!==K&&(T&&(K=1-K),r.clearDepth(K),ae=K)},reset:function(){y=!1,U=null,D=null,ae=null,T=!1}}},i=new function(){let y=!1,T=null,U=null,D=null,ae=null,K=null,Q=null,Te=null,Re=null;return{setTest:function(me){y||(me?X(r.STENCIL_TEST):L(r.STENCIL_TEST))},setMask:function(me){T===me||y||(r.stencilMask(me),T=me)},setFunc:function(me,De,Ge){U===me&&D===De&&ae===Ge||(r.stencilFunc(me,De,Ge),U=me,D=De,ae=Ge)},setOp:function(me,De,Ge){K===me&&Q===De&&Te===Ge||(r.stencilOp(me,De,Ge),K=me,Q=De,Te=Ge)},setLocked:function(me){y=me},setClear:function(me){Re!==me&&(r.clearStencil(me),Re=me)},reset:function(){y=!1,T=null,U=null,D=null,ae=null,K=null,Q=null,Te=null,Re=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,x=null,v=null,_=null,S=new ke(0,0,0),A=0,P=!1,z=null,H=null,V=null,J=null,B=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ce=!1,$=0,le=r.getParameter(r.VERSION);le.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(le)[1]),ce=$>=1):le.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),ce=$>=2);let ne=null,re={},Y=r.getParameter(r.SCISSOR_BOX),te=r.getParameter(r.VIEWPORT),ue=new Mt().fromArray(Y),be=new Mt().fromArray(te);function ge(y,T,U,D){let ae=new Uint8Array(4),K=r.createTexture();r.bindTexture(y,K),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Q=0;Q<U;Q++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(T,0,r.RGBA,1,1,D,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(T+Q,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return K}let O={};function X(y){o[y]!==!0&&(r.enable(y),o[y]=!0)}function L(y){o[y]!==!1&&(r.disable(y),o[y]=!1)}O[r.TEXTURE_2D]=ge(r.TEXTURE_2D,r.TEXTURE_2D,1),O[r.TEXTURE_CUBE_MAP]=ge(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[r.TEXTURE_2D_ARRAY]=ge(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),O[r.TEXTURE_3D]=ge(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),X(r.DEPTH_TEST),n.setFunc(Cl),M(!1),N(td),X(r.CULL_FACE),b(ss);let E={[no]:r.FUNC_ADD,[am]:r.FUNC_SUBTRACT,[om]:r.FUNC_REVERSE_SUBTRACT};E[lm]=r.MIN,E[cm]=r.MAX;let k={[hm]:r.ZERO,[um]:r.ONE,[dm]:r.SRC_COLOR,[fm]:r.SRC_ALPHA,[ym]:r.SRC_ALPHA_SATURATE,[vm]:r.DST_COLOR,[gm]:r.DST_ALPHA,[pm]:r.ONE_MINUS_SRC_COLOR,[mm]:r.ONE_MINUS_SRC_ALPHA,[_m]:r.ONE_MINUS_DST_COLOR,[xm]:r.ONE_MINUS_DST_ALPHA,[Mm]:r.CONSTANT_COLOR,[bm]:r.ONE_MINUS_CONSTANT_COLOR,[Sm]:r.CONSTANT_ALPHA,[Tm]:r.ONE_MINUS_CONSTANT_ALPHA};function b(y,T,U,D,ae,K,Q,Te,Re,me){if(y!==ss){if(d===!1&&(X(r.BLEND),d=!0),y===sm)ae=ae||T,K=K||U,Q=Q||D,T===m&&ae===x||(r.blendEquationSeparate(E[T],E[ae]),m=T,x=ae),U===g&&D===f&&K===v&&Q===_||(r.blendFuncSeparate(k[U],k[D],k[K],k[Q]),g=U,f=D,v=K,_=Q),Te.equals(S)!==!1&&Re===A||(r.blendColor(Te.r,Te.g,Te.b,Re),S.copy(Te),A=Re),p=y,P=!1;else if(y!==p||me!==P){if(m===no&&x===no||(r.blendEquation(r.FUNC_ADD),m=no,x=no),me)switch(y){case Rl:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case as:r.blendFunc(r.ONE,r.ONE);break;case nd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case id:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case Rl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case as:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case nd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}g=null,f=null,v=null,_=null,S.set(0,0,0),A=0,p=y,P=me}}else d===!0&&(L(r.BLEND),d=!1)}function M(y){z!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),z=y)}function N(y){y!==nm?(X(r.CULL_FACE),y!==H&&(y===td?r.cullFace(r.BACK):y===im?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):L(r.CULL_FACE),H=y}function C(y,T,U){y?(X(r.POLYGON_OFFSET_FILL),J===T&&B===U||(r.polygonOffset(T,U),J=T,B=U)):L(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:X,disable:L,bindFramebuffer:function(y,T){return l[y]!==T&&(r.bindFramebuffer(y,T),l[y]=T,y===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=T),y===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=T),!0)},drawBuffers:function(y,T){let U=h,D=!1;if(y){U=c.get(T),U===void 0&&(U=[],c.set(T,U));let ae=y.textures;if(U.length!==ae.length||U[0]!==r.COLOR_ATTACHMENT0){for(let K=0,Q=ae.length;K<Q;K++)U[K]=r.COLOR_ATTACHMENT0+K;U.length=ae.length,D=!0}}else U[0]!==r.BACK&&(U[0]=r.BACK,D=!0);D&&r.drawBuffers(U)},useProgram:function(y){return u!==y&&(r.useProgram(y),u=y,!0)},setBlending:b,setMaterial:function(y,T){y.side===zt?L(r.CULL_FACE):X(r.CULL_FACE);let U=y.side===ei;T&&(U=!U),M(U),y.blending===Rl&&y.transparent===!1?b(ss):b(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),n.setFunc(y.depthFunc),n.setTest(y.depthTest),n.setMask(y.depthWrite),t.setMask(y.colorWrite);let D=y.stencilWrite;i.setTest(D),D&&(i.setMask(y.stencilWriteMask),i.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),i.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),C(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?X(r.SAMPLE_ALPHA_TO_COVERAGE):L(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:M,setCullFace:N,setLineWidth:function(y){y!==V&&(ce&&r.lineWidth(y),V=y)},setPolygonOffset:C,setScissorTest:function(y){y?X(r.SCISSOR_TEST):L(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+F-1),ne!==y&&(r.activeTexture(y),ne=y)},bindTexture:function(y,T,U){U===void 0&&(U=ne===null?r.TEXTURE0+F-1:ne);let D=re[U];D===void 0&&(D={type:void 0,texture:void 0},re[U]=D),D.type===y&&D.texture===T||(ne!==U&&(r.activeTexture(U),ne=U),r.bindTexture(y,T||O[y]),D.type=y,D.texture=T)},unbindTexture:function(){let y=re[ne];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,T){let U=a.get(T);U===void 0&&(U=new WeakMap,a.set(T,U));let D=U.get(y);D===void 0&&(D=r.getUniformBlockIndex(T,y.name),U.set(y,D))},uniformBlockBinding:function(y,T){let U=a.get(T).get(y);s.get(T)!==U&&(r.uniformBlockBinding(T,U,y.__bindingPointIndex),s.set(T,U))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){ue.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),ue.copy(y))},viewport:function(y){be.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),be.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},ne=null,re={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,x=null,v=null,_=null,S=new ke(0,0,0),A=0,P=!1,z=null,H=null,V=null,J=null,B=null,ue.set(0,0,r.canvas.width,r.canvas.height),be.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function b1(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,M){return p?new OffscreenCanvas(b,M):Ba("canvas")}function g(b,M,N){let C=1,y=k(b);if((y.width>N||y.height>N)&&(C=N/Math.max(y.width,y.height)),C<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let T=Math.floor(C*y.width),U=Math.floor(C*y.height);u===void 0&&(u=m(T,U));let D=M?m(T,U):u;return D.width=T,D.height=U,D.getContext("2d").drawImage(b,0,0,T,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+T+"x"+U+")."),D}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),b}return b}function f(b){return b.generateMipmaps}function x(b){r.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(b,M,N,C,y=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let T=M;if(M===r.RED&&(N===r.FLOAT&&(T=r.R32F),N===r.HALF_FLOAT&&(T=r.R16F),N===r.UNSIGNED_BYTE&&(T=r.R8)),M===r.RED_INTEGER&&(N===r.UNSIGNED_BYTE&&(T=r.R8UI),N===r.UNSIGNED_SHORT&&(T=r.R16UI),N===r.UNSIGNED_INT&&(T=r.R32UI),N===r.BYTE&&(T=r.R8I),N===r.SHORT&&(T=r.R16I),N===r.INT&&(T=r.R32I)),M===r.RG&&(N===r.FLOAT&&(T=r.RG32F),N===r.HALF_FLOAT&&(T=r.RG16F),N===r.UNSIGNED_BYTE&&(T=r.RG8)),M===r.RG_INTEGER&&(N===r.UNSIGNED_BYTE&&(T=r.RG8UI),N===r.UNSIGNED_SHORT&&(T=r.RG16UI),N===r.UNSIGNED_INT&&(T=r.RG32UI),N===r.BYTE&&(T=r.RG8I),N===r.SHORT&&(T=r.RG16I),N===r.INT&&(T=r.RG32I)),M===r.RGB_INTEGER&&(N===r.UNSIGNED_BYTE&&(T=r.RGB8UI),N===r.UNSIGNED_SHORT&&(T=r.RGB16UI),N===r.UNSIGNED_INT&&(T=r.RGB32UI),N===r.BYTE&&(T=r.RGB8I),N===r.SHORT&&(T=r.RGB16I),N===r.INT&&(T=r.RGB32I)),M===r.RGBA_INTEGER&&(N===r.UNSIGNED_BYTE&&(T=r.RGBA8UI),N===r.UNSIGNED_SHORT&&(T=r.RGBA16UI),N===r.UNSIGNED_INT&&(T=r.RGBA32UI),N===r.BYTE&&(T=r.RGBA8I),N===r.SHORT&&(T=r.RGBA16I),N===r.INT&&(T=r.RGBA32I)),M===r.RGB&&(N===r.UNSIGNED_INT_5_9_9_9_REV&&(T=r.RGB9_E5),N===r.UNSIGNED_INT_10F_11F_11F_REV&&(T=r.R11F_G11F_B10F)),M===r.RGBA){let U=y?Zo:gt.getTransfer(C);N===r.FLOAT&&(T=r.RGBA32F),N===r.HALF_FLOAT&&(T=r.RGBA16F),N===r.UNSIGNED_BYTE&&(T=U===wt?r.SRGB8_ALPHA8:r.RGBA8),N===r.UNSIGNED_SHORT_4_4_4_4&&(T=r.RGBA4),N===r.UNSIGNED_SHORT_5_5_5_1&&(T=r.RGB5_A1)}return T!==r.R16F&&T!==r.R32F&&T!==r.RG16F&&T!==r.RG32F&&T!==r.RGBA16F&&T!==r.RGBA32F||e.get("EXT_color_buffer_float"),T}function S(b,M){let N;return b?M===null||M===js||M===oo?N=r.DEPTH24_STENCIL8:M===ui?N=r.DEPTH32F_STENCIL8:M===so&&(N=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===js||M===oo?N=r.DEPTH_COMPONENT24:M===ui?N=r.DEPTH_COMPONENT32F:M===so&&(N=r.DEPTH_COMPONENT16),N}function A(b,M){return f(b)===!0||b.isFramebufferTexture&&b.minFilter!==Kn&&b.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function P(b){let M=b.target;M.removeEventListener("dispose",P),(function(N){let C=n.get(N);if(C.__webglInit===void 0)return;let y=N.source,T=d.get(y);if(T){let U=T[C.__cacheKey];U.usedTimes--,U.usedTimes===0&&H(N),Object.keys(T).length===0&&d.delete(y)}n.remove(N)})(M),M.isVideoTexture&&h.delete(M)}function z(b){let M=b.target;M.removeEventListener("dispose",z),(function(N){let C=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(C.__webglFramebuffer[T]))for(let U=0;U<C.__webglFramebuffer[T].length;U++)r.deleteFramebuffer(C.__webglFramebuffer[T][U]);else r.deleteFramebuffer(C.__webglFramebuffer[T]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[T])}else{if(Array.isArray(C.__webglFramebuffer))for(let T=0;T<C.__webglFramebuffer.length;T++)r.deleteFramebuffer(C.__webglFramebuffer[T]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let T=0;T<C.__webglColorRenderbuffer.length;T++)C.__webglColorRenderbuffer[T]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[T]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let y=N.textures;for(let T=0,U=y.length;T<U;T++){let D=n.get(y[T]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(y[T])}n.remove(N)})(M)}function H(b){let M=n.get(b);r.deleteTexture(M.__webglTexture);let N=b.source;delete d.get(N)[M.__cacheKey],a.memory.textures--}let V=0;function J(b,M){let N=n.get(b);if(b.isVideoTexture&&(function(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())})(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let C=b.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(C.complete!==!1)return void re(N,b,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,N.__webglTexture,r.TEXTURE0+M)}let B={[ki]:r.REPEAT,[qr]:r.CLAMP_TO_EDGE,[Yr]:r.MIRRORED_REPEAT},F={[Kn]:r.NEAREST,[yh]:r.NEAREST_MIPMAP_NEAREST,[Ws]:r.NEAREST_MIPMAP_LINEAR,[Fn]:r.LINEAR,[ro]:r.LINEAR_MIPMAP_NEAREST,[Zi]:r.LINEAR_MIPMAP_LINEAR},ce={[Vm]:r.NEVER,[Ym]:r.ALWAYS,[Hm]:r.LESS,[kd]:r.LEQUAL,[Wm]:r.EQUAL,[qm]:r.GEQUAL,[jm]:r.GREATER,[Xm]:r.NOTEQUAL};function $(b,M){if(M.type!==ui||e.has("OES_texture_float_linear")!==!1||M.magFilter!==Fn&&M.magFilter!==ro&&M.magFilter!==Ws&&M.magFilter!==Zi&&M.minFilter!==Fn&&M.minFilter!==ro&&M.minFilter!==Ws&&M.minFilter!==Zi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,B[M.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,B[M.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,B[M.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,F[M.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,F[M.minFilter]),M.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kn||M.minFilter!==Ws&&M.minFilter!==Zi||M.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function le(b,M){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",P));let C=M.source,y=d.get(C);y===void 0&&(y={},d.set(C,y));let T=(function(U){let D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()})(M);if(T!==b.__cacheKey){y[T]===void 0&&(y[T]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,N=!0),y[T].usedTimes++;let U=y[b.__cacheKey];U!==void 0&&(y[b.__cacheKey].usedTimes--,U.usedTimes===0&&H(M)),b.__cacheKey=T,b.__webglTexture=y[T].texture}return N}function ne(b,M,N){return Math.floor(Math.floor(b/N)/M)}function re(b,M,N){let C=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(C=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(C=r.TEXTURE_3D);let y=le(b,M),T=M.source;t.bindTexture(C,b.__webglTexture,r.TEXTURE0+N);let U=n.get(T);if(T.version!==U.__version||y===!0){t.activeTexture(r.TEXTURE0+N);let D=gt.getPrimaries(gt.workingColorSpace),ae=M.colorSpace===Xs?null:gt.getPrimaries(M.colorSpace),K=M.colorSpace===Xs||D===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Q=g(M.image,!1,i.maxTextureSize);Q=E(M,Q);let Te=s.convert(M.format,M.colorSpace),Re=s.convert(M.type),me,De=_(M.internalFormat,Te,Re,M.colorSpace,M.isVideoTexture);$(C,M);let Ge=M.mipmaps,We=M.isVideoTexture!==!0,$e=U.__version===void 0||y===!0,st=T.dataReady,xt=A(M,Q);if(M.isDepthTexture)De=S(M.format===Pl,M.type),$e&&(We?t.texStorage2D(r.TEXTURE_2D,1,De,Q.width,Q.height):t.texImage2D(r.TEXTURE_2D,0,De,Q.width,Q.height,0,Te,Re,null));else if(M.isDataTexture)if(Ge.length>0){We&&$e&&t.texStorage2D(r.TEXTURE_2D,xt,De,Ge[0].width,Ge[0].height);for(let Ue=0,qe=Ge.length;Ue<qe;Ue++)me=Ge[Ue],We?st&&t.texSubImage2D(r.TEXTURE_2D,Ue,0,0,me.width,me.height,Te,Re,me.data):t.texImage2D(r.TEXTURE_2D,Ue,De,me.width,me.height,0,Te,Re,me.data);M.generateMipmaps=!1}else We?($e&&t.texStorage2D(r.TEXTURE_2D,xt,De,Q.width,Q.height),st&&(function(Ue,qe,ht,Vt){let Ve=Ue.updateRanges;if(Ve.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,qe.width,qe.height,ht,Vt,qe.data);else{Ve.sort((j,Ot)=>j.start-Ot.start);let yt=0;for(let j=1;j<Ve.length;j++){let Ot=Ve[yt],Xt=Ve[j],Dt=Ot.start+Ot.count,Ri=ne(Xt.start,qe.width,4),rr=ne(Ot.start,qe.width,4);Xt.start<=Dt+1&&Ri===rr&&ne(Xt.start+Xt.count-1,qe.width,4)===Ri?Ot.count=Math.max(Ot.count,Xt.start+Xt.count-Ot.start):(++yt,Ve[yt]=Xt)}Ve.length=yt+1;let pt=r.getParameter(r.UNPACK_ROW_LENGTH),xn=r.getParameter(r.UNPACK_SKIP_PIXELS),xi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,qe.width);for(let j=0,Ot=Ve.length;j<Ot;j++){let Xt=Ve[j],Dt=Math.floor(Xt.start/4),Ri=Math.ceil(Xt.count/4),rr=Dt%qe.width,us=Math.floor(Dt/qe.width),ds=Ri;r.pixelStorei(r.UNPACK_SKIP_PIXELS,rr),r.pixelStorei(r.UNPACK_SKIP_ROWS,us),t.texSubImage2D(r.TEXTURE_2D,0,rr,us,ds,1,ht,Vt,qe.data)}Ue.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,pt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,xn),r.pixelStorei(r.UNPACK_SKIP_ROWS,xi)}})(M,Q,Te,Re)):t.texImage2D(r.TEXTURE_2D,0,De,Q.width,Q.height,0,Te,Re,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){We&&$e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xt,De,Ge[0].width,Ge[0].height,Q.depth);for(let Ue=0,qe=Ge.length;Ue<qe;Ue++)if(me=Ge[Ue],M.format!==di)if(Te!==null)if(We){if(st)if(M.layerUpdates.size>0){let ht=qd(me.width,me.height,M.format,M.type);for(let Vt of M.layerUpdates){let Ve=me.data.subarray(Vt*ht/me.data.BYTES_PER_ELEMENT,(Vt+1)*ht/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ue,0,0,Vt,me.width,me.height,1,Te,Ve)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ue,0,0,0,me.width,me.height,Q.depth,Te,me.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ue,De,me.width,me.height,Q.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?st&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ue,0,0,0,me.width,me.height,Q.depth,Te,Re,me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ue,De,me.width,me.height,Q.depth,0,Te,Re,me.data)}else{We&&$e&&t.texStorage2D(r.TEXTURE_2D,xt,De,Ge[0].width,Ge[0].height);for(let Ue=0,qe=Ge.length;Ue<qe;Ue++)me=Ge[Ue],M.format!==di?Te!==null?We?st&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ue,0,0,me.width,me.height,Te,me.data):t.compressedTexImage2D(r.TEXTURE_2D,Ue,De,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?st&&t.texSubImage2D(r.TEXTURE_2D,Ue,0,0,me.width,me.height,Te,Re,me.data):t.texImage2D(r.TEXTURE_2D,Ue,De,me.width,me.height,0,Te,Re,me.data)}else if(M.isDataArrayTexture)if(We){if($e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xt,De,Q.width,Q.height,Q.depth),st)if(M.layerUpdates.size>0){let Ue=qd(Q.width,Q.height,M.format,M.type);for(let qe of M.layerUpdates){let ht=Q.data.subarray(qe*Ue/Q.data.BYTES_PER_ELEMENT,(qe+1)*Ue/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,qe,Q.width,Q.height,1,Te,Re,ht)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Te,Re,Q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,De,Q.width,Q.height,Q.depth,0,Te,Re,Q.data);else if(M.isData3DTexture)We?($e&&t.texStorage3D(r.TEXTURE_3D,xt,De,Q.width,Q.height,Q.depth),st&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Te,Re,Q.data)):t.texImage3D(r.TEXTURE_3D,0,De,Q.width,Q.height,Q.depth,0,Te,Re,Q.data);else if(M.isFramebufferTexture){if($e)if(We)t.texStorage2D(r.TEXTURE_2D,xt,De,Q.width,Q.height);else{let Ue=Q.width,qe=Q.height;for(let ht=0;ht<xt;ht++)t.texImage2D(r.TEXTURE_2D,ht,De,Ue,qe,0,Te,Re,null),Ue>>=1,qe>>=1}}else if(Ge.length>0){if(We&&$e){let Ue=k(Ge[0]);t.texStorage2D(r.TEXTURE_2D,xt,De,Ue.width,Ue.height)}for(let Ue=0,qe=Ge.length;Ue<qe;Ue++)me=Ge[Ue],We?st&&t.texSubImage2D(r.TEXTURE_2D,Ue,0,0,Te,Re,me):t.texImage2D(r.TEXTURE_2D,Ue,De,Te,Re,me);M.generateMipmaps=!1}else if(We){if($e){let Ue=k(Q);t.texStorage2D(r.TEXTURE_2D,xt,De,Ue.width,Ue.height)}st&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te,Re,Q)}else t.texImage2D(r.TEXTURE_2D,0,De,Te,Re,Q);f(M)&&x(C),U.__version=T.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Y(b,M,N,C,y,T){let U=s.convert(N.format,N.colorSpace),D=s.convert(N.type),ae=_(N.internalFormat,U,D,N.colorSpace),K=n.get(M),Q=n.get(N);if(Q.__renderTarget=M,!K.__hasExternalTextures){let Te=Math.max(1,M.width>>T),Re=Math.max(1,M.height>>T);y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?t.texImage3D(y,T,ae,Te,Re,M.depth,0,U,D,null):t.texImage2D(y,T,ae,Te,Re,0,U,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),L(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,C,y,Q.__webglTexture,0,X(M)):(y===r.TEXTURE_2D||y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,C,y,Q.__webglTexture,T),t.bindFramebuffer(r.FRAMEBUFFER,null)}function te(b,M,N){if(r.bindRenderbuffer(r.RENDERBUFFER,b),M.depthBuffer){let C=M.depthTexture,y=C&&C.isDepthTexture?C.type:null,T=S(M.stencilBuffer,y),U=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=X(M);L(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,D,T,M.width,M.height):N?r.renderbufferStorageMultisample(r.RENDERBUFFER,D,T,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,T,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,b)}else{let C=M.textures;for(let y=0;y<C.length;y++){let T=C[y],U=s.convert(T.format,T.colorSpace),D=s.convert(T.type),ae=_(T.internalFormat,U,D,T.colorSpace),K=X(M);N&&L(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,K,ae,M.width,M.height):L(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,K,ae,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ae,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ue(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,b),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(M.depthTexture);N.__renderTarget=M,N.__webglTexture&&M.depthTexture.image.width===M.width&&M.depthTexture.image.height===M.height||(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let C=N.__webglTexture,y=X(M);if(M.depthTexture.format===Ll)L(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0);else{if(M.depthTexture.format!==Pl)throw new Error("Unknown depthTexture format");L(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0)}}function be(b){let M=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){let C=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),C){let y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,C.removeEventListener("dispose",y)};C.addEventListener("dispose",y),M.__depthDisposeCallback=y}M.__boundDepthTexture=C}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let C=b.texture.mipmaps;C&&C.length>0?ue(M.__webglFramebuffer[0],b):ue(M.__webglFramebuffer,b)}else if(N){M.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[C]),M.__webglDepthbuffer[C]===void 0)M.__webglDepthbuffer[C]=r.createRenderbuffer(),te(M.__webglDepthbuffer[C],b,!1);else{let y=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=M.__webglDepthbuffer[C];r.bindRenderbuffer(r.RENDERBUFFER,T),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,T)}}else{let C=b.texture.mipmaps;if(C&&C.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),te(M.__webglDepthbuffer,b,!1);else{let y=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,T),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,T)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ge=[],O=[];function X(b){return Math.min(i.maxSamples,b.samples)}function L(b){let M=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function E(b,M){let N=b.colorSpace,C=b.format,y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==fn&&N!==Xs&&(gt.getTransfer(N)===wt?C===di&&y===hi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function k(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=function(){let b=V;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),V+=1,b},this.resetTextureUnits=function(){V=0},this.setTexture2D=J,this.setTexture2DArray=function(b,M){let N=n.get(b);b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version?re(N,b,M):t.bindTexture(r.TEXTURE_2D_ARRAY,N.__webglTexture,r.TEXTURE0+M)},this.setTexture3D=function(b,M){let N=n.get(b);b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version?re(N,b,M):t.bindTexture(r.TEXTURE_3D,N.__webglTexture,r.TEXTURE0+M)},this.setTextureCube=function(b,M){let N=n.get(b);b.version>0&&N.__version!==b.version?(function(C,y,T){if(y.image.length!==6)return;let U=le(C,y),D=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+T);let ae=n.get(D);if(D.version!==ae.__version||U===!0){t.activeTexture(r.TEXTURE0+T);let K=gt.getPrimaries(gt.workingColorSpace),Q=y.colorSpace===Xs?null:gt.getPrimaries(y.colorSpace),Te=y.colorSpace===Xs||K===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,me=y.image[0]&&y.image[0].isDataTexture,De=[];for(let Ve=0;Ve<6;Ve++)De[Ve]=Re||me?me?y.image[Ve].image:y.image[Ve]:g(y.image[Ve],!0,i.maxCubemapSize),De[Ve]=E(y,De[Ve]);let Ge=De[0],We=s.convert(y.format,y.colorSpace),$e=s.convert(y.type),st=_(y.internalFormat,We,$e,y.colorSpace),xt=y.isVideoTexture!==!0,Ue=ae.__version===void 0||U===!0,qe=D.dataReady,ht,Vt=A(y,Ge);if($(r.TEXTURE_CUBE_MAP,y),Re){xt&&Ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,st,Ge.width,Ge.height);for(let Ve=0;Ve<6;Ve++){ht=De[Ve].mipmaps;for(let yt=0;yt<ht.length;yt++){let pt=ht[yt];y.format!==di?We!==null?xt?qe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt,0,0,pt.width,pt.height,We,pt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt,st,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt,0,0,pt.width,pt.height,We,$e,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt,st,pt.width,pt.height,0,We,$e,pt.data)}}}else{if(ht=y.mipmaps,xt&&Ue){ht.length>0&&Vt++;let Ve=k(De[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,st,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(me){xt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,De[Ve].width,De[Ve].height,We,$e,De[Ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,st,De[Ve].width,De[Ve].height,0,We,$e,De[Ve].data);for(let yt=0;yt<ht.length;yt++){let pt=ht[yt].image[Ve].image;xt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt+1,0,0,pt.width,pt.height,We,$e,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt+1,st,pt.width,pt.height,0,We,$e,pt.data)}}else{xt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,We,$e,De[Ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,st,We,$e,De[Ve]);for(let yt=0;yt<ht.length;yt++){let pt=ht[yt];xt?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt+1,0,0,We,$e,pt.image[Ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,yt+1,st,We,$e,pt.image[Ve])}}}f(y)&&x(r.TEXTURE_CUBE_MAP),ae.__version=D.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version})(N,b,M):t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+M)},this.rebindTextures=function(b,M,N){let C=n.get(b);M!==void 0&&Y(C.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),N!==void 0&&be(b)},this.setupRenderTarget=function(b){let M=b.texture,N=n.get(b),C=n.get(M);b.addEventListener("dispose",z);let y=b.textures,T=b.isWebGLCubeRenderTarget===!0,U=y.length>1;if(U||(C.__webglTexture===void 0&&(C.__webglTexture=r.createTexture()),C.__version=M.version,a.memory.textures++),T){N.__webglFramebuffer=[];for(let D=0;D<6;D++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[D]=[];for(let ae=0;ae<M.mipmaps.length;ae++)N.__webglFramebuffer[D][ae]=r.createFramebuffer()}else N.__webglFramebuffer[D]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let D=0;D<M.mipmaps.length;D++)N.__webglFramebuffer[D]=r.createFramebuffer()}else N.__webglFramebuffer=r.createFramebuffer();if(U)for(let D=0,ae=y.length;D<ae;D++){let K=n.get(y[D]);K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture(),a.memory.textures++)}if(b.samples>0&&L(b)===!1){N.__webglMultisampledFramebuffer=r.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let D=0;D<y.length;D++){let ae=y[D];N.__webglColorRenderbuffer[D]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,N.__webglColorRenderbuffer[D]);let K=s.convert(ae.format,ae.colorSpace),Q=s.convert(ae.type),Te=_(ae.internalFormat,K,Q,ae.colorSpace,b.isXRRenderTarget===!0),Re=X(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,Re,Te,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,N.__webglColorRenderbuffer[D])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=r.createRenderbuffer(),te(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(T){t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture),$(r.TEXTURE_CUBE_MAP,M);for(let D=0;D<6;D++)if(M.mipmaps&&M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Y(N.__webglFramebuffer[D][ae],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,ae);else Y(N.__webglFramebuffer[D],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);f(M)&&x(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let D=0,ae=y.length;D<ae;D++){let K=y[D],Q=n.get(K),Te=r.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Te=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Te,Q.__webglTexture),$(Te,K),Y(N.__webglFramebuffer,b,K,r.COLOR_ATTACHMENT0+D,Te,0),f(K)&&x(Te)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(D=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(D,C.__webglTexture),$(D,M),M.mipmaps&&M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)Y(N.__webglFramebuffer[ae],b,M,r.COLOR_ATTACHMENT0,D,ae);else Y(N.__webglFramebuffer,b,M,r.COLOR_ATTACHMENT0,D,0);f(M)&&x(D),t.unbindTexture()}b.depthBuffer&&be(b)},this.updateRenderTargetMipmap=function(b){let M=b.textures;for(let N=0,C=M.length;N<C;N++){let y=M[N];if(f(y)){let T=v(b),U=n.get(y).__webglTexture;t.bindTexture(T,U),x(T),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(L(b)===!1){let M=b.textures,N=b.width,C=b.height,y=r.COLOR_BUFFER_BIT,T=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=n.get(b),D=M.length>1;if(D)for(let K=0;K<M.length;K++)t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let ae=b.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let K=0;K<M.length;K++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(y|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(y|=r.STENCIL_BUFFER_BIT)),D){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,U.__webglColorRenderbuffer[K]);let Q=n.get(M[K]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Q,0)}r.blitFramebuffer(0,0,N,C,0,0,N,C,y,r.NEAREST),l===!0&&(ge.length=0,O.length=0,ge.push(r.COLOR_ATTACHMENT0+K),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ge.push(T),O.push(T),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),D)for(let K=0;K<M.length;K++){t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,U.__webglColorRenderbuffer[K]);let Q=n.get(M[K]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.TEXTURE_2D,Q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=L}function S1(r,e){return{convert:function(t,n=Xs){let i,s=gt.getTransfer(n);if(t===hi)return r.UNSIGNED_BYTE;if(t===bh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Sh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===od)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===ld)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===sd)return r.BYTE;if(t===ad)return r.SHORT;if(t===so)return r.UNSIGNED_SHORT;if(t===Mh)return r.INT;if(t===js)return r.UNSIGNED_INT;if(t===ui)return r.FLOAT;if(t===ao)return r.HALF_FLOAT;if(t===Om)return r.ALPHA;if(t===Fm)return r.RGB;if(t===di)return r.RGBA;if(t===Ll)return r.DEPTH_COMPONENT;if(t===Pl)return r.DEPTH_STENCIL;if(t===Th)return r.RED;if(t===wh)return r.RED_INTEGER;if(t===Bm)return r.RG;if(t===cd)return r.RG_INTEGER;if(t===hd)return r.RGBA_INTEGER;if(t===Eh||t===Ah||t===Rh||t===Ch)if(s===wt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Eh)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ah)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Rh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ch)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Eh)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ah)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Rh)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ch)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ud||t===dd||t===pd||t===fd){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===ud)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===dd)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===pd)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===fd)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===md||t===gd||t===xd){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===md||t===gd)return s===wt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===xd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===vd||t===_d||t===yd||t===Md||t===bd||t===Sd||t===Td||t===wd||t===Ed||t===Ad||t===Rd||t===Cd||t===Id||t===Ld){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===vd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===_d)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===yd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Md)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===bd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Sd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Td)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===wd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ed)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ad)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Rd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Cd)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Id)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ld)return s===wt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Pd||t===Dd||t===Nd){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Pd)return s===wt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Dd)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Nd)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ud||t===Od||t===Fd||t===Bd){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Ud)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Od)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Fd)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Bd)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===oo?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends Mr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,g=typeof XRWebGLBinding<"u",f=new ap,x={},v=t.getContextAttributes(),_=null,S=null,A=[],P=[],z=new Me,H=null,V=new Jt;V.viewport=new Mt;let J=new Jt;J.viewport=new Mt;let B=[V,J],F=new hh,ce=null,$=null;function le(O){let X=P.indexOf(O.inputSource);if(X===-1)return;let L=A[X];L!==void 0&&(L.update(O.inputSource,O.frame,c||a),L.dispatchEvent({type:O.type,data:O.inputSource}))}function ne(){i.removeEventListener("select",le),i.removeEventListener("selectstart",le),i.removeEventListener("selectend",le),i.removeEventListener("squeeze",le),i.removeEventListener("squeezestart",le),i.removeEventListener("squeezeend",le),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",re);for(let O=0;O<A.length;O++){let X=P[O];X!==null&&(P[O]=null,A[O].disconnect(X))}ce=null,$=null,f.reset();for(let O in x)delete x[O];e.setRenderTarget(_),p=null,d=null,u=null,i=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}function re(O){for(let X=0;X<O.removed.length;X++){let L=O.removed[X],E=P.indexOf(L);E>=0&&(P[E]=null,A[E].disconnect(L))}for(let X=0;X<O.added.length;X++){let L=O.added[X],E=P.indexOf(L);if(E===-1){for(let b=0;b<A.length;b++){if(b>=P.length){P.push(L),E=b;break}if(P[b]===null){P[b]=L,E=b;break}}if(E===-1)break}let k=A[E];k&&k.connect(L)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=A[O];return X===void 0&&(X=new Va,A[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=A[O];return X===void 0&&(X=new Va,A[O]=X),X.getGripSpace()},this.getHand=function(O){let X=A[O];return X===void 0&&(X=new Va,A[O]=X),X.getHandSpace()},this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",le),i.addEventListener("selectstart",le),i.addEventListener("selectend",le),i.addEventListener("squeeze",le),i.addEventListener("squeezestart",le),i.addEventListener("squeezeend",le),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(z),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,L=null,E=null;v.depth&&(E=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=v.stencil?Pl:Ll,L=v.stencil?oo:js);let k={colorFormat:t.RGBA8,depthFormat:E,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(k),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new li(d.textureWidth,d.textureHeight,{format:di,type:hi,depthTexture:new Bs(d.textureWidth,d.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,X),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new li(p.framebufferWidth,p.framebufferHeight,{format:di,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let Y=new I,te=new I;function ue(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let X=O.near,L=O.far;f.texture!==null&&(f.depthNear>0&&(X=f.depthNear),f.depthFar>0&&(L=f.depthFar)),F.near=J.near=V.near=X,F.far=J.far=V.far=L,ce===F.near&&$===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),ce=F.near,$=F.far),F.layers.mask=6|O.layers.mask,V.layers.mask=3&F.layers.mask,J.layers.mask=5&F.layers.mask;let E=O.parent,k=F.cameras;ue(F,E);for(let b=0;b<k.length;b++)ue(k[b],E);k.length===2?(function(b,M,N){Y.setFromMatrixPosition(M.matrixWorld),te.setFromMatrixPosition(N.matrixWorld);let C=Y.distanceTo(te),y=M.projectionMatrix.elements,T=N.projectionMatrix.elements,U=y[14]/(y[10]-1),D=y[14]/(y[10]+1),ae=(y[9]+1)/y[5],K=(y[9]-1)/y[5],Q=(y[8]-1)/y[0],Te=(T[8]+1)/T[0],Re=U*Q,me=U*Te,De=C/(-Q+Te),Ge=De*-Q;if(M.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(Ge),b.translateZ(De),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),y[10]===-1)b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let We=U+De,$e=D+De,st=Re-Ge,xt=me+(C-Ge),Ue=ae*D/$e*We,qe=K*D/$e*We;b.projectionMatrix.makePerspective(st,xt,Ue,qe,We,$e),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}})(F,V,J):F.projectionMatrix.copy(V.projectionMatrix),(function(b,M,N){N===null?b.matrix.copy(M.matrixWorld):(b.matrix.copy(N.matrixWorld),b.matrix.invert(),b.matrix.multiply(M.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*Ps*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(O,F,E)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(O){return x[O]};let be=null,ge=new Rg;ge.setAnimationLoop(function(O,X){if(h=X.getViewerPose(c||a),m=X,h!==null){let L=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let E=!1;L.length!==F.cameras.length&&(F.cameras.length=0,E=!0);for(let b=0;b<L.length;b++){let M=L[b],N=null;if(p!==null)N=p.getViewport(M);else{let y=u.getViewSubImage(d,M);N=y.viewport,b===0&&(e.setRenderTargetTextures(S,y.colorTexture,y.depthStencilTexture),e.setRenderTarget(S))}let C=B[b];C===void 0&&(C=new Jt,C.layers.enable(b),C.viewport=new Mt,B[b]=C),C.matrix.fromArray(M.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(M.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(N.x,N.y,N.width,N.height),b===0&&(F.matrix.copy(C.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),E===!0&&F.cameras.push(C)}let k=i.enabledFeatures;if(k&&k.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let b=u.getDepthInformation(L[0]);b&&b.isValid&&b.texture&&f.init(b,i.renderState)}if(k&&k.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let b=0;b<L.length;b++){let M=L[b].camera;if(M){let N=x[M];N||(N=new hl,x[M]=N);let C=u.getCameraImage(M);N.sourceTexture=C}}}}for(let L=0;L<A.length;L++){let E=P[L],k=A[L];E!==null&&k!==void 0&&k.update(E,X,c||a)}be&&be(O,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}),this.setAnimationLoop=function(O){be=O},this.dispose=function(){}}},Zs=new Ln,T1=new Xe;function w1(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===ei&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===ei&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Zs.copy(l),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),i.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(Zs)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Wd(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ei&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function E1(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let g=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let x=m[f];if(typeof g=="number"||typeof g=="boolean"){if(x!==g)return m[f]=g,!0}else if(x.equals(g)===!1)return x.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let x=f.uniforms,v=0,_=16;for(let A=0,P=x.length;A<P;A++){let z=Array.isArray(x[A])?x[A]:[x[A]];for(let H=0,V=z.length;H<V;H++){let J=z[H],B=Array.isArray(J.value)?J.value:[J.value];for(let F=0,ce=B.length;F<ce;F++){let $=c(B[F]),le=v%_,ne=le%$.boundary,re=le+ne;v+=ne,re!==0&&_-re<$.storage&&(v+=_-re),J.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=v,v+=$.storage}}}let S=v%_;S>0&&(v+=_-S),f.__size=v,f.__cache={}})(u),p=(function(f){let x=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=x;let v=r.createBuffer(),_=f.__size,S=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,v),v})(u),i[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let g=e.render.frame;s[u.id]!==g&&((function(f){let x=i[f.id],v=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let S=0,A=v.length;S<A;S++){let P=Array.isArray(v[S])?v[S]:[v[S]];for(let z=0,H=P.length;z<H;z++){let V=P[z];if(l(V,S,z,_)===!0){let J=V.__offset,B=Array.isArray(V.value)?V.value:[V.value],F=0;for(let ce=0;ce<B.length;ce++){let $=B[ce],le=c($);typeof $=="number"||typeof $=="boolean"?(V.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,J+F,V.__data)):$.isMatrix3?(V.__data[0]=$.elements[0],V.__data[1]=$.elements[1],V.__data[2]=$.elements[2],V.__data[3]=0,V.__data[4]=$.elements[3],V.__data[5]=$.elements[4],V.__data[6]=$.elements[5],V.__data[7]=0,V.__data[8]=$.elements[6],V.__data[9]=$.elements[7],V.__data[10]=$.elements[8],V.__data[11]=0):($.toArray(V.__data,F),F+=le.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,J,V.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Nh=class{constructor(e={}){let{canvas:t=Zm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),g=new Int32Array(4),f=null,x=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=Ht;let P=0,z=0,H=null,V=-1,J=null,B=new Mt,F=new Mt,ce=null,$=new ke(0),le=0,ne=t.width,re=t.height,Y=1,te=null,ue=null,be=new Mt(0,0,ne,re),ge=new Mt(0,0,ne,re),O=!1,X=new Jr,L=!1,E=!1,k=new Xe,b=new I,M=new Mt,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},C=!1;function y(){return H===null?Y:1}let T,U,D,ae,K,Q,Te,Re,me,De,Ge,We,$e,st,xt,Ue,qe,ht,Vt,Ve,yt,pt,xn,xi,j=n;function Ot(R,oe){return t.getContext(R,oe)}try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ri,!1),t.addEventListener("webglcontextrestored",rr,!1),t.addEventListener("webglcontextcreationerror",us,!1),j===null){let oe="webgl2";if(j=Ot(oe,R),j===null)throw Ot(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function Xt(){T=new lx(j),T.init(),pt=new S1(j,T),U=new ix(j,T,e,pt),D=new M1(j,T),U.reversedDepthBuffer&&d&&D.buffers.depth.setReversed(!0),ae=new ux(j),K=new u1,Q=new b1(j,T,D,K,U,pt,ae),Te=new sx(S),Re=new ox(S),me=new $0(j),xn=new tx(j,me),De=new cx(j,me,ae,xn),Ge=new px(j,De,me,ae),Vt=new dx(j,U,Q),Ue=new rx(K),We=new h1(S,Te,Re,T,U,xn,Ue),$e=new w1(S,K),st=new p1,xt=new v1(T),ht=new ex(S,Te,Re,D,Ge,p,l),qe=new _1(S,Ge,U),xi=new E1(j,ae,U,D),Ve=new nx(j,T,ae),yt=new hx(j,T,ae),ae.programs=We.programs,S.capabilities=U,S.extensions=T,S.properties=K,S.renderLists=st,S.shadowMap=qe,S.state=D,S.info=ae}Xt();let Dt=new op(S,j);function Ri(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function rr(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=ae.autoReset,oe=qe.enabled,fe=qe.autoUpdate,_e=qe.needsUpdate,he=qe.type;Xt(),ae.autoReset=R,qe.enabled=oe,qe.autoUpdate=fe,qe.needsUpdate=_e,qe.type=he}function us(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ds(R){let oe=R.target;oe.removeEventListener("dispose",ds),(function(fe){(function(_e){let he=K.get(_e).programs;he!==void 0&&(he.forEach(function(we){We.releaseProgram(we)}),_e.isShaderMaterial&&We.releaseShaderCache(_e))})(fe),K.remove(fe)})(oe)}function ra(R,oe,fe){R.transparent===!0&&R.side===zt&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,sa(R,oe,fe),R.side=rs,R.needsUpdate=!0,sa(R,oe,fe),R.side=zt):sa(R,oe,fe)}this.xr=Dt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let R=T.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=T.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(ne,re,!1))},this.getSize=function(R){return R.set(ne,re)},this.setSize=function(R,oe,fe=!0){Dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ne=R,re=oe,t.width=Math.floor(R*Y),t.height=Math.floor(oe*Y),fe===!0&&(t.style.width=R+"px",t.style.height=oe+"px"),this.setViewport(0,0,R,oe))},this.getDrawingBufferSize=function(R){return R.set(ne*Y,re*Y).floor()},this.setDrawingBufferSize=function(R,oe,fe){ne=R,re=oe,Y=fe,t.width=Math.floor(R*fe),t.height=Math.floor(oe*fe),this.setViewport(0,0,R,oe)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(be)},this.setViewport=function(R,oe,fe,_e){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,oe,fe,_e),D.viewport(B.copy(be).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,oe,fe,_e){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,oe,fe,_e),D.scissor(F.copy(ge).multiplyScalar(Y).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(R){D.setScissorTest(O=R)},this.setOpaqueSort=function(R){te=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(R=!0,oe=!0,fe=!0){let _e=0;if(R){let he=!1;if(H!==null){let we=H.texture.format;he=we===hd||we===cd||we===wh}if(he){let we=H.texture.type,Ne=we===hi||we===js||we===so||we===oo||we===bh||we===Sh,Be=ht.getClearColor(),ze=ht.getClearAlpha(),Qe=Be.r,et=Be.g,Ke=Be.b;Ne?(m[0]=Qe,m[1]=et,m[2]=Ke,m[3]=ze,j.clearBufferuiv(j.COLOR,0,m)):(g[0]=Qe,g[1]=et,g[2]=Ke,g[3]=ze,j.clearBufferiv(j.COLOR,0,g))}else _e|=j.COLOR_BUFFER_BIT}oe&&(_e|=j.DEPTH_BUFFER_BIT),fe&&(_e|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ri,!1),t.removeEventListener("webglcontextrestored",rr,!1),t.removeEventListener("webglcontextcreationerror",us,!1),ht.dispose(),st.dispose(),xt.dispose(),K.dispose(),Te.dispose(),Re.dispose(),Ge.dispose(),xn.dispose(),xi.dispose(),We.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",bo),Dt.removeEventListener("sessionend",So),Ci.stop()},this.renderBufferDirect=function(R,oe,fe,_e,he,we){oe===null&&(oe=N);let Ne=he.isMesh&&he.matrixWorld.determinant()<0,Be=(function(at,Ct,Zt,lt,Je){Ct.isScene!==!0&&(Ct=N),Q.resetTextureUnits();let ln=Ct.fog,ca=lt.isMeshStandardMaterial?Ct.environment:null,gs=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:fn,Vn=(lt.isMeshStandardMaterial?Re:Te).get(lt.envMap||ca),Hn=lt.vertexColors===!0&&!!Zt.attributes.color&&Zt.attributes.color.itemSize===4,Ii=!!Zt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Dn=!!Zt.morphAttributes.position,ha=!!Zt.morphAttributes.normal,Li=!!Zt.morphAttributes.color,Ur=Er;lt.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Ur=S.toneMapping));let Or=Zt.morphAttributes.position||Zt.morphAttributes.normal||Zt.morphAttributes.color,Fr=Or!==void 0?Or.length:0,it=K.get(lt),ua=x.state.lights;if(L===!0&&(E===!0||at!==J)){let Un=at===J&&lt.id===V;Ue.setState(lt,at,Un)}let Tn=!1;lt.version===it.__version?it.needsLights&&it.lightsStateVersion!==ua.state.version||it.outputColorSpace!==gs||Je.isBatchedMesh&&it.batching===!1?Tn=!0:Je.isBatchedMesh||it.batching!==!0?Je.isBatchedMesh&&it.batchingColor===!0&&Je.colorTexture===null||Je.isBatchedMesh&&it.batchingColor===!1&&Je.colorTexture!==null||Je.isInstancedMesh&&it.instancing===!1?Tn=!0:Je.isInstancedMesh||it.instancing!==!0?Je.isSkinnedMesh&&it.skinning===!1?Tn=!0:Je.isSkinnedMesh||it.skinning!==!0?Je.isInstancedMesh&&it.instancingColor===!0&&Je.instanceColor===null||Je.isInstancedMesh&&it.instancingColor===!1&&Je.instanceColor!==null||Je.isInstancedMesh&&it.instancingMorph===!0&&Je.morphTexture===null||Je.isInstancedMesh&&it.instancingMorph===!1&&Je.morphTexture!==null||it.envMap!==Vn||lt.fog===!0&&it.fog!==ln?Tn=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===Ue.numPlanes&&it.numIntersection===Ue.numIntersection?(it.vertexAlphas!==Hn||it.vertexTangents!==Ii||it.morphTargets!==Dn||it.morphNormals!==ha||it.morphColors!==Li||it.toneMapping!==Ur||it.morphTargetsCount!==Fr)&&(Tn=!0):Tn=!0:Tn=!0:Tn=!0:Tn=!0:(Tn=!0,it.__version=lt.version);let vi=it.currentProgram;Tn===!0&&(vi=sa(lt,Ct,Je));let Jh=!1,Br=!1,Pi=!1,qt=vi.getUniforms(),Nn=it.uniforms;if(D.useProgram(vi.program)&&(Jh=!0,Br=!0,Pi=!0),lt.id!==V&&(V=lt.id,Br=!0),Jh||J!==at){D.buffers.depth.getReversed()&&at.reversedDepth!==!0&&(at._reversedDepth=!0,at.updateProjectionMatrix()),qt.setValue(j,"projectionMatrix",at.projectionMatrix),qt.setValue(j,"viewMatrix",at.matrixWorldInverse);let Un=qt.map.cameraPosition;Un!==void 0&&Un.setValue(j,b.setFromMatrixPosition(at.matrixWorld)),U.logarithmicDepthBuffer&&qt.setValue(j,"logDepthBufFC",2/(Math.log(at.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&qt.setValue(j,"isOrthographic",at.isOrthographicCamera===!0),J!==at&&(J=at,Br=!0,Pi=!0)}if(Je.isSkinnedMesh){qt.setOptional(j,Je,"bindMatrix"),qt.setOptional(j,Je,"bindMatrixInverse");let Un=Je.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),qt.setValue(j,"boneTexture",Un.boneTexture,Q))}Je.isBatchedMesh&&(qt.setOptional(j,Je,"batchingTexture"),qt.setValue(j,"batchingTexture",Je._matricesTexture,Q),qt.setOptional(j,Je,"batchingIdTexture"),qt.setValue(j,"batchingIdTexture",Je._indirectTexture,Q),qt.setOptional(j,Je,"batchingColorTexture"),Je._colorsTexture!==null&&qt.setValue(j,"batchingColorTexture",Je._colorsTexture,Q));let da=Zt.morphAttributes;da.position===void 0&&da.normal===void 0&&da.color===void 0||Vt.update(Je,Zt,vi),(Br||it.receiveShadow!==Je.receiveShadow)&&(it.receiveShadow=Je.receiveShadow,qt.setValue(j,"receiveShadow",Je.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Nn.envMap.value=Vn,Nn.flipEnvMap.value=Vn.isCubeTexture&&Vn.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Ct.environment!==null&&(Nn.envMapIntensity.value=Ct.environmentIntensity),Br&&(qt.setValue(j,"toneMappingExposure",S.toneMappingExposure),it.needsLights&&(en=Pi,(ti=Nn).ambientLightColor.needsUpdate=en,ti.lightProbe.needsUpdate=en,ti.directionalLights.needsUpdate=en,ti.directionalLightShadows.needsUpdate=en,ti.pointLights.needsUpdate=en,ti.pointLightShadows.needsUpdate=en,ti.spotLights.needsUpdate=en,ti.spotLightShadows.needsUpdate=en,ti.rectAreaLights.needsUpdate=en,ti.hemisphereLights.needsUpdate=en),ln&&lt.fog===!0&&$e.refreshFogUniforms(Nn,ln),$e.refreshMaterialUniforms(Nn,lt,Y,re,x.state.transmissionRenderTarget[at.id]),ho.upload(j,aa(it),Nn,Q));var ti,en;if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ho.upload(j,aa(it),Nn,Q),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&qt.setValue(j,"center",Je.center),qt.setValue(j,"modelViewMatrix",Je.modelViewMatrix),qt.setValue(j,"normalMatrix",Je.normalMatrix),qt.setValue(j,"modelMatrix",Je.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Un=lt.uniformsGroups;for(let To=0,$h=Un.length;To<$h;To++){let Xl=Un[To];xi.update(Xl,vi),xi.bind(Xl,vi)}}return vi})(R,oe,fe,_e,he);D.setMaterial(_e,Ne);let ze=fe.index,Qe=1;if(_e.wireframe===!0){if(ze=De.getWireframeAttribute(fe),ze===void 0)return;Qe=2}let et=fe.drawRange,Ke=fe.attributes.position,tt=et.start*Qe,Rt=(et.start+et.count)*Qe;we!==null&&(tt=Math.max(tt,we.start*Qe),Rt=Math.min(Rt,(we.start+we.count)*Qe)),ze!==null?(tt=Math.max(tt,0),Rt=Math.min(Rt,ze.count)):Ke!=null&&(tt=Math.max(tt,0),Rt=Math.min(Rt,Ke.count));let Ft=Rt-tt;if(Ft<0||Ft===1/0)return;let Bt;xn.setup(he,_e,Be,fe,ze);let St=Ve;if(ze!==null&&(Bt=me.get(ze),St=yt,St.setIndex(Bt)),he.isMesh)_e.wireframe===!0?(D.setLineWidth(_e.wireframeLinewidth*y()),St.setMode(j.LINES)):St.setMode(j.TRIANGLES);else if(he.isLine){let at=_e.linewidth;at===void 0&&(at=1),D.setLineWidth(at*y()),he.isLineSegments?St.setMode(j.LINES):he.isLineLoop?St.setMode(j.LINE_LOOP):St.setMode(j.LINE_STRIP)}else he.isPoints?St.setMode(j.POINTS):he.isSprite&&St.setMode(j.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)za("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(T.get("WEBGL_multi_draw"))St.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let at=he._multiDrawStarts,Ct=he._multiDrawCounts,Zt=he._multiDrawCount,lt=ze?me.get(ze).bytesPerElement:1,Je=K.get(_e).currentProgram.getUniforms();for(let ln=0;ln<Zt;ln++)Je.setValue(j,"_gl_DrawID",ln),St.render(at[ln]/lt,Ct[ln])}else if(he.isInstancedMesh)St.renderInstances(tt,Ft,he.count);else if(fe.isInstancedBufferGeometry){let at=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ct=Math.min(fe.instanceCount,at);St.renderInstances(tt,Ft,Ct)}else St.render(tt,Ft)},this.compile=function(R,oe,fe=null){fe===null&&(fe=R),x=xt.get(fe),x.init(oe),_.push(x),fe.traverseVisible(function(he){he.isLight&&he.layers.test(oe.layers)&&(x.pushLight(he),he.castShadow&&x.pushShadow(he))}),R!==fe&&R.traverseVisible(function(he){he.isLight&&he.layers.test(oe.layers)&&(x.pushLight(he),he.castShadow&&x.pushShadow(he))}),x.setupLights();let _e=new Set;return R.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let we=he.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let Be=we[Ne];ra(Be,fe,he),_e.add(Be)}else ra(we,fe,he),_e.add(we)}),x=_.pop(),_e},this.compileAsync=function(R,oe,fe=null){let _e=this.compile(R,oe,fe);return new Promise(he=>{function we(){_e.forEach(function(Ne){K.get(Ne).currentProgram.isReady()&&_e.delete(Ne)}),_e.size!==0?setTimeout(we,10):he(R)}T.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let sr=null;function bo(){Ci.stop()}function So(){Ci.start()}let Ci=new Rg;function ps(R,oe,fe,_e){if(R.visible===!1)return;if(R.layers.test(oe.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(oe);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){_e&&M.setFromMatrixPosition(R.matrixWorld).applyMatrix4(k);let we=Ge.update(R),Ne=R.material;Ne.visible&&f.push(R,we,Ne,fe,M.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let we=Ge.update(R),Ne=R.material;if(_e&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),M.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),M.copy(we.boundingSphere.center)),M.applyMatrix4(R.matrixWorld).applyMatrix4(k)),Array.isArray(Ne)){let Be=we.groups;for(let ze=0,Qe=Be.length;ze<Qe;ze++){let et=Be[ze],Ke=Ne[et.materialIndex];Ke&&Ke.visible&&f.push(R,we,Ke,fe,M.z,et)}}else Ne.visible&&f.push(R,we,Ne,fe,M.z,null)}}let he=R.children;for(let we=0,Ne=he.length;we<Ne;we++)ps(he[we],oe,fe,_e)}function Zh(R,oe,fe,_e){let he=R.opaque,we=R.transmissive,Ne=R.transparent;x.setupLightsView(fe),L===!0&&Ue.setGlobalState(S.clippingPlanes,fe),_e&&D.viewport(B.copy(_e)),he.length>0&&ar(he,oe,fe),we.length>0&&ar(we,oe,fe),Ne.length>0&&ar(Ne,oe,fe),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function fs(R,oe,fe,_e){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[_e.id]===void 0&&(x.state.transmissionRenderTarget[_e.id]=new li(1,1,{generateMipmaps:!0,type:T.has("EXT_color_buffer_half_float")||T.has("EXT_color_buffer_float")?ao:hi,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let he=x.state.transmissionRenderTarget[_e.id],we=_e.viewport||B;he.setSize(we.z*S.transmissionResolutionScale,we.w*S.transmissionResolutionScale);let Ne=S.getRenderTarget(),Be=S.getActiveCubeFace(),ze=S.getActiveMipmapLevel();S.setRenderTarget(he),S.getClearColor($),le=S.getClearAlpha(),le<1&&S.setClearColor(16777215,.5),S.clear(),C&&ht.render(fe);let Qe=S.toneMapping;S.toneMapping=Er;let et=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),x.setupLightsView(_e),L===!0&&Ue.setGlobalState(S.clippingPlanes,_e),ar(R,fe,_e),Q.updateMultisampleRenderTarget(he),Q.updateRenderTargetMipmap(he),T.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let tt=0,Rt=oe.length;tt<Rt;tt++){let Ft=oe[tt],Bt=Ft.object,St=Ft.geometry,at=Ft.material,Ct=Ft.group;if(at.side===zt&&Bt.layers.test(_e.layers)){let Zt=at.side;at.side=ei,at.needsUpdate=!0,ms(Bt,fe,_e,St,at,Ct),at.side=Zt,at.needsUpdate=!0,Ke=!0}}Ke===!0&&(Q.updateMultisampleRenderTarget(he),Q.updateRenderTargetMipmap(he))}S.setRenderTarget(Ne,Be,ze),S.setClearColor($,le),et!==void 0&&(_e.viewport=et),S.toneMapping=Qe}function ar(R,oe,fe){let _e=oe.isScene===!0?oe.overrideMaterial:null;for(let he=0,we=R.length;he<we;he++){let Ne=R[he],Be=Ne.object,ze=Ne.geometry,Qe=Ne.group,et=Ne.material;et.allowOverride===!0&&_e!==null&&(et=_e),Be.layers.test(fe.layers)&&ms(Be,oe,fe,ze,et,Qe)}}function ms(R,oe,fe,_e,he,we){R.onBeforeRender(S,oe,fe,_e,he,we),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),he.onBeforeRender(S,oe,fe,_e,R,we),he.transparent===!0&&he.side===zt&&he.forceSinglePass===!1?(he.side=ei,he.needsUpdate=!0,S.renderBufferDirect(fe,oe,_e,he,R,we),he.side=rs,he.needsUpdate=!0,S.renderBufferDirect(fe,oe,_e,he,R,we),he.side=zt):S.renderBufferDirect(fe,oe,_e,he,R,we),R.onAfterRender(S,oe,fe,_e,he,we)}function sa(R,oe,fe){oe.isScene!==!0&&(oe=N);let _e=K.get(R),he=x.state.lights,we=x.state.shadowsArray,Ne=he.state.version,Be=We.getParameters(R,he.state,we,oe,fe),ze=We.getProgramCacheKey(Be),Qe=_e.programs;_e.environment=R.isMeshStandardMaterial?oe.environment:null,_e.fog=oe.fog,_e.envMap=(R.isMeshStandardMaterial?Re:Te).get(R.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&R.envMap===null?oe.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",ds),Qe=new Map,_e.programs=Qe);let et=Qe.get(ze);if(et!==void 0){if(_e.currentProgram===et&&_e.lightsStateVersion===Ne)return oa(R,Be),et}else Be.uniforms=We.getUniforms(R),R.onBeforeCompile(Be,S),et=We.acquireProgram(Be,ze),Qe.set(ze,et),_e.uniforms=Be.uniforms;let Ke=_e.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ke.clippingPlanes=Ue.uniform),oa(R,Be),_e.needsLights=(function(tt){return tt.isMeshLambertMaterial||tt.isMeshToonMaterial||tt.isMeshPhongMaterial||tt.isMeshStandardMaterial||tt.isShadowMaterial||tt.isShaderMaterial&&tt.lights===!0})(R),_e.lightsStateVersion=Ne,_e.needsLights&&(Ke.ambientLightColor.value=he.state.ambient,Ke.lightProbe.value=he.state.probe,Ke.directionalLights.value=he.state.directional,Ke.directionalLightShadows.value=he.state.directionalShadow,Ke.spotLights.value=he.state.spot,Ke.spotLightShadows.value=he.state.spotShadow,Ke.rectAreaLights.value=he.state.rectArea,Ke.ltc_1.value=he.state.rectAreaLTC1,Ke.ltc_2.value=he.state.rectAreaLTC2,Ke.pointLights.value=he.state.point,Ke.pointLightShadows.value=he.state.pointShadow,Ke.hemisphereLights.value=he.state.hemi,Ke.directionalShadowMap.value=he.state.directionalShadowMap,Ke.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ke.spotShadowMap.value=he.state.spotShadowMap,Ke.spotLightMatrix.value=he.state.spotLightMatrix,Ke.spotLightMap.value=he.state.spotLightMap,Ke.pointShadowMap.value=he.state.pointShadowMap,Ke.pointShadowMatrix.value=he.state.pointShadowMatrix),_e.currentProgram=et,_e.uniformsList=null,et}function aa(R){if(R.uniformsList===null){let oe=R.currentProgram.getUniforms();R.uniformsList=ho.seqWithValue(oe.seq,R.uniforms)}return R.uniformsList}function oa(R,oe){let fe=K.get(R);fe.outputColorSpace=oe.outputColorSpace,fe.batching=oe.batching,fe.batchingColor=oe.batchingColor,fe.instancing=oe.instancing,fe.instancingColor=oe.instancingColor,fe.instancingMorph=oe.instancingMorph,fe.skinning=oe.skinning,fe.morphTargets=oe.morphTargets,fe.morphNormals=oe.morphNormals,fe.morphColors=oe.morphColors,fe.morphTargetsCount=oe.morphTargetsCount,fe.numClippingPlanes=oe.numClippingPlanes,fe.numIntersection=oe.numClipIntersection,fe.vertexAlphas=oe.vertexAlphas,fe.vertexTangents=oe.vertexTangents,fe.toneMapping=oe.toneMapping}Ci.setAnimationLoop(function(R){sr&&sr(R)}),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){sr=R,Dt.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},Dt.addEventListener("sessionstart",bo),Dt.addEventListener("sessionend",So),this.render=function(R,oe){if(oe!==void 0&&oe.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(oe),oe=Dt.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,oe,H),x=xt.get(R,_.length),x.init(oe),_.push(x),k.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),X.setFromProjectionMatrix(k,yr,oe.reversedDepth),E=this.localClippingEnabled,L=Ue.init(this.clippingPlanes,E),f=st.get(R,v.length),f.init(),v.push(f),Dt.enabled===!0&&Dt.isPresenting===!0){let we=S.xr.getDepthSensingMesh();we!==null&&ps(we,oe,-1/0,S.sortObjects)}ps(R,oe,0,S.sortObjects),f.finish(),S.sortObjects===!0&&f.sort(te,ue),C=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,C&&ht.addToRenderList(f,R),this.info.render.frame++,L===!0&&Ue.beginShadows();let fe=x.state.shadowsArray;qe.render(fe,R,oe),L===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=f.opaque,he=f.transmissive;if(x.setupLights(),oe.isArrayCamera){let we=oe.cameras;if(he.length>0)for(let Ne=0,Be=we.length;Ne<Be;Ne++)fs(_e,he,R,we[Ne]);C&&ht.render(R);for(let Ne=0,Be=we.length;Ne<Be;Ne++){let ze=we[Ne];Zh(f,R,ze,ze.viewport)}}else he.length>0&&fs(_e,he,R,oe),C&&ht.render(R),Zh(f,R,oe);H!==null&&z===0&&(Q.updateMultisampleRenderTarget(H),Q.updateRenderTargetMipmap(H)),R.isScene===!0&&R.onAfterRender(S,R,oe),xn.resetDefaultState(),V=-1,J=null,_.pop(),_.length>0?(x=_[_.length-1],L===!0&&Ue.setGlobalState(S.clippingPlanes,x.state.camera)):x=null,v.pop(),f=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,oe,fe){let _e=K.get(R);_e.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),K.get(R.texture).__webglTexture=oe,K.get(R.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:fe,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,oe){let fe=K.get(R);fe.__webglFramebuffer=oe,fe.__useDefaultFramebuffer=oe===void 0};let Kh=j.createFramebuffer();this.setRenderTarget=function(R,oe=0,fe=0){H=R,P=oe,z=fe;let _e=!0,he=null,we=!1,Ne=!1;if(R){let Be=K.get(R);if(Be.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(j.FRAMEBUFFER,null),_e=!1;else if(Be.__webglFramebuffer===void 0)Q.setupRenderTarget(R);else if(Be.__hasExternalTextures)Q.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if(Be.__boundDepthTexture!==et){if(et!==null&&K.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(R)}}let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ne=!0);let Qe=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(he=Array.isArray(Qe[oe])?Qe[oe][fe]:Qe[oe],we=!0):he=R.samples>0&&Q.useMultisampledRTT(R)===!1?K.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?Qe[fe]:Qe,B.copy(R.viewport),F.copy(R.scissor),ce=R.scissorTest}else B.copy(be).multiplyScalar(Y).floor(),F.copy(ge).multiplyScalar(Y).floor(),ce=O;if(fe!==0&&(he=Kh),D.bindFramebuffer(j.FRAMEBUFFER,he)&&_e&&D.drawBuffers(R,he),D.viewport(B),D.scissor(F),D.setScissorTest(ce),we){let Be=K.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be.__webglTexture,fe)}else if(Ne){let Be=oe;for(let ze=0;ze<R.textures.length;ze++){let Qe=K.get(R.textures[ze]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+ze,Qe.__webglTexture,fe,Be)}}else if(R!==null&&fe!==0){let Be=K.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Be.__webglTexture,fe)}V=-1},this.readRenderTargetPixels=function(R,oe,fe,_e,he,we,Ne,Be=0){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze){D.bindFramebuffer(j.FRAMEBUFFER,ze);try{let Qe=R.textures[Be],et=Qe.format,Ke=Qe.type;if(!U.textureFormatReadable(et))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");oe>=0&&oe<=R.width-_e&&fe>=0&&fe<=R.height-he&&(R.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be),j.readPixels(oe,fe,_e,he,pt.convert(et),pt.convert(Ke),we))}finally{let Qe=H!==null?K.get(H).__webglFramebuffer:null;D.bindFramebuffer(j.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,oe,fe,_e,he,we,Ne,Be=0){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze){if(oe>=0&&oe<=R.width-_e&&fe>=0&&fe<=R.height-he){D.bindFramebuffer(j.FRAMEBUFFER,ze);let Qe=R.textures[Be],et=Qe.format,Ke=Qe.type;if(!U.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,tt),j.bufferData(j.PIXEL_PACK_BUFFER,we.byteLength,j.STREAM_READ),R.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be),j.readPixels(oe,fe,_e,he,pt.convert(et),pt.convert(Ke),0);let Rt=H!==null?K.get(H).__webglFramebuffer:null;D.bindFramebuffer(j.FRAMEBUFFER,Rt);let Ft=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Km(j,Ft,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,tt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,we),j.deleteBuffer(tt),j.deleteSync(Ft),we}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,oe=null,fe=0){let _e=Math.pow(2,-fe),he=Math.floor(R.image.width*_e),we=Math.floor(R.image.height*_e),Ne=oe!==null?oe.x:0,Be=oe!==null?oe.y:0;Q.setTexture2D(R,0),j.copyTexSubImage2D(j.TEXTURE_2D,fe,0,0,Ne,Be,he,we),D.unbindTexture()};let la=j.createFramebuffer(),jl=j.createFramebuffer();this.copyTextureToTexture=function(R,oe,fe=null,_e=null,he=0,we=null){let Ne,Be,ze,Qe,et,Ke,tt,Rt,Ft;we===null&&(he!==0?(za("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=he,he=0):we=0);let Bt=R.isCompressedTexture?R.mipmaps[we]:R.image;if(fe!==null)Ne=fe.max.x-fe.min.x,Be=fe.max.y-fe.min.y,ze=fe.isBox3?fe.max.z-fe.min.z:1,Qe=fe.min.x,et=fe.min.y,Ke=fe.isBox3?fe.min.z:0;else{let Hn=Math.pow(2,-he);Ne=Math.floor(Bt.width*Hn),Be=Math.floor(Bt.height*Hn),ze=R.isDataArrayTexture?Bt.depth:R.isData3DTexture?Math.floor(Bt.depth*Hn):1,Qe=0,et=0,Ke=0}_e!==null?(tt=_e.x,Rt=_e.y,Ft=_e.z):(tt=0,Rt=0,Ft=0);let St=pt.convert(oe.format),at=pt.convert(oe.type),Ct;oe.isData3DTexture?(Q.setTexture3D(oe,0),Ct=j.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(Q.setTexture2DArray(oe,0),Ct=j.TEXTURE_2D_ARRAY):(Q.setTexture2D(oe,0),Ct=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,oe.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,oe.unpackAlignment);let Zt=j.getParameter(j.UNPACK_ROW_LENGTH),lt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Je=j.getParameter(j.UNPACK_SKIP_PIXELS),ln=j.getParameter(j.UNPACK_SKIP_ROWS),ca=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Bt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Bt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Qe),j.pixelStorei(j.UNPACK_SKIP_ROWS,et),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Ke);let gs=R.isDataArrayTexture||R.isData3DTexture,Vn=oe.isDataArrayTexture||oe.isData3DTexture;if(R.isDepthTexture){let Hn=K.get(R),Ii=K.get(oe),Dn=K.get(Hn.__renderTarget),ha=K.get(Ii.__renderTarget);D.bindFramebuffer(j.READ_FRAMEBUFFER,Dn.__webglFramebuffer),D.bindFramebuffer(j.DRAW_FRAMEBUFFER,ha.__webglFramebuffer);for(let Li=0;Li<ze;Li++)gs&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,K.get(R).__webglTexture,he,Ke+Li),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,K.get(oe).__webglTexture,we,Ft+Li)),j.blitFramebuffer(Qe,et,Ne,Be,tt,Rt,Ne,Be,j.DEPTH_BUFFER_BIT,j.NEAREST);D.bindFramebuffer(j.READ_FRAMEBUFFER,null),D.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(he!==0||R.isRenderTargetTexture||K.has(R)){let Hn=K.get(R),Ii=K.get(oe);D.bindFramebuffer(j.READ_FRAMEBUFFER,la),D.bindFramebuffer(j.DRAW_FRAMEBUFFER,jl);for(let Dn=0;Dn<ze;Dn++)gs?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Hn.__webglTexture,he,Ke+Dn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Hn.__webglTexture,he),Vn?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ii.__webglTexture,we,Ft+Dn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ii.__webglTexture,we),he!==0?j.blitFramebuffer(Qe,et,Ne,Be,tt,Rt,Ne,Be,j.COLOR_BUFFER_BIT,j.NEAREST):Vn?j.copyTexSubImage3D(Ct,we,tt,Rt,Ft+Dn,Qe,et,Ne,Be):j.copyTexSubImage2D(Ct,we,tt,Rt,Qe,et,Ne,Be);D.bindFramebuffer(j.READ_FRAMEBUFFER,null),D.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Vn?R.isDataTexture||R.isData3DTexture?j.texSubImage3D(Ct,we,tt,Rt,Ft,Ne,Be,ze,St,at,Bt.data):oe.isCompressedArrayTexture?j.compressedTexSubImage3D(Ct,we,tt,Rt,Ft,Ne,Be,ze,St,Bt.data):j.texSubImage3D(Ct,we,tt,Rt,Ft,Ne,Be,ze,St,at,Bt):R.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,we,tt,Rt,Ne,Be,St,at,Bt.data):R.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,we,tt,Rt,Bt.width,Bt.height,St,Bt.data):j.texSubImage2D(j.TEXTURE_2D,we,tt,Rt,Ne,Be,St,at,Bt);j.pixelStorei(j.UNPACK_ROW_LENGTH,Zt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,lt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Je),j.pixelStorei(j.UNPACK_SKIP_ROWS,ln),j.pixelStorei(j.UNPACK_SKIP_IMAGES,ca),we===0&&oe.generateMipmaps&&j.generateMipmap(Ct),D.unbindTexture()},this.initRenderTarget=function(R){K.get(R).__webglFramebuffer===void 0&&Q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Q.setTextureCube(R,0):R.isData3DTexture?Q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Q.setTexture2DArray(R,0):Q.setTexture2D(R,0),D.unbindTexture()},this.resetState=function(){P=0,z=0,H=null,D.reset(),xn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var{PI:Yt,sin:$t,cos:gn,abs:Fh,sqrt:A1,hypot:R1}=Math,Ar=2*Yt,kn=8934730,Rr=5649985,C1=2437962,cp=11198197,Gn=15333631,jt=13736018,kt=16768921;var po=2118738,Dg=12005184,Cr=4538723,Bh=7559066,pi=7334143,fo=16496845;function Ng(r,e){let{group:t,batch:n,mesh:i,box:s,cyl:a,rock:o,orb:l,beam:c,glow:h,texture:u,rand:d,timber:p,metal:m,slate:g}=e,f=r===1,x=(Y,te,ue,be,ge,O,X,L=!1)=>i(Y,new Bn(ge,O,5,36),X,te,ue,be,1,1,1,L);function v(...Y){let te=x(...Y);return te.rotation.x=Yt/2,te}let _=new Vi(1,0),S=(Y,te,ue,be,ge,O,X=!0)=>i(Y,_,O,te,ue,be,ge,ge,ge,X),A=(Y,te,ue,be,ge,O,X,L=!1)=>i(Y,new Bn(ge,O,5,24,Yt),X,te,ue,be,1,1,1,L),P=u(1024,1024,(Y,te,ue)=>{let be=f?"#d2e0ef":"#514c76";Y.fillStyle=be,Y.fillRect(0,0,te,ue);function ge(O,X,L,E){let k=Y.createRadialGradient(O,X,0,O,X,L);k.addColorStop(0,E),k.addColorStop(1,E.slice(0,7)+"00"),Y.fillStyle=k,Y.fillRect(O-L,X-L,L*2,L*2)}for(let O=0;O<1040;O+=24)for(let X=-32;X<1030;X+=46){let L=X+(O%48?23:0);Y.fillStyle=f?"rgba(88,111,151,.24)":"rgba(20,14,62,.64)",Y.fillRect(L,O,45,23),Y.fillStyle="hsla("+(f?219:254)+",25%,"+d(50,90)+"%,.45)",Y.fillRect(L+1,O+1,43,20),Y.fillStyle="#fff3",Y.fillRect(L+2,O+1,41,1)}for(let O=0;O<660;O++){let X=d(0,te),L=d(0,ue);ge(X,L,d(22,115),f?O%3?"#f9ffffdc":"#b4d4f9bc":O%2?"#2d255880":"#969ede64")}for(let O=0;O<46e3;O++)Y.fillStyle=O%2?"#4d567423":"#ffffff45",Y.fillRect(d(0,te),d(0,ue),d(.6,2.1),d(.6,2.1));if(!f){Y.translate(te/2,ue/2);for(let O of[95,111,185,190,280,292,330,340])Y.strokeStyle="#ffd89c96",Y.lineWidth=O%2?2:1,Y.beginPath(),Y.arc(0,0,O,0,Ar),Y.stroke();for(let O=0;O<48;O++)Y.rotate(Ar/48),Y.fillStyle=O%4?"#c8996c":"#fff3c8",Y.fillRect(-1,294,2,O%4?11:31),O%4===0&&(Y.beginPath(),Y.moveTo(0,96),Y.quadraticCurveTo(67,178,0,278),Y.quadraticCurveTo(-67,178,0,96),Y.stroke())}}),z=new ci({map:P,bumpMap:P,bumpScale:.023,roughness:f?.86:.34,metalness:f?.01:.22,side:zt});function H(Y,te,ue){let be=new Qn(26,26,96,96);be.rotateX(-Yt/2);let ge=be.attributes.position,O=[],X=Po(r,ue);for(let E=0;E<ge.count;E++){let k=ge.getX(E),b=ge.getZ(E);ge.setY(E,yi(r,ue,k,b)??-.08)}for(let E=0;E<be.index.count;E+=3){let k=be.index.getX(E),b=be.index.getX(E+1),M=be.index.getX(E+2),N=(ge.getX(k)+ge.getX(b)+ge.getX(M))/3,C=(ge.getZ(k)+ge.getZ(b)+ge.getZ(M))/3;yi(r,ue,N,C)!=null&&O.push(k,b,M)}be.setIndex(O),be.computeVertexNormals();let L=new bt(be,z);L.receiveShadow=!0,Y.add(L);for(let E=0;E<76;E++){let k=Ar*E/76,b=Do(r,ue,k),M=b*gn(k),N=b*$t(k);if(Fh(M)<X||Fh(N)<2.78)continue;let C=yi(r,ue,M*.96,N*.96)??0;o(te,M,C-1.85,N,d(.84,1.55),d(1.65,2.25),1.45,f?5859462:Cr,g),f?(o(te,M,C-.16,N,1.04,d(.29,.53),1.02,Gn),E%2&&a(te,M*1.05,C-1.4,N*1.05,.21,.01,d(1.5,3.25),cp,6)):(a(te,M,C-1.45,N,.79,.22,2.88,Bh,5),E%3===0&&o(te,M,C+.32,N,.23,d(.48,1.56),.28,pi,!0))}if(X)for(let E of[-1,1])for(let k=-8;k<=8;k++){let b=E*(X+.55);yi(r,ue,b,k)!=null&&(s(te,b,-1.87,k,1.1,3.65,1.02,Cr,g),f?o(te,b,-.15,k,.72,.26,.68,Gn):s(te,b,-.11,k,1.14,.14,1.03,jt,m))}if(f&&ue!==2)for(let E=-17;E<=17;E++){let k=E*.4;if(!(Fh(k)<X+.1))for(let b of[-1,1]){let M=b*.65+.26*$t(k*.8),N=yi(r,ue,k,M);N!=null&&(s(te,k,N-.022,M,.399,.16,1.3,E%4===0?13211499:9856850,p).rotation.set(-.118*$t(.68*k+ue)*gn(M*.72),0,.11*gn(.68*k+ue)*$t(M*.72)),S(te,k,N+.036,M+b*.52,.043,jt,!1))}}}function V(Y,te,ue,be,ge){let O=X=>te.map((L,E)=>L+(ue[E]-L)*X-(E===1?be*4*X*(1-X):0));for(let X=0;X<ge;X++){let L=O(X/ge),E=O((X+1)/ge);c(Y,L,E,.018,Rr),S(Y,L[0],L[1]-.07,L[2],X%4?.062:.105,X%4?kt:X%8?16737870:10351838)}}function J(Y,te,ue,be,ge=0,O=!1){let X=t(Y,te,ge,ue);X.scale.setScalar(be/6),X.rotation.y=d(0,Ar),a(X,0,1.46,0,.11,.24,2.93,kn,7,p);for(let L=0;L<6;L++){let E=1.66-.237*L,k=1.68+L*.76;for(let b=0;b<7;b++){let M=t(X,0,k,0);M.rotation.y=b*Ar/7+L*2.4;let N=d(.89,1.13);o(M,E*.52,-.26,E*.08,.7*E*N,.46,.34*E,L%2?1593426:867652).rotation.z=-.48,o(M,E*.55,-.06,E*.08,.61*E*N,.34,.3*E,Gn).rotation.z=-.46,(O||b%3===0)&&S(M,E*N,-.56,0,O?.108:.052,[Dg,kt,16755522,kt][(b+L)%4])}}a(X,0,5.85,0,.01,.53,1.24,Gn,8)}function B(Y,te,ue,be,ge=2.52){let O=t(Y,te,ue,be);a(O,0,ge*.5,0,.045,.075,ge,C1,7),a(O,0,.26,0,.09,.18,.52,jt,8,m);for(let X of[ge-.05,ge+.52])a(O,0,X,0,.24,.26,.08,jt,6,m);a(O,0,ge+.22,0,.205,.18,.49,kt,6,!0),a(O,0,ge+.71,0,.025,.36,.4,f?po:Bh,6),S(O,0,ge+.94,0,.071,kt)}function F(Y,te,ue,be,ge,O,X){let L=t(Y,te,ue,be);L.scale.setScalar(ge),L.rotation.y=X;let E=[9519671,4354168,11958348,7877961,5533790][O%5];s(L,0,1.82,0,3.44,3.8,2.91,E,p),s(L,0,.14,0,3.65,.39,3.08,Cr,g);let k=new Gi;k.moveTo(-1.74,3.57),k.lineTo(0,5.55),k.lineTo(1.74,3.57),i(L,new Sr(k,{depth:2.92,bevelEnabled:!1}),E,0,0,-1.46,1,1,1);for(let b of[-1,1]){for(let M of[-1,1])s(L,1.64*b,1.93,1.47*M,.15,3.9,.16,Rr,p);for(let M of[0,.19])s(L,b*1.08,4.43+M,0,3.23,.23,3.68,M?Gn:Rr,M?!1:p).rotation.z=-b*.835;s(L,b*1.05,4.45,1.8,3.15,.11,.17,kn,p).rotation.z=-b*.835;for(let M=0;M<11;M++){let N=5.57-M*.21;S(L,b*M*.19,N,1.87,.06,M%4?kt:16737331),M%2&&a(L,b*M*.19,N-.23,1.79,.06,.004,d(.15,.57),cp,5)}for(let M of[0,1]){let N=1.15+M*1.67,C=b*1.02;s(L,C,N,1.48,.88,1.21,.09,Rr,p),s(L,C,N,1.54,.69,1.03,.045,M?16758618:16769944,!0),s(L,C,N,1.58,.052,1.04,.05,kn),s(L,C,N,1.58,.73,.062,.05,kn),s(L,C,N-.54,1.62,1,.11,.26,Gn),s(L,b*1.735,N,.21,.044,1.04,.72,kt,!0),s(L,b*1.78,N,.21,.055,.072,.78,kn)}}for(let b of[1.96,3.64])s(L,0,b,1.51,3.65,.14,.18,Rr,p);s(L,0,.98,1.51,.97,1.9,.19,po,p),x(L,0,1.38,1.66,.29,.066,2589019),S(L,0,1.09,1.73,.095,Dg),a(L,.92,5.12,-.57,.28,.28,1.75,8471365,4,g),s(L,.92,6.01,-.57,.62,.14,.62,Gn),x(L,0,4.24,1.51,.38,.082,jt,m),a(L,0,4.24,1.5,.32,.32,.07,kt,16,!0).rotation.x=Yt/2,O%2&&V(L,[-1.8,2.37,1.78],[1.8,2.37,1.78],.42,15)}function ce(Y,te,ue,be,ge,O,X){let L=t(Y,te,ue,be);L.rotation.y=O,L.scale.setScalar(ge),s(L,0,3,0,2.67,6,2.67,9527632,g);for(let E=0;E<4;E++){let k=t(L);k.rotation.y=E*Yt/2,s(k,-1.31,4.63,1.31,.23,9.26,.23,Rr,p);for(let b of[1.2,3.7,6,8.86])s(k,0,b,1.32,3.26,.24,.47,kn,p),s(k,0,b+.15,1.32,3.32,.1,.53,Gn);A(k,0,7.33,1.33,1.17,.155,kn);for(let b of[-1,1])s(k,b*.57,2.59,1.36,.39,1.34,.08,kt,!0);if(X){a(k,0,4.92,1.37,.91,.91,.11,kt,32,!0).rotation.x=Yt/2,x(k,0,4.92,1.49,.97,.086,jt,m);for(let b=0;b<12;b++){let M=b*Yt/6;s(k,.77*$t(M),4.92+.77*gn(M),1.475,.065,.19,.052,Rr).rotation.z=-M}for(let b of[-.76,1.2])c(k,[0,4.92,1.52],[.59*$t(b),4.92+.59*gn(b),1.52],.05,Rr)}}for(let[E,k,b,M,N]of[[9.68,1.43,2.86,1.48,po],[10,1.28,2.66,1.32,Gn],[11.7,.12,1.43,3.31,po],[12.47,.03,.93,2.29,Gn]])a(L,0,E,0,k,b,M,N,4).rotation.y=Yt/4;a(L,0,13.97,0,.03,.067,1.42,jt,8),S(L,0,14.57,0,.16,kt),a(L,0,7.37,0,.36,.85,1.42,jt,18,m),v(L,0,6.7,0,.85,.105,kt,!0),S(L,0,6.4,0,.19,jt)}function $(Y,te,ue,be,ge,O){let X=t(Y,te,ue,be);X.scale.setScalar(ge);for(let L of[.15,.55,5.65,5.9])a(X,0,L,0,L>5?2.9:3.14,3.02,.32,L===.55||L===5.65?jt:Cr,16,L===.55?m:g);for(let L=0;L<8;L++){let E=Ar*L/8,k=t(X);k.rotation.y=E,a(k,0,3.12,2.49,.148,.25,5,12631511,10,g);for(let M of[1,5.3])a(k,0,M,2.49,.32,.33,.18,jt,10,m);let b=t(k,0,0,0);b.rotation.y=Yt/8,A(b,0,4.36,2.3,.95,.115,16768162),A(b,0,4.36,2.3,.8,.024,kt,!0),O||s(b,0,3.1,2.27,1.48,3,.05,L%2?fo:pi,!0)}i(X,new es(1,20,9,0,Ar,0,Yt/2),4872333,0,6,0,2.97,3.95,2.97);for(let L=0;L<6;L++)A(X,0,6,0,3,.047,jt,m).scale.set(1,1.33,1),X.children.at(-1).rotation.y=L*Yt/6;a(X,0,10.57,0,.01,.23,2.2,jt,8,m),x(X,0,11.42,0,.66,.071,kt,!0).rotation.y=-Yt/2,S(X,0,11.42,0,.27,pi)}function le(Y,te,ue,be,ge){let O=t(Y,te,ue,be);O.scale.setScalar(ge);for(let X=0;X<7;X++){let L=t(O);L.rotation.y=X*Ar/7,o(L,0,.19,.31,.155,.18,.47,X%2?16553403:13148661).rotation.x=-.55}S(O,0,.25,0,.19,kt)}function ne(Y,te,ue,be){let ge=t(Y,te,.21,ue);ge.scale.setScalar(be);for(let O=0;O<7;O++){let X=O*2.4,L=[.4*$t(X),1.45,.4*gn(X)],E=[1.72*$t(X),2.65+$t(O),1.72*gn(X)];c(ge,[0,0,0],L,.14,7357553),c(ge,L,E,.074,10048885);for(let k=0;k<5;k++)o(ge,E[0]+d(-.62,.62),E[1]+d(-.4,.4),E[2]+d(-.52,.52),.75,.48,.67,[16761277,13143504,15304879,15311831][(k+O)%4]);c(ge,E,[E[0],E[1]-1.28,E[2]],.014,jt),S(ge,E[0],E[1]-1.28,E[2],.082,kt)}}function re(Y,te,ue){let be=An(r,ue),ge=[];H(Y,te,ue);for(let O of[-1,1]){let X=O>0?Yt:0;for(let L=0;L<9;L++){let E=d(-16,16),k=O*d(17,32),b=d(6,21);f?(a(te,E,b/2-10,k,.08,d(5,10),b,L%2?4674433:6454688,6),a(te,E,b*.87-9.64,k,.01,2.55,b*.29,Gn,6)):(o(te,E,b-12,k,2.1,5,2.1,Cr),v(te,E,b-11,k,2.63,.049,fo,!0),c(te,[E,b-10,k],[E,b-27,k],.064,pi))}if(f){for(let E=0;E<4;E++){let k=E*5-6.5+d(-.42,.42),b=O*(E%2===ue%2?10:13.2),M=E%2===ue%2?.02:2;s(te,k,M-3.1,b,5.2,6.22,4.5,Cr,g),s(te,k,M,b,5.3,.23,4.59,Gn),E===2&&ue===1||E===3&&O<0&&ue===3?ce(te,k,M,b,1.11,X,!0):F(te,k,M,b,d(.78,1.13),E+ue+(O+1),X+d(-.21,.21))}let L=ue===2?6:3.6;J(te,-L,O*7.1,d(4.5,7),0,O>0),J(te,L,O*7.21,d(4,6.5)),ue!==2&&V(te,[-L,4.2,O*6.66],[L,4.21,O*6.66],.94,25);for(let E of[-1,1]){B(te,6.24*E,.14,3.16*O),h(Y,6.24*E,2.87,3.16*O,2.85);for(let k=0;k<5;k++){let b=(5.2+.64*k)*E,M=O*(5.7-k*.42);s(te,b,.62,M,.14,1.04,.14,kn,p),S(te,b,1.18,M,.105,kt),k&&c(te,[b,.91,M],[b-.64*E,.91,M+.42*O],.062,kn)}}}else{let L=ue%2?4*O:-4*O;o(te,L,-3,O*10,4,5.1,4,Cr,g),$(te,L,1.55,O*10,ue===4?1.38:.88+ue*.05,ue!==3),ne(te,-L,O*6.98,1.03+ue*.113);for(let E=0;E<14;E++){let k=d(-6,6),b=O*d(5.5,7.16),M=yi(r,ue,k,b);M!=null&&le(te,k,M,b,d(.42,1))}for(let E=0;E<6;E++){let k=(E-2.5)*2.13,b=O*14;a(te,k,1,b,.2,.4,12,Bh,8,g),a(te,k,7,b,.39,.43,.43,jt,8,m),E<5&&A(te,k+1.065,7,b,1.06,.14,kt,!0),S(te,k,7.74,b,.2,fo)}}}if(f){if((!ue||ue===4)&&ce(te,10,-2,-8,.94,-1.24,!0),ue===1){let O=t(Y,3.3,5.76,3.75);for(let L of[-1,1])s(te,3.3,2.92,3.75+L*1.98,.22,5.92,.25,Rr,p),c(te,[3.3,4.99,3.75+L*1.98],[3.3,5.76,3.75+L*.95],.093,kn);s(te,3.3,5.88,3.75,.53,.28,4.63,kn,p),s(te,3.3,6.06,3.75,.57,.14,4.74,Gn),c(O,[0,0,0],[0,-1.86,0],.065,jt),l(O,0,-1.86,0,.27,.27,.27,kt,!0),n(O);let X=h(Y,3.3,3.92,3.75,3.1);ge.push(L=>{O.rotation.x=.85*su(L.env),X.visible=L.sync||L.flags[1]})}if(ue===1){for(let O of[-1,1])ce(te,5.88,0,6.38*O,.78,O<0?-.81:-2.4,!0),V(te,[5.88,6,6.38*O],[3.3,5.88,3.75],.72,16);for(let O=0;O<14;O++)s(te,0,-1.1,O-6.5,2.75,.1,.98,2789804)}if(ue===2){let O=new bt(new Qn(9.06,23),new yl({color:1475749,specular:9960703,shininess:40}));O.rotation.x=-Yt/2,O.position.y=-.84,Y.add(O);for(let X=0;X<75;X++)s(te,d(-4.3,4.3),-.79,d(-11,11),d(.12,.94),.012,.034,X%4?pi:Gn,!0)}if(ue===3){for(let O=0;O<3;O++){let X=t(Y,4+O*1.34,2.6+O*.83,-5.1);X.rotation.y=-.81,x(X,0,0,0,1.22,.17,jt,m);for(let L=0;L<12;L++){let E=L*Yt/6;s(X,1.27*$t(E),1.27*gn(E),0,.22,.5,.3,kn,p).rotation.z=-E,c(X,[0,0,0],[1.2*$t(E),1.2*gn(E),0],.035,jt)}n(X),ge.push(L=>X.rotation.z=L.env*(O%2?-.5:.5))}for(let O of[-1,1])s(te,-.65,3.6,-2.6+O*1.73,.24,7.6,.24,kn,p),c(te,[-.65,7.31,-2.6+O*1.38],[-.65,.41,-2.6+O*1.38],.046,jt);s(te,-.65,7.37,-2.6,.34,.48,4.24,po),x(te,-.65,7.25,-2.6,.74,.13,jt,m).rotation.y=Yt/2}if(ue===4){let O=t(Y,.32,0,0);J(O,0,0,9,0,!0),n(O);let X=t(Y,.32,0,0);for(let L=0;L<165;L++){let E=L*.21,k=2.8-.0148*L;S(X,k*$t(E),1+L*.045,k*gn(E),L%4?.065:.13,L%8?kt:16729411)}n(X),ge.push(L=>{let E=.32-(L.x-be.x),k=be.z-L.z;O.visible=E*gn(L.yaw)+k*$t(L.yaw)>0||Fh(E*$t(L.yaw)-k*gn(L.yaw))>2.36||R1(E,k)>8||L.flags[4],X.visible=O.visible&&L.parts[4]>=2})}}else{if(ue===1){v(te,0,1.06,0,4.28,.039,pi,!0);for(let O=0;O<5;O++){let X=t(te,O*3-6,0,0);X.rotation.y=Yt/2,A(X,0,1,0,7.8,.14,Cr),A(X,0,1,0,7.64,.023,pi,!0);for(let L of[-1,1])S(X,6.5*L,5,0,.15,kt)}}if(ue===2)for(let O of[-1,1]){let X=t(te,3.52,O>0?3.12:4.33,4*O);X.rotation.y=-Yt/2;for(let L of[1.45,1.65])x(X,0,0,0,L,.052,L>1.5?jt:fo,!0);for(let L=0;L<8;L++)S(X,1.55*$t(L*Yt/4),1.55*gn(L*Yt/4),0,.1,pi)}if(ue===2){for(let O=0;O<42;O++)s(te,d(-1.56,1.56),-.42,d(-8,8),.032,.03,d(.22,1.08),fo,!0);s(te,0,-.57,0,3.5,.2,18,3573419,m)}if(ue===3||ue===4||ue===0){let O=t(Y,ue===4?7.7:9.9,ue===4?10:6,0);for(let X=0;X<3;X++){let L=2.62+X*.52;x(O,0,0,0,L,X===1?.118:.032,X===1?jt:kt,X===1?m:!0).rotation.y=.38*X;for(let E=0;E<24;E++){let k=E*Ar/24;X===0?s(O,L*$t(k),L*gn(k),0,.095,E%3?.31:.62,.17,jt,m).rotation.z=-k:E%6===0&&S(O,L*$t(k)*gn(X*.38),L*gn(k),-L*$t(k)*$t(X*.38),.23,X===1?fo:pi)}}l(O,0,0,0,1.13,1.13,1.13,16435882,!0),n(O),h(O,0,0,0,5.45),ge.push(X=>O.rotation.set(.22*$t(X.env*.5),Yt/2,X.env*.19))}}for(let O of cr(r,ue)){let X=t(Y,O.x-be.x,O.y-be.y,O.z-be.z),L=t(X),E=t(X),k=O.r,b=O.phase!=null?O.phase?16758586:pi:!f&&ue===1?O.j?16758586:pi:kt;if(v(E,0,.026,0,k,.042,b,!0),f){for(let M=-4;M<=4;M++){let N=M*k/4.55;s(L,N,-.107,0,.213*k,.216,2*A1(k*k-N*N),ue===2?cp:M%2?kn:11171670,ue===2?!1:p)}a(L,0,-.28,0,k*.97,.75*k,.19,po,12);for(let M of[-1,1])S(L,0,.092,M*k,.081,kt)}else if(a(L,0,-.17,0,k,.9*k,.34,Bh,16,g),a(L,0,-.55,0,k*.9,.4,.47,Cr,8),v(L,0,.036,0,k*.8,.032,b,!0),ue===4&&!O.j)for(let M=0;M<32;M++)S(L,$t(M*.43),M*.11,gn(M*.43),.052,pi);n(E),n(L),ge.push(M=>{X.visible=!(f&&[1,3,4].includes(ue)||!f&&[2,4].includes(ue))||ru(r,ue,M.parts,M.flags),L.visible=O.phase==null||M.phase===O.phase||M.flags[ue],f&&ue===3&&!O.j&&(X.position.y=cr(r,ue,M.env)[0].y-be.y)})}return O=>ge.forEach(X=>X(O))}return re}var{PI:zh,sin:hp,cos:Ug}=Math,Ol=13472596,Fl=7357256,Js=16772522,up=3333119,I1=16730707;function Og(r,e){let{group:t,mesh:n,box:i,cyl:s,beam:a,orb:o,rock:l,glow:c,batch:h,rand:u,timber:d,metal:p,slate:m}=e,g=An(1,2),f=t(r,g.x,g.y+Ms,g.z),x=t(f),v=[],_=(B,F,ce,$,le,ne,re=.047)=>n(B,new Bn(le,re,5,28),ne,F,ce,$,1,1,1,!0);i(x,0,-.34,0,46,.64,38,5868953,m);for(let B=0;B<56;B++){let F=B*.32,ce=u(13.6,17.7),$=ce*Ug(F),le=.89*ce*hp(F),ne=u(3,11);l(x,$,0,le,2.96,ne,2.6,B%2?2119286:2507877,m),s(x,$,12.8,le,1.55,.16,u(1.2,6),10542829,6);let re=t(x,$*.86,0,le*.86);re.rotation.y=F;for(let Y=0;Y<6;Y++){let te=[u(-1,1),u(.7,3.7),u(-1.2,1.2)];a(re,[0,0,0],te,.085,B%2?15299713:4631962),l(re,...te,.18,.32,.2,B%2?16748668:7860178,!0)}}for(let B=0;B<110;B++){let F=u(-12,12),ce=u(-10,10);l(x,F,-.09,ce,.61,u(.18,.47),.42,4486023),B%2&&(l(x,F,.22,ce,.053,u(.26,.74),.18,3319178).rotation.z=u(-.5,.5))}let S=t(x,-5,0,-6.6);S.rotation.set(.27,-.3,-.12);for(let B=-7;B<=7;B++){let F=1.88-B*B*.023;i(S,B*.47,.6,0,.45,.9,F*2,Fl,d);for(let ce of[-1,1])i(S,B*.47,1.03,ce*F,.44,u(.8,2.51),.12,Fl,d)}s(S,.5,3.7,0,.11,.19,7.6,Fl,9,d).rotation.z=-.21,a(S,[-1,5.7,0],[4.4,5.7,0],.088,Fl);for(let B of[-1,1])a(S,[1.89,7,0],[B*3.3,1.1,0],.035,Ol);for(let B=0;B<10;B++)i(S,-.86+B*.5,4.66,0,.49,u(1.4,2.22),.04,4757915);let A=t(x,En.x,.35,En.z);i(A,0,.33,0,1.67,.76,1.09,Fl,d);for(let B of[-.69,0,.69])i(A,B,.34,0,.11,.8,1.12,Ol,p);let P=t(f,En.x,1.04,En.z-.54);i(P,0,.16,.54,1.77,.32,1.14,Ol,p),h(P);let z=c(f,En.x,1.64,En.z,4.5);for(let B=0;B<10;B++)l(x,En.x,1.65+B*.55,En.z,.044,.088,.044,Js,!0);o(x,or.x,or.y-.27,or.z,.86,.33,.64,14851754);let H=t(f,or.x,or.y+.23,or.z);o(H,0,0,0,.32,.32,.32,Js,!0),h(H),c(H,0,0,0,2);for(let[B,F]of Ro.entries()){let ce=F.pole?I1:up;for(let ne of[-1,1])a(x,[F.x,F.y-.35,F.z+ne*.32],[F.end,F.y-.35,F.z+ne*.32],.09,Ol);for(let ne of[F.x,F.end])s(x,ne,F.y*.5-.2,F.z,.18,.32,F.y-.34,2581617,8,p);for(let ne=0;ne<=10;ne++)l(x,F.x+(F.end-F.x)*ne/10,F.y-.32,F.z,.078,.065,.074,ce,!0);let $=t(f,F.x,F.y,F.z);o($,0,0,0,.62,.62,.62,ce,!0);for(let ne of[-.31,.31])_($,ne,0,0,.54,Js,.065).rotation.y=zh/2;h($),s(x,F.end,F.y+1.56,F.z,.68,.77,.24,Ol,8,p),_(x,F.end,F.y+1,F.z,.57,Js).rotation.y=zh/2;let le=t(f,F.end,F.y+1,F.z);o(le,0,0,0,.48,.59,.48,Js,!0);for(let ne=0;ne<18;ne++)l(le,F.end===7?.11*ne:.61*ne,0,(Ni.z-F.z)*ne/18,.082,.09,.085,Js,!0);h(le),c(le,0,0,0,5.5),v.push((ne,re)=>{le.visible=ne.cells[B]===1,$.position.x+=(F.x+(F.end-F.x)*ne.cells[B]-$.position.x)*.16,$.rotation.x=re,$.scale.setScalar(1+(ne.pull===B?ne.pulse:0))})}let V=t(f);for(let B=0;B<112;B++){let F=u(0,11);_(V,u(-10,10),F,u(-9,9),u(.024,.11),9696767,.009).rotation.y=zh/2}h(V);let J=t(f,Ni.x,0,Ni.z);for(let B=0;B<8;B++)_(J,0,6+B*.62,0,1.45,up).rotation.x=zh/2;h(J);for(let B=0;B<3;B++){let F=t(f);for(let ce=0;ce<8;ce++){let $=u(-2.7,2.7),le=u(-.9,.9),ne=u(-.94,.94);o(F,$,le,ne,.38,.15,.11,B?16749140:up),l(F,$-.32,le,ne,.14,.18,.046,Js,!0)}h(F),v.push((ce,$)=>{let le=$*.42+B*2;F.position.set(8*hp(le),3.7+2*B+hp($),7*Ug(le)),F.rotation.y=le})}return h(x),(B,F)=>{f.visible=!!B.wet,B.wet&&(v.forEach(ce=>ce(B,B.env)),P.rotation.x=B.found?1.75:0,z.visible=!B.found,H.visible=!B.pearl,J.visible=B.cells.every(ce=>ce===1),J.position.y=F%1*.62,V.position.y=F%3-1)}}var{sin:on,cos:Bl,PI:bn,hypot:RM}=Math,dp=bn*2,$s=12985151,pp=1400917,fp=15136511,mp=2368076,os=13142343,dn=16772524,mo=6745855;var kh=[mo,16757053];function Fg(r,e){let{scene:t,group:n,batch:i,mesh:s,box:a,rock:o,orb:l,beam:c,cyl:h,glow:u,texture:d,rand:p}=e,m=r===1,g=n(t),f=[],x=[],v=[],_=[],S=[],A=[],P=m?3493762:5324920,z=(E,k,b,M,N,C,y,T=!1)=>s(E,new Bn(N,C,6,48),y,k,b,M,1,1,1,T);function H(E,k,b,M,N,C,y,T){z(E,k,b,M,N,C,y,T).rotation.x=bn/2}function V(E,k,b,M,N,C){let y=n(E,k,b,M);for(let T=0;T<5;T++){let U=dp*T/5;h(y,.45*N*on(U),.45*N*Bl(U),0,0,N*.34,N*1.04,C,5,!0).rotation.z=-U}return y.rotation.y=-bn/2,y}function J(E,k,b,M,N,C){let y=n(E,k,b,M);y.scale.setScalar(N),a(y,0,.39,0,1,.78,1,C),a(y,0,.79,0,1.07,.16,1.07,C),a(y,0,.45,0,1.09,.89,.13,dn,!0),a(y,0,.45,0,.13,.9,1.09,dn,!0);for(let T of[-1,1])z(y,0,1,.16*T,.16,.043,dn,!0).rotation.y=bn/2}let B=Ng(r,e),F=[],ce=m?Og(g,e):null,$=d(2048,1024,(E,k,b)=>{let M=E.createLinearGradient(0,0,0,b);(m?["#060f35","#143667","#5888af","#967eaa","#2a4269"]:["#110935","#332359","#79459d","#e68daa","#362966"]).forEach((y,T)=>M.addColorStop(T/4,y)),E.fillStyle=M,E.fillRect(0,0,k,b),E.globalCompositeOperation="lighter";for(let y=0;y<2;y++)for(let T=0;T<k;T+=2){let U=T/k,D=(.26+.09*y+.08*on(U*12+y)+.029*on(U*24))*b,ae=p(.14,.29)*b,K=m?"74,254,204":"133,98,251",Q=E.createLinearGradient(0,D-ae,0,D+32);Q.addColorStop(0,"rgba("+K+",0)"),Q.addColorStop(.88,"rgba("+K+","+(.14+.12*on(U*28))+")"),Q.addColorStop(1,"rgba("+K+",0)"),E.fillStyle=Q,E.fillRect(T,D-ae,2,ae+32)}for(let y=0;y<2400;y++){let T=p(0,k),U=p(0,b*.74),D=p(.4,2.2);E.fillStyle="rgba(255,241,209,"+p(.2,.96)+")",E.fillRect(T,U,D,D),y%30===0&&(E.fillRect(T-5,U,12,1),E.fillRect(T,U-5,1,12))}if(E.globalCompositeOperation="source-over",m)for(let y=0;y<3;y++){E.fillStyle=["#6089a5","#415f8c","#304a74"][y],E.beginPath(),E.moveTo(0,b);for(let T=0;T<=80;T++)E.lineTo(T*k/80,b*(.52+.08*y+.05*on(T*.5+y)+p(-.055,.06)));E.lineTo(k,b),E.fill()}E.translate(k*.736,b*.215),E.rotate(-.33);let N=m?58:136;E.shadowColor="#ffedc2",E.shadowBlur=37;let C=E.createLinearGradient(0,-N,0,N);if(C.addColorStop(0,"#fff5ca"),C.addColorStop(1,m?"#ffeacc":"#d87cbb"),E.fillStyle=C,E.beginPath(),E.arc(0,0,N,0,dp),E.fill(),!m)for(let y=0;y<3;y++)E.beginPath(),E.ellipse(0,0,N*(1.62+.1*y),N*(.32+y*.024),0,-.93,bn+.93),E.strokeStyle="#fff0c9",E.lineWidth=y===1?8:2,E.stroke()});for(let E=0;E<5;E++){let k=An(r,E),b=n(g,k.x,k.y,k.z),M=n(b);if(f.push(b),F.push(B(b,M,E)),i(M),Ss(r,E).forEach((y,T)=>{let U=n(b,y.x-k.x,y.y-k.y,y.z-k.z),D=n(U),ae=n(U),K=n(U),Q=y.phase===void 0?dn:kh[y.phase];if(y.act!=="freeze"&&(h(D,0,-.22,0,y.r,y.r*.94,.44,m&&E===2?3182014:mp,24),h(D,0,-.44,0,y.r*.94,y.r*.8,.09,Q,24,!0),(!m||E!==0)&&h(D,0,-.82,0,1.22,.2,.7,P,8)),m&&E===0){for(let me of[-1,1])a(D,0,-y.y/2+k.y/2,me*.81,.21,y.y-k.y,.21,8144952,e.timber);h(D,0,-.12,0,y.r,y.r,.22,9986125,12,e.timber)}if(!m&&E===4&&T===1){l(D,0,-.88,0,2.34,1,1.71,6585019),l(D,0,-1.37,0,2,.68,1.32,11394047);for(let me of[-1,1])l(D,1.57,-.66,1.23*me,.12,.13,.12,dn,!0),l(D,-.51,-1,1.74*me,1.04,.14,.65,8545981).rotation.y=.64*me,l(D,-2.6,-.72,me*.71,.91,.14,.5,8366541).rotation.y=.76*me}if(!m&&E===3)for(let me=0;me<12;me++){let De=me*bn/6;a(D,1.55*Bl(De),-.16,1.55*on(De),.53,.23,.24,os).rotation.y=-De}if(H(D,0,.046,0,1.16,.038,Q,!0),H(D,0,.05,0,.94,.02,os),m&&E===0)J(ae,0,0,0,.96,[16758819,$s,pp][T]);else if(m&&E===1){h(ae,0,.57,0,.31,.52,.79,16435782,18),l(ae,0,.91,0,.32,.26,.32,os),l(ae,0,.12,0,.15,.16,.15,dn,!0),H(ae,0,.18,0,.51,.06,dn,!0);for(let me of[-1,1])l(ae,0,1.21,.21*me,.12,.14,.28,$s)}else if(m&&E===2)for(let me=-1;me<2;me++)o(ae,0,.4,.36*me,.22,me?.44:.89,.23,5091306).rotation.x=me*.34;else m||y.act==="freeze"?V(ae,0,.58,0,.6,Q):(z(ae,0,.59,0,.53,.043,Q,!0).rotation.y=bn/2,o(ae,0,.59,0,.24,.43,.24,Q,!0));H(K,0,.093,0,1.32,.039,Q,!0);for(let me of[-1,1])h(K,0,1.33,me*1.18,.014,.014,2.5,Q,6,!0);V(K,0,2.79,0,.25,Q),i(D),i(ae),i(K);let Te=u(K,0,.68,0,2.54,Q),Re=n(U);H(Re,0,.04,0,y.r,.031,Q,!0),i(Re),x.push({q:U,head:ae,active:K,i:E,j:T,base:D,c:k,aura:Te,m:y,outline:Re,dynamic:y.act==="freeze"||!m&&E===4&&T===1})}),va(r,E).forEach((y,T)=>{let U=n(g,y.x,y.y+.8,y.z);o(U,0,0,0,.135,.26,.135,dn,!0),i(U),u(U,0,0,0,1.42),S.push({g:U,p:y,k:E*3+T})}),E===4)continue;let N=n(g),C=n(N);if(_.push(N),si(r,E))for(let y of xa(E)){let T=n(N,y.x,y.y,y.z),U=n(T),D=kh[y.phase];h(U,0,-.22,0,1.94,1.73,.44,mp,16),h(U,0,-.88,0,1.67,.23,.89,P,8),H(T,0,.02,0,1.88,.081,D,!0);for(let ae of[.6,1.5])H(U,0,.018,0,ae,.032,D,!0);i(U),le(T,U),v.push({disc:U,phase:y.phase})}else{if(hr(r,E))for(let y of[-1,1])for(let T=0;T<80;T++){let U=T/80;if(y<0&&U>.35&&U<.65||y>0&&(U<.17||U>.83))continue;let D=pn(r,E,U),ae=y>0?16730707:3333119,K=z(C,D.x,D.y+3.84,D.z+y*1.35*on(bn*U),.205,.048,T%4?os:ae,T%4===0);K.scale.x=1.53,K.rotation.x=T%2?bn/2:0,T%7===0&&l(C,D.x,D.y+3.26,D.z+y*1.35*on(bn*U),.18,.27,.18,ae,!0)}else for(let y=0;y<52;y++){let T=pn(r,E,y/52),U=pn(r,E,(y+1)/52);for(let D of[-1,1])c(C,[T.x,T.y-.04,T.z+2.28*D],[U.x,U.y-.04,U.z+2.28*D],.065,m?os:7786492),y%3===0&&l(C,T.x,T.y+.07,T.z+2.28*D,.112,.112,.112,dn,!0);if(m){let D=a(C,(T.x+U.x)/2,(T.y+U.y)/2-.12,(T.z+U.z)/2,.58,.15,4.66,y%5===0?9916498:9523254);D.rotation.z=Math.atan2(U.y-T.y,U.x-T.x)}else y%8===0&&Math.abs(y-16)>2&&Math.abs(y-40)>2&&(z(C,T.x,T.y+1.37,T.z,2.71,.03,os,!0).rotation.y=bn/2)}for(let y of iu(r,E)){let T=pn(r,E,y.t),U=n(N);if(A.push({gate:U,i:E}),y.type==="lane"){a(U,T.x,T.y+.65,T.z-y.side*.99,.19,1.27,2.56,$s);for(let D=0;D<6;D++)a(U,T.x,T.y+.63,T.z-y.side*(D*.4),.21,1.02,.17,fp).rotation.x=-.36;l(U,T.x,T.y+1.04,T.z+y.side*1.69,.2,.35,.2,dn,!0)}else if(y.type==="jump")a(U,T.x,T.y+.45,T.z,.31,.75,4.4,$s),a(U,T.x,T.y+.85,T.z,.33,.093,4.44,dn,!0);else if(y.type==="phase"){for(let D of[1.95,2.18])z(U,T.x,T.y+1.45,T.z,D,.106,kh[y.side],!0).rotation.y=bn/2;V(U,T.x,T.y+2.81,T.z,.47,kh[y.side])}i(U)}for(let y of[0,1]){let T=pn(r,E,y);H(C,T.x,T.y+.17,T.z,1.16,.052,dn,!0)}i(C)}}function le(E,k){E.remove(k),i(E),E.add(k)}let ne=n(g);if(m){a(ne,0,-.02,0,1.8,.13,.88,$s);for(let E of[-1,1])a(ne,0,-.12,E*.42,2,.11,.08,os),z(ne,1,.14,.42*E,.27,.05,dn,!0),a(ne,-.12,.12,.42*E,1.56,.19,.06,$s);J(ne,-.66,0,0,.51,pp)}else H(ne,0,0,0,.85,.052,mo,!0),H(ne,0,0,0,1.11,.027,dn,!0);i(ne);let re=n(g),Y=n(g);if(m){for(let E of[-1,1])c(re,[0,0,E*.55],[0,3.89,0],.042,os),a(re,0,-.055,E*.28,1.21,.13,.56,pp);z(re,0,3.62,0,.33,.08,dn,!0),i(re),H(Y,0,0,0,.54,.021,mo,!0),i(Y)}let te=n(g);if(H(te,0,.12,0,.72,.036,mo,!0),m){l(te,0,.48,0,.46,.5,.46,fp),l(te,0,1.1,0,.34,.34,.34,fp),h(te,0,.85,0,.38,.38,.14,$s);for(let E of[-1,1])l(te,-.3,1.16,.125*E,.038,.038,.038,mp);h(te,-.4,1.075,0,.01,.065,.29,16749857).rotation.z=bn/2}else o(te,0,.84,0,.46,.9,.46,mo,!0);i(te);let ue=n(g),be=An(r,4);ue.position.set(be.x+(m?.32:7.7),be.y+(m?9.69:10),be.z);for(let E=0;E<24;E++){let k=dp*E/24;V(ue,4*Bl(k),4*on(k),0,E%2?.13:.29,E%3?dn:mo)}i(ue),u(ue,0,0,0,12);let ge=n(g),O=n(ge,-3.3,0,0),X=n(ge);if(m)ge.visible=!1;else{l(X,.5,0,0,3.05,1.12,1.17,5268402),l(X,.78,-.42,0,2.67,.77,1.09,12184319),h(X,-2.45,0,0,.25,.84,2.63,5268402).rotation.z=bn/2;for(let E of[-1,1]){l(O,-.79,0,.87*E,1.1,.132,.54,9534668).rotation.y=E*.67,l(X,-.1,-.55,1.2*E,1.38,.16,.54,6840505).rotation.y=E*.71,l(X,2.09,.12,.96*E,.12,.12,.064,dn,!0);for(let k=0;k<12;k++)l(X,1.65-k*.21,.3+.12*on(k),1.11*E,.045,.045,.045,dn,!0)}i(X),i(O)}function L(E,k,b){ce?.(E,k),re.visible=!!E.hanging,re.position.set(E.x,E.y,E.z),Y.visible=m&&!!E.pearl,Y.position.set(E.x,E.y+1.91,E.z),f.forEach((M,N)=>{M.visible=!E.wet&&Math.abs(N-E.i)<2&&Math.abs(E.x-An(r,N).x)<37,M.visible&&F[N](E)}),_.forEach((M,N)=>M.visible=!E.wet&&E.flags[N]&&Math.abs(N-E.i)<2);for(let{gate:M,i:N}of A)M.visible=E.rail?.i===N||E.i===N;for(let{disc:M,phase:N}of v)M.visible=E.phase===N;for(let{q:M,i:N,j:C,head:y,active:T,base:U,c:D,aura:ae,dynamic:K,m:Q,outline:Te}of x){if(K){let me=Ss(r,N,E.env)[C];M.position.set(me.x-D.x,me.y-D.y,me.z-D.z)}let Re=!m&&N===3;M.visible=!(m&&N===2&&C>0&&!E.flags[2]),U.visible=E.flags[N]||m||N!==0&&N!==4||Q.phase===E.phase,Te.visible=!U.visible,y.visible=Re?E.flags[N]||!!(E.dials&1<<C):C>=E.parts[N],T.visible=!Re&&!(m&&!N)&&N===E.i&&C===E.parts[N],y.position.y=.24+.12*on(k*2+C),y.rotation.y=.45*on(k+C),ae.material.opacity=.66+.27*on(k*3),T.position.y=.06*on(3*k)}if(ne.visible=!!E.rail&&!E.hanging,ne.position.set(E.x,E.y,E.z),ne.rotation.y=-Math.atan2(E.dir[1],E.dir[0]),te.visible=!!E.echo,E.echo){let M=E.lens?E.reflected:E.echo;te.position.set(M.x,M.y,M.z),te.scale.setScalar(E.lens&&E.locked&&E.freeze?1.55:1)}S.forEach(({g:M,k:N,p:C})=>{M.visible=!E.wet&&!E.collected.has(N)&&Math.abs(C.x-E.x)<32,M.position.y=C.y+.82+.17*on(k*2+N)}),ge.position.set(E.x+16+4*on(k*.19),E.y+4.7+1.43*on(k*.67),E.z+10*Bl(k*.21)),ge.rotation.y=bn/2+.42*on(k*.21),ge.rotation.z=.14*Bl(k*.67),O.rotation.z=.42*on(k*1.55),ue.visible=b>0,ue.rotation.set(k*.4,bn/2,.4),ue.scale.setScalar(.01+b)}return{root:g,sky:$,draw:L}}function zg(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new vt,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Bg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][d]);let m=Bg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Bg(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Ut(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<t;m++){let g=h.getComponent(d,m);o.setComponent(d+u,m,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function gp(r,e){if(e===zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===lo||e===Dl){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===lo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Gh=class extends Xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Fp(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=wr.extractUrlBase(e);a=wr.resolveURL(c,this.path)}else a=wr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new to(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wg){try{a[mt.KHR_BINARY_GLTF]=new Bp(e)}catch(u){i&&i(u);return}s=JSON.parse(a[mt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:a[u]=new Mp;break;case mt.KHR_DRACO_MESH_COMPRESSION:a[u]=new zp(s,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:a[u]=new kp;break;case mt.KHR_MESH_QUANTIZATION:a[u]=new Gp;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function L1(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yp=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new is(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vs(h),c.distance=u;break;case"spot":c=new wl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Mp=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ht))}return Promise.all(i)}},bp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(s)}},Tp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},wp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ht)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Rp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(o[0],o[1],o[2],fn),Promise.all(s)}},Cp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(o[0],o[1],o[2],fn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ht)),Promise.all(s)}},Lp=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Pp=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Dp=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Np=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Up=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Op=class{constructor(e){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Fp=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let m of u){let g=new Xe,f=new I,x=new yn,v=new I(1,1,1),_=new al(m.geometry,m.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,g.compose(f,x,v));for(let S in l)if(S==="_COLOR_0"){let A=l[S];_.instanceColor=new Kr(A.array,A.itemSize,A.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&m.geometry.setAttribute(S,l[S]);Nt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Wg="glTF",zl=12,kg={JSON:1313821514,BIN:5130562},Bp=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-zl,s=new DataView(e,zl),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===kg.JSON){let c=new Uint8Array(e,zl+a,o);this.content=n.decode(c)}else if(l===kg.BIN){let c=zl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Hp[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Hp[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=go[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let m in p.attributes){let g=p.attributes[m],f=l[m];f!==void 0&&(g.normalized=f)}u(p)},o,c,fn,d)})})}},kp=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Gp=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},Vh=class extends Tr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,m=e*c,g=m-c,f=-2*p+3*d,x=p-d,v=1-f,_=x-d+u;for(let S=0;S!==o;S++){let A=a[g+S+o],P=a[g+S+l]*h,z=a[m+S+o],H=a[m+S]*h;s[S]=v*A+_*P+f*z+x*H}return s}},P1=new yn,Vp=class extends Vh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return P1.fromArray(s).normalize().toArray(s),s}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gg={9728:Kn,9729:Fn,9984:yh,9985:ro,9986:Ws,9987:Zi},Vg={33071:qr,33648:Yr,10497:ki},xp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},D1={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Is},vp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function N1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ci({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rs})),r.DefaultMaterial}function Qs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function U1(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function O1(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function F1(r){let e,t=r.extensions&&r.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_p(t.attributes):e=r.indices+":"+_p(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+_p(r.targets[n]);return e}function _p(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Wp(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function B1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var z1=new Xe,jp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new L1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new ns(this.options.manager):this.textureLoader=new El(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new to(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Qs(s,o,i),Ji(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(wr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=xp[i.type],o=go[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ut(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=xp[i.type],c=go[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,f;if(p&&p!==u){let x=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,_=t.cache.get(v);_||(g=new c(o,x*p,i.count*p/h),_=new Ns(g,p/h),t.cache.add(v,_)),f=new Zr(_,l,d%p/h,m)}else o===null?g=new c(i.count*l):g=new c(o,d,i.count*l),f=new Ut(g,l,m);if(i.sparse!==void 0){let x=xp.SCALAR,v=go[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,A=new v(a[1],_,i.sparse.count*x),P=new c(a[2],S,i.sparse.count*l);o!==null&&(f=new Ut(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let z=0,H=A.length;z<H;z++){let V=A[z];if(f.setX(V,P[z*l]),l>=2&&f.setY(V,P[z*l+1]),l>=3&&f.setZ(V,P[z*l+2]),l>=4&&f.setW(V,P[z*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=m}return f})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Gg[d.magFilter]||Fn,h.minFilter=Gg[d.minFilter]||Zi,h.wrapS=Vg[d.wrapS]||ki,h.wrapT=Vg[d.wrapT]||ki,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kn&&h.minFilter!==Fn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let m=d;t.isImageBitmapLoader===!0&&(m=function(g){let f=new rn(g);f.needsUpdate=!0,d(f)}),t.load(wr.resolveURL(u,s.path),m,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ji(u,a),u.userData.mimeType=a.mimeType||B1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new $r,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Xa,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ci}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){let u=i[mt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ht)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=zt);let h=s.alphaMode||vp.OPAQUE;if(h===vp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===vp.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==un&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==un&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==un){let u=s.emissiveFactor;o.emissive=new ke().setRGB(u[0],u[1],u[2],fn)}return s.emissiveTexture!==void 0&&a!==un&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ht)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Ji(u,s),t.associations.set(u,{materials:e}),s.extensions&&Qs(i,u,s),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Hg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=F1(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Hg(new vt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?N1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,m=h.length;p<m;p++){let g=h[p],f=a[p],x,v=c[p];if(f.mode===fi.TRIANGLES||f.mode===fi.TRIANGLE_STRIP||f.mode===fi.TRIANGLE_FAN||f.mode===void 0)x=s.isSkinnedMesh===!0?new il(g,v):new bt(g,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),f.mode===fi.TRIANGLE_STRIP?x.geometry=gp(x.geometry,Dl):f.mode===fi.TRIANGLE_FAN&&(x.geometry=gp(x.geometry,lo));else if(f.mode===fi.LINES)x=new ol(g,v);else if(f.mode===fi.LINE_STRIP)x=new Os(g,v);else if(f.mode===fi.LINE_LOOP)x=new ll(g,v);else if(f.mode===fi.POINTS)x=new Fs(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(x.geometry.morphAttributes).length>0&&O1(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Ji(x,s),f.extensions&&Qs(i,x,f),t.assignFinalMaterial(x),u.push(x)}for(let p=0,m=u.length;p<m;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Qs(i,u[0],s),u[0];let d=new Zn;s.extensions&&Qs(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,m=u.length;p<m;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Vd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new qi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Xe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sl(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],m=i.samplers[p.sampler],g=p.target,f=g.node,x=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],m=u[2],g=u[3],f=u[4],x=[];for(let _=0,S=d.length;_<S;_++){let A=d[_],P=p[_],z=m[_],H=g[_],V=f[_];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let J=n._createAnimationTracks(A,P,z,H,V);if(J)for(let B=0;B<J.length;B++)x.push(J[B])}let v=new bl(s,void 0,x);return Ji(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,z1)});for(let p=0,m=u.length;p<m;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new ja:c.length>1?h=new Zn:c.length===1?h=c[0]:h=new Nt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Ji(h,s),s.extensions&&Qs(n,h,s),s.matrix!==void 0){let u=new Xe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Zn;n.name&&(s.name=i.createUniqueName(n.name)),Ji(s,n),n.extensions&&Qs(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof mn||d instanceof rn)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];ls[s.path]===ls.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ls[s.path]){case ls.weights:c=Hi;break;case ls.rotation:c=Wi;break;case ls.translation:case ls.scale:c=ji;break;default:n.itemSize===1?c=Hi:c=ji;break}let h=i.interpolation!==void 0?D1[i.interpolation]:Ls,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let m=new c(l[d]+"."+ls[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wp(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wi?Vp:Vh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function k1(r,e,t){let n=e.attributes,i=new Cn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=Wp(go[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let g=Wp(go[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new In;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Hg(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Hp[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return gt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Ji(r,e),k1(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?U1(r,e.targets,t):r})}var ea=Math.abs,{sin:Le,cos:_t,PI:ct}=Math,cs=2*ct,mi=I,jg=32140;function Ee(r=0,e=1){return r+(e-r)*(jg=Math.imul(jg,1664525)+1013904223>>>0)/4294967296}function Lt(r){return r[Math.floor(Ee()*r.length)]}var G1=15982510,At=8674121,xo=11511685,Ir=2444352,Xp=2120281,Pt=14853961;function Lr(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new cl(n);return i.colorSpace=Ht,i}async function Xg(r,e=()=>{}){let t=new Nh({canvas:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),n=new Ha,i=new Jt,s=new qi,a=1,[o,l,c]=await Promise.all([new ns().loadAsync("./assets/garden.png"),new ns().loadAsync("./assets/surfaces.png"),new Gh().loadAsync("./assets/lumi.glb")]),h=o;h.colorSpace=Ht,n.background=h,t.shadowMap.enabled=!0,t.shadowMap.type=Al;let u=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,d=u&&Math.min(innerWidth,innerHeight)<=390,p=d?.76:1;function m(){let w=r.clientWidth,ee=r.clientHeight;if(!w||!ee)return;a=w/ee;let ie=Math.min(Math.max(1,window.devicePixelRatio||1),u?2.5:3,Math.sqrt((u?36e5:835e4)/(w*ee)));t.setPixelRatio(ie*p),t.setSize(w,ee,!1),h.repeat.set(Math.min(1,a*.425),Math.min(.85,1.98/a))}m(),n.fog=new nl(16768692,.032);let g=new is(16771778,2.6);n.add(g,g.target),g.castShadow=!0,g.shadow.mapSize.setScalar(d?768:u?1536:2048),Object.assign(g.shadow.camera,{left:-13,right:13,bottom:-13,top:13,near:.1,far:53}),g.shadow.bias=-28e-5,g.shadow.normalBias=.018,g.shadow.camera.updateProjectionMatrix();let f=new Sl(16775935,9937865,1.43);n.add(f);let x=new is(16767878,1.32);x.position.set(6,3,1),n.add(x);let v=new Vs(16749092,1.24,2.26);n.add(v);function _(w,ee=1,ie=ee){let Z=l.image,q=Z.width*.5,W=Z.height*.5,G=Lr(Math.round(q)-8,Math.round(W)-8,(se,ve,de)=>se.drawImage(Z,w%2*q+4,(w>>1)*W+4,ve,de,0,0,ve,de));return G.wrapS=G.wrapT=Yr,G.repeat.set(ee,ie),G.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),G}let S=_(2),A=_(1,1,.48),P=_(3,4,2),z=_(0,.38),H=(w,ee,ie=.83)=>new ci({vertexColors:!0,map:w,bumpMap:w,bumpScale:ee,roughness:ie,side:zt}),V=new ts({vertexColors:!0,side:zt}),J=H(S,.047),B=H(A,.021),F=H(z,.032),ce=new ci({vertexColors:!0,roughness:.33,metalness:.35}),$=new un({vertexColors:!0,side:zt}),le=Lr(96,96,(w,ee)=>{let ie=w.createRadialGradient(48,48,1,48,48,47);ie.addColorStop(0,"#fffce8"),ie.addColorStop(.19,"#ffc45296"),ie.addColorStop(.52,"#fbce682e"),ie.addColorStop(1,"#ffb33100"),w.fillStyle=ie,w.fillRect(0,0,ee,ee)}),ne=Lr(64,64,w=>{let ee=w.createRadialGradient(32,32,0,32,32,32);ee.addColorStop(0,"#112d26cf"),ee.addColorStop(1,"#12272200"),w.fillStyle=ee,w.fillRect(0,0,64,64)});function re(w,ee=0,ie=0,Z=0){let q=new Zn;return q.position.set(ee,ie,Z),w.add(q),q}function Y(w,ee,ie,Z,q,W=16768900){let G=new Wa(new Us({map:le,color:W,transparent:!0,depthWrite:!1,blending:as}));return G.position.set(ee,ie,Z),G.scale.setScalar(q),w.add(G),G}function te(w,ee,ie,Z,q,W){let G=new bt(new Qn(q,W),new un({map:ne,transparent:!0,depthWrite:!1}));return G.rotation.x=-ct/2,G.position.set(ee,ie,Z),w.add(G),G}let ue=new br,be=new Vi(1,0),ge=new es(1,12,8),O=new Vi(1,0),X=new Map([[At,B],[xo,J],[Pt,ce]]);function L(w,ee,ie,Z,q,W,G,se,ve,de=!1){let pe=new bt(ee,de===!0?$:de||X.get(ie)||V);return pe.userData.col=ie,pe.position.set(Z,q,W),pe.scale.set(G,se,ve),w.add(pe),pe}let E=(w,ee,ie,Z,q,W,G,se,ve)=>L(w,ue,se,ee,ie,Z,q,W,G,ve),k=(w,ee,ie,Z,q,W,G,se,ve)=>L(w,be,se,ee,ie,Z,q,W,G,ve),b=(w,ee,ie,Z,q,W,G,se,ve)=>L(w,ge,se,ee,ie,Z,q,W,G,ve),M=(w,ee,ie,Z,q,W,G,se,ve=18,de)=>L(w,new zs(q,W,1,ve),se,ee,ie,Z,1,G,1,de);function N(w,ee,ie,Z,q){let W=new mi(...ee),G=new mi(...ie),se=M(w,...W.clone().lerp(G,.5).toArray(),Z,Z,W.distanceTo(G),q,6);return se.quaternion.setFromUnitVectors(new mi(0,1,0),G.sub(W).normalize()),se}function C(w){let ee=new Map;w.updateWorldMatrix(!0,!0);let ie=w.matrixWorld.clone().invert();w.traverse(Z=>{if(Z.userData.col===void 0)return;let q=Z.geometry.clone();if(q.applyMatrix4(new Xe().multiplyMatrices(ie,Z.matrixWorld)),Z.material===B){let de=q.attributes.uv,pe=Ee(0,2),Ae=Ee(0,2);for(let Ce=0;Ce<de.count;Ce++)de.setXY(Ce,pe+de.getX(Ce)*.78,Ae+de.getY(Ce)*.67)}let W=new ke(Z.userData.col),G=q.attributes.position.count,se=new Float32Array(G*3),ve=q.attributes.normal;for(let de=0;de<G;de++){let pe=.88+.12*ve.getY(de);se[de*3]=W.r*pe,se[de*3+1]=W.g*pe,se[de*3+2]=W.b*pe}q.setAttribute("color",new Ut(se,3)),ee.has(Z.material)||ee.set(Z.material,[]),ee.get(Z.material).push(q)}),w.clear(),ee.forEach((Z,q)=>{let W=Z.some(se=>se.index)&&Z.some(se=>!se.index),G=new bt(zg(W?Z.map(se=>se.index?se.toNonIndexed():se):Z),q);G.receiveShadow=G.castShadow=q!==$,w.add(G)})}let y=[],T=[],U=[],D=[],ae=[],K=[],Q=[],Te=[],Re=[],me=[];function De(w,ee,ie,Z,q,W){E(w,ee,ie,Z,q+.095,W+.09,.09,At),E(w,ee,ie,Z+.055,q,W,.04,16767865,!0),E(w,ee,ie,Z+.085,.04,W,.04,At),E(w,ee,ie,Z+.08,q,.04,.04,At),E(w,ee,ie-W*.55,Z+.1,q*1.34,.08,.18,At)}function Ge(w,ee,ie,Z){let q=re(w,ee,0,ie);q.scale.setScalar(Z),q.rotation.y=ie>0?-2.1:-1.05,E(q,0,.77,0,2.6,1.6,1.9,16771004,J);for(let W=0;W<10;W++)E(q,0,1.64+W*.093,0,2.56-W*.25,.1,1.86,16771004,J);for(let W of[-1,1]){E(q,.75*W,2.06,0,1.96,.19,2.26,Xp).rotation.z=-W*.674;for(let G=0;G<6;G++)E(q,W*(.17+G*.265),2.63-G*.207,0,.33,.07,2.3,Lt([3707268,4952189,3309694])).rotation.z=-W*.635;E(q,W*1.24,.8,.97,.11,1.65,.11,At),De(q,.81*W,.9,1,.42,.61);for(let G=0;G<5;G++)E(q,.81*W+.104*(G-2),.37,1.073,.092,.25,.14,At);for(let G=0;G<13;G++)k(q,.81*W+Ee(-.26,.26),Ee(.45,.59),1.16,.065,.062,.087,G%4?Ir:G1);for(let G=0;G<4;G++)E(q,W*1.25,.18+G*.19,1,.23,.152,.14,xo);N(q,[W*.06,2.51,1.05],[W*.97,1.6,1.05],.046,At);for(let G=0;G<22;G++)k(q,W*(1.21+Ee(-.17,.16)),Ee(.12,1.33),1.11,.067,.116,.062,Lt([Ir,6520904,7833660]))}E(q,0,.54,1,.6,1.16,.09,At),b(q,.18,.55,1.06,.045,.045,.045,Pt),E(q,0,1.6,1,2.6,.12,.1,At),De(q,0,1.98,1,.32,.35),E(q,.8,2.43,-.39,.35,1.08,.35,xo),E(q,.8,2.98,-.39,.48,.14,.48,At)}function We(w,ee,ie,Z,q=!1){let W=re(w,ie,0,Z),G=q?5.9:4.1;M(W,0,G/2,0,.78,1.12,G,16773077,32,J);for(let se of[.18,G*.77,G])M(W,0,se,0,1.19-.33*se/G,1.19-.33*se/G,.14,Ir,18);for(let se=0;se<88;se++){let ve=Ee(0,6.28),de=Ee(.2,G),pe=1.13-de/G*.34;E(W,Le(ve)*pe,de,_t(ve)*pe,Ee(.125,.29),.087,.02,Lt([13285004,14799272,13347192])).rotation.y=ve}for(let se=0;se<3;se++)De(W,0,.73+se*1.19,1.08-se*.094,.3,.52);if(q){M(W,0,G,0,1.18,1.18,.2,At,20),M(W,0,G+.61,0,.72,.72,1.19,16768915,16,!0);for(let se=0;se<10;se++)M(W,.76*Le(cs*se/10),G+.57,.76*_t(cs*se/10),.052,.055,1.22,Ir);G+=1.2}else{let se=re(ee,ie,G-.47,Z+1.26);for(let ve=0;ve<4;ve++){let de=re(se);de.rotation.z=ve*ct/2,E(de,0,1.33,0,.084,2.75,.082,At),E(de,-.26,1.73,.004,.48,1.77,.036,16772289),E(de,-.49,1.73,.017,.032,1.8,.038,At);for(let pe=0;pe<7;pe++)E(de,-.245,.86+pe*.29,.046,.53,.026,.03,At)}b(se,0,0,.04,.23,.23,.2,Pt),C(se),T.push(se),M(W,0,G-.47,.97,.1,.1,.74,At).rotation.x=ct/2}M(W,0,G+.55,0,.07,1.07,1.19,Xp,36),M(W,0,G+1.12,0,.026,.047,.73,Pt),b(W,0,G+1.48,0,.105,.105,.105,Pt)}function $e(w,ee,ie,Z,q){let W=new Ka(ee.map(G=>new mi(...G)));return L(w,new eo(W,Math.max(8,ee.length*3),ie,7,!1),Z,0,0,0,1,1,1,q),W}let st=(w,ee,ie,Z,q,W,G,se=!1,ve=cs)=>L(w,new Bn(q,W,8,48,ve),G,ee,ie,Z,1,1,1,se);function xt(w,ee,ie){let Z=re(w,ee,0,ie);Z.rotation.y=-ct/2;for(let q of[-1,1]){for(let W=0;W<7;W++)E(Z,q*1.65,.18+W*.346,0,.47,.344,.75,16773070,J);for(let W of[.08,.26,2.32,2.49])E(Z,q*1.65,W,0,.69,.139,.94,W===2.32?Pt:xo);for(let W of[.3,.45])M(Z,q*1.65,1.32,W,.087,.101,2.32,Pt);for(let W=0;W<19;W++)b(Z,q*1.63,.35+W*.106,.534,.025,.036,.024,16772529,!0)}for(let q=0;q<19;q++){let W=(q+.5)*ct/19;E(Z,1.65*_t(W),2.5+1.65*Le(W),0,q===9?.9:.57,.277,.86,q===9?Pt:16772825,J).rotation.z=W}for(let q of[1.39,1.67,1.9])st(Z,0,2.5,.45,q,.043,q===1.39?16770453:Pt,q===1.39,ct);for(let q=0;q<60;q++){let W=(q+.5)*ct/60;E(Z,1.8*_t(W),2.5+1.8*Le(W),.46,q%5?.062:.155,.031,.05,16773038,!0).rotation.z=W}for(let q=0;q<37;q++){let W=Ee(.48,ct),G=1.92*_t(W),se=2.53+1.89*Le(W);if(k(Z,G,se,Ee(-.3,.35),.215,Ee(.12,.28),.32,Lt([7441456,3560233,12371032])),q%3===0)for(let ve=0;ve<Ee(3,11);ve++)L(Z,O,8498499,G+.11*Le(ve*2.37),se-ve*.109,.56,.09,.148,.034).rotation.z=.63*Le(ve*3.42)}}let Ue=Lr(256,256,(w,ee,ie)=>{let Z=w.createLinearGradient(0,ie,0,0);Z.addColorStop(0,"#c85f24"),Z.addColorStop(.54,"#ffe7bc"),Z.addColorStop(.93,"#fffbee"),Z.addColorStop(1,"#ffcfa3"),w.fillStyle=Z,w.fillRect(0,0,ee,ie);for(let q=0;q<265;q++){let W=Ee(0,ee);w.strokeStyle=Lt(["#ad331825","#f5712438","#ffffff4e","#ffda6640"]),w.beginPath(),w.moveTo(128+(W-128)*.64,ie),w.quadraticCurveTo(W,165,W+Ee(-8,8),Ee(-12,111)),w.lineWidth=Ee(.35,1.75),w.stroke()}}),qe=Lr(256,256,(w,ee,ie)=>{let Z=w.createLinearGradient(0,ie,0,0);Z.addColorStop(0,"#737352"),Z.addColorStop(.5,"#c9da89"),Z.addColorStop(1,"#fff770"),w.fillStyle=Z,w.fillRect(0,0,ee,ie),w.strokeStyle="#fff6c083",w.lineWidth=5,w.beginPath(),w.moveTo(128,255),w.lineTo(128,0),w.stroke();for(let q=0;q<29;q++)for(let W of[-1,1])w.beginPath(),w.moveTo(128,q*10),w.quadraticCurveTo(128+55*W,q*10-14,128+133*W,q*10-92),w.strokeStyle="#edff9761",w.lineWidth=1,w.stroke()}),ht=new ts({vertexColors:!0,side:zt,map:Ue,emissive:4134921}),Vt=new ts({vertexColors:!0,side:zt,map:qe}),Ve={value:0};for(let w of[ht,Vt])w.onBeforeCompile=ee=>{ee.uniforms.breeze=Ve,ee.vertexShader=`uniform float breeze;
`+ee.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float wind=breeze*1.63+position.x*1.7+position.z*1.34;
    transformed.x+=sin(wind)*uv.y*position.y*.013;
    transformed.y+=sin(1.31*wind)*uv.y*.017;
   `)};let yt=Lr(512,512,(w,ee,ie)=>{let Z=w.createLinearGradient(0,ie,0,0);Z.addColorStop(0,"#b16849"),Z.addColorStop(.44,"#ffd59c"),Z.addColorStop(1,"#ffebe2"),w.fillStyle=Z,w.fillRect(0,0,ee,ie);for(let q=0;q<2e4;q++)w.fillStyle=Lt(["#9c170728","#fffce334","#e643161c"]),w.fillRect(Ee(0,ee),Ee(0,ie),Ee(.4,3.1),Ee(.5,4.9))}),pt=H(yt,.006,.5);function xn(w,ee,ie){let Z=[],q=[],W=[];for(let se=0;se<=7;se++)for(let ve=-1;ve<=1;ve++){let de=se/7,pe=Math.pow(Math.max(.001,Le(de*ct)),ie?.87:.52)*(.84+de*.36);Z.push(w*de,w*(de*de*ee+Le(de*ct)*.19+.081*Math.abs(ve)*pe+.04*Le(de*12)*ve),ve*pe*w*(ie?.26:.178)),q.push((ve+1)*.5,de);let Ae=se*3+ve+1;ve<1&&se<7&&W.push(Ae,Ae+1,Ae+3,Ae+1,Ae+4,Ae+3)}let G=new vt;return G.setAttribute("position",new He(Z,3)),G.setAttribute("uv",new He(q,2)),G.setIndex(W),G.computeVertexNormals(),G}let xi=[xn(.28,.25),xn(.29,-.07),xn(.26,.38)],j=xn(.48,.065,!0),Ot=[[16737593,16759848,16774346,15488922],[16757033,16738826,16142897,16772245],[8741119,5403903,15236607,16763119],[6875610,5215483,13359871,12875238],[16730423,16760408,16745122,16773079]];function Xt(w,ee,ie,Z,q,W=!0){let G=re(w,ee,0,ie);G.scale.setScalar(Z),G.rotation.y=Ee(-.95,.95);let se=$e(G,[[0,0,0],[.035,.5,0],[-.08,.86,0],[0,1,0]],.019,4550959);for(let de=0;de<4;de++){let pe=de*2.4,Ae=se.getPoint(.2+de*.146);L(G,j,de%2?9026105:5150523,Ae.x,Ae.y,0,1,1,1,Vt).rotation.set(0,-pe,.44)}if(!W)return;let ve=re(G,0,1,0);ve.rotation.z=Ee(.2,1.19),ve.rotation.x=Ee(-.4,.4);for(let de=0;de<14;de++){let pe=de*cs/14,Ae=.041;L(ve,Lt(xi),q,_t(pe)*Ae,Ee(-.01,.022),Le(pe)*Ae,Ee(.77,1.13),1,1.13,ht).rotation.set(Ee(-.12,.12),-pe,Ee(-.13,.12))}if(b(ve,15177750,0,.048,0,.086,.065,.086),Z>1)for(let de=0;de<23;de++){let pe=de*2.4,Ae=.018*Math.sqrt(de);L(ve,O,16768859,_t(pe)*Ae,.116-Ae*.34,Le(pe)*Ae,.015,.021,.015)}}let Dt=new $a([[0,-.04],[.31,-.031],[.52,-.016],[.549,.02],[.514,.08],[.43,.216],[.31,.308],[.163,.361],[0,.374]].map(w=>new Me(...w)),28);function Ri(w,ee,ie,Z,q){let W=re(w,ee,0,ie);W.scale.setScalar(Z),M(W,0,.325,0,.099,.173,.691,16769712,14,J),b(W,0,.558,0,.22,.059,.22,16767895);let G=re(W,0,.64,0);G.rotation.z=Ee(-.19,.19),L(G,Dt,q,0,0,0,1,1,1,pt),b(G,0,0,0,.54,.087,.54,16764299);for(let se=0;se<24;se++){let ve=se*2.4,de=Math.sqrt(se/24)*.48,pe=.374*Math.sqrt(1-(de/.531)**2),Ae=Ee(.008,.034);L(G,O,16771511,_t(ve)*de,pe,Le(ve)*de,Ae,.011,Ae).rotation.set(0,-ve,-de*1.73)}return W}function rr(w,ee){let ie=[],Z=[],q=[],W=[],G=(de,pe,Ae,Ce,xe,Oe,je)=>{let Ie=ie.length/3,Ze=new ke(Oe),Et=Ce*_t(xe),_i=Ce*Le(xe);for(let Wn=0;Wn<=je;Wn++){let wn=Wn/je,wo=(1-.996*wn)*(je>1?.26+1.58*Math.sin(wn*2.35):1),Fe=Ae*wn*wn*.64;for(let cn of[-1,1]){ie.push(de+cn*Et*wo+Le(xe)*Fe,Ae*wn*(1.18-wn*.26)-.018,pe+cn*_i*wo-_t(xe)*Fe);let ni=(.24+wn*.88)*(cn<0?.87:1.1);Z.push(Ze.r*ni,Ze.g*ni,Ze.b*ni),q.push((cn+1)/2,wn)}let rt=Ie+Wn*2;Wn<je&&W.push(rt,rt+1,rt+2,rt+2,rt+1,rt+3)}};for(let de=0;de<1200;de++){let pe=Ee(-9.95,9.95),Ae=Ee(-5,5);if(ii(ee,pe)||Math.abs(pe)+.76*Math.max(0,Math.abs(Ae)-1.45)>10.25||Math.abs(Ae)<1.14)continue;let Ce=Ee(.09,.38)*Math.min(1,(Math.abs(Ae)-.88)*.77);for(let xe=0;xe<6;xe++)G(pe+Ee(-.14,.14),Ae+Ee(-.14,.14),Ce*Ee(.55,1.56),Ee(.012,.046),Ee(0,cs),Lt([9879346,9942081,5606171,3838511,11782716]),1)}for(let de=0;de<49;de++){let pe=Ee(-8.2,8.2),Ae=Lt([-1,1])*Ee(2,4.89);if(!ii(ee,pe))for(let Ce=0;Ce<9;Ce++)G(pe,Ae,Ee(.25,1.33)*(Math.abs(Ae)-1)*.46,Ee(.055,.225),Ce*2.4,Lt([2126407,3573289,6860343,6589220,10270017]),6)}let se=new vt;se.setAttribute("position",new He(ie,3)),se.setAttribute("color",new He(Z,3)),se.setAttribute("uv",new He(q,2)),se.setIndex(W),se.computeVertexNormals();let ve=new bt(se,V);ve.receiveShadow=!0,w.add(ve)}function us(w,ee){for(let[ie,Z]of ee===3?[[-10.43,-2.54],[2.54,10.43]]:[[-10.43,10.43]]){let q=ie<-9?2.7:0,W=Z>9?2.7:0,G=[[ie,-1.57],[ie+q,-5.14],[Z-W,-5.14],[Z,-1.57],[Z,1.57],[Z-W,5.14],[ie+q,5.14],[ie,1.57]],se=new Gi(G.map(([ve,de])=>new Me(ve,-de)));for(let[ve,de,pe,Ae]of[[-.09,.39,11394746,F],[-.51,1.66,11047809,J]]){let Ce=new Sr(se,{depth:de,bevelEnabled:!0,bevelSize:.09,bevelThickness:.08,bevelSegments:3});L(w,Ce,pe,0,ve-de,0,1,1,1,Ae).rotation.x=-ct/2}for(let ve=0;ve<8;ve++){let[de,pe]=G[ve],[Ae,Ce]=G[(ve+1)%8],xe=Math.ceil(Math.hypot(Ae-de,Ce-pe)*1.6);for(let Oe=0;Oe<xe;Oe++){let je=de+(Ae-de)*Oe/xe,Ie=pe+(Ce-pe)*Oe/xe,Ze=Ee(.54,1.04);if(k(w,je,-.96,Ie,.79,Ze,.76,Lt([9015939,8746600,9471608,7502711]),J).rotation.y=Ee(0,3),k(w,je*.979,-2.01,Ie*.92,1.05,Ee(.7,2.7),.84,7432033,J),k(w,je,-.32,Ie,.65,Ee(.19,.44),.55,Lt([8494905,5601321,6850101])),Ie>2)for(let Et=0;Et<Ee(4,17);Et++)L(w,O,6397490,je+.09*Le(Et),-.34-Et*.155,Ie+.74,.115,.212,.08).rotation.z=Le(Et*3.61)}}}for(let ie=0;ie<46;ie++){let Z=(ie-22.5)*.448;if(ii(ee,Z)||ee===2&&Z>-.22&&Z<4.3)continue;let q=re(w,Z,.018,.122*Le(Z)+Ee(-.08,.08)),W=Ee(2.02,2.66);q.rotation.y=ct/2+Ee(-.028,.028),E(q,0,-.032,0,W,.105,Ee(.391,.431),Lt([15320219,16768953,16700061,14330758]),B);for(let G of[-1,1])M(q,G*(W*.5-.156),.022,0,.038,.04,.021,5517347,8),M(q,G*(W*.5-.156),.035,0,.023,.026,.017,Pt,8)}for(let ie of[-1,1])for(let Z=0;Z<34;Z++){let q=Ee(-8,8),W=ie*Ee(1.55,4.2),G=Ee(.07,.45);ii(ee,q)||k(w,q,G*.35,W,G*1.28,G,G*1.35,11578004,J)}}function ds(w,ee){let ie=re(w,ee,-.05,5.2),Z=Lr(128,256,(de,pe,Ae)=>{de.fillStyle="#80b4ae",de.fillRect(0,0,pe,Ae);for(let Ce=0;Ce<140;Ce++){de.fillStyle=Lt(["#e4ffe594","#f7fff652","#508d9447"]);let xe=Ee(0,Ae),Oe=Ee(0,pe),je=Ee(.3,4),Ie=Ee(10,110);de.fillRect(Oe,xe,je,Ie),de.fillRect(Oe,xe-Ae,je,Ie)}});Z.wrapT=ki,Z.repeat.y=2;let q=new Qn(1.1,8,12,16),W=q.attributes.position;for(let de=0;de<W.count;de++){let pe=4-W.getY(de);W.setZ(de,.29*(1-Math.exp(-2*pe))+.042*Le(de*3.866)),W.setX(de,W.getX(de)*(1+pe*.055))}let G=Lr(2,128,(de,pe,Ae)=>{let Ce=de.createLinearGradient(0,0,0,Ae);Ce.addColorStop(0,"white"),Ce.addColorStop(.37,"#ddd"),Ce.addColorStop(1,"black"),de.fillStyle=Ce,de.fillRect(0,0,pe,Ae)}),se=new bt(q,new un({map:Z,alphaMap:G,transparent:!0,opacity:.84,side:zt,depthWrite:!1}));se.position.y=-3.96,ie.add(se),U.push(Z);let ve=re(ie);E(ve,0,.063,-.59,1.07,.048,1.18,9094840);for(let de=0;de<28;de++)k(ve,Ee(-.61,.61),.016,Ee(-.4,.21),.13,.098,.14,15660251,!0);C(ve)}function ra(w,ee,ie,Z,q){let W=re(w,ee,Z,ie),G=re(W);M(G,0,.054,0,.62,.69,.1,xo,16),M(G,0,.113,0,.5,.55,.053,Ir,16);let se=re(W,0,1.16,0),ve=re(se);if(L(ve,new Qa(.245),16769944,0,0,0,.74,1.6,.74,!0),L(ve,new Bn(.455,.02,6,32),16771500,0,0,0,1,1,1,!0),q===2){M(G,0,1.95,0,.25,.42,.48,Pt);for(let de of[-.64,.64])E(G,de,1.14,0,.12,2.3,.16,At);E(G,0,2.25,0,1.69,.16,.28,Xp)}q!==5&&(W.rotation.y=-ct/2),C(G),C(ve),Y(se,0,0,0,2.25),ae.push({jewel:se,i:q,glyph:W})}for(let[w,{x:ee,z:ie}]of nn.entries()){let de=function(xe,Oe=1.35){let je=re(Z);return Re.push({g:je,i:w,pos:xe,r:Oe}),je};e(w),await new Promise(xe=>setTimeout(xe,0));let Z=re(n,ee,0,ie),q=re(Z),W=re(Z),G=re(Z);Q.push(Z);let se=re(Z);us(se,w),C(se),rr(se,w);let ve=[new Yn(new mi(1,0,0),9.03-ee),new Yn(new mi(-1,0,0),9.03+ee)];if(se.children.forEach(xe=>{xe.material=xe.material.clone(),xe.material.clippingPlanes=ve}),y.push({i:w,g:q}),w===0){let xe=de(4,.69);xt(xe,4,0),C(xe),Ge(G,1.64,4.29,1.37),We(W,Z,5.2,-4.15)}if(w===1&&(We(W,Z,2.86,-4.05),Ge(G,6,4.17,1.15),Ge(W,-3.75,-4.36,1.09)),w===2){Ge(W,4.35,-4.32,1.43);let xe=de(2.6,1.84);for(let Ie=0;Ie<5;Ie++){E(xe,2.6,.217+Ie*.436,0,3.29,.428,3.96,11513507,J);for(let Ze of[-1,1])E(xe,2.6,.213+Ie*.435,Ze*1.98,3.34,.089,.1,Pt)}for(let Ie of[-1,1])E(xe,1,1.08,Ie*1.82,.25,2.17,.276,At);E(xe,2.6,2.147,0,3.43,.079,4.02,At);let Oe=re(xe,.948,1.09,0);Oe.rotation.y=-ct/2;for(let Ie of[.56,.68,.76])st(Oe,0,0,0,Ie,.026,Pt);for(let Ie=0;Ie<24;Ie++){let Ze=Ie*ct/12;E(Oe,.618*_t(Ze),.618*Le(Ze),.033,Ie%3?.058:.143,.026,.037,16765793,!0).rotation.z=Ze}for(let Ie of[-1,1])for(let Ze=0;Ze<3;Ze++)E(Oe,1.22*Ie,.35*(Ze-1),.013,.074,.074,.054,16767618,!0).rotation.z=.785;for(let Ie of[.36,2.36])E(Oe,.216*_t(Ie),.216*Le(Ie),.054,.52,.047,.056,Pt).rotation.z=Ie;b(Oe,0,0,.083,.073,.073,.069,16771728,!0),C(xe);let je=re(Z);Ri(je,-1.15,0,2,14756896),je.scale.y=.224,y.push({i:w,g:je}),C(je),st(q,-1.15,.4,0,.69,.021,16772507,!0).rotation.x=ct/2,y.push({i:w,g:Y(Z,-1.15,.48,0,1.29)})}w===3&&(We(W,Z,5.3,-4.23),ra(Z,-5,0,0,5)),w===4&&(We(W,Z,5.8,-4.1,!0),Ge(G,3,4.25,1.26));for(let xe of[-1,1]){let Oe=xe>0?G:W,je=Lt(Ot[w]);for(let Ie=0;Ie<22;Ie++){let Ze=Ee(-8.4,8.4),Et=xe*Ee(1.32,4.63);ii(w,Ze)||Math.abs(Ze+nn[w].x-ri[w].x)<1.54||Xt(Oe,Ze,Et,Ee(.2,.78),Lt(Ot[w]))}for(let Ie=0;Ie<6;Ie++){let Ze=Ee(-7.24,7.24),Et=xe*Ee(3.55,5.07);ii(w,Ze)||Math.abs(Ze+nn[w].x-ri[w].x)<1.54||Xt(Oe,Ze,Et,Ee(.74,2.14),Ie%3?je:Lt(Ot[w]))}for(let Ie=0;Ie<12;Ie++){let Ze=Ee(-8.68,8.68),Et=xe*Ee(2.03,4.37);ii(w,Ze)||Math.abs(Ze+nn[w].x-ri[w].x)<1.54||Ri(Oe,Ze,Et,Ee(.212,.74)*Math.min(2,Math.abs(Et)-1.4),Lt([15746592,15160622,16357160]))}for(let Ie=0;Ie<3;Ie++){let Ze=-5.8+Ie*.63;Xt(Oe,Ze,xe*(2.04+Ie*.31),.67+.21*Ie,Ot[w][Ie])}for(let Ie of[-3.05,3.72]){let Ze=xe*3.88;M(Oe,Ie,2.65,Ze,.066,.123,5.45,At);for(let Et of[4.73,5.32])M(Oe,Ie,Et,Ze,.109,.109,.09,Pt)}}for(let xe of[-3.05,3.72]){let Oe=$e(W,[[xe,5.31,-3.88],[xe+.21,4.02,0],[xe,5.31,3.88]],.018,4663331);for(let je=0;je<16;je++){let Ie=Oe.getPoint((je+.5)/16);M(W,Ie.x,Ie.y-.064,Ie.z,.031,.055,.13,At,8),b(W,Ie.x,Ie.y-.18,Ie.z,.072,.102,.072,16773037,!0);let Ze=Y(Z,Ie.x,Ie.y-.18,Ie.z,.83);me.push({g:Ze,i:w})}}let[pe,Ae]=Yl[w];ra(Z,pe,Ae,w===2?2.18:0,w),C(q),C(G),C(W),Re.push({i:w,g:G,foreground:!0}),ds(Z,w%2?-4.83:1.81);for(let xe of[-1,1])for(let Oe of[-5,5])te(Z,Oe,.031,xe*3.78,7.25,3.18);let Ce=re(Z);for(let xe=0;xe<18;xe++){let Oe=Ee(-8,8),je=Lt([-1,1])*Ee(1.49,2.8);ii(w,Oe)||Xt(Ce,Oe,je,Ee(.33,1.43),16777199)}if(C(Ce),K.push(Ce),Zl[w].forEach(([xe,Oe,je=0],Ie)=>{let Ze=re(Z,xe,.55,Oe),Et=re(Ze);Ze.userData.height=je,b(Et,0,0,0,.107,.176,.105,16774591,!0);for(let _i of[-1,1])b(Et,_i*.113,.084,0,.084,.117,.026,16764513,!0).rotation.z=-_i*.58;C(Et),Y(Ze,0,0,0,1.52),D.push(Ze)}),w<4){let xe=re(n,ee+10,.09,ie),Oe=re(xe);for(let je of[-1,1]){E(Oe,je*.93,0,.1,2.06,.075,.142,16769688,!0);for(let Ie=0;Ie<10;Ie++)k(Oe,je*(.14+Ie*.18),.07,.21,.024,.096,.024,16774844,!0)}for(let je of[-1,1])E(Oe,je*1.05,-.15,0,.23,.36,.61,Pt),E(Oe,je*1.05,-.14,.34,.16,.11,.12,16771227,!0);C(Oe),Y(xe,0,.1,.2,3.3),Te.push(xe)}}let sr=re(n),bo=[],So=[],Ci=[],ps=16766595,Zh=4425593,fs=8844543,ar=(w,ee,ie,Z,q=.34)=>{st(w,ee,ie,Z,q,.039,ps,!0).rotation.x=ct/2,st(w,ee,ie-.01,Z,q+.072,.028,Pt).rotation.x=ct/2;for(let W=0;W<4;W++)k(w,ee+(q+.075)*_t(W*ct/2),ie,Z+(q+.075)*Le(W*ct/2),.06,.09,.06,16773051,!0)},ms=(w,ee,ie)=>{let Z=re(sr,w,ee,ie);return bo.push(Z),Z};function sa(w,ee,ie,Z){let q=re(w,ee,0,ie),W=[[11354964,16089709,16172177],[10769191,15504180,16237650],[6388854,12572091,16774606],[6705800,11766717,16760739],[2385497,8302173,14276729]][Z];for(let G=0;G<7;G++){let se=G*2.4;$e(q,[[0,1,0],[.43*_t(se),.19,.45*Le(se)],[1.43*_t(se),-.06,1.33*Le(se)]],.126,At,B)}for(let G=0;G<8;G++){let se=G*2.4,ve=Ee(1.6,3.23),de=Ee(3.4,5.38),pe=ve*_t(se),Ae=ve*Le(se),Ce=[[0,0,0],[.31,1.6,.02],[.27+pe*.22,2.47,Ae*.32],[pe*.73,de-.82,Ae*.74],[pe,de,Ae]];$e(q,Ce,G===0?.275:.134,At,B);for(let xe=0;xe<3;xe++){let Oe=pe+Ee(-.81,.81),je=de+Ee(-.5,.39),Ie=Ae+Ee(-.81,.81);N(q,Ce[3],[Oe,je,Ie],.051,At);for(let Ze=0;Ze<23;Ze++){let Et=Ze*2.4,_i=Ee(.22,1.26),Wn=Ee(-.31,.46)-_i*.32;L(q,j,W[Wn>.01?2:Wn>-.42?1:0],Oe+_t(Et)*_i,je+Wn,Ie+Le(Et)*_i,Ee(1.15,2.1),Ee(.96,1.8),1,Vt).rotation.set(Ee(.76,2.3),-Et,Ee(-1,1),"YXZ")}}if(G%2===0){let xe=de-Ee(1.34,2.24);N(q,[pe,de,Ae],[pe,xe,Ae],.014,Pt),M(q,pe,xe,Ae,.109,.11,.26,16768393,8,!0);for(let Oe of[-.14,.14])M(q,pe,xe+Oe,Ae,.14,.14,.06,Pt,8)}}}for(let{x:w,z:ee,y:ie,sign:Z,i:q}of ri){let W=ms(w,ie,ee),G=re(W),se=new Gi;for(let pe=0;pe<90;pe++){let Ae=pe*cs/90,Ce=1.02+.017*Le(7*Ae)+.012*_t(11*Ae);se[pe?"lineTo":"moveTo"](5.62*Ce*_t(Ae),4.52*Ce*Le(Ae))}for(let[pe,Ae,Ce,xe]of[[.29,-.07,F,11058563],[ie+1.92,-.43,J,8549991]]){let Oe=new Sr(se,{depth:pe,bevelEnabled:!0,bevelThickness:.074,bevelSize:.11,bevelSegments:2});L(G,Oe,xe,0,Ae-pe,0,1,1,1,Ce).rotation.x=-ct/2}for(let pe=0;pe<100;pe++){let Ae=pe*cs/100,Ce=_t(Ae)*5.62,xe=Le(Ae)*4.52;if(ea(Ce)<1.2&&Z*xe>0)continue;let Oe=Ee(.9,2.4);L(G,new Vi(1,1),Lt([9798257,11772812,7893606]),Ce,-Oe-.33,xe,.64,Oe,.61,J).rotation.y=Ae,k(G,Ce,-.24,xe,.51,.32,.48,Lt([5665072,8690999,5400131]));for(let je=0;je<Ee(3,14);je++)L(G,j,Lt([5141053,7379259,11843148]),Ce*1.095+.12*Le(je*2),-.28-je*.21,xe*1.13,.89,.86,1,Vt).rotation.set(ct,Ae,Le(je)*.67)}for(let pe=0;pe<46;pe++){let Ae=pe*cs/46,Ce=Ee(.63,.95),xe=_t(Ae)*Ce*5.6,Oe=Le(Ae)*Ce*4.48;ea(xe)<1.46||ea(Oe)<1.22||Xt(G,xe,Oe,Ee(.23,1.05),Lt(Ot[q]),pe%3!==0)}for(let pe=0;pe<330;pe++){let Ae=pe*2.4,Ce=Math.sqrt(Ee(.17,.98)),xe=5.53*_t(Ae)*Ce,Oe=4.48*Le(Ae)*Ce;if(ea(Oe)<.96||ea(xe)<1.13)continue;let je=L(G,j,Lt([5278024,7507765,9942324,9807178]),xe,.016,Oe,.36,Ee(.23,1),.7,Vt);je.rotation.y=pe*2.4,je.rotation.z=.56*Le(pe*1.4),pe%6===0&&b(G,xe,.16,Oe,.057,.062,.056,Lt([16768426,16767869,16774340]))}sa(G,-2.35,-Z*2.25,q);for(let pe of[-1,1]){let Ae=pe*.71;$e(G,Array.from({length:23},(Ce,xe)=>[Ae+.043*Le(xe*1.14),-ie+(ie+.76)*xe/22,Z*4.93]),.069,Ir);for(let Ce=0;Ce<ie*3;Ce++){let xe=L(G,j,9616980,Ae,-Ce/3,Z*5.04,.94,1.1,1,Vt);xe.rotation.z=pe*1.16,xe.rotation.y=Z*.36}for(let Ce of[-ie+.27,.44])M(G,Ae,Ce,Z*4.93,.106,.106,.156,Pt)}for(let pe=0;pe<ie/.34;pe++){let Ae=-pe*.34;N(G,[-.84,Ae,Z*4.94],[.84,Ae,Z*4.94],.062,pe%4?At:Pt)}for(let pe=0;pe<16;pe++)E(G,0,-ie-.087,Z*(4.43+pe*.371),3.16,.17,.365,14003591,B);ar(G,0,.07,Z*3.48,.5),ar(G,0,-ie+.07,Z*5.66,.55),C(G),te(W,-2.35,.042,-Z*2.25,5.9,5),Y(W,0,-ie+.48,Z*5.18,1.66);let ve=re(W,2.34,0,-Z*3.85);ve.rotation.y=Z===1?ct:0,ve.translateZ(-5.2),ds(ve,0);let de=new Us({map:le,color:15990777,transparent:!0,depthWrite:!1,opacity:.19});for(let pe=0;pe<7;pe++){let Ae=new Wa(de);W.add(Ae),Ae.position.set(2.34+Ee(-1.5,1.5),-5-Ee(0,3),-Z*4.5),Ci.push(Ae)}}for(let[w,ee]of fa.entries()){let ie=ms((ee[0]+ee[1])/2,0,ee[2]+(ee[5]||0)*.5),Z=re(ie,-ie.position.x,0,-ie.position.z),q=w===0?36:128;for(let W=0;W<q;W++){let G=(W+.5)/q,se=jn(ee,W/q),ve=jn(ee,(W+1)/q),de=jn(ee,G),pe=re(Z,de.x,de.y-.079,de.z);pe.rotation.y=-Math.atan2(ve.z-se.z,ve.x-se.x);let Ae=Math.hypot(ve.z-se.z,ve.x-se.x);E(pe,0,0,0,Ae+.002,.16,Ee(2.78,2.93),Lt([11831401,13673343,15187856,12881512]),B).rotation.z=Math.atan2(ve.y-se.y,Ae);for(let Ce of[-1,1])M(pe,0,.09,Ce*1.155,.029,.034,.021,Pt,6),W%5===0&&(M(pe,0,.39,Ce*1.31,.059,.083,1.16,At,8),M(pe,0,.91,Ce*1.31,.09,.09,.12,Pt,8),W%15===0&&b(pe,0,1.05,Ce*1.31,.085,.117,.085,16768392,!0))}for(let W of[-1,1])for(let G of[.82,-.22]){let se=Array.from({length:61},(ve,de)=>{let pe=jn(ee,de/60),Ae=jn(ee,de/60+.001),Ce=Math.atan2(Ae.z-pe.z,Ae.x-pe.x);return[pe.x-W*1.31*Le(Ce),pe.y+G-.077*ea(Le(ct*de*q/300)),pe.z+W*1.31*_t(Ce)]});$e(Z,se,G>0?.028:.105,9398085,B)}C(ie)}for(let w of Ao){let ee=ms((w[0]+w[1])/2,0,w[2]),ie=re(ee,-ee.position.x,0,-ee.position.z),Z=Array.from({length:80},(q,W)=>{let{x:G,y:se,z:ve}=jn(w,W/79,!0);return[G,se-.09,ve]});$e(ie,Z,.11,13599563,ce),$e(ie,Z.map(([q,W,G])=>[q,W+.087,G]),.034,16768898,!0),$e(ie,Z.map(([q,W,G])=>[q,W-.42,G]),.068,Ir);for(let q=0;q<80;q+=2){let[W,G,se]=Z[q];M(ie,W,G-.25,se,.046,.046,.37,Pt,8),q%10===6&&(M(ie,W,G-1.04,se,.086,.108,1.16,Ir),b(ie,W,G-1.66,se,.11,.16,.11,ps,!0))}for(let q of[0,79]){let[W,G,se]=Z[q];ar(ie,W,G+.116,se,.76);for(let ve=0;ve<3;ve++){let de=Z[q?79-ve:ve];k(ie,de[0],de[1]+.42,de[2],.059,.093,.059,16772511,!0)}Y(ee,W-ee.position.x,G+.42,se-ee.position.z,1.94)}C(ie)}for(let w of Eo){let[ee,ie,Z,q]=w,W=(ie-ee)/2/Le(.87),G=W*_t(.87)+1.31,se=ms((ee+ie)/2,q,Z),ve=re(se);for(let Ae of[-1,1]){let Ce=Ae*(ie-ee)*.5;for(let xe of[-1,1]){let Oe=[[Ce,0,xe*1.52],[Ce*.95,G*.61,xe*1.32],[Ce*.66,G,xe*.65],[0,G+.22,0]];$e(ve,Oe,.141,At,B),$e(ve,Oe.map(([je,Ie,Ze])=>[je,Ie+.145,Ze]),.033,Pt),M(ve,Ce,.21,xe*1.52,.21,.32,.42,xo)}ar(ve,Ce,.08,0,.57)}st(ve,0,G,0,.22,.065,Pt),C(ve);let de=re(se,0,G,0),pe=re(se);M(de,0,-.5,0,.046,.046,1,At,10),C(de),st(pe,0,0,0,.22,.047,ps,!0),C(pe),Y(pe,0,0,0,1.51),So.push({line:w,g:se,rope:de,hook:pe,H:G})}let aa=re(sr,17,.08,-28),oa=re(aa);M(oa,0,0,0,1.24,1.27,.16,Ir);for(let w of[.49,.79,1.16])st(oa,0,.093,0,w,.024,fs,!0).rotation.x=ct/2;C(oa);let Kh=Y(aa,0,.34,0,2.8,fs),la=re(sr),jl=re(la);for(let w of[.42,.33,.24])st(jl,0,.05,0,w,.017,fs,!0).rotation.x=ct/2;C(jl),Y(la,0,.73,0,2.25,fs);let R=re(aa,0,.14,0);for(let w=0;w<6;w++){let ee=w*ct/3;L(R,j,9764852,.7*_t(ee),.04,.7*Le(ee),.76,.94,.16,!0).rotation.set(ct/2,0,ee-ct/4)}C(R);let oe=Array.from({length:19},()=>{let w=new bt(O,new un({color:16768641}));return sr.add(w),w});function fe(w,ee,ie){sr.visible=ie<.66,bo.forEach(Z=>Z.visible=Math.hypot(Z.position.x-w.x,Z.position.z-w.z)<(u?35:54)),Ci.forEach((Z,q)=>{Z.scale.setScalar(4+Le(ee+q)),Z.position.y=-6.3+1.55*Le(q*4.1+ee*.75)});for(let{line:Z,g:q,rope:W,hook:G,H:se}of So){let ve=w.swing?.line===Z,de=ve?w.x-q.position.x:Z[w.x>q.position.x?1:0]-q.position.x;G.position.set(de,ve?w.y-q.position.y+1.31:1.31+.05*Le(ee*2.4),0);let pe=G.position.clone().sub(W.position);W.scale.y=pe.length(),W.quaternion.setFromUnitVectors(new mi(0,-1,0),pe.normalize())}oe.forEach((Z,q)=>{if(Z.visible=!!w.rail,w.rail){let W=(ee*2.5+q*.05263)%1,G=jn(w.rail.line,ft(w.rail.t-w.rail.d*.073*W,0,1),!0);Z.position.set(G.x+.21*W*Le(q*13),G.y+.61*W*(1-W),G.z+.31*W*_t(q*5)),Z.scale.setScalar(.05*(1-W))}}),R.rotation.y=w.env*1.68,Kh.material.opacity=w.wind?1:.5+.15*Le(ee*3),la.visible=!!w.echo,w.echo&&la.position.set(w.echo.x,w.echo.y+.19,w.echo.z)}let _e=Y(n,85.8,6.58,-4.1,7),he=re(n,85.8,6.58,-4.1);for(let w=0;w<8;w++){let ee=new bt(new Ya(.88,23,10,1,!0),new un({color:16770725,transparent:!0,opacity:.115,depthWrite:!1,blending:as,side:zt})),ie=re(he);ie.rotation.y=w*ct/4,ee.rotation.z=ct/2,ee.position.x=11.5,ie.add(ee)}let we=re(n,4,1.76,0),Ne=new bt(new qa(1,48),new un({color:16770967,transparent:!0,opacity:.23,side:zt,depthWrite:!1,blending:as}));we.rotation.y=-ct/2,Ne.scale.set(1.49,1.85,1),we.add(Ne),Y(we,0,0,0,3.8);let Be={value:100},ze={value:new mi},Qe={value:new Me},et=new Set;n.traverse(w=>{let ee=w.material;if(!w.isMesh||!ee||ee.transparent||et.has(ee))return;et.add(ee);let ie=ee.onBeforeCompile,Z=ee.customProgramCacheKey();ee.customProgramCacheKey=()=>Z+"-windvale",ee.onBeforeCompile=function(q,W){ie.call(this,q,W),Object.assign(q.uniforms,{eyeDepth:Be,heroUV:ze,windowSize:Qe}),q.fragmentShader=`uniform float eyeDepth;uniform vec3 heroUV;uniform vec2 windowSize;
`+q.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if (eyeDepth>0. && 1./gl_FragCoord.w < eyeDepth-.08) {
        vec2 delta=(gl_FragCoord.xy-heroUV.xy)/windowSize.y;
        float keep=smoothstep(.105,.25,length(delta));
        if(keep<fract(dot(gl_FragCoord.xy,vec2(.375,.625))))discard;
      }`)}});let Ke=re(n),tt=[];for(let w of[...n.children])w!==Ke&&!w.isLight&&w!==g.target&&Ke.add(w);let Rt=-1;function Ft(w){w!==Rt&&(Rt=w,vi=0,Ke.visible=!w,w&&!tt[w]&&(tt[w]=Fg(w,{scene:n,group:re,batch:C,mesh:L,box:E,rock:k,orb:b,beam:N,cyl:M,glow:Y,texture:Lr,rand:Ee,timber:B,metal:ce,slate:J})),tt.forEach((ee,ie)=>ee.root.visible=w===ie),n.background=w?tt[w].sky:h,n.fog.color.set(w===1?5532051:w===2?7755928:16768692))}let Bt=c.scene;Bt.traverse(w=>{if(!w.isMesh)return;w.castShadow=w.receiveShadow=!0;let ee=w.material;/wool|lining|silk/.test(ee.name)&&(ee.map=ee.bumpMap=P,ee.bumpScale=.016,ee.roughness=.87,ee.color.multiplyScalar(2.34)),ee.name.includes("leather")&&(ee.bumpMap=A,ee.bumpScale=.014,ee.roughness=.54)});let St=re(n),at=re(St);at.add(Bt);let Ct={};Bt.traverse(w=>{w.isBone&&(Ct[w.name]=w,w.userData.base=w.quaternion.clone())});let Zt=te(n,0,.04,0,1.28,1.12),lt=Y(at,.42,.26,.14,.94),Je=17,ln=new vt,ca=new Float32Array(Je*6),gs=[];for(let w=2;w<Je*2;w+=2)gs.push(w-2,w,w+1,w+1,w-1,w-2);ln.setIndex(gs),ln.setAttribute("position",new Ut(ca,3));let Vn=new bt(ln,new ts({color:16723228,side:zt}));Vn.frustumCulled=!1,at.add(Vn);let Hn=[];for(let w=0;w<Je;w++)Hn.push(w/12,0,w/12,.18);ln.setAttribute("uv",new He(Hn,2)),Vn.material.map=P,Vn.castShadow=!0;let Ii=540,Dn=new Float32Array(Ii*3),ha=[];for(let w=0;w<Ii;w++)ha.push([Ee(-13,13),Ee(-2,8),Ee(-11,11)]);let Li=new vt;Li.setAttribute("position",new Ut(Dn,3));let Ur=new Fs(Li,new $r({size:.102,map:le,transparent:!0,depthWrite:!1,opacity:.92,color:16771997,blending:as}));Ur.frustumCulled=!1,n.add(Ur);let Or=new mi,Fr=new mi,it=new mi,ua=ct/2,Tn=0,vi=0,Jh=0,Br=0,Pi=new Jt,qt=new yn,Nn=new li(1,1,{depthTexture:new Bs(1,1),type:hi});Nn.texture.colorSpace=Ht;let da=new Ha,ti=new qi(-1,1,1,-1,0,2),en={src:{value:Nn.texture},depth:{value:Nn.depthTexture},px:{value:new Me},focus:{value:5},fold:{value:0},tint:{value:new I(1,1,1)},hurt:{value:0},dark:{value:0}},Un=new Jn({uniforms:en,depthTest:!1,depthWrite:!1,vertexShader:`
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
 }`});da.add(new bt(new Qn(2,2),Un));let To=[[1.03,1.02,1],[1.16,.99,.94],[1,.98,1.22],[.83,1.08,1.19],[1.14,.91,.96]];function $h(w,ee,ie,Z,q,W){let G=r.width,se=r.height;if(p<.8){t.setRenderTarget(null),t.render(n,i);return}Nn.setSize(G,se),en.focus.value=w,en.fold.value=ee,en.px.value.set(1/G,1/se),en.tint.value.lerp(new mi(...To[ie]).multiplyScalar(1+.14*W),.055),en.hurt.value=Z,en.dark.value=q?1:0,t.setRenderTarget(Nn),t.render(n,i),t.setRenderTarget(null),t.render(da,ti)}function Xl(w,ee,ie,Z){let q=w.level||0,W=q===1;Ft(q),Br+=ee;let G=Br,se=w.fold,ve=q||ie.night,de=w.flags[4]?ft(Z/4,0,1):0;Ve.value=G;let pe=w.speed>.008&&w.ground;pe&&(Tn+=ee*13),ua+=Math.atan2(Le(Math.atan2(...w.dir)-ua),_t(Math.atan2(...w.dir)-ua))*(1-Math.exp(-ee*15)),St.position.set(w.x,w.y+.055,w.z),at.rotation.y=ua;let Ae=w.terrain?.h??-10;Zt.position.set(w.x,Ae+.096,w.z),Zt.scale.setScalar(ft(1-.14*(w.y-Ae),.18,1)),Zt.visible=!w.swing&&!w.climbing&&!w.rail&&Ae>-9,at.position.y=pe?.056*Math.abs(_t(Tn)):.017*Le(G*2.6);let Ce=pe?Le(Tn):0,xe=(Fe,rt,cn=0)=>{let ni=Ct[Fe];ni.quaternion.copy(ni.userData.base).multiply(qt.setFromEuler(new Ln(rt,0,cn)))};if(xe("Boot_L",w.ground?Ce*.69:.68),xe("Boot_R",w.ground?-Ce*.69:-.32),xe("Arm_L",w.swing?-2.53:-Ce*.51),xe("Arm_R",w.swing?-.65:Ce*.39),xe("Lantern",-.58*Ce),xe("Head",.052*Le(G*1.9),.045*Le(G*1.8)),xe("Chest",pe?-.095:0),w.climbing){let Fe=Le(9*w.y);xe("Arm_L",-2.69+.37*Fe),xe("Arm_R",-2.69-.37*Fe),xe("Boot_L",.36+.51*Fe),xe("Boot_R",.36-.51*Fe)}w.wet&&(xe("Chest",-.75),xe("Arm_L",Le(G*4),.78),xe("Arm_R",-Le(G*4),-.78),xe("Boot_L",.5*Le(G*6)),xe("Boot_R",-.5*Le(G*6))),w.rail&&(xe("Arm_L",-.15,1.04),xe("Arm_R",-.19,-1.13),xe("Boot_L",.47),xe("Boot_R",-.42),xe("Chest",-.31,.16*Le(G*5))),w.swing&&(xe("Arm_R",-2.52),xe("Boot_R",.32),xe("Chest",.22*_t(w.swing.t*ct))),w.dash>0&&xe("Chest",-.44),w.slam&&xe("Chest",-.68),lt.material.opacity=.73+.12*Le(G*11);for(let Fe=0;Fe<Je;Fe++){let rt=Fe/(Je-1),cn=rt*8-G*7,ni=(w.rail?1.84:pe||w.swing?1.28:.84)*rt,pa=-.26-.65*rt+.16*rt*Le(cn*.67),tf=.86+rt*(pe||w.rail||w.swing?.045:-.38)+rt*.13*Le(cn),nf=-.2-ni;ca.set([pa,tf+.085,nf,pa+.06*Le(cn),tf-.11,nf-.053],Fe*6)}ln.attributes.position.needsUpdate=!0,ln.computeVertexNormals(),q||(T.forEach((Fe,rt)=>Fe.rotation.z+=(w.freeze?0:ee)*(.24+.15*rt+(w.flags[[0,1,3][rt]]?.59:0))),U.forEach((Fe,rt)=>Fe.offset.y=G*(.64+rt*.04)),D.forEach((Fe,rt)=>{Fe.visible=!w.collected.has(rt)&&!w.side,Fe.position.y=Fe.userData.height+.71+.138*Le(G*2.28+rt),Fe.rotation.y=.62*Le(G*2.93+rt)}),ae.forEach(({jewel:Fe,i:rt,glyph:cn})=>{cn.visible=se<.62,Fe.position.y=(rt===2?1:1.21)+.084*Le(G*2.3+rt),Fe.rotation.y=G*1.23,Fe.visible=rt===5?!w.twin&&!w.flags[3]:!w.flags[rt]}),Te.forEach((Fe,rt)=>{Fe.visible=se>.76&&w.flags[rt]&&Math.abs(Fe.position.x-w.x)<13,Fe.scale.setScalar(ft((se-.76)*5.6,0,1)),Fe.position.z=5.24,Fe.children[1].material.opacity=.6+.29*Le(G*3)}),we.visible=w.flags[0]&&w.i===0&&se<.5,Ne.material.opacity=.19+.09*Le(G*3.9),_e.material.opacity=.16+de*.84,he.visible=de>0,he.rotation.y=G*.58,he.scale.setScalar(de),K.forEach((Fe,rt)=>{Fe.scale.y=.001+Math.max(de,w.flags[rt]?.54:0),Fe.visible=Fe.scale.y>.01}));for(let Fe=0;Fe<Ii;Fe++){let[rt,cn,ni]=ha[Fe],pa=w.turn?1-Math.abs(.5-se)*2:0;Dn[Fe*3]=rt+.44*Le(G+Fe)+pa*Le(Fe*4),Dn[Fe*3+1]=W?9-(cn+2+G*(1.5+Fe%4*.27))%12:(cn+2+G*(.114+de*.25))%10-2,Dn[Fe*3+2]=ni+.41*_t(G+Fe)}Li.attributes.position.needsUpdate=!0,Ur.material.color.set(W?13301247:q?16759551:16771997),Ur.material.size=(W?.208:.135)+.29*de+Le(se*ct)*.45;let Oe=ie.final?ft(Z/5,0,1):0,je=w.x,Ie=w.z,Ze=ft((w.wet?.26:w.hanging?.19:w.climbing?.23:w.rail?.43:w.swing?.22:q===2?.36:W?.28:.404)+w.pitch+(ie.lensPitch??ie.pitch)+.18*Oe,-.13,1.22)*(1-se),Et=cf(w.yaw,ie.yaw,w.swing?1.41*Le(ct*w.swing.t)**.65:0,Oe,se),_i=((w.wet?6.3:q===2?9.4:W?8.4:6.58)+(w.rail?.96*Le(ct*w.rail.t):w.swing?2.4*Le(ct*w.swing.t):0))*(ie.lensZoom??ie.zoom)+Oe*10,Wn=(1-se)*_i+se*Math.max(9.7,8.8/a)*(ie.lensZoom??ie.zoom),wn=(1-se)*_i*(w.rail?.89:1.018)+se*48,wo=ie.on?0:se*1.25+(1-se)*(w.climbing?.08:w.rail?1.7:1.36);Or.set(w.x+(ie.pan||0)*se+wo*_t(w.yaw),w.y+1.13+2.24*Oe-(w.swing?.31*Le(w.swing.t*ct):0)+(w.climbing?.68:0),w.z+wo*Le(w.yaw)*(1-se)),!vi||Math.abs(Or.y-Fr.y)>10||Math.abs(Or.x-Fr.x)>5||w.turn||se>0||ie.on||ie.final||ee>.18?(Fr.copy(Or),vi=1):Fr.lerp(Or,1-Math.exp(-ee*12)),it.set(Le(Et)*_t(Ze),Le(Ze),_t(Et)*_t(Ze)).multiplyScalar(wn),i.position.copy(Fr).add(it),i.lookAt(Fr),i.near=.09,i.far=180,i.aspect=a,Pi.aspect=a,Pi.near=i.near,Pi.far=180,Pi.fov=Math.atan(Wn/(wn*2))*360/ct,Pi.updateProjectionMatrix(),s.left=-(s.right=Wn*a/2),s.top=-(s.bottom=-Wn/2),s.near=.09,s.far=180,s.updateProjectionMatrix();for(let Fe=0;Fe<16;Fe++)i.projectionMatrix.elements[Fe]=(1-se)*Pi.projectionMatrix.elements[Fe]/wn+se*s.projectionMatrix.elements[Fe];i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),Qe.value.set(r.width,r.height),ze.value.copy(St.position),ze.value.y+=.76,Be.value=ie.on||se>.001?-1:-ze.value.clone().applyMatrix4(i.matrixWorldInverse).z/wn,ze.value.project(i),ze.value.x=(ze.value.x+1)*r.width/2,ze.value.y=(ze.value.y+1)*r.height/2,h.offset.x=(1-h.repeat.x)*(.52+.38*Le(Et+1.65)+.08*Le(w.x*.21)),h.offset.y=ft(1-h.repeat.y-.05-(Ze-.2)*.48-.1*se,0,1-h.repeat.y),n.backgroundIntensity=ve?.21+.41*de:.96+.15*de,n.fog.density=(.035-.031*se)*(ie.final?.55:1),n.fog.color.lerp(new ke(ve?4486544:[16770235,16762769,14603775,9824239,16764847][w.i]),ee*2),f.intensity=ve?1:1.34,f.color.lerp(new ke(ve?11649023:[14939647,16773850,13095423,12778236,16767944][w.i]),.055),g.intensity=(ve?1.12:2.91)+de*.65,x.intensity=ve?.54:1.24,g.color.lerp(new ke(ve?11390975:[16772548,16764554,16768767,14876666,16762004][w.i]),.055),g.position.set(je+6,16+w.y,Ie-12),g.target.position.set(je,w.y,Ie),v.position.copy(St.position),v.position.y+=.46,v.position.z-=.49,v.intensity=ve?2:1,Ur.position.set(je,w.y,Ie),t.localClippingEnabled=se>.76,q?(n.backgroundIntensity=1,n.fog.density=ie.final?.016:W?.032:.025,n.fog.color.set(W?5467290:7688345),f.color.set(W?12377343:14796799),f.intensity=W?1.54:1.86,g.color.set(W?16768968:16767727),g.intensity=(W?1.96:2.05)+de*.66,x.intensity=1.45,n.background=tt[q].sky,w.wet&&(n.fog.density=.057,n.fog.color.set(480884),n.background=n.fog.color,f.color.set(9236462),g.color.set(9760255),g.intensity=2.6,v.intensity=3.6),tt[q].draw(w,G,de)):(Q.forEach((Fe,rt)=>{Fe.visible=se>.66?Math.abs(rt-w.i)<2:Math.hypot(Fe.position.x-je,Fe.position.z-Ie)<(u?33:50)}),y.forEach(({g:Fe,i:rt})=>Fe.visible=se<.66),fe(w,G,se),_e.visible=he.visible=w.i===4&&de>0,Re.forEach(({g:Fe,i:rt,pos:cn,r:ni,foreground:pa})=>{pa?Fe.visible=se<.66&&!(w.i===rt&&it.z>2.4&&w.v+it.z>3.15&&w.v<4.5&&it.y<4.75&&!ie.final):Fe.visible=se<.61&&!(w.i===rt&&ea(w.v)<2&&Math.abs(cn-w.u)<ni+Math.abs(it.x)*.92&&(cn-w.u)*it.x>0)}),me.forEach(({g:Fe,i:rt})=>Fe.visible=se<.62&&rt===w.i),se>.99&&(St.position.z=7)),ie.wide&&(n.fog.density*=.68),w.freeze>0?(g.color.set(10806527),x.color.set(6677503)):x.color.set(q===2?9622783:16767878),$h(wn,se,w.i,w.hit,ve,de)}return{draw:Xl,resize:m,renderer:t,bones:Ct,scene:n,camera:i,setQuality(w){p=w,m()}}}var Hh=class{constructor(){this.muted=!1}start(){if(!this.ctx){let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.connect(e.destination),this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.music=e.createGain(),this.filter.connect(this.music).connect(this.master),this.track=new Audio("./assets/skysong.mp3"),this.track.loop=!0,this.source=e.createMediaElementSource(this.track),this.source.connect(this.filter);let t=this.noise=e.createBuffer(1,e.sampleRate*1.1,e.sampleRate),n=t.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;this.master.gain.value=this.muted?0:.72,this.adapt(0,!1)}this.ctx.resume().catch(()=>{}),this.track.play().catch(()=>{})}adapt(e,t,n=!1){if(!this.ctx)return;let i=this.ctx.currentTime;this.filter.frequency.setTargetAtTime(t?1270:4400+e*1820,i,.38),this.music.gain.setTargetAtTime(n?.12:t?.39:.52+e*.055,i,.51)}toggle(){this.muted=!this.muted,this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.04)}fx(e,t){if(!this.ctx||this.muted)return;let n=this.ctx,i=n.currentTime,s=(o,l,c,h=0,u=l,d="bandpass")=>{let p=n.createBufferSource(),m=n.createBiquadFilter(),g=n.createGain(),f=i+h;p.buffer=this.noise,m.type=d,m.frequency.setValueAtTime(l,f),m.frequency.exponentialRampToValueAtTime(u,f+o),g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(c,f+o*.18),g.gain.exponentialRampToValueAtTime(1e-4,f+o),p.connect(m).connect(g).connect(this.master),p.start(f,Math.random()*.05),p.stop(f+o)};if(e==="grind"){s(.43,3400,.066,0,1800),s(.24,730,.08,.02,1230);return}if(e==="swing"){s(1.3,510,.17,0,2600),s(.77,1730,.12,.54,320);return}if(e==="clasp"){s(.125,855,.14,0,293);return}if(e==="step"||e==="land"||e==="jump"){s(.15,420,.19,0,140,"lowpass"),s(.18,2600+Math.random()*2300,e==="land"?.089:.048,.022,850);return}e==="shift"&&(s(1,180,.19,0,4800),s(.62,6700,.065,.42,600));let a=t!=null?[523,659,784][t%3]:e==="light"?1220:e==="shift"?480:e==="final"?320:720;for(let o=0;o<4;o++){let l=n.createOscillator(),c=n.createGain(),h=i+o*.063;l.frequency.value=a*(1+o*.991),e==="shift"&&l.frequency.exponentialRampToValueAtTime(l.frequency.value*1.96,h+.89),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(.066/(o+1),h+.034),c.gain.exponentialRampToValueAtTime(1e-4,h+1.7),l.connect(c).connect(this.master),l.start(h),l.stop(h+1.8)}}};var nr=null,tr=null,Nr=!1,hs=!1,$i=!1,Zg="sc.foldfall.guide.1";function V1(){try{return!localStorage.getItem(Zg)}catch{return!0}}function Kg(){return navigator.maxTouchPoints>0||matchMedia("(any-pointer:coarse)").matches||r0()||innerWidth<=920}var ye=r=>document.getElementById(r),Gt=new Hh,ta=new Set,Ei=hf({getItem:r=>localStorage.getItem(r),setItem:(r,e)=>localStorage.setItem(r,e)}),nt=Ei.active,qg=!1,jh=()=>Ei.load(nt),Wh=()=>{tr||hs||Nr||!Ei.save(nt,Se.save())&&!qg&&(qg=!0,Pr("\u5F53\u524D\u7A97\u53E3\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8FDB\u5EA6\u4EC5\u5728\u672C\u6B21\u6E38\u620F\u6709\u6548"))},Kp=()=>nt?Io[nt]:_s,Wl=r=>["\u7B2C\u4E00\u5173","\u7B2C\u4E8C\u5173","\u7B2C\u4E09\u5173"][r]+" \xB7 "+Ts[r],Jg=()=>Ei.next!==nt?"\u524D\u5F80"+Ts[Ei.next]:jh().flags?"\u7EE7\u7EED\u65C5\u9014":"\u5F00\u59CB\u5192\u9669",na,Se,Ai=!1,er=0,yo=0,gi=!1;var Ye={on:!1,night:new URLSearchParams(location.search).get("theme")==="night",yaw:0,pitch:0,zoom:1,final:!1};document.body.classList.toggle("night",Ye.night);function Pr(r){ye("message").textContent=r,yo=2.4}function qp(r,e){if(r==="jump"&&nr?.jump(),r==="camp"){Wh();return}if(r==="boost"||r==="crash"){Gt.fx(r==="boost"?"jump":"land");return}if(r==="tone"){Gt.fx("light",e);return}if(r==="tip")return Pr(e);if(["step","jump","land","grind","clasp","swing"].includes(r)){Gt.fx(r);return}r==="light"&&(Gt.fx(r),Pr(Se.collected.size===15?"\u5149\u7075\u90FD\u56DE\u5BB6\u4E86":"\u5149\u7075\u56DE\u5230\u4E86\u63D0\u706F\u91CC")),r==="shift"&&(Gt.fx(r),Gt.adapt(Se.i,e)),r==="arrive"&&Pr(Kp()[e]),r==="sun"&&(Gt.fx(r),Pr("\u65E5\u4E4B\u5370\u5DF2\u4EAE\uFF0C\u8361\u5230\u5BF9\u5CB8\u5BFB\u627E\u6708\u5370")),r==="seal"&&(Gt.fx(r),Pr(nt?(nt===1?["\u793C\u7269\u88C5\u4E0A\u4E86\u96EA\u6A47","\u53CC\u94C3\u9F50\u9E23","\u85CF\u6E7E\u901A\u7535\uFF0C\u6781\u5149\u7AD9\u4EAE\u4E86","\u98DE\u661F\u843D\u8FDB\u4E86\u63D0\u706F"]:["\u4E09\u8F6E\u6708\u4EAE\u91CD\u5408\u4E86","\u6D41\u661F\u5316\u6210\u4E86\u661F\u9636","\u53CC\u661F\u76F8\u6620","\u661F\u76D8\u5DF2\u5F52\u4F4D"])[e]:["\u62F1\u95E8\u5DF2\u82CF\u9192\u3000\xB7\u3000\u53EF\u4EE5\u6298\u53E0\u4E16\u754C\u4E86","\u98CE\u5E06\u8F6C\u52A8\u4E86","\u949F\u58F0\u4F20\u904D\u5C71\u8C37","\u65E5\u6708\u91CD\u9022\u3000\xB7\u3000\u542C\u89C1\u6D77\u6F6E\u4E86\u5417"][e])),r==="final"&&(Gt.fx(r),Ye.final=!0,er=0,Pn(),ye("hud").hidden=!0),r==="settled"&&(Pn(),Pr(e?"\u6CBF\u91D1\u6865\u8D70\u5230\u5BF9\u5CB8":"\u5C71\u8C37\u5DF2\u5C55\u5F00")),r!=="shift"&&Gt.adapt(Se.i+Number(Se.flags[4]),Se.side),["arrive","seal","light","sun","final"].includes(r)&&Wh()}function Pn(){s0(),Dr=Qi=null,ta.clear(),document.querySelectorAll(".pressed").forEach(r=>r.classList.remove("pressed"))}function $g(){let r=nr?.prompt(Kg());if(nr&&!r){Xh(!0);return}ye("coach").hidden=!r,ye("hud").classList.toggle("learning",!!r),ye("hud").classList.toggle("look",r?.key==="look"),wi.classList.toggle("teach",r?.key==="joystick");for(let t of document.querySelectorAll("[data-act]"))t.classList.toggle("teach",r?.key===t.dataset.act);if(!r)return;let e="\u5F15\u5BFC "+r.step+" / 7";ye("step").textContent!==e&&(ye("step").textContent=e),ye("cue").textContent!==r.text&&(ye("cue").textContent=r.text)}function Xh(r){if(tr){let e=tr;tr=null,nr=null,Se=e.s,nt=e.level,er=e.end,ye("game").dataset.realm=nt,Pn(),Gt.adapt(Se.i,Se.side)}else{try{localStorage.setItem(Zg,r?"done":"skip")}catch{}nr=null}$g(),Pr(r?"\u6559\u5B66\u5B8C\u6210\uFF0C\u7EE7\u7EED\u65C5\u9014":"\u5DF2\u9000\u51FA\u6559\u5B66")}function Yg(){tr||(tr={s:Se,level:nt,end:er}),Pn(),nt=0,er=0,Se=new ys({},qp),nr=ou(Se),ye("game").dataset.realm=0,Gt.adapt(0,!1),Jp()}ye("skip").onclick=()=>Xh(!1);function Jp(){$g();let r=Se.objective,e=r?Math.atan2(r.z-Se.z,r.x-Se.x)-Se.yaw-Math.PI/2:0;ye("needle").style.transform="rotate("+e+"rad)",ye("needle").hidden=!r||Se.side,ye("chapter").textContent=r?r.name:Ts[nt],ye("name").textContent=(Nr?"\u8BD5\u73A9 \xB7 ":"")+Se.location,ye("count").textContent=Se.collected.size+" / 15";let t=Se.hint;Kg()&&(t=t.replaceAll("\u6309 Shift ","\u70B9").replaceAll("Shift ","\u70B9").replaceAll("\u6309 E ","\u6309\u4E92\u52A8").replaceAll("\u7A7A\u683C","\u8DF3\u8DC3")),ye("hint").textContent=t,ye("progress").textContent=Se.flags.map(n=>n?"\u25C6":"\u25C7").join(" "),ye("view").textContent=Se.turn?"\u2727":Se.side?"\u4FA7 \u5F71":Wl(nt);for(let n of document.querySelectorAll("[data-act]")){let i=n.dataset.act,s=n.dataset.original||(n.dataset.original=n.getAttribute("aria-label")),a=i==="shift"?nt===1?"\u6447\u94C3":nt===2?Se.phase?"\u91D1\u6708":"\u84DD\u6708":Se.side?"\u5C55\u5F00":"\u6298\u53E0":i==="e"?nt?Se.action?.kind==="ride"?nt===1?"\u96EA\u6A47":"\u661F\u8F68":"\u4E92\u52A8":Se.rail?"\u6389\u5934":Se.climbing?"\u6500\u722C":{rail:"\u6ED1\u8F68",climb:"\u6500\u722C",rope:"\u8361\u7EF3"}[Se.action?.kind]||"\u4E92\u52A8":s,o=nt?of(Se,i,a):a;i==="shift"&&(n.dataset.pole=Se.wet||Se.hanging?Se.pole?"red":"blue":""),n.dataset.label!==o&&(n.dataset.label=o,n.setAttribute("aria-label",o)),n.classList.toggle("dim",!!(Se.hanging&&i!=="jump"&&i!=="shift"||Se.turn||Se.side&&i!=="shift"&&i!=="e"&&i!=="jump"||i==="freeze"&&Se.freezeCD&&!Se.freeze||i==="dash"&&Se.cool||i==="shift"&&!Se.canFold&&!Se.side)),n.classList.toggle("ready",!!(i==="freeze"&&Se.freeze||i==="e"&&(Se.action||Se.rail)||i==="echo"&&Se.echo||i==="shift"&&(Se.side||Se.magnet||Se.phase)))}ye("message").style.opacity=Math.min(1,yo*2)}function Gl(){let r=['<path d="M4 48Q37 11 75 44T152 40V66H0Z" fill="#79a286"/><path d="M65 49L71 22H80L86 49M71 22L76 14L81 22" fill="#fbebbd"/><path d="M58 5L94 41M58 41L94 5" stroke="#ffe6a2" stroke-width="4"/>','<path d="M0 49Q48 31 90 44T152 36V66H0Z" fill="#cee6fa"/><path d="M75 7L57 34H64L51 48H99L86 34H93Z" fill="#185056"/><path d="M75 3L78 9L85 9L79 14L81 20L75 16L69 20L71 14L65 9L72 9Z" fill="#ffdf80"/><path d="M60 30L91 42M90 30L62 43" stroke="#ffbf72" stroke-dasharray="2 4" stroke-width="3"/>','<circle cx="76" cy="31" r="22" fill="#ffcab3"/><ellipse cx="76" cy="31" rx="43" ry="9" fill="none" stroke="#fff3b2" stroke-width="2" transform="rotate(-23 76 31)"/>'];ir("\u9009\u62E9\u5173\u5361",'<div class="chapters">'+Ts.map((e,t)=>{let n=Ei.load(t),i=t>Ei.unlocked;return'<button data-level="'+t+'" '+(i?"disabled":"")+'><svg viewBox="0 0 152 62">'+r[t]+"</svg><strong>"+Wl(t)+"</strong><span>"+(i?"\u901A\u5173\u4E0A\u4E00\u5173\u89E3\u9501":(n.flags?.[4]?"\u5DF2\u5524\u9192":n.flags?"\u7EE7\u7EED":"\u51FA\u53D1")+"\u3000\u2727 "+(n.collected?.length||0)+"/15")+"</span></button>"}).join("")+"</div>",[["\u8BD5\u73A9\u51B0\u4E0B\u85CF\u6E7E",()=>ia(1,!1,2)],["\u8BD5\u73A9\u53CC\u751F\u955C\u6E56",()=>ia(2,!1,2)]]);for(let e of document.querySelectorAll("[data-level]"))e.onclick=()=>{kl(),ia(+e.dataset.level)}}function $p(){if(tr)return Vl();if(nt)return ir(Wl(nt),'<div class="route">'+Kp().map((s,a)=>'<span class="'+(Se.i===a?"here":"")+'">'+(Se.flags[a]?"\u2726 ":"\u25C7 ")+s+"</span>").join("")+"</div>"+lf(Se),[["\u64CD\u4F5C",Vl],["\u9009\u62E9\u5173\u5361",Gl]]);let r=Ai?Se:new ys(jh()),e=(s,a=!1)=>Array.from({length:48},(o,l)=>{let c=jn(s,l/47,a);return c.x+","+c.z}).join(" "),t=(s,a,o,l=!1)=>s.map(c=>'<polyline points="'+e(c,l)+'" fill="none" stroke="'+a+'" stroke-width="'+o+'"/>').join(""),n=nn.map(({x:s,z:a,name:o},l)=>'<g transform="translate('+s+" "+a+')"><ellipse rx="9.6" ry="4" fill="#31574d" stroke="#9d8254" stroke-width=".27"/><text fill="#fff1cb" y=".8">'+o+'</text><text fill="#9b6c2b" y="'+(a?-5.4:7)+'">'+(r.flags[l]?"\u2726":"\u25C7")+"</text></g>").join(""),i=ri.map(s=>'<path d="M'+s.x+" -14 V"+nn[s.i].z+'" stroke="#658964" stroke-width="1" stroke-dash=".5 .4"/><ellipse cx="'+s.x+'" cy="-14" rx="5" ry="3.6" fill="#75916e"/>').join("");ir("\u98CE\u8C37\u624B\u7ED8\u56FE",'<svg class="chart" viewBox="-11 -48 102 72">'+t(fa,"#967653",.6)+i+t(Ao,"#bc7031",.83,!0)+Eo.map(([s,a,o])=>'<path d="M'+s+" "+o+" Q"+(s+a)/2+" "+(o+3)+" "+a+" "+o+'" stroke="#276c79" stroke-width=".66" fill="none"/>').join("")+n+'<circle cx="'+r.x+'" cy="'+r.z+'" r="1.33" fill="#bf3b29" stroke="white" stroke-width=".52"/></svg><div class="legend">\u6731\u7EA2\u4E3A\u4F60\u6240\u5728\u7684\u4F4D\u7F6E\u3000\xB7\u3000\u25C7 \u6C89\u7761\u7684\u5370\u8BB0<br>\u94DC\u8272\u6ED1\u8F68\u3000\u68D5\u8272\u6808\u9053\u3000\u9752\u8272\u6446\u7EF3\u3000\u7EFF\u85E4\u901A\u5411\u5C71\u810A</div>',[["\u9009\u62E9\u5173\u5361",Gl]])}ye("stages").onclick=Gl;ye("location").onclick=$p;function ia(r=Ei.next,e=!1,t=null){if(r<0||r>2||t===null&&r>Ei.unlocked)return;Nr=t!==null,Pn(),nr=null,tr=null,hs=$i=!1,nt=r,gi=!1,yo=0,ye("panel").hidden=ye("finish").hidden=ye("photos").hidden=!0,Object.assign(Ye,{on:!1,final:!1,yaw:0,pitch:0,zoom:1});let n=Nr?{i:t,flags:Array.from({length:5},(i,s)=>s<t)}:e?{}:jh();try{screen.orientation?.lock?.("landscape")?.catch(()=>{})}catch{}Se=nt?new Lo(nt,n,qp):new ys(n,qp),er=Se.flags[4]?6:0,Ye.final=!1,!nt&&!Se.flags[0]&&!Se.i&&V1()&&(nr=ou(Se)),Ai=!0,ye("title").hidden=!0,ye("hud").hidden=!1,ye("game").dataset.realm=nt,document.querySelector(".keyguide").textContent="WASD \u79FB\u52A8\u3000\u7A7A\u683C \u8FDE\u8DF3\u3000R \u51B2\u523A\u3000C \u4E0B\u7838\u3000Q \u7559\u5F71\u3000F \u5B9A\u65F6\u3000E \u4E92\u52A8\u3000Shift "+["\u6298\u53E0","\u6447\u94C3 / \u5207\u6781","\u5207\u6362\u6708\u76F8"][nt],Pr(Nr?"\u8BD5\u73A9\u4E2D \xB7 \u4E0D\u4F1A\u8986\u76D6\u5B58\u6863":Wl(nt)),Wh(),Gt.start(),Gt.adapt(Se.i,Se.side),Jp(),Hl=performance.now()}function Qg(){tr&&Xh(!1),Nr=!1,nr=null,Ai=!1,Ye.final=!1,gi=!1,Pn(),ye("hud").hidden=ye("finish").hidden=ye("panel").hidden=!0,ye("title").hidden=!1,Gt.track?.pause(),ye("start").textContent=Jg()}function ir(r,e,t=[]){Pn(),gi=!0,Gt.adapt(0,!1,!0),ye("heading").textContent=r,ye("content").innerHTML=e,ye("menu").replaceChildren();for(let[n,i]of[...t,["\u8FD4\u56DE",null]]){let s=document.createElement("button");s.textContent=n,s.onclick=()=>{kl(),i?.()},ye("menu").append(s)}ye("panel").hidden=!1}function kl(){gi=!1,ye("panel").hidden=!0,Se&&Gt.adapt(Se.i,Se.side),Hl=performance.now()}function Vl(){if(Ai&&nt)return ir(Wl(nt),"\u6447\u6746 / WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u8F6C\u5411\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u6309\u5730\u540D\u67E5\u770B\u8DEF\u7EBF\u3002<br>\u7A7A\u683C\u8FDE\u8DF3\uFF0CE \u4E92\u52A8\uFF0CR \u51B2\u523A\uFF0CC \u7A7A\u4E2D\u4E0B\u7838\uFF0CQ \u7559\u5F71\uFF0CF \u5B9A\u65F6\u3002<br>"+(nt===1?"\u6447\u94C3\u5438\u5F15\u5149\u7075\u3002\u4E58\u96EA\u6A47\u65F6\u5F80\u706F\u7B3C\u4FA7\u907F\u5F00\u6805\u680F\uFF0C\u8DF3\u8FC7\u6A2A\u6746\u3002<br>\u51B0\u4E0B\u7528\u8DF3\u8DC3\u4E0A\u6D6E\u3001\u4E0B\u7838\u4E0B\u6F5C\uFF0C\u5B9A\u65F6\u53EF\u6682\u65F6\u505C\u4F4F\u6C34\u6D41\u3002\u5F00\u7BB1\u540E\u7528 Shift \u5207\u6362\u78C1\u6781\u3002\u6CBF\u8F68\u9053\u9760\u8FD1\u78C1\u82AF\uFF0C\u4E92\u52A8\u65F6\u540C\u8272\u63A8\u3001\u5F02\u8272\u62C9\u3002<br>\u4E58\u60AC\u94FE\u65F6\u5207\u6210\u4E0E\u4E0B\u4E00\u6761\u94FE\u76F8\u53CD\u7684\u78C1\u6781\uFF0C\u9760\u8FD1\u540E\u6309\u8DF3\u8DC3\u6362\u94FE\u3002":"\u6309\u84DD\u6708\u6216\u91D1\u6708 / Shift \u5207\u6362\u6708\u76F8\u3002\u5149\u5708\u7684\u989C\u8272\u8981\u548C\u4F60\u5F53\u524D\u7684\u6708\u76F8\u4E00\u81F4\u3002\u843D\u5230\u661F\u9636\u524D\u5207\u6362\u989C\u8272\u3002<br>\u955C\u6E56\u5148\u7559\u5F71\uFF0C\u518D\u7AD9\u5728\u91D1\u8272\u5317\u955C\u4E92\u52A8\u3002\u6309\u5B9A\u65F6\u628A\u5F71\u5B50\u7559\u5728\u5BF9\u5CB8\uFF0C\u8D76\u5230\u5357\u955C\u5207\u84DD\u6708\u4E92\u52A8\u3002<br>\u661F\u76D8\u4E0B\u7838\u4F1A\u540C\u65F6\u7FFB\u8F6C\u76F8\u90BB\u73AF\u3002\u9CB8\u6B4C\u795E\u6BBF\u7684\u4E0A\u5347\u6C14\u6D41\u80FD\u628A\u4F60\u9001\u4E0A\u9CB8\u80CC\u3002"));ir("\u64CD\u4F5C\u6307\u5357","<b>\u6447\u6746 / WASD</b>\u81EA\u7531\u79FB\u52A8\u3002\u5411\u53F3\u6ED1\u5411\u53F3\u770B\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u70B9\u89C2\u5BDF\u53EF\u62C9\u8FDC<br><b>\u5730\u540D / M</b>\u67E5\u770B\u5730\u56FE\u3002\u7F57\u76D8\u6307\u5411\u672A\u82CF\u9192\u7684\u5370\u8BB0<br><b>\u4E92\u52A8 / E</b>\u5728\u91D1\u73AF\u6293\u7EF3\u3001\u6ED1\u8F68\u6216\u6293\u85E4\uFF0C\u63A8\u6447\u6746\u4E0A\u4E0B\u722C<br><b>\u8DF3\u8DC3 / \u7A7A\u683C</b>\u7A7A\u4E2D\u53EF\u518D\u8DF3\uFF0C\u4E5F\u80FD\u63D0\u524D\u677E\u624B<br><b>\u51B2\u523A / R</b>\u52A0\u901F\u6ED1\u8F68\uFF0C\u6ED1\u884C\u4E2D\u6309\u4E92\u52A8\u53EF\u6389\u5934<br><b>\u4E0B\u7838 / C</b>\u817E\u7A7A\u540E\u6572\u54CD\u949F\u53F0<br><b>\u7559\u5F71 / Q</b>\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600<br><b>\u5B9A\u65F6 / F</b>\u6682\u505C\u98CE\u8F66\u548C\u98CE\u9600<br><b>\u6298\u53E0 / Shift</b>\u5524\u9192\u62F1\u95E8\u540E\u5728\u6751\u4E2D\u6728\u8DEF\u4E0A\u4F7F\u7528\uFF0C\u6CBF\u91D1\u6865\u6362\u5CB8<br><b>\u6444\u5F71 / P</b>\u65CB\u8F6C\u4E0E\u7F29\u653E\u3002Esc \u6682\u505C\u3002\u65C5\u9014\u81EA\u52A8\u4FDD\u5B58\u3002")}function e0(){ir("\u6682\u6B47\u7247\u523B","\u7EC3\u4E60\u65B0\u624B\u6559\u5B66\u65F6\u4F1A\u4FDD\u7559\u539F\u6765\u7684\u4F4D\u7F6E\u548C\u8FDB\u5EA6\u3002",tr?[["\u91CD\u65B0\u7EC3\u4E60",Yg],["\u9000\u51FA\u7EC3\u4E60",()=>Xh(!1)],["\u64CD\u4F5C",Vl]]:[["\u65B0\u624B\u6559\u5B66",Yg],["\u64CD\u4F5C",Vl],["\u9009\u62E9\u5173\u5361",Gl],["\u672C\u5173\u5730\u56FE",$p],["\u955C\u5934\u56DE\u6B63",()=>{Se.yaw=Se.pitch=0}],["\u753B\u8D28",W1],["\u8FD4\u56DE\u843D\u811A\u5904",()=>{Se.reset(),Gt.adapt(Se.i,!1)}],["\u56DE\u6249\u9875",Qg],Nr?["\u91CD\u65B0\u8BD5\u73A9",()=>ia(nt,!1,2)]:["\u91CD\u73A9\u672C\u5173",()=>ir("\u91CD\u73A9\u672C\u5173","\u4EC5\u91CD\u7F6E"+Ts[nt]+"\u7684\u8FDB\u5EA6\u548C\u5149\u7075\uFF0C\u4FDD\u7559\u5DF2\u89E3\u9501\u7684\u5173\u5361\u3002",[["\u786E\u8BA4\u91CD\u73A9",()=>ia(nt,!0)]])],...qh?[["\u8FD4\u56DE\u684C\u9762",Qp]]:[]])}var qh=window.parent!==window&&new URLSearchParams(location.search).get("embed")==="phone";function Qp(){Pn(),Se&&Ai&&Wh(),Gt.track?.pause();try{screen.orientation?.unlock?.()}catch{}window.parent.postMessage("foldfall:close",location.origin)}qh&&(document.querySelector(".leave").hidden=!1,document.querySelector(".leave").onclick=Qp);ye("manual").onclick=Vl;ye("gallery").onclick=()=>ir("\u7FA4\u5C9B\u753B\u5ECA",'<img src="assets/cover.png">\u98CE\u8F66\u539F \xB7 \u6982\u5FF5\u539F\u753B<br><a href="gallery/index.html" target="_blank" rel="noopener">\u67E5\u770B\u98CE\u666F\u4E0E\u89D2\u8272\u56FE\u518C \u2197</a>');ye("lights").onclick=()=>ir("\u63D0\u706F\u91CC\u7684\u5149\u7075",Kp().map((r,e)=>"<b>"+r+"</b>"+[0,1,2].map(t=>Se.collected.has(3*e+t)?"\u2726":"\u25C7").join("\u3000")).join("<br>")+(nt?"<br><br>\u7559\u610F\u5C9B\u5C7F\u8FB9\u7F18\u548C\u9014\u4E2D\u6F02\u6D6E\u7684\u5149\u7075\u3002":"<br><br>\u5230\u6751\u53E3\u3001\u5C71\u810A\u548C\u6C34\u5CB8\u542C\u4E00\u542C\u3002"));ye("pause").onclick=e0;ye("music").onclick=()=>{Gt.toggle(),ye("music").textContent=Gt.muted?"\xD7":"\u266B"};ye("explore").onclick=()=>{Ye.final=!1,ye("finish").hidden=!0,ye("hud").hidden=!1};ye("endhome").onclick=Qg;ye("next").onclick=()=>!Nr&&nt<2?ia(nt+1):Gl();function H1(){ye("finish").hidden=!1,ye("next").textContent=Nr||nt===2?"\u9009\u62E9\u5173\u5361":"\u4E0B\u4E00\u5173 \xB7 "+Ts[nt+1],ye("finishTitle").textContent=["\u7FA4\u5C9B\u590D\u82CF","\u5723\u8BDE\u5FEB\u4E50\uFF0CLumi","\u661F\u6D77\u82CF\u9192"][nt],ye("ending").textContent=["Where light returns","A Christmas wish","Beyond the tide"][nt],ye("finishMsg").textContent=["\u8D8A\u8FC7\u4E91\u6D77\uFF0C\u96EA\u9547\u7684\u7B2C\u4E00\u58F0\u94C3\u54CD\u4F20\u6765\u4E86\u3002","\u6811\u9876\u7684\u661F\u661F\u843D\u8FDB\u6708\u6D77\uFF0C\u9CB8\u7FA4\u6B63\u7B49\u4F60\u56DE\u5BB6\u3002","\u4E09\u6BB5\u65C5\u7A0B\uFF0C\u4E09\u76CF\u706F\u3002\u968F\u65F6\u53EF\u4EE5\u56DE\u6765\u770B\u770B\u3002"][nt]+"\u3000\u2727 "+Se.collected.size+" / 15"}function Mo(r,e=!1){if(!(r&&(Se.turn||Ye.final))){if($i=r&&e,ye("photoTitle").textContent=$i?Se.side?"\u89C2\u5BDF \xB7 \u5DE6\u53F3\u67E5\u770B\u91D1\u6865\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u89C2\u5BDF \xB7 \u62D6\u52A8\u73AF\u987E\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2\u3000\xB7\u3000\u6EDA\u8F6E\u6216 \xB1 \u7F29\u653E",ye("centerCam").hidden=!$i,ye("shoot").hidden=$i,ye("pback").textContent=hs?"\u56DE\u5230\u6249\u9875":$i?"\u56DE\u5230\u89D2\u8272":"\u8FD4\u56DE",$i&&t0(),hs&&r&&(Ye.lensZoom=Ye.zoom,Ye.lensPitch=Ye.pitch),!r&&hs){hs=!1,Ai=!1,Se=null,nt=Ei.active,Ye.on=!1,ye("photos").hidden=!0,ye("title").hidden=!1,Object.assign(Ye,{yaw:0,pitch:0,zoom:1,pan:0,wide:!1,lensZoom:1,lensPitch:0}),Pn();return}Ye.wide=$i,Ye.pan=0,Pn(),Ye.on=r,ye("hud").hidden=r,ye("photos").hidden=!r,r||Object.assign(Ye,{yaw:0,pitch:0,zoom:1})}}function t0(){Object.assign(Ye,{yaw:0,pitch:ft(.36-Se.pitch,-.35,.9),zoom:1.95,pan:0})}ye("centerCam").onclick=t0;ye("observe").onclick=()=>Mo(!0,!0);ye("peek").onclick=()=>{hs=!0,Ai=!0,gi=!1,nt=Ei.next,er=0,yo=0;let r=jh();Se=nt?new Lo(nt,r):new ys(r),ye("title").hidden=!0,Hl=performance.now(),Mo(!0,!0)};ye("photo").onclick=()=>Mo(!0);ye("pback").onclick=()=>Mo(!1);var ef=r=>Ye.zoom=ft(Ye.zoom*r,$i?1:.36,$i?3.2:2.6);ye("closer").onclick=()=>ef(.85);ye("farther").onclick=()=>ef(1.15);ye("shoot").onclick=()=>{let r=document.createElement("a");r.href=ye("world").toDataURL("image/png"),r.download="Foldfall-"+(Se.i+1)+"-"+Date.now()+".png",r.click()};ye("photos").onwheel=r=>ef(r.deltaY<0?.92:1.08);var Qi;ye("photos").onpointerdown=r=>{r.target.closest("button")||Qi||(Qi=[..._o(r),r.pointerId],Yh(ye("photos"),r.pointerId))};ye("photos").onpointermove=r=>{if(!Qi||Qi[2]!==r.pointerId)return;let e=_o(r)[0]-Qi[0];Se.side?Ye.pan=ft((Ye.pan||0)+e*.025,-7,7):Ye.yaw+=au(e,.009),Ye.pitch=ft(Ye.pitch+(_o(r)[1]-Qi[1])*.005,-.34,.88),Qi=[..._o(r),r.pointerId]};ye("photos").onpointerup=ye("photos").onpointercancel=ye("photos").onlostpointercapture=r=>{Qi?.[2]===r.pointerId&&(Qi=null)};function n0(r){Ai&&!gi&&!Ye.on&&!Ye.final&&Se.press(r)}addEventListener("keydown",r=>{let e=r.key.toLowerCase();if(["w","s","a","d"," ","e","shift","p","escape"].includes(e)&&r.preventDefault(),!r.repeat&&!(r.key==="Enter"&&r.target.closest?.("button"))){if(!Ai){e==="escape"&&(gi?kl():qh&&Qp());return}if(e==="escape"&&gi){kl();return}if(e==="escape"&&!Ye.final){gi?kl():Ye.on?Mo(!1):e0();return}if(Ye.final&&!gi&&e==="enter"&&!ye("finish").hidden){r.preventDefault(),ye("next").click();return}if(!(gi||Ye.final)){if(e==="m"&&!Ye.on){$p();return}if(e==="p"||e==="v"){Mo(!Ye.on,e==="v");return}Ye.on||(["a","s","d","w"].includes(e)?ta.add(e):n0({" ":"jump",c:"slam",r:"dash",q:"echo",f:"freeze"}[e]||e))}}});addEventListener("keyup",r=>ta.delete(r.key.toLowerCase()));addEventListener("blur",Pn);addEventListener("orientationchange",Pn);document.addEventListener("visibilitychange",()=>{Pn(),document.hidden?Gt.track?.pause():Ai&&!hs&&Gt.start()});var wi=ye("joystick"),i0=ye("knob"),Sn={x:0,y:0},vo=null,Dr=null,{turned:r0,point:_o}=uf(ye("game"),()=>{Pn(),na?.resize()});function Yh(r,e){try{r.setPointerCapture?.(e)}catch{}}function s0(){vo=null,Sn.x=Sn.y=0,i0.style.transform="translate(0,0)"}function a0(r){let e=wi.getBoundingClientRect(),t=r.clientX-e.left-e.width/2,n=r.clientY-e.top-e.height/2;if(!e.width||!e.height)return;r0()&&([t,n]=[n,-t]);let i=Math.hypot(t,n),s=e.width*.31,a=Math.min(1,i/s);i0.style.transform="translate("+t/Math.max(1,i)*a*s+"px,"+n/Math.max(1,i)*a*s+"px)";let o=ft((a-.14)/.76,0,1)/Math.max(.01,i);Sn.x=t*o,Sn.y=n*o,Math.abs(Sn.x)<.14&&(Sn.x=0),Math.abs(Sn.y)<.14&&(Sn.y=0),Se&&!Se.side&&!Se.turn&&Math.hypot(Sn.x,Sn.y)>.2&&(Se.walkDir=[-Sn.y*Math.cos(Se.yaw)-Sn.x*Math.sin(Se.yaw),Sn.x*Math.cos(Se.yaw)-Sn.y*Math.sin(Se.yaw)])}wi.onpointerdown=r=>{r.preventDefault(),r.stopPropagation(),vo===null&&(vo=r.pointerId,Yh(wi,vo),a0(r))};wi.onpointermove=r=>{vo===r.pointerId&&a0(r)};wi.onlostpointercapture=wi.onpointerup=wi.onpointercancel=r=>{r.pointerId===vo&&s0()};for(let r of document.querySelectorAll("[data-act]"))r.onpointerdown=e=>{e.stopPropagation(),e.preventDefault(),Yh(r,e.pointerId),r.classList.add("pressed"),n0(r.dataset.act)},r.onpointercancel=r.onpointerup=r.onlostpointercapture=()=>r.classList.remove("pressed");for(let r of["contextmenu","selectstart","dragstart"])document.addEventListener(r,e=>e.preventDefault(),{capture:!0});document.addEventListener("selectionchange",()=>{let r=window.getSelection();r&&!r.isCollapsed&&r.removeAllRanges()});for(let r of[wi,ye("skills")])r.addEventListener("touchstart",e=>{e.cancelable&&e.preventDefault()},{passive:!1});addEventListener("pagehide",Pn);ye("hud").onpointerdown=r=>{r.target.closest("button,#joystick,#skills,#location,#coach")||Se.side||Se.turn||Ye.final||Dr||(Dr=[r.pointerId,..._o(r)],Yh(ye("hud"),r.pointerId))};ye("hud").onpointermove=r=>{if(Dr?.[0]!==r.pointerId||Se.turn||Se.side)return;let[e,t]=_o(r);Se.yaw+=au(e-Dr[1]),Se.pitch=ft(Se.pitch+(t-Dr[2])*.004,-.24,.84),nr?.turn(Se.yaw,Se.pitch),Dr=[r.pointerId,e,t]};ye("hud").onpointerup=ye("hud").onpointercancel=ye("hud").onlostpointercapture=r=>{r.pointerId===Dr?.[0]&&(Dr=null)};ye("hud").ondblclick=r=>{r.target.closest("button,#joystick")||(Se.yaw=Se.pitch=0)};if(!window.PointerEvent)for(let r of[wi,...document.querySelectorAll("[data-act]"),ye("hud"),ye("photos")])for(let[e,t]of[["touchstart","onpointerdown"],["touchmove","onpointermove"],["touchend","onpointerup"],["touchcancel","onpointercancel"]])r.addEventListener(e,n=>{if(!(n.target.closest("button,#joystick,#location,#coach")&&r!==wi&&!r.dataset.act)){n.stopPropagation(),n.cancelable&&n.preventDefault();for(let i of n.changedTouches)r[t]?.({target:n.target,pointerId:i.identifier,clientX:i.clientX,clientY:i.clientY,preventDefault(){},stopPropagation(){}})}},{passive:!1});var Hl=0;function Yp(r,e=!0){if(!(!Ai||gi)){if(!Ye.on&&!Ye.final&&Se.tick(r,Sn.x+Number(ta.has("d"))-Number(ta.has("a")),Sn.y+Number(ta.has("s"))-Number(ta.has("w"))),Ye.final&&(er+=r,er>=4.2&&ye("finish").hidden&&H1()),yo=Math.max(0,yo-r),ye("flash").style.opacity=Math.max(Se.impact*.78,.51*Math.sin(Se.fold*Math.PI),Ye.final?.77*Math.max(0,1-Math.abs(er-.68)/.68):0),e){let t=1-Math.exp(-r*12);Ye.lensZoom=(Ye.lensZoom||1)+(Ye.zoom-(Ye.lensZoom||1))*t,Ye.lensPitch=(Ye.lensPitch||0)+(Ye.pitch-(Ye.lensPitch||0))*t,na.draw(Se,Ye.on?0:r,Ye,er)}Ye.on||Jp()}}function Zp(r){let e=Math.min(.096,Math.max((r-Hl)/1e3,0));Hl=r,Yp(e),requestAnimationFrame(Zp)}try{ye("start").textContent="\u6B63\u5728\u8F7D\u5165\u6A21\u578B\u548C\u7EB9\u7406\u2026",na=await Xg(ye("world"),r=>ye("start").textContent="\u6B63\u5728\u5524\u9192"+_s[r]+"\u2026"),clearTimeout(window.loadDeadline),ye("retry").hidden=!0,ye("error").textContent="",ye("peek").disabled=!1,ye("stages").disabled=!1,ye("start").disabled=!1,ye("start").textContent=Jg(),ye("start").onclick=()=>ia(),qh&&window.parent.postMessage("foldfall:ready",location.origin),new URLSearchParams(location.search).has("inspect")?window.inspector={get s(){return Se},step:Yp,advance:r=>Yp(r,!1),stage:na,photo:Ye,sound:Gt,frame:Zp}:requestAnimationFrame(Zp)}catch(r){clearTimeout(window.loadDeadline),window.showLoadError(/webgl/i.test(String(r))?"\u65E0\u6CD5\u542F\u52A8 \u56FE\u5F62\u5F15\u64CE\uFF0C\u8BF7\u7528 Safari \u6253\u5F00\u7F51\u5740\u5E76\u5141\u8BB8\u56FE\u5F62\u52A0\u901F\u3002":"\u6E38\u620F\u8D44\u6E90\u8F7D\u5165\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002"),console.error(r)}function W1(){ir("\u6E32\u67D3\u7CBE\u5EA6","\u9AD8\u6E05\u6A21\u5F0F\u6309\u8BBE\u5907\u50CF\u7D20\u5BC6\u5EA6\u6E32\u67D3\u3002\u7CBE\u7EC6\u6A21\u5F0F\u63D0\u9AD8\u91C7\u6837\u7CBE\u5EA6\uFF0C\u753B\u9762\u5361\u987F\u65F6\u53EF\u4EE5\u5207\u56DE\u6D41\u7545\u3002",[["\u6D41\u7545",()=>na.setQuality(.76)],["\u9AD8\u6E05",()=>na.setQuality(1)],["\u7CBE\u7EC6",()=>na.setQuality(1.26)]])}
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
