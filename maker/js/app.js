'use strict';
/* 화면 동작: 상태, 되돌리기, 메뉴, 파츠 카드, 뷰어 조작, 저장 */
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);k.forEach(x=>x!=null&&x!==false&&e.append(x));return e};
const IC={pre:'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z',face:'M12 3a9 9 0 100 18 9 9 0 000-18zM8.5 10v1.5M15.5 10v1.5M8.5 15c2 2 5 2 7 0',act:'M12 7a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM4 5l5 4.5h6L20 5M9.5 9.5V15L7 22M14.500 9.500V15l2.500 7M9.500 15h5',hair:'M4 14C3 6 8 3 12 3s9 3 8 11M4 14l2-3 2 2 2-4 3 4 3-4 2 3 2-1M6 14v2a6 6 0 0012 0v-2',deco:'M12 12c-3-4-8-5-8-1s5 5 8 1zM12 12c3-4 8-5 8-1s-5 5-8 1zM11 13l-3 7M13 13l3 7',top:'M8 3L3 6l2 5 2-1v10h10V10l2 1 2-5-5-3c-1 2.500-7 2.500-8 0z',prop:'M5 9h14l1 11H4zM8.500 9V7a3.500 3.500 0 017 0v2M9 13a3 3 0 006 0',duo:'M12 20c-6-4-9-7-9-11a4.500 4.500 0 019-1 4.500 4.500 0 019 1c0 4-3 7-9 11zM8 11h.01M16 11h.01M10 14c1.300 1 2.700 1 4 0',bg:'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 4M15.500 9.500h.01',
box:'M4 4h16v5H4zM5 9v11h14V9M10 13h4',save:'M12 3v12M7 10l5 5 5-5M4 20h16',plus:'M12 5v14M5 12h14',minus:'M5 12h14',pause:'M9 5v14M15 5v14',play:'M8 5l11 7-11 7z',undo:'M9 5L4 10l5 5M4 10h10a6 6 0 010 11h-2',redo:'M15 5l5 5-5 5M20 10H10a6 6 0 000 11h2',dice:'M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01',reset:'M4 5v5h5M4.500 10A8 8 0 1120 13'};
const icon=n=>{const v=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('class','i');v.setAttribute('aria-hidden','true');p.setAttribute('d',IC[n]);v.append(p);return v};
document.querySelectorAll('[data-i]').forEach(b=>b.prepend(icon(b.dataset.i)));

/* ── 상태 ── */
const hot=self.claude?.hot,store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
/* w = 장면 전체. a = 캐릭터 1~2명, i = 지금 꾸미는 캐릭터, dp = 둘이 포즈, gap = 사이 간격. s 는 항상 w.a[w.i] */
const SCN=['bg','cBg','line','look','dot','light','shadow'];
function cleanW(o){if(!o||typeof o!='object')return null;if(!Array.isArray(o.a)){const c=clean(o);return c&&{a:[c],i:0,dp:0,gap:0}}const a=o.a.slice(0,2).map(clean).filter(Boolean);if(!a.length)return null;const n=(v,d)=>typeof v=='number'&&isFinite(v)?v:d;return{a,i:o.i==1&&a[1]?1:0,dp:clamp(Math.round(n(o.dp,0)),0,DUO.length-1),gap:clamp(n(o.gap,0),-1,1)}}
let w=cleanW(hot?.data?.w||store.get('lp3-now')||store.get('lp2-now')||store.get('lp-now'))||{a:[mk(PRE[0].s)],i:0,dp:0,gap:0},s=w.a[w.i],past=[],next=[],tab=hot?.data?.tab||'pre',sub=0,base=null,same=true,match=false,chr=null,wait=0;
hot?.snapshot(()=>({w,tab}));
const duo=()=>w.a.length>1;

