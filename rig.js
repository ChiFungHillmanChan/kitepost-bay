// Right-handed, +Y up, +Z forward. Positions are relative to the named parent.
// Characters are rigid articulated toys. Joints are transform groups. No mesh
// weights, per-costume skeletons or extra copies of motion curves are needed.
const characterJoints=[
 ['root',null,0,0,0],
 ['hips','root',0,.594,0],
 ['chest','hips',0,.396,0],
 ['head','chest',0,1.286,.036],
 ['eyes','head',0,0,0],
 ['hat','head',0,.545,0],
 ['bib','chest',0,-.07,.565],
 ['pack','chest',0,.04,-.48],
 ...[-1,1].flatMap((s,i)=>{
  const a=i?'R':'L'
  return [
   ['ear'+a,'hat',s*.652,.277,0],
   ['shoulder'+a,'chest',s*.492,.397,0],
   ['elbow'+a,'shoulder'+a,s*.096,-.333,0],
   ['hand'+a,'elbow'+a,s*.09,-.283,.06],
   ['thigh'+a,'hips',s*.239,0,0],
   ['knee'+a,'thigh'+a,0,-.235,0],
   ['shoe'+a,'knee'+a,0,-.206,.061]
  ]
 })
]
function characterRig(kit,style,k=0){
 const {at,box,cir,orb,leaf,part,wire,patch,milk,cream,red,ink,gold,cedar,start,finish}=kit
 const joints=Object.create(null)
 for(const [name,parent,x,y,z] of characterJoints){
  const joint=new T.Group()
  joint.name=name;joint.position.set(x,y,z)
  if(parent)joints[parent].add(joint)
  joints[name]=joint
 }
 const {root}=joints
 root.joints=joints
 // Local transforms are baked once per garment, then the joint moves its entire batch.
 function bind(name,draw){
  start();draw()
  const part=finish(true)
  joints[name].add(part)
  return part
 }
 function carryMail(){
  if(!k){
   root.label=bind('handR',()=>{
    box(cedar,0,0,0,.528,.364,.038)
    box(cream,0,0,.008,.501,.337,.054)
    for(const sign of [-1,1])wire(sign*.23,.137,.042,0,-.016,.042,.027,red)
    box(gold,0,-.014,.071,.108,.108,.031,0,0,.785)
   })
   root.label.position.set(.083,.139,.102)
   root.label.visible=false
  }
  if(!k&&!style.courier&&style.propSet){
   movingProp(kit,root,bind,style.propSet)
  }
  if(!k&&style.charm){
   // A brass s-hook holds the charm high enough to clear the right hand.
   // The opposite side of the pack stays free for an embroidered kite.
   bind('pack',()=>{
    wire(.38,.134,0,.964,.634,.03,.047,cedar)
    wire(.964,.634,.03,1.482,.634,.096,.048,gold)
    orb(cream,.965,.633,.03,.089,.089,.089)
    orb(gold,1.478,.633,.1,.117,.119,.125)
   })
   root.charm=bind('pack',()=>{
    at(0,-.465,0,()=>hangingCharm(kit,style.charm),0,-.205,0,.281)
   })
   root.charm.position.set(1.478,.634,.106)
  }
  if(!k&&style.pennant){
   const {pixels,gold:double,accent}=style.pennant
   root.pennant=bind('pack',()=>{
    wire(-.329,.135,0,-1.529,.739,.137,.034,cedar)
    wire(-1.529,.739,.137,-1.644,1.228,.166,.038,cedar)
    at(-1.651,1.254,.166,()=>{
     const rim=double?gold:cream
     box(cedar,0,0,0,1.142,1.141,.092)
     box(rim,0,0,0,1.076,1.076,.123)
     for(let s of [-1,1]){
      at(0,0,s*.071,()=>patch(pixels,0,0,0,.945),0,s>0?0:Math.PI)
      wire(0,-.472,0,.243*s,-.791,.039,.124,accent)
      orb(rim,s*.253,-.832,.041,.141,.153,.143)
      if(double)orb(gold,s*.434,.513,0,.172,.167,.141)
     }
    },.192,.18,-.116)
   })
  }
 }
 if(!k&&Number.isInteger(style.little)){
  littleResident(kit,root,bind,hideaways[style.little])
  if(style.courier){
   carryMail()
   // Blue canvas messenger bag, twin brass studs, braided strap and
   // a real 8 × 8 patch on the flap when a design is worn below the suit.
   bind('chest',()=>{
    wire(-.429,.423,.452,-.178,.197,.671,.102,'#ed982d')
    wire(-.178,.197,.671,.386,-.204,.688,.107,'#ed982d')
    for(let j=0;j<4;j++)orb(cream,-.274+j*.129,.254-j*.093,.715,.052,.042,.035)
    const panel=style.wearPatch||style.wear?.patch
    const x=panel?.081:.295,y=panel?-.082:-.17
    box('#28436b',x,y,.693,panel?.845:.537,panel?.835:.461,.163)
    box('#286ca6',x,y,.761,panel?.802:.486,panel?.781:.402,.089)
    if(panel)patch(panel,x,y,.817,.735)
    else{
     box(cream,x,y+.051,.837,.417,.242,.064)
     for(const h of [-1,1]){
      wire(x+h*.189,y+.152,.871,x,y+.045,.883,.027,red)
      orb(gold,x+h*.174,y-.091,.832,.052,.054,.04)
     }
     box(gold,x,y+.037,.879,.088,.088,.025,0,0,.785)
    }
   })
  }
  return root
 }
 const [headItem,topItem,legItem,shoeItem,packItem]=!k&&style.items||[]
 const cut=tailorItems(kit)
 const costume=!k&&skinCatalog[style.avatar?.costume||style.baseSuit]
 const trim=topItem?.trim||costume?.trim
  const a=style.avatar||{},hair=a.hair||'#713923',hat=a.hat||red,eyes=a.eyes||0,hs=a.hairStyle||0
  const skin=[a.skin||'#ffcb94','#fff5d8','#f4903b','#c78554','#a96844','#88c474','#ce673c'][k]
  const coat=[style.jacket||'#328be1',style.pip||'#439ac2',cream,'#ffba27','#75b749','#46899a','#994b80'][k]
  const garment=k===0?style.wear:k===1?style.displays?.[0]:null
  const paws=[skin,skin,'#8e4c31',skin,skin,skin,'#81453e'][k]
  const cap=k===3?'#195463':hat,muzzle=k===1?skin:cream,boots=k===3?'#245465':paws

 root.shade=bind('root',()=>part('cs',milk,.052,.043,-.079,1.716,.022,1.292))
 if(k===2||k===6){
  root.tail=bind('chest',()=>{
   if(k===2){
    // A full brush curves back from Fig's apron. Thin cream tufts break
    // the outline of its tip when seen from either side or from behind.
    orb('#af4b2a',-.178,-.231,-.046,.659,.894,.644,0,0,1.239)
    part('h','#db652d',-.632,.023,-.086,.896,1.356,.854,0,0,.648)
    part('e','#fff0c1',-.918,.52,-.111,.733,.969,.768,0,0,.279)
    for(const s of [-1,1])for(let i=0;i<3;i++){
     const u=i*.191-.187
     part('e',cream,-.894+u,.405-.156*u,s*.195-.11,.269,.429,.206,0,0,3.822-i*.138)
     part('e','#ef7333',-.812+u,.187-.286*u,s*.193-.11,.222,.379,.178,0,0,.651-.132*i)
    }
   }else{
    orb('#9b402c',-.094,-.287,.039,.884,.52,.56)
    for(let j=0;j<7;j++){
     const u=j/6,r=.674+.19*Math.sin(u*Math.PI)
     orb(j%2?'#ee8639':'#a2432d',-.184-.757*Math.sin(u*1.435),-.28+.771*(1-Math.cos(u*1.372)),.014-u*.167,r,.563,r,0,0,1.48-1.32*u)
    }
   }
  })
  root.tail.position.set(-.454,.012,-.386)
 }
 if(k===1){
  const up=bind('head',()=>{
   orb(skin,-.108,.473,0,.525,1.412,.437,0,0,.202)
   orb('#fb9284',-.13,.53,.139,.304,1.028,.221,0,0,.202)
   orb('#ffb29c',-.138,.55,.159,.241,.873,.207,0,0,.202)
  })
  up.position.set(-.361,.5,.009)
  const stem=bind('head',()=>{
   orb(skin,.085,.343,0,.511,1.101,.456,0,0,-.235)
   orb('#fa9485',.093,.431,.14,.297,.722,.211,0,0,-.235)
   orb('#ffb6a5',.078,.384,.161,.192,.576,.194,0,0,-.235)
  })
  stem.position.set(.348,.517,.019)
  root.bentEar=bind('head',()=>{
   orb(skin,.17,.003,.084,.792,.473,.472)
   orb('#f6bea0',.194,-.042,.118,.688,.396,.442)
   orb(skin,.17,.024,.127,.749,.413,.46)
   orb(milk,.266,.119,.294,.227,.048,.059,0,0,-.106)
  })
  stem.add(root.bentEar)
  root.bentEar.position.set(.155,.793,.047)
  root.listener=[up,stem]
 }
 bind('chest',()=>at(0,-.99,0,()=>{
  if(topItem){cut.top(topItem);return}
  const low=garment?.f===1?.325:!k&&!garment?.patch?.666:.523
  part('t',coat,0,(1.633+low)/2,0,1.217,1.633-low,1.036)
  if(k&&!garment)return

  for(let s of [-1,1]){
   wire(.245*s,1.497,.408,.412*s,1.267,.464,.1,cream)
   orb(gold,.366*s,1.272,.485,.122,.113,.082)
  }
  if(garment?.f===2)box(milk,0,.946,.419,.949,.917,.13)
  if(garment?.deco===1)for(let j=-3;j<=3;j++)orb(gold,j*.145,low,.427,.193,.159,.118)
  if(garment?.deco===2||k===2)for(let s of [-1,1])orb(red,.162*s,1.487,.46,.363,.274,.136,0,0,s*.477)
  if(garment?.deco===0)for(let s of [-1,1])wire(0,1.319,.467,s*.39,1.59,.338,.119,milk)

  cir(costume?.trim||coat,0,low+.055,0,1.23,.091,1.062)
  if(!garment?.patch&&(k||costume)){
   if(k){
    for(let y of [.731,1.016])orb(gold,0,y,.535,.121,.119,.109)
    if(k===2||k===1)for(let j=-2;j<=2;j++)box(k===1?milk:red,j*.165,.638+(j%2)*.062,.49,.144,.144,.051)
   }else{
    for(let j=-3;j<=3;j++)box(cream,j*.139,.668+Math.sin(j*1.7)*.055,.485,.125,.093,.088)
    wire(-.411,1.479,.434,.531,.712,.535,.175,cedar)
    wire(-.411,1.479,.462,.531,.712,.563,.138,gold)
    for(let j=0;j<5;j++)box(cream,-.316+j*.146,1.412-j*.119,.576,.067,.039,.041,0,0,-.681)
   }
  }
 }))
 if(legItem)bind('hips',()=>cut.waist(legItem))
 if(garment?.patch){
  bind('bib',()=>{
   box(garment.color,0,0,-.075,.847,.854,.114)
   patch(garment.patch,0,0,.014,.789)
  })
 }
 const backing=!k&&style.basePack||garment
 if(packItem)bind('pack',()=>cut.pack(packItem))
 else if(backing?.patch){
  bind('pack',()=>{
   const trim=costume?.trim||gold
   box(cedar,0,0,-.095,1.129,1.089,.412)
   box(backing.color,0,.004,-.245,1.091,1.037,.221)
   for(const s of [-1,1]){
    orb(backing.color,s*.51,-.061,-.136,.307,.559,.416)
    box(trim,s*.554,.007,-.182,.201,.152,.412)
   }
   box(trim,0,.408,-.365,1.082,.241,.118)
   box(cream,0,-.089,-.366,.803,.798,.108)
   // Turning the whole mount keeps asymmetric artwork readable from behind.
   at(0,-.089,-.428,()=>patch(backing.patch,0,0,0,.738),0,Math.PI)
  })
 }else if(!k){
  bind('pack',()=>{
   for(const s of [-1,1]){
    orb('#a8542b',s*.505,-.064,-.137,.358,.512,.42)
    box(gold,s*.549,.002,-.201,.232,.153,.382)
   }
   box('#934126',0,0,-.091,1.186,1.063,.423)
   box('#f29027',0,.017,-.227,1.099,.97,.357)
   box(gold,0,.231,-.407,1.113,.524,.141)
   box('#bc5928',0,.007,-.507,.216,.424,.088)
   box(cream,0,-.053,-.561,.287,.192,.055)
   for(let j=-3;j<=3;j++)box(cream,.14*j,.388,-.486,.076,.04,.032)
  })
  if(!topItem)bind('bib',()=>{
   // Padded satchel with a pleated side, gold flap and turning clasp.
   at(.584,-.142,-.092,()=>{
    part('q','#aa4c28',0,-.057,0,.688,.601,.396)
    part('q','#ff9c28',0,-.038,.034,.659,.573,.393)
    part('q','#934021',0,.073,.12,.697,.338,.313)
    part('q','#ffb12c',0,.084,.132,.699,.334,.301)
    part('q','#97401e',0,-.04,.278,.146,.277,.062)
    part('q','#ffcf4c',0,-.032,.321,.208,.158,.042)
    part('q','#934124',0,-.032,.344,.111,.085,.022)
    box('#ffe397',0,-.031,.359,.029,.075,.013)
    for(const s of [-1,1]){
     orb('#bc4a1f',s*.281,.015,.244,.061,.062,.043)
     orb(cream,s*.281,.019,.269,.036,.036,.023)
     for(let j=0;j<3;j++)box(cream,(.116+j*.062)*s,-.043,.266-j*.004,.028,.014,.034)
     wire(s*.318,.008,.111,s*.31,-.213,.115,.02,'#be662e')
    }
   },0,.239,.117)
  })
 }
 bind('head',()=>{
   part('h',skin,0,-.008,.004,k===5?2.064:k===3?2.026:1.961,k===3?1.661:1.627,1.559)
   if(!k){
    salon.crown(kit,a,headItem||a.hatStyle!==2||style.duty||Number.isInteger(style.work))
   }else{
    for(let s of [-1,1]){
     if(k===1){
      for(let j=0;j<2;j++)wire(s*.633,-.141-j*.072,.692,s*.925,-.156-j*.144,.634,.029,'#db7751')
     }
     if(k===2||k===6){
      const lock=k===2
      for(let a=0;a<2;a++){
       const c=lock?(a?cream:skin):(a?'#bc552b':'#b14a25')
       part('j',c,s*(.841-a*.011),-.167-a*.123,.246,.608-a*.117,.26,.366,0,0,s>0?.154-.32*a:3.114+.32*a)
      }
      if(lock){
       orb(cream,s*.526,-.246,.428,.814,.554,.542,0,0,.067*s)
       part('j',cream,s*.7,-.241,.539,.533,.298,.246,0,0,s===1?.205:2.99)
      }
     }
     if(k===3||k===4){
      orb(skin,s*(k===4?.769:.806),.513,-.046,k===4?.541:.719,k===4?.495:.728,.417)
      orb('#814025',s*.807,.513,.119,k===4?.32:.417,k===4?.303:.429,.23)
     }
    }
    if(k===3){
     part('q',cap,0,.754,-.033,1.61,.603,1.282,-.098,.01,.038)
     cir('#1e4651',0,.624,0,1.709,.192,1.454)
     orb('#322842',0,.538,.517,1.606,.134,1.138)
     orb('#2c6673',0,.565,.513,1.616,.153,1.153)
    }
    if(k===4){
     orb('#688f38',0,.552,-.065,1.968,.843,1.569)
     wire(0,.876,.136,.097,1.221,.119,.098,'#497533')
     wire(.097,1.215,.119,.192,1.287,.143,.098,'#689032')
     orb('#c6d873',.19,1.288,.143,.099,.091,.096)
    }
    if(k===5)for(let s of [-1,1])orb(cedar,s*.436,.57,.387,.758,.746,.459)
    if(k===6)for(let s of [-1,1])orb('#85392c',s*.451,-.008,.633,.539,.614,.236,0,0,s*.314)
    if(k!==5&&k!==1)part('h',muzzle,0,k===2?-.246:-.197,.626,k===3?.876:k===4?1.484:k===6?.879:1.43,k===4?.79:k===2?.78:.811,.456)
    if(k!==5){
     orb(k===1?'#da7371':'#573328',0,-.063,k===1?.808:.854,k===1?.113:.163,.086,.093)
     orb('#ffddbb',-.026,-.043,k===1?.841:.895,.049,.023,.037)
    }
   }
   for(let s of [-1,1]){
    if(!k&&s===1&&a.glasses)salon.glasses(kit,a)
    const x=k===3?.659:k===2?.672:.593
    if(!k&&a.paint&&(s>0||a.paint===1))cheekModel(kit,a,s)
    else{
     const low=!k&&a.glasses
     const z=k===4?.768:k===6?.716:low?.647:.681
     orb(k===3?'#d97148':k===4?'#ee9969':'#ff9784',s*x,low?-.322:-.171,z,.222,.139,.086)
     for(let q of [-1,1])orb('#ffc2a3',s*x+.034*q,low?-.321:-.165,z+.043,.024,.071,.019,0,0,-.356)
    }
    if(k===3||k===2||k===6||k===4)orb(k===3||k===4?'#fed496':cream,s*(k===4?.411:.373),.305,.666,.157,.078,.082,0,0,-s*.244)
    if(k===5)orb('#559e6e',s*.107,-.157,.773,.033,.044,.033)
    if(k===4)for(let j=0;j<2;j++)wire(s*.535,-.213-j*.089,.746,s*1.044,-.18-j*.177,.61,.026,cedar)
   }
   if(!k){
    const rose=salon.tint(skin,-.14)
    orb(rose,0,-.128,.775,.106,.067,.073)
    orb(skin,0,-.105,.791,.111,.054,.071)
    salon.brooch(kit,a.pin)
   }
 })
 if(k===2||k===6){
  root.listener=[]
  for(const s of [-1,1]){
   const ear=bind('head',()=>{
    const fox=k===2,tilt=s*(fox?-.462:-.688)
    at(s*.18,.232,.008,()=>{
     part('e',fox?'#6f3929':cream,0,.052,0,.863,fox?1.079:.877,.628)
     if(fox)part('e',skin,0,-.075,.019,.933,.947,.664)
     else part('e','#ffddaa',0,-.019,.04,.795,.731,.618)
     part('e',fox?'#ffecbd':'#703226',0,.046,.179,.593,fox?.805:.613,.381)
     part('e',fox?'#e58f56':'#a6533b',0,-.059,.254,.364,fox?.533:.468,.29)
     part('e',fox?'#ffecbd':'#6e3425',.066*s,.012,.279,.311,.311,.195,0,0,-s*.55)
    },-.114,0,tilt)
   })
   ear.position.set(s*.459,k===2?.471:.461,-.017)
   root.listener.push(ear)
  }
 }
 if(!k){
  salon.tails(kit,root,bind,a)
  if(!a.glasses)root.brows=bind('head',()=>{
   for(const s of [-1,1])orb(salon.tint(hair,-.21),s*.382,.214,.742,.205,.058,.061,0,0,-s*.137)
  })
 }
 root.mouth=bind('head',()=>{
  if(!k&&a.pacifier){
   // A round shield, a coloured button and the ring that hangs from it.
   orb('#2f8fd0',0,-.02,.868,.345,.262,.066)
   orb('#7fd3ff',0,-.01,.892,.303,.222,.066)
   orb('#fffdf2',0,-.01,.952,.15,.137,.066)
   for(let i=0;i<10;i++){
    const p=i*Math.PI/5,q=(i+1)*Math.PI/5
    wire(.158*Math.sin(p),-.17+.172*Math.cos(p),1.005,.158*Math.sin(q),-.17+.172*Math.cos(q),1.005,.052,'#ff9d1f')
   }
   return
  }
  if(!k&&a.mouth)return salon.lipsModel(kit,a.mouth,skin)
  const smile=['#965637','#643e30'].includes(skin)?'#381d32':'#733441'
  if(k===3){
   wire(0,.067,.901,0,-.014,.901,.026,smile)
   for(let s of [-1,1]){
    wire(0,-.009,.902,s*.083,-.084,.896,.029,smile)
    wire(s*.081,-.084,.898,s*.164,-.021,.889,.032,smile)
   }
   return
  }
  // A curved lower lip tucks underneath the cheeks. A short upper edge
  // keeps the corners connected when the mouth widens during speech.
  const width=[.235,.286,.294,0,.329,.312,.287][k],height=[.147,.204,.205,0,.213,.176,.205][k]
  const west=width*.452
  part('m',smile,0,-height*.124,.856,width,height*1.636,.079)
  for(const s of [-1,1]){
   orb(smile,s*west,.034,.865,.048,.052,.038)
  }
  orb('#ff8a83',0,-height*.582,.884,width*.604,height*.369,.044)
  orb('#ffb094',-.024,-height*.53,.908,.069,.023,.01)
 })
 root.mouth.position.set(0,k===3?-.17:k?-.182:-.221,k===0||k===5||k===1?-.064:0)
 const faceZ=!k&&a.glasses?.849:k===6?.794:.749
 root.smile=bind('head',()=>{
  for(let s of [-1,1])for(let dir of [-1,1]){
   wire(s*.36,.045,faceZ,s*.36+.137*dir,-.044,faceZ,.064,ink)
  }
 })
 root.smile.visible=false
 bind('eyes',()=>at(0,k?.077:0,k?-.017:0,()=>{
  const eye=k?0:eyes
  for(let s of [-1,1]){
   if(eye>=4){
    salon.gaze(kit,a,s,faceZ)
   }else if(eye===1){
    for(let dir of [-1,1])wire(s*.36,.045,faceZ,s*.36+.125*dir,-.044,faceZ,.064,ink)
   }else{
    const z=faceZ
    const gap=k===4?.442:k===1?.415:k===5?.427:.379
    const x=s*gap
    orb('#3e2428',x,.014,z,eye===3?.163:k?.191:.21,eye===3?.356:k===1?.317:.331,.129)
    orb('#2e1924',x,.054,z+.033,eye===3?.152:.178,.241,.093)
    const iris=irisPaints[k?0:a.iris||0]||irisPaints[0]
    orb(iris[2],x,-.068,z+.059,.129,.101,.034)
    orb(iris[3],x+.016,-.085,z+.071,.078,.05,.018)
    orb(milk,x-.027,.091,z+.073,.071,.077,.039)
    orb(milk,x+.043,-.039,z+.081,eye===2?.059:.028,eye===2?.064:.031,.028)
   }
  }
 }))
 if(k)root.smile.position.y=.077
 if(style.duty==='hospital')bind('hat',()=>clinicCap(kit))
 else if(!k&&Number.isInteger(style.work))bind('hat',()=>workWear.hat(kit,style.work))
 else if(headItem)bind('hat',()=>cut.hat(headItem))
 else if(!k&&a.hatStyle!==2)bind('hat',()=>{
  part('h',hat,0,.16,-.079,2.139,1.15,1.974)
  cir(hat,0,.031,0,2.123,.198,2.012)
  if(a.hatStyle===1)orb(cream,0,.701,-.057,.48,.454,.48)
  else{
   orb('#983431',0,-.032,.677,1.842,.149,1.105)
   orb(hat,0,-.002,.679,1.868,.149,1.113)
   orb(gold,0,.722,-.061,.278,.144,.284)
  }
  for(let i=-6;i<=6;i++){
   const a=i*.201
   box(cream,Math.sin(a)*1.053,.056,Math.cos(a),.123,.041,.054,0,a)
  }
  at(0,.344,.893,()=>{
   part('q','#b44b23',0,0,0,.404,.397,.119)
   part('q','#ffc55a',0,.011,.027,.373,.37,.12)
   part('q',cream,0,.01,.078,.274,.27,.06)
   part('q',costume?.trim||'#21b8c7',0,.01,.11,.198,.194,.04)
   for(let s of [-1,1])for(let j=-1;j<=1;j++){
    box(milk,s*.149,.012+j*.102,.087,.017,.047,.024)
    box(milk,j*.102,.012+s*.149,.087,.047,.017,.024)
   }
   orb(milk,-.048,.054,.139,.064,.044,.017)
  },-.357,0,.785)
 })
 for(let s of [-1,1]){
  const side=s<0?'L':'R'
  if(costume&&!headItem)bind('ear'+side,()=>{
   if(costume.ears==='point'){
    part('p',hat,0,.337,.04,1.051,1.183,.91)
    part('p',cream,0,.351,.199,.722,.821,.679)
    orb('#7e4038',0,.834,.047,.251,.31,.218)
    return
   }
   if(costume.ears==='fin'){
    for(let i=-1;i<=1;i++){
     orb(costume.trim,s*.466,.032+i*.336,0,.896,.299,.44,0,0,(i*.576+.233)*s)
     orb(cream,s*.516,.047+i*.371,.218,.182,.083,.033)
    }
    return
   }
   const long=costume.ears==='long'
   orb(long?hat:ink,0,.329,0,.739,long?1.462:.783,.481)
   orb(long?cream:'#916877',0,.36,.178,.419,long?1.097:.461,.236)
  })
  bind('shoulder'+side,()=>{
   orb(coat,.059*s,-.165,0,.421,.546,.472,0,0,.197*s)
   orb(trim||gold,.202*s,-.198,.114,.108,.111,.093)
  })
  bind('elbow'+side,()=>{
   orb(coat,.039*s,-.054,0,.373,.283,.406)
   orb(trim||cream,.053*s,-.134,0,.39,.163,.421)
  })
  bind('hand'+side,()=>{
   orb(paws,.016*s,-.028,0,.337,.366,.372)
   orb(paws,-.081*s,-.011,.143,.167,.181,.168)
  })
  if(!k){
   const fingers=bind('hand'+side,()=>{
    for(let i=-1;i<=1;i++)orb(paws,.016*s+.095*i,-.169,.04,.116,i===0?.26:.214,.144,0,0,.22*i)
   })
   fingers.visible=false
   root['fingers'+side]=fingers
  }
  bind('thigh'+side,()=>{
   orb(k?boots:a.pants,0,-.116,0,.38,.421,.421)
   if(legItem)cut.leg(legItem,s)
   else if(!k)cir('#2e3654',0,-.189,0,.382,.111,.424)
  })
  bind('knee'+side,()=>orb(k?boots:cream,0,-.061,0,.335,.314,.381))
  bind('shoe'+side,()=>{
   if(shoeItem)cut.shoe(shoeItem,s)
   else if(k)orb(boots,.034*s,.016,.067,.496,.327,.579)
   else{
    orb(costume?.sole||'#e74435',0,.062,.042,.473,.357,.641)
    orb(cream,0,-.057,.058,.491,.182,.685)
    for(let i=0;i<2;i++)box(milk,0,.176-i*.038,.239+i*.064,.241,.034,.056,.453)
   }
  })
 }
 carryMail()
 finishCourier(kit,root,bind,{k,skin,paws,coat,cap,hair,hat,headItem,topItem,legItem,shoeItem,packItem,costume,garment,a,work:style.work})
 if(!k&&style.duty)staffTools(kit,root,bind,style.duty)
 return root
}

