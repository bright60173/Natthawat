#version 330
precision highp float;
out vec4 O;
uniform vec2 res; uniform float t,T,gt,seed; uniform vec2 jit;
#define PI 3.14159265
#define sat(x) clamp(x,0.,1.)
#define ss smoothstep
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hi(ivec3 q){uvec3 u=uvec3(q)*uvec3(1597334677u,3812015801u,2798796415u);uint n=u.x^u.y^u.z;n=(n^(n>>15))*1103515245u;n^=n>>13;n*=2654435761u;n^=n>>16;return float(n>>8)*(1./16777216.);}
float h31(vec3 p){return hi(ivec3(floor(p)));}
vec3 h33(vec3 p){ivec3 i=ivec3(floor(p));return vec3(hi(i),hi(i+ivec3(57,113,7)),hi(i+ivec3(131,17,271)));}
float h11(float x){return hi(ivec3(int(floor(x)),7,3));}
float n3(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(hi(i),hi(i+ivec3(1,0,0)),f.x),mix(hi(i+ivec3(0,1,0)),hi(i+ivec3(1,1,0)),f.x),f.y),
            mix(mix(hi(i+ivec3(0,0,1)),hi(i+ivec3(1,0,1)),f.x),mix(hi(i+ivec3(0,1,1)),hi(i+ivec3(1,1,1)),f.x),f.y),f.z);}
const mat3 M3=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p,int o){float a=.5,s=0.;for(int i=0;i<o;i++){s+=a*n3(p);p=M3*p*2.03+3.1;a*=.5;}return s;}
float ridge(vec3 p,int o){float a=.5,s=0.;for(int i=0;i<o;i++){float n=1.-abs(2.*n3(p)-1.);s+=a*n*n;p=M3*p*2.07+1.7;a*=.5;}return s;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float dith(){return fract(ign(gl_FragCoord.xy)+seed*.61803399);}
vec3 bb(float k){ // blackbody-ish ramp, k in kilo-kelvin
 float r=k<6.6?1.:clamp(1.29*pow(k*10.-60.,-.1332),0.,1.);
 float g=k<6.6?clamp(.39*log(max(k*10.,1e-3))-.632,0.,1.):clamp(1.13*pow(k*10.-60.,-.0755),0.,1.);
 float b=k>=6.6?1.:(k<1.9?0.:clamp(.543*log(k*10.-10.)-1.196,0.,1.));
 vec3 c=vec3(r,g,b);return c*c;}
vec3 stars(vec3 d,float px){ // px: pixel angle
 vec3 c=vec3(0);float K=22.;
 for(int l=0;l<4;l++){vec3 q=d*K+17.3*float(l);vec3 ip=floor(q);vec3 r=h33(ip+float(l)*91.);vec3 sp=normalize(ip-17.3*float(l)+.3+.4*r);
  float a=length(d-sp)/max(px,1e-4);float m=h31(ip+37.*float(l+1));float mk=max((m-.80)*5.,1e-4);float b=step(.80,m)*(.07+7.*pow(mk,14.)+.5*pow(mk,4.));
  c+=b*exp(-a*a*1.1)*mix(vec3(1.,.72,.5),vec3(.62,.78,1.),r.x)*(1.3-.2*float(l));K*=1.9;}
 return c;}
vec3 cam(vec2 uv,vec3 ro,vec3 ta,float roll,float f){vec3 w=normalize(ta-ro),u=normalize(cross(w,vec3(sin(roll),cos(roll),0.))),v=cross(u,w);return normalize(uv.x*u+uv.y*v+f*w);}
vec2 sph(vec3 ro,vec3 rd,vec3 c,float r){vec3 o=ro-c;float b=dot(o,rd),h=b*b-dot(o,o)+r*r;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
vec2 UV(){return (gl_FragCoord.xy+jit-.5*res)/res.x;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