/* ── 메뉴: [아이디, 이름, 소분류들] ── */
const G=(k,n,list,view,cols=[],x={})=>({k,n,list,view,cols,...x}),dk=(n,ids,view,x={})=>({multi:'deco',n,ids,view,...x});
const EY=[['cEye','왼쪽 눈 포인트 색',EC],['cEye2','오른쪽 눈 포인트 색',EC]];
const TABS=[
['pre','예시',[{pre:1,n:'예시'}]],
['face','얼굴',[{n:'눈',rng:[['tail','눈꼬리']],also:G('eg','눈동자 색 느낌',[{n:'그라데이션'},{n:'콩 모양'}],'face'),cols:EY},G('mo','입',MOUTH,'mouth',[['cMouth','입 안쪽 색',['#ef8088','#e0483e','#ff9ab4','#b83a5c','#f2a07a','#8c4a6e']]]),G('brow','눈썹',BROW,'face',[['cBrow','눈썹 색',HC]]),G('bl','볼터치',BLUSH,'face',[['cBlush','볼 색',['#ff9c86','#ff7fa8','#ffab7a','#e8627a','#c48af0']]]),{multi:'mark',n:'포인트',src:MARK,view:'face'},{n:'피부',rng:[],cols:[['cSkin','피부색',SC]]}]],
['act','표정·포즈',[G('ex','표정',EXPR,'head'),G('arm','포즈',POSE,'full'),{n:'고개·크기',rng:[['tilt','고개 기울기'],['size','캐릭터 크기']]},G('emo','감정 표시',EMO,'head')]],
['duo','둘이',[{duo:'who',n:'친구'},{duo:'pose',n:'둘이 포즈'},{n:'간격',rng:[['gap','사이 간격']]}]],
['hair','머리',[{sets:HSET,n:'세트',cols:[['cHair','머리 색',HC]]},G('front','앞머리',FRONT,'head',[['cHair','머리 색',HC]]),G('back','뒷머리',BACK,'wide',[['cHair','머리 색',HC]]),G('tie','묶음 머리',TIE,'wide',[['cTie','머리끈 색',CC]]),G('aho','더듬이',AHO,'head'),{n:'볼륨',rng:[['vol','옆 볼륨']]},G('str','가닥',[{n:'매끈하게'},{n:'살짝'},{n:'풍성하게'}],'wide'),G('hmode','염색',HMODE,'wide',[['cHair2','염색 색',HC]]),G('shine','윤기',[{n:'보송하게'},{n:'반짝이게'}],'head'),G('bald','있음·없음',[{n:'머리 있음'},{n:'머리 없음'}],'head')]],
['deco','장식',[dk('크리스마스',XMAS,'full'),dk('귀와 뿔',['cat','fox','bear','rabbit','lop','horn','ram','antler'],'head'),dk('모자',HAT,'head',{one:1}),dk('리본·핀·꽃',['bigbow','sidebow','backbow','pin','clip','star','flower','wreath','sprout','halo','phones','maidband','goggles'],'head')]],
['top','옷',[G('top','상의',TOP,'body',[['cTop','상의 색',CC],['cTop2','포인트 색',CC]]),G('pat','무늬',PAT,'body',[['cTop2','무늬 색',CC]]),G('bot','하의',BOT,'body',[['cBot','하의 색',CC]]),G('shoe','신발',SHOE,'body',[['cShoe','신발 색',CC]]),G('sock','양말',SOCK,'body',[['cSock','양말 색',CC]])]],
['prop','소품',[dk('얼굴 소품',['round','square','shades','patch','mask','candy'],'face'),dk('목',['scarf','nbow','bell','muff'],'body'),dk('등과 꼬리',['angel','devil','cape','tcat','tfox','tdev','bag'],'full',{turn:2.6}),G('hold','손에 든 것',HOLD,'full')]],
['bg','배경',[G('bg','배경',BG,'bg',[['cBg','배경 색',BC]]),{n:'조명',rng:[['light','빛 방향']],also:G('shadow','그림자',[{n:'그림자 켜기'},{n:'그림자 끄기'}],'full')},G('line','외곽선',[{n:'없음'},{n:'얇은 선'},{n:'흰 스티커'}],'head'),G('look','면 느낌',[{n:'부드럽게'},{n:'각지게'}],'head'),G('dot','도트 느낌',[{n:'선명하게'},{n:'살짝'},{n:'많이'}],'head')]]];

