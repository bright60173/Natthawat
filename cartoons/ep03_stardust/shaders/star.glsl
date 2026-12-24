// living giant (mode 0) and its collapse (mode 1)
uniform float mode;
float R0(){if(mode<.5)return 1.;float b=1.+.035*sin(t*9.)*ss(.2,1.8,t)*ss(3.0,2.4,t)+.10*ss(1.4,2.9,t);float k=ss(3.0,3.75,t);return mix(b,.012,k*k*(2.-k));}
float hot(){return mode<.5?1.:mix(mix(1.,.50,ss(.0,2.4,t)),3.2,ss(3.0,3.6,t));}
vec3 surf(vec3 q,float mu){
 float tm=gt*.10;vec3 w=vec3(fbm(q*2.1+tm,4),fbm(q*2.1+7.-tm,4),fbm(q*2.1+13.,4))-.47;
 float big=fbm(q*2.6+w*2.4+tm*.6,5);
 float gr=ridge(q*13.+w*5.+tm*1.7,4);float fine=ridge(q*34.+w*7.-tm*2.,3);
 float v=.42*ss(.25,.72,big)+.40*(1.-gr)+.18*(1.-fine);
 float spot=ss(.60,.68,fbm(q*1.7+4.+tm*.3,4));v*=1.-.75*spot;
 float k=mix(1.15,2.75,pow(sat(v*1.12),1.7))*(.62+.38*hot());
 vec3 c=bb(k)*pow(sat(v)*1.35,3.0)*2.5;c+=vec3(2.6,1.1,.28)*pow(sat(1.-gr*1.55),4.)*1.1;
 return c*(.30+.70*pow(mu,.55))*(.5+.5*min(hot(),1.5));}
