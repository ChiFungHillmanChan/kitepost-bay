// Counter puppets. Layers share a hinge so pupils and faces turn together.
// Positions are local to each window. Reuse these parts in the front view.
const counterStaff=(()=>{
 const ink='#3f2741',plum='#71273e',scarlet='#e63b4e',rose='#ff8790',pink='#ffb4b2',gold='#ffb331',lemon='#ffdf65',ivory='#fff6dc',white='#fffcf4',cocoa='#9f4933',tea='#d1783c',sky='#47c5f4',mint='#71dcac'
 const sides=[-1,1],tau=Math.PI*2,half=Math.PI/2
 const visage=(k,v)=>{
  const {box,cir,orb,leaf,part,wire,at}=k,{i,fur,skin,light,mark,nose,coat,dark}=v
  const puff=(c,x,y,z,r)=>orb(c,x,y,z,r,r,r)
  const disk=(c,x,y,z,r,w=.093)=>cir(c,x,y,z,r,w,r,half)
  const head=()=>{
   orb(fur,0,.011,-.106,1.771,1.477,1.563)
   orb(skin,0,-.107,.091,1.644,1.147,1.225)
   for(let s of sides){
    const x=.566*s
    orb(skin,x,-.202,.205,.536,.556,.597)
    orb(rose,.521*s,-.167,.551,.248,.113,.072,0,s*.424,.052*s)
    for(let j=0;j<2;j++)orb('#ffbdab',(.472+.091*j)*s,-.142,.59,.034,.086,.034,0,0,-.24)
   }
   if(!i){
    // Jade has a curved brass peak, feather tufts, a long two-part bill
    // and a tiny envelope pin fastened just above the braid.
    for(const s of sides){
     for(let j=0;j<3;j++){
      const x=s*(.771-j*.037)
      leaf(j===1?fur:mark,x,.114-.133*j,-.027,.544,.231,.459,0,.23*s,s*(.48-.299*j))
      orb(skin,x*.867,.019-.137*j,.299,.255,.273,.299)
     }
     orb(fur,.447*s,.332,.285,.922,.436,.604,0,0,.218*s)
     orb(light,.401*s,.322,.526,.291,.085,.099,0,.158*s,.242*s)
    }
    orb(fur,0,.42,.229,1.116,.421,.814)
    orb(gold,0,-.134,.704,.486,.199,.582,.098)
    orb(nose,0,-.194,.683,.428,.14,.547,.138)
    for(let s of sides)puff(cocoa,.081*s,-.067,.779,.042)
    at(-.066,.584,-.056,()=>{
     cir(dark,0,.052,0,1.401,.226,1.343)
     orb(coat,0,.169,-.036,1.683,.529,1.501)
     cir(dark,0,-.012,0,1.369,.173,1.335)
     orb(dark,0,-.081,.536,1.597,.116,.724,.135)
     orb(coat,0,-.054,.559,1.422,.081,.719,.131)
     for(const s of sides)wire(s*.595,.019,.352,s*.282,.011,.677,.049,gold)
     disk(gold,0,.099,.724,.516)
     box(white,0,.113,.791,.326,.211,.044)
     for(let s of sides)wire(0,.084,.827,s*.139,.187,.827,.032,scarlet)
     puff(scarlet,0,.092,.843,.064)
    },-.111,-.197,-.127)
   }else{
    for(let s of sides){
     orb(i===2?mark:fur,.666*s,i===2?.544:.147,-.108,i===2?.603:.693,i===2?.734:.492,.428,-.088,0,.545*s)
     if(i===1){
      orb(pink,.887*s,.161,.056,.479,.267,.23,-.097,0,.427*s)
      for(let j=0;j<5;j++){
       const q=.284+j*.467
       puff(j%2?fur:light,s*(.663*Math.sin(q)),.107+.543*Math.cos(q),.296-.216*j*.159,.48)
      }
      orb(cocoa,.311*s,.22,.603,.139,.053,.059,0,.361*s,.218*s)
     }else{
      orb(pink,.685*s,.581,.057,.327,.439,.167,-.08,0,.524*s)
      for(let j=0;j<2;j++)leaf(j?skin:fur,.833*s,-.008-j*.167,.121,.434,.281,.396,0,.22*s,s*(.16-j*.376))
      orb(mark,.332*s,.078,.444,.712,.505,.463,0,.27*s,.212*s)
      orb(skin,.382*s,.293,.479,.313,.095,.268,0,.23*s,.286*s)
     }
    }
    orb(i===1?ivory:skin,0,-.23,.568,.684,.427,.393)
    orb(nose,0,-.14,.758,.207,.123,.094,-.057)
    puff(i===1?pink:tea,-.046,-.117,.806,.038)
    for(let s of sides){
     wire(0,-.201,.784,.061*s,-.253,.782,.035,plum)
     wire(.053*s,-.252,.782,.117*s,-.224,.767,.036,plum)
    }
    if(i===1)at(.086,.613,-.072,()=>{
     cir(white,0,.125,0,1.28,.36,1.276)
     cir(pink,0,.008,0,1.33,.094,1.299)
     for(let j=-1;j<=1;j++){
      puff(white,j*.438,.352-j*j*.119,-.065,.76)
      orb(white,j*.337,.285-j*j*.084,.391,.529,.468,.56)
     }
     for(let s of sides)leaf('#44bc73',s*.167,.494,.592,.438,.177,.169,0,0,s*.276)
     puff(coat,0,.419,.647,.328)
     puff(pink,-.043,.499,.765,.071)
    },-.095,.168,-.211)
    else at(.011,.576,-.09,()=>{
     orb(dark,0,-.038,.024,1.274,.29,1.12)
     orb(coat,0,.094,0,1.321,.424,1.116)
     orb(dark,0,-.053,.454,1.343,.117,.59,.112)
     for(const s of sides){
      const x=.294*s
      disk(gold,x,.147,.497,.528,.163);disk(dark,x,.149,.602,.435)
      disk(sky,x,.152,.656,.351)
      wire(x-.106,.161,.714,x+.019,.289,.714,.042,white)
     }
    },-.081,-.066,.048)
   }
  }
  const eyes=()=>{
   for(let s of sides){
    const x=.329*s,z=i===2?.696:.671
    const d=i===2?.231:.222
    orb(i===2?white:ink,x,.019,z-.035,d+.044,.35,.124,0,.267*s)
    orb(ink,x,.019,z-.004,d,.315,.125,0,.289*s)
    orb(i===0?mark:i===2?tea:cocoa,x,-.041,z+.021,.172,.159,.099,0,.259*s)
    orb(ink,x,.058,z+.059,.148,.203,.062)
    puff(white,x-.046,.103,z+.088,.101)
    puff(ivory,x+.063,-.061,z+.076,.049)
    if(i===1){
     wire(x+.088*s,.107,z,x+.153*s,.167,z-.013,.033,ink)
     wire(x+.104*s,.061,z,x+.181*s,.104,z-.021,.029,ink)
    }
   }
  }
  const body=()=>{
   orb(coat,0,1.896,0,1.321,1.509,1.046)
   orb(i===1?ivory:dark,0,1.78,.251,1.058,1.179,.687)
   for(let s of sides){
    orb(fur,.569*s,1.965,.185,.46,.723,.532,.176,0,.341*s)
    orb(ivory,s*.184,2.199,.489,.519,.315,.11,0,.124*s,.371*s)
    orb(i===1?pink:gold,.153*s,2.136,.582,.286,.151,.122,0,0,-s*.176)
   }
   puff(scarlet,0,2.127,.657,.177)
   for(let j=0;j<2;j++)puff(gold,0,1.721+j*.217,.612,.09)
  }
  const inkPad=()=>{
   box(cocoa,0,.042,0,1.776,.118,.951)
   box(white,0,.108,0,1.712,.056,.876)
   for(let s of sides)wire(-.21,.147,.141,-.21+s*.538,.147,-.404,.046,redInk)
   puff(gold,-.21,.171,.14,.136)
  }
  const redInk='#ef5345'
  return {body,eyes,head,inkPad}
 }
 function staff(k,v,add){
  const {part,orb,cir,box,wire,at,leaf}=k,{i,fur,skin,mark,coat}=v
  const draw=visage(k,v)
  add(draw.body,[0,0,0])
  // Let the sleeves bridge the gap from the shoulders to the tools.
  for(const s of sides)add(()=>{
   orb(i===2?coat:fur,0,0,0,.348,.381,.821)
   orb(i===2?v.dark:i===0?mark:v.light,0,0,.176,.39,.409,.197)
  },m=>{
   const x=s*.571,y=1.969,z=.234
   const target=i===1?[s*.838,1.886,.909+m.roll]:
    i===2?[s*.692,1.983+s*m.beat*.139,.772]:
    s>0?[.454,1.717+.617*(1-m.stamp),.951]:[-.591,1.755+.052*m.beat,.792]
   const a=target[0]-x,b=target[1]-y,c=target[2]-z
   return [x+a*.49,y+b*.49,z+c*.49,-Math.atan2(b,c),Math.atan2(a,Math.hypot(b,c)),0,1,1,Math.hypot(a,b,c)/.78]
  })
  const nod=m=>[.03*m.turn,2.956+m.lift,.044,m.bend,m.turn,m.tilt]
  add(draw.head,nod)
  add(draw.eyes,m=>[...nod(m),1,m.eye,1])
  if(!i){
   add(draw.inkPad,[0,1.29,.93])
   add(()=>{
    orb(fur,-.062,.285,-.077,.442,.498,.414)
    cir(cocoa,0,.237,.012,.188,.349,.187)
    orb(scarlet,0,.431,.013,.467,.323,.498)
    box(cocoa,0,.126,0,.616,.19,.508)
    box(plum,0,.026,0,.548,.063,.431)
    for(let j=-1;j<=1;j++)leaf(mark,-.171+j*.055,.289+j*.041,-.194,.326,.164,.338,0,.611)
   },m=>[.515,1.4315+.617*(1-m.stamp),1.037,.043*(1-m.stamp),0,-.161*(1-m.stamp)])
   add(()=>orb(fur,0,0,0,.56,.363,.536),m=>[-.591,1.733+.052*m.beat,.834,.211,0,.361])
  }else if(i===1){
   add(()=>{
    box(tea,0,.053,0,2.133,.11,1.201)
    box(ivory,0,.118,0,2.02,.042,1.08)
   },[0,1.296,.99])
   add(()=>orb('#f6ca7d',0,0,0,1.372,.238,.899),m=>[0,1.504,1.011,0,0,0,1.012+.128*m.roll,1-.57*m.roll,1+.188*m.roll])
   add(()=>{
    cir('#ee9142',0,0,0,.331,1.318,.336,0,0,half)
    for(let s of sides){
     cir(cocoa,s*.791,0,0,.191,.484,.186,0,0,half)
     cir(gold,s*.633,0,0,.352,.081,.353,0,0,half)
    }
    for(let j=0;j<3;j++)box(tea,0,.162*Math.cos(j*tau/3),.162*Math.sin(j*tau/3),1.011,.035,.033)
   },m=>{
    const z=.998+m.roll,r=.4495*(1+.188*m.roll)
    const dough=1.504+.119*(1-.57*m.roll)*Math.sqrt(1-((z-1.011)/r)**2)
    return [0,dough+.148,z,m.roll/.166]
   })
   for(let s of sides)add(()=>{
    orb(skin,0,0,0,.389,.368,.393)
    orb(fur,0,.141,-.21,.448,.4,.471)
   },m=>[s*.838,1.826,.981+m.roll,.139+1.044*m.roll,0,.258*s])
  }else{
   add(()=>{
    cir(cocoa,0,0,0,1.087,.167,1.1,half)
    for(let j=0;j<9;j++)at(0,0,0,()=>box(gold,.483,0,0,.329,.149,.155),0,0,j*tau/9)
    cir(gold,0,0,.069,.973,.189,.973,half)
    cir(v.dark,0,0,.181,.691,.115,.691,half)
    for(let j=0;j<4;j++)box(tea,0,0,.246,.114,.702,.09,0,0,j*tau/4)
    cir(lemon,0,0,.314,.262,.16,.264,half)
   },m=>[0,1.968,1.061,-.229,0,m.wheel])
   for(let s of sides)add(()=>{
    orb(mark,0,0,0,.445,.417,.479)
    orb(skin,0,-.081,.086,.371,.264,.421)
    if(s===1){
     cir(cocoa,0,.173,.061,.197,.518,.198)
     cir(tea,0,.422,.051,.277,.175,.262)
     cir(sky,0,-.231,.047,.112,.563,.114)
    }
   },m=>[s*.692,1.981+s*m.beat*.139,.794,.264,0,-.317+s*.201+m.quick])
  }
 }
 function model(k,v){
  const pos=v.x,z=9.603
  let time,last
  const pose=(t,still)=>{
   if(!last||time!==t||still!==last.still){
    time=t;last=workingRooms.gesture(v,t,still);last.still=still
   }
   return last
  }
  const rest=workingRooms.gesture(v,0,true)
  staff(k,v,(draw,location)=>{
   if(typeof location!=='function'||S.calm||!k.pivotAt){
    const [x,y,b,rx,ry,rz,size]=typeof location==='function'?location(rest):location
    k.at(pos+x,y,z+b,draw,rx,ry,rz,size)
   }else k.pivotAt(pos,0,z,draw,(g,t,still)=>{
    const [x,y,b,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx]=location(pose(t,still))
    g.position.set(pos+x,y,z+b)
    g.rotation.set(rx,ry,rz);g.scale.set(sx,sy,sz)
   })
  })
 }
 return {staff,model}
})()
