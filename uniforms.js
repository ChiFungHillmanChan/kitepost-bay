// Work clothes for all six jobs, shared by the player, friends and both
// renderers. Eight by eight stitches, drawn for the bay.
const workWear=(()=>{
 const ink={'.':null,w:'#fffdf2',n:'#23365f',b:'#2f72c9',y:'#ffcf3f',r:'#e4483f',g:'#2f9e6b',o:'#ff8b2d',t:'#2bb0a5',p:'#8a59c9',k:'#46303a',s:'#aab6c4',m:'#8a5a3c',c:'#fff1c9'}
 const sets=[
  {base:'b',pants:'#23365f',hat:'#23365f',hatStyle:0,rows:['nn.ww.nn','n..kk..n','...kk...','.y.kk...','yyykk...','.y.kk...','nnnyynnn','........']},
  {base:'c',pants:'#6a4a8d',hat:'#e4483f',hatStyle:0,rows:['p......p','pp....pp','.wwwwww.','.wrwwyw.','.wwwwww.','.wbwwgw.','.wwwwww.','..wwww..']},
  {base:'w',pants:'#2bb0a5',hat:'#fffdf2',hatStyle:0,duty:'hospital',rows:['t..kk..t','.k.kk.k.','.k....k.','..k..k..','...rr...','..rrrr..','...rr...','tttttttt']},
  {base:'g',pants:'#7a4a34',hat:'#fff1c9',hatStyle:2,glasses:true,rows:['ww....ww','.ww..ww.','..wrrw..','...rr...','.ccccc..','.cmcmc..','.ccccc..','........']},
  {base:'o',pants:'#3a5f8a',hat:'#ffcf3f',hatStyle:1,rows:['y.y..y.y','y.y..y.y','yyyyyyyy','y.y..y.y','y.y..y.y','yyyyyyyy','mmmssmmm','m.m..m.m']},
  {base:'t',pants:'#46303a',hat:'#8a5a3c',hatStyle:1,glasses:true,rows:['w......w','.w.yy.w.','..yyyy..','.yykkyy.','.yykkyy.','..yyyy..','k..yy..k','kk....kk']}
 ]
 function dress(base,i){
  const v=sets[i]
  if(!v)return base
  const {costume,...face}=base.avatar,colour=ink[v.base],patch=Array.from(v.rows.join(''),c=>ink[c]||colour)
  const avatar={...face,hat:v.hat,hatStyle:v.hatStyle,pants:v.pants}
  if(v.glasses&&!avatar.glasses)Object.assign(avatar,{glasses:true,rims:0})
  const look={...base,avatar,jacket:colour,wear:{f:0,deco:-1,color:colour,patch},wearPatch:patch,work:i}
  for(const k of ['items','baseSuit','basePack','propSet','little','duty','courier'])delete look[k]
  if(v.duty)look.duty=v.duty
  return look
 }
 // Each work hat has its own outline. Its coordinates are relative to the
 // puppet's hat joint, so badges and tassels tilt with the child's head.
 function hat(kit,i){
  const {at,part,box,orb,cir,wire}=kit
  const navy='#24365f',gold='#ffbf31',light='#fff2b7',milk='#fff8e6',berry='#e64254',brass='#b36120',mint='#25aba4'
  const stud=(x,y,z,c,r=.1)=>orb(c,x,y,z,r,r,r)
  const disc=(x,y,z,c,r)=>cir(c,x,y,z,r,.088,r,Math.PI*.5)
  const arc=(x,y,z,rx,rz,c,r,start=-1.43,end=1.43,n=15)=>{
   for(let j=0;j<n;j++){
    const a=start+(end-start)*j/n,b=start+(end-start)*(j+1)/n
    wire(x+rx*Math.sin(a),y,z+rz*Math.cos(a),x+rx*Math.sin(b),y,z+rz*Math.cos(b),r,c)
   }
  }
  const crown=(c,h=.93)=>part('h',c,0,.124,-.062,2.164,h,1.998)
  const bill=(c,edge)=>{orb(edge,0,.004,.53,2.071,.161,1.385);orb(c,0,.04,.536,2.016,.16,1.404)}
  if(i===0){
   crown('#31548a')
   cir(navy,0,.157,-.026,2.171,.315,2.035)
   cir('#335f9c',0,.398,-.023,2.362,.279,2.144,-.054)
   orb('#3f70ac',0,.52,-.068,2.322,.332,2.134,-.064)
   bill('#203354','#121d3b')
   arc(0,.193,-.026,1.086,1.02,gold,.053)
   for(const s of [-1,1])stud(s*1.074,.19,.07,gold,.149)
   // A four-point harbour compass and a prismatic blue pin.
   disc(0,.398,1.037,brass,.519);disc(0,.402,1.094,gold,.46);disc(0,.401,1.138,'#2b62a0',.351)
   for(let j=0;j<2;j++)box(light,0,.411,1.191,.089,.32,.05,0,0,j*Math.PI/2)
   box(milk,0,.412,1.22,.149,.149,.05,0,0,.785)
  }else if(i===1){
   crown('#b9234a',.831)
   cir('#913453',0,.084,0,2.109,.227,1.981)
   orb('#f14462',-.116,.32,0,2.487,.774,2.149,0,0,-.188)
   orb('#ff6a72',-.218,.53,-.052,2.063,.434,1.894,0,0,-.188)
   orb('#a92c49',-.267,.779,-.086,.274,.188,.235)
   at(.542,.296,.901,()=>{
    orb(brass,0,0,-.03,.688,.537,.123)
    orb('#ffe499',0,.019,.015,.675,.487,.115)
    for(const [x,y,c] of [[-.19,.01,berry],[-.075,.135,'#4795cf'],[.072,.102,mint],[.194,.017,gold]])stud(x,y,.097,c,.108)
    disc(-.039,-.086,.083,'#9b4834',.126)
    wire(.132,-.219,.129,.416,.43,.137,.058,'#814436')
    wire(.321,.219,.137,.4,.393,.14,.081,milk)
    orb('#417ed0',.438,.47,.14,.111,.227,.127,0,0,-.36)
   },-.171,.338,-.254)
  }else if(i===3){
   crown('#267568',.746)
   cir('#15615b',0,.123,-.043,2.105,.195,2.012)
   // A school cap with a cloth page edge, a brass button and yarn tassel.
   at(0,.461,0,()=>{
    box('#154352',0,0,0,1.95,.134,1.95)
    box('#60cc98',0,.067,0,1.851,.085,1.851)
    box('#205e60',0,.118,0,1.796,.041,1.796)
   },.021,.785,.02)
   wire(0,.638,0,1.142,.624,.24,.058,gold)
   stud(0,.644,0,gold,.192)
   wire(1.142,.624,.24,1.158,.181,.275,.045,gold)
   stud(1.158,.156,.275,brass,.116)
   for(let j=-2;j<=2;j++)wire(1.158,.139,.275,1.175+j*.046,-.121,.285-j*.023,.055,j%2?light:gold)
   for(const s of [-1,1])box(milk,s*.13,.196,1.008,.238,.179,.055,0,0,s*.15)
   wire(0,.12,1.036,0,.274,1.036,.036,gold)
  }else if(i===4){
   crown('#ffb315',1.165)
   cir('#da7116',0,.061,0,2.213,.218,2.067)
   cir('#ffe045',0,.149,0,2.223,.146,2.095)
   bill('#ffcc25','#b9600e')
   for(const side of [-1,0,1]){
    const x=side*.482
    orb(side?gold:'#ffe66d',x,.429,-.071,.269,.706-Math.abs(side)*.192,1.777-Math.abs(side)*.163)
   }
   for(const s of [-1,1]){
    arc(0,.114,0,1.112,1.052,milk,.096,s*.368,s*1.194,4)
    box('#fd8b14',s*.994,.093,.116,.254,.371,.38)
   }
   box('#dc7b12',0,.394,.949,.564,.426,.119,0,0,.117)
   box('#fff2a5',0,.399,1.008,.486,.353,.098,0,0,.117)
   box('#3b5870',0,.423,1.072,.321,.068,.046,0,0,.117)
   wire(-.017,.432,1.085,.011,.263,1.085,.059,'#895739')
  }else if(i===5){
   crown('#9c6142',1.132)
   cir('#5e3340',0,.119,-.024,2.178,.281,2.039)
   arc(0,.122,0,1.091,1.039,'#cd8946',.087)
   wire(-.751,.265,.07,-.981,.837,.05,.079,brass)
   stud(-.981,.837,.05,'#ffbd43',.243);stud(-.992,.877,.138,light,.081)
   box(gold,0,.326,1.044,.484,.088,.097)
   for(const s of [-1,1]){
    at(s*.442,.312,.944,()=>{
     disc(0,0,0,'#433049',.849)
     disc(0,0,.073,'#df942f',.78);disc(0,0,.129,'#ffe36e',.675)
     disc(0,0,.174,'#21506f',.567);disc(0,0,.218,'#45bacc',.461)
     wire(-.158,.004,.274,.022,.178,.274,.054,milk)
     stud(.098,-.087,.268,'#aef9fb',.078)
    },-.178,s*.315,0)
   }
  }
 }

 function pixels(i,{box,edge,oval,line,shape,ink,white},side){
  const milk='#fff0ba',gold='#ffcb37',navy='#264272',x=side*2
  const button=(x,y,c)=>{oval(x,y,2,2,ink);oval(x,y,1,1,c)}
  if(i===0){
   oval(-1,-33,13,5,ink);oval(-1,-33,12,4,'#456bac')
   edge(-11,-32,23,6,navy);box(-10,-31,21,1,gold)
   edge(-11+x,-29,23,3,'#17294d')
   oval(x,-33,4,4,'#703722');oval(x,-33,3,3,gold)
   box(x-2,-33,5,1,white);box(x,-35,1,5,white);box(x,-33,1,1,navy)
  }else if(i===1){
   edge(-10,-32,21,5,'#862943')
   oval(-2,-34,13,5,ink);oval(-2,-34,12,4,'#ed3f61')
   oval(-7,-36,6,3,'#ed3f61');box(-10,-37,6,1,'#ff8d90')
   button(-4,-39,'#993433')
   const a=5+x
   oval(a,-32,5,4,ink);oval(a,-32,4,3,milk)
   box(a-3,-33,2,2,'#db4258');box(a-1,-34,2,2,navy);box(a+1,-33,2,2,'#239262');box(a-1,-31,1,1,ink)
   line(a+1,-29,a+5,-37,ink,2);box(a+4,-38,2,3,'#448cd8')
  }else if(i===3){
   edge(-10,-35,21,7,'#227460')
   shape(0,-36,[[-15,0],[0,-5],[15,0],[0,5]],ink)
   shape(0,-36,[[-12,0],[0,-4],[12,0],[0,4]],'#275c65')
   line(0,-36,12,-35,gold);line(12,-35,12,-29,gold)
   edge(10,-30,5,5,gold);box(12,-28,1,3,milk)
   box(x-3,-31,3,2,white);box(x+1,-31,3,2,white)
   box(x,-30,1,2,gold)
  }else if(i===4){
   oval(0,-32,11,7,ink);oval(0,-32,10,6,gold)
   for(let j=-1;j<=1;j++)box(j*5-1,-38+Math.abs(j)*2,3,6,'#ffdc67')
   edge(-12+x,-30,25,4,gold);box(-9,-31,18,1,white)
   edge(x-3,-36,7,6,milk);box(x-2,-34,5,1,navy);box(x,-33,1,2,ink)
  }else if(i===5){
   oval(0,-32,12,7,ink);oval(0,-32,11,6,'#a9653f')
   edge(-11,-32,23,5,'#633341')
   line(-9,-31,-12,-39,ink,2);button(-12,-39,gold)
   for(const s of [-1,1]){
    const a=s*5+x
    oval(a,-32,5,5,ink);oval(a,-32,4,4,gold);oval(a,-32,3,3,navy);oval(a,-32,2,2,'#41bacd')
    box(a-2,-34,2,2,white);box(a+1,-31,1,1,white)
   }
   box(x-1,-33,3,2,gold)
  }
 }

 return {dress,sets,hat,pixels}
})()