vec3 path;
void main(){vec2 uv=UV();float a=mode<.5?t*.05-.3:.2+t*.05;
 float dist=mode<.5?mix(2.15,3.35,ss(0.,1.,t/T)*.75+.25*t/T):mix(3.1,2.9,t/T);
 vec3 ro=vec3(sin(a)*dist,.14,-cos(a)*dist);
 vec3 rt=normalize(vec3(cos(a),0,sin(a)));
 vec3 ta=mode<.5?rt*mix(.05,.12,t/T)+vec3(0,mix(0.,-.12,t/T),0):vec3(0,-.12,0);
 vec3 rd=cam(uv,ro,ta,mode<.5?.12:.0,.95);
 float R=R0();vec2 h=sph(ro,rd,vec3(0),R);
 vec3 col=stars(rd,1./res.x*1.1)*(mode<.5?.5:.9)+vec3(.012,.005,.010)*fbm(rd*3.,4);
 float b=length(ro+rd*max(-dot(ro,rd),0.));
 if(h.x<1e8&&h.x>0.){vec3 p=ro+rd*h.x;vec3 n=p/R;float mu=sat(dot(n,-rd));col=surf(n,mu);col+=vec3(1.9,.35,.05)*pow(1.-mu,3.)*.8*hot();}
 // corona + prominences: march a thin shell
 vec2 so=sph(ro,rd,vec3(0),R*1.75);
 if(so.x<1e8&&R>.03){float s0=max(so.x,0.),s1=(h.x<1e8)?h.x:so.y;const int N=44;float ds=(s1-s0)/float(N);float s=s0+ds*dith();vec3 ac=vec3(0);
  for(int i=0;i<N;i++){vec3 p=(ro+rd*s)/R;float r=length(p);vec3 n=p/r;float al=r-1.;
   float base=exp(-al*8.5);if(base>.004){
   vec3 q=n*3.2+vec3(0,0,al*.8);float w=fbm(q*1.3+gt*.05,3);
   float f=ridge(n*6.5+vec3(w*2.8)+al*vec3(1.4,2.,-1.)-gt*.05,4);
   float arch=ss(.60,.80,ridge(vec3(n*2.7+w*.8)+al*2.6*vec3(.7,-.4,.5)+gt*.02,3));
   ac+=(vec3(2.4,.50,.09)*pow(f,3.)*exp(-al*13.)*5.+vec3(3.2,.62,.12)*arch*exp(-al*6.)*ss(.0,.05,al)*2.6+vec3(1.3,.28,.06)*base*.55)*ds/R;}
   s+=ds;}
  col+=ac*min(hot(),1.6)*(mode<.5?1.:ss(.03,.4,R));}
 // glow halo
 float bh=max(b/R-1.,0.);col+=vec3(1.5,.36,.07)*(.42*exp(-bh*3.2)+.06/(1.+bh*bh*6.))*step(h.y,-1e8)*min(hot(),2.)*ss(.0,.4,R);
 if(mode<.5){ // doomed planet crossing in front
  float k=t/T;vec3 pc=normalize(-ro)*1.55+ro+rt*mix(.42,-.16,k)+vec3(0,mix(.34,.48,k),0);float pr=.115;
  vec2 ph=sph(ro,rd,pc,pr);vec3 cr=ro+rd*dot(pc-ro,rd);float pd=length(cr-pc);
  float at=exp(-max(pd-pr,0.)*95.)*step(pr,pd);col=mix(col,col*.5,at*.5);col+=vec3(3.2,1.0,.30)*at*.75;
  if(ph.x<1e8){vec3 p=ro+rd*ph.x;vec3 n=(p-pc)/pr;vec3 L=normalize(-pc);float d=sat(dot(n,L)+.08);float g=fbm(n*3.2+3.,5);float cr2=ridge(n*4.+1.,5);
   vec3 rk=mix(vec3(.10,.05,.035),vec3(.34,.17,.09),g);vec3 pc2=rk*d*vec3(4.,1.7,.7)+vec3(.006,.004,.006);
   pc2+=vec3(2.6,.45,.04)*pow(sat(cr2*1.25-.25),7.)*1.3*(.3+d);
   pc2+=vec3(3.,.9,.25)*pow(1.-sat(dot(n,-rd)),4.)*(.15+sat(dot(n,L)+.55))*.9;col=pc2;}
  float md=h11(1.);vec3 mc=pc+vec3(cos(t*.5+2.)*.23,.05,sin(t*.5+2.)*.23);vec2 mh=sph(ro,rd,mc,.022);if(mh.x<1e8&&(ph.x>1e8)){vec3 n=(ro+rd*mh.x-mc)/.022;col=vec3(.9,.4,.2)*sat(dot(n,normalize(-mc)))*(.5+.5*n3(n*6.))+.004;}
 }else{
  // material falling inward
  float k=ss(2.5,3.0,t)*ss(4.6,3.7,t);if(k>0.){vec3 c0=ro+rd*(-dot(ro,rd));vec2 q=vec2(dot(c0,rt),c0.y);float r=length(q),an=atan(q.y,q.x);
   float st=0.;for(int j=0;j<3;j++){float fj=float(j);float na=170.+110.*fj;float ia=floor((an/PI*.5+.5)*na);float rr=hi(ivec3(int(ia),j,5));float ph=fract(rr*7.+t*(1.1+rr)+r*(.55+.3*rr));
    float w=abs(fract((an/PI*.5+.5)*na)-.5)*2.;st+=pow(ph,7.)*ss(1.,.2,w)*step(.45,rr);}
   col+=k*st*mix(vec3(2.2,.9,.35),vec3(1.2,1.6,2.6),ss(1.,.1,r))*exp(-r*.9)*1.1*ss(R*.98,R*1.12+.01,b);}
  // the compact ember that is left, and a breath of darkness
  float e=ss(3.55,3.8,t);float r=b;float pls=1.+.25*sin(t*40.)*ss(5.4,6.4,t);
  float pt=e*mix(1.,.42,ss(3.9,4.6,t))*pls;col*=mix(1.,.55,ss(3.6,4.3,t));
  col+=pt*vec3(.75,.88,1.25)*(.00035/(r*r+.00006)+.02/(r+.02)*.25);
  float cl=ss(3.7,3.75,t)*exp(-(t-3.75)*2.6);float rr=(t-3.72)*1.5;col+=cl*vec3(.9,1.1,1.6)*exp(-pow((r-rr)/.016,2.))*.45;
 }
 O=vec4(col,1);}
