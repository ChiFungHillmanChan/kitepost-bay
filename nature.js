// A second, walkable outdoor set for each district. IDs are saved as strings.
// Positions are shared by both painters, collision bounds and approach routes.
// The little sewn field sketches are also editable 8×8 studio stamps.
const fieldPaths=[
 ['hollow','Glowroot Hollow','螢根樹谷',
  'Follow three tiny lights to wake the hollow oak.','找三點微光，喚醒空心大橡樹。','The windows of the oak are glowing!','大橡樹的窗戶亮起來了！',
  ['Moss frog','苔蘚蛙',8.7,13.8,'Two raised eyes peek out of the moss.','青苔裏露出兩隻突起的眼睛。','frog','3.4.2','..33.33./.3w333w3/.3k333k3/.3333333/.3wkkkw3/.4wwwww4/34wwwww4/.44...44'],
  ['Dew moth','露珠蛾',21,10.37,'There is a blue dewdrop on each wing.','兩邊翅膀各有一顆藍露珠。','moth','5.6.2','w2....2w/w52..25w/65w22w56/65522556/.662266./.5w22w5./.65..56./.6....6.'],
  ['Acorn mouse','橡果鼠',30,18.57,'My ears are round like two acorns.','我的耳朵像兩粒圓圓的橡果。','mouse','9.1.8','.99..99./98999989/99911999/.919919./.1k11k1./.11ww11./..w88w../..1ww1..']],
 ['glacier','Prism Grotto','幻彩冰洞',
  'Look for three sets of tracks under the frozen arch.','在冰拱門下找三串腳印。','The crystals are singing in colour!','水晶唱出七彩的歌！',
  ['Snow puffin','雪海鸚',10.62,17.3,'Spot my orange beak and matching feet.','看看我的橙色嘴巴和腳掌。','bird','6.1.10','..6666../.66ww66./.6kwwk6./.6w11w6./66wwww66/6wwwwww6/.6wwww6./.11..11.'],
  ['Frost fox','霜尾狐',16.62,9.34,'A pair of blue ears above the snow.','雪上有兩隻藍耳朵。','fox','10.5.6','5......5/55....55/5w5555w5/wwwwwwww/w6kwwk6w/.ww66ww./..wwww../...66...'],
  ['Pebble seal','卵石海豹',29.57,12.73,'My whiskers leave little lines in the snow.','鬍鬚在雪地上畫出短短的線。','seal','5.10.7','..5555../.555555./5w5555w5/55k55k55/85wkkw58/5wwwwww5/.5wwww5./..5555..']],
 ['roofwalk','Swallow Rooftops','燕子屋頂',
  'Follow the bunting to the lantern makers on the roof.','沿彩旗去屋頂找花燈師傅。','The rooftop parade can begin!','屋頂巡遊開始了！',
  ['Drum sparrow','鼓鼓雀',8.7,18.4,'Find my white bib and cinnamon cap.','找出我的白領巾和肉桂色帽子。','bird','9.10.1','..9999../.911119./99k11k99/91922919/99wwww99/9wwwwww9/.9wwww9./..1..1..'],
  ['Paper carp','紙錦鯉',22.83,12.3,'The tips of my tail are gold.','我的尾巴末端是金色的。','fish','0.2.10','....11../...001.2/.0000002/0wk00w00/0wwwwwww/.0www002/....01.2/....1...'],
  ['Silk swallow','絲尾燕',30.54,9.64,'Watch my long forked tail.','看看我分叉的長尾巴。','bird','6.0.10','.66..66./6w6666w6/66k66k66/.6w00w6./..6ww6../..6666../.66..66./.6....6.']],
 ['shoals','Turtle Shoals','海龜淺灘',
  'Search the tide pools beside the coral arch.','在珊瑚拱門旁的潮池尋寶。','The coral nursery is in bloom!','珊瑚苗圃開花了！',
  ['Hermit crab','寄居蟹',10.28,10.76,'My spiral house comes everywhere with me.','走到哪裏我都帶着螺旋小屋。','crab','0.1.2','..1111../.122221./.121121./.122121./0w0000w0/0k0000k0/.000000./.0.00.0.'],
  ['Baby turtle','小海龜',20.11,17.28,'My flippers make little fans in the sand.','我用鰭足在沙上畫出小扇子。','turtle','3.4.2','...33.../..3kk3../3.4334.3/33422433/.432234./.443344./3.4444.3/.3.33.3.'],
  ['Star ray','星斑魟魚',31.48,12.55,'A golden star sits between my fins.','我的雙鰭間有一顆金星。','ray','6.5.2','...55.../..5665../.56kk65./56622665/.622226./..6226../....6.../.....6..']],
 ['viaduct','Autumn Viaduct','紅楓高架橋',
  'Find the passengers waiting for the hillside tram.','找出等候山坡電車的乘客。','The valley line is open again!','山谷鐵路又通車了！',
  ['Maple fawn','楓葉幼鹿',9.05,11.5,'Three pale spots shine on my forehead.','額頭上有三點淺色斑紋。','fawn','9.1.10','9.9..9.9/.9....9./.91ww19./99111199/.1w1w11./.1k11k1./.11kk11./..1ww1..'],
  ['Cedar chipmunk','杉樹花栗鼠',19.7,10.83,'A stripe leads from my nose to my ears.','鼻子到耳朵之間有一道條紋。','mouse','1.9.2','.19..91./.111111./.191191./91199119/91k11k19/91wkkw19/.1wwww1./..9119..'],
  ['Chestnut owl','栗子梟',31.38,17.61,'The two rings around my eyes touch.','兩個眼圈碰在一起。','owl','9.2.10','9......9/99....99/92299229/2ww22ww2/2kk22kk2/92211229/.99ww99./..9999..']],
 ['beehill','Honeycomb Hill','蜂巢小丘',
  'Visit the cake garden to find the missing picnic guests.','到蛋糕花園找遲到的野餐夥伴。','The sugar mill is turning!','糖果風車轉起來了！',
  ['Pudding bee','布甸蜂',8.82,14.39,'My jumper has two dark stripes.','我的毛衣上有兩道深色條紋。','bee','2.9.5','.5....5./55.22.55/.522225./.2k22k2./.999999./.222222./..9999../...22...'],
  ['Cherry snail','櫻桃蝸牛',22.42,16.81,'I carry a pink swirl on my back.','我背着粉紅色的漩渦。','snail','8.0.10','....888./...80008/2.280808/.2.80008/.2.88888/.1w11111/..11111./........'],
  ['Biscuit bunny','曲奇兔',30.12,9.19,'My ears stand like two tall biscuits.','耳朵像兩塊豎起的餅乾。','bunny','10.1.8','.ww..ww./.w1..1w./.w1..1w./.wwwwww./wwkwwkww/w8w88w8w/.wwwwww./..1111..']],
 ['baths','Steam Falls','煙霞瀑布',
  'Find the little bathers hiding in the rising mist.','在上升的霧氣中尋找泡湯的小客人。','Fresh water fills the bamboo fountain!','竹筒注滿了泉水！',
  ['Tea frog','茶葉蛙',8.13,17.53,'An orange stripe runs across my belly.','肚子上有一條橙色橫紋。','frog','4.3.1','.33..33./3wk33kw3/33444433/.344443./.411114./44wwww44/3.4ww4.3/..3..3..'],
  ['Pond skater','水黽',16.39,11.1,'My feet draw rings on the pond.','我的腳在水上畫圈圈。','beetle','6.4.2','6......6/.6.44.6./..4kk4../66.44.66/..4224../.6.44.6./6..44..6/...44...'],
  ['Spa capybara','湯池水豚',30.4,12.24,'Look for the orange balanced on my head.','找找我頭上穩穩放着的橙。','capy','9.1.3','....3.../...11.../..1111../.999999./91k11k19/.11ww11./.1wkkw1./..1111..']],
 ['dynamo','Dynamo Docks','閃電船塢',
  'The dock generator needs three tiny mechanics.','船塢的發電機需要三位小技師。','The harbour lights are back on!','海港的燈光又亮了！',
  ['Copper beetle','銅甲蟲',10.24,15.9,'Find a pair of bright copper pincers.','找出一對閃亮的銅鉗。','beetle','1.6.5','1.1..1.1/.1....1./.6k66k6./5.1111.5/.116611./51166115/.116611./..1111..'],
  ['Battery eel','電池鰻',21.77,10.25,'My tail bends like a lightning bolt.','我的尾巴像一道閃電。','eel','5.6.2','..5555../.5k55k5./.555555./...66.../..62..../.622226./.....26./....66..'],
  ['Signal bat','訊號蝠',30.75,18.25,'My ears pick up every little ping.','我的耳朵聽得見微小的叮噹聲。','bat','7.5.8','..7..7../..7557../7.5kk5.7/77588577/77755777/7.7777.7/...77.../........']],
 ['starlake','Star Mirror Lake','星鏡湖',
  'Three dreamers are watching the sky from the clouds.','三位小夢想家在雲端觀星。','The constellation is complete!','星座連起來了！',
  ['Moon hare','月兔',8.71,12.98,'A crescent rests between my ears.','兩耳之間有一彎月牙。','bunny','7.10.2','.7....7./.7w..w7./.7w22w7./.777277./77k77k77/7w7227w7/.7wwww7./..7777..'],
  ['Lullaby moth','晚安蛾',19.08,16.3,'My wings are dotted like the night sky.','翅膀上有夜空般的小光點。','moth','7.8.2','7.2..2.7/772..277/7w7887w7/.778877./..7887../.727727./.77..77./.8....8.'],
  ['Comet owl','彗星梟',28.8,9.33,'I wear a star on my brow.','眉心有一顆星星。','owl','6.7.2','6..22..6/66222266/.662266./6ww66ww6/6kk66kk6/6ww11ww6/.66ww66./..6ww6..']],
 ['firepit','Cinder Crater','炭火山口',
  'Help the forge master call back three warm friends.','幫鍛造師找回三位暖暖的朋友。','The little volcano is glowing again!','小火山重新發光了！',
  ['Flame newt','火焰蠑螈',10.16,9.83,'Gold dots line my long red back.','紅色長背上有一排金點。','newt','0.1.2','.0....0./00k00k00/.001100./..0220../01022010/..0110../...00.../....00..'],
  ['Coal bat','煤炭蝠',17.49,15.92,'Two fiery eyes above charcoal wings.','炭黑色的翅膀上有一雙火眼。','bat','7.0.1','..7..7../7.7007.7/77711777/7k7007k7/..7777../..0770../..1..1../........'],
  ['Ember wyrm','餘燼龍',30.73,13.35,'My horns curl above a golden nose.','彎彎的角在金色鼻子上方。','wyrm','0.9.2','2.1..1.2/.222222./.900009./00k00k00/90022009/.021120./.0wwww0./..0000..']]
].map(([id,en,zh,task,goal,final,ending,...entries],index)=>{
 const d=index+6
 const notes=entries.map(([en,zh,x,z,hint,clue,shape,inks,rows],i)=>({
  id:id+'-'+i,d,i,en,zh,x,z,hint,clue,shape,inks:inks.split('.').map(j=>+j),rows
 }))
 return {id,d,en,zh,task,goal,final,ending,notes,index}
})
const trailBook=Object.fromEntries(fieldPaths.map(p=>[p.id,p]))
const lensNotes=Object.fromEntries(fieldPaths.flatMap(p=>p.notes.map(n=>[n.id,n])))
const outdoor=id=>typeof id==='string'&&Object.hasOwn(trailBook,id)?trailBook[id]:null
const currentField=()=>outdoor(S.room)
const observed=n=>!!S.sightings?.includes(n.id)
const fieldCount=p=>p.notes.filter(observed).length
const fieldPixels=n=>Array.from(n.rows.replaceAll('/',''),x=>x==='k'||x==='.'?11:x==='w'?10:+x)
function fieldStamp(n,sz=54){
 const tiles=fieldPixels(n)
 return '<svg aria-hidden="true" width="'+sz+'" height="'+sz+'" viewBox="0 0 10 10" shape-rendering="crispEdges"><rect width="10" height="10" rx="1" fill="#253457"/>'+tiles.map((v,i)=>v===11?'':'<rect x="'+(1+i%8)+'" y="'+(1+(i>>3))+'" width="1" height="1" fill="'+studioPalette[v]+'"/>').join('')+'</svg>'
}

