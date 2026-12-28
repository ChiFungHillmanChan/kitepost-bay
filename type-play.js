// Each pair makes one complete clipping. A child can cover their own
// letters for recall without hiding the other player's word.
function portType(a){
 const id=a.r.id,rows=relayWords[id]
 const deck=shuffled(rows).slice(0,4),illuminate=relayScene(a.r)
 const keys=relayHands.map((stock,i)=>[...stock].filter(k=>rows.some(row=>row[2*i].includes(k))))
 let stage=0,counts=[0,0],clocks=[-2000,-2000]
 const recall=[false,false]
 const word=i=>deck[stage][2*i],next=i=>word(i)[counts[i]]
 const goal={press:'headlines',signal:'signals',library:'spells'}[id]
 function choose(k){
  if(k==='hood0'||k==='hood1'){
   const i=Number(k[4])
   recall[i]=!recall[i]
   return
  }
  const i=relayHands.findIndex(s=>s.includes(k))
  if(i<0||!next(i))return
  if(k!==next(i))return a.say('P'+(i+1)+' · Try '+next(i)+' next.','玩家'+(i+1)+' · 接着試試 '+next(i)+'。')
  counts[i]++;clocks[i]=performance.now()
  if(!next(0)&&!next(1)){
   counts=[0,0];stage++
   if(stage===4)return a.finish()
   sfx('got');clocks=[performance.now(),performance.now()]
  }
 }
 function half(i){
  const letters=word(i),ready=!next(i),cap=recall[i]&&!a.help
  const child='P'+(i+1)
  const line=Array.from(letters,(v,j)=>'<b class="'+(j<counts[i]?'typed':j===counts[i]?'lit':'')+'">'+(cap&&j>=counts[i]?'?':v)+'</b>').join('')
  const spoken=cap?letters.slice(0,counts[i]).split('').join(' ')+' · '+(letters.length-counts[i])+t(' left',' 個字母未填'):letters
  const meaning=deck[stage][1+2*i]
  const toggle=recall[i]?t('Show','顯示'):t('Hide','遮字')
  const tip=recall[i]?t('Show my letters','顯示我的字母'):t('Cover my letters','遮住我的字母')
  return '<section class="typist">'+
   '<div class="wordCard"><strong>'+child+'</strong><span class="wordMeaning" lang="zh-Hant">'+meaning+'</span></div>'+
   '<div class="typedWord" lang="en" role="img" aria-label="'+spoken+'">'+line+'</div>'+
   '<div class="letterKeys">'+keys[i].map(k=>a.btn(k,k,child+' '+k,a.help&&k===next(i)?'suggest':'')).join('')+'</div>'+
   '<div class="recallBar"><small class="typedTotal" aria-live="polite">'+(ready?'✓ '+t('Set','好'):counts[i]+' / '+letters.length)+'</small>'+
   a.btn('hood'+i,toggle,child+' · '+tip,recall[i]?'covered':'')+'</div></section>'
 }
 return {
  round:()=>stage,choose,
  key(k){
   const cap=k.toUpperCase()
   if(cap.length===1&&relayHands.some(h=>h.includes(cap)))return cap
  },
  view(){
   const prior=deck[stage-1]
   const en='Type or tap four '+goal+'. P1 left, P2 right.'
   const zh={press:'合印四句新聞。',signal:'合作發送四句暗號。',library:'合寫四句咒語。'}[id]+'左邊玩家一，右邊玩家二。可打字或點按。'
   const board='<div id="relayScene" class="in-'+id+'">'+contestHero(0)+contestHero(1)+'</div>'+
    '<div class="typeDeck">'+half(0)+half(1)+'</div>'+
    '<div class="pastPhrase" aria-live="polite">'+(prior?relayPhrase(prior):t('Finish both words to read the line. Hide your letters to try from memory.','兩人拼好就能讀到句子。想試試記性，可以遮住自己的字母。'))+'</div>'
   return {prompt:'<span class="typeLong">'+t(en,zh)+'</span><span class="typeShort">'+t('P1 left · P2 right','P1 左邊 · P2 右邊')+'</span>',status:stage+'/4',board,hint:'P1 · '+(next(0)||'✓')+'　P2 · '+(next(1)||'✓')}
  },
  decorate(){illuminate($('relayScene'),deck[stage],counts,stage,clocks)},
  souvenir(section,again){
   const last=deck[3]
   section.innerHTML='<div class="pastPhrase">'+relayPhrase(last)+'</div>'
   const print=btn(editionName(a.r)+' · '+t('Our four lines','重溫四句話')+' ›',()=>openEdition(a.r,deck,again),'primary')
   print.id='readEdition'
   section.append(print)
  }
 }
}
function relayPhrase(row){
 const phrase=row[4].replace(/[a-z]+/ig,v=>{
  const word=v.toUpperCase()
  return word===row[0]?'<b>'+v+'</b>':word===row[2]?'<strong>'+v+'</strong>':v
 })
 return '<span lang="en">'+phrase+'</span><small lang="zh-Hant">'+row[5]+'</small>'
}
