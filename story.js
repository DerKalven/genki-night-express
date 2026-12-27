// IDs point to the existing question bank. Each set belongs to one scene.
const scenesU1 = [
 {
  title:'Under one umbrella', art:'rain', topic:'Greetings & first questions', where:'Campus gate',
  alt:'Mary tucks her damp slip into a green notebook as Takeshi holds the umbrella at the campus gate.',
  lead:'On the eve of orientation, a gust sends Mary’s welcome slip flying. A stranger catches it. By the time he hands it back, the rain has started.',
  ids:'td1', lesson:'ですか', point:'A question can be this short',note:'Mary could say たけしさんは りゅうがくせいですか。 They both know who she means, so she starts with りゅうがくせい. Listen for か at the end.',
  example:'{留学生|りゅうがくせい}ですか。',meaning:'Are you an international student?', extra:3
 },
 {
  title:'The microphone is on',art:'intro',topic:'Nationality, year & age',where:'Lecture hall',
  alt:'Mary cups an ear beside the microphone at the lectern.',
  lead:'The next morning, Mary hears “Next, please.” She looks down at her rain-spotted notes. The microphone squeals. Takeshi nods from the back row, and she starts again.',
  ids:'td2 tp0 tp1 tp2 w1 tintro',lesson:'X は Y です',point:'Introduce a person',note:'Put the topic before は, pronounced wa. Give the description before です. Add じん to a country for nationality, ねんせい for a school year, or さい for age. Listen for よねんせい and はたち (age 20).',
  example:'メアリーさんは{二年生|にねんせい}です。',meaning:'Mary is a second-year student.', extra:1
 },
 {
  title:'One coin, four friends',art:'courtyard',topic:'Questions with か',where:'Student cafeteria',
  alt:'Mary stops a rolling can while Takeshi retrieves another from the machine behind Sora and Robert.',
  lead:'Takeshi puts in one coin. The machine won’t stop. As he tries to catch the cans, Sora and Robert start laughing too. Suddenly everyone has a drink.',
  ids:'tqa w2 task0 task1 tfamily',lesson:'何 ＋ counter',point:'Ask for a missing detail',note:'Use なんねんせい for a year in school and なんさい for age. To check a guess, replace the question word with your guess and keep ですか. In a short reply, the topic can stay unspoken.',
  example:'ソラさんは{何年生|なんねんせい}ですか。',meaning:'What year is Sora in?',extra:0,
  lines:[['メアリー','ソラさんも{留学生|りゅうがくせい}ですか。','Are you an international student too, Sora?'],['ソラ','はい。{韓国人|かんこくじん}です。','Yes. I’m Korean.'],['メアリー','{何年生|なんねんせい}ですか。','What year are you in?'],['ソラ','{三年生|さんねんせい}です。ロバートさんは？','Third year. How about you, Robert?'],['ロバート','{四年生|よねんせい}です。','I’m a fourth-year student.']],
  gloss:'も means “also.” It takes the place of は here.'
 },
 {
  title:'Quiet in the stacks',art:'archive',topic:'Majors, schools & の',where:'Automated library',
  alt:'Mary notices a small robot watching as Takeshi turns a page in the atlas.',
  lead:'A green book slides out of the return chute. Takeshi opens it to a map of the old city. Mary leans closer. A little light blinks between the shelves. The library robot is listening.',
  ids:'tno tschool tmajor w3 tuni',lesson:'Noun の noun',point:'Look at the last noun first',note:'The final noun says what the phrase is about. In にほんごのせんせい the person is a teacher. In せんせいのにほんご the subject is the teacher’s Japanese. The same pattern connects a student to a school.',
  example:'さくら{大学|だいがく}の{学生|がくせい}です。',meaning:'I’m a student at Sakura University.',extra:2,
  lines:[['メアリー','たけしさんの{専攻|せんこう}は{何|なん}ですか。','Takeshi, what’s your major?'],['たけし','{歴史|れきし}です。メアリーさんは？','History. What about you, Mary?'],['メアリー','{日本語|にほんご}です。','Japanese.'],['たけし','あっ、{日本語|にほんご}の{先生|せんせい}です。','Oh, there’s our Japanese teacher!']],
  gloss:'さん follows someone else’s name. Use 先生 after a teacher’s name instead of さん.'
 },
 {
  title:'A train too late',art:'phone',topic:'Time & phone numbers',where:'Monorail platform',
  alt:'Mary holds a slip of paper in the phone booth as the monorail pulls away.',
  lead:'The train doors slide shut a second too soon. Mary finds a payphone and calls the number on her orientation slip. Has she missed the recording session too?',
  ids:'tclock tmap tphone w4 w6b w6c',lesson:'何時 ・ 何番',point:'Tell time and exchange numbers',note:'Put ごぜん (AM) or ごご (PM) before the hour. Add じ for o’clock and はん for half past. Remember よじ, しちじ and くじ. In a phone number, read the digits separately and say の between groups.',
  example:'{午後|ごご}{四時半|よじはん}です。',meaning:'It’s 4:30 PM.',
  lines:[['メアリー','すみません。いま、{何時|なんじ}ですか。','Excuse me. What time is it now?'],['たけし','{午後|ごご}{四時半|よじはん}です。','It’s 4:30 PM.'],['メアリー','ろくおんは{五時|ごじ}ですか。','Is the recording at five?'],['たけし','はい、そうです。','Yes, that’s right.'],['メアリー','よかった！','What a relief!']],
  gloss:'ろくおん means “recording.” Mary still has half an hour.'
 },
 {
  title:'Side A, take two',art:'tape',topic:'Listening & interviews',where:'Language lab',
  alt:'Takeshi rewinds a cassette with a pencil while Mary puts on her headphones.',
  lead:'Mary makes it with a minute to spare. The students each get one side of a cassette. On her first take Mary gives her name, then forgets the rest. Takeshi rewinds the tape.',
  ids:'w6a w6d tfinal w5',lesson:'はじめまして',point:'Build a first introduction',note:'Begin with はじめまして. Say your name, then choose a detail about your school, year or major. Close with よろしくおねがいします. Try a fictional identity in the interview exercises.',
  example:'はじめまして。きむら たけしです。',meaning:'Nice to meet you. I’m Takeshi Kimura.',
  lines:[['たけし','お{名前|なまえ}は？','Your name?'],['メアリー','メアリー・ハートです。','I’m Mary Hart.'],['たけし','{専攻|せんこう}は{何|なん}ですか。','What’s your major?'],['メアリー','{日本語|にほんご}です。たけしさんは？','Japanese. How about you, Takeshi?'],['たけし','えっ、わたしですか。','Wait, me?']],
  gloss:'A topic followed by は and rising intonation can return a question. Mary has turned the interview around.'
 },
 {
  title:'One beat of silence',art:'kana',topic:'Hiragana & dictation',where:'Writing console',
  alt:'Mary taps the glass console and picks up her stylus.',
  lead:'On playback, two words seem identical. Mary slows the tape and taps the rhythm on the glass. The second word has one extra beat. She reaches for the stylus.',
  ids:'tshape wk0 wk1 tnames wk2 wk3 wk4 tdots wy1 wy2 tsmall wy3 wy4 wy5 wy6 tlong wy7 wy8 torder',lesson:'っ ・ ゃ ・ ゅ ・ ょ',point:'Listen for the beat',note:'Small っ takes a beat before the next consonant. A small ゃ, ゅ or ょ combines with the preceding kana into one beat. A long vowel takes an extra beat. Two marks can turn か into が, and a small circle turns は into ぱ.',
  example:'さか　／　さっか',meaning:'slope / writer', extra:4,
  lines:[['メアリー','さか？','A slope?'],['たけし','いいえ、さっかです。','No, a writer.'],['メアリー','あっ、さっか！','Oh, a writer!']],
  gloss:'Tap twice for さ・か and three times for さ・っ・か. Switch to the writing pad in the hiragana sets to trace or write from memory.'
 },
 {
  title:'A postcard home',art:'postcard',topic:'Reading & self-introduction',where:'Student residence',
  alt:'Mary sits on the edge of her bed with a postcard and looks out over the bay.',
  lead:'Back in her room, Mary turns over the damp orientation slip. On the back she writes a message home. The last words she puts down before falling asleep are the names of three new friends.',
  ids:'tread twrite',lesson:'あたらしい ともだち',point:'Write your version of the day',note:'First read the five profiles and find the words for school, job and major. Then use the final writing task to introduce yourself. Try reading it once without the English.',
  example:'わたしの{友達|ともだち}です。',meaning:'They’re my friends.',extra:5,
  lines:[['メアリー','おげんきですか。わたしは げんきです。たけしさん、ソラさん、ロバートさんは わたしの あたらしい{友達|ともだち}です。','How are you? I’m doing well. Takeshi, Sora and Robert are my new friends.']],
  gloss:'Japanese nouns can refer to one or more people. Here, ともだち refers to all three.'
 }
].map((s,i)=>({...s,i,groups:s.ids.split(' ').map(id=>bookGroups.find(g=>g.id===id))}))


