// The back door on each trail opens onto a different workshop. Job order
// follows the five outfits on its rail. Pick either finish for each part.
// Only the ten five-character design strings are saved. Zero is unfinished.
const festivalPlans=[
 ['glade','Bramble Bend','莓果樹灣','Firefly library','螢火圖書車',17.64,
  'Clover wants to read to the forest after sunset. Pack the picture books and hang a light!','小栗想在日落後說故事。放好圖畫書，再掛一盞燈吧！',
  ['Fit the wheels','裝上車輪','Cedar','香杉','Oak','橡木'],
  ['Pack a care kit','放好護理箱','Berry','莓紅','Mint','薄荷綠'],
  ['Paint the cabin','粉飾小屋','Robin red','知更鳥紅','Lake blue','湖水藍'],
  ['Open a book','揭開圖畫書','A daisy','雛菊','A kite','風箏'],
  ['Hang lanterns','掛上夜燈','Honey light','蜂蜜燈','Moon light','月光燈']],
 ['rime','Sleigh Parade','雪橇廣場','Penguin sleigh','企鵝雪橇',19.67,
  'Mallow’s smallest guest can’t skate yet. Build a sleigh with soft cushions and a shiny bell.','棉棉的小客人還不會溜冰。一起造雪橇，裝上軟墊和小鈴吧。',
  ['Mark the runners','繪上滑板花紋','Berry stripe','紅莓紋','Blue stripe','藍莓紋'],
  ['Unlock the seat','打開坐椅','Plum','梅紫','Blue ice','冰藍'],
  ['Ring the bells','裝上響鈴','Brass','黃銅','Silver','銀白'],
  ['Tuck in the chick','蓋好小企鵝','Orange scarf','橙頸巾','Pink scarf','粉紅頸巾'],
  ['Raise an ice star','豎起冰星','Daybreak','曙光','Aurora','極光']],
 ['ribbons','Drum Terrace','花鼓天台','Lion tea cart','醒獅茶車',18.73,
  'Peony needs a lion to carry tea from rooftop to rooftop. Give it a pair of dancing eyes.','丹丹需要一隻在屋頂送茶的醒獅。為牠裝上靈活的大眼睛。',
  ['Stack the steamers','疊起蒸籠','Peach buns','壽桃包','Jade buns','翡翠包'],
  ['Print a banner','印好橫額','Sun','太陽','Moon','月亮'],
  ['Fit the drums','裝上大鼓','Cinnabar','朱紅','Jade','翠綠'],
  ['Fan the lion awake','搧醒小獅子','Ruby lion','紅獅','Golden lion','金獅'],
  ['Light the lanterns','點亮燈籠','Peach','桃紅','Turquoise','湖綠']],
 ['marina','Seahorse Pier','海馬碼頭','Pearl submarine','珍珠潛艇',19.6,
  'Ripple’s band is playing below the tide. Make a tiny submarine with a bubble horn.','漣漣的樂隊在海底演出。動手造一艘會吹泡泡的潛艇。',
  ['Catch two fins','撈起一對鰭','Coral fins','珊瑚鰭','Seaweed fins','海藻鰭'],
  ['Polish the portholes','擦亮舷窗','Sunlit','陽光','Deep blue','深藍'],
  ['Set the pearl','嵌上珍珠','Blush pearl','粉紅珍珠','Milk pearl','白珍珠'],
  ['Fit the horns','接上號角','Trumpets','小號','Shell bells','螺號'],
  ['Slide in the keel','裝上龍骨','Orange','鮮橙','Aqua','水藍']],
 ['turntable','Pine Turntable','松林轉車盤','Chestnut express','栗子快車',15.89,
  'Rowan found a sleeping engine beneath the leaves. Add a whistle to wake the hills.','松松在落葉下發現熟睡的火車頭。裝個汽笛，叫醒山谷吧。',
  ['Find the luggage','找出行李','Trunks','木箱','Cases','皮箱'],
  ['Raise the signals','豎起訊號牌','Round signs','圓形牌','Diamonds','菱形牌'],
  ['Set the dial','校準指南針','Pine','松綠','Maple','楓紅'],
  ['Fill the boiler','注滿鍋爐','Blue pot','藍鍋爐','Red pot','紅鍋爐'],
  ['Fly two pennants','升起兩面旗','Honey','蜜黃','Sky','天藍']],
 ['parlour','Waffle Square','窩夫廣場','Sundae palace','新地城堡',20.1,
  'Pudding is building a castle for a picnic. Save a spot at the top for a cherry.','布丁要造一座野餐城堡。記得在最高處留個位置給車厘子。',
  ['Roll the walls','擀平餅乾牆','Gingerbread','薑餅','Shortbread','牛油曲奇'],
  ['Scoop the turrets','舀出雪糕塔','Strawberry','草莓','Pistachio','開心果'],
  ['Twirl the lollies','轉動波板糖','Plum swirl','紫梅圈','Citrus swirl','柑橘圈'],
  ['Set the picnic','鋪上野餐布','Red checks','紅格子','Blue checks','藍格子'],
  ['Top the tower','點綴塔頂','Cherry','車厘子','Cocoa heart','朱古力心']],
 ['grovework','Bamboo Pavilion','竹林涼亭','Lotus panda','蓮花熊貓',20.49,
  'Momo is practising for a kite show. Build a lotus boat with room for a little panda.','毛毛在練習放風箏。造一艘蓮花船，留個位置給小熊貓。',
  ['Tie up the kites','繫上風箏','Jade tails','翡翠尾','Red tails','紅尾'],
  ['Seat a panda','安頓熊貓','Bamboo bow','竹葉結','Peach bow','桃花結'],
  ['Open the lotus','讓蓮花盛放','Rose pink','玫瑰紅','Snow white','雪白'],
  ['Spin the tops','轉動陀螺','Coral','珊瑚紅','Teal','湖綠'],
  ['Tune the pipes','調好竹笛','Young cane','嫩竹','Golden cane','金竹']],
 ['amphitheatre','Neon Stage','霓虹舞台','Puppy sound van','小狗音樂車',17.07,
  'Orbit’s new band needs a stage on wheels. Add ears, speakers and a tiny mixing desk.','小軌的新樂隊需要流動舞台。加上耳朵、喇叭和小小調音台。',
  ['Bolt on the wheels','鎖緊車輪','Hot pink','桃紅','Ice blue','冰藍'],
  ['Add a power core','放入能量芯','Amber','琥珀','Violet','紫晶'],
  ['Check the aerials','調好天線','Two stars','雙星','Twin moons','雙月'],
  ['Wake the dog','叫醒小狗','Blue ears','藍耳朵','Red ears','紅耳朵'],
  ['Test the speakers','試試喇叭','Seafoam','薄荷綠','Sunset','晚霞紅']],
 ['starlight','Starry Harbour','星光港','Moon carriage','月亮馬車',21.68,
  'Lyra has a basket of dreams to deliver. Stitch a sail and give the moon a place to rest.','琴琴要送一籃子美夢。縫好風帆，給月亮一個休息的地方。',
  ['Stitch a sail','縫起風帆','Sky ribbon','天藍絲帶','Lilac ribbon','淡紫絲帶'],
  ['Set the moon','安放月亮','Honey moon','蜜色月亮','Pearl moon','珍珠月亮'],
  ['Focus the lens','調好鏡片','Jade lens','翠綠鏡片','Rose lens','玫瑰鏡片'],
  ['Link the stars','連起星星','Gold stars','金星','Blue stars','藍星'],
  ['Catch the wind','接住微風','Pink vanes','粉紅風車','Mint vanes','薄荷風車']],
 ['kiln','Cinder Foundry','星火鑄造所','Story dragon','故事飛龍',16.16,
  'Cinder can fly once the last page of a story turns. Give this dragon bright wings and a book.','小焰讀到故事最後一頁就會飛起來。給小龍一雙翅膀和一本書吧。',
  ['Forge the horns','打造龍角','Gold horns','金角','Silver horns','銀角'],
  ['Unfurl the wings','展開翅膀','Rose wings','紅翼','Indigo wings','藍翼'],
  ['Unroll the story','打開故事卷','Sun seal','太陽印','Moon seal','月亮印'],
  ['Hatch a dragon','孵出小龍','Jade scales','翠綠鱗片','Ruby scales','紅鱗片'],
  ['Glow like a flower','燃起火花','Sun blossoms','日光花','Moon blossoms','月光花']]
].map(([id,en,zh,float,floatZh,gate,task,goal,...jobs],index)=>{
 const d=6+index
 return {id,en,zh,float,floatZh,gate,task,goal,d,index,notes:[],jobs:jobs.map(([en,zh,a,b,c,f],i)=>({i,en,zh,options:[[a,b],[c,f]]}))}
})
for(const p of festivalPlans)trailBook[p.id]=p
function validFloats(s){
 return s==null||Array.isArray(s)&&s.length===10&&s.every(a=>typeof a==='string'&&/^[012]{5}$/.test(a))
}
const floatParts=p=>S.floats?.[p.index]||'00000'
const floatReady=p=>!floatParts(p).includes('0')
const floatCount=p=>5-(floatParts(p).match(/0/g)||[]).length
const yardAt=d=>festivalPlans[d-6]
const floatTitle=p=>t(p.float,p.floatZh)
const fairTitle=()=>t('Festival floats','節日花車')
const festivalGate=p=>({id:p.id,x:p.gate,z:7.35,front:[p.gate,8.55],yardDoor:true})
// The float sits in the back bay. Even the highest crown leaves a clear
// walkway in front of it. Display benches live along the outer rail.
function festivalStations(p){
 const benches=[
  [[8.3,10.7],[6.6,16.5],[12,21.9],[32.1,10],[31.6,19.4]],
  [[6.9,9.6],[10,16.8],[28.9,21.4],[32.6,15.4],[31.4,9.1]],
  [[8.2,9.3],[31.8,9.3],[7.7,18.6],[32.3,18.6],[12.3,22.2]],
  [[8.7,20.8],[6.9,12.7],[12,9.3],[30.5,10.9],[32.2,20.7]],
  [[9.4,9.2],[7.4,17.2],[32.6,17.2],[31,9.9],[27.4,21.9]],
  [[12.3,21.3],[8,17.5],[8.9,9.8],[31.1,9.8],[32,17.5]],
  [[6.8,15.9],[31.9,10.5],[8.1,10.5],[33.2,15.9],[28,21.5]],
  [[7.7,9.4],[7.7,20.5],[10.8,15.5],[29.2,15.5],[32.3,9.4]],
  [[8,11.5],[32,11.5],[7.4,19.1],[32.6,19.1],[12,22.2]],
  [[32,10.4],[8,10.4],[7.5,17.4],[27.8,21.5],[32.5,17.4]]
 ][p.index]
 return benches.map(([x,z],n)=>({x,z,w:2.41,d:1.52,task:n,kind:'station',id:'tool'+n,front:[x,z+1.56]}))
}
function festivalBlock(p){
 return [...festivalStations(p),{x:20,z:9.42,w:9.54,d:5.71,material:'float'}]
}
function festivalChoices(){
 return [0,1].map(i=>({id:'finish'+i,kind:'finish',x:i?24.14:15.86,z:15.27,front:[i?24.14:15.86,15.27],choice:i}))
}
const paradePoint=()=>({id:'festival',kind:'festival',x:20,z:12.17,front:[20,13.91]})

