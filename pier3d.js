// Star Pier. The pixel and WebGL parks sample the same centreline and
// vehicle centres. Distances are metres. Yaw zero points south (+Z).
const pierSpline=[
 [10,.781,14],[11.97,.779,14],[13.94,1.36,14.1],[15.891,2.43,13.177],
 [16.7,3.82,11.14],[15.891,5.26,9.219],[13.94,5.99,8.403],[11.97,6.313,8.396],
 [10,6.37,8.28],[8.03,6.32,8.164],[6.06,6.161,8.157],[4.109,5.884,7.341],
 [3.3,5.48,5.42],[4.109,4.591,3.383],[6.06,3.743,2.46],[8.03,3.28,2.56],
 [10,3.018,2.56],[11.97,2.81,2.56],[13.94,2.236,2.46],[15.891,1.574,3.383],
 [16.7,1.124,5.42],[15.891,.98,7.341],[13.94,1.042,8.157],[11.97,1.194,8.164],
 [10,1.234,8.28],[8.03,1.25,8.396],[6.06,1.296,8.403],[4.109,1.414,9.219],
 [3.3,1.706,11.14],[4.109,1.936,13.177],[6.06,1.422,14.1],[8.03,.853,14]
]
function splinePoint(u){
 const n=pierSpline.length,v=(u-Math.floor(u))*n,i=Math.floor(v),s=v-i
 const a=pierSpline[(i+n-1)%n],b=pierSpline[i],c=pierSpline[(i+1)%n],d=pierSpline[(i+2)%n]
 // A periodic cubic B-spline keeps position, tangent and curvature
 // continuous. There is room for a tall hat under the high crossing.
 const p=[],t=[]
 for(let j=0;j<3;j++){
  const A=(c[j]-a[j])*.5,B=(a[j]+c[j])*.5-b[j],C=(d[j]-a[j])/6+(b[j]-c[j])*.5
  p.push((a[j]+4*b[j]+c[j])/6+s*(A+s*(B+C*s)))
  t.push(A+s*(2*B+3*C*s))
 }
 const yaw=Math.atan2(t[0],t[2]),h=Math.hypot(t[0],t[2])
 const pitch=-Math.atan2(t[1],h)
 return {x:p[0],y:p[1],z:p[2],yaw,pitch}
}
function pierRail(u){
 const p=splinePoint(u),a=splinePoint(u-.024),b=splinePoint(u+.024)
 const bend=(a.yaw-b.yaw),run=Math.hypot(a.x-b.x,a.z-b.z)
 p.roll=.407*Math.atan(1.79*Math.sin(bend)/run)
 return p
}
function railFrame(p){
 const s=Math.sin(p.yaw),c=Math.cos(p.yaw),a=Math.sin(p.pitch),b=Math.cos(p.pitch),l=Math.sin(p.roll),m=Math.cos(p.roll)
 return {right:[c*m+s*a*l,b*l,-s*m+c*a*l],up:[-c*l+s*a*m,b*m,s*l+c*a*m]}
}
// The seats on a banked curve follow a different path from the sleepers.
function carriageCentre(u){
 const p=pierRail(u),{up}=railFrame(p)
 p.x+=.613*up[0];p.y+=.613*up[1];p.z+=.613*up[2]
 return p
}
// Sample arc length separately from travel time. The chain slows at the
// summits and station, each trailer follows at a fixed coupling distance.
let pierDistances,pierTimes
function coasterTrack(t,i=0){
 const n=864
 if(!pierDistances){
  pierDistances=[0];pierTimes=[0]
  let p=carriageCentre(0)
  for(let j=1;j<=n;j++){
   const v=j/n,q=carriageCentre(v),d=Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z)
   const station=1-.608*Math.exp(-((Math.sin(v*Math.PI)/.262)**2))
   // Reduce the turn rate of the on-board view on the tight return bend.
   const speed=Math.sqrt(8.02-(p.y+q.y)*.5)*station/Math.sqrt(1+5.5*(q.roll+p.roll)**2)
   pierDistances.push(pierDistances[j-1]+d)
   pierTimes.push(pierTimes[j-1]+d/speed);p=q
  }
 }
 function locate(table,y){
  let l=0,r=n
  while(r-l>1){
   const mid=(l+r)>>1
   if(table[mid]>y)r=mid
   else l=mid
  }
  return l+(y-table[l])/(table[r]-table[l])
 }
 const cycle=t/14,tick=locate(pierTimes,(cycle-Math.floor(cycle))*pierTimes[n]),j=Math.min(n-1,Math.floor(tick))
 const length=pierDistances[n],s=pierDistances[j]+(tick-j)*(pierDistances[j+1]-pierDistances[j])-i*2.024
 return carriageCentre(locate(pierDistances,s-Math.floor(s/length)*length)/n)
}
// Soft deceleration near both peaks of the swinging ship.
function pirateSwing(t){
 const a=t*Math.PI/3.2
 return .851*Math.sin(a)+.036*Math.sin(3*a)
}
function pirateSeat(t){
 const roll=pirateSwing(t)
 return {x:30+6.82*Math.sin(roll),y:8.9-6.82*Math.cos(roll),z:13.27,roll}
}

