// Build the local field guide using only the playable and its own models,
// text, score and artwork. Run after building both release files.
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const out=process.env.KITEPOST_GUIDE||(require.main===module&&process.argv[2])||'output/Kitepost-Bay-World-Guide.html'
const playable=process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html'
;require('./browser-check.cjs')(module,async browser=>{
 const p=await browser.newPage({offline:true,viewport:{width:1320,height:860},deviceScaleFactor:1})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.stack))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
 await p.goto(pathToFileURL(playable).href)
 await p.waitForSelector('#gobag',{timeout:12000})
 await p.waitForFunction(()=>prevTime&&$('daybreak').hidden)
 assert.ok(await p.evaluate(()=>world.is3d),'Use the 3D view for the travel guide')
 const catalog=await p.evaluate(()=>{
  Object.assign(S,{audio:false,transitions:false,calm:false})
  crew.join('R')
  // Render each portrait through the same lens used by the photo booth.
  window.portraitFor=(style,k,size=244,turn=.07)=>{
   const el=document.createElement('div')
   el.hidden=true;document.body.append(el)
   castView(el,style,k,turn,'still')
   const c=document.createElement('canvas')
   c.width=c.height=size
   const pen=c.getContext('2d')
   pen.imageSmoothingQuality='high'
   pen.drawImage(el.firstChild,0,0,size,size)
   el.remove()
   return c.toDataURL('image/webp',.92)
  }
  const pixels=flatWorld(document.createElement('canvas'),true)
  const comparison=(style,role)=>{
   const el=document.createElement('div')
   el.hidden=true;document.body.append(el)
   pixels.pixelPreview(el,style,'still',role)
   const src=el.firstChild.toDataURL()
   el.remove()
   return {pixel:src,back:portraitFor(style,role,280,1.926)}
  }
  const looks=lookSets.map(item=>({
   id:item.id,name:item.name,thread:islandThreads[item.id].slice(0,2),
   pic:portraitFor(guestStyle(item.id),0,280),patch:patchIcon(item.id,34),...comparison(guestStyle(item.id),0)
  }))
  const roles=islandRoles.map((v,idx)=>{
   const style=guestStyle('!'+attireCode(v))
   return {name:v.name,act:[propActs[idx].en,propActs[idx].zh],tool:[v.tool,v.toolZh],code:v.code,prop:roleImage(v,'held'),pic:portraitFor(style,0,280),...comparison(style,0)}
  })
  const cast=npcs.slice(0,6).map((n,i)=>({name:[n.en,n.zh],pic:portraitFor(lifeStyle(),i+1),...comparison(lifeStyle(),i+1)}))
  cast.push({name:['Dot','點點'],pic:portraitFor(lifeStyle(),7),...comparison(lifeStyle(),7)})
  const pets=[1,2,3].map(pet=>{
   const style={kitFox:{pet,style:pet,full:9}}
   return {name:[['Peach','桃桃'],['Dew','露露'],['Berry','莓莓']][pet-1],pic:portraitFor(style,0),...comparison(style,0)}
  })
  const mirrors=facePass.gallery.map((p,i)=>{
   const a=guestAvatar({...p,hatStyle:2})
   const v={avatar:a,jacket:a.shirt}
   return {pic:portraitFor(v,0,300,0),...comparison(v,0),code:facePass.code(p),name:salon.cuts[i],color:salon.names[p.hair]}
  })
  // These are illustrations generated from the same faces, fabric and
  // tables as the play file. They never change the test child's level.
  const twoLanguages=fn=>{
   const old=S.lang
   try{return ['en','zh'].map(lang=>{S.lang=lang;return fn()})}
   finally{S.lang=old}
  }
  const uniform=townRules.jobs.map((v,i)=>{
   const style=workWear.dress(wardrobeBase(),i)
   const avatar={...style.avatar,pacifier:false}
   const model={...style,avatar}
   return {name:[v.en,v.zh],stat:v.stat,need:v.need,cases:v.cases,
    tip:twoLanguages(()=>careersPath.statTips()[v.stat]),trait:twoLanguages(()=>careersPath.statNames()[v.stat]),
    brief:twoLanguages(()=>{const b=careersPath.brief(i);return b.name+' · '+b.reason}),
    token:streetInk.picture(i,62),trick:twoLanguages(()=>errands.line(i)),venue:twoLanguages(()=>careersPath.brief(i).place),
    pic:portraitFor(model,0,304),...comparison(model,0)}
  })
  const start=lifeStyle()
  const child={pic:portraitFor(start,0,232),...comparison(start,0)}
  const pockets=townRules.items.map(o=>({name:[o.en,o.zh],note:o.note,price:o.price,art:satchel.picture(o.id,52)}))
  const requests=townRules.book.map(q=>{
   const giver=players.contact(q.from)
   return {stamp:requestArt.stamp(q,74),name:[q.en,q.zh],from:[giver.en,giver.zh],level:q.level,ask:q.ask,
    rewards:Object.entries(q.pay).map(([id,n])=>[townRules.items.findIndex(x=>x.id===id),n])}
  })
  const milestones=[5,10,15,20,30].map(n=>[n,townRules.xpAt(n),townRules.jobSlots(n)])
  const friends=townRules.neighbours.map(k=>{
   const profile=players.profile(k.key)
   const messages=twoLanguages(()=>{
    const {id,message,tip}=friendBook.favourite(k.key)
    return {message,game:tip.name+' · '+(id%5+1),where:tip.guide+' · '+tip.zone,home:districtName(k.home)}
   })
   const both=key=>messages.map(row=>row[key])
   const {id,art}=friendBook.favourite(k.key)
   return {name:profile.name,home:both('home'),message:both('message'),game:both('game'),where:both('where'),id,art,
    pic:portraitFor(players.style(profile),0,252)}
  })
  return {looks,roles,cast,pets,mirrors,uniform,child,pockets,requests,milestones,friends}
 })
 assert.equal(new Set(catalog.uniform.map(j=>j.pic)).size,6)
 assert.equal(new Set(catalog.uniform.map(j=>j.pixel)).size,6)
 assert.equal(catalog.pockets.length,6)
 assert.equal(catalog.requests.length,8)
 for(const key of ['pic','art','id'])assert.equal(new Set(catalog.friends.map(v=>v[key])).size,12)
 assert.deepEqual(catalog.milestones[0],[5,90,1])
 const all=[]
 for(let i=0;i<10;i++){
  const island=await p.evaluate(index=>{
   const w=farLands[index],a=hideaways[index],p=fieldPaths[index],story=parcelTales[index]
   const pair=o=>[o.en,o.zh]
   const frames=()=>{
    // Copy the actual camera immediately after paint. Keep walkable characters,
    // doors and scenery, with the same viewport for the whole trip.
    world.draw(2.1,false)
    const cv=$('world'),copy=document.createElement('canvas')
    copy.width=1089;copy.height=710
    const ctx=copy.getContext('2d');ctx.imageSmoothingQuality='high'
    ctx.drawImage(cv,0,0,copy.width,copy.height)
    return copy.toDataURL('image/webp',.88)
   }
   const bi=fn=>{
    const saved=S.lang
    try{return ['en','zh'].map(lang=>{S.lang=lang;return fn()})}
    finally{S.lang=saved}
   }
   S.islandWear=attireCode(roleOutfits(w.d)[3])
   crew.join('!'+attireCode(roleOutfits(w.d)[4]))
   const visit=id=>{
    stop()
    const room=w.rooms.find(r=>r.id===id)
    S.islandWear=attireCode(roleOutfits(w.d)[room?.j??3])
    Object.assign(S,{d:w.d,x:19,z:20.72,theta:0,room:id,pier:false})
    if(id===p.id)S.z=22.88
    refresh()
    crew.arrive();crew.place();crew.move(0)
    moveCourier(performance.now(),.075,0)
    const shots=[0,1,2].map(phase=>{
     S.islandSky=phase
     if(phase)refresh()
     return frames()
    })
    S.islandSky=0
    return shots
   }
   const plaza=visit('')
   const plays=streetStage.pair(w.d).map(play=>{
    streetStage.start(play)
    const cv=document.createElement('canvas')
    cv.width=480;cv.height=215
    cv.getContext('2d').drawImage($('streetView'),0,0,480,215)
    closePanel()
    return {name:pair(play),text:[play.opening,play.zhOpening],pic:cv.toDataURL('image/webp',.9)}
   })
   const rooms=w.rooms.map(r=>{
    const image=visit(r.id)
    const k=keeper(r)
    const name=bi(()=>keeper(r).name)
    const welcome=bi(()=>keeper(r).words)
    const service=bi(()=>venueStops(r).service[0])
    const hint=bi(()=>{runPortGame(r);const text=document.querySelector('.portBrief span').innerText;closePanel();return text})
    const toy={title:modelNames[r.id].slice(0,2),line:modelNames[r.id].slice(2),
     views:Array.from({length:8},(_,j)=>portraitFor({collectible:r},0,294,j*.5))}
    return {title:pair(r),toy,image,hint,service,game:[r.action,r.actionZH],duo:['type','guard'].includes(r.game),
     host:{name,pic:portraitFor(k.look,k.role,244,.13),welcome},mark:portSeal(r,52),pass:pair(w.rooms[(r.j+1)%3]),
     extra:a.parent===r.id,letter:story[4][r.j].slice(0,2)}
   })
   const plan=charmPlans[index]
   const ornament={title:pair(plan),idea:[plan.start,plan.startZh],calls:plan.stops.map(stop=>{
    const r=venues[stop.id]
    return {title:pair(r),island:r.d-6,page:r.j+1,parts:stop.choices}
   }),pictures:Array.from({length:8},(_,k)=>{
    const code=Array.from({length:3},(_,b)=>k&(1<<b)?'b':'a').join('')
    return portraitFor({ornament:charmDesign(index,code)},0,376,.102)
   })}
   const home={ornament,title:pair(a),host:[a.name,a.nick],species:[a.animal,a.species],image:visit(a.id),
    parent:pair(venue(a.parent)),inside:1+w.rooms.findIndex(r=>r.id===a.parent),pic:portraitFor({little:index},0,310),
    story:[a.hello,a.helloZh],tasks:a.props.map(t=>({name:pair(t),hint:[t.hint,t.hintZh]}))}
   const trail={title:pair(p),image:visit(p.id),task:[p.task,p.goal],finish:[p.final,p.ending],
    notes:p.notes.map(n=>({name:pair(n),hint:[n.hint,n.clue],art:fieldStamp(n,39)}))}
   const yard=festivalPlans[index]
   S.floats=Array(10).fill('12121')
   const fair={title:pair(yard),float:[yard.float,yard.floatZh],task:[yard.task,yard.goal],image:visit(yard.id),
    ending:paradeLines[index],jobs:yard.jobs.map(job=>({action:pair(job),choices:job.options})),
    models:Array.from({length:32},(_,n)=>{
     const parts=Array.from({length:5},(_,j)=>n>>j&1?'2':'1').join('')
     return portraitFor({floatJob:yard,parts},0,396,-.15)
    })}
   const ferry={name:bi(()=>seaMail.boatName(w)),goal:bi(()=>seaMail.mission(w)),next:boatRoute(w.d)-6,pic:boatPicture(w).toDataURL()}
   // The guide shares the real sky composition and keyboard split.
   // Paint two representative moments without completing a game.
   const spirit=guardianBook[index],state=flightDrill(index,false,()=>.371)
   const flights=[true,false].map(storm=>{
    const actors=[0,1,2].map(()=>document.createElement('div'))
    for(const el of actors){el.hidden=true;document.body.append(el)}
    const hero={i:index,storm}
    castView(actors[0],{guardian:hero},0,0,storm?'glide':'wave')
    castView(actors[1],lifeStyle(),0,.248,storm?'walk':'cheer')
    castView(actors[2],crew.look(),0,-.248,storm?'walk':'cheer')
    Object.assign(state,{phase:storm?'block':'home',index:storm?0:state.waves.length})
    const art=document.createElement('canvas')
    art.width=1320;art.height=488
    rescueArt(art,state,{pulses:[],burst:-2000,clock:0,actors,w,sky:storm?2:0,spirit:hero,training:false,sparks:[]},2110)
    for(const el of actors){
     const tiny=document.createElement('canvas')
     tiny.width=tiny.height=56
     const pen=tiny.getContext('2d')
     pen.drawImage(el.firstChild,0,0,56,56)
     const data=pen.getImageData(0,0,56,56).data
     let visible=0
     for(let j=3;j<data.length;j+=4)if(data[j]>160)visible++
     if(visible<207)throw Error('Missing flyer at '+w.en)
     el.remove()
    }
    return art.toDataURL('image/webp',.9)
   })
   const rescue={name:pair(spirit),species:[spirit.animal,spirit.species],speech:[[spirit.before,spirit.plea],[spirit.after,spirit.thanks]],flights,examples:pocketStories[index].map(a=>({
    word:a.word,label:a.label,story:[a.en,a.zh],view:a.view,picture:islandNotes.pixel(a.word).toDataURL(),
    team:Array.from(a.word,spellWing)
   }))}
   const invitation=teaStories[index]
   const supper={name:pair(invitation),opening:[invitation.opening,invitation.hello],conclusion:[invitation.final,invitation.ending],
    steps:invitation.steps.map(b=>{
     const key=b.key
     const view=key.startsWith('door')?1+Number(key[4]):key==='mail'?1:key==='wishes'?4:key==='trail'?5:key==='float'?6:pocketStories[index].find(q=>q.word===key).view
     return {name:pair(b),ask:[b.prompt,b.ask],reply:teaTalk[index][b.j+1],view,
      pic:portraitFor({sweet:b.id},0,194,.083),pixel:dayPlans.card(b.id).toDataURL()}
    })}
   const saved=S
   try{
    S={...S,calm:true,islandWear:attireCode(roleOutfits(w.d)[1]),stamps:Object.keys(venues),skyWords:Array(10).fill(1023),deliveries:Array(10).fill(3),
     nests:hideaways.map(a=>[...a.props.map(p=>p.wish),1]),sightings:fieldPaths.flatMap(p=>p.notes.map(n=>n.id))}
    supper.photos=[0,1,2].map(phase=>{
     S.islandSky=phase
     teaParty(index)
     const canvas=$('teaCanvas')
     const shot=canvas.toDataURL('image/webp',.893)
     closePanel()
     return shot
    })
    // Cross the doorway after the three wishes. Capture the open book
    // and the same piece of furniture in each of the four free endings.
    Object.assign(S,{d:a.d,room:a.id,x:20,z:20.87,islandSky:0,zoom:1,foldouts:Array(10).fill(0)})
    const tale=bedtime.stories[index],decoration=[0,2,2,0,0,1,0,0,0,0][index]
    const spot=hideoutProps(a)[decoration]
    const still=(cv,sx=0,sy=0,sw=cv.width,sh=cv.height,ww=716,hh=403)=>{
     const stamp=document.createElement('canvas')
     stamp.width=ww;stamp.height=hh
     const pen=stamp.getContext('2d');pen.imageSmoothingQuality='high'
     pen.drawImage(cv,sx,sy,sw,sh,0,0,ww,hh)
     return stamp.toDataURL('image/webp',.92)
    }
    const snaps=[0,1,2,3,4].map(v=>{
     S.foldouts[index]=v;refresh()
     bedtime.open(a)
     const art=still($('paperSky'))
     closePanel()
     world.resize();world.draw(2.113,false);world.draw(2.124,false)
     const [x,y]=world.project(spot.x,[1.427,1.728,1.916,.681,1.722,2.483,2.463,2.227,2.104,2.356][index],spot.z)
     const [x1]=world.project(spot.x+1,1,spot.z)
     const cv=$('world'),u=cv.width/innerWidth,f=cv.height/innerHeight,r=Math.abs(x1-x)*(index===6?3.105:2.427)
     const detail=still(cv,(x-r)*u,(y-r)*f,2*r*u,2*r*f,326,326)
     return {art,detail}
    })
    const last=tale.pages[2]
    home.book={title:pair(tale),first:tale.pages[0].line,choices:last.choices,endings:tale.endings,
     prop:pair(a.props[decoration]),snaps}
   }finally{S=saved}
   const song=$('tune').getAttribute('data-'+w.song)
   return {supper,rescue,name:pair(w),story:[w.story,w.storyZH],colors:[w.turf,w.deep,w.bright,w.roof,w.floor],
    lantern:lightIcon(w,49),light:lightNames[index],icon:reliefArt.img(w),sets:w.sets,sound:worldTitles[w.song],song,plaza,rooms,home,trail,fair,plays,ferry,delivery:story.slice(0,2),
    kite:story.slice(2,4),patch:pennantIcon(w,45)}
  },i)
  assert.ok(island.song?.startsWith('data:audio/mpeg;base64,'))
  console.log(i+1,island.name[0],island.rooms.map(r=>r.host.name[0]).join(' / '),island.home.host[0])
  all.push(island)
 }
 for(const k of ['pic','back','pixel','prop','code'])assert.equal(new Set(catalog.roles.map(v=>v[k])).size,50)
 assert.equal(new Set(catalog.looks.map(v=>v.id)).size,54)
 assert.equal(new Set(catalog.mirrors.map(v=>v.code)).size,12)
 assert.equal(new Set(all.flatMap(w=>Array.from(w.sets))).size,54)
 assert.equal(new Set(all.flatMap(w=>w.rescue.examples.map(a=>a.picture))).size,100)
 assert.equal(new Set(all.flatMap(w=>w.rescue.flights)).size,20)
 assert.equal(new Set(all.flatMap(w=>w.supper.photos)).size,30)
 for(const key of ['pic','pixel'])assert.equal(new Set(all.flatMap(w=>w.supper.steps.map(a=>a[key]))).size,50)
 for(const key of ['art','detail'])assert.equal(new Set(all.flatMap(w=>w.home.book.snaps.map(v=>v[key]))).size,50)
 const shots=all.flatMap(w=>[w.plaza,...w.rooms.map(r=>r.image),w.home.image,w.trail.image,w.fair.image]).flat()
 assert.equal(new Set(shots).size,210)
 assert.equal(new Set(all.flatMap(w=>w.fair.models)).size,320)
 assert.ok(shots.every(url=>url.length>18000))
 assert.equal(new Set(all.flatMap(w=>w.plays.map(v=>v.pic))).size,20)
 assert.equal(new Set(all.flatMap(w=>w.rooms.map(v=>v.toy.views[0]))).size,30)
 assert.equal(new Set(catalog.looks.map(v=>v.pixel)).size,54)
 assert.equal(new Set(all.map(v=>v.ferry.pic)).size,10)
 assert.equal(new Set(all.map(v=>v.ferry.next)).size,10)
 assert.deepEqual(errors,[])
 const data=JSON.stringify({...catalog,all}).replaceAll('<','\\u003c')
 const page=fs.readFileSync('guide.html','utf8').replace('@@TRIPS@@',()=>data)
 assert.ok(!page.includes('@@TRIPS@@')&&page.includes('data:image/webp'))
 fs.mkdirSync(path.dirname(out),{recursive:true})
 fs.writeFileSync(out,page)
 console.log('Wrote',out,fs.statSync(out).size,'bytes')
})
