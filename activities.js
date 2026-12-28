/* Kitepost Bay — the three desks and Glass Beach. All progress lives on the current profile. */
;(()=>{
const tracks=dutyBook.cases,rides=['wheel','lantern','boat','coaster','ship'];
const title=()=>({
 P1:t('Whose satchel?','誰的書包？'),P2:t('Parade crossing','巡遊路線'),P3:t('The windy trail','追風尋絲帶'),
 A1:t('Window halves','對稱花窗'),A2:t('A sign at dusk','黃昏招牌'),A3:t('Harbor mural','海港壁畫'),
 D01:t('A quiet checkup','安靜檢查'),D02:t('Toy scanner','玩具掃描器'),D03:t('A clear handover','仔細聆聽'),
 wheel:t('Shell Wheel','貝殼摩天輪'),lantern:t('Lantern Carousel','燈籠旋轉木馬'),boat:t('Harbor Boats','港灣小船'),
 coaster:t('Cloud Coaster','雲朵過山車'),ship:t('Pirate Ship','海盜船')
});
const roles=()=>[t('Police','警察'),t('Painter','畫家'),t('Doctor','醫生')],icons=['🧭','🖌️','💗'],ridePic=i=>i<3?['🎡','🎠','⛵'][i]:'<span class="pierSeal">'+pierArt.badge(rides[i])+'</span>';
const cardNames=()=>[t('Panorama','全景明信片'),t('Lantern Parade','花燈巡遊'),t('Skipper','小船長'),t('Cloud Nine','飛上雲端'),t('Buried gold','海盜寶藏')];
function data(){
 const j=S.jobs??={},r=S.rides??={};j.wins??={};j.partial??={};r.cards??={};r.partial??={};
 return [j,r];
}
function wins(i){return tracks[i].filter(k=>data()[0].wins[k]).length}
function jobXP(i){return 10*wins(i)}
function rank(i){
 const c=town.data()
 return c.badges.includes(i)?t('Badge earned','已獲徽章'):c.jobs.includes(i)?t('Trainee','見習生'):t('Work experience','工作體驗')
}
function activitySummary(){
 const r=data()[1];
 return '<div class="box">'+t('Cases solved','完成個案')+' · '+tracks.map((_,i)=>wins(i)).reduce((a,b)=>a+b,0)+'/9<br>'+
 tracks.map((_,i)=>icons[i]+' '+roles()[i]+' '+jobXP(i)+' XP '+(town.data().badges.includes(i)?icon('star',20):'')).join(' · ')+'<br>'+
 t('Park cards','樂園明信片')+' · '+rides.filter(k=>r.cards[k]).length+'/5 '+rides.map((k,i)=>r.cards[k]?ridePic(i):'').join(' ')+'</div>';
}
const css=`<style>
.ac{font-size:15px;line-height:1.4;text-align:center;max-width:100%}.ac p{margin:7px auto}.ac .box{margin:8px 0}.ac .row{justify-content:center;margin:8px 0}
.ac button{line-height:1.22;padding:9px 11px;min-height:42px;font:inherit;font-weight:700;overflow-wrap:anywhere;touch-action:manipulation}
.ac small{font-size:.84em;font-weight:600;display:block;margin-top:3px}.ac .acpic{display:block;font-size:32px;line-height:1.4}.ac .acstrip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:8px 0}
.ac .acstrip button{padding:8px 3px}.ac .acwide{display:grid;grid-template-columns:1fr;gap:9px;margin:10px auto}.ac .acwide button{text-align:left;display:flex;align-items:center;gap:14px}
.ac .acscene{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:10px auto;max-width:315px}.ac .acscene button{padding:2px 0;min-width:0;min-height:44px}
.ac .acscene .block{background:#e6dfd2}.ac .acscene .walked{background:#a3efcf;color:#144949}.ac .acscene .now{background:#ffe48a;color:#61460e}
.ac .acmirror{grid-template-columns:repeat(6,minmax(0,1fr));gap:2px;max-width:400px}.ac .acmirror button:nth-child(6n+3){border-right:4px solid #3470b5}
.ac .acmirror small{font-size:11px;margin:0}.ac button:disabled{cursor:default;opacity:.96;transform:none;box-shadow:none}
.ac .acmsg{color:#764121;font-weight:700;background:#fff1c1;border-radius:9px;padding:7px 9px;margin:8px 0}.ac .acmsg:empty{display:none}
.ac .acpaper{border:3px solid #fffdf0;box-shadow:0 1px 4px #18366144;background:#d1ecfc;border-radius:12px;position:relative;max-width:340px;height:135px;margin:10px auto;overflow:hidden}
.ac .acpaper .acmarks{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(3,1fr)}
.ac .acmarks button{border:1px dashed #123a503b;background:transparent;box-shadow:none;border-radius:0;font-size:22px;min-height:0;padding:0}
.ac .acfill{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-around}.ac .acfill button{background:#fff9e8cf;border:2px solid #294660;font-size:31px;padding:5px}
.ac .rideArt{display:block;width:100%;height:auto;overflow:hidden}
.ac .acpost{border:8px solid #fffefa;border-radius:9px;outline:1px solid #be9872;padding:0 0 10px;margin:14px auto;max-width:460px;box-shadow:0 5px 0 #96684229;background:repeating-linear-gradient(115deg,#f85880 0 11px,#fffef7 11px 21px,#1db6bb 21px 32px,#fffef7 32px 42px) bottom/100% 5px no-repeat,#fffefa;color:#17365b}
.ac .acpost b,.ac .acpost span{display:block;margin-top:6px}
.ac .acpost b{font-size:1.17em}.ac .acpost span{font-size:.85em;color:#206768}
.ac .postArt{position:relative}
.ac .postArt:after{content:'✦';color:#fff5c4;background:#be3759;border:2px dashed #fff4cc;box-shadow:0 0 0 2px #fff9d9;position:absolute;right:3%;top:7%;font-size:20px;line-height:1.2;width:23px;transform:rotate(9deg)}
.ac .postArt svg{border-radius:5px}
.ac .rearPony,.ac .sparePony{opacity:0}
</style>`;
const B=(key,label,cl='',off=false)=>'<button type="button" data-ac="'+key+'" class="'+cl+'"'+(off?' disabled':'')+'>'+label+'</button>';
const pic=v=>'<span class="acpic">'+v+'</span>',sm=v=>'<small>'+v+'</small>',box=v=>'<div class="box">'+v+'</div>';
const group=(a,cls='row')=>'<div class="'+cls+'">'+a.join('')+'</div>';
function present(heading,body,act,buttons=[],again){
 panel(heading,css+'<div class="ac">'+body+'<div class="acmsg" id="acmsg" role="status"></div></div>',buttons,again);
 const host=$('body').querySelector('.ac'),owner=S,slotId=slot;
 // Bind each control to this view only, even if a panel is closed or replaced mid-action.
 for(const el of host.querySelectorAll('button[data-ac]'))el.onclick=()=>{if(el.isConnected&&!el.disabled&&owner===S&&slot===slotId&&modal.open&&!preferences.open&&!protectedSlot)act(el.dataset.ac)};
}
function msg(s){const el=$('acmsg');el.textContent=s;el.scrollIntoView({block:'nearest'})}
function careers(){
 data();present(t('Town Hall · Jobs','市政廳 · 職業'),'<p>'+t('Choose a desk. Earn 6 Shells on your first shift in each case.','選擇職業。每項任務首次完成可獲 6 貝幣。')+'</p>'+
 group(tracks.map((cases,i)=>B('desk'+i,dutyBook.crest(i,town.data().badges.includes(i))+'<span>'+roles()[i]+' · '+jobXP(i)+'/30 XP'+sm(rank(i)+(cases.some(k=>S.jobs.partial[k])?' · '+t('Resume','繼續'):''))+'</span>')),'acwide'),
 k=>desk(+k.slice(4)),[[t('Club jobs','海灣會職業'),townLife.jobs],[t('Back to town','回到小鎮'),closePanel]],careers);
}
function desk(i){
 const j=data()[0];
 let html=dutyBook.progress(i,wins(i))+sm(rank(i)+' · '+t('Each new case earns 10 XP and one set of workshop supplies.','首次完成每宗個案可獲 10 經驗值和一份工房材料。'))+
 group(tracks[i].map(k=>B(k,'<span>'+(j.wins[k]?'✓ ':'')+k+'</span><span>'+title()[k]+sm((j.partial[k]?t('Resume','繼續')+' · ':'')+(j.wins[k]?t('Replay · 2 Shells · 3 XP','重玩 · 2 貝幣 · 3 XP'):t('6 Shells · 10 XP','6 貝幣 · 10 XP')))+'</span>')),'acwide');
 if(i===1&&j.mural)html+=dutyBook.mural(3,j.mural,false);
 if(i===2)html+=group([B('teaCart',satchel.picture('tea',43)+'<span>'+gingerCart.route()+sm(t('Brew a cup for yourself or a friend.','親手為自己或朋友沖一杯暖薑茶。'))+'</span>')],'acwide')
 present(roles()[i],html,k=>k==='teaCart'?gingerCart.visit():play(k),[[t('All jobs','所有職業'),careers],[t('Materials','材料'),()=>homestead('supplies')]],()=>desk(i));
}
// The same rides appear on the ticket counter, in play and in the album.
const rideInk='#483751',rideMilk='#fff4cc',rideGold='#ffbd39',rideRed='#ef5444',rideSea='#32c5cd'
const coral='#f85880',lagoon='#1db6bb',iris='#7060cf',white='#fffdf0'
const art=(inside,w=480,h=190,cl='')=>'<svg class="rideArt '+cl+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true" focusable="false"'+(cl==='mini'?' preserveAspectRatio="xMidYMid slice"':'')+'>'+inside+'</svg>'
const stroke=(inside,sw=3)=>'<g stroke="'+rideInk+'" stroke-width="'+sw+'" stroke-linejoin="round" stroke-linecap="round">'+inside+'</g>'
const at=(x,y,s,part,rot=0)=>'<g transform="translate('+x+' '+y+') scale('+s+') rotate('+rot+')">'+part+'</g>'
const path=(d,c='none')=>'<path d="'+d+'" fill="'+c+'"/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const copies=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const star=(x,y,s,c=rideGold)=>at(x,y,s,path('M0 -22L6 -7 23 -6 10 5 14 21 0 12 -14 21 -10 5 -23 -6 -6 -7Z',c))
const line=(d,c,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" fill="none"/>'
const oval=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>'
const layer=(name,inside)=>'<g class="'+name+'">'+inside+'</g>'
const rider=(name,x,y,s)=>at(x,y,s,portrait(name,100))
function shell(c,light){
 return stroke(path('M-21 22Q-60 4 -52 -9Q-49 -16 -40 -14Q-41 -35 -21 -29Q-8 -49 0 -34Q14 -48 23 -29Q42 -35 41 -13Q49 -16 53 -8Q62 5 21 22Z',c),2)+
  line('M-36 -13L-15 11M-20 -25L-8 9M0 -29V9M21 -25L8 9M37 -13L15 11',light,6)
}
function pearl(){
 return shell(coral,'#ff98a5')+stroke(dot(0,7,25,'#ffc9ab'),2)+dot(0,5,23,rideMilk)+oval(-3,0,18,15,white)+
  dot(-7,-7,4,'#fff')+dot(-13,-4,2,'#fff')+dot(-9,7,2.6,rideInk)+dot(9,7,2.6,rideInk)+
  oval(-14,12,4,2.5,'#ff9891')+oval(14,12,4,2.5,'#ff9891')+line('M-3 10Q0 15 3 10',rideInk,1.8)
}
function charm(i){
 if(!i)return path('M9 -20A21 21 0 1 0 19 13Q-4 14 9 -20Z',rideGold)
 if(i===1)return path('M-6 18L-22 -3Q-26 -17 -14 -14Q-5 -24 0 -16Q8 -22 14 -13Q24 -14 22 -3L6 18Z','#ffb8a5')+path('M-13 -8L-5 9M0 -12V9M13 -8L5 9')
 return star(0,0,1)
}
function lantern(i,shown=true){
 const c=shown?['#dd4568','#329f9d','#6e65b9'][i]:'#d94438'
 return stroke(path('M0 -55V-41M-7 34L-9 51H9L7 34Z',rideGold)+rect(-18,-42,36,84,rideGold,6)+
  path('M-15 -35C-55 -31 -55 32 -15 36H15C55 32 55 -31 15 -35Z',c)+
  '<g opacity=".6">'+path('M-12 -33Q-38 0 -12 34M12 -33Q38 0 12 34')+'</g>'+
  (shown?dot(0,0,26,rideMilk)+charm(i):path('M0 -18L16 0 0 18 -16 0Z',rideGold)+dot(0,0,7,rideRed)),3)
}
function gondola(i,passenger='',small=false){
 const c=[coral,iris,lagoon,rideGold][i],shade=['#d33461','#493d92','#12657e','#e48426'][i]
 const seal=i===0?copies(5,j=>at(0,26,1,dot(0,-7,5,coral),72*j))+dot(0,26,4,rideGold):
  i===1?at(0,26,.55,charm(0)):i===2?copies(4,j=>at(0,26,1,dot(0,-6,5,'#61c061'),90*j)):star(0,26,.54)
 return line('M0 -58V-37',rideInk,5)+stroke(dot(0,-54,6,rideGold)+rect(-40,-26,80,48,'#98e3f6',8),2.8)+
  path('M-36 -23H-19L-38 -1ZM15 -23H29L11 8H-3Z','#defaf9')+
  stroke(path('M-46 -22Q-38 -48 0 -47Q38 -48 46 -22Z',c)+rect(-49,-26,98,8,rideGold,4),2.5)+
  path('M-36 -29Q-27 -44 -7 -43Q-22 -39 -28 -29Z','#ffffff70')+
  (passenger?rider(passenger,-19,-29,.38):line('M0 -17V8',shade,3))+
  stroke(path('M-46 5Q-55 26 -31 33Q-29 45 -14 43Q0 56 14 43Q29 45 31 33Q55 26 46 5Z',c),2.5)+
  line('M-33 11L-28 25M-21 10L-17 36M33 11L28 25M21 10L17 36',shade,4)+
  stroke(rect(-50,3,100,8,rideGold,4)+dot(0,25,16,rideMilk),2.5)+(small?'':seal)
}
const lighthouse=()=>stroke(path('M-32 5L-23 -94H23L32 5Z',rideMilk)+path('M-26 -69H26L28 -47H-28ZM-30 -22H30L32 5H-32Z',rideRed)+rect(-29,-98,58,9,'#285996',3)+
 rect(-18,-126,36,28,rideGold,3)+path('M-6 -126V-98M6 -126V-98M-27 -127L0 -150 27 -127Z',rideRed)+dot(0,-151,5,rideGold)+dot(0,-77,7,'#55d3e5')+rect(-10,-18,20,23,'#7b4a43',7))
function sailboat(){
 return stroke(path('M-56 -20L-35 1H37L55 -20Z',rideRed)+rect(-57,-26,113,9,rideMilk,4)+
 path('M-6 -27V-111L22 -104 -6 -98Z',rideGold)+path('M0 -31V-92Q36 -77 49 -31Z',rideMilk)+
 path('M-12 -87L-49 -31H-12Z','#ffbb51')+path('M3 -59L36 -47 43 -38 3 -47Z','#3dbdc4')+
 dot(-21,-12,4,rideMilk)+dot(0,-12,4,rideMilk)+dot(21,-12,4,rideMilk))
}
function millWheel(){
 return stroke(path('M-60 0V-78H-26V0Z','#ffe4a3')+path('M-69 -76L-45 -104H-11L3 -76Z','#cd492f')+
  dot(0,-42,48,'#ad653a')+dot(0,-42,37,'#84c6b1')+copies(8,j=>at(0,-42,1,rect(-4,-47,8,45,'#f4af54',2)+rect(-10,-51,20,8,'#c87c43',2),45*j))+dot(0,-42,10,rideGold))
}
// A fixed A-frame carries a rotating rim. Each cabin hangs from a pivot
// on the rim and undoes that rotation about the pin, not its own centre.
function ferris(seat=-1){
 const spokes=copies(12,j=>at(0,0,1,line('M0 0L-21 -78L21 -78Z','#fff3be',2.7)+line('M0 0V-79','#785488',1.3),30*j))
 const rings=[83,73].map(r=>stroke(dot(0,0,r,'none'),5.5)+'<circle r="'+r+'" fill="none" stroke="'+(r===83?coral:rideGold)+'" stroke-width="3.4"/>').join('')
 const lights=copies(60,i=>at(0,0,1,dot(0,-83,1.75,i%5?white:'#ffe25c'),i*6))
 const wheel=layer('rimTurn',spokes+rings+layer('rideLamps',lights)+copies(12,j=>{
  const index=j===6&&seat>=0?seat:j%4,guest=j===6&&seat>=0?'Player':''
  const x=83*Math.sin(j*Math.PI/6),y=-83*Math.cos(j*Math.PI/6)
  return at(x,y,1,layer('cabinReturn',at(0,17,.315,gondola(index,guest,true))))
 }))
 return oval(0,121,79,6,'#bc6a5366')+
  stroke(path('M-64 117L-8 -2H8L64 117H47L0 22L-47 117Z',iris),2.6)+
  line('M-56 115L0 2L56 115',rideMilk,3.4)+wheel+
  stroke(rect(-70,115,140,7,rideGold,3)+rect(-73,121,146,5,coral,2),1.8)+
  copies(2,i=>at(i?53:-53,110,1,stroke(rect(-11,-7,22,12,lagoon,3),1.4)+rect(-8,-3,16,3,rideMilk)))+
  at(0,0,.535,pearl())
}
function horse(passenger,c){
 const tack=stroke(path('M-36 -10Q-59 -30 -66 -6Q-69 8 -79 9Q-50 23 -38 3Z',c)+
  path('M-42 -14Q-14 -6 9 -17L19 -42 20 -54 32 -46 52 -36Q66 -20 46 -20L37 -23 32 1 50 24 37 31 22 13Q0 20 -16 13L-34 35 -46 28 -32 7Q-51 4 -42 -14Z',rideMilk)+
  path('M20 -44Q2 -50 -2 -32L9 -31 2 -17 14 -17Z',c)+path('M-24 -11L-23 0Q-5 18 6 0L6 -16Z',c)+
  star(-10,-4,.27)+dot(34,-36,2.8,rideInk)+path('M45 -40L41 -24M34 -20Q32 -4 2 -11'))
 return tack+line('M-40 29L-35 32M40 27L46 24',c,6)+oval(42,-29,4,2,'#ffa58a')+
  path('M5 -16Q-4 -8 -3 6Q-9 10 -15 8L-20 -17Z','#784a5c')+
  rider(passenger,-38,-69,.57)+stroke(dot(5,-20,6,rideMilk),2)
}
let colourId=0
function sky(time=0){
 const night=time===2,evening=time===1
 const colours=[['#65cfee','#b7edff','#fff3ce','#83c7c9','#408e9d','#6ebd9a'],
  ['#a680cf','#ffa89a','#ffe386','#af82a9','#8c6099','#b27186'],
  ['#242560','#6354aa','#eca3be','#775fa8','#513d8e','#865585']][time]
 const [top,mid,bottom,hill,city,shore]=colours
 const id='parkSky'+(++colourId)
 const skyPaint='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+top+'"/><stop offset=".56" stop-color="'+mid+'"/><stop offset="1" stop-color="'+bottom+'"/></linearGradient></defs>'
 const cloud=path('M0 16Q5 -3 27 3Q39 -20 61 2Q85 -3 90 16Z',evening?'#ffe3c4':white)
 return skyPaint+rect(0,0,480,140,'url(#'+id+')')+
  dot(395,51,38,'#fff8bb3b')+dot(395,51,30,'#fff8bb6b')+(night?at(395,51,1.15,charm(0)):dot(395,51,23,'#fff5b1'))+
  (night?copies(41,i=>star((53*i+13)%480,(29*i+7)%104,.058+(i%4)*.026,white)):
   layer('driftCloud',at(6,28,.85,cloud)+at(118,55,.53,cloud)+at(310,25,.52,cloud)+at(402,68,.87,cloud)))+
  path('M0 141V73L12 76L43 56L115 103L185 64L246 102L317 75L362 85L411 61L480 85V141Z',hill)+
  copies(27,i=>{
   const h=9+(i*13)%35
   return at(i*18,130,1,rect(0,-h,15,h,city,1.6)+(i%4?'':rect(6,-h-6,3,8,city))+
    copies(3,j=>rect(3+j%2*6,-h+4+(j>>1)*6,3,3,night||evening?'#ffdf83':'#abe6dd',.8)))
  })+path('M0 116Q38 100 79 119Q135 94 195 115Q325 101 389 116L480 98V150H0Z',shore)
}
function water(h=128,time=0){
 return rect(0,h,480,232-h,[rideSea,'#927db6','#403b85'][time])+
  layer('waterLines',copies(46,i=>rect((i*73)%478-3,h+3+(i*17)%(220-h),10+(i%5)*6,2.5,
   i%3?['#87e2de','#c99bcc','#7362ac'][time]:['#fffadf','#ffe199','#efd7f5'][time],2)))+
  copies(7,i=>rect(374+i*13%17,h+i*4.6,43-i*4,2.3,'#fff8b6ad',1))
}
function bunting(){
 return copies(2,j=>'<g transform="'+(j?'translate(480 0) scale(-1 1)':'')+'">'+
  line('M-1 6Q69 55 163 -3',rideInk,1.6)+copies(9,i=>{
   const t=i/9,x=138*t+25*t*t,y=6+98*t-107*t*t
   return at(x,y,1,path('M-7 1L0 14L7 1Z',[coral,rideGold,iris,lagoon][i%4])+dot(0,1,2.7,white),29-i*6.8)
  })+'</g>')
}
function parasol(c){
 return line('M0 -45V2',rideInk,3)+stroke(path('M-43 -27Q0 -75 43 -27Z',c),2)+
  path('M-27 -27Q-15 -48 0 -50Q-10 -43 -9 -27ZM28 -27Q15 -48 0 -50Q10 -43 10 -27Z',white)+
  copies(5,i=>at(-34.4+i*17.2,-27,1,stroke(path('M-8.6 0Q0 13 8.6 0Z',i%2?rideMilk:c),1.5)))+dot(0,-52,3,rideGold)
}
function wheelScene(seat=-1,time=0){
 const riding=seat>=0
 const ground=path('M0 174Q59 157 133 173Q214 155 286 171Q352 165 480 143V230H0Z',time===2?'#9c639d':time===1?'#f49a83':'#ffdc89')+
  path('M0 198Q129 184 211 198Q287 181 480 179V230H0Z',time===2?'#744e90':'#ffc475')+
  copies(48,i=>rect(i*43%478,181+i*19%48,4+i%7,2.3,'#fff6c659',1))
 const deck=copies(6,i=>rect(0,202+i*5,480,4.1,i%2?'#f3a063':'#ee9054'))+
  copies(12,i=>at(i*45,211,1,rect(-4,-23,8,31,'#b46843',2)+rect(-5,-23,10,6,rideMilk,1)))+line('M0 194H480','#884647',3)+line('M0 197H480',rideMilk,3)
 const cabin=riding?layer('cabinClose',line('M352 -14V25',rideInk,7)+line('M352 -14V25',rideGold,3)+
   at(352,110,1.61,gondola(seat,'Player')))+(S.n>=3?rider('Dot',417,67,.45):''):
   at(383,176,.56,lighthouse())+at(123,150,.4,sailboat())+at(442,195,.9,parasol(lagoon))
 return sky(time)+water(128,time)+(!riding?bunting():'')+ground+deck+
  at(23,209,.9,objectArt(0,0))+at(riding?151:245,96,.98,ferris(seat))+cabin+
  at(73,226,.9,parasol(coral))+at(421,227,.95,parasol(iris))+
  copies(2,i=>at(i?461:43,219,1,
   copies(3,j=>line('M0 0L'+(j*13-13)+' '+(-35-(j%2)*14),rideInk,1.2)+oval(j*13-13,-42-(j%2)*14,9,12,[coral,rideGold,lagoon][j])+oval(j*13-16,-46-(j%2)*14,2,4,white))))
}
function canopy(){
 return line('M0 -45V-17',rideGold,3)+path('M2 -45L34 -39L2 -31Z',coral)+
  stroke(path('M-184 24Q-36 -1 0 -24Q36 -1 184 24Z',coral)+
  copies(6,i=>path('M0 -20L'+(-168+56*i)+' 23h28Z',rideMilk))+rect(-186,18,372,10,rideGold,5)+
  copies(12,i=>at(-170.5+i*31,28,1,path('M-15.5 0Q0 26 15.5 0Z',i%2?coral:rideMilk))),2)+
  layer('rideLamps',copies(24,i=>dot(-173+i*15,23,2.7,white)))+at(0,17,.5,pearl())
}
function carouselScene(matched=[0,1,2,3,4,5],featured=true){
 // Each pony passes behind the mast for half a circuit. Keep the player's
 // horse centred in the still scene and keep memory tiles stationary.
 const passengers=['Pip','Player','Fig','Bo']
 const ponies=back=>copies(4,i=>{
  const pole=line('M0 -68V33',rideInk,7)+line('M0 -68V33',rideGold,4)
  const pony=layer('pony',at(0,0,.7,horse(passengers[i],[coral,lagoon,iris,coral][i])))
  const cls=back?'rearPony':i===3?'frontPony sparePony':'frontPony'
  return '<g class="'+cls+'" style="--start:'+(-i*3.5)+'s;--bob:'+(-i*.87)+'s">'+
   '<g class="ponyPole" transform="translate('+(i-1)*111+' 0)">'+pole+
   (back?'<g transform="scale(-1 1)">'+pony+'</g>':pony)+'</g></g>'
 })
 return sky(2)+water(128,2)+bunting()+
  oval(240,188,189,31,'#33336f')+stroke(rect(57,161,366,28,coral,11)+oval(240,160,184,22,lagoon),2.2)+
  '<g opacity=".67">'+at(240,137,1,ponies(true))+'</g>'+
  stroke(rect(212,60,56,97,'#ac486b',9),2)+copies(3,i=>rect(219+i*17,60,8,97,rideMilk,5))+
  at(240,137,1,ponies(false))+at(240,49,1,canopy())+
  copies(6,i=>at(i<3?31:449,69+i%3*44,.39,lantern([0,1,2,1,2,0][i],matched.includes(i))))+
  stroke(rect(57,183,366,8,rideGold,3)+rect(51,191,378,8,coral,3),1.9)+
  layer('rideLamps',copies(21,i=>dot(70+i*17,187,2.2,white)))+
  (featured?at(40,196,.43,lantern(0))+at(440,196,.43,lantern(2)):'')
}
function duckBoat(passenger='Player',c=coral){
 return oval(4,42,90,9,'#0a819e80')+layer('duckWake',oval(0,41,99,5,'#fffada90'))+
  layer('sway',stroke(rect(-63,-6,96,40,'#81514b',13),3)+rider(passenger,-57,-74,.86)+
   stroke(path('M-81 -12Q-28 12 27 -3Q18 -43 52 -47Q93 -48 81 -8Q88 40 41 41H-47Q-72 41 -81 -12Z',rideGold)+
    path('M73 -25Q88 -29 95 -19Q90 -6 69 -12Z','#f5793f')+path('M22 -39Q51 -73 83 -40L78 -34H27Z',c)+rect(21,-40,66,9,rideMilk,4)+
    path('M-63 5Q-29 22 9 7Q-12 38 -41 28Q-58 24 -63 5Z',rideMilk)+
    path('M-77 23L-65 36Q15 55 74 28L77 17Q22 42 -77 23Z',c))+
   dot(62,-22,5,rideInk)+dot(61,-23,1.8,white)+oval(52,-12,8,4,'#ff9372')+dot(51,-53,6,rideGold)+
   line('M-47 15Q-27 27 -15 18','#ffa53b',3))
}
function pondScene(stop=3){
 return sky()+water()+bunting()+at(77,161,.67,lighthouse())+
  at(390,130,.36,sailboat())+at(102,181,.39,duckBoat('Pip',lagoon))+
  layer('stageBoat',at(182+stop*24,152,1.04,duckBoat()))+
  copies(3,i=>at(383+i*34,187-17*(i%2),.66,stroke(path('M-13 -8Q0 -6 14 -10L23 0L12 10H-14Z',i<stop?lagoon:coral),2)+star(0,-16,.65)))+
  path('M0 196Q79 185 140 229H0ZM480 182Q408 194 391 229H480Z','#ffdb81')+
  at(26,210,.87,parasol(coral))+at(461,216,.79,parasol(iris))
}
function vignette(i,mini=false,card={}){
 if(i>=3)return pierArt.postcard(rides[i])
 const scene=i===0?wheelScene(mini?-1:card.seat??0,card.sky||0):i===1?carouselScene(undefined,false):pondScene()
 return art(scene,480,i===1?204:228,mini?'mini':'')
}
const rideButton=(id,content,label,cls='',disabled=false)=>B(id,content,cls,disabled).replace('<button ','<button aria-label="'+label+'" ')
const spotNames=()=>[
 [t('Palm','棕櫚樹'),t('Lighthouse','燈塔'),t('Cottage','小屋')],
 [t('Sailboat','帆船'),t('Rocks','岩石'),t('Whale','鯨魚')],
 [t('Fruit tree','果樹'),t('Pine','松樹'),t('Orchard wheel','果園水車')]
]
function objectArt(n,i){
 if(n===0){
  if(i===1)return at(0,0,.84,lighthouse())
  if(i===2)return stroke(rect(-43,-62,86,63,'#fff1bd',4)+path('M-58 -60L0 -101 58 -60Z',rideRed)+rect(-11,-35,22,36,'#854f38',7)+
   rect(-36,-43,16,18,'#68d8de',3)+rect(20,-43,16,18,'#68d8de',3)+dot(4,-14,3,rideGold))
  return stroke(path('M-23 0Q-5 -40 -10 -88L3 -88Q5 -49 -6 0Z','#c98448')+copies(6,j=>at(-5,-83,1,path('M0 0Q21 -29 47 -18Q18 -13 0 0Z',j%2?'#93d85b':'#3bab63'),j*60))+dot(1,-78,7,'#915535')+dot(-12,-75,6,'#915535'))
 }
 if(n===1){
  if(!i)return sailboat()
  if(i===1)return stroke(path('M-54 0L-41 -37 -14 -66 14 -62 39 -45 56 0Z','#798998')+path('M-54 0L-41 -37 -14 -66 14 -62 39 -45 4 -31Z','#b2c6ce')+path('M-63 0L-56 -21 -26 -26 -15 0Z','#92adb5'))
  return stroke(path('M-47 -8Q-66 -62 -25 -75Q7 -88 27 -45L45 -39Q38 -63 67 -68V-41L52 -32Q61 -1 1 0Z','#4293cf')+path('M-52 -26Q-29 5 17 -13Q-11 12 -47 -8Z',rideMilk)+dot(-25,-43,4,rideInk)+path('M-18 -85Q-17 -119 -38 -108M-16 -84Q-13 -119 5 -110'))
 }
 if(i===2)return millWheel()
 if(i===1)return stroke(rect(-7,-36,14,37,'#955038')+path('M0 -131L35 -77H20L46 -48H28L57 -17H-57L-28 -48H-46L-20 -77H-35Z','#219163')+path('M-26 -80H26M-28 -50H28'))
 return stroke(rect(-6,-55,12,56,'#aa673d')+path('M-40 -34Q-68 -76 -35 -93Q0 -149 32 -97Q70 -81 46 -41Q6 -16 -40 -34Z','#94cb50')+
  copies(6,j=>dot([-38,-15,13,36,14,-10][j],[-69,-92,-82,-64,-48,-52][j],9,'#ff9b32')))
}
function post(i){
 return '<div class="acpost"><div class="postArt">'+vignette(i,false,S.rides.wheelPhoto)+'</div><b>'+cardNames()[i]+'</b><span>'+title()[rides[i]]+' · '+(i>=3?t('Star Pier','星光碼頭'):t('Glass Beach','玻璃灘'))+'</span></div>'
}
function prizeIcon(id){
 const set=collections.findIndex(c=>c?.key==='fair')
 return clothesIcon(String(set),collections[set].cost.indexOf(id))
}
function parkCards(){
 const r=data()[1]
 return css+'<div class="ac">'+rides.map((k,i)=>r.cards[k]?post(i):box(ridePic(i)+' · '+title()[k]+' ○')).join('')+'</div>'
}
// Every decision advances its existing case record. A completion is only
// accepted in response to a live player action, including after a reload.
function play(id){
 const role=tracks.findIndex(a=>a.includes(id))
 if(role<0||protectedSlot)return
 const j=data()[0],book=dutyBook,event=town.ticket('case:'+id)
 const p=j.partial[id]??={stage:0,seq:[],marks:[],errors:0}
 p.marks??=[]
 const back=()=>desk(role)
 const bad=(en,zh)=>{p.errors=(p.errors||0)+1;msg(t(en,zh))}
 const live=()=>j===S.jobs&&j.partial[id]===p&&!protectedSlot
 function commit(){
  if(live()&&save())draw()
 }
 function picture(){
  if(id==='P1')return '<div class="foundBag">'+portrait('Pip',96)+window.art('caseB',107)+'</div>'
  if(id==='P2')return group([book.crossing(5,[5,3],false),book.crossing(3,[5,3],false)],'crossed')
  if(id==='P3')return book.snapshots([0,1,2])
  if(id==='A1')return mirror(true)
  if(id==='A2')return book.sign(3,j.corners)
  if(id==='A3')return book.mural(3,p.marks,false)
  if(id==='D01')return book.bear(5)
  if(id==='D02')return book.strip(1,true,true,3)
  return handover(p.seq)
 }
 function finish(){
  if(!live())return
  const first=!j.wins[id],amount=first?6:2
  if(!Number.isSafeInteger(S.money+amount)||!Number.isSafeInteger((j.wins[id]||0)+1))return msg(t('The purse is full. Spend a few Shells first.','錢包滿了。先用掉一點貝幣吧。'))
  if(!town.round(event,first,()=>{
   delete j.partial[id]
   j.wins[id]=(j.wins[id]||0)+1
   if(id==='A3')j.mural=p.marks.map(v=>v.slice())
   if(id==='A2')j.corners=p.seq.slice()
  },amount,'shift','case'))return
  sfx('got')
  function result(){
   const earned=wins(role)
   const key=first?[t('One case opens your cap.','完成一宗任務，獲得帽子。'),
    t('Two cases solved. One left for your case stamp!','完成兩宗個案，再完成一宗即可獲得個案印章。'),
    t('You have the case stamp! Open My growth for the job badge and uniform.','已獲個案印章！打開「我的成長」查看職業徽章和制服的考核條件。')][earned-1]:
    t('Practice earns Shells and growth XP.','重玩可以賺取貝幣和成長經驗。')
   const goods=first?t('Pick up one cedar and one sea glass at the workshop.','可到工房領取一塊杉木和一片海玻璃。'):''
   const reward='<div class="caseEnd">'+picture()+'<strong>'+book.message(id)+'</strong></div>'+
    book.progress(role,earned)+box('+'+amount+' '+t('Shells','貝幣')+' · '+(first?'+10':'+3')+' XP · '+t('Balance ','結餘 ')+S.money+
     sm(key+' '+goods))+
    group([B('growth',t('My growth','我的成長')),B('caps',t('Work clothes','工作服')),B('supplies',t('Workshop','工房')+' · '+workshopStock().available)])
   present('✓ '+title()[id],reward,k=>k==='growth'?careersPath.open():k==='caps'?classics():homestead('supplies'),[[t('Case folder','任務簿'),back,'primary'],[t('Done','完成'),closePanel]],result)
  }
  result()
 }
 function view(question,scene,fn){
  present(title()[id],'<p class="casePrompt"><b>'+question+'</b></p>'+scene,k=>{if(live())fn(k)},[
   [t('Pause','暫停'),()=>{if(save())back()}],
   [t('Start over','從頭開始'),()=>{if(live()){delete j.partial[id];if(save())play(id)}}]
  ],()=>play(id))
 }
 function choices(labels,correct,hintEn,hintZh,extra='',last=false){
  const list=labels.map((s,i)=>B('pick'+i,s))
  return [extra+group(list),key=>{if(key!=='pick'+correct)return bad(hintEn,hintZh)
   p.stage++
   if(last)finish();else commit()
  }]
 }
 const cells=[6,13,2],match=[11,16,3],coord=i=>'ABCDEF'[i%6]+(1+Math.floor(i/6))
 const cardinal=i=>'ABCD'[i%4]+(1+Math.floor(i/4))
 function mirror(done=false){
  return group(Array.from({length:24},(_,i)=>{
   const src=cells.indexOf(i),dest=match.indexOf(i)
   const n=src>=0?src:done||p.seq.includes(i)?dest:-1
   const shape=n<0?'·':book.pane(n)
   return done?'<span>'+shape+'</span>':B('cell'+i,shape+sm(coord(i)),i===cells[p.stage]?'now':i%6<3?'block':'',i%6<3||n>=0)
  }),'acscene acmirror'+(done?' symmetry':''))
 }
 const giftName=i=>t(['Story','Quiet seat','Cushion'][i],['故事','安靜座位','坐墊'][i])
 function handover(seq){
  if(!seq.length)return ''
  return group(seq.map((v,i)=>'<div>'+book.visitor(i)+book.gift(v)+sm('✓ '+giftName(v))+'</div>'),'handover')
 }
 function draw(){
  const n=p.stage,a=p.seq
  if(id==='P1'){
   if(!n)return view(t('Pip lost a satchel with a sail clasp and two patches. Which one is it?','小白掉了個有帆船扣和兩個補丁的書包。是哪一個？'),
    group(['A','B','C'].map((key,i)=>B('bag'+i,pic(window.art('case'+key,112))+sm(key))),'acstrip caseBags'),
    k=>{if(k==='bag1'){p.stage++;commit()}else bad('Follow the clasp first, then count the diamonds.','先看看扣子，再數數菱形。')})
   return view(t('Record both things you found on bag B.','記下書包 B 上兩個相符的線索。'),book.bagScene(a)+
    group([t('Sail','帆船'),t('Two patches','兩個補丁'),t('Anchor','船錨')].map((s,i)=>B('clue'+i,(a.includes(i)?'✓ ':'')+s,a.includes(i)?'selected':'',a.includes(i)))),
    k=>{const i=+k.slice(4)
     if(i===2)return bad('A sail is a triangle. Is there a curved hook?','帆是三角形的。你看到彎鈎嗎？')
     if(i!==0&&i!==1||a.includes(i))return
     a.push(i)
     a.length===2?finish():commit()
    })
  }
  if(id==='P2'){
   const trail=[12,...a],at=trail.at(-1),blocked=[8,10,6]
   const checkpoint=trail.includes(5)
   const board=group(Array.from({length:16},(_,v)=>B('tile'+v,book.crossing(v,trail,blocked.includes(v))+sm(cardinal(v)),
    at===v?'now':blocked.includes(v)?'block':trail.includes(v)?'walked':'',blocked.includes(v)||at===v)),'acscene streetCase')
   const hint=()=>msg(t('From here · ','由這裡出發 · ')+book.directions(trail).map(cardinal).join(' › '))
   view(checkpoint?t('Star collected. Lead the parade to the D1 flag.','已取得星星。帶巡遊隊走到 D1 的旗幟。'):
    t('Stop at the B2 star, then reach D1. Move one square at a time.','先到 B2 取星星，再到 D1。每次走一格。'),
    board+group([B('undo',t('Undo','上一步'),'',!a.length),B('route',t('Show route','示範路線'))]),k=>{
     if(k==='undo'){a.pop();return commit()}
     if(k==='route')return hint()
     const dest=+k.slice(4)
     if(Math.abs(dest%4-at%4)+Math.abs((dest>>2)-(at>>2))!==1||blocked.includes(dest)){
      if(p.errors)return hint()
      return bad('Try a neighbouring open tile. Move across or up and down.','向上、下、左、右，選相鄰又暢通的一格。')
     }
     a.push(dest)
     if(dest===3&&a.includes(5))return finish()
     commit()
     if(dest===3&&live())msg(t('Visit B2, then come back to the flag.','請先到 B2，再回到旗幟。'))
    })
   return
  }
  if(id==='P3'||id==='A3'&&a.length<3){
   const paint=id==='A3'
   const labels=paint?[t('Sky','天空'),t('Boat','船'),t('Reeds','蘆葦')]:['09:04','09:07','09:10']
   if(a.length<3)return view(paint?t('Paint the harbour from far to near.','由遠到近，逐層畫出海港。'):t('Where did the ribbon go? Sort the pictures from earliest to latest.','絲帶飛到哪裏？把相片由早到遲排好。'),
    (paint?book.mural(a.length,[],false):book.snapshots(a))+
    group([2,0,1].map(i=>B('part'+i,(paint?[icon('star',43),window.art('I02',47),book.pane(1)][i]:book.windPhoto(i))+sm(labels[i]),a.includes(i)?'selected':'',a.includes(i))),'acstrip caseLayers'),
    k=>{if(+k.slice(4)!==a.length)return bad(paint?'The sky is behind the boat. Grasses grow on the shore in front.':'Compare the minutes after nine. Look for the earliest unused photo.',
     paint?'船在天空前面，岸邊的水草最接近你。':'比較九時後的分鐘數，選還未用過、時間最早的相片。')
     a.push(a.length);commit()
    })
   // A previous version could store this state just before payment.
   if(n===2)return view(t('Return the ribbon to its owner.','把絲帶交還物主。'),book.snapshots(a)+B('return',t('Hand it back','交還物主'),'primary'),finish)
   return n?view(t('How can you help the owner?','怎樣幫助物主？'),...choices([t('Hide the ribbon','藏起絲帶'),t('Return it','交還絲帶')],1,
    'Think about the person who lost the ribbon.','想想遺失絲帶的人。',book.snapshots(a),true)):
    view(t('Where did the ribbon land?','絲帶落在哪裏？'),...choices([t('Tree','樹'),t('Sign','路牌'),t('Sea','海')],1,'Look at the last picture.','看看最後一張相片。',book.snapshots(a)))
  }
  if(id==='A1'){
   const distances=[3,2,1]
   return view(t('Find the matching pane on the right. Start at the blue seam.','由藍色中線開始數，在右邊找出相對的位置。')+' '+book.pane(n),mirror(),
    k=>{
     const v=+k.slice(4)
     if(v!==match[n])return bad((v/6|0)!==(cells[n]/6|0)?'Stay on the same row.':'Count from the seam to the right · '+distances[n],
      (v/6|0)!==(cells[n]/6|0)?'留在同一行。':'從中線向右數 '+distances[n]+' 格。')
     a.push(match[n]);p.stage++
     p.stage===3?finish():commit()
    })
  }
  if(id==='A2'){
   const sign=book.sign(n,a)
   if(n<3){
    const calls=[t('Which background is darkest at dusk?','黃昏時，哪個底色最深？'),t('Which cup stands out on the sign?','哪個杯子在招牌上最清楚？'),t('Point the way to the bakery on the right.','麵包店在右邊，請指路。')]
    const shades=[['<i class="chipColor pale"></i>'+t('Pale','淺色'),'<i class="chipColor navy"></i>'+t('Navy','深藍')],
      [window.art('cupCream',39)+' '+t('Cream','奶白'),window.art('cupNavy',39)+' '+t('Navy','深藍')],['← '+t('Left','左'),'→ '+t('Right','右')]]
    return view(calls[n],...choices(shades[n],[1,0,1][n],
     ['Compare the darker sample to the night sky.','Look for a cup much lighter than the board.','Follow the arrowhead.'][n],
     ['看看哪個色辦最像夜空。','找比招牌底色淺很多的杯子。','看看箭頭尖端指向哪一邊。'][n],sign))
   }
   return view(t('Mark two corners with stars.','選兩個角落加上星星。'),sign+group(['↖','↗','↙','↘'].map((s,i)=>B('star'+i,
    s+' '+book.pane(2)+'<small>'+t(['Top left','Top right','Bottom left','Bottom right'][i],['左上','右上','左下','右下'][i])+'</small>',a.includes(i)?'selected':'',a.includes(i))),'cornerPicks'),
    k=>{const i=+k.slice(4);if(a.includes(i))return;a.push(i);a.length===2?finish():commit()})
  }
  if(id==='A3'){
   return view(t('Pick a stamp. Mark three spots on your mural.','選擇印章，在壁畫上蓋三個圖案。')+' · '+p.marks.length+'/3',
    group(book.stamps.map((s,i)=>B('ink'+i,book.stamp(s)+sm(book.stampNames()[i]),i===n?'selected':'')),'stampRack')+
    book.mural(3,p.marks,true,B)+group([B('undo',t('Undo','上一步'),'',!p.marks.length),B('frame',t('Frame it','裝裱'),'primary',p.marks.length<3)]),
    k=>{
     if(k==='frame')return p.marks.length===3&&finish()
     if(k==='undo')p.marks.pop()
     else if(k.startsWith('ink'))p.stage=+k.slice(3)
     else{
      const cell=+k.slice(1)
      p.marks=p.marks.filter(m=>m[0]!==cell)
      if(p.marks.length===3)return msg(t('Undo a stamp before moving it.','先按上一步，便可移動印章。'))
      p.marks.push([cell,book.stamps[n]])
     }
     commit()
    })
  }
  if(id==='D01'){
   const steps=[
    [t('Teddy is here. What comes first?','小熊來了，先做甚麼？'),[t('Ask first','先問意願'),t('Start now','馬上開始')]],
    [t('“Yes, but quietly please.”','「可以，但請保持安靜。」'),[t('Music','播音樂'),t('Quiet','保持安靜')]],
    [t('“Can I see the steps?”','「我可以看步驟嗎？」'),[t('Picture cards','圖片卡'),t('Announcement','廣播')]],
    [t('Teddy holds up a stop sign.','小熊舉起暫停牌。'),[t('Carry on','照常進行'),t('Pause','先停下')]],
    [t('Before continuing…','繼續之前……'),[t('Ask again','再問一次'),t('Rush ahead','趕快完成')]]]
   if(n===5)return view(t('“Yes, I’m ready. Thank you!”','「好，我準備好了！謝謝你！」'),book.bear(n)+B('done',t('Finish','完成'),'primary'),finish)
   const [question,labels]=steps[n]
   return view(question,...choices(labels,n%2,'Follow Teddy’s wishes. Ask before you start.','尊重小熊的意願，開始前先問清楚。',book.bear(n)+sm((n+1)+'/5')))
  }
  if(id==='D02'){
   const target=[2,0,1][n],flipped=!!p.turned
   return view(t('Turn the toy strip to face right. Match the three shapes.','轉動玩具圖卡，讓箭頭向右，再配對三個圖案。')+' '+(n+1)+'/3',
    book.strip(target,flipped,true,n)+B('turn','↻ '+t('Turn','轉向'))+
    group([0,1,2].map(i=>B('scan'+i,book.strip(i))),'scanRack'),
    k=>{
     if(k==='turn'){p.turned=!flipped;return commit()}
     if(!flipped)return bad('The arrow should point right.','箭頭要向右。')
     if(k!=='scan'+target)return bad('Start at the arrow. Compare the first shape, then the next two.','從箭頭開始，先比對第一個圖案，再看其餘兩個。')
     p.turned=false;p.stage++
     p.stage===3?finish():commit()
    })
  }
  if(id==='D03'){
   const order=[2,0,1]
   const asks=[t('“A soft cushion, please.”','「我想要軟墊。」'),t('“Tell me a story!”','「說個故事吧！」'),t('“A quiet seat, please.”','「我想要個安靜的座位。」')]
   if(n===3)return view(t('Read their choices back together.','一起覆述牠們的選擇。'),handover(a)+B('read',t('All three confirmed','三項都確認了'),'primary'),finish)
   return view(t('Listen to each visitor. Choose what they need.','聽聽每位小客人的心願，挑出所需的物品。'),
    handover(a)+'<div class="toyWish">'+book.visitor(n)+'<strong>'+asks[n]+'</strong></div>'+
    group(order.map((_,i)=>B('gift'+i,book.gift(i)+sm(giftName(i)),a.includes(i)?'selected':'',a.includes(i))),'toyGifts'),
    k=>{
     if(k!=='gift'+order[n])return bad('Listen again. '+asks[n],'再聽一次。'+asks[n])
     a.push(order[n]);p.stage++;commit()
    })
  }
 }
 draw()
}
// Reuse the postcard illustrations for small controls on the live map.
const parkArt={
 title,spotNames,prizeIcon,cardNames,postcard:i=>vignette(i,false,S.rides.wheelPhoto),
 cabin:i=>art(at(60,61,1,gondola(i)),120,120),
 spot:(n,i)=>art(at(80,149,1,objectArt(n,i)),160,160),
 lamp:(s,face)=>art(at(52,56,1,lantern(s,face)),104,112),
 duck:()=>art(at(103,84,1,duckBoat()),212,145),
 button:rideButton,record:()=>data()[1]
}
Object.assign(window,{careers,parkCards,activitySummary,jobXP,jobDesk:desk,parkArt})
})();
