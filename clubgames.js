// Five stops for each game. The card number and the next move are sufficient
// to restore a game. A language switch never reshuffles the choices.
const clubGames=(()=>{
 const titles=[
  ['Teacher · picture words','老師 · 圖畫字卡'],['Builder · window tiles','建築師 · 拼花窗'],
  ['Inventor · power links','發明家 · 接通電路'],['Bakery change','麵包店找錢'],
  ['Fruit boats','水果船'],['Echo bells','回聲鐘'],['Post route','郵差小路'],
  ['Fill the tank','注滿水箱'],['Kite ribbons','風箏彩帶'],['Spell a sign','拼寫招牌']
 ]
 const hosts=[0,6,1,3,7, 2,4,5,0,6, 7,2,5,4,3, 1,1,1,1,1, 3,3,3,3,3,
  2,7,2,7,2, 0,0,0,0,0, 6,6,6,6,6, 5,5,5,5,5, 4,4,4,4,4]
 const spell=['BAY','KITE','BOAT','SHELL','APPLE']
 const title=id=>t(...titles[Math.floor(id/5)])
 const count=id=>id>=45?spell[id%5].length:id>=20&&id<35?3+id%5:3
 const rotate=(a,n)=>a.slice(n%a.length).concat(a.slice(0,n%a.length))
 const row=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 // Keep the saved position meaningful for every card. The question, the
 // drawing, the accessible clue and the response use the same values.
 const nouns=['apple','sailboat','shell','table','stripes','clasp','circle','triangle','square','straight','curve','chute','dot','stripe','plain']
 const routes=[[0,1,5,6],[3,7,6,10,9],[12,8,9,5,6,2],[15,14,10,11,7,6,2],[0,4,8,9,5,6,10,11]]
 const motifs=[[0,2],[0,1,2],[3,1,1],[1,0,2,3],[3,0,2,0,1]]
 const wireSets=[0,2,5,1,4,3,5,0,4,2,1,3,0,5,1]
 const waterChoices=(max,n)=>n===max?[0,1,2]:[max-n,max-n+1,Math.max(0,max-n-2)]
 function round(id,stage,peek=false,tools={}){
  const level=id%5,len=count(id),mode=Math.floor(id/5),step=Math.min(stage,len-1)
  const seed=level*7+step*3,done=stage===len
  const q={id,level,len,mode,step,peek,done,tools}
  const ordered=values=>rotate(values,seed+Math.floor(step/2)+1)
  function play(prompt,choices,key,hint,info){
   Object.assign(q,{prompt,choices,key,hint},info)
   q.board=clubTables.board(q)
   return q
  }
  switch(mode){
   case 0:{
    const index=level*3+step,words=nouns.slice(level*3,level*3+3)
    const a=ordered(words)
    return play(t('Find the word for the card with the chalk arrow.','替粉筆箭嘴指向的圖卡配上英文詞語。'),a,a.indexOf(nouns[index]),
     t('Say the first sound. The word starts with ','讀讀第一個音。這個字的開頭是 ')+nouns[index][0].toUpperCase(),{words,index})
   }
   case 1:{
    // Fold around the centre. Begin with one pair and leave the original
    // target cell at the same relative position on older saved attempts.
    const pairs=Math.min(3,level+1)
    const target=(level+step*2)%3
    const cells=[0,1,2].filter(i=>pairs===3||i===target||pairs===2&&i===(target+1)%3)
    const pane=cells.indexOf(target)
    const tiles=row(3,r=>cells.map(c=>(level*3+r*2+c+r*c+Math.floor(level/2)*r)%4))
    const choices=row(4,i=>clubTables.shape(i,level>=3))
    return play(t('Fit a pane the same distance from the middle.','由中線向兩邊數，補上相對的玻璃。'),choices,tiles[step][pane],
     t('On this row, count left from the seam. Spaces to count · ','在這行由中線向左數，格數是 ')+(pairs-pane),{pairs,pane,tiles})
   }
   case 2:{
    const key=wireSets[level*3+step]
    return play(t('Join the battery to the bulb. Test a wire or pick its shape.','接通電池和燈泡。試接電線，或直接選形狀。'),
     row(6,i=>clubTables.link(i)),key,
     t('Touch both copper tips. A bend goes around a corner.','兩個銅接頭都要碰到電線。轉角要用彎線。'))
   }
   case 3:{
    const price=2+level+step,paid=[5,10,10,15,20][level],change=paid-price
    const amounts=ordered([change,change+2,change-1])
    return play(t('Give the customer their change. Make it with coins or pick a total.','幫客人找續。可拼出硬幣或直接選總額。'),
     amounts,amounts.indexOf(change),t('Price plus change must equal what Fig received.','價錢加找續應等於阿果收到的金額。'),{price,paid,change})
   }
   case 4:{
    // Fruit requests are unchanged. The crate rack revolves after loading
    // so a second tap in the old position cannot fill a repeated request.
    const request=row(len,i=>(level+i*i+2*i+Math.floor(i/2))%3)
    const crates=rotate([0,1,2],step+level)
    return play(t('Fill the striped space on the boat. Follow the order above.','按上面的清單，把水果放入船上有斜紋的空格。'),
     crates.map(i=>townLife.fruit(i,40)+'<span>'+townLife.crop(i)+'</span>'),crates.indexOf(request[step]),
     t('Read the order from left to right. Crate ','從左至右看看清單的第 ')+(step+1)+t(' is next.',' 箱。'),{request,crates})
   }
   case 5:{
    const bells=row(len,i=>(level*3+i+Math.floor(i*i/3))%4)
    return play(peek?t('Learn the bells. Hide them when you are ready.','記住鈴鐺的次序。準備好才把圖案藏起來。'):
     t('Play the bells in order. You can look again.','依次敲響鈴鐺，隨時可以重看。'),
     row(4,i=>clubTables.bell(i)),bells[step],t('Watch the shapes light up. You can replay as often as you like.','看圖案逐個亮起。可以不限次數重播。'),{bells})
   }
   case 6:{
    const route=routes[level]
    const arrows=['↑','←','↓','→'],labels=t(['Up','Left','Down','Right'],['上','左','下','右'])
    return play(t('Go to the next number. Tap a tile or choose a direction.','行去下一個號碼。按地磚或選方向。'),
     arrows.map((v,i)=>'<strong aria-hidden="true">'+v+'</strong> '+labels[i]),[-4,-1,4,1].indexOf(route[step+1]-route[step]),
     t('One square at a time. Look for ','每次走一格。找找 ')+(step+1===len?t('the house.','小屋。'):step+2),{route,labels,arrows})
   }
   case 7:{
    const max=10+level*5,n=!step&&level===0?0:!step&&level===4?max:1+(seed+4)%(max-1)
    const amounts=ordered(waterChoices(max,n))
    return play(t('Fill to the red line. Pour drops or choose how many to add.','加水至紅線。可以逐滴加，或直接選要加的滴數。'),
     amounts,amounts.indexOf(max-n),t('Count up from the blue mark. Each short line is one drop.','從藍色記號向上數。每小格代表一滴。'),{max,n})
   }
   case 8:{
    const pattern=motifs[level]
    return play(t('Stitch the next patch. Each section repeats.','每段的圖案相同。縫上下一塊布。'),row(4,i=>clubTables.shape(i)),
     pattern[step%pattern.length],t('Follow the same column in each section. Patches per repeat · ','看看之前每段同一列的圖案。每段有 ')+pattern.length+t('',' 塊布。'),{pattern})
   }
   case 9:{
    const word=spell[level],letters=ordered([...new Set(word+'M')].sort())
    const choices=letters.map(v=>{
     const count=Math.max(1,[...word].filter(c=>c===v).length)-[...word.slice(0,step)].filter(c=>c===v).length
     return '<b>'+v+'</b>'+(count>1?'<small>× '+count+'</small>':'')
    })
    return play(t('Spell the shop sign. Use another tile for a repeated letter.','砌出小店的英文招牌。重複的字母要放兩次。'),
     choices,letters.indexOf(word[step]),t('Read the letters slowly. ','慢慢讀一次。')+[...word].join(' · '),{word,letters})
   }
  }
 }
 return {hosts,count,title,round,spelling:id=>spell[id-45]}
})()
