// a child on a rock, a still sea and the Milky Way; the iron in the heart glows
vec3 SKY_AX(){return normalize(vec3(.95,.13,.10));}
vec3 sky(vec3 d,float hq){
 float x=dot(d,SKY_AX());float yy=d.y;                       // band rises vertically
 float w=fbm(d*2.4+3.,4)-.47;float b=exp(-pow((x-.10+w*.25)/.21,2.));float bw=exp(-pow((x-.10+w*.2)/.46,2.));
 float f=fbm(d*5.5+w*2.,hq>.5?7:4);float dk=ridge(d*vec3(5.,3.2,5.)+w*2.5+7.,hq>.5?6:3);float lane=ss(.42,.80,dk)*exp(-pow((x-.10+w*.42)/.105,2.));
 float bulge=exp(-dot(d-normalize(vec3(-.02,.62,1.)),d-normalize(vec3(-.02,.62,1.)))*7.);
 vec3 c=mix(vec3(.010,.018,.042),vec3(.022,.028,.060),ss(.7,.0,yy));
 c+=bw*vec3(.035,.040,.085)*(.4+f);c+=b*mix(vec3(.16,.17,.30),vec3(.58,.36,.24),sat(bulge*1.2+f*.3))*pow(f*1.75,2.2)*(1.+1.5*bulge);
 c*=1.-.86*lane;
 float hII=ss(.50,.80,fbm(d*8.+21.+w*2.,6))*b*f*1.5;c+=vec3(.55,.09,.16)*hII*.45;
 c+=stars(d,1./res.x*(hq>.5?1.05:2.2))*(.75+1.9*b)*(1.-.6*lane)*(hq>.5?1.:.5);
 c+=vec3(.42,.15,.055)*exp(-max(yy,0.)*13.)*.62+vec3(.05,.10,.10)*exp(-max(yy,0.)*4.)*.45;   // horizon afterglow
 return c;}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 pa=p-a,ba=b-a;float h=sat(dot(pa,ba)/dot(ba,ba));return length(pa-ba*h)-mix(r1,r2,h);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float gm;
float kid(vec3 p){ // seen from behind, looking up. feet at y=0, ~1.1 tall
 float bd=length(p-vec3(0,.6,0))-1.0;if(bd>.4)return bd;
 float br=.008*sin(gt*1.7);float d;
 float lg=min(cap(p,vec3(-.085,.05,0),vec3(-.075,.36,0),.052,.070),cap(p,vec3(.085,.05,0),vec3(.075,.36,0),.052,.070));
 float sh=min(ell(p-vec3(-.088,.035,.03),vec3(.062,.045,.10)),ell(p-vec3(.088,.035,.03),vec3(.062,.045,.10)));
 vec3 q=p;float co=cap(q,vec3(0,.36,0),vec3(0,.66+br,0),.172,.115);co=smin(co,ell(q-vec3(0,.33,0),vec3(.19,.07,.16)),.05);   // coat
 float ar=min(cap(p,vec3(-.13,.64+br,0),vec3(-.215,.40,.03),.052,.047),cap(p,vec3(.13,.64+br,0),vec3(.215,.40,.03),.052,.047));
 float hn=min(length(p-vec3(-.222,.355,.035))-.042,length(p-vec3(.222,.355,.035))-.042);
 vec3 hd=p-vec3(0,.91+br,-.02);hd.yz*=rot(-.38);float he=ell(hd,vec3(.195,.190,.190));
 float ha=ell(hd-vec3(0,.030,-.028),vec3(.215,.205,.205));ha+=.010*sin(hd.x*38.+3.*sin(hd.y*9.))*ss(.1,-.15,hd.z);
 ha=max(ha,hd.z-.075-.25*max(hd.y,0.));float tuft=cap(hd,vec3(.01,.21,-.02),vec3(.055+.012*sin(gt*2.3),.275,-.045),.030,.006);ha=smin(ha,tuft,.045);
 float ea=min(ell(hd-vec3(-.200,-.02,.02),vec3(.030,.045,.035)),ell(hd-vec3(.200,-.02,.02),vec3(.030,.045,.035)));
 vec3 sp=p-vec3(0,.735+br,-.005);float sc=length(vec2(length(sp.xz)-.108,sp.y*.85))-.050;
 float fl=1e3;vec3 a=vec3(.06,.72,-.10);for(int i=0;i<6;i++){float fi=float(i);vec3 b=a+vec3(.082,.012*sin(gt*3.2-fi*.9)+.004*fi-.010,-.006+.035*sin(gt*2.6-fi*.8));float s=cap(p*vec3(1,1,1),a,b,.034-.002*fi,.032-.002*fi);fl=min(fl,s);a=b;}
 sc=smin(sc,fl,.03);
 d=lg;gm=1.;if(sh<d){d=sh;gm=2.;}if(co<d){d=co;gm=3.;}if(ar<d){d=ar;gm=3.;}if(hn<d){d=hn;gm=4.;}if(he<d){d=he;gm=4.;}if(ea<d){d=ea;gm=4.;}if(ha<d){d=ha;gm=5.;}if(sc<d){d=sc;gm=6.;}
 return d*.9;}