// Gesture timing is shared by the 3D and pixel characters and their mirrors.
// Cues are seconds from the start of an action, independent of frame rate.
function gestureEase(age,from,to){
 const u=Math.max(0,Math.min(1,(age-from)/(to-from)))
 return u*u*(3-2*u)
}
function handGesture(hello=-1,joy=-1){
 // Wind up, lift, wave twice, then let the hand settle after the elbow.
 const wave=gestureEase(hello,.06,.34)-gestureEase(hello,1.18,1.57)
 const phase=(hello-.34)*13.4
 const sweep=wave*Math.sin(phase),wrist=wave*Math.sin(phase-.82)
 const tuck=gestureEase(hello,0,.10)-gestureEase(hello,.11,.26)
 // A two-foot jump with a small crouch on either side of the arc.
 const cheer=gestureEase(joy,.16,.37)-gestureEase(joy,.73,1.16)
 const flight=Math.max(0,Math.min(1,(joy-.255)/.49))
 const jump=4*flight*(1-flight)
 const dip=gestureEase(joy,0,.15)-gestureEase(joy,.15,.255)+
  .82*(gestureEase(joy,.745,.844)-gestureEase(joy,.844,1.05))
 return {wave,sweep,wrist,tuck,cheer,jump,dip}
}
// A short performance has anticipation, a held expression and an easy
// release. The same sampled values draw a courier, a visitor or a tiny sprite.
function feeling(action,age){
 if(!['thank','dance','wow','hug','sing','dream','chat'].includes(action)||age<0||age>2.48)return null
 const ease=(a,b,c,d)=>gestureEase(age,a,b)-gestureEase(age,c,d)
 const f=ease(0,.29,1.91,2.42),beat=Math.sin(age*7),bop=Math.cos(age*14)
 const sway=Math.sin(age*4.6)
 const bow=action==='thank'?ease(.15,.59,1.24,1.95):0
 const dance=action==='dance'?f:0
 const wow=action==='wow'?ease(.05,.23,1.56,2.24):0
 const hug=action==='hug'?ease(.11,.55,1.74,2.35):0
 const sing=action==='sing'?f:0,dream=action==='dream'?f:0
 return {
  bow,dance,wow,hug,sing,dream,beat,bop,sway,
  lean:.44*bow-.16*wow+.17*dream+.092*hug,
  tilt:.18*dance*beat+.116*sing*sway-.26*dream+.135*hug,
  nod:.24*bow+.098*dream-.073*wow-.098*sing-.072*dance*bop,
  dip:.62*bow+.26*dream+.18*wow+.16*hug+dance*(.19+.24*(1-bop)),
  squint:Math.max(dream,bow),grin:Math.max(sing,dance,hug),
  voice:Math.max(wow,sing*(.55+.45*Math.sin(14.1*age)),dream*.38),
  cradle:Math.max(bow*.69,hug),pop:wow*.81,
  phase:age*7,shift:.061*dance*beat
 }
}
function mirrorMotion(action,time,calm,role=0,held){
 if(calm)return {walk:0,stride:0,role}
 if(action==='use'){
  if(held)return {feel:propMotion(held,time%2.96),walk:0,stride:0}
  action='wave'
 }
 if(action==='chat'){
  // A short hello, a pause, then the character's own working gesture.
  // After the first sentence the listener breathes and occasionally nods.
  const beat=time*(1+.06*(role%4)),cycle=beat%7.9
  const ease=(a,b,c,d)=>gestureEase(beat,a,b)-gestureEase(beat,c,d)
  const show=gestureEase(cycle,1.64,2.15)-gestureEase(cycle,3.09,3.73)
  const listen=gestureEase(cycle,5.43,5.82)-gestureEase(cycle,5.82,6.54)
  const moving=ease(.15,.44,1.28,1.44)+ease(1.65,1.85,2.95,3.27)
  const speech=moving*(.55+.28*Math.cos(beat*21.8)+.17*Math.sin(beat*12.67))
  const face=feeling('chat',0)
  return {...handGesture(beat),role,near:.76,gesture:show,workPhase:cycle-1.64,walk:0,stride:0,
   feel:{...face,voice:speech,nod:.141*listen+.039*speech-.07*show,
    tilt:.054*show-.074*listen,grin:ease(3.1,3.45,3.84,4.29)}}
 }
 const cycle=time%2.19
 const gesture=handGesture(action==='wave'?cycle:-1,action==='cheer'?cycle:-1)
 return {...gesture,role,feel:feeling(action,time%2.85),walk:action==='walk'?gestureEase(time,0,.14):0,stride:time*2*Math.PI/.72}
}

