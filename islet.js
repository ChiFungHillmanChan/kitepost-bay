
// The former record only counted wins. Do not infer a completed bed, or
// pay for an existing island seal, from the number of times someone played.
const shorePlots=(()=>{
 const plot=[[20,17],[10,21.5],[30,21.5]]
 const letters=d=>S.shores?.[d-4]||[null,null,null]
 const memory=(d,place)=>letters(d)[place]
 const count=d=>letters(d).filter(v=>v!=null).length
 const adjacent=(i,n=3)=>[i,i-n,i-1,i+1,i+n].filter(j=>j>=0&&j<n*n&&Math.abs(j%n-i%n)<2)
 function latin(code,n){
  if(typeof code!=='string'||code.length!==n*n||!/^[0123]+$/.test(code)||n===3&&code.includes('3'))return false
  for(let i=0;i<n;i++){
   const col=Array.from({length:n},(_,j)=>code[j*n+i])
   if(new Set(code.slice(i*n,(i+1)*n)).size<n||new Set(col).size<n)return false
  }
  return true
 }
 function valid(s,int){
  if(s.novaSky!==undefined&&!int(s.novaSky,2))return false
  if(s.shores===undefined)return true
  const a=s.shores
  return Array.isArray(a)&&a.length===2&&a.every((r,j)=>
   Array.isArray(r)&&r.length===3&&r.filter(v=>v!=null).length<=(s.excursions?.[j]||0)&&
   r.every((code,i)=>code===null||(j?int(code,8):latin(code,i===2?4:3))))
 }
 function mark(d,i,v){
  S.shores??=[[null,null,null],[null,null,null]]
  S.shores[d-4][i]=v
 }
 function effect(d,i){
  const spots=t(['The square','The west bed','The east bed'],['廣場','西邊花圃','東邊花圃'])
  const domes=t(['The square','The west pool','The east pool'],['廣場','西邊星池','東邊星池'])
  return d===4?spots[i]+t(' now shows the flowers you planted. Look for the bee!','種上了你排好的花。去看看小蜜蜂吧！'):
   domes[i]+t(' shows the path of your last light. Look for its gold centre.','亮起你最後一按的光路。看看金色的中心吧。')
 }
 function badge(d,i){
  const code=memory(d,i),n=d===4&&i===2?4:3
  if(code==null)return '<span class="emptyBoard" aria-hidden="true">◇</span>'
  const g=d===4,hit=g?[]:adjacent(code)
  const tiles=Array.from({length:n*n},(_,j)=>{
   const x=12+16*(j%n),y=12+16*Math.floor(j/n)
   if(g)return '<circle cx="'+x+'" cy="'+y+'" r="6.1" fill="'+bloom[code[j]]+'"/>'
   return '<path transform="translate('+x+' '+y+')" d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="'+(j===code?'#ffac2e':hit.includes(j)?'#fff1a6':'#a19cf6')+'"/>'
  }).join('')
  return '<svg class="plotPreview" viewBox="0 0 '+(n*16+8)+' '+(n*16+8)+'" aria-hidden="true" width="52" height="52" style="background:'+(g?'#336841':'#343475')+'">'+tiles+'</svg>'
 }
 function line(d,place){
  const done=memory(d,place)!=null
  return '<div class="plotLine">'+badge(d,place)+'<span>'+islandStops(d)[place][3]+(done?' ✓':'')+'</span></div>'
 }
 const sky=()=>S.novaSky??1
 function sun(){
  const {show,b,quit,note}=shoreGames
  const title=t('Time at Starfall Point','星落岬的天空')
  const row=t(['Day','Sunset','Starlight'],['日間','黃昏','星光夜'])
  const scenes=row.map((s,i)=>b(i,'<span class="skySample s'+i+'"><i></i><b></b></span>'+s,i===sky()))
  show(title,note(t('Choose a sky for Nova. All three puzzles are open all day.','為小星選擇一片天空。不論哪個時段，三個遊戲都可以玩。'))+
   '<div class="bayChoices novaTimes">'+scenes.join('')+'</div>',k=>{
    if(protectedSlot)return
    S.novaSky=+k
    if(save()){closePanel();toast(title+' · '+row[+k])}
   },[quit()],sun)
 }
 function pin(add){
  if(S.d===5&&!S.club?.lens)add({id:'novaClock',x:27,z:10,front:[27,11.81]},icon('star',22)+' '+t(['Day','Sunset','Night'][sky()],['日間','黃昏','夜晚'][sky()]),t('Change the sky','選擇天色'),'person plotPin',4.394,sun)
 }
 const bloom=['#fa5255','#fffcec','#748afc','#ffbd3e']
 function coords(i,n,j){
  const [x,z]=plot[i]
  const sx=(i?3.515:2.662)/(n-1),sz=(i?2.09:2.411)/(n-1)
  return [x+sx*(j%n-(n-1)/2),z+sz*(Math.floor(j/n)-(n-1)/2)]
 }
 function pathAt(i,time,n){
  const f=(time*.443+i*3.417)%(n*n)
  const step=Math.floor(f),s=.5-.5*Math.cos((f-step)*Math.PI)
  const [x,z]=coords(i,n,step),[X,Z]=coords(i,n,(step+1)%(n*n))
  const y=(i?1.247:.729)+.261*Math.sin(s*Math.PI)+.096*Math.sin(time*5.07)
  return [x+s*(X-x),y,z+s*(Z-z),X<x?-1:1]
 }
 return {mark,valid,plot,count,memory,adjacent,effect,badge,line,sun,sky,pin,bloom,coords,pathAt}
})()

