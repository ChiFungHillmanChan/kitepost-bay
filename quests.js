// Each puzzle owns only temporary arrangement state. The caller owns the reward.
(() => {
  const clues = [
    '紅色信箱的投信口露出蘋果圖案。打開小蓋。','藍色雨篷的掛鈎上有個三角形。提起小帆。','長椅邊緣露出貝殼的花紋。查看椅面。',
    '薄荷花盆裡的綠牌畫了兩個方形。翻開小牌。','餐牌的價錢牌後面有三條紋。掀起看看。','野餐布的角落被風吹起。扣好黃銅扣。',
    '信號鐘下面垂著圓環。輕拉繩子。','在旗桿底下找摺起的三角旗。把它攤開。','木碼頭的繫船柱上有方結。只解開小布條。',
    '東邊小徑的圍欄有條縫。找半截直竹管。','水車旁的欄杆下有彎彎的倒影。拿起彎水槽。','水泵棚的箭嘴朝下。把滴水的直槽拉出來。',
    '北邊梨樹的樹蔭有小圓點。掀開低處的樹葉。','籃子架的底層有一道道線條。抽出小木牌。','包裝布裡有一塊沒有花紋的方形。掀開布角。',
    '淺灘旁的大石曬得暖暖的。拿起有陽光圖案的蓋子。','水車上方的噴霧涼亭裡，長椅上有白邊小蓋。把它翻過來。','岸邊的水位尺旁有個水滴形手柄。提起蓋子。',
    '抵達拱門旁的小行李箱開了。拿出裡面的紙牌。','遊樂園圍欄投下小輪子的影子。看看入口。','租借小屋旁有個迷你門口。掀開小門。',
    '潮池欄杆旁的展示架上有個會發亮的圓片。仔細看看。','深色沙盤裡有一道靜止的海浪。掃走沙子。','有蓋工作檯上有對摺的鏡框。把鉸鏈合上。',
    '售票亭外面有個貝殼形雨篷。看看退票盤。','木棧道的欄杆上畫了鈴鐺。轉動下方的圓柄。','北面上山的小徑旁有個星形小盒。打開盒蓋。',
    '入口地圖上方有個指南針。拿起旁邊的小金屬針。','下層觀景台的絲帶飄向日出方向。拿起欄杆近處的另一條。','石牆有兩個缺口。輕按魚尾形零件。',
    '風車斜坡下的修補籃裡有塊縫了一針的方布。把它拿起。','上層觀景台的線軸下有另一塊圓點方布。拉出來。','風車門廊的低掛鈎上有塊兩點的三角布。取下來。',
    '小徑的相簿露出一角葉子。翻到有葉柄的那一頁。','觀景鏡旁有幅摺好的海岸畫。只取走畫紙。','線軸箱旁的扁盒裡有段縫線。把布條攤開。'
  ];
  window.clue = index => clues[index] || '';
  const css = `<style>
  .bpq{--a:#215d70;--ok:#16704d;--l:#b5d4d4;--p:#fff3c8;color:#263957;line-height:1.35;text-align:center;font-size:16px}
  .bpq *{box-sizing:border-box}.bpq .qbody{display:grid;gap:10px}
  .bpq .qprompt{font-size:1.04em;font-weight:750;line-height:1.4;margin:0 auto;max-width:35em}
  .bpq .qgrid{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:7px;align-items:stretch}
  .bpq .qrow{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}
  .bpq button{margin:0;min-width:0;min-height:46px;font:inherit;font-weight:750;line-height:1.18;white-space:normal;overflow-wrap:anywhere;padding:7px 8px;border-radius:13px;color:#253857;transition:background .12s}
  .bpq button:not(.primary){background:#fffdf6;border:2px solid #405471;box-shadow:0 2px #405471}
  .bpq button:not(:disabled):hover,.bpq button.focused{background:#fff0aa}
  .bpq button:focus-visible{outline:3px solid #136998;outline-offset:2px}
  .bpq button:disabled{opacity:1;cursor:default;box-shadow:none;border-color:#99bbbe;color:#526478;background:#eaf1ef}
  .bpq .qtile{background:#e5f4f2;border:2px solid var(--l);border-radius:14px;padding:10px 5px;font-weight:700}
  .bpq .qtile.picked,.bpq button.picked{background:#ffdf87;border-color:#9a5922}
  .bpq .qtile.right,.bpq button.right{background:#d8f7e6;border-color:#69ac89;color:#14563e}
  .bpq .qicon{display:block;font-style:normal;font-size:clamp(22px,5vw,32px);line-height:1.24;margin:2px auto}
  .bpq .qlabel{font-size:.86em;display:block;margin-top:4px}
  .bpq .qlite{font-size:.88em;font-weight:650;color:#44627a}
  .bpq .qhelp{display:flex;gap:10px;align-items:center;margin-top:12px;padding-top:9px;border-top:2px dashed #c6dce0}
  .bpq .qhelp button{font-size:.88em;min-width:68px;border-radius:12px}
  .bpq .qmsg{text-align:left;flex:1;font-weight:600;font-size:.93em;color:#375673}
  .bpq .qmsg.bad{color:#984120}.bpq .qmsg.good{color:var(--ok)}
  .bpq .qbeat{display:flex;justify-content:center;gap:4px}
  .bpq .qbeat span{display:grid;place-items:center;flex:1;background:#e2f1fa;border-radius:9px;font-size:clamp(16px,5vw,25px);min-height:45px;max-width:59px;border-bottom:4px solid #95b7ca}
  .bpq .qbeat .next{background:#ffe49c;border-color:#ad6d21}.bpq .qbeat .correct{background:#d6f5db;border-color:#358d66}
  .bpq .qbeat .repeat{border-color:#2d6c95}
  .bpq .qscore{font-size:24px}
  .bpq .qscore span{display:inline-block;padding:3px 7px;border-radius:9px}
  @media(prefers-reduced-motion:no-preference){
    @keyframes bayBeat{20%,80%{background:#ffd769;transform:translateY(-4px)}}
    .bpq .qscore.preview span{animation:bayBeat .48s ease both;animation-delay:var(--d)}
  }
  .bpq .qtray{background:#f8e6c7;border:2px solid #cb9960;border-radius:13px;padding:7px 4px}
  .bpq .qcounter{display:flex;gap:6px;align-items:center;justify-content:center;margin-top:7px;font-size:18px}
  .bpq .qcounter button{min-width:40px}.bpq .qmat{font-size:clamp(16px,4.5vw,23px);margin:5px 0;letter-spacing:1px;min-height:1.5em}
  .bpq .qpipes{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;width:min(225px,93%);margin:auto;align-items:center}
  .bpq .qpipes button{padding:0;overflow:hidden;aspect-ratio:1}
  .bpq .qpipes svg{display:block;width:100%;height:auto}
  .bpq .qpear{width:31px;height:38px;vertical-align:middle;display:inline-block;max-width:33%}
  .bpq button>.qpear{max-width:100%}
  .bpq .qmirror{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;max-width:318px;width:100%;margin:auto}
  .bpq .qmirror div{display:grid;place-items:center;font-size:25px;min-height:50px;background:#dfecfb;border-radius:8px}
  .bpq .qmirror div:nth-child(4n+2){border-right:3px dashed #3862a6;border-radius:8px 0 0 8px}
  .bpq .qmirror .ref{background:#bee6ca;box-shadow:inset 0 0 0 2px #388361}
  .bpq .qmirror .pick{background:#ffeba9;border:2px solid #ab7021}
  .bpq .qmirror .blank{background:#e6eeee;color:#809298}
  .bpq .qwind{display:grid;align-items:center;grid-template-columns:repeat(3,1fr);font-size:15px;font-weight:750}
  .bpq .qwind svg{height:86px;width:100%;min-width:65px}
  .bpq .qscale{margin:auto;max-width:365px;width:85%;height:41px}
  .bpq .qscale svg{height:100%;width:100%}
  @media(max-width:425px){.bpq{font-size:14px}.bpq button{padding:5px 3px}.bpq .qgrid{gap:5px}.bpq .qcounter{gap:4px}.bpq .qpear{height:30px}.bpq .qbody{gap:8px}}
  @media(max-width:390px){.bpq button[data-q^=match]{font-size:.83em;padding-inline:1px}}
  </style>`;
  const title = [
    ['Mail without names','無名信件'],['Two tables, one tray','野餐訂單'],['A light for Dot','點點的燈號'],
    ['Thirsty wheel','口渴的水車'],['Pear pairs','梨子分家'],['Three cloud jars','雲朵罐'],
    ['Signs for two shores','兩岸路牌'],['Sea-glass window','海玻璃窗'],['The silent carousel','沉默旋轉木馬'],
    ['The bent vane','風向標之謎'],['Balanced sails','平衡風帆'],['The missing wind','消失的風']
  ];
  const arr = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const grid=(n,body)=>`<div class="qgrid" style="--n:${n}">${body}</div>`;
  const row=body=>`<div class="qrow">${body}</div>`;
  const tile=(s,cl='')=>`<div class="qtile ${cl}">${s}</div>`;
  const b=(key,label,cl='',disable=false,name='')=>`<button type="button" data-q="${key}" class="${cl}" ${disable?'disabled':''} ${name?'aria-label="'+name+'"':''}>${label}</button>`;
  const prompt=s=>`<div class="qprompt">${s}</div>`;
  const icon=s=>`<span class="qicon">${s}</span>`;
  const label=s=>`<span class="qlabel">${s}</span>`;
  const note=s=>`<div class="qlite">${s}</div>`;
  
  function pear(i){
    return `<svg class="qpear" viewBox="0 0 36 44" role="img" aria-label="${[t('Dotted pear','圓點梨'),t('Striped pear','條紋梨'),t('Plain pear','素面梨')][i]}"><path d="M17 14Q17 6 21 2" fill="none" stroke="#764431" stroke-width="3"/><path d="M18 8Q28 -1 30 9Q25 12 18 8" fill="#448945"/><path d="M18 9C9 9 13 17 6 23C-4 35 9 42 18 42S40 35 30 23C23 17 27 9 18 9Z" fill="#f4d660" stroke="#795028" stroke-width="2"/><g fill="#72491f">${i===0?'<circle cx="18" cy="18" r="2.4"/><circle cx="12" cy="26" r="2.4"/><circle cx="24" cy="26" r="2.4"/><circle cx="18" cy="34" r="2.4"/>':i===1?'<path d="M13 17h10M8 26h20M8 34h20" stroke="#72491f" stroke-width="3"/>':''}</g></svg>`;
  }
  window.puzzle = function(index,onSuccess,prior=[]){
    if(!title[index])return
    let ended=false,run,help,copy,hinted=false
    // This transcript only lives for the current puzzle. A language change
    // replays the exact moves silently without committing an outcome.
    const moves=[],owner=S,who=slot
    const correct=t('That fits!','答對了！')
    panel(t(...title[index]),css+'<div class="bpq quest'+index+'"><div class="qbody"></div><div class="qhelp"><span role="status" aria-live="polite" class="qmsg"></span>'+b('hint',t('Hint','提示'))+'</div></div>',[],()=>puzzle(index,onSuccess,moves))
    const host=$('body').querySelector('.bpq'),body=host.querySelector('.qbody'),msg=host.querySelector('.qmsg')
    const current=()=>host.isConnected&&!ended&&modal.open&&S===owner&&slot===who
    const say=(s,cl='')=>{msg.textContent=s;msg.className='qmsg '+cl}
    const miss=s=>{say('↻  '+s,'bad');if(!quiet){host.classList.remove('oops');void host.offsetWidth;host.classList.add('oops')}}
    const yes=(s=correct)=>{say('✓  '+s,'good');sfx('got')}
    const win=choice=>{if(current()&&!quiet&&!preferences.open){ended=true;host.onclick=null;onSuccess(choice)}}
    function draw(focus){
      if(!current())return
      body.innerHTML=copy()
      if(focus){
        const old=body.querySelector('[data-q="'+focus+'"]:not(:disabled)')
        const next=old||body.querySelector('button.picked:not(:disabled),button.primary:not(:disabled)')||body.querySelector('button:not(:disabled)')
        if(next)next.focus({preventScroll:true})
      }
    }
    function notice(){
      // Reveal a correction that falls just beyond a small phone's edge.
      // Only scroll the panel, never the page or the pinned HUD.
      const end=msg.getBoundingClientRect().bottom
      const frame=modal.getBoundingClientRect()
      if(end>frame.bottom-9)modal.scrollTop+=end-frame.bottom+11
      // Legacy inline illustrations are inserted by the observer after
      // display. Confirm the last line again with their final dimensions.
      queueMicrotask(()=>{
        if(!current()||preferences.open)return
        const gap=msg.getBoundingClientRect().bottom-modal.getBoundingClientRect().bottom
        if(gap>-9)modal.scrollTop+=gap+11
      })
    }
    function apply(key){
      moves.push(key)
      hinted=key==='hint'
      if(hinted){say(help());return}
      run(key)
    }
    host.onclick=e=>{
      const z=e.target.closest('button[data-q]')
      if(!z||z.disabled||!host.contains(z)||!current()||preferences.open)return
      apply(z.dataset.q)
      draw(e.detail===0&&z.dataset.q!=='hint'?z.dataset.q:null)
      if(current()&&(hinted||msg.classList.contains('bad')))notice()
    }
    // A label can be selected, or slid onto its envelope. The same two
    // commands handle both gestures, including a correction after a miss.
    function dragLabels(){
      let drag
      const clear=()=>{
        if(!drag)return
        const {el,id}=drag
        drag=null
        if(el.hasPointerCapture(id))el.releasePointerCapture(id)
        host.querySelectorAll('.qglow').forEach(n=>n.classList.remove('qglow'))
        el.classList.remove('qdrag');el.style.transform=''
      }
      const over=e=>{
        const v=document.elementFromPoint(e.clientX,e.clientY)?.closest('button[data-q]')
        return v&&!v.disabled&&host.contains(v)&&v.dataset.q.startsWith('pick')?v:null
      }
      host.onpointerdown=e=>{
        const el=e.target.closest('[data-q^="match"]')
        if(!el||!e.isPrimary||el.disabled||e.button!==0||!current()||preferences.open)return
        drag={el,id:e.pointerId,x:e.clientX,y:e.clientY}
        el.setPointerCapture(e.pointerId)
      }
      host.onpointermove=e=>{
        if(!drag||e.pointerId!==drag.id)return
        const {el,x,y}=drag
        if(Math.hypot(e.clientX-x,e.clientY-y)<8)return
        el.classList.add('qdrag')
        if(!S.calm)el.style.transform='translate('+(e.clientX-x)+'px,'+(e.clientY-y)+'px) rotate(-4deg)'
        const v=over(e)
        for(const b of host.querySelectorAll('[data-q^="pick"]'))b.classList.toggle('qglow',v===b)
      }
      host.onpointercancel=host.onlostpointercapture=clear
      host.onpointerup=e=>{
        if(!drag||e.pointerId!==drag.id)return
        const k=drag.el.dataset.q,v=over(e)
        clear()
        if(!v||!current()||preferences.open)return
        apply(v.dataset.q)
        apply(k)
        draw()
        if(current()&&msg.classList.contains('bad'))notice()
      }
    }
    if([0,6,11].includes(index)){
      const mail=index===0,sign=index===6,figure=mail?0:sign?18:33
      const front=mail?t(['Apple','Sailboat','Shell'],['蘋果','帆船','貝殼']):sign?t(['Airport','Park','Home'],['機場','遊樂園','家']):t(['Leaf','Glass','Thread'],['葉子','玻璃','絲線'])
      const back=mail?t(['蘋果','帆船','貝殼'],['Apple','Sailboat','Shell']):sign?[floatplaneCard(),wordArt(48),wordArt(46)]:t(['Wheel','Window','Sail'],['水車','彩窗','風帆'])
      const locations=mail?wharf.labels():sign?t(['↓ Plane dock','↗ Ferris wheel','↓ Fly to Sunwharf'],['↓ 飛機碼頭','↗ 摩天輪','↓ 飛回晴光碼頭']):t(['Rain Orchard','Glass Beach','Windmill Hill'],['雨果園','玻璃灘','風車山'])
      const why=mail?t(['Look for the red fruit.','A sail moves a boat.','This washed up on the sand.'],['找一種紅色水果。','風帆帶動小船。','這是從沙灘拾來的。']):
       sign?t(['Find the propeller.','Look for a spinning wheel.','Find the roof.'],['找找螺旋槳。','找一個會轉的大輪子。','找屋頂。']):
       t(['Remember the leaf that floated through the orchard wheel.','Think of sunlight shining through the glass.','What did you sew on the hill?'],['想起漂過果園水車的葉子。','想想玻璃透出的陽光。','你在山上縫補了甚麼？'])
      const pairs=new Set()
      let pick=0,dispute=-1
      function card(i){
        const hit=pairs.has(i),place=hit||mail?'<span class="qaddress">'+(mail?'→ ':'')+locations[i]+'</span>':''
        const picture=mail?'<i class="stamped">'+art(pictures[i],44)+'</i>':sign?(hit?back[i]:icon('?')):art(pictures[figure+i],49)
        const tick=hit?label('✓ '+(sign?'':back[i])):''
        return b((pairs.size===3?'ride':'pick')+i,'<span class="qplace">'+picture+'</span>'+front[i]+tick+place,hit?'right':pick===i?'picked':'',pairs.size<3&&hit)
      }
      function labelFor(i){
        const picture=mail?'':sign?back[i]:[wordArt(10),art('K08',41),art('I33',41)][i]
        const name=sign?'<span class="visuallyHidden">'+t(['Plane','Wheel','House'],['飛機','摩天輪','房屋'])[i]+'</span>':back[i]
        const shape=mail&&dispute===i?'<span class="wrongSeal">'+art(pictures[i],29)+'</span>':''
        return b('match'+i,(picture?'<span class="qplace">'+picture+'</span>':'')+shape+name,pairs.has(i)?'right':dispute===i?'mismatch':'',pairs.has(i))
      }
      copy=()=>prompt(pairs.size===3?t('Which sign takes you to a ride?','要玩遊樂設施，應該跟哪個指示牌？'):
       mail?t('Give each parcel its missing label.','把標籤貼到相符的包裹上。'):
        sign?t('Match each place to the picture on its sign.','為每個地方配上合適的路牌。'):
        t('The moths saved these pages from the wind. What does each one remind you of?','精靈把吹散的書頁收好了。每頁讓你想起哪件事？'))+
       grid(3,arr(3,card))+
       (pairs.size===3?'':note(t('Select a card, then its match below. Or drag a label up.','選上面的卡，再選下面的配對。也可以把標籤拖上去。'))+grid(3,[2,0,1].map(labelFor).join('')))
      help=()=>pairs.size===3?t('The big wheel is a ride.','大輪子是一項遊樂設施。'):
       mail?why[pick]+t(' Find the label that starts with “',' 找找以「')+back[pick].slice(0,S.lang==='en'?1:2)+t('”.','」開始的標籤。'):why[pick]
      run=k=>{
        const i=Number(k.slice(-1))
        if(k.startsWith('ride'))return i===1?win():miss(i? t('That roof points home. Which sign has a moving ride?','屋頂指向小屋。哪個牌有會轉的設施？'):t('That is the flight sign. Look for a ride in the park.','那是飛機。再找找樂園裏的設施。'))
        dispute=-1
        if(k.startsWith('pick')){pick=i;say(t('Choose a match below.','在下方找配對。'));return}
        if(pairs.has(i)||!Number.isInteger(pick))return
        if(i!==pick){dispute=i;return miss(why[pick])}
        pairs.add(i)
        if(pairs.size===3&&!sign)return win()
        pick=[0,1,2].find(k=>!pairs.has(k))
        yes(pairs.size===3?t('All three signs work. Pick one!','指示牌都修好了！選一個吧。'):mail?t('To ','送給')+locations[i]:locations[i])
      }
      dragLabels()
      say(mail?t('The gold parcel is waiting for a label.','幫金色的包裹找標籤。'):t('Start with any pair.','從任何一對開始。'))
    }
    if(index===1){
      const buns=[0,0],orders=[2,3],ready=()=>buns.every((v,i)=>v===orders[i])
      const names=t(['Bakers','Guests'],['麵包師','客人'])
      function mat(i){
        const faces=i===0?['Fig','Pip']:['Bo','Tess','Nori']
        const people='<div class="qguests">'+faces.map(s=>portrait(s,35)).join('')+'</div>'
        return tile(names[i]+people+lessonArt.tray(i,buns[i],orders[i])+
          '<div class="qcounter">'+b('minus'+i,'−','',buns[i]===0,names[i]+t(' · Take one bun',' · 拿回一個麵包'))+buns[i]+b('plus'+i,'+','',buns[i]>=4,names[i]+t(' · Add one bun',' · 加一個麵包'))+'</div>',buns[i]===orders[i]?'right':buns[i]>orders[i]?'mismatch':'')
      }
      copy=()=>prompt(ready()?t('Both mats are ready. How many buns altogether?','兩張餐墊都擺好了。合共有多少個麵包？'):t('One bun for each person. Fill both mats.','每人一個麵包。把兩張餐墊放滿。'))+
       grid(2,arr(2,mat))+(ready()?'<div class="qsum">2 + 3 = ?</div>'+grid(3,[4,5,6].map(i=>b('sum'+i,i)).join('')):note(t('An empty ring means someone is waiting.','空圓圈代表有人在等麵包。')))
      help=()=>ready()?t('Touch each bun once as you count from one mat to the next.','一邊點着麵包一邊數，數完左邊再接着數右邊。'):t('There are two bakers on the left and three guests on the right.','左邊有兩位麵包師，右邊有三位客人。')
      run=k=>{
        if(k.startsWith('sum'))return k==='sum5'?win():miss(k==='sum4'?t('You missed one. Count the two groups together.','漏了一個。把兩組合起來數。'):t('That counts one twice. Point to each bun once.','有一個數了兩次。每個麵包只數一次。'))
        const i=Number(k.slice(-1));buns[i]+=k.startsWith('plus')?1:-1
        if(buns[i]>orders[i])miss(names[i]+' · '+t('Take back ','拿回 ')+(buns[i]-orders[i])+t(' on this mat.',' 個麵包。'))
        else if(ready())yes(t('Two groups. Count them together.','兩組都齊了。一起數一數。'))
        else if(buns[i]===orders[i])yes(names[i]+' ✓')
        else say(t('Fill the empty rings.','填滿空圓圈。'))
      }
      say(t('Tap + or − to serve.','輕按 + 或 − 調整數量。'))
    }
    if([2,5,8].includes(index)){
      const flags=index===2,jars=index===5,bells=index===8
      const names=flags?t(['Circle','Triangle','Square'],['圓形','三角形','正方形']):jars?t(['Sun','Cloud','Rain'],['太陽','雲朵','雨點']):t(['Shell','Bell','Star'],['貝殼','鈴鐺','星星'])
      const order=flags?[0,1,2,0,1,2,0,1]:jars?[0,1,2]:[0,1,1,2]
      const words=t(['What warms the water?','Water vapour cools. What forms?','What falls back to earth?','The water has come full circle!'],['甚麼溫暖水面？','水蒸氣冷卻後形成甚麼？','甚麼會落回地面？','水循環完成了！'])
      const figure=j=>lessonArt.flake(index,j)
      let n=flags?5:0,preview=-1,replaying=false
      function score(){
       const marks=order.map((i,j)=>'<span class="'+(j===preview?'callBeat':'')+(j===1||j===2?' doubleBell':'')+'" style="--d:'+j*.59+'s"><small>'+(j+1)+'</small>'+figure(i)+'<strong>'+names[i]+'</strong></span>').join('')
       return '<div class="qscore '+(preview===-1&&(n===0||replaying)?'preview':'')+'">'+marks+'</div>'+
        row(b('relisten',t('See again','再看一次'))+b('nextBeat',t('One beat','看下一拍')))
      }
      function strip(){
       const marks=order.map((i,j)=>{
        const mark=j<n?figure(i):j===n?'?':'·'
        return '<span aria-label="'+(j+1)+' · '+(j<n?names[i]:'?')+'" class="'+(j===n?'next':j<n?(j===n-3&&flags&&hinted?'focusFlag':j<3&&flags?'repeat':'correct'):'')+'">'+mark+'</span>'
       })
       return '<div class="qbeat">'+marks.join('')+'</div>'
      }
      copy=()=>prompt(flags?t('Finish the signal. What comes next?','把訊號補全。下一面旗是甚麼？'):jars?words[n]:t('Tap the four pictures in order. Take your time.','順序輕按四個圖案。不用趕。'))+
        (jars?lessonArt.basin(n):bells?score():'')+strip()+
        (n===order.length?b('vent',t('Open the air vent','打開通風口'),'primary'):grid(3,[1,2,0].map(i=>b('key'+i,icon(figure(i))+label(names[i]),'',jars&&i<n,names[i])).join('')))
      help=()=>flags?t('The signal repeats in threes. Look three flags back.','訊號每三面旗重複一次。看看前三格的圖案。'):jars?(n===3?words[3]:t(['Heat makes water evaporate.','Tiny drops collect above the hills.','Heavy drops fall to the pond.'],['熱力令水蒸發。','小水滴在山上聚集。','水滴變重，落回池裏。'])[n]):t('The two bells are separate beats. Tap once for each picture.','中間兩個鈴鐺各佔一拍。每個圖案按一次。')
      run=k=>{
        if(k==='vent')return win()
        if(k==='relisten'){preview=-1;replaying=true;say(t('Read from 1 to 4. Your answer is safe.','由第 1 拍看到第 4 拍。之前的答案會保留。'));return}
        if(k==='nextBeat'){
         preview=(preview+1)%4
         say((preview+1)+' / 4 · '+names[order[preview]])
         sfx(['step','open','got'][order[preview]]);return
        }
        const key=+k.slice(-1)
        if(key!==order[n]){
         if(bells){
          const at=n+1;n=0;preview=at-1
          return miss(t('Check beat ','看看第 ')+at+t('. Start the four beats again when ready.',' 拍。準備好就重試這四拍。'))
         }
         return miss(names[key]+' · '+help())
        }
        n++;preview=-1;replaying=false
        if(n===order.length&&!jars)return win()
        yes(jars?words[n]:n+' / '+order.length+' · '+names[key])
      }
      say(flags?t('Look for a group of three.','找找三個一組的圖案。'):jars?t('Put on the lids as the water moves.','跟着水的旅程，逐個放好蓋子。'):t('The top row is the pattern. The bottom row is yours.','上面是樂譜，下面是你敲的節奏。'))
    }
    if(index===3){
      const rot=[0,0,0],ways=[2,4,2],ok=[1,2,1]
      const stop=()=>rot.findIndex((v,i)=>v!==ok[i])
      let leak=-1
      const pipe=i=>{
        const wet=stop()<0||i<stop(),r=(rot[i]+(i===2?1:0))*90
        const d=i===1?'M30 0V18Q30 30 42 30H60':'M30 0V60'
        const dirs=i===1?t(['North–east','East–south','South–west','West–north'],['北至東','東至南','南至西','西至北']):t(['Vertical','Horizontal'],['直向','橫向'])
        const desc=dirs[(r/90)%ways[i]]+(wet?t(' · Flowing',' · 有水'):leak===i?t(' · Leak',' · 漏水'):'')
        const water='<path d="'+d+'" stroke="#7c4930" stroke-width="26"/><path d="'+d+'" stroke="#f8cb76" stroke-width="20"/><path d="'+d+'" stroke="'+(wet?'#188ac0':'#a4643b')+'" stroke-width="13"/>'+
          (wet?'<path class="streamIn" d="'+d+'" stroke="#d2fffa" stroke-width="3.7" stroke-dasharray="6 4"/>':'')
        const splash=i===2?'M25 2Q30 16 36 2M17 8L13 13M42 9L46 13':'M2 24Q17 30 2 36M10 17L14 12M8 42L12 47'
        return b('pipe'+i,'<svg viewBox="0 0 60 60" role="img" aria-label="'+(i+1)+' · '+desc+'"><g transform="rotate('+r+' 30 30)" fill="none">'+water+'</g>'+
          (leak===i?'<path d="'+splash+'" stroke="#149ae2" stroke-width="4" stroke-linecap="round" fill="#57d7ee"/>':'')+'</svg>',wet?'right':leak===i?'mismatch':stop()===i?'picked':'',false,t('Turn channel ','轉動水槽 ')+(i+1)+' · '+desc)
      }
      copy=()=>prompt(t('Turn the channels. Can the water reach the wheel?','轉動水槽，水能流到水車嗎？'))+
       '<div class="qpipes"><strong>'+art('I18',34)+' →</strong>'+pipe(0)+pipe(1)+'<span></span><span></span>'+pipe(2)+
       '<span></span><span></span><strong aria-label="'+t('Water wheel','水車')+'">'+wordArt(10)+'</strong></div>'+
       b('pour',t('Let it flow','放水'),'primary')
      help=()=>t(['Turn the first piece sideways.','The bend must join left to bottom.','Point the last pipe straight down.'],['先把第一段轉成橫向。','彎角要把左邊和下方連起來。','最後一段要直通下方。'])[stop()]||t('Ready! Let it flow.','接好了！放水吧。')
      run=k=>{
        if(k==='pour'){
         leak=stop()
         return leak<0?win():miss(t('First leak at piece ','第一個漏水位在第 ')+(leak+1)+t('. ',' 段。')+help())
        }
        const i=Number(k.slice(-1));rot[i]=(rot[i]+1)%ways[i]
        leak=-1
        if(stop()<0)yes(help())
        else say(t('White dashes show the flowing water.','白色虛線表示水流。'))
      }
      say(t('Turn a piece a quarter turn with each tap.','輕按水槽，每次轉四分之一圈。'))
    }
    if(index===4){
      const data=[1,0,1,2,0,1],names=t(['Dots','Stripes','Plain'],['圓點','條紋','素面']),counts=[0,0,0]
      let n=0,crate=0,wrong=-1
      copy=()=>prompt(n<6?t('Which crate matches the big pear?','大梨子應該放進哪一箱？'):t('How many pears in the outlined crate?','框着的箱子裏有多少個梨子？'))+
       (n<6?'<div class="qpearPick">'+pear(data[n])+label((n+1)+' / 6')+(wrong>=0?'<span>≠</span>'+pear(wrong):'')+'</div>':'')+
       grid(3,arr(3,i=>n<6?b('crate'+i,names[i]+'<span class="pearCount">'+(counts[i]?pear(i).repeat(counts[i]):'<i>'+pear(i)+'</i>')+'</span>',wrong===i?'mismatch':''):
        tile(names[i]+label(pear(i).repeat(counts[i]))+(i<crate?'✓ '+counts[i]:i===crate?'?':''),i===crate?'picked':i<crate?'right':'')))+
       (n<6?'':grid(3,arr(3,i=>b('num'+(i+1),i+1))))
      help=()=>n<6?t('Look at the skin. This pear belongs with ','看看果皮。這個梨子的花紋是')+names[data[n]]:t('Count only the pears in the crate with a question mark.','只數有問號的箱子裏的梨子。')
      run=k=>{
        const i=Number(k.slice(-1))
        if(n<6){
         if(i!==data[n]){
          wrong=i
          return miss(names[i]+t(' won’t match this one. Compare the marks.','跟這個梨子不同。比較兩個梨子表面的花紋。'))
         }
         wrong=-1;counts[i]++;n++;yes(n<6?correct:t('Now label each crate.','現在為每箱配上數字。'))
        }else if(i!==counts[crate])miss(names[crate]+' · '+(i<counts[crate]?t('Count a little higher.','再數一數，還有多些。'):t('Too many. Count again.','太多了。重新數一次。')))
        else if(++crate===3)win();else yes()
      }
      say(t('Look for dots and stripes. A plain pear has no marks.','找圓點和條紋，素面梨子沒有花紋。'))
    }
    if(index===7){
      const sea=['★','🌊','●','🐚'],names=t(['Star','Wave','Dot','Shell'],['星星','波浪','圓點','貝殼'])
      const order=[1,0,3,2],src=[0,1,1,0,2,3,3,2],dst=[2,3,6,7]
      let n=0,error=false
      copy=()=>prompt(t('Reflect the picture across the dotted line.','以虛線為鏡面，映出左邊的圖案。'))+
       '<div class="qmirror">'+src.map((i,j)=>{
        const blank=dst.indexOf(j),orig=Math.floor(dst[n]/4)*4+3-dst[n]%4
        const show=hinted||error
        const known=blank<n,face=known?names[i]:blank===n?'?':t('Empty','空格')
        return '<div role="img" aria-label="'+((j%4)+1)+' · '+face+'" class="'+(j===orig&&show?'ref':n===blank?'pick'+(show?' paired':''):blank>n?'blank':'')+'">'+(blank>n?'·':blank===n?'?':sea[i])+'</div>'
       }).join('')+'</div>'+grid(4,arr(4,i=>b('glass'+i,icon(sea[i])+label(names[i]))))
      help=()=>t('The two outlined tiles are equally far from the line.','兩個框着的格子離虛線一樣遠。')
      run=k=>{
       error=Number(k.slice(-1))!==order[n]
       if(error)return miss(help())
       if(++n===4)win();else yes()
      }
      say(t('Start at the line. Count outwards on both sides.','從虛線開始，往兩邊數一數。'))
    }
    if(index===9){
      let n=0
      const dirs=t(['North','East','South','West'],['北','東','南','西']),answer=[3,1,3]
      const tasks=t(['Where does this wind come from?','Which way does it travel?','Which opening faces the incoming wind?'],['風從哪裏吹來？','風正往哪邊吹？','哪個風口朝向來風的方向？'])
      copy=()=>prompt(tasks[n])+tile(lessonArt.windRose(n,dirs))+grid(2,arr(4,i=>b('dir'+i,['↑','→','↓','←'][i]+' '+dirs[i])))+note((n+1)+' / 3')
      help=()=>t(['Find the pole on the left. The ribbon flies away from it.','Follow the loose end to the right.','Face the pole to catch the breeze.'],['看左邊的旗桿，絲帶從這邊飄出去。','看絲帶鬆開的一端，指向右邊。','風口要面向旗桿，才可以迎風。'])[n]
      run=k=>{if(Number(k.slice(-1))!==answer[n])return miss(help());if(++n===3)win();else yes()}
      say(t('North is at the top, just like your map. The arrow follows the wind.','跟地圖一樣，上方是北。箭嘴跟着風吹的方向。'))
    }
    if(index===10){
      const parts=[1,1,2],where=[-1,-1,-1]
      const total=x=>parts.reduce((sum,v,i)=>sum+(where[i]===x?v:0),0)
      const available=()=>where.indexOf(-1)
      let active=0
      const shape=i=>art(pictures[30+i],44)
      const side=t(['Left','Right'],['左盤','右盤'])
      copy=()=>prompt(t('Use all three patches. Make the trays balance.','用齊三塊補片，讓兩邊一樣重。'))+
       grid(3,arr(3,i=>b('patch'+i,icon(shape(i))+label('●'.repeat(parts[i]))+label(where[i]<0?t('Ready','待放'):side[where[i]]),i===active?'picked':'')))+
       lessonArt.scales(parts,where)+
       grid(2,arr(2,i=>b('pan'+i,side[i]+' · '+total(i))))+
       row(b('back',t('Lift patch','取回補片'),'',where[active]<0)+b('test',t('Check balance','檢查平衡'),'primary'))
      help=()=>t('Each dot is one unit. Try equal numbers of dots on both sides.','每點代表一份重量。試試令兩邊的圓點一樣多。')
      run=k=>{
        if(k==='test')return available()>=0?miss(t('Place every patch first.','先放好每塊補片。')):total(0)===total(1)?win(where[0]):miss(side[total(0)>total(1)?0:1]+t(' is heavier. Move one patch.','比較重。移動一塊補片。'))
        if(k.startsWith('patch')){active=Number(k.slice(-1));say(t('Choose a tray or lift this patch back out.','選一邊，或取回這塊補片。'));return}
        where[active]=k==='back'?-1:Number(k.slice(-1));if(available()>=0)active=available()
        say(available()<0?t('Check the balance or move a patch.','檢查平衡，或再移動補片。'):t('Choose a side for the selected patch.','選擇補片要放在哪一邊。'))
      }
      say(t('Select a patch, then a tray. Each dot weighs one.','先選補片，再選左右。每點代表一份重量。'))
    }
    if(prior.length){
      const before=quiet
      quiet=true
      try{for(const key of prior)apply(key)}finally{quiet=before}
    }
    draw()
  }
})()

