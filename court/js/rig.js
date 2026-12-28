'use strict';
/* 캐릭터를 움직일 수 있게: 조각을 합치고(그리기 부담 줄이기), 목·팔·다리 관절과 표정을 따로 둠 */
const BG=[{n:'법정'}];
/* 여러 조각을 한 덩어리로 합친 재질. 색과 재질 값을 점마다 저장 */
const FV='attribute vec3 a1,a2,a3;attribute vec4 ap;attribute float ag;varying vec3 z1,z2,z3;varying vec4 zp;varying float zg;'+VS.replace('void main(){','void main(){z1=a1;z2=a2;z3=a3;zp=ap;zg=ag;');
const FF=FS.replace('uniform vec3 col,col2,inn,ld,bcol;uniform float facet,hair,skin,spec,glow,useTex,two,bl;','uniform vec3 ld,bcol;uniform float al,useTex,bl;varying vec3 z1,z2,z3;varying vec4 zp;varying float zg;')
 .replace('void main(){','void main(){vec3 col=z1,col2=z2,inn=z3;float facet=zp.x,hair=zp.y,skin=zp.z,spec=zp.w,glow=zg;').replace('gl_FragColor=vec4(c,1.)','gl_FragColor=vec4(c,al)');
function fuseMat(al=1){return new T.ShaderMaterial({vertexShader:FV,fragmentShader:FF,side:T.DoubleSide,blending:T.NoBlending,uniforms:{ld:{value:LD},lm:sh.mat,sm:sh.map,sdw:sh.on,al:{value:al},useTex:{value:0},bl:{value:0},bcol:{value:new T.Color}, bx:{value:new T.Vector4(0,0,1,1)},tex:{value:white}}})}
/* root 안의 조각을 root 기준으로 합침. skip 아래는 건드리지 않음 */
function fuse(root,skip=[],al=1,rad=0){root.updateWorldMatrix(true,true);const inv=root.matrixWorld.clone().invert(),L=[],keep=[];
 (function walk(o){if(skip.includes(o))return;if(o.isMesh){const u=o.material.uniforms;(u.useTex.value||u.bl.value&&u.skin.value?keep:L).push(o)}[...o.children].forEach(walk)})(root);
 let n=0,ni=0;L.forEach(o=>{n+=o.geometry.attributes.position.count;ni+=o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count});
 const F=(k)=>new Float32Array(n*k),P=F(3),N=F(3),M=F(1),K=F(1),A1=F(3),A2=F(3),A3=F(3),AP=F(4),AG=F(1),IX=n>65535?new Uint32Array(ni):new Uint16Array(ni);let v=0,q=0;const p=V(),nm=new T.Matrix3,mx=new T.Matrix4;
 L.forEach(o=>{const g=o.geometry,a=g.attributes,c=a.position.count,u=o.material.uniforms;mx.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mx);const fl=mx.determinant()<0;
  for(let i=0;i<c;i++){const j=v+i;p.fromBufferAttribute(a.position,i).applyMatrix4(mx);P[j*3]=p.x;P[j*3+1]=p.y;P[j*3+2]=p.z;p.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();N[j*3]=p.x;N[j*3+1]=p.y;N[j*3+2]=p.z;
   if(a.m)M[j]=a.m.getX(i);if(a.k)K[j]=a.k.getX(i);[[A1,u.col],[A2,u.col2],[A3,u.inn]].forEach(([A,w])=>{A[j*3]=w.value.r;A[j*3+1]=w.value.g;A[j*3+2]=w.value.b});AP[j*4]=u.facet.value;AP[j*4+1]=u.hair.value;AP[j*4+2]=u.skin.value;AP[j*4+3]=u.spec.value;AG[j]=u.glow.value}
  const ix=g.index,m=ix?ix.count:c;for(let i=0;i<m;i+=3){const x=ix?ix.getX(i):i,y=ix?ix.getX(i+1):i+1,z=ix?ix.getX(i+2):i+2;IX[q++]=v+x;IX[q++]=v+(fl?z:y);IX[q++]=v+(fl?y:z)}v+=c;o.parent.remove(o);g.dispose();o.material.dispose()});
 if(!n)return null;const g=new T.BufferGeometry;[['position',P,3],['normal',N,3],['m',M,1],['k',K,1],['a1',A1,3],['a2',A2,3],['a3',A3,3],['ap',AP,4],['ag',AG,1]].forEach(([k,a,s])=>g.setAttribute(k,new T.BufferAttribute(a,s)));g.setIndex(new T.BufferAttribute(IX,1));
 g.computeBoundingSphere();const m=new T.Mesh(g,fuseMat(al));m.frustumCulled=!rad;root.add(m);return m}

