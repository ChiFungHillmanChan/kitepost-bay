// Nine visible choices. The card contains no player ID, name or progress.
// Digits 1–9 and A–C stand for palette entries 0–11 in the same order as
// the mirror. A zero in the internal glasses slot means no frames.
const facePass=(()=>{
 const alphabet='123456789ABC'
 const LIMIT=[6,12,12,8,6,6,7,12,6]
 const fields=['skin','hair','hairStyle','eyes','iris','mouth','rims','paint','pin']
 function code(a){
  const entries=fields.map(k=>k==='rims'?(a.glasses?1+(a.rims||0):0):a[k]||0)
  if(entries.some((n,i)=>!Number.isInteger(n)||n<0||n>=LIMIT[i]))return ''
  return entries.map(n=>alphabet[n]).join('').match(/.{3}/g).join(' ')
 }
 function parse(text){
  if(typeof text!=='string'||!/^[1-9a-cA-C\s-]{9,23}$/.test(text))return
  const flat=text.replace(/[\s-]/g,'').toUpperCase()
  if(flat.length!==9)return
  const v=Array.from(flat,x=>alphabet.indexOf(x))
  if(v.some((n,i)=>n<0||n>=LIMIT[i]))return
  const a=Object.fromEntries(fields.map((k,i)=>[k,v[i]]))
  a.glasses=a.rims>0
  a.rims=Math.max(0,a.rims-1)
  return a
 }
 function guest(code){
  const n=code.startsWith('!')?Number(code.slice(1,3))+65:code.charCodeAt(0)
  const a={skin:[0,2,1,3,2,4][n%6],hair:[0,1,2,4,5,1][n%6],
   hairStyle:(n*7+Math.floor(n/6))%12,eyes:[0,4,5,2,6,3,7][n%7],mouth:[0,3,4,1,2,0,1,3,5][n%9]}
  if(n%4===0)a.pin=1+n%5
  if(n%9===0){a.glasses=true;a.rims=Math.floor(n/9)%6}
  return a
 }
 // A printable strip of face ideas shared by the mirror and field guide.
 const gallery=[
  [0,0,0,0,0,0,0,1,0],[1,4,1,1,2,4,0,0,3],[4,11,2,7,3,2,0,4,5],
  [5,2,3,2,3,5,3,1,4],[3,8,4,4,1,1,0,3,2],[2,5,5,5,5,3,5,11,0],
  [1,7,6,4,2,1,0,2,1],[4,6,7,5,4,2,0,5,5],[3,1,8,7,3,0,1,6,3],
  [0,9,9,6,5,5,4,9,0],[2,10,10,3,2,4,6,7,2],[5,3,11,0,1,3,2,1,4]
 ].map(row=>parse(row.map(n=>alphabet[n]).join('')))
 const title=()=>t('Face code','外貌碼')
 function card(el,p){
  const cv=document.createElement('canvas')
  cv.width=1200;cv.height=795
  const q=cv.getContext('2d'),{box,oval,line,star}=teaInk(q)
  const a=guestAvatar({...p,hatStyle:2}),ink='#4d3041',deep='#165b61',honey='#ffbb42',navy='#155b65',red='#db573e'
  const words=(text,x,y,px,w,col=ink,font='system-ui, sans-serif')=>{
   q.textAlign='center';q.font='800 '+px+'px '+font;q.fillStyle=col
   q.fillText(text,x,y,w)
  }
  box(ink,0,0,1200,795);box(deep,9,9,1182,777);box('#fff2d1',21,21,1158,753)
  for(let j=0;j<22;j++){
   const x=56+j*51
   line(j%2?red:'#76b7c2',x,51,x+34,51,10)
  }
  star(99,114,33,honey);star(1101,114,33,honey)
  words(t('KITEPOST BAY','風箏灣')+'    /    '+title(),600,132,52,795,navy)
  const host=document.createElement('div')
  host.hidden=true;el.append(host)
  for(const [j,turn] of [3.4,0,.6].entries()){
   const centre=239+361*j
   box('#a26040',centre-169,171,338,358);box(['#fff1bc','#c9f2e6','#f6d4de'][j],centre-163,177,326,346)
   box(j===1?'#9addc9':'#ffe3a5',centre-163,452,326,71)
   const v={avatar:{...a,studioTurn:[3,0,1][j]},jacket:'#228192'}
   castView(host,v,0,turn,'still')
   const pic=host.firstChild
   q.imageSmoothingEnabled=pic.width>200
   q.drawImage(pic,centre-191,157,382,382)
  }
  host.remove()
  q.setLineDash([11,9]);line('#b0744f',67,562,1133,562,4);q.setLineDash([])
  for(let j=0;j<3;j++){
   const x=249+351*j
   box(navy,x-155,592,310,94)
   words(code(p).split(' ')[j],x,666,78,219,'#fff9d2','monospace')
   for(let s of [-1,1])oval(honey,x+s*125,639,7)
  }
  words(t('Studio   /   My look   /   Face code','設計室    /    我的造型    /    外貌碼'),600,741,33,1065)
  cv.role='img'
  cv.setAttribute('aria-label',title()+' · '+code(p))
  el.replaceChildren(cv)
  return cv
 }
 function book(p,back,use,value='',notice=false){
  const h='<div id="faceCard"><div><div id="faceProof"></div><button id="faceExport">'+t('Save picture','儲存圖片')+'</button></div>'+
   '<div class="facePanel"><b>'+title()+'</b><code id="faceDigits">'+code(p)+'</code>'+
   '<p>'+t('Keep this card for another visit. It brings back your face and hair. Clothes have their own codes.','留起這張卡，下次用它找回外貌和髮型。服裝有自己的造型碼。')+'</p>'+
   '<label for="faceInput">'+t('Try a face','試用外貌碼')+'</label><input id="faceInput" maxlength="23" spellcheck="false" autocomplete="off" autocapitalize="characters" placeholder="111 111 111">'+
   '<div id="faceAlert" role="status"></div></div></div><div id="faceSamples"></div>'
  const submit=()=>{
   const choice=parse($('faceInput').value)
   if(!choice){
    $('faceAlert').textContent=t('Check each group of three. Use 1 to 9 or A to C, just as they appear on the card.','每組有三格。請依照卡上的排列，輸入 1 至 9 或 A 至 C。')
    $('faceInput').setAttribute('aria-invalid','true')
    $('faceInput').focus();return
   }
   use(choice)
  }
  panel(title(),h,[[t('Back to the mirror','返回鏡子'),back],[t('Try in mirror','在鏡前試試'),submit,'primary']],()=>book(p,back,use,$('faceInput').value,!!$('faceAlert').textContent))
  const input=$('faceInput'),proof=card($('faceProof'),p)
  input.value=value
  input.oninput=()=>{$('faceAlert').textContent='';input.removeAttribute('aria-invalid')}
  input.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing){e.stopPropagation();e.preventDefault();submit()}
  }
  $('faceExport').onclick=()=>{
   const a=document.createElement('a')
   a.download='Kitepost-Face-'+code(p).replace(/ /g,'-')+'.png'
   a.href=proof.toDataURL('image/png')
   a.click()
  }
  if(notice)submit()
  gallery.forEach((p,i)=>{
   const a=guestAvatar({...p,hatStyle:2}),word=t(...salon.cuts[i])
   const el=btn(salonPortrait({avatar:a,jacket:a.shirt},74)+'<span>'+word+'</span>',()=>{
    input.value=code(p);input.oninput()
    for(const b of $('faceSamples').children)b.setAttribute('aria-pressed',String(el===b))
    input.select();input.scrollIntoView({block:'center'})
   })
   el.setAttribute('aria-label',word+' · '+code(p))
   el.setAttribute('aria-pressed',String(code(p)===value))
   $('faceSamples').append(el)
  })
 }
 return {code,parse,book,title,guest,gallery}
})()