function bedsOutside(k,d){
 const {at,orb,cir,part,box,wire,leaf,pivotAt,shield}=k
 const blue='#4581ca',sky='#61cff0',gold='#ffc431',honey='#fa9b23',teal='#348862',cream='#fffddf',ink='#433564',peat='#935433'
 const grove=d===4
 for(let i=0;i<3;i++){
  const code=shorePlots.memory(d,i)
  if(code==null)continue
  const n=grove&&i===2?4:3
  const [x,z]=shorePlots.plot[i],y=i?.401:.184
  // Both outer gardens occupy the same low raised beds. The middle one
  // is a flat, inset mosaic which can still be crossed on foot.
  if(!i){
   cir(grove?'#df9e49':'#ca9049',x,.114,z,5.93,.094,5.622)
   cir('#fff5b6',x,.147,z,5.763,.068,5.419)
   cir(grove?'#6fc589':'#556bb2',x,y-.036,z,5.472,.082,5.129)
   for(let j=0;j<20;j++){
    const angle=j*Math.PI*.1
    orb(j%2?cream:gold,x+Math.cos(angle)*2.639,.198,z+Math.sin(angle)*2.478,.091,.066,.095)
   }
  }
  if(!grove){
   const halo=shorePlots.adjacent(code),[u,v]=shorePlots.coords(i,n,code)
   for(let j of halo)if(j!==code){
    const [r,w]=shorePlots.coords(i,n,j)
    wire(u,y+.079,v,r,y+.079,w,.094,gold)
   }
   for(let j=0;j<9;j++){
    const [r,w]=shorePlots.coords(i,n,j)
    const on=halo.includes(j),central=j===code,c=central?honey:on?gold:sky
    cir(ink,r,y+.051,w,.632,.123,.633)
    cir(c,r,y+.117,w,.534,.074,.542)
    part('cu',central?cream:on?'#fff1b0':'#bcb7ff',r,y+.17,w,.302,.075,.316)
    if(on&&i)orb(c,r,y+.257,w,.284,.244,.287)
   }
   // One small illuminated rosette on the dome per district challenge.
   const a=(i===1?-1:i===2?1:0)*.646
   at(20,0,7.42,()=>{
    const r=3.819
    cir(gold,0,5.386,r-.191,1.411,.341,1.402,Math.PI/2)
    cir(ink,0,5.387,r,1.239,.113,1.236,Math.PI/2)
    for(let j=0;j<9;j++)part('su',j===code?honey:halo.includes(j)?cream:blue,(j%3-1)*.282,5.401+(1-Math.floor(j/3))*.282,r+.091,.207,.221,.143)
   },-.016,a)
   pivotAt(u,y+.292,v,()=>{
    part('bu',cream,0,0,0,.076,.08,.717)
    part('bu',cream,0,0,0,.717,.08,.076)
   },(g,t,calm)=>{g.rotation.y=calm?.76:t*1.183;g.scale.setScalar(calm?.71:.66+.27*Math.sin(t*2.28+i))})
  }else{
   for(let j=0;j<n*n;j++){
    const [u,v]=shorePlots.coords(i,n,j),a=+code[j],color=shorePlots.bloom[a]
    cir(teal,u,y+.018,v,n===4?.703:.844,.047,n===4?.671:.797)
    for(const s of [-1,1])leaf('#82c947',u+s*.181,y+.06,v+.113,.406,.102,.19,0,s*.558)
    if(!i){
     const petals=[3,6,4,5][a]
     for(let j=0;j<petals;j++){
      const phase=Math.PI*2*j/petals
      orb(color,u+.23*Math.sin(phase),y+.089,v+.22*Math.cos(phase),.273,.071,.228)
     }
     cir(gold,u,y+.135,v,.326,.052,.327)
    }else{
     cir(teal,u,y+.161,v,.062,.328,.059)
     for(let m=0;m<[3,6,5,5][a];m++){
      const a0=m*Math.PI*2/[3,6,5,5][a]
      if(a===0)orb(color,u+(m-1)*.145,y+.387,v+(m%2)*.116,.273,.489,.294,0,0,-(m-1)*.281)
      else if(a===2)orb(color,u+Math.sin(a0)*.173,y+.367,v+Math.cos(a0)*.17,.221,.347,.24)
      else orb(color,u+Math.sin(a0)*.198,y+.413,v+Math.cos(a0)*.213,.265,.157,.237)
     }
     orb(a===3?peat:gold,u,y+(a===0?.597:a===2?.538:.489),v,.213,.172,.229)
    }
   }
   pivotAt(x,y,z,()=>{
    orb(gold,0,0,0,.653,.438,.476)
    for(let m of [-1,1]){
     cir(ink,m*.101,0,0,.438,.073,.467,0,0,Math.PI/2)
     orb(cream,m*.107,.224,-.053,.22,.424,.194,0,0,-m*.718)
    }
    orb(honey,.271,.003,0,.336,.422,.452)
    orb(ink,.352,.053,.187,.084,.119,.076)
   },(g,t,calm)=>{
    const [u,h,v,dir]=shorePlots.pathAt(i,calm?.683:t,n)
    g.position.set(u,h,v)
    g.scale.x=dir
    g.rotation.z=calm?.15:Math.sin(t*5.71)*.176
   })
  }
 }

}

