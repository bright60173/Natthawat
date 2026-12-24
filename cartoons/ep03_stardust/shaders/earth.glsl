// Earth: NASA surface maps, procedural clouds, ray-marched atmosphere, sunrise
uniform sampler2D tday,tnight,twater,ttopo;
const float A=1.028;
vec2 ll(vec3 n){return vec2(atan(n.x,n.z)/(2.*PI)+.5,asin(clamp(n.y,-1.,1.))/PI+.5);}
vec3 tx(sampler2D s,vec2 q){return pow(textureLod(s,vec2(q.x,q.y),0.).rgb,vec3(2.2));}
float clouds(vec3 n,int o){n.xz*=rot(gt*.006);vec3 w=vec3(fbm(n*3.+1.,4),fbm(n*3.+8.,4),fbm(n*3.+15.,4))-.47;float band=.05*sin(n.y*9.+w.x*4.);
 float f=fbm(n*vec3(5.5,8.5,5.5)+w*3.6,o);return ss(.49,.74,f+band)*(.55+.45*fbm(n*40.+w*8.,3)*1.6);}
vec3 scat(vec3 ro,vec3 rd,float s0,float s1,vec3 L,out vec3 ext){const int N=22;float ds=(s1-s0)/float(N);vec3 bR=vec3(5.8,13.5,33.1)*1.15;float bM=9.;float H=.0062;float oR=0.;vec3 sR=vec3(0),sM=vec3(0);
 for(int i=0;i<N;i++){vec3 p=ro+rd*(s0+ds*(float(i)+dith()));float h=length(p)-1.;float d=exp(-max(h,0.)/H)*ds;oR+=d;
  vec2 q=sph(p,L,vec3(0),A);float dl=q.y/6.;float ol=0.;bool sh=false;for(int j=0;j<6;j++){float hh=length(p+L*dl*(float(j)+.5))-1.;if(hh<-.003){sh=true;break;}ol+=exp(-max(hh,0.)/H)*dl;}
  if(!sh){vec3 a=exp(-(bR+bM*1.1)*(oR+ol)*.9);sR+=d*a;sM+=d*a;}}
 ext=exp(-(bR+bM)*oR*.9);float m=dot(rd,L);float g=.80;float pR=.0597*(1.+m*m);float pM=.1194*((1.-g*g)*(1.+m*m))/((2.+g*g)*pow(1.+g*g-2.*g*m,1.5));
 return 20.*(sR*bR*pR+sM*bM*pM);}
vec3 dirLL(float lo,float la){lo=radians(lo);la=radians(la);return vec3(sin(lo)*cos(la),sin(la),cos(lo)*cos(la));}
void main(){vec2 uv=UV();float k=ss(0.,1.,t/T);
 float lon=mix(84.,104.,k),lat=mix(-4.,9.,k);float D=mix(4.3,3.35,k);vec3 ro=dirLL(lon,lat)*D;
 vec3 up=vec3(0,1,0);vec3 e=normalize(cross(up,ro));vec3 no=normalize(cross(ro,e));
 vec3 ta=vec3(0);uv.y-=mix(.03,.11,k);vec3 w=normalize(ta-ro),u=normalize(cross(w,normalize(no+e*-.35))),v=cross(u,w);vec3 rd=normalize(uv.x*u+uv.y*v+w*1.72);
 vec3 L=dirLL(lon+mix(128.,58.,ss(0.,.95,t/T)),mix(24.,18.,k));
 vec3 col=stars(rd,1./res.x*1.1)*.8;float mw=exp(-pow(rd.y*.9+rd.x*.5,2.)*8.);col+=mw*vec3(.02,.024,.04)*fbm(rd*4.,5);
 vec2 h=sph(ro,rd,vec3(0),1.),a=sph(ro,rd,vec3(0),A);
 if(h.x<1e8){vec3 n=ro+rd*h.x;vec2 q=ll(n);vec3 al=tx(tday,q);float wa=texture(twater,q).r;float e2=.0012;float h0=texture(ttopo,q).r;vec2 g=vec2(texture(ttopo,q+vec2(e2,0)).r-h0,texture(ttopo,q+vec2(0,e2)).r-h0);
  vec3 E1=normalize(vec3(n.z,0,-n.x)),N1=cross(n,E1);vec3 bn=normalize(n-(E1*g.x+N1*g.y)*2.2*(1.-wa));
  float nl=dot(n,L);float d=sat(dot(bn,L))*ss(-.06,.12,nl);vec3 sunc=mix(vec3(1.7,.55,.18),vec3(1.5,1.42,1.32),ss(.0,.35,nl));
  al=mix(al*1.5,mix(al,vec3(.006,.030,.075),.55)*1.2,wa);
  vec3 wv=normalize(n+.030*(vec3(n3(n*420.),n3(n*420.+7.),n3(n*420.+13.))-.5));float sp=pow(sat(dot(wv,normalize(L-rd))),70.);
  col=al*d*sunc*1.9+wa*sp*sunc*.75*ss(-.02,.1,nl);
  float cl=clouds(n,7);float cs=clouds(normalize(n+L*.010),4);col*=1.-.55*cs*(1.-cl);
  vec3 cc=vec3(.95)*sunc*(sat(nl*1.1+.05)*1.55)*mix(1.,.62,sat(cs*1.2-cl*.35));
  vec3 nt=tx(tnight,q);float city=pow(sat(nt.r*1.6),1.35);col+=vec3(2.6,1.35,.48)*city*5.5*ss(.10,-.12,nl)*(1.-.75*cl);
  col=mix(col,cc+vec3(.004,.006,.012),cl*.92);
  vec3 ex;vec3 s=scat(ro,rd,max(a.x,0.),h.x,L,ex);col=col*mix(vec3(1),ex,.8)+s*.75;}
 else if(a.x<1e8){vec3 ex;vec3 s=scat(ro,rd,max(a.x,0.),a.y,L,ex);col=col*ex+s*1.15;}
 float sd=length(rd-L);float occ=h.x<1e8?0.:1.;col+=occ*vec3(1.5,1.3,1.05)*min(.0009/(sd*sd+.00004),22.);
 col+=vec3(1.2,.75,.42)*.0045/(sd*sd+.02)*ss(-.10,.05,1.-0.*occ)*ss(1.6,1.,D-1.);
 O=vec4(col,1);}