// Solve the thigh and shin in the local YZ plane. Heights come from the
// rolling sole ellipse, so the supporting shoe stays on the ground as the
// other heel lifts. The ankle is .061 forward in the knee's rest transform.
const shinLength=Math.hypot(.206,.061),ankleBias=Math.atan2(.061,.206)
// The outdoor pace exceeds what a short leg can cover while planted
// for half a cycle. Model a run, with a short support window centered
// under each hip, then a flight and a folded trailing knee. Pace is the
// distance per step in world space. Unit converts to the doll's scale.
function strideFrame(phase,pace,unit){
 const rate=pace/(Math.PI*unit),support=.228/rate
 const centre=phase-Math.PI/2-support
 const planted=Math.abs(Math.asin(Math.sin(centre)))
 const s=Math.max(0,(planted-support)/(Math.PI/2-support))
 const air=Math.sin(s*Math.PI/2)**2
 const load=Math.cos(centre)**4
 return {centre,air,load,
  right:runFoot(centre,rate,support),
  left:runFoot(centre+Math.PI,rate,support)}
}
function runFoot(centre,rate,support){
 const u=Math.atan2(Math.sin(centre),Math.cos(centre))
 const clearance=Math.max(0,Math.abs(u)-support),ratio=clearance/(Math.PI-support)
 const leading=u<0,arc=1-Math.cos(ratio*Math.PI),rear=leading?0:Math.sin(ratio*Math.PI)**2
 // On approach the leg slows in front, then the ankle travels backwards
 // at exactly the velocity of the root. The toe stays flat for support.
 const z=clearance===0?-rate*u:-Math.sign(u)*(.228+.081*(1-Math.exp(-rate*clearance/.081)))*(1-.5*arc)
 const pitch=.42*rear+.093*arc-(leading?.153*Math.sin(ratio*Math.PI)**2:0)
 return {z,pitch,clearance:.096*arc+.139*rear}
}
function poseLeg(j,side,sign,stride,walk,jump,dip,run){
 const reach=sign*Math.sin(stride)*walk
 const roll=sign*Math.cos(stride)*walk
 const lift=Math.max(0,roll)
 const foot=run&&(sign>0?run.right:run.left)
 const toe=(foot?foot.pitch*walk:-.16*reach+.25*lift)+.32*jump
 const cs=Math.cos(toe),sn=Math.sin(toe)
 const sole=.005+.057*cs+.058*sn+Math.hypot(.091*cs,.342*sn)
 const plant=j.root.tread&&foot?walk:1
 const clear=foot?plant*walk*(foot.clearance+.121*run.air):.144*lift
 const z=.061*(1-walk)+(foot?foot.z*walk:.265*reach+.079*lift)-.066*dip+sign*.14*jump
 const hip=.239*sign-(foot?j.hips.position.x*walk:0)
 const tread=j.root.tread?.(j.root,hip+j.hips.position.x,z)||0
 const y=j.hips.position.y-sole-clear-tread-jump*(sign>0?.54:.43)
 const bend=Math.acos(Math.min(1,Math.max(-1,(y*y+z*z-.235**2-shinLength**2)/(.47*shinLength))))
 const thigh=-Math.atan2(z,y)-Math.atan2(shinLength*Math.sin(bend),.235+shinLength*Math.cos(bend))
 j['thigh'+side].position.x=hip
 j['thigh'+side].rotation.set(thigh,0,.33*sign*jump)
 j['knee'+side].rotation.set(bend+ankleBias,0,0)
 j['shoe'+side].rotation.x=toe-thigh-bend-ankleBias
 // Amount by which this ankle would exceed full leg extension.
 if(j.root.tread&&!jump)return Math.max(0,y-Math.sqrt(Math.max(0,(.232+shinLength)**2-z*z)))
 return 0
}

