// Artisan signs, tree-crowns and observatory instruments on the two
// outlying islands. The forecourt is kept free for walking and flying.
const islandRoofs=(()=>{
 const tau=2*Math.PI,sin=Math.sin,cos=Math.cos,sides=[-1,1]
 const jade='#197a60',fern='#3fb063',green='#82d852',pear='#ade571',mint='#34cfac',pool='#188c8d',lagoon='#2ba796',
  rose='#f57199',blush='#ffb6cb',pink='#ffd8da',bloom='#ef5086',cranberry='#b43a67',melon='#fd9899',
  brown='#814334',bark='#5c2d35',wood='#bc662d',ginger='#df8a41',ink='#38283a',gold='#ffc134',amber='#f68a1a',butter='#ffe671',
  warm='#ff9e63',paper='#fff3c6',white='#fffdf7',coral='#ee4d44',ruby='#913040',
  plum='#562f68',night='#322c65',navy='#35377e',blue='#5367d3',lilac='#ac97ff',sky='#72dffa',ice='#b6feff'
 const petals=[paper,pink,white,rose,blush]
 const hue=['#76cfff','#ffce52','#a593fe','#ffaabb']
 const face=(t,calm)=>{
  const x=S.x,z=S.z
  const near=Math.min(1,Math.max(0,(9-Math.hypot(x-20,z-11))/5))
  return {look:calm?0:Math.min(.115,Math.max(-.115,(x-20)*.021)),
   blink:calm?0:Math.max(0,Math.min(1,(cos(t*1.454)-.971)*49)),
   smile:calm?.65:near,up:calm?0:.05*sin(t*1.21)}
 }
 function theatre(k,d,won){
  const {part,at,orb,leaf,cir,box,wire,pivotAt,shield}=k
  const detail=S.detail,tea=d===4,v=flightSchool.get(d),dark=d===5&&shorePlots.sky()===2
  const disk=(c,x,y,z,w,h=w)=>cir(c,x,y,z,w,.112,h,Math.PI/2)
  const spark=(x,y,z,s,col)=>{
   for(let m=0;m<2;m++)part('ou',m?col:white,x,y,z,.139*s,.61*s,.134*s,0,0,m*Math.PI*.5)
  }
  const pos=(x,z,r,j,n)=>[x+sin(j*tau/n)*r,z+cos(j*tau/n)*r]
  function flower(x,y,z,r,c,tip=gold){
   for(let j=0;j<5;j++)orb(c,x+.301*r*sin(tau*j/5),y+.301*r*cos(tau*j/5),z,.458*r,.458*r,.251*r)
   orb(tip,x,y,z+.103*r,.446*r,.431*r,.329*r)
  }
  function hearts(x,z,y,r,c=jade){
   for(let j=-1;j<=1;j++){
    const u=x+.189*j*r
    orb(j?c:green,u,y+(j?0:.08)*r,z,.258*r,.547*r,.187*r,-.295,.11,-j*.82)
   }
  }
  function groveTree(x,z,m){
   const k=.932+.129*(m%3),sign=m%2?-1:1,y=2.029+.188*(m%4)
   const q=sign*.173*k
   cir(jade,x,.062,z,1.243,.128,1.22)
   part('t',brown,x,.768,z,.612,1.502,.589)
   for(let s of sides){
    wire(x,1.018,z,x+.525*s,y-.101,z-.162,.289,wood)
    orb(wood,x+s*.184,.23,z+.181,.256,.618,.227,0,0,s*.826)
    if(detail)hearts(x+.469*s,z+.168,.262,.734,m%3?fern:jade)
   }
   // Four little bunches grow on arms of different lengths.
   for(let j=0;j<4;j++){
    const a=j*tau/4+.39*m,r=.633*k
    const u=x+cos(a)*r+q,b=z+.547*k*sin(a),h=y+.157*cos(a)+.196*(j%2)
    leaf(j%2?fern:jade,u,h-.385,b,1.312*k,.924*k,1.136*k)
    orb(j%2?bloom:rose,u,h,b,1.504*k,1.122*k,1.374*k)
    orb(j%2?rose:blush,u-.078,h+.193,b,1.446*k,1.079*k,1.366*k)
    if(detail){
     if(j%2===0)orb(blush,u-.264,h+.129,b+.431,1.039*k,.818*k,.693*k)
     for(let n=0;n<(won?2:1);n++){
      const ab=a+.134+.729*n
      const X=u+.611*k*cos(ab),Y=h+.196*k+.357*k*n,Z=b+.595*k*sin(ab)
      if(won)flower(X,Y,Z,.357*k,petals[(m+j+n)%3])
      else leaf(n?white:pink,X,Y,Z,.166,.203,.183)
     }
    }
   }
   orb(rose,x+q,y+.553,z,1.732*k,1.465*k,1.679*k)
   orb(m%3?blush:pink,x+q-.093,y+.785,z+.019,1.599*k,1.281*k,1.537*k)
   if(detail){
    orb(pink,x+q-.538,y+1.047,z+.137,.735*k,.639*k,.797*k)
    hearts(x-q*1.83,z+.275,y+1.221,.836,fern)
    if(won)flower(x+q+.236,y+.915,z+.769*k,.463*k,white)
    for(let j=0;j<6;j++){
     const [u,b]=pos(x,z,.733+.070*j,j+m*.201,6)
     orb(j%2?blush:paper,u,.069,b,.188,.038,.108,0,m+j)
    }
   }
  }
  function spirit(){
   for(const s of sides){
    // Bark grooves and side branches frame the face. The short eyelids
    // are fixed to the face and the pupils track the courier gently.
    for(let j=0;j<3;j++){
     const x=20+s*(1.46+.428*j),z=10.271-j*.367
     wire(x,1.339,z,x-s*.357,3.871,z-.27,.082,brown)
     if(j!==1)orb(ginger,x+.137*s,1.926,z,.163,.72,.117,0,0,.156*s)
    }
    at(20+s*1.204,3.972,10.082,()=>{
     orb('#9f5131',0,.022,-.022,.949,1.213,.321)
     orb('#df863b',0,.014,.038,.841,1.072,.261)
     orb('#e38b45',0,.052,.137,.719,.92,.179)
    })
    pivotAt(20+s*1.204,3.987,10.288,()=>{
     orb(ink,0,0,0,.541,.817,.327)
     orb('#9f4d35',0,-.152,.073,.436,.428,.231)
     orb(white,-.093,.161,.163,.194,.208,.092)
     orb(butter,.094,-.163,.169,.085,.096,.071)
    },(g,t,c)=>{
     const p=face(t,c)
     g.position.x=20+s*1.204+p.look;g.position.y=3.987+p.up*.531
     g.scale.y=1-.947*p.blink
    })
    pivotAt(20+s*1.202,3.964,10.494,()=>{
     for(let m of sides)wire(.355*m,-.013,0,0,.123,0,.109,ink)
     orb(ink,0,.119,0,.114,.105,.102)
    },(g,t,c)=>g.scale.setScalar(face(t,c).blink>.795?1:.00001))
    // A pair of warm dimple spots and leaf eyebrows.
    orb('#f48e75',20+s*1.852,3.517,10.19,.691,.282,.162)
    for(let j=0;j<3;j++)orb(pink,20+s*(1.668+.161*j),3.563+.033*(j%2),10.278,.081,.105,.058)
    pivotAt(20+s*1.178,4.691,10.327,()=>{
     orb(jade,0,0,0,1.676,.581,.583,0,0,-s*.294)
     orb(fern,0,.062,.105,1.559,.474,.557,0,0,-s*.306)
     wire(-s*.668,.167,.333,s*.581,-.111,.334,.063,pear)
    },(g,t,c)=>{
     const p=face(t,c)
     g.position.y=4.691+p.up+.128*p.smile
     g.rotation.z=s*.281*p.smile
    })
    if(detail){
     const x=20+s*3.612,z=9.528
     wire(x,4.994,z-.57,x,4.107,z-.293,.048,ginger)
     pivotAt(x,4.107,z-.293,()=>{
      wire(0,0,0,0,-1.104,0,.042,brown)
      orb(gold,0,-1.057,0,.182,.175,.182)
      part('t',s<0?mint:rose,0,-1.368,0,.612,.577,.618)
      cir(paper,0,-1.613,0,.652,.126,.645)
      orb(butter,0,-1.766,0,.211,.23,.227)
      box(s<0?jade:cranberry,0,-2.096,0,.231,.456,.086)
     },(g,t,c)=>g.rotation.z=c?s*.07:.189*sin(t*1.88+s))
    }
   }
   orb(amber,20,3.559,10.534,.703,.497,.481)
   orb('#ffbe5b',19.907,3.674,10.737,.198,.086,.061)
   for(let s of sides){
    wire(20,3.124,10.383,20+s*.246,3.138,10.362,.074,bark)
    wire(20+s*.246,3.138,10.362,20+s*.438,3.262,10.333,.074,bark)
   }
   if(!detail)return
   for(let j=-3;j<=3;j++){
    const x=20+1.364*j,y=5.741-.047*j*j,z=10.645-.181*j*j
    for(let s of sides)orb(s<0?fern:green,x+.242*s,y-.471,z+.241,.961,.384,.478,0,.22,s*.422)
    if(j)flower(x,y-.262,z+.404,.603,j%2?pink:white)
   }
  }
  function crystal(x,z,m){
   // A fan of faceted shards. Change the slope and face colours along
   // the shore so the silhouette still reads when the sky gets dark.
   const k=.837+(m%4)*.102,H=m<8?1.193:.944,twist=m%2?1:-1
   const high=shorePlots.sky()===2
   cir(night,x,.098,z,1.872*k,.147,1.363*k)
   cir(lilac,x,.167,z,1.626*k,.076,1.207*k)
   for(let j of [-1,1,0]){
    const b=j*twist,h=(j?1.421+.629*(b<0):2.623)*H
    const c=j?b<0?'#806ad7':'#4392c3':won?'#ffb538':'#ab92ff'
    const shine=j?b<0?'#b8a1ff':'#64dbfe':won?'#ffd366':'#c2aaff'
    const edge=j?b>0?ice:'#f8c6ff':won?'#fff298':'#b7ecff'
    const w=j?.736:1.003,z0=.811*w
    at(x+.342*j*k,.159,z+.112*j,()=>{
     part('o',c,0,h*.427,0,w*1.166,h*1.13,z0*1.131)
     part('ou',shine,-.051*w,h*.441,.105*w,w*.945,h*1.104,z0*.972)
     part('ou',edge,-.218*w,h*.583,.229*w,w*.489,h*.706,z0*.483)
     if(detail){
      part('ou',white,-.218*w,h*.583,.372*w,w*.114,h*.528,z0*.252)
      part(high?'ou':'o',shine,.024*w,h*.281,.276*w,.631*w,h*.529,.536*z0,0,0,-.326)
      if(!j||b===1)spark(-.147*w,h*.682,.483*w,.521,white)
     }
     if(won&&!j)spark(0,h+(.265*k),0,1.034,butter)
    },0,.115*twist,j?-j*(b===1?.593:.434):.074*twist,k)
   }
   for(let j=-1;j<=1;j++){
    const u=x+j*.403,b=z+.399
    part('l',j?blue:lilac,u,.325,b,.702,.578,.596,0,.116,-j*.263)
    if(detail)part('o',j?sky:white,u,.574,b+.094,.242,.481,.265,0,.241,-j*.753)
    part('ou',j?ice:white,u,.394,b+.24,.137,.106,.124)
   }
  }

  function teapot(x,z){
   const y=5.885
   cir(brown,x,y-.446,z,1.853,.211,1.593)
   cir(gold,x,y-.327,z,1.736,.151,1.62)
   orb(jade,x,y+.168,z,1.98,1.588,1.682)
   orb(paper,x,y+.233,z+.038,1.987,1.513,1.673)
   cir(lagoon,x,y-.118,z,1.833,.157,1.62)
   cir(mint,x,y+.848,z,1.536,.153,1.283)
   orb(jade,x,y+.968,z,1.118,.419,1.176)
   orb(gold,x,y+1.236,z,.497,.356,.442)
   for(let j=0;j<11;j++){
    const p=n=>[x-.987-.468*sin(n*Math.PI/11),y+.291+.549*cos(n*Math.PI/11),z]
    wire(...p(j),...p(j+1),.176,lagoon)
   }
   wire(x+.73,y+.119,z,x+1.353,y+.642,z,.366,lagoon)
   wire(x+1.253,y+.578,z,x+1.464,y+.888,z,.287,mint)
   cir(gold,x+1.457,y+.882,z,.562,.147,.531,0,0,-.502)
   flower(x,y+.34,z+.821,.721,rose)
   if(detail)for(let j=0;j<3;j++)pivotAt(x+1.545,y+1.095,z,()=>{
    orb(white,0,0,0,.293,.347,.256)
    orb(paper,.129,-.067,0,.189,.206,.145)
   },(g,t,c)=>{
    const f=((c?.153:t*.401)+j/3)%1
    g.position.x=x+1.596+.271*sin(f*5.49)
    g.position.y=y+1.126+f*.976
    g.scale.setScalar(sin(f*Math.PI))
   })
  }
  function roofBee(x,z){
   const y=6.167
   cir(brown,x,5.529,z,.214,.789,.207)
   orb(amber,x,y,z,1.802,1.016,1.069)
   orb(gold,x+.027,y+.072,z+.028,1.807,.991,1.082)
   for(let m=0;m<2;m++)cir(bark,x-.421+m*.448,y+.031,z+.042,1.103-m*.027,.237,1.136,0,0,Math.PI/2)
   part('p',bark,x-.944,y+.047,z,.366,.547,.362,0,0,Math.PI/2)
   orb(gold,x+.703,y+.16,z+.112,1.078,1.113,1.114)
   for(let m of sides){
    orb(ink,x+.812+m*.162,y+.221,z+.623,.126,.205,.085)
    orb(white,x+.782+m*.162,y+.281,z+.659,.062,.061,.034)
    wire(x+.633+m*.192,y+.594,z+.03,x+.734+m*.346,y+.881,z+.086,.068,ink)
    orb(bark,x+.734+m*.346,y+.881,z+.086,.173,.169,.172)
   }
   for(let m of sides)pivotAt(x-.204,y+.313,z,()=>{
    orb(sky,.011,.613,.188*m,.729,1.483,.371)
    orb(white,.037,.664,.249*m,.623,1.296,.36)
    orb(ice,.026,.603,.341*m,.269,1.016,.268)
   },(g,t,c)=>{
    const a=c?0:.276*sin(t*9.822)
    g.rotation.z=.31+.432*m+a*m
    g.rotation.x=m*.503-.22
   })
  }
  function planet(x,z){
   orb(amber,x,5.862,z,2.132,2.107,2.152)
   part(dark?'su':'s',dark?'#eb8c35':'#ffbc46',x-.046,5.971,z+.04,2.118,2.085,2.169)
   if(dark){
    part('su','#ffc563',x-.115,6.274,z+.044,1.916,1.644,2.114)
    part('cu','#ffd287',x-.064,6.231,z+.062,2.032,.086,2.17,.026,0,.143)
   }
   part(dark?'su':'s',butter,x-.358,6.36,z+.937,.372,.236,.205)
   cir(gold,x,5.774,z,2.194,.161,2.209,.087,0,.227)
   // A real open ring keeps the planet visible at every angle.
   pivotAt(x,5.917,z,()=>{
    for(let j=0;j<36;j++){
     const a=j*tau/36
     part(dark?'bu':'b',paper,sin(a)*1.606,0,cos(a)*1.606,.323,.122,.23,0,a)
     box(blue,sin(a)*1.374,0,cos(a)*1.374,.26,.103,.127,0,a)
    }
    for(let j of [0,13,24]){
     const a=j*tau/36
     orb(j?sky:lilac,sin(a)*1.591,0,cos(a)*1.591,.352,.351,.359)
    }
   },(g,t,c)=>{
    g.rotation.order='ZXY'
    g.rotation.x=c?.067:-.037+.125*sin(t*.71)
    g.rotation.y=c?.425:t*.364
    g.rotation.z=.461
   })
  }
  function tower(x,z){
   for(let m=0;m<3;m++)cir([navy,gold,blue][m],x,5.227+.157*m,z,2.413-.36*m,.238,2.387-.36*m)
   // The training rocket is tethered to its pad. Its welcome lights
   // follow the saved route, even in reduced-motion mode.
   const trail=v.mask?flightSchool.loops[v.last]:''
   pivotAt(x,5.522,z,()=>{
    for(let s of sides){
     part('t',ruby,s*.497,.361,0,.619,.861,.532,0,0,.342*s)
     orb(coral,s*.527,.579,0,.451,.824,.583,0,0,.279*s)
    }
    cir(navy,0,.151,0,.771,.266,.758)
    part(dark?'su':'s',dark?'#b8b9ed':white,0,1.043,0,1.283,2.194,1.326)
    part(dark?'pu':'p',coral,0,2.047,0,1.201,1.476,1.192)
    orb(gold,0,2.737,0,.196,.216,.203)
    part(dark?'cu':'c',gold,0,1.434,0,1.286,.153,1.299)
    disk(navy,0,.948,.644,.776)
    part(dark?'cu':'c',sky,0,.952,.727,.521,.112,.521,Math.PI/2)
    orb(white,-.082,1.041,.805,.124,.138,.071)
    if(v.mask){
     const c=flightSchool.tones[1][v.color]
     for(let s of sides)part('ou',c,.217*s,-.219,0,.269,.927,.292)
     part('ou',white,0,-.151,.027,.311,.776,.287)
    }
   },(g,t,c)=>{
    const a=v.mask&&!c?t*.833:0
    g.position.y=5.496+(v.mask?.447+.118*sin(a*3):0)
    g.rotation.y=.232*(c?1:sin(t*.653));g.rotation.z=-.146+.087*sin(a)
   })
   for(let j=0;j<4;j++)part('su',!trail?lilac:trail[j]==='L'?ice:gold,x+.413*(j-1.5),5.384,z+.924,.214,.191,.236)
  }
  function canopy(x,z,side){
   const color=tea?jade:side?blue:navy
   // Narrow swatches follow the tapered cloth from peak to hem.
   if(detail)for(let j=0;j<16;j++){
    if(j%2!==0)continue
    at(x,0,z,()=>{
     for(let m=1;m<=9;m++){
      const a=m/10
      box(tea?mint:side?lilac:blue,0,5.428-2.527*a,3.24*a,1.154*a,.126,.56,.674)
     }
    },0,(j+.5)*tau/16)
   }
   for(let j=0;j<13;j++){
    const a=(j-6)*tau/26,[u,b]=pos(x,z,3.027,j-6,26)
    orb(j%2?paper:tea?mint:gold,u,2.922,b,.819,.477,.535,0,a)
    if(detail&&j%2===0){
     if(tea)flower(u,2.769,b+.204,.353,rose)
     else spark(u,2.78,b+.214,.521,gold)
    }
   }
   cir(color,x,5.301,z,1.467,.261,1.441)
   cir(gold,x,5.422,z,1.286,.114,1.264)
   if(tea)teapot(x,z)
   else if(side)tower(x,z)
   else planet(x,z)
  }
  function beeStripes(x,z){
   if(detail)for(let j=-4;j<=4;j++){
    const a=j*.301,h=2.792-.132*(j%3)
    const [u,b]=[x+3.016*sin(a),z+3.012*cos(a)]
    orb(amber,u,h+.115,b,.412,.649,.404)
    orb(butter,u,h+.22,b+.033,.398,.628,.433)
    orb(paper,u-.041,h+.086,b+.229,.076,.136,.064)
   }
   for(let s of sides)for(let j=0;j<3;j++){
    const x0=x+s*(1.74-(j===2?.401:0)),y=3.594+.73*j
    disk(wood,x0,y,z+2.207-.49*j,.568)
    disk(paper,x0,y,z+2.255-.49*j,.461)
    disk(amber,x0,y,z+2.316-.49*j,.308)
   }
   roofBee(x,z)
  }


  function dome(){
   const x=20,z=7.42,phase=shorePlots.sky(),lit=phase===2
   const g=lit?'#ffe584':gold
   // A brass scale and two painted night charts. The three circular
   // windows between them are reserved for puzzle memories in islet.js.
   for(let j=0;j<21;j++){
    const a=(j-10)*.147
    at(x,0,z,()=>{
     box(lilac,0,3.381,3.881,.087,.371,.074)
     if(j%2&&detail)part(lit?'su':'s',j%3?butter:ice,0,3.302,3.954,.169,.172,.133)
    },0,a)
   }
   for(let j=-2;j<=2;j++){
    const a=(j+.5)*.656
    at(x,0,z,()=>{
     const P=n=>[0,4.639+2.613*sin(n*.144),3.677*cos(n*.144)]
     for(let j=-1;j<10;j++)wire(...P(j),...P(j+1),.082,blue)
     for(let j=0;j<4;j++)spark(.053,4.811+j*.523,3.713-.105*j*j,.346,sky)
    },0,a)
   }
   for(let m=0;m<3;m++){
    const [h,w]=[[6.718,3.491],[6.888,3.226],[7.073,2.716]][m]
    part(lit&&m===1?'cu':'c',m===1?g:navy,20,h,z,w,.218,w)
   }
   cir(g,20,7.323,z,.619,.843,.611)
   pivotAt(x,7.718,z,()=>{
    cir(navy,0,.342,0,1.524,3.756,1.523)
    cir(blue,0,.731,0,1.541,1.985,1.544)
    for(let j of [-1.322,-.411,1.508,2.117])part(lit?'cu':'c',lit?'#ffc75f':g,0,j,0,1.681,.133,1.687)
    for(let j=0;j<10;j++){
     const a=j*tau/10
     part('su',j%2?ice:gold,.811*cos(a),1.722,.811*sin(a),.099,.112,.093)
    }
    cir(night,0,2.244,0,1.531,.136,1.538)
    part(lit?'cu':'c',sky,0,2.301,0,1.393,.129,1.399)
    part(lit?'su':'s',blue,0,2.399,0,1.113,.219,1.111)
    part(lit?'su':'s',ice,.211,2.485,.187,.452,.123,.413)
    cir(navy,0,-1.902,0,.809,.971,.819)
    cir(g,0,-2.311,0,1.026,.181,1.023)
    cir(night,0,-2.432,0,.592,.162,.588)
    for(let j=0;j<3;j++)box(ice,.744,.003+.261*j,0,.063,.112,.322)
   },(g,t,c)=>{
    const a=c?0:sin(t*.362)
    g.rotation.x=.437+.122*a;g.rotation.y=-.369+.167*a
    g.rotation.z=-.99+(c?0:.152*cos(t*.547))
   })
   if(detail)for(let j of [-2,-1,1,2])at(x,0,z,()=>{
    box(navy,0,.716,3.487,1.412,.329,.341)
    for(let f of [-1,1])part(lit?'bu':'b',lit?paper:ice,f*.241,2.351,3.727,.306,.469,.036)
    box(gold,0,2.049,3.756,1.069,.101,.092)
    part('o',gold,0,2.919,3.701,.493,.427,.109)
   },0,j*.51)
  }
  function porch(r){
   const s=r.i===1?-1:1,x=r.x+1.844*s,z=12.616
   if(tea){
    box(brown,x,.909,z,1.423,.391,.641)
    box(amber,x,1.143,z,1.521,.159,.713)
    for(let j=-1;j<=1;j++){
     const u=x+j*.421
     if(r.i===1){
      cir(jade,u,1.391,z,.294,.367,.289)
      cir(paper,u,1.576,z,.332,.076,.321)
      hearts(u,z,1.758,.568,j?jade:fern)
     }else{
      orb(amber,u,1.397,z,.397,.431,.383)
      cir(gold,u,1.601,z,.341,.114,.352)
      box(paper,u,1.422,z+.18,.218,.167,.055)
     }
    }
    for(let s of sides){
     orb(fern,x+.547*s,2.361,z-.077,.717,.251,.25,0,0,.509*s)
     flower(x+.406*s,2.363,z+.054,.285,rose)
    }
   }else{
    for(let m=0;m<3;m++)disk([night,gold,lilac][m],x,1.81,z-.181+.092*m,1.406-.164*m)
    disk(blue,x,1.823,z+.074,.913)
    spark(x,1.826,z+.137,1.042,gold)
    for(let s of sides){
     wire(x+.416*s,1.174,z,x+.416*s,.536,z,.059,gold)
     part('ou',ice,x+.416*s,.489,z,.211,.314,.223)
    }
   }
   for(let n=0;n<3;n++){
    const w=r.x,u=13.91+n*.781
    box(tea?'#e7ac61':'#7668b9',w,.044,u,3.301,.045,.724)
    for(let j=-1;j<=1;j++)box(tea?j===0?paper:'#f3cc82':j===0?'#c5bef6':lilac,w+j*.943,.083,u,.894,.032,.543)
    for(let s of sides)part(tea?'c':'cu',tea?ginger:sky,w+1.472*s,.081,u,.186,.028,.187)
   }
  }
  return {groveTree,spirit,crystal,canopy,beeStripes,dome,porch}
 }

 function inks(p,d,won){
  const {box,oval,edge,line,shape,shadow,flower,shine}=p,round=Math.round
  const tea=d===4,detail=S.detail,route=flightSchool.get(d)
  function tiny(x,y,c){
   oval(x,y,3,2,c);oval(x,y,2,3,c);oval(x,y,1,1,gold)
  }
  function crown(x,y,m){
   const s=m%2?-1:1,w=16+m%3,h=21+m%4*2
   shadow(x,y,17,5)
   oval(x,y-1,9,3,jade)
   edge(x-4,y-h,9,h,wood,bark)
   box(x-1,y-h+1,3,h-3,ginger)
   for(let h of sides){
    line(x-1,y-9,x+h*8,y-18,brown,3)
    oval(x+7*h,y-3,4,3,jade);oval(x+7*h,y-5,2,2,green)
    box(x+12*h,y,3,1,pink)
   }
   const bunch=(u,v,w,col,rim)=>{
    oval(u,v,w,w,cranberry);oval(u,v-1,w-1,w-2,rim)
    oval(u-1,v-3,w-2,w-4,col);oval(u-4,v-5,3,2,pink)
   }
   const u=x+s*2,v=y-h
   for(let h of sides){
    oval(u+10*h,v+2,10,10,jade);oval(u+10*h,v+2,10,8,green)
    bunch(u+h*9,v,10,blush,rose)
   }
   bunch(u+3*s,v-5,w-3,rose,bloom)
   bunch(u-5*s,v-11,w-5,m%2?pink:blush,rose)
   oval(u+5,v-15,4,2,fern);oval(u+6,v-16,3,1,green)
   if(detail)for(let j of [-1,0,1]){
    const a=x+j*11,b=v-4+j*s*2
    if(won)tiny(a,b,j?paper:white)
    else{box(a,b,2,2,pink);box(a+2,b+2,1,1,white)}
   }
  }
  function crystal(x,y,m){
   const h=26+(m%4)*4+(m<8?4:0)
   shadow(x,y,16,5)
   oval(x,y-2,14,5,night);oval(x,y-3,12,4,lilac)
   for(const s of [1,-1,0]){
    const a=x+s*6,b=y+s-4,H=s?Math.floor(.67*h)+(s*(m%2?1:-1)>0?-4:1):h-4
    const grey=s<0?navy:s?blue:won?wood:plum
    const mid=s<0?lilac:s?'#38ade7':won?amber:lilac
    const hot=s<0?'#dfd4ff':s?sky:won?butter:ice
    const t=s?10*s:m%2?-1:1,l=s?(s===1?-1:-11):-8,r=s?(s===1?11:1):8
    const v=-Math.floor(H*.43),w=t/2
    shape(a,b,[[0,1],[l,v],[t,-H],[r,v]],night)
    shape(a,b,[[0,0],[l+1,v],[t,-H+2],[r-1,v]],mid)
    shape(a,b,[[0,0],[w+1,v],[t,-H+2],[r-1,v]],grey)
    shape(a,b,[[0,-2],[l+1,v],[t,-H+2],[w,v]],hot)
    line(a+l+2,b+v,a+t,b-H+4,paper)
    line(a+w,b+v,a,b-2,s?ice:butter)
    if(!s&&won)shine(a+t,b-H-3)
   }
   for(let j=-1;j<=1;j++)oval(x+j*5,y-3,2,2,j?blue:sky)
  }
  function awning(x,y,c){
   shape(x,y,[[-46,-36],[0,-75],[46,-36]],night)
   shape(x,y,[[-43,-37],[0,-72],[43,-37]],c)
   for(let j=-3;j<=3;j++){
    if(j%2)shape(x,y,[[0,-71],[j*12-5,-36],[j*12+5,-36]],tea?mint:lilac)
    line(x,y-71,x+j*12,y-36,paper,1)
   }
   for(let j=-3;j<=3;j++){
    const u=x+j*12
    oval(u,y-35,7,5,tea?jade:navy)
    oval(u,y-36,6,5,j%2?paper:tea?mint:gold)
    if(!(j%2)&&detail){
     if(tea)tiny(u,y-33,blush);else shine(u,y-34)
    }
   }
   edge(x-11,y-75,23,6,gold,ink);box(x-9,y-73,18,1,paper)
  }
  function kitchen(x,y){
   // Silhouetted handle, spout, glaze, lid and an enamel flower.
   oval(x-13,y-6,9,9,jade)
   oval(x-13,y-6,6,6,mint);oval(x-13,y-6,4,4,pool)
   line(x+8,y-4,x+21,y-15,jade,5);line(x+9,y-4,x+20,y-12,mint,3)
   edge(x+18,y-17,9,5,gold,brown)
   oval(x,y-7,15,12,brown);oval(x,y-8,14,11,gold)
   oval(x,y-8,14,10,paper)
   oval(x-2,y-10,8,6,white)
   box(x-10,y+1,22,2,jade)
   oval(x,y-17,11,3,jade);oval(x,y-18,9,2,mint)
   oval(x,y-21,3,3,gold)
   tiny(x+1,y-7,rose)
  }
  function sill(x,y,j){
   const h=j?1:-1,u=x+h*25
   if(tea){
    edge(u-11,y-10,23,7,brown,bark)
    edge(u-12,y-11,25,4,ginger,bark)
    for(let m=-1;m<=1;m++){
     const q=u+m*7
     edge(q-3,y-17,7,7,j?ginger:jade,bark)
     box(q-3,y-18,7,2,j?gold:green)
     if(!j){
      oval(q+(m%2?-2:2),y-20,3,2,fern);oval(q,y-22,2,2,green)
     }else box(q-1,y-15,3,2,paper)
    }
    tiny(u-7,y-26,pink);tiny(u+7,y-27,rose)
   }else{
    for(let s of sides){
     line(u+s*6,y-18,u+s*6,y-5,gold)
     oval(u+s*6,y-5,1,2,paper)
    }
    oval(u,y-20,10,10,night);oval(u,y-20,9,9,gold)
    oval(u,y-20,7,7,lilac);oval(u,y-20,6,6,blue)
    shine(u,y-20)
   }
  }
  function branch(x,y){
   for(let h of sides){
    for(let j=0;j<3;j++){
     const u=x+h*(28+j*5)
     line(u+h*3,y-6,u-3*h,y-46,wood,2)
     line(u+2*h,y-16,u-h*2,y-37,ginger)
    }
    oval(x+24*h,y-34,6,3,warm)
    for(let j=0;j<3;j++)box(x+21*h+3*j*h,y-35+j%2,1,2,pink)
    for(let j=0;j<4;j++){
     oval(x+(j*15+4)*h,y-55-j%2*2,5,3,j%2?jade:fern)
     tiny(x+(j*15+5)*h,y-56-j%2*2,j%2?white:pink)
    }
    line(x,y-31,x+h*5,y-33,bark,2)
    if(detail){
     const b=x+49*h
     line(b,y-58,b,y-30,brown)
     shape(b,y-30,[[-4,0],[-3,-6],[0,-8],[3,-6],[4,0]],h<0?lagoon:rose)
     box(b-4,y-31,9,2,paper);box(b-1,y-29,3,4,gold)
    }
   }
   tiny(x,y-65,paper)
  }
  function main(x,y){
   oval(x,y-48,52,39,night)
   oval(x,y-47,50,38,navy);oval(x,y-52,49,32,blue)
   oval(x,y-69,29,13,'#7584e7')
   for(let s of sides)for(let j of [1,2]){
    const u=x+s*j*19
    line(x+s*7,y-80,u,y-47,navy)
    line(x+s*8,y-79,u+1,y-48,lilac)
    shine(u,y-49)
   }
   edge(x-52,y-40,105,41,paper,navy,2)
   box(x-49,y-5,98,5,lilac)
   edge(x-57,y-45,115,10,blue,navy,2)
   box(x-54,y-43,109,2,gold)
   for(let j=-6;j<=6;j++)box(x+8*j-1,y-38,3,2,j%2?white:gold)
   for(let u of [-40,-24,24,40]){
    edge(x+u-6,y-31,13,21,sky,navy,2)
    box(x+u-4,y-29,9,6,shorePlots.sky()===2?butter:paper)
    box(x+u,y-29,1,17,white);box(x+u-5,y-22,11,1,gold)
    edge(x+u-8,y-12,17,5,lilac,navy)
   }
   edge(x-18,y-83,37,7,gold,night)
   edge(x-12,y-87,25,6,blue,night)
  }
  function animate(t,x,y){
   const calm=S.calm
   if(x===280){
    if(tea){
     const f=face(t,calm)
     for(let s of sides){
      const u=x+17*s,h=y-43,v=h-9-round(f.smile*2)
      if(f.blink>.61){
       line(u-4,h,u,h-2,bark,2);line(u,h-2,u+4,h,bark,2)
      }else{
       oval(u,h,5,6,brown);oval(u+round(12*f.look),h,4,5,ink)
       oval(u+round(12*f.look)-1,h-2,1,2,white);box(u+2,h+2,1,1,butter)
      }
      oval(u,v,10,3,jade);oval(u,v-1,8,2,green)
     }
    }else{
     const w=x+round(calm?0:3*sin(t*.347)),h=y-90+round(calm?0:2*cos(t*.464))
     edge(x-5,y-97,11,15,navy,night,2)
     line(w-23,h+4,w+9,h-18,night,11)
     line(w-21,h+6,w+10,h-15,blue,7)
     for(let j=0;j<3;j++){
      const a=w+5-11*j,b=h-15+8*j
      line(a,b,a+8,b+10,gold,3);box(a,b,1,2,paper)
     }
     oval(w+14,h-11,9,8,night);oval(w+14,h-11,8,7,gold)
     oval(w+14,h-11,6,6,pool);oval(w+14,h-11,5,5,sky)
     box(w+12,h-14,3,2,paper)
    }
   }else if(tea){
    if(x<280){
     if(detail)for(let j=0;j<3;j++){
      const a=((calm?.124:t*.41)+j/3)%1,r=round(2.81*sin(a*Math.PI))
      if(r>0)oval(x+23+round(3*sin(5*a)),y-93-15*a,r,r,white)
     }
    }else{
     const b=y-78,l=round(calm?0:3*sin(t*10))
     for(let h of sides){
      oval(x+h*7,b-7+l,6,8,sky)
      oval(x+h*7,b-7+l,5,7,white)
      line(x+h*8,b-9+l,x+h*4,b-4,ice,2)
     }
     oval(x,b,14,7,bark);oval(x,b-1,13,6,gold)
     for(let j of [-7,-2])box(x+j,b-6,3,12,ink)
     for(let h of sides){
      line(x+9+2*h,b-6,x+9+5*h,b-12,bark)
      oval(x+9+5*h,b-12,1,2,bark)
     }
     oval(x+10,b-2,6,6,brown);oval(x+10,b-3,5,5,gold)
     for(let h of sides)box(x+10+2*h,b-4,1,3,ink)
    }
   }else if(x<280){
    const b=y-80
    oval(x,b,14,14,night);oval(x,b-1,13,13,amber)
    oval(x,b-3,12,10,gold);oval(x-4,b-7,3,2,paper)
    line(x-22,b+6,x+21,b-5,navy,4)
    line(x-22,b+6,x+21,b-5,paper,2)
    const a=calm?-.212:t*.406
    for(let j=0;j<3;j++){
     const u=x+22*sin(a+tau*j/3),v=b-6*sin(a+tau*j/3)+3*cos(a+tau*j/3)
     oval(u,v,2,2,j?sky:lilac)
    }
   }else{
    const a=route.mask?round(5+(calm?0:sin(t*2.36)*2)):0,b=y-74-a
    if(route.mask)for(let j of [-1,1])oval(x+j*3,b+2,2,a,ice)
    for(let s of sides)shape(x,b,[[s*5,-14],[s*12,-4],[s*12,0],[s*5,-2]],coral)
    oval(x,b-10,9,13,night);oval(x,b-10,8,11,paper)
    shape(x,b,[[-8,-16],[0,-31],[8,-16]],ruby)
    shape(x,b,[[-7,-16],[0,-29],[5,-16]],coral)
    box(x-8,b-16,17,2,gold)
    oval(x,b-9,5,5,navy);oval(x,b-9,3,3,sky);box(x-2,b-11,2,2,white)
    for(let j=0;j<4;j++)box(x+5*j-8,y-73,3,2,!route.mask?lilac:flightSchool.loops[route.last][j]==='L'?ice:gold)
   }
  }
  return {crown,crystal,awning,kitchen,sill,branch,main,animate}
 }
 return {theatre,inks,face}
})()


