// The pins in both views float above the little objects, not the walking surface.
const findPins = [
  3.3,2.5,2.2,2.25,2.97,1.4,2.5,2.1,2.71,
  1.6,1.6,2.2,1.7,2.3,2.1,2.3,2.3,2.6,
  2.7,2.4,2.1,2.1,1.6,2.3,2.45,2.5,2.5,
  2.7,2.3,2.2,2.5,2.4,2.1,2.5,2.6,2.5
]
function modelHeight(i){return findPins[i]}

// These tiny, handmade models are grouped into one instanced batch per district.
// Their ground anchors are always taken from Orders.json, even for items on hooks.
function smallFinds({at,box,orb,cir,part,wire,leaf,cream,milk,cedar,gold,red,aqua,ink,indigo}){
 const peach='#ff8990',sky='#91e7ff',jade='#268557',blue='#167ccb',brass='#af682a'
 const disk=(color,x,y,z,w)=>cir(color,x,y,z,w,.081,w,Math.PI/2)
 const line=(x,y,X,Y,w,color,z=.145)=>wire(x,y,z,X,Y,z,w,color)
 function tag(w=1.06,h=.92,col=cream,edge=brass){
   box(edge,0,0,0,w,h,.12);box(col,0,0,.065,w-.11,h-.11,.08)
 }
 function shell(){
  for(let j=-2;j<=2;j++)orb(j%2?red:peach,j*.116,.02-Math.abs(j)*.044,.143,.195,.54,.124,0,0,-j*.32)
  box(red,0,-.239,.16,.42,.089,.12)
 }
 function triangular(col,x,y,w,h){
  for(let n=0;n<6;n++)box(col,x,y+h*(n+.48)/6,.159,w*(6-n)/6,h/5.8,.1)
 }
 function sparkle(x,y){
   box(milk,x,y,.25,.08,.31,.04);box(milk,x,y,.249,.28,.075,.04)
 }
 function key(){
  box(brass,0,-.37,.07,.17,.58,.14)
  box(gold,.089,-.56,.073,.33,.13,.15)
  disk(brass,0,.15,.07,.79);disk(cream,0,.15,.12,.68)
 }
 function draw(i){
   switch(i){
    case 0: // Red apple on the letter peeking out of the mail slot
     tag(1.04,.91,milk,'#ac272e')
     for(const s of [-1,1])orb('#ee3132',.108*s,-.039,.145,.421,.49,.19)
     line(0,.1,.08,.31,.06,cedar,.18);leaf(jade,-.1,.24,.198,.31,.13,.1,0,0,-.36)
     orb(cream,-.16,.04,.233,.075,.105,.046)
     break
    case 1:
     tag(1.11,.96,milk,indigo)
     box(red,0,-.255,.14,.74,.13,.108)
     line(.02,-.18,.02,.34,.044,cedar)
     for(let j=0;j<5;j++)box(blue,-.22+j*.034,-.11+.089*j,.154,.329-.064*j,.098,.101)
     for(let j=0;j<4;j++)box(gold,.189-j*.03,-.11+.08*j,.147,.251-.058*j,.089,.092)
     break
    case 2: tag(1.06,.84);shell();break
    case 3:
     tag(1.11,.8,milk,jade)
     for(let s of [-1,1])box(jade,s*.222,0,.134,.34,.34,.075)
     break
    case 4:
     tag(1.02,.82)
     for(let j=-1;j<2;j++)box(red,0,j*.17,.145,.71,.09,.09)
     break
    case 5:
     for(let s of [-1,1]){
       box(gold,s*.368,0,.074,.112,.71,.118)
       box(gold,0,.306*s,.063,.808,.12,.14)
     }
     box(brass,.01,0,.12,.068,.623,.112)
     sparkle(.361,.292)
     break
    case 6: case 7: case 8:
      box(cedar,-.48,-.23,0,.112,1.32,.122);orb(gold,-.49,.51,0,.23,.23,.23)
      tag(1,.834,milk,cedar)
      if(i===6)disk(red,.04,0,.129,.54)
      if(i===7)triangular(blue,.024,-.239,.63,.54)
      if(i===8)box(gold,.032,0,.14,.52,.52,.1)
      break
    case 9: case 10: case 11: {
      const pipe=(x,y,l,vertical=false)=>at(x,y,0,()=>{
        box(jade,0,0,0,l,.441,.331);box(sky,0,0,.193,l,.238,.052)
        for(let s of [-1,1])box('#99d654',s*(l*.5-.092),0,.004,.12,.5,.376)
      },0,0,vertical?Math.PI/2:0)
      if(i===9)pipe(0,0,1.47)
      if(i===10){pipe(-.19,.15,.874);pipe(.16,-.09,.91,true)}
      if(i===11){
       pipe(0,.07,1.13,true)
       for(let s of [-1,1])line(0,-.431,.33*s,-.14,.12,milk,.23)
      }
      break
    }
    case 12: case 13: case 14:
      tag(.921,.921,milk,cedar)
      if(i===12)disk('#ff8e16',0,0,.15,.49)
      if(i===13)for(let s of [-1,1])box(blue,0,s*.121,.141,.562,.134,.076)
      break
    case 15: case 16: case 17:
      disk(indigo,0,0,0,1.05);disk(i===15?milk:sky,0,0,.055,.908)
      if(i===15){
        for(let j=0;j<4;j++)box(gold,0,0,.117,.067,.772,.062,0,0,j*Math.PI/4)
        disk('#ff9b18',0,0,.15,.431)
      }
      if(i===16)for(let s of [-1,1,0])orb(milk,s*.196,s?-.04:.087,.151,s?.346:.445,s?.298:.438,.2)
      if(i===17){orb(blue,0,-.118,.146,.412,.406,.158);part('p',blue,0,.101,.144,.429,.476,.17)}
      break
    case 18:
      tag(1.15,.98,blue,milk)
      line(.01,-.343,.01,.338,.13,milk)
      line(-.412,-.072,.41,-.072,.148,milk)
      line(-.185,.25,.183,.25,.091,milk)
      break
    case 19:
      tag(1.12,1.01,milk,indigo)
      disk(red,0,.021,.13,.744);disk(cream,0,.021,.166,.592)
      for(let j=0;j<4;j++)box(indigo,0,.021,.212,.05,.721,.045,0,0,j*Math.PI/4)
      disk(gold,0,.021,.25,.21)
      break
    case 20:
      tag(1.108,.942)
      box('#f9b347',0,-.123,.132,.546,.336,.102)
      triangular(red,0,.044,.756,.29)
      box(cedar,0,-.186,.2,.178,.219,.051)
      break
    case 21:
      disk('#136a86',0,0,.05,.919);disk('#13d7d7',0,0,.104,.786)
      disk(sky,.068,.04,.157,.535);sparkle(-.135,.172)
      break
    case 22:
      for(let j=0;j<10;j++){
       let y=Math.sin(j*.694)*.147
       box(blue,(j-4.5)*.119,y,0,.13,.38,.191)
       box(aqua,(j-4.5)*.119,y+.135,.055,.133,.302,.154)
       box(milk,(j-4.5)*.119,y+.263,.054,.132,.08,.162)
      }
      break
    case 23:
      for(let s of [-1,1])at(s*.319,0,0,()=>{
       tag(.636,.871,sky,brass);line(-.183,-.138,.097,.21,.095,milk)
      },0,-s*.31)
      box(gold,0,0,-.017,.112,.734,.12)
      break
    case 24: key();at(0,.153,.041,shell,0,0,0,.81);break
    case 25:
      key();part('t',gold,0,.192,.187,.399,.371,.141)
      box(brass,0,.028,.198,.504,.078,.129);orb(brass,0,-.04,.177,.135,.13,.14)
      break
    case 26:
      key()
      for(let j=0;j<5;j++)at(0,.15,.174,()=>part('p',red,0,.114,0,.257,.409,.178),0,0,j*Math.PI*.4)
      break
    case 27:
      disk(cedar,0,0,0,1.13);disk(cream,0,0,.053,.954)
      part('p',red,0,.215,.12,.326,.473,.121)
      part('p',indigo,0,-.215,.12,.326,.473,.121,Math.PI)
      disk(gold,0,0,.195,.153)
      break
    case 28:
      for(let s of [-1,1]){
       orb(peach,.262*s,.1,.052,.591,.419,.23,0,0,.31*s)
       box(red,.211*s,-.219,.037,.227,.55,.14,0,0,.401*s)
      }
      orb(gold,0,.068,.13,.268,.328,.191)
      break
    case 29:
      for(let s of [-1,1])line(-.22,0,.372,.29*s,.247,aqua)
      box(blue,-.399,.01,.036,.383,.242,.173)
      break
    case 30: case 31:
      tag(.943,.943,i===30?red:indigo,cream)
      for(let j=-2;j<=2;j++)box(cream,.129*j,i===30?.311:-.311,.13,.085,.062,.049)
      disk(milk,i===30?-.118:.118,0,.135,.224)
      break
    case 32:
      triangular(red,0,-.334,1.122,.808)
      for(let s of [-1,1])disk(milk,.164*s,-.134,.22,.168)
      break
    case 33: case 34: case 35:
      tag(.944,1.05,milk,brass);box(gold,.283,.337,.129,.252,.156,.09)
      if(i===33){
       orb(jade,.024,.04,.15,.39,.612,.11,0,0,-.64)
       line(-.243,-.329,.068,.032,.054,'#bbe54d',.226)
      }else if(i===34){
       box(blue,0,-.05,.128,.611,.599,.06);box(sky,0,-.051,.169,.48,.491,.047)
       sparkle(-.057,.034)
      }else{
       for(let j=-1;j<=1;j++)box(brass,0,.21*j,.152,.424,.089,.1)
       for(let j of [-1,1])box(peach,0,.109*j,.144,.282,.182,.128)
       line(.081,-.13,.272,-.31,.049,red,.16)
      }
      break
   }
 }
 // Place the models on the associated surface, leaning into the camera for readability.
 const centres=[
  [1.98,.57],[1.48,.74],[1.239,.274],[1.19,.58],[1.716,.301],[.357,0],
  [1.22,.57],[.77,.23],[1.694,.057],
  [.456,-.065],[.472,.132],[1.093,.429],[.464,.069],[1.237,.24],[1.063,.57],
  [1.164,.412],[1.25,.142],[1.264,.655],
  [1.299,.298],[1.141,.749],[1.076,.916],[1.143,.704],[.462,.1],[1.18,.237],
  [1.451,.478],[1.406,.424],[1.401,.378],
  [1.32,.298],[1.179,.311],[1.071,.493],[1.495,.323],[1.238,.257],[1.066,.149],
  [1.303,.314],[1.228,.894],[1.472,.426]
 ]
 for(let f of finds){
   if(f.d!==S.d||present(f.i))continue
   const i=f.i,[y,dz]=centres[i]
   if(i===1){
    box(cedar,f.x,1,f.z+.32,.114,2.01,.13)
    wire(f.x,2.02,f.z+.29,f.x,2.02,f.z+.849,.084,cedar)
   }
   if(i===8)cir(cedar,f.x-.473,.87,f.z,.231,1.753,.246)
   if(i===22||i===12)box(brass,f.x,.133,f.z,1.36,.19,1)
   if(i===32)cir(cedar,f.x,.704,f.z-.13,.16,1.41,.16)
   at(f.x,y,f.z+dz,()=>draw(i),y<.58?-1.21:-.418,.086,i===2?-.152:i===9?.321:0)
 }
}

