// The mail fleet. Unlike a flight, the boat calls at a fixed neighbour.
// Visit the right-hand harbour boat or the boarding desk to start a run.
// Each hull and its cargo is shared by the sea, pilot chart and pixel view.
const mailLine=[6,8,10,12,14,7,9,11,13,15]
const boatRoute=d=>mailLine[(mailLine.indexOf(d)+1)%mailLine.length]
const boatNames=[
 ['Leaf rescue','綠葉救援號','An otter needs fresh bandages.','小水獺需要乾淨的繃帶。'],
 ['Penguin scout','企鵝探路號','Take two penguins to swimming school.','帶兩隻小企鵝去游泳學校。'],
 ['Carp lantern','錦鯉花燈號','Bring lanterns for the station parade.','把花燈送到車站，準備巡遊。'],
 ['Bubble sub','泡泡潛艇','Find three lost pearls for the cake shop.','找回蛋糕店的三顆珍珠。'],
 ['Maple steamer','楓葉蒸汽號','Deliver the last train tickets before the picnic.','野餐前送出最後幾張車票。'],
 ['Berry float','草莓雪糕號','Keep the ice cream cool for the harbour party.','為港口派對的雪糕保冷。'],
 ['Bamboo cradle','竹排搖籃號','Carry a basket of bamboo shoots to the moon.','把一籃竹筍送上月亮。'],
 ['Spark plug','電光號','Bring three new lamps to the castle.','把三盞新燈送到城堡。'],
 ['Moon swan','月光天鵝號','Take a little star to the ice grotto.','把小星星送到冰洞。'],
 ['Pepper dragon','辣椒龍號','Carry warm blankets to the forest hospital.','把暖暖的毛毯送去森林醫院。']
]
function mailBoat(k,w,awarded=false){
 const {orb,box,cir,part,wire,at}=k,{d,deep,bright,roof}=w
 const dark='#432b47',milk='#fff9db',blue='#52dce9',red='#f8483d',tan='#a65a2e',gold='#ffb52e',green='#319958'
 const body=['#22a378','#478fca','#fa4146',gold,'#1b714f','#ed528a','#7ba934','#423c81','#9790ee','#ec472d'][d-6]
 const pop=(x,y,z,size,col=gold)=>orb(col,x,y,z,size,size,size)
 const roundel=(x,y,z,size,col)=>cir(col,x,y,z,size,.09,size,Math.PI/2)
 const window=(x,y,z,s=.52)=>{
  roundel(x,y,z,s,dark);roundel(x,y,z+.058,s*.77,blue)
  pop(x-.084,y+.064,z+.116,.093,milk)
 }
 const eye=(x,y,z)=>{
  orb(dark,x,y,z,.151,.201,.114);pop(x-.022,y+.043,z+.051,.056,milk)
 }
 const pennant=(x,y,z,c)=>{
  cir(tan,x,y+.73,z,.088,1.54,.088);pop(x,y+1.52,z,.174,gold)
  for(let i=0;i<4;i++)box(i===1?milk:c,x+.116+i*.189,y+1.163,z,.203,.49-i*.093,.08)
 }
 if(awarded){
  cir(dark,2.093,1.623,-.671,.097,2.717,.097)
  for(let i=0;i<5;i++)box(gold,2.215+i*.166,2.429,-.677,.193,.834-i*.151,.104)
  box(red,2.411,2.452,-.604,.299,.299,.06,0,0,Math.PI/4)
  pop(2.093,2.963,-.671,.244,milk)
 }
 const log=(x,y,z)=>cir(tan,x,y,z,.36,1.86,.36,Math.PI/2)
 const sides=[-1,1]
 // The bow points left, the passenger side faces the player.
 part('t',body,0,-.084,0,5.967,1.006,2.209,Math.PI)
 cir(milk,0,.329,0,5.998,.174,2.24)
 cir(d===12?green:'#de9551',0,.409,0,5.721,.103,2.037)
 for(const side of sides){
  orb(body,side*2.366,.218,0,1.64,.673,1.282,0,0,side*.4)
  orb(milk,side*2.389,.467,0,1.69,.147,1.202,0,0,side*.368)
  for(const j of [0,1,2])box(milk,side*(2.47+j*.26),-.352,.79-j*.18,.399,.061,.131)
  if(d!==12)wire(side*2.612,.163,.626,0,.078,1.091,.115,gold)
 }
 for(let i=0;i<3;i++)roundel(-.377+i*.372,-.121,1.12,.14,milk)
 const cabin=(x,w,c,h=1.161)=>{
  box(milk,x,.46+h/2,0,w,h,1.472)
  box(c,x,.53+h,0,w+.368,.204,1.732)
  for(const side of sides)window(x+side*w*.228,.46+h*.5,.769,.552)
 }
 if(d===6){
  cabin(-.33,2.72,green)
  box(red,-.33,1.766,0,.884,.124,1.361);box(red,-.33,1.767,0,1.661,.131,.654)
  for(const x of [-1.782,1.116]){
   box(milk,x,1.09,.761,.716,.709,.126)
   box(red,x,1.096,.84,.181,.577,.072);box(red,x,1.093,.844,.566,.18,.071)
  }
  cir(dark,-1.433,1.749,0,.461,.206,.461);orb(red,-1.43,1.937,0,.423,.416,.423);pop(-1.506,2.02,.157,.115,milk)
  for(const side of sides)orb(green,1.827+side*.32,1.017,0,.391,1.35,.444,0,0,-side*.628)
  pennant(.762,1.679,-.65,green)
 }else if(d===7){
  // An icebreaker with two bundled passengers and a blue ice plough.
  for(let i=-1;i<=1;i++)box(i?'#76cbf4':milk,-2.704-Math.cos(i)*.318,.182,i*.641,.215,1.277,.844,0,-i*.531,-.31)
  for(const j of sides)at(j*.883,.473,0,()=>{
   orb(deep,0,.781,0,1.539,1.706,1.339);orb(milk,0,.634,.377,1.186,1.31,.768)
   for(const s of sides){
    orb(deep,.732*s,.784,0,.425,1.224,.532,0,0,s*.53)
    orb(gold,.288*s,.054,.489,.528,.273,.673)
   }
   cir(j>0?bright:red,0,1.027,0,1.559,.281,1.362)
   orb(deep,0,1.501,0,1.552,1.337,1.477)
   for(const s of sides){orb(milk,.263*s,1.429,.491,.804,.844,.531);eye(.331*s,1.464,.768)}
   orb(gold,0,1.287,.796,.418,.249,.343)
   orb(j>0?bright:red,0,2.033,0,1.311,.684,1.163);pop(0,2.403,0,.329,milk)
  },0,0,0,j>0?.847:1)
  pennant(1.9,.618,0,bright)
 }else if(d===8){
  // An arched row of festival lanterns.
  for(const s of sides)for(let i=0;i<4;i++){
   const x=(i+.5)*s*.511
   wire(x,.576,.846,x+.44,-.398,1.39,.089,tan)
   orb(gold,x+.433,-.318,1.316,.271,.74,.105,.223,0,.48)
  }
  for(let i=0;i<5;i++){
   const x=i*.829-1.658,h=2.416+(i-2)**2*.134
   if(i%4===0)cir(tan,x,h/2,0,.12,h,.12)
   if(i!==4)wire(x,h,0,x+.829,2.416+(i-1)**2*.134,0,.117,tan)
   wire(x,h,0,x,h-.587,0,.078,gold)
   orb(i%2?gold:red,x,h-.778,0,.787,1.109,.75)
   for(let j=-1;j<=1;j++)cir(i%2?red:gold,x,h-.764+j*.475,0,j?.543:.822,.109,j?.543:.822)
   for(let j=-1;j<=1;j++)wire(x,h-1.167,0,x+j*.129,h-1.614,0,.052,gold)
   pop(x-.127,h-.577,.333,.13,milk)
  }
  orb(red,-2.47,1.068,0,1.318,1.23,1.127);eye(-2.693,1.18,.544)
  orb(gold,-3.068,.934,0,.379,.59,.745)
  for(const j of sides)orb(gold,2.59,1.15,j*.401,1.224,.333,.849,0,0,.836)
 }else if(d===9){
  orb(gold,-.418,.933,0,4.897,2.436,1.932)
  for(let i=-1;i<=1;i++)window(-.59+i*.986,1.06,.951-i*i*.115,.817)
  cir(body,.14,2.123,0,.883,.68,.883)
  cir(green,.138,2.61,0,.253,.631,.253)
  cir(green,-.157,2.912,0,.259,.822,.263,0,0,Math.PI/2)
  cir(red,-.5,2.914,0,.447,.217,.448,0,0,Math.PI/2)
  for(const s of sides){
   orb('#ff6947',2.037,.958+s*.334,0,1.137,.414,.277,0,0,s*.884)
   orb('#ff6947',2.48,.89+s*.507,0,.312,1.161,.304,0,0,-.326)
  }
  pop(2.471,.885,0,.411,dark)
  for(let i=0;i<3;i++)pop(2.808+i*.238,1.397+i*.47,.083,.271-i*.047,blue)
 }else if(d===10){
  cabin(-.723,2.228,red,1.341)
  for(const i of [-1.329,-.543]){
   cir(dark,i,2.352,0,.365,1.216,.385)
   cir(red,i,2.918,0,.517,.29,.494)
   cir(gold,i,2.747,0,.409,.157,.411)
   pop(i,3.253,0,.31,milk);pop(i+.231,3.537,0,.427,milk)
  }
  roundel(1.195,.658,1.011,2.24,dark)
  roundel(1.195,.658,1.094,1.977,red)
  for(let i=0;i<6;i++)box(gold,1.195,.658,1.152,.149,1.922,.093,0,0,i*Math.PI/6)
  roundel(1.195,.658,1.213,.471,milk)
  pennant(2.165,.678,0,red)
 }
 else if(d===11){
  cabin(.084,3.49,red,.846)
  for(let i=-2;i<=2;i++){
   box(i%2?milk:'#f897b6',.039+i*.698,1.49,0,.716,.216,1.912)
   orb(i%2?milk:'#f897b6',.039+i*.698,1.352,.846,.718,.474,.395)
  }
  for(let i=-1;i<=1;i++){
   const h=i?1.789:2.322
   orb(i?i<0?'#91ecd0':'#f9d64b':'#ec6390',i*.81,h,0,1.387,1.444,1.231)
   for(let j=-1;j<=1;j++)box(j?milk:tan,i*.809+j*.27,h+.357-j*j*.08,.509,.19,.08,.104,0,0,i+j+.51)
  }
  orb(red,.11,3.119,0,.591,.586,.53)
  orb(green,.413,3.411,0,.647,.233,.274,0,0,.619)
  pop(-.038,3.231,.209,.114,milk)
  for (let i=0;i<4;i++)roundel(-1.26+i*.841,.261,1.06,.211,i%2?red:milk)
 }else if(d===12){
  // A rocking bamboo litter carrying an awake cub and its lunch.
  for(let i=-6;i<=6;i++){
   log(i*.398,.551,0)
   pop(i*.398,.541,.921,.351,i%2?green:'#8db546')
   roundel(i*.398,.551,1.066,.182,gold)
  }
  for(let i=0;i<5;i++)box(i%2?'#69b743':'#9ecd54',1.36,.946+i*.24,0,1.367,.255,.967)
  for(let i of [.934,1.713])box(gold,i,1.477,0,.112,1.333,1.02)
  for(let i=0;i<7;i++)orb(green,1.257+.527*Math.cos(i),2.275+.24*Math.sin(i),.208*Math.sin(i),.363,1.413,.387,0,0,Math.cos(i))
  orb(milk,-.892,1.329,0,1.431,1.653,1.137)
  orb(milk,-.892,2.257,0,1.994,1.754,1.559)
  for(const s of sides){
   pop(-.894+s*.793,2.855,0,.712,dark)
   orb(dark,-.894+s*.424,2.278,.677,.498,.672,.201,0,0,s*.42)
   pop(-.894+s*.367,2.298,.762,.123,milk)
   orb(dark,-.894+s*.58,1.422,.219,.491,.931,.429,0,0,s*.639)
  }
  orb(dark,-.892,2.034,.816,.221,.181,.093)
  cir(green,-.892,1.612,0,1.342,.276,1.242)
  wire(-2.389,.332,.828,-1.127,2.121,1.024,.117,'#b5e339')
 }else if(d===13){
  box('#ff619f',0,.483,0,4.044,.258,1.419)
  box(blue,-.247,1.275,0,2.418,1.897,1.474)
  box('#242651',-.252,1.262,.083,2.182,1.542,1.562)
  for(const s of sides){
   box(blue,-.249+s*.545,1.386,.907,.234,.537,.157)
   box('#ff77ad',-.249+s*.846,1.059,.905,.336,.124,.13)
   box(s>0?red:gold,-.244+s*1.327,1.317,0,.23,.973,.981)
   box(blue,.014+s*2.11,.674,.163,.413,.633,1.173,0,0,s*.533)
  }
  box('#5ee8b7',-.25,.989,.881,.617,.1,.126)
  wire(-.249,2.073,0,-.012,2.964,0,.107,dark);pop(-.008,2.964,0,.529,'#ff4082')
  for(let i=0;i<6;i++)box(i%2?blue:'#f949ab',-1.345+i*.544,.187,1.041,.317,.297,.071,0,0,-.543)
 }else if(d===14){
  // The crescent neck curves round the lantern, with a folded silver wing.
  orb(milk,.11,.894,0,4.649,1.641,1.793)
  for(let i=0;i<=7;i++){
   const a=-1.348+i*.394
   pop(-1.231-.956*Math.cos(a),1.729+.937*Math.sin(a),0,.676,milk)
  }
  orb(milk,-1.741,2.733,0,1.51,1.213,1.125);eye(-1.852,2.785,.539)
  orb(gold,-2.576,2.658,.036,.804,.392,.631)
  for(let i=-1;i<=1;i++)part('p',gold,-1.65+i*.282,3.456,0,.391,.751,.457,0,0,-i*.226)
  for(let i=0;i<4;i++)orb(i%2?milk:'#e7e1ff',.559+i*.391,1.023+i*.151,.798-i*.113,2.401,.679,.41,0,0,.183+i*.119)
  for(let j=0;j<2;j++)box(gold,.458,2.454,0,.427,2.202,.722,0,0,j*Math.PI/2+.18)
  box('#fff591',.46,2.457,.328,.97,.97,.345,0,0,Math.PI/4+.18)
 }else{
  cabin(.39,2.52,'#b53444')
  for(let x=0;x<6;x++)part('p',gold,-.678+x*.517,1.948+.12*Math.cos(x),0,.513,.963,.48,0,0,-.403)
  orb('#dc353a',-1.892,1.522,0,1.916,1.827,1.591)
  for(const s of sides){
   part('p',gold,-1.632,2.632,s*.409,.518,1.419,.551,s*.216,0,-.47)
   orb('#ff7837',-1.181,2.096,s*.377,1.22,.439,.542,0,0,.52)
   orb(milk,-2.166,1.704,s*.724,.55,.724,.28)
   eye(-2.226,1.733,s*.876)
   part('p',milk,-2.335,.88,s*.567,.272,.519,.23,Math.PI)
  }
  orb('#ffaf4a',-2.546,1.398,0,1.253,.797,1.342)
  pop(-2.838,1.686,.343,.181,dark)
  for(let j=0;j<3;j++)orb(j===1?red:gold,2.149+j*.216,1.229-j*.196,.186,1.54,.49,.334,0,0,1.052-j*.124)
 }
}
// A small local raster is large enough for the chart. The pixel world uses
// the identical silhouette at a lower scale with nearest-neighbour sampling.
function boatPicture(w,turn=.254,awarded=false){
 const c=document.createElement('canvas')
 c.width=c.height=144
 portPixels(c.getContext('2d'),null,null,72,123,{boat:w,rad:turn,awarded})
 return c
}

