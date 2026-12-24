// Small 2D animation toolkit on top of a Skia canvas: maths, keyframes, cel-shaded limbs, effects.
const path=require('path');let NC;try{NC=require('@napi-rs/canvas')}catch(e){NC=require(path.join(process.env.NC||'','@napi-rs/canvas'))}
const {createCanvas,Path2D}=NC;
const W=1080,H=1920,D=Math.PI/180,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,PI=Math.PI;
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,k)=>a+(b-a)*k;
const hs=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const ez={s:x=>x*x*(3-2*x),l:x=>x,i:x=>x*x*x,o:x=>1-(1-x)**3,io:x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,b:x=>1+2.2*(x-1)**3+1.2*(x-1)**2};
// keyframes: [[time, array|number, ease into this key]]
function kf(t,k){if(t<=k[0][0])return k[0][1];const n=k.length;if(t>=k[n-1][0])return k[n-1][1];let i=1;while(k[i][0]<t)i++;const a=k[i-1],b=k[i],u=ez[b[2]||'s']((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>v+(b[1][j]-v)*u):a[1]+(b[1]-a[1])*u}
const S={x:null,tint:[20,30,70],ta:0,rim:'#9fe8ff',light:[-.5,-.86],ink:'#0d0a1c'};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const memo=new Map();
function C(h,m=1){const k=h+S.ta+S.tint+m;let v=memo.get(k);if(!v){const c=hex(h);v='rgb('+c.map((q,i)=>Math.round(cl(lp(q,q*S.tint[i]/255*1.25,S.ta)*m,0,255))).join()+')';memo.set(k,v)}return v}
const rgba=(h,a)=>`rgba(${hex(h).join()},${cl(a)})`;
function blob(p,cx=S.x,k=.5){const n=p.length;cx.moveTo(p[0][0],p[0][1]);for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];cx.bezierCurveTo(b[0]+(c[0]-a[0])*k/3,b[1]+(c[1]-a[1])*k/3,c[0]-(d[0]-b[0])*k/3,c[1]-(d[1]-b[1])*k/3,c[0],c[1])}cx.closePath()}
function poly(p,cx=S.x){cx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)cx.lineTo(p[i][0],p[i][1]);cx.closePath()}
function shape(p,fill,ink=4,smooth=.9){const x=S.x;x.beginPath();smooth?blob(p,x,smooth):poly(p,x);if(ink){x.lineWidth=ink*2;x.lineJoin='round';x.strokeStyle=S.ink;x.stroke()}x.fillStyle=fill;x.fill()}
function clipTo(p,f,smooth=.9){const x=S.x;x.save();x.beginPath();smooth?blob(p,x,smooth):poly(p,x);x.clip();f(x);x.restore()}
// tapered limb with cel shade and rim light
function limb(a,b,c,w,fill,shade,o={}){const x=S.x,m1=[lp(a[0],b[0],.72),lp(a[1],b[1],.72)],m2=[lp(b[0],c[0],.28),lp(b[1],c[1],.28)],P=[];
 for(let i=0;i<4;i++)P.push([lp(a[0],m1[0],i/4),lp(a[1],m1[1],i/4),i/4*.42]);
 for(let i=0;i<=6;i++){const u=i/6,v=1-u;P.push([v*v*m1[0]+2*u*v*b[0]+u*u*m2[0],v*v*m1[1]+2*u*v*b[1]+u*u*m2[1],.42+u*.16])}
 for(let i=1;i<=4;i++)P.push([lp(m2[0],c[0],i/4),lp(m2[1],c[1],i/4),.58+i/4*.42]);
 const n=P.length,N=P.map((p,i)=>{const q=P[min(i+1,n-1)],r=P[max(i-1,0)],dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]});
 const ww=P.map(p=>{const s=p[2]*2,k=s<1?lp(w[0],w[1],ez.s(s)):lp(w[1],w[2],ez.s(s-1));return k+(o.bulge||0)*(sin(cl(p[2]/.46)*PI)**2+.8*sin(cl((p[2]-.5)/.42)*PI)**2)});
 const side=(k,rev)=>{const r=P.map((p,i)=>[p[0]+N[i][0]*ww[i]*k,p[1]+N[i][1]*ww[i]*k]);return rev?r.reverse():r};
 const band=(k0,k1)=>{const A=side(k0),B=side(k1,1);x.beginPath();x.moveTo(...A[0]);for(const q of A)x.lineTo(...q);for(const q of B)x.lineTo(...q);x.closePath()};
 const full=()=>{band(1,-1)};const g=o.ink??4;
 if(g){full();x.lineWidth=g*2;x.lineJoin='round';x.lineCap='round';x.strokeStyle=S.ink;x.stroke();for(const[q,r]of[[a,ww[0]],[c,ww[n-1]]]){x.beginPath();x.arc(q[0],q[1],r+g,0,7);x.fillStyle=S.ink;x.fill()}}
 for(const[q,r]of[[a,ww[0]],[c,ww[n-1]]]){x.beginPath();x.arc(q[0],q[1],r,0,7);x.fillStyle=fill;x.fill()}
 full();x.fillStyle=fill;x.fill();const M=N[n>>1],s=(M[0]*S.light[0]+M[1]*S.light[1])>0?-1:1;
 band(s*.12,s*1);x.fillStyle=shade;x.fill();if(!o.norim){band(-s*.74,-s*1);x.fillStyle=S.rim;x.globalAlpha=.8;x.fill();x.globalAlpha=1}}
