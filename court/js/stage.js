'use strict';
/* 법정 무대와 카메라 */
const FLOOR=-1.62;
/* 다각형 판을 쌓아 만든 법정. 전부 한 덩어리로 합침 */
function buildRoom(){const g=grp(),W='#8e4a57',W2='#a95d66',WD='#6f3547',GD='#f1c75b',WL='#f6e3e4',WL2='#ecccd3',O={f:.9,spec:.03};
 const B=(w,h,d,x,y,z,c,b=.03,ry=0)=>g.add(at(mesh(box(w,h,d,b),c,O),x,y,z,0,ry,0));
 /* 바닥과 벽 */
 const pl=['#e2b08f','#d9a582','#e7b897','#d6a07c'];for(let i=0;i<22;i++)B(1.02,.1,26,-10.7+i*1.02,FLOOR-.06,5,pl[(i*7)%4],0);
 B(4.6,.03,19,0,FLOOR+.01,7.6,'#d3577a',0);B(4.2,.04,19,0,FLOOR+.014,7.6,'#e2708f',0);
 B(24,11,.3,0,3.6,-6.6,WL,0);[-1,1].forEach(q=>{g.add(at(mesh(box(14,11,.3,0),WL2,O),q*10.4,3.6,0,0,Math.PI/2,0))});
 B(24,1.9,.2,0,FLOOR+.95,-6.35,W2,.02);B(24,.16,.34,0,FLOOR+1.95,-6.3,GD,.02);for(let i=0;i<15;i++)B(1.15,1.3,.1,-9.8+i*1.4,FLOOR+.95,-6.2,W,.03);
 /* 창문 */
 [-7.4,-4.9,4.9,7.4].forEach(x=>{const arch=(w,h)=>{const p=[[-w/2,0],[w/2,0],[w/2,h]];for(let i=1;i<8;i++){const a=i/8*Math.PI;p.push([Math.cos(a)*w/2,h+Math.sin(a)*w/2])}p.push([-w/2,h]);return p};
  g.add(at(mesh(ext(arch(1.75,3.1),.16,.03),'#fffaf3',O),x,1.2,-6.4));g.add(at(mesh(ext(arch(1.45,3.0),.1,0),'#a9d8f5',{glow:.75}),x,1.35,-6.33));g.add(at(mesh(ext(arch(1.45,.6),.1,0),'#d9f0fb',{glow:.75}),x,1.35,-6.32));B(.09,3.7,.1,x,3.15,-6.24,'#fffaf3',0);B(1.45,.09,.1,x,2.9,-6.24,'#fffaf3',0);
  [-1,1].forEach(q=>g.add(at(mesh(tube([[2.3,.2,.12],[1,.3,.16],[-.6,.17,.12],[-1,.24,.14],[-2.1,.34,.16]],7),'#c84a6c',O),x+q*1.05,3.1,-6.15)));B(2.7,.4,.3,x,5.35,-6.15,'#b23c5e',.05)});
 /* 가운데 문장: 하트가 든 저울 */
 g.add(at(mesh(ext(ngon(16,1.28,1.28),.14,.05),GD,O),0,5.5,-6.35));g.add(at(mesh(ext(ngon(16,1.08,1.08),.16,.03),'#fff3dc',O),0,5.5,-6.3));B(.09,1.25,.12,0,5.45,-6.14,WD,.01);B(1.35,.09,.12,0,5.98,-6.12,WD,.01);B(.6,.1,.14,0,4.85,-6.12,WD,.01);
 [-.62,.62].forEach((x,i)=>{g.add(at(mesh(ext([[-.26,0],[.26,0],[.16,-.14],[-.16,-.14]],.12,.02),WD,O),x,5.42,-6.1));B(.03,.5,.05,x,5.7,-6.1,WD,0);g.add(at(mesh(ext(HEART,.12,.04),i?'#ff7d9c':'#7fb2ee',{spec:.2}),x,5.62,-6.02,0,0,0,.4))});
 /* 위원석 */
 B(8.6,2.5,.4,0,FLOOR+1.25,-3.35,W,.05);B(8.9,.2,1.0,0,FLOOR+2.55,-3.5,WD,.05);B(8.7,.09,.46,0,FLOOR+2.38,-3.33,GD,.02);B(8.9,.3,.6,0,FLOOR+.15,-3.3,WD,.04);
 for(let i=0;i<6;i++){B(1.12,1.55,.1,-3.35+i*1.34,FLOOR+1.28,-3.1,W2,.03);B(.86,1.25,.08,-3.35+i*1.34,FLOOR+1.28,-3.04,W,.02)}
 [-4.3,4.3].forEach(x=>B(.4,2.5,3,x,FLOOR+1.25,-4.9,W,.05));B(8.2,1.5,2.6,0,FLOOR+.6,-5.1,WD,0);
 [-2.7,0,2.7].forEach((x,i)=>{const h=i==1?1:.0;B(1.9,2.5+h,.3,x,1.6+h/2,-5.75,i==1?'#7a3b4c':W,.08);B(1.55,2.1+h,.12,x,1.6+h/2,-5.55,'#c84a6c',.06);if(h)g.add(at(mesh(ext(ngon(10,.32,.14),.1,.03),GD,{spec:.3}),x,3.72,-5.45));B(1.1,.34,.08,x,FLOOR+2.82,-3.12,'#fff3dc',.02)});
 /* 검사, 변호인 책상 */
 [-1,1].forEach(q=>{const x=q*5.6,z=-.55;B(2.5,.15,1.0,x,-1.12,z+.95,WD,.04);B(2.3,.5,.12,x,-1.39,z+1.3,q<0?'#7d3d63':'#3f6b7d',.03);[-1,1].forEach(e=>B(.14,.5,.8,x+e*1.1,-1.38,z+.95,W,.02));[0,1,2].forEach(i=>B(.62-i*.05,.09,.46,x-q*.72,-1.0+i*.1,z+.95,['#f5e9d8','#f4a8b8','#a9d3f0'][i],.01,.15*i-.1))});
 /* 방청석: 만두 같은 방청객 */
 const aud=[];[-1,1].forEach(q=>{const a=grp();for(let i=0;i<4;i++){const x=q*(8.6-(i%2)*1.35),z=-3.9+(i>>1)*1.75,c=['#ffd9b8','#c9e3f7','#f7c6d6','#dcd0f5','#cfe8c6','#fff0b8','#f5cfc0','#e2e2ea'][i+(q>0?4:0)],y=FLOOR+.75;
  a.add(at(mesh(blob(.52,.46,.48,12,7),c,{f:.3}),x,y,z));const e=(i+(q>0?1:0))%4;[-1,1].forEach(k=>a.add(e==0?at(mesh(blob(.1,.28,.07,7,4),c,O),x+k*.2,y+.55,z,0,0,-k*.12):e==1?at(mesh(ext([[-.14,0],[.14,0],[0,.27]],.08,.02),c,O),x+k*.27,y+.34,z,0,0,-k*.35):e==2?at(mesh(blob(.13,.13,.08,8,4),c,O),x+k*.32,y+.36,z):at(mesh(blob(.1,.22,.08,7,4),shade(c,-.25),O),x+k*.44,y+.12,z,0,0,k*.35)));
  [-1,1].forEach(k=>{a.add(at(mesh(blob(.045,.06,.03,7,4),DK,{glow:.6}),x-q*.1+k*.15,y+.04,z+.45));a.add(at(mesh(blob(.07,.04,.02,7,3),'#ff9fb0',{glow:.5}),x-q*.1+k*.29,y-.08,z+.41))});a.add(at(mesh(blob(.035,.022,.02,6,3),DK,{glow:.6}),x-q*.1,y-.06,z+.48))}
  fuse(a,[],1);aud.push(a);for(let r=0;r<2;r++){B(3.4,.5,.16,q*8.2,FLOOR+.3,-3.35+r*1.75,W2,.04)}});
 fuse(g,[],.5);const out=grp(g,...aud);
 /* 당사자 연단 두 개, 증인석 */
 const pod=(c,c2)=>{const p=grp(),b=(w,h,d,x,y,z,k,r=.03)=>p.add(at(mesh(box(w,h,d,r),k,O),x,y,z));b(1.5,.34,.42,0,FLOOR+.18,0,c,.05);b(1.72,.09,.6,0,FLOOR+.4,-.02,c2,.04);b(1.6,.07,.5,0,FLOOR+.04,0,c2,.03);p.add(at(mesh(ext(HEART,.05,.02),GD,{spec:.3}),0,FLOOR+.21,.26,0,0,0,.22));fuse(p,[],.5);return p};
 const pods=[pod('#5b6fa8','#445488'),pod('#d5698a','#b34c6e')],stand=pod('#a5764a','#80562f');out.add(...pods,stand);
 /* 증거 화면 */
 const cv=document.createElement('canvas');cv.width=1024;cv.height=640;const tx=new T.CanvasTexture(cv);tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;const scr=grp(),fr=grp(at(mesh(box(6.7,4.3,.16,.05),'#4b2c46',O),0,0,-.1),at(mesh(box(7.1,.3,.4,.05),GD,O),0,2.3,-.05));fuse(fr,[],1);
 const pm=at(new T.Mesh(new T.PlaneGeometry(6.4,4),new T.MeshBasicMaterial({map:tx})),0,0,.1);scr.add(fr,pm);scr.position.set(0,9.4,-2.4);out.add(scr);
 return{g:out,aud,pods,stand,scr,cv,tx}}

