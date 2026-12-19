#!/usr/bin/env python3
"""Builds the shared header, footer and study sections into index.html (between the d: markers) and writes n5.html to n1.html.
Run from the repo root: python3 tools/build.py   (safe to run again)"""
import re,html
L=lambda m,j,e:f'<span data-l="my">{m}</span><span data-l="ja">{j}</span><span data-l="en">{e}</span>'
A='/app.html?from=home&amp;src=web&amp;'
# mark, title(my,ja,en), note(my,ja,en), link, pro
LEARN=[('あ',('ဟီရာဂါနာ','ひらがな','Hiragana'),('အသံထွက်နဲ့ ရေးနည်း','発音と書き方','Sounds and writing'),A+'go=hira',0),
('ア',('ခါတခါနာ','カタカナ','Katakana'),('အသံထွက်နဲ့ ရေးနည်း','発音と書き方','Sounds and writing'),A+'go=kata',0),
('語',('စကားလုံး','語彙','Vocabulary'),('N5 ကနေ N1 အထိ','N5からN1まで','From N5 to N1'),A+'tab=words&amp;jl=5&amp;jt=kotoba',0),
('漢',('ခန်းဂျီး','漢字','Kanji'),('ရေးနည်း၊ အသံ၊ အဓိပ္ပာယ်','書き順・読み・意味','Strokes, readings, meanings'),A+'tab=words&amp;jl=5&amp;jt=kanji',0),
('文',('သဒ္ဒါ','文法','Grammar'),('ဥပမာဝါကျနဲ့ ရှင်းပြ','例文つきの解説','Explained with examples'),A+'tab=words&amp;v=gram',0),
('話',('စကားပြော','会話','Dialog'),('နေရာအလိုက် ၂၅,၀၀၀ ကျော်','場面別に25,000文以上','25,000+ lines by situation'),A+'tab=talk',0),
('題',('ခေါင်းစဉ်အလိုက် စကားလုံး','テーマ別のことば','Words by topic'),('အစားအစာ၊ အလုပ်၊ ဆေးရုံ…','食べ物・仕事・病院など','Food, work, hospital…'),A+'tab=words',0),
('辞',('အဘိဓာန်','辞書','Dictionary'),('စကားလုံး ၁၀၀,၀၀၀ ကျော်','10万語以上','100,000+ words'),'/#dict',0)]
PRAC=[('問',('Quiz','クイズ','Quiz'),('စကားလုံး ဉာဏ်စမ်း','ことばのクイズ','Word quizzes'),A+'go=quiz',1),
('組',('စကားလုံးတွဲ','マッチング','Matching'),('အဓိပ္ပာယ်တူ တွဲပါ','意味を合わせる','Match words and meanings'),A+'go=match',1),
('並',('စာလုံးစီ','並べかえ','Scramble'),('စာလုံးတွေ စီပြီး ဖြေပါ','文字を並べる','Put the letters in order'),A+'go=scramble',1),
('書',('ကြားရာရေး','書き取り','Dictation'),('နားထောင်ပြီး ရေးပါ','聞いて書く','Listen and write'),A+'go=dictation',1),
('遊',('ဂိမ်းများ','ゲーム','Games'),('ကာနာနဲ့ ခန်းဂျီး ဂိမ်း','かな・漢字ゲーム','Kana and kanji games'),A+'go=games',0),
('読',('စာဖတ်','読み物','Reading'),('ဖတ်စာတိုများ','短い読み物','Short texts'),A+'go=reading',1),
('聞',('Podcast','ポッドキャスト','Podcast'),('နားထောင် လေ့ကျင့်ခန်း','聞く練習','Listening practice'),A+'go=podcast',1),
('敬',('ယဉ်ကျေးစကား','敬語','Polite Japanese'),('အလုပ်ခွင်သုံး 敬語','仕事で使う敬語','Keigo for work'),A+'go=keigo',1)]
JLPT=[('模',('စမ်းသပ် စာမေးပွဲ','模擬試験','Mock exams'),('N5 ကနေ N1 အထိ','N5からN1まで','N5 to N1'),A+'go=mock',1),
('読',('JLPT စာဖတ်','JLPT 読解','JLPT reading'),('အဆင့်အလိုက် ဖတ်စာ','レベル別の読解','Passages by level'),A+'tab=words&amp;jl=5&amp;jt=reading',0),
('聴',('JLPT နားထောင်','JLPT 聴解','JLPT listening'),('စကားဝိုင်း နားထောင်ပြီး ဖြေ','会話を聞いて答える','Listen and answer'),A+'tab=words&amp;jl=5&amp;jt=listening',0),
('点',('အမှတ်ယူနည်း','合格のコツ','Exam tips'),('စာမေးပွဲ ဖြေနည်း','試験のコツ','How to score'),A+'go=tips',1),
('制',('စာမေးပွဲ အကြောင်း','試験について','About the test'),('အချိန်၊ အောင်မှတ်','時間・合格点','Times and pass marks'),'/n5.html#exam',0)]
GROUPS=[('学',('လေ့လာ','学ぶ','Learn'),('စာလုံး၊ စကားလုံး၊ သဒ္ဒါ','文字・ことば・文法','Letters, words, grammar'),'#1F3A68',LEARN),
('練',('လေ့ကျင့်','練習','Practice'),('ဖြေရင်း မှတ်မိအောင်','解いて覚える','Answer to remember'),'#E3262B',PRAC),
('試',('JLPT','JLPT','JLPT'),('စာမေးပွဲ ပြင်ဆင်ရန်','試験対策','Get ready for the exam'),'#1B7F5C',JLPT)]
LOGO='<img src="/logo.svg" alt="" width="34" height="34"><span>Dok<i class="d-o">o</i>demo Nih<i class="d-o h">o</i>ngo</span>'
def menu(g):
    return f'<details><summary>{L(*g[1])}</summary><div class="d-pan" style="--c:{g[3]}">'+''.join(f'<a href="{u}"><em>{k}</em><span><b>{L(*t)}{" 👑" if p else ""}</b><small>{L(*n)}</small></span></a>' for k,t,n,u,p in g[4])+'</div></details>'
