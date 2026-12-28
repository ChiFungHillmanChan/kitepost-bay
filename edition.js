// A print you can actually read. The small page and the saved print share
// the same drawing. A full-size text transcript stays available alongside.
function openEdition(r,rows,back,large=false){
 const id=r.id,title=editionName(r)
 const again=()=>openEdition(r,rows,back,page.classList.contains('transcript'))
 const h='<section id="wordEdition" class="in-'+id+'">'+
 '<div id="editionProof"><canvas width="1536" height="'+(262+rows.length*207)+'" role="img" aria-label="'+title+'"></canvas></div>'+
 '<div class="editionText">'+rows.map((row,n)=>'<div><span><span>'+row[0]+' · '+row[1]+'</span> <span>'+row[2]+' · '+row[3]+'</span></span><div class="pastPhrase">'+relayPhrase(row)+'</div></div>').join('')+'</div>'+
 '<div id="editionDone" role="status" class="note"></div><div id="editionCast" aria-hidden="true"><div></div><div></div></div></section>'
 panel(title,h,[
  [t('Back','返回'),back],[t('Larger text','放大文字'),read],[t('Keep PNG','儲存圖片'),keep,'primary']
 ],again)
 const page=$('wordEdition'),proof=$('editionProof'),pic=proof.firstChild
 const note=$('editionDone'),figures=[...$('editionCast').children],switchView=$('actions').children[1]
 const owner=S
 castView(figures[0],lifeStyle(),0,.16,'cheer')
 castView(figures[1],crew.on?crew.look():{little:r.d-6},0,-.16,'wave')
 const sprites=figures.map(el=>el.firstChild)
 switchView.id='readLarge'
 switchView.setAttribute('aria-pressed','false')
 if(large)read()
 function read(){
  const large=page.classList.toggle('transcript')
  switchView.setAttribute('aria-pressed',String(large))
  switchView.textContent=large?t('See page','看圖畫'):t('Larger text','放大文字')
  modal.scrollTop=0
 }
 function keep(){
  if(!page.isConnected||owner!==S||!modal.open||preferences.open)return
  const a=document.createElement('a')
  a.href=pic.toDataURL('image/png')
  a.download='Kitepost-'+id+'-'+rows.length+'.png'
  a.click()
  const img=document.createElement('img')
  img.src=a.href;img.alt=title
  note.replaceChildren(t('Keep the file or press and hold the page.','可儲存檔案，或長按圖畫保留。'),img)
  note.scrollIntoView({block:'nearest'})
 }
 const k=portInk(pic.getContext('2d'))
 const {c,ink,milk,red,coral,rose,ice,blue,teal,sky,night,berry,green,fir,plum,tan,wood,gold,path,line,oval,dot,ring,rect,put,print,streak,spark,star,grad}=k
 const W=pic.width,H=pic.height
 const [col,pale,edge]=id==='press'?['#7a3844','#fff0d1','#e36449']:id==='signal'?['#214672','#e5fbff',teal]:['#5c387c','#fcf1ff','#a54672']
 rect(0,0,W,H,col,0,null);rect(18,18,W-36,H-36,pale,25,gold,6)
 rect(40,41,W-80,176,col,17,null)
 for(let x=52;x<W-58;x+=34){
  rect(x,H-43,23,11,(x-52)%68?blue:red,3,null)
 }
 for(let i=0;i<2;i++){
  const side=i?1329:207
  oval(side,192,87,13,'#241e4288',null)
  for(let n=0;n<8;n++){
   const x=(i?W-78:78)+(i?-1:1)*n*42
   spark(x,77+(n*57)%86,1.5,n%2?ice:gold)
  }
  const actor=sprites[i]
  c.imageSmoothingEnabled=actor.width>100
  const w=201,h=w*actor.height/actor.width
  c.drawImage(actor,side-w/2,194-h*(actor.width>100?.928:.89),w,h)
 }
 c.imageSmoothingEnabled=true
 print(title,768,106,78,milk,770)
 print('風箏灣   ·   Kitepost Bay     /     '+who(beyond(r.d)),768,176,30,'#ffe191',736)
 for(const [j,row] of rows.entries()){
  const y=235+j*207
  rect(50,y,W-100,186,'#fffef5',18,col,3)
  for(let i=0;i<2;i++){
   const x=i?1194:63
   rect(x,y+10,280,166,i?'#def3ff':'#ffe5c0',13,null)
   put(x+85,y+10,1.146,0,()=>relayDrawing(k,row[2*i]))
   print(row[i*2]+'  '+row[2*i+1],x+140,y+143,32,i?'#145182':'#8c3028',255)
  }
  ring(377,y+33,19,edge,col,2)
  print(String(j+1),377,y+33,25,milk,34)
  c.save()
  c.font='850 44px ui-rounded,"Avenir Next","PingFang TC",system-ui,sans-serif'
  c.textAlign='left'
  const width=c.measureText(row[4]).width
  c.translate(768,y+74);c.scale(Math.min(1,746/width),1)
  let cursor=-width/2
  for(const chunk of row[4].split(/([A-Za-z]+)/)){
   const en=chunk.toUpperCase()
   c.fillStyle=en===row[0]?'#aa3629':en===row[2]?'#125a96':ink
   c.fillText(chunk,cursor,0)
   cursor+=c.measureText(chunk).width
  }
  c.restore()
  print(row[5],768,y+130,37,col,745)
  if(id==='signal'){
   for(let u=0;u<7;u++)rect(1073+8*u,y+32-(u*4)%13,6,10+(u*4)%13,edge,1,null)
  }else if(id==='library')star(1127,y+34,.53,gold)
  else line('M1080 '+(y+32)+'h51m-41 12h31',tan,4)
 }
}
