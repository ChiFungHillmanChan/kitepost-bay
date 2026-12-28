// Everything anyone can say on the street. Only the number travels between
// players, so there is never any typed text to read, filter or misuse.
// [group, English, Chinese, gesture, possible answers]
const streetLines=[
 [0,'Hello!','你好！','wave',[0,1,2]],
 [0,'Good to see you!','見到你真高興！','cheer',[0,3]],
 [0,'What is your name?','你叫甚麼名字？','wave',[4]],
 [0,'I am new here.','我是新來的。','wave',[5,8]],
 [0,'Look at my name tag!','看看我的名牌吧！','cheer',[1]],
 [0,'Welcome to the bay!','歡迎來到風箏灣！','hug',[24,1]],
 [0,'See you tomorrow!','明天見！','wave',[7]],
 [0,'Goodbye!','再見！','wave',[6,7]],
 [1,'Shall we play together?','一起玩好嗎？','cheer',[14,15,9]],
 [1,'Follow me!','跟我來！','wave',[14,13]],
 [1,'Let’s go to the park!','我們去樂園吧！','cheer',[14,15]],
 [1,'Let’s dance!','一起跳舞吧！','dance',[14,31]],
 [1,'Your turn!','輪到你了！','wave',[14]],
 [1,'Wait for me!','等等我！','wave',[37]],
 [1,'Yes, let’s!','好啊！','cheer',[31,9]],
 [1,'Maybe later.','等一會兒吧。','wave',[37]],
 [2,'Can you help me?','可以幫幫我嗎？','wave',[18,17]],
 [2,'What do you need?','你需要甚麼？','wave',[16,39]],
 [2,'I can help!','我來幫你！','cheer',[24,25]],
 [2,'Which way is it?','應該往哪邊走？','wow',[20,9]],
 [2,'Look at the map.','看看地圖吧。','wave',[24]],
 [2,'Let’s look together.','我們一起找吧。','cheer',[24,14]],
 [2,'I found it!','我找到了！','cheer',[26,27]],
 [2,'Take care!','小心一點啊！','wave',[24]],
 [3,'Thank you!','謝謝你！','thank',[25,29]],
 [3,'You’re welcome!','不用客氣！','hug',[29,31]],
 [3,'Well done!','做得好！','cheer',[24,31]],
 [3,'You are amazing!','你真厲害！','wow',[24,28]],
 [3,'I like your outfit!','我喜歡你的衣服！','wow',[24,30]],
 [3,'You are a good friend.','你是個好朋友。','hug',[24,1]],
 [3,'This is for you.','這個送給你。','hug',[24]],
 [4,'I am so happy!','我很高興！','dance',[14,1]],
 [4,'I am a little tired.','我有點累。','dream',[23,35]],
 [4,'I am hungry.','我肚子餓了。','wave',[36]],
 [4,'Sorry!','對不起！','thank',[38]],
 [4,'Have a rest.','休息一下吧。','dream',[24]],
 [4,'Let’s have a snack!','一起吃點心吧！','cheer',[14]],
 [4,'Okay!','好的！','cheer',[31]],
 [4,'It’s all right.','沒關係。','hug',[24]],
 [4,'I am fine, thanks.','我很好，謝謝。','wave',[1,31]]
]
const lineText=n=>t(streetLines[n][1],streetLines[n][2])
// Heart cards carry one of four printed greetings. No player-entered text.
const heartLines=Object.freeze([29,24,27,31])