function bedPixels(k,d){
 const {box,oval,edge,line,shape}=k,tree=d===4
 const tea='#318762',gold='#ffbe2a',indigo='#32416f',white='#fffedd'
 for(let i=0;i<3;i++){
  const code=shorePlots.memory(d,i)
  if(code==null)continue
  const n=tree&&i===2?4:3
  const [x,z]=shorePlots.plot[i]
  const u=x*14,v=z*10-(i?5:1)
  if(i){
   oval(u,v,39,18,indigo)
   oval(u,v,38,17,tree?'#6eb942':'#2287a5')
  }else{
   oval(u,v,42,28,'#df9e49');oval(u,v,40,27,'#fff6cf');oval(u,v,38,25,tree?'#6fc589':'#556bb2')
  }
  const pt=j=>{
   const [ux,vz]=shorePlots.coords(i,n,j)
   return [Math.round(ux*14),Math.round(vz*10)-(i?5:1)]
  }
  const halo=tree?[]:shorePlots.adjacent(code)
  if(!tree)for(const j of halo)line(...pt(j),...pt(code),gold,2)
  for(let j=0;j<n*n;j++){
   const [px,py]=pt(j)
   if(tree){
    const id=+code[j],ink=shorePlots.bloom[id]
    oval(px,py,6,4,tea)
    if(id===0){
     for(const l of [-1,0,1])line(px+2*l,py-4,px,py,ink,2)
    }else if(id===3){
     for(const l of [-1,1])line(px-l*3,py-4,px+l*3,py,ink,2)
    }else if(id===2){
     oval(px,py-1,4,3,ink);box(px-3,py,7,2,ink);box(px-1,py+2,2,1,gold)
    }else{
     box(px-4,py-2,9,3,white);box(px-1,py-4,3,7,white)
     box(px-1,py-2,3,3,gold)
    }
   }else{
    const col=code===j?'#ff9959':halo.includes(j)?gold:'#8dc9eb'
    oval(px,py,5,4,indigo);oval(px,py,4,3,col)
    box(px-1,py-1,3,3,white)
    if(code===j){box(px-1,py-5,2,11,white);box(px-6,py-1,13,2,white)}
   }
  }
 }

}
function bedLife(k,d,t){
 const {box,oval,line}=k
 for(let i=0;i<3;i++){
  const code=shorePlots.memory(d,i)
  if(code==null)continue
  if(d===4){
   const [x,y,z,s]=shorePlots.pathAt(i,S.calm?.683:t,i===2?4:3)
   const u=x*14,v=z*10-y*11
   oval(u,v,5,3,'#643139');oval(u,v,4,2,'#ffbb31')
   box(u-2,v-2,2,5,'#643139');box(u+3*s,v-1,1,2,'#442b39')
   for(let j of [-1,1])oval(u+2*j,v-3,2,2,'#fffcea')
  }else{
   const x=280+(i===1?-1:i===2?1:0)*27
   const y=i?48:51
   const group=shorePlots.adjacent(code)
   oval(x,y,11,11,'#47315a')
   oval(x,y,10,10,'#f8b449')
   oval(x,y,9,9,'#312455')
   for(let j=0;j<9;j++)box(x+5*(j%3-1)-1,y+5*(Math.floor(j/3)-1)-1,3,3,j===code?'#ff9944':group.includes(j)?'#fff6a7':'#736ab4')
  }
 }
}