// Read a five-row pilot chart. The single arrow is a one-tile current.
// The same move function drives touch, two pads, keys and the next-step hint.
const pilotCharts=[
 ['..1.#..','.#..#3.','S..#..E','.#..2#.','...#...'],
 ['S.#..1.','..>..#.','2#.#..E','..#3.#.','.......'],
 ['.2#..#E','..#3...','.#..##.','.>.#..1','S..#...'],
 ['..1..#E','.#.#...','..v#.2.','S#...#.','..3#...'],
 ['....2..','1..>..#','##.##.3','E..#.S.','..#....'],
 ['S.#..3.','..v##..','.#...#2','..#.1..','..#..#E'],
 ['..2#.E.','.#.#..#','S..>..1','#.##.#.','...3...'],
 ['.3..1..','##.#.##','E..#..S','.#.v.#.','..2....'],
 ['..1.#.S','.#....#','..#.2.<','#3..##.','..#.E..'],
 ['S#...#3','..1#...','#.v.##.','...#..E','....2..']
].map(rows=>rows.join(''))
const currentCodes='<>^v'
const courseMoves=[-1,1,-7,7]
function boatAdvance(chart,at,key){
 const place=(a,i)=>{
  const b=a+courseMoves[i]
  if(i<2&&Math.floor(a/7)!==Math.floor(b/7)||!chart[b]||chart[b]==='#')return a
  return b
 }
 const b=place(at,key),flow=currentCodes.indexOf(chart[b])
 return b!==at&&flow>=0?place(b,flow):b
}
function buoyHint(chart,at,taken){
 const seen=new Set([at]),todo=[[at,-1]]
 for(const [a,first] of todo){
  if(taken.size<3?/[123]/.test(chart[a])&&!taken.has(a):chart[a]==='E')return first
  for(let i=0;i<4;i++){
   const b=boatAdvance(chart,a,i)
   if(!seen.has(b)){seen.add(b);todo.push([b,first===-1?i:first])}
  }
 }
 return -1
}
const seaMail=(()=>{
 const heading=()=>t('Sea mail','海上郵差')
 const count=()=>S.sailings?.length||0
 const visited=w=>!!S.sailings?.includes(w.id)
 const boatName=w=>t(...boatNames[w.d-6].slice(0,2))
 const mission=w=>t(...boatNames[w.d-6].slice(2))
 const arrows=['←','→','↑','↓']
 const dirs=()=>t(['Left','Right','Up','Down'],['左','右','上','下'])
 const flag=()=>'<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><path d="M8 5v28m-5 0h16" stroke="#53304a" stroke-width="4" stroke-linecap="round"/><path d="M10 5q6-4 13 0t13 0v18q-7 5-13 0t-13 0Z" fill="#ffdb54" stroke="#6a343a" stroke-width="2"/><path d="m19 11 3 3 6-6 3 4-9 8-6-6Z" fill="#c3462b"/></svg>'
 function paintShip(el,w,turn=.254){
  const cv=boatPicture(w,turn,visited(w))
  cv.setAttribute('aria-label',boatName(w));cv.setAttribute('role','img');cv.className='mailVessel'
  el.replaceChildren(cv)
 }
 function list(){
  const rows=mailLine.map(d=>{
   const w=beyond(d)
   return '<button data-boat="'+d+'"><span class="fleetFrame"></span><span><b>'+boatName(w)+'</b><small>'+who(w)+' → '+districtName(boatRoute(d))+'</small></span><span>'+(visited(w)?flag():'›')+'</span></button>'
  })
  panel(heading()+' · '+count()+'/10','<section id="fleet"><p>'+t('One loop links all ten islands. Pick a boat to visit its home pier for free. Bring the three mailbags to the flag to earn a golden pennant.','十個島連成一圈。選小船，免費到它的碼頭。收齊三個郵袋，送到終點旗，就能掛起金色小旗。')+'</p><div>'+rows.join('')+'</div></section>',[[t('Bag','背包'),bag],[t('Explore','探索'),closePanel,'primary']],list)
  for(const b of $('fleet').querySelectorAll('[data-boat]')){
   const d=+b.dataset.boat
   paintShip(b.firstChild,beyond(d))
   b.onclick=()=>travel(d,desk)
  }
 }
 // From a room they can look outside first. Only an explicit choice leaves
 // the room. Keyboard, touch and the pier all share the real local route.
 function fromWindow(){
  const w=dayTrip(),here=venue(S.room),owner=S,file=slot
  if(!w||!here)return list()
  const safe=()=>owner===S&&file===slot&&S.room===here.id&&modal.open&&!preferences.open
  const number=stampCount(w),finish=visited(w)
  const hero='<div id="windowBoat" class="ferryHero" style="--foam:'+w.floor+'"></div>'
  let summary=number<3?t('Finish a game to turn its harbour light gold.','玩完一個遊戲，對應的港燈就會亮起金光。'):t('Three golden lights! Come and play again any time.','三盞港燈都亮起了！隨時再來玩。')
  const stops=w.rooms.map(r=>{
   const id=who(r),check=worldClear(r),name=venueLabel(r)
   return '<button data-buoy="'+r.id+'" class="'+(check?'lit':'')+'">'+portSeal(r,42)+'<span><b>'+id+'</b><small>'+name+'</small></span><strong>'+(check?'✓':'›')+'</strong></button>'
  }).join('')
  const h='<section id="mailPier">'+hero+'<b>'+boatName(w)+(finish?' ✓':'')+'</b><p>'+mission(w)+'</p><p class="note">'+who(w)+' → '+districtName(boatRoute(w.d))+'</p></section>'+
   '<section id="windowLights"><p>'+summary+'　'+number+'/3</p>'+stops+'</section>'
  panel(t('Harbour lights','窗外港燈'),h,[
   [who(here),closePanel],[heading(),list],
   [t('Visit the pier','前往碼頭'),()=>{
    if(!safe())return
    travel(w.d,()=>walk({id:'gate',x:20,z:30.5,front:[20,29.2]},desk))
   },'primary']
  ],fromWindow)
  paintShip($('windowBoat'),w)
  for(const b of $('windowLights').querySelectorAll('[data-buoy]'))b.onclick=()=>{
   if(b.isConnected&&safe())visitVenue(venue(b.dataset.buoy),true)
  }
 }
 function byGlass(px,py){
  if(!venue(S.room)||!S.detail)return false
  const {x,z}=windowVessel
  const hit=(u,v,w,h,b,t)=>{
   const [left,low]=world.project(u-w,b,v+1.115),[right,high]=world.project(u+w,h,v-.868)
   const [cx,cy]=[(left+right)*.5,(high+low)*.5]
   return Math.abs(px-cx)<=Math.max(t,(right-left)*.5)&&Math.abs(py-cy)<=Math.max(t,(low-high)*.5)
  }
  if(!hit(x,z,3.441,1.812,-1.548,18)&&!hit(20.67,-.771,1.845,.342,-1.262,17))return false
  fromWindow()
  return true
 }
 function desk(){
  if(venue(S.room))return fromWindow()
  if(!dayTrip()||S.room)return list()
  const w=dayTrip(),dest=boatRoute(w.d)
  const body='<section id="mailPier"><div class="ferryHero" style="--foam:'+w.floor+'"></div>'+
   '<b>'+who(w)+' → '+districtName(dest)+'</b><p>'+mission(w)+'</p><div class="seaSigns">'+
   sign('1',false)+t('Collect 3 bags','收齊三袋')+sign('>',false)+t('Ride the current','順流多走一步')+sign('E',true)+t('Reach the flag','到終點旗')+'</div>'+
   '<p class="note">'+(crew.on?t('P1 steers left and right. P2 steers up and down. Take turns or use the arrows below.','玩家一控制左右，玩家二控制上下。也可一起按下方箭嘴。'):t('Steer with WASD, arrows or the four buttons. To split the controls, join P2 before leaving.','用 WASD、方向鍵或四個按鈕。想合作駕駛，出發前先讓玩家二加入。'))+'</p></section>'
  panel(boatName(w)+(visited(w)?'　✓':''),body,[[heading()+' · '+count()+'/10',list],...(!crew.on?[[t('Join as P2','玩家二加入'),()=>{crew.join();desk()}]]:[]),[t('Set sail','開船'),()=>run(w),'primary']],desk)
  paintShip(document.querySelector('.ferryHero'),w)
 }
 // Tiny hand-drawn icons keep a locked destination, a shoal and a current
 // distinguishable even if all the colours are removed.
 function sign(value,ready){
  const flow=currentCodes.indexOf(value)
  const art=value==='#'?'<path d="M1 32q3-7 17-8t20 8q-13 9-37 0" fill="#a9fff1"/><path d="m5 29 4-14 10-9 9 6 7 17Z" fill="#786281"/><path d="m9 15 10-9 9 6-9 8Z" fill="#ccaf9d"/><path d="m19 20 9-8 7 17H21Z" fill="#594569"/>':
   value==='E'?'<path d="M9 6v27M3 34h17" fill="none"/><path d="M10 5q6-4 13 0t13 0v19q-6 5-13 0t-13 0Z" fill="'+(ready?'#ffe641':'#f8f3e5')+'"/><path d="m16 12 6 6 9-9" fill="none" opacity="'+Number(ready)+'"/>':
   flow>=0?'<path transform="rotate('+[180,0,-90,90][flow]+' 20 20)" d="M3 16h17V7l17 13-17 13v-9H3Z" fill="#edfcff"/>':
   '<path d="M8 15Q1 3 11 6l8 3 9-4q9-3 3 10 15 21-8 21h-9Q-2 34 8 15Z" fill="#ffc147"/><path d="M8 14h23" stroke="#b13529"/><path d="M10 19h20v13H10Zm0 0 10 8 10-8" fill="#fffdf1" stroke="#853537" stroke-width="2"/>'
  return '<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#482d43" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">'+art+'</g></svg>'
 }
 function run(w){
  const chart=pilotCharts[w.d-6],taken=new Set(),dest=boatRoute(w.d),here=slot,owner=S
  let surface,at=chart.indexOf('S'),hint=false,locked=false,news='',facing=0
  const win=()=>{
   if(locked||S.d!==w.d||slot!==here||S.room)return
   locked=true
   stop()
   const first=!visited(w)
   if(!town.round(town.ticket('ferry:'+w.id),first,()=>{
    if(first)(S.sailings??=[]).push(w.id)
    Object.assign(S,{d:dest,x:20,z:edgeZ(dest)-1,theta:0,room:''})
   }))return
   closePanel()
   sfx('got')
   const arrivalNote=()=>{
    const h='<section id="mailPier"><div class="ferryHero" style="--foam:'+w.floor+'"></div><b>'+boatName(w)+'　✓ · +'+(first?10:3)+' XP</b><p>'+t('All three mailbags made it! Your gold pennant flies at ','三袋郵件都送到！金色小旗已掛在')+who(w)+t(' on your boat.','的小船上。')+'</p></section>'
    panel(t('Arrived at ','已抵達')+districtName(dest),h,[[heading()+' · '+count()+'/10',list],[t('Next boat','下一艘'),desk],[t('Explore','探索'),closePanel,'primary']],arrivalNote)
    paintShip(document.querySelector('.ferryHero'),w)
   }
   arrivalNote()
  }
  function move(i){
   if(locked||!modal.open||surface!==$('seaRun')||owner!==S||preferences.open||slot!==here||S.d!==w.d)return
   const old=at,flow=chart[at+courseMoves[i]]
   at=boatAdvance(chart,at,i)
   if(i<=1)facing=i
   news=at===old?'blocked':currentCodes.includes(flow)?'flow':''
   if(/[123]/.test(chart[at])&&!taken.has(at)){
    taken.add(at);sfx('got');news='bag'
   }
   if(chart[at]==='E'){
    if(taken.size===3)return win()
    news='early'
   }
   paint()
  }
  function paint(){
   const board=$('seaRun'),m=$('seaTiles'),ready=taken.size===3
   const msg={
    blocked:t('Shallows! Try another way.','淺水區！試試另一邊。'),
    flow:t('The current carried us.','水流載我們前進。'),
    bag:t('Mailbag aboard!','郵袋上船了！'),
    early:t('Find all three bags first.','先把三個郵袋找齊。')
   }
   const tip=buoyHint(chart,at,taken)
   const aim=ready?t('Reach the flag.','開往終點旗。'):t('Collect all three mailbags.','收齊三個郵袋。')
   const lead=hint&&tip!==-1?arrows[tip]+' '+dirs()[tip]:''
   const cell=t('Row ','第 ')+(Math.floor(at/7)+1)+t(', column ',' 行，第 ')+(at%7+1)+t('.',' 列。')
   const loc=$('pilotStatus')
   loc.textContent=(msg[news]||aim)+' '+lead
   $('bagCount').textContent=taken.size+'/3'
   board.dataset.place=at
   const filled=new Set()
   const blanks=Array.from(chart,(v,i)=>{
    const value=taken.has(i)||v==='S'?'.':v
    const target=i!==at&&value!=='.'
    if(target&&/[123E]/.test(value))filled.add((value==='E'?t('Flag','旗'):t('Bag','袋'))+' '+(Math.floor(i/7)+1)+' · '+(i%7+1))
    return '<span class="seaTile'+(target?' marked':'')+'">'+(target?sign(value,ready):'')+'</span>'
   })
   m.innerHTML=blanks.join('')
   m.setAttribute('aria-label',cell+' '+[...filled].join(', '))
   $('pilotCraft').style.cssText='left:'+at%7*100/7+'%;top:'+Math.floor(at/7)*20+'%;transform:scaleX('+(facing?-1:1)+')'
   for(const [i,b] of [...board.querySelectorAll('[data-steer]')].entries()){
    b.classList.toggle('courseHint',hint&&i===tip)
    b.setAttribute('aria-label',(crew.on?(i<2?'P1 ':'P2 '):'')+dirs()[i]+(hint&&i===tip?' · '+t('This way','這邊'):''))
   }
   $('pilotTip').setAttribute('aria-pressed',String(hint))
  }
  function show(){
   const half=(a,b)=>'<div><span>'+(crew.on?(a?'P2 · ↑ ↓':'P1 · A D'):a?'↑ ↓':'← →')+'</span><button data-steer="'+a+'">'+arrows[a]+'</button><button data-steer="'+b+'">'+arrows[b]+'</button></div>'
   const h='<section id="seaRun"><div class="seaGoal"><span><span>'+boatName(w)+' </span>→ '+districtName(dest)+'</span><b id="bagCount"></b></div>'+
    '<div id="seaSurface"><div id="seaTiles" role="img"></div><div id="pilotCraft"></div></div>'+
    '<div class="note" id="pilotStatus" role="status"></div><div id="rudder">'+half(0,1)+half(2,3)+'</div></section>'
   panel(heading(),h,[[t('Pier','碼頭'),desk],[t('Reset','重來'),()=>run(w)],[t('Hint','提示'),()=>{hint=!hint;paint()},'primary']],show)
   $('actions').lastChild.id='pilotTip'
   paintShip($('pilotCraft'),w)
   const board=surface=$('seaRun')
   const live=()=>board===surface&&board.isConnected&&owner===S
   sharedKeys(board,'[data-steer]',live,b=>move(+b.dataset.steer))
   const keys=crew.on?['a','d','arrowup','arrowdown']:['a','d','w','s','arrowleft','arrowright','arrowup','arrowdown']
   board.key=k=>{
    if(!live())return false
    const i=keys.indexOf(k)
    if(i!==-1)move(i%4)
    return i!==-1
   }
   board.pad=(player,press)=>{
    if(!live())return false
    const i=[14,15,12,13].findIndex(n=>press(n)||press(n+4))
    if(i===-1)return false
    if(!crew.on||Number(i>=2)===player)move(i)
    return true
   }
   paint()
  }
  show()
 }
 return {heading,visited,count,list,desk,byGlass,flag,boatName,mission}
})()