// The same piece of furniture can appear at full scale in the cottage and
// as a little sample at Fig's picnic. Its local origin is the footprint centre.
function craftedFurniture({patch,at,box,cir,leaf,orb,part,cream,wood,cedar,gold,red},design){
 const {color:c,deco,f}=design, w=[3.43,1.42,3.37,3.59,1.52][f],d=f===2?3.29:1.33
 const y=[.914,.846,1.11,1.91,.879][f]
 if(f===4){
  part('t',c,0,.453,0,w,.786,d,Math.PI);cir(cream,0,.876,0,1.671,.148,1.553)
  cir(cedar,0,.959,0,1.434,.06,1.365)
  for(let j=0;j<=6;j++){
   const x=Math.cos(j*2.3)*.472,z=Math.sin(j*2.3)*.47
   leaf(j%2?'#45985c':'#75c54c',x,1.326,z,.601,.953,.451,0,j,-x)
   leaf([red,cream,gold][j%3],x,1.673,z,.412,.344,.38)
  }
 }else{
  for(let x of [w/2-.23,.23-w/2])for(let z of [d/2-.24,.24-d/2]){
   box(cedar,x,y/2,z,.202,y,.214)
   if(deco===4)for(let j=-1;j<2;j++)orb(cream,x+j*.078,.121,z,.2,.229,.271,0,0,-j*.23)
  }
  if(!f){
   for(let x of [w/2-.3,.3-w/2])box(cedar,x,y+.391,-.51,.18,1.189,.144)
   for(let j=0;j<=2;j++)box(c,0,y+.372+j*.273,-.41,w,.243,.18)
   patch(design.patch,0,1.528,-.299,.787)
  }
  if(f===3){
   for(let j of [0,1]){
    box(c,0,.274+j*.794,0,w,.167,d)
    for(let i=-5;i<=5;i++){
     let h=.341+Math.sin(i*5+j)*.11
     box([c,red,wood,cream,gold][(i+5)%5],i*.236,.392+j*.79+h/2,-.058,.198,h,.554)
    }
   }
   patch(design.patch,0,1.271,.678,1.036)
  }
  box(c,0,y-.082,0,w,.19,d);box(wood,0,y-.186,0,w+.06,.102,d+.04)
  if(deco===3)for(let j=.144;j<w-.063;j+=.19)box(cream,j-w/2,y-.085,d/2,.099,.054,.048)
  if(deco===5)for(let j=.147;j<w;j+=.25)box((j%.5)<.25?gold:cream,j-w/2,y-.064,d/2,.231,.177,.041)
 }
 patch(design.patch,0,y+.029,0,Math.min(w,d)*.891,-Math.PI/2)
 if(f===4)patch(design.patch,0,.492,.718,.683)
 if(design.stock==='h'){
  for(let i=0;i<3;i++)box([red,gold,cream][i],-1,2.007+i*.127,.029,.924,.129,.738,0,i*.058)
  part('t',cream,.991,2.187,0,.733,.509,.701,Math.PI)
  cir(red,.991,2.434,0,.812,.133,.763)
  for(let i=-1;i<2;i++)leaf(i===0?'#86c542':'#30a16f',.996+i*.251,2.682,.038,.342,.601,.442,0,i,-i*.644)
 }
 if(design.stock==='t'){
  for(let side of [-1,1]){
   for(let j=-4;j<=4;j++)box(cream,j*.333,1.06,side*1.526,.156,.08,.117)
   box(cream,side*1.525,1.113,0,.101,.061,3.047)
  }
  cir(cream,-.631,1.166,.182,1.084,.077,1.008)
  for(let j=0;j<3;j++)orb(j===2?gold:red,-.631+.239*Math.sin(j*2.09),1.372,.182+.204*Math.cos(j*2.09),.456,.477,.442)
  for(let z of [-.447,.456]){
   cir(cream,.742,1.308,z,.518,.339,.516)
   cir(cedar,.742,1.481,z,.418,.027,.405)
   orb(cream,1.003,1.311,z,.277,.231,.144)
  }
 }
}

