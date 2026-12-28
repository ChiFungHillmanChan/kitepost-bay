// Optional Canvas fallback. Pixel brushes shared with our original Kitepost Bay sketch.
// Coordinates are the same east/south metres used by the 3D world.
function flatWorld(canvas,mirrorOnly=false){
const g=canvas.getContext('2d',{alpha:false}),uu=14,vv=10,ox=405,oy=321,W=1370,H=954
let d=-1,viewX=0,viewY=0,w=0,h=0,scale=1,look={},lastX=20,flip=false
let usualScale=1,portGuests=[],resident,season,streetLayers,postalBoat
let pier=false,pierScene=null
const atPier=()=>S.d===2&&!S.room&&S.pier===true
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
const round=Math.round, min=Math.min,max=Math.max,abs=Math.abs, sin=Math.sin, cos=Math.cos, PI=Math.PI;
let seed=35;
function rnd(n){seed=(seed*16807)%2147483647;return Math.floor(n*seed/2147483647)}
let c=g;
const ink='#323858',brown='#8a4b38',wood='#c57a42',cream='#fff4ca',white='#fffdf3',green='#276551',yellow='#ffce39',red='#ea5333',lagoon='#39bed2';
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(round(x),round(y),round(w),round(h))}
function line(x,y,a,b,f,w=1){let n=max(abs(x-a),abs(y-b),1);for(let i=0;i<=n;i++)box(x+(a-x)*i/n,y+(b-y)*i/n,w,w,f)}
function oval(x,y,rx,ry,f){for(let j=-ry;j<=ry;j++){let dx=round(rx*Math.sqrt(1-j*j/(ry*ry)));box(x-dx,y+j,dx*2+1,1,f)}}
function poly(p,f){let ys=p.map(pt=>pt[1]);for(let y=Math.ceil(min(...ys));y<max(...ys);y++){let xs=[];p.forEach(([x1,y1],i)=>{let [x2,y2]=p[(i+1)%p.length];if((y1<=y&&y<y2)||(y2<=y&&y<y1))xs.push(round(x1+(y-y1)*(x2-x1)/(y2-y1)))});xs.sort((a,b)=>a-b);for(let j=0;j<xs.length;j+=2)box(xs[j],y,xs[j+1]-xs[j],1,f)}}
function shape(x,y,pts,f){poly(pts.map(([a,b])=>[a+x,b+y]),f)}
function edge(x,y,w,h,fill,outline=ink,t=1){box(x,y,w,h,outline);box(x+t,y+t,w-2*t,h-2*t,fill)}
function shine(x,y){box(x-2,y,5,1,white);box(x,y-2,1,5,white)}
function shadow(x,y,rx,ry){oval(x,y,rx,ry,'#365f543d')}
function tile(w,h){const a=document.createElement('canvas');a.width=w;a.height=h;return a}
const layer=mirrorOnly?null:tile(W,H);
// The glass panes and the crystal beach share two soft sprites. Re-use
// the gradients between frames in full motion as well as quiet mode.
let starLamps
function poolGlass(u,v,w,h,cold=false){
 if(!starLamps)starLamps=[['#ffc55582','#fd744026'],['#e3faff93','#88cdff2b']].map(([a,b],i)=>{
  const s=tile(96,96),q=s.getContext('2d')
  const light=q.createRadialGradient(48,48,0,48,48,48)
  light.addColorStop(0,a);light.addColorStop(.615,b);light.addColorStop(1,i?'#63bcff00':'#ff983600')
  q.fillStyle=light;q.fillRect(0,0,96,96)
  return s
 })
 c.drawImage(starLamps[cold?1:0],u-w,v-h,2*w,2*h)
}
function tree(x,y,k=0,apple=false){
 // Keep the seeds, buds and fruit count identical to the street models.
 const {tone:p,f,id,fruit,pine,pink,amount,ripe}=bayTrees.form(apple?1:d,x/uu,y/vv,S.n)
 const short=d===0&&!S.room&&y>180
 const root=()=>{
  shadow(x,y,short?12:17,4)
  line(x-8,y-1,x-1,y-6,brown,2);line(x+5,y-1,x,y-5,brown,2)
  edge(x-4,y-23,9,24,wood,brown,2)
  box(x-2,y-18,2,17,'#ed9a4c')
  box(x-2,y-8,1,5,wood);box(x+1,y-6,1,3,brown)
  if(id%3===1){oval(x,y-5,2,2,brown);box(x-1,y-6,2,1,'#e09643')}
  for(const h of [-1,1]){
   line(x+4*h,y-1,x+6*h,y-4,p[1],2);box(x+6*h-1,y-4,2,1,p[3])
  }
 }
 root()
 if(pine){
  const m=y>190?10:y>103?7:y>46?3:7+id%5
  for(let i=0;i<4;i++){
   const a=x+round(f(8)*3-1.5),b=y-9-i*(6+m*.339),w=13+round(.46*m)-i*3
   const tip=b-11-m
   shape(a,b,[[-w+1,-1],[0,tip-b],[w,-1],[0,3]],p[0])
   shape(a,b,[[-w+3,-4],[0,tip-b+1],[w-3,-3],[0,1]],p[i+1])
   for(const j of [-2,2,-1,1,0]){
    const u=a+round(.36*w*j),v=b-abs(j)-round(f(i+j)*2)-1
    const r=max(2,Math.floor(round(w*.347)-abs(j)*.316))
    oval(u,v,r,4,p[0]);oval(u,v-1,r-1,4,p[i])
    oval(u,v-3,r-1,3,p[i+1])
    const h=1+(j&1)
    line(u-h,v-4,u,v-6,p[i+2],2);box(u+1,v-4,1,2,p[i+2])
    if(!j&&i<3)box(u-2,v-6,1,2,p[5])
   }
   if(i===3)line(a,tip+1,a-2,tip+6,p[5])
  }
  const s=id%2?1:-1
  for(const j of [0,4]){
   const a=x+s*(9+j),b=y-6-j
   box(a,b-3,1,4,brown);oval(a,b,2,3,'#6f3d2a')
   oval(a,b-1,1,2,'#c47738');box(a-1,b-2,1,1,yellow)
  }
  return
 }
 const scale=short?.737:apple&&round(x/uu*10)===113&&y===82?.731:.928+f(9)*.108
 const point=(u,v)=>[round(x+scale*u),round(y+scale*v)]
 const hand=id%2?1:-1
 for(const s of [-1,1])line(x-1,y-10,x+s*9,y-18,brown,2)
 // Lower shade, rounded boughs and the little break of sunlight on top.
 for(const [u,v,w,h,j] of [[-1,-19,15,9,0],[-11,-23,9,11,0],[10,-23,10,10,0],[-1,-23,11,11,0],[-9,-31,10,9,1],[9,-31,10,10,1],[1,-32,10,10,1],[-1,-39,11,10,2]]){
  const [a,b]=point(u*hand,v+round(f(8+u)*2)-1),r=round(scale*w),q=round(scale*h)
  oval(a,b,r,q,p[0]);oval(a,b-1,r-1,q-1,p[j+1])
  oval(a-1,b-3,r-2,q-3,p[j+2])
  oval(a-2,b-5,r-4,q-5,p[j+3])
 }
 for(let i=0;i<15;i++){
  const row=i%4,col=Math.floor(i/4)
  const [a,b]=point((row-1.5)*(col?8:4)+3*f(3+i)-1,-43+8*col+f(i)*4)
  const light=col===0||f(i+11)>.651
  line(a-2,b,a,b+1,p[1],2);line(a,b+1,a+2,b,p[1],2)
  line(a-3,b-1,a,b+1,light?p[5]:p[3]);line(a,b+1,a+3,b-2,light?p[5]:p[3])
 }
 const buds=[[-11,-22],[10,-27],[2,-18],[-2,-31],[12,-19],[-8,-37],[5,-39]]
 const count=short?min(amount,3):amount
 for(let i=0;i<count;i++){
  const [u,v]=buds[(i+(fruit?id%2:2+id%3))%7],[a,b]=point(u*hand+f(i)*2-1,v+f(i+9)*3-2)
  if(fruit){
   const ready=i<ripe,ri=ready?3:2
   oval(a,b+1,ri+1,ri+1,ready?'#985025':'#4f722d')
   oval(a,b,ri,ri,ready?'#ff9127':'#99c826')
   oval(a,b-2,2,ri,ready?yellow:'#d2ea49')
   box(a-1,b-2,1,2,cream);box(a,b-ri-3,1,3,brown)
   line(a+1,b-ri-2,a+3,b-ri-3,'#116c48',2);box(a+2,b-ri-3,2,1,'#9bde44')
  }else{
   box(a-2,b,5,3,p[1]);box(a-1,b-2,3,5,pink?white:cream)
   box(a-2,b-1,5,3,pink?white:cream);box(a,b,2,1,pink?'#f7993b':'#e97a29')
   box(a,b-1,1,1,yellow)
  }
 }
}
function flower(x,y,f){box(x,y-3,1,4,green);box(x-2,y-1,2,1,'#469d50');box(x-1,y-6,3,5,f);box(x-2,y-5,5,3,f);box(x,y-4,1,1,'#d58040')}
function bush(x,y){shadow(x,y,14,4);for(let dx=-9;dx<=9;dx+=6){let dy=abs(dx)/3;oval(x+dx,y-6+dy,6,6,green);oval(x+dx,y-8+dy,6,5,'#4eaf55');oval(x+dx-1,y-10+dy,5,3,'#88d74c');box(x+dx-2,y-11+dy,3,1,'#c9f477')}}
function fence(x,y,n){for(let d of [4,10])edge(x,y-d,n*10,5,'#ffdf98','#a4623e');for(let j=0;j<=n;j++){edge(x+10*j-2,y-14,6,17,cream,brown);box(x+10*j,y-15,2,1,brown);box(x+10*j,y-7,1,1,wood)}}
function windows(x,y,w,h){edge(x,y,w,h,cream,brown,2);edge(x+3,y+3,w-6,h-6,'#76dbef','#4b7196');box(x+4,y+4,w-8,3,'#51a9cb');line(x+4,y+h-6,x+w-6,y+5,'#cdffff',2);box(x+round(w/2)-1,y+2,2,h-4,cream);box(x-2,y+h-1,w+4,3,brown);box(x-1,y+h-1,w+2,1,'#ffbd70')}
function gate(x,y){
 edge(x-10,y-26,21,27,'#ffe4a0',brown,2)
 edge(x-7,y-23,15,24,'#623c46',brown)
 box(x-6,y-4,13,4,'#ffb44c')
 swingPane(x,y,0)
 edge(x-13,y-1,27,5,'#ffd999',brown);edge(x-16,y+3,33,4,cream,brown)
}
// Five broad steps are enough for the hinge at the native sprite scale.
// The handle and glass both move with the free edge of the door.
function pairedPanes(x,y,left,right,col){
 box(x-10,y-21,21,20,'#572f4b');box(x-7,y-18,15,15,'#703946')
 box(x-3,y-17,7,1,'#ffc72f');box(x-6,y-13,13,2,'#ffd66a')
 for(let i=0;i<3;i++)box(x-9,y-6+2*i,19,2,i===1?'#cc6429':'#ffcd74')
 for(const s of [-1,1]){
  const angle=s<0?left:right
  const k=round(10*cos(angle)),l=round(3*sin(angle)),a=x+s*10
  shape(a,y-21,[[0,0],[-s*k,-l],[-s*k,20-l],[0,20]],brown)
  shape(a,y-20,[[0,0],[-s*(k-1),-l],[-s*(k-1),18-l],[0,18]],col)
  const p=a-s*k
  if(k>=5){
   edge(min(a,p)+1,y-19-round(l/2),k-2,8,'#85dee5','#ebab45')
   box(min(a,p)+2,y-17-round(l/2),1,3,white)
  }
  box(p+s-1,y-9-l,2,2,yellow)
 }
}
function swingPane(x,y,angle,paint='#b46b42'){
 const open=round(6*angle/1.31),w=13-open*2,a=x-6,v=y-22
 if(open){
  box(a,v,13,21,'#482f45');box(a,y-6,13,5,'#ea9441')
  box(a+2,v+2,9,14,'#71404a')
  box(a+3,v+6,6,1,'#ffc151');box(a+2,v+10,9,2,'#ffae42')
  box(a,y-5,13,1,'#ffc873')
 }
 const slant=-round(open*.72)
 shape(a,v,[[0,0],[w,slant],[w,21+slant],[0,21]],brown)
 if(w>1)shape(a,v,[[0,0],[w-1,slant],[w-1,20+slant],[0,20]],paint)
 if(w>=5){
  edge(a+1,v+1+round(slant/2),w-2,10,'#7cd7de',brown)
  if(w>=7)box(a+round(w*.5)-1,v+2+round(slant/2),1,8,cream)
  line(a+2,v+5,a+w-3,v+5+slant,cream)
  box(a+w-4,v+13+slant,2,2,yellow)
 }else box(a,v+13+slant,2,2,yellow)
}
function hut(x,y,post,roof){
 let w=post?49:41,a=post?['#364c72','#4462a2','#568ec8','#80ceeb']:['#873f39','#c44831','#f46a38','#ff994c'];
 if(roof)a[2]=roof;shadow(x+3,y+2,w+9,8);edge(x+w-25,y-78,13,34,wood,brown,2);edge(x+w-28,y-80,19,6,'#faba6b',brown);
 edge(x-w,y-48,w*2,49,post?'#ffc04d':'#ffe8af',brown,2);
 box(x-w+2,y-44,2*w-4,14,post?'#ef9440':'#ecc084');box(x-w+2,y-7,2*w-4,5,'#d49256');
 for(let d of [-1,1]){box(x+d*(w-5)-1,y-36,3,34,brown);windows(x+d*(w-19)-9,y-25,19,17)}
 for(let j=0;j<7;j++){let d=w-16+3*j,b=y-71+j*5;edge(x-d-1,b,d*2+2,9,a[2],a[0],2);box(x-d+1,b+5,2*d-2,2,a[1]);box(x-d+1,b+2,2*d-2,1,a[3]);for(let dx=-d+4;dx<d-1;dx+=9){box(x+dx,b+3,1,4,a[1]);box(x+dx+1,b+3,1,2,a[3])}}
 edge(x-w-6,y-37,w*2+12,5,a[1],a[0]);box(x-w-4,y-36,2*w+8,1,a[3]);
 gate(x,y);
 if(post){
 edge(x-16,y-65,33,33,cream,ink,2);box(x-14,y-63,29,28,'#ffd96d');
 for(let j=0;j<16;j++)box(x-3-j,y-80+j,7+2*j,3,ink);for(let j=1;j<15;j++)box(x-1-j,y-79+j,3+2*j,1,a[2])
 oval(x,y-51,12,12,ink);oval(x,y-51,10,10,white);for(let i=0;i<12;i++)box(x+8*sin(i*PI/6),y-51+8*cos(i*PI/6),1,1,ink);line(x,y-51,x,y-58,ink,2);line(x,y-51,x+5,y-49,ink,2);box(x,y-51,2,2,red);
 for(const h of [-1,1])for(let j=0;j<3;j++){
  const a=x+11*h,b=y-36+4*j,u=x+h*(30-5*j),v=y-43+j*7
  line(a-2,b-2,u-2,v-2,ink,6);line(a-1,b-1,u-1,v-1,white,4)
  line(a,b+1,u,v+1,'#a4d5ee')
 }
 edge(x-13,y-38,27,15,'#ffc24a',ink)
 edge(x-11,y-36,23,11,white,brown)
 for(const h of [-1,1])line(x+9*h,y-35,x,y-30,red,2)
 oval(x,y-30,2,2,red);box(x-1,y-31,2,1,pink)
 }else{
 for(let i=0;i<10;i++){let u=x-40+i*8;box(u,y-33,8,8,i%2?cream:red);oval(u+4,y-25,4,3,i%2?cream:'#d64a3a');box(u,y-33,8,2,i%2?white:'#ff8862')}
 for(let j of [-1,0,1]){
  const u=x+j*23,v=y-59-4*(1-abs(j))
  oval(u,v,8,8,brown);oval(u,v-1,7,7,cream)
  box(u,v-11,2,7,brown);oval(u,v-6,4,4,'#902846');oval(u,v-7,3,3,'#fa4540')
  box(u-2,v-8,2,1,cream);line(u+1,v-11,u+5,v-13,green,2)
 }
 oval(x,y-46,19,12,brown);oval(x,y-48,18,11,'#c96323');oval(x,y-49,17,10,'#ee8e2f')
 for(let j=-2;j<=2;j++)for(let i=0;i<4-abs(j);i++){
  const u=x+(i-(3-abs(j))*.5)*8
  oval(u,y-49+4*j,4,3,brown);oval(u,y-50+4*j,4,3,j>0?'#ffc544':'#ffdc68')
  box(u-2,y-52+4*j,3,1,cream)
 }
 for(let s of [-1,1])box(x+s*7-1,y-45,2,3,ink)
 box(x-2,y-42,5,1,brown)
 }
 for(let d of [-1,1]){let u=x+d*(w-18);edge(u-10,y-8,21,8,wood,brown);for(let i=-6;i<=6;i+=6)flower(u+i,y-6,i===0?'#ff7e72':white)}
}
function lighthouse(x,y){
 shadow(x,y+2,35,9);shape(x,y,[[-27,0],[-16,-77],[16,-77],[27,0]],ink);
 for(let i=1;i<76;i++){let w=25-Math.floor(i*.144),j=Math.floor((i-1)/16)%2;box(x-w,y-i,w*2,1,j?red:cream);box(x-w+3,y-i,5,1,j?'#ff8760':white);box(x+w-10,y-i,10,1,j?'#b43b39':'#e3b77d')}
 for(let i=0;i<4;i++)edge(x-26+i,y-1-i*25,52-i*2,3,i?'#cd6040':wood,ink)
 gate(x,y);windows(x-7,y-47,14,15);edge(x-15,y-94,30,23,'#ffcc48',ink,2);box(x-12,y-91,5,17,'#fff59b');box(x+7,y-91,4,18,'#eb8d2e');box(x-1,y-94,2,20,ink)
 for(let j=0;j<12;j++)box(x-2-j*1.5,y-106+j,5+3*j,3,ink);for(let j=1;j<11;j++)box(x-j*1.5,y-105+j,1+3*j,1,red)
 edge(x-21,y-95,43,4,'#ff9160',ink);edge(x-24,y-74,48,6,wood,ink);box(x-24,y-81,48,2,ink);for(let i=-23;i<25;i+=6)box(x+i,y-81,1,9,ink);box(x-1,y-112,3,7,ink);oval(x,y-112,3,3,yellow)
}
function garland(x,y,u,v){let prev=[x,y];for(let i=1;i<=14;i++){let a=round(x+(u-x)*i/14),b=round(y+(v-y)*i/14+sin(PI*i/14)*13);line(...prev,a,b,ink);if(i<14)shape(a,b+1,[[-4,0],[5,0],[1,9]],['#f45639',yellow,'#3379be',cream][i%4]);prev=[a,b]}}
function boat(x,y){oval(x,y+1,29,4,'#148ba3');shape(x,y,[[-29,-9],[27,-9],[19,0],[-18,0]],ink);shape(x,y,[[-26,-8],[25,-8],[18,-2],[-18,-2]],red);box(x-26,y-8,51,2,white);edge(x-5,y-41,3,33,wood,brown);shape(x,y,[[-7,-38],[-7,-12],[-24,-12]],cream);shape(x,y,[[-1,-39],[21,-12],[-1,-12]],white);shape(x,y,[[-1,-32],[-1,-26],[9,-26],[4,-32]],'#4196d4');shape(x,y,[[-5,-41],[-19,-38],[-5,-35]],yellow)}
function shell(x,y){shadow(x,y,12,3);for(let j=-2;j<=2;j++){let a=x+j*4,b=y-7+abs(j)*2;oval(a,b,3,5,'#af5c65');oval(a,b,2,4,'#ff9685');box(a-1,b-3,2,3,'#ffe7cc')}edge(x-5,y-1,11,4,'#ffbd91','#b56361')}
function lamp(x,y){shadow(x,y,7,2);edge(x-2,y-26,5,27,wood,brown);edge(x-5,y-30,11,12,'#ffe689',ink,2);box(x-2,y-28,3,7,white);box(x-7,y-31,15,3,ink);edge(x-4,y-34,9,4,'#3776a9',ink)}
function table(x,y,filled){shadow(x,y+1,24,4);for(let i of [-14,14])edge(x+i-2,y-11,4,12,wood,brown);edge(x-22,y-14,45,10,'#fff5cd',brown);for(let i=0;i<11;i++)for(let j=0;j<2;j++)if((i+j)%2===0)box(x-21+i*4,y-13+j*4,3,4,'#f57765');
 if(filled){for(let j=0;j<5;j++){let a=x-16+j%5*8,b=y-15-Math.floor(j/5)*6;oval(a,b,4,3,brown);oval(a,b-1,3,2,'#ffb83f');box(a-1,b-2,2,1,cream)}}}
