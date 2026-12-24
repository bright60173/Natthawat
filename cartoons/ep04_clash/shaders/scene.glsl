layout(location=0) out vec4 oC; layout(location=1) out vec4 oG; layout(location=2) out vec4 oF;
uniform vec3 ro,cx,cy,cz; uniform float foc;
uniform vec3 J[52]; uniform mat3 HM[2],BM[2]; uniform vec4 EX[2]; uniform vec4 HT; uniform vec2 ON; uniform vec4 AU; // aura m,e ; eyeglow m,e
uniform vec3 L,LC,SC,RC; uniform float env,gridK,floatK,dmg,lens,wind,crater; uniform vec3 lensC; uniform float ft; // fx time
uniform vec4 GA[20],GB[20]; uniform vec3 GC[20]; uniform int nG;       // glowing segments
uniform vec4 RA[6],RB[6]; uniform vec3 RCo[6]; uniform int nR;          // shock rings
uniform vec4 EA[10]; uniform float EB[10]; uniform int nE;              // toon explosions xyz r, age
uniform vec4 KA[14]; uniform vec3 KB[14]; uniform int nK;               // rockets pos,scale / dir
float rc(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 pa=p-a,ba=b-a;float h=sat(dot(pa,ba)/dot(ba,ba));return length(pa-ba*h)-mix(r1,r2,h);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float M;int WH;
void U(inout float d,float x,float m){if(x<d){d=x;M=m;}}
float head(vec3 p,int k,out float m){vec3 h=p;float a=abs(h.x);vec3 s=vec3(a,h.yz);m=1.;
 float d=ell(h-vec3(0,.035,-.012),vec3(.118,.128,.132));
 float jw=k==0?.094:.086;d=smin(d,ell(h-vec3(0,-.045,.028),vec3(jw,.105,.088)),.05);d=smin(d,length(vec3(max(a-(k==0?.020:.008),0.),h.y+.125,h.z-.062))-.030,.05);
 d=smin(d,rc(h,vec3(0,.010,.112),vec3(0,-.036,k==0?.140:.148),.008,k==0?.0125:.018),.018);
 d=min(d,ell(s-vec3(.119,-.008,-.008),vec3(.016,.034,.024)));
 float g;float sw=wind*(sin(ft*9.)*.012+.012);
 if(k==0){g=ell(h-vec3(0,.060,-.022),vec3(.132,.122,.140));float hl=.100-.55*a*a*4.-.02*sin(h.x*30.);g=max(g,min(h.z-.030-.25*max(.02-h.y,0.),hl-h.y));
  g=max(g,min(-.045-h.y,h.z+.045));
  for(int i=0;i<7;i++){float f=float(i);vec3 b=vec3(-.085+.030*f,.128-.010*abs(f-3.),.070-.006*f);vec3 e=b+vec3(.050+.006*f,.030-.012*mod(f,2.)-.007*f,.030-.012*f)+vec3(0,sw,0);g=smin(g,rc(h,b,e,.030,.003),.018);}
  for(int i=0;i<5;i++){float f=float(i);vec3 b=vec3(-.07+.035*f,.150,-.03);g=smin(g,rc(h,b,b+vec3(.030,.045,-.055-.01*f)+vec3(0,sw,-sw),.034,.003),.02);}
  for(int i=0;i<4;i++){float f=float(i);vec3 b=vec3(-.075+.05*f,.0,-.125);g=smin(g,rc(h,b,b+vec3(.004,-.055,-.030-sw),.034,.003),.02);}
  g=smin(g,rc(s,vec3(.118,.04,.030),vec3(.122,-.020,.036),.014,.004),.01);
 }else{g=ell(h-vec3(0,.066,-.036),vec3(.142,.128,.142));g=max(g,min(h.z-.020,.112-1.6*a*a-h.y));g=max(g,min(-.05-h.y,h.z+.035));
  for(int i=0;i<9;i++){float f=float(i);float an=(f/8.*2.-1.)*1.95;float ln=.085+.045*fract(f*.618+.2);vec3 dr=vec3(sin(an),cos(an)*.95,-.18+.25*sin(f*2.4));vec3 b=vec3(0,.05,-.03)+dr*vec3(.105,.095,.10);g=smin(g,rc(h,b,b+dr*ln+vec3(sw*2.+.030*sin(f*2.7),.012*sin(ft*7.+f)-.022,.02),.066,.008),.034);}
  for(int i=0;i<8;i++){float f=float(i);float an=f/8.*6.283;vec3 dr=normalize(vec3(cos(an)*.9,sin(an)*.75+.25,-.85));vec3 b=vec3(0,.05,-.05)+dr*.10;g=smin(g,rc(h,b,b+dr*(.085+.045*fract(f*.37))+vec3(sw*2.,-.025,0),.068,.008),.034);}
  for(int i=0;i<3;i++){float f=float(i);vec3 b=vec3(-.045+.045*f,.150,.035);g=smin(g,rc(h,b,b+vec3(-.03+.035*f,.055,.050),.036,.005),.024);}
  float mu=min(rc(s,vec3(.006,-.060,.132),vec3(.052,-.074,.108),.0175,.012),rc(s,vec3(.045,-.070,.112),vec3(.072,-.098,.090),.014,.003));mu=smin(mu,rc(s,vec3(.02,-.072,.130),vec3(.030,-.088,.120),.012,.004),.008);if(mu<g){g=mu;}
  float br=rc(s,vec3(.020,.028+EX[1].y*-.012,.118),vec3(.074,.038+EX[1].y*.012,.092),.0105,.006);g=min(g,br);
 }
 g=smin(g,ell(h-vec3(0,-.020,-.062),vec3(k==0?.108:.120,.105,.088)),.02);if(g<d){d=g;m=2.;}return d;}
float hand(vec3 p,vec3 e,vec3 h,vec3 up,float ty){vec3 d=normalize(h-e);vec3 c=h+d*.045;float b=length(p-c);if(b>.30)return b-.17;vec3 s=normalize(cross(d,up)+1e-4),n=cross(s,d);vec3 q=vec3(dot(p-c,s),dot(p-c,d),dot(p-c,n));
 if(ty<.5){float g=bx(q,vec3(.043,.050,.050),.026);for(int i=0;i<4;i++){g=smin(g,length(q-vec3(.0+.0*float(i),.047,-.036+.024*float(i)))-.0165,.006);}return smin(g,rc(q,vec3(.043,-.01,.03),vec3(.042,.034,.0),.017,.013),.008);}
 float g=bx(q,vec3(.017,.044,.042),.015);for(int i=0;i<4;i++){float f=float(i)-1.5;vec3 a=vec3(0,.040,f*.022);float cl=ty>1.5&&i!=0?.9:0.;vec3 m2=a+vec3(-.02*cl,.040*(1.-cl*.6),f*.008);g=min(g,min(rc(q,a,m2,.0125,.0115),rc(q,m2,m2+vec3(-.03*cl,.036*(1.-1.6*cl),f*.006),.0115,.0085)));}
 return smin(g,rc(q,vec3(0,-.012,.036),vec3(-.004,.034,.078),.015,.010),.012);}
float person(vec3 p,int k){int o=k*26;vec3 C=J[o+1];float bd=length(p-(J[o]*.5+C*.5));if(bd>1.55)return bd-1.25;
 float d=1e3;vec3 q=(p-C)*BM[k],qp=(p-J[o])*BM[k];vec3 up=BM[k][1],fw=BM[k][2];
 float ld=length(p-J[o+3]);
 if(ld<.55){float m;float x=head((p-J[o+3])*HM[k]/1.13,k,m)*1.13;U(d,x,m);U(d,rc(p,J[o+2]-up*.02,J[o+3]-HM[k][1]*.07,.052,.048),1.);}else d=ld-.36;
 float td=length(q)-.62;
 if(td<.3){
 float to=ell(q-vec3(0,.02,0),vec3(.180,.185,.118));to=smin(to,rc(q*vec3(1,1,1.18),(J[o]-C)*BM[k]*vec3(1,1,1.18),vec3(0,-.02,0),.128,.128),.07);
 to=smin(to,min(length(p-J[o+4])-.066,length(p-J[o+7])-.066),.075);to=smin(to,ell(qp-vec3(0,-.015,0),vec3(.158,.085,.122)),.05);
 to-=.0035*sin(q.y*60.+q.x*25.)*ss(.02,-.12,q.y);
 vec3 cq=q-vec3(0,.185,-.004);cq.yz*=rot(.35);float col=length(vec2(length(cq.xz*vec2(1.,1.1))-.074,cq.y*.55))-.014;to=min(to,max(col,cq.z-.066));
 U(d,to,3.);
 }else d=min(d,td+.05);
 for(int s=0;s<2;s++){int b=o+4+s*3;float ar=rc(p,J[b],J[b+1],.068,.055);float fo=rc(p,J[b+1],J[b+2]-normalize(J[b+2]-J[b+1])*.012,.056,.050);float fold=.0014*sin(dot(p-J[b+1],normalize(J[b+2]-J[b+1]))*48.+p.y*9.);U(d,smin(ar,fo,.03)+fold,3.);
  U(d,hand(p,J[b+1],J[b+2],up,s==0?(k==0?HT.x:HT.z):(k==0?HT.y:HT.w)),1.);
  int g=o+10+s*4;float lg=smin(rc(p,J[g],J[g+1],.090,.066),rc(p,J[g+1],J[g+2],.067,.056),.03)+.0014*sin(dot(p-J[g+1],up)*38.+p.x*12.);U(d,lg,5.);
  vec3 an=J[g+2],te=J[g+3];float sh=smin(rc(p,an+up*.03,an,.060,.056),rc(p,mix(an,te,-.15),te,.046,.042),.03);U(d,sh,6.);}
 if(k==1){float t2=1e3;for(int i=0;i<3;i++){vec3 a=J[o]+BM[k][0]*(float(i)-1.)*.125-fw*(.055+.03*float(i==1))+up*.03;vec3 m1=J[o+18+i*2],e=J[o+19+i*2];float x=min(rc(p,a,m1,.070,.072),rc(p,m1,e,.072,.050));t2=smin(t2,x,.12);}t2=max(t2,-(t2+.030));U(d,t2,3.);}
 return d*.86;}
float rock1(vec3 p,float r,float s){vec3 a=normalize(vec3(1,.6,.3+s)),b=normalize(vec3(-.5,.9,s-.4)),c=normalize(vec3(.3,-.4+s*.5,1)),e=normalize(vec3(-.9,.1+s*.3,.5)),g=vec3(0,1,0);float d=abs(dot(p,a));d=max(d,abs(dot(p,b))*1.1);d=max(d,abs(dot(p,c))*.92);d=max(d,abs(dot(p,e)));d=max(d,abs(dot(p,g))*1.25);return d-r;}
float rocks(vec3 p){float d=1e3;float top=max(1.7,floatK>0.?floatK*3.+.15:0.);if(p.y>top+.25)return p.y-top;
 vec2 c=floor(p.xz/5.);vec3 r=h33(vec3(c,2.));float R=length(c+.5)*5.;if(r.x>.45&&R>6.5){vec3 q=p-vec3((c.x+.3+.4*r.y)*5.,.1,(c.y+.3+.4*r.z)*5.);d=rock1(q,.35+.8*r.y*r.y*1.3,r.z);}else d=1.2;
 if(floatK>0.){vec2 g=floor(p.xz/.9);vec3 s=h33(vec3(g,8.));float yy=-.3+floatK*(.4+2.6*s.y)+.12*sin(ft*2.+s.z*9.);vec3 q=p-vec3((g.x+.5+.2*(s.x-.5))*.9,yy,(g.y+.5+.2*(s.z-.5))*.9);vec2 gc=(g+.5)*.9;if(s.x>.42&&length(gc-ro.xz)>1.5&&(ON.x<.5||length(gc-J[0].xz)>1.25)&&(ON.y<.5||length(gc-J[26].xz)>1.25)){q.xy*=rot(ft*(s.y-.5)*3.);q.yz*=rot(s.z*6.+ft);d=min(d,rock1(q,.03+.085*s.z*s.z,s.y));}d=min(d,max(.16,-1.));}
 return d*.8;}
float sat3(vec3 p,vec3 c,vec3 d,float s){vec3 q=(p-c)/s;vec3 u=normalize(cross(d,vec3(.1,1.,.05))),v=cross(d,u);q=vec3(dot(q,u),dot(q,v),dot(q,d));float o=bx(q,vec3(.22,.22,.30),.02);M=13.;float a=bx(vec3(abs(q.x)-.86,q.yz),vec3(.55,.24,.012),.005);a=min(a,max(length(q.yz)-.02,abs(q.x)-.5));if(a<o){o=a;M=14.;}float g=max(abs(length(q-vec3(0,0,.62))-.26)-.012,q.z-.50);g=min(g,rc(q,vec3(0,0,.3),vec3(0,0,.55),.02,.012));if(g<o){o=g;M=13.;}return o*s*.9;}
float rocket(vec3 p,vec3 c,vec3 d,float s){if(s<0.)return sat3(p,c,d,-s);vec3 q=(p-c)/s;float y=dot(q,d);if(length(q)>1.5)return (length(q)-1.25)*s;vec3 r=q-d*y;float x=length(r);
 float b=max(x-.17*sqrt(sat((1.02-y)*1.25)),abs(y)-1.02);b=max(b,-y-.80);float nz=max(abs(y+.86)-.09,x-.12-.10*(-.78-y));
 vec3 u=normalize(cross(d,vec3(.13,.99,.05))),v=cross(d,u);float a=atan(dot(r,v),dot(r,u));a=mod(a+PI/4.,PI/2.)-PI/4.;vec2 f=x*vec2(cos(a),sin(a));float fi=max(max(abs(f.y)-.016,f.x-.36-.55*(-.42-y)*.55),max(-y-.92,y+.42-1.2*(.36-f.x)*.4));fi=max(fi,f.x-.38);
 float o=b;M=8.;if(nz<o){o=nz;M=9.;}if(fi<o){o=fi;M=10.;}return o*s*.8;}
float fxr(vec3 p,vec3 c,float r,float age){float b=length(p-c);if(b>r*1.6)return b-r*1.3;vec3 q=(p-c)/r;float n=fbm(q*2.1+vec3(0,-age*1.3,0)+c,4);float bl=0.;return (b-r*(.72+.62*(n-.2)))*.55;}
float md[2];int eI;
float map(vec3 p){float d=1e3;float m=0.;WH=-1;
 for(int k=0;k<2;k++)if(ON[k]>.5){float x=person(p,k);md[k]=min(md[k],x);if(x<d){d=x;m=M;WH=k;}}
 float r=rocks(p);if(r<d){d=r;m=11.;WH=-1;}
 for(int i=0;i<nK;i++){float x=rocket(p,KA[i].xyz,KB[i],KA[i].w);if(x<d){d=x;m=M;WH=2;}}
 for(int i=0;i<nE;i++){float x=fxr(p,EA[i].xyz,EA[i].w,EB[i]);if(x<d){d=x;m=12.;WH=3;eI=i;}}
 M=m;return d;}
vec3 nrm(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));}
float shad(vec3 p,vec3 l){float s=.02;for(int i=0;i<26;i++){float d=map(p+l*s);if(d<.004)return 0.;s+=max(d,.012);if(s>3.5)break;}return 1.;}
// ---------- painted sky
vec3 haze(){return env<1.?mix(vec3(.93,.47,.27),vec3(.17,.12,.27),env):mix(vec3(.17,.12,.27),vec3(.055,.075,.17),env-1.);}
vec3 sky(vec3 d){float y=d.y;vec2 cf=normalize(-cz.xz+1e-5);float az=atan(cf.x,cf.y)+atan(-(d.x*cf.y-d.z*cf.x),-(d.x*cf.x+d.z*cf.y));vec3 sd=L;float su=dot(d,normalize(vec3(sd.x,.10,sd.z)));
 vec3 a=mix(vec3(1.0,.52,.20),vec3(.86,.22,.20),ss(0.,.22,y));a=mix(a,vec3(.26,.10,.30),ss(.15,.55,y));a=mix(a,vec3(.07,.05,.18),ss(.5,1.,y));
 vec3 b=mix(vec3(.20,.13,.30),vec3(.035,.03,.09),ss(0.,.6,y));vec3 c=mix(vec3(.10,.17,.34),vec3(.012,.022,.075),ss(-.02,.6,y));
 vec3 o=env<1.?mix(a,b,env):mix(b,c,env-1.);
 float nt=ss(1.3,2.,env);if(nt>0.){o+=nt*stars(d,1.15/res.x)*1.5*ss(.30,.62,fbm(d*7.+3.,3));float bnd=exp(-pow((d.x*.8+d.y*.45-.25)/.22,2.));float f=fbm(d*4.,5);o+=nt*bnd*vec3(.16,.17,.34)*ss(.32,.7,f)*1.2;}
 if(env<1.)o+=(1.-env)*(vec3(1.6,.85,.35)*ss(.9905,.9915,su)+vec3(.9,.35,.10)*pow(sat(su),12.)*.6);
 // cumulus, flat tones with a lit edge
 vec2 q=vec2(az*1.9,y*4.4);q.x+=ft*.02;float dn=1.-.85*nt;
 for(int i=0;i<3;i++){float fi=float(i);vec3 r=vec3(q*(1.6-.32*fi)+vec2(fi*5.+ft*.02*(1.+fi),-fi*.35),fi*3.+env*.0);float bs=ss(.95-.25*fi,.05,abs(y-.30+.10*fi)*2.6);
  float n=fbm(r,6)*.75+bs*.27;float n2=fbm(r+vec3(sd.x*.10,.13,0),6)*.75+bs*.27;float cv=ss(.555,.572,n)*dn;float lt=ss(.0,.012,n-n2+.004);
  vec3 cs=env<1.?mix(vec3(.50,.17,.28),vec3(.14,.10,.22),env):vec3(.10,.09,.20);vec3 cl=env<1.?mix(vec3(1.25,.62,.36),vec3(.34,.26,.48),env):vec3(.22,.24,.42);
  o=mix(o,mix(cs*(1.+.15*fi),cl,lt),cv*(.72+.1*fi));}
 // mesas
 for(int i=0;i<3;i++){float fi=float(i);float x=az*(3.4+fi*1.3)+fi*7.;float n=n3(vec3(x,fi,1.));float h=.015+.03*fi*0.+(.135-.035*fi)*ss(.48,.60,n)+.030*ss(.62,.70,n)+.006*n3(vec3(x*14.,2.,fi));if(y<h){vec3 f=mix(env<1.?mix(vec3(.62,.24,.26),vec3(.13,.09,.19),env):vec3(.055,.065,.15),env<1.?mix(vec3(.30,.10,.17),vec3(.06,.045,.10),env):vec3(.02,.028,.07),fi*.5);f*=.88+.24*ss(.45,.55,n3(vec3(x*9.,y*22.,fi)));o=f;}}
 return o;}