// The pair of protected entrance tiles (43 and 44) are the first part
// of a short stair. Metres are shared by the mesh, sprites and feet.
const floorboards=(()=>{
 const run=.644,drop=.098
 const inside=room=>room==='post'||room==='bakery'||room==='jobs'||room==='cottage'||!!(typeof flightSchool==='object'&&flightSchool.room(room))
 const level=(x,z,span=.199)=>{
  if(typeof flightSchool==='object'&&flightSchool.now())return flightSchool.floor(x,z)
  const dx=Math.abs(x-20),dz=Math.abs(z-16.55)
  if(z<19.7){
   // The three woven layers rise above the boards.
   return .01+.071*(1-gestureEase(dz,2.008,2.38))*(1-gestureEase(dx,4.125,4.6))
  }
  const width=1-gestureEase(dx,1.642,2.172)
  if(!width)return .01
  let steps=0
  for(let i=0;i<3;i++)steps+=gestureEase(z-20-run*i,-span,span)
  return .01-drop*width*steps
 }
 // A shoe rolls over the lip at its own contact point, allowing the
 // other knee to stay bent while it is still on a higher tread.
 function foot(root,x,z){
  const {position:p,rotation:r,scale:{y:s}}=root
  const a=Math.sin(r.y),b=Math.cos(r.y)
  const h=level(p.x+s*(b*x+a*z),p.z+s*(b*z-a*x),.089)
  return (h-p.y)/s
 }
 return {run,drop,inside,level,foot}
})()

