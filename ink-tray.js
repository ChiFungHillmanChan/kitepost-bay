// Painted shapes for the play tables. Letter pictures, the paper exiting the
// press and the take-home edition all use the same paths in local units.
function portInk(c){
 const ink='#432b42',milk='#fff9df',red='#ef5451',coral='#ff8361',rose='#ff8fab',ice='#b3eff6',blue='#377fce',teal='#128484',sky='#51c9ed',night='#38376b',berry='#ae3f65',green='#74c865',fir='#217769',plum='#855baf',tan='#ecac67',wood='#955232',gold='#ffc63d'
 c.lineCap=c.lineJoin='round'
 function paint(p,v,s,w){
  if(v){c.fillStyle=v;c.fill(p)}
  if(w&&s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
 }
 function path(d,v,s=ink,w=2.9){paint(new Path2D(d),v,s,w)}
 const line=(d,col=ink,w=2.9)=>path(d,null,col,w)
 function oval(x,y,a,b,v,s=ink,w=2.9){
  const p=new Path2D()
  p.ellipse(x,y,a,b,0,0,2*Math.PI)
  paint(p,v,s,w)
 }
 const dot=(x,y,r,v=ink)=>oval(x,y,r,r,v,null)
 const ring=(x,y,r,v,s=ink,w=2.9)=>oval(x,y,r,r,v,s,w)
 function rect(x,y,a,b,v,r=0,s=ink,w=2.9){
  const p=new Path2D()
  p.roundRect(x,y,a,b,r)
  paint(p,v,s,w)
 }
 function put(x,y,scale,angle,fn,h=scale){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,h);fn();c.restore()
 }
 function print(txt,x,y,px,color=ink,max=900,align='center',weight=850){
  c.fillStyle=color;c.textAlign=align
  c.textBaseline='middle'
  c.font=weight+' '+px+'px ui-rounded,"Avenir Next","PingFang TC",system-ui,sans-serif'
  c.fillText(txt,x,y,max)
 }
 const streak=(x,y,w,v=milk)=>rect(x,y,w,3,v,1.5,null)
 const spark=(x,y,s,v=gold)=>put(x,y,s,0,()=>path('M0-9Q2-2 8 0Q1 2 0 9Q-2 2-8 0Q-1-2 0-9Z',v,null))
 const star=(x,y,s,v=gold,angle=0)=>put(x,y,s,angle,()=>path('M0-34L10-11L35-10L15 6L22 32L0 18L-22 32L-15 6L-35-10L-10-11Z',v))
 function grad(x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
 }
 const smile=(x,y,s=1)=>put(x,y,s,0,()=>{
  for(const j of [-1,1]){
   dot(11*j,-3,3.1);dot(11*j+.54,-4.05,1,milk);oval(16*j,3,4,2.4,rose,null)
  }
  line('M-4 2q4 6 8 0')
 })
 return {c,ink,milk,red,coral,rose,ice,blue,teal,sky,night,berry,green,fir,plum,tan,wood,gold,path,line,oval,dot,ring,rect,put,print,streak,spark,star,grad,smile}
}
