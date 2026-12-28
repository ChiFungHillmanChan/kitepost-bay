// The six stitches inside the stitched border are shared between a 3D sleeve,
// the walking sprites, the island fitting room and the 8 × 8 pattern desk.
// . = ink ground, w = cream. The other threads use the studio palette.
const islandThreads={
 // Sky
 A:['Dragon flame','龍焰','..2.../.422.2/.24442/440044/420024/.4444.'],
 B:['Fire feather','火羽','....22/..2202/.22002/.0102./.102../.2....'],
 C:['Corona','日環','..22../.2..2./2....2/2....2/.2..2./..22..'],
 D:['Ice crown','冰晶冠','..55../w.ww.w/w5555w/5w77w5/.5555./.wwww.'],
 E:['Forked bolt','閃電','...22./..22../.2222./..22../.22.../.2....'],
 F:['Carp flag','鯉魚旗','..00.w/.w100w/w..100/ww100w/..00.w/......'],
 // Arcade
 G:['Core battery','核心電池','..55../.5ww5./5w00w5/5w00w5/.5ww5./..55..'],
 H:['Record player','唱盤','..88../.8558./85..58/85..58/.8558./..88..'],
 I:['Race flag','賽旗','w.w.w./.w.w.w/w.w.w./.w.w.w/.0..0./.0000.'],
 J:['Visitor','小訪客','.3..3./..33../.3333./3.33.3/333333/.3..3.'],
 K:['Extra heart','愛心','..0.0./.0w000/.00000/..000./...0../......'],
 L:['Ringed planet','環星','..77../.7877./.77722/222277/.7777./..77..'],
 // Lagoon
 M:['Fin at dawn','晨鰭','....5./...55./..555./..5555/w5w5w5/666666'],
 N:['Bubble jelly','泡泡水母','..88../.8w88./88w888/555555/.8.8.8/8.8.8.'],
 O:['Turtle shell','龜甲','..22../.2332./323323/322223/.2332./..22..'],
 P:['Ink drop','墨滴','...5../..55../.5775./.57w5./.5775./..55..'],
 Q:['Snapping claw','蟹鉗','0..0../00.00./00000./.000../..01../..11..'],
 R:['Pearl shell','珍珠貝','..88../.8282./822228/8.ww.8/.8ww8./..88..'],
 // Orchard
 S:['Spotted cap','斑點菇','..00../.0ww0./w0000w/000000/..ww../..ww..'],
 T:['Honeycomb','蜂巢','..22../.2112./21..12/21..12/.2112./..22..'],
 U:['Twin leaves','雙葉','....33/33.333/33333./.433../..4.../.4444.'],
 V:['Moon wings','月翼','55..55/555555/.5225./.5225./5w55w5/55..55'],
 W:['Acorn cap','橡果帽','...3../.9999./999999/.1w11./.1111./..11..'],
 X:['Lotus pond','蓮池','..88../8.88.8/888888/.8ww8./444444/.3333.'],
 // Night parade
 Y:['Lucky lion','福獅','2.00.2/.0220./0w00w0/00ww00/.2..2./..ww..'],
 Z:['Festival light','節慶燈','..22../.0000./.0220./.0000./..22../..11..'],
 a:['Rabbit cake','玉兔月餅','..11../.1221./121121/121121/.1221./..11..'],
 b:['Peony spark','牡丹煙花','8.22.8/.5..5./2.ww.2/2.ww.2/.5..5./8.22.8'],
 c:['Folding fan','摺扇','.8888./80ww08/.0800./..82../..22../...9..'],
 d:['Drum roll','鼓聲','9....9/.9..9./..99../222222/066660/222222'],
 // Sweets
 e:['Bakery grid','麵包格','..11../.1211./121121/112112/111111/.9999.'],
 f:['Tea for two','兩杯茶','..w.w./.w.w../wwwww./91119w/99999./.www..'],
 g:['Butter curl','牛油卷','.1111./1wwww1/1w22w1/1w22w1/1wwww1/111111'],
 h:['Melon slice','西瓜片','000000/0.00.0/w0000w/3wwww3/.3333./..44..'],
 i:['Cherry swirl','櫻桃卷','...3../..00../..88../.w8ww./8ww8w8/.1111.'],
 j:['Chef’s spoon','大廚匙','....ww/...www/...ww./..w.../.1..../1.....'],
 // Icefield
 k:['Snow fox','雪狐','w....w/ww..ww/wwwwww/.5ww5./.w88w./..ww..'],
 l:['Frost flippers','冰腳印','.1..1./111111/.1111./..11../..11../......'],
 m:['Red nose','紅鼻子','1....1/11..11/.1111./.1ww1./..00../..00..'],
 n:['Slope goggles','滑雪鏡','....../.0000./05w050/055550/.00.0./......'],
 o:['Yeti paw','雪怪掌','.5..5./5.55.5/....../..55../.5ww5./.5555.'],
 p:['Carrot grin','甘筍笑臉','.wwww./w.ww.w/ww111w/wwwwww/.w..w./..ww..'],
 // Everyday
 q:['Home run','全壘打','..ww../.0ww0./w0ww0w/w0ww0w/.0ww0./..ww..'],
 r:['Silver hook','銀魚鉤','..ww../..w.w./....w./.w..w./.w..w./..ww..'],
 s:['Paint splash','小塗鴉','..0.0./.0000./00w000/00000./.00.0./.0....'],
 t:['Morning news','晨報','wwwwww/w0000w/wwwwww/w..w.w/w..w.w/wwwwww'],
 u:['Scarf fringe','圍巾穗','.0000./.wwww./.0000./.wwww./.0000./.0.0..'],
 v:['Watering can','灑水壺','....55/55.5.5/.55555/..5w55/..5555/..4444'],
 // Friends of the bay
 w:['Flight wings','飛行翼','....../w....w/ww22ww/.w22w./..ww../......'],
 x:['Bun ears','麵包耳朵','.w..w./.w..w./.w..w./.1111./1w11w1/.1111.'],
 y:['Bamboo flower','竹花','..88../.8ww8./88ww88/..33../.3333./..44..'],
 z:['Star whiskers','星鬚','2....2/22..22/.2222./.2..2./5.88.5/.5555.'],
 7:['Saddle bow','馬鞍蝴蝶結','....../88..88/888888/882288/.8558./85..58'],
 8:['Letter seal','郵件封蠟','....../wwwwww/w.ww.w/ww00ww/wwwwww/......']
}
function clothPixels(code){
 const rows=islandThreads[code][2].split('/')
 return Array.from({length:64},(_,i)=>{
  const u=i%8,v=i>>3
  if(!u||u===7||!v||v===7)return u===v||u+v===7?11:2
  const c=rows[v-1][u-1]
  return c==='w'?10:c==='.'?11:Number(c)
 })
}
function patchIcon(code,sz=65){
 const tiles=clothPixels(code)
 return '<svg width="'+sz+'" height="'+sz+'" viewBox="-1 -1 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="-.4" y="-.4" width="8.8" height="8.8" rx="1.5" fill="#7e4934"/>'+tiles.map((v,i)=>'<rect x="'+i%8+'" y="'+(i>>3)+'" width="1.02" height="1.02" fill="'+studioPalette[v]+'"/>').join('')+'</svg>'
}
