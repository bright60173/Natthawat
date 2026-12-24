// The cast: original characters. Phleng Klong (drummer girl), Sila Chan (jade stone guardian), her teacher.
const L=require('./lib.js');const {S,C,D,PI,sin,cos,min,max,abs,cl,ss,lp,hs,shape,clipTo,limb,add,glow,rgba,blob,poly}=L;
const pt=(p,l,a)=>[p[0]+l*sin(a*D),p[1]+l*cos(a*D)];
// pose array: x, jump, torso, head, arm1 upper/fore, arm2 upper/fore, leg1 thigh/shin, leg2 thigh/shin, stick1, stick2 (degrees from straight down, + = forward)
const K=['x','j','t','h','a','b','c','d','k','l','m','n','s','q'];
const POSES={stand:{x:0,j:0,t:2,h:0,a:-12,b:14,c:16,d:34,k:10,l:-4,m:-12,n:-16,s:60,q:80},
 ready:{t:16,h:-6,a:-30,b:62,c:52,d:118,k:42,l:-18,m:-34,n:-52,s:130,q:160},
 run1:{t:26,h:-10,a:-70,b:-10,c:40,d:110,k:62,l:-6,m:-38,n:-86,s:60,q:150},run2:{t:26,h:-10,a:40,b:110,c:-70,d:-10,k:-38,l:-86,m:62,n:-6,s:150,q:60},
 fly:{t:62,h:-34,a:-62,b:-80,c:-40,d:-66,k:-24,l:-60,m:-52,n:-84,s:-70,q:-60},
 raise:{t:-14,h:12,a:158,b:196,c:140,d:186,k:20,l:-30,m:-26,n:-70,s:215,q:205},
 strike:{t:40,h:-10,a:66,b:52,c:78,d:64,k:48,l:-12,m:-46,n:-64,s:62,q:74},
 tuck:{t:70,h:20,a:30,b:80,c:40,d:90,k:110,l:-20,m:96,n:-34,s:100,q:110},
 guard:{t:6,h:-4,a:70,b:150,c:60,d:140,k:26,l:-14,m:-30,n:-46,s:200,q:120},
 hit:{t:-38,h:-24,a:80,b:60,c:100,d:80,k:40,l:20,m:10,n:-10,s:60,q:90},
 kneel:{t:26,h:22,a:14,b:6,c:28,d:40,k:92,l:-4,m:8,n:-88,s:90,q:90},
 low:{t:62,h:34,a:12,b:4,c:26,d:14,k:84,l:-86,m:60,n:-90,s:90,q:90},
 heart:{t:6,h:6,a:-22,b:112,c:-6,d:10,k:14,l:-6,m:-14,n:-20,s:90,q:90},
 power:{t:-6,h:4,a:-46,b:-14,c:44,d:20,k:30,l:-8,m:-34,n:-44,s:0,q:0},
 palm:{t:34,h:-10,a:86,b:88,c:-50,d:-20,k:54,l:-10,m:-46,n:-66,s:90,q:0},
 sit:{t:-4,h:4,a:36,b:70,c:44,d:80,k:84,l:6,m:92,n:14,s:120,q:120}};
const P=(n,o={})=>{const q={...POSES.stand,...POSES[n],...o};return K.map(k=>q[k])};
const HER={skin:'#c98458',skin2:'#8f4f45',hair:'#1c1530',hair2:'#46336e',vest:'#263f94',vest2:'#17245c',gold:'#f0b43c',top:'#2b2238',pant:'#d9c9ac',pant2:'#a99bb4',sash:'#e4542b',sash2:'#9c2c33',wrap:'#ddd0bd',iris:'#ff8a1e',iris2:'#a22a12',pony:1};
const KRU={...HER,skin:'#b97c58',hair:'#dedbe6',hair2:'#ffffff',vest:'#6d3b2e',vest2:'#40222a',pant:'#cdb58c',pant2:'#8b7467',sash:'#b98a2e',sash2:'#785426',iris:'#6b4a2a',iris2:'#33200f',pony:0,old:1};
function fk(p,dir=1){const[X,j,t,h,a,b,c,d,k,l,m,n,s,q]=p,o=[0,0],k1=pt(o,104,k),f1=pt(k1,104,l),k2=pt(o,104,m),f2=pt(k2,104,n);
 const g=max(f1[1]+13,f2[1]+13,k1[1]+16,k2[1]+16,26),hip=[0,-g-j],sh=v=>[v[0]+hip[0],v[1]+hip[1]],up=(l,a)=>[hip[0]+l*sin(a*D),hip[1]-l*cos(a*D)],nk=up(122,t),cx=(v)=>v;
 const s1=[nk[0]-14*cos(t*D)-6*sin(t*D),nk[1]+12-14*sin(t*D)],s2=[nk[0]+16*cos(t*D),nk[1]+14+16*sin(t*D)],e1=pt(s1,70,a),w1=pt(e1,66,b),e2=pt(s2,70,c),w2=pt(e2,66,d),hd=[nk[0]+44*sin((t*.5+h)*D),nk[1]-46*cos((t*.5+h)*D)];
 const J={hip,k1:sh(k1),f1:sh(f1),k2:sh(k2),f2:sh(f2),nk,s1,s2,e1,w1,e2,w2,hd,t1:pt(w1,92,s),t2:pt(w2,92,q)};for(const i in J)J[i]=[X+dir*J[i][0],J[i][1]];J.ha=(t*.45+h)*dir;J.ta=t*dir;return J}