function postbox(x,y){shadow(x,y,10,3);edge(x-3,y-17,7,17,brown,ink);edge(x-9,y-29,18,20,red,ink);edge(x-10,y-30,20,5,'#fa7442',ink);box(x-6,y-22,12,3,ink);box(x-4,y-17,8,5,cream);edge(x-6,y-3,12,3,yellow,ink);box(x-8,y-11,16,1,yellow);box(x+9,y-33,2,13,yellow);edge(x+9,y-34,8,6,red,ink)}
// Use the same unmirrored 8 x 8 master for every garment, model and kite.
function swatch(p,x,y,size=1){
 if(p)p.forEach((color,i)=>{if(color)box(x+(i%8)*size,y+(i>>3)*size,size,size,color)})
}
// A few stitches are enough to show each cut on the 15-pixel-wide chest.
function pixelCoat({cut,base,dark,trim,accent}){
 box(-7,-6,15,1,dark)
 if(cut==='apron'){
  for(const i of [-1,1])line(i*5,-14,i*3,-10,cream,2)
  box(-5,-11,11,6,cream);box(-3,-9,7,3,base);box(-3,-9,7,1,accent)
  box(-1,-8,3,1,trim)
 }else if(cut==='armor'){
  for(const i of [-1,1]){
   edge(i*7-3,-14,7,5,dark);box(i*7-2,-13,5,1,trim)
   line(0,-8,i*5,-11,dark,2);line(0,-8,i*5,-11,accent)
  }
  oval(0,-11,2,2,dark);shine(0,-11);box(0,-11,1,1,trim)
 }else if(cut==='parka'){
  box(0,-10,1,5,dark)
  for(let j=-2;j<=2;j++)oval(j*3,-12,2,2,trim)
  box(-1,-11,3,2,accent)
  for(const i of [-1,1])box(i*4-2,-8,4,1,dark)
 }else if(cut==='bow'){
  box(-5,-13,11,2,cream);box(0,-10,1,5,trim)
  for(const i of [-1,1]){
   line(i,-11,i*3,-8,dark,2);oval(i*3,-11,2,2,accent)
  }
  oval(0,-11,1,1,trim)
 }else if(cut==='stripe'){
  for(let j=0;j<2;j++)box(-7,-12+j*4,15,2,j?dark:trim)
  box(3,-12,3,3,accent);box(4,-12,1,2,white)
 }else if(cut==='cape'){
  for(const i of [-1,1]){
   line(i*6-2,-13,i*8-2,-8,dark,4);line(i*6,-12,i*8,-7,trim)
  }
  box(-8,-13,17,3,dark);box(-8,-11,17,1,trim)
  oval(0,-11,2,2,accent);shine(0,-11)
 }else if(cut==='robe'){
  line(-6,-14,3,-8,dark,2);line(5,-14,-4,-8,trim,2)
  box(-7,-8,15,2,dark);box(-2,-8,5,2,accent);box(-1,-8,3,1,trim)
 }else if(cut==='vest'){
  box(-2,-14,5,9,trim)
  for(const i of [-1,1]){
   line(i*5,-14,i*2,-10,dark,2)
   box(i*5-1,-9,3,3,dark);box(i*5-1,-9,3,1,accent)
  }
 }else{
  box(-1,-14,3,9,dark);box(0,-13,1,8,trim)
  for(const i of [-1,1]){
   line(i*5-1,-13,i*2-1,-11,accent,2)
   box(i*4-1,-8,3,1,trim)
  }
 }
}
function pixelShoes({shoe,boot,dark,trim,accent},x,y,i){
 if(shoe==='flats'){
  box(x-2,y+3,5,1,trim);box(x+i,y+3,2,2,accent)
  box(x-i-1,y+4,2,1,boot)
 }else if(shoe==='runners'){
  line(x-i*2,y+4,x+i*2,y+3,trim);box(x+i*2,y+4,1,1,white)
 }else{
  edge(x-3,y,7,6,boot)
  box(x-2,y+2,5,1,shoe==='high'?dark:trim)
  if(shoe==='high')box(x-1,y+3,3,1,trim)
  else box(x+i,y+3,2,1,accent)
 }
 box(x-2,y+5,5,1,shoe==='boots'?dark:cream)
}
// Wing straps and fins go behind the arms. The other packs peek around
// one side so their emblems stay visible from the front.
function pixelWings({pack,bag,dark,trim,accent},profile){
 if(profile){
  if(['petals','wings','fins'].includes(pack)){
   const u=-profile*10
   if(pack==='petals'){
    for(const [x,y] of [[-3,0],[3,0],[0,-4],[0,4]]){
     oval(u+x,-9+y,3,3,dark);oval(u+x,-9+y,2,2,bag)
    }
    oval(u,-9,2,2,trim)
   }else{
    edge(u-3,-16,7,13,dark)
    for(let j=0;j<4;j++)line(u+profile-1,-13+2*j,u-3*profile-1,-17+3*j,j%2?accent:trim,2)
   }
  }
  return
 }
 for(const i of [-1,1]){
  if(pack==='wings'){
   for(let j=0;j<3;j++){
    const x=i*(20-j*2),y=-18+j*5
    line(i*9-2,-10-2+j,x-2,y-2,ink,5)
    line(i*9-1,-10-1+j,x-1,y-1,j===1?trim:bag,3)
    line(i*13,-10+j,x,y,j===1?white:trim)
   }
  }else if(pack==='fins'){
   shape(0,0,[[i*7,-8],[i*19,-16],[i*17,-8],[i*19,-4],[i*8,-5]],ink)
   shape(0,0,[[i*8,-8],[i*18,-14],[i*16,-8],[i*17,-5],[i*8,-6]],bag)
   line(i*10,-8,i*16,-11,trim);line(i*10,-8,i*16,-6,accent)
  }else if(pack==='petals'){
   const x=i*15
   for(const [u,v] of [[-2,0],[2,0],[0,-3],[0,3]]){
    oval(x+u,-11+v,3,3,dark);oval(x+u,-11+v,2,2,bag)
   }
   oval(x,-11,2,2,trim);box(x-1,-12,2,2,white)
  }
 }
}
function classicBag(bag,u){
   edge(u-4,-12,9,9,bag.bag)
   if(bag.key==='sail'){oval(u,-8,3,3,cream);oval(u,-8,2,2,red);box(u,-8,1,1,ink)}
   if(bag.key==='duck'){box(u-2,-9,1,1,ink);box(u+2,-9,1,1,ink);box(u-1,-8,3,2,'#ff7724')}
   if(bag.key==='bloom'){box(u-3,-11,7,3,red);for(let i=-2;i<=2;i+=2)box(u+i,-11,1,3,white)}
   if(bag.key==='night'){oval(u,-8,3,3,yellow);oval(u+1,-9,2,2,bag.bag)}
   if(bag.key==='pilot'){box(u-4,-9,9,2,cream);box(u-1,-10,3,4,yellow)}
   if(bag.key==='fair'){for(let i=-1;i<=1;i++)line(u,-6,u+i*3,-11,'#ffb4bf');oval(u,-6,1,1,white)}
}
function pixelPack({pack,bag,dark,trim,accent},u){
 if(pack==='rocket'){
  for(const x of [u-2,u+2]){
   oval(x,-12,2,3,ink);edge(x-2,-13,5,10,bag)
   box(x,-14,1,2,bag);box(x-1,-11,3,2,trim)
   box(x-1,-6,3,2,dark);box(x,-4,1,2,accent)
  }
 }else if(pack==='drum'){
  oval(u,-8,5,5,ink);oval(u,-8,4,4,bag);oval(u,-8,3,3,trim)
  oval(u,-8,2,2,accent);box(u-1,-9,2,1,white)
 }else if(pack==='kite'){
  for(let j=-5;j<=5;j++){
   const r=5-abs(j)
   box(u-r,-9+j,2*r+1,1,ink)
   if(r>1){box(u-r+1,-9+j,r-1,1,j<0?bag:trim);box(u+1,-9+j,r-1,1,j<0?trim:accent)}
  }
  box(u-1,-4,3,2,accent)
 }else if(pack==='picnic'){
  oval(u,-10,4,4,ink);oval(u,-10,3,3,bag)
  edge(u-5,-11,11,8,bag);box(u-4,-10,9,3,trim)
  for(let j=-3;j<=3;j+=2)box(u+j,-10,1,3,accent)
  box(u-3,-6,7,1,dark)
 }else if(pack==='roll'){
  edge(u-4,-12,9,9,bag);edge(u-5,-14,11,5,trim)
  for(const x of [u-2,u+2])box(x,-13,1,9,dark)
  box(u-3,-8,7,2,accent)
 }else if(pack==='satchel'){
  edge(u-4,-12,9,9,bag);box(u-3,-11,7,3,trim)
  box(u-1,-9,3,3,dark);box(u,-8,1,1,accent)
 }
}
// Hand-drawn backs, ears and faces for the ten quiet-room residents.
// Input is the same timed pose as the jointed character.
const tinyCharms=new Map()
function pixelPennant(motion,sway){
 if(look.charm&&!motion.seated){
  const p=look.charm,id=p.i+p.code
  if(!tinyCharms.has(id))tinyCharms.set(id,pixelCharm(p))
  const u=round(21+sin(motion.stride||0)*(motion.walk||0)*2),v=-17+round(sway*.52)
  line(5,-10,15,v-1,brown,2);line(15,v-1,u,v-1,yellow,2)
  c.save();c.imageSmoothingEnabled=false
  c.drawImage(tinyCharms.get(id),u-8,v-2,17,17)
  c.restore()
 }
 if(look.pennant&&!motion.seated){
  const v=-19+sway,p=look.pennant
  line(-4,-11,-21,v,brown)
  for(let u of [-1,1]){
   line(-21,v+3,-21+2*u,v+8,p.accent,2)
   box(-21+2*u,v+8,2,1,yellow)
  }
  edge(-26,v-5,12,12,p.gold?yellow:cream)
  swatch(p.pixels,-24,v-3)
 }
}
function pixelArm(f,s){
 if(!f)return 0
 const {pop=0,dream=0,dance=0,beat=0,sing=0,sway=0}=f
 return pop+.55*dream+dance*(.62+.39*s*beat)+sing*(.35+.22*s*sway)
}
function tinyVisitor(x,y,n,t,m){
 const [fur,dark,mark,coat,trim]=hideaways[n].colors
 const {stride=0,walk=0,wave=0,cheer=0,jump=0,gesture=0,sweep=0}=m
 const mood=m.feel,act=islanderMood(n,t,m,t===0)
 const sway=round(1.31*sin(3*t+n)+5*act.tail),step=sin(stride)*walk+(mood?.shift||0)*11,hop=round(6*jump)
 const bob=round(4*act.charm),ear=round(8*act.ears),fan=round(7*act.flutter)
 const blink=mood?.squint>.55||t>0&&(t+n*.32)%3.93<.139,smile=jump>.3||mood?.grin>.72
 const ring=(x,y,w,h,f,b=ink)=>{oval(x,y,w+1,h+1,b);oval(x,y,w,h,f)}
 const hands=[5,6,7].includes(n)?dark:n===8?trim:fur
 const cheek='#ff8f91',eye='#361a32',mint='#7bffea'
 const bloom=(u,v,f)=>{
  oval(u,v,4,2,f);oval(u,v,2,4,f)
  box(u-1,v-1,3,3,yellow);box(u-1,v-1,1,1,cream)
 }
 c.save();c.translate(round(x),round(y))
 if(!m.seated)shadow(0,0,11-round(2*jump),3)
 c.translate(0,-hop)
 if(look.courier)pixelPennant(m,sway)
 for(let s of [-1,1]){
  const v=m.seated?-2:round(min(0,step*s*4)),u=s*(m.seated?6:4)
  edge(u-3,v-8,7,9,hands)
  edge(u-3,v-4,7,5,[3,4,7].includes(n)?coat:hands)
  box(u-2,v-1,5,1,cream);box(u-1,v-3,2,1,trim)
 }
 const trunk=round(2*step+7*(mood?.tilt||0)),rise=round(3*(mood?.dip||0))+(t&&sin(2.8*t)>.61?-1:0)
 c.translate(trunk,rise)
 if(n===1){
  line(-6,-7,-12,-9,ink,4)
  for(let s of [-1,1])ring(-13,-8+3*s+sway,5,2,mark)
 }
 if(n===2||n===5){
  for(let j=0;j<=9;j++){
   const u=-6-round(10*sin(j*.183)),v=-9-round(j*j*.15)+sway
   if(n===5)line(u,v,u+1,v+3,dark,2)
   else oval(u,v,3,3,j<3?dark:j<7?mark:fur)
  }
  if(n===5)ring(-16,-20+sway,2,3,dark)
 }
 if(n===3){ring(-12,-9+sway,7,3,mark);oval(-11,-9+sway,6,2,fur)}
 if(n===4){
  ring(-14,-12+sway,8,9,fur)
  ring(-15,-13+sway,5,6,mark,dark)
  oval(-12,-11+sway,4,5,fur)
  box(-20,-15+sway,4,2,cream)
 }
 if(n===7){
  line(-4,-7,-13,-12+sway,dark,2)
  ring(-15,-12+sway,2,2,trim);box(-16,-13+sway,1,1,cream)
 }
 if(n===8||n===9)for(let s of [-1,1]){
  for(let j=0;j<=3;j++){
   const v=-19+3*j+sway-fan,u=s*(18-j)
   line(5*s,v,u,v+j-2,dark,5);line(6*s,v+1,u,v+j-1,n===8?mark:trim,2)
  }
  box(18*s,-20+sway-fan,3,3,yellow)
 }
 edge(-8,-18,17,14,coat)
 box(-7,-7,15,2,trim);box(-7,-8,15,1,cream)
 if(n===0||n===3||n===5||n===6){
  edge(-5,-16,11,9,cream)
  for(let s of [-1,1])box(s*4,-15,2,2,trim)
  if(n===0)edge(-4,-11,9,4,trim,dark)
  else if(n===5)bloom(0,-11,trim)
  else {
   line(-2,-10,2,-14,n===6?green:coat,2)
   for(let s of [-1,1])oval(s*2,-11-s,2,1,n===6?mark:'#66cede')
  }
 }else if(n===7){
  edge(-5,-15,11,7,dark)
  for(let i=-2;i<=2;i++){
   const height=2+abs(i)+round(act.voice*2.41*sin(t*8.04+(i+2)*1.873))
   box(2*i,-9-height,1,height,i%2?mint:trim)
  }
 }else{
  for(let s of [-1,1]){
   line(5*s,-16,0,-12,white,2)
   box(4*s,-10,2,2,trim)
  }
  if(n===1){box(-7,-17,15,3,trim);box(4,-15,3,7,trim)}
  if(n===4){line(5,-16,-5,-9,dark,2);edge(-6,-12,6,5,brown);box(-4,-11,2,1,trim)}
  else ring(n===2?bob:0,-13,2,2,trim)
 }
 if(look.courier){
  line(-5,-17,4,-10,'#e89533',2)
  const patch=look.wearPatch||look.wear?.patch
  if(patch){
   edge(-5,-16,10,10,'#286ca6')
   swatch(patch,-4,-15)
  }else{
   edge(0,-14,9,7,'#286ca6')
   box(1,-13,7,4,cream)
   line(1,-13,4,-11,red);line(7,-13,4,-11,red);box(4,-11,1,1,yellow)
  }
 }
 for(let s of [-1,1]){
  const up=max(cheer,gesture*.5,s===(m.waveSide||1)?wave:0,pixelArm(mood,s)),nest=mood?.cradle||0
  const base=-9-round(up*14+s*3*step+nest*3+act.paws*6*(s<0&&n===6?.27:1))
  const u=(11+round(up*(6+2*sweep)-8*nest))*s-1
  if(m.tea)continue
  line(7*s-1,-16,u,base,ink,5)
  line(7*s,-15,u+1,base+1,coat,3)
  ring(u+2,base+1,3,3,hands)
  box(u+1,base,2,2,n===7?trim:cheek)
 }
 const glance=round(4*(mood?.tilt||0)+act.turn*6+act.tilt*8),tilt=-28+round(4*(mood?.bow||0)+act.nod*7)
 c.translate(glance,tilt)
 if(n===0){
  for(let j=0;j<16;j++){
   const u=j*PI/8
   const x=round(sin(u)*14),y=round(cos(u)*13)
   const dx=round(4*cos(u)),dy=-round(4*sin(u))
   shape(x,y,[[-dx,-dy],[round(5*sin(u)),round(5*cos(u))],[dx,dy],[round(-4*sin(u)),round(-4*cos(u))]],j%2?brown:dark)
  }
 }
 if(n===3)for(let s of [-1,1])for(let j=-1;j<=1;j++){
  const v=j*6-3+sway-ear,u=(20-abs(j)*2)*s
  line(9*s,-1,u,v,dark,3);ring(u,v-1,3,2,mark,dark)
  box(u-1,v-2,2,1,cream)
 }
 for(let s of [-1,1]){
  if(n===0||n===6){
   ring(11*s,-8+ear,4,4,n===6?dark:fur)
   oval(11*s,-7+ear,3,2,n===6?'#775564':cheek)
  }else if([2,4,8].includes(n)){
   const twitch=round(8*(act.ears+(s===1?act.flick:0)))
   shape(0,0,[[5*s,-10],[(13-twitch)*s,-17-twitch],[15*s,-3],[6*s,0]],ink)
   shape(0,0,[[6*s,-9],[(12-twitch)*s,-15-twitch],[14*s,-3]],n===2&&s>0?dark:fur)
   shape(0,0,[[8*s,-8],[(12-twitch)*s,-13-twitch],[13*s,-4]],n===8?mark:cheek)
  }else if(n===5||n===9){
   shape(0,0,[[5*s,-8],[11*s,-17],[10*s,-5]],ink)
   shape(0,0,[[7*s,-9],[10*s,-14],[10*s,-6]],yellow)
   if(n===5)ring(s*14,-5+ear+round(s*8*act.flick),5,3,s<0?dark:mark)
   else for(let j=0;j<3;j++)oval(s*14,j*3-5,4,2,j%2?mark:dark)
  }
 }
 ring(0,0,14,12,fur)
 oval(0,6,12,5,n===0?mark:fur)
 if(n===1){
  oval(0,-10,13,5,coat)
  edge(-14,-11,29,5,'#b9a6ff',dark)
  for(let j=-12;j<=12;j+=3)box(j,-10,1,3,coat)
  ring(-bob,-15,3,2,white)
  box(5,-11,4,4,trim)
 }
 if(n===0)bloom(9-bob,-8,white)
 if(n===2){
  oval(-7,-6,6,4,mark)
  for(let s of [-1,1])oval(8+s*3,-9,3,2,red)
  box(7,-10,3,3,yellow)
 }
 if(n===3)for(let j=-1;j<=1;j++)oval(j*3,-8+abs(j),2,2,mark)
 if(n===4){
  for(let s of [-1,1])oval(s*6,5,7,4,mark)
  ring(0,-10,12,4,coat);edge(-11,-10,23,5,dark)
  box(-9,-9,19,1,trim);box(-2,-12,5,5,yellow);box(0,-11,1,3,coat)
 }
 if(n===5){oval(-7,-2,6,6,dark);bloom(8,-9,trim)}
 if(n===6)for(let s of [-1,1])oval(s*10,-9,3,1,mark)
 if(n===7){
  oval(0,0,13,9,dark);line(2,-10,5-2*bob,-15,ink,2);ring(5-2*bob,-15,2,2,trim)
  for(let s of [-1,1]){ring(s*14,-2,3,6,mark);box(s*14-2,-1,4,2,trim)}
 }
 if(n===9)for(let j=-1;j<=1;j++)box(j*5-1,-8,3,3,mark)
 for(let s of [-1,1]){
  const u=6*s
  if(n===6)oval(u,0,4,5,dark)
  if(n===8){ring(u,0,6,6,trim,dark);oval(u,0,5,5,cream)}
  if(blink)box(u-2,0,5,1,eye)
  else if(smile){line(u-2,1,u,-1,eye);line(u,-1,u+2,1,eye)}
  else if(n===7){box(u-1,-3,3,6,mint);box(u-1,-2,1,3,white)}
  else{
   oval(u,0,2,3,eye);box(u-1,-2,2,2,white);box(u+1,1,1,1,cream)
   box(u-1,2,2,1,n===3||n===9?'#2ca5d1':'#ad6343')
  }
  if(n!==8)box(s*10-1,3,3,2,n===7?trim:cheek)
  if(n===1||n===2)for(let j=0;j<2;j++)line(8*s,5+j,16*s,4+3*j,ink)
 }
 if(n===8)shape(0,0,[[-2,3],[3,3],[0,8]],trim)
 else{
  if(n===9||n===5){oval(0,5,6,3,mark);box(-3,4,1,1,dark);box(3,4,1,1,dark)}
  else if(n!==3&&n!==7){oval(0,5,5,3,cream);oval(0,3,2,1,n===2?cheek:eye)}
  const u=n===9||n===5?6:5,p=n===7?trim:eye
  if(mood?.voice>.57){oval(0,u+1,2,3,p);box(-1,u+2,3,1,cheek)}
  else if(n===7||n===1||n===2||n===5){line(-3,u,-1,u+1,p);line(-1,u+1,0,u,p);line(0,u,1,u+1,p);line(1,u+1,3,u,p)}
  else {oval(0,u+1,2,2,p);box(-1,u+2,3,1,cheek)}
 }
 c.restore()
 if(m.seated||m.boarding!=null)return {x:round(x)+trunk+glance,y:round(y)-hop+rise+tilt}
}
// Embroidered hair silhouettes, attached behind the cheeks. A side view
// shifts the fringe and cheek paint together. Back views show the hair band.
function salonBack(cut,h,sway,view){
 const bright='#ffffff48',low='#320b2444'
 for(const s of [-1,1]){
  const x=s*(view%2?11:12)
  if(cut===1||cut===7){
   oval(x,-21,4,9,ink);oval(x,-21,3,8,h);box(x-2,-24,3,1,bright)
   if(cut===7)for(let j=0;j<3;j++){
    const u=x+s*(j===1?1:3),v=-22+4*j
    oval(u,v,4,4,ink);oval(u,v,3,3,h);box(u-1,v-2,2,1,bright);box(u-1,v+2,3,1,low)
   }
  }else if(cut===2||cut===8){
   const u=s*(cut===2?12:14),v=cut===2?-29:-27
   oval(u,v,5,5,ink);oval(u,v,4,4,h)
   if(cut===8){
    for(let i=0;i<7;i++)oval(u+round(4*sin(i*2*PI/7)),v+round(4*cos(i*2*PI/7)),3,3,ink)
    for(let i=0;i<7;i++)oval(u+round(4*sin(i*2*PI/7)),v+round(4*cos(i*2*PI/7)),2,2,h)
    oval(u,v,4,4,h);box(u-3,v+2,4,1,low)
   }
   box(u-1,v-3,3,1,bright);box(u+2,v-2,1,1,bright)
  }else if(cut===4){
   oval(x+s,-19+sway,4,7,ink);oval(x+s,-19+sway,3,6,h)
   box(x-2,-24+sway,5,2,red);box(x-1,-23+sway,2,1,yellow);box(x,-20+sway,2,1,bright)
  }else if(cut===6){
   for(let j=0;j<4;j++){
    const u=x+s*(1+j%2)+sway*j*.24,v=-22+3*j
    oval(u,v,3,3,ink);oval(u,v-1,2,3,h);box(u-1,v-2,2,1,bright)
   }
   const u=x+s*2+sway
   oval(u,-10,2,2,ink);oval(u,-10,1,1,h)
   box(u-2,-13,5,2,'#fd466b');box(u,-13,1,2,yellow)
  }else if(cut===3){
   for(let i=0;i<3;i++){
    oval(x,-26+i*4,3,3,ink);oval(x,-26+i*4,2,2,h)
    box(x-1,-27+i*4,2,1,bright)
   }
  }
 }
 if(cut===10&&view!==2){
  const dir=view===1?-1:1
  for(let j=0;j<4;j++){
   const u=(11+j*2)*dir+sway*j*.24,v=-24+3*j
   oval(u,v,6-j,5-j,ink);oval(u,v-1,5-j,4-j,h);box(u,v-2,2,1,bright)
  }
  edge(dir*11-3,-26,7,4,'#ff536c')
  box(dir*11,-25,2,2,yellow)
 }
}
function salonPin(index,x){
 if(!index)return
 const p=['','..w../.www./wwgww/.www./..w..','..g../.ggg./ggwgg/.ggg./.g.g.','...../pp.pp/pwgpp/pp.pp/.....','...ll/..ll./.gggg/gwggg/gggg.','.p.p./pwppp/ppppp/.ppp./..p..']
 const colours={g:yellow,w:white,p:'#f43a69',l:'#6eca42'}
 p[index].split('/').forEach((v,j)=>{
  for(let i=0;i<5;i++)if(v[i]!=='.')box(x+i-2,-27+j,1,1,colours[v[i]])
 })
}
function salonRims(a,skin){
 const f=a.rims||0,[,,dye,lens]=salon.frames[f]
 box(-5,-22,11,1,dye)
 for(let s of [-1,1]){
  const x=s*5
  if(f===3)edge(x-4,-25,9,7,skin,dye)
  else if(f===2){oval(x,-22,4,3,dye);oval(x,-22,3,2,lens)}
  else{
   oval(x,-22,4,4,dye);oval(x,-22,3,3,skin)
   if(f===1){line(x,-26,s*10,-26,dye,2);line(s*9,-26,s*8,-21,dye);box(s*9,-25,1,1,yellow)}
   if(f===4){box(x-2,-26,5,1,dye);box(x-2,-18,5,1,dye);box(x+s*4,-25,1,2,dye);box(x+s*4,-20,1,2,dye)}
   if(f===5){box(x-2,-27,5,1,dye);box(x,-27,1,2,yellow)}
  }
  box(x-3,-23,1,2,'#ffffff98')
 }
}
function salonMouth(n){
 const pink='#f77787',pen='#502439'
 if(n===1){box(-1,-17,3,1,pen);box(-2,-18,1,1,pen);box(2,-18,1,1,pen)}
 else if(n===3){
  for(let s of [-1,1]){box(s*2,-18,1,1,pen);box(s,-17,1,1,pen)}
  box(0,-18,1,1,pen)
 }else if(n===5){oval(0,-17,1,1,pen);box(0,-16,1,1,pink)}
 else{
  box(-2,-18,5,2,pen);box(-1,-16,3,1,pen)
  if(n===2){box(-1,-18,1,1,white);box(1,-18,1,1,white)}
  if(n===4)box(-2,-18,5,1,white)
  box(-1,-16,3,1,pink);box(0,-16,1,1,'#ffbd97')
 }
}