// All structures use the town's batched toy parts. Keep the tiled walking
// apron separate from the modelled rails, ships and moving passengers.
function starPier(kit,start,finish){
 const {at,box,cir,orb,leaf,part,wire,milk,cream,ink,gold,red,cedar,wood}=kit
 const tau=2*Math.PI,half=Math.PI/2
 const plum='#563053',navy='#23426a',blue='#227bd1',sky='#66dafa',teal='#14bda8',jade='#06767f'
 const rose='#ef4774',pink='#ff96a5',ruby='#c12848',plank='#ffcb7f',honey='#ffc637'
 function star(x,y,z,r,c=honey,flat=false){
  at(x,y,z,()=>{
   for(let i=0;i<5;i++)at(0,0,0,()=>part('p',c,0,.525,0,.824,.973,flat?.012:.291),0,0,i*tau/5)
   cir(c,0,0,0,.915,flat?.013:.2,.902,half)
  },flat?-half:0,0,0,r)
 }
 function rope(x,y,z,X,Y,Z,c,d=.054){
  const u=(X+x)*.5,v=(Y+y)*.5-.232,w=(z+Z)*.5
  wire(x,y,z,u,v,w,d,c);wire(u,v,w,X,Y,Z,d,c)
 }
 function dots(x,y,z,r,c){
  for(let j=0;j<12;j++){
   const a=j*tau/12
   part('lu',c,x+r*Math.cos(a),y+r*Math.sin(a),z,r*.144,r*.144,r*.146)
  }
 }
 function marquee(x,y,z,c,k){
  at(x,y,z,()=>{
   for(let side of [-1,1]){
    for(let j=0;j<3;j++)orb(milk,side*(.511+j*.158),.142-.152*j,0,.919-.124*j,.266,.204,0,0,side*(.613-.242*j))
   }
   cir(c,0,0,0,1.38,.253,1.38,half);cir(honey,0,0,.155,1.173,.136,1.173,half)
   dots(0,0,.174,.652,cream)
   star(0,.038,.278,.511,milk)
  },0,0,0,k)
 }
 function pole(x,z,c,r=.95){
  cir(cedar,x,.459,z,.229,.939,.224)
  cir(c,x,.469,z,.238,.413,.24)
  cir(cream,x,.683,z,.239,.077,.241)
  cir(gold,x,.985,z,.283,.147,.296)
  orb(milk,x,1.163,z,r*.325,r*.341,r*.325)
 }
 function face(x,y,z,k){
  at(x,y,z,()=>{
   for(let side of [-1,1]){
    orb(ink,side*.243,.049,0,.127,.192,.085)
    orb(milk,side*.247-.017,.099,.037,.054,.052,.051)
    orb('#ff827d',side*.377,-.067,-.014,.162,.089,.056)
    wire(0,-.163,.018,side*.088,-.101,.026,.039,plum)
   }
  },0,0,0,k)
 }
 function puff(x,y,z,r){
  at(x,y,z,()=>{
   orb('#bae8ff',0,-.104,-.093,1.624,.639,.578)
   orb(milk,0,.083,.005,1.033,.883,.591)
   for(let s of [-1,1])orb(milk,s*.542,-.049,0,.674,.612,.523)
   face(0,-.012,.272,.867)
  },0,0,0,r)
 }
 // The map is surrounded by water, including the gap between the two rides.
 box('#185691',19,-1.67,14,198,1.1,198)
 for(let i=0;i<4;i++){
  const c=['#217ba6','#2695ad','#55bdc0','#72d3ce'][i],n=3.713-i*.943
  box(c,20,-1.288+.042*i,21.235,40+2*n,.462,11.663+2*n)
  for(let x of [10,30]){
   box(c,x,-1.288+.042*i,9.17,17.884+2*n,.468,11.526+2*n)
   cir(c,x,-1.288+.042*i,9.101,18.63+2*n,.461,16.03+2*n)
  }
 }
 for(let i=0;i<388;i++){
  const x=19+39*Math.sin(i*2.611),z=14+32*Math.cos(i*1.197)
  box(i%3?'#58d6dc':'#b2f9fa',x,-.887,z,.861+.756*Math.cos(i*2.937),.03,.113)
 }
 for(let j=-6;j<=6;j++){
  if(j%3===0)continue
  const x=20+5.272*j,z=-9.609+1.978*Math.sin(j*2.39)
  leaf('#238e91',x,-.692,z,7.111,j%2?3.791:5.921,5.736)
  leaf('#61b77e',x+1.22,-.202,z+.742,5.813,j%2?2.96:4.017,3.72)
  for(let n=0;n<3;n++){
   const X=x-.712+n*.761,y=.676+.792*Math.sin(j+n)
   box(n%2?'#a2deea':'#ffefbc',X,y*.5,z+1.8,.693,2+y,.971)
   box(n%2?'#3499bf':'#db6558',X,1.09+y,z+1.8,.81,.213,1.132)
   for(let k=0;k<=3;k++)if(y>k*.36-.641)box(n%2?navy:blue,X,y+.695-k*.346,z+2.301,.412,.182,.072)
  }
 }
 // Floating concertina docks and pale-tiled strolling plaza.
 box(jade,20,-.782,21.376,40.17,.961,11.522)
 box('#60c7d5',20,-.311,21.376,40.14,.242,11.561)
 box('#e1b878',20,-.205,21.31,40,.362,11.539)
 for(let j=0;j<20;j++)box(j%2?'#e9ae72':'#f2bd7d',1+j*2,-.032,21.322,1.962,.092,11.46)
 for(let c of [10,30])for(let n=0;n<4;n++){
  const width=17.56-n*.736,z=8.96
  box([navy,teal,cream,c===10?'#5ebfc2':'#4db4be'][n],c,-.719+n*.152,z,width,.422,12.408-n*.221)
  for(let x of [c-width/2,c+width/2])cir([navy,teal,cream,c===10?'#5ebfc2':'#4db4be'][n],x,-.721+n*.152,z,1.028,.416,11.608-n*.222)
 }
 for(let x of [10,30])for(let i=0;i<27;i++){
  const u=x+7.228*Math.sin(i*2.432),v=8.76+5.039*Math.cos(i*1.92)
  box(i%2?'#98e1d3':'#92dedf',u,-.028,v,.5+.293*Math.sin(i),.026,.071)
 }
 for(let j=0;j<6;j++)for(let x of [2.1,17.9,22.1,37.9])cir(cedar,x,-.838,3.49+j*2.14,.332,1.171,.332)
 box(cream,20,-.26,14.053,4.008,.541,3.57)
 for(let i=0;i<5;i++)box(i%2?'#ffce87':'#ffda99',20,.024,12.59+i*.651,4.019,.052,.631)
 for(let j=0;j<2;j++){
  const x=j?30:10,c=j?honey:pink
  box(j?wood:rose,x,.023,15.351,6.48,.205,1.86)
  for(let k=-6;k<=6;k++)box(k%2?cream:c,x+k*.489,.143,15.352,.475,.093,1.862)
  for(let side of [-1,1]){
   pole(x+side*3.14,15.944,j?red:blue,1.617)
   for(let k=0;k<2;k++)box(cream,x+side*(3.14+k*.594),.211,15.188,.483,.39,.557)
  }
  box(c,x,.032,16.417,4.846,.121,.511)
 }
 box('#54b6bc',20,.011,21.205,38.637,.04,6.844)
 box('#fff2c6',20,.027,21.209,38.362,.019,6.519)
 box('#9dd9ce',20,.034,21.209,38.016,.012,6.171)
 for(let i=0;i<25;i++){
  if(i<10||i>14)box(cream,2.173+i*1.484,.043,23.895,.798,.011,.113)
 }
 for(let x of [4.308,14.103,25.992,35.731])star(x,.053,21.105,.438,cream,true)
 for(let x of [10,30]){
  const c=x===10?'#f48e94':'#e9a53d'
  cir(c,x,.045,18.897,3.127,.011,3.127)
  cir(milk,x,.055,18.897,2.806,.011,2.806)
  star(x,.072,18.897,1.1,c,true)
  for(let i=0;i<3;i++)for(let j of [-1,1])box(c,x+j*.316,.059,21.023+i*.587,.773,.012,.171,0,-j*.467)
 }
 cir('#77c8cd',20,.046,20.368,5.81,.014,5.81);cir(cream,20,.061,20.368,5.554,.01,5.554)
 cir('#afdfe3',20,.068,20.368,4.777,.009,4.777)
 for(let i=0;i<16;i++){
  const a=i*tau/16
  box(i%2?'#f9c373':teal,20+2.593*Math.sin(a),.079,20.368+2.593*Math.cos(a),.191,.016,.191,0,a+.785)
 }
 star(20,.091,20.368,2.002,'#ffcf73',true);star(20,.111,20.368,1.371,cream,true)
 for(let s of [-1,1]){
  for(let i=0;i<3;i++)box('#40a8be',20+s*.391,.077,23.978+i*.473,.87,.018,.162,0,s*.42)
 }
 // Return gangway, set below the strolling surface to avoid covering feet.
 for(let j=0;j<11;j++)box(j%2?wood:'#eba451',20,-.063-j*.037,26.476+j*.652,4.184,.192,.635)
 for(let i=0;i<10;i++)for(let s of [-1,1]){
  const x=20+s*(2.271+1.919*i),c=i%2?teal:blue
  pole(x,27.011,c,!i?1.646:.82)
  if(i)rope(x,.705,27.011,x-s*1.919,.705,27.011,cream,.075)
 }
 for(let s of [-1,1]){
  const x=20+s*2.251
  cir(navy,x,1.439,26.94,.169,1.622,.161)
  cir(gold,x,2.122,26.94,.256,.252,.256)
  marquee(x,2.612,26.94,teal,.646)
  for(let j=1;j<4;j++)pole(x,27+j*1.824,teal)
 }
 // Tide pools and the gold-edged flight of steps frame an uncluttered
 // sea-glass promenade. The planters sit beyond the walking line.
 for(let j=0;j<20;j++){
  const x=1.04+j*1.991
  box(cedar,x,-.491,27.025,.276,1.161,.324)
  box(plank,x,-.186,27.025,.302,.276,.371)
 }
 if(S.detail){
  for(let j=0;j<4;j++){
   const x=[7.273,14.44,25.557,32.731][j]
   box(wood,x,.181,27.052,1.851,.334,.647)
   box(plank,x,.29,27.079,1.917,.102,.694)
   for(let n=-2;n<=2;n++){
    const u=x+.296*n,v=27.004+.097*Math.cos(n*1.89)
    leaf(n%2?'#4aa866':'#6fbd5d',u,.478,v,.706,.495,.573)
    leaf(n%2?'#b1d653':'#86d66b',u,.664,v,.474,.269,.416)
    orb(n%2?cream:pink,u,.565,v+.248,.179,.179,.143)
   }
  }
  for(let x of [5.369,27.169,34.49])at(x,.053,27.291,()=>{
   for(let j=-2;j<=2;j++)at(0,0,0,()=>orb(j%2?pink:'#ffbd96',0,.332,0,.372,.766,.191),0,0,j*.454)
   orb(rose,0,0,.053,.47,.211,.171)
  },-.498)
 }
 // Painted planters and folded paper palms on the two outboard corners.
 function palm(x,z,k){
  at(x,0,z,()=>{
   for(let j=0;j<6;j++)part('t',j%2?wood:'#da8f4c',.264*Math.sin(j*.678),.303+j*.483,0,.491,.568,.497,0,0,-.351*Math.cos(j*.674))
   for(let i=0;i<8;i++)at(0,2.91,0,()=>{
    leaf(i%2?'#4aa668':'#69d479',.827,.288,0,2.174,.429,.911,0,0,.387)
    leaf('#21a478',1.68,.362,0,1.286,.334,.731,0,0,-.476)
   },0,i*tau/8)
   for(let u of [-1,1])orb(wood,.221*u,2.668,.27,.46,.46,.46)
   cir(jade,0,.108,0,1.68,.236,1.677)
   for(let i=0;i<6;i++){
    leaf(i%2?teal:'#5cc977',.588*Math.sin(i*1.047),.333,.587*Math.cos(i*1.047),.895,.628,.856)
    orb(i%2?pink:cream,.601*Math.sin(i*1.047),.588,.63*Math.cos(i*1.047),.281,.264,.301)
   }
  },0,0,0,k)
 }
 for(let x of [.004,39.996]){
  palm(x,16.323,.98);palm(x,25.951,1.14)
  for(let j=0;j<4;j++){
   const z=17.903+j*2.124
   pole(x,z,teal)
   if(j)rope(x,.747,z,x,.747,z-2.124,cream)
  }
 }
 finish(false,true)
 function critter(index,k=1){
  const c=[milk,'#e7a04d','#ffbc95'][index],coat=[rose,blue,teal][index]
  start()
  orb(coat,0,.303,0,.676,.641,.523)
  cir(cream,0,.462,0,.677,.116,.521)
  orb(c,0,.826,.018,1.018,.879,.832)
  for(let s of [-1,1]){
   const x=s*.315
   if(!index){
    orb(milk,x,1.269,0,.283,.676,.263,0,0,-s*.21)
    orb(pink,x,1.313,.084,.185,.445,.123,0,0,-s*.21)
   }else if(index===1){
    orb(c,x,1.117,0,.391,.387,.319)
    orb('#ffb7a0',x,1.121,.081,.222,.228,.211)
   }else{
    part('p',c,x,1.153,0,.457,.474,.458,0,0,-s*.326)
    for(let n=0;n<2;n++)wire(s*.248,.75,.303,s*.519,.723+n*.092,.324,.033,ink)
   }
   orb(c,s*.281,.317,.271,.218,.226,.218)
   orb(cedar,s*.191,.052,.235,.252,.242,.286)
  }
  face(0,.826,.417,.892)
  orb(cedar,0,.777,.474,.081,.059,.052)
  if(index===1){
   cir(navy,0,1.18,0,.739,.104,.688)
   orb(cream,0,1.242,0,.693,.285,.684)
   star(0,1.219,.376,.129)
  }
  const o=finish(true)
  o.scale.setScalar(k)
  return o
 }
 function lights(parent,y,z){
  const row=[]
  for(let i=-1;i<=1;i++){
   start(i*.218,y,z)
   part('su','#ffec72',0,0,0,.153,.157,.151)
   const bulb=finish(true)
   parent.add(bulb);row.push(bulb)
  }
  return row
 }
 // Each section shares its endpoints with its neighbours, including the
 // bank transition. Towers are omitted where the lower track passes under.
 start()
 const samples=160,rails=[]
 for(let j=0;j<samples;j++){
  const p=pierRail(j/samples),{up,right}=railFrame(p)
  const point=(l,h)=>[p.x+l*right[0]+h*up[0],p.y+l*right[1]+h*up[1],p.z+l*right[2]+h*up[2]]
  rails.push([point(-.476,0),point(.476,0),point(0,-.282)])
  if(j%2===0){
   wire(...point(-.652,-.098),...point(.652,-.098),.154,cream)
   for(let s of [-1,1]){
    wire(...point(s*.465,-.082),...point(0,-.28),.099,rose)
    if(j%4===0)part('lu',honey,...point(s*.643,-.074),.151,.152,.151)
   }
  }
 }
 for(let i=0;i<samples;i++){
  const r=rails[i],next=rails[(i+1)%samples]
  for(let j=0;j<3;j++)wire(...r[j],...next[j],j===2?.176:.118,j===2?ruby:rose)
  if(i%6!==0)continue
  const [x,y,z]=r[2]
  if(rails.some(q=>q[2][1]<y-1.25&&Math.hypot(q[2][0]-x,q[2][2]-z)<1.43))continue
  cir(jade,x,(y-.18)*.5,z,.333,y+.18,.333)
  cir(teal,x,(y-.117)*.5,z,.344,y-.067,.344)
  cir(navy,x,.142,z,.643,.374,.643)
  cir(honey,x,.328,z,.607,.129,.607)
  cir(jade,x,y-.108,z,.447,.224,.448)
  for(let s of [-1,1]){
   const point=r[s===1?1:0]
   wire(x,Math.max(.071,y-.728),z,...point,.125,teal)
   if(y>2.1)wire(x,1.041,z,x+.395*s,.01,z,.127,jade)
  }
 }
 finish(false,true)
 // Keep each smiling cloud together as a single visibility group. When a
 // car goes behind the sign, the entire sign can step out of the shot.
 const clouds=[]
 for(let [x,y,z] of [[2.48,4.824,5.821],[16.663,5.773,4.839]]){
  start()
  cir(blue,x,y*.5,z,.132,y,.132)
  for(let j=0;j<6;j++)cir(gold,x,.425+j*.692,z,.169,.246,.168)
  puff(x,y,z,1.316)
  star(x-.5,y+.726,z+.302,.351)
  clouds.push(finish(false,true))
 }
 const cars=[],pals=[],[,barY,barZ]=rideFittings.coaster.grip
 for(let i=0;i<4;i++){
  const body=start(),c=[sky,rose,honey,teal][i],d=[blue,ruby,wood,jade][i]
  box(navy,0,-.349,0,1.137,.228,1.361)
  orb(d,0,-.257,.041,1.517,.459,1.624)
  box(c,0,-.091,.035,1.299,.273,1.372)
  box(cream,0,-.078,.021,1.219,.076,1.436)
  if(i){
   box(d,0,.237,-.471,1.267,.762,.217)
   orb(c,0,.576,-.478,1.368,.312,.263)
  }else{
   // Side bolsters leave room for the courier's bag in the lead car.
   for(const s of [-1,1]){
    box(d,s*.591,.215,-.549,.142,.651,.263)
    orb(c,s*.591,.527,-.551,.241,.247,.288)
   }
   box(d,0,.227,-.797,1.298,.605,.096)
   orb(c,0,.526,-.794,1.32,.219,.143)
  }
  box(c,0,.043,.572,1.351,.368,.253)
  for(let s of [-1,1]){
   for(let j of [-1,1]){
    cir(navy,.471*s,-.443,j*.384,.337,.144,.337,0,0,half)
    cir(honey,.559*s,-.443,j*.384,.221,.051,.221,0,0,half)
   }
   orb(c,.616*s,.067,.007,.238,.409,1.378)
   wire(s*.501,.072,.422,s*.498,i?.364:barY,i?.353:barZ,.082,navy)
   for(let j=0;j<3;j++)orb(milk,s*(.743+j*.088),.046+j*.077,-.068-.127*j,.292,.159,.541,.47)
   at(s*.767,.036,.201,()=>star(0,0,0,.189),0,s*half)
  }
  wire(-.539,i?.35:barY,i?.353:barZ,.539,i?.35:barY,i?.353:barZ,.081,honey)
  if(!i){
   puff(0,-.037,.79,.771)
   wire(-.236,.368,.861,.236,.368,.861,.087,navy)
   for(let j=-1;j<=1;j++)orb(navy,j*.218,.367,.87,.188,.186,.178)
  }else{
   face(0,.034,.698,.749)
   orb(navy,0,-.324,.832,.219,.222,.393)
  }
  finish(true,!!i);cars.push(body)
  if(i){
   const p=critter(i-1,.912)
   body.add(p);pals.push(p)
  }
 }
 // A removable higher bar follows car two through all grades and banks.
 const visitorBar=start()
 wire(-.526,barY,barZ,.526,barY,barZ,.088,honey)
 for(const s of [-1,1]){
  wire(s*.499,.127,.411,s*.502,barY,barZ,.078,navy)
  orb(milk,s*.535,barY,barZ,.132,.134,.151)
 }
 cars[1].add(finish(true))
 cars[0].pairSeat={other:cars[1]}
 const lamps=lights(cars[0],.37,.936)
 // Drawbars pivot in the sockets under the two adjacent cars. Bend each
 // joint through the banking rather than stretching a car on a hill.
 const drawbars=cars.slice(1).map(()=>{
  start()
  box(navy,0,0,0,.124,.129,1)
  box(honey,0,0,0,.158,.156,.341)
  for(const s of [-1,1])box(blue,0,0,s*.4,.198,.144,.17)
  return finish(true,true)
 })
 const hitchA=new T.Vector3(),hitchB=new T.Vector3()
 // Captain's Swing. The A-frame, shaft and cat medallion stay fixed. The
 // entire hull, passengers and drive arms hang from a single axle at 8.9 m.
 start()
 for(let z of [9.176,9.857])for(let s of [-1,1]){
  const x=30+s*6.423
  wire(x,.071,z,30,8.894,z,.497,navy)
  wire(x,.101,z+.148,30,8.887,z+.159,.261,red)
  for(let n=1;n<16;n++)part('lu',n%2?cream:honey,x-s*.391*n,.209+.537*n,z+.352,.206,.192,.171)
  cir(plum,x,.311,z,1.037,.856,1.037)
  cir(gold,x,.75,z,1.133,.116,1.133)
  rope(x,.922,z,30,8.219,z,.075,cream)
 }
 for(let x of [23.281,36.739]){
  cir(cedar,x,1.743,8.187,.192,3.61,.193)
  orb(honey,x,3.674,8.187,.341,.355,.344)
  for(let i=0;i<5;i++)box(i%2?cream:rose,x+.164+i*.236,3.165+.031*Math.sin(i),8.193,.252,.772-.094*i,.08)
  star(x+.416,3.187,8.28,.266)
 }
 cir(honey,30,8.9,11.434,.816,5.378,.816,half)
 cir(navy,30,9.879,12.25,.105,2.261,.111)
 orb(honey,30,11.091,12.25,.206,.215,.214)
 for(let j=0;j<8;j++)box(rose,29.878-.224*j,10.541+.05*Math.sin(.63*j),12.25,.239,.719-j*.029,.065,0,0,.061)
 star(29.319,10.556,12.31,.291,cream)
 finish(false,true)
 function captain(k){
  at(0,0,0,()=>{
   cir(plum,0,0,0,2.606,.292,2.606,half)
   cir(honey,0,0,.138,2.438,.163,2.438,half)
   cir(red,0,0,.235,2.187,.108,2.187,half)
   dots(0,0,.253,1.159,cream)
   for(let s of [-1,1]){
    part('p','#ffb04b',.577*s,.436,.289,.688,.927,.482,0,0,-.393*s)
    orb(milk,.552*s,-.247,.479,.646,.559,.268)
    for(let j=0;j<2;j++)wire(.406*s,-.244,.651,.921*s,-.185-j*.176,.665,.051,plum)
   }
   orb('#ffb04b',0,-.124,.358,1.587,1.388,.579)
   orb(cream,0,-.289,.535,.648,.436,.299)
   orb(rose,0,.368,.64,1.562,.176,.224)
   face(0,-.107,.661,1.124)
   orb(ink,.288,-.043,.726,.369,.346,.081)
   wire(.374,.397,.712,.099,-.112,.729,.065,plum)
   orb(pink,0,-.184,.751,.129,.092,.089)
   orb(navy,0,.474,.411,2.117,.281,.823)
   orb(navy,0,.693,.368,1.451,.768,.688)
   orb(honey,0,.503,.689,1.961,.109,.299)
   star(0,.764,.757,.324,milk)
  },0,0,0,k)
 }
 start(30,8.9,14.048)
 captain(1.074);finish(true,true)
 const pivot=start(30,8.9,12.25)
 for(let s of [-1,1]){
  wire(0,0,-.479,3.392*s,-6.651,-.479,.252,cedar)
  wire(0,0,-.272,3.392*s,-6.651,-.282,.15,gold)
  for(let j=0;j<8;j++){
   const x=(.466+.293*j)*s,y=-.954-.576*j
   part('lu',cream,x,y,-.136,.16,.16,.139)
  }
  wire(0,0,.211,s*3.51,-6.099,1.193,.139,navy)
  wire(0,0,.286,s*3.51,-6.099,1.294,.072,honey)
 }
 // Broadside planks follow a rising sheer line at the bow and stern.
 at(0,-6.82,0,()=>{
  for(let j=-8;j<=8;j++){
   const a=Math.abs(j)/8,y=.682*a**3,x=j*.479,z=1.61-.834*a**3
   for(let i=0;i<4;i++)box([plum,cedar,'#dd7643',ruby][i],x,y-1.109+i*.272,0,.49,.303,2*z-.389+i*.119,0,0,.434*a*a*Math.sign(j))
   box(honey,x,y-.133,0,.492,.094,2*z+.044,0,0,.434*a*a*Math.sign(j))
   box(plank,x,y-.043,0,.492,.113,2*z-.022,0,0,.434*a*a*Math.sign(j))
   if(j%3===0){
    cir(honey,x,y-.656,z-.04,.493,.119,.493,half)
    cir(navy,x,y-.656,z+.02,.382,.086,.382,half)
    orb(sky,x-.058,y-.591,z+.067,.156,.103,.056)
   }
   if(j%2)part('lu',cream,x,y-.303,z+.013,.089,.092,.072)
  }
  for(let s of [-1,1]){
   for(let j=0;j<5;j++){
    const a=(j+3.5)/8,x=(j+3.5)*.479*s,y=.682*a**3
    cir(cedar,x,y+.191,1.533-.798*a**3,.084,.389,.084)
    orb(gold,x,y+.405,1.533-.798*a**3,.132,.132,.132)
    if(j)wire(x,y+.401,1.533-.798*a**3,x-.479*s,.401+.682*(a-.125)**3,1.533-.798*(a-.125)**3,.087,cedar)
   }
   orb(cedar,s*4.001,.361,0,.568,1.627,1.201,0,0,-.443*s)
   orb(honey,s*4.217,1.018,0,.588,.591,.634)
   cir(wood,s*3.339,1.468,-.339,.113,2.289,.113)
   orb(honey,s*3.339,2.602,-.339,.236,.239,.238)
   for(let j=0;j<5;j++)box(j%2?milk:red,s*(3.412+.166*j),2.217,-.342,.175,.481-.064*j,.061)
   orb(honey,s*2.886,-.021,1.238,.704,.659,.189)
   star(s*2.886,.011,1.359,.258,milk)
  }
  cir(navy,0,-.617,1.62,.891,.128,.891,half)
  cir(gold,0,-.617,1.689,.783,.088,.783,half)
  star(0,-.614,1.741,.323,cream)
  for(let s of [-1,1]){
   box(cedar,s*1.742,.233,.214,1.034,.551,.172)
   box(cream,s*1.742,.081,.593,1.066,.153,.794)
   box(cedar,s*.922,.182,-1.061,.966,.491,.177)
   box(plank,s*.922,.06,-.716,1.071,.126,.713)
  }
  const [,gy,gz]=rideFittings.ship.grip
  box(red,0,.209,.162,1.469,.571,.128)
  box(cream,0,.026,.77,1.367,.077,1.068)
  wire(-.628,gy,1.02+gz,.628,gy,1.02+gz,.085,gold)
  for(let s of [-1,1]){
   wire(s*.616,.035,1.46,s*.616,gy,1.02+gz,.076,navy)
   orb(honey,s*.619,gy,1.02+gz,.116,.121,.119)
   orb(navy,s*.218,-.169,1.687,.174,.172,.114)
  }
  orb(navy,0,-.169,1.687,.174,.172,.114)
 })
 finish(true)
 const crew=[]
 for(let i=0;i<4;i++){
  const p=critter(i%3,i<2?.908:.753),s=i%2?1:-1
  p.position.set((i<2?1.742:.922)*s,-6.719,i<2?.621:-.681)
  pivot.add(p);crew.push(p)
 }
 const helm=start(0,-6.82,1.02)
 pivot.add(finish(true))
 // The guest sits on the starboard bench, rolling with the entire hull.
 const mate=start(1.742,-6.722,.671)
 const [,mateY,mateZ]=rideFittings.ship.grip
 wire(-.592,mateY,mateZ,.592,mateY,mateZ,.087,gold)
 for(const s of [-1,1]){
  wire(s*.527,.02,.328,s*.527,mateY,mateZ,.081,navy)
  orb(cream,s*.581,mateY,mateZ,.127,.123,.128)
 }
 pivot.add(finish(true))
 helm.pairSeat={other:mate}
 const jewels=lights(helm,-.17,.729)
 // From the ship, a bank of clouds is visible beyond the far shore.
 // The horizon is only needed when the camera faces out to sea.
 const horizon=start()
 part('bu','#95e0fd',20,18,-13.78,130,38.3,.16)
 part('bu','#b1eeff',20,.297,-13.61,130,2.712,.16)
 part('su','#fff7b2',19.77,3.127,-13.34,2.135,2.135,.419)
 finish(true)
 const drifts=start()
 for(let i=-6;i<=6;i++){
  const x=20+5.184*i,y=4.09+1.56*Math.cos(i*3.527)
  for(let j=-1;j<=1;j++)orb(milk,x+.851*j,y-j*j*.29,-12.385,1.754,.967+.466*(j===0),.764)
  orb('#d1f7ff',x,y-.426,-12.483,3.469,.529,.983)
 }
 finish(true)
 // Two small fishing launches frame each side of the open water.
 const launches=[]
 for(let s of [-1,1]){
  start(20+s*22.461,-.696,18.073)
  orb(s>0?rose:jade,0,0,0,1.856,1.073,4.411)
  cir(cream,0,.306,0,1.862,.173,4.227)
  cir(wood,0,.428,0,1.692,.146,3.961)
  box(cream,0,.781,.22,1.171,.709,1.538)
  box(blue,0,.899,.229,1.198,.336,1.568)
  box(s<0?teal:red,0,1.176,.197,1.397,.133,1.822)
  cir(navy,0,1.381,.542,.313,.397,.317)
  for(let j of [-1,1]){
   orb(milk,j*.721,-.196,-1.756,.46,.114,1.12,0,-j*.331)
   orb('#b7fcf7',j*.524,-.22,-2.391,.292,.115,.526)
  }
  launches.push(finish(true,true))
 }
 // Three deckhands. The webbed feet alternate, wings lift, and the small
 // hats tilt independently when a tap or wave starts the family cheer.
 const family=[navy,rose,teal].map((c,i)=>{
  const root=start(),yellow=i===0?'#ffbf36':'#ffd351',orange='#f67b36'
  orb(yellow,0,.457,-.092,1.023,.838,1.23)
  orb('#ffe897',0,.404,.207,.841,.66,.712)
  orb(yellow,0,.515,-.603,.38,.34,.581,.533)
  orb(yellow,0,.965,.129,1.041,1.018,1.006)
  cir(c,0,.651,.064,.913,.109,.921)
  for(let s of [-1,1]){
   orb(ink,s*.269,1.025,.554,.109,.148,.102)
   orb(milk,s*.266-.014,1.059,.598,.049,.054,.032)
   orb('#ff8c69',s*.377,.919,.461,.149,.082,.098)
   orb(c,.098*s,.602,.539,.231,.158,.134,0,0,-s*.331)
  }
  orb(orange,0,.931,.659,.484,.134,.357)
  orb('#de6535',0,.869,.641,.386,.081,.312)
  orb(gold,0,.599,.573,.113,.132,.103)
  finish(true)
  const cap=start(0,1.364,.128)
  cir(c,0,.014,0,.815,.137,.814)
  orb(c,0,.012,.316,.732,.109,.476)
  orb(milk,0,.115,0,.894,.333,.826)
  orb(c,0,.284,0,.153,.149,.159)
  star(0,.127,.433,.112,honey)
  root.add(finish(true))
  const wings=[],feet=[]
  for(let s of [-1,1]){
   start(.418*s,.533,-.037)
   orb(honey,.132*s,-.061,-.114,.363,.379,.744,-.266,0,s*.182)
   wings.push(finish(true));root.add(wings.at(-1))
   start(.214*s,.099,.054)
   orb(orange,0,0,.061,.345,.16,.472)
   for(let j=-1;j<=1;j++)orb(orange,j*.095,0,.234,.192,.132,.241,0,j*.247)
   feet.push(finish(true));root.add(feet.at(-1))
  }
  start()
  part('cs',milk,0,.145,0,.926,.028,1.038)
  const shade=finish(true)
  return {root,cap,wings,feet,shade}
 })
 return (t,r)=>{
  const ducks=r?[]:pierDucklings(t)
  family.forEach(({root,cap,wings,feet,shade},i)=>{
   const d=ducks[i]
   shade.visible=root.visible=!!d?.visible
   if(!d?.visible)return
   const {x,z,y,size,yaw,tilt,turn}=d
   const step=S.calm?0:Math.sin(t*9.4-i*1.31)
   root.position.set(x,.091+y,z);root.scale.setScalar(size)
   root.rotation.set(-turn*.236,yaw,tilt,'YXZ')
   cap.rotation.z=-.151*i-.586*tilt
   cap.position.y=1.364+.181*turn
   for(let k=0;k<2;k++){
    const sign=k?1:-1
    wings[k].rotation.z=sign*(.278*step+.933*turn)
    feet[k].rotation.x=-.388*sign*step
    feet[k].position.z=.054+.173*step*sign
    feet[k].position.y=.101+.139*Math.max(0,step*sign)
   }
   shade.position.set(x,0,z)
   shade.scale.setScalar(size*(1-.291*turn))
   shade.rotation.y=yaw
  })
  const train=r?.id==='coaster',ship=r?.id==='ship'
  horizon.visible=drifts.visible=!train
  drifts.position.x=.977*Math.sin(t*.183)
  clouds.forEach(g=>g.visible=!train||r.wide)
  visitorBar.visible=!!(train&&r.pair)
  pals[0].visible=!visitorBar.visible
  mate.visible=!!(ship&&r.pair)
  crew[1].visible=!mate.visible
  const run=train?rideTrack(r):t*.769
  cars.forEach((g,i)=>{
   const p=coasterTrack(run,i)
   g.position.set(p.x,p.y,p.z)
   g.rotation.set(p.pitch,p.yaw,p.roll,'YXZ')
  })
  drawbars.forEach((bar,i)=>{
   const lead=cars[i],behind=cars[i+1]
   hitchA.set(0,-.324,-.571).applyQuaternion(lead.quaternion).add(lead.position)
   hitchB.set(0,-.324,.715).applyQuaternion(behind.quaternion).add(behind.position)
   bar.position.copy(hitchA).lerp(hitchB,.5)
   bar.scale.z=hitchA.distanceTo(hitchB)
   bar.lookAt(hitchB)
  })
  pivot.rotation.z=pirateSwing(ship?rideTrack(r):t*.894)
  for(let j=0;j<3;j++){
   lamps[j].visible=train&&(r.done||j<r.level)
   jewels[j].visible=ship&&(r.done||j<r.level)
   pals[j].rotation.z=.092*Math.sin(3.157*t+j)
  }
  for(let j=0;j<crew.length;j++){
   crew[j].rotation.z=-.337*pivot.rotation.z+.069*Math.sin(t*2.14+j)
   crew[j].rotation.y=.061*Math.sin(t*2.733+j)
  }
  launches.forEach((g,i)=>{
   g.position.y=-.562+.067*Math.sin(t*2.02+i)
   g.position.z=19+7.244*Math.sin(t*.211+i*3)
   g.rotation.set(.053*Math.sin(t*1.407+i),i*Math.PI+.223*Math.sin(.51*t+i),.066*Math.sin(t*2.129))
  })
  return train?cars[0]:ship?helm:null
 }
}
