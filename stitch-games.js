// Exhibition pieces. The five-by-five motif is never resampled. The
// 8×8 wearable version has the same 25 squares inside a stitched frame.
const stitchGames=(()=>{
 const ids=['gallery','camp','loom']
 const patterns=['10001 11111 10101 01110 00100','00100 01110 11111 00100 01110','01100 11000 11001 11111 01110'].map(p=>p.replaceAll(' ','').split('').map(Number))
 const titles=[['Fern’s portrait','小蕨肖像'],['Pine badge','松樹布章'],['Moon flag','月亮旗']]
 const tones=[
  [[0,10,9,'Firelight','暖紅'],[9,10,4,'Chestnut','栗啡'],[7,10,8,'Lilac','丁香紫']],
  [[4,10,1,'Fir','松綠'],[9,2,0,'Ochre','赭石'],[11,5,10,'Lake','湖藍']],
  [[2,11,5,'Moonlight','月光'],[8,11,7,'Blossom','花瓣'],[5,7,10,'Dawn','天光']]
 ]
 const chart=id=>ids.indexOf(id)
 const name=id=>t(...titles[chart(id)])
 const colour=(id,dye)=>tones[chart(id)][dye]
 const theme=(id,dye)=>colour(id,dye).slice(0,3).map(n=>studioPalette[n])
 const pattern=id=>patterns[chart(id)]
 const selected=id=>S.wallThreads?.[chart(id)]||0
 const valid=(all,stamps)=>Array.isArray(all)&&all.length===3&&Array.from(all).every((n,i)=>
  Number.isInteger(n)&&n>=0&&n<3&&(!n||stamps?.includes(ids[i])))
 const pixels=(id,dye)=>{
  const [ink,bg,trim]=colour(id,dye)
  return Array.from({length:64},(_,n)=>{
   const i=n%8,j=n>>3
   if(i>0&&i<6&&j>0&&j<6)return pattern(id)[5*(j-1)+i-1]?ink:bg
   if(i===0||i===7||j===0||j===7)return i===j||i+j===7?11:trim
   return (i+j)%2===0?bg:trim
  })
 }
 function patch(code){
  if(typeof code!=='string'||!/^stitch-(gallery|camp|loom)-[0-2]$/.test(code))return null
  const [,id,n]=code.split('-')
  const stamps=pixels(id,+n)
  const icon='<svg role="img" aria-label="'+name(id)+'" width="122" height="122" viewBox="0 0 8 8" shape-rendering="crispEdges">'+stamps.map((v,i)=>'<rect x="'+i%8+'" y="'+(i>>3)+'" width="1" height="1" fill="'+studioPalette[v]+'"/>').join('')+'</svg>'
  return {labels:titles[chart(id)],id,icon,stamps}
 }
 function choices(id,dye,fn){
  return '<div class="threadTones">'+tones[chart(id)].map((r,i)=>{
   const [ink,bg,trim]=theme(id,i)
   const text=t(...r.slice(3))
   const motif='<span style="--ink:'+ink+';--base:'+bg+';--thread:'+trim+'"></span>'
   return fn('tone'+i,motif,text,(i===dye?'dyed ':'')+'stitchPick').replace('<button ','<button aria-pressed="'+(i===dye)+'" title="'+text+'" ')
  }).join('')+'</div>'
 }
 function shelf(root,r,back){
  const visible=r.game==='mosaic'&&worldClear(r)
  if(!visible)return
  const link=btn(name(r.id)+' · '+t('Change colours','配色')+' ›',()=>{
   if(root.isConnected&&worldClear(r))display(r,selected(r.id),back)
  })
  link.id='tapestryLink'
  root.append(link)
 }
 function display(r,dye,back=null){
  const again=()=>{
   if(!worldClear(r))return
   if(back){
    panel(name(r.id),'<div id="stampArt"></div>',[[t('Back','返回'),back],[t('Visit ','前往')+who(r),()=>visitVenue(r,false),'primary']],again)
    render($('stampArt'))
   }else render($('stampArt'))
  }
  function render(host){
   const id=r.id,profile=S,curr=slot
   const live=()=>host.isConnected&&host===$('stampArt')&&modal.open&&!preferences.open&&slot===curr&&profile===S&&worldClear(r)
   host.dispose?.()
   const desk=counterStage()
   const banner=()=>desk.window(624,254,name(id)+' · '+t(...colour(id,dye).slice(3)),'artBanner')
   const swatches=()=>choices(id,dye,(key,body,text,css)=>'<button data-tone="'+key[4]+'" aria-label="'+text+'" class="'+css+'">'+body+'</button>')
   const ready=()=>selected(id)===dye
   const redraw=()=>{
    host.innerHTML=banner()+swatches()+'<div class="frameTools"></div>'
    const panel=host.querySelector('.frameTools')
    const hang=btn(ready()?t('✓ On display','✓ 已掛好'):t('Hang up','掛在牆上'),()=>{
     if(!live()||!hang.isConnected||ready())return
     const list=Array.from(S.wallThreads||[0,0,0])
     list[chart(id)]=dye
     if(!valid(list,S.stamps))return
     if(list.some(Boolean))S.wallThreads=list
     else delete S.wallThreads
     if(!save())return
     refresh();redraw();sfx('got')
    })
    hang.id='hangThread';hang.disabled=ready()
    const send=btn(t('Try in Studio','帶到創作室')+' ›',()=>{
     if(!live()||!send.isConnected)return
     patchDesk('stitch-'+id+'-'+dye,()=>display(r,dye,back||(()=>modelShelf(r))))
    },'primary')
    send.id='sendThread'
    panel.append(hang,send)
    for(const b of host.querySelectorAll('[data-tone]'))b.onclick=()=>{
     if(!live()||!b.isConnected||+b.dataset.tone===dye)return
     dye=+b.dataset.tone
     redraw()
     host.querySelector('.dyed').focus({preventScroll:true})
    }
    desk.decorate(host,(pen,j,w,h,t)=>stitchBanner(pen,id,dye,t))
   }
   redraw()
  }
  if(back)again()
  else render($('stampArt'))
  return ()=>dye
 }
 return {ids,chart,pattern,theme,selected,name,valid,pixels,patch,display,choices,shelf}
})()

