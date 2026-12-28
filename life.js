// Kitepost Bay · studio, collector's album, town buyers and cottage
;(()=>{
'use strict'
const L=(a,b)=>Array.isArray(a)?(t('en','zh')==='zh'?b:a):t(a,b), colors=studioPalette,
 swatches=()=>L('Coral Orange Lemon Lime Pine Sky Ocean Violet Rose Cocoa Cream Ink','珊瑚 橙子 檸檬 青檸 松柏 天空 海洋 紫羅蘭 玫瑰 可可 奶油 墨水').split(' '),
 cats=()=>L(['Wear','Furniture','House'],['服飾','家具','小屋']),
 names=()=>L([['Jacket','Long coat','Apron'],['Bench','Stool','Table','Shelf','Planter'],['Curved','Gable','Stepped']],[['短外套','長大衣','圍裙'],['長椅','凳子','桌子','書架','花盆'],['弧形屋頂','尖屋頂','階梯屋頂']]),
 packs=()=>L(['Sailor collar','Scalloped hem','Ribbon tie','Woven edges','Shell feet','Mosaic border','Round windows','Striped awning','Rooftop pennant'],['水手領','扇形下襬','蝴蝶結','編織邊','貝殼腳','拼花邊','圓窗','條紋遮簷','屋頂旗']),
 words=()=>[L('Sunny Misty Little Merry Golden Wild Rosy Bright Silver Starry Cozy Happy','晴日 霧中 小小 歡樂 金色 山野 玫瑰 閃亮 銀色 星空 暖暖 幸福').split(' '),L('Sail Bell Leaf Whale Pebble Cloud Light Star Fox Berry Kite Wind','白帆 鈴鐺 葉子 鯨魚 石子 白雲 燈火 星星 狐狸 莓果 風箏 微風').split(' ')],
 masks=[
 [8,12,14,15,15,0,63,30],
 [8,8,62,28,28,54,34,0],
 [0,24,36,66,0,24,36,66],
 [0,126,126,124,120,112,32,64],
 [0,8,28,28,28,62,0,8],
 [0,0,24,60,60,24,0,0],
 [60,66,133,137,145,161,66,60],
 [1,3,6,12,24,112,112,192],
 [0,102,255,255,126,60,24,0]],
 icons=()=>L(['Sail','Star','Wave','Leaf','Bell','Dot','Compass','Brush','Heart'],['白帆','星星','海浪','葉子','鈴鐺','圓點','指南針','畫筆','愛心']),
 target=[0,3,1],buyer=()=>L(['Pip','Fig','Bo'],['小白','阿果','阿寶']),
 tip=k=>buyer()[k]+' · '+names()[k][0]+' + '+icons()[target[k]], base=[6,8,12],price=[12,18,24],
 mask=i=>Array.from({length:64},(_,a)=>!!(masks[i][a>>3] & (1<<(7-a%8)))),
 cp=x=>JSON.parse(JSON.stringify(x)),
 fresh=(k,f=0,b=[6,4,0][k])=>({k,f,b,p:Array(64).fill(-1),deco:-1,adj:0,noun:[0,2,7][k]}),
 starter={s:fresh(1,1,1),t:fresh(1,2,9),h:fresh(1,3,6),b:fresh(1,0,0),p:fresh(1,4,8)},
 get=()=>{let x=S.life;if(!x||!Array.isArray(x.drafts))x=S.life={drafts:[fresh(0),fresh(1),fresh(2)],all:[],wear:null,roof:null,sales:[],paid:[],buys:[],floor:[{id:'s',i:25,r:0},{id:'t',i:21,r:0},{id:'h',i:2,r:0}],tab:0}
 return x},
 by=id=>typeof id==='string'?starter[id]:get().all.find(d=>d.id===id),
 title=d=>words()[0][d.adj]+L(' ','')+words()[1][d.noun],
 item=d=>names()[d.k][d.f],coin=n=>n+L(' Shells',' 貝幣'),
 cash=()=>'<strong>'+icon('coin',23)+' '+coin(S.money)+'</strong>',
 equal=d=>[d.k,d.f,d.b,d.deco,...d.p.map(p=>p<0?d.b:p)].join('.'),
 edition=z=>z&&(z.copy||by(z.id)),
 sold=d=>get().sales.some(z=>edition(z)&&equal(edition(z))===equal(d)),
 matches=d=>{const m=mask(target[d.k]),v=d.p[m.indexOf(true)];return !d.f&&v>=0&&v!==d.b&&m.every((p,i)=>p?d.p[i]===v:d.p[i]!==v)},
 bonus=d=>!get().paid.includes(d.k)&&matches(d)?3:0
// Appearance choices are numeric indexes. Only predefined colors reach the SVG renderer.
const skin=['#ffcb94','#ffe1b5','#eda870','#c47f51','#965637','#643e30'],
 hair=salon.dyes,
 hats=['#f05542','#198677','#505db8','#faad26','#da638b','#328be1'],
 shirts=['#328be1','#20a687','#ff9b3f'],pants=['#364064','#875039'],
 presets=[
  {skin:0,hair:0,hairStyle:0,eyes:0,hat:0,hatStyle:0,shirt:0,pants:0,glasses:false},
  {skin:3,hair:1,hairStyle:2,eyes:2,hat:3,hatStyle:2,shirt:1,pants:1,glasses:false},
  {skin:5,hair:1,hairStyle:3,eyes:3,hat:1,hatStyle:1,shirt:2,pants:0,glasses:true},
  {skin:1,hair:2,hairStyle:1,eyes:1,hat:4,hatStyle:0,shirt:0,pants:1,glasses:false}
 ],
 avatar=(a=get().avatar)=>{const p={...presets[0],...a}
  return {...p,skin:skin[p.skin]||skin[0],hair:hair[p.hair]||hair[0],hat:hats[p.hat]||hats[0],shirt:shirts[p.shirt]||shirts[0],pants:pants[p.pants]||pants[0]}},
 uniform=i=>({...fresh(0,0,[11,7,10][i]),p:mask(6+i).map(v=>v?[2,10,0][i]:-1)}),
 uniformHats=[11,7,10],
 work=()=>L(['Police','Painter','Doctor'],['警察','畫家','醫生']),
 rank=i=>Number.isInteger(i)&&i>=0&&i<=2&&typeof jobXP==='function'?jobXP(i):0,
 // Animal hoods stay on when the player switches Studio jackets. Work
 // clothing takes precedence until the player returns to everyday clothes.
 suit=i=>{const c=skinCatalog[i];return {...fresh(0,c.f,c.base),costume:i,p:skinPixels(c)}},
 costumeTop=(i,x=get())=>by(x.wear)||(i?suit(i):null),
 classicAllowed=i=>rank(i)>=20&&(S.town.classic?.includes(i)||S.town.badges.includes(i)),
 outfit=(x=get())=>classicAllowed(x.uniform)?uniform(x.uniform):costumeTop(x.workshop?.costume,x),
 clearSuit=x=>{town.casual();delete S.mascot;delete S.islandWear;if(x.workshop)x.workshop.costume=0;if(x.closet)x.closet.worn=basicClothes},
 suitAvatar=(i,a=avatar())=>{const c=skinCatalog[i]
  return c?{...a,costume:i,hatStyle:0,hat:colors[c.hat],pants:colors[c.pants]}:a},
 currentAvatar=()=>{const x=get(),a=avatar()
  if(rank(x.cap)>=10)return {...a,hatStyle:x.cap===1?1:0,hat:colors[uniformHats[x.cap]]}
  return suitAvatar(x.workshop?.costume,a)},
 renderDesign=d=>d?{f:d.f,deco:d.deco,color:colors[d.b],patch:d.p.map(p=>colors[p]||colors[d.b]),...(d.stock?{stock:d.stock}:{})}:null
// Built-in patterns share the Studio palette. Custom furniture has its own
// 64 saved cells and never receives these extra details.
for(const [id,d] of Object.entries(starter)){
 d.stock=id
 d.p=d.p.map((_,i)=>{
  const x=i%8,y=i>>3
  if(id==='t')return [4,5,10][(x>>1)%2+(y>>1)%2]
  if(id==='s')return mask(1)[i]?10:-1
  if(id==='b')return mask(0)[i]?10:-1
  if(id==='p')return mask(8)[i]?10:-1
  return (x+y)%4===1?5:-1
 })
}
let cache=null,last=null,trimKey=''
function commit(){cache=null;return save()!==false}
function baseStyle(){
 const x=get()
 const {plot=0,theme=0}=x.workshop||{}
 const wear=renderDesign(outfit(x)),house=renderDesign(by(x.roof))||(theme?cottageLook(theme):null),displays=[null,null,null]
 const o={avatar:currentAvatar(),wear,house,displays,theme,plot,
  floor:x.floor.map(v=>({...v,cells:cells(v),design:renderDesign(by(v.id)||starter.s)}))}
 if(wear){o.jacket=wear.color;o.wearPatch=wear.patch}
 else o.jacket=o.avatar.shirt
 if(house){o.roof=house.color;o.roofPatch=house.patch}
 for(const z of x.sales){const d=edition(z);if(d)displays[d.k]=renderDesign(d)}
 if(displays[0])o.pip=displays[0].color
 if(displays[1])o.bench=displays[1].color
 const kite=renderDesign(x.all.at(-1))
 if(kite){o.kite=kite.color;o.patch=kite.patch}
 return o
}
window.wardrobeBase=baseStyle
window.studioMemo=r=>{
 const z=r.source==='sale'&&get().sales.find(v=>v.id===r.design)
 if(z&&edition(z)){
  const d=edition(z)
  return '#'+d.id+' '+title(d)+' · '+item(d)+' → '+buyer()[d.k]
 }
 if(r.source==='shop'&&Number.isInteger(r.trim))return packs()[r.trim]||''
 if(r.source==='clothes'&&Array.isArray(r.items))return r.items.filter(v=>typeof v==='string'&&/^[0-4][1-6]$/.test(v)).map(v=>L(...clothesById[v[1]].items[+v[0]])).join(' · ')
 return ''
}
window.lifeStyle=()=>{
 const x=get()
 const band=S.ribbon&&beyond(S.ribbon),gold=!!band&&S.tandems?.includes(band.id)
 const charm=sideRoom(S.charm)
 const code=charm&&S.trinkets?.[charm.index]
 const id=(band?band.id+gold:'')+'|'+(S.mascot||'')+'|'+(charm?charm.id+code:'')+'|'+(S.islandWear||'')+'|'+(town.baby()?'baby':S.town.worn&&S.town.job)
 if(cache&&x===last&&trimKey===id)return cache
 last=x;trimKey=id
 cache=S.islandWear?roleStyle(baseStyle(),S.islandWear):dressed(baseStyle(),x.closet?.worn)
 if(town.baby())cache.avatar={...cache.avatar,pacifier:true}
 else if(S.town.worn&&S.town.badges.includes(S.town.job))cache=workWear.dress(cache,S.town.job)
 if(wornFriend()&&!S.town.worn)Object.assign(cache,{little:wornFriend().index,courier:true})
 if(charm&&code?.length===3)cache.charm=charmDesign(charm.index,code)
 if(band)cache.pennant={pixels:pennantPixels(band),gold,accent:band.deep}
 return cache
}
window.saleReceipt=id=>{
 const sale=get().sales.find(v=>v.id===id)
 if(sale)receipt(sale)
}
window.lifeKites=()=>get().all.slice().reverse().map(d=>({
 ...renderDesign(d),id:d.id,title:title(d),html:'<span style="width:95px;display:inline-block">'+art(d)+'</span>'
}))
const css=`<style>
.kpl{--type:calc(15px * var(--reader,1));font-size:var(--type);line-height:1.36}
.kpl button,.kpl select{font:inherit;font-weight:700;line-height:1.22;min-height:35px;padding:6px 9px;border-radius:10px;max-width:100%;scroll-margin-top:95px}
.kpl button:focus-visible,.kpl .paint:focus-visible{outline:3px solid #1f65d6;outline-offset:1px;z-index:3}
.kpl .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0}
.kpl .box{margin:8px 0;padding:10px}
.kpl .pic{width:108px;max-width:40%;flex-shrink:0}
.kpl svg:not([width]){display:block;width:100%;height:auto}
.kpl .look{border-radius:13px;overflow:hidden;background:linear-gradient(#b6e9ed 72%,#94d6d9 72%);box-shadow:inset 0 0 0 2px #235f6826}
.kpl select{color:#233653;background:white;border:1px solid #2f435e}
.kpl .note{font-size:.9em}
.kpl .grow{flex:1;min-width:min(130px,50%)}
.kpl .helptext{font-size:.9em;color:#245762}
.kpl .work{display:grid;grid-template-columns:minmax(0,1.13fr) minmax(0,1fr);gap:10px;align-items:start}
.kpl .work .look{margin-bottom:6px}
.kpl .work .note{text-align:center}
.kpl .work svg,.kpl .work .outfitPreview{max-height:166px}
.kpl .paint{cursor:crosshair;width:100%;aspect-ratio:1;image-rendering:pixelated;display:block;border:2px solid #304157;touch-action:none;border-radius:6px;scroll-margin-top:95px}
.kpl .work.enlarged{grid-template-columns:1fr}
.kpl .enlarged>div{display:grid;grid-template-columns:35% 1fr;gap:6px;align-items:center}
.kpl .enlarged>div .look{grid-row:span 2}
.kpl .sw{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}
.kpl .sw button{min-height:35px;border:2px solid #495265;padding:0}
.kpl .sw button.picked{outline:2px solid #102e49;outline-offset:1px;box-shadow:inset 0 0 0 2px white}
.kpl .sw button.picked:focus-visible{outline-color:#1f65d6}
.kpl .tools{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
.kpl .tools button{flex:auto}
.kpl .stampArt{width:18px;height:18px;margin-right:4px;display:inline-block}
.kpl .chip{display:inline-block;width:15px;height:15px;border:1px solid #304157;border-radius:4px;vertical-align:middle}
.kpl .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;text-align:center}
.kpl .pair .look{margin:0 0 5px}
.kpl .ledger{border-top:2px dashed #d69748;border-bottom:2px dashed #d69748;padding:7px 0;margin:10px 0}
.kpl .amount{display:flex;justify-content:space-between;gap:6px}
.kpl .amount:last-child{font-weight:900;color:#136a70}
.kpl .wardrobe{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:6px 0 12px}
.kpl .wardrobe button{padding:3px 4px;font-size:.9em}
.kpl .mirror{display:grid;grid-template-columns:37% minmax(0,1fr);gap:13px;align-items:start}
.kpl .portrait{position:sticky;top:90px;background:#fff1c9;border:2px solid #754833;border-radius:55% 55% 15px 15px / 45% 45% 15px 15px;padding:6px;text-align:center}
.kpl .portrait .look{border-radius:inherit;padding:12% 0 2%}
.kpl .portrait button{margin-top:6px}
.kpl .choices .row{margin:4px 0 12px}
.kpl .choices button{min-height:34px;padding:4px 6px;font-size:.94em}
.kpl .choices .sw{margin:5px 0 12px;gap:4px}
.kpl .choices .sw button{min-width:0;border-radius:8px;padding:0}
.kpl #faceStamps button{background:#ffe6c0;display:grid;place-items:center;min-height:40px}
.kpl #faceStamps button.picked{background:#8cdacb}
.kpl #faceStamps svg{max-width:100%}
.kpl #myMirror canvas{display:block;width:100%;height:auto}
.kpl #myMirror .pixelOutfit{image-rendering:pixelated}
.kpl .explain{border-left:4px solid #168979;padding:5px 8px;background:#dfefdf;margin:5px 0}
.kpl .warn{border-color:#b94c45;background:#ffe0cf}
@media(max-width:430px){
 .kpl{--type:calc(14px * var(--reader,1))}
 .kpl button{padding:5px 7px}
 .kpl .work,.kpl .tools{gap:5px}
 .kpl .pic{width:81px}
 .kpl .stampArt{display:none}
 .kpl .mirror{gap:7px;grid-template-columns:34% minmax(0,1fr)}
 .kpl .portrait{top:94px;padding:4px}
 .kpl .sw button{min-height:32px}
 .kpl .choices .sw{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
 .kpl .work svg{max-height:130px}
 .kpl .tools button{font-size:.94em;padding:5px}
 .kpl .portrait button{font-size:.88em}
}
@media(max-width:390px){
 .kpl .wardrobe .lookLabel{display:none}
 .kpl .mirror{grid-template-columns:37% minmax(0,1fr)}
}
</style>`
let handlers=[]
function b(label,fn,cls=''){let i=handlers.push(fn)-1;return '<button class="'+cls+'" data-life="'+i+'">'+label+'</button>'}
function page(name,html,buttons=[],again){
 const h=handlers;handlers=[]
 const old=document.activeElement
 const pos=old?.dataset?.life,scroll=$('modal').scrollTop,same=$('modal').open&&$('title').textContent===name
 panel(name,css+'<div class="kpl">'+html+'</div>',buttons,again)
 const owner=S
 for(const el of $('body').querySelectorAll('[data-life]'))el.onclick=function(e){
  if(owner===S&&modal.open&&!preferences.open&&el.isConnected&&!el.disabled)return h[+el.dataset.life].call(el,e)
 }
 if(same){
  const next=old?.id?$(old.id):$('body').querySelector('[data-life="'+pos+'"]')
  next?.focus({preventScroll:true})
  $('modal').scrollTop=scroll
 }
}
const choose=(on)=>on?'selected':'', row=s=>'<div class="row">'+s+'</div>', card=(d,body)=>'<div class="box"><div class="row"><div class="pic look">'+art(d)+'</div><div class="grow">'+body+'</div></div></div>'
// A shared pixel portrait keeps the outfit, mirror, market and receipts in sync.
function art(d,bunny=false,a=currentAvatar(),turn=0){
 const u=d.starter?a.shirt:colors[d.b],k=d.k,f=d.f,dec=d.deco%3
 const hood=!bunny&&k===0&&skinCatalog[a.costume]
 let s='<svg viewBox="'+(hood?'0 -10 64 66':'0 0 64 56')+'" shape-rendering="crispEdges" role="img" aria-label="'+(d.costume?costumeName(d.costume):item(d)).replaceAll('"','&quot;')+'"><ellipse cx="32" cy="51" rx="23" ry="3" fill="#75b9bf"/>'
 const r=(x,y,w,h,c)=>s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>',
 poly=(p,c)=>s+='<polygon points="'+p+'" fill="'+c+'"/>',
 dot=(x,y,r,c)=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',
 patch=(x,y,q)=>d.p.forEach((v,i)=>{if(v>=0)r(x+i%8*q,y+(i>>3)*q,q,q,colors[v])})
 const line='#253457',iv='#fff6db',gold='#ffbf46',nut='#aa633d',face=bunny?iv:a.skin
 if(k===0){
  const side=turn%2===1,front=turn===0,back=turn===2,h=a.hair,style=a.hairStyle
  if(turn===3)s+='<g transform="translate(64,0) scale(-1,1)">'
  for(const x of side?[25,32]:[22,34]){
   r(x,39,8,12,line);r(x+1,39,6,8,bunny?nut:a.pants);r(x,47,side?10:8,3,hood?.sole||nut);r(x,50,side?10:8,1,iv)
  }
  if(!side)for(const x of [14,43]){r(x,28,7,12,line);r(x+1,29,5,8,f===2?iv:u);r(x+1,37,5,3,face)}
  let l=side?23:20,w=side?18:24
  r(l,24,w,f===1?22:19,line);r(l+1,25,w-2,f===1?20:17,u)
  if(front){
   if(f===2){r(21,25,3,9,iv);r(40,25,3,9,iv)}
   patch(24,26,2)
   if(dec===0)poly('19,24 24,24 24,29 20,28 20,25 45,25 44,28 40,29 40,24',iv)
   if(dec===1)for(let x=22;x<44;x+=5)dot(x,f===1?45:43,2,gold)
   if(dec===2)poly('26,23 38,26 38,23 26,26',gold)
  }else if(side){r(19,27,6,14,nut);r(20,28,4,12,gold);r(28,28,8,13,line);r(29,29,6,8,u);r(29,37,6,3,face)}
  else{r(23,27,18,14,nut);r(24,28,16,11,gold);r(24,33,16,2,nut);r(30,33,4,4,iv)}
  if(bunny)for(let x of [22,36]){r(x,0,6,13,line);r(x+1,1,4,11,iv);r(x+2,2,2,9,'#fc9fa0')}
  if(!bunny){
   if(style===1)r(17,11,30,17,h)
   if(style===2)for(let x of [16,48]){dot(x,9,6,line);dot(x,9,5,h)}
   if(style===4)for(let x of [12,45]){r(x,15,7,12,h);r(x,15,7,3,gold)}
  }
  const faceCol=back?h:face
  r(17,10,30,14,line);r(19,8,26,18,line);r(18,11,28,12,faceCol);r(20,9,24,16,faceCol)
  if(!bunny){
   r(17,8,30,6,h);r(20,5,24,6,h);r(24,3,16,6,h)
   r(17,12,side?18:4,style===1?13:6,h)
   if(!side)r(43,12,4,style===1?13:6,h)
   if(style===3)for(let j=0;j<6;j++)dot(18+j*5.5,10-(j===0||j===5?0:3),5,h)
   if(style===5)poly('19,20 19,11 40,11',h)
   if(style===0)for(let x of [23,28,34])r(x,13,3,2,h)
   if(a.hatStyle!==2){
    for(const x of [22,42]){
     if(hood?.ears==='long'){r(x-3,-8,7,14,line);r(x-2,-7,5,13,a.hat);r(x,-5,2,10,iv)}
     if(hood?.ears==='round'){dot(x,-1,6,line);dot(x,-1,3,'#5c5266')}
     if(hood?.ears==='point'){
      const tip=x<32?x-5:x+5
      poly((x-7)+',7 '+tip+',-9 '+(x+7)+',7',line)
      poly((x-5)+',6 '+tip+',-6 '+(x+5)+',6',a.hat)
      poly((x-3)+',5 '+tip+',-3 '+(x+3)+',5',hood.trim)
     }
     if(hood?.ears==='fin')for(const j of [-1,0,1]){
      const dir=x<32?-1:1,tip=x+dir*(j===0?17:14),y=5+j*7
      dot(tip,y,3,line);dot(tip,y,2,hood.trim)
      for(let m=0;m<4;m++)r(tip-dir*(m*2+1)-1,y-j*m-1,4,3,a.hat)
     }
    }
    r(17,7,30,5,line);r(20,4,24,6,line);r(24,2,16,4,line)
    r(18,8,28,3,a.hat);r(21,5,22,5,a.hat);r(25,3,14,5,a.hat)
    if(!a.hatStyle){r(16,10,side?36:32,3,line);r(16,10,side?36:32,2,a.hat);if(front)r(30,5,4,4,iv)}
    else{dot(32,2,2,iv);r(16,9,32,4,a.hat);r(16,10,32,1,iv)}
   }
  }
  if(!back){
   for(let x of side?[39]:[24,37]){
    if(bunny||a.eyes===0)r(x,16,3,4,line)
    else if(a.eyes===1){r(x,16,3,2,line);r(x-1,17,1,2,line);r(x+3,17,1,2,line)}
    else{r(x,16,3,5,line);r(x,16,a.eyes===2?2:1,1,iv)}
    r(x-1,21,5,1,'#ed7664')
    if(!bunny&&a.glasses){r(x-3,14,9,1,line);r(x-3,21,9,1,line);r(x-3,15,1,6,line);r(x+5,15,1,6,line);r(side?31:29,17,6,1,line)}
   }
   r(side?43:30,22,4,1,line);r(side?44:31,23,2,1,line)
  }
  if(turn===3)s+='</g>'
 }else if(k===1){
 let w=f===1||f===4?26:46,x=32-w/2
 for(let i of [x+2,x+w-7]){r(i,30,5,20,line);r(i+1,31,3,18,nut);if(dec===1)dot(i+2,47,4,iv)}
 if(f===0){r(x,8,w,19,line);r(x+1,9,w-2,16,u);r(x,21,w,3,nut)}
 if(f===4){r(30,6,3,20,'#337353');poly('32,20 16,14 14,4 29,9 32,17 42,7 51,7 47,18','#45ab5c')}
 let y=f===3?6:f===0?22:16
 r(x,y,w,24,line);r(x+1,y+1,w-2,20,u);r(x+1,y+21,w-2,2,nut)
 if(f===3){r(x+2,y+21,w-4,16,nut);r(x+4,y+23,w-8,11,line);for(let j=0;j<5;j++)r(x+6+j*5,y+25,4,9,colors[j])}
 patch(24,y+2,2)
 if(dec===0||dec===2)for(let i=x+1;i<x+w-2;i+=4)r(i,y+18,3,3,dec===0?iv:colors[i%9])
 }else{
 r(9,23,46,28,line);r(10,24,44,26,'#ffdf93')
 if(f===0){for(let y=0;y<19;y++){const w=Math.round(26*Math.sqrt(1-((18-y)/19)**2));r(32-w,5+y,w*2,1,u)}}
 if(f===1)poly('4,23 32,4 60,23',u)
 if(f===2)for(let i=0;i<4;i++)r(5+6*i,20-5*i,54-12*i,6,u)
 r(5,20,54,10,u);patch(28,21,1);r(5,30,54,2,nut);r(26,34,12,17,nut);r(34,42,2,2,gold)
 for(let x of [18,46]){if(dec===0){dot(x,39,5,line);dot(x,39,4,'#65dbff')}else{r(x-5,34,10,10,line);r(x-4,35,8,8,'#76d6e4')}r(x,35,1,8,iv);r(x-4,39,8,1,iv)}
 if(dec===1)for(let i=0;i<13;i++)r(6+4*i,30,4,4,i%2?'#ff6250':iv)
 if(dec===2){r(44,1,1,18,nut);poly('45,1 58,4 45,8','#ff6250')}
 }
 return s+'</svg>'
}
const casual=()=>({...fresh(0),starter:true})
function avatarEditor(p={...presets[0],...get().avatar},turn=0,guest,view={close:true,outfit:!!guest}){
 const x=get(),look=avatar(p),rerender=()=>avatarEditor(p,turn,guest,view)
 const prev=$('salonChoices')?.scrollTop||0
 const mark=document.activeElement?.id||document.activeElement?.dataset?.choice
 const set=(key,val)=>{p[key]=val;if(['hat','hatStyle','shirt','pants'].includes(key))view.outfit=false;rerender()}
 const options=(key,values,slot='')=>'<div class="hairOptions '+slot+'" id="hair-'+key+'">'+values.map(([en,zh],i)=>{
  const on=(p[key]||0)===i,label=L(en,zh)
  let image=''
  if(key==='hairStyle'||key==='pin'){
   const a={...look,[key]:i,hatStyle:2,pin:key==='pin'?i:0,glasses:false,paint:0}
   image=salonPortrait({avatar:a,jacket:look.shirt},key==='pin'?41:52)
  }else if(['eyes','mouth','rims'].includes(key)){
   const a={...look,[key]:i,eyes:key==='eyes'?i:0,hairStyle:0,pin:0,glasses:key==='rims',paint:0,hatStyle:2}
   image=salonFeature(key,a)
  }
  return b(image+'<span>'+label+'</span>',()=>set(key,i),choose(on))
   .replace('<button ','<button data-choice="'+key+i+'" aria-label="'+label+'" aria-pressed="'+on+'" ')
 }).join('')+'</div>'
 const swatch=(label,key,values,names)=>{
  return '<strong>'+label+(key==='hair'?' · '+names[p.hair||0]:'')+'</strong><div class="sw">'+values.map((v,i)=>{
   const title=label+' · '+(names?.[i]||i+1),on=(p[key]??0)===i
   return b(on?'✓':'',()=>set(key,i),choose(on)+' '+(on?'picked':''))
    .replace('<button ','<button data-choice="'+key+i+'" aria-pressed="'+on+'" title="'+title+'" aria-label="'+title+'" style="background:'+v+';color:white;text-shadow:0 1px 3px #121726,0 0 3px #121726" ')
  }).join('')+'</div>'
 }
 const faceKeys=['skin','hair','hairStyle','eyes','glasses','iris','paint','mouth','rims','pin']
 const label=L('Look ','造型 ')
 const preset=presets.map((a,i)=>b(salonPortrait({avatar:avatar(a),jacket:shirts[a.shirt]},55)+'<span>'+label+(i+1)+'</span>',()=>avatarEditor({...a},turn,guest,view))
  .replace('<button ','<button aria-label="'+label+(i+1)+'" data-choice="pick'+i+'" ')).join('')
 const switches='<div class="lookControls">'+b(L('Turn ↻','轉身 ↻'),()=>avatarEditor(p,(turn+1)%4,guest,view)).replace('<button ','<button id="lookTurn" ')+
  b(view.close?L('See all','看全身'):L('Close up','近看'),()=>{view.close=!view.close;rerender()}).replace('<button ','<button id="lookZoom" ')+
  b(view.outfit?L('Base look','基本造型'):L('My outfit','穿搭預覽'),()=>{view.outfit=!view.outfit;rerender()}).replace('<button ','<button id="lookClothes" ')+
  '</div>'
 const buttons=[['salonCuts','Hair','髮型'],['salonGaze','Face','五官'],['salonMark','Paint','彩繪'],...guest?[]:[['salonHat','Dress','衣服']]]
 let h='<div class="mirror" id="salonMirror"><div class="salonStand"><div class="portrait"><div class="look '+(view.close?'zoomLook':'')+'" id="myMirror"></div></div>'+switches+
  '<div class="wardrobe">'+preset+'</div></div><div id="salonRight"><div id="salonJump">'+
  buttons.map(([id,en,zh])=>'<button id="to-'+id+'" aria-controls="'+id+'">'+L(en,zh)+'</button>').join('')+
  '</div><div id="salonChoices" class="choices">'
 h+='<section id="salonCuts"><button id="mirrorCard">'+facePass.title()+' <code>'+facePass.code(p)+'</code> ›</button>'+swatch(L('Skin tone','膚色'),'skin',skin)
 h+='<strong>'+L('Hair','髮型')+'</strong>'+options('hairStyle',salon.cuts)
 h+=swatch(L('Hair colour','髮色'),'hair',hair,salon.names.map(n=>L(...n)))
 h+='<strong>'+L('Hair clip','髮夾')+'</strong>'+options('pin',salon.pins)+'</section>'
 h+='<section id="salonGaze"><strong>'+L('Eyes','眼睛')+'</strong>'+options('eyes',salon.eyes)
 h+='<div id="eyeShades">'+swatch(L('Eye colour','眼睛顏色'), 'iris',irisPaints.map(a=>a[2]),irisPaints.map(a=>L(a[0],a[1])))+'</div>'
 if(p.eyes===1)h+='<div class="note">'+L('Smiling eyes stay closed. Choose open eyes to see the colour.','笑眼會瞇起來，選其他眼睛看顏色吧。')+'</div>'
 h+='<strong>'+L('Smile','笑容')+'</strong>'+options('mouth',salon.lips)
 h+=row(b(L('Glasses','眼鏡')+(p.glasses?' ✓':''),()=>set('glasses',!p.glasses),choose(p.glasses)).replace('<button ','<button id="salonGlasses" aria-pressed="'+!!p.glasses+'" '))
 if(p.glasses)h+=options('rims',salon.frames)
 h+='</section>'
 const cheek=v=>L(facePaints[v][0],facePaints[v][1])
 h+='<section id="salonMark"><strong>'+L('Cheek paint','面頰彩繪')+' · '+cheek(p.paint||0)+'</strong><div id="faceStamps" class="sw">'+facePaints.map((a,i)=>{
  const on=(p.paint||0)===i
  const tile='<svg aria-hidden="true" width="28" height="28" viewBox="0 0 6 6">'+stampPicture(i)+'</svg>'
  return b(tile,()=>set('paint',i),on?'selected picked':'').replace('<button ','<button data-choice="paint'+i+'" aria-label="'+cheek(i)+'" aria-pressed="'+on+'" title="'+cheek(i)+'" ')
 }).join('')+'</div></section>'
 if(!guest){
  h+='<section id="salonHat"><strong>'+L('Hat','帽子')+'</strong>'+options('hatStyle',[['Cap','鴨舌帽'],['Beanie','毛帽'],['No hat','不戴帽']])
  if(p.hatStyle!==2)h+=swatch(L('Hat colour','帽子顏色'),'hat',hats,L(['Coral','Pine','Violet','Gold','Rose','Sky'],['珊瑚','松柏','紫羅蘭','金色','玫瑰','天空']))
  h+=swatch(L('Starter top','上衣'),'shirt',shirts,L(['Ocean','Jade','Orange'],['海洋','翡翠','橙子']))
  h+=swatch(L('Trousers','長褲'),'pants',pants,L(['Navy','Cocoa'],['深藍','可可']))+'</section>'
 }
 h+='<p class="note">'+(guest?L('For this visit only. P1 keeps their own look.','只用於這次同遊，玩家一的造型會保持原樣。'):L('Face & hair only keeps the outfit you are wearing. Use this look puts on the starter clothes above. Both are free.','「只換外貌」會保留身上的衣服。「換上造型」會穿上這裏的基本服裝。兩種都免費。'))+'</p></div></div></div>'
 const faceOnly=()=>{
  const saved={...presets[0],...x.avatar}
  for(const key of faceKeys)saved[key]=p[key]??0
  x.avatar=saved
  if(!commit())return
  closePanel();sfx('got')
  if(S.mascot)toast(L('Your new face is under your costume.','你的新面貌在裝扮下面。'))
 }
 const accept=()=>{
  if(guest){guest.accept({...p});return}
  x.avatar={...p};x.wear=x.cap=x.uniform=null;clearSuit(x);if(!commit())return;sfx('got');closePanel()
 }
 page((guest?'P2 · ':'')+L('My look','我的造型'),h,[...guest?[]:[[L('Face & hair only','只換外貌'),faceOnly]],[L('Use this look','換上造型'),accept,'primary'],[L('Cancel','取消'),guest?.back||wardrobe]],rerender)
 const panel=$('salonChoices')
 $('mirrorCard').onclick=()=>facePass.book(p,()=>{
  rerender();$('mirrorCard').focus({preventScroll:true})
 },a=>{
  Object.assign(p,a)
  avatarEditor(p,0,guest,{close:true,outfit:view.outfit})
  $('mirrorCard').focus({preventScroll:true})
 })
 panel.scrollTop=prev
 if(mark){
  const f=$(mark)||panel.querySelector('[data-choice="'+mark+'"]')||$('salonMirror').querySelector('[data-choice="'+mark+'"]')
  if(f)f.focus({preventScroll:true})
 }
 for(const [id] of buttons)$('to-'+id).onclick=()=>{
  const item=$(id)
  panel.scrollTop=item.offsetTop
  item.querySelector('button')?.focus({preventScroll:true})
 }
 function show(){
  let v={avatar:look,wear:null,jacket:look.shirt}
  if(view.outfit){
   if(guest)v=guestStyle(guest.code,look)
   else{
    const current=lifeStyle(),a={...current.avatar}
    for(const k of faceKeys)a[k]=look[k]
    v={...current,avatar:a,little:undefined}
   }
  }
  if(!world.is3d)v.avatar={...v.avatar,studioTurn:turn}
  castView($('myMirror'),v,0,turn,'still')
 }
 show()
}
function wardrobe(){clothes()}
function classics(){
 const x=get(),jobs=[0,1,2].filter(i=>rank(i)>=10)
 function equip(wear,cap=null,uniform=null,removeHood=false){town.casual();delete S.mascot;delete S.islandWear;Object.assign(x,{wear,cap,uniform});if(removeHood)clearSuit(x);if(x.closet)x.closet.worn=basicClothes;if(commit()){sfx('got');classics()}}
 let h=card(outfit()||casual(),'<b>'+L('Base outfit','原來服飾')+'</b><br>'+
  (classicAllowed(x.uniform)?work()[x.uniform]:[x.workshop?.costume&&x.cap==null?costumeName(x.workshop.costume):'',by(x.wear)?title(by(x.wear)):''].filter(Boolean).join(' + ')||L('Starter outfit','初始服裝'))+
  row(b(L('My look','我的造型'),()=>avatarEditor(),'primary')+
   b(L('Skins','造型'),()=>homestead('skins'))+
   (x.cap!=null?b(L('Everyday clothes','日常服飾'),()=>equip(x.wear)):'')+
   (x.workshop?.costume?(x.wear?b(L('Full suit','穿整套'),()=>equip(null)):'')+b(L('Take off hood','脫下頭套'),()=>equip(x.wear,null,null,true)):'')+
   b(L('Starter outfit','初始服裝'),()=>equip(null,null,null,true))))
 if(jobs.length)h+='<h3>'+L('Work clothes','工作服')+'</h3>'+jobs.map(i=>row(b(work()[i]+L(' cap','帽子'),()=>equip(x.wear,i),choose(x.cap===i&&x.uniform==null))+
  (classicAllowed(i)?b(work()[i]+L(' uniform','制服'),()=>equip(x.wear,i,i),choose(x.uniform===i)):'')+(rank(i)>=30?icon('star',24):''))).join('')
 h+=row(b(L('Job badges & uniforms','職業徽章和制服'),()=>careersPath.open()))
 const garments=x.all.filter(d=>d.k===0&&!d.arch).reverse()
 h+='<h3>'+L('My clothes','我的服飾')+'</h3>'+(garments.map(d=>card(d,'#'+d.id+' '+title(d)+row(b(L('Wear','穿上'),()=>equip(d.id),choose(x.wear===d.id&&x.uniform==null))+b(L('Open','打開'),()=>detail(d))))).join('')||'<p>'+L('Draw a jacket in the studio or earn new clothes at work.','到創作室畫一件外套，或工作賺取新服飾。')+'</p>')
 page(L('Work & Studio','制服與作品'),h,[[L('Wardrobe','衣櫃'),wardrobe],[L('Studio','創作室'),()=>editor(0)],[L('Album','作品集'),()=>album()],[L('Done','完成'),closePanel,'primary']],classics)
 world.preview?.(document.querySelector('#body .kpl .look'),baseStyle(),0)
}
let brush=11,mode=0,undos=[[],[],[]],session=null,enlarged=false,mirrored=false
function resetTools(x){
 // Workshop purchases replace the life record, but keep the same drafts.
 if(session===x.drafts)return
 session=x.drafts;undos=[[],[],[]];mode=0;brush=11;enlarged=mirrored=false
}
function stampIcon(i){
 return '<svg width="18" height="18" class="stampArt" aria-hidden="true" viewBox="0 0 8 8" shape-rendering="crispEdges">'+mask(i).map((on,n)=>on?'<rect width="1" height="1" x="'+n%8+'" y="'+(n>>3)+'" fill="#255569"/>':'').join('')+'</svg>'
}
// Only the explicit stamp button edits a draft. Both entry points share the
// same undo stack, and an older preview cannot overwrite a later stroke.
function patchDesk(code,back,k=get().tab||0){
 const note=lensNotes[code],thread=stitchGames.patch(code)
 if(note&&!observed(note)||thread&&!worldClear(venues[thread.id]))return
 const player=get(),token=slot,labels=thread?thread.labels:note?[note.en,note.zh]:islandThreads[code],stamp=thread?thread.stamps:note?fieldPixels(note):clothPixels(code)
 let view
 const again=()=>patchDesk(code,back,k)
 const h='<section id="threadDesk"><div class="threadSrc">'+(thread?thread.icon:note?fieldStamp(note,122):patchIcon(code,122))+
  '<div><b>'+(thread?who(venues[thread.id]):note?who(note):t(...clothesById[code].name))+'</b><p>'+L('Stitch this patch into a draft. You can undo it in the studio.','把布章印在草稿上。可在創作室按「復原」。')+'</p></div></div>'+
  '<div class="threadDest">'+cats().map((cat,i)=>'<button data-thread="'+i+'" aria-pressed="'+(i===k)+'"'+(i===k?' class="selected"':'')+'><span class="pic">'+art({...player.drafts[i],p:stamp})+'</span>'+cat+'</button>').join('')+'</div></section>'
 page(L(labels[0],labels[1]),h,[[L('Back','返回'),back],[L('Stamp on draft','印在草稿上'),()=>{
  if(!view||$('threadDesk')!==view||!modal.open||preferences.open||token!==slot||get()!==player||thread&&!worldClear(venues[thread.id]))return
  resetTools(player)
  undos[k].push(cp(player.drafts[k]));if(undos[k].length>30)undos[k].shift()
  player.drafts[k].p=stamp.slice()
  player.tab=k;mode=0
  if(commit())editor(k)
 },'primary']],again)
 view=$('threadDesk')
 for(const el of view.querySelectorAll('[data-thread]'))el.onclick=()=>{
  k=Number(el.dataset.thread);again()
  $('threadDesk').querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
}
function patchAlbum(k,d=dayTrip()?.d||6){
 const w=beyond(d),again=()=>patchAlbum(k,d)
 const options=farLands.map(w=>'<option value="'+w.d+'"'+(d===w.d?' selected':'')+'>'+who(w)+'</option>').join('')
 const h='<label>'+L('World','世界')+' <select id="threadHome">'+options+'</select></label><section id="threadShelf">'+
 localSets(w).map(c=>'<button data-patch="'+c.id+'">'+patchIcon(c.id,78)+'<span>'+L(...islandThreads[c.id].slice(0,2))+'</span></button>').join('')+'</section>'
 page(L('Island patches','島嶼布章')+' · 54',h,[[L('Studio','創作室'),()=>editor(k)],[L('Local outfits','當地造型'),()=>localLooks(d)]],again)
 $('threadHome').onchange=e=>{patchAlbum(k,Number(e.target.value));$('threadHome').focus()}
 for(const b of $('threadShelf').children)b.onclick=()=>patchDesk(b.dataset.patch,again,k)
}

// Mirror the exact layers chosen by Wear, including any retained hat, shoes
// or trousers. The souvenir in the bottom corner is a flat, upright master.
function studioCode(c){
 return c?c[0]+'0'+c.slice(2,4)+'0':basicClothes
}
function sampleOf(d,r=0,visitor=false){
 const x=get(),k=d.k,design=renderDesign(d)
 const a=suitAvatar(x.workshop?.costume)
 // The maker is the current child. A neighbour's copy stays independent.
 if(!visitor&&town.baby())a.pacifier=true
 const look=visitor?{avatar:a,displays:[design],pip:design.color}:
  dressed({avatar:a,wear:design,wearPatch:design.patch,jacket:design.color},studioCode(x.closet?.worn))
 return {kind:k,design,theme:x.workshop?.theme||0,look,role:visitor?1:0,r,customer:visitor,
  label:(visitor?buyer()[k]+' · ':'')+(k===3?printRoom.choice(3):item(d))}
}
function tryPrint(d,back){
 const x=get(),ticket=slot,proof=cp(d)
 let pageKind=d.k,turn=0,walk=false
 const source=equal(d)
 const match=()=>x===get()&&slot===ticket&&source===equal(d)&&!protectedSlot
 const choice=printRoom.choice
 function changes(){
  const dest=pageKind,old=x.drafts[dest],oldKey=equal(old)
  const next={...old,b:proof.b,p:proof.p.slice()}
  function confirm(){
   const who=choice(dest)
   const h='<div class="transferPrint"><div>'+printRoom.swatch(renderDesign(old).patch)+
    L('Draft','草稿')+'</div><strong>→</strong><div>'+printRoom.swatch(renderDesign(next).patch)+L('New print','新圖案')+'</div></div>'+
    '<p>'+L('Copy these colours into your ','複製這些顏色到「')+who+
    L(' draft? The shape and trim stay. Use Undo in the studio to go back. Saved designs stay in your album.','」草稿？形狀和配件會保留。可在創作室按「復原」。作品集裏的原作不會改動。')+'</p>'
   page(L('Copy the pattern?','複製圖案？'),h,[
    [L('Copy to draft','複製到草稿'),()=>{
     if(!match()||old!==x.drafts[dest]||oldKey!==equal(old))return
     resetTools(x)
     undos[dest].push(cp(old));if(undos[dest].length>30)undos[dest].shift()
     x.drafts[dest]=next;x.tab=dest;mode=0
     if(commit())editor(dest)
    },'primary'],[L('Cancel','取消'),show]
   ],confirm)
  }
  confirm()
 }
 function show(){
  const k=pageKind
  const base=k===3?{...proof,k,f:0}:k===d.k?proof:{...x.drafts[k],p:proof.p,b:proof.b}
  const info=sampleOf(base,turn)
  const copy=k!==3&&k!==d.k
  const label=k===3?L('Festival kite','慶典風箏'):item(base)
  const dirs=L(['Front','Right','Back','Left'],['正面','右邊','背面','左邊'])
  const note=L([
   'Look at the front. Turn around to see your matching bag.',
   'Turn the furniture and follow the pattern. The small square shows your original.',
   'Find the print above the front door. It also goes on the rug inside.',
   'Save any design. Choose its number for your kite at the festival or the picnic.'
  ],[
   '先看看胸前，轉身再看同款背囊。',
   '轉動家具，看看圖案如何跟着轉。角落的小方格是原圖。',
   '圖案會掛在門頂，屋裏的地氈也有同款圖案。',
   '儲存任何一款作品，到慶典或野餐時選它的編號，就能用在風箏上。'
  ])[k]
  let h='<div class="studyTabs">'+[0,1,2,3].map(i=>b(choice(i),()=>{pageKind=i;turn=0;walk=false;show()},choose(k===i))).join('')+
   '</div>'+printRoom.stage(info)+'<div class="printState" role="status">'+label+(k<2?' · '+dirs[turn]:'')+'</div>'
  if(k<2)h+=row(b(L('↶ Left','↶ 向左轉'),()=>{turn=(turn+3)%4;show()})+
   (!k?b(walk?L('Stand','站定'):L('Walk','步行'),()=>{walk=!walk;show()},choose(walk)):'')+
   b(L('Right ↷','向右轉 ↷'),()=>{turn=(turn+1)%4;show()}))
  h+='<p class="studyNote">'+note+'</p>'
  const actions=[[L('Back','返回'),back]]
  if(copy)actions.push([L('Copy pattern','複製圖案'),changes,'primary'])
  if(k===3&&S.n===12)actions.push([L('Pick a saved kite','選已儲存的風箏'),()=>cover(true),'primary'])
  page(printRoom.panelName(),'<div class="tryPrint">'+h+'</div>',actions,show)
  printRoom.mount($('printMount'),info,walk?'walk':'still')
  $('body').querySelectorAll('.studyTabs button').forEach((el,i)=>el.setAttribute('aria-pressed',i===k))
 }
 show()
}
function trialButton(d,back){
 return b(printRoom.panelName(),()=>tryPrint(d,back),'printTry')
}
function placeCopies(d,copy=d){
 const spots=$('body').querySelectorAll('[data-edition]')
 if(spots.length!==2)return
 printRoom.mount(spots[0],sampleOf(d))
 printRoom.mount(spots[1],sampleOf(copy,0,true))
}
function editor(k,cursor={at:0,anchor:null}){
 const x=get();resetTools(x)
 if(!Number.isInteger(k))k=x.tab||0
 x.tab=k
 const d=x.drafts[k],refresh=()=>editor(k,cursor),remember=()=>{undos[k].push(cp(d));if(undos[k].length>30)undos[k].shift()},
 change=fn=>{remember();fn();cursor.anchor=null;if(commit())refresh()},
 select=(key,a)=>'<select id="life'+key+'" aria-label="'+(key==='adj'?L('First word','第一個詞'):L('Second word','第二個詞'))+'">'+a.map((v,i)=>'<option value="'+i+'" '+(i===d[key]?'selected':'')+'>'+v+'</option>').join('')+'</select>'
 const tools=L(['Ink','Base','Erase','Fill','Line'],['畫筆','底色','擦膠','填色','直線'])
 let h='<section id="patternDesk" class="'+(enlarged?'expanded':'')+'"><div class="designNav">'+
  row(cats().map((v,i)=>b(v,()=>editor(i),choose(i===k))).join(''))+
  row(b(L('Album','作品集'),()=>album(0))+b(L('Clothes','服飾'),wardrobe)+b(L('My look','我的造型'),()=>avatarEditor()))+
  '</div><div class="clothPaper">'
 h+=row(names()[k].map((v,i)=>b(v,()=>change(()=>d.f=i),choose(d.f===i))).join(''))
 h+='<div class="work"><canvas id="lifecv" class="paint" width="256" height="256" tabindex="0" aria-label="'+L('8 by 8 drawing grid. Arrows to move, Enter to draw.','八乘八畫板。方向鍵移動，按 Enter 繪畫。')+'"></canvas></div>'
 h+='<div id="lifeguide" class="helptext" aria-live="polite"></div></div>'+
  '<div class="studioKit"><div class="liveStitch"><div id="lifepic" class="look">'+art(d)+'</div>'+
  '<div><div class="note">'+tip(k)+'</div><div id="lifecheck" class="note"></div>'+trialButton(d,refresh)+'</div></div>'
 h+='<div class="tools">'+tools.map((v,i)=>b(v,()=>{mode=i;cursor.anchor=null;refresh()},choose(mode===i))).join('')+
  b(L('Mirror','鏡像'),()=>{mirrored=!mirrored;refresh()},choose(mirrored))+
  b(L('Undo','復原'),()=>{if(undos[k].length){x.drafts[k]=undos[k].pop();cursor.anchor=null;if(commit())refresh()}else $('lifeguide').textContent=L('No edits yet','還沒有修改')})+'</div>'
 // Paint the swatches before the first layout. Changing the button
 // colour afterwards animated every square from cream on each stamp.
 const labels=swatches(),swatchKind=mode===1?L('Base colour','底色'):L('Ink colour','畫筆顏色')
 h+='<div class="sw">'+colors.map((v,i)=>{
  const on=(mode===1?d.b:brush)===i
  const text=[4,6,7,9,11].includes(i)?'#fff':'#172634'
  return b(on?'✓':'',()=>{
   if(mode===1)change(()=>{d.b=i;mode=0})
   else{brush=i;if(mode===2)mode=0;refresh()}
  },on?'picked':'').replace('<button ','<button style="background:'+v+';color:'+text+'" title="'+labels[i]+'" aria-label="'+swatchKind+' · '+labels[i]+'" aria-pressed="'+on+'" ')
 }).join('')+'</div>'
 h+='<div class="tools">'+icons().map((v,i)=>i>=6&&rank(i-6)<30?'':b(stampIcon(i)+v,()=>change(()=>{d.p=mask(i).map(z=>z?(brush===d.b?(d.b===11?10:11):brush):-1);mode=0}))).join('')+'</div>'
 h+='</div><div class="patchOptions">'+row(select('adj',words()[0])+select('noun',words()[1])+b(L('Trims','配件'),()=>shop(k))+
  b(enlarged?L('Zoom out','縮小'):L('Zoom in','放大'),()=>{enlarged=!enlarged;refresh()})+
  b(L('Clear patch','清空圖案'),()=>change(()=>d.p.fill(-1)))+
  b(L('Island patches','島嶼布章'),()=>patchAlbum(k),'islandNeedle'))
 if(d.deco>=0)h+=b(packs()[d.deco]+' ×',()=>change(()=>d.deco=-1))
 page(L('Pattern studio','創作室'),h+'</div></section>',[[L('Save design','儲存作品'),()=>{
  const old=x.all.find(a=>equal(a)===equal(d)&&a.adj===d.adj&&a.noun===d.noun)
  if(old)return detail(old)
  if(x.all.filter(a=>!a.arch).length>=48)return album(0,L('Archive one design to open a slot.','請先封存一件作品。'))
  const v={...cp(d),arch:false,id:x.all.length+1}
  x.all.push(v);if(!commit())return;sfx('got');detail(v)
 },'primary'],[L('Home','小屋'),()=>room()],[L('Market','市集'),buyers]],refresh)
 for(const key of ['adj','noun'])$('life'+key).onchange=e=>change(()=>d[key]=+e.target.value)
 const cv=$('lifecv'),g=cv.getContext('2d')
 let pointer=null,at=cursor.at,previous=null,anchor=cursor.anchor,pictureVersion
 function paint(){
  if(!cv.isConnected)return
  cursor.at=at;cursor.anchor=anchor
  d.p.forEach((v,i)=>{g.fillStyle=colors[v<0?d.b:v];g.fillRect(i%8*32,(i>>3)*32,32,32);g.strokeStyle='#31476345';g.strokeRect(i%8*32,(i>>3)*32,32,32)})
  for(const n of [anchor,document.activeElement===cv?at:null])if(n!==null){
   g.lineWidth=2;g.strokeStyle='#fff';g.strokeRect(n%8*32+2,(n>>3)*32+2,28,28);g.strokeStyle=n===anchor?'#d63a26':'#183457';g.strokeRect(n%8*32+4,(n>>3)*32+4,24,24);g.lineWidth=1
  }
  const ink=mode===1||mode===2?d.b:brush
  const hint=[L('Tap or drag','點一下或拖動畫筆'),L('Choose a new base colour','請選擇新底色'),L('Tap to erase','輕點清除顏色'),L('Tap an area','輕點要填色的區域'),anchor==null?L('Choose the first point','選擇起點'):L('Choose the end point','選擇終點')][mode]
  $('lifeguide').innerHTML='<span class="chip" style="background:'+colors[ink]+'"></span> '+swatches()[ink]+' · '+coord(at)+' · '+hint+(mirrored&&mode!==1?L(' · Mirror on',' · 鏡像開啟'):'')
  const version=equal(d)
  if(pictureVersion!==version){
   pictureVersion=version
   const sample=$('lifepic')
   requestAnimationFrame(()=>{
    if(!cv.isConnected||pictureVersion!==version)return
    printRoom.mount(sample,sampleOf(d))
   })
  }
  $('lifecheck').textContent=sold(d)?L('Already sold','此款已售出'):L('Offer ','出價 ')+coin(base[k]+bonus(d))+(bonus(d)?' ✓':'')
 }
 const twin=n=>n+7-2*(n%8)
 function stroke(a,z){
  let n=Math.max(1,Math.abs(a%8-z%8),Math.abs((a>>3)-(z>>3)))
  for(let i=0;i<=n;i++){
   const cell=Math.round(a%8+(z%8-a%8)*i/n)+8*Math.round((a>>3)+((z>>3)-(a>>3))*i/n)
   d.p[cell]=mode===2?-1:brush
   if(mirrored)d.p[twin(cell)]=d.p[cell]
  }
 }
 function fill(n){
  const value=d.p[n]<0?d.b:d.p[n],area=new Set([n])
  for(const j of area)for(const v of [j-1,j+1,j-8,j+8])if(v>=0&&v<64&&Math.abs(v%8-j%8)<=1&&(d.p[v]<0?d.b:d.p[v])===value)area.add(v)
  for(const v of area){d.p[v]=brush;if(mirrored)d.p[twin(v)]=brush}
 }
 function press(){
  if(mode===1)return
  if(mode===4&&anchor==null){anchor=at;return}
  remember()
  if(mode===3)fill(at)
  else{stroke(anchor??at,at);anchor=null}
 }
 function cellAt(e){
  const r=cv.getBoundingClientRect(),clamp=v=>Math.max(0,Math.min(7,Math.floor(v*8)))
  return clamp((e.clientX-r.left)/r.width)+8*clamp((e.clientY-r.top)/r.height)
 }
 cv.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;cv.setPointerCapture(pointer);at=previous=cellAt(e);press();paint()}
 cv.onpointermove=e=>{if(e.pointerId!==pointer||![0,2].includes(mode))return;at=cellAt(e);if(at!==previous){stroke(previous,at);previous=at;paint()}}
 cv.onlostpointercapture=()=>{pointer=null;previous=null;if(x===get()&&d===x.drafts[k])commit()}
 cv.onfocus=cv.onblur=paint
 cv.onkeydown=e=>{
  const step={ArrowLeft:-1,ArrowRight:1,ArrowDown:8,ArrowUp:-8}[e.key]
  if(step){const n=at+step;if(n>=0&&n<64&&Math.abs(n%8-at%8)<=1)at=n}
  else if([' ','Enter'].includes(e.key)){press();commit()}
  else return
  e.stopPropagation();e.preventDefault();paint()
 }
 paint()
}
function album(arch=0,message=''){
 const x=get(),list=x.all.filter(d=>!!d.arch===!!arch).reverse()
 let h=row(b(L('Active','現用')+' '+x.all.filter(a=>!a.arch).length+'/48',()=>album(),choose(!arch))+b(L('Archive','封存'),()=>album(1),choose(arch))+b(L('Wardrobe','衣櫃'),wardrobe))
 if(message)h+='<div class="explain warn">'+message+'</div>'
 h+=list.map(d=>card(d,'#'+d.id+' · '+title(d)+'<br>'+item(d)+(sold(d)?L(' · Sold',' · 已售出'):'')+row(b(L('Open','打開'),()=>detail(d))))).join('')||L('Save a design in the studio to see it here.','到創作室儲存第一件作品。')
 page(L('My designs','我的作品'),h,[[L('Studio','創作室'),()=>editor(),'primary'],[L('Home','小屋'),()=>room()]],()=>album(arch))
}
function detail(d){
 const x=get(),id=d.id,k=d.k,already=sold(d)
 let h=card(d,item(d)+' #'+id+'<br>'+tip(k)+'<br>'+(already?L('Copy sold','副本已售出'):coin(base[k]+bonus(d))))
 if(already)h+='<div class="explain">'+L('You can use this design. A new name alone won’t earn more Shells.','你仍可使用此作品。只改名字不會再賺貝幣。')+'</div>'
 h+=row(trialButton(d,()=>detail(d))+b(L('Edit a copy','修改副本'),()=>{resetTools(x);undos[k]=[cp(x.drafts[k])];x.drafts[k]=cp(d);if(commit())editor(k)})+
  b(d.arch?L('Restore','還原'):L('Archive','封存'),()=>{
   if(d.arch&&x.all.filter(a=>!a.arch).length>=48)return album(0,L('Archive another design first.','請先封存另一件作品。'))
   d.arch=!d.arch;if(commit())album()
  })+b(L('Album','作品集'),()=>album()))
 page(title(d),h,[[L(['Wear','Place','Apply'],['穿上','擺放','套用'])[k],()=>{
  if(k===1)return room({id,r:0,i:null})
  if(k===0){
   town.casual();delete S.mascot;delete S.islandWear
   x.wear=id;x.cap=x.uniform=null
   // A Studio jacket includes its matching backpack.
   if(x.closet)x.closet.worn=studioCode(x.closet.worn)
  }else x.roof=id
  if(!commit())return;sfx('got');room()
 },'primary'],...already?[]:[[L('Sell a copy','出售副本'),()=>offer(d)]],[L('Studio','創作室'),()=>editor(k)]],()=>detail(d))
}
const customer=k=>(typeof portrait==='function'?portrait(npcs[k].en,32)+' ':'')+buyer()[k]
function customerArt(d){
 const svg=art(d,d.k===0)
 if(!d.k)return svg
 // Fig keeps a sample in the orchard garden. Bo puts it on the harbour stand.
 const scenery=d.k===1?'<rect y="36" width="64" height="20" fill="#a5ce65"/><circle cx="6" cy="28" r="10" fill="#4aaf6c"/><circle cx="8" cy="25" r="3" fill="#fc6b52"/><circle cx="60" cy="25" r="12" fill="#77c857"/><circle cx="57" cy="28" r="3" fill="#ffdd54"/>':
   '<rect y="35" width="64" height="21" fill="#3ebfc9"/><path fill="#ffc168" d="M6 41h52l6 14H0z"/><path fill="#ad6136" d="M0 54h64v2H0z"/>'
 return svg.replace('<ellipse',scenery+'<ellipse')
}
function pair(d,copy=d){
 const face=(x,i)=>'<div class="look sample'+x.k+'"><div data-edition="'+i+'"></div><div class="printCorner">'+printRoom.swatch(renderDesign(x).patch)+'</div></div>'
 return '<div class="pair"><div>'+face(d,0)+L('Your original','你的原作')+'</div><div>'+face(copy,1)+customer(d.k)+L(' · copy',' · 副本')+'</div></div>'
}
function amount(label,v){return '<div class="amount"><span>'+label+'</span><b>'+v+'</b></div>'}
function ticket(d,pay,balance){
 const fee=base[d.k]
 return '<div class="ledger">'+amount(title(d)+' #'+d.id,'+'+coin(fee))+
   amount(L('Matching bonus','配對獎勵'),'+'+coin(pay-fee))+
   (Number.isFinite(balance)?amount(L('Wallet','錢包'),balance-pay+' → '+coin(balance)):'')+'</div>'
}
function receipt(z){
 const d=by(z.id)
 if(!d)return buyers()
 const k=d.k
 const copy=edition(z)
 let h=pair(d,copy)+ticket(copy,z.pay,z.balance)
 h+='<div class="box">'+customer(k)+' · '+L([
  'Thanks! I’ll wear this on my next delivery.',
  'Thanks! I’ll put this on display by the bakery.',
  'Thanks! I’ll show everyone the little house.'
 ],['謝謝你！下次送信時我會穿上它。','謝謝你！我會把它放在麵包店旁展示。','謝謝你！我會把這間小屋展示給大家看。'])[k]+'</div>'
 page(L('Sale receipt','出售收據')+' #'+(get().sales.indexOf(z)+1),h,[
  [L('My original','我的原作'),()=>detail(d)],[L('Market','市集'),buyers],[L('Done','完成'),closePanel,'primary']
 ],()=>receipt(z))
 placeCopies(d,copy)
}
function saveFailed(){
 page(L('Could not save','未能儲存'),'<p>'+L('No Shells changed hands. Check your browser storage and try again.','貝幣餘額不變。請檢查瀏覽器的儲存空間後再試。')+'</p>',[[L('Back','返回'),buyers]],saveFailed)
}
function offer(d,cancel=()=>detail(d)){
 const x=get(),k=d.k,extra=bonus(d),pay=base[k]+extra
 if(sold(d))return detail(d)
 let h=pair(d)+ticket(d,pay,S.money+pay)+'<p>'+L('You keep your original. The buyer displays a copy.','原作會留在你手上，居民只會展示副本。')+'</p>'
 if(!extra&&!x.paid.includes(k))h+='<div class="explain">'+L('Still wanted for a bonus of 3 Shells','配對可多賺 3 貝幣')+' · '+tip(k)+'</div>'
 page(L('Confirm sale','確認交易'),h,[[L('Sell for ','售價 ')+coin(pay),()=>{
  if(x!==get()||protectedSlot||!Number.isSafeInteger(S.money+pay)||sold(d)||bonus(d)!==extra)return
  const sale={id:d.id,copy:cp(d),pay,buyer:k,bonus:extra,balance:S.money+pay,receipt:'sale-'+d.id}
  x.sales.push(sale);if(extra)x.paid.push(k);S.money+=pay
  if(!commit()){
   if(get()===x){x.sales.pop();if(extra)x.paid.pop();S.money-=pay;cache=null}
   return saveFailed()
  }
  sfx('got');receipt(sale)
 },'primary'],[L('Cancel','取消'),cancel]],()=>offer(d,cancel))
 placeCopies(d)
}
function customerDisplay(k){
 const x=get(),sales=x.sales.filter(z=>edition(z)?.k===k).reverse()
 if(!sales.length)return buyers()
 const d=edition(sales[0])
 let h=pair(d)+'<div class="explain">'+L('On display','展示中')+' · '+title(d)+' #'+d.id+'</div>'
 h+='<h3>'+L('Sales album','交易記錄')+'</h3>'
 h+=sales.map(z=>card(edition(z),title(edition(z))+' #'+z.id+' · +'+coin(z.pay)+row(b(L('Receipt','收據'),()=>receipt(z))))).join('')
 page(buyer()[k],h,[[L('Market','市集'),buyers],[L('Done','完成'),closePanel,'primary']],()=>customerDisplay(k))
 placeCopies(by(d.id),d)
}
function buyers(){
 const x=get()
 let h=row(cash()+b(L('Shop','商店'),()=>shop(x.tab))+b(L('Album','作品集'),()=>album())+b(L('Skins','造型'),()=>homestead('skins'))+b(L('Supplies','材料'),()=>homestead('supplies'))+b(L('Handy things','道具'),()=>satchel.open()))
 for(let k=0;k<3;k++){
  const d=edition(x.sales.slice().reverse().find(s=>edition(s)?.k===k))
  const a=x.all.filter(v=>v.k===k&&!v.arch&&!sold(v)).reverse()
  const sample=fresh(k);sample.p=mask(target[k]).map(z=>z?11:-1)
  h+='<div class="box"><div class="row"><div class="pic look">'+customerArt(d||sample)+'</div><div class="grow"><b>'+customer(k)+'</b><br>'+names()[k][0]+' + '+stampIcon(target[k])+icons()[target[k]]+'<br>'+coin(base[k])+
   (x.paid.includes(k)?L(' · Thanks! ✓',' · 謝謝你！✓'):L(' + 3 for a match',' + 3 配對獎勵'))+
   row(b(L('Design','設計'),()=>editor(k))+(d?b(L('On display','展示中')+' #'+d.id,()=>customerDisplay(k)):'')+
    a.map(v=>b('#'+v.id+' '+title(v)+' +'+(base[k]+bonus(v)),()=>offer(v,buyers),'primary')).join(''))+'</div></div></div>'
 }
 h+='<p class="note">'+L('Residents pay once for each different design. One matching bonus per buyer.','每款造型只可出售一次，每名居民只提供一次配對獎勵。')+'</p>'
 if(x.purchases?.length)h+='<h3>'+L('My purchases','購物記錄')+'</h3>'+x.purchases.slice().reverse().map(z=>amount(packs()[z.id],'−'+coin(z.price)+' · '+z.balance)).join('')
 page(L('Town buyers','小鎮居民'),h,[[L('Studio','創作室'),()=>editor()],[L('Home','小屋'),()=>room()],[L('Farm stall','農墟'),townLife.stall]],buyers)
}
function trimPreview(k,i){
 const x=get(),p=price[k],short=S.money<p
 const look={...x.drafts[k],deco:i}
 page(packs()[i],card(look,short?L('Need ','還欠 ')+coin(p-S.money):cash()+' − '+p+' → '+coin(S.money-p)),[
  short?[L('Earn at work','工作賺錢'),()=>careers(),'primary']:[L('Buy and use','購買並用上'),()=>{
   if(x!==get()||x.buys.includes(i)||S.money<p)return
   const draft=x.drafts[k]
   S.money-=p;x.buys.push(i);x.drafts[k]=look
   ;(x.purchases??=[]).push({id:i,price:p,balance:S.money,receipt:'trim-'+i})
   if(!commit()){
    if(get()===x){x.buys.pop();x.purchases.pop();S.money+=p;x.drafts[k]=draft;cache=null}
    return saveFailed()
   }
   sfx('got');editor(k)
  },'primary'],[L('Back','返回'),()=>shop(k)]
 ],()=>trimPreview(k,i))
}
function shop(k){
 const x=get(),d=x.drafts[k],p=price[k]
 page(L('Trim shop','配件商店'),row(cash()+cats().map((s,i)=>b(s,()=>shop(i),choose(k===i))).join(''))+[0,1,2].map(j=>{
  const i=k*3+j,look={...d,deco:i},own=x.buys.includes(i)
  return card(look,packs()[i]+row(b(own?L('Use','用上'):coin(p),()=>{
   if(!own)return trimPreview(k,i)
   x.drafts[k]=look;commit();editor(k)
  },'primary')))
 }).join(''),[[L('Studio','創作室'),()=>editor(k)],[L('Market','市集'),buyers]],()=>shop(k))
}
// The old layout stays untouched until the full candidate layout passes reachability.
const slots={0:['Wardrobe','衣櫃'],7:['Desk','書桌'],43:['Door','大門'],44:['Door','大門']},coord=i=>'ABCDEFGH'[i%8]+(1+(i>>3))
function cells(v){
 if(v.i==null)return []
 let [w,h]=[[2,1],[1,1],[2,2],[2,1],[1,1]][(by(v.id)||starter.s).f]
 if(v.r%2)[w,h]=[h,w]
 if(v.i%8+w>8||v.i+8*(h-1)>=48)return []
 return Array.from({length:w*h},(_,i)=>v.i+i%w+8*Math.floor(i/w))
}
function problem(f){
 if(f.length>24)return L('Store an object first.','請先收起一件家具。')
 const taken=new Set([0,7]),group=f.map(cells)
 for(const cs of group){
  if(!cs.length)return L('Part of it sticks out past the wall.','有一部分伸出牆外。')
  for(const v of cs){
   if(v in slots)return L('Keep the ','請勿擋住')+L(...slots[v]).toLowerCase()+L(' clear.','。')
   if(taken.has(v))return L('Two pieces share a tile.','兩件家具疊在一起了。')
   taken.add(v)
  }
 }
 const seen=new Set([43]),near=i=>[i-1,i+1,i-8,i+8].filter(j=>j>=0&&j<48&&Math.abs(i%8-j%8)<=1)
 for(const i of seen)for(const j of near(i))if(!taken.has(j))seen.add(j)
 if(seen.size<=2)return L('The door is blocked.','大門出口被堵住了。')
 if(!seen.has(8))return L('Keep a path to the wardrobe.','請保留通往衣櫃的通道。')
 if(!seen.has(15))return L('Keep a path to the desk.','請保留通往書桌的通道。')
 const blocked=group.find(cs=>!cs.some(i=>near(i).some(j=>seen.has(j))))
 return blocked?L('Leave a path to every piece.','請為每件家具預留通道。'):''
}
function room(v=null,move=-1,offset=0){
 const x=get(),floor=x.floor
 const library=[...Object.keys(starter),...x.all.filter(a=>a.k===1&&!a.arch).map(a=>a.id)]
 const entry=id=>{
  const d=by(id)||starter.s
  return {id,design:renderDesign(d),art:art(d),name:typeof id==='string'?item(d):'#'+id+' '+title(d),kind:item(d)}
 }
 const entries=new Map([...library,...floor.map(f=>f.id),...(v?[v.id]:[])].map(id=>[id,entry(id)]))
 // Moving, rotating and painting a preview leave the live cottage untouched.
 // Recheck the same complete layout immediately before the write.
 function change(next,undo,offset){
  if(x!==get()||floor!==x.floor||protectedSlot||problem(next))return
  const history=x.floorUndo??=[]
  if(undo)history.pop()
  else{history.push(floor);if(history.length>12)history.shift()}
  x.floor=next
  if(commit()){sfx('got');room(null,-1,offset)}
 }
 openDollhouse({v,move,offset,floor,entries,library,cells,problem,slots,coord,
  update:(next,start)=>change(next,false,start),
  undo:x.floorUndo?.length?start=>change(x.floorUndo.at(-1),true,start):null,
  studio:()=>editor(1),wardrobe,designs:()=>album(),desk:()=>editor(),market:buyers,
  reset:()=>{x.wear=x.roof=x.uniform=x.cap=null;clearSuit(x);if(x.workshop)x.workshop.theme=0;commit();room()},
  again:room
 })
}
Object.assign(window,{
 editGuestFace:(code,prior,back,accept)=>avatarEditor({...presets[0],...(prior||facePass.guest(code))},0,{code,back,accept}),
 guestAvatar:avatar,
 fieldToStudio:(note,back)=>patchDesk(note.id,back),
 suitPreview:i=>art(costumeTop(i)||casual(),false,suitAvatar(i)),roofStudio:()=>editor(2),
 previewSuit:i=>{
  const avatar=suitAvatar(i),wear=renderDesign(costumeTop(i))
  if(town.baby())avatar.pacifier=true
  return {avatar,wear,jacket:wear?.color||avatar.shirt,wearPatch:wear?.patch}
 },
 studio:()=>editor(),market:buyers,home:()=>room(),openShop:()=>shop(get().tab),designBook:()=>album(),
 patchDesk,wardrobe,classics,avatarEditor:()=>avatarEditor(),customerDisplay:k=>customerDisplay(k),
 arrangeFurniture:i=>{const f=get().floor[i];f?room({...f},i):room()}
})
})()