// Open front of the lower windmill courses. The full cylinders above
// and the side courses meet at the same 24-facet pitch.
function millCourse({box},x,y,z,diameter,h,col){
 const R=diameter*.5-.086
 const start=Math.asin(.68/R),step=(2*Math.PI-2*start)/22
 for(let i=0;i<22;i++){
  const a=start+(i+.5)*step
  box(col,x+Math.sin(a)*R,y,z+Math.cos(a)*R,2*Math.tan(.5*step)*(R+.087),h,.174,0,a)
 }
 for(const s of [-1,1]){
  const length=2.591-R*Math.cos(start)
  box(col,x+s*.687,y,z+2.591-length*.5,.155,h,length+.087)
 }
}
// A cutaway, two-metre-tile diorama shared by the four doors.
function furnishedRoom(kit,style,room=S.room,props=roomProps()){
 const {at,box,cir,part,orb,wire,leaf,cream,milk,cedar,wood,indigo,aqua,red,ink,gold,patch,bunting,shield}=kit
 const order=['post','bakery','jobs','cottage'].indexOf(room)
 const dark=['#175584','#a7362c','#135e60',['#186355','#ad3355','#383876'][style.theme||0]][order]
 const trim=['#3294cc','#fd6845','#20ac9f',style.house?.color||'#27ae96'][order]
 const wall=['#ffebbc','#ffe9d3','#fff2d2',['#ffedc7','#ffe6e3','#daedff'][style.theme||0]][order]
 const plank=['#eaa967','#f9c482','#eeb36b','#f8bd81']
 const biscuit='#f6c892'
 box('#4fc4c5',20,-1.19,16,220,.311,220)
 for(let j=0;j<81;j++){
  const x=20+Math.cos(j*1.8)*(11+Math.abs(j%24)),z=16+Math.sin(j*1.8)*(11+Math.abs(j%24))
  box('#87e8dd',x,-.971,z,1+.61*(j%3),.072,.208)
  if(!(j%3))box('#87e8dd',x,-.974,z,.16,.071,1)
 }
 box(dark,20,-.78,16,16.88,.49,12.92)
 // Notch the base and boards, leaving the side bays level for furniture.
 box(dark,20,-.439,14.75,16.88,.472,10.425)
 box(wood,20,-.19,14.86,16.58,.291,10.29)
 for(const s of [-1,1]){
  box(dark,20+5.22*s,-.435,21.2,6.44,.519,2.52)
  box(wood,20+5.145*s,-.19,21.14,6.29,.291,2.38)
 }
 for(let i=0;i<8;i++)for(let j=0;j<12;j++){
  if((i===3||i===4)&&j>=10)continue
  const x=13+i*2,z=10.5+j
  box(plank[(i*3+j*5+i*j)%4],x,-.046,z,1.971,.112,.976)
  for(let s of [-1,1])box('#be7846',x+s*.812,.017,z,.063,.017,.069)
 }
 workroomArt.carpet(kit,order,dark,trim)
 for(let s of [-1,1]){
  box(wall,20+s*8.14,.49,16,.39,1.15,12.34)
  box(dark,20+s*8.14,1.064,16,.47,.147,12.346)
  box(wood,20+s*5.2,.17,22.07,5.93,.431,.429)
  box(cream,20+s*5.2,.41,22.07,5.965,.144,.465)
  for(let j=0;j<7;j++){
   box(wood,20+s*8.15,.62,10+2*j,.501,1.36,.39)
   box(cream,20+s*8.15,1.312,10+2*j,.527,.186,.491)
  }
  box(trim,20+s*2.02,.22,21.74,.241,.53,.947)
  orb(gold,20+s*2.02,.556,22.08,.34,.34,.34)
 }
 if(room!=='cottage')workroomArt.north(kit,room)
 else{
 box(wall,20,2.19,9.814,16.55,4.48,.33)
 box(cedar,20,.61,9.97,16.322,1.27,.079)
 for(let i=0;i<=16;i++)box(biscuit,12+i,2.791,9.982,.096,3.036,.045)
 for(let y of [.131,1.273,4.442])box(dark,20,y,9.91,16.64,.217,.441)
 for(let x of [12.12,17.87,22.13,27.88]){
  box(wood,x,2.29,9.99,.226,4.6,.241)
  box(dark,x,4.579,9.99,.392,.267,.35)
 }
 for(let x of [15.183,24.817]){
  box(wood,x,2.976,10.02,3.39,2.394,.181)
  box('#83d8ef',x,2.972,10.131,3.058,2.141,.119)
  for(let i=-1;i<=1;i++)leaf(i?'#8fe177':'#58b680',x+i*.766,2.298,10.188,1.417,1.069,.122)
  for(let i=0;i<=2;i++)orb(milk,x-1+i*.351,3.571-(i-1)**2*.102,10.189,.638,.404,.109)
  for(let s of [-1,1])box(cream,x+s*.59,2.948,10.261,.087,2.12,.124)
  box(cream,x,2.93,10.241,3.15,.097,.144)
  box(wood,x,1.737,10.13,3.58,.122,.412)
  for(let i=-3;i<4;i++){
   box(i%2?milk:trim,x+i*.495,4.109,10.22,.497,.223,.573,.32)
   orb(i%2?milk:trim,x+i*.495,3.993,10.462,.493,.328,.152)
  }
 }
 }
 if(room==='cottage'){
  glassWindow(kit)
  if(style.house?.patch)patch(style.house.patch,20,.107,16.5,2.93,-Math.PI/2)
  if(S.club?.pet&&S.club.rest)bayFox.restingSpot(kit)
  if(S.skyModel)islandNotes.cottage(kit)
  if(S.memento)at(17.4,1.929,10.25,()=>windowShelf(kit,venues[S.memento],true))
  for(let i of [-1,1]){
   const u=20+6.89*i
   wire(u,4.56,10.663,u,3.727,10.663,.072,cedar)
   if(style.theme===1){
    part('t',red,u,3.394,10.663,.884,.759,.866,Math.PI)
    for(let j of [-1,1])orb('#4a953f',u+.167*j,3.778,10.663,.629,.243,.434,0,0,.376*j)
    for(let j of [-1,0,1])orb(cream,u+.201*j,3.375+.111*(j%2),11.034,.088,.106,.083)
   }else if(style.theme===2){
    for(let j=0;j<5;j++)at(u,3.339,10.66,()=>part('p',gold,0,.211,0,.526,.825,.278),-.47,0,j*Math.PI*.4)
   }else{
    orb(trim,u,3.44,10.667,.604,.843,.582)
    for(let y of [3.1,3.71])cir(gold,u,y,10.664,.491,.097,.5)
   }
  }
 }
 // Twelve wooden slots on the cottage cornice. Match each new pennant
 // to the story stamp in the album, including the two-digit numbers.
 if(room==='cottage'){
  const digits=['75557','26227','71747','71717','55711','74717','74757','71222','75757','75717']
  const inks=['#ae392a','#096563','#305298','#7b3b87']
  box(cedar,20,4.475,10.29,12.33,.917,.329)
  box(biscuit,20,4.967,10.29,12.506,.127,.437)
  box(wood,20,4.037,10.39,12.569,.137,.674)
  for(let n=0;n<12;n++)at(14.5+n,4.564,10.57,()=>{
   const won=n<S.n
   box(won?gold:wood,0,0,0,.691,.691,.104,0,0,.7854)
   box(won?inks[Math.floor(n/3)]:cedar,0,0,.065,.584,.584,.086,0,0,.7854)
   if(!won){box(biscuit,0,0,.124,.112,.112,.035,0,0,.7854);return}
   for(let s of [-1,1])box(s===1?red:gold,s*.072,-.453,.063,.157,.118,.071,0,0,.6*s)
   const label=String(n+1),pitch=label.length>1?.061:.083
   for(let j=0;j<label.length;j++){
    const bits=digits[Number(label[j])]
    for(let row=0;row<5;row++)for(let col=0;col<3;col++)if(bits[row]&(4>>col)){
     const dx=col-1+4*(j-(label.length-1)*.5)
     part('bu',milk,dx*pitch,(2-row)*pitch,.121,pitch+.003,pitch+.003,.026)
    }
   }
  },-.473)
 }
 // Cottage clock and bunting sit under the top shelf.
 if(room==='cottage'){
 at(0,-.489,0,()=>{
 cir(dark,20,3.229,10.221,.989*2,.34,1.978,Math.PI/2)
 cir(cream,20,3.227,10.421,1.676,.128,1.676,Math.PI/2)
 for(let i=0;i<12;i++)box(wood,20+.693*Math.sin(i*.524),3.227+.693*Math.cos(i*.524),10.49,.079,.104,.053)
 for(let [x,y] of [[.52,.09],[-.117,.516]])wire(20,3.227,10.521,20+x,3.227+y,10.521,.091,ink)
 orb(red,20,3.228,10.553,.193,.193,.112)
 })
 bunting(12.11,10.171,18.074,10.171,4.513)
 bunting(21.926,10.171,27.89,10.171,4.513)
 }
 for(let i=0;i<4;i++){
  const z=20+floorboards.run*(i+.5),h=.01-(i+1)*floorboards.drop
  box(cedar,20,(h-.64)*.5,z,3.995,h+.559,.641)
  box(i%2?'#e69456':'#f1af6a',20,h-.053,z,3.997,.106,.644)
  box(biscuit,20,h+.004,z+.24,3.997,.018,.132)
  for(const s of [-1,1]){
   box(trim,20+1.66*s,h+.015,z,.198,.016,.64)
   orb(gold,20+1.66*s,h+.025,z+.221,.087,.026,.088)
   if(i===3||i===1)wire(20,h+.043,z+.162,20+s*.314,h+.043,z-.092,.087,cream)
  }
 }

 function parcel(x,y,z,n){
  box(n%2?'#e3a062':'#f9d39b',x,y+.257,z,.781,.517,.74)
  box(n%2?cream:red,x,y+.26,z,.104,.529,.762)
  box(n%2?cream:red,x,y+.26,z,.802,.534,.094)
  box(milk,x+.228,y+.527,z+.13,.271,.029,.149)
 }
 function desk(w,c=trim){
  box(wood,0,.59,0,w-.284,1.19,1.262)
  for(let i=.5;i<w-.3;i+=.73)box(c,-w/2+i,.622,.66,.621,.89,.051)
  box(cedar,0,.117,0,w-.176,.185,1.473)
  box(biscuit,0,1.28,0,w,.182,1.58)
  box(cream,0,1.178,0,w-.034,.098,1.529)
 }
 function rolls(x,z){
  for(let n=0;n<4;n++){
    let a=x+.307*(n%2),b=z+.305*(n>>1)
    orb('#db7d2b',a,1.569,b,.313,.229,.314)
    orb('#ffe3a5',a,1.606,b,.303,.224,.309)
    for(let i=0;i<=2;i++)box('#c77a3b',a-.069+.064*i,1.709,b,.032,.027,.125,0,-.431)
  }
 }
 function letter(x,y,z){
  box(milk,x,y,z,.96,.649,.091)
  for(let s of [-1,1])wire(x,y,z+.064,x+s*.46,y+.303,z+.064,.059,red)
  orb(gold,x,y,z+.096,.18,.176,.063)
 }
 function stand(kind,w){
  switch(kind){
   case 'mail':
    box(cedar,0,1.239,-.189,w-.37,2.457,1.242)
    for(let j=0;j<3;j++)for(let i=-2;i<3;i++){
     const h=.458+j*.752,x=i*1.085
     box('#794329',x,h,.441,.99,.64,.091)
     box(wood,x,h-.231,.492,.953,.162,.095)
     if(j===1&&i<2&&i>-2&&S.n>0)letter(x,h,.567)
     else if((i+j)%2)box(biscuit,x,h-.062,.489,.664,.269,.061)
    }
    if(S.n===12){
     box(gold,0,2.846,.062,1.7,.951,.221)
     for(let s of [-1,1])wire(0,2.69,.209,s*.748,3.211,.209,.092,red)
     orb(milk,0,2.702,.231,.381,.32,.125)
    }
    for(let i=-1;i<=1;i++)if(wharf.earned(i+1)){
     const x=i*1.085
     orb(wharf.inks[i+1],x,2.002,.54,.416,.432,.215)
     for(const s of [-1,1])box(milk,x+.051*s,2.013,.669,.062,s>0?.235:.131,.064,0,0,s>0?-.642:.757)
    }
    for(let j=0;j<4;j++)box(biscuit,0,.122+j*.777,.45,w-.301,.099,.263)
    for(let j=0;j<3;j++)parcel(1.772+j*.313,2.469+(j===1?.536:0),0,j)
    break
   case 'album':
    desk(w-.178)
    for(let j=0;j<4;j++)box([trim,red,gold,indigo][j],0,1.484+j*.129,0,1.172,.121,.773,0,.058*j)
    box(cream,0,1.942,0,.467,.046,.46,0,.786)
    break
   case 'counter':
    desk(w-.179)
    parcel(-1.165,1.375,0,2);parcel(-.377,1.375,-.074,3)
    cir(cedar,1.089,1.422,.043,.791,.095,.791)
    orb(gold,1.089,1.552,.04,.639,.397,.639)
    orb(cedar,1.089,1.803,.04,.148,.186,.149)
    letter(.052,.721,.73)
    break
   case 'oven':
    box(cedar,0,1.302,0,w-.318,2.557,1.514)
    for(let j=0;j<5;j++)for(let i=0;i<4;i++)box(['#dd6945','#db8058','#c96841'][(i+j)%3],.89*(i-1.5),.345+j*.484,.752,.832,.429,.199)
    box(ink,0,1.494,.886,2.583,1.365,.179)
    box('#a53927',0,1.439,.99,2.286,1.019,.076)
    for(let j=-2;j<=2;j++)part('p',j%2?red:gold,j*.434,1.271,1.042,.625,j%2?.623:.909,.1)
    box(cedar,0,.808,.979,3.057,.186,.63)
    box(cream,0,2.613,0,w-.166,.202,1.641)
    if(S.sunny?.rolls)loafTray(kit,S.sunny.rolls,0,2.714,0,.811)
    break
   case 'shop':
    desk(w-.122)
    for(let i=0;i<3;i++){
     const x=(i-1)*1.7
     box(wood,x,1.399,.011,1.543,.093,1.271)
     for(let j=-1;j<=1;j++){
      if(i===0)orb('#d08330',x+.441*j,1.604,.017,.398,.362,1.117,0,.101)
      if(i===1)rolls(x-.427+.331*j,.071)
      if(i===2){
       cir(cream,x+.47*j,1.611,0,.417,.34,.433)
       orb('#ffacbf',x+.47*j,1.807,0,.422,.269,.436)
       orb(red,x+.47*j,1.964,0,.179,.159,.181)
      }
     }
    }
    break
   case 'picnic':
    desk(w-.16,red)
    for(let j=0;j<3;j++)for(let i=-3;i<=3;i++)box((j+i)%2?red:milk,i*.571,1.386,(j-1)*.541,.571,.043,.543)
    for(let s of [-1,1]){cir(cream,s*.867,1.446,0,1.132,.061,1.131);rolls(.867*s-.167,-.13)}
    break
   case 'wardrobe':
    box(cedar,0,1.463,0,1.783,2.92,1.521)
    box(wood,0,2.93,0,1.898,.182,1.597)
    for(let s of [-1,1]){
     box(wood,.412*s,1.481,.767,.761,2.594,.076)
     box('#9ee0e5',.412*s,1.76,.817,.591,1.76,.03)
     orb(gold,.173*s,1.175,.867,.154,.165,.153)
    }
    break
   case 'desk':
    desk(1.812)
    for(let j=0;j<3;j++)cir([red,indigo,gold][j],-.543+.467*j,1.632,-.217,.41,.529,.41)
    box(cream,.086,1.381,.304,1.006,.04,.511,0,.143)
    break
   case 'doctor': case 'paint': case 'police':{
    const c={police:indigo,paint:'#ff8a28',doctor:'#cf414f'}[kind]
    desk(3.684,c)
    dutyBook.exhibits(kit,kind)
    if(kind==='doctor'){
     box(milk,.715,1.788,0,1.088,.761,.578)
     for(let s of [-1,1])orb(c,.715+s*.107,1.867,.293,.263,.384,.121,0,0,-s*.653)
     orb(wood,-.68,1.634,0,.54,.586,.51)
     orb(biscuit,-.68,2.071,0,.681,.612,.595)
     for(let s of [-1,1]){
      orb(wood,-.68+s*.281,2.314,0,.261,.257,.211)
      orb(ink,-.68+s*.141,2.094,.256,.079,.104,.09)
     }
    }else if(kind==='paint'){
     for(let s of [-1,1])wire(-.513+s*.622,1.352,0,-.513+s*.169,2.697,0,.098,cedar)
     box(milk,-.51,2.05,.122,1.248,1.057,.106)
     for(let j=-1;j<2;j++)orb([aqua,red,gold][j+1],-.51+.261*j,2.066+j*.131,.211,.421,.41,.073)
     cir(indigo,1.104,1.653,0,.56,.527,.56)
     for(let j=-1;j<=1;j++){
      wire(1.102,1.716,0,1.102+j*.292,2.351,0,.077,wood)
      orb([aqua,red,gold][j+1],1.102+j*.292,2.352,0,.138,.251,.131)
     }
    }else{
     box('#65b663',-.72,1.442,0,1.675,.14,1.15);box('#f5d07b',-.718,1.52,0,1.668,.049,.239)
     if(!S.jobs?.wins?.P1)for(let j=-1;j<=1;j++)box(milk,-.651+.424*j,1.673,-.296,.331,.36,.307)
     cir(gold,.905,1.923,0,1.109,.241,1.109,Math.PI/2)
     cir(milk,.905,1.923,.151,.934,.131,.934,Math.PI/2)
     part('p',red,.905,2.119,.232,.316,.439,.085)
     part('p',indigo,.905,1.725,.232,.317,.438,.087,Math.PI)
    }
    break
   }
   case 'awards':
    desk(1.897);cir(cedar,0,1.419,0,.831,.102,.835);cir(gold,0,1.633,0,.167,.423,.164)
    part('t',gold,0,2,0,.866,.603,.878,Math.PI)
    for(let s of [-1,1])orb(gold,s*.359,2.119,0,.401,.387,.181)
    break
   case 'gifts':case 'stall':case 'clubdesk':produce(kit).counter(kind);break
   case 'plant':craftedFurniture(kit,{f:4,color:trim});break
  }
 }
 for(let {x,z,kind,w} of props)shield(x,z,w/2,2.7,()=>at(x,0,z,()=>stand(kind,w)))
 if(room==='cottage')for(const f of style.floor||[]){
  const x=13+2*f.cells.reduce((a,i)=>a+i%8,0)/f.cells.length
  const z=11+2*f.cells.reduce((a,i)=>a+(i>>3),0)/f.cells.length
  shield(x,z,f.cells.length>1?1.84:.81,1.9,()=>at(x,0,z,()=>craftedFurniture(kit,f.design),0,f.r*Math.PI/2))
 }
}

