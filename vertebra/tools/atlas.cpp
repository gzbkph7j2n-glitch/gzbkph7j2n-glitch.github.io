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
 const F step=.228;
 for(int i=-333;i<334;i++)for(int j=-215;j<96;j++)for(int k=-83;k<92;k++){
 F x=i*step,y=j*step,z=k*step;
 if(abs(x)>22&&(y>4||z< -10||z>15))continue;
 F b=body(x,y,z);
 if(b<.55f){
 F w=.11f*expf(-sq((b+.28f)/.38f))+.0015f*clamp1(-b*2);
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

const int L=640,T=272,A=57;
void tile(int i){
 F b=(i-28)*.047f, cb=cosf(b),sb=sinf(b);
 vector<F> v(L*T,0),hm(L*T,0);
 for(auto p:pts){
 F u=clamp1((abs(p.x)-13)/50),sy=.06f*sinf(b*2);
 F x=320+4*(p.x*cb+p.z*sb),y=190+4*(p.y+p.z*sy+u*u*p.x*.045f);
 F c=p.c*.395f*(1+.11f*cosf(p.x*.4f+p.y*.68f)+.086f*sinf(p.z*1.7f-p.x*.34f));
 int X=x,Y=y,k=X+Y*L;
 if(X<4||X>=L-4||Y<4||Y>=T-4)continue;
 x-=X;y-=Y;
 v[k]+=c*(1-x)*(1-y);v[k+1]+=c*x*(1-y);v[k+L]+=c*(1-x)*y;v[k+L+1]+=c*x*y;
 }
 for(int k=3;k<L*T-3;k++)hm[k]=v[k]*.54f+.21f*(v[k-1]+v[k+1])+.02f*(v[k-2]+v[k+2]);
 vector<unsigned char> out(L*T,0);
 for(int k=L*5;k<L*T-L*5;k++){
 F a=hm[k]*.54f+.21f*(hm[k-L]+hm[k+L])+.02f*(hm[k-2*L]+hm[k+2*L]);
 F n=(hm[k+5]+hm[k-5]+hm[k+L*4]+hm[k-L*4])*.25;
 F f=max(a*.42f,a+.61f*(a-n));
 out[k]=roundf(255.f*(1-expf(-f*.59f)));
 }
 char file[80];sprintf(file,"tiles/%02d.raw",i);FILE* fp=fopen(file,"wb");fwrite(out.data(),1,out.size(),fp);fclose(fp);
}
int main(){build();
 #pragma omp parallel for schedule(dynamic) num_threads(5)
 for(int i=0;i<A;i++)tile(i);}