// --- head, local units: ~100 = half head height, three-quarter view facing right
function head(px,py,sc,rot,dir,e={},st=HER,back=0){const x=S.x;x.save();x.translate(px,py);x.rotate(rot*D);x.scale(sc*dir,sc);const I=max(3.4,2.1/ (sc*1.2)),br=e.brow??-.5,op=cl(e.eye??1,0,1.25),mo=e.open??0,cu=e.curve??.3,lk=e.look??0;
 const old=st.old;
 if(back){shape([[-78,-10],[-60,-86],[4,-116],[66,-84],[78,-10],[52,62],[0,84],[-54,62]],C(st.hair),I);x.restore();return}
 shape([[-94,-6],[-80,-78],[-18,-120],[50,-106],[88,-50],[74,16],[-20,44],[-70,62],[-88,40]],C(st.hair),I);
 shape([[-70,8],[-84,14],[-82,40],[-64,50]],C(st.skin),I);x.beginPath();x.moveTo(-74,20);x.quadraticCurveTo(-80,32,-68,40);x.strokeStyle=C(st.skin2);x.lineWidth=4;x.stroke();
 x.beginPath();x.arc(-74,58,8,0,7);x.fillStyle=C(st.gold);x.fill();x.lineWidth=I;x.strokeStyle=S.ink;x.stroke();
 const face=[[-66,-30],[-62,22],[-44,62],[-8,92],[22,103],[44,86],[66,50],[72,8],[66,-40],[0,-80]];shape(face,C(st.skin),I,.85);
 clipTo(face,x=>{x.fillStyle=C(st.skin2);x.beginPath();x.moveTo(-90,-60);x.lineTo(90,-60);x.lineTo(90,-20);x.quadraticCurveTo(40,2,20,-14);x.quadraticCurveTo(-10,8,-40,-6);x.quadraticCurveTo(-48,40,-24,72);x.quadraticCurveTo(0,96,34,92);x.lineTo(30,130);x.lineTo(-90,130);x.fill();x.fillStyle='rgba(255,90,60,.20)';x.beginPath();x.ellipse(-26,48,18,9,0,0,7);x.ellipse(56,48,12,8,0,0,7);x.fill()},.85);
 // eyes
 for(const[ex,ew]of[[-16,25],[46,18]]){const eh=25*op,ey=14;if(op>.12){const pth=()=>{x.beginPath();x.moveTo(ex-ew,ey+2);x.quadraticCurveTo(ex-ew*.6,ey-eh*1.05,ex+ew*.15,ey-eh);x.quadraticCurveTo(ex+ew,ey-eh*.8,ex+ew,ey+1);x.quadraticCurveTo(ex+ew*.6,ey+eh*.78,ex-ew*.1,ey+eh*.76);x.quadraticCurveTo(ex-ew*.8,ey+eh*.6,ex-ew,ey+2);x.closePath()};
  pth();x.fillStyle=C('#fdf6f0');x.fill();x.save();x.clip();x.fillStyle='rgba(50,30,80,.30)';x.fillRect(ex-ew,ey-30,ew*2,17);const ix=ex+ew*.12+lk*ew*.4,iw=ew*.60;const g=x.createLinearGradient(0,ey-24,0,ey+22);g.addColorStop(0,C(st.iris2));g.addColorStop(1,C(st.iris,1.1));x.fillStyle=g;x.beginPath();x.ellipse(ix,ey-1,iw,23,0,0,7);x.fill();x.lineWidth=3;x.strokeStyle=S.ink;x.stroke();x.fillStyle=S.ink;x.beginPath();x.ellipse(ix,ey-2,iw*.42,11,0,0,7);x.fill();
  if(e.glow){x.globalCompositeOperation='lighter';x.fillStyle=rgba('#ffb040',e.glow*.8);x.beginPath();x.ellipse(ix,ey+2,iw,20,0,0,7);x.fill();x.globalCompositeOperation='source-over'}
  x.fillStyle='#fff';x.beginPath();x.ellipse(ix-iw*.38,ey-10,iw*.32,7,0,0,7);x.ellipse(ix+iw*.4,ey+9,iw*.16,3.5,0,0,7);x.fill();x.restore();
  x.lineCap='round';x.strokeStyle=S.ink;x.lineWidth=8;x.beginPath();x.moveTo(ex-ew-3,ey+3);x.quadraticCurveTo(ex-ew*.6,ey-eh*1.1,ex+ew*.15,ey-eh);x.quadraticCurveTo(ex+ew,ey-eh*.85,ex+ew+1,ey-1);x.stroke();if(ex<0){x.lineWidth=5;x.beginPath();x.moveTo(ex-ew,ey-2);x.lineTo(ex-ew-10,ey-9);x.stroke()}x.lineWidth=2.6;x.beginPath();x.moveTo(ex-ew*.5,ey+eh*.74);x.lineTo(ex+ew*.6,ey+eh*.72);x.stroke()}
  else{x.lineCap='round';x.strokeStyle=S.ink;x.lineWidth=6;x.beginPath();x.moveTo(ex-ew,ey+4);x.quadraticCurveTo(ex,ey+15,ex+ew,ey+4);x.stroke()}
  const by=ey-34-(op-1)*8,s=ex<0?1:-1;x.strokeStyle=C(st.hair,old?.9:1);x.lineWidth=old?10:8;x.lineCap='round';x.beginPath();x.moveTo(ex-ew*1.02,by-br*(s>0?-11:9));x.quadraticCurveTo(ex,by-9-abs(br)*2,ex+ew*.95,by-br*(s>0?9:-11));x.stroke()}
 x.strokeStyle=C(st.skin2,.8);x.lineWidth=4;x.beginPath();x.moveTo(30,42);x.lineTo(37,53);x.lineTo(27,56);x.stroke();
 // mouth
 const mx=20,my=74,mw=17+mo*5;if(mo>.08){const mm=[[mx-mw,my-3-cu*3],[mx,my-5],[mx+mw,my-5-cu*3],[mx+mw*.62,my+mo*19],[mx-mw*.5,my+mo*20]];shape(mm,C('#6d1a26'),2.6,.8);clipTo(mm,x=>{x.fillStyle='#fff8f0';x.fillRect(mx-30,my-9,60,9);x.fillStyle=C('#e2646a');x.beginPath();x.ellipse(mx,my+mo*22,15,8,0,0,7);x.fill()},.8)}else{x.strokeStyle=S.ink;x.lineWidth=4.4;x.beginPath();x.moveTo(mx-mw,my-cu*4);x.quadraticCurveTo(mx+2,my+cu*13,mx+mw,my-cu*8);x.stroke()}
 if(e.dirt){x.strokeStyle=C(st.skin2,.8);x.lineWidth=4;x.beginPath();x.moveTo(-44,40);x.lineTo(-30,52);x.moveTo(-36,38);x.lineTo(-26,46);x.moveTo(54,66);x.lineTo(44,74);x.stroke()}
 if(old){x.strokeStyle=C(st.skin2);x.lineWidth=3;x.beginPath();x.moveTo(-42,40);x.quadraticCurveTo(-34,46,-24,44);x.moveTo(0,62);x.quadraticCurveTo(-6,72,-2,84);x.stroke();shape([[-14,82],[20,84],[42,82],[34,122],[16,148],[-2,122]],C(st.hair),I)}
 // fringe
 const w=e.wind||0,fr=old?[[-88,-2],[-92,-66],[-36,-122],[44,-112],[86,-52],[78,-14],[60,-60],[0,-74],[-50,-50],[-66,4]]:
 [[-82,54],[-98,-10],[-88,-74],[-34,-124],[36,-116],[84,-72],[88,-14],[76+w,16],[70,-26],[56,-46],[44+w,-4],[26,-44],[8,-52],[-2+w,-8],[-24,-48],[-46,-30],[-54,20]];
 shape(fr,C(st.hair),I,old?.8:.34);clipTo(fr,x=>{x.fillStyle=C(st.hair2);x.beginPath();x.moveTo(-84,-40);x.quadraticCurveTo(-20,-112,74,-66);x.quadraticCurveTo(-10,-90,-76,-14);x.fill();x.fillStyle=S.rim;x.globalAlpha=.7;x.beginPath();x.moveTo(-100,-20);x.quadraticCurveTo(-84,-116,10,-126);x.lineTo(10,-117);x.quadraticCurveTo(-74,-104,-88,-20);x.fill();x.globalAlpha=1},old?.8:.34);
 if(!old){x.strokeStyle=C(st.sash);x.lineWidth=11;x.beginPath();x.moveTo(-88,-62);x.quadraticCurveTo(-58,-72,-52,-116);x.stroke();x.strokeStyle=C(st.gold);x.lineWidth=3;x.stroke()}else shape([[-66,-104],[-92,-124],[-84,-152],[-52,-150],[-44,-120]],C(st.hair),I);
 x.restore()}
