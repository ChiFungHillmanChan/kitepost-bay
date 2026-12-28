const lightLabel=n=>t(['Day','Sunset','Lantern night'][n],['日間','黃昏','花燈夜'][n])
const lightNames=[
 ['Firefly','螢火蟲'],['Ice crystal','冰晶'],['Red silk','紅綢'],['Jellyfish','水母'],['Maple leaf','楓葉'],
 ['Cherries','車厘子'],['Bamboo cub','小熊貓'],['Signal pup','訊號小狗'],['Crescent','彎月'],['Dragon','小龍']
]
const skyName=()=>t('Island sky','海島天色')
const lampArt=[]
function lightIcon(w,sz=42){
 const i=w.d-6
 if(!lampArt[i]){
  const c=document.createElement('canvas')
  c.width=c.height=144
  portPixels(c.getContext('2d'),null,null,72,123,{lamp:i+1})
  lampArt[i]=c.toDataURL()
 }
 return '<img width="'+sz+'" height="'+sz+'" src="'+lampArt[i]+'" alt="">'
}
function skyBook(d=dayTrip()?.d||7,hotel=false,preview=S.islandSky||0,page){
 const w=beyond(d),views=viewEntries(w)
 page??=Math.max(0,views.findIndex(r=>d===S.d&&(r?.id||'')===S.room))
 const label=n=>views[n]?who(views[n]):t('Town square','廣場')
 const again=()=>skyBook(d,hotel,preview,page)
 const title=hotel?t('Stay at the Snow Hotel','入住冰雪酒店'):skyName()
 const caption=hotel?t('A room for the whole party, on the house. Pick the light you would like to wake up to.','全隊免費入住！想在甚麼天色下醒來？'):
  t('Choose a sky for the ten islands. Shops stay open. Change the light for free with N.','為十個小島選擇天色。店舖一直營業，按 N 可隨時免費調整。')
 const control=(n)=>'<button data-lighting="'+n+'" aria-pressed="'+(preview===n)+'"><i class="hue'+n+'" aria-hidden="true"></i><span>'+lightLabel(n)+'</span></button>'
 const places=views.map((r,n)=>'<option value="'+n+'" '+(page===n?'selected':'')+'>'+label(n)+'</option>').join('')
 const h='<section class="skyBook"><div class="skyStory">'+lightIcon(w,75)+'<div><b>'+who(w)+' · '+t(...lightNames[d-6])+'</b><p>'+caption+'</p></div></div>'+
 '<div class="skyScene"><canvas id="skyTicket" width="600" height="380" role="img"></canvas><div hidden id="skyActors"></div><small>'+t('Preview','預覽')+'</small></div>'+
 '<div id="lightTabs">'+[0,1,2].map(control).join('')+'</div>'+
 '<div class="fieldTabs"><button id="lastLight" aria-label="'+t('Previous view','上一景')+'">‹</button><select id="skyPlace" aria-label="'+t('Preview scene','預覽場景')+'">'+places+'</select><button id="nextLight" aria-label="'+t('Next view','下一景')+'">›</button></div></section>'
 const act=[[t('Cancel','取消'),closePanel]]
 if(!dayTrip())act.push([t('Visit ','前往')+who(w),()=>travel(d)])
 const apply=()=>{
  if(root!==$('skyTicket')||!modal.open)return
  S.islandSky=preview
  if(!save())return
  closePanel();sfx('open')
  toast((hotel?t('A lovely rest!','睡得真好！'):skyName())+' · '+lightLabel(preview))
 }
 act.push([hotel?t('Rest here','在此休息'):t('Use this sky','選這片天'),apply,'primary'])
 panel(title,h,act,again)
 const root=$('skyTicket')
 const brush=world.pixelPreview?world:flatWorld(document.createElement('canvas'),true)
 function draw(){
  root.setAttribute('aria-label',who(w)+' · '+label(page)+' · '+lightLabel(preview))
  routePicture(root,w,views[page],brush,$('skyActors'),preview)
  for(const b of $('lightTabs').children)b.setAttribute('aria-pressed',+b.dataset.lighting===preview)
  $('skyPlace').value=String(page)
 }
 for(const b of $('lightTabs').children)b.onclick=()=>{preview=+b.dataset.lighting;draw()}
 $('skyPlace').onchange=()=>{page=+$('skyPlace').value;draw()}
 $('lastLight').onclick=()=>{page=(page+views.length-1)%views.length;draw()}
 $('nextLight').onclick=()=>{page=(page+1)%views.length;draw()}
 draw()
}
