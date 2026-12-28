// Rigid accessories attach to the same moving joints as the classic outfits.
// Dimensions are local to the joint. Hat and pack face opposite directions.
function tailorItems(kit){
 const {at,box,cir,orb,part,wire,cream,milk,red,ink,gold}=kit
 const pair=draw=>{for(const side of [-1,1])draw(side)}
 const pearl=(x,y,z,r,c=milk)=>orb(c,x,y,z,r,r,r)
 function bloom(x,y,z,size,c=milk){
  for(let i=0;i<5;i++){
   const a=2*Math.PI*i/5
   orb(c,x+size*.3*Math.sin(a),y+size*.3*Math.cos(a),z,size*.44,size*.51,size*.3,0,0,-a)
  }
  pearl(x,y,z+.06,size*.36,gold)
 }
 function star(x,y,z,size,c){
  for(let i=0;i<5;i++)at(x,y,z,()=>part('p',c,0,.2*size,0,.42*size,.62*size,.32*size),0,0,i*Math.PI*.4)
 }
 function duck(x,y,z,r){
  pair(s=>{
   orb(ink,x+s*r*.28,y,z,r*.11,r*.14,.087)
   pearl(x+s*r*.28-.014,y+.023,z+.042,r*.03)
   orb('#ff8364',x+s*r*.38,y-r*.094,z-.04,r*.135,r*.071,.08)
  })
  orb('#ed6923',x,y-r*.135,z+.03,r*.41,r*.147,r*.34)
  orb('#ff9f23',x,y-r*.109,z+.05,r*.43,r*.13,r*.36)
 }
 function hat(set){
  if(set.theme==='roles')return islandHat(set,kit)
  if(set.theme)return lookHat(set,kit)
  const {key,base,dark,trim}=set
  if(key==='sail'){
   orb(base,0,.33,-.09,2.36,.81,2.07)
   cir(base,0,.166,0,2.17,.39,1.99)
   cir(dark,0,.058,0,2.204,.212,2.04)
   orb(dark,0,-.049,.685,1.88,.153,1.114)
   orb(gold,0,.01,.67,1.91,.074,1.16)
   orb(dark,0,.036,.68,1.91,.083,1.165)
   cir(trim,0,.219,1.021,.476,.106,.476,Math.PI/2)
   star(0,.231,1.1,.363,cream)
   pair(s=>pearl(s*.608,.083,.861,.136,gold))
  }else if(key==='duck'){
   orb(base,0,.197,-.047,2.15,1.44,1.986)
   part('t',base,0,.063,0,2.57,.308,2.36)
   cir(dark,0,-.076,0,2.58,.068,2.373)
   duck(0,.417,.915,1.22)
   pair(s=>orb(base,s*.053,.895,0,.141,.376,.176,0,0,-s*.46))
  }else if(key==='pilot'){
   orb(base,0,.174,-.089,2.151,1.19,1.94)
   cir(dark,0,.188,0,2.204,.256,1.99)
   box(trim,0,.209,.999,.42,.128,.121)
   pair(s=>{
    orb(base,s*.984,-.396,0,.437,1.077,.701,0,0,-s*.12)
    cir(trim,s*1.144,-.421,0,.529,.131,.529,0,0,Math.PI/2)
    cir(dark,s*1.206,-.42,0,.346,.121,.346,0,0,Math.PI/2)
    at(s*.41,.23,.893,()=>{
     for(const [c,w,z] of [[dark,.847,0],[trim,.764,.063],['#2085a1',.609,.108]]){
      cir(c,0,0,z,w,.143,w*.914,Math.PI/2)
     }
     orb('#78daed',0,.033,.198,.51,.427,.05)
     orb(milk,-.083,.12,.23,.154,.073,.037,0,0,.61)
    },-.105,s*.25)
   })
  }else if(key==='bloom'){
   cir(dark,0,.043,0,2.106,.217,1.966)
   orb(base,-.086,.302,-.08,2.395,.911,2.124,0,0,-.184)
   wire(-.021,.608,0,.096,.866,0,.131,dark)
   bloom(.658,.29,.786,.613)
   bloom(.938,.068,.653,.319,trim)
   orb('#51b876',.42,.45,.885,.443,.156,.126,0,0,-.46)
  }else if(key==='night'){
   orb(base,0,.157,0,2.566,.354,2.339,0,0,.064)
   cir(dark,0,.073,0,2.672,.086,2.478,0,0,.064)
   part('p',base,-.101,.667,0,2.34,1.306,2.104,0,0,.19)
   part('t',dark,-.053,.318,0,2.108,.245,1.935)
   star(0,.341,.961,.481,trim)
   pearl(-.261,1.227,0,.285,trim)
   for(let i=-2;i<3;i++)star(.23*i-.073,.662+.061*(i%3),.524-.038*i*i,.126,cream)
  }else{
   orb(base,0,.245,-.048,2.149,.99,2.025)
   cir(dark,0,.039,0,2.114,.151,2)
   cir(trim,0,.165,0,2.179,.141,2.057)
   for(let i=-3;i<=3;i++){
    const h=i===0?.735:.581-.049*Math.abs(i)
    at(0,.058,0,()=>{
     part('p',trim,0,.28+h*.24,.826,.542,h,.295,-.13)
     pearl(0,.25+h*.746,.813,.186)
     orb('#f85880',0,.283,.974,.133,.227,.121)
    },0,i*.426)
   }
   pearl(0,.354,1.031,.427)
   pair(s=>orb('#f85880',s*.251,.263,1.014,.317,.252,.1,0,0,s*.36))
  }
 }
 // Costumes have interchangeable pieces. Keep each one's palette local so a
 // visitor can pair a dragon's breastplate with a schoolbag and racing shoes.
 function stone(c,x,y,z,w){
  part('o',c,x,y,z,w,w*1.29,w*.55)
  pearl(x-w*.08,y+w*.19,z+w*.162,w*.132,milk)
 }
 function coat({cut,base:b,dark:d,trim:t,accent:a,key}){
  const y=cut==='robe'?.422:cut==='parka'?.49:.606
  part('t',b,0,(1.564+y)/2,0,1.282,1.564-y,1.116)
  cir(d,0,y,0,1.302,.104,1.137)
  const edge=(c,v,h)=>cir(c,0,v,0,1.304-(v-y)*.41,h,1.16-(v-y)*.35)
  if(cut==='armor'){
   edge(t,y+.04,.052)
   for(let i=0;i<3;i++){
    const h=.717+.177*i
    pair(s=>{
     wire(s*.428,h+.1,.409,0,h-.03,.568,.142,d)
     wire(s*.428,h+.112,.45,0,h-.023,.611,.067,i===1?a:t)
    })
   }
   pair(s=>{
    orb(d,s*.399,1.303,.271,.724,.379,.517,0,0,s*.39)
    orb(b,s*.409,1.359,.308,.756,.342,.54,0,0,s*.39)
    wire(0,1.069,.646,s*.39,1.39,.504,.104,t)
    box(a,s*.56,1.295,.525,.188,.061,.053,0,s*.25,s*.35)
   })
   part('o',d,0,1.162,.621,.56,.644,.242)
   stone(t,0,1.17,.703,.372)
   stone(a,0,1.176,.781,.198)
  }else if(cut==='robe'){
   edge(t,y+.075,.045)
   wire(-.425,1.472,.382,.07,1.101,.538,.139,d)
   wire(.419,1.486,.338,-.337,.696,.501,.173,t)
   wire(.407,1.442,.418,-.299,.692,.566,.091,d)
   edge(d,.762,.146)
   edge(t,.73,.04)
   box(a,0,.745,.571,.413,.134,.077)
   stone(t,0,.763,.642,.18)
   for(let i=0;i<3;i++)pair(s=>pearl((.363-i*.061)*s,.547,.47+i*.035,.086,t))
  }else if(cut==='cape'){
   part('t',d,0,1.282,-.068,1.82,.52,1.47)
   cir(t,0,1.039,-.068,1.853,.094,1.489)
   pair(s=>{
    wire(s*.712,1.056,.39,0,1.301,.611,.05,a)
    for(let i=0;i<3;i++)orb(i%2?b:d,s*(.62-.141*i),.91,-.285,.45,.88,.49,0,0,s*-.199)
    stone(t,s*.302,.748,.492,.103)
   })
   if(['moth','phoenix'].includes(key)){
    pair(s=>orb(a,s*.129,1.18,.676,.229,.482,.106,0,0,-s*.796))
    stone(t,0,1.116,.743,.212)
   }else star(0,1.168,.703,.503,t)
   edge(a,y+.02,.049)
  }else if(cut==='apron'){
   const bib=key==='chef'||key==='straw'?t:cream
   pair(s=>wire(s*.298,1.53,.298,s*.253,1.103,.48,.096,bib))
   box(bib,0,.969,.493,.715,.736,.164)
   box(d,0,.811,.586,.537,.253,.072)
   box(a,0,.917,.621,.583,.072,.063)
   pair(s=>pearl(s*.234,1.226,.595,.099,gold))
   if(key==='painter'){
    for(let i=0;i<3;i++)pearl((i-1)*.147,1.08+(i%2)*.08,.6,.166,[a,b,gold][i])
   }else if(key==='puff'||key==='chef'){
    pair(s=>orb(a,s*.135,1.354,.551,.32,.176,.113,0,0,s*.342))
    pearl(0,1.35,.624,.149,d)
   }else bloom(0,1.119,.609,.219,a)
  }else if(cut==='parka'){
   for(const h of [.727,.952,1.172])cir(b,0,h,0,1.551-.43*h,.207,1.357-.36*h)
   box(d,0,.943,.538,.072,.817,.083)
   box(a,0,1.132,.608,.103,.157,.072)
   for(let i=0;i<12;i++)at(0,1.368,0,()=>orb(cream,0,0,.483,.381,.29,.349),0,i*Math.PI/6)
   pair(s=>{
    wire(s*.137,1.371,.544,s*.23,1.005,.581,.046,d)
    pearl(s*.236,.965,.591,.148,t)
    box(d,s*.398,.759,.436,.298,.088,.083,0,s*.581,s*.388)
   })
   edge(t,y+.088,.075)
  }else if(cut==='bow'){
   pair(s=>{
    wire(s*.339,1.458,.39,0,1.092,.54,.203,cream)
    orb(a,s*.178,1.16,.623,.423,.323,.145,0,0,s*.318)
    wire(0,1.12,.64,s*.178,.923,.568,.115,a)
   })
   bloom(0,1.151,.702,.229,t)
   pearl(0,.797,.576,.087,d)
   for(let i=-4;i<=4;i++)at(0,y,0,()=>orb(t,0,0,.531,.282,.144,.112),0,i*.358)
  }else if(cut==='stripe'){
   for(let i=0;i<3;i++)edge(i%2?t:d,.72+.235*i,.134)
   if(key==='racer'){
    for(let i=0;i<5;i++)for(let j=0;j<2;j++)box((j+i)%2?d:t,-.282+.134*i,1.078+j*.134,.559,.135,.135,.064)
   }else if(key==='post'){
    box(milk,0,1.049,.544,.594,.372,.089)
    pair(s=>wire(.297*s,1.196,.604,0,1.029,.604,.035,red))
    stone(a,0,1.025,.646,.166)
   }else if(key==='pixel'){
    for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)if(!j||!i)box(a,i*.134,.927+j*.134,.586,.136,.136,.081)
   }else pair(s=>pearl(s*.375,1.236,.439,.129,a))
  }else{
   // The vest has contrasting lapels and a cross-body strap. The jacket
   // has a ribbed waistband, zip and angled pockets.
   if(cut==='vest'){
    box(t,0,1.125,.476,.423,.682,.109)
    pair(s=>wire(s*.31,1.437,.452,s*.112,.842,.573,.13,d))
    wire(-.462,1.484,.457,.439,.686,.534,.116,a)
    box(d,.266,.825,.603,.179,.168,.051,0,.43,.723)
   }else{
    box(d,0,1.007,.523,.079,.895,.095)
    pair(s=>{
     box(t,s*.35,.862,.471,.105,.312,.079,0,s*.561,s*.536)
     wire(s*.376,1.457,.377,0,1.214,.57,.112,d)
    })
    star(.243,1.18,.507,.267,t)
    for(let i=0;i<3;i++)pearl(0,.789+.19*i,.582,.087,t)
   }
   edge(t,y+.073,.079)
  }
 }
 function footwear({shoe,boot:b,trim:t,dark:d,accent:a},s){
  const boot=shoe==='boots',high=shoe==='high'
  if(high||boot){
   cir(b,0,.211,-.046,.439,.32,.466)
   cir(high?d:t,0,.334,-.054,.488,.087,.497)
  }
  orb(b,0,.062,.043,.478,.307,.676)
  orb(boot?d:cream,0,-.057,.055,.491,.176,.687)
  if(shoe==='flats'){
   box(t,0,.156,.196,.422,.065,.126)
   pair(i=>orb(a,i*.069,.183,.26,.155,.117,.096,0,0,i*.361))
   pearl(0,.193,.307,.09,t)
  }else if(boot){
   box(d,0,.196,.183,.446,.112,.093)
   box(t,s*.117,.213,.232,.129,.093,.04)
   box(a,s*.124,.213,.251,.061,.046,.02)
  }else{
   orb(high?t:cream,0,.078,.292,.393,.158,.203)
   if(high)stone(a,s*.109,.265,.17,.117)
   else wire(s*.228,.078,-.122,s*.209,.115,.165,.069,t)
   for(let i=0;i<2;i++)box(cream,0,.199-i*.039,.171+i*.072,.239,.03,.064,.43)
  }
 }
 function accessory({pack,bag:b,dark:d,trim:t,accent:a,key}){
  pair(s=>orb(d,.453*s,.061,-.062,.14,.738,.312))
  const disc=(c,x,y,z,w,depth)=>cir(c,x,y,z,w,depth,w,Math.PI/2)
  if(pack==='wings'){
   const moth=key==='moth',fiery=key==='phoenix'
   pair(s=>{
    if(moth){
     for(const j of [-1,1]){
      orb(b,s*.818,j*.3,-.299,1.447,.786,.174,0,0,s*j*.684)
      orb(d,s*1.053,j*.489,-.374,.358,.304,.126)
      orb(a,s*1.093,j*.485,-.406,.171,.168,.107)
     }
    }else for(let i=0;i<5;i++){
     const w=1.675-i*.187
     orb(i%2?a:b,s*(.759-i*.065),.294-.172*i,-.13-i*.052,w,.294,.217,0,0,s*(.564-i*.089))
     orb(fiery?t:cream,s*(.983-i*.096),.397-.209*i,-.19-i*.055,w*.598,.082,.132,0,0,s*(.564-i*.089))
    }
   })
   orb(d,0,0,-.312,.702,.966,.413)
   stone(t,0,0,-.516,.47)
  }else if(pack==='rocket'){
   box(d,0,.011,-.173,.835,.809,.519)
   pair(s=>{
    cir(b,.472*s,0,-.278,.413,.805,.446)
    part('p',a,.472*s,.514,-.279,.414,.263,.447)
    cir(t,.472*s,-.284,-.279,.434,.096,.46)
    part('t',d,.472*s,-.434,-.279,.485,.222,.507)
    orb(t,.472*s,-.57,-.279,.226,.328,.226)
   })
   for(let i=0;i<3;i++)box(i===2?a:t,0,.168-i*.16,-.462,.381,.078,.085)
  }else if(pack==='fins'){
   orb(b,0,0,-.232,1.211,1.009,.697)
   pair(s=>{
    orb(a,.684*s,.005,-.217,.569,.241,.196,0,0,s*.615)
    orb(t,.212*s,-.036,-.557,.302,.331,.11)
    pearl(.211*s,-.053,-.636,.161,ink)
    pearl(.194*s,-.01,-.707,.056)
    orb(a,s*.095,.477,-.21,.484,.17,.162,0,0,s*.714)
   })
   orb(cream,0,-.251,-.537,.236,.103,.11)
  }else if(pack==='petals'){
   orb(d,0,.027,-.261,.952,.962,.473)
   for(let i=0;i<8;i++)at(0,.026,-.425,()=>{
    orb(i%2?b:a,0,.373,0,.397,.745,.212)
    orb(t,0,.304,-.104,.091,.227,.054)
   },0,0,i*Math.PI/4)
   pearl(0,.026,-.54,.496,t)
  }else if(pack==='drum'){
   disc(b,0,0,-.267,1.21,.519)
   disc(d,0,0,-.519,1.226,.087)
   disc(t,0,0,-.578,.914,.083)
   for(let i=0;i<12;i++)at(0,0,-.58,()=>pearl(0,.529,0,.071,t),0,0,i*Math.PI/6)
   if(key==='eclipse'){
    disc(a,0,0,-.631,.68,.068)
    disc(d,.099,.044,-.68,.623,.062)
   }else if(key==='stereo'){
    disc(d,0,0,-.636,.734,.091)
    disc(a,0,0,-.689,.319,.06)
   }else star(0,0,-.65,.611,b)
  }else if(pack==='kite'){
   box(d,0,0,-.198,.882,.809,.482)
   box(t,0,.081,-.438,.929,.929,.088,0,0,.785)
   for(let i=0;i<4;i++)at(0,.08,-.512,()=>box(i%2?b:a,0,.282,0,.44,.44,.078,0,0,.785),0,0,i*Math.PI/2)
   wire(0,-.444,-.581,.361,-.71,-.511,.051,t)
   stone(t,.301,-.679,-.544,.193)
  }else if(pack==='roll'){
   box(d,0,-.039,-.19,.959,.948,.498)
   box(b,0,-.111,-.344,1.073,.643,.394)
   cir(a,0,.354,-.328,.451,1.38,.466,0,0,Math.PI/2)
   pair(s=>{
    cir(t,s*.412,.354,-.328,.482,.102,.489,0,0,Math.PI/2)
    box(d,s*.412,-.07,-.536,.103,.741,.056)
    box(t,s*.412,-.148,-.586,.136,.104,.047)
   })
   stone(t,0,-.096,-.562,.228)
  }else if(pack==='picnic'){
   part('t',b,0,-.154,-.238,1.034,.701,.665,0,0,Math.PI)
   for(let i=0;i<3;i++)cir(d,0,-.366+i*.155,-.232,.855+i*.078,.05,.661)
   cir(t,0,.136,-.229,1.19,.184,.786)
   for(let i=-3;i<=3;i++)box(a,.148*i,.137,-.614+i*i*.013,.062,.171,.04,0,-i*.17)
   for(let i=-1;i<=1;i++)orb(i===0?t:gold,.295*i,.32-i*i*.043,-.241,.401,.413,.461)
  }else{
   box(d,0,-.041,-.225,1.154,.899,.488)
   box(b,0,-.059,-.29,1.109,.803,.465)
   box(a,0,.196,-.522,1.189,.359,.123)
   pair(s=>{
    box(d,s*.353,.035,-.604,.139,.649,.067)
    box(t,s*.353,-.056,-.661,.198,.177,.06)
    box(d,s*.353,-.056,-.694,.095,.067,.025)
   })
   box(cream,0,.212,-.612,.368,.161,.071)
  }
 }
 // Coats are drawn around the existing tapered body, in standing coordinates.
 function top(set){
  if(set.theme)return coat(set)
  const {key,base,dark,trim}=set
  const long=key==='duck'||key==='night'
  const hem=long?.493:.62
  part('t',base,0,(1.563+hem)/2,0,1.282,1.563-hem,1.125)
  cir(dark,0,hem,0,1.293,.127,1.148)
  if(key==='night'){
   part('t',dark,0,1.273,0,1.587,.413,1.325)
   cir(trim,0,1.083,0,1.623,.069,1.356)
   star(0,1.151,.704,.494,trim)
   pair(s=>star(s*.329,.666,.493,.191,cream))
  }else if(key==='sail'||key==='bloom'){
   pair(s=>{
    wire(s*.467,1.43,.298,0,1.01,.552,.241,key==='sail'?dark:cream)
    wire(s*.463,1.42,.441,0,1.008,.635,.041,key==='sail'?cream:dark)
    orb(key==='sail'?trim:dark,s*.132,1.083,.639,.358,.247,.119,0,0,s*.366)
    wire(0,1.021,.651,s*.116,.769,.631,.103,key==='sail'?trim:dark)
   })
   if(key==='bloom')bloom(0,1.065,.716,.205)
   else{pearl(0,1.064,.703,.136,gold);cir(dark,0,.751,0,1.236,.052,1.094)}
  }else{
   box(dark,0,.99,.536,.083,1.06,.067)
   pair(s=>{
    if(key==='pilot')orb(trim,s*.251,1.34,.387,.622,.278,.312,0,0,s*.556)
    else wire(s*.16,1.431,.476,s*.457,1.212,.414,.112,trim)
    if(key==='fair')for(let j=0;j<3;j++){
     wire(0,.851+.19*j,.603,s*.294,.897+.19*j,.491,.048,trim)
     pearl(s*.294,.897+.19*j,.531,.117,trim)
    }
    else{
     box(dark,s*.332,.802,.477,.325,.298,.069,0,s*.464)
     box(key==='pilot'?base:trim,s*.335,.902,.514,.345,.105,.076,0,s*.464)
     pearl(s*.33,.887,.56,.055,gold)
    }
   })
   if(key!=='fair')for(let i=0;i<3;i++)pearl(0,.76+i*.202,.596,.093,trim)
  }
 }
 function waist({key,pants,trim,dark,hem}){
  if(hem==='pleat'||key==='bloom'){
   part('t',pants,0,-.06,0,1.415,.412,1.263)
   cir(trim,0,-.24,0,1.46,.072,1.287)
   for(let i=0;i<14;i++)at(0,0,0,()=>orb(pants,0,-.103,.542,.315,.341,.19,-.37),0,i*Math.PI/7)
  }else if(key==='fair')cir(dark,0,-.009,0,1.256,.137,1.135)
 }
 function leg({key,pants,trim,dark,hem,accent},s){
  if(hem==='puffs'){
   orb(pants,0,-.102,0,.528,.477,.541)
   cir(trim,0,-.237,0,.453,.077,.47)
   pearl(s*.086,-.139,.245,.102,accent)
  }
  if(hem==='shorts')cir(trim,0,-.184,0,.429,.074,.462)
  if(hem==='pants'){
   part('t',pants,0,-.215,0,.441,.377,.48)
   box(trim,s*.201,-.211,0,.046,.293,.125)
  }
  if(key==='fair'){orb(pants,0,-.096,0,.529,.492,.57);star(0,-.119,.293,.176,trim)}
  if(key==='pilot'){box(pants,s*.169,-.147,0,.201,.288,.427);box(trim,s*.244,-.096,0,.071,.075,.425)}
  if(key==='sail')cir(trim,0,-.192,0,.418,.069,.464)
  if(key==='duck'||key==='night'){
   part('t',pants,0,-.238,0,key==='night'?.49:.401,.325,.461)
   cir(key==='night'?trim:dark,0,-.288,0,.419,.066,.472)
  }
 }
 function shoe(set,s){
  if(set.theme)return footwear(set,s)
  const {key,boot,trim,dark}=set
  const tall=!['sail','bloom'].includes(key)
  if(tall){
   cir(boot,0,.197,-.037,.42,.316,.446)
   cir(key==='fair'?trim:dark,0,.31,-.053,.46,.083,.466)
  }
  orb(boot,0,.045,.039,.47,.31,.666)
  orb(key==='pilot'?dark:cream,0,-.06,.05,.487,.168,.69)
  if(key==='bloom'||key==='fair'){
   box(trim,0,.16,.221,.4,.067,.1)
   bloom(.116*s,.174,.298,.154)
  }else if(key==='duck'){
   orb('#eb7622',0,.095,.34,.339,.083,.139)
   pair(i=>pearl(.088*i,.161,.268,.042,ink))
  }else if(key==='night')star(0,.195,.261,.225,trim)
  else for(let j=0;j<(tall?3:2);j++)box(milk,0,.201-.044*j,.181+.059*j,.239,.034,.071,.432)
 }
 function pack(set){
  if(set.theme)return accessory(set)
  const {key,bag,base,dark,trim}=set
  // The pack is behind the chest. Negative Z points towards the viewer here.
  pair(s=>orb(dark,.459*s,.067,-.067,.133,.774,.317))
  if(key==='sail'){
   orb(bag,0,0,-.166,1.14,1.092,.521)
   for(let i=0;i<16;i++)at(0,0,-.334,()=>orb(i%4<2?cream:red,0,.422,0,.37,.312,.363),0,0,i*Math.PI/8)
   star(0,0,-.455,.313,gold)
  }else if(key==='duck'){
   orb(bag,0,0,-.193,1.242,1.069,.855)
   at(0,.049,-.605,()=>duck(0,0,0,.99),0,Math.PI)
   pair(s=>orb(gold,s*.525,-.081,-.38,.336,.433,.21,0,0,-.582*s))
   orb(bag,.043,.522,-.215,.151,.263,.202,0,0,-.64)
  }else if(key==='fair'){
   for(let i=-3;i<=3;i++)at(0,-.415,-.239,()=>orb(i%2?bag:'#ff92aa',0,.54,-.051,.391,1.118,.453),0,0,i*.338)
   pearl(0,-.251,-.554,.425)
   pair(s=>pearl(s*.279,-.292,-.46,.172,trim))
  }else if(key==='night'){
   orb(bag,0,0,-.196,1.18,1.204,.564)
   orb(trim,0,0,-.418,.883,.909,.196)
   orb(bag,.109,.111,-.477,.711,.73,.174)
   star(.161,.14,-.58,.312,cream)
  }else{
   box(dark,0,0,-.183,1.081,.964,.53)
   box(bag,0,.021,-.258,1.006,.902,.45)
   box(key==='bloom'?red:trim,0,.24,-.514,1.13,.387,.163)
   if(key==='bloom'){
    for(let j=-3;j<=3;j++)box(cream,j*.147,.247,-.609,.073,.371,.036)
    for(let j=-1;j<=1;j++)box('#f5ba64',0,-.178+j*.108,-.501,.942,.037,.048)
    at(0,.126,-.642,()=>bloom(0,0,0,.393),0,Math.PI)
   }else{
    pair(s=>{for(let j=0;j<3;j++)orb(cream,s*(.41+j*.092),.013+j*.142,-.486,.829,.191,.149,0,0,s*.39)})
    star(0,.026,-.596,.366,trim)
   }
  }
 }
 return {hat,top,waist,leg,shoe,pack}
}