function pony(f,t,dir,sc,st=HER,wind=.5,glowA=0){const x=S.x,N=11,pts=[];for(let i=0;i<N;i++){const J=f(t-i*.026),a=J.ha*D,bx=J.hd[0]+(-dir*30*cos(a)+34*sin(a)),by=J.hd[1]+(-dir*30*sin(a)-34*cos(a)),k=i/(N-1);pts.push([bx-dir*(k*(46+130*wind)+0)+dir*7*sin(t*4.2-i*.62)*k*2.2,by-18*sin(k*3)+k*k*(150-120*wind)+10*sin(t*5-i*.7)*k])}
 const w=i=>{const k=i/(N-1);return 25*sin(PI*(.16+.80*k))**.8*(1-k*.25)},A=[],B=[];for(let i=0;i<N;i++){const q=pts[min(N-1,i+1)],r=pts[max(0,i-1)],dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1;A.push([pts[i][0]-dy/l*w(i),pts[i][1]+dx/l*w(i)]);B.push([pts[i][0]+dy/l*w(i),pts[i][1]-dx/l*w(i)])}
 const e=pts[N-1],r=pts[N-2],tip=[e[0]+(e[0]-r[0])*1.4,e[1]+(e[1]-r[1])*1.4];shape([...A,tip,...B.reverse()],C(st.hair),4,.9);x.strokeStyle=C(st.hair2);x.lineWidth=6;x.lineCap='round';x.beginPath();pts.slice(1,8).forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]-7));x.stroke();if(glowA)glow(tip[0],tip[1],60,'#ff7a1e',glowA);
 x.fillStyle=C(st.sash);x.beginPath();x.arc(pts[0][0],pts[0][1],13,0,7);x.lineWidth=7;x.strokeStyle=S.ink;x.stroke();x.fill()}
