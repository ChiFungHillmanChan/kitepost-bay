// Hand the word back and forth across a shared QWERTY keyboard. Each
// target uses both sides. The whole word remains in reading order while
// each pilot fills the letters under their mark, in their own time.
const flightWords=[
 ['LEAF 葉子','NEST 鳥巢','POND 池塘','WING 翅膀','ACORN 橡果','GLOW 發光','RIVER 河流','BEETLE 甲蟲','FIREFLY 螢火蟲','FOREST 森林'],
 ['ICE 冰','SKI 滑雪','WOOL 羊毛','SNOW 雪','BELL 鈴鐺','FROST 霜','HOTEL 酒店','FLAKE 雪片','MITTEN 連指手套','PENGUIN 企鵝'],
 ['LAMP 燈','BUN 包子','WOK 炒鑊','SHOW 表演','DRUM 鼓','DANCE 舞蹈','PAPER 紙','PARADE 巡遊','STEAMER 蒸籠','LANTERN 燈籠'],
 ['FIN 魚鰭','RAY 魟魚','REEL 釣線輪','FISH 魚','SHELL 貝殼','CORAL 珊瑚','OCEAN 海洋','BUBBLE 泡泡','TURTLE 海龜','LAGOON 潟湖'],
 ['LOG 木頭','RAIL 鐵軌','TAIL 尾巴','PATH 小徑','TRAIN 火車','MAPLE 楓樹','CABIN 小屋','TICKET 車票','TUNNEL 隧道','RACCOON 浣熊'],
 ['PIE 批','JAM 果醬','CAKE 蛋糕','BUNNY 小兔','CANDY 糖果','SUGAR 砂糖','FLOUR 麵粉','CREAM 忌廉','CHERRY 車厘子','COOKIE 曲奇'],
 ['SUN 太陽','HAT 帽子','RAIN 雨','KITE 風箏','FROG 青蛙','DROP 水滴','PANDA 熊貓','LOTUS 蓮花','BAMBOO 竹子','SPRING 泉水'],
 ['JET 噴射機','BOLT 螺栓','PORT 港口','NEON 霓虹','LIGHT 光','RADIO 收音機','ROBOT 機械人','FALCON 隼','ROCKET 火箭','SIGNAL 訊號'],
 ['SKY 天空','OWL 貓頭鷹','MIST 薄霧','SILK 絲綢','LAKE 湖','MOTH 飛蛾','CLOUD 雲','COMET 彗星','PLANET 行星','AIRSHIP 飛船'],
 ['ASH 灰燼','GEM 寶石','FIRE 火','MASK 面具','TORCH 火把','SCALE 鱗片','FLAME 火焰','DRAGON 龍','BEACON 烽火','VOLCANO 火山']
].map(list=>list.map(x=>x.split(' ')))
const wingKeys=['QWERTASDFGZXCVB','YUIOPHJKLNM']
const rescueDir=[['a','w','s','d'],['arrowleft','arrowup','arrowdown','arrowright']]
const rescueGlyph=['←','↑','↓','→']
const spellWing=letter=>wingKeys.findIndex(row=>row.includes(letter))
function flightDrill(i,recall,random=Math.random){
 const mix=items=>{
  const list=items.slice()
  for(let j=list.length-1;j>0;j--){
   const n=Math.floor(random()*(j+1))
   ;[list[j],list[n]]=[list[n],list[j]]
  }
  return list
 }
 // A short word to launch. No duplicate words within a flight.
 const words=flightWords[i]
 const deck=[...mix(words.slice(0,4)).slice(0,recall?2:1),...mix(words.slice(4)).slice(0,recall?4:3)]
 deck.sort((a,b)=>a[0].length-b[0].length)
 const waves=deck.map(([word,zh],n)=>{
  const letters=Array.from(word)
  const sides=letters.map(spellWing)
  const routes=[0,1].map(p=>letters.map((v,j)=>sides[j]===p?j:-1).filter(v=>v>=0))
  const pads=routes.map((ids,p)=>{
   const picks=new Set(ids.map(j=>letters[j]))
   const limit=Math.min(7,Math.max(recall?6:4,picks.size+1))
   for(const k of mix(wingKeys[p].split('')))if(picks.size<limit)picks.add(k)
   return wingKeys[p].split('').filter(k=>picks.has(k))
  })
  const steps=1+Number(n>=1)+Number(n>=3)+Number(n>=5)
  const paths=[0,1].map(()=>mix([0,1,2,3]).slice(0,steps))
  return {word,zh,letters,sides,routes,pads,paths}
 })
 return {i,recall,waves,index:0,phase:recall?'study':'spell',tries:0,tips:0,progress:[0,0],cursor:[0,0],mistake:-1,guide:false}
}
const nowWave=state=>state.waves[state.index]
const laneRoute=(state,p)=>state.phase==='spell'?nowWave(state).routes[p].map(k=>nowWave(state).letters[k]):state.phase==='block'?nowWave(state).paths[p]:[p?'/':'e']
const wingDone=(state,p)=>state.progress[p]===laneRoute(state,p).length
const wingButtons=(state,p)=>state.phase==='spell'?nowWave(state).pads[p]:state.phase==='block'?[0,1,2,3]:[p?'/':'e']
function nextWingPart(state,phase){
 state.phase=phase
 state.progress=[0,0];state.cursor=[0,0];state.mistake=-1;state.guide=false
}
function wingMove(state,p,press){
 const phase=state.phase
 if(phase==='home'||(p!==0&&p!==1))return
 if(phase==='study'){
  if(press==='start'){nextWingPart(state,'spell');return 'start'}
  return
 }
 if(wingDone(state,p))return
 const answer=laneRoute(state,p)[state.progress[p]]
 if(answer!==press){
  state.mistake=p
  state.tries++
  return 'hint'
 }
 state.progress[p]++
 state.mistake=-1
 if(!wingDone(state,0)||!wingDone(state,1))return wingDone(state,p)?'ready':'hit'
 if(phase==='spell')nextWingPart(state,'block')
 else if(phase==='block')nextWingPart(state,'cast')
 else if(++state.index===state.waves.length)nextWingPart(state,'home')
 else nextWingPart(state,state.recall?'study':'spell')
 return state.phase
}

