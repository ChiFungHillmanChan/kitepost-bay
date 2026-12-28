// Two loops on a drifting gingham cloth. Read the two sundae flags
// from the bottom up and save the last cherry for Pudding.
const sundaeBook=(()=>{
 const rose='#ec4568',pale='#ffa7ad',purple='#9a54d4',dark='#4d3258',wood='#a45f36',jade='#229960',lime='#a5d646',cream='#fff5ce',white='#fffdfa',gold='#fcad26',mint='#88dbc4',red='#ef2c3d',choc='#804531'
 const duo=[-1,1],half=Math.PI/2,tau=Math.PI*2
 const colours=[pale,'#ffe577',mint]
 const flavour=[['Berry','草莓'],['Lemon','檸檬'],['Mint','薄荷']]
 function checker(k,u=0,n=8){
  const {box}=k
  const x=(u+.5-n*.5)*.552
  for(let j=0;j<6;j++)box((j+u)%2?rose:white,x,0,(j-2.5)*.552,.574,.065,.564)
  for(let s of duo)for(let j=-1;j<=1;j++)box(j?cream:gold,x+.164*j,.013,s*1.719,.103,.039,.323)
 }
 function cherry(k,x,y,z,r=1){
  k.at(x,y,z,()=>{
   k.orb(red,0,0,0,.448,.431,.456)
   k.orb(white,-.073,.087,.175,.112,.081,.074)
   k.wire(0,.081,0,.098,.414,0,.043,wood)
   k.leaf(jade,.191,.361,.04,.378,.146,.079,0,0,.413)
  },0,0,0,r)
 }
 function fruit(k,j){
  const {orb,wire,leaf}=k
  if(j===0){
   k.part('t',red,0,0,0,.614,.46,.489,Math.PI)
   orb(red,0,.164,0,.61,.278,.512)
   for(let u of duo)leaf(jade,.149*u,.278,0,.34,.157,.156,0,0,.286*u)
   for(let g=0;g<3;g++)orb(cream,(g-1)*.136,.043+.073*Math.cos(g*3),.212,.048,.082,.052)
  }else if(j===1){
   k.cir(gold,0,0,0,.692,.186,.691,half)
   k.cir(cream,0,0,.101,.555,.037,.55,half)
   k.cir('#ffdd4b',0,0,.147,.443,.059,.442,half)
   for(let i=0;i<6;i++)wire(0,0,.169,.27*Math.sin(tau*i/6),.26*Math.cos(tau*i/6),.176,.025,white)
  }else{
   for(let s of duo){
    leaf(jade,s*.116,.047,.035,.247,.543,.168,0,0,-s*.501)
    wire(0,-.263,0,s*.17,.16,.098,.036,lime)
   }
  }
 }
 function scoop(k,j){
  const {orb,at}=k
  orb(colours[j],0,0,0,1.041,.836,1.02)
  for(let i=0;i<8;i++)orb(colours[j],.393*Math.sin(i*tau/8),-.169,.39*Math.cos(i*tau/8),.32,.378,.314)
  at(0,.043,.511,()=>fruit(k,j),-.334,0,0,.651)
  for(let i=-1;i<=1;i++)k.box(white,.332*i,.294,.31-.051*i*i,.052,.114,.065,0,0,i*.525)
 }
 function bowl(k,c){
  const {cir,part}=k
  cir(dark,0,.073,0,1.097,.122,1.092)
  cir(gold,0,.128,0,1.011,.077,1.037)
  cir(c,0,.332,0,.334,.454,.312)
  part('t',c,0,.688,0,1.436,.485,1.443,Math.PI)
  cir(cream,0,.823,0,1.479,.121,1.48)
  cir(gold,0,.931,0,1.552,.109,1.542)
  foldArt.eyes(k,0,.659,.644,.81)
 }
 function dessert(k,middle,c){
  bowl(k,c)
  for(const [i,j] of [0,middle,c===rose?2:1].entries())k.at(0,1.193+.567*i,0,()=>scoop(k,j))
  cherry(k,0,2.832,0,.891)
 }
 function shade(k){
  k.cir(wood,0,1.301,0,.115,2.637,.123)
  k.part('p',purple,0,2.986,0,3.133,1.184,3.144)
  for(let j=0;j<12;j++){
   const a=j*tau/12
   k.orb(j%2?purple:'#e4abfa',1.217*Math.sin(a),2.452,1.211*Math.cos(a),.73,.53,.723)
   k.wire(.021,3.544,.019,1.238*Math.sin(a),2.559,1.243*Math.cos(a),.029,cream)
  }
  cherry(k,0,3.621,0,1.142)
 }
 function garden(k,lawn){
  const {at,orb,cir}=k
  if(lawn){
   cir(jade,0,.062,-.207,8.241,.104,5.043)
   cir(lime,0,.121,-.194,7.977,.071,4.897)
  }
  for(let j=0;j<9;j++){
   const x=(j-4)*1.103,z=-2.629+.277*Math.sin(j*1.28)
   orb(j%2?lime:jade,x,.396,z,1.879,1.006,1.341)
   for(let u of duo)at(x+u*.214,.669+u*.153,z+.444,()=>foldArt.bloom(k,0,0,0,.171,u>0?white:gold),-.423)
  }
  for(let u of duo)foldArt.pin(k,u*4.316,.059,.582,u<0?rose:purple,1.33)
 }
 function snag({add,joint}){
  const y=h=>1.316+h*.616
  for(let j=0;j<8;j++)add(k=>checker(k,j),f=>{
   const u=(j+.5)/8
   return [0,y(2)+.181*Math.sin(u*Math.PI)*f.waft,-.472,-.122,0,-.269]
  })
  for(const s of duo){
   add(k=>{
    k.wire(-s*.256,.02,.017,-s*.509,-.066*s,-.89,.166,rose)
    k.wire(-s*.399,.182,-.157,-s*.506,.268-.058*s,-.838,.104,cream)
    for(let j=0;j<10;j++){
     const a=j*tau/10
     k.orb(gold,.427*Math.sin(a),.391*Math.cos(a),0,.309,.281,.203)
    }
   },[2.384*s,y(s<0?3:1),.413,-.371])
   for(let j=0;j<5;j++)add(k=>{
    k.cir(j%2?mint:purple,0,.348,0,.199,.633,.219)
    k.cir(gold,0,.66,0,.327,.092,.328)
   },f=>j<=(s<0?f.left:f.right)&&[2.384*s,.459+j*.616,.688])
   add(k=>{
    k.cir(dark,0,.191,0,.694,.323,.673)
    k.cir(gold,0,.371,0,.581,.101,.596)
    for(let i=0;i<5;i++)k.orb(dark,.597*s,y(i),0,.091,.11,.111)
   },[2.384*s,0,.686])
   add(k=>{
    k.cir(wood,0,-.216,0,.094,.381,.103)
    k.orb(s<0?rose:jade,0,0,0,.436,.435,.402)
    foldArt.bloom(k,0,0,.189,.168,white)
   },f=>[2.384*s,y(s<0?f.a:f.b)+.137,.709,-.517])
  }
 }

 function build({add,joint}){
  for(const s of duo){
   const left=s<0
   const base=joint([1.316*s,.224,.836,-.134,0,0,1.169])
   add(k=>{
    bowl(k,left?rose:purple)
    k.at(0,1.19,0,()=>scoop(k,0))
    k.at(0,2.321,0,()=>scoop(k,left?2:1))
    cherry(k,0,2.827,0,.893)
    k.box(dark,0,1.758,.219,1.264,.57,.292)
   },null,base)
   for(let j=0;j<3;j++)add(k=>scoop(k,j),f=>(left?f.left:f.right)===j&&[0,1.757,0],base)
   add(k=>{
    k.cir(dark,0,1.618,0,.104,3.315,.119)
    k.orb(gold,0,3.195,0,.267,.294,.249)
    k.box(dark,0,1.955,.021,1.027,2.612,.14)
    k.box(white,0,1.954,.056,.912,2.497,.129)
    for(const [j,n] of [0,left?1:2,left?2:1].entries()){
     k.box(colours[n],0,1.208+j*.745,.128,.789,.671,.126)
     k.at(0,1.196+j*.75,.208,()=>fruit(k,n),0,0,0,.83)
    }
   },[s*2.741,.053,-1.267,-.249,-s*.141])
  }
 }
 function lunch({add,joint,cast}){
  add(k=>{
   for(let j=0;j<8;j++)k.at(0,.247,.325,()=>checker(k,j))
  })
  add(shade,f=>!f.right&&[-.214,.162,-1.656,0,f.waft*.04,0,1.02])
  for(const s of duo){
   add(k=>dessert(k,s<0?1:2,s<0?rose:purple),[1.063*s,.298,.71,-.164,0,0,.77])
   for(let i=0;i<3;i++)add(k=>foldArt.star(k,0,0,0,.269),f=>!!f.right&&[s*(1.101+.678*i),3.876-i*.354,-.436,-.374,0,.161*f.waft])
  }
  const extra=joint(f=>f.left===0&&[])
  cast(6,[4.316,.246,.582,0,-.381,0,.793],f=>({wave:f.end?.577:0}),extra)
  add(k=>{
   k.cir(wood,0,.13,0,.972,.168,.969)
   k.box(wood,0,.996,0,.107,1.811,.112)
   k.box(dark,0,1.653,0,1.552,1.121,.176)
   k.box(white,0,1.653,.113,1.453,.998,.117)
   k.at(0,1.653,.207,()=>fruit(k,0))
  },f=>f.left===1&&[4.316,.231,.582,-.236,-.204])
  for(const s of duo)add(k=>cherry(k,0,0,0),f=>f.left===1&&[s*.362,.568,1.531])
 }
 function scene(e,d){
  e.add(k=>garden(k,d.page!==0))
  e.cast(5,[-4.316,.228,.582,0,.371,0,.871],f=>({pitch:-.364,turn:.231,wave:f.pop,cheer:f.end?.517:0}))
  if(d.page===2)return lunch(e)
  e.add(k=>{
   if(d.page===1)for(let j=0;j<8;j++)k.at(0,.201,.149,()=>checker(k,j))
   k.at(4.316,.243,.582,()=>shade(k),.017,0,-.082,.743)
  })
  if(d.page===1)build(e)
  else snag(e)
 }
 function token(k,v){
  k.at(.011,0,0,()=>dessert(k,v%2?1:2,v%2?rose:purple),-.115,0,0,.587)
  if(v>2)foldArt.star(k,-.581,1.35,.13,.278)
  else k.at(-.542,.17,0,()=>shade(k),0,0,.14,.329)
 }
 return {en:'The flying picnic',zh:'會飛的野餐墊',sky:['#476eb5','#88e3fe','#ffffbe'],scene,token,
  pages:[
   {line:['Catch the two rings! Raise each pole until the flower fits inside its ring.','快接住野餐墊！升高兩枝竿，讓花朵剛好穿進金環。'],
    left:['Rose','紅花'],right:['Mint','綠花'],start:[0,3],target:[3,1],verb:['Catch','接住'],
    hint:['Raise the left up to four. Lower the right to two.','左邊升到第四格，右邊降到第二格。'],
    describe:()=>t('The left ring is one below the top. The other is one above the bottom.','左環比最高低一格，右環比最低高一格。'),
    drag:pt=>q=>{
     const v=(q.at(.71)-1.453)/.616
     return pt.x<0?[v,null]:[null,v]
    }},
   {line:['Match the middle scoop to the middle picture on each flag.','把每杯雪糕中間的味道，調到跟旁邊小旗中間的圖案一樣。'],
    left:['Left','左杯'],right:['Right','右杯'],start:[2,0],choices:[flavour,flavour],verb:['Scoop','加一球'],
    hint:['Put a lemon between berry and mint. Put mint between berry and lemon.','草莓和薄荷之間放檸檬。草莓和檸檬之間放薄荷。'],
    describe:()=>t('Left flag, berry, lemon, mint. Right flag, berry, mint, lemon.','左旗是草莓、檸檬、薄荷。右旗是草莓、薄荷、檸檬。'),target:[1,2]},
   {line:['That’s my blanket! Shall we share the first scoops or open the café?','是我的野餐墊！先和朋友分享，還是開門招呼客人？'],
    night:['#292760','#5e478f','#ff9f9c'],
    hint:['Pick a guest and the time of your picnic.','選擇賓客和野餐時間。'],
    left:['Table','客人'],right:['Time','時間'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Momo','毛毛'],['Café','開店']],[['Lunch','午餐'],['Stars','星夜']]]}
  ],
  endings:[
   ['Momo shared the first scoops. We saved the cherries until the very end.','毛毛和我分享頭兩球雪糕，車厘子留到最後才吃。'],
   ['We opened a picnic café. The only rule was to save a cherry for a friend.','我們開了一間野餐茶座。只有一條規矩，要留一粒車厘子給朋友。'],
   ['Momo counted six stars. I was too busy counting cherries.','毛毛數到六顆星星。我呢，光顧着數車厘子！'],
   ['The last two customers stayed to watch the stars. They helped us fold the blanket.','最後兩位客人留下來看星星，還幫我們摺好野餐墊。']
  ]}
})()