function portrait(x,y,k,a,motion={},facing=1){
 if(!k&&Number.isInteger(look.little))return tinyVisitor(x,y,look.little,a,motion)
 const av=look.avatar||{}, wear=k===0?look.wear:k===1?look.displays?.[0]:null
 const hood=!k&&skinCatalog[av.costume||look.baseSuit]
 const [cap,top,legs,shoe,bag]=!k&&look.items||[]
 const skin=[av.skin||'#ffd295','#fff5df','#f78b42','#ce854f','#aa704e','#97cb86','#da633b'][k]
 const paw=k===2?'#873f26':k===6?'#753941':skin
 const shirt=wear?.color||[look.jacket||av.shirt||'#3b81c7',look.pip||'#429ab6','#ffebc6','#ffbd3f','#8cb43f','#387e85','#98649d'][k]
 const hair=av.hair||'#733e30',hat=av.hat||'#f15a3e',haircut=av.hairStyle||0
 const {stride=0,walk=0,wave=0,sweep=0,wrist=0,cheer=0,jump=0,dip=0,turn=0,gesture=0}=motion
 const mood=motion.feel,hand=mood?.tool,nest=hand?.hold||mood?.cradle||0
 const yaw=motion.yaw,rotating=!k&&Number.isFinite(yaw)&&!motion.seated
 const view=!k&&(rotating?(cos(yaw)<-.76?2:sin(yaw)>.54?1:sin(yaw)<-.54?3:0):av.studioTurn||0)
 const rear=view===2,sideView=view===1?1:view===3?-1:0
 if(rotating||sideView)facing=sideView
 const run=motion.pace&&motion.unit&&walk&&!motion.seated&&!mood?.dance?strideFrame(stride,motion.pace,motion.unit):null
 const phase=run?run.centre+PI:stride
 const step=sin(phase)*walk+11*(mood?.shift||0),rise=round(jump*7+2.2*(run?.air||0)*walk),swing=cos(phase)*walk
 const work=k&&k===motion.role?tradeGesture(motion):null
 const classic=!k&&!hood&&!wear&&!top&&!look.duty&&!look.propSet
 const collar=motion.seated||motion.boarding?0:k||classic?3:0
 const blink=mood?.squint>.6||a>0&&(a+k*.61+(motion.seated ? .83 : 0))%3.6<.12,lifts=work?.smile||max(wave,cheer,work?0:gesture,mood?.grin||0)>.61
 const sway=round(sin(a*3.2+k)*1.4+2*step+2*gesture)
 const grab=motion.reach||0,fold=motion.fold||0
 const nod=round(2*dip+3*grab-1.6*abs(step)-(a&&sin(a*2.8+k)>.63?1:0))
 c.save();c.translate(round(x),round(y))
 if(!motion.seated&&!motion.boarding)shadow(0,0,12-3*jump,3)
 c.translate(0,-rise)
 // Tails, shell, satchel strap, rain boots.
 if(k===2||k===4||k===6){
  const fox=k===2,tail=k===6
  for(const rim of [1,0])for(let j=0;j<6;j++){
   let u=-7-j*2,v=-7-round(j*j*.31)-sway,r=k===4?3:tail?4:5
   const col=rim?ink:fox&&j>3?cream:tail?(j%2?'#94352e':'#fb8c39'):skin
   oval(u,v,r+rim,r+rim,col)
   if(!rim&&tail)line(u-2,v+3,u+3,v,col==='#94352e'?'#da582a':'#87312e',2)
   if(!rim&&j===5&&fox){
    shape(u,v,[[-4,-1],[-3,-8],[3,-4],[4,0]],ink)
    shape(u,v,[[-3,0],[-2,-6],[2,-3],[3,0]],cream)
    box(u-2,v-4,2,2,white);box(u+2,v,2,1,'#ffd495')
   }
  }
 }
 if(k===5){oval(-7,-11,7,9,ink);oval(-7,-11,6,8,brown);for(let i=-1;i<=1;i++)oval(-11,-11+i*4,2,2,wood)}
 for(let i of [-1,1]){
  const foot=run&&(i===1?run.right:run.left)
  const lift=foot?foot.clearance*walk*4:max(0,swing*i)
  const depth=foot?round(cos(yaw||0)*3*foot.z*walk):0
  const y=-6-round(3*lift+(i===1?2:0)*jump)+(motion.seated?2:0)+depth
  c.save()
  if(motion.seated)line(i*4-2,-7,i*7-2,-5,ink,5)
  const shift=foot?round(sin(yaw||0)*12*foot.z*walk):round(facing*3*i*step)
  c.translate(shift+round(i*jump)+(motion.seated?3*i:0),0)
  edge(i*4-3,y-2,7,6,k?skin:av.pants||'#47538a')
  if(classic&&!legs){
   box(i*4-2,y,5,3,'#bb763d');box(i*4-2,y+1,5,1,'#f7c170')
   box(i*4-1,y+2,3,1,cream)
  }
  edge(i*4-3,y+2,7,5,k===3?'#225563':k?paw:shoe?.boot||hood?.sole||'#e74435')
  if(legs)box(i*4-2,y,5,1,legs.trim)
  if(shoe?.theme)pixelShoes(shoe,i*4,y,i)
  else if(shoe){
   if(!['sail','bloom'].includes(shoe.key))edge(i*4-3,y,7,4,shoe.boot)
   box(i*4-2,y+5,5,1,cream);box(i*4-2,y+3,5,1,shoe.trim)
  }else box(i*4-2,y+4,2,1,k?cream:yellow)
  if(k){
   box(i*4-2,y+5,5,1,k===3?wood:'#74343764')
   for(let j of [-1,1])box(i*4+j,y+4,1,2,k===5?cream:k===3?'#124657':'#65183699')
  }else if(!shoe){
   box(i*4-2,y+5,5,1,cream);box(i*4-1,y+3,3,1,white)
   if(classic){box(i*4-2,y+4,2,1,'#ff8668');box(i*4+2,y+4,1,1,cream)}
  }
  c.restore()
 }
 const leanX=round(turn+step+9*(mood?.tilt||0)),leanY=nod+round(3*(mood?.dip||0))
 c.translate(leanX,leanY)
 if(!k)pixelPennant(motion,sway)
 if(bag?.theme)pixelWings(bag,sideView)
 edge(-8,-17-collar,17,(wear?.f===1?15:classic&&!legs?11:13)+collar,shirt,ink)
 if(legs?.theme){
  const {hem,pants,dark,trim}=legs
  if(hem==='pleat'){
   shape(0,-4,[[-7,-3],[8,-3],[11,2],[-10,2]],ink)
   box(-8,-6,17,3,pants);box(-8,-4,17,1,trim)
   for(let x=-6;x<=6;x+=3)box(x,-6,1,3,dark)
  }else if(hem==='puffs'){
   for(const x of [-4,4]){
    oval(x,-5,4,2,ink);oval(x,-5,3,1,pants);box(x-1,-6,1,2,trim)
   }
  }else{
   for(const x of [-4,4]){
    box(x-3,-5,7,1,pants);box(x-2,-4,5,1,hem==='shorts'?trim:pants)
   }
  }
 }else if(legs?.key==='bloom'){
  shape(0,-4,[[-7,-3],[7,-3],[10,2],[-10,2]],ink)
  box(-8,-6,17,4,legs.pants);box(-8,-4,17,1,legs.trim)
  for(let x=-6;x<=6;x+=3)box(x,-6,1,3,'#fc94ad')
 }
 if(wear?.f===2)for(let u of [-7,5])box(u,-14,3,5,cream)
 // Bent sleeves and a separately swinging hand keep the greeting readable
 // outside the head silhouette, even at the smallest zoom.
 // Choose the projected wrist. In a right profile the leading hand clears
 // the pack on the trailing side, and the rear view swaps the two arms.
 const grip=!k&&look.propSet&&!hand&&(rear||sideView===1)?1:-1
 let px=10*grip,py=-7
 for(let i of [-1,1]){
  if(motion.tea)continue
  const lift=work&&i<0?work.lift:0
  const hi=max((i===(motion.waveSide||1)||k===3?wave:0)+cheer,pixelArm(mood,i),hand?(i<0?hand.work:hand.other):0)
  const reach=gesture*(i===1?1:.25)+(i===1?grab+.6*fold:0)
  const elbow=round(i*(10+4*hi+2*reach+4*lift)-facing*i*step),ey=round(-10-5*hi-2*reach-3*lift)
  const u=round(i*(10+5*lift+6*hi+4*reach-2*sweep*hi-7*nest)-facing*3*i*step)
  const v=round(-7-.671*collar-10*lift-13*hi-4*nest+hi*wrist-abs(step)*2-5*reach+(motion.seated?2*(1-hi):0))
  for(let size of [6,4]){
   const dye=size===6?ink:wear?.f===2?cream:shirt
   line(i*7-size/2,-13-collar-size/2,elbow-size/2,ey-size/2,dye,size)
   line(elbow-size/2,ey-size/2,u-size/2,v-size/2,dye,size)
  }
  if(hood||top)box(elbow-2,ey-1,4,2,top?.trim||hood.trim)
  if(i===grip){px=u;py=v}
  if(motion.palm?.side===i){
   motion.palm.x=(round(x)+leanX+u+3*i)/60
   motion.palm.y=(round(y)-rise+leanY+v-1)/62
  }
  if(k||!top){
   line(elbow-1,ey-1,elbow+1,ey-1,cream,2)
   box(elbow,ey-2,1,2,k===4?green:red)
  }
  oval(u,v,3,3,ink);oval(u,v,2,2,paw)
  box(u-2,v+2,5,1,ink);box(u-1,v+1,3,1,'#7d28384a')
  if(k&&k!==3){box(u+i,v-1,1,1,'#ffffff55');box(u-i*2,v,1,1,'#ffe3ae')}
  if(hi>.5)box(u-i*2-1,v-3,2,3,skin)
 }
 if(!k){
  if(top?.theme){
   pixelCoat(top)
   const x=facing<0?-9:4
   // Keep the embroidered icon beside the bag, never over a custom draft.
   const patch=top.crest||clothPixels(top.id)
   for(let j=0;j<6;j++)for(let i=0;i<6;i++){
    box(x+i,-12+j,1,1,studioPalette[patch[9+i+j*8]])
   }
   box(x,-6,6,1,yellow)
  }
  else if(top){
   box(-7,-6,15,1,top.dark)
   if(top.key==='sail'||top.key==='bloom'){
    for(const i of [-1,1]){
     line(i*5,-14,0,-10,top.key==='sail'?top.dark:cream,2)
     box(i*2-1,-11,3,2,top.key==='sail'?red:top.dark)
    }
    box(0,-10,1,3,yellow)
   }else if(top.key==='night'){
    box(-9,-14,19,4,top.dark);box(-9,-11,19,1,top.trim);shine(0,-10)
   }else{
    line(0,-14,0,-6,top.dark)
    for(const i of [-1,1]){
     box(i*4-1,-10,3,3,top.dark);box(i*4-1,-10,3,1,top.trim)
     if(top.key==='fair')line(0,-12,i*4,-12,yellow)
    }
    for(let y=-12;y<-6;y+=2)box(0,y,1,1,top.trim)
   }
  }else if(!wear){
   const left=sideView<0||classic&&!sideView?1:-1
   box(-6,-14-collar,13,8+collar,'#2766a9');box(-1,-13-collar,3,7+collar,cream)
   for(let i of [-1,1]){
    line(i*6,-14-collar,i*2,-11-collar,'#85c9e9',2)
    line(i*2,-11-collar,i*2,-7,'#234779')
    box(i*6-1,-8,3,1,cream);box(i*4,-7,2,1,cream)
   }
   box(0,-11,1,1,brown);box(0,-8,1,1,wood)
   line(-6*left,-14-collar,6*left,-10,brown,3);line(-6*left,-14-collar,6*left,-10,yellow,2)
   for(let j=0;j<5;j++)box((-5+j*3)*left,-14-collar+round(j*(4+collar)/4),1,1,cream)
  }
  // The back of the pack is layered over the hair at the end, once.
  if(!rear){
   if(bag?.theme)pixelPack(bag,facing<0?12:-12)
   else if(bag)classicBag(bag,facing<0?10:-11)
   else if(look.basePack?.patch||sideView&&wear?.patch){
    const back=look.basePack||wear
    const side=sideView<0?6:-15
    edge(side,-12,10,10,back.color)
    swatch(back.patch,side+1,-11)
   }else if(!top){
    const side=sideView<0||classic&&!sideView?6:-13
    edge(side,-12,9,8,'#e58028',brown)
    box(side+1,-12,7,4,'#ffb32d');box(side+1,-9,7,1,'#ffdd77')
    for(let i of [1,7])box(side+i,-11,1,1,cream)
    box(side+3,-9,3,3,brown);box(side+4,-8,1,1,yellow)
    box(side+1,-6,2,1,'#ffc049')
   }
  }
 }else if(k===1&&!wear){
  box(-6,-14,13,6,cream);for(let i of [-5,4])box(i,-14,2,8,blue)
  box(-5,-11,11,6,blue);box(-3,-13,6,4,white);box(0,-12,5,3,cream)
  line(-3,-13,-1,-11,'#e8b997');line(1,-12,3,-11,'#f59b74');box(-1,-11,1,1,red)
  box(-3,-9,7,1,'#85c6de')
  for(let j=-4;j<=4;j++)box(j,-6+(j%3===0?-1:0),1,1,white)
 }else if(k===2){
  for(let j=0;j<7;j++)for(let q=0;q<2;q++)box(j*2-7,-15+q*2,2,2,(j+q)%2?red:'#ffae77')
  box(-4,-10,9,4,'#e5a56c');oval(0,-9,3,1,white)
  for(let j=-6;j<7;j+=4)box(j,-6,2,1,red)
 }else if(k===3){
  box(-6,-16,13,4,'#226470')
  for(let i of [-1,1]){
   line(i*6,-16,i,-13,'#df8329',2);line(i*6,-17,i,-14,yellow,2)
   box(i*9-1,-14,3,2,cream);box(i*9,-15,1,1,ink)
  }
  line(-6,-14,5,-6,brown,2)
  for(const j of [-10,-7]){box(-2,j,6,1,brown);box(0,j,2,1,cream)}
 }else if(k===4){
  box(-7,-14,15,3,green)
  for(let i of [-1,1]){
   line(i*2,-12,i*3,-8,cream);box(i*3,-9,1,2,yellow)
   box(i*5-1,-7,3,1,white);box(i*5,-8,1,3,cream);box(i*5,-7,1,1,yellow)
  }
  box(0,-10,1,1,brown);box(0,-7,1,1,brown)
 }else if(k===5||k===6){
  edge(-6,-10,13,6,k===5?brown:'#703356')
  for(let i=-1;i<=1;i++){
   box(i*3-1,-13,2,5,k===5?'#acc8d7':[yellow,red,cream][i+1])
   if(k===5)box(i*3-2,-13,4,2,'#e4f3fc')
  }
  box(-4,-8,9,1,cream);box(-1,-7,3,2,yellow)
 }
 if(k)for(let i of [-5,5])box(i,-12,1,1,yellow)
 // A working tool travels with each neighbour's paw.
 if(k===1){
  envelope(px-2,py)
  for(let j=-4;j<5;j+=2)box(px-2+j,py-3,1,1,j%4?red:blue)
  box(px-2,py,1,1,yellow)
  box(px,py+2,2,2,'#e8b68c');box(px,py+1,2,2,skin);box(px+1,py+1,1,1,white)
 }
 if(k===2){
  edge(px-5,py-2,10,5,wood,brown);box(px-4,py+1,8,1,'#e7a45a')
  oval(px-1,py-3,4,3,brown);oval(px-1,py-3,3,2,cream)
  box(px-1,py-5,1,2,'#e0af6d');box(px-4,py-1,8,1,'#ffcf75')
  for(let x=-4;x<4;x+=2)box(px+x,py,1,1,'#cc7026')
  box(px-2,py+2,4,1,brown)
 }
 if(k===3){
  for(let i of [-1,1])line(px,py,px+i*2,py+2,brown)
  edge(px-3,py+2,7,6,yellow,brown);box(px-1,py+3,2,3,white)
  box(px-4,py+1,9,1,ink);box(px-4,py+7,9,1,ink)
  box(px-1,py+2,2,1,'#ff972d');box(px-2,py+4,5,1,cream);box(px,py+4,1,1,white)
 }
 if(k===4){
  oval(px-1,py-1,4,4,brown);oval(px-1,py-1,3,3,yellow)
  oval(px-1,py-4,2,2,yellow);box(px-1,py-7,1,3,brown)
  box(px-4,py-7,3,2,'#76bb51');box(px-3,py-2,1,2,cream)
  box(px,py+1,1,1,'#d67327');box(px+1,py,1,1,'#d67327')
 }
 if(k===5){
  line(px-1,py-5,px-3,py+4,brown,2);edge(px-6,py+2,8,5,'#deeafa')
  box(px-4,py+3,4,2,'#e6bb7c')
  box(px-4,py+2,3,3,'#21bdb7');box(px-4,py+2,2,1,'#baffff')
 }
 if(k===6){
  const u=Math.max(-22,px-8-round(3*(work?.angle||0))),v=py-13
  line(px,py+1,u,v,brown,2)
  for(let j=0;j<4;j++){
   const t=j*PI/2+a*2.8,dx=cos(t),dy=sin(t)
   const X=round(u+4*dx),Y=round(v+4*dy)
   line(u-1,v-1,X-2,Y-2,ink,4)
   line(u-1,v-1,X-1,Y-1,j%2?lagoon:j===0?red:yellow,3)
   box(X-round(dy),Y+round(dx),2,1,j%2?blue:wood);box(X,Y,1,1,white)
  }
  oval(u,v,1,1,brown);box(u,v,1,1,yellow)
 }
 if(work&&work.gleam>.4&&k<=5){
  if(k===2){
   const x=px-2+round(2*work.beat),y=py-7-round(work.puff*5)
   box(x,y,2,2,cream);box(x-1,y-2,2,2,white)
  }else{
   const dx=px-[0,7,0,5,6,6][k],dy=py-[0,4,0,-3,4,1][k]
   box(dx-2,dy,5,1,white);box(dx,dy-2,1,5,white)
   box(dx,dy,1,1,yellow)
  }
 }
 if(wear?.deco===0){box(-7,-14,2,6,cream);box(5,-14,2,6,cream)}
 if(wear?.deco===1)for(let j=-6;j<=6;j+=3)box(j,-5,2,2,yellow)
 if(wear?.deco===2){box(-9,-12,5,3,yellow);box(-8,-13,2,5,red)}
 if(look.duty){
  // Each worker carries the same symbol as the door and game counter.
  const u=px-4,v=py-3
  if(look.duty==='hospital'){
   edge(u-2,v-3,5,4,'#288b88')
   edge(u-6,v-2,13,10,white,'#1d666f')
   box(-5,-13,1,4,ink);box(4,-13,1,4,ink)
   line(-4,-10,1,-7,ink);line(4,-10,1,-7,ink)
   oval(1,-7,2,2,green);box(0,-8,2,2,white)
  }else if(look.duty==='hotel'){
   box(-4,-14,9,2,ink);box(-1,-14,3,3,yellow)
  }
  portMark(look.duty,(i,j,b,c)=>box(u-4+i,v-1+j,b,1,c))
 }
 // Head silhouettes follow the cast sheet in NPC order.
 c.save()
 const glance=round(-2*(work?.glance||0)+turn*2-wave*(motion.waveSide||1)+sin(a*1.5)*.7*(1-walk)),tilt=round(-cheer+dip+5*(work?.nod||0))
 c.translate(glance+round(9*(mood?.tilt||0)),tilt+round(4*(mood?.bow||0))-collar)
 if(!k)salonBack(haircut,hair,sway,view)
 if(k===1){
  oval(-6,-33,4,10,ink);oval(-6,-33,3,9,skin);oval(-6,-34,1,6,'#ffa4a0')
  const up=round((max(gesture,wave)*.8+.18*sin(a*3))*4)
  oval(6,-33,4,7,ink);oval(6,-33,3,6,skin);oval(6,-33,1,4,'#ffa4a0')
  line(4,-41,10,-38-up,ink,5);line(5,-40,10,-37-up,skin,3)
  line(5,-38,10,-35-up,'#ecba9d');line(7,-39,9,-38-up,white)
 }
 if(k===2||k===6)for(let i of [-1,1]){
  const fox=k===2,apex=fox?-13:-10
  shape(0,-27,[[i*1,0],[i*4,apex+3],[i*12,apex],[i*13,4]],ink)
  shape(0,-27,[[i*2,0],[i*5,apex+4],[i*11,apex+2],[i*12,2]],fox?skin:cream)
  shape(0,-27,[[i*4,0],[i*6,apex+5],[i*10,apex+4],[i*11,2]],fox?cream:brown)
  box(i*9,-33,1,2,fox?'#ec9a59':'#883737')
 }
 if(k===3||k===4)for(let u of [-10,10]){
  oval(u,-30,5,5,ink);oval(u,-30,4,4,skin);oval(u,-30,2,2,brown)
 }
 oval(0,-23,13,10,ink);oval(0,-23,12,9,skin)
 oval(0,-21,11,7,'#86423532')
 oval(0,-22,11,7,skin)
 if(k&&k!==5&&k!==1)oval(0,-20,k===3?6:10,5,cream)
 if(k===1||k===4)for(let s of [-1,1])for(let j of [0,1])line(9*s,-20+j,s*14,-21+j*3,k===1?'#df8052':brown)
 if(k===2||k===3)for(let i of [-1,1])box(i*5-1,-27,3,1,cream)
 if(k===2)for(let i of [-1,1])shape(i*10,-18,[[0,1],[i*4,-3],[0,-2]],cream)
 if(k===6)for(let i of [-1,1]){oval(i*6,-22,4,4,brown);box(i*5-1,-28,3,2,cream)}
 if(!k){
  oval(0,-29,11,4,hair)
  for(let side of [-1,1])box(side*10-1,-28,3,haircut===1?12:8,hair)
  if(rear){
   oval(0,-23,12,9,hair)
   for(let j=-2;j<=2;j++)oval(4*j,-17,3,3,hair)
   for(let j=-3;j<=3;j++)box(3*j,-23+abs(j),2,1,'#ffffff44')
   if(haircut===10){
    oval(3,-19,5,8,ink);oval(3,-20,4,7,hair)
    box(-1,-25,9,3,'#f04a68');box(2,-25,2,3,yellow);box(2,-20,2,1,'#ffffff55')
   }
  }else{
   if(sideView)oval(-sideView*6,-22,6,8,hair)
   for(let j=-2;j<=2;j++){
    const x=j*4+sideView*2,y=-27
    const ry=haircut===5?3-j:haircut===6||haircut===10?2+abs(j):haircut===9?3-(j>0?1:0):haircut===11?1+j%2*j%2:2+abs(j%2)
    oval(x,y,haircut===3||haircut>=7?3:2,ry,hair)
    box(x-1,y+max(0,ry-2),2,1,'#ffffff45')
   }
   if(!haircut){
    const low=salon.tint(hair,-.22)
    for(let s of [-1,1]){
     shape(7*s,-27,[[0,-1],[7*s,0],[4*s,3],[-2*s,3]],low)
     shape(7*s,-27,[[-3*s,-1],[6*s,-1],[4*s,2],[-2*s,2]],hair)
     box(8*s,-25,2,1,'#fff7a733')
    }
    shape(0,-27,[[-6,-2],[4,-2],[2,3],[-1,5],[-1,2],[-8,3]],hair)
    box(-2,-25,2,1,'#ffeab838');box(-6,-25,2,1,'#fff6cb31')
   }
   if(haircut===9&&!cap&&av.hatStyle===2&&!Number.isInteger(look.work)){
    for(let j=0;j<3;j++){oval(-5+j*4,-31,4,6-j,ink);oval(-5+j*4,-31,3,5-j,hair)}
    line(-7,-34,-4,-35,'#ffffff60')
   }
  }
  if(look.duty==='hospital'){
   for(let s of [-1,1]){
    oval(9*s,-37,4,8,ink);oval(9*s,-37,3,7,white);oval(9*s,-38,1,4,'#ff98a1')
   }
   oval(0,-31,12,6,ink);oval(0,-31,11,5,white)
   edge(-12,-30,25,4,'#1c8d80')
   edge(-5,-36,11,9,'#15836e',white)
   box(-1,-35,3,7,white);box(-3,-33,7,3,white)
  }else if(!k&&Number.isInteger(look.work)){
   workWear.pixels(look.work,{box,edge,oval,line,shape,ink,white},facing)
  }else if(cap?.theme==='roles'){
   c.drawImage(rolePixel(cap,'hat',view),-22,-55)
  }else if(cap?.theme){
   for(const [x,y,w,colour] of lookHatPixels(cap))box(x,y-45,w,1,colour)
  }else if(cap){
   const {key,base,dark,trim}=cap
   oval(0,-31,12,6,ink);oval(0,-31,11,5,base)
   edge(-12,-30,25,4,dark)
   if(key==='sail'){
    oval(0,-34,13,5,ink);oval(0,-34,12,4,base);box(-10,-31,21,3,dark);oval(0,-33,3,3,red);shine(0,-33)
   }else if(key==='duck'){
    edge(-14,-30,29,3,base);box(-2,-39,3,4,base);box(-6,-34,2,2,ink);box(4,-34,2,2,ink)
    edge(-4,-32,9,4,'#ff8926')
   }else if(key==='pilot'){
    for(const i of [-6,6]){
     edge(2*i-2,-29,5,9,base);oval(i,-31,5,5,ink);oval(i,-31,4,4,trim);oval(i,-31,3,3,lagoon);box(i-2,-33,2,2,white)
    }
   }else if(key==='bloom'){
    oval(-2,-33,13,5,ink);oval(-2,-33,12,4,base);box(-2,-40,2,4,dark)
    for(const i of [-2,2])for(const j of [-1,2])oval(8+i,-32+j,2,2,white)
    oval(8,-31,1,1,yellow)
   }else if(key==='night'){
    shape(0,-29,[[-11,0],[2,-14],[7,-13],[11,0]],ink)
    shape(0,-30,[[-9,0],[3,-12],[6,-11],[9,0]],base)
    edge(-15,-30,31,3,base);oval(6,-42,2,2,trim);shine(0,-33)
   }else{
    for(let i=-2;i<=2;i++){let y=-38+abs(i)*2;line(i*5,y,i*4,-30,trim,3);oval(i*5+1,y,2,2,white)}
    box(-10,-31,21,2,yellow);oval(0,-31,3,3,white)
   }
  }else if(av.hatStyle!==2){
   oval(-1,-30,11,6,ink);oval(-1,-30,10,5,hat)
   if(av.hatStyle===1){oval(-1,-36,3,3,cream);edge(-11,-30,23,4,hat)}
   else edge(-11+facing*2,-30,25,4,hat)
   box(-8,-33,5,1,"#ffffff55");box(-8,-28,18,1,"#58193b45")
   shape(0,-31,[[0,-3],[3,0],[0,3],[-3,0]],cream);box(-1,-32,2,2,lagoon)
   for(let i=-9;i<=9;i+=3)box(i,-28,2,1,cream)
  }
 }
 if(hood&&!cap)for(let s of [-1,1]){
  const ears=hood.ears,bunny=ears==='long'
  if(ears==='point'){
   shape(8*s,-32,[[-6,0],[s*3,-11],[6,0]],ink)
   shape(8*s,-32,[[-4,0],[s*2,-8],[4,0]],hat)
   shape(8*s,-32,[[-2,0],[s*2,-5],[2,0]],cream)
   continue
  }
  if(ears==='fin'){
   for(let j=-1;j<=1;j++){
    line(9*s,-31,16*s,-31+j*6,ink,4)
    line(10*s,-30,16*s,-30+j*6,hood.trim,2)
   }
   continue
  }
  oval(8*s,-35,5,bunny?9:5,ink)
  oval(8*s,-35,4,bunny?8:4,bunny?hat:'#39344a')
  oval(8*s,-35,2,bunny?6:2,bunny?cream:pink)
 }
 if(k===3){
  oval(0,-32,11,6,ink);oval(0,-32,10,5,'#275575');edge(-10,-31,23,4,'#168c8c')
  box(-8,-31,17,1,'#ffc665');box(-8,-29,17,1,ink)
  box(-1,-35,3,4,cream);box(-2,-35,5,1,yellow);box(0,-37,1,3,yellow)
  box(0,-33,1,2,brown);box(1,-35,1,1,white)
 }
 if(k===4){
  oval(0,-30,12,6,green);oval(0,-31,11,5,'#8dc449')
  for(let s of [-1,1]){
   shape(0,-34,[[0,-1],[9*s,1],[12*s,7],[5*s,6]],s<0?'#96c345':'#78a63d')
   line(0,-35,9*s,-29,'#c2e764');line(s*5,-31,s*6,-28,'#c2e764');line(s*6,-31,s*9,-32,'#c2e764')
  }
  box(1,-38,2,4,green);box(3,-38,4,2,'#6fa944')
 }
 if(k===5){
  edge(-12,-31,25,5,brown)
  for(let i of [-6,6]){oval(i,-30,6,5,ink);oval(i,-30,5,4,'#f4b64c');oval(i,-30,4,3,'#5dcbe1');line(i-3,-30,i-1,-32,white);box(i+2,-29,1,1,white)}
 }
 // Face, glance and blink. The shirt stays front-facing to keep the patch legible.
 const eyes=k?0:av.eyes
 if(!rear){
 if(sideView)c.translate(3*sideView,0)
 if(!k&&av.glasses)salonRims(av,skin)
 for(let side of [-1,1]){
  const u=side*5+(work&&gesture>.42?-1:facing||round(turn+sin(a*.91)*.61))
  if(blink)box(u-1,-22,3,1,ink)
  else if(lifts||eyes===1){box(u-1,-23,3,1,ink);box(u-2,-22,1,2,ink);box(u+2,-22,1,2,ink)}
  else{
   const h=k?-25:-24
   if(eyes===6){box(u-2,h+1,5,1,ink);box(u-1,h+1,3,3,ink);box(u-1,h+2,1,1,white)}
   else{
    box(u-1,h,eyes===3?2:3,4,ink);box(u-1,h,1,1,white)
    if(eyes===4||eyes===5){
     box(u-2,h+1,5,2,ink);box(u+side*2,h,1,1,ink)
     if(eyes===4){box(u-1,h+1,2,1,white);box(u+side*3,h+1,1,1,ink)}
     else box(u+side*3,h-1,1,1,ink)
    }
    if(eyes===7){box(u-1,h+1,3,1,white);box(u,h,1,3,white)}
   }
   const iris=irisPaints[k?0:av.iris||0]||irisPaints[0]
   box(u-1,h+3,2,1,iris[2]);box(u,h+3,1,1,iris[3])
   if(eyes===2)box(u,h+2,2,1,white)
  }
  if(!k&&av.paint&&(side>0||av.paint===1)){
   paintCheek(av.paint,(dx,dy,col)=>box(side*(8+dx),dy+(av.glasses?-17:-18),1,1,av.paint===1&&col==='#914536'&&['#643e30','#965637'].includes(av.skin)?'#ffd79e':col))
  }else{const v=!k&&av.glasses?-17:-19;box(side*8-1,v,3,2,'#ff8c7d');box(side*8,v,1,1,'#ffd3a1')}
 }
 if(k&&k!==5){box(-1,-21,3,1,k===1?pink:brown);box(0,-20,1,1,brown)}
 if(k===5){box(-1,-21,1,1,green);box(1,-21,1,1,green)}
 if(!k){
  if(sideView<=0)salonPin(av.pin,sideView?-6:-9)
  if(sideView){
   oval(-sideView*6,-21,2,3,skin);box(-sideView*6,-22,1,2,'#89384655')
   oval(-sideView*9,-22,5,7,hair);box(-sideView*9-1,-24,2,1,'#ffffff45')
  }
  box(0,-20,1,1,'#83312a66')
  if(!av.pacifier)salonMouth(av.mouth)
 }else{box(-1,-17,3,1,ink);box(-2,-18,1,1,ink);box(2,-18,1,1,ink)}
 if(!k&&av.pacifier){oval(0,-17,4,3,ink);oval(0,-17,3,2,'#7fd3ff');box(-1,-18,3,2,'#fffdf2');box(-2,-16,1,3,'#ff9d1f');box(2,-16,1,3,'#ff9d1f');box(-1,-13,3,1,'#ff9d1f')}
 else if(mood?.voice>.58){oval(0,-17,2,3,ink);box(-1,-16,3,1,'#ff937b')}
 else if(lifts||k&&k!==3){
  box(-1,-18,3,3,ink);box(-1,-16,3,1,'#ef7074');box(0,-16,1,1,'#ffbd97')
 }
 }
 c.restore()
 if(rear){
  const master=wear?.patch||look.wearPatch||look.basePack?.patch
  edge(-7,-14,15,11,bag?.dark||'#ba6026')
  edge(-6,-13,13,8,bag?.bag||'#ee9a32')
  if(bag?.theme){
   if(['wings','petals','fins'].includes(bag.pack)){
    for(let s of [-1,1])for(let i=0;i<3;i++){
     const x=s*(5+i*3),y=-9+(i-1)*3
     line(0,-9,x,y,bag.dark,3)
     line(0,-9,x,y,bag.accent)
    }
    oval(0,-9,4,4,bag.dark);oval(0,-9,3,3,bag.trim);box(-2,-11,2,2,white)
   }else pixelPack(bag,0)
  }else if(bag)classicBag(bag,0)
  else if(master)swatch(master,-4,-13)
  else{box(-1,-8,3,3,yellow);box(-4,-12,8,2,cream)}
 }else swatch(wear?.patch||(!k?look.wearPatch:null),-4,-13)
 if(!k&&look.propSet&&!motion.seated){
  if(hand?.set===look.propSet)propPixels(c,look.propSet,px,py,hand)
  else c.drawImage(rolePixel(look.propSet,'held'),px-9+grip*2,py-12)
 }
 if(grab>.79||fold>.61)envelope(round(10+5*grab),round(-9-5*grab))
 c.restore()
 if(motion.seated||motion.boarding!=null)return {x:round(x)+round(turn+step)+glance,y:round(y)-rise+nod+tilt-22}
}
// A small companion with separate wing, ear and tail drawings.
function foxPixels(p,a,turn=0){
 const gold=bayFox.tint[p.pet],tip=bayFox.tip[p.pet],bow=bayFox.bows[p.style],milk='#fff6dd'
 const face=round(turn*1.49),b=round(a.beat),lift=round(3*a.flap),t=round(2*a.beat)
 const pink='#fa6982',chalk='#a2d9ff'
 const dot=(x,y,w,h,color)=>{oval(x,y,w+1,h+1,ink);oval(x,y,w,h,color)}
 c.save()
 if(a.roll&&a.roll<6.28)c.rotate(-a.roll)
 // A white-tipped brush tail trails downwind.
 const side=face>0?-1:1
 dot(7*side,3+b,3,3,gold)
 dot(9*side,1+t,2,3,tip)
 dot(10*side,-2+t,1,2,milk)
 for(let s of [-1,1]){
  const flap=a.nap?-3:lift
  for(let j=0;j<2;j++){
   line(3*s,1+j*2,(11-j)*s,-flap+3*j,ink,3)
   line(3*s+1,2+j*2,(11-j)*s+1,1-flap+3*j,j?chalk:white,1)
  }
 }
 dot(0,4,4,3,gold);oval(0,4,3,3,milk)
 for(let s of [-1,1]){
  dot(3*s,7,1,1,tip)
  dot(4*s,a.smile?3:5+b,1,1,milk)
 }
 for(let s of [-1,1]){
  const x=face+5*s,h=(a.nap?3:0)+(b>0&&s<0?-1:0)
  shape(x,-5,[[-4*s,-2],[3*s,-7+h],[4*s,-7+h],[3*s,2]],ink)
  shape(x,-5,[[-3*s,-2],[3*s,-6+h],[2*s,2]],gold)
  shape(x,-5,[[-s,-2],[2*s,-5+h],[s,0]],pink)
 }
 dot(face,-3,7,5,gold)
 for(let s of [-1,1]){
  oval(3*s+face,-1,3,2,milk)
  box(5*s+face-1,-2,2,1,pink)
  const x=3*s+face
  if(a.sleep)box(x-1,-4,3,1,ink)
  else if(a.smile){
   box(x-1,-4,3,1,ink);box(x-1,-3,1,1,ink);box(x+1,-3,1,1,ink)
  }else{
   box(x-1,-5,2,3,ink);box(x-1,-5,1,1,white)
  }
 }
 box(face,-7,1,1,milk);box(face-1,-2,3,1,ink);box(face,-1,1,1,ink)
 if(a.smile)box(face,0,1,1,pink)
 if(bow){
  for(let s of [-1,1])shape(0,3,[[0,0],[3*s,-1],[3*s,2]],bow)
  box(-1,3,2,1,p.full>=9?yellow:white)
 }
 if(p.bite!=null){
  const y=round(6-2.209*(a.bite||0))
  farmFruit(0,y,p.bite)
  for(let s of [-1,1])dot(3*s,y+1,1,1,milk)
 }
 c.restore()
 if(a.hearts){
  box(-1,-14,3,2,pink);box(-2,-15,2,2,pink);box(1,-15,2,2,pink);box(0,-12,1,1,pink)
 }
}
function foxWalk(){
 const f=courierMotion.fox
 if(!f||f.pet!==S.club?.pet||f.rest!==S.club.rest||patrol.active())return
 const shelf=f.rest&&S.room==='cottage'
 const u=shelf?348:round(f.x*uu),v=shelf?81:round(f.z*vv)-(floorboards.inside(room)?round(11*floorboards.level(f.x,f.z)):0)
 if(shelf){
  edge(u-14,v+9,29,3,wood,brown)
  oval(u,v+8,11,3,'#e43d60');oval(u,v+7,10,2,yellow)
 }else if(!f.rest)shadow(u,v,7,2)
 c.save();c.translate(u,v-(shelf?0:round(11*f.height)))
 foxPixels(S.club,f.action,f.yaw)
 c.restore()
}