/* ── 파츠 카드 ── */
let thumbs=[];const main=Stage($('gl')),mini=Stage(document.createElement('canvas')),TS=180;
const io=new IntersectionObserver(es=>es.forEach(e=>{const t=thumbs.find(t=>t.el===e.target);if(t)t.see=e.isIntersecting}),{root:$('panel'),rootMargin:'100px'});
const pressed=b=>b.setAttribute('aria-pressed',!!b._on());
function setPart(k,i){edit(()=>{if(k=='ex'){if(!s.ex)base={mo:s.mo,brow:s.brow,tail:s.tail};s.ex=i;Object.assign(s,i?EXPR[i].set:base||EXPR[0].set)}else{s[k]=i;if(k=='bg'&&BG[i].c)s.cBg=BG[i].c}})}
/* 둘이 있을 때는 '지금 꾸미는' 캐릭터만 썸네일에 나옴 */
const card=(name,on,st,view,click,o={})=>{const cv=el('canvas',{width:TS,height:TS}),b=el('button',{type:'button',onclick:click},cv,name);b._on=on;pressed(b);thumbs.push({el:cv,st,view,...o,dirty:1,see:false});io.observe(cv);return b};
function colors(get,set,label,pal,id){const row=el('div',{className:'cols'},el('b',{textContent:label}));pal.forEach(c=>{const b=el('button',{type:'button',onclick:()=>set(c)});b.style.background=c;b.setAttribute('aria-label',label+' '+c);b._on=()=>get()==c;pressed(b);row.append(b)});
 const i=el('input',{type:'color',id:'c-'+id,value:get()});i._get=get;let first=1;i.oninput=()=>{set(i.value,!first);first=0};i.onchange=()=>{first=1};row.append(el('label',{htmlFor:i.id},'색 직접 고르기',i));return row}
const groups=()=>TABS.find(t=>t[0]==tab)[2];
function render(keep){const pn=$('panel'),y=pn.scrollTop,gs=groups();sub=Math.min(sub,gs.length-1);io.disconnect();thumbs=[];pn.replaceChildren();
 $('subs').replaceChildren(...gs.map((g,i)=>{const b=el('button',{type:'button',textContent:g.n,onclick:()=>{sub=i;render()}});b.setAttribute('role','tab');b.setAttribute('aria-selected',i==sub);return b}));$('subs').children[sub].scrollIntoView({block:'nearest',inline:'center'});
 const g=gs[sub],now=el('b');pn.append(el('p',{className:'now'},g.pre?'마음에 드는 예시에서 시작해 보세요':g.duo=='who'?(duo()?'지금 함께 있는 친구':'옆에 둘 친구를 골라 주세요'):g.multi?'지금 착용':'지금 선택',g.pre?null:now));
 now._txt=()=>g.sets?(g.sets.find(x=>Object.keys(x.set).every(k=>s[k]==x.set[k]))?.n||'직접 조합한 머리'):g.duo?(g.duo=='pose'?DUO[w.dp].n:duo()?(w.a[1-w.i].name||(1-w.i+1)+'번 캐릭터'):''):g.multi?(g.ids||Object.keys(g.src)).filter(i=>s[g.multi][i]).map(i=>g.src?g.src[i]:NM(i)[0]).join(', ')||'없음':g.list?g.list[s[g.k]].n:(g.rng.map(([k])=>{const v=k=='gap'?w.gap:s[k];return Math.abs(v)<.06?(['gap','size','vol'].includes(k)?'보통':'가운데'):k=='gap'?(v>0?'멀리':'가까이'):k=='size'?(v>0?'크게':'작게'):k=='vol'?(v>0?'더 풍성하게':'차분하게'):k=='tail'?(v>0?'올라간 눈꼬리':'내려간 눈꼬리'):v>0?'오른쪽':'왼쪽'}).join(', ')||(g.cols?.length?s[g.cols[0][0]]:''));now.textContent=g.pre?'':now._txt();now.id='now';
 const grid=()=>{const o=el('div',{className:'opts'});pn.append(o);return o};
 if(g.pre){const o=grid();PRE.forEach(p=>o.append(card(p.n,()=>false,()=>mk(p.s),'full',()=>{edit(()=>{s=mk({...p.s,name:s.name})})})))}
 (g.rng||[]).forEach(([k,n])=>{const i=el('input',{type:'range',min:-1,max:1,step:.05,value:k=='gap'?w.gap:s[k],id:'r-'+k});i._get=()=>k=='gap'?w.gap:s[k];let f=1;i.oninput=()=>{edit(()=>{if(k=='gap'){w.gap=+i.value;return}s[k]=+i.value;if(k=='tail'&&EXPR[s.ex].eye)s.ex=0},!f);f=0};i.onchange=()=>{f=1};pn.append(el('label',{className:'rng',htmlFor:i.id},n,i))});
 if(g.sets){const o=grid();g.sets.forEach(x=>o.append(card(x.n,()=>Object.keys(x.set).every(k=>s[k]==x.set[k]),()=>({...structuredClone(s),...x.set}),'wide',()=>edit(()=>Object.assign(s,x.set)))))}
 if(g.duo)duoPanel(g,grid);
 const list=g=>{const o=grid();g.list.forEach((x,i)=>o.append(card(x.n,()=>s[g.k]==i,()=>({...structuredClone(s),[g.k]:i,...(g.k=='ex'?EXPR[i].set:{}),...(x.c?{cBg:x.c}:{})}),g.view,()=>setPart(g.k,i),{k:g.k})))};
 if(g.list)list(g);if(g.also)list(g.also);
 if(g.multi){const B=g.multi,ids=g.ids||Object.keys(g.src),o=grid(),off=(t,id)=>{if(HAT.includes(id))HAT.forEach(h=>delete t[B][h])};
  ids.forEach(id=>{const def=g.src?1:NM(id)[1];o.append(card(g.src?g.src[id]:NM(id)[0],()=>s[B][id],()=>{const t=structuredClone(s),c=t[B][id]||def;off(t,id);t[B][id]=c;return t},g.view,()=>{edit(()=>{if(s[B][id])delete s[B][id];else{off(s,id);s[B][id]=def}});if(!g.src)render(1)},{turn:g.turn}))});
  if(!g.src)ids.filter(id=>s.deco[id]).forEach(id=>pn.append(colors(()=>s.deco[id]||'#ffffff',(c,q)=>edit(()=>{s.deco[id]=c},q),NM(id)[0]+' 색',CC,id)))}
 (g.cols||[]).forEach(([k,n,p])=>pn.append(colors(()=>s[k],(c,q)=>edit(()=>{if(k=='cHair2'&&!s.hmode)s.hmode=1;s[k]=c;if(k=='cEye'&&same)s.cEye2=c;if(k=='cEye2'&&same)s.cEye=c},q),n,p,k)));
 if(g.cols==EY){const b=el('button',{type:'button',className:'wide',textContent:'양쪽 눈 색 같이 바꾸기',onclick:()=>{same=!same;pressed(b);if(same)edit(()=>{s.cEye2=s.cEye})}});b._on=()=>same;pressed(b);pn.append(b)}
 pn.scrollTop=keep?y:0}
