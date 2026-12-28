// Tess's window and the boardwalk. The same four rows of glass are
// projected twice on the walkway and reflected on the workbench.
const strandSigns=[
 [5,17,-1,'#7654a6','pier'],[12,16,1,'#238779','air'],[24,4,1,'#d9485a','wheel']
]
const strandPalette=['#ff6372','#12ac9e','#9265cd']
function strandScore(t){
 const code=S.craft?.beats||'0112',step=S.calm?-1:Math.floor(t/.58)%7
 const u=(t/.58)%1
 return {code,step:step<4?step:-1,pulse:step>=0&&step<4?Math.sin(u*Math.PI):0}
}
// One interval of eye contact, then a shorter raised claw on the way down.
function crabWelcome(t,calm=S.calm){
 if(calm)return {wink:1,left:.263,right:.971,bounce:.015,print:.43}
 const wave=t%5.7,move=Math.max(0,Math.sin(Math.min(Math.PI,wave*1.181)))
 return {wink:1-.96*Math.max(0,1-Math.abs(wave-3.84)*9.6),
  left:.19+.156*Math.sin(t*2.883),right:.21+move*(.861+.461*Math.sin(wave*10.28)),
  bounce:.047*Math.sin(t*3.61)+.062*move,print:.25+.65*(.5+.5*Math.sin(t*2.019))}
}
function boardwalkSigns(k){
 const {box,part,orb,wire,at,cir,shield,cedar,cream,milk,wood,gold}=k
 for(const [x,z,turn,tint,kind] of strandSigns)shield(x,z,1.496,2.71,()=>{
  cir(cedar,x,.967,z,.191,1.934,.193)
  for(const y of [.24,.516,1.999])cir(gold,x,y,z,.227,.091,.229)
  if(S.n<7)return
  at(x,1.713,z+.241,()=>{
   const arrow=(dy,col,dep,scale)=>at(0,dy,dep,()=>{
    box(col,-turn*.101,0,0,1.882,.616,.09)
    part('p',col,turn*1.168,0,0,1.017,.792,.101,0,0,-turn*Math.PI/2)
   },0,0,0,scale)
   arrow(-.045,cedar,-.073,1.083)
   arrow(0,tint,0,1)
   wire(0,0,.066,turn*1.036,0,.066,.086,milk)
   for(let j of [-1,1])wire(turn*.797,.165*j,.066,turn*1.061,0,.066,.08,milk)
   const u=-turn*.612
   cir(cedar,u,0,.07,.977,.167,.977,Math.PI/2)
   cir(cream,u,0,.181,.868,.159,.868,Math.PI/2)
   at(u,0,.288,()=>{
    if(kind==='pier'){
     box('#194b84',0,-.116,0,.564,.176,.079)
     wire(0,.266,0,0,-.128,0,.047,wood)
     part('p','#ee6545',.112,.116,0,.298,.33,.092)
     part('p','#288ea6',-.109,.076,0,.19,.26,.07)
     box('#128391',0,-.269,0,.368,.071,.056)
    }
    if(kind==='air')at(0,0,0,()=>{
     orb(tint,0,0,0,.198,.725,.119)
     box(tint,0,.054,0,.639,.12,.101)
     box(tint,0,-.244,0,.304,.088,.1)
     orb('#f48a27',0,.262,.023,.163,.149,.161)
    },0,0,-2.586)
    if(kind==='wheel'){
     for(let j=0;j<6;j++){
      const a=j*Math.PI/3
      wire(0,0,0,.264*Math.cos(a),.264*Math.sin(a),0,.048,tint)
      orb(j%2?tint:'#22839d',.247*Math.cos(a),.247*Math.sin(a),.02,.174,.174,.105)
     }
     orb(gold,0,0,.064,.216,.216,.092)
    }
   })
  },-.371,0,kind==='air'?-.387:kind==='wheel'?.093:0)
  if(kind==='air'){
   // The door means home. Both return routes use the free southern gate.
   at(x,2.519,z+.251,()=>{
    box('#694770',0,0,0,1.653,.647,.202)
    box(cream,-.397,-.04,.108,.463,.381,.118)
    part('p','#ff8957',-.397,.14,.131,.677,.32,.158)
    box('#714442',-.371,-.104,.198,.156,.254,.089)
    wire(.084,.129,.117,.761,-.207,.117,.09,milk)
    wire(.48,-.214,.117,.758,-.21,.117,.082,milk)
    wire(.709,.047,.117,.76,-.212,.117,.081,milk)
   },-.287)
  }
 })
}
function paperHorse(k,x,y,z,s){
 const {at,part,box,orb,wire}=k
 at(x,y,z,()=>{
  for(let j of [-1,1]){
   wire(j*.153,.154,0,j*.319,-.268,0,.129,'#ffebe9')
   box('#cd6337',j*.345,-.283,0,.224,.148,.198)
   wire(j*.31,-.38,.101,j*.693,-.241,.104,.074,'#e0702d')
  }
  box('#f7b135',0,-.371,.109,.734,.116,.149)
  part('l','#fff4e4',0,.097,0,1.196,.626,.481)
  box('#e54561',0,.193,.203,.392,.358,.159,0,0,-.064)
  box('#fed448',0,.218,.299,.205,.204,.079,0,0,.786)
  part('l','#f9bd9b',.401,.361,0,.456,.85,.455,0,0,-.11)
  part('l','#ff718b',.282,.572,-.021,.464,.604,.417,0,0,-.417)
  part('p','#ffeab9',.382,.947,0,.247,.373,.226,0,0,.257)
  part('l','#fff7cc',.547,.67,.029,.538,.622,.497,0,0,.351)
  box('#f8d6ad',.812,.537,.044,.411,.28,.355,0,0,-.265)
  orb('#463146',.625,.752,.266,.107,.126,.081)
  box('#14868a',.712,.616,.244,.076,.268,.097,0,0,.234)
  for(let i=0;i<3;i++)part('l',i%2?'#f66f61':'#e85078',-.623-i*.103,.122-.079*i,0,.327,.376,.191,0,0,-i*.242)
 },0,0,0,s)
}
function pocketWheel(k,x,y,z,s,detail){
 const {wire,orb,cir,at,box}=k
 at(x,y,z,()=>{
  for(let i=0;i<8;i++){
   const a=Math.PI*i/4,next=a+Math.PI/4
   wire(.746*Math.cos(a),.746*Math.sin(a),0,.746*Math.cos(next),.746*Math.sin(next),0,.082,'#fbab2b')
   wire(0,0,0,.739*Math.cos(a),.739*Math.sin(a),0,.049,'#1b83a7')
   orb(['#ef637d','#4db7cc','#9163b3','#f8a939'][i%4],.739*Math.cos(a),.739*Math.sin(a),.056,.339,.331,.234)
   if(detail)orb('#ffe995',.723*Math.cos(a),.723*Math.sin(a),.152,.119,.122,.153)
  }
  cir('#e05a66',0,0,0,.578,.273,.578,Math.PI/2)
  orb('#fffbd7',0,0,.182,.363,.363,.171)
  box('#f7cd52',0,0,.273,.16,.16,.067,0,0,.786)
 },0,0,0,s)
}
// Everything is attached to an existing counter or fixed flush with the deck.
function tideBench(k){
 const {box,cir,orb,wire,part,pivotAt,shield,at,gold,milk,cream,cedar}=k
 const sea='#17849a',blue='#2a5e8c',pink='#ec5065',rose='#ff9a9e'
 const {pane}=shoreModels(k),glass=S.n>=8||S.craft?.pane,done=S.n>=9
 const display=S.n>=7||glass
 if(!display)return
 shield(18,11,1.376,4.114,()=>{
  box(cedar,18,1.005,11.269,3.119,.355,.75)
  box('#ffa844',18,1.203,11.269,3.252,.163,.867)
  box('#2277ab',18,.702,11.554,2.757,.748,.143)
  for(let i=0;i<7;i++)box(i%2?milk:sea,18+(i-3)*.379,.78,11.649,.396,.447,.154)
  for(let s of [-1,1]){
   const x=18+s*1.461
   box(cedar,x,1.988,10.957,.146,3.962,.188)
   for(let j=0;j<3;j++)box(sea,x,1.486+j*.923,10.976,.192,.264,.261)
   orb(gold,x,4.198,10.996,.351,.383,.334)
  }
  if(glass){
   pane(18,3.37,10.894,.544)
   box(blue,18,4.669,10.953,3.391,.222,.237)
   for(let i=-4;i<=4;i++){
    const c=i%2?rose:cream
    box(c,18+i*.358,4.851,10.946,.369,.17,.974,.343)
    orb(c,18+i*.358,4.653,11.396,.39,.294,.194)
   }
   // The moth faces outward in the glass and inward in the reflection.
   for(const s of [-1,1])at(18+s*1.384,3.49,11.153,()=>{
    for(const v of [-1,1]){
     orb('#65316f',v*.126,.081,0,.26,.416,.191,0,0,-v*.618)
     orb('#a665bc',v*.109,-.09,0,.194,.202,.15)
     orb('#ffde43',v*.157,.118,.096,.076,.081,.052)
    }
    orb('#392752',0,0,.023,.127,.373,.215)
   },-.338,0,.409*s)
  }
  for(const [i,c] of glassPier.lights().entries()){
   const x=16.87+i*.752
   const y=(glass?4.48:2.311)+.123*(i-1.5)**2
   wire(x,glass?4.68:2.694,11.36,x,y,11.58,.055,cedar)
   part('lu',c,x,y-.148,11.592,.464,.523,.48)
   cir(gold,x,y+.099,11.592,.249,.097,.257)
   orb(milk,x-.071,y-.119,11.832,.094,.148,.075)
   cir(gold,x,y-.436,11.592,.149,.167,.136)
  }
  if(S.n>=7){
   for(let s of [-1,1])wire(17.176,1.824,11.335,17.174+s*.423,1.273,11.335,.109,blue)
   pivotAt(17.176,1.881,11.505,()=>pocketWheel(k,0,0,0,.651,S.detail),(g,t,calm)=>{
    g.rotation.z=calm?.26:t*.731
    g.visible=!activeRide
   })
  }
  if(done){
   pivotAt(18.748,1.672,11.506,()=>paperHorse(k,0,0,0,.837),(g,t,calm)=>{
    const beat=strandScore(t)
    g.visible=!activeRide
    g.rotation.z=calm?.033:.19*Math.sin(t*5.417)
    g.position.y=1.662+beat.pulse*.114
   })
  }else if(S.n>=7){
   box('#21958a',18.835,1.532,11.367,.622,.468,.457)
   box(gold,18.835,1.771,11.38,.725,.131,.512)
   orb(rose,18.839,1.941,11.388,.242,.269,.25)
   box(cream,18.837,1.571,11.608,.172,.174,.044,0,0,.785)
  }
 })
 if(!glass)return
 for(let s of [-1,1]){
  const x=18+s*1.39,z=13.124
  box('#8ba3a4',x,.143,z,2.386,.093,2.379)
  box('#fff6c4',x,.19,z,2.317,.032,2.328)
  pane(x,.203,z,.538,true)
  for(let j of [-1,1])for(let i of [-1,1])orb(gold,x+i*1.074,.252,z+j*1.078,.119,.137,.115)
  if(S.detail)pivotAt(x,.343,z,()=>{
   box(milk,0,0,0,.431,.038,.069);box(milk,0,0,0,.077,.062,.408)
  },(g,t)=>{
   g.visible=!activeRide
   g.position.x=x+s*.763*Math.sin(t*.828)
   g.position.z=z+.695*Math.cos(t*.828)
   g.rotation.y=t*1.27;g.scale.setScalar(.683+.291*Math.cos(t*2))
  })
 }
 if(S.detail)pivotAt(18,3.472,11.177,()=>{
  box(milk,0,0,0,.478,.062,.045);box(milk,0,0,0,.064,.48,.051)
 },(g,t)=>{
  g.visible=!activeRide
  g.position.x=18+.964*Math.sin(t*.828)
  g.position.y=3.37+.899*Math.cos(t*.828)
  g.rotation.z=t*.924;g.scale.setScalar(.654+.28*Math.cos(t*2))
 })
}


