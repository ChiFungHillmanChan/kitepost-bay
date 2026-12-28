// Three pop-up spreads for each of the island friends. The first two
// have moving pieces to solve. On the last spread both handles choose an
// ending. Only that ending is saved. No currency, tickets or time limits.
const bedtime=(()=>{
 const stories=[treeBook,snowBook,lionBook,tideBook,railBook,sundaeBook,pandaBook,roverBook,moonBook,dragonBook]
 const tale=a=>stories[a.index]
 const title=()=>t('Bedtime pop-ups','枕邊立體書')
 const ending=a=>S.foldouts?.[a.index]||0
 const available=a=>a&&friendship(a)&&!!tale(a)
 const name=a=>title()+' · '+who(tale(a))
 const last=a=>ending(a)?t(...tale(a).endings[ending(a)-1]):''
 function place(a){
  const u=a.index%2?1:-1
  return {kind:'exhibit',id:'bedtime',x:20+u*9.046,z:20.945,local:true,front:[20+u*7,21]}
 }
 function pin(mark){
  const a=sideRoom(S.room)
  if(!available(a))return
  mark(place(a),(ending(a)?'♥ ':'')+t('Read','故事'),name(a),'person bookLamp',2.913,()=>open(a))
 }
 function link(a){
  if(!available(a))return ''
  return '<button id="readTogether"><b>'+name(a)+'</b><span>'+(ending(a)?t('See our ending','重看結局'):t('Let’s read','一起讀'))+' ›</span></button>'
 }
 function prop(k,a){
  const {x,z}=place(a),w=farLands[a.index],v=ending(a)
  const {box,at,wire,cir,orb,shield}=k
  const honey='#ffb934',ink='#48294d',rose='#fa5453',paper='#fffcdb'
  shield(x,z,1.027,2.95,()=>at(x,1.058,z,()=>{
   for(const s of [-1,1]){
    cir(ink,s*.753,-1.48,.0,.277,2.846,.262)
    for(let j=0;j<3;j++)cir(honey,s*.753,-.401-j*.273,0,.286,.092,.271)
    box(ink,s*.859,-.457,0,.204,.942,1.439)
   }
   box(w.deep,0,-.339,0,1.825,.659,1.299)
   box(honey,0,-.201,0,2.29,.119,1.725)
   box(ink,0,-.117,0,2.393,.116,1.79)
   for(const s of [-1,1]){
    at(.51*s,-.014,.019,()=>{
     box(rose,0,0,0,1.115,.127,1.569)
     box('#ffe092',0,.088,0,1.047,.119,1.428)
     box(paper,0,.175,0,1.045,.104,1.412)
     for(let j=-1;j<=1;j++)box(honey,.331*s,.231,.339*j,.105,.027,.118)
    },.13,0,s*.112)
   }
   box(rose,.294,-.134,.952,.217,.677,.083,0,0,-.033)
   foldArt.star(k,.291,-.384,.998,.159)
   const flip=a.index%2?-.134:.134
   if(v)at(0,.302,.028,()=>tale(a).token(k,v,S.festival),0,flip,0,1.215)
   else at(0,.912,.018,()=>{
    for(let u of [-1,1]){
     box(rose,u*.446,.094,0,.884,1.267,.179,0,u*.272)
     box(paper,u*.446,.094,.096,.813,1.174,.144,0,u*.272)
     for(let j=0;j<3;j++)box(w.deep,.427*u,.079+j*.193,.181,.506-j*.091,.069,.039,0,u*.272)
     foldArt.bloom(k,.449*u,-.232,.25,.194,u>0?rose:w.deep)
    }
    box(honey,0,.096,.207,.078,1.249,.149)
    foldArt.star(k,0,.92,.225,.349)
   },-.148,flip)
   for(let s of [-1,1])orb(paper,s*.736,-.474,.641,.133,.117,.124)
  }))
 }
 function open(a,g){
  if(!available(a)||a.id!==S.room)return
  const i=a.index,book=tale(a),duo=crew.on,w=farLands[i],owner=S,home=slot
  function page(num,end=0,turn=false){
   return {num,end,turn,positions:end?[(end-1)%2,(end-1)>>1]:book.pages[num].start.slice(),ready:[false,false],hint:false,miss:false,beat:0,hand:0}
  }
  if(!g)g=ending(a)?page(2,ending(a)):page(0)
  const {num,end}=g,scene=book.pages[num]
  const labels=[t(...scene.left),t(...scene.right)]
  const steps=p=>scene.choices?.[p]?.length||scene.count?.[p]||5
  const text=p=>scene.choices?.[p]?t(...scene.choices[p][g.positions[p]]):String(g.positions[p]+1)+' / '+steps(p)
  const actor=p=>duo?'P'+(p+1)+' · ':''
  const tab=p=>'<div class="storyTab tab'+p+'"><div class="storyLead"><b>'+actor(p)+labels[p]+'</b> <output id="popValue'+p+'"></output></div>'+
    '<div class="ruler"><button data-tab="'+p+'-" aria-label="'+actor(p)+labels[p]+t(' · back',' · 後退')+'">−</button>'+
    '<label><i aria-hidden="true">'+Array.from({length:steps(p)},()=>'<b></b>').join('')+'</i>'+
    '<input type="range" min="0" max="'+(steps(p)-1)+'" step="1" value="'+g.positions[p]+'" id="paperTab'+p+'" aria-label="'+actor(p)+labels[p]+'"></label>'+
    '<button data-tab="'+p+'+" aria-label="'+actor(p)+labels[p]+t(' · forward',' · 前進')+'">+</button></div>'+
    (duo?'<button data-ready="'+p+'"></button>':'')+'</div>'
  const replay=()=>open(a,page(0))
  const more=()=>open(a,{...page(2),positions:g.positions.slice()})
  const back=()=>roomWishes(a)
  const action=t(...scene.verb),rhythm=scene.beats
  const line=t(...(end?book.endings[end-1]:scene.line))
  const help=t('Hint','提示')
  const aside='<div class="storyCue"><span>'+(end?'♥':(num+1)+'/3')+'</span><div id="paperMsg" role="status" aria-live="polite">'+line+'</div></div>'
  const zones=scene.taps?.map(([x,y,w,h],p)=>'<button class="playPicture" data-knock="'+p+'" tabindex="-1" aria-label="'+actor(p)+labels[p]+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></button>').join('')||''
  const html='<section id="pageBook" data-story="'+i+'" data-leaf="'+num+'" data-ending="'+end+'">'+
   '<div class="storyArt"><canvas width="1280" height="720" id="paperSky" role="img"></canvas>'+zones+'</div><div class="storyPlay">'+aside+
   (end?'<div id="pageAfter"><button id="anotherEnd">'+t('Change the ending','換個結局')+'</button><button id="storyAgain">'+t('Read again','由頭再讀')+'</button></div>':
    rhythm?scoreUI():
    '<div id="bothPages">'+tab(0)+tab(1)+'</div>'+
    '<div class="storyApply">'+(duo?'':'<button data-ready="0" class="primary">'+action+' ↗</button>')+
    '<button id="popTip" aria-expanded="'+g.hint+'">'+help+'</button></div>'+
    '<div class="paperKeys">'+(duo?t('Both press to continue. P1 · A D and E. P2 · ← → and /.','兩邊都按才翻頁。玩家一用 A D 加 E，玩家二用 ← → 加 /。'):t('Slide both tabs. A D · ← → · E to try.','拉動兩邊的把手。A D 和 ← → 調校，E 試試。'))+
    (scene.drag?' '+t('Or drag the picture.','也可以直接拉動畫面。'):'')+
    (gamepadIndex===null?'':' '+(duo?t('Pads · ← → move. A confirms. Y for a hint.','手掣 · ← → 調校，A 確定，Y 提示。'):t('Pad · X swaps tabs. A confirms. Y for a hint.','手掣 · X 換邊，A 確定，Y 提示。')))+'</div>')+'</div>'+
   (end?'<div id="bookmarkPrint"></div>':'')+'</section>'
  const redraw=()=>open(a,g)
  const buttons=[[residentName(a),back],
   ...(end?[[t('Save bookmark','儲存書籤'),download,'primary']]:duo?[]:[[t('Read with P2','二人共讀'),()=>{
    if(!crew.on)crew.join('k')
    g.ready=[false,false];redraw()
   }]])]
  panel(who(book),html,buttons,redraw)
  const root=$('pageBook'),canvas=$('paperSky'),ctx=canvas.getContext('2d')
  const draft={...book,i,page:num,end,kite:S.festival,sky:scene.sky||book.sky}
  const sky=foldArt.sky(draft)
  const otherSide=scene.night&&foldArt.sky({...draft,sky:scene.night})
  let theatre=world.paperStage?.(draft)||paperBook.build(draft)
  let hover=null,drawn=[],done=false,frame=0,ms=g.clock||0,lastTick=performance.now(),hit=g.hit??-3
  const taps=g.taps||[-3,-3]
  const active=()=>!done&&modal.open&&root.isConnected&&S===owner&&slot===home&&S.room===a.id&&available(a)
  const playing=()=>active()&&!preferences.open
  const here=g.positions.slice()
  // Hold the same moment of a one-off reveal through a language change.
  const turn=g.turn
  padFocus=false
  function pixels(){
   if(!active()||theatre.pixel)return
   theatre.dispose()
   theatre=paperBook.build(draft)
  }
  function draw(still=false){
   if(!active())return
   const calm=still||S.calm,t=calm?0:ms/1000
   const ease=v=>v*v*(3-2*v)
   const turnBy=calm||!turn?1:ease(Math.min(1,t/.471))
   const lift=calm||!turn?1:Math.min(1,.097+.91*ease(Math.min(1,t/.611)))
   const [left,right]=hover||g.positions
   const f={t,calm,end,reveal:turn,left,right,beat:g.beat,progress:calm?1:Math.min(1,(t-hit)/1.406),ready:g.ready,hit:taps.map(start=>calm?0:Math.max(0,1-(t-start)*2.347)),a:calm||hover?left:here[0],b:calm||hover?right:here[1],
    turn:turnBy,lift,pop:calm?0:Math.max(0,1-(t-hit)*1.927),
    waft:calm?0:Math.sin(t*2.324),cheer:calm?0:Math.max(0,Math.sin(t*4.955))}
   ctx.drawImage(right&&otherSide?otherSide:sky,0,0)
   if(!theatre.paint(ctx,f)&&!theatre.pixel){
    pixels()
    theatre.paint(ctx,f)
   }
   root.dataset.view=theatre.pixel?'pix':'3d'
  }
  function update(now){
   if(!active())return root.dispose()
   const dt=Math.min(97,now-lastTick)
   if(preferences.open||document.hidden)lastTick=now
   else if(dt>=(theatre.pixel?56:30)){
    ms+=dt;lastTick=now
    for(let p=0;p<2;p++){
     const gap=g.positions[p]-here[p]
     here[p]+=Math.abs(gap)<.008?gap:gap*(1-Math.exp(-dt/64))
    }
    draw()
   }
   frame=requestAnimationFrame(update)
  }
  root.dispose=()=>{
   if(done)return
   g.clock=ms;g.taps=taps;g.hit=hit
   done=true;cancelAnimationFrame(frame);theatre.dispose()
  }
  root.usePixels=()=>{pixels();draw()}
  const blind=()=>scene.describe?.(g.positions,g.beat)||''
  function tell(){
   canvas.setAttribute('aria-label',who(book)+' · '+line+(end?'':' '+labels.map((label,p)=>label+' '+text(p)).join(' · ')+' '+blind()))
   if(end)return
   if(rhythm)return scoreTell()
   for(let p=0;p<2;p++){
    const el=$('paperTab'+p)
    el.value=String(g.positions[p])
    el.setAttribute('aria-valuetext',text(p))
    $('popValue'+p).textContent=text(p)
    el.closest('.storyTab').classList.toggle('current',gamepadIndex!==null&&!duo&&g.hand===p)
    root.querySelector('[data-tab="'+p+'-"]').setAttribute('aria-disabled',String(!g.positions[p]))
    root.querySelector('[data-tab="'+p+'+"]').setAttribute('aria-disabled',String(g.positions[p]===steps(p)-1))
    if(duo){
     const b=root.querySelector('[data-ready="'+p+'"]')
     b.textContent=g.ready[p]?'✓ '+t('Ready','準備好'):action
     b.setAttribute('aria-pressed',String(g.ready[p]))
     b.setAttribute('aria-label',actor(p)+b.textContent)
    }
   }
   if(scene.rounds){
    const finished=scene.rounds===g.beat
    for(const b of root.querySelectorAll('[data-tab],.ruler input'))b.disabled=finished
    for(const b of root.querySelectorAll('[data-ready]'))if(!g.ready[+b.dataset.ready]){
     b.textContent=finished?t('Next page','下一頁'):action
     b.setAttribute('aria-label',actor(+b.dataset.ready)+b.textContent)
    }
   }
   $('popTip').setAttribute('aria-expanded',String(g.hint))
   const guide=g.hint?scene.clue?.(g.beat)||t(...scene.hint):''
   const wait=g.ready.some(Boolean)?actor(g.ready[0]?1:0)+t('Your turn!','到你了！'):''
   let miss=''
   if(g.miss){
    if(scene.explain)miss=scene.explain(g.positions,g.beat)
    else miss=g.positions.map((n,p)=>labels[p]+' '+(n===scene.target[p]?'✓':n<scene.target[p]?t('more +','加一點 +'):t('less −','減一點 −'))).join(' · ')
   }
   const msg=[miss,guide,wait].filter(Boolean).join('　')||scene.update?.(g.positions,g.beat)
   $('paperMsg').textContent=msg||line
   $('paperMsg').classList.toggle('more',!!msg)
  }
  function take(p,n){
   if(!playing()||end||scene.rounds===g.beat||!Number.isInteger(n)||n<0||n>=steps(p)||n===g.positions[p])return
   g.positions[p]=n;g.ready[p]=false
   g.miss=false;if(!scene.rounds)hit=ms*.001
   tell();draw();sfx('block',n%4)
  }
  function confirm(p){
   if(!playing()||end||hover)return
   if(duo){
    g.ready[p]=!g.ready[p]
    if(!g.ready.every(Boolean)){tell();sfx('clink',p+1);return}
    g.ready=[false,false]
   }
   if(num<2){
    const solve=scene.solve?scene.solve(g.positions,g.beat):g.positions.every((n,j)=>n===scene.target[j])
    if(!solve){g.miss=true;if(!scene.rounds)hit=ms*.001;tell();sfx('block',0);draw();return}
    if(scene.rounds){
     if(g.beat<scene.rounds){
      g.beat++;g.miss=false;g.hint=false;hit=ms*.001
      sfx('clink',Math.min(3,g.beat))
      tell();draw()
      return
     }
    }
    sfx('got');open(a,page(num+1,0,true));return
   }
   const [u,v]=g.positions,outcome=1+u+v*2
   if(ending(a)!==outcome){
    if(protectedSlot){saveNotice();$('paperMsg').textContent=$('saveNote').textContent;return}
    S.foldouts=(S.foldouts||Array(10).fill(0)).slice()
    S.foldouts[i]=outcome
    if(!save())return
   }
   sfx('got');open(a,page(2,outcome))
  }
  function download(){
   if(!playing()||!end)return
   draw(true)
   const image=bookmark(canvas,a,w,book,line)
   const link=document.createElement('a')
   link.download='Kitepost-'+w.id+'-bookmark-'+end+'.png'
   link.href=image.toDataURL('image/png');link.click()
   const print=document.createElement('img')
   print.alt=residentName(a)+' · '+who(book)+' · '+line;print.src=link.href
   $('bookmarkPrint').replaceChildren(t('Keep this PNG or hold the image.','保留 PNG 圖檔或長按圖片。'),print)
   $('bookmarkPrint').scrollIntoView({block:'nearest'})
  }
  function scoreUI(){
   return '<div id="storySteps">'+rhythm.map((code,j)=>'<div data-beat="'+j+'">'+scene.glyph[code]+'</div>').join('')+'</div>'+
    '<div id="scoreButtons">'+[0,1].map(p=>'<button data-knock="'+p+'">'+scene.glyph[p]+' '+actor(p)+labels[p]+'</button>').join('')+'</div>'+
    '<div class="storyApply"><button class="primary" id="turnOver" hidden>'+action+' ↗</button>'+
    '<button id="popTip" aria-expanded="'+g.hint+'">'+help+'</button></div>'+
    '<div class="paperKeys">'+t('E · left, / · right. For a pair, press both in any order.','E 左邊，/ 右邊。兩個圖案一起出現時，兩邊都按，次序不限。')+
    (gamepadIndex===null?'':' '+(duo?t('Pads · press A on each side.','手掣 · 各自按 A。'):t('Pad · A left, X right.','手掣 · A 左邊，X 右邊。')))+'</div>'
  }
  function scoreTell(){
   const here=g.beat,done=here===rhythm.length,code=rhythm[here]
   const label=n=>n===2?labels.join(' + '):labels[n]
   for(const [j,b] of [...$('storySteps').children].entries()){
    b.textContent=j<here?'✓':scene.glyph[rhythm[j]]
    b.className=j===here?'thisBeat':j<here?'heard':''
    b.setAttribute('aria-label',(j+1)+' · '+label(rhythm[j])+(j<here?t(' · done',' · 完成'):''))
    b.setAttribute('aria-current',String(j===here))
   }
   for(const [j,b] of [...$('scoreButtons').children].entries()){
    b.setAttribute('aria-pressed',String(g.ready[j]))
    b.disabled=done
   }
   $('popTip').setAttribute('aria-expanded',String(g.hint))
   $('turnOver').hidden=!done
   for(const b of root.querySelectorAll('.playPicture'))b.disabled=done
   const msg=done?t(...scene.reply):g.hint?t(...scene.hint):g.ready.some(Boolean)?
    t('One more side! ','還差一邊！')+labels[g.ready[0]?1:0]:g.miss?
    t('Keep your place. Try ','前面都對！這次試試')+label(code):line
   $('paperMsg').textContent=msg
   $('paperMsg').classList.toggle('more',msg!==line)
   canvas.setAttribute('aria-label',who(book)+' · '+line+' '+(done?msg:t('Next','下一步')+' · '+label(code)))
  }
  function scoreTurn(){
   if(!playing()||g.beat!==rhythm.length)return
   sfx('got');open(a,page(num+1,0,true))
  }
  function knock(p){
   if(!playing()||g.beat===rhythm.length)return
   const code=rhythm[g.beat]
   g.miss=code!==2&&code!==p
   g.hint=false;hit=ms*.001;taps[p]=hit
   if(!g.miss){
    if(code===2)g.ready[p]=true
    if(code!==2||g.ready.every(Boolean)){
     g.beat++
     g.ready=[false,false]
    }
   }
   sfx(scene.effect||'drum',g.miss?0:p+1)
   tell();draw()
  }
  if(end){
   $('storyAgain').onclick=()=>{if(playing())replay()}
   $('anotherEnd').onclick=()=>{if(playing())more()}
  }else if(rhythm){
   $('popTip').onclick=()=>{if(playing()){g.hint=!g.hint;tell()}}
   $('turnOver').onclick=scoreTurn
   sharedKeys(root,'[data-knock]',playing,b=>knock(+b.dataset.knock))
   root.key=k=>{
    if(!playing())return false
    if(k==='h'){$('popTip').click();return true}
    if(!['e','/','a','d','arrowleft','arrowright'].includes(k))return false
    if(g.beat===rhythm.length){if(k==='e'||k==='/')scoreTurn();return true}
    knock(+['/','d','arrowright'].includes(k));return true
   }
   root.pad=(p,press)=>{
    if(!playing())return false
    if(press(3))$('popTip').click()
    else if(press(0)&&g.beat===rhythm.length)scoreTurn()
    else if(press(0))knock(p)
    else if(!duo&&(press(2)||press(15)||press(19)))knock(1)
    else if(!duo&&(press(14)||press(18)))knock(0)
    else return false
    return true
   }
  }else{
   if(scene.drag){
    canvas.classList.add('paperMove')
    let drag,id
    const pos=e=>{
     const r=canvas.getBoundingClientRect()
     const x=(e.clientX-r.left)/r.width*12.8-6.4
     const z=scene.depth||0
     const y=(145/30+paperBook.sin*z-(e.clientY-r.top)/r.height*7.2)/paperBook.cos
     return {x,y,at:depth=>y+(depth-z)*paperBook.sin/paperBook.cos}
    }
    function move(e){
     if(e.pointerId!==id||!playing())return
     drawn=drag(pos(e))
     hover=drawn.map((v,p)=>v==null?g.positions[p]:Math.round(Math.max(0,Math.min(steps(p)-1,v))))
     draw()
    }
    canvas.onpointerdown=e=>{
     if(e.button!==0||!playing()||scene.rounds===g.beat||id!==undefined)return
     drag=scene.drag(pos(e),g.positions.slice())
     if(!drag)return
     id=e.pointerId
     canvas.setPointerCapture(id);move(e)
    }
    canvas.onpointermove=move
    const endDrag=e=>{
     if(id!==e.pointerId)return
     const after=hover
     hover=null;id=undefined
     if(e.type==='pointerup'&&playing()&&after){
      for(const p of [0,1])if(drawn[p]!=null){here[p]=after[p];take(p,after[p])}
     }
     draw()
    }
    canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=endDrag
   }
   for(const p of [0,1])$('paperTab'+p).oninput=e=>take(p,+e.target.value)
   sharedKeys(root,'[data-tab],[data-ready]',playing,b=>{
    if(b.dataset.ready!==undefined)return confirm(+b.dataset.ready)
    const [p,s]=b.dataset.tab
    take(+p,g.positions[p]+(s==='+'?1:-1))
   })
   $('popTip').onclick=()=>{if(playing()){g.hint=!g.hint;tell()}}
   root.key=k=>{
    if(!playing())return false
    if(k==='h'){$('popTip').click();return true}
    if(k==='e'||k==='/'){confirm(+(k==='/'));return true}
    const j=['a','d','arrowleft','arrowright'].indexOf(k)
    if(j<0)return false
    if(!duo&&j>=2&&document.activeElement?.type==='range')return false
    const p=j>>1
    take(p,g.positions[p]+(j%2?1:-1))
    return true
   }
   root.pad=(p,press)=>{
    if(!playing())return false
    if(!duo){
     if(press(2)){g.hand=1-g.hand;tell();return true}
     p=g.hand
    }
    if(press(14)||press(18))take(p,g.positions[p]-1)
    else if(press(15)||press(19))take(p,g.positions[p]+1)
    else if(press(0))confirm(p)
    else if(press(3))$('popTip').click()
    else return false
    return true
   }
  }
  tell();draw()
  if(!S.calm)frame=requestAnimationFrame(update)
 }
 function bookmark(canvas,a,w,book,line){
  const el=document.createElement('canvas')
  el.width=1080;el.height=1620
  const c=el.getContext('2d'),ink='#432b46'
  const text=(msg,y,size,color=ink)=>{
   c.fillStyle=color;c.font='bold '+size+'px system-ui,sans-serif'
   c.textAlign='center';c.fillText(msg,540,y,927)
  }
  c.fillStyle=w.deep;c.fillRect(0,0,1080,1620)
  c.fillStyle='#fff3c4';c.fillRect(32,32,1016,1556)
  c.strokeStyle='#c68342';c.lineWidth=5;c.setLineDash([21,12]);c.strokeRect(56,56,968,1508)
  text(t('Kitepost Bay','風箏灣')+'  ·  '+who(a),153,45)
  text(who(book),277,88)
  c.drawImage(canvas,78,345,924,520)
  text('♥  '+residentName(a)+'  ♥',1004,64)
  c.font='bold 48px system-ui,sans-serif'
  const parts=line.split(t(/(\s+)/u,'')),lines=['']
  for(const part of parts){
   if(c.measureText(lines.at(-1)+part).width>815&&part.trim())lines.push('')
   lines[lines.length-1]+=part
  }
  lines.forEach((v,j)=>text(v.trim(),1102+j*64,48))
  text('✦  '+who(w)+'  ✦',1483,47)
  return el
 }
 return {pin,prop,open,ending,link,last,place,available,stories,title}
})()
