// Window seat or a tree root. Anchor, collision, button and reach all
// refer to the same point in each renderer. Aquatic friends have a pool.
function guestSeat(k,n,o,inside){
 const {box,orb,cir,part,wire,at,leaf,shield}=k
 const {x,z}=o,dir=inside?1:o.dir
 const v=n&&windowGuests.record(n)
 const water=windowGuests.lake(n),heart=n&&windowGuests.close(n)
 const colour=n?windowGuests.colours[windowGuests.cloth(n)]:'#95c552'
 const trim='#fff2c9',dark='#523345',cream='#fffceb',gold='#ffb52c',red='#e94848',amber='#ff933b',
       green='#168463',pearl='#95eef6',blue='#2875c0',jade='#30bd89'
 const size=inside?1:.873
 const core=()=>{
  if(inside){
   // Low woven stand with two little side spools.
   cir('#aa724d',0,.047,0,1.991,.112,1.537)
   for(const d of [-1,1])for(const s of [-1,1]){
    cir(dark,d*.569,.338,s*.39,.143,.58,.155)
    orb(gold,d*.569,.142,s*.39,.272,.217,.252)
   }
   cir('#af6544',0,.531,0,1.832,.43,1.242)
   for(let j=-4;j<=4;j++){
    const h=j*.181
    box(amber,h,.53,.623-.168*h*h,.142,.244,.084)
   }
   for(const y of [.33,.591])cir(trim,0,y,0,1.931,.098,1.361)
  }else{
   cir('#864927',0,.132,0,1.711,.271,1.297)
   for(const sign of [-1,1]){
    leaf(jade,sign*.651,.195,-.084,.356,.168,.726,0,sign*.593,-.744*sign)
    leaf(green,sign*.721,.304,.104,.582,.164,.554,0,sign*.623,sign*.508)
   }
  }
  const h=inside?.782:.349
  cir(water?blue:colour,0,h-.089,0,1.966,.237,1.49)
  cir(cream,0,h-.012,0,1.983,.097,1.49)
  if(water){
   cir(pearl,0,h+.029,0,1.869,.082,1.411)
   cir('#44bdd4',0,h+.046,0,1.61,.096,1.299)
   for(let i=0;i<3;i++)orb('#cefcfb',-.599+i*.237,h+.091,.424+.072*i,.198,.026,.089)
  }else{
   orb(colour,0,h,.006,1.927,.313,1.429)
   for(let i=-2;i<=2;i++)orb(trim,i*.272,h,.674-.054*i*i,.099,.091,.076)
  }
  orb(water?'#227fa9':'#97523f',0,h+.133,.086,1.17,.04,.723)
  if(!n){
   // An unopened invitation marks the seat until the first visit.
   at(0,h+.496,.163,()=>{
    box(red,0,0,0,1.243,.877,.276)
    box(trim,0,0,.113,1.123,.734,.158)
    for(let d of [-1,1])wire(d*.563,.326,.203,0,-.111,.209,.061,amber)
    orb(red,0,-.104,.242,.267,.239,.093)
    for(let s of [-1,1])leaf(pearl,s*.672,.162,.021,.458,.239,.121,0,0,.413*s)
   },-.552,.211)
   return
  }
  if(heart){
   // A linked pair of leaves and a heart, visible before opening the book.
   const u=.708*dir
   wire(u,h,-.242,u,h+1.42,-.242,.058,green)
   for(let s of [-1,1]){
    leaf(s===1?jade:'#78c546',u+s*.151,h+.831+s*.092,-.235,.403,.181,.107,0,0,.372*s)
    orb(red,u+s*.108,h+1.55,-.227,.253,.261,.168)
   }
   part('p',red,u,h+1.411,-.226,.432,.321,.219,Math.PI)
   orb(cream,u-.124,h+1.615,-.152,.081,.069,.05)
  }
  if(v&&v.toy>=0)at(-dir*.722,h+.115,.49,()=>windowToy(k,v.toy),0,.339*dir,0,.657)
 }
 shield(x,z,.941,inside?2.6:2.1,()=>at(x,0,z,core,0,0,0,size))
 // The guest's moving wings and the furniture share the same cutaway.
 if(n)shield(x,z,1.173,inside?3.029:2.4,()=>fieldCreature(k,{...n,social:true,x,z,base:(inside?.831:.397)*size,size:(inside?.917:.833)*size}))
}
function windowToy(k,id){
 const {orb,leaf,wire,box,cir,part,at}=k
 const cream='#fffae7',sun='#ffbd29',water='#70eeff',candy='#ff5570',blue='#217dd6',ink='#423048',mint='#31c690'
 if(id===0){
  cir(blue,0,.241,0,.482,.478,.46)
  cir(water,0,.257,0,.502,.226,.465)
  cir(candy,0,.532,0,.533,.129,.505)
  box(sun,0,.711,0,.11,.417,.108)
  for(let i=0;i<12;i++)orb(sun,.201*Math.sin(i*.524),1.103+.201*Math.cos(i*.524),0,.119,.12,.119)
  for(const [x,y,r] of [[-.252,1.404,.232],[.251,1.532,.376]]){
   orb(water,x,y,0,r,r,r)
   orb(cream,x-r*.177,y+r*.218,r*.388,r*.287,r*.27,r*.206)
  }
 }else if(id===1){
  box(ink,0,.191,0,.991,.17,.45)
  box(candy,.223,.474,0,.482,.512,.453)
  box(cream,.221,.596,.232,.298,.218,.029)
  box(sun,.23,.774,0,.629,.109,.509)
  cir(blue,-.207,.404,0,.346,.469,.35,0,0,1.57)
  cir(ink,-.327,.668,0,.147,.246,.156)
  for(let j=-1;j<=1;j++)cir(sun,j*.341,.154,.23,.22,.122,.233,1.57)
  orb(cream,-.371,.897,0,.224,.187,.214)
 }else{
  wire(0,0,0,0,1.062,.003,.077,ink)
  for(let i=0;i<4;i++)at(0,.929,0,()=>{
   leaf([candy,blue,sun,mint][i],.094,.25,0,.295,.505,.111,0,0,.1)
   part('p',cream,.104,.163,.048,.192,.156,.077,0,0,-.411)
  },0,0,1.571*i)
  orb(sun,0,.929,.083,.224,.23,.205)
 }
}
function windowStreet(k,w){
 if(!S.sightings?.length||patrol.active())return
 for(const n of fieldPaths[w.d-6].notes.filter(observed))guestSeat(k,n,windowGuests.tree(n),false)
}
