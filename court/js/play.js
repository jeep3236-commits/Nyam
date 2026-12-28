'use strict';
/* 장면표를 만들고, 시간에 따라 인물과 카메라를 움직임 */
const HOME={npc:[-2.35,.55,.5],pc:[2.35,.55,-.5],pros:[-5.6,-.55,.72],def:[5.6,-.55,-.72],chair:[0,-4.55,0,2.45],m1:[-2.7,-4.55,.2,1.95],m2:[2.7,-4.55,-.2,1.95],wit:[0,-1.35,0]};
const isParty=r=>r=='npc'||r=='pc',other=r=>r=='npc'?'pc':'npc',PAIRW=.92;
const NAMEK={chair:'위원장',m1:'위원 A',m2:'위원 B',pros:'검사',def:'변호인',nar:'진행',wit:'참고인'};
/* 각 장면의 길이, 동작, 자리, 카메라를 미리 정함 */
function plan(P){let T0=0,near=0,wit=null,gone={},prev=null;const out=[];
 P.beats.forEach((b,i)=>{const x={...b,i,t0:T0,does:{},pos:{},cues:[]},role=b.who;if(b.cont&&prev){Object.assign(x,{pos:prev.pos,near:prev.near,mover:prev.mover,wit:prev.wit,gone:prev.gone,exit:0,hold:prev.hold,lead:prev.lead,shot:prev.shot,acts:[],red:0,pair:null,line:b.kind=='talk'?b.say||b.think:b.text,d0:.12,cps:14});x.dur=Math.max(1.7,.12+x.line.length/14+Math.min(2.6,.85+x.line.length*.028));T0+=x.dur;out.push(x);prev=x;return}const src=b.act||(b.kind=='nar'?b.text:'');let who=role;
  if(role=='nar'||b.kind=='order')who=b.foc||'';
  if(b.kind=='order'||b.kind=='nar'){const h=b.text.trim();for(const[r,n]of[['npc',P.names[0]],['pc',P.names[1]]])if(n&&(h.startsWith(n)||new RegExp('피심의인\\s*'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(h)))who=r;if(/두\s*사람|둘\s*다|둘은|양측|서로|함께|같이|나란히/.test(b.text))who='both'}
  if(role=='wit'){wit=b.name||'참고인'}x.wit=wit&&!['verdict','sentence'].includes(b.sec)?wit:null;
  /* 서술만 있는 혐의·증거 줄은 동작을 붙이지 않음 */
  let L=['charges','evidence'].includes(b.sec)&&b.kind!='talk'?[]:actsOf(src);if(b.kind=='order'&&!L.length)L=['bow'];if(L.includes('flee')&&who=='both')L=L.filter(k=>k!='flee');if(b.kind=='order'&&!L.length)L=['bow'];if(b.kind=='verdict')L=[];if(b.kind=='title')L=['gavel'];
  if(!isParty(who)&&who!='both')L=L.map(k=>META[k].pair?({pinch:'shock',push:'glare',whisper:'stare',approach:'enter',run:'enter'}[k]||'smile'):k);
  if(role=='wit'&&L.includes('approach'))L=L.map(k=>k=='approach'?'enter':k);
  const lens=L.map(k=>({flee:1.8,approach:1.2,run:1.1,nod:2,shake:2,slam:2,gavel:2.1,push:1.9,kiss:2.2,hug:2.8,hold:2.5,cry:2.6,laugh:2.4,dance:3,kneel:2.6,collapse:2.6}[k]||2.1)),al=lens.reduce((a,c)=>a+c,0);
  let q=0;x.acts=L.map((k,j)=>{const a={k,t:q,d:lens[j]};q+=lens[j]*(j<L.length-1?.86:1);return a});
  const line=b.kind=='talk'?(b.say||b.think||b.act||''):b.kind=='ev'||b.kind=='nar'||b.kind=='order'?b.text:'';x.line=line;x.d0=b.kind=='ev'?.7:L.length?Math.min(.85,al*.4):.15;x.cps=14;const tl=line.length/x.cps;
  x.dur=b.kind=='title'?4.2:b.kind=='verdict'?4.6:Math.max(1.9,al*.92+.15,line?x.d0+tl+Math.min(2.6,.85+line.length*.028):0)+(b.kind=='ev'?1.1:0);
  if(x.acts.length){const a=x.acts[x.acts.length-1];a.d=Math.max(a.d,Math.min(x.dur,a.d+1.4,x.dur-a.t))}
  if(who)(who=='both'?['npc','pc']:[who]).forEach(r=>{x.does[r]=x.acts});if(b.kind=='title')x.does={chair:x.acts};x.lead=who||role;
  x.red=redIn(src);const pr=L.find(k=>META[k].pair);
  if(pr&&(isParty(who)||who=='both')){near=pr=='whisper'||pr=='push'?1:3;x.pair=pr}else if(b.kind=='order'&&who=='both')near=2;else if(near&&(isParty(who)||who=='both'||b.kind=='nar'&&b.sec!='charges'))near--;else if(!isParty(who)&&who!='both'&&near)near=Math.max(1,near);
  if(['verdict'].includes(b.sec)&&b.kind=='verdict')near=0;x.near=near>0;
  /* 자리 */
  const N=x.near?(isParty(who)&&pr?who:prev?.near&&prev.mover||'both'):0;x.mover=N;x.pos.npc=!N?HOME.npc:N=='npc'?[HOME.pc[0]-PAIRW*2,.62,.62]:N=='pc'?[HOME.npc[0],.55,.62]:[-PAIRW,1.0,.5];x.pos.pc=!N?HOME.pc:N=='pc'?[HOME.npc[0]+PAIRW*2,.62,-.62]:N=='npc'?[HOME.pc[0],.55,-.62]:[PAIRW,1.0,-.5];
  if(b.kind=='order'&&who!='both'&&isParty(who)&&!N){const s=who=='npc'?-1:1;x.pos[who]=[s*.95,.95,-s*.8*1]}
  if(L.includes('swap')){[x.pos.npc,x.pos.pc]=[[HOME.pc[0],HOME.pc[1],-.5],[HOME.npc[0],HOME.npc[1],.5]];x.sw=1}
  gone={};if(L.includes('flee'))(who=='both'?['npc','pc']:[who]).forEach(r=>{if(isParty(r)){const o=x.pos[r];gone[r]=1;x.pos[r]=[o[0]+(who=='both'?5.6:r=='npc'?-4.8:4.8),who=='both'?3.4:2.2,(who=='both'?1:r=='npc'?-1:1)*1.35]}});
  else if(/퇴장|나간다|나가며/.test(src)&&who=='both'){x.exit=1;x.pos.npc=[-PAIRW,4.4,.12];x.pos.pc=[PAIRW,4.4,-.12]}
  x.gone=gone;['chair','m1','m2','pros','def','wit'].forEach(r=>x.pos[r]=HOME[r]);if(['pros','def'].includes(who)&&L.includes('enter'))x.pos[who]=[HOME[who][0]*.72,.2,HOME[who][2]];
  x.hold=L.includes('hold')||(prev&&prev.hold&&x.near&&b.sec=='sentence');
  /* 효과음 */
  x.acts.forEach(a=>{const f={gavel:'gavel',slam:'slam',point:'point',raise:'pop',stand:'boing',shock:'sting',cry:'sad',cover:'sad',collapse:'thud',kneel:'thud',push:'slam',hug:'love',kiss:'love',hold:'love',heart:'love',clap:'clap',approach:'step',run:'step',flee:'step',enter:'step',show:'pop',tilt:'pop',glasses:'pop',laugh:'crowd',dance:'pop',blush:'pop',swap:'boing'}[a.k];if(f)x.cues.push([a.t,f])});if(b.kind=='verdict')x.cues.push([2,'stamp'],[2.3,'crowd']);if(b.kind=='ev')x.cues.push([.45,b.type=='photo'||b.type=='cctv'?'shutter':'pop']);
  x.shot=shotOf(x);T0+=x.dur;out.push(x);prev=x});return{list:out,total:T0}}
/* 카메라: 바라보는 점과 보일 넓이 */
function shotOf(x){const F=FLOOR,p=x.pos,b=x;const S=(r)=>{const[a,z,,y=0]=p[r]||HOME[r];const c=['chair','m1','m2'].includes(r);return{x:a,y:F+y+(c?1.95:1.62),z,w:3.5,h:c?3.2:3.9,yaw:c?-a*.05:(r=='npc'?.5:r=='pros'?.3:r=='wit'?0:r=='pc'?-.5:-.3),pit:c?.2:.09}};
 const two=()=>{const a=p.npc,c=p.pc;return{x:(a[0]+c[0])/2,y:F+1.62,z:(a[1]+c[1])/2,w:Math.abs(a[0]-c[0])+3.2,h:4.1,yaw:0,pit:.09}},wide={x:0,y:F+2.75,z:-.6,w:9.2,h:7.2,yaw:0,pit:.14};
 if(b.kind=='title')return{x:0,y:F+4.6,z:-4.4,w:6.4,h:5.4,yaw:0,pit:.1};if(b.kind=='verdict')return{...wide,w:7.6,h:6.6};if(b.kind=='ev')return{x:0,y:3.25,z:-2.4,w:6.9,h:4.7,yaw:0,pit:.02};
 const w=x.lead;if(x.exit)return{x:0,y:F+1.9,z:1.6,w:5.6,h:5.2,yaw:0,pit:.12};if(w=='both'||x.pair&&isParty(w))return two();if(!w||w=='nar')return wide;
 if(x.gone[w])return{x:HOME[w][0]*1.35,y:F+1.8,z:.8,w:5.6,h:4.6,yaw:0,pit:.1};if(x.near&&isParty(w))return two();return S(w)}

function Court(canvas){const vw=CourtView(canvas),room=buildRoom(),sc=vw.sc;sc.add(room.g);
 room.stand.position.set(0,0,-.55);const C={},wits={};let P=null,PL=null,t=0,cur=-1,pics={},lastEv=null;
 const put=(k,s)=>{if(C[k])C[k].free();C[k]=Actor(s);C[k].box.position.y=FLOOR;sc.add(C[k].box);return C[k]};
 const snap=(A,ex,o={})=>{const keep=[...sc.children],vis=keep.map(c=>c.visible),cv=document.createElement('canvas');cv.width=o.w||200;cv.height=o.h||200;keep.forEach(c=>c.visible=false);const B=A.box,sp=B.position.clone(),sr=B.rotation.clone(),sv=B.scale.clone();B.visible=true;B.position.set(0,FLOOR,0);B.rotation.set(0,o.ry??.22,0);B.scale.setScalar(1);const en=A.en;A.mark(0);A.prop(null);A.neck.rotation.set(o.hx||0,o.hy||0,0);[A.aL,A.aR].forEach(a=>{a.rotation.set(0,0,0);a.scale.setScalar(1);if(a.userData.p)a.position.copy(a.userData.p)});A.root.rotation.set(0,0,0);A.face(ex||0,0);
  vw.size(cv.width,cv.height,1);vw.q.material.uniforms.gray.value=o.gray||0;vw.draw({x:0,y:o.y??.28,z:0,w:o.vw||2.6,h:o.vh||2.6,yaw:0,pit:o.pit||.03,bg:o.bg||'#ffe3ea'});cv.getContext('2d').drawImage(vw.r.domElement,0,0);vw.q.material.uniforms.gray.value=0;keep.forEach((c,i)=>c.visible=vis[i]);B.position.copy(sp);B.rotation.copy(sr);B.scale.copy(sv);A.mark(en||0);return cv};
 let W=300,H=300,K=1;const fit=()=>vw.size(W,H,K);
 const BGC={npc:'#d8e2f7',pc:'#ffe0d2',chair:'#e6dbf4',m1:'#f7dbe8',m2:'#e2f0d2',pros:'#f4d4d8',def:'#d6ecf7',wit:'#fff0c4'};
 const mug=k=>{pics[k]=snap(C[k]||wits[k],0,{bg:BGC[k]||BGC.wit}).toDataURL('image/png')};
 ['chair','m1','m2','pros','def'].forEach(k=>put(k,ST(k)));
 const api={C,wits,vw,get pics(){return pics},get t(){return t},get plan(){return PL},get P(){return P},
  size(w,h,k){W=w;H=h;K=k;fit()},
  dress(k,s){put(k,s);mug(k);fit();lastEv=null},
  load(p,sN,sP){P=p;PL=plan(p);for(const k in wits){wits[k].free();delete wits[k]}put('npc',sN);put('pc',sP);p.beats.filter(b=>b.who=='wit').forEach(b=>{const n=b.name||'참고인';if(!wits[n]&&Object.keys(wits).length<4){wits[n]=Actor(witness(n));sc.add(wits[n].box);wits[n].box.visible=false}});pics={};Object.keys(C).forEach(mug);Object.keys(wits).forEach(mug);fit();t=0;cur=-1;lastEv=null},
  replan(b){P.beats=b;PL=plan(P)},
  at(v){v=clamp(v,0,PL.total-.001);let i=PL.list.findIndex(b=>v<b.t0+b.dur);if(i<0)i=PL.list.length-1;return i},
  /* 시각 v의 장면을 그림 */
  frame(v,now,ins,fo){t=clamp(v,0,PL.total-.001);const i=api.at(t),b=PL.list[i],q=t-b.t0,pv=PL.list[i-1];cur=i;pose(b,pv,q,now);evid(b,pv,q);const c=fo=='room'?{x:0,y:FLOOR+2.7,z:-.4,w:8,h:5.4,yaw:Math.sin(now*.25)*.12,pit:.13}:fo?{x:HOME[fo][0],y:FLOOR+1.62,z:.6,w:2.8,h:3.5,yaw:HOME[fo][2]*.8,pit:.05}:cam(b,pv,q);vw.q.material.uniforms.vg.value=b.kind=='verdict'?.55*ss(0,.4,q)*(1-ss(1.95,2.1,q)):0;vw.draw(c,ins[0],ins[1],ins[2]||0);return{b,q,i}},
  /* 화면 위치(자막을 머리 옆에 붙이기) */
  where(r){const A=r=='wit'?wits[PL.list[cur].wit]:C[r];if(!A)return null;const p=A.box.localToWorld(V(0,3.15,0)).project(vw.cam);return[(p.x+1)/2*W,(1-p.y)/2*H]}};
 function cam(b,pv,q){const a=b.shot,c={...a},k=pv?ss(0,b.pair?.9:.5,q):1,o=pv?pv.shot:{...a,w:a.w*1.7,h:a.h*1.7};const kk=pv?k:ss(0,1.6,q);for(const n in a)c[n]=lerp(o[n],a[n],kk);const z=1-.035*ss(.4,b.dur,q);c.w*=z;c.h*=z;
  let s=0;b.acts.forEach(x=>{const m=META[x.k].shake;if(m){const u=q-x.t-(x.k=='push'?.82:.36);if(u>0&&u<.45)s+=m*(1-u/.45)}});if(b.kind=='verdict'&&q>2&&q<2.5)s+=1.2*(1-(q-2)/.5);if(s&&!api.calm){c.x+=Math.sin(q*91)*.07*s;c.y+=Math.sin(q*77+1)*.09*s}return c}
 function pose(b,pv,q,now){const talkR=b.kind=='talk'&&b.say?b.who:null,ty=q-b.d0,talking=talkR&&ty>0&&ty<b.line.length/b.cps,mood=b.kind=='talk'&&b.say?moodOf(b.say):null;
  const L={...C};for(const n in wits){wits[n].box.visible=!!(n==b.wit||pv&&n==pv.wit&&q<.8)}if(b.wit&&wits[b.wit])L.wit=wits[b.wit];else if(pv&&pv.wit&&wits[pv.wit])L.wit=wits[pv.wit];
  room.stand.visible=!!L.wit;
  for(const r in L){const A=L[r],M=r=='npc'||r=='pros'||r=='m1'?1:r=='wit'||r=='chair'?1:-1,p=rest(),to=b.pos[r],party=isParty(r),seed=hash(r)%10;
   let fr=pv?pv.pos[r]:to,wd=.75;const D=b.does[r]||[];
   if(r=='wit'){const inn=!pv||pv.wit!=b.wit;if(b.wit&&inn){fr=[4.6,-1.35,-1.2];wd=1.5}else if(!b.wit){to[0];fr=HOME.wit;wd=.8}}
   if(D.some(a=>a.k=='flee'))wd=1.8;if(b.exit)wd=b.dur*.9;if(D.some(a=>a.k=='enter')&&r!='wit'&&!pv?.gone[r]&&party){fr=[to[0]+(r=='npc'?-5:5),1.4,0];wd=1.2}
   const tgt=r=='wit'&&!b.wit?[-4.6,-1.35,-1.2]:to,dist=Math.hypot(tgt[0]-fr[0],tgt[1]-fr[1]),u=dist>.02?(b.exit?clamp(q/wd,0,1):ss(0,wd,q)):1,mv=u>0&&u<1;
   let x=lerp(fr[0],tgt[0],u),z=lerp(fr[1],tgt[1],u),ry=lerp(fr[2],tgt[2],u);if(mv&&!b.exit){const h=Math.atan2(tgt[0]-fr[0],(tgt[1]-fr[1])+.9),w=bump(u,0,.12,.8,1);ry=lerp(ry,clamp(h,-1.45,1.45),w)}
   if(mv||b.exit&&q<wd){const st=now*0+q*(wd>1.2?15:17);p.y+=Math.abs(Math.sin(st))*.11;p.lI+=Math.sin(st)*.7;p.lO-=Math.sin(st)*.7;p.roll+=Math.sin(st)*.05}
   /* 평소: 숨쉬기 */
   p.sq+=Math.sin(now*2+seed)*.006;p.hz+=Math.sin(now*.9+seed)*.02;
   /* 듣는 사람은 말하는 쪽으로 고개 */
   const sp=b.who=='wit'?'wit':b.who;if(!D.length&&r!=sp&&b.pos[sp]&&sp!='both'&&b.kind=='talk'){const g=b.pos[sp],h=Math.atan2(g[0]-tgt[0],Math.max(.6,g[1]-tgt[1]+2.4))-ry;p.hyA=clamp(h,-.55,.55)*ss(0,.35,q)}
   let ex=A.s.ex||0,mk=0,prop=null,red=0;
   D.forEach((a,j)=>{const lt=q-a.t;if(lt<0||lt>a.d+(j==D.length-1?.01:0))return;const f=CLIP[a.k],o=rest();f&&f(o,lt,a.d);add(p,o);const m=META[a.k];if(lt<a.d-.1){if(m.ex!=null)ex=m.ex;mk=m.em&&lt<1.9?m.em:0;prop=m.prop||null;red=m.red?1:0}});
   if(D.length&&b.red){red=1;if(!ex)ex=5}
   if(talkR==r||talkR=='both'&&party){if(mood!=null&&(!D.length||q>D[D.length-1].t+D[D.length-1].d-.1)&&ex==(A.s.ex||0))ex=mood;const u=(talking?1:0)*ss(0,.25,ty);p.hx+=Math.sin(q*9)*.035*u;const free=!D.length||q>D[D.length-1].t+D[D.length-1].d;if(free&&u)TALK[(hash(b.line)+b.i)%3](p,ty,u*.85)}
   /* 상대의 반응 */
   if(b.pair&&party&&!b.does[r]){const o=rest();(b.pair=='push'?CLIP.pushed:CLIP.react)(o,q);add(p,o);if(['hug','kiss','hold','pat'].includes(b.pair)&&q>.85){red=1;mk=q<2.4?2:0;if(!ex)ex=b.pair=='kiss'?5:1}else if(b.pair=='push'&&q>.8&&q<2)ex=5}
   if(b.kind=='verdict'){if(q>2&&q<4){const w=q-2;add(p,(o=>(CLIP.shock(o,w),o))(rest()));if(party){ex=5;mk=8}}else if(q<2&&party){p.I[1]+=1.4*ss(0,.4,q);p.O[1]+=1.4*ss(0,.4,q);p.x+=Math.sin(now*40)*.008}}
   if(b.hold&&party){p.I[0]+=.12+(b.exit?Math.sin(q*5)*.16:0)}
   apply(A,p,x,z,ry,to[3]||0,M);A.face(ex,talking&&(talkR==r||talkR=='both'&&party)&&Math.floor(ty*9)%2==0?1:0);A.mark(mk);A.prop(prop);A.emo.scale.setScalar(.9+Math.sin(now*6)*.06);if(A.skin){const u=A.skin.material.uniforms;u.bl.value=red?2:A.bl0;}}
  const J=b.kind=='verdict'?bump(q,2,2.1,2.8,3.4):b.acts.some(a=>META[a.k].shake||['hug','kiss','laugh','dance','clap'].includes(a.k))?bump(q,.4,.6,1.6,2.2):0;room.aud.forEach((g,k)=>{g.position.y=Math.abs(Math.sin(now*8+k))*.16*J+Math.sin(now*1.6+k*2)*.012});
  const low=x=>x&&(x.near||x.exit||x.kind=='order')?1:0,pd=lerp(low(pv||b),low(b),ss(0,.6,q));room.pods.forEach((g,k)=>g.position.set(k?HOME.pc[0]:HOME.npc[0],-.75*pd,1.45))}
 const add=(p,o)=>{for(const k of['hx','hy','hz','lean','y','sq','roll','ry','lI','lO','z','x'])p[k]+=o[k];for(let j=0;j<2;j++){p.I[j]+=o.I[j];p.O[j]+=o.O[j]}if(o.R)p.R=o.R};
 function apply(A,p,x,z,ry,y,M){const B=A.box;B.position.set(x+p.x,FLOOR+y+p.y,z+p.z);B.rotation.set(0,ry+M*p.ry,0);A.root.rotation.set(p.lean*.8,0,-M*p.roll);const s=1-p.sq,e=1+p.sq*.55;B.scale.set(e,s,e);
  const inn=M>0?A.aR:A.aL,out=M>0?A.aL:A.aR,arm=(a,v)=>{const R1=a==A.aR?1:-1;const f=clamp(v[1],-.6,1.7),h=clamp(v[0],-.3,1.8),g=Math.min(1,Math.abs(f)*.55+Math.max(0,h)*.75);a.rotation.set(0,-R1*f*.92,R1*(h<1?h*.8:.8+(h-1)*.28));a.scale.set(1+.95*g+.6*Math.max(0,h-1),1+.22*g,1+.22*g);if(!a.userData.p)a.userData.p=a.position.clone();a.position.copy(a.userData.p);a.position.x+=R1*(.13*Math.max(0,h)+.05*g);a.position.z+=.3*g;a.position.y+=.05*g};arm(inn,p.I);arm(out,p.O);if(p.R)arm(A.aR,p.R);
  const li=M>0?A.lR:A.lL,lo=M>0?A.lL:A.lR;li.rotation.x=p.lI;lo.rotation.x=p.lO;A.neck.rotation.set(p.hx,(p.hyA||0)+M*p.hy,-M*p.hz)}
 /* 증거 화면 */
 function evid(b,pv,q){const on=b.kind=='ev',was=pv&&pv.kind=='ev',k=on?(was?1:ss(0,.55,q)):was?1-ss(0,.5,q):0;room.scr.visible=k>0;room.scr.position.y=lerp(9.4,3.65,k);const e=on?b:was?pv:null;if(e&&lastEv!==e.bi){lastEv=e.bi;paint(room.cv,e,P,(r,ex,o)=>{const c=snap(C[r],ex,o);fit();return c});room.tx.needsUpdate=true}}
 return api}

/* 증거 한 장 그리기 */
function paint(cv,e0,P,snap){const e={...e0,text:e0.full||e0.text};const c=cv.getContext('2d'),W=cv.width,H=cv.height,F='"Gowun Dodum","Apple SD Gothic Neo",sans-serif',J='Jua,"Apple SD Gothic Neo",sans-serif',who=e.foc=='pc'?'pc':'npc';c.save();c.clearRect(0,0,W,H);
 const wrap=(t,w,n=9)=>{const L=[];let l='';for(const ch of t){if(c.measureText(l+ch).width>w){const k=l.lastIndexOf(' ');if(k>l.length*.5){L.push(l.slice(0,k));l=l.slice(k+1)+ch}else{L.push(l);l=ch.trim()}}else l+=ch}if(l)L.push(l);return L};const fitW=(t,w,n,z,ff=F)=>{let L;for(;z>20;z-=2){c.font=z+'px '+ff;L=wrap(t,w);if(L.length<=n)break}return[L,z]};
 const rr=(x,y,w,h,r,f)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()},tag=(t,f='#c5355f',k='#fff')=>{c.font='46px '+J;const w=c.measureText(t).width+48;rr(28,26,w,70,14,f);c.fillStyle=k;c.textBaseline='middle';c.fillText(t,52,62)};
 const nm='증거 '+(e.no||'')+(e.no?' ':'')+(e.title&&e.title!='증거'?'· '+e.title:'');
 if(e.type=='cctv'){const im=snap(who,0,{w:640,h:400,gray:1,bg:'#5d6b66',pit:.42,vw:4.4,vh:4.2,y:-.1,ry:-.5});c.drawImage(im,0,0,W,H);c.fillStyle='rgba(20,40,34,.28)';c.fillRect(0,0,W,H);c.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<H;y+=6)c.fillRect(0,y,W,2);c.strokeStyle='#e9fff0';c.lineWidth=5;[[24,120,1,1],[W-24,120,-1,1],[24,H-150,1,-1],[W-24,H-150,-1,-1]].forEach(([x,y,a,b])=>{c.beginPath();c.moveTo(x+a*56,y);c.lineTo(x,y);c.lineTo(x,y+b*56);c.stroke()});
  const tm=e.text.match(/(새벽|오전|오후|밤|저녁|아침)?\s*(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분)?/);c.font='40px "Courier New",monospace';c.fillStyle='#e9fff0';c.textAlign='right';c.textBaseline='middle';const h=tm?(+tm[2]%12+(/오후|저녁|밤/.test(tm[1]||'')?12:0)):0;c.fillText((tm?String(h).padStart(2,'0')+':'+String(tm[3]||0).padStart(2,'0')+':07  ':'')+'CAM 01',W-60,62);c.textAlign='left';c.beginPath();c.arc(W-36,62,12,0,7);c.fillStyle='#ff4a4a';c.fill();cap()}
 else if(e.type=='chat'){c.fillStyle='#cfe0ee';c.fillRect(0,0,W,H);const Q=[...e.text.matchAll(/["“「『]([^"”」』]+)["”」』]/g)].map(m=>m[1]),rest=e.text.replace(/["“「『][^"”」』]+["”」』]/g,'').replace(/[\/·,]+/g,' ').replace(/[()（）]/g,'').replace(/\s+/g,' ').trim();if(Q.length){let y=118;const me=/^/.test('')&&e.foc=='npc'?'npc':'pc';const M=Q.slice(0,8),lim=H-(rest?104:24);let z=50,B;for(;z>16;z-=2){c.font=z+'px '+F;B=M.map(t=>wrap(t,700));if(y+B.reduce((q,L)=>q+L.length*z*1.24+z*1.05,0)<lim)break}const lh=z*1.24;B.forEach((L,i)=>{const w=Math.max(...L.map(l=>c.measureText(l).width))+52,h=L.length*lh+z*.6,r=i%2==0,x=r?W-w-40:40;rr(x,y,w,h,24,r?'#ffe36a':'#ffffff');c.fillStyle='#3a2a40';c.textBaseline='top';L.forEach((l,j)=>c.fillText(l,x+26,y+z*.36+j*lh));y+=h+z*.42});if(rest){const[L]=fitW(rest,W-160,2,40);L.forEach((l,j)=>{c.textAlign='center';c.fillStyle='#4a5a72';c.textBaseline='middle';c.fillText(l,W/2,H-64+(j-(L.length-1)/2)*42);c.textAlign='left'})}}else big(e.text)}
 else if(e.type=='photo'){c.fillStyle='#d9b48a';c.fillRect(0,0,W,H);c.fillStyle='rgba(120,80,40,.10)';for(let i=0;i<260;i++)c.fillRect((i*197)%W,(i*331)%H,5,5);c.save();c.translate(285,350);c.rotate(-.05);rr(-215,-225,430,470,8,'#fffdf8');c.drawImage(snap(who,0,{w:400,h:380,bg:'#ffe9c9',ry:.1}),-190,-200,380,360);c.restore();c.beginPath();c.arc(285,118,17,0,7);c.fillStyle='#d9385f';c.fill();c.save();c.translate(765,365);c.rotate(.025);rr(-225,-190,450,390,6,'#fff6bf');c.fillStyle='#4a3340';c.textBaseline='top';let z=50,L;for(;z>20;z-=2){c.font=z+'px '+F;L=wrap(e.text,390);if(L.length*z*1.33<350)break}L.forEach((l,j)=>c.fillText(l,-195,-165+j*z*1.33));c.restore()}
 else{c.fillStyle='#efe3d2';c.fillRect(0,0,W,H);rr(70,120,W-140,H-160,6,'#fffdf6');c.strokeStyle='#e3d6c6';c.lineWidth=2;for(let y=212;y<H-50;y+=66){c.beginPath();c.moveTo(110,y);c.lineTo(W-110,y);c.stroke()}big(e.text,176)}
 tag(nm.trim());
 function big(t,y0=170){c.fillStyle='#40303f';c.textBaseline='middle';fitW(t,W-240,6,46)[0].forEach((l,j)=>c.fillText(l,120,y0+8+j*66))}
 function cap(){const[L,z]=fitW(e.text,W-100,4,48),h=L.length*z*1.3+36;c.fillStyle='rgba(12,22,20,.78)';c.fillRect(0,H-h,W,h);c.fillStyle='#fff';c.textBaseline='middle';L.forEach((l,j)=>c.fillText(l,50,H-h+18+z*.65+j*z*1.3))}
 c.restore()}
