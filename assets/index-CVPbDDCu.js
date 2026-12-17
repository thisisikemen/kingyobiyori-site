(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Gu=864e5,qc=9*36e5,Yc=n=>new Date(n+qc).toISOString().slice(0,10);function Wu(n,e,t){let i=Math.round(t);for(;i>0;){const r=Math.min(i,(e+qc-1)%Gu+1),s=Yc(e-1);n[s]=(n[s]||0)+r,e-=r,i-=r}}const Xu={withdraw:"公開を取り下げる",withdrawal:"みんなの金魚袋とランキングから削除し、いいねも消えます。自分のアルバムには残ります。もう一度公開することはできません。",privateBag:"自分だけ",flag:"金魚袋を通報",flagIntro:"気になる点をひとつ選んでください。運営が確認します。",reasons:{name:"不適切な名前",spam:"迷惑な投稿",score:"不自然な成績"},flagDone:"通報を受け付けました。",withdrawDone:"公開を取り下げました。",returnAlbum:"一覧へ戻る",busy:"少し時間をおいてからお試しください。",manageFailed:"処理できませんでした。一覧を更新してお試しください。",terms:"遊ぶときの約束",privacy:"プライバシーポリシー",cloudNotice:"表示名と結果は「みんなの金魚袋」に自動掲載されます。本名は使わないでください。",cloudWall:"新しく遊んだ結果の表示名・成績・魚の並び・再生用の数値を共有します。腕試しは完走するとランキングの対象になります。いいねは件数のみ公開されます。公開の取り下げや通報は写真右上の「•••」から。ブラウザのデータを消す前に取り下げてください。",cloudStats:"許可するとブラウザごとのプレイ時間や回数を集計します。いつでも解除できます。",cloudInfo:"初期設定はオフです。許可すると、統計専用の識別子を使い、ブラウザ数・モード・プレイ時間・波紋やアルバムなどの利用回数を記録します。日別の記録は日本時間で当日と過去62日分を保持し、古い分を毎日削除します。設定でいつでも停止できます。",previousPage:"前のページ",nextPage:"次のページ",dataUse:"データの取り扱い",storageTitle:"このブラウザに残るもの",storageInfo:"表示名・設定・金魚袋・いいねを保存します。ブラウザのサイトデータを消すと、この端末の記録は復元できません。",wallInfo:"この開発サーバーでは、表示名・成績・魚の種類と順番・再生用の数値が自動で共有されます。表示名には本名などを使わないでください。",ownInfo:"金魚袋はこのブラウザに自動保存されます。ほかの人には公開されません。",analysisTitle:"プレイ状況の分析",localInfo:"この開発環境では、ブラウザごとの識別子で回数・時間・モード・波紋などを集計します。初期設定はオンです。設定でオフにできます。",googleInfo:"初期設定はオフです。許可すると Google アナリティクスが Cookie を使い、端末情報・プレイ時間・モード・成績・操作の回数などを収集します。設定でいつでも停止できます。",privacyLink:"Google による情報の利用について",noInfo:"この版ではプレイ状況の分析は行いません。",excluded:"表示名や打った文字は分析に送りません。",allowStats:"プレイ状況の分析を許可する",devStats:"このPCでブラウザごとのプレイ回数・時間や波紋の利用を集計します。",gaStats:"Google アナリティクスの Cookie を使い、プレイ時間や操作を集計します。名前や入力文字は送りません。いつでも解除できます。",sharedScores:"ランキング",sharedHelp:"ポイを3枚使い切った挑戦が対象です。ブラウザごとの最高記録を上位100件まで表示します。",scoreError:"ランキングに接続できませんでした。",subtitle:"金魚すくいタイピング",practiceHelp:"時間は自由。ポイは破れません。",hardPractice:"難しいおまかせ",hardExample:"5〜7文字の長いことば",difficult:"難しい",rankHeaders:["順位","名前","正確率","すくった数"],loading:"記録を読んでいます…",seoTitle:"無料のタイピングゲーム",description:"金魚びよりは、金魚すくいを楽しめる無料のタイピングゲーム。日本の夏の水辺で金魚や黒出目金、カメをすくいながら、ローマ字入力を練習できます。会員登録は不要です。",trialHelp:"水に浸す時間とミスで紙が弱ります。<br>ポイ3枚で、何匹すくえるかな？",offlineRanking:"ランキングはオンライン版でご覧ください。",openBag:"袋を開く",mine:"自分のアルバム",wall:"みんなの金魚袋",order:"並び替え",newest:"新しい順",popular:"いいね順",refresh:"更新",offline:"広場に接続できません。手元の袋を表示しています。",noPhotos:"すくった金魚の袋が、ここに並びます。",localPhotos:"このブラウザの金魚袋と見本です。",example:"見本",likeError:"いいねを保存できませんでした。",nature:"鳥と虫",chime:"風鈴",typing:"打鍵",catchSound:"すくう音",muted:"消音中です。音量を動かすと音が出ます。",listen:"音量を動かすと試聴できます。",watch:"水辺だけを眺める",pondHelp:"水面をタップすると波紋が広がります。<br>どのキーを押してもホームへ戻れます。",auto:"結果は自分のアルバムに自動で残り、<br>「みんなの金魚袋」にも表示されます。",published:"この試作サーバー内で表示名と結果が公開されます。",profile:"プロフィール",name:"表示名",renameHelp:"過去の金魚袋にも新しい名前が反映されます。",nameError:"名前を保存できませんでした。ブラウザの空き容量をご確認ください。",guest:"ゲスト",save:"保存",guide:{catch:"魚のことばをローマ字で打ってすくおう。",practice:"何匹でも、好きなだけ",unlimited:"時間制限なし。ポイは破れません。",trial:"ポイは3枚",wear:"ミスや水に浸す時間で紙が弱ります。",rank:"3枚使い切ると終了。匹数で勝負！",release:"狙いを外す",rest:"狙いを外している間は、紙が傷みません。",end:"終了して結果へ",confirm:"のんびりでは、もう一度 Enter で決定。",touch:"水面をタップ",ripple:"波紋に驚いて、近くの魚が泳ぐ向きを変えます。",switch:"途中で別の魚のことばに切り替えても大丈夫。"},backLevel:"難易度選択へ",emptyScore:"まだ記録がありません。",trialPrefix:"腕試し・",how:"遊び方",practice:"のんびり",trial:"腕試し",settings:"設定",unit:"匹",points:" 点",keys:" 打",accuracy:"正確率  ",storageError:"アルバムに保存できませんでした。画像を保存してください。",back:"戻る",home:"ホーム",retry:"リトライ",next128:"128匹へ",next3:"3匹へ",correctLabel:" 正打数 ",accuracyLabel:" 正確率 ",confirmBag:"結果に進みますか？",confirmHome:"ホームに戻りますか？",yes:"はい",no:"いいえ",announce:"結果発表",sound:"ゲーム音",seeBag:"袋を見る",goHome:"ホームへ",ime:"半角英数に切り替えてください",webgl:"水辺を表示するには WebGL 2 が使えるブラウザで開いてください。",close:"閉じる",volume:"の音量",locale:"ja-JP",pondAlt:"浅い水辺を真上から眺める。赤金魚と黒出目金が泳ぎ、ときどきカメが横切ります。",results:"結果画面の操作",download:"画像をダウンロード",replay:"再生",species:["赤金魚","紅白金魚","黒出目金","黄金金魚","カメ","ドジョウ","フグ"],lines:{closed:"店主が帰宅しました",silence:"…………。",fingers:"……指、足りんわ。",hold:"……そこ、押さえて。",still:"……まだいたんか。",away:"……二度と来んな。",business:"……営業妨害ですよ。",turtles:"……うち、金魚屋だよ。",second:"……もう一袋、どう？",skill:"……いい腕だね。",bravo:"……お見事。",busy:"……にぎやかだね。",care:"……大事にしてね。",bag:"……袋、いります？",empty:"……またおいで。"},likeLabel:(n,e,t)=>n+" "+e+"にいいね "+t+"件",papers:n=>"残りのポイ "+n+"枚",levels:{easy:["やさしい","厚い紙"],normal:["ふつう","ふつうの紙"],hard:["むずかしい","薄い紙"]},lengths:{auto:"おまかせ",short:"2文字",medium:"3〜4文字",long:"5〜7文字"},autoExample:"生き物ごとに変わる"},Ts={ja:Xu};function $c({path:n="",ui:e,typing:t,browser:i="ja"}={},r=Object.keys(Ts),s=["ja"]){const a=(l,...c)=>c.find(f=>l.includes(f))??l[0],o=a(r,n.split("/")[1],e,i.split("-")[0]);return{display:o,typing:a(s,t,o)}}let Zc={};try{Zc=JSON.parse(localStorage.getItem("kingyo-languages"))||{}}catch{}const Kc={...Zc,path:globalThis.location?.pathname,browser:globalThis.navigator?.language},er=$c(Kc).display,F=Ts[er],qu=n=>$c(Kc,Object.keys(Ts),n).typing,je=location.origin==="https://kingyobiyori.com",Yu="https://lrrmfuyoaepvorlxgnqj.supabase.co/functions/v1/kingyo";function jc(n,e=!1){return fetch(Yu,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",keepalive:e,body:JSON.stringify(n),signal:AbortSignal.timeout(18e3)})}function $u(n,e={}){if(!["game_start","game_end","game_retry","image_save","bag_replay","gallery_open","pond_tap"].includes(n))return;const{mode:t,difficulty:i,typing_language:r,outcome:s}=e;if(!["calm","trial","home","pond","mine","wall","result"].includes(t)||r!=="ja")return;const a={mode:t,typing_language:r};if(typeof e.ui_language=="string"&&Object.hasOwn(Ts,e.ui_language)&&(a.ui_language=e.ui_language),t==="trial"||t==="calm"){if(!(t==="trial"?["easy","normal","hard"]:["auto","short","medium","long"]).includes(i))return;a.difficulty=i}else if(n.startsWith("game_"))return;if(n==="game_end"){if(!["empty","finished","exhausted","left"].includes(s))return;a.outcome=s;for(const[o,l]of Object.entries({duration_sec:86400,catches:99999,accuracy:100,taps:99999})){if(!Number.isFinite(e[o]))return;a[o]=Math.max(0,Math.min(Math.round(e[o]),l))}a.full_day=a.duration_sec>=240?1:0,a.used_ripple=a.taps>0?1:0}return{event:n,detail:a}}const El={あ:["a"],い:["i","yi"],う:["u","wu","whu"],え:["e"],お:["o"],か:["ka","ca"],き:["ki"],く:["ku","cu","qu"],け:["ke"],こ:["ko","co"],さ:["sa"],し:["si","shi","ci"],す:["su"],せ:["se","ce"],そ:["so"],た:["ta"],ち:["ti","chi"],つ:["tu","tsu"],て:["te"],と:["to"],な:["na"],に:["ni"],ぬ:["nu"],ね:["ne"],の:["no"],は:["ha"],ひ:["hi"],ふ:["fu","hu"],へ:["he"],ほ:["ho"],ま:["ma"],み:["mi"],む:["mu"],め:["me"],も:["mo"],や:["ya"],ゆ:["yu"],よ:["yo"],ら:["ra"],り:["ri"],る:["ru"],れ:["re"],ろ:["ro"],わ:["wa"],を:["wo"],が:["ga"],ぎ:["gi"],ぐ:["gu"],げ:["ge"],ご:["go"],ざ:["za"],じ:["zi","ji"],ず:["zu"],ぜ:["ze"],ぞ:["zo"],だ:["da"],ぢ:["di"],づ:["du"],で:["de"],ど:["do"],ば:["ba"],び:["bi"],ぶ:["bu"],べ:["be"],ぼ:["bo"],ぱ:["pa"],ぴ:["pi"],ぷ:["pu"],ぺ:["pe"],ぽ:["po"],ゔ:["vu"],ぁ:["la","xa"],ぃ:["li","xi","lyi","xyi"],ぅ:["lu","xu"],ぇ:["le","xe","lye","xye"],ぉ:["lo","xo"],ゃ:["lya","xya"],ゅ:["lyu","xyu"],ょ:["lyo","xyo"],ゎ:["lwa","xwa"],ー:["-"],"、":[","],"。":["."],"?":["?"],"!":["!"],"？":["?"],"！":["!"],きゃ:["kya"],きゅ:["kyu"],きょ:["kyo"],きぇ:["kye"],ぎゃ:["gya"],ぎゅ:["gyu"],ぎょ:["gyo"],しゃ:["sha","sya"],しゅ:["shu","syu"],しょ:["sho","syo"],しぇ:["she","sye"],じゃ:["ja","zya","jya"],じゅ:["ju","zyu","jyu"],じょ:["jo","zyo","jyo"],じぇ:["je","zye","jye"],ちゃ:["cha","tya","cya"],ちゅ:["chu","tyu","cyu"],ちょ:["cho","tyo","cyo"],ちぇ:["che","tye","cye"],ぢゃ:["dya"],ぢゅ:["dyu"],ぢょ:["dyo"],にゃ:["nya"],にゅ:["nyu"],にょ:["nyo"],ひゃ:["hya"],ひゅ:["hyu"],ひょ:["hyo"],びゃ:["bya"],びゅ:["byu"],びょ:["byo"],ぴゃ:["pya"],ぴゅ:["pyu"],ぴょ:["pyo"],みゃ:["mya"],みゅ:["myu"],みょ:["myo"],りゃ:["rya"],りゅ:["ryu"],りょ:["ryo"],ふぁ:["fa"],ふぃ:["fi"],ふぇ:["fe"],ふぉ:["fo"],ふゅ:["fyu"],うぃ:["wi","whi"],うぇ:["we","whe"],うぉ:["who"],てぃ:["thi"],てゅ:["thu"],でぃ:["dhi"],でゅ:["dhu"],とぅ:["twu"],どぅ:["dwu"],ヴ:["vu"]},Zu=["ltu","xtu","ltsu","xtsu"],Ku=["nn","xn"],Qc=new Set(["a","i","u","e","o"]);function ju(n){const e=n[0];return!Qc.has(e)&&e!=="n"}function Qu(n){const e=n[0];return!Qc.has(e)&&e!=="n"&&e!=="y"}function Ju(n){return n.replace(/[ァ-ヶ]/g,e=>String.fromCharCode(e.charCodeAt(0)-96))}function ms(n,e){const t=n[e],i=[];if(t==="っ"){if(e+1<n.length)for(const a of ms(n,e+1))ju(a.spell)&&i.push({kanaLen:1+a.kanaLen,spell:a.spell[0]+a.spell});for(const a of Zu)i.push({kanaLen:1,spell:a});return i}if(t==="ん"){if(e+1<n.length)for(const a of ms(n,e+1))Qu(a.spell)&&i.push({kanaLen:1+a.kanaLen,spell:"n"+a.spell});for(const a of Ku)i.push({kanaLen:1,spell:a});return i}const r=e+1<n.length?El[n.slice(e,e+2)]:void 0;if(r)for(const a of r)i.push({kanaLen:2,spell:a});const s=El[t];if(s)for(const a of s)i.push({kanaLen:1,spell:a});if(i.length===0)throw new Error(`変換できないかな文字です: "${t}" (in "${n}")`);return i}function Tl(n,e){return ms(n,e).map(t=>({kanaIdx:e,kanaLen:t.kanaLen,spell:t.spell,pos:0}))}function Jc(n,e=0){let t="",i=e;for(;i<n.length;){const r=ms(n,i)[0];t+=r.spell,i+=r.kanaLen}return t}let ef=class tf{kana;candidates;typed="";completed=!1;correctCount=0;missCount=0;constructor(e){if(this.kana=Ju(e),this.kana.length===0)throw new Error("空のかな文字列です");this.candidates=Tl(this.kana,0)}input(e){if(this.completed)return"complete";const t=e.toLowerCase(),i=[],r=new Set;let s=!1;for(const a of this.candidates){if(a.spell[a.pos]!==t)continue;const o=a.pos+1;if(o<a.spell.length){Al(i,r,{...a,pos:o});continue}const l=a.kanaIdx+a.kanaLen;if(l>=this.kana.length){s=!0;continue}for(const c of Tl(this.kana,l))Al(i,r,c)}return s?(this.typed+=t,this.correctCount++,this.completed=!0,"complete"):i.length===0?(this.missCount++,"miss"):(this.typed+=t,this.correctCount++,this.candidates=i,"advance")}currentKeys(){const e=new Set;if(this.completed)return e;for(const t of this.candidates)e.add(t.spell[t.pos]);return e}progress(){if(this.completed)return 1;const e=this.bestCandidate(),t=e.kanaIdx+e.kanaLen*(e.pos/e.spell.length);return Math.min(1,t/this.kana.length)}confirmedKanaCount(){return this.completed?this.kana.length:this.bestCandidate().kanaIdx}activeKanaCount(){if(this.completed)return this.kana.length;const e=this.bestCandidate();return e.kanaIdx+(e.pos>0?e.kanaLen:0)}typedRomaji(){return this.typed}remainingRomaji(){if(this.completed)return"";const e=this.bestCandidate();return e.spell.slice(e.pos)+Jc(this.kana,e.kanaIdx+e.kanaLen)}isComplete(){return this.completed}clone(){const e=new tf(this.kana);for(const t of this.typed)e.input(t);return e.correctCount=this.correctCount,e.missCount=this.missCount,e}bestCandidate(){let e=this.candidates[0],t=wl(e);for(let i=1;i<this.candidates.length;i++){const r=wl(this.candidates[i]);r>t&&(e=this.candidates[i],t=r)}return e}};function wl(n){return n.kanaIdx+n.kanaLen*(n.pos/n.spell.length)}function Al(n,e,t){const i=`${t.kanaIdx}:${t.kanaLen}:${t.spell}:${t.pos}`;e.has(i)||(e.add(i),n.push(t))}function eh(n){return new ef(n).currentKeys()}const th=/^[a-z0-9.,?!'-]$/,nh={easy:{seconds:7,penalty:.06},normal:{seconds:4,penalty:.1},hard:{seconds:2.2,penalty:.15}},ih={short:"みず",medium:"あさがお",long:"きんぎょすくい"},rh={0:`雨 あめ　泡 あわ　朝 あさ　石 いし　糸 いと　色 いろ　海 うみ　歌 うた　梅 うめ　駅 えき　音 おと　丘 おか
風 かぜ　川 かわ　雲 くも　声 こえ　空 そら　砂 すな　鈴 すず　島 しま　塩 しお　草 くさ　影 かげ
月 つき　旅 たび　谷 たに　波 なみ　虹 にじ　猫 ねこ　夏 なつ　庭 にわ　星 ほし　花 はな　舟 ふね
水 みず　道 みち　森 もり　夢 ゆめ　雪 ゆき　夜 よる　山 やま　綿 わた　桜 さくら　小石 こいし　葉っぱ はっぱ　光 ひかり
藍 あい　青 あお　赤 あか　秋 あき　足 あし　汗 あせ　跡 あと　穴 あな
網 あみ　鮎 あゆ　池 いけ　磯 いそ　板 いた　犬 いぬ　稲 いね　芋 いも
岩 いわ　渦 うず　馬 うま　裏 うら　絵馬 えま　枝 えだ　餌 えさ　海老 えび
沖 おき　奥 おく　桶 おけ　帯 おび　尾根 おね　親 おや　貝 かい　柿 かき
籠 かご　傘 かさ　菓子 かし　蟹 かに　鐘 かね　髪 かみ　亀 かめ　霧 きり
岸 きし　絹 きぬ　栗 くり　黒 くろ　靴 くつ　茎 くき　鯉 こい　苔 こけ
駒 こま　米 こめ　坂 さか　鷺 さぎ　笹 ささ　里 さと　皿 さら　竿 さお
猿 さる　鹿 しか　白 しろ　霜 しも　炭 すみ　杉 すぎ　裾 すそ　蝉 せみ
袖 そで　蕎麦 そば　外 そと　鯛 たい　竹 たけ　滝 たき　凧 たこ　種 たね
玉 たま　樽 たる　土 つち　露 つゆ　粒 つぶ　鶴 つる　寺 てら　鳥 とり
時 とき　友 とも　凪 なぎ　梨 なし　茄子 なす　縄 なわ　西 にし　沼 ぬま
布 ぬの　軒 のき　橋 はし　浜 はま　羽 はね　春 はる　箱 はこ　旗 はた
針 はり　蜂 はち　鳩 はと　昼 ひる　ひれ ひれ　紐 ひも　人 ひと　笛 ふえ
蓋 ふた　筆 ふで　冬 ふゆ　瀬戸 せと　部屋 へや　頬 ほお　松 まつ　町 まち
窓 まど　豆 まめ　丸 まる　幹 みき　蜜 みつ　峰 みね　耳 みみ　麦 むぎ
虫 むし　村 むら　芽生え めばえ　桃 もも　餅 もち　門 もん　宿 やど　山羊 やぎ
指 ゆび　弓 ゆみ　宵 よい　横 よこ　葦 よし　陸 りく　瑠璃 るり　路地 ろじ
藁 わら　綿毛 わたげ　湾 わん　鷲 わし　下駄 げた　午後 ごご　胡麻 ごま　銀 ぎん
地図 ちず　土手 どて　泥 どろ　薔薇 ばら　瓶 びん　枇杷 びわ　紅 べに　棒 ぼう
盆 ぼん　パン ぱん　ポイ ぽい　ガラス がらす　うちわ うちわ　浮き うき　櫛 くし　河原 かわら
小道 こみち　小鳥 ことり　小雨 こさめ　すみれ すみれ　宝 たから　つぼみ つぼみ　氷 こおり　眺め ながめ
林 はやし　日差し ひざし　深み ふかみ　帆先 ほさき　祭り まつり　港 みなと　向こう むこう　目高 めだか
柳 やなぎ　夜店 よみせ　林檎 りんご　レモン れもん　蓑 みの　紺 こん　金 きん　鴨 かも
膝 ひざ　屋根 やね　椅子 いす　お湯 おゆ　爪 つめ　背中 せなか　竜 りゅう　蓮 はす
楽 らく　地面 じめん`,2:`朝顔 あさがお　雨音 あまおと　夕日 ゆうひ　金魚 きんぎょ　朝露 あさつゆ　水草 みずくさ　夕凪 ゆうなぎ　蛍 ほたる　小舟 こぶね　潮風 しおかぜ
花火 はなび　木陰 こかげ　水辺 みずべ　涼風 すずかぜ　砂浜 すなはま　若葉 わかば　鱗 うろこ　尾びれ おびれ　夜空 よぞら　七夕 たなばた　時雨 しぐれ　緑 みどり　雫 しずく　湧き水 わきみず
青葉 あおば　茜 あかね　明かり あかり　朝日 あさひ　朝霧 あさぎり　朝焼け あさやけ　紫陽花 あじさい　遊び あそび
雨雲 あまぐも　雨粒 あまつぶ　雨傘 あまがさ　あられ あられ　泡沫 うたかた　苺 いちご　いちょう いちょう　田舎 いなか
稲穂 いなほ　入り江 いりえ　岩場 いわば　色がみ いろがみ　うぐいす うぐいす　薄雲 うすぐも　うさぎ うさぎ　器 うつわ
浮き輪 うきわ　海辺 うみべ　梅雨空 つゆぞら　浦風 うらかぜ　笑顔 えがお　絵日記 えにっき　縁日 えんにち　大空 おおぞら
お菓子 おかし　小川 おがわ　扇 おうぎ　お茶 おちゃ　お堀 おほり　お面 おめん　おやつ おやつ　折り紙 おりがみ
蛙 かえる　香り かおり　鏡 かがみ　陽炎 かげろう　かけら かけら　縁側 えんがわ　風上 かざかみ　風下 かざしも
霞 かすみ　片道 かたみち　かもめ かもめ　河口 かこう　川辺 かわべ　川面 かわも　川岸 かわぎし　黄色 きいろ
桔梗 ききょう　岸辺 きしべ　季節 きせつ　木の実 きのみ　水母 くらげ　くじら くじら　くるみ くるみ　桑の実 くわのみ
景色 けしき　木の葉 このは　小島 こじま　小粒 こつぶ　琥珀 こはく　暦 こよみ　魚 さかな　桜湯 さくらゆ
さざ波 さざなみ　砂丘 さきゅう　坂道 さかみち　砂場 すなば　しじみ しじみ　しぶき しぶき　白波 しらなみ　白雲 しらくも
水面 みなも　すいか すいか　すずめ すずめ　すだれ すだれ　背びれ せびれ　せせらぎ せせらぎ　星座 せいざ　線路 せんろ
そよ風 そよかぜ　草原 そうげん　太鼓 たいこ　田んぼ たんぼ　宝石 ほうせき　たらい たらい　短冊 たんざく　焚き火 たきび
竹馬 たけうま　竹やぶ たけやぶ　茅葺き かやぶき　千鳥 ちどり　茶屋 ちゃや　つばめ つばめ　つばき つばき　つくし つくし
月見 つきみ　釣り糸 つりいと　手紙 てがみ　天気 てんき　戸口 とぐち　灯火 ともしび　時計 とけい　隣 となり
月夜 つきよ　とんぼ とんぼ　流れ ながれ　渚 なぎさ　夏草 なつくさ　夏雲 なつぐも　菜の花 なのはな　並木 なみき
波間 なみま　波紋 はもん　虹色 にじいろ　庭先 にわさき　日記 にっき　軒下 のきした　野原 のはら　野道 のみち
野花 のばな　のれん のれん　葉陰 はかげ　花びら はなびら　花束 はなたば　花輪 はなわ　浜辺 はまべ　春風 はるかぜ
晴れ間 はれま　半月 はんげつ　日陰 ひかげ　日暮れ ひぐれ　日向 ひなた　ひまわり ひまわり　昼寝 ひるね　広場 ひろば
風鈴 ふうりん　風船 ふうせん　ふもと ふもと　袋 ふくろ　ほおずき ほおずき　星屑 ほしくず　星影 ほしかげ　真夏 まなつ
真昼 まひる　満月 まんげつ　真水 まみず　水飴 みずあめ　水色 みずいろ　水玉 みずたま　水鳥 みずとり　水音 みずおと
三日月 みかづき　岬 みさき　湖 みずうみ　南 みなみ　未来 みらい　昔 むかし　虫の音 むしのね　麦茶 むぎちゃ
紫 むらさき　木綿 もめん　紅葉 もみじ　桃色 ももいろ　屋台 やたい　野球 やきゅう　山道 やまみち　山並み やまなみ
夕立 ゆうだち　夕焼け ゆうやけ　雪解け ゆきどけ　浴衣 ゆかた　湯のみ ゆのみ　夜明け よあけ　夜風 よかぜ　夜道 よみち
夜更け よふけ　ラムネ らむね　リボン りぼん　りんどう りんどう　れんげ れんげ　若草 わかくさ　綿菓子 わたがし　落ち葉 おちば
楽器 がっき　銀河 ぎんが　月光 げっこう　木立 こだち　けやき けやき　ざる蕎麦 ざるそば　神社 じんじゃ　水筒 すいとう
団子 だんご　電車 でんしゃ　土曜日 どようび　鼻緒 はなお　橋げた はしげた　日傘 ひがさ　ぶどう ぶどう　弁当 べんとう
帽子 ぼうし　ポプラ ぽぷら　折り鶴 おりづる　綿雲 わたぐも　手のひら てのひら　すもも すもも　ひばり ひばり　出目金 でめきん`,4:`夏祭り なつまつり　水たまり みずたまり　空模様 そらもよう　木漏れ日 こもれび　風鈴の音 ふうりんのおと　天の川 あまのがわ　帰り道 かえりみち　月明かり つきあかり　夕暮れ ゆうぐれ　打ち水 うちみず　星空 ほしぞら　入道雲 にゅうどうぐも
青い空 あおいそら　赤い糸 あかいいと　朝ごはん あさごはん　足あと あしあと　雨上がり あめあがり　雨だれ あまだれ　朝の月 あさのつき　青空 あおぞら
石ころ いしころ　石段 いしだん　石の橋 いしのはし　一本道 いっぽんみち　糸電話 いとでんわ　稲妻 いなずま　海の家 うみのいえ　浮き草 うきくさ
打ち上げ花火 うちあげはなび　遠足 えんそく　絵はがき えはがき　大波 おおなみ　思い出 おもいで　お月見 おつきみ　おにぎり おにぎり　お囃子 おはやし
かき氷 かきごおり　貝殻 かいがら　風待ち かぜまち　河川敷 かせんじき　川下り かわくだり　金魚鉢 きんぎょばち　木の香り きのかおり　着物の帯 きもののおび
草むら くさむら　雲の峰 くものみね　黒出目金 くろでめきん　小雨の朝 こさめのあさ　小春日和 こはるびより　小鳥の歌 ことりのうた　小麦色 こむぎいろ　木陰の道 こかげのみち
坂の上 さかのうえ　桜並木 さくらなみき　砂遊び すなあそび　砂時計 すなどけい　水平線 すいへいせん　背比べ せいくらべ　空の色 そらのいろ　双眼鏡 そうがんきょう
太陽 たいよう　竹筒 たけづつ　竹の葉 たけのは　提灯 ちょうちん　月の出 つきので　月の舟 つきのふね　つり橋 つりばし　手ぬぐい てぬぐい
天気雨 てんきあめ　遠回り とおまわり　通り雨 とおりあめ　鳥の声 とりのこえ　流れ星 ながれぼし　夏の海 なつのうみ　夏の夜 なつのよる　波打ち際 なみうちぎわ
虹の色 にじのいろ　庭の池 にわのいけ　ぬれた石 ぬれたいし　猫じゃらし ねこじゃらし　野いちご のいちご　花びらの舟 はなびらのふね　花時計 はなどけい　浜風 はまかぜ
飛行機雲 ひこうきぐも　ひぐらし ひぐらし　日なたぼっこ ひなたぼっこ　昼休み ひるやすみ　風物詩 ふうぶつし　船着き場 ふなつきば　星祭り ほしまつり　蛍火 ほたるび
待ち合わせ まちあわせ　松林 まつばやし　水鏡 みずかがみ　水車小屋 すいしゃごや　水鉄砲 みずでっぽう　水風船 みずふうせん　虫かご むしかご　麦畑 むぎばたけ
目印 めじるし　桃の花 もものはな　山登り やまのぼり　山の上 やまのうえ　夕暮れ時 ゆうぐれどき　夕ごはん ゆうごはん　夕焼け雲 ゆうやけぐも　夜の風 よるのかぜ
夜祭り よまつり　夜の海 よるのうみ　りんご飴 りんごあめ　流れ雲 ながれぐも　綿あめ わたあめ　渡り鳥 わたりどり　銀の月 ぎんのつき　ざわめき ざわめき
自転車 じてんしゃ　地平線 ちへいせん　駄菓子屋 だがしや　電車の窓 でんしゃのまど　どんぐり どんぐり　バス停 ばすてい　水の都 みずのみやこ　盆踊り ぼんおどり
雨宿り あまやどり　風車 かざぐるま　桜貝 さくらがい　蝉時雨 せみしぐれ　竹林 たけばやし　にわか雨 にわかあめ　祭囃子 まつりばやし　花畑 はなばたけ
秋風 あきかぜ　赤金魚 あかきんぎょ　木の枝 きのえだ　鈴虫 すずむし　七色 なないろ　水の輪 みずのわ　横顔 よこがお　ろうそく ろうそく`},sh=`赤とんぼ あかとんぼ　朝ぼらけ あさぼらけ　秋の空 あきのそら　石畳 いしだたみ　入り江の波 いりえのなみ
海開き うみびらき　浮き輪の色 うきわのいろ　縁側の風 えんがわのかぜ　大きな雲 おおきなくも　お祭りの日 おまつりのひ
風の音 かぜのおと　川遊び かわあそび　金魚すくい きんぎょすくい　草の露 くさのつゆ　木の葉舟 このはぶね
桜吹雪 さくらふぶき　潮の香り しおのかおり　線香花火 せんこうはなび　空の青 そらのあお　竹とんぼ たけとんぼ
小さな泡 ちいさなあわ　月の光 つきのひかり　手持ち花火 てもちはなび　遠い雷 とおいかみなり　夏休み なつやすみ
虹の橋 にじのはし　波の音 なみのおと　のどかな昼 のどかなひる　花いかだ はないかだ　昼下がり ひるさがり
舟の影 ふねのかげ　蛍の川 ほたるのかわ　水しぶき みずしぶき　麦わら帽子 むぎわらぼうし　森の奥 もりのおく
柳の葉 やなぎのは　夕涼み ゆうすずみ　夜の池 よるのいけ　ラムネの泡 らむねのあわ　涼しい風 すずしいかぜ
藍色の空 あいいろのそら　青い浴衣 あおいゆかた　青い朝顔 あおいあさがお　青いガラス あおいがらす　青田の風 あおたのかぜ　赤い金魚 あかいきんぎょ　赤い鼻緒 あかいはなお　赤い夕日 あかいゆうひ
茜色 あかねいろ　明け方の月 あけがたのつき　朝の散歩 あさのさんぽ　朝靄の中 あさもやのなか　朝の光 あさのひかり　朝一番 あさいちばん　足元の影 あしもとのかげ　雨の匂い あめのにおい
雨のあと あめのあと　雨の夕方 あめのゆうがた　あの夏の日 あのなつのひ　泡がはじける あわがはじける　池のほとり いけのほとり　石の階段 いしのかいだん　石のすきま いしのすきま　石を並べる いしをならべる
一番星 いちばんぼし　いつもの道 いつものみち　田舎の駅 いなかのえき　稲の波 いねのなみ　犬の散歩 いぬのさんぽ　色とりどり いろとりどり　浮かぶ雲 うかぶくも　浮き輪の中 うきわのなか
薄明かり うすあかり　うちわの風 うちわのかぜ　打ち寄せる波 うちよせるなみ　海の向こう うみのむこう　海の匂い うみのにおい　海沿いの町 うみぞいのまち　裏通り うらどおり　うろこの光 うろこのひかり
駅の時計 えきのとけい　駅前通り えきまえどおり　縁側の猫 えんがわのねこ　縁日の夜 えんにちのよる　絵日記の夏 えにっきのなつ　大きな月 おおきなつき　丘の上 おかのうえ　沖の漁火 おきのいさりび
音のない朝 おとのないあさ　お昼寝のあと おひるねのあと　お祭り帰り おまつりがえり　思い出の町 おもいでのまち　お盆休み おぼんやすみ　泳ぐ金魚 およぐきんぎょ　お茶の時間 おちゃのじかん　貝のかけら かいのかけら
影送り かげおくり　かざした手 かざしたて　風がやむ かぜがやむ　風の道 かぜのみち　風の匂い かぜのにおい　風のたより かぜのたより　鐘の音 かねのおと　紙のうちわ かみのうちわ
紙ひこうき かみひこうき　川の流れ かわのながれ　川のほとり かわのほとり　川の向こう かわのむこう　河原の石 かわらのいし　川底の砂 かわぞこのすな　黄色い帽子 きいろいぼうし　君の声 きみのこえ
君と花火 きみとはなび　金魚の尾 きんぎょのお　金魚の夢 きんぎょのゆめ　草の匂い くさのにおい　草笛を吹く くさぶえをふく　雲の切れ間 くものきれま　雲の影 くものかげ　雲ひとつ くもひとつ
黒い瞳 くろいひとみ　下駄の音 げたのおと　小舟に揺られ こぶねにゆられ　こぼれた水 こぼれたみず　氷の音 こおりのおと　坂の途中 さかのとちゅう　坂を下る さかをくだる　魚の群れ さかなのむれ
笹飾り ささかざり　砂の上 すなのうえ　潮だまり しおだまり　静かな池 しずかないけ　しずくが落ちる しずくがおちる　白い砂 しろいすな　白い帆の舟 しろいほのふね　水路の橋 すいろのはし
すいか割り すいかわり　澄んだ水 すんだみず　涼しい木陰 すずしいこかげ　砂の城 すなのしろ　蝉の声 せみのこえ　背伸びをする せのびをする　線路沿い せんろぞい　空を仰ぐ そらをあおぐ
空と海 そらとうみ　太鼓の音 たいこのおと　竹の小道 たけのこみち　竹のうちわ たけのうちわ　畳の匂い たたみのにおい　田んぼ道 たんぼみち　小さな橋 ちいさなはし　小さな手 ちいさなて
月のしずく つきのしずく　月のうさぎ つきのうさぎ　月を待つ つきをまつ　つばめの巣 つばめのす　釣り人の影 つりびとのかげ　手のひらの水 てのひらのみず　手をつなぐ てをつなぐ　手を振る君 てをふるきみ
遠い花火 とおいはなび　遠くの海 とおくのうみ　遠くの山 とおくのやま　灯る窓 ともるまど　鳥居の下 とりいのした　流しそうめん ながしそうめん　流れる雲 ながれるくも　夏の朝 なつのあさ
夏の終わり なつのおわり　夏の便り なつのたより　夏の午後 なつのごご　夏の匂い なつのにおい　夏の星座 なつのせいざ　波の花 なみのはな　波の向こう なみのむこう　虹のふもと にじのふもと
庭の朝顔 にわのあさがお　ぬれた前髪 ぬれたまえがみ　猫のしっぽ ねこのしっぽ　軒の風鈴 のきのふうりん　橋の上 はしのうえ　裸足の夏 はだしのなつ　葉のしずく はのしずく　花火のあと はなびのあと
花火の音 はなびのおと　浜辺の貝 はまべのかい　晴れた朝 はれたあさ　光る波 ひかるなみ　ひと休み ひとやすみ　昼の月 ひるのつき　風鈴売り ふうりんうり　二人乗り ふたりのり
ふるさとの川 ふるさとのかわ　舟をこぐ ふねをこぐ　踏切の音 ふみきりのおと　星の海 ほしのうみ　星の砂 ほしのすな　蛍狩り ほたるがり　蛍の道 ほたるのみち　頬に風 ほおにかぜ
真っ青な空 まっさおなそら　町の灯り まちのあかり　松の木陰 まつのこかげ　祭りの夜 まつりのよる　窓の向こう まどのむこう　水遊び みずあそび　水の行方 みずのゆくえ　水の中 みずのなか
水の匂い みずのにおい　水をすくう みずをすくう　水面に映る みなもにうつる　水面の月 みなものつき　水面の空 みなものそら　緑の屋根 みどりのやね　見上げた空 みあげたそら　麦茶の瓶 むぎちゃのびん
麦わらの屋根 むぎわらのやね　虫の声 むしのこえ　目を閉じる めをとじる　森の小道 もりのこみち　屋台の灯り やたいのあかり　山のふもと やまのふもと　山の向こう やまのむこう　柳並木 やなぎなみき
やさしい波 やさしいなみ　夕方の駅 ゆうがたのえき　夕日の色 ゆうひのいろ　夕立のあと ゆうだちのあと　夕焼け空 ゆうやけぞら　浴衣の袖 ゆかたのそで　揺れる水草 ゆれるみずくさ　揺れる灯り ゆれるあかり
夢の中 ゆめのなか　夜空の花 よぞらのはな　夜の散歩 よるのさんぽ　夜の帳 よるのとばり　夜店の列 よみせのれつ　夜明け前 よあけまえ　夜の静けさ よるのしずけさ　夜更けの雨 よふけのあめ
ラムネの瓶 らむねのびん　林檎の香り りんごのかおり　両手の中 りょうてのなか　路地の奥 ろじのおく　綿雲の影 わたぐものかげ　ガラスの色 がらすのいろ　銀のうろこ ぎんのうろこ　ざわめく木々 ざわめくきぎ
神社の森 じんじゃのもり　砂利道 じゃりみち　駄菓子の袋 だがしのふくろ　電車の音 でんしゃのおと　土手の道 どてのみち　バスの窓 ばすのまど　盆の月 ぼんのつき　赤い下駄 あかいげた
雨のち晴れ あめのちはれ　石の上 いしのうえ　うろこ雲 うろこぐも　絵本の中 えほんのなか　風にそよぐ かぜにそよぐ　金魚の群れ きんぎょのむれ　草の小道 くさのこみち　境内の猫 けいだいのねこ
声が響く こえがひびく　さざ波の音 さざなみのおと　白い日傘 しろいひがさ　小さなひれ ちいさなひれ　時を忘れる ときをわすれる　遠い記憶 とおいきおく　懐かしい歌 なつかしいうた　猫の足音 ねこのあしおと
野原の風 のはらのかぜ　裸足で歩く はだしであるく　日焼けのあと ひやけのあと　星を数える ほしをかぞえる　待ちぼうけ まちぼうけ　水のきらめき みずのきらめき　ゆらめく影 ゆらめくかげ　輪になって わになって`,ah=Object.freeze(Object.defineProperty({__proto__:null,TypingSession:ef,examples:ih,extra:sh,firstKeys:eh,keyPattern:th,lists:rh,rules:nh,spelling:Jc},Symbol.toStringTag,{value:"Module"})),nf={ja:ah},Rr=qu(Object.keys(nf)),Tn=nf[Rr],rf=["127.0.0.1","localhost","[::1]"].includes(location.hostname),sf=!document.body.hasAttribute("data-check")&&!/\/pochan(-check)?\.html$/.test(location.pathname),Fi=void 0,Io=!je&&sf&&!rf&&!0&&location.protocol==="https:"&&/^G-[A-Z0-9]+$/.test(Fi),af=sf&&rf&&!1,gs=je,Bi=gs||Io,ya="kingyo-analytics-v1-"+(je?"supabase":Fi);let Vn=!1,Ns=!1,rt,Uo;const Sa=je?"kingyo-cloud-browser-v1":"kingyo-local-statistics-browser-v1";function of(){try{let n=localStorage.getItem(Sa);return n||(n=crypto.randomUUID(),localStorage.setItem(Sa,n)),n}catch{return null}}const lf=()=>Vn;function Ui(){window.dataLayer.push(arguments)}function ba(n){if(Vn=Bi&&n,!Vn&&(rt=null,clearInterval(Uo),gs))try{localStorage.removeItem(Sa)}catch{}if(!Io)return;if(window["ga-disable-"+Fi]=!Vn,!Vn){if(Ns){Ui("consent","update",{analytics_storage:"denied"});for(const t of["_ga","_ga_"+Fi.slice(2)])document.cookie=t+"=; Max-Age=0; Path=/; Secure";location.reload()}return}if(Ns)return;Ns=!0,window.dataLayer=window.dataLayer||[],Ui("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"}),Ui("js",new Date),Ui("config",Fi,{allow_google_signals:!1,allow_ad_personalization_signals:!1,cookie_domain:"none",page_location:location.origin+"/"+er+"/",page_referrer:"",send_page_view:!1}),Ui("event","page_view");const e=document.createElement("script");e.src="https://www.googletagmanager.com/gtag/js?id="+Fi,e.async=!0,e.referrerPolicy="no-referrer",document.head.append(e)}function oh(n){try{localStorage.setItem(ya,n?"yes":"no")}catch{n=!1}ba(n)}if(Bi){try{const n=localStorage.getItem(ya);ba(n==="yes"||af&&n===null)}catch{}window.addEventListener("storage",n=>{(n.key===ya||n.key===null)&&ba(n.newValue==="yes")})}function Ea(n){if(je){const e={op:"metrics",...n},t=()=>jc(e,!0).then(i=>{if(!i.ok)throw Error();return i.json()});t().catch(()=>setTimeout(()=>{Vn&&(!e.session||e.session.browser===of())&&t().catch(()=>{})},1500));return}fetch("/api/kingyo-metrics",{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",body:JSON.stringify(n),headers:{"Content-Type":"application/json"},keepalive:!0}).catch(()=>{})}function ui(n,e){if(!Vn)return!1;const t=$u(n,{...e,typing_language:Rr,ui_language:er});return t?(Io?Ui("event",t.event,t.detail):rt&&["game_start","game_end"].includes(n)?Ea({...t,session:rt.session}):Ea({...t,action:crypto.randomUUID()}),!0):!1}function Cr(n=!1,e=!0){if(!rt)return;const t=performance.now();if(rt.from!=null){const i=Math.max(0,t-rt.from);rt.ms+=i,rt.session&&Wu(rt.session.days,Date.now(),i)}rt.from=n||rt.paused?null:t,rt.session&&e&&Ea({event:"progress",session:rt.session,detail:{...rt.params,typing_language:Rr,ui_language:er}})}function Rl(n){rt&&(rt.paused=n,Cr(n||document.hidden,!1))}document.addEventListener("visibilitychange",()=>{document.hidden?Cr(!0):rt&&!rt.paused&&rt.from==null&&(rt.from=performance.now())});window.addEventListener("pagehide",n=>{n.persisted?Cr(!0):Ta("left")});window.addEventListener("pageshow",()=>{rt&&!rt.paused&&rt.from==null&&!document.hidden&&(rt.from=performance.now())});function lh(n,e,t){if(!Vn)return;const i={mode:n?"trial":"calm",difficulty:n||e};let r;if(gs){const s=of(),a=Yc(Date.now());if(!s)return;r={browser:s,id:crypto.randomUUID(),start:a,days:{[a]:0}}}rt={params:i,game:t,session:r,taps:0,ms:0,from:document.hidden?null:performance.now()},ui("game_start",i),gs&&(Uo=setInterval(()=>{!document.hidden&&!rt?.paused&&Cr()},15e3))}function ch(n){rt?rt.taps++:n&&ui("pond_tap",{mode:n})}function Ta(n){if(!rt)return;clearInterval(Uo),Cr(!0,!1);const{params:e,game:t,taps:i,ms:r}=rt;ui("game_end",{...e,outcome:n,taps:i,catches:t.count,accuracy:t.accuracy,duration_sec:r/1e3}),rt=null}const No="pochan-notebook-1";let Fo;try{Fo=JSON.parse(localStorage.getItem(No))}catch{}const we={name:F.guest,typing:50,catch:50,nature:2,chime:3,likes:[],level:"normal",length:"auto",album:[],...Fo};["auto","long"].includes(we.length)||(we.length="auto");"brook"in we&&(we.nature=Math.min(2,we.nature));we.sound===!1&&(we.typing=we.catch=0);!we.nature&&Fo?.chime==null&&(we.chime=0);for(const n of["font","sound","track","music","brook"])delete we[n];const Oo=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");we.token||(we.token=Oo(),Un());function wa(){for(const{record:n}of we.album)n.name=we.name}we.album.some(({record:n})=>n.name!==we.name)&&(wa(),Un());function fh(n){const e=we.name;return we.name=n,wa(),Un()?!0:(we.name=e,wa(),!1)}window.addEventListener("storage",n=>{if(!(n.key!==No||!n.newValue))try{Object.assign(we,JSON.parse(n.newValue))}catch{}});function Un(){try{return localStorage.setItem(No,JSON.stringify(we)),!0}catch{return!1}}function uh(n){const e={record:n,shown:!0};return we.album.unshift(e),Un()}const ko="180",hh=0,Cl=1,dh=2,cf=1,ph=2,Mn=3,Yn=0,Nt=1,It=2,Xn=0,zi=1,Aa=2,Pl=3,Ll=4,mh=5,ai=100,gh=101,_h=102,vh=103,xh=104,Mh=200,yh=201,Sh=202,bh=203,Ra=204,Ca=205,Eh=206,Th=207,wh=208,Ah=209,Rh=210,Ch=211,Ph=212,Lh=213,Dh=214,Pa=0,La=1,Da=2,Wi=3,Ia=4,Ua=5,Na=6,Fa=7,ff=0,Ih=1,Uh=2,qn=0,Nh=1,Fh=2,Oh=3,kh=4,Bh=5,zh=6,Hh=7,uf=300,Xi=301,qi=302,Oa=303,ka=304,ws=306,Ba=1e3,li=1001,za=1002,tn=1003,Vh=1004,Fr=1005,an=1006,Fs=1007,Gn=1008,An=1009,hf=1010,df=1011,vr=1012,Bo=1013,mi=1014,En=1015,Pr=1016,zo=1017,Ho=1018,xr=1020,pf=35902,mf=35899,gf=1021,_f=1022,en=1023,Mr=1026,yr=1027,Vo=1028,Go=1029,vf=1030,Wo=1031,Xo=1033,ls=33776,cs=33777,fs=33778,us=33779,Ha=35840,Va=35841,Ga=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,$a=37808,Za=37809,Ka=37810,ja=37811,Qa=37812,Ja=37813,eo=37814,to=37815,no=37816,io=37817,ro=37818,so=37819,ao=37820,oo=37821,lo=36492,co=36494,fo=36495,uo=36283,ho=36284,po=36285,mo=36286,Gh=3200,Wh=3201,Xh=0,qh=1,Hn="",Wt="srgb",Yi="srgb-linear",_s="linear",ot="srgb",vi=7680,Dl=519,Yh=512,$h=513,Zh=514,xf=515,Kh=516,jh=517,Qh=518,Jh=519,Il=35044,Ul="300 es",on=2e3,vs=2001;class tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nl=1234567;const hr=Math.PI/180,Sr=180/Math.PI;function nr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function qo(n,e){return(n%e+e)%e}function ed(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function td(n,e,t){return n!==e?(t-n)/(e-n):0}function dr(n,e,t){return(1-t)*n+t*e}function nd(n,e,t,i){return dr(n,e,1-Math.exp(-t*i))}function id(n,e=1){return e-Math.abs(qo(n,e*2)-e)}function rd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ad(n,e){return n+Math.floor(Math.random()*(e-n+1))}function od(n,e){return n+Math.random()*(e-n)}function ld(n){return n*(.5-Math.random())}function cd(n){n!==void 0&&(Nl=n);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fd(n){return n*hr}function ud(n){return n*Sr}function hd(n){return(n&n-1)===0&&n!==0}function dd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function md(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),f=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),m=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*f,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ni(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const go={DEG2RAD:hr,RAD2DEG:Sr,generateUUID:nr,clamp:Je,euclideanModulo:qo,mapLinear:ed,inverseLerp:td,lerp:dr,damp:nd,pingpong:id,smoothstep:rd,smootherstep:sd,randInt:ad,randFloat:od,randFloatSpread:ld,seededRandom:cd,degToRad:fd,radToDeg:ud,isPowerOfTwo:hd,ceilPowerOfTwo:dd,floorPowerOfTwo:pd,setQuaternionFromProperEuler:md,normalize:Lt,denormalize:Ni};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3];const d=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==m||f!==g){let p=1-o;const h=l*d+c*m+f*g+u*_,M=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const C=Math.sqrt(b),P=Math.atan2(C,h*M);p=Math.sin(p*P)/C,o=Math.sin(o*P)/C}const y=o*M;if(l=l*p+d*y,c=c*p+m*y,f=f*p+g*y,u=u*p+_*y,p===1-o){const C=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=C,c*=C,f*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+f*u+l*m-c*d,e[t+1]=l*g+f*d+c*u-o*m,e[t+2]=c*g+f*m+o*d-l*u,e[t+3]=f*g-o*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),u=o(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*f*u+c*m*g,this._y=c*m*u-d*f*g,this._z=c*f*g+d*m*u,this._w=c*f*u-d*m*g;break;case"YXZ":this._x=d*f*u+c*m*g,this._y=c*m*u-d*f*g,this._z=c*f*g-d*m*u,this._w=c*f*u+d*m*g;break;case"ZXY":this._x=d*f*u-c*m*g,this._y=c*m*u+d*f*g,this._z=c*f*g+d*m*u,this._w=c*f*u-d*m*g;break;case"ZYX":this._x=d*f*u-c*m*g,this._y=c*m*u+d*f*g,this._z=c*f*g-d*m*u,this._w=c*f*u+d*m*g;break;case"YZX":this._x=d*f*u+c*m*g,this._y=c*m*u+d*f*g,this._z=c*f*g-d*m*u,this._w=c*f*u-d*m*g;break;case"XZY":this._x=d*f*u-c*m*g,this._y=c*m*u-d*f*g,this._z=c*f*g+d*m*u,this._w=c*f*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=i+o+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>u){const m=2*Math.sqrt(1+i-o-u);this._w=(f-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-i-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+u-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),u=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,i=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Os.copy(this).projectOnVector(e),this.sub(Os)}reflect(e){return this.sub(Os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Os=new q,Fl=new Lr;class $e{constructor(e,t,i,r,s,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],m=i[5],g=i[8],_=r[0],p=r[3],h=r[6],M=r[1],b=r[4],y=r[7],C=r[2],P=r[5],A=r[8];return s[0]=a*_+o*M+l*C,s[3]=a*p+o*b+l*P,s[6]=a*h+o*y+l*A,s[1]=c*_+f*M+u*C,s[4]=c*p+f*b+u*P,s[7]=c*h+f*y+u*A,s[2]=d*_+m*M+g*C,s[5]=d*p+m*b+g*P,s[8]=d*h+m*y+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*s,m=c*s-a*l,g=t*u+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(r*c-f*i)*_,e[2]=(o*i-r*a)*_,e[3]=d*_,e[4]=(f*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ks.makeScale(e,t)),this}rotate(e){return this.premultiply(ks.makeRotation(-e)),this}translate(e,t){return this.premultiply(ks.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ks=new $e;function Mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){const n=br("canvas");return n.style.display="block",n}const Ol={};function Er(n){n in Ol||(Ol[n]=!0,console.warn(n))}function _d(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const kl=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){const n={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=wn(r.r),r.g=wn(r.g),r.b=wn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hn?_s:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yi]:{primaries:e,whitePoint:i,transfer:_s,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}const it=vd();function wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xi;class xd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xi===void 0&&(xi=br("canvas")),xi.width=e.width,xi.height=e.height;const r=xi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wn(t[i]/255)*255):t[i]=wn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Md=0;class Yo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bs(r[a].image)):s.push(Bs(r[a]))}else s=Bs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Bs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yd=0;const zs=new q;class At extends tr{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,i=li,r=li,s=an,a=Gn,o=en,l=An,c=At.DEFAULT_ANISOTROPY,f=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=nr(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zs).x}get height(){return this.source.getSize(zs).y}get depth(){return this.source.getSize(zs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=uf;At.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,y=(m+1)/2,C=(h+1)/2,P=(f+d)/4,A=(u+_)/4,L=(g+p)/4;return b>y&&b>C?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=P/i,s=A/i):y>C?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=P/r,s=L/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=A/s,r=L/s),this.set(i,r,s,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-_)/M,this.z=(d-f)/M,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sd extends tr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new At(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Sd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class yf extends At{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bd extends At{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ir{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(s,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),kr.subVectors(this.max,or),Mi.subVectors(e.a,or),yi.subVectors(e.b,or),Si.subVectors(e.c,or),Nn.subVectors(yi,Mi),Fn.subVectors(Si,yi),Kn.subVectors(Mi,Si);let t=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-Kn.z,Kn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,Kn.z,0,-Kn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-Kn.y,Kn.x,0];return!Hs(t,Mi,yi,Si,kr)||(t=[1,0,0,0,1,0,0,0,1],!Hs(t,Mi,yi,Si,kr))?!1:(Br.crossVectors(Nn,Fn),t=[Br.x,Br.y,Br.z],Hs(t,Mi,yi,Si,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pn=[new q,new q,new q,new q,new q,new q,new q,new q],Yt=new q,Or=new ir,Mi=new q,yi=new q,Si=new q,Nn=new q,Fn=new q,Kn=new q,or=new q,kr=new q,Br=new q,jn=new q;function Hs(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){jn.fromArray(n,s);const o=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),f=i.dot(jn);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Ed=new ir,lr=new q,Vs=new q;class $o{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ed.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);const t=lr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(lr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Vs)),this.expandByPoint(lr.copy(e.center).sub(Vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mn=new q,Gs=new q,zr=new q,On=new q,Ws=new q,Hr=new q,Xs=new q;class Td{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gs.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Gs);const s=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=On.dot(this.direction),l=-On.dot(zr),c=On.lengthSq(),f=Math.abs(1-a*a);let u,d,m,g;if(f>0)if(u=a*l-o,d=a*o-l,g=s*f,u>=0)if(d>=-g)if(d<=g){const _=1/f;u*=_,d*=_,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gs).addScaledVector(zr,d),m}intersectSphere(e,t){mn.subVectors(e.center,this.origin);const i=mn.dot(this.direction),r=mn.dot(mn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,i,r,s){Ws.subVectors(t,e),Hr.subVectors(i,e),Xs.crossVectors(Ws,Hr);let a=this.direction.dot(Xs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,e);const l=o*this.direction.dot(Hr.crossVectors(On,Hr));if(l<0)return null;const c=o*this.direction.dot(Ws.cross(On));if(c<0||l+c>a)return null;const f=-o*On.dot(Xs);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,r,s,a,o,l,c,f,u,d,m,g,_,p){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,u,d,m,g,_,p)}set(e,t,i,r,s,a,o,l,c,f,u,d,m,g,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=u,h[14]=d,h[3]=m,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*f,m=a*u,g=o*f,_=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*f,m=l*u,g=c*f,_=c*u;t[0]=d+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=m*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*f,m=l*u,g=c*f,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*f,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*f,m=a*u,g=o*f,_=o*u;t[0]=l*f,t[4]=g*c-m,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*f,t[4]=_-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=m*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+_,t[5]=a*f,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*f,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,Ad)}lookAt(e,t,i){const r=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),kn.crossVectors(i,kt),kn.lengthSq()===0&&(Math.abs(i.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),kn.crossVectors(i,kt)),kn.normalize(),Vr.crossVectors(kt,kn),r[0]=kn.x,r[4]=Vr.x,r[8]=kt.x,r[1]=kn.y,r[5]=Vr.y,r[9]=kt.y,r[2]=kn.z,r[6]=Vr.z,r[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],m=i[13],g=i[2],_=i[6],p=i[10],h=i[14],M=i[3],b=i[7],y=i[11],C=i[15],P=r[0],A=r[4],L=r[8],E=r[12],v=r[1],w=r[5],I=r[9],O=r[13],W=r[2],U=r[6],D=r[10],G=r[14],X=r[3],J=r[7],V=r[11],ne=r[15];return s[0]=a*P+o*v+l*W+c*X,s[4]=a*A+o*w+l*U+c*J,s[8]=a*L+o*I+l*D+c*V,s[12]=a*E+o*O+l*G+c*ne,s[1]=f*P+u*v+d*W+m*X,s[5]=f*A+u*w+d*U+m*J,s[9]=f*L+u*I+d*D+m*V,s[13]=f*E+u*O+d*G+m*ne,s[2]=g*P+_*v+p*W+h*X,s[6]=g*A+_*w+p*U+h*J,s[10]=g*L+_*I+p*D+h*V,s[14]=g*E+_*O+p*G+h*ne,s[3]=M*P+b*v+y*W+C*X,s[7]=M*A+b*w+y*U+C*J,s[11]=M*L+b*I+y*D+C*V,s[15]=M*E+b*O+y*G+C*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],m=e[14],g=e[3],_=e[7],p=e[11],h=e[15];return g*(+s*l*u-r*c*u-s*o*d+i*c*d+r*o*m-i*l*m)+_*(+t*l*m-t*c*d+s*a*d-r*a*m+r*c*f-s*l*f)+p*(+t*c*u-t*o*m-s*a*u+i*a*m+s*o*f-i*c*f)+h*(-r*o*f-t*l*u+t*o*d+r*a*u-i*a*d+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],m=e[11],g=e[12],_=e[13],p=e[14],h=e[15],M=u*p*c-_*d*c+_*l*m-o*p*m-u*l*h+o*d*h,b=g*d*c-f*p*c-g*l*m+a*p*m+f*l*h-a*d*h,y=f*_*c-g*u*c+g*o*m-a*_*m-f*o*h+a*u*h,C=g*u*l-f*_*l-g*o*d+a*_*d+f*o*p-a*u*p,P=t*M+i*b+r*y+s*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return e[0]=M*A,e[1]=(_*d*s-u*p*s-_*r*m+i*p*m+u*r*h-i*d*h)*A,e[2]=(o*p*s-_*l*s+_*r*c-i*p*c-o*r*h+i*l*h)*A,e[3]=(u*l*s-o*d*s-u*r*c+i*d*c+o*r*m-i*l*m)*A,e[4]=b*A,e[5]=(f*p*s-g*d*s+g*r*m-t*p*m-f*r*h+t*d*h)*A,e[6]=(g*l*s-a*p*s-g*r*c+t*p*c+a*r*h-t*l*h)*A,e[7]=(a*d*s-f*l*s+f*r*c-t*d*c-a*r*m+t*l*m)*A,e[8]=y*A,e[9]=(g*u*s-f*_*s-g*i*m+t*_*m+f*i*h-t*u*h)*A,e[10]=(a*_*s-g*o*s+g*i*c-t*_*c-a*i*h+t*o*h)*A,e[11]=(f*o*s-a*u*s-f*i*c+t*u*c+a*i*m-t*o*m)*A,e[12]=C*A,e[13]=(f*_*r-g*u*r+g*i*d-t*_*d-f*i*p+t*u*p)*A,e[14]=(g*o*r-a*_*r-g*i*l+t*_*l+a*i*p-t*o*p)*A,e[15]=(a*u*r-f*o*r+f*i*l-t*u*l-a*i*d+t*o*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,d=s*c,m=s*f,g=s*u,_=a*f,p=a*u,h=o*u,M=l*c,b=l*f,y=l*u,C=i.x,P=i.y,A=i.z;return r[0]=(1-(_+h))*C,r[1]=(m+y)*C,r[2]=(g-b)*C,r[3]=0,r[4]=(m-y)*P,r[5]=(1-(d+h))*P,r[6]=(p+M)*P,r[7]=0,r[8]=(g+b)*A,r[9]=(p-M)*A,r[10]=(1-(d+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=bi.set(r[0],r[1],r[2]).length();const a=bi.set(r[4],r[5],r[6]).length(),o=bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$t.copy(this);const c=1/s,f=1/a,u=1/o;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=f,$t.elements[5]*=f,$t.elements[6]*=f,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=on,l=!1){const c=this.elements,f=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===on)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===vs)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=on,l=!1){const c=this.elements,f=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===on)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===vs)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const bi=new q,$t=new _t,wd=new q(0,0,0),Ad=new q(1,1,1),kn=new q,Vr=new q,kt=new q,zl=new _t,Hl=new Lr;class Cn{constructor(e=0,t=0,i=0,r=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Sf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rd=0;const Vl=new q,Ei=new Lr,gn=new _t,Gr=new q,cr=new q,Cd=new q,Pd=new Lr,Gl=new q(1,0,0),Wl=new q(0,1,0),Xl=new q(0,0,1),ql={type:"added"},Ld={type:"removed"},Ti={type:"childadded",child:null},qs={type:"childremoved",child:null};class zt extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new q,t=new Cn,i=new Lr,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new $e}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Vl.copy(e).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Gr.copy(e):Gr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(cr,Gr,this.up):gn.lookAt(Gr,cr,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),Ei.setFromRotationMatrix(gn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ql),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ld),qs.child=e,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ql),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}zt.DEFAULT_UP=new q(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zt=new q,_n=new q,Ys=new q,vn=new q,wi=new q,Ai=new q,Yl=new q,$s=new q,Zs=new q,Ks=new q,js=new mt,Qs=new mt,Js=new mt;class jt{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zt.subVectors(e,t),r.cross(Zt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Zt.subVectors(r,t),_n.subVectors(i,t),Ys.subVectors(e,t);const a=Zt.dot(Zt),o=Zt.dot(_n),l=Zt.dot(Ys),c=_n.dot(_n),f=_n.dot(Ys),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,m=(c*l-o*f)*d,g=(a*f-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return js.setScalar(0),Qs.setScalar(0),Js.setScalar(0),js.fromBufferAttribute(e,t),Qs.fromBufferAttribute(e,i),Js.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(js,s.x),a.addScaledVector(Qs,s.y),a.addScaledVector(Js,s.z),a}static isFrontFacing(e,t,i,r){return Zt.subVectors(i,t),_n.subVectors(e,t),Zt.cross(_n).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Zt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return jt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;wi.subVectors(r,i),Ai.subVectors(s,i),$s.subVectors(e,i);const l=wi.dot($s),c=Ai.dot($s);if(l<=0&&c<=0)return t.copy(i);Zs.subVectors(e,r);const f=wi.dot(Zs),u=Ai.dot(Zs);if(f>=0&&u<=f)return t.copy(r);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(wi,a);Ks.subVectors(e,s);const m=wi.dot(Ks),g=Ai.dot(Ks);if(g>=0&&m<=g)return t.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ai,o);const p=f*g-m*u;if(p<=0&&u-f>=0&&m-g>=0)return Yl.subVectors(s,r),o=(u-f)/(u-f+(m-g)),t.copy(r).addScaledVector(Yl,o);const h=1/(p+_+d);return a=_*h,o=d*h,t.copy(i).addScaledVector(wi,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ea(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class lt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=qo(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ea(a,s,e+1/3),this.g=ea(a,s,e),this.b=ea(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const i=bf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return it.workingToColorSpace(wt.copy(this),e),Math.round(Je(wt.r*255,0,255))*65536+Math.round(Je(wt.g*255,0,255))*256+Math.round(Je(wt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(wt.copy(this),t);const i=wt.r,r=wt.g,s=wt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Wt){it.workingToColorSpace(wt.copy(this),e);const t=wt.r,i=wt.g,r=wt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Wr);const i=dr(Bn.h,Wr.h,t),r=dr(Bn.s,Wr.s,t),s=dr(Bn.l,Wr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wt=new lt;lt.NAMES=bf;let Dd=0;class As extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=zi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(i.blending=this.blending),this.side!==Yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ra&&(i.blendSrc=this.blendSrc),this.blendDst!==Ca&&(i.blendDst=this.blendDst),this.blendEquation!==ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ef extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new q,Xr=new tt;let Id=0;class cn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Il,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Il&&(e.usage=this.usage),e}}class Tf extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wf extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Rt extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ud=0;const Gt=new _t,ta=new zt,Ri=new q,Bt=new ir,fr=new ir,bt=new q;class hn extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?wf:Tf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,i){return Gt.makeTranslation(e,t,i),this.applyMatrix4(Gt),this}scale(e,t,i){return Gt.makeScale(e,t,i),this.applyMatrix4(Gt),this}lookAt(e){return ta.lookAt(e),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Bt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Bt.min,fr.min),Bt.expandByPoint(bt),bt.addVectors(Bt.max,fr.max),Bt.expandByPoint(bt)):(Bt.expandByPoint(fr.min),Bt.expandByPoint(fr.max))}Bt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)bt.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(e,c),bt.add(Ri)),r=Math.max(r,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new q,l[L]=new q;const c=new q,f=new q,u=new q,d=new tt,m=new tt,g=new tt,_=new q,p=new q;function h(L,E,v){c.fromBufferAttribute(i,L),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,v),d.fromBufferAttribute(s,L),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,v),f.sub(c),u.sub(c),m.sub(d),g.sub(d);const w=1/(m.x*g.y-g.x*m.y);isFinite(w)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(w),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(w),o[L].add(_),o[E].add(_),o[v].add(_),l[L].add(p),l[E].add(p),l[v].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,E=M.length;L<E;++L){const v=M[L],w=v.start,I=v.count;for(let O=w,W=w+I;O<W;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new q,y=new q,C=new q,P=new q;function A(L){C.fromBufferAttribute(r,L),P.copy(C);const E=o[L];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),y.crossVectors(P,E);const w=y.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,w)}for(let L=0,E=M.length;L<E;++L){const v=M[L],w=v.start,I=v.count;for(let O=w,W=w+I;O<W;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new q,s=new q,a=new q,o=new q,l=new q,c=new q,f=new q,u=new q;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*f;for(let h=0;h<f;h++)d[g++]=c[m++]}return new cn(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){const d=c[f],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],u=s[c];for(let d=0,m=u.length;d<m;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $l=new _t,Qn=new Td,qr=new $o,Zl=new q,Yr=new q,$r=new q,Zr=new q,na=new q,Kr=new q,Kl=new q,jr=new q;class gt extends zt{constructor(e=new hn,t=new Ef){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Kr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=o[l],u=s[l];f!==0&&(na.fromBufferAttribute(u,e),a?Kr.addScaledVector(na,f):Kr.addScaledVector(na.sub(t),f))}t.add(Kr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),!(qr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(qr,Zl)===null||Qn.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&($l.copy(s).invert(),Qn.copy(e.ray).applyMatrix4($l),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,C=b;y<C;y+=3){const P=o.getX(y),A=o.getX(y+1),L=o.getX(y+2);r=Qr(this,h,e,i,c,f,u,P,A,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const M=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);r=Qr(this,a,e,i,c,f,u,M,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,C=b;y<C;y+=3){const P=y,A=y+1,L=y+2;r=Qr(this,h,e,i,c,f,u,P,A,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const M=p,b=p+1,y=p+2;r=Qr(this,a,e,i,c,f,u,M,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Nd(n,e,t,i,r,s,a,o){let l;if(e.side===Nt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Yn,o),l===null)return null;jr.copy(o),jr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(jr);return c<t.near||c>t.far?null:{distance:c,point:jr.clone(),object:n}}function Qr(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Yr),n.getVertexPosition(l,$r),n.getVertexPosition(c,Zr);const f=Nd(n,e,t,i,Yr,$r,Zr,Kl);if(f){const u=new q;jt.getBarycoord(Kl,Yr,$r,Zr,u),r&&(f.uv=jt.getInterpolatedAttribute(r,o,l,c,u,new tt)),s&&(f.uv1=jt.getInterpolatedAttribute(s,o,l,c,u,new tt)),a&&(f.normal=jt.getInterpolatedAttribute(a,o,l,c,u,new q),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new q,materialIndex:0};jt.getNormal(Yr,$r,Zr,d.normal),f.face=d,f.barycoord=u}return f}class Dr extends hn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],u=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(u,2));function g(_,p,h,M,b,y,C,P,A,L,E){const v=y/A,w=C/L,I=y/2,O=C/2,W=P/2,U=A+1,D=L+1;let G=0,X=0;const J=new q;for(let V=0;V<D;V++){const ne=V*w-O;for(let ce=0;ce<U;ce++){const j=ce*v-I;J[_]=j*M,J[p]=ne*b,J[h]=W,c.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[h]=P>0?1:-1,f.push(J.x,J.y,J.z),u.push(ce/A),u.push(1-V/L),G+=1}}for(let V=0;V<L;V++)for(let ne=0;ne<A;ne++){const ce=d+ne+U*V,j=d+ne+U*(V+1),Oe=d+(ne+1)+U*(V+1),Pe=d+(ne+1)+U*V;l.push(ce,j,Pe),l.push(j,Oe,Pe),X+=6}o.addGroup(m,X,E),m+=X,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $i(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Dt(n){const e={};for(let t=0;t<n.length;t++){const i=$i(n[t]);for(const r in i)e[r]=i[r]}return e}function Fd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Af(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Od={clone:$i,merge:Dt};var kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ct extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Rf extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new q,jl=new tt,Ql=new tt;class Kt extends Rf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,jl,Ql),t.subVectors(Ql,jl)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ci=-90,Pi=1;class zd extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kt(Ci,Pi,e,t);r.layers=this.layers,this.add(r);const s=new Kt(Ci,Pi,e,t);s.layers=this.layers,this.add(s);const a=new Kt(Ci,Pi,e,t);a.layers=this.layers,this.add(a);const o=new Kt(Ci,Pi,e,t);o.layers=this.layers,this.add(o);const l=new Kt(Ci,Pi,e,t);l.layers=this.layers,this.add(l);const c=new Kt(Ci,Pi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===on)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(u,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Cf extends At{constructor(e=[],t=Xi,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hd extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Dr(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:$i(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Xn});s.uniforms.tEquirect.value=t;const a=new gt(r,s),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=an),new zd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Wn extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vd={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Pf extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ra=new q,Gd=new q,Wd=new $e;class ri{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ra.subVectors(i,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ra),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wd.getNormalMatrix(e),r=this.coplanarPoint(ra).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new $o,Xd=new tt(.5,.5),Jr=new q;class Lf{constructor(e=new ri,t=new ri,i=new ri,r=new ri,s=new ri,a=new ri){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=on,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],d=s[6],m=s[7],g=s[8],_=s[9],p=s[10],h=s[11],M=s[12],b=s[13],y=s[14],C=s[15];if(r[0].setComponents(c-a,m-f,h-g,C-M).normalize(),r[1].setComponents(c+a,m+f,h+g,C+M).normalize(),r[2].setComponents(c+o,m+u,h+_,C+b).normalize(),r[3].setComponents(c-o,m-u,h-_,C-b).normalize(),i)r[4].setComponents(l,d,p,y).normalize(),r[5].setComponents(c-l,m-d,h-p,C-y).normalize();else if(r[4].setComponents(c-l,m-d,h-p,C-y).normalize(),t===on)r[5].setComponents(c+l,m+d,h+p,C+y).normalize();else if(t===vs)r[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);const t=Xd.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Jr.x=r.normal.x>0?e.max.x:e.min.x,Jr.y=r.normal.y>0?e.max.y:e.min.y,Jr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qd extends At{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Df extends At{constructor(e,t,i=mi,r,s,a,o=tn,l=tn,c,f=Mr,u=1){if(f!==Mr&&f!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class If extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gi extends hn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,u=e/o,d=t/l,m=[],g=[],_=[],p=[];for(let h=0;h<f;h++){const M=h*d-a;for(let b=0;b<c;b++){const y=b*u-s;g.push(y,-M,0),_.push(0,0,1),p.push(b/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<o;M++){const b=M+c*h,y=M+c*(h+1),C=M+1+c*(h+1),P=M+1+c*h;m.push(b,y,P),m.push(y,C,P)}this.setIndex(m),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yd extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $d extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Zd{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){const m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Kd=new Zd;class Zo{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li=new WeakMap;class jd extends Zo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Li.get(a);u===void 0&&(u=[],Li.set(a,u)),u.push({onLoad:t,onError:r})}return a}const o=br("img");function l(){f(),t&&t(this);const u=Li.get(this)||[];for(let d=0;d<u.length;d++){const m=u[d];m.onLoad&&m.onLoad(this)}Li.delete(this),s.manager.itemEnd(e)}function c(u){f(),r&&r(u),sa.remove(`image:${e}`);const d=Li.get(this)||[];for(let m=0;m<d.length;m++){const g=d[m];g.onError&&g.onError(u)}Li.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sa.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Qd extends Zo{constructor(e){super(e)}load(e,t,i,r){const s=new At,a=new jd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Rs extends Rf{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jd extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Jl(n,e,t,i){const r=ep(i);switch(t){case gf:return n*e;case Vo:return n*e/r.components*r.byteLength;case Go:return n*e/r.components*r.byteLength;case vf:return n*e*2/r.components*r.byteLength;case Wo:return n*e*2/r.components*r.byteLength;case _f:return n*e*3/r.components*r.byteLength;case en:return n*e*4/r.components*r.byteLength;case Xo:return n*e*4/r.components*r.byteLength;case ls:case cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fs:case us:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Va:case Wa:return Math.max(n,16)*Math.max(e,8)/4;case Ha:case Ga:return Math.max(n,8)*Math.max(e,8)/2;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case to:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lo:case co:case fo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uo:case ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case po:case mo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ep(n){switch(n){case An:case hf:return{byteLength:1,components:1};case vr:case df:case Pr:return{byteLength:2,components:1};case zo:case Ho:return{byteLength:2,components:4};case mi:case Bo:case En:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);function Uf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function tp(n){const e=new WeakMap;function t(o,l){const c=o.array,f=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,f);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){const g=u[d],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){const _=u[m];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ap=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,em=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Km=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Mg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:rp,alphamap_pars_fragment:sp,alphatest_fragment:ap,alphatest_pars_fragment:op,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:fp,batching_vertex:up,begin_vertex:hp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:Mp,color_fragment:yp,color_pars_fragment:Sp,color_pars_vertex:bp,color_vertex:Ep,common:Tp,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Ip,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:kp,fog_vertex:Bp,fog_pars_vertex:zp,fog_fragment:Hp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:Jp,lights_physical_pars_fragment:em,lights_fragment_begin:tm,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:fm,map_particle_pars_fragment:um,metalnessmap_fragment:hm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:_m,morphtarget_vertex:vm,normal_fragment_begin:xm,normal_fragment_maps:Mm,normal_pars_fragment:ym,normal_pars_vertex:Sm,normal_vertex:bm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:km,shadowmap_vertex:Bm,shadowmask_pars_fragment:zm,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:$m,transmission_fragment:Zm,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:Jm,worldpos_vertex:eg,background_vert:tg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:rg,cube_vert:sg,cube_frag:ag,depth_vert:og,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:fg,equirect_vert:ug,equirect_frag:hg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:_g,meshlambert_frag:vg,meshmatcap_vert:xg,meshmatcap_frag:Mg,meshnormal_vert:yg,meshnormal_frag:Sg,meshphong_vert:bg,meshphong_frag:Eg,meshphysical_vert:Tg,meshphysical_frag:wg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ig,sprite_frag:Ug},Ee={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},sn={basic:{uniforms:Dt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Dt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Dt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Dt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Dt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Dt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Dt([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Dt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Dt([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Dt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Dt([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Dt([Ee.common,Ee.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Dt([Ee.lights,Ee.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};sn.physical={uniforms:Dt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const es={r:0,b:0,g:0},ei=new Cn,Ng=new _t;function Fg(n,e,t,i,r,s,a){const o=new lt(0);let l=s===!0?0:1,c,f,u=null,d=0,m=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const C=g(b);C===null?h(o,l):C&&C.isColor&&(h(C,1),y=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,y){const C=g(y);C&&(C.isCubeTexture||C.mapping===ws)?(f===void 0&&(f=new gt(new Dr(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:$i(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),ei.copy(y.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),f.material.uniforms.envMap.value=C,f.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(ei)),f.material.toneMapped=it.getTransfer(C.colorSpace)!==ot,(u!==C||d!==C.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,u=C,d=C.version,m=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new gt(new gi(2,2),new Ct({name:"BackgroundMaterial",uniforms:$i(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=it.getTransfer(C.colorSpace)!==ot,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(es,Af(n)),i.buffers.color.setClear(es.r,es.g,es.b,y,a)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(o,l)},render:_,addToRenderList:p,dispose:M}}function Og(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(v,w,I,O,W){let U=!1;const D=u(O,I,w);s!==D&&(s=D,c(s.object)),U=m(v,O,I,W),U&&g(v,O,I,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(v,w,I,O),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function f(v){return n.deleteVertexArray(v)}function u(v,w,I){const O=I.wireframe===!0;let W=i[v.id];W===void 0&&(W={},i[v.id]=W);let U=W[w.id];U===void 0&&(U={},W[w.id]=U);let D=U[O];return D===void 0&&(D=d(l()),U[O]=D),D}function d(v){const w=[],I=[],O=[];for(let W=0;W<t;W++)w[W]=0,I[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:O,object:v,attributes:{},index:null}}function m(v,w,I,O){const W=s.attributes,U=w.attributes;let D=0;const G=I.getAttributes();for(const X in G)if(G[X].location>=0){const V=W[X];let ne=U[X];if(ne===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),V===void 0||V.attribute!==ne||ne&&V.data!==ne.data)return!0;D++}return s.attributesNum!==D||s.index!==O}function g(v,w,I,O){const W={},U=w.attributes;let D=0;const G=I.getAttributes();for(const X in G)if(G[X].location>=0){let V=U[X];V===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(V=v.instanceColor));const ne={};ne.attribute=V,V&&V.data&&(ne.data=V.data),W[X]=ne,D++}s.attributes=W,s.attributesNum=D,s.index=O}function _(){const v=s.newAttributes;for(let w=0,I=v.length;w<I;w++)v[w]=0}function p(v){h(v,0)}function h(v,w){const I=s.newAttributes,O=s.enabledAttributes,W=s.attributeDivisors;I[v]=1,O[v]===0&&(n.enableVertexAttribArray(v),O[v]=1),W[v]!==w&&(n.vertexAttribDivisor(v,w),W[v]=w)}function M(){const v=s.newAttributes,w=s.enabledAttributes;for(let I=0,O=w.length;I<O;I++)w[I]!==v[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function b(v,w,I,O,W,U,D){D===!0?n.vertexAttribIPointer(v,w,I,W,U):n.vertexAttribPointer(v,w,I,O,W,U)}function y(v,w,I,O){_();const W=O.attributes,U=I.getAttributes(),D=w.defaultAttributeValues;for(const G in U){const X=U[G];if(X.location>=0){let J=W[G];if(J===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){const V=J.normalized,ne=J.itemSize,ce=e.get(J);if(ce===void 0)continue;const j=ce.buffer,Oe=ce.type,Pe=ce.bytesPerElement,$=Oe===n.INT||Oe===n.UNSIGNED_INT||J.gpuType===Bo;if(J.isInterleavedBufferAttribute){const te=J.data,ge=te.stride,Se=J.offset;if(te.isInstancedInterleavedBuffer){for(let be=0;be<X.locationSize;be++)h(X.location+be,te.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<X.locationSize;be++)p(X.location+be);n.bindBuffer(n.ARRAY_BUFFER,j);for(let be=0;be<X.locationSize;be++)b(X.location+be,ne/X.locationSize,Oe,V,ge*Pe,(Se+ne/X.locationSize*be)*Pe,$)}else{if(J.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)h(X.location+te,J.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let te=0;te<X.locationSize;te++)p(X.location+te);n.bindBuffer(n.ARRAY_BUFFER,j);for(let te=0;te<X.locationSize;te++)b(X.location+te,ne/X.locationSize,Oe,V,ne*Pe,ne/X.locationSize*te*Pe,$)}}else if(D!==void 0){const V=D[G];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(X.location,V);break;case 3:n.vertexAttrib3fv(X.location,V);break;case 4:n.vertexAttrib4fv(X.location,V);break;default:n.vertexAttrib1fv(X.location,V)}}}}M()}function C(){L();for(const v in i){const w=i[v];for(const I in w){const O=w[I];for(const W in O)f(O[W].object),delete O[W];delete w[I]}delete i[v]}}function P(v){if(i[v.id]===void 0)return;const w=i[v.id];for(const I in w){const O=w[I];for(const W in O)f(O[W].object),delete O[W];delete w[I]}delete i[v.id]}function A(v){for(const w in i){const I=i[w];if(I[v.id]===void 0)continue;const O=I[v.id];for(const W in O)f(O[W].object),delete O[W];delete I[v.id]}}function L(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function kg(n,e,t){let i;function r(c){i=c}function s(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),t.update(f,i,u))}function o(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=f[g];t.update(m,i,1)}function l(c,f,u,d){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],f[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==en&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===Pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==An&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==En&&!L)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:P}}function zg(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ri,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||i!==0||r;return r=d,i=u.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,m){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,h=n.get(u);if(!r||g===null||g.length===0||s&&!p)s?f(null):c();else{const M=s?0:i,b=M*4;let y=h.clippingState||null;l.value=y,y=f(g,d,b,m);for(let C=0;C!==b;++C)y[C]=t[C];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,m,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=m+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<h)&&(p=new Float32Array(h));for(let b=0,y=m;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Hg(n){let e=new WeakMap;function t(a,o){return o===Oa?a.mapping=Xi:o===ka&&(a.mapping=qi),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Oa||o===ka)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Hd(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Oi=4,ec=[.125,.215,.35,.446,.526,.582],oi=20,aa=new Rs,tc=new lt;let oa=null,la=0,ca=0,fa=!1;const si=(1+Math.sqrt(5))/2,Di=1/si,nc=[new q(-si,Di,0),new q(si,Di,0),new q(-Di,0,si),new q(Di,0,si),new q(0,si,-Di),new q(0,si,Di),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Vg=new q;class ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Vg}=s;oa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oa,la,ca),this._renderer.xr.enabled=fa,e.scissorTest=!1,ts(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:Pr,format:en,colorSpace:Yi,depthBuffer:!1},r=rc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(s)),this._blurMaterial=Wg(s,e,t)}return r}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,aa)}_sceneToCubeUV(e,t,i,r,s){const l=new Kt(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(tc),u.toneMapping=qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new Ef({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),p=new gt(new Dr,_);let h=!1;const M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,h=!0):(_.color.copy(tc),h=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[b],s.y,s.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[b]));const C=this._cubeSize;ts(r,y*C,b>2?C:0,C,C),u.setRenderTarget(r),h&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Xi||e.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ts(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,aa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=nc[(r-s-1)%nc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new gt(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*oi-1),_=s/g,p=isFinite(s)?1+Math.floor(f*_):oi;p>oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oi}`);const h=[];let M=0;for(let A=0;A<oi;++A){const L=A/_,E=Math.exp(-L*L/2);h.push(E),A===0?M+=E:A<p&&(M+=2*E)}for(let A=0;A<h.length;A++)h[A]=h[A]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const y=this._sizeLods[r],C=3*y*(r>b-Oi?r-b+Oi:0),P=4*(this._cubeSize-y);ts(t,C,P,3*y,2*y),l.setRenderTarget(t),l.render(u,aa)}}function Gg(n){const e=[],t=[],i=[];let r=n;const s=n-Oi+1+ec.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Oi?l=ec[a-n+Oi-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],m=6,g=6,_=3,p=2,h=1,M=new Float32Array(_*g*m),b=new Float32Array(p*g*m),y=new Float32Array(h*g*m);for(let P=0;P<m;P++){const A=P%3*2/3-1,L=P>2?0:-1,E=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];M.set(E,_*g*P),b.set(d,p*g*P);const v=[P,P,P,P,P,P];y.set(v,h*g*P)}const C=new hn;C.setAttribute("position",new cn(M,_)),C.setAttribute("uv",new cn(b,p)),C.setAttribute("faceIndex",new cn(y,h)),e.push(C),r>Oi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function rc(n,e,t){const i=new Rn(n,e,t);return i.texture.mapping=ws,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ts(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Wg(n,e,t){const i=new Float32Array(oi),r=new q(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function sc(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ac(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ko(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Oa||l===ka,f=l===Xi||l===qi;if(c||f){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ic(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||f&&m&&r(m)?(t===null&&(t=new ic(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function qg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Er("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Yg(n,e,t,i){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)e.update(d[m],n.ARRAY_BUFFER)}function c(u){const d=[],m=u.index,g=u.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let b=0,y=M.length;b<y;b+=3){const C=M[b+0],P=M[b+1],A=M[b+2];d.push(C,P,P,A,A,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){const C=b+0,P=b+1,A=b+2;d.push(C,P,P,A,A,C)}}else return;const p=new(Mf(d)?wf:Tf)(d,1);p.version=_;const h=s.get(u);h&&e.remove(h),s.set(u,p)}function f(u){const d=s.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function $g(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){n.drawElements(i,m,s,d*a),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*a,g),t.update(m,i,g))}function f(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function u(d,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)c(d[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,_,0,g);let h=0;for(let M=0;M<g;M++)h+=m[M]*_[M];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Zg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Kg(n,e,t){const i=new WeakMap,r=new mt;function s(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let v=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var m=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),p===!0&&(y=3);let C=o.attributes.position.count*y,P=1;C>e.maxTextureSize&&(P=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const A=new Float32Array(C*P*4*u),L=new yf(A,C,P,u);L.type=En,L.needsUpdate=!0;const E=y*4;for(let w=0;w<u;w++){const I=h[w],O=M[w],W=b[w],U=C*P*4*w;for(let D=0;D<I.count;D++){const G=D*E;g===!0&&(r.fromBufferAttribute(I,D),A[U+G+0]=r.x,A[U+G+1]=r.y,A[U+G+2]=r.z,A[U+G+3]=0),_===!0&&(r.fromBufferAttribute(O,D),A[U+G+4]=r.x,A[U+G+5]=r.y,A[U+G+6]=r.z,A[U+G+7]=0),p===!0&&(r.fromBufferAttribute(W,D),A[U+G+8]=r.x,A[U+G+9]=r.y,A[U+G+10]=r.z,A[U+G+11]=W.itemSize===4?r.w:1)}}d={count:u,texture:L,size:new tt(C,P)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function jg(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Nf=new At,oc=new Df(1,1),Ff=new yf,Of=new bd,kf=new Cf,lc=[],cc=[],fc=new Float32Array(16),uc=new Float32Array(9),hc=new Float32Array(4);function rr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=lc[r];if(s===void 0&&(s=new Float32Array(r),lc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cs(n,e){let t=cc[e];t===void 0&&(t=new Int32Array(e),cc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function e0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function t0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function n0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(yt(t,i))return;hc.set(i),n.uniformMatrix2fv(this.addr,!1,hc),St(t,i)}}function i0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(yt(t,i))return;uc.set(i),n.uniformMatrix3fv(this.addr,!1,uc),St(t,i)}}function r0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(yt(t,i))return;fc.set(i),n.uniformMatrix4fv(this.addr,!1,fc),St(t,i)}}function s0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function a0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function o0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function l0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function c0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function f0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function u0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function h0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function d0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(oc.compareFunction=xf,s=oc):s=Nf,t.setTexture2D(e||s,r)}function p0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Of,r)}function m0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||kf,r)}function g0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ff,r)}function _0(n){switch(n){case 5126:return Qg;case 35664:return Jg;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return i0;case 35676:return r0;case 5124:case 35670:return s0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return f0;case 36295:return u0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}function v0(n,e){n.uniform1fv(this.addr,e)}function x0(n,e){const t=rr(e,this.size,2);n.uniform2fv(this.addr,t)}function M0(n,e){const t=rr(e,this.size,3);n.uniform3fv(this.addr,t)}function y0(n,e){const t=rr(e,this.size,4);n.uniform4fv(this.addr,t)}function S0(n,e){const t=rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function b0(n,e){const t=rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function E0(n,e){const t=rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function T0(n,e){n.uniform1iv(this.addr,e)}function w0(n,e){n.uniform2iv(this.addr,e)}function A0(n,e){n.uniform3iv(this.addr,e)}function R0(n,e){n.uniform4iv(this.addr,e)}function C0(n,e){n.uniform1uiv(this.addr,e)}function P0(n,e){n.uniform2uiv(this.addr,e)}function L0(n,e){n.uniform3uiv(this.addr,e)}function D0(n,e){n.uniform4uiv(this.addr,e)}function I0(n,e,t){const i=this.cache,r=e.length,s=Cs(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Nf,s[a])}function U0(n,e,t){const i=this.cache,r=e.length,s=Cs(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Of,s[a])}function N0(n,e,t){const i=this.cache,r=e.length,s=Cs(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||kf,s[a])}function F0(n,e,t){const i=this.cache,r=e.length,s=Cs(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ff,s[a])}function O0(n){switch(n){case 5126:return v0;case 35664:return x0;case 35665:return M0;case 35666:return y0;case 35674:return S0;case 35675:return b0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return w0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}class k0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_0(t.type)}}class B0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O0(t.type)}}class z0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function dc(n,e){n.seq.push(e),n.map[e.id]=e}function H0(n,e,t){const i=n.name,r=i.length;for(ua.lastIndex=0;;){const s=ua.exec(i),a=ua.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){dc(t,c===void 0?new k0(o,n,e):new B0(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new z0(o),dc(t,u)),t=u}}}class hs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);H0(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function pc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const V0=37297;let G0=0;function W0(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const mc=new $e;function X0(n){it._getMatrix(mc,it.workingColorSpace,n);const e=`mat3( ${mc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case _s:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+W0(n.getShaderSource(e),o)}else return s}function q0(n,e){const t=X0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y0(n,e){let t;switch(e){case Nh:t="Linear";break;case Fh:t="Reinhard";break;case Oh:t="Cineon";break;case kh:t="ACESFilmic";break;case zh:t="AgX";break;case Hh:t="Neutral";break;case Bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ns=new q;function $0(){it.getLuminanceCoefficients(ns);const n=ns.x.toFixed(4),e=ns.y.toFixed(4),t=ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function K0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function j0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ur(n){return n!==""}function _c(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _o(n){return n.replace(Q0,e_)}const J0=new Map;function e_(n,e){let t=Ke[e];if(t===void 0){const i=J0.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _o(t)}const t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(n){return n.replace(t_,n_)}function n_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mn&&(e="SHADOWMAP_TYPE_VSM"),e}function r_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case ws:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qi&&(e="ENVMAP_MODE_REFRACTION"),e}function a_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ff:e="ENVMAP_BLENDING_MULTIPLY";break;case Ih:e="ENVMAP_BLENDING_MIX";break;case Uh:e="ENVMAP_BLENDING_ADD";break}return e}function o_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function l_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=i_(t),c=r_(t),f=s_(t),u=a_(t),d=o_(t),m=Z0(t),g=K0(s),_=r.createProgram();let p,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ur).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ur).join(`
`),h.length>0&&(h+=`
`)):(p=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),h=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==qn?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),$0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),a=_o(a),a=_c(a,t),a=vc(a,t),o=_o(o),o=_c(o,t),o=vc(o,t),a=xc(a),o=xc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=M+p+a,y=M+h+o,C=pc(r,r.VERTEX_SHADER,b),P=pc(r,r.FRAGMENT_SHADER,y);r.attachShader(_,C),r.attachShader(_,P),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(w){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",O=r.getShaderInfoLog(C)||"",W=r.getShaderInfoLog(P)||"",U=I.trim(),D=O.trim(),G=W.trim();let X=!0,J=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,C,P);else{const V=gc(r,C,"vertex"),ne=gc(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+V+`
`+ne)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||G==="")&&(J=!1);J&&(w.diagnostics={runnable:X,programLog:U,vertexShader:{log:D,prefix:p},fragmentShader:{log:G,prefix:h}})}r.deleteShader(C),r.deleteShader(P),L=new hs(r,_),E=j0(r,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,V0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=P,this}let c_=0;class f_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new u_(e),t.set(e,i)),i}}class u_{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}}function h_(n,e,t,i,r,s,a){const o=new Sf,l=new f_,c=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,v,w,I,O){const W=I.fog,U=O.geometry,D=E.isMeshStandardMaterial?I.environment:null,G=(E.isMeshStandardMaterial?t:e).get(E.envMap||D),X=G&&G.mapping===ws?G.image.height:null,J=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ne=V!==void 0?V.length:0;let ce=0;U.morphAttributes.position!==void 0&&(ce=1),U.morphAttributes.normal!==void 0&&(ce=2),U.morphAttributes.color!==void 0&&(ce=3);let j,Oe,Pe,$;if(J){const st=sn[J];j=st.vertexShader,Oe=st.fragmentShader}else j=E.vertexShader,Oe=E.fragmentShader,l.update(E),Pe=l.getVertexShaderID(E),$=l.getFragmentShaderID(E);const te=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Se=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,ie=!!E.map,ze=!!E.matcap,S=!!G,_e=!!E.aoMap,oe=!!E.lightMap,le=!!E.bumpMap,ee=!!E.normalMap,Ne=!!E.displacementMap,H=!!E.emissiveMap,ye=!!E.metalnessMap,Ie=!!E.roughnessMap,Ze=E.anisotropy>0,R=E.clearcoat>0,x=E.dispersion>0,z=E.iridescence>0,K=E.sheen>0,se=E.transmission>0,Q=Ze&&!!E.anisotropyMap,xe=R&&!!E.clearcoatMap,he=R&&!!E.clearcoatNormalMap,Re=R&&!!E.clearcoatRoughnessMap,Le=z&&!!E.iridescenceMap,re=z&&!!E.iridescenceThicknessMap,pe=K&&!!E.sheenColorMap,Fe=K&&!!E.sheenRoughnessMap,Me=!!E.specularMap,me=!!E.specularColorMap,Be=!!E.specularIntensityMap,N=se&&!!E.transmissionMap,de=se&&!!E.thicknessMap,ve=!!E.gradientMap,Ce=!!E.alphaMap,fe=E.alphaTest>0,ae=!!E.alphaHash,Ue=!!E.extensions;let qe=qn;E.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(qe=n.toneMapping);const ft={shaderID:J,shaderType:E.type,shaderName:E.name,vertexShader:j,fragmentShader:Oe,defines:E.defines,customVertexShaderID:Pe,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:Se,instancingColor:Se&&O.instanceColor!==null,instancingMorph:Se&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Yi,alphaToCoverage:!!E.alphaToCoverage,map:ie,matcap:ze,envMap:S,envMapMode:S&&G.mapping,envMapCubeUVHeight:X,aoMap:_e,lightMap:oe,bumpMap:le,normalMap:ee,displacementMap:d&&Ne,emissiveMap:H,normalMapObjectSpace:ee&&E.normalMapType===qh,normalMapTangentSpace:ee&&E.normalMapType===Xh,metalnessMap:ye,roughnessMap:Ie,anisotropy:Ze,anisotropyMap:Q,clearcoat:R,clearcoatMap:xe,clearcoatNormalMap:he,clearcoatRoughnessMap:Re,dispersion:x,iridescence:z,iridescenceMap:Le,iridescenceThicknessMap:re,sheen:K,sheenColorMap:pe,sheenRoughnessMap:Fe,specularMap:Me,specularColorMap:me,specularIntensityMap:Be,transmission:se,transmissionMap:N,thicknessMap:de,gradientMap:ve,opaque:E.transparent===!1&&E.blending===zi&&E.alphaToCoverage===!1,alphaMap:Ce,alphaTest:fe,alphaHash:ae,combine:E.combine,mapUv:ie&&_(E.map.channel),aoMapUv:_e&&_(E.aoMap.channel),lightMapUv:oe&&_(E.lightMap.channel),bumpMapUv:le&&_(E.bumpMap.channel),normalMapUv:ee&&_(E.normalMap.channel),displacementMapUv:Ne&&_(E.displacementMap.channel),emissiveMapUv:H&&_(E.emissiveMap.channel),metalnessMapUv:ye&&_(E.metalnessMap.channel),roughnessMapUv:Ie&&_(E.roughnessMap.channel),anisotropyMapUv:Q&&_(E.anisotropyMap.channel),clearcoatMapUv:xe&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(E.sheenRoughnessMap.channel),specularMapUv:Me&&_(E.specularMap.channel),specularColorMapUv:me&&_(E.specularColorMap.channel),specularIntensityMapUv:Be&&_(E.specularIntensityMap.channel),transmissionMapUv:N&&_(E.transmissionMap.channel),thicknessMapUv:de&&_(E.thicknessMap.channel),alphaMapUv:Ce&&_(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ee||Ze),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(ie||Ce),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:O.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ce,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:ie&&E.map.isVideoTexture===!0&&it.getTransfer(E.map.colorSpace)===ot,decodeVideoTextureEmissive:H&&E.emissiveMap.isVideoTexture===!0&&it.getTransfer(E.emissiveMap.colorSpace)===ot,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===It,flipSided:E.side===Nt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ue&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&E.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function h(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)v.push(w),v.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(M(v,E),b(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function M(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function b(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const v=g[E.type];let w;if(v){const I=sn[v];w=Od.clone(I.uniforms)}else w=E.uniforms;return w}function C(E,v){let w;for(let I=0,O=f.length;I<O;I++){const W=f[I];if(W.cacheKey===v){w=W,++w.usedTimes;break}}return w===void 0&&(w=new l_(n,v,E,s),f.push(w)),w}function P(E){if(--E.usedTimes===0){const v=f.indexOf(E);f[v]=f[f.length-1],f.pop(),E.destroy()}}function A(E){l.remove(E)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:y,acquireProgram:C,releaseProgram:P,releaseShaderCache:A,programs:f,dispose:L}}function d_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function p_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,m,g,_,p){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=_,h.group=p),e++,h}function o(u,d,m,g,_,p){const h=a(u,d,m,g,_,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(u,d,m,g,_,p){const h=a(u,d,m,g,_,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(u,d){t.length>1&&t.sort(u||p_),i.length>1&&i.sort(d||yc),r.length>1&&r.sort(d||yc)}function f(){for(let u=e,d=n.length;u<d;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function m_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Sc,n.set(i,[a])):r>=s.length?(a=new Sc,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function g_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new lt};break;case"SpotLight":t={position:new q,direction:new q,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function __(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let v_=0;function x_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M_(n){const e=new g_,t=__(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const r=new q,s=new _t,a=new _t;function o(c){let f=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,M=0,b=0,y=0,C=0,P=0,A=0;c.sort(x_);for(let E=0,v=c.length;E<v;E++){const w=c[E],I=w.color,O=w.intensity,W=w.distance,U=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=I.r*O,u+=I.g*O,d+=I.b*O;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],O);A++}else if(w.isDirectionalLight){const D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const G=w.shadow,X=t.get(w);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=w.shadow.matrix,M++}i.directional[m]=D,m++}else if(w.isSpotLight){const D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(I).multiplyScalar(O),D.distance=W,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[_]=D;const G=w.shadow;if(w.map&&(i.spotLightMap[C]=w.map,C++,G.updateMatrices(w),w.castShadow&&P++),i.spotLightMatrix[_]=G.matrix,w.castShadow){const X=t.get(w);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=U,y++}_++}else if(w.isRectAreaLight){const D=e.get(w);D.color.copy(I).multiplyScalar(O),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=D,p++}else if(w.isPointLight){const D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){const G=w.shadow,X=t.get(w);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=w.shadow.matrix,b++}i.point[g]=D,g++}else if(w.isHemisphereLight){const D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(O),D.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[h]=D,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==p||L.hemiLength!==h||L.numDirectionalShadows!==M||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==C||L.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+C-P,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=p,L.hemiLength=h,L.numDirectionalShadows=M,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=C,L.numLightProbes=A,i.version=v_++)}function l(c,f){let u=0,d=0,m=0,g=0,_=0;const p=f.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){const b=c[h];if(b.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),u++}else if(b.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),a.identity(),s.copy(b.matrixWorld),s.premultiply(p),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function bc(n){const e=new M_(n),t=[],i=[];function r(f){c.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function y_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new bc(n),e.set(r,[o])):s>=a.length?(o=new bc(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E_(n,e,t){let i=new Lf;const r=new tt,s=new tt,a=new mt,o=new Yd({depthPacking:Wh}),l=new $d,c={},f=t.maxTextureSize,u={[Yn]:Nt,[Nt]:Yn,[It]:It},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:S_,fragmentShader:b_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new gt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let h=this.type;this.render=function(P,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Xn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=h!==Mn&&this.type===Mn,W=h===Mn&&this.type!==Mn;for(let U=0,D=P.length;U<D;U++){const G=P[U],X=G.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const J=X.getFrameExtents();if(r.multiply(J),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/J.x),r.x=s.x*J.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/J.y),r.y=s.y*J.y,X.mapSize.y=s.y)),X.map===null||O===!0||W===!0){const ne=this.type!==Mn?{minFilter:tn,magFilter:tn}:{};X.map!==null&&X.map.dispose(),X.map=new Rn(r.x,r.y,ne),X.map.texture.name=G.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const V=X.getViewportCount();for(let ne=0;ne<V;ne++){const ce=X.getViewport(ne);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),I.viewport(a),X.updateMatrices(G,ne),i=X.getFrustum(),y(A,L,X.camera,G,this.type)}X.isPointLightShadow!==!0&&this.type===Mn&&M(X,L),X.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(E,v,w)};function M(P,A){const L=e.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Rn(r.x,r.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(A,null,L,d,_,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(A,null,L,m,_,null)}function b(P,A,L,E){let v=null;const w=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(w!==void 0)v=w;else if(v=L.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=v.uuid,O=A.uuid;let W=c[I];W===void 0&&(W={},c[I]=W);let U=W[O];U===void 0&&(U=v.clone(),W[O]=U,A.addEventListener("dispose",C)),v=U}if(v.visible=A.visible,v.wireframe=A.wireframe,E===Mn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=n.properties.get(v);I.light=L}return v}function y(P,A,L,E,v){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===Mn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const O=e.update(P),W=P.material;if(Array.isArray(W)){const U=O.groups;for(let D=0,G=U.length;D<G;D++){const X=U[D],J=W[X.materialIndex];if(J&&J.visible){const V=b(P,J,E,v);P.onBeforeShadow(n,P,A,L,O,V,X),n.renderBufferDirect(L,null,O,V,P,X),P.onAfterShadow(n,P,A,L,O,V,X)}}}else if(W.visible){const U=b(P,W,E,v);P.onBeforeShadow(n,P,A,L,O,U,null),n.renderBufferDirect(L,null,O,U,P,null),P.onAfterShadow(n,P,A,L,O,U,null)}}const I=P.children;for(let O=0,W=I.length;O<W;O++)y(I[O],A,L,E,v)}function C(P){P.target.removeEventListener("dispose",C);for(const L in c){const E=c[L],v=P.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const T_={[Pa]:La,[Da]:Na,[Ia]:Fa,[Wi]:Ua,[La]:Pa,[Na]:Da,[Fa]:Ia,[Ua]:Wi};function w_(n,e){function t(){let N=!1;const de=new mt;let ve=null;const Ce=new mt(0,0,0,0);return{setMask:function(fe){ve!==fe&&!N&&(n.colorMask(fe,fe,fe,fe),ve=fe)},setLocked:function(fe){N=fe},setClear:function(fe,ae,Ue,qe,ft){ft===!0&&(fe*=qe,ae*=qe,Ue*=qe),de.set(fe,ae,Ue,qe),Ce.equals(de)===!1&&(n.clearColor(fe,ae,Ue,qe),Ce.copy(de))},reset:function(){N=!1,ve=null,Ce.set(-1,0,0,0)}}}function i(){let N=!1,de=!1,ve=null,Ce=null,fe=null;return{setReversed:function(ae){if(de!==ae){const Ue=e.get("EXT_clip_control");ae?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),de=ae;const qe=fe;fe=null,this.setClear(qe)}},getReversed:function(){return de},setTest:function(ae){ae?te(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(ae){ve!==ae&&!N&&(n.depthMask(ae),ve=ae)},setFunc:function(ae){if(de&&(ae=T_[ae]),Ce!==ae){switch(ae){case Pa:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case Wi:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Na:n.depthFunc(n.GREATER);break;case Fa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ae}},setLocked:function(ae){N=ae},setClear:function(ae){fe!==ae&&(de&&(ae=1-ae),n.clearDepth(ae),fe=ae)},reset:function(){N=!1,ve=null,Ce=null,fe=null,de=!1}}}function r(){let N=!1,de=null,ve=null,Ce=null,fe=null,ae=null,Ue=null,qe=null,ft=null;return{setTest:function(st){N||(st?te(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(st){de!==st&&!N&&(n.stencilMask(st),de=st)},setFunc:function(st,dn,nn){(ve!==st||Ce!==dn||fe!==nn)&&(n.stencilFunc(st,dn,nn),ve=st,Ce=dn,fe=nn)},setOp:function(st,dn,nn){(ae!==st||Ue!==dn||qe!==nn)&&(n.stencilOp(st,dn,nn),ae=st,Ue=dn,qe=nn)},setLocked:function(st){N=st},setClear:function(st){ft!==st&&(n.clearStencil(st),ft=st)},reset:function(){N=!1,de=null,ve=null,Ce=null,fe=null,ae=null,Ue=null,qe=null,ft=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let f={},u={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,M=null,b=null,y=null,C=null,P=null,A=new lt(0,0,0),L=0,E=!1,v=null,w=null,I=null,O=null,W=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,G=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),D=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),D=G>=2);let J=null,V={};const ne=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),j=new mt().fromArray(ne),Oe=new mt().fromArray(ce);function Pe(N,de,ve,Ce){const fe=new Uint8Array(4),ae=n.createTexture();n.bindTexture(N,ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<ve;Ue++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(de+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ae}const $={};$[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(Wi),le(!1),ee(Cl),te(n.CULL_FACE),_e(Xn);function te(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function ge(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function Se(N,de){return u[N]!==de?(n.bindFramebuffer(N,de),u[N]=de,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=de),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=de),!0):!1}function be(N,de){let ve=m,Ce=!1;if(N){ve=d.get(de),ve===void 0&&(ve=[],d.set(de,ve));const fe=N.textures;if(ve.length!==fe.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ue=fe.length;ae<Ue;ae++)ve[ae]=n.COLOR_ATTACHMENT0+ae;ve.length=fe.length,Ce=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ve)}function ie(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const ze={[ai]:n.FUNC_ADD,[gh]:n.FUNC_SUBTRACT,[_h]:n.FUNC_REVERSE_SUBTRACT};ze[vh]=n.MIN,ze[xh]=n.MAX;const S={[Mh]:n.ZERO,[yh]:n.ONE,[Sh]:n.SRC_COLOR,[Ra]:n.SRC_ALPHA,[Rh]:n.SRC_ALPHA_SATURATE,[wh]:n.DST_COLOR,[Eh]:n.DST_ALPHA,[bh]:n.ONE_MINUS_SRC_COLOR,[Ca]:n.ONE_MINUS_SRC_ALPHA,[Ah]:n.ONE_MINUS_DST_COLOR,[Th]:n.ONE_MINUS_DST_ALPHA,[Ch]:n.CONSTANT_COLOR,[Ph]:n.ONE_MINUS_CONSTANT_COLOR,[Lh]:n.CONSTANT_ALPHA,[Dh]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(N,de,ve,Ce,fe,ae,Ue,qe,ft,st){if(N===Xn){_===!0&&(ge(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),N!==mh){if(N!==p||st!==E){if((h!==ai||y!==ai)&&(n.blendEquation(n.FUNC_ADD),h=ai,y=ai),st)switch(N){case zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Aa:n.blendFunc(n.ONE,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,b=null,C=null,P=null,A.set(0,0,0),L=0,p=N,E=st}return}fe=fe||de,ae=ae||ve,Ue=Ue||Ce,(de!==h||fe!==y)&&(n.blendEquationSeparate(ze[de],ze[fe]),h=de,y=fe),(ve!==M||Ce!==b||ae!==C||Ue!==P)&&(n.blendFuncSeparate(S[ve],S[Ce],S[ae],S[Ue]),M=ve,b=Ce,C=ae,P=Ue),(qe.equals(A)===!1||ft!==L)&&(n.blendColor(qe.r,qe.g,qe.b,ft),A.copy(qe),L=ft),p=N,E=!1}function oe(N,de){N.side===It?ge(n.CULL_FACE):te(n.CULL_FACE);let ve=N.side===Nt;de&&(ve=!ve),le(ve),N.blending===zi&&N.transparent===!1?_e(Xn):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ce=N.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),H(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function ee(N){N!==hh?(te(n.CULL_FACE),N!==w&&(N===Cl?n.cullFace(n.BACK):N===dh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),w=N}function Ne(N){N!==I&&(D&&n.lineWidth(N),I=N)}function H(N,de,ve){N?(te(n.POLYGON_OFFSET_FILL),(O!==de||W!==ve)&&(n.polygonOffset(de,ve),O=de,W=ve)):ge(n.POLYGON_OFFSET_FILL)}function ye(N){N?te(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function Ie(N){N===void 0&&(N=n.TEXTURE0+U-1),J!==N&&(n.activeTexture(N),J=N)}function Ze(N,de,ve){ve===void 0&&(J===null?ve=n.TEXTURE0+U-1:ve=J);let Ce=V[ve];Ce===void 0&&(Ce={type:void 0,texture:void 0},V[ve]=Ce),(Ce.type!==N||Ce.texture!==de)&&(J!==ve&&(n.activeTexture(ve),J=ve),n.bindTexture(N,de||$[N]),Ce.type=N,Ce.texture=de)}function R(){const N=V[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function Fe(N){Oe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Oe.copy(N))}function Me(N,de){let ve=c.get(de);ve===void 0&&(ve=new WeakMap,c.set(de,ve));let Ce=ve.get(N);Ce===void 0&&(Ce=n.getUniformBlockIndex(de,N.name),ve.set(N,Ce))}function me(N,de){const Ce=c.get(de).get(N);l.get(de)!==Ce&&(n.uniformBlockBinding(de,Ce,N.__bindingPointIndex),l.set(de,Ce))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},J=null,V={},u={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,M=null,b=null,y=null,C=null,P=null,A=new lt(0,0,0),L=0,E=!1,v=null,w=null,I=null,O=null,W=null,j.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:ge,bindFramebuffer:Se,drawBuffers:be,useProgram:ie,setBlending:_e,setMaterial:oe,setFlipSided:le,setCullFace:ee,setLineWidth:Ne,setPolygonOffset:H,setScissorTest:ye,activeTexture:Ie,bindTexture:Ze,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:z,texImage2D:Le,texImage3D:re,updateUBOMapping:Me,uniformBlockBinding:me,texStorage2D:he,texStorage3D:Re,texSubImage2D:K,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:xe,scissor:pe,viewport:Fe,reset:Be}}function A_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,f=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,x){return m?new OffscreenCanvas(R,x):br("canvas")}function _(R,x,z){let K=1;const se=Ze(R);if((se.width>z||se.height>z)&&(K=z/Math.max(se.width,se.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(K*se.width),xe=Math.floor(K*se.height);u===void 0&&(u=g(Q,xe));const he=x?g(Q,xe):u;return he.width=Q,he.height=xe,he.getContext("2d").drawImage(R,0,0,Q,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+xe+")."),he}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function p(R){return R.generateMipmaps}function h(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,x,z,K,se=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=x;if(x===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),x===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),x===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),x===n.RGBA){const xe=se?_s:it.getTransfer(K);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=xe===ot?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(R,x){let z;return R?x===null||x===mi||x===xr?z=n.DEPTH24_STENCIL8:x===En?z=n.DEPTH32F_STENCIL8:x===vr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mi||x===xr?z=n.DEPTH_COMPONENT24:x===En?z=n.DEPTH_COMPONENT32F:x===vr&&(z=n.DEPTH_COMPONENT16),z}function C(R,x){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==an?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function P(R){const x=R.target;x.removeEventListener("dispose",P),L(x),x.isVideoTexture&&f.delete(x)}function A(R){const x=R.target;x.removeEventListener("dispose",A),v(x)}function L(R){const x=i.get(R);if(x.__webglInit===void 0)return;const z=R.source,K=d.get(z);if(K){const se=K[x.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(R),Object.keys(K).length===0&&d.delete(z)}i.remove(R)}function E(R){const x=i.get(R);n.deleteTexture(x.__webglTexture);const z=R.source,K=d.get(z);delete K[x.__cacheKey],a.memory.textures--}function v(R){const x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let se=0;se<x.__webglFramebuffer[K].length;se++)n.deleteFramebuffer(x.__webglFramebuffer[K][se]);else n.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)n.deleteFramebuffer(x.__webglFramebuffer[K]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=R.textures;for(let K=0,se=z.length;K<se;K++){const Q=i.get(z[K]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(z[K])}i.remove(R)}let w=0;function I(){w=0}function O(){const R=w;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),w+=1,R}function W(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function U(R,x){const z=i.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,R,x);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function D(R,x){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){$(z,R,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function G(R,x){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){$(z,R,x);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function X(R,x){const z=i.get(R);if(R.version>0&&z.__version!==R.version){te(z,R,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}const J={[Ba]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},V={[tn]:n.NEAREST,[Vh]:n.NEAREST_MIPMAP_NEAREST,[Fr]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Fs]:n.LINEAR_MIPMAP_NEAREST,[Gn]:n.LINEAR_MIPMAP_LINEAR},ne={[Yh]:n.NEVER,[Jh]:n.ALWAYS,[$h]:n.LESS,[xf]:n.LEQUAL,[Zh]:n.EQUAL,[Qh]:n.GEQUAL,[Kh]:n.GREATER,[jh]:n.NOTEQUAL};function ce(R,x){if(x.type===En&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===an||x.magFilter===Fs||x.magFilter===Fr||x.magFilter===Gn||x.minFilter===an||x.minFilter===Fs||x.minFilter===Fr||x.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,J[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,J[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,J[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,V[x.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,V[x.minFilter]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ne[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===tn||x.minFilter!==Fr&&x.minFilter!==Gn||x.type===En&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function j(R,x){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",P));const K=x.source;let se=d.get(K);se===void 0&&(se={},d.set(K,se));const Q=W(x);if(Q!==R.__cacheKey){se[Q]===void 0&&(se[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),se[Q].usedTimes++;const xe=se[R.__cacheKey];xe!==void 0&&(se[R.__cacheKey].usedTimes--,xe.usedTimes===0&&E(x)),R.__cacheKey=Q,R.__webglTexture=se[Q].texture}return z}function Oe(R,x,z){return Math.floor(Math.floor(R/z)/x)}function Pe(R,x,z,K){const Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,z,K,x.data);else{Q.sort((re,pe)=>re.start-pe.start);let xe=0;for(let re=1;re<Q.length;re++){const pe=Q[xe],Fe=Q[re],Me=pe.start+pe.count,me=Oe(Fe.start,x.width,4),Be=Oe(pe.start,x.width,4);Fe.start<=Me+1&&me===Be&&Oe(Fe.start+Fe.count-1,x.width,4)===me?pe.count=Math.max(pe.count,Fe.start+Fe.count-pe.start):(++xe,Q[xe]=Fe)}Q.length=xe+1;const he=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let re=0,pe=Q.length;re<pe;re++){const Fe=Q[re],Me=Math.floor(Fe.start/4),me=Math.ceil(Fe.count/4),Be=Me%x.width,N=Math.floor(Me/x.width),de=me,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Be,N,de,ve,z,K,x.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function $(R,x,z){let K=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=n.TEXTURE_3D);const se=j(R,x),Q=x.source;t.bindTexture(K,R.__webglTexture,n.TEXTURE0+z);const xe=i.get(Q);if(Q.version!==xe.__version||se===!0){t.activeTexture(n.TEXTURE0+z);const he=it.getPrimaries(it.workingColorSpace),Re=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),Le=x.colorSpace===Hn||he===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let re=_(x.image,!1,r.maxTextureSize);re=Ie(x,re);const pe=s.convert(x.format,x.colorSpace),Fe=s.convert(x.type);let Me=b(x.internalFormat,pe,Fe,x.colorSpace,x.isVideoTexture);ce(K,x);let me;const Be=x.mipmaps,N=x.isVideoTexture!==!0,de=xe.__version===void 0||se===!0,ve=Q.dataReady,Ce=C(x,re);if(x.isDepthTexture)Me=y(x.format===yr,x.type),de&&(N?t.texStorage2D(n.TEXTURE_2D,1,Me,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Me,re.width,re.height,0,pe,Fe,null));else if(x.isDataTexture)if(Be.length>0){N&&de&&t.texStorage2D(n.TEXTURE_2D,Ce,Me,Be[0].width,Be[0].height);for(let fe=0,ae=Be.length;fe<ae;fe++)me=Be[fe],N?ve&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,me.width,me.height,pe,Fe,me.data):t.texImage2D(n.TEXTURE_2D,fe,Me,me.width,me.height,0,pe,Fe,me.data);x.generateMipmaps=!1}else N?(de&&t.texStorage2D(n.TEXTURE_2D,Ce,Me,re.width,re.height),ve&&Pe(x,re,pe,Fe)):t.texImage2D(n.TEXTURE_2D,0,Me,re.width,re.height,0,pe,Fe,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Me,Be[0].width,Be[0].height,re.depth);for(let fe=0,ae=Be.length;fe<ae;fe++)if(me=Be[fe],x.format!==en)if(pe!==null)if(N){if(ve)if(x.layerUpdates.size>0){const Ue=Jl(me.width,me.height,x.format,x.type);for(const qe of x.layerUpdates){const ft=me.data.subarray(qe*Ue/me.data.BYTES_PER_ELEMENT,(qe+1)*Ue/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,qe,me.width,me.height,1,pe,ft)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,me.width,me.height,re.depth,pe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Me,me.width,me.height,re.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,me.width,me.height,re.depth,pe,Fe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Me,me.width,me.height,re.depth,0,pe,Fe,me.data)}else{N&&de&&t.texStorage2D(n.TEXTURE_2D,Ce,Me,Be[0].width,Be[0].height);for(let fe=0,ae=Be.length;fe<ae;fe++)me=Be[fe],x.format!==en?pe!==null?N?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Me,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ve&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,me.width,me.height,pe,Fe,me.data):t.texImage2D(n.TEXTURE_2D,fe,Me,me.width,me.height,0,pe,Fe,me.data)}else if(x.isDataArrayTexture)if(N){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Me,re.width,re.height,re.depth),ve)if(x.layerUpdates.size>0){const fe=Jl(re.width,re.height,x.format,x.type);for(const ae of x.layerUpdates){const Ue=re.data.subarray(ae*fe/re.data.BYTES_PER_ELEMENT,(ae+1)*fe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,re.width,re.height,1,pe,Fe,Ue)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,Fe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,re.width,re.height,re.depth,0,pe,Fe,re.data);else if(x.isData3DTexture)N?(de&&t.texStorage3D(n.TEXTURE_3D,Ce,Me,re.width,re.height,re.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,Fe,re.data)):t.texImage3D(n.TEXTURE_3D,0,Me,re.width,re.height,re.depth,0,pe,Fe,re.data);else if(x.isFramebufferTexture){if(de)if(N)t.texStorage2D(n.TEXTURE_2D,Ce,Me,re.width,re.height);else{let fe=re.width,ae=re.height;for(let Ue=0;Ue<Ce;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Me,fe,ae,0,pe,Fe,null),fe>>=1,ae>>=1}}else if(Be.length>0){if(N&&de){const fe=Ze(Be[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Me,fe.width,fe.height)}for(let fe=0,ae=Be.length;fe<ae;fe++)me=Be[fe],N?ve&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,pe,Fe,me):t.texImage2D(n.TEXTURE_2D,fe,Me,pe,Fe,me);x.generateMipmaps=!1}else if(N){if(de){const fe=Ze(re);t.texStorage2D(n.TEXTURE_2D,Ce,Me,fe.width,fe.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Fe,re)}else t.texImage2D(n.TEXTURE_2D,0,Me,pe,Fe,re);p(x)&&h(K),xe.__version=Q.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function te(R,x,z){if(x.image.length!==6)return;const K=j(R,x),se=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const Q=i.get(se);if(se.version!==Q.__version||K===!0){t.activeTexture(n.TEXTURE0+z);const xe=it.getPrimaries(it.workingColorSpace),he=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),Re=x.colorSpace===Hn||xe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Le=x.isCompressedTexture||x.image[0].isCompressedTexture,re=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let ae=0;ae<6;ae++)!Le&&!re?pe[ae]=_(x.image[ae],!0,r.maxCubemapSize):pe[ae]=re?x.image[ae].image:x.image[ae],pe[ae]=Ie(x,pe[ae]);const Fe=pe[0],Me=s.convert(x.format,x.colorSpace),me=s.convert(x.type),Be=b(x.internalFormat,Me,me,x.colorSpace),N=x.isVideoTexture!==!0,de=Q.__version===void 0||K===!0,ve=se.dataReady;let Ce=C(x,Fe);ce(n.TEXTURE_CUBE_MAP,x);let fe;if(Le){N&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Be,Fe.width,Fe.height);for(let ae=0;ae<6;ae++){fe=pe[ae].mipmaps;for(let Ue=0;Ue<fe.length;Ue++){const qe=fe[Ue];x.format!==en?Me!==null?N?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,qe.width,qe.height,Me,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,Be,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,qe.width,qe.height,Me,me,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,Be,qe.width,qe.height,0,Me,me,qe.data)}}}else{if(fe=x.mipmaps,N&&de){fe.length>0&&Ce++;const ae=Ze(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Be,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(re){N?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,pe[ae].width,pe[ae].height,Me,me,pe[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,pe[ae].width,pe[ae].height,0,Me,me,pe[ae].data);for(let Ue=0;Ue<fe.length;Ue++){const ft=fe[Ue].image[ae].image;N?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,ft.width,ft.height,Me,me,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,Be,ft.width,ft.height,0,Me,me,ft.data)}}else{N?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Me,me,pe[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,Me,me,pe[ae]);for(let Ue=0;Ue<fe.length;Ue++){const qe=fe[Ue];N?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,Me,me,qe.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,Be,Me,me,qe.image[ae])}}}p(x)&&h(n.TEXTURE_CUBE_MAP),Q.__version=se.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function ge(R,x,z,K,se,Q){const xe=s.convert(z.format,z.colorSpace),he=s.convert(z.type),Re=b(z.internalFormat,xe,he,z.colorSpace),Le=i.get(x),re=i.get(z);if(re.__renderTarget=x,!Le.__hasExternalTextures){const pe=Math.max(1,x.width>>Q),Fe=Math.max(1,x.height>>Q);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Re,pe,Fe,x.depth,0,xe,he,null):t.texImage2D(se,Q,Re,pe,Fe,0,xe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),H(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,se,re.__webglTexture,0,Ne(x)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,se,re.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(R,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){const K=x.depthTexture,se=K&&K.isDepthTexture?K.type:null,Q=y(x.stencilBuffer,se),xe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=Ne(x);H(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Q,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,R)}else{const K=x.textures;for(let se=0;se<K.length;se++){const Q=K[se],xe=s.convert(Q.format,Q.colorSpace),he=s.convert(Q.type),Re=b(Q.internalFormat,xe,he,Q.colorSpace),Le=Ne(x);z&&H(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Re,x.width,x.height):H(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Re,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Re,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),U(x.depthTexture,0);const se=K.__webglTexture,Q=Ne(x);if(x.depthTexture.format===Mr)H(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(x.depthTexture.format===yr)H(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ie(R){const x=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const se=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",se)};K.addEventListener("dispose",se),x.__depthDisposeCallback=se}x.__boundDepthTexture=K}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?be(x.__webglFramebuffer[0],R):be(x.__webglFramebuffer,R)}else if(z){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=n.createRenderbuffer(),Se(x.__webglDepthbuffer[K],R,!1);else{const se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Se(x.__webglDepthbuffer,R,!1);else{const se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(R,x,z){const K=i.get(R);x!==void 0&&ge(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ie(R)}function S(R){const x=R.texture,z=i.get(R),K=i.get(x);R.addEventListener("dispose",A);const se=R.textures,Q=R.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(xe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=x.version,a.memory.textures++),Q){z.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[he]=[];for(let Re=0;Re<x.mipmaps.length;Re++)z.__webglFramebuffer[he][Re]=n.createFramebuffer()}else z.__webglFramebuffer[he]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)z.__webglFramebuffer[he]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(xe)for(let he=0,Re=se.length;he<Re;he++){const Le=i.get(se[he]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&H(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let he=0;he<se.length;he++){const Re=se[he];z.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[he]);const Le=s.convert(Re.format,Re.colorSpace),re=s.convert(Re.type),pe=b(Re.internalFormat,Le,re,Re.colorSpace,R.isXRRenderTarget===!0),Fe=Ne(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,pe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,z.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ce(n.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)ge(z.__webglFramebuffer[he][Re],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re);else ge(z.__webglFramebuffer[he],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);p(x)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let he=0,Re=se.length;he<Re;he++){const Le=se[he],re=i.get(Le);let pe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),ce(pe,Le),ge(z.__webglFramebuffer,R,Le,n.COLOR_ATTACHMENT0+he,pe,0),p(Le)&&h(pe)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),ce(he,x),x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)ge(z.__webglFramebuffer[Re],R,x,n.COLOR_ATTACHMENT0,he,Re);else ge(z.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,he,0);p(x)&&h(he),t.unbindTexture()}R.depthBuffer&&ie(R)}function _e(R){const x=R.textures;for(let z=0,K=x.length;z<K;z++){const se=x[z];if(p(se)){const Q=M(R),xe=i.get(se).__webglTexture;t.bindTexture(Q,xe),h(Q),t.unbindTexture()}}}const oe=[],le=[];function ee(R){if(R.samples>0){if(H(R)===!1){const x=R.textures,z=R.width,K=R.height;let se=n.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(R),he=x.length>1;if(he)for(let Le=0;Le<x.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const Re=R.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Le=0;Le<x.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Le]);const re=i.get(x[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,z,K,0,0,z,K,se,n.NEAREST),l===!0&&(oe.length=0,le.length=0,oe.push(n.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(oe.push(Q),le.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Le=0;Le<x.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Le]);const re=i.get(x[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ne(R){return Math.min(r.maxSamples,R.samples)}function H(R){const x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ye(R){const x=a.render.frame;f.get(R)!==x&&(f.set(R,x),R.update())}function Ie(R,x){const z=R.colorSpace,K=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Yi&&z!==Hn&&(it.getTransfer(z)===ot?(K!==en||se!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=X,this.rebindTextures=ze,this.setupRenderTarget=S,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=H}function R_(n,e){function t(i,r=Hn){let s;const a=it.getTransfer(r);if(i===An)return n.UNSIGNED_BYTE;if(i===zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ho)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hf)return n.BYTE;if(i===df)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===Bo)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===Pr)return n.HALF_FLOAT;if(i===gf)return n.ALPHA;if(i===_f)return n.RGB;if(i===en)return n.RGBA;if(i===Mr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===Vo)return n.RED;if(i===Go)return n.RED_INTEGER;if(i===vf)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===Xo)return n.RGBA_INTEGER;if(i===ls||i===cs||i===fs||i===us)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ls)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ls)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===us)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Va||i===Ga||i===Wa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ha)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xa||i===qa||i===Ya)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xa||i===qa)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ya)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$a||i===Za||i===Ka||i===ja||i===Qa||i===Ja||i===eo||i===to||i===no||i===io||i===ro||i===so||i===ao||i===oo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===$a)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Za)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===to)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===no)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===io)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ro)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===so)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ao)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lo||i===co||i===fo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===lo)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===co)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uo||i===ho||i===po||i===mo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===uo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ho)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new If(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ct({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D_ extends tr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",p=new L_,h={},M=t.getContextAttributes();let b=null,y=null;const C=[],P=[],A=new tt;let L=null;const E=new Kt;E.viewport=new mt;const v=new Kt;v.viewport=new mt;const w=[E,v],I=new Jd;let O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=C[$];return te===void 0&&(te=new ia,C[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=C[$];return te===void 0&&(te=new ia,C[$]=te),te.getGripSpace()},this.getHand=function($){let te=C[$];return te===void 0&&(te=new ia,C[$]=te),te.getHandSpace()};function U($){const te=P.indexOf($.inputSource);if(te===-1)return;const ge=C[te];ge!==void 0&&(ge.update($.inputSource,$.frame,c||a),ge.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",G);for(let $=0;$<C.length;$++){const te=P[$];te!==null&&(P[$]=null,C[$].disconnect(te))}O=null,W=null,p.reset();for(const $ in h)delete h[$];e.setRenderTarget(b),m=null,d=null,u=null,r=null,y=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",D),r.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Se=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?yr:Mr,Se=M.stencil?xr:mi);const ie={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Rn(d.textureWidth,d.textureHeight,{format:en,type:An,depthTexture:new Df(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Rn(m.framebufferWidth,m.framebufferHeight,{format:en,type:An,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G($){for(let te=0;te<$.removed.length;te++){const ge=$.removed[te],Se=P.indexOf(ge);Se>=0&&(P[Se]=null,C[Se].disconnect(ge))}for(let te=0;te<$.added.length;te++){const ge=$.added[te];let Se=P.indexOf(ge);if(Se===-1){for(let ie=0;ie<C.length;ie++)if(ie>=P.length){P.push(ge),Se=ie;break}else if(P[ie]===null){P[ie]=ge,Se=ie;break}if(Se===-1)break}const be=C[Se];be&&be.connect(ge)}}const X=new q,J=new q;function V($,te,ge){X.setFromMatrixPosition(te.matrixWorld),J.setFromMatrixPosition(ge.matrixWorld);const Se=X.distanceTo(J),be=te.projectionMatrix.elements,ie=ge.projectionMatrix.elements,ze=be[14]/(be[10]-1),S=be[14]/(be[10]+1),_e=(be[9]+1)/be[5],oe=(be[9]-1)/be[5],le=(be[8]-1)/be[0],ee=(ie[8]+1)/ie[0],Ne=ze*le,H=ze*ee,ye=Se/(-le+ee),Ie=ye*-le;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ie),$.translateZ(ye),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Ze=ze+ye,R=S+ye,x=Ne-Ie,z=H+(Se-Ie),K=_e*S/R*Ze,se=oe*S/R*Ze;$.projectionMatrix.makePerspective(x,z,K,se,Ze,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ne($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let te=$.near,ge=$.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),I.near=v.near=E.near=te,I.far=v.far=E.far=ge,(O!==I.near||W!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,W=I.far),I.layers.mask=$.layers.mask|6,E.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;const Se=$.parent,be=I.cameras;ne(I,Se);for(let ie=0;ie<be.length;ie++)ne(be[ie],Se);be.length===2?V(I,E,v):I.projectionMatrix.copy(E.projectionMatrix),ce($,I,Se)};function ce($,te,ge){ge===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Sr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function($){return h[$]};let j=null;function Oe($,te){if(f=te.getViewerPose(c||a),g=te,f!==null){const ge=f.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Se=!1;ge.length!==I.cameras.length&&(I.cameras.length=0,Se=!0);for(let S=0;S<ge.length;S++){const _e=ge[S];let oe=null;if(m!==null)oe=m.getViewport(_e);else{const ee=u.getViewSubImage(d,_e);oe=ee.viewport,S===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let le=w[S];le===void 0&&(le=new Kt,le.layers.enable(S),le.viewport=new mt,w[S]=le),le.matrix.fromArray(_e.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(_e.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(oe.x,oe.y,oe.width,oe.height),S===0&&(I.matrix.copy(le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Se===!0&&I.cameras.push(le)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const S=u.getDepthInformation(ge[0]);S&&S.isValid&&S.texture&&p.init(S,r.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let S=0;S<ge.length;S++){const _e=ge[S].camera;if(_e){let oe=h[_e];oe||(oe=new If,h[_e]=oe);const le=u.getCameraImage(_e);oe.sourceTexture=le}}}}for(let ge=0;ge<C.length;ge++){const Se=P[ge],be=C[ge];Se!==null&&be!==void 0&&be.update(Se,te,c||a)}j&&j($,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const Pe=new Uf;Pe.setAnimationLoop(Oe),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}}const ti=new Cn,I_=new _t;function U_(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Af(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,M,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),u(p,h)):h.isMeshPhongMaterial?(s(p,h),f(p,h)):h.isMeshStandardMaterial?(s(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,y)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),_(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,M,b):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Nt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Nt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const M=e.get(h),b=M.envMap,y=M.envMapRotation;b&&(p.envMap.value=b,ti.copy(y),ti.x*=-1,ti.y*=-1,ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),p.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(ti)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,M,b){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*M,p.scale.value=b*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,M){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Nt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const M=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function N_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const y=b.program;i.uniformBlockBinding(M,y)}function c(M,b){let y=r[M.id];y===void 0&&(g(M),y=f(M),r[M.id]=y,M.addEventListener("dispose",p));const C=b.program;i.updateUBOMapping(M,C);const P=e.render.frame;s[M.id]!==P&&(d(M),s[M.id]=P)}function f(M){const b=u();M.__bindingPointIndex=b;const y=n.createBuffer(),C=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const b=r[M.id],y=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let P=0,A=y.length;P<A;P++){const L=Array.isArray(y[P])?y[P]:[y[P]];for(let E=0,v=L.length;E<v;E++){const w=L[E];if(m(w,P,E,C)===!0){const I=w.__offset,O=Array.isArray(w.value)?w.value:[w.value];let W=0;for(let U=0;U<O.length;U++){const D=O[U],G=_(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,I+W,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,W),W+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,b,y,C){const P=M.value,A=b+"_"+y;if(C[A]===void 0)return typeof P=="number"||typeof P=="boolean"?C[A]=P:C[A]=P.clone(),!0;{const L=C[A];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return C[A]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function g(M){const b=M.uniforms;let y=0;const C=16;for(let A=0,L=b.length;A<L;A++){const E=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,w=E.length;v<w;v++){const I=E[v],O=Array.isArray(I.value)?I.value:[I.value];for(let W=0,U=O.length;W<U;W++){const D=O[W],G=_(D),X=y%C,J=X%G.boundary,V=X+J;y+=J,V!==0&&C-V<G.storage&&(y+=C-V),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=G.storage}}}const P=y%C;return P>0&&(y+=C-P),M.__size=y,M.__cache={},this}function _(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function p(M){const b=M.target;b.removeEventListener("dispose",p);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class jo{constructor(e={}){const{canvas:t=gd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let C=!1;this._outputColorSpace=Wt;let P=0,A=0,L=null,E=-1,v=null;const w=new mt,I=new mt;let O=null;const W=new lt(0);let U=0,D=t.width,G=t.height,X=1,J=null,V=null;const ne=new mt(0,0,D,G),ce=new mt(0,0,D,G);let j=!1;const Oe=new Lf;let Pe=!1,$=!1;const te=new _t,ge=new q,Se=new mt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function ze(){return L===null?X:1}let S=i;function _e(T,k){return t.getContext(T,k)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ko}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",fe,!1),S===null){const k="webgl2";if(S=_e(k,T),S===null)throw _e(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let oe,le,ee,Ne,H,ye,Ie,Ze,R,x,z,K,se,Q,xe,he,Re,Le,re,pe,Fe,Me,me,Be;function N(){oe=new qg(S),oe.init(),Me=new R_(S,oe),le=new Bg(S,oe,e,Me),ee=new w_(S,oe),le.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),Ne=new Zg(S),H=new d_,ye=new A_(S,oe,ee,H,le,Me,Ne),Ie=new Hg(y),Ze=new Xg(y),R=new tp(S),me=new Og(S,R),x=new Yg(S,R,Ne,me),z=new jg(S,x,R,Ne),re=new Kg(S,le,ye),he=new zg(H),K=new h_(y,Ie,Ze,oe,le,me,he),se=new U_(y,H),Q=new m_,xe=new y_(oe),Le=new Fg(y,Ie,Ze,ee,z,m,l),Re=new E_(y,z,le),Be=new N_(S,Ne,le,ee),pe=new kg(S,oe,Ne),Fe=new $g(S,oe,Ne),Ne.programs=K.programs,y.capabilities=le,y.extensions=oe,y.properties=H,y.renderLists=Q,y.shadowMap=Re,y.state=ee,y.info=Ne}N();const de=new D_(y,S);this.xr=de,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(D,G,!1))},this.getSize=function(T){return T.set(D,G)},this.setSize=function(T,k,Y=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,G=k,t.width=Math.floor(T*X),t.height=Math.floor(k*X),Y===!0&&(t.style.width=T+"px",t.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(D*X,G*X).floor()},this.setDrawingBufferSize=function(T,k,Y){D=T,G=k,X=Y,t.width=Math.floor(T*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(ne)},this.setViewport=function(T,k,Y,Z){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,k,Y,Z),ee.viewport(w.copy(ne).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,k,Y,Z){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,k,Y,Z),ee.scissor(I.copy(ce).multiplyScalar(X).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(T){ee.setScissorTest(j=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){V=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let Z=0;if(T){let B=!1;if(L!==null){const ue=L.texture.format;B=ue===Xo||ue===Wo||ue===Go}if(B){const ue=L.texture.type,Te=ue===An||ue===mi||ue===vr||ue===xr||ue===zo||ue===Ho,De=Le.getClearColor(),Ae=Le.getClearAlpha(),Ge=De.r,We=De.g,He=De.b;Te?(g[0]=Ge,g[1]=We,g[2]=He,g[3]=Ae,S.clearBufferuiv(S.COLOR,0,g)):(_[0]=Ge,_[1]=We,_[2]=He,_[3]=Ae,S.clearBufferiv(S.COLOR,0,_))}else Z|=S.COLOR_BUFFER_BIT}k&&(Z|=S.DEPTH_BUFFER_BIT),Y&&(Z|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Le.dispose(),Q.dispose(),xe.dispose(),H.dispose(),Ie.dispose(),Ze.dispose(),z.dispose(),me.dispose(),Be.dispose(),K.dispose(),de.dispose(),de.removeEventListener("sessionstart",nn),de.removeEventListener("sessionend",vl),$n.stop()};function ve(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=Ne.autoReset,k=Re.enabled,Y=Re.autoUpdate,Z=Re.needsUpdate,B=Re.type;N(),Ne.autoReset=T,Re.enabled=k,Re.autoUpdate=Y,Re.needsUpdate=Z,Re.type=B}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){const k=T.target;k.removeEventListener("dispose",ae),Ue(k)}function Ue(T){qe(T),H.remove(T)}function qe(T){const k=H.get(T).programs;k!==void 0&&(k.forEach(function(Y){K.releaseProgram(Y)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,Z,B,ue){k===null&&(k=be);const Te=B.isMesh&&B.matrixWorld.determinant()<0,De=Ou(T,k,Y,Z,B);ee.setMaterial(Z,Te);let Ae=Y.index,Ge=1;if(Z.wireframe===!0){if(Ae=x.getWireframeAttribute(Y),Ae===void 0)return;Ge=2}const We=Y.drawRange,He=Y.attributes.position;let Qe=We.start*Ge,at=(We.start+We.count)*Ge;ue!==null&&(Qe=Math.max(Qe,ue.start*Ge),at=Math.min(at,(ue.start+ue.count)*Ge)),Ae!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Ae.count)):He!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,He.count));const pt=at-Qe;if(pt<0||pt===1/0)return;me.setup(B,Z,De,Y,Ae);let ut,ct=pe;if(Ae!==null&&(ut=R.get(Ae),ct=Fe,ct.setIndex(ut)),B.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*ze()),ct.setMode(S.LINES)):ct.setMode(S.TRIANGLES);else if(B.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),ee.setLineWidth(Ve*ze()),B.isLineSegments?ct.setMode(S.LINES):B.isLineLoop?ct.setMode(S.LINE_LOOP):ct.setMode(S.LINE_STRIP)}else B.isPoints?ct.setMode(S.POINTS):B.isSprite&&ct.setMode(S.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ve=B._multiDrawStarts,ht=B._multiDrawCounts,nt=B._multiDrawCount,Ft=Ae?R.get(Ae).bytesPerElement:1,_i=H.get(Z).currentProgram.getUniforms();for(let Ot=0;Ot<nt;Ot++)_i.setValue(S,"_gl_DrawID",Ot),ct.render(Ve[Ot]/Ft,ht[Ot])}else if(B.isInstancedMesh)ct.renderInstances(Qe,pt,B.count);else if(Y.isInstancedBufferGeometry){const Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ht=Math.min(Y.instanceCount,Ve);ct.renderInstances(Qe,pt,ht)}else ct.render(Qe,pt)};function ft(T,k,Y){T.transparent===!0&&T.side===It&&T.forceSinglePass===!1?(T.side=Nt,T.needsUpdate=!0,Nr(T,k,Y),T.side=Yn,T.needsUpdate=!0,Nr(T,k,Y),T.side=It):Nr(T,k,Y)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),h=xe.get(Y),h.init(k),b.push(h),Y.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),T!==Y&&T.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),h.setupLights();const Z=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ue=B.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){const De=ue[Te];ft(De,Y,B),Z.add(De)}else ft(ue,Y,B),Z.add(ue)}),h=b.pop(),Z},this.compileAsync=function(T,k,Y=null){const Z=this.compile(T,k,Y);return new Promise(B=>{function ue(){if(Z.forEach(function(Te){H.get(Te).currentProgram.isReady()&&Z.delete(Te)}),Z.size===0){B(T);return}setTimeout(ue,10)}oe.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let st=null;function dn(T){st&&st(T)}function nn(){$n.stop()}function vl(){$n.start()}const $n=new Uf;$n.setAnimationLoop(dn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){st=T,de.setAnimationLoop(T),T===null?$n.stop():$n.start()},de.addEventListener("sessionstart",nn),de.addEventListener("sessionend",vl),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,k,L),h=xe.get(T,b.length),h.init(k),b.push(h),te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Oe.setFromProjectionMatrix(te,on,k.reversedDepth),$=this.localClippingEnabled,Pe=he.init(this.clippingPlanes,$),p=Q.get(T,M.length),p.init(),M.push(p),de.enabled===!0&&de.isPresenting===!0){const ue=y.xr.getDepthSensingMesh();ue!==null&&Is(ue,k,-1/0,y.sortObjects)}Is(T,k,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(J,V),ie=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ie&&Le.addToRenderList(p,T),this.info.render.frame++,Pe===!0&&he.beginShadows();const Y=h.state.shadowsArray;Re.render(Y,T,k),Pe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,B=p.transmissive;if(h.setupLights(),k.isArrayCamera){const ue=k.cameras;if(B.length>0)for(let Te=0,De=ue.length;Te<De;Te++){const Ae=ue[Te];Ml(Z,B,T,Ae)}ie&&Le.render(T);for(let Te=0,De=ue.length;Te<De;Te++){const Ae=ue[Te];xl(p,T,Ae,Ae.viewport)}}else B.length>0&&Ml(Z,B,T,k),ie&&Le.render(T),xl(p,T,k);L!==null&&A===0&&(ye.updateMultisampleRenderTarget(L),ye.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(y,T,k),me.resetDefaultState(),E=-1,v=null,b.pop(),b.length>0?(h=b[b.length-1],Pe===!0&&he.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Is(T,k,Y,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Oe.intersectsSprite(T)){Z&&Se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);const Te=z.update(T),De=T.material;De.visible&&p.push(T,Te,De,Y,Se.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Oe.intersectsObject(T))){const Te=z.update(T),De=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Se.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Se.copy(Te.boundingSphere.center)),Se.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(De)){const Ae=Te.groups;for(let Ge=0,We=Ae.length;Ge<We;Ge++){const He=Ae[Ge],Qe=De[He.materialIndex];Qe&&Qe.visible&&p.push(T,Te,Qe,Y,Se.z,He)}}else De.visible&&p.push(T,Te,De,Y,Se.z,null)}}const ue=T.children;for(let Te=0,De=ue.length;Te<De;Te++)Is(ue[Te],k,Y,Z)}function xl(T,k,Y,Z){const B=T.opaque,ue=T.transmissive,Te=T.transparent;h.setupLightsView(Y),Pe===!0&&he.setGlobalState(y.clippingPlanes,Y),Z&&ee.viewport(w.copy(Z)),B.length>0&&Ur(B,k,Y),ue.length>0&&Ur(ue,k,Y),Te.length>0&&Ur(Te,k,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Ml(T,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Z.id]===void 0&&(h.state.transmissionRenderTarget[Z.id]=new Rn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Pr:An,minFilter:Gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ue=h.state.transmissionRenderTarget[Z.id],Te=Z.viewport||w;ue.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);const De=y.getRenderTarget(),Ae=y.getActiveCubeFace(),Ge=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(W),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),ie&&Le.render(Y);const We=y.toneMapping;y.toneMapping=qn;const He=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),h.setupLightsView(Z),Pe===!0&&he.setGlobalState(y.clippingPlanes,Z),Ur(T,Y,Z),ye.updateMultisampleRenderTarget(ue),ye.updateRenderTargetMipmap(ue),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let at=0,pt=k.length;at<pt;at++){const ut=k[at],ct=ut.object,Ve=ut.geometry,ht=ut.material,nt=ut.group;if(ht.side===It&&ct.layers.test(Z.layers)){const Ft=ht.side;ht.side=Nt,ht.needsUpdate=!0,yl(ct,Y,Z,Ve,ht,nt),ht.side=Ft,ht.needsUpdate=!0,Qe=!0}}Qe===!0&&(ye.updateMultisampleRenderTarget(ue),ye.updateRenderTargetMipmap(ue))}y.setRenderTarget(De,Ae,Ge),y.setClearColor(W,U),He!==void 0&&(Z.viewport=He),y.toneMapping=We}function Ur(T,k,Y){const Z=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ue=T.length;B<ue;B++){const Te=T[B],De=Te.object,Ae=Te.geometry,Ge=Te.group;let We=Te.material;We.allowOverride===!0&&Z!==null&&(We=Z),De.layers.test(Y.layers)&&yl(De,k,Y,Ae,We,Ge)}}function yl(T,k,Y,Z,B,ue){T.onBeforeRender(y,k,Y,Z,B,ue),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,k,Y,Z,T,ue),B.transparent===!0&&B.side===It&&B.forceSinglePass===!1?(B.side=Nt,B.needsUpdate=!0,y.renderBufferDirect(Y,k,Z,B,T,ue),B.side=Yn,B.needsUpdate=!0,y.renderBufferDirect(Y,k,Z,B,T,ue),B.side=It):y.renderBufferDirect(Y,k,Z,B,T,ue),T.onAfterRender(y,k,Y,Z,B,ue)}function Nr(T,k,Y){k.isScene!==!0&&(k=be);const Z=H.get(T),B=h.state.lights,ue=h.state.shadowsArray,Te=B.state.version,De=K.getParameters(T,B.state,ue,k,Y),Ae=K.getProgramCacheKey(De);let Ge=Z.programs;Z.environment=T.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(T.isMeshStandardMaterial?Ze:Ie).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",ae),Ge=new Map,Z.programs=Ge);let We=Ge.get(Ae);if(We!==void 0){if(Z.currentProgram===We&&Z.lightsStateVersion===Te)return bl(T,De),We}else De.uniforms=K.getUniforms(T),T.onBeforeCompile(De,y),We=K.acquireProgram(De,Ae),Ge.set(Ae,We),Z.uniforms=De.uniforms;const He=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=he.uniform),bl(T,De),Z.needsLights=Bu(T),Z.lightsStateVersion=Te,Z.needsLights&&(He.ambientLightColor.value=B.state.ambient,He.lightProbe.value=B.state.probe,He.directionalLights.value=B.state.directional,He.directionalLightShadows.value=B.state.directionalShadow,He.spotLights.value=B.state.spot,He.spotLightShadows.value=B.state.spotShadow,He.rectAreaLights.value=B.state.rectArea,He.ltc_1.value=B.state.rectAreaLTC1,He.ltc_2.value=B.state.rectAreaLTC2,He.pointLights.value=B.state.point,He.pointLightShadows.value=B.state.pointShadow,He.hemisphereLights.value=B.state.hemi,He.directionalShadowMap.value=B.state.directionalShadowMap,He.directionalShadowMatrix.value=B.state.directionalShadowMatrix,He.spotShadowMap.value=B.state.spotShadowMap,He.spotLightMatrix.value=B.state.spotLightMatrix,He.spotLightMap.value=B.state.spotLightMap,He.pointShadowMap.value=B.state.pointShadowMap,He.pointShadowMatrix.value=B.state.pointShadowMatrix),Z.currentProgram=We,Z.uniformsList=null,We}function Sl(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=hs.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function bl(T,k){const Y=H.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Ou(T,k,Y,Z,B){k.isScene!==!0&&(k=be),ye.resetTextureUnits();const ue=k.fog,Te=Z.isMeshStandardMaterial?k.environment:null,De=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Yi,Ae=(Z.isMeshStandardMaterial?Ze:Ie).get(Z.envMap||Te),Ge=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,We=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),He=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,at=!!Y.morphAttributes.color;let pt=qn;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pt=y.toneMapping);const ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=ut!==void 0?ut.length:0,Ve=H.get(Z),ht=h.state.lights;if(Pe===!0&&($===!0||T!==v)){const Pt=T===v&&Z.id===E;he.setState(Z,T,Pt)}let nt=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ht.state.version||Ve.outputColorSpace!==De||B.isBatchedMesh&&Ve.batching===!1||!B.isBatchedMesh&&Ve.batching===!0||B.isBatchedMesh&&Ve.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ve.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ve.instancing===!1||!B.isInstancedMesh&&Ve.instancing===!0||B.isSkinnedMesh&&Ve.skinning===!1||!B.isSkinnedMesh&&Ve.skinning===!0||B.isInstancedMesh&&Ve.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ve.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ve.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ve.instancingMorph===!1&&B.morphTexture!==null||Ve.envMap!==Ae||Z.fog===!0&&Ve.fog!==ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==he.numPlanes||Ve.numIntersection!==he.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==We||Ve.morphTargets!==He||Ve.morphNormals!==Qe||Ve.morphColors!==at||Ve.toneMapping!==pt||Ve.morphTargetsCount!==ct)&&(nt=!0):(nt=!0,Ve.__version=Z.version);let Ft=Ve.currentProgram;nt===!0&&(Ft=Nr(Z,k,B));let _i=!1,Ot=!1,ar=!1;const dt=Ft.getUniforms(),Ht=Ve.uniforms;if(ee.useProgram(Ft.program)&&(_i=!0,Ot=!0,ar=!0),Z.id!==E&&(E=Z.id,Ot=!0),_i||v!==T){ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(S,"projectionMatrix",T.projectionMatrix),dt.setValue(S,"viewMatrix",T.matrixWorldInverse);const Ut=dt.map.cameraPosition;Ut!==void 0&&Ut.setValue(S,ge.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&dt.setValue(S,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(S,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Ot=!0,ar=!0)}if(B.isSkinnedMesh){dt.setOptional(S,B,"bindMatrix"),dt.setOptional(S,B,"bindMatrixInverse");const Pt=B.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),dt.setValue(S,"boneTexture",Pt.boneTexture,ye))}B.isBatchedMesh&&(dt.setOptional(S,B,"batchingTexture"),dt.setValue(S,"batchingTexture",B._matricesTexture,ye),dt.setOptional(S,B,"batchingIdTexture"),dt.setValue(S,"batchingIdTexture",B._indirectTexture,ye),dt.setOptional(S,B,"batchingColorTexture"),B._colorsTexture!==null&&dt.setValue(S,"batchingColorTexture",B._colorsTexture,ye));const Vt=Y.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&re.update(B,Y,Ft),(Ot||Ve.receiveShadow!==B.receiveShadow)&&(Ve.receiveShadow=B.receiveShadow,dt.setValue(S,"receiveShadow",B.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ht.envMap.value=Ae,Ht.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(Ht.envMapIntensity.value=k.environmentIntensity),Ot&&(dt.setValue(S,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&ku(Ht,ar),ue&&Z.fog===!0&&se.refreshFogUniforms(Ht,ue),se.refreshMaterialUniforms(Ht,Z,X,G,h.state.transmissionRenderTarget[T.id]),hs.upload(S,Sl(Ve),Ht,ye)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(hs.upload(S,Sl(Ve),Ht,ye),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(S,"center",B.center),dt.setValue(S,"modelViewMatrix",B.modelViewMatrix),dt.setValue(S,"normalMatrix",B.normalMatrix),dt.setValue(S,"modelMatrix",B.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Pt=Z.uniformsGroups;for(let Ut=0,Us=Pt.length;Ut<Us;Ut++){const Zn=Pt[Ut];Be.update(Zn,Ft),Be.bind(Zn,Ft)}}return Ft}function ku(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Bu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,k,Y){const Z=H.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),H.get(T.texture).__webglTexture=k,H.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const Y=H.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const zu=S.createFramebuffer();this.setRenderTarget=function(T,k=0,Y=0){L=T,P=k,A=Y;let Z=!0,B=null,ue=!1,Te=!1;if(T){const Ae=H.get(T);if(Ae.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(S.FRAMEBUFFER,null),Z=!1;else if(Ae.__webglFramebuffer===void 0)ye.setupRenderTarget(T);else if(Ae.__hasExternalTextures)ye.rebindTextures(T,H.get(T.texture).__webglTexture,H.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const He=T.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&H.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(T)}}const Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);const We=H.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[k])?B=We[k][Y]:B=We[k],ue=!0):T.samples>0&&ye.useMultisampledRTT(T)===!1?B=H.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?B=We[Y]:B=We,w.copy(T.viewport),I.copy(T.scissor),O=T.scissorTest}else w.copy(ne).multiplyScalar(X).floor(),I.copy(ce).multiplyScalar(X).floor(),O=j;if(Y!==0&&(B=zu),ee.bindFramebuffer(S.FRAMEBUFFER,B)&&Z&&ee.drawBuffers(T,B),ee.viewport(w),ee.scissor(I),ee.setScissorTest(O),ue){const Ae=H.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ae.__webglTexture,Y)}else if(Te){const Ae=k;for(let Ge=0;Ge<T.textures.length;Ge++){const We=H.get(T.textures[Ge]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Ge,We.__webglTexture,Y,Ae)}}else if(T!==null&&Y!==0){const Ae=H.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Ae.__webglTexture,Y)}E=-1},this.readRenderTargetPixels=function(T,k,Y,Z,B,ue,Te,De=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=H.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae){ee.bindFramebuffer(S.FRAMEBUFFER,Ae);try{const Ge=T.textures[De],We=Ge.format,He=Ge.type;if(!le.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&Y>=0&&Y<=T.height-B&&(T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+De),S.readPixels(k,Y,Z,B,Me.convert(We),Me.convert(He),ue))}finally{const Ge=L!==null?H.get(L).__webglFramebuffer:null;ee.bindFramebuffer(S.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,Z,B,ue,Te,De=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=H.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae)if(k>=0&&k<=T.width-Z&&Y>=0&&Y<=T.height-B){ee.bindFramebuffer(S.FRAMEBUFFER,Ae);const Ge=T.textures[De],We=Ge.format,He=Ge.type;if(!le.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Qe),S.bufferData(S.PIXEL_PACK_BUFFER,ue.byteLength,S.STREAM_READ),T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+De),S.readPixels(k,Y,Z,B,Me.convert(We),Me.convert(He),0);const at=L!==null?H.get(L).__webglFramebuffer:null;ee.bindFramebuffer(S.FRAMEBUFFER,at);const pt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await _d(S,pt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Qe),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,ue),S.deleteBuffer(Qe),S.deleteSync(pt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){const Z=Math.pow(2,-Y),B=Math.floor(T.image.width*Z),ue=Math.floor(T.image.height*Z),Te=k!==null?k.x:0,De=k!==null?k.y:0;ye.setTexture2D(T,0),S.copyTexSubImage2D(S.TEXTURE_2D,Y,0,0,Te,De,B,ue),ee.unbindTexture()};const Hu=S.createFramebuffer(),Vu=S.createFramebuffer();this.copyTextureToTexture=function(T,k,Y=null,Z=null,B=0,ue=null){ue===null&&(B!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let Te,De,Ae,Ge,We,He,Qe,at,pt;const ut=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(Y!==null)Te=Y.max.x-Y.min.x,De=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Ge=Y.min.x,We=Y.min.y,He=Y.isBox3?Y.min.z:0;else{const Vt=Math.pow(2,-B);Te=Math.floor(ut.width*Vt),De=Math.floor(ut.height*Vt),T.isDataArrayTexture?Ae=ut.depth:T.isData3DTexture?Ae=Math.floor(ut.depth*Vt):Ae=1,Ge=0,We=0,He=0}Z!==null?(Qe=Z.x,at=Z.y,pt=Z.z):(Qe=0,at=0,pt=0);const ct=Me.convert(k.format),Ve=Me.convert(k.type);let ht;k.isData3DTexture?(ye.setTexture3D(k,0),ht=S.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ye.setTexture2DArray(k,0),ht=S.TEXTURE_2D_ARRAY):(ye.setTexture2D(k,0),ht=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,k.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,k.unpackAlignment);const nt=S.getParameter(S.UNPACK_ROW_LENGTH),Ft=S.getParameter(S.UNPACK_IMAGE_HEIGHT),_i=S.getParameter(S.UNPACK_SKIP_PIXELS),Ot=S.getParameter(S.UNPACK_SKIP_ROWS),ar=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ut.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ut.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Ge),S.pixelStorei(S.UNPACK_SKIP_ROWS,We),S.pixelStorei(S.UNPACK_SKIP_IMAGES,He);const dt=T.isDataArrayTexture||T.isData3DTexture,Ht=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const Vt=H.get(T),Pt=H.get(k),Ut=H.get(Vt.__renderTarget),Us=H.get(Pt.__renderTarget);ee.bindFramebuffer(S.READ_FRAMEBUFFER,Ut.__webglFramebuffer),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,Us.__webglFramebuffer);for(let Zn=0;Zn<Ae;Zn++)dt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,H.get(T).__webglTexture,B,He+Zn),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,H.get(k).__webglTexture,ue,pt+Zn)),S.blitFramebuffer(Ge,We,Te,De,Qe,at,Te,De,S.DEPTH_BUFFER_BIT,S.NEAREST);ee.bindFramebuffer(S.READ_FRAMEBUFFER,null),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||H.has(T)){const Vt=H.get(T),Pt=H.get(k);ee.bindFramebuffer(S.READ_FRAMEBUFFER,Hu),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,Vu);for(let Ut=0;Ut<Ae;Ut++)dt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Vt.__webglTexture,B,He+Ut):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Vt.__webglTexture,B),Ht?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Pt.__webglTexture,ue,pt+Ut):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Pt.__webglTexture,ue),B!==0?S.blitFramebuffer(Ge,We,Te,De,Qe,at,Te,De,S.COLOR_BUFFER_BIT,S.NEAREST):Ht?S.copyTexSubImage3D(ht,ue,Qe,at,pt+Ut,Ge,We,Te,De):S.copyTexSubImage2D(ht,ue,Qe,at,Ge,We,Te,De);ee.bindFramebuffer(S.READ_FRAMEBUFFER,null),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Ht?T.isDataTexture||T.isData3DTexture?S.texSubImage3D(ht,ue,Qe,at,pt,Te,De,Ae,ct,Ve,ut.data):k.isCompressedArrayTexture?S.compressedTexSubImage3D(ht,ue,Qe,at,pt,Te,De,Ae,ct,ut.data):S.texSubImage3D(ht,ue,Qe,at,pt,Te,De,Ae,ct,Ve,ut):T.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,ue,Qe,at,Te,De,ct,Ve,ut.data):T.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,ue,Qe,at,ut.width,ut.height,ct,ut.data):S.texSubImage2D(S.TEXTURE_2D,ue,Qe,at,Te,De,ct,Ve,ut);S.pixelStorei(S.UNPACK_ROW_LENGTH,nt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ft),S.pixelStorei(S.UNPACK_SKIP_PIXELS,_i),S.pixelStorei(S.UNPACK_SKIP_ROWS,Ot),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ar),ue===0&&k.generateMipmaps&&S.generateMipmap(ht),ee.unbindTexture()},this.initRenderTarget=function(T){H.get(T).__webglFramebuffer===void 0&&ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ye.setTextureCube(T,0):T.isData3DTexture?ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ye.setTexture2DArray(T,0):ye.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){P=0,A=0,L=null,ee.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}let is;function F_(){if(is)return is;const n=document.createElement("canvas");n.width=n.height=512;const e=n.getContext("2d");e.scale(2,2);function t(s,a,o,l){const c=e.createLinearGradient(...a,...o);l.forEach((u,d)=>c.addColorStop(d/(l.length-1),u)),e.fillStyle=c;const f=new Path2D(s);e.fill(f),e.stroke(f)}function i(s,a,o,l,c,f){e.fillStyle=f,e.beginPath(),e.ellipse(s,a,o,l,c,0,Math.PI*2),e.fill()}const r=["#efffc6","#b5ec63","#8cca49","#56882b"];e.strokeStyle="#467b29",e.lineWidth=3,e.lineJoin="round",t("M70 45 C88 28 117 43 131 67 Q140 83 132 113 L120 139 Q94 153 67 134 L47 81Z",[119,41],[85,143],r);for(let s=3;s>=0;s--)e.save(),e.translate(61+(s===3?8:0),58+s*21),e.scale(1-s*.054,1-s*.05),t("M17 -14 C-27 -24 -34 -2 -20 11 Q-14 17 19 12Z",[-9,-12],[-16,15],r),i(-13,-7,6,3,-.48,"#fffdddba"),e.restore();return t("M63 0H81V136Q72 149 63 136Z",[63,0],[81,0],["#639629","#ceff81","#acf05b","#5aa72b"]),t("M77 88 C76 64 94 62 111 70 Q143 86 126 128 Q121 153 84 142 Q63 132 75 105Z",[110,64],[97,146],r),t("M88 94 Q84 86 67 81 C35 75 44 41 67 39 C87 35 116 56 114 80 Q112 99 88 94Z",[84,39],[60,92],r),i(65,49,10,4,-.35,"#faffddb8"),t("M76 141 Q96 125 127 145 L124 157 Q100 146 76 155Z",[79,138],[121,152],r),e.globalCompositeOperation="destination-in",e.fillStyle="rgba(0,0,0,.69)",e.fillRect(0,0,256,256),is=new qd(n),is}function Bf(n,e=!1){const t={hand:{value:F_()},wear:{value:0},rip:{value:0},alpha:{value:0},paperAlpha:{value:0}},i=new Ct({uniforms:t,transparent:!0,depthWrite:!1,depthTest:!e,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform float alpha,paperAlpha,wear,rip;
      uniform sampler2D hand;
      void main(){
        float r=length(p);
        vec2 dir=vec2(0.,-1.);
        vec2 handle=p-dir*clamp(dot(p,dir),.964,2.28);
        float rod=length(handle);
        float edge=min(abs(r-.965)-.052,rod-.084);
        float aa=max(.002,fwidth(r)*.7);
        float frame=1.-smoothstep(-aa,aa,edge);
        float paper=1.-smoothstep(.94,.96,r);
        // The fibres first pull away from the rim, then split across
        // the centre. Change the paper mask, not the underlying water.
        float fringe=0.;
        if(wear>.03){
          float rag=.028*sin(58.*p.y+sin(84.*p.x))+.015*sin(88.*p.x);
          float split=abs(p.y-.28*p.x-.09*sin(8.*p.x)+rag);
          float front=1.18-1.62*wear-1.8*rip;
          float slit=max(front-p.x,split-.016-.105*wear-.27*rip);
          float hole=min(length(p-vec2(-.71,.57))-.40*wear,
            length(p-vec2(.48,-.72))-.52*max(0.,wear-.24));
          float cut=min(slit,min(hole+rag,r+rag-1.36*rip));
          fringe=paper*(1.-smoothstep(.0,.042,abs(cut)));
          paper*=smoothstep(-.01,.01,cut);
        }
        float op=frame+paper*(1.-frame)*(paperAlpha-.29*wear);
        vec2 handUV=(p-vec2(0.,-.98))/2.56+vec2(72./256.,1.);
        vec4 skin=texture2D(hand,handUV);
        if(p.y>-.98) skin.a=0.;
        op=mix(op,1.,skin.a);
        op=max(op,fringe*.92);
        if(op<.003) discard;
        float shine=.5+.5*dot(p,vec2(-.6,.8));
        float bevel=1.-smoothstep(.005,.055,abs(edge+.034));
        vec3 lacquer=mix(vec3(.14,.36,.04),vec3(.79,.99,.15),.32+.43*bevel+.25*shine);
        lacquer+=vec3(.38,.41,.34)*shine*shine*(1.-smoothstep(.0,.016,abs(edge+.03)));
        float grain=fract(52.982*fract(dot(floor(p*120.),vec2(.06711,.00583))));
        vec3 fibre=vec3(1.,.996,.925)-.067*grain-.06*r*r+.15*fringe;
        gl_FragColor=vec4(mix(mix(fibre,lacquer,frame),skin.rgb,skin.a),op*alpha);
      }`}),r=new gt(new gi(3,4.65).translate(.35,-1.17,0),i);return r.renderOrder=e?3:-1,r.visible=!1,n.add(r),{mesh:r,show(s,a,o,l,c,f=0,u=0){t.wear.value=f,t.rip.value=u,r.visible=!0,r.position.set(s,a,5),r.scale.setScalar(o),t.alpha.value=l,t.paperAlpha.value=c}}}function O_(){let n,e=-1;function t(){window.AudioContext&&(n??=new AudioContext,n.state==="suspended"&&n.resume().catch(()=>{}))}function i(r,s=50){if(!n||!s)return;const a=n.currentTime;if(!r&&a-e<.11)return;e=a;function o(l,c,f,u){const d=a+l,m=n.createOscillator(),g=n.createGain();m.frequency.setValueAtTime(c,d),m.frequency.exponentialRampToValueAtTime(c*1.84,d+u*.53),g.gain.setValueAtTime(0,d),g.gain.linearRampToValueAtTime(f*s/50,d+.008),g.gain.exponentialRampToValueAtTime(1e-4,d+u),m.connect(g).connect(n.destination),m.start(d),m.stop(d+u)}r?(o(0,286,.075,.24),o(.078,453,.038,.16)):o(0,585,.012,.076)}return{start:t,drop:i}}const k_=["/sound/bough.mp3","/sound/reed.mp3","/sound/bank.mp3","/sound/grass.mp3"],B_="/sound/furin.mp3",Ec=O_(),zf=["nature","chime","typing","catch"],Hf=()=>zf.every(n=>!we[n]),hi=()=>!we.muted&&!Hf();let Vf=!1,pr,ln,Qo=0,Gf=!0,Wf;function Jo(){clearTimeout(pr),pr=null,ln&&(ln.onended=null,ln.pause(),ln=null)}function Zi(){if(!Vf||document.hidden||!hi()||!we.nature&&!we.chime)return Jo();if(ln||pr)return;const n=Gf?12+8*Math.random():45+35*Math.random();pr=setTimeout(()=>{pr=null;const e=we.chime&&(!we.nature||Wf!=="chime"&&Math.random()<(Qo===3?.16:.42));Xf(e?"chime":"nature")},n*1e3)}function Xf(n){if(Jo(),!hi()||!we[n]||document.hidden)return Zi();Wf=n,Gf=!1;const e=ln=new Audio(n==="nature"?k_[Qo]:B_);e.dataset.stem=n,e.volume=we[n]/100,e.onended=()=>{ln===e&&(ln=null,Zi())},e.play().catch(e.onended)}function xs(n){n.type==="keydown"&&(n.repeat||n.metaKey||n.altKey||n.ctrlKey)||(Vf=!0,document.removeEventListener("pointerdown",xs,!0),document.removeEventListener("keydown",xs,!0),Zi())}document.addEventListener("pointerdown",xs,!0);document.addEventListener("keydown",xs,!0);document.addEventListener("visibilitychange",Zi);function z_(n){Qo=n.indexOf(Math.max(...n))}function vo(n){!hi()||!we[n]||(Ec.start(),Ec.drop(n==="catch",we[n]))}function H_(){we.muted=hi(),Hf()&&(we.typing=we.catch=50),Un(),Zi()}function V_(n,e){zf.includes(n)&&(we[n]=e,we.muted=!1,ln?.dataset.stem===n&&(e?ln.volume=e/100:Jo()),Zi())}function G_(n){n==="nature"||n==="chime"?Xf(n):vo(n)}const mr=2*Math.PI,xt=(n,e)=>n+Math.random()*(e-n),Tc=(n,e)=>Math.max(-e,Math.min(e,n)),rs=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),ni=n=>Math.atan2(Math.sin(n),Math.cos(n)),fn=26,wc=.28;function el(n){const e=1/(fn-1);let t=0,i=0,r=1,s=0;for(let c=0;c<fn;c++){const f=c*e,u=-.055*Math.sin(n.phase+.4),d=(.04+(n.moor?.97:.76)*f**1.75)*Math.sin(n.phase-f*5.7),m=(u+d)*n.power-n.bend*(f-wc),g=Math.cos(m),_=Math.sin(m);c>0&&(t+=(r+g)*e*.5,i+=(s+_)*e*.5),r=g,s=_;const p=c*4;n.spine[p]=t,n.spine[p+1]=i,n.spine[p+2]=r,n.spine[p+3]=s}const a=4*Math.round(wc*(fn-1)),o=n.spine[a],l=n.spine[a+1];for(let c=0;c<n.spine.length;c+=4)n.spine[c]-=o,n.spine[c+1]-=l}function qf(n,e=!1){n.coast=e?Math.random()<.24:!n.coast,n.duration=n.coast?xt(.55,2.1):xt(1.25,3.5),n.left=n.duration,n.effort=n.coast?xt(.03,.17):xt(.48,1);const t=!n.coast&&Math.random()<.22;n.goal=n.heading+xt(-1,1)*(t?2.45:n.coast?.36:1.1)}function tl(n,e,t){const i=Math.floor(xt(0,4)),r=n.size*.45;n.x=i<2?i?e+r:-r:xt(e*.1,e*.9),n.y=i>1?i===3?t+r:-r:xt(t*.1,t*.9),n.heading=Math.atan2(xt(.18,.82)*t-n.y,xt(.18,.82)*e-n.x),n.turn=n.bend=0,n.speed=.54,n.power=.7,n.goal=n.heading,n.flee=0,n.active=!1,n.away=0,n.effort=.74,n.left=3.5,n.coast=!1}function W_(n,e,t,i){const r={size:xt(95,137),heading:xt(-Math.PI,Math.PI),phase:xt(0,mr),fan:xt(0,mr),turn:0,bend:0,speed:xt(.22,.51),power:.59,tempo:xt(.86,1.13),depth:xt(.65,1.25),tone:xt(0,1),active:!0,away:0,spine:new Float32Array(fn*4)};r.moor=i%4===1,r.moor&&(r.tempo*=.74,r.size*=1.085);let s=-1;for(let a=0;a<32;a++){const o=xt(.07,.93)*n,l=xt(.09,.91)*e,c=Math.min(...t.map(f=>Math.hypot(o-f.x,l-f.y)));c>s&&(s=c,r.x=o,r.y=l)}return qf(r,!0),i>0&&i%7===0&&tl(r,n,e),el(r),r}function X_(n,e,t){for(const i of n){const r=i.x-e,s=i.y-t,a=Math.hypot(r,s),o=2.25*i.size;if(a>=o||!i.active)continue;const l=1-(a/o)**2;i.flee>l||(i.flee=l,i.escape=a<.07*i.size?i.heading+.76*Math.cos(i.fan):Math.atan2(s,r),i.goal=i.escape,i.left=.8+.62*l,i.coast=!1,i.effort=.42)}}function q_(n,e,t,i,r){for(const s of n){const a=s.size*s.speed*.55;s.aheadX=s.x+Math.cos(s.heading)*a,s.aheadY=s.y+Math.sin(s.heading)*a}for(const s of n){const a=s.x>=0&&s.x<=e&&s.y>=0&&s.y<=t;s.away=a?0:s.away+i,a&&(s.active=!0),(s.x<-s.size||s.x>e+s.size||s.y<-s.size||s.y>t+s.size)&&tl(s,e,t),(s.left-=i)<=0&&a&&qf(s);let o=ni(s.goal-s.heading)+Math.sin(s.fan*.33)*.13;if(a)for(const p of n){if(s===p)continue;const h=p.aheadX-s.x,M=p.aheadY-s.y,b=Math.hypot(p.aheadX-s.aheadX,p.aheadY-s.aheadY)/((p.size+s.size)*.6);if(b>1)continue;const y=ni(Math.atan2(M,h)-s.heading);Math.abs(y)<1.65&&(o-=(y<0?-1:1)*(1-b)*2.65)}else if(s.active){s.effort=.74,s.coast=!1;const p=s.x-Math.max(0,Math.min(e,s.x)),h=s.y-Math.max(0,Math.min(t,s.y));o=ni(Math.atan2(h,p)-s.heading)*Math.min(.75,s.away*.5)}else o=ni(s.goal-s.heading);const l=r?.f===s?r.edge:null,c=Math.min(s.x,e-s.x,s.y,t-s.y);if(a&&(l==="stay"||l==="soft")&&c<1.55*s.size){const p=ni(Math.atan2(t*.5-s.y,e*.5-s.x)-s.heading),h=Math.min(1,1.55-c/s.size)*(l==="soft"?.48:1);o=o*(1-h)+p*h}const f=s.flee||0,u=f?ni(s.escape-s.heading):0;f&&(o+=f*(3.6*u-.65*o),s.flee=Math.max(0,f-i*1.12)),s.turn=rs(s.turn,Tc(o*1.45,1.42+f*5),4.4+f*13,i),s.heading=ni(s.heading+s.turn*i),s.bend=rs(s.bend,Tc(s.turn*1.34,1.6),5,i);const d=Math.min(1,s.effort+Math.abs(s.turn)*.26+f);s.power=rs(s.power,.18+d*.83,4,i),s.phase=(s.phase+mr*(.36+d*1.18+f*1.84)*s.tempo*i)%mr,s.fan+=mr*(.87+.26*s.power)*s.tempo*i;const m=.055+.69*d**1.35*(1+.26*Math.sin(2*s.phase)),g=f*Math.max(0,Math.cos(u));s.speed=rs(s.speed,m+g*1.62,s.coast?1.14:2.75+f*8,i);let _=s.speed*s.size*i*(s.moor?.76:1);l==="stay"&&c<s.size&&(s.x<s.size&&Math.cos(s.heading)<0||e-s.x<s.size&&Math.cos(s.heading)>0||s.y<s.size&&Math.sin(s.heading)<0||t-s.y<s.size&&Math.sin(s.heading)>0)&&(_*=Math.max(0,(c/s.size-.27)/.73)),s.x+=Math.cos(s.heading)*_,s.y+=Math.sin(s.heading)*_,el(s)}}const xo=.524,ii=[[0,.006,.006,0],[.015,.042,.046,.004],[.05,.071,.076,.009],[.1,.088,.092,.015],[.17,.101,.114,.02],[.245,.115,.136,.021],[.305,.116,.142,.019],[.38,.105,.131,.012],[.48,.081,.099,.005],[.56,.053,.067,0],[.63,.032,.043,-.004],[.68,.025,.033,-.005],[.71,.004,.005,-.005]];function Ac(n){let e=0;for(;e<ii.length-2&&ii[e+1][0]<n;)e++;const t=ii[Math.max(0,e-1)],i=ii[e],r=ii[e+1],s=ii[Math.min(e+2,ii.length-1)],a=(n-i[0])/(r[0]-i[0]);return[1,2,3].map(o=>Yf(a,t[o],i[o],r[o],s[o]))}function Ms(n=!1){const e=[],t=[],i=[],r=[];function s(c,f,u,d){const m=e.length/3;for(let g=0;g<=u;g++)for(let _=0;_<=f;_++){const p=_/f,h=g/u;e.push(...d(p,h)),t.push(p,h),i.push(c);const M=m+g*(f+1)+_;g*_&&r.push(M-f-2,M-1,M,M-f-2,M,M-f-1)}}const a=[[.154,.005],[.35,.033],[.453,.067],[.422,.094],[.347,.114],[.23,.119],[.212,.143],[.25,.21],[.277,.307],[.253,.344],[.18,.322]],o=Math.PI;s(0,48,32,(c,f)=>{const u=.71*c,[d,m,g]=Ac(u);if(n){const _=Math.exp(-((u-.32)**2)/.051);return[u*(.91-.103*u),d*(1.1+.235*_)*Math.sin(f*2*o),g-m*(1+.17*_)*Math.cos(f*2*o)]}return[u,d*Math.sin(f*2*o),g-m*Math.cos(f*2*o)]});for(const c of[-1,1])s(1,16,20,(f,u)=>{if(n){const m=Math.min(9,Math.floor(u*10)),g=_=>Yf(u*10-m,a[Math.max(0,m-1)][_],a[m][_],a[m+1][_],a[Math.min(10,m+2)][_]);return[xo+f*g(0),c*(.018*u*(1-f)+f*g(1)+.036*f*(1-f)*Math.sin(o*u)),-.008+f*(.067*Math.sin(u*o*2-.94)+.011*Math.sin(7*u*o))]}const d=.168+.191*Math.sin(u*o*.6)**1.4-.04*u**9;return[.648+f*d,c*(.016*u+f*(.164*u**.87+.01*Math.sin(u*o))-.006),-.007+.03*u-f*.045*Math.cos(u*o)+.008*f*Math.sin(u*6*o)]}),s(2,12,14,(f,u)=>{if(n){const m=f*(.84+.16*Math.sin(u*o));return[.175+.044*u+m*(.121+.046*u),c*(.099+m*(.143-.119*u**1.6)),-.03-.024*f]}const d=f*(.74+.26*Math.sin(u*o)**.56);return[.195+.041*u+d*(.038+.162*u),c*(.084+d*(.141-.109*u*u)),-.028-.026*d+.016*Math.sin(o*u)]}),s(3,9,10,(f,u)=>[.394+.04*u+f*(.088+.031*u),c*(.031+f*(.092-.07*u*u)),-.056-.012*f]),s(4,12,14,(f,u)=>{const d=Math.sin(u*o);return n?[.09+.067*d*Math.cos(2*o*f),c*(.095+.065*d*Math.sin(2*o*f)),.043-.057*Math.cos(o*u)]:[.091+.024*d*Math.cos(2*o*f),c*(.08+.021*d*Math.sin(2*o*f)),.046-.022*Math.cos(o*u)]});s(5,22,5,(c,f)=>{const[,u,d]=Ac(.233+c*.338);return n?[.208+c*.28+f*.126*Math.sin(o*c),.023*f*Math.sin(o*c),d+u*(1+.16*(1-c))-.01+f*.085*Math.sin(o*c)**.65]:[.233+c*.338+f*.09*Math.sin(o*c),.024*f*Math.sin(o*c),d+u-.004+f*.072*Math.sin(o*c)**.65]});const l=new hn;return l.setAttribute("position",new Rt(e,3)),l.setAttribute("uv",new Rt(t,2)),l.setAttribute("part",new Rt(i,1)),l.userData.moor=n,l.setIndex(r),l.computeVertexNormals(),l}function Yf(n,e,t,i,r){return t+.5*n*(i-e+n*(2*e-5*t+4*i-r+n*(3*(t-i)+r-e)))}const Y_=`
  attribute float part;
  uniform vec4 spine[${fn}];
  uniform float fan;
  uniform float turn;
  uniform float phase;
  varying float region;
  varying vec2 st;
  varying vec3 rest, n;
  void main() {
    region = part;
    st = uv;
    rest = position;
    vec3 p = position;
    if (part == 2. || part == 3.) {
      float side = sign(p.y);
      float sweep = .42*sin(fan-uv.x*1.35+side*.18) - side*turn*.23;
      vec2 root = vec2(part == 2. ? .21 : .42, side*.075);
      float a = sweep*side*uv.x;
      p.xy = root + mat2(cos(a), sin(a), -sin(a), cos(a))*(p.xy-root);
      p.z += .027*cos(fan-uv.x)*uv.x;
    }
    #ifdef MOOR
      if(part==1.){
        float flutter=sin(phase-5.4*p.x+uv.y*2.8);
        p.y*=1.+.12*uv.x*flutter;
        p.z+=.029*uv.x*flutter;
      }
    #endif
    if (part == 1.) p.y += .014*uv.x*uv.x*sin(phase-6.*p.x+uv.y);
    float index = clamp(p.x,0.,.9999)*${fn-1}.;
    vec4 b = mix(spine[int(index)],spine[int(index)+1],fract(index));
    #ifdef MOOR
      if(part==1.){
        // The broad web bends more gently than the centreline. Project
        // each ray from the tail root so the inner lobe survives turns.
        const float pivot=${xo}*${fn-1}.;
        vec4 root=mix(spine[int(pivot)],spine[int(pivot)+1],fract(pivot));
        vec2 axis=normalize(mix(root.zw,b.zw,.37));
        b.xy=mix(b.xy,root.xy+axis*(p.x-${xo}),.7);
        b.zw=axis;
      }
    #endif
    mat2 rot = mat2(b.z,b.w,-b.w,b.z);
    p.xy = b.xy + rot*vec2(0.,p.y);
    n = normalMatrix*vec3(rot*normal.xy,normal.z);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,$f=`
  vec3 lacquer(float light,float gloss,float rim,float belly,float flecks,float tone){
    vec3 c=mix(vec3(.046,.037,.074),vec3(.19,.177,.25),light*light);
    c+=vec3(.06,.036,.01)*tone;
    c+=vec3(.28,.17,.085)*belly;
    c+=vec3(.185,.175,.165)*flecks*(.32+light);
    c+=vec3(.163,.176,.22)*pow(gloss,8.)+vec3(.147,.156,.185)*pow(gloss,68.);
    return c+vec3(.24,.172,.145)*rim;
  }
  vec3 veil(float r,float ray){
    return mix(vec3(.058,.043,.088),vec3(.205,.173,.246),smoothstep(.41,1.,r))
      +vec3(.158,.137,.17)*ray+vec3(.098,.064,.065)*smoothstep(.94,1.,r);
  }
`,$_=`
  ${$f}
  uniform float tone;
  varying float region;
  varying vec2 st;
  varying vec3 rest, n;
  const float pi = 3.14159265;
  void main() {
    vec3 normal = normalize(n);
    if(normal.z<0.) normal=-normal;
    vec3 light = normalize(vec3(-.42,.51,.81));
    float diffuse = max(0.,dot(normal,light));
    float shine = max(0.,dot(normal,normalize(light+vec3(0.,0.,1.))));
    vec3 red = mix(vec3(.98,.123,.018),vec3(1.,.36,.012),tone);
    vec3 col;
    float alpha=1.;
    float x=rest.x;
    if(region==0.) {
      float rim = 1.-normal.z;
      #ifdef PORTRAIT
        float cheek = 1.-smoothstep(-.104,.012,rest.z);
      #else
        float cheek = smoothstep(.72,1.,abs(st.y-.5)*3.9);
      #endif
      float gill = x-.197+.045*pow(abs(rest.y)*9.,2.);
      float scales = smoothstep(.17,.27,x)*(1.-smoothstep(.49,.67,x));
      vec2 tile=vec2(x*31.,st.y*25.);
      tile.x+=mod(floor(tile.y),2.)*.5;
      vec2 q=fract(tile)-.5;
      float arc=q.x+q.y*q.y*.92;
      float edge=smoothstep(.18,.32,arc)*(1.-smoothstep(.32,.48,arc));
      float glint=.5+.5*sin(floor(tile.x)*96.+floor(tile.y)*13.);
      col = mix(red,vec3(1.,.54,.065),smoothstep(.03,.12,abs(rest.y))*.59);
      col += vec3(.02,.12,.055)*scales*(edge*(.45+.65*glint)+q.x*.37);
      col = mix(col,vec3(1.,.82,.60),.6*cheek);
      col *= .58+.41*diffuse+.062*normal.z;
      col += vec3(.09,.071,.018)*pow(diffuse,5.);
      col *= 1.-.23*exp(-abs(gill)*155.)*smoothstep(.034,.096,abs(rest.y));
      col += vec3(.12,.12,.045)*exp(-abs(gill+.014)*180.)*rim;
      col *= 1.-vec3(.19,.47,.38)*scales*exp(-abs(rest.y)*41.);
      col += vec3(.035,.094,.005)*exp(-abs(x-.086)*25.);
      col += vec3(.52,.58,.45)*(pow(shine,26.)*.32+pow(shine,185.)*.48)
             *(.74+scales*glint*.55);
      col += vec3(.14,.08,.025)*exp(-abs(x-.025)*170.);
      #ifdef PORTRAIT
        col += vec3(.13,.126,.084)*cheek;
        col += vec3(.13,.095,.05)*scales*edge*glint;
        float lip = rest.z+.005+2.7*x*x;
        col *= 1.-.48*exp(-abs(lip)*355.)*(1.-smoothstep(.016,.058,x));
      #endif
      #ifdef MOOR
        col=lacquer(diffuse,shine,rim*rim,cheek,scales*edge*glint,tone);
        col*=1.-.31*smoothstep(.038,.091,abs(rest.y))*exp(-abs(gill)*165.);
      #endif
    } else if (region==4.) {
      #ifdef PORTRAIT
        float d = length(rest.xz-vec2(.086,.043))*23.;
      #else
        float d = length((rest.xy-vec2(.088,sign(rest.y)*.088))*vec2(45.,59.));
      #endif
      col = mix(vec3(.079,.037,.011),vec3(1.,.57,.065),smoothstep(.48,.63,d));
      col = mix(col,red,smoothstep(.77,.99,d));
      #ifdef MOOR
        // The iris points outwards. From above only the dark domes and
        // a thin reflection at the outside edge of each eye are visible.
        float flank=smoothstep(.144,.16,abs(rest.y));
        col=mix(vec3(.052,.034,.074),vec3(.19,.168,.225),diffuse);
        col*=1.-.56*flank;
        col+=vec3(.105,.108,.139)*pow(shine,7.)+vec3(.19,.18,.17)*pow(shine,54.);
        col+=vec3(.22,.125,.059)*flank*exp(-abs(rest.x-.071)*64.);
      #else
        col += vec3(.97)*pow(shine,34.);
      #endif
      #ifdef PORTRAIT
        col += vec3(1.)*(1.-smoothstep(.003,.008,length(rest.xz-vec2(.077,.053))));
      #endif
    } else {
      float r = st.x;
      float v = st.y;
      float rays = (v+.035*sin(v*pi)*r)*(region == 1. ? 12. : 10.);
      float ribs = pow(.5+.5*cos(rays*2.*pi),3.)*(1.-smoothstep(.23,.9,fwidth(rays)));
      float lobe = smoothstep(.29,.93,r+v*.09);
      col = mix(red,vec3(1.,.56,.18),lobe);
      col = mix(col,vec3(1.,.953,.90),smoothstep(.58,1.,r)*.81);
      col += vec3(.12,.18,.09)*ribs;
      alpha = (.88-.47*lobe+.16*ribs)*(region==3. ? .76 : 1.);
      if(region==1.) {
        alpha+=.14*(1.-r);
        col += .051*cos(18.85*v+.6*r);
      }
      if(region==5.) {
        col = mix(red*.72,vec3(1.,.64,.08),v*v+.13*sin(st.x*97.));
        alpha = .92;
      }
    }
    #ifdef MOOR
      if(region!=0. && region!=4.){
        vec2 rv=region==5.?st.yx:st;
        float ray=pow(.5+.5*cos(69.115*(rv.y+.04*sin(rv.y*pi)*rv.x)),3.);
        col=veil(rv.x,ray);
        col+=vec3(.072,.055,.08)*sin(rv.y*16.+rv.x)*rv.x;
        alpha=min(1.,alpha+.305);
      }
    #endif
    gl_FragColor=vec4(col,clamp(alpha,0.,1.));
  }
`;function Z_(n,e){const t=new Ct({defines:n.userData.moor?{MOOR:1}:{},uniforms:{spine:{value:e.spine},fan:{value:0},turn:{value:0},phase:{value:0},tone:{value:e.tone}},vertexShader:Y_,fragmentShader:$_,side:It,transparent:!0,forceSinglePass:!0}),i=new gt(n,t);return i.frustumCulled=!1,i.scale.setScalar(e.size),i.renderOrder=e.depth,i}function K_(){const n=[],e=[],t=[],i=[];function r(a,o,l,c,f,u,d,m=0,g=18,_=12){const p=e.length,h=Math.cos(m),M=Math.sin(m);for(let b=0;b<=_;b++){const y=(b/_-.5)*Math.PI;for(let C=0;C<=g;C++){const P=C/g*Math.PI*2,A=Math.cos(y)*Math.cos(P),L=Math.cos(y)*Math.sin(P),E=Math.sin(y);let v=f*A,w=u*L,I=d*E;if(a<=2){const W=1+.014*Math.cos(22*P)*Math.max(0,A);if(v*=W,w*=W*(1+.113*A),a===0){const U=Math.exp(-170*L*L)+.54*Math.exp(-135*(Math.abs(L)-.48)**2);I=E<0?I*.29:I*(.92+.075*A)+.015*U*E}}else if(a===4){const W=Math.max(0,-A)**3;v-=.025*W*(1+.49*E),w*=1+.19*A-.24*W,I=I*(1-.28*W)+.006*W-.008*E*E}else a===9&&(w*=1-A*.68,I*=1-A*.68);n.push(o+v*h-w*M,l+v*M+w*h,c+I),t.push(A,L,E),e.push(a);const O=p+b*(g+1)+C;b*C&&i.push(O-g-2,O-g-1,O,O-g-2,O,O-1)}}}r(0,.427,0,.002,.3,.212,.154,0,64,26),r(1,.427,0,-.021,.305,.217,.037,0,64,12),r(2,.411,0,-.057,.271,.184,.048),r(3,.17,0,-.007,.153,.063,.057),r(4,.066,0,.029,.105,.082,.076,0,40,28),r(9,.701,0,-.045,.127,.029,.025);for(const a of[-1,1]){r(5,.009,a*.052,.048,.025,.023,.023,0,24,16);for(const o of[!0,!1]){const l=o?6:7,c=o?.225:.595,f=o?-1:1,u=a*f;r(l,c,a*.174,-.051,.047,.113,.043,-u*.32),r(l,c+f*.048,a*.262,-.063,.061,.086,.03,-u*.51);for(let d=-1;d<=1;d++){const m=c+f*(.086+.032*d),g=a*(.311-.016*d-.011*d*d);r(l,m,g,-.069,.019,.041,.015,-u*(.57+d*.25),10,8),r(l+.25,m+f*(.018+d*.007),g+a*.031,-.072,.006,.022,.007,-u*(.57+d*.25),8,6)}}}const s=new hn;return s.setAttribute("position",new Rt(n,3)),s.setAttribute("unit",new Rt(t,3)),s.setAttribute("part",new Rt(e,1)),s.setIndex(i),s.computeVertexNormals(),s}const j_=`
  attribute float part;
  attribute vec3 unit;
  varying vec3 q,n;
  varying float kind;
  uniform float phase,alert;
  #ifdef BAG
    uniform vec4 neighbours[18];
    varying vec3 contact;
  #endif
  void main(){
    vec3 p=position,N=normal;
    kind=part;q=unit;
    if(part>=3. && part<=5.){
      float head=.012*cos(phase*2.)*(1.-alert)+alert*.048;
      p.x+=head;
      p.z+=.006*sin(phase*2.)+.033*alert;
      if(part==5.){
        p+=unit*.017*alert;
        p.x-=.011*alert;
      }
    }else if(part>=6. && part<8.){
      float side=sign(p.y);
      bool front=part<7.;
      vec2 root=vec2(front?.244:.577,side*.129);
      float stroke=side*(front?1.:-1.)*sin(phase-(abs(p.y)-.16)*2.4);
      float a=-side*(.65*stroke*(1.-alert)+alert*(front?.31:.56));
      mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
      p.xy=root+rot*(p.xy-root);
      N.xy=rot*N.xy;
      p.z+=.036*side*cos(phase)*(front?1.:-1.)*(1.-alert);
    }else if(part==9.)p.y+=.021*sin(phase);
    n=normalMatrix*N;
    #ifdef BAG
      vec3 world=(modelMatrix*vec4(p,1.)).xyz;
      float gap=1.;
      for(int i=0;i<18;i++){
        vec4 body=neighbours[i];
        gap=min(gap,length(world-body.xyz)-body.w);
      }
      float depth=-.36*world.x*world.x-.48*world.y*world.y-world.z;
      contact=vec3(gap,depth,world.x-.34*world.y);
      world.z+=min(0.,depth)*.74;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    #else
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    #endif
  }
`,Q_=`
  varying vec3 q,n;
  varying float kind;
  #ifdef BAG
    uniform float pressure;
    varying vec3 contact;
  #endif
  uniform float alert,opacity,lid;
  uniform vec2 gaze;
  void main(){
    vec3 N=normalize(n);
    if(N.z<0.)N=-N;
    vec3 L=normalize(vec3(-.48,.82,.73));
    float sun=clamp(.62+.44*dot(L,N),.12,1.);
    float gloss=max(0.,dot(N,normalize(L+vec3(0.,0.,1.))));
    vec3 lime=vec3(.865,.734,.412);
    vec3 green=vec3(.236,.346,.193);
    vec3 c=green;
    if(kind==0.){
      // Staggered rows of hexagonal scutes and a ring of marginal plates.
      vec2 p=q.xy*vec2(2.64,1.94);
      vec2 unit=vec2(1.,1.73205);
      vec2 a=mod(p+.5*unit,unit)-.5*unit;
      vec2 b=mod(p,unit)-.5*unit;
      vec2 d=dot(a,a)<dot(b,b)?a:b;
      vec2 f=abs(d);
      float h=max(f.x,dot(f,vec2(.5,.866)));
      float r=length(q.xy);
      float id=sin(dot(p-d,vec2(6.7,8.3)));
      float seam=.5-h;
      if(r>.868)seam=.21*abs(fract(atan(q.y,q.x)*3.5014)-.5);
      seam=min(seam,abs(r-.868)*2.3);
      float rings=.5+.5*cos(h*53.+id+sin(d.y*21.));
      c=mix(vec3(.104,.16,.092),vec3(.51,.478,.218),.33+.226*id+.146*rings+.32*(1.-h));
      c+=vec3(.091,.066,.001)*smoothstep(.82,.97,r);
      c=mix(c,vec3(.72,.589,.289),.43*(1.-smoothstep(.033,.075,seam)));
      float aa=min(.075,.44*fwidth(seam));
      c*=.48+.52*smoothstep(.008-aa,.035+aa,seam);
      c+=vec3(.16,.165,.141)*pow(gloss,9.);
      c+=vec3(.06,.042,.017)*exp(-abs(q.y)*43.);
      c*=1.-.16*smoothstep(.66,.9,r);
    }else if(kind==1.)c=mix(vec3(.195,.145,.052),lime*.84,smoothstep(-.21,.51,q.z));
    else if(kind==2.)c=mix(vec3(.64,.394,.128),vec3(.99,.812,.49),-q.z);
    else if(kind==5.){
      vec2 d=(N.xy-gaze)*(.81+.54*alert);
      float r=length(d);
      c=mix(vec3(.8,.62,.23),vec3(1.,.99,.88),alert);
      c=mix(c,vec3(.206,.104,.025),1.-smoothstep(.56,.61,r));
      c=mix(c,vec3(.045,.038,.037),1.-smoothstep(.395,.47,r));
      c+=vec3(1.3)*(1.-smoothstep(.08,.15,length(d-vec2(-.15,.17))));
      c+=vec3(.67)*(1.-smoothstep(.028,.07,length(d-vec2(.17,-.11))));
      c=mix(c,green,smoothstep(.63+.33*alert,.88+.19*alert,length(N.xy)));
      c=mix(c,green,smoothstep(lid-.06,lid+.02,N.y));
    }else if(kind==4.){
      float cheek=smoothstep(.41,.78,abs(q.y));
      float trail=q.z-.128*q.x-.032*sin(7.*q.x);
      c=mix(green,vec3(.129,.191,.123),smoothstep(.47,1.,q.z));
      float stripes=min(abs(trail+.105),abs(trail-.494)*1.28);
      c=mix(c,lime,.88*cheek*(1.-smoothstep(.021,.081,stripes)));
      float temple=abs(abs(q.y)-(.57+.092*sin(5.*q.x)+.08*q.x));
      c=mix(c,lime,.38*smoothstep(.51,.83,q.z)*(1.-smoothstep(.012,.053,temple)));
      float ear=length((vec2(q.x,trail)-vec2(.17,.21))*vec2(.28,1.));
      c=mix(c,vec3(.865,.426,.126),cheek*(1.-smoothstep(.061,.139,ear)));
      c=mix(c,vec3(.952,.832,.509),1.-smoothstep(-.55,-.327,q.z));
      float mouth=q.z+.259+mix(-.09,.204,alert)*q.y*q.y;
      float opening=length(vec2(q.y*1.19,mouth/(.038+.296*alert)));
      if(q.x<0.){
        c+=vec3(.32,.16,.044)*alert*exp(-abs(opening-1.13)*9.);
        vec3 inner=mix(vec3(.18,.043,.021),vec3(.67,.218,.114),smoothstep(.32,.59,-q.z));
        c=mix(c,inner,1.-smoothstep(.86,1.06,opening));
      }
      float nostril=length(vec2(abs(q.y)-.195,q.z-.137));
      if(q.x<0.)c*=.4+.6*smoothstep(.026,.062,nostril);
    }else{
      float stripe=kind==3.?abs(sin(9.*q.z-.88*q.x)):abs(sin(q.x*6.+q.y));
      float mottling=.5+.5*cos(q.x*23.)*sin(18.*q.y+q.x*4.);
      c=mix(vec3(.183,.261,.147),lime,.21*smoothstep(.82,.97,stripe)+.105*mottling);
      if(fract(kind)>.1)c=lime;
    }
    c*=sun;
    c+=vec3(.51,.49,.39)*(kind==5.?1.:.43)*pow(gloss,38.);
    c+=vec3(.19,.16,.08)*pow(1.-N.z,3.);
    #ifdef BAG
      float occlusion=1.-smoothstep(-.01,.034,contact.x);
      float rear=smoothstep(.012,.163,contact.y);
      float touch=1.-smoothstep(-.004,.015,contact.y);
      float streak=pow(.5+.5*cos(contact.z*75.),12.);
      c*=1.-pressure*min(.8,.46*occlusion+.39*rear)*vec3(.8,1.,1.);
      c+=pressure*vec3(.139,.035,.009)*rear;
      c=mix(c,vec3(.942,.99,1.),touch*pressure*(.10+.19*streak));
    #endif
    gl_FragColor=vec4(c,opacity);
  }
`;function nl(n=K_()){const e=new Ct({vertexShader:j_,fragmentShader:Q_,uniforms:{phase:{value:0},alert:{value:0},gaze:{value:new tt},lid:{value:1.2},opacity:{value:1}},side:It,transparent:!0,forceSinglePass:!0}),t=new gt(n,e);return t.frustumCulled=!1,t}function J_(){const n=nl();n.visible=!1,n.renderOrder=2;let e=2.5,t=1,i,r,s,a=0;function o(){t<1||(i=.25+.5*Math.random(),r=.25+.5*Math.random(),s=Math.random()<.5?1:-1,t=0)}function l(f,u,d,m){if(t>=1&&(e-=f)<=0&&o(),n.visible=t<1,!n.visible)return;a+=f*6.8;const g=u+246,_=(r-i)*d,p=Math.hypot(g,_);let h=f*(1+.16*Math.sin(a*2))/Math.max(4.6,p/247);const M=(1-t)*g-123;m==="stay"&&(h*=Math.min(1,Math.max(0,(M-46)/180))),m==="soft"&&(h*=Math.min(1,Math.max(.38,M/213))),t+=h;const b=Math.atan2(_,s*g)+Math.PI+.058*Math.sin(a-.48);n.material.uniforms.phase.value=a,n.scale.setScalar(128),n.rotation.z=b,n.position.set(u*.5+s*(t-.5)*g-52*Math.cos(b),d*i+t*_-52*Math.sin(b),173),t>=1&&(e=19+Math.random()*18)}function c(){n.visible=!1,t=1,e=19+Math.random()*18}return{mesh:n,enter:o,update:l,caught:c}}const Mo=["morning","noon","sunset","night"],ev={3:"morning",60:"noon",128:"sunset",200:"night"};function tv(n="",e="noon"){const t=new URLSearchParams(n),i=Mo.indexOf(t.get("phase")??e);let r=i<0?1:i;const s=t.get("cycle")==="16"?240:60;let a=t.get("cycle")==="fast";const o=new Float32Array(4);function l(c,f=!1){r=(r+c/(f||a?12:s))%4;const u=Math.floor(r),d=Math.min(1,Math.max(0,(r-u-.1)/.8)),m=d*d*(3-2*d);return o.fill(0),o[u]=1-m,o[(u+1)%4]=m,o}return{weights:l(0),advance:l,get phase(){return Mo[o.indexOf(Math.max(...o))]},toggleSpeed(){a=!a}}}const nv=`
  // A sparse field of warm lights, with a different drift and pulse per cell.
  float fireflies(vec2 p,float t){
    vec2 grid=p/254.;
    vec2 id=floor(grid);
    vec3 rnd=fract(vec3(id.xyx)*vec3(.1031,.1030,.0973)+.37);
    rnd+=dot(rnd,rnd.yzx+33.33);
    rnd=fract((rnd.xxy+rnd.yzz)*rnd.zyx);
    float phase=rnd.z*34.;
    vec2 pos=.29+.42*rnd.xy+.12*vec2(sin(t*.34+phase),cos(t*.49+phase*2.));
    vec2 d=(fract(grid)-pos)*254.;
    float r=dot(d,d);
    float pulse=smoothstep(.05,.94,sin(phase+t*(.75+.46*rnd.y)));
    return pulse*(1.2*exp(-r*.20)+.39*exp(-r*.022)+.09*exp(-r*.003));
  }

  vec3 skyLight(vec3 waterColor,vec4 fishColor,vec2 p,vec2 drift,float flux,float soft,float rings){
    float dawn=day.x, dusk=day.z, night=day.w;
    float y=coord.y;
    vec2 q=coord+(drift*4.+soft*3.)/size;
    // Low sunlight through the trees, broken up into shafts by the swell.
    float axis=q.x-.32*q.y;
    float mist=smoothstep(-.3,1.13,y-.35*coord.x+.09*soft);
    float beams=.52+.24*sin(21.*axis+soft*.42)+.14*cos(43.*axis)+.10*sin(71.*axis);
    float sun=mist*(.54+.69*beams);
    float west=1.-smoothstep(.0,.95,length((q-vec2(.74,1.))*vec2(1.34,.88)));
    float moon=1.-smoothstep(.0,.83,length((q-vec2(.31,.84))*vec2(1.4,.8)));
    // The bed receives a much stronger cast than the scales.
    vec3 bedLight=waterColor*(day.y
      +dawn*vec3(.83,1.02,.86)
      +dusk*vec3(.85,.54,.64)
      +night*vec3(.14,.27,.435));
    float uncovered=1.-fishColor.a;
    bedLight+=uncovered*(dawn*(vec3(.035,.014,.026)+sun*vec3(.35,.125,.08))
             +dusk*(vec3(.17,.016,.044)+west*vec3(.52,.25,-.056))
             +night*(vec3(.015,.003,.065)+moon*vec3(.045,.147,.155)));
    bedLight+=uncovered*(flux-.126)*(dusk*vec3(.23,.065,.02)+night*vec3(.041,.072,.112));
    vec3 scales=fishColor.rgb*(day.y
      +dawn*vec3(1.,1.01,.93)
      +dusk*vec3(1.,.81,.70)
      +night*vec3(.79,.78,.93));
    scales+=fishColor.a*(dawn*sun*vec3(.073,.064,.02)
      +dusk*west*vec3(.109,.044,.016)+night*vec3(.005,.011,.043));
    // Cool reflected light on the dark fins and shell.
    float dark=1.-smoothstep(.20,.44,fishColor.r);
    scales+=fishColor.a*night*dark*vec3(.018,.039,.063);
    vec3 lit=bedLight+scales;
    // Compress a second view of the moving light field into horizontal
    // glints. The reflected path narrows toward the far side of the pond.
    vec2 wave=p+drift*4.+vec2(54.*soft,6.*soft);
    vec2 waveUV=wave*vec2(.00063,.0046)+vec2(.15,.009*time);
    vec2 crossUV=wave*vec2(.0011,-.0071)+vec2(.23,.018*time);
    float crest=texture2D(light,abs(fract(.5*waveUV)*2.-1.)).r;
    float chop=texture2D(light,abs(fract(.5*crossUV)*2.-1.)).r;
    float broken=smoothstep(.30,.78,crest+.76*chop+.055*drift.x);
    float shine=.12+1.06*broken+.13*smoothstep(.27,.52,flux);
    float spread=mix(.18,.057,y);
    float e=(q.x-.74-.012*soft)/spread;
    float m=(q.x-.31+.021*soft)/spread;
    vec3 reflection=vec3(1.,.84,.57)*exp(-e*e)*dusk
                   +vec3(.61,.85,1.)*exp(-m*m)*night*.92
                   +vec3(.98,1.,.85)*sun*dawn*.36;
    lit+=reflection*shine*(.18+.82*y)*(1.-.72*fishColor.a);
    if(night>0.)lit+=vec3(1.,.94,.36)*night*night*fireflies(p,time);
    return lit+vec3(.050,.071,.076)*rings*night;
  }
`;function iv(n,e){const t=new Ct({uniforms:{size:n,time:e,texelArea:{value:1}},transparent:!0,blending:Aa,depthTest:!1,depthWrite:!1,side:It,forceSinglePass:!0,vertexShader:`
      uniform float time;
      uniform vec2 size;
      varying vec2 ray;
      vec2 wave(vec2 dir, float len, float speed, float strength) {
        vec2 d = normalize(dir);
        float k = 6.283185/len;
        return d * (strength/k)*sin(dot(ray,d)*k+time*speed);
      }
      void main() {
        ray=position.xy*(size+160.);
        vec2 offset =
          wave(vec2(1.,.8),265.,.37,.31)
        + wave(vec2(.7,-1.),214.,-.49,.39)
        + wave(vec2(.27,1.),182.,.53,.36)
        + wave(vec2(-1.,.08),155.,-.57,.37)
        + wave(vec2(.9,-.4),129.,.64,.24)
        + wave(vec2(-.38,1.),111.,-.72,.22)
        + wave(vec2(1.,.4),94.,-.84,.23)
        + wave(vec2(.8,1.),78.,.94,.16)
        + wave(vec2(.05,1.),63.,-.86,.12)
        + wave(vec2(-1.,.73),48.,1.17,.08);
        gl_Position=vec4(2.*(ray+offset)/size,0.,1.);
      }`,fragmentShader:`
      uniform float texelArea;
      varying vec2 ray;
      void main(){
        vec2 a=dFdx(ray), b=dFdy(ray);
        float flux=abs(a.x*b.y-a.y*b.x)/texelArea;
        gl_FragColor=vec4(vec3(min(.64,flux*.105)),1.);
      }`});return new gt(new gi(1,1,310,200),t)}function rv(n,e,t,i,r,s){const a=Array.from({length:4},()=>new q(0,0,-4)),o=new Ct({uniforms:{size:n,time:e,day:{value:s},bed:{value:t},fish:{value:i},light:{value:r},ripples:{value:a},pixels:{value:1}},depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 coord;
      void main(){ coord=uv; gl_Position=vec4(position.xy*2.,0.,1.); }`,fragmentShader:`
      uniform sampler2D bed,fish,light;
      uniform float time,pixels;
      uniform vec2 size;
      uniform vec3 ripples[4];
      uniform vec4 day;
      varying vec2 coord;
      ${nv}
      void main(){
        vec2 p=coord*size;
        float t=time;
        // Low amplitude refraction keeps the sand quiet and the fish legible.
        vec2 w=vec2(sin(.029*p.y+.018*p.x+.73*t)+sin(.049*p.x-.98*t),
                    sin(.037*p.x-.011*p.y+.9*t)+sin(.055*p.y-.63*t));
        vec2 drift=.58*w;
        float rings=0.;
        for(int i=0;i<4;i++) {
          vec3 r=ripples[i];
          float age=t-r.z;
          if(age>=0. && age<2.7) {
            vec2 d=p-r.xy;
            float l=length(d);
            float phase=l-(i<2?68.:117.)*age;
            float weight=(1.-smoothstep(.25,2.7,age))*smoothstep(0.,i<2?.34:.11,age)
                         *exp(-.00165*phase*phase);
            if(i>=2)weight*=1.55;
            float shape=cos(.42*phase);
            rings+=weight*(shape+.35*cos(.84*phase));
            drift+=d/max(1.,l)*weight*shape*3.;
          }
        }
        vec2 uv=coord+drift/size;
        // Mirror across the NW-SE diagonal in portrait. This preserves
        // the direction of sunlight as well as the shapes of the stones.
        vec2 bedUV = size.x < size.y ? 1.-uv.yx : uv;
        float fit = (max(size.x,size.y)/min(size.x,size.y))/(1672./941.);
        bedUV = .5 + (bedUV-.5)*min(vec2(1.),vec2(fit,1./fit));
        vec3 floorColor=texture2D(bed,bedUV).rgb;
        vec2 delta=vec2(1.55)/size;
        float flux=(texture2D(light,uv+delta).r+texture2D(light,uv-delta).r+
                   texture2D(light,uv+vec2(delta.x,-delta.y)).r+
                   texture2D(light,uv+vec2(-delta.x,delta.y)).r)*.25;
        float edge=dot(coord-.5,coord-.5);
        float soft=.55*sin(.008*p.x+.013*p.y+.25*t)+.45*cos(.012*p.y-.21*t);
        floorColor*=vec3(.99,.987,1.)*(.997+.022*soft-.17*edge);
        floorColor+=vec3(.32,.25,.192)*(flux-.126);
        floorColor+=vec3(.049,.018,.009);
        vec2 shadowOffset=vec2(10.,-17.)+vec2(10.,-4.)*day.x-vec2(29.,6.)*day.z+vec2(-4.,6.)*day.w;
        vec2 shadow=coord+(drift-shadowOffset)/size;
        float level=max(1.,log2(8.*pixels));
        float occlusion=textureLod(fish,shadow,level).a;
        vec2 inset=min(shadow,1.-shadow)*size;
        occlusion*=smoothstep(-2.,6.,min(inset.x,inset.y));
        floorColor*=1.-vec3(.45,.32,.27)*occlusion;
        vec4 animal=textureLod(fish,coord+.32*drift/size,0.);
        animal.rgb+=animal.a*(.055*flux+.009*soft);
        vec3 color=floorColor*(1.-animal.a)+animal.rgb;
        color+=vec3(.12,.11,.098)*rings;
        // Keep the full noon composite. Re-light its visible water and
        // rings separately from the premultiplied fins and scales.
        if(day.y<1.)color=skyLight(color-animal.rgb,animal,p,drift,flux,soft,rings);
        gl_FragColor=vec4(color,1.);
      }`});return new gt(new gi,o)}function Ir(n){for(const e of n.querySelectorAll("button,a[href],input,select,.sheet-content"))e.tabIndex=-1}function Zf(n){Ir(n),n.open||n.showModal(),n.focus({preventScroll:!0})}window.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||n.target.closest?.("#device-check"))return;const e=n.key==="Tab"&&document.querySelector("#results:not([hidden]).has-sister-game:has(nav.finished) .sister-game a");if(e&&document.activeElement!==e){n.preventDefault(),e.focus();return}if(!n.target.closest?.(".sister-game")){if(n.key==="Tab"){n.preventDefault(),n.stopPropagation();return}(n.key==="Enter"||n.key===" ")&&n.target.closest?.("button,a[href],[type=checkbox]")&&n.preventDefault()}},!0);const il=n=>n>1e3;function rl(n,e=0){return il(n)?"closed":n>=1e3?"silence":n>=750?"fingers":n>=500?"hold":n>=300?"still":n>=200?"away":n>=128?"business":e>=3&&e*3>=n?"turtles":n>=60?"second":n>=20?"skill":n>=8?"bravo":n>=4?"busy":n===1?"care":n===0?"empty":"bag"}function sv(n,e,t){return il(n)?F.lines.closed:Object.hasOwn(F.lines,t)?F.lines[t]:e||F.lines.silence}function sl(n,e=0){return F.lines[rl(n,e)]}const{TypingSession:Rc}=Tn;function Cc(n,e){for(const t of e)if(n.isComplete()||n.input(t)==="miss")return null;return n}const Ii=n=>n.f?.x??0;function av(){const n=new WeakMap,e=[];let t=[],i="",r=0,s=0;function a(m){return n.has(m)||n.set(m,new Rc(m.word.reading)),n.get(m)}function o(m=0){const g=e.splice(0,Math.max(0,e.length-m));for(const _ of g)_&&_.missCount++;s+=g.length}function l(){o(),t.length&&(i=""),t=[]}function c(m){t=t.filter(g=>g!==m),t.length||(o(),i=""),n.delete(m)}function f(m){return c(m),t=[],m}function u(m,g){i=(i+m).slice(-32),e.push(t.length===1?a(t[0]):null);let _=null,p=0;function h(M,b,y,C){(!_||Ii(M)<Ii(_.t)||Ii(M)===Ii(_.t)&&(y>_.len||y===_.len&&C&&!_.continuing))&&(_={t:M,next:b,len:y,continuing:C})}for(const M of g){const b=a(M),y=!t.includes(M),C=t.length&&y,P=y&&b.typedRomaji()&&!b.isComplete();for(let A=i.length;A>=(C?1:2);A--){const L=i.slice(-A);if(P){const v=Cc(b.clone(),L);if(v){A>1?h(M,v,A,!0):v.isComplete()||(p=Math.max(p,1));break}}const E=Cc(new Rc(M.word.reading),L);if(E){if(A===1||E.progress()<b.progress()){C&&!E.isComplete()&&(p=Math.max(p,A));continue}h(M,E,A,!1);break}}}return _?(o(t.includes(_.t)?1:_.len),r+=e.length,e.length=0,n.set(_.t,_.next),t=[_.t],i=_.next.typedRomaji(),_.next.isComplete()?f(_.t):"typing"):(o(p),e.length?"pending":"miss")}function d(m,g){const _=m.toLowerCase();for(const h of t)g.includes(h)||c(h);if(!g.length)return"idle";const p=(t.length?t:g).filter(h=>a(h).currentKeys().has(_)).sort((h,M)=>Ii(h)-Ii(M));if(!p.length)return u(_,g);o(),i=t.length?(i+_).slice(-32):_,r++;for(const h of p)if(a(h).input(_)==="complete")return f(h);return t=p,"typing"}return{press:d,session:a,cancel:l,remove:c,settlePendingSwitch:o,get active(){return t},get selected(){return t.length===1?t[0]:null},get pending(){return e.length},get correct(){return r},get misses(){return s},get accuracy(){return r+s?Math.round(1e3*r/(r+s))/10:0}}}const{firstKeys:ov,TypingSession:lv,lists:cv}=Tn;function fv(n){const e=[];function t(i){i.isComplete()&&e.push(i.typedRomaji());for(const r of i.currentKeys()){const s=i.clone();s.input(r),t(s)}}return t(new lv(n)),e}function Kf(n){return n.split(/[　\n]/).map(e=>{const[t,i]=e.split(" ");return{title:t,reading:i,initials:[...ov(i)],get forms(){return fv(i)}}})}const jf=Object.fromEntries(Object.entries(cv).map(([n,e])=>[n,Kf(e)])),uv=Kf(Tn.extra),ha=[...Object.values(jf).flat(),...uv],yo={auto:{label:F.lengths.auto,example:F.autoExample},short:{label:F.lengths.short,example:Tn.examples.short,list:ha.filter(n=>n.reading.length===2)},medium:{label:F.lengths.medium,example:Tn.examples.medium,list:ha.filter(n=>[3,4].includes(n.reading.length))},long:{label:F.lengths.long,example:Tn.examples.long,list:ha.filter(n=>n.reading.length>=5&&n.reading.length<=7)}};function hv(){const n=[];return(e,t,i="auto")=>{const r=dv(e,t,n,i);return r&&(n.push(r),n.length>128&&n.shift()),r}}function dv(n,e,t,i="auto"){const r=yo[i]?.list??jf[n],s=new Set(e.flatMap(f=>f.word.initials)),a=new Set(e.map(f=>f.word.reading)),o=new Set(t.map(f=>f.reading)),l=r.filter(f=>!a.has(f.reading)&&!o.has(f.reading));let c=l.filter(f=>f.initials.every(u=>!s.has(u)));return c.length||(c=l.filter(f=>!e.some(u=>u.word.reading[0]===f.reading[0]))),c.length||(c=l.length?l:r.filter(f=>!a.has(f.reading))),c[Math.floor(Math.random()*c.length)]}function pv(n=crypto.getRandomValues(new Uint32Array(1))[0]){const e=[],t=av();function i(s,a){const o=t.press(s,a);return typeof o=="object"&&e.push(o.id),o}function r(){const s=e.length,a=e.filter(l=>l===4).length,o=sl(s,a);return{order:[...e],trio:!0,seed:n,line:o,remark:rl(s,a),typingLanguage:Rr,correct:t.correct,accuracy:t.accuracy}}return{press:i,record:r,settlePendingSwitch:t.settlePendingSwitch,cancel:t.cancel,session:t.session,remove:t.remove,get active(){return t.active},get selected(){return t.selected},get prefix(){return t.selected?t.session(t.selected).typedRomaji():""},get count(){return e.length},get correct(){return t.correct},get misses(){return t.misses},get pending(){return t.pending},get accuracy(){return t.accuracy}}}const Ki={title:"金魚びより",logo:"/ui/kingyo-biyori.webp"},mv={calm:'<g transform="rotate(-18 16 16)" fill="#f1673f"><path d="M11 16Q5 9 1 10L4 16 1 22Q7 22 11 16M9 16Q18 2 29 14Q32 17 27 20Q18 26 9 16"/><path d="M14 12L16 7L23 10M14 20L15 25L21 21"/><circle cx="24" cy="15" r="1.7" fill="#fff"/></g>',trial:'<g transform="rotate(35 16 16)"><path d="M16 18V31" stroke="#50964f" stroke-width="4.5" stroke-linecap="round"/><circle cx="16" cy="11" r="9" stroke="#78b844" stroke-width="3.4" fill="#f8fff3"/><path d="M11 10Q12 6 16 6" fill="none" stroke="#bedb96" stroke-width="2"/></g>',gear:'<g stroke="#488694" fill="none"><circle cx="16" cy="16" r="9" stroke-width="5"/><path stroke-width="4.7" d="M16 2V8M16 24V30M2 16H8M24 16H30M6 6L10 10M22 22L26 26M26 6L22 10M10 22L6 26"/></g>',account:'<g stroke="currentColor" stroke-width="2.6" fill="none"><circle cx="16" cy="10" r="6"/><path d="M5 28C5 15 27 15 27 28Z"/></g>',next:'<path d="M12 8L20 16L12 24" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},gv=n=>'<svg viewBox="0 0 32 32" aria-hidden="true">'+mv[n]+"</svg>",ji=Object.fromEntries(Object.entries(Tn.rules).map(([n,e])=>{const[t,i]=F.levels[n];return[n,{name:t,paper:i,...e}]}));function _v(n){const e=ji[n];let t=0,i=3,r=0;function s(o,l,c){if(t>=1)return!1;const f=c-r;return r=c,t=Math.min(1,t+Math.max(0,f)*e.penalty+(l?o/(e.seconds*(2+l)):0)),t<1?!1:(i--,!0)}function a(o=r){t===1&&i>0&&(t=0,r=o)}return{soak:s,replace:a,get left(){return i},get wear(){return t}}}const vv={calm:[11,739,277],trial:[287,753,232],gear:[520,755,235],account:[781,753,232],next:[1034,765,210],music:[11,1010,231],brook:[247,1009,233],speaker:[486,1007,240],replay:[750,1013,222],house:[995,1007,245]},Pc={download:[15,636,290],heart:[324,625,310],how:[645,629,297],close:[946,635,297],camera:[10,934,313],album:[329,934,311],star:[639,942,287],turtle:[929,933,313]},xv=["like","liked","bookmark","marked","share","link","search","filter","start","pause","skip","note","dawn","noon","dusk","night"];function Et(n){const e=xv.indexOf(n);if(e>=0)return'<i class="gem gem-action gem-'+n+'" aria-hidden="true" style="background-position:'+100*(e%4)/3+"% "+100*Math.floor(e/4)/3+'%"></i>';const[t,i,r]=vv[n]??Pc[n];return'<i class="gem '+(Pc[n]?"gem-aux ":"")+"gem-"+n+'" aria-hidden="true" style="background-size:'+125400/r+"%;background-position:"+100*t/(1254-r)+"% "+100*i/(1254-r)+'%"></i>'}const un=je||["127.0.0.1","localhost","[::1]"].includes(location.hostname)&&!/(^|\/)pochan(-check)?\.html$/.test(location.pathname),Xt=new Map,Vi=new Map;let Pn=Promise.resolve();const Tr=new Map;async function Ln(n){const e=je?await jc({...n,token:we.token}):await fetch("/api/pochan-wall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...n,token:we.token}),signal:AbortSignal.timeout(5e3)});if(!e.ok)throw Object.assign(Error("wall unavailable"),{status:e.status});return e.json()}const al=je?"kingyo-cloud-profile-v1":"kingyo-wall-profile-v1";let di;try{di=JSON.parse(localStorage.getItem(al))}catch{}function Qf(){return di?.token===we.token?di.name!==we.name:we.album.some(n=>n.shown&&n.record.id)}function wr(){un&&(Pn=Pn.then(async()=>{const{token:n,name:e}=we;if(!Qf())return;const t=[];if(!je&&di?.token!==n)for(const{shown:i,record:r}of we.album){if(!i||!r.id)continue;const{id:s,stamp:a,seed:o}=r;t.push({id:s,stamp:a,seed:o})}try{for(let i=0;i<Math.max(1,t.length);i+=500)await Ln(je?{op:"profile",name:e}:{op:"profile",name:e,legacy:t.slice(i,i+500)});di={token:n,name:e},localStorage.setItem(al,JSON.stringify(di))}catch{}}))}function Mv(n){return fh(n)?(wr(),!0):!1}un&&(wr(),window.addEventListener("online",()=>{wr(),ol()}),window.addEventListener("storage",n=>{if(n.key===al)try{di=JSON.parse(n.newValue)}catch{}}));function yv(n,e){!je||!e||(Pn=Pn.then(()=>Ln({op:"start",id:n,level:e})).catch(()=>{}))}const Jf="kingyo-pending-v1/";function So(n){return Jf+n.id}function ol(){for(const n of Tr.values())ll(n)}const da=new Set;function bo(n){const e=we.album.find(t=>t.record.id===n);e&&(e.shown=!1,Un()),Xt.delete(n),Vi.delete(n),Tr.delete(n);try{localStorage.removeItem(Jf+n)}catch{}}async function Sv(n,e){if(!je)throw Error("offline");if(await Pn,e)return Ln({op:"flag",id:n,reason:e});(await Ln({op:"withdraw",id:n})).retired&&bo(n)}function ll(n){if(!(!un||da.has(n.id))){if(je)try{localStorage.setItem(So(n),"1")}catch{}da.add(n.id),Pn=Pn.then(async()=>{try{const e=je?{...n,name:we.name}:n;if((await Ln({op:"post",record:e}))?.retired)return bo(n.id);if(Tr.delete(n.id),je)try{localStorage.removeItem(So(n))}catch{}}catch(e){je&&[400,413,422].includes(e.status)?bo(n.id):Tr.set(n.id,n)}finally{da.delete(n.id)}})}}if(je)try{for(const{record:n,shown:e}of we.album)e&&localStorage.getItem(So(n))==="1"&&ll(n)}catch{}function bv(n){const{id:e,stamp:t,seed:i,phase:r,level:s,name:a,correct:o,accuracy:l,fish:c,language:f,practice_length:u}=n,d=Array.from(c,Number);return{id:e,stamp:t,seed:i,phase:r,level:s,name:a,correct:o,accuracy:l,order:d,trio:!0,typingLanguage:f,practiceLength:u,remark:rl(d.length,d.filter(m=>m===4).length)}}let ys=!1;const Eo=new Set,Ev=n=>Eo.has(n);let pa=0;async function eu({sort:n="new",page:e=0,mine:t=!1,id:i}={}){if(!un)return!0;const r=++pa;wr(),ol(),await Pn;try{if(je){const s=await Ln(i?{op:"find",id:i}:t?{op:"album"}:{op:"list",sort:n,page:e});if(r!==pa)return!1;if(i?Xt.delete(i):Xt.clear(),t){Eo.clear();for(const a of s)Eo.add(a.id)}ys=!t&&!i&&s.length===20&&e<500;for(const a of s)t||Xt.set(a.id,bv(a)),i||Vi.set(a.id,{liked:a.liked,count:t?a.count:a.likes})}else{const s=await Ln({op:"list"});Xt.clear();for(const a of s.records)Xt.set(a.id,a);Vi.clear();for(const a of s.hearts)Vi.set(a.id,a)}return!Tr.size&&!Qf()}catch{return je&&r===pa&&(Xt.clear(),ys=!1),!1}}function ds(n){const e=we.likes.includes(n);return Vi.get(n)??{liked:e,count:Number(e)}}async function Tv(n){const e=!ds(n).liked;if(un&&!n.startsWith("memory/")&&!(je&&n.startsWith("trio/"))){const i=await Ln({op:"like",id:n,liked:e});Vi.set(n,i)}const t=we.likes;if(we.likes=e?[...new Set([...t,n])]:t.filter(i=>i!==n),!Un())throw we.likes=t,Error("local storage full")}async function wv(n,e){return wr(),ol(),await Pn,(await Ln({op:"ranking",level:n,typingLanguage:e})).scores}const ki=[[.66,.354,.502,54,-12,16,0],[.228,.542,.37,141,-9,-18,0],[.334,.79,.37,85,-19,-18,0],[.44,.491,.31,47,5,29,.006],[.731,.641,.343,157,7,-21,.002],[.496,.81,.326,145,-9,7,.005],[.385,.186,.3,144,-8,-39,.004],[.804,.445,.26,36,28,61,.016],[.199,.707,.29,144,12,-4,.022],[.534,.091,.278,22,-17,10,.004],[.17,.403,.3,134,-17,-52,.01],[.58,.59,.3,123,9,-17,.012],[.872,.761,.34,27,-3,11,.012],[.309,.369,.311,54,-11,-18,.012],[.636,.837,.33,21,10,29,0],[.671,.115,.294,50,4,6,.008],[.41,.692,.27,19,17,39,.028],[.765,.216,.242,136,8,-42,.021],[.153,.899,.29,164,14,-13,.012],[.471,.314,.255,144,14,-26,.048],[.1,.602,.28,121,8,-63,.012],[.824,.565,.27,16,36,22,.023],[.335,.124,.26,33,5,12,.015],[.53,.924,.31,15,-12,-23,.019],[.406,.91,.29,134,21,34,.026],[.361,.526,.239,182,27,15,.058],[.875,.91,.3,38,11,26,.021],[.475,.433,.243,120,-13,-18,.05],[.695,.758,.29,17,-4,17,.032],[.543,.72,.29,16,31,-52,.04],[.239,.241,.23,148,-1,-41,.026],[.77,.836,.3,162,25,-8,.038],[.9,.604,.3,73,16,56,.024],[.128,.77,.26,145,-15,43,.034],[.328,.64,.25,132,30,-32,.05],[.604,.5,.272,32,15,27,.024]],Qt=ki.length,Av={0:[.588,.392,.589,87,-10,-11,0],1:[.249,.452,.422,98,-13,23,0],2:[.391,.765,.401,128,3,-29,0],3:[.405,.475,.305,24,-8,61,.019],4:[.754,.65,.332,126,4,-31,.005],5:[.61,.835,.349,77,-17,25,.005],6:[.409,.153,.321,128,-14,-165,.006],7:[.846,.45,.33,61,-6,25,.007],8:[.226,.65,.303,138,12,51,.013],9:[.576,.077,.29,158,14,-12,.009],10:[.109,.39,.286,121,-11,-68,.008],11:[.566,.648,.308,86,-10,-19,.006],12:[.866,.716,.291,37,-3,58,.013],13:[.26,.219,.282,45,13,35,.011],14:[.74,.79,.31,36,7,4,0],15:[.729,.165,.298,40,10,-27,.011],16:[.323,.624,.31,26,-5,-24,.032],17:[.837,.276,.29,80,-2,-40,.012],18:[.24,.844,.29,139,12,-14,.007],19:[.473,.285,.262,123,20,33,.064],20:[.099,.563,.286,55,3,-76,.021],22:[.292,.137,.261,21,-7,41,.014],23:[.476,.934,.31,41,-14,-13,.014],24:[.343,.86,.265,143,15,41,.018],25:[.353,.559,.257,173,26,12,.067],26:[.758,.871,.24,48,4,25,.024],29:[.521,.78,.275,44,18,47,.049],32:[.898,.502,.288,117,8,98,.021]},Lc=[[.346,.32,.55,77,12,38,0],[.576,.6,.51,91,4,164,0],[.69,.251,.415,105,19,48,0],[.21,.55,.35,148,16,-52,.01],[.431,.773,.403,47,20,36,0],[.73,.746,.38,96,-13,-35,.005],[.47,.19,.3,72,8,-97,.004],[.836,.395,.34,74,9,-53,0],[.263,.78,.35,114,6,-17,.01],[.48,.451,.34,118,-4,44,0],[.12,.41,.28,81,-4,113,0],[.799,.58,.273,103,21,10,.01],[.626,.837,.31,122,-4,-67,0]],tu=F.species;function cl(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}const Rv=cl(9417),Jt=[64,24,15,10,4,9,2].flatMap((n,e)=>Array(n).fill(e));for(let n=Jt.length-1;n>0;n--){const e=Math.floor(Rv()*(n+1));[Jt[n],Jt[e]]=[Jt[e],Jt[n]]}for(const[n,e]of[0,2,0].entries()){const t=Jt.indexOf(e,n);[Jt[n],Jt[t]]=[Jt[t],Jt[n]]}const To={3:{order:[0,2,0],score:180,accuracy:96.4,seed:35,line:F.lines.bag},128:{order:Jt,score:12840,accuracy:97.8,seed:2048,line:F.lines.business}},nu={...To,60:{score:6040,accuracy:97.8,line:F.lines.second},200:{score:20040,accuracy:97.8,line:sl(200)}},Dc=Object.fromEntries([3,60,128,200].map(n=>[n,{...nu[n],order:Array(n).fill(0),seed:35,redOnly:!0}])),iu=n=>Array.from({length:n},(e,t)=>t%49===2?4:t%5===1?2:0),Cv=iu(200),Pv=Object.fromEntries([3,60,128,200].map(n=>[n,{...nu[n],order:Cv.slice(0,n),seed:35,trio:!0}]));function Lv(n){return Pv[n]??{order:iu(n),seed:35,trio:!0,line:sl(n),sample:!0}}const ma=24,Ar={0:"calm",2:"moor",4:"terrapin"},Dn=n=>Math.max(0,Math.min(1,n)),ke=n=>Dn(n)**2*(3-2*Dn(n));function ru(n){return!n||n>=Qt?0:n<=ma?1/0:3*(1-ke((n-ma)/(Qt-ma)))}function su(n,e,t){if(n<=e||t>=Qt||!t)return n;const i=ru(t),r=Math.min(n-e,i),s=r*(1-r/(2*i)),a=1-.63*ke((t-10)/15),o=Math.min(.5,i),l=Math.min(o,s);return e+a*s+(1-a)*l*(1-l/(2*o))}const au=n=>ke((n-128)/72);function fl(n,e){if(n<3)return .48+n*.52;const t=1.86*((n-2)/(e-3))**.51;if(e>=18)return 1.52+t;const i=1.86*(1-(1-.45/1.86)**(n-2));return 1.52+i+(t-i)*ke((e-8)/10)}const Dv=[[6,.635,.337,.421,"puff",0],[4,.589,.088,.193,"turtle",.05],[6,.856,.64,.178,"side",.15],[0,.319,.807,.203,"agh",-.21],[2,.173,.677,.189,"black",-.09],[2,.32,.137,.161,"black",.1],[1,.49,.862,.201,"white",.22],[3,.502,.721,.155,"gold",-.22],[0,.412,.637,.158,"gasp",-.31],[5,.708,.684,.232,"loach",.25],[5,.269,.277,.21,"loach",-.19],[3,.304,.393,.141,"gold",-.15],[0,.609,.819,.162,"squish",-.33],[1,.823,.841,.181,"white",-.12],[0,.132,.86,.141,"gasp",.06],[0,.709,.929,.139,"up",.12],[1,.25,.537,.148,"sarasa",.2],[0,.76,.657,.126,"gasp",-.25],[0,.093,.515,.14,"up",-.44],[1,.788,.19,.128,"sarasa",.55],[0,.413,.094,.109,"gasp",.03],[0,.29,.925,.124,"profile",-.24],[0,.451,.473,.135,"squish",.09],[0,.383,.38,.143,"profile",-.44],[0,.562,.617,.129,"gasp",.51],[0,.475,.942,.137,"profile",.07]],Iv=[[0,.641,.238,.41,"model0",.05],[2,.311,.48,.376,"curious",.17],[0,.627,.736,.419,"up",-.08]],Uv=ki.map(([n,e,t],i)=>[0,n,e,t,i<3?"swimmer":"school",0,1]),ga=240;function Nv(n){if(n.length<=ga)return n;const e=n.slice(0,Qt),t=(n.length-Qt-1)/(ga-Qt-1);for(let i=0;i<ga-Qt;i++)e.push(n[Qt+Math.round(i*t)]);return e}function Fv(n){const e=tu.map(()=>[]);n.forEach((i,r)=>e[i].push(fl(r,n.length)));const t=i=>e.map(r=>{let s=0,a=r.length;for(;s<a;){const o=s+a>>>1;r[o]<=i?s=o+1:a=o}return s});return t.ids=e.flatMap((i,r)=>i.length?[r]:[]),t.first=e.map(i=>i[0]),t}function ou({order:n,seed:e,redOnly:t=!1,trio:i=!1}){(i||t)&&(n=Nv(n));const r=t||i,s=n.length,a=cl(e),o=n.map((d,m)=>({id:d,i:m,at:fl(m,s),phase:a()*Math.PI*2}));if(r&&e!==35)for(const d of o)d.offset=.64*Math.sin(d.phase);const l=r?Uv:s===3?Iv:Dv;for(const[d,[m,g,_,p,h,M,b]]of l.entries()){const y=r?o[d]:o.find(C=>C.id===m&&!C.key);y&&Object.assign(y,{x:g,y:_,width:p,key:h,angle:M,layer:500-d+(m===4?2:0),flip:b??(["up","squish","profile","loach"].includes(h)?-1:1)})}const c=[["model0","model1","model2","profile","up","calm","pout","model1","gasp","calm","profile"],["sarasa","white"],["black","curious"],["gold"],["turtle"],["loach"],["side"]],f=o.filter(d=>!d.key);if(r)for(let d=f.length-1;d>0;d--){const m=Math.floor(a()*(d+1));[f[d],f[m]]=[f[m],f[d]]}const u=Math.max(1,Math.round(Math.sqrt(f.length*.78)));if(f.forEach((d,m)=>{const g=Math.floor(m*u/f.length),_=Math.ceil(g*f.length/u),p=Math.ceil((g+1)*f.length/u)-_,h=(g+.45+.56*(a()-.5))/u,b=.5+(.71+.29*Math.sqrt(1-(1-h)**4))*((m-_+.5+.68*(a()-.5))/p-.5),y=i&&d.id===2?["moorSide","moorGasp","moor"]:i&&d.id===4?["terrapin"]:c[d.id],C=y[Math.floor(a()*y.length)],P=(.142+a()*.056)*(d.id===5?1.32:r?1.64:1.045);Object.assign(d,{x:b,y:h,width:P,key:C,angle:a()*1.35-.59,flip:a()<.5?1:-1,layer:r?a()*300:g*12+a()*15})}),r&&f.length){const d=f.map(({x:g,y:_})=>({x:g,y:_,d:1})),m=f.slice().sort((g,_)=>g.i-_.i);for(const g of m){const _=d.reduce((p,h)=>p.d*(.45+p.y)>h.d*(.45+h.y)?p:h);g.x=_.x,g.y=_.y;for(const p of d)p.d=Math.min(p.d,(p.x-g.x)**2+.35*(p.y-g.y)**2)}}return o.sort((d,m)=>d.layer-m.layer)}function lu(n){const{position:e,normal:t}=n.attributes,i=e.array,r=t.array,s=n.index.array;r.fill(0);for(let a=0;a<s.length;a+=3){const o=3*s[a],l=3*s[a+1],c=3*s[a+2],f=i[c]-i[l],u=i[c+1]-i[l+1],d=i[c+2]-i[l+2],m=i[o]-i[l],g=i[o+1]-i[l+1],_=i[o+2]-i[l+2],p=u*_-d*g,h=d*m-f*_,M=f*g-u*m;r[o]+=p,r[o+1]+=h,r[o+2]+=M,r[l]+=p,r[l+1]+=h,r[l+2]+=M,r[c]+=p,r[c+1]+=h,r[c+2]+=M}for(let a=0;a<r.length;a+=3){const o=r[a],l=r[a+1],c=r[a+2],f=1/(Math.sqrt(o*o+l*l+c*c)||1);r[a]*=f,r[a+1]*=f,r[a+2]*=f}t.needsUpdate=!0}const Ov=[[.04,.78,.153,.258,.66,.381,.645,.15,68,-15,-.29,.34,1.2,.034,.03],[2.99,.84,.217,.495,.25,.527,.444,-.17,119,-8,.37,.11,.16,.008,.52],[-.53,.91,.207,.743,.381,.794,.464,-.22,96,-18,.12,.39,1.2,.048,.17]],xn=(n,e,t)=>n+(e-n)*t,_a=Math.PI/180;function ul(n){return{notice:ke((n-4)/21),crowd:ke((n-11)/61),crush:ke((n-61)/67)}}function cu(n,e,t,i=0){const[r,s,a,o,l,c,f,u,d,m,g,_,p,h,M]=Ov[n],{notice:b,crowd:y,crush:C}=ul(t),P=Math.max(0,e),A=P*s+i,L=r+A+.12*Math.sin(A*2),E=Math.sin(L),v=n*2.8+i+5.5*P+.51*Math.sin(2.7*P),w=.36*b+.41*y+.23*C,I=.17*b+.33*y+.5*C,O=1-w,W=L+Math.atan2(Math.sin(d*_a-L),Math.cos(d*_a-L))*w,U=ke(e/.47),D=.5-a*E,G=o+.042*Math.sin(A*1.7+n*1.4)+.016*Math.cos(v*.52);return{x:xn(.5,xn(D,l,w),U),y:xn(.02,xn(G,c,w),U)+.062*Math.sin(P*11)*Math.exp(-4*P)*O,width:xn(.326+.035*Math.cos(L)+.012*n,f,.28*y+.72*C),angle:xn(-.12*Math.cos(A*1.7+n*1.4)+.032*Math.sin(v),u,w),yaw:W,pitch:xn(9+5*Math.sin(A),m,w)*_a,phase:v,curve:O*(.16+1.26*E*E)+(n===0?-.86:.37)*C,power:O*(.53+.22*Math.cos(A*2)),tone:M,alert:I,gazeX:g*(.6*b+.4*C),gazeY:_*(.73*b+.27*C),lid:xn(1.22,p,.68*y+.32*C),gap:xn(.0025+.0015*Math.sin(v),.0065,b)+(h-.0065)*(.28*y+.72*C),frown:.001+.009*y+.007*C,fan:v*1.15,spread:C}}const ci=Math.PI/180,et=(n,e,t)=>n+(e-n)*t,fu=(n,e)=>-.36*n*n-.48*e*e,uu=n=>.25*ke((n-10)/55)+.42*ke((n-52)/85)+.33*ke((n-120)/80),hu=[[-.178,.108],[-.013,.144],[.146,.111],[.266,.066]],kv=[[-.199,.112],[-.005,.172],[.154,.202],[.302,.128]],Bv=[[-.186,.136],[-.018,.165],[.124,.116],[.223,.063]];function ps(n){const e=Math.cos(n.yaw),t=Math.sin(n.yaw)*Math.sin(n.pitch),i=Math.cos(n.angle),r=Math.sin(n.angle);n.dx=e*i+t*r,n.dy=t*i-e*r,n.dz=-Math.sin(n.yaw)*Math.cos(n.pitch);const s=n.id===4?kv:n.id===2?Bv:hu;for(let a=0;a<s.length;a++){const[o,l]=s[a],c=n.hull[a],f=o*n.width;c.x=f*n.dx,c.y=f*n.dy,c.z=f*n.dz,c.r=l*n.width}}function Ic(n,e,t){const i=e*.476;let r=1;for(const s of n.hull){const a=s.r*(1-.12*t);n.y=Math.max(-i+a-s.y,Math.min(i-a-s.y,n.y));const o=Dn(.5-(n.y+s.y)/e),l=.452-.174*(1-o)**3.4,c=.482*Math.sqrt(Math.max(.1,1-((o-.446)/.566)**2)),f=et(l,c,n.excess);n.x=Math.max(-f+a-s.x,Math.min(f-a-s.x,n.x)),r=Math.min(r,fu(n.x+s.x,n.y+s.y)-s.z-a)}n.z=Math.min(n.z,r+t*n.width*.051)}function zv(n,e,t){if(Math.abs(n.x-e.x)>(n.width+e.width)*.36||Math.abs(n.y-e.y)>(n.width+e.width)*.36)return;let i=0,r,s,a,o,l;for(const u of n.hull)for(const d of e.hull){const m=n.x+u.x-e.x-d.x,g=n.y+u.y-e.y-d.y,_=n.z+u.z-e.z-d.z,p=(u.r+d.r)*(1.06-.135*t),h=m*m+g*g+_*_;if(h>=p*p)continue;const M=Math.sqrt(h)||1e-4;p-M<=i||(r=m/M,s=g/M,a=_/M,i=p-M,o=u,l=d)}if(!i)return;const c=.81*i/(n.mass+e.mass),f=(u,d,m)=>{u.x+=r*m,u.y+=s*m,u.z+=a*m;const g=(d.y*r-d.x*s)*m/(u.width*u.width);u.angle+=Math.max(-.043,Math.min(.043,g*3.6)),u.contact+=Math.abs(m)/u.width};f(n,o,c*e.mass),f(e,l,-c*n.mass)}function Hv(n,e,t,i,r){const{i:s,land:a}=n,[o,l,,c,f,u]=r,d=1-ke((i-5)/20),m=(.73+.13*Math.cos(s*7.1))*(e.id===4?.68:1)*Math.max(0,n.age),g=m+s*2.42+.45*Math.sin(e.phase)+.12*Math.sin(m*2),_=[.25,.49,.75,.36,.64,.81,.19,.46,.61][s%9],p=.174+.039*Math.sin(s*4),h=Math.sin(g),M=Math.cos(g),b=.082*Math.sin(s*2.8)-p*h,y=_+.052*Math.sin(m*1.65+e.phase),C=.066*Math.sin(n.phase*.47);n.x=a*et(o-.5+.012*h,b,d),n.y=t*et(.49,.5-et(l+.012*M,y,d),a),n.angle=et(u*ci+.034*M,C-.11*Math.cos(m*1.65+e.phase),d),n.pitch=et(f*ci,.12+.08*h,d);const P=Math.PI/2-1.53*Math.tanh(2.6*M);n.yaw=et(c*ci+.06*h,P,d),n.power*=.31+.69*d,n.stroke=.15+.85*d,n.depthBias=d*(.032+.028*h)}function Vv(n,e,t,i,r=1){const s=n.length>=4&&n.length<ki.length,a=uu(t),{notice:o,crowd:l,crush:c}=ul(t),f=au(t),u=ke((.85-r)/.31),d=ke((.54-r)/.135),m=[];for(const _ of n){const p=_.i,h=e-_.at;if(p>=ki.length||h<-.46)continue;const M=Av[p];let b=f&&M?ki[p].map(($,te)=>et($,M[te],f)):ki[p];if(u&&Lc[p]&&(b=b.map(($,te)=>et($,Lc[p][te],u))),d&&p<3){const $=[[.54,.39,.61,99,-12,161,0],[.315,.649,.49,77,4,42,0],[.79,.58,.52,126,19,-66,0]][p];b=b.map((te,ge)=>et(te,$[ge],d))}const[y,C,P,A,L,E,v]=b,w=p<3?cu(p,h,t,_.offset):null,I=ke(h/.43),O=w?ke((t-4)/48):I,W=1-a,U=_.phase+Math.max(0,h)*(3.2+.25*Math.sin(_.phase)),D=.036*W*I,G=I*(o*.12+l*.45+c*.43),X=.5+.46*(.5+.5*Math.cos(p*5.2)),J=.003+X*(p%4===0?.028:.012),V=G*X,ne=w??{maxAlert:X,maxGap:J,phase:U,fan:U,spread:.19*a,alert:V,tone:.04+.64*(p*.618%1),gap:.003+V*(p%4===0?.028:.012),frown:.001+.014*V,lid:p%7===0?1.2-.95*G:1.2,gazeX:.34*Math.sin(2*p)*G,gazeY:(.19+.24*Math.sin(4*p))*G,curve:.83*Math.cos(p*4)+.64*a*Math.sin(3*p),power:.35*W},ce=P*(.82+.3*a+.045*f),j={...ne,id:_.id,i:p,age:h,land:I,weight:G,excess:f,contact:0,hull:hu.map(()=>({})),x:et(w?w.x-.5:0,y-.5+D*Math.sin(U),O),y:i*et(w?.5-w.y:.5,.5-C-.18*(1-l)*(1-C)+D*Math.cos(U),O),width:et(w?w.width:.21,ce,O),angle:et(w?w.angle:0,E*ci+.21*W*Math.sin(U),O),yaw:et(w?w.yaw:A*ci,A*ci+.18*W*Math.cos(U),O),pitch:et(w?w.pitch:0,L*ci+.17*W*Math.sin(U),O),mass:p<3?3:1};if(j.width*=r,s&&Hv(j,_,i,t,b),j.spread*=1-a*.83,f){const $=[[.013,.021,-.34,-.06,.1],[.056,.011,.02,.29,1.2],[.008,.024,.39,.01,.04]][p];if($){const[te,ge,Se,be,ie]=$;j.gap=et(j.gap,te,f),j.frown=et(j.frown,ge,f),j.gazeX=et(j.gazeX,Se,f),j.gazeY=et(j.gazeY,be,f),j.lid=et(j.lid,ie,f)}else j.lid=et(j.lid,[.08,1.2,1.2,.23,1.2][p%5],f),j.gazeX=et(j.gazeX,.43*Math.cos(p*5),f),j.gazeY=et(j.gazeY,p%3===0||p%5===0?-.22:.36,f)}u&&(j.gazeX=et(j.gazeX,.4*Math.sin(p*7+1),u),j.gazeY=et(j.gazeY,.34*Math.cos(p*2+1),u),j.lid=et(j.lid,p===1||p%4===3?.14:1.2,u),p<3&&(j.gap=et(j.gap,[.053,.014,.035][p],u))),d&&p<3&&(j.lid=et(j.lid,p===0?.1:1.2,d),j.gap=et(j.gap,p===1?.059:.012,d)),_.id===2&&(j.width*=.94,j.phase*=.74,j.fan*=.74),_.id===4&&(j.width*=.81-.047*a,j.pitch+=.27+.075*Math.sin(U)*W,j.y+=.012*W,j.mass*=1.4),j.homeX=j.x,j.homeY=j.y,ps(j),j.z=1;const Oe=j.x,Pe=j.y;Ic(j,i,a),j.x=Oe,j.y=Pe,j.z-=v*(1.48-a)+(p<3?.018:.051)*W*W+.06*(1-I),j.z-=j.depthBias??0,j.homeZ=j.z,m.push(j)}const g=m.filter(_=>_.land>.12);for(let _=0;_<9;_++){for(const p of g)p.x+=.094*(p.homeX-p.x),p.y+=.094*(p.homeY-p.y),p.z+=(.12+.13*a)*(p.homeZ-p.z),ps(p);for(let p=0;p<g.length;p++)for(let h=p+1;h<g.length;h++)zv(g[p],g[h],a);for(const p of g)Ic(p,i,a)}for(const _ of m){const p=ke((_.land-.12)/.76)*ke((t-3)/(s?4:10));_.x=et(_.homeX,_.x,p),_.y=et(_.homeY,_.y,p),_.z=et(_.homeZ,_.z,p),_.curve+=Math.sin(_.i*2+1)*Math.min(1,_.contact*3)*p,ps(_)}return m}function Gv(n,e,t,i){if(!e||t<=0||t>.16)return;const r=Math.exp(-t*18)*ke(i/.29);for(const s of n){const a=e[s.i];if(!a)continue;const o=r*ke((s.land-.34)/.65);for(const l of["x","y","z","angle","contact","curve"])s[l]=et(s[l],a[l],o);ps(s)}}const Wv=`
  attribute float part;
  #ifdef BLEND_POSES
    attribute vec3 packedPosition,packedNormal;
    uniform float blend;
    uniform float fold;
    #ifdef CRUISE
      uniform vec2 stroke;
    #endif
  #endif
  varying float region;
  varying vec3 n;
  varying vec2 st;
  varying vec3 contact;
  varying vec3 point;
  uniform vec4 neighbours[18];
  uniform float pressure;
  uniform float lengthScale;
  uniform vec3 strain;
  void main(){
    region=part;
    st=uv;
    vec3 local=position;
    n=normalMatrix*normal;
    #ifdef BLEND_POSES
      local=mix(local,packedPosition,blend);
      vec3 posed=mix(normal,packedNormal,blend);
      // Extra swimmers use their two existing GPU poses. Propagate
      // the stroke to the tail and fan the pectorals behind the gills.
      #ifdef CRUISE
        float along=smoothstep(.23,1.,local.x);
        float beat=stroke.x-5.*local.x;
        float bend=.46*stroke.y*along*cos(beat);
        local.y+=.121*stroke.y*along*sin(beat);
        local.x-=bend*local.y;
        posed.xy+=bend*vec2(-posed.y,posed.x);
        if(part==2.)local.z+=.035*stroke.y*st.x*cos(stroke.x-st.x);
      #endif
      n=normalMatrix*posed;
      local.y+=fold*smoothstep(.29,1.,local.x)*.14;
    #endif
    // Roll the cheeks out and flatten the body. Keep the mouth and
    // eyes attached to the same local coordinates during the turn.
    local.y*=1.+strain.x;
    local.z*=1.-strain.y;
    if(part>=6.)local.z=(local.z+.007)*(1.+strain.z)-.007;
    vec3 p=(modelMatrix*vec4(local,1.)).xyz;
    float fin=part>.5 && part<3.5?st.x:part==5.?st.y:0.;
    float gap=1.;
    float shade=0.;
    vec3 shift=vec3(0.);
    for(int i=0;i<18;i++){
      vec4 q=neighbours[i];
      vec3 d=p-q.xyz;
      float r=length(d);
      float dist=r-q.w;
      gap=min(gap,dist);
      shade=max(shade,(1.-smoothstep(.0,.051,dist))*smoothstep(-.4,.98,dot(d/r,vec3(.4,-.78,-.5))));
      shift+=d/max(r,.001)*min(.018,max(-dist,0.));
    }
    float soft=part==0.?.28*smoothstep(.16,.46,st.x):fin*.48;
    p+=shift*soft;
    float surface=-.36*p.x*p.x-.48*p.y*p.y;
    float penetration=(p.z-surface)/lengthScale;
    float touch=smoothstep(-.038,.013,penetration);
    float face=part==4.||part>=6.?1.:0.;
    p.z-=max(p.z-surface,0.)*.71;
    if(part>=6.)p.z+=.006*pressure;
    // Displace along the radial direction rather than the faceted
    // vertex normals, keeping both sides of the belly UV seam welded.
    vec2 axis=(modelMatrix*vec4(.21,0.,0.,1.)).xy;
    p.xy+=(p.xy-axis)*touch*.11*(1.-face)*pressure;
    contact=vec3(gap,shade,touch);
    point=p;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`,Xv=`
    float depth=-.36*point.x*point.x-.48*point.y*point.y-point.z;
    float ao=1.-smoothstep(-.003,.028,contact.x);
    float rear=smoothstep(.008,.155,depth)*waterShade;
    float edgeShadow=ao*.58+contact.y*.48+rear*.5;
    c*=1.-min(.87,edgeShadow)*vec3(.84,1.,.98);
    c+=vec3(.10,.021,.003)*rear;
    float touch=contact.z;
    float face=region==4.||region>5.5?.23:1.;
    float border=pow(4.*touch*(1.-touch),6.);
    // Thin airless patches on the film have a bright wet rim and a
    // slightly colder reflected stripe across their flattened centre.
    float band=point.x-.34*point.y+.022*sin(16.*point.y);
    float streak=pow(.5+.5*cos(75.*band),12.);
    float filmLight=.34+.66*max(0.,dot(N,normalize(vec3(-.82,.72,.42))));
    float glint=smoothstep(.7,.99,filmLight);
    float wet=face*pressure;
    c*=1.-.13*wet*smoothstep(.02,.23,touch)*(1.-smoothstep(.23,.43,touch));
    c+=vec3(.66,.82,.94)*border*wet*(.16+.68*glint);
    c=mix(c,vec3(.88,.99,1.),wet*touch*(.085+.20*streak));
    c+=vec3(.16,.15,.12)*glint*wet*touch;
    c+=vec3(.14,.088,.045)*pow(max(0.,N.y),4.)*(1.-rear);
    gl_FragColor=vec4(c,a*opacity);
`;function qv(n,e,t,i,r){const s=new jo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),a=new Rs(-.5,.5,1,-1,.01,5);a.position.z=2;const o=new Pf,l=new Map,c=`
    varying vec3 contact;
    varying vec3 point;
    uniform float opacity,pressure,panic,waterShade;
  `+t.replace("gl_FragColor=vec4(c,a);",Xv);function f(b){const y=new Wn;y.matrixAutoUpdate=!1,o.add(y);const C={value:Array.from({length:18},()=>new mt(4,4,4,0))};if(b.id===4){const I=nl();return I.material.defines={BAG:1},Object.assign(I.material.uniforms,{neighbours:C,pressure:{value:0}}),y.add(I),{group:y,uniforms:I.material.uniforms}}const P=b.id===2?e:n,A=P.clone(),L=r(.003,0),E={waterShade:{value:1},tone:{value:0},alert:{value:0},lid:{value:1},gaze:{value:new tt},strain:{value:new q},panic:{value:0},blend:{value:0},stroke:{value:new tt},fold:{value:0},pressure:{value:0},opacity:{value:1},lengthScale:{value:1},neighbours:C},v=b.i>=3;if(v){const I={phase:b.i*1.7,curve:.83*Math.cos(b.i*4),power:.32,alert:0},O={...I,curve:I.curve+.64*Math.sin(3*b.i),power:0,spread:.1,alert:b.maxAlert};i(A,I,P);const W=i(P.clone(),O,P),U=r(b.maxGap,.001+.014*b.maxAlert);for(const[D,G]of[[A,W],[L,U]])D.setAttribute("packedPosition",G.attributes.position),D.setAttribute("packedNormal",G.attributes.normal)}const w=new Ct({vertexShader:Wv,fragmentShader:c,defines:{CROWDED:1,...v?{BLEND_POSES:1}:{},...b.id===2?{MOOR:1}:{}},uniforms:E,side:It,transparent:!0,forceSinglePass:!0});return y.add(new gt(A,w),new gt(L,w)),{group:y,base:P,body:A,lips:L,uniforms:E,material:w}}const u=new _t().makeTranslation(-.28,0,0),d=new _t,m=new q,g=new q,_=new Array(6),p=new Float64Array(6);let h,M;return(b,y,C,P,A,L,E=1)=>{const v=uu(C),w=.78,I=Math.round(A*w);(s.domElement.width!==A||s.domElement.height!==I)&&s.setSize(A,I,!1),a.top=w/2,a.bottom=-w/2,a.updateProjectionMatrix();const O=Vv(b,y,C,P,E);Gv(O,h,y-M,L),h=O,M=y;const W=[],U=[];for(const D of l.values())D.group.visible=!1;for(const D of O){const{i:G,yaw:X,pitch:J,width:V,angle:ne,land:ce,age:j}=D,Oe=G+"-"+D.id;l.has(Oe)||l.set(Oe,f(D));const{group:Pe,base:$,body:te,lips:ge,uniforms:Se,material:be}=l.get(Oe);be&&G>=3&&!!D.stroke!=!!be.defines.CRUISE&&(D.stroke?be.defines.CRUISE=1:delete be.defines.CRUISE,be.needsUpdate=!0),Pe.visible=!0;const ie=Math.cos(X),ze=Math.sin(X),S=Math.cos(J),_e=Math.sin(J);if(Pe.matrix.set(ie,-ze,0,0,ze*_e,ie*_e,S,0,-ze*S,-ie*S,_e,0,0,0,0,1),Pe.matrix.premultiply(d.makeRotationZ(-ne)),Pe.matrix.scale(m.setScalar(V)).multiply(u),Pe.matrix.setPosition(D.x+Pe.matrix.elements[12],D.y+Pe.matrix.elements[13],D.z+Pe.matrix.elements[14]),Pe.matrixWorldNeedsUpdate=!0,Se.gaze.value.set(D.gazeX,D.gazeY),Se.lid.value=D.lid,Se.alert.value=D.alert,Se.opacity.value=ke(j/.145),Se.pressure.value=v,v>.14&&ce>.93){let oe=0,le=0,ee=0;for(const Ne of D.hull.slice(0,3)){const H=D.x+Ne.x,ye=D.y+Ne.y,Ie=ke(((D.z+Ne.z+Ne.r-fu(H,ye))/V+.018)/.07);oe+=H*Ie,le+=ye*Ie,ee+=Ie}ee>0&&U.push({i:G,x:oe/ee,y:le/ee,r:V*.149,angle:Math.atan2(-D.dy,D.dx),intensity:v*ke(ee/.98),span:Math.hypot(D.dx,D.dy)})}_.fill(null),p.fill(1/0);for(const oe of O){if(oe===D||oe.land<=.4)continue;const le=(D.x-oe.x)**2+(D.y-oe.y)**2+(D.z-oe.z)**2;if(le>=p[5])continue;let ee=5;for(;ee>0&&le<p[ee-1];)_[ee]=_[ee-1],p[ee]=p[ee-1],ee--;_[ee]=oe,p[ee]=le}for(let oe=0;oe<18;oe++){const le=Se.neighbours.value[oe],ee=_[Math.floor(oe/3)];if(!ee){le.set(4,4,4,0);continue}const Ne=ee.hull[oe%3];le.set(ee.x+Ne.x,ee.y+Ne.y,ee.z+Ne.z,Ne.r)}if(D.id===4){Se.phase.value=D.phase,ce>.8&&v>.08&&(g.set(-.058+.048*D.alert,0,.009+.033*D.alert).applyMatrix4(Pe.matrix),W.push({x:g.x,y:g.y,phase:b[G].phase,side:ie>0?-1:1,lead:!0,amount:Dn(v*1.85)}));continue}Se.waterShade.value=D.stroke?1-.77*D.stroke:b.length===3?.16:1,Se.tone.value=D.tone,Se.lengthScale.value=V,Se.strain.value.set((G===0?.154:.065)*D.excess,(G===0?.14:.05)*D.excess,(G<3?0:G%3===0?.54:.21)*D.excess),Se.panic.value=D.excess*(G===1?.57:G%3===0?.14:.29),Se.stroke.value.set(D.phase,D.stroke??0),Se.blend.value=D.weight??0,Se.fold.value=Math.sin(D.i*2+1)*Math.min(1,D.contact*3)*ce,G<3&&(i(te,D,$),r(D.gap,D.frown,ge)),(G<3||G===5||G===9||G===13)&&ce>.8&&v>.08&&(g.set(-.019,0,-.009).applyMatrix4(Pe.matrix),W.push({x:g.x,y:g.y,phase:b[G].phase,side:ie>0?-1:1,lead:G<3,amount:Dn(v*1.85)}))}return s.render(o,a),{canvas:s.domElement,height:w,streams:W,patches:U}}}const du=`
  attribute float part;
  varying float region;
  varying vec3 n;
  varying vec2 st;
  void main(){
    region=part;
    n=normalMatrix*normal;
    st=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,wo=`
  ${$f}
  varying float region;
  varying vec3 n;
  varying vec2 st;
  uniform float tone;
  uniform vec2 gaze;
  uniform float lid;
  uniform float alert;
  void main() {
    vec3 N=normalize(n);
    if(N.z<0.)N=-N;
    vec3 L=normalize(vec3(-.48,.86,.64));
    float soft=clamp(.58+.45*dot(N,L),.0,1.);
    float gloss=max(0.,dot(N,normalize(L+vec3(0.,0.,1.))));
    float edge=pow(1.-N.z,3.);
    vec3 red=mix(vec3(.98,.055,.006),vec3(1.,.376,.018),tone);
    #ifdef MOOR
      red=vec3(.072,.058,.096);
    #endif
    vec3 cream=vec3(1.,.889,.72);
    vec3 c;
    float a=1.;
    if(region<.5) {
      float x=st.x;
      float belly=smoothstep(.46,.837,abs(st.y-.5)*2.);
      c=mix(red,vec3(1.,.52,.047),smoothstep(.21,.74,abs(st.y-.5)*2.)*.74);
      c=mix(c,cream,belly);
      c=mix(c,vec3(1.,.43,.07),.47*(1.-smoothstep(.02,.23,x)));
      float cheek=x-.26+.092*pow(abs(st.y-.5)*3.8,2.);
      c *= 1.-.13*exp(-abs(cheek)*145.)*smoothstep(.035,.19,abs(st.y-.5));
      float mask=smoothstep(.24,.42,x)*(1.-smoothstep(.72,.91,x));
      vec2 tile=st*vec2(18.,25.);
      vec2 p=fract(tile+vec2(.5*mod(floor(tile.y),2.),0.))-.5;
      float scallop=smoothstep(.13,.33,p.x+.92*p.y*p.y)*(1.-smoothstep(.34,.51,p.x+.92*p.y*p.y));
      float fleck=.5+.5*sin(floor(tile.x+.5*mod(floor(tile.y),2.))*96.+floor(tile.y)*13.);
      float scaleLight=mask*scallop*(.42+fleck);
      c+=vec3(.012,.113,.068)*scaleLight+vec3(.03,.08,.04)*mask*p.x;
      c*=1.-.21*mask*smoothstep(.3,.45,-p.x-.9*p.y*p.y);
      c *= vec3(.36,.27,.25)+vec3(.72,.79,.80)*soft;
      c *= 1.-.12*exp(-abs(cheek)*76.)*smoothstep(.056,.24,abs(st.y-.5));
      c += vec3(.34,.31,.21)*scaleLight*(.19+pow(gloss,6.));
      c += vec3(.05,.081,.043)*pow(gloss,6.);
      c += vec3(.05,.031,.018)*exp(-abs(x-.135)*27.);
      c += vec3(.31,.29,.20)*pow(gloss,26.)+vec3(.74,.75,.60)*pow(gloss,158.);
      c+=vec3(.46,.34,.22)*edge;
      c+=vec3(.19,.121,.063)*exp(-abs(cheek+.011)*195.)*smoothstep(.06,.2,abs(st.y-.5));
      float socket=length((vec2(x,abs(st.y-.5))-vec2(.109,.184))*vec2(10.,8.));
      c*=1.-.52*exp(-socket*socket);
      float cheekLight=exp(-abs(cheek+.039)*42.)*smoothstep(.12,.26,abs(st.y-.5));
      c+=vec3(.34,.16,.10)*cheekLight;
      c+=vec3(.13,.09,.06)*pow(max(N.y,0.),4.);
      c+=vec3(.86,.80,.62)*smoothstep(.96,1.,dot(N,normalize(vec3(.32,.88,.44))))*.37;
      c*=1.-.13*max(0.,-N.y);
      c+=vec3(.16,.10,.05)*edge;
      #ifdef MOOR
        c=lacquer(soft,gloss,edge,belly,scaleLight*.66,tone);
        c*=1.-.31*exp(-abs(cheek)*91.);
        c+=vec3(.18,.142,.08)*cheekLight;
      #endif
    } else if(region<3.5 || abs(region-5.)<.1){
      float r=st.x;
      float v=st.y;
      if(region>4.5){r=st.y;v=st.x;}
      float ray=pow(.5+.5*cos((v+.03*sin(v*3.14159)*r)*62.83),4.);
      c=mix(red,vec3(1.,.56,.20),smoothstep(.10,.76,r));
      c=mix(c,vec3(1.,.945,.81),smoothstep(.24,.94,r)*.94);
      c+=vec3(.105,.186,.152)*ray;
      c*=.83+.19*soft;
      a=.99-.38*smoothstep(.17,.99,r)+.14*ray;
      if(region>4.5){c=mix(red*.81,vec3(1.,.59,.098),r*.78+.12*ray); a=.89;}
      #ifdef MOOR
        c=veil(r,ray)*(.76+.24*soft);
        a=min(1.,a+.1);
      #endif
    } else if(region<4.5) {
      // Screen-space eye lighting remains consistent when the head turns.
      #ifdef MOOR
        // A level, heavy lid at rest. Only a startled fish exposes the
        // upper iris. The individual lid poses still decide who squints.
        float shock=smoothstep(.52,.93,alert);
        float aperture=mix(-.045,lid,shock);
        vec2 look=mix(vec2(-.035,-.18)+.38*gaze,gaze,shock);
        vec2 d=(N.xy-look)*mix(1.04,1.24,shock);
      #else
        vec2 d=(N.xy-gaze)*(.81+.42*alert);
      #endif
      #ifdef CROWDED
        d*=1.+panic;
      #endif
      float dist=length(d);
      vec3 sclera=mix(vec3(1.,.58,.13),vec3(1.,.971,.865),alert);
      #ifdef MOOR
        sclera=mix(vec3(.95,.825,.59),vec3(1.,.98,.93),shock);
      #endif
      c=sclera*(.68+.32*soft);
      c=mix(c,vec3(.3,.10,.028),1.-smoothstep(.56,.61,dist));
      c=mix(c,mix(vec3(.89,.43,.036),vec3(.24,.077,.013),smoothstep(-.42,.29,d.y)),1.-smoothstep(.47,.52,dist));
      c=mix(c,vec3(.075,.04,.045),1.-smoothstep(.335,.38,dist));
      c+=vec3(.99)*(1.-smoothstep(.084,.14,length(d-vec2(-.137,.17))));
      c+=vec3(.74)*(1.-smoothstep(.025,.055,length(d-vec2(.157,-.094))));
      c*=1.-.64*edge;
      c*=1.-.28*smoothstep(.1,.72,N.y)*alert;
      c+=.23*smoothstep(.71,.85,-N.y);
      c+=vec3(.52,.52,.46)*pow(gloss,70.);
      c=mix(c,red*.86,smoothstep(.81,.99,length(N.xy))*.64);
      #ifdef MOOR
        float brow=N.y+.078*N.x*N.x-.049*N.x;
        vec3 skin=lacquer(soft,gloss,edge,0.,0.,tone);
        float lower=-.715-.51*shock+.148*N.x*N.x;
        c=mix(c,skin*.63,1.-smoothstep(lower-.04,lower+.04,N.y));
        c=mix(c,skin,smoothstep(aperture-.028,aperture+.028,brow));
        c*=1.-.8*exp(-abs(brow-aperture)*19.);
        c+=vec3(.135,.107,.116)*exp(-abs(brow-aperture-.083)*17.);
      #else
      float brow=N.y-.28*N.x+.21*N.x*N.x;
      c*=1.-.52*exp(-abs(lid-brow)*11.);
      c=mix(c,red*(.64+.38*soft)+vec3(.3,.29,.19)*pow(gloss,20.),smoothstep(lid-.024,lid+.025,brow));
      c+=vec3(.21,.19,.11)*exp(-abs(lid+.09-brow)*21.);
      #endif
    } else if(st.x>=1.) {
      c=mix(vec3(.77,.16,.045),vec3(1.,.75,.46),soft);
      #ifdef MOOR
        c=mix(vec3(.14,.068,.088),vec3(.63,.36,.27),soft);
      #endif
      c*=.8+.2*smoothstep(1.,1.14,st.x);
      c+=.38*pow(gloss,18.);
    } else {
      c=mix(vec3(.225,.045,.028),vec3(.85,.265,.19),smoothstep(.52,.94,st.x)*smoothstep(.01,.9,-sin(st.y*6.283185)));
    }
    gl_FragColor=vec4(c,a);
  }
`;function pi(n,e,t){const i=t?.attributes.position.array??[],r=[],s=[],a=[],o=40;for(let c=0;c<=14;c++){const f=(c-5)/9,u=c<=5?c/5:1+.42*f;for(let d=0;d<=o;d++){const m=2*Math.PI*d/o,g=Math.cos(m),_=Math.sin(m),p=-.006+.013*g*g*u*u+.006*Math.max(f,0),h=n*.89*u+(c>5?.009*f:0),M=(c*(o+1)+d)*3;if(i[M]=p-(c>5?.012*Math.sin(f*Math.PI):0),i[M+1]=(.024+n*.32)*g*u,i[M+2]=-.007+h*_-e*g*g*u,t)continue;r.push(u,d/o),s.push(c<5?7:6);const b=s.length-1;d&&c&&a.push(b-o-2,b-1,b,b-o-2,b,b-o-1)}}if(t)return t.attributes.position.needsUpdate=!0,lu(t),t;const l=new hn;return l.setIndex(a),l.setAttribute("position",new Rt(i,3)),l.setAttribute("uv",new Rt(r,2)),l.setAttribute("part",new Rt(s,1)),l.computeVertexNormals(),l}function Ss(n,e,t){const i=t.attributes.position,{position:r,part:s,uv:a}=n.attributes,o=e.spread??0,l=e.fan??e.phase,c={power:e.power??.68,phase:e.phase,bend:e.curve,spine:new Float32Array(fn*4)};el(c);for(let f=0;f<r.count;f++){let u=i.getX(f),d=i.getY(f),m=i.getZ(f);const g=a.getX(f),_=a.getY(f),p=Math.sign(d);switch(s.getX(f)){case 0:d*=1+(.035+.19*e.alert)*Math.exp(-((u-.16)**2)/.022),m*=1.02+.1*e.alert;break;case 1:u+=(t.userData.moor?.018:.051)*g*(1-_),m=m*.5+d*(t.userData.moor?.75:1.08),d=.44*d+.041*g*Math.sin(_*3.14)+.038*g*g*Math.sin(e.phase-5+_)*(1-o);break;case 2:{const v=Math.cos(l-g)*(1-o),w=Math.sin(_*Math.PI);d*=1.08+g*(.18*Math.sin(l-g)*(1-o)+(.26+.19*w)*o),m-=g*(.05+.026*_+.037*w+.026*v+.022*o*p+.004*Math.sin(24*_)),u-=g*(.037*v+.08*o);break}case 3:m-=g*.076;break;case 4:{const v=t.userData.moor,w=v?.057+.015*e.alert:.026+.025*e.alert;u=.085-.018*e.alert+w*Math.sin(Math.PI*_)*Math.cos(2*Math.PI*g),d=p*((v?.099:.078)+.008*e.alert+w*.94*Math.sin(Math.PI*_)*Math.sin(2*Math.PI*g)),m=.044+.014*e.alert-w*Math.cos(Math.PI*_);break}case 5:m+=.023*_*Math.sin(Math.PI*g);break}const h=Math.min(fn-1.001,Math.max(0,u*(fn-1))),M=Math.floor(h)*4,b=c.spine,y=h%1,C=b[M]+y*(b[M+4]-b[M]),P=b[M+1]+y*(b[M+5]-b[M+1]),A=b[M+2]+y*(b[M+6]-b[M+2]),L=b[M+3]+y*(b[M+7]-b[M+3]),E=go.smoothstep(u,.15,.48);r.setXYZ(f,u+E*(C+.28-L*d-u),d+E*(P+A*d-d),m)}return r.needsUpdate=!0,lu(n),n}const ss={model0:[9,8,.006,.004,.02,.05,1.2,.12],model1:[33,19,.012,.006,-.19,.11,1.2,.46],model2:[52,7,.021,.009,.17,.28,1.2,.68],calm:[12,4,.003,.001,-.05,.02,1.2,0],profile:[-3,13,.003,.001,.04,.03,1.2,0],up:[38,-11,.016,.013,.29,.41,1.2,.8],gasp:[51,-9,.032,.014,-.28,.43,1.2,.96],agh:[87,-6,.042,.009,.04,.39,1.2,1],squish:[69,1,.008,.017,-.32,.01,.11,.93],stare:[68,3,.016,.014,.41,.09,1.2,.89],pout:[27,1,.017,.013,-.31,.22,1.2,.79]};function Yv(n){const e=new jo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),t=Ms(),i=Ms(!0),r=new Rs(-1,1,1,-1,.05,8),s=new Ct({vertexShader:du,fragmentShader:wo,side:It,transparent:!0,forceSinglePass:!0,uniforms:{tone:{value:0},gaze:{value:new tt},lid:{value:0},alert:{value:0}}}),a={},o=t.clone(),l=pi(.003,0),c=new Wn;c.add(new gt(o,s),new gt(l,s));const f=s.uniforms,u={moor:ss.calm,moorSide:ss.model1,moorGasp:ss.gasp},d=Object.entries({...ss,...u});function m(p,h,[M,b,y,C,P,A,L,E]){const v=u[h]?i:t;u[h]&&!s.defines.MOOR&&(s.defines={MOOR:1},s.needsUpdate=!0);const w={phase:p*2.7,curve:Math.sin(p*3.9)*.77,alert:E};f.tone.value=.049+p*.367%1*.8;const I=M*Math.PI/180,O=b*Math.PI/180;r.position.set(-3*Math.sin(I)*Math.cos(O),-3*Math.cos(I)*Math.cos(O),3*Math.sin(O)),r.up.set(0,0,1),r.lookAt(0,0,0),r.updateMatrixWorld();const W=E>.2&&h!=="agh"?[1,.5,0]:[1];let U,D;const G=[];for(const ne of W){const ce=ne===1?512:256;if(e.domElement.width!==ce&&e.setSize(ce,ce,!1),Ss(o,{...w,alert:E*ne},v),pi(.003+(y-.003)*ne,.001+(C-.001)*ne,l),f.gaze.value.set(P*ne,A*ne),f.lid.value=1.2+(L-1.2)*ne,f.alert.value=E*ne,ne===1){const $=new ir,te=new q;for(const be of[o,l]){const ie=be.attributes.position;for(let ze=0;ze<ie.count;ze++)$.expandByPoint(te.fromBufferAttribute(ie,ze).applyMatrix4(r.matrixWorldInverse))}const ge=$.getCenter(new q),Se=$.getSize(new q);U=Math.max(Se.x,Se.y)*.515,D=Math.min(1,Se.y/(2*U)+.024),r.left=ge.x-U,r.right=ge.x+U,r.top=ge.y+U,r.bottom=ge.y-U,r.updateProjectionMatrix()}e.render(c,r);const j=Math.ceil(ce*D),Oe=n(e.domElement,0,(ce-j)/2,ce,j),Pe=new q(-.019,0,-.009).project(r);Oe.mouth=[Pe.x*.5,-Pe.y*.5],G.push(Oe)}const[X,J,V]=G;a[h]={...X,wary:J,calm:V}}function g(){const p=nl();e.setSize(384,384,!1),r.position.set(-1.35,-3,1.42),r.lookAt(.376,0,0),r.left=r.bottom=-.49,r.right=r.top=.49,r.updateProjectionMatrix(),e.render(p,r),a.terrapin=n(e.domElement,0,40,384,304),p.geometry.dispose(),p.material.dispose()}let _;return a.school=(...p)=>(_??=qv(t,i,wo,Ss,pi))(...p),a.swimmers=$v(e,t,s,r),p=>{e.autoClear=!0;for(const[h,[M,b]]of d.entries())p.has(M)&&!a[M]&&m(h,M,b);return s.defines.MOOR&&(s.defines={},s.needsUpdate=!0),p.has("terrapin")&&!a.terrapin&&g(),e.autoClear=!1,a}}function $v(n,e,t,i){i.up.set(0,0,1);const r=new Wn,s=e.clone(),a=pi(.003,0);r.add(new gt(s,t),new gt(a,t));const o=t.uniforms,l=new q(.28,0,0),c=new q;let f;return(u,d,m)=>{if(d===128&&f)return f;f=null;const g=d===128?1152:512;n.domElement.width!==g*3&&n.setSize(g*3,g,!1),n.clear();const _=m.map(({at:p,offset:h},M)=>{const b=cu(M,u-p,d,h),{yaw:y,pitch:C,alert:P}=b;Ss(s,b,e),pi(b.gap,b.frown,a),o.gaze.value.set(b.gazeX,b.gazeY),o.tone.value=b.tone,o.lid.value=b.lid,o.alert.value=P,i.position.set(-3*Math.sin(y)*Math.cos(C),-3*Math.cos(y)*Math.cos(C),3*Math.sin(C)).add(l),i.lookAt(l),i.updateMatrixWorld();const A=1.54-.47*P;return i.left=i.bottom=-A/2,i.right=i.top=A/2,i.updateProjectionMatrix(),n.setViewport(M*g,0,g,g),n.render(r,i),c.set(-.019,0,-.009).project(i),{...b,canvas:n.domElement,sx:M*g,tile:g,w:g/A,mouth:[c.x*A*.5,-c.y*A*.5]}});return d===128&&(f=_),_}}function Zv(n,e){const t=e.clone(),i=pi(.004,0),r=new Ct({vertexShader:du,fragmentShader:wo,defines:e.userData.moor?{MOOR:1}:{},side:It,transparent:!0,forceSinglePass:!0,uniforms:{tone:{value:0},gaze:{value:new tt},lid:{value:1.2},alert:{value:0}}}),s=new Wn;s.visible=!1,s.renderOrder=4;const a=new gt(t,r),o=new gt(i,r);s.add(a,o),n.add(s);function l(c,f,u,d,m,g,_){s.visible=!0;const p=r.uniforms;p.tone.value=c.tone,p.alert.value=_,p.gaze.value.set(-.12,.22);const h=Math.cos(m)>=0?1:-1,M=Math.atan2(Math.sin(m)*h,Math.cos(m)*h);s.rotation.set(-h*g*1.51,g*.56,m-M*g*.89,"ZYX"),s.position.set(f,u,225),s.scale.setScalar(d),a.position.x=o.position.x=-.28-.125*g,Ss(t,{phase:c.phase,fan:c.fan,curve:c.bend*(1-g)+.34*Math.sin(c.phase)*g,power:.42,alert:_},e),pi(.004+.035*_,.009*_,i)}return{group:s,show:l}}function pu(n,e,t,i,r){const s=Math.ceil(i*.13),a=document.createElement("canvas");a.width=i+s*2,a.height=r+s*2;const o=a.getContext("2d");return o.shadowColor="#31121678",o.shadowBlur=i*.043,o.shadowOffsetY=i*.035,o.drawImage(n,e,t,i,r,s,s,i,r),{canvas:a,w:i}}let Uc,Nc;async function Kv(){const n=new Image;n.src="/cast.png",await n.decode();const e={puff:[32,16,470,326],turtle:[537,76,469,256],side:[1074,69,424,245],black:[37,357,421,301],loach:[513,396,510,211],gold:[1061,352,435,303],sarasa:[48,678,432,318],curious:[1047,675,449,314]},t={};for(const[i,r]of Object.entries(e))t[i]=pu(n,...r);return t.white=t.sarasa,t}async function mu(n,e,t=[]){Uc??=Yv(pu);const i=new Set(["calm","profile"]);n&&(i.add("up"),i.add("model0"));for(const s of e)i.add(s.key),n||i.add(Ar[s.id]);if(!n)for(const s of new Set(t))i.add(Ar[s]);const r=Uc(i);return n?(Nc??=Kv(),{...r,...await Nc}):r}function Qi(n,e,t,i,r,s=0,a=1){const{canvas:o,w:l}=e;if(n.save(),n.translate(t,i),n.rotate(s),n.scale(a*r/l,r/l),e.tile){const{sx:c,tile:f}=e;n.drawImage(o,c,0,f,f,-f/2,-f/2,f,f)}else n.drawImage(o,-o.width/2,-o.height/2);n.restore()}function jv(n,e){for(const t of[25,33])n.beginPath(),n.ellipse(35,38,t,t*.9,-.6,.5,5.9),n.strokeStyle=t===25?"#82c9c9":"#75d9e7",n.lineWidth=t===25?1.5:2.3,n.stroke();Qi(n,e.profile,36,37,80,-.78,-1)}const Qv={morning:"/river/morning.webp",noon:"/river/noon.webp",sunset:"/river/sunset.webp",night:"/river/night.webp"};async function gu(n){const e=new Image;e.src=Qv[n];try{return await e.decode(),e}catch{return null}}function Jv(n,e,t,i){const r=document.createElement("canvas");r.width=e,r.height=t;const s=r.getContext("2d");if(s.fillStyle="#103346",s.fillRect(0,0,e,t),n){const l=Math.max((e+84)/n.width,(t+84)/n.height),c=n.width*l,f=n.height*l;s.save(),s.filter="blur(12px)",s.drawImage(n,(e-c)*(i?.62:.5),(t-f)/2,c,f),s.restore()}const a=s.createLinearGradient(0,0,i?0:e,i?t:0),o=i?[[0,.82],[.19,.79],[.33,.12],[.74,.06],[.84,.79],[1,.9]]:[[0,.74],[.18,.67],[.25,.57],[.42,.04],[.9,.02],[1,.1]];for(const[l,c]of o)a.addColorStop(l,"rgba(5,25,45,"+c+")");return s.fillStyle=a,s.fillRect(0,0,e,t),r}let va,Fc;function e1(n,e,t,i,r){(Fc!==r||va?.width!==e)&&(va=Jv(r,e,t,i),Fc=r),n.drawImage(va,0,0,e,t)}function hl(n){return Dn(Math.log(Math.max(200,n)/200)/Math.log(50))}const bs=hl(500),Ao=hl(1e3),dl=n=>ke((n-bs)/(Ao-bs)),Ps=n=>ke((n-Ao)/(1-Ao)),t1=n=>1-.1*n-.125*ke(n/bs)-.294*dl(n)-.076*Ps(n);function n1(n,e){const t=dl(n),i=Ps(n);return{width:1-.065*e-.074*ke(n/bs)+.123*t+.016*i,height:1-.116*t+.116*i,rise:10*n+36*t+8*i}}const Oc=new WeakMap;function i1(n,e,t,i,r,s,a,o){let l=Oc.get(t);if(!l){const f=t.filter(g=>g.i>=Qt),u=cl(Math.floor(f[0].phase*1e8)),d=document.createElement("canvas");d.width=640,d.height=448;const m=d.getContext("2d");m.fillStyle="#532d26",m.fillRect(0,0,640,448);for(let g=0;g<88;g++){const _=f[Math.floor(u()*f.length)],p=(g%8+u())*80,h=(Math.floor(g/8)+u())*448/11,M=147+u()*77,b=u()*3.1-1.55;for(const y of[-640,0,640])for(const C of[-448,0,448])p+y<-M*.7||p+y>640+M*.7||h+C<-M*.7||h+C>448+M*.7||Qi(m,e[_.key],p+y,h+C,M,b,_.flip)}m.fillStyle="#29192169",m.fillRect(0,0,640,448),l=n.createPattern(d,"repeat"),Oc.set(t,l)}const c=s*(.99-.37*o-.22*dl(o)-.12*Ps(o));n.save(),n.globalAlpha=ke(o/.24),n.translate(i,r-12),n.scale(c/640,c/640),n.fillStyle=l,n.fillRect(0,0,640*s/c,640*(a+16)/c),n.restore()}function xa(n,e,t,i,r,s){const a=1-t,o=222*a**3-114*a*a*t-192*a*t*t+138*t**3,l=e+(1e3-e)*(3*.127*a*a*t+3*.654*a*t*t+.843*t**3);n.save(),i&&(n.translate(1e3,0),n.scale(-1,1)),n.translate(o,l),n.rotate(-.06),n.lineCap="round";function c(g,_,p){n.strokeStyle=_,n.lineWidth=p,n.stroke(g)}const f=new Path2D("M-10 25 L-5 5 L6 2 L4 -6 L23 -18 M4 -6 L31 -7 M-5 5 L9 20");c(f,"#167a9677",4),c(f,"#f0ffff",2);const u=new Path2D("M-6 5L1 -10L16 -14L10 -3L12 3L2 8Z");n.fillStyle="#074255c9",n.fill(u),c(u,"#c8fbff",2);const d=ke(r/.29);if(d>0){let _=function(p){return[3-p*s,-p*s*1.5+p*p*s*1.17]};var m=_;const g=new Path2D;g.moveTo(4,0);for(let p=1;p<=26;p++)g.lineTo(..._(d*p/26));c(g,"#2999b5c9",9),c(g,"#88eafa",6),n.translate(0,-2),c(g,"#f8ffff",2.7),n.translate(0,2);for(let p=0;p<10;p++){const h=(r*1.78+p*.287)%1;if(d<.64+h*.36)continue;const[M,b]=_(.66+h*.62),y=(2.5+1.9*Math.sin(p*6.78))*Math.sin(h*Math.PI)**.45;n.beginPath(),n.ellipse(M+Math.sin(p)*10,b+Math.cos(3*p)*h*37,y*1.55,y,.3-h,0,2*Math.PI),n.fillStyle="#78dcf6",n.fill(),n.strokeStyle="#298fb799",n.lineWidth=1.1,n.stroke(),n.beginPath(),n.arc(M+Math.sin(p)*10-1,b+Math.cos(3*p)*h*37-1,y*.51,0,2*Math.PI),n.fillStyle="#f4ffff",n.fill()}}n.restore()}function _u(n,e,t,i){!(e>=500)||i<.23||(n.save(),n.globalAlpha=ke((i-.23)/.14),xa(n,t,.125,!1,i-.23,e>=1e3?94:76),e>=1e3&&i>.48&&(n.globalAlpha=ke((i-.48)/.14),xa(n,t,.18,!0,i-.48,79)),e>=1e4&&i>.67&&(n.globalAlpha=ke((i-.67)/.14),xa(n,t,.87,!1,i-.67,59)),n.restore())}function Sn(n,e,t,i,r,s){const a=n.createLinearGradient(e,t,i,r);for(const[o,l]of s)a.addColorStop(o,l);return a}const kc=new Map;function Xe(n,e,t,i,r=1){let s=e;typeof e=="string"&&(s=kc.get(e),s||(s=new Path2D(e),kc.set(e,s))),t&&(n.fillStyle=t,n.fill(s)),i&&(n.strokeStyle=i,n.lineWidth=r,n.stroke(s))}function Ro(n,e,t=0){const i=1e3-e;n.beginPath(),n.moveTo(222,e),n.quadraticCurveTo(500,e-14,778,e);const r=942-80*t,s=967-277*t,a=924+114*t,o=985+79*t,l=e+i*(.226-.099*t),c=e+i*(.63+.024*t),f=e+i*(.874-.031*t),u=e+i*.965;n.bezierCurveTo(a,l,o,c,r,f),t?n.quadraticCurveTo(954.5-209*t,(f+u)/2+i*.045*t,s,u):n.lineTo(s,u),n.quadraticCurveTo(500,993+28*t,1e3-s,u),t?n.quadraticCurveTo(45.5+209*t,(f+u)/2+i*.045*t,1e3-r,f):n.lineTo(58,f),n.bezierCurveTo(1e3-o,c,1e3-a,l,222,e),n.closePath()}function r1(n,e,t){const i=Sn(n,0,e,0,995,[[0,"#9ce3edf5"],[.22,"#94dceabe"],[.7,"#7ac6d982"],[.96,"#84c6d6aa"],[1,"#cafaff"]]);n.save(),n.globalAlpha=.81+Math.min(.19,t*.005),n.fillStyle=i,n.fillRect(0,0,1e3,1e3);const r=n.createRadialGradient(332,e+114,0,465,e+318,510);r.addColorStop(0,"#f3ffffa1"),r.addColorStop(.6,"#c0f9fc30"),r.addColorStop(1,"#095b8d52"),n.fillStyle=r,n.fillRect(0,0,1e3,1e3),n.fillStyle="rgba(22,76,91,"+Math.min(.42,t*.004)+")",n.fillRect(0,0,1e3,1e3),n.restore()}function s1(n){n.save(),n.translate(500,0);const e=Sn(n,-140,0,140,0,[[0,"#f9ffffda"],[.18,"#96cee391"],[.36,"#ffffffce"],[.55,"#77b1cb80"],[.77,"#dbf5ff94"],[1,"#fcffffed"]]);Xe(n,"M-40 145 C-57 111 -132 71 -144 43 Q-133 13 -90 22 C-43 35 -68 0 -17 14 Q11 29 39 18 Q70 8 85 24 Q122 19 143 48 C124 78 63 107 39 145 Z",e,"#ffffffec",3),Xe(n,"M-142 43 Q-108 13 -69 31 L-25 132 L-101 54 Z M-51 19 Q-23 7 -13 24 L-5 129 Z M39 21 Q68 8 79 30 L15 131 Z","#4289aa40"),Xe(n,"M-123 38 Q-92 24 -80 40 L-42 119 Z M-53 23 L-15 127 L-38 29 Z M55 24 L13 126 L35 28 Z M117 39 L34 129 L101 38 Z","#ffffffbf"),Xe(n,"M-130 40 Q-107 45 -80 60 L-51 121 Z M-8 13 L4 76 L-24 30 Z M34 123 L114 35 L99 62 Z","#ffffff70"),Xe(n,"M-133 44 L-58 122 M-42 23 Q-36 64 -12 121 M-4 29 L4 94 M92 36 Q73 72 44 111",null,"#ffffffa0",2),Xe(n,"M-50 145 Q-38 116 55 130 L59 150 L-52 156Z","#3682a352");const t=Sn(n,0,123,0,158,[[0,"#ad261c"],[.14,"#ff7340"],[.38,"#ff4526"],[.68,"#db3016"],[1,"#951e13"]]);Xe(n,"M-63 146 Q-65 127 -34 126 Q18 118 58 130 Q69 140 61 150 Q6 142 -58 155 Z",t,"#ba321f",2),Xe(n,"M-59 147 Q-15 130 58 145",null,"#a82619",5),Xe(n,"M-50 135 Q-21 125 27 130 M-41 145 Q-17 139 8 140",null,"#ff9f6d",3.5),n.restore()}function a1(n,e,t,i=0){n.save(),n.lineJoin="round",n.lineCap="round";const r=18+e*(.31+.17*t),s=i?(1e3-e)*(.226-.099*i)*59/(146+114*i):(1e3-e)*.226*.405,a=247-201*t,o=500-a,l=500+a,c=new Path2D;c.moveTo(222,e),c.bezierCurveTo(281,e-s,o+27,r+(e-r)*.11,o,r),c.quadraticCurveTo(500,r-24*(1-t),l,r),c.bezierCurveTo(l-25,r+(e-r)*.14,719,e-s,778,e),c.quadraticCurveTo(500,e+13,222,e);const f=Sn(n,222,0,778,0,[[0,"#fcffffb5"],[.15,"#b6e6ec60"],[.46,"#faffff61"],[.71,"#87bdcd4a"],[1,"#eefeffbb"]]);Xe(n,c,f,"#ffffffd9",3.6),n.save(),n.clip(c);for(const h of[-1,1])n.save(),n.translate(500,r),n.scale(h,e-r),Xe(n,"M20 0 Q102 .31 144 1 L213 1 Q162 .33 39 0Z","#4085a323"),Xe(n,"M34 0 Q145 .4 179 1 L161 1 Q117 .36 34 0Z","#ffffff87"),Xe(n,"M11 0 L67 .95 L45 .86Z","#ffffff75"),Xe(n,"M219 1 Q195 .47 34 0 Q214 .46 254 1Z","#ffffffa8"),n.restore();const u=Sn(n,235,e,710,e,[[0,"#fff8"],[.18,"#ffffff09"],[.53,"#ffffff45"],[.94,"#bed5e113"],[1,"#fff8"]]);Xe(n,c,u),n.save(),n.translate(500,r),n.scale(.99,(e-r)/100),Xe(n,"M-24 0 Q-75 18 -84 62 Q-60 32 -24 0 M57 4 Q158 30 194 78 Q162 34 57 4 M-214 91 Q-160 21 -65 15 Q-168 36 -214 91","#fff9"),Xe(n,"M-15 0 L-75 89 L-69 94 Z M20 2 Q40 52 51 60 L62 63 Z M31 0 L115 61 L135 67 Z","#ffffff85"),n.restore(),n.restore(),t<1&&(n.save(),n.globalAlpha=1-t,n.beginPath(),n.ellipse(500,r,a,13,0,0,2*Math.PI),n.fillStyle="#b8e7ed82",n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.restore()),t>0&&(n.save(),n.globalAlpha=t,i?(n.translate(500,r),n.transform(1-.12*i,0,-.32*i,r/144,0,0),n.translate(-500,-144)):n.scale(1,r/144),s1(n),n.restore()),Ro(n,e,i),n.strokeStyle="#4a9dbc80",n.lineWidth=5,n.stroke(),n.strokeStyle="#ecffff",n.lineWidth=2.8,n.stroke(),n.save(),n.clip();const d=Sn(n,0,e,0,1e3,[[0,"#bdf6ff59"],[.062,"#bdf6ff00"],[.64,"#006b8800"],[1,"#117e9729"]]);n.fillStyle=d,n.fillRect(0,0,1e3,1e3);const m=Sn(n,47-38*i,0,954+38*i,0,[[0,"#fcffffc0"],[.033,"#bceffa55"],[.105,"#bcfbff0c"],[.49,"#ffffff00"],[.84,"#78cbd40e"],[.957,"#47849730"],[1,"#e1ffffbd"]]);n.fillStyle=m,n.fillRect(0,0,1e3,1e3);const g=1e3-e;n.translate(0,e),n.scale(1,g/700),i&&(n.save(),n.globalAlpha=1-i);const _=Sn(n,0,585,0,700,[[0,"#8adfe600"],[.62,"#6bb8cf2b"],[.91,"#e0ffff95"],[1,"#faffff"]]);n.fillStyle=_,n.fillRect(0,585,1e3,116),Xe(n,"M36 676 Q479 643 965 676 Q449 698 36 676Z","#ffffff8f");for(const h of[1,-1])n.save(),h===-1&&(n.translate(1e3,0),n.scale(-1,1),n.globalAlpha*=.64),Xe(n,"M48 667 Q139 598 173 511 Q90 581 57 611 Z","#c3f3ff61"),Xe(n,"M46 667 Q100 638 222 622 Q128 628 75 641Z","#3882a432"),Xe(n,"M44 671 Q154 643 248 634 Q176 649 44 671Z M47 666 L145 564 Q105 627 47 666Z","#ffffffb8"),Xe(n,"M64 548 Q38 282 211 41 Q88 220 64 548Z","#ffffff65"),Xe(n,"M182 82 C121 158 73 291 82 327 Q85 338 96 320 Q131 167 182 82Z","#ffffffa6"),Xe(n,"M101 336 Q135 224 164 202 Q132 246 101 336Z","#f0ffff97"),Xe(n,"M75 389 Q75 362 84 356 Q92 355 87 373 L80 399 Q73 410 75 389Z","#ffffff88"),Xe(n,"M69 630 L180 486 Q138 565 69 630 Z M57 671 Q144 608 275 584 Q149 622 57 671 Z","#ffffff53"),Xe(n,"M64 641 Q105 603 120 562 M75 664 Q146 646 221 650 M65 475 Q61 432 68 412",null,"#ffffffb8",3.2),Xe(n,"M104 242 C121 202 125 144 196 55 M81 370 C61 420 64 503 62 524",null,"#ffffff6c",2.5),Xe(n,"M66 540 Q76 580 134 606 L114 609Z","#e4ffff69"),Xe(n,"M59 548 Q62 593 76 607 L57 611Z","#fff9"),n.restore();i>0&&(n.restore(),n.save(),n.globalAlpha=i,o1(n),n.restore()),n.restore();const p=new Path2D;p.moveTo(222,e),p.quadraticCurveTo(500,e-17,778,e),p.quadraticCurveTo(500,e+29,222,e),Xe(n,p,"#8cdaee86","#edffffd4",2),n.translate(0,e),Xe(n,"M226 2 C329 -3 348 13 469 8 S631 8 776 0 Q693 19 491 14 Q305 12 226 2Z","#ffffffac"),Xe(n,"M344 1 Q408 5 453 0 M529 1 Q630 -6 662 0",null,"#ffffffee",2.5);for(const[h,M]of[[253,4],[265,7],[281,4],[311,3],[432,5],[449,8],[462,3],[598,3],[708,7],[721,4],[733,4]])vu(n,h,1-M*.4,M,.9);n.restore()}function o1(n){const e=Sn(n,0,552,0,700,[[0,"#a8dafa00"],[.68,"#a4e4fb19"],[1,"#e5ffffbe"]]);n.fillStyle=e,n.fillRect(0,550,1e3,154);for(const t of[1,-1])n.save(),t<0&&(n.translate(1e3,0),n.scale(-1,1),n.globalAlpha*=.69),Xe(n,"M219 1 C-88 120 -27 554 271 664 Q-119 387 219 1","#d0f6ff3b"),Xe(n,"M210 18 C127 49 40 179 42 253 Q48 263 59 229 C93 105 139 77 210 18","#ffffffa0"),Xe(n,"M118 85 Q56 144 35 247 Q40 148 118 85 M39 281 Q36 326 45 372 Q28 331 39 281","#ffffff9c"),Xe(n,"M47 243 Q61 203 67 214 Q69 221 51 260 Q45 269 47 243 M69 168 Q101 105 160 68 Q116 103 69 168","#fcffffcf"),Xe(n,"M50 405 Q72 588 361 682 Q138 590 50 405 M116 553 Q145 610 271 647 Q167 603 116 553","#fff9"),Xe(n,"M107 538 Q232 652 370 671 M49 207 Q83 94 216 8 M60 400 Q45 346 53 310",null,"#edffff86",2.5),Xe(n,"M56 411 Q118 566 264 615 Q113 537 56 411 M106 135 Q155 59 244 32 Q169 68 106 135","#ffffff4d"),n.restore();Xe(n,"M227 642 Q479 731 774 642 Q527 757 227 642","#ffffff78")}function vu(n,e,t,i,r){n.save(),n.globalAlpha*=r;const s=n.createLinearGradient(e,t-i,e,t+i);s.addColorStop(0,"#ffffffcc"),s.addColorStop(.36,"#dbfcff33"),s.addColorStop(.75,"#3f8da461"),s.addColorStop(1,"#ecffffb0"),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fillStyle=s,n.fill(),n.strokeStyle="#f7ffffdc",n.lineWidth=Math.max(.8,i*.12),n.stroke(),n.beginPath(),n.arc(e-.26*i,t-.41*i,.234*i,0,Math.PI*2),n.fillStyle="#fff",n.fill(),n.restore()}function l1(n,e,t,i,r){n.save(),n.translate(t,i),n.scale(r,r);for(const s of e){if(s.intensity<.04||s.i%4===3)continue;n.save(),n.translate(s.x,-s.y);const a=Math.sin(s.angle)>0?s.angle-Math.PI:s.angle;n.rotate(a),n.scale(s.r*(.93+.65*s.span),s.r*.93);const o=n.createRadialGradient(-.42,-.48,.07,0,0,1.4);o.addColorStop(0,"#f3ffff45"),o.addColorStop(.49,"#d0faff03"),o.addColorStop(.7,"#ffcf9c0a"),o.addColorStop(.91,"#46140835"),o.addColorStop(1,"#40100200"),n.globalAlpha=s.intensity*.7,n.fillStyle=o,n.fillRect(-1.45,-1.45,2.9,2.9),n.rotate(-a*.58-.58*s.x+Math.sin(s.i*9)*.55),n.globalAlpha=s.intensity*(.51+.22*Math.sin(8*s.i)),s.i%3===0?(Xe(n,"M-1.56 .96 C-1.18 -.68 -.83 -1.11 .66 -1.02 C-.76 -.88 -1.02 -.64 -1.56 .96","#e3faff53"),Xe(n,"M-1.28 .03 Q-1.02 -.98 -.17 -1.03 Q-.96 -.78 -1.28 .03 M.16 -.99 L1.18 -1.09 L.34 -.96Z","#fffef4c2")):s.i%3===1?(Xe(n,"M-1.36 .85 Q-1.13 -.45 -.42 -.82 Q-1.01 -.38 -1.36 .85 M-.29 -.88 Q-.13 -.95 .1 -.91 Q-.12 -.88 -.29 -.88","#fff8e7a4"),Xe(n,"M-.78 -.7 Q.31 -1.42 1.84 -.75 Q.34 -1.29 -.78 -.7","#f4faff6a")):(Xe(n,"M.1 .94 Q1.26 .82 1.57 -.62 Q1.04 .72 .1 .94","#ffe7bec7"),Xe(n,"M-.72 -.86 Q-.35 -1.22 .66 -1.04 Q-.35 -1.15 -.72 -.86","#f8ffff99")),n.restore()}n.restore()}function Co(n,e,t,i,r,s){n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fillStyle=s,n.fill()}function c1(n,e,t,i,r){const s=i/.48;if(!(s<0||s>=1)){n.save(),n.globalAlpha=.85*(1-s),n.strokeStyle="white",n.lineWidth=3*r,n.beginPath(),n.ellipse(e,t,(22+150*s)*r,13*s*r,0,0,Math.PI*2),n.stroke();for(let a=0;a<7;a++){const o=(a-3)*36*s*r,l=-(52+42*Math.sin(a*71))*4*s*(1-s)*r;Co(n,e+o,t+l,5*r,7*r,"#ffffffb8"),Co(n,e+o+1,t+l+1,3*r,4*r,"#80aabd")}n.restore()}}function xu(n,e,t,i,r,s){const{cx:a,base:o,maxW:l,maxH:c}=s,f=t.find(ie=>ie.i===t.length-1)??{at:0},u=ke((i-f.at-.3)/.3),d=1-u,m=r?i-t.find(ie=>ie.i===r-1).at:0,g=Math.sin(m*18)*Math.exp(-m*5)*d,_=t.reduce((ie,ze)=>ie+ke((i-ze.at)/.18),0),p=Dn((_-3)/125),h=t.some(ie=>ie.key==="swimmer"),M=h?t.reduce((ie,ze)=>{const S=.43+.22*ke((ze.i-128)/71);return ie+ke((i-ze.at)/S)},0):_,b=h&&(t.length>3||t.some(ie=>ie.id!==0)),y=b?t.filter(ie=>ie.i<Qt).sort((ie,ze)=>ie.i-ze.i):[],{notice:C,crowd:P,crush:A}=ul(M),L=h?ke((M-16)/80):0,E=1-(1-p)**(h?1.32:1.8),v=ke((_-4)/15),w=au(M),I=hl(s.total??t.length),O=ke((M-24)/216),W=I*O,U=1+(t1(I)-1)*O,D=n1(I,w);D.width=1-.065*w+(D.width-1+.065*w)*O,D.height=1+(D.height-1)*O,D.rise*=O;const G=i-f.at,X=I*.051*ke((G+.15)/.62)*(1-ke((G-.47)/.78)),J=l*(.377+.623*E)*(1+.015*g)*D.width,V=c*(.574+.426*E)*(1-.018*g)*D.height*(1-X),ne=444-159*E-44*(h?A:0)-80*w-D.rise,ce=o-V*(1-ne/1e3),j=o-ce,Oe=a-J*.5,Pe=o-V;n.save(),n.translate(a,o),n.scale(J/1e3,V/1e3);const $=n.createRadialGradient(0,0,10,0,0,540);if($.addColorStop(0,"#15566c8a"),$.addColorStop(.74,"#20667740"),$.addColorStop(1,"#307d8a00"),n.save(),n.scale(.896-.28*w,.069),Co(n,11,-74,530,530,$),n.restore(),n.translate(-500,-1e3),n.save(),Ro(n,ne,w),n.clip(),r1(n,ne,r),n.scale(1e3/J,1e3/V),n.translate(-Oe,-Pe),h&&A>0){const ie=n.createLinearGradient(Oe,ce,Oe,o);ie.addColorStop(0,"rgba(76,29,13,"+.87*A**4+")"),ie.addColorStop(.52,"rgba(76,29,13,"+.87*A+")"),ie.addColorStop(1,"rgba(76,29,13,"+.87*Math.sqrt(A)+")"),n.fillStyle=ie,n.fillRect(Oe,ce-10,J,j+10)}W>0&&i1(n,e,t,Oe,ce,J,j,W);const te=[],ge=[],Se=h&&!b?e.swimmers(i,M,t.filter(ie=>ie.i<3).sort((ie,ze)=>ie.i-ze.i)):[];let be=!0;for(const ie of t){if(h&&be&&P>0&&ie.layer>=400){be=!1;const re=n.createLinearGradient(Oe,ce,Oe,o);re.addColorStop(0,"#5d150018"),re.addColorStop(.57,"#59120460"),re.addColorStop(1,"#46130272"),n.globalAlpha=.45*P+.55*A,n.fillStyle=re,n.fillRect(Oe,ce,J,j)}const ze=i-ie.at;if(ze<-.46)continue;if(b&&ie.i<Qt){if(ze<.15){const re=1+ze/.46,pe=Math.sin(ie.phase),Fe=.122*l,Me=s.minY-Fe*.62;te.push([e[Ar[ie.id]],a+pe*l*(1-re)*.18,Me+(ce-Me)*re*re,Fe,pe*(.81+(1-re)*.95),ie.i%2?-1:1])}continue}const S=ke(ze/.43),_e=!h&&t.length===3?Math.sin(i*1.9+ie.phase)*4*d:0,oe=!h&&t.length>3&&ie.i<3&&v<1,le=Se[ie.i],ee=h?.055*Math.sin(ie.phase+ze*3)*(1-L):0,Ne=oe?[.641,.311,.627][ie.i]*(1-v)+ie.x*v:ie.x+ee,H=oe?[.238,.48,.736][ie.i]*(1-v)+ie.y*v:h?.86-(.86-ie.y)*(.55+.45*L):ie.y,ye=a+J*(le?le.x-.5:(Ne-.5)*S),Ie=ce+j*(le?le.y:H*S+.05*Math.sin(ze*12)*Math.exp(-ze*4))+_e,Ze=ie.width*l*(t.length===3?.377:1),R=le?le.width*J:h?J*ie.width*(1.36-.36*L)*U*(1-.27*Ps(W)):t.length===3?Ze:Math.min(Ze,J*(.38+.09*E)),x=le?l*.122:Math.min(.125*l,R),z=Math.sin(ie.phase),K=(1-S)*z*.81,se=le?le.angle:oe?[.12,-.13,-.12][ie.i]*(1-v)+ie.angle*v:ie.angle,Q=le?1:ie.flip;let xe=le??e[ie.key];if(h&&!le&&xe.calm){const re=(C*.18+P*.42+A*.4)*S,pe=.46+.48*(ie.phase/(2*Math.PI));re<pe*.43?xe=xe.calm:re<pe&&(xe=xe.wary)}else oe&&v<.42&&(xe=e[["model0","curious","up"][ie.i]]);if(ze<0){const re=1+ze/.46,pe=s.minY-x*.62;te.push([xe,a+z*l*(1-re)*.18,pe+(ce-pe)*re*re,x,se+z*(.81+(1-re)*.95),Q]);continue}const he=x+(R-x)*S,Re=[xe,ye,Ie,he,se+K,Q],Le=!h&&(t.length===3||ie.i%2===0);if(S>.42&&ie.layer>=487&&Le){const[re,pe]=xe.mouth??[.24,-.08],Fe=re*Q,Me=se+K,me=ye+he*(Fe*Math.cos(Me)-pe*Math.sin(Me)),Be=Ie+he*(Fe*Math.sin(Me)+pe*Math.cos(Me));ge.push({bx:me,by:Be,lead:le,phase:ie.phase,side:Math.sign(Fe),amount:ke((S-.42)/.58)})}ze<.22&&te.push(Re),n.globalAlpha=(ie.layer<400?.89+.11*ie.y:1)*ke(ze/.16),Qi(n,...Re)}if(b){const ze=s.still||!I&&u===1?Math.min(2320,Math.ceil(J*2)):I?1200:960,S=e.school(y,i,M,j/J,ze,f.at+.79-i,U);n.globalAlpha=1,n.drawImage(S.canvas,Oe,ce+(j-S.height*J)/2,J,S.height*J),l1(n,S.patches,a,ce+.5*j,J);for(const _e of S.streams)ge.push({..._e,bx:a+J*_e.x,by:ce+j*.5-J*_e.y})}if(n.restore(),a1(n,ne,u,w),s.spray?Object.assign(s.spray,{left:Oe,top:Pe,width:J,height:V,line:ne,age:G,total:s.total}):_u(n,s.total,ne,G+(s.sprayOffset||0)),n.restore(),n.save(),n.globalAlpha=1,w>0){const ie=n.getTransform();n.translate(Oe,Pe),n.scale(J/1e3,V/1e3),Ro(n,ne,w),n.clip(),n.setTransform(ie)}for(const{bx:ie,by:ze,lead:S,phase:_e,side:oe,amount:le}of ge){const ee=S?4:3;for(let Ne=0;Ne<ee;Ne++){const H=(Ne/ee+_e*.32+(h?i:Math.min(i,f.at+.58))*.69)%1,ye=l*U*(S?.0088:t.length===3?.0043:.0064)*(.49+.7*Math.sin(H*3.14)),Ie=ie+oe*(l*.009+J*(S?.065:.035)*H)+J*.011*Math.sin(_e+6*H),Ze=ze-j*(.024+H*(S?.24:.19));Ze>ce+ye*1.2&&Ie>Oe+J*.1&&Ie<Oe+J*.9&&vu(n,Ie,Ze,ye,le*Math.sin(H*Math.PI)**.6)}}n.restore(),n.save(),n.beginPath(),n.rect(0,s.minY,1700,o-s.minY),n.clip();for(const ie of te)n.globalAlpha=(1-ke((ie[2]-ce)/(ie[3]*.53)))*ke((ie[2]-s.minY+ie[3]*.26)/(ie[3]*.6)),Qi(n,...ie);n.globalAlpha=1;for(const ie of t)(ie.i<4||ie.i%7===0)&&c1(n,a,ce,i-ie.at,(ie.i<3?1:.6)*l/1130);n.restore()}const Mu="#fff8e7",Ls='"Hiragino Mincho ProN","Yu Mincho","YuMincho","Noto Serif CJK JP","Noto Serif JP","MS PMincho",serif',gr=Ls,yu=Ls,f1=["calm","sarasa","curious","gold","turtle","loach","side"];function Mt(n,e,t,i,r,s=!1,a="left"){n.fillStyle=n.strokeStyle=Mu,n.font=(s?"900 ":"bold ")+r+"px "+(s?yu:gr),n.textAlign=a,n.lineJoin="round",n.lineWidth=r*(s?.011:.038),n.strokeText(e,t,i),n.fillText(e,t,i)}function Bc(n,e,t,i){n.save(),n.translate(t,i),n.strokeStyle="#0b85b7",n.lineWidth=5,n.lineCap="round",n.fillStyle="#fffefd",n.beginPath(),n.ellipse(47,43,39,36,-.5,0,2*Math.PI),n.fill(),n.stroke(),n.lineWidth=9,n.beginPath(),n.moveTo(22,73),n.lineTo(4,97),n.stroke(),Qi(n,e.profile,47,43,60,-.83,-1),n.fillStyle="#55bccc",n.fill(new Path2D("M82 77 Q68 99 82 99 Q96 99 82 77")),Mt(n,Ki.title,109,52,54),Mt(n,F.subtitle,111,88,25),n.restore()}function Po(n,e,t,i){if(n.save(),n.translate(t,i),il(e.order.length)){Mt(n,e.line,169,45,25,!1,"center"),n.restore();return}n.fillStyle="#0c2035ad",n.strokeStyle="#c5ecf4db",n.lineWidth=1.9;const r=new Path2D("M53 0 H283 C358 0 358 71 283 71 H68 Q49 71 37 68 Q25 78 3 81 Q18 74 22 63 C-16 46 -5 0 53 0Z");n.fill(r),n.stroke(r),Mt(n,e.line,169,45,26,!1,"center"),n.restore()}function Lo(n,e,t){return Math.min(e,t/(String(n).length*.68))}const u1=n=>n.level?F.trialPrefix+ji[n.level].name:n.practiceLength==="long"?F.practice+"・"+F.difficult:F.practice;function h1(n,e){n.save(),n.font="bold 32px "+gr;const t=n.measureText(e).width,i=32*Math.min(1,318/Math.max(1,t)),r=t*i/32+47;n.translate(0,103);const s=n.createLinearGradient(0,0,r,0);s.addColorStop(0,"#c3ffff"),s.addColorStop(.27,"#69c5d99c"),s.addColorStop(.71,"#89e2ef"),s.addColorStop(1,"#b8faff9c"),n.strokeStyle=s,n.lineWidth=1.8,n.lineCap="round",n.beginPath(),n.moveTo(10,-22),n.bezierCurveTo(r*.31,-31,r*.59,-20,r-14,-25),n.bezierCurveTo(r+8,-25,r+5,21,r-12,24),n.bezierCurveTo(r*.69,29,r*.31,21,17,26),n.bezierCurveTo(-7,28,-4,-15,10,-22),n.stroke(),n.lineWidth=1.35,n.beginPath(),n.moveTo(2,-5),n.quadraticCurveTo(1,-25,24,-26),n.moveTo(r-44,29),n.quadraticCurveTo(r+4,31,r-2,6),n.stroke();for(const[a,o,l]of[[r-3,-22,5.2],[r+7,-13,2.8],[8,22,3.8]])n.beginPath(),n.arc(a,o,l,0,Math.PI*2),n.fillStyle="#70e0f23b",n.fill(),n.stroke(),n.beginPath(),n.arc(a-1,o-1,l*.59,3.7,5.2),n.strokeStyle="#f3ffff",n.stroke();Mt(n,e,r*.5,i*.355,i,!1,"center"),n.restore()}function Su(n,e,t){n.save(),n.translate(3,-8),n.save(),n.scale(.84,.84),jv(n,e),n.fillStyle=Mu,n.font="900 43px "+Ls,n.textAlign="left",n.fillText(Ki.title,83,46),n.font="bold 16px "+gr,n.letterSpacing="1.5px",n.fillText(F.subtitle,86,73),n.restore(),n.fillStyle="#b8f3f8",n.font="bold 20px "+gr,n.textAlign="right";const i=!t.level&&t.practiceLength==="long";i&&n.fillText(F.difficult,372,57),t.level&&n.fillText(F.trial,372,23),n.font="bold 25px "+gr,n.fillText(t.level?ji[t.level].name:F.practice,372,t.level?57:i?28:43),h1(n,t.name??F.guest),n.restore()}function d1(n,e,t){n.save(),n.translate(e,t),n.rotate(-.055),n.fillStyle="#dc4b3f",n.strokeStyle="#ff9870",n.lineWidth=2,n.beginPath(),n.roundRect(-29,-29,58,58,9),n.fill(),n.beginPath(),n.roundRect(-33,-33,66,66,12),n.stroke(),n.font="900 43px "+Ls,n.textAlign="center",n.fillStyle="#fff9e7",n.fillText(F.unit,0,15),n.restore()}function bu(n,e,t,i,r){const s=e.toLocaleString(F.locale);n.save(),n.font="900 130px "+yu;const a=130*Math.min(1,r/n.measureText(s).width);Mt(n,s,t,i-(130-a)*.31,a,!0,"right"),d1(n,t+55,i-44),n.restore()}function Eu(n,e,t,i,r,s){n.save(),n.translate(i,r),n.scale(1,.64);const a=s*.68,o=n.createRadialGradient(0,0,0,0,0,a);o.addColorStop(0,t===0?"#ffb56151":"#a9eaffad"),o.addColorStop(.52,t===0?"#ffbd8418":"#7accee43"),o.addColorStop(1,"#78cdea00"),n.fillStyle=o,n.fillRect(-a,-a,2*a,2*a),n.restore(),Qi(n,e,i,r,s,0,[2,3,5].includes(t)?-1:1)}function p1(n,e,t,i,r,s,a,o){n.save(),n.translate(69,39),Su(n,e,t);const l=t.countsAt.ids,c=258-(l.length-1)*37;l.forEach((d,m)=>{if(!i[d])return;const g=t.countsAt.first[d];n.globalAlpha=ke((s-g+.07)/.29);const _=c+m*74+9*(1-n.globalAlpha);Eu(n,e[Ar[d]],d,77,_,122),Mt(n,i[d].toLocaleString(F.locale),293,_+15,Lo(i[d],43,139),!0,"right"),Mt(n,F.unit,309,_+12,25)}),n.globalAlpha=a,n.fillStyle="#a6e1e78a",n.fillRect(10,385,354,2);const f=528+11*(1-a);bu(n,r,277,f,273),n.globalAlpha=o;const u=t.sample?F.example:t.correct==null?t.score.toLocaleString(F.locale)+F.points:t.correct.toLocaleString(F.locale)+F.keys;Mt(n,u,12,587,Lo(u,27,167),!0),t.sample||Mt(n,F.accuracy+t.accuracy+"%",366,586,23,!1,"right"),Po(n,t,7,640+9*(1-o)),n.restore()}function m1(n,e,t,i,r,s,a,o,l){if(t.trio&&!s)return p1(n,e,t,i,r,o,l,a);n.save();const c=t.sample?F.example:t.correct==null?t.score.toLocaleString(F.locale)+F.points:t.correct.toLocaleString(F.locale)+F.keys;if(s)t.trio?(n.save(),n.translate(40,32),Su(n,e,t),n.restore()):Bc(n,e,38,37),n.globalAlpha=l,bu(n,r,762,129,321),n.globalAlpha=t.trio?a:1,Mt(n,c,155,198,Lo(c,34,258),!0,"center"),t.sample||Mt(n,F.accuracy+t.accuracy+"%",450,198,28);else{Bc(n,e,53,18);const u=r>=100?157:169;Mt(n,r,202,247,u,!0,"center"),Mt(n,F.unit,r>=100?367:r>9?321:275,242,75),Mt(n,c,63,294,35,!0),t.sample||Mt(n,F.accuracy+t.accuracy+"%",250,292,26)}const f=t.countsAt.ids;f.forEach((u,d)=>{if(!i[u])return;n.globalAlpha=t.trio?ke((o-t.countsAt.first[u]+.07)/.29):1;const m=s?450+(d-(f.length-1)/2)*(r>=1e3?188:118):135,g=s?257:347+d*(f.length<4?78:51),_=u===5?118:u===6?74:f.length>3?78:96;Eu(n,e[(t.trio?Ar:f1)[u]],u,m,g,s?Math.min(97,_):_),s?Mt(n,i[u]+F.unit,m,g+66,28,!1,"center"):(Mt(n,i[u],277,g+12,33,!0,"right"),Mt(n,F.unit,285,g+11,28))}),n.globalAlpha=a,s?(n.translate(241,1088+10*(1-a)),n.scale(1.25,1.25),Po(n,t,0,0)):Po(n,t,53,695+9*(1-a)),n.restore()}const Tu=n=>n?fl(n-1,n):0,pl=n=>Tu(n.order.length)+(n.trio?1.33:.85);function zc(n,e,t,i,r,s,a=null,o=0){const l=s?900:1600,c=s?1310:900,f=t.countsAt(r),u=f.reduce((h,M)=>h+M,0),d=i.length===t.order.length?u:i.reduce((h,M)=>h+ +(M.at<=r),0),m=pl(t),g=t.trio?ke((r-Tu(i.length)-.26)/.72):1,_=ke((r-m+.25)/.25);e1(n,l,c,s,e.river);const p=s?{cx:450,base:1040,minY:343,maxW:893,maxH:682}:{cx:1004,base:868,minY:0,maxW:1132,maxH:863};p.total=t.order.length,p.still=r>=m,p.spray=a,p.sprayOffset=o,xu(n,e,i,t.trio?su(r,m,i.length):r,d,p),m1(n,e,t,f,u,s,_,r,g)}function g1(n,e){const t=n.querySelector("nav");Ir(t);const i=n.querySelector("[data-action=back]"),r=n.querySelector("[data-action=save]");let s="";const a=n.querySelector("[data-action=change]");function o(V,ne,ce){V.textContent=ce,document.body.classList.contains("glass")&&V.insertAdjacentHTML("afterbegin",Et(ne))}let l,c,f,u,d,m,g,_;const p=document.createElement("canvas");p.className="drops",p.setAttribute("aria-hidden","true"),e.after(p);let h,M=0,b=0;function y(V){if(!h||n.hidden||L.matches)return;const ne=(V-b)*.001;ne-M>=.03&&(M=ne,C()),m=requestAnimationFrame(y)}function C(){const V=p.getContext("2d"),{total:ne,age:ce,left:j,top:Oe,width:Pe,height:$,line:te}=h;V.setTransform(1,0,0,1,0,0),V.clearRect(0,0,p.width,p.height),V.setTransform(Pe/1e3,0,0,$/1e3,j,Oe),_u(V,ne,te,ce+M)}function P(){p.hidden=!0,h=null,M=0}function A(){h&&(b=performance.now()-M*1e3,m=requestAnimationFrame(y))}const L=matchMedia("(prefers-reduced-motion: reduce)"),E=()=>l?.redOnly?"red":l?.trio?"trio":"result",v=()=>g+(L.matches||!(l.redOnly||l.trio)?0:ru(c.length));function w(V){f||(f=V);const ne=(V-f)/1e3;l.order.length>=500&&ne-_>.05&&(f=V-(_+.05)*1e3),_=Math.min(v(),(V-f)/1e3),I(_),_>=g&&t.classList.add("finished"),_<v()?m=requestAnimationFrame(w):A()}function I(V){const ne=e.getContext("2d");ne.setTransform(e.width/(d?900:1600),0,0,e.height/(d?1310:900),0,0),h=V>=g&&l.order.length>=500&&!L.matches?{}:null,zc(ne,u,l,c,V,d,h,M),p.hidden=!h,h&&C()}function O(){if(n.hidden)return;d=innerWidth/innerHeight<1.18;const V=d?900:1600,ne=d?1310:900,ce=Math.min(innerWidth/V,(innerHeight-(d?56:0))/ne),j=Math.min(2,Math.max(1,ce*devicePixelRatio));n.classList.toggle("compact",d);const Oe=(innerHeight-(d?56:0)-ne*ce)/2;n.classList.toggle("fits-sister-game",Oe>=64);const Pe=e.parentElement;Pe.style.width=V*ce+"px",Pe.style.height=ne*ce+"px",e.width!==Math.round(V*j)&&(e.width=Math.round(V*j)),e.height!==Math.round(ne*j)&&(e.height=Math.round(ne*j)),l.order.length>=500&&(p.width=V,p.height=ne),u&&I(_||0)}function W(V=!1){!u||n.hidden||(cancelAnimationFrame(m),P(),f=0,_=0,t.classList.remove("finished"),L.matches&&!V?U():(l.order.length>=500&&I(0),m=requestAnimationFrame(w)))}function U(){!u||n.hidden||(cancelAnimationFrame(m),_=g,I(g),t.classList.add("finished"),_<v()?(f=performance.now()-g*1e3,m=requestAnimationFrame(w)):A())}function D(){if(!u||s==="wall")return;_<g&&U();const V=document.createElement("a");V.download=Ki.title+l.order.length+F.unit+".png";const ne=document.createElement("canvas");ne.width=d?1800:3200,ne.height=d?2620:1800;const ce=ne.getContext("2d");ce.scale(2,2),zc(ce,u,l,c,_,d,null,M),V.href=ne.toDataURL(),V.click(),ui("image_save",{mode:s||"result"})}r.onclick=D;const G=()=>{ui("bag_replay",{mode:s||"result"}),W(!0)};t.querySelector("[data-action=play]").onclick=G;const X=()=>(l.level||(we.length=l.practiceLength==="long"?"long":"auto"),ui("game_retry",{mode:l.level?"trial":"calm",difficulty:l.level||we.length}),l.level?"challenge/"+l.level:"play");a.onclick=()=>location.hash=l.correct!=null?X():E()+"/"+(l.order.length===3?128:3),i.onclick=()=>location.hash=s,e.onclick=()=>{_<g&&U()},window.addEventListener("resize",O),window.addEventListener("keydown",V=>{if(V.repeat||V.metaKey||V.ctrlKey||V.altKey||V.target.closest?.(".sister-game")||location.hash==="#pond"||location.hash==="#play"||location.hash.startsWith("#challenge/")||document.querySelector("dialog[open]"))return;const ne=!n.hidden&&(l?.correct!=null||s),ce={3:3,6:60,1:128,2:200}[V.key],j=n.hidden?"trio":E();!ne&&ce&&(j!=="result"||To[ce])&&(location.hash=j+"/"+ce),!n.hidden&&(!ne&&V.key.toLowerCase()==="m"&&l&&Dc[l.order.length]&&(location.hash=(l.trio?"red/":"trio/")+l.order.length),ne&&!s&&V.key==="Enter"&&V.target.tagName!=="BUTTON"&&(location.hash=X()),V.key==="Escape"&&(location.hash=s),V.code==="Space"&&V.target.tagName!=="BUTTON"&&(V.preventDefault(),_<g?U():G()))});let J=0;return async function(ne,ce,j,Oe=""){s=Oe;const Pe=++J;P(),cancelAnimationFrame(m),t.classList.remove("finished");const $=ce==="trio"?Lv(ne):{red:Dc,result:To}[ce]?.[ne];if(n.scrollTop=0,n.classList.toggle("has-sister-game",er==="ja"&&!!j&&!s),n.hidden=!j&&!$,n.hidden)return;n.classList.toggle("interlude",!!j?.level&&!s),n.classList.remove("unveiled");const te=j??$,ge=j?te.phase:s==="wall"?ev[ne]:new URLSearchParams(location.search).get("phase"),Se=Mo.includes(ge)?ge:"night";l={...te,phase:Se,line:sv(te.order.length,te.line,te.remark),countsAt:Fv(te.order)},c=ou(l),u=null,_=0,g=pl(l),n.querySelector(".notice").textContent=te.storageError?F.storageError:"",r.hidden=s==="wall",a.hidden=!!s,o(i,s?"next":"house",s?F.back:F.home),o(a,j?"start":"skip",j?F.retry:ne===3?F.next128:F.next3);const be=l.countsAt(1/0),ie=j?F.correctLabel+j.correct+F.accuracyLabel+j.accuracy+"% "+[0,2,4].map(_e=>tu[_e]+be[_e]+F.unit).join(" "):"";e.setAttribute("aria-label",Ki.title+" "+ne+F.unit+" "+l.line+ie+(j?" "+j.name+" "+u1(l):"")),O();const[ze,S]=await Promise.all([gu(Se),mu(ce==="result",c,l.order)]);Pe===J&&(n.classList.contains("interlude")&&n.classList.add("unveiled"),e.dataset.phase=Se,u={...S,river:ze},l.trio&&ne>=500&&!L.matches&&u.school(c.filter(_e=>_e.i===0),.5,0,.7,1200,0),W())}}async function _1(n,e=280){const t=ou(n),i=await gu(n.phase||"night"),r=await mu(!1,t,n.order),s=document.createElement("canvas");s.width=s.height=e;const a=s.getContext("2d");if(a.fillStyle="#166275",a.fillRect(0,0,e,e),i){a.save(),a.filter="blur("+e*.012+"px)";const m=e*1.1,g=m*i.width/i.height;a.drawImage(i,e*.5-g*.59,-e*.05,g,m),a.restore()}const o=n.order.length,c=1-(1-Math.min(1,Math.max(0,(o-3)/125)))**1.32,f=560+595*c,u=(f+863*(.574+.426*c))*.5,d=pl(n);return a.scale(e/f,e/f),xu(a,r,t,su(d,d,t.length),t.length,{cx:f*.5,base:u,minY:0,maxW:1132,maxH:863,total:o,still:!0,spray:null,sprayOffset:0}),s.toDataURL("image/webp",e>300?.92:.82)}const sr=new URLSearchParams(location.search).get("ui")==="classic";document.body.classList.toggle("glass",!sr);const as=sr?gv:Et,_r={3:"/print-3.webp",60:"/print-60.webp",128:"/print-128.webp",200:"/print-200.webp"},qt=document.createElement("main");qt.id="home";qt.hidden=!0;const Ye=document.createElement("dialog");Ye.id="sheet";Ye.setAttribute("aria-labelledby","sheet-title");document.body.append(qt,Ye);if(!sr)for(const[n,e]of Object.entries({save:"download",play:"replay",back:"house"}))document.querySelector('[data-action="'+n+'"]').insertAdjacentHTML("afterbegin",Et(e));const v1=[["practice","calm",F.practice],["trial","trial",F.trial],["settings","gear",F.settings]];qt.innerHTML=`
  <button class="profile" data-go="profile">${as("account")}<span></span></button>
  <div class="center">
    <h1><img class="glass-title" src="${Ki.logo}" alt="${Ki.title}"><span>${F.subtitle}</span></h1>
    <nav>${v1.map(([n,e,t])=>'<button data-go="'+n+'">'+as(e)+"<span>"+t+"</span>"+as("next")+"</button>").join("")}</nav>
    <button class="how" data-go="how">${sr?"<b>?</b>":Et("how")} ${F.how}</button>
  </div>
  <button class="stack" data-go="wall"><span class="photos">
    <i><img alt="" src="${_r[3]}"></i><i><img alt="" src="${_r[60]}"></i>
    <i><img alt="" src="${_r[128]}"><strong>${F.wall}${as("next")}</strong></i>
  </span></button>`;Ir(qt);function ml(n){if(qt.hidden=!n,n||(Ds(),Ye.close()),qt.querySelector(".profile span").textContent=we.name,n){const e=we.album.find(i=>i.shown),t=qt.querySelector(".photos i:last-child img");t.src=e?.image||yn.get(e?.record.id)||_r[128],e?.record.id&&!e.image&&!yn.has(e.record.id)&&requestAnimationFrame(async()=>{if(!qt.hidden)try{const i=await Ru(e.record);!qt.hidden&&we.album.find(r=>r.shown)===e&&(t.src=i)}catch{}})}}const os=()=>!qt.hidden,Hc=()=>Ye.open,Ji=(n,e)=>{const t={mine:"album",wall:"camera",ranking:"star",pond:"turtle"}[n];return'<button data-go="'+n+'">'+(t&&!sr?Et(t):"")+e+"</button>"};function In(n,e){Ds(),clearTimeout(gl),Ye.innerHTML='<button aria-label="'+F.close+'" class="close" data-go="close">'+(sr?"×":Et("close"))+'</button><h2 id="sheet-title">'+n+'</h2><div class="sheet-content">'+e+"</div>";const t=Ye.querySelector(".return");t&&Ye.querySelector(".close").replaceWith(t),Zf(Ye),Ye.querySelector(".sheet-content").scrollTop=0}let gl;function wu(){In(F.practice,`
    <p>${F.practiceHelp}</p>${je?"<small>"+F.cloudNotice+"</small>":""}
    <div class="choices lengths">
      <button data-go="length" data-length="auto">${yo.auto.label}<small>${yo.auto.example}</small></button>
      <button data-go="length" data-length="long">${F.hardPractice}<small>${F.hardExample}</small></button>
    </div>`)}function x1(){In(F.trial,`
    <p>${F.trialHelp}</p>${je?"<small>"+F.cloudNotice+"</small>":""}
    <div class="choices">${Object.entries(ji).map(([n,e])=>'<button data-go="level" data-level="'+n+'">'+e.name+"<small>"+e.paper+"</small></button>").join("")}</div>
    <div class="score-links">${Ji("ranking",F.sharedScores)}</div>`)}function M1(n){Ye.querySelector(".launching")||(n.classList.add("launching"),gl=setTimeout(()=>{if(!Ye.open||!n.isConnected)return;const{length:e,level:t}=n.dataset;t?we.level=t:we.length=e,Un(),Ye.close(),location.hash=t?"challenge/"+t:"play"},155))}async function Vc(n=we.level){In(F.sharedScores,`
    <button data-go="trial" class="return" aria-label="${F.backLevel}">${Et("next")}</button>
    <div class="ranking-layout"><div class="rank-tabs">${Object.entries(ji).map(([s,a])=>'<button data-go="division" data-id="'+s+'" aria-pressed="'+(n===s)+'">'+a.name+"</button>").join("")}</div>
    <div class="board"><div class="columns">${F.rankHeaders.map(s=>"<span>"+s+"</span>").join("")}</div>
    <ol aria-label="${ji[n].name}"></ol><small role="status">${F.loading}</small></div>
    </div>${un?'<p class="caption">'+F.sharedHelp+"</p>":""}`);const e=Ye.querySelector("ol"),t=Ye.querySelector("[role=status]");if(!un){t.textContent=F.offlineRanking;return}let i;try{i=await wv(n,Rr)}catch{t.textContent=F.scoreError;return}if(!e.isConnected)return;t.textContent=i.length?"":F.emptyScore;let r=0;i.forEach((s,a)=>{(!a||s.n!==i[a-1].n||s.accuracy!==i[a-1].accuracy)&&(r=a+1);const o=document.createElement("li");o.value=s.place||r,o.innerHTML="<b></b><span></span><small></small><strong></strong>";const[l,c,f,u]=o.children;l.textContent=o.value,c.textContent=s.name,f.textContent=s.accuracy+"%",u.textContent=s.n.toLocaleString(F.locale)+F.unit,e.append(o)})}const Au={wall:{sort:"new",scroll:0},mine:{sort:"new",scroll:0}},yn=new Map;async function Ru(n){const e=n.id||"memory/"+n.stamp;if(yn.has(e))return yn.get(e);const t=await _1(n);return yn.set(e,t),yn.size>40&&yn.delete(yn.keys().next().value),t}let Es;function Ds(){Es?.disconnect(),Es=null}function y1(n,e){Ds();const t=new IntersectionObserver(r=>{for(const{isIntersecting:s,target:a}of r){if(!s)continue;t.unobserve(a);const o=e.get(a);i=i.then(async()=>{await new Promise(requestAnimationFrame),!(t!==Es||!a.isConnected)&&(a.src=await Ru(o.record))}).catch(()=>{a.alt=F.openBag})}},{root:Ye.querySelector(".sheet-content"),rootMargin:"120px"});let i=Promise.resolve();Es=t;for(const r of n.querySelectorAll("img:not([src])"))t.observe(r)}function S1(n,e,t){const i='<button class="return" aria-label="'+F.returnAlbum+'">'+Et("next")+"</button>",r=e?'<button data-choice="">'+F.withdraw+"</button>":Object.entries(F.reasons).map(([l,c])=>'<button data-choice="'+l+'">'+c+"</button>").join("");In(e?F.withdraw:F.flag,i+"<p>"+(e?F.withdrawal:F.flagIntro)+'</p><div class="choices">'+r+'</div><small role="status"></small>');const s=Ye.querySelector(".choices"),a=Ye.querySelector("[role=status]"),o=Ye.querySelector(".return");o.onclick=()=>Gi(n),s.onclick=async l=>{const c=l.target.closest("[data-choice]");if(c){for(const f of s.children)f.disabled=!0;a.textContent=F.loading;try{if(await Sv(t,c.dataset.choice),!s.isConnected||!Ye.open)return;s.remove(),a.textContent=e?F.withdrawDone:F.flagDone;const f=document.createElement("button");f.tabIndex=-1,f.textContent=F.returnAlbum,f.onclick=()=>Gi(n),a.after(f)}catch(f){a.textContent=f.status===429?F.busy:F.manageFailed;for(const u of s.children)u.disabled=!1}}}}async function Gi(n){const e=Au[n?"mine":"wall"];e.page??=0;const t=n?"wall":"mine";In(n?F.mine:F.wall,`
    <div class="tabs">
      ${Ji(t,n?F.wall:F.mine)}
      <select aria-label="${F.order}"><option value="new">${F.newest}</option><option value="likes">${F.popular}</option></select>
      <button data-go="refresh" aria-label="${F.refresh}" title="${F.refresh}">${Et("replay")}</button>
    </div>
    <div class="gallery"></div><small role="status"></small>`);const i=Ye.querySelector(".gallery"),r=Ye.querySelector("[role=status]"),s=Ye.querySelector("select");s.value=e.sort;const a=Ye.querySelector("[data-go=refresh]");a.onclick=()=>{e.scroll=e.page=0,Gi(n)},je&&(r.textContent=F.loading);const o=await eu({mine:n,sort:e.sort,page:e.page});if(!i.isConnected||!Ye.open)return;const l=new Map;for(const{record:g,image:_,shown:p}of we.album){if(!n&&(!p||je&&o))continue;const h="memory/"+g.stamp,M=g.id||h;l.set(M,{record:g,image:_,key:h,id:M})}if(!n){for(const[g,_]of Xt)l.has(g)||l.set(g,{record:_,key:"post/"+g,id:g});if(!je||!o||!Xt.size&&!e.page)for(const g of[128,3,200,60]){const _="trio/"+g;l.set(_,{key:_,id:_,image:_r[g],n:g})}}const c=new Map,f=new Set(we.album.map(g=>g.record.id)),u=[...l.values()];function d(){(!je||n||!o||e.sort==="likes")&&u.sort((g,_)=>(e.sort==="likes"?ds(_.id).count-ds(g.id).count:0)||(_.record?.stamp??0)-(g.record?.stamp??0));for(const g of u)i.append(g.node)}if(s.onchange=()=>{e.sort=s.value,e.page=e.scroll=Ye.querySelector(".sheet-content").scrollTop=0,je&&!n?Gi(!1):d()},r.textContent="",je&&!n&&(e.page||ys)){const g=document.createElement("div");g.className="feed-pages";for(const[_,p]of[[-1,F.previousPage],[1,F.nextPage]]){if(_<0?!e.page:!ys)continue;const h=document.createElement("button");h.textContent=p,h.tabIndex=-1,h.onclick=()=>{e.page+=_,e.scroll=0,Gi(!1)},g.append(h)}r.after(g)}o?u.length?!un&&!n&&(r.textContent=F.localPhotos):r.textContent=F.noPhotos:r.textContent=F.offline;for(const g of u){let E=function(){const{liked:v,count:w}=ds(p);L.setAttribute("aria-pressed",String(!!v)),L.setAttribute("aria-label",F.likeLabel(P,A,w)),L.innerHTML=Et(v?"liked":"like")+"<span>"+w.toLocaleString(F.locale)+"</span>"};var m=E;const{key:_,id:p,record:h}=g,M=g.node=document.createElement("div");M.dataset.key=_,M.innerHTML='<button class="photo"><img alt=""><span><b></b><strong></strong></span></button><button class="like"></button>';const b=M.querySelector(".photo");if(b.dataset.go=_,h?.level){const v=document.createElement("em");v.className="trial-stamp",v.textContent=F.trial,b.prepend(v)}const y=b.querySelector("img"),C=g.image||yn.get(p);C?y.src=C:c.set(y,g);const P=h?.name??F.example,A=(h?.order.length??g.n).toLocaleString(F.locale)+F.unit;b.querySelector("b").textContent=P,b.querySelector("strong").textContent=A,b.onclick=()=>{e.scroll=Ye.querySelector(".sheet-content").scrollTop};const L=M.querySelector(".like");if(je&&!h){L.remove();continue}if(je){const v=n||f.has(p);if(n&&!Ev(p)){if(L.remove(),o){const I=document.createElement("small");I.className="private-bag",I.textContent=F.privateBag,M.append(I)}continue}const w=document.createElement("button");w.className="bag-options",w.textContent="•••",w.title=v?F.withdraw:F.flag,w.setAttribute("aria-label",w.title),w.onclick=()=>{e.scroll=Ye.querySelector(".sheet-content").scrollTop,S1(n,v,p)},M.append(w)}L.onclick=async()=>{L.disabled=!0;try{await Tv(p),E(),e.sort==="likes"&&d()}catch{r.textContent=F.likeError}finally{L.disabled=!1}},E()}d(),Ir(i),y1(i,c),Ye.querySelector(".sheet-content").scrollTop=e.scroll}function b1(){const n=F.guide;In(F.how,`<div class="guide">
    <div class="lesson">${n.catch}<small>${n.switch}</small></div>
    <div class="rules">
      <section><div>${Et("calm")}</div><h3>${F.practice}</h3>
        <strong>${n.practice}</strong><small>${n.unlimited}</small></section>
      <section><div>${Et("trial").repeat(3)}</div><h3>${F.trial}</h3>
        <strong>${n.trial}</strong><small>${n.wear}<br>${n.rank}</small></section>
    </div>
    <dl>
      <div><dt><kbd>Space</kbd></dt><dd><b>${n.release}</b><small>${n.rest}</small></dd></div>
      <div><dt><kbd>Enter</kbd></dt><dd><b>${n.end}</b><small>${n.confirm}</small></dd></div>
      <div><dt><i aria-hidden="true" class="touch-ring"></i></dt><dd><b>${n.touch}</b><small>${n.ripple}</small></dd></div>
    </dl>
    <div class="guide-choices">${Ji("practice",F.practice)}${Ji("trial",F.trial)}</div>
  </div>`)}function E1(){In(F.settings,`
    <div class="mix">
      ${[["nature",F.nature],["chime",F.chime],["typing",F.typing],["catch",F.catchSound]].map(([n,e])=>"<label>"+e+'<input aria-label="'+e+F.volume+'" type="range" min="0" max="100" data-volume="'+n+'" value="'+we[n]+'"><output>'+we[n]+"</output></label>").join("")}
      <small>${we.muted?F.muted:F.listen}</small>
    </div>
    ${Ji("pond",F.watch)}<small>${F.pondHelp}</small>
    <p class="auto">${je?F.cloudNotice:un?F.auto+"<br>"+F.published:F.ownInfo}</p>
    ${Bi?`<label class="stats"><input type="checkbox" ${lf()?"checked":""}> ${F.allowStats}</label>
      <small>${je?F.cloudStats:F.gaStats}</small>`:""}
    <button data-go="data-use" class="data-use">${F.dataUse}</button>`)}Ye.oninput=n=>{const e=n.target.dataset.volume;e&&(V_(e,n.target.valueAsNumber),n.target.nextElementSibling.textContent=n.target.value,Ye.querySelector(".mix small").textContent=F.listen)};Ye.onchange=n=>{if(n.target.matches(".stats input")){oh(n.target.checked),n.target.checked=lf();return}n.target.dataset.volume&&(Un(),G_(n.target.dataset.volume))};function Cu(n){const e=n.target.closest("[data-go]");if(!e)return;const t=e.dataset.go;if(t==="close"){_l();return}if(t==="profile"){In(F.profile,`<form class="profile-edit">
      <label for="nickname">${F.name}</label>
      <div><input id="nickname" maxlength="12" autocomplete="off" required><button type="submit" class="primary">${F.save}</button></div>
      <small role="status">${F.renameHelp}${je?"<br>"+F.cloudNotice:""}</small>
      </form>${Ji("mine",F.mine)}`);const i=Ye.querySelector("input");i.value=we.name,Ye.querySelector("form").onsubmit=r=>{if(r.preventDefault(),!Mv(i.value.trim()||F.guest)){Ye.querySelector("[role=status]").textContent=F.nameError;return}ml(!0),Ye.close()},i.focus();return}if(t!=="refresh"){if(e.matches(".photo")){location.hash=(location.hash==="#wall"?"wall/":"")+t;return}if(t==="settings")return E1();if(t==="data-use")return In(F.dataUse,`
    <button data-go="settings" class="return" aria-label="${F.settings}">${Et("next")}</button>
    <div class="data-details">
      <h3>${F.storageTitle}</h3><p>${F.storageInfo}</p><p>${je?F.cloudWall:un?F.wallInfo:F.ownInfo}</p>
      <h3>${F.analysisTitle}</h3>
      <p>${je?F.cloudInfo:Bi?F.googleInfo:F.noInfo}${Bi?F.excluded:""}</p>
      ${je?'<p class="policies"><a href="/ja/privacy/" target="_blank" rel="noopener noreferrer">'+F.privacy+'</a>　<a href="/ja/terms/" target="_blank" rel="noopener noreferrer">'+F.terms+"</a></p>":""}
      ${Bi&&!je&&!af?'<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">'+F.privacyLink+"</a>":""}
    </div>`);if(t==="how")return b1();if(t==="wall"||t==="mine"){Au[t]={sort:"new",scroll:0},location.hash=t;return}if(t==="practice")return wu();if(t==="length"||t==="level")return M1(e);if(t==="trial")return x1();if(t==="ranking")return Vc();if(t==="division")return Vc(e.dataset.id);Ye.close(),location.hash=t}}qt.onclick=Cu;function _l(){clearTimeout(gl),Ds(),Ye.close(),(location.hash==="#wall"||location.hash==="#mine")&&(location.hash="")}Ye.oncancel=n=>{n.preventDefault(),_l()};function Pu(n){const e=Ye.getBoundingClientRect();return n.target===Ye&&(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)}let Do=!1;Ye.onpointerdown=n=>{Do=n.button===0&&Pu(n)};Ye.onclick=n=>{Do&&Pu(n)?(_l(),window.dispatchEvent(new CustomEvent("pondtap",{detail:{x:n.clientX,y:n.clientY}}))):Cu(n),Do=!1};function T1(n,e,t,i,r,s){const a=[[],[]],o=[],l=[];function c(m,g=0){const _=m===r?i.mesh:t[e.indexOf(m)];if(!_)return;const p=_.rotation.z;let h;if(m!==r){const b=a[Number(m.moor)];h=b.find(y=>!y.busy),h||(h=Zv(n,_.geometry),b.push(h)),h.busy=!0}const M=o.pop()??Bf(n,!0);l.push({f:m,wear:g,mesh:_,rig:h,poi:M,spin:p,x:m.x,y:m.y,age:0})}function f(m){const{f:g,mesh:_,rig:p,poi:h}=m;p?(p.group.visible=!1,p.busy=!1):(_.material.uniforms.alert.value=0,_.renderOrder=2),h.mesh.visible=!1,o.push(h),_.visible=!1,s(g)}function u(m,g,_,p){for(let h=l.length-1;h>=0;h--){const M=l[h],{f:b,mesh:y,rig:C,poi:P,spin:A}=M,L=M.age+=m;if(L>=.76||C&&!e.includes(b)){f(M),l.splice(h,1);continue}const E=ke(L/.39),v=ke((L-.51)/.25),w=ke(L/.24),I=ke(L/.125),O=(1+.34*E)*(1-v),W=M.x+(Math.max(105,Math.min(g-105,M.x+12))-M.x)*E+24*v,U=M.y+Math.min(56,_-108-M.y)*E+85*v,D=b.size*O;(p||h<l.length-1)&&(M.retired=!0),P.mesh.visible=!M.retired,M.retired||P.show(W,U,D*(.49+.075*E),1-v,.71+.176*E,M.wear),C?(y.visible=!1,C.show(b,W,U,D,A,w,I)):(y.visible=!0,y.renderOrder=4,y.rotation.z=A,y.material.uniforms.alert.value=I,y.scale.setScalar(D),y.position.set(W-52*O*Math.cos(A),U-52*O*Math.sin(A),225))}}function d(){l.forEach(f),l.length=0}return{begin:c,tick:u,clear:d,has:m=>l.some(g=>g.f===m)}}const Lu=new URLSearchParams(location.search),Gc=Lu.get("edge"),w1=["stay","soft"].includes(Gc)?Gc:"free",Ma=Lu.get("labels")!=="few",A1=`
  <div class="papers" role="status" hidden>${Et("trial").repeat(3)}</div>
  <div class="announcement" role="status">${Et("calm")}<span>${F.announce}</span></div>
  <div class="hint" hidden></div>
  <div class="controls">
    <button class="sound" type="button" aria-label="${F.sound}" aria-pressed="true">
      ${Et("speaker")}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/>
      <path class="on" d="M16 8q3 4 0 8M19 5q5 7 0 14"/><path class="muted" d="m16 10 5 5m0-5-5 5"/></svg>
    </button>
    <button class="finish"><span class="count"></span><span class="action"></span><kbd>Enter</kbd></button>
  </div>`;function R1(n,e,t,i,r,s){const a=document.createElement("div");a.id="play",a.hidden=!0,a.innerHTML=A1,Ir(a),document.body.insertBefore(a,document.querySelector("#results"));const o=document.createElement("dialog");o.id="finish-check",o.setAttribute("aria-labelledby","finish-question"),o.innerHTML=`${Et("calm")}<h2 id="finish-question"></h2>
    <div><button data-confirm>${F.yes}<kbd>Enter</kbd></button><button data-resume>${F.no}</button></div>`,document.body.append(o);const l=o.querySelector("[data-confirm]");let c;const f=a.querySelector(".papers"),u=a.querySelector(".hint"),d=a.querySelector(".count"),m=a.querySelector(".action"),g=a.querySelector(".sound"),_=a.querySelector(".finish");let p,h,M,b,y,C,P;const A={size:128},L=T1(n,e,t,i,A,J),E=hv();let v,w=[],I=0,O,W,U;function D(){d.textContent=v.count?v.count+F.unit:"",m.textContent=v.count?F.seeBag:F.goHome}function G(){if(f.hidden=!M,!M)return;const{left:S,wear:_e}=M,oe=F.papers(S);if(f.getAttribute("aria-label")!==oe){f.setAttribute("aria-label",oe);for(const[le,ee]of[...f.children].entries())ee.classList.toggle("used",le>=S),ee.style.setProperty("--wear",le>=S?1:0)}S&&f.children[S-1].style.setProperty("--wear",_e.toFixed(3))}function X(S){b=S,y=null,C=!1,M=b?_v(b):null,G(),g.setAttribute("aria-pressed",String(hi())),v=pv(),p=Oo(),yv(p,b),P=!b&&we.length==="long"?"long":"auto",lh(b,P,v),a.hidden=!1,u.hidden=!0,D(),h??=Bf(n)}function J(S){S===A?i.caught():e.includes(S)&&tl(S,O,W)}function V(){if(v){clearTimeout(c),o.close(),a.classList.remove("announcing","confirming"),Ta("left"),a.hidden=!0;for(const S of w)S.el.remove();L.clear(),h.mesh.visible=!1,v=null,C=!1,w=[]}}g.onclick=()=>{H_(),g.setAttribute("aria-pressed",String(hi())),hi()&&vo("catch"),g.blur()};function ne(S=!1){if(!(!v||C)&&(v.settlePendingSwitch(),!(!y&&be(0)))){if(C=!0,Ta(S?"exhausted":v.count?"finished":"empty"),!v.count&&!S){s(null),location.hash="";return}if(s({...v.record(),id:p,level:b,practiceLength:P,name:we.name,stamp:Date.now(),exhausted:S,...S?{misses:v.misses,papers:3-M.left}:{}}),!b){location.hash="bag";return}a.classList.add("announcing"),c=setTimeout(()=>{location.hash="bag"},1500)}}function ce(){o.close(),a.classList.remove("confirming"),Rl(!1)}o.querySelector("[data-resume]").onclick=ce,o.oncancel=S=>{S.preventDefault(),ce()},o.onclick=S=>{if(S.target!==o)return;const _e=o.getBoundingClientRect();(S.clientX<_e.left||S.clientX>_e.right||S.clientY<_e.top||S.clientY>_e.bottom)&&ce()},o.onkeydown=S=>{S.key==="Enter"&&(S.preventDefault(),!S.repeat&&!S.isComposing&&!S.metaKey&&!S.ctrlKey&&!S.altKey&&l.click())},l.onclick=()=>{ce(),ne()},_.onclick=()=>{if(_.blur(),!(!v||C||y||o.open)){if(b||!(v.correct||v.misses||v.pending)){ne();return}o.querySelector("h2").textContent=v.count?F.confirmBag:F.confirmHome,Rl(!0),a.classList.add("confirming"),Zf(o)}};function j(S){const _e=v.session(S),oe=_e.typedRomaji(),le=_e.activeKanaCount();S.el.classList.toggle("active",v.active.includes(S)),S.el.classList.toggle("progress",!!oe),S.el.querySelector("b").replaceChildren();const ee=document.createElement("u");ee.textContent=S.word.reading.slice(0,le),S.el.querySelector("b").append(ee,S.word.reading.slice(le)),S.el.querySelector("i").textContent=oe,S.el.querySelector("strong").textContent=_e.remainingRomaji(),S.w=S.el.offsetWidth,S.h=S.el.offsetHeight}function Oe(S){const _e=S===A?4:S.moor?2:0,oe=E(_e,w,P);if(!oe)return!1;const le=document.createElement("div");le.className="word",le.dataset.species=_e,le.innerHTML="<span>"+oe.title+"</span><b>"+oe.reading+"</b><em><i></i><strong></strong></em>",a.append(le);const ee={word:oe,id:_e,f:S,el:le,side:0,keys:Tn.spelling(oe.reading).length};return w.push(ee),j(ee),!0}function Pe(S,_e=!1){const oe=v.selected;_e||v.remove(S),!oe&&v.selected&&(v.selected.began=I),S.el.remove(),w.splice(w.indexOf(S),1)}function $(){const S=v.active;v.cancel(),S.forEach(j)}function te(S){if(!v||o.open||C||y||S.repeat||S.altKey||S.ctrlKey||S.metaKey)return;if(S.isComposing||S.key==="Process"){u.textContent=F.ime,u.hidden=!1;return}if(S.key==="Enter"&&S.target.tagName!=="BUTTON"){S.preventDefault(),_.click();return}if(S.key==="Escape"||S.key==="Backspace"||S.code==="Space"&&S.target.tagName!=="BUTTON"){S.preventDefault(),v.active.length?($(),be(0)):S.key==="Escape"&&_.click();return}const _e=S.key.toLowerCase();if(!Tn.keyPattern.test(_e)||!w.length)return;S.preventDefault(),u.hidden=!0;const oe=v.selected,le=v.active,ee=v.press(_e,w);if(!(ee==="miss"&&be(0))&&!(ee==="pending"||ee==="idle")){if(ee==="miss"){oe&&(oe.miss=I+.16,oe.el.classList.add("miss"));return}for(const Ne of new Set([...le,...v.active]))Ne!==ee&&j(Ne);if(vo(ee==="typing"?"typing":"catch"),ee==="typing"){const Ne=v.selected;Ne&&Ne!==oe&&(Ne.began=I,r(Ne.f.x,Ne.f.y))}else D(),Pe(ee,!0),L.begin(ee.f,M?.wear),r(ee.f.x,ee.f.y)}}function ge(){const S=innerWidth/O,_e=innerHeight/W,oe=H=>H.x>0&&H.y>0&&H.x<O&&H.y<W,le=H=>oe(H)&&(Ma||Math.min(H.x,O-H.x)*S>55&&H.y*_e>58&&(W-H.y)*_e>83),ee=H=>!w.some(ye=>ye.f===H)&&!L.has(H);for(const H of[...w]){const ye=H.f;(!(ye===A?i.mesh.visible:e.includes(ye))||!oe(ye))&&Pe(H)}if(i.mesh.visible&&le(A)&&ee(A)&&Oe(A),Ma){for(const H of e)le(H)&&ee(H)&&Oe(H);return}const Ne=innerWidth<610?3:innerWidth<1e3?4:5;for(;w.filter(H=>H.f!==A).length>Ne;){const H=w.findLast(ye=>ye.f!==A&&!v.active.includes(ye));if(!H)break;Pe(H)}for(;w.filter(H=>H.f!==A).length<Ne;){let H,ye=-1;for(const Ie of e){if(!ee(Ie)||!le(Ie))continue;const Ze=Math.min(400,...w.map(x=>Math.hypot(x.f.x-Ie.x,x.f.y-Ie.y))),R=Ze+(Ie.moor&&!w.some(x=>x.f.moor)?110:0);Ze>110&&R>ye&&(H=Ie,ye=R)}if(!H||!Oe(H))break}}function Se(){const S=innerWidth/O,_e=innerHeight/W,oe=[];M&&oe.push({left:0,right:178,up:0,bottom:76}),u.hidden||oe.push({left:innerWidth/2-150,right:innerWidth/2+150,up:innerHeight-(innerWidth<=850?105:68),bottom:innerHeight});const le=e.map(H=>{const ye=H.size*S,Ie=(H.moor?.78:.66)*ye,Ze=.26*ye,R=H.x*S,x=innerHeight-H.y*_e,z=Math.cos(H.heading),K=-Math.sin(H.heading),se=.146*ye;return{f:H,left:R+Math.min(-Ie*z,Ze*z)-se,right:R+Math.max(-Ie*z,Ze*z)+se,up:x+Math.min(-Ie*K,Ze*K)-se,bottom:x+Math.max(-Ie*K,Ze*K)+se}});if(i.mesh.visible&&!L.has(A)){const H=A.x*S,ye=innerHeight-A.y*_e,Ie=A.size*S;le.push({f:A,left:H-.52*Ie,right:H+.52*Ie,up:ye-.34*Ie,bottom:ye+.34*Ie})}if(h.mesh.visible){const{x:H,y:ye}=h.mesh.position,Ie=h.mesh.scale.x*S;oe.push({left:H*S-Ie*.55,right:H*S+Ie,up:innerHeight-ye*_e+Ie,bottom:innerHeight-ye*_e+3*Ie})}const ee=v.selected,Ne=ee?[ee,...w.filter(H=>H!==ee)]:w;for(const H of Ne){H.miss&&I>=H.miss&&(H.el.classList.remove("miss"),H.miss=0);const ye=H.f.x*S,Ie=innerHeight-H.f.y*_e,Ze=le.find(xe=>xe.f===H.f),R=H.f.size*S*(ee===H?.52:.28)+6;let x,z=1/0;const K=Ze?Math.min(-R,Ze.up-Ie-5):-R,se=Ze?Math.max(R,Ze.bottom-Ie+5):R,Q=[[0,K-H.h],[0,se],[R+10,-H.h/2],[-R-10,-H.h/2]];Ma&&Q.push([0,K-H.h*2-9],[0,se+H.h+9],[R+6,K-H.h],[-R-6,K-H.h]);for(const[xe,[he,Re]]of Q.entries()){const Le=ye+he-(xe===2||xe===6?0:xe===3||xe===7?H.w:H.w/2),re=Ie+Re,pe=Math.max(8,Math.min(innerWidth-8-H.w,Le)),Fe=Math.max(9,Math.min(innerHeight-10-H.h,re)),Me={left:pe,up:Fe,right:pe+H.w,bottom:Fe+H.h};let me=xe*6+(xe===H.side?0:11)+Math.abs(pe-Le)+Math.abs(Fe-re);H===ee&&xe===1&&(me+=175),Me.right>innerWidth-266&&Me.bottom>innerHeight-86&&(me+=400);for(const Be of oe)Me.right+10>Be.left&&Me.left<Be.right+10&&Me.up<Be.bottom+8&&Me.bottom+8>Be.up&&(me+=500);for(const Be of le)Me.right>Be.left&&Me.left<Be.right&&Me.up<Be.bottom&&Me.bottom>Be.up&&(me+=Be.f===H.f?155:42);me<z&&(x=Me,z=me,H.nextSide=xe)}H.side=H.nextSide,oe.push(x),H.el.style.transform="translate("+Math.round(x.left)+"px,"+Math.round(x.up)+"px)",H.el.style.opacity=ee&&ee!==H?".76":"1"}}function be(S){if(!M||y)return!1;const _e=v.selected,oe=M.wear,le=M.soak(S,_e?.keys,v.misses);if(le){const ee=_e?.f;y={at:I,x:ee?.x??O*.5,y:ee?.y??W*.5,r:(ee?.size??120)*.5},r(y.x,y.y),$()}return M.wear!==oe&&G(),le}function ie(){return v?.selected&&!C?{f:v.selected.f,edge:o.open?"stay":w1}:null}function ze(S,_e,oe,le){if(!v)return;if(C||o.open){h.mesh.visible=!1,L.tick(S,_e,oe,!1);return}if(I+=S,a.classList.toggle("night",le>.5),O!==_e||W!==oe||U!==innerWidth){U=innerWidth,O=_e,W=oe;for(const H of w)j(H)}const ee=i.mesh;A.x=ee.position.x+52*Math.cos(ee.rotation.z),A.y=ee.position.y+52*Math.sin(ee.rotation.z),ge(),h.mesh.visible=!1,y||be(S);const Ne=v.selected;if(y){const H=Dn((I-y.at)/.62);h.show(y.x+15*H,y.y-42*H*H,y.r,1-ke((H-.56)/.44),.75,1,ke(H*1.65)),H===1&&(M.left===0?ne(!0):(M.replace(v.misses),y=null,G()))}else if(Ne){const H=Ne.f,ye=I-Ne.began,Ie=ke(ye/.19);h.show(H.x+10*(1-Ie),H.y-23*(1-Ie),H.size*(.55-.065*Ie),.6+.4*Ie,.71-.22*Dn(ye/4),M?.wear)}Se(),L.tick(S,_e,oe,!!Ne||!!y)}return{start:X,stop:V,key:te,tick:ze,steering:ie,visitor:A,get blocked(){return C||o.open},get running(){return!!v}}}document.documentElement.lang=er;const C1=g1(document.querySelector("#results"),document.querySelector("#poster")),Du=/^#wall\/post\/([0-9a-f]{32})$/;let bn=null,Iu=!1,Wc=!1,Uu,fi=!1,rn,Nu,Xc=0;async function Fu(){const n=++Xc,e=location.hash.startsWith("#wall/"),t=e?location.hash.replace("#wall/","#"):location.hash,i=location.hash.match(Du)?.[1];if(i&&!Xt.has(i)){if(await eu({id:i}),n!==Xc)return;if(!Xt.has(i)){location.hash="wall";return}}const r=t.match(/^#(trio)\/([1-9]\d{0,4})$/)??t.match(/^#(result|red)\/(3|60|128|200)$/),s=Number(r?.[2]);bn=location.hash.match(/^#challenge\/(easy|normal|hard)$/)?.[1]??(location.hash==="#play"?"calm":null);const o=t.match(/^#memory\/(\d+)$/),l=i?Xt.get(i):location.hash==="#bag"?Nu:o?we.album.find(c=>c.record.stamp===Number(o[1]))?.record:null;fi=!!l||!!s&&(r[1]!=="result"||s===3||s===128),ml(!Iu&&!fi&&!bn&&location.hash!=="#pond"&&!document.body.hasAttribute("data-check")),rn?.stop(),C1(l?l.order.length:s,r?.[1],l,e?"wall":o?"mine":""),(t==="#mine"||t==="#wall")&&(ui("gallery_open",{mode:t.slice(1)}),Gi(t==="#mine")),bn&&rn?.start(bn==="calm"?null:bn),fi||(Wc?Uu?.():(Wc=!0,P1()))}performance.getEntriesByType("navigation")[0]?.type==="reload"&&location.href.includes("#")&&!Du.test(location.hash)&&history.replaceState(history.state,"",location.href.split("#")[0]);window.addEventListener("hashchange",Fu);Fu();function P1(){const n=document.querySelector("canvas"),e=n.getContext("webgl2",{alpha:!1,antialias:!1});if(e){const t=new jo({canvas:n,context:e});new Qd().load("/bed.png",i=>L1(t,i))}else{Iu=!0,ml(!1);const t=document.createElement("p");t.textContent=F.webgl,n.replaceWith(t)}}function L1(n,e){const t=n.domElement,i=new Rs(0,1,1,0,.1,700);i.position.z=400;const r={value:new tt},s={value:0},a=[],o=[],l=new Pf,c=Ms(),f=Ms(!0),u=J_(),d=tv(location.search,os()?"morning":"noon");l.add(u.mesh),window.addEventListener("keydown",U=>{if(!(fi||Hc()||U.repeat||U.metaKey||U.ctrlKey||U.altKey)){if(rn?.running){rn.key(U);return}if(location.hash==="#pond"){U.preventDefault(),location.hash="";return}if(U.target.tagName!=="BUTTON"){if(U.code==="Space"){U.preventDefault(),os()&&wu();return}U.key.toLowerCase()==="t"&&u.enter(),U.key.toLowerCase()==="d"&&d.toggleSpeed()}}});const m=new Rn(1,1,{minFilter:Gn,generateMipmaps:!0,samples:2,resolveDepthBuffer:!1}),g=new Rn(1,1,{depthBuffer:!1,format:Vo}),_=iv(r,s),p=rv(r,s,e,m.texture,g.texture,d.weights);_.frustumCulled=p.frustumCulled=!1,n.setClearColor(0,0);let h=0,M=0,b=1;function y(){const U=innerWidth/innerHeight,D=go.clamp(941*Math.sqrt(16/9/U),790,1330),G=D*U;for(const V of a)V.x*=G/h,V.y*=D/M;h=G,M=D,r.value.set(h,M),i.right=h,i.top=M,i.updateProjectionMatrix();const X=Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))*b;n.setPixelRatio(X),n.setSize(innerWidth,innerHeight,!1),p.material.uniforms.pixels.value=t.width/h,m.setSize(t.width,t.height),g.setSize(Math.ceil(h*.55),Math.ceil(M*.55)),_.material.uniforms.texelArea.value=h*M/(g.width*g.height);const J=go.clamp(Math.round(h*M/126e3),6,17);for(;a.length<J;){const V=W_(h,M,a,a.length),ne=Z_(V.moor?f:c,V);a.push(V),o.push(ne),l.add(ne)}for(;a.length>J;){a.pop();const V=o.pop();l.remove(V),V.material.dispose()}}y(),n.setRenderTarget(m),n.compile(l,i),n.setRenderTarget(null),window.addEventListener("resize",y);let C=0,P=1.5,A=0,L=0,E=0;document.addEventListener("visibilitychange",()=>{C=0});function v(U,D){p.material.uniforms.ripples.value[A].set(U,D,s.value),A=1-A}let w=2;window.addEventListener("pointerdown",U=>{fi||rn?.blocked||Hc()||U.button!==0||U.target.closest("button,a,input,select")||U.target!==t&&!U.target.closest("#home")||I(U.clientX,U.clientY)}),window.addEventListener("pondtap",({detail:U})=>I(U.x,U.y));function I(U,D){if(fi)return;const G=t.getBoundingClientRect(),X=(U-G.left)*h/G.width,J=(G.bottom-D)*M/G.height;p.material.uniforms.ripples.value[w].set(X,J,s.value),w=w===2?3:2,X_(a,X,J),ch(bn?null:os()?"home":"pond")}rn=R1(l,a,o,u,v,U=>{if(U){U.phase=d.phase,U.id??=Oo();const D=uh(U);(D||!je)&&ll(U),D||(U.storageError=!0,je&&(we.album[0].shown=!1))}Nu=U}),bn&&rn.start(bn==="calm"?null:bn);let O=!0;Uu=()=>{O||(O=!0,C=0,requestAnimationFrame(W))};function W(U){if(fi){O=!1;return}const D=C?(U-C)*.001:0;C=U;const G=Math.min(D,.05);s.value+=G,d.advance(G,os()),z_(d.weights);const X=rn.steering();u.update(G,h,M,X?.f===rn.visitor?X.edge:null),q_(a,h,M,G,X);for(let J=0;J<a.length;J++){const V=a[J],ne=o[J],ce=ne.material.uniforms,j=V.size*(V.moor?1.15:.97);ne.visible=V.x>=-j&&V.x<=h+j&&V.y>=-j&&V.y<=M+j,ne.visible&&(ne.scale.setScalar(V.size),ne.position.set(V.x,V.y,100*V.depth),ne.rotation.z=V.heading+Math.PI,ce.phase.value=V.phase,ce.fan.value=V.fan,ce.turn.value=V.turn)}if(rn.tick(G,h,M,d.weights[3]),s.value>P){const J=a[Math.floor(Math.random()*a.length)];v(J.x+Math.cos(J.heading)*J.size*.23,J.y+Math.sin(J.heading)*J.size*.23),P=s.value+2.3+Math.random()*4}n.setRenderTarget(g),n.render(_,i),n.setRenderTarget(m),n.render(l,i),n.setRenderTarget(null),n.render(p,i),++E===1&&t.classList.add("ready"),D>.022&&D<.16&&L++,E%180===0&&(L>72&&b>.71&&(b*=.83,y()),L=0),requestAnimationFrame(W)}requestAnimationFrame(W)}
