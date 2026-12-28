'use strict';
/* 글에 적힌 행동 → 몸동작. 위에 있을수록 먼저 고름 */
const ACT=[
['hug',/껴안|끌어안|안아\s*(준|주|버)|안긴|품에|포옹|와락|안는다|안았/],['kiss',/입\s*을?\s*맞|키스|뽀뽀|입맞춤/],['hold',/기대|기댄|손.{0,8}(잡|깍지|맞잡|포갠)|깍지/],['pat',/쓰다듬|토닥|다독|어깨를?\s*(두드|감싸)/],['pinch',/꼬집|볼을?\s*(잡|콕|찌)|(콕|쿡)\s*찌|찌르|찌른/],['push',/밀치|밀친|밀쳐|밀어|걷어차|발로\s*차|때리|때린|쥐어박|멱살|딱밤/],['whisper',/귓속말|속삭|소곤|귀에\s*대고/],
['kneel',/무릎.{0,4}(꿇|꿇는)|무릎꿇/],['flee',/뛰쳐|도망|달아나|퇴장|나가\s*(버|려)|자리를\s*(뜨|떠|피)|줄행랑/],['collapse',/주저앉|쓰러|무너|털썩|엎드|드러눕|기절|머리를?\s*(박|찧)|미끄러|넘어/],
['gavel',/의사봉|망치|땅\s*땅|탕\s*탕/],['slam',/(책상|탁자|연단|단상|테이블).{0,14}(치|친|두드|내리|때|쾅)|쾅|내리친|내리치|내려치/],['enter',/들어온|들어오|입장|등장|나타난|걸어\s*나/],['approach',/(^|\s)다가[가간갔와온왔서선섰오]|성큼|걸어|옆으로|옆에\s*(선|서)|가까이/],['run',/뛰어|달려|후다닥/],
['raise',/손을?\s*(번쩍\s*)?(들|든)|거수|(^|\s)이의|발언권|손을?\s*흔/],['point',/가리키|손을?\s*뻗|가리킨|삿대질|손가락질|지목|손가락/],['show',/(서류|사진|증거|종이|편지|메모|영수증|문서|자료|수첩|봉투|일기|목록).{0,16}(내|꺼|들|펼|흔|건|제출|넘|읽)|제출|던지|던진|내던/],['phone',/휴대폰|핸드폰|스마트폰|폰을|화면을/],['drink',/마시|마신|들이켜|홀짝|물컵|물잔|찻잔|커피/],['eat',/먹는다|먹으|먹여|먹고|먹기|베어\s*물|떠먹|한\s*입|오물/],['heart',/하트|사랑한다|고백/],
['cry',/눈물|울먹|울음|운다|울고|울며|훌쩍|흐느|오열|글썽/],['laugh',/웃음.{0,4}(터|참)|폭소|깔깔|킥킥|큭큭|박장|웃는|웃으|웃었|피식|키득|비웃|실실/],['cover',/얼굴을?\s*(감|가리|묻)|눈을\s*(가리|감싸)|이마를?\s*(짚|감)|머리를?\s*(감싸|싸매|쥐|짚)|마른세수/],
['bow',/꾸벅|고개를?\s*(푹\s*|깊이\s*)?숙|허리를?\s*숙|사과|절을|조아|절한|절하|싹싹|빈다|빌며|용서|고개를\s*떨/],['away',/고개를?\s*(홱\s*|휙\s*)?돌|시선.{0,8}(피|돌|떨|내리)|외면|딴청|눈을\s*피|눈길|모른\s*척|딴\s*곳|침묵|입을?\s*다물|입을?\s*다문/],['tilt',/갸웃|갸우뚱/],['nod',/끄덕|수긍|동의/],['shake',/고개를?\s*(젓|저으|가로|내저|흔)|절레|도리/],['sigh',/한숨|어이없|기가\s*막|헛웃|혀를\s*차|눈을\s*감|안도|가슴을?\s*쓸/],['cross',/팔짱|부풀|삐죽|삐진|삐친|턱을?\s*(괴|치켜|들)|다리를\s*꼬/],['shrug',/으쓱|어깨를/],
['blush',/붉어|붉힌|붉히|빨개|빨갛|새빨|화끈|홍조|귀\s*끝|얼굴이\s*달/],['shock',/깜짝|놀라|놀란|경악|눈을?\s*(크게|동그|휘둥)|휘둥|입을?\s*(떡|벌)|충격|얼어붙|굳는|굳어|멈칫|움찔|흠칫|당황|말문|동요/],['stand',/벌떡|일어나|일어서|일어선|박차/],['glare',/노려|째려|쏘아|흘겨|흘긴|부릅|인상을?\s*(쓰|찌)|미간|이를?\s*(갈|악)|주먹|발끈|버럭|소리친|소리치|고함|씩씩|격분|분노|으르렁/],
['clap',/박수|손뼉/],['dance',/춤|덩실|폴짝|방방|깡충|환호/],['fidget',/꼼지락|만지작|안절부절|머뭇|우물쭈물|쭈뼛|손톱|부들|식은땀|침을?\s*삼|더듬|떨며|떤다|긁적|긁는|발끝/],['sleep',/졸|하품|꾸벅꾸벅/],['glasses',/안경/],['stare',/바라|쳐다|응시|올려다|내려다|마주|눈을\s*맞/],['swap',/역할.{0,4}(교환|바꿔|바꾼|체인지)|자리를?\s*바/],['smile',/미소|웃/],['sit',/앉|착석/]];
/* 한 줄에 동작이 여러 개면 적힌 순서대로 최대 셋 */
function actsOf(t){if(!t)return[];const f=[];for(const[k,r]of ACT){const m=t.match(r);if(!m)continue;const a=m.index,b=a+m[0].length;if(f.some(x=>a<x.b&&b>x.a||x.k==k))continue;f.push({k,a,b})}f.sort((x,y)=>x.a-y.a);
 let L=f.map(x=>x.k);const pair=L.some(k=>META[k].pair&&!['approach','run'].includes(k)),strong=L.some(k=>!['stare','smile','blush','sit'].includes(k));if(pair)L=L.filter(k=>!['approach','run','stand'].includes(k));if(L.length>1&&strong)L=L.filter(k=>!['stare','sit','smile'].includes(k));if(L.length>1)L=L.filter(k=>k!='blush');if(L.includes('enter'))L=L.filter(k=>k!='approach'&&k!='run');return L.slice(0,4)}
