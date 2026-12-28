// Wood, foliage and fruit share one description in the harbour and
// orchard. The original trunk positions are also the collision centres.
// Use coordinates for variation. Never consume the town or puzzle RNG.
const bayTrees=(()=>{
 const shades=[
  ['#1f6851','#218554','#339b54','#62bb50','#87d757','#bde96f'],
  ['#23655c','#1b8167','#33a159','#4ebc6a','#80d768','#c3ed87'],
  ['#23604b','#2c8246','#53a348','#79be45','#acd84f','#d7ee79'],
  ['#964260','#bb4466','#eb648b','#ff88a6','#ffb0bb','#ffd3c4']
 ]
 const needles=[
  ['#165d59','#197857','#2b9967','#45b765','#81ce58','#b5e462'],
  ['#155a5b','#16796f','#219f74','#40ba73','#82d664','#b1e977'],
  ['#245d54','#277749','#389858','#65b741','#92cd53','#d5e771']
 ]
 function form(d,x,z,n){
  const fruit=d===1,pine=d===3
  // Use a tenth-of-a-metre address in both drawing systems.
  const px=Math.round(x*10),pz=Math.round(z*10)
  const id=Math.abs(px*233+pz*721+(px*pz)%397)
  const f=i=>.5+.5*Math.sin(id*.601+i*2.337)
  const pink=!pine&&!fruit&&[20,120,270,360].includes(px)
  const tone=pine?needles[id%3]:shades[pink?3:id%3]
  // The orchard is always fruitful. When the channel, packing table
  // and cloud jars return, more fruit turns gold and flowers open.
  const season=fruit?Math.max(0,Math.min(3,n-3)):0
  const amount=fruit?2+Number(!!(id%2))+Number(season>0)+Number(season===3):
   pink?5+id%3:1+(id%3)
  const ripe=fruit?Math.min(amount,1+id%2+season):0
  return {id,f,pink,fruit,pine,tone,season,amount,ripe}
 }
 function tree(k,d,x,z,scale,n,fine){
  const {at,box,cir,orb,part,leaf,wire,shield}=k
  const {id,f,pink,fruit,tone:p,season,amount,ripe}=form(d,x,z,n)
  const bark='#8a4d31',nut='#b66735',sun='#d28e51',cream='#fff9d8',gold='#ffb430',dark='#227545'
  const lean=f(1)*.437-.219
  shield(x,z,1.402*scale,5.06*scale,()=>at(x,0,z,()=>{
   // Split trunks with bark seams, root flares and an occasional knot.
   part('t',nut,lean*.173,.85,0,.772,1.691,.693,0,0,-lean*.171)
   for(let s of [-1,1])wire(0,.82,0,s*.91+lean,2.522,.08,.269,nut)
   for(let i=0;i<4;i++)at(0,0,0,()=>{
    leaf(i%2?bark:nut,.332,.144,0,.809,.311,.359,0,0,-.41)
   },0,1.571*i+id)
   if(fine){
    for(let s of [-1,0,1])box(s?bark:sun,s*.157,.696,.332-.044*s*s,.042,.636+f(s)*.391,.032,0,0,s*.135)
    if(!pink&&id%3===1){
     orb(sun,.064,.91,.329,.284,.371,.057)
     orb(bark,.064,.91,.364,.193,.286,.036)
    }
    for(let s of [-1,1])leaf(dark,s*.519,.237,.299,.216,.637,.268,0,0,-s*.721)
   }
   crown(k,p,{id,f,pink,fruit,season,amount,ripe,lean,fine})
  },0,0,0,scale))
 }

 // Cast a ray against just this crown, once when the scene is built.
 // A leaf, star blossom or pear sits on its actual surface even when the
 // crown is a little asymmetric. The camera stays north-up when walking.
 function crown(k,p,opts){
  const {id,f,pink,fruit,amount,ripe,lean,fine}=opts
  const {orb,leaf,at,wire,part}=k
  const lobes=[]
  function bough(c,x,y,z,w,h,d){
   lobes.push([x,y,z,w/2,h/2,d/2])
   orb(c,x,y,z,w,h,d)
  }
  bough(p[0],0,2.361,0,3.46,2.027,3.237)
  for(let i=0;i<6;i++){
   const arc=i*Math.PI/3+id%5*.451,r=.976+.133*f(9+i),X=Math.cos(arc),Z=Math.sin(arc)
   const h=2.626+.286*f(i+6)+.154*X,w=1.871+.313*f(i+13)
   bough(p[1+(i%2)],X*r,h,Z*r,w,1.797+.572*f(i+15),w)
   if(i%2||fine)bough(p[3],X*r*.932,h+.496,Z*r*.912,w*.884,1.759+.319*f(i+7),w*.887)
  }
  const spread=.933+.083*f(5)
  for(let i=0;i<3;i++){
   const a=2.094*i+id*.84,X=Math.cos(a),Z=Math.sin(a)
   bough(p[i%2?3:4],lean+.724*X,3.664+.139*X,.607*Z,1.853*spread,1.815,1.898)
  }
  bough(p[4],lean,4.076+.176*f(2),.06,2.251*spread,1.561+.157*f(3),2.156)
  const c=.806,s=.592
  function emboss(u,v,paint,sz=1,turn=0,depth=0){
   let lead=-10
   for(const [x,y,z,rx,ry,rz] of lobes){
    const dx=(u-x)/rx,dy=(3.037+c*v-y)/ry,dz=(-s*v-z)/rz
    const a=(s/ry)**2+(c/rz)**2,b=dy*s/ry+dz*c/rz
    const delta=b*b-a*(dx*dx+dy*dy+dz*dz-1)
    if(delta>=0)lead=Math.max(lead,(Math.sqrt(delta)-b)/a)
   }
   if(lead< -4)return
   lead+=depth
   at(u,3.037+c*v+s*lead,c*lead-s*v,paint,-.631,0,turn,sz)
  }
  function leaves(light){
   for(let dir of [-1,1]){
    const h=dir===1?.116:.07
    leaf(light?p[5]:p[3],.146*dir,h,.054,.188,.404,.171,0,0,-dir*.968)
    if(fine)wire(0,0,.139,.23*dir,h+.056,.133,.032,light?p[3]:p[1])
   }
  }
  function blossom(light){
   for(let i=0;i<5;i++){
    const a=i*1.257
    leaf(light?'#fff2d0':'#ffe0e3',.163*Math.cos(a),.174*Math.sin(a),.021,.298,.292,.205,0,0,a)
   }
   orb('#ffad26',0,0,.089,.217,.222,.213)
  }
  function pear(ready){
   const fruit=ready?'#ffab22':'#9acf2e',shoulder=ready?'#ffce31':'#d7e54f'
   orb(fruit,0,-.046,0,.562,.531,.481)
   orb(shoulder,-.022,.127,.024,.406,.441,.399)
   wire(0,.257,0,.044,.42,.043,.071,'#743b28')
   leaf('#1e8451',.151,.345,.041,.332,.157,.148,0,0,.444)
   if(fine){
    leaf('#fff6ad',-.124,.044,.231,.091,.116,.077)
    leaf('#ffdf6c',.068,-.212,.164,.138,.054,.047)
   }
  }
  if(fine){
   for(let i=0;i<11;i++){
    const v=i<4?1.045-(i%2)*.424:0-(i%3)*.461
    const u=i<4?(i-1.5)*.574:(i%5-2)*.633
    emboss(u+.232*f(i),v+.189*f(5+i),()=>leaves(i<4||i%3===0),.688+.492*f(i+11),.717*f(i+9)-.338)
   }
  }
  const budSpots=[[-1.142,-.58],[1.067,.021],[.148,-1.006],[-.327,.242],[1.225,-1.016],[-.885,.619],[.728,.752]]
  const phase=fruit?id%2:2+id%3
  for(let i=0;i<amount;i++){
   const [u,v]=budSpots[(phase+i)%budSpots.length]
   const x=(id%2?-u:u)+.247*f(i+21)-.121,y=v+.21*f(i+2)-.109
   if(fruit)emboss(x,y,()=>pear(i<ripe),i<ripe?.902+.153*f(i):.752,.443*f(i+4)-.241,.183)
   else emboss(x,y,()=>blossom(!pink||i%2),pink?.726+.356*f(i):.74,2*f(i),.078)
  }
  if(fine&&fruit){
   const [u,v]=budSpots[5+id%2]
   emboss(u,v,()=>blossom(true),.557,f(3),.031)
  }
 }


 function pine(k,x,z,height,fine){
  const {at,cir,orb,wire,part,leaf,shield}=k
  const {f,id,tone:greens}=form(3,x,z,0)
  shield(x,z,1.418,height*1.102,()=>at(x,0,z,()=>{
   part('t','#96522c',0,.878,0,.662,1.729,.642)
   for(let i of [-1,1])leaf('#a85d37',.299*i,.165,.137,.566,.337,.352,0,0,-i*.435)
   const lean=f(0)*.33-.165
   // Four whorls of boughs. Each upper one overlaps its darker skirt.
   for(let i=0;i<4;i++){
    const y=1.44+.938*i,u=lean*(.36+i*.29),R=1.702-i*.299
    part('p',greens[i+1],u,y+.721,0,2*R,2.48,R*1.955)
    const m=i===3?5:7
    for(let j=0;j<m;j++){
     const a=j*6.283/m+i*.449+f(i*6),ux=Math.cos(a),uz=Math.sin(a),reach=R*(.554+.108*f(j+i))
     at(u,y+.202*f(i+j),0,()=>{
      const t=.57+.124*f(i+8)
      leaf(greens[i],reach,-.269,0,R*1.081,.719,1.069*R,0,0,.241)
      orb(greens[i+1+(j%2)],reach,-.109,0,R*1.085,t+.325,R*1.068,0,0,.313)
      if(fine&&uz>-.35){
       leaf(greens[i+2],reach+R*.116,.154,0,.627*R,.408,R*.647,0,0,.278)
       leaf(greens[i+2],reach+R*.326,.029,.182,.348*R,.294,.227*R,0,.369,.426)
      }
     },0,-a)
    }
   }
   if(fine){
    const dir=id%2?1:-1
    const u=dir*1.278
    wire(u,.877,.987,u-.167*dir,1.544,.74,.061,'#784528')
    for(let j=0;j<2;j++){
     const h=.793+j*.301
     leaf('#7d3f25',u-.172*j,h,.886,.234,.427,.259,0,0,.203*dir)
     leaf('#d68634',u-.172*j,h+.052,1.003,.194,.184,.092)
    }
   }
  },0,0,0,height/6.02))
 }
 return {tree,pine,form}
})()
