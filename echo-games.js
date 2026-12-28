// A player strikes a pictured object each time. The response lasts as
// long as they want. Nothing is timed or submitted automatically.
function portEcho(a){
 const id=a.r.id,desk=counterStage(),r=a.r,owner=slot,profile=S
 const cue={bell:'clink',stage:'drum',dojo:'block'}[id]
 const first={bell:[0,1,2,1],stage:[2,0,3,3],dojo:[3,2,1,0]}[id]
 const seq=[...first,...shuffled([0,1,2])]
 const labels=[['Heart','心心'],['Star','星星'],['Moon','月亮'],['Clover','幸運草']]
 let count=0,round=0,show=true,last=null
 let band=a.duet,writer=0,phase=0,song=[],pairs=0
 const group=()=>band?song:seq.slice(0,Math.min(round+3,7))
 const title=n=>t(...labels[n])
 const seen=()=>show||a.help
 const playing=()=>band?phase===1:round<5
 const complete=()=>band?phase===2:round===5
 const quantity=()=>complete()||band&&!phase?group().length:count
 const picture=()=>{
  const line=group().map((n,i)=>(i<quantity()?'✓ ':'')+(seen()||i<quantity()?title(n):'?')).join(t(', ','、'))
  return desk.window(624,314,line||t('An empty strip for your pictures','空白的圖案帶'),'workWindow')
 }
 const decorate=host=>desk.decorate(host,(k,j,w,h,time,age)=>{
  echoTable(k,id,{row:group(),count:quantity(),show:seen(),last,done:complete()},time,age)
 },(k,n)=>k.put(48,48,1.022,0,()=>showBadge(k,+n)))
 function startDuet(){
  writer=pairs%2
  song=[];phase=0;show=true;count=0;last=null;band=true
 }
 function choose(k){
  if(k==='friend'){startDuet();return}
  if(k==='solo'){band=false;a.duet=false;show=true;count=0;round=0;last=null;return}
  if(k==='see'){show=!show;return}
  if(band&&k==='undo'){
   song.pop();last=song.at(-1)
   return
  }
  if(band&&k==='pass'){
   if(song.length<3)return a.say('Pick at least three pictures.','請至少選擇三個圖案。')
   phase=1;count=0;last=null;show=true;return
  }
  if(band&&phase===2)return
  const n=+k
  if(![0,1,2,3].includes(n))return
  if(band&&!phase&&song.length===7)return a.say('Strip full. Pass it to your friend!','排好了，交給朋友試試！')
  sfx(cue,n);desk.change();last=n
  if(band&&!phase){song.push(n);return}
  if(n!==group()[count]){
   show=true
   return a.say('Try the next yellow square.','再試試黃色箭嘴那一格。')
  }
  count++;show=false
  if(count===group().length){
   if(band){pairs++;phase=2;show=true}
   else if(++round===5)a.finish()
   else{count=0;show=true}
  }
 }
 const peek=()=>a.btn('see',show?t('Cover','蓋上'):t('Peek','再看'))
 const duetName=()=>t('Duet','雙人')
 function view(){
  const n=group()[count],read=playing(),write=band&&!phase,answered=band&&phase===2
  const chips=labels.map((_,i)=>a.btn(i,desk.icon(i)+'<b>'+(i+1)+'</b>',(i+1)+' · '+title(i),a.help&&read&&i===n?'suggest':'')).join('')
  const prompt=t('Play the pictures in order.','由左至右，照圖案敲。')
  const turn=band?'P'+(1+(write?writer:1-writer))+' · ':''
  const ask=write?t('Pick 3–7 pictures.','選擇三至七個圖案。'):answered?t('You did it together!','你們合作成功！'):prompt
  const actions=write?a.btn('undo',t('Undo','復原'))+a.btn('pass','P'+(2-writer)+' ›',t('Pass to P','交給玩家')+(2-writer),song.length>=3?'primary':''):
   answered?a.btn('friend',t('Swap roles','交換角色'),'','primary')+a.btn('solo',t('Solo','單人')):peek()
  const hint=read?t('Next','下一個')+' · '+(n+1)+' '+title(n):
   write?t('Try your favourite twice.','試試連敲兩下最喜歡的圖案。'):t('Take turns.','下一輪，換你出題。')
  const progress=write?song.length+'/7':band?(answered?'✓ '+pairs:count+'/'+song.length):round+'/5'
  const guide=write?t('Y undo · A pass','Y 復原 · A 交棒'):answered?t('A swap','A 交換'):t('Y peek','Y 再看')
  const reply=gamepadIndex!==null?(answered?'':'← ↑ ↓ → · ')+guide:write?t('Pass it when you finish.','排好就交給朋友。'):answered?t('No time limit.','沒有時限。'):t('Peek at any time.','隨時可以再看。')
  return {prompt:turn+ask,status:progress,board:picture()+(answered?'':a.group(chips,'fourSamples'))+
    '<div class="echoButtons">'+actions+'</div>',reply:a.help?'':reply,hint}
 }
 function key(k){
  if(k==='p'&&playing())return 'see'
  if(/^[1-4]$/.test(k))return +k-1
 }
 function pad(player,press){
  const side=phase===1?1-writer:writer
  const locked=band&&phase!==2&&crew.on&&secondPadIndex!==null&&player!==side
  if(locked&&[0,3,12,13,14,15,16,17,18,19].some(press))return 'hold'
  if(band&&phase===2)return press(0)?'friend':null
  if(press(3))return band&&!phase?'undo':'see'
  if(band&&!phase&&press(0))return 'pass'
  const i=[14,12,13,15].findIndex(n=>press(n)||press(n+4))
  return i<0?null:i
 }
 return {choose,view,key,pad,decorate,
  souvenir(host){
   const line=id==='stage'?t('The lion bows to you.','小醒獅向你鞠躬。'):id==='bell'?t('Pebble is calling the family home.','小石敲鐘請家人回家。'):t('The swallow spreads its wings.','小燕子張開翅膀了。')
   host.innerHTML=picture()+'<div class="echoEnd"><span>'+line+'</span><button class="encore">'+duetName()+' · '+t('Take turns','輪流出題')+' ›</button></div>'
   decorate(host)
   host.querySelector('.encore').onclick=()=>{
    if(host.isConnected&&modal.open&&!preferences.open&&owner===slot&&profile===S&&S.room===id)runPortGame(r,false,true)
   }
  }}
}
