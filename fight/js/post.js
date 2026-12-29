'use strict';
// ---------------------------------------------------------------- post.js
// HDR picture pipeline: bloom, shockwave distortion, speed blur, colour grade. Falls back to direct drawing.
const hot = (c, k = 3) => new THREE.Color(c).convertSRGBToLinear().multiplyScalar(k);
class Post {
  constructor(ren) {
    this.ren = ren; const e = ren.extensions; this.ok = ren.capabilities.isWebGL2 && !!(e.get('EXT_color_buffer_float') || e.get('EXT_color_buffer_half_float')); this.shocks = []; this.ca = 0; this.blur = 0; this.ink = 0; this.cut = 0; this.cutA = .5; this.t = 0; if (!this.ok) return;
    this.sc = new THREE.Scene(); this.cam = new THREE.Camera(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc.add(this.q);
    const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;' + f });
    this.dn = M({ t: { value: null }, p: { value: new THREE.Vector2() }, th: { value: 0 } }, `uniform sampler2D t;uniform vec2 p;uniform float th;vec3 g(vec2 o){vec3 c=min(texture2D(t,u+o*p).rgb,vec3(24.));if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.6,m);}return c;}void main(){gl_FragColor=vec4((g(vec2(0.))*2.+g(vec2(1.))+g(vec2(-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.)))/6.,1.);}`);
    this.up = M({ t: { value: null }, b: { value: null }, p: { value: new THREE.Vector2() } }, `uniform sampler2D t,b;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=2.*(texture2D(t,u+vec2(p.x,0.)).rgb+texture2D(t,u-vec2(p.x,0.)).rgb+texture2D(t,u+vec2(0.,p.y)).rgb+texture2D(t,u-vec2(0.,p.y)).rgb);c+=texture2D(t,u+p).rgb+texture2D(t,u-p).rgb+texture2D(t,u+vec2(p.x,-p.y)).rgb+texture2D(t,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(texture2D(b,u).rgb+c/16.*.85,1.);}`);
    this.cu = { t: { value: null }, b: { value: null }, s: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, as: { value: 1 }, ca: { value: 0 }, bl: { value: 0 }, c: { value: new THREE.Vector2(.5, .5) }, ink: { value: 0 }, ik: { value: new THREE.Color() }, tm: { value: 0 }, imp: { value: 0 }, bm: { value: .11 }, sp: { value: 0 }, px: { value: new THREE.Vector2(1, 1) }, cu: { value: new THREE.Vector2() }, sh: { value: new THREE.Color(1, 1, 1) } };
    this.co = M(this.cu, `uniform sampler2D t,b;uniform vec4 s[4];uniform float as,ca,bl,ink,tm,imp,bm,sp;uniform vec2 px;uniform vec2 c,cu;uniform vec3 ik,sh;
      float h(float n){return fract(sin(n)*43758.55);}
      vec3 ac(vec3 v){v*=.72;return clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);}
      void main(){vec2 q=u;for(int i=0;i<4;i++){vec2 d=(u-s[i].xy)*vec2(as,1.);float l=length(d),w=exp(-pow((l-s[i].z)*17.,2.))*s[i].w;q-=d/(l+.001)*w*vec2(1./as,1.);}
      float ln=0.;if(cu.y>.0005){vec2 dr=vec2(cos(cu.x),sin(cu.x)),z=(u-vec2(.5,.52))*vec2(as,1.);float sd=dot(z,vec2(-dr.y,dr.x));q+=sign(sd)*dr*cu.y*vec2(1./as,1.);ln=exp(-abs(sd)*(26./(cu.y*9.+.12)))*min(1.,cu.y*14.);}vec2 d=q-c;vec3 k;float a=ca*.011+.0008;k.r=texture2D(t,q-d*a).r;k.g=texture2D(t,q).g;k.b=texture2D(t,q+d*a).b;
      if(bl>.01){vec3 z=k;for(int i=1;i<8;i++)z+=min(texture2D(t,q-d*float(i)*.012*bl).rgb,vec3(4.));k=mix(k,z/8.,smoothstep(.05,.4,length(d)));}
      if(ink>.01){float an=atan(d.y,d.x*as),r=length(d*vec2(as,1.));float n=h(floor(an*46.)+floor(tm*18.)*7.);k=mix(k,k*.3+ik*.12,ink*smoothstep(.2,.75,r));k+=ik*2.2*ink*step(.72,n)*smoothstep(.34+.3*h(n*91.),.95,r)*.6;}
      if(sp>0.){vec3 a4=min(texture2D(t,q+vec2(px.x,0.)).rgb,vec3(2.))+min(texture2D(t,q-vec2(px.x,0.)).rgb,vec3(2.))+min(texture2D(t,q+vec2(0.,px.y)).rgb,vec3(2.))+min(texture2D(t,q-vec2(0.,px.y)).rgb,vec3(2.));k=max(k*.5,k+(min(k,vec3(2.))-a4*.25)*sp);}k+=texture2D(b,q).rgb*bm+(ik+.5)*ln*5.;float m=max(k.r,max(k.g,k.b))+1e-4;vec3 hp=k/m*ac(vec3(m)).r;k=mix(ac(k),hp,.5);k=mix(k,k*k*(3.-2.*k),.5);k=max(mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,1.16),0.);k=mix(k*sh,k,smoothstep(0.,.55,k.g));
      if(imp>.5){float L=smoothstep(.2,.26,dot(k,vec3(.35,.5,.15)));L=imp>1.5?1.-L:L;k=mix(ik*.015,vec3(1.,.98,.94),L);}vec2 v=u-.5;k*=1.-dot(v,v)*.72;k=mix(12.92*k,1.055*pow(max(k,vec3(.0031)),vec3(.41667))-.055,step(.0031308,k));k+=(h(dot(u,vec2(12.9,78.2))+tm)-.5)*.018;gl_FragColor=vec4(k,1.);}`);
  }
  size(w, h, ms) {
    if (!this.ok) return; if (this.rt) { this.rt.dispose(); this.d.forEach(r => r.dispose()); this.o.forEach(r => r.dispose()); }
    const o = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, stencilBuffer: false }, od = Object.assign({ depthBuffer: false }, o), os = Object.assign({}, o, { stencilBuffer: true }); // stencil on: three r128 then stores 24-bit depth in place of 16
    this.rt = ms ? new THREE.WebGLMultisampleRenderTarget(w, h, os) : new THREE.WebGLRenderTarget(w, h, os); this.d = []; this.o = []; for (let i = 1; i <= 5; i++) { const a = Math.max(2, w >> i), b = Math.max(2, h >> i); this.d.push(new THREE.WebGLRenderTarget(a, b, od)); this.o.push(new THREE.WebGLRenderTarget(a, b, od)); }
    if (!this.tested) { this.tested = 1; this.ren.setRenderTarget(this.rt); const g = this.ren.getContext(); this.ok = g.checkFramebufferStatus(g.FRAMEBUFFER) === g.FRAMEBUFFER_COMPLETE; this.ren.setRenderTarget(null); }
  }
  pass(m, rt) { this.q.material = m; this.ren.setRenderTarget(rt); this.ren.render(this.sc, this.cam); }
  shock(x, y, pow = .03, sp = .02, z = 0) { this.shocks.push({ x, y, z, r: .01, w: pow, sp }); if (this.shocks.length > 4) this.shocks.shift(); }
  render(scene, cam, dt, focus) {
    const R = this.ren; this.t += dt; const f = dt * 60; this.shocks = this.shocks.filter(s => (s.r += s.sp * f, s.w *= Math.pow(.93, f), s.w > .0006)); this.ca *= Math.exp(-8 * dt); this.blur *= Math.exp(-9 * dt); if (!this.ok) { R.render(scene, cam); return; }
    const sm = R.shadowMap.autoUpdate; R.setRenderTarget(this.rt); R.render(scene, cam); R.shadowMap.autoUpdate = false; let src = this.rt, n = this.d.length; const D = this.dn.uniforms, U = this.up.uniforms;
    for (let i = 0; i < n; i++) { D.t.value = src.texture; D.p.value.set(1 / src.width, 1 / src.height); D.th.value = i ? 0 : 1.25; this.pass(this.dn, this.d[i]); src = this.d[i]; }
    for (let i = n - 2; i >= 0; i--) { U.t.value = src.texture; U.b.value = this.d[i].texture; U.p.value.set(1 / src.width, 1 / src.height); this.pass(this.up, this.o[i]); src = this.o[i]; }
    const c = this.cu, v = new V3(), pj = (x, y, z = 0) => { v.set(x, y, z).project(cam); return [v.x * .5 + .5, v.y * .5 + .5]; }; for (let i = 0; i < 4; i++) { const s = this.shocks[i]; if (s) { const p = pj(s.x, s.y, s.z); c.s.value[i].set(p[0], p[1], s.r, s.w); } else c.s.value[i].set(0, 0, 9, 0); }
    const p = focus ? pj(focus.x, focus.y, focus.z) : [.5, .5]; c.c.value.set(p[0], p[1]); c.t.value = this.rt.texture; c.b.value = src.texture; c.as.value = cam.aspect; c.px.value.set(1 / this.rt.width, 1 / this.rt.height); c.ca.value = this.ca; c.bl.value = this.blur; c.ink.value = this.ink; c.cu.value.set(this.cutA, this.cut); this.cut *= Math.exp(-3.2 * dt); if (this.cut < .002) this.cut = 0; c.tm.value = this.t % 60; if (this.pre) this.pre(); this.pass(this.co, null); R.shadowMap.autoUpdate = sm;
  }
}
// glowing energy surface: bright rim, moving veins
function energy(col, k = 2.4, solid = 0) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { c: { value: hot(col, k) }, o: { value: 1 }, t: { value: 0 }, s: { value: solid } }, vertexShader: 'varying vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}', fragmentShader: `varying vec3 n,v,p;uniform vec3 c;uniform float o,t,s;float h(vec3 q){q=fract(q*.3183+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}float w(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){float d=clamp(abs(dot(normalize(n),normalize(v))),0.,1.),e=mix(pow(1.-d,2.2),pow(d,1.6),s);vec3 q=p*mix(5.,3.,s)+vec3(0.,-t*9.,t*2.);float a=w(q),b=pow(1.-abs(2.*w(q*1.9+a)-1.),5.);float z=(e*(.5+a)+b*.5*(e+.15))*o;gl_FragColor=vec4(c*z,clamp(z*.8,0.,.85));}` });
}
