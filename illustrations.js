// Hand-drawn courier portraits, prizes and signs. Bodies use a 64-unit stamp,
// faces use a 100-unit frame. Kept local so every view has the same artwork.
;(()=>{
'use strict'
const ink='#603641',coffee='#874126',umber='#ae6037',toast='#e99b54',lemon='#ffcf35',sun='#ffef8a',
 cream='#fff4d0',milk='#fffdf1',red='#ff6551',rust='#c83f3d',pink='#ff94a4',rose='#d94575',
 aqua='#5cded2',blue='#48bafa',navy='#225985',mint='#84d953',pine='#238c65',lilac='#ad98ea'
const path=(d,c,w=3.1,s=ink)=>'<path d="'+d+'" fill="'+c+'" stroke="'+(w?s:'none')+'" stroke-width="'+w+'"/>'
const paint=(d,c)=>path(d,c,0)
const line=(d,c=ink,w=2.4)=>path(d,'none',w,c)
const oval=(x,y,a,b,c,w=0,s=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+(w?s:'none')+'" stroke-width="'+w+'"/>'
const dot=(x,y,r,c=ink,w=0,s)=>oval(x,y,r,r,c,w,s)
const box=(x,y,a,b,r,c,w=3,s=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'" fill="'+c+'" stroke="'+(w?s:'none')+'" stroke-width="'+w+'"/>'
const g=(trans,v)=>'<g transform="'+trans+'">'+v+'</g>'
const at=(x,y,k,v)=>g('translate('+x+' '+y+') scale('+k+')',v)
const spin=(n,step,x,y,body)=>Array.from({length:n},(_,i)=>g('rotate('+step*i+' '+x+' '+y+')',typeof body==='string'?body:body(i))).join('')
const twins=v=>v+g('translate(100 0) scale(-1 1)',v)
const sparkle=(x,y,k=1)=>at(x,y,k,paint('M0 -8Q1 -1 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8Z',milk))
const cap=(c,s)=>path('M16 22Q24 2 50 4T84 22L77 30H22Z',c)+paint('M21 21Q40 3 70 15Q35 9 21 25Z','#ffffff4d')+
 path('M20 26Q50 18 80 26L85 34Q50 29 18 35Z',s)+line('M26 28Q50 23 74 28',lemon,3)+path('M20 34Q50 26 80 33Q87 43 73 40Q51 36 28 41Q16 42 20 34Z',c)+line('M31 36L40 35',milk,2)
const eye=oval(34,56,5.3,7.4,'#4c292a')+oval(34,59,3.5,2.8,'#894932')+dot(32.8,52.8,2.1,milk)+dot(36,57,1,milk)
const smile=path('M44 67Q50 71 56 67C55 81 44 80 44 67Z','#932934',2)+oval(50,74,3.7,2.3,'#ff8d7b')
const blush=oval(24,66,7,4,'#ff8778ad')+line('M20 67l2 -3m3 3 2 -3','#ffd0a7',1.8)
const snout=path('M46 61Q50 59 54 61Q50 67 46 61Z',coffee,1.8)+line('M50 64V65M42 66Q46 70 50 65Q54 70 58 66',ink,1.9)
const goggles=twins(g('rotate(-12 29 26)',oval(29,26,18,14,umber,3)+oval(29,24,17,12,toast,2.5)+oval(29,24,12.8,8.7,navy,2.4)+oval(28,25,11.1,7,aqua)+paint('M21 29L30 17L36 18L26 32Z',milk)))+line('M48 26H52',ink,4)
function face(name,look,feature){
 const pip=name==='Pip',fig=name==='Fig',bo=name==='Bo',nori=name==='Nori',tess=name==='Tess',kit=name==='Kit',dotty=name==='Dot',kid=name==='Player'
 const outfit=kid?(look||lifeStyle()):{},a=outfit.avatar||{}
 const fur=pip||dotty?milk:fig?'#ff9130':bo?'#e79a47':kit?'#eb6734':tess?'#aada78':kid?a.skin:'#a76844'
 const coat=pip?'#477eb8':fig?milk:bo?lemon:nori?mint:tess?umber:kit?'#ae537a':kid?outfit.jacket:milk
 let ears='',trim='',muzzle='',features='',collar=''
 if(pip){
  ears=path('M21 47C0 8 16 -3 28 5Q38 12 40 41ZM58 39C59 14 72 -4 89 15Q95 31 72 21L71 44Z',cream)+
   paint('M26 35Q14 14 21 10Q30 7 34 33ZM63 35Q66 19 73 15L74 21L68 35Z','#ff9985')+line('M70 17Q76 22 82 22',toast)
  trim=twins(line('M10 63L19 64M13 70L20 68','#c47750',2.3))
  collar=path('M21 80H79L78 91L71 97H29L22 91Z','#5285af')+path('M37 96V84H65V96',milk,2)+path('M37 84L51 92L65 84',cream,1.8)+dot(51,92,3.4,red,1.6)
 }else if(fig||kit){
  ears=twins(path('M11 46Q6 25 13 9Q26 10 44 32Z',kit?cream:fur)+paint('M16 37L18 18L35 32Z',coffee)+paint('M21 36L22 25L30 32Z',toast)+(fig?paint('M11 25L14 11L26 16L16 15L15 25Z',ink):''))
  muzzle=kit?twins(path('M16 54Q25 42 34 44Q17 62 36 74Q21 73 16 63Z',cream,0))+oval(50,67,16,13,cream):paint('M13 60Q27 57 31 64Q50 53 69 64Q77 57 87 60Q77 83 50 82Q22 83 13 60Z',cream)
  features=twins(oval(35,44,5,2.5,cream))
  collar=kit?twins(oval(29,88,5,5,lemon,2)+line('M29 86V89',coffee,1.5)):path('M24 79Q50 90 78 78L77 87Q54 98 24 88Z',rust)+line('M31 84L30 88M42 86L41 90M55 86L56 90M68 84L69 88',cream,4)
 }else if(bo||nori){
  ears=twins(dot(17,38,14,fur,3.2)+dot(17,38,8,'#b35d38'))
  muzzle=oval(50,66,nori?30:17,14,'#ffdfa8')
  if(bo)trim=cap('#296264','#1f4446')+path('M46 22L47 14H53L54 22Z',cream,1.4)+line('M46 14L50 10L54 14',lemon,2)
  else trim=line('M50 27Q50 10 57 5',ink,7)+line('M50 27Q50 10 57 5',mint,3)+twins(path('M9 52Q4 14 50 13L54 19Q40 31 27 30Q26 42 9 52Z',mint)+line('M49 17Q25 18 15 41M23 30L25 23',pine,2.3))+twins(line('M10 65L22 64M13 71L23 68',coffee,2))
  collar=path('M23 78L48 88L76 78L69 96L50 89L30 96Z',bo?'#ffaa2c':'#579643',2.5)+line('M46 95L50 89L54 95',milk,2.7)
 }else if(tess){
  trim=path('M9 54Q6 14 50 12Q94 14 91 54L83 51Q84 24 50 30Q15 24 17 51Z',umber)+goggles
  collar=twins(dot(33,88,5,lemon,2.5)+line('M33 87V89',coffee,1.5))+line('M41 95H59V90H41Z',ink,2.5)
 }else if(dotty){
  ears=path('M42 32Q27 14 44 19Q35 5 51 13Q60 19 59 32Z',milk)
  trim=path('M33 62L50 56L67 62L50 74Z',lemon)+paint('M37 63H63L50 71Z',toast)
  collar=path('M22 78L50 86L77 78L69 92L51 90L44 97L38 90L28 89Z',navy)+line('M30 84L42 88M59 86L71 83',milk,2)
 }else if(kid){
  ears=twins(dot(13,60,10,a.skin,3)+dot(13,61,5,'#db7d58'))+path('M12 60Q5 17 50 18Q95 17 88 60Z',a.hair)
  if(a.hairStyle===1)ears=box(8,32,84,49,14,a.hair)+ears
  if(a.hairStyle===2)ears=twins(dot(16,26,14,a.hair,3)+line('M8 24Q10 18 16 18','#ffffff5a',3))+ears
  if(a.hairStyle===4)ears=twins(path('M20 47Q3 42 4 80L19 72Z',a.hair)+line('M7 54L16 56',lemon,5))+ears
  if(a.hairStyle===6)ears=twins(line('M13 51L11 79',a.hair,11)+[54,62,70].map(y=>dot(11,y,6,a.hair,1.8)).join('')+dot(11,82,5,a.hair,2)+oval(11,77,6,3,red,1.3))+ears
  if(a.hairStyle===7)ears=twins(oval(16,51,11,28,a.hair,3)+dot(11,67,9,a.hair,2)+dot(15,76,8,a.hair,2))+ears
  if(a.hairStyle===8)ears=twins(spin(7,360/7,17,34,dot(17,25,8,a.hair,2))+dot(17,34,12,a.hair)+line('M7 29L12 25M15 23H18','#ffffff55',2.5))+ears
  if(a.hairStyle===10)ears=path('M76 38Q104 36 92 65L93 78Q77 76 75 58Z',a.hair)+dot(86,41,5,rose,1.6)+ears
  let bangs=path('M12 57L6 46L14 46Q1 12 51 13Q93 13 88 46H96L85 57L76 41L67 45L61 35L43 48L46 38Q20 50 12 57Z',a.hair)
  if(a.hairStyle===3)bangs=Array.from({length:6},(_,i)=>dot(17+13.2*i,[43,36,32,32,36,43][i],11,a.hair,2)).join('')
  if(a.hairStyle===5)bangs=path('M13 61Q9 15 50 14Q92 16 87 53L74 34Q49 44 35 41Q22 43 13 61Z',a.hair)
  if(a.hairStyle===6||a.hairStyle===10)bangs=path('M13 52Q9 11 50 12Q91 13 88 53Q81 42 75 47Q64 41 50 32Q39 45 28 44L26 40Z',a.hair)
  if(a.hairStyle===8)bangs=path('M13 52Q8 16 42 15Q87 13 87 52Q76 53 73 44Q65 52 58 40Q54 46 42 41Q33 51 26 45Q24 51 13 52Z',a.hair)
  if(a.hairStyle===9)bangs=path('M14 54Q5 28 28 24L18 9L36 13L33 6Q57 4 74 20Q91 26 86 52L73 40Q44 47 32 40L21 50L23 39Z',a.hair)
  if(a.hairStyle===11)bangs=path('M12 49Q9 22 32 18L27 13L48 15L53 9L72 19Q92 32 87 53L72 39L68 45L55 35L42 43L30 35L23 46L22 37Z',a.hair)
  let headwear=cap(a.hat,a.hat)+path('M50 9L57 15L50 22L43 15Z',lemon,1.8)
  if(a.hatStyle===1)headwear=dot(50,10,8,cream,2.4)+path('M13 33Q18 14 50 12Q82 14 87 33Z',a.hat)+box(12,29,76,11,5,a.hat,3)+line('M19 34H81',cream,2.3)
  if(a.hatStyle===2)headwear=''
  if(a.costume){
   const {ears:shape,trim:lining}=skinCatalog[a.costume],panda=shape==='round'
   let ears=panda?dot(18,18,14,ink,2.5)+dot(18,18,7,'#8f7d8e'):g('rotate(-20 22 23)',oval(22,22,11,20,a.hat,3)+oval(22,22,5,14,cream))
   let crest=panda?twins(oval(36,29,7,5,ink)+dot(36,28,2,milk))+oval(50,33,4,2.5,ink):
    twins(dot(38,29,3,ink)+oval(30,34,5,2,pink))+line('M45 32Q47 35 50 32Q53 35 55 32',ink,1.8)
   if(shape==='point'){
    ears=path('M12 37Q6 23 10 4Q29 7 39 23Z',a.hat)+paint('M13 28L14 11L29 23Z',cream)+paint('M10 5L13 14L21 10Z',ink)
    crest=twins(line('M29 29Q34 23 40 29',ink,3)+line('M23 32L28 33',cream,3))+
      path('M45 32L55 32L50 36Z',ink,1.2)
   }else if(shape==='fin'){
    ears=path('M23 28Q20 5 8 8Q4 11 13 24Q0 19 2 29Q2 33 12 34Q3 41 5 46Q14 52 23 37Z',lining,2.5)+line('M10 12L17 25M6 29H14M10 43L15 39',cream,2.1)
    crest=twins(dot(34,28,3,ink)+oval(26,32,5,2.5,lining))+line('M44 31Q50 38 56 31',ink,2.5)
   }
   headwear=twins(ears)+path('M10 50Q11 14 50 14Q89 14 90 50Q49 32 10 50Z',a.hat)+crest
  }
  if(outfit.items?.[0]){
   headwear=outfit.items[0].theme==='roles'?roleBadge(outfit.items[0]):g('translate(-3 -9) scale(1.65 1.08)',itemBadge(outfit.items[0].id||collections.indexOf(outfit.items[0]),0))
  }
  const f=a.rims||0,dye=salon.frames[f][2]
  const frame=f===3?box(22,46,24,20,4,'none',3,dye):f===4?line('M23 51L34 44L45 51L45 61L34 68L23 61Z',dye,2.6):
   oval(34,56,12,f===2?9:11,'none',f===2?2:3,dye)+(f===1?line('M34 45H19L23 55',dye,3):f===5?dot(34,45,3,lemon,1.6):'')
  const pin=['',spin(6,60,18,45,dot(18,40,3.3,milk,1.1))+dot(18,45,3.8,lemon,1.1),sparkle(18,45,1.3),
   path('M10 38L18 43L26 38V52L18 48L10 52Z',rose,1.2)+dot(18,45,3.1,lemon),
   oval(18,45,8,5,lemon,1.3)+oval(23,39,3,3,pine),
   path('M18 52L11 46Q8 36 18 40Q27 36 25 46Z',rose,1.3)]
  const glasses=a.glasses?twins(frame)+line('M46 55H54',dye):''
  if(feature==='rims')return glasses
  trim=bangs+headwear+glasses+(pin[a.pin]||'')
  collar=line('M60 85L45 96',lemon,6)
 }
 const iris=kid&&a.iris?irisPaints[a.iris]:null
 const glint=iris?eye.replace('#894932',iris[2]):eye
 const gaze=!kid||!a.eyes?glint:a.eyes===1?line('M29 57Q34 48 39 57',ink,4):
  a.eyes===2?glint+sparkle(35,55,.65):
  a.eyes===4?g('translate(-6 -5) scale(1.17 1.08)',glint)+line('M27 54L24 51M27 57H24',ink,2):
  a.eyes===5?glint+line('M29 54L24 49',ink,3):
  a.eyes===6?oval(34,57,5,4,ink)+line('M27 54H41',ink,3)+dot(33,57,1.8,milk):
  a.eyes===7?glint+line('M31 54H37M34 51V57',milk,1.8):oval(34,56,4.7,8,ink)+(iris?dot(34,60,2.2,iris[3]):'')+dot(33,52,1.4,milk)
 const accent=kid&&a.paint?stampPicture(a.paint,75,a.glasses?71:66,2.24):''
 const grins=[smile,line('M46 69Q50 74 54 69',ink,2.3),oval(50,70,6,4,ink)+twins(dot(47,68,1.7,milk))+oval(50,72.3,3,1,pink),
  line('M44 69Q47 74 50 69Q53 74 56 69',ink,2.2),oval(50,70,7,5,ink)+oval(50,68.5,6,1.8,milk)+oval(50,73,3,1,pink),
  oval(50,70,3.4,4.4,ink)+oval(50,72,1.7,.9,pink)]
 if(feature==='mouth')return grins[a.mouth||0]
 if(feature==='eyes')return twins(gaze)
 const soother=kid&&a.pacifier?oval(50,71,12,7,'#8beee8',2.4)+dot(50,72,4.7,lemon,1.9)+oval(50,78,5.4,5.3,'none',2.8,ink)+dot(46,68,1.7,milk):''
 const cheeks=!accent?twins(blush):a.paint===1?twins(accent):blush+accent
 const head=path(fig||kit?'M12 50Q22 25 50 25T88 50L96 53L87 62L91 66Q77 85 50 85T9 66L13 62L4 53Z':'M12 60Q14 26 50 26T88 60Q89 85 50 85T12 60Z',fur,3.5)
 return path('M19 89Q31 71 50 73Q69 71 81 89Q69 98 50 98T19 89Z',coat)+collar+ears+head+
   paint('M14 56Q20 81 50 79Q79 78 86 55Q90 83 50 83T14 56Z','#a04e2929')+muzzle+features+
   twins(gaze)+cheeks+(dotty?'':(bo?'':kid?grins[a.mouth||0]:smile)+(tess||kid?'':snout))+trim+soother
}
const named=['Pip','Fig','Bo','Nori','Tess','Kit','Dot','Player']
const names=['小白','阿果','阿寶','糯米','阿青','栗子','點點','玩家']
const svg=(body,size,frame,label='',cls='')=>'<svg xmlns="http://www.w3.org/2000/svg" class="bayArt '+cls+'" focusable="false" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+' width="'+size+'" height="'+size+'" viewBox="0 0 '+frame+' '+frame+'" stroke-linecap="round" stroke-linejoin="round" stroke="none">'+body+'</svg>'
const dim=size=>Math.max(1,Math.min(512,+size||28))
window.salonFeature=(feature,avatar)=>{
 const rect=feature==='mouth'?'28 61 44 21':'13 39 74 34'
 return svg(face('Player',{avatar},feature),58,100,'','bayFace')
  .replace('viewBox="0 0 100 100"','viewBox="'+rect+'"').replace('height="58"','height="28"')
}
window.salonPortrait=(look,size=80)=>svg(face('Player',look),dim(size),100,'','bayFace')
window.portrait=(name,size=80)=>{
 const visitor=npcs.find(v=>v.en===name&&v.suit)
 if(visitor)return svg(face('Player',visitorLook(visitor)),dim(size),100,who(visitor),'bayFace')
 let i=named.indexOf(name)
 if(i<0)i=Math.max(0,names.indexOf(name))
 return svg(face(named[i]),dim(size),100,t(named[i],names[i]),'bayFace')
}

// Icons are surfaced as SVG strings in panels or inserted for older puzzle text.
const library=new Map()
const register=(keys,body,en,zh)=>{
 for(const k of keys.split(' '))library.set(k,{body,en,zh})
}
const glyph=s=>s.replace(/[\uFE0F\uFE0E⟨⟩]/g,'')
const courierBadge=window.icon
const badge=id=>at(0,0,2,courierBadge.paths(id))
const cast=['🐰','🦊','🐻','🦦','🐢','🐾']
function image(key,size,inline=false){
 const k=glyph(key),actor=cast.indexOf(k)
 if(actor>=0)return svg(face(named[actor]),size,100,t(named[actor],names[actor]),'bayFace'+(inline?' inLine':''))
 const item=library.get(k)
 if(!item)return ''
 const idx=Number(k.slice(1))-1
 const title=/^I\d\d$/.test(k)?itemName(idx):/^K\d\d$/.test(k)?titleOf(orders[idx].keep):t(item.en,item.zh)
 return svg(item.body,size,64,title,inline?'inLine':'')
}
window.art=(key,size=28)=>image(key,dim(size))
// The text used by legacy quizzes also doubles as a spoken clue. Render its
// pictures before paint and give each one a matching accessible name.
const token=/⟨[IK]\d\d⟩|\p{Extended_Pictographic}[\uFE0E\uFE0F]?/gu
const template=document.createElement('template')
function decorate(node){
 const holder=node.parentElement
 if(!holder||!node.isConnected||holder.matches('style,script,option,textarea'))return
 const bits=[];let end=0
 for(const m of node.data.matchAll(token)){
  const prize=holder.matches('.prize text')
  const source=image(m[0],prize?44:'1.35em',!prize)
  if(!source)continue
  template.innerHTML=source
  const picture=template.content.firstElementChild
  if(prize){
   picture.setAttribute('x','79');picture.setAttribute('y','44')
   holder.replaceWith(picture)
   return
  }
  if(m.index>end)bits.push(node.data.slice(end,m.index))
  bits.push(picture);end=m.index+m[0].length
 }
 if(end)node.replaceWith(...bits,node.data.slice(end))
}
const observer=new MutationObserver(records=>{
 for(const record of records){
  for(const node of record.addedNodes){
   if(!node.isConnected)continue
   if(node.nodeType===3){decorate(node);continue}
   if(node.nodeType!==1||node.matches('svg.bayArt'))continue
   const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),texts=[]
   while(walker.nextNode())texts.push(walker.currentNode)
   for(const child of texts)decorate(child)
  }
 }
})
for(const id of ['modal','flight','hud','toasts','pins']){
 observer.observe(document.getElementById(id),{childList:true,subtree:true})
}
// The wing-striped bag is the courier's field kit. Rivets, seams and an
// envelope pocket stay visible on both the bottom bar and the inventory.
const bag=path('M21 18V11Q21 3 32 3Q43 3 43 11V18H36V11Q36 9 32 9Q28 9 28 11V18Z',toast)+
 box(3,29,58,26,7,'#36b9bc')+line('M7 36H57',milk,3)+
 path('M9 31Q9 13 23 12L41 12Q55 13 55 31V51Q55 60 45 60H19Q9 60 9 51Z','#e47232',3.8)+
 paint('M11 42Q27 54 53 42V51Q53 58 45 58H19Q11 58 11 51Z','#b44a25')+
 box(15,35,34,20,5,lemon)+line('M17 40L32 48L47 40',umber,2.4)+path('M32 43L37 47L32 52L27 47Z',red,2.3)+
 path('M8 29Q7 11 25 11H39Q57 11 56 29Q32 40 8 29Z','#ffb22f',3.6)+paint('M10 26Q11 13 25 13H39Q48 13 52 21Q48 18 40 18H22Q14 18 10 26Z',lemon)+
 line('M15 21Q18 16 26 16',sun,3)+line('M16 28L23 30M41 30L48 28',cream,2.6)+
 box(26,26,12,13,3,umber,2.4)+box(26,29,12,7,1,sun,2.4)+dot(32,32,1.7,coffee)+sparkle(46,21,.7)
register('🎒 bag',bag,'Courier bag','郵差背包')
const plane=g('rotate(-21 32 32)',path('M25 29L16 7H26L42 28Z',red)+
 path('M6 36L4 17H11L22 25L40 22Q57 21 60 31Q62 41 47 43L19 42Z',cream)+
 paint('M10 34H58Q57 41 43 41H20Z',lemon)+path('M22 36L13 55H25L45 36Z',red)+
 line('M18 49H30',milk,2.5)+path('M46 24L45 31H58Q55 24 46 24Z',blue,2.3)+[22,30,38].map(x=>dot(x,30,3,navy)).join('')+line('M8 22L11 24',cream,2.5))
register('✈ I19',plane,'Plane','飛機')
register('⭐',badge('star'),'Star','星星')
register('🔇',badge('muted'),'Quiet','安靜')
register('🔊',badge('sound'),'Sound','聲音')
register('🪁 K12',badge('kite'),'Kite','風箏')
register('📗',badge('book').replaceAll('#fb6460',mint).replaceAll('#bb3d59',pine),'Storybook','故事書')
window.icon=(name,size=30)=>library.has(name)?svg(library.get(name).body,dim(size),64):courierBadge(name,size)

// I01–I09. Distinct labels, order slips and signal flags for Sunwharf.
const leaf=path('M9 39Q8 22 32 15Q43 12 55 6Q60 42 31 51Q12 55 9 39Z',mint)+paint('M14 45Q39 28 53 12Q52 44 29 49Q20 50 14 45Z',pine)+line('M5 56Q20 40 45 23M24 39L25 29M30 35L40 35',ink,2.5)+line('M14 34Q16 28 22 25',sun,3)
const sprig=line('M32 20Q33 11 27 5',ink,4)+at(29,0,.34,leaf)
const apple=path('M32 18Q9 9 8 33C7 45 19 65 32 57C46 65 57 45 56 33Q55 10 32 18Z',red,3.5)+paint('M11 36Q25 61 54 30Q52 47 43 54Q36 58 32 54Q16 60 11 36Z',rust)+sprig+oval(19,29,4.7,6.5,cream)+dot(24,22,2,milk)+sparkle(45,42,.8)
const boat=path('M4 42H60L50 55H17Z',red)+path('M30 8V37H6Z',milk)+path('M35 18V37H55Z',lemon)+line('M30 6V42',ink,3)+path('M31 5L50 10L31 16Z',rust,2.4)+line('M14 46H51',cream,2.5)+line('M6 57Q13 53 20 57T34 57T48 57T60 57',navy,5)+line('M6 56Q13 52 20 56T34 56T48 56T60 56',aqua,3)+line('M16 34L26 22',blue,3.5)
const shell=badge('coin').replaceAll('#ffcb48','#ffb1a2').replaceAll('#ed883c','#ff7980').replaceAll('#ad5941','#c05668').replaceAll('#fff6a5',milk)
register('🍎 I01',apple,'Apple','蘋果')
register('⛵ I02',boat,'Boat','帆船')
register('🐚 I03',shell,'Shell','貝殼')
const slip=path('M9 6H55V57L48 52L41 57L32 52L24 57L16 52L9 57Z',cream)+box(14,11,36,9,2,red,0)+line('M20 15H33',milk,3)
register('🔲 I04',slip+box(15,25,14,14,1,pine,2.4)+box(35,25,14,14,1,pine,2.4)+line('M16 45H47',toast),'Two squares','兩個正方形')
register('🧾 I05',slip+line('M19 27H45M19 35H45M19 43H45',navy,4),'Three stripes','三條間條')
register('🧷 I06',g('rotate(37 32 32)',box(19,6,26,52,12,lemon,3.3)+box(25,12,14,40,6,cream,2.2)+box(31,13,16,20,5,red)+line('M36 18V27',milk,3)+dot(39,44,6.5,toast,2.1)+dot(39,44,2,milk)),'Picnic clasp','桌布扣')
for(let i=0;i<3;i++){
 const symbol=[dot(36,26,10,red,2.3),path('M25 35L36 15L47 35Z',aqua,2.6),box(26,16,20,20,2,lemon,2.5)][i]
 const flag=box(8,7,6,53,3,toast)+dot(11,8,5,lemon,2.5)+path('M15 12Q28 6 42 11Q50 14 59 10L54 28L59 44Q51 47 40 43Q28 39 15 44Z',cream)+symbol+line('M19 15V38',toast,2)
 register(['🔴 I07','🔺 I08','🟨 I09'][i],flag,['Circle flag','Triangle flag','Square flag'][i],['圓旗','三角旗','方旗'][i])
}
// I10–I18. Half-round bamboo sluices, painted pear tiles and the weather.
const sluice=d=>line(d,ink,23)+line(d,toast,17)+line(d,coffee,11)+line(d,aqua,6)
register('🎋 I10',sluice('M14 50L50 14')+line('M10 28L31 48M28 10L49 31',umber,4)+line('M12 26L33 46M30 8L51 29',lemon,3),'Straight flume','直水槽')
register('🪵 I11',sluice('M16 12V34Q16 47 29 47H52')+line('M7 20H25M42 39V55',lemon,4),'Curved flume','彎水槽')
const drop=path('M32 5Q12 29 12 40A20 19 0 0 0 52 40Q52 29 32 5Z',blue)+paint('M16 42Q36 53 50 36Q48 57 30 56Q19 55 16 42Z',navy)+line('M21 40Q19 35 27 25',milk,4)+sparkle(42,43,.75)
register('I12',sluice('M31 13V37')+at(17,29,.52,drop),'Drop chute','落水槽')
register('💧 I18',drop,'Drop','水滴')
const tile=box(8,8,48,49,7,toast)+box(8,6,48,46,7,cream)+line('M13 19V13H18',milk,3)
register('🟠 I13',tile+[22,42].map(x=>dot(x,20,6,red)+dot(x,39,6,red)).join('')+dot(32,30,5.5,red),'Dot tile','圓點牌')
register('🟰 I14',tile+line('M17 19H47M17 30H47M17 41H47',navy,6),'Stripe tile','間紋牌')
register('⬜ I15',tile,'Plain tile','素面牌')
const sunDisk=spin(8,45,32,32,line('M32 5V10',ink,7)+line('M32 5V10',lemon,3))+dot(32,32,17,lemon,3)+line('M21 27Q24 20 32 20',milk,3.5)
const cloud=path('M15 47Q1 45 4 33Q6 24 15 24C20 2 48 10 48 26Q62 25 60 39Q59 47 48 47Z',milk)+paint('M6 36Q13 43 24 39Q34 46 43 39Q55 45 59 33Q59 45 48 45H14Q7 44 6 36Z','#aeddef')
const rain=at(1,-4,.97,cloud)+line('M21 47L18 55M34 47L31 58M47 47L44 55',navy,5)
register('☀ I16',sunDisk,'Sun','太陽')
register('☁ I17',cloud,'Cloud','雲朵')
register('🌧',rain,'Rain','雨點')
register('🌤',at(1,0,.66,sunDisk)+at(5,14,.92,cloud),'Sky','天空')
// I22–I30. Sea glass, music keys and the wind vane.
const glass=dot(32,32,25,aqua,3)+dot(32,32,19,blue,2,navy)+paint('M15 24Q33 29 48 23Q28 41 16 37Z',aqua)+line('M16 30Q17 20 26 17',milk,4)+sparkle(40,39)
const wave=path('M4 49Q12 49 18 27C22 12 45 3 56 27Q37 22 40 36Q42 47 60 47L57 54H7Z',blue)+paint('M10 50Q19 49 27 30Q34 16 47 22C29 22 27 44 49 51Z',aqua)+path('M15 33Q26 -3 50 17Q57 23 57 31Q49 25 44 30L37 27L34 35L27 31L17 38Z',milk,2.4)+dot(22,12,3.5,milk,1.8)+dot(55,38,3,milk,1.8)
const mirror=box(8,5,48,54,7,toast)+box(13,10,38,44,4,blue,2.4)+paint('M15 29L32 12H42L15 39ZM21 50L49 22V29L26 50Z',milk)+line('M32 8V56',umber,4)+sparkle(42,40)
const bell=dot(32,10,6,toast,3)+dot(32,51,7,toast,3)+path('M9 44Q17 37 17 26Q18 12 32 12T47 26Q47 37 55 44L55 50H9Z',lemon)+paint('M42 19Q40 39 25 46H52Q42 36 45 26Z','#ee9236')+line('M12 43H52',coffee,2.5)+line('M24 28Q24 20 31 19',milk,4)+sparkle(37,35)
const key=v=>box(9,19,46,40,7,navy)+box(9,16,46,38,7,cream)+at(7,4,.79,v)
register('🫧 I22',glass,'Round glass','圓海玻璃')
register('🌊 I23',wave,'Wave','波浪')
register('🪞 I24',mirror,'Mirror','鏡子')
register('I25',key(shell))
register('🔔',bell,'Bell','鈴鐺')
register('I26',key(bell))
register('I27',key(badge('star')))
const compass=dot(32,8,6,lemon,2.8)+dot(32,34,25,lemon,3.4)+dot(32,34,20,cream,2.7)+spin(8,45,32,34,line('M32 16V19',navy,2.5))+path('M23 43L39 17L41 33L24 51Z',aqua)+path('M23 33L40 16L41 34Z',red)+dot(32,34,4,lemon,2)
const ribbon=path('M29 29L11 51L22 49L25 57L33 33L41 57L44 49L55 51L36 29Z',rust)+path('M32 24Q4 -2 5 25T32 32Q59 52 59 25T32 24Z',red)+path('M19 24L28 29L14 32ZM45 24L36 29L50 32Z',rust,0)+box(25,20,14,16,5,lemon)+line('M11 24Q10 15 19 20M43 18L48 16',cream,3)
register('🧭 I28',compass,'Compass','指南針')
register('🎀 I29',ribbon,'Ribbon','絲帶')
register('🐟 I30',path('M7 26L22 27Q32 16 56 10L46 32L56 54Q32 48 22 37H7Z',aqua)+line('M17 28V36M28 32L43 25M28 33L43 40',navy,3)+sparkle(37,18,.66),'Tail fin','尾翼')

// I31–I36. One or two stitched dots on each patch, then three album leaves.
const patch=(d,c)=>path(d,c)+g('translate(6 6) scale(.81)',line(d,cream,2.7).replace('<path','<path stroke-dasharray="4 5"'))
register('◻ I31',patch('M8 8H56V56H8Z',navy)+dot(32,32,6,milk)+path('M8 8H22L8 22Z',red,1.7),'Square A','方補片甲')
register('◽ I32',patch('M8 8H56V56H8Z',pine)+dot(32,32,6,milk)+path('M56 56H42L56 42Z',lemon,1.7),'Square B','方補片乙')
register('I33',patch('M32 6L60 56H4Z',rust)+dot(25,40,5,milk)+dot(39,40,5,milk))
const pane=path('M8 57V29Q8 6 32 6Q56 6 56 29V57Z',toast)+path('M14 51V29Q14 12 32 12Q50 12 50 29V51Z',blue,2.4)+paint('M16 31L31 16V30ZM33 32H49V50Z',aqua)+line('M12 31H52M32 11V53',ink,4)+line('M20 44L26 38M35 26L40 21',milk,2.5)
const spool=g('rotate(18 32 32)',box(14,10,36,43,3,rose)+line('M17 29L47 20M17 37L47 28M17 45L47 36',pink,4)+box(10,6,44,10,4,toast)+box(10,48,44,10,4,toast)+line('M16 10H27',sun,2.5))+line('M57 43Q32 61 55 59',rose,3.4)
const page=body=>path('M9 4H42L55 17V60H9Z',cream)+path('M42 4L55 17H42Z',toast,2.4)+at(11,14,.65,body)
register('🍃 🌿',leaf,'Leaf','葉子')
register('🪟',pane,'Window','彩窗')
register('🧵',spool,'Thread','絲線')
register('I34',page(leaf))
register('I35',page(pane))
register('I36',page(spool))
register('🔹',path('M6 32L32 6L58 32L32 58Z',aqua)+paint('M31 9V54L10 32Z',blue)+line('M16 32L27 21',milk,3)+sparkle(39,32),'Glass','玻璃')
// Souvenirs. Each is a little model of what changed in town.
const letter=box(4,12,56,40,6,cream)+line('M6 16L32 36L58 16M8 49L25 31M56 49L39 31',umber,3)+dot(32,35,7,red,2.5)+sparkle(32,35,.5)
const bun=path('M5 39Q8 15 28 14L33 9L37 14Q56 19 59 39Q59 53 32 53T5 39Z','#ffc570')+paint('M8 36Q29 47 55 36Q55 51 32 51T8 36Z',toast)+line('M18 31Q19 24 26 21M31 29L33 20M45 30L40 21',cream,4)+dot(41,40,2,milk)+dot(47,37,2,milk)
const basket=path('M12 35Q16 1 32 5T52 35', 'none',6)+at(3,12,.55,bun)+at(27,9,.55,bun)+at(14,15,.58,bun)+path('M6 32H58L51 56H13Z',toast)+line('M19 35L23 52M32 35V52M45 35L41 52M13 44H50',coffee,3)+box(4,29,56,8,3,lemon)
const beacon=path('M14 59L22 22H42L50 59Z',cream)+paint('M22 27H42L44 36H20ZM18 45H46L48 54H16Z',red)+box(17,14,30,12,2,lemon)+path('M13 14L32 4L51 14Z',red)+box(12,25,40,6,2,navy,2.5)+sparkle(32,20,.75)+line('M6 18L11 20M53 20L58 18',lemon,4)
const wheel=dot(32,32,26,toast,3)+dot(32,32,19,cream,2)+spin(8,45,32,32,line('M32 9V30',coffee,4))+dot(32,32,8,lemon,3)+dot(32,32,3,coffee)
const pear=path('M32 14Q22 14 20 26C18 34 9 32 9 45Q9 60 32 60Q55 60 55 45C55 32 46 34 44 26Q42 14 32 14Z',lemon)+paint('M11 45Q21 56 51 39Q57 56 32 58Q13 58 11 45Z',mint)+sprig+oval(21,39,4,6,milk)+dot(27,29,2,milk)
const sign=box(28,5,8,55,2,umber)+path('M6 10H45L59 22L45 34H6Z',lemon)+line('M15 22H44L37 16M44 22L37 28',coffee,4)+box(10,37,44,14,2,toast)+line('M18 44H35',cream,3.5)
const carousel=box(29,11,6,42,1,lemon)+box(7,49,50,9,4,red)+line('M16 21V49M47 21V49',ink,3)+path('M4 22L32 6L60 22Q55 32 46 24Q37 32 32 24Q27 32 18 24Q9 32 4 22Z',red)+paint('M32 8L16 21H25ZM32 8L48 21H39Z',cream)+dot(32,7,4,lemon,2)+path('M15 46L18 34Q22 31 26 36H41L50 30L52 38L45 39L42 47H37L35 42H24L21 47Z',aqua,2.2)
const vane=box(29,7,6,52,2,toast)+path('M4 23L24 9V17H43L57 12L52 23L57 34L43 29H24V37Z',lemon)+dot(32,23,5,red,2.5)+box(20,53,24,7,2,navy)
const mill=path('M18 59L24 23H40L46 59Z',cream)+box(28,45,8,14,3,umber,2.3)+spin(4,90,32,28,i=>path('M32 28L20 9L34 3Z',[blue,red,lemon,aqua][i],2.6))+dot(32,28,5,lemon,2.8)
register('✉',letter,'Letter','信件')
register('🥯 🥐',bun,'Bun','麵包')
register('📬 K01',box(7,6,50,52,4,toast)+at(13,4,.59,letter)+at(13,27,.59,letter)+line('M9 31H55',ink,3),'Mail shelf','郵件架')
register('🧺 K02',basket,'Basket','籃子')
register('💡 K03',beacon,'Beacon','燈塔')
register('🛞 ⚙ K04',wheel,'Water wheel','水車')
register('🍐',pear,'Pear','梨子')
register('K05',at(0,3,.53,pear)+at(31,3,.53,pear)+at(14,1,.6,pear)+box(6,30,52,26,3,toast)+line('M12 36L51 51M12 51L51 36',coffee,4)+dot(32,43,5,lemon,2))
register('K06',path('M12 22Q32 -8 52 22M16 22V40M32 22V49M48 22V40','none',2.4)+at(12,4,.61,cloud)+[6,22,38].map(x=>at(x,x===22?43:33,.31,drop)).join(''))
register('🪧 K07',sign,'Sign','路牌')
register('K08',pane+at(14,21,.54,wave))
register('🎠 K09',carousel,'Carousel','旋轉木馬')
register('K10',vane)
register('🌬 K11',mill,'Mill','風車')

// Workshop, park and career clues. Text-only controls have spoken alternatives.
const brush=g('rotate(42 32 32)',box(28,26,8,34,4,red)+box(24,20,16,14,3,lemon)+path('M24 22Q16 14 29 2Q29 10 39 11Q47 15 40 22Z',blue)+line('M27 17L30 14M28 24V28',milk,2.8))
const heart=path('M32 56C-20 26 17 -4 32 17C47 -4 84 26 32 56Z',pink)+paint('M10 26Q27 48 56 21Q61 33 32 54Q8 38 10 26Z',rose)+line('M15 25Q16 18 22 18',milk,3.5)+sparkle(43,32,.9)
const medal=path('M9 4H23L33 23L42 4H56L42 35H23Z',red)+line('M25 7L34 24M48 7L40 22',milk,3)+dot(32,40,20,lemon,3)+dot(32,40,16,sun,1.8,umber)+at(17,25,.47,badge('star'))
const reeds=path('M26 56Q27 43 10 28Q25 31 31 45Q38 29 55 25Q41 42 39 56Z',mint)+line('M30 56L20 16M34 56L44 10',pine,4)+g('rotate(-14 19 19)',box(13,9,11,21,5,toast))+g('rotate(16 44 11)',box(39,5,11,20,5,lemon))
const anchor=dot(32,12,8,lemon,3.4)+dot(32,12,3,navy)+path('M28 19H36V47Q47 43 49 37L43 36L56 28L60 44L55 41Q49 52 32 59Q15 52 9 41L4 44L8 28L21 36L15 37Q17 43 28 47Z',blue)+box(15,21,34,7,3,aqua)
const barrier=box(12,20,8,38,3,toast)+box(44,20,8,38,3,toast)+box(5,16,54,22,2,lemon)+[8,25,42].map(x=>at(x,18,1,paint('M0 18L6 0H14L8 18Z',rust))).join('')+dot(16,10,5,red,2.5)+dot(48,10,5,red,2.5)
const flag=box(9,5,6,55,3,toast)+box(14,9,44,33,2,milk)+Array.from({length:12},(_,i)=>(i+(i>>2))%2?box(14+i%4*11,9+(i>>2)*11,11,11,0,ink,0):'').join('')
const breeze='M8 24H36Q47 24 47 16Q47 4 35 12M7 33H49Q59 33 59 23M13 42H34Q42 42 42 49Q42 57 32 54'
const tree=box(26,28,12,31,4,toast)+path('M18 46Q0 45 6 28Q7 21 15 20Q18 3 32 4Q46 4 49 20Q63 25 58 39Q52 49 39 44L33 39Q28 46 18 46Z',mint)+line('M32 57V27M33 41L19 31M33 37L44 28',coffee,4)+line('M23 16Q27 11 34 11',sun,4)
const mug=path('M40 24H51Q68 28 54 44L44 47Z',cream)+path('M8 22H49L45 46Q30 58 13 46Z',cream)+box(6,51,50,6,3,toast)+oval(28,22,20,5,umber,3)+line('M20 14Q14 10 21 5M33 14Q27 9 34 4',lemon,3.7)+at(17,26,.36,heart)
const bloom=c=>spin(6,60,32,32,oval(32,15,9,12,c,2.4))+dot(32,32,11,lemon,2.5)+dot(29,29,3,sun)
const wings=path('M32 32Q11 -6 5 17Q2 28 16 35Q0 53 23 54Q31 54 32 37Q33 54 41 54Q64 53 48 35Q62 28 59 17Q53 -6 32 32Z',lilac)+box(28,25,8,22,4,lemon)+line('M31 24L24 11M33 24L40 11',ink,3)+dot(15,21,5,milk)+dot(49,21,5,milk)+dot(18,42,4,cream)+dot(46,42,4,cream)
const bird=path('M6 28Q21 34 25 21C28 2 54 10 54 24Q55 52 30 51Q10 50 6 28Z',blue)+path('M49 23L61 27L49 31Z',lemon,2.5)+dot(42,23,3.5)+dot(41,22,1,milk)+path('M7 38Q17 27 31 32Q38 37 22 44Z',aqua,2.5)+line('M27 51V57M39 51V57',ink,3)
const seedling=line('M15 56H48M32 54Q34 31 22 21',coffee,4)+path('M33 36Q24 40 16 31Q9 26 6 12Q32 11 33 36Z',mint)+at(29,5,.54,leaf)+line('M31 33L17 22',pine,2.5)
register('🖌',brush,'Brush','畫筆')
register('💗 ♥',heart,'Heart','愛心')
// Clear, matching shapes for the guest pad and both defence controls.
for(const [key,turn,en,zh] of [['left',0,'Left','左'],['up',90,'Up','上'],['right',180,'Right','右'],['down',270,'Down','下']]){
 register('pad-'+key,g('rotate('+turn+' 32 32)',path('M9 32L37 7V20H56V44H37V57Z',cream,4)+paint('M16 32 34 18V25H52V32Z',milk)),en,zh)
}
register('🏅',medal,'Medal','獎牌')
register('🌾',reeds,'Reeds','蘆葦')
register('⚓',anchor,'Anchor','船錨')
register('🚧',barrier,'Barrier','路障')
register('🏁',flag,'Finish','終點')
register('💨',line(breeze,navy,8)+line(breeze,aqua,3),'Wind','風')
register('🌳',tree,'Tree','樹')
register('🔵',dot(32,32,23,blue,3.5)+line('M17 29Q20 18 30 17',milk,4),'Blue dot','藍點')
register('☕',mug,'Cup','杯子')
register('🐦',bird,'Bird','小鳥')
register('🌸',bloom(pink),'Blossom','小花')
register('🌼',bloom(milk),'Daisy','雛菊')
register('🌱',seedling,'Seedling','幼苗')
register('🦋',wings,'Butterfly','蝴蝶')
const arrow=path('M7 25H34V11L57 32L34 53V39H7Z',lemon)+line('M15 29H35',milk,2.5)
for(let [i,ch] of ['↖','↗','↘','↙'].entries())register(ch,g('rotate('+(-135+i*90)+' 32 32)',arrow),['Upper left','Upper right','Lower right','Lower left'][i],['左上','右上','右下','左下'][i])
register('↔',path('M3 32L20 15V26H44V15L61 32L44 49V38H20V49Z',lemon),'Across','對面')
// Patients and picture cards at the clinic.
const teddy=dot(17,16,10,toast,3)+dot(47,16,10,toast,3)+dot(32,33,24,toast,3)+oval(32,42,13,10,cream)+dot(22,31,3)+dot(42,31,3)+oval(32,38,5,3,ink)+line('M32 41V44Q27 48 25 44M32 44Q37 48 39 44')+at(19,42,.4,ribbon)
const whisper=dot(32,30,25,lemon,3)+line('M16 21L21 19M48 21L43 19',coffee,2.4)+dot(21,28,3)+dot(43,28,3)+oval(32,40,4,6,ink)+path('M28 57Q16 41 28 46V35Q32 28 36 35V43Q50 42 42 59Z','#ffb073',2.5)
const tiger=dot(15,16,10,toast,3)+dot(49,16,10,toast,3)+oval(32,33,27,24,'#ff9d30',3)+oval(32,43,15,12,cream)+dot(22,31,3)+dot(42,31,3)+oval(32,39,5,3,ink)+paint('M16 15L23 13L24 22ZM28 10H36L32 24ZM41 13L48 16L40 22ZM7 31L16 35L6 37ZM57 31L48 35L58 37Z',ink)+line('M27 44Q32 50 37 44')
const owl=path('M9 6L21 14Q32 10 43 14L55 6V36Q55 58 32 58T9 36Z',umber)+dot(22,29,12,cream,2)+dot(42,29,12,cream,2)+dot(22,29,6)+dot(42,29,6)+dot(20,27,2,milk)+dot(40,27,2,milk)+path('M26 38L32 46L38 38Z',lemon,2)
const whale=path('M4 35Q4 18 22 18Q40 18 43 40L51 35Q41 30 44 20L53 24L60 18Q65 30 57 34Q53 57 25 55Q4 55 4 35Z',blue)+paint('M7 40Q18 54 48 44Q42 53 22 53Q9 52 7 40Z',cream)+dot(15,34,3)+line('M22 16Q17 6 12 9M24 15Q28 4 35 8',navy,3)+line('M28 39Q28 44 34 44',navy,3)
const seat=box(17,8,30,30,5,toast)+box(15,34,7,25,3,umber)+box(42,34,7,25,3,umber)+box(10,31,44,12,5,mint)+line('M26 16V24M38 16V24',cream,3)
const couch=box(10,45,44,10,4,umber)+box(8,11,48,37,9,lilac)+box(5,28,54,22,5,pink)+box(14,27,36,14,4,rose)+dot(22,20,2,milk)+dot(42,20,2,milk)
register('🧸',teddy,'Teddy','小熊')
register('🤫',whisper,'Quietly','小聲點')
register('📣',path('M15 29H27V55H15Z',aqua)+box(5,19,24,21,4,red)+path('M22 19L47 8V51L22 40Z',lemon)+line('M54 19Q63 29 54 39',navy,4),'Megaphone','擴音器')
register('🖼',box(4,9,56,46,4,toast)+box(9,14,46,36,1,blue,2)+dot(41,23,6,lemon)+path('M10 49L26 23L40 38L47 32L54 49Z',mint,2),'Picture','圖片')
register('🛑',path('M19 5H45L59 19V45L45 59H19L5 45V19Z',red)+box(14,27,36,10,3,milk,0),'Stop','停止')
register('🐯',tiger,'Tiger','老虎')
register('🦉',owl,'Owl','貓頭鷹')
register('🐳',whale,'Whale','鯨魚')
register('🪑',seat,'Seat','座位')
register('🛋',couch,'Cushion','坐墊')

// Career clues. Put the evidence on the object so it can be read without
// relying on the written description or the colour of its fabric.
const pipBag=(sail,diamonds)=>{
 const emblem=sail?boat:anchor
 const seam=path('M0 -6L6 0L0 6L-6 0Z',mint,1.8)+line('M-2 0L0 -2L2 0',milk,1.2)
 return path('M21 14V9Q21 3 32 3Q43 3 43 9V14H37V11Q37 8 32 8Q27 8 27 11V14Z',toast,2.4)+
  box(4,29,56,27,7,pine,2.6)+box(9,11,46,49,8,red,2.6)+
  box(14,35,36,21,5,lemon,2.1)+line('M17 39H47',umber,2.2)+
  (diamonds===2?at(24,47,1,seam)+at(40,47,1,seam):at(32,47,1,seam))+
  path('M7 27Q8 10 18 10H46Q56 10 57 27L45 34H19Z',lemon,2.6)+line('M12 21L16 15M46 15L50 21',sun,2.6)+
  dot(32,22,14.4,milk,2.3)+at(19,9,.4,emblem)
}
register('caseA',pipBag(false,2),'Anchor clasp and two patches','船錨扣和兩個補丁')
register('caseB',pipBag(true,2),'Sail clasp and two patches','帆船扣和兩個補丁')
register('caseC',pipBag(true,1),'Sail clasp and one patch','帆船扣和一個補丁')
register('cupNavy',mug.replaceAll(cream,'#193759'),'Navy cup','深藍色杯')
register('cupCream',mug,'Cream cup','奶白色杯')

// Dock badges at 64 units. Exaggerated silhouettes make neighbouring
// destinations legible on phone screens as well as desktop.
const roof=path('M8 34Q8 8 32 8T56 34Z',pine,3.3)+paint('M10 30Q13 12 31 10Q54 11 54 30Z','#40bca5')+line('M14 24Q18 15 25 14',cream,3.3)+
 path('M4 30Q32 25 60 30V35Q32 31 4 35Z',aqua,3.2)
const bush=path('M3 58Q1 49 6 47Q11 37 17 45Q24 48 21 58Z',mint,2.8)+dot(12,50,3,milk)
const home=box(8,23,48,35,6,'#ffdc93')+line('M11 52H53',toast,5)+box(24,38,16,21,7,pine)+dot(35,49,1.7,sun)+
 [16,48].map(x=>dot(x,42,5,blue,2.2)+line('M'+(x-2)+' 42l2 -2',milk,1.7)).join('')+
 bush+g('translate(64 0) scale(-1 1)',bush)+box(43,6,9,16,2,umber,2.7)+box(40,4,15,6,2,toast,2.5)+roof+dot(32,24,11,cream,2.8)+at(23,15,.28,heart)
register('home 🏠 🏡 I21',home,'Home','小屋')
const atlas=g('rotate(-7 32 32)',path('M5 14L23 8L41 15L57 10L59 49L41 55L23 48L5 55Z',cream,3.7)+
 paint('M7 16L22 10V25L14 30L7 28ZM24 11L40 17V36L33 34L29 27L24 26ZM42 39L56 31L57 47L42 53Z',mint)+
 paint('M7 39L16 36L23 28L30 34L35 40L42 39L56 28V34L43 45L34 47L23 35L18 42L7 45Z',blue)+
 line('M23 10V47M41 16V53',umber,2.4)+line('M11 46L18 46M24 42L28 42M34 45L37 44M42 40L45 36',ink,2.8))+
 path('M45 36Q31 23 31 16A14 13 0 0 1 59 16Q59 24 45 36Z',red,3.5)+dot(45,16,6,milk,2.5)+line('M36 13Q38 9 41 8',cream,2.4)
register('map',atlas,'Map','地圖')
const palette=path('M29 7Q8 9 4 28C0 53 20 62 32 57Q40 54 35 47Q32 41 43 40C68 39 58 3 29 7Z','#ffb44e',3.5)+
 paint('M6 35Q12 11 33 9Q52 10 55 24Q31 14 30 48Q14 50 6 35Z',lemon)+dot(19,41,5.5,cream,2.5)+
 [[16,25,red],[28,17,blue],[42,21,mint]].map(([x,y,c])=>dot(x,y,5.8,c,2.1)+dot(x-1.2,y-2,1.8,milk)).join('')+
 g('rotate(-27 43 35)',box(39,29,9,33,4,red,2.7)+box(35,26,17,11,2,cream)+path('M36 26Q29 22 42 4Q42 11 51 15Q58 22 51 26Z',navy)+line('M38 22L41 16',aqua,3)+line('M39 31H49',toast,2))
register('studio',palette,'Studio','設計室')
const shop=box(9,17,46,39,5,'#ffc16c',3.5)+paint('M11 27H53V37H11Z',toast)+
 box(17,35,13,20,3,pine,2.6)+dot(26,46,1.8,sun)+box(34,35,15,12,2,blue,2.5)+line('M38 43L43 38',milk,2.3)+
 box(5,54,54,5,2,cream,2.8)+
 Array.from({length:5},(_,i)=>{
  const x=5+i*10.8,u=12+8*i
  return path('M'+u+' 9h8L'+(x+10.8)+' 25Q'+(x+6)+' 35 '+x+' 25Z',i%2?cream:red,2.6)
 }).join('')+box(10,6,44,6,3,red)+line('M16 9H30',cream,2.5)+
 path('M28 7L32 2L36 7L43 9L39 14L40 22L32 18L24 22L25 14L21 9Z',lemon,2.5)
register('market',shop,'Market','市集')
const briefcase=box(21,6,22,19,6,lemon,3.5)+box(26,11,12,14,3,cream,2.2)+
 box(5,15,54,41,8,navy,3.4)+box(9,23,46,25,5,blue,0)+
 path('M5 21Q5 15 12 15H52Q59 15 59 21V31Q32 45 5 31Z',aqua,3.5)+
 line('M11 22H20M44 22H52',milk,3)+box(11,32,7,11,1.8,toast,2.2)+box(46,32,7,11,1.8,toast,2.2)+
 path('M32 22L44 26V36Q44 44 32 49Q20 44 20 36V26Z',lemon,3.1)+
 path('M32 27L35 32L40 33L36 37L37 42L32 40L27 42L28 37L24 33L29 32Z',red,1.6)
register('jobs',briefcase,'Jobs','職業')
const ferris=line('M15 58L32 27L49 58M8 58H56',ink,7)+line('M15 58L32 27L49 58M8 58H56',lemon,3.3)+dot(32,28,22,cream,3.6)+
 spin(6,60,32,28,line('M32 27V6',umber,2.5))+
 [[32,7,red],[51,18,lemon],[51,38,aqua],[32,49,blue],[13,38,red],[13,18,mint]].map(([x,y,c])=>box(x-8,y-5,16,12,5,c,2.8)+line('M'+(x-4)+' '+(y-1)+'h5',milk,2.5)).join('')+
 dot(32,28,9,lemon,3)+at(25,21,.22,heart)
register('park 🎡 I20',ferris,'Ferris wheel','摩天輪')
})()