const vec3 KP=vec3(0.,.42,0.);
float rock(vec3 p){vec3 q=p-vec3(.0,-.28,.05);float d=ell(q,vec3(1.05,.68,.85));d=smin(d,ell(p-vec3(1.0,-.28,.35),vec3(.55,.42,.5)),.25);if(d<.35)d-=.20*(fbm(p*2.1+5.,5)-.5)*ss(.0,.25,length((p-KP).xz))+.045*(ridge(p*5.,3)-.4)*ss(.1,.4,length((p-KP).xz));return d*.7;}
float water(vec2 p,float z){float e=0.;float a=.012;vec2 q=p;for(int i=0;i<5;i++){e+=a*(n3(vec3(q*1.1,gt*.45+float(i)*3.))*2.-1.);q=q*rot(.9)*1.95+gt*.10;a*=.52;}return e/(1.+z*.05);}
vec3 HEART;
void main(){vec2 uv=UV();float T1=ss(0.,2.6,t);float k=t/T;
 float dist=mix(2.7,5.0,ss(.3,1.,k)*.9+.1*k);vec3 ro=vec3(mix(.0,.05,k),mix(.95,1.02,k),-dist);
 float pitch=mix(.92,.225,ss(0.,1.,sat(t/2.9)));
 vec3 rd;{vec3 w=vec3(0,sin(pitch),cos(pitch)),v=vec3(0,cos(pitch),-sin(pitch));rd=normalize(uv.x*vec3(1,0,0)+uv.y*v+w*.88);}
 HEART=KP+vec3(-.025,.60,-.02);
 float tt=.0;bool hit=false;int m=0;float d;
 for(int i=0;i<120;i++){vec3 p=ro+rd*tt;float a=kid(p-KP),b=rock(p);d=min(a,b);if(d<.0008*tt+.0004){hit=true;m=a<b?int(gm+.5):0;break;}tt+=d;if(tt>14.||p.y>4.)break;}
 float tw=rd.y<-.0005?-ro.y/rd.y:1e9;
 vec3 col;float beat=pow(.5+.5*sin(gt*5.4),6.)*.6+pow(.5+.5*sin(gt*5.4-.9),6.)*.35;float hg=ss(2.3,3.6,t)*(1.+.5*beat);
 if(hit&&tt<tw){vec3 p=ro+rd*tt;vec2 e=vec2(.0015,0);vec3 n;
  if(m==0){e.x=.004;n=normalize(vec3(rock(p+e.xyy),rock(p+e.yxy),rock(p+e.yyx))-rock(p));}
  else{vec3 q=p-KP;float g0=kid(q);int mm=int(gm+.5);n=normalize(vec3(kid(q+e.xyy),kid(q+e.yxy),kid(q+e.yyx))-g0);m=mm;}
  vec3 al=m==0?vec3(.055,.058,.075)*(.5+fbm(p*9.,4)):m==1?vec3(.05,.06,.12):m==2?vec3(.16,.07,.04):m==3?vec3(.78,.40,.07):m==4?vec3(.72,.42,.30):m==5?vec3(.030,.018,.016):vec3(.62,.055,.045);
  if(m==3){al*=.88+.24*n3(p*90.);float seam=ss(.004,.0015,abs(p.x-KP.x));al*=1.-.35*seam;}
  if(m==6)al*=.75+.5*ss(.3,.7,.5+.5*sin(p.x*95.+p.y*70.));
  float ao=sat(.3+.7*min(kid(p+n*.09-KP),rock(p+n*.09))/.08);
  vec3 up=sky(vec3(0,.94,.34),0.)*1.;float hem=.5+.5*n.y;
  vec3 L=normalize(vec3(.1,.55,.85));float rim=pow(1.-sat(dot(n,-rd)),2.4);
  col=al*(vec3(.20,.24,.42)*hem*1.15+vec3(.85,.72,.70)*sat(dot(n,L)+.25)*.85+vec3(.30,.34,.55)*sat(dot(n,normalize(vec3(-.7,.5,-.6))))*.75)*ao;
  col+=rim*(vec3(.52,.60,.95)*(.3+.7*sat(n.y+.4))+vec3(.75,.30,.13)*sat(.5-n.y)*.5)*(m==0?.10:.62)*ao;
  if(m==0){float wet=ss(.30,.02,p.y);col*=1.-.5*wet;col+=wet*rim*vec3(.25,.22,.25);}
  vec3 hv=HEART-p;float hr=length(hv);col+=al*vec3(3.,.62,.16)*hg*.055/(hr*hr+.035)*(m==0?.35:1.)*sat(dot(n,hv/hr)*.5+.55);
  if(m==3)col+=vec3(3.8,.70,.16)*hg*exp(-pow(length((p-HEART).xy)/.062,2.))*1.25;
 }else if(tw<1e8){vec3 p=ro+rd*tw;float e=.012+tw*.0025;float w0=water(p.xz,tw);vec3 n=normalize(vec3(w0-water(p.xz+vec2(e,0),tw),e,w0-water(p.xz+vec2(0,e),tw)));n=normalize(mix(vec3(0,1,0),n,1./(1.+tw*.035)));
  vec3 r=reflect(rd,n);r.y=abs(r.y);float fr=.03+.97*pow(1.-sat(dot(n,-rd)),5.);
  vec3 rc=sky(r,0.);float s=.02;bool hr=false;for(int i=0;i<34;i++){vec3 q=p+r*s;float dd=min(kid(q-KP),rock(q));if(dd<.006){hr=true;break;}s+=dd;if(s>6.)break;}if(hr)rc=vec3(.012,.013,.020);
  col=mix(vec3(.004,.012,.022),rc,.25+.75*fr);
  vec3 hq=HEART*vec3(1,-1,1);vec3 to=normalize(hq-ro);float g=exp(-pow(length((rd-to)*vec2(1.,.28).xyx)*9.,2.));col+=vec3(1.6,.38,.10)*hg*.10*g*(.4+n3(vec3(p.xz*9.,gt)));
  float ro2=rock(p);col+=vec3(.20,.24,.34)*ss(.05,.0,ro2)*ss(.45,.65,n3(vec3(p.xz*14.,gt*.7)))*.35;
  col=mix(col,sky(normalize(vec3(rd.x,.002,rd.z)),0.)*.8,ss(12.,90.,tw));
 }else{col=sky(rd,1.);
  // meteor
  for(int j=0;j<2;j++){float s0=j==0?.75:5.55;float s=(t-s0)/.75;if(s>0.&&s<1.6){vec2 q=vec2(rd.x/rd.z,rd.y/rd.z);vec2 a=j==0?vec2(.55,2.1):vec2(.42,.98),dr=normalize(vec2(-1.,-.55));vec2 hd=a+dr*s*(j==0?1.2:.62);vec2 v=q-hd;float al=-dot(v,dr);float ac=length(v+dr*al);if(al>0.)col+=vec3(1.2,1.35,1.6)*exp(-pow(ac/.0028,2.))*exp(-al*6.)*2.6*ss(1.6,.8,s)*ss(0.,.15,s);col+=vec3(1.6)*exp(-dot(v,v)*60000.)*ss(1.2,.9,s);}}
 }
 // stardust rising from the heart to the galaxy
 float up=ss(3.0,5.2,t);if(up>0.){for(int j=0;j<46;j++){float fj=float(j);float r1=h11(fj*3.1),r2=h11(fj*7.7+50.),r3=h11(fj*5.3+99.);float life=fract(r1+t*(.13+.10*r2));float y=life*life*3.6+life*.5;if(t-2.9<life/(.13+.10*r2)*.55)continue;
   vec3 p=HEART+vec3(sin(y*2.1+r2*6.28+gt*.4)*(.04+.17*y)*(.4+r3),y,.25*y*(r3-.3)-.12);vec3 v=p-ro;float dz=dot(v,rd);if(dz>0.){float a=length(v-rd*dz)/(dz*.0021*(.7+r3));
    col+=up*mix(vec3(3.2,.95,.28),vec3(1.3,1.5,2.4),ss(.4,2.8,y))*(exp(-a*a)+.05/(1.+a*a*.25))*ss(0.,.08,life)*ss(1.,.7,life)*(.6+.4*sin(gt*6.+fj))*.95;}}}
 O=vec4(col,1);}