/* 둘이 메뉴: 친구 데려오기, 둘이 포즈 */
const friend=(o,q)=>{edit(()=>{const f=mk(o);SCN.forEach(k=>f[k]=s[k]);w.a[1-w.i]=f;if(!w.a[0])w.a.reverse();if(q!=null)w.dp=q});near=0;zm=1;ty=0;bar();render(1)};
function duoPose(i){const go=()=>{w.dp=i;if(match)w.a.forEach((c,k)=>{c.ex=DUO[i].ex[k];Object.assign(c,EXPR[c.ex].set)})};if(!duo()){const f=mk(PRE[1].s);SCN.forEach(k=>f[k]=s[k]);edit(()=>{w.a[1]=f;go()});bar()}else edit(go);base=null;near=0;ty=0;zm=1;render(1)}
function duoPanel(g,grid){const pn=$('panel');
 if(g.duo=='pose'){const b=el('button',{type:'button',className:'wide',textContent:'포즈에 맞춰 표정도 바꾸기',onclick:()=>{match=!match;pressed(b);thumbs.forEach(t=>t.dirty=1)}});b._on=()=>match;pressed(b);b.style.margin='0 0 12px';pn.append(b);const o=grid();o.className='opts big';
  DUO.forEach((d,i)=>o.append(card(d.n,()=>duo()&&w.dp==i,()=>{const t=structuredClone(w);if(!t.a[1])t.a[1]=mk(PRE[1].s);t.dp=i;t.i=0;if(match)t.a.forEach((c,k)=>{c.ex=d.ex[k];Object.assign(c,EXPR[c.ex].set)});t.a.forEach(c=>c.dot=s.dot);return t},'duo',()=>duoPose(i))));return}
 if(duo()){const row=el('div',{className:'row'},el('button',{type:'button',className:'wide',textContent:'자리 바꾸기',onclick:()=>{edit(()=>{w.a.reverse();w.i=1-w.i});bar();render(1)}}),el('button',{type:'button',className:'wide',textContent:(w.i?1:2)+'번 친구 보내기',onclick:()=>{edit(()=>{w.a=[s];w.i=0});bar();render(1)}}));row.style.margin='0 0 14px';pn.append(row)}
 const o=grid();o.append(card('나와 똑같이',()=>false,()=>structuredClone(s),'full',()=>friend(structuredClone({...s,name:''}))));PRE.forEach(p=>o.append(card(p.n,()=>false,()=>mk(p.s),'full',()=>friend(p.s))));
 slots.filter(x=>x.w.a.length==1).slice(0,12).forEach(x=>o.append(card(x.w.a[0].name||'보관한 캐릭터',()=>false,()=>structuredClone(x.w.a[0]),'full',()=>friend(structuredClone(x.w.a[0])))))}
