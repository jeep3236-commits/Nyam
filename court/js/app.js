'use strict';
/* 화면과 재생 */
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
const IC={play:'M7 4.5v15l13-7.5z',pause:'M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z',prev:'M5 5h3v14H5zM20 5v14L9 12z',next:'M16 5h3v14h-3zM4 5v14l11-7z',note:'M9 4.5l11-2.3v13.3a3.2 2.7 0 1 1-2.2-2.5V7L11.2 8.4v9.6A3.2 2.7 0 1 1 9 15.5z',on:'M4 9h4l5-4.5v15L8 15H4zM15.5 8.2l1.3-1.5a7 7 0 0 1 0 10.6l-1.3-1.5a5 5 0 0 0 0-7.6z',off:'M4 9h4l5-4.5v15L8 15H4zM15.4 9.8l1.4-1.4 2.1 2.1 2.1-2.1 1.4 1.4-2.1 2.2 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z'};
const icon=(b,n)=>{if(b.dataset.n!=n){b.dataset.n=n;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>'}};
let court,CS=null,cast={},t=0,playing=false,speed=1.5,mode='intro',last=0,edit=null,salt={npc:0,pc:0},K=Math.min(devicePixelRatio||1,2),slow=0,seen={},lastB=null,typed=0,started=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const VC={'유죄':'#c5283f','무죄':'#1f8a55','일부 유죄':'#c96a12','판단 보류':'#5d6478','판결':'#c5283f'};

function resize(){const w=innerWidth,h=innerHeight;court.size(w,h,Math.min(K,1900/Math.max(w,h)));dirty=1}
let dirty=1;
const insets=()=>{if(mode=='play'){const L=court.plan.list,i=court.at(t),b=L[i],e=x=>x&&x.kind=='ev'?1:0;return[document.body.classList.contains('rec')?54:$('top').offsetHeight+10,$('talk').offsetHeight-$('line').offsetHeight*lerp(e(L[i-1]),e(b),ss(0,.5,t-b.t0))]}const r=$(mode=='dress'?'dress':'intro').getBoundingClientRect();return r.left>innerWidth*.2?[8,0,innerWidth-r.left]:[mode=='dress'?8:0,innerHeight-r.top]};

function begin(text,play=true,own){const mk1='종류를 앞에 쓴다.',cut=text.lastIndexOf(mk1);if(cut>=0&&text.slice(cut+mk1.length).trim().length>80)text=text.slice(cut+mk1.length);const p=parse(text);if(/\{\{char\}\}[^\n]*\{\{user\}\}|■ 진행 방식/.test(text))return'이건 OOC 원문이에요. 채팅에 보내고, 돌아온 답변을 붙여넣어 주세요.';if(!p.ok)return'심의 내용을 찾지 못했어요. [CASE NO.]나 [HEARING]이 들어 있는 답변 전체를 붙여넣어 주세요.';
 p.names[0]=p.names[0]||'NPC';p.names[1]=p.names[1]||'PC';CS=p;CS.base=CS.beats;CS.beats=paginate(CS.base,CS.names,roomy());const sv=store.get('court-cast')||{};salt={npc:0,pc:0};const g=(r,i)=>{const c=sv[p.names[i]];return c&&c.r==r&&c.l==JSON.stringify(p.look[i]?.set||0)?clean(c.s):null};CS.raw=text;cast=own||{npc:g('npc',0)||dress(p.names[0],p.look[0],'npc'),pc:g('pc',1)||dress(p.names[1],p.look[1],'pc')};
 court.load(CS,cast.npc,cast.pc);resize();segs();t=0;lastB=null;seen={};if(play){show('play');setPlay(true);store.set('court-last',text)}return''}
/* 실제 대화창에 넣어 보고 넘치는지 재기 */
function roomy(){const tk=$('talk'),h=tk.hidden;return(b,t)=>{tk.hidden=false;const m=$('mug').className;$('mug').className='';$('who').textContent=label1(b);$('act').textContent=b.act&&b.kind=='talk'?'('+b.act+')':b.think?'(속마음)':'';$('say').textContent=t;const bd=$('body'),ok=bd.scrollHeight<=bd.clientHeight+1;$('mug').className=m;tk.hidden=h;lastB=null;return ok}}
const label1=b=>b.kind=='ev'?'증거 '+(b.no||'')+(b.title&&b.title!='증거'?' '+b.title:''):b.kind=='order'?'처분':b.kind=='nar'?SECN[b.sec]||'':nameOf(b);
/* 창 크기나 글꼴이 바뀌면 다시 나누고 보던 줄로 돌아감 */
let fitKey='';function refit(f){if(!CS||!court.plan)return;const k=innerWidth+'x'+$('line').offsetHeight;if(!f&&k==fitKey)return;fitKey=k;const o=court.plan.list[court.at(t)],q=(t-o.t0)/o.dur;court.replan(paginate(CS.base,CS.names,roomy()));const n=court.plan.list.find(b=>b.bi==o.bi)||court.plan.list[0];t=n.t0+Math.min(q,.95)*n.dur;segs();seen={};dirty=1}
function segs(){const b=$('segs'),L=court.plan.list,S=[];L.forEach(x=>{const s=S[S.length-1];s&&s.k==x.sec?s.d+=x.dur:S.push({k:x.sec,t:x.t0,d:x.dur})});b.replaceChildren(...S.map(s=>{const e=el('span',{textContent:SECN[s.k]||''});e.style.flex=s.d+' 1 0';s.e=e;return e}));segs.S=S}
function show(m){mode=m;document.body.className=m;$('intro').hidden=m!='intro';$('top').hidden=$('talk').hidden=m!='play';$('dress').hidden=m!='dress';$('end').hidden=true;$('fx').style.opacity=$('card').style.opacity=$('stamp').style.opacity=0;if(m!='play')setPlay(false);if(m=='intro')$('back').hidden=!started;if(m=='play'){started=true;refit()}lastB=null;dirty=1}
function setPlay(v){playing=v;icon($('play'),v?'pause':'play');$('play').ariaLabel=v?'멈춤':'재생';if(v){$('end').hidden=true;SND.init();SND.play(mood(court.plan.list[court.at(t)]))}else SND.stop();last=performance.now()}
const mood=b=>b.kind=='verdict'&&t-b.t0<2?'drum':b.near&&!['push','whisper'].includes(b.pair)||b.sec=='sentence'?'love':['hearing','witness','evidence'].includes(b.sec)?'heat':'hall';
function seek(v){t=clamp(v,0,court.plan.total-.01);seen={};$('end').hidden=true;lastB=null;dirty=1}
function step(d){const L=court.plan.list,i=court.at(t);if(d<0&&t-L[i].t0>1.2)return seek(L[i].t0);const j=i+d;if(j>=L.length)return finish();seek(L[Math.max(0,j)].t0+.001)}
function finish(){t=court.plan.total-.01;if(rec)return endRec(true);setPlay(false);$('end').hidden=false}

const nameOf=b=>{const w=b.who;return w=='npc'?CS.names[0]:w=='pc'?CS.names[1]:w=='both'?CS.names.join(', '):w=='wit'?(b.name||'참고인'):w=='nar'?'':b.name&&w!='chair'?b.name.replace(/\s*[(（].*/,''):NAMEK[w]};
const OV={};function dom(b,q,now){if(lastB!==b){lastB=b;$('talk').className=b.kind=='ev'?'ev':'';typed=-1;$('body').scrollTop=0;$('secn').textContent=SECN[b.sec]||'';$('case').textContent=CS.title||CS.no||'관계 심의위원회';const n=label1(b);$('who').textContent=n;$('act').textContent=b.kind=='talk'&&b.act&&(b.say||b.think)?'('+b.act+')':b.think?'(속마음)':'';
  const k=b.kind=='ev'||b.kind=='nar'?(b.foc=='npc'||b.foc=='pc'?b.foc:''):b.who=='both'?'npc':b.who=='wit'?b.wit:b.who,m=$('mug'),u=court.pics[k];m.className=u?'':'no';if(u)m.src=u;$('say').className=b.think?'think':b.kind=='talk'&&!b.say?'do':'';
  const c=$('card');if(b.kind=='title'){c.children[0].textContent=b.no||'관계 심의위원회';c.children[1].textContent=b.text||'제목 없는 사건'}if(b.kind=='verdict'){$('stamp').textContent=b.v;$('stamp').style.setProperty('--c',VC[b.v])}if(playing)SND.play(mood(b))}
 const n=b.kind=='title'?0:clamp(Math.floor((q-b.d0)*b.cps),0,b.line.length),full=b.kind=='title'?'개정을 선언합니다.':b.kind=='verdict'?(q<2?'위원회의 판결은…':b.v+'!'):playing?b.line.slice(0,n):b.line;if(typed!==full){typed=full;$('say').textContent=full;if(n%2&&playing&&b.kind=='talk'&&b.say)SND.blip({npc:210,pc:380,chair:150,m1:420,m2:320,pros:240,def:290}[b.who]||470)}
 if(b.kind=='title'){const k=ss(1.5,1.8,q)*(1-ss(b.dur-.25,b.dur,q));$('card').style.opacity=OV.card=k;$('card').style.scale=1.12-.12*ss(1.5,1.75,q)}else $('card').style.opacity=OV.card=0;
 const s=$('stamp');if(b.kind=='verdict'&&q>1.95){const k=clamp((q-1.95)/.13,0,1);s.style.opacity=OV.stamp=k*(1-ss(b.dur-.25,b.dur,q));OV.sk=2.4-1.4*k;s.style.transform=`translate(-50%,-50%) rotate(-8deg) scale(${2.4-1.4*k})`}else s.style.opacity=OV.stamp=0;
 /* 예능 자막 */
 OV.fx=null;let f=null;b.acts.forEach((a,j)=>{const m=META[a.k],st=['slam'].includes(a.k)?.36:m.pair&&!['approach','run'].includes(a.k)?.85:.15,x=q-a.t-st;if(m.fx&&x>0&&x<1.35)f=[m.fx,x]});const fx=$('fx');
 if(f&&b.kind!='title'){const r=b.lead=='both'?'npc':b.lead,p=court.where(r);if(p){if(fx.textContent!=f[0])fx.textContent=f[0];const w=fx.offsetWidth,hf=innerWidth;let x=b.lead=='both'||b.pair?hf/2:p[0]+(b.i%2?1:-1)*(w*.5+34);x=clamp(x,w/2+14,hf-w/2-14);const y=clamp(p[1]+6,92,innerHeight-$('talk').offsetHeight-60),k=ss(0,.12,f[1]);fx.style.opacity=k*(1-ss(1.15,1.35,f[1]));OV.fx=[f[0],x,y,x>hf/2?5:-5,1.5-.5*k,k*(1-ss(1.15,1.35,f[1])),fx.offsetHeight];fx.style.transform=`translate(${x-w/2}px,${y}px) rotate(${x>hf/2?5:-5}deg) scale(${1.5-.5*k})`}}else fx.style.opacity=0;
 if(document.activeElement!=$('seek')||playing)$('seek').value=t/court.plan.total*1000;$('seek').ariaValueText=(SECN[b.sec]||'')+', '+(b.i+1)+'번째 장면';segs.S.forEach(s=>s.e.style.setProperty('--p',clamp((t-s.t)/s.d,0,1)*100+'%'))}

function tick(now){requestAnimationFrame(tick);if(window.__hold||document.hidden){last=now;return}const dt=(now-last)/1000;last=now;draw(dt,now/1000)}
function draw(dt,now){if(playing){const d=Math.min(dt,.12)*speed;const b=court.plan.list[court.at(t)];t+=d;const q=t-b.t0;b.cues.forEach(([c,n],j)=>{const k=b.i+'_'+j;if(!seen[k]&&q>=c){seen[k]=1;SND.fx(n)}});if(b.kind=='verdict'&&q>2&&!seen.m){seen.m=1;SND.play('hall')}if(t>=court.plan.total-.02)finish();
  slow=lerp(slow,dt,.06);if(slow>.045&&K>.8&&now-(draw.k||0)>2){K=Math.max(.8,K*.78);draw.k=now;slow=.03;resize()}}
 if(calm&&!playing&&!dirty)return;dirty=0;const v=mode=='play'?t:.0,r=court.frame(v,calm?0:now,insets(),mode=='dress'?edit:mode=='intro'?'room':null);if(mode=='play'){dom(r.b,r.q,now);if(rec)compose(rec.c,rec.r,r.b)}}

/* ── 꾸미기 ── */
const DK2=()=>[DECO,PROP,NECK,BACKP].flatMap(o=>Object.keys(o).filter(k=>o!==PROP||1).map(k=>[k,o[k][0]]));
function openDress(k='npc'){edit=k;show('dress');panel()}
function panel(){const s=cast[edit];$('tn').textContent=CS.names[0];$('tp').textContent=CS.names[1];$('tn').ariaPressed=edit=='npc';$('tp').ariaPressed=edit=='pc';const o=$('opts');const apply=()=>{court.dress(edit,cast[edit]);const sv=store.get('court-cast')||{},i=edit=='pc'?1:0,k=CS.names[i];delete sv[k];sv[k]={r:edit,l:JSON.stringify(CS.look[i]?.set||0),s:cast[edit]};const ks=Object.keys(sv);while(ks.length>30)delete sv[ks.shift()];store.set('court-cast',sv);dirty=1};
 const sel=(n,A,key)=>{const e=el('select',{},...A.map((x,i)=>el('option',{value:i,textContent:x.n})));e.value=s[key];e.onchange=()=>{s[key]=+e.value;apply()};return el('label',{},n,e)};
 const dl=DK2(),cur=Object.keys(s.deco||{}),dsel=j=>{const e=el('select',{},el('option',{value:'',textContent:'없음'}),...dl.map(([k,n])=>el('option',{value:k,textContent:n})));e.value=cur[j]||'';e.onchange=()=>{const old=cur[j];if(old)delete s.deco[old];if(e.value)s.deco[e.value]=decoCol(e.value,s);cur[j]=e.value;apply()};return el('label',{},'장식 '+(j+1),e)};
 const ears=['cat','dog','fox','rabbit','bear','tcat','tfox'];const col=(n,key)=>{const e=el('input',{type:'color',value:s[key]});e.onchange=()=>{s[key]=e.value;if(key=='cEye')s.cEye2=e.value;if(key=='cHair'){s.cBrow=shade(e.value,-.3);for(const k of ears)if(s.deco[k])s.deco[k]=e.value}if(key=='cTop2')s.cTie=e.value;apply()};return el('label',{},e,n)};
 const eye=el('select',{},...[['처진 눈',-.7],['기본',0],['올라간 눈',.7]].map(([n,v])=>el('option',{value:v,textContent:n})));eye.value=s.tail>.35?.7:s.tail<-.35?-.7:0;eye.onchange=()=>{s.tail=+eye.value;apply()};
 const msg=el('p',{role:'status'}),file=el('input',{type:'file',accept:'.json,application/json'});file.onchange=async()=>{const f=file.files[0];file.value='';try{const j=JSON.parse(await f.text()),w=j.scene||j,c=clean(Array.isArray(w.a)?w.a[w.i||0]:w);if(!c||!f)throw 0;use(c)}catch{msg.textContent='캐릭터 메이커에서 저장한 JSON이 아니에요.'}};
 const use=c=>{c.arm=c.hold=c.emo=c.ex=0;cast[edit]=c;apply();panel()};
 const re=el('button',{type:'button',textContent:'다시 뽑기',onclick:()=>{const i=edit=='pc'?1:0;use(dress(CS.names[i],null,edit,++salt[edit]))}}),orig=el('button',{type:'button',textContent:'처음 모습으로',onclick:()=>{const i=edit=='pc'?1:0;use(dress(CS.names[i],CS.look[i],edit))}}),imp=el('label',{},'메이커 JSON 불러오기',file),sw=el('button',{type:'button',textContent:'NPC·PC 바꾸기',onclick:()=>{const n=[CS.names[1],CS.names[0]],lk=[CS.look[1],CS.look[0]],p=parse(CS.txt,n);p.names=n;p.look=lk;CS=p;CS.base=CS.beats;CS.beats=paginate(CS.base,n,roomy());cast={npc:cast.pc,pc:cast.npc};court.load(CS,cast.npc,cast.pc);resize();segs();t=0;panel();dirty=1}});
 const sl=(store.get('lp3-slots')||[]).filter(x=>x&&typeof x.i=='string'&&x.i.startsWith('data:image/png'));
 o.replaceChildren(sel('앞머리',FRONT,'front'),sel('뒷머리',BACK,'back'),sel('묶음',TIE,'tie'),el('label',{},'눈매',eye),sel('입',MOUTH,'mo'),sel('상의',TOP,'top'),sel('하의',BOT,'bot'),sel('신발',SHOE,'shoe'),dsel(0),dsel(1),el('div',{className:'cols'},col('머리','cHair'),col('눈','cEye'),col('피부','cSkin'),col('상의','cTop'),col('포인트','cTop2'),col('하의','cBot')),el('div',{className:'acts'},re,orig,imp,sw),msg);
 if(sl.length)o.append(el('p',{textContent:'캐릭터 메이커 보관함'}),el('div',{className:'slots'},...sl.map(x=>{const w=x.w||x.s,c=clean(Array.isArray(w?.a)?w.a[w.i||0]:w);return c?el('button',{type:'button',ariaLabel:(c.name||'이름 없음')+' 불러오기',onclick:()=>use(c)},el('img',{src:x.i,alt:''})):''})))}

/* ── 단추 ── */
$('ooc').value=OOC;$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(OOC);$('copy').textContent='복사했어요'}catch{$('ooc').focus();$('ooc').select();let ok=false;try{ok=document.execCommand('copy')}catch{}$('copy').textContent=ok?'복사했어요':'선택된 글을 길게 눌러 복사해 주세요'}setTimeout(()=>$('copy').textContent='OOC 복사',2600)};
const start=x=>{SND.init();$('msg').textContent=x.trim()?begin(x):'답변을 먼저 붙여넣어 주세요.'};
$('go').onclick=()=>start($('in').value);$('demo').onclick=()=>start(DEMO);$('back').onclick=()=>show('play');
$('play').onclick=()=>{if(t>=court.plan.total-.05)seek(0);setPlay(!playing)};$('line').onclick=()=>step(1);$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
$('gl').onclick=()=>{if(mode=='play'&&!rec)step(1)};$('spd').onclick=()=>{const a=[1,1.5,2,.7];speed=a[(a.indexOf(speed)+1)%4];$('spd').textContent=speed+'×'};
$('bgm').onclick=()=>{SND.init();SND.music(!SND.mus);$('bgm').ariaPressed=SND.mus;$('bgm').className=SND.mus?'':'off'};$('snd').onclick=()=>{SND.init();SND.set(!SND.on);icon($('snd'),SND.on?'on':'off');$('snd').ariaPressed=SND.on};
$('seek').oninput=e=>seek(e.target.value/1000*court.plan.total);$('bnew').onclick=$('enew').onclick=()=>show('intro');$('again').onclick=()=>{seek(0);setPlay(true)};
$('bdress').onclick=()=>openDress();$('tn').onclick=()=>openDress('npc');$('tp').onclick=()=>openDress('pc');$('dx').onclick=()=>show('play');
addEventListener('keydown',e=>{if(mode!='play'||rec||$('sdlg').open||/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)&&e.key==' ')return;if(e.key==' '){e.preventDefault();$('play').click()}else if(e.key=='ArrowRight'&&e.target.id!='seek')step(1);else if(e.key=='ArrowLeft'&&e.target.id!='seek')step(-1)});
document.addEventListener('visibilitychange',()=>{if(rec){if(document.hidden){rec.m.state=='recording'&&rec.m.pause();setPlay(false)}else{rec.m.state=='paused'&&rec.m.resume();setPlay(true)}}else if(document.hidden&&playing)setPlay(false)});
drawSaves();
setTimeout(()=>{try{court=Court($('gl'));court.calm=calm;addEventListener('resize',()=>{resize();if(mode=='play')refit()});document.fonts?.addEventListener?.('loadingdone',()=>refit(1));const sv=store.get('court-last');if(typeof sv=='string'&&sv!=DEMO)$('in').value=sv;const e=begin(DEMO,false);if(e)throw Error(e);icon($('prev'),'prev');icon($('next'),'next');icon($('snd'),'on');icon($('bgm'),'note');icon($('play'),'play');show('intro');$('load').hidden=true;requestAnimationFrame(n=>{last=n;tick(n)})}catch(e){console.error(e);$('load').textContent='이 브라우저에서는 3D 화면을 열 수 없어요. 다른 브라우저로 열어 주세요.'}},30);
