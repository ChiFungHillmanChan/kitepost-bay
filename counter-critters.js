// Table guests. The neutral pose is centred on the nose, with the ears
// between -45 and -22. Bodies, paws, ears, eyes and scarves have their
// own pivots. Faces also fit the little medallions on each card.
const portVisitors=[
 ['Rabbit','白兔','fffaf3 fca6af e95880'],['Fox','狐狸','f78336 773431 2bb1be'],
 ['Frog','青蛙','91cf44 32805a ffbd39'],['Panda','熊貓','fffce8 403755 57b697'],
 ['Duckling','小鴨','ffdb57 f18c32 678ce5'],['Fawn','小鹿','c88753 9c5439 cd5262'],
 ['Penguin','企鵝','374c77 f09a3f f05d55'],['Snowy owl','雪鴞','eeeef6 808ac4 ca6484'],
 ['Seal','海豹','9fdde4 457398 f59456'],['Polar bear','北極熊','fffaf1 89bbd8 5292e3'],
 ['Arctic fox','北極狐','dde7ff 7e87cd ae69d2'],['Reindeer','馴鹿','ba754b 7d402e 499e5e'],
 ['Otter','水獺','be7f55 834636 408cca'],['Kitten','小花貓','ffa764 995243 ee5866'],
 ['Puppy','小狗','efb961 a85434 37aa95'],['Squirrel','松鼠','cf783f 763a32 739951'],
 ['Cub','小熊','a7613b 773329 edaa36'],['Piglet','小豬','ffb4b5 e16682 8a76c4'],
 ['Calf','小乳牛','fff9e9 553a3e 63be94']
].map(([en,zh,h])=>({en,zh,colors:h.split(' ').map(v=>'#'+v)}))

