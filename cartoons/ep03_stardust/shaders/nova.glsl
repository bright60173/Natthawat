// supernova: flash, expanding self-similar volume, shock ring, planet in the blast
const float T0=.50;
void main(){vec2 uv=UV();float s=max(t-T0,0.);float on=step(T0,t);
 vec3 ro=vec3(.25*sin(t*.12),.10,-mix(3.9,4.5,t/T));vec3 rd=cam(uv,ro,vec3(0,-.30,0),.05*t,.95);
 float R=on*(.10+2.15*(1.-exp(-s*.62))+.10*s);
 vec3 col=stars(rd,1./res.x*1.1)*mix(.55,.8,on);
 float b=length(ro-rd*dot(ro,rd));
 if(on<.5){col+=vec3(.75,.88,1.25)*(.00022/(b*b+.00006)+.005/(b+.02))*(1.+.6*sin(t*70.))+0.;}
 float Tm=exp(-s*.55);
 if(on>.5){
  vec2 h=sph(ro,rd,vec3(0),R*1.28);if(h.x<1e8){float a=max(h.x,0.);const int N=84;float ds=(h.y-a)/float(N);float z=a+ds*dith();vec3 ac=vec3(0);float tr=1.;
   for(int i=0;i<N;i++){vec3 p=(ro+rd*z)/R;float r=length(p);vec3 n=p/max(r,1e-3);
    float w=fbm(n*2.3+vec3(3.,1.,s*.05),3)-.47;
    float re=r-w*.85;                       // fingers (Rayleigh-Taylor like)
    vec3 q=p*3.1+w*1.5;float f=ridge(q-n*s*.12,5);float g=fbm(p*5.5+9.+n*s*.2,4);
    float sh=exp(-pow((re-.84)/.12,2.));float mid=ss(1.,.5,re)*ss(.05,.45,re);float core=exp(-r*r*7.);
    float fil=pow(sat(f*1.30-.12),3.2);
    float den=sh*(.35+2.6*fil)+mid*(1.9*fil+.25*ss(.45,.75,g))+core*.5;
    if(den>.004){
     vec3 e=mix(vec3(1.25,.07,.07),vec3(2.3,.66,.13),sat(fil*1.25));          // hydrogen red -> gold
     e=mix(e,vec3(.16,.72,1.55)*(.8+1.2*fil),ss(.80,.30,re)*.88);                 // oxygen teal interior
     e=mix(e,vec3(1.9,1.7,1.5),core);e=mix(e,vec3(2.0,1.35,.85),Tm*Tm*.7);
     e*=.62+4.2*Tm*Tm*Tm;
     float ab=den*(1.5+1.6*sh);float dt=exp(-ab*ds/R*2.1);ac+=tr*(1.-dt)*e*(.10+2.1*fil*fil+.35*core);tr*=dt;if(tr<.02)break;}
    z+=ds;}
   col=col*tr+ac*1.45;}
  // forward shock: thin bright limb and an equatorial ring
  float Rs=R*1.24;float lm=exp(-pow((b-Rs)/(.010+.006*s),2.))+.35*exp(-max(Rs-b,0.)*9.)*step(b,Rs);float an=fbm(normalize(ro-rd*dot(ro,rd))*5.+s*.1,4);col+=vec3(.55,.80,1.5)*lm*.75*exp(-s*.38)*(.35+an);
  vec3 ax=normalize(vec3(.35,1.,-.42));float pl=-dot(ro,ax)/dot(rd,ax);if(pl>0.){vec3 q=ro+rd*pl;float r=length(q);float rr=2.15*(1.-exp(-s*1.25))+.05;float w=.03+.045*s;float x=(r-rr)/w;float k=exp(-x*x*(x>0.?6.:.35))*exp(-s*.75);col+=vec3(.75,.95,1.6)*k*1.5*(.55+.9*fbm(vec3(q.xz/r*6.,r*2.-s*3.),4));}
  // ejecta sparks (projected radial streaks)
  vec3 rt=normalize(cross(vec3(0,1,0),-ro)),up=normalize(cross(-ro,rt));vec3 cp=ro-rd*dot(ro,rd);vec2 q=vec2(dot(cp,rt),dot(cp,up));float r=length(q),a2=atan(q.y,q.x)/PI*.5+.5;
  for(int j=0;j<4;j++){float na=70.+47.*float(j);float ia=floor(a2*na);float rr=hi(ivec3(int(ia),j,11));float r2=hi(ivec3(int(ia),j,23));if(rr>.5){float pr=(1.-exp(-s*(.7+rr)))*(1.6+3.2*r2);float w=abs(fract(a2*na)-.5)*2.*(r*6.28/na)/.012;float x=(pr-r)/(.10+.35*exp(-s*2.));col+=mix(vec3(2.6,1.2,.4),vec3(1.4,1.7,2.4),r2)*exp(-w*w)*(x>0.?exp(-x*3.):0.)*exp(-s*.55)*1.6;}}
  // the flash
  float fl=exp(-s*3.4);col+=vec3(1.,1.05,1.25)*(exp(-s*7.)*9.+fl*5.*exp(-b*1.15));col+=vec3(1.1,1.0,1.1)*exp(-s*.9)*.05/(b*b+.03);
 }
 // planet in the foreground
 vec3 f=normalize(vec3(0,-.3,0)-ro);vec3 rt=normalize(cross(f,vec3(sin(.05*t),cos(.05*t),0)));vec3 up=cross(rt,f);
 vec3 pc=ro+f*2.05+rt*mix(-.50,-.44,t/T)+up*mix(-1.02,-.95,t/T);float pr=.60;vec2 ph=sph(ro,rd,pc,pr);
 vec3 L=normalize(-pc);float lum=on*(7.*exp(-s*2.2)+1.7*exp(-s*.22))+.02;
 float hit=ss(1.0,1.9,s);
 vec3 cr=ro+rd*dot(pc-ro,rd);float pd=length(cr-pc);vec3 cn=(cr-pc)/pd;float lit=sat(dot(cn,L)*.75+.35);
 if(ph.x>1e8){float al=(pd-pr);float strip=fbm(cn*7.-L*s*1.6+vec3(al*3.),5);
  col+=vec3(.45,.70,1.35)*exp(-al*26.)*lit*lit*lum*.55*(1.-.6*hit);
  col+=hit*vec3(2.4,.85,.25)*exp(-al*6.5)*pow(strip*1.35,3.)*lit*1.4;}
 else{vec3 p=ro+rd*ph.x;vec3 n=(p-pc)/pr;float e=.012;float h0=fbm(n*4.,7);vec3 g=vec3(fbm((n+vec3(e,0,0))*4.,7),fbm((n+vec3(0,e,0))*4.,7),fbm((n+vec3(0,0,e))*4.,7))-h0;vec3 bn=normalize(n-g/e*.22);
  float d=sat(dot(bn,L));float cl=ss(.50,.72,fbm(n*vec3(3.,6.,3.)+fbm(n*4.,4)*1.5,6))*(1.-hit);
  vec3 base=mix(vec3(.05,.10,.16),vec3(.24,.17,.11),ss(.46,.52,h0));vec3 c=mix(base*d,vec3(.75)*sat(dot(n,L)),cl*.85)*lum*vec3(1.,.93,.88);
  float fr=pow(1.-sat(dot(n,-rd)),3.);c+=vec3(.40,.65,1.3)*fr*sat(dot(n,L)+.35)*lum*.55;
  float cr3=ridge(n*3.4+2.,6);float burn=ss(-.25,.75,dot(n,L)+hit*.9-.45);c+=hit*burn*vec3(3.4,.62,.06)*pow(sat(cr3*1.32-.22),6.)*3.;c+=hit*burn*vec3(.5,.07,.01)*.35;
  col=c;}
 O=vec4(col,1);}