// A trade is recognisable even on a small screen. The same accents move
// the 3D wrist and the pixel paw, including the beats inside the held pose.
function tradeGesture(m){
 const {role,gesture:g=0,near=0,workPhase:t=0}=m
 if(!role||role>6)return null
 const beat=Math.sin(t*(role===2?9:role===4?6:4.61))
 const press=g*beat
 // Letters, bamboo steamer, lantern, pear, trowel, pinwheel.
 // Even at rest a baker balances a full tray and a keeper keeps the
 // glass off the ground. Lifts are measured relative to those poses.
 const rest=[0,.423,.408,.287,.324,.223,.228][role]
 const feel=m.feel||{},step=(m.walk||0)*Math.sin(m.stride||0)
 const cheer=m.cheer||0
 const lift=rest+[0,.48,.478,.758,.556,.789,.478][role]*g+.068*near+
  .053*step+.148*cheer+.109*(feel.dance||0)*(feel.beat||0)+.104*(feel.sing||0)+.079*(feel.cradle||0)
 const accent=[0,.05,.061,.037,.113,.092,.041][role]*press
 return {lift:lift+accent,beat:press,
  angle:[0,-.17,.044,.29,-.15,.47,.33][role]*press,
  reach:[0,.22,.29,.058,.37,.122,.139][role]+[0,.505,.68,.217,.577,.665,.27][role]*g,
  nod:[0,.103,.164,.228,.251,.111,-.063][role]*g+.063*press,
  glance:g*[0,.46,.31,.614,.47,.592,.447][role],
  smile:role===2&&g>.65&&beat<-.31,
  gleam:g*(.65+.35*Math.cos(t*6.28)),puff:(t*.957)%1}
}
function tradeArm(j,role,work,gesture,breath,wave){
 const {lift,reach,beat}=work
 const arm=j.shoulderL
 const flare=role===6?.838:role===2?.578:role===3?.584:.456
 const high=role===3?.38*wave:0
 arm.position.x-=.048+.071*gesture
 arm.position.z+=.114+.129*gesture+(role===4?.118:0)
 arm.rotation.set(-.179-.387*reach,.085+.128*reach,
  -flare-.94*lift-.07*breath-high)
 j.elbowL.rotation.set(-.298-.44*reach-.123*beat,.15,-.109-.184*lift)
 j.handL.rotation.set(-.126+.313*reach,-.007+.12*beat,.143*gesture)
}
// A tray remains level and a lantern hangs downward in the photo booth
// as well as at work. Set the prop only after the last elbow adjustment.
function carryTrade(rig,j,role,work,gesture,breath,idle){
 const prop=rig.prop
 prop.quaternion.copy(j.chest.quaternion).multiply(j.shoulderL.quaternion)
  .multiply(j.elbowL.quaternion).multiply(j.handL.quaternion).invert()
 prop.rotateZ((work?.angle||0)+.03*idle)
 prop.rotateX(role===5?-.26*gesture:.046*breath)
 prop.rotateY(role===1?-.245*gesture:role===6?-.133:.123*(work?.beat||0))
}
// Absolute poses keep the same joints usable for every garment and visitor.
// A hand may keep swinging as the torso settles and the shoes come to rest.
function poseCharacter(rig,time,stride=0,wave=0,pitch=-.37,rest=false,walk=stride!==0?1:0,motion={}){
 const j=rig.joints
 const {sweep=wave*Math.sin(time*13),wrist=wave*Math.sin(time*13-.8),tuck=0,cheer=0,
  jump=0,turn=0,drive=walk,role=0,gesture=0,near=0,reach=0,fold=0}=motion
 const f=motion.feel
 const action=f?.tool&&f.tool.set.i===rig.heldNumber?f.tool:null
 const work=rig.trade===role&&rig.prop?tradeGesture(motion):null
 const dip=(motion.dip||0)+(f?.dip||0)
 const run=motion.pace&&motion.unit&&walk&&!motion.seated&&!f?.dance?
  strideFrame(stride,motion.pace,motion.unit):null
 if(run)stride=run.centre+Math.PI
 const step=Math.sin(stride)*walk,swing=Math.cos(stride)*walk
 const idle=rest?0:Math.sin(time*2.77),breath=rest?0:Math.sin(time*2.77-.64)
 const look=rest?0:Math.sin(time*.87)*Math.sin(time*.39)*(1-drive)*(1-near)
 const joy=Math.max(wave,cheer,.54*fold)
 const kneel=role===4?gesture:role===3?near*.47:0
 const crouch=dip+.37*tuck+.56*kneel+.87*reach
 const bearing=work?[0,.047,-.061,.035,-.039,.059,-.042][role]*(1-gesture)*(1-wave):0
 const roll=bearing+(f?.tilt||0)+.047*swing-.071*turn+.106*wave+.024*sweep+.024*idle
 const lean=(f?.lean||0)+.105*drive+.164*(walk-drive)+.188*crouch-.08*jump
 const twist=(work?.076-.102*gesture:0)+(f?.dance||0)*.16*(f?.beat||0)+.173*step+.171*turn-.125*wave-.22*reach
 j.hips.position.set((f?.shift||0)+.038*swing-.052*wave+.062*turn,
  .594+(run?walk*(-.057-.041*run.load+.121*run.air):-.104*step*step-.012*swing*swing)+.391*jump-.13*crouch,0)
 j.chest.position.y=.396+.023*idle-.049*dip
 j.chest.rotation.set(lean,twist,roll)
 j.head.rotation.set(pitch+(f?.nod||0)+.026*breath-.073*drive+.052*swing-.103*joy+.063*gesture+.24*reach,
  (action?.look||0)-.13*step+.36*turn+.19*look+.078*wave,
  -.61*roll+(f?.tilt||0)*.53+.084*gesture+.026*breath+.035*wrist)
 const beat=(time+(rig.islander||0)*.137)%7.81
 const blink=rest?0:Math.max(0,1-Math.min(Math.abs(beat-2.92),Math.abs(beat-6.6),Math.abs(beat-6.93))/.115)
 if(work){
  j.head.rotation.y-=work.glance+.041+.26*bearing
  j.head.rotation.x+=work.nod
  j.head.rotation.z+=.054*work.beat-1.328*bearing
 }
 rig.smile.visible=jump>.4||!!(f&&f.grin>.72)||!!work?.smile
 j.eyes.visible=!rig.smile.visible
 j.eyes.scale.y=(1-Math.max(blink,f?.squint||0)*.92)*(1-.18*wave-.42*jump+.13*(f?.wow||0))
 j.eyes.position.set(.052*turn+.039*look+.101*(action?.look||0),.021*joy-.018*gesture-.065*(action?.hold||0),0)
 if(work)j.eyes.position.x-=.064*work.glance
 const talk=f?.voice||0
 rig.mouth.scale.set(1+.112*joy-.204*talk,.827+.192*joy+.044*idle+.244*talk-.23*(f?.squint||0),1)
 const shadow=1-.26*jump-.074*(run?.air||0)*walk
 rig.shade.scale.set(shadow,1,shadow)
 j.pack.position.y=.04+.031*drive*Math.cos(stride*2-.92)-.046*jump+.05*dip
 j.pack.rotation.set(.129*step+.05*jump,-.062*turn,-.081*swing)
 j.bib.rotation.z=-.033*step
 j.hat.rotation.x=-.024*swing+.052*dip
 if(rig.locks)for(const {tail,s,pony} of rig.locks){
  // Rotation about the hair band trails the head. A ponytail swings at
  // the back, twin braids move in opposition to the shoulders.
  const waveBack=Math.sin(stride-.81)*walk
  tail.rotation.set(.078*idle+.263*drive+.115*jump+.111*s*waveBack,
   -.161*turn+.138*swing+.086*step,
   (pony?.16:.093)*waveBack+.129*turn+.037*breath+s*(.077*joy+.1*jump))
 }
 if(rig.brows)rig.brows.position.y=.032*wave+.04*(f?.wow||0)-.025*(f?.squint||0)+.014*(f?.voice||0)
 if(rig.bentEar){
  // A flexible tip rotates around the end of the pink lining. It never
  // translates away from the ear, even through the whole waving arc.
  const attention=Math.max(gesture,wave)
  rig.bentEar.rotation.set(.128+.09*idle,-.233+.096*breath,-.498+.84*attention+.089*breath+.083*wrist)
 }
 if(rig.listener)for(const [i,ear] of rig.listener.entries()){
  const side=i===0?-1:1
  ear.rotation.set(.046*idle-.068*gesture,.064*breath,
   side*(.043*idle-.065*joy)+.081*gesture+.044*wave)
 }
 if(rig.tail)rig.tail.rotation.set(.07*idle,.21*breath-.19*gesture,-.31*wave-.135*idle)
 if(rig.wingR)for(let s of [-1,1])rig[s>0?'wingR':'wingL'].rotation.set(.03*breath,s*(.127+.223*idle+.61*jump),s*(.12*idle+.332*wave))
 if(rig.charm)rig.charm.rotation.set(.184*swing+.13*breath,-.171*step+.035*idle,.098*idle+.177*step-.261*turn)
 if(rig.pennant)rig.pennant.rotation.set(.058*idle,.098*step,.082*breath+.043*step)
 if(rig.prop){
  const active=Math.max(wave,cheer,gesture)
  rig.prop.rotation.set(.08*breath,.29*idle,.086*idle-.163*active)
  if(rig.turbine)rig.turbine.rotation.z=rest?.32:time*2.4+2*gesture
 }
 if(rig.label){
  rig.label.visible=reach>.79||fold>.61
  rig.label.scale.setScalar(.34+.66*Math.max(reach,fold))
  rig.label.rotation.set(.93*reach+.64*fold,.25*fold,-.23*reach)
 }
 let lower=0
 for(const side of ['L','R']){
  const sign=side==='L'?-1:1,front=sign*Math.sin(stride)*drive
  const hello=side===(motion.leftWave?'L':'R')||role===3?wave:0
  const sweepArm=side==='R'?sweep:role===3?-sweep:0
  // Pip sorts letters with both hands. Fig counts with a paw. Nori
  // traces a stream, Tess turns a palm up and Kit checks the breeze.
  const task=gesture*(sign>0||role===1?1:.28)
  const trace=role===4?task*Math.sin(time*5):0
  const tap=role===2?task*Math.sin(time*9):0
  const high=role===6||role===7?task:0
  j['ear'+side].rotation.set(-.087*swing+.075*jump,0,-sign*(.252+.094*step+.041*breath+.074*joy))
  const shoulder=j['shoulder'+side]
  shoulder.position.set(sign*(.492+.109*(hello+cheer)),.397+.084*(hello+cheer)-.05*crouch,.123*(hello+cheer))
  const gather=sign>0?reach+.31*fold:0
  shoulder.rotation.set(.658*front+.31*crouch-.62*task-1.23*gather,-sign*(.35*hello+.21*cheer),
   sign*(.156+.042*idle+1.36*hello+.107*sweepArm+1.53*cheer+.88*high+.39*trace+.15*task+.28*reach))
  j['elbow'+side].rotation.set(-.139-.43*Math.max(0,-front)-.48*task+.34*tap-(sign>0?.84*fold:0),
   sign*(.15*turn-.58*task),sign*(.465*hello+.36*sweepArm+.318*cheer+.19*high))
  j['hand'+side].rotation.set(.206*sign*swing+.18*wrist,sign*(.41*hello+1.05*task),
   sign*((.83+.33*wrist)*hello+.56*cheer-.17*front+.042*idle))
  if(f){
   const {cradle=0,pop=0,dream=0,dance=0,beat=0,sing=0,sway=0}=f
   const raise=pop+.55*dream+(action?0:dance)*(.62+.39*sign*beat)+sing*(.35+.22*sign*sway)
   const elbow=j['elbow'+side].rotation,hand=j['hand'+side].rotation
   shoulder.position.z+=.157*cradle
   shoulder.position.x-=sign*.097*cradle
   shoulder.rotation.x-=.82*cradle+.61*pop+.37*sing+.58*dream
   shoulder.rotation.y-=sign*(.24*pop+.126*cradle)
   shoulder.rotation.z+=sign*(1.19*raise-.16*cradle)
   elbow.x-=.81*cradle+.79*pop+.18*sing+.58*dream
   elbow.z+=sign*(.47*raise-1.03*cradle)
   hand.y+=sign*(.41*raise-.57*cradle)
   hand.z+=sign*(.44*raise+.29*cradle)
  }
  if(work&&side==='L')tradeArm(j,role,work,gesture,breath,wave)
  if(work&&side==='R'){
   const relax=(1-gesture)*(1-wave)
   shoulder.rotation.x-=[0,.193,.247,.052,.352,.226,.142][role]*relax
   shoulder.rotation.z+=[0,.071,.101,.166,-.053,.113,.158][role]*relax
   j.elbowR.rotation.x-=[0,.215,.121,.178,.576,.237,.191][role]*relax
   j.elbowR.rotation.z-=[0,.092,.051,.117,.296,.094,.177][role]*relax
  }
  if(action)propArm(action,side,shoulder,j['elbow'+side].rotation)
  if(side==='L'&&rig.souvenir){
   // Keep the prop facing out on the palm through a stride. Bend the
   // elbow for the grip. The right hand still waves and takes mail.
   const hand=j.handL.rotation,elbow=j.elbowL.rotation
   shoulder.rotation.z-=.285
   shoulder.rotation.x*=.572
   elbow.x-=.344
   hand.x=-.8*(shoulder.rotation.x+elbow.x)+.094*swing
   hand.y=.247-.773*(shoulder.rotation.y+elbow.y)+.066*idle
   hand.z=-.724*(shoulder.rotation.z+elbow.z)+.194+.046*breath
   moveProp(rig,action,motion.seated)
  }
  const fingers=rig['fingers'+side]
  if(fingers){
   fingers.visible=hello+cheer>.35
   fingers.scale.y=.42+.58*(hello+cheer)
  }
  if(f?.dance)poseLeg(j,side,sign,f.phase+.5*Math.PI,.52*f.dance,jump,crouch)
  else lower=Math.max(lower,poseLeg(j,side,sign,stride,walk,jump,crouch,run))
 }
 // When the front foot lands lower, sink the hips just enough to
 // reach it. Solve the supporting knee again at its existing contact.
 if(lower){
  j.hips.position.y-=lower
  poseLeg(j,'L',-1,stride,walk,jump,crouch,run)
  poseLeg(j,'R',1,stride,walk,jump,crouch,run)
 }
 if(work){
  // Keep the tray and lamp upright as the elbow bends. The pivot still
  // belongs to the left palm. The rotor is attached to the end of its stick.
  carryTrade(rig,j,role,work,gesture,breath,idle)
 }
 if(rig.tradeAccent){
  const item=rig.tradeAccent
  const amount=work&&work.gleam
  item.visible=amount>.016
  if(item.visible){
   const vapor=role===2
   const cycle=work.puff
   item.scale.setScalar(vapor?gesture*Math.sin(Math.PI*cycle):amount)
   item.rotation.z=vapor?-.18*work.beat:.345*work.beat
   item.position.copy(item.base)
   if(vapor){
    item.position.y+=.383*cycle
    item.position.x+=.135*work.beat
   }
  }
 }
 if(rig.islander!=null)poseIslander(rig,time,rest,motion)
}

