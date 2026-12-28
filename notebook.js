// Each edge has an enamel reading desk just beyond the walkable surface.
// Their fronts are on the existing path. Keep the display, the interaction
// and the physical route together, including when a player changes room.
const islandNotes=(()=>{
 const title=()=>t('Island notebook','小島圖鑑')
 const index=Object.fromEntries(pocketStories.flat().map(a=>[a.word,a]))
 const learned=(a,s=S)=>!!(s.skyWords?.[a.i]&a.flag)
 const total=(i,s=S)=>(i===undefined?pocketStories.flat():pocketStories[i]).filter(a=>learned(a,s)).length
 const valid=s=>(s.skyWords===undefined||Array.isArray(s.skyWords)&&s.skyWords.length===10&&Array.from(s.skyWords).every(n=>Number.isInteger(n)&&n>=0&&n<=1023))&&
  (s.skyModel===undefined||typeof s.skyModel==='string'&&Object.hasOwn(index,s.skyModel)&&learned(index[s.skyModel],s))
 const place=a=>a.r?who(a.r):t('Flight pier','飛機碼頭')
 const link=a=>'picture-'+a.word
 const tileCache=new Map()
 function pixel(word,turn=0){
  const tile=document.createElement('canvas')
  tile.width=tile.height=144
  portPixels(tile.getContext('2d'),null,null,72,123,{word,rad:turn*Math.PI/2})
  return tile
 }
 function picture(word,size=65){
  if(!tileCache.has(word))tileCache.set(word,pixel(word).toDataURL())
  return '<img alt="" width="'+size+'" height="'+size+'" src="'+tileCache.get(word)+'">'
 }
 function station(a){
  const {r,i,slot,view}=a
  let x,z,front,sign=0
  if(!r){
   x=23.687;z=28.62;front=[21.79,z];sign=1
  }else if(view>=5){
   sign=(i%2===0)===(view===6)?1:-1
   x=20+9.46*sign;z=26.574;front=[x,24.3]
  }else{
   const props=venueProps(r)
   sign=r.parent?(i%2?-1:1):slot%2?-1:1
   const left=sign<0
   x=20+9.364*sign
   const open=[40,32,24,16,8].map(n=>n+(left?0:7)).filter(n=>!props.some(p=>p.cells.includes(n)))
   const n=open.find(n=>props.every(p=>{
    const {x,z}=footprint([n]),[u,v]=p.front||[p.x,p.z+p.d/2+1]
    return Math.hypot(u-x,v-z)>1.72
   }))??open[0]
   z=footprint([n]).z
   front=[left?13:27,z]
  }
  return {id:link(a),kind:'exhibit',local:true,x,z,front,sign,a}
 }
 const stations=(w,r)=>pocketStories[w.d-6].filter(a=>a.r===r||!a.r&&!r).map(station)
 function pins(pin,w){
  for(const p of stations(w,venue(S.room)||currentField())){
   const a=p.a,done=learned(a)
   pin(p,done?'✓':'Aa',title()+' · '+(done?a.word+' · '+a.label:place(a)), 'wordPin pocketPin'+(done?' known':''),3.06,()=>read(a))
  }
 }
 function mount(k,w,r){
  const {box,at,orb,wire,cir,part,shield}=k
  const cream='#fff2ce',gold='#ffb423',ink='#412d47',brown='#a85935'
  for(const {a,x,z,sign} of stations(w,r)){
   const done=learned(a),trim=done?'#28ae87':w.deep,top=a.view===0?.902:a.view>4?.724:1.076
   const scale=a.view>4?.721:.784
   shield(x,z,1.15,3.1,()=>at(x,top,z,()=>{
    // The stand rests on short piles in the water and brackets on land.
    for(const s of [-1,1]){
     cir(ink,s*.716,-1.37,0,.287,2.23,.276)
     for(const y of [-.42,-.74])cir(gold,s*.716,y,0,.341,.116,.332)
    }
    box(brown,0,-.52,0,2.273,.223,1.3)
    box(trim,0,-.33,0,2.14,.434,1.143)
    box(ink,0,-.137,0,2.412,.216,1.41)
    box(gold,0,-.058,0,2.395,.095,1.409)
    box(cream,0,.006,0,2.303,.074,1.357)
    for(const side of [-1,1])for(const i of [0,1])orb(gold,side*(.668+i*.249),-.359,.587,.113,.113,.074)
    cir(gold,0,-.331,.632,.673,.131,.691,Math.PI/2)
    cir(done?trim:cream,0,-.331,.707,.579,.093,.578,Math.PI/2)
    if(done){
     wire(-.146,-.321,.779,-.044,-.425,.779,.084,cream)
     wire(-.044,-.425,.779,.138,-.226,.779,.084,cream)
    }else{
     for(const s of [-1,1])wire(0,-.174,.779,s*.13,-.469,.779,.069,ink)
     part('b',ink,0,-.371,.781,.156,.062,.063)
    }
    at(0,.05,0,()=>wordModel(k,a.word),0,sign*-.194,0,scale)
   }))
  }
 }
 function cottage(k){
  const {at,box,orb}=k
  at(22.558,1.962,10.363,()=>{
   box('#6e3636',0,.891,-.113,2.353,2.109,.224)
   box('#ffc457',0,.891,.019,2.18,1.981,.139)
   box('#2c2d50',0,.891,.094,2.017,1.799,.121)
   for(const s of [-1,1])orb('#ffe688',s*.843,1.614,.18,.096,.107,.069)
   box('#7a3a36',0,-.067,.338,2.49,.18,.99)
   box('#ffba32',0,.002,.36,2.31,.169,.932)
   at(0,.091,.48,()=>wordModel(k,S.skyModel),0,-.159,0,.643)
  })
 }
 function visit(a){
  const d=a.i+6,id=a.r?.id||''
  function walkUp(){if(S.d===d&&S.room===id)walkTo(link(a))}
  if(S.d===d&&S.room===id)return walkUp()
  if(!id)return travel(d,walkUp)
  if(a.view>=5)return enterField(a.r,walkUp)
  const enter=()=>{enterRoom(id);walkUp()}
  if(S.d===d)enter()
  else travel(d,enter)
 }
 function next(a){
  const all=pocketStories.flat(),start=10*a.i+a.slot+1
  return [...all.slice(start),...all.slice(0,start)].find(n=>!learned(n))
 }
 function book(i=dayTrip()?S.d-6:0){
  const w=farLands[i],page=pocketStories[i]
  const count=total(i),all=total(),model=index[S.skyModel]
  const heading=title()+' · '+all+'/100'
  const rows=page.map(a=>{
   const done=learned(a)
   return '<button data-specimen="'+a.slot+'" class="'+(done?'stamped':'')+'">'+
    '<span>'+(a===model?'◆':done?'✓':String(a.slot+1).padStart(2,'0'))+'</span>'+
    picture(a.word,82)+'<strong>'+(done?a.word:a.label)+'</strong><small>'+place(a)+'</small></button>'
  }).join('')
  const menu=farLands.map((w,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+who(w)+' · '+total(j)+'/10</option>').join('')
  const html='<section id="notebook" style="--paper:'+w.floor+'">'+
   '<div class="fieldTabs"><button id="pocketBack" aria-label="'+t('Previous island','上一個島')+'">‹</button>'+
   '<label class="pocketChoice"><span aria-hidden="true">'+who(w)+' · '+count+'/10 ▾</span><select id="pocketPick" aria-label="'+t('Island','島嶼')+'">'+menu+'</select></label>'+
   '<button id="pocketNext" aria-label="'+t('Next island','下一個島')+'">›</button></div>'+
   '<p>'+t('Pick a picture to walk there. Match the word and take a model home.','選一幅圖自動前往，配對生字就能把小模型帶回家。')+'</p>'+
   '<div id="pocketGrid">'+rows+'</div>'+
   (count===10?'<div class="note">✓ '+who(w)+' · '+t('Page complete! Try these ten words on a rescue flight.','這一頁集齊了！用這十個生字試試飛行救援吧。')+'</div>':'')+
   (model?'<button id="pocketHome">'+picture(model.word,54)+'<span>'+t('On your shelf','小屋模型架')+' · '+model.word+'　›</span></button>':'')+'</section>'
  const first=page.find(a=>!learned(a))||next(page.at(-1))
  panel(heading,html,[
   [t('Bag','背包'),bag],[skyRescue.title(),()=>skyRescue.book(i),first?'':'primary'],
   ...(first?[[t('Find next','找下一件'),()=>visit(first),'primary']]:[])
  ],()=>book(i))
  const move=(j,focus)=>{book((10+j)%10);$(focus).focus({preventScroll:true})}
  $('pocketPick').onchange=e=>move(+e.target.value,'pocketPick')
  $('pocketBack').onclick=()=>move(i-1,'pocketBack')
  $('pocketNext').onclick=()=>move(i+1,'pocketNext')
  if(model)$('pocketHome').onclick=()=>read(model)
  for(const b of $('pocketGrid').children){
   const a=page[+b.dataset.specimen]
   b.onclick=()=>learned(a)?read(a):visit(a)
  }
 }

 function read(a,turn=0,quiz=!learned(a),reverse=false,hints=0,note=''){
  const w=farLands[a.i],known=learned(a),placed=S.skyModel===a.word
  const again=()=>read(a,turn,quiz,reverse,hints,note)
  const page=()=>book(a.i),selected=slot
  const english=a=>a.word[0]+a.word.slice(1).toLowerCase()
  const mirror='<div id="pocketTurn"><button id="turnPageLeft" aria-label="'+t('Turn left','向左轉')+'">‹</button>'+
   '<div id="pocketView" style="--paper:'+w.floor+'"></div>'+
   '<button id="turnPageRight" aria-label="'+t('Turn right','向右轉')+'">›</button></div>'
  const prompt=reverse?english(a):a.label
  const choice=q=>reverse?q.label:q.word
  const key=choice(a),options=[a,pocketStories[a.i][(a.slot+3)%10],pocketStories[a.i][(a.slot+7)%10]]
  const pos=(a.slot*7+a.i+(reverse?2:1))%3
  const order=[0,1,2].map(j=>options[(j+3-pos)%3])
  const question='<strong>'+prompt+'</strong><p>'+t('Which word matches the picture?','哪個詞跟圖片相配？')+'</p>'+
   '<div id="pocketQuiz">'+order.map(v=>'<button data-choose="'+v.slot+'">'+choice(v)+'</button>').join('')+'</div>'+
   '<div id="pocketHint" role="status"></div>'+
   '<div class="row center"><button id="askFirst">'+t('Hint','提示')+'</button><button id="flipCard">'+(reverse?'中 → EN':'EN → 中')+'</button></div>'
  const notice=note==='first'?t('New word! +2 XP · Take this model home.','新生字！+2 XP · 可以把這個模型帶回家。'):note==='away'?t('Back in your bag.','已放回背包。'):note==='right'?t('Well remembered!','記得很清楚！'):''
  const follow=next(a)
  const show=s=>s.replace(new RegExp('\\b'+a.word+'\\b','i'),m=>'<b>'+m+'</b>')
  const story='<strong>'+a.word+' · '+a.label+'</strong>'+
   '<div class="pocketLine"><p lang="en">'+show(a.en)+'</p><p lang="zh-Hant">'+a.zh.replace(a.label,'<b>'+a.label+'</b>')+'</p></div>'+
   '<div class="pocketResult" role="status">'+(placed?'◆ '+t('On the right shelf at home','在小屋右邊的架上'):notice)+'</div>'+
   '<div class="row center">'+(placed?'<button id="goShelf">'+t('Visit cottage','去小屋')+'</button>':'')+
   '<button id="keepWord">'+(placed?t('Put away','收起'):t('Display at home','擺在小屋'))+'</button>'+
   '<button id="retryWord">'+t('Practise','練習')+'</button><button id="hereWord">'+t('Visit','前往')+'</button></div>'
  const html='<section id="pocketCard"><div class="pocketPlace">'+who(w)+' · '+place(a)+'</div>'+mirror+(quiz?question:story)+'</section>'
  panel((quiz?title():(total(a.i)===10?'★ ':'✓ ')+title())+' · '+total(a.i)+'/10',html,[
   [title(),page],[t('Explore','探索'),closePanel],
   ...(!quiz?[follow?[t('Find next','找下一件'),()=>visit(follow),'primary']:[skyRescue.title(),()=>skyRescue.book(a.i),'primary']]:[])
  ],again)
  const pane=$('pocketCard'),view=$('pocketView')
  const current=()=>pane.isConnected&&selected===slot&&modal.open
  const paint=()=>{
   view.replaceChildren()
   if(world.is3d)world.preview(view,{specimen:a.word},turn)
   if(!view.firstChild)view.append(pixel(a.word,turn))
   view.firstChild.role='img'
   view.firstChild.setAttribute('aria-label',prompt+' · '+Math.round(turn*90)+'°')
  }
  paint()
  for(const sign of [-1,1])$(sign<0?'turnPageLeft':'turnPageRight').onclick=()=>{
   turn=(turn+sign*.5+4)%4;paint()
  }
  if(quiz){
   const clue=()=>{
    $('pocketHint').textContent=hints>1||hints&&key.length===1?t('Look for ','找找 ')+key:hints?t('Starts with ','開頭是 ')+key[0]+' · '+Array.from(key).map((v,j)=>j?'_':v).join(' '):t('You can try as often as you like.','可以慢慢試，不限次數。')
   }
   clue()
   $('askFirst').onclick=()=>{hints++;clue()}
   $('flipCard').onclick=()=>{read(a,turn,true,!reverse);$('flipCard').focus({preventScroll:true})}
   for(const b of $('pocketQuiz').children)b.onclick=()=>{
    if(!current())return
    if(+b.dataset.choose!==a.slot){
     b.classList.add('tried');hints++;clue()
     $('pocketHint').textContent=t('Try again. ','再試試。')+$('pocketHint').textContent
     return
    }
    const first=!learned(a)
    // Practice away from the stand is available only for collected words.
    if(first&&(S.d!==a.i+6||S.room!==(a.r?.id||'')))return
    const key='isle:'+a.i+':'+a.flag
    if(!town.commit(c=>{
     S.skyWords??=Array(10).fill(0)
     S.skyWords[a.i]|=a.flag
     questBook.observed(c,'word',key)
    },0,town.ticket(key)))return
    sfx('got')
    read(a,turn,false,reverse,0,first?'first':'right')
   }
   return
  }
  $('hereWord').onclick=()=>visit(a)
  $('retryWord').onclick=()=>read(a,turn,true,!reverse)
  if(placed)$('goShelf').onclick=()=>enterRoom('cottage')
  $('keepWord').onclick=()=>{
   if(!current()||!known||!learned(a))return
   if(placed)delete S.skyModel
   else S.skyModel=a.word
   if(!save())return
   sfx('got')
   read(a,turn,false,reverse,0,placed?'away':'')
  }
 }
 return {title,pins,valid,total,learned,picture,pixel,mount,cottage,book,visit,read}
})()

