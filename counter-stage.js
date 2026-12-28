// Illustrated counters. Nothing game-critical waits for an animation.
// Commands update the board immediately. A fresh view can always render
// straight to the steady pose, including after a language or motion change.
function counterStage(){
 let root,callback,handle=0,then=-1,elapsed=0,start=-3
 const prints=new Map()
 const icon=(key,name='',css='')=>'<canvas class="counterToken '+css+'" data-picture="'+key+'" width="192" height="192" '+(name?'role="img" aria-label="'+name+'"':'aria-hidden="true"')+'></canvas>'
 const window=(w,h,label,cls='')=>'<canvas class="counterScene '+cls+'" role="img" aria-label="'+label+'" width="'+w*2+'" height="'+h*2+'"></canvas>'
 const change=()=>{start=elapsed}
 function draw(now){
  if(!root?.isConnected||!modal.open)return stop()
  if(document.hidden||preferences.open){then=now}
  else if(now-then>=1000/25||then<0){
   elapsed+=then<0?0:Math.min(.071,Math.max(0,(now-then)/1000))
   then=now
   callback()
  }
  if(!S.calm)handle=requestAnimationFrame(draw)
 }
 function stop(){
  cancelAnimationFrame(handle)
  then=-1
  if(root?.dispose===stop)root.dispose=null
  root=callback=null
 }
 function decorate(host,paint,picture,live=true){
  cancelAnimationFrame(handle)
  root=host
  const list=[...root.querySelectorAll('.counterScene')].map((b,i)=>{
   const w=b.width/2,h=b.height/2,c=b.getContext('2d')
   c.setTransform(2,0,0,2,0,0)
   const pen=portInk(c)
   return ()=>{
    c.save();c.clearRect(0,0,w,h)
    paint(pen,i,w,h,S.calm?0:elapsed,S.calm?3:Math.max(0,elapsed-start))
    c.restore()
   }
  })
  for(const cv of root.querySelectorAll('.counterToken')){
   const id=cv.dataset.picture
   let token=prints.get(id)
   if(!token){
    const c=cv.getContext('2d')
    c.setTransform(2,0,0,2,0,0);picture(portInk(c),id)
    // Retain only the tiny image. Keeping a button through the canvas
    // would also keep the obsolete table and its event listeners.
    token=document.createElement('canvas')
    token.width=token.height=192;token.getContext('2d').drawImage(cv,0,0)
    prints.set(id,token)
   }else cv.getContext('2d').drawImage(token,0,0)
  }
  if(!list.length)return
  root.dispose=stop
  callback=()=>{for(const frame of list)frame()}
  callback()
  if(live&&!S.calm)handle=requestAnimationFrame(draw)
 }
 return {icon,window,change,decorate,stop,time:()=>elapsed}
}
function counterPhase(now,delay,duration){
 const t=Math.max(0,Math.min(1,(now-delay)/duration))
 return t*t*(3-2*t)
}