// Pebble, the ticket clerk, lives in the original booth footprint. A voucher
// feeds out of the slot. Opening the desk uses the same free routes as inside.
function ticketCrab(k){
 const {at,pivotAt,box,part,cir,orb,wire,milk,cream,gold,cedar}=k
 const rose='#e9495c',coral='#ff7551',leaf='#148b87',dark='#502d43'
 const x=30.639,y=1.543,z=13.461
 // Ticket roll, dial and punch on the right-hand side.
 box(cedar,32.165,1.624,12.903,1.066,.969,.978)
 part('q',leaf,32.165,1.651,13.086,1.026,.893,.973)
 box('#224d6a',32.165,1.721,13.552,.798,.146,.11)
 box(gold,32.165,1.964,13.537,.613,.131,.11)
 for(const [i,color] of [cream,coral,cream].entries()){
  cir(color,31.902+i*.265,1.478,13.554,.14,.15,.14,Math.PI/2)
 }
 pivotAt(32.165,1.698,13.595,()=>{
  box('#fffcde',0,0,.38,.646,.043,.824)
  for(let s of [-1,1])box(rose,.254*s,.028,.387,.047,.02,.805)
  for(let j=0;j<3;j++)box(leaf,-.132+j*.096,.038,.68,.038,.022,.127)
  box(rose,0,.045,.355,.268,.027,.27,0,.785)
 },(g,t,calm)=>{
  g.visible=!activeRide
  g.scale.z=.241+.751*crabWelcome(t,calm).print
  g.rotation.x=.519+.133*Math.sin(t*2.019)
 })
 // Punched paper ticket sign with a shell on the front of the counter.
 at(31.04,.622,13.298,()=>{
  part('q',leaf,0,0,.153,1.681,.911,.103)
  box('#ffd351',0,0,.244,1.323,.672,.107)
  for(const s of [-1,1]){
   cir(leaf,.668*s,0,.281,.171,.152,.171,Math.PI/2)
   for(let j of [-1,0,1])box('#d47628',s*.434,j*.189,.323,.061,.089,.048)
  }
  for(let i=-2;i<=2;i++)orb(i%2?rose:'#ff8e6a',i*.106,-i*i*.027,.359,.218,.426,.122,0,0,-.307*i)
  box(milk,0,-.18,.42,.364,.088,.091)
 },-.083,0,.071)
 pivotAt(x,y,z,()=>{
  for(let s of [-1,1]){
   for(let i=0;i<3;i++)orb(coral,s*(.319+.089*i),-.172-.025*i,0,.306,.156,.322,0,0,.387*s)
   wire(.219*s,.114,0,.334*s,.459,0,.087,rose)
  }
  part('h',coral,0,.046,0,1.081,.672,.644)
  part('q','#ffd294',0,-.089,.228,.67,.327,.197)
  part('m',dark,0,-.045,.341,.208,.128,.052)
  for(let s of [-1,1])orb('#ef4e59',.344*s,.033,.235,.158,.107,.121)
  part('t','#285b9d',-.012,.438,-.016,.47,.247,.445)
  cir(cream,-.012,.527,-.01,.527,.144,.462)
  box(gold,-.011,.486,.221,.12,.131,.082,0,0,.785)
 },(g,t,calm)=>{
  g.visible=!activeRide;g.position.y=y+crabWelcome(t,calm).bounce
 })
 for(let s of [-1,1]){
  pivotAt(x+.351*s,y+.471,z+.049,()=>{
   orb(cream,0,0,0,.329,.358,.321)
   orb(dark,-.029*s,-.021,.109,.206,.281,.188)
   orb(milk,-.015-.039*s,.033,.189,.062,.083,.083)
  },(g,t,calm)=>{
   const p=crabWelcome(t,calm)
   g.visible=!activeRide
   g.scale.y=p.wink;g.position.y=y+.471+p.bounce
  })
  pivotAt(x+.411*s,y-.064,z,()=>{
   wire(0,0,0,.357*s,.122,.164,.098,rose)
   part('h',coral,.403*s,.136,.144,.429,.343,.38)
   for(let j of [-1,1])orb(rose,.516*s,.142+j*.127,.164,.346,.179,.324,0,0,s*j*.294)
   orb(cream,.341*s,.193,.304,.084,.072,.055)
  },(g,t,calm)=>{
   const p=crabWelcome(t,calm)
   g.visible=!activeRide
   g.rotation.z=s*(s<0?p.left:p.right)
   g.position.y=y-.063+p.bounce
  })
 }
}
// Embroidered beach towels with a picture of the nearest activity. They
// are level with the path. Even the beach tools sit on the umbrella base.
function strandToys(k){
 const {at,box,part,cir,orb,wire,cream,milk,gold,cedar,red,shield}=k
 const inks=['#c93966','#ee9535','#198a9e','#6b56ad']
 for(const [i,x] of [3.91,15,28.5,34].entries()){
  const col=inks[i]
  shield(x,22,.58,1.06,()=>{
   cir('#de9551',x,.192,22,.749,.383,.753)
   cir(cream,x,.339,22,.751,.119,.761)
   cir(col,x,.456,22,.762,.126,.77)
   for(let s of [-1,1])box(gold,x+.119*s,.774,22.144,.101,.203,.156)
   // Rope handles and a different accessory at each sunshade.
   if(i===0){
    at(x,.823,22,()=>{
     for(let j=0;j<16;j++)at(0,0,0,()=>{
      orb(j%4>1?milk:col,.458,0,0,.31,.362,.269)
     },0,0,j*Math.PI/8)
    },-.638,-.135)
   }else if(i===1){
    for(let j=0;j<2;j++){
     const u=x+.339*j-.182
     part('t',j?cream:gold,u,.647,22,.345,.413,.342,Math.PI)
     cir(j?red:col,u,.854,22,.409,.08,.396)
     wire(u,.872,22,u+.125,.98+.17*j,22,.07,j?red:col)
    }
   }else if(i===2){
    for(let j=-2;j<=2;j++)orb(j%2?'#ff9e97':cream,x+j*.09,.857-.047*j*j,22.12,.223,.463,.189,0,0,-.366*j)
    orb(milk,x,.69,22.254,.192,.192,.189)
   }else{
    part('t',col,x,.752,22,.643,.591,.664,Math.PI)
    cir(cream,x,.996,22,.749,.136,.735)
    cir('#d9a55b',x,1.05,22,.598,.074,.589)
    wire(x,.901,22.08,x+.219,1.437,22.074,.09,red)
    box(red,x+.233,1.445,22.112,.219,.186,.119,0,0,-.421)
   }
  })
  if(i===2)continue
  at(x+.438,0,23.188,()=>{
   for(let j=0;j<9;j++)for(const sign of [-1,1])box(j%2?col:cream,sign*1.192,.048,(j-4)*.138,.204,.036,.067)
   for(let sign of [-1,1]){
    box(col,sign*.636,.064,0,.054,.017,1.246)
    for(let j=0;j<4;j++)box(col,sign*.391,.072,(j-1.5)*.246,.096,.029,.098,0,.784)
   }
   for(let j=0;j<5;j++)at(0,0,0,()=>part('p',col,0,.076,-.188,.227,.343,.062,-Math.PI*.5),0,j*Math.PI*.4)
   cir(gold,0,.117,0,.318,.041,.322)
  },0,.406)
 }
}

