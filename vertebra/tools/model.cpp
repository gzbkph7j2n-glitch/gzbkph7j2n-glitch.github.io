#include <cmath>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <cstdlib>
using namespace std;
using F=float;
const F pi=M_PI;
const int W=414,H=896,D=3,Wd=W*D,Hd=H*D,N=17;
F sq(F a){return a*a;}
F clamp1(F a){return min(1.f,max(0.f,a));}
F sm(F a,F b,F k){return min(a,b)-sq(max(k-abs(a-b),0.f))*.25f/k;}
F ell(F x,F y,F z,F a,F b,F c){
 return (sqrtf(sq(x/a)+sq(y/b)+sq(z/c))-1)*min(a,min(b,c));
}
struct Point{F x,y,z,c;};
vector<Point> pts,hook;
F body(F X,F Y,F Z){
 F x=abs(X),y=Y,z=Z;
 F wy=y+.75f*sinf(.3f*x+.12f*z)+.6f*sinf(.38f*z+.1f*x);
 F wx=x+.5f*sinf(.6f*y-.18f*z)+.32f*sinf(.39f*z+.4f*x);
 F a=ell(wx,wy,(z+6.5f),12.5f+2.5f*sq(y/15),18,8.8f);
 a=max(a,abs(wy)-14.1f-.01f*sq(wx));
 a=sm(a,ell(x-13,wy+2,z+1-0.3f*(x-12),6,9.4,6.2),3.5);
 a=sm(a,ell(x-8.8,wy-1.5,z-5+.48f*(x-9),6.4,11,6.8),2.5);
 a=sm(a,ell(x,wy-2,z-9,8,8,4.6),3);
 a=sm(a,ell(x-11.6,wy+12,z-4,4.5,5,4.6),2);
 a=sm(a,ell(x-9.2,wy-12.9,z-2.6,5.2,5.5,4),2.7);
 a=sm(a,ell(x,wy-8,z-12-.48f*(y-8),4.5,9,5),3.2);
 a=-sm(-a,ell(wx,0,z-4.5,5.9,100,4.1),1.3);
 a=-sm(-a,ell(wx-8,wy+7,z-12,3.2,4,5),1.9);
 F u=clamp1((x-13)/60);
 F dy=wy+2+u*(62-58*u+31*u*u)+1.8f*sinf(u*7)+4*sq(max(0.f,(u-.9f)*10.f));
 F dz=z-2-7*sinf(4*u)-3*u;
 F h=1.05+7.4*sq(1-u)+1.24f*sinf(9*u)*sinf(pi*u);
 F w=.9+5.4*(1-u)*(1-u)+1.6f*sq(sinf(4*u));
 F r=ell(min(0.f,x-13)+max(0.f,x-73),dy,dz-.28f*dy,3,h,w);
 if(x<18)r=max(r,13-x);
 a=sm(a,r,3.1);
 a=-sm(-a,ell(x-35,dy+.58f,dz,10.5,1.55,14),.8);
 if(x>18){
 F t=clamp1((x-21)/27);
 F spur=ell(min(0.f,x-21)+max(0.f,x-48),y+11+24*t+2*sinf(4*t),z-7-4*t,2,3.8-3.1*t,3-2.3*t);
 a=sm(a,spur,1.2);
 }
 return a;
}
F clasp(F X,F Y,F Z){
 F d=ell(X,max(0.f,abs(Y)-4.5f),Z,3.5,3.4,1.85);
 return max(d,-ell(X,abs(Y)-4.5f,0,1.23,1.23,5));
}
void build(){
 const F step=.36;
 for(int i=-206;i<207;i++)for(int j=-123;j<63;j++)for(int k=-52;k<66;k++){
 F x=i*step,y=j*step,z=k*step;
 if(abs(x)>22&&(y>4||z< -10||z>15))continue;
 F b=body(x,y,z);
 if(b<.55f){
 F w=.11f*expf(-sq((b+.31f)/.44f))+.0015f*clamp1(-b*2);
 w+=.009f*expf(-sq((b+2.1f)/.47f));
 w*=1+.08f*sinf(.57f*x+.32f*y)*sinf(z*.65f)+.078f*cosf(.21f*x-.49f*y);
 pts.push_back({x,y,z,w});
 }}
 for(int i=-12;i<=12;i++)for(int j=-24;j<=24;j++)for(int k=-8;k<=8;k++){
 F x=i*step,y=j*step,z=k*step;
 F b=clasp(x,y,z);if(b<.6f)hook.push_back({x,y,z,.16f*expf(-sq((b+.18f)/.46f))+.007f});
 }
 fprintf(stderr,"points %lu\n",pts.size());
}
F X(F i,F t){return 207+38*sinf(i*.395f-.08f+.13f*sinf(t*.523599f)) + 5*sinf(t*.523599f+i*.45f);}
F Y(F i,F t){return 171+34.1f*i + 3.3f*sinf(t*1.04719755f);}
F wave(F x){return .5f-.5f*cosf(pi*clamp1(x));}
F tilt(F t){return .17f*sinf(t*.523599f)+.36f*(wave((t-7.2)/1.5)-wave((t-9.1)/1.55));}
struct Pose{
 F cx,cy,ux,uy,vx,vy,zx,zy,l,r,off,stretch,ax,ay;
 Pose(int i,F t){
 F a=-atan2f(X(i+.5,t)-X(i-.5,t),34.1f)+.035f*sinf(i*1.9f);
 F b=.45f*sinf(.57f*i+.5f)+tilt(t)+.11f*sinf(t*1.04719755f+.44f*i);
 F c=.16f*cosf(.74f*i+.8f)+.12f*sinf(.523599f*t);
 F s=.65f+.46f*sinf(i*pi/16)+.04f*cosf(i*1.79f);
 F sy=hypotf(X(i+.5,t)-X(i-.5,t),34.1f)/34.1f;
 F ca=cosf(a),sa=sinf(a),cb=cosf(b),sb=sinf(b),cc=cosf(c),sc=sinf(c);
 cx=X(i,t);cy=Y(i,t);
 ux=(cb*ca-sb*sc*sa)*s;uy=(cb*sa+sb*sc*ca)*s;
 vx=-sa*cc*sy;vy=ca*cc*sy;
 zx=(sb*ca+cb*sc*sa)*s;zy=(sb*sa-cb*sc*ca)*s;
 l=1+.19f*cosf(i*1.77f)+.09f*sinf(i*.62f);
 r=1+.19f*sinf(i*1.53f)-.09f*sinf(i*.62f);
 off=.22f*cosf(i*1.67f);
 stretch=.18f*sinf(i*1.42f);
 ax=-sa;ay=ca;
 }
 void local(F x,F y,F z,F& A,F& B){
 F ext=max(abs(x)-16,0.f);
 y+=ext*(stretch+(x>0?1:-1)*off*.47f);
 x+=ext*(x>0?r-1:1-l);
 A=cx+x*ux+y*vx+z*zx;B=cy+x*uy+y*vy+z*zy;
 }
};
void draw(int frame){
 F t=frame/30.f;
 vector<F> buf(Wd*Hd),tmp(Wd*Hd);
 vector<unsigned char> out(Wd*Hd);
 auto splat=[&](F x,F y,F w){
 x*=D;y*=D;
 int X=int(x),Y=int(y),p=X+Y*Wd; F dx=x-X,dy=y-Y;
 if(X<1||X>=Wd-1||Y<1||Y>=Hd-1)return;
 buf[p]+=w*(1-dx)*(1-dy);buf[p+1]+=w*dx*(1-dy);buf[p+Wd]+=w*(1-dx)*dy;buf[p+Wd+1]+=w*dx*dy;
 };
 char fi[120];sprintf(fi,"seq/%03d.txt",frame);FILE* fp=fopen(fi,"w");
 for(int i=0;i<N;i++){
 Pose m(i,t);
 for(auto p:pts){
 F a,b;m.local(p.x,p.y,p.z,a,b);splat(a,b,p.c);
 }
 if(i<N-1){
 Pose n(i+1,t);
 F x=(m.cx+n.cx)*.5f+(m.zx+n.zx)*6,y=(m.cy+n.cy)*.5f+(m.zy+n.zy)*6;
 for(auto p:hook)splat(x+p.x*m.ay+p.y*m.ax,y-p.x*m.ax+p.y*m.ay,p.c);
 }
 F lx,ly,rx,ry;m.local(-24,-13,6,lx,ly);m.local(24,-13,6,rx,ry);
 fprintf(fp,"%.3f %.3f %.3f %.3f %.3f %.3f\n",m.cx,m.cy,lx,ly,rx,ry);
 }
 fclose(fp);
 for(int i=4;i<int(buf.size())-4;i++)tmp[i]=(.4f*buf[i]+.24f*(buf[i-1]+buf[i+1])+.06f*(buf[i-2]+buf[i+2]));
 for(int i=Wd*5;i<int(buf.size())-Wd*5;i++){
 F v=.4f*tmp[i]+.24f*(tmp[i-Wd]+tmp[i+Wd])+.06f*(tmp[i-2*Wd]+tmp[i+2*Wd]);
 F cross=.25f*(tmp[i+5]+tmp[i-5]+tmp[i+4*Wd]+tmp[i-4*Wd]); F c=max(.20f*v,v+.61f*(v-cross)); out[i]=int(255*(1-expf(-c*.54f))+.5f);
 }
 sprintf(fi,"seq/%03d.a",frame);fp=fopen(fi,"wb");fwrite(out.data(),1,out.size(),fp);fclose(fp);
}
int main(int argc,char**argv){
 build();
 #pragma omp parallel for schedule(dynamic) num_threads(6)
 for(int i=atoi(argv[1]);i<atoi(argv[2]);i+=atoi(argv[3]))draw(i);
}