/* 무대 위 1번 / 2번 고르기 */
function bar(){$('who').replaceChildren(...(duo()?[0,1].map(k=>{const b=el('button',{type:'button',textContent:(k+1)+'번',onclick:()=>choose(k)});b.setAttribute('aria-pressed',w.i==k);return b}):[]),...(duo()?[]:[el('button',{type:'button',onclick:()=>go('duo')},icon('plus'),'친구')]))}
function choose(k){if(!w.a[k]||k==w.i)return;w.i=k;s=w.a[k];base=null;store.set('lp3-now',w);sync();bar();render(1)}
function sync(){$('panel').querySelectorAll('button').forEach(b=>b._on&&pressed(b));$('panel').querySelectorAll('input').forEach(i=>{if(i._get&&i!==document.activeElement)i.value=i._get()});const n=$('now');if(n?._txt)n.textContent=groups()[sub].pre?'':n._txt();if(document.activeElement!==$('name'))$('name').value=s.name}
function apply(){if(chr)kill(chr);chr=duo()?buildDuo(w):build(s);paintBg();sync();$('undo').disabled=!past.length;$('redo').disabled=!next.length;store.set('lp3-now',w);clearTimeout(wait);wait=setTimeout(()=>{if(tab!='pre')thumbs.forEach(t=>t.dirty=1)},260)}
function edit(f,merge){if(!merge){past.push(structuredClone(w));if(past.length>80)past.shift();next=[]}const s0=s;f();if(s!==s0)w.a[w.i]=s;else s=w.a[w.i];if(duo())SCN.forEach(k=>w.a[1-w.i][k]=s[k]);apply()}
function thumb(t){const st=t.st(),x=t.el.getContext('2d'),N=TS;t.dirty=0;if(t.k!='emo'&&tab!='pre'&&!st.a)st.emo=0;x.clearRect(0,0,N,N);
 if(t.view=='duo'){const g=buildDuo(st);g.rotation.y=0;mini.draw(g,N,N,{...duoView(st,g),lw:200},st.a[0],.06);x.drawImage(mini.canvas,0,0,N,N);kill(g);return}
 if(t.view=='bg'){if(st.bg==6){x.fillStyle='#ddd';for(let i=0;i<100;i++)if((i+(i/10|0))%2)x.fillRect(i%10*N/10,(i/10|0)*N/10,N/10,N/10)}drawBg(x,N,N,st);return}
 const g=build(st),v=VIEW[t.view](g.userData,st);g.rotation.y=t.turn??(t.view=='wide'?.6:['face','mouth'].includes(t.view)?0:.15);mini.draw(g,N,N,{...v,lw:170},st,.04,t.view=='full');x.imageSmoothingEnabled=false;x.drawImage(mini.canvas,0,0,N,N);kill(g)}

/* ── 뷰어: 회전, 확대, 방향 ── */
const st=$('stage');let W=1,H=1,yaw=.3,pit=.05,ty=null,near=0,zm=1,cur=null,moving=!matchMedia('(prefers-reduced-motion:reduce)').matches,last=0;
function paintBg(){const d=Math.min(devicePixelRatio||1,2),c=$('bg'),w=Math.round(W*d),h=Math.round(H*d);if(c.width!=w||c.height!=h){c.width=w;c.height=h}drawBg(c.getContext('2d'),w,h,s)}
const ro=new ResizeObserver(()=>{W=st.clientWidth;H=st.clientHeight;if(W&&H){paintBg();cur=null}});
const VB=[['전체',null],['정면',0],['측면',-Math.PI/2],['후면',Math.PI]].map(([n,a])=>{const b=el('button',{type:'button',textContent:n,onclick:()=>{if(a==null){near=0;zm=1;pit=.05}else{ty=a;pit=.04}}});b._a=a;$('views').append(b);return b});
const spin=()=>{const t=Math.PI*2;return((yaw%t)+t)%t};
function goal(){const v=duo()?duoView(w,chr,near):(near?VIEW.head:VIEW.full)(chr.userData,s),b=64,t=near?12:16,k=H/Math.max(120,H-t-b);let h=Math.max(v.h*k,v.w*H/W),y=v.y-(b-t)/2/H*h;if(zm>1)y=lerp(-.2,y,1/zm);return{y,h:h/zm,w:v.w/zm,lw:v.lw/zm}}
function loop(now){requestAnimationFrame(loop);if(document.hidden||!chr||W<2||now-last<30)return;last=now;const t=now/1000,g=goal(),u=chr.userData,a=moving?1:0;
 if(!cur)cur={...g};else for(const k in g)cur[k]=lerp(cur[k],g[k],.22);
 if(ty!=null){let d=(ty-yaw)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;if(Math.abs(d)<.01){yaw=ty;ty=null}else yaw+=d*.22}
 chr.rotation.y=yaw;(u.duo||[chr]).forEach((c,i)=>{const q=c.userData,o=t+(q.ph||0)+i*.7;q.head.rotation.z=q.z0+Math.sin(o*1.7)*.018*a;q.head.position.y=Math.sin(o*2.6)*.012*a;if(q.wave)q.wave.rotation.z=a?Math.sin(o*7)*.16:0;c.position.y=q.jump&&a?q.y0-.32+Math.abs(Math.sin((t+(q.ph||0))*3.2))*.5:q.y0});
 const d=Math.min(devicePixelRatio||1,2);main.draw(chr,W*d,H*d,cur,s,pit);if($('load'))$('load').remove();
 const sp=spin();VB.forEach(b=>b.setAttribute('aria-pressed',b._a==null?!near&&zm==1:Math.abs(Math.atan2(Math.sin(sp-b._a),Math.cos(sp-b._a)))<.12));
 const n=thumbs.find(x=>x.dirty&&x.see);if(n)thumb(n)}
