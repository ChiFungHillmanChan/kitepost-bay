// Thirty little reliefs. Each shopfront, passage, counter and passport
// uses the same drawing. The nine-cell needlework in bay-art.js remains
// on small cloth patches, route mosaics and the couriers' lapels.
const enamel=(()=>{
 const tau=Math.PI*2,rad=Math.PI/180,L=[-1,1]
 const ink='#402944',steel='#354d77',plum='#813856',skin='#fff1bd',gold='#ffb527',lemon='#ffdd57',sun='#ff8b27',
  wood='#b9562b',rust='#da592d',chestnut='#874024',red='#f5414a',rasp='#bb2746',rose='#ff8892',pink='#ffa9c9',
  blue='#329bd2',ocean='#146590',pearl='#c4eff9',cyan='#54def2',mint='#74e8bd',jade='#008377',green='#58952d',
  lilac='#b8a3ff',paper='#fffdf1',black='#27213f',milk='#fff5e0'
 // The town and the passport use identical artwork before and after a visit.
 // Reward logic lives with the activity, outside the rendering routines.
 function drawing(id,pen){
  const o=(x,y,w,h,f,a=0)=>pen('s',f,x,y,w,h,a)
  const b=(x,y,w,h,f,a=0)=>pen('b',f,x,y,w,h,a)
  const d=(x,y,w,h,f,a=0)=>pen('o',f,x,y,w,h,a)
  const p=(x,y,r,f)=>o(x,y,r*2,r*2,f)
  const l=(x,y,u,v,w,f)=>b((x+u)/2,(y+v)/2,Math.hypot(x-u,y-v),w,f,Math.atan2(v-y,u-x)/rad)
  const star=(x,y,r,c)=>{d(x,y,r*.84,r*2,c);d(x,y,r*1.75,r*.8,c)}
  const jewel=(x,y,r,v=cyan)=>{p(x,y,r+.5,ink);p(x,y,r,v);p(x-.3*r,y-.4*r,.31*r,paper)}
  const eyes=(x,y,w=1)=>{
   for(let j of L){
    o(x+2.82*j*w,y,1.83*w,2.69*w,black)
    p(x+(2.82*j-.21)*w,y-.57*w,.418*w,paper)
    o(x+4.49*j*w,y+1.452*w,1.91*w,.984*w,rose)
   }
  }
  switch(id){
   case 'workshop':
    // Broad plane blade, brass ferrule and wooden handle.
    l(-6,6,4,-4,4.8,chestnut);p(-6,6,2.4,chestnut)
    l(-6,6,1,-1,2.81,sun);p(-6.2,6.2,1.43,sun)
    p(-6,6,.65,chestnut)
    b(1,-.89,3,5.51,ink,-45)
    b(2.29,-2.146,2.5,7.92,steel,-45)
    b(3.721,-3.633,6.62,8.44,wood,-45)
    b(4.448,-4.36,4.926,7.534,gold,-45)
    l(1.739,-4.126,4.021,-6.35,1.24,skin)
    l(1.126,-1.326,3.917,1.632,.81,lemon)
    break
   case 'hospital':
    for(let a of [0,90])b(0,0,17.6,6.71,plum,a)
    for(let a of [0,90])b(0,0,15.85,5.21,rasp,a)
    for(let a of [0,90])b(-.17,-.53,15.38,4.92,red,a)
    b(-5.33,-1.62,3.773,.77,rose);b(-1.55,-5.4,.77,3.632,rose)
    p(-1.31,-.54,1.76,paper);p(1.31,-.54,1.76,paper)
    d(0,.588,5.726,4.479,paper)
    break
   case 'gallery':
    o(2.351,-2.663,5.072,19.023,ink,44)
    o(2.65,-2.968,3.571,17.072,gold,44)
    l(2,-3,6,-7,1.034,paper)
    o(-4.55,4.476,6.526,8.926,plum,43)
    d(-6.68,6.541,5.362,6.402,rasp,37)
    o(-4.689,4.439,5.117,7.426,red,44)
    b(-.773,1,3.228,5.507,ocean,-47);b(-.684,.938,1.62,5.409,cyan,-47)
    o(-5.452,3.961,1.411,3.316,pink,43)
    p(-7.742,-2.35,1.77,blue);p(-5.122,-5.985,1.481,jade)
    break
   case 'sled':
    for(let j of L){
     o(6.461*j,1.96,3.827,8.214,ink,j*-24)
     o(3.226*j,7,5.189,2.637,sun,j*12)
    }
    o(0,-.598,12.666,15.61,steel);o(0,.52,11.136,11.764,paper)
    for(let j of L)p(j*2.757,-1.894,2.659,paper)
    eyes(0,-1.793,.876);d(0,.169,4.812,3.46,sun)
    o(0,2.682,12.368,2.62,red)
    b(3.98,4.681,2.046,5.029,red,-18)
    b(4.191,5.598,2.046,.872,lemon,-18)
    break
   case 'hotel':
    // A room key stands out against the blue enamel even without its label.
    p(2.77,-3,5.978,ink);o(-3.021,3.214,4.751,14.309,ink,47)
    b(-3.03,3.328,12.479,3.41,gold,-47)
    for(let j of [0,1]){
     l(-5.481+2.237*j,5.386-2.594*j,-2.773+2.239*j,8.071-2.594*j,2.639,wood)
     l(-5.492+2.237*j,5.14-2.594*j,-3.012+2.239*j,7.684-2.594*j,1.922,gold)
    }
    p(2.896,-3,5.222,wood);p(2.896,-3.362,4.945,gold)
    p(2.896,-3.362,2.581,ink);p(2.896,-3.362,1.884,cyan)
    o(.77,-6.232,2.941,1.123,paper,-28)
    l(-7,6.387,-1,-.39,.94,skin)
    star(6.87,3.26,2.157,paper);star(-6.326,-4.316,2,lemon)
    break
   case 'bell':
    jewel(0,-7.106,1.776,lemon)
    p(0,6.379,2.943,wood);p(0,6.747,1.765,gold)
    o(0,.27,12.094,14.186,chestnut);o(0,0,10.584,13.253,sun)
    o(-.51,-.496,9.284,11.871,gold)
    o(-2.579,-1.513,1.863,5.123,skin,15)
    o(0,4.061,16.453,5.649,chestnut);o(0,3.653,14.991,4.269,lemon)
    o(0,4.564,12.331,1.62,wood)
    b(0,1.024,10.994,1.548,rasp)
    p(0,1.036,1.435,rose)
    break
   case 'tea':
    for(let j of L){
     const u=j*2.421
     l(u-1,-3.526,u+.51,-5.864,1.352,wood)
     l(u+.44,-5.215,u-.716,-7.476,1.38,wood)
    }
    o(0,6,18.91,4.612,ink);o(0,5.691,17.274,3.459,red)
    jewel(5.816,1.913,3.792,red);p(6.146,1.846,1.991,milk)
    o(-1.25,1.42,13.61,10.503,plum)
    o(-1.25,1.735,11.862,8.43,paper)
    o(-1.25,-1.921,14.27,4.35,rasp);o(-1.25,-1.817,11.526,2.538,wood)
    o(-1.873,-2.24,6.738,.947,sun)
    p(-1.075,2.58,2.117,red);star(-1.075,2.58,1.234,skin)
    break
   case 'press':
    b(1.28,-1.071,14.147,13.656,rasp,9)
    b(-.45,.68,17.512,13.25,ink,-5)
    b(-.406,.649,15.919,11.556,paper,-5)
    b(-.786,-3,13.416,1.747,ink,-5)
    b(-3.78,.624,6.281,4.136,red,-5)
    d(-4,.726,4,3,lemon,11)
    for(let i=0;i<3;i++)b(3.031,-1.326+1.924*i,5.529,1.149,steel,-5)
    b(-.536,4.626,12.961,1.07,ink,-5)
    break
   case 'stage':
    for(const j of L){
     jewel(j*6.423,-3.358,2.79,sun)
     p(j*6.391,-3.27,1.477,rasp)
    }
    o(0,-.516,16.127,12.589,rasp)
    b(0,5,10.713,4.384,red);b(0,4.546,9.085,2.351,paper)
    for(const j of L){
     const x=j*3.942
     jewel(x,-1.154,3.646,paper)
     p(x+j*.348,-1.106,2.45,ink);p(x-.389,-2.111,.863,paper)
     o(j*4.173,-5.432,6.743,1.879,gold,-13*j)
    }
    o(0,1.971,5.279,3.799,red);p(0,2,1.151,ink)
    jewel(0,-6.146,2.353,lemon)
    for(let j of [-2,-1,0,1,2])o(j*1.921,7.012,1.753,2.78,j%2?lemon:milk)
    break
   case 'aquarium':
    for(const j of L){
     o(6.478,j*2.215,4.361,7.831,rasp,j*26)
     o(6.258,j*2,2.611,6.677,red,j*26)
     o(.643,j*4.701,6.597,3.373,sun,j*41)
    }
    o(-1.93,.238,14.681,11.614,wood);o(-1.883,0,13.365,10,gold)
    o(-3.04,-.564,9.154,8.18,sun);o(-3.546,.25,8.207,8.854,lemon)
    p(-4.98,-.542,1.784,ink);p(-5.531,-1.095,.713,paper)
    o(-3,1.136,2.51,1.172,rose)
    jewel(-7,-6,.855,cyan);jewel(-4.152,-7.681,1,pearl)
    break
   case 'dive':
    b(0,-1.525,17.67,9.317,ink)
    for(const j of L){
     const u=j*4.074
     jewel(u,-1.198,5.505,cyan)
     p(u,-1.084,3.858,ocean);p(u,-1.314,3.118,blue)
     o(u-.726,-1.698,1.128,4.61,paper,37)
    }
    b(0,1.252,2.241,6.476,ink);d(.074,3.269,4.826,3.87,red)
    o(0,6.446,7.71,2.983,ink);o(0,6.211,4.607,1.307,pearl)
    break
   case 'shell':
    for(const j of [-2,-1,0,1,2]){
     const x=3.252*j,y=-2.466+.714*j*j
     o(x,y,6.378,13.25,plum,j*22)
     o(x,y,4.758,12.026,j%2===0?red:rose,j*22)
     o(x-.641,y-1.716,1.186,5.824,milk,j*22)
    }
    o(0,5.338,11.571,4.743,rasp);o(0,5.6,8.718,3.322,rose)
    jewel(0,2.467,3.559,pearl)
    break
   case 'lost':
    for(let j of L)p(j*5.131,6.853,1.74,ink)
    b(0,-5.147,7,6.477,ink);b(0,-5.42,3.721,2.521,skin)
    b(0,1,17.818,11.48,ink);b(0,1,16.19,9.721,wood)
    b(0,.618,15.933,8.394,gold)
    for(let j of L){
     b(j*4.73,.609,2.088,9.153,chestnut)
     b(j*4.73,1,2.558,2.389,paper)
    }
    b(.17,.88,5.816,5.03,rasp,18);star(0,1,2,paper)
    break
   case 'train':
    b(0,7.835,18.935,1.503,ink)
    for(let j of L)jewel(5.307*j,6.097,1.582,paper)
    b(0,-7.072,6.586,3.441,steel);b(0,.042,14.621,11.811,ink)
    b(0,.441,13.079,9.826,red)
    for(let j of L){
     b(j*3.181,-1.717,5.03,4.901,paper)
     b(j*3.181,-1.716,4.027,3.755,cyan)
     l(j*3.181+1,-3,j*3.181-1,-.623,.911,paper)
     p(j*4.615,3.07,1.068,skin)
    }
    b(0,-5.856,15.588,2.089,steel)
    jewel(0,2.526,2.143,lemon)
    b(0,5.243,15.114,1.851,ink)
    break
   case 'camp':
    b(-.485,-4.666,1.62,10.233,chestnut)
    b(2.91,-6.982,6.931,3.322,red,10)
    for(let j=0;j<6;j++)b(0,5.542-1.629*j,17.771-2.626*j,2.062,sun)
    for(let j of L){
     l(.207*j,-3.621,8.882*j,6.057,2.04,chestnut)
     l(.05*j,-3,8.121*j,6.29,1.312,lemon)
    }
    b(0,5.463,8.914,2.461,ink);b(0,3,5.446,2.983,plum);b(0,.711,2.467,2.644,plum)
    b(0,7.372,18.654,1.67,ink);star(-5.8,-5.438,2.031,lemon)
    break
   case 'oven':
    p(0,.388,9.176,chestnut);p(0,-.127,8.142,sun)
    p(-.353,-.984,7.409,'#ffd474')
    for(const [x,y] of [[-3,-5],[2.41,-4.07],[-4.66,.166],[.163,-.32],[4.966,.357],[1.576,4.197],[-3.176,4.761]]){
     p(x,y,1.611,chestnut)
     o(x-.303,y-.426,1.311,.681,wood,-31)
    }
    p(-5.48,-2.041,.983,paper)
    break
   case 'cafe':
    d(0,4.565,10.448,11.704,wood)
    for(let j=0;j<4;j++)b(0,2.846+1.526*j,8-1.633*j,1.945,gold)
    for(let j of L)l(j*3.193,3.378,-j*1.525,7.874,.867,wood)
    for(let j of L){
     p(j*3.096,.121,4.541,plum);p(j*3.096,0,3.888,paper)
     p(j*4.94,1.098,1.51,pink)
    }
    p(0,-3.556,5.451,rasp)
    p(0,-3.844,4.684,red)
    o(-1.69,-5.621,3.21,1.661,paper,-26)
    for(let j of L)b(j*2.513,-2,1.05,2.416,lemon,j*21)
    b(0,3.46,10.999,1.457,wood)
    break
   case 'candy':
    for(let j of L){
     d(7.774*j,.233,6.87,11.413,wood)
     b(7.91*j,0,3.781,8.784,gold)
     d(7.14*j,0,5.78,9.09,lemon)
     l(5.69*j,-.53,9.434*j,-2.639,1.24,sun)
    }
    p(0,0,7,plum);p(0,0,6.249,red)
    for(let i=0;i<6;i++){
     const a=i*tau/6
     o(Math.sin(a)*3,-Math.cos(a)*3,2.533,6,paper,a/rad+15)
    }
    p(0,0,1.343,red)
    break
   case 'dojo':
    l(0,3.243,1.089,6.986,1.32,ink);l(.99,6.73,4.868,9.037,1.262,ink)
    for(let j of L)d(2.383+j*1.489,7.592+j*.557,4.712,3.51,j<0?red:gold,-6)
    d(0,-1.351,19.081,16.555,ink)
    d(0,-1.35,16.79,14.183,red)
    for(let j of L)d(3.533*j,-1.477-j*2.756,7.577,6.819,gold)
    l(0,-7.965,0,5.191,.83,plum)
    l(-8,-1.363,8,-1.363,.891,plum)
    jewel(0,-1.352,1.376,lemon)
    break
   case 'nursery':
    for(let j of L){
     p(j*6.611,-4.854,3.467,ink);p(j*6.611,-4.854,1.852,rose)
    }
    o(0,.391,18.416,16.816,ink)
    o(0,.119,15.981,13.924,paper)
    for(let j of L){
     o(3.657*j,-.619,4.867,6.271,ink,j*-36)
     p(3.341*j,-1.467,1.153,paper)
     o(5.476*j,2.64,2.417,1.491,rose)
     l(0,3.561,1.621*j,2.489,1.131,ink)
    }
    o(0,1.757,3.039,2.22,ink)
    break
   case 'water':
    o(0,1.686,14.572,14.652,steel)
    d(0,-.27,14.581,19.936,steel)
    o(0,1.69,12.824,12.687,blue)
    d(0,0,12.939,17.877,blue)
    o(-.414,.421,11.046,12.106,cyan)
    o(-3.156,-.66,1.911,5.485,paper,26)
    p(-2.958,3.141,1.069,paper)
    star(6.239,-5.168,2.794,lemon)
    break
   case 'robot':
    b(0,-6.088,1.532,4.64,ink);jewel(0,-7.857,1.413,red)
    b(0,1.256,19.856,7.355,ink)
    b(0,1.27,18.678,5.079,red)
    b(0,7.15,9.206,2.762,ink);b(0,.71,15.334,12.4,ink)
    b(0,.561,14,10.697,cyan);b(0,.16,12.651,7.046,steel)
    for(let j of L){
     o(j*3.162,0,2.54,4.213,cyan)
     p(j*3.146,-.9,.827,paper)
    }
    b(0,4.592,3.832,.852,steel)
    break
   case 'arena':
    d(0,0,19.564,19.564,cyan);d(0,0,16.247,16.247,ocean)
    d(0,0,12.981,12.981,ink)
    star(0,0,8.911,gold);star(0,0,5.39,lemon)
    star(0,0,3.79,paper)
    for(let j of L)for(let s of L)p(j*6.368,s*6.368,1.321,rose)
    break
   case 'signal':
    for(let j of L)for(let i=0;i<2;i++){
     const x=j*(4.126+i*3.353),c=i?gold:cyan
     l(x,-5.166-i*1.462,x+j*1.63,-3,1.738,c)
     b(x+j*1.527,-1.59,1.866,3.351,c)
     l(x+j*1.526,-.454,x,2.152+i*1.87,1.793,c)
    }
    for(let j of L)l(0,-2.517,j*3.212,7.163,2.04,paper)
    b(0,4.601,5.379,1.277,paper)
    b(0,7.066,9.561,2.072,red)
    p(0,-2.412,3.153,red);p(-.55,-3.051,1.38,lemon)
    break
   case 'loom':
    for(let j of L){
     b(j*3.89,0,1.41,17.758,skin)
     p(j*3.923,-8.115,1.491,lemon)
    }
    b(0,-.25,15.284,13.195,rasp)
    b(0,.516,14.166,11.621,pink)
    for(let j of [-1,0,1]){
     d(j*4.279,-.723,4.697,6.955,rasp)
     d(j*4.279,-.723,2.471,3.312,gold)
    }
    for(let y of [-4.813,3.615])b(0,y,15.056,1.364,paper)
    b(0,5.698,15.438,2.189,red)
    for(let j of [-2,-1,0,1,2])b(j*2.791,7.103,1.197,2.646,lemon)
    break
   case 'palace':
    p(-.873,.021,8.755,sun);p(-.906,-.393,8.493,lemon)
    p(2.795,-2.379,7.566,'#483888')
    star(4.063,-1.646,5.142,pink)
    star(4.063,-1.646,3.056,paper)
    p(-6.515,1.756,.912,paper);p(-4.558,4.471,.698,paper)
    break
   case 'air':
    for(let j of L)l(j*5.112,1.842,j*2.412,6.706,1,skin)
    b(0,6.511,7.741,4.949,chestnut)
    b(0,6.101,6.067,3.322,gold)
    b(0,5.266,7.99,1.26,skin)
    o(0,-2.391,20.334,12.643,rasp)
    o(0,-2.525,18.718,10.896,red)
    o(0,-2.533,11.542,10.826,paper)
    o(0,-2.527,5.531,10.818,rose)
    b(0,-1,18.54,2.625,lemon)
    o(-3.589,-5.728,3.196,1.667,paper,-27)
    break
   case 'forge':
    // A blade of blue steel with a wrapped hilt and brass guard.
    p(-6.369,6.141,2.446,wood)
    b(-4.378,4.229,8.273,3.724,plum,-45)
    for(let j of [0,1,2])b(-6.481+j*1.44,6.289-j*1.44,1.21,3.286,red,-31)
    b(2.507,-2.689,12.194,5.203,ink,-45)
    d(6.733,-6.895,6.813,6.878,ink,43)
    b(2.65,-2.518,12.827,3.783,cyan,-45)
    b(2.2,-3.114,12.795,1.776,paper,-45)
    b(-2.232,2.162,2.926,13.809,wood,-45)
    b(-2.279,1.916,2.078,13.595,lemon,-45)
    jewel(-2.169,2.062,1.964,red)
    break
   case 'keep':
    d(-3.353,-2.902,7.157,14.609,rasp,24)
    d(4.627,-2.523,6.773,12.584,red,29)
    o(0,1.68,16.418,14.577,rasp)
    o(0,1.244,14.695,13.62,red)
    d(-1.22,-3,9.27,14.673,red,17)
    o(0,2.94,9.535,10.203,gold)
    d(1.428,-.875,6.513,10.753,gold,-7)
    o(-.547,4.618,4.671,6.468,paper)
    d(-7.397,-5.743,1.726,3.174,gold,19)
    d(5.691,-7.404,2.021,2.529,sun,31)
    break
   case 'library':
    for(let j of L){
     b(4.356*j,1.261,9.761,14.265,ink,-j*13)
     b(4.33*j,.977,8.591,12.581,j===1?red:gold,-j*13)
     b(4.318*j,-.173,7.441,11.118,paper,-j*13)
     for(let k of [-1,0,1])b(4.309*j,.312+2.713*k,5.286,1.06,j>0?red:steel,-j*13)
    }
    b(0,.621,1.488,15.465,ink)
    b(4.689,-3.489,1.999,7.872,rasp)
    star(-3.95,-5.149,3.141,sun)
    break
   default:throw Error('Unknown shop sign')
  }
 }
 const colours=[
  ['#673725','#cd8247','#fff5d6'],['#283267','#92e4ff','#24487f'],
  ['#791d39','#ffba32','#fff4cc'],['#174168','#52e4dc','#e5fffd'],
  ['#632c28','#ffb73b','#fff1c4'],['#982f59','#ffd1dd','#fffdf5'],
  ['#145c53','#8ad6a0','#fff2c8'],['#40116e','#ff73c8','#252158'],
  ['#55205f','#ffe365','#483888'],['#412639','#eb983b','#343459']
 ]
 const cache=new Map()
 function swatches(r){
  if(cache.has(r.id))return cache.get(r.id)
  const ops=[]
  drawing(r.id,(type,c,x,y,w,h,a)=>ops.push([type,c,x,y,w,h,a]))
  cache.set(r.id,ops)
  return ops
 }
 function paint(k,r,scale){
  const line=swatches(r),dz=.074/line.length
  for(const [j,[key,col,x,y,w,h,angle]] of line.entries()){
   k.part(key+'u',col,x*scale,-y*scale,.003+j*dz,scale*w,scale*h,dz*1.41,0,0,-angle*rad)
  }
 }
 function hang(k,r,x,y,z,size){
  const [back,trim,centre]=colours[r.d-6],outer=size>1.54
  const ice=r.d===7,honey=r.d===11,rect=r.d===10||r.d===13
  const width=(rect?1.38:1.399)*size,H=width*(rect?.844:1)
  const disk=(col,t,u,hot=false)=>{
   if(rect){
    const a=width*u,h=H*u,p=.197*size
    const face=hot?'bu':'b'
    k.part(face,col,0,0,t,a-p,h,.106)
    k.part(face,col,0,0,t-.004,a,h-p,.096)
    for(let s of L)for(let j of L)k.part(hot?'cu':'c',col,s*(a-p)/2,j*(h-p)/2,t,p,.1,p,Math.PI/2)
   }else k.part(hot?'cu':'c',col,0,0,t,width*u,.108,H*u,Math.PI/2)
  }
  k.at(x,y,z,()=>{
   if(outer){
    // Ten different shopfronts. These extra flourishes stay outside
    // the 24-unit centre shared with the signs above the workbench.
    if(ice||honey)for(let j=0;j<12;j++){
     const a=j*tau/12,u=.61*size*Math.sin(a),v=.61*size*Math.cos(a)
     k.part(ice?'o':'s',ice?j%2?pearl:cyan:j%2?pink:paper,u,v,-.046,size*.263,size*(ice?.411:.287),.141,0,0,-a)
    }
    if(r.d===6||r.d===12)for(let j of L){
     for(let m=0;m<2;m++)k.orb(m?green:jade,j*size*(m?.593:.667),m?.313*size:.083,-.013,.267*size,.484*size,.162,0,0,-j*.718)
     k.orb(gold,j*size*.698,-.201,-.017,.173*size,.173*size,.174)
    }
    if(r.d===9||r.d===14)for(let j of L)for(let m of [0,1,2]){
     const s=size*(m===1?.265:.205)
     k.orb(m%2?trim:paper,j*size*(m===1?.667:.619),(m-1)*size*.221,-.022,s,s,.122)
    }
    if(r.d===8||r.d===15)for(let j of L)for(let m of L)
     k.part('o',j*m>0?sun:gold,j*size*.479,m*size*.449,-.023,size*.289,size*.357,.153,0,0,-m*j*.753)
   }
   disk(back,0,1)
   disk(trim,.076,.929,k.dusk&&r.d>=13)
   disk(back,.146,.843)
   disk(centre,.211,.768,true)
   k.at(0,0,.275,()=>paint(k,r,size*(rect?.039:.0464)))
  },outer?-.268:-.132)
 }
 const badges=new Map()
 function stamp(r,n){
  if(!badges.has(r.id)){
   const [back,trim,centre]=colours[r.d-6]
   const strokes=swatches(r).map(([type,c,x,y,w,h,a])=>{
    const pos=' fill="'+c+'"'+(a?' transform="rotate('+a.toFixed(2)+' '+x+' '+y+')"':'')
    if(type==='s')return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w/2+'" ry="'+h/2+'"'+pos+'/>'
    if(type==='b')return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'"'+pos+'/>'
    return '<path d="M'+x+' '+(y-h/2)+'l'+w/2+' '+h/2+' -'+w/2+' '+h/2+' -'+w/2+' -'+h/2+'Z"'+pos+'/>'
   }).join('')
   badges.set(r.id,'<circle r="13.2" fill="'+trim+'" stroke="'+back+'" stroke-width="1.4"/><circle r="11.2" fill="'+centre+'" stroke="'+back+'" stroke-width=".67"/>'+strokes)
  }
  return '<svg viewBox="-14 -14 28 28" width="'+n+'" height="'+n+'" aria-hidden="true">'+badges.get(r.id)+'</svg>'
 }
 return {paint,hang,stamp,swatches}
})()
