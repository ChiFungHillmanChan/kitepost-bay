// Hand-solved cases. The calling journey chooses whether to use the desk,
// a job card, or a direct link from a request before pressing these controls.
const cases=[
 ['P1',0,'bag1 clue0 clue1'],['P2',0,'tile13 tile9 tile5 tile1 tile2 tile3'],['P3',0,'part0 part1 part2 pick1 pick1'],
 ['A1',1,'cell11 cell16 cell3'],['A2',1,'pick1 pick0 pick1 star0 star3'],['A3',1,'part0 part1 part2 m0 m3 m9 frame'],
 ['D01',2,'pick0 pick1 pick0 pick1 pick0 done'],['D02',2,'turn scan2 turn scan0 turn scan1'],['D03',2,'gift2 gift0 gift1 read']
]
const control=(p,id)=>p.locator('[data-ac="'+id+'"]')
async function solve(p,[id,,steps],method='click',duplicate=false){
 await control(p,id)[method]()
 const actions=steps.split(' ')
 for(const name of actions.slice(0,-1))await control(p,name)[method]()
 const final=control(p,actions.at(-1))
 if(duplicate){
  // A real double click can also arrive after the result replaces the
  // panel. The stale button below separately probes a delayed DOM event.
  const stale=await final.elementHandle()
  try{
   await final.dblclick()
   await stale.evaluate(button=>button.click())
  }finally{await stale.dispose()}
 }else await final[method]()
}
module.exports={cases,solve,control}