// Bench height, hip depth and the two grips in the moving seat's frame.
// Keep the geometry and the passenger on the same measurements, even at
// the ship's reversals or when the outside hand is waving.
const rideFittings={
 wheel:  {y:.202,z:.049,grip:[.373,.548,.466]},
 lantern:{y:.205,z:-.035,grip:[.326,.476,.345]},
 boat:   {y:.204,z:.022,grip:[.319,.482,.365]},
 coaster:{y:.184,z:.047,grip:[.387,.489,.413]},
 ship:   {y:.199,z:.037,grip:[.382,.505,.425]}
}
function passengerGrip(j,f,scale,s,side,hold){
 if(hold<=0)return
 const upper=j['shoulder'+s],elbow=j['elbow'+s],hand=j['hand'+s]
 const [gx,gy,gz]=f.grip
 // Solve in chest coordinates. Allow the shoulder to roll forward a
 // little before the elbow reaches full extension, keeping bone lengths.
 const target=new T.Vector3(side*gx,gy-f.y,gz-f.z).multiplyScalar(1/scale)
 target.sub(j.chest.position).applyQuaternion(j.chest.quaternion.clone().invert())
 const root=new T.Vector3(side*.494,.341,.122)
 const dir=target.sub(root)
 const a=elbow.position.length(),b=hand.position.length()
 const reach=dir.length(),span=Math.max(Math.abs(a-b)+.005,Math.min(reach,a+b-.007))
 dir.normalize()
 root.addScaledVector(dir,reach-span)
 const along=(a*a+span*span-b*b)/(2*span)
 const pole=new T.Vector3(.688*side,-1,.074)
 pole.addScaledVector(dir,-dir.dot(pole)).normalize()
 const arm=dir.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)))
 const fore=dir.clone().multiplyScalar(span).sub(arm)
 const start=upper.quaternion.clone().setFromUnitVectors(elbow.position.clone().normalize(),arm.normalize())
 const end=elbow.quaternion.clone().setFromUnitVectors(hand.position.clone().normalize(),fore.normalize())
 upper.position.lerp(root,hold)
 upper.quaternion.slerp(start,hold)
 elbow.quaternion.slerp(start.invert().multiply(end),hold)
 hand.quaternion.slerp(end.invert(),hold)
}
// Feet hang freely when seated. On a pony the knees open around the saddle,
// while a passenger on a bench kicks a foot forward at the end of a swing.
function posePassenger(actor,ride,seat){
 const {id,time:t,still,wave=0}=ride
 const j=actor.joints,pony=id==='lantern',wheel=id==='wheel',train=id==='coaster',ship=id==='ship'
 const beat=still?0:Math.sin(t*(pony?2.66:2.18)),sway=still?0:Math.sin(t*1.41)
 const hello=wave*seat,fit=ride.p&&rideFittings[id],duck=id==='boat',leftWave=pony||train||duck
 poseCharacter(actor,t,0,hello,0,still,0,{seated:true,leftWave,...handGesture(ride.waveClock??-1)})
 actor.shade.visible=seat<.021
 j.hips.position.set(0,.594,0)
 j.chest.rotation.x=seat*((pony?.081:0)+.037*beat)
 j.chest.rotation.y+=seat*(pony?-.148:wheel?.034*sway:duck?-.084:.084)
 j.head.rotation.x+=seat*((wheel?-.143:pony?-.157:-.287)+.032*beat)
 j.head.rotation.y+=seat*((pony?-.478:wheel?.122:duck?-.403:.403)+.073*sway)
 if(train){
  const {x:grade,z:bank}=actor.parent.rotation
  j.chest.rotation.set(.102*seat,-.117*seat,-bank*.191*seat)
  j.head.rotation.x-=seat*(.082+.533*grade)
  j.head.rotation.y-=.836*seat
  j.head.rotation.z-=.212*bank*seat
 }else if(ship){
  const roll=actor.parent.parent.rotation.z
  j.chest.rotation.z-=.227*roll*seat
  j.head.rotation.z-=.286*roll*seat
  j.chest.rotation.y-=.119*seat
  j.head.rotation.y-=.324*seat
  j.head.rotation.x+=.112*seat
 }
 if(fit)j.pack.position.y+=.128*seat
 j.pack.rotation.x=.063*beat*seat
 for(const [i,s] of ['L','R'].entries()){
  const side=i?1:-1,kick=still?0:Math.sin(t*3.16+Math.PI*i)*(fit&&!wheel?.22:1)
  const thigh=j['thigh'+s],knee=j['knee'+s],shoe=j['shoe'+s]
  if(pony)thigh.position.x+=side*.174*seat
  thigh.rotation.x+=seat*((pony?-.947:fit?wheel?-1.462:-1.596:-1.421)-thigh.rotation.x-.083*kick)
  thigh.rotation.z=side*(pony?1.17:.184)*seat
  knee.rotation.z=pony?-side*.931*seat:0
  knee.rotation.x+=seat*((pony?.876:fit?wheel?1.279:.896:1.323)-knee.rotation.x+.323*kick)
  shoe.rotation.x+=seat*((fit&&!pony&&!wheel?.682:.091)+.118*kick-shoe.rotation.x)
  const grip=i===(leftWave?0:1)?1-hello:1
  const hold=seat*grip
  const arm=j['shoulder'+s],elbow=j['elbow'+s]
  if(leftWave&&!i){
   arm.rotation.y-=.81*hello
   arm.rotation.z-=.43*hello
  }
  arm.rotation.x-=hold*((pony?.921:wheel?.419:.698)+.043*beat)
  arm.rotation.z+=side*hold*(wheel?.092:-.196)
  elbow.rotation.x-=hold*(pony?.319:wheel?.611:.499)
  elbow.rotation.y-=side*hold*(wheel?.15:.394)
  if(fit)passengerGrip(j,fit,actor.scale.x,s,side,gestureEase(seat,.272,.922)*grip)
 }
 if(actor.trade&&actor.prop)carryTrade(actor,j,actor.trade,null,0,beat,sway)
}

