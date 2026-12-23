'use strict';
/* 3D 화면: 조명, 그림자, 외곽선, 카메라, 배경 */
const om=new T.MeshBasicMaterial({side:T.DoubleSide}),lc=new T.OrthographicCamera(-2.6,2.6,2.6,-2.6,.1,12);
function setLight(k,big){const Q=big?4.3:2.7;if(lc.right!=Q){lc.left=lc.bottom=-Q;lc.right=lc.top=Q;lc.updateProjectionMatrix()}const cy=big?.9:.1;LD.set(-.42,.72,.95).normalize().applyAxisAngle(V(0,1,0),(k||0)*1.2);lc.position.copy(LD).multiplyScalar(6).add(V(0,cy,0));lc.lookAt(0,cy,0);lc.updateMatrixWorld();sh.mat.value.multiplyMatrices(lc.projectionMatrix,lc.matrixWorldInverse)}
function Stage(canvas){const r=new T.WebGLRenderer({canvas,alpha:true,antialias:false,preserveDrawingBuffer:true});r.outputColorSpace=T.LinearSRGBColorSpace;r.setClearColor(0,0);
 const SZ=1024,sR=new T.WebGLRenderTarget(SZ,SZ,{depthTexture:new T.DepthTexture(SZ,SZ,T.UnsignedIntType)});sR.depthTexture.minFilter=sR.depthTexture.magFilter=T.NearestFilter;
 const rt=new T.WebGLRenderTarget(4,4,{samples:4,magFilter:T.NearestFilter,minFilter:T.NearestFilter});
 const gg=new T.PlaneGeometry(11,11);gg.rotateX(-Math.PI/2);
 const ground=new T.Mesh(gg,new T.ShaderMaterial({depthWrite:false,blending:T.NoBlending,uniforms:{lm:sh.mat,sm:sh.map,f1:{value:new T.Vector3},f2:{value:new T.Vector3(0,0,9)}},
  vertexShader:'varying vec2 q;varying vec4 vS;uniform mat4 lm;void main(){q=position.xz;vec4 w=modelMatrix*vec4(position,1.);vS=lm*w;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'precision highp float;varying vec2 q;varying vec4 vS;uniform sampler2D sm;uniform vec3 f1,f2;float B(vec3 f){return max(0.,.34-f.z*.4)*exp(-pow(length((q-f.xy)*vec2(1.,1.3))/.55,2.));}void main(){vec3 p=vS.xyz/vS.w*.5+.5;float s=0.;for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++)s+=step(p.z-.004,texture2D(sm,p.xy+vec2(float(i),float(j))*.0035).r);s=1.-s/49.;float l=length(q),a=max(s*.26*(1.-smoothstep(2.2,4.,l)),max(B(f1),B(f2)));gl_FragColor=vec4(vec3(.36,.2,.42)*a,a);}'}));
 ground.position.y=-1.625;ground.renderOrder=-1;
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,blending:T.NoBlending,uniforms:{t:{value:rt.texture},px:{value:new T.Vector2},w:{value:0},c:{value:new T.Color}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float w;uniform vec3 c;float A(vec2 p){return smoothstep(.62,1.,texture2D(t,p).a);}void main(){vec4 s=texture2D(t,u);float m=A(u),a=0.;if(w>0.)for(int i=0;i<16;i++){float g=float(i)*.3927;vec2 d=vec2(cos(g),sin(g));a=max(a,max(A(u+d*px*w),A(u+d*px*w*.5)));}gl_FragColor=mix(s,vec4(c,1.),a*(1.-m));}'}));
 q.frustumCulled=false;const sc=new T.Scene,qs=new T.Scene,cam=new T.PerspectiveCamera(20,1,.5,90),oc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(q);sc.add(ground);
 /* v = {y 중심높이, h 보이는 높이, w 보이는 너비, lw 외곽선 비율, k 도트 배율}, pit = 위아래 각도 */
 return{r,cam,canvas,draw(g,W,H,v,s,pit=.04,floor=true){const k=[1,2,4][s.dot]*(v.k||1),a=Math.max(8,Math.round(W/k)),b=Math.max(8,Math.round(H/k));
  if(canvas.width!=a||canvas.height!=b)r.setSize(a,b,false);const sm=s.dot?0:4;if(rt.samples!=sm){rt.dispose();rt.samples=sm}if(rt.width!=a||rt.height!=b)rt.setSize(a,b);
  cam.aspect=a/b;const hh=Math.max(v.h,v.w/cam.aspect),d=hh/2/Math.tan(10*R);cam.position.set(v.x||0,v.y+Math.sin(pit)*d,Math.cos(pit)*d);cam.lookAt(v.x||0,v.y,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  setLight(s.light,g.userData.duo);sh.on.value=s.shadow?0:1;sc.add(g);ground.visible=false;sh.map.value=null;sc.overrideMaterial=om;r.setRenderTarget(sR);r.clear();r.render(sc,lc);sc.overrideMaterial=null;sh.map.value=sR.depthTexture;
  ground.visible=floor&&!s.shadow&&pit>-.03;{const u=ground.material.uniforms,c=Math.cos(g.rotation.y),n=Math.sin(g.rotation.y),F=g.userData.duo?g.userData.duo.map(o=>[o.position.x,o.position.z,Math.max(0,o.position.y-1.62*(o.userData.sz-1))]):[[0,0,Math.max(0,g.position.y-1.62*(g.userData.sz-1))]];
   [u.f1,u.f2].forEach((f,i)=>F[i]?f.value.set(F[i][0]*c+F[i][1]*n,F[i][1]*c-F[i][0]*n,F[i][2]):f.value.set(0,0,9))}r.setRenderTarget(rt);r.clear();r.render(sc,cam);r.setRenderTarget(null);sc.remove(g);
  const u=q.material.uniforms;u.px.value.set(1/a,1/b);u.w.value=s.line==0?0:s.line==1?Math.max(1,b/v.lw):Math.max(2,b/v.lw*2.8);u.c.value.set(s.line==2?'#ffffff':'#3a2438');r.clear();r.render(qs,oc)}}}
const tall=s=>{const d=s.deco;return d.rabbit?1.0:d.witch||d.xtree?1.15:d.elf||d.snowhat||d.gifttop?.75:d.antler?.95:d.santa||d.halo?.8:d.crown||d.beanie||d.horn||d.egg||d.straw||d.fox?.55:d.bigbow||d.officer||d.cat||d.nurse||s.aho||[6,7].includes(s.tie)?.42:.05};
const VIEW={full:(u,s)=>{const t=1.6+tall(s)+(u.jump?.3:0),b=u.y0<-.05?1.85:1.62;return{y:(t-b)/2,h:t+b+.25,w:s.deco.straw||s.deco.witch?4.7:[3,4,9,10].includes(s.tie)||s.emo?5.2:4.1,lw:520}},head:(u,s)=>{const t=1.52+tall(s);return{y:(t-1.1)/2+u.y0,h:t+1.1,w:3.8,lw:420}},face:u=>({y:-.36+u.y0,h:1.5,w:2.5,lw:240}),mouth:u=>({y:-.52+u.y0,h:.8,w:.95,lw:200}),body:u=>({y:-1.24+u.y0,h:1.3,w:1.72,lw:240}),wide:(u,s)=>{const t=1.52+tall(s);return{y:(t-1.62)/2,h:t+1.72,w:3.9,lw:420}}};

/* ───────── 배경 ───────── */
const BG=[{n:'폴리곤'},{n:'단색'},{n:'체크'},{n:'망점'},{n:'햇살'},{n:'눈 오는 밤'},{n:'투명'}];
function drawBg(c,W,H,s){c.clearRect(0,0,W,H);const k=s.cBg;if(s.bg==6)return;c.fillStyle=k;c.fillRect(0,0,W,H);let q=7;const rnd=()=>(q=q*16807%2147483647)/2147483647,S=Math.min(W,H);if(s.bg>6&&BG[s.bg])return BG[s.bg].d(c,W,H,S,k,rnd);
 if(s.bg==0){const n=Math.ceil(W/S*6)+1,m=Math.ceil(H/S*6)+1,p=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)p.push([(i+(rnd()-.5)*.75-.2)*S/6,(j+(rnd()-.5)*.75-.2)*S/6]);
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=p[j*(n+1)+i],b=p[j*(n+1)+i+1],d=p[(j+1)*(n+1)+i],e=p[(j+1)*(n+1)+i+1];[[a,b,d],[b,e,d]].forEach(t=>{const v=(1-j/m)*.3+rnd()*.2-.12,f=v>0?shade(k,v):shade(k,v*.5);P(c,t,0,f,1);P(c,t,1,f,1)})}}
 if(s.bg==2){const z=S/8;c.fillStyle=shade(k,.4);for(let j=0;j*z<H;j++)for(let i=0;i*z<W;i++)if((i+j)%2)c.fillRect(i*z,j*z,z,z)}
 if(s.bg==3){const z=S/26;c.fillStyle=shade(k,.5);for(let j=0;j*z<H+z;j++)for(let i=0;i*z<W+z;i++){const r=z*.5*clamp(j*z/H,.06,.95);c.beginPath();c.arc((i+(j%2)/2)*z,j*z,r,0,7);c.fill()}}
 if(s.bg==4)for(let i=0;i<20;i+=2){const a=i/20*6.283,b=(i+1)/20*6.283,r=W+H;P(c,[[W/2,H*.5],[W/2+Math.cos(a)*r,H*.5+Math.sin(a)*r],[W/2+Math.cos(b)*r,H*.5+Math.sin(b)*r]],0,shade(k,.4),1)}
 if(s.bg==5){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,shade(k,-.75));g.addColorStop(1,shade(k,-.15));c.fillStyle=g;c.fillRect(0,0,W,H);
  [[.66,-.3,.5],[.76,.1,.35],[.86,.75,.0]].forEach(([y,l],z)=>{const p=[[0,H]];for(let i=0;i<=7;i++)p.push([W*i/7,H*(y+(rnd()-.5)*.09)]);p.push([W,H]);P(c,p,0,z==2?shade(k,.85):shade(k,l),1);if(z<2)for(let i=0;i<9;i++){const x=rnd()*W,t=S*(.07+rnd()*.05)*(1+z*.4),b=H*(y+.05);P(c,[[x,b-t*2.2],[x-t*.6,b],[x+t*.6,b]],0,shade(k,z?-.55:-.45),1);P(c,[[x,b-t*2.2],[x-t*.25,b-t*1.3],[x+t*.2,b-t*1.45]],0,'#fff',1)}});
  c.fillStyle='#fff';for(let i=0;i<70;i++){const r=S*(.003+rnd()*.007);P(c,ngon(6,r).map(([x,y],_,a)=>[x,y]).map(([x,y])=>[x+0,y+0]).map(([x,y])=>[x+(i*97.13%100)/100*W,y+(i*61.7%100)/100*H]),0,'#fff',1)}}}