const add=f=>{const x=S.x;x.save();x.globalCompositeOperation='lighter';f(x);x.restore()};
function glow(px,py,r,col,a=1){if(a<=0||r<=0)return;add(x=>{const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.35,rgba(col,a*.42));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)})}
function ring(px,py,r,w,col,a=1,sq=1,wob=0){if(a<=0||r<=0)return;add(x=>{x.beginPath();for(let i=0;i<=72;i++){const q=i/72*2*PI,rr=r*(1+wob*sin(q*9+r*.02));x.lineTo(px+cos(q)*rr,py+sin(q)*rr*sq)}x.closePath();x.strokeStyle=rgba(col,a*.35);x.lineWidth=w*3;x.stroke();x.strokeStyle=rgba(col,a);x.lineWidth=w;x.stroke()})}
const FIRE=['#2a1530','#d8341c','#ff8a1e','#ffd84a','#fffbe6'],JADE=['#0c2b33','#14796d','#38cfa4','#b4ffdc','#ffffff'];
// cel explosion: u = seconds since the burst, life ~1.1 s
function boom(px,py,r,u,seed=1,pal=FIRE,life=1.1){if(u<0||u>life)return;const k=u/life,e=1-(1-k)**4,x=S.x;glow(px,py,r*(2.4-k),pal[2],.9*(1-k)**2);
 const P=[];for(let i=0;i<22;i++){const a=hs(seed+i*3.1)*2*PI,d=Math.sqrt(hs(seed+i*7.7))*r*e,rr=r*(.26+.3*hs(seed+i*5.3))*(.35+.65*cl(k*7))*(1-ss(.45+.35*hs(seed+i),1,k));P.push([px+cos(a)*d,py+sin(a)*d*.86-r*.35*k*k,rr])}
 const pass=(m,off,c)=>{x.beginPath();for(const p of P){const q=p[2]*m;if(q>1){x.moveTo(p[0]+q+off*q,p[1]);x.arc(p[0]+off*q,p[1]-off*q*1.2,q,0,7)}}x.fillStyle=c;x.fill()};
 x.save();x.globalAlpha=1-ss(.42,.85,k);pass(1.1,0,S.ink);pass(1.03,0,pal[0]);x.globalAlpha=1-ss(.34,.58,k);pass(.97-.85*k,.05,pal[1]);pass(.88-1.45*k,.08,pal[2]);pass(.72-1.6*k,.10,pal[3]);pass(.52-1.7*k,.11,pal[4]);x.restore();
 add(x=>{for(let i=0;i<20;i++){const a=hs(seed+i*1.9)*2*PI,s=r*(1.1+1.5*hs(seed+i*4.1)),d=s*(1-(1-k)**3),l=s*.30*(1-k)**2;x.strokeStyle=rgba(pal[3],(1-k));x.lineWidth=max(.5,r*.022*(1-k));x.beginPath();x.moveTo(px+cos(a)*d,py+sin(a)*d+r*.5*k*k);x.lineTo(px+cos(a)*(d-l),py+sin(a)*(d-l)+r*.5*k*k);x.stroke()}})}