function stick(w,t,hot=1,broke=0){const x=S.x,e=broke?[lp(w[0],t[0],.4),lp(w[1],t[1],.4)]:t,b=[w[0]-(t[0]-w[0])*.22,w[1]-(t[1]-w[1])*.22];x.lineCap='round';for(const[c,l]of[[S.ink,18],[C('#7a3b22'),11],[C('#c4713a'),4]]){x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.moveTo(...b);x.lineTo(...e);x.stroke()}if(!broke){x.beginPath();x.arc(t[0],t[1],12,0,7);x.lineWidth=7;x.strokeStyle=S.ink;x.stroke();x.fillStyle=hot?'#ffd070':C('#e4542b');x.fill();if(hot)glow(t[0],t[1],70,'#ff7a1e',.55*hot)}}
function trail(f,t,key,col='#ff9a2e',n=14,wd=16){const p=[];for(let i=0;i<n;i++)p.push(f(t-i*.0085)[key]);const l=Math.hypot(p[0][0]-p[n-1][0],p[0][1]-p[n-1][1]);if(l<40)return;add(x=>{x.lineCap='round';for(let i=0;i<n-1;i++){const k=1-i/n;x.strokeStyle=rgba(col,.6*k*k);x.lineWidth=wd*2*k;x.beginPath();x.moveTo(...p[i]);x.lineTo(...p[i+1]);x.stroke();x.strokeStyle=rgba('#fff2c0',.8*k*k);x.lineWidth=wd*.6*k;x.stroke()}})}
// draw the drummer. f(t) -> joints; o: dir, e(expression), sticks 0 none /1 / 2 broken
function hero(pf,t,o={}){const x=S.x,dir=o.dir||1,st=o.st||HER,sc=o.sc||1,oy=o.y||0;x.save();x.translate(0,oy);x.scale(1,1);
 const br=1+.0*t,f=q=>{const p=pf(q).slice();p[2]+=1.1*sin(q*2.6);p[4]+=1.6*sin(q*2.6+1);p[6]+=1.6*sin(q*2.6+.5);return fk(p,dir)},J=f(t);
 if(sc!=1){x.translate(J.hip[0],0);x.scale(sc,sc);x.translate(-J.hip[0],0)}
 if(o.shadow!==0){x.fillStyle='rgba(6,4,20,.42)';x.beginPath();x.ellipse(J.hip[0],8-(oy||0),110,17,0,0,7);x.fill()}
 if(o.trail){trail(f,t,'t1');trail(f,t,'t2')}
 if(st.pony)pony(f,t,dir,1,st,o.wind??.5,o.fire||0);
 const sk=o.sticks??1,arm=(s,e,w,tp)=>{if(sk)stick(w,tp,sk==1?(o.hot??1):0,sk==2);limb(s,e,w,[14,11.5,9],C(st.skin),C(st.skin2),{bulge:3});limb([lp(e[0],w[0],.42),lp(e[1],w[1],.42)],[lp(e[0],w[0],.7),lp(e[1],w[1],.7)],w,[12.5,12,11],C(st.wrap),C(st.pant2),{ink:3});x.beginPath();x.arc(w[0]+(w[0]-e[0])*.10,w[1]+(w[1]-e[1])*.10,13,0,7);x.lineWidth=7;x.strokeStyle=S.ink;x.stroke();x.fillStyle=C(st.skin);x.fill();if(o.palm)glow(w[0],w[1],80,'#ff8a2e',o.palm)},
 leg=(h,k,ft)=>{const dx=ft[0]-k[0],dy=ft[1]-k[1],l=Math.hypot(dx,dy)||1,u=[dx/l,dy/l],toe=[ft[0]+dir*30*max(.25,u[1])+u[0]*16,ft[1]+4+abs(u[0])*6*Math.sign(u[1]||1)];limb([ft[0]-u[0]*18,ft[1]-u[1]*18],ft,toe,[11,12,8],C(st.wrap),C(st.pant2),{ink:4});limb(h,k,[lp(k[0],ft[0],.80),lp(k[1],ft[1],.80)],[27,29,20],C(st.pant),C(st.pant2),{bulge:4});const q=[lp(k[0],ft[0],.82),lp(k[1],ft[1],.82)];x.strokeStyle=C(st.sash);x.lineWidth=9;x.beginPath();x.moveTo(q[0]-u[1]*19,q[1]+u[0]*19);x.lineTo(q[0]+u[1]*19,q[1]-u[0]*19);x.stroke()};
 arm(J.s2,J.e2,J.w2,J.t2);leg([J.hip[0]+dir*8,J.hip[1]],J.k2,J.f2);leg([J.hip[0]-dir*8,J.hip[1]],J.k1,J.f1);
 // sash tails
 for(const o2 of[0,.05]){const p=[];for(let i=0;i<6;i++){const q=f(t-i*.03-o2);p.push([q.hip[0]-dir*(20+i*(7+18*(o.wind??.5))),q.hip[1]-14+i*20*(1-.6*(o.wind??.5))+6*sin(t*5-i+o2*30)*i/5])}x.lineCap='round';x.lineJoin='round';for(const[c,w]of[[S.ink,22],[C(o2?st.sash:st.sash2),14]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((v,i)=>x[i?'lineTo':'moveTo'](...v));x.stroke()}}
 x.save();x.translate(...J.hip);x.rotate(J.ta*D);x.scale(dir,1);
 shape([[-8,-108],[-11,-140],[13,-140],[12,-106]],C(st.skin2),4);
 const T=[[-31,6],[-27,-36],[-36,-86],[-27,-118],[0,-124],[28,-117],[37,-84],[28,-38],[30,6],[0,12]];shape(T,C(st.top),4);
 clipTo(T,x=>{x.fillStyle=C(st.vest);x.beginPath();x.moveTo(-60,-140);x.lineTo(-4,-140);x.quadraticCurveTo(12,-90,4,-10);x.lineTo(-60,10);x.fill();x.beginPath();x.moveTo(60,-140);x.lineTo(20,-140);x.quadraticCurveTo(30,-80,24,-10);x.lineTo(60,10);x.fill();x.fillStyle=C(st.vest2);x.beginPath();x.moveTo(-60,-60);x.quadraticCurveTo(-20,-62,-8,-10);x.lineTo(-60,10);x.fill();x.strokeStyle=C(st.gold);x.lineWidth=6;x.beginPath();x.moveTo(-4,-140);x.quadraticCurveTo(12,-90,4,-10);x.moveTo(20,-140);x.quadraticCurveTo(30,-80,24,-10);x.stroke();x.fillStyle=S.rim;x.globalAlpha=.6;x.fillRect(-40,-126,7,120);x.globalAlpha=1});
 shape([[-32,-20],[0,-14],[31,-20],[33,6],[0,14],[-34,8]],C(st.sash),4);x.fillStyle=C(st.sash2);x.fillRect(-26,-2,52,6);x.beginPath();x.arc(8,-4,9,0,7);x.fillStyle=C(st.gold);x.fill();x.lineWidth=3;x.strokeStyle=S.ink;x.stroke();
 x.restore();
 if(o.heart)glow(J.nk[0]+dir*8,J.nk[1]+34,150*o.heart,'#ff8a3a',.9*o.heart);
 head(J.hd[0],J.hd[1],.44,J.ha,dir,o.e,st,o.back);arm(J.s1,J.e1,J.w1,J.t1);x.restore();return J}
// ---------------- stone guardian
const cache={};
function stoneG(id,w,h,n=9,j=.13){return cache[id]||(cache[id]=(()=>{let s=0;for(const c of id)s=s*31+c.charCodeAt(0)|0;s=abs(s)%997;const o=[],i=[];for(let k=0;k<n;k++){const a=(k+.5*(hs(s+k)-.5))/n*2*PI,c=cos(a),q=sin(a),r=1/Math.pow(abs(c)**3.2+abs(q)**3.2,1/3.2)*(1-j*hs(s+k*3.7));o.push([c*w*r,q*h*r]);const m=.56+.14*hs(s+k*5.1);i.push([c*w*r*m-w*.05,q*h*r*m-h*.07])}const cr=[];for(let k=0;k<3;k++){const a=hs(s+k*9)*6.3;const p=[[cos(a)*w*.8,sin(a)*h*.8]];for(let z=1;z<5;z++)p.push([p[z-1][0]*.62+(hs(s+k*7+z)-.5)*w*.5,p[z-1][1]*.62+(hs(s+k*5+z*3)-.5)*h*.5]);cr.push(p)}return{o,i,cr,w,h,s}})())}
const ST={a:'#5fae97',hi:'#a9e6c6',lo:'#235a63',dk:'#123743',moss:'#6f8f3a'};
function stone(g,px,py,ang,sc,gl=.6,o={}){const x=S.x;x.save();x.translate(px,py);x.rotate(ang*D);x.scale(sc*(o.fx||1),sc);const n=g.o.length,r=-ang*D,lx=(S.light[0]*cos(r)-S.light[1]*sin(r))*(o.fx||1),ly=S.light[0]*sin(r)+S.light[1]*cos(r);
 x.beginPath();poly(g.o,x);x.lineWidth=(o.ink??6)*2;x.lineJoin='round';x.strokeStyle=S.ink;x.stroke();x.fillStyle=C(ST.a);x.fill();
 for(let k=0;k<n;k++){const a=g.o[k],b=g.o[(k+1)%n],c=g.i[(k+1)%n],d=g.i[k];const nx=b[1]-a[1],ny=a[0]-b[0],l=Math.hypot(nx,ny)||1,v=(nx*lx+ny*ly)/l;x.fillStyle=x.strokeStyle=C(v>.55?ST.hi:v>.05?'#7cc7a9':v>-.5?'#38808a':ST.lo);x.beginPath();poly([a,b,c,d],x);x.fill();x.lineWidth=1.2;x.stroke()}
 x.fillStyle=C(ST.a);x.beginPath();poly(g.i,x);x.fill();
 if(!o.nomoss){x.fillStyle=C(ST.moss);for(let k=0;k<n;k++){const a=g.o[k];if(a[1]<-g.h*.5&&hs(g.s+k*11)>.45){x.beginPath();x.ellipse(a[0]*.82,a[1]*.86,g.w*.24,g.h*.11,.2,0,7);x.fill()}}}
 if(gl>0){x.globalCompositeOperation='lighter';x.lineCap='round';x.lineJoin='round';for(const p of g.cr){for(const[w,a]of[[12,.18],[4,.9]]){x.strokeStyle=rgba('#b4ffdc',a*gl);x.lineWidth=w;x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0]*.9,q[1]*.9));x.stroke()}}x.globalCompositeOperation='source-over'}
 if(o.f)o.f(x);x.restore()}
