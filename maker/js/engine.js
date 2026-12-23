'use strict';
/* 3D 기본 도구: 재질, 조명, 면을 만드는 함수 */
const T=THREE,$=i=>document.getElementById(i),R=Math.PI/180,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
T.ColorManagement.enabled=false;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},ga=(d,s)=>Math.exp(-d*d/(2*s*s)),pw=(v,e)=>Math.sign(v)*Math.abs(v)**e;
const shade=(h,k)=>{const c=new T.Color(h);k<0?c.lerp(new T.Color('#1c0f1e'),-k):c.lerp(new T.Color('#fff'),k);return'#'+c.getHexString()};

/* ───────── 재질: 매끈한 그라데이션, 그림자 지도, 머리의 둥근 하이라이트 ───────── */
const LD=V(-.42,.72,.95).normalize(),sh={map:{value:null},mat:{value:new T.Matrix4},on:{value:1}};
const VS=`attribute float m,k;varying vec3 vN,vV,vW,vO,vL;varying float vM,vK;uniform mat4 lm;varying vec4 vS;
void main(){vO=position;vL=normal;vM=m;vK=1.+k;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;vS=lm*vec4(w.xyz+vN*.02,1.);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;varying vec3 vN,vV,vW,vO,vL;varying float vM,vK;varying vec4 vS;uniform vec3 col,col2,inn,ld,bcol;uniform float facet,hair,skin,spec,glow,useTex,two,bl;uniform vec4 bx;uniform sampler2D sm,tex;uniform float sdw;
float sd(){vec3 p=vS.xyz/vS.w*.5+.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return 1.;float s=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)s+=step(p.z-.0025,texture2D(sm,p.xy+vec2(float(i),float(j))*.0022).r);return s/25.;}
void main(){vec3 n=normalize(vN),f=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(f,vV)<0.)f=-f;if(!gl_FrontFacing)n=-n;n=normalize(mix(n,f,facet));
vec3 v=normalize(vV),h=normalize(ld+v),b=mix(col,col2,clamp(vM,0.,1.))*vK;if(!gl_FrontFacing)b=inn;float e=max(dot(n,v),0.),d=dot(n,ld),s=mix(1.,sd(),sdw);
if(useTex>.5){vec2 u=(vO.xy-bx.xy)/bx.zw;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 t=texture2D(tex,vec2(u.x*.5+(vL.z>=0.?0.:.5),u.y));b=mix(b,t.rgb,t.a);}}
if(skin>.5&&bl>0.){vec3 q=vO;q.x=abs(q.x);float c=bl>2.5?exp(-pow(length((q.xy-vec2(0.,-.5))*vec2(.95,3.))/.75,4.)):exp(-pow(length((q-vec3(.74,-.57,.8))*vec3(1.,1.5,.4))/.17,bl>1.5?6.:3.));b=mix(b,bcol,c*(bl>1.5?.7:.46));}
float lit=smoothstep(-.55,.62,d)*mix(1.,s,smoothstep(-.3,.15,d)*(skin>.5?.4:.55));
vec3 dk=b*mix(vec3(.4,.33,.46),vec3(.84,.7,.74),b);
vec3 c=mix(dk,b,lit);if(skin>.5)c+=vec3(.12,.03,.01)*lit*(1.-lit)*1.6;
if(hair>.5){c*=mix(.62,1.05,smoothstep(.05,.95,e));float g=max(dot(n,normalize(ld*.75+v)),0.);c+=(b*.55+.16)*pow(g,3.)*(hair>1.5?.34:.15)*mix(.5,1.,s);c+=(b*.4+.45)*pow(g,70.)*(hair>1.5?.4:0.);}
c+=vec3(1.,.95,.92)*(.05*pow(max(d,0.),3.)+spec*pow(max(dot(n,h),0.),30.))*s;
c+=mix(b,vec3(1.,.92,.95),.5)*pow(1.-e,3.2)*(hair>.5?.1:.17)*(.3+n.y*.5+.5);
if(!gl_FrontFacing)c*=.62;c=mix(c,b,glow);gl_FragColor=vec4(c,1.);}`;
const white=new T.DataTexture(new Uint8Array([255,255,255,0]),1,1);white.needsUpdate=true;
let FACET=0;
function mat(c,o={}){return new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,uniforms:{col:{value:new T.Color(c)},col2:{value:new T.Color(o.c2||c)},inn:{value:new T.Color(o.inn||c)},ld:{value:LD},lm:sh.mat,sm:sh.map,sdw:sh.on,
 facet:{value:FACET?.95:o.f??.12},hair:{value:o.hair||0},skin:{value:o.skin||0},spec:{value:o.spec??.05},glow:{value:o.glow||0},useTex:{value:o.tex?1:0},two:{value:0},bx:{value:new T.Vector4(...(o.box||[0,0,1,1]))},tex:{value:o.tex||white},bl:{value:o.bl||0},bcol:{value:new T.Color(o.bcol||'#fff')}}})}
