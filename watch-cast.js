// Lantern guards. All six visitors keep the colours and swept horns of
// the original paper puppets. The two couriers and one bat share a lens.
const watchGuests=[
 ['Sprig','小芽','#4cdd9d','#288377','#c6ffbb','#477460'],
 ['Peal','小鈴','#f495cb','#a04dac','#ffe091','#883b74'],
 ['Flicker','火花','#ffbf45','#dd513d','#fff2a4','#aa4329'],
 ['Skim','小浪','#58c3f9','#3d69c3','#bafaff','#3245a4'],
 ['Dusk','暮暮','#a090ff','#6247b7','#ffbeee','#593582'],
 ['Crown','小冠','#ee5375','#923958','#ffcf6f','#882958']
]
function watchBody(k,n){
 const {orb,part,wire,leaf,cir}=k
 const [,,coat,wing,trim,shade]=watchGuests[n],dark='#302145',face='#412759',milk='#fff8dc',gold='#ffbf32'
 orb(shade,0,.05,-.08,2.31,2.16,1.764)
 orb(coat,0,.001,.067,2.17,2.061,1.813)
 orb(trim,0,-.02,.393,1.976,1.624,1.35)
 // The velvet inset behind the moving eyes.
 orb(dark,0,.062,.597,1.941,1.473,1.116)
 orb(face,0,.032,.679,1.791,1.282,1.031)
 for(let s of [-1,1]){
  part('p',wing,s*1.028,.711,-.237,.724,1.194,.619,0,0,-.63*s)
  part('p',trim,s*1.069,.789,-.055,.393,.831,.407,0,0,-.615*s)
  orb('#ff8c92',s*.596,-.077,1.031,.312,.124,.143,0,.337*s,-.117*s)
  // A pair of small ivory teeth, fur collar, mitts and split tail.
  part('p',milk,s*.143,-.221,1.172,.147,.213,.105,0,0,3.141+.131*s)
  leaf(shade,.811*s,-.592,.141,.57,.981,.601,0,0,.731*s)
  orb(coat,.708*s,-.521,.324,.592,.822,.681,0,0,.501*s)
  orb(trim,.817*s,-.597,.656,.287,.222,.238)
  leaf(wing,s*.309,-1.011,-.113,.611,.884,.654,0,0,-s*.329)
  orb(coat,s*.287,-.929,.234,.567,.667,.591,0,0,-s*.324)
  orb(trim,s*.281,-1.154,.361,.197,.213,.274)
  for(let j=0;j<3;j++)orb(trim,s*(.422+j*.129),.789-j*.053,.676,.091,.114,.143)
 }
 orb('#281637',0,-.215,1.173,.441,.235,.098)
 orb('#ff7c95',0,-.272,1.212,.252,.103,.055)
 part('ou',gold,0,-.801,.819,.413,.443,.192)
 part('ou',trim,0,-.786,.891,.215,.232,.138)
 if(n===0){
  for(let s of [-1,1]){
   leaf('#277761',s*.305,1.102,.099,.594,1.036,.331,0,0,-s*.99)
   leaf('#a1fd85',s*.311,1.122,.224,.51,.994,.235,0,0,-s*.99)
   wire(.052*s,.977,.362,.579*s,1.272,.341,.051,shade)
  }
 }else if(n===1){
  for(let j=0;j<5;j++)orb('#ffb4e5',Math.sin(j*1.257)*.299,.991+.27*Math.cos(j*1.257),.376,.373,.467,.411,0,0,-j*1.257)
  orb(gold,0,.984,.592,.395,.395,.32)
  for(let s of [-1,1]){
   wire(.825*s,.17,0,1.094*s,-.25,.393,.07,gold)
   orb(gold,s*1.108,-.326,.567,.368,.423,.412)
   cir('#8c3b4f',s*1.108,-.383,.567,.39,.056,.436)
  }
 }else if(n===2){
  for(let j=0;j<3;j++){
   const s=j-1
   const x=s*.329
   leaf('#f45336',x,1.02-.191*s*s,.187,.621,1.149,.458,0,0,-.432*s)
   leaf(gold,x,.887-.157*s*s,.351,.448,.729,.316,0,0,-.469*s)
  }
 }else if(n===3){
  for(let s of [-1,1])for(let j=0;j<3;j++){
   leaf(wing,s*(.627+.186*j),.674-j*.207,.263,.39,.811,.467,0,0,-s*(1.118+j*.138))
   orb(trim,s*(.789+.196*j),.733-j*.201,.452,.186,.15,.129)
  }
  orb(trim,-.08,1.13,.093,.654,.492,.62)
  orb('#d5fafa',.273,1.41,-.11,.31,.298,.312)
 }else if(n===4){
  for(let j=-1;j<2;j++){
   part('o',wing,j*.38,1.115-Math.abs(j)*.185,.184,.61,1.243,.708,0,0,-j*.497)
   part('ou',trim,j*.38,1.18-Math.abs(j)*.206,.49,.298,.495,.174,0,0,-j*.497)
  }
 }else{
  cir('#a05135',0,1.014,-.025,1.273,.23,1.278)
  part('t',gold,0,1.15,-.032,1.386,.327,1.361,Math.PI)
  for(let j=0;j<7;j++){
   const a=j*2*Math.PI/7,x=.549*Math.sin(a),z=.559*Math.cos(a)
   part('p',gold,x,1.438,z,.544,.673,.32,0,a)
   orb('#fff0ad',x,1.73,z,.166,.166,.175)
  }
  part('o',shade,0,1.294,.637,.535,.617,.361)
  part('ou',coat,0,1.294,.722,.417,.481,.284)
  orb(milk,-.045,1.395,.844,.085,.104,.067)
 }
 if(n!==1&&n!==5)part('ou',gold,0,.797,.775,.344,.511,.207)
}