const GP={stand:{x:0,j:0,t:4,h:0,a:-14,b:22,c:18,d:42,k:14,l:-6,m:-16,n:-20},wind:{t:-22,h:14,a:-86,b:30,c:62,d:96,k:30,l:-10,m:-34,n:-46},punch:{t:36,h:-14,a:84,b:88,c:-44,d:20,k:50,l:-8,m:-42,n:-60},
 up:{t:-6,h:8,a:150,b:196,c:140,d:190,k:20,l:-8,m:-24,n:-34},slam:{t:44,h:-6,a:58,b:22,c:64,d:28,k:52,l:-14,m:-40,n:-66},guard:{t:12,h:4,a:46,b:140,c:56,d:150,k:28,l:-12,m:-30,n:-44},
 rec:{t:-24,h:-14,a:-36,b:10,c:60,d:60,k:32,l:8,m:-10,n:-34},kneel:{t:14,h:18,a:30,b:16,c:46,d:62,k:92,l:-2,m:10,n:-88},upper:{t:-14,h:-10,a:128,b:168,c:-40,d:10,k:22,l:-10,m:-34,n:-48},open:{t:0,h:10,a:-58,b:-14,c:66,d:26,k:92,l:-2,m:10,n:-88}};
const GK=['x','j','t','h','a','b','c','d','k','l','m','n'],G=(n,o={})=>{const q={...GP.stand,...GP[n],...o};return GK.map(k=>q[k])};
function gfk(p,dir=1){const[X,j,t,h,a,b,c,d,k,l,m,n]=p,o=[0,0],k1=pt(o,158,k),f1=pt(k1,158,l),k2=pt(o,158,m),f2=pt(k2,158,n),g=max(f1[1]+44,f2[1]+44,k1[1]+70,k2[1]+70),hip=[0,-g-j],sh=v=>[v[0],v[1]+hip[1]],up=(l,a,s=0)=>[l*sin(a*D)+s*cos(a*D),hip[1]-l*cos(a*D)+s*sin(a*D)];
 const s1=up(262,t,-112),s2=up(258,t,104),e1=pt(s1,150,a),w1=pt(e1,168,b),e2=pt(s2,150,c),w2=pt(e2,168,d),ch=up(170,t),hd=[up(300,t)[0]+66*sin((t*.6+h)*D),up(300,t)[1]-62*cos((t*.6+h)*D)];
 const J={hip,k1:sh(k1),f1:sh(f1),k2:sh(k2),f2:sh(f2),s1,s2,e1,w1,e2,w2,ch,hd,h1:pt(w1,48,b),h2:pt(w2,48,d)};for(const i in J)J[i]=[X+dir*J[i][0],J[i][1]];J.t=t*dir;J.h=(t*.5+h)*dir;return J}