def header(home):
    cta='href="#start" data-pick="1"' if home else 'href="/#study"'
    return f'''<header id="hd" class="d-sh"><div class="d-in"><a class="d-logo" href="{"#top" if home else "/"}">{LOGO}</a>
<nav class="d-nav" aria-label="Menu">{''.join(menu(g) for g in GROUPS)}<a href="/#dict">{L("အဘိဓာန်","辞書","Dictionary")}</a><a href="/#pricing">Pro</a>
<details><summary>{L("အခြား","その他","More")}</summary><div class="d-pan">{''.join(f'<a href="{u}"><em>{k}</em><span><b>{L(*t)}</b><small>{L(*n)}</small></span></a>' for k,t,n,u in MORE)}</div></details></nav>
<span class="d-lang lang"><button type="button" data-set="my" class="on">မြန်မာ</button><button type="button" data-set="ja">日本語</button><button type="button" data-set="en">EN</button></span>
<a class="d-cta" {cta}>{L("လေ့လာမယ်","はじめる","Start")}</a><button type="button" class="d-bg" id="bg" aria-label="Menu" aria-expanded="false">☰</button></div></header>'''
MORE=[('暦',('မြန်မာ ပြက္ခဒိန်','ミャンマー暦','Myanmar calendar'),('ဥပုသ်နေ့၊ ရုံးပိတ်ရက်','祝日・行事','Holidays and festivals'),A+'tab=home&amp;p=calendar'),
('導',('အသုံးပြုနည်း','使い方','How to use'),('App နဲ့ website','アプリとサイト','App and website'),'/#guide'),
('能',('App ထဲမှာ ပါတာ','アプリの機能','In the app'),('ကတ်အားလုံး ကြည့်ရန်','すべてのカード','See every card'),'/#all'),
('試',('Android tester','Android テスター','Android testers'),('အစမ်းသုံး app ရယူနည်း','テスト版の入手','Get the test app'),'/#tester'),
('追',('Follow လုပ်ရန်','フォロー','Follow us'),('YouTube · Telegram · Facebook','YouTube・Telegram・Facebook','YouTube, Telegram, Facebook'),'/#follow'),
('我',('Dokodemo အကြောင်း','Dokodemoについて','About us'),('ဘယ်သူ လုပ်တာလဲ','運営者','Who makes it'),'/about.html')]
LV={5:(('အခြေခံ','入門','Beginner'),('ကာနာ ဖတ်တတ်ပြီး ကိုယ့်အကြောင်းကို ရိုးရိုး ပြောတတ်တဲ့ အဆင့်။','かなが読め、自分のことを簡単に話せるレベル。','You read kana and can say simple things about yourself.'),110,83),
4:(('အခြေခံ အထက်','初級','Elementary'),('ဖြည်းဖြည်း ပြောပေးရင် နေ့စဉ်စကားကို နားလည်တဲ့ အဆင့်။','ゆっくりなら日常の会話がわかるレベル。','You follow everyday talk when it is spoken slowly.'),200,76),
3:(('အလယ်အလတ်','中級','Intermediate'),('ပုံမှန်နှုန်းနဲ့ ပြောတဲ့ နေ့စဉ်စကားကို တော်တော်များများ နားလည်တဲ့ အဆင့်။','自然に近い速さの日常会話がだいたいわかるレベル。','You follow most daily conversation at near-natural speed.'),405,84),
2:(('အဆင့်မြင့်','中上級','Upper intermediate'),('သတင်းနဲ့ ဆောင်းပါး ဖတ်ပြီး အလုပ်ခွင်စကားကို လိုက်နိုင်တဲ့ အဆင့်။','ニュースや記事を読み、職場の会話についていけるレベル。','You read news and articles and keep up at work.'),739,161),
1:(('အမြင့်ဆုံး','上級','Advanced'),('ခက်တဲ့ စာနဲ့ ဟောပြောပွဲကိုပါ နားလည်တဲ့ အဆင့်။','難しい文章や講演も理解できるレベル。','You understand difficult writing and lectures.'),943,178)}
MM=lambda n:str(n).translate(str.maketrans('0123456789','၀၁၂၃၄၅၆၇၈၉'))
def footer():
    col=lambda g:f'<div><h3>{L(*g[1])}</h3><ul>'+''.join(f'<li><a href="{u}">{L(*t)}</a></li>' for _,t,_,u,_ in g[4])+'</ul></div>'
    lv='<div><h3>'+L('အဆင့်','レベル','Levels')+'</h3><ul>'+''.join(f'<li><a href="/n{n}.html">N{n}</a></li>' for n in (5,4,3,2,1))+'</ul></div>'
    return f'''<footer class="d-ft"><div class="d-fi"><div class="d-fg"><div><a class="d-logo" href="/">{LOGO}</a><p>{L("မြန်မာ ကျောင်းသားတွေအတွက် ဂျပန်စာ လေ့လာရေး website နဲ့ app။ N5 ကနေ N1 အထိ။","ミャンマーの学習者のための日本語学習サイトとアプリ。N5からN1まで。","A Japanese-learning website and app for Myanmar learners, from N5 to N1.")}</p>%s</div>{lv}{''.join(col(g) for g in GROUPS)}</div>
<div class="d-fb"><nav><a href="/about.html">About Us</a><a href="/privacy.html">Privacy Policy</a><a href="/delete-account.html">Delete account</a><a href="mailto:JapaneseDokodemo@gmail.com">Contact Us</a></nav>© 2026 Dokodemo Nihongo. All rights reserved. · dokodemonihongo.com<br>JMdict / KANJIDIC2 © EDRDG (CC BY-SA 4.0) · KanjiVG © Ulrich Apel (CC BY-SA 3.0)%s</div></div></footer>'''
def line():
    st=[('kana',A+'go=hira','あ',('ဟီရာဂါနာ・ခါတခါနာ','ひらがな・カタカナ','Hiragana &amp; katakana'),('စာလုံးနဲ့ အသံထွက်','文字と発音','Letters and sounds')),
    ('kotoba',A+'tab=words&amp;jl=5&amp;jt=kotoba','語',('N5 စကားလုံး','N5 語彙','N5 words'),('နေ့စဉ်သုံး စကားလုံးများ','毎日使うことば','Everyday vocabulary')),
    ('kanji',A+'tab=words&amp;jl=5&amp;jt=kanji','漢',('N5 ခန်းဂျီး','N5 漢字','N5 kanji'),('အသံ၊ အဓိပ္ပာယ်၊ ရေးနည်း','読み・意味・書き順','Readings, meanings, strokes')),
    ('listening',A+'tab=words&amp;jl=5&amp;jt=listening','聴',('N5 နားထောင်','N5 聴解','N5 listening'),('စကားဝိုင်း နားထောင်ပြီး ဖြေပါ','会話を聞いて答える','Listen and answer'))]
    return '<ol class="d-ln" id="sln">'+''.join(f'<li data-s="{k}"><a href="{u}"><em data-g="{g}" lang="ja">{g}</em><span class="x"><b>{L(*a)}</b><small>{L(*b)}</small></span><span class="d-st">{L("စမယ်","はじめる","Start")}</span></a></li>' for k,u,g,a,b in st)+'</ol>'