// The field kit. Each accessory uses the same hand, head or chest mount as
// the underlying puppet. Never paint over a player's or customer's design.
function finishCourier(kit,rig,bind,look){
 const {at,box,cir,orb,part,wire,leaf,cream,milk,ink,red,cedar,gold}=kit
 const {k,skin,paws,coat,cap,hair,hat,headItem,topItem,legItem,shoeItem,packItem,costume,garment,a}=look
 const umber='#65362d',honey='#ffd45b',brass='#cf7732',sand='#ffdf99',navy='#215066',teal='#308397',redwood='#953832',moss='#438446',berry='#b9463b',denim='#2b72ac'
 const sides=[-1,1],tau=Math.PI*2
 const button=(x,y,z,col=honey,r=.126)=>{
  cir(umber,x,y,z,r*1.06,.052,r,Math.PI*.5)
  cir(col,x,y,z+.029,r,.037,r,Math.PI*.5)
  for(let s of sides)orb(umber,x+.135*r*s,y,z+.051,r*.134,r*.159,.021)
 }
 const stitch=(x,y,z,u,v,g,n,c=cream,size=.019)=>{
  for(let i=0;i<n;i++){
   const f=i/n,end=(i+.55)/n
   wire(x+(u-x)*f,y+(v-y)*f,z+(g-z)*f,x+(u-x)*end,y+(v-y)*end,z+(g-z)*end,size,c)
  }
 }
 function band(c,y,r,h,t){
  cir(c,0,y,0,r,h,t)
 }
 function letters(x,y,z,size){
  at(x,y,z,()=>{
   box(umber,0,0,0,.589,.389,.039)
   box(milk,0,0,.024,.554,.36,.039)
   for(let s of sides){
    wire(.27*s,.168,.056,0,-.007,.056,.022,cedar)
    wire(.27*s,-.163,.055,.079*s,.03,.055,.016,'#ebad7f')
   }
   for(let j=-2;j<=2;j++)for(const s of sides)box(j%2?red:navy,j*.111,.164*s,.059,.055,.033,.014,0,0,-.26)
   orb(red,0,-.021,.062,.103,.096,.032)
   box(gold,0,-.021,.083,.044,.04,.018,0,0,.785)
  },0,0,-.107,size)
 }
 function flower(x,y,z,r){
  for(let j=0;j<5;j++)orb(milk,x+r*.69*Math.sin(j*tau/5),y+r*.69*Math.cos(j*tau/5),z,r*.878,r*.826,.028)
  orb(gold,x,y,z+.019,r*.788,r*.753,.032)
 }
 // Tiny sleeve crests, cuffs and split leather soles read on a side view.
 for(let s of sides){
  const arm=s===1?'R':'L'
  if(topItem?.theme){
   if(s===1)bind('shoulder'+arm,()=>{
    // A padded, turned-out sleeve with a full-colour island patch.
    at(.167,-.148,.188,()=>{
     box(topItem.dark,0,0,0,.304,.312,.068)
     box(sand,0,0,.029,.289,.298,.049)
     const grid=topItem.crest||clothPixels(topItem.id)
     for(let i=0;i<64;i++){
      const x=(i%8-3.5)*.034,y=(3.5-(i>>3))*.034
      box(studioPalette[grid[i]],x,y,.058,.0345,.0345,.018)
     }
     for(let j=-3;j<=3;j++)box(cream,j*.041,.145,.058,.024,.009,.012)
    },-.09,.579,-.151)
   })
   bind('elbow'+arm,()=>{
    cir(topItem.dark,.04*s,-.087,0,.411,.073,.438)
    cir(topItem.accent,.04*s,-.087,0,.428,.025,.444)
    button(s*.107,-.139,.208,topItem.trim,.076)
   })
  }
  if(!topItem)bind('shoulder'+arm,()=>{
   if(k===3){
    // A navy inset and stitched anchor outside the raincoat sleeve.
    orb(navy,s*.087,-.203,0,.445,.406,.475,0,0,s*.18)
    at(s*.216,-.201,.174,()=>{
     cir('#215776',0,0,0,.236,.039,.226,1.57)
     cir(sand,0,.056,.034,.066,.034,.069,1.57)
     orb(navy,0,.056,.054,.031,.031,.012)
     wire(0,.042,.041,0,-.073,.041,.024,cream)
     for(let i of sides){
      wire(0,-.069,.043,i*.07,-.028,.04,.022,sand)
      wire(i*.069,-.03,.043,i*.066,.005,.04,.021,sand)
     }
    },0,.639*s)
    return
   }
   const c=k?coat:denim
   orb(c,s*.194,-.159,.107,.191,.215,.181)
   orb(cream,s*.217,-.152,.162,.125,.139,.095)
   box(k===4?moss:red,s*.223,-.151,.212,.066,.068,.029,0,0,.785)
  })
  if(!shoeItem)bind('shoe'+arm,()=>{
   if(k===3){
    orb('#bc8751',.027*s,-.091,.101,.508,.149,.676)
    cir(navy,0,.106,-.012,.457,.219,.477)
    cir('#317582',0,.179,-.01,.488,.071,.49)
    box(sand,.146*s,.122,.198,.085,.112,.072)
   }else if(k){
    for(let j=-1;j<=1;j++)orb(k===5?'#f7d29e':paws,.035*s+.117*j,-.017,.261,.147,.187,.205)
    for(let v of [-.06,.06])orb(k===1?'#d79d87':'#794731',.035*s+v,-.026,.345,.015,.096,.025)
   }else{
    orb(cream,.004,-.007,.298,.414,.165,.218)
    box(sand,s*.148,.092,.247,.082,.064,.059)
    for(let i=0;i<3;i++)orb('#c3753a',s*.227,-.055,-.023+i*.067,.022,.024,.022)
   }
  })
  if(!k&&!shoeItem)bind('shoe'+arm,()=>{
   // Threaded runners, a raised tongue and a sole stitched at the instep.
   orb(costume?.sole||'#cf392e',0,.173,.143,.317,.177,.318,.58)
   for(let z=0;z<2;z++)for(let s of sides){
    const y=.228-z*.041
    orb('#b6382b',s*.132,y-.047,.179+.084*z,.059,.059,.064)
    wire(s*.118,y-.026,.189+z*.077,-s*.063,y-.019,.242+z*.072,.028,milk)
   }
   for(let s of sides)orb(cream,s*.056,.239,.221,.128,.042,.061,.46,.419*s)
  })
  if(k)bind('hand'+arm,()=>{
   for(let i=-1;i<=1;i++)orb(paws,.014*s+i*.081,-.116,.075,.126,.171,.189)
   orb(k===1?'#ffafa0':'#dd906a',0,-.051,.169,.116,.113,.031)
   for(let i=-1;i<=1;i++)orb('#f7b091',i*.066,-.132,.151,.042,.053,.059)
  })
  if(!k&&!legItem)bind('thigh'+arm,()=>{
   part('q','#bd8043',0,-.079,0,.443,.312,.5)
   cir('#bf792f',0,-.133,0,.388,.096,.459)
   cir('#efba79',0,-.192,0,.423,.109,.476)
   stitch(-.149,-.177,.216,.153,-.177,.216,5,cream,.017)
   box(umber,s*.143,-.075,.142,.117,.142,.089)
   box('#e6a462',s*.138,-.062,.171,.121,.131,.06)
  })
 }
 if(!k&&!headItem&&!Number.isInteger(look.work)&&a.hatStyle!==2)bind('hat',()=>{
  if(a.hatStyle===1){
   for(let i=0;i<22;i++){
    const u=i*tau/22
    orb(cream,.256*Math.sin(u),.738+.09*Math.cos(3*u),-.049+.18*Math.cos(u),.143,.173,.153)
   }
  }else{
   for(let i=-7;i<=7;i++){
    const p=i*.131
    box('#ffd393',.896*Math.sin(p),-.004,.679+.542*Math.cos(p),.07,.03,.043,0,p*.8)
   }
   for(let j=0;j<6;j++){
    const u=(j+.51)*tau/6
    for(let i=0;i<6;i++){
     const p=.144+i*.201
     orb('#ff9871',1.035*Math.cos(u)*Math.cos(p),.156+.563*Math.sin(p),-.079+.986*Math.sin(u)*Math.cos(p),.032,.051,.021)
    }
   }
  }
 })
 if(!k&&!topItem&&!garment)bind('chest',()=>{
  box(cream,0,.062,.456,.335,.756,.136)
  for(let s of sides){
   wire(s*.107,.422,.467,s*.18,-.334,.545,.056,navy)
   stitch(s*.135,.397,.506,s*.208,-.32,.562,8,sand)
   wire(s*.264,.506,.369,s*.116,.226,.539,.105,'#85c9e9')
  }
  for(let j=0;j<3;j++)button(.052,.198-j*.198,.537,brass,.061)
  // A wave wraps round the hem and the satchel crosses over it.
  for(let j=-9;j<=9;j++){
   const u=j*.133
   const x=Math.sin(u)*.583,z=Math.cos(u)*.494
   box(milk,x,-.247+.042*Math.sin(j*.96),z,.081,.053,.07,0,u)
   if(Math.abs(j)%5===0)orb(milk,x,-.154,z,.064,.073,.056)
  }
  wire(-.399,.494,-.367,-.502,.573,.146,.145,brass)
  wire(-.413,.5,-.369,-.516,.59,.141,.128,'#ffbd36')
  wire(-.502,.573,.138,-.467,.457,.461,.154,brass)
  wire(-.516,.59,.14,-.478,.464,.468,.129,'#ffbd36')
  part('q',brass,-.392,.413,.516,.19,.069,.175,-.163,.038,.964)
  wire(-.467,.461,.415,.414,-.117,.721,.161,brass)
  wire(-.467,.461,.46,.414,-.117,.766,.126,'#ffbd36')
  stitch(-.483,.439,.516,.392,-.148,.821,13,cream,.019)
  part('q',navy,-.335,.088,.472,.243,.198,.129,0,-.22)
  part('q',denim,-.335,.102,.492,.236,.189,.125,0,-.22)
  stitch(-.43,.159,.537,-.229,.159,.574,4)
  button(-.32,.075,.553,honey,.059)
 })
 if(!k&&!packItem&&!garment)bind('pack',()=>{
  for(let s of sides){
   box(cedar,s*.382,-.092,-.442,.122,.813,.111)
   box(brass,s*.382,-.101,-.504,.104,.632,.024)
   box(cream,s*.382,.027,-.522,.151,.142,.029)
   box(umber,s*.382,.021,-.54,.1,.072,.017)
  }
  stitch(-.49,.409,-.493,.493,.409,-.493,11)
 })
 if(!k)return
 bind('head',()=>{
  if(k===3){
   // A tiny lighthouse on Bo’s cap, with a stitched brim.
   at(0,.801,.705,()=>{
    part('t',cream,0,-.022,.032,.152,.202,.061)
    box(umber,0,-.084,.071,.042,.07,.024)
    for(let s of sides)box(brass,.037*s,.012,.064,.022,.039,.016)
    box(brass,0,.052,.056,.205,.026,.04)
    box('#d77628',0,.089,.047,.117,.051,.053)
    box(milk,0,.089,.079,.074,.044,.026)
    part('p',sand,0,.145,.043,.172,.071,.087)
    orb(milk,0,.192,.052,.047,.048,.047)
   },-.267)
   for(let j=-8;j<=8;j++){
    const u=j*.156
    box(j%2?'#e79f52':sand,.817*Math.sin(u),.652,.725*Math.cos(u),.128,.052,.064,0,u)
    box(sand,.799*Math.sin(u),.55,.508+.578*Math.cos(u),.079,.022,.035,0,u)
   }
  }
  if(k===4){
   for(let s of sides){
    // Each rib follows a curved leaf from the centre to its pointed tip.
    const frond=(x,y,z,w,h,tilt,yaw,spin,c)=>at(x*s,y,z,()=>{
     part('v',c,0,0,0,w,h,.29)
     for(let j=-3;j<3;j++){
      const p=j*.294,q=(j+1)*.294
      const arc=u=>.151*(Math.sqrt(1-u*u)-.577*u*u)
      wire(.006,p*h*.5,arc(p),.006,q*h*.5,arc(q),.025,'#c8dd58')
      if(!j||j===-2)for(let i of sides){
       wire(.006,q*h*.5,arc(q),.178*i*w,p*h*.5,arc(p)-.069,.019,'#a8cf4f')
      }
     }
    },tilt,yaw*s,spin*s)
    frond(.746,.448,.11,.926,1.439,-.197,1.197,.822,'#6d9d31')
    frond(.669,.674,.26,.917,1.33,-.196,.746,.896,'#81b03a')
    frond(.419,.713,.506,.797,1.254,-.404,.223,.789,'#89b935')
   }
   part('v','#9bca43',0,.822,.475,.644,.891,.277,-1.022)
   wire(0,1.009,.206,0,.918,.571,.034,'#c2d749')
   wire(0,.919,.569,0,.687,.837,.034,'#c2d749')
   leaf(moss,.296,1.089,.114,.445,.162,.187,0,0,.306)
  }
  if(k===5){
   for(let s of sides){
    const strap=[
     [.622,.453,.517],[.809,.397,.35],[.901,.348,.217],[.977,.25,.031],[1.018,.023,-.034],[.931,-.138,-.287],[.69,-.269,-.508],[.375,-.336,-.651],[0,-.344,-.739]
    ]
    for(let i=1;i<strap.length;i++){
     const [x,y,z]=strap[i-1],[X,Y,Z]=strap[i]
     wire(s*x,y,z,s*X,Y,Z,.169,cedar)
     wire(s*x*1.047,y+.02,z*1.048,s*X*1.047,Y+.02,Z*1.048,.107,'#ad6435')
    }
    at(s*.965,.278,.165,()=>{
     part('q',gold,0,0,0,.252,.239,.129)
     part('q',cedar,0,0,.043,.167,.141,.122)
     wire(0,-.035,.107,.091,0,.106,.021,sand)
    },0,.998*s,.45*s)
    cir('#60312a',s*.428,.587,.539,.709,.135,.707,1.28)
    cir('#d3793b',s*.428,.61,.581,.671,.128,.669,1.28)
    cir('#ffb442',s*.428,.626,.632,.652,.089,.652,1.28)
    cir('#225778',s*.428,.629,.656,.554,.081,.565,1.28)
    orb('#3886a2',s*.428,.617,.693,.523,.509,.104,1.28-Math.PI/2)
    orb('#66cbd5',s*.428,.522,.721,.418,.266,.078,-.28)
    for(let i=0;i<2;i++){
     const x=.425*s-.168+.071*i,y=.592-.014*i
     wire(x,y,.781,x+.19,y+.183,.728,i?.021:.055,'#d6fff6')
    }
    orb(milk,s*.428+.14,.576,.795,.049,.058,.036)
   }
   box(cedar,0,.567,.6,.208,.14,.18)
  }
  if(k===6)for(let s of sides){
   orb(cream,s*.73,-.202,.48,.316,.547,.253,0,0,-s*.496)
   for(let i=0;i<3;i++)part('j',cream,s*(.703+.058*i),-.116-.116*i,.536-.047*i,.354,.217,.204,0,0,s===1?.201-.176*i:2.94+.17*i)
  }
 })
 bind('chest',()=>{
  if(k===1)orb(milk,-.071,-.319,-.55,.573,.546,.521)
  if(k===4){
   orb('#884328',0,-.173,-.459,.626,1.265,.39,.79,0)
   orb('#68382d',0,-.359,-.692,.526,.817,.297,.962,0)
  }
  if(k===5){
   orb('#593428',0,.01,-.339,1.451,1.469,.978)
   orb('#cc8b50',0,.01,-.422,1.418,1.399,.949)
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const t=Math.hypot(i,j)
    orb(i===0&&j===0?'#cd8342':(i+j)%2?'#b66d38':'#9d5532',i*.389,j*.399,-.785+.14*t*t,.393,.399,.21,0,0,.16*i*j)
   }
  }
 })
 if(!garment)bind('chest',()=>{
  if(k===1||k===5||k===6){
   const bib=k===1?'#4084ac':k===5?'#885238':'#813d65',edge=k===1?'#a9d5dc':k===5?'#f9be76':'#f4ae88'
   band(k===6?'#bb695b':cream,.339,.981,.357,.941)
   for(let s of sides){
    wire(s*.376,.512,.279,s*.321,.117,.475,.131,bib)
    stitch(s*.365,.467,.351,s*.331,.123,.548,5,edge)
   }
   box(bib,0,-.079,.487,.782,.69,.121)
   for(const s of sides)button(.291*s,.151,.584)
   if(k===1){
    // The two different stamps can be seen above Pip's sorting pocket.
    at(.067,.041,.576,()=>letters(0,0,.008,.53),0,0,-.262)
    at(-.072,.018,.599,()=>letters(0,0,.017,.534),0,0,.301)
    part('q','#fff1d7',.119,.083,.628,.093,.082,.029)
    box(red,.124,.088,.648,.044,.051,.019,0,0,-.291)
    for(let s of sides){
     part('q','#306b93',s*.404,-.224,.34,.182,.357,.143,0,.462*s)
     stitch(.406*s,-.097,.423,.42*s,-.349,.423,5,'#ffce8c')
    }
   }
   if(k===5)for(let i=-1;i<=1;i++){
    box('#b0ccdb',i*.181,.035,.595,.074,.311,.058,0,0,-i*.18)
    cir('#ced5e3',i*.218,.201,.609,.146,.065,.146,Math.PI/2)
    orb('#555062',i*.218,.201,.647,.076,.076,.021)
   }
   if(k===6)for(let i=-1;i<=1;i++){
    box([honey,red,sand][i+1],i*.122,.042,.606,.072,.316,.071,0,0,-i*.195)
    part('p',cream,i*.162,.224,.602,.082,.094,.078,0,0,-i*.195)
   }
   box(bib,0,-.213,.613,.642,.327,.107)
   stitch(-.309,-.073,.675,.317,-.073,.675,8,edge)
   for(let s of sides)stitch(.295*s,-.083,.677,.295*s,-.349,.677,4,edge)
   if(k===5){
    for(let j=0;j<8;j++)box(gold,.103*Math.sin(j*.785),-.221+.103*Math.cos(j*.785),.68,.076,.087,.031,0,0,-j*.785)
    cir(gold,0,-.22,.687,.218,.033,.218,1.571)
    orb(bib,0,-.22,.705,.1,.102,.036)
    // Pip and Tess have the same wave border on canvas and hand towel.
    at(.406,-.219,.465,()=>{
     part('q',cream,0,0,0,.241,.459,.156)
     for(let i=0;i<5;i++)box(teal,-.089+.046*i,-.158+Math.sin(1.62*i)*.023,.082,.051,.036,.011)
     stitch(-.098,-.191,.074,.102,-.191,.074,4,brass,.013)
    },0,.274,-.104)
   }else{
    for(let j=-5;j<=5;j++)box(cream,j*.051,-.261+Math.cos(j*1.35)*.031,.677,.051,.046,.038)
    box(cream,0,-.187,.693,.086,.112,.044)
    box(cream,0,-.135,.696,.127,.044,.041)
    if(k===6){
     for(let s of sides)at(s*.408,-.165,.315,()=>{
      for(let i=-1;i<=1;i++){
       wire(.084*i,-.039,.044,.121*i,.218,.038,.06,[honey,'#56c5d5','#fe6a4b'][1+i])
       part('p',sand,.125*i,.255,.036,.072,.094,.072,0,0,-i*.147)
      }
      part('q','#682f58',0,-.086,.085,.298,.302,.144)
      part('q','#9a4066',0,-.071,.101,.281,.268,.149)
      stitch(-.134,.034,.159,.134,.034,.159,5,'#ffad64')
     },-.103,s*.632,s*.066)
    }
   }
  }
  if(k===1||k===2||k===6){
   const c=k===1?denim:k===2?berry:'#682f58'
   const y=k===2?.312:.043
   band(c,y,1.108,.097,.981)
   for(let s of sides){
    orb(c,s*.162,y,-.512,.342,.202,.125,0,0,s*.385)
    box(c,s*.106,y-.113,-.511,.117,.36,.067,0,0,s*.449)
   }
   button(0,y,-.631,honey,.124)
  }
  if(k===2){
   for(let j=-8;j<=8;j++)for(let l=0;l<2;l++){
    const p=j*.206
    box((j+l)%2?cream:red,.59*Math.sin(p),-.416+l*.08,.513*Math.cos(p),.116,.082,.061,0,p)
   }
   for(let i=0;i<3;i++){
    const h=.292+i*.115
    band(berry,h,1.129+i*.046,.151,1.037+i*.073)
    for(let j=-7;j<=7;j++){
     const p=j*.233
     box((i+j)%2?'#d95442':'#ffb38b',Math.sin(p)*(.562+i*.019),h,Math.cos(p)*(.515+i*.03),.133,.115,.063,0,p)
    }
   }
   for(let j=0;j<4;j++)box(j%2?berry:'#ff9765',-.477-j*.071,.291-j*.127,.289,.216,.149,.189,0,0,-.461)
   box('#f8d9a4',0,-.121,.507,.513,.314,.054)
   orb(cream,0,-.091,.533,.432,.314,.085)
   stitch(-.207,-.207,.563,.213,-.207,.563,7,brass)
   for(let i=-1;i<=1;i++)orb('#e1a652',i*.086,-.05,.584,.03,.127,.033,0,0,.25*i)
  }
  if(k===3){
   band(navy,.264,1.017,.51,.941)
   orb('#eb8d21',0,.322,-.288,1.441,.586,1.005)
   for(let s of sides){
    part('q','#e38a20',s*.294,.352,.224,.769,.258,.676,.182,-.128*s,.384*s)
    part('q','#ffbf27',s*.295,.381,.229,.763,.267,.686,.18,-.119*s,.388*s)
    wire(.046*s,.223,.601,.541*s,.497,.52,.055,'#ffe58d')
   }
   wire(0,.206,.507,0,-.451,.507,.039,'#d0742f')
   for(let i=0;i<7;i++)orb(sand,.044,-.422+i*.09,.536,.021,.044,.021)
   for(let s of sides){
    wire(.469*s,.456,.33,0,.247,.548,.064,cream)
    orb(cream,.104*s,.254,.548,.187,.093,.071,0,0,.497*s)
    wire(0,.261,.579,.138*s,.083,.541,.029,cream)
   }
   for(let j=0;j<2;j++){
    const y=-.041-j*.219
    box(cedar,0,y,.531,.442,.092,.047)
    box(cream,0,y,.563,.225,.063,.061)
    for(let s of sides)button(s*.192,y,.554,umber,.078)
   }
   wire(-.482,.192,.387,.382,-.391,.491,.137,umber)
   stitch(-.501,.177,.459,.357,-.421,.575,9,sand)
   for(let i=0;i<9;i++){
    const p=tau*i/9
    for(let j=0;j<2;j++){
     const u=p+j*.349,w=u+.357,x=t=>-.629+.233*Math.cos(t),y=t=>-.206+.267*Math.sin(t)
     wire(x(u),y(u),-.337,x(w),y(w),-.337,.089,j?'#b57235':sand)
     wire(x(u),y(u),-.347,x(w),y(w),-.347,.071,j?'#e8aa64':'#ffe095')
    }
   }
   part('q',cedar,-.629,.068,-.331,.159,.172,.191,0,0,.17)
   orb(gold,-.636,.095,-.226,.073,.072,.053)
  }
  if(k===4){
   band(moss,.368,1.181,.312,1.033)
   orb('#83ab36',0,.273,-.301,1.252,.452,.892)
   for(let s of sides){
    part('j','#9cca48',.334*s,.319,.347,.672,.363,.413,.137,0,s===1?3.561:-.403)
    wire(.271*s,-.34,.432,.439*s,-.107,.365,.029,moss)
    flower(s*.412,-.089,.387,.057)
   }
   stitch(.062,.156,.516,.062,-.423,.567,7,sand,.014)
   for(let j=0;j<3;j++)button(0,.12-j*.218,.51,brass,.099)
   for(let s of sides){
    wire(s*.162,.397,.531,s*.189,.039,.536,.032,cream)
    orb(gold,.192*s,.039,.536,.086,.101,.08)
    flower(s*.334,-.21,.43,.112)
    flower(.198*s,-.341,.482,.069)
    leaf('#3f813a',.439*s,-.295,.36,.169,.085,.081,0,0,s*.443)
   }
  }
 })
 // Guests carry something from their trade. Right paws stay free to wave.
 rig.trade=k
 rig.prop=bind('handL',()=>{
  if(k===1){
   letters(-.127,.073,.231,1.064)
   orb(skin,.026,-.073,.254,.142,.159,.212,.061,0,.201)
   orb(milk,.029,-.052,.335,.049,.024,.02)
  }
  if(k===2){
   cir(cedar,-.206,.067,.198,.592,.245,.58)
   for(let j=0;j<3;j++)cir(j===2?brass:'#dfa358',-.206,.023+j*.083,.198,.623,.067,.603)
   orb(cream,-.196,.234,.19,.52,.367,.5)
   for(let j=0;j<7;j++)wire(-.195,.413,.197,-.194+.186*Math.cos(j*.897),.365,.197+.19*Math.sin(j*.897),.023,'#d89352')
   for(let u=-1.41;u<1.55;u+=.304){
    box('#b9652d',-.206+Math.sin(u)*.312,.096,.198+.303*Math.cos(u),.056,.051,.019,0,u)
    box('#ffe09a',-.206+Math.sin(u)*.312,.018,.198+.303*Math.cos(u),.054,.027,.019,0,u)
   }
   orb(paws,-.093,-.063,.249,.211,.116,.212)
   for(let i=0;i<3;i++)orb(paws,-.025-.055*i,-.041,.322,.082,.113,.084)
  }
  if(k===3){
   for(let s of sides)wire(-.143,0,.096,-.17+s*.17,-.191,.181,.049,umber)
   part('t',umber,-.17,-.148,.182,.458,.133,.446)
   cir('#af5728',-.17,-.089,.182,.203,.053,.201)
   orb('#883d2a',-.17,-.031,.18,.097,.101,.119)
   for(let y of [-.182,-.538]){
    cir(umber,-.17,y,.18,.438,.081,.431)
    cir(gold,-.17,y-.029,.18,.441,.025,.442)
   }
   orb(honey,-.17,-.354,.178,.341,.344,.343)
   part('su','#fff8bd',-.17,-.375,.201,.277,.3,.271)
   for(let j=0;j<6;j++)box(umber,-.17+Math.cos(j*1.047)*.182,-.347,.176+Math.sin(j*1.047)*.179,.029,.343,.028)
   part('bu','#fff9ca',-.17,-.363,.369,.13,.129,.017,0,0,.785)
  }
  if(k===4){
   part('e','#ffce1e',-.188,.107,.221,.488,.652,.463)
   orb('#ffce25',-.188,.041,.223,.473,.479,.411)
   for(let i=0;i<4;i++)orb('#d68031',-.154+i*.034,-.039+.083*(i%2),.428-i*.008,.027,.027,.019)
   leaf('#6ca135',-.339,.381,.223,.374,.144,.117,0,0,-.375)
   wire(-.198,.342,.231,-.116,.511,.223,.048,cedar)
   orb(cream,-.261,.114,.424,.067,.128,.056)
  }
  if(k===5){
   wire(-.139,-.311,.144,-.093,.494,.144,.097,cedar)
   part('q','#88442b',-.093,.45,.144,.134,.203,.148)
   cir('#bd7e43',-.094,.387,.144,.137,.072,.148)
   part('q','#657281',-.146,-.388,.189,.405,.41,.185)
   part('q','#b7c4cd',-.146,-.376,.229,.368,.359,.178)
   part('q','#795c4b',-.146,-.407,.26,.309,.227,.159)
   for(let j=-1;j<=1;j++)box('#594332',-.144+j*.069,-.271,.308,.031,.069,.029)
   for(let i=-1;i<=1;i++)leaf('#f4bd76',-.139+i*.078,-.433,.361,.147,.113,.112)
   part('su','#1ed9ca',-.095,-.359,.364,.201,.174,.103)
   part('su','#bcfff4',-.147,-.331,.413,.048,.057,.018)
  }
  if(k===6)wire(.044,-.185,.129,-.428,1.037,.565,.081,cedar)
 })
 if(k>=1&&k<=5){
  const accent=bind('handL',()=>{
   if(k===2){
    for(let i=0;i<3;i++)part('su',milk,-.078*Math.sin(i*2),i*.107,0,.119-i*.016,.165-i*.019,.091)
   }else{
    const light=k===3?honey:milk
    part('su',light,0,0,0,.319,.063,.063)
    part('su',light,0,0,0,.062,.351,.062)
    part('su',k===3?milk:honey,-.181,.195,0,.077,.077,.077)
   }
  })
  rig.tradeAccent=accent;rig.prop.add(accent)
  accent.position.set(...[null,[-.421,.287,.414],[-.272,.523,.227],
   [-.374,-.244,.35],[-.429,.232,.342],[-.242,-.256,.46]][k])
  accent.base=accent.position.clone()
  accent.visible=false
 }
 if(k===6){
  const vanes=bind('handL',()=>{
   for(let j=0;j<4;j++){
    const u=j*tau/4
    at(0,0,0,()=>{
     const hue=[red,teal,gold,teal][j]
     part('e',hue,-.034,.223,0,.299,.513,.09,.023,.077,2.971)
     part('e',j%2?'#27577c':j?'#ffc752':'#da482c',.073,.181,.041,.164,.391,.063,-.096,.026,.398)
     wire(0,.062,.039,.067,.347,.083,.018,sand)
     part('q',milk,-.053,.347,.059,.069,.061,.016,0,0,.724)
    },0,0,-u)
   }
   orb(umber,0,0,.066,.196,.196,.093)
   orb(gold,0,0,.089,.157,.157,.122)
   orb(cream,0,0,.153,.044,.043,.029)
  })
  rig.prop.add(vanes);vanes.position.set(-.411,1.003,.579);rig.turbine=vanes
 }
}