function ghead(px,py,sc,rot,dir,o={}){const smile=o.smile||0,ey=o.eye??1,gl=o.gl??.7;const x=S.x;x.save();x.translate(px,py);x.rotate(rot*D);x.scale(sc*dir,sc);const j=(o.jaw||0)*16;
 for(const[a,b,r]of[[-62,-96,-22],[-10,-116,0],[44,-98,20]])stone(stoneG('crown'+a,22,48,6,.25),a,b,r,1,gl*.5,{nomoss:1});
 stone(stoneG('jaw',74,40,8,.1),14,72+j,0,1,0,{nomoss:1});stone(stoneG('skull',98,86,10,.08),0,-10,0,1,gl*.45);
 stone(stoneG('browR',86,20,7,.14),14,-30+(o.browy||0),2+4*(1-smile),1,0,{nomoss:1});
 x.fillStyle='#071a22';for(const[a,w]of[[-14,24],[56,19]]){x.beginPath();x.ellipse(a,2,w+6,17,0,0,7);x.fill()}
 if(ey>0)for(const[a,w]of[[-14,24],[56,19]]){x.fillStyle='#eafff4';x.beginPath();if(smile>.4){x.lineWidth=11;x.strokeStyle='#eafff4';x.lineCap='round';x.moveTo(a-w*.7,7);x.quadraticCurveTo(a,-15,a+w*.7,7);x.stroke()}else{x.ellipse(a+3,3,w*.72,9*ey,.0,0,7);x.fill()}glow(a,2,72,'#8affd0',.8*ey)}
 x.lineCap='round';x.strokeStyle='#071a22';x.lineWidth=9;x.beginPath();x.moveTo(-20,56-smile*8);x.quadraticCurveTo(20,56+smile*26,60,50-smile*12);x.stroke();
 stone(stoneG('nose',13,24,6,.1),32,26,-6,1,0,{nomoss:1,ink:4});x.restore()}
