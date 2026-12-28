// The ten lamp guardians. Storm and home poses use the same skeleton,
// including moving lids, ears, tails, throat bells and pairs of wings.
// Parts and pivots feed both the instanced renderer and the pixel painter.
const guardianBook=[
 ['Sprig','芽芽','Stag beetle','小鹿角蟲', '278869 21514c a7e873 ffd96e 9b5a42', 'The ink caught my antlers when I was turning on the path lights.','我點亮小徑時，墨汁黏着了我的鹿角。','Follow the green sparks. I’ll lead the last firefly home!','跟着綠色火花，我去送最後一隻螢火蟲回家！'],
 ['Tumble','毛球','Snow yak','小雪犛牛', '9ccfec 535591 e9fcff 57ddf7 c28655','The blizzard blew a mask over my nose. I can’t find the hotel.','大風雪把面具吹到我的鼻子上，我找不到酒店了。','There it is! I’ll shake the snow off the roof.','在那邊！我去抖落屋頂上的雪。'],
 ['Dumpling','小包','Fruit bat','果蝠', 'db554d 7b294b ffd99e ffc64b 743548','Ink splashed the lanterns before the lion dance. Can you see me?','醒獅出場前，墨汁濺上花燈。你看到我嗎？','One drumbeat for each wing. The dance can start!','一邊翅膀一下鼓聲，獅子起舞了！'],
 ['Pearlfin','珠鰭','Ribbon ray','絲帶魔鬼魚', '228cca 26458c aaeff8 79ffe0 ec749e','Two long ribbons of ink are tangling my fins.','兩條長長的墨帶纏着我的鰭。','I’ll swim the little turtles back to their cove.','我會陪小海龜游回海灣。'],
 ['Bran','麩麩','Maple raccoon','楓葉浣熊', 'c66b42 613145 ffe2a0 ff9b3f 9a3748','A gust tossed the tickets high. My tail caught an ink cloud.','車票被風吹起來，我的尾巴勾到墨雲了。','My tail is free! I can signal the mountain train.','尾巴鬆開了！我可以給登山列車打信號。'],
 ['Éclair','忌廉','Choux bunny','泡芙兔', 'f392ad 814257 fff5dc fdcc57 4adcc6','That shiny drizzle wasn’t chocolate. It was a trick of the ink imps!','亮晶晶的醬汁竟然是墨魔的惡作劇！','Let’s make a batch with real chocolate and extra cherries!','來一盤真正的朱古力泡芙，多加兩顆車厘子！'],
 ['Dapple','雨點','Pond frog','荷葉蛙', '77bc50 235e54 f3fbd1 ffa54f 28a580','The ink is heading for the spring. Help me turn it aside.','墨汁正流向泉水，幫我把它引開。','See the little rings? They’re my thank-you song.','看到小水圈嗎？那是我給你的謝謝歌。'],
 ['Switch','碰碰','Radio falcon','電波小隼', '58c3eb 2e376f f5f5ff ff6da8 17e4ee','Ink is jamming the signal. Can you send a message with both wings?','墨汁干擾了訊號，你們可以一起發信嗎？','Both sides are clear! All the boats can hear us.','兩邊都通了！所有小船都聽到我們。'],
 ['Mistral','霧紗','Moon moth','月光蛾', 'aa83ee 504382 fbe9ff ffd45d 82edff','Someone hid the moon behind an ink screen. I lost the way to the stars.','月亮被墨幕遮住，我找不到通往星星的路。','Look up! I’ve sewn the stars back into place.','抬頭看！我把星星都縫回去了。'],
 ['Crackle','焰焰','Brazier dragon','火盆龍', 'df4938 702c48 ffc96f ffda47 42cea9','The imps stole my spark. Please keep the last light burning!','墨魔偷走我的火花，請守住最後一道光！','Two voices, one spark. The beacon burns again!','兩把聲音，一點火花。烽火再次燃起！']
].map(([en,zh,animal,species,swatch,before,plea,after,thanks],i)=>({en,zh,animal,species,colors:swatch.split(' ').map(x=>'#'+x),before,plea,after,thanks,i}))
function guardianArt(k,spirit,joint){
 const {at,orb,cir,wire,part,box,leaf}=k
 const {i,storm}=spirit
 const [fur,shade,bib,light,tint]=guardianBook[i].colors
 const ivory='#fff7d5',navy='#302643',blush='#ff9397',coral='#eb4463',honey='#ffab26'
 const mask='#392853',trim='#8850aa',flare='#9dfff2',white='#fffdf8'
 const bug=i===0,yak=i===1,bat=i===2,ray=i===3,raccoon=i===4,bun=i===5,frog=i===6,bot=i===7,moth=i===8,drake=i===9
 const dot=(c,x,y,z,s)=>orb(c,x,y,z,s,s,s)
 const hot=(c,x,y,z,w,h=w,d=w)=>part('su',c,x,y,z,w,h,d)
 const coin=(c,x,y,z,r)=>cir(c,x,y,z,r,.053,r,Math.PI/2)
 const gem=(...v)=>part('o',...v)
 const horn=(...v)=>part('p',...v)
 const both=fn=>{for(const s of [-1,1])fn(s)}
 const puffy=(x,y,z,r,c,small=0)=>{
  for(let j=0;j<7;j++){
   const a=j*Math.PI/3.5
   dot(c,x+Math.sin(a)*r*.282,y+Math.cos(a)*r*.27,z+Math.cos(a*2)*.032,r*(.521+small))
  }
 }
 const star=(x,y,z,r,c)=>{
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4
   horn(c,x+.51*r*Math.sin(a),y+.51*r*Math.cos(a),z,.87*r,r*1.17,r*.339,0,0,-a)
  }
  coin(c,x,y,z,r)
 }
 function blossom(x,y,z,r){
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4
   orb(j%2?ivory:white,x+Math.sin(a)*r*.62,y+Math.cos(a)*r*.62,z,.72*r,.93*r,.52*r,0,0,-a)
  }
  hot(honey,x,y,z+.035,.86*r,.86*r,.51*r)
 }
 joint('breast',null,0,1.386,0,()=>{
  if(ray){
   orb(fur,0,.298,0,1.721,1.045,1.585)
   orb(bib,0,.035,.054,1.531,.816,1.545)
   for(let j=0;j<4;j++)both(s=>orb(shade,s*.486,.3-j*.096,.695,.262,.047,.079,0,0,s*.461))
  }else if(bot){
   part('t',shade,0,-.028,0,1.49,1.04,1.181)
   box(bib,0,-.024,.498,1.148,.839,.242)
   for(const x of [-1,0,1])box(shade,x*.235,-.203,.628,.096,.23,.043)
   part('bu',tint,0,.117,.621,.856,.09,.051)
  }else{
   orb(fur,0,-.02,0,1.483,1.588,1.26)
   orb(bib,0,-.111,.328,1.296,1.284,.766)
   if(yak||moth)puffy(0,.047,.062,1.498,bib)
   if(drake||bug)for(let j=0;j<3;j++)orb(light,0,.087-j*.213,.662-.042*j,.988-.117*j,.172,.108)
   if(raccoon||bat||bun||frog){
    for(let j=0;j<10;j++){
     const a=j*Math.PI*.2
     orb(frog?tint:bun?white:light,.687*Math.sin(a),.259,.616*Math.cos(a),.517,.367,.344)
    }
   }
  }
  // Silk cord leading to a little ringing bell.
  both(s=>wire(s*.516,.412,.618,0,.037,.783,.072,storm?trim:shade))
  if(drake)for(let j=0;j<3;j++)horn(tint,0,-.32+j*.39,-.574,.316,.597,.383,-1.42)
 })
 joint('bell','breast',0,.116,.809,()=>{
  const brass=storm?trim:honey
  cir(brass,0,-.066,0,.119,.205,.12)
  dot(brass,0,-.205,0,.332)
  hot(storm?flare:light,-.028,-.197,.109,.249,.206,.093)
  cir(navy,0,-.292,0,.285,.032,.285)
  dot(shade,0,-.389,0,.105)
 })
 joint('tail','breast',0,-.314,-.283,()=>{
  if(raccoon){
   for(let j=0;j<9;j++){
    const a=j*.294-.09
    const z=-.209-j*.078,y=.158*j-.392*Math.cos(a),x=.924*Math.sin(a)+.081*j
    dot(j===8?bib:j%4<2?shade:fur,x,y,z,.438+.39*Math.sin((j+1)*.339))
   }
  }else if(ray||drake){
   let [x,y,z]=[0,0,-.143]
   for(let j=1;j<=13;j++){
    const angle=j*.247
    const [a,b,c]=[x,y,z]
    x=-1.69*(j/13)**1.19-.083*Math.sin(2*angle)
    y=-.642*Math.sin(angle)+.039*j
    z=-.434-.019*j
    const girth=(drake?.566:.342)-j*(drake?.024:.012)
    wire(a,b,c,x,y,z,girth*.742,fur)
    dot(j%4===0?tint:fur,x,y,z,girth)
   }
   if(drake){
    orb(honey,x,y,z,.423,.534,.494,0,0,.38)
    horn(coral,x-.161,y+.252,z,.408,.609,.336,0,0,.588)
    hot(ivory,x+.046,y+.057,z+.236,.136,.282,.093)
   }else both(s=>orb(tint,x-.126,y+.094*s,z,.468,.238,.211,0,0,.716*s))
  }else if(bun||yak)puffy(.646,-.271,-.17,.682,bib)
  else if(bot)for(let j=-1;j<=1;j++)box(j?fur:shade,.249*j,-.245,-.406,.241,.773,.155,.467,0,.323*j)
  else if(bug)orb(light,0,-.214,-.236,1.225,1.247,.935)
  else if(moth||bat)both(s=>orb(tint,s*.444,-.413,-.217,.381,1.28,.395,.139,0,s*.451))
 })
 both(s=>{
  joint('foot'+s,'breast',s*.379,-.472,.107,()=>{
   if(ray)return
   if(bot){
    box(shade,0,-.193,0,.266,.467,.261)
    for(let j=-1;j<=1;j++)part('p',honey,.115*j,-.337,.159,.164,.351,.161,1.98)
   }else{
    orb(frog?tint:fur,.058*s,-.128,.012,.529,.658,.664,0,0,s*.331)
    orb(bug||yak||drake?shade:bib,.095*s,-.344,.157,.546,.345,.672)
    for(let j=-1;j<=1;j++)orb(frog?honey:drake?ivory:tint,s*.098+j*.123,-.383,.411-.056*j*j,.137,.146,.147)
   }
  })
  joint('paw'+s,'breast',s*.567,.221,.352,()=>{
   const c=bug||yak||raccoon||bat?shade:fur
   if(ray){
    orb(bib,.17*s,-.24,.223,.277,.766,.209,0,0,s*.471)
    dot(light,.314*s,-.55,.204,.174)
   }else if(bot){
    orb(shade,.129*s,-.162,.006,.356,.543,.328,0,0,s*.573)
    box(fur,.217*s,-.411,.01,.341,.403,.443)
    part('bu',tint,.217*s,-.399,.246,.246,.179,.045)
   }else{
    orb(c,s*.184,-.279,.117,.429,.831,.465,-.25,0,.533*s)
    orb(frog?tint:c,s*.334,-.534,.213,.496,.434,.496)
    for(let j=-1;j<=1;j++)dot(frog?honey:drake?ivory:bug?light:bib,.339*s+j*.134,-.623+j*j*.012,.388-j*j*.026,.137)
    if(!bug&&!yak)orb(blush,.327*s,-.47,.438,.189,.152,.067)
    if(yak||bun)cir(tint,s*.27,-.423,.194,.503,.108,.487,0,0,s*.462)
   }
  })
  joint('wing'+s,'breast',s*.566,.377,-.288,()=>at(0,0,0,()=>{
   if(bug||moth){
    const c=bug?'#37af88':fur
    orb(shade,s*.576,.337,-.092,.928,1.928,.309,0,0,-s*.874)
    orb(c,s*.574,.335,-.045,.814,1.814,.319,0,0,-s*.874)
    orb(bug?light:tint,.921*s,.62,.134,.37,.414,.157)
    dot(white,s*.979,.692,.201,.123)
    for(let j=0;j<4;j++)dot(ivory,s*(.745+.14*j),.279+j*.111,.123,.089)
    orb(shade,s*.695,-.335,-.07,1.503,.824,.298,0,0,-s*.46)
    orb(bug?bib:fur,s*.691,-.33,.019,1.34,.662,.209,0,0,-s*.46)
    if(moth)star(s*1.011,-.448,.172,.181,light)
    else for(let j=0;j<3;j++)orb(fur,(.443+j*.275)*s,-.29-j*.116,.117,.199,.434,.107,0,0,-s*.487)
   }else if(bat||drake){
    const cloth=drake?'#f6803a':'#fa8b83'
    for(let j=0;j<3;j++){
     const h=.761+j*.165
     const x=s*(.378+.379*j)
     orb(shade,x,.155+.229*j,-.055,.851,h+.166,.242,0,0,-s*.425)
     orb(cloth,x,.164+.226*j,.021,.751,h,.192,0,0,-s*.425)
     horn(shade,s*(.468+.386*j),-.218+.172*j,.017,.292,.418,.124,0,0,Math.PI-s*.275)
     wire(.649*s,.745,.086,x,-.162+.157*j,.132,.066,shade)
    }
    wire(0,.16,.029,.622*s,.819,.067,.164,fur)
    wire(.622*s,.819,.067,1.371*s,1.13,.067,.143,shade)
    horn(light,s*1.433,1.251,.074,.191,.361,.176,0,0,-.508*s)
   }else if(ray){
    for(let j=0;j<6;j++){
     const m=j/6
     orb(j%2?fur:'#48a6df',s*(.338+.182*j),.156+j*.063,0,.634-j*.038,1.46-m*.704,.667-.399*m,.129,0,-s*(.16+m*.374))
     dot(j%2?white:light,(.417+.188*j)*s,.039+.12*j,.339-.164*m,.126-.034*m)
    }
    horn(tint,s*1.336,.672,-.041,.424,.65,.297,0,0,-.642*s)
   }else if(bot){
    for(let j=0;j<4;j++){
     const n=1.338-.172*j
     box(shade,s*n*.511,.659-.274*j,-.07,n,.397,.308,0,0,s*.327)
     box(j%2?bib:fur,s*n*.613,.72-.274*j,.044,n*.753,.253,.181,0,0,s*.327)
     part('bu',j%2?light:tint,s*n*.906,.872-.26*j,.141,.167,.124,.035,0,0,s*.327)
    }
   }else if(frog||raccoon){
    const c=frog?tint:light
    for(let j=0;j<4;j++){
     const a=.531-j*.397
     const x=s*.734*Math.cos(a),y=.746*Math.sin(a)+.204
     leaf(j%2?fur:c,x,y,-.126+j*.061,1.511-j*.124,.5,.217,0,0,a*s)
     wire(0,.212,.171,x*1.697,y*1.397+.023,.168,.039,bib)
    }
   }else{
    for(let j=0;j<4;j++){
     const c=j%2?bib:fur
     orb(c,(.758-j*.12)*s,.627-.246*j,.047*j,1.461-.158*j,.457,.245,0,0,s*(.659-.109*j))
    }
    dot(light,s*.491,.244,.174,.452)
    star(.489*s,.231,.432,.158,bib)
   }
  }))
 })

 const hi=frog?.253:yak?-.096:ray?.095:.03
 const wide=ray?1.173:frog?1.128:1.032
 const mouth=hi-.309
 joint('head','breast',0,1.048,.096,()=>{
  orb(fur,0,0,0,2.202*wide,ray?1.603:1.966,1.836)
  // Short temple marks and tufts have their own colouring on each shore.
  if(yak||moth||raccoon||drake){
   for(let j=0;j<9;j++){
    const a=(j-4)*.54
    const x=.94*Math.sin(a),y=.846*Math.cos(a)
    orb(yak?bib:j%2?fur:tint,x,y,-.078,.344+Math.abs(j-4)*.065,.504,.556,0,0,-a)
   }
  }
  both(s=>{
   if(frog){
    dot(fur,.516*s,.343,.136,.981)
    orb(bib,.512*s,.315,.522,.843,.803,.789)
   }else if(bot){
    if(s>0)orb(shade,0,.09,.493,2.111,1.247,1.086)
    for(let j=0;j<2;j++)orb(j?bib:tint,s*(.632+j*.107),-.258-j*.105,.732-j*.12,.342,.344,.141,0,0,s*.6)
   }else{
    const c=storm?fur:bug?shade:raccoon?shade:bib
    orb(c,.411*s,hi-.043,.641,.956,.973,.622,0,0,-.331*s)
   }
   if(yak){
    dot(bib,s*.819,-.229,.399,.72)
    dot(bib,s*.659,-.42,.497,.634)
   }
   if(moth||bat||raccoon||bun)for(let j=0;j<3;j++){
    const c=j===1?light:bib
    horn(c,s*(.935+.042*j),-.034-j*.145,.297,.337,.644,.361,0,0,-s*(1.76+j*.161))
   }
   if(drake||ray){
    for(let j=0;j<3;j++){
     const u=.794+j*.074,v=.487-j*.201
     gem(j===1?light:tint,u*s,v,.604-j*.038,.189,.297,.09,.04,s*.256,s*.466)
    }
    if(drake)wire(.251*s,-.331,1.057,1.283*s,-.289,.737,.046,light)
   }
   // Blush and two tiny freckle highlights.
   const x=bot?.749:.679,y=hi-(frog?.393:.289)
   orb(blush,x*s,y,.879,.297,.155,.113,0,s*.38,.06*s)
   for(let j=-1;j<=1;j+=2)orb(ivory,s*(x+.049*j),y,.94-j*.018,.038,.074,.027,0,0,-.327)
  })
  if(bug){
   orb(shade,0,.791,.23,1.412,.771,1.364)
   cir(light,0,.776,.123,1.691,.152,1.629)
   orb(fur,0,.86,.208,1.625,.614,1.57)
   for(let j=0;j<5;j++)orb(bib,.165*j-.328,.973,.893-.032*(j-2)**2,.095,.135,.076,0,0,-.391)
   blossom(-.507,.808,.888,.206)
   orb(tint,0,1.184,.126,.257,.328,.198,0,0,-.443)
   leaf(light,.198,1.303,.14,.497,.249,.115,0,0,.169)
  }else if(yak){
   for(let j=-2;j<=2;j++)dot(bib,j*.285,.655-.063*Math.abs(j),.58-.063*j*j,.667)
   for(let j=-1;j<=1;j++)dot(white,j*.326,.963-.074*j*j,.372,.518)
   for(let n=0;n<6;n++){
    const a=n*1.047
    wire(0,.725,.936,.218*Math.sin(a),.725+.218*Math.cos(a),.939,.065,shade)
    dot(light,.242*Math.sin(a),.725+.242*Math.cos(a),.938,.107)
   }
   dot(tint,0,.73,.957,.12)
  }else if(bat){
   // A miniature steamer. A crease and five tiny folds on the bun.
   for(let j=0;j<3;j++)cir(j===1?tint:light,0,.842+j*.109,.013,1.497,.12,1.345)
   orb(ivory,0,1.105,.014,1.173,.928,.964)
   for(let j=-2;j<=2;j++){
    orb('#ffc875',j*.118,1.342,.41-.023*j*j,.074,.332,.044,-.653,0,j*.213)
    dot(ivory,j*.079,1.527,.022,.124)
   }
   coin(shade,0,1.007,.689,.288)
   gem(light,0,1.004,.722,.184,.185,.069)
  }else if(ray){
   for(let j=0;j<7;j++){
    const a=(j-3)*.331
    dot(j%2?bib:light,.672*Math.sin(a),.467+.07*Math.cos(a*2),.739-.091*Math.abs(j-3),.111)
   }
   hot(ivory,0,.722,.361,.443)
   for(let j=-1;j<=1;j++)orb(tint,.178*j,.779,.026,.224,.732-.187*Math.abs(j),.272,-.76,0,-j*.398)
  }else if(raccoon){
   orb(bib,0,.424,.682,.163,.603,.338)
   for(let j=-2;j<=2;j++){
    const a=j*.669
    leaf(j%2?coral:light,-.351+.217*Math.sin(a),.718+.221*Math.cos(a),.637,.23,.769,.189,0,0,-a)
    wire(-.341,.69,.787,-.351+.337*Math.sin(a),.734+.348*Math.cos(a),.788,.032,ivory)
   }
   orb(tint,.328,.899,.038,.661,.308,.524,0,0,-.33)
  }else if(bun){
   for(let j=-3;j<=3;j++)dot(ivory,j*.239,.703-.033*j*j,.498-j*j*.018,.53)
   puffy(0,.995,.144,.89,white)
   dot(coral,.175,1.234,.397,.514)
   hot(white,.113,1.297,.633,.088)
   wire(.174,1.34,.354,.292,1.576,.349,.057,'#467640')
   leaf('#81c449',.474,1.524,.317,.49,.191,.113,0,0,-.27)
   for(let j=-3;j<4;j++)orb([tint,coral,light][(j+3)%3],j*.174,.777-.027*j*j,.759-.016*j*j,.068,.183,.067,0,0,Math.sin(j*5)*1.19)
  }else if(frog){
   cir(tint,.055,.877,-.066,1.817,.146,1.225,.131,0,.138)
   for(let j=0;j<9;j++){
    const a=.734*j
    wire(0,.944,0,.819*Math.sin(a),.964+.096*Math.sin(a),.522*Math.cos(a),.029,bib)
   }
   blossom(.394,1.041,.339,.394)
  }else if(bot){
   for(let j=-1;j<=1;j++){
    box(shade,.241*j,.956,.145,.264,.554-.15*Math.abs(j),.426,-.31,0,-.223*j)
    part('bu',j?tint:light,.241*j,.972,.364,.137,.295-.1*Math.abs(j),.06,-.31,0,-j*.227)
   }
   for(let j=0;j<2;j++)box(bib,0,.486+j*.146,.829-j*.089,.168,.331,.101,.282,0,.788)
  }else if(moth){
   for(let j=0;j<10;j++){
    const a=-1.831+j*.349
    hot(light,.034+.334*Math.sin(a),.919-.334*Math.cos(a),.674,.293-.015*j)
   }
   star(.07,.909,.773,.204,bib)
  }else{
   for(let j=-1;j<=1;j++)horn(j?tint:light,j*.274,1.009-.131*j*j,.069,.398,.773-.216*j*j,.472,-.337,0,-j*.323)
   gem(shade,0,.619,.772,.492,.613,.158)
   gem(light,0,.624,.883,.288,.428,.061)
  }

  if(storm){
   // A lacquered ink mask and lightning-shaped brows. The mouth, ears
   // and crest remain visible hints to which friend is underneath.
   both(s=>{
    orb(trim,s*.442,hi,.808,1.036,.833,.466,0,s*.123,s*.247)
    orb(mask,s*.44,hi,.841,.967,.764,.48,0,s*.123,s*.247)
    horn(mask,s*.876,hi+.217,.735,.451,.735,.324,0,0,-s*.714)
    wire(.167*s,hi+.108,1.068,.596*s,hi+.312,1.058,.077,light)
    wire(.592*s,hi+.312,1.052,.632*s,hi+.224,1.032,.081,light)
    wire(.632*s,hi+.224,1.035,.837*s,hi+.336,.911,.061,light)
    hot(flare,.721*s,hi-.121,1.016,.096,.097,.047)
   })
   gem(trim,0,hi+.141,1.016,.336,.53,.173)
   gem(flare,0,hi+.157,1.118,.156,.268,.096)
  }
  // Gently curved smile. Yaks and dragons have a broad oval muzzle.
  if(yak||drake){
   orb(yak?tint:bib,0,mouth-.015,.821,.969,.582,.599)
   orb(yak?'#f5ac90':light,0,mouth+.039,.974,.827,.398,.396)
   both(s=>orb(navy,s*.163,mouth+.054,1.172,.079,.102,.038,0,0,s*.323))
  }else if(bot){
   horn(honey,0,mouth,.942,.413,.464,.566,1.791)
   orb(ivory,0,mouth+.005,1.016,.338,.119,.191)
  }else if(!ray&&!frog){
   both(s=>orb(ivory,.118*s,mouth,.873,.415,.318,.369))
   orb(bun?coral:navy,0,mouth+.107,1.039,.195,.135,.089)
   if(bun)both(s=>box(white,.057*s,mouth-.164,1.017,.097,.158,.043,0,0,s*.103))
  }
  if(!bot){
   const z=yak||drake?1.181:ray||frog?.967:1.067
   const y=yak||drake?mouth-.108:ray||frog?mouth-.093:mouth-.054
   const reach=(ray||frog)?.314:.145
   let px=-reach,py=y+(storm?-.062:.071)
   for(let j=-3;j<5;j++){
    const u=reach*j/4,v=y+(storm?-.062:.071)*(j*j/16)
    wire(px,py,z,u,v,z,.046,navy);px=u;py=v
   }
   if(bat||drake||storm&&!yak)both(s=>horn(ivory,s*reach*.711,y-.048,z+.004,.076,.146,.048,Math.PI))
  }
 })
 both(s=>{
  const x=(frog?.505:.413)*s,z=storm?1.092:bot?1.03:.959
  joint('eye'+s,'head',x,hi,z,()=>{
   if(bot){
    box(shade,0,0,0,.238,.322,.079)
    part('bu',storm?light:tint,0,.012,.056,.157,.276,.038)
    part('bu',ivory,.019,.077,.072,.108,.107,.036)
   }else{
    orb(navy,0,0,0,.271,.387,.134,0,0,-.039*s)
    if(storm)hot(flare,0,.002,.042,.214,.306,.087)
    else orb(frog?shade:tint,0,-.043,.036,.22,.268,.096)
    orb(navy,0,.038,.072,.181,.249,.077)
    hot(white,-.046,.103,.114,.095,.098,.05)
    hot(white,.056,-.019,.124,.037,.04,.023)
    if(!storm)both(j=>hot(ivory,.055*j,-.111,.091,.035,.045,.023))
   }
  })
  joint('ear'+s,'head',s*.697,.468,-.04,()=>{
   if(bug||drake){
    const a=bug?shade:light
    let x=0,y=0
    for(let j=0;j<5;j++){
     const u=s*.166*Math.sin(j*1.056)+s*.333,v=.132+j*.237
     wire(x,y,.041,u,v,.022,.251-j*.023,a)
     dot(a,u,v,.026,.281-j*.022)
     x=u;y=v
    }
    wire(s*.355,.458,.032,s*.726,.633,.02,.177,a)
    wire(s*.726,.633,.02,s*.727,.896,.02,.15,a)
    dot(a,s*.722,.892,.02,.178)
    if(bug)leaf(light,s*.742,1.031,.044,.283,.458,.183,0,0,-.391*s)
    else{
     orb(tint,s*.467,.051,.069,.647,.35,.362,0,0,s*.354)
     horn(ivory,x,1.214,.01,.213,.421,.206,0,0,.167*s)
    }
   }else if(yak){
    for(let j=0;j<15;j++){
     const a=j*.32-.447
     const r=.509-j*.018
     dot(j%3===2?shade:tint,s*(.434+r*Math.sin(a)),.424+r*Math.cos(a),.011*j,.387-j*.012)
    }
    orb(fur,s*.477,-.261,.018,.819,.377,.366,0,0,-.531*s)
    coin(honey,s*.755,-.459,.139,.204)
   }else if(bat||raccoon){
    if(bat){
     horn(fur,.16*s,.42,0,.885,1.644,.716,0,0,-.576*s)
     horn(blush,.226*s,.493,.24,.573,1.193,.329,0,0,-.576*s)
     dot(honey,.533*s,.959,.049,.11)
     wire(s*.436,0,.138,s*.583,-.241,.179,.056,shade)
     orb(coral,s*.583,-.343,.193,.264,.343,.268)
     for(const j of [-1,0,1])cir(light,s*.583,-.343+.12*j,.193,j?.208:.278,.038,j?.208:.278)
    }else{
     dot(shade,s*.041,.252,0,.896)
     dot(ivory,s*.066,.281,.16,.66)
     dot(blush,s*.122,.326,.24,.426)
    }
   }else if(bun){
    orb(fur,s*.434,.028,-.091,.75,1.613,.666,.082,0,.44*s)
    orb(blush,s*.462,.008,.049,.49,1.338,.493,.076,0,.46*s)
    dot(shade,s*.683,-.516,.037,.681)
    for(let j=0;j<4;j++)orb([light,tint,white,coral][j],s*(.48+.113*j),-.551+.102*(j%2),.343,.052,.136,.077,0,0,j*1.102)
   }else if(frog){
    dot(tint,.234*s,.113,-.27,.426)
    hot(bib,.312*s,.23,-.227,.099)
   }else if(bot){
    const x=.434*s
    wire(0,.04,0,x,.232,.117,.116,shade)
    wire(x,.232,.117,x,-.232,.122,.177,shade)
    for(let j=0;j<3;j++)cir([shade,bib,tint][j],x+s*j*.094,-.32,.09,.818-.142*j,.321-j*.039,.82-.144*j,0,0,1.571)
    wire(x,.148,.086,x+.042*s,.61,.074,.096,shade)
    hot(light,x+.043*s,.661,.074,.215)
   }else if(moth){
    for(let j=0;j<8;j++){
     const a=j*.339-.605,b=a-.339
     const x=s*(.117+.386*Math.sin(a)),y=.161+.649*Math.cos(a)
     if(j)wire(x,y,.021,s*(.117+.386*Math.sin(b)),.161+.649*Math.cos(b),.021,.078,shade)
     dot(shade,x,y,.021,.153)
    }
    orb(tint,.429*s,.974,.097,.361,.678,.393,0,0,-.728*s)
    star(s*.484,.975,.33,.144,light)
   }else if(ray){
    for(let j=0;j<3;j++)orb(j%2?bib:fur,s*(.234+.102*j),-.134-.11*j,.099,.628,.269,.189,0,0,.479*s)
   }
  })
 })
}