function watchWing(k,n,s){
 const {leaf,wire,orb,part}=k,[,,coat,v,t]=watchGuests[n],ink='#382448'
 for(let j=0;j<3;j++){
  const x=(.53-j*.118)*s,y=.239-j*.317
  if(n===4){
   part('o',v,x,y,0,1.383-j*.15,.55,.363,0,0,.399*s)
   part('ou',t,x+.173*s,y+.063,.226,.673,.23,.168,0,0,.399*s)
  }else if(n===3||n===0){
   leaf(v,x,y,0,.465,1.412-j*.17,.431,0,0,-s*(1.17+j*.256))
   leaf(j?t:coat,s*.531,y+.02,.161,.194,.852-j*.14,.208,0,0,-s*(1.17+j*.256))
  }else{
   part('o',v,x,y,0,1.429-j*.173,.796,.396,0,0,.625*s)
   wire(.207*s,-.199,.174,(1.013-j*.17)*s,y+.195,.178,.058,n===5?ink:t)
  }
 }
 wire(0,.032,.179,.81*s,.641,.172,.103,ink)
 wire(.791*s,.63,.169,1.155*s,.612,.179,.104,ink)
 orb(t,s*.817,.631,.237,.175,.194,.158)
}
function watchEyes(k,smile){
 const {orb,wire,part,box}=k
 for(let s of [-1,1]){
  const x=.378*s
  if(smile){
   for(let j=-2;j<2;j++){
    const point=i=>[x+.092*i,.256-i*i*.034,1.151-s*.025*i]
    wire(...point(j),...point(j+1),.083,'#fff7ce')
    orb('#fff7ce',...point(j),.086,.087,.084)
   }
  }else{
   orb('#ffe859',x,.158,1.119,.441,.413,.212,0,s*.2,s*.418)
   orb('#3c274c',x-.036*s,.135,1.215,.171,.27,.082,0,s*.2)
   orb('#fff9dc',x-.053,.239,1.259,.098,.127,.051)
   box('#281c41',x,.377,1.161,.544,.117,.082,0,s*.2,s*.514)
  }
 }
}
function guardSculptor(tailor,build,mirror,dispose,looks){
 const scene=new T.Scene()
 const lens=new T.OrthographicCamera(-7.5,7.5,2.5,-2.5,.1,40)
 lens.position.set(0,3.71,12);lens.lookAt(0,2.023,0)
 const warm=new T.DirectionalLight('#ffefd8',2.077)
 warm.position.set(-4,6,5)
 const back=new T.DirectionalLight('#9adfff',1.062)
 back.position.set(2,3,-5)
 scene.add(warm,back,new T.HemisphereLight('#fffdff','#fbcbd9',1.834))
 const actors=looks.map((look,i)=>{
  const actor=characterRig(tailor,look,0)
  actor.position.set(i?5:-5,-.038,0)
  actor.scale.setScalar(look.items?.[0]?.theme==='roles'?.996:1.04)
  if(actor.pennant)actor.pennant.visible=false
  if(actor.shade)actor.shade.visible=false
  scene.add(actor)
  return actor
 })
 const size=288,tip=new T.Vector3()
 let visitor,num=-1
 function friend(n){
  if(n===num)return visitor
  if(visitor)dispose(visitor.body)
  num=n
  const body=build(k=>watchBody(k,n))
  body.scale.setScalar(n===5?1.067:1.062)
  const wings=[-1,1].map(s=>{
   const wing=build(k=>watchWing(k,n,s))
   wing.position.set(s*.823,.064,-.158)
   body.add(wing)
   return wing
  })
  const eyes=[false,true].map(mood=>build(k=>watchEyes(k,mood)))
  body.add(...eyes)
  scene.add(body)
  return visitor={body,eyes,wings}
 }
 function draw(pens,n,frame){
  for(let i=0;i<2;i++){
   const m=frame.pilots[i],actor=actors[i]
   poseCharacter(actor,frame.time,m.stride,m.wave,-.12,frame.still,m.walk,m)
   actor.rotation.y=m.yaw
   if(m.light>0){
    // A lantern comes to rest on the outside palm. Let the other
    // arm balance the weight and clear the brim of the hat.
    for(const s of [-1,1]){
     const side=s<0?'L':'R'
     const j=actor.joints,arm=j['shoulder'+side],elbow=j['elbow'+side]
     const outside=s===m.palm.side
     const blend=(v,to)=>v+(to-v)*m.light
     arm.rotation.z=blend(arm.rotation.z,s*(outside?1.101:.51))
     arm.rotation.x=blend(arm.rotation.x,outside?-.31:-.16)
     arm.rotation.y=blend(arm.rotation.y,outside?-.208*s:-.157*s)
     elbow.rotation.z=blend(elbow.rotation.z,s*(outside?.464:.21))
     elbow.rotation.x=blend(elbow.rotation.x,outside?-.548:-.563)
    }
   }
  }
  const {body,eyes,wings}=friend(n)
  const {happy,float,lean,flap}=frame.guest
  body.position.y=1.942+float
  body.rotation.set(-.013,.084*lean,.121*lean)
  eyes[0].visible=!happy;eyes[1].visible=happy
  for(let i=0;i<2;i++){
   const s=i?1:-1
   wings[i].rotation.set(.13*flap,-s*(.12+.377*flap),s*(.071+.357*flap))
  }
  const renderer=mirror(size*3,size)
  renderer.render(scene,lens)
  for(const [i,actor] of actors.entries()){
   const palm=frame.pilots[i].palm
   actor.joints[i?'handR':'handL'].localToWorld(tip.set(.031*palm.side,-.222,.072))
   tip.project(lens)
   palm.x=(tip.x+1)*1.5-i*2
   palm.y=(1-tip.y)*.5
  }
  for(const [i,pen] of pens.entries()){
   pen.clearRect(0,0,size,size)
   pen.drawImage(renderer.domElement,[0,2,1][i]*size,0,size,size,0,0,size,size)
  }
 }
 return {size,height:size,draw,close:()=>dispose(scene)}
}