/* 그리기: 그림자 → 장면 → 외곽선 */
function CourtView(canvas){const r=new T.WebGLRenderer({canvas,antialias:false,alpha:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});r.outputColorSpace=T.LinearSRGBColorSpace;
 const SZ=1536,sR=new T.WebGLRenderTarget(SZ,SZ,{depthTexture:new T.DepthTexture(SZ,SZ,T.UnsignedIntType)});sR.depthTexture.minFilter=sR.depthTexture.magFilter=T.NearestFilter;
 const rt=new T.WebGLRenderTarget(4,4,{samples:4,magFilter:T.LinearFilter,minFilter:T.LinearFilter}),om=new T.MeshBasicMaterial({side:T.DoubleSide}),lc=new T.OrthographicCamera(-6,6,6,-6,.1,26);
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,blending:T.NoBlending,uniforms:{t:{value:rt.texture},px:{value:new T.Vector2},w:{value:1},c:{value:new T.Color('#3a2438')},vg:{value:0},gray:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float w,vg,gray;uniform vec3 c;float A(vec2 p){return smoothstep(.66,.98,texture2D(t,p).a);}void main(){vec4 s=texture2D(t,u);float m=A(u),a=0.;for(int i=0;i<12;i++){float g=float(i)*.5236;a=max(a,A(u+vec2(cos(g),sin(g))*px*w));}vec3 k=mix(s.rgb,c,a*(1.-m)*.9);k=mix(k,vec3(dot(k,vec3(.3,.59,.11)))*vec3(.95,1.05,.98),gray);k*=1.-vg*smoothstep(.25,.95,length(u-.5)*1.3);gl_FragColor=vec4(k,1.);}'}));
 q.frustumCulled=false;const sc=new T.Scene,qs=new T.Scene,cam=new T.PerspectiveCamera(24,1,1,80),oc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(q);let ratio=1,W=2,H=2;
 return{r,sc,cam,q,get ratio(){return ratio},size(w,h,k){W=w;H=h;ratio=k;const a=Math.max(8,Math.round(w*k)),b=Math.max(8,Math.round(h*k));r.setSize(a,b,false);rt.setSize(a,b)},
  /* c = {x,y,z 바라보는 점, h 보일 높이, w 보일 너비, yaw, pit}, pad = 위아래로 가리는 px */
  draw(c,pt=0,pb=0,pr=0){const a=W/H,fh=(H-pt-pb)/H,hh=Math.max(c.h/fh,c.w/a/((W-pr)/W)),d=hh/2/Math.tan(12*R);cam.aspect=a;cam.position.set(c.x+Math.sin(c.yaw)*Math.cos(c.pit)*d,c.y+Math.sin(c.pit)*d,c.z+Math.cos(c.yaw)*Math.cos(c.pit)*d);cam.lookAt(c.x,c.y,c.z);cam.rotateZ(c.roll||0);cam.setViewOffset(W,H,pr/2,(pb-pt)/2,W,H);cam.updateMatrixWorld();
   LD.set(-.42,.8,.95).normalize();lc.position.copy(LD).multiplyScalar(13).add(V(c.x*.8,.4,Math.min(0,c.z*.8)));lc.lookAt(c.x*.8,.4,Math.min(0,c.z*.8));lc.updateMatrixWorld();sh.mat.value.multiplyMatrices(lc.projectionMatrix,lc.matrixWorldInverse);
   sh.map.value=null;sc.overrideMaterial=om;r.setRenderTarget(sR);r.setClearColor(0,0);r.clear();r.render(sc,lc);sc.overrideMaterial=null;sh.map.value=sR.depthTexture;
   r.setClearColor(c.bg||'#f6e3e4',.5);r.setRenderTarget(rt);r.clear();r.render(sc,cam);r.setRenderTarget(null);const u=q.material.uniforms;u.px.value.set(1/(W*ratio),1/(H*ratio));u.w.value=Math.max(1,1.35*ratio);r.render(qs,oc)}}}