// ---------- face ink, in head-local metres
vec3 face(vec3 h,int k,vec3 c,vec3 sk,out float em){em=0.;if(h.z<.02)return c;float x=h.x,a=abs(x),y=h.y;vec4 e=EX[k];float sg=x>0.?1.:-1.;vec3 ink=vec3(.055,.025,.035);
 float op=e.x,an=e.y;vec2 q=vec2(a-.050,y+.001);q.y-=an*(q.x)*.32;                                  // eye local, slanted
 float w=.031;float nx=q.x/w;float up=.0165*op*(1.-nx*nx*.75)+.001;float dn=-.0105*op*(1.-pow(abs(nx),3.));
 if(abs(nx)<1.12){float ins=step(abs(nx),1.)*step(q.y,up)*step(dn,q.y);
  if(ins>.5){c=vec3(.97,.96,.95);vec2 i=q-vec2(-.003,.0015);float r=length(i*vec2(1.12,.88));vec3 ic=k==0?vec3(.20,.42,.46):vec3(.36,.19,.08);float gl=k==0?AU.z:AU.w;vec3 gc=k==0?vec3(3.2,1.1,.2):vec3(.5,1.5,3.6);
   if(r<.0125){c=mix(ic*1.35,ic*.45,ss(-.006,.007,i.y));if(r<.0052)c=ink*.5;if(r>.0108)c=ink;if(length(i-vec2(sg*-.004,.0045))<.0032)c=vec3(1.3);c=mix(c,gc*(1.3-r*50.),gl);em=max(em,gl);}
   if(q.y>up-.0045*op)c*=.62;}
  float lt=.0032+.0022*ss(-.4,1.,nx);if(abs(q.y-up)<lt&&abs(nx)<1.1)c=ink;if(abs(q.y-dn)<.0011&&abs(nx)<.75)c=mix(sk,ink,.65);if(op<.25&&abs(q.y)<.0026&&abs(nx)<1.)c=ink;
  if(abs(q.y-up-.0085)<.0011&&abs(nx+.1)<.75)c=mix(sk,ink,.55);}
 if(k==0){vec2 b=vec2(a-.052,y-.033+an*.006);b.y-=an*b.x*.36;b.y+=b.x*b.x*4.;float th=.0058*ss(.040,.010,b.x)*ss(-.040,-.030,b.x);if(abs(b.y)<th)c=vec3(.13,.07,.05);}
 if(an>.6){vec2 b=vec2(a-.010,y-.020);if(abs(b.x-b.y*-.10)<.0011&&abs(b.y)<.009)c=mix(sk,ink,.6);}
 if(k==1){if(y>.052&&y<.10&&a<.065){float l=abs(fract((y-.052-2.*x*x)/.0165)-.5);if(l<.045)c=mix(sk,ink,.38);}vec2 b=vec2(a-.052,y+.024);if(abs(b.y+b.x*b.x*9.-.002)<.0012&&abs(b.x)<.022)c=mix(sk,ink,.42);b=vec2(a-.056,y+.066);if(abs(b.x-(-.02-b.y)*.35)<.0013&&abs(b.y)<.028)c=mix(sk,ink,.38);}
 // mouth: 0 line, 1 grit, 2 shout, 3 smile
 float m=e.z;float my=k==0?-.082:-.094;vec2 o=vec2(x,y-my);
 if(m<.5){if(abs(o.y+.004*cos(x*60.))<.0018&&a<.026)c=ink;}
 else if(m<1.5){float hh=.0125*(1.-pow(a/.040,4.));if(a<.040&&abs(o.y)<hh){c=vec3(.97);if(abs(o.y)<.0010||abs(fract(x/.0125)-.5)<.05)c=mix(c,ink,.75);}if(a<.043&&abs(abs(o.y)-max(hh,0.))<.0022)c=ink;}
 else if(m<2.5){vec2 z=o/vec2(.034,.030);z.y+=.1;float r=length(z*vec2(1.,z.y>0.?1.25:.9));if(r<1.){c=vec3(.36,.05,.06);if(z.y<-.45)c=vec3(.80,.28,.28);if(z.y>.42)c=vec3(.98);}if(abs(r-1.)<.075)c=ink;}
 else{float cy=o.y-5.5*x*x+.004;if(a<.038&&abs(cy)<.0020)c=ink;if(a<.030&&cy<0.&&cy>-.010*(1.-pow(a/.030,2.))){c=vec3(.98);}if(a<.030&&abs(cy+.010*(1.-pow(a/.030,2.)))<.0016)c=ink;if(abs(a-.041)<.0016&&abs(o.y-.004)<.005)c=mix(sk,ink,.6);}
 if(dmg>.01){float s=dmg;vec2 b=vec2(x+.062,y+.040);if(abs(b.x+b.y)<.0016&&abs(b.x)<.014)c=mix(c,vec3(.55,.08,.06),s);b=vec2(x-.066,y+.050);if(abs(b.x-b.y*1.4)<.0016&&abs(b.x)<.012)c=mix(c,vec3(.55,.08,.06),s);float du=n3(h*34.);if(du>.76)c=mix(c,c*vec3(.72,.62,.58),s*.8);}
 return c;}
