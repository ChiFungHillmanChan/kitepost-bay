// Browser-side checks. A guest label should remain near the character and
// legible without intercepting the next tap or hiding either pair of eyes.
module.exports=()=>{
 const faults=[],sample=[]
 if(!crew.on)return {faults,sample}
 const seen=[]
 const hud=[...document.querySelectorAll('#pins button,#place,.tool,#task,#dock,#hint,#roomExit,#parkBar,#expeditionDock,#duoTouch,#festivalBar,#streetBar')].filter(b=>!b.hidden).map(b=>[b.dataset.pin||b.id||b.className,b.getBoundingClientRect()])
 const feet=[S,crew].map(a=>world.project(a.x,0,a.z))
 const eyes=[S,crew].map(a=>world.project(a.x,world.is3d?1.812:1.944,a.z))
 for(let j=0;j<2;j++){
  const badge=$('avatar'+(j+1)),r=badge.getBoundingClientRect()
  const [x,y]=feet[j],key='P'+(1+j)
  if(x<0||x>=innerWidth||y<0||y>=innerHeight)continue
  const distance=(u,v)=>Math.hypot(Math.max(0,r.left-u,u-r.right),Math.max(0,r.top-v,v-r.bottom))
  const d=distance(x,y),other=distance(...feet[1-j])
  const note=(why,label)=>faults.push([why,key,label,Math.round(x),Math.round(y),Math.round(r.x),Math.round(r.y)])
  if(!r.width||r.left<-.5||r.right>innerWidth+.5||r.top<-.5||r.bottom>innerHeight+.5)note('off','tag')
  for(let [target,R] of [...seen,...hud]){
   if(R.width<1||R.height<1)continue
   const w=Math.min(r.right,R.right)-Math.max(r.left,R.left)
   const h=Math.min(r.bottom,R.bottom)-Math.max(r.top,R.top)
   if(w>1&&h>1)note('overlap',target)
  }
  if(eyes.some(([x,y])=>distance(x,y)<=2))note('eyes','tag')
  if(d>Math.max(34,Math.abs(eyes[j][1]-y)*1.56))note('drift',Math.round(d))
  if(d>other+12)note('other',Math.round(d-other))
  sample.push([Math.round(d),Math.round(x-r.x-r.width*.5),Math.round(y-r.y-r.height*.5)])
  seen.push([key,r])
 }
 return {faults,sample}
}
