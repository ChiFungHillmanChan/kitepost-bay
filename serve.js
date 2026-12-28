// Fill a real five-place tray. Guests can point to the food, read its
// name or use the independent plus/minus lanes on one keyboard.
const foodNames={
 tea:[['Bun','包子'],['Tea','茶'],['Toast','多士']],
 oven:[['Cookie','曲奇'],['Cake','蛋糕'],['Star','星餅']],
 nursery:[['Shoot','竹筍'],['Lotus','蓮花'],['Honey','蜂蜜']]
}
function portServe(a){
 const id=a.r.id,names=foodNames[id],desk=counterStage(),team=crew.on
 let count=0,order=shuffled([0,1,2,1,0]).slice(0,3),last
 const cart=[],selectors=[0,2]
 const need=(i,list=order)=>list.filter(n=>n===i).length
 const title=i=>t(...names[i])
 const place=list=>list.map(title).join(t(', ','、'))||t('Empty','空')
 const guest=()=>id==='nursery'?t(['Sprig','Bean','Bud'][count],['小竹','豆豆','小芽'][count]):t(['Pip','Bo','Fig'][count],['小白','阿寶','阿果'][count])
 const viewWindow=()=>desk.window(624,282,count===3?t('Three happy guests','三位吃飽的客人'):
   guest()+' · '+t('Order','訂單')+' · '+place(order)+'. '+t('Tray','餐盤')+' · '+place(cart),'tableService')
 const decorate=host=>desk.decorate(host,(k,j,w,h,t,age)=>dishMarket(k,id,order,cart,count,last,t,age),
  (k,key)=>k.put(48,48,1.09,0,()=>portion(k,id,+key)))
 const correct=()=>cart.length===order.length&&names.every((_,i)=>need(i)===need(i,cart))
 function choose(key){
  if(key==='serve'){
   if(!correct()){
    const i=names.findIndex((_,i)=>need(i)<need(i,cart))
    if(i>=0)return a.say('Take back one '+names[i][0].toLowerCase()+'.','多了一份'+names[i][1]+'，按 − 拿回。')
    return a.say('Something is missing. Look up.','還欠一點，再看看上面。')
   }
   last={serve:true,served:cart.slice()};count++;desk.change()
   if(count===3)return a.finish()
   order=shuffled([0,0,1,1,2,2,Math.floor(Math.random()*3)]).slice(0,count+3)
   cart.length=0;sfx('got')
   return
  }
  if(key[0]==='m'){
   const i=cart.lastIndexOf(+key[1])
   if(i<0)return a.say('None on the tray.','盤上沒有這一款。')
   cart.splice(i,1)
   last={};desk.change()
  }else if(key[0]==='s'){
   selectors[+key[1]]=+key[2]
  }else{
   if(cart.length>=5)return a.say('Tray full. Tap − first.','滿了，先按 − 拿回一份。')
   cart.push(+key)
   last={add:true};desk.change()
  }
 }
 function key(k){
  if(k==='e'||k==='/')return 'serve'
  const i=['a','s','d','arrowleft','arrowdown','arrowright'].indexOf(k)
  if(i>=0)return i<3?i:'m'+i%3
  if(/^[123]$/.test(k))return +k-1
 }
 function pad(p,press){
  const i=selectors[p]
  if(press(14)||press(18))return 's'+p+(i+2)%3
  if(press(15)||press(19))return 's'+p+(i+1)%3
  if(press(0)||press(12)||press(16))return String(i)
  if(press(2)||press(13)||press(17))return 'm'+i
  if(press(3))return 'serve'
 }
 function view(){
  const usePad=gamepadIndex!==null
  const extras=cart.length>=5&&!correct()
  const buttons=names.map((n,i)=>{
   const given=need(i,cart)
   const marks=usePad?selectors.map((v,p)=>v===i&&(!p||team)?'<i class="hand'+p+'">P'+(p+1)+'</i>':'').join(''):''
   const content=desk.icon(String(i))+'<span data-amount="'+given+'">'+title(i)+'<strong class="portionNumber">× '+given+'</strong></span>'+marks
   const more=a.btn(i,content,t('Add ','加')+title(i)+' · '+given,a.help&&given<need(i)&&!extras&&!names.some((_,j)=>need(j,cart)>need(j))?'suggest':'')
   const less=a.btn('m'+i,'−',t('Take back ','拿回')+title(i),a.help&&given>need(i)?'suggest':'')
   return '<div class="addPortion">'+more+less+'</div>'
  }).join('')
  const serve=a.btn('serve',t('Serve','送上'),'',(correct()?'ready ':'')+'primary')
  const padNote=t('← → select · A add · X remove · Y serve','← → 選擇 · A 加 · X 減 · Y 送上')
  const handNote='P1 + A S D · P2 − ← ↓ → · E /'
  const diff=names.map((n,i)=>need(i)-need(i,cart))
  const next=diff.findIndex(v=>v<0)>=0?diff.findIndex(v=>v<0):diff.findIndex(v=>v>0)
  const hint=next===-1?t('Serve now.','齊了，可以送上。'):(diff[next]>0?t('Add ','加 '):t('Take back ','拿回 '))+title(next)+' × '+Math.abs(diff[next])
  return {prompt:guest()+' · '+t('Fill the tray.','裝好餐盤。'),status:count+'/3',
   board:viewWindow()+'<div class="serveBoard">'+buttons+'</div><div class="dishSend">'+serve+'</div>',
   reply:a.help?'':usePad?padNote:team?handNote:correct()?t('Ready!','齊了！'):t('Tap food. − takes it back.','點食物加一份，按 − 拿回。'),
   hint}
 }
 return {
  round:()=>count,key,pad,choose,view,decorate,
  souvenir(host){
   host.innerHTML=viewWindow()+'<p class="twinDone">'+(id==='tea'?t('Pip saved you a spot for yum cha.','小白留了位子，等你一起飲茶。'):id==='oven'?t('All three bakers are taking a snack break.','三位小師傅一齊歎下午茶。'):t('Sprig shared a bamboo shoot with you!','小竹留了一枝新鮮竹筍給你！'))+'</p>'
   decorate(host)
  }
 }
}
