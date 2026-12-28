
// Close-ups are assembled from the same painted parts as the clues. Each
// of the 36 objects has its own still, moving layer and direction of travel.
const fieldActions=[
 '信槽裏露出蘋果的輪廓。掀起紅色信箱蓋。','有一個三角尖在掛鈎上飄動。提起小帆。','椅面下露出波浪邊。拉開椅板看看。',
 '綠色木條掛着有兩個方格的牌子。翻過來看看。','價錢牌後有三道斜紋。翻起牌子。','野餐布角有個閃閃發光的銅環。扣上桌布扣。',
 '鐘舌下掛着繩圈。向下輕拉一下。','旗桿底下藏着摺好的旗子。把它攤開。','乾爽的繫船柱上有方結。只解開上面的布條。',
 '兩根欄杆間露出半截竹槽。撥開橫欄看看。','欄杆下有一道像轉角的倒影。提起彎水槽。','水滴掉進直槽裏。把水槽向下拉出來。',
 '梨子下有帶圓點的倒影。掀開最低的葉子。','最下層露出一小截彩繪木牌。把它抽出來。','花布上有一格沒有圖案。掀起布角。',
 '石面有個太陽圖案朝上的蓋子。把它拿起來。','長椅上有一圈白邊。把蓋子翻過來。','河邊有一個雨點形的手柄。提起來看看。',
 '行李箱形的小格打開了。抽起裏面的紙牌。','閘門上有一道車輪的影子。拉開小閘看看。','迷你門階旁有個小屋形的洞。輕輕掀開小門。',
 '展示架上放着已磨滑的圓片。拿起來看看。','沙盤上露出一條波浪邊。把沙掃開。','打開的鏡框映着遮篷。沿着鉸位合起來。',
 '退票盤裏有一個按鍵。站在樂園外打開小盤。','彩繪的鈴鐺指向下方。轉動手柄。','小徑上的木盒刻着星星形狀。把盒蓋打開。',
 '地圖的指南針旁有一根小金屬針。提起來看看。','欄杆近處有第二條絲帶。把它拿起來。','兩個凹位之間有一個按鈕。按下去鬆開零件。',
 '修補籃裏有一片方形布。把它提起來。','線軸下露出另一片有一點的布。把線軸挪開。','掛鈎上有一塊三角形補片。站在地上把它取下。',
 '故事書露出一個葉子形的角。掀開書頁。','觀景鏡旁夾着摺好的圖畫。把畫抽出來。','扁木箱裏伸出一段縫過的布。攤開布條。'
]
function inspectionPicture(i,opened=false){
 const ink='#61354a',wood='#cd7841',edge='#904c36',paper='#fff4ce',milk='#fffdf0',red='#ed4e45',orange='#ff9637',gold='#ffc742',mint='#33af9c',leaf='#6db641',blue='#429ddd',night='#29496e',aqua='#77ddeb',rose='#fb8392',violet='#8158b1'
 const path=(d,fill='none',stroke=ink,width=3)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
 const line=(d,c=ink,w=3)=>path(d,'none',c,w)
 const box=(x,y,w,h,r,c,l=ink,t=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+l+'" stroke-width="'+t+'"/>'
 const dot=(x,y,r,f,l=ink,u=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+l+'" stroke-width="'+u+'"/>'
 const oval=(x,y,w,h,c,s=ink,b=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+b+'"/>'
 const g=(m,h)=>'<g transform="'+m+'">'+h+'</g>'
 const at=(x,y,h,scale=1,deg=0)=>g('translate('+x+' '+y+') rotate('+deg+') scale('+scale+')',h)
 const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const gleam=(x,y,r=1)=>at(x,y,path('M0 -7L1.8 -2L7 0L1.8 2L0 7L-2 2L-7 0L-2 -2Z',milk,'none'),r)
 const speck=(x,y,r=3)=>dot(x,y,r,milk,'none')
 const fastener=(x,y,r=4)=>dot(x,y,r,gold,edge,1.7)+speck(x-r*.25,y-r*.25,r*.31)
 const plank=(x,y,w,h,c=wood)=>box(x,y,w,h,4,c)+line('M'+(x+5)+' '+(y+4)+'h'+(w-10),'#ffd48c',2)+fastener(x+8,y+h*.55,2.65)+fastener(x+w-8,y+h*.55,2.65)
 const leafTip=(x,y,a=0,s=1,c=leaf)=>at(x,y,path('M0 0Q-21 -26 15 -37Q27 -14 0 0Z',c)+line('M0 0L10 -25M4 -10L-4 -18M7 -17L14 -18','#2b775a',2.5),s,a)
 const petals=(x,y,c=milk,s=1)=>at(x,y,rep(6,t=>g('rotate('+t*60+')',oval(0,-8,5,7,c,edge,1.3)))+dot(0,0,6,gold),s)
 const star=(x,y,c,s=1)=>at(x,y,path('M0 -21L7 -7L22 -5L11 5L14 21L0 14L-14 21L-11 5L-22 -5L-7 -7Z',c)+gleam(-4,-3,.8),s)
 const drops=(x,y,s=1,c=blue)=>at(x,y,path('M0 -18 Q-25 12 0 15 Q25 12 0 -18Z',c)+line('M-6 3l1 -5',paper),s)
 const canopy=(x,y,c=blue)=>at(x,y,box(-78,-7,156,14,5,wood)+rep(8,j=>at((j-4)*19.5,1,path('M0 0L3 -22H17L20 0V6C20 17 0 17 0 6Z',j%2?milk:c,night,2.3)+line('M2 2H18',j%2?gold:aqua,2))))
 const ring=(x,y,r=13,c=gold)=>dot(x,y,r,'none',ink,9)+dot(x,y,r,'none',c,4)
 const hook=(x,y,s=1)=>at(x,y,line('M0 0V29Q1 45 15 40Q26 36 21 27',ink,11)+line('M0 0V29Q1 45 15 40Q26 36 21 27',gold,6)+fastener(0,0,7),s)
 const thread=(d)=>line(d,ink,8)+line(d,paper,4)
 const rope=(x,y,w=33)=>rep(4,i=>box(x,y+i*5,w,5,3,'#ffc861',edge,1.7))
 const table=(c=wood)=>plank(31,110,138,17,c)+box(40,126,14,11,3,edge)+box(146,126,14,11,3,edge)
 const fence=(c=wood)=>rep(2,m=>box(33+m*114,23,20,102,4,c)+box(30+m*114,20,26,13,4,orange))+plank(19,39,162,21,c)+plank(19,95,162,20,c)
 const container=(c=wood)=>path('M29 61H171L159 126H41Z',c)+box(26,54,148,16,6,orange)+line('M42 77H158M46 113H154',edge)+fastener(51,100)+fastener(149,100)
 const baseBook=box(19,29,162,103,11,red)+path('M21 33Q65 17 100 33Q138 16 179 33V120Q135 109 100 121Q66 109 21 120Z',paper)+line('M100 33V121',edge)
 const cloth=(x,y,n,m,c=red)=>at(x,y,box(0,0,20*n,20*m,2,milk)+rep(n*m,j=>(j%n+Math.floor(j/n))%2?box(j%n*20+1,Math.floor(j/n)*20+1,18,18,1,c,'none'):''))
 const tag=(c=gold,w=80,h=44)=>box(100-w*.5,77-h*.5,w,h,6,c)+line('M'+(109-w*.5)+' '+(82-h*.5)+'h'+(w-18),paper,2)
 const ribbon=(x,y,c=red,r=0)=>at(x,y,path('M-11 -4L-25 30L-11 25L-5 36L0 4L5 36L12 25L24 30L11 -4Z',c)+path('M0 2Q-35 26 -35 0T0 0Q35 -26 35 0T0 2',c)+dot(0,0,8,gold),1,r)
 const spool=(x,y,c=red,s=1)=>at(x,y,box(-16,-23,32,46,4,c)+rep(6,j=>line('M-14 '+(j*6-13)+'l28 -5',paper,2))+box(-21,-27,42,10,5,wood)+box(-21,17,42,10,5,wood),s)
 const shell=(x,y,s=1)=>at(x,y,rep(5,j=>g('rotate('+(j-2)*24+')',oval(0,-13,8,15,j%2?rose:'#ffd3b2',edge,2)))+box(-10,-1,20,6,3,paper),s)
 const group=Math.floor(i/9)
 let still='',lid='',fx='',hint=[37,-13,-16]
 switch(i){
 case 0:
  still=box(48,95,104,41,7,edge)+box(39,23,122,107,15,red)+path('M39 49C39 -2 161 -2 161 49Z','#fb6e5d')+line('M51 34Q60 19 83 19','#ffdaca',5)+box(50,53,100,35,8,'#40273a')+box(67,95,66,23,4,paper)+line('M77 104H119M77 110H108',red,2)+box(25,43,12,46,4,gold)+path('M26 48V19H9V48Z',red)
  lid=box(47,49,106,24,6,'#f76451')+box(67,66,66,9,4,gold)+line('M55 55H145',paper,2)+fastener(56,61)+fastener(144,61)
  hint=[0,-37,0];fx='hinge'
  break
 case 1:
  still=box(49,26,102,104,5,night)+box(58,36,85,86,5,aqua)+line('M59 99L109 39M91 115L137 55',paper,8)+canopy(100,36)+hook(88,29,.89)+petals(143,114,rose)
  lid=path('M72 96L96 48Q118 81 143 92Z',milk)+line('M79 88Q109 81 131 86',blue,5)+line('M96 50L97 94',wood,5)+fastener(96,53)
  hint=[-9,-39,-11]
  break
 case 2:
  still=fence()+box(18,112,12,23,3,edge)+box(171,112,12,23,3,edge)+path('M26 76H174L190 110H10Z',edge)+plank(15,102,171,17)+shell(155,124,.59)
  lid=plank(24,63,152,29,'#eea057')+line('M44 76Q65 67 95 77T150 78','#a86339',2)+line('M55 86H98',edge,2)
  hint=[0,30,2];fx='seat'
  break
 case 3:
  still=container('#db7555')+rep(7,j=>leafTip(48+17*j,68,(j-3)*14,.97,j%2?mint:leaf))+petals(145,51,milk,.84)+box(65,20,12,92,5,leaf)
  lid=tag('#70b771')+box(77,66,18,19,2,paper)+box(104,66,18,19,2,paper)+fastener(67,77)
  hint=[-34,0,-33];fx='pivot'
  break
 case 4:
  still=path('M38 135L55 20H145L162 135',wood)+path('M41 119L53 23H147L159 119Z','#317466')+line('M69 40H134M137 104H81',paper)+at(35,113,breadStamp(0,37),.91,-14)
  lid=tag('#f9985b',94,44)+rep(3,n=>line('M'+(70+19*n)+' 87l20 -20',milk,6))+fastener(59,68)+fastener(141,68)
  hint=[0,-37,0];fx='hinge'
  break
 case 5:
  still=cloth(30,30,7,5)+path('M31 129V31L88 77Z',paper)+path('M170 31V129L112 77Z','#f9c858')+ring(130,74,17)+petals(45,117,milk,.78)
  lid=box(44,63,70,25,6,'#f67e65')+box(73,59,48,33,6,gold)+path('M105 69H132V82H105Z',paper)+fastener(84,75)
  hint=[34,0,0];fx='clasp'
  break
 case 6:
  still=plank(35,14,130,17)+hook(89,18,.81)+path('M67 42Q68 17 100 18Q132 17 133 42Q133 56 148 63H52Q67 56 67 42',gold)+line('M77 41Q78 30 90 29',milk,4)+box(51,57,98,11,5,orange)
  lid=thread('M100 54V93')+dot(100,72,12,wood)+ring(100,111,15,red)+rope(91,86,18)
  hint=[0,29,0];fx='pull'
  break
 case 7:
  still=box(45,18,16,110,6,wood)+dot(53,16,10,gold)+thread('M64 29Q88 43 164 30')+table()+path('M61 25L124 34L61 61Z',red)
  lid=path('M53 64L100 48L138 87L95 106L53 81Z',orange)+path('M53 64L109 65L138 87L83 88Z',red)+path('M88 72L103 78L88 84Z',paper)+rope(45,61,18)
  hint=[37,-8,13];fx='unfold'
  break
 case 8:
  still=table()+box(65,23,70,92,9,wood)+oval(100,26,35,10,'#efac66')+rope(60,91,80)+line('M68 98C17 76 11 127 39 126C57 125 54 103 23 94',wood,6)
  lid=box(56,53,88,33,7,blue)+ribbon(100,67,mint,3)+box(92,58,17,17,3,paper)
  hint=[40,0,13];fx='untie'
  break
 case 9:
  still=fence('#dba264')+leafTip(37,123,-43,.91)+leafTip(48,126,-4,.68)+line('M37 86H162',night,14)
  lid=plank(37,66,126,24,'#dda456')+line('M57 85H125',edge,2)+rope(147,66,18)
  hint=[0,26,0];fx='seat'
  break
 case 10:
  still=dot(95,65,46,'#91472d')+rep(10,j=>at(95,65,path('M-4 2V-51H4V2',orange)+box(-12,-58,24,10,2,wood),.92,j*36))+dot(95,65,11,gold)+table()+line('M21 98Q44 92 55 101M144 100Q163 95 175 102',aqua,6)
  lid=path('M58 52H104Q129 52 129 81V99H107V83Q107 74 98 74H58Z',mint)+line('M61 61H98Q117 61 117 77V97',aqua,4)
  hint=[16,-38,-16]
  break
 case 11:
  still=box(44,23,112,95,9,mint)+box(35,19,130,18,7,blue)+plank(30,113,140,14)+box(76,35,48,77,3,night)+drops(57,99,.67,aqua)+drops(143,107,.5,aqua)
  lid=box(82,43,36,65,7,'#eeeeff')+box(90,49,20,55,3,blue)+line('M97 54V95',aqua,5)+ring(100,104,12)
  hint=[0,33,0];fx='chute'
  break

 case 12:
  still=line('M40 127Q81 88 100 14M88 56L152 31',edge,16)+line('M40 127Q81 88 100 14M88 56L152 31',wood,8)+leafTip(58,101,-84,.96)+leafTip(140,37,33,.9)+ticketPear(142,68)+ticketPear(68,36)
  lid=path('M38 40Q117 13 159 106Q65 135 38 40Z',leaf)+line('M43 44L150 100M74 58L91 93M87 64L108 47M112 79L133 68','#176847',3)
  hint=[4,-44,-33];fx='leaf'
  break
 case 13:
  still=table()+box(29,21,12,94,4,edge)+box(159,21,12,94,4,edge)+plank(25,45,151,14)+rep(3,j=>at(55+j*46,33,box(-18,-9,36,21,3,orange)+rope(-18,-4,36)+leafTip(-2,-6,-38,.45),.98))
  lid=tag('#ebbe70',102,37)+rep(4,n=>line('M'+(63+n*19)+' 89l17 -23',mint,6))+fastener(141,79)
  hint=[46,0,0]
  break
 case 14:
  still=cloth(30,29,7,5,mint)+rep(4,j=>petals(46+j*36,110,milk,.6))+leafTip(53,49,-68,.65)
  lid=path('M44 98L72 44H143L161 98Z','#ffdb86')+box(81,54,43,38,3,paper)+path('M124 94L156 64L163 99Z',orange)+line('M65 91L78 52',milk,3)
  hint=[19,-36,21];fx='cloth'
  break
 case 15:
  still=path('M26 120Q21 94 41 81Q60 33 95 38Q152 26 174 104L168 124Z','#9b9788')+path('M30 103L47 76L104 85L148 59L170 100L120 122L60 121Z','#c2bfaf')+petals(153,110,rose,.74)+leafTip(44,89,-36,.89)
  lid=oval(99,83,42,21,'#d97b3a')+oval(99,74,42,24,gold)+rep(8,j=>at(99,74,line('M0 -14V-20',edge,3),1,45*j))+dot(99,74,11,orange)+gleam(94,71,.65)
  hint=[-9,-39,-11]
  break
 case 16:
  still=table()+rep(2,i=>box(39+111*i,23,11,95,4,mint))+rep(8,j=>at(31+j*20,32,oval(0,0,18,12,j%2?mint:leaf)+petals(1,5,milk,.42)))+line('M18 59H84M126 60H178M12 69H49',aqua,6)
  lid=oval(100,84,39,17,blue)+oval(100,77,41,21,milk)+path('M81 83Q65 76 87 70Q94 55 108 66Q121 63 122 78Q118 85 81 83',aqua)
  hint=[1,-40,0];fx='flip'
  break
 case 17:
  still=plank(38,18,24,110)+rep(8,j=>line('M53 '+(30+j*11)+'h'+(j%2?-10:-6),night,2))+path('M22 94Q45 79 61 92T104 95T135 97T176 94L176 123H22Z',blue)+line('M30 108H63M132 112H162',aqua,4)+leafTip(145,104,20,.92)
  lid=oval(103,91,37,17,night)+oval(103,82,37,19,blue)+drops(103,63,1.14,aqua)
  hint=[0,-45,-7]
  break
 case 18:
  still=box(70,11,60,29,7,wood)+box(34,26,132,98,11,orange)+box(41,33,118,83,8,night)+box(24,112,152,19,5,wood)+fastener(38,121)+fastener(162,121)+shell(145,109,.79)
  lid=box(70,39,62,70,3,paper)+line('M77 50H125M79 92H123M81 98H105',blue,3)+path('M80 73L98 68L94 58H99L110 67Q130 70 112 74H107L100 83H94L98 75H80Z',red)
  hint=[0,-35,1];fx='lift'
  break
 case 19:
  still=fence(blue)+dot(100,71,45,'#a4dcee',violet,5)+rep(8,j=>at(100,71,line('M0 -41V0',violet,3)+box(-7,-50,14,12,3,j%2?red:gold),1,j*45))+dot(100,71,10,milk)
  lid=box(71,38,58,73,6,mint)+rep(3,j=>box(79+j*16,46,9,56,3,aqua))+ring(83,76,8,gold)
  hint=[-43,0,-2];fx='gate'
  break
 case 20:
  still=box(46,41,108,78,4,'#ffce75')+canopy(100,38,orange)+table()+shell(153,121,.7)+box(68,68,63,42,2,edge)
  lid=path('M64 68L100 38L136 68V107H64Z',mint)+path('M61 69L100 36L139 69',red)+path('M91 106V86Q100 70 109 86V106Z',paper)+dot(101,65,8,aqua)
  hint=[0,-42,0];fx='hinge'
  break
 case 21:
  still=path('M18 94L45 43Q84 68 157 42L182 96L165 118L28 120Z',aqua)+line('M29 96Q48 85 68 104M118 89Q148 71 166 93',milk,6)+table(mint)+shell(152,85,.66)+star(45,60,orange,.68)
  lid=dot(100,78,32,blue)+dot(100,74,30,'#67e7e1')+path('M81 91Q60 65 102 48L118 58Z','#c5fff0','none')+gleam(114,69,1.21)
  hint=[-3,-33,-18]
  break
 case 22:
  still=box(18,33,164,91,12,wood)+box(26,41,148,73,8,'#aa744a')+path('M27 79Q83 53 116 66T170 80V110H27Z','#d5965f',edge)+shell(48,75,.62)+star(143,62,orange,.58)
  lid=path('M31 86Q72 52 109 72Q145 89 170 70L170 110H31Z','#e9aa64',edge)+rep(14,j=>dot(39+9*j,92+6*Math.cos(j*3.71),2+j%2,'#ac633e','none'))+line('M38 87Q63 71 89 76','#fff2b6',4)
  hint=[47,7,5];fx='sand'
  break
 case 23:
  still=table()+canopy(100,32,mint)+box(35,51,130,60,5,wood)+box(40,56,120,50,4,'#82cfd8')+line('M43 83L60 59M150 100L158 82',paper,4)
  lid=box(54,44,68,68,5,orange)+box(60,50,54,55,3,'#afebf3')+rep(5,i=>box(61+i*10,51,10,17,3,i%2?mint:milk,'none'))+line('M64 96L93 68M80 98L108 73',milk,5)+box(118,50,10,55,4,gold)
  hint=[44,0,0];fx='fold'
  break

 case 24:
  still=box(42,25,116,100,5,rose)+canopy(100,34,red)+box(52,51,96,62,6,edge)+box(62,55,76,55,6,night)+line('M28 127H172',edge,5)
  lid=path('M59 62H141L161 103H39Z','#cb8b51')+box(38,90,124,23,6,wood)+shell(99,91,1.04)+box(85,98,30,6,3,gold)
  hint=[0,33,0];fx='tray'
  break
 case 25:
  still=fence('#3a918a')+box(64,23,72,92,10,paper)+line('M90 31L100 42L110 31',red,5)+dot(100,77,29,'#74465c')+fastener(77,38)+fastener(123,38)
  lid=dot(100,77,25,gold)+line('M99 78L146 89',ink,12)+line('M99 78L146 89',orange,7)+dot(146,89,13,red)+at(100,80,path('M-15 6L-10 -5Q-9 -24 0 -24T10 -5L15 6Z',mint)+dot(0,8,4,blue),.8)
  hint=[9,-23,-119];fx='spin'
  break
 case 26:
  still=container(violet)+rep(3,j=>star(50+j*50,111,j%2?rose:gold,.47))+leafTip(163,97,-1,.9)
  lid=box(32,36,136,55,7,'#9467bd')+box(36,83,128,9,4,'#6a439c')+star(100,65,gold,.99)+fastener(46,63)+fastener(154,63)
  hint=[0,-36,0];fx='hinge'
  break
 case 27:
  still=box(24,22,152,104,9,paper)+path('M28 83L56 53L91 45L118 56L166 29L174 69L157 93L114 92L100 123L71 106L25 114Z','#a7d980','none')+line('M37 28Q101 68 44 122',blue,7)+dot(139,88,23,milk,edge,2)+line('M139 70V105M122 88H156',night,2)+at(139,88,path('M0 -19L7 4H-7Z',red),.87)
  lid=at(96,74,box(-6,-34,12,72,6,'#93bacc')+path('M-11 -16L0 -41L11 -16Z',red)+dot(0,0,7,gold),1,31)
  hint=[26,-32,-12]
  break
 case 28:
  still=fence()+path('M42 33Q49 19 76 26T144 19L133 36L150 46Q125 66 96 50T42 50',red)+rope(33,31,20)+leafTip(144,125,48,1.17)
  lid=path('M55 60Q77 44 111 59T165 56L153 78L161 91Q145 105 109 90T59 94Z',mint)+line('M61 68Q77 54 113 68T145 70',paper,5)+ring(50,75,11)
  hint=[18,-35,-18]
  break
 case 29:
  still=rep(3,j=>rep(3,l=>box(20+l*52+j%2*9,29+j*31,52,31,7,j===1&&l===1?night:'#a29591')))+rep(2,j=>path('M'+(81+j*41)+' 58v17h8V58',gold))+leafTip(38,116,-47,.69)
  lid=path('M71 56H129L116 77L129 99H71L83 77Z',red)+box(77,63,17,31,5,paper)+box(106,63,17,31,5,paper)+fastener(100,78,9)
  hint=[0,10,0];fx='press'
  break
 case 30:
  still=container('#df945a')+rep(3,j=>line('M34 '+(81+13*j)+'H166',edge,2))+ring(100,53,35,'#f9be76')+spool(54,62,red,.73)+spool(148,68,mint,.86)
  lid=box(70,44,60,59,4,'#4a8edc')+box(77,51,46,45,3,'none',paper,2)+dot(100,74,8,gold)+line('M122 86L128 93',milk,4)
  hint=[-15,-39,-8]
  break
 case 31:
  still=table()+thread('M34 82Q18 41 53 39Q71 36 81 65T147 85Q171 67 162 47')+box(69,62,61,45,5,blue)+dot(83,79,7,paper)
  lid=at(100,63,spool(0,0,red,1.35),1,60)+thread('M102 73Q118 60 143 71')
  hint=[43,0,48];fx='roll'
  break
 case 32:
  still=plank(30,21,140,28)+rep(3,j=>hook(44+j*49,30,.82))+plank(23,116,154,15)
  lid=path('M100 52L147 111H53Z',red)+path('M100 65L132 104H68Z','none',milk,2)+dot(100,58,4,gold)+dot(92,92,5,paper)+dot(108,92,5,paper)
  hint=[20,-36,14];fx='lift'
  break
 case 33:
  still=baseBook+rep(4,j=>line('M31 '+(48+j*15)+'H83',wood,2))+leafTip(143,106,-26,.87)
  lid=path('M63 40Q103 23 147 41V119Q101 97 63 119Z','#ffd893')+leafTip(86,97,15,1.42)+line('M64 48V110',milk,4)
  hint=[-48,-4,-5];fx='page'
  break
 case 34:
  still=table()+at(95,49,box(-66,-16,117,31,5,night)+box(32,-21,26,42,4,gold)+oval(56,0,12,22,aqua)+box(-74,-11,17,23,4,wood),1,-23)+gleam(146,26,.77)+line('M91 53L61 116M91 53L125 116',edge,8)
  lid=path('M61 59L98 44L134 63L126 115L91 100L54 111Z',paper)+line('M98 45L91 100',wood,2)+line('M66 85Q78 70 88 82T117 83',blue,5)+dot(111,70,8,gold)
  hint=[41,-22,10]
  break
 case 35:
  still=container()+spool(62,38,blue,.78)+spool(133,38,gold,.81)+plank(37,113,126,13)+line('M55 87H152',edge,3)
  lid=path('M38 54H145L149 91Q152 99 166 99H63Q47 99 47 86Z',paper)+rep(9,j=>line('M'+(56+j*10)+' 66l5 -4',red,2))+line('M59 86Q88 65 106 83T139 80',blue,4)+spool(142,84,red,.99)
  hint=[35,8,0];fx='strip'
  break
 }
 function ticketPear(x,y){
  return at(x,y,line('M1 -14L7 -24',edge,4)+path('M-9 -12Q1 -26 9 -12Q10 -4 16 3C27 26 -27 26 -16 3Q-9 -4 -9 -12',gold)+dot(-6,7,2,wood)+dot(7,6,2,wood)+dot(1,12,2,wood),.89)
 }


 const pastel=['#ffeec9','#e1f4af','#c8f2fd','#e2deff'][group]
 const [dx,dy,turn]=hint
 const sun=oval(100,133,78,8,'#642c3422','none')+rep(4,j=>gleam(12+177*(j%2),24+(j*37)%105,.63+j*.085))
 const bg=oval(100,76,97,70,pastel,'none')+sun
 const v=art(pictures[i],44).replace('<svg','<svg x="79" y="45"')
 const paperTag=box(69,37,64,66,8,milk)+line('M75 43H127M76 96H126',orange,2)+v
 const move=[dx,dy].map(d=>Math.abs(d)<5?0:Math.sign(d))
 const tilt=Math.atan2(dy,dx)*180/Math.PI
 const arrow=at(dx>13?168:dx<-13?32:147,dy>18?115:dy<-18?33:76,dot(0,0,14,'#fff8d7',ink,2)+
  (fx==='spin'?line('M-6 6A9 9 0 1 0 -8 -3M-8 -3L-8 -11M-8 -3L0 -4',ink,3):
   fx==='press'?dot(0,0,7,red,ink,2)+gleam(0,0,.6):g('rotate('+tilt+')',line('M-7 0H7M1 -6L7 0L1 6',ink,3))))
 const trigger=' style="--mx:'+dx+'px;--my:'+dy+'px;--rot:'+turn+'deg"'
 return '<svg class="specimen findScene '+(opened?'uncovered':'')+'" data-dx="'+move[0]+'" data-dy="'+move[1]+'" data-motion="'+(fx||'move')+'" viewBox="0 0 200 150" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">'+bg+still+
  '<g class="prize">'+paperTag+'</g><g class="cover"'+trigger+'>'+lid+'</g><g class="handleHint">'+arrow+'</g></svg>'
}
// A tap anywhere on the picture, Space or the action button is equivalent
// to handling the drawing. Dragging shows a partial reveal as the hand moves.
function handleFind(button,accept){
 const picture=button.querySelector('.findScene')
 if(!picture)return
 const d=picture.dataset,dx=+d.dx,dy=+d.dy
 let start=null,handled=false
 const stop=()=>{
  if(!start)return
  const id=start.id;start=null
  if(button.hasPointerCapture(id))button.releasePointerCapture(id)
  picture.style.removeProperty('--travel')
  picture.classList.remove('peeking')
 }
 button.onpointerdown=e=>{
  if(start||!e.isPrimary||e.button!==0)return
  handled=false
  start={x:e.clientX,y:e.clientY,id:e.pointerId}
  button.setPointerCapture(e.pointerId)
 }
 button.onpointermove=e=>{
  if(!start||e.pointerId!==start.id||S.calm)return
  const r=Math.max(0,Math.min(.94,((e.clientX-start.x)*dx+(e.clientY-start.y)*dy)/64))
  picture.classList.toggle('peeking',r>.02)
  picture.style.setProperty('--travel',r)
 }
 button.onpointerup=e=>{
  if(!start||e.pointerId!==start.id)return
  const r=button.getBoundingClientRect()
  const distance=(e.clientX-start.x)*dx+(e.clientY-start.y)*dy
  const within=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
  stop()
  if(!within){handled=true;return}
  if(distance>=19){handled=true;accept()}
 }
 button.onlostpointercapture=button.onpointercancel=()=>{
  if(start)handled=true
  stop()
 }
 button.onclick=e=>{
  if(e.detail&&handled){handled=false;return}
  accept()
 }
}
