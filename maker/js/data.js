'use strict';
/* 기본값, 색 목록, 예시 캐릭터, 저장 데이터 검사 */
const HC=['#2b2430','#4a3a3a','#6b4a3a','#a8432f','#e07b39','#e8b04c','#f3e2bd','#d9dde6','#f49ab5','#d13b52','#8c6ce0','#4a62b8','#6fb7e6','#6fc4b4','#7fa84a'],
CC=['#ffffff','#f4e6d2','#ffd75e','#f28c3c','#e0483e','#ff9ab4','#b05c86','#8c6ce0','#4a7fc1','#8fd0f0','#5db3a3','#6c9a4c','#8a5a3c','#8b8794','#4b4660','#2b2430'],
EC=['#5a3a2c','#a8602c','#e0a02c','#c93a3a','#e0628a','#9a6cf5','#4a7fc1','#45b8d8','#3fa286','#7a8f3a','#7f8590','#2b2430'],
SC=['#fff0e4','#ffe3c8','#fbd3b0','#eab98e','#cf9468','#a26a48','#744832','#e6dcf5','#cfe8d6'],
BC=['#a9e0f7','#ffc9d8','#ffe58a','#8fdcc0','#c9b8f0','#f4a98a','#7fa8dc','#ffffff','#e6e1da','#5b5470'];
const D={name:'',ex:0,eg:0,tail:0,mo:0,brow:0,bl:1,mark:{},front:0,back:2,tie:0,aho:0,hmode:0,shine:0,str:1,bald:0,arm:0,top:0,pat:0,bot:1,shoe:0,sock:1,deco:{},hold:0,emo:0,bg:0,line:1,look:0,dot:0,light:0,shadow:0,tilt:0,size:0,vol:0,
 cSkin:'#fff0e4',cEye:'#f2a531',cEye2:'#f2a531',cBrow:'#4a4145',cMouth:'#ef8088',cBlush:'#ff9c86',cHair:'#5b4a48',cHair2:'#f2a8bd',cTie:'#e23b52',cTop:'#fbf6ec',cTop2:'#5b8fd0',cBot:'#66749f',cShoe:'#46404f',cSock:'#ffffff',cBg:'#e6dcff'};
const PRE=[
{n:'기본',s:{front:0,back:0,cHair:'#5b4a48',top:0,cTop:'#bfe0f5',cTop2:'#ffffff',bot:1,cBot:'#66749f'}},
{n:'졸린 고양이',s:{ex:2,arm:5,front:9,back:0,aho:1,cHair:'#3f3d49',mo:1,cEye:'#7fb84a',cEye2:'#7fb84a',top:1,cTop:'#6a6780',cTop2:'#f2a8bd',bot:1,cBot:'#e9e2d6',deco:{cat:'#3f3d49',tcat:'#3f3d49'},emo:5,cBg:'#c9b8f0'}},
{n:'우편배달부',s:{ex:1,front:3,back:9,cHair:'#a5583f',mo:3,cEye:'#3b5bdb',cEye2:'#3b5bdb',top:15,cTop:'#3d5a8c',cTop2:'#ffd75e',bot:0,cBot:'#2f3a58',shoe:2,cShoe:'#5a3a2c',arm:2,deco:{officer:'#3d5a8c',scarf:'#e0483e'},mark:{freck:1},bg:5,cBg:'#8fb0e0'}},
{n:'딸기 메이드',s:{ex:6,arm:4,front:0,back:5,tie:3,cHair:'#eba0b8',cEye:'#d83a5c',cEye2:'#d83a5c',mo:1,bl:2,top:8,cTop:'#5a2f40',cTop2:'#ffffff',shoe:5,cShoe:'#5a2f40',sock:2,deco:{maidband:'#ffffff'},emo:2,bg:2,cBg:'#ffc9d8'}},
{n:'까칠한 마법사',s:{ex:3,brow:2,tail:.8,front:6,back:6,cHair:'#6f66a0',mo:5,cEye:'#e8b93c',cEye2:'#b07cf5',top:10,cTop:'#4a4068',cTop2:'#9c78f0',bot:0,cBot:'#2f2944',shoe:3,cShoe:'#2f2944',hold:2,deco:{witch:'#5a4283'},emo:4,cBg:'#f4c95a'}},
{n:'해바라기 소풍',s:{tail:-.7,front:7,back:2,cHair:'#e6b45a',mo:2,cEye:'#6b8f3a',cEye2:'#6b8f3a',top:9,cTop:'#fff6d8',cTop2:'#5a8fce',bot:1,cBot:'#5a8fce',shoe:0,cShoe:'#ffffff',arm:6,deco:{straw:'#efc873'},bg:4,cBg:'#9fe0c8'}}];

const mk=o=>({...structuredClone(D),...structuredClone(o)});
const okc=v=>/^#[0-9a-f]{6}$/i.test(v);
const LEN={brow:BROW,mo:MOUTH,bl:BLUSH,front:FRONT,back:BACK,tie:TIE,aho:AHO,arm:POSE,ex:EXPR,top:TOP,pat:PAT,bot:BOT,shoe:SHOE,sock:SOCK,hold:HOLD,emo:EMO,bg:BG};
function clean(o){const s=mk({});if(!o||typeof o!='object')return null;if(typeof o.name=='string')s.name=o.name.slice(0,16);for(const k in D){if(k=='name')continue;const v=o[k];if(k[0]=='c'&&typeof D[k]=='string'){if(okc(v))s[k]=v}else if(k=='mark')for(const m in MARK){if(v&&v[m])s.mark[m]=1}else if(k=='deco'){for(const m in v||{})if((DECO[m]||PROP[m]||NECK[m]||BACKP[m])&&okc(v[m]))s.deco[m]=v[m]}
 else if(typeof v=='number'&&isFinite(v))s[k]=LEN[k]?clamp(Math.round(v),0,LEN[k].length-1):['hmode'].includes(k)?clamp(Math.round(v),0,4):['line','dot','str'].includes(k)?clamp(Math.round(v),0,2):['look','shine','bald','shadow','eg'].includes(k)?(v?1:0):clamp(v,-1,1)}return s}
const NM=id=>DECO[id]||PROP[id]||NECK[id]||BACKP[id];
