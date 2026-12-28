'use strict';
/* 고른 설정(state)으로 캐릭터를 조립. 얼굴형과 비율은 항상 같음 */
/* ───────── 조립. 얼굴, 몸통, 비율은 모두 같음 ───────── */
/* 포즈: a = 왼팔/오른팔이 지나는 점(어깨 뒤 두 점, 바깥쪽이 +), leg = 다리 회전 */
const A0=[[.6,-.905,.02],[.87,-1.045,.05]],AU=[[.68,-.86,.06],[.9,-.69,.12]];
const POSE=[
{n:'차렷',a:[A0,A0]},{n:'만세',a:[AU,AU]},{n:'손 흔들기',a:[A0,[[.74,-.86,.06],[1.03,-.66,.14]]],wave:1},{n:'손 모으기',a:[[[.6,-.95,.3],[.3,-1.03,.58]],[[.6,-.95,.3],[.3,-1.03,.58]]]},
{n:'브이',a:[A0,[[.76,-.9,.2],[1.07,-.68,.42]]],vee:1},{n:'앉기',a:[[[.62,-.95,.12],[.66,-1.13,.38]],[[.62,-.95,.12],[.66,-1.13,.38]]],leg:[[-1.35,.3,0],[-1.35,.3,0]],y:-.15},
{n:'점프',a:[AU,AU],leg:[[.7,0,.35],[.15,0,.5]],jump:1},{n:'허리에 손',a:[[[.86,-.9,-.02],[.66,-1.14,.2]],[[.86,-.9,-.02],[.66,-1.14,.2]]]},
{n:'달리기',a:[[[.6,-.95,.2],[.56,-.93,.5]],[[.64,-.94,-.12],[.72,-1.06,-.36]]],leg:[[.95,0,.05],[-.75,0,.05]],lean:.1,y:.04}];
const HMODE=[{n:'단색'},{n:'끝 투톤'},{n:'반반'},{n:'안쪽 염색'},{n:'브릿지'}];
const HG=g=>at(g,0,.03,-.02,0,0,0,[1.05,1.23,1.05]);
/* 얼굴의 이목구비만. 표정을 바꿀 때 이것만 새로 만듦 */
function faceGroup(s){const head=grp(),EX=EXPR[s.ex];
 mir(q=>head.add(eye(q,s)));MOUTH[s.mo].f(s.cMouth).forEach(([p,c],i)=>head.add(mesh(fan(p,.003+i*.008,.014+i*.008),c,{f:0,spec:0,glow:.5})));
 const B=BROW[s.brow];if(B.p)mir(q=>head.add(mesh(fan(ribbon(B.p.map(([x,y])=>[q*(CX+x),-.06+y]),B.w),.003,.016),s.cBrow,{f:0,spec:0,glow:.4})));
 const spot=(p,c,l=.012)=>head.add(mesh(fan(p,.003,l),c,{f:0,glow:.6,spec:0})),M=s.mark;
 if(M.mole)spot(ov(CX+.17,-.6,.02,.02,0,10),DK);if(M.mole2)spot(ov(-.15,-.66,.017,.017,0,10),DK);if(M.freck)mir(q=>[[-.08,0],[0,.035],[.07,0],[.0,-.03]].forEach(p=>spot(ov(q*.42+p[0],-.55+p[1],.013,.011,0,8),'#c9835f')));
 if(M.band){spot(ribbon([[-.13,-.44],[.13,-.44]],.045),'#eec08e',.018);spot(ribbon([[-.03,-.44],[.03,-.44]],.028),'#fae3c2',.026)}if(M.tear)mir(q=>spot(DROP.map(([x,y])=>[q*(CX+.02)+x*.26,-.63+y*.22]),'#8fd4f7',.03));
 if(EX.tear)mir(q=>{spot(ribbon([[q*(CX-.02),-.5],[q*(CX+.01),-.62],[q*(CX+.0),-.7]],.05,8),'#8fd4f7',.03);spot(ov(q*(CX+.02),-.53,.016,.03,0,10),'#ffffff',.04)});
 if(EX.sweat)head.add(at(mesh(ext(DROP,.1,.05),'#7cc7f2',{spec:.3}),1.32,.55,.85,0,.3,.2,.5));
 return head}