function bird(x,y,a,side,signals={},rest=false,air=false){
 const q=gullMotion(a,signals,!a,rest,air)
 if(air||!rest)shadow(x,y,8,2)
 const y0=air?y-3-abs(round(3*sin(a*4))):y
 const step=round(3*q.stride),tip=-8-round(9*q.wing)
 c.save();c.translate(round(x),round(y0));c.scale(side,1)
 const flap=(v,col,size)=>line(-5,-8,round(-11+q.fold*4),v,col,size)
 for(let s of [-1,1]){
  const u=s*2,v=round(3*q.foot)+step*s
  line(u,-4,u-v,-1,yellow,2)
  box(u-1-v,-1,5,2,'#b46531');box(u-v,-1,4,1,yellow)
 }
 oval(0,-7,7,5,ink);oval(0,-7,6,4,white)
 line(-5,-6,-10,-7,ink,3);line(-6,-7,-9,-7,'#a7aeba',2)
 for(let j of [-1,1])flap(tip+j,ink,4)
 line(-5,-8,round(-9+q.fold*3),tip,'#bac7d1',3)
 line(-5,-8,-7,round((tip-8)/2),white,2)
 box(-2,-8,8,3,'#3f7eaa')
 line(4,-6,3,-3,ink);line(5,-6,6,-4,'#246397',2)
 for(let j=-1;j<=1;j++)box(j*2,-7,1,1,white)
 c.save();c.translate(round(2*q.turn),round(4*q.pitch+2*q.tilt))
 oval(3,-12,6,5,ink);oval(3,-12,5,4,white)
 line(2,-17,round(-1-3*q.flutter),-19,ink,3)
 box(2,-19,3,3,ink)
 line(2,-15,round(-3*q.flutter),-18,white,2)
 box(3,-18,1,3,white)
 if(q.lid>.57){box(3,-13,3,1,ink);box(5,-14,1,1,ink)}
 else{box(4,-15,2,4,ink);box(4,-15,1,1,white);box(5,-12,1,1,brown)}
 const say=round(q.open*3)
 box(7,-12,5,2+say,brown);box(7,-11+say,4,1,'#ff972b')
 if(say>0)box(8,-11,3,say,'#d94c50')
 box(7,-12,5,1,yellow);box(7,-13,3,1,yellow)
 box(1,-11,3,2,'#ff9866');box(2,-11,1,1,'#ffc89c')
 c.restore()
 box(3,-8,3,2,ink);box(4,-8,1,1,yellow)
 c.restore()
}
function kite(x,y,j,design=S.festival){
 const color=design?.color||['#f4554b',yellow,'#2f86d2','#cd69ac'][j%4]
 for(const [r,f] of [[19,ink],[17,cream],[15,color]])
  shape(x,y,[[0,-r],[r,0],[0,r+3],[-r,0]],f)
 if(design?.patch)swatch(design.patch,x-8,y-8,2)
 else {shape(x,y,[[0,-10],[3,-3],[9,0],[3,3],[0,10],[-3,3],[-9,0],[-3,-3]],cream);box(x-2,y-2,5,5,yellow)}
 for(let b=0;b<4;b++)box(x-b-2,y+21+b*4,5,3,b%2?yellow:red)
}
function resize(){
 w=max(1,canvas.clientWidth||innerWidth);h=max(1,canvas.clientHeight||innerHeight)
 canvas.width=w;canvas.height=h;canvas.style.imageRendering='pixelated';g.imageSmoothingEnabled=false
 const outside=min(max(w/(h<470?470:664),h/422),w/194,h/203)
 const inside=min(max(w/428,h/306),w/268,h/(h<470?316:290))
 const deck=min(max(w/670,h/474),w/362,h/407)
 scale=max(atPier()?.82:1,(S.room?inside:atPier()?deck:outside)/(S.zoom||1))
 if(!S.room&&!S.d&&!S.n&&!crew.on&&!S.stroll)scale=min(scale,min(w/(22.86*uu),max(1,h/318))/(S.zoom||1))
 if(!S.room&&(S.d===4||S.d===5)&&h<470){
  // A fixed seaside view cuts both north roofs in half on a short phone.
  // Leave a clear lane under the controls for the signs and both players.
  scale=min(scale,max(1,min(w/532,h/307)/(S.zoom||1)))
 }
 if(currentField())scale=max(1,min(max(w/657,h/434),w/258,h/386)/(S.zoom||1))
 if(S.stroll)scale=min(w/146,h/(S.room&&!currentField()?131:155))/max(.825,S.zoom)
 usualScale=scale
 camera()
}
function camera(){
 const track=!room&&(d===1||d===3)?millLook(d):0
 if(track||S.stroll&&!room&&!crew.on&&(d===1||d===3)){
  const height=d===3?(h<510?246:229):221
  scale=h/(h/usualScale+track*max(0,height-h/usualScale))
 }
 const center=(mid,p,r)=>max(p-r,min(p+r,mid))
 const dock=atPier()
 const deckX=280+min(1,max(0,(598-w/scale)/236))*max(-131,min(131,(S.x-20)*uu))
 const bridge=S.d===2&&!dock&&!S.room?max(0,min(1,(8-S.x)/4.75,(5-abs(S.z-16.35))/3)):0
 const margin=dock?.39:S.room?.395:.44-.25*bridge
 if(crew.on)scale=min(usualScale,crew.fit(w,h,uu,vv),w/(abs(crew.x-S.x)*uu*1.24+48),h/(abs(crew.z-S.z)*vv*1.54+124))
 let cx=center(dock?deckX:fairgroundCentre(w/scale/uu)*uu,S.x*uu,w*margin/scale)
 cx=postCentre(cx/uu,w/scale/uu)*uu
 // Always leave space for the story card and shortcuts outside the playable strip.
 const school=h<470&&!S.room&&(S.d===4||S.d===5)
 const top=school?.534:h<470&&!S.room&&!dock&&d<4?min(.586,max(.462,(128+scale*34)/h)):h<470?.462:.315,bottom=h<470?(dock?.74:.684):.784
 const mid=dock?(h<470?124:112):S.room?(h<470?143:150):school?149:h<470?184:152
 let cz=max(S.z*vv-(bottom-.5)*h/scale,min(S.z*vv+(.5-top)*h/scale,mid))
 if(crew.on){
  cx=center(cx,crew.x*uu,w*.409/scale)
  cx=islandCentre(cx/uu,w/scale/uu)*uu
  // Keep shoulders beside the touch pad even when both friends walk
  // to the outer post of the western or eastern house on a short phone.
  if(h<520&&d<4&&!dock&&!room&&!S.stroll){
   const cap=min(S.x,crew.x)*uu+(w*.5-49)/scale
   const edge=max(S.x,crew.x)*uu-(w*.5-140)/scale
   cx=max(cx,min(cap,edge))
  }
  cz=center(cz,crew.z*vv,h*.274/scale)
 }
 if(currentField()){
  const midX=20*uu,midZ=11.77*vv
  cx=center(midX,S.x*uu,w*.414/scale)
  cz=center(midZ,S.z*vv,h*.309/scale)
  if(crew.on){cx=center(cx,crew.x*uu,w*.419/scale);cz=center(cz,crew.z*vv,h*.312/scale)}
 }
 if(S.stroll){
  cx=(crew.on?(S.x+crew.x)*.5:S.x)*uu
  cz=(crew.on?(S.z+crew.z)*.5:S.z)*vv-min(43,h*.174/scale)
  if(track){
   const aim=(d===3?-27:-4)+(h<510?.306:.361)*h/scale
   cz-=track*max(0,min(cz-aim,h*.238/scale-S.z*vv+cz))
  }
 }
 if(crew.on&&!patrol.active()){
  const [x,z]=crew.frame(cx/uu,cz/vv,w,h,scale*uu,scale*vv)
  cx=x*uu;cz=z*vv
 }
 if(patrol.active()){
  scale=min(w/(28.45*uu),h/(18.61*vv));cx=20*uu;cz=16.98*vv
 }
 viewX=round(w/2-cx*scale);viewY=round(h/2-cz*scale)
}
const project=(x,y,z)=>[viewX+x*uu*scale,viewY+(z*vv-y*11)*scale]
const pick=(x,y)=>[(x-viewX)/scale/uu,(y-viewY)/scale/vv]
function soft(x,y,a,b,r,f){
 box(x+r,y,a-r*2,b,f);box(x,y+r,a,b-r*2,f);
 for(const i of [0,1])for(const j of [0,1])oval(x+r+i*(a-r*2),y+r+j*(b-r*2),r,r,f)
}
function mill(x,y){
 shadow(x,y,43,9)
 const dark='#593364'
 shape(x,y,[[-35,0],[-22,-63],[22,-63],[35,0]],brown)
 shape(x,y,[[-32,-2],[-20,-61],[20,-61],[32,-2]],cream)
 shape(x,y,[[14,-61],[20,-61],[32,-2],[22,-2]],'#edb978')
 for(let s of [-1,1]){
  line(x+16*s-1,y-62,x+23*s-1,y-2,wood,2)
  line(x+8*s-1,y-59,x+13*s-1,y-2,'#cc8243',2)
 }
 for(let i=0;i<3;i++){
  edge(x-26-i*2,y-52+i*21,53+i*4,4,wood,brown)
  box(x-22-i*2,y-51+i*21,44+i*4,1,'#ffc578')
 }
 // Raised roof seams, a scalloped eave and a working west arrow.
 edge(x-2,y-106,5,19,wood,dark)
 if(S.n>=10||S.craft?.wind!=null){
  box(x-11,y-104,24,2,brown)
  shape(x,y,[[-10,-108],[-10,-97],[-18,-103]],red)
  for(let s of [-1,1])line(x+9,y-103,x+13,y-103+s*3,purple,3)
 }
 oval(x,y-110,3,3,brown);oval(x,y-110,2,2,yellow)
 shape(x,y,[[-35,-61],[0,-99],[35,-61]],dark)
 for(let j=0;j<3;j++){
  const r=30-j*9,h=-64-j*10
  shape(x,y,[[-r,h],[0,-97],[r,h]],j%2?purple:'#764295')
  line(x-r,y+h,x+r,y+h,dark,2)
  line(x-r+2,y+h-1,x+r-2,y+h-1,'#b06abb',1)
 }
 for(let i=-2;i<=2;i++)line(x+i,y-96,x+i*13,y-66,'#b376c6')
 for(let j=-3;j<=3;j++){
  oval(x+j*8,y-63,5,4,dark)
  oval(x+j*8,y-65,4,4,j%2?purple:'#9262b5')
  oval(x+j*8,y-64,1,1,yellow)
 }
 gate(x,y)
 for(let i of [-1,1]){
  const u=x+i*20
  windows(u-6,y-35,13,14)
  edge(u-9,y-19,19,6,'#e38933',brown)
  bush(u,y-16)
  for(const j of [-7,0,7])flower(u+j,y-20,j?yellow:white)
 }
}
function blades(x,y,angle){
 const sq=shoreGames.get('squares')?0:2
 for(let k=0;k<4;k++){
  const a=angle-k*PI/2,ca=cos(a),sa=sin(a)
  const tr=(rx,ry)=>[round(ca*rx-sa*ry),round(sa*rx+ca*ry)]
  const fill=(x1,y1,x2,y2,color)=>shape(x,y,[tr(x1,y1),tr(x2,y1),tr(x2,y2),tr(x1,y2)],color)
  const dot=(dx,dy,size,f)=>{const [u,v]=tr(dx,dy);oval(x+u,y+v,size,size,f)}
  const trim=k%2?purple:'#f26852',repair=k%2===0
  fill(0,-5,45,-1,brown)
  fill(2,-4,44,-2,wood)
  fill(10,-3,45,-1,brown);fill(10,7,45,10,brown)
  for(let j=0;j<5;j++){
   const u=11+6.45*j
   fill(u-1,-4,u+1,10,brown)
   if(!repair||S.n>=11||j<2||j===4){
    fill(u+1,-2,u+6,8,j===4?trim:j?cream:'#ffc37a')
    fill(u+1,-1,u+6,0,j===4?'#fda884':white)
   }else{
    shape(x,y,[tr(u,-2),tr(u+6,-2),tr(u+3,2)],'#ffc37a')
    shape(x,y,[tr(u,8),tr(u+5,8),tr(u+2,5)],cream)
   }
   dot(u,-3,0,yellow)
  }
  fill(43,-5,45,10,brown)
  if(!repair){
   shape(x,y,[tr(24,3),tr(29,-2),tr(34,3),tr(29,8)],trim)
   dot(29,3,2,yellow)
  }else if(S.n>=11){
   if(sq===k)for(const j of [23,30]){
    fill(j,-1,j+7,7,'#992d40');fill(j+1,0,j+6,6,red)
    dot(j+3,3,1,white)
   }
   else{
    shape(x,y,[tr(23,8),tr(30,-4),tr(37,8)],green)
    shape(x,y,[tr(25,7),tr(30,-2),tr(35,7)],'#10ae9b')
    for(const j of [28,32])dot(j,5,1,white)
   }
  }
 }
 oval(x,y,9,9,brown);oval(x,y,7,7,yellow);oval(x,y,6,6,'#983e4d')
 for(let i=0;i<8;i++)oval(x+5*cos(angle+i*PI/4),y+5*sin(angle+i*PI/4),1,1,cream)
 oval(x,y,3,3,yellow);box(x-1,y-2,2,2,white)
}
function loftNest(a){
 if(S.n<11)return
 const x=341,y=38,k=S.festival
 line(299,16,x+11,y-14,brown,3);line(308,42,x+3,y-13,wood,2)
 for(let i of [-1,1])line(x+10*i,y-13,x+11*i,y+8,wood)
 if(!k)for(let i=-1;i<=1;i++){
  const u=x+i*7,v=y+i*i*2
  edge(u-4,v-8,10,13,cream,brown)
  if(i===-1)oval(u,v-3,2,3,green)
  if(i===0)for(let s of [-1,1])box(u+s*2-1,v-4,3,4,lagoon)
  if(i===1)for(let s of [-1,1])line(u,v-1,u+s*2,v-5,purple,2)
  box(u-2,v+1,5,1,wood)
 }else{
  edge(x-9,y-12,18,19,purple,ink)
  edge(x-7,y-11,16,17,k.color,cream)
  for(let s of [-1,1])oval(x-8,y-3+s*5,1,1,yellow)
  edge(x-4,y-8,10,10,cream,brown)
  if(k.patch)swatch(k.patch,x-3,y-7,1)
  else {oval(x+1,y-3,3,3,red);oval(x+1,y-3,2,2,yellow)}
 }
 for(let j=0;j<3;j++){
  edge(x-12+j*2,y+4+j*3,25-j*4,4,wood,brown)
  for(let u=-9+j*2;u<=9-j*2;u+=4)box(x+u,y+5+j*3,2,2,'#ffcb67')
 }
 const u=x+13+3*sin(a*1.262),v=y-12+2*sin(a*3.045)
 for(let j of [-1,1]){
  oval(u+j*3,v-1,3+round(sin(a*9.773)),4,purple)
  oval(u+j*3,v+2,2,2,'#c876c2')
  box(u+j*4,v-3,2,2,yellow)
 }
 oval(u,v,2,3,ink);box(u,v-1,1,1,white)
}
function wheel(x,y,r,angle){
 const hub='#713929',teal='#167375'
 for(let i=0;i<12;i++){
  const a=angle+i*PI/6
  const tr=(u,v)=>[round(x+u*cos(a)+v*sin(a)),round(y-u*sin(a)+v*cos(a))]
  const rect=(u,v,w,h,c)=>poly([tr(u,v),tr(u+w,v),tr(u+w,v+h),tr(u,v+h)],c)
  const end=tr(0,r-5),next=[x+(r-5)*sin(a+PI/6),y+(r-5)*cos(a+PI/6)]
  rect(-2,0,5,r-5,hub);rect(0,1,2,r-4,wood)
  line(...end,...next,hub,3)
  line(end[0],end[1],...next,'#e78239',2)
  rect(-6,r-5,12,9,hub);rect(-5,r-4,10,6,i%3?wood:teal)
  rect(-5,r,10,3,'#ffad47')
  for(let s of [-1,1])rect(s*3-1,r-4,2,6,i%3?yellow:cream)
  oval(...end,1,1,yellow)
 }
 oval(x,y,10,10,hub);oval(x,y,8,8,teal);oval(x,y,6,6,cream)
 oval(x,y+2,3,3,yellow);oval(x,y-1,2,3,'#ffac27')
 oval(x+2,y-4,2,1,green);box(x-2,y,1,2,white)
 if(S.n<4)return
 const u=waterLeaf(angle)
 if(!u.scale)return
 if(u.f<.85||u.f>.975){
  const z=min(1,max(0,(u.f-.3)/.161),max(0,(1-u.f)/.026))
  const px=round(x+(u.x-17)*(12+z*2))
  const py=round(u.z*vv-u.y*11)
  const tr=(a,b)=>[round(px+u.scale*(cos(u.tilt)*a+sin(u.tilt)*b)),round(py+u.scale*(-sin(u.tilt)*a+cos(u.tilt)*b))]
  poly([tr(0,-8),tr(-4,-3),tr(-4,1),tr(0,5),tr(4,1),tr(4,-4)],green)
  poly([tr(0,-6),tr(-3,-3),tr(-3,1),tr(0,4),tr(3,1),tr(3,-3)],'#a0de3c')
  line(...tr(0,-5),...tr(0,6),cream)
  box(px+2,py-2,1,2,white)
 }
 if(u.f>.46&&u.f<.562){
  const p=(u.f-.46)/.102
  for(let i=0;i<10;i++)box(242+11*p*cos(i*.628),122+7*p*sin(i*.628),2,2,white)
 }
}
const fair=['#f85880','#ffbd39','#1db6bb','#7060cf']
function pixelFan(x,y,c){
 for(let i=-2;i<=2;i++){
  const u=x+i*3,v=y-7+i*i
  line(x,y,u,v,brown,4);line(x+1,y,u+1,v+1,i%2?cream:c,3)
 }
 box(x-1,y,5,2,yellow)
}
function pixelWheel(x,y,r,a,mounted=false){
 for(let i of [-1,1]){
  line(x-2,y,x-2+i*39,93,ink,5)
  line(x-1,y,x-1+i*39,94,blue,2)
 }
 for(let i=0;i<48;i++){
  const b=a+i*PI/24,h=b+PI/24
  const point=(a,r)=>[x+r*cos(a),y+r*sin(a)]
  line(...point(b,r-8),...point(h,r-8),'#493477',2)
  line(...point(b,r),...point(h,r),'#bc3163',4)
  line(...point(b,r),...point(h,r-8),yellow)
  if(!(i%4)){
   line(x,y,...point(b,r),'#23608e',3)
   line(x+1,y+1,...point(b,r),cream)
  }
  box(...point(b,r),2,2,i%2?cream:yellow)
 }
 for(let j=mounted?2:0;j<12;j+=mounted?2:1){
  const q=a+j*PI/6,u=x+round(r*cos(q)),v=y+round(r*sin(q)),c=fair[j%4]
  edge(u-1,v-1,4,5,yellow)
  oval(u,v+8,10,9,ink);oval(u,v+8,9,8,c)
  edge(u-8,v+3,17,8,'#96eaf9',ink)
  edge(u-9,v+1,19,4,c)
  for(let i of [-5,3])line(u+i,v+7,u+i+2,v+5,white)
  box(u,v+4,1,7,cream)
  pixelFan(u-1,v+15,c)
 }
 for(let [r,c] of [[19,ink],[18,yellow],[16,'#33b1b4']])oval(x,y,r,r,c)
 for(let j=-3;j<=3;j++){
  const u=x+round(12*sin(j*.39)),v=y+3-round(13*cos(j*.39))
  oval(u,v,6,8,'#b83067');oval(u,v-1,5,7,j%2?'#ff9eaf':fair[0])
 }
 oval(x,y+1,12,12,ink);oval(x,y+1,11,11,'#ffd3b0');oval(x,y-1,11,9,white)
 for(let i of [-1,1]){
  box(x+4*i-1,y-2,3,4,ink);box(x+4*i-1,y-2,1,1,white)
  box(x+7*i-1,y+2,3,2,pink)
 }
 box(x-2,y+3,5,1,brown);box(x-1,y+4,3,1,brown)
}
function pixelDucks(x,y,a){
 for(let i=0;i<2;i++){
  const q=a*.571+PI*i,u=x+round(25*cos(q)),v=y+round(11*sin(q)),s=sin(q)>0?-1:1
  const c=fair[i*2]
  oval(u,v,14,4,blue);oval(u,v-2,13,5,cream);oval(u,v-3,13,4,c)
  oval(u,v-4,9,3,wood);oval(u,v-3,6,2,brown);oval(u,v,5,2,yellow)
  oval(u+s*8,v-8,6,6,brown);oval(u+s*8,v-8,5,5,yellow)
  box(u+s*13-2,v-7,5,2,red);box(u+s*10-1,v-10,2,2,ink)
  edge(u+s*8-4,v-16,9,4,c);box(u+s*8-5,v-13,11,2,c)
  box(u-s*15,v+2,3,1,white)
 }
}
function pixelPalm(x,y){
 shadow(x,y,14,5)
 for(let j=0;j<6;j++)edge(x-3+round(3*sin(.52*j)),y-5-j*5,7,7,wood,brown)
 for(let s of [-1,1])for(let j=0;j<3;j++){
  const u=x+s*4*j,v=y-37-5*j
  shape(u,v,[[0,8],[5*s,-3],[15*s,-2],[20*s,11],[13*s,6],[12*s,9],[7*s,4]],green)
  shape(u,v,[[1*s,6],[5*s,-2],[13*s,-1],[17*s,7],[9*s,2]],j%2?'#9fda45':'#52bf61')
 }
 for(let j=-1;j<=1;j++){oval(x+j*4,y-30-j*j,4,4,brown);oval(x+j*4,y-31-j*j,3,2,j?wood:yellow)}
}
function pixelBalloons(x,y){
 for(let j=-1;j<=1;j++){
  const u=x+j*6,v=y-17+4*j*j
  line(x,y,u,v,cream);oval(u,v,5,6,brown);oval(u,v,4,5,fair[j+1]);box(u-2,v-3,2,2,white)
 }
}
function bench(x,y){
 shadow(x,y,23,4);
 for(let k of [-13,13])edge(x+k-1,y-18,4,18,brown,brown)
 for(let i of [-16,-11,-6])edge(x-19,y+i,39,5,wood,brown)
}
const blue='#3b74b9',pink='#ff897f',mint='#3bb7a4',purple='#84559c'
function envelope(x,y){
 edge(x-5,y-3,11,7,white,brown)
 line(x-4,y-2,x,y,red);line(x,y,x+4,y-2,red);box(x-1,y,3,2,red)
}
function plane(x,y,color){
 shape(x,y,[[-9,-4],[-6,-4],[-4,-1],[0,-1],[-3,-6],[0,-6],[5,-1],[8,-1],[10,1],[8,2],[5,2],[0,7],[-3,7],[0,2],[-7,2]],color)
}
function star(x,y,color){
 shape(x,y,[[0,-6],[2,-2],[6,-2],[3,1],[4,5],[0,3],[-4,5],[-3,1],[-6,-2],[-2,-2]],color)
}
function bell(x,y){
 edge(x-1,y-6,3,3,yellow);oval(x,y,4,5,brown);oval(x,y,3,4,yellow)
 edge(x-5,y+1,11,3,yellow,brown);box(x-2,y-2,1,3,white)
}
function heart(x,y,color){
 for(let i of [-3,3])oval(x+i,y-2,3,3,color)
 shape(x,y,[[-6,-2],[7,-2],[0,6]],color)
}
function findIcon(i,x,y){
 const disk=(f,r=6)=>{oval(x,y,r+1,r+1,ink);oval(x,y,r,r,f)}
 const square=f=>edge(x-6,y-6,13,13,f,brown)
 const tri=f=>shape(x,y,[[-6,5],[0,-6],[6,5]],f)
 const page=()=>{edge(x-7,y-7,15,15,white,purple);shape(x,y,[[2,-6],[6,-6],[6,-2]],pink)}
 const bamboo=(x,y,w,h)=>{edge(x,y,w,h,'#8cc34e',green);box(x+1,y+1,w-2,1,cream)}
 switch(i){
  case 0:
   for(let n of [-2,2])oval(x+n,y+1,3,4,red)
   box(x,y-5,1,4,brown);box(x+1,y-5,3,2,green);box(x-3,y-1,2,2,white);break
  case 1:
   shape(x,y,[[-6,1],[6,1],[4,5],[-3,5]],red)
   box(x,y-6,1,8,ink);shape(x,y,[[-5,0],[-1,-5],[-1,0]],blue);shape(x,y,[[1,-4],[6,0],[1,0]],mint);break
  case 2:case 24:
   for(let u=-2;u<=2;u++)oval(x+u*2,y-1+abs(u),1,4,u%2?pink:red)
   box(x-3,y+3,7,2,red);break
  case 3:for(let u of [-5,1])edge(x+u,y-2,5,5,green);break
  case 4:for(let j=-3;j<=3;j+=3)box(x-4,y+j,9,2,red);break
  case 5:
   disk(yellow);oval(x,y,4,4,brown);oval(x,y,3,3,white);line(x-4,y+3,x+3,y-3,yellow,2);break
  case 6:oval(x,y,5,5,red);box(x-2,y-3,2,2,cream);break
  case 7:tri(red);box(x,y-1,1,3,cream);break
  case 8:edge(x-4,y-4,9,9,yellow);break
  case 9:bamboo(x-7,y-3,15,7);box(x-3,y-2,1,5,green);box(x+3,y-2,1,5,green);break
  case 10:bamboo(x-6,y-5,12,6);bamboo(x,y-4,6,11);break
  case 11:
   bamboo(x-4,y-6,9,13);box(x-1,y-5,3,7,blue);shape(x,y,[[-3,1],[4,1],[0,5]],blue);break
  case 12:square('#ffc25c');for(let n of [-3,1])for(let v of [-3,1])box(x+n,y+v,3,3,brown);break
  case 13:square(mint);for(let n of [-4,-1,2])box(x+n,y-5,2,11,cream);break
  case 14:square(white);break
  case 15:
   disk(yellow);for(let j=0;j<8;j++)box(x+5*cos(j*PI/4),y+5*sin(j*PI/4),1,1,brown)
   oval(x,y,3,3,red);break
  case 16:disk(blue);for(let u=-3;u<=3;u+=3)oval(x+u,y+1,u?2:3,u?2:4,white);break
  case 17:disk('#94e0eb');oval(x,y+2,3,3,blue);shape(x,y,[[0,-5],[3,2],[-3,2]],blue);box(x-1,y,1,3,white);break
  case 18:plane(x,y,blue);break
  case 19:disk(pink);oval(x,y,5,5,white)
   for(let j=0;j<6;j++)line(x,y,x+5*cos(j*PI/3),y+5*sin(j*PI/3),purple)
   box(x-1,y-1,3,3,yellow);break
  case 20:edge(x-4,y-1,9,7,yellow);shape(x,y,[[-7,0],[0,-6],[7,0]],red);box(x-1,y+1,3,4,brown);break
  case 21:disk('#69d7db');line(x-3,y,x,y-3,white,2);box(x+1,y+3,3,1,blue);break
  case 22:
   for(let j=-6;j<=6;j++){let v=y+round(sin(j*.6)*2);box(x+j,v-3,1,7,blue);box(x+j,v-2,1,3,'#78ecf8');box(x+j,v,1,1,white)}
   break
  case 23:for(let j of [-7,0]){edge(x+j,y-6,8,13,yellow);edge(x+j+1,y-5,6,11,'#92efff',brown);line(x+j+2,y+1,x+j+4,y-2,white)}break
  case 25:bell(x,y);break
  case 26:star(x,y,'#fbab10');break
  case 27:disk(cream);shape(x,y,[[-3,0],[0,-6],[3,0]],red);shape(x,y,[[-3,0],[0,6],[3,0]],blue);break
  case 28:
   shape(x,y,[[-6,-4],[6,4],[6,-4],[-6,4]],red);line(x,y,x+4,y+4,pink,2);box(x-1,y-1,3,3,yellow);break
  case 29:shape(x,y,[[-6,0],[5,-6],[3,0],[5,6]],mint);box(x-6,y-1,5,3,blue);break
  case 30:case 31:square(i===30?pink:blue);box(x-1,y-1,3,3,white);box(x+(i===30?-5:2),y-5,4,1,white);break
  case 32:tri(red);for(let u of [-3,1])box(x+u,y+1,2,2,white);break
  case 33:page();oval(x,y,4,4,'#85c94f');line(x-4,y+5,x+3,y-3,green);break
  case 34:page();edge(x-4,y-4,9,10,'#7bdee6',blue);box(x,y-4,1,10,blue);box(x-4,y,9,1,blue);break
  case 35:page();box(x-3,y-3,7,7,pink);for(let n of [-4,3])box(x-4,y+n,9,2,wood);line(x-3,y+2,x+4,y-3,red);break
 }
}
function findSprite(i){
 // The folded paper tab belongs only to a find. It disappears when collected.
 const paper=i<9&&i!==5||i>=18&&i<=20||i>=24&&i<=26||i===28||i===29||i===32
 if(paper){
  if(i>=24&&i<=26){edge(-2,5,5,9,yellow,brown);box(1,10,5,2,brown)}
  edge(-9,-7,19,15,'#fff3c4',ink);box(-8,-6,17,1,white)
  shape(0,0,[[4,-6],[9,-6],[9,-1]],'#ffbd50')
 }
 findIcon(i,0,0)
}
function plant(x,y){
 shadow(x,y,10,3);edge(x-7,y-10,15,11,'#dc714c',brown);edge(x-8,y-12,17,5,'#f59861',brown)
 for(let j of [-6,0,6]){
  edge(x+j-1,y-24+abs(j),3,14-abs(j),green,green)
  oval(x+j,y-23+abs(j),5,5,green);oval(x+j-1,y-24+abs(j),4,3,'#83c350')
  flower(x+j,y-22+abs(j),j?cream:pink)
 }
}
function plaque(x,y,col=cream){
 shadow(x,y,11,3);edge(x-2,y-20,5,21,wood,brown);edge(x-12,y-23,25,16,col,brown,2)
}
function cottage(x,y,design,jobs=false){
 const {color:roof='#2c997e',f=1,deco=-1,patch}=design||{}
 shadow(x,y,34,5);edge(x-30,y-32,61,33,'#ffd78e',brown,2)
 box(x-28,y-29,57,5,'#e3a15d');box(x-28,y-5,57,3,wood)
 for(let u of [-19,19]){
  if(deco===6){
   oval(x+u,y-15,8,8,brown);oval(x+u,y-15,6,6,'#70d7ec')
   box(x+u-5,y-15,11,1,cream);box(x+u,y-20,1,11,cream)
  }else windows(x+u-6,y-23,13,14)
 }
 gate(x,y)
 for(let j=0;j<=24;j++){
  let r=f===2?34-Math.floor(j/6)*6:f===1?34-j:round(34*Math.sqrt(1-j*j/636))
  box(x-r-1,y-32-j,r*2+3,2,ink);box(x-r,y-31-j,r*2+1,1,roof)
  if(j%6===0)box(x-r+1,y-31-j,r*2-1,1,'#ffffff60')
  else if(j%6===1)box(x-r+1,y-31-j,r*2-1,1,'#44225333')
  else for(let t=6;t<r-1;t+=8)for(let i of [-1,1])box(x+t*i,y-31-j,1,1,'#4224414a')
 }
 edge(x-35,y-34,71,6,roof);box(x-34,y-31,69,2,'#00002333')
 if(deco===7)for(let i=0;i<14;i++)box(x-35+i*5,y-29,5,5,i%2?white:red)
 if(deco===8){
  edge(x+13,y-67,3,24,wood,brown)
  shape(x,y,[[16,-67],[30,-62],[16,-59]],red)
 }
 edge(x-9,y-50,19,21,cream,ink);edge(x-8,y-49,17,19,roof,brown)
 if(jobs){
  edge(x-4,y-45,9,7,yellow);edge(x-7,y-42,15,11,wood);box(x-6,y-39,13,2,brown);box(x-1,y-39,3,3,yellow)
 }else if(patch)swatch(patch,x-8,y-48,2)
 else heart(x,y-40,cream)
 if(!jobs&&look.theme===1){
  oval(x,y-59,9,9,brown);oval(x,y-59,8,8,'#f34159')
  for(let j=-1;j<2;j++)box(x-1+j*4,y-60+abs(j),2,2,cream)
  for(let j=-1;j<2;j++)oval(x+j*4,y-66,4,2,green)
 }else if(!jobs&&look.theme===2){
  oval(x,y-58,9,9,yellow);oval(x+4,y-61,7,7,roof)
  shine(x+8,y-60)
 }
}
function furniture(x,y,design,r,w,h){
 const {color,f,patch,deco}=design
 const wide=round(w/2)-2,tall=h-4
 shadow(x,y,wide+2,4)
 for(let side of [-1,1]){
  const u=x+side*(wide-3)
  edge(u-2,y-12,5,13,wood,brown)
  if(deco===4)oval(u,y-1,3,2,cream)
 }
 if(f===4)plant(x,y-10)
 const back=f===0||f===3
 if(back&&r!==2){
  const base=y-tall-4
  if(r%2){
   edge(x+(r===1?-wide:wide-5),base-10,6,tall+10,color,ink)
  }else{
   edge(x-wide,base-11,wide*2+1,19,color,ink)
   box(x-wide+1,base-10,wide*2-1,2,'#ffffff55')
  }
 }
 edge(x-wide,y-tall-4,wide*2+1,tall+1,color,ink)
 box(x-wide+1,y-tall-3,wide*2-1,2,'#ffffff55')
 box(x-wide+1,y-9,wide*2-1,4,'#34134140')
 if(f===3){
  edge(x-wide+1,y-15,wide*2-1,14,brown,ink)
  for(let i=-wide+3;i<wide-3;i+=4)box(x+i,y-12,3,9,[yellow,mint,red,cream,blue][abs(i)%5])
 }
 if(back&&r===2)edge(x-wide,y-19,wide*2+1,16,color,ink)
 if(deco===3||deco===5)for(let i=-wide+2;i<wide-1;i+=4)box(x+i,y-7,2,2,deco===3?cream:[yellow,mint,red][abs(i)%3])
 if(f===2){
  for(let n of [-13,-5,3])box(x-wide+1,y-23+n,wide*2-1,1,'#46132d35')
  for(let side of [-1,1]){box(x+(wide-4)*side,y-37,1,25,'#ffe99c42');box(x+(wide-10)*side,y-26,4,1,'#ffedc654')}
 }
 const size=f===2?2:1,mid=y-(f===3&&r===0?22:round(tall/2)+5)
 edge(x-size*4-1,mid-size*4-1,8*size+2,8*size+2,color,brown)
 // Looking down, positive local Y turns the near edge to the right.
 // Rotate source cells around the square, never the entire icon or its shadow.
 c.save();c.translate(x,mid);c.rotate(-r*Math.PI/2)
 swatch(patch,-4*size,-4*size,size)
 c.restore()
 // Drawer knobs on the working side make quarter-turns readable from above.
 const u=x+[0,wide-2,0,-wide+2][r],v=y+[-5,-tall/2-4,-tall-3,-tall/2-4][r]
 box(u-1,v-1,3,3,brown);box(u-1,v-1,2,2,yellow)
}
function farmFruit(x,y,i){
 if(i===undefined){oval(x,y,3,2,'#eca03a');box(x-2,y-1,3,1,cream);return}
 const c=produceColors[i]
 oval(x,y,3,3,brown);oval(x,y,2,2,c)
 if(i===0){box(x-2,y-2,2,2,c);box(x+1,y-2,2,2,c)}
 if(i===1){box(x-1,y-4,3,4,brown);box(x,y-3,1,3,c)}
 if(i===2){box(x-2,y-2,5,2,c);box(x+1,y,1,1,yellow);box(x,y+1,1,1,cream)}
 box(x,y-5,1,3,brown);box(x+1,y-5,3,2,green);box(x-1,y-1,1,1,white)
}
function pixelPots(){
 const x=round(uu*gardenRail.x),y=round(vv*gardenRail.z)
 shadow(x,y,25,4)
 for(let i of [-18,18])edge(x+i-2,y-10,4,13,wood,brown)
 edge(x-25,y-11,51,6,wood,brown);box(x-24,y-10,49,2,'#ffc680')
 for(let i=0;i<3;i++){
  const v=S.club?.beds[i]||0,s=cropStage(v),u=x+(i-1)*16
  edge(u-5,y-17,11,10,'#e46f45',brown)
  for(let j=0;j<=i;j++)box(u+3*j-round(1.5*i),y-12,1,2,cream)
  edge(u-7,y-19,15,6,'#ff905f',brown);box(u-5,y-18,11,2,s===2?'#493348':'#793c29')
  if(!s)continue
  const h=y-(s===1?20:24)
  box(u-1,h,2,y-16-h,green)
  for(let b of [-1,1]){
   line(u,h+2,u+b*4,h,green,2);box(u+b*4,h-1,2,2,'#8acf4c')
   if(s===2)box(u+b*5,h-4,2,3,'#61ebfc')
  }
  if(s===3)farmFruit(u,h-3,cropKind(v))
  else box(u-1,h-2,3,3,produceColors[cropKind(v)])
 }
}
function pixelRoll(u,v,n,r=5){
 const k=min(5,r)
 oval(u,v,k,k-1,brown)
 oval(u,v-1,k-1,k-2,['#ffcf45','#ffb851','#c77d37'][n])
 if(n===0){line(u-2,v,u,v-2,brown);line(u,v,u+2,v-2,brown);line(u-1,v-2,u+1,v,brown)}
 if(n===1){oval(u,v-2,k-2,2,white);box(u-1,v-5,3,3,red);box(u,v-6,2,1,green)}
 if(n===2)for(let j of [-1,0,1])box(u+j*2-1,v-1-abs(j),2,2,'#652d3f')
}
function pixelTray(x,y,rolls){
 const left=rolls.length>3?Math.ceil(rolls.length/2):rolls.length
 edge(x-left*5-1,y-(rolls.length>3?17:10),left*10+3,rolls.length>3?20:13,cream,brown)
 Array.from(rolls,(v,i)=>{
  const row=i<left?0:1,n=row?rolls.length-left:left
  pixelRoll(x+10*(i%left-(n-1)/2),y-2-(!row&&rolls.length>3?7:0),+v,5)
 })
}
function sunnyChanges(t){
 const post=finds[0],scene=wharf.state()
 if(present(0)){
  const u=round(uu*post.x),v=round(vv*post.z)
  edge(u-7,v-24-3*scene.raised,15,3,red,brown)
  for(let j=0;j<3;j++)box(u-4+j*3,v-16,2,3,wharf.earned(j)?wharf.inks[j]:'#dbba80')
 }
 if(S.n>=3){
  const a=S.calm?1.11:t*.591
  oval(280,-4,10,8,'#ffe277');oval(280,-4,6,6,white)
  const x=sin(a)*51,y=cos(a)*37
  if(y>0||abs(x)>6){
   for(let j=2;j<=5;j++){
    const k=j*.2
    box(280+x*k,-4+y*k,6-j,3,j%2?white:yellow)
   }
  }
  line(261,13,269,21,brown);line(299,13,291,21,brown);line(268,21,292,21,ink,2)
  const code=wharf.light()
  for(let j=0;j<3;j++){
   const x=280+(j-1)*11,n=+code[j],col=wharf.signalColor[n]
   line(x,21,x,25,brown);oval(x,28,5,5,cream)
   if(!n)oval(x,28,4,4,col)
   if(n===1)shape(x,28,[[-4,3],[0,-4],[4,3]],col)
   if(n===2)box(x-3,25,7,7,col)
  }
 }
 if(S.sunny?.rolls)pixelTray(489,130,S.sunny.rolls)
 if(scene.n===-1)return
 edge(131,124,23,5,lagoon,brown)
 box(141,111,2,13,brown);shape(143,111,[[0,0],[11,6],[0,11]],yellow)
 const x=round(scene.x*uu),y=round(scene.z*vv-scene.y*11),r=round(10*scene.scale),h=round(r*.642)
 if(scene.airborne)for(let s of [-1,1])for(let j=0;j<3;j++){
  const len=10-j*2,u=x+s*(r+len),v=y-sin(scene.flapAngle+.376)*len+j*2
  line(x+s*r,y+j,u,v,ink,4)
  line(x+s*r,y+j-1,u,v-1,white,3)
 }
 const col=wharf.inks[scene.n]
 edge(x-r,y-h,2*r+1,2*h+1,cream,col)
 for(let j of [-1,1])line(x+j*r,y-h,x,y+1,col)
 oval(x,y+1,2,2,red);box(x+r-4,y-h+1,3,3,yellow)
}
function pixelPicnic(x,y,sold){
 const c=S.club,n=c?.donated||0,menu=c?.table||[]
 edge(x-22,y-11,45,24,'#f26747',brown)
 for(let i=0;i<5;i++)for(let j=0;j<4;j++)if((i+j)%2===0)box(x-21+i*9,y-10+j*6,i===4?6:8,j===3?3:5,cream)
 const start=x+(sold?-3:-15),step=sold?7:10
 for(let j=0;j<Math.floor(n/3);j++){
  const u=start+j*step,v=y-15,fur=['#a96346','#99643d','#7cba5b','#cc6b38'][j]
  oval(u,v+4,3,3,[yellow,green,lagoon,'#b0568b'][j])
  for(let b of [-1,1])box(u+b*3-1,v-(j===3?6:4),2,j===3?4:2,fur)
  oval(u,v,4,3,brown);oval(u,v,3,3,fur);box(u-1,v,3,2,cream)
  if(j===2)box(u-2,v-4,5,2,green)
  for(let b of [-1,1])box(u+b*2,v-1,1,2,ink)
  box(u,v,1,1,brown)
 }
 if(!n&&S.n>=2)for(let row of [0,1])for(let i=0;i<row+2;i++){
  const u=x+(sold?12:0)+(i-(row+1)*.5)*(sold?6:10),v=y-4+row*9
  oval(u,v+2,sold?4:6,3,white)
  pixelRoll(u,v,+(S.sunny?.rolls?.[row*2+i]??row),sold?4:5)
 }
 for(let j=0;j<n;j++){
  const u=start+step*(j%4),v=y-4+Math.floor(j/4)*7
  oval(u,v+2,sold?3:4,2,brown);oval(u,v+1,sold?3:4,2,white)
  farmFruit(u,v-1,menu[j-n+menu.length])
 }
 if(sold)furniture(349,217,sold,0,[23,16,19,23,16][sold.f],18)
}
function clubCounter(x,y,kind){
 shadow(x,y,14,4)
 if(kind==='gifts'){
  edge(x-11,y-32,23,33,red,brown,2);box(x-7,y-21,15,2,ink)
  edge(x-8,y-32,17,10,white,brown)
  for(let i of [-1,1])line(x,y-25,x+i*7,y-30,red)
  box(x-1,y-26,3,3,yellow)
  for(let j=0;j<8;j++){
   const u=x-8+j%4*4,v=y-16+Math.floor(j/4)*5
   box(u,v,3,4,brown)
   if(S.club?.mail.includes(j)){box(u,v,3,4,yellow);box(u+1,v+1,1,2,white)}
  }
  return
 }
 edge(x-11,y-13,23,14,'#a7572d',brown);edge(x-13,y-17,27,6,wood,brown)
 box(x-11,y-16,23,2,cream)
 if(kind==='stall'){
  for(let i of [-10,10])edge(x+i-1,y-32,3,16,wood,brown)
  edge(x-14,y-34,29,7,cream,brown)
  for(let j=-2;j<=2;j++)box(x-2+j*5,y-33,5,6,j%2?'#74c649':cream)
  for(let i=0;i<3;i++){
   const u=x+(i-1)*8,n=S.club?.food[i]||0
   edge(u-4,y-17,9,5,'#da8f4a',brown);box(u-2,y-16,5,1,produceColors[i])
   if(n)farmFruit(u,y-19,i)
   if(n>1)box(u-2,y-21,5,1,produceColors[i])
   if(n>2)farmFruit(u+1,y-23,i)
  }
 }else{
  edge(x-11,y-34,23,20,ink,brown)
  for(let i=0;i<3;i++){
   const u=x-6+i*6,n=S.club?.wins.filter(v=>Math.floor(v/5)===i).length||0
   oval(u,y-30,2,2,n===5?yellow:[red,'#90d148',lagoon][i])
   for(let j=0;j<5;j++)box(u-2,y-19-j*2,5,1,j<n?yellow:'#8c99b1')
  }
  for(let i=0;i<3;i++)box(x-9+i%2,y-17-i*2,11,2,['#a75182',yellow,red][i])
  box(x+4,y-20,5,5,lagoon);line(x+6,y-20,x+8,y-25,yellow)
 }
}
function station(p,accent){
 const x=round(p.x*uu),y=round(p.z*vv)+7,r=round(p.w*uu/2)-2
 if(['gifts','stall','clubdesk'].includes(p.kind))return clubCounter(x,y,p.kind)
 if(p.kind==='plant')return plant(x,y)
 if(p.kind==='picnic')return table(x,y,true)
 shadow(x,y,r+1,4)
 if(p.kind==='wardrobe'){
  edge(x-r,y-38,r*2+1,39,wood,brown,2)
  edge(x-r-1,y-40,r*2+3,6,'#eda151',brown)
  windows(x-9,y-32,14,26);box(x+6,y-20,3,4,yellow)
  return
 }
 if(p.kind==='oven'){
  edge(x-r,y-33,r*2+1,34,'#fcab73',brown,2)
  for(let i=0;i<5;i++)for(let j=0;j<4;j++)edge(x-r+2+i*9,y-31+j*7,10,8,'#d36a46',brown)
  oval(x,y-15,17,13,ink);box(x-17,y-15,35,12,ink)
  for(let u of [-9,0,9]){oval(x+u,y-10,4,4,yellow);line(x+u-2,y-12,x+u,y-10,cream)}
  edge(x-r-1,y-6,r*2+3,5,wood,brown)
  if(S.sunny?.rolls)pixelTray(x,y-35,S.sunny.rolls)
  return
 }
 edge(x-r,y-14,r*2+1,15,wood,brown,2)
 edge(x-r-1,y-19,r*2+3,10,cream,brown)
 box(x-r+2,y-8,r*2-3,3,accent)
 if(p.kind==='mail'||p.kind==='shop'){
  edge(x-r,y-37,r*2+1,21,wood,brown)
  for(let i=-r+3;i<r-10;i+=13)for(let j of [-32,-22]){
   edge(x+i,y+j-4,12,9,cream,brown)
   if(p.kind==='mail')envelope(x+i+5,y+j)
   else{oval(x+i+5,y+j,5,3,'#ef9945');box(x+i+4,y+j-2,2,3,white)}
  }
  for(let i=0;i<13;i++)box(x-r+i*6,y-39,6,5,i%2?accent:cream)
  if(p.kind==='mail'&&S.n===12){
   edge(x-12,y-53,25,16,yellow,ink,1)
   for(let j of [-1,1])line(x+j*10,y-51,x,y-43,red,2)
   star(x,y-44,white)
  }
  if(p.kind==='mail')for(let i=0;i<3;i++)if(wharf.earned(i)){
   const u=x+(i-1)*13
   oval(u,y-33,5,5,wharf.inks[i]);line(u-3,y-33,u-1,y-31,white);line(u-1,y-31,u+2,y-35,white)
  }
 }else if(p.kind==='album'||p.kind==='awards'){
  edge(x-r,y-33,r*2+1,25,accent,brown)
  for(let u of [-6,0,6]){box(x+u-2,y-13,5,3,brown);box(x+u-1,y-18,3,6,yellow)}
  if(p.kind==='album'){edge(x-8,y-29,17,13,blue);box(x-6,y-28,2,11,white);star(x+2,y-22,yellow)}
  else{oval(x,y-23,8,8,brown);oval(x,y-23,7,7,yellow);star(x,y-23,white)}
 }else if(p.kind==='desk'){
  edge(x-9,y-21,13,11,white);line(x-6,y-14,x,y-17,red,2);edge(x+5,y-24,6,12,mint)
  for(let i=0;i<3;i++)box(x+5+i*2,y-29-i,2,6,[red,yellow,blue][i])
 }else if(p.kind==='counter'){
  for(let i=-19;i<16;i+=14){edge(x+i,y-26,12,13,'#ffb154',brown);box(x+i+5,y-25,2,11,cream);box(x+i+1,y-21,10,2,cream)}
  envelope(x+18,y-13)
 }else if(p.kind==='police'){
  edge(x-20,y-28,22,14,'#bfe6ac',brown);line(x-17,y-19,x-2,y-26,white,2);findIcon(27,x+12,y-21)
 }else if(p.kind==='paint'){
  edge(x-21,y-33,22,22,white,brown);oval(x-6,y-27,3,3,yellow);shape(x,y,[[-19,-13],[-11,-26],[-2,-13]],mint)
  for(let i=0;i<3;i++)edge(x+2+i*6,y-21,6,9,[red,blue,yellow][i])
 }else if(p.kind==='doctor'){
  edge(x-20,y-29,23,18,white,blue);heart(x-9,y-20,red)
  for(let u of [8,18])oval(x+u,y-25,4,4,brown)
  oval(x+13,y-21,7,7,wood);for(let u of [10,15])box(x+u,y-23,2,2,ink);box(x+12,y-19,3,1,brown)
 }
 if(S.room==='jobs')jobPixels(p.kind,x,y)
}
function jobPixels(kind,x,y){
 const i=['police','paint','doctor'].indexOf(kind)
 const j=S.jobs,w=j?.wins
 if(!w||i<0)return
 for(let n=0;n<3;n++){
  const u=x+8*(n-1),got=w[dutyBook.cases[i][n]]
  oval(u,y-6,3,3,brown);oval(u,y-6,2,2,got?yellow:purple)
  if(got)box(u-1,y-7,2,2,white)
 }
 if(i===0){
  if(w.P1){
   edge(x-16,y-31,9,5,white,brown)
   edge(x-20,y-28,17,14,red,brown)
   edge(x-21,y-28,19,7,yellow,brown)
   for(let s of [-1,1])shape(x-12+5*s,y-18,[[0,-2],[2,0],[0,2],[-2,0]],mint)
   oval(x-12,y-24,4,4,'#273757')
   shape(x-12,y-25,[[-2,2],[0,-2],[2,2]],white)
   box(x-14,y-22,5,1,white)
  }
  if(w.P2)for(let n=0;n<5;n++)box(x-22+n*5,y-13,3,2,white)
  if(w.P3){for(let s of [-1,1])oval(x+12+s*4,y-27,4,3,red);oval(x+12,y-27,2,2,yellow)}
 }else if(i===1){
  if(w.A1)for(let u of [-20,20])for(let n=0;n<3;n++)box(x+u,y-10+n*3,2,2,['#a0d7fe',mint,yellow][n])
  if(w.A2){
   edge(x+9,y-22,16,11,'#273757',brown)
   box(x+11,y-19,4,4,white);line(x+17,y-17,x+22,y-17,cream,1)
   for(const n of j.corners||[0,3])box(x+(n%2?22:10),y+(n>1?-14:-21),2,2,yellow)
  }
  if(w.A3&&j.mural){
   edge(x-25,y-36,37,23,wood,brown)
   dutyBook.miniature(j.mural,(u,v,w,c)=>box(x-24+u,y-35+v,w,1,c))
  }
 }else{
  if(w.D01)for(const u of [8,16])box(x+u,y-21,2,1,pink)
  if(w.D02){
   edge(x-20,y-27,22,13,ink,blue)
   for(let j=0;j<3;j++)box(x-17+j*6,y-22,4,4,[yellow,mint,pink][j])
  }
  if(w.D03)oval(x+13,y-14,9,3,pink)
 }
}
const workPixels=mirrorOnly?null:workroomPixels({box,edge,oval,soft,line,shape,star,heart,envelope,ink,brown,wood,white,cream,red,yellow,tree,bush,lamp,shadow,shine,boat,foothills})
function roomInterior(){
 const accent={post:blue,bakery:'#dd6337',jobs:purple,cottage:look.house?.color||'#269d93'}[S.room]
 // Open-front room, bay window, stitched mat, hearth or desk.
 edge(161,53,239,176,wood,brown,3)
 if(S.room!=='cottage')workPixels.wall(S.room)
 else{
 edge(164,57,233,50,'#ffdea4',brown,2)
 for(let x=168;x<396;x+=9)box(x,60,1,42,'#f7bc7d')
 edge(161,53,239,8,accent,ink);box(163,55,235,2,'#ffffff5e')
 edge(166,85,229,19,accent,brown)
 for(let x=169;x<394;x+=7)box(x,88,1,16,'#00003c22')
 edge(166,84,229,5,cream,brown)
 edge(235,61,90,31,cream,brown,2)
 box(239,63,82,23,'#83dff6');box(239,75,82,13,lagoon)
 for(let x=244;x<319;x+=7)box(x,76+rnd(10),6,1,white)
 for(const x of [242,311]){oval(x,72,5,5,'#408997');box(x-5,75,11,3,'#96e5ee')}
 shape(279,80,[[-13,0],[12,0],[9,4],[-10,4]],red);shape(279,80,[[-9,-2],[-1,-14],[-1,-2]],cream)
 for(const x of [238,264,294,319])edge(x,62,4,28,white,brown)
 for(const x of [228,320]){edge(x,61,12,32,accent,brown);box(x+2,64,2,26,'#ffffff48');box(x-1,77,14,3,yellow)}
 }
 for(let j=0;j<12;j++){
  let z=100+j*10
  box(168,z,224,10,['#ffd69b','#ffca87','#ffd096'][j%3]);box(168,z,224,1,'#e1995a')
  for(let x=169+(j%3)*18;x<390;x+=56){box(x,z+1,1,9,'#e4985b');box(x+2,z+3,1,1,brown)}
  for(let n=0;n<8;n++)box(169+rnd(208),z+2+rnd(6),rnd(12)+2,1,'#ffdfaa')
 }
 shape(280,101,[[-42,0],[42,0],[19,49],[-69,49]],'#fff9cc5e')
 for(let side of [-1,1]){
  const x=side<0?161:391;edge(x,57,10,166,wood,brown,2)
  box(x+2,59,3,161,'#f5ad61');edge(x-1,216,12,10,cream,brown)
 }
 // Furniture grid is 28 × 20 pixels per tile and maps exactly to roomProps.
 workPixels.carpet(S.room,accent)
 if(S.room==='cottage'&&look.house?.patch)swatch(look.house.patch,264,148,4)
 for(let side of [-1,1])edge(side===1?306:167,217,87,8,wood,brown)
 // Three lower treads on the reserved entrance tiles, with a brass lip.
 for(let i=0;i<4;i++){
  const z=round(200+i*(floorboards.run*vv+11*floorboards.drop))
  edge(252,z,56,9,i%2?'#eea464':'#f6be77',brown)
  box(253,z+6,54,2,'#ffe7ad')
  for(const x of [255,301]){box(x,z+1,4,6,accent);box(x+1,z+4,2,2,yellow)}
  if(i%2)shape(280,z+4,[[-5,-2],[5,-2],[0,2]],cream)
 }
 if(S.room==='cottage'){
  edge(195,91,33,4,wood,brown)
  for(let j=0;j<3;j++){
   const v=S.club?.beds[j]||0,h=cropStage(v),x=201+j*10
   edge(x-3,85,7,7,red,brown);box(x-4,85,9,2,cream)
   if(h){
    line(x,85,x,83-h,green,1)
    box(x-3,81,3,2,mint);box(x,80,4,2,green)
    if(h===3)farmFruit(x,77,cropKind(v))
    else box(x-1,80-h,3,3,h===2?blue:produceColors[cropKind(v)])
   }
  }
  for(let j=0;j<9;j++)box(199+j*3,92,2,2,j<(S.club?.full||0)?yellow:brown)
  if(S.skyModel){
   edge(298,61,33,33,ink,brown)
   edge(296,92,38,4,yellow,brown)
   c.drawImage(islandNotes.pixel(S.skyModel,-.11),298,60,34,34)
  }
  if(S.memento){
   edge(229,61,33,33,ink,brown)
   edge(227,92,38,4,yellow,brown)
   c.drawImage(pixelModel(venues[S.memento],-.11),229,60,34,34)
  }
  for(let i=0;i<12;i++){
   let x=(i>=6?338:184)+(i%6)*8
   edge(x-3,68,7,10,i<S.n?yellow:'#fac888',brown)
   if(i<S.n)box(x-1,71,3,4,[mint,red,blue][i%3])
  }
 }
 const props=roomProps().map(p=>({z:p.z,draw:()=>station(p,accent)}))
 if(S.room==='cottage')for(const p of look.floor||[]){
  const {cells,r,design}=p
  const {x,z,w,d}=footprint(cells),y=(z+d/2)*vv-2
  props.push({z:y/vv,draw:()=>furniture(x*uu,y,design,r,w*uu,d*vv)})
 }
 props.sort((a,b)=>a.z-b.z).forEach(p=>p.draw())
}
// Cache each tall building separately. Behind a roof its opacity drops,
// while all hand-drawn finds and actors remain on the top layer.
let roofs=[],treasures=[],room=''
const frameLayer=mirrorOnly?null:tile(W,H), frame=frameLayer?.getContext('2d',{alpha:false})
const portraitLayer=tile(60,62),portraitBrush=portraitLayer.getContext('2d')
function sprite(w,h,paint){
 const page=tile(w,h),previous=c
 c=page.getContext('2d');c.imageSmoothingEnabled=false;paint();c=previous
 return page
}
function building(x,z,r,paint,height=90,entry=null){
 const image=sprite(r*2+2,140,()=>paint(r,124))
 if(Array.isArray(entry))entry={x:entry[0],hinge:entry[1]}
 roofs.push({image,x,z,r,height,entry})
}
function paintRoofs(x,y,time){
 for(const o of roofs){
  // A north/south match on its own used to wash out houses on the
  // opposite shore. Only fade under the actual height of this sprite.
  const fade=(u,v)=>max(0,min(1,(o.r+8-abs(u-o.x))/6,(o.z-v-7)/6,(v-o.z+o.height+6)/9))
  const k=max(fade(x,y),crew.on?fade(crew.x*uu,crew.z*vv):0)
  c.globalAlpha=1-k*.7
  c.drawImage(o.image,o.x-o.r,o.z-124)
  o.entry?.animate?.(time,o.x,o.z)
  if(o.entry&&!S.calm){
   const angle=portSwing(o.entry.x,o.entry.hinge,1,o.entry.reach)
   if(o.entry.pair){
    const right=portSwing(o.entry.x,o.entry.hinge,-1,o.entry.reach)
    if(angle>.1||right<-.1)pairedPanes(o.x,o.z,angle,-right,o.entry.pair)
   }else if(angle>.1)swingPane(o.x,o.z,angle)
  }
  c.globalAlpha=1
 }
}
function foothills(x,y,k){
 const color=['#419c99','#4fb286','#37939c'][k]
 oval(x,y+4,38,8,'#91ebdb');oval(x,y,32,7,'#fff6c9')
 for(let j of [-19,0,19]){
  let h=(j?8:14)+rnd(16)
  oval(x+j,y-4,15,h,'#38878d');oval(x+j-1,y-7,14,h-1,color)
  oval(x+j-4,y-h-3,8,6,'#83cd8b');oval(x+j-6,y-h-6,4,4,'#a6dd9c')
 }
 for(let i=0;i<4;i++){
  let u=x-10+i*7,h=6+rnd(14)
  box(u,y-h,6,h,'#f9dfa8');box(u+4,y-h,2,h,'#d59176');box(u-1,y-h-1,7,1,'#fff3cc')
  for(let j=1;j<h/3;j++)box(u+1,y-j*3,2,1,'#60a2a5')
 }
 box(x-16,y+5,43,1,white)
}
function boardingGate(x,y){
 const color=d<2?blue:mint
 for(let u of [x-30,x+30]){
  shadow(u,y,7,3);edge(u-3,y-34,7,35,cream,brown,2)
  edge(u-5,y-9,11,10,color,ink);box(u-4,y-6,9,2,white)
  edge(u-4,y-38,9,6,yellow,brown)
 }
 for(let s of [-1,1]){
  const u=x+30*s
  edge(u-7,y-28,15,14,color,ink)
  line(u+s*2,y-25,u-2*s,y-21,white,2);line(u-2*s,y-21,u+s*2,y-17,white,2)
  box(u-2,y-37,3,2,white)
 }
 for(let j of [-8,-2]){line(x-6,y+j,x,y+j+3,cream,2);line(x,y+j+3,x+6,y+j,cream,2)}
 line(x-30,y-38,x-30,y-49,brown,2)
 shape(x-30,y-49,[[-1,-1],[-22,4],[-22,9],[-1,9]],ink)
 shape(x-30,y-49,[[-2,0],[-21,5],[-21,8],[-2,8]],red)
 box(x-10,y-46,4,5,cream);box(x-18,y-44,3,3,cream)
}
// A public entrance has glazed windows and a step. A stall keeps its
// open counter. The two roof medallions match the models on the shore.
function workShed(x,y,orchard){
 const [dark,ridge,pigment,light]=orchard
  ?['#175047','#167d67','#3cad84','#77e2a3']
  :['#863934','#d75c28','#f89537','#ffd15f']
 shadow(x,y,44,6)
 edge(x-38,y-37,77,38,'#ffe7a3',brown,2)
 box(x-36,y-33,73,13,'#d68b4f');box(x-36,y-6,73,5,'#b66935')
 for(let h of [-1,1]){
  const u=x+h*24
  box(x+35*h-1,y-31,3,31,dark)
  windows(u-8,y-25,17,17)
  edge(u-11,y-8,23,7,wood,brown);box(u-9,y-5,18,1,'#ffc77f')
  for(let j=-2;j<=2;j++){
   const a=u+4*j
   oval(a,y-10,3,3,green)
   flower(a,y-7-(abs(j)&1),!j?yellow:j%2?white:pink)
  }
  if(!orchard&&h===1){
   edge(u-8,y-22,17,15,cream,brown)
   findIcon(20,u,y-15)
  }
  const r=x+h*13
  edge(r-2,y-18,5,8,yellow,brown)
  box(r-1,y-16,2,3,cream)
  shape(r,y-17,[[-4,0],[0,-5],[4,0]],dark)
 }
 gate(x,y)
 edge(x+19,y-70,12,15,wood,brown);edge(x+17,y-73,16,5,cream,brown)
 for(let j=0;j<7;j++){
  const w=31+2*j,v=y-63+j*5
  edge(x-w,v,2*w+1,9,pigment,dark)
  box(x-w+1,v+1,2*w-1,1,light);box(x-w+1,v+5,2*w-1,3,ridge)
  for(let i=-w+6+(j%2)*4;i<w-2;i+=9){
   box(x+i,v+2,1,4,ridge);box(x+i-1,v+2,1,3,light)
  }
 }
 for(let j=-5;j<=5;j++){
  const u=x+j*7,h=j%2?white:pigment
  oval(u,y-25,4,4,dark);oval(u,y-26,3,4,j%2?cream:ridge)
  box(u-3,y-29,7,5,h);box(u-3,y-28,7,1,j%2?white:light)
 }
 edge(x-42,y-34,85,6,ridge,dark);box(x-40,y-33,81,1,light)
 const v=y-45
 oval(x,v+1,15,15,dark)
 if(orchard){
  oval(x,v,14,14,ridge);oval(x,v,12,12,cream)
  oval(x,v+3,6,6,'#e28019');oval(x,v+2,6,5,'#ffa41f')
  oval(x-1,v-2,4,5,yellow);box(x-3,v,2,2,white)
  line(x-1,v-5,x-2,v-9,brown,2)
  line(x+1,v-7,x+3,v-9,green,3);box(x+4,v-9,3,2,green)
 }else{
  oval(x,v,14,14,red);oval(x,v,12,12,'#ff8365')
  for(let j of [-1,1]){
   edge(x+j*11-3,v-3,7,7,cream,brown)
   edge(x-3,v+j*11-3,7,7,cream,brown)
  }
  oval(x,v,10,10,ink);oval(x,v,9,9,'#499eca')
  shell(x,v+5)
 }
}
function booth(x,y,w,col){
 shadow(x,y,w+3,5);edge(x-w,y-29,2*w+1,30,'#ffdf9e',brown,2)
 edge(x-w+6,y-21,w*2-11,14,ink,brown,2)
 edge(x-w+4,y-10,w*2-7,5,wood,brown)
 for(let j=0;j<8;j++){
  let width=round((2*w+6)/8),u=x-w-3+j*width
  box(u,y-30,width,8,j%2?cream:col);oval(u+width/2,y-23,width/2,3,j%2?cream:col)
 }
 edge(x-w-3,y-33,w*2+7,5,col,brown)
}
function umbrella(x,y,col){
 shadow(x,y,17,5);edge(x-2,y-27,5,28,wood,brown)
 oval(x,y-24,20,9,brown);oval(x,y-25,19,8,col)
 shape(x,y,[[-13,-20],[0,-34],[-3,-18]],white);shape(x,y,[[4,-18],[0,-34],[13,-20]],white)
}
function south(){
 const sell=look.displays||[]
 for(let u of [2,5,8,12,15,24,27,31,36,39])tree(u*uu,32,u===5||u===31?2:u%2)
 for(let u of [13.8,26.8]){
  tree(u*uu,60);if(u===13.8)u=11.84;bush(u*uu,227)
  for(let i=-2;i<=2;i++)flower(u*uu+5*i,220+abs(i),i%2?cream:pink)
 }
 for(const [x,z] of quayTrees)tree(x*uu,z*vv,x<20?2:1)
 for(let u of [21,540]){
  edge(u-2,53,6,80,wood,brown)
  for(let j=0;j<8;j++){edge(u-3,54+j*10,7,8,cream,brown);box(u-2,55+j*10,5,2,'#ffc364')}
 }
 for(let u of [105,455])soft(u-17,128,34,38,7,'#ffdfa5')
 for(const x of frontLots)soft(x*uu-20,(promenadeZ-4.1)*vv,40,62,7,'#f6cd78')
 garland(146,82,252,49);garland(305,49,418,82)
 building(280,78,40,lighthouse,115)
 building(105,131,62,(x,y)=>{
  hut(x,y,true)
  for(let j=0;j<4;j++)edge(x+34+j*8,y-31,9,8,j%2?blue:'#83e2ec',ink)
  box(x+59,y-25,2,11,brown);box(x+56,y-14,5,2,brown)
  if(S.n>=1)for(let k=0;k<3;k++)envelope(x+19+k*10,y-6)
 },81,doors.post)
 building(455,131,57,(x,y)=>hut(x,y,false),81,doors.bakery)
 building(round(doors.cottage[0]*uu),promenadeZ*vv,40,(x,y)=>cottage(x,y,look.house),69,doors.cottage)
 building(round(doors.jobs[0]*uu),promenadeZ*vv,40,(x,y)=>cottage(x,y,{color:purple,f:2,deco:6},true),63,doors.jobs)
 postbox(finds[0].x*uu,finds[0].z*vv);bench(finds[2].x*uu,finds[2].z*vv);pixelPicnic(364,210,sell[1]);plaque(finds[4].x*uu,finds[4].z*vv-5);plant(392,136)
 edge(208,53,5,28,wood,brown);bell(210,60)
 edge(335,68,3,33,wood,brown);shape(337,69,[[0,0],[15,5],[0,10]],red)
 edge(290,268,9,14,wood,brown);edge(288,264,13,6,cream,brown)
 for(let i=0;i<3;i++)line(299,269+i,319,266+i,i===1?cream:brown)
 if(sell[2]){
  const design=sell[2],x=246,y=105
  edge(x-13,y-6,27,7,wood,brown);edge(x-10,y-17,21,11,cream,brown);box(x-2,y-13,5,7,wood)
  if(design.f===0)oval(x,y-17,11,9,design.color)
  else if(design.f===1)shape(x,y,[[-13,-17],[0,-29],[13,-17]],design.color)
  else{box(x-9,y-24,19,8,design.color);box(x-5,y-28,11,6,design.color)}
  edge(x-13,y-21,27,9,design.color);swatch(design.patch,x-4,y-21)
  if(design.deco===6)for(let u of [-7,7])oval(x+u,y-10,2,2,blue)
  if(design.deco===7)for(let i=-4;i<=4;i++)box(x+i*2,y-13,2,2,i%2?white:red)
  if(design.deco===8){box(x+6,y-32,1,15,brown);box(x+7,y-32,6,4,red)}
 }
}
// Workshop changes at walking scale. This is the same inlet polyline,
// coloured window, vane and speed that the three-dimensional street uses.
function orchardWork(){
 const a=S.craft||{}
 if(S.n>=4&&a.flow){
  const route=inletTrack(a.flow)
  for(let j=1;j<route.length;j++){
   const [x,z]=route[j-1],[u,v]=route[j]
   for(const [r,c] of [[6,'#778b65'],[4,'#279ec3'],[2,'#79e4ef']])line(x*uu-r/2,z*vv-r/2,u*uu-r/2,v*vv-r/2,c,r)
   oval(x*uu,z*vv,4,3,green);oval(x*uu,z*vv,2,1,yellow)
  }
 }
 if(S.n>=5||a.wrap!=null)for(let j=0;j<3;j++){
  const kind=(j+(a.wrap||0))%3
  const x=338+j*13,y=87
  if(S.n>=5){
   const u=352+11*j
   edge(u-5,201,11,9,'#fead50',brown)
   for(let h of [-2,2])farmFruit(u+h,201,1)
   box(u-3,204,7,4,cream)
   if(!kind)for(let h of [-2,0,2])box(u+h,205+(h===0),1,1,brown)
   if(kind===1)for(let h of [-2,0,2])line(u+h,206,u+h+1,205,green)
   if(kind===2)box(u-1,205,3,2,'#e97a29')
  }
  edge(x-6,y-4,13,10,'#ffad4e',brown)
  for(let s of [-1,1])farmFruit(x+s*3,y-4,1)
  box(x-4,y,9,5,cream)
  if(kind===0)for(let [u,v] of [[0,3],[-2,1],[2,1]])box(x+u,y+v,1,1,brown)
  if(kind===1)for(let u of [-3,0,3])line(x+u,y+3,x+u+1,y+1,green)
  if(kind===2)oval(x,y+2,2,1,'#ffac36')
 }
 if(S.n>=6||a.sky!=null){
  for(let x of [291,325])edge(x-1,13,4,36,wood,brown)
  edge(288,11,42,5,wood,brown)
  if((a.sky??2)===0){oval(308,7,10,10,wood);oval(308,7,9,9,yellow)}
  else for(let i=-2;i<=2;i++){
   oval(308+i*8,6+i*i,8,6,'#58c2c6');oval(308+i*8,4+i*i,8,6,cream)
  }
 }
}
function orchardMoving(a){
 if(S.n>=4){
  const path=inletTrack(shoreGames.get('flow'))
  for(let i=0;i<6;i++){
   const [x,z]=waterAt(a*.152+.157*i,path)
   if(z<5.9||z>8.04||x>18)box(x*uu-2,z*vv-1,5,2,white)
   const f=(.481*i+1.087*a)%1
   oval(213+i*8,106+13*f-10*sin(f*PI),2,2,i%2?white:'#59e1ff')
  }
 }
 if(S.n>=6||S.craft?.sky!=null){
  const mode=S.craft?.sky??2
  if(mode===1)for(let i=0;i<5;i++)box(300+13*sin(a*.565+1.343*i),25-i*3,14,2,white)
  if(mode===2)for(let i=0;i<12;i++){
   const [x,y,z]=rainDrop(i,a,S.calm)
   box(x*uu,Math.max(15,z*vv-y*11),2,4,'#339bdf')
  }
 }
}
function paintedSign(x,y,d,tint,icon){
 edge(x-2,y-3,5,13,wood,brown)
 edge(x-12,y-13,24,10,tint,brown)
 shape(x,y,[[9*d,-16],[18*d,-8],[9*d,-1]],brown)
 shape(x,y,[[10*d,-14],[16*d,-8],[10*d,-3]],tint)
 line(x,y-9,x+10*d,y-9,cream,2)
 for(const j of [-1,1])line(x+8*d,y-9+2*j,x+11*d,y-9,cream,2)
 const u=x-d*7,v=y-9
 oval(u,v,7,7,brown);oval(u,v,6,6,cream)
 if(icon==='pier'){
  box(u-4,v+1,9,2,blue);box(u,v-4,1,6,brown)
  shape(u,v,[[1,-4],[4,0],[1,0]],red)
  box(u-3,v-1,3,2,lagoon)
 }else if(icon==='air'){
  line(u-3,v-4,u+3,v+3,green,2)
  line(u-3,v+3,u+3,v-2,green,2)
  box(u+3,v+3,2,2,'#fa9730')
  edge(x-10,y-25,21,10,purple,brown)
  box(x-7,y-21,6,4,cream);box(x-5,y-19,2,2,wood)
  shape(x,y,[[-8,-21],[-4,-25],[0,-21]],red)
  line(x+1,y-23,x+6,y-19,cream,2)
  box(x+5,y-22,2,5,cream);box(x+3,y-19,4,2,cream)
 }else{
  oval(u,v,4,4,red);oval(u,v,3,3,cream)
  for(let i=0;i<6;i++)box(u+4*cos(i*PI/3),v+4*sin(i*PI/3),2,2,i%2?purple:red)
  oval(u,v,1,1,yellow)
 }
}
function pearlWork(){
 const a=S.craft||{}
 if(S.n>=7)for(const [x,z,d,tint,kind] of strandSigns)paintedSign(round(x*uu),round(z*vv)-9,d,tint,kind)
 if(S.n>=8||a.pane){
  const pat=a.pane||paneDefault
  edge(232,48,41,38,'#285a74',wood,2)
  for(let i=0;i<8;i++){
   const col=i%2?cream:pink
   box(229+i*6,44,6,7,col);oval(232+i*6,51,3,2,col)
  }
  box(228,43,50,2,brown)
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   const col=shoreGlass[glassCell(pat,i,j)],u=236+i*8,v=54+j*8
   box(u,v,7,7,col);box(u+1,v+1,2,2,white)
   for(let s of [-1,1]){
    const x=236+s*19+i*8,y=119+j*6
    box(x,y,8,6,cream);box(x,y,7,5,col)
   }
  }
  for(let u of [232,272]){
   for(let j of [-1,1]){
    oval(u+j*3,67,2,4,purple);oval(u+j*3,70,2,2,'#ad65cb')
    box(u+j*4,66,1,2,yellow)
   }
   oval(u,69,1,3,ink)
  }
 }
 if(S.n>=7||a.pane){
  for(const [i,col] of glassPier.lights().entries()){
   const x=236+i*11,y=(S.n>=8||a.pane?54:78)-round((i-1.5)**2)
   box(x-1,y-7,3,13,brown)
   oval(x,y,4,5,ink);oval(x,y,3,4,col)
   box(x-1,y-2,1,2,white);box(x-1,y+5,3,2,yellow)
  }
  edge(227,96,51,7,yellow,brown)
  for(let i=0;i<10;i++)box(228+i*5,102,5,4,i%2?cream:green)
  for(let i of [-1,1])line(241,89,241+6*i,97,brown,2)
  if(S.n<9){
   edge(257,89,11,9,green,brown)
   box(257,91,11,2,yellow);oval(262,88,2,2,pink)
  }
 }
}
function deskPlay(a){
 if(S.n>=7){
  const x=241,y=88
  oval(x,y,10,10,brown);oval(x,y,9,9,'#fff6c8')
  for(let i=0;i<8;i++){
   const turn=i*PI*.25-(S.calm?.26:a*.731)
   const u=x+round(cos(turn)*9),v=y+round(sin(turn)*9)
   line(x,y,u,v,blue)
   oval(u,v,2,2,fair[i%4]);box(u,v,1,1,cream)
  }
  oval(x,y,4,4,red);oval(x,y,2,2,yellow)
 }
 if(S.n>=8||S.craft?.pane)for(let j of [-1,1]){
  const x=252+j*19+round(10*sin(a*.828))*j,y=131+round(8*cos(a*.828))
  box(x-2,y,5,1,white);box(x,y-2,1,5,white)
 }
 if(S.n>=9){
  const x=263,p=S.calm?0:round(1.87*sin(a*5.417)),y=91-round(2*strandScore(a).pulse)
  for(let j of [-1,1]){
   line(x+j*2,y,x+j*4,y+4-p*j,brown,2)
   line(x,y+6,x+j*9,y+4-p*j,wood,2)
  }
  line(x-4,y+p,x+5,y-p,brown,4)
  oval(x,y,7,3,brown);oval(x,y,6,2,cream)
  box(x-2,y-3,5,5,red);box(x,y-1,2,2,yellow)
  line(x-7,y-1+p,x-11,y+2+p,red,2)
  line(x+3,y-2,x+4,y-7-p,pink,4)
  edge(x+3,y-10-p,7,8,cream,brown)
  edge(x+8,y-7-p,5,5,'#ffac93',brown)
  box(x+5,y-11-p,2,3,cream);box(x+7,y-8-p,1,2,ink)
 }
}
function ticketWindow(a){
 const p=crabWelcome(a)
 const x=429,y=round(115-p.bounce*11)
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)oval(x+(3+i*2)*s,y+2,2,1,red)
  const ang=s===-1?p.left:p.right,u=x+s*round(6+cos(ang)*5),v=y-round(sin(ang)*5)
  line(x+5*s,y+1,u,v,red,2)
  oval(u,v,3,3,brown);oval(u,v,2,2,red)
  for(let j of [-1,1])oval(u+2*s,v+j*2,2,1,red)
  box(u,v-2,1,1,white)
 }
 oval(x,y,8,5,brown);oval(x,y,7,4,'#ff7344')
 for(let s of [-1,1]){
  const u=x+s*5
  oval(u,y-4,3,3,brown);oval(u,y-4,2,2,cream)
  if(p.wink<.6)box(u-1,y-4,3,1,ink)
  else{oval(u,y-4,1,2,ink);box(u,y-5,1,1,white)}
 }
 box(x-2,y-8,5,4,blue);box(x-3,y-8,7,2,white);box(x,y-6,1,1,yellow)
 box(x-1,y+1,3,1,ink);box(x-2,y,1,1,ink);box(x+2,y,1,1,ink)
 edge(444,109,14,12,'#24a394',ink)
 box(447,111,8,2,yellow);box(446,115,10,1,ink)
 const feed=round(4+8*p.print)
 edge(447,116,9,feed,white,brown)
 box(450,117,3,3,red);box(449,113+feed,5,1,green)
 edge(423,122,19,9,green,ink);box(425,124,15,5,yellow)
 for(let j=-1;j<=1;j++)oval(432+j*2,126,1,2,j?pink:red)
}
function shoreToys(){
 for(let [i,x] of [3.91,15,28.5,34].entries()){
  const u=round(x*uu),col=fair[i]
  edge(u-5,213,11,10,col,brown)
  box(u-4,215,9,1,cream)
  if(!i){
   oval(u,212,7,6,red);oval(u,212,4,3,cream);oval(u,212,2,2,wood)
   box(u-1,207,3,2,cream);box(u-1,215,3,2,cream)
  }else if(i===1)for(let j of [-1,1]){
   edge(u+j*3-2,210,5,8,j===1?yellow:pink,brown)
   box(u+j*3,207,1,5,green)
  }else if(i===2)shell(u,219)
  else{
   box(u-5,211,11,2,yellow)
   line(u,211,u+3,204,red,2);box(u+1,205,5,2,red)
  }
  if(i===2)continue
  for(let s of [-1,1])for(let j=0;j<5;j++)box(u+6+s*15,226+2*j,2,1,col)
  box(u+1,226,11,10,cream)
  for(let j=0;j<5;j++)oval(u+6+3*cos(j*PI*.4),231+3*sin(j*PI*.4),1,1,col)
  oval(u+6,231,1,1,yellow)
 }
}
function musicArch(a){
 const beats=S.craft?.beats
 if(S.n<9&&!beats)return
 const score=strandScore(a)
 for(let x of [88,154])edge(x-1,109,3,41,wood,brown)
 edge(86,108,70,3,yellow,brown)
 for(let j=0;j<4;j++){
  const x=97+16*j+(score.step===j?round(4*score.pulse):0),n=+score.code[j],y=124-n*2
  line(97+16*j,111,x,y,brown)
  if(score.step===j&&score.pulse>.2)oval(x,y,8,8,cream)
  if(n===0){
   for(let u=-2;u<=2;u++)oval(x+u*2,y+u*u,2,5,u%2?pink:'#ffc8b5')
   box(x-3,y+6,7,2,yellow)
  }else if(n===2)star(x,y,purple)
  else{
   oval(x,y,4,5,'#199d8e');box(x-5,y+3,11,2,yellow)
   box(x-1,y+5,3,2,brown);box(x-2,y-2,2,1,white)
  }
 }
}
function hillWork(){
 if(S.n>=10||S.craft?.wind!=null){
  edge(96,146,4,42,wood,brown)
  edge(432,160,4,33,wood,brown);box(417,163,35,2,brown)
  shape(418,164,[[3,-6],[-6,0],[3,6]],red)
  for(let j of [-1,1])line(442,163,451,163+j*4,'#f9872f',3)
  oval(434,158,3,3,yellow)
 }
 if(S.n>=11){
  edge(223,23,3,26,wood,brown)
  edge(205,25,38,4,green,brown);oval(224,24,3,3,yellow)
  for(let s of [-1,1]){
   for(let j of [-1,1])line(224+s*13,26,224+s*13+j*6,39,brown)
   box(217+s*13,39,15,2,yellow)
  }
  const side=shoreGames.get('squares')?-1:1
  for(let u of [208,214])edge(224+(u-224)*side-2,34,5,5,blue,brown)
  edge(220+13*side,31,8,8,red,brown)
 }
 if(S.n>=12)for(let s of [-1,1]){
  const x=84+s*7
  edge(x-7,142,15,17,cream,'#613583',2)
  for(let j=0;j<3;j++)box(x-4,146+j*4,8-j,2,[red,green,blue][j])
 }
}
function hillMoving(a){
 const wind=S.n>=10||S.craft?.wind!=null
 if(wind)for(let i=0;i<27;i++){
  box(99+i,145+2*sin(i*.195-a*3.456*bayWind())+(1.4-bayWind())*i*.234,1,5,i%6<3?red:cream)
 }
 for(let s of [-1,1])for(let i=0;i<3;i++){
  const x=round((20+s*(6.617+i*3.498))*uu),y=219
  edge(x-1,218,3,23,wood,brown)
  for(let j=0;j<4;j++){
   const phase=PI*j*.5-.432+(wind?(1.41+i*.262)*bayWind()*a:0)
   const paint=[red,yellow,lagoon,pink][j]
   line(x,y,x+8*cos(phase),y+8*sin(phase),paint,3)
  }
  oval(x+1,y+1,2,2,cream)
 }
}