function dust(px,py,r,u,seed=1,col='#8f86a8',life=1.4){if(u<0||u>life)return;const k=u/life,x=S.x;x.save();x.globalAlpha=.75*(1-k)**1.3;for(let i=0;i<16;i++){const d=(hs(seed+i)*2-1)*r*(1-(1-k)**3),q=r*(.10+.16*hs(seed+i*2.3))*(.4+k);x.beginPath();x.arc(px+d,py-q*.5-r*.16*k*hs(seed+i*4),q,0,7);x.fillStyle=C(col,.8+.3*hs(i));x.fill()}x.restore()}
function debris(px,py,r,u,seed=1,n=14,col='#6d7f8c',up=1){if(u<0||u>2.2)return;const x=S.x;for(let i=0;i<n;i++){const a=-PI*(.08+.84*hs(seed+i*2.7)),v=r*(.9+1.6*hs(seed+i*3.9)),X=px+cos(a)*v*u*1.3,Y=py+sin(a)*v*u*1.5*up+r*1.7*u*u,q=r*(.03+.07*hs(seed+i*6.1)),b=a+u*(5*hs(i+seed)-2.5)*3;if(Y>py+60&&up)continue;x.beginPath();for(let j=0;j<5;j++){const g=b+j*1.257;x.lineTo(X+cos(g)*q*(.7+.5*hs(i*5+j)),Y+sin(g)*q*(.7+.5*hs(i*7+j)))}x.closePath();x.lineWidth=5;x.strokeStyle=S.ink;x.stroke();x.fillStyle=C(col,.75+.5*hs(i*9));x.fill()}}
// screen-space speed lines; every line slides continuously so nothing strobes
function speed(t,cx=W/2,cy=850,a=.6,col='#ffffff',r0=430){if(a<=0)return;const x=S.x;x.save();x.fillStyle=rgba(col,a);for(let i=0;i<90;i++){const g=(i+hs(i)*.8)/90*2*PI,ph=(hs(i*3.3)+t*(1.6+hs(i*1.7)))%1,r=r0+700*hs(i*5.1)*(1-ph)+500*ph,w=.004+.011*hs(i*8.3),al=sin(ph*PI);w&&(x.globalAlpha=al,x.beginPath(),x.moveTo(cx+cos(g)*r,cy+sin(g)*r*1.25),x.lineTo(cx+cos(g-w)*2400,cy+sin(g-w)*2400),x.lineTo(cx+cos(g+w)*2400,cy+sin(g+w)*2400),x.fill())}x.restore()}
function streaks(t,dir=1,a=.5,col='#ffffff',ang=0){const x=S.x;x.save();x.translate(W/2,H/2);x.rotate(ang);for(let i=0;i<60;i++){const v=2600+2600*hs(i),l=300+700*hs(i*2.1),X=((hs(i*3.7)*4000+t*v)%4000)-2000,Y=(hs(i*9.1)-.5)*2600;x.fillStyle=rgba(col,a*(.25+.75*hs(i*4.4)));x.fillRect(dir*X-(l/2),Y,l,2+7*hs(i*6.6))}x.restore()}
module.exports={NC,createCanvas,W,H,D,PI,sin,cos,abs,min,max,cl,ss,lp,hs,ez,kf,S,C,rgba,hex,blob,poly,shape,clipTo,limb,add,glow,ring,boom,dust,debris,speed,streaks,FIRE,JADE};
