// Handmade thank-you stamps. They show where the fruit went, not a second reward.
// The same tiny pictures are used in letters, in the post office and at home.
const replyCards=(()=>{
 const text=[
  ['I packed your apple between the red and blue letters. Listen to that crunch!', '我把蘋果夾在紅信和藍信之間。咬下去，咔嚓！',
   'I saved the apple pips in a little envelope. Shall we plant them one day?', '我把蘋果核收進小信封了。改天一起種，好嗎？'],
  ['Your pear fits my little tart tin perfectly. The leaf on top is pastry!', '你的梨子剛好放進小撻模。上面那片葉是酥皮做的！',
   'That pear tart sold out before the ferry came. I kept the recipe for you!', '渡輪還沒靠岸，梨撻已經賣光了。我替你留了食譜！'],
  ['We squeezed your berry into a flask. One sip for each lighthouse keeper!', '我們把莓果榨成汁，倒進水壺。每位燈塔守衛都喝到一口！',
   'On foggy nights, we still call our little red light the berry lamp.', '每逢大霧，我們還是叫那盞小紅燈做莓果燈。'],
  ['There were two seeds inside your apple. Let’s give them pots by the waterwheel.', '蘋果裏藏着兩顆種子。來，把它們種在水車旁吧。',
   'Both apple seedlings have leaves now. The taller one leans towards the wheel.', '兩棵蘋果苗都長出葉子了。高的那棵朝水車那邊彎。'],
  ['See the shadow your pear casts on the sand? I traced it with a shell.', '看梨子投在沙上的影子！我用貝殼畫出了它的輪廓。',
   'A wave washed away my pear, so I drew it again in my sketchbook.', '浪花沖走了梨子的圖畫，我又在畫簿上畫了一次。'],
  ['Your berry turned my white ribbon pink. Look at the little dots of juice!', '你的莓果把白絲帶染成粉紅色，還留下小小的果汁斑點！',
   'The pink ribbon you helped dye flies higher than the mill.', '你幫忙染的粉紅絲帶，飛得比風車還高！'],
  ['We made tiny apple boats. Every bee has a seat on a slice!', '我們把蘋果切成小船。每隻小蜜蜂都有位子坐！',
   'Our bees named the new apple boat after your picnic basket.', '小蜜蜂給新蘋果船起了個名字，叫做小果籃。'],
  ['I sliced your pear into moons. They glow beside my star chart!', '我把梨子切成一彎彎月亮，在星圖旁閃閃發亮！',
   'I found five stars shaped like a pear. Come to the dome and count with me.', '我找到五顆星，連起來像個梨子。來觀星台一起數吧。']
 ]
 const inks=['#e3665e','#b87935','#407a93','#428664','#4085a1','#a54c87','#ac723c','#6852a1']
 const pose=['sing','cheer','wave','hug','wow','dance','thank','dream']
 function stamp(h,n=72){
  const ink=inks[h],snow='#fff8dd',red='#ed6952',yellow='#ffcb50',leaf='#8ecb67',pink='#f25c91'
  const path=(d,c='none',w=2.5)=>'<path d="'+d+'" fill="'+c+'" stroke-width="'+w+'"/>'
  const oval=(x,y,w,z,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+z+'" fill="'+c+'"/>'
  const dot=(x,y,c=red,r=3.3)=>oval(x,y,r,r,c)
  const spark=(x,y)=>path('M'+x+' '+y+' l3 6 6 3 -6 2 -3 7 -3 -7 -6 -2 6 -3Z',yellow,1.1)
  const sprig=path('M50 42Q24 41 26 25Q46 22 50 42Q51 19 72 20Q74 39 50 42M50 42v12',leaf)
  let body
  switch(h){
   case 0:body=path('M17 45L50 19L83 45V76H17Z',red)+path('M25 52V29H75V52',snow)+path('M17 45L50 65L83 45V76H17Z',yellow)+path('M17 76L42 59M58 59L83 76')+oval(45,41,4,7,ink)+oval(56,39,4,7,ink);break
   case 1:body=oval(50,71,35,9,snow)+path('M20 53L26 69Q50 82 74 69L80 53Z',yellow)+oval(50,53,31,16,'#f0a738')+oval(50,51,24,12,'#ffed9c')+path('M29 52Q42 18 67 48Q48 64 29 52ZM34 53L50 39M42 54L57 41M49 55L64 44',snow,1.9)+path('M50 38Q48 19 69 22Q65 37 50 38Z',leaf)+path('M32 64L34 72M44 68L44 74M56 68L56 74M68 64L66 72');break
   case 2:body=path('M37 38L16 48V24ZM63 38L84 48V24Z',yellow,1.6)+path('M29 81L37 44H63L71 81Z',snow)+path('M32 62L66 52L69 63L30 74Z',red)+path('M37 44V31L50 19L63 31V44Z',yellow)+path('M32 31H68L50 17Z',red)+dot(50,38,red,5);break
   case 3:body=sprig+path('M29 49H71L65 79H35Z','#df8251')+path('M25 47H75V56H25Z',yellow)+path('M47 63q-6 -5 -7 1q0 4 10 10q11 -7 9 -11q-3 -4 -9 1Z',snow);break
   case 4:body=path('M18 23L70 17L78 73L26 81Z',snow)+path('M44 38Q49 31 54 41C57 51 66 53 60 62Q49 71 38 63C29 54 41 47 44 38Z','#f9d650')+path('M48 36Q45 31 50 28')+path('M57 77L76 37L84 41L63 80L55 84Z',red)+path('M56 77L63 80L55 84Z',snow);break
   case 5:body=path('M23 39L53 16L78 34L54 65Z',pink)+path('M23 39L54 65L53 16Z',yellow)+path('M24 39L78 34M54 65Q79 66 66 79Q58 84 37 75T17 83','none',4)+dot(36,44,snow,3)+dot(61,27,snow,3);break
   case 6:body=path('M16 54Q55 64 84 50Q59 96 16 54Z',red)+path('M20 54Q52 30 80 50Q48 72 20 54Z',snow)+path('M32 45V25L46 31L32 36',yellow)+oval(51,38,7,12,'#d5f4ff')+oval(66,34,8,11,'#d5f4ff')+oval(58,44,15,11,yellow)+path('M54 35v18M62 35v18')+dot(47,44,ink,2);break
   case 7:body=path('M57 18Q30 52 74 65C32 99 0 35 57 18Z',yellow)+spark(69,22)+spark(54,39)+dot(73,51,snow,3)+dot(31,38,snow,3);break
  }
  return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 100 100" stroke-linejoin="round" stroke-linecap="round" stroke="'+ink+'"><rect x="4" y="4" width="92" height="92" rx="16" fill="'+snow+'" stroke-width="6" stroke-dasharray="4 9"/><rect x="10" y="10" width="80" height="80" rx="12" fill="'+ink+'" fill-opacity=".13" stroke-width="2"/>'+body+'</svg>'
 }
 function quote(h,later=true){
  return t(text[h][later?2:0],text[h][later?3:1])
 }
 function echo(h){
  if(!S.club?.mail.includes(h))return ''
  return '<div class="giftEcho">'+stamp(h,50)+'<span>'+quote(h)+'</span></div>'
 }
 function cast(h,done){
  const place=$('giftHost')
  if(!place)return
  if(h<6)castView(place,lifeStyle(),h+1,.09,done?pose[h]:'wave')
  else castView(place,{pilot:tinyPilots.portrait(h-2,true)},0,.09,done?pose[h]:'wave')
  place.firstChild?.setAttribute('aria-label',h<6?who(npcs[h]):h===6?t('Buzz','小蜜'):t('Nova','小星'))
 }
 return {stamp,echo,quote,cast}
})()

