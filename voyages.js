// A destination owns its map engraving, scenery, guides and three working doors.
// Key order is permanent. Existing districts and saves still use 0–5.
const farLands=[
 ['forest','Firefly Forest','螢光森林','Canopy','STUWV','85d663 348960 ffc563 3ea879 d7efa0',
 'Follow the stream to help the woodland hospital.','沿小溪前往森林醫院幫忙。',
 ['workshop','Woodworks','木工坊','Bridge builder','搭木橋','path','home'],
 ['hospital','Forest Hospital','森林醫院','Care cart','護理小車','pairs','doctor'],
 ['gallery','River Gallery','河畔畫室','Paint a fox','畫小狐狸','mosaic','paint']],
 ['ice','Bluebell Icefield','冰鈴雪原','Frost','klmnopD','c8f4ff 5183c5 bc74ec 27bdde dcf4fd',
 'Find a room at the snow hotel and guide a penguin home.','到冰雪酒店找房間，送企鵝回家。',
 ['sled','Sled school','雪橇學校','Penguin trail','企鵝小徑','maze','park'],
 ['hotel','Snow Hotel','冰雪酒店','Room keys','房間鎖匙','keys','closet'],
 ['bell','Bell tower','冰鈴塔','Ice chimes','冰晶樂章','echo','music']],
 ['city','Lantern Quay','花燈埠','Lamps','YZabcd','f7c88c 9c3f48 f9a624 e95749 ffe2a2',
 'Deliver the parade letters before the lanterns rise.','送出巡遊信件，點亮花燈。',
 ['tea','Dim sum house','點心樓','Tea trolley','點心車','serve','buns'],
 ['press','Evening Post','晚報館','Typing relay','輪流打字','type','journal'],
 ['stage','Lion theatre','醒獅戲院','Parade drums','醒獅鼓','echo','closet']],
 ['reef','Pearl Lagoon','珍珠潟湖','Tides','MNOPQR','ffe79e 367cb4 fa7995 13c9b0 bff5e3',
 'Track turtle hatchlings and mend the reef.','跟着小海龜，修補珊瑚礁。',
 ['aquarium','Aquarium','水族館','Tide twins','潮池配對','pairs','album'],
 ['dive','Dive centre','潛水站','Turtle reef','海龜珊瑚礁','maze','closet'],
 ['shell','Shell shop','貝殼店','Pearl necklace','珍珠項鏈','beads','shop']],
 ['rail','Maple Junction','楓葉車站','Maple','qrtu8','e7b35f a84c36 fcbd2b 267782 ffd698',
 'Fix a mountain railway and sort the lost luggage.','接通山路鐵軌，找回行李。',
 ['lost','Lost property','失物處','Claim tags','行李牌','keys','police'],
 ['train','Mountain railway','登山鐵路','Track repair','連接鐵軌','path','flight'],
 ['camp','Camp lodge','露營木屋','Trail badges','山徑徽章','mosaic','closet']],
 ['sweets','Sugar Loaf','糖果山','Candy','efghijx','f9ccae e76b8a 84dfbd c790ef ffe8b9',
 'Open the café and turn the peppermint wheels.','開茶餐廳，轉動薄荷糖輪。',
 ['oven','Cookie mill','曲奇磨坊','Cookie trays','曲奇餅盤','serve','buns'],
 ['cafe','Sundae café','新地茶座','Stack a sundae','新地杯','beads','market'],
 ['candy','Sweet shop','糖果店','Sweet sums','糖果算術','weight','shop']],
 ['bamboo','Bamboo Springs','竹泉鄉','Bamboo','XysvF','9ad588 307a67 eba340 c05f42 bce9a2',
 'Water the terraces and visit the panda nursery.','灌溉梯田，探望熊貓寶寶。',
 ['dojo','Kite dojo','風箏道場','Bamboo beat','竹林節奏','echo','studio'],
 ['nursery','Panda nursery','熊貓育幼室','Feed the cubs','餵小熊貓','serve','doctor'],
 ['water','Water garden','流水庭園','Irrigation','灌溉竹田','path','closet']],
 ['arcade','Neon Marina','霓虹港','Neon','GHIJK','7474af 3a3786 f869ac 55dfdd 9694d8',
 'Power the signs and train a team of lantern guards.','點亮招牌，訓練燈籠守衛。',
 ['robot','Robot lab','機械工場','Power cells','電池組','weight','studio'],
 ['arena','Light arena','光影競技場','Demon defence','守護光塔','guard','closet'],
 ['signal','Signal school','訊號學校','Code relay','暗號接力','type','music']],
 ['cloud','Mooncloud Isles','月雲群島','Dream','Lzw7E','c9c7ff 7361b7 fd9dab 4684cf e4e2ff',
 'Stitch a moon flag and carry mail through the clouds.','縫製月亮旗，穿雲送信。',
 ['loom','Cloud weavers','雲彩織室','Moon flag','月亮旗','mosaic','studio'],
 ['palace','Moon Palace','月宮','Star pairs','星星配對','pairs','closet'],
 ['air','Airship hall','飛船大堂','Sky delivery','空中送遞','maze','flight']],
 ['ember','Ember Citadel','餘燼城','Patrol','ABCGY','ad7a89 523960 fd9e41 d63954 d29684',
 'Join forces to keep the ink demons away from the beacon.','合力守住燈火，趕走墨影小魔怪。',
 ['forge','Dragon forge','龍火鍛爐','Dragon scales','龍鱗天秤','weight','closet'],
 ['keep','Beacon Keep','烽火堡','Demon defence','守衛烽火堡','guard','badges'],
 ['library','Spell library','咒語圖書館','Spell relay','咒語接力','type','journal']]
].map(([id,en,zh,song,sets,colors,story,storyZH,...rooms],i)=>{
 const d=i+6,[turf,deep,bright,roof,floor]=colors.split(' ').map(c=>'#'+c)
 // Front steps and façades use a single survey in art, travel and collisions.
 // [east, south, width, depth] for each street.
 const plots=[
  [[7.31,11.52,8.14,5.43],[20,9.19,10.41,5.86],[32.61,10.97,7.89,5.16]],
  [[7.18,12.12,7.26,5],[20,10.45,12.38,6.6],[32.94,10.83,6.68,4.94]],
  [[7.16,10.42,7.77,4.73],[19.49,9.66,8.78,5.29],[32.11,12.04,9.11,6.08]],
  [[8.84,12.36,10.77,6.28],[21.29,9.22,8.78,5.52],[32.42,10.1,6.62,4.62]],
  [[7.12,11.21,6.27,4.87],[18.97,9.59,10.76,5.87],[32.27,11.98,8.37,5.48]],
  [[7.49,10.52,8,4.76],[20.41,11.69,10.37,6.39],[32.42,10.07,7.33,4.85]],
  [[7.21,11.56,8.26,4.67],[19.24,9.49,9.54,5.56],[32.66,11.03,7.59,5.25]],
  [[7.31,12.97,7.39,5.89],[20,9.49,11.1,5.76],[32.58,11.41,7.49,5.6]],
  [[7.78,10.82,8.43,4.94],[20,10.01,9.96,5.93],[32.19,12.29,8.59,6]],
  [[7.19,11.18,7.42,4.8],[20,9.87,11.77,5.8],[32.49,11.3,7.41,5.6]]
 ][i]
 return {id,en,zh,d,song,sets,turf,deep,bright,roof,floor,story,storyZH,rooms:rooms.map(([id,en,zh,action,actionZH,game,service],j)=>{
  const [x,z,w,depth]=plots[j]
  return {id,d,j,x,z,w,depth,en,zh,action,actionZH,game,service}
 })}
})
const beyond=d=>farLands[d-6]
const venues=Object.fromEntries(farLands.flatMap(w=>w.rooms.map(r=>[r.id,r])))
const venue=id=>typeof id==='string'&&Object.hasOwn(venues,id)?venues[id]:sideRoom(id)||null
const venueLabel=r=>t(r.action,r.actionZH)
const localSets=w=>Array.from(w.sets,k=>clothesById[k])
const worldClear=r=>S.stamps?.includes(r.id)
const stampCount=w=>w.rooms.filter(worldClear).length
const dayTrip=()=>beyond(S.d)
const worldTitles={
 Canopy:['Woodland Post','林間郵局'],Frost:['Snowbells','雪鈴'],Lamps:['Paper lanterns','紙燈籠'],
 Tides:['Coral letters','珊瑚來信'],Maple:['Maple Local','紅楓小火車'],Candy:['A spoonful of honey','一匙蜂蜜'],
 Bamboo:['Steam and leaves','竹葉清泉'],Neon:['Socket shuffle','霓虹漫步'],Dream:['Moon rabbit railway','月兔鐵道'],Patrol:['Keepers of the kite','護風隊']
}
function distantCoasts(){
 // Headlands sit outside the street. The pair of straight landings at
 // z=17 and the main jetty at x=20 remain in the same world coordinates.
 const shores={
  // A broad root on the west bank, and two leafy lobes on the east.
  forest:[[.1,3.36],[3.83,-.49],[8.53,.97],[12.04,.31],[16.71,.61],[20,-1.34],[24.65,.81],[28.48,.74],[33.46,-.88],[37,1],[40,4],
   [39,9.65],[40,13.7],[40.65,18],[38.54,21.93],[39.26,24.12],[35.24,26.33],[30.99,27.94],[28.8,25.04],[26.28,24.71],[25.53,26.43],
   [22.92,27.33],[17.03,27.33],[15,26.17],[12,25.9],[8.97,27.94],[6.21,26.98],[2.97,26.22],[1.06,22.88],[.09,19],[0,14.77],[.83,10.23],[-.28,7.04]],
  // Bevelled crystal faces.
  ice:[[.11,3.2],[3.64,.24],[8.19,1.12],[13.49,-.86],[17.72,1.31],[21.38,-.22],[25.33,1.11],[30.28,-.57],[37.02,.573],[39.92,3.24],
   [39.52,8.02],[40.44,12.56],[39.41,14.54],[40.04,18.99],[38.62,21.24],[38.76,23.66],[33.99,26.87],[30.74,25.82],
   [27.54,27.1],[24.96,24.85],[22.86,27.42],[17.12,27.42],[15.1,25.13],[11.65,27.41],[9.91,25.81],[6.41,27.1],[1.28,24.12],
   [1.46,21.79],[-.47,19.26],[.33,14.58],[1.43,13.19],[.41,11.07],[.97,7.02]],
  // Granite quay cut into steps, with matching slipways.
  city:[[.27,2.47],[2.99,.061],[11,.394],[11,1.31],[15.8,1.31],[15.8,-.33],[24.03,-.33],[24.03,1.24],[29.03,1.24],[29.03,.33],[37.06,.33],[39.75,2.66],
   [39.72,8.33],[39.05,8.33],[39.05,12.17],[40.04,12.17],[40.04,19.99],[38.43,20.05],[38.43,24.84],[36.58,25.94],
   [31.33,25.94],[31.37,24.93],[28.37,24.88],[28.37,26.56],[25.12,26.56],[25.12,24.9],[23.06,24.9],[23.06,27.48],[16.94,27.48],
   [16.94,24.9],[14.88,24.9],[14.88,26.56],[11.63,26.56],[11.63,24.88],[8.63,24.93],[8.63,25.94],[3.42,25.94],[1.57,24.84],
   [1.57,20.05],[-.04,19.99],[-.04,12.17],[.95,12.17],[.95,8.33],[.28,8.33]],
  // A shell bay with a broad strand and two curled tips.
  reef:[[.53,4.22],[2.42,1.16],[6.41,-.97],[10.3,.16],[14.08,1.57],[16.51,.971],[19.34,-.18],[22.93,.16],[26.67,1.74],
   [31.9,-.59],[37.7,.66],[39.87,3.11],[39.26,8.2],[40.77,12.43],[39.9,16.18],[40.49,18.74],[39.13,22.11],
   [37.05,25.78],[33.28,28.29],[29.06,27.89],[30.42,25.77],[28.78,23.59],[24.22,24.77],[23.03,27.58],[16.94,27.54],
   [15.37,25.19],[12.93,23.67],[10.34,24.82],[11.64,27.85],[6.78,28.39],[2.06,25.9],[.95,22.19],[-.68,18.53],
   [.58,15.2],[1.83,13.46],[.39,10.77],[.8,7.91]],
  // A succession of terraced cliffs with a low platform in the centre.
  rail:[[.07,3.64],[4.09,-1.047],[8.53,.11],[11.39,1.89],[16.71,.27],[20.42,-1.19],[24.85,.61],[31.47,.98],[35.92,-.01],[39.32,2.69],[40.05,7.25],
   [39.09,11.38],[40.34,13.77],[40.15,18.91],[38.88,20.39],[38.67,23.3],[36.69,25.39],[31.78,25.66],[29.61,27.36],[27.1,27.06],[26.38,24.37],
   [23.77,24.97],[23.01,27.17],[17.04,27.42],[15.97,24.36],[13.29,24.28],[9.44,26.79],[4.89,26.04],[1.96,24.74],[1.29,21.7],
   [.23,20.14],[.24,13.64],[1.01,11.38],[.21,9.23],[.91,6.12]],
  // Scallops follow the icing edge of the biscuit.
  sweets:[[.16,3.65],[2.65,.22],[5.67,-.49],[8.08,1.68],[11.28,-.66],[14.11,1.65],[18.33,-.8],[22.2,.95],[25.39,-.43],[28.78,1.21],
   [31.92,-.87],[35.19,1.12],[37.55,1.02],[39.83,3.28],[39.04,6.46],[40.32,8.94],[38.89,12.41],[40.18,14.66],[40.39,18.08],[39.42,20.64],
   [39.43,23.59],[36.76,24.97],[33.21,27.24],[29.33,24.22],[27.47,26.81],[25.14,24.33],[23.04,27.05],[20,27.81],
   [16.96,27.05],[14.86,24.33],[12.53,26.81],[10.67,24.22],[6.79,27.24],[3.24,24.97],[.57,23.59],[.58,20.64],
   [-.39,18.08],[-.18,14.66],[1.11,12.41],[-.32,8.94],[.96,6.46]],
  // Rice terraces on one side of the brook, a long shingle bank on the other.
  bamboo:[[.25,4.66],[1.87,2],[5.47,.388],[10.27,.908],[14.89,-.48],[21.14,1.19],[24.41,-1.014],[27.22,.737],[30.34,.1],[34.6,-.417],
   [38.14,1.84],[39.99,5.21],[39.27,9.67],[40.29,15.76],[39.71,20.64],[38.34,22.1],[38.32,24.77],[35.2,26.03],[34.27,27.59],
   [31.65,27.71],[28,26.34],[25,26.01],[22.99,27.31],[17.01,27.31],[14.9,25.02],[11.55,26.91],[8.13,26.58],[6.11,24.72],[3.82,25.06],
   [1.13,23.14],[.23,18.73],[.52,14.95],[1.22,13.31],[.16,11.56],[1.02,8.33]],
  // Connector tabs and clipped corners of a circuit board.
  arcade:[[.5,2.81],[2.89,.13],[9.61,.13],[11.34,1.77],[14.43,1.77],[16.26,-.11],[24.08,-.11],[25.93,1.69],[29.12,1.69],[30.8,.24],[37.42,.24],
   [39.51,2.86],[39.51,10.98],[38.93,12.64],[40.12,14.63],[40.12,19.59],[38.72,20.8],[38.72,23.13],[36.31,25.86],
   [30.97,25.86],[29.02,24.09],[26.17,24.11],[22.87,27.58],[17.13,27.58],[13.83,24.11],[10.98,24.09],[9.03,25.86],
   [3.69,25.86],[1.28,23.13],[1.28,20.8],[-.12,19.59],[-.12,14.63],[1.07,12.64],[.49,10.98]],
  // The cloud scallops continue below the crescent observatory.
  cloud:[[.21,3.21],[3.78,-.779],[6.39,.18],[9.84,1.39],[14.23,-.62],[18.8,1.84],[23.97,-1.26],[29.45,.11],[32.78,1.47],[35.62,-.096],
   [39.47,1.89],[40.3,6.03],[38.77,8.51],[40.12,11.53],[39.04,13.39],[40.67,15.11],[40.49,19.25],[38.72,20.68],[38.76,24.37],
   [35.91,25.86],[32.25,25.49],[29.64,28.21],[26.21,27.73],[24.27,24.09],[22.78,27.67],[17.07,27.51],[14.18,25.19],
   [11.49,28.02],[8.89,26.66],[7.73,24.68],[3.83,26.31],[1.25,24.11],[1.07,21.38],[-.49,19.2],[.07,14.27],
   [1.21,12.49],[-.09,10.49],[.95,7.76]],
  // Fortified points, an arrow-shaped harbour mouth and two outer bastions.
  ember:[[.13,2.48],[5.43,-.46],[9.09,1.23],[13.38,.72],[16.78,1.42],[19.97,-1.49],[24.13,1.17],[27.16,.577],[31.95,1.21],[35.07,-.28],
   [39.91,2.44],[39.18,6.53],[40.11,9.11],[39.1,13.73],[40.24,15.69],[40.24,18.38],[38.54,19.89],[39.63,23.43],
   [34.2,27.06],[30.04,25.44],[27.31,27.23],[25.82,24.14],[23.12,25.01],[22.84,27.41],[17.16,27.41],[16.88,25.01],[14.18,24.14],
   [12.69,27.23],[9.96,25.44],[5.8,27.06],[.37,23.43],[1.46,19.89],[-.24,18.38],[-.24,15.69],[.9,13.73],[-.11,9.11],[.82,6.53]]
 }
 return farLands.map(w=>shores[w.id])
}
function tourTrees(w){
 const pts=[[2,5],[13.3,4.55],[26.6,4.55],[38,5],w.d===6?[1.69,11.87]:[2,11],[38,11],[3.35,22],[36.65,22],[7.26,23.16],[32.74,23.16]]
 if(w.d===6||w.d===12){
  if(w.d===6)pts[1]=[11.21,4.18]
  else pts[2]=[28.2,3.75]
  pts.push([11,23.7],[29,23.7],w.d===6?[9.17,3.07]:[13.4,8],[w.d===6?26.65:27.9,8])
 }
 return pts
}
// Either courier may open a door. Approaching from the street prevents
// movement through the back of a building from opening its front panels.
function portSwing(x,z,sign,reach=3.7){
 // Walkways vary in depth. Leave room to pass sideways in front of
 // a door and make the handle arc through the turn, even in pixel mode.
 const from=p=>p.z>z+.1?Math.max(0,Math.min(1,(reach+z-p.z)*.92,(1.81-Math.abs(p.x-x))*.842)):0
 const open=Math.max(from(S),crew.on?from(crew):0)
 return open?open*sign*1.31:0
}
function tourWalls(block,w){
 for(const r of w.rooms)block(r.x,r.z-r.depth/2,r.w+.48,r.depth+.86)
 for(const o of tourCast(w))block(o.x,o.z,1.1,1.1)
 for(const [x,z] of tourTrees(w))block(x,z,z===23.16?3.12:1.45,z===23.16?2.26:1.45)
 // Mountain streams, open for both walkers only at the plank bridges.
 if(w.d===6||w.d===12){
  for(const [x,z,width,depth] of riverBanks(w))block(x,z,width,depth)
 }
}
// The playfield, reflections and rock verge all sample the same waterline.
// A straight reach under the planks leaves room for both pad approaches.
const brooks={
 forest:[[0,12.48],[2.8,13.97],[5.5,13.72],[8,13.89],[11.89,13.26],[14.29,14],[19.58,14],[21.93,13.36],[24.17,14.65],[26.23,13.42]],
 bamboo:[[0,27.61],[3.2,26.19],[6.3,27.29],[8.12,26.5],[10.24,25.21],[12,26.81],[14.29,26],[19.58,26],[21.84,26.95],[24.01,25.41],[26.54,26.68]]
}
function brookX(w,z){
 const path=brooks[w.id]
 for(let i=1;i<path.length;i++){
  const [v,b]=path[i]
  if(z>v)continue
  const [u,a]=path[i-1],p=Math.max(0,(z-u)/(v-u))
  return a+(b-a)*p*p*(3-2*p)
 }
 return path.at(-1)[1]
}
function riverBanks(w){
 const banks=[]
 // A conservative strip between each pair of cross-sections seals bends.
 for(const [start,end] of [[1.01,14.33],[19.55,25.49]]){
  const n=Math.ceil((end-start)/.56),len=(end-start)/n
  for(let i=0;i<n;i++){
   const z=start+i*len,a=brookX(w,z),b=brookX(w,z+len)
   banks.push([(a+b)/2,z+len/2,1.97+Math.abs(a-b),len+.008])
  }
 }
 return banks
}
// The eight north-wall cells run west to east. G = activity, S = service,
// D = through door, H = host and M = mail rack. An extended counter also
// owns the cells in front of it. Parcel bays take two cells from back to
// front. The final number locates a resident's door or a side display.
// Keep the centre and the south approach open, even when the room is busy.
const hallPlans={
 workshop: ['GGHSSMDD','G',23,24],
 hospital: ['GGHHDDSS','GS',24,31],
 gallery:  ['DDHGGMSS','',16,31],
 sled:     ['SSMDDHGG','G',16,39],
 hotel:    ['DDSSHHGG','G',16,31],
 bell:     ['GGHDDMSS','S',31,16],
 tea:      ['GGSSHMDD','G',24,23],
 press:    ['SSDDHHGG','S',23,32],
 stage:    ['MHGGDDSS','G',16,31],
 aquarium: ['DDSSMHGG','G',16,39],
 dive:     ['GGSSHHDD','',23,24],
 shell:    ['SSHGGMDD','S',24,31],
 lost:     ['GGMHSSDD','S',23,32],
 train:    ['SSHHDDGG','GS',31,24],
 camp:     ['DDGGHSSM','G',16,39],
 oven:     ['SSMGGHDD','S',23,24],
 cafe:     ['DDGGHHSS','S',16,31],
 candy:    ['GGDDMSSH','G',24,23],
 dojo:     ['DDMHSSGG','',23,24],
 nursery:  ['GGHHSSDD','S',23,32],
 water:    ['MSSHGGDD','G',16,31],
 robot:    ['SSDDHMGG','S',24,31],
 arena:    ['DDHHGGSS','S',31,16],
 signal:   ['GGHSSDDM','G',23,32],
 loom:     ['MGGHDDSS','S',16,31],
 palace:   ['SSGGHHDD','G',23,24],
 air:      ['GGDDHSSM','',24,23],
 forge:    ['SSHDDMGG','G',31,24],
 keep:     ['GGDDHHSS','GS',24,39],
 library:  ['HGGSSMDD','',16,31]
}
function venueProps(r){
 if(r.parent)return hideoutProps(r)
 const [row,deep,post,side]=hallPlans[r.id]
 const cellsFor=tag=>{
  const start=Array.from(row,(c,j)=>c===tag?j:-1).filter(n=>n>=0)
  return deep.includes(tag)?start.concat(start.map(i=>i+8)):start
 }
 const plan=[cellsFor('G'),cellsFor('S'),cellsFor('D'),cellsFor('H'),[post,post+8],[side]]
 if(row.includes('M'))plan.push(cellsFor('M'))
 return plan.map((cells,i)=>{
  const p=footprint(cells)
  const kind=['game','service','passage','host','parcel',secretDoor(r)?'inside':'plant','plant'][i]
  if(kind==='parcel')p.front=[p.x+(p.x<20?2.47:-2.47),p.z+.675]
  return {kind,i:cells[0],cells,...p}
 })
}
function venueStops(r){
 if(r.parent)return hideoutStops(r)
 const services={
  home:[t('Build a home','建造小屋'),home],doctor:[t('Doctor','醫生'),()=>jobDesk(2)],paint:[t('Painter','畫家'),()=>jobDesk(1)],
  closet:[t('Local looks','當地造型'),()=>localLooks(r.d)],park:[t('Park rides','樂園設施'),sledShuttle],
  music:[t('Music box','音樂盒'),musicBox],buns:[t('Bake buns','烤麵包'),()=>serveBuns()],journal:[t('Story book','故事書'),journal],
  album:[t('Keepsakes','紀念品'),album],shop:[t('Trim shop','配件商店'),openShop],police:[t('Police','警察'),()=>jobDesk(0)],
  flight:[t('Travel desk','旅遊櫃台'),()=>gateDesk()],market:[t('Market','市集'),market],studio:[t('Studio','設計室'),studio],
  badges:[t('Badges','徽章'),careers]
 }
 const next=beyond(r.d).rooms[(r.j+1)%3]
 const host=keeper(r)
 const a=secretDoor(r)
 return {inside:a?['↳ '+who(a)+' · '+residentName(a),()=>enterRoom(a.id)]:null,host:[host.name,()=>meetKeeper(r)],parcel:[t('Delivery','送遞'),()=>readParcel(r)],game:[venueLabel(r),()=>startPortGame(r)],service:services[r.service],passage:['→ '+who(next),()=>enterRoom(next.id)]}
}
function tourPins(pin,w){
 streetStage.pins(pin,w)
 windowGuests.pins(pin,w)
 const p=fieldPaths[w.d-6]
 pin(fieldSign(p),cameraGlyph(30,fieldCount(p)===3)+'<span>'+who(p)+'</span>',who(p)+' · '+t('Field journal','野外手記'),'fieldSign',2.96,()=>enterField(p))
 for(const r of w.rooms){
  const name=who(r)
  pin({id:r.id,x:r.x,z:r.z,front:[r.x,r.z+1.16]},'<b>'+(worldClear(r)?'✓':'↳')+'</b> '+name,name+' · '+venueLabel(r),'person portDoor',.4,()=>enterRoom(r.id))
 }
 for(const [i,o] of tourCast(w).entries()){
  if(o.guardian){
   const g=o.guardian
   pin({id:'local'+i,x:o.x,z:o.z,front:[o.x,o.z+1.3],local:true},lightIcon(w,32),who(g)+' · '+skyRescue.title(),'lookPin',3.1,()=>skyRescue.greet(w,o))
   continue
  }
  const name=t(...clothesById[o.code].name)
  pin({id:'local'+i,x:o.x,z:o.z,front:[o.x,o.z+1.3],local:true},clothesIcon(o.code,0),name+' · '+t('Try on','試穿'),'lookPin',3,()=>localLooks(w.d,o.code))
 }
}
function tourCast(w){
 const [left,main,right]=w.rooms
 const shift=stampCount(w)+deliveryCount(w)
 if(patrol.active())return [[left.x-1.17,left.z+1.44],[right.x+1.37,right.z+1.42],[main.x+3.78,main.z+1.16]].map(([x,z],i)=>({x,z,code:w.sets[(i+shift)%w.sets.length]}))
 return [[left.x+2.35,left.z+4.22],[right.x-2.16,right.z+4.27],[main.x+3.03,main.z+3.39]].map(([x,z],i)=>({x,z,code:w.sets[(i+shift)%w.sets.length],guardian:i===2&&S.skyFriends?.[w.d-6]?guardianBook[w.d-6]:null}))
}
function guestStyle(code,face){
 const specific=roleGuest(code)
 const base={avatar:face||guestAvatar(facePass.guest(code)),jacket:'#328be1'}
 return specific?roleStyle(base,code.slice(1)):dressed(base,code.repeat(5))
}

function sledShuttle(){
 panel(t('Seaside express','海濱快線'),'<div class="teamInvite">'+pierArt.badge('coaster')+pierArt.badge('ship')+'</div><p>'+t('From sleds to roller coasters! Take the free flight to Glass Beach to visit the five rides.','由雪橇玩到過山車！免費飛往玻璃灘，暢玩五款遊樂設施。')+'</p>',[
  [t('Stay here','留在這裏'),closePanel],[t('Visit the park','前往樂園'),park,'primary']
 ],sledShuttle)
}
