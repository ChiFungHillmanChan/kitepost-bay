// Nine cases use the original case IDs, salaries, unlocks and partial moves.
// The counter, case folder, reward and live town share the same record.
const dutyBook=(()=>{
 const cases=[['P1','P2','P3'],['A1','A2','A3'],['D01','D02','D03']]
 const stamps=['⭐','🐦','🌸','🦋']
 const record=o=>o&&typeof o==='object'&&!Array.isArray(o)
 function valid(j,num){
  if(j===undefined||j===null)return true
  if(!record(j))return false
  const known=cases.flat()
  if(j.wins!==undefined&&(!record(j.wins)||!Object.entries(j.wins).every(([id,n])=>known.includes(id)&&(n===true||num(n,Number.MAX_SAFE_INTEGER)))))return false
  const markArray=m=>Array.isArray(m)&&m.length<=3&&m.every(v=>Array.isArray(v)&&v.length===2&&num(v[0],14)&&stamps.includes(v[1]))&&new Set(m.map(v=>v[0])).size===m.length
  if(j.mural!==undefined&&!markArray(j.mural))return false
  if(j.corners!==undefined&&(!Array.isArray(j.corners)||j.corners.length!==2||j.corners[0]===j.corners[1]||!j.corners.every(i=>num(i,3))))return false
  if(j.partial===undefined)return true
  return record(j.partial)&&Object.entries(j.partial).every(([id,p])=>{
   if(!known.includes(id)||!record(p))return false
   const {stage:n,seq:a,marks=[]}=p
   const prefix=xs=>a.length<=xs.length&&a.every((x,i)=>x===xs[i])
   if(!num(n,5)||!Array.isArray(a)||!markArray(marks)||id!=='A3'&&marks.length||p.turned!==undefined&&typeof p.turned!=='boolean')return false
   if(id==='P1')return n<=1&&a.length<=n&&a.every(i=>num(i,1))
   if(id==='P2')return !n&&a.every((v,i)=>{
    const from=i?a[i-1]:12
    return num(v,15)&&![8,10,6].includes(v)&&Math.abs(v%4-from%4)+Math.abs((v>>2)-(from>>2))===1
   })
   if(id==='P3')return n<=2&&prefix([0,1,2])&&(!n||a.length===3)
   if(id==='A1')return prefix([11,16,3])&&n===a.length&&n<=2
   if(id==='A2')return n<=3&&a.length<=1&&(!a.length||n===3&&num(a[0],3))
   if(id==='A3')return prefix([0,1,2])&&n<=3&&(a.length===3||!marks.length)
   if(id==='D01')return !a.length
   if(id==='D02')return n<=2&&!a.length
   return n===a.length&&prefix([2,0,1])
  })
 }
 const prefix=i=>t(['Lost property','Harbour studio','Toy clinic'][i],['失物處','海港畫室','玩具診所'][i])
 const captions=[
  ['Pip got the satchel with both diamond patches.','小白取回有兩個菱形補丁的書包。'],
  ['The parade can cross past the checkpoint.','巡遊隊經過檢查站，安全過路了。'],
  ['The red ribbon is back with its owner.','紅絲帶已交回物主手上。'],
  ['Both sides of the window match.','花窗兩邊的圖案對稱了。'],
  ['The pale cup points the way to the bakery.','淺色杯子在黃昏為麵包店指路。'],
  ['Your mural is on the easel at the job centre.','你的壁畫掛上了職業中心的畫架。'],
  ['Teddy chose a quiet visit and had time to pause.','小熊可以靜靜地休息，準備好了才繼續。'],
  ['All three picture strips match. The toy scanner is ready.','三張圖卡都配對了。玩具掃描器可以開工了。'],
  ['All three visitors got what they asked for.','三位小客人都收到想要的物品了。']
 ]
 const message=id=>t(...captions[cases.flat().indexOf(id)])
 const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const svg=(w,h,body,alt='',cls='')=>'<svg class="'+cls+'" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" '+(alt?'role="img" aria-label="'+alt+'"':'aria-hidden="true"')+' fill="none" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
 const draw=(d,color='none',edge=ink,weight=2.6)=>'<path fill="'+color+'" stroke="'+edge+'" stroke-width="'+weight+'" d="'+d+'"/>'
 const ball=(x,y,r,c,line=ink,w=2.6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+w+'"/>'
 const oval=(x,y,w,h,c,line=ink,r=2.6)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+r+'"/>'
 const rect=(x,y,w,h,c,r=5,line=ink,edge=2.6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+edge+'"/>'
 const place=(x,y,layer,s=1,rotation=0)=>'<g transform="translate('+x+' '+y+') rotate('+rotation+') scale('+s+')">'+layer+'</g>'
 const image=(x,y,body)=>body.replace('<svg','<svg x="'+x+'" y="'+y+'"')
 const ink='#583b44',coffee='#9f5636',wood='#d68543',mint='#72d8bc',teal='#197376',sky='#97dcf1',sea='#369ec1',navy='#2c537f'
 const white='#fffef3',gold='#ffc94e',yellow='#ffea99',cream='#fff1cb',pink='#ff9a9f',red='#eb5a46',grass='#95c85b',plum='#9058ac'
 const star=(x,y,r,c=gold)=>place(x,y,draw('M0 -14 4 -5 14 -4 7 3 9 13 0 8 -9 13 -7 3 -14 -4 -4 -5Z',c),r/14)
 const bow=(x,y,s=1)=>place(x,y,draw('M-4 1 -13 17 -6 15 -2 18 0 4 4 17 9 13 15 15 4 0',red)+draw('M0 0Q-22 -20 -17 1Q-17 14 0 3Q22 13 17 -4Q15 -14 0 0',red)+ball(0,1,5,gold),s,-14)
 const cloud=(x,y,s)=>place(x,y,draw('M-27 6Q-38 6 -36 -2Q-34 -9 -24 -7Q-16 -23 -5 -12Q9 -31 18 -7Q36 -12 33 4Q30 10 -27 6',white,'none'),s)
 const heart=(x,y,s,c=red)=>place(x,y,draw('M0 16Q-23 2 -14 -10Q-7 -18 0 -10Q9 -18 16 -10Q22 1 0 16Z',c),s)
 function crest(i,dark=false){
  const c=[navy,plum,teal][i]
  const tool=i===0?ball(42,41,21,cream)+draw('M42 22 51 46 42 40 33 46Z',red)+draw('M42 60 33 36 42 42 51 36Z',sea)+ball(42,41,3,gold):
   i===1?draw('M22 47Q13 27 41 20Q65 15 66 40Q65 47 54 44Q45 44 48 56Q26 67 22 47',cream)+ball(32,33,5,sea)+ball(47,29,5,red)+ball(32,47,5,mint)+ball(56,36,4,gold):
   rect(21,28,42,30,white,8)+draw('M33 28V22Q33 20 36 20H48Q52 20 52 22V28','none',ink,4)+heart(42,43,.72)
  return svg(84,90,draw('M25 51 15 83 32 78 39 87 47 58M55 51 68 83 51 78 45 87 38 58',c)+ball(42,40,34,dark?gold:cream)+ball(42,40,28,c,wood)+tool+(dark?star(67,14,10,yellow):''),'','dutyCrest')
 }
 function progress(role,rank,total=3){
  const labels=total===3?t(['Cap','2 cases','Case stamp'],['帽子','兩宗個案','個案印章']):[1,2,3,4,t('Case stamp','個案印章')]
  return '<div class="dutyMeter">'+crest(role,rank===total)+'<div><strong>'+prefix(role)+' · '+rank+'/'+total+'</strong>'+
   '<div class="dutyRanks">'+labels.map((v,i)=>'<span class="'+(i<rank?'won':'')+'">'+(i<rank?'✓ ':'')+v+'</span>').join('')+'</div></div></div>'
 }
 function city(x,y,s=1){
  return place(x,y,row(13,i=>rect(i*29,0,27,22+(i%3)*7,[red,navy,teal,gold][i%4],1,'none').replace('y="0"','y="-'+(22+i%3*7)+'"')+
   row(2,j=>rect(i*29+5+10*j,-19,6,9,cream,1,'none'))),s)
 }
 function signal(index){
  const c=[sea,grass,gold][index]
  return index===0?ball(16,16,12,c)+ball(11,11,3,cream,'none'):
   index===1?draw('M5 24Q-6 6 27 3Q31 29 5 24',c)+draw('M5 27Q14 16 20 13','none',teal):star(16,16,14)
 }
 function pane(index){
  return svg(32,32,signal(index),t(['Blue pearl','Leaf','Star'][index],['藍珍珠','葉子','星星'][index]),'casePane')
 }
 const clueNames=()=>t(['Sail','Two patches','Anchor'],['帆船','兩個補丁','船錨'])
 function evidence(seq){
  const clues=[draw('M9 35H59L51 49H17Z',red)+draw('M32 32V5L55 31ZM11 30 28 10V30Z',cream),
   draw('M4 26 18 9 32 26 18 43Z',mint)+draw('M32 26 46 9 60 26 46 43Z',gold)]
  return '<div class="evidenceFile">'+[0,1].map(i=>'<div class="'+(seq.includes(i)?'signed':'')+'">'+
    svg(64,54,clues[i])+'<span>'+(seq.includes(i)?'✓ ':'')+clueNames()[i]+'</span></div>').join('')+'</div>'
 }
 function bagScene(seq){
  return '<div class="bagExam">'+window.art('caseB',145)+evidence(seq)+'</div>'
 }
 function crossing(v,trail,avoid){
  const here=v===trail.at(-1),over=trail.includes(v)
  let content=rect(0,0,64,58,avoid?'#82ba98':over?'#aadaba':'#ffdf98',9,'none')
  if(v===5||v===3)for(let i=0;i<5;i++)content+=rect(6+11*i,1,6,56,'#fff2cc',1,'none')
  if(here)content+=image(14,6,portrait('Player',36))
  else if(avoid)content+=draw('M18 43 28 16H36L46 43Z','#f27946')+draw('M23 31H41','none',white,7)+rect(13,41,38,7,red,3)
  else if(v===5)content+=star(32,21,14,over?mint:gold)
  else if(v===3)content+=draw('M22 38V7H47L41 15 47 24H22',red)
  else if(over)content+=draw('M20 21 30 31 45 11','none',teal,6)
  else content+=draw('M16 25H25M39 25H48','none',white,4)
  const meaning=here?t('You','你'):avoid?t('Road closed','封路'):v===3?t('Finish','終點'):v===5?t('Star checkpoint','星星檢查站'):over?t('Visited','已走過'):t('Road','道路')
  return svg(64,58,content,meaning,'roadTile')
 }
 function directions(trail){
  const start=trail.at(-1),via=trail.includes(5)
  const pending=[{cell:start,path:[start],through:via}],seen=new Set()
  for(let j=0;j<pending.length;j++){
   const {cell,path,through}=pending[j]
   const k=cell+(through?16:0)
   if(seen.has(k))continue
   seen.add(k)
   if(cell===3&&through)return path
   for(const v of [cell+1,cell-4,cell-1,cell+4]){
    if(v<0||v>15||[8,10,6].includes(v)||Math.abs(v%4-cell%4)>1)continue
    pending.push({cell:v,path:path.concat(v),through:through||v===5})
   }
  }
  return []
 }
 function windPhoto(i){
  const wind=draw('M4 23H68Q80 23 78 15Q76 6 68 13M23 30H98Q113 30 106 41Q101 48 95 38','none',white,4)
  const tree=rect(21,49,11,38,coffee,3)+ball(18,53,13,grass)+ball(34,50,15,grass)+ball(25,37,14,grass)
  const sign=rect(73,44,7,40,wood)+draw('M52 34H87L103 45 87 57H52Z',teal)+draw('M59 45H85M78 38 86 45 78 51','none',white,3)
  return svg(112,92,rect(1,1,110,90,sky,8)+cloud(33,22,.65)+rect(2,72,108,18,'#99c976',5,'none')+
   (i===0?tree:i===1?tree+wind:wind+sign)+bow(...[[36,62,.84],[64,17,.73],[87,43,.69]][i]),
   t(['A ribbon tied to the tree','A gust lifts the ribbon into the sky','The ribbon catches on the sign'][i],
    ['樹上綁着一條絲帶','風吹起絲帶','絲帶掛在路牌上'][i]),'windPhoto')
 }
 function snapshots(seq){
  return '<div class="snapshots">'+row(3,i=>'<span>'+(i<seq.length?windPhoto(seq[i])+'<small>'+['09:04','09:07','09:10'][seq[i]]+'</small>':i+1)+'</span>')+'</div>'
 }
 function sign(layers,corners){
  const dusk=layers>0
  const base=rect(1,1,350,161,'#876496',14,'none')+ball(45,34,22,cream,'none')+cloud(51,55,.64)+city(0,143)+
   rect(1,140,350,20,'#385782',6,'none')+rect(82,83,13,78,wood,3)+rect(257,83,13,78,wood,3)
  const board=rect(57,23,238,108,coffee,13)+rect(64,30,224,94,dusk?'#203a59':'#f1ce9b',11,wood)
  const paint=layers>=2?image(126,43,window.art('cupCream',70)):draw('M163 65Q176 44 188 65Q192 72 176 81V86M176 97V99','none',dusk?cream:coffee,6)
  const arrow=layers>=3?draw('M211 77H253L238 62M253 77L238 91','none',yellow,8):''
  const marks=corners.map(i=>star(i%2?274:78,i<2?46:109,11)).join('')
  const description=(dusk?t('Navy sign','深藍色招牌'):t('Blank sign','空白招牌'))+
   (layers>=2?t(' · cream cup',' · 奶白杯'):'')+(layers>=3?t(' · arrow pointing right',' · 箭頭向右'):'')
  return svg(352,162,base+board+paint+arrow+marks,description,'caseSign')
 }
 const stampNames=()=>t(['Star','Bird','Flower','Butterfly'],['星星','小鳥','花朵','蝴蝶'])
 function stamp(v){
  const i=stamps.indexOf(v)
  if(i<0)return ''
  const bird=draw('M4 18Q10 14 18 20Q16 11 29 7Q28 17 17 25Z',white)+draw('M15 22 27 24','none',gold,3)
  const flower=row(5,j=>place(16,16,oval(0,-7,5,8,pink,ink,1.4),1,72*j))+ball(16,16,4,gold)
  const butterfly=draw('M16 14Q4 -4 3 11Q1 18 10 18Q2 29 14 26L16 22L18 26Q30 29 22 18Q31 18 29 11Q28 -4 16 14',plum)+draw('M16 13V23M12 9 16 13 20 9','none',ink,2.3)+ball(8,12,3,gold,'none')+ball(24,12,3,gold,'none')
  return svg(32,32,[star(16,16,14),bird,flower,butterfly][i],stampNames()[i],'inkPrint')
 }
 function mural(n,marks,edit,button){
  const harbor=rect(0,0,380,185,sky,1,'none')+ball(55,33,20,'#ffe28e','none')+cloud(113,35,.84)+cloud(309,20,1.25)+
   draw('M0 116Q47 75 112 103Q177 58 247 95Q297 54 380 98V138H0Z','#60ab8a','none')+city(45,117,.836)+
   rect(0,117,380,68,sea,0,'none')+row(13,i=>place(21+28*i,129+i%4*14,draw('M0 0h18','none',sky,3)))
  const boat=draw('M119 112H242L216 138H142Z',red)+draw('M140 125H222','none',cream,5)+draw('M179 112V20','none',coffee,5)+
   draw('M187 31Q240 76 241 104H187Z',white)+draw('M171 49V104H128Z',gold)+draw('M180 19H221L211 28 221 37H180Z',mint)
  const reeds=row(2,s=>place(s?380:0,0,row(11,i=>place(s?-10-i*7:i*7+10,193,
   draw('M0 0Q-13 -39 0 -51Q9 -36 0 0','#65b679',teal,2)+
   (i%3?'' :draw('M0 0L5 -65','none',teal,3)+oval(5,-62,4,12,gold,coffee,2)),.52+(i%5)*.162,(i*28)%70-31))))
  const canvas=svg(380,185,(n?harbor:'')+(n>=2?boat:'')+(n>=3?reeds:''),
   t(['Blank canvas','Sky and harbour','A sailing boat in front of the harbour','A sailing boat framed by reeds'][n],['空白畫布','天空和海港','港前的帆船','水草環繞的帆船'][n]))
  const tools=row(15,i=>{
   const v=marks.find(m=>m[0]===i)?.[1]
   if(!edit)return '<span>'+stamp(v)+'</span>'
   const pos=t('Row ','第 ')+(Math.floor(i/5)+1)+t(' column ',' 行，第 ')+(i%5+1)+t('',' 格')
   return button('m'+i,stamp(v)||'<i aria-hidden="true">＋</i>',v?'inked':'').replace('<button','<button aria-label="'+pos+(v?' · '+stampNames()[stamps.indexOf(v)]:'')+'"')
  })
  return '<div class="harborFrame">'+canvas+'<div class="stampWork">'+tools+'</div></div>'
 }
 function bear(step){
  const eyes=step===3||step>4
  const old=ball(0,5,73,white,teal,4)+rect(-60,36,120,54,sea,27)+rect(-26,58,52,25,cream,11)+bow(1,49,.87)
  const ear=ball(0,0,18,wood)+ball(0,0,10,pink,coffee)
  const face=place(-41,-38,ear)+place(41,-38,ear)+oval(0,-6,55,49,wood)+oval(0,11,27,21,cream,'none')+
   draw('M-7 11Q0 0 7 11Q0 19 -7 11',ink)+draw('M0 15Q-7 26 -13 19M0 15Q7 26 13 19','none',ink,2.3)+
   [-1,1].map(s=>place(s*23,-7,(eyes?draw('M-6 1Q0 -7 6 1','none',ink,4):oval(0,0,5,7,ink)+ball(-1,-2,2,white,'none'))+
    oval(s*13,15,8,4,pink,'none'))).join('')+draw('M-4 -53 -4 -36M-11 -49H4M-11 -42H4','none',cream,2)
  const sign=step===3?place(58,29,rect(-4,0,8,55,coffee)+draw('M-12 -29 12 -29 29 -12 29 12 12 29 -12 29 -29 12 -29 -12Z',red)+draw('M-6 -12V12M6 -12V12','none',white,7)):step===5?heart(45,22,1):''
  const tiles=row(5,i=>rect(23+27*i,113,19,17,i<step?teal:cream,5,'none')+(i<step?draw('M'+(27+27*i)+' 121l5 5 7 -10','none',white,2.8):''))
  const counter=rect(0,0,352,155,'#9bdcce',17,'none')+rect(11,17,156,126,'#f6f5d7',17,teal)+tiles
  const aid=step===1?draw('M49 50H63L77 36V86L63 72H49Z',sky)+draw('M104 45L131 77M131 45 104 77','none',red,7):
   step===2?image(51,26,icon('book',78)):step===3?rect(62,31,54,58,red,11)+draw('M80 45V76M98 45V76','none',white,7):
   step===5?heart(90,62,2):draw('M66 50Q75 27 99 38Q117 52 90 62V69M90 85V86','none',teal,8)
  const hands=ball(-44,62,12,wood)+ball(47,56,12,wood)
  return svg(352,155,counter+aid+place(248,61,old+face+sign+hands,.858,step===3?-3:step===4?5:0),
   t(['Teddy wants a say','Teddy asks for quiet','Teddy asks for pictures','Teddy raises the pause sign','Check with Teddy','Teddy smiles'][step],['小熊想自己決定','小熊想安靜','小熊想看圖片','小熊舉起暫停牌','再問小熊','小熊笑了'][step]),'toyCare')
 }
 const scanName=(i)=>t(['Triangle','Circle','Diamond'][i],['三角形','圓形','菱形'][i])
 function strip(i,front=true,full=false,n=0){
  const seq=[0,1,2].map(j=>(i+j)%3)
  if(!front)seq.reverse()
  const tokens=seq.map((v,j)=>place((front?61:25)+j*48,33,[draw('M0 -17 17 14 -17 14Z',gold),ball(0,0,16,red),draw('M0 -17 17 0 0 17 -17 0Z',mint)][v])).join('')
  const parts=draw(front?'M8 33H36M24 20 37 33 24 46':'M171 33H143M155 20 142 33 155 46','none',navy,6)
  const film=rect(2,2,178,62,white,9)+tokens+parts
  const desc=(front?t('Right','向右'):t('Left','向左'))+' · '+seq.map(scanName).join(' · ')
  if(!full)return svg(182,66,film,desc,'toyStrip')
  const scanner=rect(11,10,330,130,'#28677c',25)+rect(36,24,280,88,'#224552',13)+place(85,35,film)+
   row(3,i=>ball(143+i*33,125,7,i<n?mint:ink,cream,1.8))+
   rect(18,49,9,44,gold,5,'none')+rect(324,49,9,44,gold,5,'none')+
   (front?'<path class="readerBeam" stroke="#00a59e" stroke-width="5" d="M92 35V100"/>':'')
  return svg(352,148,scanner,desc,'toyScanner')
 }
 function visitor(i){
  const eyes=[-1,1].map(s=>place(45+s*14,42,ball(0,0,4,ink)+ball(-1,-1,1.5,white,'none')+oval(6*s,9,6,3,pink,'none'))).join('')
  const tiger=ball(20,21,11,wood)+ball(70,21,11,wood)+oval(45,44,35,31,'#ffa74f')+oval(45,56,15,10,cream,'none')+
   draw('M38 14 45 29 52 14M11 35 20 39 11 43M79 35 70 39 79 43',coffee)+draw('M42 52H48L45 55Z',ink)
  const owl=draw('M10 12 27 19Q45 9 63 19L80 12 78 36Q88 74 45 78Q2 74 12 36Z','#bb86c4')+
   ball(30,42,18,cream)+ball(60,42,18,cream)+draw('M38 51H52L45 59Z',gold)
  const whale=draw('M11 49Q7 15 40 13Q68 11 75 43Q76 52 85 50Q77 73 42 72Q14 70 11 49Z',sea)+draw('M17 59Q45 49 73 61Q44 81 17 59',cream,'none')+
   draw('M40 14Q39 4 29 6M41 14Q45 3 54 6','none',sky,5)
  return svg(90,90,[tiger,owl,whale][i]+eyes,t(['Tiger','Owl','Whale'][i],['小虎','貓頭鷹','小鯨魚'][i]),'toyVisitor')
 }
 function gift(i){
  const seat=rect(14,10,35,34,teal,7)+rect(13,34,42,13,mint)+draw('M18 49V57M49 49V57','none',coffee,5)
  const cushion=draw('M8 19C9 9 20 18 32 15Q59 8 56 20Q51 32 56 46Q60 57 31 51Q3 56 8 47Q13 30 8 19Z',pink)+star(32,32,10,cream)
  return svg(64,64,[icon('book',58),seat,cushion][i],'','toyGift')
 }
 // The easel is a 35 × 21 miniature of the same five by three canvas.
 // Compress equal colours on each row into a single box in the 3D batch.
 function miniature(marks,draw){
  const art=Array.from({length:21},(_,y)=>Array(35).fill(y<13?sky:sea))
  const rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)art[j].fill(c,x,x+w)}
  rect(4,2,4,4,gold);rect(8,4,6,2,white);rect(10,3,2,3,white)
  for(let i=0;i<34;i+=4)rect(i,11-i%3,3,2+i%3,teal)
  for(let i=0;i<8;i++){
   rect(18,4+i,i+1,1,white)
   if(i>2)rect(16-(i-3),4+i,i-2,1,gold)
   rect(i,20-i%3,1,1+i%3,grass);rect(34-i,20-i%4,1,1+i%4,grass)
  }
  rect(17,2,1,12,coffee);rect(18,2,4,1,red)
  rect(11,13,14,1,red);rect(12,14,12,1,red)
  const bitmap=[
   ['00100','11111','01110','01110','11011'],
   ['00001','10011','11110','00100','00000'],
   ['00100','01110','11211','01110','00100'],
   ['11011','11111','01210','11111','11011']
  ]
  for(const [spot,v] of marks){
   const i=stamps.indexOf(v),u=7*(spot%5)+1,w=7*Math.floor(spot/5)+1
   if(i<0)continue
   for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(+bitmap[i][y][x]){
    art[w+y+1][u+x]=ink
    art[w+y][u+x]=bitmap[i][y][x]==='2'?gold:[yellow,white,pink,plum][i]
   }
  }
  for(let y=0;y<21;y++)for(let x=0;x<35;){
   const c=art[y][x],left=x++
   while(x<35&&art[y][x]===c)x++
   draw(left,y,x-left,c)
  }
 }
 function exhibits(k,kind){
  const j=S.jobs,won=j?.wins
  if(!won)return
  const {part,box,cir,orb}=k
  const role=['police','paint','doctor'].indexOf(kind)
  if(role<0)return
  const colors=[navy,plum,teal]
  const colour=colors[role]
  for(let i=0;i<3;i++){
   const clear=won[cases[role][i]],x=(i-1)*.55
   cir(ink,x,.686,.727,.393,.066,.4,Math.PI/2)
   cir(clear?gold:colour,x,.686,.776,.329,.061,.329,Math.PI/2)
   if(clear)box(white,x,.695,.82,.145,.146,.049,0,0,.785)
  }
  if(kind==='police'){
   if(won.P1){
    box(red,-.715,1.975,.011,1.034,.865,.592)
    box(gold,-.715,2.196,.317,1.148,.415,.148)
    for(const s of [-1,1]){
     box(mint,-.715+s*.285,1.778,.316,.222,.222,.083,0,0,.785)
     box(wood,-.715+s*.19,2.442,.011,.084,.208,.095)
    }
    box(wood,-.715,2.538,.011,.452,.081,.095)
    cir(navy,-.715,2.166,.414,.413,.06,.414,Math.PI/2)
    part('p',white,-.716,2.202,.456,.255,.21,.097)
    box(white,-.715,2.058,.464,.29,.043,.035)
   }
   if(won.P2)for(let i=0;i<5;i++)box(cream,-1.336+.262*i,1.392,.559,.13,.036,.357)
   if(won.P3){
    for(const s of [-1,1]){
     orb(red,.896+s*.233,2.446,.251,.445,.276,.189,0,0,s*.37)
     box(red,.896+s*.099,2.303,.253,.109,.347,.048,0,0,s*.476)
    }
    orb(gold,.895,2.445,.331,.173,.188,.149)
   }
  }else if(kind==='paint'){
   if(won.A1)for(const s of [-1,1])for(let i=0;i<3;i++)box([sky,mint,gold][i],s*(1.381+i*.082),.472+i*.224,.74,.189,.189,.073,0,0,.785)
   if(won.A2){
    box(navy,.915,1.77,.44,1.267,.731,.18)
    for(const n of j.corners||[0,3])box(yellow,.915+(n%2?.515:-.515),1.77+(n>1?-.258:.258),.558,.121,.121,.052,0,0,.786)
    box(white,.725,1.768,.57,.294,.276,.073)
    cir(white,.886,1.808,.544,.158,.065,.155,Math.PI/2)
    box(cream,1.179,1.784,.569,.334,.066,.059)
    part('p',white,1.334,1.784,.569,.205,.181,.091,0,0,-1.571)
   }
   if(won.A3&&j.mural){
    box(wood,-.541,2.087,.368,1.954,1.236,.177)
    miniature(j.mural,(u,v,w,c)=>part('bu',c,-.541+(u+w/2-17.5)*.051,2.087+(10-v)*.052,.479,w*.051,.053,.046))
   }
  }else{
   if(won.D01)for(const s of [-1,1])orb(pink,-.68+s*.213,2.014,.241,.11,.067,.046)
   if(won.D02){
    box(navy,.715,1.895,.433,1.193,.663,.169)
    for(let n=0;n<3;n++)box([gold,mint,pink][n],.372+n*.339,1.896,.541,.218,.218,.042,0,0,n===0?.776:0)
   }
   if(won.D03){
    orb(pink,-.68,1.482,.19,1.126,.29,.877)
    box(teal,.556,1.523,.577,.693,.146,.456)
    box(cream,.556,1.552,.589,.675,.073,.446)
   }
  }
 }
 return {miniature,exhibits,cases,stamps,stamp,stampNames,valid,crest,progress,message,bagScene,evidence,crossing,directions,pane,windPhoto,snapshots,sign,mural,bear,strip,visitor,gift}
})()
