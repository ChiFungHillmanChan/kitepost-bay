
// Illustrated feedback for the twelve story activities. Each drawing uses
// the current arrangement. No other copy of the solution is stored here.
const lessonArt=(()=>{
 const ink='#623b42',teal='#1d9189',blue='#409dd0',green='#84c252',milk='#fff8df',red='#e95343',gold='#ffc231',tan='#cb7940'
 const svg=(w,h,body,attr='')=>'<svg '+attr+' viewBox="0 0 '+w+' '+h+'" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
 const path=(d,c=ink,w=3,f='none')=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>'
 const dot=(x,y,r,f,c=ink,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>'
 const g=(x,y,h,deg=0,s=1)=>'<g transform="translate('+x+' '+y+') rotate('+deg+') scale('+s+')">'+h+'</g>'
 const rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 function flake(index,j){
  const color=[red,blue,teal][j]
  const sig=[dot(18,16,7,milk,ink),path('M18 7L27 24H9Z',ink,1.4,milk),path('M10 8H26V24H10Z',ink,1.4,milk)]
  if(index===2)return svg(36,33,path('M2 3H34V29L18 26L2 29Z',ink,1.8,color)+sig[j])
  return index===8?chimeMark(j,36):art('I'+(16+j),48)
 }
 function basin(n){
  const sun=g(51,35,rep(8,j=>g(0,0,path('M0 -21V-26',gold,4),45*j))+dot(0,0,16,gold,tan,2)+dot(-6,-1,1,ink)+dot(6,-1,1,ink)+path('M-3 5Q0 7 3 5',ink,1.6))
  const vapour=rep(4,j=>g(51+j*21,84,path('M0 31Q-7 21 0 14T0 0',blue,2)+path('M-5 5L0 0L4 6',blue,2)))
  const cloud=g(182,32,path('M-29 8C-54 6 -49 -18 -24 -15Q0 -48 18 -20Q61 -24 44 4Q37 13 -29 8Z',blue,3,milk))
  const rain=rep(12,j=>g(163+(j%4)*16,47+Math.floor(j/4)*12,path('M0 0L-4 8',blue,3)))
  const hill=path('M0 104L153 73L203 90Q246 68 305 88H330V130H0Z',green,0,green)+
   path('M190 78Q319 82 206 98Q143 106 203 118L213 130H14V110Q50 93 139 95T190 78Z',teal,2,'#73dfe6')+path('M33 109H78M120 106H130M84 122H117',milk,3)
  const shaft=path('M247 109L253 71H266L271 109Z',ink,2,tan)
  const mill=rep(12,i=>g(260,69,path('M0 0L0 -26',ink,3)+path('M-7 -24H7V-31H-7Z',ink,2,tan),30*i))+dot(260,69,6,gold)
  return '<div class="rainRoute '+(n===3?'rainFlow':'')+'">'+svg(314,130,
   '<rect x="0" width="314" height="130" rx="15" fill="#bce7f8"/>'+hill+shaft+mill+
   '<g opacity="'+(n>=1?1:.17)+'">'+sun+vapour+'</g><g opacity="'+(n>=2?1:.12)+'">'+cloud+'</g>'+
   '<g opacity="'+(n>=3?1:.06)+'" class="raindrops">'+rain+'</g>'+path('M88 42Q111 21 128 21L118 16M128 21L122 32',teal,3)+
   path('M237 42Q278 31 294 54L293 41M294 54L280 50',teal,3))+'</div>'
 }
 function tray(i,amount,count){
  return '<div class="bunGroup mat'+i+'">'+rep(Math.max(count,amount),j=>'<span class="'+(j>=count?'extraBun':'')+'">'+(j<amount?breadStamp(i,47):'')+'</span>')+'</div>'
 }
 function windRose(n,dirs){
  const found=dirs=>'<div class="qwindFacts">'+dirs.join('')+'</div>'
  const arrow=path('M11 83Q68 71 134 82L122 72M134 82L121 92',teal,5)
  const wave=path('M25 21Q47 9 81 23T143 21L132 38L144 57Q118 72 78 58T25 56Z',ink,2,red)+path('M43 18V52M85 27V57M114 30V58',milk,7)
  const pole=path('M20 16V85',ink,7)+dot(20,13,7,gold)
  const flag=svg(160,100,pole+wave+arrow)
  return '<div class="qwind"><span></span><span>↑ '+dirs[0]+'</span><span></span><span>'+dirs[3]+'</span>'+flag+'<span>'+dirs[1]+'</span><span></span><span>↓ '+dirs[2]+'</span></div>'+
   (n?found(['<span>'+t('From ','來自')+dirs[3]+'</span>',n>1?'<span> → '+t('To ','吹向')+dirs[1]+'</span>':'']):'')
 }
 function scales(parts,where){
  const value=s=>parts.reduce((a,n,j)=>a+(where[j]===s?n:0),0)
  const lift=Math.sign(value(1)-value(0))*14
  const trays=rep(2,j=>{
   const dx=j===1?1:-1,y=29+dx*lift
   const basket=path('M0 0L-36 31H36L0 0',ink,1.9)+path('M-41 30H41L28 42H-28Z',ink,2,gold)
   const load=parts.flatMap((v,i)=>j===where[i]?[i]:[])
   const shapes=load.map((i,k)=>{
    const mark=i===2?path('M-13 0L0 -20L13 0Z',ink,1.5,red):path('M-9 0V-16H9V0Z',ink,1.5,blue)
    return g(21*(k-(load.length-1)/2),30,mark+rep(parts[i],u=>dot(i===2?(u?4:-4):0,-6,2.7,milk,ink,1)))
   }).join('')
   return g(152+dx*96,y,basket+shapes+dot(0,0,5,gold))
  })
  return '<div class="qscale">'+svg(304,93,path('M152 27L128 86H176Z',ink,2,tan)+
   path('M56 '+(29-lift)+'L248 '+(29+lift),teal,9)+trays+dot(152,29,9,gold))+'</div>'
 }
 return {flake,basin,tray,windRose,scales}
})()
