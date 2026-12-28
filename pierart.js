// Original linework shared by the painted pier map, ride signs and postcards.
window.pierArt=(()=>{
 const ink='#4c3045',milk='#fffbe3',sun='#ffce42',sea='#1bb5be',berry='#f46776',blue='#3467b0'
 const shape=(d,c='none')=>'<path d="'+d+'" fill="'+c+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const at=(x,y,s,inside,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+')">'+inside+'</g>'
 const svg=(inner,w=64,h=w,cls='')=>'<svg class="'+cls+'" aria-hidden="true" viewBox="0 0 '+w+' '+h+'" stroke="'+ink+'" stroke-width="2.35" stroke-linejoin="round" stroke-linecap="round">'+inner+'</svg>'
 const star=shape('M0 -10L3 -4 10 -3 5 2 6 9 0 6 -6 9 -5 2 -10 -3 -3 -4Z',sun)
 const cloud=shape('M-17 9Q-26 9 -26 1Q-26 -7 -18 -7Q-15 -16 -7 -13C-4 -24 13 -23 15 -11Q26 -12 25 0Q25 9 14 9Z',milk)
 const face=dot(-7,0,1.6,ink)+dot(7,0,1.6,ink)+shape('M-3 2Q0 7 3 2')+'<g stroke="none">'+dot(-12,3,2.4,'#ffac88')+dot(12,3,2.4,'#ffac88')+'</g>'
 const car=shape('M-23 -2L-19 12Q-14 18 -6 18H12Q20 18 21 8L23 -2Z',berry)+dot(-12,19,4,blue)+dot(12,19,4,blue)+at(0,-5,.8,cloud)+at(0,-9,1,face)+shape('M-23 1H23V6H-23Z',sun)+at(0,9,.72,star)
 const captain=shape('M-18 2L-17 -16 -5 -10Q0 -12 6 -10L17 -16 18 2C18 21 -17 21 -18 2Z','#ffa947')+at(0,1,1,face)+shape('M-17 -8Q0 -15 17 -8L18 -4Q0 -9 -18 -4Z',berry)+shape('M-16 -10L-22 -18Q-14 -16 -8 -22Q0 -29 8 -22Q14 -16 22 -18L16 -10Q0 -16 -16 -10Z','#383567')+at(0,-19,.55,star)
 const ship=at(0,-1,1,captain)+shape('M-29 3Q0 17 29 3Q22 26 0 25Q-22 26 -29 3Z','#c5793a')+shape('M-29 2Q0 14 29 2L28 8Q0 19 -28 8Z',sun)+[-13,0,13].map(x=>dot(x,x?16:19,3,sea)).join('')
 const badge=id=>svg(id==='coaster'?shape('M3 20Q22 3 37 40Q45 57 61 36L61 43Q45 62 33 44Q20 12 3 26Z',sea)+at(32,30,.98,car,13):at(32,32,.98,ship,-8))
 const moon=shape('M6 -9C-2 -6 -1 6 10 5C3 16 -12 10 -10 -2Q-7 -13 6 -9Z','#93bcff')
 const heart=shape('M0 10C-20 -3 -7 -15 0 -6C8 -15 19 -3 0 10Z',berry)
 const coin=dot(0,0,10,'#ee9431')+dot(0,-1,9,sun)+at(0,-1,.53,star)
 const token=(mark)=>svg(at(16,16,1.25,mark),32)
 const prompt=(words,art)=>'<div role="img" class="pierClue" aria-label="'+words+'">'+art+'</div>'
 function puzzle(r){
  const n=r.p.stage
  if(r.id==='coaster'){
   const names=t(['Star','Heart','Moon'],['星星','愛心','月亮'])
   const marks=[star,heart,moon],options=marks.map((v,i)=>[names[i],token(v)])
   // Each clue gives at least one complete cycle and its next starting point.
   const [series,answer]=[[[0,1,0,1],0],[[2,2,1,2,2],1],[[1,0,2,1,0],2]][n]
   const words=series.map(i=>names[i]).join(' · ')+' · ?'
   return {label:t('What comes next?','下一個是甚麼？'),answer,options,
    card:prompt(words,series.map(i=>options[i][1]).join('')+'<b>?</b>')}
  }
  const [have,goal]=[[2,5],[4,5],[5,7]][n]
  const options=[1,2,3].map(i=>[i+t(i===1?' coin':' coins',' 枚金幣'),token(coin)+'<b>'+i+'</b>'])
  return {label:t('Fill the treasure chest','補滿寶箱'),answer:goal-have-1,options,
   card:prompt(have+' + ? = '+goal,token(coin)+'<span>'+have+' + <b>?</b> = '+goal+'</span>')}
 }
 function postcard(id){
  const rail=id==='coaster'
  const bg='<g stroke="none">'+shape('M0 0H480V190H0Z',rail?'#91e3ff':'#ffa686')+
   dot(rail?376:102,70,48,'#fff296')+at(29,44,1.7,cloud)+at(301,27,.87,cloud)+at(421,92,1.62,cloud)+
   shape('M0 115Q80 26 150 120Q260 68 330 125Q395 79 480 114V190H0Z',rail?'#6fbd97':'#a184bb')+
   shape('M0 127H480V190H0Z',rail?sea:blue)+
   Array.from({length:10},(_,i)=>at(i*51,141+16*(i%3),1,shape('M-13 1L13 -3 22 2Z','#abfff2'))).join('')+'</g>'
  const railPath='M-9 103Q37 65 100 87C210 126 250 209 390 123Q449 79 491 125'
  const track='<g stroke-width="15" stroke="'+ink+'">'+shape(railPath)+'</g><g stroke-width="9" stroke="'+berry+'">'+shape(railPath)+'</g>'+
   '<g stroke-width="4" stroke-dasharray="2 16" stroke="'+milk+'">'+shape(railPath)+'</g>'
  const crest=shape('M-60 6Q-40 -5 -31 -3Q-15 -26 1 2Q22 -17 30 1Q60 -7 69 12L-62 13Z','#b4f8ff')
  const subject=rail?track+at(68,50,1.36,car,6)+at(151,77,1.59,car,29)+at(261,104,2.03,car,8):
   '<g stroke-width="5">'+shape('M110 -10L180 112M303 84L390 -10')+'</g>'+at(236,84,3.17,ship,-13)+
   at(150,160,1,crest)+at(310,162,1.17,crest)+at(230,177,1.26,crest)+at(391,111,1.5,coin,-22)+at(89,89,1.4,coin,12)
  return svg(bg+subject+at(368,38,1.23,star,17)+at(134,27,.94,star,-9)+at(43,130,.77,star)+at(416,66,.6,star),480,190,'rideArt')
 }
 function note(i){
  const c=[berry,sun,sea][i]
  const song=shape('M12 -12V6H9V-6L-5 -3V10H-8V-8Z',c)+dot(-11,10,5,c)+dot(6,6,5,c)
  return svg(at(21,19,1,i===1?at(0,0,1.5,heart):song),40)
 }
 return {badge,puzzle,postcard,note}
})()