function orchard(){
 // The ruler and paired crossings stay visible before the channel fills.
 edge(210,8,43,212,'#6dcfd4',green,2)
 if(S.n<4)box(212,10,39,72,'#d9ab68')
 for(let j=0;j<48;j++){const v=12+rnd(204);box(214+rnd(27),v,7,1,v<82&&S.n<4?'#edd39e':'#caffff')}
 for(const h of [-1,1])for(let j=0;j<26;j++){
  if(j>5&&j<9||j>17&&j<24)continue
  const u=round(231+h*20),v=round(17+j*7.88)
  edge(u-3,v-5,7,9,j%2?'#aa9078':'#baad7f','#827655')
  box(u-2,v-4,4,2,'#e6d6a5')
  if(j%3===0){oval(u,v-3,4,2,green);oval(u-1,v-4,3,2,'#83c653')}
 }
 edge(204,60,68,5,wood,brown)
 for(const h of [-1,1]){
  const u=238+round(h*34)
  edge(u-3,59,7,41,wood,brown)
  line(u,85,u-h*19,62,brown,3);line(u+1,85,u-h*19,62,wood)
  edge(u-5,91,11,11,wood,brown)
  edge(u-4,55,9,5,green,brown)
  box(u-2,54,5,2,yellow)
  for(let v of [65,86])box(u-2,v,5,2,yellow)
 }
 edge(213,4,37,4,wood,brown)
 for(const u of [213,247]){
  edge(u-2,4,6,18,wood,brown);box(u-2,3,6,2,green);box(u,1,2,2,yellow)
 }
 const high=S.n>=4?5:13
 for(let j=0;j<3;j++)edge(215,high+j*3,32,4,'#f39b43',brown)
 for(let x of [220,240])box(x,high,2,10,green)
 oval(231,high+4,3,3,cream);oval(231,high+4,2,2,green)
 if(S.n>=4)for(let i=0;i<7;i++){
  box(216+4*i,15,4,10,i%2?lagoon:'#70e8e3')
  oval(217+4*i,24+i%2,3,2,white)
 }
 if(S.n>=6){
  for(let i of [-1,1])edge(230+i*19-1,129,4,26,wood,brown)
  for(let i=0;i<5;i++){
   const col=[purple,'#229575',yellow,'#ff8f37',red][i],r=11+2*i
   for(let j=-23;j<=23;j++)box(229+r*sin(j*.067),129-r*cos(j*.067),3,3,col)
  }
  for(let s of [-1,1])for(let j=-1;j<=1;j++){
   oval(230+s*18+j*4,128+j*j,4,4,'#66b4bf')
   oval(230+s*18+j*4,127+j*j,4,4,white)
  }
  edge(242,135,15,10,cream,brown)
  for(let s of [-1,1])line(249,141,249+s*6,137,'#a4593d')
  box(248,140,3,2,red);box(252,136,3,3,green)
 }
 for(let z of [61,158,174,190])for(let i=0;i<4;i++){
  const v=z+i*4
  edge(208,v,46,5,'#f7b466',brown)
  box(209,v+1,44,1,'#ffdc8c')
  for(let a of [210,250])box(a,v+2,2,1,brown)
 }
 for(let u of [3.6,7.5,11.3,26,30,34,38])for(let z of [37,82,124])if(u!==26||z!==124)tree(round(u*uu),z,1,true)
 for(let u of [3.7,6.7,32,35,37.9])tree(round(u*uu),220,0,true)
 fence(406,161,4);pixelPots();fence(112,250,10);bench(308,50);bench(350,100)
 oval(112,127,14,9,'#80785e');oval(110,124,12,7,'#f8db91')
 edge(236,165,8,29,white,ink)
 for(let j=0;j<9;j++)box(237,167+j*3,j%2?3:5,1,ink)
 edge(235,S.n>=6?171:S.n>=4?178:185,10,4,blue)
 const handle=(S.craft?.flow||0)*PI/3,dx=round(7*cos(handle)),dy=round(5*sin(handle))
 edge(218,176,6,19,wood,brown)
 oval(221,179,5,3,green);oval(221,178,4,2,'#36c0b4')
 box(220,173,3,5,yellow)
 line(220-dx,172+dy,220+dx,172-dy,brown,4)
 line(221-dx,172+dy,221+dx,172-dy,red,2);box(221,172,2,2,yellow)
 building(162,220,47,(x,y)=>workShed(x,y,true),73,shoreRooms.list(1))
 table(364,210,false)
 for(let u of [337,360]){edge(u,77,10,12,'#e2a958',brown);box(u,81,10,2,cream)}
 if(S.n>=5)garland(309,161,439,161)
 orchardWork()
}
function beach(){
 for(let x of [4,8,12,16,20,35,38])pixelPalm(x*uu,40)
 garland(184,39,348,33)
 for(let i=0;i<6;i++){let x=356+18*i;edge(x,80,7,13,white,purple);oval(x+3,78,5,5,i%2?red:yellow)}
 fence(350,96,14);fence(56,150,14);bench(252,110)
 for(let u of [234,270])edge(u-1,75,4,29,brown,ink)
 if(S.n<8&&!S.craft?.pane){edge(228,67,49,11,mint,ink);for(let i=0;i<8;i++)box(229+i*6,69,6,6,i%2?cream:blue)}

 for(let [i,x] of [3.91,15,28.5,34].entries()){
  const u=round(x*uu)
  if(i!==2){
   box(u-7,226,28,11,cream)
   for(let j=0;j<4;j++)box(u-6+j*7,226,3,11,fair[i])
  }
  umbrella(u,220,fair[i])
 }
 shoreToys()
 oval(308,220,49,27,'#f9bb77');oval(308,220,45,25,'#9bf1ef');oval(308,218,42,21,lagoon)
 fence(266,205,7)
 building(151,236,46,(x,y)=>workShed(x,y,false),73,shoreRooms.list(2))
 building(439,131,35,(x,y)=>{booth(x,y,25,fair[0]);pixelFan(x,y-32,fair[0])})
 if(S.detail){
  for(let [x,y] of [[478,79],[467,103]])pixelBalloons(x,y)
  for(let [x,y] of [[54,258],[492,249]]){
   for(let j=-1;j<=1;j++)edge(x-4+j*7,y-12+j*j*4,9,13-j*j*4,'#ffd781',wood)
   box(x,y-24,1,12,brown);box(x+1,y-24,7,4,fair[0])
  }
 }
 pierScene.bridge()
 if(S.n<7){plaque(70,170);plaque(168,160);plaque(336,40)}
 pearlWork()
 for(let x of [49,179,409,501])shell(x,247+rnd(6))
}
function hill(){
 for(let x of [2,6,10,14,26,30,34,38]){tree(x*uu,30,0);tree((x-1)*uu,60,1)}
 for(let x of [3,5,35,38])for(let z of [120,216])tree(x*uu,z,1)
 bench(182,100);bench(126,200);fence(62,241,13);fence(350,241,15)
 plaque(266,250);plaque(84,170);garland(102,147,201,145)
 for(let x=354;x<462;x+=14){edge(x,156,15,17,'#99a0ac',ink);box(x+1,157,13,4,'#d5dbe0')}
 for(let [x,y] of [[224,60],[434,200]]){
  edge(x-11,y-16,23,17,'#f9b95e',brown,2);line(x-8,y-13,x+7,y-4,brown,2)
  edge(x-13,y-19,27,6,wood,brown)
 }
 edge(376,99,5,21,wood,brown)
 line(368,93,387,102,ink,7);line(369,94,387,103,blue,5);oval(369,96,3,5,'#95effc')
 building(280,86,48,mill,113,shoreRooms.list(3))
 hillWork()
}
function pixelHarbour(x,y,kind){
 oval(x,y+1,40,6,d===5?'#232b68':'#116375')
 for(let j=-2;j<=2;j++)box(x+j*16-4,y+6-(j*j>>1),8,1,white)
 shape(x,y,[[-41,-13],[41,-13],[28,-1],[-29,-1]],ink)
 shape(x,y,[[-38,-12],[38,-12],[27,-3],[-28,-3]],kind?red:green)
 oval(x,y-12,40,5,cream);oval(x,y-12,36,3,wood)
 for(let j of [-1,1]){
  box(x+22*j,y-9,5,3,yellow)
 }
 if(kind===1){
  for(let i of [0,1]){
   const u=x+(i?15:-13)
   edge(u-1,y-(i?43:56),3,i?32:45,wood,brown)
   for(let j=0;j<=4;j++){
    const v=y-21-(i?4:6)*j,w=(i?10:14)-j
    edge(u-w,v,2*w,i?6:8,j%2?red:'#fe7955',brown)
   }
   box(u+1,y-(i?43:56),10,4,yellow)
  }
 }else{
  for(let j of [-1,1]){
   edge(x+18*j-1,y-27,3,16,wood,brown)
   edge(x+29*j-3,y-26,7,13,red,brown)
   box(x+29*j-2,y-20,5,1,yellow)
  }
  for(let j=0;j<4;j++)edge(x-23-j,y-36+4*j,46+2*j,6,j%2?'#ffb452':yellow,brown)
  for(let u of [-17,17])box(x+u-1,y-36,3,17,brown)
  line(x-16,y-24,x-45,y-5,brown,2);line(x-39,y-8,x-45,y-5,wood,3)
 }
}
function pixelQuay(){
 const s=d%2?-1:1,x=s>0?527:33
 for(let i=0;i<30;i++)edge(x+10*i*s-5,151,11,39,i%2?'#f1ad62':'#ffbb72',brown)
 for(let y of [148,182]){
  edge(s>0?x:x-300,y,300,4,d===5?purple:mint,brown)
  for(let i=4;i<28;i+=4){
   const u=x+i*10*s
   edge(u-2,y-5,5,18,wood,brown);box(u-2,y-5,5,2,cream)
   if(i===4||i===12){
    edge(u-1,y-26,3,24,brown)
    oval(u,y-18,6,7,brown);oval(u,y-18,5,6,red)
    box(u-4,y-18,9,1,yellow);box(u-3,y-22,2,3,white)
   }
  }
 }
 if(!d){
  const p=coastline(0)
  for(let [i,[x,z]] of p.entries()){
   const [u,v]=p[(i+1)%p.length]
   if(z<22.39||abs(x-20)<3.2)continue
   line(x*uu-4,z*vv-1,u*uu-4,v*vv-1,'#c3825e',9)
   line(x*uu-4,z*vv-4,u*uu-4,v*vv-4,i%2?'#f1d09d':'#ffddb1',8)
  }
 }
}
function gardenPixels(){
 const border=(x,y,n,c)=>{
  for(let i=0;i<n;i++){
   oval(x+i*6,y,5,4,green);oval(x+i*6,y-2,4,3,'#75bc48')
   if(i%2===0)flower(x+i*6,y,i%4?c:cream)
  }
 }
 if(!d){
  for(let s of [-1,1]){
   lamp(280+s*28,74)
   if(S.detail){
    border(280+round(4.65*uu*s)-15,239,6,pink)
    border(280+round(12.24*uu*s)-15,250,6,pink)
   }
  }
 }else if(d===1&&S.detail){
  border(407,164,15,yellow);border(114,253,16,yellow)
 }else if(d===2){
  for(let s of [-1,1])edge(70+s*12-1,142,3,29,blue)
  edge(55,139,31,6,pink,brown);pixelFan(69,141,pink)
  edge(381,224,34,10,'#79492d',brown)
  for(let j=0;j<5;j++)oval(386+6*j,229,2,2,fair[j%4])
  if(S.detail)for(let x of [4,8,12,16,20,35,38])border(x*uu-7,43,4,pink)
 }else if(d===3&&S.detail){
  for(let s of [-1,1]){
   border(280+round(10.78*uu*s)-58,243,21,purple)
   for(let i=0;i<3;i++){
    const x=280+round((6.617+i*3.498)*uu*s)
    edge(x-1,220,3,20,wood,brown)
    for(let j=0;j<4;j++){
     const a=j*PI/2+.33,b=a+1.441
     shape(x,219,[[0,0],[9*cos(a),9*sin(a)],[4*cos(b),4*sin(b)]],fair[j])
    }
    box(x-1,218,3,3,cream)
   }
  }
 }else if(d===5&&S.detail){
  for(let s of [-1,1]){
   const x=280+s*140
   if(shorePlots.memory(d,s<0?1:2)==null)for(let j=0;j<28;j++){
    const coord=a=>[x+30*cos(a),206+11*sin(a)+6*s*cos(a)]
    line(...coord(j*PI/14),...coord((j+1)*PI/14),yellow)
    if(j%7===0)oval(...coord(j*PI/14),3,3,fair[j%4])
   }
   for(let j=0;j<8;j++){
    const coord=k=>[280+s*(42+14*k),42+15*sin(PI*k/8)+k*2]
    line(...coord(j),...coord(j+1),cream)
    if(j%2)shine(...coord(j))
   }
  }
 }else if(d===4&&S.detail){
  for(let s of [-1,1])for(let j of [-1,1]){
   if(shorePlots.memory(d,s<0?1:2)!=null)continue
   const u=280+s*140+14*j
   oval(u,214,6,2,'#6bc655');flower(u,214,pink)
  }
 }
}
function build(){
 d=S.d;room=S.room;seed=5781+d*862;look=festival.dress(lifeStyle(),0);roofs=[];treasures=[]
 pier=atPier()
 streetLayers=room==='glasshouse'||shoreRooms.room(room)||dayTrip()&&(!room||currentField()||!!venue(room))?{
  actor:tile(860,534).getContext('2d'),ground:currentField()?null:tile(860,534).getContext('2d')
 }:null
 postalBoat=dayTrip()&&!room?boatPicture(dayTrip(),.254,seaMail.visited(dayTrip())):null
 season=dayTrip()&&S.detail&&!S.calm?littleWeather(dayTrip(),currentField()?false:room):null
 resident=venue(room)?keeper(venue(room)):null
 portGuests=dayTrip()&&!room?tourCast(dayTrip()).map(p=>({...p,look:p.guardian?{keeperSpirit:{i:p.guardian.i,storm:false}}:guestStyle(p.code)})):[]
 if(d===2&&!room&&!pierScene)pierScene=starPierBrushes({
  box,oval,edge,line,soft,shape,shine,shadow,star,sprite,passenger,
  ctx:()=>c,foothills,pixelPalm,boat,flower,bush,pixelBalloons,shell
 })
 resize()
 const water=dayTrip()?windowPalette(d,venue(room),awayLight()):null
 if(streetLayers)streetLayers.water=water
 const evening=(!room||flightSchool.now())&&d===5&&shorePlots.sky()>0
 c=layer.getContext('2d');c.save();box(0,0,W,H,evening?(shorePlots.sky()===1?'#6574ba':'#2c4588'):water?water[0]:lagoon)
 for(let i=0;i<2300;i++){
  let x=rnd(W),y=rnd(H)
  box(x,y,rnd(18)+3,rnd(2)+1,water?water[1+i%3]:(evening?['#4070ac','#557ac5','#5198cb']:['#2cb2ca','#4dd8dc','#7fe3e4'])[i%3]);if(i%23===0){if(water){box(x-2,y,5,1,water[4]);box(x,y-2,1,5,water[4])}else shine(x,y)}
 }
 c.translate(ox,oy)
 if(pier)pierScene.build()
 else if(room==='glasshouse'||shoreRooms.room(room))portPixels(c,null,room,ox,oy,null,streetLayers)
 else if(currentField())portPixels(c,dayTrip(),currentField(),ox,oy,null,streetLayers)
 else if(venue(room))portPixels(c,dayTrip(),venue(room),ox,oy,null,streetLayers)
 else if(room){
  for(let x of [55,157,265,385,496])foothills(x,30-rnd(18),rnd(3))
  soft(117,203,326,46,22,'#69dad9');soft(122,196,315,46,22,cream)
  soft(129,185,302,51,22,'#8ec963')
  if(S.detail)workPixels.yard(room)
  else for(let x of [149,408]){tree(x,198,x%2);bush(x,225);lamp(x,222)}
  roomInterior()
 }else{
  const shore=edgeZ(d)*vv
  for(let i=0;i<3;i++){
   const k=[7.81,5.25,3.41][i]
   poly(coastline(d).map(([x,z])=>[(x+(x/20-1)*k)*uu,(z+(2*z/edgeZ(d)-1)*k)*vv+9]),
    (evening?['#364d95','#3e62ac','#497ac0']:['#1eb6c7','#20c4c6','#3dced4'])[i])
  }
  if(S.detail)for(let i=0;i<6;i++)foothills(i*122-17,-28-rnd(26),rnd(3))
  const turf=dayTrip()?.turf||['#9ed656','#99ce58','#ffe5a7','#95cb5d','#9ede74',evening?'#54599e':'#98d7c3'][d]
  const colors=evening?['#4f7ac9','#6f92e5','#94ebfa','#735baa','#9b8ed7','#b3a5ef',turf]:
   ['#57d8d9','#8eedda','#d4fff0','#a56a45','#e7a567','#ffdf8f',turf]
  for(const [i,f] of colors.entries()){
   const k=[2.42,1.66,1.08,.93,.87,.8,0][i]*(d===2?1.14:1)
   const offset=[8,7,7,7,5,3,0][i]
   poly(coastline(d).map(([x,z])=>[(x+(x/20-1)*k)*uu,(z+(2*z/edgeZ(d)-1)*k)*vv+offset]),f)
  }
  shorelinePixels({box,oval,line,flower,shape,shine},d,uu,vv)
  if(dayTrip()){portPixels(c,dayTrip(),null,ox,oy,null,streetLayers);pixelQuay()}else{
  for(let i=0;i<740;i++){
   let x=16+rnd(529),y=15+rnd(shore-24);if(!onShore(d,x/uu,y/vv,.42))continue
   if(i%11===0&&d!==2&&d!==5)flower(x,y,[white,'#fd7658','#ffef51'][rnd(3)])
   else box(x,y,1+rnd(6),1+rnd(2),d===2?'#ffd683':d===5?'#a8a2fb':['#86bf50','#bbeb69','#b3e357'][rnd(3)])
  }
  const [west,roadEast]=coastRoad(d)
  for(let i=0;i<2;i++){
   let f=d===5?i?'#afa3ef':'#8773c9':i?'#ffe19a':'#e9b569',s=i?0:2
   box(west*uu,151-s,(roadEast-west)*uu,39+s*2,f)
   for(const end of [west,roadEast])oval(end*uu,170,28+s,19+s,f)
   soft(254-s,44-s,52+2*s,shore-44+2*s,12,f)
   oval(280,170,76+s,52+s,f)
  }
  for(let i=0;i<24;i++)oval(280+66*sin(i*PI/12),170+45*cos(i*PI/12),5,3,'#fff2c3')
  for(let i=0;i<75;i++)box(west*uu+rnd((roadEast-west)*uu),155+rnd(31),2+rnd(7),2,d===5?'#c8bdff':'#f7c977')
  if(d===2)for(let x=60;x<520;x+=13){
   edge(x,151,13,39,x%2?'#ffa860':'#ffbc73','#ce7337')
   for(let y of [154,185])box(x+5,y,2,2,brown)
  }
  if(!d){
   shape(280,166,[[-30,0],[0,-18],[30,0],[0,28]],'#eeb971')
   shape(280,166,[[-25,0],[0,-15],[0,0]],cream);shape(280,166,[[0,0],[25,0],[0,24]],cream)
  }
  const stamp=(round,col,x,z,w,h,a)=>{
   const outline=round?Array.from({length:16},(_,i)=>[cos(i*PI/8),sin(i*PI/8)]):[[-1,-1],[1,-1],[1,1],[-1,1]]
   poly(outline.map(([u,v])=>[(x+(u*w*cos(a)+v*h*sin(a))/2)*uu,(z+(v*h*cos(a)-u*w*sin(a))/2)*vv]),col)
  }
  districtPaths(d,stamp);promenade(d,stamp);pixelQuay()
  }
  for(let y=shore-5,j=0;y<320;y+=6,j++)edge(237+j%2,y,85,7,j%2?'#f9bb68':'#dc904a',brown)
  for(let u of [239,321])for(let y=shore+2;y<=320;y+=22){
   if(y+22<=320){line(u,y-7,u,y+14,brown,2);line(u-1,y-7,u-1,y+14,cream)}
   edge(u-4,y-13,9,16,wood,brown);edge(u-5,y-16,11,6,cream,brown)
  }
  if(!dayTrip()){
  if(d>=4){
   islandFlat({box,oval,edge,line,shape,shadow,building,flower,bush,shine,star},d)
   bedPixels({box,oval,edge,line,shape},d)
   const picnic=kitePicnic.active(d)
   if(picnic)picnicArt.pixels({box,oval,edge,line},picnic)
  }
  else [south,orchard,beach,hill][d]()
  gardenPixels()
  }
  const east=!(d%2)
  plaque(east?532:28,170)
  if(d<2)findIcon(33,east?532:28,155)
  else star(east?532:28,155,purple)
  boardingGate(280,305)
  for(const f of finds)if(f.d===d&&!present(f.i)){
   const image=sprite(26,28,()=>{c.translate(13,11);findSprite(f.i)})
   treasures.push({image,x:f.x*uu,y:f.z*vv-round(modelHeight(f.i)*11)+12,i:f.i})
  }
 }
 c.restore();c=g;camera()
}
function ponies(x,y,a,ride=false,pair=false){
 const phase=ride?PI/2+a*parkRate.lantern:a*(S.n>=9?.621:.32)
 const seats=Array.from({length:6},(_,i)=>[i,phase+i*PI/3]).sort((a,b)=>sin(a[1])-sin(b[1]))
 for(let [i,q] of seats){
  if(ride&&(!i||pair&&i===5))continue
  const u=x+round((ride?41:23)*cos(q)),v=y-(ride?17:15)+round((ride?13:9)*sin(q)+2*sin(a*2.66+i)),s=sin(q)>0?-1:1
  const c=fair[i%4],top=y-(ride?64:43)
  edge(u-1,top,3,v-top+7,yellow,brown)
  for(let j of [-5,4]){edge(u+j-1,v,4,8,cream,brown);box(u+j-1,v+6,4,2,brown)}
  oval(u-8*s,v,3,5,c);oval(u,v,8,5,brown);oval(u,v,7,4,cream)
  edge(u-3,v-5,7,6,c,brown);box(u+4*s-2,v-11,5,10,c)
  oval(u+6*s,v-6,4,5,brown);oval(u+6*s,v-6,3,4,cream);oval(u+9*s,v-5,2,2,pink)
  box(u+6*s,v-8,2,2,ink)
 }
}
function carousel(x,y,a){
 oval(x,y,38,14,brown);oval(x,y-2,37,13,'#f85880')
 oval(x,y-4,35,12,cream);oval(x,y-5,33,10,mint)
 edge(x-4,y-43,9,43,yellow,brown,2)
 ponies(x,y,a)
 shape(x,y,[[-40,-39],[0,-67],[40,-39]],ink)
 for(let j=0;j<7;j++){
  const u=-38+11*j
  shape(x,y,[[u,-40],[0,-65],[u+11,-40]],j%2?cream:'#eb689c')
  oval(x+u+6,y-40,6,4,j%2?cream:'#eb689c')
  if(j%2)bell(x+u+6,y-32)
  box(x+u+5,y-41,3,3,yellow)
 }
 pixelFan(x-1,y-65,yellow)
 if(S.n>=9)star(x,y-59,yellow)
}
// Boardwalk rides stay on the same map. The foreground is split at the
// saddle so the courier can sit behind a rail, with their own hat and gear.
const ridePaint=[['#ff6897','#ad3264'],['#9f81ff','#5c49ac'],['#2cceba','#127f90']]
function bulb(x,y,on){
 if(on)oval(x,y,4,4,'#ffeb6c50')
 oval(x,y,2,2,on?'#ffac24':brown);oval(x,y,1,1,on?white:yellow)
}
function wheelRide(r,a,paint,shade,sit){
 const angle=PI/2+rideTrack(r)*parkRate.wheel,hub=5,radius=60
 pixelWheel(406,hub,radius,angle,true)
 for(let j=0;j<24;j++){
  const q=angle+j*PI/12
  bulb(407+round(radius*cos(q)),hub+1+round(radius*sin(q)),(j+Math.floor(a*5))%3!==2)
 }
 const u=406+round(radius*cos(angle)),v=hub+round(radius*sin(angle))
 const x=u+round(2*sin(2*a)*(1-(r.dock?.progress||0))),y=v+48
 edge(u-2,v-2,5,10,yellow)
 oval(u,v,4,4,ink);oval(u,v,3,3,yellow);box(u-1,v-1,2,2,white)
 // Suspended cab with striped awning, glazed back and shell badge.
 const wing=r.pair?17:0
 edge(x-22-wing,y-41,45+wing*2,47,'#a2ebf0',ink,2)
 for(let i of [-1,1]){
  const z=x+i*(21+wing)
  edge(z-2,y-42,5,45,paint)
  for(let j=0;j<3;j++)line(z-2*i,y-34+j*11,z-9*i,y-27+j*11,'#e7ffff',2)
 }
 oval(x,y-41,24+wing,4,ink);oval(x,y-41,23+wing,3,paint)
 edge(x-25-wing,y-42,51+wing*2,6,shade)
 const n=r.pair?5:3
 for(let j=-n;j<=n;j++){
  oval(x+7*j,y-38,3,2,j%2?paint:cream)
  box(x+7*j-3,y-41,7,4,j%2?paint:cream)
 }
 edge(x-21-wing,y-10,43+wing*2,16,shade)
 edge(x-20-wing,y-4,41+wing*2,6,paint)
 if(r.pair)sit(x+wing,y,0,0,1,1)
 sit(x-wing,y,0)
 oval(x,y+5,22+wing,9,ink);oval(x,y+5,21+wing,8,shade)
 edge(x-24-wing,y,49+wing*2,9,paint);box(x-22-wing,y+7,45+wing*2,2,paint)
 edge(x-24-wing,y-1,49+wing*2,4,cream)
 if(wing)for(let i of [-34,-26,26,34])bulb(x+i,y+6,cos(a*4+i)>.1)
 for(let i of [-19,-12,12,19])bulb(x+i,y+6,cos(a*4+i)>.1)
 // The badge matches the cabin picker, even without colour.
 const badge=y+6
 oval(x,badge,7,7,ink);oval(x,badge,6,6,shade)
 if(r.seat===1){
  oval(x-1,badge,4,4,yellow);oval(x+1,badge-2,4,4,shade);shine(x+2,badge-2)
 }else if(r.seat===2){
  for(let i of [-2,2])for(let j of [-2,2])oval(x+i,badge+j,2,2,cream)
  oval(x,badge,1,1,yellow)
 }else{
  for(let i=0;i<5;i++)oval(x+3*sin(i*2*PI/5),badge-3*cos(i*2*PI/5),2,2,white)
  oval(x,badge,2,2,yellow)
 }
 return [406,34,208,210]
}
function ponyRide(r,a,paint,shade,sit){
 const q=PI/2+rideTrack(r)*parkRate.lantern,x=140+round((r.pair?27:41)*cos(q)),y=87+round(12*sin(q)+4*sin(a*2.66)*(1-(r.dock?.progress||0)))
 // Lacquered turntable, chasing lights and six matchable lanterns.
 oval(140,111,67,22,ink);oval(140,110,66,21,'#bd3468')
 oval(140,107,65,20,cream);oval(140,106,62,18,'#79dfcb')
 edge(131,39,19,66,'#e9845d',brown,2);edge(135,39,11,67,yellow,brown)
 for(let j=0;j<15;j++)bulb(79+round(122*j/14),114+round(14*sin(j*PI/14)),(j+Math.floor(a*5))%3!==2)
 ponies(140,108,rideTrack(r),true,r.pair)
 for(const u of r.pair?[x-24,x+24]:[x]){
  edge(u-2,37,5,74+round(13*sin(q)),yellow,brown)
  for(let j=0;j<8;j++)line(u-1,43+j*9,u+1,46+j*9,cream,2)
 }
 shape(140,40,[[-69,3],[0,-31],[69,3]],ink)
 for(let j=0;j<12;j++){
  const z=74+11*j,f=j%2?cream:'#ff7291'
  shape(140,40,[[z-140,2],[0,-29],[z-129,2]],f)
  oval(z+5,42,6,4,brown);oval(z+5,41,6,4,f)
  bulb(z+5,42,sin(a*4+j)>.1)
 }
 edge(75,35,131,4,yellow,brown)
 pixelFan(139,13,yellow)
 for(let i=0;i<6;i++){
  const lit=r.matches?.includes(i),u=85+22*i+round(sin(2*a+i)),v=52
  line(85+22*i,45,u,v,ink,2)
  if(lit)oval(u,v,10,10,'#ffdc6790')
  oval(u,v,6,7,ink);oval(u,v,5,6,lit?yellow:fair[[0,1,3,1,3,0][i]])
  box(u-3,v-4,2,7,lit?white:'#ffffff8a')
  edge(u-4,v+4,9,3,yellow,brown);box(u-1,v+7,3,3,red)
  if(lit){
   const emblem=[0,1,2,1,2,0][i]
   if(emblem===0){oval(u,v,3,3,ink);oval(u+1,v-1,2,2,yellow)}
   if(emblem===1)pixelFan(u-1,v+3,cream)
   if(emblem===2)star(u,v,shade)
   shine(u+5,v-4)
  }
 }
 // Pony faces left, with a springing foreleg and loose, flowing tail.
 function horse(x,y,paint,shade,id){
 const phase=a*3+id*1.92,kick=round(3*sin(phase)),toss=round(2*cos(phase))
 for(let j=0;j<6;j++){
  const u=x+13+3*j,v=y+2+round(j*.9+3*sin(a*3-j*.68))
  oval(u,v,5,4,shade);oval(u,v-1,4,3,paint);box(u,v-2,3,1,cream)
 }
 for(let i of [-1,1]){
  const u=x+i*11,b=y+16+i*kick
  line(u-3,y+3,u+i*6-3,b-2,ink,7);line(u-2,y+3,u+i*6-2,b-2,cream,5)
  edge(u+i*6-4,b,8,5,shade);box(u+i*6-3,b+1,6,1,yellow)
 }
 oval(x,y+4,19,9,ink);oval(x,y+4,18,8,cream);oval(x,y+2,17,6,white)
 for(let j=0;j<4;j++){
  oval(x-14-j,y+1-4*j,8,7,ink);oval(x-14-j,y-4*j,7,6,cream)
  oval(x-10-j,y-4*j,4,4,paint)
 }
 edge(x-12,y-3,25,13,shade);edge(x-11,y-3,23,11,paint)
 box(x-10,y+6,21,1,yellow);edge(x-12,y-4,25,5,'#a9523b')
 sit(x,y,-1,0,1,id)
 const u=x-22,v=y-12+toss
 shape(u,v,[[-5,-4],[-3,-14],[3,-6]],ink);shape(u,v,[[-4,-4],[-3,-11],[1,-5]],cream)
 oval(u,v,9,9,ink);oval(u,v,8,8,white)
 oval(u+5,v-7,6,4,shade);oval(u+4,v-8,5,3,paint)
 oval(u-6,v+4,7,5,ink);oval(u-6,v+4,6,4,'#ffb7ae');box(u-10,v+3,2,2,brown)
 oval(u-1,v-2,2,3,ink);box(u-2,v-4,2,2,white)
 line(u-4,v+6,u+7,v-2,shade,2);line(u+4,v+1,x-11,y-3,brown,2)
 bulb(u+5,v+1,true)
 }
 if(r.pair)horse(x+24,y-6+round(3*sin(a*2.66+1.43)),...ridePaint[2],1)
 horse(x-(r.pair?24:0),y,paint,shade,0)
 return [140,67,190,150]
}
// Ease steering changes in ride time. Pausing also holds the wakes and
// steering, while a player choosing still pictures can move directly.
let route=null
function duckRide(r,a,paint,shade,sit){
 const cell=r.cell??12,col=cell%4-1.5,row=Math.floor(cell/4)-1.5
 if(route?.ride!==r||a<route.t)route={ride:r,cell,x:col,y:row,t:a}
 if(route.cell!==cell)Object.assign(route,{cell,u:route.x,v:route.y,t:r.paused?a-1:a})
 if(r.still)route.t=a-1
 const p=min(1,(a-route.t)/.47),k=p*p*(3-2*p)
 route.x=(route.u??col)*(1-k)+col*k;route.y=(route.v??row)*(1-k)+row*k
 const sail=(1-(r.dock?.progress||0))*gestureEase(a,0,.73),q=rideTrack(r)*parkRate.boat
 const x=294+round((8+10*route.x+7*sin(q))*sail),y=226+round((-12+5*route.y+3*sin(q*2)+sin(a*3.5))*sail)
 oval(308,220,68,32,'#f8bf7b');oval(308,219,66,31,cream);oval(308,219,64,29,'#60e1ea')
 oval(308,218,62,27,['#30b8ce','#5f9fcd','#3f6cae'][r.sky||0])
 for(let j=0;j<48;j++){
  const q=j*2.45-a*.17,d=7+(j*13%45),u=308+d*cos(q),v=218+d*.44*sin(q)
  box(u,v,2+j%5,1,j%3?'#ffffff74':'#19519c6b')
  if(sin(a*2+j)>.95)shine(u,v)
 }
 for(let i of [-1,1]){
  edge(308+45*i-2,187,5,19,wood,brown)
  shape(308+45*i,187,[[1,0],[15,3+round(2*sin(a*3+i))],[1,9]],i===1?paint:yellow)
  bulb(308+45*i,186,true)
 }
 function hull(x,y,paint,shade,id){
 const b=y+1
 oval(x,b+9,28,5,'#17457588');oval(x,b+10,25,3,'#9bebff')
 for(let j=0;j<4;j++){
  const k=(a*2+j)%4
  box(x-23-k*3,b+4+2*j,8-k,1,white)
 }
 oval(x,b,26,10,ink);oval(x,b-1,25,9,yellow)
 oval(x,b-3,22,6,shade);oval(x,b-4,19,4,brown)
 edge(x-14,b-12,29,12,paint)
 sit(x,y,1,0,1,id)
 oval(x,b+5,24,7,ink);oval(x,b+4,23,7,paint)
 edge(x-25,b-1,51,6,yellow)
 box(x-22,b+2,45,2,cream);box(x-19,b+5,39,2,shade)
 oval(x-14,b,10,6,brown);oval(x-14,b-1,9,5,'#ffda55')
 for(let j=0;j<3;j++)box(x-21+j*4,b-3+j,5,2,cream)
 oval(x,b+5,5,5,cream);oval(x,b+5,3,3,shade)
 for(let i of [-4,3])box(x+i,b+4,2,3,red)
 const u=x+24,v=b-10+round(sin(a*3.5))
 oval(u-4,v+8,8,8,ink);oval(u-4,v+7,7,8,yellow)
 oval(u,v,11,10,ink);oval(u,v,10,9,yellow)
 oval(u+10,v+3,7,4,brown);oval(u+10,v+2,6,3,'#ff9032')
 box(u+9,v,5,1,cream);oval(u+9,v+1,1,1,brown)
 oval(u+3,v-2,2,3,ink);box(u+2,v-4,2,2,white);oval(u-1,v+3,3,2,pink)
 edge(u-8,v-14,15,7,paint);edge(u-10,v-9,20,4,shade);box(u-6,v-12,10,2,cream)
 for(let j=0;j<4;j++)box(x+15*j-18,b+11+sin(j+a*3)*2,7,1,white)
 }
 if(r.pair){
  const u=306+round((x-302)*.46),v=round(y-3)
  hull(u+22,v-6,...ridePaint[2],1)
  hull(u-22,v+2,paint,shade,0)
 }else hull(x,y,paint,shade,0)
 return [308,209,201,128]
}
// Bank the entire equipped sprite around its seat. Drawing the outfit once
// before rotating keeps single-pixel stitches connected through the turn.
function passenger(x,y,k,a,angle,size,facing,wave){
 const world=c
 c=portraitBrush;c.clearRect(0,0,60,62)
 const face=portrait(30,55,k,a,{seated:true,wave,waveSide:facing===1?-1:1,
  wrist:sin(a*14),sweep:sin(a*11),turn:.42*sin(a*1.7)},facing)
 c=world;c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size)
 c.imageSmoothingEnabled=false;c.drawImage(portraitLayer,-30,-51);c.restore()
 const u=face.x-30,v=face.y-51
 return {x:x+size*(u*cos(angle)-v*sin(angle)),y:y+size*(u*sin(angle)+v*cos(angle))}
}
function boardwalk(r,a){
 const board=r.still?1:r.board??1,b=board*board*(3-2*board)
 if(!pier)for(const [i,n] of npcs.entries())if(n.d===d){
  const before=look
  if(n.suit)look=visitorLook(n)
  portrait(n.x*uu,n.z*vv,n.suit?0:i+1,a,{wave:max(0,sin(a*1.2+i)),sweep:sin(a*9)},0)
  look=before
 }
 // Leave the rider and the lights in full colour against the evening.
 box(-ox,-oy,W,H,['#fff2c426','#d14d536b','#201d64ab'][r.sky||0])
 if(!pier)for(let j=0;j<21;j++){
  if(r.sky&&j%3===0){
   const x=61+j*22,y=145+round(sin(a*2+j))
   oval(x,y,10,10,'#ffaf284d');oval(x,y,5,6,'#eb5948');oval(x,y,3,6,'#ffc955')
   box(x-1,y-3,2,6,cream);box(x-3,y-6,7,1,ink);box(x-3,y+5,7,1,ink)
  }
  bulb(61+j*22,153,sin(a*3+j)>-.3)
  if(r.sky&&sin(a*2+j)>.3)shine(70+j*21,round(30*sin(j*7+a*.3)))
 }
 const faces=[],seats=[],steps=[]
 function sit(x,y,facing,angle=0,size=1,id=0){
  const q=id?r.pair:S
  const u=(1-b)*q.x*uu+b*x,v=(1-b)*q.z*vv+b*y-17*sin(b*PI)
  seats[id]={x,y}
  const render=()=>{
   const old=look
   if(id)look=crew.look()
   if(b<.657){
    const walk=sin(PI*b),yaw=(r.leaving?0:id?q.yaw:r.fromYaw??S.theta??0)*(1-b)
    faces[id]=portrait(round(u),round(v+4*b),0,a,{boarding:b,yaw,walk:walk*.27,stride:PI*b*2},0)
   }else faces[id]=passenger(round(u),round(v),0,a,b*angle,size,facing,id?q.wave:r.wave||0)
   look=old
  }
  // Draw the walking coat over the moving cabin until the knees fold.
  if(b<.657)steps.push(render)
  else render()
 }
 const ride={wheel:wheelRide,boat:duckRide,lantern:ponyRide}[r.id]
 let [cx,cy,rw,rh,sw=111,sh=98]=pier?pierScene.ride(r,a,sit):ride(r,a,...ridePaint[r.seat||0],sit)
 for(const arrive of steps)arrive()
 const face=faces[0],seat={...seats[0]}
 let startX=S.x*uu,startY=S.z*vv
 if(r.pair&&seats[1]){
  sw=max(sw,151);sh=max(sh,111)
  seat.x=(seat.x+seats[1].x)*.5
  seat.y=(seat.y+seats[1].y)*.5
  startX=(startX+r.pair.x*uu)*.5
  startY=(startY+r.pair.z*vv)*.5
 }
 if(r.done)for(let i=0;i<18;i++){
  const q=i*2.4+a*.52,u=seat.x+43*cos(q),v=seat.y-17+30*sin(q)
  if(i%4===0)shine(u,v)
  else box(u,v,2,3,fair[i%4])
 }
 c.restore();c=g
 const top=r.top||0,space=max(1,h-top-(r.bottom||0)),wide=ridePanorama(r)
 const z=min(w/(sw+(rw-sw)*wide),space/(sh+(rh-sh)*wide),9)
 const focusX=cx+(seat.x-cx)*(pier?.88:.76)*(1-wide)
 const focusY=cy+(seat.y-16-cy)*(pier?.89:.82)*(1-wide)
 const unit=scale*(1-b)+z*b
 // Interpolate the on-screen position as well as the world-space hop so a
 // rider dismounting at the far end of the track never leaves the frame.
 const pan=(start,end,from,to)=>round(start*(1-b)+end*b+(z-scale)*(to-from)*b*(1-b))
 const deck=max(top+min(48,space*.27),min(top+space-min(17,space*.092),viewY+startY*scale))
 const vx=pan(viewX,w/2-focusX*z,startX,seat.x),vy=pan(deck-startY*scale,top+space/2-focusY*z,startY,seat.y)
 box(0,0,w,h,[lagoon,'#8a90a5','#294480'][r.sky||0])
 g.save();g.setTransform(unit,0,0,unit,vx,vy);g.drawImage(frameLayer,-ox,-oy);g.restore()
 const screen=p=>({x:vx+(p.x+.5)*unit,y:vy+(p.y+.5)*unit})
 r.rider=screen(face);r.vehicle=screen(seats[0]);r.photoUnit=unit*16.62
 if(faces[1]){r.guest=screen(faces[1]);r.nextSeat=screen(seats[1]);r.together=true}
}
function draw(time,walking){
 if(d!==S.d||room!==S.room||pier!==atPier())build()
 camera()
 const ride=d===2&&!room&&typeof activeRide!=='undefined'?activeRide:null
 const a=ride?ride.time:(S.calm??lowMotion)?0:time,shore=edgeZ(d)*vv,x=round(S.x*uu),y=round(S.z*vv)
 c=frame;c.save();c.drawImage(layer,0,0);c.translate(ox,oy)
 if(streetLayers){
  streetLayers.paint?.(c,a,S.calm)
  streetLayers.uncover?.(c,S)
  if(crew.on)streetLayers.uncover?.(c,crew)
 }
 if(awayLight()){
  // Draw the feet's light below the sprite layer, also in shared play.
  c.save()
  c.globalCompositeOperation='screen'
  c.globalAlpha=awayLight()===1?.30:.57
  const glowAt=(u,v)=>{
   c.save();c.translate(u,v-3);c.scale(1,.74)
   const light=c.createRadialGradient(0,0,2,0,0,44)
   light.addColorStop(0,'#ffc57983')
   light.addColorStop(.63,'#ff93312b')
   light.addColorStop(1,'#ff913800')
   c.fillStyle=light;c.fillRect(-44,-44,88,88)
   c.restore()
  }
  glowAt(x,y)
  if(crew.on)glowAt(round(crew.x*uu),round(crew.z*vv))
  c.restore()
 }
 if(season)season.drift(a,(i,x,y,z,angle,r,color)=>{
  const u=round(x*uu),v=round(z*vv-11*y),s=round(r*7.8)
  if(!s)return
  if(season.type==='star'||season.type==='pulse'){
   box(u-s,v,s*2+1,1,color);box(u,v-s,1,2*s+1,color)
  }else if(season.type==='bubble'){
   oval(u,v,s,s,color);if(s>1)oval(u,v,s-1,s-1,'#73dfec')
   box(u,v-1,1,1,white)
  }else if(season.type==='snow'||season.type==='firefly')box(u,v,s,s,color)
  else line(u,v,u+s*round(cos(angle)),v+s,color,2)
 })
 if(S.detail)for(let i=0;i<52;i++){
  const u=(29*i+13)%805-115,v=(room?245:335)+i*19%83
  box(u+sin(a+i)*4,v,7,1,'#78eeeb')
  if(sin(a*2+i)>.44)shine(u,v+4)
 }
 if(pier){
  pierScene.animate(a,ride)
 }else if(room){
  if(S.detail&&workingRooms.home())workPixels.glide(room,a)
  else if(!dayTrip()){boat(79,170+2*sin(a));boat(470,139+2*sin(a+2))}
  if(workingRooms.home())workPixels.animate(room,a)
 }else{
  // Short, staggered lines of foam travel along the two sides of the jetty.
  if(S.detail)for(let j=0;j<32;j++){
   let u=22+j*16+4*sin(a*.94+j/3)
   if(u>213&&u<330)continue
   const v=shore+17+2*sin(j*.57+a*1.5)
   box(u,v,9+5*cos(a+j*.72),1,'#e2fff5')
   box(u+7,v+3,4,1,'#8df5eb')
  }
  if(postalBoat){
   const y=round(shore+42+2*sin(a))
   oval(460,y,45,7,'#12798f')
   for(let i=-2;i<=2;i++)box(454+i*18,y+6-i*i,11,1,white)
   c.drawImage(postalBoat,388,y-101)
  }else pixelHarbour(d?460:409,shore+(d?42:51)+2*sin(a),0)
  pixelHarbour(42,shore+56+sin(a+1),1)
  boat(627,88+2*sin(a))
  paintRoofs(x,y,a)
  if(d===5&&shorePlots.sky()){
   const sunset=shorePlots.sky()===1
   box(-ox,-oy,W,H,sunset?'#f06b6b32':'#1c14634a')
   const pools=shorePlots.plot
   c.save();c.globalCompositeOperation='screen'
   c.globalAlpha=sunset?.41:.844
   for(const [u,v] of [[98,113],[280,93],[462,113],[378,79],[280,265],[182,118]])poolGlass(u,v,61,46)
   if(!sunset){
    c.globalAlpha=.468
    poolGlass(295,10,33,32,true)
    poolGlass(98,50,32,29)
    poolGlass(462,49,27,26,true)
    for(const [wx,wz] of islandTrees){
     c.globalAlpha=.38
     poolGlass(round(wx*uu),round(wz*vv)-24,32,31,!S.excursions?.[1])
    }
   }
   c.globalAlpha=.65
   poolGlass(x,y,37,33)
   if(crew.on)poolGlass(round(crew.x*uu),round(crew.z*vv),37,33)
   c.globalAlpha=1
   for(let j=0;j<3;j++){
    const [px,pz]=pools[j]
    const centre=shorePlots.memory(5,j)
    if(centre!=null){
     const [u,v]=shorePlots.coords(j,3,centre)
     poolGlass(round(u*uu),round(v*vv)-3,24,24)
     oval(px*uu,pz*vv,42,22,'#ffea8729')
    }
   }
   if(sunset)for(let j=0;j<38;j++){
    const u=8+23*sin(j*2.2+a*.17),v=-43+j*7
    box(u,v,11+16*sin(a*.117+j*.419)**2,2,'#ffcd8899')
   }
   c.restore()
  }
  if(d===4||d===5){
   bedLife({box,oval,line},d,a)
   tinyPilots.pixels({box,oval,line,shape},d,a)
  }
  if(!d)sunnyChanges(a)
  if(d===1){orchardMoving(a);wheel(238,74,29,millWheelPhase(1,a))}
  if(d===2){
   if(ride?.id!=='wheel')pixelWheel(406,36,53,a*.187)
   if(ride?.id!=='lantern')carousel(140,108,a)
   if(ride?.id!=='boat')pixelDucks(308,220,a)
   if(!ride){musicArch(a);deskPlay(a);ticketWindow(a)}
  }
  if(d===3){
   blades(280,33,-millWheelPhase(3,a));loftNest(a);hillMoving(a)
  }
  if(S.festival&&harbourKite(d)){
   const [x,y,z,s]=harbourKite(d)
   const u=round(x*uu+3*sin(a)),v=round(z*vv-y*11+4*cos(a))
   c.save();c.translate(u,v)
   if(d!==3)c.scale(.72,.72)
   kite(0,0,d);c.restore()
  }
  for(let o of treasures){
   c.drawImage(o.image,o.x-13,o.y-11)
   if(!S.nearby&&sin(a*3+o.i)>.88)shine(o.x+8,o.y-6)
  }
  if(S.n<12&&Math.floor(S.n/3)===d){
   const host=taskNPC(),u=round(host.x*uu)+21,v=round(host.z*vv-27+2*sin(a*3))
   for(let i of [-1,1]){
    const r=round(5+sin(a*6))
    oval(u+5*i,v-3,r,6,'#713289');oval(u+5*i,v+3,4,4,'#c482e8');box(u+6*i,v-5,2,2,yellow)
    line(u,v-4,u+3*i,v-10,ink)
   }
   oval(u,v,3,5,ink);for(let i of [-1,1])box(u+i,v-2,1,2,white)
  }

 }
 if(patrol.active())guardSprites({uu,vv,box,oval,line,shadow,shine},patrol.battle)
 if(ride)return boardwalk(ride,a)
 route=null
 if(abs(S.x-lastX)>.01)flip=lastX>S.x
 lastX=S.x
 const side=flip?-1:1
 foxWalk()
 if(S.n>=3&&S.dotRest){
  const perch=dotRoost(),u=round(perch.x*uu),v=round(perch.z*vv)
  const top=v-round((perch.y-.41)*13)
  edge(u-3,top,7,v-top+2,wood,brown)
  edge(u-4,top,9,6,'#2c6bad')
  box(u-3,top+3,7,1,white)
  edge(u-6,top-1,13,4,'#fad171',brown)
  bird(u,top-1,a,-1,{},true)
 }else if(S.n>=3){
  const wave=typeof dotWaveUntil!=='undefined'&&dotWaveUntil>performance.now()
  const dot=courierMotion.dot,u=dot?round(dot.x*uu):x-side*20,v=dot?round(dot.z*vv-dot.rise*17):y
  const hello=wave?1:max(courierMotion.wave||0,crew.on?crew.motion.wave||0:0)
  bird(u,v-(wave?16:0),a,dot?-dot.side:side,{wave:hello,cheer:courierMotion.cheer,feel:courierMotion.feel,drive:courierMotion.drive},false,true)
  if(wave)shine(u,v-47)
 }
 if(resident){
  const h=resident,old=look;look=h.look
  portrait(h.x*uu,h.z*vv,h.role,a,neighbourMotion(a,h.role||5,h.x,h.z),0);look=old
 }
 const floorY=(x,z)=>z*vv-(floorboards.inside(room)?round(floorboards.level(x,z)*11):0)
 if(room&&PAL.look){
  const old=look;look=PAL.look
  portrait(PAL.x*uu,floorY(PAL.x,PAL.z),0,a,PAL.m,round(sin(PAL.yaw)));look=old
 }
 if(room&&crew.on){
  const old=look;look=festival.dress(crew.look(),1)
  portrait(crew.x*uu,floorY(crew.x,crew.z),0,a,crew.motion,round(sin(crew.theta)));look=old
 }
 if(room){
  const sy=floorY(S.x,S.z)
  portrait(x,sy,0,a,courierMotion,walking?side:0)
  pocketWeather.pixel(box,x,sy,a)
 }
 c.restore()
 // Scale the completed, integer-pixel drawing once to keep diagonals and fine
 // patterns intact at fractional zoom on narrow displays.
 g.save();g.setTransform(scale,0,0,scale,viewX,viewY);c=g
 box(-w/scale,-h/scale,2*w/scale+600,2*h/scale+340,streetLayers?.water?.[0]||lagoon)
 g.drawImage(frameLayer,-ox,-oy);g.restore()
 if(!room){
  // Draw clothes at native resolution. Scale each complete sprite once with
  // nearest-neighbour sampling so no 8×8 design loses its thin stitches.
  const drawDoll=(u,v,k,motion,face,style=look,friend=null)=>{
   if(style.keeperSpirit){
    const pose=homecoming(style.keeperSpirit,a,motion,u/uu,v/vv)
    if(style.lastFrame==null||Math.abs(a-style.lastFrame)>.072){
     style.tile=guardianStamp(style.keeperSpirit,pose,0,style.tile)
     style.lastFrame=a
    }
    g.save();g.translate(round(viewX+scale*u),round(viewY+scale*v))
    g.fillStyle='#40193340';g.beginPath();g.ellipse(0,0,9*scale,3*scale,0,0,6.284);g.fill()
    g.drawImage(style.tile,-20*scale,-39*scale,40*scale,40*scale)
    g.restore()
    return
   }
   const active=look
   look=style
   c=portraitBrush;c.clearRect(0,0,60,62)
   portrait(30,55,k,a,motion,face)
   if(motion===courierMotion)pocketWeather.pixel(box,30,55,a)
   if(friend?.ask)streetInk.pixel(box,30,55,a,friend)
   c=g
   const unit=max(1,scale*.79)
   g.drawImage(portraitLayer,round(viewX+scale*u-30*unit),round(viewY+scale*v-55*unit),round(60*unit),round(62*unit))
   look=active
  }
  // Passing guests share the courier's clothes and gait. Paint feet far to
  // near so a guest can pass behind the shopkeeper without covering them.
  const cast=portGuests.map((o,i)=>[o.x*uu,o.z*vv,0,neighbourMotion(a,i+5,o.x,o.z),0,o.look])
  if(PAL.look)cast.push([PAL.x*uu,PAL.z*vv,0,PAL.m,round(sin(PAL.yaw)),PAL.look])
  // Paint both couriers after the counter guests, including on approach.
  const picnic=kitePicnic.active(d)
  if(picnic){
   const [px,pz]=kitePicnic.hostPlace,role=picnic.h+1
   const chat=neighbourMotion(a,role,px,pz),x=chat.guest?crew.x:S.x
   cast.push([px*uu,pz*vv,role,chat,x>px+.66?1:x<px-.66?-1:0,look])
  }
  if(!pier)for(const [i,n] of npcs.entries())if(n.d===d){
   const chat=neighbourMotion(a,i+1,n.x,n.z),x=chat.guest?crew.x:S.x
   cast.push([n.x*uu,n.z*vv,n.suit?0:i+1,chat,x>n.x+.7?1:x<n.x-.7?-1:0,n.suit?visitorLook(n):look])
  }
  if(!pier&&d===2&&typeof parkGuests==='function')for(const guest of parkGuests(a)){
   if(!guest.visible)continue
   cast.push([guest.x*uu,guest.z*vv,0,guest.motion,round(sin(guest.yaw)),guest.look])
  }
  for(const p of players.here())cast.push([p.x*uu,p.z*vv,0,p.m,round(sin(p.m.yaw)),players.style(p),p])
  for(const person of cast.sort((a,b)=>a[1]-b[1]))drawDoll(...person)
  if(crew.on)drawDoll(crew.x*uu,crew.z*vv,0,crew.motion,round(sin(crew.theta)),crew.look())
  drawDoll(x,y,0,courierMotion,walking?side:0)
 }
}
// The same sprite brush also serves the independent outfit designer.
function pixelPreview(el,style,action='still',role=0){
 // Reserve a fixed margin for the whole action. Keep the pixel scale
 // constant from the take-off crouch through the last landing frame.
 const room=action==='cheer'||action==='dance'?4:0
 const sprite=tile(60+2*room,62+2*room),pen=sprite.getContext('2d')
 sprite.className='pixelOutfit'
 sprite.setAttribute('role','img')
 sprite.setAttribute('aria-label',t('Outfit preview','服飾預覽'))
 el.replaceChildren(sprite)
 const start=performance.now(),animate=action!=='still'&&!S.calm
 let last=0
 function paint(ms){
  if(!sprite.isConnected||el.closest('dialog:not([open])'))return
  if(!last||ms-last>46){
   last=ms
   const brush=c,before=look,time=animate?(ms-start)/1000:0
   c=pen;look=style
   try{
    c.setTransform(1,0,0,1,0,0)
    c.clearRect(0,0,sprite.width,sprite.height)
    if(room)c.translate(room,room+2)
    const m=mirrorMotion(action,time,!animate,role,style.propSet)
    if(action==='sit'&&role!==7){
     const side=style.avatar?.studioTurn%2===1,span=side?8:11
     shadow(30,57,span+2,2)
     for(const s of [-1,1]){
      edge(28+s*(span-3),48,4,10,wood,brown)
      box(29+s*(span-3),55,2,1,yellow)
     }
     edge(30-span,44,span*2+1,8,wood,brown)
     edge(30-span,44,span*2+1,6,'#199b8b')
     box(31-span,48,span*2-1,1,yellow)
     portrait(30,51,role,time,{walk:0,seated:true},0)
    }else if(style.kitFox){
     const f=bayFox.poseAt(action,time,true)
     c.save();c.translate(30,35-round(4*f.rise));c.scale(1.93,1.93)
     foxPixels(style.kitFox,f)
     c.restore()
    }else if(role===7){
     c.save();c.translate(31,round(51-7*(m.jump||0)));c.scale(2,2)
     bird(0,0,time,-1,m,action==='roost'||action==='sit');c.restore()
    }else{
     if(action==='spin'&&animate)m.yaw=time*1.6+(style.avatar?.studioTurn||0)*PI/2
     portrait(30,55,role,time,m,0)
    }
   }finally{look=before;c=brush}
  }
  if(animate)requestAnimationFrame(paint)
 }
 paint(start)
}
// Draw a seated figure in one frame of the tea-party postcard.
function teaPortrait(pen,style,time,motion){
 const brush=c,before=look
 c=pen;look=style
 try{
  c.clearRect(0,0,60,62)
  portrait(30,55,0,time,motion,Math.round(Math.sin(motion.yaw||0)))
 }finally{look=before;c=brush}
}
// Reuse the walkable room's sprite without rotating a painted perspective
// view (which turns legs sideways). The bottom aligns with the last tile.
function paperFurniture(design,r,w,d){
 const brush=c
 const image=tile(w*uu,d*vv+20)
 try{
  c=image.getContext('2d')
  furniture(image.width/2,image.height-2,design,r,w*uu,d*vv)
  return image.toDataURL('image/png')
 }finally{c=brush}
}
function printPreview(el,{kind:k,design,r=0,theme=0,customer}){
 const side=k===1?(design.f===2?62:[1,4].includes(design.f)?46:71):k===2?86:62
 const sprite=tile(side,side),brush=c,before=look
 sprite.className='pixelOutfit'
 sprite.setAttribute('role','img')
 el.replaceChildren(sprite)
 try{
  look={theme:customer?0:theme}
  c=sprite.getContext('2d')
  const x=side>>1
  if(k===1){
   const wide=[2,1,2,2,1][design.f],deep=design.f===2?2:1
   const w=(r%2?deep:wide)*uu*2,h=(r%2?wide:deep)*vv*2
   furniture(x,x+round(h*.5)+(design.f===4?8:design.f===0||design.f===3?6:0),design,r,w,h)
  }else if(k===2)cottage(x,side-12,design)
  else kite(x,x-8,0,design)
 }finally{c=brush;look=before}
}
if(mirrorOnly)return {pixelPreview,teaPortrait,printPreview}
resize()
function backdrop(dest,focus){
 const ctx=dest.getContext('2d')
 ctx.imageSmoothingEnabled=false
 if(focus){
  const width=focus.stage?132:68,height=width*dest.height/dest.width
  ctx.drawImage(layer,ox+focus.x*uu-width*.5,oy+focus.z*vv-(focus.stage?17:11.9)-height*.5,width,height,0,0,dest.width,dest.height)
  return
 }
 const side=currentField()?570:room?263:592,tall=dest.height*side/dest.width
 ctx.drawImage(room?layer:frameLayer,ox+280-side/2,oy+(currentField()?105:room?143:116)-tall/2,side,tall,0,0,dest.width,dest.height)
}
// Count the sprites retained by the current map and the canvases behind
// them, so long walks and return flights can check for unbounded growth.
function stats(){
 const objects=[...roofs,...treasures,...portGuests]
 const surfaces=[canvas,layer,frameLayer,portraitLayer,streetLayers?.actor?.canvas,streetLayers?.ground?.canvas,
   ...objects.map(o=>o.image)].filter(Boolean)
 return {objects:objects.length,buffers:surfaces.length,pixels:surfaces.reduce((n,a)=>n+a.width*a.height,0)}
}
return {build,resize,draw,project,pick,pixelPreview,teaPortrait,printPreview,paperFurniture,backdrop,stats}
}
