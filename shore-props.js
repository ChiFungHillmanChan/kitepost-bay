// Swatches are saved as colour indices. Reflection uses the very same cell
// lookup at the table, in the window and on the sunlit outdoor paving.
const shoreGlass=['#ce384b','#f69b23','#ffe587','#62c7ad','#4595db','#7159af','#ed8ca8','#fff9da']
const paneDefault='35174462'
function glassCell(code,x,y){return +code[2*y+(x<2?x:3-x)]}
function shoreModels(k){
 const {at,box,orb,cir,part,wire,pivotAt}=k
 const ink='#392940',grain='#c67c41',wood='#864626',cedar='#a96239',orange='#f79238',red='#e74d43',gold='#ffbd3a',cream='#ffedc2',white='#fff9e7',fern='#398753',sea='#39b6b1',jade='#217884',lake='#3977bc',mint='#8add87',plum='#744294',rose='#f78991'
 const sides=[-1,1],tau=Math.PI*2
 function pear(s=0){
  const tones=['#ffcc30','#9ccd42','#ffd845']
  orb(tones[s],0,.31,0,.674,.591,.668)
  orb(tones[s],0,.53,0,.467,.581,.453)
  wire(0,.598,0,.126,.934,0,.065,wood)
  orb(fern,-.03,.822,0,.374,.139,.218,0,0,-.574)
  orb(white,-.12,.514,.215,.091,.128,.064,0,.064,-.432)
  if(!s)for(let [u,v] of [[0,.406],[-.162,.273],[.16,.273]])orb(wood,u,v,.317,.093,.09,.047)
  if(s===1)for(const u of [-.134,0,.134])orb(jade,u,.304,.315,.069,.231,.041,0,0,-.23)
 }
 function basket(x,y,z,pattern,size,full=true){
  at(x,y,z,()=>{
   box(wood,0,.121,0,1.326,.209,1.273)
   for(const i of [-1,1])for(let b=0;b<2;b++){
    box(b?grain:cedar,i*.632,.248+b*.225,0,.114,.194,1.329)
    box(b?grain:cedar,0,.248+b*.225,i*.634,1.336,.194,.105)
   }
   for(let s of sides)for(let n of sides)box(wood,n*.555,.327,s*.558,.156,.674,.137)
   if(full)for(let [u,v] of [[-.257,-.219],[.233,-.236],[0,.226]])at(u,.266,v,()=>pear(pattern),0,0,u*.344,.843)
   box(cream,0,.413,.707,.702,.474,.066)
   if(pattern===0)for(let a=0;a<3;a++)orb(red,.161*(a-1),.365+.099*(a%2),.759,.104,.108,.028)
   if(pattern===1)for(let a=-1;a<=1;a++)box(jade,a*.165,.393,.754,.075,.26,.026,0,0,-.328)
   if(pattern===2)orb(orange,0,.404,.758,.305,.298,.025)
  },0,0,0,size)
 }
 function sprocket(x,y,z,size,turn=0,spokes=8){
  pivotAt(x,y,z,()=>{
   at(0,0,0,()=>{
    cir(wood,0,0,0,1.647,.331,1.647,Math.PI/2)
    cir(grain,0,0,.164,1.475,.084,1.475,Math.PI/2)
    cir(wood,0,0,.2,1.162,.096,1.162,Math.PI/2)
    for(let i=0;i<spokes;i++){
     const a=i*tau/spokes,u=Math.cos(a),v=Math.sin(a)
     box(cedar,u*.843,v*.843,0,.307,.299,.306,0,0,a)
     wire(0,0,.27,u*.704,v*.704,.27,.134,gold)
    }
    cir(orange,0,0,.271,.589,.223,.589,Math.PI/2)
    cir(ink,0,0,.4,.241,.113,.241,Math.PI/2)
   },0,0,0,size)
  },(g,t,calm)=>g.rotation.z=calm?.232:t*turn)
 }
 function fan(x,y,z,size,rate=0,sails=false){
  pivotAt(x,y,z,()=>{
   at(0,0,0,()=>{
    for(let i=0;i<4;i++)at(0,0,0,()=>{
     box(cedar,0,.535,0,.089,1.123,.128)
     if(sails){
      box(cream,.186,.751,0,.307,.707,.117)
      for(let h=0;h<4;h++)box(h===1?gold:wood,.161,.501+h*.182,.06,.379,.047,.05)
      box(wood,.346,.748,0,.052,.748,.135)
     }else{
      orb([red,gold,sea,rose][i],.196,.587,0,.451,.883,.29,0,0,-.443)
      orb(cream,.082,.694,.152,.079,.189,.055,0,0,-.496)
     }
    },0,0,tau*i/4)
    cir(gold,0,0,.131,.392,.248,.392,Math.PI/2)
    orb(red,0,0,.29,.229,.235,.137)
   },0,0,0,size)
  },(g,t,calm)=>g.rotation.z=.432+(calm?0:t*rate))
 }
 function pane(x,y,z,size,floor=false,code=S.craft?.pane||paneDefault){
  at(x,y,z,()=>{
   if(!floor){
    box(jade,0,0,-.119,4.322,4.322,.286)
    box(gold,0,0,-.053,4.091,4.091,.258)
   }
   for(let row=0;row<4;row++)for(let i=0;i<4;i++){
    const color=shoreGlass[glassCell(code,i,row)]
    const u=i-1.5,v=1.5-row
    box(color,u,v,.072,.919,.919,.169)
    if(!floor){
     box(white,u-.256,v+.187,.171,.075,.414,.034,0,0,-.5)
     orb(white,u-.053,v+.348,.17,.108,.104,.032)
    }
   }
   if(!floor)for(let i=0;i<5;i++)for(let j=0;j<5;j++)orb(i===2||j===2?gold:cream,i-2,j-2,.164,.13,.131,.054)
  },floor?-Math.PI/2:0,0,0,size)
 }
 function chime(x,y,z,n,color,size=.6){
  if(n===1)return bell(x,y,z,color,size)
  at(x,y,z,()=>{
   cir(gold,0,1.045,0,.167,.318,.175)
   if(n===0){
    for(let i=-2;i<=2;i++){
     orb(color,.236*i,.576-.056*i*i,0,.52,1.072-.06*i*i,.533,0,0,-i*.273)
     orb(cream,.237*i,.572-.058*i*i,.247,.047,.483-.052*i*i,.087,0,0,-i*.317)
    }
    box(gold,0,.092,.135,.71,.242,.467)
   }else{
    for(let i=0;i<5;i++)at(0,.561,0,()=>{
     part('p',color,0,.464,0,.588,.717,.412)
    },0,0,tau*i/5)
    orb(color,0,.56,.012,.909,.913,.579)
    orb(gold,0,.56,.241,.526,.521,.257)
   }
   orb(orange,0,-.09,0,.277,.282,.314)
  },0,0,0,size)
 }
 function bell(x,y,z,color,size=.6){
  at(x,y,z,()=>{
   cir(gold,0,.899,0,.184,.37,.179)
   orb(color,0,.599,0,.821,.851,.813)
   part('t',color,0,.373,0,.952,.398,.954)
   cir(gold,0,.193,0,1.112,.173,1.123)
   cir(wood,0,.103,0,.917,.062,.908)
   orb(orange,0,.024,0,.328,.314,.332)
   orb(white,-.192,.694,.328,.094,.192,.065,0,0,-.343)
  },0,0,0,size)
 }
 function vane(x,y,z,s){
  at(x,y,z,()=>{
   cir(wood,0,0,0,.115,1.998,.128)
   orb(gold,0,.745,0,.295,.297,.301)
   box(wood,0,.52,0,2.237,.086,.112)
   part('p',red,-1.062,.527,0,.492,.689,.289,0,0,Math.PI/2)
   for(const i of sides)box(orange,.879,.527+.134*i,0,.531,.174,.135,0,0,.437*i)
   for(const i of sides)orb(i<0?rose:sea,i*.63,.219,0,.145,.145,.149)
   box(cream,0,.216,0,1.404,.037,.078)
  },0,0,0,s)
 }
 function scale(x,y,z,s,balanced){
  at(x,y,z,()=>{
   box(wood,0,.096,0,1.386,.19,.865)
   cir(gold,0,.309,0,.595,.278,.609)
   cir(cedar,0,.926,0,.144,1.729,.147)
   orb(gold,0,1.86,0,.256,.287,.243)
   at(0,1.592,0,()=>{
    box(jade,0,0,0,2.7,.149,.196)
    for(let sign of sides){
     const a=sign*1.138
     for(let l of sides)wire(a,0,0,a+l*.461,-.728,0,.049,cedar)
     cir(gold,a,-.771,0,.992,.134,.914)
     if(balanced||sign<0){
      const big=S.d===3&&balanced&&shoreGames.get('squares')?sign<0:sign>0
      for(const j of big?[0]:sides){
       const u=a+j*.186,r=big?.516:.309
       part('t',big?red:lake,u,-.692+r*.5,0,r,r,r)
       orb(gold,u,-.684+r,0,r*.37,r*.274,r*.37)
      }
     }
    }
   },0,0,balanced?0:.136)
   cir(gold,0,1.581,.131,.298,.164,.298,Math.PI/2)
  },0,0,0,s)
 }
 return {pear,basket,sprocket,fan,pane,bell,chime,vane,scale}
}