// Cheek stamps fit the small walking sprites, garment previews and portraits.
// Each paint is five stitches across. The right cheek keeps the new motif
// while the other retains the courier's blush. Freckles go on both cheeks.
const irisPaints=[
 ['Cocoa','可可','#8a4935','#be7751'],['Lagoon','潟湖','#175e94','#62cfee'],
 ['Jade','翡翠','#147660','#7edcb3'],['Amber','琥珀','#b65521','#ffc15b'],
 ['Plum','梅紫','#754581','#c794e8'],['Slate','岩灰','#425774','#a5becf']
]
const facePaints=[
 ['Blush','紅臉蛋','...../.111./12121/.111./.....','#f47e74','#ffd3a3'],
 ['Freckles','雀斑','...../1..1./..2../.1..1/.....','#914536','#f99478'],
 ['Sapling','小樹苗','...11/11.21/1211./..1../..1..','#218552','#b9ea51'],
 ['Snowflake','小雪花','1.2.1/.121./22122/.121./1.2.1','#e4fbff','#2186c2'],
 ['Lantern','紅燈籠','.222./11111/12121/.111./..2..','#dd3a35','#ffcb39'],
 ['Fish','小魚','...../.11.2/12112/.11.2/.....','#2287c0','#ffed9e'],
 ['Maple leaf','楓葉','..1../1.1.1/11111/.111./..2..','#df4226','#964032'],
 ['Candy','小糖果','...../1.2.1/12121/1.2.1/.....','#e2397d','#fffef1'],
 ['Panda','熊貓','1...1/.222./21212/.212./..2..','#402b45','#fffcef'],
 ['Lightning','閃電','..21./.21../.111./..12./.12..','#fff867','#e17929'],
 ['Moon','月亮','..22./.21../.21../.2112/..22.','#ffcd33','#9255b9'],
 ['Flame','小火苗','..1../.11.1/.1111/11211/.121.','#d63429','#ffdf38']
]
function paintCheek(i,draw){
 const [, ,rows,first,second]=facePaints[i]||facePaints[0]
 for(const [y,row] of rows.split('/').entries())for(let x=0;x<5;x++){
  const v=row[x]
  if(v!=='.')draw(x-2,y-2,v==='1'?first:second)
 }
}
function stampPicture(i,x=3,y=3,size=1){
 let s=''
 paintCheek(i,(u,v,col)=>s+='<rect x="'+(x+(u-.5)*size)+'" y="'+(y+(v-.5)*size)+'" width="'+(size+.012)+'" height="'+(size+.012)+'" fill="'+col+'"/>')
 return s
}
function cheekModel(kit,a,s){
 const {part,orb}=kit
 paintCheek(a.paint,(u,v,c)=>{
  const x=s*(.606+.054*u),y=(a.glasses?-.331:-.198)-v*.058
  // The paint wraps the curved cheeks and sits below the spectacles.
  const z=.146+.6715*Math.sqrt(Math.max(0,1-(x/.953)**2-((y+.216)/.561)**2))
  const yaw=s*(.51+.07*u),pitch=-(y+.216)*1.87
  if(a.paint===1){
   if(c==='#914536'&&['#643e30','#965637'].includes(a.skin))c='#ffd79e'
   orb(c,x,y,z,.053,.049,.054)
  }else part('bu',c,x,y,z,.069,.062,.047,pitch,yaw)
 })
}

