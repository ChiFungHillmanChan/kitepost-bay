// The growing-up rules of the bay. Pure numbers and lists live here, so a save
// can be checked before any scene or panel exists.
const townRules=(()=>{
 const CAP=30,FIRST=5
 const cost=n=>10+5*n
 const xpAt=level=>{let sum=0;for(let n=1;n<Math.min(level,CAP);n++)sum+=cost(n);return sum}
 const levelOf=xp=>{let n=1;while(n<CAP&&xp>=xpAt(n+1))n++;return n}
 const jobSlots=level=>level>=20?6:level>=15?3:level>=10?2:level>=FIRST?1:0
 // Three desks at the Town Hall, then the three at Bay Club. The stat is
 // 0 wisdom, 1 kindness, 2 reputation.
 const jobs=[
  {id:'police',en:'Police',zh:'警察',stat:2,need:4,cases:3},
  {id:'painter',en:'Painter',zh:'畫家',stat:2,need:4,cases:3},
  {id:'doctor',en:'Doctor',zh:'醫生',stat:1,need:3,cases:3},
  {id:'teacher',en:'Teacher',zh:'老師',stat:0,need:15,cases:5},
  {id:'builder',en:'Builder',zh:'建築師',stat:0,need:10,cases:5},
  {id:'inventor',en:'Inventor',zh:'發明家',stat:0,need:20,cases:5}
 ]
 const items=[
  {id:'tea',en:'Ginger tea',zh:'暖薑茶',price:5,note:['Warms up you or a sneezing friend.','讓自己或打噴嚏的朋友暖起來。']},
  {id:'bubbles',en:'Bubble pot',zh:'泡泡水',price:4,note:['Blow bubbles. Friends nearby will cheer.','吹出泡泡，附近的朋友會歡呼。']},
  {id:'card',en:'Heart card',zh:'心意卡',price:4,note:['Give it to a friend. Adds kindness.','送給朋友，增加愛心。']},
  {id:'lens',en:'Star lens',zh:'星星放大鏡',price:6,note:['Leads you to the next step of a quest.','帶你前往任務的下一步。']},
  {id:'brolly',en:'Guard umbrella',zh:'守護傘',price:8,note:['Keeps one Ink Moth sneeze away.','擋住墨影一次。']},
  {id:'feed',en:'Quick-grow feed',zh:'快高長大肥料',price:6,note:['Grows every planted pot by one step.','讓種了東西的花盆立刻長大一步。']}
 ]
 const neighbours=[
  ['sunny','Sunny','小晴',0,2,1,'11111',{skin:1,hair:0,hairStyle:4,eyes:4,mouth:3}],
  ['tak','Tak','阿德',0,0,1,'33333',{skin:0,hair:1,hairStyle:0,eyes:0,mouth:1}],
  ['momo','Momo','桃桃',0,1,0,'44444',{skin:1,hair:4,hairStyle:6,eyes:5,mouth:0,paint:1}],
  ['bean','Bean','豆豆',1,4,1,'UUUUU',{skin:2,hair:1,hairStyle:3,eyes:2,mouth:4}],
  ['yu','Yu','小雨',1,2,0,'22222',{skin:0,hair:1,hairStyle:8,eyes:6,mouth:3}],
  ['chestnut','Nutty','果果',1,3,0,'WWWWW',{skin:3,hair:2,hairStyle:1,eyes:1,mouth:0}],
  ['coral','Coral','珊珊',2,1,1,'NNNNN',{skin:1,hair:5,hairStyle:9,eyes:4,mouth:2}],
  ['finn','Finn','阿海',2,0,0,'RRRRR',{skin:2,hair:0,hairStyle:2,eyes:0,mouth:1}],
  ['pearl','Pearl','小貝',2,5,0,'QQQQQ',{skin:4,hair:1,hairStyle:7,eyes:5,mouth:3}],
  ['nova','Star','星仔',3,5,1,'LLLLL',{skin:0,hair:3,hairStyle:5,eyes:2,mouth:4,glasses:true,rims:1}],
  ['mei','Mei','美美',3,3,1,'55555',{skin:1,hair:1,hairStyle:10,eyes:7,mouth:0,pin:2}],
  ['leaf','Leaf','阿葉',3,4,0,'XXXXX',{skin:3,hair:0,hairStyle:11,eyes:3,mouth:1}]
 ].map(([key,en,zh,home,job,grown,code,face],i)=>({key,i,en,zh,home,job,grown:!!grown,code,face}))
 const thing=(d,kind,en,zh)=>({get:kind,d,name:[en,zh]})
 const visit=d=>({go:d}),see=id=>({talk:id})
 const speak=(id,line)=>({say:line,to:id}),gift=(id,item)=>({give:item,to:id})
 const make=(did,n,en,zh)=>({did,n,name:[en,zh]})
 const book=[
  {id:'petals',from:'sunny',level:1,en:'A crown of petals',zh:'花瓣小皇冠',ask:['I want to make a flower crown. Can you find three petals?','我想做一個花冠。可以幫我找三片花瓣嗎？'],
   steps:[thing(0,'petal','petals','花瓣'),see('tak'),see('sunny')],pay:{bubbles:2}},
  {id:'letters',from:'momo',level:1,en:'Two secret letters',zh:'兩封小信',ask:['I wrote to Yu and Pearl. Will you say hello for me?','我寫了信給小雨和小貝。可以替我問好嗎？'],
   steps:[see('yu'),see('pearl'),see('momo')],pay:{card:2}},
  {id:'acorns',from:'bean',level:2,en:'Snacks for a flying fox',zh:'小飛狐的點心',ask:['My flying fox friend is hungry. Can we gather acorns?','小飛狐肚子餓了。我們一起撿橡果好嗎？'],
   steps:[thing(1,'acorn','acorns','橡果'),make('help',1,'Help a friend on the street','幫一位街上的朋友'),see('bean')],pay:{feed:2}},
  {id:'warm',from:'yu',level:3,en:'Something warm',zh:'送一點溫暖',ask:['Nutty sat in the rain. Could you bring some ginger tea?','果果淋了雨。可以送一杯暖薑茶給果果嗎？'],
   steps:[gift('chestnut','tea'),speak('chestnut',35),see('yu')],pay:{tea:2}},
  {id:'glass',from:'coral',level:3,en:'Light in a jar',zh:'瓶子裏的光',ask:['Sea glass shines at night. Star would love some!','海玻璃晚上會發光。星仔一定喜歡！'],
   steps:[thing(2,'glass','sea glass','海玻璃'),see('nova'),see('coral')],pay:{lens:2}},
  {id:'words',from:'mei',level:4,en:'The new story',zh:'新的故事',ask:['I need two words for my story. Can you learn or review two different words?','我的故事還欠兩個詞語。你可以學習或重溫兩個不同的詞語嗎？'],
   steps:[make('word',2,'Learn or review two different words','學習或重溫兩個不同的詞語'),speak('mei',26),see('mei')],pay:{bubbles:1,card:1}},
  {id:'ribbons',from:'nova',level:5,en:'The runaway ribbons',zh:'飛走的絲帶',ask:['The wind took my kite ribbons. Can you catch them?','風把風箏的絲帶吹走了。可以幫我找回來嗎？'],
   steps:[thing(3,'ribbon','ribbons','絲帶'),make('case',1,'Finish one shift at any job','完成任何一次工作'),see('nova')],pay:{brolly:2}},
  {id:'islands',from:'finn',level:6,en:'Postcards from two islands',zh:'兩座小島的明信片',ask:['I have never seen the islands. Tell me what they look like!','我從未去過小島。回來告訴我是甚麼樣子吧！'],
   steps:[visit(4),visit(5),see('finn')],pay:{card:2,lens:1}}
 ]
 // A receipt caption is a local dictionary key. Never store a translated
 // string, another child's name or a second record of the amount paid.
 const slipKeys=new Set([
  ...items.map(v=>'item:'+v.id),...book.map(q=>'quest:'+q.id),'tea:2',
  ...jobs.flatMap((j,i)=>['badge:'+i,'self:'+i,'friend:'+i])
 ])
 const validSlip=k=>slipKeys.has(k)
 const FULL=9
 const blank=()=>({v:1,legacy:false,told:1,bonus:0,kind:0,fame:0,job:-1,jobs:[],badges:[],worn:false,items:{},quests:{},done:[],paid:[],day:'',calls:0,hit:'',helps:0,sniffle:false,shield:false,moths:true,
  sequence:0,days:{},classic:[],gifts:{},slips:{}})
 const count=v=>Array.isArray(v)?v.length:0
 const shiftIds=[['P1','P2','P3'],['A1','A2','A3'],['D01','D02','D03']]
 const casesDone=(d,i)=>i<3
  ?shiftIds[i].filter(id=>d.jobs?.wins?.[id]>0).length
  :(d.club?.wins||[]).filter(n=>Number.isInteger(n)&&Math.floor(n/5)===i-3).length
 const bits=rows=>{
  let sum=0
  if(Array.isArray(rows))for(let n of rows)for(n>>>=0;n;n&=n-1)sum++
  return sum
 }
 const wins=d=>casesDone(d,0)+casesDone(d,1)+casesDone(d,2)
 // Each stamp is a first clear. A replay is a separate, explicitly
 // finished round. Old repeat counts are not retroactively paid again.
 const islandWords=d=>bits(d.skyWords)
 function earned(d){
  const cards=['wheel','lantern','boat','coaster','ship'].filter(k=>d.rides?.cards?.[k]).length
  const islands=(d.excursions||[]).filter(n=>n>0).length
  // Count the solved board, never a view, hint, colour choice, or visit.
  const local=bits([d.sunny?.served||0])+(d.sunny?.rolls?1:0)+count(d.cuts?.done)+
   bits(d.fledglings?.map(v=>v.mask))
  const stages=wins(d)+count(d.club?.wins)+count(d.stamps)+cards+islands+local+
   count(d.patrols)+count(d.sailings)+bits(d.skyFriends)+count(d.sightings)+count(d.tandems)
  return 30*(d.n||0)+10*stages+2*(count(d.club?.words)+bits(d.skyWords))
 }
 const some=v=>Array.isArray(v)?v.some(some):v&&typeof v==='object'?Object.keys(v).some(k=>some(v[k])):!!v
 const keys=v=>v&&typeof v==='object'&&Object.keys(v).length>0
 // An untouched pre-town save already has default drafts and furniture.
 // Compare the actual tile layout, including rotations and stored pieces.
 function lived(l){
  if(!l)return false
  if(['all','sales','paid','buys'].some(k=>count(l[k]))||l.wear!=null||l.roof!=null||
   l.uniform!=null||l.cap!=null||l.closet||l.avatar||l.workshop)return true
  if(l.drafts?.some((d,i)=>d.f||d.b!==[6,4,0][i]||d.adj||d.noun!==[0,2,7][i]||d.deco!==-1||d.p.some(v=>v!==-1)))return true
  return Array.isArray(l.floor)&&(l.floor.length!==3||
   ![['s',25],['t',21],['h',2]].every(([id,i])=>l.floor.some(o=>o.id===id&&o.i===i&&!o.r)))
 }
 function started(d){
  const g=d.club
  if(count(d.found)||d.n||d.flights||count(d.receipts)||d.money!=null&&d.money!==30||
   keys(d.tickets)||wins(d)||keys(d.jobs?.partial)||keys(d.rides?.partial)||lived(d.life))return true
  if(g&&(count(g.words)||count(g.wins)||keys(g.moves)||count(g.mail)||g.lesson||g.practice||g.pet||some(g.beds)||some(g.food)||g.donated||g.tended))return true
  return ['stamps','skyWords','sightings','excursions','patrols','sailings','skyFriends','nests','foldouts','trinkets','tandems','guestbook','stageEnds','fledglings','cuts','windMail','rolePins','deliveries','squares','sunny','floats','festival','craft','shores','islandWear','mascot'].some(k=>some(d[k]))||some(d.rides?.cards)
 }
 function adopt(d){
  const c=blank()
  if(!started(d))return c
  c.legacy=true
  c.bonus=Math.max(0,xpAt(FIRST)-earned(d))
  jobs.forEach((j,i)=>{
   const n=casesDone(d,i)
   if(n)c.jobs.push(i)
   if(i<3&&n>=2)c.classic.push(i)
   if(n>=j.cases)c.badges.push(i)
  })
  c.job=c.badges[0]??c.jobs[0]??-1
  c.told=levelOf(earned(d)+c.bonus)
  return c
 }
 const whole=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=0&&v<=max
 const unique=(a,ok)=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(ok)
 const word=v=>typeof v==='string'&&v.length>0&&v.length<=96
 const record=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
 const date=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)
 const quest=id=>book.find(q=>q.id===id)
 function progress(id,q){
  const step=quest(id)?.steps[q?.step]
  if(!record(q)||!step||!whole(q.step,2)||!whole(q.n))return false
  if(step.get)return q.n<7
  if(!step.did)return q.n===0
  // Older town records store a starting total in n. New ones count
  // successes on this exact step, with distinct word-card identifiers.
  return q.seen===undefined||unique(q.seen,word)&&q.n===q.seen.length&&q.n<=step.n
 }
 function valid(c){
  if(!record(c)||c.v!==1)return false
  if(!['legacy','worn','sniffle','shield','moths'].every(k=>typeof c[k]==='boolean'))return false
  if(!['bonus','kind','fame','helps'].every(k=>whole(c[k]))||!whole(c.calls,c.days===undefined?99:3)||!whole(c.told,CAP)||!c.told)return false
  if(!unique(c.jobs,i=>whole(i,5))||!unique(c.badges,i=>c.jobs.includes(i)))return false
  if(c.job!==-1&&!c.jobs.includes(c.job)||c.worn&&!c.badges.includes(c.job))return false
  if(c.classic!==undefined&&!unique(c.classic,i=>whole(i,2)&&c.legacy&&c.jobs.includes(i)))return false
  if(c.sequence!==undefined&&!whole(c.sequence))return false
  if(c.day!==''&&!date(c.day)||c.hit!==''&&!date(c.hit))return false
  if(c.days!==undefined&&(!record(c.days)||!Object.entries(c.days).every(([d,n])=>date(d)&&whole(n,7))))return false
  if(!record(c.items)||!Object.entries(c.items).every(([k,n])=>items.some(v=>v.id===k)&&whole(n,FULL)))return false
  if(!unique(c.done,k=>!!quest(k))||!record(c.quests)||Object.keys(c.quests).length>3||
    !Object.entries(c.quests).every(([k,q])=>!c.done.includes(k)&&progress(k,q)))return false
  // A quest can owe only its own listed items. They stay with the giver
  // until there is room, separate from the nine-item pocket.
  if(c.gifts!==undefined&&(!record(c.gifts)||!Object.entries(c.gifts).every(([k,v])=>
   c.done.includes(k)&&record(v)&&Object.keys(v).length>0&&Object.entries(v).every(([id,n])=>
    Object.hasOwn(quest(k).pay,id)&&whole(n,quest(k).pay[id])&&n>0))))return false
  if(c.slips!==undefined&&(!record(c.slips)||Object.entries(c.slips).some(([id,k])=>
   !/^[1-9]\d*$/.test(id)||!Number.isSafeInteger(Number(id))||!validSlip(k))))return false
  return unique(c.paid,word)
 }
 // Additive v1 fields only. Never modify the record being compared or read.
 function read(d){
  const c=d.town
  if(c===undefined)return adopt(d)
  if(!valid(c))return null
  // Older editions can omit reward ids. A present id must never get
  // ahead of the thing it records, or the real completion would be blocked.
  for(const id of c.paid){
   const m=/^story:Q(0[1-9]|1[0-2])$/.exec(id)
   if(m&&Number(m[1])>(d.n||0))return null
   if(/^badge:[0-5]$/.test(id)&&!c.badges.includes(Number(id.slice(6))))return null
   if(id.startsWith('quest:')&&quest(id.slice(6))&&!c.done.includes(id.slice(6)))return null
  }
  const counters=Object.entries(c.quests).filter(([k,s])=>quest(k).steps[s.step].did&&!s.seen)
  if(c.days!==undefined&&c.sequence!==undefined&&c.classic!==undefined&&c.gifts!==undefined&&!counters.length)return c
  const copy={...c,gifts:c.gifts||{},quests:{...c.quests},days:{...c.days},sequence:c.sequence??0,classic:c.classic||[],calls:Math.min(c.calls,3)}
  if(c.day)copy.days[c.day]=((copy.days[c.day]||0)&4)|Math.max((copy.days[c.day]||0)&3,copy.calls)
  // The pre-merge town stored a starting total instead of successful
  // actions. Retain any real progress without giving credit for unrelated
  // games. No payment is made in the loader.
  for(const [k,s] of counters){
   const step=quest(k).steps[s.step]
   const words=Array.isArray(d.club?.words)?d.club.words:[]
   const shifts=Object.values(d.jobs?.wins||{}).reduce((sum,n)=>sum+(whole(n)?n:0),0)+
    [3,4,5].reduce((sum,n)=>sum+casesDone(d,n),0)
   const seen=step.did==='word'?words.slice(s.n,s.n+step.n).map(i=>'bay:'+i):
    (step.did==='case'?shifts:c.helps)>s.n?['past:'+k]:[]
   copy.quests[k]=seen.length>=step.n?{step:s.step+1,n:0}:{step:s.step,n:seen.length,seen}
  }
  if(c.hit)copy.days[c.hit]=(copy.days[c.hit]||0)|4
  if(c.legacy&&!c.classic)copy.classic=[0,1,2].filter(i=>c.jobs.includes(i)&&casesDone(d,i)>=2)
  return copy
 }
 return {CAP,FIRST,FULL,validSlip,cost,xpAt,levelOf,jobSlots,jobs,items,book,neighbours,blank,fresh:blank,adopt,valid,read,earned,casesDone,wins,islandWords}
})()
