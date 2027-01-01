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
('部',('အစိတ်အပိုင်း (部首)','部首','Radicals'),('အဓိပ္ပာယ်နဲ့ ခန်းဂျီးများ','意味と漢字','Meanings and kanji'),'/bushu.html',0),
('漢',('ခန်းဂျီး','漢字','Kanji'),('ရေးနည်း၊ အသံ၊ အဓိပ္ပာယ်','書き順・読み・意味','Strokes, readings, meanings'),A+'tab=words&amp;jl=5&amp;jt=kanji',0),
('路',('ခန်းဂျီးနဲ့ စကားလုံး မြေပုံ','漢字とことばの路線図','Kanji and word map'),('ဆက်နွှယ်တဲ့ စကားလုံးတွေ တစ်ခါတည်း','つながりで覚える','See how words connect'),'/map.html',0),
('文',('သဒ္ဒါ','文法','Grammar'),('ဥပမာဝါကျနဲ့ ရှင်းပြ','例文つきの解説','Explained with examples'),A+'tab=words&amp;v=gram',0),
('話',('စကားပြော','会話','Dialog'),('နေရာအလိုက် ၂၅,၀၀၀ ကျော်','場面別に25,000文以上','25,000+ lines by situation'),A+'tab=talk',0),
('歌',('Music · သီချင်း','ミュージック','Music'),('Video ကြည့်ရင်း ဂျပန်စာ လေ့လာ','動画で日本語を学ぶ','Learn with music videos'),'/music.html',0),
('緬',('Burmix · မြန်မာသီချင်း','Burmix','Burmix'),('မြန်မာသီချင်းနဲ့ ဂျပန်စကား','ミャンマーの歌と日本語','Myanmar songs and Japanese'),'/burmix.html',0),
('題',('ခေါင်းစဉ်အလိုက် စကားလုံး','テーマ別のことば','Words by topic'),('အစားအစာ၊ အလုပ်၊ ဆေးရုံ…','食べ物・仕事・病院など','Food, work, hospital…'),A+'tab=words',0),
('辞',('အဘိဓာန်','辞書','Dictionary'),('စကားလုံး ၁၀၀,၀၀၀ ကျော်','10万語以上','100,000+ words'),'/#dict',0)]
PRAC=[('題',('မေးခွန်း လေ့ကျင့်ခန်း','無料クイズ','Free quizzes'),('ခန်းဂျီး၊ စကားလုံး၊ သဒ္ဒါ၊ နားထောင်','漢字・ことば・文法・聞き取り','Kanji, words, grammar, listening'),'/quiz.html',0),
('復',('Review ကတ်များ','復習カード','Review cards'),('မေ့ခါနီးမှာ ပြန်လာမယ်','忘れるころに出てくる','They come back before you forget'),'/review.html',0),
('問',('Quiz','クイズ','Quiz'),('စကားလုံး ဉာဏ်စမ်း','ことばのクイズ','Word quizzes'),A+'go=quiz',1),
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
LOGO='<img src="/logo.svg" alt="" width="34" height="34"><span class="d-lt"><span>Dok<i class="d-o">o</i>demo Nih<i class="d-o h">o</i>ngo</span><small lang="ja">どこでも日本語</small></span>'
COPY='<div class="d-cp"><img src="/logo.svg" alt="Dokodemo Nihongo logo" width="36" height="36"><div>© 2026 Dokodemo Nihongo. All rights reserved.</div></div>'
from PIL import Image
def doko(k,m='',j='',e='',c='',h=''):
    """Doko Sensei as a tappable picture. k = file name in /doko, then his line in my/ja/en."""
    w,hh=Image.open(f'doko/{k}.webp').size
    return f'<button type="button" class="dk{c}" aria-label="ドコ先生"{f' style="--h:{h}px"' if h else ""}>'+(f'<span class="sy" aria-live="polite">{L(m,j,e)}</span>' if m else '')+f'<img src="/doko/{k}.webp" width="{w}" height="{hh}" alt="" loading="lazy"></button>'
DK={'study':('point','ဒီကနေ စမယ်!','ここからスタート！','Start here!'),'lvs':('ask','ဘယ်အဆင့်လဲ?','どのレベルかな？','Which level are you?'),
'today':('brush','ဒီနေ့ တစ်လုံးတော့ မှတ်မယ်နော်','今日もひとつ覚えよう','Let’s learn one today'),'lines':('books','အကုန် ပြင်ထားပေးတယ်','ぜんぶ用意したよ','I have it all ready'),
'pricing':('master','Pro နဲ့ဆို အကုန်ပွင့်တယ်','Proなら全部使えるよ','Pro opens everything'),'all':('jump','တစ်ခုချင်း နှိပ်ကြည့်နော်','タップしてみて！','Tap one and see'),
'exam':('exam','အချိန်ကို သတိထားနော်','時間配分に気をつけて','Watch the clock'),'faq':('idea','မေးချင်တာ ဖြေပေးမယ်','質問に答えるよ','I’ll answer that'),'less':('thumb','အပေါ်ကနေ စလိုက်','上から順番にね','Start from the top')}
LVD={5:'egg',4:'read',3:'listen',2:'fight',1:'trophy'}
def heads(t):
    """Puts Doko Sensei beside each section heading listed in DK (safe to run again)."""
    def f(m):
        k=m[2]
        if k not in DK: return m[0]
        return m[1]+'<div class="dk-h"><div>'+m[3]+'</div>'+doko(*DK[k])+'</div>'
    return re.sub(r'(<section (?:class="d-s[^"]*" id="(\w+)"|id="all" class="d-s") ?>)(<h2>.*?</h2>(?:<p class="d-sub">.*?</p>)?)',lambda m:f(m) if m[2] else m[1]+'<div class="dk-h"><div>'+m[3]+'</div>'+doko(*DK['all'])+'</div>',t,flags=re.S)
SKIP=re.compile(r'(<!--.*?-->|<(script|style|svg|title|textarea|option)\b.*?</\2>|<(?:"[^"]*"|\'[^\']*\'|[^"\'>])*>)',re.S|re.I)
def red(t):
    """Every visible "Dokodemo" gets the red o (safe to run again). Inside emails, @names and addresses only the letter is red, so they stay readable."""
    out=[];i=0
    def f(m):
        w=m[0];pre=m.string[max(0,m.start()-1):m.start()];post=m.string[m.end():m.end()+1]
        tight=w[0]=='d' or re.match(r'[A-Za-z0-9@/._]',pre) or re.match(r'[A-Za-z0-9@/_]',post)
        return f'{w[:3]}<dk-r>o</dk-r>demo' if tight else '<dk-w>Dok<dk-o>o</dk-o>demo</dk-w>'
    for m in SKIP.finditer(t): out.append(re.sub('[Dd]okodemo',f,t[i:m.start()]));out.append(m[0]);i=m.end()
    out.append(re.sub('[Dd]okodemo',f,t[i:]))
    return re.sub(r'(demo</(?:dk-w|span)>) Nihongo(?![A-Za-z])',r'\1 <dk-w>Nih<dk-o class="h">o</dk-o>ngo</dk-w>',''.join(out))
def menu(g):
    return f'<details><summary>{L(*g[1])}</summary><div class="d-pan" style="--c:{g[3]}">'+''.join(f'<a href="{u}"><em>{k}</em><span><b>{L(*t)}{" 👑" if p else ""}</b><small>{L(*n)}</small></span></a>' for k,t,n,u,p in g[4])+'</div></details>'
def header(home):
    cta='href="#start" data-pick="1"' if home else 'href="/#study"'
    return f'''<header id="hd" class="d-sh"><div class="d-in"><a class="d-logo" href="{"#top" if home else "/"}">{LOGO}</a>
<nav class="d-nav" aria-label="Menu">{''.join(menu(g) for g in GROUPS)}<a href="/#dict">{L("အဘိဓာန်","辞書","Dictionary")}</a><a href="/#pricing">Pro</a>
<details><summary>{L("အခြား","その他","More")}</summary><div class="d-pan">{''.join(f'<a href="{u}"><em>{k}</em><span><b>{L(*t)}</b><small>{L(*n)}</small></span></a>' for k,t,n,u in MORE)}</div></details></nav>
<span class="d-lang lang"><button type="button" data-set="my" class="on">မြန်မာ</button><button type="button" data-set="ja">日本語</button><button type="button" data-set="en">EN</button></span>
<details class="d-fu" id="fu"><summary aria-label="Furigana"><small lang="ja">かん</small><span lang="ja">漢</span></summary><div class="d-fp"></div></details><a class="d-cta" {cta}>{L("လေ့လာမယ်","はじめる","Start")}</a><button type="button" class="d-bg" id="bg" aria-label="Menu" aria-expanded="false">☰</button></div></header>'''
MORE=[('我',('ကိုယ့်စာမျက်နှာ','マイページ','My page'),('သိမ်းထားတာ၊ အစီအစဉ်၊ ရမှတ်','保存・プラン・記録','Saved words, plan, scores'),'/me.html'),
('暦',('မြန်မာ ပြက္ခဒိန်','ミャンマー暦','Myanmar calendar'),('ဥပုသ်နေ့၊ ရုံးပိတ်ရက်','祝日・行事','Holidays and festivals'),A+'tab=home&amp;p=calendar'),
('導',('အသုံးပြုနည်း','使い方','How to use'),('App နဲ့ website','アプリとサイト','App and website'),'/#guide'),
('能',('App ထဲမှာ ပါတာ','アプリの機能','In the app'),('ကတ်အားလုံး ကြည့်ရန်','すべてのカード','See every card'),'/#all'),
('試',('Android tester','Android テスター','Android testers'),('အစမ်းသုံး app ရယူနည်း','テスト版の入手','Get the test app'),'/#tester'),
('追',('Follow လုပ်ရန်','フォロー','Follow us'),('YouTube · Telegram · Facebook','YouTube・Telegram・Facebook','YouTube, Telegram, Facebook'),'/#follow'),
('我',('Dokodemo Nihongo အကြောင်း','Dokodemo Nihongoについて','About Dokodemo Nihongo'),('ဘယ်သူ လုပ်တာလဲ','運営者','Who makes it'),'/about.html')]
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
<div class="d-fb dk-c">{doko("wave","မနက်ဖြန်လည်း လာခဲ့နော်!","また明日ね！","See you tomorrow!")}<nav><a href="/about.html">About Us</a><a href="/privacy.html">Privacy Policy</a><a href="/delete-account.html">Delete account</a><a href="mailto:JapaneseDokodemo@gmail.com">Contact Us</a></nav>{COPY}%s</div></div></footer>'''
def line():
    st=[('kana',A+'go=hira','あ',('ဟီရာဂါနာ・ခါတခါနာ','ひらがな・カタカナ','Hiragana &amp; katakana'),('စာလုံးနဲ့ အသံထွက်','文字と発音','Letters and sounds')),
    ('kotoba',A+'tab=words&amp;jl=5&amp;jt=kotoba','語',('N5 စကားလုံး','N5 語彙','N5 words'),('နေ့စဉ်သုံး စကားလုံးများ','毎日使うことば','Everyday vocabulary')),
    ('kanji',A+'tab=words&amp;jl=5&amp;jt=kanji','漢',('N5 ခန်းဂျီး','N5 漢字','N5 kanji'),('အသံ၊ အဓိပ္ပာယ်၊ ရေးနည်း','読み・意味・書き順','Readings, meanings, strokes')),
    ('listening',A+'tab=words&amp;jl=5&amp;jt=listening','聴',('N5 နားထောင်','N5 聴解','N5 listening'),('စကားဝိုင်း နားထောင်ပြီး ဖြေပါ','会話を聞いて答える','Listen and answer'))]
    return '<ol class="d-ln" id="sln">'+''.join(f'<li data-s="{k}"><a href="{u}"><em data-g="{g}" lang="ja">{g}</em><span class="x"><b>{L(*a)}</b><small>{L(*b)}</small></span><span class="d-st">{L("စမယ်","はじめる","Start")}</span></a></li>' for k,u,g,a,b in st)+'</ol>'
def levels(): return '<div class="d-lv">'+''.join(f'<a href="/n{n}.html"><img src="/lv{n}.webp" alt="JLPT N{n}" width="400" height="187" loading="lazy"><img class="dk-s" src="/doko/{LVD[n]}.webp" alt="" loading="lazy"><p>{L(*LV[n][1])}</p><i>{L("N%d အကြောင်း ကြည့်ရန် ›"%n,"N%dを見る ›"%n,"See N%d ›"%n)}</i></a>' for n in (5,4,3,2,1))+'</div>'
TD=(L("ယနေ့ လေ့လာရန်","今日の学習","Study today"),L("စကားလုံး ၁၊ ခန်းဂျီး ၁၊ သဒ္ဒါ ၁။ မနက်ဖြန် အသစ် ပြောင်းပါမယ်။","単語・漢字・文法をひとつずつ。明日は新しい内容に変わります。","One word, one kanji, one grammar point. New ones tomorrow."))
def study():
    ev='<div class="d-all">'+''.join(f'<div style="--c:{g[3]}"><h3><em lang="ja">{g[0]}</em><span>{L(*g[1])}<small>{L(*g[2])}</small></span></h3><ul>'+''.join(f'<li><a href="{u}"><b>{L(*t)}{" 👑" if p else ""}</b><small>{L(*n)}</small></a></li>' for _,t,n,u,p in g[4])+'</ul></div>' for g in GROUPS)+'</div>'
    return f'''<section class="d-s" id="study"><h2>{L("ဘယ်ကနေ စမလဲ","どこからはじめる？","Where do I start?")}</h2><p class="d-sub">{L("အစကနေ စမယ်ဆို ဒီလမ်းကြောင်းအတိုင်း သွားပါ။","はじめての方はこの順番で。","New to Japanese? Follow this line.")}</p>{line()}</section>
<section class="d-s" id="lvs"><h2>{L("ကိုယ့်အဆင့်ကို ရွေးပါ","レベルを選ぶ","Choose your level")}</h2><p class="d-sub">{L("JLPT အဆင့် ၅ ဆင့်ရှိပါတယ်။ N5 က အလွယ်ဆုံး၊ N1 က အခက်ဆုံးပါ။","JLPTは5つのレベル。N5がいちばんやさしく、N1がいちばん難しいです。","The JLPT has five levels. N5 is the easiest and N1 is the hardest.")}</p>{levels()}</section>
<section class="d-s" id="today"><h2>{TD[0]}</h2><p class="d-sub">{TD[1]}</p><div id="td" aria-live="polite"></div></section>
<section class="d-s" id="lines" ><h2>{L("ဘာတွေ လေ့လာလို့ရလဲ","できること","What you can study")}</h2><p class="d-sub">{L("လိုင်း ၃ လိုင်း။ လေ့လာ၊ လေ့ကျင့်၊ ပြီးရင် JLPT ဖြေကြည့်ပါ။","3つの路線で。学んで、練習して、JLPTに挑戦。","Three lines: learn, practise, then try the JLPT.")}</p>{ev}<p class="d-key">{L("👑 = Pro အပိုင်း။ ရှေ့ပိုင်းကို အခမဲ့ ကြည့်လို့ရပါတယ်။","👑 = Proの内容。はじめの部分は無料で見られます。","👑 = part of Pro. You can preview the first part for free.")}</p></section>'''
# JLPT facts: jlpt.jp (test sections, results). Checked 2026-12-19.
V=('文字・語彙','စာလုံးနဲ့ စကားလုံး','Vocabulary');G=('文法・読解','သဒ္ဒါနဲ့ စာဖတ်','Grammar and reading');VG=('文字・語彙・文法・読解','စကားလုံး၊ သဒ္ဒါနဲ့ စာဖတ်','Vocabulary, grammar and reading');C=('聴解','နားထောင်','Listening')
EX={5:([(V,20),(G,40),(C,30)],80),4:([(V,25),(G,55),(C,35)],90),3:([(V,30),(G,70),(C,40)],95),2:([(VG,105),(C,50)],90),1:([(VG,110),(C,55)],100)}
XML='<script>(function(){try{var d=new Date(),m=d.getMonth(),a=d.getDate(),q=(location.search.match(/[?&]fes=(xm|ye|n1|ind)/)||[])[1]||(/[?&]xmas=1/.test(location.search)?\'xm\':\'\'),s=q||(m===11?(a<26?\'xm\':\'ye\'):m===0&&a<8?(a===4?\'ind\':\'n1\'):\'\'),g=s===\'xm\'?\'xm\':\'ny\',k=\'dk.\'+g,o=0;window.XMD=s;window.XMY=d.getFullYear()+(q&&q!=="xm"&&q!=="ye"&&m>0?1:0);if(!s)return;try{if(q)localStorage.removeItem(k);o=localStorage.getItem(k)===\'0\'}catch(e){}if(!o){var c=document.documentElement.classList;c.add(\'fes\',g);c.add(s);document.write(\'<link rel="stylesheet" href="/\'+g+\'/\'+g+\'.css?v=VER">\')}}catch(e){}})()</script>'  # seasonal look
def level(n,crd):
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
<link rel="stylesheet" href="/site.css?v=VER"><link rel="stylesheet" href="/doko/doko.css?v=VER"><link rel="stylesheet" href="/map/map.css?v=VER">{XML}</head>
<body class="d-p l-my">{header(0)}
<div class="d-hero"><div class="d-hi"><div class="d-crumb"><a href="/">Home</a> › JLPT</div><h1><b>N{n}</b>{L(*nm)}</h1><p>{L(*ds)}</p><a class="d-cta" href="{first}">{L("အခမဲ့ စလေ့လာမယ်","無料ではじめる","Start free")}</a>{doko(LVD[n],*LVT[n],h=230)}</div></div>
<nav class="d-tabs" aria-label="JLPT"><div>{''.join(f'<a href="/n{x}.html"{" class=on aria-current=page" if x==n else ""}>N{x}</a>' for x in (5,4,3,2,1))}</div></nav>
<div class="d-ly">{side("",n)}<main><section class="d-s" id="less"><h2>{L(f"N{n} မှာ လေ့လာရမယ့်အရာ",f"N{n}で学ぶこと",f"What to study for N{n}")}</h2><p class="d-sub">{L("အပေါ်ကနေ အောက်ကို အစဉ်လိုက် လေ့လာရင် အဆင်ပြေဆုံးပါ။","上から順に進めるのがおすすめです。","Working from top to bottom is the easiest way.")}</p>{ls}</section>
<section class="d-s" id="today"><h2>{TD[0]} · N{n}</h2><p class="d-sub">{TD[1]}</p><div id="td" data-lv="{n}" aria-live="polite"></div></section>
<section class="d-s" id="exam"><h2>{L(f"JLPT N{n} စာမေးပွဲ",f"JLPT N{n} の試験",f"The JLPT N{n} exam")}</h2><p class="d-sub">{L("ဖြေဆိုချိန်နဲ့ အောင်မှတ်။","試験時間と合格点。","Test times and pass marks.")}</p>
<div class="d-cd"><strong id="cdn">–</strong><span>{L("ရက် လိုပါသေးတယ်","日","days to go")}<b><span data-l="my" data-cd="my"></span><span data-l="ja" data-cd="ja"></span><span data-l="en" data-cd="en"></span></b>{L("နောက် JLPT ရက် (ခန့်မှန်း၊ တရားဝင် ကြေညာချက်ကို စစ်ပါ)","次のJLPT（予想。公式発表をご確認ください）","Next JLPT (expected; check the official announcement)")}</span></div>
<div class="d-2"><table class="d-tb"><thead><tr><th>{L("အပိုင်း","科目","Section")}</th><th>{L("အချိန်","時間","Time")}</th></tr></thead><tbody>{rows}</tbody><tfoot><tr><td>{L("စုစုပေါင်း","合計","Total")}</td><td>{L(MM(tot)+" မိနစ်",str(tot)+"分",str(tot)+" min")}</td></tr></tfoot></table>
<table class="d-tb"><thead><tr><th>{L("အမှတ်ပေးပိုင်း","得点区分","Scoring section")}</th><th>{L("အနည်းဆုံး / အပြည့်","基準点 / 満点","Minimum / full")}</th></tr></thead><tbody>{prow}</tbody><tfoot><tr><td>{L("အောင်မှတ်","合格点","Pass mark")}</td><td>{ps} / 180</td></tr></tfoot></table></div>
<p class="d-src">{L("ရင်းမြစ်","出典","Source")}: <a href="https://www.jlpt.jp/" target="_blank" rel="noopener">jlpt.jp</a> (2026-12)</p></section>
<section class="d-s d-fq" id="faq"><h2>{L("မေးလေ့ရှိတဲ့ မေးခွန်းများ","よくある質問","Common questions")}</h2><div style="margin-top:16px">{fq}</div></section></main></div>{SDO}
{footer()%("",crd)}
<script src="/doko/lines.js?v=VER"></script><script src="/doko/doko.js?v=VER"></script><script src="/xm/xm.js?v=VER"></script><script src="/site.js?v=VER"></script></body></html>
'''
X='target="_blank" rel="noopener"'
def dialog(): return f'''<section id="mdlg" class="d-dlg dk-c">{doko("talk")}<h2>{L("စကားပြော ၂၅,၀၀၀ ကျော်","会話 25,000文以上","25,000+ dialog lines")}</h2><p>{L("ဆေးရုံ၊ ဘဏ်၊ အလုပ်ခွင်၊ ဈေးဝယ်။ နေရာအလိုက် တကယ်သုံးတဲ့ စကား။","病院・銀行・職場・買い物。場所別の、本当に使う会話。","Hospital, bank, work, shopping: real phrases for real places.")}</p>
<div class="d-cb"><span lang="ja">すみません、駅はどこですか。<small>{L("တဆိတ်လောက်၊ ဘူတာ ဘယ်မှာလဲ။","","Excuse me, where is the station?")}</small></span><span class="r" lang="ja">まっすぐ行って、右です。<small>{L("တည့်တည့်သွားပြီး ညာဘက်မှာပါ။","","Go straight. It is on the right.")}</small></span></div>
<a class="d-bt" href="{A}tab=talk">{L("စကားပြော ဖွင့်မယ်","会話を開く","Open Dialog")} ›</a></section>'''
def pricing():
    yes=lambda a:f'<i class="y">✓</i>{L(*a)}'
    R=[(("ကာနာ၊ အဘိဓာန်","かな・辞書","Kana, dictionary"),yes(("အကုန်","すべて","All")),yes(("အကုန်","すべて","All"))),
    (("JLPT N5–N1 သင်ခန်းစာ","JLPT N5〜N1 レッスン","JLPT N5–N1 lessons"),L("အစပိုင်း အစမ်း","はじめの部分のみ","First lessons"),yes(("အကုန်","すべて","All"))),
    (("Discovery၊ Dialog ကတ်","Discovery・Dialog のカード","Discovery and Dialog cards"),L("👑 မပါတဲ့ကတ်","👑のないカード","Cards without 👑"),yes(("အကုန်","すべて","All"))),
    (("စမ်းသပ်စာမေးပွဲ၊ Quiz၊ ဂိမ်း","模試・クイズ・ゲーム","Mock exams, quizzes, games"),'<i class="n">–</i>',yes(("ပါ","あり","Yes"))),
    (("Podcast၊ ပုံပြင်၊ TextMe၊ 敬語","Podcast・物語・TextMe・敬語","Podcast, stories, TextMe, keigo"),'<i class="n">–</i>',yes(("ပါ","あり","Yes")))]
    P=[(("၁ လ","1か月","1 month"),""),(("၃ လ","3か月","3 months"),"-7%"),(("၆ လ","6か月","6 months"),"-13%"),(("၁၂ လ","12か月","12 months"),"-33%")]
    S=[("「Pro ဝယ်မယ်」 ကို နှိပ်ပြီး App မှာ သုံးတဲ့ အကောင့်နဲ့ Login ဝင်ပါ","「Proを購入」を押し、アプリと同じアカウントでログイン","Tap “Buy Pro” and sign in with the account you use in the app"),
    ("Plan နဲ့ ငွေပေးမယ့် app ကို ရွေးပြီး QR Code ကို scan ဖတ်ပြီး ငွေလွှဲပါ","プランと支払いアプリを選び、QRコードを読み取って送金","Choose a plan and a payment app, then scan the QR code and pay"),
    ("Transaction ID နဲ့ ငွေလွှဲ screenshot ကို အဲဒီစာမျက်နှာမှာပဲ ပို့ပါ","取引IDと送金画面のスクリーンショットを同じページから送信","Send the transaction ID and a screenshot on the same page"),
    ("Admin စစ်ပြီးတာနဲ့ App နဲ့ Website မှာ Pro အလိုလို ပွင့်ပါတယ်။ Code ထည့်စရာ မလိုပါ","確認後、アプリとサイトでProが自動で有効になります。コード入力は不要です","After the admin has checked it, Pro opens by itself in the app and on the website. No code needed"),
    ("ယန်းနဲ့ ပေးချင်ရင် Telegram @DokodemoOfficial မှာ ဆက်သွယ်ပါ","日本円でのお支払いはTelegram @DokodemoOfficial へ","To pay in yen, message @DokodemoOfficial on Telegram")]
    return f'''<section class="d-s" id="pricing"><h2>{L("Free နဲ့ Pro","無料とPro","Free and Pro")}</h2><div class="d-pr"><table><thead><tr><th></th><th>Free</th><th>👑 Pro</th></tr></thead><tbody>{''.join(f"<tr><td>{L(*a)}</td><td>{b}</td><td>{c}</td></tr>" for a,b,c in R)}</tbody></table>
<div class="d-pl"><ul>{''.join(f"<li{' class=b' if o=='-33%' else ''}><b>{L(*a)}</b>{f'<i>{o}</i>' if o else ''}</li>" for a,o in P)}</ul><a class="d-bt" href="/pro">👑 {L("Pro ဝယ်မယ်","Proを購入","Buy Pro")} ›</a>
<details><summary>{L("🎁 Pro ကို ၃ ရက် အခမဲ့ စမ်းနည်း","🎁 Proを3日間無料で試す","🎁 Try Pro free for 3 days")}</summary><p>{L("Google ဒါမှမဟုတ် Email နဲ့ ပထမဆုံး Login ဝင်ရင် Pro ကို ၃ ရက် အခမဲ့ သုံးရပါတယ်။ ပြီးရင် Free ကို အလိုလို ပြန်ရောက်ပြီး ငွေ မဖြတ်ပါ။","Googleまたはメールで初めてログインすると、Proを3日間無料で使えます。その後は自動で無料版に戻り、課金はありません。","Log in for the first time with Google or email and get Pro free for 3 days. After that you go back to Free and nothing is charged.")}</p></details>
<details><summary>{L("💳 ငွေပေးနည်း","💳 お支払い方法","💳 How to pay")}</summary><ol>{''.join(f"<li>{L(*a)}</li>" for a in S)}</ol></details></div></div></section>'''
def tiles():
    T=[("歌",("Music · သီချင်း","ミュージック","Music"),("Video ကြည့်ရင်း ဂျပန်စာ လေ့လာ","動画で日本語を学ぶ","Learn with music videos"),"/music.html",""),
    ("緬",("Burmix · မြန်မာသီချင်း","Burmix","Burmix"),("မြန်မာသီချင်းနဲ့ ဂျပန်စကား","ミャンマーの歌と日本語","Myanmar songs and Japanese"),"/burmix.html",""),
    ("字",("ခန်းဂျီး ၁၅,၀၀၀ ကျော်","漢字 15,000字以上","15,000+ kanji"),("ရေးနည်း၊ အသံ၊ အဓိပ္ပာယ်","書き順・読み・意味","Strokes, readings, meanings"),A+"tab=words&amp;jl=5&amp;jt=kanji",""),
    ("暦",("မြန်မာ ပြက္ခဒိန်","ミャンマー暦","Myanmar calendar"),("ဥပုသ်နေ့၊ ရုံးပိတ်ရက်","祝日・行事","Holidays and festivals"),A+"tab=home&amp;p=calendar",""),
    ("▶",("Video သင်ခန်းစာ","動画レッスン","Video lessons"),("YouTube","YouTube","YouTube"),"https://www.youtube.com/@DokodemoNihongo",X),
    ("圏",("အင်တာနက် မရှိလည်း ရ","オフラインでも使える","Works offline"),("တစ်ခါ ဖွင့်ထားပြီးရင်","一度開けばOK","After you open it once"),A+"tab=home","")]
    return '<div class="d-ti">'+''.join(f'<a href="{u}" {x}><em lang="ja">{k}</em><span><b>{L(*a)}</b><small>{L(*b)}</small></span></a>' for k,a,b,u,x in T)+'</div>'
def tester():
    S=[(("Google Group ကို Join ပါ","Googleグループに参加","Join the Google Group"),("Android ဖုန်းထဲက Gmail နဲ့","AndroidのGmailで","With the Gmail on your Android"),"https://groups.google.com/g/dokodemo-testers/about"),
    (("Become a tester နှိပ်ပါ","「Become a tester」を押す","Tap Become a tester"),("Tester link ကို ဖွင့်ပြီး","テスターリンクで","On the tester link"),"https://play.google.com/apps/testing/com.dokodemo.japanese"),
    (("Install လုပ်ပါ","インストール","Install"),("Google Play ကနေ","Google Playから","From Google Play"),"https://play.google.com/store/apps/details?id=com.dokodemo.japanese"),
    (("၁၄ ရက် ထားပေးပါ","14日間そのままに","Keep it for 14 days"),("ရံဖန်ရံခါ ဖွင့်ပေးပါ","ときどき開いてください","Open it now and then"),"")]
    li=''.join('<li>'+(f'<a href="{u}" {X}>' if u else '<div>')+f'<em>{i}</em><b>{L(*a)}</b><small>{L(*b)}</small>'+('</a>' if u else '</div>')+'</li>' for i,(a,b,u) in enumerate(S,1))
    return f'''<section class="d-s" id="tester"><div class="d-te dk-c">{doko("gift")}<div><h2>{L("Android app ရယူနည်း","Androidアプリの入手","Get the Android app")}</h2><p>{L("အောက်က ခလုတ်ကိုပဲ နှိပ်သွားပါ။ တစ်ဆင့်ပြီးတိုင်း ဒီစာမျက်နှာကို ပြန်လာရင် နောက်အဆင့် ပေါ်နေပါမယ်။ Website နဲ့ အကောင့်တူရင် Pro နဲ့ မှတ်တမ်း အတူတူ သုံးရပါတယ်။","下のボタンを押していくだけです。1つ終わってこのページに戻ると、次のステップが出ます。同じアカウントなら、Proや記録はサイトと共通です。","Just keep tapping the button below. Each time you come back to this page, the next step is ready. With the same account, Pro and your progress are shared with the website.")}</p></div><div class="d-tg" id="tgo"><a class="d-tb" href="{S[0][2]}" {X}>{L("Tester ဝင်မယ်","テスターになる","Become a tester")}</a><p class="d-tn" aria-live="polite">{L("Play Store မှာ သုံးတဲ့ Gmail နဲ့ပဲ ဝင်ပါ","Playストアと同じGmailで","Use the same Gmail as your Play Store")}</p><button type="button" class="d-tk" hidden></button></div><ol>{li}</ol><a class="d-hl" href="https://t.me/DokodemoNihongoBot" {X}>{L("အကူအညီ လိုရင် Telegram မှာ မေးပါ","困ったときはTelegramへ","Need help? Ask on Telegram")} ›</a></div></section>'''
LVT={5:('စပြီဟေ့! ဥကနေ ထွက်လာပြီ','はじめの一歩！','Hatching: the first step!'),4:('စာဖတ်ရတာ ပျော်စရာကြီး','読むのが楽しくなるよ','Reading gets fun here'),3:('နားထောင်တာ များများလုပ်','たくさん聞こう','Listen a lot'),2:('ဒီနေ့လည်း တိုက်ပွဲဝင်မယ်!','今日もファイト！','Fight on today!'),1:('ဆုဖလား ယူကြမယ်!','合格をつかもう！','Let’s take the trophy!')}
def put(t,k,v):
    a,b=f'<!--d:{k}-->',f'<!--/d:{k}-->';assert t.count(a)==1 and t.count(b)==1,k
    i=t.index(a)+len(a);return t[:i]+v+t[t.index(b):]
MY=[('★',('သိမ်းထားတဲ့ စကားလုံး','保存したことば','My words'),'/me.html#words'),('!',('အားနည်းတဲ့ စာလုံး','苦手なことば','Weak points'),'/me.html#weak'),('点',('စမ်းသပ် စာမေးပွဲ ရမှတ်','模試の記録','Mock exam scores'),'/me.html#mock'),('我',('ကိုယ့်စာမျက်နှာ','マイページ','My page'),'/me.html')]
def side(on,n=0):
    """Left menu on the study pages. %n in a link = the chosen level."""
    w=A+'tab=words&amp;jl=%n&amp;jt=';N='<b class="sd-n">N5</b>&nbsp;'
    G=[('学',('လေ့လာ','学ぶ','Learn'),'#1F3A68',[(('ဟီရာဂါနာ・ခါတခါနာ','ひらがな・カタカナ','Hiragana, katakana'),A+'go=hira',0),(('ခန်းဂျီး အစိတ်အပိုင်း (部首)','部首','Radicals'),'/bushu.html',0),(('ခန်းဂျီး','漢字','kanji'),w+'kanji',1),(('စကားလုံး','語彙','vocabulary'),w+'kotoba',1),(('ခေါင်းစဉ်အလိုက် စကားလုံး','テーマ別のことば','Words by topic'),A+'tab=words',0),(('အလုပ်သုံး ဂျပန်စာ 👑','仕事の日本語 👑','Japanese for work 👑'),A+'go=biz',0),(('ခန်းဂျီးနဲ့ စကားလုံး မြေပုံ','漢字とことばの路線図','Kanji and word map'),'/map.html',0),(('သဒ္ဒါ','文法','grammar'),A+'tab=words&amp;v=gram&amp;gl=%n',1)]),
    ('練',('လေ့ကျင့်','練習','Practice'),'#1B7F5C',[(('Review ကတ်များ','復習カード','Review cards'),'/review.html',0),(('မေးခွန်း လေ့ကျင့်ခန်း','クイズ（無料）','Quizzes (free)'),'/quiz.html',0),(('သင်ခန်းစာ အစုလိုက်','セット学習','Lesson sets'),'/quiz.html#sets',0),(('App Quiz 👑','アプリのクイズ 👑','App quiz 👑'),A+'go=quiz',0),(('စကားလုံးတွဲ 👑','マッチング 👑','Matching 👑'),A+'go=match',0),(('စာဖတ်','読解','reading'),w+'reading',1),(('နားထောင်','聴解','listening'),w+'listening',1),(('စကားပြော','会話','Speaking'),A+'tab=talk',0),(('ကြားရာရေး 👑','書き取り 👑','Dictation 👑'),A+'go=dictation',0),(('ဂိမ်းများ','ゲーム','Games'),A+'go=games',0)]),
    ('試',('JLPT','JLPT','JLPT'),'#E3262B',[(('စမ်းသပ် စာမေးပွဲ 👑','模擬試験 👑','Mock exams 👑'),A+'go=mock',0),(('စာကျက် အစီအစဉ်','学習プラン','Study plan'),'/me.html#plan',0),(('စာမေးပွဲ အကြောင်း','試験について','exam'),'/n%n.html#exam',1),(('အမှတ်ယူနည်း 👑','合格のコツ 👑','Exam tips 👑'),A+'go=tips',0)]),
    ('我',('ကိုယ်ပိုင်','マイページ','My profile'),'#6B4FB3',[(t,u,0) for _,t,u in MY])]
    h=''.join(f'<section class="sd-g" style="--c:{c}"><h2><em lang="ja">{k}</em>{L(*t)}</h2><ul>'+''.join(f'<li><a{" class=on aria-current=page" if u==on else ""} href="{u.replace("%n",str(n or 5))}"{f' data-h="{u}"' if "%n" in u else ""}><span>{N if lv else ""}<b>{L(*x)}</b></span></a></li>' for x,u,lv in it)+'</ul></section>' for k,t,c,it in G)
    return f'<button type="button" class="sd-b" id="sdb" aria-label="Close" tabindex="-1"></button><aside class="d-sd" id="sd" data-lv="{n}" aria-label="Study menu"><div class="sd-t">{L("ကိုယ့်အဆင့်","自分のレベル","Your level")}<button type="button" class="sd-x" aria-label="Close">‹</button></div><div class="sd-l" role="group" aria-label="JLPT">'+''.join(f'<button type="button" data-l0="{x}" aria-pressed="{"true" if x==(n or 5) else "false"}">N{x}</button>' for x in (5,4,3,2,1))+f'</div><nav>{h}</nav></aside>'
SDO=f'<button type="button" class="sd-o" id="sdo" aria-controls="sd" aria-expanded="false"><em class="sd-n">N5</em>{L("လေ့လာရေး မီနူး","学習メニュー","Study menu")}</button>'
def page(f,cls,title,desc,h1,sub,dk,body,js,crd):
    """map, review, bushu and me"""
    cnt=" data-n='"+str({k:[v[2],v[3],EX[k][1]] for k,v in LV.items()}).replace(' ','').replace('{','{"').replace(':[','":[').replace('],','],"')+"'" if f=='me' else ''
    return f'''<!DOCTYPE html>
<html lang="my"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title} · Dokodemo Nihongo – どこでも日本語</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://dokodemonihongo.com/{f}.html"><link rel="icon" href="/logo.svg" type="image/svg+xml"><meta name="theme-color" content="#ffffff">
<meta property="og:title" content="{title} – Dokodemo Nihongo"><meta property="og:image" content="https://dokodemonihongo.com/lv5.webp"><meta property="og:url" content="https://dokodemonihongo.com/{f}.html">
<link rel="stylesheet" href="/site.css?v=VER"><link rel="stylesheet" href="/doko/doko.css?v=VER"><link rel="stylesheet" href="/map/map.css?v=VER">{XML}</head>
<body class="d-p l-my {cls}">{header(0)}
<div class="d-ly">{side("/"+f+".html")}<main><section class="d-s m-tp"><div class="dk-h"><div><h1>{L(*h1)}</h1><p class="d-sub">{L(*sub)}</p></div>{doko(*dk)}</div></section>
<div class="m-pgs" id="{body}"{cnt}></div></main></div>{SDO}
{footer()%('',crd)}
SCR<script src="/map/cloud.js?v=VER"></script><script src="/map/{js}.js?v=VER"></script></body></html>'''
PAGES=[('map','','Kanji and word map','Type a kanji or a word and see it as a train map: words that use it, parts, opposites, verb pairs, look-alikes and same sounds, in Myanmar, Japanese and English.',('ခန်းဂျီးနဲ့ စကားလုံး မြေပုံ','漢字とことばの路線図','Kanji and word map'),('ခန်းဂျီး (သို့) စကားလုံး တစ်လုံး ရိုက်ထည့်ပါ။ အလယ်ဘူတာကနေ ထွက်တဲ့ လိုင်းတစ်လိုင်းက ဆက်နွှယ်မှု တစ်မျိုးပါ။','漢字かことばを入れてください。まんなかの駅から、つながりの種類ごとに路線がのびます。','Type a kanji or a word. Each line leaving the centre is one kind of relation.'),('search','ဘူတာကို နှိပ်ကြည့်နော်','駅をタップしてみて！','Tap a station!'),'mp','map'),
('review','','Review cards','Save words, kanji and grammar as review cards. They come back after 1, 3, 7, 14, 30 and 60 days. Free, no login.',('Review ကတ်များ','復習カード','Review cards'),('သိမ်းထားတဲ့ စကားလုံး၊ ခန်းဂျီးနဲ့ သဒ္ဒါတွေက မေ့ခါနီးအချိန်မှာ ပြန်လာပါမယ်။ Login မလိုပါ။','ことば・漢字・文法が、忘れるころにまた出てきます。ログインは不要です。','Words, kanji and grammar come back just before you forget them. No login needed.'),('read','တစ်နေ့ ငါးမိနစ်ပဲ','1日5分でいいよ','Five minutes a day'),'rvp','review'),
('bushu','','Kanji radicals','The radicals of the JLPT kanji with Myanmar and English meanings. Tap one to see the kanji that use it.',('ခန်းဂျီး အစိတ်အပိုင်းများ (部首)','漢字の部首','Kanji radicals'),('အစိတ်အပိုင်းရဲ့ အဓိပ္ပာယ်ကို သိရင် ခန်းဂျီး မှတ်ရ ပိုလွယ်ပါတယ်။ တစ်ခုကို နှိပ်ရင် အဲဒါပါတဲ့ ခန်းဂျီးတွေ ပေါ်ပါမယ်။','部首の意味がわかると、漢字が覚えやすくなります。タップすると、その部首の漢字が出ます。','Kanji are easier to remember once you know their parts. Tap one to see the kanji that use it.'),('idea','氵 က ရေ ပါ','「氵」は水だよ','氵 means water'),'bup','my'),
('me','','My page','Your saved words, weak points, study plan and mock exam scores. Kept on your device, no login.',('ကိုယ့်စာမျက်နှာ','マイページ','My page'),('သိမ်းထားတဲ့ စကားလုံး၊ အားနည်းတဲ့ စာလုံး၊ စာကျက် အစီအစဉ်နဲ့ တိုးတက်မှုတွေ တစ်နေရာတည်းမှာ။ Login မလိုပါ။','保存したことば、苦手、学習プラン、模試の記録をまとめて見られます。ログインは不要です。','Saved words, weak points, study plan and scores in one place. No login needed.'),('trophy','ဒီနေ့လည်း တော်တယ်!','今日もえらい！','Well done today!'),'mep','me'),
('quiz','','Free quizzes','Free kanji, word, grammar and listening quizzes for JLPT N5 to N1, with lesson sets. Meanings in Myanmar and English. No login.',('မေးခွန်း လေ့ကျင့်ခန်း','クイズ','Quizzes'),('အဆင့်ကို ရွေးပြီး ၁၀ ခုစီ ဖြေကြည့်ပါ။ မှားတာတွေကို မှတ်ထားပေးပါမယ်။ အခမဲ့ပါ။','レベルを選んで10問ずつ。間違えたものは記録されます。無料です。','Pick a level and answer ten at a time. Your mistakes are remembered. Free.'),('fight','၁၀ ခုပဲ ဖြေကြည့်မယ်','10問だけやってみよう','Just ten questions'),'qzp','quiz')]
# path, page id, title, description, heading(my,ja,en), line under it, Doko Sensei. Only /pro is for search engines.
PROP=[('pro','pro','Dokodemo Pro','Dokodemo Pro for 1, 3, 6 or 12 months. Opens every JLPT lesson, mock exam, quiz and game in the app and on the website.',('Dokodemo Pro','Dokodemo Pro','Dokodemo Pro'),('သင်ခန်းစာ၊ စမ်းသပ်စာမေးပွဲ၊ ဂိမ်း အားလုံးကို app နဲ့ website နှစ်ခုလုံးမှာ သုံးပါ။','レッスン・模試・ゲームのすべてを、アプリとサイトで。','Every lesson, mock exam and game, in the app and on the website.'),DK['pricing']),
('checkout','checkout','Checkout','Choose your Dokodemo Pro plan.',('Plan ရွေးမယ်','プランを選ぶ','Choose a plan'),('','',''),('point','တစ်ခု ရွေးပါ','ひとつ選んでね','Pick one')),
('payment/index','payment','Payment','Pay for Dokodemo Pro.',('ငွေပေးချေမယ်','お支払い','Payment'),('','',''),('master','ငွေပမာဏကို သေချာကြည့်နော်','金額をよく見てね','Check the amount')),
('payment/pending','pending','Payment check','Your payment is being checked.',('စစ်ဆေးမှု','確認','Payment check'),('','',''),('sleep','ခဏ စောင့်ပေးနော်','少し待ってね','One moment')),
('payment/success','success','Pro is on','Your Dokodemo Pro is on.',('ကျေးဇူးတင်ပါတယ်','ありがとうございます','Thank you'),('','',''),('jump','အတူတူ လေ့လာကြမယ်','一緒にがんばろう','Let’s study together')),
('my-account/pro','account','My Pro','Your Dokodemo Pro status and purchases.',('ကိုယ့် Pro','マイPro','My Pro'),('','',''),('thumb','ဒီမှာ အကုန်ကြည့်လို့ရတယ်','ここで全部見られるよ','It’s all here')),
('admin/pro','admin','Pro Admin','Admin only.',('Pro Admin','Pro Admin','Pro Admin'),('','',''),('master','သေချာစစ်ပြီးမှ အတည်ပြုနော်','よく確認してね','Check first'))]
def propage(f,k,title,desc,h1,sub,dk,crd):
    u='https://dokodemonihongo.com/'+f.replace('/index','/')
    tb=re.search(r'<div class="d-pr"><table>.*?</table>',pricing(),re.S)[0]+'</div>' if k=='pro' else ''
    ex=f'<div class="p-w w"><h2>{L("Free နဲ့ Pro ကွာခြားချက်","無料とProの違い","Free and Pro compared")}</h2>{tb}</div>' if tb else ''
    return f'''<!DOCTYPE html>
<html lang="my"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title} · Dokodemo Nihongo – どこでも日本語</title>
<meta name="description" content="{desc}">{"" if k=="pro" else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{u}"><link rel="icon" href="/logo.svg" type="image/svg+xml"><meta name="theme-color" content="#ffffff">
<link rel="stylesheet" href="/site.css?v=VER"><link rel="stylesheet" href="/doko/doko.css?v=VER"><link rel="stylesheet" href="/map/map.css?v=VER"><link rel="stylesheet" href="/proa/pro.css?v=VER">{'<link rel="stylesheet" href="/proa/admin.css?v=VER">' if k=="admin" else XML}</head>
<body class="d-p l-my">{header(0)}
<main><section class="d-s m-tp d-tp" style="max-width:{1040 if k=="pro" else 760}px;padding-top:30px"><div class="dk-h"><div><h1>{L(*h1)}</h1>{f'<p class="d-sub">{L(*sub)}</p>' if sub[0] else ""}</div>{doko(*dk)}</div></section>
<div class="p-w{" w" if k=="pro" else ""}" id="prp" data-p="{k}"></div>{ex}</main>
{footer()%('',crd)}
SCR<script src="/map/cloud.js?v=VER"></script><script src="/proa/{"admin" if k=="admin" else "pro"}.js?v=VER"></script></body></html>'''
if __name__=='__main__':
    VER='35'
    t=open('index.html',encoding='utf8',newline='').read()
    old=re.search(r'<!--d:soc-->(.*?)<!--/d:soc-->',t,re.S).group(0);crd=re.search(r'<!--d:crd-->(.*?)<!--/d:crd-->',t,re.S).group(0)
    t=put(t,'head',header(1));t=put(t,'study',study());t=put(t,'foot',footer()%(old,crd));t=put(t,'dlg',dialog());t=put(t,'price',pricing());t=put(t,'tiles',tiles());t=put(t,'tester',tester())
    t=re.sub(r'(/site|/map/map|/doko/doko|/doko/lines|/xm/xm)\.(css|js)\?v=\w+',lambda m:f'{m[1]}.{m[2]}?v={VER}',t)
    open('index.html','w',encoding='utf8',newline='').write(red(heads(t)))
    for n in LV: open(f'n{n}.html','w',encoding='utf8').write(red(heads(level(n,crd)).replace('v=VER','v='+VER)))
    scr=re.search(r'(<script[^>]*src="/doko/lines\.js.*?)</body>',open('n5.html',encoding='utf8').read(),re.S)
    for f,c,*a in PAGES: open(f+'.html','w',encoding='utf8').write(red(page(f,c,*a,crd).replace('SCR',scr[1]).replace('v=VER','v='+VER)))
    for f,*a in PROP: open(f+'.html','w',encoding='utf8').write(red(propage(f,*a,crd).replace('SCR',scr[1]).replace('v=VER','v='+VER)))