// o.br(name) -> {x,y,r} offset for breaking apart; o.gl crack light; o.open chest opening
function giant(pf,t,o={}){const x=S.x,dir=o.dir||1,f=q=>{const p=pf(q).slice();p[2]+=.8*sin(q*1.7);p[4]+=1.2*sin(q*1.7+1);p[6]+=1.2*sin(q*1.7+.6);return gfk(p,dir)},J=f(t),gl=o.gl??.6,Z=[0,0,0],B=n=>(o.br&&o.br(n))||Z;
 if(o.shadow!==0){x.fillStyle='rgba(6,4,20,.45)';x.beginPath();x.ellipse(J.hip[0],12,280,32,0,0,7);x.fill()}
 const seg=(id,a,b,w,ex=0)=>{const q=B(id),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),g=stoneG(id,w,l*.5+ex,9);stone(g,(a[0]+b[0])/2+q[0],(a[1]+b[1])/2+q[1],Math.atan2(-dx,dy)/D+q[2],1,gl,{})},
 ball=(id,p,w,h,r=0,op)=>{const q=B(id);stone(stoneG(id,w,h,9),p[0]+q[0],p[1]+q[1],r+q[2],1,gl,op)},
 jo=(p,r=60)=>{if(!o.br)glow(p[0],p[1],r,'#5dffc0',.55*gl)};
 const Arm=(n,s,e,w,h)=>{jo(e,95);jo(w,80);seg('ua'+n,s,e,54,4);seg('fa'+n,e,w,64,2);ball('fi'+n,h,70,62,Math.atan2(-(h[0]-w[0]),h[1]-w[1])/D);ball('sh'+n,[s[0],s[1]-8],98,82,J.t+(n==1?-14:14)*dir);if(o.fist&&n==1)glow(h[0],h[1],260*o.fist,'#8affd8',o.fist)},
 Leg=(n,k,ft)=>{jo(k,95);ball('fo'+n,[ft[0]+dir*20,ft[1]+18],72,32);seg('sn'+n,k,ft,60,0);seg('th'+n,J.hip,k,72,4)};
 Arm(2,J.s2,J.e2,J.w2,J.h2);Leg(2,J.k2,J.f2);Leg(1,J.k1,J.f1);ball('pel',[J.hip[0],J.hip[1]-10],112,62,J.t*.4);jo([lp(J.hip[0],J.ch[0],.45),lp(J.hip[1],J.ch[1],.45)],170);ball('bel',[lp(J.hip[0],J.ch[0],.42),lp(J.hip[1],J.ch[1],.42)],104,62,J.t*.8);
 const q=B('chest'),op=o.open||0;if(op){glow(J.ch[0],J.ch[1]-10,330,'#ffd88a',op);o.inside&&o.inside(J.ch[0],J.ch[1]-10,op)}
 if(!op)stone(stoneG('chest',172,132,11,.10),J.ch[0]+q[0],J.ch[1]-12+q[1],J.t+q[2],1,gl,{fx:dir,f:x=>{x.save();x.globalCompositeOperation='lighter';for(const[w,a]of[[1.35,.15],[1.12,.3],[1,.95]]){x.fillStyle=rgba('#d8fff0',a*max(.25,gl));x.beginPath();x.arc(24,-6,46*w,.62,5.66);x.arc(24+24,-6,37/w,5.35,.93,true);x.fill()}x.restore()}});
 else{for(const s of[-1,1])stone(stoneG('half'+s,92,132,9,.10),J.ch[0]+s*(92+op*92),J.ch[1]-12,J.t+s*op*10,1,gl)}
 {const q=B('head');ghead(J.hd[0]+q[0],J.hd[1]+q[1],.86,J.h+q[2],dir,{gl,...(o.e||{})})}
 Arm(1,J.s1,J.e1,J.w1,J.h1);return J}
