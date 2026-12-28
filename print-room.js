// A study uses the actual cottage, furniture, carrier and festival kite.
// The room never visits another map, advances the wind, or moves a live door.
const printRoom=(()=>{
 const choice=(k)=>t(['On me','Furniture','Cottage','Kite'][k],['穿上身','家具','小屋','風箏'][k])
 const panelName=()=>t('Try your pattern','試試你的圖案')
 function kiteBody(kit,design,border=kit.gold){
  const {milk,box,cir,cream,gold,patch}=kit
  box(milk,0,0,-.071,2.523,2.523,.112,0,0,Math.PI/4)
  box(border,0,0,-.038,2.423,2.423,.133,0,0,Math.PI/4)
  box(design.color,0,0,0,2.24,2.24,.16,0,0,Math.PI/4)
  if(design.patch)patch(design.patch,0,0,.106,1.561)
  else{
   for(let i=0;i<4;i++)box(gold,0,0,.113,.074,1.523,.042,0,0,i*Math.PI/4)
   cir(cream,0,0,.15,1.047,.118,1.047,Math.PI/2)
   cir(gold,0,0,.219,.912,.119,.912,Math.PI/2)
  }
  for(let i=0;i<7;i++){
   const tail=Math.sin(i*.817)*.203,level=-1.625-i*.257
   box(i%2?milk:border,tail,level,0,.105,.354,.091,0,0,Math.cos(i*.821)*.479)
   if(i%3===1)for(let s of [-1,1])box(border,tail+s*.113,level,0,.211,.214,.093,0,0,.793)
  }
 }
 function model(kit,{kind:k,design,theme,r}){
  const {at}=kit
  if(k===3)return at(0,2.49,0,()=>kiteBody(kit,design),-.16,0,0,.827)
  if(k===1){
   const u=design.f,scale=[1.13,1.94,.99,1.085,1.83][u],h=[.952,.551,.827,1.14,1.004][u]
   return at(0,1.96,0,()=>{
    at(0,-h,0,()=>craftedFurniture(kit,design),0,r*Math.PI/2)
   },u===4?.09:u===1||u===2?.733:.341,0,0,scale)
  }
  const [x,z]=doors.cottage
  at(0,1.894,0,()=>at(-x,-(theme||design.deco===8?2.73:2.37),1.24-z,()=>{
   harbourHouse({...kit,hinge:(_x,_z,_u,fn)=>fn()},'cottage',{house:design,theme})
  }),.168,0,0,theme||design.deco===8?.661:.719)
 }
 function mount(el,study,action='still'){
  const {kind:k,look,role=0,r=0}=study
  if(k===0){
   castView(el,{...look,avatar:{...look.avatar,studioTurn:r}},role,r,action)
  }else{
   el.replaceChildren()
   if(world.is3d)world.preview(el,{study})
   if(!el.childElementCount){
    const painter=world.printPreview?world:flatWorld(document.createElement('canvas'),true)
    painter.printPreview(el,study)
   }
  }
  const canvas=el.querySelector('canvas')
  if(canvas)canvas.setAttribute('aria-label',study.label||choice(k))
 }
 function swatch(pixels){
  let out='<svg viewBox="0 0 8 8" class="clothTile" shape-rendering="crispEdges" aria-hidden="true">'
  for(let n=0;n<64;n++)out+='<rect x="'+n%8+'" y="'+(n>>3)+'" width="1" height="1" fill="'+pixels[n]+'"/>'
  return out+'</svg>'
 }
 // The sample and its swatch are separately useful on a small phone.
 function stage(s,html=''){
  const {kind:k,design}=s
  return '<div class="tryStage item'+k+'"><div id="printMount"></div><div class="printCorner">'+swatch(design.patch)+'</div>'+html+'</div>'
 }
 return {model,kiteBody,mount,swatch,stage,panelName,choice}
})()