// Paths connect existing places. The tile centres are in world metres so
// the two views agree, and the flat paving never adds a collision surface.
function districtPaths(d,paint){
 const slab=(x,z,w,h,c,a=0)=>paint(false,c,x,z,w,h,a)
 const pebble=(x,z,w,h,c,a=0)=>paint(true,c,x,z,w,h,a)
 const colors=[
  ['#f3bd79','#ffd794','#ffe7b8'],['#d9af64','#fbd183','#ffe9a8'],['#bb6637','#ffc16e','#ffda94'],
  ['#c5a267','#f4d18b','#ffe8b7'],['#e79983','#ffc2ab','#fff0c9'],['#6658bc','#9d91ec','#b6bcff']
 ][d]
 // Thin strips with alternating seams, painted in two passes so corners meet.
 function trail(width,...points){
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,v]=points[i],dx=u-x,dz=v-z
   const distance=Math.hypot(dx,dz),n=Math.ceil(distance/.81),a=Math.atan2(dx,dz)
   slab(x+dx/2,z+dz/2,width,distance+.22,colors[0],a)
   pebble(u,v,width,width,colors[0])
   if(i===1)pebble(x,z,width,width,colors[0])
   for(let j=0;j<n;j++){
    const q=(j+.5)/n,X=x+dx*q,Z=z+dz*q
    slab(X,Z,width-.21,distance/n-.057,colors[1+(j%3===2?1:0)],a)
    if(d===2)for(let s of [-1,1]){
     const r=s*(width*.5-.235)
     slab(X+Math.cos(a)*r,Z-Math.sin(a)*r,.109,.12,'#965839',a)
    }
   }
   pebble(u,v,width-.211,width-.211,colors[1])
  }
 }
 for(let s of [-1,1]){
  if(d===0){
   // The terracotta square has pale quays and a fan of stone steps.
   for(let j=-2;j<=3;j++)for(let i=0;i<9;i++){
    const x=20+s*(6.7+i*1.234+(j%2)*.521),z=16.51+j*.763
    if(i>=8&&j<0||i>5&&j===3||i<3&&j<-1)continue
    slab(x,z,1.174,.706,['#ffda98','#ffdd9d','#ffce88','#ffe2a7'][(j+2+i*3)%4])
   }
   if(s<0)for(let i=0;i<5;i++){
    slab(20,8.05+i*.643,4.31+i*.278,.571,i%2?'#ffe5ae':'#ffecbe')
    slab(20,8.286+i*.643,4.36+i*.278,.074,'#d79656')
   }
   const lot=frontLots[s<0?0:1]
   for(let j=0;j<4;j++)slab(lot,promenadeZ+.64+j*.49,3.11+j*.204,.421,j%2?'#ffdf9a':'#fff1bc')
   trail(1.923,[lot,promenadeZ+1.399],[lot-s*3.52,22.397],[lot-s*4.08,20.63],[lot-s*3.914,17.7])
  }else if(d===1){
   if(s<0)trail(1.9,[4,16.9],[8.1,15.3],[13.62,14.62],[13.37,8.25],[14.37,6.74],[19.36,6.74])
   else trail(1.88,[22.47,6.71],[23.032,10.724],[26.8,13.91],[30.12,14.4],[32.52,17])
  }else if(d===2){
   if(s<0)trail(2.31,[4.72,16.43],[5.48,12.051],[8.15,9.328],[13.002,9.316],[16.126,12.025],[18.776,12.705])
   else trail(2.32,[20,10.816],[23.14,10.889],[25.84,11.664],[27.428,14.812],[31.8,14.736],[33.51,16.641])
   trail(1.67,[20+s*4.81,18.69],[22+s*3.741,21.78],[22+s*2.551,24.254],[20,24.755])
  }else if(d===3){
   if(s<0)trail(2.1,[7.93,16.774],[11.19,13.381],[14.311,12.806],[16.368,9.174],[19.552,8.91])
   else {
    trail(2.165,[21.6,9.365],[24.856,9.71],[26.348,13.557],[30.401,14.224],[32.765,16.128])
    trail(1.91,[23.551,18.578],[29.583,21.949],[31.469,21.571])
   }
  }else if(d===4){
   trail(1.91,[20+s*13,14.49],[20+s*8.59,14.06],[20+s*4.158,11.924],[20,12.383])
   for(let i=0;i<8;i++)pebble(20+s*(7.97+i*.69),23.622+(i%2)*.292,.877,.414,i%2?colors[2]:colors[1],s*.27)
  }else{
   // A star chart underfoot leads to each observatory.
   const stars=[[20,11.97],[20+s*4,12.451],[20+s*8.83,14.042],[20+s*13.25,14.719],
    [20+s*15.64,19.861],[20+s*12.182,23.934],[20+s*7.519,23.712],[20+s*3.42,21.074]]
   for(let i=1;i<stars.length;i++){
    const [x,z]=stars[i-1],[u,v]=stars[i]
    slab((x+u)/2,(z+v)/2,.102,Math.hypot(u-x,v-z),'#94e6f3',Math.atan2(u-x,v-z))
    slab(x,z,.782,.782,'#efe7ff',Math.PI/4);slab(x,z,.49,.49,'#ffc95d',Math.PI/4)
   }
  }
 }
}

