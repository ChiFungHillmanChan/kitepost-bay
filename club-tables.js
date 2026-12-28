// The ten trail work tables are rebuilt from the accepted moves. Temporary
// coins, connector turns and practice pours stay with the current dialog.
const clubTables=(()=>{
 const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const button=(key,label,cls='',disabled=false)=>'<button data-club="'+key+'" class="'+cls+'"'+(disabled?' disabled':'')+'>'+label+'</button>'
 const small=s=>'<small>'+s+'</small>'
 const label=(s,body,cls='')=>'<span class="'+cls+'" role="img" aria-label="'+s+'"><span aria-hidden="true">'+body+'</span></span>'
 const svg=(w,h,body)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
 const titles=i=>t(['Star','Kite','Book','Gull'][i],['星星','風箏','書本','海鷗'][i])
 const picture=(i,size=34)=>icon(['star','kite','book','dot'][i],size)
 const glassIndex=i=>i<2?1:3
 const marked=i=>t(['one mark','two marks','three marks','four marks'][i],['一點','兩點','三點','四點'][i])
 function shape(i,marks=false){
  return '<span class="trailShape">'+picture(marks?glassIndex(i):i,39)+(marks?'<em aria-hidden="true">'+'•'.repeat(i+1)+'</em>':'')+
   small(titles(marks?glassIndex(i):i)+(marks?' · '+marked(i):''))+'</span>'
 }
 const active=q=>q.done?q.len:q.step
 const descriptions=[
  ['A round red fruit with a leaf','圓圓的紅水果，頂上有一片葉'],
  ['A little boat with a triangle of cloth','一隻有三角形帆布的小船'],
  ['A ribbed fan found in the sand','沙灘上拾到、有坑紋的扇形小東西'],
  ['A flat top with four legs, ready for tea','有四隻腳，可以放茶杯的家具'],
  ['Several long marks side by side','幾條並排的長紋'],
  ['A fastener for a bag','扣緊袋口的小工具'],
  ['A round shape with no corners','沒有角，圓碌碌'],
  ['A shape with three sides','三條邊的圖形'],
  ['Four equal sides with four right angles','四邊一樣長，有四個直角'],
  ['A channel without a bend','沒有轉彎的水道'],
  ['A channel that turns gently','慢慢轉彎的水道'],
  ['A steep channel that sends water down','讓水從上滑下來的槽'],
  ['Small round spots on cloth','布上有圓形斑點'],
  ['A long, narrow band across cloth','布上有一條長紋'],
  ['Cloth with no pattern','沒有花紋的布']
 ]
 function chalk(i,n){
  if(i===3)return svg(96,78,'<g stroke="#5e3b43" stroke-width="4"><path d="M23 21v33h9V21h34v33h8V21" fill="#af683d"/><path d="M12 32v36h10V41h52v27h10V32" fill="#db884a"/><path d="M7 30 20 13h56l13 17v9H7Z" fill="#efb664"/><path d="M7 30h82" stroke="#8d502d"/><path d="M15 26h37m6 0h10" stroke="#ffe293"/></g>').replace('width="96" height="78"','width="'+n+'" height="'+Math.round(n*.82)+'"')
  if(i===13)return svg(74,74,'<rect x="8" y="8" width="58" height="58" rx="11" fill="#fff3a7" stroke="#63444c" stroke-width="4"/><path d="M10 29h54v16H10Z" fill="#237d9e"/><rect x="14" y="14" width="46" height="46" rx="7" fill="none" stroke="#b16936" stroke-width="2" stroke-dasharray="3 5"/>').replace('width="74" height="74"','width="'+n+'" height="'+n+'"')
  return art(pictures[i],n)
 }
 function classroom(q){
  return '<div class="chalkRow">'+q.words.map((w,i)=>{
   const past=i<active(q),here=i===active(q),index=q.level*3+i
   return '<div class="chalkCard'+(here?' here':past?' done':'')+'"><i aria-hidden="true">'+(here?'↓':past?'✓':i+1)+'</i>'+
    label(t(...descriptions[index]),chalk(index,here?96:62))+'<b>'+(past?w:here?'?':'···')+'</b></div>'
  }).join('')+'</div>'
 }
 function windowpane(q){
  return '<div class="paneFrame" style="--pairs:'+q.pairs+'">'+q.tiles.map((a,r)=>
   '<div class="clubTiles paneRow'+(r===active(q)?' working':'')+'">'+a.concat([...a].reverse()).map((x,i)=>{
    const missing=r===active(q)&&i===2*q.pairs-1-q.pane
    const marks=q.level>=3
    const pane=titles(marks?glassIndex(x):x)+(marks?' · '+marked(x):'')
    return (i===q.pairs?'<span class="paneSeam" role="img" aria-label="'+t('Mirror line','中線')+'"></span>':'')+
     '<span class="paneTile'+(missing?' repair':r<active(q)?' set':'')+'" role="img" aria-label="'+
     (missing?t('Empty pane','空格'):pane)+'">'+(missing?'?':'<span aria-hidden="true">'+picture(marks?glassIndex(x):x,43)+(marks?'<em>'+'•'.repeat(x+1)+'</em>':'')+'</span>')+'</span>'
   }).join('')+'</div>').join('')+'</div>'
 }
 const copper=[[0,1],[2,1],[3,1],[3,0],[2,0],[2,3]]
 const portNames=()=>t(['left','right','top','bottom'],['左','右','上','下'])
 const linkName=i=>copper[i].map(x=>portNames()[x]).join(' + ')
 function tip(p,dist,centre=0){
  return [centre+[ -dist,dist,0,0 ][p],centre+[0,0,-dist,dist][p]]
 }
 function trace(i,r,c){
  return 'M'+tip(copper[i][0],r,c).join(' ')+'L'+c+' '+c+'L'+tip(copper[i][1],r,c).join(' ')
 }
 function link(i){
  const d=trace(i,17,22)
  return svg(44,44,'<rect x="1" y="1" width="42" height="42" rx="9" fill="#146169"/><path fill="none" stroke="#f0ad45" stroke-width="8" d="'+d+'"/><path fill="none" stroke="#ffe78d" stroke-width="3" d="'+d+'"/>')+small(linkName(i))
 }
 function circuit(q){
  const {key,tools}=q,wire=q.done?key:tools.wire??tools.wrong
  const lit=wire===key
  const [p,b]=copper[key],supply=tip(p,76,100),bulb=tip(b,76,100)
  const source='<g transform="translate('+supply.join(' ')+')"><rect x="-10" y="-15" width="20" height="30" rx="3" fill="#da6c3f" stroke="#592d3d" stroke-width="3"/><path d="M-4 -16h8M-4 -6h8m-4 -4v8m-4 10h8" stroke="#fff2ba" stroke-width="3"/></g>'
  const light='<g transform="translate('+bulb.join(' ')+')">'+(lit?'<circle r="26" fill="#ffe364" opacity=".27"/><circle r="21" stroke="#fff8a6" stroke-dasharray="3 10" stroke-width="5" fill="none"/>':'')+
   '<path d="M-6 10h12v7h-12Z" fill="#edbb65"/><path d="M-6 10C-6 5 -14 4 -14 -4a14 14 0 1 1 28 0C14 5 6 5 6 10Z" fill="'+(lit?'#ffdc49':'#a3ced2')+'" stroke="#46313c" stroke-width="3"/><path d="M-8 -4Q-8 -10 -2 -11" stroke="white" stroke-width="3" fill="none"/><path d="M-4 8 -5 -1 0 2 5 -1 4 8" stroke="#bf8448" fill="none" stroke-width="2"/></g>'
  const lines=copper[key].map(side=>'<path stroke="#e28d3b" stroke-width="12" d="M'+tip(side,63,100).join(' ')+'L'+tip(side,35,100).join(' ')+'"/><path stroke="#ffde7c" stroke-width="4" d="M'+tip(side,60,100).join(' ')+'L'+tip(side,35,100).join(' ')+'"/>').join('')
  const middle=wire===undefined?'<text x="100" y="115" text-anchor="middle" fill="#604049" font-weight="900" font-size="42">?</text>':
   '<path d="'+trace(wire,35,100)+'" fill="none" stroke="'+(lit?'#fff281':'#a96038')+'" stroke-width="10"/>'
  const name=t('Battery on the ','電池在')+portNames()[p]+t('. Bulb on the ','邊，燈泡在')+portNames()[b]+t('. ','邊。')+
   (wire===undefined?t('No wire in the middle.','中間未放電線。'):linkName(wire)+t(lit?' · on':' · off',lit?' · 已亮燈':' · 燈未亮'))
  return label(name,svg(200,200,'<rect width="200" height="200" rx="32" fill="#245568"/>'+
   '<path d="M20 40H180M20 160H180M40 20V180M160 20V180" stroke="#39687a" stroke-width="2" stroke-dasharray="4 6"/>'+
   '<rect x="65" y="65" width="70" height="70" rx="13" fill="'+(lit?'#237967':'#fdf1ca')+'" stroke="#143854" stroke-width="4"/>'+lines+source+light+middle),'wireTable')
 }

 const coin=n=>'<span class="trailCoin c'+n+'" aria-hidden="true">'+n+'</span>'
 function change(q){
  const tray=q.tools.coins||[]
  const money=q.done?[...Array(Math.floor(q.change/5)).fill(5),...Array(Math.floor(q.change%5/2)).fill(2),...Array(q.change%5%2).fill(1)]:tray
  const total=money.reduce((a,b)=>a+b,0)
  const ticket='<div class="trailTicket"><span>'+t('Paid','收到')+' <b>'+q.paid+'</b></span><span>'+t('Price','價錢')+' <b>'+q.price+'</b></span></div>'
  return '<div class="bakeRegister">'+ticket+
   '<div class="countLine">'+row(q.paid,i=>'<span aria-hidden="true" class="'+(i<q.price?'spent':i>=q.paid-total?'returned':'')+'">'+(i<q.price?'×':'1')+'</span>')+'</div>'+
   '<div class="changeTray"><b>'+t('Change','找續')+' '+total+'</b><span>'+(money.length?money.map(coin).join(''):'···')+'</span></div></div>'
 }
 function boat(q){
  const line=q.request.map((v,i)=>'<span class="'+(active(q)===i?' crateNeeded':i<active(q)?' crateLoaded':'')+'">'+label(townLife.crop(v),townLife.fruit(v,41))+'</span>').join('')
  const hold=q.request.map((v,i)=>'<span'+(i===active(q)?' class="fillHere"':'')+'>'+(i<active(q)?label(townLife.crop(v),townLife.fruit(v,44)):i===active(q)?'?':'')+'</span>').join('')
  return '<div class="cargoRun" style="--spaces:'+q.len+'"><div class="cargoList">'+line+'</div>'+
   '<div class="cargoBridge">'+art(pictures[1],52)+'<b>'+t('Free spaces','空格')+' '+(q.len-active(q))+'</b></div>'+
   '<div class="cargoHold">'+hold+'</div><div class="cargoKeel" aria-hidden="true">'+row(4,()=>'<i></i>')+'</div></div>'
 }
 const bellColors=['#ffd356','#fc8d72','#68d0b8','#a19aea']
 function bell(i,n=56,hide=false){
  return svg(n,n,'<g transform="scale('+n/64+')"><circle cx="32" cy="53" r="7" fill="#fff0ac" stroke="#5f3b49" stroke-width="3"/>'+
   '<path d="M29 12V5h6v7M12 48c7-10-2-36 20-36s13 26 20 36Z" fill="'+(hide?'#7da4ae':bellColors[i])+'" stroke="#5f3b49" stroke-width="3"/>'+
   '<rect x="8" y="46" width="48" height="7" rx="3" fill="#fbcb63" stroke="#5f3b49" stroke-width="3"/>'+
   '<path d="M21 26Q22 19 26 19" stroke="white" stroke-width="4"/>'+
   (hide?'<text x="32" y="39" font-weight="900" font-size="26" text-anchor="middle" fill="#fff8cf">?</text>':
    picture(i,26).replace('<svg','<svg x="19" y="20"'))+'</g>')+(n>50?small(titles(i)):'')
 }
 function echo(q){
  const showed=q.peek||q.done
  return '<div class="bellRack">'+q.bells.map((x,i)=>{
   const accepted=i<active(q),hide=!showed&&!accepted
   return '<span data-note="'+i+'" class="'+(accepted?'struck':'')+(i===active(q)?' goalBell':'')+'">'+
    label((i+1)+' · '+(hide?t('Hidden','未顯示'):titles(x)),bell(x,48,hide))+'<i aria-hidden="true">'+(accepted?'✓':i+1)+'</i></span>'
  }).join('')+'</div>'
 }
 function route(q){
  const here=active(q)
  const track=row(16,i=>{
   const j=q.route.indexOf(i),spot=t('Row ','第 ')+(1+Math.floor(i/4))+t(' column ',' 行，第 ')+(1+i%4)+t('',' 列')
   if(j<0)return '<span class="rough" aria-hidden="true"></span>'
   const position=j===here,home=j===q.len,goal=j===here+1
   const a=j&&[-4,-1,4,1].indexOf(i-q.route[j-1])
   const dx=j&&!q.done&&position?[0,1,0,-1][a]:0,dy=j&&!q.done&&position?[1,0,-1,0][a]:0
   const place=home?t('Home','小屋'):t('Stop ','第 ')+(j+1)+t('',' 站')
   const player='<span class="trailWalker" style="--from-x:'+dx*100+'%;--from-y:'+dy*100+'%">'+portrait('Player',43)+'</span>'
   const content=position?player:home?icon('home',38):j<here?'<span aria-hidden="true">✓</span>':j+1
   const word=spot+' · '+place+(goal?t(' · next',' · 下一站'):position?t(' · you',' · 你在這裡'):'')
   return !q.done&&j>here?'<button data-club="path'+i+'" class="'+(goal?'nextStop':'')+'" aria-label="'+word+'">'+content+'</button>':
    '<span role="img" aria-label="'+word+'" class="'+(position?'postNow':'postThen')+'">'+content+'</span>'
  })
  return '<div class="paperMap">'+track+'</div>'
 }
 function tank(q){
  const {max,n}=q,delta=q.done?max-n:q.tools.water||0
  const height=v=>Math.min(100,100*v/max)+'%'
  return '<div class="gradeTank"><div class="glassTube" aria-hidden="true">'+
   '<div class="aimMark"></div><span class="addedWater" style="--start:'+height(n)+';height:'+height(n+delta)+'"></span>'+
   '<span class="stockWater" style="height:'+height(n)+'"></span>'+
   row(max+1,i=>'<i class="'+(i%5?'tick':'tick big')+'" style="bottom:'+height(i)+'">'+(i%5?'':'<b>'+i+'</b>')+'</i>')+
   '</div><div class="glassChart"><span>'+t('Target','紅線')+' <b>'+max+'</b></span><span>'+t('Start','原有')+' <b>'+n+'</b></span>'+
   '<span>'+t('Added','加了')+' <b>'+delta+'</b></span><strong>'+n+' + '+delta+' = '+(n+delta)+'</strong></div></div>'
 }
 function ribbon(q){
  const width=q.pattern.length
  const finish=width*2+active(q)
  return '<div class="clothRoll" style="--unit:'+width+'">'+row(Math.ceil((finish+Number(!q.done))/width),r=>
   '<div class="clothRepeat">'+row(width,c=>{
    const i=r*width+c,s=q.pattern[c]
    return '<span class="'+(i===finish&&!q.done?'sewHere':i>=width*2?'newStitch':'')+'">'+
     (i>=finish?i===finish&&!q.done?'?':'':label(titles(s),picture(s,39)))+'</span>'
   })+'</div>')+'</div>'
 }
 function sign(q){
  const logo=[()=>icon('map',58),()=>icon('kite',58),()=>chalk(1,58),()=>chalk(2,58),()=>chalk(0,58)][q.level]()
  const letters=[...q.word].map((v,i)=>'<b class="'+(i===active(q)?'vacant':i<active(q)?'installed':'')+'">'+(i<active(q)?v:i===active(q)?'?':'·')+'</b>').join('')
  return '<div class="signMaker"><div class="letterHouse"><div class="stripedCanopy"></div><div class="shopLetters">'+letters+'</div>'+
   '<div class="shopStaff"><span aria-hidden="true">'+logo+'</span><span>'+['海灣','風箏','小船','貝殼','蘋果'][q.level]+'</span>'+portrait('Tess',56)+'</div></div></div>'
 }
 function board(q){
  const draw=[classroom,windowpane,circuit,change,boat,echo,route,tank,ribbon,sign][q.mode]
  return '<div class="clubBoard playedTable game'+q.mode+(q.done?' tableDone':'')+'">'+draw(q)+'</div>'
 }
 function tools(q){
  if(q.done)return ''
  const test=button('give',q.mode===2?t('Test','試接'):q.mode===3?t('Give','交給客人'):t('Check','檢查'),'primary')
  const coins=q.tools.coins||[]
  const tally=q.mode===3?coins.length:q.tools.water||0
  const undo=button('less',t('Undo','撤銷'),'',!tally)
  const clear=button('clear',t('Reset','重設'),'',!tally)
  let keys=''
  if(q.mode===2)keys=button('bend',t('Bend / straight','彎線／直線'))+button('turn',t('↻ Turn','↻ 轉動'))+test
  if(q.mode===3)keys=[1,2,5].map(n=>button('put'+n,'<span class="trailCoin c'+n+'">+'+n+'</span>')).join('')+undo+clear+test
  if(q.mode===5)keys=q.peek?button('hear',t('Play example','播放一次'))+button('hide',t('Ready! Hide','準備好，藏起來'),'primary'):
   button('show',t('See the bells','看看鈴鐺'))
  if(q.mode===7)keys=button('put1','+1')+button('put5','+5')+undo+clear+test
  return keys?'<div class="trailTools tools'+q.mode+'">'+keys+'</div>':''
 }
 function options(q){
  if(q.peek&&q.mode===5)return ''
  return '<div class="trailChoices choices'+q.mode+'">'+q.choices.map((v,i)=>{
   const miss=q.tools.wrong===i,letter=q.letters?.[i]
   const spent=letter&&q.word.includes(letter)&&!q.word.slice(q.step).includes(letter)
   return button(i,v,(miss?'tryAgain ':'')+(spent?'emptyTile':''),spent)
  }).join('')+'</div>'
 }
 function advice(q){
  const d=q.tools
  if(!d.help&&d.wrong===undefined&&!d.miss)return ''
  const trouble=d.wrong!==undefined||d.miss
  const why=[
   ['That word names a different card.','這個字配另一張圖卡。'],
   ['The panes do not match across the seam.','中線兩邊的玻璃不相襯。'],
   ['One end is open. The bulb stays off.','其中一端還未接上，燈泡未亮。'],
   ['Count what the customer gets back.','再數數客人取回的錢。'],
   ['That fruit is for another order.','要裝另一款水果。'],
   ['That was a different bell.','這個圖案不同。'],
   ['That step misses the next stop.','這一步去不到下一站。'],
   ['The water must stop at the red line.','水面要剛好停在紅線。'],
   ['The seam would join different patches.','這塊布和上面那段的圖案不同。'],
   ['The next sound needs a different letter.','下一個音要用另一個字母。']
  ]
  let words=trouble?t(...why[q.mode]):''
  if(trouble&&(q.mode===3||q.mode===7)){
   const value=d.miss?q.mode===3?(d.coins||[]).reduce((a,b)=>a+b,0):d.water||0:q.choices[d.wrong]
   const base=q.mode===3?q.price:q.n,target=q.mode===3?q.paid:q.max
   words=base+' + '+value+' = '+(base+value)+' · '+(base+value>target?t('Too much.','太多了。'):t('Not enough.','還不夠。'))
  }
  return '<div class="trailFeedback" role="status">'+words+' '+q.hint+'</div>'
 }
 function playBells(q){
  const stage=$('body').querySelector('.bellRack'),owner=S
  if(!stage||stage.dataset.playing)return
  const when=performance.now()
  const notes=[...stage.children]
  stage.dataset.playing='1'
  const live=$('clubMsg')
  let index=-1
  const play=()=>{
   const end=!stage.isConnected||!modal.open||document.hidden||preferences.open||S!==owner
   const i=end?notes.length:Math.floor((performance.now()-when)/890)
   if(i!==index){
    notes[index]?.classList.remove('ring')
    if(i>=notes.length){delete stage.dataset.playing;return}
    index=i;notes[i].classList.add('ring')
    live.textContent=(i+1)+' · '+titles(q.bells[i])
    sfx('bell',q.bells[i])
   }
   requestAnimationFrame(play)
  }
  play()
 }
 // Numeric answers and a hands-on alternative meet at the same check.
 // Each redraw invalidates the previous buttons. Nothing here writes a save.
 function handle(q,key,refresh,submit){
  const d=q.tools
  const solved=()=>submit(q.key)
  const mark=()=>{d.miss=true;refresh()}
  delete d.wrong;delete d.help;delete d.miss;delete d.coinsFull
  if(key==='hint'){d.help=true;return refresh()}
  if(key==='hear'){playBells(q);return}
  if(key==='show'||key==='hide')return refresh(key==='show')
  if(key.startsWith('path')&&q.mode===6)return +key.slice(4)===q.route[q.step+1]?solved():mark()
  if(key==='turn'||key==='bend'){
   const now=d.wire??0
   d.wire=key==='turn'?[5,2,3,4,1,0][now]:[0,5].includes(now)?1:0
   return refresh()
  }
  if(key==='give'){
   if(q.mode===2){
    if(d.wire===q.key)return solved()
    return mark()
   }
   const value=q.mode===3?(d.coins||[]).reduce((a,b)=>a+b,0):d.water||0
   return q.choices[q.key]===value?solved():mark()
  }
  if(key==='clear'||key==='less'||key.startsWith('put')){
   const amount=+key.slice(3)
   if(q.mode===3){
    const coins=d.coins??=[]
    if(key==='clear')coins.length=0
    else if(key==='less')coins.pop()
    else if(coins.reduce((a,b)=>a+b,0)+amount<=q.paid)coins.push(amount)
    else{d.coinsFull=true;return refresh()}
   }else if(q.mode===7){
    const drops=d.drops??=[]
    if(key==='clear')drops.length=0
    else if(key==='less')drops.pop()
    else if((d.water||0)+amount<=q.max+5)drops.push(amount)
    else return mark()
    d.water=drops.reduce((a,b)=>a+b,0)
   }
   return refresh()
  }
  if(!/^\d+$/.test(key))return
  const i=+key
  if(q.mode===5)sfx('bell',i)
  if(i!==q.key){
   if(q.mode===2)d.wire=i
   d.wrong=i
   return refresh()
  }
  solved()
 }
 function report(q){
  const lines=[
   ['All three labels are on the board.','三張字卡都貼好了。'],
   ['Three rows of matching panes.','三行花窗都對稱了。'],
   ['Power is flowing. All three lamps work.','電流接通了，三盞燈都亮起來。'],
   ['Every customer received the right change.','每位客人都取回正確的找續。'],
   ['The boat is packed in order.','水果按次序上船了。'],
   ['You played the whole pattern.','你敲出了整段節奏。'],
   ['The last letter is home.','最後一封信送到家了。'],
   ['Water reached the red line in every tank.','每個水箱都剛好裝到紅線。'],
   ['The ribbon is ready for a kite.','彩帶可以綁在風箏上了。'],
   ['Tess can hang your sign at the postcard stall.','阿青可以在明信片小攤掛上你的招牌。']
  ]
  return t(...lines[q.mode])
 }
 function lastMove(q){
  if(!q.step||![2,3,7].includes(q.mode))return ''
  const last=clubGames.round(q.id,q.step-1)
  const before=last.mode===2?circuit({...last,done:true})+t('The bulb lit up!','燈泡亮了！'):
   last.mode===3?last.price+' + '+last.change+' = '+last.paid+' '+t('paid','已付'):
   '<span class="lastPour" aria-hidden="true"><i style="--start:'+100*last.n/last.max+'%"></i></span>'+last.n+' + '+(last.max-last.n)+' = '+last.max
  return '<div class="trailResult" role="status">✓ '+before+'</div>'
 }
 function table(q){
  return '<div class="workTable">'+lastMove(q)+q.board+tools(q)+
   (q.tools.coinsFull?'<div role="status" class="trailFeedback">'+t('The tray cannot hold more than the payment. Take a coin back.','不能找回多過收到的錢。拿走一枚硬幣吧。')+'</div>':'')+
   advice(q)+options(q)+(q.peek?'':button('hint',t('Clue','提示'),'hintTrail'))+'</div>'
 }
 return {board,table,report,handle,link,shape,bell}
})()
