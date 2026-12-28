'use strict';
/* 붙여넣은 답변 읽기 */
const SEC=[['look',/^(LOOK|외형|외모)/i],['case',/^(CASE\s*(NO|NUMBER)?|사건\s*(번호|명))/i],['charges',/^(CHARGES?|혐의|심의\s*안건|공소)/i],['evidence',/^(EVIDENCE|증거(?!\s*\d)|제출된\s*증거)/i],['hearing',/^(HEARING|심문|심의\s*(진행|과정)|청문)/i],['witness',/^(WITNESS(ES)?|증인|참고인(\s*증언)?)\s*\]?$/i],['reaction',/^(REACTIONS?|반응)/i],['verdict',/^(VERDICT|최종\s*판결|판결)/i],['sentence',/^(SENTENCE|후속\s*조치|선고|처분)/i]];
const SECN={case:'사건',charges:'혐의',evidence:'증거',hearing:'심문',witness:'증인',reaction:'반응',verdict:'판결',sentence:'처분'};
const QO='“"「『〝‘',QC='”"」』〞’';
const bare=l=>l.replace(/\*\*|__|^#+\s*|^>+\s*/g,'').replace(/^\s*[-•▪◆■□▶►✦●]\s+/,'').trim();
function secOf(l){const b=bare(l).replace(/^[^\p{L}\[【<(]+/u,''),m=b.match(/^[\[【<(]\s*([^\]】>)]+?)\s*[\]】>)]\s*[:：-]?\s*(.*)$/),h=m?m[1]:/^\s*(#+|\*\*)/.test(l)||/^[A-Z][A-Z .]+[:：]?$/.test(b)?b.replace(/[:：]\s*$/,''):null;
 if(!h)return null;const x=h.replace(/^[^\p{L}]+/u,'').trim();for(const[k,r]of SEC)if(r.test(x)&&(m||x.length<22))return[k,m?m[2]:''];return null}
const ROLE=[['pros',/검사|검찰/],['def',/변호/],['chair',/위원장|의장|재판장|판사|심의장/],['m2',/위원\s*(B|2|나|을|둘|C|3|다)|부위원/i],['m1',/위원/],['wit',/참고인|증인|목격자|증언/],['nar',/서기|사회자|해설|내레이|나레이|경위|방청|진행|자막/]];
const strip=s=>s.replace(/[*_~`"“”[\]]/g,'').trim();
const same=(a,b)=>{if(!a||!b)return false;a=a.replace(/\s/g,'').toLowerCase();b=b.replace(/\s/g,'').toLowerCase();return a==b||b.length>1&&a.includes(b)||a.length>1&&b.includes(a)};
/* 이름표 하나가 누구인지 */
function roleOf(lb,nm){const l=strip(lb);for(const[k,r]of ROLE.slice(0,2))if(r.test(l))return k;if(/^(두\s*사람|둘\s*다|둘|양측|당사자들?|모두|전원)$/.test(l)||nm[0]&&nm[1]&&l.includes(nm[0])&&l.includes(nm[1]))return'both';
 if(/^(NPC|char|\{\{char\}\})/i.test(l)||same(l,nm[0]))return'npc';if(/^(PC|user|\{\{user\}\})/i.test(l)||same(l,nm[1]))return'pc';for(const[k,r]of ROLE.slice(2))if(r.test(l))return k;return null}
/* '이름: 내용' 줄 */
function label(l){const m=l.match(/^([^:："“(]{1,26}?(?:\s*[(（][^)）]{1,14}[)）])?)\s*[:：]\s*(.*)$/);if(!m)return null;const n=strip(m[1]).replace(/^\d+[.)]\s*/,'');return n&&!/[.!?…]$/.test(n)&&!/^(증거|시간|장소|일시|내용|주문|이유|http)/.test(n)?[n,m[2]]:null}
/* 대사, 행동, 속마음으로 나누기 */
function split3(t){const o=[];let r=t.trim();const push=(k,v)=>{v=v.replace(/^[\s,.·—-]+|[\s,·—-]+$/g,'').trim();if(v&&/[\p{L}\p{N}!?…]/u.test(v))o.push([k,v])};
 const re=/[(（]([^()（）]+)[)）]|\*([^*]+)\*|["“「『]([^"”」』]+)["”」』]/g;let i=0,m,q=false;const rest=[];
 while(m=re.exec(r)){rest.push([o.length,r.slice(i,m.index)]);if(m[3]!=null){push('say',m[3]);q=true}else{const v=m[1]??m[2];/속마음|속으로|생각/.test(v.slice(0,6))?push('think',v.replace(/^(속마음|속으로|생각)\s*[:：,]?\s*/,'')):push('act',v)}i=re.lastIndex}
 rest.push([o.length,r.slice(i)]);let add=0;rest.forEach(([p,v])=>{v=v.replace(/^[\s,.·—-]+|[\s,·—-]+$/g,'').trim();if(v&&/[\p{L}\p{N}!?…]/u.test(v)&&!(q&&/^(라고|이라고|하고|며|고)\s*[^\s]{0,6}[.다]*$/.test(v))){o.splice(p+add,0,[q?'act':'say',v]);add++}});return{o,q}}
const chop=(t,n=62)=>{if(t.length<=n+14)return[t];const a=t.match(/[.!?…。]*[^.!?…。]+[.!?…。]*["”']?\s*/g)||[t],o=[];a.forEach(x=>{if(o.length&&(o[o.length-1]+x).length<=n)o[o.length-1]+=x;else o.push(x)});return o.map(x=>x.trim()).filter(Boolean)};

const COL={'검정':'#2b2733','검은':'#2b2733','흑':'#2b2733','블랙':'#2b2733','하양':'#f7f5f2','하얀':'#f7f5f2','흰':'#f7f5f2','백':'#f4f1ee','화이트':'#f7f5f2','은':'#cfd3de','회':'#8f8f9c','잿빛':'#9a9aa8','그레이':'#8f8f9c','금':'#ebc874','노랑':'#f0cc5a','노란':'#f0cc5a','백금':'#f3e6c4','갈':'#7a5240','브라운':'#7a5240','밤':'#5f4034','베이지':'#e2cdb0','빨강':'#c93a45','빨간':'#c93a45','붉은':'#b53a42','적':'#b53a42','레드':'#c93a45','와인':'#7c2e42','분홍':'#f29ab5','핑크':'#f29ab5','주황':'#e8863f','오렌지':'#e8863f','초록':'#4f9a6b','녹':'#4f9a6b','그린':'#4f9a6b','민트':'#8fdcc0','청록':'#3f9aa0','하늘':'#8fc6ee','파랑':'#4a72c4','파란':'#4a72c4','푸른':'#4a72c4','청':'#4a62b8','블루':'#4a72c4','남':'#343f6b','네이비':'#343f6b','보라':'#8468c4','자':'#7a55a8','퍼플':'#8468c4','호박':'#d99a35'};
const colOf=v=>{const h=v.match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/i);if(h){let x=h[1];if(x.length==3)x=[...x].map(c=>c+c).join('');return'#'+x.toLowerCase()}const k=Object.keys(COL).sort((a,b)=>b.length-a.length).find(k=>v.includes(k));return k?COL[k]:null};
const pickN=(A,v)=>{v=v.replace(/\s/g,'');if(!v)return-1;let i=A.findIndex(x=>x.n.replace(/\s/g,'')==v);if(i<0)i=A.findIndex(x=>x.n!='없음'&&(v.includes(x.n.replace(/\s/g,''))||x.n.replace(/\s/g,'').includes(v)));return i};
const DEC=()=>[DECO,PROP,NECK,BACKP].flatMap(o=>Object.keys(o).map(k=>[k,o[k][0]]));
/* 외형 한 줄 → 캐릭터 설정 */
function readLook(line){const o={},kv={};line.split(/[|｜/·;]|,(?=\s*[가-힣]{1,4}\s*[=:：])/).forEach(p=>{const m=p.match(/^\s*([가-힣A-Za-z ]{1,8}?)\s*[=:：]\s*(.+?)\s*$/);if(m)kv[m[1].replace(/\s/g,'')]=strip(m[2])});
 const g=(...k)=>{for(const x of k)if(kv[x]&&!/^\(|^없음$|^-$/.test(kv[x]))return kv[x];return''},set=(k,A,v)=>{const i=v?pickN(A,v):-1;if(i>=0)o[k]=i},col=(k,v)=>{const c=v&&colOf(v);if(c)o[k]=c};
 set('front',FRONT,g('앞머리'));set('back',BACK,g('뒷머리','머리모양','머리'));set('tie',TIE,g('묶음','묶음머리'));set('top',TOP,g('옷','상의','의상'));set('hold',HOLD,g('소품'));
 col('cHair',g('머리색','머리카락색','머리'));col('cEye',g('눈색','눈동자','눈'));if(o.cEye)o.cEye2=o.cEye;col('cTop',g('옷색','상의색','옷'));col('cTop2',g('포인트색','포인트'));col('cBot',g('하의색','하의'));col('cSkin',g('피부색','피부'));
 const im=g('인상','눈매');if(/날카|사나|차가|무서|까칠/.test(im)){o.tail=.75;o.brow=1}else if(/순|처진|온순|부드/.test(im)){o.tail=-.7}
 const d=g('장식','장신구');if(d){o.deco={};let n=0;DEC().sort((a,b)=>b[1].length-a[1].length).forEach(([k,nm])=>{if(n<3&&d.includes(nm)){o.deco[k]='';n++}})}
 return{name:g('이름').replace(/[{}]/g,'')&&!/char|user/.test(g('이름'))?g('이름'):'',set:o,n:Object.keys(o).length}}

function parse(raw,names){const txt=raw.replace(/\r/g,'').replace(/```\w*/g,''),lines=txt.split('\n'),S={};let cur=null;const order=[];
 lines.forEach(l=>{if(!l.trim()||/^\s*([-=*_~─━]\s*){3,}$/.test(l))return;const h=secOf(l);if(h){cur=h[0];if(!S[cur]){S[cur]=[];order.push(cur)}if(bare(h[1]))S[cur].push(h[1]);return}
  if(!cur&&/^[^\p{L}]*(NPC|PC)\s*[|｜]/u.test(l)){(S.look=S.look||[]).push(l);return}(S[cur||'pre']=S[cur||'pre']||[]).push(l)});
 const isAsk=/\{\{char\}\}|■ 진행 방식|■ 시뮬레이션 표기/.test(txt);
 /* 외형과 이름 */
 const look=[null,null];(S.look||[]).forEach(l=>{const b=bare(l),i=/^(NPC|char)/i.test(b)?0:/^(PC|user)/i.test(b)?1:-1;if(i>=0&&!look[i])look[i]=readLook(b.replace(/^(NPC|PC|char|user)\s*[|｜:：-]?\s*/i,''));else if(/[=:：].*[|｜,]/.test(b)){const k=look[0]?look[1]?-1:1:0;if(k>=0)look[k]=readLook(b)}});
 const nm=[names?.[0]||look[0]?.name||'',names?.[1]||look[1]?.name||''];
 if(!nm[0]||!nm[1]){const c={};['hearing','witness','reaction','pre'].forEach(k=>(S[k]||[]).forEach(l=>{const x=label(bare(l));if(x&&!ROLE.some(([,r])=>r.test(x[0]))&&!/^(NPC|PC|두 사람|둘|양측)/i.test(x[0])){const n=x[0].replace(/\s*[(（].*$/,'').trim();if(n.length<=16)c[n]=(c[n]||0)+1}}));
  const K=Object.keys(c),r=[...K].sort((a,b)=>c[b]-c[a]).filter(n=>!nm.some(m=>m&&same(m,n))).slice(0,2).sort((a,b)=>K.indexOf(a)-K.indexOf(b));if(!nm[0])nm[0]=r.shift()||'';if(!nm[1])nm[1]=r.shift()||''}
 const J=k=>(S[k]||[]).map(bare).filter(Boolean),beats=[];const B=(o)=>beats.push(o);
 /* 사건 */
 const cs=J('case').join(' ').replace(/^(사건\s*(번호|명)\s*[:：]?)/,'').trim(),cq=cs.match(/[“"「『<]([^”"」』>]+)[”"」』>]/),ct=(cq?cq[1]:cs.replace(/^.*?(제?\s*\d[\w가-힣-]*\s*호?)\s*[-:：,]?\s*(?:사건명\s*[:：]?)?/,'')||cs).replace(/^[\s–—:：-]+/,'').trim(),cn=(cq?cs.slice(0,cq.index):cs.slice(0,cs.length-ct.length)).replace(/사건\s*(번호|명)\s*[:：]?/g,'').replace(/[\s:：,–—-]+$/,'').trim();
 if(cs)B({sec:'case',kind:'title',who:'chair',no:cn,text:ct});
 J('charges').forEach(l=>[l.replace(/^\d+[.)]\s*/,'')].forEach(t=>B({sec:'charges',kind:'nar',who:'nar',text:t,foc:whoIn(t,nm)})));
 J('evidence').forEach(l=>{const m=l.match(/^(?:증거|EVIDENCE|EX(?:HIBIT)?\.?)?\s*#?\s*(?:([\dA-Z가-하]{1,2})(?=[\s.):：-]))?\s*[.):：-]?\s*(?:[(\[【](.{1,14}?)[)\]】]\s*[:：-]?|([^:：]{1,16})[:：])?\s*(.+)$/i),k=m?strip(m[2]||m[3]||''):'',t=m?m[4]:l;
  const sp=label(l),r=sp&&roleOf(sp[0],nm);if(r&&!/증거|CCTV|문자|사진/.test(sp[0])){speech(sp[0],r,sp[1],'evidence');return}
  [t].forEach(x=>B({sec:'evidence',kind:'ev',who:'pros',type:/CCTV|영상|캠|녹화/i.test(k+t)?'cctv':/문자|카톡|메시지|메신저|DM|채팅|통화|톡/i.test(k+t)?'chat':/사진|캡처|셀카/.test(k+t)?'photo':'memo',title:k||'증거',text:x,no:m&&m[1]||'',foc:whoIn(x,nm)}))});
 /* 대화 */
 function speech(lb,r,t,sec){const{o,q}=split3(t);let g=null;const base={sec,kind:'talk',who:r,name:lb};
  if(!o.length)return;let say=[];const out=[];let act='',think='';o.forEach(([k,v])=>{if(k=='act'){if(say.length){out.push({act,say});act='';say=[]}act=act?act+', '+v:v}else if(k=='think')think=v;else say.push(v)});if(act||say.length)out.push({act,say});
  if(!q&&sec=='reaction'&&out.length==1&&!out[0].act&&/[가-힣](다|음|함|임)\.?$/.test(out[0].say.join(' ')))out[0]={act:out[0].say.join(' '),say:[]};
  out.forEach(x=>{const c=x.say.length?[x.say.join(' ')]:[];if(!c.length)B({...base,act:x.act,say:''});else c.forEach((y,i)=>B({...base,act:i?'':x.act,say:y}))});if(think)B({...base,act:'',say:'',think})}
 ['pre','hearing','witness','reaction'].filter(k=>k!='pre'||!S.hearing).forEach(sec=>{let last=null;(S[sec]||[]).forEach(raw=>{const l=bare(raw).replace(/^\d+[.)]\s+/,'');if(!l)return;const x=label(l);
  if(x){let r=roleOf(x[0],nm);if(!r&&sec=='witness')r='wit';if(!r&&x[1]&&/["“(*]/.test(x[1]))r='wit';if(r){last=[x[0],r];if(x[1].trim())speech(x[0],r,x[1],sec);return}}
  const solo=strip(l).replace(/[:：]$/,'');if(solo.length<=18&&!/[.!?…"”]/.test(solo)){const r=roleOf(solo,nm);if(r&&(/^\s*(\*\*|#)/.test(raw)||same(solo,nm[0])||same(solo,nm[1])||ROLE.some(([,q])=>q.test(solo)))){last=[solo,r];return}}
  if(last&&/^[(（"“*「『]/.test(l)){speech(last[0],last[1],l,sec);return}
  const w=lead(l,nm);if(w){last=[w[0],w[1]];const s3=split3(l);if(s3.q){speech(w[0],w[1],l,sec)}else [l].forEach(t=>B({sec,kind:'talk',who:w[1],name:w[0],act:t,say:'',nar:1}));return}
  if(/^["“「『]/.test(l)&&last){speech(last[0],last[1],l,sec);return}
  [l].forEach(t=>B({sec,kind:'nar',who:'nar',text:strip(t),foc:whoIn(t,nm)}))})});
 /* 판결 */
 const vd=J('verdict');if(vd.length){const a=vd.join(' '),f=vd.slice(0,2).join(' '),pickV=t=>/일부\s*유죄|부분\s*유죄/.test(t)?'일부 유죄':/판단\s*보류|보류|유보/.test(t)?'판단 보류':/무죄/.test(t)&&!/유죄/.test(t)?'무죄':/유죄/.test(t)&&!/무죄/.test(t)?'유죄':/유죄/.test(t)?'일부 유죄':'',v=pickV(f)||pickV(a)||'판결';
  B({sec:'verdict',kind:'verdict',who:'chair',v});vd.forEach((l,i)=>{const t=l.replace(/^(최종\s*)?(판결|주문)\s*[:：]\s*/,'').replace(/^[^\p{L}]*(일부\s*유죄|유죄|무죄|판단\s*보류)[^\p{L}]*$/u,'').trim();if(!t)return;const x=label(t),r=x&&roleOf(x[0],nm);if(r&&/["“(]/.test(x[1]))speech(x[0],r,x[1],'verdict');else [strip(t)].forEach(y=>B({sec:'verdict',kind:'talk',who:'chair',name:'위원장',act:'',say:y}))})}
 J('sentence').map(l=>l.replace(/^\d+[.)]\s*/,'')).forEach((l,i)=>{const x=label(l),r=x&&roleOf(x[0],nm);if(r&&/["“(]/.test(x[1])){speech(x[0],r,x[1],'sentence');return}[strip(l)].forEach(t=>B({sec:'sentence',kind:'order',who:'chair',text:t,act:t,foc:whoIn(t,nm)}))});
 const body=beats.filter(b=>b.kind=='talk').length;return{names:nm,look,beats,title:ct,no:cn,ok:beats.length>=2&&(body>0||order.length>1),isAsk:isAsk&&!body,txt}}
const whoIn=(t,nm)=>{const a=nm[0]&&t.includes(nm[0]),b=nm[1]&&t.includes(nm[1]);return a&&b?'both':a?'npc':b?'pc':/두\s*사람|둘\s*다|둘은|양측|서로|당사자/.test(t)?'both':''};
/* 문장 맨 앞에 나온 사람 */
function lead(l,nm){const h=l.slice(0,16);if(/^(두\s*사람|둘[은이]|양측|당사자)/.test(h))return['두 사람','both'];for(const i of[0,1])if(nm[i]&&h.startsWith(nm[i]))return[nm[i],i?'pc':'npc'];const m=h.match(/^(위원장|재판장|검사|변호인|변호사|위원\s*[A-Z가-힣]?(?=[은는이가의\s])|참고인|증인)/);return m?[m[1].trim(),roleOf(m[1],nm)]:null}

/* 대화창에 한 번에 들어가는 만큼씩 나누기. fit(글)이 참이면 들어감 */
function halve(s,fit){s=s.trim();if(!s)return[];if(fit(s)||s.length<4)return[s];let k=-1,best=1e9;const mid=s.length/2;for(let i=1;i<s.length-1;i++){const sp=s[i]==' ',cm=/[,，、;:·—~]/.test(s[i-1]);if(!sp)continue;const c=Math.abs(i-mid)-(cm?s.length*.2:/[가-힣](고|며|서|면|데|만|자|가|에|로)$/.test(s.slice(0,i))?s.length*.09:/[은는을를한할지의던그이]$/.test(s.slice(0,i))?-s.length*.08:0);if(c<best){best=c;k=i}}if(k<0)k=Math.ceil(mid);return[...halve(s.slice(0,k),fit),...halve(s.slice(k),fit)]}
function pages(t,fit){t=t.replace(/\s+/g,' ').trim();if(!t)return[''];const S=t.match(/[.!?…。]*[^.!?…。]+(?:[.!?…。]+(?=[^\s"”'’」』)]))?[.!?…。]*["”'’」』)]*\s*/g)||[t],o=[];if(S.join('').length<t.length)return halve(t,fit);let cur='';S.forEach(x=>{if(fit((cur+x).trim())){cur+=x;return}if(cur.trim())o.push(cur.trim());cur='';if(fit(x.trim()))cur=x;else{const h=halve(x,fit);o.push(...h.slice(0,-1));cur=h[h.length-1]+' '}});if(cur.trim())o.push(cur.trim());return o}
function paginate(beats,nm,room){const out=[];beats.forEach((b,bi)=>{const push=x=>out.push({...x,bi});if(['title','verdict','ev'].includes(b.kind))return push(b);const own=(k,t)=>t.forEach((p,i)=>push({...b,[k]:p,...(k=='text'?{foc:whoIn(p,nm)||b.foc}:{})}));
  if(b.kind=='talk'&&!b.say&&!b.think)return own('act',pages(b.act,t=>room({...b,act:''},t)));
  if(b.kind=='nar'&&b.sec!='charges')return own('text',pages(b.text,t=>room(b,t)));
  const k=b.kind=='talk'?(b.say?'say':'think'):'text',full=b[k];let act=b.act||'';
  if(b.kind=='talk'&&act&&!room(b,full.slice(0,18))){pages(act,t=>room({...b,act:''},t)).forEach(p=>push({...b,act:p,say:'',think:''}));act=''}
  let P1=pages(full,t=>room({...b,act},t));if(act&&P1.length>1){const r=full.replace(/\s+/g,' ').trim().slice(P1[0].length).trim();P1=[P1[0],...pages(r,t=>room({...b,act:''},t))]}P1.map(p=>b.kind=='ev'?p.replace(/^\/\s*/,'').replace(/\s*\/$/,''):p).forEach((p,i)=>push({...b,act:b.kind=='talk'?(i?'':act):b.act,[k]:p,full,cont:i>0}))});return out}
