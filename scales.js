// No special answer list. Three or more pieces can balance a pan too.
// Suggestions enumerate all subsets and minimise taps from the present tray.
const weightSet=[1,2,3,5,8]
function scaleTip(target,active){
 let choice,best=Infinity
 for(let bits=1;bits<32;bits++){
  const list=weightSet.filter((v,i)=>bits>>i&1)
  if(list.reduce((s,n)=>s+n,0)!==target)continue
  const remove=weightSet.filter(n=>active.has(n)&&!list.includes(n))
  const add=list.filter(n=>!active.has(n))
  const taps=remove.length+add.length
  if(taps<best){
   best=taps
   choice={list,remove,add}
  }
 }
 return choice
}
function portWeight(a){
 const id=a.r.id,desk=counterStage(),goals=shuffled([6,7,9,11,13])
 const active=new Set(),selected=()=>weightSet.filter(v=>active.has(v))
 const sum=()=>selected().reduce((s,v)=>v+s,0)
 const product=()=>id==='candy'?t('Sweet','糖果'):id==='robot'?t('Cell','電池'):t('Shield','盾牌')
 let count=0,record=null,just=false
 const slope=diff=>.201*Math.tanh(diff*.298)
 let start=slope(-goals[0]),angle=()=>start,moveAt=0
 function tilt(target,pause){
  const current=angle(desk.time()-moveAt)
  moveAt=desk.time()
  desk.change()
  // Critically damped recovery from the last live angle, even on rapid taps.
  const towards=(from,to,sec)=>to+(from-to)*(1+sec*23)*Math.exp(-23*sec)
  angle=age=>pause?(age<.35?towards(current,0,age):towards(0,target,age-.35)):towards(current,target,age)
 }
 function choose(k){
  const n=+k
  if(!weightSet.includes(n))return
  if(active.has(n))active.delete(n);else active.add(n)
  const target=goals[count],amount=sum()
  just=amount===target
  if(just){
   record={goal:target,selected:selected()}
   active.clear()
   count++
   if(count===5){tilt(0,false);return a.finish()}
   sfx('got')
  }else if(amount>target)a.say('Too heavy. Tap again to remove.','太重了，再按一下拿走。')
  tilt(slope(sum()-goals[count]),just)
 }
 function reading(){
  if(count===5)return {...record,total:record.goal,done:true}
  return {selected:selected(),total:sum(),goal:goals[count]}
 }
 function picture(){
  const {goal,total,selected}=reading()
  const words=t('Left ','左邊 ')+goal+' · '+t('Right ','右邊 ')+(selected.length?selected.join(' + ')+' = ':'')+total
  return desk.window(624,312,words,'workWindow')
 }
 const decorate=host=>desk.decorate(host,(k,j,w,h,time,age)=>balanceTable(k,id,{...reading(),angle,matched:count,last:just},time,age),
  (k,key)=>k.put(48,48,1.008,0,()=>scaleGoods(k,id,null,true)))
 function view(){
  const target=goals[count],tip=scaleTip(target,active)
  const next=tip.remove[0]||tip.add[0],minus=active.has(next)
  const buttons=weightSet.map(n=>{
   const on=active.has(n)
   const text=(on?t('Remove ','拿走'):t('Add ','放上'))+product()+' '+n
   return a.btn(n,desk.icon('piece')+'<b>'+n+'</b>'+(on?'<i>✓</i>':''),text,(on?'selected ':'')+(a.help&&next===n?'suggest':''))
  }).join('')
  const hint=tip.list.join(' + ')+' = '+target+' · '+(minus?t('Remove ','拿走 '):t('Add ','放上 '))+next
  const prompt=t('Balance both sides. Make ','放上砝碼。兩邊都要是 ')+target+t('.','。')
  const reply=just?'✓ '+record.selected.join(' + ')+' = '+record.goal:
   active.size?selected().join(' + ')+' = '+sum():t('Tap to add or take back.','按一下放上去，再按拿回來。')
  return {prompt,status:count+'/5',board:picture()+a.group(buttons,'weightPieces'),reply:a.help?'':reply,hint}
 }
 return {choose,decorate,view,key(k){if(weightSet.includes(+k))return k},
  souvenir(host){
   const line=id==='candy'?t('Five bags of sweets for the picnic!','五袋糖果，帶去野餐！'):id==='robot'?t('Pixel has enough power to light up the pier.','小光夠電照亮整個碼頭了。'):t('The last shield is ready. The little dragon can nap!','最後一塊盾牌做好了，小龍可以睡午覺了！')
   host.innerHTML=picture()+'<p class="twinDone">'+line+'</p>'
   decorate(host)
  }}
}
