// Screen-independent shadow and ambient occlusion bake using Fibonacci sphere samples.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <vector>
using namespace std;
struct V{
 float x,y,z;
 float dot(V a){return x*a.x+y*a.y+z*a.z;}
 V cross(V b){return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 V unit(){float l=sqrt(dot(*this));return {x/l,y/l,z/l};}
};
struct Point{V pos,n;float kind,u,v,phase;V pivot;float w,ao,k;};
constexpr int S=1536;
float depth[S*S];
int main(){
 int n,m;fread(&n,4,1,stdin);fread(&m,4,1,stdin);
 vector<Point> data(n);vector<int> ix(m);fread(data.data(),sizeof(Point),n,stdin);fread(ix.data(),4,m,stdin);
 vector<V> P(n);vector<double> sum(n),base(n),key(n),kb(n);
 for(int j=0;j<192;j++){
  float a=j*2.399963f,z=1.f-(j+.5f)/96.f,r=sqrt(1-z*z);
  V D={cos(a)*r,sin(a)*r,z},U=V{0,0,1}.cross(D).unit(),W=D.cross(U);
  fill(depth,depth+S*S,-10000.f);
  for(int i=0;i<n;i++){
   auto p=data[i].pos;p.y-=300;p.x-=120;
   P[i]={p.dot(U)*1.86f+S*.5f,p.dot(W)*1.86f+S*.5f,p.dot(D)};
  }
  for(int i=0;i<m;i+=3){
   if(data[ix[i]].kind==5)continue;
   V A=P[ix[i]],B=P[ix[i+1]],C=P[ix[i+2]];
   int x0=max(0,(int)ceil(min({A.x,B.x,C.x}))),y0=max(0,(int)ceil(min({A.y,B.y,C.y})));
   int x1=min(S-1,(int)max({A.x,B.x,C.x})),y1=min(S-1,(int)max({A.y,B.y,C.y}));
   float bx=B.x-A.x,by=B.y-A.y,cx=C.x-A.x,cy=C.y-A.y,det=bx*cy-by*cx;
   if(abs(det)<1e-7)continue;
   float inv=1/det;
   for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
    float u=((x-A.x)*cy-(y-A.y)*cx)*inv,v=((y-A.y)*bx-(x-A.x)*by)*inv;
    if(u>=0&&v>=0&&u+v<=1){
     auto &val=depth[y*S+x];val=max(val,A.z+u*(B.z-A.z)+v*(C.z-A.z));
    }
   }
  }
  float li=pow(max(0.f,D.dot({.59f,-.71f,.38f})),12);
  for(int i=0;i<n;i++){
   auto p=P[i];int x=round(p.x),y=round(p.y);
   if(x<0||x>=S||y<0||y>=S)continue;
   float dist=depth[y*S+x]-p.z,weight=data[i].n.dot(D);
   weight=data[i].kind==0?max(0.f,weight):abs(weight);
   float occ=dist>1.15f?1.f/(1.f+dist*.015f):0.f;
   sum[i]+=weight*occ;base[i]+=weight;
   key[i]+=li*(dist>1.4f);kb[i]+=li;
  }
 }
 for(int i=0;i<n;i++){
  putchar(round(255*(1-sum[i]/max(.001,base[i]))));
  putchar(round(255*(1-key[i]/max(.001,kb[i]))));
 }
}
