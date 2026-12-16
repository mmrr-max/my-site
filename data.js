// ============================================================
//  OCサイトのデータ（このファイルだけ書き換えればOK）
//  ・文字は " " の中に書く
//  ・画像は images フォルダに入れて "images/ファイル名.png" と書く
//    （空の "" のままだと自動で仮のシルエットが出ます）
// ============================================================

const SITE = {
  title: "OC Archive",
  en: "OC ARCHIVE",
  sub: "うちの子 総合アーカイブ",
  author: "み",
  intro: "ばらばらの世界に生きるうちの子たちを、ひとつにまとめました。",
  // サイトの一番下（フッター）とABOUTページに出す注意書き。1行ずつ書く。いらない行は消してOK
  notice: [
    "このサイトのイラストは、すべてAIで生成しています。",

  ],
  // キャラごとのネガティブプロンプトが空のときに使う、共通のネガティブプロンプト
  negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text",
  // マシュマロのURL（例："https://marshmallow-qa.com/xxxx"）。入れると、キャラページとABOUTに送るボタンが出る。空ならボタンは出ない
  marshmallow: "https://marshmallow-qa.com/bizjf3aujt2d2nf",
  // ABOUTページに並べるリンク。{ label: "表示名", url: "https://...", note: "ひとこと（省略可）" } を増やしていく
  links: [{ label: "X（旧Twitter）", url: "https://x.com/mrmr_mm00", note: "" },
    { label: "PixAIアカウント", url: "https://s.pix.ai/NQqflxF", note: "" },
    // { label: "X（旧Twitter）", url: "https://x.com/mrmr_mm00", note: "更新のお知らせ" },
  ],
  // 演出の設定
  // transition：ページ切り替え "glitch"（グリッチ）/ "ribbon"（リボン）/ "curtain"（レースのカーテン）/ "fade"（ふわっと）
  // noise：画面全体のざらっとしたノイズ / scanlines：ブラウン管のような横線 / glitch：見出しや立ち絵にときどきグリッチ
  fx: { transition: "glitch", noise: true, scanlines: false, glitch: true }
};

// ---------- 世界観（作品） ----------
// enFont: "Cormorant Garamond" / "Cinzel" / "Dela Gothic One" / "Oswald"
// font  : "Shippori Mincho"（明朝）/ "Kaisei Decol"（装飾）/ "Zen Maru Gothic"（丸ゴシック）/ "Zen Kaku Gothic New"（ゴシック）
const WORLDS = [
  {
    id: "kaisatsu", en: "SEE YOU AT THE GATE", added: "2026.12.08",
    name: "毎朝、改札で待ってる",
    mood: "大学生ラブコメ",
    desc: "同じ大学に通う2年生の、付き合って半年のカップル。口の悪いツンデレの莉子と、いつでも全力の犬系の陽太。",
    lore: [
      { h: "舞台", t: "東京郊外の私立大学と、その最寄り駅。別々の駅から通う二人は、毎朝改札で待ち合わせている。駅から大学までは坂道を歩いて10分。" },
      { h: "出会いから付き合うまで", t: "カフェで注文を三回言い間違えた春から、三度目の告白で「三回も言わせて、ごめん」と返事をもらった2年の初夏まで。" },
      { h: "お約束", t: "陽太が「好き」と言うと、莉子は「知ってる」と返す。付き合ってから一度も「私も」とは言っていない（言えない）。" },
      { h: "まわりの人たち", t: "莉子の「別に」の翻訳係・春野さくら、陽太の恋愛相談を一年分聞かされた大森健、そして陽太にそっくりな柴犬のこむぎ。" }
    ],
    theme: { dark: false, bg: "#fbf3ea", ink: "#2b201b", sub: "#7d665a", card: "#ffffff", line: "#eedccb", accent: "#e0624f", font: "Zen Maru Gothic", enFont: "Dela Gothic One" }
  },
  {
    id: "lumiere", en: "ST. LUMIERE", added: "2026.12.08",
    name: "聖リュミエール修道院の天使たち",
    mood: "表と裏のシスターメイド",
    desc: "丘の上の小さな修道院。宿坊で働くマリーとミサは、巡礼者から「修道院の天使」と呼ばれている。ただし、それは客の前だけの話。",
    lore: [
      { h: "修道院と宿坊", t: "湧き水を「奇跡の水」として伝え、一年じゅう巡礼者がやってくる。寄付金の半分は「天使の二人」目当てだと言われている。" },
      { h: "二人だけの場所", t: "礼拝堂裏の聖母像の陰は喫煙所。地下のワイン庫は合い鍵で開く晩酌場。鐘楼はカード賭博の場所。" },
      { h: "まわりの人たち", t: "二人を「自慢の天使たち」と信じている……ように見える院長シスター・グレース。説教の長いベネディクト神父。裏の顔を知る酒場「黒い子羊」の店主。" }
    ],
    theme: { dark: true, bg: "#141016", ink: "#f3edf1", sub: "#a99cab", card: "#1d1820", line: "#322a35", accent: "#e8a0b8", font: "Shippori Mincho", enFont: "Cormorant Garamond" }
  },
  {
    id: "reversi", en: "REVERSI", added: "2026.12.08",
    name: "双色遊撃隊《リヴァーシ》",
    mood: "白と黒のミリタリー",
    desc: "「色」が力になる世界で、色を持たない若者だけを集めた白と黒の二人一組の遊撃隊。隊員は5組10人。",
    lore: [
      { h: "彩術と色なし", t: "赤は炎を、青は水を、緑は風を呼ぶ「彩術」。その彩術が唯一効かないのが、生まれつき色を持たない「色なし」だ。" },
      { h: "二人一組", t: "白が敵の彩術をはね返し、黒がそれを飲み込んで消す。片方が倒れたら、相棒がその役目を「裏返して」引き継ぐ。" },
      { h: "色を持たない", t: "白と黒とグレー以外は身につけてはいけない。色のついた小物一つで、彩術が効くようになってしまう。" },
      { h: "部隊章", t: "白と黒の丸が半分ずつ重なった印。全員が左胸につけている。" }
    ],
    theme: { dark: false, bg: "#f1f0ed", ink: "#121212", sub: "#666462", card: "#ffffff", line: "#d4d2ce", accent: "#141414", font: "Zen Kaku Gothic New", enFont: "Oswald" }
  },
  {
    id: "muto", en: "MUTO CITY", added: "2026.12.08",
    name: "霧灯市の探偵と怪盗",
    mood: "霧とガス灯のミステリー",
    desc: "霧とガス灯の港町。怪盗は盗みの前に予告状を出し、探偵局はその怪盗に「専属探偵」を一人つける。探偵と怪盗は、必ず決まった相手と一対一で戦う。",
    lore: [
      { h: "霧灯市", t: "一年の半分以上を霧に包まれる、19世紀末の西洋風の港町。美術館や時計塔が多く、「怪盗の町」とも呼ばれている。" },
      { h: "専属探偵制度", t: "予告の時刻から夜明けまでが「勝負の時間」。捕まえれば探偵の勝ち、獲物を持って逃げきれば怪盗の勝ち。だから続いているペアの探偵は、全員が0勝。" },
      { h: "怪盗の夜会", t: "満月の夜に開かれる秘密の仮面舞踏会。招待状は、届いた本人にしか読めない特殊なインクで書かれている。" },
      { h: "町の決まりごと", t: "怪盗は人を傷つけてはいけない。探偵は自分の専属の怪盗以外を捕まえてはいけない。素顔を知っても公表してはいけない。" }
    ],
    theme: { dark: true, bg: "#0f1418", ink: "#e8edf1", sub: "#91a0ac", card: "#172027", line: "#25313a", accent: "#d2b878", font: "Shippori Mincho", enFont: "Cinzel" }
  },
  {
    id: "other", en: "OTHERS", added: "2026.12.13",
    name: "その他",
    mood: "世界観未定",
    desc: "世界観がまだ決まっていない子たち。設定が固まったら、それぞれの世界へ引っ越します。",
    lore: [],
    theme: { dark: true, bg: "#120c11", ink: "#f7e9f0", sub: "#bf9fb0", card: "#1d131b", line: "#3d2734", accent: "#ff8fbc", font: "Shippori Mincho", enFont: "Cinzel Decorative" }
  }
];

