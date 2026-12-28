// Miniatures for the nature trails. Three separate pieces share each hop:
// a body, and two animated flippers, wings, paws or ears. The field camera
// and the town both use this same model.
function fieldCreature(k,n){
 const {orb,part,leaf,box,cir,at,wire}=k
 const [coat,band,trim]=n.inks.map(i=>studioPalette[i])
 const j=n.shape,ink='#352646',milk='#fffae1',pink='#fe9487',gold='#ffaf38'
 const s=[-1,1],a=n.d*3+n.i*.954
 const is=(...types)=>types.includes(j)
 const flies=is('bat','bee','moth'),wings=flies||is('bird','owl')
 const floats=is('fish','ray','eel')
 const oval=(...q)=>orb(...q)
 const dot=(x,y,z,r,c)=>orb(c,x,y,z,r,r,r)
 const cone=(...q)=>part('p',...q)
 const jewel=(...q)=>part('o',...q)
 function star(x,y,z,r,c){
  for(let i=0;i<5;i++){
   const theta=1.2566*i
   jewel(c,x+Math.sin(theta)*r*.28,y+Math.cos(theta)*r*.28,z,r*.5,r*.93,r*.324,0,0,-theta)
  }
 }
 function spots(c,x,y,z){
  for(let q=-1;q<=1;q++)orb(c,x+.116*q,y-.062*Math.abs(q),z,.059,.076,.062)
 }
 const lids=(y,fn)=>k.eyelid?k.eyelid(y,fn):fn()
 function eyes(u,v,w,b=.168,blush=true,col=ink){
  if(blush)for(const h of s)oval(pink,(u+.115)*h,v-.123,w-.072,.147,.079,.096,0,h*.291)
  lids(v,()=>{
  for(const h of s){
   orb(col,h*u,v,w,b,b*1.253,b*.731,-.164,h*.169)
   dot(h*u-.023,v+b*.287,w+b*.33,b*.302,milk)
   dot(h*u+.016,v-b*.28,w+b*.316,b*.147,'#efc7ae')
  }
  })
 }
 function smile(y,z){
  for(const h of s)wire(0,y,z,h*.066,y+.03,z-.014,.023,ink)
 }
 // The renderer-free painter bakes the neutral pose into the layered map.
 function pose(limb,draw){
  const x=n.x,z=n.z,size=n.size??1,base=n.base||0
  const off=n.social&&floats?(j==='ray'?-.313:-.113):n.social&&is('newt','turtle')?-.144:flies?.331:floats?.163:0
  if(!k.pivotAt)return at(x,base+size*(off+.153),z,draw,-.357,0,0,size)
  k.pivotAt(x,base+size*(.153+off),z,draw,(g,t,calm)=>{
   if(n.size)g.scale.setScalar(size)
   const feeling=n.mood,joy=feeling?.joy||0
   const age=t*(j==='bee'?1.82:1)+a
   const hop=Math.max(0,Math.sin(age*2.31-.9))**3
   const near=n.social||Math.min(Math.hypot(S.x-x,S.z-z),crew.on?Math.hypot(crew.x-x,crew.z-z):90)<4
   const bounce=calm?0:flies?.154*Math.sin(3.72*age):floats?.099*Math.sin(2.36*age):is('frog','bunny')?.273*hop:.049*(.5+.5*Math.cos(2.42*age))
   g.position.y=base+size*(.153+off+(n.social&&floats?bounce*.34:bounce)+(feeling?.jump||0))
   g.rotation.x=-.132+(calm?0:.039*Math.sin(2.843*age))
   g.rotation.y=calm?0:Math.sin(age*1.44)*(near?.116:.289)+(floats?.122:0)
   g.rotation.z=calm?0:.057*Math.cos(2.214*age)
   if(n.social){
    const peer=crew.on&&Math.hypot(crew.x-x,crew.z-z)<Math.hypot(S.x-x,S.z-z)?crew:S
    const look=!calm&&Math.hypot(peer.x-x,peer.z-z)<4?Math.max(-.6,Math.min(.6,(peer.x-x)*.27)):0
    g.rotation.y=g.rotation.y*.52+(feeling?.turn??look)
    g.rotation.x-=joy*.091
    g.rotation.z+=joy*(n.i===1?-.135:.125)
   }
   if(limb&&!calm){
    const flutter=Math.sin(age*(flies?8.37:near?6.57:3.39))
    // Compensate for the off-centre wing pivots by keeping the root near
    // the shoulder. Each wing opens in the opposite direction.
    const theta=limb*flutter*(flies?.218:wings?.138:.059),height=flies?.811:.693
    g.rotation.z+=theta
    g.position.x=x+size*height*Math.sin(theta)
   }else g.position.x=x
  })
 }
 function body(){
  if(j==='frog'){
   orb(coat,0,.444,0,1.053,.829,.902)
   orb(milk,0,.389,.286,.88,.648,.47)
   orb(band,0,.344,.317,.91,.15,.451)
   orb(coat,0,.957,.054,1.483,.856,1.18)
   orb(band,0,.816,.142,1.394,.619,1.087)
   for(const h of s){
    dot(h*.392,1.263,.123,.556,coat)
    dot(h*.392,1.305,.291,.408,milk)
    for(let q=-1;q<=1;q++)dot(h*.465+q*.108,.139,.411-q*q*.079,.132,trim)
    dot(h*.113,.957,.639,.047,ink)
    orb(pink,h*.462,.907,.516,.229,.129,.102,0,h*.421)
   }
   eyes(.391,1.32,.466,.184,false)
   smile(.773,.685)
   if(n.d===12){
    leaf(band,.01,1.46,-.074,.776,.15,.448,0,.4,-.135)
    orb(trim,0,.382,.522,.825,.126,.086)
   }
   return
  }
  if(is('bat','bee','moth')){
   orb(coat,0,.521,0,.866,.998,.747)
   if(j==='bee')for(let v of [.261,.578])cir(band,0,v,0,v<.5?.818:.892,.134,v<.5?.724:.771)
   if(j==='moth')for(let v of [0,1,2])dot(0,.264+v*.193,.38,.16,trim)
   orb(coat,0,.948,.058,1.147,1.043,.988)
   if(j==='bat'){
    for(const h of s){
     cone(coat,h*.432,1.402,0,.457,.576,.367,0,0,-h*.28)
     cone(band,h*.432,1.392,.079,.311,.371,.261,0,0,-h*.28)
     cone(milk,h*.088,.773,.508,.077,.159,.083,Math.PI)
    }
    orb(band,0,1.248,.357,.394,.33,.169)
   }else for(const h of s){
    wire(h*.107,1.23,.052,h*.369,1.572,.035,.043,ink)
    dot(h*.369,1.572,.036,.141,trim)
   }
   eyes(.209,1.018,.506,.154,true,n.id==='firepit-1'?'#ff6532':ink)
   smile(.862,.56)
   for(const h of s)dot(h*.229,.225,.282,.197,band)
   return
  }
  if(is('bird','owl')){
   orb(coat,0,.578,-.016,1.22,1.141,.996)
   orb(milk,0,.499,.249,.927,.884,.614)
   if(n.id==='roofwalk-2')for(const h of s)leaf('#203473',h*.574,.629,-.894,.413,.199,2.147,.981,-h*.571)
   else for(let i=-1;i<=1;i++)leaf(coat,i*.197,.341,-.546,.351,.196,.806,.17,-i*.329)
   orb(coat,0,1.071,.022,1.397,1.233,1.191)
   for(const h of s){
    for(let i=-1;i<=1;i++)orb(gold,h*.27+i*.078,.091,.264,.102,.117,.319,0,-i*.324)
    if(j==='owl'){
     cone(coat,h*.51,1.531,.027,.364,.422,.241,-.23,0,-h*.342)
     orb(band,h*.271,1.121,.464,.625,.691,.312,-.184,h*.31)
    }
    orb(milk,h*.267,1.108,.504,j==='owl'?.505:.45,j==='owl'?.582:.53,.278,-.184,h*.316)
   }
   eyes(.258,1.114,.641,j==='owl'?.245:.158)
   orb('#f79930',0,.947,.682,.243,.151,.218)
   orb(gold,0,1.01,.69,.368,.145,.31)
   if(n.id==='starlake-2')star(0,1.553,.415,.317,'#ffd779')
   if(n.id==='roofwalk-0'){
    orb('#bd6631',0,1.553,-.008,1.075,.315,1.082)
    dot(0,1.733,-.011,.164,gold)
   }
   if(n.id==='roofwalk-2'){
    orb(band,0,.778,.49,.658,.321,.244)
    for(let i=0;i<3;i++)leaf('#212855',-.069*i,1.62,-.135*i,.147,.162,.69,.473,0,-.281)
   }
   return
  }
  if(is('crab','snail')){
   orb(coat,0,.4,.022,1.18,.76,1.09)
   dot(.019,1.127,-.197,1.374,j==='crab'?band:coat)
   const normal=j==='snail'?-1:1
   for(let i=0;i<36;i++){
    const angle=i*.311,rad=.023+i*.0155
    dot(.019+Math.cos(angle)*rad*normal,1.157+Math.sin(angle)*rad,-.071+Math.sqrt(.434-rad**2),.117,j==='crab'?trim:band)
   }
   const x=j==='snail'?-.448:0
   orb(j==='snail'?trim:coat,x,.493,.56,.94,.709,.57)
   for(let h of s){
    wire(x+h*.164,.484,.576,x+h*.384,.824,.809,.079,coat)
    dot(x+h*.384,.824,.809,.283,milk)
    lids(.837,()=>{
     dot(x+h*.384,.837,.931,.147,ink)
     dot(x+h*.384-.031,.884,.993,.049,milk)
    })
   }
   at(x,.011,0,()=>smile(.451,.841))
   return
  }
  if(j==='beetle'){
   orb(coat,0,.622,.062,1.171,.963,1.341)
   orb(band,0,.649,.443,.888,.861,.754)
   for(const h of s){
    orb(band,h*.297,.922,-.227,.661,.658,1.212,-.152,h*.17)
    wire(h*.183,.655,.617,h*.526,1.136,.444,.095,ink)
    if(n.d===13){
     orb(coat,h*.501,1.299,.437,.252,.616,.236,0,0,h*.22)
     cone(coat,h*.381,1.453,.433,.223,.334,.262,0,0,h*.631)
    }
    dot(h*.499,1.228,.453,.135,trim)
    for(let i=0;i<3;i++)dot(h*.406,.991,.16-i*.311,.159,trim)
   }
   eyes(.172,.801,.788,.204,false,milk)
   lids(.801,()=>{for(const h of s)dot(h*.172,.801,.861,.131,ink)})
   smile(.633,.826)
   return
  }
  if(is('fish','eel','ray','newt','turtle')){
   const eel=j==='eel',turtle=j==='turtle',fish=j==='fish',ray=j==='ray'
   orb(coat,0,.678,0,ray?1.665:1.226,ray?.738:1.121,1.315)
   orb(turtle?band:milk,0,.531,.026,1.094,.724,1.398)
   if(turtle){
    orb(band,0,.773,-.151,1.465,.965,1.502)
    for(let i=0;i<6;i++)leaf(coat,.419*Math.sin(i*1.047),1.092,-.151+.409*Math.cos(i*1.047),.427,.239,.449)
    leaf(trim,0,1.218,-.151,.512,.137,.531)
   }else if(ray)star(0,.928,.29,.471,gold)
   else if(fish){
    for(const h of s){
     leaf(trim,h*.391,.918,.124,.513,.618,.788,-.641)
     orb(band,-.75,.744+h*.221,-.277,.796,.421,.25,0,-.534,-.556*h)
    }
    leaf(band,0,1.139,-.227,.186,.586,.611,-.6)
   }else{
    let prev=[-.234,.427,-.242]
    for(let i=0;i<5;i++){
     const p=[-.683-.117*i+.188*(i%2),.419+.237*i,-.21]
     wire(...prev,...p,.321-.031*i,coat)
     dot(...p,.343-.036*i,trim);prev=p
    }
   }
   if(!ray)orb(coat,0,.846,.534,1.132,.944,.929)
   if(j==='newt')spots(trim,0,1.165,.852)
   if(eel)jewel(trim,0,1.207,.823,.221,.379,.117,-.356)
   eyes(.234,ray?.724:.927,ray?.588:.948,.168)
   smile(ray?.61:.796,ray?.683:1.017)
   return
  }
  // Fur, tails, muzzle and the little marks used by the field clues.
  const seal=j==='seal',mouse=j==='mouse',deer=j==='fawn',drake=j==='wyrm'
  const front=j==='capy'?band:milk
  orb(coat,0,.534,0,seal?1.234:1.04,.966,seal?1.321:.886)
  orb(front,0,.481,.183,.795,.794,.712)
  for(const h of s){
   orb(coat,h*.322,.185,.241,.433,.313,.511)
   orb(front,h*.326,.179,.431,.244,.162,.23)
   if(seal)orb(coat,h*.381,.411,-.622,.433,.318,.948,-.479,-h*.581)
   else if(mouse||j==='capy'){
    dot(h*.562,1.397,.092,j==='capy'?.326:.559,coat)
    dot(h*.561,1.435,.194,j==='capy'?.216:.41,mouse?trim:band)
   }else if(j==='bunny'){
    orb(coat,h*.297,1.738,-.09,.368,.882,.361,-.114,0,-h*.217)
    orb(band,h*.304,1.811,.027,.215,.636,.226,-.114,0,-h*.217)
   }else if(deer||drake){
    leaf(coat,h*.62,1.31,.023,.529,.336,.305,0,0,h*.595)
    wire(h*.32,1.301,0,h*.456,1.878,0,.153,deer?coat:trim)
    wire(h*.398,1.673,.023,h*.63,1.766,.023,.126,deer?coat:trim)
    dot(h*.455,1.871,0,.148,trim)
   }else{
    cone(band,h*.479,1.583,.017,.529,.664,.482,0,0,-h*.33)
    cone(coat,h*.48,1.586,.122,.311,.474,.336,0,0,-h*.33)
   }
  }
  if(j==='fox'||n.id==='viaduct-1'){
   orb(band,-.663,.614,-.328,.68,1.303,.673,-.28,-.11,.48)
   orb(coat,-.864,1.092,-.267,.626,.582,.621,-.283)
  }
  orb(coat,0,1.068,.05,1.44,1.205,1.231)
  if(j==='capy'){
   orb('#ff761b',0,1.82,-.112,.5,.43,.494)
   leaf(trim,.152,2.061,-.058,.345,.094,.199,0,.017,.301)
  }
  if(n.id==='starlake-0'){
   dot(0,1.461,.475,.297,gold);dot(.068,1.512,.534,.234,coat)
  }
  if(n.id==='viaduct-1')orb(band,0,1.379,.183,.211,.562,.903,.577)
  if(deer||drake)spots(trim,0,1.386,.593)
  for(const h of s){
   if(mouse||j==='fox')orb(band,h*.478,1.014,.402,.509,.58,.331,0,h*.326)
   if(seal)for(let i=0;i<3;i++)wire(h*.226,.987-i*.06,.662,h*(.633+i*.073),1.024-.144*i,.672,.022,ink)
   oval(front,h*.108,.921,.576,.395,.29,.294,0,0,h*.231)
  }
  eyes(.258,1.129,.623,.179)
  dot(0,.999,.737,.148,drake?trim:ink)
  smile(.873,.736)
 }
 function limb(h){
  if(is('moth','bee')){
   const b=j==='bee'
   for(const i of [-1,1]){
    const x=h*(i>0?.74:.642),y=i>0?1.016:.47
    orb(b?trim:band,x,y,-.087,b?.622:.831,b?.75:1,.212,0,0,-h*i*.66)
    orb(b?milk:coat,x,y,.006,b?.509:.663,b?.611:.808,.146,0,0,-h*i*.66)
    if(!b){
     dot(x,y,.062,.29,n.d===6?band:trim)
     dot(x-.032,y+.051,.19,.102,milk)
     dot(x+h*.133,y+i*.171,.116,.097,trim)
    }
   }
   return
  }
  if(j==='bat'){
   wire(h*.243,.793,0,h*.885,1.064,-.16,.118,coat)
   for(let i=0;i<3;i++)jewel(i===1?band:coat,h*(.522+i*.233),.627+i*.091,-.097,.502,.723,.193,0,0,h*.292)
   cone(coat,h*1.052,1.025,-.095,.279,.52,.185,0,0,-h*.514)
   return
  }
  if(is('bird','owl','wyrm')){
   for(let i=0;i<3;i++){
    if(n.id==='roofwalk-2')leaf(i===2?coat:'#293273',h*(.834+i*.101),.822+i*.068,-.172+i*.163,1.062,.344,.279,.133,0,h*.429)
    else orb(i===2?band:coat,h*(.577+i*.091),.632,-.211+i*.208,.309,.766-.085*i,.362,-.183,0,h*.48)
   }
   return
  }
  if(j==='beetle'||j==='crab'){
   for(let i=0;i<3;i++){
    const z=.353-.318*i
    wire(h*.338,.312,z,h*.748,.497,z,.071,coat)
    wire(h*.748,.497,z,h*(.841+.122*i),.054,z+.132,.079,coat)
    dot(h*(.841+.122*i),.087,z+.143,.149,band)
   }
   if(j==='crab'){
    wire(h*.569,.329,.304,h*.898,.714,.097,.176,coat)
    orb(coat,h*.926,.84,.178,.422,.328,.323)
    for(const v of [-1,1])orb(coat,h*.921+v*.131,1.032,.182,.182,.311,.241,0,0,-v*.361)
   }
   return
  }
  if(j==='snail'){
   orb(band,h*.353,.192,.158,.509,.248,.803)
   return
  }
  if(j==='ray'){
   leaf(coat,h*.842,.687,0,1.198,.264,1.022,0,-h*.742,h*.348)
   orb(band,h*.923,.726,.021,.683,.259,.652,0,-h*.735,h*.44)
  }else if(is('turtle','newt')){
   for(let q of [-1,1])orb(coat,h*.751,.479,q*.412,.426,.244,.767,0,h*.723*q)
  }else if(is('fish','eel'))leaf(band,h*.599,.66,.087,.651,.133,.532,-.45,.41*h,h*.483)
  else if(j==='frog'){
   orb(band,h*.537,.386,.165,.281,.694,.277,-.497,0,h*.361)
  }else{
   orb(coat,h*.496,.523,.128,.288,.59,.322,-.501,0,h*.579)
   dot(h*.596,.344,.243,.244,milk)
  }
 }
 pose(0,body)
 for(const h of s)pose(h,()=>limb(h))
}
