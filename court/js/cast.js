'use strict';
/* 출연진 꾸미기 */
const hash=t=>{let h=7;for(const c of String(t))h=(h*31+c.codePointAt(0))>>>0;return h};
const rng=h=>{let q=(h%2147483646)+1;return()=>(q=q*16807%2147483647)/2147483647};
const iF=n=>FRONT.findIndex(x=>x.n==n),iB=n=>BACK.findIndex(x=>x.n==n),iT=n=>TOP.findIndex(x=>x.n==n),iP=n=>BOT.findIndex(x=>x.n==n);
const STAFF={
chair:{front:iF('깐 머리'),back:iB('귀 보이는 숏'),cHair:'#e9e6ee',top:iT('롱코트'),cTop:'#3a2f4d',cTop2:'#f1c75b',bot:0,cBot:'#2c2438',cEye:'#8a6a4a',cEye2:'#8a6a4a',brow:4,cBrow:'#d8d3de',tail:.3,mo:5,deco:{beard:'#f4f1f6',square:'#5a4a3a'}},
m1:{front:iF('일자 앞머리'),back:iB('동그란 보브'),cHair:'#6b4a7a',top:iT('롱코트'),cTop:'#3a2f4d',cTop2:'#e0628a',bot:0,cBot:'#2c2438',cEye:'#b06cc0',cEye2:'#b06cc0',brow:1,mo:4,deco:{round:'#8a6a4a'}},
m2:{front:iF('덮수룩'),back:iB('짧게 친 머리'),cHair:'#c98a4a',top:iT('롱코트'),cTop:'#3a2f4d',cTop2:'#7fb84a',bot:0,cBot:'#2c2438',cEye:'#5a9a4a',cEye2:'#5a9a4a',brow:3,mo:25,tail:-.6,deco:{egg:'#fff6e2'}},
pros:{front:iF('느슨한 포마드'),back:iB('빗어 넘긴 뒷머리'),cHair:'#2b2630',top:iT('정장'),cTop:'#6b2f45',cTop2:'#f1c75b',bot:0,cBot:'#3a2030',cEye:'#c23a4a',cEye2:'#c23a4a',brow:2,tail:.8,mo:18,shoe:1,cShoe:'#2b2028'},
def:{front:iF('까치 앞머리'),back:iB('귀 보이는 숏'),aho:2,cHair:'#5f7f9a',top:iT('셔츠와 넥타이'),cTop:'#f7fbff',cTop2:'#3a7fb0',bot:0,cBot:'#465a78',cEye:'#3a8fc0',cEye2:'#3a8fc0',brow:3,tail:-.6,mo:16,shoe:1,cShoe:'#3a3040',deco:{round:'#4a6a8a'}}};
const ST=k=>mk({ex:0,arm:0,bl:1,...STAFF[k]});
const HAIR=['#2f2a38','#5b4a48','#7a5240','#a5583f','#d9925f','#e6b45a','#f0e2be','#cfd3de','#eba0b8','#8b80c0','#5a78b8','#5fa89a'],EYE=['#5a3a2c','#c98a2c','#c94a4a','#e0628a','#8a6cd5','#4a7fc1','#45a8c8','#3f9276','#7f8590'];
const deepen=(c,k)=>shade(c,-k);
/* 외형이 안 적힌 항목은 이름을 씨앗 삼아 어울리게 채움 */
function dress(name,look,who,salt=0){const r=rng(hash(name+who)+salt*977),pick=a=>a[r()*a.length|0],set=look?.set||{},npc=who=='npc';
 const s=mk({name});s.front=pick(npc?['7대3 가르마','옆가르마','M자 앞머리','5대5 가르마','덮수룩','한쪽 눈 가림'].map(iF):['시스루','일자 앞머리','포슬 앞머리','히메컷','살랑 앞머리','덮수룩'].map(iF));
 s.back=pick(npc?['숏컷','귀 보이는 숏','숏 울프','살짝 곱슬 숏컷','삐죽 숏'].map(iB):['단발','중단발','동그란 보브','긴 층머리','긴 생머리','숏컷'].map(iB));
 s.cHair=HAIR[r()**1.7*HAIR.length|0];s.cEye=s.cEye2=pick(EYE);s.top=pick((npc?['정장','셔츠와 넥타이','롱코트','니트','가디건']:['후드티','니트','세일러복','멜빵','가디건']).map(iT));s.cTop=pick(npc?['#4a5170','#3f4a45','#6b4a55','#e8e2da','#5a5f78']:['#ffd9a0','#bfe0f5','#ffc9d8','#d9ccf5','#c9ead8']);s.bot=pick(npc?[0,7]:[0,1,5]);s.cBot=pick(['#3a3a4a','#66749f','#8a7a6a','#7a8fc0','#5b5470']);s.tail=npc?.4:-.35;s.brow=1;s.shoe=npc?1:0;if(npc)s.cShoe='#3a3038';
 Object.assign(s,structuredClone(set));if(!set.cTop2)s.cTop2=hash(s.cTop)%2?shade(s.cTop,.55):shade(s.cTop,-.35);if(set.deco){for(const k in s.deco)s.deco[k]=decoCol(k,s)}
 s.cBrow=new T.Color(s.cHair).getHSL({}).l>.72?shade(s.cHair,-.35):shade(s.cHair,-.3);s.cTie=s.cTop2;s.arm=0;s.hold=0;s.emo=0;s.ex=0;return s}
