const words=[
['学生','がくせい','student','大学の学生です。','I’m a university student.'],
['先生','せんせい','teacher','山田さんは先生です。','Yamada is a teacher.'],
['大学','だいがく','university','東京の大学です。','It’s a university in Tokyo.'],
['名前','なまえ','name','お名前は？','What’s your name?'],
['日本語','にほんご','Japanese language','日本語の先生です。','I’m a Japanese teacher.'],
['専攻','せんこう','major','専攻は何ですか。','What is your major?'],
['留学生','りゅうがくせい','international student','留学生ですか。','Are you an international student?'],
['一年生','いちねんせい','first-year student','わたしは一年生です。','I’m a first-year student.'],
['友達','ともだち','friend','大学の友達です。','We’re friends from university.'],
['今','いま','now','今、何時ですか。','What time is it now?'],
['何時','なんじ','what time','何時ですか。','What time is it?'],
['半','はん','half past','八時半です。','It’s eight thirty.'],
['英語','えいご','English language','英語の先生です。','I’m an English teacher.'],
['日本人','にほんじん','Japanese person','母は日本人です。','My mother is Japanese.'],
['大学生','だいがくせい','university student','兄は大学生です。','My older brother is a university student.'],
['電話番号','でんわばんごう','phone number','電話番号は何ですか。','What’s your phone number?'],
['高校生','こうこうせい','high school student','妹は高校生です。','My younger sister is a high school student.'],
['二年生','にねんせい','second-year student','ゆいさんは二年生です。','Yui is a second-year student.']
]
const dialogue=[
['Yui','はじめまして。ゆいです。','Nice to meet you. I’m Yui.'],
['Ren','はじめまして。れんです。','Nice to meet you. I’m Ren.'],
['Yui','れんさんは{一年生|いちねんせい}ですか。','Ren, are you a first-year student?'],
['Ren','はい、そうです。ゆいさんは？','Yes, I am. How about you, Yui?'],
['Yui','わたしは{二年生|にねんせい}です。','I’m a second-year student.'],
['Ren','{専攻|せんこう}は{何|なん}ですか。','What’s your major?'],
['Yui','{英語|えいご}です。','English.'],
['Ren','そうですか。よろしくおねがいします。','I see. It’s nice to meet you.']]
const activities=[
['Dialogue','Meet Yui and Ren','chat','sky',2],
['Vocabulary','18 words in context','cards','mint',4],
['Grammar','は, か and の','book','violet',5],
['Listening','Introductions and details','head','peach',3],
['Reading & writing','Hiragana in context','kana','blue',3],
['Lesson check','Mixed practice','checklist','rose',3]]
const course=['New Friends','Shopping','Making a Date','The First Date','A Trip to Okinawa','A Day in Robert’s Life','Family Picture','Barbecue','Kabuki','Winter Vacation Plans','After the Vacation','Feeling Ill']
const tracks=[['K01-01','New Friends · Dialogue I'],['K01-02','Dialogue I with pauses'],['W01-A','Match the picture'],['W01-B','Local times'],['W01-C','Phone numbers'],['W01-D','True or false']]
const question=(prompt,jp,choices,correct,why)=>({prompt,jp,choices,correct,why})
const arrange=(prompt,tiles,correct,why)=>({prompt,tiles,correct,why})
const type=(prompt,jp,correct,why)=>({prompt,jp,correct,why,type:true})
const explain=(label,title,body,jp,meaning,extra)=>({label,title,body,jp,meaning,extra})
const q=question
const units=[
[{dialogue:true},
q('Who is in their second year?','ゆいさんは、なんねんせいですか。',['First year','Second year','Third year'],1,'Yui says にねんせいです. に means two and ねんせい tells you the year of study.'),
q('What does Yui study?','ゆいさんの{専攻|せんこう}は？',['Japanese','English','Physics'],1,'She replies えいごです. The topic is already clear from Ren’s question.')],
words.map(([w,k,m,j,e],i)=>{const a=[m,words[(i+3)%18][2],words[(i+10)%18][2]];const shift=(i*5+1)%3;a.unshift(...a.splice(3-shift));return {...q('Choose the meaning','{'+w+'|'+k+'}',a,shift,j+'  ·  '+e),word:i}}),
[explain('Pattern 1 of 3','Introduce a topic','Use は after the person or thing you’re talking about. End the statement politely with です.','わたしは{学生|がくせい}です。','I’m a student.','Write the particle は but pronounce it “wa”. When the subject is obvious, 学生です is enough.'),
q('Complete the introduction','わたし［　］れんです。',['の','か','は'],2,'は marks わたし as the topic. Read this は as wa.'),
arrange('I’m a teacher.',['です','せんせい','わたし','は'],'わたしはせんせいです','Start with わたし, mark the topic with は, then add せんせいです.'),
explain('Pattern 2 of 3','Ask a question','Add か to the end of a polite statement to turn it into a question. The word order stays the same.','ゆいさんは{学生|がくせい}ですか。','Is Yui a student?','In an answer, はい、そうです confirms the statement. いいえ signals a negative answer.'),
q('Ask if Ren is a first-year student.','れんさんは{一年生|いちねんせい}です［　］。',['か','の','は'],0,'か comes after です to turn this statement into a question.'),
arrange('Are you a student?',['か','がくせい','です'],'がくせいですか','You can omit the topic when talking to someone directly.'),
explain('Pattern 3 of 3','Connect two nouns','Put の between two nouns. The first narrows down the second. It can describe a field of study, an affiliation or an owner.','{日本語|にほんご}の{先生|せんせい}です。','I’m a Japanese language teacher.','The final noun tells you what the phrase describes. 英語の先生 is a teacher of English. 先生の英語 means the teacher’s English.'),
q('I’m a student of Japanese.','わたしは にほんご［　］がくせいです。',['は','の','か'],1,'は already marks the topic. の connects the subject of study to the student.'),
arrange('Is this Ren’s friend?',['です','れんさん','か','ともだち','の'],'れんさんのともだちですか','れんさんの tells us whose friend. ですか finishes the question.')],
[{listen:true},
q('Who introduces himself first in Dialogue I?','',['Takeshi','Robert','Ken'],0,'Listen for きむら たけしです. The family name comes first.'),
q('What does Mary ask Takeshi?','',['Is he a teacher?','Is he an international student?','Is he a first-year student?'],1,'りゅうがくせい means international student. Listen for ですか at the end.'),
q('How does Takeshi describe his nationality?','',['American','Korean','Japanese'],2,'にほんじん means a Japanese person. The ending じん can indicate nationality.'),
q('What year is Takeshi in?','',['First','Fourth','Second'],1,'よねんせい means a fourth-year student. Listen for よ rather than よん here.')],
[explain('Hiragana','Read a short profile','Read the profile once without the translation. Look for the name, year and field of study.','はじめまして。あきです。だいがくの いちねんせいです。せんこうは にほんごです。','Nice to meet you. I’m Aki. I’m a first-year university student. My major is Japanese.','The long vowel in がくせい is written with い. In にほんご, the two small marks change こ to ご.'),
q('What year is Aki in?','だいがくの いちねんせいです。',['First year','Second year','Fourth year'],0,'いち means one. いちねんせい means a first-year student.'),
q('What is Aki’s major?','せんこうは にほんごです。',['Physics','English','Japanese'],2,'にほんご is the Japanese language.'),
type('Write “student” in hiragana.','学生','がくせい','The four kana are が, く, せ and い.'),
type('Write “Japanese language” in hiragana.','日本語','にほんご','Use ご with the two small voicing marks.'),
type('Write “teacher” in hiragana.','先生','せんせい','Use ん after the first せ and finish with い.')],
[q('Choose the most natural response.','お{名前|なまえ}は？',['えいごです。','あきです。','ごじです。'],1,'A name is expected. The full question is お名前は何ですか。'),
arrange('I’m a university student.',['だいがくせい','です','は','わたし'],'わたしはだいがくせいです','The topic わたし takes は. The noun だいがくせい is followed by です.'),
q('What does this person do?','わたしは {英語|えいご}の{先生|せんせい}です。',['Teach English','Study Japanese','Teach mathematics'],0,'先生 is the main noun. 英語の describes what this person teaches.'),
q('What time is it?','いま、しちじはんです。',['6:30','7:00','7:30'],2,'しちじ is seven o’clock. はん adds half an hour.'),
type('Type the missing question particle.','{大学生|だいがくせい}です［　］。','か','A polite question ends in ですか.'),
arrange('Is Yui a second-year student?',['か','です','ゆいさん','にねんせい','は'],'ゆいさんはにねんせいですか','Place the topic first and end with ですか.'),
q('Which phrase means “my friend”?','',['わたしはともだち','わたしのともだち','ともだちのわたし'],1,'Put the person before の and the relationship after it.')]]
units[0][1].prompt='What year is Yui in?'