def levels(): return '<div class="d-lv">'+''.join(f'<a href="/n{n}.html"><img src="/lv{n}.webp" alt="JLPT N{n}" width="400" height="187" loading="lazy"><p>{L(*LV[n][1])}</p><i>{L("N%d အကြောင်း ကြည့်ရန် ›"%n,"N%dを見る ›"%n,"See N%d ›"%n)}</i></a>' for n in (5,4,3,2,1))+'</div>'
TD=(L("ယနေ့ လေ့လာရန်","今日の学習","Study today"),L("စကားလုံး ၁၊ ခန်းဂျီး ၁၊ သဒ္ဒါ ၁။ မနက်ဖြန် အသစ် ပြောင်းပါမယ်။","単語・漢字・文法をひとつずつ。明日は新しい内容に変わります。","One word, one kanji, one grammar point. New ones tomorrow."))
def study():
    ev='<div class="d-all">'+''.join(f'<div style="--c:{g[3]}"><h3><em lang="ja">{g[0]}</em><span>{L(*g[1])}<small>{L(*g[2])}</small></span></h3><ul>'+''.join(f'<li><a href="{u}"><b>{L(*t)}{" 👑" if p else ""}</b><small>{L(*n)}</small></a></li>' for _,t,n,u,p in g[4])+'</ul></div>' for g in GROUPS)+'</div>'
    return f'''<section class="d-s" id="study"><h2>{L("ဘယ်ကနေ စမလဲ","どこからはじめる？","Where do I start?")}</h2><p class="d-sub">{L("အစကနေ စမယ်ဆို ဒီလမ်းကြောင်းအတိုင်း သွားပါ။ Login မလိုပါ။","はじめての方はこの順番で。ログインは不要です。","New to Japanese? Follow this line. No login needed.")}</p>{line()}</section>
<section class="d-s" id="lvs"><h2>{L("ကိုယ့်အဆင့်ကို ရွေးပါ","レベルを選ぶ","Choose your level")}</h2><p class="d-sub">{L("JLPT အဆင့် ၅ ဆင့်ရှိပါတယ်။ N5 က အလွယ်ဆုံး၊ N1 က အခက်ဆုံးပါ။","JLPTは5つのレベル。N5がいちばんやさしく、N1がいちばん難しいです。","The JLPT has five levels. N5 is the easiest and N1 is the hardest.")}</p>{levels()}</section>
<section class="d-s" id="today"><h2>{TD[0]}</h2><p class="d-sub">{TD[1]}</p><div id="td" aria-live="polite"></div></section>
<section class="d-s" id="lines" style="padding-bottom:90px"><h2>{L("ဘာတွေ လေ့လာလို့ရလဲ","できること","What you can study")}</h2><p class="d-sub">{L("လိုင်း ၃ လိုင်း။ လေ့လာ၊ လေ့ကျင့်၊ ပြီးရင် JLPT ဖြေကြည့်ပါ။","3つの路線で。学んで、練習して、JLPTに挑戦。","Three lines: learn, practise, then try the JLPT.")}</p>{ev}<p class="d-key">{L("👑 = Pro အပိုင်း။ ရှေ့ပိုင်းကို အခမဲ့ ကြည့်လို့ရပါတယ်။","👑 = Proの内容。はじめの部分は無料で見られます。","👑 = part of Pro. You can preview the first part for free.")}</p></section>'''
# JLPT facts: jlpt.jp (test sections, results). Checked 2026-12-19.
V=('文字・語彙','စာလုံးနဲ့ စကားလုံး','Vocabulary');G=('文法・読解','သဒ္ဒါနဲ့ စာဖတ်','Grammar and reading');VG=('文字・語彙・文法・読解','စကားလုံး၊ သဒ္ဒါနဲ့ စာဖတ်','Vocabulary, grammar and reading');C=('聴解','နားထောင်','Listening')
EX={5:([(V,20),(G,40),(C,30)],80),4:([(V,25),(G,55),(C,35)],90),3:([(V,30),(G,70),(C,40)],95),2:([(VG,105),(C,50)],90),1:([(VG,110),(C,55)],100)}
def level(n):
    nm,ds,kj,gr=LV[n];ex,ps=EX[n];tot=sum(m for _,m in ex);a=A+f'tab=words&amp;jl={n}&amp;jt='
    cards=[('語',('စကားလုံး','語彙','Vocabulary'),('အသံထွက်နဲ့ မြန်မာအဓိပ္ပာယ်','発音とミャンマー語訳','With sound and meaning'),a+'kotoba'),
    ('漢',(f'ခန်းဂျီး {MM(kj)} လုံး',f'漢字 {kj}字',f'{kj} kanji'),('သင်ခန်းစာအလိုက် ရေးနည်းပါ','レッスン形式・書き順つき','In lessons, with stroke order'),a+'kanji'),
    ('文',(f'သဒ္ဒါ {MM(gr)} ခု',f'文法 {gr}項目',f'{gr} grammar points'),('ဥပမာဝါကျနဲ့ ရှင်းပြ','例文つき','Explained with examples'),A+f'tab=words&amp;v=gram&amp;gl={n}'),
    ('読',('စာဖတ်','読解','Reading'),('JLPT ပုံစံ လေ့ကျင့်ခန်း','JLPT形式の練習','JLPT-style practice'),a+'reading'),
    ('聴',('နားထောင်','聴解','Listening'),('နားထောင်ပြီး ဖြေပါ','聞いて答える','Listen and answer'),a+'listening'),
    ('模',('စမ်းသပ် စာမေးပွဲ 👑','模擬試験 👑','Mock exam 👑'),('အချိန်နဲ့ ဖြေကြည့်','時間を計って挑戦','Try it against the clock'),A+'go=mock')]
    ls='<div class="d-ls">'+''.join(f'<a href="{u}"><em lang="ja">{k}</em><span><b>{L(*t)}</b><small>{L(*s)}</small></span></a>' for k,t,s,u in cards)+'</div>'
    rows=''.join(f'<tr><td>{L(s[1],s[0],s[2])}</td><td>{L(MM(m)+" မိနစ်",str(m)+"分",str(m)+" min")}</td></tr>' for s,m in ex)
    if n>=4: pm=[(('စကားလုံး၊ သဒ္ဒါနဲ့ စာဖတ်','言語知識・読解','Language knowledge and reading'),38,120),(('နားထောင်','聴解','Listening'),19,60)]
    else: pm=[(('စကားလုံးနဲ့ သဒ္ဒါ','言語知識（文字・語彙・文法）','Language knowledge'),19,60),(('စာဖတ်','読解','Reading'),19,60),(('နားထောင်','聴解','Listening'),19,60)]
    prow=''.join(f'<tr><td>{L(*t)}</td><td>{x} / {y}</td></tr>' for t,x,y in pm)
    f1=(('ဂျပန်စာလုံး မဖတ်တတ်သေးဘူး။ ဘယ်ကနေ စရမလဲ။','文字が読めません。何から始めますか。','I can\'t read any Japanese. Where do I start?'),('ဟီရာဂါနာကို အရင်သင်ပါ။ ပြီးရင် ခါတခါနာ။ စာလုံးတစ်လုံးချင်း အသံနားထောင်ပြီး လိုက်ရေးပါ။ ကာနာ ရသွားရင် N5 စကားလုံးကို ဆက်ပါ။','まず、ひらがな。次にカタカナ。音を聞きながら書いて覚え、かなが読めたらN5の語彙へ進みます。','Learn hiragana first, then katakana. Listen to each letter and write it. Once you can read kana, move on to N5 words.')) if n==5 else ((f'N{n} ကို ဘယ်အချိန် စသင့်လဲ။',f'N{n}はいつ始めればいいですか。',f'When should I start N{n}?'),(f'N{n+1} စကားလုံးနဲ့ သဒ္ဒါကို အများစု နားလည်ပြီဆိုရင် စလို့ရပါပြီ။ မသေချာရင် N{n+1} စမ်းသပ်စာမေးပွဲကို အရင် ဖြေကြည့်ပါ။',f'N{n+1}の語彙と文法がだいたいわかったら始めどきです。迷ったらN{n+1}の模擬試験で確かめましょう。',f'Start when you understand most N{n+1} words and grammar. If you are not sure, try an N{n+1} mock exam first.'))
    sec=('နှစ်ပိုင်းလုံး' if n>=4 else 'သုံးပိုင်းလုံး');mn=' + '.join(str(m) for _,m in ex)
    FAQ=[f1,((f'N{n} အောင်ဖို့ ဘယ်နှမှတ် လိုလဲ။',f'N{n}の合格点は何点ですか。',f'What score do I need to pass N{n}?'),(f'စုစုပေါင်း ၁၈၀ မှာ {MM(ps)} မှတ် လိုပါတယ်။ ဒါ့အပြင် {sec} သတ်မှတ်ထားတဲ့ အနည်းဆုံးမှတ် ရရပါမယ်။ တစ်ပိုင်း မပြည့်ရင် စုစုပေါင်း များလည်း မအောင်ပါ။',f'180点満点中{ps}点以上が必要です。さらに各区分の基準点も必要で、ひとつでも届かないと合計点が高くても不合格です。',f'You need {ps} out of 180 in total. You also need the minimum in every section: miss one and you fail, even with a high total.')),
    ((f'N{n} စာမေးပွဲက ဘယ်လောက်ကြာလဲ။',f'N{n}の試験時間は？',f'How long is the N{n} exam?'),(f'ဖြေဆိုချိန် စုစုပေါင်း {MM(tot)} မိနစ် ({MM(mn)}) ပါ။ အပိုင်းတွေကြားက နားချိန် မပါသေးပါ။',f'解答時間は合計{tot}分（{mn}）です。休憩時間は含みません。',f'{tot} minutes of test time ({mn}). Breaks between sections are extra.')),
    (('JLPT ကို ဘယ်အချိန် ကျင်းပလဲ။','JLPTはいつありますか。','When is the JLPT held?'),('တစ်နှစ် ၂ ကြိမ်၊ ဇူလိုင်နဲ့ ဒီဇင်ဘာမှာ ကျင်းပပါတယ်။ ဂျပန်ပြင်ပက တချို့မြို့တွေမှာ တစ်နှစ် ၁ ကြိမ်ပဲ ရှိနိုင်ပါတယ်။ ကိုယ်ဖြေမယ့် မြို့ရဲ့ လျှောက်လွှာရက်ကို စစ်ပါ။','年2回、7月と12月です。海外では年1回だけの都市もあります。受験地の申込期間を確認してください。','Twice a year, in July and December. Some cities outside Japan hold it only once, so check the application dates for your city.')),
    ((f'N{n} အတွက် ခန်းဂျီး ဘယ်နှလုံး လိုလဲ။',f'N{n}に必要な漢字は何字ですか。',f'How many kanji do I need for N{n}?'),(f'JLPT က တရားဝင် စာရင်း မထုတ်ထားပါ။ Dokodemo ရဲ့ N{n} သင်ခန်းစာမှာတော့ ခန်းဂျီး {MM(kj)} လုံး ပါပါတယ်။',f'JLPTは公式の漢字リストを公開していません。DokodemoのN{n}レッスンには{kj}字あります。',f'The JLPT does not publish an official list. The Dokodemo N{n} lessons cover {kj} kanji.'))]
    fq=''.join(f'<details{" open" if i==0 else ""}><summary>{L(*q)}</summary><p>{L(*x)}</p></details>' for i,(q,x) in enumerate(FAQ))
    first=A+'go=hira' if n==5 else a+'kotoba'
    return f'''<!DOCTYPE html>
<html lang="my"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>JLPT N{n} · Dokodemo Nihongo – どこでも日本語</title>
<meta name="description" content="JLPT N{n} in Myanmar, Japanese and English: vocabulary, {kj} kanji, {gr} grammar points, reading, listening, test times and pass marks. Start free, no login.">
<link rel="canonical" href="https://dokodemonihongo.com/n{n}.html"><link rel="icon" href="/logo.svg" type="image/svg+xml"><meta name="theme-color" content="#ffffff">
<meta property="og:title" content="JLPT N{n} – Dokodemo Nihongo"><meta property="og:image" content="https://dokodemonihongo.com/lv{n}.webp"><meta property="og:url" content="https://dokodemonihongo.com/n{n}.html">
<link rel="stylesheet" href="/site.css?v=VER"></head>
<body class="d-p l-my">{header(0)}
<div class="d-hero"><div class="d-hi"><div class="d-crumb"><a href="/">Home</a> › JLPT</div><h1><b>N{n}</b>{L(*nm)}</h1><p>{L(*ds)}</p><a class="d-cta" href="{first}">{L("အခမဲ့ စလေ့လာမယ်","無料ではじめる","Start free")}</a></div></div>
<nav class="d-tabs" aria-label="JLPT"><div>{''.join(f'<a href="/n{x}.html"{" class=on aria-current=page" if x==n else ""}>N{x}</a>' for x in (5,4,3,2,1))}</div></nav>
<main><section class="d-s"><h2>{L(f"N{n} မှာ လေ့လာရမယ့်အရာ",f"N{n}で学ぶこと",f"What to study for N{n}")}</h2><p class="d-sub">{L("အပေါ်ကနေ အောက်ကို အစဉ်လိုက် လေ့လာရင် အဆင်ပြေဆုံးပါ။","上から順に進めるのがおすすめです。","Working from top to bottom is the easiest way.")}</p>{ls}</section>
<section class="d-s" id="today"><h2>{TD[0]} · N{n}</h2><p class="d-sub">{TD[1]}</p><div id="td" data-lv="{n}" aria-live="polite"></div></section>
<section class="d-s" id="exam"><h2>{L(f"JLPT N{n} စာမေးပွဲ",f"JLPT N{n} の試験",f"The JLPT N{n} exam")}</h2><p class="d-sub">{L("ဖြေဆိုချိန်နဲ့ အောင်မှတ်။","試験時間と合格点。","Test times and pass marks.")}</p>
<div class="d-cd"><strong id="cdn">–</strong><span>{L("ရက် လိုပါသေးတယ်","日","days to go")}<b><span data-l="my" data-cd="my"></span><span data-l="ja" data-cd="ja"></span><span data-l="en" data-cd="en"></span></b>{L("နောက် JLPT ရက် (ခန့်မှန်း၊ တရားဝင် ကြေညာချက်ကို စစ်ပါ)","次のJLPT（予想。公式発表をご確認ください）","Next JLPT (expected; check the official announcement)")}</span></div>
<div class="d-2"><table class="d-tb"><thead><tr><th>{L("အပိုင်း","科目","Section")}</th><th>{L("အချိန်","時間","Time")}</th></tr></thead><tbody>{rows}</tbody><tfoot><tr><td>{L("စုစုပေါင်း","合計","Total")}</td><td>{L(MM(tot)+" မိနစ်",str(tot)+"分",str(tot)+" min")}</td></tr></tfoot></table>
<table class="d-tb"><thead><tr><th>{L("အမှတ်ပေးပိုင်း","得点区分","Scoring section")}</th><th>{L("အနည်းဆုံး / အပြည့်","基準点 / 満点","Minimum / full")}</th></tr></thead><tbody>{prow}</tbody><tfoot><tr><td>{L("အောင်မှတ်","合格点","Pass mark")}</td><td>{ps} / 180</td></tr></tfoot></table></div>
<p class="d-src">{L("ရင်းမြစ်","出典","Source")}: <a href="https://www.jlpt.jp/" target="_blank" rel="noopener">jlpt.jp</a> (2026-12)</p></section>
<section class="d-s d-fq" id="faq"><h2>{L("မေးလေ့ရှိတဲ့ မေးခွန်းများ","よくある質問","Common questions")}</h2><div style="margin-top:16px">{fq}</div></section></main>
{footer()%("","")}
<script src="/site.js?v=VER"></script></body></html>
'''
def put(t,k,v):
    a,b=f'<!--d:{k}-->',f'<!--/d:{k}-->';assert t.count(a)==1 and t.count(b)==1,k
    i=t.index(a)+len(a);return t[:i]+v+t[t.index(b):]
if __name__=='__main__':
    VER='1'
    t=open('index.html',encoding='utf8',newline='').read()
    old=re.search(r'<!--d:soc-->(.*?)<!--/d:soc-->',t,re.S).group(0);crd=re.search(r'<!--d:crd-->(.*?)<!--/d:crd-->',t,re.S).group(0)
    t=put(t,'head',header(1));t=put(t,'study',study());t=put(t,'foot',footer()%(old,crd))
    t=re.sub(r'/site\.(css|js)\?v=\w+',lambda m:f'/site.{m[1]}?v={VER}',t)
    open('index.html','w',encoding='utf8',newline='').write(t)
    for n in LV: open(f'n{n}.html','w',encoding='utf8').write(level(n).replace('v=VER','v='+VER))
