'use strict';
/* 둘이 함께: 두 번째 캐릭터의 자리, 둘이 맞춘 포즈, 함께 쓰는 소품 */
/* 팔은 [안쪽 팔, 바깥 팔]. 안쪽 = 상대가 있는 쪽 */
const DN=[[.6,-.905,.02],[.87,-1.045,.05]],HIP=POSE[7].a[0],FW=[[.58,-.92,.4],[.36,-.92,.86]],CR=[[.6,-.95,.3],[.12,-1.0,.6]],SITL=[[-1.35,.3,0],[-1.35,.3,0]];
const du=(inn,out,o={})=>({inn,out,...o});
/* a = 왼쪽 캐릭터, b = 오른쪽 캐릭터. x,z 자리 / ry 몸 방향(+면 상대 쪽) / tl 고개(+면 상대 쪽) / ex 어울리는 표정 */
const DUO=[
{n:'나란히 서기',ex:[0,0],a:du(DN,DN,{x:1.28,ry:.12}),b:du(DN,DN,{x:1.28,ry:.12})},
{n:'손잡기',ex:[1,1],a:du([[.8,-.95,.1],[1.4,-1.08,.14]],DN,{x:1.2,tl:.06}),b:du([[.8,-.95,.1],[1.4,-1.08,.14]],DN,{x:1.2,tl:.06})},
{n:'꼭 안기',ex:[2,1],heart:1,a:du(FW,FW,{x:1.0,ry:1.02,tl:.12}),b:du(FW,FW,{x:1.0,ry:1.02,tl:-.05,z:-.1})},
{n:'하이파이브',ex:[7,1],a:du([[.82,-.9,.3],[1.28,-.66,.72]],HIP,{x:1.28,ry:.3}),b:du([[.82,-.9,.3],[1.28,-.66,.72]],HIP,{x:1.28,ry:.3})},
{n:'등 맞대기',ex:[0,3],a:du(CR,CR,{x:1.08,ry:-1.05,tl:.08}),b:du(CR,CR,{x:1.08,ry:-1.05,tl:.08})},
{n:'기대어 앉기',ex:[2,0],heart:1,a:du(POSE[5].a[0],POSE[5].a[0],{x:1.13,y:-.15,leg:SITL,tl:.14}),b:du(POSE[5].a[0],POSE[5].a[0],{x:1.13,y:-.15,leg:SITL,tl:.1})},
{n:'우산 같이 쓰기',ex:[0,1],prop:'umbrella',a:du([[.8,-.92,.3],[1.3,-.92,.6]],DN,{x:1.2,ry:.08}),b:du(CR,CR,{x:1.2,ry:.15,tl:.1})},
{n:'귓속말',ex:[6,5],a:du([[.7,-.9,.35],[.72,-.72,.86]],DN,{x:1.12,ry:.75,z:.05,tl:-.05}),b:du(DN,CR,{x:1.2,ry:.1,tl:.14})},
{n:'고백하기',ex:[2,5],prop:'heart',a:du(FW,FW,{x:1.45,ry:.95,y:-.12,leg:[[-1.3,0,0],[1.35,0,0]]}),b:du([[.6,-.9,.35],[.24,-.74,.9]],[[.6,-.9,.35],[.24,-.74,.9]],{x:1.3,ry:.6})},
{n:'빙글빙글 춤',ex:[1,7],a:du([[.8,-.88,.25],[1.28,-.7,.62]],[[.68,-.86,.02],[.98,-.82,-.05]],{x:1.25,ry:.45,rz:.07,leg:[[0,0,.35],[0,0,0]]}),b:du([[.8,-.88,.25],[1.28,-.7,.62]],[[.68,-.86,.02],[.98,-.82,-.05]],{x:1.25,ry:.45,rz:-.07,leg:[[0,0,0],[0,0,.35]]})},
{n:'같이 점프',ex:[7,7],a:du(AU,AU,{x:1.25,jump:1,leg:POSE[6].leg}),b:du(AU,AU,{x:1.25,jump:1,ph:.9,leg:POSE[6].leg})},
{n:'볼 꼬집기',ex:[3,4],a:du([[.62,-.86,.5],[.5,-.68,1.2]],[[.62,-.86,.5],[.5,-.68,1.2]],{x:1.12,ry:1.1}),b:du([[.7,-.88,.1],[.95,-.95,.2]],[[.7,-.88,.1],[.95,-.95,.2]],{x:1.12,ry:.5})},
{n:'으르렁 말다툼',ex:[3,3],prop:'spark',a:du(HIP,HIP,{x:1.2,ry:1.05,lean:.08}),b:du(HIP,HIP,{x:1.2,ry:1.05,lean:.08})},
{n:'잡기 놀이',ex:[7,5],a:du([[.62,-.9,.45],[.6,-.86,.95]],[[.62,-.9,.45],[.6,-.86,.95]],{x:1.4,ry:1.15,lean:.14,leg:POSE[8].leg}),b:du(POSE[8].a[0],POSE[8].a[1],{x:1.4,ry:-1.15,lean:.12,leg:POSE[8].leg})},
{n:'뒤에 숨기',ex:[3,5],a:du([[.8,-.9,.05],[1.08,-.92,.1]],[[.8,-.9,.05],[1.08,-.92,.1]],{x:.35,z:.75}),b:du([[.55,-.9,.35],[.4,-.9,.72]],[[.55,-.9,.35],[.4,-.9,.72]],{x:.95,z:-.75,tl:-.16})},
{n:'업어 주기',ex:[1,2],a:du([[.6,-.98,-.1],[.62,-1.1,-.4]],[[.6,-.98,-.1],[.62,-1.1,-.4]],{x:0,z:.4,lean:.05}),b:du([[.55,-.9,.4],[.42,-.95,.8]],[[.55,-.9,.4],[.42,-.95,.8]],{x:0,z:-.62,y:1.92,leg:[[-1.1,.45,0],[-1.1,.45,0]],tl:.1})},
{n:'머리 위에 앉기',ex:[0,7],a:du(DN,DN,{x:0}),b:du(AU,AU,{x:0,y:2.77,z:-.05,leg:SITL}),tall:1},
{n:'인증샷 브이',ex:[6,1],a:du(POSE[4].a[1],HIP,{x:1.16,ry:.1,tl:.12,vee:0}),b:du(HIP,POSE[4].a[1],{x:1.16,ry:.1,tl:.12,vee:1})}];
const DPROP={
umbrella:()=>at(grp(...HOLD.find(h=>h.n=='우산').f()),0,-.26,.55,0,0,0,2.75),
heart:()=>at(mesh(ext(HEART,.2,.08),'#ff4d78',{spec:.2}),-.12,-.7,1.0,0,.2,0,.55),
spark:()=>grp(at(mesh(ext(ngon(10,.34,.13),.07,.02),'#ffd23c',{glow:.4}),0,-.2,.75,0,0,.2))};
/* 동그란 머리끼리 겹치지 않게 조금 벌림 */
DUO.forEach(d=>[d.a,d.b].forEach(p=>{p.x+=p.x>=1.1?.22:p.x>=1?.18:0}));
const duoOf=w=>DUO[w.dp]||DUO[0];
/* 두 캐릭터를 자리에 놓고 하나의 그룹으로 */
function buildDuo(w){const D0=duoOf(w),G2=grp(),chars=[D0.a,D0.b].map((p,k)=>{const sg=k?-1:1,s=w.a[k],
  po={a:k?[p.inn,p.out]:[p.out,p.inn],leg:p.leg&&(k?[p.leg[1],p.leg[0]]:p.leg),y:p.y||0,jump:p.jump,lean:p.lean,vee:p.vee!=null},g=build(s,po),u=g.userData;
  g.position.x=-sg*(p.x+(p.x>.5?(w.gap||0)*.3:0));g.position.z=p.z||0;g.rotation.y=sg*(p.ry||0);g.rotation.z=p.rz||0;u.ph=p.ph||0;u.z0-=sg*(p.tl||0);u.head.rotation.z=u.z0;
  if(D0.tall&&k)u.y0+=1.62*2*(w.a[0].size||0)*.16;g.position.y=u.y0;G2.add(g);return g});
 if(D0.heart)G2.add(at(grp(...EMO[2].f()),0,1.36,.5,0,0,0,1.1));if(D0.prop)G2.add(DPROP[D0.prop]());
 G2.userData={duo:chars,tx:chars.flatMap(g=>g.userData.tx),y0:0};return G2}
function duoView(w,u,face){const D0=duoOf(w),h=Math.max(...w.a.map((s,k)=>tall(s)+(k&&D0.b.y>.5?D0.b.y:0)+(s.size||0)*.5)),t=1.56+h+(D0.prop=='umbrella'?1.35:D0.heart?.35:0)+(D0.a.jump?.4:0),x=Math.max(D0.a.x,D0.b.x)+Math.max(0,w.gap||0)*.3,W=2*x+3.0+(w.a.some(s=>[3,4,9,10].includes(s.tie)||s.deco.straw||s.deco.witch)?1:0);
 if(face)return{y:(t-1.0)/2,h:t+1.05,w:Math.min(W,5.6),lw:460};return{y:(t-1.75)/2,h:t+2.0,w:W,lw:560}}
