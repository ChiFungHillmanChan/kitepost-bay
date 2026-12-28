// The hardback, leaves, pivots and characters share one scene hierarchy.
// Either instanced geometry or a software depth buffer paints each node.
// Neither painter is responsible for deciding when a page has been solved.
const paperBook=(()=>{
 const sin=Math.sin(.506),cos=Math.cos(.506)
 const aim=(x,y,z)=>[640+x*100,1450/3+(sin*z-cos*y)*100]
 const point=(v,[x=0,y=0,z=0,rx=0,ry=0,rz=0,w=1,h=w,d=w])=>{
  v.position.set(x,y,z);v.rotation.set(rx,ry,rz);v.scale.set(w,h,d)
 }
 const bar=(u,v,w=1,d=w)=>{
  const [x,y,z]=u,[a,b,c]=v
  const dx=a-x,dy=b-y,dz=c-z,h=Math.hypot(dx,dy,dz)
  return h>.0001?[(x+a)*.5,(y+b)*.5,(z+c)*.5,Math.atan2(dz,dy),0,-Math.asin(Math.min(1,Math.max(-1,dx/h))),w,h,d]:false
 }
 function build(draft,gpu){
  const root=new T.Group(),moves=[]
  function attach(g,loc,parent=root){
   if(typeof loc==='function')moves.push(f=>{
    const v=loc(f)
    g.visible=!!v
    if(v)point(g,v)
   })
   else if(loc)point(g,loc)
   parent.add(g)
   return g
  }
  function add(paint,loc,parent){
   if(gpu)return attach(gpu.buildProp(paint),loc,parent)
   const g=attach(new T.Group(),loc,parent)
   g.paint=paint
   return g
  }
  const joint=(loc,parent)=>attach(new T.Group(),loc,parent)
  function cast(index,loc,pose,parent,dyes){
   const joints={}
   for(const [id,bone,x,y,z] of characterJoints)joints[id]=joint(bone?[x,y,z]:loc,bone?joints[bone]:parent)
   const {root:r}=joints
   r.joints=joints
   let pen
   const kit={ink:'#3c3340',red:'#ed4754',milk:'#fffdf2',cream:'#fff1cb',gold:'#ffa723'}
   for(const name of ['at','box','cir','orb','part','leaf','wire'])kit[name]=(...p)=>pen[name](...p)
   const bind=(bone,draw)=>add(k=>{pen=k;draw();pen=null},null,joints[bone])
   const a=hideaways[index]
   littleResident(kit,r,bind,dyes?{...a,colors:dyes}:a)
   r.shade.visible=false
   moves.push(f=>{
    const m=pose?.(f)||{}
    const time=f.calm?0:f.t+(m.phase||0)
    poseCharacter(r,time,m.stride||0,m.wave||0,m.pitch??-.37,f.calm,m.walk||0,m)
    m.hands?.(joints)
   })
   return r
  }
  const kit={add,joint,cast,bar}
  foldArt.volume(kit,draft)
  draft.scene(kit,draft)
  let scene,camera,pixel,ink
  if(gpu){
   scene=new T.Scene()
   camera=new T.OrthographicCamera(-6.4,6.4,3.6,-3.6,.1,80)
   const focus=(145/30-3.6)/cos
   camera.position.set(0,focus+sin*31,cos*31);camera.lookAt(0,focus,0)
   const light=new T.DirectionalLight('#fff1e1',2.148)
   light.position.set(-4.75,8,5.5)
   const rim=new T.DirectionalLight(draft.rim||'#ffcb82',.854)
   rim.position.set(2,6,-7.42)
   scene.add(root,light,rim,new T.HemisphereLight('#fffcf6','#f7d4e6',1.905))
  }else{
   pixel=document.createElement('canvas')
   pixel.width=384;pixel.height=216;ink=pixel.getContext('2d',{willReadFrequently:true})
  }
  function fold(k){
   function show(g){
    if(!g.visible)return
    const {position:p,rotation:r,scale:s}=g
    k.at(p.x,p.y,p.z,()=>{
     if(g.paint)g.paint(k)
     for(const child of g.children)show(child)
    },r.x,r.y,r.z,s.x===s.y&&s.y===s.z?s.x:[s.x,s.y,s.z])
   }
   show(root)
  }
  let closed=false
  function paint(ctx,frame){
   if(closed)return false
   for(const move of moves)move(frame)
   if(gpu){
    const mirror=gpu.mirrorSize(1280,720)
    if(!mirror||mirror.getContext().isContextLost())return false
    mirror.render(scene,camera)
    ctx.drawImage(mirror.domElement,0,0)
   }else{
    ink.clearRect(0,0,384,216)
    portPixels(ink,null,null,192,145,{fold})
    ctx.imageSmoothingEnabled=false
    ctx.drawImage(pixel,0,0,1280,720)
    ctx.imageSmoothingEnabled=true
   }
   return true
  }
  return {paint,pixel:!!pixel,root,dispose(){
   if(closed)return
   closed=true
   if(gpu)gpu.disposeGroup(scene)
  }}
 }
 return {build,aim,sin,cos,bar}
})()
