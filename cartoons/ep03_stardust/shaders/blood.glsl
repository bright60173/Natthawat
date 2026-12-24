// red blood cells streaming through a vessel, ending in a dive onto one cell
float gId;
float camZ(float s){return s*2.6+ss(2.6,4.05,s)*1.0;}
vec2 bend(float z){return vec2(sin(z*.16)*.9,cos(z*.13)*.7);}
float rbc(vec3 p){float r=length(p.xz);
 vec2 q=vec2(r-.64,p.y);float to=length(q)-.285;
 float di=max(abs(p.y)-.10-.12*r*r,r-.66);return smin(to,di,.22)*.93;}
vec3 heroP(){float k=ss(2.2,4.05,t);float z=camZ(t)+mix(7.5,.75,k*k);return vec3(bend(z)*mix(1.,1.,k)+vec2(.15,.25)*(1.-k),z);}
vec3 heroR(vec3 p){float k=ss(1.6,3.7,t);p.yz*=rot(mix(.45,PI*.5,k));p.xy*=rot((1.-k)*.6);return p;}
float cells(vec3 p){float d=1e3;float S=1.75;float iz=floor(p.z/S);
 for(int k=-1;k<=1;k++){float s=iz+float(k);
  for(int j=0;j<4;j++){float fj=float(j);vec3 r=h33(vec3(s,fj,5.));
   float a=(fj+r.x*.75)*PI*.5+s*1.1;float R=1.25+1.25*r.y;
   vec3 c=vec3(bend((s+.5)*S)+R*vec2(cos(a),sin(a)),(s+.2+.6*r.z)*S);
   vec3 q=p-c;float b=length(q)-1.;if(b>.55){d=min(d,b+.08);continue;}
   vec3 r2=h33(vec3(s,fj,9.))*6.28;float sp=(r.x-.5)*1.6;q.xy*=rot(r2.x+t*sp);q.yz*=rot(r2.y+t*sp*.8);
   float sc=.8+.18*r.z;q.y+=.07*sin(q.x*2.5+r2.z);float e=rbc(q/sc)*sc;if(e<d){d=e;gId=s*4.+fj;}
  }}
 vec3 q=p-heroP();float b=length(q)-1.;if(b>.5)d=min(d,b);else{float e=rbc(heroR(q));if(e<d){d=e;gId=-1.;}}
 return d;}
float wall(vec3 p){float a=length(p.xy-bend(p.z));float w=4.15-a;if(w<.8)w-=.55*(fbm(p*vec3(.8,.8,.55),3)-.45);return w*.8;}
float map(vec3 p){return min(cells(p),wall(p));}
void main(){
 vec2 uv=UV();vec3 ro=vec3(bend(camZ(t)),camZ(t));ro.xy+=.12*vec2(sin(t*1.3),cos(t*1.1));
 vec3 ta=mix(vec3(bend(ro.z+5.),ro.z+5.),heroP(),ss(1.2,2.8,t));
 vec3 rd=cam(uv,ro,ta,.25*sin(t*.4)+.1,.78);
 float d=.05+.1*dith(),tt=d;float e;int i;vec3 glow=vec3(0);
 for(i=0;i<110;i++){vec3 p=ro+rd*tt;e=map(p);if(e<.0015*tt+.0007||tt>34.)break;tt+=e*.9;}
 vec3 fogc=mix(vec3(.16,.006,.008),vec3(1.5,.32,.10),pow(sat(dot(rd,normalize(vec3(bend(ro.z+20.),ro.z+20.)-ro))),18.));
 vec3 col=fogc;
 if(tt<34.){vec3 p=ro+rd*tt;bool isW=wall(p)<cells(p);float id=gId;vec2 E=vec2(.004,0);
  vec3 n;if(isW)n=normalize(vec3(wall(p+E.xyy),wall(p+E.yxy),wall(p+E.yyx))-wall(p));else n=normalize(vec3(cells(p+E.xyy),cells(p+E.yxy),cells(p+E.yyx))-cells(p));
  if(!isW)n=normalize(n+.025*(vec3(n3(p*22.),n3(p*22.+9.),n3(p*22.+19.))-.5));
  vec3 lp=ro+vec3(1.2,2.2,.3);vec3 L=normalize(lp-p);vec3 B=normalize(vec3(bend(p.z+7.),p.z+7.)-p);
  float dif=.5+.5*dot(n,L);dif*=dif;float back=sat(.35+.65*dot(n,B));
  float fr=pow(1.-sat(dot(n,-rd)),3.);float sp=pow(sat(dot(n,normalize(L-rd))),48.);
  float ao=sat(.35+map(p+n*.35)/.35*.65);
  // translucency: march along the light through the cell
  float th=0.;if(!isW){for(int k=1;k<5;k++)th+=max(0.,-cells(p+B*.11*float(k)))*1.;}
  float tr=exp(-th*7.);
  vec3 base=isW?mix(vec3(.42,.035,.03),vec3(.75,.16,.12),fbm(p*2.2,4)):vec3(.72,.030,.022);
  col=base*(dif*1.25*ao+back*vec3(1.5,.5,.3)*.55*ao)+(isW?0.:1.)*tr*back*vec3(1.5,.13,.03)*.55;
  col+=fr*vec3(1.6,.42,.26)*(isW?.12:.75)*ao+sp*vec3(1.,.75,.65)*(isW?.25:.85);
  // iron glow inside the hero cell
  if(id<-.5&&!isW){vec3 q=heroR(p-heroP());float r=length(q.xz);float k=ss(1.3,3.9,t);
   float fil=ridge(vec3(q.xz*5.,t*.5),4);col+=k*vec3(2.3,.50,.07)*(exp(-r*r*5.)*.55+1.9*pow(fil,3.5)*ss(1.,.3,r))*(1.+1.2*ss(3.5,4.05,t));}
  col=mix(fogc,col,exp(-tt*tt*.0042-tt*.02));
 }
 // plasma motes
 for(int k=0;k<4;k++){float z=1.2+float(k)*1.1;vec3 q=ro+rd*z/dot(rd,normalize(ta-ro));vec3 c=floor(q*2.2);vec3 r=h33(c+float(k)*7.);if(z<tt&&r.x>.86){float a=length(q*2.2-c-.3-.4*r)/.12;col+=vec3(1.4,.5,.22)*.35*exp(-a*a*1.5);}}
 float w=ss(3.45,4.05,t);col=mix(col,col*1.6+vec3(1.3,.33,.05)*w,w);
 O=vec4(col,1);}
