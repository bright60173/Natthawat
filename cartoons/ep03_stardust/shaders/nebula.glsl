// drifting through the remnant until a new star lights up
const vec3 SP=vec3(.0,.55,9.);
float swirl;vec3 W;
float dens(vec3 p,int o,bool nw){vec3 q=p-SP;float r=length(q);float sw=swirl*exp(-r*.42);q.xz*=rot(sw*1.5/(.6+r*.45));
 if(nw)W=vec3(fbm(M3*q*.55+3.,3),fbm(M3*q*.55+17.,3),fbm(M3*q*.55+31.,3))-.44;
 float f=fbm(M3*(q*vec3(.62,.42,.62))+W*2.3+vec3(0,gt*.012,0),o);
 float d=(f-.515)*1.35;d+=.17*ss(.6,3.8,abs(q.x+.5*sin(q.y*.7)))-.26*exp(-r*r*.16);
 d-=swirl*(.34*ss(5.2,1.6,r)+.30*ss(-1.,-3.2,p.z-SP.z)); // gas is swept up, the view opens
 return sat(d*4.6);}
mat3 TL;
float dsk(vec3 p,out float rr){vec3 q=TL*(p-SP);rr=length(q.xz);float y=q.y/(.035+.060*rr);if(rr>2.5||abs(y)>2.6)return 0.;
 float a=atan(q.z,q.x)+2.1*log(rr+.05)-gt*(.35+.5/(rr+.4));float arm=.5+.5*cos(2.*a+.9*n3(q*2.));
 float st=ridge(vec3(cos(a)*1.3,sin(a)*1.3,rr*5.5),5);float gap=(1.-.85*exp(-pow((rr-.98)/.055,2.)))*(1.-.75*exp(-pow((rr-1.52)/.06,2.)));
 return exp(-y*y)*ss(2.4,1.3,rr)*ss(.10,.34,rr)*gap*(.18+.9*arm*arm+1.3*st*st)*swirl;}
void main(){{float A=.62,B=.30;TL=mat3(1,0,0, 0,cos(A),sin(A), 0,-sin(A),cos(A))*mat3(cos(B),-sin(B),0, sin(B),cos(B),0, 0,0,1);}vec2 uv=UV();swirl=ss(1.2,5.6,t);float k=t/T;
 vec3 ro=vec3(.5*sin(t*.22),.25+.08*t,mix(-.4,4.2,k*(.55+.45*k)));vec3 rd=cam(uv,ro,SP+vec3(0,-.32,0),.18-.05*t,.86);
 vec3 bgc=stars(rd,1./res.x*1.1)*.8+vec3(.010,.016,.030);
 float ig=ss(4.35,4.75,t);float young=.52+.08*ss(0.,4.,t);float lum=young+ig*.30+.9*ig*exp(-max(t-4.7,0.)*2.4);
 float ts=dot(SP-ro,rd);const int N=112;float far=15.;float z=.25+.10*dith();vec3 ac=vec3(0);float tr=1.;float trS=1.;bool dn=false;
 for(int i=0;i<N;i++){vec3 p=ro+rd*z;float ds=.055+.019*z;if(swirl>.02){vec3 dq=TL*(p-SP);if(length(dq.xz)<2.6)ds=min(ds,max(.032,(abs(dq.y)-.30)*.8));}float rr;float dd=dsk(p,rr);if(z>far)break;if(!dn&&z>ts){trS=tr;dn=true;}
  vec3 lv=SP-p;float r=length(lv);vec3 L=lv/r;float d=dens(p,6,true);
  if(d>.004){float dl=dens(p+L*.28,3,false);float dl2=dens(p+L*.8,2,false);float sh=exp(-(dl*.28+dl2*.6)*3.0);
   float edge=sat((d-dl)*1.6+.18);float fall=1./(.35+r*r*.26);
   vec3 ion=mix(vec3(.05,.55,.80),vec3(1.0,.33,.09),ss(1.9,4.0,r+.5*d));ion=mix(ion,vec3(.62,.06,.20),ss(3.2,7.,r));
   vec3 e=ion*lum*fall*(.12+3.4*edge*edge)*sh*2.9*(1.-.62*ig);e+=mix(vec3(.022,.040,.085),vec3(.030,.008,.018),d)*.6;     // ambient scatter
   e+=vec3(1.4,.75,.35)*lum*exp(-r*r*3.)*.16;
   float a=exp(-d*ds*3.4);ac+=tr*(1.-a)*e;tr*=a;if(tr<.015)break;}
  if(dd>.01){float k2=sat(rr/2.2);vec3 e=mix(vec3(2.6,1.55,.80),vec3(1.35,.34,.09),ss(.0,.5,k2));e=mix(e,vec3(.16,.34,.62),ss(.55,1.,k2));
   e*=(.30+.42*ig)*(.35+1.5*exp(-rr*1.1));float a=exp(-dd*ds*5.5);ac+=tr*(1.-a)*e*(.35+dd);tr*=a;if(tr<.015)break;}
  z+=ds;}
 if(!dn)trS=tr;vec3 col=ac+bgc*tr;
 // star core with diffraction spikes
 vec3 u=normalize(cross(normalize(SP-ro),vec3(0,1,0))),w=cross(u,normalize(SP-ro));vec3 dv=rd-normalize(SP-ro);vec2 s=vec2(dot(dv,u),dot(dv,w));s*=rot(.26);float r=length(s);
 float vis=mix(.35,1.,trS);float core=(.00010+.0009*ig)/(r*r+.00002+.0001*ig);
 float sp=ig*(.0022/(abs(s.x)+.0016)*exp(-abs(s.y)*5.)+.0022/(abs(s.y)+.0016)*exp(-abs(s.x)*5.));
 col+=vis*lum*(vec3(1.25,1.1,.95)*min(core,18.)+vec3(.8,.9,1.2)*sp*.55+vec3(1.,.55,.3)*.012/(r+.06));
 // iron dust: gold grains in parallax
 for(int j=0;j<7;j++){float zz=.55+.62*float(j);vec3 q=ro+rd*zz;q+=vec3(gt*.05,-gt*.03,0.);vec3 g=q*(3.4-.22*float(j));vec3 c=floor(g);vec3 h=h33(c+float(j)*13.);if(h.x>.72){float sz=.035+.05*h.y;float a=length(g-c-.3-.4*h.yzx)/sz;float tw=.6+.4*sin(gt*3.+h.z*30.);col+=vec3(1.7,.78,.26)*exp(-a*a*1.4)*tw*(.35+.75*lum)*.8;}}
 O=vec4(col,1);}