vec3 cel(vec3 al,vec3 n,vec3 v,float sh,float thr){float l=ss(thr-.012,thr+.012,dot(n,L))*sh;return al*mix(SC,LC,l);}
float segd(vec3 r0,vec3 rd,vec3 a,vec3 b,out float s,out float h){vec3 u=b-a,w=r0-a;float A=dot(u,u),B=dot(u,rd),D=dot(u,w),E=dot(rd,w);float den=max(A-B*B,1e-5);h=sat((D-B*E)/den);s=max(dot(a+u*h-r0,rd),0.);return length(r0+rd*s-a-u*h);}
void main(){vec2 uv=UV();vec3 rd=normalize(uv.x*cx+uv.y*cy+foc*cz);vec3 r0=ro;
 if(lens>0.){vec3 c=lensC-ro;float s=dot(c,rd);if(s>0.){vec3 pc=ro+rd*s-lensC;float b=length(pc);float k=lens*.085*ss(2.4,.55,b)*ss(.35,.8,b)/(b*b+.12);rd=normalize(rd-normalize(pc)*k);}}
 md[0]=md[1]=9.;float t0=0.;float tt=.02,d=0.;bool hit=false;float TM=42.;
 float tg=rd.y<-1e-4?-r0.y/rd.y:1e9;
 for(int i=0;i<150;i++){d=map(r0+rd*tt);if(d<.0006*tt+.0002){hit=true;break;}tt+=d;if(tt>min(TM,tg))break;}
 float am0=md[0],am1=md[1];
 vec3 col;vec3 n=vec3(0,1,0);float id=0.;float dep=60.;vec3 F=vec3(0);float FA=0.;float line=1.;
 if(hit&&tt<tg){vec3 p=r0+rd*tt;float m=M;int w=WH;int ei=eI;n=nrm(p,.0012+.0004*tt);dep=tt;id=m+20.*float(w+1);vec3 al=vec3(.5);float thr=.12;float sh=1.;float em=0.;
  if(w==0||w==1){sh=shad(p+n*.012,L);int o=w*26;vec3 h=(p-J[o+3])*HM[w]/1.13;vec3 q=(p-J[o+1])*BM[w];vec3 sk=w==0?vec3(.96,.70,.56):vec3(.93,.70,.57);
   if(m<1.5){al=sk;if(length(p-J[o+3])<.24&&h.y>-.17){n=normalize(mix(n,HM[w]*normalize(h-vec3(0,-.02,-.07)),.62));al=face(h,w,al,sk,em);}}
   else if(m<2.5){bool mu=w==1;al=w==0?vec3(.175,.095,.060):vec3(.90,.90,.95);float st=n3(vec3(h.x*70.,h.y*14.,h.z*70.));al*=.93+.14*ss(.45,.55,st);thr=.22;
     float sp=ss(.30,.34,sin(h.y*26.-1.6+.6*n3(h*60.)))*ss(.35,.6,dot(n,normalize(L-rd)));al+=sp*(w==0?vec3(.42,.24,.13):vec3(.2))*.7;if(w==1)sh=mix(1.,sh,.6);}
   else if(m<3.5){bool tor=length(q*vec3(1,.8,1))<.30&&q.z>.0;for(int z=0;z<2;z++){int b=o+4+z*3;if(rc(p,J[b],J[b+1],.074,.062)<.004||rc(p,J[b+1],J[b+2],.062,.058)<.006)tor=false;}float fx=abs(q.x);
     if(w==0){al=vec3(.115,.115,.150);if(q.y>.150)al=vec3(.15,.15,.19);else if(tor){float op=.030+.24*max(q.y+.10,0.);if(fx<op){al=vec3(.80,.80,.84);vec2 z=vec2(q.x,q.y-.0);float R=length(z*vec2(1.,.55));if(z.y<.045&&z.y>-.045&&fx<.016*ss(.05,.0,z.y+.0)+.004)al=vec3(.85,.22,.10);if(abs(fx-.016)<.006&&z.y<-.018&&z.y>-.045)al=vec3(.85,.22,.10);}else if(fx<op+.010)al=vec3(.55,.56,.62);else if(fx<op+.05&&q.y>.0)al=vec3(.18,.18,.23);}
       for(int s=0;s<2;s++){vec3 a=J[o+4+s*3],b=J[o+5+s*3];float v=dot(p-a,normalize(b-a))/length(b-a);if(length(p-a-(b-a)*sat(v))<.10&&abs(v-.55)<.06&&fx>.14)al=vec3(.88,.24,.10);}}
     else{al=vec3(.56,.43,.30);if(tor){float op=.020+.30*max(q.y+.12,0.);if(fx<op){al=vec3(.93,.92,.88);if(fx<.016+.012*ss(.1,-.15,q.y)&&q.y<.135)al=vec3(.50,.10,.12);}else if(fx<op+.008)al=vec3(.25,.17,.11);else if(fx<op+.052&&q.y>-.02)al=vec3(.64,.51,.37);}
       if(fx<.012&&q.z>.05&&q.y<-.12&&mod(q.y,.07)<.018)al=vec3(.2,.13,.09);}
     if(dmg>.01&&n3(p*24.)>.80)al*=1.-.45*dmg;}
   else if(m<5.5)al=w==0?vec3(.20,.24,.36):vec3(.30,.27,.27);
   else al=w==0?vec3(.86,.86,.88):vec3(.23,.12,.07);
   if(m>5.5&&m<6.5&&w==0){int g=dot(p-J[o+12],p-J[o+12])<dot(p-J[o+16],p-J[o+16])?o+12:o+16;if(dot(p-J[g],BM[w][1])<-.035)al=vec3(.88,.24,.10);}
   col=cel(al,n,rd,sh,thr);col=mix(col,al*1.25,em);
   float fr=1.-sat(dot(n,-rd));float rl=ss(.60,.66,fr)*ss(-.15,.25,dot(n,normalize(-L+vec3(0,.5,0)))+.25);vec3 ac=w==0?vec3(1.9,.62,.14):vec3(.35,.95,2.1);float A=w==0?AU.x:AU.y;col+=rl*mix(RC*(.25+.75*al),ac*.85,sat(A));
  }else if(w==2){sh=1.;if(m>12.5){al=m<13.5?vec3(.86,.80,.62):vec3(.13,.22,.50);if(m>13.5){vec3 q=(p-KA[0].xyz)/-KA[0].w;vec3 u=normalize(cross(KB[0],vec3(.1,1.,.05))),v=cross(KB[0],u);vec2 z=vec2(dot(q,u),dot(q,v));if(min(abs(fract(z.x*7.)-.5),abs(fract(z.y*6.)-.5))<.06)al=vec3(.55,.66,.92);}}else al=m<8.5?vec3(.90,.91,.94):m<9.5?vec3(.16,.16,.19):vec3(.85,.20,.10);if(m<8.5){for(int i=0;i<nK;i++){vec3 q=(p-KA[i].xyz)/KA[i].w;float y=dot(q,KB[i]);if(length(q)<1.3){if(y>.60)al=vec3(.85,.20,.10);if(abs(y-.12)<.035||abs(y+.55)<.03)al=vec3(.14,.14,.18);}}}col=cel(al,n,rd,1.,.15);col+=ss(.62,.68,1.-sat(dot(n,-rd)))*RC*.5;}
  else if(w==3){float a=EB[ei];vec3 q=(p-EA[ei].xyz)/EA[ei].w;float hn=fbm(q*3.+EA[ei].xyz-a,4)+.25*dot(n,vec3(0,-1,0));float heat=sat(1.04-a*1.0);float v=heat+hn-.55;
    col=v>.62?vec3(1.45,1.25,.80):v>.42?vec3(1.40,.74,.16):v>.24?vec3(1.05,.30,.07):v>.10?vec3(.55,.13,.07):cel(vec3(.36,.29,.31),n,rd,1.,.05);line=v>.42?0.:.7;}
  else{vec3 g=vec3(.62,.36,.26);sh=shad(p+n*.02,L);col=cel(g*(.9+.2*step(.5,n3(p*9.))),n,rd,sh,.18)*(1.);if(env>1.)col*=.8;}
  if(w!=3)col=mix(col,haze(),ss(9.,60.,tt)*.8);
 }else if(tg<1e8){vec3 p=r0+rd*tg;dep=tg;id=200.;vec2 q=p.xz;float c1=9.,c2=9.;{vec2 g=q*.85+.25*vec2(n3(vec3(q*3.,1.)),n3(vec3(q*3.,5.)));vec2 ip=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 cc=ip+vec2(x,y);vec2 r=h33(vec3(cc,4.)).xy;float dd=length(cc+.15+.7*r-g);if(dd<c1){c2=c1;c1=dd;}else c2=min(c2,dd);}}
  float e=c2-c1;vec3 g=vec3(.80,.47,.31);float tn=fbm(vec3(q*.7,3.),4);g*=.86+.16*ss(.47,.49,tn)+.10*ss(.58,.60,tn);float fw=.0016*tg/max(-rd.y,.06);float ck=ss(.030+fw,.012,e)*ss(16.,5.,tg);
  float sh=tg<14.?shad(p+vec3(0,.01,0),L):1.;col=g*mix(SC,LC,sh);col=mix(col,col*.38,ck);col=mix(col,col*1.22,ss(.055+fw,.040,e)*(1.-ck)*ss(9.,3.,tg)*sh*.6);
  if(crater>0.){float r=length(q);float an=atan(q.y,q.x);float cr=ss(3.2,.6,r)*crater;col*=1.-.45*cr*ss(.4,.6,fbm(vec3(q*1.5,1.),4)+.15);float ry=ss(.03,.01,abs(fract(an*2.2+.25*n3(vec3(q*2.,3.)))-.5)*r*.6)*ss(4.6,1.,r)*crater;col*=1.-.6*ry;}
  if(gridK>0.){vec2 z=q-lensC.xz;float r=length(z);vec2 gq=z*(1.+1.3*lens/(r*r*.8+.35));vec2 f=abs(fract(gq*1.6)-.5);float wd=.018+.004*tg;float l=ss(wd*2.2,wd,min(f.x,f.y));F+=gridK*vec3(.25,.85,2.0)*l*exp(-tg*.12)*(.7+1.8*ss(.12,.0,abs(fract(r*.35-ft*.9)-.5)));}
  col=mix(col,haze(),ss(5.,45.,tg)*.9);line=ss(18.,6.,tg)*.0;
 }else{col=sky(rd);id=0.;line=0.;}
 // ---------- effects (kept apart so the ink never outlines light)
 for(int k=0;k<2;k++){float A=AU[k];if(A>0.&&ON[k]>.5){float m=k==0?am0:am1;vec3 cc=J[k*26+1];float s=dot(cc-ro,rd);vec3 p=ro+rd*max(s,0.);vec3 q=p-cc;float n1=fbm(vec3(q.x*3.4,q.y*2.1-ft*5.5,q.z*3.4+ft*.8+float(k)*9.),4);float n2=ridge(vec3(q.x*5.,q.y*3.-ft*7.,q.z*5.),3);
   float w=(.05+.30*n1+.16*n2)*(.55+.45*ss(-.9,.9,q.y))*ss(1.75,1.05,q.y)*A;float v=1.-m/max(w,1e-3);bool on=hit&&tt<min(tg,1e8)&&(WH==k);
   if((!hit||tt>s-.25)&&m>.004){vec3 c1=k==0?vec3(2.4,.55,.08):vec3(.10,.55,2.3),c2=k==0?vec3(3.0,1.7,.45):vec3(.65,1.7,3.0);float b1=ss(.0,.05,v),b2=ss(.38,.43,v);F+=(c1*b1*.42+c2*b2*.34)*sat(A);FA=max(FA,b1*.45);F+=c1*.10*exp(-m*4.5)*A;
    if(k==1){float z=ridge(vec3(q.xy*2.6,floor(ft*12.)*3.7),4);F+=vec3(.8,1.6,3.)*ss(.80,.86,z)*exp(-m*3.)*2.*sat(A);}}}}
 for(int i=0;i<nG;i++){float s,h;float x=segd(ro,rd,GA[i].xyz,GB[i].xyz,s,h);if(s>min(dep,1e8)+.08)continue;float r=mix(GA[i].w,GB[i].w,h);if(r<=0.)continue;vec3 u=GB[i].xyz-GA[i].xyz;float al=h*length(u);float n=fbm(vec3(al*2.2-ft*13.,x*5./(r+.1),float(i)*3.+ft*2.),3);float e=x/(r*(.70+.75*n)+1e-4);
  F+=GC[i]*(ss(1.05,.95,e)*.55+ss(.62,.52,e)*.9)+vec3(2.6)*ss(.36,.27,e)*sat(r*30.)+GC[i]*.22*exp(-max(e-1.,0.)*1.1);FA=max(FA,ss(1.05,.95,e)*.8);}
 for(int i=0;i<nR;i++){vec3 c=RA[i].xyz,nn=RB[i].xyz;float R=RA[i].w,w=RB[i].w;float s=dot(c-ro,nn)/dot(rd,nn);if(s>0.&&s<dep+.05){vec3 q=ro+rd*s-c;float r=length(q);float an=n3(normalize(q)*6.+float(i)*7.);float x=(R*(1.+.05*an)-r)/w;float k=x>0.?exp(-x*1.4):ss(-.22,0.,x);F+=RCo[i]*k*(ss(.0,.06,x)*.7+.4);}}
 oC=vec4(col,line);oG=vec4(n*.5+.5,dep);oF=vec4(F,FA);oG.xyz=n;oC.a=id+min(line,.99)*.5;
}