// Dot's whole flock uses this timing, from the 1x pixels over the pier
// to the large bird on a souvenir. Wing joints fold back as well as down.
function gullMotion(t,m={},still=false,perched=false,flying=false){
 const f=m.feel||{},s=still?0:t
 const hello=m.wave||0,cheer=m.cheer||0,hop=m.jump||0,step=m.walk||0
 const song=f.sing||0,hold=f.hug||0,nap=f.dream||0,bow=f.bow||0
 const joy=Math.max(hello,cheer,song,f.dance||0),wind=flying?Math.min(1,m.drive||0):0
 const tilt=Math.sin(s*2.76),flap=Math.sin(s*(11+wind*4))
 const beat=(s+.34)%6.12
 const blink=Math.max(0,1-Math.min(Math.abs(beat-2.26),Math.abs(beat-4.56),Math.abs(beat-4.79))/.132)
 const reply=hello*(.52+.48*Math.sin(14.1*s)),talk=Math.max(reply,f.voice||0,cheer)
 const cuddle=Math.max(hold,bow,nap,perched?1:0)
 const spread=(flying?.25+.24*wind+(.21+.213*wind)*flap:.086+.063*tilt)
 const wing=spread*(1-joy)+joy*(.71+.346*flap)+.45*(f.wow||0)-cuddle*.341
 return {
  lid:Math.max(blink,nap,.74*bow),open:Math.min(1,.109+.071*tilt+.89*talk+.207*joy)*(1-nap),
  pitch:.044*tilt-.108*joy+.422*bow-.176*(f.wow||0)+.332*nap,
  turn:.209*Math.sin(s*.931)+.31*nap+.145*hello,
  tilt:.047*tilt+.132*hello+(f.tilt||0)-.176*nap,
  fold:.08+.885*cuddle+(flying?0:.208)*(1-joy)+.261*step,
  wing,asym:(1-cuddle)*(.077*Math.sin(s*5.09)+.111*hello+.148*(f.dance||0)),
  foot:flying?.622+.124*tilt-.456*hello:.307*hop,
  stride:.446*Math.sin(m.stride||0)*step,
  lift:hop*.543+Math.abs(Math.sin(m.stride||0))*.06*step,
  flutter:.093*tilt+.395*joy+.128*flap*wind,
  bill:Math.max(talk,joy),sleep:nap>.54
 }
}