function portVisitor(k,n,pose={}){
 const {path,line,dot,ring,oval,rect,put,streak,star,spark,ink,milk,gold,red,rose,ice,blue,sky,teal,green,fir,wood,plum}=k
 const {grin=false,blink=false,whole=false,ear=0,tilt=0,wave=0,winter=false,peek=false,uniform=false}=pose
 const [fur,dark,trim]=portVisitors[n].colors
 const cream='#fff9ee',brown='#613245',pale='#ffdeb1',nose='#472539',pink='#ff94a1',white='#ffffff'
 const polar=n===9,panda=n===3,pup=n===14,fox=n===1||n===10,cat=n===13,otter=n===12,seal=n===8
 const frog=n===2,kit=n===15,duck=n===4,owl=n===7,chick=n===6,pig=n===17,deer=n===5||n===11
 const calf=n===18,bill=duck||owl||chick,bear=polar||n===16
 const sides=[-1,1]
 const half=(s,fn)=>put(0,0,s,0,fn,1)
 const band=uniform?'#27aba4':trim
 if(whole){
  if(kit)path('M18 56C40 58 48 14 23 14Q12 22 27 25Q30 46 10 43Z',fur)
  if(fox)path('M16 56Q42 50 39 17Q18 18 15 38Z',fur)
  for(const s of sides){
   oval(s*12,58,9,8,fur)
   oval(s*13,58,5,3,bill?gold:pale,null)
  }
  path('M-14 14C-20 19-26 48-22 53Q0 62 22 53C25 38 19 24 14 14Z',band)
  path('M-15 24L0 40L15 23M0 40V55',null,ink,2.2)
  path('M-16 29L-18 49Q0 55 18 49L15 29L0 40Z',cream)
  rect(-7,42,14,7,band,2,null)
  if(uniform)for(let j=0;j<2;j++)rect(j?-2:-6,j?39:43,j?4:12,j?12:4,red,1,null)
  if(winter){
   path('M6 26L19 26L22 46L12 49Z',trim)
   rect(-22,21,44,10,trim,5)
   for(let j=-1;j<=1;j++)line('M'+(j*11-2)+' 24l4 4',cream,2.1)
  }
 }
 put(0,0,1,tilt,()=>{
  for(let s of sides)half(s,()=>{
   const twitch=ear*s
   if(!n){
    put(12,-16,1,.27+.26*twitch,()=>{
     oval(0,-13,9.2,17,fur)
     oval(0,-12,5.3,12.6,'#ffb2be',null)
     streak(-.3,-22,2)
    })
   }else if(fox||cat||kit){
    path('M7-19L24-36Q28-40 30-32L32-5Z',fur)
    path('M16-21L26-31L27-13Z',cat?pink:dark,null)
    if(fox)path('M20-31L24-36Q28-40 30-32L30-26Z',dark,null)
    path('M22 18Q36 19 39 8L34 7L39-2L26-5Z',cream)
   }else if(panda||bear||otter){
    ring(20,-18,panda||bear?11:8,panda?dark:fur)
    ring(20,-18,5.4,panda?'#89667d':pink,null)
   }else if(calf){
    put(22,-16,1,.118*twitch,()=>{
     path('M-6-1Q8-14 20-4Q20 11 1 10Z',dark)
     path('M2 5Q7-6 16-2Q12 6 2 5Z',rose,null)
    })
    path('M9-21Q18-23 16-35Q25-36 24-18Z',gold)
   }else if(pup){
    put(22,-14,1,-.31+.075*twitch,()=>{
     path('M-5-7Q14-8 15 20Q14 34-4 26Z',dark)
     line('M8 13q4 7 0 10','#dc8855',3.8)
    })
   }else if(pig){
    path('M12-18Q21-34 34-20L27-8Z',dark)
    path('M13-18Q15-32 33-24L19-10Z',fur)
   }else if(deer){
    put(13,-18,1,.14*twitch,()=>{
     if(n===11){
      line('M-1 1Q2-5 0-19M1-10L8-17M-1-14L-6-20',ink,9)
      line('M-1 1Q2-5 0-19M1-10L8-17M-1-14L-6-20','#a66137',4.3)
     }
     path('M1 2Q2-17 25-12Q28 6 8 10Z',fur)
     path('M6 0Q15-9 21-8Q20 4 9 5Z',pink,null)
    })
   }else if(owl)path('M9-18L28-31L26-9Z',dark)
   if(frog)ring(16,-15,13,fur)
  })
  if(duck||chick){
   path('M-5-21Q-15-35-5-33Q4-31 3-23Q9-33 13-28Q14-22 6-19Z',fur)
  }
  // A flattened chin, full cheeks and a separate lower muzzle.
  const outline=frog?'M-32 0Q-28-28 0-21Q28-28 32 0Q36 25 0 25Q-36 25-32 0Z':'M-31-1C-30-20-16-25 0-25C16-25 30-20 31-1Q36 26 0 26Q-36 26-31-1Z'
  path(outline,fur,frog?null:ink)
  if(frog){
   line('M-30-7Q-42 25 0 25Q42 25 30-7M-5-21Q0-22 5-21')
   oval(0,15,22,8,'#eaffe0',null)
  }else if(chick||owl||fox||kit||cat||pup){
   path(chick||owl?'M0-9C-12-31-33-6-25 10Q-16 24 0 23Q16 24 25 10C33-6 12-31 0-9Z':
    'M0-6C-11 11-20 6-29 2Q-31 22 0 24Q31 22 29 2C20 6 11 11 0-6Z',cream,null)
  }else if(deer||bear||otter||seal||panda){
   oval(0,12,otter||seal?24:15.7,11.2,polar||panda?'#fff9eb':deer?'#ffdeb9':'#ffecc8',null)
  }
  if(calf){
   path('M-29-5Q-25-26-2-24Q-5-13-11-14C-20-14-19 1-29-5Z',dark,null)
   path('M11-22Q25-18 27-9Q18-6 11-22Z',dark,null)
   put(17,-19,.928,.18,()=>{
    for(let j=0;j<5;j++)put(0,0,1,j*1.2566,()=>oval(0,-5,3.5,4,milk,ink,1.19))
    ring(0,0,3.677,gold,ink,1.453)
   })
  }
  if(!panda&&!frog&&!owl){
   oval(-7,-18,6,2.7,'#ffffff55',null);dot(1,-19.5,1.65,'#ffffff77')
  }
  if(kit||cat)for(let j=-1;j<=1;j++)line('M'+(j*8)+' '+(-21+Math.abs(j)*2)+'l'+(-j*2)+' 7',dark,3.4)
  if(owl)for(let j=-1;j<=1;j++)line('M'+(j*6-2)+' -19l2 3 2-3',dark,1.8)
  for(let s of sides)half(s,()=>{
   const x=frog?16:13.2,y=frog?-14:owl?-1.5:-.4
   if(deer)for(let j=0;j<3;j++)dot(16+j*3.6,-15+(j===1?-2:1),1.72,cream)
   if(panda)put(x,y,1,-.44,()=>oval(0,0,9.3,11.6,dark,null))
   if(frog||owl)ring(x,y,owl?11.5:9.1,cream,owl?'#ab7f77':null,2.1)
   if(fox||pup||otter||bear){
    put(x-.7,-10.4,1,.15+.35*ear,()=>oval(0,0,4.1,1.84,n===10||polar?dark:cream,null))
   }
   if(chick)line('M10-8q3-2 6 0','#735260',1.5)
   put(x,y,1,0,()=>{
    if(grin||blink){
     line(grin?'M-5 1Q0-7 5 1':'M-5 0Q0 4 5 0',panda?cream:nose,grin?3.7:3.2)
    }else{
     oval(0,0,4.35,5.84,nose,panda?milk:null,1.05)
     oval(.6,2,2.34,2.3,'#a45a43',null)
     dot(-s*1.05,-2.51,1.72,white)
     dot(s*2,1.24,.82,white)
    }
   })
   const cheekY=frog?0:8
   oval(21,cheekY,5.32,3.33,rose,null)
   for(let j=0;j<2;j++)line('M'+(19+j*4)+' '+cheekY+'l1-1.4','#ffe3cf',1.13)
   if(seal||cat||otter){
    line('M18 11L33 8M20 15L32 16',ink,1.45)
    if(!cat)for(let j=-1;j<=1;j++)dot(10+j*2.86,12-Math.abs(j)*1.9,.85,nose)
   }
  })
  if(bill){
   if(duck)path('M-9 9Q-3 21 9 9V5H-9Z','#c05b3a')
   path(duck?'M-12 7Q0-2 12 7Q9 14 0 11Q-9 14-12 7Z':'M-7 5Q0-1 7 5L0 12Z',gold,ink,2.2)
   streak(-3,5,4)
  }else if(calf){
   oval(0,12,16.6,10.28,'#ffaaa0',ink,2.156)
   for(let s of sides)oval(s*6.192,10,1.763,2.494,dark,null)
   line('M-3 15q3 4 6 0',dark,1.608)
   for(let s of sides)half(s,()=>path('M-1 27Q15 17 14 31Q11 36-1 30Z','#ff9b43',ink,1.863))
   ring(0,28,3.711,gold,ink,1.5)
  }else if(pig){
   oval(0,8,11,7.6,'#fa8494',ink,2.2)
   for(const i of [-1,1])oval(4*i,8,1.5,2.6,ink,null)
  }else if(frog){
   path('M-10 4Q0 12 10 4Q1 19-10 4Z','#f68d83',nose,2)
   dot(-2,-4,1.17);dot(2,-4,1.17)
  }else{
   if(grin)path('M-5 10C-5 20 6 20 5 10Z',pink,ink,1.9)
   line('M-7 9Q-3 14 0 8Q3 14 7 9M0 6V8',ink,1.92)
   if(n===11)ring(0,4,5,red,ink,2.2)
   else oval(0,4.12,n===12?5:4.26,3.28,nose,null)
   dot(-.97,3.05,1,cream)
  }
  if(!n||pig){
   put(-19,-17,1,-.22,()=>{
    for(const s of sides)half(s,()=>path('M0-2Q10-12 11-2Q14 7 2 3Z',trim,ink,2))
    ring(0,0,3.42,gold,ink,1.8)
   })
  }
  if(frog||kit)put(-9,-22,1,-.35,()=>path('M1 0Q-11-4-9-11Q2-12 1 0M1 0Q3-13 15-10Q14-1 1 0Z',green,fir,1.8))
  if(uniform){
   path('M-12-21L-14-35Q0-42 14-35L12-21Z',white,ink,2)
   line('M-4-29H4M0-33V-25',red,3.6)
  }
 })
 if(whole||peek)for(let s of sides){
  const raised=s<0?wave:0
  put(s*18,peek?23:33,1,-s*raised*1.8,()=>{
   oval(s*4,2,6,9,whole?band:fur)
   oval(s*6,peek?1:8,6.5,6.5,fur)
   if(raised>.2)oval(s*6,8,3.27,2.93,pink,null)
   else for(let l of [-1,1])line('M'+(s*6+l*1.8)+' '+(peek?4:11)+'v2','#88454078',1.25)
  })
 }
}