const decoCol=(k,s)=>NECK[k]||['bigbow','sidebow','backbow','beanie','beret','phones'].includes(k)?s.cTop2:['tcat','tfox'].includes(k)?s.cHair:NM(k)[1];
/* 참고인: 이름에 들어 있는 낱말로 분장 */
function witness(name){const r=rng(hash(name)),s=mk({name}),n=name,D=s.deco,pick=a=>a[r()*a.length|0];s.front=pick([0,1,3,10,12,14]);s.back=pick([0,2,3,5,10,15]);s.cHair=pick(HAIR);s.cEye=s.cEye2=pick(EYE);s.top=pick([0,1,5,6,9,11]);s.cTop=pick(['#ffe08a','#a9e0c8','#f7b8a0','#c8c0f0','#a9d3f0']);s.cTop2=shade(s.cTop,-.3);s.bot=pick([0,1]);s.brow=1;s.mo=pick([0,1,3]);
 if(/고양이|냥/.test(n)){D.cat=D.tcat='#fff';s.mo=1;s.cHair='#e8a85a';s.top=9;D.bell='#f1c75b'}else if(/개|강아지|댕|멍/.test(n)){D.dog='#fff';s.cHair='#c98a55';D.scarf='#e0483e'}else if(/토끼/.test(n)){D.rabbit='#fff';s.cHair='#f4eee8'}else if(/여우/.test(n)){D.fox=D.tfox='#e08a4a';s.cHair='#e08a4a'}else if(/곰/.test(n)){D.bear='#fff';s.cHair='#9a6a4a'}
 if(/할머니|할아버지|어르신/.test(n)){s.cHair='#dcd8e0';s.back=0;s.tie=/할머니/.test(n)?6:0;s.front=5;D.round='#8a6a4a';s.top=/할머니/.test(n)?12:6;s.cBrow='#b8b2c0'}if(/간호|의사|병원/.test(n)){D.nurse='#ffffff';s.cTop='#ffffff'}if(/경찰|경비|군|기사단/.test(n)){D.officer='#3d5a8c';s.top=15;s.cTop='#3d5a8c'}if(/왕|황제|공주|왕자/.test(n))D.crown='#f1c75b';if(/악마|마왕/.test(n)){D.horn='#5a2f40';D.devil='#5a2f40'}if(/천사|신(?!\S)/.test(n)){D.halo='#ffe272';D.angel='#ffffff'}if(/마녀|마법/.test(n))D.witch='#5a4283';if(/메이드|하녀/.test(n)){s.top=8;D.maidband='#ffffff'}if(/배달|기사|알바|편의점|점원|직원/.test(n)&&!D.cat){D.beret='#e0483e'}
 for(const k in D)if(D[k]=='#fff')D[k]=s.cHair;s.cBrow=shade(s.cHair,-.3);return s}