const mesh=(g,c,o)=>{const m=new T.Mesh(g,mat(c,o));m.frustumCulled=false;return m};
const at=(m,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);Array.isArray(s)?m.scale.set(...s):m.scale.setScalar(s);return m};
const grp=(...a)=>{const g=new T.Group;a.forEach(x=>x&&g.add(x));return g};
function geo(p,i,m){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(m)g.setAttribute('m',new T.Float32BufferAttribute(m,1));g.setIndex(i);g.computeVertexNormals();return g}


/* 고리 [y,rx,rz,x,z]를 쌓은 통 */
function tube(rs,seg=10,o={}){const p=[],ix=[],m=[],pw=2/(o.sq||2),n=rs.length;
 rs.forEach((r,j)=>{for(let k=0;k<seg;k++){const a=(k+(o.off??.5))/seg*Math.PI*2,s=Math.sin(a),c=Math.cos(a),w=o.pleat&&k%2?1-o.pleat*(j/(n-1)):1;
  p.push((r[3]||0)+Math.sign(s)*Math.abs(s)**pw*r[1]*w,r[0],(r[4]||0)+Math.sign(c)*Math.abs(c)**pw*(r[2]??r[1])*w);m.push(o.mv?o.mv[j]:0)}});
 for(let j=0;j<n-1;j++)for(let k=0;k<seg;k++){const a=j*seg+k,b=j*seg+(k+1)%seg,c=a+seg,d=b+seg;ix.push(a,c,b,b,c,d)}
 const cap=(j,up)=>{const r=rs[j],q=p.length/3;p.push(r[3]||0,r[0],r[4]||0);m.push(o.mv?o.mv[j]:0);for(let k=0;k<seg;k++){const a=j*seg+k,b=j*seg+(k+1)%seg;up?ix.push(q,a,b):ix.push(q,b,a)}};
 if(o.top!==0)cap(0,1);if(o.bot!==0)cap(n-1,0);return geo(p,ix,m)}
const blob=(x,y,z,seg=8,h=4)=>{const r=[];for(let i=0;i<=h;i++){const a=(i+.35)/(h+.7)*Math.PI;r.push([Math.cos(a)*y,Math.sin(a)*x,Math.sin(a)*z])}return tube(r,seg)};
/* 곡선을 따라가는 가닥 */
function sweep(pts,rad,o={}){const cv=new T.CatmullRomCurve3(pts.map(p=>V(...p))),n=o.n||Math.max(4,pts.length*2),seg=o.seg||6,p=[],ix=[],m=[];
 const rf=V(...(o.ref||[0,0,1]));
 for(let j=0;j<=n;j++){const t=j/n,c=cv.getPoint(t),d=cv.getTangent(t);let u=new T.Vector3().crossVectors(d,rf);if(u.lengthSq()<.02)u.set(1,0,0);u.normalize();const w=new T.Vector3().crossVectors(u,d).normalize();
  const f=t*(rad.length-1),i=Math.min(rad.length-2,Math.floor(f));let r=lerp(rad[i],rad[i+1],f-i);if(o.braid)r*=j%2?1.25:.75;
  for(let k=0;k<seg;k++){const a=k/seg*Math.PI*2,x=Math.cos(a)*r,y=Math.sin(a)*r*(o.flat||1);p.push(c.x+u.x*x+w.x*y,c.y+u.y*x+w.y*y,c.z+u.z*x+w.z*y);m.push(o.tip?t*t:o.m||0)}}
 for(let j=0;j<n;j++)for(let k=0;k<seg;k++){const a=j*seg+k,b=j*seg+(k+1)%seg,c=a+seg,d=b+seg;ix.push(a,c,b,b,c,d)}
 [[0,pts[0]],[n,pts[pts.length-1]]].forEach(([j,q],e)=>{const c=p.length/3;p.push(...q);m.push(o.tip?e:o.m||0);for(let k=0;k<seg;k++){const a=j*seg+k,b=j*seg+(k+1)%seg;e?ix.push(c,b,a):ix.push(c,a,b)}});
 return geo(p,ix,m)}