// ---------- キャラクター ----------
// image は立ち絵（背景を透過したPNGがいちばん映えます）/ icon は丸アイコン用（省略可）
// 画像がまだ images フォルダに無いキャラは、自動で仮のシルエットが表示されます
// prompt は画像生成用のプロンプト。look＝容姿 / outfit＝服装/ negative＝ネガティブ（空なら上の SITE.negative を使う）
//   look と outfit が両方空のキャラは、プロンプト欄自体が表示されません
// colors はイメージカラー。["#カラーコード", "色の名前"] を並べる（省略するとカードの色だけ表示）
// 誕生日はプロフィールに ["誕生日", "2月14日"] と書くと、誕生日カレンダーに載ります
// variants は立ち絵の差分。[{ label: "ボタンの名前", image: "画像" }, ...] の形で、1つ目が最初に表示される
// added は追加した日。書くと自動で更新履歴に載り、7日間「NEW」マークが付きます
const CHARS = [
  // ===== 毎朝、改札で待ってる =====
  {
    id: "riko", en: "RIKO NANASE", added: "2026.12.08", name: "七瀬 莉子", short: "莉子", kana: "ななせ りこ", world: "kaisatsu",
    role: "ツンデレ彼女", color: "#4f5f86", image: "images/riko.webp", icon: "images/riko_icon.webp",
    colors: [["#3b4a6b", "紺"], ["#8b7468", "アッシュブラウン"], ["#1c1c22", "黒"], ["#e9e4dc", "白"]],
    prompt: { look: "1girl, solo, ash brown hair, medium hair, straight hair, inward curl, swept bangs, black hairclip, dark brown eyes, tsurime, silver earrings", outfit: "navy blue sweater, cable knit sweater, white collared shirt, collar peeking out, black pleated skirt, miniskirt, black pantyhose, black loafers, black shoulder bag, dog keychain", negative: "" },
    tags: ["口が悪い", "照れると耳から赤い", "甘いもの好き（と言わない）"],
    catch: "「別に、あんたのために早く来たわけじゃないから。……電車が、たまたま早かっただけ」",
    profile: [["年齢", "20歳（大学2年・文学部）"], ["誕生日", "2月14日"], ["身長", "156cm"], ["一人称", "私"], ["バイト", "カフェ「ひだまり」の店員"], ["好き", "甘いもの、猫、読書、陽太の作る卵焼き"], ["苦手", "人前でくっつかれること、ホラー映画、朝の満員電車"]],
    story: "素直じゃなくて、思っていることの反対を言ってしまう。陽太に「好き」と言われると「知ってる」と返し、「会いたかった」と言われると「昨日会ったでしょ」と返す。\n\nでも、行動はぜんぶ正直。陽太の髪がはねていると黙って直し、陽太が風邪をひくと「ついでに買っただけ」と言ってスポーツドリンクを三本持ってくる。照れると髪の毛先を指でくるくる巻く。"
  },
  {
    id: "hinata", en: "HINATA INUKAI", added: "2026.12.08", name: "犬飼 陽太", short: "陽太", kana: "いぬかい ひなた", world: "kaisatsu",
    role: "犬系元気彼氏", color: "#c99f74", image: "images/hinata.webp", icon: "images/hinata_icon.webp",
    colors: [["#cfa98a", "ミルクティー"], ["#f1e6cf", "クリーム"], ["#5b7aa6", "デニム"], ["#d8c6a8", "ベージュ"]],
    prompt: { look: "1boy, solo, light brown hair, fluffy hair, messy hair, medium hair, ahoge, light brown eyes, tareme, smile, fang", outfit: "cream hoodie, oversized hoodie, denim jacket, open jacket, layered clothes, beige pants, wide pants, white sneakers, black backpack, cat keychain", negative: "" },
    tags: ["全力", "しっぽが見える", "料理上手"],
    catch: "「莉子ちゃーん！おはよ！今日も会えてうれしい！」",
    profile: [["年齢", "20歳（大学2年・経済学部）"], ["誕生日", "8月8日"], ["身長", "178cm"], ["一人称", "俺"], ["サークル", "フットサル部"], ["好き", "莉子、卵焼き、散歩、褒められること、柴犬のこむぎ"], ["苦手", "莉子に既読無視されること、「待て」、朝起きること"]],
    story: "明るくて素直で、嬉しいことはぜんぶ顔と声に出る。莉子を見つけると遠くからでも分かるくらい全力で手を振り、周りからは「しっぽが見える」と言われている。\n\nただ、莉子の「別に」の意味だけは、いつも正しく分かっている。本当に嫌がっているときと、照れているだけのときを、絶対に間違えない。"
  },

  // ===== 聖リュミエール修道院の天使たち =====
  {
    id: "marie", en: "MARIE", added: "2026.12.08", name: "マリー", short: "マリー", kana: "表は天使、裏は毒舌", world: "lumiere",
    role: "宿坊のメイド", color: "#e3a1b6", image: "images/marie.webp", icon: "images/marie_icon.webp",
    colors: [["#f3b9cb", "淡いピンク"], ["#ffffff", "白"], ["#1d1a1f", "黒"]],
    variants: [{ label: "表の顔", image: "images/marie.webp" }, { label: "裏の顔", image: "images/marie_ura.webp" }],
    prompt: { look: "girl, young adult, 1.3::long hair reaching the waist, pale pink hair, fluffy wavy hair, low two side up, soft bangs::, 1.2::the side tails and the long hair falling freely over the shoulders::, 1.25::droopy eyes, rose pink eyes, glossy eyes with multiple highlights, long eyelashes::, 1.2::very thin simple line eyebrows::, round soft face, porcelain pale skin, light blush,", outfit: "1.2::small pink ribbons on the two side up, a small short white sister veil with frilled edges pinned at the back of the head behind the hair ties::, 1.15::a white rounded collar, a small silver cross pendant::, 1.3::a classical maid dress, a black dress with puffy short sleeves and an above-the-knee hem, white lace trim along the collar and sleeves, a layered petticoat with pink lace peeking out at the hem::, 1.25::a white frilled apron with a scalloped hem and a large pink bow at the chest, the corner of a deck of playing cards peeking out of the apron pocket, a small white prayer book hanging at the waist on a pink ribbon::, 1.2::white thigh-high socks with small pink ribbons at the top, black platform strap shoes::, 1.1::modest neat outfit::,", negative: "thick eyebrows, tsurime, long veil, full nun habit, veil covering the hair, twintails, ponytail, short hair, red eyes, long skirt, child, aged down" },
    tags: ["微笑みの天使", "寄付金を一円単位で計算", "カードのイカサマ"],
    catch: "表「神のご加護がありますように♡」 / 裏「……で、あのジジイの寄付金いくらだった？」",
    profile: [["年齢", "20歳"], ["身長", "155cm"], ["修道院に来て", "5年（15歳のとき）"], ["一人称", "表は「わたし」、裏は「あたし」"], ["お酒", "甘いリキュールのソーダ割り。弱いのにすぐ飲む"], ["好き", "カードの賭けごと、寄付金の計算、甘いお酒、ミサをからかうこと"], ["苦手", "早朝のお祈り、説教の長い神父、負けること"]],
    story: "巡礼者にいちばん人気の、微笑みの天使。舌打ちのあと0.5秒で天使の笑顔に戻る。\n\n港町の裏通りで、カードのイカサマと可愛い笑顔で生きてきた。15歳のとき修道院の寄付金箱を盗もうとして院長に捕まり、「ちょうど、宿坊の人手が足りなかったの」とだけ言われた。今では、どこまでが演技なのか自分でも少し分からなくなってきている。"
  },
  {
    id: "misa", en: "MISA", added: "2026.12.08", name: "ミサ", short: "ミサ", kana: "表はお人形、裏は酒豪", world: "lumiere",
    role: "宿坊のメイド", color: "#8b7ea3", image: "images/misa.webp", icon: "images/misa_icon.webp",
    colors: [["#1d1a1f", "黒"], ["#ffffff", "白"], ["#9b8fb0", "くすんだラベンダー"]],
    variants: [{ label: "表の顔", image: "images/misa.webp" }, { label: "裏の顔", image: "images/misa_ura.webp" }],
    prompt: { look: "1girl, solo, black hair, bob cut, blunt bangs, short hair, lavender eyes, half-closed eyes, expressionless", outfit: "long black nun veil, white trim, white high collar, black neck ribbon, black cross choker, black maid dress, long sleeves, ankle-length dress, white long apron, black lace gloves, black pantyhose, garter belt, black lace-up boots, ankle boots", negative: "" },
    tags: ["無口", "底なしの酒豪", "いつも半目"],
    catch: "表「……いらっしゃいませ」 / 裏「……あー、だる。酒。あと火」",
    profile: [["年齢", "20歳"], ["身長", "160cm"], ["修道院に来て", "4年（16歳のとき）"], ["一人称", "わたし"], ["お酒", "ウイスキーとビール。酔ったところを誰も見たことがない"], ["好き", "酒、昼寝、一本目の煙草、マリーの負けた顔"], ["苦手", "早起き、賛美歌の練習、ノンアルコール、自分の家の話"]],
    story: "お人形のように静かなメイド。巡礼者からは「神秘的」と言われているが、実際はただ眠いだけ。それでも宿坊12室の掃除を毎朝一人で完璧に終わらせる。\n\n町の小さな酒蔵の娘だったが、16歳の冬に火事で家族も家もなくし、院長に引き取られた。一言も話さなかった彼女に最初に「賭けよう」とトランプを配ったのが、マリーだった。"
  },

  // ===== 双色遊撃隊《リヴァーシ》 =====
  {
    id: "lionel", en: "LIONEL", added: "2026.12.08", name: "ライオネル", short: "ライオネル", kana: "白獅子・大剣", world: "reversi",
    role: "白・隊長", color: "#d6d4cf", image: "images/lionel.webp", icon: "images/lionel_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, white hair, voluminous hair, lion mane hair, shoulder-length hair, grey eyes, grin, tall", outfit: "white military coat, black trim, white cape, white fur collar, black aiguillette, huge sword, white greatsword, lion head crossguard, black blade edge, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["豪快", "部下は家族", "作戦無視の突撃"],
    catch: "「彩術が怖い？　大丈夫だ、俺たちには効かねえ！」",
    profile: [["年齢", "23歳"], ["身長", "185cm"], ["一人称", "俺"], ["武器", "大剣「レグルス」。つばが獅子の顔の形"], ["好き", "肉料理、部下の自慢話、昼寝"], ["苦手", "書類仕事、静かに待つこと、セーブルの「隊長」という冷たい声"]],
    story: "豪快で面倒見がいい、史上最年少の隊長。作戦を無視して一人で突っ込んでいくこともある。\n\n名門の彩術師の家に生まれたが色なしで、「家の恥」として追い出され、リヴァーシの最初の隊員になった。「ここにいるやつは、誰も恥じゃねえ」が口ぐせ。"
  },
  {
    id: "sable", en: "SABLE", added: "2026.12.08", name: "セーブル", short: "セーブル", kana: "黒豹・大鎌", world: "reversi",
    role: "黒・副隊長", color: "#3a3a3a", image: "images/sable.webp", icon: "images/sable_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, black hair, long hair, straight hair, high ponytail, silver eyes, sharp eyes, expressionless", outfit: "black military uniform, tight-fitting uniform, white trim, long black waist sash, white aiguillette, huge scythe, black scythe, curved blade, white blade edge, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["冷静", "予備の作戦", "隊長としか呼ばない"],
    catch: "「隊長。……作戦は、先ほど説明しましたよね」",
    profile: [["年齢", "22歳"], ["身長", "168cm"], ["一人称", "私"], ["武器", "大鎌「ノクス」。刃が豹の爪のように反っている"], ["好き", "静かな夜、紅茶（ミルクなし）、作戦どおりに進む戦い"], ["苦手", "隊長の独断、大きな声、自分に向けられる優しい言葉"]],
    story: "無口で冷静。作戦を立てるのはいつも彼女で、それを隊長に壊されるのもいつものこと。隊長が突っ込んだときのための予備の作戦も必ず用意している。\n\n港町の裏通りで育った孤児。訓練所でライオネルに「お前が副隊長だ」と勝手に指名され、断る理由を探しているうちに三年がたった。"
  },
  {
    id: "odette", en: "ODETTE", added: "2026.12.08", name: "オデット", short: "オデット", kana: "白鳥・騎槍", world: "reversi",
    role: "白・突撃兵", color: "#dcdad6", image: "images/odette.webp", icon: "images/odette_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, white hair, hair bun, single hair bun, white feather hair ornament, grey eyes, serious", outfit: "white military jacket, black trim, white feather skirt, tutu, swan neck collar, white ballet boots, lance, white lance, conical lance, feather decoration, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["双子の姉", "一直線", "妹にだけ甘い"],
    catch: "「参ります。……一直線に」",
    profile: [["年齢", "19歳（双子の姉）"], ["身長", "160cm"], ["一人称", "わたくし"], ["武器", "騎槍「アラベスク」。持ち手に白い羽根飾り"], ["好き", "バレエ、早朝の練習、妹の寝顔"], ["苦手", "妹のいたずら、寄り道、曲がったこと"]],
    story: "真面目で、自分にも他人にも厳しい。槍で一直線に突っ込む戦い方は、迷いのない性格そのもの。\n\n旅回りのバレエ団で育ったが、色なしのせいで「衣装の色が映えない」と一度も舞台に立てなかった。「白と黒だけでも、踊れる場所はある」と、妹と二人で部隊の門を叩いた。"
  },
  {
    id: "odile", en: "ODILE", added: "2026.12.08", name: "オディール", short: "オディール", kana: "黒鳥・大弓", world: "reversi",
    role: "黒・弓兵", color: "#353535", image: "images/odile.webp", icon: "images/odile_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, black hair, hair bun, single hair bun, loose strand of hair, sidelocks, black feather hair ornament, silver eyes, smirk", outfit: "black military jacket, white trim, black feather skirt, tutu, black ballet boots, huge bow (weapon), black bow, black swan wing design, black feather arrows, white bowstring, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["双子の妹", "いたずら好き", "一本も外さない"],
    catch: "「お姉さまが『参ります』なら、わたしは『帰ります』。ふふっ」",
    profile: [["年齢", "19歳（双子の妹）"], ["身長", "160cm"], ["一人称", "わたし"], ["武器", "大弓「フェッテ」。黒鳥が翼を広げた形"], ["好き", "姉をからかうこと、夜更かし、甘いもの"], ["苦手", "早起き、真面目な話、姉が怪我をすること"]],
    story: "いたずら好きで、いつも姉と正反対のことを言う。でも、弓で姉の背中を守るときだけは一本も外さない。\n\n姉の前では絶対に言わないが、世界でいちばん姉が好き。槍と弓で戦いながら、二人は今も踊っているつもりでいる。"
  },
  {
    id: "merino", en: "MERINO", added: "2026.12.08", name: "メリノ", short: "メリノ", kana: "白羊・大盾", world: "reversi",
    role: "白・守備兵", color: "#e0ddd6", image: "images/merino.webp", icon: "images/merino_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, very tall, white hair, curly hair, fluffy hair, ram horn hair ornament, grey eyes, tareme, sleepy, gentle smile", outfit: "oversized white military uniform, fluffy white collar, black belt, black gloves, black combat boots, huge shield, white tower shield, ram head emblem, black iron rim, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["部隊でいちばん大きい", "ごはん係", "おっとり"],
    catch: "「だいじょうぶ。みんな、ぼくの後ろにいてね」",
    profile: [["年齢", "21歳"], ["身長", "192cm"], ["一人称", "ぼく"], ["武器", "大盾「シェパード」。人が二人隠れられるほど大きい"], ["好き", "昼寝、料理、もこもこしたもの"], ["苦手", "仲間が怪我をすること、けんか、雷"]],
    story: "大柄でおっとりした優しい人。戦いはあまり好きではないが、仲間を守るときだけは誰よりも前に立つ。\n\n山の牧場で羊飼いをしていた。ある冬、羊小屋に忍び込んだやせこけた少年を追い出さずにスープを分けた。それがガルムだ。"
  },
  {
    id: "garm", en: "GARM", added: "2026.12.08", name: "ガルム", short: "ガルム", kana: "黒狼・大斧", world: "reversi",
    role: "黒・斬り込み兵", color: "#2f2f2f", image: "images/garm.webp", icon: "images/garm_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, black hair, wolf cut, spiked hair, silver eyes, glaring, small fang", outfit: "black hooded uniform, wolf ear hood, fur-trimmed hood, torn sleeves, white fang necklace, black combat boots, huge axe, black battle axe, wolf head blade, white fangs, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["血の気が多い", "メリノにだけ素直", "野菜が嫌い"],
    catch: "「どけ。……メリノの前に立つやつは、全部たたき割る」",
    profile: [["年齢", "18歳"], ["身長", "172cm"], ["一人称", "俺"], ["武器", "大斧「フェンリル」。刃が狼の横顔の形"], ["好き", "肉、メリノのスープ、風の強い日"], ["苦手", "頭をなでられること（メリノ以外）、待機命令、野菜"]],
    story: "命令より先に体が動く。隊長の言うこともあまり聞かないが、メリノに「待って」と言われると、ちゃんと止まる。\n\n戦争で村をなくし、幼いころから山で一人で生きてきた。「黒い狼が出る」と恐れられていたのは彼のこと。"
  },
  {
    id: "arpeggio", en: "ARPEGGIO", added: "2026.12.08", name: "アルペジオ", short: "アルペジオ", kana: "白鍵・ガトリング", world: "reversi",
    role: "白・制圧射撃兵", color: "#d9d7d2", image: "images/arpeggio.webp", icon: "images/arpeggio_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, petite, white hair, short twintails, black hair ribbon, grey eyes, big round eyes, open mouth, smile", outfit: "white military jacket, black trim, piano keys pattern pleated skirt, piano keys necktie, white thighhighs, black platform boots, gatling gun, huge white gatling gun, piano keys ammo belt, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["部隊の最年少", "歌いながら撃つ", "おしゃべり"],
    catch: "「いっくよー！　ドレミファソラシドー！！」",
    profile: [["年齢", "17歳"], ["身長", "150cm"], ["一人称", "あたし"], ["武器", "ガトリング「フォルティッシモ」。弾帯が鍵盤の形"], ["好き", "歌うこと、大きな音、フラットに話しかけること"], ["苦手", "静かにしていること、待ち伏せ、弾切れ"]],
    story: "元気でおしゃべり。部隊のみんなから妹のように可愛がられていて、無口なフラットに一日中話しかけている。\n\n音楽学校の生徒だったが、色なしは「音に色がない」と言われ、演奏会に出してもらえなかった。だから今は、戦場を自分の舞台だと思っている。"
  },
  {
    id: "flat", en: "FLAT", added: "2026.12.08", name: "フラット", short: "フラット", kana: "黒鍵・対物ライフル", world: "reversi",
    role: "黒・狙撃兵", color: "#333333", image: "images/flat.webp", icon: "images/flat_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, black hair, low ponytail, long bangs, hair over one eye, silver eyes, half-closed eyes", outfit: "black long coat, military coat, piano keys pattern hem, white trim, black headphones around neck, black long boots, anti-materiel rifle, black sniper rifle, white metronome ornament, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["一発しか撃たない", "耳がいい", "片目に前髪"],
    catch: "「……一発でいい。余計な音は、いらない」",
    profile: [["年齢", "20歳"], ["身長", "178cm"], ["一人称", "僕"], ["武器", "対物ライフル「ソステヌート」"], ["好き", "静かな場所、ピアノの調律、雨の音"], ["苦手", "大きな音（アルペジオの歌だけは平気）、人混み、外すこと"]],
    story: "物静かで、音にとても敏感。彩術が生まれる前の小さな音まで聞き分ける。一発しか撃たず、外したことはない。\n\nピアノの調律師の息子。色なしだったが、耳は誰よりもよかった。アルペジオの歌が止まったら、それが彼の撃つ合図。"
  },
  {
    id: "chizuru", en: "CHIZURU", added: "2026.12.08", name: "千鶴", short: "千鶴", kana: "白鶴・大太刀", world: "reversi",
    role: "白・剣士", color: "#dbd9d4", image: "images/chizuru.webp", icon: "images/chizuru_icon.webp",
    colors: [["#f4f4f2", "白"], ["#1b1b1b", "黒"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1girl, solo, white hair, very long hair, hime cut, small black hair ornament, grey eyes, sharp eyes, downcast eyes", outfit: "white kimono-style uniform, wide sleeves, black sleeve ends, black hakama skirt, pleated skirt, white tabi, black platform sandal boots, odachi, white sheath, black hilt wrap, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["凛としている", "刀を抜くと少し笑う", "怒らせてはいけない"],
    catch: "「参ります。……刃を抜いたら、戻りませんので」",
    profile: [["年齢", "21歳"], ["身長", "163cm"], ["一人称", "私"], ["武器", "大太刀「白露（しらつゆ）」"], ["好き", "早朝の素振り、抹茶（部隊では飲めない）、静かな雪の日"], ["苦手", "八咫の悪ふざけ、散らかった部屋"]],
    story: "凛としていて礼儀正しい。いつも静かだが、刀を抜く瞬間だけ少し笑う。部隊でいちばん怒らせてはいけない人。\n\n山奥の社の娘。色なしは「神に色をもらえなかった子」とされ、巫女にはなれなかった。かわりに、社に伝わる大太刀の剣術を一人で身につけた。"
  },
  {
    id: "yata", en: "YATA", added: "2026.12.08", name: "八咫", short: "八咫", kana: "鴉・金砕棒", world: "reversi",
    role: "黒・重撃兵", color: "#2c2c2c", image: "images/yata.webp", icon: "images/yata_icon.webp",
    colors: [["#1b1b1b", "黒"], ["#f4f4f2", "白"], ["#9a9a9a", "グレー"]],
    prompt: { look: "1boy, solo, black hair, messy hair, medium hair, short ponytail, silver eyes, narrowed eyes, smile, crow mask on side of head, black beak half mask", outfit: "black kimono-style uniform, black feather shoulder pads, white sash, white trim, black one-tooth geta boots, kanabo, black spiked club, white spike tips, military uniform, insignia on left chest, black and white theme", negative: "lowres, worst quality, low quality, bad anatomy, bad hands, extra fingers, missing fingers, blurry, jpeg artifacts, watermark, signature, text, red, blue, green, yellow, pink, purple, orange, brown, gold, colorful, colored eyes" },
    tags: ["飄々", "お調子者", "千鶴さんとさん付け"],
    catch: "「まあまあ。金砕棒で殴れば、だいたい片付くって」",
    profile: [["年齢", "20歳"], ["身長", "180cm"], ["一人称", "俺"], ["武器", "金砕棒「黒鉄（くろがね）」"], ["好き", "光るもの、屋根の上、千鶴をからかうこと"], ["苦手", "正座、早起き、千鶴に本気で怒られること"]],
    story: "飄々としたお調子者。いつもふざけているが、けんかは部隊でも指折りの強さで、金砕棒を片手で軽々と振り回す。\n\n千鶴と同じ山の、社の参道に住んでいた少年。千鶴が山を降りるとき、「俺も行く」とだけ言ってついてきた。"
  },

  // ===== 霧灯市の探偵と怪盗 =====
  {
    id: "shion", en: "SHION KIRISHIMA", added: "2026.12.08", name: "霧島 シオン", short: "シオン", kana: "きりしま しおん", world: "muto",
    role: "探偵", color: "#6c7480", image: "images/shion.webp", icon: "images/shion_icon.webp",
    colors: [["#7d838c", "灰色"], ["#1d1d22", "黒"]],
    prompt: { look: "1girl, solo, grey hair, bob cut, grey eyes, serious, expressionless", outfit: "detective, black inverness coat, grey vest, white shirt, black necktie, black gloves, holding magnifying glass, victorian clothes", negative: "" },
    tags: ["0勝41敗", "笑わない", "嘘を見抜く"],
    catch: "「今夜こそ捕まえます。……何ですか、そのバラは」",
    profile: [["年齢", "19歳"], ["身長", "158cm"], ["一人称", "私"], ["探偵局の順位", "12位"], ["好き", "ブラックコーヒー、パズル、町の地図、こっそり甘い焼き菓子"], ["苦手", "笑うこと、手品、「惜しかったね」という言葉"]],
    story: "生真面目で、笑わない。負けた夜は必ず朝まで反省会をする。町の地図を裏通りや下水道まで全部覚えているのに、ルナールは潰したはずの道から消える。\n\n孤児院育ち。10歳の冬、いつも一緒にいた幼なじみのハルが「すぐ戻る」と言って霧の夜に出ていき、そのまま帰らなかった。探偵になったのは、ハルを見つけるためだ。"
  },
  {
    id: "renard", en: "RENARD", added: "2026.12.08", name: "ルナール", short: "ルナール", kana: "怪盗", world: "muto",
    role: "怪盗", color: "#a8c1d8", image: "images/renard.webp", icon: "images/renard_icon.webp",
    colors: [["#ffffff", "白"], ["#c9ced6", "銀"], ["#a9c8e6", "淡い青"]],
    prompt: { look: "1boy, solo, silver hair, medium hair, pale blue eyes, confident smile, white masquerade mask", outfit: "phantom thief, white tailcoat, white top hat, white cape, pale blue lining, silver crescent moon brooch, white gloves, holding white rose", negative: "" },
    tags: ["キザ", "白いバラ", "仮面を外さない"],
    catch: "「ごきげんよう、探偵さん。今夜も素敵なしかめ面だ」",
    profile: [["年齢", "20歳"], ["身長", "178cm"], ["一人称", "僕"], ["予告状", "白い紙に、銀の三日月の封蝋"], ["好き", "月夜、紅茶、手品、シオンの悔しがる顔"], ["苦手", "雨（白い服が汚れる）、犬、孤児院の前の通り"]],
    story: "キザで余裕たっぷり。どんなに追い詰められても笑っている。号外が出ると彼の絵姿が飛ぶように売れる。\n\n盗むのは、元の持ち主から不正に奪われたものだけ。盗みのあと、シオンにだけ白いバラを一本残していく。ほかの探偵や警官には、一度も渡したことがない。"
  },
  {
    id: "reiji", en: "REIJI KUON", added: "2026.12.08", name: "久遠 レイジ", short: "レイジ", kana: "くおん れいじ", world: "muto",
    role: "探偵", color: "#b39d7c", image: "images/reiji.webp", icon: "images/reiji_icon.webp",
    colors: [["#cdb895", "ベージュ"], ["#1d1d22", "黒"]],
    prompt: { look: "1boy, solo, light brown hair, messy hair, brown eyes, sleepy eyes, half-closed eyes, lollipop in mouth", outfit: "detective, beige trench coat, loose black necktie, white shirt, black pants, hands in pockets", negative: "" },
    tags: ["順位1位", "やる気がない天才", "いちご味の飴"],
    catch: "「だる……犯人？　そこの三番目の人。じゃ、帰って寝るわ」",
    profile: [["年齢", "20歳"], ["身長", "175cm"], ["一人称", "俺"], ["探偵局の順位", "1位"], ["好き", "棒つきの飴（いちご味のみ）、昼寝、雨の日"], ["苦手", "朝、報告書、時計塔の鐘の音"]],
    story: "やる気がなく、いつも眠そう。現場をちらっと見ただけで犯人を当てて帰っていく。予告状が届くと「クロウが最後に必ず通る場所」を一か所だけ読んで、飴をなめながら待っている。\n\n師匠の烏丸ジンは、2年前の「時計塔事件」で時計塔から落ちて亡くなった。時計塔の鐘が苦手なのはそのせい。"
  },
  {
    id: "crow", en: "CROW", added: "2026.12.08", name: "クロウ", short: "クロウ", kana: "怪盗", world: "muto",
    role: "怪盗（元助手）", color: "#ad2f3a", image: "images/crow.webp", icon: "images/crow_icon.webp",
    colors: [["#1d1d22", "黒"], ["#b3242f", "赤"]],
    prompt: { look: "1boy, solo, black hair, short hair, red eyes, grin", outfit: "phantom thief, black hooded cape, red lining, black feathers, red scarf, black domino mask, black gloves, black boots", negative: "" },
    tags: ["0勝15敗の相手", "屋根から屋根へ", "今でも先輩呼び"],
    catch: "「先輩、今夜も待ち伏せ？　いい加減、俺のこと好きすぎじゃない？」",
    profile: [["本名", "烏丸 ソウタ"], ["年齢", "18歳"], ["身長", "170cm"], ["一人称", "俺"], ["予告状", "黒い紙に赤いインク。封筒に黒い羽根が一枚"], ["好き", "屋根の上、焼きたてのパン、先輩のだるそうな声"], ["苦手", "時計塔、探偵局の制服、ひとりで食べるごはん"]],
    story: "よくしゃべり、よく笑う。レイジにだけは助手だったころの後輩の顔になる。ただし、兄の話をされると一瞬で笑顔が消える。\n\n兄のジンに憧れて探偵を目指し、レイジの助手になった。時計塔事件で兄の死が「怪盗のせい」で片付けられたことに納得できず、探偵をやめた。"
  },
  {
    id: "karen", en: "KAREN SHIRAYURI", added: "2026.12.08", name: "白百合 カレン", short: "カレン", kana: "しらゆり かれん", world: "muto",
    role: "探偵", color: "#c7a24d", image: "images/karen.webp", icon: "images/karen_icon.webp",
    colors: [["#c9a24d", "金"], ["#24305e", "紺"], ["#c8a27a", "タン"]],
    prompt: { look: "1girl, solo, blonde hair, long hair, drill hair, blue eyes, confident smile, pointing at viewer", outfit: "detective, tan capelet, navy dress, deerstalker, white gloves, holding gold magnifying glass, victorian clothes", negative: "" },
    tags: ["お嬢さま", "推理はよく外す", "直感だけは当たる"],
    catch: "「犯人は、あなたですわ！　……え？　違いますの？」",
    profile: [["年齢", "16歳（霧灯女学院 高等部1年）"], ["身長", "155cm"], ["一人称", "わたくし"], ["探偵局の順位", "38位"], ["好き", "探偵小説、シオン先輩、屋台のクレープ"], ["苦手", "負けを認めること、胡椒、家のお稽古ごと"]],
    story: "自信満々で、よくしゃべる。推理を外しても「今のは仮説ですわ」と言い張る。現場には執事とメイドを引き連れてやってくる。\n\n町でいちばん古い家柄の一人娘。小さいころ、家に入った怪盗をシオンが追い返すのを窓から見て、探偵に憧れた。"
  },
  {
    id: "tiara", en: "TIARA", added: "2026.12.08", name: "ティアラ", short: "ティアラ", kana: "昼は桜瀬ももか", world: "muto",
    role: "怪盗（ルナールの弟子）", color: "#e07ca4", image: "images/tiara.webp", icon: "images/tiara_icon.webp",
    colors: [["#f08fb5", "ピンク"], ["#1d1d22", "黒"], ["#ffffff", "白"]],
    prompt: { look: "1girl, solo, petite, pink hair, twintails, pink eyes, smile, one eye closed", outfit: "phantom thief, mini top hat, black top hat, pink ribbon, white domino mask, black tailcoat, pink lining, frilled skirt, white gloves, holding playing card, ace of hearts", negative: "" },
    tags: ["昼は居眠り転校生", "ハートのエース", "嘘が下手"],
    catch: "「ごきげんよう、お嬢さま探偵さん！　今夜も、ティアラさまの勝ちだよ☆」",
    profile: [["本名", "桜瀬 ももか"], ["年齢", "16歳（霧灯女学院 高等部1年）"], ["身長", "150cm"], ["一人称", "昼は「わたし」、夜は「ティアラさま」"], ["予告状", "ピンクのカード"], ["好き", "トランプ手品、屋台のクレープ、カレン（昼のほう）"], ["苦手", "朝の小テスト、高いところ（なのに屋根を走る）、嘘をつくこと"]],
    story: "昼は教室のすみで居眠りしているゆるい転校生。夜は仮面とシルクハットで屋根を駆ける小さな怪盗。昼はカレンととなりの席の親友で、放課後はクレープを半分こしている。\n\n港の小さなパン屋の娘。怪盗の夜会に紛れ込んだところをルナールに拾われ、「人を笑顔にするために盗む」という教えを守っている。"
  },
  {
    id: "aoi", en: "AOI KAGAMI", added: "2026.12.08", name: "鏡見 アオイ", short: "アオイ", kana: "かがみ あおい", world: "muto",
    role: "探偵", color: "#3d6aa8", image: "images/aoi.webp", icon: "images/aoi_icon.webp",
    colors: [["#3b6fc4", "青"], ["#24305e", "紺"], ["#ffffff", "白"]],
    prompt: { look: "1girl, solo, dark blue hair, short hair, blue eyes, monocle, monocle chain, expressionless", outfit: "detective, navy coat, white blouse, blue ribbon tie, navy skirt, holding notebook, black boots", negative: "" },
    tags: ["双子の姉", "手帳に全部記録", "片眼鏡"],
    catch: "「家に帰るまでが、勝負です。……夕飯は、あなたの好きなシチューですけど」",
    profile: [["年齢", "17歳（双子の姉）"], ["身長", "160cm"], ["一人称", "私"], ["探偵局の順位", "3位"], ["好き", "チェス、手帳、整理整頓、母のミルクティー"], ["苦手", "弟の変装（自分の顔でウインクされるのが許せない）、騒がしい場所"]],
    story: "冷静で、一度見たものは忘れない。弟の変装を見破るために、自分と弟の「違うところ」を手帳に100個以上書き出している。\n\n両親はかつてこの町で探偵と怪盗のペアだった。母が父を捕まえた夜にペアは解消され、二人はそのまま結婚した。片眼鏡は母のもの。"
  },
  {
    id: "akane", en: "AKANE KAGAMI", added: "2026.12.08", name: "鏡見 アカネ", short: "アカネ", kana: "怪盗ミラージュ", world: "muto",
    role: "怪盗ミラージュ", color: "#cf4e3e", image: "images/akane.webp", icon: "images/akane_icon.webp",
    colors: [["#c93a35", "赤"], ["#1d1d22", "黒"], ["#ffffff", "白"]],
    prompt: { look: "1boy, solo, dark blue hair, short hair, blue eyes, grin", outfit: "phantom thief, black cape, red lining, white shirt, red vest, black domino mask, black gloves, black boots", negative: "" },
    tags: ["双子の弟", "変装の名人", "鏡文字の予告状"],
    catch: "「姉ちゃん、今日のわたし、ちゃんと姉ちゃんに見えてた？」",
    profile: [["怪盗名", "ミラージュ"], ["年齢", "17歳（双子の弟）"], ["身長", "162cm（姉より2cm高いのが自慢）"], ["一人称", "オレ（姉に変装中は「私」）"], ["予告状", "鏡文字で書かれていて、鏡に映さないと読めない"], ["好き", "変装、父のシチュー、姉をからかうこと"], ["苦手", "片づけ、数学、姉が本気で怒ったときの無言"]],
    story: "明るいお調子者。姉への変装は完璧で、「探偵のアオイ」として堂々と現場に入り込む。本物が着くと「アオイが二人いる」と大騒ぎになるのがお約束。\n\n父から変装を、母から観察のしかたを教わった。姉が探偵に登録したその月に、自分も初めて予告状を出した。"
  },
  // ===== その他（世界観未定） =====
  {
    id: "kurumi", en: "KURUMI", added: "2026.12.13", name: "くるみ", short: "くるみ", kana: "くるみ", world: "other",
    role: "魔法少女", color: "#f4a7c3", image: "images/kurumi.webp", icon: "images/kurumi_icon.webp",
    colors: [["#f7b2cc", "ベビーピンク"], ["#ffffff", "白"], ["#e7cf9c", "シャンパンゴールド"], ["#1a1a1a", "黒"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::long high twintails reaching the thighs, soft bouncy loose curls along the whole length, straight blunt bangs, champagne gold hair with a glossy sheen, thin pink and white satin ribbons braided through the twintails with small bows at the tips::,\n1.25::a large oversized baby pink satin ribbon bow on each side of the head at the base of the twintails, long ribbon tails flowing over the curls::,\n1.3::large round glossy black eyes, bright yellow five-pointed star-shaped pupils, a sweet innocent smile while the eyes stay fixed and unmoving, a faint dangerous gleam, a hidden motive behind the smile, a faint blush::,\n1.25::a pair of large white feathered angel wings with a faint pink tint at the tips, a small pink satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl hime lolita with an angelic touch, a pink fitted bodice with a frilled white heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small black bow, puffed pink sleeves with white frills, a large baby pink chest bow with a small black star brooch::,\n1.25::a voluminous pink and white tiered skirt with scalloped lace and tiny black ribbon bows, a white lace petticoat, a wide white waist ribbon with a large back bow and a thin black ribbon around the knot, a short white cape with a baby pink lining, a fluffy white collar trim, a pink neck bow with a small gold star charm::,\n1.2::white frilled gloves, a pink satin ribbon loosely wound around the left forearm, white thighhighs with lace tops and small pink side bows, pink platform mary janes with thick white soles and white ribbon straps with small black bows::,\n1.15::pink and white palette, baby pink and black accents::,\n1.1::modest neat outfit::", negative: "1.15::round pupils, heart pupils, colored eyes, red eyes, blue eyes, half-closed eyes::, 1.15::short hair, low twintails, straight hair, dark hair, white hair::, 1.1::black wings, bat wings, demon wings::, 1.1::black dress, blue clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "choco", en: "CHOCO", added: "2026.12.13", name: "ちょこ", short: "ちょこ", kana: "ちょこ", world: "other",
    role: "魔法少女", color: "#9e1b32", image: "images/choco.webp", icon: "images/choco_icon.webp",
    colors: [["#a3203a", "クリムゾン"], ["#1a1a1a", "黒"], ["#6e1730", "ワインレッド"], ["#ffffff", "白"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::very long wine red hair reaching the thighs, deep burgundy with a gentle sheen, half-up hairstyle with the upper hair tied back, the lower hair falling loose in soft bouncy curls, thick heavy blunt bangs just above the eyes parted slightly at the center, thin black and white satin ribbons braided into the curls with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow at the back of the head over the half-up knot, long ribbon tails flowing over the curls::,\n1.3::large sharp upturned eyes with heavy half-lidded eyelids, jitome, black irises, ring pupils, a bright white c-shaped arc with a small dot at one end in the center of each iris, spinner eyes::,\n1.25::a cold indifferent expression, closed lips with a faint bored curl at one corner, a small fang peeking out, the eyes fixed on the viewer, a faint dangerous gleam, a hidden jealous edge::,\n1.25::a pair of large black bat-like demon wings with a faint crimson tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a crimson fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small red bow, puffed crimson sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous crimson and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin white ribbon around the knot, a black hooded cape with a crimson lining, the hood down behind the neck, a fluffy black hood trim, a crimson neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a red satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small crimson side ribbons, black platform mary janes with thick crimson soles and white ribbon straps::,\n1.15::crimson and black palette, white and red accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, highlights in eyes, wide open eyes, round eyes::, 1.15::short hair, twin tails, straight hair, black hair, pink hair, blonde hair::, 1.15::hair clipping through the hood, hair through clothes::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::smile, cheerful, open mouth::, 1.1::blue clothes, pink clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "marron", en: "MARRON", added: "2026.12.13", name: "まろん", short: "まろん", kana: "まろん", world: "other",
    role: "魔法少女", color: "#a8c6e6", image: "images/marron.webp", icon: "images/marron_icon.webp",
    colors: [["#b9d4ee", "ペールブルー"], ["#ffffff", "白"], ["#7f93ad", "スモーキーブルー"], ["#d9bfa3", "ミルクティー"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a faint blush::,\n1.3::very long milk tea hair reaching the thighs, soft warm beige brown with a gentle sheen, two side up with the upper hair gathered into two side tails, the lower hair falling loose with soft bouncy curls, thick heavy blunt bangs just above the eyes, a heart-shaped ahoge, thin pale blue and white satin ribbons braided through the side tails and curls with small bows at the tips::,\n1.25::a large oversized pale blue satin ribbon bow on each side of the head at the base of the side tails, long ribbon tails flowing over the curls::,\n1.3::large round glossy black eyes with heavy half-lidded eyelids, jitome, drowsy look, small pale blue heart-shaped pupils, a lazy stare with a small sweet smile at the corner of the lips, the eyes fixed on the viewer, a faint dangerous gleam::,\n1.25::a pair of large white feathered angel wings with a faint pale blue tint at the tips, a small smoky blue satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with an angelic touch, a pale blue fitted bodice with a frilled white heart-shaped neckline, black satin ribbon lacing crisscrossing the front with a small smoky blue bow, puffed pale blue sleeves with white frills and black lace cuffs, a large smoky blue chest bow with a small black star brooch::,\n1.25::a voluminous pale blue and white tiered skirt with scalloped black lace hems and tiny black ribbon bows, a white lace petticoat, a wide black waist ribbon with a large back bow and a thin white ribbon around the knot, a short white cape with a smoky blue lining, a fluffy white collar trim, a pale blue neck bow with a small silver star charm::,\n1.2::white frilled gloves, a pale blue satin ribbon loosely wound around the left forearm, white thighhighs with black lace tops and small smoky blue side bows, pale blue platform mary janes with thick black soles and white ribbon straps with small black bows::,\n1.15::pale blue and white palette, black and smoky blue accents::,\n1.1::modest neat outfit::", negative: "1.15::round pupils, star-shaped pupils, colored eyes, blue eyes, wide open eyes, energetic expression::, 1.15::short hair, twin tails, straight hair, dark hair, white hair, pink hair::, 1.1::black wings, bat wings, demon wings::, 1.1::pink clothes, red clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "muu", en: "MUU", added: "2026.12.13", name: "むう", short: "むう", kana: "むう", world: "other",
    role: "魔法少女", color: "#2f6b4f", image: "images/muu.webp", icon: "images/muu_icon.webp",
    colors: [["#2e6a4a", "フォレストグリーン"], ["#1a1a1a", "黒"], ["#2ecf86", "エメラルド"], ["#ffffff", "白"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::medium length deep green hair, dark blue-green with a gentle sheen, high twintails tied at the nape, soft bouncy curls along the twintails and loose ends, thin light blunt bangs cut just above the eyebrows, both eyes fully visible, thin black and white satin ribbons braided into the twintails with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow on each side of the head at the base of the twintails, long ribbon tails flowing over the curls::,\n1.3::large round eyes with sharp upturned outer corners, tsurime, black irises, x-shaped pupils, a bold bright emerald green x mark in the center of each iris, symbol-shaped pupils::,\n1.25::a defiant confident smirk with one corner of the lips raised, a small fang peeking out, a competitive stubborn look, the eyes fixed on the viewer, a faint dangerous gleam, a hidden jealous edge::,\n1.25::a pair of large black bat-like demon wings with a faint emerald tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a forest green fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small emerald bow, puffed forest green sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous forest green and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin emerald ribbon around the knot, a black hooded cape with a forest green lining, the hood down behind the neck, a fluffy black hood trim, an emerald neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a white satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small emerald side ribbons, black platform mary janes with thick forest green soles and white ribbon straps::,\n1.15::forest green and black palette, white and emerald accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, cross-shaped pupils, colored eyes, half-closed eyes::, 1.15::long hair, low twintails, straight hair, black hair, light green hair, blonde hair::, 1.15::hair clipping through the hood, hair through clothes::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::sweet smile, gentle expression::, 1.1::pink clothes, red clothes, blue clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "suzu", en: "SUZU", added: "2026.12.13", name: "すず", short: "すず", kana: "すず", world: "other",
    role: "魔法少女", color: "#eedb6a", image: "images/suzu.webp", icon: "images/suzu_icon.webp",
    colors: [["#f2e57a", "レモンイエロー"], ["#ffffff", "白"], ["#e3cf9b", "シャンパンゴールド"], ["#c7bfb3", "グレージュ"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a deep blush::,\n1.3::very long greige hair reaching the thighs, soft grayish beige with a gentle sheen, hair down, soft bouncy loose curls along the whole length, long bangs parted slightly at the center so both eyes stay visible, thin lemon yellow and white satin ribbons braided through the curls with small bows at the tips::,\n1.25::a large oversized lemon yellow satin ribbon bow on the right side of the head with long ribbon tails, a smaller white ribbon bow on the left side::,\n1.3::large round glossy black eyes with soft droopy outer corners, tareme, small pale yellow crescent moon shaped pupils, worried downturned eyebrows, troubled eyebrows, a shy timid expression with a small nervous smile, a faint dangerous gleam in the eyes, a hidden obsessive edge::,\n1.25::a pair of large white feathered angel wings with a faint lemon tint at the tips, a small champagne gold satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl princess, hime lolita and classic lolita with an angelic touch, a lemon yellow fitted bodice with a frilled white heart-shaped neckline, black satin ribbon lacing crisscrossing the front with a small champagne gold bow, puffed lemon yellow sleeves with white frills and thin black lace cuffs, a large white chest bow with a small champagne gold star brooch::,\n1.25::a voluminous lemon yellow and white tiered skirt with scalloped white lace hems and tiny black ribbon bows, a white lace petticoat, a wide black waist ribbon with a large back bow and a thin champagne gold ribbon around the knot, a short white cape with a lemon yellow lining, a fluffy white collar trim, a lemon yellow neck bow with a small champagne gold star charm::,\n1.2::white frilled gloves, a lemon yellow satin ribbon loosely wound around the left forearm, white thighhighs with lace tops and small lemon yellow side bows, lemon yellow platform mary janes with thick white soles and white ribbon straps with small black bows::,\n1.15::lemon yellow and white palette, black and champagne gold accents::,\n1.1::modest neat outfit::", negative: "1.15::round pupils, star-shaped pupils, heart pupils, colored eyes, tsurime, half-closed eyes::, 1.15::short hair, twin tails, ponytail, straight hair, dark hair, blonde hair, white hair::, 1.1::confident smirk, cold expression::, 1.1::black wings, bat wings, demon wings::, 1.1::pink clothes, blue clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "koko", en: "KOKO", added: "2026.12.13", name: "ここ", short: "ここ", kana: "ここ", world: "other",
    role: "魔法少女", color: "#2a8c8c", image: "images/koko.webp", icon: "images/koko_icon.webp",
    colors: [["#1f8a8a", "ティール"], ["#1a1a1a", "黒"], ["#4fd6dc", "アクア"], ["#bfd8cf", "ミントアッシュ"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin::,\n1.3::semi-long mint ash hair reaching the shoulder blades, soft grayish pale mint green with a gentle sheen, high ponytail tied at the top of the back of the head with soft bouncy curls, swept side bangs combed to the right, both eyes fully visible, thin black and white satin ribbons braided into the ponytail with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow at the base of the high ponytail, long ribbon tails flowing over the curls::,\n1.3::large round eyes with sharp upturned outer corners, sharp eyes, black irises, triangle pupils, a solid aqua blue upward-pointing triangle as the pupil of each eye, symbol-shaped pupils::,\n1.25::a teasing little devil smirk with one corner of the lips raised, a small fang peeking out, a sharp-tongued disdainful look, looking down along her nose at the viewer, a faint dangerous gleam, a hidden jealous edge::,\n1.25::a pair of large black bat-like demon wings with a faint aqua tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a teal fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small aqua bow, puffed teal sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous teal and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin aqua ribbon around the knot, a black hooded cape with a teal lining, the hood down behind the neck, a fluffy black hood trim, an aqua neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a white satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small aqua side ribbons, black platform mary janes with thick teal soles and white ribbon straps::,\n1.15::teal and black palette, white and aqua accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, x-shaped pupils, colored eyes, half-closed eyes::, 1.15::long hair, twin tails, low ponytail, blunt bangs, dark green hair, black hair, blonde hair::, 1.15::hair clipping through the hood, ponytail through the hood, hair through clothes::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::shy expression, gentle smile::, 1.1::pink clothes, red clothes, forest green clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "uni", en: "UNI", added: "2026.12.13", name: "うに", short: "うに", kana: "うに", world: "other",
    role: "魔法少女", color: "#b6a3dc", image: "images/uni.webp", icon: "images/uni_icon.webp",
    colors: [["#b9a6dc", "ラベンダー"], ["#ffffff", "白"], ["#c9a6e8", "ライラック"], ["#1a1a1a", "黒"]],
    prompt: { look: "girl, 1.3::slender graceful body, refined elegant face, fair pale skin, a light blush::,\n1.3::very long lavender ash hair reaching the thighs, soft grayish lavender with a gentle sheen, a high side ponytail on the left side of the head falling over the shoulder, soft bouncy loose curls along the ponytail and the loose lower hair, long bangs parted slightly at the center so both eyes stay visible, thin lilac and white satin ribbons braided through the ponytail and curls with small bows at the tips::,\n1.25::a large oversized lilac satin ribbon bow at the base of the side ponytail, long ribbon tails flowing over the curls::,\n1.3::tsurime, large clear black irises, cross pupils, a bright pale lilac four-pointed cross in the center of each iris, symbol-shaped pupils::,\n1.25::a composed elegant smile with the lips gently curved, flawless ojou-sama poise, the eyes fixed on the viewer, a faint dangerous gleam, a hidden possessive edge behind the perfect smile::,\n1.25::a pair of large white feathered angel wings with a faint lilac tint at the tips, a small black satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with an angelic touch, a lavender fitted bodice with a frilled white heart-shaped neckline, black satin ribbon lacing crisscrossing the front with a small lilac bow, puffed lavender sleeves with white frills and black lace cuffs, a large lilac chest bow with a small black star brooch::,\n1.25::a voluminous lavender and white tiered skirt with scalloped black lace hems and tiny black ribbon bows, a white lace petticoat, a wide black waist ribbon with a large back bow and a thin lilac ribbon around the knot, a short white cape with a lilac lining, a fluffy white collar trim, a lavender neck bow with a small silver star charm::,\n1.2::white frilled gloves, a lilac satin ribbon loosely wound around the left forearm, white thighhighs with black lace tops and small lilac side bows, lavender platform mary janes with thick black soles and white ribbon straps with small black bows::,\n1.15::lavender and white palette, black and lilac accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, x-shaped pupils, triangle pupils, colored eyes, half-closed eyes, tareme::, 1.15::short hair, twin tails, high ponytail at the back, straight hair, dark hair, white hair, blonde hair::, 1.1::black wings, bat wings, demon wings::, 1.1::smirk, shy expression::, 1.1::pink clothes, blue clothes, yellow clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "nene", en: "NENE", added: "2026.12.13", name: "ねね", short: "ねね", kana: "ねね", world: "other",
    role: "魔法少女", color: "#ef8a4b", image: "images/nene.webp", icon: "images/nene_icon.webp",
    colors: [["#ef7d3c", "柿色"], ["#1a1a1a", "黒"], ["#f4977f", "サーモン"], ["#f3c9a4", "ストロベリーブロンド"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a faint blush::,\n1.3::semi-long strawberry blonde hair, pale golden blonde with a soft pink-orange tint and a gentle sheen, double bun, two high buns on both sides of the head with a curled twintail falling from each bun down to the chest, long bangs parted at the center and swept to both sides, both eyes fully visible, thin black and white satin ribbons braided into the twintails with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow at the base of each bun, long ribbon tails flowing over the curls::,\n1.3::large round eyes with soft droopy outer corners and a sharp gaze, tareme, very dark black irises with no highlights, spiral eyes, swirl pupils, a bold salmon pink spiral in the center of each eye, no catchlights::,\n1.25::a serene dreamy smile slightly too wide, a small fang peeking out, a carefree own-pace look, the eyes fixed on the viewer, a faint dangerous gleam, a hidden jealous and obsessive edge::,\n1.25::a pair of large black bat-like demon wings with a faint persimmon orange tint along the membrane, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a persimmon orange fitted bodice with a black frilled heart-shaped neckline, white satin ribbon lacing crisscrossing the front with a small salmon bow, puffed persimmon orange sleeves with black frills and white lace cuffs, a large black chest bow with a small white star brooch::,\n1.25::a voluminous persimmon orange and black tiered skirt with scalloped lace hems and tiny white ribbon bows, a black lace petticoat, a wide black waist ribbon with a large back bow and a thin salmon ribbon around the knot, a black hooded cape with a persimmon orange lining, the hood down behind the neck, a fluffy black hood trim, a salmon neck bow with a small silver star charm::,\n1.2::black gloves with lace cuffs, a white satin ribbon loosely wound around the left forearm, black thighhighs with white lace tops and small salmon side ribbons, black platform mary janes with thick persimmon orange soles and white ribbon straps::,\n1.15::persimmon orange and black palette, white and salmon accents::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, x-shaped pupils, triangle pupils, highlights in eyes, catchlights, colored eyes, half-closed eyes::, 1.15::long hair, no buns, single bun, high ponytail, straight hair, dark hair, red hair::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::cold expression, angry, scared::, 1.1::red clothes, pink clothes, yellow clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "piko", en: "PIKO", added: "2026.12.13", name: "ぴこ", short: "ぴこ", kana: "ぴこ", world: "other",
    role: "魔法少女", color: "#d9d9e0", image: "images/piko.webp", icon: "images/piko_icon.webp",
    colors: [["#ffffff", "白"], ["#d9d9de", "ホワイトグレー"], ["#a7a9b0", "シルバーグレー"], ["#1a1a1a", "黒"]],
    prompt: { look: "girl, 1.3::slender petite body, soft round face, fair pale skin, a faint blush::,\n1.3::super long pure white hair reaching the knees, soft silver gray shading in the curls, low twintails tied at the nape, soft bouncy loose curls along the whole length, straight blunt bangs, thin silver gray and white satin ribbons braided into the twintails with small bows at the tips::,\n1.25::a large oversized white satin ribbon bow with a thin silver gray edge on each side of the head at the base of the twintails, long ribbon tails flowing over the curls::,\n1.3::large round wide open eyes, very dark black irises with no highlights, exclamation mark pupils, symbol-shaped pupils, a bold white exclamation mark as the pupil of each eye, no catchlights::,\n1.3::a bright cheerful wide smile, wide and unmoving, open mouth, black mouth interior, the inside of the mouth completely black, a faint dangerous gleam, hidden madness behind the sunny face::,\n1.25::a pair of large white feathered angel wings with a faint silver gray tint at the tips, a small black satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl hime lolita with an angelic touch, a white fitted bodice with a frilled heart-shaped neckline, black ribbon lacing crisscrossing the front, puffed short sleeves with white-gray frills, a large white satin chest bow with a small silver gray star brooch::,\n1.25::a voluminous white and white-gray tiered skirt with scalloped lace hems and tiny black ribbon bows, a white lace petticoat, a wide white waist ribbon with a large back bow and a thin black ribbon around the knot, a short white cape with a fluffy white collar trim and a small silver star charm::,\n1.2::white frilled gloves, a silver gray satin ribbon loosely wound around the left forearm, white over-the-knee socks with white-gray lace tops and black side bows, white platform mary janes with thick black soles and silver gray ribbon straps::,\n1.15::white and white-gray palette, black and silver gray accents, soft pale gray shading in the folds so the white stays readable::,\n1.1::modest neat outfit::", negative: "1.2::pink mouth interior, red mouth interior, tongue, visible teeth::, 1.2::round pupils, star-shaped pupils, heart pupils, highlights in eyes, catchlights, half-closed eyes, colored eyes::, 1.15::short hair, high twintails, straight hair, dark hair::, 1.1::black wings, colored clothes, pink clothes::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "mame", en: "MAME", added: "2026.12.13", name: "まめ", short: "まめ", kana: "まめ", world: "other",
    role: "魔法少女", color: "#2b2b33", image: "images/mame.webp", icon: "images/mame_icon.webp",
    colors: [["#141418", "黒"], ["#c8ccd4", "シルバー"], ["#8e9198", "グレー"], ["#ffffff", "白"]],
    prompt: { look: "girl, 1.3::slender petite body, refined soft face, fair pale skin, a faint blush::,\n1.3::short chin-length bob with soft curls turning slightly outward at the ends, straight blunt bangs, jet black hair with a silver gray sheen along the curls, thin silver gray and white satin ribbons braided into the hair with small bows at the tips::,\n1.25::a large oversized black satin ribbon bow with a thin silver edge on each side of the head, long ribbon tails flowing over the curls::,\n1.3::large round wide open eyes, very dark black irises with no highlights, symbol-shaped pupils, heartbeat line pupils, a bold silver white zigzag line like a heartbeat monitor as the pupil of each eye, no catchlights::,\n1.25::a noble graceful smile with the lips gently curved, closed mouth, the eyes fixed on the viewer and not moving, a faint dangerous gleam, hidden madness behind the elegant face::,\n1.25::a pair of large black bat-like demon wings with a thin silver gray edge along the membrane and wing bones, a small white satin ribbon bow on the upper edge of each wing::,", outfit: "1.3::magical girl gothic princess, hime lolita and gothic lolita with a demonic touch, a black fitted bodice with a silver frilled heart-shaped neckline, white ribbon lacing crisscrossing the front, puffed black sleeves with silver lace cuffs, a large silver satin chest bow with a small white star brooch::,\n1.25::a voluminous black tiered skirt with scalloped silver lace hems and tiny white ribbon bows, a gray lace petticoat, a wide black waist ribbon with a large back bow and a thin silver ribbon around the knot, a black hooded cape with a silver gray lining, the hood down behind the neck, a fluffy gray hood trim, a silver ribbon bow and a small silver star charm at the neck::,\n1.2::black gloves with silver lace cuffs, a silver gray satin ribbon loosely wound around the left forearm, black thighhighs with gray lace tops and small silver side ribbons, black platform mary janes with thick silver soles and white ribbon straps::,\n1.15::black palette with silver, silver gray, white and gray accents, thin silver rim light along the black clothes so they stay readable::,\n1.1::modest neat outfit::", negative: "1.2::round pupils, star-shaped pupils, heart pupils, highlights in eyes, catchlights, half-closed eyes, colored eyes::, 1.15::long hair, twin tails, straight hair, white hair, blonde hair::, 1.1::white wings, feathered wings, angel wings, halo::, 1.1::open mouth, teeth::, 1.1::colored clothes, pink clothes, red clothes::, 1.1::hair clipping through the hood::, 1.1::nude, cleavage, lewd, upskirt::, bad hands, extra digits, fused fingers," },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "meme", en: "MEME", added: "2026.12.13", name: "めめ", short: "めめ", kana: "めめ", world: "other",
    role: "魔法少女", color: "#f28bb0", image: "images/meme.webp", icon: "images/meme_icon.webp",
    colors: [["#f6a9c6", "ベビーピンク"], ["#141418", "ジェットブラック"], ["#b3243f", "クリムゾン"], ["#ffffff", "白"]],
    prompt: { look: "girl, solo, petite, fair skin, blush,\n1.4::split-color hair, two-tone hair, pink hair, black hair, asymmetrical hair, left half baby pink and right half jet black, hair divided at the center part::,\n1.3::one side up, side ponytail on the pink side, the pink hair tied up into a long curly side tail reaching the thighs, the black hair down on the other side, long loose curly black hair reaching the waist, very long hair, curly hair, blunt bangs::,\n1.2::hair ribbon, thin pink and white ribbons braided through the pink side tail with small bows at the tips, thin black and crimson ribbons braided into the loose black curls with small bows at the tips, a large white hair bow at the base of the side tail::,\n1.35::heterochromia, pink left eye, heart-shaped pupils in the left eye, black sclera on the right eye, crimson right eye, broken heart pupil, symbol-shaped pupils::,\n1.3::crazy smile, wide smile, head tilt, wide-eyed, looking at viewer, single tear, fang, heart bandaid on cheek, yandere::,\n1.3::mismatched wings, white feathered angel wing on the left, black bat demon wing on the right, small ribbon bow on each wing::,\n1.2::single demon horn on the right side of the head::,", outfit: "1.3::magical girl, hime lolita, gothic lolita, asymmetrical dress, split-color dress, left half pink and white with white frills, right half black and crimson with black lace, frilled heart-shaped neckline, cross-laced bodice, large chest bow, heart brooch::,\n1.25::tiered skirt, frilled skirt, lace trim, petticoat, waist ribbon, back bow, white capelet on the left shoulder, black hooded half cape on the right shoulder, hood down, neck bow, star charm::,\n1.2::mismatched legwear, white thighhigh on the left leg, black thighhigh on the right leg, mismatched gloves, white glove, black lace glove, mismatched footwear, platform shoes, mary janes::,\n1.1::modest::,", negative: "" },
    tags: [],
    catch: "",
    profile: [],
    story: ""
  },
  {
    id: "yunlan", en: "LUO YUNLAN", added: "2026.12.16", name: "洛 雲嵐", short: "雲嵐", kana: "ルオ・ユンラン", world: "other",
    role: "", color: "#191b3a", image: "images/yunlan.webp", icon: "images/yunlan_icon.webp",
    colors: [["#191b3a", "ミッドナイト"], ["#7a031e", "赤"], ["#e7d3a1", "シャンパンゴールド"], ["#d4a72c", "金"]],
    prompt: { look: "boy, otoko no ko, junior high school age, androgynous delicate face, slender build, flat chest,\n1.3::very long champagne gold hair, half twin tails, soft wavy hair, straight blunt bangs::, 1.3::inner hair color of a deep midnight starry sky, a flowing galaxy and tiny stars glittering inside the hair::, 1.25::downcast half-lidded eyes, long eyelashes, heterochromia, the right eye a deep cosmic galaxy pale blue color with soft nebula swirls, the left eye black, five-pointed star-shaped pupils::, fair pale skin,\n1.2::a fragile mysterious expression, a faint gentle smile, a translucent ethereal mood::, 1.25::black bat ears, small bat wings on the back, a black thin tail with a heart-shaped tip::,", outfit: "1.3::a chinese lolita dress mixed with a military uniform style, mainly midnight navy with vermilion accents and gold trim, a mandarin collar, gold frog buttons down the front, small gold epaulettes and a gold aiguillette cord, wide sleeves with layered frills, many ribbons and frills::,\n1.25::a large vermilion ribbon bow at the back of the waist, a vermilion waist sash ribbon, a layered frilled skirt reaching the knees in midnight navy with a vermilion lining, a small ornamental knife in a gold sheath tied to the waist ribbon::,\n1.2::opaque black tights, midnight navy knee socks held by small gold sock garters just below the knees, black platform strap shoes::,\n1.15::a small black bat companion::,\n1.1::modest neat outfit, full coverage::,", negative: "girl, breasts, mature, muscular, short hair, black hair, cleavage, bare thighs, thigh strap, thigh holster, garter belt, side slit, short skirt, see-through, lace-up, criss-cross lacing, crossed straps, cross, crucifix, four-pointed star, twinkle star, star-shaped highlights only, large wings, feathered wings, devil horns, weapon in hand, blood, nude, lewd" },
    tags: [],
    catch: "",
    profile: [["年齢", "?"]],
    story: ""
  }
];

// ---------- 関係 ----------
const RELATIONS = [
  { from: "riko", to: "hinata", label: "恋人" },
  { from: "marie", to: "misa", label: "悪友" },
  { from: "lionel", to: "sable", label: "隊長と副隊長" },
  { from: "odette", to: "odile", label: "双子" },
  { from: "merino", to: "garm", label: "拾った／拾われた" },
  { from: "arpeggio", to: "flat", label: "歌と合図" },
  { from: "chizuru", to: "yata", label: "幼なじみ" },
  { from: "shion", to: "renard", label: "宿敵 0勝41敗" },
  { from: "reiji", to: "crow", label: "元相棒" },
  { from: "karen", to: "tiara", label: "昼は親友・夜は宿敵" },
  { from: "aoi", to: "akane", label: "双子の姉弟" },
  { from: "reiji", to: "shion", label: "先輩" },
  { from: "karen", to: "shion", label: "憧れ" },
  { from: "aoi", to: "reiji", label: "ライバル" },
  { from: "renard", to: "tiara", label: "師匠" },
  { from: "renard", to: "crow", label: "怪盗の先輩" },
  { from: "akane", to: "tiara", label: "夜会仲間" }
];

// ---------- ギャラリー ----------
// 例: { src: "images/gate.webp", title: "朝の改札", world: "kaisatsu", chars: ["riko", "hinata"], note: "", added: "2026.12.20" }
const GALLERY = [];

// ---------- 掛け合い ----------
// lines は [話すキャラのid, "せりふ"] を順番に並べる。名前を変えて表示したいときは3つ目に書く（例: ["tiara", "せりふ", "ももか"]）
// 最初に話したキャラが左、2人目が右に並びます / added を書くと更新履歴に載ります
const TALKS = [
  { id: "gate-morning", world: "kaisatsu", title: "朝の改札で", added: "2026.12.13", lines: [
    ["hinata", "莉子ちゃーん！おはよ！今日も会えてうれしい！"],
    ["riko", "声大きい。……昨日も会ったでしょ"],
    ["hinata", "昨日は昨日！今日の莉子ちゃんは今日しか会えないし！"],
    ["riko", "……意味わかんない。ほら、髪はねてる"],
    ["hinata", "えへへ。直してくれるの？"],
    ["riko", "直さないと、隣歩くの恥ずかしいから。……別に、それだけ"] ] },
  { id: "gate-conbini", world: "kaisatsu", title: "帰りのコンビニで", added: "2026.12.13", lines: [
    ["hinata", "はい、肉まん半分こ！"],
    ["riko", "……こっち、大きいほうじゃない"],
    ["hinata", "うん、莉子ちゃんのほうが大きいほう"],
    ["riko", "別に、小さいほうでよかったのに"],
    ["hinata", "でも食べるでしょ？"],
    ["riko", "…………食べる。ありがと"] ] },
  { id: "lumiere-statue", world: "lumiere", title: "聖母像の裏で", added: "2026.12.13", lines: [
    ["marie", "はー。今日のジジイ、寄付金たった三枚よ。あんだけ手握ってやったのに"],
    ["misa", "……笑顔の安売りだろ。火"],
    ["marie", "はいはい。……って、あたしのにもつけなさいよ"],
    ["misa", "……自分のライター買え"],
    ["marie", "やだ。あんたの火のほうがうまいもん"],
    ["misa", "……意味わかんねぇ"] ] },
  { id: "lumiere-cellar", world: "lumiere", title: "ワイン庫で", added: "2026.12.13", lines: [
    ["marie", "……ねえミサ。あたしたち、いつまで天使やるの"],
    ["misa", "……寄付金が入るうちは"],
    ["marie", "ふふ。それ、あたしの台詞でしょ"],
    ["misa", "……なら、もう一杯飲め。今日は運んでやる"] ] },
  { id: "reversi-name", world: "reversi", title: "名前で呼んで", added: "2026.12.13", lines: [
    ["lionel", "なあセーブル。たまには名前で呼んでくれてもいいんだぞ"],
    ["sable", "作戦どおりに動いていただけたら、考えます"],
    ["lionel", "それ、一生呼ばれねえやつだろ"],
    ["sable", "……ご自分で、よくお分かりですね"] ] },
  { id: "reversi-straight", world: "reversi", title: "二人合わせてまっすぐ", added: "2026.12.13", lines: [
    ["odile", "お姉さま、今日の突撃、少し右にずれていましたわ"],
    ["odette", "……ずれていません。あなたの矢が、左にはそれたのよ"],
    ["odile", "あら。じゃあ、二人合わせてまっすぐですわね"],
    ["odette", "……もう。あなたは、いつもそうやって"] ] },
  { id: "reversi-soup", world: "reversi", title: "今日のスープ", added: "2026.12.13", lines: [
    ["garm", "メリノ。今日のスープ、肉少ねえ"],
    ["merino", "ふふ。そのかわり、野菜をいっぱい入れたよ"],
    ["garm", "……チッ"],
    ["merino", "ほら、頭なでるから。全部食べたら、おかわりはお肉だけにしてあげる"],
    ["garm", "……食う"] ] },
  { id: "reversi-song", world: "reversi", title: "三小節目", added: "2026.12.13", lines: [
    ["arpeggio", "フラットー、今日のあたしの歌、何点？"],
    ["flat", "……三小節目で、半音ずれてた"],
    ["arpeggio", "えー！　じゃあ、次はフラットが一緒に歌ってよ"],
    ["flat", "……歌わない。……でも、ちゃんと聞いてる"] ] },
  { id: "reversi-smile", world: "reversi", title: "笑っていません", added: "2026.12.13", lines: [
    ["yata", "千鶴さん、今日も刀抜くとき笑ってたよね。ちょっと怖いって"],
    ["chizuru", "……笑っていません。八咫、正座しなさい"],
    ["yata", "えっ、なんで！？"],
    ["chizuru", "笑っていたと、一番に気づくのはあなただけなので。……恥ずかしいです"] ] },
  { id: "muto-road", world: "muto", title: "地図にない道", added: "2026.12.13", lines: [
    ["shion", "……また、この道から消えたんですね。封鎖したはずなのに"],
    ["renard", "封鎖は完璧だったよ。地図にない道を使っただけさ"],
    ["shion", "この町に、私の知らない道なんてありません"],
    ["renard", "あるよ。小さいころ、よく一緒に……いや、なんでもない"],
    ["shion", "……今、何と言いました？"],
    ["renard", "今夜のバラだ。受け取ってくれるかい？"] ] },
  { id: "muto-candy", world: "muto", title: "飴三本ぶん", added: "2026.12.13", lines: [
    ["crow", "うわ、またいた。いつから待ってたの？"],
    ["reiji", "飴三本ぶん。……獲物、置いてけ"],
    ["crow", "ちぇっ。はいはい。……中身、ちゃんと見てよね"],
    ["reiji", "……何の話だ"],
    ["crow", "べつにー。じゃあね、先輩。ごはん、ちゃんと食べなよ"],
    ["reiji", "お前もな。……ソウタ"] ] },
  { id: "muto-crepe", world: "muto", title: "クレープ、半分こ", added: "2026.12.13", lines: [
    ["karen", "聞いてくださいませ。昨夜もあの怪盗に逃げられましたのよ！"],
    ["tiara", "へえー。……たいへんだったねぇ", "ももか"],
    ["karen", "あの子、屋根で鼻歌なんて歌っていましたのよ。ちょうど、あなたがよく歌っている……"],
    ["tiara", "……う、うん？", "ももか"],
    ["karen", "……いえ。なんでもありませんわ。クレープ、半分こしましょう"] ] },
  { id: "muto-earlobe", world: "muto", title: "百三番目", added: "2026.12.13", lines: [
    ["akane", "私が本物のアオイです。そちらが怪盗です", "アカネ（アオイの姿）"],
    ["aoi", "……右の耳たぶ。あなた、緊張するとそこが赤くなるの"],
    ["akane", "えっ。うそ、そんなのあった？"],
    ["aoi", "手帳の、百三番目。……今夜こそ捕まえるわよ、アカネ"],
    ["akane", "へへ。じゃ、百四番目を探してね、姉ちゃん！"] ] }
];

// ---------- 更新履歴 ----------
// ★キャラ・世界・イラストの追加は自動で更新履歴になります
//   それぞれのデータに added: "2026.12.20" のように追加日を書くだけでOK
// ここには「サイトをリニューアルしました」など、それ以外のお知らせだけ書きます
// date は "2026.12.13" の形 / cat は分類（自由）/ link を書くとクリックでそのページへ / body は補足（省略可）
const NEWS = [
  // ---- 2026.12.14 ----
  { date: "2026.12.14", cat: "？？？", title: "……サイトのどこかに、何かが増えたようです" },
  { date: "2026.12.14", cat: "サイト", title: "ガチャ・おみくじ・手紙を追加しました", link: "#gacha", body: "1日1回のガチャとおみくじ、うちの子から届く手紙を追加しました。掛け合いは「▶ 読む」でノベルゲーム風にも読めます。" },
  { date: "2026.12.14", cat: "サイト", title: "演出を追加しました", body: "キャラのページにカットインを追加しました。立ち絵をタップすると、しゃべります。世界観に入るときの演出、掛け合いのチャット風表示、関係図のアニメーションも追加しました。" },
  { date: "2026.12.14", cat: "サイト", title: "BGMを増やしました", body: "世界観ごとに曲が変わります。改札は明るいオルゴール、修道院はオルガン、遊撃隊は行進曲、霧灯市はジャズ、魔法少女たちは鐘の音です。" },
  { date: "2026.12.14", cat: "サイト", title: "トップの立ち絵が、開くたびに入れ替わるようになりました", link: "#home" },
  { date: "2026.12.14", cat: "サイト", title: "キャラクターごとの演出を追加しました", link: "#chars", body: "キャラのページを開くと、その子らしいものが舞います。立ち絵も、マウスやスマホの傾きに合わせて少し動きます。" },
  { date: "2026.12.14", cat: "サイト", title: "プロフィールカードを画像で保存できるようになりました", link: "#chars", body: "キャラのページの「カードを保存」から、プロフィールを1枚の画像にできます。" },
  { date: "2026.12.14", cat: "サイト", title: "時間帯によって、空の色が変わるようになりました", link: "#home" },
  { date: "2026.12.14", cat: "サイト", title: "季節の演出を追加しました", link: "#home", body: "12月25日まで、雪が降っています。ほかの季節にも、何かが降るかもしれません。" },
  { date: "2026.12.14", cat: "サイト", title: "誕生日の当日演出を追加しました", link: "#birthdays" },
  { date: "2026.12.14", cat: "サイト", title: "BGMを追加しました", body: "画面の左下の♪から流せます。" },
  { date: "2026.12.14", cat: "サイト", title: "トップに「ひとこと」と「最近見た子」を追加しました", link: "#home" },
  { date: "2026.12.14", cat: "サイト", title: "うちの子診断を追加しました", link: "#shindan" },
  { date: "2026.12.14", cat: "サイト", title: "コレクションページを追加しました", link: "#collection", body: "会ったキャラと、解除した実績を見られます。" },
  { date: "2026.12.14", cat: "サイト", title: "お気に入り機能を追加しました", link: "#favs" },
  // ---- 2026.12.13 ----
  { date: "2026.12.13", cat: "サイト", title: "ホーム画面に追加すると、アプリのように使えるようになりました" },
  { date: "2026.12.13", cat: "サイト", title: "ページ切り替えの演出と、背景の動きを追加しました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "2人比較ページを追加しました", link: "#compare" },
  { date: "2026.12.13", cat: "サイト", title: "誕生日カレンダーを追加しました", link: "#birthdays" },
  { date: "2026.12.13", cat: "サイト", title: "トップに「今日のうちの子」を追加しました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "キャラのページにイメージカラーと共有ボタンを追加しました", link: "#chars" },
  { date: "2026.12.13", cat: "サイト", title: "配布プロンプトのページを追加しました", link: "#prompts" },
  { date: "2026.12.13", cat: "サイト", title: "サイトのデザインをゴシックロリータ風にリニューアルしました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "キャラのページに差分（表の顔・裏の顔など）を追加しました", link: "#c-marie" },
  { date: "2026.12.13", cat: "サイト", title: "キャラのページにプロンプト欄を追加しました", link: "#chars", body: "容姿・服装・ネガティブの3つに分けて、コピーできます。" },
  { date: "2026.12.13", cat: "サイト", title: "掛け合いページを追加しました", link: "#talks" },
  { date: "2026.12.13", cat: "サイト", title: "キャラクター一覧に検索と絞り込みを追加しました", link: "#chars" },
  { date: "2026.12.13", cat: "サイト", title: "サイトのデザインをリニューアルしました", link: "#home" },
  { date: "2026.12.13", cat: "サイト", title: "更新履歴ページを追加しました", link: "#news" },
  // ---- 2026.12.08 ----
  { date: "2026.12.08", cat: "サイト", title: "OC ARCHIVE を公開しました", link: "#home" }
];

// ---------- 配布プロンプト ----------
// 配布しているページへのリンク集。「PROMPT」ページに並びます
// title＝タイトル / url＝配布先のページ（PixAIなど）/ cat＝分類（自由）/ date＝配布日 / desc＝説明 / tags＝タグ
// image＝見本画像（images フォルダ、省略可）/ added を書くと更新履歴に載ります
// prompt / negative は書いた場合だけ「プロンプトを見る」として表示されます（基本は省略でOK）
const PROMPTS = [
  {
    title: "サンプル：プロンプト",
    url: "https://note.com/mr_001_mm/n/nfc935e92f5e6",
    cat: "キャラ", date: "2026.10.14",
    desc: "プロンプト",
    tags: ["構図"],
    image: ""
  },
];

// ---------- 合言葉ページ（隠し要素） ----------
// サイトのアドレスの最後に #secret を付けると開くページ。メニューには出ません
// pass＝合言葉 / hint＝404ページの秘密で出るヒント / sections＝中身（ネタバレや裏設定など）
// ※ このファイルを直接見れば合言葉も中身も読めてしまうので、「気づいた人へのおまけ」くらいの気持ちで
const SECRET = {
  pass: "0214",
  hint: "合言葉は、改札で待つ彼女の誕生日（数字4桁）",
  lockTitle: "この先は、合言葉が必要です",
  title: "秘密の部屋",
  lead: "ここまで来てくれてありがとう。ここには、表には出していない話を置いておきます。",
  sections: [
    { h: "見本", t: "ここに裏設定やネタバレを書けます。data.js の SECRET.sections に { h: \"見出し\", t: \"本文\" } を足していってください。" }
  ]
};

/* ============================================================
   うちの子診断
   ・questions：質問と選択肢。選択肢の [ ] は4つの軸への点数
       [ にぎやか(+)／静か(-),  素直(+)／ひねくれ(-),  夜型(+)／朝型(-),  突っ走る(+)／慎重(-) ]
   ・types：診断に出てくる子と、その子の4つの軸（-2〜2）
     ここに書いた子だけが結果に出ます。設定が決まった子は書き足してください。
   ============================================================ */
const SHINDAN = {
  title: "あなたに近いのは、どの子？",
  questions: [
    { q: "休みの日は、どう過ごす？", a: [
      ["外に出て、思いきり遊ぶ", [2, 0, 0, 1]],
      ["家でのんびり、ごろごろ", [-1, 0, 0, -1]],
      ["静かな場所で、ひとりの時間", [-2, 0, 0, 0]],
      ["夜ふかしして、昼まで寝る", [0, 0, 2, 0]] ] },
    { q: "好きな人の前では？", a: [
      ["まっすぐ「好き」って言う", [1, 2, 0, 1]],
      ["素直になれず、つい冷たくしちゃう", [0, -2, 0, 0]],
      ["からかって、反応を楽しむ", [1, -1, 0, 0]],
      ["何も言わず、そばにいる", [-1, 1, 0, -1]] ] },
    { q: "ピンチのとき、あなたは？", a: [
      ["考えるより先に、飛び込む", [1, 0, 0, 2]],
      ["落ち着いて、作戦を立てる", [-1, 0, 0, -2]],
      ["まず仲間を守る", [0, 1, 0, -1]],
      ["笑ってごまかす", [1, -1, 0, 0]] ] },
    { q: "いちばん好きな時間帯は？", a: [
      ["朝。空気が澄んでいる", [0, 1, -2, 0]],
      ["昼。にぎやかで明るい", [1, 0, -1, 0]],
      ["夕方。少しさみしい色", [-1, 0, 0, 0]],
      ["真夜中。月と自分だけ", [0, -1, 2, 0]] ] },
    { q: "人に言えない秘密は？", a: [
      ["ない。全部顔に出る", [1, 2, 0, 0]],
      ["ひとつだけ、ある", [0, 0, 0, 0]],
      ["実は、裏の顔がある", [0, -2, 1, 0]],
      ["秘密しかない", [-1, -1, 1, 0]] ] },
  ],
  types: {
    riko:   [-0.5, -1.5,  0,   -0.5],
    hinata: [ 2,    2,   -0.5,  1.5],
    marie:  [ 1,   -2,    1,    0.5],
    misa:   [-2,   -1,    1.5, -1],
    lionel: [ 2,    1.5, -0.5,  2],
    sable:  [-1.5,  0,    1.5, -2],
    odette: [ 0,    1.5, -2,    2],
    odile:  [ 1,   -1.5,  1.5,  0],
    merino: [ 0,    2,    0,   -2],
    garm:   [ 1,    0.5,  0,    2],
    arpeggio: [2,   1,    0,    1.5],
    flat:   [-2,    0,    0.5, -1],
    chizuru:[-1,    1,   -2,    1],
    yata:   [ 1,   -1,    0.5,  0.5],
    shion:  [-1,    1,    0.5,  0.5],
    renard: [ 0.5, -1.5,  2,    0],
    reiji:  [-1.5,  0,    0.5, -1.5],
    crow:   [ 1,   -0.5,  2,    1],
    karen:  [ 1.5,  1.5, -0.5,  1.5],
    tiara:  [ 1.5, -0.5,  1.5,  1],
    aoi:    [-1,    1,   -1,   -1.5],
    akane:  [ 1,   -1,    1,    0.5],
  },
};

/* ============================================================
   最難関の隠し要素「最深部」
   ・word：欠片に書かれている文字（1文字＝欠片1つ。最大8文字）
     裏モードのときだけ、いくつかのページに欠片が落ちています
     全部集めてこの言葉をキャラ一覧で検索すると、最深部への入口が出ます
   ・lines：最深部で1行ずつ出てくる文章
   ・message / image / sign：最後に出るメッセージ・画像・署名
   ============================================================ */
const ABYSS = {
  word: "ゆめのはて",
  title: "最深部",
  en: "THE DEEPEST",
  lines: [
    "……ここまで来たんだ。",
    "裏側を歩いて、欠片を拾って、名前を呼んだ。",
    "ここは、誰にも見つけられないはずの場所。",
    "だから、ここに来たあなたは、たぶん、ずっと見ていた人。",
  ],
  message: "見つけてくれて、ありがとう。\nこの場所のことは、ふたりだけの秘密にしてね。",
  image: "",
  sign: "── しの",

  // ---- ここから下は「さらに、下へ」のあとの部分（書かなければ初期の文章が使われます） ----
  // 各階の名前（B1〜B5）
  floors: ["くらやみ", "きおく", "とびら", "なまえ", "しの"],
  // しののプロフィール。rows の最後の数字は「いつ見えるか」 1:会話したら 2:結末を選んだら 3:真の最深部を見たら
  // image は立ち絵、icon は丸いアイコン用（なければ立ち絵を使います）
  shino: {
    name: "しの", kana: "しの", en: "SHINO", color: "#b3243f", image: "images/shino.webp", icon: "images/shino_icon.webp",
    catch: "「ふふ。変なの」",
    // 性格の説明（結末を選ぶと読めるようになります）
    story: "かわいらしく上品だが、どこか底が見えない。\n一見すると清楚で物腰も柔らかく、こちらの話にも静かに耳を傾けてくれる。けれど、その本質はどこか人間離れしていて、圧倒的な上位存在。\n\n他人への関心は薄く、会話が途切れても気にしない。受け答えは穏やかでも、言葉の端々には鋭さや棘が滲むことがある。\n感情の起伏は小さく、いつも静かな微笑みを浮かべている。礼儀正しく、相手に合わせた振る舞いもできるが、それは他人を大切に思っているからではない。",
    rows: [
      ["見た目", "黒髪のツインテール", 1],
      ["雰囲気", "かわいらしく上品。でも、底が見えない", 1],
      ["話し方", "穏やかで丁寧。ときどき、言葉に棘が滲む", 1],
      ["感情", "起伏は小さく、いつも静かに微笑んでいる", 2],
      ["他人", "関心は薄い。沈黙も、苦にしない", 2],
      ["善悪", "人にとっての大問題を、些細なことのように受け流す", 2],
      ["正体", "人間とはちがう感覚で世界を見ている、上位の存在", 3],
      ["ひとりだけ", "たったひとりにだけは、まるで態度がちがう", 3],
    ],
    // セリフ（プロフィールページに並びます。結末を選ぶと読めるようになります）
    lines: ["そんなに怒らなくてもいいのに。怖い顔してるよ", "別に、困ることではないでしょう？", "あなたは、そういうことを気にするんだね", "ふふ。変なの"],
  },
  // しのとの会話。{name}=訪問者の名前 {ach}=トロフィーの数 {visits}=来た回数 {days}=はじめて来てからの日数
  // if を書くと、そのときだけ出ます："name"（名前がある）"noname" "scared"（ジャンプスケアを見た）"ach>=30" "visits>=10" "days>=7" など
  // choices は ["選択肢", "しのの返事"]
  talk: [
    { say: "……ほんとうに、ここまで来たんだ。" },
    { if: "name", say: "{name}。名前、さっき聞いたよ。" },
    { if: "noname", say: "名前は……まあ、いいや。" },
    { say: "ねえ。どうして、こんな深いところまで来たの？", choices: [["気になったから", "そっか。好奇心って、こわいね。"], ["呼ばれた気がした", "……うん。呼んでた。ずっと。"], ["わからない", "わからないまま、ここまで来る人、きらいじゃないよ。"]] },
    { if: "ach>=30", say: "トロフィー、{ach}個も集めたんだね。……ぜんぶ、見てたよ。" },
    { if: "ach<30", say: "トロフィーは{ach}個。……まだ、見てないところもあるでしょう。" },
    { if: "visits>=10", say: "ここに来るのは、{visits}回目。もう、常連さんだね。" },
    { if: "scared", say: "あのとき、驚かせてごめんね。……でも、見つけたかったの。" },
    { say: "わたしは、しの。このサイトの、いちばん下にいる子。", choices: [["ずっとひとりだったの？", "うん。でも、上のみんなの声は、ここまで聞こえてたよ。"], ["こわい", "……そうだよね。でも、なにもしないよ。たぶん。"]] },
    { say: "さあ。そろそろ、決めて。" },
  ],
  // 結末。「のこる」を選ぶと、そのあとサイトの見た目が少し変わります
  endings: {
    back: { label: "かえる", title: "かえる", message: "見つけてくれて、ありがとう。\nこの場所のことは、ふたりだけの秘密にしてね。" },
    stay: { label: "のこる", title: "のこる", message: "……ほんとうに？\nじゃあ、これからは、上の世界でも、ずっといっしょ。" },
  },
  // 結末のあとに小さく出るヒント（真の最深部への行き方）
  hint: "……鏡の向こうからか、4時44分なら。もっと下まで、来られるかもね。",
  // 「のこる」を選んだあと、トップに出る言葉
  stayLine: "おかえり。……ずっと、ここにいるよ",
  // 最深部に来たあと、トップの「ひとこと」にときどき混ざる言葉
  welcome: "おかえり、{name}。",
  // 真の最深部（結末を選んだあと、鏡の世界にいるとき か 4時44分・16時44分 に最深部へ行くと入れる）
  truth: {
    title: "真の最深部",
    lines: ["……ここが、ほんとうのいちばん下。", "鏡の向こう側、時計の針がそろう時間。", "ここには、名前も、ページもない。"],
    message: "ほんとうは、ずっとそばにいたの。\nあなたがページをめくるたび、うしろから、いっしょに見ていた。\n\nまた、来てね。",
    sign: "── しの",
  },
};

/* ============================================================
   実績をすべて解除した人へのごほうび
   ・エンディング（キャラ全員のスタッフロール）の最後に出る文章
   ・コレクションページから、エンディングの見直しと「金のしるし」モードが使えるようになります
   ============================================================ */
const CLEAR = {
  title: "THANK YOU",
  message: "ここまで、ぜんぶ見てくれてありがとうございます。\nうちの子たちに会いに来てくれたこと、ずっと覚えています。",
  image: "",
  sign: "── み",
};

/* ============================================================
   演出の動作確認ページ（アドレスの最後に #debug を付けると開けます）
   ・true：使える ／ false：使えない（404になる）
   ・人に見せるときは false にしておくのがおすすめです
   ============================================================ */
const DEBUG = true;

/* ============================================================
   隠し要素：比較ページで特定の2人を並べると出る「ふたりだけの掛け合い」
   ・a と b にキャラのID、lines にセリフを書く（掛け合いページと同じ書き方）
   ・組み合わせは、どっちが左でも出ます
   ============================================================ */
const PAIRS = [
  { a: "riko", b: "hinata", lines: [
    ["hinata", "見て見て莉子ちゃん！　ぼくたち、並んでる！"],
    ["riko", "……比べられてるの。身長とか、ぜんぶ"],
    ["hinata", "じゃあ『好きなもの』の欄、同じにしよ！　莉子ちゃんって書く！"],
    ["riko", "……ばか。書かなくていい。…………知ってるから"] ] },
  { a: "marie", b: "misa", lines: [
    ["marie", "あら、ミサ。並べられちゃったわね♡"],
    ["misa", "……身長、わたしの方が上"],
    ["marie", "……は？　1センチでしょ。誤差よ誤差"],
    ["misa", "あと、お酒も、わたしの方が強い"],
    ["marie", "それは知ってる。……今夜、勝負する？"] ] },
  { a: "lionel", b: "sable", lines: [
    ["lionel", "セーブル！　比べられてるぞ！　俺の勝ちだな！"],
    ["sable", "隊長。……これは勝負ではなく、比較です"],
    ["lionel", "そうか！　じゃあ引き分けだな！"],
    ["sable", "……はい。もう、それでいいです"] ] },
  { a: "odette", b: "odile", lines: [
    ["odette", "参ります。……並んで、ですか"],
    ["odile", "ふふっ。お姉さまと並ぶと、白と黒できれいでしょう？"],
    ["odette", "……わたくしは、右に立つべきでした"],
    ["odile", "どっちでも同じですよ、お姉さま。わたしたち、双子なんですから"] ] },
  { a: "merino", b: "garm", lines: [
    ["merino", "ガルム、となりだね。……あったかい"],
    ["garm", "……くっつくな。比べにくいだろ"],
    ["merino", "でも、ガルムは離れないよね？"],
    ["garm", "…………当たり前だ。どけって言ってない"] ] },
  { a: "arpeggio", b: "flat", lines: [
    ["arpeggio", "フラットー！　あたしたち並んでるよ！　ドレミ～♪"],
    ["flat", "……うるさい"],
    ["arpeggio", "じゃあ、合図ちょうだい！"],
    ["flat", "………………（指を、一回だけ鳴らす）"],
    ["arpeggio", "えへへ、了解！　しーっ、だね！"] ] },
  { a: "chizuru", b: "yata", lines: [
    ["yata", "お、千鶴じゃん。並べられてんの、ガキのころ以来じゃね？"],
    ["chizuru", "……背比べのことですか。あのときは、私の方が高かった"],
    ["yata", "今は俺の勝ちだな"],
    ["chizuru", "参ります"],
    ["yata", "まあまあまあまあ、刃は抜くなって"] ] },
  { a: "shion", b: "renard", lines: [
    ["renard", "ごきげんよう、探偵さん。並んで写るのは初めてだね"],
    ["shion", "……この欄、あなたの『職業』が空白です"],
    ["renard", "怪盗、と書くと捕まってしまうからね"],
    ["shion", "今夜こそ、書かせます。……何ですか、そのバラは"],
    ["renard", "42回目の記念に。0勝41敗の探偵さん"] ] },
  { a: "reiji", b: "crow", lines: [
    ["crow", "先輩、比べられてるよ。俺の方が背、高いね"],
    ["reiji", "だる……。数字なんか、どうでもいい"],
    ["crow", "じゃあ、なんで俺のページ、毎晩見てんの？"],
    ["reiji", "…………見てない。犯人の顔を、確認してるだけ"] ] },
  { a: "karen", b: "tiara", lines: [
    ["karen", "まあ、ティアラさん！　お昼に並ぶのは、ひさしぶりですわね"],
    ["tiara", "う、うん！　カレンちゃん、今日もかわいいね！"],
    ["karen", "……あら？　どこかで聞いたような声ですわね"],
    ["tiara", "き、気のせいじゃないかな！？　ね！？"] ] },
  { a: "aoi", b: "akane", lines: [
    ["akane", "姉ちゃん、見て。並ぶと、ほんとにそっくり"],
    ["aoi", "……そっくりだから、困ってるんです"],
    ["akane", "へへ。どっちが本物か、わかる？"],
    ["aoi", "わかります。……夕飯のシチュー、二人ぶん作ってあるので。帰ってきなさい"] ] },
];

/* ============================================================
   キャラからの手紙（条件を満たすと、サイトのポストに届きます）
   ・id：ほかとかぶらない名前 ／ from：送り主のキャラID ／ title：件名 ／ body：本文（\n で改行）
   ・when：届く条件（なければ、すぐ届く）
       visits: 3          … 3回以上サイトに来た
       hour: [23, 4]      … 23時〜4時の間に来た
       seen: 10           … 10人以上のページを見た（seen: "riko" なら、その子のページを見た）
       ach: "ura"         … その実績を解除した
       date: ["12-24"]    … その日付に来た（月-日）
       fav: true          … お気に入りを1人以上登録した
   ============================================================ */
const LETTERS = [
  { id: "welcome", from: "hinata", title: "ようこそ！", when: { visits: 1 },
    body: "はじめまして！　陽太です！\nここには、ぼくたちのことがいっぱい書いてあるんだって。\n莉子ちゃんのページも、ぜったい見てってね！　かわいいから！" },
  { id: "riko-3", from: "riko", title: "……別に", when: { visits: 3 },
    body: "また来たんだ。\n……べつに、うれしいとかじゃないけど。\n陽太がうるさいから、ちゃんと全員のページ見ていってよね。" },
  { id: "marie-5", from: "marie", title: "お手紙です♡", when: { visits: 5 },
    body: "いつも来てくださって、ありがとうございます♡\n神のご加護がありますように。\n\n……で、あんた、寄付はいつしてくれるわけ？" },
  { id: "meme-7", from: "meme", title: "ずっと", when: { visits: 7 },
    body: "ねえ、気づいてた？\nあなたが来るたび、わたし、ちゃんと見てたよ。\n……これからも、ずっとね♡" },
  { id: "misa-night", from: "misa", title: "夜ふかしさんへ", when: { hour: [23, 4] },
    body: "こんな時間まで、起きてるんだ。\n……わたしも。\n一杯だけ、付き合ってくれる？" },
  { id: "odette-morning", from: "odette", title: "おはようございます", when: { hour: [5, 9] },
    body: "おはようございます。参ります。\n朝は、一直線に起きるのがいちばんです。\n\nオディールが「よろしく」と。……「帰ります」とも言っていました。" },
  { id: "renard-seen", from: "renard", title: "観察眼のあるきみへ", when: { seen: 10 },
    body: "ごきげんよう。もう十人に会ったのかい。\nなかなかの観察眼だね。探偵さんにも見習ってほしいところだ。\nお礼に、バラを一輪置いていくよ。" },
  { id: "odile-ura", from: "odile", title: "裏側で", when: { ach: "ura" },
    body: "ふふっ。見つけちゃったんですね、裏側。\nお姉さまには、ないしょにしておきます。\nわたしも、裏側のほうが好きなので。" },
  { id: "merino-fav", from: "merino", title: "ありがとう", when: { fav: true },
    body: "だれかを好きになってくれて、ありがとう。\nぼくの後ろは、いつでも空いてるよ。" },
  { id: "lionel-kuji", from: "lionel", title: "運勢なんて", when: { ach: "kuji" },
    body: "おみくじ引いたのか！\n大吉でも凶でも関係ねえ、俺たちには効かねえ！\n\n……セーブルが「それは彩術の話です」って言ってる。" },
  { id: "tiara-ssr", from: "tiara", title: "ティアラさまより☆", when: { ach: "gachaSSR" },
    body: "SSRおめでとう☆\nそれ、ほんとはティアラさまが盗むつもりだったんだけどな～。\n今回だけ、ゆずってあげる！" },
  { id: "karen-xmas", from: "karen", title: "メリークリスマス", when: { date: ["12-24", "12-25"] },
    body: "メリークリスマスですわ！\n今夜は事件もお休み……のはずですのに、ティアラさんから予告状が届きましたの。\nあなたも一緒に、見張ってくださる？" },
];