const zoom=f=>{zm=clamp(zm*f,.6,4);if(Math.abs(zm-1)<.03)zm=1};$('zin').onclick=()=>zoom(1.25);$('zout').onclick=()=>zoom(.8);
st.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-80,80)*.0025))},{passive:false});
const pts=new Map;let tap=null;st.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;tap=[e.clientX,e.clientY];pts.set(e.pointerId,[e.clientX,e.clientY]);ty=null;st.setPointerCapture(e.pointerId)});
const gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])||1};
st.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;if(pts.size>1){const a=gap();pts.set(e.pointerId,[e.clientX,e.clientY]);zoom(gap()/a);return}yaw+=(e.clientX-p[0])*.011;pit=clamp(pit+(e.clientY-p[1])*.006,-.4,.95);pts.set(e.pointerId,[e.clientX,e.clientY])});
['pointerup','pointercancel'].forEach(n=>st.addEventListener(n,e=>{pts.delete(e.pointerId);
 /* 살짝 누르면 그 캐릭터를 골라 꾸미기 */
 if(n=='pointerup'&&tap&&duo()&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<7){const b=st.getBoundingClientRect(),X=(e.clientX-b.left)/W*2-1,Y=1-(e.clientY-b.top)/H*2,d=chr.userData.duo.map(c=>{const p=V(0,-.2,0).applyMatrix4(c.matrixWorld).project(main.cam);return Math.hypot((p.x-X)*W/H,p.y-Y)});choose(d[0]<=d[1]?0:1)}tap=null}));
st.addEventListener('keydown',e=>{if(e.target!=st)return;const k={ArrowLeft:()=>yaw-=.2,ArrowRight:()=>yaw+=.2,'+':()=>zoom(1.25),'=':()=>zoom(1.25),'-':()=>zoom(.8)}[e.key];if(k){k();e.preventDefault()}});
const mv=()=>{const b=$('move');b.replaceChildren(icon(moving?'pause':'play'));b.setAttribute('aria-label',moving?'움직임 끄기':'움직임 켜기');b.setAttribute('aria-pressed',moving)};$('move').onclick=()=>{moving=!moving;mv()};mv();

