// Ripple knows how to make a safe way out of the nursery pool. Mix
// pigments for the green beacon, then line up three pairs of tidal gates.
const tideBook=(()=>{
 const pair=[-1,1],tau=Math.PI*2,half=Math.PI*.5
 const ink='#242b59',navy='#1c4971',deep='#07888e',mint='#86d559',green='#2ab570',light='#eaff9e',sun='#ffbd2b',sand='#ffe48b',white='#fffde5',rose='#f35b7b',sky='#71eaff',blue='#3879de'
 const colours=[rose,blue,sun,'#f68b47',deep,'#9449c8']
 const shells=['#f78194','#ffa923','#6bd9f2']
 const matches=[[2,1],[0,2],[1,0]],row=j=>(1-j)*1.459
 const mixes=[[0,5,3],[5,1,4],[3,4,2]]
 function tag(k,j,x,y,z,r){
  k.at(x,y,z,()=>{
   if(j===0)k.cir(white,0,0,0,.721,.087,.729)
   if(j===1)k.at(0,0,0,()=>foldArt.star(k,0,0,0,.548,white),-half)
   if(j===2)k.box(white,0,0,0,.62,.117,.62,0,.785)
  },0,0,0,r)
 }
 function baby(k,i){
  const {orb,part,at}=k
  orb(sand,0,.176,0,.95,.497,1.093)
  orb(deep,0,.282,-.059,.957,.621,1.144)
  orb(shells[i],0,.415,-.058,.946,.545,1.131)
  for(let j=0;j<7;j++)orb(white,.428*Math.sin(j*tau/7),.413,-.032+.526*Math.cos(j*tau/7),.078,.083,.087)
  k.cir(navy,0,.695,-.046,.579,.046,.554)
  tag(k,i,0,.738,-.046,.547)
  orb(mint,0,.437,.665,.813,.719,.781)
  for(const u of pair){
   orb(ink,.249*u,.54,.893,.131,.156,.139)
   orb(white,.249*u-.022,.571,.959,.065,.053,.047)
   orb(rose,.293*u,.427,.919,.093,.042,.087)
   orb(deep,.075*u,.616,.984,.058,.047,.041)
   k.wire(0,.417,1.052,.106*u,.444,1.03,.034,ink)
  }
  part('p',green,0,.168,-.534,.161,.584,.164,-half)
 }
 function turtle({joint,add},id,pose,parent){
  const swimming=joint(pose,parent)
  add(k=>baby(k,id),null,swimming)
  for(const s of pair)for(const u of pair)add(k=>{
   k.leaf(u>0?green:mint,.182*s,0,.079*u,.711,.256,.383,0,s*u*.51)
   k.orb(light,.307*s,.079,.023*u,.161,.063,.167)
  },f=>{
   const cycle=f.calm?.309:Math.sin(f.t*6.1+s*.211+u*.8+id*2.217)
   return [.409*s,.183,u*.346,0,.42*s*cycle,.316*s*cycle,u>0?1:.756]
  },swimming)
 }
 function water(k){
  const {box,orb,at,wire}=k
  k.cir(navy,0,.054,-.317,10.336,.092,5.226)
  k.cir(blue,0,.119,-.317,10.156,.094,5.061)
  k.cir(sky,0,.186,-.317,9.843,.066,4.718)
  for(const s of pair){
   foldArt.pin(k,4.42*s,.148,.784,green,1.173)
   for(let j=0;j<4;j++){
    const x=s*(3.256+.509*j),z=-2.064+.173*Math.cos(j*4.272),h=.868+.633*(j%2)
    orb(j%2?rose:navy,x,.129,z,.677,.427,.713)
    const c=j%2?rose:deep
    for(let u of pair){
     wire(x,.162,z,x+u*.12,.621*h,z,.147,c)
     wire(x+u*.12,.622*h,z,x+u*.36,1.043*h,z,.136,c)
     for(let a of pair){
      const X=x+u*.367+a*.179,Y=1.277*h
      wire(x+u*.36,h,z,X,Y,z,.112,c)
      orb(c,X,Y,z,.151,.178,.161)
     }
    }
   }
  }
  for(let j=0;j<14;j++){
   const x=4.713*Math.sin(j*tau/14),z=-.197+2.115*Math.cos(j*tau/14)
   orb(white,x,.228,z,.466,.023,.082)
   orb(white,x+.212,.239,z+.126,.212,.023,.063)
  }
 }
 function dyeBoard(e){
  const {add}=e
  for(const s of pair){
   const p=s>0?1:0
   add(k=>{
    k.cir(ink,s*1.683,.512,1.139,.947,.739,.967)
    k.cir(sand,s*1.683,.799,1.139,1.093,.357,1.086)
    k.wire(s*1.683,1.263,1.125,0,2.115,.19,.219,navy)
   })
   for(let j=0;j<3;j++)add(k=>{
    k.orb(colours[j],0,.437,0,.861,1.103,.898)
    k.cir(colours[j],0,.941,0,.638,.201,.641)
    k.cir(ink,0,1.016,0,.524,.262,.51)
    k.cir(sun,0,1.116,0,.544,.138,.514)
    k.at(0,.447,.456,()=>tag(k,j,0,0,0,.523),1.282)
   },f=>(p?f.right:f.left)===j&&[1.68*s,.887+.064*f.pop,1.137])
  }
  add(k=>{
   k.cir(deep,0,1.311,0,.674,2.086,.698)
   k.cir(white,0,1.331,0,.721,.398,.747)
   k.cir(navy,0,2.787,0,2.367,.374,2.395,-half)
   k.cir(sand,0,2.787,.144,2.214,.208,2.217,-half)
   for(let j=0;j<14;j++){
    const a=tau*j/14
    k.orb(white,1.137*Math.sin(a),2.8+1.127*Math.cos(a),.173,.115,.119,.118)
   }
   k.part('p',rose,0,3.994,-.114,2.197,.853,1.611)
   k.orb(sun,0,4.467,-.117,.315,.337,.281)
  })
  for(let j=0;j<6;j++)add(k=>{
   k.orb(j===4?green:colours[j],0,0,0,2.037,1.989,.812)
   foldArt.eyes(k,0,.032,.391,1.414)
   if(j===4)for(let u of pair){
    for(let x=0;x<3;x++)k.part('o',light,1.521*u,.562*(x-1),.053,.538,.189,.09,0,0,u*(x-1)*.361)
   }
  },f=>mixes[f.left][f.right]===j&&[0,2.786,.231,-.39,0,.064*f.waft])
  turtle(e,1,f=>[4.42,.377,.781,-.213,-.546,.054*f.waft,1.305])
 }

 function gates(e){
  const {add,joint,bar}=e
  const sea=joint([.625,1.487,0,.491])
  add(k=>{
   k.box(ink,0,0,0,7.958,.152,4.6)
   for(let j=0;j<3;j++){
    k.box(j%2?'#6be2ff':'#60ccef',0,.112,row(j),7.813,.084,1.421)
    for(let i=0;i<7;i++)k.orb(white,.783*(i-3),.164,row(j)+.418+.087*Math.cos(2.872*i),.363,.036,.044)
    const x=3.205,z=row(matches[j][1])
    k.cir(deep,x,.173,z,1.223,.049,1.216)
    k.cir(shells[j],x,.206,z,1.16,.064,1.152)
    k.cir(navy,x,.257,z,.877,.059,.867)
    tag(k,j,x,.324,z,.753)
   }
  },null,sea)
  for(const s of pair)for(let j=0;j<3;j++){
   const x=1.476*s,z=row(j)
   add(k=>{
    k.box(rose,x,.414,z,.469,.527,1.227)
    for(let i=-1;i<2;i++)k.box(white,x,.679,z+i*.354,.399,.047,.121,0,.35)
   },f=>(s<0?f.left:f.right)!==j&&[],sea)
   add(k=>{
    k.box(deep,x,.228,z,.562,.083,1.283)
    for(const u of pair)k.wire(x-.194,.282,z+u*.227,x+.156,.282,z,.106,white)
   },f=>(s<0?f.left:f.right)===j&&[],sea)
  }
  add(k=>k.box(white,0,0,0,1,1,1),f=>bar([-1.292,.252,row(f.a)],[1.294,.252,row(f.b)],.125,.145),sea)
  for(let j=0;j<3;j++){
   const [start,finish]=matches[j]
   add(k=>{
    k.cir(sun,0,.046,0,1.328,.045,1.33)
    for(let i=0;i<7;i++)k.orb(white,.539*Math.sin(i*tau/7),.091,.527*Math.cos(i*tau/7),.146,.075,.138)
    k.part('p',ink,-.466,.236,-.631,.376,.371,.192,1.57,0,-.582)
   },f=>f.beat===j&&[-3.066,.167,row(start)],sea)
   turtle(e,j,f=>{
    const v=f.beat<=j?0:f.beat>j+1?1:f.progress
    const u=v*v*(3-2*v)
    const y=.268+.076*Math.sin(v*Math.PI)
    const bend=Math.max(0,Math.min(1,(u-.25)*2))
    const heading=half-.47*(start-finish)*Math.sin(Math.PI*bend)
    return [-3.065+u*6.147,y,row(start)+(start-finish)*1.459*bend,-.061,heading,0,.772]
   },sea)
   add(k=>{
    k.orb(shells[j],0,0,0,.74,.726,.167)
    k.at(0,0,.14,()=>tag(k,j,0,0,0,.627),half)
   },f=>f.beat===j&&[-3.611,2.796,-1.741,-.33])
  }
 }
 function freedom(e){
  const {add}=e
  for(let j=0;j<3;j++){
   turtle(e,j,f=>{
    const p=j*tau/3+f.t*.76,x=f.left?.296+1.934*Math.cos(p):.721+(j-1)*1.872
    const z=f.left?-.096+1.393*Math.sin(p):.495+.668*Math.sin(p*1.26)
    const face=f.left?Math.atan2(-1.934*Math.sin(p),1.393*Math.cos(p)):.33*Math.cos(p)
    return [x,.273+.071*Math.sin(f.t*3.12+j*2.129),z,-.296,face,0,1.247]
   })
   for(let h=0;h<3;h++)add(k=>k.orb(white,0,0,0,.111,.131,.134),f=>{
    const v=(h*.289+f.t*.667)%1
    return [j*1.871-1.146+.119*Math.cos(j+v*5.213),.393+v,-.716,-.326,0,0,1.32-v]
   })
  }
  for(let j=0;j<2;j++)add(k=>{
   if(j){
    k.orb('#ffea91',0,0,0,1.343,1.32,.431)
    for(let h=0;h<9;h++)foldArt.star(k,-.724*h-.956,-.248+.255*Math.sin(h*3.73),0,h%2?.267:.171,h%2?white:sun)
   }else{
    k.orb(sun,0,0,0,1.053,1.064,.301)
    for(let h=0;h<10;h++)k.part('o',sand,.744*Math.sin(h*tau/10),.744*Math.cos(h*tau/10),0,.259,.471,.113,0,0,-h*tau/10)
    for(let h=0;h<3;h++)k.at(-1.998-h*2.167,.22*Math.cos(h*3.29),0,()=>foldArt.cloud(k,white,h===1),0,0,0,.819)
   }
  },f=>f.right===j&&[3.674,2.986+.137*f.waft,-1.393,-.297])
 }
 function scene(e,d){
  e.add(water)
  e.cast(3,[-4.42,.324,.784,0,.172,0,.811],f=>({wave:f.end?.916:f.pop,turn:.136,pitch:-.366}))
  if(!d.page)dyeBoard(e)
  else if(d.page===1)gates(e)
  else freedom(e)
 }
 function token(k,v){
  k.at(0,.17,0,()=>baby(k,1),-.396,v%2?-.288:.338,0,1.091)
  for(let u of pair)k.leaf(green,u*.513,.213,0,.592,.223,.394,0,.367*u)
  if(v>2)foldArt.star(k,.568,1.117,0,.312)
  else foldArt.bloom(k,-.527,1.045,0,.316)
 }
 const names=[['Rose','紅'],['Blue','藍'],['Yellow','黃']]
 const mark=j=>t(['circle','star','diamond'][j],['圓形','星形','菱形'][j])
 const loc=j=>t(['bottom','middle','top'][j],['下','中','上'][j])
 const message=j=>j===3?t('Three safe crossings!','三隻小海龜都過河了！'):t('Open both gates for the '+mark(j)+' turtle. Find the matching pool.','替'+mark(j)+'背甲的小龜打開兩道閘，游到相同記號的水池。')
 return {en:'Three little wakes',zh:'小龜排隊去看海',sky:['#184b88','#4bd7e9','#ffd675'],scene,token,
  pages:[
   {line:['Ripple needs a green signal. Mix two paint colours for the lantern.','漣漣要亮綠燈。選兩種顏料，調出綠色塗在燈罩上。'],
    left:['Paint A','顏料一'],right:['Paint B','顏料二'],start:[0,0],choices:[names,names],verb:['Light up','亮燈'],
    hint:['Try pairing the colour of the sea with the colour of a lemon.','試試把海水的顏色和檸檬的顏色混在一起。'],
    solve:([a,b])=>mixes[a][b]===4,
    describe:([a,b])=>t(['Red','Blue','Yellow','Orange','Green','Violet'][mixes[a][b]],['紅色','藍色','黃色','橙色','綠色','紫色'][mixes[a][b]]),
    explain:v=>t('That made ','調出了')+tideBook.pages[0].describe(v)+t('. Try for green.','，試試調出綠色。')},
   {line:['Open both gates for the matching pools.','移動兩道閘，游到相同記號的水池。'],
    hint:['Start at the golden ring. End at the matching mark.','從金圈開始，游到同樣的記號。'],
    clue:j=>j===3?message(j):t('Left ','左閘')+loc(matches[j][0])+t(', right ','，右閘')+loc(matches[j][1]),
    describe:(v,j)=>j===3?message(j):t('The '+mark(j)+' swimmer starts at the '+loc(matches[j][0])+'. Its pool is at the '+loc(matches[j][1])+'.',mark(j)+'小龜在'+loc(matches[j][0])+'層，牠的水池在'+loc(matches[j][1])+'層。'),
    left:['In','入口'],right:['Out','出口'],start:[0,0],verb:['Swim','游過去'],rounds:3,
    drag:pt=>q=>{
     const gate=1+(q.y-1.63)/1.40
     return pt.x<.625?[gate,null]:[null,gate]
    },
    choices:[0,1].map(()=>[['Low','下層'],['Mid','中層'],['High','上層']]),
    solve:([a,b],j)=>j===3||matches[j][0]===a&&matches[j][1]===b,
    update:(v,j)=>message(j),
    explain:([a,b],j)=>a!==matches[j][0]?t('Move the entrance to the golden circle.','把入口移到金圈小龜的那一層。'):t('The entrance is right. Look at the '+mark(j)+' pool.','入口對了！看看'+mark(j)+'水池的位置。')},
   {line:['They’ve reached the sea. Which wave will we remember?','小海龜都來到大海了！我們想記着哪一朵浪花？'],
    night:['#262052','#394080','#5a8bcb'],
    hint:['Pick a swim and a time of day.','選一個隊形，再選你喜歡的天空。'],
    left:['Swim','隊形'],right:['Sky','天空'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Line','並排'],['Ring','繞圈']],[['Sun','白天'],['Moon','夜晚']]]}
  ],
  endings:[
   ['The little flippers left three lines in the sun. We put our toes in the water.','三對小鰭在陽光下畫了三條線。我們也把腳趾伸進水裏。'],
   ['We watched them make a little whirlpool. One bubble landed on my cheek.','小龜們繞出一個小漩渦。一個泡泡落在我的臉頰上。'],
   ['Their shells caught three little moons. I counted a fourth in the sky.','小龜的背上有三個小月亮。抬頭一看，天上還有第四個。'],
   ['Round and round they swam. It looked like someone had drawn a bracelet around the moon.','牠們游呀游，像是給月亮畫了一隻手鐲。']
  ]}
})()
