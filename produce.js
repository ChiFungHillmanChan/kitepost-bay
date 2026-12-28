// These props reflect the same Bay Club records as the journal. No extra
// inventory or time-based state is kept in the paintings.
const gardenRail={id:'pots',x:33.57,z:16.1,w:3.34,d:.84,front:[33.57,17.58]}
const picnicSpot={id:'blanket',x:26.64,z:21,w:1.76,d:2.14,front:[26.82,22.78]}
const produceColors=['#f64b44','#f7d233','#ff6398']
const cropStage=v=>v?(v-1)%3+1:0
const cropKind=v=>Math.floor((v-1)/3)
const plotSignature=()=>{
 const c=S.club
 if(!c)return
 if(S.room==='packhouse')return c.beds
 if(S.room==='glasshouse')return [c.food,c.beds,c.mail,c.snacks,c.full]
 if(S.room==='cottage')return [c.beds,c.full,c.snacks,c.mail,c.food]
 if(S.room==='post')return c.mail
 if(S.room==='bakery')return c.food.map(n=>Math.min(3,n))
 if(S.room==='jobs')return c.wins.filter(n=>n<15)
 if(S.room||S.pier)return
 if(S.d===1)return c.beds
 if(!S.d)return [c.donated,c.table]
}
function produce(k){
 const {at,box,cir,orb,wire,part,shield}=k
 const red='#ec4335',gold='#feb72a',blossom='#ffd3dc',dark='#83412b',snow='#fff6dc',leaf='#86ca42',fir='#268959',steel='#355879',lagoon='#3fbdc3',wood='#d28852',plum='#8d4684'
 const sides=[-1,1]
 function fruit(i,x,y,z,s){
  at(x,y,z,()=>{
   const c=produceColors[i]
   if(i===0)for(let sign of sides)orb(c,.186*sign,0,0,.76,.936,.926,0,0,-sign*.19)
   if(i===1){
    orb(c,0,-.099,0,.919,.884,.934)
    orb(c,0,.213,0,.663,.822,.628)
   }
   if(i===2){
    orb(c,0,.131,0,1.016,.779,.916)
    orb(c,0,-.121,0,.819,.781,.767)
    for(let j=-1;j<=1;j++){
     orb(gold,j*.256,-.019+Math.abs(j)*.16,.428,.089,.138,.092)
     orb(fir,j*.243,.469,0,.352,.173,.416,0,0,j*.29)
    }
   }else orb(snow,-.235,.176,.392,.118,.166,.103,0,0,-.167)
   wire(0,.349,0,.067,.729,0,.089,dark)
   orb(leaf,.239,.646,0,.458,.203,.322,0,0,.334)
  },0,0,0,s)
 }
 function garden(){
  const {x,z}=gardenRail
  shield(x,z,1.76,2.47,()=>at(x,0,z,()=>{
   box(dark,0,.881,0,3.56,.148,.861)
   box(wood,0,.972,0,3.649,.084,.92)
   for(const i of sides)box(dark,i*1.29,.493,0,.172,.94,.226)
   for(let j=0;j<3;j++){
    const v=S.club?.beds[j]||0,t=cropStage(v)
    at((j-1)*1.118,1.019,0,()=>{
     part('t','#c65831',0,.326,0,.914,.662,.826,Math.PI)
     cir('#eb8752',0,.612,0,.961,.156,.932)
     cir(t===2?'#50304a':'#813a21',0,.706,0,.806,.053,.739)
     for(let n=0;n<=j;n++)orb(snow,(n-j*.5)*.173,.312,.392,.107,.171,.074)
     if(t>0){
      const type=cropKind(v),h=t===1?.998:1.236
      wire(0,.673,0,0,h,0,.082,fir)
      for(let d of sides)orb(d<0?fir:leaf,d*.196,h-.15,0,t===1?.412:.554,.183,.279,0,0,d*.516)
      if(t===3)fruit(type,0,h+.226,0,.691)
      else{
       orb(produceColors[type],0,h,.085,.182,.193,.213)
       if(t===2)for(let d of sides)orb('#65e8ff',d*.332,h+.139,.164,.126,.206,.142)
      }
     }
    })
   }
  }))
 }
 function counter(kind){
  if(kind==='gifts'){
   box(dark,0,1.206,0,1.679,2.397,1.124)
   box(red,0,1.266,.036,1.553,2.109,1.167)
   box(steel,0,1.882,.616,1.093,.172,.112)
   for(let i=0;i<8;i++){
    const won=S.club?.mail.includes(i)
    const x=(i%4-1.5)*.317,y=1.281-Math.floor(i/4)*.37
    box(won?gold:dark,x,y,.639,.262,.301,.074)
    if(won)part('o',snow,x,y,.723,.194,.231,.095)
   }
   box(snow,0,2.17,.661,1.23,.697,.086)
   for(let s of sides)wire(0,2.076,.726,.601*s,2.448,.726,.063,red)
   orb(gold,0,2.093,.716,.218,.236,.137)
   for(let i of [-1,0,1])box(i?red:gold,.457*i,2.451,0,.491,.139,1.211)
   return
  }
  box(dark,0,.54,0,1.615,1.062,1.149)
  box(wood,0,1.081,0,1.852,.186,1.387)
  if(kind==='stall'){
   for(let i of sides)wire(i*.731,1.041,-.446,i*.731,2.423,-.446,.127,dark)
   for(let i=-2;i<=2;i++){
    box(i%2?leaf:snow,i*.381,2.329,0,.386,.17,1.411,.203)
    orb(i%2?leaf:snow,i*.381,2.182,.646,.396,.27,.19)
   }
   for(let i=0;i<3;i++){
    const n=S.club?.food[i]||0,x=(i-1)*.498
    box(dark,x,1.246,0,.491,.18,.932)
    box(wood,x,1.342,.423,.469,.164,.138)
    if(!n)box(produceColors[i],x,1.34,.514,.219,.099,.071)
    for(let j=0;j<Math.min(3,n);j++)fruit(i,x,j===2?1.782:1.427,j===2?0:j*.417-.222,.367)
   }
  }else{
   box(steel,0,1.844,-.353,1.55,1.423,.165)
   for(let i=-1;i<2;i++){
    const done=Array.from({length:5},(_,q)=>S.club?.wins.includes((i+1)*5+q)).filter(Boolean).length
    for(let n=0;n<5;n++)box(n<done?gold:'#aac0d2',i*.429,1.488+.136*n,-.249,.275,.094,.092)
    part('o',done===5?gold:[red,leaf,lagoon][i+1],i*.429,2.27,-.173,.399,.41,.263)
   }
   for(let i=0;i<3;i++)box([plum,gold,red][i],-.224,1.238+i*.117,.12,.873,.124,.548,0,i*.163)
   cir(steel,.489,1.396,.283,.279,.417,.273)
   for(let i of sides)wire(.476,1.452,.29,.534+.145*i,1.937,.312,.063,gold)
  }
 }

 function picnic(furniture){
  const c=S.club,n=c?.donated||0
  if(!n)return
  const values=c.table||[]
  // Purchased furniture stays in its existing display on the left.
  const x=furniture?26.79:26.04,s=furniture?.749:1
  shield(x,21,1.65,1.356,()=>at(x,0,21,()=>{
   for(let i=0;i<n;i++){
    const u=(i%4-1.5)*.599,v=.031+Math.floor(i/4)*.522
    const kind=values[i-n+values.length]
    cir(snow,u,.161,v,.569,.037,.541)
    if(kind==null)orb(gold,u,.304,v,.391,.341,.373)
    else fruit(kind,u,.367,v,.397)
   }
   for(let j=0;j<Math.floor(n/3);j++){
    const x=(j-1.5)*.721,fur=['#a96346','#99643d','#7cba5b','#cc6b38'][j]
    const band=[gold,leaf,lagoon,plum][j]
    at(x,.178,-.706,()=>{
     orb(band,0,.283,0,.542,.546,.496)
     orb(fur,0,.618,.031,.697,.623,.628)
     if(j===2)cir(fir,0,.869,0,.46,.112,.541)
     for(const u of sides){
      if(j<2)orb(fur,u*.227,.882,0,.251,.217,.193)
      if(j===3)part('p',fur,u*.241,.937,0,.279,.427,.261,0,0,-u*.145)
      orb(snow,u*.088,.531,.281,.243,.182,.123)
      orb(steel,u*.139,.681,.326,.086,.114,.055)
      orb(fur,u*.239,.316,.147,.141,.199,.213)
     }
     orb(dark,0,.57,.353,.062,.055,.044)
    })
   }
  },0,0,0,s))
 }
 return {garden,counter,picnic,fruit}
}