/* ── 되돌리기, 랜덤, 초기화, 이름 ── */
$('undo').onclick=()=>{if(past.length){next.push(structuredClone(w));w=past.pop();s=w.a[w.i];apply();bar();render(1)}};$('redo').onclick=()=>{if(next.length){past.push(structuredClone(w));w=next.pop();s=w.a[w.i];apply();bar();render(1)}};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='z'&&!/TEXTAREA|INPUT/.test(e.target.tagName)){e.preventDefault();(e.shiftKey?$('redo'):$('undo')).click()}});
$('reset').onclick=()=>{edit(()=>{const o=mk(PRE[0].s);if(duo())SCN.forEach(k=>o[k]=s[k]);s=o});base=null;near=0;zm=1;ty=.3;pit=.05;render(1)};
let nf=1;$('name').oninput=e=>{const v=e.target.value;edit(()=>{s.name=v},!nf);nf=0};$('name').onblur=()=>{nf=1};
const pick=a=>a[Math.random()*a.length|0],ri=n=>Math.random()*n|0,ch=p=>Math.random()<p;
$('rand').onclick=()=>{edit(()=>{if(tab=='duo'&&duo()){w.dp=ri(DUO.length)}const o=mk({name:s.name,bg:s.bg,cBg:s.cBg,line:s.line,look:s.look,dot:s.dot,light:s.light,shadow:s.shadow});for(const k of['mo','front','back','top','bot','sock'])o[k]=ri(LEN[k].length);
 o.shoe=ri(6);if(o.bot==8)o.bot=0;o.tail=Math.round((Math.random()*2-1)*10)/10;if(ch(.3))o.brow=1+ri(4);if(ch(.4)){o.ex=1+ri(EXPR.length-1);Object.assign(o,EXPR[o.ex].set)}o.arm=ri(POSE.length);o.bl=pick([1,1,2,3]);if(ch(.3))o.tie=1+ri(TIE.length-1);if(ch(.35))o.aho=1+ri(AHO.length-1);if(ch(.4)){o.hmode=1+ri(4);o.cHair2=pick(HC)}if(ch(.25))o.pat=1+ri(PAT.length-1);
 o.cHair=pick(HC);o.cBrow=shade(o.cHair,-.4);o.cSkin=pick(SC.slice(0,7));o.cEye=o.cEye2=pick(EC);if(ch(.12))o.cEye2=pick(EC);o.cTop=pick(CC);do o.cTop2=pick(CC);while(o.cTop2==o.cTop);o.cBot=pick(CC);o.cShoe=pick(CC);o.cTie=pick(CC);
 const put=(ids,c)=>{const h=pick(ids);o.deco[h]=c||NM(h)[1]},D3=TABS.find(t=>t[0]=='deco')[2];if(ch(.25))put(HAT);else if(ch(.4))put(['cat','fox','bear','rabbit','lop','horn','ram'],ch(.5)?o.cHair:0);else if(ch(.6))put(D3.find(g=>g.n=='리본·핀·꽃').ids);
 if(ch(.2))put(['round','square','patch']);if(ch(.3))put(['scarf','nbow','bell','muff']);if(ch(.25))put(['angel','devil','cape','tcat','tfox','tdev','bag']);if(ch(.3))o.hold=1+ri(HOLD.length-1);if(ch(.3))o.emo=1+ri(EMO.length-1);s=o});base=null;render(1)};

/* ── 저장: PNG, 투명 PNG, JSON ── */
let kind=0,blob0=null,url=null,dls=null;const inApp=!!self.claude?.use,KIND=['배경 있는 전신','투명 배경 전신','배경 있는 얼굴','투명 배경 얼굴'];
const fname=()=>(w.a.map(c=>c.name).filter(Boolean).join(' ')||'내 캐릭터').replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'내 캐릭터';
async function shot(st0=w,kd=kind,N=1200,y=yaw,p=pit){const face=kd>1,dd=st0.a&&st0.a.length>1,W0=st0;if(st0.a)st0=st0.a[st0.i];const clear=kd%2==1||st0.bg==6,g=dd?buildDuo(W0):build(st0),c=el('canvas',{width:N,height:N}),x=c.getContext('2d'),v=dd?duoView(W0,g,face):(face?VIEW.head:VIEW.full)(g.userData,st0);g.rotation.y=y;if(!clear)drawBg(x,N,N,st0);
 mini.draw(g,N,N,{...v,k:st0.dot?N/500:1},st0,p,!clear&&!face);x.imageSmoothingEnabled=false;x.drawImage(mini.canvas,0,0,N,N);kill(g);return c}
