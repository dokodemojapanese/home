/* Admin page. It holds no key and gives no rights by itself: the server checks every request against its own admin list. */
(function(){
var P=window.DKP,d=document,box=d.getElementById('prp');if(!P||!box)return;var H=P.H;
var API=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?'http://127.0.0.1:8790':'https://dokodemo-pay.dokodemonihongo.workers.dev';
/* Myanmar text : [Japanese, English] */
var TX={
 "Server မှာ BOT_TOKEN မထည့်ရသေးပါ။ Cloudflare မှာ အရင်ထည့်ပါ။":["サーバーにBOT_TOKENがありません。先にCloudflareで設定してください。", "BOT_TOKEN is not set on the server. Add it at Cloudflare first."],
 "ADMIN_TG_ID မှာ ကိုယ့် Telegram နံပါတ် (ဂဏန်းပဲ) ထည့်ပါ။":["ADMIN_TG_IDにご自身のTelegram番号（数字のみ）を設定してください。", "Set ADMIN_TG_ID to your own Telegram number (digits only)."],
 "BOT_TOKEN မှားနေပါတယ်။ @BotFather က token ကို ပြန်စစ်ပါ။":["BOT_TOKENが違います。@BotFatherのトークンを確認してください。", "BOT_TOKEN is wrong. Check the token at @BotFather."],
 "Bot က သင့်ဆီ စာပို့လို့ မရပါ။ Telegram မှာ Bot ကို ဖွင့်ပြီး Start နှိပ်ပါ။ ADMIN_TG_ID ကိုလည်း ပြန်စစ်ပါ။":["Botからメッセージを送れません。TelegramでBotを開いてStartを押し、ADMIN_TG_IDも確認してください。", "The bot cannot message you. Open the bot in Telegram, tap Start, and check ADMIN_TG_ID."],
 "Order အသစ်ဝင်ရင် သင့် Telegram ဆီ စာပို့ပါမယ်။":["新しい注文が入ると、あなたのTelegramにお知らせします。", "You get a Telegram message for each new order."],
 "🔔 စမ်းပို့ကြည့်မယ်":["🔔 テスト送信", "🔔 Send a test"],
 "ပို့ပြီးပါပြီ။ Telegram ကို ကြည့်ပါ။":["送信しました。Telegramを確認してください。", "Sent. Look in Telegram."],
 "ဝယ်သူတွေကို Bot နဲ့ ချိတ်ဖို့ (နောက်မှ)":["購入者をBotとつなぐ（あとで）", "Connect buyers to the bot (later)"],
 "Bot ဟောင်းရဲ့ code ကို အရင်ပြင်ပြီးမှ နှိပ်ပါ။":["先にBot側のコードを変更してから押してください。", "Change the old bot’s code first, then tap this."],
 " ကျပ်":[" チャット", " Ks"],
 " ယန်း":[" 円", " yen"],
 "မပို့ရသေး":["未送信", "Not sent"],
 "စစ်ရန်":["確認待ち", "To check"],
 "ပေးပြီး":["支払い済み", "Paid"],
 "ငြင်းပယ်":["却下", "Not accepted"],
 "ပယ်ပြီး":["取消", "Cancelled"],
 "ပြန်အမ်းပြီး":["返金済み", "Refunded"],
 "သုံးနေဆဲ":["有効", "Active"],
 "ရုပ်သိမ်းထား":["取り消し済み", "Taken back"],
 "Pro မရှိ":["Proなし", "No Pro"],
 "Order အတည်ပြု":["注文を承認", "Order approved"],
 "Order ငြင်းပယ်":["注文を却下", "Order not accepted"],
 "ငွေပြန်အမ်း":["返金", "Refund"],
 "သက်တမ်းတိုး":["延長", "Extended"],
 "Pro ရုပ်သိမ်း":["Proを取り消し", "Pro taken back"],
 "ဈေးပြင်":["料金を変更", "Price changed"],
 "ပေးချေနည်းပြင်":["支払い方法を変更", "Payment method changed"],
 "QR ပြောင်း":["QRを変更", "QR changed"],
 "ကုဒ်ဟောင်း အတည်ပြု":["旧コードを承認", "Old code approved"],
 "ကုဒ်ဟောင်း ငြင်းပယ်":["旧コードを却下", "Old code not accepted"],
 "Server ကို ဆက်သွယ်လို့ မရပါ။ အင်တာနက် စစ်ပြီး ပြန်စမ်းပါ။":["サーバーにつながりません。通信を確認してもう一度お試しください。", "Cannot reach the server. Check your connection and try again."],
 "ဒါကို လုပ်ပြီးသားပါ (သို့) ဒီ Transaction ID ကို သုံးပြီးသားပါ။":["すでに処理済みか、この取引IDは使用済みです。", "Already done, or this transaction ID was used before."],
 "ဒီ order ကို ဆုံးဖြတ်ပြီးသားပါ။":["この注文はすでに処理済みです。", "This order was already decided."],
 "ထည့်ထားတာ မှားနေပါတယ်။":["入力内容が正しくありません。", "Something you entered is not right."],
 "ရှာမတွေ့ပါ။":["見つかりません。", "Not found."],
 "QR ပုံ အရင်တင်ပါ။ ပြီးမှ ဖွင့်လို့ရပါမယ်။":["先にQR画像を登録してください。その後で有効にできます。", "Add the QR picture first. Then you can switch it on."],
 "JPG (သို့) PNG ပုံ ရွေးပါ။":["JPGかPNGの画像を選んでください。", "Choose a JPG or PNG picture."],
 "ပုံ ကြီးလွန်းပါတယ်။":["画像が大きすぎます。", "The picture is too large."],
 "Telegram က လက်မခံပါ။ ဘာမှ မပြောင်းသေးပါ။":["Telegramに拒否されました。まだ何も変わっていません。", "Telegram refused. Nothing has changed."],
 "🔧 Bot အခြေအနေ":["🔧 Botの状態", "🔧 Bot status"],
 "စောင့်နေတဲ့စာ":["未処理のメッセージ", "Waiting messages"],
 "Bot webhook မတွေ့ပါ။ TG_HOOK_SECRET ကို စစ်ပါ။":["Botのwebhookが見つかりません。TG_HOOK_SECRETを確認してください。", "No bot webhook found. Check TG_HOOK_SECRET."],
 "Login ပြန်ဝင်ပါ။":["もう一度ログインしてください。", "Please sign in again."],
 "သက်တမ်းကုန်":["期限切れ", "Ended"],
 "ဖွင့်နေပါတယ်…":["読み込み中…", "Loading…"],
 "Admin အဖြစ် သတ်မှတ်ထားတဲ့ Google အကောင့်နဲ့ ဝင်ပါ။":["管理者に設定したGoogleアカウントでログインしてください。", "Sign in with the Google account that is set as admin."],
 "Google နဲ့ ဝင်မယ်":["Googleでログイン", "Sign in with Google"],
 "ခလုတ်ကို နောက်တစ်ခါ နှိပ်ပါ။":["もう一度ボタンを押してください。", "Tap the button once more."],
 "ဒီအကောင့်က Admin မဟုတ်ပါ။":["このアカウントは管理者ではありません。", "This account is not an admin."],
 "ကိုယ့်အကောင့်ကို Admin လုပ်ဖို့ ဒီ UID ကို Cloudflare မှာ ":["管理者にするには、このUIDをCloudflareの ", "To make it an admin, add this UID at Cloudflare as "],
 " အဖြစ် ထည့်ပါ။ (UID က စကားဝှက် မဟုတ်ပါ)":[" に追加してください。（UIDはパスワードではありません）", ". (A UID is not a password)"],
 "အကောင့် ပြောင်းမယ်":["アカウントを変える", "Change account"],
 "Pro ရဖူးသူ":["Pro経験者", "Ever had Pro"],
 "စစ်ရန် order":["確認待ちの注文", "Orders to check"],
 "ဒီလ ရောင်းရငွေ":["今月の売上", "Sales this month"],
 "စုစုပေါင်း":["合計", "Total"],
 "နောက်ထပ် ကြည့်မယ်":["もっと見る", "Show more"],
 "⚠️ အလိုအလျောက် အလုပ် (သတိပေးစာ) မလုပ်တာ ":["⚠️ 自動処理（お知らせ）が動いていません。最終実行：", "⚠️ The automatic job (reminders) is not running. Last run: "],
 " ကတည်းကပါ။":["。", "."],
 "ကြာပါပြီ။":["なし。", "never."],
 " Cloudflare မှာ စစ်ပါ။ Pro သက်တမ်းစစ်တာကတော့ ပုံမှန်ပါပဲ။":[" Cloudflareを確認してください。Proの期限の判定は正常です。", " Check Cloudflare. Pro itself still ends on time."],
 "Order အမျိုးအစား":["注文の種類", "Kind of order"],
 "အားလုံး":["すべて", "All"],
 " လ · ":["か月 · ", " mo · "],
 "အကြောင်းပြချက်: ":["理由：", "Reason: "],
 "ငွေလွှဲ screenshot":["送金のスクリーンショット", "Transfer screenshot"],
 "Screenshot ကြည့်မယ်":["スクリーンショットを見る", "See the screenshot"],
 "✓ အတည်ပြု":["✓ 承認", "✓ Approve"],
 "✕ ငြင်းပယ်":["✕ 却下", "✕ Do not accept"],
 "ပြန်အမ်း":["返金する", "Refund"],
 "စစ်ရန် order မရှိပါ။":["確認待ちの注文はありません。", "No orders to check."],
 "ဒီစာရင်းမှာ ဘာမှ မရှိသေးပါ။":["この一覧にはまだ何もありません。", "Nothing in this list yet."],
 "ကုဒ်ဟောင်း ပြောင်းခိုင်းထားသူများ":["旧コードの移行申請", "Old codes to move"],
 "ကုဒ်အတု ဖြစ်နိုင်လို့ အရင်ရောင်းထားတဲ့ စာရင်းနဲ့ တိုက်ကြည့်ပြီးမှ အတည်ပြုပါ။":["偽のコードの可能性があります。以前の販売記録と照らし合わせてから承認してください。", "Codes can be forged. Compare with your earlier sales before you approve."],
 "Email၊ User ID၊ UID":["メール・ユーザーID・UID", "Email, User ID, UID"],
 "အသုံးပြုသူ ရှာရန်":["ユーザーを検索", "Find a user"],
 "ရှာမယ်":["検索", "Search"],
 "တစ်သက်တာ Pro":["永久Pro", "Lifetime Pro"],
 "သက်တမ်း ":["期限 ", "Until "],
 "Pro မရှိသေးပါ":["まだProではありません", "No Pro yet"],
 " · Telegram ချိတ်ထား":[" · Telegram連携済み", " · Telegram linked"],
 "Pro သက်တမ်းတိုးမယ်":["Proを延長", "Extend Pro"],
 "အရေအတွက်":["数", "Number"],
 "ယူနစ်":["単位", "Unit"],
 "လ":["か月", "months"],
 "ရက်":["日", "days"],
 "မှတ်ချက် (ဥပမာ လက်ဆောင်)":["メモ（例：プレゼント）", "Note (for example: gift)"],
 "မှတ်ချက်":["メモ", "Note"],
 "တိုးမယ်":["延長する", "Extend"],
 "Pro ရုပ်သိမ်းမယ်":["Proを取り消す", "Take Pro back"],
 "Order များ":["注文", "Orders"],
 "သုံးသူ စာရင်း":["利用者一覧", "Users"],
 "Pro ရှာရန်":["Pro検索", "Find Pro"],
 "မသိရ":["不明", "Unknown"],
 "မြို့ မသိရ":["都市不明", "city unknown"],
 "အားလုံး ပြန်ပြမယ်":["すべて表示", "Show everybody"],
 "ဒီနိုင်ငံက လူတွေပဲ ပြမယ်":["この国の人だけ表示", "Show only this country"],
 "လူဦးရေ (Login)":["人数（ログイン）", "People (signed in)"],
 "၇ ရက်အတွင်း":["7日以内", "Last 7 days"],
 "App ဖွင့်တဲ့အကြိမ်":["アプリ利用回数", "App visits"],
 "Website ဖွင့်တဲ့အကြိမ်":["サイト利用回数", "Website visits"],
 "နိုင်ငံနဲ့ မြို့ (Login ဝင်ထားသူ)":["国と都市（ログイン）", "Country and city (signed in)"],
 "ဧည့်သည် (Login မဝင်) · ၃၀ ရက် အကြိမ်":["ゲスト・30日間の回数", "Guests: visits in 30 days"],
 "အမည်စာရင်း":["名簿", "List of people"],
 "အမည် (သို့) Email":["名前またはメール", "Name or email"],
 "Telegram နေ့စဉ် အစီရင်ခံစာ":["Telegram 毎日レポート", "Daily Telegram report"],
 "၇ ရက်":["7日", "7 days"],
 "ဒီနေ့":["今日", "Today"],
 "အသစ်":["新規", "New"],
 "ဖုန်း Brand":["端末メーカー", "Phone brand"],
 "Android (မသိရ)":["Android（不明）", "Android (unknown)"],
 "📨 Telegram ဆီ ခု ပို့မယ်":["📨 今すぐTelegramに送る", "📨 Send to Telegram now"],
 "နေ့တိုင်း မနက် ၉ နာရီ (ဂျပန်အချိန်) မှာ အလိုအလျောက် ပို့ပါတယ်။":["毎日9時（日本時間）に自動で送ります。", "Sent by itself every day at 9:00 Japan time."],
 "နာမည်မရှိ":["名前なし", "No name"],
 "ကြိမ်":["回", "visits"],
 "နောက်ဆုံး":["最終", "last"],
 "နေရာက အင်တာနက်ချိတ်ဆက်မှုကနေ ခန့်မှန်းတာပါ။ VPN သုံးရင် မမှန်နိုင်ပါ။ ၃၀ မိနစ် နားပြီး ပြန်ဖွင့်ရင် ၁ ကြိမ် တိုးပါတယ်။":["場所は接続からの推定です。VPNでは正しくないことがあります。30分空けて開くと1回増えます。", "The place is estimated from the connection and can be wrong with a VPN. A visit is counted after 30 quiet minutes."],
 "မရှိသေးပါ။":["まだありません。", "None yet."],
 "သက်တမ်း မှတ်တမ်း":["期限の履歴", "Pro history"],
 "တိုး":["追加", "Added"],
 "ကုန်":["終了", "Ended"],
 "ရုပ်သိမ်း":["取り消し", "Taken back"],
 " · တစ်သက်တာ":[" · 永久", " · lifetime"],
 " လ":["か月", " mo"],
 " ရက်":["日", " days"],
 "ရှာမတွေ့ပါ။ Email က order တင်ဖူးသူတွေအတွက်ပဲ ရှာလို့ရပါတယ်။":["見つかりません。メールで検索できるのは注文したことがある人だけです。", "Not found. Email search works only for people who have ordered."],
 "Email၊ App ထဲက User ID (စာလုံး ၆ လုံး)၊ UID (သို့) Telegram နံပါတ်နဲ့ ရှာပါ။":["メール、アプリのユーザーID（6文字）、UID、Telegram番号で検索できます。", "Search by email, User ID in the app (6 characters), UID or Telegram number."],
 "နောက်ဆုံး Pro ရသူများ":["最近Proになった人", "Newest Pro users"],
 "ဈေးနှုန်း":["料金", "Prices"],
 "ယန်းက ပုံသေပါ။ ပေါက်ဈေး ပြောင်းရင် ကျပ်ကို အလိုလို တွက်ပေးပါတယ် (၅၀၀ ကျပ်ပြည့်)။ ":["円は固定です。レートを変えるとチャットを自動で計算します（500単位）。", "Yen is fixed. When the rate changes, kyat is worked out for you (to the nearest 500). Nothing changes until you tap "],
 "သိမ်းမယ်":["保存", "Save"],
 " နှိပ်မှ ပြောင်းပါမယ်။ အရင်တင်ထားတဲ့ order တွေ မပြောင်းပါ။":[" を押すまで変わりません。以前の注文の金額はそのままです。", ". Earlier orders keep their price."],
 "ဈေးတွေ ကြိုဖြည့်ထားပါတယ်။ စစ်ပြီး ":["料金は入力済みです。確認して ", "The prices are filled in. Check them and tap "],
 "ဈေးအားလုံး သိမ်းမယ်":["すべての料金を保存", "Save all prices"],
 " ကို နှိပ်ပါ။":[" を押してください。", "."],
 "ပေါက်ဈေး ၁ ယန်း":["1円あたりのレート", "Rate for 1 yen"],
 "ကျပ်":["チャット", "Ks"],
 "ဂျပန်ယန်း (JPY)":["日本円 (JPY)", "Japanese yen (JPY)"],
 " လ ယန်း":["か月 円", " months, yen"],
 "မြန်မာကျပ် (MMK)":["ミャンマーチャット (MMK)", "Myanmar kyat (MMK)"],
 " လ ကျပ်":["か月 チャット", " months, kyat"],
 "QR Code နဲ့ ပေးချေနည်း":["QRコードでの支払い", "Payment by QR code"],
 "ယန်းနဲ့ ပေးချေနည်း":["日本円での支払い", "Payment in yen"],
 "မသုံးရင် ပိတ်ထားလို့ ရပါတယ်။":["使わない場合はオフのままで大丈夫です。", "Leave these off if you do not use them."],
 "ဖွင့်ထား":["オン", "On"],
 "ပိတ်ထား":["オフ", "Off"],
 "QR မရှိသေး":["QRなし", "No QR yet"],
 "QR ပုံ ပြောင်းမယ်":["QR画像を変える", "Change the QR picture"],
 "QR ပုံ တင်မယ်":["QR画像を登録", "Add the QR picture"],
 "လက်ခံသူ နာမည် (ဝယ်သူ မြင်ရပါမယ်)":["受取人の名前（購入者に表示）", "Receiver name (buyers see it)"],
 "အကောင့် / Link (QR မရှိရင်)":["アカウント / リンク（QRがない場合）", "Account / link (if there is no QR)"],
 " ဝယ်သူတွေ သုံးခွင့်ပြုမယ်":[" 購入者が使えるようにする", " Let buyers use this"],
 "Bot ကို ပထမဆုံး ချိတ်တဲ့အခါ တစ်ခါပဲ နှိပ်ပါ။":["Botを初めてつなぐときに1回だけ押します。", "Tap once, when you connect the bot for the first time."],
 "Bot ချိတ်ဆက်မှု ဖွင့်မယ်":["Bot連携をオンにする", "Connect the bot"],
 "ငွေပေးချေမှု မရှိသေးပါ။":["まだ支払いはありません。", "No payments yet."],
 "မှတ်တမ်း မရှိသေးပါ။":["まだ記録はありません。", "No records yet."],
 "ပထမဆုံး ပြင်ဆင်ခြင်း":["最初の準備", "First setup"],
 "Server အလုပ်လုပ်နေပါပြီ။ Database ကို တစ်ခါပဲ ပြင်ဆင်ရပါမယ်။":["サーバーは動いています。データベースの準備を1回だけ行います。", "The server is running. The database has to be set up once."],
 "Google နဲ့ နောက်တစ်ခါ အတည်ပြုပေးပါ။":["Googleでもう一度確認してください。", "Please confirm with Google again."],
 "Google နဲ့ အတည်ပြုမယ်":["Googleで確認", "Confirm with Google"],
 "Database ပြင်ဆင်မယ်":["データベースを準備", "Set up the database"],
 "ပြင်ဆင်မှု လုပ်ဖို့ Google နဲ့ နောက်တစ်ခါ အတည်ပြုပေးပါ။ (၁၂ နာရီ တစ်ခါ)":["変更するにはGoogleでもう一度確認してください。（12時間ごと）", "To make changes, please confirm with Google again. (Every 12 hours)"],
 "အသုံးပြုသူ":["ユーザー", "Users"],
 "ဈေးနှင့် QR":["料金とQR", "Prices and QR"],
 "ငွေစာရင်း":["売上", "Payments"],
 "မှတ်တမ်း":["記録", "Log"],
 "Copy ကူးပြီးပါပြီ":["コピーしました", "Copied"],
 "အတည်ပြုပြီးပါပြီ။ ခုနက လုပ်တာကို ပြန်နှိပ်ပါ။":["確認しました。さきほどの操作をもう一度押してください。", "Confirmed. Tap what you were doing once more."],
 "အတည်မပြုနိုင်ပါ။ ပြန်စမ်းပါ။":["確認できませんでした。もう一度お試しください。", "Could not confirm. Please try again."],
 "Database ပြင်ဆင်ပြီးပါပြီ":["データベースの準備ができました", "The database is ready"],
 "သေချာလား? ထပ်နှိပ်ပါ":["よろしいですか？もう一度押してください", "Sure? Tap again"],
 "Bot ချိတ်ပြီးပါပြီ":["Botをつなぎました", "The bot is connected"],
 "ဘာကြောင့် ရုပ်သိမ်းတာလဲ":["取り消す理由", "Why are you taking it back?"],
 " ဝင်တာ သေချာပြီ၊ အတည်ပြုမယ်":[" の入金を確認済み：承認する", " has arrived: approve"],
 "Pro ဖွင့်ပေးပြီးပါပြီ":["Proを有効にしました", "Pro is on now"],
 "ဘာကြောင့် ငြင်းတာလဲ (ဝယ်သူ မြင်ရပါမယ်)":["却下の理由（購入者に表示）", "Why not? (buyers see this)"],
 "ငြင်းပယ်မယ်":["却下する", "Do not accept"],
 "ဖွင့်ပြီးပါပြီ။ ဝယ်သူတွေ သုံးလို့ရပါပြီ။":["オンにしました。購入者が使えます。","On. Buyers can use it now."],"ပိတ်ပြီးပါပြီ။ ဝယ်သူတွေ မမြင်ရတော့ပါ။":["オフにしました。購入者には表示されません。","Off. Buyers no longer see it."],"Stars ပြန်ပေးပြီး Pro ရက် နုတ်မယ်":["Starsを返してProの日数を減らす", "Give the Stars back and remove the Pro days"],
 "ငွေပြန်လွှဲပြီးပြီ၊ Pro ရက် နုတ်မယ်":["返金済み：Proの日数を減らす", "Money sent back: remove the Pro days"],
 "ပြန်အမ်းပြီးပါပြီ":["返金しました", "Refunded"],
 "ပြီးပါပြီ":["完了しました", "Done"],
 "ငြင်းပယ်ပြီးပါပြီ":["却下しました", "Not accepted"],
 "Pro ရုပ်သိမ်းပြီးပါပြီ":["Proを取り消しました", "Pro taken back"],
 "သက်တမ်းတိုးပြီးပါပြီ":["延長しました", "Extended"],
 "ပြောင်းထားတာ မရှိပါ":["変更はありません", "Nothing was changed"],
 "12 လ = ":["12か月 = ", "12 months = "],
 " · သေချာရင် ထပ်နှိပ်ပါ":[" · よければもう一度押す", " · tap again if sure"],
 "ဈေး သိမ်းပြီးပါပြီ":["料金を保存しました", "Prices saved"],
 "သိမ်းပြီးပါပြီ":["保存しました", "Saved"],
 "QR တင်ပြီးပါပြီ။ ကိုယ့်ဖုန်းနဲ့ scan ဖတ်ပြီး စစ်ကြည့်ပါ။":["QRを登録しました。自分のスマホで読み取って確認してください。", "QR added. Scan it with your own phone to check."]
};
function X(s){var l=P.LG(),t=TX[s];return l==='my'||!t?s:t[l==='ja'?0:1]}
var uid=null,D=0,tab='orders',st=null,L=null,F='pending',US=null,UD=null,SE=null,PIC={},AGAIN=0,Q='',MORE=0,n0=0;
var CUR={MMK:' ကျပ်',JPY:' ယန်း',XTR:' ⭐'},NM={kbz:'KBZ Pay',wave:'Wave Pay',aya:'AYA Pay',mab:'MAB Pay',paypay:'PayPay',paypal:'PayPal',stars:'Telegram Stars',kbz_auto:'KBZ Pay (auto)',wave_auto:'Wave Pay (auto)'},ST={created:'မပို့ရသေး',pending:'စစ်ရန်',paid:'ပေးပြီး',rejected:'ငြင်းပယ်',expired:'ပယ်ပြီး',refunded:'ပြန်အမ်းပြီး',active:'သုံးနေဆဲ',revoked:'ရုပ်သိမ်းထား',none:'Pro မရှိ'};
var AC={order_approve:'Order အတည်ပြု',order_reject:'Order ငြင်းပယ်',order_refund:'ငွေပြန်အမ်း',pro_extend:'သက်တမ်းတိုး',pro_revoke:'Pro ရုပ်သိမ်း',price_set:'ဈေးပြင်',method_set:'ပေးချေနည်းပြင်',qr_set:'QR ပြောင်း',legacy_approve:'ကုဒ်ဟောင်း အတည်ပြု',legacy_reject:'ကုဒ်ဟောင်း ငြင်းပယ်'};
var E={no_token:'Server မှာ BOT_TOKEN မထည့်ရသေးပါ။ Cloudflare မှာ အရင်ထည့်ပါ။',no_admin_tg:'ADMIN_TG_ID မှာ ကိုယ့် Telegram နံပါတ် (ဂဏန်းပဲ) ထည့်ပါ။',bad_token:'BOT_TOKEN မှားနေပါတယ်။ @BotFather က token ကို ပြန်စစ်ပါ။',start_bot:'Bot က သင့်ဆီ စာပို့လို့ မရပါ။ Telegram မှာ Bot ကို ဖွင့်ပြီး Start နှိပ်ပါ။ ADMIN_TG_ID ကိုလည်း ပြန်စစ်ပါ။',net:'Server ကို ဆက်သွယ်လို့ မရပါ။ အင်တာနက် စစ်ပြီး ပြန်စမ်းပါ။',duplicate:'ဒါကို လုပ်ပြီးသားပါ (သို့) ဒီ Transaction ID ကို သုံးပြီးသားပါ။',bad_order_status:'ဒီ order ကို ဆုံးဖြတ်ပြီးသားပါ။',bad_input:'ထည့်ထားတာ မှားနေပါတယ်။',not_found:'ရှာမတွေ့ပါ။',no_account:'QR ပုံ အရင်တင်ပါ။ ပြီးမှ ဖွင့်လို့ရပါမယ်။',bad_image:'JPG (သို့) PNG ပုံ ရွေးပါ။',too_large:'ပုံ ကြီးလွန်းပါတယ်။',telegram:'Telegram က လက်မခံပါ။ ဘာမှ မပြောင်းသေးပါ။',no_webhook:'Bot webhook မတွေ့ပါ။ TG_HOOK_SECRET ကို စစ်ပါ။',login_needed:'Login ပြန်ဝင်ပါ။'};
function UST(x){return x==='expired'?X('သက်တမ်းကုန်'):X(ST[x])}
function mo(n,c){return Number(n).toLocaleString('en-US')+X(CUR[c]||'')}
function dt(t){var x=new Date(t*1000),p=function(n){return String(n).padStart(2,'0')};return x.getFullYear()+'-'+p(x.getMonth()+1)+'-'+p(x.getDate())+' '+p(x.getHours())+':'+p(x.getMinutes())}
function toast(s,bad){var o=d.querySelector('.a-ts');if(o)o.remove();o=d.createElement('div');o.className='a-ts'+(bad?' bad':'');o.setAttribute('role',bad?'alert':'status');o.textContent=s;d.body.appendChild(o);setTimeout(function(){o.remove()},bad?7000:3500)}
function me(){try{return firebase.auth().currentUser}catch(e){return null}}
function api(m,u,b,raw){var c=me();return (c?c.getIdToken():Promise.reject()).then(function(t){var h={Authorization:'Bearer '+t};if(b)h['Content-Type']='application/json';return fetch(API+u,{method:m,headers:h,body:b?JSON.stringify(b):undefined,cache:'no-store'}).catch(function(){throw {code:'net'}})},function(){throw {code:'login_needed'}}).then(function(r){if(r.ok)return raw?r.blob():r.json();return r.json().catch(function(){return {}}).then(function(j){throw {code:j.error||'net'}})})}
function bad(e){if(e.code==='sign_in_again'){AGAIN=1;draw();scrollTo(0,0);return}if(e.code==='forbidden'||e.code==='not_ready'){st=e.code==='forbidden'?'no':'new';draw();return}toast(X(E[e.code]||E.net),1)}
function LD(){return '<div class="m-ld" role="status">'+X('ဖွင့်နေပါတယ်…')+'</div>'}

function signin(){return '<h2>Admin login</h2><p>'+X('Admin အဖြစ် သတ်မှတ်ထားတဲ့ Google အကောင့်နဲ့ ဝင်ပါ။')+'</p><button type="button" class="g-b" data-a="login">'+X('Google နဲ့ ဝင်မယ်')+'</button>'+(window.DKC&&DKC.s==='again'?'<p class="p-mu">'+X('ခလုတ်ကို နောက်တစ်ခါ နှိပ်ပါ။')+'</p>':'')}
function nope(){return '<p class="p-er">'+X('ဒီအကောင့်က Admin မဟုတ်ပါ။')+'</p><p>'+X('ကိုယ့်အကောင့်ကို Admin လုပ်ဖို့ ဒီ UID ကို Cloudflare မှာ ')+'<b>ADMIN_UIDS</b>'+X(' အဖြစ် ထည့်ပါ။ (UID က စကားဝှက် မဟုတ်ပါ)')+'</p><p class="a-o tx" style="font-weight:800">'+H(uid)+'</p><div class="a-bs"><button type="button" class="m-bt" data-c="'+H(uid)+'">Copy</button><button type="button" class="m-bt" data-a="out">'+X('အကောင့် ပြောင်းမယ်')+'</button></div>'}
function stats(){var m=function(a){return a.length?a.map(function(x){return mo(x.amount,x.currency)}).join('<br>'):'0'};return '<dl class="a-n">'+[[X('Pro ရဖူးသူ'),st.total],[X('သုံးနေဆဲ'),st.active],[X('သက်တမ်းကုန်'),st.expired],[X('စစ်ရန် order'),st.pendingOrders],[X('ဒီလ ရောင်းရငွေ'),m(st.monthSales)],[X('စုစုပေါင်း'),m(st.sales)]].map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>'}
function who(o){return H(o.email||o.uid)+(o.app_id?' · ID '+H(o.app_id):'')}
function more(){return MORE?'<p><button type="button" class="m-bt" data-a="more">'+X('နောက်ထပ် ကြည့်မယ်')+'</button></p>':''}
var V={
orders:function(){return (st.now&&(!st.lastJob||st.now-st.lastJob>7200)?'<p class="p-er">'+X('⚠️ အလိုအလျောက် အလုပ် (သတိပေးစာ) မလုပ်တာ ')+(st.lastJob?dt(st.lastJob)+X(' ကတည်းကပါ။'):X('ကြာပါပြီ။'))+X(' Cloudflare မှာ စစ်ပါ။ Pro သက်တမ်းစစ်တာကတော့ ပုံမှန်ပါပဲ။')+'</p>':'')+stats()+'<div class="a-tb" role="group" aria-label="'+X('Order အမျိုးအစား')+'">'+[['pending',X('စစ်ရန်')],['paid',X('ပေးပြီး')],['rejected',X('ငြင်းပယ်')],['',X('အားလုံး')]].map(function(x){return '<button type="button" data-f="'+x[0]+'" aria-pressed="'+(F===x[0])+'"'+(F===x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'+(!L?LD():L.length?L.map(function(o){return '<article class="a-o" data-id="'+o.id+'"><h3><span>'+mo(o.amount,o.currency)+'</span><em class="'+o.status+'">'+X(ST[o.status])+'</em></h3><p>'+(NM[o.method]||H(o.method))+' · '+o.months+X(' လ · ')+dt(o.created_at)+'</p><p><button type="button" class="p-cp" data-u="'+H(o.uid)+'">'+who(o)+'</button></p>'+(o.txn_ref?'<p>Transaction ID</p><p class="tx">'+H(o.txn_ref)+'</p>':'')+(o.reason?'<p class="p-mu">'+X('အကြောင်းပြချက်: ')+H(o.reason)+'</p>':'')+(PIC[o.id]?'<img class="pf" src="'+PIC[o.id]+'" alt="'+X('ငွေလွှဲ screenshot')+'">':'')+
 '<div class="a-bs">'+(o.has_proof&&!PIC[o.id]?'<button type="button" class="m-bt" data-o="pic">'+X('Screenshot ကြည့်မယ်')+'</button>':'')+(/pending|rejected/.test(o.status)&&o.txn_ref?'<button type="button" class="m-bt y" data-o="yes">'+X('✓ အတည်ပြု')+'</button>':'')+(o.status==='pending'?'<button type="button" class="m-bt" data-o="no">'+X('✕ ငြင်းပယ်')+'</button>':'')+(o.status==='paid'?'<button type="button" class="m-bt" data-o="back">'+X('ပြန်အမ်း')+'</button>':'')+'</div><div class="w"></div></article>'}).join('')+more():'<p class="p-no">'+(F==='pending'?X('စစ်ရန် order မရှိပါ။'):X('ဒီစာရင်းမှာ ဘာမှ မရှိသေးပါ။'))+'</p>')+(F==='pending'&&OC&&OC.length?'<h2>'+X('ကုဒ်ဟောင်း ပြောင်းခိုင်းထားသူများ')+'</h2><p class="p-mu">'+X('ကုဒ်အတု ဖြစ်နိုင်လို့ အရင်ရောင်းထားတဲ့ စာရင်းနဲ့ တိုက်ကြည့်ပြီးမှ အတည်ပြုပါ။')+'</p>'+OC.map(function(c){return '<article class="a-o" data-cl="'+c.id+'"><p class="tx">'+H(c.code)+'</p><p>ID '+H(c.app_id)+' · '+H(c.email||c.uid)+' · '+dt(c.created_at)+'</p><div class="a-bs"><button type="button" class="m-bt y" data-o="cyes">'+X('✓ အတည်ပြု')+'</button><button type="button" class="m-bt" data-o="cno">'+X('✕ ငြင်းပယ်')+'</button></div></article>'}).join(''):'')},
users:function(){var h='<form class="a-sr" data-f="find"><input class="a-in" name="q" value="'+H(Q)+'" placeholder="'+X('Email၊ User ID၊ UID')+'" aria-label="'+X('အသုံးပြုသူ ရှာရန်')+'" autocapitalize="none" autocomplete="off" required minlength="3"><button class="m-bt k">'+X('ရှာမယ်')+'</button></form>';
 if(UD){var p=UD.pro,u=UD.user;return h+'<article class="a-o"><h3><span>'+H(u.email||u.uid)+'</span><em class="'+p.status+'">'+UST(p.status)+'</em></h3><p>'+(p.lifetime?X('တစ်သက်တာ Pro'):p.expiresAt?X('သက်တမ်း ')+dt(p.expiresAt):X('Pro မရှိသေးပါ'))+'</p><p class="p-mu">'+(u.app_id?'ID '+H(u.app_id)+' · ':'')+'UID '+H(u.uid)+(u.tg_id?X(' · Telegram ချိတ်ထား'):'')+'</p></article><h2>'+X('Pro သက်တမ်းတိုးမယ်')+'</h2><form class="p-f" data-f="ext"><div class="a-sr" style="margin:0"><input class="a-in" name="n" inputmode="numeric" pattern="[0-9]+" placeholder="'+X('အရေအတွက်')+'" aria-label="'+X('အရေအတွက်')+'" required><select class="a-in" name="k" aria-label="'+X('ယူနစ်')+'"><option value="months">'+X('လ')+'</option><option value="days">'+X('ရက်')+'</option></select></div><input class="a-in" name="note" maxlength="300" placeholder="'+X('မှတ်ချက် (ဥပမာ လက်ဆောင်)')+'" aria-label="'+X('မှတ်ချက်')+'"><button class="p-go">'+X('တိုးမယ်')+'</button></form>'+(p.status==='active'?'<div class="a-bs"><button type="button" class="m-bt" data-a="rev">'+X('Pro ရုပ်သိမ်းမယ်')+'</button></div><div id="rv"></div>':'')+'<h2>'+X('Order များ')+'</h2>'+(UD.orders.length?'<ul class="a-ls">'+UD.orders.map(function(o){return '<li><b>'+o.months+X(' လ · ')+mo(o.amount,o.currency)+'</b> <span class="'+o.status+'">'+X(ST[o.status])+'</span><small>'+dt(o.created_at)+' · '+(NM[o.method]||'')+(o.txn_ref?' · '+H(o.txn_ref):'')+'</small></li>'}).join('')+'</ul>':'<p class="p-mu">'+X('မရှိသေးပါ။')+'</p>')+'<h2>'+X('သက်တမ်း မှတ်တမ်း')+'</h2><ul class="a-ls">'+UD.history.map(function(x){return '<li>'+({grant:X('တိုး'),expire:X('ကုန်'),revoke:X('ရုပ်သိမ်း'),refund:X('ပြန်အမ်း')})[x.action]+(x.lifetime?X(' · တစ်သက်တာ'):x.months?' · '+x.months+X(' လ'):x.days?' · '+x.days+X(' ရက်'):'')+' → '+dt(x.new_exp)+'<small>'+dt(x.at)+' · '+H(x.source)+(x.note?' · '+H(x.note):'')+'</small></li>'}).join('')+'</ul>'}
 var li=function(u){return '<li><button type="button" class="p-cp" data-u="'+H(u.uid)+'">'+who(u)+'</button><small>'+(u.lifetime?X('တစ်သက်တာ Pro'):u.expires_at?UST(u.status)+' · '+dt(u.expires_at):X('Pro မရှိ'))+'</small></li>'};
 return h+(US?(US.length?'<ul class="a-ls">'+US.map(li).join('')+'</ul>':'<p class="p-no">'+X('ရှာမတွေ့ပါ။ Email က order တင်ဖူးသူတွေအတွက်ပဲ ရှာလို့ရပါတယ်။')+'</p>'):'<p class="p-mu">'+X('Email၊ App ထဲက User ID (စာလုံး ၆ လုံး)၊ UID (သို့) Telegram နံပါတ်နဲ့ ရှာပါ။')+'</p>'+(RU?'<h2>'+X('နောက်ဆုံး Pro ရသူများ')+'</h2>'+(RU.length?'<ul class="a-ls">'+RU.map(li).join('')+'</ul>':'<p class="p-no">'+X('မရှိသေးပါ။')+'</p>'):LD()))},
set:function(){if(!SE)return LD();var pr=function(p,c){var x=SE.prices.filter(function(y){return y.plan_id===p&&y.currency===c})[0];return x?x.amount:''};
 var YD={m1:500,m3:1400,m6:2600,m12:4000},jp=function(p){return pr(p,'JPY')||YD[p]},rt=pr('m12','MMK')&&pr('m12','JPY')?Math.round(pr('m12','MMK')/pr('m12','JPY')*100)/100:30,empty=!SE.prices.some(function(x){return x.currency==='MMK'});
 return '<h2>'+X('ဈေးနှုန်း')+'</h2><p class="p-mu">'+X('ယန်းက ပုံသေပါ။ ပေါက်ဈေး ပြောင်းရင် ကျပ်ကို အလိုလို တွက်ပေးပါတယ် (၅၀၀ ကျပ်ပြည့်)။ ')+'<b>'+X('သိမ်းမယ်')+'</b>'+X(' နှိပ်မှ ပြောင်းပါမယ်။ အရင်တင်ထားတဲ့ order တွေ မပြောင်းပါ။')+'</p>'+(empty?'<p class="p-no">'+X('ဈေးတွေ ကြိုဖြည့်ထားပါတယ်။ စစ်ပြီး ')+'<b>'+X('ဈေးအားလုံး သိမ်းမယ်')+'</b>'+X(' ကို နှိပ်ပါ။')+'</p>':'')+'<form data-f="price" class="a-o"><label class="a-rt"><span>¥1 =</span><input class="a-in" name="rate" inputmode="decimal" pattern="[0-9]+([.][0-9]+)?" value="'+rt+'" aria-label="'+X('ပေါက်ဈေး ၁ ယန်း')+'"><span>'+X('ကျပ်')+'</span></label>'+SE.plans.map(function(p){return '<div class="a-pr"><b>'+p.months+X(' လ')+'</b><label><small>'+X('ဂျပန်ယန်း (JPY)')+'</small><input class="a-in" name="JPY_'+p.id+'" data-j="'+p.id+'" inputmode="numeric" pattern="[1-9][0-9]*" required value="'+jp(p.id)+'" aria-label="'+p.months+X(' လ ယန်း')+'"></label><label><small>'+X('မြန်မာကျပ် (MMK)')+'</small><input class="a-in" name="MMK_'+p.id+'" inputmode="numeric" pattern="[1-9][0-9]*" required value="'+(pr(p.id,'MMK')||k500(jp(p.id)*rt))+'" aria-label="'+p.months+X(' လ ကျပ်')+'"></label></div>'}).join('')+'<button class="p-go">'+X('ဈေးအားလုံး သိမ်းမယ်')+'</button></form>'+
 '<h2>'+X('QR Code နဲ့ ပေးချေနည်း')+'</h2>'+SE.methods.filter(function(m){return m.kind==='manual'}).map(function(m){return (m.id==='paypay'?'<h2>'+X('ယန်းနဲ့ ပေးချေနည်း')+'</h2><p class="p-mu">'+X('မသုံးရင် ပိတ်ထားလို့ ရပါတယ်။')+'</p>':'')+'<article class="a-o"><h3><span>'+H(m.name)+'</span><em class="'+(m.enabled?'active':'none')+'">'+(m.enabled?X('ဖွင့်ထား'):X('ပိတ်ထား'))+'</em></h3><div class="a-m" style="margin-top:12px">'+(PIC['q'+m.id]?'<img class="q" src="'+PIC['q'+m.id]+'" alt="'+H(m.name)+' QR">':'<div class="q">'+(m.has_qr?'…':X('QR မရှိသေး'))+'</div>')+'<div><label class="p-up" style="margin-bottom:12px"><span>'+(m.has_qr?X('QR ပုံ ပြောင်းမယ်'):X('QR ပုံ တင်မယ်'))+'</span><input type="file" accept="image/*" data-q="'+m.id+'"></label><form data-f="meth" data-m="'+m.id+'"><label>'+X('လက်ခံသူ နာမည် (ဝယ်သူ မြင်ရပါမယ်)')+'<input class="a-in" name="name" maxlength="100" value="'+H(m.details.name||'')+'"></label>'+(m.currency==='JPY'?'<label>'+X('အကောင့် / Link (QR မရှိရင်)')+'<input class="a-in" name="acc" maxlength="100" value="'+H(m.details.account||'')+'"></label>':'')+'<label class="a-sw"><input type="checkbox" name="on"'+(m.enabled?' checked':'')+'>'+X(' ဝယ်သူတွေ သုံးခွင့်ပြုမယ်')+'</label><button class="m-bt k">'+X('သိမ်းမယ်')+'</button></form></div></div></article>'}).join('')+
 '<h2>Telegram</h2>'+'<p class="p-mu">'+X('Order အသစ်ဝင်ရင် သင့် Telegram ဆီ စာပို့ပါမယ်။')+'</p><button type="button" class="m-bt k" data-a="tgt">'+X('🔔 စမ်းပို့ကြည့်မယ်')+'</button> <button type="button" class="m-bt" data-a="bots">'+X('🔧 Bot အခြေအနေ')+'</button><p class="p-mu" id="bots" role="status"></p><details><summary>'+X('ဝယ်သူတွေကို Bot နဲ့ ချိတ်ဖို့ (နောက်မှ)')+'</summary><p class="p-mu">'+X('Bot ဟောင်းရဲ့ code ကို အရင်ပြင်ပြီးမှ နှိပ်ပါ။')+'</p><button type="button" class="m-bt" data-a="hook">'+X('Bot ချိတ်ဆက်မှု ဖွင့်မယ်')+'</button></details>'},
pays:function(){return !L?LD():L.length?'<ul class="a-ls">'+L.map(function(p){return '<li><b>'+mo(p.amount,p.currency)+'</b> <span class="'+p.status+'">'+X(ST[p.status])+'</span><small>'+dt(p.paid_at)+' · '+(NM[p.provider]||H(p.provider))+' · '+H(p.provider_txn)+'<br>'+H(p.email||p.uid)+'</small></li>'}).join('')+'</ul>'+more():'<p class="p-no">'+X('ငွေပေးချေမှု မရှိသေးပါ။')+'</p>'},
log:function(){return !L?LD():L.length?'<ul class="a-ls">'+L.map(function(x){var j={};try{j=JSON.parse(x.detail)}catch(e){}return '<li>'+(X(AC[x.action])||H(x.action))+' · '+H(NM[x.target]||x.target||'')+(j.amount?' · '+mo(j.amount,j.currency):'')+(j.months?' · '+j.months+X(' လ'):'')+(j.days?' · '+j.days+X(' ရက်'):'')+'<small>'+dt(x.at)+(j.reason||j.note?' · '+H(j.reason||j.note):'')+'</small></li>'}).join('')+'</ul>'+more():'<p class="p-no">'+X('မှတ်တမ်း မရှိသေးပါ။')+'</p>'}};
/* visits: who, how often, from where (server: src/usage.js) */
var UL=null,UU=null,UQ='',UK='',UM=0,un=0;
function use(add){var n=++un,l=add&&UL&&UL[UL.length-1];if(!add)UL=null;draw();return api('GET','/v1/admin/usage?q='+encodeURIComponent(UQ)+'&country='+UK+(l?'&before='+l.last_at+'.'+encodeURIComponent(l.uid):'')).then(function(j){if(n!==un)return;UM=j.users.length>=100;UL=add?UL.concat(j.users):j.users;if(j.sum)UU=j.sum;draw()}).catch(bad)}
function land(c){if(!c)return X('မသိရ');if(c==='MM')return P.T('မြန်မာ','ミャンマー','Myanmar');try{return new Intl.DisplayNames([P.LG()==='my'?'my':P.LG()],{type:'region'}).of(c)}catch(e){return c}}
function flag(c){return c?String.fromCodePoint(127397+c.charCodeAt(0),127397+c.charCodeAt(1)):'❔'}
function byLand(a,f){var o={};a.forEach(function(x){var y=o[x.country]=o[x.country]||{c:x.country,n:0,t:[]},v=f(x);if(v){y.n+=v;y.t.push([x.city||X('မြို့ မသိရ'),v])}});return Object.keys(o).map(function(k){o[k].t.sort(function(a,b){return b[1]-a[1]});return o[k]}).filter(function(x){return x.n}).sort(function(a,b){return b.n-a.n})}
function rank(ic,nm,n,m,all){return '<i class="v-ic">'+ic+'</i><span class="v-nm">'+nm+'</span><b>'+n.toLocaleString('en-US')+'<small>'+Math.round(n*100/all)+'%</small></b><i class="v-br"><u style="width:'+Math.max(2,Math.round(n*100/m))+'%"></u></i>'}
function lands(a,pick){var m=a.length?a[0].n:1,all=a.reduce(function(s,x){return s+x.n},0);return a.length?'<div class="v-l">'+a.map(function(x){return '<details><summary>'+rank(flag(x.c),H(land(x.c)),x.n,m,all)+'</summary><div class="v-ct">'+x.t.slice(0,40).map(function(t){return '<span>'+H(t[0])+' <b>'+t[1]+'</b></span>'}).join('')+'</div>'+(pick?'<button type="button" class="m-bt" data-k="'+(x.c||'-')+'">'+X(UK===(x.c||'-')?'အားလုံး ပြန်ပြမယ်':'ဒီနိုင်ငံက လူတွေပဲ ပြမယ်')+'</button>':'')+'</details>'}).join('')+'</div>':'<p class="p-no">'+X('မရှိသေးပါ။')+'</p>'}
function brands(a){var o={},m,all=0;a.forEach(function(x){var k=x.brand||{android:X('Android (မသိရ)'),ios:'Apple',pc:'PC'}[x.plat]||X('မသိရ');o[k]=(o[k]||0)+x.n;all+=x.n});a=Object.keys(o).map(function(k){return [k,o[k]]}).sort(function(x,y){return y[1]-x[1]});if(!a.length)return '<p class="p-no">'+X('မရှိသေးပါ။')+'</p>';m=a[0][1];return '<div class="v-l">'+a.map(function(x){return '<div class="v-r">'+rank(x[0]==='PC'?'💻':/^[A-Z]/i.test(x[0])&&x[0].indexOf('Android')?'<em>'+x[0][0].toUpperCase()+'</em>':'📱',H(x[0]),x[1],m,all)+'</div>'}).join('')+'</div>'}
function ago(t){var a=new Date(t*1000),b=new Date();return a.toDateString()===b.toDateString()?X('ဒီနေ့')+' '+dt(t).slice(11):dt(t)}
function person(u){var n=u.name||'',c=0,i;for(i=0;i<u.uid.length;i++)c=(c*31+u.uid.charCodeAt(i))%6;var d=dev(u);
 return '<li><i class="v-av c'+c+'" aria-hidden="true">'+H((Array.from((n||u.email||'?').trim())[0]||'?').toUpperCase())+'</i><div class="v-who"><b>'+H(n||X('နာမည်မရှိ'))+(Date.now()/1000-u.first_at<86400?'<em>'+X('အသစ်')+'</em>':'')+'</b><span>'+H(u.email)+'</span></div><p class="v-tg"><span>'+flag(u.country)+' '+H(land(u.country))+(u.city?' · '+H(u.city):'')+'</span>'+(d?'<span>'+(u.plat==='pc'?'💻 ':'📱 ')+H(d)+'</span>':'')+'</p><dl><div><dt>App</dt><dd>'+u.app_n+'</dd></div><div><dt>Website</dt><dd>'+u.web_n+'</dd></div><div><dt>'+X('နောက်ဆုံး')+'</dt><dd class="s">'+ago(u.last_at)+(u.ver?'<small>v'+H(u.ver)+'</small>':'')+'</dd></div></dl></li>'}
function dev(u){var b=u.brand||'',m=u.model||'';return [b&&b!=='Apple'&&m.toLowerCase().indexOf(b.toLowerCase())!==0?b+' '+m:m,u.os||{android:'Android',ios:'iPhone/iPad',pc:'PC'}[u.plat]||''].filter(Boolean).join(' · ')}
V.use=function(){var s=UU,h='';if(!s&&!UL)return LD();
 if(s){var pc=s.users?Math.round(s.week*100/s.users):0,N=function(n){return Number(n).toLocaleString('en-US')};
 h='<section class="v-hero"><div><p>'+X('လူဦးရေ (Login)')+'</p><strong>'+N(s.users)+'</strong></div><div class="v-rg" style="--p:'+pc+'"><span><b>'+pc+'%</b><small>'+X('၇ ရက်')+'</small></span></div><dl><div><dt>'+X('၇ ရက်အတွင်း')+'</dt><dd>'+N(s.week)+'</dd></div><div><dt>'+X('App ဖွင့်တဲ့အကြိမ်')+'</dt><dd>'+N(s.app)+'</dd></div><div><dt>'+X('Website ဖွင့်တဲ့အကြိမ်')+'</dt><dd>'+N(s.web)+'</dd></div></dl></section>'
 +'<section class="v-tl"><img src="/doko/point.webp" alt="" width="84" height="84"><div><b>'+X('Telegram နေ့စဉ် အစီရင်ခံစာ')+'</b><p>'+X('နေ့တိုင်း မနက် ၉ နာရီ (ဂျပန်အချိန်) မှာ အလိုအလျောက် ပို့ပါတယ်။')+'</p><button type="button" class="m-bt" data-a="urep">'+X('📨 Telegram ဆီ ခု ပို့မယ်')+'</button></div></section>'
 +'<div class="v-g"><section><h2>'+X('နိုင်ငံနဲ့ မြို့ (Login ဝင်ထားသူ)')+'</h2>'+lands(byLand(s.places,function(x){return x.n}),1)+'</section>'+(s.phones?'<section><h2>'+X('ဖုန်း Brand')+'</h2>'+brands(s.phones)+'</section>':'')+'<section><h2>'+X('ဧည့်သည် (Login မဝင်) · ၃၀ ရက် အကြိမ်')+'</h2>'+lands(byLand(s.guests,function(x){return x.app+x.web}))+'</section></div>'}
 h+='<h2>'+X('အမည်စာရင်း')+(UK?' · '+(UK==='-'?X('မသိရ'):flag(UK)+' '+H(land(UK))):'')+'</h2><form class="a-sr" data-f="ufind"><input class="a-in" name="q" value="'+H(UQ)+'" placeholder="'+X('အမည် (သို့) Email')+'" aria-label="'+X('အမည် (သို့) Email')+'" autocapitalize="none" autocomplete="off"><button class="m-bt k">'+X('ရှာမယ်')+'</button></form>';
 h+=!UL?LD():UL.length?'<ul class="v-p">'+UL.map(person).join('')+'</ul>'+(UM?'<p><button type="button" class="m-bt" data-a="umore">'+X('နောက်ထပ် ကြည့်မယ်')+'</button></p>':''):'<p class="p-no">'+X('မရှိသေးပါ။')+'</p>';
 return h+'<p class="p-mu">'+X('နေရာက အင်တာနက်ချိတ်ဆက်မှုကနေ ခန့်မှန်းတာပါ။ VPN သုံးရင် မမှန်နိုင်ပါ။ ၃၀ မိနစ် နားပြီး ပြန်ဖွင့်ရင် ၁ ကြိမ် တိုးပါတယ်။')+'</p>'};
if(location.hash==='#use')tab='use';
var OC=null,RU=null;function k500(n){return Math.max(500,Math.round(n/500)*500)}
function draw(){if(!D){box.innerHTML=LD();return}if(!uid){box.innerHTML=signin();return}if(st==='no'){box.innerHTML=nope();return}if(st==='new'){box.innerHTML='<h2>'+X('ပထမဆုံး ပြင်ဆင်ခြင်း')+'</h2><p>'+X('Server အလုပ်လုပ်နေပါပြီ။ Database ကို တစ်ခါပဲ ပြင်ဆင်ရပါမယ်။')+'</p>'+(AGAIN?'<p class="p-er">'+X('Google နဲ့ နောက်တစ်ခါ အတည်ပြုပေးပါ။')+'</p><button type="button" class="m-bt" data-a="again">'+X('Google နဲ့ အတည်ပြုမယ်')+'</button>':'<button type="button" class="p-go" data-a="setup">'+X('Database ပြင်ဆင်မယ်')+'</button>');return}if(!st){box.innerHTML=LD();return}
 box.innerHTML=(AGAIN?'<div class="p-er">'+X('ပြင်ဆင်မှု လုပ်ဖို့ Google နဲ့ နောက်တစ်ခါ အတည်ပြုပေးပါ။ (၁၂ နာရီ တစ်ခါ)')+'<div class="a-bs"><button type="button" class="m-bt" data-a="again">'+X('Google နဲ့ အတည်ပြုမယ်')+'</button></div></div>':'')+'<nav class="a-tb" aria-label="Admin">'+[['orders','Order'],['use','🌏 '+X('သုံးသူ စာရင်း')],['users',X('Pro ရှာရန်')],['set',X('ဈေးနှင့် QR')],['pays',X('ငွေစာရင်း')],['log',X('မှတ်တမ်း')]].map(function(x){return '<button type="button" data-t="'+x[0]+'"'+(tab===x[0]?' class="on" aria-current="page"':'')+'>'+x[1]+(x[0]==='orders'&&st.pendingOrders?'<i>'+st.pendingOrders+'</i>':'')+'</button>'}).join('')+'</nav>'+V[tab]()}
function list(add){var n=++n0,last=add&&L&&L[L.length-1],b=last?(tab==='log'?last.id:tab==='pays'?last.paid_at:last.created_at):'';if(!add)L=null;
 var u=tab==='orders'?'/v1/admin/orders?status='+F+'&before='+b:tab==='pays'?'/v1/admin/payments?before='+b:'/v1/admin/log?before='+b;
 return api('GET',u).then(function(j){if(n!==n0)return;var a=j.orders||j.payments||j.log;MORE=a.length>=(tab==='log'?100:50);L=add?L.concat(a):a;draw()})}
function go(t){tab=t;MORE=0;L=null;draw();if(t==='use')use();else if(t==='set')settings();else if(t==='users'){UD=null;US=null;Q='';RU=null;draw();api('GET','/v1/admin/users').then(function(j){RU=j.users;if(tab==='users'&&!UD&&!US)draw()}).catch(bad)}else refresh()}
function refresh(){return Promise.all([api('GET','/v1/admin/stats').then(function(j){st=j}),tab==='orders'?api('GET','/v1/admin/legacy').then(function(j){OC=j.claims}):0]).then(function(){return tab==='use'?use():/orders|pays|log/.test(tab)?list():draw()}).catch(bad)}
function settings(){return api('GET','/v1/admin/settings').then(function(j){SE=j;draw();j.methods.filter(function(m){return m.has_qr&&!PIC['q'+m.id]}).forEach(function(m){api('GET','/v1/admin/methods/'+m.id+'/qr',null,1).then(function(b){PIC['q'+m.id]=URL.createObjectURL(b);var q=box.querySelector('[data-q="'+m.id+'"]');if(tab==='set'&&q){var o=q.closest('.a-m').querySelector('.q'),i=d.createElement('img');i.className='q';i.alt=m.name+' QR';i.src=PIC['q'+m.id];o.replaceWith(i)}}).catch(function(){})})}).catch(bad)}
function user(id){tab='users';UD=null;draw();return api('GET','/v1/admin/users/'+encodeURIComponent(id)).then(function(j){UD=j;draw();scrollTo(0,0)}).catch(bad)}
/* the tick is saved at once, and a new QR keeps the tick and the name that are on the screen */
function meth(f){return {enabled:f.on.checked,details:{name:f.elements.name.value,account:f.acc?f.acc.value:''}}}
box.addEventListener('change',function(e){var t=e.target,f=t.form;if(t.name!=='on'||!f||f.dataset.f!=='meth')return;var on=t.checked;t.disabled=true;api('PUT','/v1/admin/methods/'+f.dataset.m,Object.assign(meth(f),{enabled:on})).then(function(){toast(on?X('ဖွင့်ပြီးပါပြီ။ ဝယ်သူတွေ သုံးလို့ရပါပြီ။'):X('ပိတ်ပြီးပါပြီ။ ဝယ်သူတွေ မမြင်ရတော့ပါ။'));return settings()}).catch(function(x){t.disabled=false;t.checked=!on;bad(x)})});
function act(b,p,ok,then){b.disabled=true;p.then(function(){AGAIN=0;toast(ok);return then()}).catch(function(e){b.disabled=false;b.classList.remove('sure');bad(e)})}
/* risky buttons ask once more on the same spot */
function sure(b,t){if(b.classList.contains('sure'))return true;b.classList.add('sure');b.dataset.old=b.textContent;b.textContent=t;setTimeout(function(){if(b.isConnected&&!b.disabled){b.classList.remove('sure');b.textContent=b.dataset.old}},6000);return false}
function ask(w,label,btn,k){w.innerHTML='<form class="p-f" data-f="'+k+'" style="margin:14px 0 0"><label><span>'+label+'</span><input class="a-in" type="text" name="r" maxlength="300"></label><button class="m-bt r">'+btn+'</button></form>';w.querySelector('input').focus()}
box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.type==='submit')return;var S=b.dataset,a=S.a;
 if(S.c){navigator.clipboard.writeText(S.c).then(function(){toast(X('Copy ကူးပြီးပါပြီ'))},function(){})}else if(S.t)go(S.t);else if(S.f!==undefined){F=S.f;L=null;draw();list().catch(bad)}else if(S.u)user(S.u);
 else if(a==='login'){if(window.DKC)DKC.login()}else if(a==='out')DKC.logout();else if(a==='more')list(1).catch(bad);else if(a==='umore')use(1);else if(a==='urep')act(b,api('POST','/v1/admin/usage/report',{}),X('ပို့ပြီးပါပြီ။ Telegram ကို ကြည့်ပါ။'),function(){b.disabled=false});else if(S.k!==undefined){UK=UK===S.k?'':S.k;use()}
 else if(a==='again'){var p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({login_hint:(me()||{}).email||''});me().reauthenticateWithPopup(p).then(function(){return me().getIdToken(true)}).then(function(){AGAIN=0;draw();toast(X('အတည်ပြုပြီးပါပြီ။ ခုနက လုပ်တာကို ပြန်နှိပ်ပါ။'))},function(){toast(X('အတည်မပြုနိုင်ပါ။ ပြန်စမ်းပါ။'),1)})}
 else if(a==='setup')act(b,api('POST','/v1/admin/setup',{}),X('Database ပြင်ဆင်ပြီးပါပြီ'),refresh);
 else if(a==='tgt')act(b,api('POST','/v1/admin/telegram/test',{}),X('ပို့ပြီးပါပြီ။ Telegram ကို ကြည့်ပါ။'),function(){b.disabled=false});
 else if(a==='bots'){b.disabled=true;api('GET','/v1/admin/telegram/webhook').then(function(w){b.disabled=false;var o=d.getElementById('bots');if(o)o.innerHTML='<b>Bot worker:</b> '+H(w.host||'–')+'<br><b>'+X('စောင့်နေတဲ့စာ')+':</b> '+H(w.waiting)+'<br><b>Error:</b> '+(w.error?H(w.error)+' ('+dt(w.errorAt)+')':'–')}).catch(function(x){b.disabled=false;bad(x)})}
 else if(a==='hook'){if(sure(b,X('သေချာလား? ထပ်နှိပ်ပါ')))act(b,api('POST','/v1/admin/telegram/webhook',{}),X('Bot ချိတ်ပြီးပါပြီ'),draw)}
 else if(a==='rev')ask(d.getElementById('rv'),X('ဘာကြောင့် ရုပ်သိမ်းတာလဲ'),X('Pro ရုပ်သိမ်းမယ်'),'rev');
 else if(S.o){var r=b.closest('article'),id=r.dataset.id,o=id&&L.filter(function(x){return x.id===id})[0];
  if(S.o==='pic'){b.disabled=true;api('GET','/v1/admin/orders/'+id+'/proof',null,1).then(function(x){PIC[id]=URL.createObjectURL(x);draw()}).catch(function(x){b.disabled=false;bad(x)})}
  else if(S.o==='yes'){if(sure(b,mo(o.amount,o.currency)+X(' ဝင်တာ သေချာပြီ၊ အတည်ပြုမယ်')))act(b,api('POST','/v1/admin/orders/'+id+'/approve',{}),X('Pro ဖွင့်ပေးပြီးပါပြီ'),refresh)}
  else if(S.o==='no')ask(r.querySelector('.w'),X('ဘာကြောင့် ငြင်းတာလဲ (ဝယ်သူ မြင်ရပါမယ်)'),X('ငြင်းပယ်မယ်'),'rej');
  else if(S.o==='back'){if(sure(b,o.method==='stars'?X('Stars ပြန်ပေးပြီး Pro ရက် နုတ်မယ်'):X('ငွေပြန်လွှဲပြီးပြီ၊ Pro ရက် နုတ်မယ်')))act(b,api('POST','/v1/admin/orders/'+id+'/refund',{}),X('ပြန်အမ်းပြီးပါပြီ'),refresh)}
  else if(/^c/.test(S.o)){if(sure(b,X('သေချာလား? ထပ်နှိပ်ပါ')))act(b,api('POST','/v1/admin/legacy/'+r.dataset.cl,{approve:S.o==='cyes'}),X('ပြီးပါပြီ'),refresh)}}});
