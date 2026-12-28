// Two artists can choose either half first. The folded paper sea is one
// drawing all the way through the puzzle. Only the four chosen panes persist.
const glassPier=(()=>{
 const booth={id:'ticketClaw',x:31.359,z:13.128,front:[31.359,14.685],local:true}
 const bench={id:'littlePier',x:18,z:11.379,front:[18,12.935],local:true}
 // Leave the hinge unobstructed until its star has been collected.
 const openBench=()=>S.n>=8||present(23)&&(S.n>=7||!!S.craft?.pane)
 const names=()=>[t('Ticket window','售票亭'),t('Pocket pier','小小碼頭')]
 const desk=()=>shoreGames.open('pierTickets')
 function pins(pin){
  if(S.club?.lens)return
  const [tickets,light]=names()
  pin(booth,'<span>'+art('I25',22)+'</span> '+tickets,tickets+' · '+t('Free','免費'),'person stopPin shoreCounter',2.866,desk)
  if(openBench())pin(bench,'<span>'+chimeMark(0,23)+'</span> '+light,light+' · '+t('Make a string of lights','串起一排彩燈'),'person stopPin shoreCounter',4.964,play)
 }
 function lights(){
  return Array.from(S.craft?.lights||'',c=>shoreGlass[+c])
 }
 function stage(colors,beats){
  const lamp=(j)=>{
   const tint=colors[j],x=121+50*j,y=(j===0||j===3)?38:48
   return '<g transform="translate('+x+' '+y+')"><path d="M0 -23V-7" stroke="#744553" stroke-width="3"/>'+
    '<g class="pearlPendant" data-note="'+j+'"><path d="M-6 -5L-20 0V22L0 36L20 22V0L6 -5" fill="'+(tint||'#58608c')+'"/>'+
    '<path d="M-16 3L-12 2V19L-2 28" fill="none" stroke="#fff6d9" opacity=".74"/><rect x="-8" y="-10" width="16" height="7" rx="2" fill="#ffc14c"/>'+
    (tint?'<g transform="translate(-12 1)">'+chimeMark(+beats[j],24)+'</g>':'<circle cx="1" cy="14" r="4" fill="none" stroke="#fff" stroke-width="2"/>')+
    '</g></g>'
  }
  let drawing='<svg viewBox="0 0 394 109" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><rect width="394" height="109" fill="#384b84"/>'+
   '<path d="M0 80Q29 38 94 75Q126 100 177 86Q211 74 255 78T394 59V119H0Z" fill="#507fa0"/><path d="M0 93Q34 84 73 90T134 91Q208 81 269 90T395 91V110H0Z" fill="#24a5b4"/>'+
   '<path d="M19 13q6-1 5-9q1 8 6 9q-4 1-6 7q0-6-5-7M270 9l2 4 5 1-5 2-2 6-2-6-5-2 5-1ZM345 9l2 5 4 1-5 2-1 4-2-5-5-1 5-1" fill="#ffe38a"/>'+
   '<path d="M50 5Q193 53 347 5" stroke="#eda54e" stroke-width="4" fill="none"/>'+
   '<g stroke="#452e47" stroke-width="2.5">'+[0,1,2,3].map(lamp).join('')+'</g>'+
   '<path d="M32 99L54 51L76 99" stroke="#f3555e" stroke-width="8" fill="none"/>'+
   '<g transform="translate(54 52)"><g class="pearlSpokes"><circle r="32" fill="none" stroke="#ffde6b" stroke-width="5"/>'
  for(let i=0;i<8;i++)drawing+='<g transform="rotate('+i*45+')"><path d="M0 0V-33" stroke="#fff4c7" stroke-width="2"/><circle cy="-32" r="8.8" stroke="#4c3049" stroke-width="2" fill="'+['#ff6d81','#f9bd40','#b286e3','#94e3ce'][i%4]+'"/><circle cy="-34" r="4" fill="#fff6dd"/></g>'
  return drawing+'<circle r="11" fill="#fff3cc" stroke="#f58563" stroke-width="4"/><path d="M0 -8L2 -3L9 -2L3 2L5 8L0 4L-6 8L-3 1L-9 -2L-2 -3Z" fill="#df5258"/></g></g>'+
   '<g stroke="#412744" stroke-width="3"><g class="pearlPony"><path d="M315 57Q304 37 293 48L286 66Q297 56 303 70L314 73" fill="#fa6685"/>'+
   '<path d="M340 42Q340 25 356 30L369 44L351 56Z" fill="#f289a8"/>'+
   '<path d="M353 55Q344 67 354 76L366 82L359 89L338 77H325L315 90L305 85L313 72Q301 49 340 49Q351 48 352 37L347 26L360 30Q377 25 378 46Q391 51 383 58Q380 64 360 56Z" fill="#fff2c3"/>'+
   '<path d="M318 51L342 49L339 63L330 69Q321 67 318 51Z" fill="#f0496a"/><path d="M304 87Q332 104 369 86L371 92Q330 112 300 94Z" fill="#ffc145"/>'+
   '<path d="M373 44L365 57M352 46L363 55" stroke="#279f9e" stroke-width="4"/><circle cx="367" cy="40" r="3" fill="#413556"/><circle cx="330" cy="58" r="3" fill="#ffce3b" stroke="none"/></g></g>'+
   '<path d="M98 97L132 97M131 103H154M161 96H192M215 98H249M251 104H277M269 93H285" stroke="#c2ffef" stroke-width="2"/></svg>'
 }
 function play(){
  let made=[],choice=-1,other=-1,revision=0,closed=false,showHelp=false
  const who=S,seat=slot,duo=crew.on,code=shoreGames.get('pane'),beats=shoreGames.get('beats')
  const live=()=>S===who&&seat===slot&&modal.open&&!preferences.open&&!closed
  function show(){
   const title=names()[1]
   const cols=t(['Cherry','Orange','Butter','Mint','Sea','Plum','Rose','Milk'],['櫻桃','橙','牛油','薄荷','海藍','梅紫','玫瑰','牛奶'])
   const notes=t(['Shell','Bell','Star'],['貝殼','鈴鐺','星星'])
   const pos=t(['Left edge','Left middle','Right middle','Right edge'],['左外格','左內格','右內格','右外格'])
   const task=duo?t('Pick one each. Fold the window. Which two panes touch?', '每人選一格。把窗對摺，哪兩格會碰在一起？'):t('Pick one on each side. Which panes touch when folded?', '左右各選一格。對摺時，哪兩格會碰在一起？')
   panel(title,'<div id="paperWindow"><div class="pearlSky"></div><p class="pearlOrder">'+task+'</p>'+
    '<div class="lightTable"><div class="glassArtists"><b>'+(duo?'P1':t('Left','左'))+' · A D</b><b>'+(duo?'P2':t('Right','右'))+' · ← →</b></div><div id="pierGlass"></div></div>'+
    '<div id="lightReply" role="status" aria-live="polite"></div></div>',
    [[t('Show me','提示'),()=>{showHelp=!showHelp;update()}],
     [t('Undo','復原'),()=>{if(choice<0)made.pop();choice=other=-1;revision++;update()}],
     [t('Hang the lights','掛起彩燈'),()=>{
       if(!live()||made.length!==4)return
       closed=true
       shoreGames.apply('lights',made.map((i,r)=>glassCell(code,i,r)).join(''))
      },'primary']],show)
   const node=$('paperWindow'),tiles=$('pierGlass'),status=$('lightReply'),buttons=$('actions').querySelectorAll('button')
   const act=col=>{
    if(!node.isConnected||!live()||made.length===4)return
    if(col===choice){choice=other=-1}
    else if(choice<0||Math.floor(choice/2)===Math.floor(col/2)){choice=col;other=-1}
    else if(choice+col!==3){other=col}
    else{
     sfx('clink',+beats[made.length])
     made.push(Math.min(col,choice));choice=other=-1;revision++
    }
    update()
   }
   function update(){
    if(!node.isConnected)return
    const row=made.length,done=row===4
    node.classList.toggle('lit',done)
    node.classList.toggle('folding',row>0||choice>=0)
    const shades=made.map((v,i)=>shoreGlass[glassCell(code,v,i)])
    node.querySelector('.pearlSky').innerHTML=stage(shades,beats)
    const focus=Number(document.activeElement?.dataset?.prism??-1)
    const next=[]
    for(let r=0;r<4;r++)for(let i=0;i<4;i++){
     const hue=glassCell(code,i,r)
     const used=r<row&&(made[r]===i||made[r]===3-i)
     const here=r===row
     const lit=here&&choice===i
     const help=here&&showHelp&&i===(choice<0?0:3-choice)
     const no=here&&other===i
     const label=t('Row ','第 ')+(r+1)+t(' · ',' 行 · ')+pos[i]+' · '+cols[hue]+' · '+(hue+1)+(used?t(' · Lit',' · 已亮起'):'')
     const cls=used?'bright':here?lit?'pick':no?'no':help?'guide':'':'dim'
     next.push('<button data-prism="'+(4*r+i)+'" class="'+cls+'" aria-label="'+label+'" aria-pressed="'+(lit||used)+'" style="--pane:'+shoreGlass[hue]+'" '+(here?'':'disabled')+'>'+
      (used?chimeMark(+beats[r],30):'<b>'+(hue+1)+'</b>'+(lit?'<i>✓</i>':no?'<i>×</i>':''))+'</button>')
    }
    tiles.innerHTML=next.join('')
    let text=done?t('Ready! Hang your lights.','四盞燈都亮了，掛起來吧！'):
     other>=0?t('Try the other one on that side.','試試同一邊的另一格。'):
     showHelp?t('Try ','試試')+pos[choice<0?0:3-choice]+t('. Match the edges.','。外對外，內對內。'):
     choice>=0?t('Light its mirror on the ','請在')+(choice<2?t('right.','右邊找出它的倒影。'):t('left.','左邊找出它的倒影。')):
     t('Match a pair to light the ','配成一對，點亮')+notes[+beats[row]]+t('.','。')
    status.textContent=(done?'✓ ':row+1+' / 4 · ')+text
    buttons[0].disabled=done;buttons[0].setAttribute('aria-pressed',String(showHelp))
    buttons[1].disabled=!row&&choice<0;buttons[2].disabled=!done
    if(focus>=0){
     const col=choice<0?focus%4:(choice<2?2:1)
     ;(done?buttons[2]:tiles.children[row*4+col])?.focus({preventScroll:true})
    }
   }
   update()
   sharedKeys(tiles,'[data-prism]',live,b=>act(+b.dataset.prism%4),()=>revision)
   node.key=k=>{
    if(made.length===4)return false
    const column=['a','d','arrowleft','arrowright'].indexOf(k)
    if(column<0)return false
    act(column);return true
   }
   node.pad=(which,press)=>{
    if(made.length===4||!live()||!node.isConnected)return false
    const left=press(14)||press(18),right=press(15)||press(19)
    if(!left&&!right)return false
    const team=duo?which:choice<2?1:0
    act((!duo&&choice<0?0:team*2)+(right?1:0))
    return true
   }
  }
  show()
 }
 return {pins,booth,bench,desk,openBench,play,names,lights}
})()