// Optional comprehension questions are kept separate from both books' progress.
const selfChecks = [
 ['What does Mary want to know when she says なんねんせいですか。',['His age','His year in school','His major'],1,'なんねんせい asks about a school year. よねんせい means fourth year.'],
 ['Which sentence matches Mary’s introduction?',['せんこうは にほんごです。','いちねんせいです。','にじゅうにさいです。'],0,'Mary is nineteen, in her second year, and studying Japanese.'],
 ['Who is in the same year as Takeshi?',['メアリーさん','ソラさん','ロバートさん'],2,'Robert and Takeshi both say よねんせいです。'],
 ['Which subject does Takeshi study?',['日本語','歴史','英語'],1,'れきし means history. Mary studies にほんご.'],
 ['What time is the recording scheduled for?',['4:00 PM','4:30 PM','5:00 PM'],2,'The call takes place at よじはん. The recording starts at ごじ.'],
 ['What does Mary do when she says たけしさんは？',['Asks the same question back','Ends her introduction','Asks his age'],0,'The last topic was 専攻 (major). Context supplies the rest of the question.'],
 ['Which word means a writer?',['さか','さっか','さっき'],1,'The small っ adds a beat. Without it, さか means a slope.'],
 ['How does Mary describe the three students?',['せんせい','かぞく','あたらしいともだち'],2,'あたらしい means new. ともだち can refer to one friend or several.']
]
