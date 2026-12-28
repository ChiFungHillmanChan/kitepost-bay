// Colour indices are stable. The first six cuts and dyes and first four
// eye silhouettes are the original ones, including the closed smile.
const salon=(()=>{
 const dyes=['#713923','#352431','#ab613e','#ebaf50','#483563','#d35954',
  '#e889a9','#287a7d','#354f8b','#c0becb','#83c9aa','#986dad']
 const names=[['Cocoa','可可'],['Ink','墨黑'],['Chestnut','栗色'],['Honey','蜜糖'],['Plum','深紫'],['Coral','珊瑚'],
  ['Peach','蜜桃'],['Peacock','孔雀綠'],['Blueberry','藍莓'],['Moonlight','月銀'],['Mint','薄荷'],['Wisteria','紫藤']]
 const cuts=[['Short','短髮'],['Bob','齊耳'],['Buns','丸子頭'],['Curls','捲髮'],['Pigtails','雙馬尾'],['Swept','斜瀏海'],
  ['Braids','麻花辮'],['Waves','波浪髮'],['Puffs','蓬鬆丸子'],['Quiff','翹瀏海'],['Ponytail','馬尾'],['Pixie','精靈短髮']]
 const eyes=[['Round','圓圓'],['Smiling','笑眼'],['Bright','閃亮'],['Oval','橢圓'],['Dew','露珠'],['Almond','杏仁'],['Sleepy','瞇瞇眼'],['Stars','星光']]
 const lips=[['Laugh','開懷'],['Shy','害羞'],['Fangs','虎牙'],['Kitten','小貓嘴'],['Grin','露齒笑'],['Whistle','吹口哨']]
 const frames=[
  ['Round cocoa','可可圓框','#44293c','#d8e7df'],
  ['Cherry wings','櫻桃飛翼','#b1284f','#ffdfc9'],
  ['Honey ovals','蜂蜜橢圓','#b47327','#fff0ca'],
  ['Sailor squares','水手方框','#204678','#ccf1f7'],
  ['Berry jewels','紫莓寶石','#734499','#f2dbff'],
  ['Mint crowns','薄荷皇冠','#137966','#cff4df']
 ]
 const pins=[['No clip','不戴髮夾'],['Daisy','雛菊'],['Lucky star','幸運星'],['Ribbon','蝴蝶結'],['Lemon','小檸檬'],['Heart','愛心']]
 const options={hairStyle:cuts,hair:dyes,eyes,mouth:lips,rims:frames,pin:pins}
 function validate(a){
  return !a||Object.entries(options).every(([k,items])=>a[k]===undefined||Number.isInteger(a[k])&&a[k]>=0&&a[k]<items.length)
 }
 // The host in each public building has a personal cut, expression and
 // finishing touches. Clothing can be borrowed independently of their face.
 const staff={
  // Hair dye, cut, eyes, iris, mouth, paint, clip, optional frames.
  x:[0,6,4,2,1,1,1],s:[8,7,7,3,3,5,4,2],n:[9,10,5,1,2,3,1],k:[4,0,6,4,1,0,0,3],
  Y:[1,9,7,3,4,4,0],R:[5,10,5,1,4,1,2],N:[10,7,6,4,3,5,3],
  t:[0,3,0,2,1,1,0,0],W:[2,8,4,3,2,6,5],i:[6,2,2,4,3,7,3],
  f:[0,11,6,0,5,1,0,2],y:[1,6,4,2,0,8,1],H:[7,9,7,3,4,9,0,5],
  J:[8,8,3,1,5,1,2],z:[11,7,7,4,1,10,2],A:[1,11,5,2,2,11,0],
  B:[5,10,4,3,2,1,5],C:[9,5,6,4,1,10,0,4]
 }
 function uniform(code){
  const f=staff[code]
  if(!f)return {}
  const [hair,hairStyle,eyes,iris,mouth,paint,pin,rims]=f
  return {hair:dyes[hair],hairStyle,eyes,iris,mouth,paint,pin,glasses:rims!=null,rims:rims||0}
 }
 // Mixing only known palette colours avoids a CSS or canvas dependency.
 function tint(hex,strength=.24){
  const value=parseInt(hex.slice(1),16)
  return '#'+[16,8,0].map(bit=>{
   const v=value>>bit&255
   return Math.round(v+(strength>0?255-v:v)*strength).toString(16).padStart(2,'0')
  }).join('')
 }
 // The arches are built from two layers so the skin never shows at the
 // crown when the cap comes off. The fringe has small offset tufts.
 function crown(kit,a,covered){
  const {orb,wire}=kit,h=a.hair||dyes[0],tone=a.skin||'#ffcb94',cut=a.hairStyle||0
  const bright=tint(h,.23),shine=tint(h,.4),dark=tint(h,-.18)
  orb(h,0,.061,-.198,2.012,1.704,1.599)
  orb(h,0,.418,-.043,1.847,1.045,1.548)
  orb(h,0,.371,.142,1.777,.818,1.214)
  const short=cut===11||cut===9
  for(let s of [-1,1]){
   orb(tone,s*.906,-.17,.141,.314,.41,.363)
   orb(tint(tone,-.16),s*.988,-.194,.258,.119,.168,.094)
   orb(h,s*.816,.097,.307,.29,short?.46:.79,.45,0,0,s*.194)
   orb(h,s*.808,-.254,-.178,.522,short?.496:.734,.913,0,0,s*.415)
   orb(h,s*.625,-.475,-.455,.55,.357,.715,0,0,s*.41)
   if(cut===1||cut===7){
    orb(h,s*.885,-.146,-.054,.438,1.261,1.123)
    orb(bright,s*.93,.06,.408,.064,.193,.053,0,0,s*.04)
    if(cut===7)for(let j=0;j<3;j++){
     const y=.023-.28*j,z=.084-.042*j
     orb(h,s*(1+.076*Math.cos(j*4)),y,z,.528,.633,.749,0,0,s*(.51-j*.4))
     orb(bright,s*(1.05+.064*Math.cos(j*4)),y+.084,z+.348,.096,.047,.051)
    }
   }
   if(cut===2){
    orb(dark,s*.91,.415,-.093,.737,.72,.719)
    orb(h,s*.909,.475,-.073,.755,.691,.686)
    for(let j=0;j<3;j++)orb(j?bright:shine,s*(.987+.065*j),.68-j*.036,.151,.053,.103,.056,0,0,s*.058)
   }
   if(cut===8){
    orb(h,s*1.039,.338,-.166,.89,.901,.894)
    for(let i=0;i<8;i++){
     const x=1.046+.337*Math.sin(i*Math.PI/4),y=.357+.337*Math.cos(i*Math.PI/4)
     orb(h,s*x,y,-.076,.383,.413,.535)
     if(i<4)orb(bright,s*x,y+.099,.151,.09,.069,.046)
    }
    orb(h,1.089*s,.414,.112,.514,.515,.394)
    orb(bright,1.124*s,.511,.302,.134,.047,.061)
   }
   if([4,6].includes(cut)){
    orb(h,s*.886,-.013,-.126,.487,.552,.598)
    orb('#ffd165',s*.983,-.153,-.127,.459,.151,.46,0,0,s*.17)
   }
   if(cut===3){
    for(let i=0;i<4;i++){
     const y=.166-.153*i,x=s*(.924+.044*Math.cos(i*Math.PI)),z=.132-.094*i
     orb(h,x,y,z,.381,.423,.488)
     orb(bright,x,y+.056,z+.216,.097,.057,.063)
    }
   }
   if(!covered)for(let i=0;i<4;i++){
    const x=.394+.092*i,y=.771-.043*i,z=.312-.019*i
    orb(bright,s*x,y,z,.052,.071,.132,-.69,0,-s*.145)
   }
  }
  if(cut===7)for(let j=-2;j<=2;j++)orb(h,j*.329,-.307,-.619,.68,1.258-.043*Math.abs(j),.604,0,0,j*.096)
  if(cut===10){
   orb(h,.21,.246,-.856,.78,.727,.583)
   orb('#fa6473',.367,.226,-.97,.542,.467,.399)
   orb('#ffd459',.414,.23,-1.13,.331,.213,.194)
  }
  if(cut===3||cut===8){
   for(let j=-3;j<=3;j++){
    orb(h,j*.259,.36+.075*Math.cos(j*2),.59-j*j*.019,.469,.42,.363)
    orb(bright,j*.259-.03,.38+.075*Math.cos(j*2),.765-j*j*.019,.101,.045,.028)
    if(!covered)orb(h,j*.214,.623,.347,.544,.568,.55)
   }
  }else if(cut===9){
   for(let j=-2;j<=2;j++){
    const x=j*.286,y=.37+.045*j
    orb(h,x,y,.55,.609,.367,.456,0,0,-.531)
    orb(bright,x-.089,y-.043,.765,.139,.046,.043,0,0,-.298)
   }
   if(!covered)for(let j=0;j<3;j++){
    orb(h,-.385+.312*j,.784-.063*j,.282,.548,.849,.604,-.51,0,-.683)
    orb(bright,-.539+.312*j,1.03-.063*j,.331,.102,.213,.139,-.64,0,-.652)
   }
  }else if(cut===0){
   // Three windswept locks leave a gap above each eyebrow. Their tips
   // follow the curve of the cap, also when the player takes it off.
   for(const [x,y,z,w,l,d,spin] of [[-.453,.371,.527,.842,.466,.438,-2.64],[.054,.389,.615,.674,.462,.417,-1.994],[.53,.393,.548,.739,.424,.453,-.527]]){
    kit.part('j',dark,x,y-.044,z-.018,w,l,d,0,-.51*x,spin)
    kit.part('j',h,x,y,z,w,l,d,0,-.51*x,spin)
    orb(bright,x-.049,y+.032,z+d*.456,.124,.033,.032,-.02,0,spin+.022)
   }
   for(let s of [-1,1]){
    kit.part('j',h,s*.892,.251,.266,.633,.397,.436,0,-.285*s,s<0?-3.17:.151)
    kit.part('j',h,s*.886,-.31,-.14,.656,.389,.564,0,-.236*s,s<0?2.95:.29)
    orb(h,s*.798,.065,.347,.258,.564,.366,0,0,s*.26)
   }
  }else if(cut===11){
   for(let j=-2;j<=2;j++){
    orb(h,j*.287,.41+.071*Math.cos(j*2),.573-j*j*.022,.432,.364,.376,0,0,.33)
    orb(bright,j*.287-.02,.368+.066*Math.cos(j*2),.746-j*j*.02,.094,.064,.058,0,0,.45)
   }
   if(!covered)for(let j=-1;j<=1;j++)orb(h,j*.32,.755,.123,.721,.453,.756,0,0,j*.283)
  }else{
   for(let j=-2;j<=2;j++){
    const side=cut===5,centre=cut===10||cut===6
    const x=j*.278,y=side?.451+.065*j:centre?.438-.035*Math.abs(j):.419
    const height=side?.473:centre?.46+.058*Math.abs(j):.487+(j===-1?.141:.035)
    const z=.593-.013*j*j
    const spin=side?-.594:centre?-j*.222:-.245
    orb(h,x,y,z,.481,height,.398,0,0,spin)
    const H=y-.062-(j===-1&&!side&&!centre?.06:0)
    orb(bright,x-.041,H,z+.182,.074,.095,.036,0,0,spin)
    if(j!==1)orb(shine,x+.044,H-.004,z+.197,.046,.058,.026,0,0,spin)
   }
  }
  // Two stitches at the tip of each side lock.
  if(!short)for(let s of [-1,1])wire(s*.823,-.025,.509,s*.826,.095,.531,.027,bright)
 }

 function tails(kit,root,bind,a){
  const {orb,wire,box}=kit,cut=a.hairStyle||0,h=a.hair||dyes[0]
  if(![4,6,10].includes(cut))return
  const light=tint(h,.241),dark=tint(h,-.141),tie='#f85369',knot='#ffd56f'
  root.locks=(cut===10?[1]:[-1,1]).map(s=>{
   const tail=bind('head',()=>{
    if(cut===4){
     orb(h,s*.077,-.351,-.067,.519,.914,.628,0,0,s*.191)
     orb(light,s*.087,-.273,.232,.124,.102,.046,0,0,s*.17)
     orb(light,s*.178,-.286,.212,.048,.077,.034)
    }else if(cut===6){
     for(let j=0;j<5;j++){
      const d=1-.089*j,x=s*(.091+.041*j),y=-.119-.155*j
      for(let r of [-1,1]){
       const x1=x+s*r*.084*d,z=.085+(r===(j%2?1:-1)?.05:0)
       orb(r===1?dark:h,x1,y,z,.241*d,.356*d,.357*d,0,0,s*r*.81)
       orb(light,x1+.012,y+.062*d,z+.153*d,.064*d,.046*d,.057*d,0,0,s*r*.89)
      }
     }
     orb(tie,s*.273,-.827,.117,.267,.135,.223)
     for(let r of [-1,1])orb(tie,s*.273+r*.112,-.843,.212,.196,.169,.114,0,0,r*.434)
     orb(knot,s*.273,-.833,.249,.113,.119,.076)
     orb(h,s*.316,-.979,.119,.261,.344,.239,0,0,s*.491)
    }else{
     for(let j=0;j<4;j++){
      const x=.18*j,z=-.179-.087*j,y=.083-.254*j,d=1-.093*j
      orb(h,x,y,z,.723*d,.748*d,.75*d,0,0,.595)
      orb(light,x,y+.135,z-.32*d,.303*d,.051,.057,0,0,.251)
     }
     orb(h,.621,-.963,-.312,.303,.527,.387,0,0,.292)
     for(let r of [-1,1]){
      orb(tie,.173*r,.022,-.153,.401,.314,.231,0,0,r*.596)
      box(tie,.136*r,-.132,-.154,.162,.397,.116,0,0,r*.39)
     }
     orb(knot,0,0,-.284,.219,.203,.181)
    }
   })
   tail.position.set(...(cut===10?[.39,.213,-1.01]:[s*.969,-.133,-.107]))
   return {s,tail,pony:cut===10}
  })
 }
 function brooch(kit,index){
  if(!index)return
  const {at,orb,box,cir,wire}=kit,gold='#ffc438',white='#fffce6',rose='#f03a62',red='#bf263e'
  // A pad behind the enamel keeps the pin against short hair and curls.
  at(-.79,.087,.58,()=>{
   orb('#d79647',0,0,-.134,.219,.193,.269)
   if(index===1){
    for(let j=0;j<6;j++){
     const a=j*Math.PI/3
     orb(white,.119*Math.sin(a),.119*Math.cos(a),.025,.155,.201,.085,0,0,-a)
    }
    orb(gold,0,0,.074,.171,.171,.124)
   }else if(index===2){
    for(let j=0;j<5;j++){
     const a=j*Math.PI*.4
     kit.part('p',gold,.128*Math.sin(a),.128*Math.cos(a),.034,.163,.188,.072,0,0,-a)
    }
    cir(gold,0,0,.035,.228,.092,.228,Math.PI/2)
    orb(white,-.03,.051,.082,.089,.069,.037)
   }else if(index===3){
    for(let s of [-1,1]){
     orb(red,.131*s,-.035,0,.227,.248,.095,0,0,s*.227)
     orb(rose,.131*s,.003,.031,.212,.221,.119,0,0,s*.227)
     orb('#ff9ca6',.164*s,.056,.08,.058,.048,.018)
    }
    box(gold,0,0,.08,.106,.137,.085)
   }else if(index===4){
    orb('#5e973c',.092,.143,.034,.114,.226,.083,0,0,-.918)
    orb('#fe9f25',0,-.037,.014,.389,.279,.125,0,0,.32)
    orb('#ffe350',0,-.012,.063,.362,.233,.087,0,0,.32)
    orb(white,-.065,.016,.099,.119,.059,.036,0,0,.32)
   }else{
    for(let s of [-1,1]){
     orb(red,s*.069,-.033,.012,.225,.365,.136,0,0,-s*.698)
     orb(rose,s*.069,.011,.039,.225,.353,.153,0,0,-s*.698)
    }
    orb('#ffcbc0',-.11,.071,.109,.076,.093,.041,0,0,-.51)
   }
  },0,-.475,.183)
 }

 function glasses(kit,a){
  const {box,cir,orb,wire}=kit,n=a.rims||0,[,,colour,pane]=frames[n]
  const axis=Math.PI/2
  for(const s of [-1,1]){
   const x=s*.363,z=.76
   if(n===3){
    box(colour,x,0,z,.623,.515,.09)
    box(pane,x,0,z+.043,.516,.414,.033)
    box('#fef4cf',x+s*.275,.156,z+.049,.054,.069,.067)
   }else if(n>=4){
    const sides=n===4?6:8,step=2*Math.PI/sides
    const point=i=>[x+Math.cos(step*(i+.5))*.315,.011+Math.sin(step*(i+.5))*.299,z+.02]
    cir(pane,x,.012,z+.017,.568,.036,.524,axis)
    for(let j=0;j<sides;j++)wire(...point(j),...point(j+1),.061,colour)
    if(n===5){
     for(let j=-1;j<=1;j++)orb(j?'#87efd7':'#ffcc74',x+.119*j,.301+(j?-.012:.025),.775,.101,.092,.076)
    }
   }else{
    const d=n===2?.491:.612,band=n===2?.061:.097
    cir(colour,x,.012,z,.633,.093,d,axis)
    cir(pane,x,.012,z+.043,.633-band,.041,d-band,axis)
    if(n===1){
     wire(x+s*.014,.29,z,x+s*.372,.303,z,.087,colour)
     wire(x+s*.357,.316,z,x+s*.252,.024,z,.078,colour)
     orb('#ffe19b',x+s*.318,.25,z+.048,.068,.061,.048)
    }
   }
   // Clear of the face paint. Hinges slope back over the ears.
   wire(s*.65,.063,z,s*.946,.027,.131,.054,colour)
   orb(colour,s*.658,.061,z,.081,.079,.098)
   orb('#fff8e2',x-.166,.114,.829,.037,.092,.037,0,0,-.475)
  }
  box(colour,0,.022,.762,.176,.067,.088)
 }
 function gaze(kit,a,s,z){
  const {orb,wire,box}=kit,n=a.eyes,x=s*.38,dark='#2e1b2c',cream='#fffce7'
  const [, ,iris,light]=irisPaints[a.iris||0]||irisPaints[0]
  const rx=[.282,.262,.241,.254][n-4],ry=[.333,.292,.211,.343][n-4]
  const y=n===6?-.023:.007,tilt=n===5?s*.236:0
  orb('#432638',x,y,z,rx,ry,.129,0,0,tilt)
  orb(dark,x,y+ry*.107,z+.032,rx*.903,ry*.761,.084,0,0,tilt)
  orb(iris,x,y-ry*.152,z+.059,rx*.731,.139,.04,0,0,tilt)
  orb(dark,x,y+ry*.063,z+.076,rx*.539,.137,.034)
  orb(light,x+.011,y-ry*.269,z+.084,rx*.434,.056,.029,0,0,tilt)
  if(n===4||n===5){
   wire(x+s*.022,.134,z+.039,x+s*.14,.123,z+.036,.046,dark)
   wire(x+s*.113,.109,z+.036,x+s*(n===4?.17:.195),.166,z+.039,.042,dark)
   if(n===4)wire(x+s*.128,.072,z+.024,x+s*.199,.087,z+.03,.031,dark)
   else wire(x-s*.118,.012,z+.047,x+s*.014,.133,z+.051,.037,dark)
  }
  if(n===6){
   wire(x-.141,.056,z+.076,x+.141,.056,z+.076,.061,dark)
   orb(cream,x-.03,.008,z+.101,.049,.049,.026)
  }else if(n===7){
   for(let j=0;j<2;j++)box(cream,x-.033,.053,z+.103,.042,.143,.026,0,0,j*1.571)
   orb(cream,x+.055,-.033,z+.088,.048,.051,.029)
  }else{
   orb(cream,x-.038,.074,z+.088,.097,.088,.032)
   orb(cream,x+.046,-.007,z+.095,.04,.049,.028)
  }
 }
 function lipsModel(kit,n,tone){
  const {orb,wire,box}=kit
  const c=['#643e30','#965637','#8c503a'].includes(tone)?'#37172d':'#692a40'
  const pink='#f7838c'
  if(n===1||n===3){
   for(const s of [-1,1]){
    wire(0,n===1?-.046:.012,.881,s*.063,-.05,.879,.034,c)
    wire(s*.062,-.05,.879,s*(n===1?.12:.142),.018,.866,.037,c)
   }
  }else if(n===5){
   orb(c,0,-.027,.865,.159,.208,.084)
   orb(pink,0,-.083,.894,.088,.061,.037)
  }else{
   orb(c,0,-.037,.871,n===4?.363:.294,n===4?.243:.217,.066)
   for(const s of [-1,1])wire(.025*s,.028,.876,.177*s,.068,.861,.037,c)
   if(n===4)orb('#fffaea',0,.012,.896,.321,.097,.028)
   else for(const s of [-1,1])orb('#fffbea',s*.094,.008,.892,.069,.113,.042)
   orb(pink,0,-.107,.901,.175,.087,.027)
  }
 }
 return {dyes,names,cuts,eyes,lips,frames,pins,validate,uniform,tint,crown,tails,brooch,glasses,gaze,lipsModel}
})()

