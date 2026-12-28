// Each actual prop has a verb. The hat and coat never decide the action.
// Motions share a wind-up and a relaxed ending. Torso, gaze and the empty
// hand follow the working hand a little later. All coordinates are local.
const propActs=[
 ['Tap the mallet','敲敲木槌','chip','#ffb84b'],
 ['Offer a plaster','送上膠布','plus','#fd5966'],
 ['Paint the air','畫出彩虹','splash','#39ceef'],
 ['Turn a page','翻頁說故事','page','#80d553'],
 ['Call fireflies','呼喚螢火蟲','glow','#fff248'],
 ['Wave the flag','揮動方格旗','flag','#fffec4'],
 ['Turn the key','轉動鎖匙','key','#ffc641'],
 ['Ring the bell','搖響鈴鐺','note','#fabc23'],
 ['Hug the pillow','抱抱星枕','moon','#b6aaff'],
 ['Spin a snowflake','轉動雪花','snow','#65e8ff'],
 ['Share a bun','分一個包','steam','#ffe6dc'],
 ['Show the news','展示今日晚報','page','#ffe08e'],
 ['Tap the drum','敲敲小鼓','note','#ff7c5b'],
 ['Flutter the fan','輕搖絲扇','petal','#ff81be'],
 ['Light a lantern','點起紙燈籠','glow','#ff8852'],
 ['Scoop a minnow','撈起小魚','fish','#ff8d4b'],
 ['Snap a picture','按下快門','flash','#fefc89'],
 ['Find a pearl','找到珍珠','pearl','#fff8e7'],
 ['Blow bubbles','吹泡泡','bubble','#32e9ee'],
 ['Ride a wave','踏浪','splash','#6bdadd'],
 ['Look for clues','追查線索','eye','#eeb775'],
 ['Send a signal','發出信號','flag','#f58041'],
 ['Find north','尋找北方','needle','#f26444'],
 ['Pour hot tea','倒杯熱茶','steam','#ffee9f'],
 ['Catch the breeze','迎風飄揚','leaf','#e69832'],
 ['Roll the dough','擀麵團','chip','#fff1c4'],
 ['Toast a friend','和朋友碰杯','bubble','#ff92cd'],
 ['Twirl the swirl','旋轉波板糖','swirl','#fab9d1'],
 ['Lay a picnic','準備野餐','leaf','#91eb7c'],
 ['Give a heart','送上心意','heart','#ff4868'],
 ['Let out the line','放風箏線','kite','#f7c446'],
 ['Cuddle the panda','攬住小熊貓','heart','#ff789b'],
 ['Water the flowers','澆花','drop','#56d4ff'],
 ['Spin the top','轉陀螺','swirl','#fa9b40'],
 ['Play the flute','吹奏竹笛','note','#51e7a6'],
 ['Tighten a bolt','扭緊螺栓','nut','#51e0ee'],
 ['Raise a shield','舉起護盾','bolt','#98fcff'],
 ['Tune the radio','調校收音機','wave','#ffc948'],
 ['Call the rover','呼喚探測車','wave','#fd94da'],
 ['Strum the guitar','撥動琴弦','note','#f99aff'],
 ['Sew a star','縫一顆星','spark','#ffe876'],
 ['Catch moonlight','收集月光','moon','#ffe88b'],
 ['Watch the stars','觀星','eye','#7cfaff'],
 ['Turn the sky','轉動星空','spark','#ffad67'],
 ['Make a little wind','轉動小風車','petal','#a3e96d'],
 ['Strike the anvil','敲擊鐵砧','spark','#ff9041'],
 ['Fly the standard','揚起戰旗','flame','#ff9049'],
 ['Cast a spell','施展魔法','bolt','#cd9fff'],
 ['Rock the egg','輕搖龍蛋','heart','#81ed9a'],
 ['Open the flower','花火綻放','flame','#ffe032']
].map(([en,zh,form,dye],i)=>({en,zh,form,dye,i}))
function propMotion(set,age){
 if(!set||age<0||age>=2.53)return null
 const i=set.i
 const edge=(a,b)=>gestureEase(age,a,b)
 const f=edge(.02,.338)-edge(1.982,2.466)
 const lift=edge(.18,.561)-edge(1.886,2.321)
 const trail=edge(.36,.589)-edge(2.069,2.512)
 const wave=Math.sin((age-.233)*4.67),swing=Math.sin((age-.355)*7.12)
 const tick=Math.sin((age-.316)*12.2),roll=Math.cos((age-.39)*8.6)
 const knock=Math.pow(.5+.5*Math.cos((age-.687)*8.813),3)
 const shake=Math.sin((age-.321)*15.708)
 const reach=edge(.08,.42)-edge(1.81,2.271)
 // a = working shoulder, b = free shoulder, turn = wrist roll,
 // close = bring both elbows forward, tilt = the separate moving joint.
 let a=.61,b=.19,turn=0,close=0,tilt=0,dip=.065,lean=.02,side=.055
 let grin=.27,eyes=0,voice=0,nod=.022,head=-.29,step=0,toss=0,twist=0
 const wind=(spin=1)=>spin*Math.PI*2*gestureEase(age,.22,2.217)
 switch(i){
  case 0:a=.87-.72*knock;b=.16+.16*knock;turn=.49-.94*knock;dip=.31*knock;nod=.175*knock;break
  case 1:a=.38+.36*reach;turn=.131*wave;b=.44;close=.32;grin=.96;side=.136;break
  case 2:a=.57+.25*wave;turn=-.67*swing;lean=.062*roll;side=-.098*swing;b=.28;head=-.4;break
  case 3:a=.51;close=.79;nod=.18+.076*wave;head=-.22;voice=.52+.46*tick;b=.21+.24*knock;tilt=.42*swing;break
  case 4:a=.93+.148*wave;b=.32+.29*swing;turn=.144*wave;head=-.48;voice=.55;side=-.08;nod=-.071;break
  case 5:a=.991+.211*wave;turn=.61*swing;b=.55+.24*wave;step=.67;grin=1;break
  case 6:a=.465;turn=.97*wave;close=.25;twist=.327*swing;dip=.188*knock;nod=.093*knock;break
  case 7:a=.683+.071*shake;turn=.381*shake;tilt=-.59*tick;b=.281+.131*swing;grin=.91;side=.086*wave;break
  case 8:a=.244;close=.986;b=.23;nod=.155;side=.214+.06*wave;eyes=.99;dip=.21;lean=.156;head=-.1;break
  case 9:a=.94+.207*swing;turn=.331*wave;tilt=wind(1);b=.695;side=.118*swing;voice=.73;break
  case 10:a=.38;close=.54;lean=.154;nod=.185*roll;b=.21+.247*roll;grin=.931;dip=.21;break
  case 11:a=.901;turn=.132*tick;close=.16;head=.165*wave;voice=.49+.48*tick;b=.568;break
  case 12:a=.38+.086*tick;close=.639;b=.39+.32*tick;tilt=.55*shake;dip=.24*knock;side=.117*wave;step=.39;grin=.811;break
  case 13:a=.642+.11*wave;turn=.469*tick;twist=.439*tick;side=.149;eyes=.68;nod=.131;break
  case 14:a=.99;turn=.22*wave;lean=-.12;side=.155*wave;head=-.374;voice=.45;step=.34;b=.491;break
  case 15:a=.44+.47*wave;turn=-.69+.327*swing;dip=.39*(1-wave);lean=.224*(1-wave);b=.477;nod=.13;break
  case 16:a=.797;close=.798;b=.684;dip=.17*knock;head=-.231;tilt=knock;eyes=.87*knock;nod=.115*knock;break
  case 17:a=.51+.269*swing;close=.25;b=.69;side=.176;voice=.712;turn=.202*wave;break
  case 18:a=.77;close=.63;turn=.823;voice=.67+.32*roll;b=.261;lean=-.07;head=-.47;break
  case 19:a=.59+.22*swing;b=.781+.28*wave;side=.23*wave;step=.91;turn=.41*wave;dip=.346*(1+wave);grin=1;break
  case 20:a=.807;close=.511;turn=.224*wave;head=-.317+.261*wave;eyes=.33;lean=.201;dip=.32;b=.161;break
  case 21:a=.872+.218*roll;turn=.32;tilt=.99*Math.PI*edge(.61,.916);b=.857;nod=.17*knock;step=.42;break
  case 22:a=.531;close=.352;tilt=.87*wave;head=-.43;nod=.221;lean=.08;turn=.277*swing;b=.32;break
  case 23:a=.632;turn=.79+.16*wave;close=.398;b=.171;lean=.155;head=-.272;nod=.126;eyes=.66;break
  case 24:a=1.128;turn=.38*swing;tilt=.293*tick;lean=-.122;nod=-.102;side=-.147*wave;grin=.876;step=.59;break
  case 25:a=.282+.211*swing;turn=1.28;close=.71;b=.31+.221*swing;dip=.38*(.84+.56*wave);lean=.188*(.7+.52*wave);nod=.101;break
  case 26:a=.516+.329*roll;turn=.143*roll;b=.571;grin=1;head=-.109;side=.092*roll;break
  case 27:a=.641+.203*wave;turn=.279*swing;tilt=wind(2);head=-.41;voice=.39;step=.337;break
  case 28:a=.25;turn=.19*wave;close=.196;lean=.135;b=.5+.312*wave;dip=.472;grin=.956;break
  case 29:a=.704;close=.477;turn=.14*wave;b=.435;grin=.971;head=-.174;side=.251*wave;break
  case 30:a=.682+.285*roll;close=.366;turn=.71+.152*swing;b=.51+.284*tick;nod=-.156;lean=-.157;step=.46;break
  case 31:a=.278;close=.94;turn=.186*wave;b=.246;grin=.939;head=-.213;side=.207*wave;lean=.093;dip=.25;break
  case 32:a=.449+.124*swing;turn=.857+.258*wave;lean=.181;dip=.21;head=-.281;nod=.174;b=.253;break
  case 33:a=.534+.412*wave;turn=.073*roll;toss=.58*Math.max(0,wave);tilt=wind(3);b=.419;nod=-.14*wave;voice=.77;break
  case 34:a=.769;close=.685;turn=.932;b=.466+.125*roll;voice=.84;eyes=.866;head=-.217;side=.12*wave;break
  case 35:a=.539+.08*knock;turn=.684*roll;twist=.21*wave;lean=.152;dip=.23*knock;nod=.199*knock;break
  case 36:a=.68+.31*knock;close=.132;b=.54;turn=.24*wave;dip=.41*knock;voice=.78;side=-.104;break
  case 37:a=.73;close=.413;turn=.068*wave;b=.263+.136*roll;tilt=.43*tick;head=-.463;side=.138;nod=.161*tick;break
  case 38:a=.435;close=.66;b=.28+.165*knock;lean=.073;turn=-.233*swing;head=.59*wave;voice=.36;break
  case 39:a=.38;close=.857;turn=-.679;b=.441+.332*shake;step=.586;grin=.919;side=.143*wave;voice=.61+.33*tick;break
  case 40:a=.4+.18*wave;turn=.55;close=.528;b=.59+.32*swing;nod=.132;side=.124;dip=.18*knock;break
  case 41:a=.841;turn=.163*wave;close=.282;b=.173;head=-.348;lean=-.062;eyes=.71;nod=-.141;break
  case 42:a=.914;close=.61;turn=1.12;head=-.29+.28*wave;lean=-.13;nod=-.109-.151*wave;b=.607;break
  case 43:a=.64;tilt=wind(1);b=.37+.272*roll;head=-.391;nod=.084*swing;voice=.71;turn=.14*roll;break
  case 44:a=.932;tilt=wind(3);turn=.126*swing;b=.51+.23*wave;grin=.817;step=.449;break
  case 45:a=1.07-.912*knock;b=.581-.331*knock;turn=.67-1.376*knock;dip=.671*knock;lean=.196*knock;nod=.19*knock;voice=.87*knock;break
  case 46:a=.865+.132*wave;turn=.684*swing;b=.812;step=.78;lean=-.087;side=-.192*wave;grin=.92;break
  case 47:a=.68+.217*roll;b=.886;turn=.169*swing;lean=-.13;dip=.12*roll;voice=.651;head=.174*wave;break
  case 48:a=.361;close=.796;turn=.191*wave;b=.23;head=-.213;side=.159*wave;eyes=.72;nod=.21;dip=.155;break
  case 49:a=1.083+.19*wave;turn=.261*swing;tilt=wind(1);b=.731;voice=.824;step=.394;side=.122*roll;break
 }
 return {...feeling('chat',0),phase:age*7,dip:f*dip,lean:f*lean,tilt:side*f,nod:nod*f,grin:grin*lift,
  squint:eyes*lift,voice:voice*lift,beat:swing,dance:step*f,shift:side*f*.38,
  tool:{set,age,look:head*f,work:a*lift,other:b*reach,hold:close*f,turn:turn*lift,tilt:[9,27,33,43,44,49].includes(i)?tilt:tilt*trail,twist:twist*lift,toss:toss*lift}}
}

// Resolve borrowed equipment first. An animal costume keeps its own paws.
function activeTool(i){
 if(i&&!crew.on)return null
 const look=festival.dress(i?crew.look():lifeStyle(),i)
 return Number.isInteger(look.little)?null:look.propSet||null
}
function actTool(i){
 if(!i||crew.on){
  if(activeTool(i))greetings.play(i,'use')
  else toast(t('Pick a prop from Island roles · U','到「小島扮裝」選道具 · U'))
 }
}
