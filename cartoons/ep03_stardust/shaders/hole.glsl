// Schwarzschild black hole, light paths integrated per pixel (rs = 1)
vec4 disk(vec3 p,vec3 v){float r=length(p.xz);float H=.016*r+.02;if(r<2.7||r>13.||abs(p.y)>H*3.2)return vec4(0);
 float v2=exp(-pow(p.y/H,2.));float a=atan(p.z,p.x);float om=2.6*pow(r,-1.5)*2.2;
 float n=0.;for(int k=0;k<2;k++){float ph=fract(gt*.16+float(k)*.5);float w=1.-abs(2.*ph-1.);float an=a+om*(ph-.5)*6.25+float(k)*2.;
  vec3 q=vec3(cos(an)*r*.55,sin(an)*r*.55,r*3.0+p.y*3.);q+=.8*(fbm(q*.7,2)-.5);float f=fbm(q*vec3(1.,1.,2.4)*1.35,5);float rg=ridge(vec3(cos(an)*1.6,sin(an)*1.6,r*3.4),4);n+=w*(f*.55+rg*.75);}
 float ed=ss(2.75,3.5,r)*ss(13.,6.,r);float d=ed*v2*pow(sat(n*2.0-.74),2.2)*2.6;
 float x=pow(3.3/r,.95);vec3 vel=normalize(vec3(-p.z,0,p.x))*sqrt(.5/max(r-1.,.6));float g=sqrt(1.-1./r)/(1.+dot(vel,v)*.75);
 float bo=pow(g,2.7);vec3 c=vec3(1.05,.92,.80)*bb(clamp(5.6*x*mix(1.,g,.9),1.2,12.));
 return vec4(c*bo*(3.6*pow(x,1.9)),d*1.55);}
vec3 bg(vec3 d){float b=exp(-pow((d.y*.8+d.x*.35+.06),2.)*9.);float f=fbm(d*3.+2.,5);float dk=ridge(d*4.+5.,5);
 vec3 c=stars(d,1./res.x*1.15)*(1.1+1.2*b);c+=b*mix(vec3(.030,.040,.085),vec3(.12,.065,.055),f)*pow(f*1.7,2.)*sat(1.5-dk*1.7);return c;}
void main(){vec2 uv=UV();float k=t/T;float dist=mix(25.,14.5,k*k*(3.-2.*k));float a=.5+t*.06;float el=mix(.20,.115,k);
 vec3 ro=dist*vec3(cos(a)*cos(el),sin(el),sin(a)*cos(el));vec3 rt=normalize(cross(-ro,vec3(0,1,0)));
 vec2 q=uv*rot(-.42+.10*k);vec3 rd=cam(q-vec2(.04,.13)*rot(-.42),ro,vec3(0),0.,1.12);
 vec3 p=ro,v=rd;vec3 hv=cross(p,v);float h2=dot(hv,hv);vec3 col=vec3(0);float tr=1.;bool in_=false;float jt=dith();float mr=1e3;
 // skip empty space
 for(int i=0;i<260;i++){float r2=dot(p,p),r=sqrt(r2);mr=min(mr,r);if(r<1.){in_=true;break;}if(r>30.&&dot(p,v)>0.)break;
  float rc=length(p.xz);float dt=min(.11*r,.9);if(rc<14.&&rc>2.)dt=min(dt,max(abs(p.y)*.45,.04+.010*rc));dt=max(dt,.03);if(i==0)dt*=jt;
  vec4 d=disk(p,v);if(d.a>0.){float ab=exp(-d.a*dt*2.4);col+=tr*(1.-ab)*d.rgb;tr*=ab;if(tr<.01)break;}
  v+=-1.5*h2*p/(r2*r2*r)*dt;p+=v*dt;}
 if(!in_)col+=tr*bg(normalize(v));
 col+=vec3(1.4,.75,.35)*.5*exp(-pow((mr-1.53)/.045,2.))*tr*(in_?0.:1.);
 // infalling grains crossing the lens
 O=vec4(col*1.15,1);}
