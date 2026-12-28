// A separate 60×62 cel in each column. Layer wings behind the hood,
// so a folded wing cannot cut across the face of the little guard.
function guardPixels(painter,looks){
 function bat(c,n,guest){
  const [,,coat,plume,trim,shade]=watchGuests[n]
  const ink='#2e2142',face='#432757',cream='#fffadf',gold='#ffd044',tan='#a75137'
  const {flap,happy,float,lean}=guest
  const rect=(x,y,w,h,v)=>{c.fillStyle=v;c.fillRect(Math.round(x),Math.round(y),w,h)}
  const disc=(x,y,a,b,v)=>{
   for(let j=-b;j<=b;j++){
    const u=Math.round(a*Math.sqrt(1-j*j/(b+.28)**2))
    rect(x-u,y+j,2*u+1,1,v)
   }
  }
  const bead=(x,y,a,b,v)=>{disc(x,y,a+1,b+1,ink);disc(x,y,a,b,v)}
  c.clearRect(0,0,60,62);c.save()
  c.translate(30+Math.round(lean),32-Math.round(float*13))
  for(const s of [-1,1]){
   c.save();c.scale(s,1)
   const h=Math.round(5*flap)
   // A three-feather fan, stepped through an arc around its root.
   for(let j=2;j>=0;j--){
    const reach=15-2*j-Math.round(flap*flap*2)
    for(let i=reach;i>0;i--){
     const y=Math.round(1+j*3-(h+9-3*j)*i/reach)
     rect(9+i,y,3,5,ink)
     rect(10+i,y+1,1,3,j===1?trim:plume)
    }
   }
   rect(22,-7-h,2,2,gold)
   bead(5,11,4,6,plume);disc(5,14,3,3,coat);rect(4,16,2,2,trim)
   for(let i=0;i<10;i++)rect(10+Math.round(i*.57),-5-i,8-Math.floor(i*.56),3,ink)
   for(let i=0;i<8;i++)rect(11+Math.round(i*.69),-5-i,6-Math.floor(i*.58),2,trim)
   c.restore()
  }
  bead(0,0,15,14,shade);disc(0,-1,14,13,coat)
  for(let s of [-1,1]){
   bead(11*s,9,3,4,coat)
   disc(11*s,9,2,1,trim)
  }
  disc(0,-1,13,10,trim);bead(0,-1,11,8,ink)
  disc(0,-1,10,7,face)
  for(let s of [-1,1]){
   c.save();c.scale(s,1)
   rect(7,1,3,2,'#ff8c95')
   if(happy){
    rect(3,-4,3,2,cream)
    rect(2,-3,2,3,cream);rect(6,-3,2,3,cream)
   }else{
    rect(3,-5,5,4,gold);rect(4,-1,3,1,gold)
    rect(4,-4,2,3,ink);rect(5,-5,1,1,cream)
    rect(1,-6,4,2,ink);rect(5,-7,4,2,ink)
   }
   rect(1,3,2,2,cream)
   c.restore()
  }
  rect(-1,2,3,2,ink);rect(-1,4,3,1,'#ff8295')
  bead(0,10,2,2,gold);rect(-1,9,2,2,cream)
  if(n===0){
   for(let s of [-1,1])for(let j=4;j>=0;j--){
    disc(s*j*2,-14-j,3,2,j<3?'#52a837':'#8ee558')
    rect(s*j*2,-13-j,2,1,shade)
   }
  }else if(n===1){
   for(let s of [-1,1]){
    bead(s*3,-14,3,3,coat);bead(15*s,4,2,2,gold)
    rect(15*s-2,5,5,1,tan)
   }
   bead(0,-16,2,3,'#ffc0dc');disc(0,-14,2,2,gold)
  }else if(n===2||n===4){
   for(let s=-1;s<=1;s++){
    const y=-13+Math.abs(s)*2
    for(let j=0;j<10;j++){
     const r=Math.max(0,3-Math.round(.4*j)),x=s*(5+Math.floor(j*.39))
     rect(x-r,y-j,1+2*r,2,plume)
     if(j<7)rect(x,y+1-j,2,1,trim)
    }
   }
  }else if(n===3){
   bead(-3,-15,4,3,trim);bead(4,-20,2,2,'#d7fcff')
   for(let s of [-1,1])for(let j=0;j<3;j++)rect(s*(9+j*3)-3,-12+2*j,5,2,trim)
  }else{
   rect(-10,-20,21,9,ink);rect(-9,-19,19,7,gold);rect(-9,-13,19,2,tan)
   for(let i=-2;i<=2;i++){
    const y=-24+Math.abs(i)
    rect(4*i-1,y,3,6,gold);rect(4*i-1,y-1,3,2,cream)
   }
   bead(0,-16,2,2,'#f65a82')
  }
  c.restore()
 }
 return {size:60,height:62,close(){},draw(pens,n,frame){
  for(const [i,a] of looks.entries())painter.teaPortrait(pens[i],a,frame.time,frame.pilots[i])
  bat(pens[2],n,frame.guest)
 }}
}