/* 손에 드는 것 */
const box=(w,h,d,b=.02)=>ext([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],d,b);
const PROPS={
paper:()=>grp(at(mesh(box(.42,.54,.02,.005),'#fffaf0'),0,.24,0),...[0,1,2,3].map(i=>at(mesh(box(i==3?.16:.28,.025,.01,0),'#b9a7b8'),i==3?-.06:0,.38-i*.09,.022))),
phone:()=>grp(at(mesh(box(.24,.42,.04,.015),'#3a2f45'),0,.2,0),at(mesh(box(.2,.35,.01,0),'#9fdcf2',{glow:.7}),0,.2,.035)),
cup:()=>grp(at(mesh(tube([[.13,.11],[-.13,.085]],10),'#ffffff'),0,.12,.04),at(mesh(tube([[.14,.095],[.132,.095]],10),'#a9dcf0'),0,.12,.04)),
gavel:()=>grp(mesh(sweep([[0,-.1,0],[0,.5,0]],[.035,.03],{seg:7,n:1}),'#8a5236'),at(mesh(tube([[.2,.12],[.14,.14],[-.14,.14],[-.2,.12]],10),'#a8653f'),0,.52,0,Math.PI/2),...[-.13,.13].map(z=>at(mesh(tube([[.02,.15],[-.02,.15]],10),'#f0c35a'),0,.52,z,Math.PI/2))),
pudding:()=>grp(at(mesh(tube([[.2,.1],[.12,.13],[-.06,.17]],12),'#f7cf6a',{spec:.15}),0,.14,.06),at(mesh(tube([[.225,.09],[.17,.115]],12),'#8a4a24',{spec:.2}),0,.14,.06),at(mesh(tube([[-.05,.24],[-.09,.2]],12),'#ffffff'),0,.14,.06)),
heart:()=>at(mesh(ext(HEART,.2,.08),'#ff4d78',{spec:.2}),0,.26,.05,0,0,0,.5)};

/* 캐릭터 한 명 */
function Actor(s){const root=build(s),by={};root.traverse(o=>{if(o.name)by[o.name]=o});
 const neck=by['머리 전체'],trunk=by['몸 전체'],face=by['얼굴'],aL=by['왼팔'],aR=by['오른팔'],lL=by['왼다리'],lR=by['오른다리'];
 let skin=null;face.traverse(o=>{if(o.isMesh&&o.material.uniforms.bl.value!==undefined&&o.material.uniforms.skin.value&&o.material.uniforms.spec.value>.04)skin=o});if(skin&&!skin.material.uniforms.bl.value)skin.material.uniforms.bl.value=.01;
 [aL,aR,lL,lR].forEach(p=>fuse(p));fuse(trunk,[aL,aR,lL,lR]);fuse(neck);
 root.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingSphere();o.frustumCulled=true}});
 const box=grp(),hold=grp(),emo=grp();box.add(root);root.position.y=1.62+(root.userData.sz-1)*1.62;root.rotation.set(0,0,0);
 hold.position.set(.5,-.2,.12);aR.add(hold);emo.position.set(0,2.05,.2);neck.add(emo);
 const faces={},A={s,box,root,neck,trunk,aL,aR,lL,lR,skin,sz:root.userData.sz,bl0:skin?skin.material.uniforms.bl.value:0,
  /* 표정과 입 모양. open이면 말하는 입 */
  face(ex,open,over){const key=ex+(open?'o':'')+(over||'');if(A.fk==key)return;if(!faces[key]){const E=EXPR[ex],k={...s,ex};if(ex)Object.assign(k,{mo:E.set.mo,brow:E.set.brow||s.brow,tail:clamp(E.set.tail+s.tail*.4,-1,1)});if(over!=null&&over!=='')k.mo=+over;if(open)k.mo=ex==3?7:ex==4?14:[1,6,7].includes(ex)?10:2;const g=faceGroup(k);neck.add(g);fuse(g);faces[key]=g}
   for(const i in faces)faces[i].visible=i==key;A.fk=key},
  prop(n){if(A.pn==n)return;A.pn=n;[...hold.children].forEach(c=>{c.visible=c.name==n});if(n&&!hold.children.some(c=>c.name==n)){const g=PROPS[n]();const w=grp(g);w.name=n;hold.add(w);fuse(w)}},
  mark(n){if(A.en==n)return;A.en=n;[...emo.children].forEach(c=>{c.visible=c.name=='e'+n});if(n&&!emo.children.some(c=>c.name=='e'+n)){const w=grp(...EMO[n].f());w.name='e'+n;emo.add(w);fuse(w)}},
  emo,free(){box.parent&&box.parent.remove(box);box.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});(root.userData.tx||[]).forEach(t=>t.dispose())}};
 A.face(s.ex||0,0);return A}