function drum(px,py,s,ang=0,gl=0){const x=S.x;x.save();x.translate(px,py);x.rotate(ang*D);x.scale(s,s);const B=[[-78,-62],[-98,0],[-78,62],[78,62],[98,0],[78,-62]];shape(B,C('#a8322a'),5,.55);clipTo(B,x=>{x.fillStyle=C('#6d1c2a');x.fillRect(-120,18,240,60);x.fillStyle=C('#e0684a');x.fillRect(-120,-50,240,14);x.strokeStyle=C('#f0b43c');x.lineWidth=5;x.beginPath();for(let i=-4;i<5;i++){x.moveTo(i*24-12,-62);x.lineTo(i*26,62);x.lineTo(i*24+12,-62)}x.stroke()},.55);
 for(const y of[62,-62]){x.beginPath();x.ellipse(0,y,80,y<0?22:20,0,0,7);x.lineWidth=10;x.strokeStyle=S.ink;x.stroke();x.fillStyle=C(y<0?'#fbeecb':'#c79a3a');if(y<0||1)x.fill();if(y>0){x.fillStyle=C('#6d1c2a');x.beginPath();x.ellipse(0,y-9,78,19,0,0,7);x.fill()}else{x.lineWidth=5;x.strokeStyle=C('#f0b43c');x.stroke();x.fillStyle=C('#3a2430');x.beginPath();x.ellipse(0,y,28,8,0,0,7);x.fill()}}x.restore();if(gl)glow(px,py,260*s,'#ffcf70',gl)}
module.exports={P,G,fk,gfk,hero,giant,head,ghead,drum,stone,stoneG,stick,trail,HER,KRU,ST};
