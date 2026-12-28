// A small ink moth appears beside the friend who needs help. Each parcel
// matches one desk. The signal belongs to the live request, never an outfit,
// catalogue photo, saved character or collision obstacle.
const streetInk=(()=>{
 const plum='#623b9a',dark='#40275d',berry='#ff5971',milk='#fffce4',lake='#2e86c8',star='#ffcd49',leaf='#3ec18b'
 const inks=[lake,berry,'#42bab3','#8e58d4','#df842c','#e75a48']
 const wings=['#8dcfff','#ff95ba','#aef1ee','#e1bef8','#ffd486','#ffad80']
 const turns=new WeakMap()
 // Pick the less crowded shoulder once. A passer-by crossing the road must
 // never make the moth flicker back and forth. No request data is mutated.
 function side(p){
  if(turns.has(p.ask))return turns.get(p.ask)
  const people=[S,...(crew.on?[crew]:[]),...players.here(),...npcs.filter(v=>v.d===S.d)]
  const room=s=>{
   const x=p.x+s*1.06
   let far=Math.min(3,x,40-x)
   for(const a of people)if(a!==p)far=Math.min(far,Math.hypot(a.x-x,(a.z-p.z)*.44))
   return far
  }
  const chosen=room(1)>room(-1)?1:-1
  turns.set(p.ask,chosen)
  return chosen
 }
 // Body and wings share a pivot, while the parcel swings a little later.
 function model(k,job,part){
  const {orb,wire,box}=k
  const base=inks[job],wash=wings[job]
  if(part==='body'){
   orb(dark,0,.079,0,.379,.567,.36)
   orb(plum,0,.164,.086,.457,.382,.271)
   for(const s of [-1,1]){
    wire(.076*s,.29,.03,.212*s,.513,.039,.033,dark)
    orb(star,s*.221,.52,.048,.097,.111,.093)
    orb(milk,s*.087,.194,.217,.066,.093,.043)
    orb(dark,s*.082,.195,.24,.033,.056,.019)
    orb(berry,s*.153,.09,.183,.073,.047,.058)
    orb(dark,s*.148,-.067,.216,.112,.134,.096)
   }
   wire(-.039,.108,.232,0,.088,.232,.021,milk)
   wire(.039,.108,.232,0,.088,.232,.021,milk)
   return
  }
  if(part!==0){
   const s=part
   orb(dark,s*.315,.183,0,.466,.756,.121,0,0,-s*.754)
   orb(base,s*.321,.174,.027,.374,.657,.133,0,0,-s*.754)
   orb(wash,s*.233,-.083,.003,.352,.449,.099,0,0,s*.557)
   orb(plum,s*.25,-.13,.06,.117,.123,.026)
   orb(milk,s*.419,.301,.096,.144,.182,.045,0,0,-s*.689)
   orb(star,s*.316,.184,.107,.081,.089,.033)
   return
  }
  switch(job){
   case 0: // school satchel with a brass clasp
    for(const s of [-1,1])box(lake,s*.121,-.023,0,.047,.176,.066)
    box(lake,0,.053,0,.232,.054,.065)
    box(lake,0,-.207,.031,.448,.337,.191)
    box(star,0,-.137,.099,.484,.145,.145)
    box(berry,0,-.233,.174,.116,.108,.069)
    break
   case 1: // half-faded canvas
    box('#d68236',0,-.205,.024,.536,.373,.082)
    box(milk,0,-.205,.076,.471,.312,.031)
    for(const [i,c] of [leaf,star,berry].entries())orb(c,(i-1)*.117,-.163-(i%2)*.098,.105,.146,.149,.048)
    break
   case 2: // folded tissue from the clinic
    box(milk,0,-.207,.025,.36,.367,.103,0,0,.75)
    orb(lake,0,-.24,.093,.177,.157,.046)
    wire(0,-.071,.09,0,-.242,.09,.093,lake)
    break
   case 3: // open word book
    for(const s of [-1,1]){
     box(base,s*.127,-.239,.032,.263,.306,.086,0,0,s*.18)
     box(milk,s*.115,-.204,.088,.214,.232,.056,0,0,s*.183)
     wire(s*.051,-.194,.124,s*.171,-.17,.124,.037,plum)
    }
    break
   case 4: // two loose planks
    for(const s of [-1,1]){
     box(s<0?'#bb6530':star,0,-.189,.058+s*.034,.563,.154,.073,0,0,s*.482)
     orb(dark,s*.18,-.102,.113,.049,.05,.029)
    }
    break
   case 5: // four coloured sails
    wire(0,.004,.03,0,-.421,.03,.041,dark)
    for(let i=0;i<4;i++){
     const a=i*Math.PI/2
     box([lake,leaf,berry,star][i],.144*Math.cos(a),-.18+.144*Math.sin(a),.087,.218,.136,.065,0,0,a+.397)
    }
    orb(milk,0,-.18,.115,.137,.137,.102)
  }
 }
 const brush={'#':dark,p:plum,y:star,r:berry,w:milk,l:leaf,b:lake,c:'#8ddfff',o:'#ee963a'}
 const moth=[
  '....y.....y....','.#...#...#...#.','#mm#.#####.#mm#','#mwm#ppppp#mwm#','.mym#wpwpw#mym.','..mm#rpppr#mm..','..vvv#####vvv..','..v#v.###.v#v..','...v.......v...'
 ]
 const parcels=[
  ['..bbb..','.b...b.','yyyyyyy','bbbrbbb','bbbbbbb'],
  ['ooooooo','olwwwro','olwywro','owwywwo','ooooooo'],
  ['...w...','..wcw..','.wwbww.','..www..','...w...'],
  ['ww...ww','wwwwwmw','wwpwpww','mwwmwwm','.mm.mm.'],
  ['yy...oo','.yy.oo.','..yyy..','.oo.yy.','oo...yy'],
  ['.bb.l..','..blll.','.rrwll.','.rryy..','..r.yy.']
 ]
 function pixel(box,x,y,t,p){
  const job=p.ask.trouble,folded=Math.sin(9*t)<-.28
  const u=x+side(p)*18,v=y-38+Math.round(1.6*Math.sin(3.1*t))
  const row=(line,j,offset,wing=false)=>{
   for(let i=0;i<line.length;i++){
    const key=line[i],c=key==='m'?inks[job]:key==='v'?wings[job]:brush[key]
    if(!c)continue
    const a=i-offset
    box(u+(wing&&folded&&Math.abs(a)>2?Math.round(a*.674):a),v+j,1,1,c)
   }
  }
  moth.forEach((s,j)=>row(s,j,7,true))
  parcels[job].forEach((s,j)=>row(s,8+j,3))
 }
 const tokens=[
  '<path d="M39 17V9Q50 1 61 9V17" fill="none"/><rect x="19" y="16" width="62" height="51" rx="9" fill="#4d99e2"/><path d="M19 36Q50 47 81 36V23Q81 16 74 16H26Q19 16 19 23Z" fill="#ffcc58"/><rect x="44" y="35" width="12" height="13" rx="3" fill="#ff7563"/><path d="M32 56H68" stroke="white"/>',
  '<rect x="12" y="11" width="76" height="55" rx="6" fill="#b5662f"/><path d="M19 19H81V58H19Z" fill="#fffbea"/><circle cx="37" cy="33" r="8" fill="#ffcc3a"/><path d="m19 49 16-10 13 8 15-14 18 16V58H19Z" fill="#67cfb9"/><path d="M59 19Q51 29 64 34T70 46Q68 51 81 51V19Z" fill="#fff7db" stroke-dasharray="3 5"/>',
  '<path d="M11 35 39 9 82 20 87 49 56 68 23 56Z" fill="#fbfffe"/><path d="m23 56 28-24 31-12M51 32 56 68" fill="none" stroke="#8ad8de"/><path d="M32 13Q43 30 42 33C41 47 22 45 22 32Q22 25 32 13Z" fill="#75d2fb"/><path d="m62 43 7 8 9-12" fill="none" stroke="#54bea4"/>',
  '<path d="M10 16Q31 9 50 22 69 9 90 16V64Q68 58 50 69 31 58 10 64Z" fill="#b990ea"/><path d="M16 11Q34 10 50 19 66 10 84 11V55Q67 53 50 62 33 53 16 55Z" fill="#fffbe2"/><path d="M50 19V62M22 44 31 24 41 46M26 37H36" fill="none"/><rect x="59" y="24" width="17" height="20" rx="3" stroke-dasharray="4" fill="#ffce5d"/>',
  '<path d="M8 55Q18 46 29 55T50 55T71 55T92 55" stroke="#419fda" fill="none"/><path d="M18 16V57M82 16V57M18 23Q50 36 82 23" stroke-width="6" fill="none"/><g fill="#ffb458"><rect x="8" y="29" width="28" height="13" rx="2"/><rect x="63" y="29" width="28" height="13" rx="2"/><rect x="36" y="12" width="28" height="13" rx="2" transform="rotate(25 50 17)"/></g>',
  '<path d="M49 29V69" stroke-width="7"/><path d="M50 34 27 9 54 7Z" fill="#55c4f8"/><path d="M50 34 77 10V38Z" fill="#64d595"/><path d="M50 34 75 61H46Z" fill="#ef7371"/><path d="M50 34 23 59V30Z" fill="#ffcc53"/><circle cx="50" cy="34" r="7" fill="white"/>'
 ]
 function picture(job,size=64){
  return '<svg aria-hidden="true" data-moth-case="'+job+'" width="'+size+'" height="'+Math.round(.8*size)+'" viewBox="0 0 100 80"><g stroke="'+dark+'" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round">'+tokens[job]+'</g></svg>'
 }
 return {model,side,pixel,picture}
})()

