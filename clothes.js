// Each character addresses one permanent item within a slot. 0 shows the player's
// underlying outfit. Keep codes stable in profiles and the offline fitting room.
const clothesLabels=[['Hats','帽子'],['Tops','上衣'],['Legs','下裝'],['Shoes','鞋子'],['Bags','背包']]
const collections=[
 null,
 {key:'sail',name:['Harbour club','海港水手'],base:'#fff3d7',dark:'#225195',trim:'#ed483e',pants:'#234889',boot:'#db3845',bag:'#18669a',
  items:[['Skipper cap','小船長帽'],['Sailor blouse','水手領上衣'],['Deck shorts','水手短褲'],['Deck shoes','甲板鞋'],['Life ring','救生圈背包']],cost:[0,0,0,0,0]},
 {key:'duck',name:['Puddle duck','雨天小鴨'],base:'#ffbf22',dark:'#e98025',trim:'#fff8ce',pants:'#1f938c',boot:'#ffaf18',bag:'#ffbc25',
  items:[['Duck hat','鴨仔雨帽'],['Rain slicker','防水雨衣'],['Splash pants','防水褲'],['Rain boots','水靴'],['Duckling','小鴨背包']],cost:[0,0,0,0,0]},
 {key:'pilot',name:['Sky patrol','飛行小隊'],base:'#a45035',dark:'#5f302c',trim:'#ffe3a2',pants:'#57797b',boot:'#854131',bag:'#cc563b',
  items:[['Pilot goggles','飛行護目鏡'],['Flight jacket','飛行夾克'],['Cargo pants','多袋褲'],['Lace-up boots','綁帶靴'],['Wing pack','飛翼背包']],cost:[6,7,3,4,5]},
 {key:'bloom',name:['Cherry picnic','櫻花野餐'],base:'#ff879d',dark:'#ac315a',trim:'#fff6cb',pants:'#d64372',boot:'#c5386c',bag:'#dd8840',
  items:[['Petal beret','櫻花貝雷帽'],['Bow cardigan','蝴蝶結外套'],['Pleated skirt','百褶裙'],['Mary Janes','搭帶鞋'],['Picnic basket','野餐籃']],cost:[5,5,4,3,6]},
 {key:'night',name:['Moon keeper','守月人'],base:'#5643ae',dark:'#272654',trim:'#ffc745',pants:'#383570',boot:'#7550bc',bag:'#414095',
  items:[['Comet hat','彗星帽'],['Stargazer cape','觀星斗篷'],['Night flares','夜空喇叭褲'],['Moon boots','月亮靴'],['Crescent','新月背包']],cost:[7,8,4,4,6]},
 {key:'fair',name:['Pearl parade','珍珠巡遊'],base:'#1db6bb',dark:'#12657e',trim:'#ffca4b',pants:'#7060cf',boot:'#f85880',bag:'#f85880',
  items:[['Pearl crown','珍珠皇冠'],['Parade coat','巡遊禮服'],['Star bloomers','星星燈籠褲'],['Pony boots','木馬靴'],['Shell purse','貝殼背包']],cost:['wheel',0,0,'lantern','boat']}
]
// Keep the six numeric collections indexed as before for park prizes.
const clothesById=Object.fromEntries(collections.map((set,i)=>[String(i),set]))
for(const set of lookSets)clothesById[set.id]=set
const basicClothes='00000'
const clothesPrice=(digit,i)=>clothesById[digit]?.cost[i]??0
const validClothes=code=>typeof code==='string'&&code.length===5&&Array.from(code).every(id=>Object.hasOwn(clothesById,id))
function parkPrizeName(ride){
 const set=collections.find(c=>c?.key==='fair')
 return t(...set.items[set.cost.indexOf(ride)])
}
function clothesNeed(code,owned=[],cards={}){
 const buy=[],rides=[]
 let price=0
 Array.from(code).forEach((digit,i)=>{
  const cost=clothesPrice(digit,i)
  if(typeof cost==='string'){if(!cards[cost])rides.push(cost)}
  else if(cost&&!owned.includes(i+digit)){price+=cost;buy.push(i+digit)}
 })
 return {buy,rides,price}
}
function validCloset(x,cards){
 if(!x||!Array.isArray(x.owned)||new Set(x.owned).size!==x.owned.length||
   !x.owned.every(id=>typeof id==='string'&&/^[0-4][1-6]$/.test(id)&&clothesPrice(id[1],id[0])>0))return false
 const allowed=code=>{
  if(!validClothes(code))return false
  const {price,rides}=clothesNeed(code,x.owned,cards)
  return !price&&!rides.length
 }
 return allowed(x.worn)&&Array.isArray(x.saved)&&x.saved.length===3&&x.saved.every(v=>v===null||allowed(v))
}
function dressed(base,code){
 if(!code||code===basicClothes)return base
 const items=Array.from(code,d=>clothesById[d])
 const [hat,top,legs]=items,avatar={...base.avatar},result={...base,avatar,items}
 if(hat){result.baseSuit=avatar.costume;delete avatar.costume;avatar.hatStyle=0;avatar.hat=hat.base}
 if(top){
  if(!items[4])result.basePack=base.wear
  result.jacket=top.base;result.wear=null;delete result.wearPatch
 }
 if(legs)avatar.pants=legs.pants
 return result
}
// Enamel thumbnails double as slot markers and portrait headwear.
function itemBadge(digit,i){
 const set=clothesById[digit]
 if(set.theme)return i===0?lookHatIcon(set):lookItemIcon(set,i)
 const {key:k,base:b,dark:d,trim:t,pants:p,boot:u,bag:a}=clothesById[digit]
 const w='#fff5cd',y='#ffca39',ink='#492e45',r='#f75959'
 const path=(shape,c='none',width=2.4,line=ink)=>'<path d="'+shape+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+width+'"/>'
 const line=(s,c=ink,width=2)=>path(s,'none',width,c)
 const dot=(x,y,r,c,out=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+out+'"/>'
 const g=(x,y,s,v)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+v+'</g>'
 const star=(x,z,s)=>g(x,z,s,path('M0 -10L3 -4 10 -3 5 2 6 9 0 6 -6 9 -5 2 -10 -3 -3 -4Z',y,1.8))
 const flower=(x,z)=>g(x,z,.79,[-1,1].map(i=>dot(-5,i*5,5,w)+dot(5,i*5,5,w)).join('')+dot(0,0,5,y,1.4))
 const duck=(x,z,s)=>g(x,z,s,dot(-9,-3,2.2,ink)+dot(9,-3,2.2,ink)+path('M-8 4Q-2 -3 6 2Q12 7 0 8Q-8 8 -8 4Z','#ff7d2c',1.5)+line('M-14 2h3M11 2h3','#ff8772',3))
 const gloss=line('M17 23q2 -5 8 -6','#ffffff9c',3)
 if(i===0){
  if(k==='night')return path('M13 39Q19 7 43 8L39 17 51 39Z',b)+path('M15 31Q34 37 46 29L50 39H13Z',d)+path('M6 39Q10 34 17 37Q38 42 55 34Q62 33 59 42Q57 53 30 53Q1 52 6 39Z',b)+star(34,32,.89)+dot(43,10,5,t,2)+line('M17 45q8 4 17 3',t)
  if(k==='sail')return path('M14 40Q-7 28 15 18L28 11Q32 9 36 11L53 20Q69 28 50 39Z',b)+path('M10 34Q32 29 54 34V43H10Z',d)+path('M9 41Q31 36 55 41Q52 54 32 54T9 41Z',d)+line('M17 46Q30 54 47 46',y)+dot(32,28,10,t,2)+star(32,27,.75)+gloss
  if(k==='bloom')return path('M12 38Q8 49 26 50Q51 53 54 39Z',d)+path('M30 16Q32 7 38 10L37 16Q59 18 59 34Q59 48 33 43Q5 42 5 31Q4 16 30 16Z',b)+line('M14 27Q17 20 25 21',w,3)+path('M45 30Q34 28 34 20Q45 19 45 30Z','#84c655',1.7)+flower(48,32)
  if(k==='pilot')return path('M10 51V31Q10 11 32 11T54 31V51Q45 57 42 41H22Q17 57 10 51Z',b)+path('M7 28H57V36H7Z',d)+[20,44].map(x=>dot(x,31,12,t,2.3)+dot(x,31,8,'#53cfe0',1.9)+line('M'+(x-4)+' 31l4 -4',w,3)).join('')+gloss
  if(k==='fair')return path('M11 40Q10 22 32 22T53 40L55 49H9Z',b)+path('M11 40L8 17 22 28 32 9 42 28 56 17 53 40Z',t)+[8,32,56].map(x=>dot(x,x===32?10:17,5,w,2)).join('')+dot(32,33,8,'#fff',2)+path('M7 41H57V48H7Z',d)+line('M13 44h36',t,2)
  return path('M26 16Q16 2 31 10Q44 1 37 16Q52 19 53 37Q63 42 59 49Q34 55 5 49Q2 42 11 37Q11 18 26 16Z',b)+line('M7 45Q34 52 57 45',d,4)+duck(32,32,1.1)+gloss
 }
 if(i===1){
  const body=k==='night'?'M23 10L41 10Q50 16 60 43L48 41 48 53Q32 60 16 53V41L4 43Q12 16 23 10Z':'M23 10Q32 19 41 10L53 16 60 37 48 42 45 33 49 53Q32 58 15 53L19 33 16 42 4 37 11 16Z'
  let v=path(body,b)+line('M17 50Q32 54 47 50M8 33l8 3M48 36l8 -3',d,3)
  if(k==='sail'||k==='bloom')v+=path('M14 16L22 10 32 23 42 10 50 16 32 31Z',k==='sail'?d:w,1.8)+path('M32 28Q17 18 21 33L27 31 25 42 32 34 39 42 37 31 43 33Q46 18 32 28Z',k==='sail'?t:d,1.6)+dot(32,29,3,y,1)
  else if(k==='night')v+=path('M23 10Q32 16 41 10Q50 17 54 27Q31 35 10 27Z',d)+star(32,29,1.05)+line('M20 45Q32 49 44 45',t,2.7)
  else{
   v+=line('M32 16V50',d)+path('M22 8L32 16 42 8 48 16 38 26 32 17 26 26 16 16Z',t,1.8)
   if(k==='fair')for(let j=0;j<3;j++)v+=line('M24 '+(29+j*7)+'h16',t,2.7)+dot(24,29+j*7,2,y,1)+dot(40,29+j*7,2,y,1)
   else v+=line('M21 35h6v8h-6ZM37 35h6v8h-6Z',d,1.8)+line('M21 35h6M37 35h6',t,3)
  }
  return v
 }
 if(i===2){
  if(k==='bloom')return path('M18 13H46L58 47Q32 58 6 47Z',p)+line('M23 17L18 47M32 17V49M41 17L46 47','#ff96b1',4)+line('M11 44Q32 53 53 44',t,3)+path('M17 12H47V20H17Z',b)
  const short=k==='sail'||k==='fair'
  return path(short?'M15 12H49L54 45H35L32 34 29 45H10Z':'M15 9H49L54 54H35L32 31 29 54H10Z',p)+path('M15 10H49V18H15Z',d,2)+dot(32,14,2.3,y)+line('M14 19q2 6 7 6M50 19q-2 6 -7 6',w,2)+line('M14 '+(short?40:49)+'h13m10 0h13',t,3)+(k==='pilot'?path('M10 27H23V41H10ZM41 27H54V41H41Z',p,2)+line('M11 31h11m20 0h10',t):k==='fair'?star(42,30,.64):'')
 }
 if(i===3){
  const tall=!['sail','bloom'].includes(k)
  let shoe=path('M4 '+(tall?6:15)+'H25L27 22Q43 23 43 34Q42 39 4 36Z',u)+path('M3 32Q28 35 44 31V38Q25 42 3 38Z',w,2)+line('M6 '+(tall?10:19)+'h16',t,4)
  shoe+=k==='fair'||k==='bloom'?flower(23,24):k==='night'?star(21,21,.81):k==='duck'?duck(30,26,.49):line('M23 25l3 -4m2 6 3 -4',w,2.7)
  return g(1,2,.88,shoe)+g(16,17,1,shoe)
 }
 let bag=path('M22 19V12Q32 1 42 12V19',d)+path('M11 50V28Q10 15 24 15H40Q54 15 53 28V50Q54 57 32 57Q10 57 11 50Z',a)
 if(k==='fair')bag=path('M30 55Q23 56 6 34Q0 23 12 22Q14 12 23 16Q32 4 41 16Q50 12 52 22Q64 23 58 34Q41 56 34 55Z',a)+line('M12 23L30 48 23 16M52 23L34 48 41 16','#ffbdca',3)+dot(32,48,8,w,2.2)
 if(k==='sail')bag+=dot(32,36,16,w,2)+dot(32,36,8,a,2)+line('M19 36h5M40 36h5M32 23v5M32 44v5',r,5)
 if(k==='duck')bag+=duck(32,36,1.2)+gloss
 if(k==='bloom')bag+=line('M13 27H51',r,13)+line('M19 21v12m9 -12v12m9 -12v12m9 -12v12',w,4)+line('M16 40H48M16 47H48',y)+flower(32,33)
 if(k==='pilot')bag+=path('M32 34L3 21Q4 40 31 45Q60 40 61 21Z',w,2)+line('M9 30l11 5M55 30l-11 5')+star(32,35,1.1)
 if(k==='night')bag+=path('M36 22A14 14 0 1 0 46 41Q29 42 36 22Z',y,1.7)+star(43,29,.55)
 return bag
}
function clothesIcon(digit,i){
 const art=i===5?'<g transform="translate(11 -1) scale(.7)">'+itemBadge(digit,0)+'</g><g transform="translate(12 24) scale(.68)">'+itemBadge(digit,1)+'</g>':itemBadge(digit,i)
 return '<svg aria-hidden="true" width="47" height="47" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>'
}