/* 도형을 도톰하게 */
function ext(pts,d=.08,b=.02){const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:1,curveSegments:3});g.translate(0,0,-d/2);return g}
const ngon=(n,r,r2=r,o=0)=>Array.from({length:n},(_,i)=>{const a=(i+o)/n*Math.PI*2+Math.PI/2,q=i%2?r2:r;return[Math.cos(a)*q,Math.sin(a)*q]});
const HEART=[[0,-.5],[-.42,-.05],[-.48,.2],[-.36,.4],[-.16,.42],[0,.24],[.16,.42],[.36,.4],[.48,.2],[.42,-.05]];
const DROP=[[0,.55],[-.13,.1],[-.22,-.18],[-.14,-.4],[.14,-.4],[.22,-.18],[.13,.1]];


/* 점 고리를 이은 면 */
function loft(rs,o={}){const n=rs[0].length,p=[],k=[],mm=[],ix=[],cl=o.open?n-1:n;
 rs.forEach((r,j)=>{r.forEach((q,i)=>{p.push(q.x,q.y,q.z);k.push(o.k?o.k(j/(rs.length-1),i,q)-1:0);if(o.m)mm.push(o.m(j/(rs.length-1),i));})});
 for(let j=0;j<rs.length-1;j++)for(let i=0;i<cl;i++){const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,c,b,b,c,d)}
 const cap=(j,f)=>{const c=V();rs[j].forEach(q=>c.add(q));c.multiplyScalar(1/n);const z=p.length/3;p.push(c.x,c.y,c.z);k.push(o.k?o.k(j?1:0,0,c)-1:0);if(o.m)mm.push(o.m(j?1:0,0));for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;f?ix.push(z,a,b):ix.push(z,b,a)}};
 if(!o.open){if(o.c0!==0)cap(0,1);if(o.c1!==0)cap(rs.length-1,0)}
 if(o.flip)for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('k',new T.Float32BufferAttribute(k,1));if(o.m)g.setAttribute('m',new T.Float32BufferAttribute(mm,1));g.setIndex(ix);g.computeVertexNormals();return g}
const oval=(y,rx,rz,o={})=>{const n=o.n||16,e=2/(o.sq||2.3),r=[];for(let i=0;i<n;i++){const a=(i+(o.off??.5))/n*Math.PI*2,s=Math.sin(a),c=Math.cos(a),w=(o.rib&&i%2?1-o.rib:1)*(o.fold?1+o.fold*Math.sin(a*o.ff+(o.fp||0)):1);r.push(V((o.x||0)+Math.sign(s)*Math.abs(s)**e*rx*w,y+(o.dy?o.dy*c:0),(o.z||0)+Math.sign(c)*Math.abs(c)**e*rz*w))}return r};

function tubeAlong(pts,sec,out,o={}){const cv=new T.CatmullRomCurve3(pts),n=o.n||8,rs=[];for(let j=0;j<=n;j++){const t=j/n,c=cv.getPoint(t),d=cv.getTangent(t),N=out(c,t).clone();N.addScaledVector(d,-N.dot(d)).normalize();const B=V().crossVectors(d,N);rs.push(sec(t).map(([b,h])=>c.clone().addScaledVector(B,b).addScaledVector(N,h)))}return loft(rs,o)}
const ring=(r,n=8,f=1,o=0)=>Array.from({length:n},(_,i)=>{const a=(i+o)/n*Math.PI*2;return[Math.cos(a)*r,Math.sin(a)*r*f]});


