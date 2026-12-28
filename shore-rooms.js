// The pear shop, shell house and windmill are on the original street plan.
// All five stations have a front walk-up point. No ticket or order is needed.
const shoreRooms=(()=>{
 const doors=[
  null,
  {id:'packhouse',d:1,x:11.54,z:22.11,hinge:21.558,reach:2.771,en:'Pear packing house',zh:'分果工房',pic:'I13'},
  {id:'tidehall',d:2,x:10.8,z:23.39,hinge:23.283,reach:3.27,en:'Sea-glass studio',zh:'海玻璃工房',pic:'I22'},
  {id:'windloft',d:3,x:20,z:8.53,hinge:8.187,reach:3.7,en:'Windmill loft',zh:'風車閣樓',pic:'I36'}
 ]
 const list=d=>Number.isInteger(d)&&d>0&&d<4?doors[d]:null
 const room=id=>id?(doors.find(r=>r?.id===id)||(typeof flightSchool==='object'&&flightSchool.room(id))):null
 const here=()=>room(S.room)
 const view=r=>[r.x,r.z+1.1]
 const labels=[
  null,
  [['sluice','Pump','水泵'],['wrap','Packing','包裝'],['forecast','Rain drum','雨鼓'],['seedTray','Seeds','種子'],['buyFruit','Farm stall','農墟']],
  [['signs','Routes','路牌'],['pane','Sea glass','海玻璃'],['chime','Shell bells','貝鈴'],['cardBox','Postcards','明信片'],['pierTickets','Tickets','車票']],
  [['wind','Wind vane','風向標'],['scale','Scales','天秤'],['loom','Kites','風箏'],['moths','Moth nest','飛蛾窩'],['kitePost','Airmail','空郵']]
 ]
 const layout=[
  [14.782,11.82,3.489,2.84,14.782,14.17,4.958],
  [20,11.91,4.244,2.831,20,14.26,5.383],
  [25.218,11.82,3.489,2.84,25.218,14.17,4.958],
  [13.593,17.234,2.69,2.381,13.593,19.34,3.62],
  [26.407,17.234,2.69,2.381,26.407,19.34,3.62]
 ]
 const props=()=>here()?.flight?flightSchool.props(here()):labels[S.d].map(([kind],i)=>{
  const [x,z,w,d,u,v,high]=layout[i]
  return {kind,x,z,w,d,front:[u,v],high}
 })
 function stops(){
  if(here()?.flight)return flightSchool.stops(here())
  return Object.fromEntries(labels[S.d].map(([id,en,zh])=>[id,[t(en,zh),()=>shoreGames.open(id)]]))
 }
 function pins(pin){
  const r=list(S.d)
  if(!r||S.club?.lens||S.pier||S.room)return
  const icon='<svg width="21" height="21" aria-hidden="true" viewBox="0 0 32 32" stroke="#542c39" stroke-linecap="round" stroke-width="2.7" stroke-linejoin="round" fill="#ffe091"><path d="M11 3H27V29H11Z"/><path d="M2 16H21M16 11L21 16L16 21" fill="none"/></svg>'
  const name=who(r)
  pin({...r,en:null,front:view(r)},'<span>'+icon+'</span><em>'+name+'</em>',name,'door shoreDoor',.292,()=>enterRoom(r.id))
 }
 function road(id,d=S.d){
  if(S.club?.lens){S.club.lens=false;if(!save())return}
  travel(d,()=>walkTo(id))
 }
 return {list,room,view,here,props,stops,pins,road,layout}
})()
// One handmade kite belongs to the player. Guide it into clear sky instead of
// superimposing copies over the shop signs, ferris wheel and star dome.
function harbourKite(d){
 return [
  [13.48,10.02,11.946,.636],[24.67,8.124,11.16,.716],
  [20.16,9.073,12.521,.653],[26.817,7.739,11.396,.961],
  [12.518,9.511,11.277,.641],[28.393,9.25,12.14,.679]
 ][d]
}
