// The ten guest rails use five permanent numbers per island. The first
// three follow the left, centre and right doors. The final two are inspired
// by a resident and the field. These numbers never occupy legacy look codes.
// Each entry carries an original six-stitch sleeve crest, colourway,
// silhouette and working prop, independently interchangeable in the studio.
const islandRoles=[
 // Firefly Forest
 ['pecker','Woodpecker joiner','啄木鳥木匠','Toy mallet','小木槌','cb5835 53323a fbc83c f6e9be 286075 b04e2d c58b46','vest pants boots roll','..00../.00.../..20../...29./....9./......'],
 ['medic','Forest medic','森林護理員','Care case','護理箱','f6fcfd 146c73 ef4156 3ebca0 3db697 ed6a6b f78978','jacket pants runners satchel','..00../..00../000000/000000/..00../..00..'],
 ['palette','River painter','溪邊畫家','Paintbrush','畫筆','4663cc 3b2c65 fcc333 fc7b64 283a6b f3af3e 3b8871','apron shorts runners kite','..88../.8008./.0w08./.0w0../..9.../.9....'],
 ['reader','Clover’s reader','小栗的伴讀','Picture book','圖畫書','f6a744 704030 fff8c8 449460 358869 c66541 f08d4c','bow pleat flats picnic','....../ww..ww/w3ww3w/w4ww4w/ww22ww/..ww..'],
 ['glow','Firefly ranger','螢火巡林員','Glow lamp','螢光燈','184f59 222d56 f4f85a 76e9b7 43536b ede754 16b297','parka shorts high wings','.4444./.4..4./.4224./.42w4./.4224./.4444.'],
 // Bluebell Icefield
 ['toboggan','Penguin racer','企鵝雪橇手','Finish flag','終點旗','274a6b 172445 fd6544 7eeeff 2b8ab7 f8623f 208aaa','parka pants high roll','w.w.w./.w.w.w/w.w.w./.w.w.w/w...../w.....'],
 ['concierge','Hotel page','酒店小管家','Room key','房間鎖匙','623fac 392249 ffce57 e74d73 2d2250 703b85 ad5676','jacket pants boots satchel','...22./..2..2/..2..2/.2.22./22..../.2....'],
 ['chimes','Bell ringer','敲鐘人','Handbell','手搖鈴','549ee7 263c93 ffdf54 f8ffff 7366dc 408ce4 58d3da','cape pleat boots drum','..22../.2112./.21w2./.2112./222222/..ww..'],
 ['dreamer','Mallow’s sleepover','棉棉晚安會','Star pillow','星星枕頭','8c83d6 595392 fff9d9 eb909e 719bd8 fffaf4 7285af','parka puffs flats roll','..2.../..22../222222/.2222./.2..2./......'],
 ['aurora','Aurora hare','極光雪兔','Ice wand','冰晶棒','5fddd4 33458c f9ffff e688d1 4472ca 9262cb 5be0d6','robe pleat high wings','5.ww.5/.5ww5./..55../ww55ww/.5ww5./5.ww.5'],
 // Lantern Quay
 ['steam','Bun chef','點心師傅','Bamboo steamer','竹蒸籠','fff9de 95353d ec5246 3da67d e55b48 3d907e ea8b2b','apron pants flats picnic','..w.../.www../wwwwww/w..w.w/.wwww./.1111.'],
 ['reporter','Evening reporter','晚報小記者','First edition','晚報頭版','db9a59 683145 ffe9ac 357873 355171 953e31 875645','vest shorts high satchel','wwwwww/w00www/w00www/w....w/wwwwww/......'],
 ['drum','Lion drummer','醒獅鼓手','Festival drum','花鼓','e5363d 722141 ffcd31 fff3bb 20605b ec4439 ff9a2c','armor puffs high drum','1....1/.1..1./222222/0w00w0/000000/222222'],
 ['opera','Peony on stage','丹丹小花旦','Silk fan','彩扇','f36290 791956 ffe367 40d7c0 9e397b f65c86 f7acc1','robe pleat flats petals','..88../880088/800008/.8008./..44../..44..'],
 ['swallow','Swallow usher','燕子引路員','Paper lantern','紙燈籠','267782 2e224c ff8743 fffcb7 33265b 1b535d da4945','cape pants boots wings','5....5/55..55/.5ww5./..55../.5..5./......'],
 // Pearl Lagoon
 ['clownfish','Anemone keeper','海葵保育員','Dip net','手抄網','ff712e 853748 fffdf4 4fe5ef 217093 ff9741 06afa5','stripe shorts runners fins','....../.111.w/10w1ww/11w1ww/.111.w/......'],
 ['snorkel','Reef photographer','海底攝影師','Dive camera','潛水相機','179db2 1c3957 ffc148 ff6c73 1b4f72 23a9c6 208999','jacket pants boots roll','..55../555555/5.ww.5/5.ww.5/555555/......'],
 ['pearl','Pearl merchant','珍珠商人','Seashell purse','貝殼小袋','f7c1c4 7c336f ffdf69 97ebdd bf62ae cb5fa6 b884ef','bow pleat flats petals','..ww../.w55w./w5555w/w5555w/.w55w./..ww..'],
 ['gills','Ripple’s band','漣漣樂隊','Bubble horn','泡泡號','eb709c 9f3866 ffffaa 51d1cc 6e49b6 3cbae2 e55c92','stripe puffs high drum','...55./..5..5/..5..5/...55./.ww.../ww....'],
 ['ray','Manta surfer','魔鬼魚浪手','Surfboard','滑浪板','5665ad 32326c 80f4fa f67d78 1b5376 4a70ad 8b88ee','vest shorts flats fins','..66../.6556./655556/..66../..6.../...6..'],
 // Maple Junction
 ['sleuth','Luggage detective','尋物小偵探','Magnifier','放大鏡','bc8848 493046 ffe481 dd6844 5a4459 804834 994d3b','cape pants boots satchel','..222./.2w552/.25552/.25552/.9222./9.....'],
 ['engine','Mountain conductor','登山列車長','Signal paddle','訊號牌','224879 29213b f9c033 f04834 253859 372a52 2b6393','jacket pants high roll','.2222./.6ww6./.6556./.6666./.2002./.6..6.'],
 ['camp','Trail scout','山徑童軍','Compass','指南針','659157 344436 fbe4ac f6833e c57349 7d5331 f99234','vest shorts boots roll','..44../.4334./433334/..44../.4444./..99..'],
 ['squirrel','Rowan’s hike','松松去遠足','Flask','保溫瓶','ce613d 70382b fff6d7 f4af46 574e61 9d5835 b26938','jacket puffs boots picnic','..9.../.9999./999999/.1111./.1111./..11..'],
 ['maple','Maple dancer','紅葉舞者','Windsock','風向袋','fa7138 8c2139 ffe225 dd4348 c74d37 a23838 f69738','robe pleat flats petals','..0.../.000.0/000000/.0000./..0.../.9....'],
 // Sugar Loaf
 ['cookie','Cookie maker','曲奇小師傅','Rolling pin','擀麵棍','d88644 663028 fffadc f04869 904333 da6239 78443c','apron pants flats picnic','..11../.19.1./111191/191111/.1191./..11..'],
 ['soda','Soda maker','新地汽水師','Ice cream float','雪糕汽水','5fd5ca 116978 fffbe2 ff656f 178082 e94d55 089da3','stripe shorts runners drum','...0../.wwww./..88../.5555./..55../..55..'],
 ['sugar','Sugar spinner','糖藝師','Swirl pop','彩虹波板糖','ee5b8c 8c386f fff5d6 57d7ee 5e4aab f04f88 f2a9be','bow pleat boots petals','.8888./8www88/88ww88/.8888./..ww../..ww..'],
 ['honey','Pudding’s picnic','布丁的野餐','Picnic basket','野餐籃','ffc33b 603337 fff5ac c0853f 604157 f19822 e7842e','vest puffs high wings','..99../.9..9./9....9/111111/.2929./.9999.'],
 ['cocoa','Cocoa rabbit','可可兔','Heart truffle','心形軟心朱古力','92462e 512638 f5818b fff3d1 e6987f 9b4637 c76872','parka pleat flats satchel','.88.88/888888/899998/.8998./..88../......'],
 // Bamboo Springs
 ['whirl','Kite apprentice','風箏小徒弟','Kite reel','風箏線轆','da493b 5f2242 ffdf5b 89d7ba 1b6854 d13f26 25986a','robe pants high kite','..0.../.000../22222./.444../..4.../...2..'],
 ['cub','Panda carer','熊貓保姆','Panda plush','熊貓布偶','9bda9c 145645 fffff3 30856a 257061 285258 6abe7f','apron pants flats picnic','.w..w./wwwwww/w.ww.w/ww..ww/.wwww./..44..'],
 ['lotus','Lotus gardener','荷塘園丁','Watering can','水壺','47ba65 156373 fa7f9d fde67e 258776 ed6861 a3d64e','parka shorts boots roll','.8..8./.8888./88ww88/.8888./444444/.4444.'],
 ['tumbler','Red panda acrobat','小熊貓雜技員','Spinning top','陀螺','e55b2c 422340 ffe9ba 167e78 4b2539 d3442d 249c8e','armor puffs runners drum','..22../....../000000/.1111./..22../..99..'],
 ['crane','Crane flautist','白鶴笛手','Bamboo flute','竹笛','fcfcf2 26305a db4031 efb725 41536b ce513c d76b53','robe pleat flats wings','.....2/....1./...2../..1.../.2..../1.....'],
 // Neon Marina
 ['wire','Motor mechanic','電機修理員','Spanner','士巴拿','fba226 34335c 5fedee ff673d 2c365c f27142 228fb2','vest pants boots roll','...5.5/...555/...55./..5.../.5..../55....'],
 ['aegis','Pulse guardian','脈衝衛士','Power shield','光能盾','675cda 251b51 54fcee ff637f 392874 5938cc 424075','armor pants high wings','..55../556655/566665/556655/.5555./..55..'],
 ['radar','Radar cadet','雷達學員','Pocket radio','無線對講機','02b7cd 103256 ffe961 f26893 283770 e33e93 225583','jacket shorts high rocket','..55../.5..../5.55../5.5.2./5..22./.55...'],
 ['rover','Orbit’s pit crew','小軌維修隊','Rover remote','遙控器','3e59a8 24193d ff7641 27ebef 353260 fd762e ed453b','stripe pants runners drum','..5.../.5555./555555/52..85/55..55/......'],
 ['chord','Neon busker','霓虹樂手','Tiny guitar','小結他','e73ab0 2d154d 48f8ea f7ef50 412163 d126b5 b326a7','jacket pleat high satchel','....22/....2./..82../.88w../888.../.88...'],
 // Mooncloud Isles
 ['seam','Sky tailor','雲裳裁縫','Thread spool','線軸','bd82ed 483276 fee6ee 59dbf3 8e54bf bd6ba6 d86ece','apron pleat flats petals','wwwwww/.7777./.7877./.7787./.7777./wwwwww'],
 ['princess','Moon rabbit','月宮雪兔','Moon pendant','月亮吊墜','f4f9ff 3b408a ffbd40 648bed 5f8af0 e79c32 647dde','robe pleat flats kite','...22./..22../.22.../.22.../..22.2/...22.'],
 ['aviator','Airship mate','飛船大副','Spyglass','單筒望遠鏡','3761af 31285c f8c470 99daff 522f57 7c3c3a c7793c','jacket pants boots rocket','...222/..29.2/.21922/22922./1992../.11...'],
 ['owl','Lyra’s astronomer','琴琴觀星團','Celestial globe','星象儀','6d54b3 2d215d ffe373 e2beff 372558 713acc bb64bf','cape puffs boots drum','..22../.2772./222222/..772./..22../.2222.'],
 ['wool','Cloud shepherd','雲朵牧羊人','Pinwheel','小風車','a8d8ff 525896 fffde7 fa86bb 829de2 556cbd 70aefc','parka shorts high roll','.66.5./..6.55/..ww../..ww../88.7../.8.77.'],
 // Ember Citadel
 ['smith','Dragon smith','鍛龍師','Forge hammer','鍛造錘','c84d34 343046 ffc447 fe9857 443855 903534 732842','apron pants boots roll','....11/..2111/.2221./.922../9...../......'],
 ['knight','Beacon knight','烽火騎士','Flame standard','火焰戰旗','dd4656 44213c ffe28c 88cfe9 303453 b23530 c84951','armor pants high wings','..0.../.00.0./.01000/012210/.1221./..11..'],
 ['wizard','Spell archivist','咒語典藏員','Spell scroll','咒語卷軸','704da4 241942 fcd84d 75eee7 37204f 6830ab 3c3b7a','robe pants boots satchel','.2222./.2ww2./..77../..77../.2ww2./.2222.'],
 ['pup','Cinder’s hatchling','小焰的龍寶寶','Speckled egg','斑點龍蛋','34aa91 155064 ffe071 eb6647 1c827d e88b3e 36b29a','parka puffs high fins','..ww../.w22w./.wwww./ww44ww/w44www/.wwww.'],
 ['flame','Fire blossom','焰火之花','Spark flower','火花杖','ff7932 8f204b ffe374 ff4c43 db3a5e f7be44 e04423','cape pleat flats petals','1.00.1/.0ww0./00ww00/.0220./..1.../..1...']
].map(([key,en,zh,tool,toolZh,colors,kinds,mark],i)=>{
 const code=String(i+1).padStart(2,'0')
 const [base,dark,trim,accent,pants,boot,bag]=colors.split(' ').map(c=>'#'+c)
 const [cut,hem,shoe,pack]=kinds.split(' ')
 const badge=Array.from(mark.replaceAll('/',''),c=>c==='.'?11:c==='w'?10:Number(c))
 const crest=Array.from({length:64},(_,j)=>{
  const x=j%8,y=j>>3
  if(!x||!y||x===7||y===7)return (x===y||x+y===7)?11:2
  return badge[x-1+(y-1)*6]
 })
 return {id:'!'+code,code,key,en,zh,name:[en,zh],tool,toolZh,d:6+Math.floor(i/5),theme:'roles',i,mark,crest,
  base,dark,trim,accent,pants,boot,bag,cut,hem,shoe,pack}
})
const rolePieces=Object.fromEntries(islandRoles.map(a=>[a.code,a]))
const roleOutfits=d=>islandRoles.filter(q=>q.d===d)
const attireCode=set=>set.code.repeat(6)
const roleParts=code=>code.match(/../g).map(k=>rolePieces[k]||null)
const validAttire=code=>typeof code==='string'&&/^\d{12}$/.test(code)&&roleParts(code).every((x,i)=>x||i===5&&code.endsWith('00'))
function roleStyle(base,code){
 const parts=roleParts(code),items=parts.slice(0,5),[hat,top,legs]=items
 const avatar={...base.avatar,hatStyle:0,hat:hat.base,pants:legs.pants}
 delete avatar.costume
 const look={...base,avatar,items,jacket:top.base,wear:null,propSet:parts[5]}
 delete look.little;delete look.courier;delete look.baseSuit;delete look.wearPatch
 return look
}
