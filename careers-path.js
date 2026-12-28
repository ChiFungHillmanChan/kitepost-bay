// Jobs and the free, untimed badge trials. The badge, uniform, payment and
// growth must reach disk together. A redraw only recreates the current card.
const careersPath=(()=>{
 const crest=(i,n=52)=>i<3?dutyBook.crest(i,town.data().badges.includes(i)):townLife.crest(i-3,n)
 const statNames=()=>t(['Wisdom','Kindness','Reputation'],['智慧','愛心','人氣'])
 const statTips=()=>t(['Learn a new word or finish a new Play trail.','Help a friend, give a card, feed your pet or share fruit.','Finish a story or new Town Hall case, sell a design or fix a trick.'],['學習新詞語，或完成遊戲小徑的新關卡。','幫助朋友、送心意卡、餵寵物或分享水果。','完成故事、市政廳的新個案、出售設計或親手解決搗蛋事件。'])
 const slotsLeft=()=>Math.max(0,townRules.jobSlots(town.level())-town.data().jobs.length)
 const status=i=>{
  const j=townRules.jobs[i],done=Math.min(j.cases,townRules.casesDone(S,i)),stat=town.stats()[j.stat]
  return {done,cases:j.cases,stat,need:j.need,ready:done>=j.cases&&stat>=j.need}
 }
 function choose(i){
  const c=town.data()
  if(!townRules.jobs[i]||c.jobs.includes(i)||!slotsLeft())return
  if(!town.commit(c=>{c.jobs.push(i);if(c.job<0||!c.badges.length)c.job=i}))return
  sfx('got');open(i);toast(t('Your new job · ','新的職業 · ')+town.jobName(i))
 }
 const lessons=[
  [
   ['A child lost a satchel. What do you ask first?','小朋友遺失了書包。先問甚麼？',['Their favourite cake','Which patches are on the bag?','The time of day'],['最喜歡的蛋糕','書包上有甚麼布貼','現在的時間'],1,'Look for something only the owner can describe.','想想物主能夠形容的特徵。'],
   ['Two bags are blue. The missing one has two diamonds.','兩個書包都是藍色。失物有兩個菱形。',['Two diamonds','One round patch','One star'],['兩個菱形','一個圓形','一顆星星'],0,'Check the shape and the number.','留意圖案的形狀和數量。']
  ],[
   ['A shop sign needs orange paint. Which colours mix to make orange?','招牌要用橙色。要混合哪兩種顏料？',['Blue and yellow','Blue and red','Red and yellow'],['藍色和黃色','藍色和紅色','紅色和黃色'],2,'Use the two warm colours.','選兩種暖色。'],
   ['A dot is two squares left of the centre line. Where is its mirror image?','紅點在中線左邊兩格。對稱的紅點在哪裏？',['One step above','Two squares to the right of the line','Three squares to the left'],['上面一格','中線右邊兩格','中線左邊三格'],1,'The distance from the centre line stays the same.','兩點和中線的距離要相同。']
  ],[
   ['The teddy bear looks nervous. What could help?','小熊看來有點害怕。可以怎樣做？',['Listen to the bear first','Rush through the toy check','Hide the bear’s blanket'],['先聽小熊的感受','匆忙完成玩具檢查','把小熊的毛毯藏起來'],0,'Give the bear time to speak.','給小熊時間說出自己的感受。'],
   ['The bear wants a break. What would you do?','小熊想休息一會兒。應該怎樣做？',['Make a loud noise','Put on a scarf','Pause the toy check'],['製造很大的聲響','戴上頸巾','暫停玩具檢查'],2,'Remember what the bear asked for.','想一想小熊剛才的請求。']
  ],[
   ['Choose the missing letter in “b _ ok”.','選出「b _ ok」欠缺的字母。',['a','o','t'],['a','o','t'],1,'A book has two of the same vowel.','英文的「書」有兩個相同的元音字母。'],
   ['A pupil tried twice. What could you say?','同學已試了兩次。可以說甚麼？',['Show me where you got stuck.','Stop asking questions.','Hurry!'],['告訴我哪裏不明白吧。','不要再發問。','快一點！'],0,'Listen first, then offer a clue.','先聆聽，再給提示。']
  ],[
   ['A bridge has a gap three boards wide. One board fits. How many more?','小橋缺了三塊木板。補好一塊後還差多少塊？',['One','Three','Two'],['一塊','三塊','兩塊'],2,'Count down one from three.','從三倒數一次。'],
   ['Which pair of beams balances a six-square roof?','哪組橫樑能左右平均支撐六格寬的屋頂？',['Two and four','Three and three','One and five'],['兩格和四格','三格和三格','一格和五格'],1,'Split six into two equal parts.','將六分成相等的兩份。']
  ],[
   ['The gears repeat. Large, small, large, small, …','齒輪有規律地排列。大、小、大、小，下一個是甚麼？',['Large','Small','Both'],['大','小','兩個都要'],0,'Start the pair again.','每兩個為一組，從頭再排一次。'],
   ['The model lights go blue, red, gold, blue, red, …','模型燈依次亮起藍、紅、金、藍、紅，下一盞是甚麼顏色？',['Blue','Red','Gold'],['藍色','紅色','金色'],2,'Find the third light in the first group.','找出第一組的第三盞燈。']
  ]
 ]
 const eligible=i=>town.data().jobs.includes(i)&&!town.data().badges.includes(i)&&status(i).ready
 function exam(i,step=0,tried=false){
  if(!eligible(i))return
  const [en,zh,a,b,right,clue,hint]=lessons[i][step],owner=S
  panel(t('Badge test','徽章考核')+' · '+town.jobName(i),'<section class="townPage badgeTrial"><div class="townSeal">'+crest(i,75)+'<strong>'+t('Question ','第 ')+(step+1)+' / 2'+t('',' 題')+'</strong></div><h3>'+t(en,zh)+'</h3><div id="badgeChoices"></div><p id="badgeClue" role="status">'+(tried?t(clue,hint):t('Take your time. You may try again.','慢慢想，可以再試。'))+'</p></section>',
   [[t('My growth','我的成長'),()=>open(i)]],()=>exam(i,step,tried))
  const options=$('badgeChoices')
  t(a,b).forEach((s,n)=>{
   const pick=btn(s,()=>{
    if(owner!==S||!eligible(i))return
    if(n!==right){tried=true;$('badgeClue').textContent=t(clue,hint);pick.classList.add('tried');return}
    if(step===0){sfx('step');return exam(i,1)}
    award(i)
   })
   pick.dataset.exam=n;options.append(pick)
  })
  options.firstChild.focus({preventScroll:true})
 }
 function award(i){
  if(!eligible(i))return
  if(!town.commit(c=>{c.badges.push(i);c.job=i;c.worn=true;c.bonus+=10},10,'badge:'+i))return
  sfx('got')
  const result=()=>{panel(t('Badge earned!','考到徽章了！'),'<div class="townPage kidCard"><div id="kidView"></div><div>'+crest(i)+'<h3>'+town.jobName(i)+'</h3><p>'+t('Your uniform is ready. You can help with this Ink Moth trick.','已穿上制服。現在可以幫朋友解決這種墨影搗蛋事件。')+'</p><p>'+errands.line(i)+'</p><b>+10 XP · +10 '+t('Shells','貝幣')+'</b></div></div>',
   [[t('My growth','我的成長'),()=>open(i)],[t('Find a friend','尋找求助的朋友'),()=>questBook.open(3)],[t('Show everyone','讓大家看看'),()=>{closePanel();greetings.play(0,'cheer')},'primary']],result)
   castView($('kidView'),lifeStyle(),0,.1,'cheer')
  }
  result()
 }
 function wear(i,on=true){
  if(!town.data().badges.includes(i))return
  if(town.commit(c=>{c.job=i;c.worn=on}))open(i)
 }
 const work=i=>i<3?jobDesk(i):townLife.desk(i-3)
 // Visitors can see who asked for help, what their uniform will look
 // like and which real cases count, even before choosing a profession.
 const guides=[
  ['May','Help the parade crowd find lost bags and cross the square.','巡遊當天，請幫大家找回失物，安全通過廣場。'],
  ['Tess','Freshen up the harbour windows, shop signs and mural.','請為海港的花窗、招牌和壁畫添上新色彩。'],
  ['Fig','Our teddy bears are nervous. Listen and help with their checkups.','小熊們有點害怕。請先聽牠們說，再陪牠們做檢查。'],
  ['Pip','Match the picture cards so that our new pupils can read them.','請替新同學把圖畫和生字配成一對。'],
  ['Bo','Finish the window patterns for five homes around the bay.','請為海灣的五間小屋拼好花窗。'],
  ['Kit','Help the club test five circuits and light up the lamps.','請幫海灣會接好五組電路，讓小燈亮起來。']
 ]
 function brief(i){
  const [en,ask,zh]=guides[i],p=npcs.find(n=>n.en===en)
  return {p,name:who(p),reason:t(ask,zh),place:i<3?t('Town Hall · Job centre','市政廳 · 職業中心'):t('Bay Club · Jobs','海灣會 · 職業')}
 }
 const prize=()=>t('Badge and uniform · +10 XP · +10 Shells','徽章和制服 · +10 XP · +10 貝幣')
 const milestone=()=>{
  // Older profiles may already hold more than the current level's quota.
  const n=[5,10,15,20].find(k=>k>town.level()&&townRules.jobSlots(k)>town.data().jobs.length)
  if(!n)return t('All six jobs are open.','六份職業都已開放。')
  return t('Next job in ','距離下一份職業還差 ')+(townRules.xpAt(n)-town.xp())+t(' XP · Level ',' XP · 等級 ')+n
 }
 const statIcon=(i,n)=>icon(['book','♥','star'][i],n)
 function statGuide(i){
  const links=[
   [[t('Word walk','生字散步'),()=>townLife.words()],[t('Play trails','遊戲小徑'),townLife.trails]],
   [[t('Help a friend','幫助朋友'),()=>questBook.open(3)],[t('Heart card','心意卡'),()=>satchel.open('card')],[t('Feed your pet','餵寵物'),townLife.pet],[t('Share fruit','分享水果'),townLife.picnic]],
   [[t('Story','主線'),()=>questBook.open(0)],[t('Town Hall','市政廳'),careers],[t('Help a friend','幫助朋友'),()=>questBook.open(3)]]
  ][i]
  const jobs=townRules.jobs.flatMap((j,n)=>j.stat===i?[n]:[])
  panel(statNames()[i]+' · '+town.stats()[i],'<section class="townPage skillPage"><div class="requestSender">'+statIcon(i,54)+'<p>'+statTips()[i]+'</p></div><div class="row" id="statActions"></div><div id="statGoals" class="townList"></div></section>',
   [[t('My growth','我的成長'),()=>open()],[t('Close','關閉'),closePanel]],()=>statGuide(i))
  for(const [title,fn] of links)$('statActions').append(btn(title,()=>fn()))
  for(const n of jobs){
   const s=status(n),gap=Math.max(0,s.need-s.stat),v=gap?t('Need ','尚欠')+gap:t('Goal reached','已達標')
   const b=btn(crest(n,43)+'<span>'+town.jobName(n)+'<small>'+statNames()[i]+' '+s.stat+'/'+s.need+' · '+v+'</small></span><span aria-hidden="true">›</span>',()=>profile(n))
   b.dataset.goal=n;$('statGoals').append(b)
  }
 }
 function profile(i,origin=0){
  const c=town.data(),info=brief(i),s=status(i),j=townRules.jobs[i],mine=c.jobs.includes(i),badge=c.badges.includes(i)
  const step=(text,ok)=>'<li'+(ok?' class="complete"':'')+'>'+text+(ok?' ✓':'')+'</li>'
  const points=statNames()[j.stat]+' '+s.stat+'/'+s.need
  const first=mine?t('Trainee','見習生'):slotsLeft()?t('Choose this job to become a trainee.','選擇這份職業，成為見習生。'):milestone()
  const progress=step(first,mine)+step(info.place+' · '+t('Cases ','個案 ')+s.done+'/'+s.cases,s.done===s.cases||badge)+step(points,s.stat>=s.need||badge)+step(t('Badge test · Two questions','徽章考核 · 兩道小題目'),badge)
  const advice=badge?t('On the street, help with this trick.','在街上幫忙處理這種搗蛋事件。')+errands.line(i):need(i)||t('The cases and points are ready!','個案和數值都已達標！')
  const heading=town.jobName(i)+' · '+t('Uniform preview','制服預覽')
  panel(heading,'<section class="townPage jobPage" data-profile="'+i+'"><div class="kidCard"><div id="kidView"></div><div><h3>'+info.name+'</h3><p>'+info.reason+'</p><small>'+t('Practice counts before you choose.','工作體驗的成績也會保留。')+'</small></div></div>'+
   '<div class="jobSteps">'+crest(i,58)+'<ol>'+progress+'</ol></div><p class="jobPrize">'+prize()+'</p><p>'+advice+'</p><div id="jobActions" class="row"></div></section>',
   [[origin?t('Quest book','任務簿'):t('My growth','我的成長'),()=>origin?questBook.open(1):open(i)],[t('Close','關閉'),closePanel]],()=>profile(i,origin))
  castView($('kidView'),workWear.dress(wardrobeBase(),i),0,.1,S.calm?'still':'cheer')
  const actions=$('jobActions')
  if(badge){
   const on=c.worn&&c.job===i
   actions.append(btn(on?t('Take off uniform','脫下制服'):t('Wear uniform','穿上制服'),()=>wear(i,!on),'primary'),btn(t('Find a friend','尋找求助的朋友'),()=>questBook.open(3)))
  }else if(mine&&s.ready)actions.append(btn(t('Take the badge test','考取徽章'),()=>exam(i),'primary'))
  else if(!mine&&slotsLeft())actions.append(btn(t('Choose this job','選擇這份職業'),()=>choose(i),'primary'))
  actions.append(btn(mine?t('Go to work','去工作'):t('Try a day','工作體驗'),()=>work(i),!actions.children.length&&s.done<s.cases?'primary':''))
  if(!badge&&s.stat<s.need)actions.append(btn(t('Earn ','增加')+statNames()[j.stat],()=>statGuide(j.stat),s.done===s.cases?'primary':''))
 }
 function earn(i){
  if(i===0&&S.club?.words?.length!==53)return townLife.words()
  if(i===1&&errands.left())return questBook.open(3)
  if(i===2&&S.n<12)return journal()
  return statGuide(i)
 }
 function need(i){
  const j=townRules.jobs[i],s=status(i)
  const cases=s.cases-s.done,gap=Math.max(0,s.need-s.stat)
  return [cases?t('Cases left · ','尚欠個案 ')+cases:'',gap?t('More ','尚欠')+statNames()[j.stat]+' '+gap+' · '+statTips()[j.stat]:''].filter(Boolean).join(' · ')
 }
 function open(highlight){
  const c=town.data(),g=town.progress(),stats=town.stats(),spare=slotsLeft()
  const grade=t('Level ','等級 ')+g.level+' · '+town.title()
  const up=g.need?g.now+' / '+g.need+' XP · '+t('Next level in ','距離升級還差 ')+(g.need-g.now)+' XP':t('Top level','最高等級')
  panel(t('My growth','我的成長'),'<div class="townPage growthBook"><div class="kidCard"><div id="kidView"></div><div><h3>'+grade+'</h3><span class="gauge"><i style="width:'+Math.round(g.part*100)+'%"></i></span><small>'+up+'</small>'+
   '<div class="lifetime">'+t('Total ','累計 ')+town.xp()+' XP</div></div></div>'+
   (c.sniffle?'<section class="incidentNote"><p class="askLine">'+satchel.picture('tea',39)+t('Achoo! An Ink Moth is here. Rest for free or sip some ginger tea.','打噴嚏了！墨影來了，可以免費休息，或喝一杯暖薑茶。')+'</p><div class="row" id="cureRow"></div></section>':'')+
   (c.shield?'<div class="incidentNote guardNote">'+satchel.picture('brolly',39)+t('Your umbrella is up. It will stop the next Ink Moth.','守護傘已打開，可以擋住下一隻墨影。')+'</div>':'')+
   '<div id="growthStats" class="statRow"></div>'+
   '<section class="growthPath"><b>'+(spare>0?t('Choose a new job!','可以選一份新職業了！'):milestone())+'</b>'+
   (town.baby()?'<small>'+t('At level 5, put away your pacifier and choose your first job.','升到 5 級就會放下奶嘴，可以選擇第一份職業。')+'</small>':'')+
   '<div id="learnWays" class="row"></div><small>'+t('First wins count. Finish a game or a story again for 3 XP.','首次完成可獲以上經驗。重玩遊戲或故事可獲 3 經驗值。')+'</small></section>'+
   '<div class="townList" id="paths"></div><label class="mothRow"><input type="checkbox" id="moths" '+(c.moths?'checked':'')+'> '+t('Ink Moths may make me sneeze (once a day)','墨影可以令我打噴嚏（每日最多一次）')+'</label></div>',
   [[t('Quest book','任務簿'),()=>questBook.open(1)],[t('Handy things','道具'),()=>satchel.open()],[t('Close','關閉'),closePanel,'primary']],()=>open(highlight))
  castView($('kidView'),lifeStyle(),0,.1,'still')
  statNames().forEach((name,i)=>{
   const b=btn(statIcon(i,27)+'<span>'+name+'</span><b>'+stats[i]+'</b><i aria-hidden="true">›</i>',()=>statGuide(i))
   b.dataset.stat=i;b.setAttribute('aria-label',t('How to earn ','如何增加')+name+' · '+stats[i])
   $('growthStats').append(b)
  })
  const ways=[
   [S.n<12?t('Story +30','故事 +30'):t('Replay +3','重玩 +3'),()=>S.n<12?journal():souvenir(11)],
   [t('New word +2','新生字 +2'),()=>townLife.words()],
   [t('New game +10','新遊戲 +10'),townLife.trails]
  ]
  ways.forEach(([text,fn],i)=>{const b=btn(text,()=>fn());b.dataset.growth=i;$('learnWays').append(b)})
  if(c.sniffle)$('cureRow').append(btn(t('Drink ginger tea','喝暖薑茶')+' × '+satchel.count('tea'),()=>satchel.count('tea')?satchel.use('tea'):satchel.open('tea')),btn(t('Rest a while','休息一會兒'),()=>{if(errands.cure())open()}),btn(gingerCart.route(),gingerCart.visit))
  const owner=S,moth=$('moths')
  moth.onchange=()=>{if(owner===S&&moth.isConnected&&modal.open&&!preferences.open)town.commit(c=>{c.moths=moth.checked})}
  townRules.jobs.forEach((j,i)=>{
   const mine=c.jobs.includes(i),badge=c.badges.includes(i),s=status(i),row=document.createElement('div')
   row.className='townCard'+(mine&&!badge&&s.ready?' ready':mine?'':' shut');row.dataset.job=i
   const progress=t('Cases ','個案 ')+s.done+'/'+s.cases+' · '+statNames()[j.stat]+' '+s.stat+'/'+s.need
   const intro=badge?t('You can wear the uniform.','可以穿上制服。'):t('Badge test · ','徽章考核 · ')+progress
   const more=badge?'':need(i)
   row.innerHTML='<span>'+crest(i)+'</span><div><h4>'+town.jobName(i)+(badge?' · '+t('Badge','徽章')+' ✓':mine?' · '+t('Trainee','見習生'):'')+'</h4><small>'+intro+'</small>'+(more?'<small class="jobTip">'+more+'</small>':'')+'<div class="row"></div></div>'
   const box=row.querySelector('.row')
   if(badge)box.append(c.worn&&c.job===i?btn(t('Take off uniform','脫下制服'),()=>wear(i,false)):btn(t('Wear uniform','穿上制服'),()=>wear(i),'primary'))
   else if(mine){const b=btn(t('Take the badge test','考取徽章'),()=>exam(i),s.ready?'primary':'');b.disabled=!s.ready;box.append(b)}
   else if(spare>0)box.append(btn(t('Choose this job','選擇這份職業'),()=>choose(i),'primary'))
   box.append(btn(mine?t('Go to work','去工作'):t('Try a day','工作體驗'),()=>work(i)))
   if(mine&&!badge&&s.stat<s.need)box.append(btn(t('Earn ','增加')+statNames()[j.stat],()=>earn(j.stat)))
   const preview=btn(t('Uniform preview','制服預覽'),()=>profile(i))
   preview.dataset.uniform=i;box.append(preview)
   $('paths').append(row)
  })
  if(Number.isInteger(highlight))$('paths').children[highlight]?.scrollIntoView({block:'nearest'})
 }

 // A level reached anywhere in the game is announced once, on the street.
 let beat=0
 function check(){
  if(++beat%20||modal.open||preferences.open||travelTimer||activeRide||patrol.active()||town.paused())return
  const level=town.level(),told=town.data().told
  if(level<=told)return
  if(!town.commit(c=>c.told=level))return
  sfx('got')
  // Never open a page over somebody's walk. The level card keeps a mark
  // until the new job has been chosen.
  const news=[5,10,15,20].some(n=>told<n&&level>=n)&&slotsLeft()>0
  toast('Lv '+level+(news?told<5?t('! No more pacifier. Tap your level to choose a job.','！不用再含奶嘴了。點一下等級，選擇職業吧。'):t('! You can choose one more job.','！可以多選一份職業了。'):t('! Level up!','！升級了！')))
  if(!target)greetings.play(0,'cheer',true)
 }
 return {open,choose,exam,wear,check,status,slotsLeft,crest,statNames,statTips,need,work,earn,brief,prize,profile,milestone}
})()