// Quayside. The bridge runs out of the scene at the trail threshold.
// Its lanterns sit over open water, outside the collision polygon.
function coastWorks({box,cir,wire,orb,part,leaf,wood,cedar,cream,milk,gold,red,at,shield,dusk},d){
 const side=d%2?-1:1,night=d===5
 const rail=night?'#4b417c':d===2||d===3?'#b64452':'#137a7a'
 const near=side>0?37.69:2.31
 for(let i=0;i<30;i++){
  const x=near+side*i*.713
  box(i%3?'#d98143':'#eead59',x,-.065,17,.686,.226,3.879)
  for(let s of [-1,1]){
   box(cream,x,.057,17+s*1.63,.083,.041,.102)
   if(i%4)continue
   const z=17+s*1.791
   box(rail,x+side*1.426,.531,z,2.856,.152,.159)
   box(gold,x+side*1.426,.601,z,2.896,.069,.169)
   if(i){
    box(rail,x,.272,z,.321,1.886,.328)
    box(cream,x,1.188,z,.398,.156,.384)
    orb(gold,x,1.337,z,.273,.253,.274)
   }
   if(i===4||i===12){
    box(rail,x,1.426,z,.22,3.143,.22)
    orb(red,x,2.562,z,.839,1.148,.86)
    for(let h of [2.042,3.112])cir(gold,x,h,z,.612,.139,.61)
    orb(cream,x-.117,2.667,z+.39,.157,.391,.119)
   }
  }
 }
 // A gently sagging pair of lines from bollard to bollard.
 const start=edgeZ(d)-.7,end=start+.81*(Math.round((32.45-edgeZ(d))/.81)-1)
 for(let s of [-1,1]){
  const x=20+s*2.83
  for(let z=start;z<end-.8;z+=2.43){
   const v=Math.min(end,z+2.43)
   if(v-z<1.07)continue
   wire(x,.414,z,x,.195,(z+v)/2,.096,cream)
   wire(x,.195,(z+v)/2,x,.414,v,.096,cream)
   for(let h of [.213,.334,.456])cir('#ffe3a4',x,h,z,.475,.081,.474)
  }
  box(cedar,x,-.221,(start+end)/2,.354,.514,end-start+.91)
  for(let i=0;i<=end-start+.1;i+=.81)box(cedar,x-s*.376,.164,start+i,.101,.036,.088)
 }
 // Sunwharf's brick sea walls follow the two south-facing curves.
 if(!d){
  const p=coastline(d)
  for(let [i,[x,z]] of p.entries()){
   const [u,v]=p[(i+1)%p.length],w=Math.hypot(u-x,v-z)
   if(z<22.39||Math.abs(x-20)<3.2||w<.28)continue
   const a=Math.atan2(x-u,z-v)
   at((x+u)/2,0,(z+v)/2,()=>{
    box(i%3?'#c3987b':'#b78567',-.178,-.237,0,.879,.846,w-.044)
    box(i%2?'#f1d09d':'#ffddb1',-.163,.179,0,.931,.231,w-.018)
    if(i%3===0)leaf('#6aa65a',-.579,-.011,0,.53,.572,.627)
   },0,a)
  }
 }
 if(d<4&&!S.pier)skyLine(part,dusk||0,d)
 if(!S.detail)return
 // Receding islands and daylit towers. At Starfall the same shore
 // has blue hills and lights at the windows.
 for(let i=0;i<5;i++){
  const x=-2.171+i*11.17,z=-7.422-2.128*(i===2)+Math.sin(3.32*i)*1.25
  cir(night?'#536dcc':'#69d5cc',x,-.587,z,10.21,.131,4.612)
  leaf(night?'#5266af':'#429f90',x,-.23,z,8.581,2.826,3.886)
  for(let j=-2;j<=2;j++){
   const u=x+j*1.46,h=1.657+1.14*Math.cos(i*1.47+j*.831)
   leaf(night?'#6e5db5':'#4fa477',u,.44,z-.687,3.817,h+1.241,2.913)
   if(i===2||d===3||d===4){
    leaf(night?'#6879a9':'#84c556',u,.872,z+.838,2.201,1.769,1.674)
    continue
   }
   const c=night?'#665aac':j%2?'#ffcf98':'#97c5cc'
   box(c,u,h/2,z+1.191,1.24,h,1.34)
   box(cream,u,h,z+1.191,1.309,.151,1.427)
   for(let k=0;k<Math.floor(h*2.21);k++)box(night?'#ffe796':'#458caf',u,h-.331-k*.43,z+1.889,.772,.223,.063)
  }
 }
}

// A painted sky behind the four home streets: soft bands, rolling hills and
// clouds. Unlit colours, so the shore reads the same at noon and at dusk.
function skyLine(part,phase,d){
 // A cobalt wash turns to pale warm mist down at the water. The horizon
 // stays in world space, including on tall portrait and close-in views.
 const [haze,blue,far,mid,near,puff,shadow,gull]=[
  [0xe7fbff,0x72c9fa,'#92d3d8','#69c4b4','#62b89a','#ffffff','#cfedfc','#437994'],
  [0xffefc3,0xee9eaa,'#dbacb5','#c996b0','#a0759b','#fff7e0','#f4c8b6','#8f637d'],
  [0x5d6fc4,0x253173,'#48579f','#3d4b90','#33407f','#939ee6','#717ac1','#cad8fc']
 ][phase]
 const tint=f=>[16,8,0].reduce((c,n)=>c+(Math.round(((haze>>n)&255)*(1-f)+((blue>>n)&255)*f)<<n),0)
 for(let i=0;i<36;i++){
  const y=-1.2+.316*i
  part('bu',tint(Math.min(1,(i/32)**.86)),20,y,-14,160,.336,.15)
 }
 part('bu',blue,20,39.95,-14,160,60.15,.15)
 const dot=(c,x,y,z,w,h,a=0)=>part('su',c,x,y,z,w,h,.16,0,0,a)
 // Scalloped summer clouds with a darker flat base and wisps at the ends.
 for(const [u,h,k] of [[-11,5.8,.89],[-3,3.45,.84],[7.24,3.48,.89],[16.35,4.36,.533],[26.76,3.44,.78],[35.34,4.23,.71],[45.8,3.68,1.02],[3.68,9.6,1.58],[13,7.01,.77],[22.53,11.24,1.93],[33.82,7.8,1.27],[10.26,16.58,1.73],[31,18.24,1.34]]){
  const x=u+d*.83,y=h+.433*Math.sin(d*1.271+u)
  dot(shadow,x,y-.169*k,-13.61,6.145*k,.622*k)
  for(const [a,b,w,r] of [[0,0,5.36,.68],[-2,.224,1.96,.872],[1.74,.438,1.60,1.073],[-.91,.737,1.721,1.336],[.42,.853,2.12,1.9],[2.53,.098,1.246,.513],[-3.85,-.178,.97,.177]])
   dot(puff,x+a*k,y+b*k,-13.44,w*k,r*k)
 }
 for(let i=0;i<12;i++){
  const x=-27+i*8.77,s=.991+.29*Math.sin(i*2.351+d)
  dot(far,x,-.72,-12.81,13.76,5.626*s,.052*Math.sin(i))
  dot(far,x+2.51,-.063,-12.72,6.42,3.464*s,-.132)
  dot(mid,x+3.731,-.976,-12.33,12.78,4.833*s,-.077)
  dot(near,x-1.18,-1.17,-11.85,10.66,3.76*s,.078)
 }
 if(!S.detail)return
 for(const [x,y,k] of [[12,3.53,.85],[13.26,3.97,.646],[23.9,2.99,.67],[24.91,3.34,.52],[28.8,8.97,1.22],[14.6,10.32,1.56],[16.32,9.57,.88]]){
  for(const s of [-1,1]){
   dot(gull,x+s*.225*k-d*.63,y+.097*k,-12.98,.585*k,.114*k,s*.483)
   dot(gull,x+s*.549*k-d*.63,y+.181*k,-12.98,.34*k,.086*k,-s*.229)
  }
 }
}