function portTiles(a){
 const {id}=a.r,pattern=stitchGames.pattern(id),marks=Array(25).fill(0),desk=counterStage()
 const total=pattern.reduce((a,b)=>a+b)
 const left=()=>marks.filter((n,i)=>n!==pattern[i]).length
 const painted=()=>marks.filter((n,i)=>n&&pattern[i]).length
 let dye=stitchGames.selected(id),preview
 function view(){
  const [ink,base,thread]=stitchGames.theme(id,dye)
  const style='--ink:'+ink+';--base:'+base+';--thread:'+thread
  const coords=i=>String.fromCharCode(65+i%5)+(1+(i/5|0))
  const sample=pattern.map((n,i)=>n?coords(i):null).filter(Boolean).join(', ')
  const chart=desk.window(288,322,stitchGames.name(id)+' · '+sample,'tinyPattern')
  const swatches=stitchGames.choices(id,dye,a.btn)
  const squares=marks.map((n,i)=>{
   const axis=coords(i)
   return a.btn(i,'<i></i>',axis+' · '+(n?t('Coloured','已上色'):t('Blank','空白')),
    't'+n+(a.help&&pattern[i]!==n?' suggest':'')).replace('<button ','<button aria-pressed="'+!!n+'" ')
  }).join('')
  const excess=marks.filter((v,i)=>v&&!pattern[i]).length
  return {
   prompt:t('Copy. Tap to erase.','照圖畫，再點擦掉。'),
   board:'<div class="sewing" style="'+style+'"><div class="myPattern">'+chart+swatches+'</div><div class="portTiles">'+squares+'</div></div>',
   hint:excess?t('Erase dotted stitches.','擦掉有點點邊框的色格。'):t('Fill dotted squares.','填上有點點邊框的格子。'),
   status:painted()+'/'+total,reply:excess?t('Extra squares to erase','多畫了，要擦掉')+' × '+excess:''
  }
 }
 return {
  view,
  choose(key){
   if(key.startsWith('tone')){dye=+key[4];return}
   const n=+key
   if(!(n>=0&&n<25))return
   marks[n]=1-marks[n]
   if(!left())return a.finish()
  },
  decorate:host=>desk.decorate(host,(k,i,w,h,t)=>stitchSample(k,id,dye,t)),
  mount(host,run,live){
   // Only capture the thread grid. Start on a plain square to add, or a
   // filled one to erase. A click, keyboard press, or gamepad also works.
   let hand=null
   const square=b=>{
    const e=b?.closest('.portTiles button')
    return e&&host.contains(e)?+e.dataset.play:null
   }
   const move=e=>{
    if(!hand||hand.id!==e.pointerId||!live())return
    const n=square(document.elementFromPoint(e.clientX,e.clientY))
    if(n==null||hand.n===n)return
    const u=hand.n%5,v=hand.n/5|0,dx=n%5-u,dy=(n/5|0)-v,len=Math.max(Math.abs(dx),Math.abs(dy))
    for(let j=1;j<=len;j++){
     const i=5*(v+Math.round(j*dy/len))+u+Math.round(j*dx/len)
     if(hand&&marks[i]===hand.tone&&live())run(String(i))
    }
    if(hand)hand.n=n
   }
   host.addEventListener('pointerdown',e=>{
    const n=square(e.target)
    if(n==null||hand||!live()||e.button!==0)return
    host.setPointerCapture(e.pointerId)
    hand={id:e.pointerId,tone:marks[n],n}
    run(String(n))
   })
   host.addEventListener('pointermove',move)
   for(let type of ['lostpointercapture','pointerup','pointercancel'])host.addEventListener(type,e=>{
    if(!hand||hand.id!==e.pointerId)return
    if(type==='pointerup')touchEcho(e)
    hand=null
   })
  },
  firstClear(){
   if(!dye)return
   const list=Array.from(S.wallThreads||[0,0,0])
   list[stitchGames.chart(id)]=dye;S.wallThreads=list
  },
  souvenir(host){
   dye=preview?.()??dye
   preview=stitchGames.display(a.r,dye)
  }
 }
}