box.addEventListener('submit',function(e){e.preventDefault();var f=e.target,k=f.dataset.f,b=f.querySelector('button');
 if(k==='ufind'){UQ=f.q.value.trim();use()}
 else if(k==='find'){Q=f.q.value.trim();UD=null;US=null;api('GET','/v1/admin/users?q='+encodeURIComponent(Q)).then(function(j){US=j.users;draw()}).catch(bad)}
 else if(k==='rej')act(b,api('POST','/v1/admin/orders/'+f.closest('article').dataset.id+'/reject',{reason:f.r.value}),X('ငြင်းပယ်ပြီးပါပြီ'),refresh);
 else if(k==='rev')act(b,api('POST','/v1/admin/users/'+encodeURIComponent(UD.user.uid)+'/revoke',{reason:f.r.value,requestId:crypto.randomUUID()}),X('Pro ရုပ်သိမ်းပြီးပါပြီ'),function(){return user(UD.user.uid)});
 else if(k==='ext'){var x={note:f.note.value,requestId:f.dataset.r||(f.dataset.r=crypto.randomUUID())};x[f.k.value]=+f.n.value;act(b,api('POST','/v1/admin/users/'+encodeURIComponent(UD.user.uid)+'/extend',x),X('သက်တမ်းတိုးပြီးပါပြီ'),function(){return user(UD.user.uid)})}
 else if(k==='price'){var old=function(p,c){var y=SE.prices.filter(function(z){return z.plan_id===p&&z.currency===c})[0];return y?y.amount:0},ch=[];SE.plans.forEach(function(p){['JPY','MMK'].forEach(function(c){var v=+f[c+'_'+p.id].value;if(v!==old(p.id,c))ch.push([p.id,c,v])})});if(!ch.length){toast(X('ပြောင်းထားတာ မရှိပါ'));return}
  if(!sure(b,X('12 လ = ')+mo(+f.MMK_m12.value,'MMK')+X(' · သေချာရင် ထပ်နှိပ်ပါ')))return;act(b,ch.reduce(function(q,x){return q.then(function(){return api('PUT','/v1/admin/prices',{plan:x[0],currency:x[1],amount:x[2]})})},Promise.resolve()),X('ဈေး သိမ်းပြီးပါပြီ'),settings)}
 else if(k==='meth')act(b,api('PUT','/v1/admin/methods/'+f.dataset.m,meth(f)),X('သိမ်းပြီးပါပြီ'),settings)});
