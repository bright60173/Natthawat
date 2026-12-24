out vec4 O; uniform sampler2D gC,gG,gF; uniform float inkW,speedA,ftc,mode,flash,radial; uniform vec2 spc; uniform vec3 spCol; uniform float wgt;
vec4 C(vec2 p){return texelFetch(gC,ivec2(clamp(p,vec2(0),res-1.)),0);} vec4 G(vec2 p){return texelFetch(gG,ivec2(clamp(p,vec2(0),res-1.)),0);}
void main(){vec2 p=gl_FragCoord.xy;vec2 uv=(p-.5*res)/res.x;vec4 c=C(p),g=G(p);float px=res.x/1080.;
 float id=floor(c.a),ln=fract(c.a)*2.02;float w=inkW*px*mix(1.35,.55,ss(1.2,7.,g.w));w*=.75+.5*n3(vec3(p/px*.02,ftc));float e=0.;float mx=ln;
 for(int i=0;i<8;i++){float a=float(i)*PI/4.;vec2 o=vec2(cos(a),sin(a))*w;vec4 c2=C(p+o),g2=G(p+o);float i2=floor(c2.a);float l2=fract(c2.a)*2.02;float who=floor(id/20.),wh2=floor(i2/20.);
  float dz=abs(g.w-g2.w)/min(g.w,g2.w);float k=0.;if(id!=i2&&(mx>.3||l2>.3))k=max(k,(who!=wh2)?1.:.85);if(who==wh2&&mx>.3){k=max(k,ss(.030,.055,dz));k=max(k,.75*ss(.62,1.05,1.-dot(g.xyz,g2.xyz)));}
  e+=k;}
 e=ss(1.2,2.8,e);vec3 col=c.rgb;vec3 ink=mix(vec3(.030,.014,.028),col*.16,.35);col=mix(col,ink,e);
 vec4 f=texelFetch(gF,ivec2(p),0);col=col*(1.-f.a)+f.rgb;
 if(radial>0.){vec3 s=vec3(0);vec2 d=(spc*res.x+.5*res-p);for(int i=1;i<9;i++){s+=C(p+d*radial*float(i)/9.).rgb;}s/=8.;float r=length(uv-spc);col=mix(col,s+f.rgb,ss(.18,.75,r)*.85);}
 if(speedA>0.){vec2 q=uv-spc;float r=length(q),an=atan(q.y,q.x)/PI*.5+.5;float l=0.;for(int j=0;j<2;j++){float N=130.+90.*float(j);float ia=floor(an*N);float rr=h11(ia+floor(ftc*1.)*37.+float(j)*500.);float x=abs(fract(an*N)-.5)*2.;float st=.30+.45*h11(ia*3.+floor(ftc)*11.+9.);l=max(l,step(.52,rr)*ss(1.,.55,x+.0)*ss(st,st+.25,r)*ss(1.,.4,x/(sat((r-st)*2.6)+.02)));}col=mix(col,spCol,l*speedA);}
 if(mode>.5){float lm=dot(col,vec3(.3,.55,.15));float who=floor(id/20.);bool ch=who>.5&&who<2.5;float hv=fract((p.x+p.y)/px/9.);
  if(mode<1.5){float v=ch?1.-ss(.16,.20,lm)*.0:0.;v=ch?step(.30,lm):1.;col=ch?vec3(1.-v)*vec3(1.):vec3(1.);if(ch)col=mix(vec3(.01),vec3(1.4),step(lm,.10)*0.+step(.34,lm));else{float r=length(uv-spc),an=atan(uv.y-spc.y,uv.x-spc.x)/PI*.5+.5;float k=h11(floor(an*90.)+floor(ftc)*17.);col=mix(vec3(1.5),vec3(.01),step(.66,k)*step(.32+.3*h11(floor(an*90.)*5.),r));}if(e>.5&&ch)col=vec3(.01);}
  else if(mode<2.5){col=ch?vec3(.01):vec3(.01);if(!ch){float r=length(uv-spc),an=atan(uv.y-spc.y,uv.x-spc.x)/PI*.5+.5;float k=h11(floor(an*70.)+floor(ftc)*13.);col=mix(vec3(1.6,.10,.06),vec3(.01),step(.45,k)*step(.22+.3*h11(floor(an*70.)*3.),r));}else if(e>.4)col=vec3(1.6);}
  else{float k=mode-3.+1.;k=sat(k);vec3 z=vec3(1.-sat(lm*1.05));z=z*z*vec3(.42,.72,1.35)*1.1;vec3 cold=vec3(lm)*vec3(.42,.68,1.25);bool ein=who>1.5&&who<2.5;col=mix(col,(ein?col:cold)+f.rgb*.9,k);}}
 col=mix(col,vec3(3.),flash);
 if(!(col.r<1e4&&col.g<1e4&&col.b<1e4))col=vec3(0);O=vec4(clamp(col,0.,40.),wgt);}