async function preview(){[...$('kinds').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==kind));const c=await shot();blob0=await new Promise(r=>c.toBlob(r,'image/png'));if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob0);$('shot').src=url}
KIND.forEach((n,i)=>$('kinds').append(el('button',{type:'button',textContent:n,onclick:()=>{kind=i;preview()}})));
const hint=()=>$('smsg').textContent=dls||!inApp?'지금 보고 있는 방향 그대로 저장돼요.':'이 화면에서는 파일로 저장할 수 없어요. 이미지를 길게 눌러 저장하고, 설정은 보관함의 코드를 복사해 주세요.';
$('save').onclick=()=>{hint();$('dl').hidden=$('dlj').hidden=inApp&&!dls;$('dsave').showModal();preview()};
if(inApp)claude.use('downloads').then(d=>{dls=d;if($('dsave').open){hint();$('dl').hidden=$('dlj').hidden=!d}}).catch(()=>{});
async function saveFile(filename,data){if(dls){try{await dls.save({filename,data});$('smsg').textContent='저장 창을 열었어요.'}catch{$('smsg').textContent='저장이 취소됐어요. 이미지를 길게 눌러 저장할 수도 있어요.'}}else{const u=URL.createObjectURL(data);el('a',{href:u,download:filename}).click();setTimeout(()=>URL.revokeObjectURL(u),4000);$('smsg').textContent='파일로 저장했어요.'}}
const json=()=>JSON.stringify({type:'lowpoly-character',version:3,name:w.a.map(c=>c.name).filter(Boolean).join(' '),scene:w},null,1);
$('dl').onclick=()=>blob0&&saveFile(fname()+'.png',blob0);$('dlj').onclick=()=>saveFile(fname()+'.json',new Blob([json()],{type:'application/json'}));
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>b.closest('dialog').close());

/* ── 보관함과 불러오기 ── */
let slots=(store.get('lp3-slots')||store.get('lp2-slots')||store.get('lp-slots')||[]).filter(x=>x&&typeof x.i=='string'&&x.i.startsWith('data:image/png')).map(x=>({w:cleanW(x.w||x.s),i:x.i})).filter(x=>x.w);
const say=t=>$('bmsg').textContent=t,use=o=>{edit(()=>{w=o;s=w.a[w.i]});base=null;bar();render(1);$('dbox').close()};
function read(t){try{t=t.trim();const j=JSON.parse(/^LP[12]\./.test(t)?atob(t.replace(/^LP[12]\./,'')):t);if(!j||typeof j!='object')return null;const p=j.scene||j.parts||j;return Array.isArray(p.a)||'cHair'in p?cleanW(p):null}catch{return null}}
function drawSlots(){const b=$('slots');b.replaceChildren();if(!slots.length)b.append(el('p',{textContent:'아직 보관한 캐릭터가 없어요.',style:'grid-column:1/-1'}));
 slots.forEach((x,i)=>{const n=x.w.a.map(c=>c.name||'이름 없음').join(', ');b.append(el('div',{},el('button',{type:'button',ariaLabel:n+' 불러오기',onclick:()=>use(structuredClone(x.w))},el('img',{src:x.i,alt:''})),el('span',{textContent:n}),el('button',{type:'button',className:'del',textContent:'지우기',onclick:()=>{slots.splice(i,1);store.set('lp3-slots',slots);drawSlots()}})))})}
$('box').onclick=()=>{drawSlots();$('code').value=json();say('보관함은 이 기기에만 남아요. 옮길 때는 JSON을 저장하세요.');$('dbox').showModal()};
$('keep').onclick=async()=>{if(slots.length>=30){say('30개까지 보관할 수 있어요. 하나를 지워 주세요.');return}const c=await shot(w,0,200,duo()?0:.3,.05);slots.unshift({w:structuredClone(w),i:c.toDataURL('image/png')});const ok=store.set('lp3-slots',slots);drawSlots();say(ok?'보관했어요.':'이 브라우저에는 저장할 수 없어요. JSON으로 저장해 주세요.')};
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const o=f.size<1e6?read(await f.text()):null;o?use(o):say('이 파일은 읽을 수 없어요. 이 메이커에서 저장한 JSON인지 확인해 주세요.')};
$('copy').onclick=async()=>{$('code').value=json();try{await navigator.clipboard.writeText($('code').value);say('코드를 복사했어요.')}catch{$('code').select();say('선택된 코드를 직접 복사해 주세요.')}};
$('load2').onclick=()=>{const o=read($('code').value);o?use(o):say('코드를 읽을 수 없어요. 처음부터 끝까지 붙여 넣었는지 확인해 주세요.')};

/* ── 시작 ── */
TABS.forEach(([k,n])=>{const b=el('button',{type:'button',onclick:()=>go(k)},icon(k),n);b.dataset.k=k;b.setAttribute('role','tab');$('rail').append(b)});
function go(k,first){tab=k;sub=0;[...$('rail').children].forEach(b=>b.setAttribute('aria-selected',b.dataset.k==k));near=['face','hair','deco'].includes(k)?1:0;if(!first)zm=1;render()}
if(!TABS.some(t=>t[0]==tab))tab='pre';
W=st.clientWidth;H=st.clientHeight;ro.observe(st);apply();bar();go(tab,1);requestAnimationFrame(loop);
