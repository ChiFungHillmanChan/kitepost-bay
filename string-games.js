// Keep two whole examples within sight, even for the last, longest order.
// A screen reader hears both the recipe and what has already been placed.
function portBeads(a){
 const cafe=a.r.id==='cafe',desk=counterStage()
 const names=cafe?[['Strawberry','士多啤梨'],['Mint','薄荷'],['Vanilla','雲呢拿'],['Chocolate','朱古力']]:
  [['Pearl','珍珠'],['Shell','貝殼'],['Star','海星'],['Raindrop','水滴']]
 const orders=shuffled([[0,1],[0,0,1],[2,0,1],[1,2,3,2]])
 const title=i=>t(...names[i])
 let count=0,step=0
 const row=list=>list.map(title).join(t(', ','、'))
 const picture=()=>desk.window(624,300,count===4?orders.map(row).join(' · '):
  t('Repeat ','重複')+row(orders[count])+' · '+t('Placed','已放好')+' '+step+'/'+orders[count].length+' '+row(orders[count].slice(0,step)),'workWindow')
 const decorate=host=>desk.decorate(host,(k,j,w,h,time,age)=>pearlsScene(k,cafe,orders,count,step,time,age),
  (k,key)=>k.put(48,48,1.05,0,()=>cafe?scoop(k,+key):pearlDrop(k,+key)))
 function choose(k){
  if(+k!==orders[count][step])return a.say('Look above the question mark.','再看看問號上面。')
  step++;desk.change()
  if(step===orders[count].length){
   step=0
   if(++count===orders.length)return a.finish()
  }
  sfx('got')
 }
 function view(){
  const next=orders[count][step]
  const pads=names.map((n,i)=>a.btn(i,desk.icon(i)+'<b>'+(i+1)+'</b>',(i+1)+' · '+title(i),a.help&&i===next?'suggest':'')).join('')
  return {prompt:t('Copy the row from left to right.','由左至右，照樣排一行。'),status:count+'/4',
   board:picture()+a.group(pads,'fourSamples'),hint:t('Next','下一個')+' · '+(next+1)+' '+title(next),
   reply:a.help?'':step?title(orders[count][step-1])+' ✓ '+step+'/'+orders[count].length:
    count?(cafe?t('A cherry on top!','加粒車厘子！'):t('Clasp fastened!','扣好了！')):t('What goes in the ?','問號那裏放甚麼？')}
 }
 return {key(k){if(/^[1-4]$/.test(k))return +k-1},choose,view,decorate,
  souvenir(host){
   host.innerHTML=picture()+'<p class="twinDone">'+(cafe?t('Pudding saved four cherries for your sundaes.','布丁留了四粒車厘子給你的新地。'):t('Four necklaces, ready for the window!','四條頸鏈都做好了，可以放進櫥窗！'))+'</p>'
   decorate(host)
  }
 }
}