box.addEventListener('input',function(e){var t=e.target,f=t.form;if(!f||f.dataset.f!=='price'||!(t.name==='rate'||t.dataset.j))return;var x=+f.rate.value;if(!(x>0))return;SE.plans.forEach(function(p){if(t.name==='rate'||t.dataset.j===p.id){var j=+f['JPY_'+p.id].value;if(j>0)f['MMK_'+p.id].value=k500(j*x)}})});
box.addEventListener('change',function(e){var t=e.target,m=t.dataset.q;if(!m||!t.files[0])return;var f=t.files[0],g=box.querySelector('form[data-m="'+m+'"]');t.disabled=true;small(f).then(function(s){return api('PUT','/v1/admin/methods/'+m+'/qr',{image:s})}).then(function(){return api('PUT','/v1/admin/methods/'+m,meth(g))}).then(function(){if(PIC['q'+m])URL.revokeObjectURL(PIC['q'+m]);delete PIC['q'+m];toast(X('QR တင်ပြီးပါပြီ။ ကိုယ့်ဖုန်းနဲ့ scan ဖတ်ပြီး စစ်ကြည့်ပါ။'));return settings()}).catch(function(x){t.disabled=false;bad(x)})});
/* a QR stays sharp: the file is sent as it is when small enough, otherwise made smaller as PNG or high-quality JPEG */
function small(f){return new Promise(function(y,n){var r=new FileReader();r.onerror=function(){n({code:'bad_image'})};r.onload=function(){if(f.size<380000&&/png|jpeg|webp/.test(f.type)){y(r.result);return}var i=new Image();i.onerror=function(){n({code:'bad_image'})};i.onload=function(){var s=1200,o='';for(var k=0;k<6;k++,s*=.8){var z=Math.min(1,s/Math.max(i.naturalWidth,i.naturalHeight)),c=d.createElement('canvas');c.width=Math.round(i.naturalWidth*z);c.height=Math.round(i.naturalHeight*z);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);o=c.toDataURL('image/png');if(o.length>5e5)o=c.toDataURL('image/jpeg',.92);if(o.length<5e5)break}o.length<5e5?y(o):n({code:'too_large'})};i.src=r.result};r.readAsDataURL(f)})}
addEventListener('dkcloud',function(){var u=me(),n=u?u.uid:null;if(D&&n===uid){if(!uid)draw();return}D=1;uid=n;st=null;L=US=UD=SE=OC=null;draw();if(uid)refresh()});
d.addEventListener('visibilitychange',function(){if(d.visibilityState==='visible'&&uid&&st&&st.total!==undefined&&tab==='orders'&&!box.querySelector('.w form'))refresh()});
P.onLang(draw);
draw();
})();