// These little working boats are distinct from the ride and the seaplane.
// Their waterline sits at y = -.68, just above the underwater harbour floor.
function harbourBoat({at,box,cir,orb,wire,part,leaf,cream,milk,gold,red,wood,cedar,ink},d,kind){
 const dark=d===5?'#2a397e':'#147f96',green='#157268'
 cir(dark,0,-.561,0,5.943,.048,2.472)
 for(let i=-2;i<=2;i++){
  box(cream,i*1.164,-.478,.99+.123*Math.sin(i),.753,.032,.078)
  box('#82eded',i*1.246,-.511,-.971,.91,.024,.141)
 }
 part('t',kind?red:green,0,-.122,0,5.612,1.022,2.116,Math.PI)
 cir(cream,0,.341,0,5.69,.173,2.141)
 cir(wood,0,.471,0,5.429,.132,1.964)
 for(let s of [-1,1]){
  // Raised stem and stern, with a bright stripe along the gunwale.
  orb(kind?red:green,s*2.16,.181,0,1.596,.699,1.271,0,0,s*.381)
  orb(cream,s*2.331,.472,0,1.432,.17,1.09,0,0,s*.379)
  wire(s*2.566,.121,.592,s*.086,.085,1.083,.108,gold)
  for(let j=0;j<3;j++)box(milk,(2.11+j*.21)*s,-.391,.731-j*.082,.374,.041,.082)
 }
 if(!kind){
  // A bamboo canopy and two red lanterns on a sampan.
  for(let s of [-1,1])for(let j of [-1,1])box(cedar,1.496*s,.952,.643*j,.131,1.259,.126)
  for(let j=-4;j<=4;j++){
   const h=2.104-.034*j*j
   box(j%2?'#ffd26d':'#f49e39',0,h,j*.251,3.834,.171,.366,.323*j)
   for(let s of [-1,1])box(cedar,s*1.427,h+.071,j*.25,.142,.157,.368,.323*j)
  }
  for(let s of [-1,1]){
   orb(red,s*1.994,1.262,1.047,.462,.622,.472)
   cir(gold,s*1.994,1.268,1.047,.484,.081,.499)
  }
  wire(-.69,1.221,1.157,-3.257,-.451,1.353,.101,cedar)
  wire(-2.636,-.053,1.306,-3.311,-.486,1.36,.229,wood)
  for(let s of [-1,1])box('#f25538',s*1.178,.541,.838,2.391,.169,.135,0,s*.136)
 }else if(kind===1){
  // Battened sails on a little junk.
  for(let i=0;i<2;i++)at(i?1.124:-.953,.498,0,()=>{
   cir(cedar,0,1.762,0,.146,3.924,.147)
   for(let j=0;j<6;j++){
    const w=2.37-.539*(j-2)**2/4,y=.791+.463*j
    box(j%2?'#dc3641':'#fb563b',-.21+j*.037,y,0,w,.488,.129,0,0,.082)
    box('#ab342c',-.21+j*.037,y-.218,.069,w+.08,.097,.136,0,0,.082)
   }
   box(gold,.276,3.753,.026,.556,.286,.116)
  },0,0,0,i?.686:.947)
 }else{
  box(green,0,.853,0,4.28,.851,1.62)
  for(let j=-2;j<=2;j++)box('#8bdddc',j*.812,.945,.802,.677,.472,.131)
  box(cream,0,1.342,0,4.65,.201,1.826)
  box(green,0,1.687,0,2.66,.51,1.471)
  box(cream,0,1.985,0,2.715,.131,1.676)
  cir(red,-.861,2.294,0,.731,.634,.713)
 }
}

