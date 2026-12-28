// One illustration per request. The reply is a read-only page of the
// existing quest book. It has no timer, currency value or separate claim.
const requestArt=(()=>{
 const ink='#59343c',cream='#fffbea',rose='#ff8b91',gold='#ffcb48',mint='#7dd5aa',teal='#268d93',sky='#82dcf9'
 const path=(d,fill='none',width=2.6,stroke=ink)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
 const dot=(x,y,r,fill,width=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke-width="'+width+'"/>'
 const turn=(x,y,angle,body)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+body+'</g>'
 const glint=(x,y,r=5,color=cream)=>turn(x,y,0,path('M0 -'+r+'Q0 0 '+r+' 0Q0 0 0 '+r+'Q0 0 -'+r+' 0Q0 0 0 -'+r+'Z',color,1.9,color))
 const bloom=(x,y,a,shade)=>turn(x,y,a,path('M-4-3C-7-14 7-14 5-4C14-7 14 5 6 4C9 13-2 13-3 6C-12 12-13 0-7 1C-14-5-6-10-4-3Z',shade,2.1)+dot(0,0,3.6,gold,1.6)+dot(-1,-1,1.2,cream))
 const envelope=(x,y,a,shade)=>turn(x,y,a,path('M-17-9Q-17-12-14-12H14Q17-12 17-9V9Q17 12 14 12H-14Q-17 12-17 9Z',shade)+
  path('M-15 10L-4 0M15 10L4 0',undefined,1.8)+path('M-16-10L-2 1Q0 3 2 1L16-10',cream,2)+dot(0,2,3.8,rose,1.8))
 const nut=(x,y,a)=>turn(x,y,a,path('M-8 0Q-7 10 0 12Q7 10 8 0Z','#e3944a',2)+path('M-9 1Q-10-8 0-8Q10-8 9 1Z','#a85e38',2)+path('M0-7Q-1-11 2-12M-5-4L-3-2M0-4L2-2',undefined,1.7)+path('M-4 4L-3 6',undefined,2,'#fff1ac'))
 const posts={
  petals:['#fdd7df',
   path('M8 27L19 37L34 19L48 37L60 27L54 51Q35 60 14 51Z',gold)+
   path('M9 39Q10 24 25 27Q24 40 9 39M45 29Q59 24 60 38Q49 43 45 29Z',mint,2)+
   path('M16 48Q33 54 52 48',undefined,2.8,'#de772f')+bloom(17,36,-16,cream)+bloom(50,36,22,cream)+bloom(34,28,-4,rose)+
   dot(34,45,3.6,'#fb655d',2)+dot(34,44,1.5,cream)+glint(11,17)+glint(53,12,3),
   'I tucked the pink petal in the middle. When I bow, my crown waves hello to you!',
   '我把粉紅色的花瓣放在正中間。每次我點頭，花冠也在向你打招呼！'],
  letters:['#bdeaf5',
   envelope(27,26,-17,'#ffbf82')+envelope(39,42,12,cream)+
   path('M49 28C29 15 49 9 50 18C59 7 65 23 49 28Z',rose,2.2)+glint(12,45)+glint(33,11,3),
   'Yu drew a raindrop on her reply. Pearl drew a tiny shell. Can you guess which letter is which?',
   '小雨在回信上畫了一滴雨，小貝畫了一枚小貝殼。你猜得出哪封信是誰寫的嗎？'],
  acorns:['#ffdfac',
   path('M9 46Q3 33 6 23Q19 24 28 39Q18 35 16 48Z M59 46Q65 33 62 23Q49 24 40 39Q50 35 52 48Z','#815988',2.3)+
   path('M15 26L17 11L28 19Q33 17 40 19L52 11L54 26Q62 42 34 45Q6 42 15 26Z','#ee9550')+
   path('M25 33Q34 24 43 33Q43 42 34 43Q25 41 25 33Z',cream,0)+
   dot(24,28,2.7,ink)+dot(44,28,2.7,ink)+dot(25,27,1,cream)+dot(45,27,1,cream)+dot(34,32,2.2,ink)+path('M31 36Q34 39 37 36',undefined,1.8)+
   nut(17,48,-28)+nut(50,48,28)+nut(34,50,-5),
   'I put the three acorns on a leaf. Our little friend folded it up like a lunch bag!',
   '我把三顆橡果放在葉子上。小飛狐捲起葉子，做成了一個小小的午餐袋！'],
  warm:['#fbd6ba',
   path('M47 29C65 18 68 48 45 47L45 41C58 42 60 30 48 35Z',cream)+
   path('M12 29Q11 56 30 56H33Q51 54 50 29Z',rose)+path('M12 29C12 18 50 18 50 29C50 39 12 39 12 29Z',cream)+
   path('M16 30Q31 22 46 30Q32 37 16 30Z','#bd632b',0)+
   path('M23 19Q28 16 23 12Q21 10 24 8M34 19Q39 16 35 13Q31 11 34 7',undefined,3.3,cream)+
   path('M31 50C15 38 30 35 31 42C38 32 47 43 31 50Z',cream,1.8)+glint(53,14),
   'Nutty warmed both hands on the cup. We sat by the window and counted raindrops together.',
   '果果捧着茶杯，雙手都暖起來了。我們坐在窗邊，一起數玻璃上的雨點。'],
  glass:['#abbee9',
   path('M22 16V22Q12 28 14 37L15 50Q16 56 23 56H45Q52 56 53 49L54 33Q54 25 45 22V16Z','#c1f6ff')+
   path('M15 39L23 33L34 43L43 35L52 40L51 51Q51 55 43 55H24Q15 55 15 49Z','#50c7be',1.7)+
   path('M22 18L20 11Q20 9 23 9H44Q48 9 47 12L45 18Z','#ce8752')+path('M21 20H47',undefined,3)+
   path('M23 29L21 34M20 39V43',undefined,3.6,cream)+path('M36 27L39 34L46 35L40 41L41 48L34 44L28 47L29 39L24 34L32 34Z',gold,1.9)+
   glint(55,19)+glint(9,27,3.5)+glint(19,50,2.3),
   'Star set the jar beside the bed. Now three little lights glow even when clouds hide the moon.',
   '星仔把瓶子放在床邊。就算雲朵遮住了月亮，還有三點亮光陪着他。'],
  words:['#b6e9c9',
   path('M8 24Q22 18 34 28Q46 18 60 24V53Q44 49 34 57Q23 49 8 53Z',teal)+
   path('M12 18Q22 14 34 22Q45 14 56 18V47Q42 44 34 52Q25 44 12 47Z',cream)+path('M34 23V51',undefined,2)+
   path('M17 27Q23 26 29 30M17 33Q23 32 29 36M17 39L24 40M39 40L50 38',undefined,2,'#ad7672')+
   path('M40 31L41 23L53 9Q56 6 60 10L62 13L48 29Z',gold,2)+path('M42 23L48 29M51 12L59 17',undefined,2)+
   path('M23 46V57L27 54L31 58V49Z',rose,1.9)+glint(27,11,4),
   'Your two words gave me an idea for a story. Two words get lost in a library and find each other on the last page!',
   '這兩個詞語讓我想到一個故事。兩個詞語在圖書館裏迷路，最後在書的末頁重逢！'],
  ribbons:['#ffe5a4',
   path('M36 40Q26 49 12 43Q15 51 22 51Q26 51 27 58Q38 51 36 40Z',rose,2.3)+
   path('M36 40C53 30 47 59 61 47L59 58Q49 63 43 50L41 46Z',teal,2.3)+
   path('M31 8L51 17L36 43L11 26Z',cream)+path('M31 8L11 26L35 22L36 43L51 17L35 22Z','#fa714d',2.1)+
   path('M31 8L36 43M11 26L51 17',undefined,1.8)+dot(35,22,3.6,gold,1.8)+
   path('M31 44L24 39L24 48L32 44L39 49L39 40Z',sky,2)+glint(53,32,4.4)+glint(17,12,3),
   'I tied three bows on the kite. From the ground they look like butterflies flying in a line!',
   '我在風箏上打了三個蝴蝶結。從地面看上去，就像三隻蝴蝶排着隊飛！'],
  islands:['#bce6f4',
   turn(28,26,-14,path('M-19-12H19V12H-19Z',cream)+path('M-15 8V-8H15V8Z',mint,1.6)+bloom(-3,-1,9,rose))+
   turn(38,39,11,path('M-21-15H21V15H-21Z',cream)+path('M-17-11H17V11H-17Z','#807bd0',1.6)+path('M-17 7Q-9-5 0 5Q7-6 17 4V10H-17Z',teal,1.8)+
    path('M-5-6L-2-1L4 0L0 4L1 9L-5 6L-10 8L-9 3L-13-2L-7-2Z',gold,1.5)+glint(10,-5,3)),
   'Blossoms on one side and stars on the other. I put our two postcards together to make a little map.',
   '左邊是花，右邊是星星。我把兩張明信片拼成了一幅小地圖。']
 }
 function stamp(q,size=54){
  const [color,art]=posts[q.id]
  return '<svg aria-hidden="true" class="requestStamp" data-letter-art="'+q.id+'" width="'+size+'" height="'+size+'" viewBox="0 0 68 68" fill="none" stroke="'+ink+'" stroke-linejoin="round" stroke-linecap="round"><rect x="2" y="2" width="64" height="64" rx="16" fill="'+color+'" stroke-width="2.4"/><path d="M12 57Q34 65 56 57" opacity=".12" stroke-width="4"/>'+art+'</svg>'
 }
 const note=q=>t(posts[q.id][2],posts[q.id][3])
 function answer(q){
  const name=players.contact(q.from)
  return '<section class="replyMemo" data-reply="'+q.id+'">'+stamp(q,64)+'<div><b>'+t('A reply from ','')+t(name.en,name.zh)+t('','的回信')+'</b><p>'+note(q)+'</p></div></section>'
 }
 function past(key){
  const q=townRules.book.find(q=>q.from===key&&town.data().done.includes(q.id))
  return q?answer(q):''
 }
 return {stamp,answer,past}
})()
