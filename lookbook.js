// A shelf is a matching scene and six outfits. Codes are permanent and
// case-sensitive. A code still occupies one character in each of five slots.
const lookShelves=[
 ['bay','Bay favourites','海灣精選'],
 ['legends','Sky legends','雲上傳說'],
 ['arcade','Neon arcade','霓虹遊樂場'],
 ['reef','Coral reef','珊瑚礁'],
 ['grove','Hidden garden','秘密花園'],
 ['festival','Lantern night','花燈之夜'],
 ['cafe','Tea time','茶餐廳'],
 ['summit','Snow peak','雪山之巔'],
 ['street','Everyday','日常街景'],
 ['mashup','Crossovers','聯乘特集']
]
const lookRanks=[
 ['Everyday','日常'],['Rare','稀有'],['Epic','史詩'],['Legendary','傳說'],['Crossover','聯乘']
]
const lookParts={
 cape:['cape','斗篷'],armor:['armour','鎧甲'],parka:['parka','防寒衣'],vest:['vest','背心'],
 apron:['apron','圍裙'],robe:['robe','長袍'],jacket:['jacket','外套'],stripe:['jersey','球衣'],bow:['blouse','蝴蝶結上衣'],
 wings:['wings','飛翼'],rocket:['jetpack','噴射背包'],fins:['fin pack','魚鰭背包'],petals:['blooms','花朵背包'],
 drum:['drum','鼓袋'],picnic:['basket','提籃'],roll:['hiking pack','登山包'],satchel:['satchel','書包'],kite:['kite','風箏背包'],
 pleat:['skirt','百褶裙'],shorts:['shorts','短褲'],pants:['trousers','長褲'],puffs:['bloomers','燈籠褲'],
 boots:['boots','靴'],runners:['trainers','運動鞋'],flats:['flats','便鞋'],high:['high-tops','高筒鞋'],hat:['hat','帽']
}
const lookSets=[]
function addShelf(page,rows){
 for(const [id,key,en,zh,rank,swatches,parts,credit] of rows){
  const [base,dark,trim,accent,pants,boot,bag]=swatches.split(' ').map(c=>'#'+c)
  const [cut,hem,shoe,pack]=parts.split(' ')
  const items=['hat',cut,hem,shoe,pack].map(k=>[en+' '+lookParts[k][0],zh+lookParts[k][1]])
  lookSets.push({id,key,name:[en,zh],theme:lookShelves[page][0],rank,credit,
    base,dark,trim,accent,pants,boot,bag,cut,hem,shoe,pack,items,cost:[0,0,0,0,0]})
 }
}
// hat & coat / shade / bright trim / secondary detail / legs / shoes / bag
addShelf(1,[
 ['A','dragon','Jade dragon','碧玉龍',3,'12bc95 11495c ffce52 ff5739 214463 168f82 16b396','armor pants high wings'],
 ['B','phoenix','Sun phoenix','朝陽鳳凰',3,'fa4435 941d47 ffd14d ff9322 de2855 a32745 ff651e','cape pleat boots wings'],
 ['C','eclipse','Solar eclipse','日蝕使者',3,'39275d 1a1939 ffc753 ea489d 251f43 493468 251936','robe pants high drum'],
 ['D','glacier','Ice empress','冰雪女皇',3,'87e4ff 3757b4 f8ffff a590ff 6b8ef1 417ad1 6e91f7','cape pleat flats petals'],
 ['E','thunder','Storm chaser','追雷者',3,'5950ac 272458 fff250 67efff 273457 3e3a7b 5450a6','armor shorts boots rocket'],
 ['F','koi','Koi prince','錦鯉王子',3,'ff742a b62b25 fff5d2 ffb929 224674 f04432 f9701f','robe puffs flats fins']
])
addShelf(2,[
 ['G','mech','Titan zero','零號機甲',3,'e1f1fa 1b3550 20edfa f14543 1e3351 e94443 4270b9','armor pants high rocket'],
 ['H','stereo','Disco kitty','電音貓',2,'fd58ab 412357 65ffea a18bff 5b3988 ec3f94 4b3077','jacket pleat runners drum'],
 ['I','racer','Turbo dash','極速車手',2,'fb3935 272746 fff6db ffbe2e 30263c ea293d b52736','stripe pants high roll'],
 ['J','signal','Little alien','小外星人',2,'97e952 284e58 e3ff94 ed65dd 5b3c83 8353a4 6fc848','vest puffs boots rocket'],
 ['K','pixel','Pixel pop','像素精靈',2,'39def6 202555 ffeb57 ff4399 384692 243476 3da0ce','stripe shorts runners satchel'],
 ['L','orbit','Ring runner','星環旅人',2,'7764df 2d285c fdb553 86f6ed 4d4491 f09b40 473885','parka pants high rocket']
])
addShelf(3,[
 ['M','shark','Reef shark','珊瑚鯊',2,'398bcb 213d75 f6faff ff5356 27447c 467fbd 318ebd','jacket shorts high fins'],
 ['N','jelly','Jelly queen','水母公主',2,'f98cc2 993da9 fff2ac b5faff 8f73e9 d351c1 ef7abb','cape pleat flats petals'],
 ['O','turtle','Sea turtle','小海龜',1,'54c96f 136350 ffee9c ef9a26 226f58 249668 44aa52','vest shorts flats drum'],
 ['P','octo','Inky octopus','墨汁八爪魚',1,'bd58cd 53268a ffb7da 63e3dc 77399e 893fb0 bb66dc','bow puffs boots fins'],
 ['Q','crab','Red claw','赤鉗蟹',1,'ff5539 982737 fff5b8 fe9922 296681 d6382d fc492f','armor shorts runners picnic'],
 ['R','diver','Pearl diver','採珠員',2,'e7a640 59394b ffed9d 45f4ed 176582 a46634 255a7c','parka pants boots roll']
])
addShelf(4,[
 ['S','mushroom','Toadstool','小蘑菇',1,'eb3c49 932340 fff7d5 ffb162 a45833 dd5433 b77438','apron puffs flats picnic'],
 ['T','bee','Honey bee','蜂蜜小子',1,'ffca23 493042 fffae1 f18122 453248 583344 f6ab24','stripe shorts boots wings'],
 ['U','sprout','Pea shoot','小豆苗',1,'92d943 24685b fff5a8 28b675 307456 e29746 61aa3f','vest puffs runners roll'],
 ['V','moth','Moon moth','月光蛾',3,'65e1bc 314779 fffea2 ec69a9 377b97 26a99e 69dbb2','cape pants high wings'],
 ['W','acorn','Acorn scout','橡果童軍',1,'bc6733 66383a ffd57b e5422f 5d7745 84432d bc7441','jacket shorts boots satchel'],
 ['X','lotus','Pink lotus','粉荷仙子',2,'ff92ad ae3057 fff1ac 65c49a 3e977e e55f87 f785a3','robe pleat flats petals']
])
addShelf(5,[
 ['Y','lion','Lion dance','醒獅',3,'ea342c 912139 ffd43d fffad5 b72831 e33325 ce2935','robe puffs high drum'],
 ['Z','lantern','Lucky lantern','福氣燈籠',2,'fc5534 ae1b42 ffda59 ff9523 512c64 bc2244 ec392a','robe pants flats kite'],
 ['a','mooncake','Mooncake','月餅寶寶',1,'e79b32 8c4224 fff1a1 c45531 993a31 994030 d58832','bow puffs flats picnic'],
 ['b','firework','Sky spark','煙花精靈',2,'453695 241e4d ffe547 ff55a5 5637a5 dd4c9c 322d74','cape shorts high rocket'],
 ['c','fan','Fan dancer','彩扇舞者',2,'e04584 772664 ffea99 60dcc1 643b8d c02c66 e84a84','robe pleat flats petals'],
 ['d','drum','Drum captain','鼓隊隊長',1,'287fbf 19417b ffe675 ff4e37 263358 cf3139 e03d34','jacket pants high drum']
])
addShelf(6,[
 ['e','bun','Pineapple bun','菠蘿包',1,'f7ae3d ab5925 fff2b2 e87721 397d7b d17a29 f29824','apron shorts runners picnic'],
 ['f','tea','Milk tea','香滑奶茶',1,'f9eccd 754438 fc9941 33afaa 27656f a55332 d4965b','bow pants flats satchel'],
 ['g','toast','Butter toast','牛油多士',1,'ffe6a2 9f4f31 ffffed ffa92e a35638 cb7634 e89d4b','vest shorts flats picnic'],
 ['h','melon','Watermelon','冰凍西瓜',1,'fc4867 196856 a1ef67 452f3d 238258 f73e60 fa4262','stripe puffs runners drum'],
 ['i','sundae','Berry sundae','莓果新地',2,'ff9cd3 944562 fff5ca f33057 79cbaa ee6199 ffadcb','bow pleat flats petals'],
 ['j','chef','Head chef','大廚',0,'fffcdf 293d5d eb4436 ffbd48 34465e 252d46 dd8a3e','apron pants boots roll']
])
addShelf(7,[
 ['k','fox','Arctic fox','雪狐',2,'f5fbff 3d5998 6cdcef ff8fa2 5069a7 68b7d2 4b79ae','parka pleat boots roll'],
 ['l','penguin','Penguin','小企鵝',1,'283b62 142440 fffff1 ff9d28 2a3959 f9981f 254678','bow puffs flats fins'],
 ['m','elk','Reindeer','馴鹿',1,'ba6734 623235 ffebba f53b3b 23856c 88432e c73832','parka pants boots picnic'],
 ['n','ski','Slope star','滑雪健將',1,'f04e38 282e60 ffdf4f 43dfeb 263c7a e04441 254e97','jacket pants high roll'],
 ['o','yeti','Snow beast','小雪怪',2,'a2e7fa 255693 fff9ff 797cf6 5074bb 6798d7 5295d2','armor puffs boots rocket'],
 ['p','snowman','Snow buddy','小雪人',1,'effaff 174872 ed382c fda928 397da8 b12b47 23588f','parka shorts boots satchel']
])
addShelf(8,[
 ['q','varsity','Home team','主場球隊',0,'2167be 1e3561 fffff3 e83633 284376 e3433c 2852ac','jacket shorts high satchel'],
 ['r','bucket','Pier fishing','碼頭釣手',0,'dd9945 644033 fff3bf 418774 3b695b 945333 468773','vest shorts runners picnic'],
 ['s','painter','Art class','美術課',0,'326b99 27355e fff2cf f16855 724e49 d45b38 cc8744','apron pants flats satchel'],
 ['t','baker','Paper round','送報員',0,'a47356 573735 fce8bf e6a247 604538 673925 b97840','vest pants flats roll'],
 ['u','knit','Sunday walk','週日散步',0,'ed815d 8d3540 fff0c7 e2b555 346282 b05037 cd823f','stripe pants runners satchel'],
 ['v','straw','Garden club','園藝社',0,'f0c566 94592b 3d9273 ec5154 426f69 298369 c9883b','apron pleat boots picnic']
])
addShelf(9,[
 ['w','gull','Captain Dot','點點機長',4,'fff9df 29496d ffaa26 f25630 315b93 dd5735 70c6f7','jacket shorts high wings',['Dot × Sky patrol','點點 × 飛行小隊']],
 ['x','puff','Bunny baker','小兔烘焙師',4,'fff2de 913953 fd7996 e7a144 4d86bc ef5274 e29b4d','apron puffs flats picnic',['Pip × Fig’s bakery','小白 × 阿果麵包店']],
 ['y','blossom','Panda bloom','花影熊貓',4,'fff6d7 27283a ff80b3 39c299 3b8469 29263c f86a99','bow pleat flats petals',['Kai × Blossom Grove','阿啟 × 花影林']],
 ['z','nova','Star cat','星願貓',4,'583fab 282145 ffd647 5df1eb 31265c 8161c8 52439b','cape pants boots wings',['Nova × Moon keeper','小星 × 守月人']],
 ['7','carousel','Dream pony','夢幻小馬',4,'ffa9d9 7649a5 fff092 5fefde 7e6ce0 f06aa4 9d76dd','robe pleat high drum',['Carousel × Pearl parade','旋轉木馬 × 珍珠巡遊']],
 ['8','post','Air mail','飛天郵差',4,'e7423c 243668 ffe353 faf4dc 304e8c e94a34 307ac7','stripe shorts runners kite',['Post office × Kite festival','郵局 × 風箏節']]
])
