// The index is the permanent wardrobe ID. Append new skins, never renumber.
// A dot paints the base colour. Letters select indices in the Studio palette.
// All attachments use the same named bones, including in the preview mirror.
const studioPalette=['#fc6b52','#ffab37','#ffdd54','#77c857','#218e74','#47cbe3','#3574ce','#7451b3','#eb77a6','#864e37','#fff7dc','#253457']
const skinCatalog=[
 null,
 {
  id:1,names:['Berry bunny','草莓兔'],price:10,
  f:1,base:8,hat:8,pants:11,ears:'long',sole:'#f05066',trim:'#fff2cc',
  ink:{w:10},
  rows:['........','.ww..ww.','.wwwwww.','..wwww..','...ww...','........','.ww..ww.','..wwww..']
 },
 {
  id:2,names:['Bamboo panda','翠竹熊貓'],price:18,
  f:0,base:11,hat:10,pants:11,ears:'round',sole:'#324055',trim:'#93db63',
  ink:{w:10,g:3},
  rows:['...ww...','..wggw..','.wggggw.','.wggggw.','..wggw..','.wggggw.','.wggggw.','..wwww..']
 },
 {
  id:3,names:['Lantern fox','花燈狐'],price:24,
  f:0,base:0,hat:1,pants:9,ears:'point',sole:'#853f35',trim:'#ffcd4b',
  ink:{w:10,y:2,b:9},
  rows:['...yy...','..bbbb..','.ywywyy.','.yyyyyy.','.yyyyyy.','..bbbb..','...yy...','...yy...']
 },
 {
  id:4,names:['Reef axolotl','珊瑚六角恐龍'],price:32,
  f:2,base:5,hat:5,pants:6,ears:'fin',sole:'#623998',trim:'#ff87b2',
  ink:{w:10,n:6,b:7},
  rows:['.....ww.','....w..w','.....ww.','..nnn...','.nwwwn.b','nwnnwwbb','.nnnnn.b','........']
 }
]
function skinPixels(skin){
 return skin.rows.join('').split('').map(c=>c==='.'?-1:skin.ink[c])
}
