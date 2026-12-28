
function portKeys(a){
 const hotel=a.r.id==='hotel'
 const {tickets,names,words,face,scene}=guestHouse
 const order=shuffled([0,1,2,3,4,5]),desk=counterStage()
 const guest=i=>t(...names[i+(hotel?0:6)])
 const request=n=>hotel?t('Floor ','樓層 ')+Math.floor(n/10)+t(' · Room ',' · 房間 ')+n%10:t('Claim tag ','行李牌 ')+n
 const label=i=>request(tickets[i])+(hotel?'':' · '+t(...words[i]))
 const living=()=>desk.window(624,268,(count===6?'':guest(order[count])+' · '+label(order[count])+'. ')+
  t('Served','已接待')+' · '+order.slice(0,count).map(guest).join(', '),'guestScene')
 const decorate=host=>desk.decorate(host,(pen,j,w,h,t,age)=>scene(pen,hotel,order,count,t,age),
  (pen,key)=>{
   const i=+key[0]
   if(key.endsWith('d'))pen.put(48,55,1.119,0,()=>face(pen,i,hotel,{grin:true,peek:true}))
   else guestHouse.decorate(pen,i,hotel)
  })
 let count=0
 return {
  decorate,
  choose(k){
   const i=order[count],n=tickets[i],v=+k
   if(n!==v){
    if(order.indexOf(tickets.indexOf(v))<count)return a.say('Already served.','這位已經收到了。')
    if(hotel){
     if(Math.floor(n/10)===Math.floor(v/10))return a.say('Right floor! Check the last digit.','樓層正確！再看看最後一個數字。')
     return a.say('Check the floor first.','先看看樓層，即是第一個數字。')
    }
    return a.say('Match the badge too.','對一對行李牌上的圖案。')
   }
   count++;desk.change()
   if(count===6)return a.finish()
   sfx('got')
  },
  souvenir(host){
   host.innerHTML=living()+'<p class="twinDone">'+(hotel?t('Six cosy rooms. Mallow is in Suite 23.','六間客房都暖笠笠。棉棉在 23 號套房呢！'):t('Six friends have their bags. All aboard!','六位朋友都取回行李，準備上車！'))+'</p>'
   decorate(host)
  },
  view(){
   const i=order[count],n=tickets[i]
   const buttons=tickets.map((v,j)=>{
    const done=order.indexOf(j)<count
    const action=done?guest(j)+t(' · served',' · 已接待'):hotel?t('Key','鎖匙'):t(...words[j])
    const body=desk.icon(''+j+(done?'d':''))+'<b>'+v+'</b>'+(done?'<i>✓</i>':'')
    return a.btn(v,body,action+' · '+v,(done?'placed ':'')+(a.help&&n===v?'suggest':''))
   }).join('')
   const prompt=hotel?t('Find the key. Floor, then room.','派鎖匙。先看樓層，再看房號。'):t('Match the tag and badge.','看號碼和圖案，找回行李。')
   return {prompt,status:count+'/6',board:living()+'<div class="keyDesk"><strong>'+guest(i)+'</strong> <span>'+label(i)+'</span></div><div class="keyRack">'+buttons+'</div>',
    reply:count?guest(order[count-1])+t(' says thanks!','向你道謝！'):'',
    hint:t('Look for number ','找出號碼 ')+n}
  }
 }
}