// Angles are measured from each part's own pivot. A shoulder sweeps before
// the tip of the tail drifts over. A caught gust rocks the bell later still.
function guardianPose({i,storm},seconds,calm=false,action='glide',impact=0,turn=0){
 const beat=[3.41,2.31,4.61,2.64,3.69,2.71,3.11,4.2,3.26,3.78][i]*(storm?1.18:1)
 const t=calm?0:seconds,s=Math.sin,c=Math.cos,flight=t*beat+i*.521
 const caught=calm?0:impact
 const dance=!calm&&['wave','dance','cheer','hug','walk','spin','twirl'].includes(action)
 const happy=+!!dance
 const flutter=calm?0:s(flight)
 const breath=calm?1:s(flight*.5)
 const blink=calm?1:Math.max(.08,Math.min(1,Math.abs(((seconds+i*.319)%3.83)-2.76)*13-.147))
 const cfg={
  breast:[.031*breath-.129*caught,.066*flutter,.039*breath+.069*happy*s(3*t+i),0,calm?0:.063*flutter+.096*caught],
  head:[-.071-.033*flutter+.079*caught,turn+(calm?0:.142*s(1.876*t+i)),(calm?.051:.044*breath+.067*s(t*2.54+i))*(storm?-.74:1)],
  bell:[calm?0:.209*s(flight-.63),0,.163*flutter-.361*caught],
  tail:[.09*breath,.172*flutter,.189*(calm?.046:c(flight*.749))]
 }
 for(const sign of [-1,1]){
  cfg['wing'+sign]=[-.14+flutter*.146,sign*(-.297+.221*breath),sign*(.025+(i===7?.156:.379)*flutter+.076*happy)]
  cfg['ear'+sign]=[calm?0:.086*s(flight-.541),sign*.034,sign*(.029+.066*breath+.036*flutter)+.063*happy]
  cfg['eye'+sign]=[0,sign*.084,0,0,0,blink]
  cfg['paw'+sign]=[-.23-.23*happy,-sign*.151,sign*(.029+.114*flutter+.147*(sign>0?1:-1)+.421*caught+(sign>0||action!=='wave'?happy*(1.067+.429*s(4.555*t)):0))]
  cfg['foot'+sign]=[.155*sign*flutter,.104*sign,sign*(.067+.183*breath)]
 }
 return cfg
}
function guardianRig(k,s){
 const root=new T.Group(),bones={}
 guardianArt(k,s,(id,parent,x,y,z,sculpt)=>{
  const pivot=new T.Group()
  ;(parent?bones[parent]:root).add(pivot)
  k.start();sculpt();pivot.add(k.finish(true))
  pivot.name=id
  pivot.origin=[x,y,z];pivot.position.set(x,y,z)
  bones[id]=pivot
 })
 root.bones=bones
 root.scale.setScalar(.87)
 root.position.y=.127
 return root
}
function flyGuardian(root,pose){
 for(const [name,bone] of Object.entries(root.bones)){
  const [x,y,z]=bone.origin
  const [rx,ry,rz,u=0,v=0,h=1]=pose[name]
  bone.position.set(x+u,y+v,z)
  bone.rotation.set(rx,ry,rz)
  bone.scale.y=h
 }
}
function guardianPixels(k,spirit,pose,rad){
 const parts=[]
 guardianArt(k,spirit,(id,parent,x,y,z,draw)=>parts.push({id,parent,x,y,z,draw}))
 const family=parent=>{
  for(const model of parts){
   if(model.parent!==parent)continue
   const [rx,ry,rz,u=0,v=0,h=1]=pose[model.id]
   k.at(model.x+u,model.y+v,model.z,()=>{
    if(h>.57)model.draw()
    else k.orb('#302643',0,0,.064,.231,.06,.082,0,0,model.x*.201)
    family(model.id)
   },rx,ry,rz)
  }
 }
 k.at(0,-.273,0,()=>family(null),0,rad,0,.864)
}
function guardianStamp(spirit,pose,rad=0,canvas=document.createElement('canvas')){
 if(!canvas.width||canvas.width!==144)canvas.width=canvas.height=144
 const pen=canvas.getContext('2d',{willReadFrequently:true})
 pen.clearRect(0,0,144,144)
 portPixels(pen,null,null,72,123,{guardian:spirit,pose:pose||guardianPose(spirit,0,true),rad})
 return canvas
}
function guardianPortrait(el,spirit,turn,action){
 const cv=guardianStamp(spirit,undefined,turn*Math.PI/2)
 cv.className='pixelOutfit';el.replaceChildren(cv)
 cv.setAttribute('aria-label',who(guardianBook[spirit.i]))
 cv.setAttribute('role','img')
 const start=performance.now()
 const animate=action!=='still'&&!S.calm
 let last=0
 function draw(t){
  if(!cv.isConnected||el.closest('dialog:not([open])'))return
  if(t-last>=71){
   last=t
   const time=(t-start)/1000
   const pose=guardianPose(spirit,time,false,action,spirit.kick,spirit.turn)
   guardianStamp(spirit,pose,turn*Math.PI/2+(action==='spin'?time*1.6:0),cv)
  }
  requestAnimationFrame(draw)
 }
 if(animate)requestAnimationFrame(draw)
}


function homecoming(spirit,time,motion,x,z){
 let target=S
 if(crew.on&&Math.hypot(x-crew.x,z-crew.z)<Math.hypot(x-S.x,z-S.z))target=crew
 const turn=S.calm?0:Math.max(-.36,Math.min(.36,(target.x-x)*.112))
 return guardianPose(spirit,time,S.calm||false,motion.wave>.08?'wave':'glide',motion.cheer||0,turn)
}