const redIn=t=>/붉어|붉힌|붉히|빨개|빨갛|새빨|화끈|홍조|얼굴이\s*달/.test(t||'');
/* 동작별 표정, 머리 위 표시, 예능 자막 */
const META={slam:{ex:3,em:4,fx:'쾅!!',shake:1},gavel:{fx:'땅! 땅! 땅!',prop:'gavel'},point:{ex:3,em:8,fx:'척!'},raise:{em:8,fx:'번쩍'},stand:{em:8,fx:'벌떡!'},glare:{ex:3,em:4,fx:'찌릿'},cry:{ex:4,em:3,fx:'훌쩍…'},laugh:{ex:7,em:6,fx:'푸하핫'},smile:{ex:1,em:1},collapse:{ex:5,fx:'털썩'},kneel:{ex:4,fx:'털썩'},bow:{ex:2,fx:'꾸벅'},away:{ex:2,em:5,fx:'휙'},tilt:{em:7,fx:'갸웃'},nod:{ex:2,fx:'끄덕끄덕'},shake:{ex:2,fx:'절레절레'},sigh:{ex:2,em:5,fx:'하아…'},cross:{ex:0,fx:'흥'},shrug:{ex:0,em:5,fx:'으쓱'},blush:{ex:5,em:2,fx:'화끈',red:1},shock:{ex:5,em:8,fx:'!!'},
clap:{ex:1,em:6,fx:'짝짝짝'},dance:{ex:7,em:6,fx:'덩실덩실'},fidget:{ex:5,em:3,fx:'꼼지락'},sleep:{ex:2,em:5,fx:'쿨…'},glasses:{fx:'번뜩',em:1},stare:{em:0},hug:{ex:2,em:2,fx:'와락!',pair:1,red:1},kiss:{ex:2,em:2,fx:'쪽♥',pair:1,red:1},hold:{ex:1,em:2,fx:'꼬옥',pair:1},pat:{ex:1,em:6,fx:'토닥토닥',pair:1},pinch:{ex:3,em:0,fx:'쭈욱',pair:1},push:{ex:3,em:4,fx:'퍽!',pair:1,shake:.5},whisper:{ex:0,em:5,fx:'소곤소곤',pair:1},approach:{fx:'성큼',pair:1},run:{ex:7,fx:'후다닥',pair:1},flee:{ex:5,em:3,fx:'후다닥!'},enter:{fx:'등장!'},
show:{prop:'paper',fx:'짜잔'},phone:{prop:'phone'},drink:{prop:'cup',ex:2,fx:'꿀꺽'},heart:{prop:'heart',ex:1,em:2,fx:'두근'},eat:{prop:'pudding',ex:1,em:6,fx:'냠냠'},cover:{ex:4,em:3,fx:'절망'},swap:{ex:7,fx:'교대!'},sit:{ex:0}};
const bump=(t,a,b,c,d)=>ss(a,b,t)*(1-ss(c,d,t));
/* 몸 상태: I 안쪽 팔(상대 쪽), O 바깥 팔 = [위로, 앞으로]. h* 고개, lean 숙임, y 높이, sq 납작해짐, roll 기울기 */
const rest=()=>({I:[0,0],O:[0,0],hx:0,hy:0,hz:0,lean:0,y:0,sq:0,roll:0,ry:0,lI:0,lO:0,z:0,x:0});
/* t 초, d 길이. 상대는 안쪽에 있음 */
const CLIP={
slam(p,t){const up=bump(t,0,.22,.3,.38),dn=bump(t,.34,.4,1.6,2);p.I=[up*1.5+dn*-.12,up*.6+dn*1.35];p.O=[up*1.5+dn*-.12,up*.6+dn*1.35];p.lean=dn*.16-up*.08;p.y=up*.2;p.sq=bump(t,.36,.42,.46,.62)*.13;p.hx=dn*.06},
gavel(p,t){p.R=[0,ss(0,.15,t)*1.0*(1-ss(1.7,2.1,t))];for(const k of[.15,.6,1.05])p.R[0]+=bump(t,k-.15,k+.05,k+.1,k+.2)*1.1;p.lean=.05;p.sq=[.33,.78,1.23].reduce((a,k)=>a+bump(t,k-.03,k,k+.02,k+.12)*.05,0)},
point(p,t,d){const u=ss(0,.16,t)*(1-ss(d-.35,d,t));p.I=[u*.55+Math.sin(t*22)*.05*u,u*.25];p.O=[-.1*u,.2*u];p.lean=u*.06;p.ry=u*.5;p.roll=u*.05},
raise(p,t,d){const u=ss(0,.18,t)*(1-ss(d-.35,d,t));p.O=[u*1.75,u*.15];p.y=bump(t,0,.12,.16,.34)*.3;p.sq=-u*.03},
stand(p,t){p.y=bump(t,0,.14,.18,.4)*.55;p.sq=-bump(t,0,.1,.2,.4)*.12+bump(t,.38,.44,.48,.62)*.12;const u=bump(t,0,.12,1.3,1.8);p.I=[u*.5,u*.3];p.O=[u*.5,u*.3];p.lean=u*.08},
glare(p,t,d){const u=ss(0,.2,t)*(1-ss(d-.3,d,t));p.lean=u*.16;p.ry=u*.45;p.I=[-.1*u,.3*u];p.O=[-.1*u,.3*u];p.x=Math.sin(t*48)*.012*u;p.hx=u*.08},
cry(p,t,d){const u=ss(0,.3,t)*(1-ss(d-.3,d,t)),s=Math.sin(t*13)*u;p.I=[.55*u,1.25*u];p.O=[.55*u,1.25*u];p.hx=u*.2+s*.03;p.y=Math.abs(s)*.03;p.lean=u*.06},
cover(p,t,d){const u=ss(0,.25,t)*(1-ss(d-.3,d,t));p.I=[.95*u,1.35*u];p.O=[.95*u,1.35*u];p.hx=u*.32;p.lean=u*.1;p.hz=Math.sin(t*6)*.04*u},
laugh(p,t,d){const u=ss(0,.15,t)*(1-ss(d-.3,d,t)),s=Math.abs(Math.sin(t*10))*u;p.y=s*.07;p.lean=-.08*u+s*.06;p.I=[.1*u,1*u];p.O=[.5*u,.2*u];p.hx=-.12*u;p.hz=Math.sin(t*5)*.06*u},
smile(p,t,d){p.hz=.1*ss(0,.3,t)*(1-ss(d-.3,d,t))},
bow(p,t,d){const u=bump(t,.1,.5,d-.7,d-.15);p.lean=u*.42;p.hx=u*.3;p.I=[-.15*u,.3*u];p.O=[-.15*u,.3*u]},
kneel(p,t,d){const u=ss(0,.35,t)*(1-ss(d-.25,d,t));p.y=-.17*u;p.lI=p.lO=1.5*u;p.lean=.14*u;p.I=[.1*u,1.2*u];p.O=[.1*u,1.2*u];p.hx=.2*u;p.sq=bump(t,.3,.36,.4,.55)*.1},
collapse(p,t,d){const u=ss(.05,.4,t)*(1-ss(d-.3,d,t));p.y=-.17*u;p.lI=p.lO=-1.35*u;p.sq=bump(t,.36,.43,.48,.7)*.16;p.lean=.1*u;p.hx=.3*u;p.I=[-.2*u,.1*u];p.O=[-.2*u,.1*u];p.hz=.1*u},
away(p,t,d){const u=ss(0,.16,t)*(1-ss(d-.35,d,t));p.hy=-.85*u;p.ry=-.25*u;p.hx=-.06*u;p.O=[-.1*u,.3*u]},
tilt(p,t,d){const u=ss(0,.2,t)*(1-ss(d-.3,d,t));p.hz=.26*u;p.O=[.7*u,1.2*u]},
nod(p,t){p.hx=(1-Math.cos(t*9))*.11*(1-ss(1.6,2,t))},
shake(p,t){p.hy=Math.sin(t*9)*.38*(1-ss(1.5,2,t));p.hx=.08},
sigh(p,t){const u=bump(t,0,.5,.6,1.5);p.y=u*.05;p.sq=-u*.05+bump(t,.7,1.3,1.5,2.2)*.06;p.hx=bump(t,.6,1.1,1.6,2.2)*.24},
cross(p,t,d){const u=ss(0,.25,t)*(1-ss(d-.35,d,t));p.I=[0,1.85*u];p.O=[.12*u,1.85*u];p.hx=-.1*u;p.lean=-.04*u;p.hy=-.15*u},
shrug(p,t){const u=bump(t,0,.2,.8,1.2);p.I=[.55*u,.1*u];p.O=[.55*u,.1*u];p.hz=.16*u;p.y=.04*u},
blush(p,t,d){const u=ss(0,.3,t)*(1-ss(d-.3,d,t));p.hx=.16*u;p.hy=-.3*u;p.I=[.2*u,1.35*u];p.O=[.2*u,1.35*u];p.roll=Math.sin(t*3.2)*.03*u},
shock(p,t){const u=bump(t,0,.08,.9,1.6);p.y=bump(t,0,.1,.14,.32)*.32;p.lean=-.13*u;p.I=[.8*u,.15*u];p.O=[.8*u,.15*u];p.sq=-bump(t,0,.08,.14,.3)*.12;p.x=Math.sin(t*50)*.02*bump(t,.3,.35,.7,.9)},
clap(p,t,d){const u=ss(0,.2,t)*(1-ss(d-.3,d,t)),s=Math.sin(t*16)*.22;p.I=[.1*u,(1.45+s)*u];p.O=[.1*u,(1.45+s)*u];p.y=Math.abs(Math.sin(t*8))*.05*u},
dance(p,t,d){const u=ss(0,.2,t)*(1-ss(d-.3,d,t)),s=Math.sin(t*7);p.I=[(.8+s*.5)*u,.2*u];p.O=[(.8-s*.5)*u,.2*u];p.y=Math.abs(Math.sin(t*7))*.24*u;p.roll=s*.1*u;p.hz=-s*.1*u;p.ry=Math.sin(t*3.5)*.4*u},
fidget(p,t,d){const u=ss(0,.2,t)*(1-ss(d-.3,d,t));p.I=[.05*u,(1.5+Math.sin(t*11)*.12)*u];p.O=[.05*u,(1.5-Math.sin(t*11)*.12)*u];p.hx=.16*u;p.hy=Math.sin(t*2.6)*.2*u;p.roll=Math.sin(t*4)*.03*u},
sleep(p,t,d){const u=ss(0,.4,t)*(1-ss(d-.2,d,t));p.hx=(.18+.16*Math.sin(t*2.4))*u;p.roll=Math.sin(t*1.3)*.05*u},
glasses(p,t){const u=bump(t,0,.25,1.2,1.6);p.O=[1.15*u,1.4*u];p.hx=-.06*u},
stare(p,t,d){const u=ss(0,.3,t)*(1-ss(d-.3,d,t));p.ry=.5*u;p.hy=.25*u},
show(p,t,d){const u=ss(0,.22,t)*(1-ss(d-.35,d,t));p.R=[.75*u+Math.sin(t*6)*.05*u,1.0*u];p.lean=.06*u},
phone(p,t,d){const u=ss(0,.22,t)*(1-ss(d-.35,d,t));p.R=[.5*u,1.25*u];p.hx=.12*u},
drink(p,t){const u=bump(t,0,.35,1.3,1.8);p.R=[1.0*u,1.6*u];p.hx=-.22*bump(t,.3,.6,1.1,1.5)},
eat(p,t,d){const u=ss(0,.22,t)*(1-ss(d-.35,d,t)),b=Math.max(0,Math.sin(t*5))*u;p.R=[(.12+b*.22)*u,1.5*u];p.hx=.1*b;p.y=Math.abs(Math.sin(t*5))*.03*u},
heart(p,t,d){const u=ss(0,.22,t)*(1-ss(d-.35,d,t));p.R=[.45*u,1.2*u];p.y=Math.abs(Math.sin(t*5))*.06*u;p.ry=.4*u},
hug(p,t,d){const u=ss(.7,.95,t);p.I=[.1*u,1.2*u];p.O=[.1*u,1.45*u];p.roll=Math.sin(t*2.6)*.045*u;p.sq=bump(t,.9,.97,1,1.2)*.08;p.hz=.1*u},
hold(p,t){const u=ss(.6,.9,t);p.I=[.12*u+Math.sin(t*4)*.09*u,.2*u];p.hz=.06*u},
pat(p,t,d){const u=ss(.6,.85,t)*(1-ss(d-.3,d,t));p.I=[(1.0+Math.sin(t*9)*.18)*u,.5*u];p.hz=.05*u},
pinch(p,t,d){const u=ss(.6,.85,t)*(1-ss(d-.3,d,t));p.I=[.6*u,(1+Math.sin(t*8)*.12)*u];p.O=[.6*u,1.4*u]},
push(p,t){const a=bump(t,.55,.72,.76,.82),b=bump(t,.78,.86,1.1,1.5);p.I=[.2*b,(1.4*b-.4*a)];p.O=[.2*b,1.5*b];p.lean=.2*b-.1*a},
whisper(p,t,d){const u=ss(.6,.9,t)*(1-ss(d-.3,d,t));p.I=[.8*u,.9*u];p.roll=.09*u;p.hy=.4*u},
kiss(p,t){const u=bump(t,.8,1.1,1.4,1.8);p.roll=.13*u;p.hy=.5*u;p.hz=.08*u;p.I=[.1*u,.6*u]},
swap(p,t){p.y=Math.abs(Math.sin(Math.min(t,1.2)/1.2*Math.PI*2))*.25;p.ry=ss(0,1.2,t)*Math.PI*2},
approach(){},run(){},flee(p,t){p.I=[.6,.1];p.O=[.6,.1]},enter(){},sit(p,t){p.sq=bump(t,0,.3,1.2,1.8)*.05},
react(p,t){const u=bump(t,.75,.95,1.6,2.2);p.sq=-.05*u;p.I=[.3*u,.1*u];p.O=[.3*u,.1*u]},
pushed(p,t){const u=bump(t,.8,.9,1.3,1.8);p.roll=-.22*u;p.I=[.9*u,0];p.O=[.9*u,0];p.y=bump(t,.8,.88,.92,1.1)*.2}};
/* 말할 때 손짓 */
const TALK=[(p,t,u)=>{p.O[0]+=(.35+Math.sin(t*4.3)*.18)*u;p.O[1]+=(.7+Math.sin(t*3.1)*.2)*u},(p,t,u)=>{p.I[0]+=(.3+Math.sin(t*3.7)*.2)*u;p.I[1]+=.8*u;p.O[1]+=.3*u},(p,t,u)=>{const s=Math.sin(t*4);p.I[0]+=(.3+s*.14)*u;p.O[0]+=(.3-s*.14)*u;p.I[1]+=.65*u;p.O[1]+=.65*u}];
/* 동작이 없을 때 말투에서 표정 고르기 */
const moodOf=t=>/ㅠ|ㅜ|흑|으앙|미안|죄송/.test(t)?4:/[!！]{1,}\s*["”]?$/.test(t)&&/왜|아니|뭐|당장|감히|거짓|이의|말도/.test(t)?3:/\?!|!\?|헉|뭐\?|네\?|설마/.test(t)?5:/ㅋ|하하|헤헤|히히|후후|좋아|고마/.test(t)?1:/^\s*[…·.]{1,}/.test(t)?2:null;