function build(s,pose){FACET=s.look==1?1:0;VOL=0;const root=grp(),tx=[],PO=pose||POSE[s.arm],EX=EXPR[s.ex];
 /* 파츠마다 이름 붙은 독립 오브젝트 */
 const part=(n,to=root)=>{const g=grp();g.name=n;to.add(g);return g};
 const neck=part('머리 전체'),trunk=part('몸 전체');let head=part('얼굴',neck),body=part('몸통',trunk);
 const skin=s.cSkin,SO={f:.12,spec:.03};
 head.add(mesh(FG.clone(),skin,{skin:1,spec:.045,bl:s.bl,bcol:s.cBlush}));
 if(s.bald||BACK[s.back].ear)mir(q=>head.add(mesh(tubeAlong([V(q*.92,-.34,-.06),V(q*1.0,-.34,-.05),V(q*1.08,-.335,-.05),V(q*1.135,-.33,-.06)],t=>ring([.17,.215,.2,.1][Math.min(3,Math.round(t*3))],10).map(([a,b])=>[a*1.12,b*.72]),()=>V(0,0,1),{n:3}),skin,SO)));
 /* 머리 */
 head=part('머리카락',neck);
 const md=s.hmode,c2=md&&md!=3?s.cHair2:s.cHair,ho={c2,inn:md==3?s.cHair2:shade(s.cHair,-.3),hair:s.shine?2:1,f:0,spec:0};
 if(!s.bald){const K=BACK[s.back];PART=FRONT[s.front].c??null;QUIFF=FRONT[s.front].q||0;const hem=joinHem(FRONT[s.front].h,K.curl?curlSide(K.curl):K.h,K.ear,FRONT[s.front].q),lv=s.str??1,q={mode:md,taper:K.t};if(lv&&useMane(FRONT[s.front],K)){const M=mane(FRONT[s.front],K,hem,{lv,md,dn:1});head.add(mesh(M.base,shade(s.cHair,-.07),{...ho,c2:shade(c2,-.07)}));head.add(mesh(M.locks,s.cHair,ho))}else{head.add(mesh(K.curl?curlHair(K.curl,FRONT[s.front].h,md):hairShell(hem,q),s.cHair,ho));if(K.curl)q.sm0=curlHair.sm;if(lv){(lv<2||EARS.some(k=>s.deco[k])?[]:FRONT[s.front].w||[]).forEach(p=>head.add(mesh(sweep(Math.abs(p[3][0])>1.3?p.map(([x,y,z])=>[x*.75,y,z]):p,[.02,.016,.012,.003],{n:16,seg:5}),s.cHair,ho)));strands(hem,q,lv,K.ear&&FRONT[s.front].s?FRONT[s.front].s.filter(a=>Math.abs(a[2])<58):FRONT[s.front].s,K.s).forEach(g=>head.add(mesh(g,s.cHair,ho)));(K.p||[]).forEach(p=>head.add(mesh(spikeGeo(p),s.cHair,ho)));}}
  const mm=q=>md==2&&q>0?1:0,sq=p=>p.map(([x,y,z])=>[x,y<-.5?-.5+(y+.5)*.7:y,z]);
  const L=(p,r,o={})=>mesh(sweep(sq(p),r,{seg:8,ref:[0,0,1],...o,tip:md==1,m:mm(p[p.length-1][0])}),s.cHair,{...ho,inn:s.cHair}),Bn=(x,y,z,a,b,c)=>at(mesh(blob(x,y,z,9,6),md==2&&a>0?s.cHair2:s.cHair,ho),a,b,c),g=grp();
  if(ROPE[s.tie])ROPE[s.tie]((x,m)=>head.add(at(mesh(x,s.cHair,{...ho,...(md==2&&m[0]>0?{c2:s.cHair2}:{})}),...m)),(x,m)=>head.add(at(mesh(x,s.cTie),...m)));else if(TAIL[s.tie])tail(s.tie,x=>head.add(mesh(x,s.cHair,ho)),x=>{const m=mesh(x.geometry,s.cTie);m.position.copy(x.position);m.quaternion.copy(x.quaternion);head.add(m)},md);else(TIE[s.tie].f?.(L,Bn)||[]).forEach(m=>g.add(m));(AHO[s.aho].f?.(L)||[]).forEach(m=>g.add(m));
  const tp={1:[[0,.75,-1]],2:[[0,-.66,-.92]],3:mir(q=>[q*1.02,.66,-.1]),4:mir(q=>[q*1.06,-.48,.01]),5:mir(q=>[q*.93,-1.52,.4]),8:mir(q=>[q*1.1,-.31,0]),9:[[1.07,.37,-.18]],10:[[1.0,-.66,.12]]}[TAIL[s.tie]||ROPE[s.tie]?0:s.tie]||[];sq(tp).forEach(p=>g.add(at(mesh(blob(.17,.13,.17,8,4),s.cTie),...p)));head.add(HG(g))}
 PART=null;QUIFF=0;head=part('머리 장식',neck);body=part('소품',trunk);
 {const g=grp();for(const[id,c]of Object.entries(s.deco)){if(EARS.includes(id)){const h=s.hmode,hc=q=>h==2&&q>0?s.cHair2:s.cHair;DECO[id][2](hc,{hair:s.shine?2:1,f:0,spec:0}).forEach(m=>head.add(m))}else if(DECO[id])DECO[id][2](c).forEach(m=>g.add(m));if(PROP[id])PROP[id][2](c).forEach(m=>head.add(m));if(NECK[id])NECK[id][2](c).forEach(m=>body.add(m));if(BACKP[id])body.add(at(grp(...BACKP[id][2](c,0,{t:.5,l:.2,w:1})),0,id=='angel'||id=='devil'?-.58:-.67,-.2,0,0,0,id=='angel'||id=='devil'?1.75:1.25))}head.add(HG(g))}
 if(EMO[s.emo].f)head.add(at(grp(...EMO[s.emo].f()),-1.55,.95,.7,0,0,0,1.15));
 /* 옷 */
 body=part('상의',trunk);
 const TP=TOP[s.top],tex=clothTex(s,TP);tx.push(tex);const to={tex,box:[-.72,-.79-1.44,1.44,1.44],spec:.02,f:.2,inn:shade(s.cTop,-.35)},bl=(a,c,o={},n=16)=>body.add(mesh(tube(a.map(([y,x,z,w=0])=>[y,x,z,o.x||0,w]),n,{sq:o.sq||2.7,...(o.t||{})}),c,o));
 const dr=TP.sk>0,hem=dr?0:TP.hem||0,fl=TP.fl||0,skt=BOT[s.bot].sk&&!dr,hY=skt&&hem<=.1?-1.2:Math.max(-1.47,-1.25-hem*.62),tr=[[-.66,.3,.26],[-.74,.42,.33],[-.84,.52,.385],[-1,.585,.425]];
 if(dr){bl([...tr,[-1.13,.615,.45],[-1.27,.7,.53],[-1.42,.8,.62]],s.cTop,{...to,t:{bot:0}},18);bl([[-1.405,.795,.615],[-1.445,.825,.645]],s.cTop2,{t:{top:0,bot:0}},18)}
 else{if(hY<-1.16)tr.push([-1.14,.63+fl*.3,.457+fl*.3]);tr.push([hY+.02,.65+fl*.8,.47+fl*.7],[hY,.645+fl*.8,.465+fl*.7]);bl([...tr,...(hem>.1?[]:[[hY-.012,.61,.43]])],s.cTop,{...to,t:{bot:hem>.1?0:1}})}
 if(TP.neck)bl([[-.7,.38,.31],[-.76,.45,.36],[-.8,.49,.375]],TP.ep?s.cTop2:shade(s.cTop,-.08),{t:{top:0,bot:0}});
 if(TP.hood)body.add(mesh(tubeAlong([V(-.2,-.86,.42),V(-.46,-.79,.2),V(-.5,-.8,-.14),V(-.28,-.88,-.42),V(0,-.92,-.5),V(.28,-.88,-.42),V(.5,-.8,-.14),V(.46,-.79,.2),V(.2,-.86,.42)],t=>ring(lerp(.05,.14,Math.sin(t*Math.PI)**1.2),8,.9,.5),c=>V(c.x,.35,c.z),{n:18}),shade(s.cTop,-.06),{f:.2}));
 if(TP.cape)body.add(at(mesh(ext([[-.42,0],[.42,0],[.42,-.24],[-.42,-.24]],.04,.02),s.cTop2),0,-.83,-.43,-.06));
 if(TP.ep)mir(q=>body.add(at(mesh(blob(.14,.05,.13,8,4),s.cTop2),q*.5,-.8,0,0,0,-q*.3)));
 const hands=[];let wave=null;[-1,1].forEach((q,i)=>{const S=[.42,-.86,PO.a[i][1][2]>.3?.05:0],a=[S,...PO.a[i]].map(p=>V(q*p[0],p[1],p[2])),cv=new T.CatmullRomCurve3(a),pt=t=>cv.getPoint(t),nr=()=>V(0,.2,1);
  const pv=part(q<0?'왼팔':'오른팔',trunk);pv.position.set(q*S[0],S[1],S[2]);body=grp();body.position.set(-q*S[0],-S[1],-S[2]);pv.add(body);if(PO.wave&&q>0)wave=pv;
  if(PO.vee&&q>0){const p=pt(1);[-1,1].forEach(e=>body.add(mesh(sweep([[p.x+e*.03,p.y+.05,p.z],[p.x+e*.065,p.y+.15,p.z+.01],[p.x+e*.1,p.y+.25,p.z+.01]],[.04,.042,.03],{seg:7}),skin,SO)));body.add(mesh(sweep([[p.x-.07,p.y,p.z+.08],[p.x+.0,p.y+.02,p.z+.13]],[.035,.03],{seg:6,n:2}),skin,SO))}
  body.add(mesh(tubeAlong(a,t=>ring(.1,8),nr,{n:5}),skin,SO));
  body.add(mesh(tubeAlong([.8,.9,1.0,1.08].map(t=>t<=1?pt(t):pt(1).addScaledVector(cv.getTangent(1),.055)),t=>ring([.1,.128,.12,.06][Math.min(3,Math.round(t*3))],9),nr,{n:3}),skin,SO));hands.push(pt(1).addScaledVector(cv.getTangent(1),.03));
  if(TP.sl){const e=TP.sl>.9?.8:.55,w=TP.sr/.1,sc=TP.sk&&TP.sl<.5?[.13,.2,.15]:[.13*w,.15*w,.165*w];body.add(mesh(tubeAlong([pt(0),pt(e/2),pt(e)],t=>{const f=t*2,i=Math.min(1,f|0);return ring(lerp(sc[i],sc[i+1],f-i),9)},nr,{n:4}),s.cTop,{f:.2,spec:.02}));
   if(['메이드복','져지','제복','세일러복','파자마'].includes(TP.n))body.add(mesh(tubeAlong([pt(e-.09),pt(e+.02)],()=>ring(sc[2]*1.07,10),nr,{n:1}),s.cTop2,{f:.2}))}});
 body=part('손에 든 것',wave||trunk);if(wave)body.position.set(-wave.position.x,-wave.position.y,-wave.position.z);
 if(HOLD[s.hold].f){const g=grp(...HOLD[s.hold].f());body.add(at(g,hands[1].x+.04,hands[1].y+.02,hands[1].z+.08,0,0,0,1.15))}
 /* 하의, 양말, 신발 */
 body=part('하의',trunk);
 const BT=BOT[s.bot],bi={...{},f:.2,spec:.02,inn:shade(s.cBot,-.45)},pant=dr?'#fffaf5':s.cBot;
 if(!BT.sk||dr)bl([[-1.18,.58,.42],[-1.3,.605,.432],[-1.38,.54,.385],[-1.43,.4,.31],[-1.455,.33,.265]],pant,bi);
 else{const y=BT.long?-1.52:BT.pl?-1.42:-1.44;const w=hem>.1?.86:1;bl([[-1.165,.672*w,.492*w],[-1.21,.678*w,.498*w],[-1.29,.7*w,.525*w],[y,(BT.long?.77:.79)*w,(BT.long?.6:.61)*w]],s.cBot,{...bi,t:{bot:0,pleat:BT.pl?.07:0}},BT.pl?28:18);bl([[-1.18,.58,.42],[-1.38,.5,.36],[-1.44,.33,.26]],shade(s.cBot,-.3),bi)}
 [-1,1].forEach((q,i)=>{const x=q*.158;{const pv=part(q<0?'왼다리':'오른다리',trunk),L=PO.leg?.[i];pv.position.set(x,-1.38,0);if(L)pv.rotation.set(L[0],q*L[1],q*L[2]);body=grp();body.position.set(-x,1.38,0);pv.add(body)}const lg=(a,c,o={})=>bl(a,c,{x,sq:2.4,f:.2,...o},11);
  lg([[-1.4,.115,.13],[-1.52,.11,.125]],skin);
  if(BT.l&&!dr){const L=BT.l>.6,w=BT.r2?.165:BT.cuff?.15:BT.l>.88&&BT.r<.1?.128:.14;lg([[-1.38,w,w*1.1],[L?-1.5:-1.435,w*(BT.r2?1.1:1),w*1.15*(BT.r2?1.1:1)]],s.cBot,bi);if(BT.cuff)lg([[-1.47,.158,.175],[-1.505,.15,.165]],shade(s.cBot,-.25))}
  if(s.sock){lg([[s.sock==1?-1.455:-1.41,.128,.142],[-1.52,.125,.138]],s.cSock);if(s.sock==3)lg([[-1.435,.133,.147],[-1.455,.133,.147]],'#ff8fa3');if(s.sock==4)lg([[-1.4,.145,.155],[-1.48,.175,.19]],s.cSock)}
  const c=s.cShoe,S=(a,k=c)=>bl(a,k,{x,sq:2.5,f:.2,spec:.08},13),base=[[-1.475,.09,.1,.02],[-1.49,.135,.17,.03],[-1.54,.152,.21,.045],[-1.605,.155,.22,.05]];
  if(s.shoe==6)S([[-1.5,.09,.11,.01],[-1.53,.125,.16,.03],[-1.6,.13,.175,.04]],skin);
  else if(s.shoe==4){S([[-1.44,.12,.14,.02],[-1.48,.175,.21,.05],[-1.56,.19,.245,.065],[-1.61,.18,.235,.065]]);mir(e=>{body.add(at(mesh(blob(.035,.1,.03,7,4),c),x+e*.06,-1.38,.13,-.25,0,-e*.3));body.add(at(mesh(blob(.014,.017,.01,6,3),DK),x+e*.05,-1.51,.292))})}
  else{S(base);if(s.shoe==0){S([[-1.565,.162,.23,.05],[-1.618,.162,.23,.05]],'#ffffff');body.add(at(mesh(blob(.06,.02,.05,7,3),'#fff'),x,-1.49,.16,.3))}else S([[-1.595,.16,.228,.05],[-1.62,.158,.225,.05]],shade(c,-.5));
   if(s.shoe==5)body.add(at(mesh(blob(.13,.022,.05,8,3),shade(c,-.25)),x,-1.485,.12,.3));if(s.shoe==2||s.shoe==3)lg([[s.shoe==2?-1.44:-1.4,.165,.185],[-1.5,.155,.18]],c,{spec:.08})}});
 neck.rotation.z=(s.tilt||0)*.25;if(PO.lean)trunk.rotation.x=PO.lean;
 root.userData={head:neck,wave,jump:PO.jump,y0:(PO.y||0)+(PO.jump?.32:0),low:-1.62,tx,z0:neck.rotation.z};const sz=1+(s.size||0)*.16;root.scale.setScalar(sz);root.userData.y0+=1.62*(sz-1);root.userData.sz=sz;root.position.y=root.userData.y0;return root}
function kill(g){g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});g.userData.tx.forEach(t=>t.dispose())}

