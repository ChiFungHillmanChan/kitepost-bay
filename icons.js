// Kitepost Bay • 32-unit painted enamel badges. All geometry is local and original.
;(()=>{
const ink='#42304a',milk='#fff4d6',white='#fffef7',gold='#ffcb48',apricot='#ed883c',red='#fb6460',berry='#bb3d59',sea='#70dfb0',pine='#279a88',sky='#76ccff',deep='#4f83cc',pink='#ffa2ad'
const path=(d,fill='none',stroke=ink,w=1.9)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const paint=(d,c)=>path(d,c,'none',0),pen=(d,c=ink,w=1.5)=>path(d,'none',c,w)
const dot=(x,y,r,f=ink,s='none',w=1.6)=>path('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+r*2+' 0a'+r+' '+r+' 0 1 0 -'+r*2+' 0Z',f,s,w)
const flash=(x,y,r,c=white)=>paint('M'+x+' '+(y-r)+'l'+.31*r+' '+.69*r+' '+.69*r+' '+.31*r+' -'+.69*r+' '+.31*r+' -'+.31*r+' '+.69*r+' -'+.31*r+' -'+.69*r+' -'+.69*r+' -'+.31*r+' '+.69*r+' -'+.31*r+'Z',c)
const sound=path('M4 11h5l7-6q2-1 2 1v20q0 2-2 1l-7-6H4q-2 0-2-2v-6q0-2 2-2Z',sky)+paint('M10 17l6-5v13l-6-5Z',deep)+path('M5 11h4v10H5q-3 0-3-3v-4q0-3 3-3Z',gold,ink,1.5)+pen('M5 14v2M12 12l3-2',milk,1.8)
const art={
language:dot(16,16,13,sky,ink,2)+paint('M5 13Q13 19 27 12Q25 28 16 28Q6 28 5 13Z',deep)+pen('M3 16H29M6 8Q16 12 26 8M6 24Q16 20 26 24M16 3C7 7 7 25 16 29C25 25 25 7 16 3Z',ink,1.55)+flash(8,8,4,gold),
sound:sound+pen('M22 11q5 5 0 10M25 6q9 10 0 20',ink,2.45),
muted:sound+pen('M22 12l8 8M30 12l-8 8',ink,4.6)+pen('M22 12l8 8M30 12l-8 8',red,2.45),
settings:path('M13 2h6l1 4 2 1 4-2 3 4-2 4 1 2 3 1-1 6-4 .1-2 2 .5 4-5 2-2-3h-3l-3 3-5-3 1-4-2-2-4-.5v-6l4-1 1-2-2-4 5-3 3 2 2-1Z',sky)+paint('M5 16q11 13 23 0l1 4h-4l-3 3 .6 4-3 1-2-3h-4l-3 3-3-2 1-4-3-3H3v-3Z',deep)+dot(16,16,6.6,gold,ink,1.8)+dot(16,16,3.2,milk,ink,1.4)+pen('M9 10l2-1M15 4h2',white,1.8),
help:path('M3 14C3 7 8 2 16 2s13 5 13 12-5 12-13 12l-7 4 1-5Q3 22 3 14Z',sky)+paint('M5 17q13 12 23-4-1 11-13 12l-5 3 1-4q-5-2-6-7Z',deep)+pen('M7 10q2-4 6-5',milk,1.8)+pen('M12 11q0-4 5-4 4 0 4 4 0 2-4 4l-1 1.5',ink,3.2)+dot(16,21,1.9),
coin:path('M9 23Q1 18 2 13q0-3 3-4 0-5 6-4 5-6 10 0 5-1 6 4 5 2 2 8l-6 6 1 5-8-1-8 1Z',gold)+paint('M3 14q6 9 13 8 7 1 13-8-1 4-7 9l1 4-7-1-7 1 1-4q-6-5-7-9Z',apricot)+pen('M6 10l6 11M11 6l3 14M21 6l-3 14M26 10l-6 11M10 24q6-2 12 0','#ad5941',1.65)+pen('M15 6v10M8.5 8l1 3.5','#fff6a5',1.9)+flash(23,10,3),
book:path('M6 4l18-2q3 0 3 3v21L8 29q-4 0-4-4V8q0-3 2-4Z',berry)+path('M8 23l20-3v7L8 30q-4 0-4-4Z',milk)+path('M8 4l17-2q3 0 3 3v15L8 23q-3 0-4 3V8q0-4 4-4Z',red)+pen('M9 5v17',berry,2.1)+pen('M13 7l9-1',milk,1.5)+path('M20 23l5-.6v8l-2.5-2-2.5 2Z',sea,ink,1.35)+path('M18 9l5 3-4 6-5-4Z',gold,ink,1.5)+pen('M15 13l3 1 4-2',white,1),
star:path('M16 2q1 0 2 2l3 6 7 1q3 0 1 3l-5 5 1 8q0 3-3 1l-6-3-6 3q-3 2-3-1l1-8-5-5q-2-3 1-3l7-1 3-6q1-2 2-2Z',gold)+paint('M8 22l8-1 8 1 .4 5-8.4-3-8 4Z',apricot)+pen('M6 13l6-1 3-6',milk,2.1)+dot(12,16,1.3)+dot(20,16,1.3)+pen('M14.5 19q1.5 2 3 0',ink,1.3),
kite:pen('M16 23q0 8-7 5-6-3-6 1',ink,1.8)+path('M5 8L23 2l5 16-12 7Z',gold)+paint('M7 9l10 4 5-9ZM17 23l1-9 9 4Z',red)+pen('M6 8l21 10M23 3l-7 21',ink,1.6)+path('M10 25l3 2 4-1-1 5-3-2-4 1Z',sea,ink,1.3)+flash(13,8,2.4,milk),
dot:pen('M12 25v4h3M19 25v4h3',apricot,2.4)+path('M3 13l8 1q0-9 8-9 7 0 7 9 3 13-11 13Q4 27 3 13Z',white)+path('M24 13l6 2-6 2Z',gold,ink,1.5)+dot(21,11,1.6)+dot(18.5,15.5,1.65,pink)+path('M3 14q7 1 12 0 5 1 0 6-6 5-12-6Z','#a5cff1',ink,1.6)+pen('M4 15l4 2M10 24q3 2 8 1',deep,1.45)+pen('M18 5l-2-3M18 5l3-3',ink,1.7)
}
window.icon=function icon(key,size=30){
 const n=Math.max(1,Math.min(512,+size||30))
 return '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="'+n+'" height="'+n+'" viewBox="0 0 32 32" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;flex-shrink:0;pointer-events:none">'+(Object.hasOwn(art,key)?art[key]:art.star)+'</svg>'
}
window.icon.paths=key=>art[key]
})()
