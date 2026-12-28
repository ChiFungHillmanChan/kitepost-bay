// The left and right typists always work on a real sentence together.
// Only the shuffled cards change. This little press never saves keystrokes.
const relayWords={
 press:[
  ['READ','閱讀','JOIN','加入','Join us to read the news.','來跟我們一起讀報吧。'],
  ['DEAR','親愛的','INK','墨水','Dear Pip, thanks for the ink!','親愛的小白，謝謝你的墨水！'],
  ['STREET','街道','PIN','圖釘','Put a pin on our street.','在地圖上用圖釘標出我們的街道。'],
  ['DATE','日期','PINK','粉紅色','Circle the date in pink.','用粉紅色圈出日期。'],
  ['CARD','卡片','LINK','連繫','Link the card to its gift.','把卡片和對應的禮物連起來。']
 ],
 signal:[
  ['STAR','星星','MOON','月亮','A star shines by the moon.','月亮旁有一顆星星在閃。'],
  ['WAVE','揮手','LOOK','看','Look up and wave!','抬頭揮揮手！'],
  ['RED','紅色','JUMP','跳','Jump on the red drum.','跳上紅色的鼓。'],
  ['FAST','快速地','HOP','單腳跳','I can hop fast on one foot.','我可以用一隻腳跳得很快。'],
  ['DATA','資料','LOOP','循環','Send the data in a loop.','讓資料繞一圈傳回來。']
 ],
 library:[
  ['SEA','大海','LION','獅子','The lion sails across the sea.','獅子揚帆渡海。'],
  ['TREE','樹木','HILL','山丘','A tree grows on the hill.','山丘上長着一棵樹。'],
  ['BEAR','小熊','MILK','牛奶','The little bear pours milk.','小熊在倒牛奶。'],
  ['WATER','水','KOI','錦鯉','Koi swim in cool water.','錦鯉在清涼的水中游泳。'],
  ['BEAST','野獸','LILY','百合花','A tiny beast hides in a lily.','一隻小小的野獸躲在百合花裏。']
 ]
}
const relayHands=['QWERTASDFGZXCVB','YUIOPHJKLNM']
const editionName=r=>t(...{
 press:['Evening Post','晚報館號外'],
 signal:['Night signals','夜間電訊'],
 library:['Book of tiny spells','小小咒語書']
}[r.id])
function relayDrawing(k,word){
 const {ink,milk,red,coral,rose,ice,blue,teal,sky,night,berry,green,fir,plum,tan,wood,gold,path,line,oval,dot,ring,rect,put,print,streak,spark,star,grad,smile}=k
 const drop=(x,y,s,color)=>put(x,y,s,0,()=>{
  path('M0-24C-4-12-18-5-18 5A18 18 0 0 0 18 5Q18-3 0-24Z',color)
  line('M-5-6Q-12 0-11 6',milk,4)
 })
 const ear=(x,y,r=9)=>{ring(x,y,r,tan);dot(x,y,r*.56,rose)}
 const leaf=(x,y,r,s=1,v=green)=>put(x,y,s,r,()=>{
  path('M0 0Q-2-20 25-19Q22 5 0 0Z',v)
  line('M0 0L15-11',fir,2)
 })
 const foot=(x,y,r)=>put(x,y,1,r,()=>{
  path('M-14-18H6L7-6Q23-6 22 11H-14Z',red)
  rect(-16,6,40,8,milk,3);line('M3-4h7M5 0h8M-5-15H3',milk,2)
  rect(-16,-20,24,6,ice,2)
 })
 const paper=(x,y,r,s=1)=>put(x,y,s,r,()=>{
  rect(-33,-21,66,42,milk,4)
  line('M-30 17L-7-3M31 18L7-3',tan)
  path('M-32-19H32L5 4Q0 8-5 4Z','#ffd9b5')
  path('M0 1C-9-9-17 3 0 13C17 3 9-9 0 1Z',red)
 })
 switch(word){
  case 'READ':
   path('M8 27H88V72Q68 68 48 80Q26 69 8 73Z',red)
   path('M13 18Q33 15 48 26Q67 15 83 18V64Q63 64 48 73Q30 64 13 64Z',milk)
   line('M48 26V73',wood)
   for(let n=0;n<4;n++)line('M20 '+(28+8*n)+'l19 3M57 '+(31+8*n)+'l19-3',n?tan:teal,2.7)
   for(const x of [30,66])ring(x,38,13,'#fffaff66',night,4)
   line('M44 37Q48 33 53 37M16 34L8 28M79 34L87 28',night,4)
   break
  case 'JOIN':
   for(const i of [-1,1])put(48+i*21,43,.97,-i*.14,()=>{
    rect(-16,9,32,24,i<0?coral:blue,10)
    ring(0,-1,16,i<0?'#efac70':'#ffe3bb');smile(0,3,.8)
    path('M-17 0Q-15-21 0-18Q16-18 17 0L4-8L-3-3L-7-9Z',i<0?wood:night)
    ring(i*14,27,5,milk)
   })
   line('M35 60Q48 48 61 60',ink,12);line('M35 60Q48 48 61 60',milk,7)
   ring(48,19,12,green);line('M48 13V25M42 19H54',milk,4)
   break
  case 'DEAR':
   paper(44,59,-.11,1.13)
   path('M47 47C21 37 14 16 30 13Q39 10 47 21Q58 6 69 15C81 26 63 40 47 47Z',red)
   line('M29 24Q31 18 36 19',milk,4);spark(77,46,1,rose)
   break
  case 'INK':
   rect(32,28,31,20,ice,3)
   rect(27,18,41,14,tan,4)
   line('M35 20v9m9-9v9m9-9v9',wood,2.5)
   path('M32 36H63L76 48V73L66 81H29L19 72V49Z',night)
   rect(18,46,59,26,milk,3)
   drop(47,58,.48,blue);streak(24,76,16,blue)
   drop(79,23,.48,night)
   break
  case 'STREET':
   path('M9 80L40 23H56L87 80Z','#696580')
   for(let i=0;i<3;i++)rect(46,29+i*17,5,9+i*2,milk,1,null)
   for(const i of [-1,1])put(48+32*i,33,1,0,()=>{
    rect(-9,-3,18,22,milk,1);rect(-4,6,8,13,tan,1)
    path('M-12-3L-9-13H9L12-3Z',i===1?red:teal)
    line('M-4-11v6M3-11v6',milk,2.6)
    rect(-10,30,19,5,coral,1)
   })
   break
  case 'PIN':
   put(48,45,1,.63,()=>{
    path('M-3 6H3L0 46Z',ice)
    path('M-15-28H15V-4L24 4V10H-24V4L-15-4Z',red)
    rect(-21,-34,42,13,coral,5)
    line('M-9-14V-5L-14-1',milk,5);streak(-15,-30,14)
   })
   spark(23,72,.83);spark(82,56,.68)
   break
  case 'DATE':
   rect(13,20,70,62,'#fedda8',7)
   rect(13,16,70,61,milk,7)
   rect(13,15,70,20,red,5)
   for(let x of [28,68])rect(x-4,10,8,14,ice,3)
   print('12',48,57,35,night);oval(48,56,28,18,null,rose,4)
   break
  case 'PINK':
  case 'RED':{
   const v=word==='PINK'?'#ff85b8':'#f0343a'
   put(46,54,1,-.21,()=>{
    rect(-30,-15,59,42,v,7);oval(0,-15,30,9,milk)
    oval(0,-13,24,5,v,null)
    line('M-22-3V15',milk,4)
    line('M-23-1C-20 23 23 20 23-1',ink,3)
    dot(23,-1,4);dot(-23,-1,4)
    if(word==='PINK')path('M0 14C-17 6-8-6 0 1C9-6 16 6 0 14Z',milk,berry,1.8)
    else star(0,6,.29,gold)
   })
   put(57,27,1,.69,()=>{
    rect(-5,-24,10,26,tan,5)
    rect(-13,-3,26,28,v,6)
    rect(-13,-5,26,9,ice,2)
    line('M-6 9v10M5 7v5',milk,2.6)
   })
   drop(80,66,.47,v);break
  }
  case 'CARD':
   put(49,48,1,-.2,()=>{
    rect(-35,-25,70,50,milk,3)
    line('M0-17V18M6 2H27M6 10H21',tan)
    for(let x=-31;x<32;x+=12)streak(x,-22,7,(x+31)%24?red:blue)
    rect(13,-17,15,14,teal,1)
    star(-17,-1,.35);smile(-17,0,.49)
   })
   break
  case 'LINK':
   put(48,48,1,-.73,()=>{
    for(const i of [-1,1]){
     rect(-22+i*19,-14,44,28,null,13,ink,13)
     rect(-22+i*19,-14,44,28,null,13,i===1?gold:teal,7)
    }
    rect(-14,-6,28,12,ice,5);streak(-8,-3,15)
   })
   spark(20,21,1.3);spark(74,74,.82,coral)
   break
  case 'STAR':
   star(47,48,1.05,gold,.123)
   smile(47,50)
   line('M45 31L50 20',milk,4)
   spark(77,18,.9,coral);spark(16,66,.96,blue)
   break
  case 'MOON':
   path('M57 9C-3 9-2 89 50 87Q75 86 86 61C40 75 26 30 57 9Z',gold)
   line('M35 21Q20 32 21 51',milk,4)
   smile(43,70,.78)
   star(69,31,.4,coral);spark(83,48,.54,berry)
   break
  case 'WAVE':
   put(50,54,1,-.28,()=>{
    path('M-13 26Q-25 10-34-6Q-36-20-24-13L-15-4L-21-29Q-21-40-12-34L-4-14L-6-38Q-3-49 5-38L9-15L12-32Q18-41 22-30L20-9Q29-25 33-15L26 6L14 26Z',tan)
    rect(-19,20,38,12,teal,4)
    line('M-16-3Q-2-4 0 7',wood)
   })
   line('M19 39Q13 32 12 22M13 42L7 34M75 17Q82 22 84 31M83 14L90 22',blue,4)
   break
  case 'LOOK':
   path('M6 47Q48-5 90 47Q48 99 6 47Z',milk)
   ring(48,47,22,sky)
   dot(49,46,14);dot(44,41,5,milk);dot(55,49,2,milk)
   line('M16 26l-6-6M48 14V6M80 26l6-6M21 69l-6 6M48 78v9M75 69l6 6',teal,4)
   break
  case 'JUMP':
   for(const i of [-1,1])foot(48+i*19,36,-i*.37)
   line('M15 82V57L8 66M15 57L22 66M81 82V57L74 66M81 57L88 66',blue,4)
   oval(48,80,20,5,sky,null)
   break
  case 'HOP':
   foot(50,48,-.22)
   line('M13 70Q6 8 48 13L38 5M48 13L40 21',teal,4)
   line('M28 83l9-6M47 78v-6M67 82l-9-6',coral,5)
   oval(47,87,23,3,tan,null);break
  case 'FAST':
   line('M12 31h20M5 43h21M9 54h16M19 65h11',blue,4)
   put(55,47,.97,.76,()=>{
    path('M0-38Q24-18 13 21H-13Q-25-18 0-38Z',milk)
    path('M-14-18Q-9-31 0-38Q9-31 14-18Z',red)
    ring(0,-4,8,ice)
    for(const i of [-1,1])put(0,0,i,0,()=>path('M14 4L23 18V27L12 21Z',red),1)
    path('M-8 21Q-10 33 0 43Q10 33 8 21Z',gold)
   })
   break
  case 'DATA':
   rect(12,13,72,53,night,7)
   rect(19,20,58,40,ice,3)
   for(let j=0;j<4;j++)rect(24+j*13,45-j*7,8,9+j*7,[green,sky,gold,red][j],1)
   rect(40,66,16,10,blue);rect(28,76,40,7,sky,3)
   break
  case 'LOOP':
   for(let i of [0,1])put(48,48,1,Math.PI*i,()=>path('M-35-7C-25-41 18-45 30-17L40-22L33 1L10-7L19-11C11-30-16-29-22-7Z',i?teal:coral))
   ring(48,48,7,gold)
   break
  case 'SEA':
   ring(66,26,14,gold)
   line('M14 22h17M21 29h11M83 13l4-5',sky,4)
   path('M8 54Q23 49 31 34Q45 35 48 46Q55 56 70 38Q76 49 88 48V75H8Z',sky)
   path('M8 65Q23 68 32 53Q53 74 71 57Q78 63 88 62V80H8Z',blue)
   line('M13 72Q27 74 32 66Q41 73 48 73M57 74L70 69',milk,3.7)
   dot(40,26,4,teal);dot(25,41,2,blue)
   break
  case 'LION':
   for(let n=0;n<10;n++){
    const a=n*Math.PI/5
    ring(48+27*Math.sin(a),48+27*Math.cos(a),14,'#d86d31')
   }
   dot(48,48,34,'#d86d31')
   ear(28,29);ear(68,29)
   oval(48,50,27,24,gold)
   line('M32 51v-4M64 51v-4',ink,5)
   oval(48,58,14,10,milk,null)
   oval(48,54,6,4,ink,null)
   line('M40 60Q44 65 48 60Q52 65 56 60M48 54V60',ink,2.5)
   break
  case 'TREE':
   oval(48,84,27,4,green,null)
   path('M42 47L39 84H57L54 48Z',wood)
   path('M23 35C10 12 41 16 41 8Q65 5 69 25C95 27 82 49 84 53Q80 70 57 60Q43 71 33 62C6 66 5 35 23 35Z',green)
   line('M47 67V34M48 51L33 43M50 56L65 40',fir,5)
   leaf(27,32,.23,.61,milk);ring(62,27,7,coral)
   break
  case 'HILL':
   ring(70,24,12,gold)
   path('M6 72Q41 6 71 56Q80 56 90 76H6Z',green)
   path('M46 77Q62 60 37 44Q70 57 57 77Z',milk,wood,2.2)
   line('M39 38V9',wood,4);path('M39 9L58 17L39 23Z',red)
   for(let j of [24,75])line('M'+(j-3)+' 62l3 5 3-6',fir)
   break
  case 'BEAR':
   ear(25,26,15);ear(71,26,15)
   oval(48,52,35,31,tan)
   oval(48,61,18,15,milk,null)
   for(const j of [29,67]){dot(j,47,4);dot(j+1,46,1.5,milk)}
   oval(48,55,7,5,ink,null);line('M41 64Q48 71 55 64M48 65V57')
   break
  case 'MILK':
   path('M34 16H60V29L71 42V80Q48 89 24 80V42L34 29Z',milk)
   rect(28,10,38,12,red,4)
   rect(24,43,47,28,sky,1);drop(47,57,.49,milk)
   line('M39 29L34 36',tan)
   break
  case 'WATER':
   drop(47,47,1.56,sky);drop(77,25,.46,blue);drop(16,42,.41,blue)
   smile(47,61)
   break
  case 'KOI':
   put(47,46,1,-.68,()=>{
    path('M-1 18L-24 34L-9 36Q-5 44-1 37Q8 42 14 39L21 32Z',coral)
    path('M-14-9L-29 5L-20 13L-10 9M14-9L29 5L20 13L10 9',milk)
    path('M0-39C-33-39-20 10 0 29C20 10 33-39 0-39Z',milk)
    oval(-3,-30,10,7,red,null);oval(7,-5,8,7,red,null)
    dot(-7,4,5,ink);dot(1,15,5,red);smile(0,-16,.82)
   })
   break
  case 'BEAST':
   path('M18 65Q2 40 24 25Q50 6 72 28Q85 36 78 57Q93 51 88 43Q99 69 77 70L65 75L38 70Z',plum)
   for(let i of [-1,1])put(48,0,i,0,()=>{
    path('M12 21L27 8L25 31Z',gold)
    oval(15,74,10,9,rose);dot(15,43,5);dot(15,42,2,milk)
   },1)
   path('M33 53Q47 65 63 53L58 66L52 58H44L37 64Z',milk)
   break
  case 'LILY':
   line('M44 37Q57 68 46 88',fir,5);leaf(49,81,.19,1.2)
   for(let i=0;i<6;i++)put(45,42,1,i*Math.PI/3,()=>{
    path('M0 0Q-23-20 0-36Q20-19 0 0Z',i%2?'#ffbccc':milk)
    line('M0-24V-7',rose)
   })
   ring(45,42,7,gold)
   for(let i of [-1,0,1]){line('M45 39l'+i*11+' -15',wood,1.8);dot(45+i*11,24,3.2,coral)}
   break
 }
}
