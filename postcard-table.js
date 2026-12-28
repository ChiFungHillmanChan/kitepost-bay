// Six real cut-outs from the owned card. The first three cards also preserve
// ride-specific colours, sight lines and passenger seats in parkArt.postcard.
const postcardTable=(()=>{
 const ids=['wheel','lantern','boat','coaster','ship']
 const owned=(i,state=S)=>!!state.rides?.cards?.[ids[i]]
 const label=()=>t('Postcard table','明信片拼圖')
 const whole='012345'
 // A partial arrangement is a permutation of six single-digit positions.
 function valid(s){
  const v=s.cuts
  const good=n=>Number.isInteger(n)&&n>=0&&n<5&&owned(n,s)
  if(v===undefined)return true
  return !!v&&Array.isArray(v.done)&&v.done.length<=5&&v.done.every(good)&&new Set(v.done).size===v.done.length&&
   Array.isArray(v.rows)&&v.rows.length===5&&Array.from(v.rows).every((code,i)=>code===null||good(i)&&typeof code==='string'&&[...code].sort().join('')===whole)&&
   (v.pin===undefined||v.done.includes(v.pin))
 }
 function store(fn){
  if(protectedSlot)return false
  const book=S.cuts??={done:[],rows:Array(5).fill(null)}
  fn(book)
  return save()
 }
 const openLabel=i=>parkArt.cardNames()[i]
 function cover(i){
  return '<div class="realCard" role="img" aria-label="'+openLabel(i)+'">'+parkArt.postcard(i)+'</div>'
 }
 function link(){
  return '<div class="center"><button id="cardTableLink">'+icon('book',30)+' '+label()+' · '+(S.cuts?.done.length||0)+'/5</button></div>'
 }
 function choose(){
  const rows=ids.map((id,i)=>{
   const v=S.cuts,earned=owned(i),done=v?.done.includes(i),r=v?.rows[i]
   const action=earned?r?t('Continue','繼續'):done?t('View','欣賞'):t('Piece it together','拼起來'):t('Ride to earn','乘坐遊戲收集')
   const name=earned?openLabel(i):parkArt.title()[id]
   const pic=earned?cover(i):'<div class="ticketVacant">'+(i===0?parkArt.cabin(2):i===1?parkArt.lamp(0,1):i===2?parkArt.duck():pierArt.badge(id))+'</div>'
   return shoreGames.b(i,pic+'<span>'+(v?.pin===i?'★ ':done?'✓ ':'')+name+'</span><small>'+action+'</small>')
  })
  shoreGames.show(label()+' · '+(S.cuts?.done.length||0)+'/5',
   shoreGames.note(t('Choose a park card to mend. Display a finished picture in your cottage.','選一張樂園明信片，拼好後可以在小屋展示。'))+'<div class="cardChoices">'+rows.join('')+'</div>'+shoreGames.b('letters',t('Tess’s sign shop','阿青的招牌小攤')+(townLife.signOnDisplay()?' · '+clubGames.spelling(townLife.signOnDisplay()):'')),
   k=>{
    if(k==='letters')return townLife.stallSigns()
    const i=+k
    if(!owned(i))return shoreRooms.road(ids[i],2)
    if(S.cuts?.rows[i])return puzzle(i)
    if(S.cuts?.done.includes(i))return finish(i)
    begin(i)
   },[[t('Travel album','旅行相簿'),travelAlbum],shoreGames.quit()],choose)
 }
 function begin(i){
  if(!owned(i))return choose()
  // A short illustrated rearrangement. A new shuffle on replay.
  const a=['135042','345201','251403','403152','240531']
  const code=a[(i+Math.floor(Math.random()*a.length))%a.length]
  if(store(v=>v.rows[i]=code))puzzle(i)
 }
 function finish(i,reward=0){
  const pinned=S.cuts?.pin===i
  const page=()=>shoreGames.show('✓ '+openLabel(i)+(reward?' · +'+reward+' XP':''),cover(i)+shoreGames.note(pinned?
   t('Your cottage has a new picture. You can swap it at this table.','小屋掛好了這張畫。想換一張？隨時回來這裏。'):
   t('The picture is whole again. Want it on your wall?','拼好了！想掛在小屋牆上嗎？'))+
   '<div class="repairBar">'+shoreGames.b('again',t('Mix again','重新洗牌'))+
   shoreGames.b('hang',pinned?t('Visit my cottage','回小屋'):t('Display at home','掛在小屋'),true)+'</div>',k=>{
    if(k==='again')return begin(i)
    if(pinned)return enterRoom('cottage')
    if(S.cuts?.done.includes(i)&&store(v=>v.pin=i)){sfx('got');refresh();finish(i)}
   },[[label(),choose],shoreGames.quit()],page)
  page()
 }
 function puzzle(i,pick=-1,tips=false,preview=false){
  const code=S.cuts?.rows[i],event=town.ticket('cardPuzzle:'+i)
  if(!code||!owned(i))return choose()
  const {show,note,b}=shoreGames
  const card=parkArt.postcard(i),n=[...code].filter((v,j)=>+v===j).length
  const [,w,h]=card.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)
  const dx=+w/3,dy=+h/2
  // Cut the original SVG in its own coordinate system. The ferris wheel,
  // carousel and two pier scenes use different postcard proportions.
  const cut=v=>card.replace(/viewBox="[^"]+"/,'viewBox="'+[dx*(v%3),dy*Math.floor(v/3),dx,dy].join(' ')+'"')
  const where=v=>t(['top left','top middle','top right','bottom left','bottom middle','bottom right'][v],['左上','中上','右上','左下','中下','右下'][v])
  const rows=[...code].map((v,j)=>{
   const fixed=+v===j
   const aria=where(j)+t(' · piece for ',' · 圖塊原位是')+where(v)
   return '<button aria-label="'+aria+'" data-bay="'+j+'" aria-pressed="'+(pick===j)+'" class="'+(fixed?'settled':'')+(tips&&pick===+v?' joinMe':'')+'"><span class="postCut">'+cut(+v)+'</span>'+
    (tips||fixed?'<b>'+(fixed?'✓':+v+1)+'</b>':'')+'</button>'
  })
  const sentence=pick===-1?t('Choose a piece. Pick a second piece to swap.','選一塊，再選另一塊，就可以互換。'):
   t('Selected ','已選擇')+where(pick)+t('. Pick its partner or tap again to let go.','。再選一塊交換，或點原位放下。')
  show(openLabel(i)+' · '+n+'/6',note(sentence)+(preview?cover(i):'')+
   '<div class="cardCuts" style="--ratio:'+(dx/dy)+'">'+rows.join('')+'</div>'+
   (tips?note(t('The numbers show where each piece belongs. Read from left to right, top row first.','數字是每塊的原位。先排上行，再排下行，從左到右。')):'')+
   '<div class="repairBar">'+b('show',preview?t('Hide example','收起原圖'):t('See example','看原圖'),preview)+
   b('tip',tips?t('Hide numbers','隱藏數字'):t('Show numbers','顯示數字'),tips)+'</div>',
   k=>{
    if(S.cuts?.rows[i]!==code)return
    if(k==='show')return puzzle(i,pick,tips,!preview)
    if(k==='tip')return puzzle(i,pick,!tips,preview)
    const slot=+k
    if(pick<0||pick===slot)return puzzle(i,pick===slot?-1:slot,tips,preview)
    const a=[...code]
    ;[a[pick],a[slot]]=[a[slot],a[pick]]
    const next=a.join(''),won=next===whole
    if(S.cuts?.rows[i]!==code)return
    if(won){
     const first=!S.cuts.done.includes(i)
     if(!town.round(event,first,()=>{
      S.cuts.rows[i]=null
      if(first)S.cuts.done.push(i)
     }))return
     sfx('got');return finish(i,first?10:3)
    }
    if(!store(v=>v.rows[i]=next))return
    puzzle(i,-1,tips,preview)
   },[[label(),choose],shoreGames.quit()],()=>puzzle(i,pick,tips,preview))
 }
 return {choose,link,label,valid,finish}
})()