// The path sign stands on the shore opposite the inter-island crossing.
function fieldSign(p){
 const odd=p.d%2
 return {id:p.id,x:odd?37.69:2.31,z:17,front:[odd?36.33:3.67,17]}
}
function enterField(p,after){
 if(travelTimer||activeRide||patrol.active())return
 if(S.d!==p.d)return travel(p.d,()=>enterField(p,after))
 if(S.room!==p.id){
  stop();Object.assign(S,{room:p.id,x:20,z:22.88,theta:Math.PI})
  if(!save())return
 }
 closePanel()
 if(after)after()
}
function leaveField(outside=false){
 const p=currentField()
 if(!p)return
 if(p.float&&outside!==true){
  stop();Object.assign(S,{room:fieldPaths[p.index].id,x:p.gate,z:8.8,theta:0})
  if(save())closePanel()
  return
 }
 const [x,z]=fieldSign(p).front
 stop();Object.assign(S,{room:'',x,z,theta:S.d%2?-1.57:1.57})
 if(save())closePanel()
}
function fieldEntry(p){
 if(S.room===p.id)return closePanel()
 travel(p.d,()=>walkTo(p.id))
}
function fieldObstacles(p){
 if(p.float)return festivalBlock(p)
 // x, z, width, depth, surface. Water bands always leave a walkable bridge.
 const parts=[
  [[14.44,10,2.3,8,'water'],[14.44,21.81,2.3,7,'water'],[27.41,8.94,4.24,3,'fungi'],[7.56,20.98,3.38,2.4,'log']],
  [[23.9,10.6,5,4.68,'ice'],[7.51,9.65,4.42,3.2,'ice'],[30.7,21.92,3.34,2.52,'ice']],
  [[14,9.12,5.32,3.8,'vent'],[29.76,18.93,3.63,3.84,'drum'],[6.28,13.13,2.43,2.82,'drum']],
  [[15.27,17.9,4.64,3.57,'pool'],[25.91,10.28,3.2,4.39,'pool'],[31.86,21.52,4.21,2.85,'shell']],
  [[9,20.02,6.72,2.6,'log'],[25.39,10.08,2.49,5.8,'log'],[32.04,8.89,4.37,3.13,'log']],
  [[16.2,10.13,5.67,3.72,'sweets'],[10.67,21.11,3.78,2.15,'sweets'],[29.36,18.8,4.21,3.12,'sweets']],
  [[24.72,10.28,2.42,7.7,'water'],[24.72,21.9,2.42,7,'water'],[9.49,9.88,6.47,4.67,'pool'],[30,20.73,5.27,3.76,'pool']],
  [[15.07,16.2,2.24,5.68,'coil'],[28.35,8.65,4.85,3,'coil'],[8,9.16,4.04,3.18,'coil']],
  [[13.36,8.91,3.96,3.65,'cloud'],[28.85,18.75,6.5,3.82,'cloud'],[9.72,21.07,3.52,2.62,'cloud']],
  [[24.13,9.74,2.61,8.78,'lava'],[24.13,21.9,2.61,7,'lava'],[9.19,19.47,5.38,3.52,'ore'],[33.39,9.12,3.08,3.31,'ore']]
 ][p.index]
 return parts.map(([x,z,w,d,material])=>({x,z,w,d,material}))
}
function fieldAnimals(p){
 return p.notes.map(n=>({id:n.id,x:n.x,z:n.z,d:1.41,w:1.84,front:[n.x,n.z+1.94]}))
}
function cameraGlyph(size=30,done=false){
 return '<svg aria-hidden="true" viewBox="0 0 36 36" width="'+size+'" height="'+size+'"><g stroke="#583438" stroke-width="2.1" stroke-linejoin="round"><path fill="'+(done?'#a4f3bb':'#fff2a2')+'" d="M5 10h6l3-4h8l3 4h6q2 0 2 3v14q0 3-3 3H6q-3 0-3-3V13q0-3 2-3z"/><circle cx="18" cy="19.5" r="8" fill="#294865"/><circle cx="18" cy="19.5" r="5" fill="#51c8d1" stroke="none"/></g><circle cx="16.2" cy="17.2" r="2" fill="white"/><rect x="26" y="12" width="4" height="3" rx="1" fill="#ee612f"/>'+(done?'<path fill="none" stroke="#215841" stroke-linecap="round" stroke-width="3" d="M23 28l3 3 7-9"/>':'')+'</svg>'
}
function fieldMarkers(pin,p){
 if(p.float)return festival.markers(pin,p)
 const yard=yardAt(p.d)
 pin(festivalGate(yard),icon('star',22)+' '+t('Floats','花車')+' '+floatCount(yard)+'/5',who(yard)+' · '+floatTitle(yard),'fieldMark floatGate',3.69,()=>enterField(yard))
 for(const o of fieldAnimals(p)){
  const n=lensNotes[o.id]
  pin(o,cameraGlyph(33,observed(n)),who(n)+' · '+t('Look closer','仔細看'),'fieldMark',2.504,()=>fieldFind(n))
 }
 pin({id:'exit',x:20,z:25.03,front:[20,24.47]},'↓ '+t('Town','城鎮'),districtName(p.d),'exit',.31,leaveField)
}
function trailTicket(p){
 return '<button id="trailTicket"><span>'+cameraGlyph(44,fieldCount(p)===3)+'</span><span><b>'+who(p)+'</b><small>'+t(p.task,p.goal)+'</small></span><b>'+fieldCount(p)+'/3　›</b></button>'
}
const journalName=()=>t('Field journal','野外手記')
function findTrailClue(p,i){
 const go=()=>walkTo(p.notes[i].id)
 if(S.room===p.id)return go()
 enterField(p,go)
}
function fieldJournal(d=S.d>5?S.d:6){
 const p=fieldPaths[d-6],w=beyond(d),done=fieldCount(p)
 const pages=farLands.map(v=>'<option value="'+v.d+'" '+(v.d===d?'selected':'')+'>'+who(v)+' · '+fieldCount(fieldPaths[v.d-6])+'/3</option>').join('')
 const h='<section class="fieldBook"><div class="fieldTabs"><button id="fieldBack" aria-label="'+t('Previous trail','上一條小徑')+'">‹</button><select aria-label="'+t('Island','島嶼')+'" id="fieldPick">'+pages+'</select><button id="fieldNext" aria-label="'+t('Next trail','下一條小徑')+'">›</button></div>'+
 '<div class="fieldHeader" style="--tint:'+w.floor+'">'+cameraGlyph(48,done===3)+'<div><b>'+who(p)+'</b><div>'+t(...(done===3?[p.final,p.ending]:[p.task,p.goal]))+'</div></div></div>'+
 '<div class="fieldSlots">'+p.notes.map(n=>'<button data-note="'+n.i+'" '+(observed(n)?'class="seen"':'')+'>'+fieldStamp(n,72)+'<span>'+who(n)+'</span><small>'+(observed(n)?(windowGuests.close(n)?'♥ ':'✓ ')+t('Sketch','圖案'):t('Find me','找找我'))+'</small></button>').join('')+'</div><p class="note">'+t('Follow a camera to sketch a creature. Take any sketch to your studio to make a new pattern.','跟着相機找小動物，把圖案帶到創作室設計花紋。')+'</p></section>'
 panel(journalName()+' · '+(S.sightings?.length||0)+'/30',h+roleLink(d,4),[
  [t('Bag','背包'),bag],[t('World map','世界地圖'),()=>worldChart(d)],[fairTitle(),()=>festival.guide(yardAt(d))],[t('Visit trail','去小徑'),()=>fieldEntry(p),'primary']
 ],()=>fieldJournal(d))
 $('roleSpot').onclick=()=>islandRack(d,4)
 $('fieldPick').onchange=e=>fieldJournal(+e.target.value)
 $('fieldBack').onclick=()=>fieldJournal(6+(d-6+9)%10)
 $('fieldNext').onclick=()=>fieldJournal(6+(d-6+1)%10)
 for(const b of $('body').querySelectorAll('[data-note]')){
  const n=p.notes[+b.dataset.note]
  b.onclick=()=>observed(n)?showFieldPrint(n):findTrailClue(p,n.i)
 }
}
function showFieldPrint(n,completed=false,reward=0){
 if(!observed(n))return
 const p=fieldPaths[n.d-6],last=fieldCount(p)===3
 const html='<div class="fieldHeader" style="--tint:'+beyond(n.d).floor+'">'+fieldStamp(n,103)+'<div><b>'+who(n)+'</b><div>'+t(n.hint,n.clue)+'</div><small>'+who(p)+' · '+fieldCount(p)+'/3</small></div></div>'+
  (completed&&last?'<p class="fieldSuccess">✦ '+t(p.final,p.ending)+'</p>':'')+
  '<div class="note">'+t('The sketch is yours. Make a shirt, a cushion or a roof in the studio.','收到新圖案！在設計室製作上衣、抱枕或屋頂吧。')+'</div>'
 const back=()=>showFieldPrint(n,completed,reward)
 panel(completed?t('Sketch saved','已收錄圖案')+(reward?' · +'+reward+' XP':''):journalName(),html,[
  [journalName(),()=>fieldJournal(n.d)],[t('Use in studio','到創作室'),()=>fieldToStudio(n,back)],
  [t('Meet in town','到樹下見面'),()=>windowGuests.returnTo(n),'treeVisit'],
  [completed?t('Keep exploring','繼續探索'):t('Visit again','再去看看'),completed?closePanel:()=>findTrailClue(p,n.i),'primary']
 ],back)
}
function fieldFind(n,help=false,miss=-1){
 const p=currentField()
 if(!p||p.d!==n.d)return
 const options=p.notes.slice(),r=(p.index*2+1+n.i)%3
 if((n.i+p.index)%2)options.reverse()
 options.push(...options.splice(0,r))
 const title=who(p)+' · '+fieldCount(p)+'/3',refreshPanel=()=>fieldFind(n,help,miss)
 const h='<section class="lensScreen"><div class="fieldCamera"><canvas width="652" height="338" id="fieldFocus" role="img" aria-label="'+who(n)+' · '+t(n.hint,n.clue)+'"></canvas><i></i><b>'+cameraGlyph(26)+' '+String(p.index*3+n.i+1).padStart(2,'0')+'/30</b></div>'+
  '<div class="lensClue" role="status">'+(miss>=0?t('Look again. ','再看看。'):'')+t(n.hint,n.clue)+(help?' <b>→ '+who(n)+'</b>':'')+'</div>'+
  '<div class="fieldSlots">'+options.map(o=>'<button data-sketch="'+o.i+'" class="'+(help&&o===n?'guide':miss===o.i?'wrong':'')+'">'+fieldStamp(o,58)+who(o)+'</button>').join('')+'</div></section>'
 panel(title,h,[[journalName(),()=>fieldJournal(n.d)],[t('Show me','提示'),()=>fieldFind(n,true,miss)]],refreshPanel)
 const canvas=$('fieldFocus'),event=town.ticket('field:'+n.id)
 world.backdrop(canvas,n)
 for(const b of $('body').querySelectorAll('[data-sketch]'))b.onclick=()=>{
  if(!modal.open||canvas!==$('fieldFocus')||currentField()!==p)return
  if(+b.dataset.sketch!==n.i)return fieldFind(n,help,+b.dataset.sketch)
  const first=!observed(n)
  if(!town.round(event,first,()=>{if(first)(S.sightings??=[]).push(n.id)}))return
  sfx('got')
  showFieldPrint(n,true,first?10:3)
 }
}
