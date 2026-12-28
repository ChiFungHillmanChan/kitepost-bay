// Pixel drawings for the wardrobe, HUD and town. The cap's centre is
// (0,12) and its band sits on row 17. One pixel of ink surrounds the silhouette.
// Cache the horizontal colour runs once per collection. No image loads or canvas
// readbacks are needed when changing between the two renderers.
const pixelHats=new WeakMap()
function lookHatPixels(set){
 if(pixelHats.has(set))return pixelHats.get(set)
 const {key,base:b,dark:d,trim:t,accent:a}=set
 const ink='#323858',white='#fffdf3',cream='#fff1bd',gold='#ffbe2d',coral='#ff7d72',blue='#61def6',leaf='#72cf55'
 const w=39,h=28,cells=Array(w*h)
 const at=(x,y)=>w*(y+1)+19+x
 const dot=(x,y,c)=>{cells[at(x,y)]=c}
 const rect=(x,y,width,height,c)=>{
  for(let j=0;j<height;j++)for(let i=0;i<width;i++)dot(x+i,y+j,c)
 }
 function line(x,y,u,v,c,size=1){
  const n=Math.max(Math.abs(u-x),Math.abs(v-y),1)
  for(let i=0;i<=n;i++)rect(x+Math.round((u-x)*i/n),y+Math.round((v-y)*i/n),size,size,c)
 }
 function oval(x,y,rx,ry,c){
  for(let j=-ry;j<=ry;j++){
   const r=Math.round(rx*Math.sqrt(1-j*j/(ry*ry)))
   rect(x-r,y+j,2*r+1,1,c)
  }
 }
 const ring=(x,y,r,c)=>{oval(x,y,r,r,ink);oval(x,y,r-1,r-1,c)}
 const both=draw=>{for(const i of [-1,1])draw(i)}
 function spark(x,y,c=white){rect(x-2,y,5,1,c);rect(x,y-2,1,5,c)}
 function diamond(x,y,r,c){
  for(let j=-r;j<=r;j++)rect(x-r+Math.abs(j),y+j,2*(r-Math.abs(j))+1,1,c)
 }
 function jewel(x,y,c){
  diamond(x,y,4,ink);diamond(x,y,3,c);rect(x-1,y-1,2,2,white)
 }
 function petal(x,y,c){
  both(i=>{oval(x+2*i,y,2,2,c);oval(x,y+2*i,2,2,c)})
  oval(x,y,2,2,gold);dot(x-1,y-1,white)
 }
 function cap(c=b,band=d){
  oval(0,12,11,6,c)
  rect(-11,14,23,4,band);rect(-10,14,21,1,c)
  rect(-7,9,3,1,white);dot(-8,10,white)
 }
 function face(x,y){
  both(i=>{
   rect(i*x-1,y-1,3,3,ink);dot(i*x-1,y-1,white)
   rect(i*(x+2)-1,y+2,3,1,coral)
  })
 }
 function ears(c,inset){
  both(i=>{
   for(let j=0;j<9;j++){
    const x=i*(10-Math.floor(j/4)),r=Math.floor(j/2)
    rect(x-r,2+j,2*r+1,1,c)
    if(j>=3)rect(x-r+1,2+j,2*r-1,1,inset)
   }
  })
 }
 function antlers(c){
  both(i=>{
   line(i*6-1,9,i*10-1,5,c,3)
   line(i*10-1,5,i*10-1,1,c,2)
   line(i*10-1,5,i*14-1,5,c,2)
   line(i*14-1,5,i*14-1,3,c,2)
   rect(i*10-1,2,1,3,cream)
  })
 }
 function goggles(lens){
  rect(-12,12,25,3,ink)
  both(i=>{
   const x=i*5
   ring(x,13,5,t);ring(x,13,4,lens)
   line(x-2,13,x,11,white);rect(x,15,2,1,cream)
  })
 }

 switch(key){
 // Sky palace
 case 'dragon':
  antlers(gold)
  both(i=>{
   line(8*i,13,i*15,7,a,2);line(9*i,14,i*14,12,t,2)
  })
  oval(0,12,11,6,b);face(6,12)
  oval(0,16,5,2,t);rect(-3,15,2,2,d);rect(2,15,2,2,d)
  both(i=>line(i*3,10,i*8,8,cream,2))
  jewel(0,8,a)
  break
 case 'phoenix':
  both(i=>{
   for(let j=0;j<3;j++){
    line(i*5-1,10+j*2,i*(15-j)-1,2+j*5,d,3)
    line(i*5-1,10+j*2,i*(15-j)-1,2+j*5,j===1?gold:t,2)
   }
  })
  oval(0,11,9,6,b);rect(-10,15,21,3,d)
  line(-2,8,0,1,gold,2);line(0,9,4,3,t,2)
  face(5,12);diamond(0,15,3,gold);rect(-1,14,3,1,cream)
  break
 case 'eclipse':
  for(let j=6;j<=12;j++){
   const ang=j*Math.PI/6
   line(Math.round(9*Math.cos(ang)),12+Math.round(8*Math.sin(ang)),
    Math.round(13*Math.cos(ang)),12+Math.round(11*Math.sin(ang)),t)
  }
  oval(0,10,10,8,t);oval(0,10,9,7,cream);oval(0,10,8,6,d)
  rect(-13,14,27,4,b);rect(-12,15,25,1,t)
  oval(0,15,8,3,b)
  oval(0,11,4,4,t);oval(2,9,4,4,d);spark(5,8)
  jewel(0,15,a)
  break
 case 'glacier':
  cap()
  for(let i=-2;i<=2;i++){
   const x=i*5,y=1+Math.abs(i)*3
   for(let j=y;j<=15;j++){
    const r=Math.min(2,Math.floor((j-y)/2))
    rect(x-r,j,r+1,1,i%2?t:blue);rect(x+1,j,r,1,i%2?a:b)
   }
   line(x,y,x,y+5,white)
  }
  rect(-11,16,23,1,white);jewel(0,14,a)
  both(i=>spark(i*8,12))
  break
 case 'thunder':
  cap(d,a)
  both(i=>{
   oval(i*8,12,6,4,b);oval(i*7,10,4,4,t)
   line(i*9,15,i*14,18,gold,2);line(i*14,18,i*10,18,gold,2);line(i*10,18,i*13,22,gold,2)
  })
  oval(0,9,7,6,b);oval(-2,6,4,2,t)
  line(2,5,-3,12,ink,3);line(-3,12,2,12,ink,3);line(2,12,-1,17,ink,3)
  line(2,5,-3,12,gold,2);line(-3,12,2,12,gold,2);line(2,12,-1,17,gold,2)
  break
 case 'koi':
  both(i=>{
   line(i*7,12,i*15,8,b,3);line(i*7,13,i*15,14,t,2)
   line(0,8,i*5,2,b,3);line(0,8,i*5,3,t)
  })
  oval(0,12,10,6,t);oval(0,9,5,3,b)
  both(i=>{ring(7*i,12,4,b);ring(7*i,12,3,white);rect(i*7-1,11,2,3,ink)})
  oval(0,16,3,2,b);rect(-1,16,3,1,d);rect(-2,8,3,1,white)
  break
 // Arcade
 case 'mech':
  cap();both(i=>{
   rect(i*11-2,12,5,8,d);rect(i*11-1,14,3,4,t)
   line(0,12,i*13,2,t,2);line(1,14,i*10,6,a,2)
   line(i*3,12,i*10,10,d,3);line(i*4,13,i*10,11,blue)
   rect(i*6-2,16,5,1,white)
  })
  jewel(0,11,a)
  break
 case 'stereo':
  ears(b,t);cap(d,b)
  both(i=>{
   rect(i*12-3,11,7,11,ink);rect(i*12-2,12,5,9,b)
   rect(i*12-1,14,3,5,a);spark(12*i,16,t)
  })
  for(let j=-4;j<=4;j++){
   const y=[2,4,1,3,1][Math.abs(j)]
   rect(2*j,12-y,1,y*2+1,Math.abs(j)%2?t:a)
  }
  break
 case 'racer':
  cap();rect(-2,6,5,10,t);rect(-1,6,3,10,a)
  rect(-11,11,23,7,ink);rect(-9,12,19,5,d)
  line(-8,15,-5,12,blue,2);line(-3,15,0,12,white)
  both(i=>{
   rect(i*11-1,17,3,4,b);rect(i*11-1,18,3,1,t)
   for(let x=0;x<4;x++)rect(i*(4+2*x)-1,8+x%2*2,2,2,white)
  })
  break
 case 'signal':
  both(i=>{
   line(i*5,9,i*10,4,d,2);ring(i*10,4,3,a);spark(i*10,4)
  })
  cap();face(6,13);jewel(0,10,t)
  rect(-2,16,5,1,a)
  break
 case 'pixel':
  rect(-8,7,17,10,b);rect(-11,9,23,7,b)
  both(i=>{
   line(i*4,7,i*8,3,a,2)
   rect(i*12-1,11,3,7,t)
   rect(i*4-2,10,5,4,d);rect(i*4-1,10,2,3,white)
   rect(i*6-2,17,4,2,a)
  })
  rect(-2,14,5,2,d)
  break
 case 'orbit':
  oval(0,11,10,8,b);oval(-2,8,6,3,a);rect(-6,7,5,1,white)
  line(-15,16,15,7,d,3);line(-15,16,15,7,t,2)
  line(-15,16,-9,12,t);line(15,7,11,6,t)
  rect(-9,17,16,1,d);spark(-13,6,t);spark(13,16,white)
  break
 // Reef
 case 'shark':
  for(let j=0;j<10;j++)rect(2-j,2+j,j+3,1,b)
  both(i=>line(i*8,12,i*14,16,b,3))
  oval(0,12,11,6,b);face(6,11)
  rect(-9,15,19,3,white)
  for(let x=-8;x<=8;x+=4)rect(x,18,1,2,white)
  both(i=>{dot(i*2,13,d);line(i*10,11,i*11,13,d)})
  break
 case 'jelly':
  both(i=>{
   for(let j=0;j<2;j++){
    const x=i*(10+3*j),y=19+3*j
    line(x,14,x-i,y,t,2);line(x-i,y,x+i,y+1,a)
   }
  })
  oval(0,12,12,8,b);rect(-12,11,25,4,b)
  for(let j=-2;j<=2;j++)oval(j*5,15,2,2,t)
  oval(-4,8,3,2,white);dot(-8,10,white);spark(5,8,a)
  break
 case 'turtle':
  oval(0,12,12,6,d)
  diamond(0,10,4,b)
  both(i=>{
   diamond(i*7,11,3,b);line(i*12,14,i*14,18,t,2)
  })
  rect(-11,15,23,2,t)
  oval(0,14,6,5,a);face(3,14);rect(-1,16,3,1,ink)
  break
 case 'octo':
  oval(0,10,10,7,b)
  for(let j=-3;j<=3;j++){
   const x=j*4,y=15+Math.abs(j)%2*2
   oval(x,y,2,2,d);oval(x,y-1,2,2,b);dot(x,y,t)
  }
  rect(-6,6,5,1,t);face(6,10);ring(0,13,3,a);rect(-1,12,3,3,d)
  break
 case 'crab':
  for(let i of [-1,1]){
   const x=i*13
   line(i*8,14,x,8,b,2);oval(x,7,4,4,b)
   rect(x-2,2,5,3,undefined);rect(x-1,4,3,3,undefined)
   rect(x+2*i,5,1,3,t)
   rect(i*5-1,7,3,5,b);ring(i*5,7,3,white);rect(i*5-1,7,3,2,ink)
   line(i*8,14,x,18,t,2);line(i*9,13,x+3*i,14,b,2)
  }
  oval(0,14,10,4,b);rect(-3,15,7,1,d);rect(-6,13,2,1,t);rect(5,13,2,1,t)
  break
 case 'diver':
  cap()
  both(i=>{
   rect(i*11-2,12,5,8,t);rect(i*11-1,14,3,4,d)
   rect(i*8-1,9,3,2,a)
  })
  ring(0,12,7,t);ring(0,12,5,'#307db2')
  line(-3,12,0,9,blue,2);rect(-4,12,9,1,t);rect(0,8,1,9,t);dot(-2,10,white)
  break
 // Flower grove
 case 'mushroom':
  oval(0,11,14,8,b);oval(0,16,13,2,t)
  for(const [x,y,r] of [[-9,12,3],[-3,7,3],[4,11,3],[10,10,2]])oval(x,y,r,r,cream)
  rect(-9,17,19,1,a)
  break
 case 'bee':
  both(i=>{
   oval(i*10,9,5,4,white);oval(i*10,9,3,2,blue)
   line(i*4,9,i*6,4,d,2);oval(i*6,3,2,2,d)
  })
  oval(0,12,10,6,b);rect(-10,12,21,3,d);rect(-10,16,21,2,d)
  oval(0,12,7,5,b);face(4,12);rect(-1,14,3,1,d)
  break
 case 'sprout':
  line(0,10,0,5,d,2)
  oval(-4,5,4,2,leaf);oval(5,4,4,3,a)
  line(-5,5,0,7,d);line(1,6,6,3,d)
  cap();oval(0,13,12,5,b);rect(-11,16,23,2,t)
  face(5,12);rect(-1,14,3,1,d)
  break
 case 'moth':
  cap(d)
  both(i=>{
   for(let j=0;j<10;j++)rect(i*(13-j)-2,4+j,5,4,b)
   oval(10*i,14,5,3,t)
   diamond(11*i,8,3,d);diamond(11*i,8,2,a);dot(11*i-1,7,white)
   line(i*4,14,i*12,14,b,2);line(i,10,5*i,4,t)
  })
  oval(0,13,2,5,a);spark(0,11)
  break
 case 'acorn':
  line(0,9,2,2,d,2);oval(6,4,4,2,leaf);line(2,5,7,4,'#2f9957')
  oval(0,13,10,5,b);oval(0,11,12,5,d);rect(-11,14,23,2,d)
  for(let j=-2;j<=2;j++){
   line(j*4-2,11,j*4,9,t);line(j*4,9,j*4+2,11,a)
   line(j*4-2,11,j*4,13,a);line(j*4,13,j*4+2,11,t)
  }
  break
 case 'lotus':
  oval(0,16,13,2,d)
  both(i=>{
   line(2*i,13,i*13-1,8,leaf,3)
   line(0,13,i*10-2,5,a,5)
   line(i,14,i*10-1,6,t,2)
  })
  diamond(0,9,7,b);diamond(0,10,5,t);diamond(0,11,3,b)
  oval(0,15,5,2,gold);spark(0,14)
  break
 // Lantern street
 case 'lion':
  both(i=>{
   oval(i*11,11,4,4,t);oval(i*11,11,2,2,b)
   oval(i*9,16,4,3,cream)
  })
  oval(0,12,11,7,b);rect(-11,16,23,2,t)
  both(i=>{
   ring(i*6,11,5,white);ring(i*6,11,3,d);rect(i*6-2,10,2,2,white)
   line(i*3,7,i*9,5,gold,2)
  })
  jewel(0,5,a);oval(0,15,4,2,gold);both(i=>dot(i*2,15,d));rect(-4,18,9,1,white)
  break
 case 'lantern':
  rect(-4,3,9,3,d);oval(0,11,11,7,b)
  both(i=>{
   line(i*5,6,i*7,10,d);line(i*7,10,i*6,15,d)
   line(i*10,13,i*13,20,t);rect(i*13-1,20,3,3,t)
  })
  rect(-9,16,19,2,t);jewel(0,11,t);rect(-6,6,13,1,t)
  break
 case 'mooncake':
  for(let i=-2;i<=2;i++)oval(i*5,13,3,5,d)
  oval(0,10,13,6,b)
  for(let i=-2;i<=2;i++)oval(i*5,11,3,3,b)
  both(i=>{diamond(i*8,10,3,d);diamond(i*8,10,2,t);rect(i*7,14,1,3,a)})
  diamond(0,10,5,d);diamond(0,10,4,t);spark(0,10,d)
  break
 case 'firework':
  cap()
  for(let i=-2;i<=2;i++){
   const x=i*7,y=3+Math.abs(i)*3
   line(0,17,x,y,i%2?t:a);spark(x,y,i%2?a:t);dot(x,y,white)
  }
  rect(-10,16,21,1,t);jewel(0,15,a)
  break
 case 'fan':
  for(let i=-7;i<=7;i++){
   const x=i*2,y=3+Math.round(i*i*.14)
   line(-1,15,x-1,y,i%2?t:b,3)
   line(0,16,x,y,i%2?b:a)
   dot(x,y,white)
  }
  rect(-11,16,23,2,d);petal(0,15,t)
  break
 case 'drum':
  rect(-10,8,21,10,b);oval(0,8,10,3,t);oval(0,8,8,2,cream)
  rect(-10,16,21,2,d)
  for(let i=-2;i<=2;i++){
   line(i*4-2,12,i*4,15,t);line(i*4,15,i*4+2,12,t)
  }
  both(i=>{line(i*14,14,i*6,5,a,2);ring(i*6,4,3,t)})
  break
 // Tea shop
 case 'bun':
  oval(0,14,13,5,d);oval(0,11,12,6,b)
  for(let y=7;y<16;y++){
   const r=y===7?8:y<10?9:11
   for(let x=-r;x<=r;x++){
    if((y+x)%6===0||(y-x)%6===0)dot(x,y,a)
    else if((y+x)%6===1||(y-x)%6===1)dot(x,y,t)
   }
  }
  rect(-9,17,19,1,t)
  break
 case 'tea':
  ring(11,11,5,b);oval(11,11,3,3,undefined)
  oval(0,17,13,2,a)
  for(let j=0;j<9;j++)rect(-10+Math.floor(j/2),8+j,21-2*Math.floor(j/2),1,b)
  oval(0,8,10,2,d);oval(0,8,8,1,t);rect(-6,8,5,1,cream)
  line(-5,2,-3,5,white);line(1,2,3,5,white)
  rect(-6,15,13,1,a);diamond(0,13,2,a)
  break
 case 'toast':
  rect(-10,9,21,10,d);oval(0,8,12,5,d)
  rect(-8,9,17,8,b);oval(0,9,10,4,b)
  rect(-3,9,7,6,a);rect(-2,9,6,4,gold);rect(-2,9,5,1,t)
  spark(-6,8,t);rect(4,15,3,1,a)
  break
 case 'melon':
  oval(0,13,13,6,d);oval(0,12,13,5,t);oval(0,11,12,5,b)
  rect(-12,11,25,3,b)
  for(let x=-9;x<=9;x+=3){
   const y=x%2?11:8
   rect(x,y,1,2,a);dot(x+1,y+1,a)
  }
  rect(-4,7,3,1,cream)
  break
 case 'sundae':
  line(6,13,12,3,gold,3)
  for(let i=0;i<4;i++)line(11-i*2,4+i*3,14-i*2,5+i*3,d)
  rect(-10,14,21,4,d)
  for(let j=-1;j<=1;j++){
   const x=j*7,y=j?12:9
   oval(x,y,5,5,j?b:t);oval(x,y-2,5,2,j?t:b)
   rect(x-4,y-1,3,3,j?t:b);rect(x-2,y-3,3,1,white)
  }
  oval(0,4,3,3,a);rect(-2,3,2,1,white)
  break
 case 'puff':
 case 'chef':
  if(key==='puff')both(i=>{
   oval(10*i,8,3,7,b);oval(10*i,8,1,5,t)
  })
  rect(-10,9,21,9,b)
  for(let j=-1;j<=1;j++){
   const x=j*7,y=j?9:7
   oval(x,y,5,5,b);rect(x-1,y+3,2,2,cream)
  }
  rect(-10,16,21,2,t)
  if(key==='puff'){
   face(5,13);rect(-1,14,3,2,d);petal(9,12,a)
  }else{
   ring(0,15,3,d);spark(0,15,a)
  }
  break
 // Snow peaks
 case 'fox':
  ears(b,a);cap(b,t);face(6,12)
  both(i=>line(i*4,10,i*7,8,d))
  rect(-2,14,5,2,d);dot(0,16,d);spark(9,14,t)
  break
 case 'penguin':
  cap(b,b);both(i=>oval(i*4,13,5,4,t));face(5,13)
  diamond(0,16,3,a);rect(-2,15,5,1,gold)
  break
 case 'elk':
  antlers(d);both(i=>{oval(i*11,11,4,2,b);oval(i*11,11,2,1,t)})
  cap();face(6,12);oval(0,15,5,3,t);oval(0,14,3,2,a);dot(-1,13,white)
  break
 case 'ski':
  cap();goggles('#369dd0')
  rect(-8,8,17,1,a);rect(-3,5,7,1,t)
  break
 case 'yeti':
  both(i=>{
   oval(i*10,7,3,5,a);line(i*9,10,i*11,2,t)
  })
  cap();oval(0,13,9,5,t)
  for(let j=-2;j<=2;j++)oval(j*5,16,2,2,b)
  face(5,12);oval(0,14,3,2,d);dot(-1,13,white)
  break
 case 'snowman':
  cap(b,t);rect(-6,2,13,6,d);rect(-8,7,17,2,d);rect(-6,5,13,2,t)
  face(5,13);rect(-1,14,7,2,a);rect(-1,13,3,4,a);dot(0,14,cream)
  break
 // High street
 case 'varsity':
  cap();rect(-2,5,5,2,a);line(-5,7,-8,14,d);line(5,7,8,14,d)
  rect(-9,15,24,3,a);rect(-7,17,21,1,t);diamond(0,11,3,t);dot(0,11,a)
  break
 case 'bucket':
  for(let j=0;j<9;j++)rect(-9-(j>>2),7+j,19+2*(j>>2),1,b)
  rect(-11,12,23,2,a);rect(-13,14,27,3,b);rect(-14,17,29,1,d)
  oval(2,10,3,1,t);line(-3,9,-3,11,t);dot(4,10,d)
  break
 case 'painter':
  oval(-1,12,12,5,b);oval(-5,10,7,3,b);rect(-5,5,3,4,d)
  rect(-10,15,21,3,d)
  for(const [x,y,c] of [[-8,11,a],[1,9,t],[6,13,gold],[-2,14,leaf]]){
   oval(x,y,2,1,c);dot(x-2,y-2,c);dot(x,y+2,c)
  }
  break
 case 'baker':
  oval(0,12,13,5,b);rect(-11,15,23,2,d)
  rect(-9,17,21,2,b);rect(-2,6,5,2,d)
  both(i=>{line(i*4,8,i*8,14,d);line(i*3,8,i*7,14,a)})
  ring(0,15,2,t)
  break
 case 'knit':
  oval(0,12,10,8,b);oval(0,4,3,3,t)
  for(let i=-3;i<=3;i++)line(i*2,7,i*3,13,d)
  rect(-10,18,21,3,undefined)
  rect(-11,13,23,5,a);rect(-11,14,23,1,t)
  rect(4,14,5,4,t);diamond(6,16,1,d)
  break
 case 'straw':
  oval(0,12,10,6,b);rect(-10,12,21,3,t)
  oval(0,16,16,2,b);rect(-13,17,27,1,d)
  for(let x=-6;x<=6;x+=3)line(x,8,x+1,10,cream)
  petal(8,13,a)
  break
 // Crossovers
 case 'gull':
  cap();goggles(blue);oval(0,17,4,2,t);rect(-2,18,5,1,a)
  line(0,8,-3,3,b,2);line(0,8,2,2,b,2)
  break
 case 'blossom':
  both(i=>oval(i*10,7,4,4,d))
  cap(b,b)
  both(i=>{oval(i*6,13,3,3,d);rect(i*6-1,12,2,2,white)})
  rect(-1,14,3,2,d);petal(9,7,t)
  break
 case 'nova':
  ears(b,a)
  for(let j=0;j<14;j++){
   const r=Math.floor(j*.8)
   rect(3-Math.floor(j/4)-r,2+j,2*r+1,1,b)
  }
  rect(-14,15,29,3,d);rect(-13,16,27,1,t)
  oval(4,3,2,2,t);jewel(0,13,t);spark(-7,12,a);spark(6,9)
  break
 case 'carousel':
  ears(b,d);cap();face(6,13)
  for(let j=0;j<10;j++)rect(-Math.floor(j/3),1+j,1+2*Math.floor(j/3),1,j%3?t:gold)
  both(i=>{oval(i*4,9,3,2,a);oval(i*7,10,3,2,t)})
  diamond(0,12,3,d);spark(0,12)
  break
 case 'post':
  cap()
  both(i=>{
   for(let j=0;j<3;j++)line(i*8,11+j*2,i*(15-j*2),6+4*j,a,3)
  })
  rect(-9,16,19,2,d);rect(-5,9,11,8,t);rect(-4,10,9,6,white)
  both(i=>line(i*4,10,0,13,b))
  break
 }
 // A one-cell dark edge stays legible on light or busy backgrounds.
 const frame=cells.slice()
 cells.forEach((colour,i)=>{
  if(colour)for(const j of [i-w,i+w,i-1,i+1])frame[j]??=ink
 })
 const runs=[]
 for(let y=0;y<h;y++){
  for(let x=0;x<w;){
   const colour=frame[y*w+x]
   let end=x+1
   while(end<w&&frame[y*w+end]===colour)end++
   if(colour)runs.push([x-19,y-1,end-x,colour])
   x=end
  }
 }
 pixelHats.set(set,runs)
 return runs
}

function lookHatIcon(set){
 const paths=new Map()
 for(const [x,y,w,c] of lookHatPixels(set))
  paths.set(c,(paths.get(c)||'')+'M'+x+' '+y+'h'+w+'v1H'+x+'Z')
 return '<g transform="translate(31.15 7) scale(1.7 2.1)" shape-rendering="crispEdges">'+
  Array.from(paths,([c,path])=>'<path fill="'+c+'" d="'+path+'"/>').join('')+'</g>'
}