// A small collection of district landmarks. Attach tall details to existing
// solids and put them through the same sight-line cutaway as their hosts.
function districtGardens({at,shield,part,box,cir,wire,orb,leaf,cream,milk,cedar,gold,red,wood,indigo},d){
 const tau=Math.PI*2,rose='#ff6896',sky='#72e5ed',plum='#9162be',jade='#168459'
 function petals(x,y,z,k,c){
  for(let j=0;j<5;j++){
   const a=j*tau/5
   leaf(c,x+k*.287*Math.cos(a),y+k*.281*Math.sin(a),z-k*.153*Math.sin(a),.499*k,.487*k,.481*k)
  }
  leaf(gold,x,y+.052,z+.098,.334*k,.331*k,.286*k)
 }
 function hedge(x,z,w,c){
  const n=Math.ceil(w/.428)
  for(let i=0;i<n;i++){
   const u=x-w/2+w*(i+.5)/n,h=.39+.124*Math.sin(2.2*i)
   leaf(i%2?'#279a56':jade,u,.181,z,.788,h+.312,.74)
   leaf('#9dd64c',u-.057,h,z-.098,.616,.348,.565)
   if(!(i%2))petals(u,h+.074,z+.21,.397,i%4?c:cream)
  }
 }
 function lamp(x,y,z,c,k=1){
  at(x,y,z,()=>{
   cir(cedar,0,.531,0,.071,.543,.07)
   orb(c,0,0,0,.728,.915,.743)
   for(let h of [.389,0,-.389])cir(gold,0,h,0,h?.461:.75,.083,h?.465:.75)
   orb(cream,-.144,.13,.327,.098,.177,.063)
   cir(red,0,-.579,0,.108,.31,.108)
  },0,0,0,k)
 }
 if(!d){
  shield(20,4.9,2.6,8,()=>{
   cir('#ae7455',20,.211,4.88,4.942,.413,5.411)
   cir(cream,20,.456,4.88,4.996,.176,5.492)
   for(let i=-2;i<=2;i++)box('#e5b479',20,.11*(3-i),7.121+i*.292,2.114+.09*i,.164,.317)
   for(let s of [-1,1]){
    const x=20+s*1.876
    hedge(x,6.881,1.192,rose)
    box(indigo,x,.893,6.331,.157,1.511,.157)
    lamp(x,1.88,6.33,red,.918)
    wire(x,2.523,6.315,20+s*1.347,2.523,5.767,.131,indigo)
   }
  })
  if(!S.detail)return
  for(let s of [-1,1]){
   const x=20+s*18.494
   for(let j=0;j<3;j++)at(x,0,6.6+j*2.776,()=>{
    hedge(0,0,1.946,rose)
    if(j!==1){box(jade,0,1.234,0,.133,2.416,.133);lamp(0,2.495,0,red,.812);part('p',indigo,0,2.97,0,.962,.424,.964)}
   },0,Math.PI/2)
   hedge(20+s*12.264,25.136,2.08,rose)
   hedge(20+s*4.638,23.77,2.581,rose)
  }
 }else if(d===1){
  // Mossy channel walls, skimming foam and a calibrated level gauge.
  for(let s of [-1,1]){
   const x=16.5+s*1.368
   for(let j=0;j<26;j++){
    if(j>5&&j<9||j>17&&j<24)continue
    const z=1.752+j*.788
    box(j%2?'#9e9476':'#b9ab7b',x,.13,z,.37,.344,.756)
    if(j%3===0)leaf('#82bd49',x,.315,z,.511,.225,.594)
   }
   for(let i=0;i<7;i++){
    const z=11.75+i*.523
    box(milk,16.5+s*(.55+.331*Math.sin(i)),.134,z,.39,.013,.081)
    if(i%2)leaf('#5eaa60',x,.316,z,.354,.564,.291,0,0,s*.418)
   }
  }
  for(let j=0;j<10;j++)leaf(cream,14.678+j*.375,.239+.152*Math.sin(j),11.18,.486,.371,.401)
  shield(16.4,19.35,1.18,2.1,()=>{
   box(cedar,17.118,1.112,19.282,.429,2.198,.218)
   box(milk,17.118,1.124,19.403,.363,2.052,.088)
   for(let i=0;i<9;i++)box(indigo,17.087,.399+i*.196,19.456,i%2?.121:.243,.071,.041)
   box('#1eb4bb',17.118,S.n>=6?1.842:S.n>=4?1.243:.617,19.509,.447,.139,.118)
  })
  if(!S.detail)return
  shield(11.54,20,3.2,6.5,()=>at(11.54,4.219,22.05,()=>{
   cir(jade,0,0,0,2.428,.293,2.428,Math.PI/2)
   cir(cream,0,0,.15,2.168,.19,2.168,Math.PI/2)
   orb(gold,0,-.237,.326,1.13,1.091,.52)
   orb(gold,0,.112,.343,.741,1.116,.541)
   orb('#60b044',.34,.61,.382,.671,.277,.282,0,0,-.489)
   orb(cream,-.252,-.061,.601,.145,.243,.092)
  },-.591))
  for(let [x,z,w] of [[30.38,16.11,2.661],[11.43,25.12,6.298],[24.964,10.224,2.462]])hedge(x,z,w,'#ffbe42')
 }else if(d===2){
  // A shell arrival arch on the existing sign, blue sea-glass tray and
  // shell stepping stones along the central boardwalk.
  shield(5,17,1.1,3.7,()=>{
   for(let s of [-1,1]){
    cir(indigo,5+s*.848,1.249,17,.236,2.472,.251)
    cir(gold,5+s*.848,.379,17,.357,.76,.371)
   }
   box(rose,5,2.579,17,2.292,.487,.414)
   for(let j=-2;j<=2;j++)orb(j%2?rose:cream,5+j*.311,2.881-j*j*.086,17.12,.426,.617,.31,0,0,-j*.418)
   orb(gold,5,2.648,17.337,.384,.394,.274)
  })
  box('#ad784f',28.5,.049,23,2.383,.099,1.176)
  box('#704c4f',28.5,.101,23,2.156,.04,.924)
  for(let j=-2;j<=2;j++)leaf([sky,cream,rose][Math.abs(j)],28.541+j*.399,.206,23.226,.317,.216,.246)
  if(S.detail){
   for(let [x,z,w] of [[6.432,15.081,3.793],[13.791,15.061,2.961],[33.91,9.624,2.113]])hedge(x,z,w,'#f85880')
   for(let x of [4,8,12,16,20,35,38])hedge(x,4.19,1.236,'#ff6b78')
   for(let j=-3;j<=3;j++)box(j%2?sky:cream,20+.827*j,.072,10.33,.387,.033,.381,0,.786)
  }
 }else if(d===3){
  shield(20,6,2.82,8,()=>{
   for(let i=0;i<7;i++)at(20,0,6,()=>{
    if(i===3)box(wood,0,4.137,2.169,.135,3.443,.111)
    else box(wood,0,3.062,2.169,.135,5.594,.111)
    if(Math.abs(i-3)===1){
     box(plum,0,2.924,2.206,1.154,1.191,.158)
     box(sky,0,2.914,2.319,.904,.922,.103)
     box(milk,0,2.922,2.391,.791,.081,.071)
     box(milk,0,2.922,2.391,.078,.83,.071)
    }
   },0,(i-3)*.496)
   millCourse({box},20,.733,6,5.188,.186,wood)
   for(let y of [3.866,5.88])cir(wood,20,y,6,5.368-y*.245,.186,5.368-y*.245)
   for(let s of [-1,1])hedge(20+1.689*s,7.735,1.217,plum)
   for(let j=0;j<4;j++)part('t',j%2?plum:'#714b9a',20,6.319+j*.539,6,5.211-j*1.123,.779,5.211-j*1.123)
  })
  if(!S.detail)return
  for(let s of [-1,1]){
   hedge(20+s*10.78,24.011,8.773,plum)
   for(let i=0;i<3;i++){
    const x=20+s*(6.617+i*3.498)
    shield(x,24.11,.84,2.8,()=>{
     cir(cedar,x,1,24.11,.121,1.97,.107)
     cir(gold,x,.331,24.11,.267,.551,.251)
    })
   }
  }
 }else{
  const grove=d===4
  if(!S.detail)return
  for(let s of [-1,1]){
   const x=20+13*s
   if(grove){
    for(let u of [-1,1])hedge(x+2.118*u,12.281,1.231,rose)
    for(let j=0;j<4;j++)petals(20+s*(.861+j*.967),5.317+j%2*.38,10.273-j*.456,.65,j%2?'#ffd051':milk)
   }else{
    // A suspended string of stars extends from each observatory.
    for(let j=0;j<9;j++){
     const u=20+s*(3+j*1.021),h=3.997-1.208*Math.sin(j*Math.PI/8)
     const v=7.737+.181*j
     if(j)wire(u,h,v,u-s*1.021,3.997-1.208*Math.sin((j-1)*Math.PI/8),v-.181,.052,cream)
     if(j%2)for(let i=0;i<2;i++)part('ou',i?sky:'#ffea68',u,h-.317,v,.273,.838,.274,0,0,i*Math.PI/2)
    }
   }
   const u=20+10*s
   if(shorePlots.memory(d,s<0?1:2)!=null)continue
   shield(u,21.5,2.51,3,()=>{
    if(grove){
     // Water lilies in the raised flower beds.
     cir('#4bc6c2',u,.308,21.5,4.512,.066,2.391)
     for(let j of [-1,1]){
      cir('#58bb57',u+j*.842,.38,21.5,.816,.069,.701)
      petals(u+j*.842,.55,21.5,.577,rose)
     }
    }else{
     // Two gilded orbital tracks around each crystal.
     for(let j=0;j<24;j++){
      const p=a=>[u+2.11*Math.cos(a),.99+.587*s*Math.cos(a),21.51+1.171*Math.sin(a)]
      wire(...p(j*tau/24),...p((j+1)*tau/24),.071,gold)
      if(j%8===1)orb([rose,sky,cream][(j-1)/8],...p(j*tau/24),.421,.422,.429)
     }
    }
   })
  }
 }
}

// In portrait, framing the plaza throughout a visit can leave most of the
// wheel offscreen at the very place where the player boards. Ease across
// the last part of the approach, then keep the centre still at each queue.
function fairgroundCentre(width){
 if(S.room||S.d!==2||width>=35)return 20
 const clamp=n=>Math.max(0,Math.min(1,n))
 const near=clamp((17-S.z)/4.4)*clamp((35-width)/11)
 const focus=S.x>=20?7.26*clamp((S.x-20)/6):-8.88*clamp((20-S.x)/9.5)
 return 20+near*focus
}
