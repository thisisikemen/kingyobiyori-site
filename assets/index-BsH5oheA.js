(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const sh=864e5,iu=9*36e5,ru=n=>new Date(n+iu).toISOString().slice(0,10);function ah(n,e,t){let i=Math.round(t);for(;i>0;){const r=Math.min(i,(e+iu-1)%sh+1),s=ru(e-1);n[s]=(n[s]||0)+r,e-=r,i-=r}}const oh={language:"言語",languageNames:{ja:"日本語",en:"英語"},romajiGuide:"魚のことばをローマ字で打ってすくおう。",englishLengths:{short:"英字3〜4文字",medium:"英字5〜7文字",long:"英字8〜12文字"},languageError:"言語の設定を保存できませんでした。",withdraw:"公開を取り下げる",withdrawal:"みんなの金魚袋とランキングから削除し、いいねも消えます。自分のアルバムには残ります。もう一度公開することはできません。",today:"今日",yesterday:"昨日",daysAgo:n=>n+"日前",postedAt:"投稿日時",playedAt:"プレイ",privateBag:"自分だけ",flag:"金魚袋を通報",flagIntro:"気になる点をひとつ選んでください。運営が確認します。",reasons:{name:"不適切な名前",spam:"迷惑な投稿",score:"不自然な成績"},flagDone:"通報を受け付けました。",withdrawDone:"公開を取り下げました。",returnAlbum:"一覧へ戻る",busy:"少し時間をおいてからお試しください。",manageFailed:"処理できませんでした。一覧を更新してお試しください。",terms:"遊ぶときの約束",privacy:"プライバシーポリシー",cloudNotice:"表示名・結果・投稿日時は「みんなの金魚袋」に自動掲載されます。本名は使わないでください。",cloudWall:"新しく遊んだ結果の表示名・成績・投稿日時・魚の並び・再生用の数値を共有します。腕試しは完走するとランキングの対象になります。いいねは件数のみ公開されます。公開の取り下げや通報は写真右上の「•••」から。ブラウザのデータを消す前に取り下げてください。",cloudStats:"許可するとブラウザごとのプレイ時間や回数を集計します。いつでも解除できます。",cloudInfo:"初期設定はオフです。許可すると、統計専用の識別子を使い、ブラウザ数・モード・プレイ時間・波紋やアルバムなどの利用回数を記録します。日別の記録は日本時間で当日と過去62日分を保持し、古い分を毎日削除します。設定でいつでも停止できます。",previousPage:"前のページ",nextPage:"次のページ",dataUse:"データの取り扱い",storageTitle:"このブラウザに残るもの",storageInfo:"表示名・設定・金魚袋・いいねを保存します。ブラウザのサイトデータを消すと、この端末の記録は復元できません。",wallInfo:"この開発サーバーでは、表示名・成績・魚の種類と順番・再生用の数値が自動で共有されます。表示名には本名などを使わないでください。",ownInfo:"金魚袋はこのブラウザに自動保存されます。ほかの人には公開されません。",analysisTitle:"プレイ状況の分析",localInfo:"この開発環境では、ブラウザごとの識別子で回数・時間・モード・波紋などを集計します。初期設定はオンです。設定でオフにできます。",googleInfo:"初期設定はオフです。許可すると Google アナリティクスが Cookie を使い、端末情報・プレイ時間・モード・成績・操作の回数などを収集します。設定でいつでも停止できます。",privacyLink:"Google による情報の利用について",noInfo:"この版ではプレイ状況の分析は行いません。",excluded:"表示名や打った文字は分析に送りません。",allowStats:"プレイ状況の分析を許可する",devStats:"このPCでブラウザごとのプレイ回数・時間や波紋の利用を集計します。",gaStats:"Google アナリティクスの Cookie を使い、プレイ時間や操作を集計します。名前や入力文字は送りません。いつでも解除できます。",sharedScores:"ランキング",sharedHelp:"ポイを3枚使い切った挑戦が対象です。ブラウザごとの最高記録を上位100件まで表示します。",scoreError:"ランキングに接続できませんでした。",subtitle:"金魚すくいタイピング",practiceHelp:"時間は自由。ポイは破れません。",hardPractice:"難しいおまかせ",hardExample:"5〜7文字の長いことば",difficult:"難しい",rankHeaders:["順位","名前","正確率","すくった数"],loading:"記録を読んでいます…",seoTitle:"無料のタイピングゲーム",description:"金魚びよりは、金魚すくいを楽しめる無料のタイピングゲーム。日本の夏の水辺で金魚や黒出目金、カメをすくいながら、ローマ字入力を練習できます。会員登録は不要です。",trialHelp:"水に浸す時間とミスで紙が弱ります。<br>ポイ3枚で、何匹すくえるかな？",offlineRanking:"ランキングはオンライン版でご覧ください。",openBag:"袋を開く",mine:"自分のアルバム",wall:"みんなの金魚袋",order:"並び替え",newest:"新しい順",popular:"いいね順",mostCaught:"匹数順",trialOnly:"腕試しのみ",noTrials:"腕試しの金魚袋はまだありません。",refresh:"更新",offline:"広場に接続できません。手元の袋を表示しています。",noPhotos:"すくった金魚の袋が、ここに並びます。",localPhotos:"このブラウザの金魚袋と見本です。",example:"見本",likeError:"いいねを保存できませんでした。",nature:"鳥と虫",chime:"風鈴",typing:"打鍵",catchSound:"すくう音",muted:"消音中です。音量を動かすと音が出ます。",listen:"音量を動かすと試聴できます。",watch:"水辺だけを眺める",pondHelp:"水面をタップすると波紋が広がります。<br>どのキーを押してもホームへ戻れます。",auto:"結果は自分のアルバムに自動で残り、<br>「みんなの金魚袋」にも表示されます。",published:"この試作サーバー内で表示名と結果が公開されます。",profile:"プロフィール",name:"表示名",renameHelp:"過去の金魚袋にも新しい名前が反映されます。",nameError:"名前を保存できませんでした。ブラウザの空き容量をご確認ください。",guest:"ゲスト",save:"保存",guide:{catch:"魚の英単語を打ってすくおう。",practice:"何匹でも、好きなだけ",unlimited:"時間制限なし。ポイは破れません。",trial:"ポイは3枚",wear:"ミスや水に浸す時間で紙が弱ります。",rank:"3枚使い切ると終了。匹数で勝負！",release:"狙いを外す",rest:"狙いを外している間は、紙が傷みません。",end:"終了して結果へ",confirm:"のんびりでは、もう一度 Enter で決定。",touch:"水面をタップ",ripple:"波紋に驚いて、近くの魚が泳ぐ向きを変えます。",switch:"途中で別の魚のことばに切り替えても大丈夫。"},backLevel:"難易度選択へ",emptyScore:"まだ記録がありません。",trialPrefix:"腕試し・",how:"遊び方",practice:"のんびり",trial:"腕試し",settings:"設定",unit:"匹",total:"匹",points:" 点",keys:" 打",accuracy:"正確率  ",storageError:"アルバムに保存できませんでした。画像を保存してください。",back:"戻る",home:"ホーム",retry:"リトライ",next128:"128匹へ",next3:"3匹へ",correctLabel:" 正打数 ",accuracyLabel:" 正確率 ",confirmBag:"結果に進みますか？",confirmHome:"ホームに戻りますか？",yes:"はい",no:"いいえ",announce:"結果発表",sound:"ゲーム音",seeBag:"袋を見る",goHome:"ホームへ",ime:"半角英数に切り替えてください",webgl:"水辺を表示するには WebGL 2 が使えるブラウザで開いてください。",close:"閉じる",volume:"の音量",locale:"ja-JP",pondAlt:"浅い水辺を真上から眺める。赤金魚と黒出目金が泳ぎ、ときどきカメが横切ります。",results:"結果画面の操作",download:"画像をダウンロード",replay:"再生",species:["赤金魚","紅白金魚","黒出目金","黄金金魚","カメ","ドジョウ","フグ"],lines:{closed:"店主が帰宅しました",silence:"…………。",fingers:"……指、足りんわ。",hold:"……そこ、押さえて。",still:"……まだいたんか。",away:"……二度と来んな。",business:"……営業妨害ですよ。",turtles:"……うち、金魚屋だよ。",second:"……もう一袋、どう？",skill:"……いい腕だね。",bravo:"……お見事。",busy:"……にぎやかだね。",care:"……大事にしてね。",bag:"……袋、いります？",empty:"……またおいで。"},likeLabel:(n,e,t)=>n+" "+e+"にいいね "+t+"件",papers:n=>"残りのポイ "+n+"枚",levels:{easy:["やさしい","厚い紙"],normal:["ふつう","ふつうの紙"],hard:["むずかしい","薄い紙"]},lengths:{auto:"おまかせ",short:"2文字",medium:"3〜4文字",long:"5〜7文字"},autoExample:"生き物ごとに変わる"},lh={withdraw:"Unpublish",withdrawal:"This removes your catch from the gallery and leaderboard, along with its likes. It stays in your album. You can’t publish it again.",today:"Today",yesterday:"Yesterday",daysAgo:n=>n+" days ago",postedAt:"Posted",playedAt:"Played",privateBag:"Only me",flag:"Report a catch",flagIntro:"What should we look into?",reasons:{name:"Inappropriate name",spam:"Spam",score:"Suspicious score"},flagDone:"Thanks. We’ll review your report.",withdrawDone:"Your catch is now private.",returnAlbum:"Back to photos",busy:"Please wait a moment and try again.",manageFailed:"Please refresh the gallery and try again.",terms:"Play guidelines",privacy:"Privacy policy",cloudNotice:"Your name, catch and posting time appear in the gallery automatically. Use a nickname.",cloudWall:"We share your display name, results, posting time, catch order and replay data. Finish a Challenge to qualify for the leaderboard. Only like counts are public. Use ••• on a photo to report or unpublish it. Unpublish before clearing your browser data.",cloudStats:"Share play counts and time per browser. Turn this off anytime.",cloudInfo:"Off by default. If enabled, a separate ID helps us count browsers, modes, play time and features used, such as ripples and albums. We keep today and the previous 62 days in Japan time, deleting older records daily. Turn this off anytime in Settings.",previousPage:"Previous",nextPage:"Next",dataUse:"About your data",storageTitle:"Saved in this browser",storageInfo:"Your name, settings, album and likes are saved here. Clearing site data permanently removes your local records.",wallInfo:"This test server shares your name, score, catch order and replay data locally. Use a nickname.",ownInfo:"Catches are saved privately in this browser.",analysisTitle:"Play statistics",localInfo:"This preview uses a browser ID to measure plays, time, modes and ripples on this computer. You can opt out in Settings.",googleInfo:"Off by default. If enabled, Google Analytics uses cookies to collect device information, play time, modes, scores and interactions. Turn it off anytime in Settings.",privacyLink:"How Google uses information",noInfo:"This version does not collect play statistics.",excluded:" Statistics never include your name or what you type.",allowStats:"Share play statistics",devStats:"This preview counts plays, time and ripples on this computer only.",gaStats:"Google Analytics uses cookies to measure time and actions. No names or typed text. Turn off anytime.",sharedScores:"Leaderboard",sharedHelp:"Use all three scoops to qualify. Top 100 by catch, with accuracy breaking ties. One best score per browser.",scoreError:"Couldn’t load the leaderboard.",subtitle:"A Relaxing Goldfish Typing Game",practiceHelp:"No time limit. Your scoop never tears.",hardPractice:"Long words",hardExample:"5–7 kana",difficult:"Long words",rankHeaders:["Rank","Name","Accuracy","Caught"],loading:"Loading…",seoTitle:"Play for Free",description:"Play Kingyo Biyori, a free typing game inspired by Japanese summer festivals. Type English words to scoop up goldfish and turtles. No sign-up needed.",trialHelp:"How many can you catch with three paper scoops?<br>The paper weakens with each mistake and each second in the water.",offlineRanking:"The leaderboard is available online.",openBag:"View catch",mine:"My album",wall:"Gallery",order:"Sort by",newest:"Newest",popular:"Most liked",mostCaught:"Most caught",trialOnly:"Challenge only",noTrials:"No Challenge bags yet.",refresh:"Refresh",offline:"Gallery unavailable. Showing photos saved here.",noPhotos:"Your catches will appear here.",localPhotos:"Saved catches and samples from this browser.",example:"Sample",likeError:"Couldn’t save your like.",nature:"Nature",chime:"Wind chime",typing:"Keystrokes",catchSound:"Scooping",muted:"Muted. Move a slider to hear the sound.",listen:"Move a slider to hear the sound.",watch:"Watch the pond",pondHelp:"Tap the water to make ripples.<br>Press any key to return home.",auto:"Your results are saved in your album and shared in the gallery.",published:"This preview shares your name and results locally.",profile:"Profile",name:"Display name",renameHelp:"Your new name also appears on past catches.",nameError:"Couldn’t save your name. Check your browser storage.",guest:"Guest",save:"Save",guide:{catch:"Type a fish’s word to scoop it up.",practice:"Play at your own pace",unlimited:"No timer. Your scoop never tears.",trial:"Three paper scoops",wear:"Time in the water and typos weaken the paper.",rank:"When all three tear, your catch is your score.",release:"Stop aiming",rest:"Rest your scoop without losing your progress.",end:"Finish your round",confirm:"In Relax, press Enter again to confirm.",touch:"Tap the water",ripple:"Ripples can change a fish’s direction.",switch:"Switch fish mid-word. Come back to finish it."},backLevel:"Choose difficulty",emptyScore:"No scores yet.",trialPrefix:"Challenge · ",how:"How to play",practice:"Relax",trial:"Challenge",settings:"Settings",unit:" caught",total:"Total",points:" points",keys:" keys",accuracy:"Accuracy  ",storageError:"Couldn’t save to your album. Download the picture instead.",back:"Back",home:"Home",retry:"Retry",next128:"Show 128",next3:"Show 3",correctLabel:" Correct keys ",accuracyLabel:" Accuracy ",confirmBag:"Finish this round?",confirmHome:"Return home?",yes:"Yes",no:"No",announce:"Your catch",sound:"Game sound",seeBag:"Finish",goHome:"Home",ime:"Switch to an English keyboard",webgl:"Please open the pond in a browser with WebGL 2 support.",close:"Close",volume:" volume",locale:"en-US",pondAlt:"Red and black goldfish swim in the shallows. A turtle drifts by now and then.",results:"Catch controls",download:"Download picture",replay:"Replay",species:["Goldfish","Sarasa","Black moor","Golden carp","Turtle","Loach","Pufferfish"],lines:{closed:"The stall is closed.",silence:"…",fingers:"…I’ve lost count.",hold:"…Hold this, will you?",still:"…Still here?",away:"…Go easy on us.",business:"…I have rent to pay.",turtles:"…This is a goldfish stall.",second:"…Another bag?",skill:"…You’ve got the knack!",bravo:"…Nicely done.",busy:"…What a lively bunch!",care:"…Take good care of it.",bag:"…Need a bag?",empty:"…Come again."},likeLabel:(n,e,t)=>"Like "+n+"’s catch, "+e+", "+t+(t===1?" like":" likes"),papers:n=>n+(n===1?" scoop left":" scoops left"),levels:{easy:["Easy","Thick paper"],normal:["Normal","Regular paper"],hard:["Hard","Thin paper"]},lengths:{auto:"Mixed words",short:"2 kana",medium:"3–4 kana",long:"5–7 kana"},autoExample:"Word length varies by fish",language:"Language",languageNames:{ja:"Japanese",en:"English"},romajiGuide:"Type the letters below a Japanese word to catch the fish.",englishLengths:{short:"3–4 letters",medium:"5–7 letters",long:"8–12 letters"},languageError:"Couldn’t save language settings."},Qn={ja:oh,en:lh};function su({path:n="",ui:e,browser:t}={},i=Object.keys(Qn),r=i){const s=(l,...c)=>c.find(u=>l.includes(u))??l[0],a=t?.toLowerCase().split(/[-_]/)[0],o=s(i,n.split("/")[1],e,a,"en");return{display:o,typing:s(r,o)}}let au={};try{au=JSON.parse(localStorage.getItem("kingyo-languages"))||{}}catch{}const ch=typeof window>"u"?"ja":navigator.language,ou={...au,path:globalThis.location?.pathname,browser:ch},Jn=Object.keys(Qn).length>1,Ra=Object.fromEntries(Object.entries(Qn).map(([n,e])=>[n,e.languageNames[n]]));function uh(n){if(!Object.hasOwn(Qn,n))return!1;try{localStorage.setItem("kingyo-languages",JSON.stringify({ui:n}))}catch{return!1}return location.assign("/"+n+"/"+location.search),!0}const Et=su(ou).display,D=Qn[Et],fh=new Set(Object.values(Qn).map(n=>n.guest)),Ls=(n,e=Et)=>n==null||fh.has(n)?Qn[e]?.guest??D.guest:n,Ho=n=>Ls(n.name,n.typingLanguage??"ja"),hh=n=>su(ou,Object.keys(Qn),n).typing,Ze=location.origin==="https://kingyobiyori.com",dh="https://lrrmfuyoaepvorlxgnqj.supabase.co/functions/v1/kingyo";function lu(n,e=!1){return fetch(dh,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",keepalive:e,body:JSON.stringify(n),signal:AbortSignal.timeout(18e3)})}const Dl=["ja","en"];function ph(n,e={}){if(!["game_start","game_end","game_retry","image_save","bag_replay","gallery_open","pond_tap"].includes(n))return;const{mode:t,difficulty:i,typing_language:r,outcome:s}=e;if(!["calm","trial","home","pond","mine","wall","result"].includes(t)||!Dl.includes(r))return;const a={mode:t,typing_language:r};if(Dl.includes(e.ui_language)&&(a.ui_language=e.ui_language),t==="trial"||t==="calm"){if(!(t==="trial"?["easy","normal","hard"]:["auto","short","medium","long"]).includes(i))return;a.difficulty=i}else if(n.startsWith("game_"))return;if(n==="game_end"){if(!["empty","finished","exhausted","left"].includes(s))return;a.outcome=s;for(const[o,l]of Object.entries({duration_sec:86400,catches:99999,accuracy:100,taps:99999})){if(!Number.isFinite(e[o]))return;a[o]=Math.max(0,Math.min(Math.round(e[o]),l))}a.full_day=a.duration_sec>=240?1:0,a.used_ripple=a.taps>0?1:0}return{event:n,detail:a}}const Il={あ:["a"],い:["i","yi"],う:["u","wu","whu"],え:["e"],お:["o"],か:["ka","ca"],き:["ki"],く:["ku","cu","qu"],け:["ke"],こ:["ko","co"],さ:["sa"],し:["si","shi","ci"],す:["su"],せ:["se","ce"],そ:["so"],た:["ta"],ち:["ti","chi"],つ:["tu","tsu"],て:["te"],と:["to"],な:["na"],に:["ni"],ぬ:["nu"],ね:["ne"],の:["no"],は:["ha"],ひ:["hi"],ふ:["fu","hu"],へ:["he"],ほ:["ho"],ま:["ma"],み:["mi"],む:["mu"],め:["me"],も:["mo"],や:["ya"],ゆ:["yu"],よ:["yo"],ら:["ra"],り:["ri"],る:["ru"],れ:["re"],ろ:["ro"],わ:["wa"],を:["wo"],が:["ga"],ぎ:["gi"],ぐ:["gu"],げ:["ge"],ご:["go"],ざ:["za"],じ:["zi","ji"],ず:["zu"],ぜ:["ze"],ぞ:["zo"],だ:["da"],ぢ:["di"],づ:["du"],で:["de"],ど:["do"],ば:["ba"],び:["bi"],ぶ:["bu"],べ:["be"],ぼ:["bo"],ぱ:["pa"],ぴ:["pi"],ぷ:["pu"],ぺ:["pe"],ぽ:["po"],ゔ:["vu"],ぁ:["la","xa"],ぃ:["li","xi","lyi","xyi"],ぅ:["lu","xu"],ぇ:["le","xe","lye","xye"],ぉ:["lo","xo"],ゃ:["lya","xya"],ゅ:["lyu","xyu"],ょ:["lyo","xyo"],ゎ:["lwa","xwa"],ー:["-"],"、":[","],"。":["."],"?":["?"],"!":["!"],"？":["?"],"！":["!"],きゃ:["kya"],きゅ:["kyu"],きょ:["kyo"],きぇ:["kye"],ぎゃ:["gya"],ぎゅ:["gyu"],ぎょ:["gyo"],しゃ:["sha","sya"],しゅ:["shu","syu"],しょ:["sho","syo"],しぇ:["she","sye"],じゃ:["ja","zya","jya"],じゅ:["ju","zyu","jyu"],じょ:["jo","zyo","jyo"],じぇ:["je","zye","jye"],ちゃ:["cha","tya","cya"],ちゅ:["chu","tyu","cyu"],ちょ:["cho","tyo","cyo"],ちぇ:["che","tye","cye"],ぢゃ:["dya"],ぢゅ:["dyu"],ぢょ:["dyo"],にゃ:["nya"],にゅ:["nyu"],にょ:["nyo"],ひゃ:["hya"],ひゅ:["hyu"],ひょ:["hyo"],びゃ:["bya"],びゅ:["byu"],びょ:["byo"],ぴゃ:["pya"],ぴゅ:["pyu"],ぴょ:["pyo"],みゃ:["mya"],みゅ:["myu"],みょ:["myo"],りゃ:["rya"],りゅ:["ryu"],りょ:["ryo"],ふぁ:["fa"],ふぃ:["fi"],ふぇ:["fe"],ふぉ:["fo"],ふゅ:["fyu"],うぃ:["wi","whi"],うぇ:["we","whe"],うぉ:["who"],てぃ:["thi"],てゅ:["thu"],でぃ:["dhi"],でゅ:["dhu"],とぅ:["twu"],どぅ:["dwu"],ヴ:["vu"]},mh=["ltu","xtu","ltsu","xtsu"],gh=["nn","xn"],cu=new Set(["a","i","u","e","o"]);function vh(n){const e=n[0];return!cu.has(e)&&e!=="n"}function _h(n){const e=n[0];return!cu.has(e)&&e!=="n"&&e!=="y"}function xh(n){return n.replace(/[ァ-ヶ]/g,e=>String.fromCharCode(e.charCodeAt(0)-96))}function xs(n,e){const t=n[e],i=[];if(t==="っ"){if(e+1<n.length)for(const a of xs(n,e+1))vh(a.spell)&&i.push({kanaLen:1+a.kanaLen,spell:a.spell[0]+a.spell});for(const a of mh)i.push({kanaLen:1,spell:a});return i}if(t==="ん"){if(e+1<n.length)for(const a of xs(n,e+1))_h(a.spell)&&i.push({kanaLen:1+a.kanaLen,spell:"n"+a.spell});for(const a of gh)i.push({kanaLen:1,spell:a});return i}const r=e+1<n.length?Il[n.slice(e,e+2)]:void 0;if(r)for(const a of r)i.push({kanaLen:2,spell:a});const s=Il[t];if(s)for(const a of s)i.push({kanaLen:1,spell:a});if(i.length===0)throw new Error(`変換できないかな文字です: "${t}" (in "${n}")`);return i}function Ul(n,e){return xs(n,e).map(t=>({kanaIdx:e,kanaLen:t.kanaLen,spell:t.spell,pos:0}))}function uu(n,e=0){let t="",i=e;for(;i<n.length;){const r=xs(n,i)[0];t+=r.spell,i+=r.kanaLen}return t}let fu=class hu{kana;candidates;typed="";completed=!1;correctCount=0;missCount=0;constructor(e){if(this.kana=xh(e),this.kana.length===0)throw new Error("空のかな文字列です");this.candidates=Ul(this.kana,0)}input(e){if(this.completed)return"complete";const t=e.toLowerCase(),i=[],r=new Set;let s=!1;for(const a of this.candidates){if(a.spell[a.pos]!==t)continue;const o=a.pos+1;if(o<a.spell.length){Fl(i,r,{...a,pos:o});continue}const l=a.kanaIdx+a.kanaLen;if(l>=this.kana.length){s=!0;continue}for(const c of Ul(this.kana,l))Fl(i,r,c)}return s?(this.typed+=t,this.correctCount++,this.completed=!0,"complete"):i.length===0?(this.missCount++,"miss"):(this.typed+=t,this.correctCount++,this.candidates=i,"advance")}currentKeys(){const e=new Set;if(this.completed)return e;for(const t of this.candidates)e.add(t.spell[t.pos]);return e}progress(){if(this.completed)return 1;const e=this.bestCandidate(),t=e.kanaIdx+e.kanaLen*(e.pos/e.spell.length);return Math.min(1,t/this.kana.length)}confirmedKanaCount(){return this.completed?this.kana.length:this.bestCandidate().kanaIdx}activeKanaCount(){if(this.completed)return this.kana.length;const e=this.bestCandidate();return e.kanaIdx+(e.pos>0?e.kanaLen:0)}typedRomaji(){return this.typed}remainingRomaji(){if(this.completed)return"";const e=this.bestCandidate();return e.spell.slice(e.pos)+uu(this.kana,e.kanaIdx+e.kanaLen)}isComplete(){return this.completed}clone(){const e=new hu(this.kana);for(const t of this.typed)e.input(t);return e.correctCount=this.correctCount,e.missCount=this.missCount,e}bestCandidate(){let e=this.candidates[0],t=Nl(e);for(let i=1;i<this.candidates.length;i++){const r=Nl(this.candidates[i]);r>t&&(e=this.candidates[i],t=r)}return e}};function Nl(n){return n.kanaIdx+n.kanaLen*(n.pos/n.spell.length)}function Fl(n,e,t){const i=`${t.kanaIdx}:${t.kanaLen}:${t.spell}:${t.pos}`;e.has(i)||(e.add(i),n.push(t))}function yh(n){return new fu(n).currentKeys()}const Mh=/^[a-z0-9.,?!'-]$/,Sh={easy:{seconds:7,penalty:.06},normal:{seconds:4,penalty:.1},hard:{seconds:2.2,penalty:.15}},bh=n=>n===2?"short":n<=4?"medium":n<=7?"long":null,Eh={short:"みず",medium:"あさがお",long:"きんぎょすくい"},wh={0:`雨 あめ　泡 あわ　朝 あさ　石 いし　糸 いと　色 いろ　海 うみ　歌 うた　梅 うめ　駅 えき　音 おと　丘 おか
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
秋風 あきかぜ　赤金魚 あかきんぎょ　木の枝 きのえだ　鈴虫 すずむし　七色 なないろ　水の輪 みずのわ　横顔 よこがお　ろうそく ろうそく`},Th=`赤とんぼ あかとんぼ　朝ぼらけ あさぼらけ　秋の空 あきのそら　石畳 いしだたみ　入り江の波 いりえのなみ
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
野原の風 のはらのかぜ　裸足で歩く はだしであるく　日焼けのあと ひやけのあと　星を数える ほしをかぞえる　待ちぼうけ まちぼうけ　水のきらめき みずのきらめき　ゆらめく影 ゆらめくかげ　輪になって わになって`,kl=Object.freeze(Object.defineProperty({__proto__:null,TypingSession:fu,examples:Eh,extra:Th,firstKeys:yh,group:bh,keyPattern:Mh,lists:wh,rules:Sh,spelling:uu},Symbol.toStringTag,{value:"Module"})),Ah=/^[a-z]$/,Rh=n=>n,Ch=n=>new Set([n[0]]);let Ph=class du{constructor(e){this.word=e,this.index=0,this.missCount=0}clone(){return Object.assign(new du(this.word),this)}progress(){return this.index/this.word.length}typedRomaji(){return this.word.slice(0,this.index)}remainingRomaji(){return this.word.slice(this.index)}isComplete(){return this.index===this.word.length}currentKeys(){return new Set(this.remainingRomaji().slice(0,1))}input(e){return this.isComplete()||e.toLowerCase()!==this.word[this.index]?(this.missCount++,"miss"):(this.index++,this.isComplete()?"complete":"typing")}};const Lh={easy:{seconds:7,penalty:.06},normal:{seconds:4,penalty:.1},hard:{seconds:2.2,penalty:.15}},Dh={short:"pond",medium:"sakura",long:"goldfish"},pu=n=>n<=4?"short":n<=7?"medium":"long",Ih=[`poi koi pond fish fin tail carp fan net bag lamp glow drum bell mask gate wish ring wave moon
   dusk draw gold ink silk kite plum rice tea cake soup bowl boat pier lane arch hill path town inn
   song reed mint dew mist moss fern pine iris scoop goldfish turtle ripple splash scales bubble
   minnow lotus pebble stream willow bamboo cicada firefly summer breeze evening lantern festival
   fireworks shrine temple pagoda prayer charm fortune parade stall market ribbon sparkler
   firecracker riverside riverbank footbridge courtyard teahouse bathhouse woodblock paper parasol
   sandals candle garden cherry blossom petals maple incense lacquer pottery dragonfly firelight
   moonlight twilight waterfall waterwheel reflection hydrangea sunflower watermelon postcard
   souvenir`,`japan kyoto tokyo osaka nara fuji kobe edo uji gion nikko ueno asakusa sumida kamakura hakone
   enoshima kanazawa kyushu hokkaido okinawa yokohama hiroshima miyajima arashiyama fushimi
   kiyomizu sensoji`,`obi geta tabi ema zen bonsai yukata kimono taiko furin shoji torii onsen ryokan origami tatami
   sakura matsuri kingyo hanabi tanabata omamori hanami daruma haiku kabuki washi noren obon koto
   mikoshi uchiwa tenugui happi goshuin tsukimi`,`tofu miso soba udon nori yuzu mochi sushi ramen dango matcha ramune onigiri bento tempura
   taiyaki tako takoyaki yakitori dorayaki kakigori yakisoba wagashi sencha anko edamame gyoza
   tamago unagi ume sweetfish`],mu=new Set(Ih.join(" ").split(/\s+/));function Uh(){const n=[...mu,...`
sun sky sea bay air fog ice ray day eve dim dry wet hot high deep pale soft warm cool calm wild
mild blue red pink jade gray rosy dark green teal aqua navy rain snow hail wind gust star dawn noon
east west lake bank pool sand foam tide reef rock cave peak land clay soil mud ash gem salt haze
heat fire wood tree leaf twig bark root log seed bud nut oak elm fir yew rose lily sage herb hay
oat corn pear lime fig yam bean pea vine cane flax aloe palm gill fry eel bass crab clam seal swan
duck gull crow wren lark owl dove hawk jay hen nest egg wing beak bee bug moth frog toad bear deer
stag fawn hare fox wolf pup cat dog pony boar paw bird shell horn harp note tune hum echo hush sigh
chime flute beat clap ship sail mast oar rope hook dock port raft road wall roof hut tent shop farm
park yard post flag hat shoe cup pot tray tin jar jug pan box toy ball book page pen art map card
coin key lock lace bead bow band tie knot loop wax light milk bun pie jam roll dish meal food sake
soda drip drop sip bite sweet run hop walk move swim dive jump step turn spin skip leap soar rise
fall rest nap nod look see hear play sing call read fold hang wink grin hope joy fun luck gift love
care home time life way dream tap dip pop row tug toss pass cast ride hide find seek pick hold open
wash fill feel pour blow lift stay wait slow fast free tiny tall long wide thin kind glad shy safe
snug pure fine lazy cozy airy busy cute rare flat round water river ocean brook creek spring lagoon
marsh canal shore coast beach island harbor inlet delta cove cliff ridge valley canyon ravine gorge
field meadow forest grove dunes gravel boulder stone quartz marble amber silver copper bronze coral
satin glass pearl ivory crystal indigo scarlet orange yellow violet purple lilac azure olive honey
peach lemon melon grape apple berry mango banana kiwi apricot coconut walnut almond birch cedar
aspen spruce poplar acorn petal bloom pollen cloud storm thunder shower drizzle flurry frost winter
autumn season sunset sunrise rainbow morning night shadow shade sunny windy breezy cloudy rainy
foggy misty snowy humid chilly bright clear dusty sandy salty muddy rocky gentle quiet still silent
smooth glossy shiny golden little tender fresh crisp mellow bitter spicy creamy fluffy fuzzy silky
sleepy lively pretty lovely brave eager nimble clever playful quick secret subtle hidden distant
early today cricket beetle mantis butterfly ladybug bumblebee grasshopper glowworm mayfly snail
shrimp oyster mussel lobster squid octopus dolphin whale otter salmon trout tuna perch catfish
guppy bream marlin jellyfish seahorse starfish blackbird sparrow swallow pigeon robin heron crane
eagle falcon raven finch goose peacock magpie bluebird osprey duckling feather whisker scale stripe
spot spotted tadpole gecko snake rabbit squirrel badger panda kitten puppy mouse monkey horse
cattle tiger daisy tulip orchid clover poppy peony dahlia jasmine lavender thistle flower sprout
grass shrub branch trunk canopy timber plank fence hedge orchard wheat barley grain millet carrot
onion potato garlic pepper tomato squash radish ginger pickle salad mushroom spinach lettuce
cabbage pumpkin sesame cocoa coffee sugar candy cookie bread cream pancake pudding sherbet juice
cider fruit syrup noodle wasabi sashimi mirin teriyaki daikon umeboshi kinako samurai ninja kendo
judo sumo karate manga anime futon katana kanji kana hiragana romaji crowd banner puppet doll float
vendor ticket prize game picnic party dance music guitar melody rhythm whistle singer chorus voice
story poem novel brush paint pencil crayon color stamp sketch photo camera film artist design
circle heart spiral curve line pattern frame mirror window screen blanket basket bottle kettle
teapot plate spoon cloth towel cotton canvas jacket dress sandal pocket sleeve string thread needle
wagon train rail bridge tunnel tower castle palace house porch bench chair table floor attic clock
watch store bakery cafe village city street trail track station subway travel trip vacation holiday
voyage ferry canoe kayak paddle anchor chain compass buoy sailor treasure laugh smile whisper shout
cheer listen wander follow explore arrive return visit cross slide skate swing drift shimmer
sparkle shine flash blink twinkle flicker swirl hover vanish settle scatter gather tumble flutter
glide chase dash crawl bounce twist stretch reach carry bring throw catch sink rush shake sway
sleep wake enjoy relax think wonder learn write count spell share collect notice start taste smell
sound touch breathe inhale exhale balance grow plant weave carve build polish clean sweep sprinkle
spray melt freeze break crack burst wrap close cover leave enter search imagine remember sunlight
sunshine starlight daylight midnight daybreak nightfall moonrise moonbeam sunbeam sunburst
moonstone skylight sundown starry sunlit moonlit raincoat raindrop rainstorm rainfall snowflake
snowball snowfall snowdrop teardrop dewdrop seashell seashore seaside seascape seaweed seafoam
seawater saltwater freshwater waterside waterway waterline waterbird riverbed lakeside lakeshore
shoreline coastline sandcastle sandbar sandbank sandstone driftwood sailboat rowboat speedboat
houseboat shipyard lighthouse boathouse boardwalk footpath footstep footprint hillside hilltop
mountain woodland treetop treehouse backyard outdoors campsite campfire bonfire backpack umbrella
barefoot sunglasses sunscreen swimsuit windmill windward downpour thunderstorm lightning blustery
sunshower weather afternoon springtime summertime wintertime nighttime overnight weekend calendar
solstice equinox horizon galaxy comet meteor volcano rainforest evergreen farmland landscape
wilderness countryside downtown hometown crossroads sidewalk workshop doorway hallway rooftop
fireplace bookshelf fountain monument entrance pathway pavement stairway staircase platform railway
railroad airplane bicycle carriage journey adventure dandelion magnolia bluebell camellia marigold
hibiscus snowbell rosemary cinnamon peppermint chestnut hazelnut seedling greenwood wildflower
pinecone sycamore cypress mulberry blueberry raspberry blackberry strawberry tangerine persimmon
cucumber eggplant chocolate popsicle lemonade dumpling breakfast lunchtime dinner dessert shortcake
popcorn marshmallow lollipop chopsticks teaspoon lunchbox kitchen envelope bookmark painting
portrait photograph calligraphy watercolor scrapbook tapestry necklace bracelet gemstone keepsake
confetti streamer applause celebration ceremony tradition costume orchestra instrument lullaby
harmony symphony musician language practice friendship kindness happiness patience laughter
peaceful timeless delicate graceful cheerful colorful beautiful wonderful brilliant fragrant
sparkling glittering shimmering glowing floating dreaming dancing rustling rippling wandering
drifting relaxing refreshing delicious delightful exciting curious magical mysterious sapphire
emerald turquoise charcoal kingfisher hummingbird woodpecker nightingale caterpillar tortoise
chameleon salamander stingray shellfish seagull plankton aquarium goldfinch wagtail ladybird eaves
alley walkway cobbles cobblestone stonework stonewall awning shady sunshade shopfront shopkeeper
teashop teacup saucer ladle steam brew whisk froth wrapping fabric tassel stitch dye dyed loom
woven linen hem sash robe scroll print carving carved painter bookshop journal tram taxi bus cycle
moat greenway hiking summit stairs slope gateway railing archway corner landmark guide view lookout
skyline terrace balcony veranda tile pavilion statue spire mossy winding bells chimes lucky lit
candlelight afterglow glimmer starlit ripples flow swish swimming shallow current streamlet puddle
rainwater leaves fireflies plop croak chirp buzz rustle silence dancer stroll pause shaved cold
fizz fizzy tip dart hoop vivid white black vermilion brass glaze ceramic porcelain mug kiln flask
smoke grill snack tasty treat eat nibble cook roast roasted grilled sour paste filling skewer
noodles sweetcorn iced soy sauce seafood shiso citrus mandarin memory moment snapshot album peace
tranquil serene dreamy hazy fishbowl pinwheel riverfront waterfront riverboat riverwalk seafront
townscape overhang lattice curtain cushion mat hostel lodge bath spa bathrobe bathwater footbath
rake pinewood foothills weeping leafy alleyway crossing may june july august late paddy insect
chirping wisteria azalea cosmos ginkgo bellflower feast fairground stand booth drumming token
letter friend katakana kaiseki okonomiyaki castella senbei daifuku yokan hojicha izakaya somen
ponzu katsu curry custard croquette cracker pastry flour craft artwork writing dyeing weaving
inkstone dragon suitcase express nightlight shinkansen himeji nagoya kawagoe ginza ise shibuya
shinjuku narita nagano hakata windless daytime lunch sweets jelly rickshaw tsukiji jinbei shamisen
tanuki furoshiki
`.trim().split(/\s+/)];return Object.fromEntries(["short","medium","long"].map((e,t)=>[t*2,n.filter(i=>pu(i.length)===e)]))}const Nh=Uh(),Fh=[],kh=Object.freeze(Object.defineProperty({__proto__:null,TypingSession:Ph,examples:Dh,extra:Fh,featured:mu,firstKeys:Ch,group:pu,keyPattern:Ah,lists:Nh,rules:Lh,spelling:Rh},Symbol.toStringTag,{value:"Module"})),gu=Jn?{ja:kl,en:kh}:{ja:kl},kt=hh(Object.keys(gu)),Kn=gu[kt],vu=["127.0.0.1","localhost","[::1]"].includes(location.hostname),_u=!document.body.hasAttribute("data-check")&&!/\/pochan(-check)?\.html$/.test(location.pathname),Gi="",Vo=!Ze&&_u&&!vu&&!0&&location.protocol==="https:"&&/^G-[A-Z0-9]+$/.test(Gi),xu=_u&&vu&&!1,ys=Ze,qi=ys||Vo,Ca="kingyo-analytics-v1-"+(Ze?"supabase":Gi);let Xn=!1,Vs=!1,rt,Go;const Pa=Ze?"kingyo-cloud-browser-v1":"kingyo-local-statistics-browser-v1";function yu(){try{let n=localStorage.getItem(Pa);return n||(n=crypto.randomUUID(),localStorage.setItem(Pa,n)),n}catch{return null}}const Mu=()=>Xn;function Hi(){window.dataLayer.push(arguments)}function La(n){if(Xn=qi&&n,!Xn&&(rt=null,clearInterval(Go),ys))try{localStorage.removeItem(Pa)}catch{}if(!Vo)return;if(window["ga-disable-"+Gi]=!Xn,!Xn){if(Vs){Hi("consent","update",{analytics_storage:"denied"});for(const t of["_ga","_ga_"+Gi.slice(2)])document.cookie=t+"=; Max-Age=0; Path=/; Secure";location.reload()}return}if(Vs)return;Vs=!0,window.dataLayer=window.dataLayer||[],Hi("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"}),Hi("js",new Date),Hi("config",Gi,{allow_google_signals:!1,allow_ad_personalization_signals:!1,cookie_domain:"none",page_location:location.origin+"/"+Et+"/",page_referrer:"",send_page_view:!1}),Hi("event","page_view");const e=document.createElement("script");e.src="https://www.googletagmanager.com/gtag/js?id="+Gi,e.async=!0,e.referrerPolicy="no-referrer",document.head.append(e)}function Oh(n){try{localStorage.setItem(Ca,n?"yes":"no")}catch{n=!1}La(n)}if(qi){try{const n=localStorage.getItem(Ca);La(n==="yes"||xu&&n===null)}catch{}window.addEventListener("storage",n=>{(n.key===Ca||n.key===null)&&La(n.newValue==="yes")})}function Da(n){if(Ze){const e={op:"metrics",...n},t=()=>lu(e,!0).then(i=>{if(!i.ok)throw Error();return i.json()});t().catch(()=>setTimeout(()=>{Xn&&(!e.session||e.session.browser===yu())&&t().catch(()=>{})},1500));return}fetch("/api/kingyo-metrics",{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",body:JSON.stringify(n),headers:{"Content-Type":"application/json"},keepalive:!0}).catch(()=>{})}function vi(n,e){if(!Xn)return!1;const t=ph(n,{...e,typing_language:kt,ui_language:Et});return t?(Vo?Hi("event",t.event,t.detail):rt&&["game_start","game_end"].includes(n)?Da({...t,session:rt.session}):Da({...t,action:crypto.randomUUID()}),!0):!1}function Ir(n=!1,e=!0){if(!rt)return;const t=performance.now();if(rt.from!=null){const i=Math.max(0,t-rt.from);rt.ms+=i,rt.session&&ah(rt.session.days,Date.now(),i)}rt.from=n||rt.paused?null:t,rt.session&&e&&Da({event:"progress",session:rt.session,detail:{...rt.params,typing_language:kt,ui_language:Et}})}function Ol(n){rt&&(rt.paused=n,Ir(n||document.hidden,!1))}document.addEventListener("visibilitychange",()=>{document.hidden?Ir(!0):rt&&!rt.paused&&rt.from==null&&(rt.from=performance.now())});window.addEventListener("pagehide",n=>{n.persisted?Ir(!0):Ia("left")});window.addEventListener("pageshow",()=>{rt&&!rt.paused&&rt.from==null&&!document.hidden&&(rt.from=performance.now())});function zh(n,e,t){if(!Xn)return;const i={mode:n?"trial":"calm",difficulty:n||e};let r;if(ys){const s=yu(),a=ru(Date.now());if(!s)return;r={browser:s,id:crypto.randomUUID(),start:a,days:{[a]:0}}}rt={params:i,game:t,session:r,taps:0,ms:0,from:document.hidden?null:performance.now()},vi("game_start",i),ys&&(Go=setInterval(()=>{!document.hidden&&!rt?.paused&&Ir()},15e3))}function Bh(n){rt?rt.taps++:n&&vi("pond_tap",{mode:n})}function Ia(n){if(!rt)return;clearInterval(Go),Ir(!0,!1);const{params:e,game:t,taps:i,ms:r}=rt;vi("game_end",{...e,outcome:n,taps:i,catches:t.count,accuracy:t.accuracy,duration_sec:r/1e3}),rt=null}const _i={title:"金魚びより",latin:"Kingyo Biyori",logos:{ja:"/ui/kingyo-biyori.webp",en:"/ui/kingyo-biyori-en.webp"}},Wo="pochan-notebook-1";let Xo;try{Xo=JSON.parse(localStorage.getItem(Wo))}catch{}const Te={name:D.guest,typing:50,catch:50,nature:2,chime:3,likes:[],level:"normal",length:"auto",album:[],...Xo};["auto","long"].includes(Te.length)||(Te.length="auto");"brook"in Te&&(Te.nature=Math.min(2,Te.nature));Te.sound===!1&&(Te.typing=Te.catch=0);!Te.nature&&Xo?.chime==null&&(Te.chime=0);for(const n of["font","sound","track","music","brook"])delete Te[n];const qo=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");Te.token||(Te.token=qo(),Fn());function Ua(){for(const{record:n}of Te.album)n.name=Te.name}Te.album.some(({record:n})=>n.name!==Te.name)&&(Ua(),Fn());function Hh(n){const e=Te.name;return Te.name=n,Ua(),Fn()?!0:(Te.name=e,Ua(),!1)}window.addEventListener("storage",n=>{if(!(n.key!==Wo||!n.newValue))try{Object.assign(Te,JSON.parse(n.newValue))}catch{}});function Fn(){try{return localStorage.setItem(Wo,JSON.stringify(Te)),!0}catch{return!1}}function Vh(n){const e={record:n,shown:!0};return Te.album.unshift(e),Fn()}const Yo="180",Gh=0,zl=1,Wh=2,Su=1,Xh=2,En=3,Zn=0,Ot=1,Nt=2,$n=0,Yi=1,Na=2,Bl=3,Hl=4,qh=5,hi=100,Yh=101,$h=102,jh=103,Kh=104,Zh=200,Qh=201,Jh=202,ed=203,Fa=204,ka=205,td=206,nd=207,id=208,rd=209,sd=210,ad=211,od=212,ld=213,cd=214,Oa=0,za=1,Ba=2,Zi=3,Ha=4,Va=5,Ga=6,Wa=7,bu=0,ud=1,fd=2,jn=0,hd=1,dd=2,pd=3,md=4,gd=5,vd=6,_d=7,Eu=300,Qi=301,Ji=302,Xa=303,qa=304,Ds=306,Ya=1e3,pi=1001,$a=1002,sn=1003,xd=1004,Br=1005,cn=1006,Gs=1007,qn=1008,Pn=1009,wu=1010,Tu=1011,Sr=1012,$o=1013,Si=1014,Rn=1015,Ur=1016,jo=1017,Ko=1018,br=1020,Au=35902,Ru=35899,Cu=1021,Pu=1022,rn=1023,Er=1026,wr=1027,Zo=1028,Qo=1029,Lu=1030,Jo=1031,el=1033,hs=33776,ds=33777,ps=33778,ms=33779,ja=35840,Ka=35841,Za=35842,Qa=35843,Ja=36196,eo=37492,to=37496,no=37808,io=37809,ro=37810,so=37811,ao=37812,oo=37813,lo=37814,co=37815,uo=37816,fo=37817,ho=37818,po=37819,mo=37820,go=37821,vo=36492,_o=36494,xo=36495,yo=36283,Mo=36284,So=36285,bo=36286,yd=3200,Md=3201,Sd=0,bd=1,Gn="",Yt="srgb",er="srgb-linear",Ms="linear",ot="srgb",wi=7680,Vl=519,Ed=512,wd=513,Td=514,Du=515,Ad=516,Rd=517,Cd=518,Pd=519,Gl=35044,Wl="300 es",un=2e3,Ss=2001;class ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const vr=Math.PI/180,Tr=180/Math.PI;function or(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function tl(n,e){return(n%e+e)%e}function Ld(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Dd(n,e,t){return n!==e?(t-n)/(e-n):0}function _r(n,e,t){return(1-t)*n+t*e}function Id(n,e,t,i){return _r(n,e,1-Math.exp(-t*i))}function Ud(n,e=1){return e-Math.abs(tl(n,e*2)-e)}function Nd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function kd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Od(n,e){return n+Math.random()*(e-n)}function zd(n){return n*(.5-Math.random())}function Bd(n){n!==void 0&&(Xl=n);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hd(n){return n*vr}function Vd(n){return n*Tr}function Gd(n){return(n&n-1)===0&&n!==0}function Wd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qd(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),p=a((e-i)/2),m=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*h,l*p,o*c);break;case"YZY":n.set(l*p,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*p,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function It(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Eo={DEG2RAD:vr,RAD2DEG:Tr,generateUUID:or,clamp:Je,euclideanModulo:tl,mapLinear:Ld,inverseLerp:Dd,lerp:_r,damp:Id,pingpong:Ud,smoothstep:Nd,smootherstep:Fd,randInt:kd,randFloat:Od,randFloatSpread:zd,seededRandom:Bd,degToRad:Hd,radToDeg:Vd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:It,denormalize:Vi};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const p=s[a+0],m=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==p||c!==m||u!==g){let d=1-o;const f=l*p+c*m+u*g+h*v,x=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const R=Math.sqrt(S),P=Math.atan2(R,f*x);d=Math.sin(d*P)/R,o=Math.sin(o*P)/R}const M=o*x;if(l=l*d+p*M,c=c*d+m*M,u=u*d+g*M,h=h*d+v*M,d===1-o){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],p=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*m-c*p,e[t+1]=l*g+u*p+c*h-o*m,e[t+2]=c*g+u*m+o*p-l*h,e[t+3]=u*g-o*h-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),p=l(i/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*h+c*m*g,this._y=c*m*h-p*u*g,this._z=c*u*g+p*m*h,this._w=c*u*h-p*m*g;break;case"YXZ":this._x=p*u*h+c*m*g,this._y=c*m*h-p*u*g,this._z=c*u*g-p*m*h,this._w=c*u*h+p*m*g;break;case"ZXY":this._x=p*u*h-c*m*g,this._y=c*m*h+p*u*g,this._z=c*u*g+p*m*h,this._w=c*u*h-p*m*g;break;case"ZYX":this._x=p*u*h-c*m*g,this._y=c*m*h+p*u*g,this._z=c*u*g-p*m*h,this._w=c*u*h+p*m*g;break;case"YZX":this._x=p*u*h+c*m*g,this._y=c*m*h+p*u*g,this._z=c*u*g-p*m*h,this._w=c*u*h-p*m*g;break;case"XZY":this._x=p*u*h-c*m*g,this._y=c*m*h-p*u*g,this._z=c*u*g+p*m*h,this._w=c*u*h+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+o+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,i=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ws.copy(this).projectOnVector(e),this.sub(Ws)}reflect(e){return this.sub(Ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ws=new q,ql=new Nr;class $e{constructor(e,t,i,r,s,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],m=i[5],g=i[8],v=r[0],d=r[3],f=r[6],x=r[1],S=r[4],M=r[7],R=r[2],P=r[5],C=r[8];return s[0]=a*v+o*x+l*R,s[3]=a*d+o*S+l*P,s[6]=a*f+o*M+l*C,s[1]=c*v+u*x+h*R,s[4]=c*d+u*S+h*P,s[7]=c*f+u*M+h*C,s[2]=p*v+m*x+g*R,s[5]=p*d+m*S+g*P,s[8]=p*f+m*M+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,p=o*l-u*s,m=c*s-a*l,g=t*h+i*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=p*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xs.makeScale(e,t)),this}rotate(e){return this.premultiply(Xs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xs=new $e;function Iu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){const n=Ar("canvas");return n.style.display="block",n}const Yl={};function Rr(n){n in Yl||(Yl[n]=!0,console.warn(n))}function $d(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const $l=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){const n={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Cn(r.r),r.g=Cn(r.g),r.b=Cn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gn?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[er]:{primaries:e,whitePoint:i,transfer:Ms,toXYZ:$l,fromXYZ:jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:$l,fromXYZ:jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}const it=jd();function Cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ti;class Kd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ti===void 0&&(Ti=Ar("canvas")),Ti.width=e.width,Ti.height=e.height;const r=Ti.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ti}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ar("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Cn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cn(t[i]/255)*255):t[i]=Cn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zd=0;class nl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qs(r[a].image)):s.push(qs(r[a]))}else s=qs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function qs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qd=0;const Ys=new q;class Rt extends ar{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=pi,r=pi,s=cn,a=qn,o=rn,l=Pn,c=Rt.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=or(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ys).x}get height(){return this.source.getSize(Ys).y}get depth(){return this.source.getSize(Ys).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ya:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ya:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Eu;Rt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],m=l[5],g=l[9],v=l[2],d=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(m+1)/2,R=(f+1)/2,P=(u+p)/4,C=(h+v)/4,L=(g+d)/4;return S>M&&S>R?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=P/i,s=C/i):M>R?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=P/r,s=L/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=C/s,r=L/s),this.set(i,r,s,t),this}let x=Math.sqrt((d-g)*(d-g)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(h-v)/x,this.z=(p-u)/x,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jd extends ar{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Rt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new nl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Jd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Uu extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ep extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lr{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(s,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),Vr.subVectors(this.max,hr),Ai.subVectors(e.a,hr),Ri.subVectors(e.b,hr),Ci.subVectors(e.c,hr),kn.subVectors(Ri,Ai),On.subVectors(Ci,Ri),ni.subVectors(Ai,Ci);let t=[0,-kn.z,kn.y,0,-On.z,On.y,0,-ni.z,ni.y,kn.z,0,-kn.x,On.z,0,-On.x,ni.z,0,-ni.x,-kn.y,kn.x,0,-On.y,On.x,0,-ni.y,ni.x,0];return!$s(t,Ai,Ri,Ci,Vr)||(t=[1,0,0,0,1,0,0,0,1],!$s(t,Ai,Ri,Ci,Vr))?!1:(Gr.crossVectors(kn,On),t=[Gr.x,Gr.y,Gr.z],$s(t,Ai,Ri,Ci,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _n=[new q,new q,new q,new q,new q,new q,new q,new q],Kt=new q,Hr=new lr,Ai=new q,Ri=new q,Ci=new q,kn=new q,On=new q,ni=new q,hr=new q,Vr=new q,Gr=new q,ii=new q;function $s(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ii.fromArray(n,s);const o=r.x*Math.abs(ii.x)+r.y*Math.abs(ii.y)+r.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),u=i.dot(ii);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const tp=new lr,dr=new q,js=new q;class il{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):tp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);const t=dr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(dr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(js.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(js)),this.expandByPoint(dr.copy(e.center).sub(js))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xn=new q,Ks=new q,Wr=new q,zn=new q,Zs=new q,Xr=new q,Qs=new q;class np{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ks.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(Ks);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=zn.dot(this.direction),l=-zn.dot(Wr),c=zn.lengthSq(),u=Math.abs(1-a*a);let h,p,m,g;if(u>0)if(h=a*l-o,p=a*o-l,g=s*u,h>=0)if(p>=-g)if(p<=g){const v=1/u;h*=v,p*=v,m=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=s,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+p*(p+2*l)+c);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ks).addScaledVector(Wr,p),m}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const i=xn.dot(this.direction),r=xn.dot(xn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,i,r,s){Zs.subVectors(t,e),Xr.subVectors(i,e),Qs.crossVectors(Zs,Xr);let a=this.direction.dot(Qs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,e);const l=o*this.direction.dot(Xr.crossVectors(zn,Xr));if(l<0)return null;const c=o*this.direction.dot(Zs.cross(zn));if(c<0||l+c>a)return null;const u=-o*zn.dot(Qs);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,r,s,a,o,l,c,u,h,p,m,g,v,d){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,p,m,g,v,d)}set(e,t,i,r,s,a,o,l,c,u,h,p,m,g,v,d){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=m,f[7]=g,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Pi.setFromMatrixColumn(e,0).length(),s=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*u,m=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,m=l*h,g=c*u,v=c*h;t[0]=p+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,m=l*h,g=c*u,v=c*h;t[0]=p-v*o,t[4]=-a*h,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,m=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=g*c-m,t[8]=p*c+v,t[1]=l*h,t[5]=v*c+p,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-p*h,t[8]=g*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+g,t[10]=p-v*h}else if(e.order==="XZY"){const p=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+v,t[5]=a*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=o*u,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,rp)}lookAt(e,t,i){const r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Bn.crossVectors(i,Ht),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Bn.crossVectors(i,Ht)),Bn.normalize(),qr.crossVectors(Ht,Bn),r[0]=Bn.x,r[4]=qr.x,r[8]=Ht.x,r[1]=Bn.y,r[5]=qr.y,r[9]=Ht.y,r[2]=Bn.z,r[6]=qr.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],m=i[13],g=i[2],v=i[6],d=i[10],f=i[14],x=i[3],S=i[7],M=i[11],R=i[15],P=r[0],C=r[4],L=r[8],w=r[12],_=r[1],T=r[5],N=r[9],k=r[13],H=r[2],U=r[6],I=r[10],G=r[14],X=r[3],J=r[7],W=r[11],te=r[15];return s[0]=a*P+o*_+l*H+c*X,s[4]=a*C+o*T+l*U+c*J,s[8]=a*L+o*N+l*I+c*W,s[12]=a*w+o*k+l*G+c*te,s[1]=u*P+h*_+p*H+m*X,s[5]=u*C+h*T+p*U+m*J,s[9]=u*L+h*N+p*I+m*W,s[13]=u*w+h*k+p*G+m*te,s[2]=g*P+v*_+d*H+f*X,s[6]=g*C+v*T+d*U+f*J,s[10]=g*L+v*N+d*I+f*W,s[14]=g*w+v*k+d*G+f*te,s[3]=x*P+S*_+M*H+R*X,s[7]=x*C+S*T+M*U+R*J,s[11]=x*L+S*N+M*I+R*W,s[15]=x*w+S*k+M*G+R*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],m=e[14],g=e[3],v=e[7],d=e[11],f=e[15];return g*(+s*l*h-r*c*h-s*o*p+i*c*p+r*o*m-i*l*m)+v*(+t*l*m-t*c*p+s*a*p-r*a*m+r*c*u-s*l*u)+d*(+t*c*h-t*o*m-s*a*h+i*a*m+s*o*u-i*c*u)+f*(-r*o*u-t*l*h+t*o*p+r*a*h-i*a*p+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],m=e[11],g=e[12],v=e[13],d=e[14],f=e[15],x=h*d*c-v*p*c+v*l*m-o*d*m-h*l*f+o*p*f,S=g*p*c-u*d*c-g*l*m+a*d*m+u*l*f-a*p*f,M=u*v*c-g*h*c+g*o*m-a*v*m-u*o*f+a*h*f,R=g*h*l-u*v*l-g*o*p+a*v*p+u*o*d-a*h*d,P=t*x+i*S+r*M+s*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/P;return e[0]=x*C,e[1]=(v*p*s-h*d*s-v*r*m+i*d*m+h*r*f-i*p*f)*C,e[2]=(o*d*s-v*l*s+v*r*c-i*d*c-o*r*f+i*l*f)*C,e[3]=(h*l*s-o*p*s-h*r*c+i*p*c+o*r*m-i*l*m)*C,e[4]=S*C,e[5]=(u*d*s-g*p*s+g*r*m-t*d*m-u*r*f+t*p*f)*C,e[6]=(g*l*s-a*d*s-g*r*c+t*d*c+a*r*f-t*l*f)*C,e[7]=(a*p*s-u*l*s+u*r*c-t*p*c-a*r*m+t*l*m)*C,e[8]=M*C,e[9]=(g*h*s-u*v*s-g*i*m+t*v*m+u*i*f-t*h*f)*C,e[10]=(a*v*s-g*o*s+g*i*c-t*v*c-a*i*f+t*o*f)*C,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*m-t*o*m)*C,e[12]=R*C,e[13]=(u*v*r-g*h*r+g*i*p-t*v*p-u*i*d+t*h*d)*C,e[14]=(g*o*r-a*v*r-g*i*l+t*v*l+a*i*d-t*o*d)*C,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*p+t*o*p)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,p=s*c,m=s*u,g=s*h,v=a*u,d=a*h,f=o*h,x=l*c,S=l*u,M=l*h,R=i.x,P=i.y,C=i.z;return r[0]=(1-(v+f))*R,r[1]=(m+M)*R,r[2]=(g-S)*R,r[3]=0,r[4]=(m-M)*P,r[5]=(1-(p+f))*P,r[6]=(d+x)*P,r[7]=0,r[8]=(g+S)*C,r[9]=(d-x)*C,r[10]=(1-(p+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Pi.set(r[0],r[1],r[2]).length();const a=Pi.set(r[4],r[5],r[6]).length(),o=Pi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zt.copy(this);const c=1/s,u=1/a,h=1/o;return Zt.elements[0]*=c,Zt.elements[1]*=c,Zt.elements[2]*=c,Zt.elements[4]*=u,Zt.elements[5]*=u,Zt.elements[6]*=u,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=un,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),p=(t+e)/(t-e),m=(i+r)/(i-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===un)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Ss)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=un,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),p=-(t+e)/(t-e),m=-(i+r)/(i-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===un)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Ss)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Pi=new q,Zt=new vt,ip=new q(0,0,0),rp=new q(1,1,1),Bn=new q,qr=new q,Ht=new q,Kl=new vt,Zl=new Nr;class Dn{constructor(e=0,t=0,i=0,r=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],p=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sp=0;const Ql=new q,Li=new Nr,yn=new vt,Yr=new q,pr=new q,ap=new q,op=new Nr,Jl=new q(1,0,0),ec=new q(0,1,0),tc=new q(0,0,1),nc={type:"added"},lp={type:"removed"},Di={type:"childadded",child:null},Js={type:"childremoved",child:null};class Gt extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new q,t=new Dn,i=new Nr,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new $e}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(ec,e)}rotateZ(e){return this.rotateOnAxis(tc,e)}translateOnAxis(e,t){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(ec,e)}translateZ(e){return this.translateOnAxis(tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(pr,Yr,this.up):yn.lookAt(Yr,pr,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),Li.setFromRotationMatrix(yn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nc),Di.child=e,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nc),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Gt.DEFAULT_UP=new q(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qt=new q,Mn=new q,ea=new q,Sn=new q,Ii=new q,Ui=new q,ic=new q,ta=new q,na=new q,ia=new q,ra=new mt,sa=new mt,aa=new mt;class en{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qt.subVectors(e,t),r.cross(Qt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qt.subVectors(r,t),Mn.subVectors(i,t),ea.subVectors(e,t);const a=Qt.dot(Qt),o=Qt.dot(Mn),l=Qt.dot(ea),c=Mn.dot(Mn),u=Mn.dot(ea),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,m=(c*l-o*u)*p,g=(a*u-o*l)*p;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ra.setScalar(0),sa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,i),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,s.x),a.addScaledVector(sa,s.y),a.addScaledVector(aa,s.z),a}static isFrontFacing(e,t,i,r){return Qt.subVectors(i,t),Mn.subVectors(e,t),Qt.cross(Mn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),Qt.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return en.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ii.subVectors(r,i),Ui.subVectors(s,i),ta.subVectors(e,i);const l=Ii.dot(ta),c=Ui.dot(ta);if(l<=0&&c<=0)return t.copy(i);na.subVectors(e,r);const u=Ii.dot(na),h=Ui.dot(na);if(u>=0&&h<=u)return t.copy(r);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ii,a);ia.subVectors(e,s);const m=Ii.dot(ia),g=Ui.dot(ia);if(g>=0&&m<=g)return t.copy(s);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ui,o);const d=u*g-m*h;if(d<=0&&h-u>=0&&m-g>=0)return ic.subVectors(s,r),o=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(ic,o);const f=1/(d+v+p);return a=v*f,o=p*f,t.copy(i).addScaledVector(Ii,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},$r={h:0,s:0,l:0};function oa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class lt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=tl(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=oa(a,s,e+1/3),this.g=oa(a,s,e),this.b=oa(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=Fu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return it.workingToColorSpace(At.copy(this),e),Math.round(Je(At.r*255,0,255))*65536+Math.round(Je(At.g*255,0,255))*256+Math.round(Je(At.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(At.copy(this),t);const i=At.r,r=At.g,s=At.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Yt){it.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,r=At.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL($r);const i=_r(Hn.h,$r.h,t),r=_r(Hn.s,$r.s,t),s=_r(Hn.l,$r.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new lt;lt.NAMES=Fu;let cp=0;class Is extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Yi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=ka,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fa&&(i.blendSrc=this.blendSrc),this.blendDst!==ka&&(i.blendDst=this.blendDst),this.blendEquation!==hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ku extends Is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new q,jr=new tt;let up=0;class hn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}}class Ou extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zu extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ct extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let fp=0;const qt=new vt,la=new Gt,Ni=new q,Vt=new lr,mr=new lr,bt=new q;class gn extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Iu(e)?zu:Ou)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return la.lookAt(e),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new il);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Vt.min,mr.min),Vt.expandByPoint(bt),bt.addVectors(Vt.max,mr.max),Vt.expandByPoint(bt)):(Vt.expandByPoint(mr.min),Vt.expandByPoint(mr.max))}Vt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bt.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(e,c),bt.add(Ni)),r=Math.max(r,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new q,l[L]=new q;const c=new q,u=new q,h=new q,p=new tt,m=new tt,g=new tt,v=new q,d=new q;function f(L,w,_){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,_),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),m.sub(p),g.sub(p);const T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(T),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(T),o[L].add(v),o[w].add(v),o[_].add(v),l[L].add(d),l[w].add(d),l[_].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,w=x.length;L<w;++L){const _=x[L],T=_.start,N=_.count;for(let k=T,H=T+N;k<H;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const S=new q,M=new q,R=new q,P=new q;function C(L){R.fromBufferAttribute(r,L),P.copy(R);const w=o[L];S.copy(w),S.sub(R.multiplyScalar(R.dot(w))).normalize(),M.crossVectors(P,w);const T=M.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,T)}for(let L=0,w=x.length;L<w;++L){const _=x[L],T=_.start,N=_.count;for(let k=T,H=T+N;k<H;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const r=new q,s=new q,a=new q,o=new q,l=new q,c=new q,u=new q,h=new q;if(e)for(let p=0,m=e.count;p<m;p+=3){const g=e.getX(p+0),v=e.getX(p+1),d=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,d),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let m=0,g=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let f=0;f<u;f++)p[g++]=c[m++]}return new hn(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],m=e(p,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new vt,ri=new np,Kr=new il,sc=new q,Zr=new q,Qr=new q,Jr=new q,ca=new q,es=new q,ac=new q,ts=new q;class gt extends Gt{constructor(e=new gn,t=new ku){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(ca.fromBufferAttribute(h,e),a?es.addScaledVector(ca,u):es.addScaledVector(ca.sub(t),u))}t.add(es)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(s),ri.copy(e.ray).recast(e.near),!(Kr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Kr,sc)===null||ri.origin.distanceToSquared(sc)>(e.far-e.near)**2))&&(rc.copy(s).invert(),ri.copy(e.ray).applyMatrix4(rc),!(i.boundingBox!==null&&ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const d=p[g],f=a[d.materialIndex],x=Math.max(d.start,m.start),S=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,R=S;M<R;M+=3){const P=o.getX(M),C=o.getX(M+1),L=o.getX(M+2);r=ns(this,f,e,i,c,u,h,P,C,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=g,f=v;d<f;d+=3){const x=o.getX(d),S=o.getX(d+1),M=o.getX(d+2);r=ns(this,a,e,i,c,u,h,x,S,M),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const d=p[g],f=a[d.materialIndex],x=Math.max(d.start,m.start),S=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,R=S;M<R;M+=3){const P=M,C=M+1,L=M+2;r=ns(this,f,e,i,c,u,h,P,C,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=g,f=v;d<f;d+=3){const x=d,S=d+1,M=d+2;r=ns(this,a,e,i,c,u,h,x,S,M),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function hp(n,e,t,i,r,s,a,o){let l;if(e.side===Ot?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Zn,o),l===null)return null;ts.copy(o),ts.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ts);return c<t.near||c>t.far?null:{distance:c,point:ts.clone(),object:n}}function ns(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Zr),n.getVertexPosition(l,Qr),n.getVertexPosition(c,Jr);const u=hp(n,e,t,i,Zr,Qr,Jr,ac);if(u){const h=new q;en.getBarycoord(ac,Zr,Qr,Jr,h),r&&(u.uv=en.getInterpolatedAttribute(r,o,l,c,h,new tt)),s&&(u.uv1=en.getInterpolatedAttribute(s,o,l,c,h,new tt)),a&&(u.normal=en.getInterpolatedAttribute(a,o,l,c,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new q,materialIndex:0};en.getNormal(Zr,Qr,Jr,p.normal),u.face=p,u.barycoord=h}return u}class Fr extends gn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let p=0,m=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function g(v,d,f,x,S,M,R,P,C,L,w){const _=M/C,T=R/L,N=M/2,k=R/2,H=P/2,U=C+1,I=L+1;let G=0,X=0;const J=new q;for(let W=0;W<I;W++){const te=W*T-k;for(let ce=0;ce<U;ce++){const Z=ce*_-N;J[v]=Z*x,J[d]=te*S,J[f]=H,c.push(J.x,J.y,J.z),J[v]=0,J[d]=0,J[f]=P>0?1:-1,u.push(J.x,J.y,J.z),h.push(ce/C),h.push(1-W/L),G+=1}}for(let W=0;W<L;W++)for(let te=0;te<C;te++){const ce=p+te+U*W,Z=p+te+U*(W+1),ke=p+(te+1)+U*(W+1),Ue=p+(te+1)+U*W;l.push(ce,Z,Ue),l.push(Z,ke,Ue),X+=6}o.addGroup(m,X,w),m+=X,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function tr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ut(n){const e={};for(let t=0;t<n.length;t++){const i=tr(n[t]);for(const r in i)e[r]=i[r]}return e}function dp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const pp={clone:tr,merge:Ut};var mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Lt extends Is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Hu extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new q,oc=new tt,lc=new tt;class Jt extends Hu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,oc,lc),t.subVectors(lc,oc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fi=-90,ki=1;class vp extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(Fi,ki,e,t);r.layers=this.layers,this.add(r);const s=new Jt(Fi,ki,e,t);s.layers=this.layers,this.add(s);const a=new Jt(Fi,ki,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Fi,ki,e,t);o.layers=this.layers,this.add(o);const l=new Jt(Fi,ki,e,t);l.layers=this.layers,this.add(l);const c=new Jt(Fi,ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===un)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,p,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vu extends Rt{constructor(e=[],t=Qi,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _p extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fr(5,5,5),s=new Lt({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:$n});s.uniforms.tEquirect.value=t;const a=new gt(r,s),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=cn),new vp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Yn extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xp={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const d=t.getJointPose(v,i),f=this._getHandJoint(c,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Gu extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fa=new q,yp=new q,Mp=new $e;class ui{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=fa.subVectors(i,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(fa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mp.getNormalMatrix(e),r=this.coplanarPoint(fa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new il,Sp=new tt(.5,.5),is=new q;class Wu{constructor(e=new ui,t=new ui,i=new ui,r=new ui,s=new ui,a=new ui){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=un,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],p=s[6],m=s[7],g=s[8],v=s[9],d=s[10],f=s[11],x=s[12],S=s[13],M=s[14],R=s[15];if(r[0].setComponents(c-a,m-u,f-g,R-x).normalize(),r[1].setComponents(c+a,m+u,f+g,R+x).normalize(),r[2].setComponents(c+o,m+h,f+v,R+S).normalize(),r[3].setComponents(c-o,m-h,f-v,R-S).normalize(),i)r[4].setComponents(l,p,d,M).normalize(),r[5].setComponents(c-l,m-p,f-d,R-M).normalize();else if(r[4].setComponents(c-l,m-p,f-d,R-M).normalize(),t===un)r[5].setComponents(c+l,m+p,f+d,R+M).normalize();else if(t===Ss)r[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);const t=Sp.distanceTo(e.center);return si.radius=.7071067811865476+t,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(is.x=r.normal.x>0?e.max.x:e.min.x,is.y=r.normal.y>0?e.max.y:e.min.y,is.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bp extends Rt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xu extends Rt{constructor(e,t,i=Si,r,s,a,o=sn,l=sn,c,u=Er,h=1){if(u!==Er&&u!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class qu extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bi extends gn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,p=t/l,m=[],g=[],v=[],d=[];for(let f=0;f<u;f++){const x=f*p-a;for(let S=0;S<c;S++){const M=S*h-s;g.push(M,-x,0),v.push(0,0,1),d.push(S/o),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const S=x+c*f,M=x+c*(f+1),R=x+1+c*(f+1),P=x+1+c*f;m.push(S,M,P),m.push(M,R,P)}this.setIndex(m),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ep extends Is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wp extends Is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ha={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Tp{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){const m=c[h],g=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Ap=new Tp;class rl{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}rl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Oi=new WeakMap;class Rp extends rl{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ha.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Oi.get(a);h===void 0&&(h=[],Oi.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=Ar("img");function l(){u(),t&&t(this);const h=Oi.get(this)||[];for(let p=0;p<h.length;p++){const m=h[p];m.onLoad&&m.onLoad(this)}Oi.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ha.remove(`image:${e}`);const p=Oi.get(this)||[];for(let m=0;m<p.length;m++){const g=p[m];g.onError&&g.onError(h)}Oi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ha.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Cp extends rl{constructor(e){super(e)}load(e,t,i,r){const s=new Rt,a=new Rp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Us extends Hu{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Pp extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function cc(n,e,t,i){const r=Lp(i);switch(t){case Cu:return n*e;case Zo:return n*e/r.components*r.byteLength;case Qo:return n*e/r.components*r.byteLength;case Lu:return n*e*2/r.components*r.byteLength;case Jo:return n*e*2/r.components*r.byteLength;case Pu:return n*e*3/r.components*r.byteLength;case rn:return n*e*4/r.components*r.byteLength;case el:return n*e*4/r.components*r.byteLength;case hs:case ds:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ps:case ms:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Qa:return Math.max(n,16)*Math.max(e,8)/4;case ja:case Za:return Math.max(n,8)*Math.max(e,8)/2;case Ja:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ro:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case so:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vo:case _o:case xo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yo:case Mo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case bo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lp(n){switch(n){case Pn:case wu:return{byteLength:1,components:1};case Sr:case Tu:case Ur:return{byteLength:2,components:1};case jo:case Ko:return{byteLength:2,components:4};case Si:case $o:case Rn:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);function Yu(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Dp(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<h.length;m++){const g=h[p],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let m=0,g=h.length;m<g;m++){const v=h[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Lm=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,s0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ip,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:Fp,alphatest_fragment:kp,alphatest_pars_fragment:Op,aomap_fragment:zp,aomap_pars_fragment:Bp,batching_pars_vertex:Hp,batching_vertex:Vp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Zp,color_fragment:Qp,color_pars_fragment:Jp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:rm,displacementmap_pars_vertex:sm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:hm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:wm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:vm,fog_fragment:_m,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:bm,lights_pars_begin:Em,lights_toon_fragment:Tm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Im,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Om,map_fragment:zm,map_pars_fragment:Bm,map_particle_fragment:Hm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:$m,morphtarget_vertex:jm,normal_fragment_begin:Km,normal_fragment_maps:Zm,normal_pars_fragment:Qm,normal_pars_vertex:Jm,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:rg,iridescence_pars_fragment:sg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:vg,skinbase_vertex:_g,skinning_pars_vertex:xg,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:Eg,tonemapping_pars_fragment:wg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ig,backgroundCube_vert:Ug,backgroundCube_frag:Ng,cube_vert:Fg,cube_frag:kg,depth_vert:Og,depth_frag:zg,distanceRGBA_vert:Bg,distanceRGBA_frag:Hg,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:$g,meshlambert_frag:jg,meshmatcap_vert:Kg,meshmatcap_frag:Zg,meshnormal_vert:Qg,meshnormal_frag:Jg,meshphong_vert:e0,meshphong_frag:t0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:r0,meshtoon_frag:s0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:u0,sprite_frag:f0},Ee={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ln={basic:{uniforms:Ut([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ut([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ut([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ut([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ut([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ut([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ut([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ut([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ut([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ut([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ut([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Ut([Ee.common,Ee.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Ut([Ee.lights,Ee.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ln.physical={uniforms:Ut([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const rs={r:0,b:0,g:0},ai=new Dn,h0=new vt;function d0(n,e,t,i,r,s,a){const o=new lt(0);let l=s===!0?0:1,c,u,h=null,p=0,m=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function v(S){let M=!1;const R=g(S);R===null?f(o,l):R&&R.isColor&&(f(R,1),M=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(S,M){const R=g(M);R&&(R.isCubeTexture||R.mapping===Ds)?(u===void 0&&(u=new gt(new Fr(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:tr(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ai.copy(M.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(ai)),u.material.toneMapped=it.getTransfer(R.colorSpace)!==ot,(h!==R||p!==R.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=R,p=R.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new gt(new bi(2,2),new Lt({name:"BackgroundMaterial",uniforms:tr(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=it.getTransfer(R.colorSpace)!==ot,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||p!==R.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=R,p=R.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,M){S.getRGB(rs,Bu(n)),i.buffers.color.setClear(rs.r,rs.g,rs.b,M,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:v,addToRenderList:d,dispose:x}}function p0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(_,T,N,k,H){let U=!1;const I=h(k,N,T);s!==I&&(s=I,c(s.object)),U=m(_,k,N,H),U&&g(_,k,N,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(_,T,N,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,T,N){const k=N.wireframe===!0;let H=i[_.id];H===void 0&&(H={},i[_.id]=H);let U=H[T.id];U===void 0&&(U={},H[T.id]=U);let I=U[k];return I===void 0&&(I=p(l()),U[k]=I),I}function p(_){const T=[],N=[],k=[];for(let H=0;H<t;H++)T[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:k,object:_,attributes:{},index:null}}function m(_,T,N,k){const H=s.attributes,U=T.attributes;let I=0;const G=N.getAttributes();for(const X in G)if(G[X].location>=0){const W=H[X];let te=U[X];if(te===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),W===void 0||W.attribute!==te||te&&W.data!==te.data)return!0;I++}return s.attributesNum!==I||s.index!==k}function g(_,T,N,k){const H={},U=T.attributes;let I=0;const G=N.getAttributes();for(const X in G)if(G[X].location>=0){let W=U[X];W===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(W=_.instanceColor));const te={};te.attribute=W,W&&W.data&&(te.data=W.data),H[X]=te,I++}s.attributes=H,s.attributesNum=I,s.index=k}function v(){const _=s.newAttributes;for(let T=0,N=_.length;T<N;T++)_[T]=0}function d(_){f(_,0)}function f(_,T){const N=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;N[_]=1,k[_]===0&&(n.enableVertexAttribArray(_),k[_]=1),H[_]!==T&&(n.vertexAttribDivisor(_,T),H[_]=T)}function x(){const _=s.newAttributes,T=s.enabledAttributes;for(let N=0,k=T.length;N<k;N++)T[N]!==_[N]&&(n.disableVertexAttribArray(N),T[N]=0)}function S(_,T,N,k,H,U,I){I===!0?n.vertexAttribIPointer(_,T,N,H,U):n.vertexAttribPointer(_,T,N,k,H,U)}function M(_,T,N,k){v();const H=k.attributes,U=N.getAttributes(),I=T.defaultAttributeValues;for(const G in U){const X=U[G];if(X.location>=0){let J=H[G];if(J===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const W=J.normalized,te=J.itemSize,ce=e.get(J);if(ce===void 0)continue;const Z=ce.buffer,ke=ce.type,Ue=ce.bytesPerElement,$=ke===n.INT||ke===n.UNSIGNED_INT||J.gpuType===$o;if(J.isInterleavedBufferAttribute){const ne=J.data,ge=ne.stride,be=J.offset;if(ne.isInstancedInterleavedBuffer){for(let ye=0;ye<X.locationSize;ye++)f(X.location+ye,ne.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ye=0;ye<X.locationSize;ye++)d(X.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ye=0;ye<X.locationSize;ye++)S(X.location+ye,te/X.locationSize,ke,W,ge*Ue,(be+te/X.locationSize*ye)*Ue,$)}else{if(J.isInstancedBufferAttribute){for(let ne=0;ne<X.locationSize;ne++)f(X.location+ne,J.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ne=0;ne<X.locationSize;ne++)d(X.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ne=0;ne<X.locationSize;ne++)S(X.location+ne,te/X.locationSize,ke,W,te*Ue,te/X.locationSize*ne*Ue,$)}}else if(I!==void 0){const W=I[G];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(X.location,W);break;case 3:n.vertexAttrib3fv(X.location,W);break;case 4:n.vertexAttrib4fv(X.location,W);break;default:n.vertexAttrib1fv(X.location,W)}}}}x()}function R(){L();for(const _ in i){const T=i[_];for(const N in T){const k=T[N];for(const H in k)u(k[H].object),delete k[H];delete T[N]}delete i[_]}}function P(_){if(i[_.id]===void 0)return;const T=i[_.id];for(const N in T){const k=T[N];for(const H in k)u(k[H].object),delete k[H];delete T[N]}delete i[_.id]}function C(_){for(const T in i){const N=i[T];if(N[_.id]===void 0)continue;const k=N[_.id];for(const H in k)u(k[H].object),delete k[H];delete N[_.id]}}function L(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function m0(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function l(c,u,h,p){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*p[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function g0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==rn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===Ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!L)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:R,maxSamples:P}}function v0(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ui,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||i!==0||r;return r=p,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,m){const g=h.clippingPlanes,v=h.clipIntersection,d=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!d)s?u(null):c();else{const x=s?0:i,S=x*4;let M=f.clippingState||null;l.value=M,M=u(g,p,S,m);for(let R=0;R!==S;++R)M[R]=t[R];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,m,g){const v=h!==null?h.length:0;let d=null;if(v!==0){if(d=l.value,g!==!0||d===null){const f=m+v*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<f)&&(d=new Float32Array(f));for(let S=0,M=m;S!==v;++S,M+=4)a.copy(h[S]).applyMatrix4(x,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function _0(n){let e=new WeakMap;function t(a,o){return o===Xa?a.mapping=Qi:o===qa&&(a.mapping=Ji),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xa||o===qa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new _p(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Wi=4,uc=[.125,.215,.35,.446,.526,.582],di=20,da=new Us,fc=new lt;let pa=null,ma=0,ga=0,va=!1;const fi=(1+Math.sqrt(5))/2,zi=1/fi,hc=[new q(-fi,zi,0),new q(fi,zi,0),new q(-zi,0,fi),new q(zi,0,fi),new q(0,fi,-zi),new q(0,fi,zi),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],x0=new q;class dc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=x0}=s;pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=va,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Ur,format:rn,colorSpace:er,depthBuffer:!1},r=pc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y0(s)),this._blurMaterial=M0(s,e,t)}return r}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,i,r,s){const l=new Jt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(fc),h.toneMapping=jn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new ku({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),d=new gt(new Fr,v);let f=!1;const x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,f=!0):(v.color.copy(fc),f=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[S],s.y,s.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[S]));const R=this._cubeSize;ss(r,M*R,S>2?R:0,R,R),h.setRenderTarget(r),f&&h.render(d,l),h.render(e,l)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=m,h.autoClear=p,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Qi||e.mapping===Ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ss(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,da)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hc[(r-s-1)%hc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new gt(this._lodPlanes[r],c),p=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*di-1),v=s/g,d=isFinite(s)?1+Math.floor(u*v):di;d>di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${di}`);const f=[];let x=0;for(let C=0;C<di;++C){const L=C/v,w=Math.exp(-L*L/2);f.push(w),C===0?x+=w:C<d&&(x+=2*w)}for(let C=0;C<f.length;C++)f[C]=f[C]/x;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;const M=this._sizeLods[r],R=3*M*(r>S-Wi?r-S+Wi:0),P=4*(this._cubeSize-M);ss(t,R,P,3*M,2*M),l.setRenderTarget(t),l.render(h,da)}}function y0(n){const e=[],t=[],i=[];let r=n;const s=n-Wi+1+uc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Wi?l=uc[a-n+Wi-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,d=2,f=1,x=new Float32Array(v*g*m),S=new Float32Array(d*g*m),M=new Float32Array(f*g*m);for(let P=0;P<m;P++){const C=P%3*2/3-1,L=P>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];x.set(w,v*g*P),S.set(p,d*g*P);const _=[P,P,P,P,P,P];M.set(_,f*g*P)}const R=new gn;R.setAttribute("position",new hn(x,v)),R.setAttribute("uv",new hn(S,d)),R.setAttribute("faceIndex",new hn(M,f)),e.push(R),r>Wi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pc(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=Ds,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ss(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function M0(n,e,t){const i=new Float32Array(di),r=new q(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function mc(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function gc(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function S0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Xa||l===qa,u=l===Qi||l===Ji;if(c||u){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new dc(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new dc(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function b0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Rr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function E0(n,e,t,i){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(e.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const m in p)e.update(p[m],n.ARRAY_BUFFER)}function c(h){const p=[],m=h.index,g=h.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let S=0,M=x.length;S<M;S+=3){const R=x[S+0],P=x[S+1],C=x[S+2];p.push(R,P,P,C,C,R)}}else if(g!==void 0){const x=g.array;v=g.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const R=S+0,P=S+1,C=S+2;p.push(R,P,P,C,C,R)}}else return;const d=new(Iu(p)?zu:Ou)(p,1);d.version=v;const f=s.get(h);f&&e.remove(f),s.set(h,d)}function u(h){const p=s.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function w0(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,m){n.drawElements(i,m,s,p*a),t.update(m,i,1)}function c(p,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,p*a,g),t.update(m,i,g))}function u(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,p,0,g);let d=0;for(let f=0;f<g;f++)d+=m[f];t.update(d,i,1)}function h(p,m,g,v){if(g===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<p.length;f++)c(p[f]/a,m[f],v[f]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,s,p,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=m[x]*v[x];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function T0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function A0(n,e,t){const i=new WeakMap,r=new mt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let _=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var m=_;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),d===!0&&(M=3);let R=o.attributes.position.count*M,P=1;R>e.maxTextureSize&&(P=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const C=new Float32Array(R*P*4*h),L=new Uu(C,R,P,h);L.type=Rn,L.needsUpdate=!0;const w=M*4;for(let T=0;T<h;T++){const N=f[T],k=x[T],H=S[T],U=R*P*4*T;for(let I=0;I<N.count;I++){const G=I*w;g===!0&&(r.fromBufferAttribute(N,I),C[U+G+0]=r.x,C[U+G+1]=r.y,C[U+G+2]=r.z,C[U+G+3]=0),v===!0&&(r.fromBufferAttribute(k,I),C[U+G+4]=r.x,C[U+G+5]=r.y,C[U+G+6]=r.z,C[U+G+7]=0),d===!0&&(r.fromBufferAttribute(H,I),C[U+G+8]=r.x,C[U+G+9]=r.y,C[U+G+10]=r.z,C[U+G+11]=H.itemSize===4?r.w:1)}}p={count:h,texture:L,size:new tt(R,P)},i.set(o,p),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let d=0;d<c.length;d++)g+=c[d];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function R0(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const $u=new Rt,vc=new Xu(1,1),ju=new Uu,Ku=new ep,Zu=new Vu,_c=[],xc=[],yc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=_c[r];if(s===void 0&&(s=new Float32Array(r),_c[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ns(n,e){let t=xc[e];t===void 0&&(t=new Int32Array(e),xc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function C0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function P0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function L0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function D0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function I0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Sc.set(i),n.uniformMatrix2fv(this.addr,!1,Sc),St(t,i)}}function U0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Mc.set(i),n.uniformMatrix3fv(this.addr,!1,Mc),St(t,i)}}function N0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;yc.set(i),n.uniformMatrix4fv(this.addr,!1,yc),St(t,i)}}function F0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function O0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function B0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function H0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function V0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function G0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function W0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(vc.compareFunction=Du,s=vc):s=$u,t.setTexture2D(e||s,r)}function X0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ku,r)}function q0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Zu,r)}function Y0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ju,r)}function $0(n){switch(n){case 5126:return C0;case 35664:return P0;case 35665:return L0;case 35666:return D0;case 35674:return I0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return F0;case 35667:case 35671:return k0;case 35668:case 35672:return O0;case 35669:case 35673:return z0;case 5125:return B0;case 36294:return H0;case 36295:return V0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function j0(n,e){n.uniform1fv(this.addr,e)}function K0(n,e){const t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function Z0(n,e){const t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function Q0(n,e){const t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function J0(n,e){const t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ev(n,e){const t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tv(n,e){const t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nv(n,e){n.uniform1iv(this.addr,e)}function iv(n,e){n.uniform2iv(this.addr,e)}function rv(n,e){n.uniform3iv(this.addr,e)}function sv(n,e){n.uniform4iv(this.addr,e)}function av(n,e){n.uniform1uiv(this.addr,e)}function ov(n,e){n.uniform2uiv(this.addr,e)}function lv(n,e){n.uniform3uiv(this.addr,e)}function cv(n,e){n.uniform4uiv(this.addr,e)}function uv(n,e,t){const i=this.cache,r=e.length,s=Ns(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||$u,s[a])}function fv(n,e,t){const i=this.cache,r=e.length,s=Ns(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ku,s[a])}function hv(n,e,t){const i=this.cache,r=e.length,s=Ns(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Zu,s[a])}function dv(n,e,t){const i=this.cache,r=e.length,s=Ns(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ju,s[a])}function pv(n){switch(n){case 5126:return j0;case 35664:return K0;case 35665:return Z0;case 35666:return Q0;case 35674:return J0;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return rv;case 35669:case 35673:return sv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return dv}}class mv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$0(t.type)}}class gv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}}class vv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const _a=/(\w+)(\])?(\[|\.)?/g;function bc(n,e){n.seq.push(e),n.map[e.id]=e}function _v(n,e,t){const i=n.name,r=i.length;for(_a.lastIndex=0;;){const s=_a.exec(i),a=_a.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){bc(t,c===void 0?new mv(o,n,e):new gv(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new vv(o),bc(t,h)),t=h}}}class gs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);_v(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Ec(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const xv=37297;let yv=0;function Mv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const wc=new $e;function Sv(n){it._getMatrix(wc,it.workingColorSpace,n);const e=`mat3( ${wc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ms:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Mv(n.getShaderSource(e),o)}else return s}function bv(n,e){const t=Sv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ev(n,e){let t;switch(e){case hd:t="Linear";break;case dd:t="Reinhard";break;case pd:t="Cineon";break;case md:t="ACESFilmic";break;case vd:t="AgX";break;case _d:t="Neutral";break;case gd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const as=new q;function wv(){it.getLuminanceCoefficients(as);const n=as.x.toFixed(4),e=as.y.toFixed(4),t=as.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Av(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Rv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gr(n){return n!==""}function Ac(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(n){return n.replace(Cv,Lv)}const Pv=new Map;function Lv(n,e){let t=Ke[e];if(t===void 0){const i=Pv.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wo(t)}const Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(n){return n.replace(Dv,Iv)}function Iv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Uv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function Nv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case Ji:e="ENVMAP_TYPE_CUBE";break;case Ds:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ji&&(e="ENVMAP_MODE_REFRACTION"),e}function kv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bu:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function Ov(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zv(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Uv(t),c=Nv(t),u=Fv(t),h=kv(t),p=Ov(t),m=Tv(t),g=Av(s),v=r.createProgram();let d,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),f.length>0&&(f+=`
`)):(d=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),f=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==jn?Ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),a=wo(a),a=Ac(a,t),a=Rc(a,t),o=wo(o),o=Ac(o,t),o=Rc(o,t),a=Cc(a),o=Cc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=x+d+a,M=x+f+o,R=Ec(r,r.VERTEX_SHADER,S),P=Ec(r,r.FRAGMENT_SHADER,M);r.attachShader(v,R),r.attachShader(v,P),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(T){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(v)||"",k=r.getShaderInfoLog(R)||"",H=r.getShaderInfoLog(P)||"",U=N.trim(),I=k.trim(),G=H.trim();let X=!0,J=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,P);else{const W=Tc(r,R,"vertex"),te=Tc(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+W+`
`+te)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||G==="")&&(J=!1);J&&(T.diagnostics={runnable:X,programLog:U,vertexShader:{log:I,prefix:d},fragmentShader:{log:G,prefix:f}})}r.deleteShader(R),r.deleteShader(P),L=new gs(r,v),w=Rv(r,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,xv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=P,this}let Bv=0;class Hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Vv(e),t.set(e,i)),i}}class Vv{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}}function Gv(n,e,t,i,r,s,a){const o=new Nu,l=new Hv,c=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function d(w,_,T,N,k){const H=N.fog,U=k.geometry,I=w.isMeshStandardMaterial?N.environment:null,G=(w.isMeshStandardMaterial?t:e).get(w.envMap||I),X=G&&G.mapping===Ds?G.image.height:null,J=g[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,te=W!==void 0?W.length:0;let ce=0;U.morphAttributes.position!==void 0&&(ce=1),U.morphAttributes.normal!==void 0&&(ce=2),U.morphAttributes.color!==void 0&&(ce=3);let Z,ke,Ue,$;if(J){const st=ln[J];Z=st.vertexShader,ke=st.fragmentShader}else Z=w.vertexShader,ke=w.fragmentShader,l.update(w),Ue=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);const ne=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),be=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,ie=!!w.map,Be=!!w.matcap,b=!!G,Me=!!w.aoMap,le=!!w.lightMap,oe=!!w.bumpMap,ee=!!w.normalMap,Ne=!!w.displacementMap,V=!!w.emissiveMap,Se=!!w.metalnessMap,De=!!w.roughnessMap,je=w.anisotropy>0,A=w.clearcoat>0,y=w.dispersion>0,B=w.iridescence>0,K=w.sheen>0,se=w.transmission>0,Q=je&&!!w.anisotropyMap,_e=A&&!!w.clearcoatMap,he=A&&!!w.clearcoatNormalMap,Re=A&&!!w.clearcoatRoughnessMap,Pe=B&&!!w.iridescenceMap,re=B&&!!w.iridescenceThicknessMap,pe=K&&!!w.sheenColorMap,Fe=K&&!!w.sheenRoughnessMap,xe=!!w.specularMap,me=!!w.specularColorMap,ze=!!w.specularIntensityMap,F=se&&!!w.transmissionMap,de=se&&!!w.thicknessMap,ve=!!w.gradientMap,Ce=!!w.alphaMap,ue=w.alphaTest>0,ae=!!w.alphaHash,Ie=!!w.extensions;let Ye=jn;w.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ye=n.toneMapping);const ut={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:ke,defines:w.defines,customVertexShaderID:Ue,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:be,instancingColor:be&&k.instanceColor!==null,instancingMorph:be&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:er,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:Be,envMap:b,envMapMode:b&&G.mapping,envMapCubeUVHeight:X,aoMap:Me,lightMap:le,bumpMap:oe,normalMap:ee,displacementMap:p&&Ne,emissiveMap:V,normalMapObjectSpace:ee&&w.normalMapType===bd,normalMapTangentSpace:ee&&w.normalMapType===Sd,metalnessMap:Se,roughnessMap:De,anisotropy:je,anisotropyMap:Q,clearcoat:A,clearcoatMap:_e,clearcoatNormalMap:he,clearcoatRoughnessMap:Re,dispersion:y,iridescence:B,iridescenceMap:Pe,iridescenceThicknessMap:re,sheen:K,sheenColorMap:pe,sheenRoughnessMap:Fe,specularMap:xe,specularColorMap:me,specularIntensityMap:ze,transmission:se,transmissionMap:F,thicknessMap:de,gradientMap:ve,opaque:w.transparent===!1&&w.blending===Yi&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ue,alphaHash:ae,combine:w.combine,mapUv:ie&&v(w.map.channel),aoMapUv:Me&&v(w.aoMap.channel),lightMapUv:le&&v(w.lightMap.channel),bumpMapUv:oe&&v(w.bumpMap.channel),normalMapUv:ee&&v(w.normalMap.channel),displacementMapUv:Ne&&v(w.displacementMap.channel),emissiveMapUv:V&&v(w.emissiveMap.channel),metalnessMapUv:Se&&v(w.metalnessMap.channel),roughnessMapUv:De&&v(w.roughnessMap.channel),anisotropyMapUv:Q&&v(w.anisotropyMap.channel),clearcoatMapUv:_e&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(w.sheenRoughnessMap.channel),specularMapUv:xe&&v(w.specularMap.channel),specularColorMapUv:me&&v(w.specularColorMap.channel),specularIntensityMapUv:ze&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:de&&v(w.thicknessMap.channel),alphaMapUv:Ce&&v(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ee||je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(ie||Ce),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ce,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&it.getTransfer(w.map.colorSpace)===ot,decodeVideoTextureEmissive:V&&w.emissiveMap.isVideoTexture===!0&&it.getTransfer(w.emissiveMap.colorSpace)===ot,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Nt,flipSided:w.side===Ot,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ie&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&w.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)_.push(T),_.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(x(_,w),S(_,w),_.push(n.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function x(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function S(w,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){const _=g[w.type];let T;if(_){const N=ln[_];T=pp.clone(N.uniforms)}else T=w.uniforms;return T}function R(w,_){let T;for(let N=0,k=u.length;N<k;N++){const H=u[N];if(H.cacheKey===_){T=H,++T.usedTimes;break}}return T===void 0&&(T=new zv(n,_,w,s),u.push(T)),T}function P(w){if(--w.usedTimes===0){const _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:M,acquireProgram:R,releaseProgram:P,releaseShaderCache:C,programs:u,dispose:L}}function Wv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,p,m,g,v,d){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:d},n[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=m,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=d),e++,f}function o(h,p,m,g,v,d){const f=a(h,p,m,g,v,d);m.transmission>0?i.push(f):m.transparent===!0?r.push(f):t.push(f)}function l(h,p,m,g,v,d){const f=a(h,p,m,g,v,d);m.transmission>0?i.unshift(f):m.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,p){t.length>1&&t.sort(h||Xv),i.length>1&&i.sort(p||Lc),r.length>1&&r.sort(p||Lc)}function u(){for(let h=e,p=n.length;h<p;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function qv(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Dc,n.set(i,[a])):r>=s.length?(a=new Dc,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new lt};break;case"SpotLight":t={position:new q,direction:new q,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function $v(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let jv=0;function Kv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zv(n){const e=new Yv,t=$v(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const r=new q,s=new vt,a=new vt;function o(c){let u=0,h=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,g=0,v=0,d=0,f=0,x=0,S=0,M=0,R=0,P=0,C=0;c.sort(Kv);for(let w=0,_=c.length;w<_;w++){const T=c[w],N=T.color,k=T.intensity,H=T.distance,U=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=N.r*k,h+=N.g*k,p+=N.b*k;else if(T.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(T.sh.coefficients[I],k);C++}else if(T.isDirectionalLight){const I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const G=T.shadow,X=t.get(T);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=T.shadow.matrix,x++}i.directional[m]=I,m++}else if(T.isSpotLight){const I=e.get(T);I.position.setFromMatrixPosition(T.matrixWorld),I.color.copy(N).multiplyScalar(k),I.distance=H,I.coneCos=Math.cos(T.angle),I.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),I.decay=T.decay,i.spot[v]=I;const G=T.shadow;if(T.map&&(i.spotLightMap[R]=T.map,R++,G.updateMatrices(T),T.castShadow&&P++),i.spotLightMatrix[v]=G.matrix,T.castShadow){const X=t.get(T);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=U,M++}v++}else if(T.isRectAreaLight){const I=e.get(T);I.color.copy(N).multiplyScalar(k),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),i.rectArea[d]=I,d++}else if(T.isPointLight){const I=e.get(T);if(I.color.copy(T.color).multiplyScalar(T.intensity),I.distance=T.distance,I.decay=T.decay,T.castShadow){const G=T.shadow,X=t.get(T);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=I,g++}else if(T.isHemisphereLight){const I=e.get(T);I.skyColor.copy(T.color).multiplyScalar(k),I.groundColor.copy(T.groundColor).multiplyScalar(k),i.hemi[f]=I,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;const L=i.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==d||L.hemiLength!==f||L.numDirectionalShadows!==x||L.numPointShadows!==S||L.numSpotShadows!==M||L.numSpotMaps!==R||L.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=d,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+R-P,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=d,L.hemiLength=f,L.numDirectionalShadows=x,L.numPointShadows=S,L.numSpotShadows=M,L.numSpotMaps=R,L.numLightProbes=C,i.version=jv++)}function l(c,u){let h=0,p=0,m=0,g=0,v=0;const d=u.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const S=c[f];if(S.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),h++}else if(S.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),m++}else if(S.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(d),a.identity(),s.copy(S.matrixWorld),s.premultiply(d),a.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(d),v++}}}return{setup:o,setupView:l,state:i}}function Ic(n){const e=new Zv(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Qv(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ic(n),e.set(r,[o])):s>=a.length?(o=new Ic(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function t_(n,e,t){let i=new Wu;const r=new tt,s=new tt,a=new mt,o=new Ep({depthPacking:Md}),l=new wp,c={},u=t.maxTextureSize,h={[Zn]:Ot,[Ot]:Zn,[Nt]:Nt},p=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Jv,fragmentShader:e_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new gn;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new gt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let f=this.type;this.render=function(P,C,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;const w=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),N=n.state;N.setBlending($n),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=f!==En&&this.type===En,H=f===En&&this.type!==En;for(let U=0,I=P.length;U<I;U++){const G=P[U],X=G.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const J=X.getFrameExtents();if(r.multiply(J),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,X.mapSize.y=s.y)),X.map===null||k===!0||H===!0){const te=this.type!==En?{minFilter:sn,magFilter:sn}:{};X.map!==null&&X.map.dispose(),X.map=new Ln(r.x,r.y,te),X.map.texture.name=G.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const W=X.getViewportCount();for(let te=0;te<W;te++){const ce=X.getViewport(te);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),N.viewport(a),X.updateMatrices(G,te),i=X.getFrustum(),M(C,L,X.camera,G,this.type)}X.isPointLightShadow!==!0&&this.type===En&&x(X,L),X.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(w,_,T)};function x(P,C){const L=e.update(v);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ln(r.x,r.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(C,null,L,p,v,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(C,null,L,m,v,null)}function S(P,C,L,w){let _=null;const T=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)_=T;else if(_=L.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const N=_.uuid,k=C.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let U=H[k];U===void 0&&(U=_.clone(),H[k]=U,C.addEventListener("dispose",R)),_=U}if(_.visible=C.visible,_.wireframe=C.wireframe,w===En?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:h[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=n.properties.get(_);N.light=L}return _}function M(P,C,L,w,_){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===En)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const k=e.update(P),H=P.material;if(Array.isArray(H)){const U=k.groups;for(let I=0,G=U.length;I<G;I++){const X=U[I],J=H[X.materialIndex];if(J&&J.visible){const W=S(P,J,w,_);P.onBeforeShadow(n,P,C,L,k,W,X),n.renderBufferDirect(L,null,k,W,P,X),P.onAfterShadow(n,P,C,L,k,W,X)}}}else if(H.visible){const U=S(P,H,w,_);P.onBeforeShadow(n,P,C,L,k,U,null),n.renderBufferDirect(L,null,k,U,P,null),P.onAfterShadow(n,P,C,L,k,U,null)}}const N=P.children;for(let k=0,H=N.length;k<H;k++)M(N[k],C,L,w,_)}function R(P){P.target.removeEventListener("dispose",R);for(const L in c){const w=c[L],_=P.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const n_={[Oa]:za,[Ba]:Ga,[Ha]:Wa,[Zi]:Va,[za]:Oa,[Ga]:Ba,[Wa]:Ha,[Va]:Zi};function i_(n,e){function t(){let F=!1;const de=new mt;let ve=null;const Ce=new mt(0,0,0,0);return{setMask:function(ue){ve!==ue&&!F&&(n.colorMask(ue,ue,ue,ue),ve=ue)},setLocked:function(ue){F=ue},setClear:function(ue,ae,Ie,Ye,ut){ut===!0&&(ue*=Ye,ae*=Ye,Ie*=Ye),de.set(ue,ae,Ie,Ye),Ce.equals(de)===!1&&(n.clearColor(ue,ae,Ie,Ye),Ce.copy(de))},reset:function(){F=!1,ve=null,Ce.set(-1,0,0,0)}}}function i(){let F=!1,de=!1,ve=null,Ce=null,ue=null;return{setReversed:function(ae){if(de!==ae){const Ie=e.get("EXT_clip_control");ae?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),de=ae;const Ye=ue;ue=null,this.setClear(Ye)}},getReversed:function(){return de},setTest:function(ae){ae?ne(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(ae){ve!==ae&&!F&&(n.depthMask(ae),ve=ae)},setFunc:function(ae){if(de&&(ae=n_[ae]),Ce!==ae){switch(ae){case Oa:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case Ba:n.depthFunc(n.LESS);break;case Zi:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ga:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ae}},setLocked:function(ae){F=ae},setClear:function(ae){ue!==ae&&(de&&(ae=1-ae),n.clearDepth(ae),ue=ae)},reset:function(){F=!1,ve=null,Ce=null,ue=null,de=!1}}}function r(){let F=!1,de=null,ve=null,Ce=null,ue=null,ae=null,Ie=null,Ye=null,ut=null;return{setTest:function(st){F||(st?ne(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(st){de!==st&&!F&&(n.stencilMask(st),de=st)},setFunc:function(st,vn,an){(ve!==st||Ce!==vn||ue!==an)&&(n.stencilFunc(st,vn,an),ve=st,Ce=vn,ue=an)},setOp:function(st,vn,an){(ae!==st||Ie!==vn||Ye!==an)&&(n.stencilOp(st,vn,an),ae=st,Ie=vn,Ye=an)},setLocked:function(st){F=st},setClear:function(st){ut!==st&&(n.clearStencil(st),ut=st)},reset:function(){F=!1,de=null,ve=null,Ce=null,ue=null,ae=null,Ie=null,Ye=null,ut=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,m=[],g=null,v=!1,d=null,f=null,x=null,S=null,M=null,R=null,P=null,C=new lt(0,0,0),L=0,w=!1,_=null,T=null,N=null,k=null,H=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,G=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),I=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),I=G>=2);let J=null,W={};const te=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),Z=new mt().fromArray(te),ke=new mt().fromArray(ce);function Ue(F,de,ve,Ce){const ue=new Uint8Array(4),ae=n.createTexture();n.bindTexture(F,ae),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ve;Ie++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(de+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return ae}const $={};$[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(Zi),oe(!1),ee(zl),ne(n.CULL_FACE),Me($n);function ne(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function ge(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function be(F,de){return h[F]!==de?(n.bindFramebuffer(F,de),h[F]=de,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=de),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=de),!0):!1}function ye(F,de){let ve=m,Ce=!1;if(F){ve=p.get(de),ve===void 0&&(ve=[],p.set(de,ve));const ue=F.textures;if(ve.length!==ue.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ie=ue.length;ae<Ie;ae++)ve[ae]=n.COLOR_ATTACHMENT0+ae;ve.length=ue.length,Ce=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ve)}function ie(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const Be={[hi]:n.FUNC_ADD,[Yh]:n.FUNC_SUBTRACT,[$h]:n.FUNC_REVERSE_SUBTRACT};Be[jh]=n.MIN,Be[Kh]=n.MAX;const b={[Zh]:n.ZERO,[Qh]:n.ONE,[Jh]:n.SRC_COLOR,[Fa]:n.SRC_ALPHA,[sd]:n.SRC_ALPHA_SATURATE,[id]:n.DST_COLOR,[td]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[ka]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[nd]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[od]:n.ONE_MINUS_CONSTANT_COLOR,[ld]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(F,de,ve,Ce,ue,ae,Ie,Ye,ut,st){if(F===$n){v===!0&&(ge(n.BLEND),v=!1);return}if(v===!1&&(ne(n.BLEND),v=!0),F!==qh){if(F!==d||st!==w){if((f!==hi||M!==hi)&&(n.blendEquation(n.FUNC_ADD),f=hi,M=hi),st)switch(F){case Yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Na:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,S=null,R=null,P=null,C.set(0,0,0),L=0,d=F,w=st}return}ue=ue||de,ae=ae||ve,Ie=Ie||Ce,(de!==f||ue!==M)&&(n.blendEquationSeparate(Be[de],Be[ue]),f=de,M=ue),(ve!==x||Ce!==S||ae!==R||Ie!==P)&&(n.blendFuncSeparate(b[ve],b[Ce],b[ae],b[Ie]),x=ve,S=Ce,R=ae,P=Ie),(Ye.equals(C)===!1||ut!==L)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ut),C.copy(Ye),L=ut),d=F,w=!1}function le(F,de){F.side===Nt?ge(n.CULL_FACE):ne(n.CULL_FACE);let ve=F.side===Ot;de&&(ve=!ve),oe(ve),F.blending===Yi&&F.transparent===!1?Me($n):Me(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ce=F.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),V(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(F){_!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),_=F)}function ee(F){F!==Gh?(ne(n.CULL_FACE),F!==T&&(F===zl?n.cullFace(n.BACK):F===Wh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),T=F}function Ne(F){F!==N&&(I&&n.lineWidth(F),N=F)}function V(F,de,ve){F?(ne(n.POLYGON_OFFSET_FILL),(k!==de||H!==ve)&&(n.polygonOffset(de,ve),k=de,H=ve)):ge(n.POLYGON_OFFSET_FILL)}function Se(F){F?ne(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function De(F){F===void 0&&(F=n.TEXTURE0+U-1),J!==F&&(n.activeTexture(F),J=F)}function je(F,de,ve){ve===void 0&&(J===null?ve=n.TEXTURE0+U-1:ve=J);let Ce=W[ve];Ce===void 0&&(Ce={type:void 0,texture:void 0},W[ve]=Ce),(Ce.type!==F||Ce.texture!==de)&&(J!==ve&&(n.activeTexture(ve),J=ve),n.bindTexture(F,de||$[F]),Ce.type=F,Ce.texture=de)}function A(){const F=W[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(F){Z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function Fe(F){ke.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ke.copy(F))}function xe(F,de){let ve=c.get(de);ve===void 0&&(ve=new WeakMap,c.set(de,ve));let Ce=ve.get(F);Ce===void 0&&(Ce=n.getUniformBlockIndex(de,F.name),ve.set(F,Ce))}function me(F,de){const Ce=c.get(de).get(F);l.get(de)!==Ce&&(n.uniformBlockBinding(de,Ce,F.__bindingPointIndex),l.set(de,Ce))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},J=null,W={},h={},p=new WeakMap,m=[],g=null,v=!1,d=null,f=null,x=null,S=null,M=null,R=null,P=null,C=new lt(0,0,0),L=0,w=!1,_=null,T=null,N=null,k=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:ge,bindFramebuffer:be,drawBuffers:ye,useProgram:ie,setBlending:Me,setMaterial:le,setFlipSided:oe,setCullFace:ee,setLineWidth:Ne,setPolygonOffset:V,setScissorTest:Se,activeTexture:De,bindTexture:je,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:B,texImage2D:Pe,texImage3D:re,updateUBOMapping:xe,uniformBlockBinding:me,texStorage2D:he,texStorage3D:Re,texSubImage2D:K,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:_e,scissor:pe,viewport:Fe,reset:ze}}function r_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,u=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):Ar("canvas")}function v(A,y,B){let K=1;const se=je(A);if((se.width>B||se.height>B)&&(K=B/Math.max(se.width,se.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(K*se.width),_e=Math.floor(K*se.height);h===void 0&&(h=g(Q,_e));const he=y?g(Q,_e):h;return he.width=Q,he.height=_e,he.getContext("2d").drawImage(A,0,0,Q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+_e+")."),he}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function d(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,y,B,K,se=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=y;if(y===n.RED&&(B===n.FLOAT&&(Q=n.R32F),B===n.HALF_FLOAT&&(Q=n.R16F),B===n.UNSIGNED_BYTE&&(Q=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.R8UI),B===n.UNSIGNED_SHORT&&(Q=n.R16UI),B===n.UNSIGNED_INT&&(Q=n.R32UI),B===n.BYTE&&(Q=n.R8I),B===n.SHORT&&(Q=n.R16I),B===n.INT&&(Q=n.R32I)),y===n.RG&&(B===n.FLOAT&&(Q=n.RG32F),B===n.HALF_FLOAT&&(Q=n.RG16F),B===n.UNSIGNED_BYTE&&(Q=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.RG8UI),B===n.UNSIGNED_SHORT&&(Q=n.RG16UI),B===n.UNSIGNED_INT&&(Q=n.RG32UI),B===n.BYTE&&(Q=n.RG8I),B===n.SHORT&&(Q=n.RG16I),B===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),B===n.UNSIGNED_INT&&(Q=n.RGB32UI),B===n.BYTE&&(Q=n.RGB8I),B===n.SHORT&&(Q=n.RGB16I),B===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),B===n.UNSIGNED_INT&&(Q=n.RGBA32UI),B===n.BYTE&&(Q=n.RGBA8I),B===n.SHORT&&(Q=n.RGBA16I),B===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){const _e=se?Ms:it.getTransfer(K);B===n.FLOAT&&(Q=n.RGBA32F),B===n.HALF_FLOAT&&(Q=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Q=_e===ot?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(A,y){let B;return A?y===null||y===Si||y===br?B=n.DEPTH24_STENCIL8:y===Rn?B=n.DEPTH32F_STENCIL8:y===Sr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Si||y===br?B=n.DEPTH_COMPONENT24:y===Rn?B=n.DEPTH_COMPONENT32F:y===Sr&&(B=n.DEPTH_COMPONENT16),B}function R(A,y){return d(A)===!0||A.isFramebufferTexture&&A.minFilter!==sn&&A.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){const y=A.target;y.removeEventListener("dispose",P),L(y),y.isVideoTexture&&u.delete(y)}function C(A){const y=A.target;y.removeEventListener("dispose",C),_(y)}function L(A){const y=i.get(A);if(y.__webglInit===void 0)return;const B=A.source,K=p.get(B);if(K){const se=K[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(A),Object.keys(K).length===0&&p.delete(B)}i.remove(A)}function w(A){const y=i.get(A);n.deleteTexture(y.__webglTexture);const B=A.source,K=p.get(B);delete K[y.__cacheKey],a.memory.textures--}function _(A){const y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let se=0;se<y.__webglFramebuffer[K].length;se++)n.deleteFramebuffer(y.__webglFramebuffer[K][se]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const B=A.textures;for(let K=0,se=B.length;K<se;K++){const Q=i.get(B[K]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(B[K])}i.remove(A)}let T=0;function N(){T=0}function k(){const A=T;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),T+=1,A}function H(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function U(A,y){const B=i.get(A);if(A.isVideoTexture&&Se(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,A,y);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function I(A,y){const B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){$(B,A,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function G(A,y){const B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){$(B,A,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function X(A,y){const B=i.get(A);if(A.version>0&&B.__version!==A.version){ne(B,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}const J={[Ya]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[$a]:n.MIRRORED_REPEAT},W={[sn]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[Br]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Gs]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},te={[Ed]:n.NEVER,[Pd]:n.ALWAYS,[wd]:n.LESS,[Du]:n.LEQUAL,[Td]:n.EQUAL,[Cd]:n.GEQUAL,[Ad]:n.GREATER,[Rd]:n.NOTEQUAL};function ce(A,y){if(y.type===Rn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===Gs||y.magFilter===Br||y.magFilter===qn||y.minFilter===cn||y.minFilter===Gs||y.minFilter===Br||y.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,J[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,J[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,J[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,W[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,W[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==Br&&y.minFilter!==qn||y.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Z(A,y){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",P));const K=y.source;let se=p.get(K);se===void 0&&(se={},p.set(K,se));const Q=H(y);if(Q!==A.__cacheKey){se[Q]===void 0&&(se[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),se[Q].usedTimes++;const _e=se[A.__cacheKey];_e!==void 0&&(se[A.__cacheKey].usedTimes--,_e.usedTimes===0&&w(y)),A.__cacheKey=Q,A.__webglTexture=se[Q].texture}return B}function ke(A,y,B){return Math.floor(Math.floor(A/B)/y)}function Ue(A,y,B,K){const Q=A.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,K,y.data);else{Q.sort((re,pe)=>re.start-pe.start);let _e=0;for(let re=1;re<Q.length;re++){const pe=Q[_e],Fe=Q[re],xe=pe.start+pe.count,me=ke(Fe.start,y.width,4),ze=ke(pe.start,y.width,4);Fe.start<=xe+1&&me===ze&&ke(Fe.start+Fe.count-1,y.width,4)===me?pe.count=Math.max(pe.count,Fe.start+Fe.count-pe.start):(++_e,Q[_e]=Fe)}Q.length=_e+1;const he=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let re=0,pe=Q.length;re<pe;re++){const Fe=Q[re],xe=Math.floor(Fe.start/4),me=Math.ceil(Fe.count/4),ze=xe%y.width,F=Math.floor(xe/y.width),de=me,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,ze,F,de,ve,B,K,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function $(A,y,B){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);const se=Z(A,y),Q=y.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+B);const _e=i.get(Q);if(Q.version!==_e.__version||se===!0){t.activeTexture(n.TEXTURE0+B);const he=it.getPrimaries(it.workingColorSpace),Re=y.colorSpace===Gn?null:it.getPrimaries(y.colorSpace),Pe=y.colorSpace===Gn||he===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let re=v(y.image,!1,r.maxTextureSize);re=De(y,re);const pe=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type);let xe=S(y.internalFormat,pe,Fe,y.colorSpace,y.isVideoTexture);ce(K,y);let me;const ze=y.mipmaps,F=y.isVideoTexture!==!0,de=_e.__version===void 0||se===!0,ve=Q.dataReady,Ce=R(y,re);if(y.isDepthTexture)xe=M(y.format===wr,y.type),de&&(F?t.texStorage2D(n.TEXTURE_2D,1,xe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,xe,re.width,re.height,0,pe,Fe,null));else if(y.isDataTexture)if(ze.length>0){F&&de&&t.texStorage2D(n.TEXTURE_2D,Ce,xe,ze[0].width,ze[0].height);for(let ue=0,ae=ze.length;ue<ae;ue++)me=ze[ue],F?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,me.width,me.height,pe,Fe,me.data):t.texImage2D(n.TEXTURE_2D,ue,xe,me.width,me.height,0,pe,Fe,me.data);y.generateMipmaps=!1}else F?(de&&t.texStorage2D(n.TEXTURE_2D,Ce,xe,re.width,re.height),ve&&Ue(y,re,pe,Fe)):t.texImage2D(n.TEXTURE_2D,0,xe,re.width,re.height,0,pe,Fe,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){F&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,xe,ze[0].width,ze[0].height,re.depth);for(let ue=0,ae=ze.length;ue<ae;ue++)if(me=ze[ue],y.format!==rn)if(pe!==null)if(F){if(ve)if(y.layerUpdates.size>0){const Ie=cc(me.width,me.height,y.format,y.type);for(const Ye of y.layerUpdates){const ut=me.data.subarray(Ye*Ie/me.data.BYTES_PER_ELEMENT,(Ye+1)*Ie/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ye,me.width,me.height,1,pe,ut)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,me.width,me.height,re.depth,pe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,xe,me.width,me.height,re.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,me.width,me.height,re.depth,pe,Fe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,xe,me.width,me.height,re.depth,0,pe,Fe,me.data)}else{F&&de&&t.texStorage2D(n.TEXTURE_2D,Ce,xe,ze[0].width,ze[0].height);for(let ue=0,ae=ze.length;ue<ae;ue++)me=ze[ue],y.format!==rn?pe!==null?F?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,xe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,me.width,me.height,pe,Fe,me.data):t.texImage2D(n.TEXTURE_2D,ue,xe,me.width,me.height,0,pe,Fe,me.data)}else if(y.isDataArrayTexture)if(F){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,xe,re.width,re.height,re.depth),ve)if(y.layerUpdates.size>0){const ue=cc(re.width,re.height,y.format,y.type);for(const ae of y.layerUpdates){const Ie=re.data.subarray(ae*ue/re.data.BYTES_PER_ELEMENT,(ae+1)*ue/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,re.width,re.height,1,pe,Fe,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,Fe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,re.width,re.height,re.depth,0,pe,Fe,re.data);else if(y.isData3DTexture)F?(de&&t.texStorage3D(n.TEXTURE_3D,Ce,xe,re.width,re.height,re.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,Fe,re.data)):t.texImage3D(n.TEXTURE_3D,0,xe,re.width,re.height,re.depth,0,pe,Fe,re.data);else if(y.isFramebufferTexture){if(de)if(F)t.texStorage2D(n.TEXTURE_2D,Ce,xe,re.width,re.height);else{let ue=re.width,ae=re.height;for(let Ie=0;Ie<Ce;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,xe,ue,ae,0,pe,Fe,null),ue>>=1,ae>>=1}}else if(ze.length>0){if(F&&de){const ue=je(ze[0]);t.texStorage2D(n.TEXTURE_2D,Ce,xe,ue.width,ue.height)}for(let ue=0,ae=ze.length;ue<ae;ue++)me=ze[ue],F?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,pe,Fe,me):t.texImage2D(n.TEXTURE_2D,ue,xe,pe,Fe,me);y.generateMipmaps=!1}else if(F){if(de){const ue=je(re);t.texStorage2D(n.TEXTURE_2D,Ce,xe,ue.width,ue.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Fe,re)}else t.texImage2D(n.TEXTURE_2D,0,xe,pe,Fe,re);d(y)&&f(K),_e.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ne(A,y,B){if(y.image.length!==6)return;const K=Z(A,y),se=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);const Q=i.get(se);if(se.version!==Q.__version||K===!0){t.activeTexture(n.TEXTURE0+B);const _e=it.getPrimaries(it.workingColorSpace),he=y.colorSpace===Gn?null:it.getPrimaries(y.colorSpace),Re=y.colorSpace===Gn||_e===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let ae=0;ae<6;ae++)!Pe&&!re?pe[ae]=v(y.image[ae],!0,r.maxCubemapSize):pe[ae]=re?y.image[ae].image:y.image[ae],pe[ae]=De(y,pe[ae]);const Fe=pe[0],xe=s.convert(y.format,y.colorSpace),me=s.convert(y.type),ze=S(y.internalFormat,xe,me,y.colorSpace),F=y.isVideoTexture!==!0,de=Q.__version===void 0||K===!0,ve=se.dataReady;let Ce=R(y,Fe);ce(n.TEXTURE_CUBE_MAP,y);let ue;if(Pe){F&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ze,Fe.width,Fe.height);for(let ae=0;ae<6;ae++){ue=pe[ae].mipmaps;for(let Ie=0;Ie<ue.length;Ie++){const Ye=ue[Ie];y.format!==rn?xe!==null?F?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,Ye.width,Ye.height,xe,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,ze,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,Ye.width,Ye.height,xe,me,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,ze,Ye.width,Ye.height,0,xe,me,Ye.data)}}}else{if(ue=y.mipmaps,F&&de){ue.length>0&&Ce++;const ae=je(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ze,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(re){F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,pe[ae].width,pe[ae].height,xe,me,pe[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ze,pe[ae].width,pe[ae].height,0,xe,me,pe[ae].data);for(let Ie=0;Ie<ue.length;Ie++){const ut=ue[Ie].image[ae].image;F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,ut.width,ut.height,xe,me,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,ze,ut.width,ut.height,0,xe,me,ut.data)}}else{F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,xe,me,pe[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ze,xe,me,pe[ae]);for(let Ie=0;Ie<ue.length;Ie++){const Ye=ue[Ie];F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,xe,me,Ye.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,ze,xe,me,Ye.image[ae])}}}d(y)&&f(n.TEXTURE_CUBE_MAP),Q.__version=se.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ge(A,y,B,K,se,Q){const _e=s.convert(B.format,B.colorSpace),he=s.convert(B.type),Re=S(B.internalFormat,_e,he,B.colorSpace),Pe=i.get(y),re=i.get(B);if(re.__renderTarget=y,!Pe.__hasExternalTextures){const pe=Math.max(1,y.width>>Q),Fe=Math.max(1,y.height>>Q);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Re,pe,Fe,y.depth,0,_e,he,null):t.texImage2D(se,Q,Re,pe,Fe,0,_e,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),V(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,se,re.__webglTexture,0,Ne(y)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,se,re.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(A,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){const K=y.depthTexture,se=K&&K.isDepthTexture?K.type:null,Q=M(y.stencilBuffer,se),_e=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=Ne(y);V(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Q,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,A)}else{const K=y.textures;for(let se=0;se<K.length;se++){const Q=K[se],_e=s.convert(Q.format,Q.colorSpace),he=s.convert(Q.type),Re=S(Q.internalFormat,_e,he,Q.colorSpace),Pe=Ne(y);B&&V(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Re,y.width,y.height):V(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Re,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Re,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),U(y.depthTexture,0);const se=K.__webglTexture,Q=Ne(y);if(y.depthTexture.format===Er)V(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(y.depthTexture.format===wr)V(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ie(A){const y=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",se)};K.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=K}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?ye(y.__webglFramebuffer[0],A):ye(y.__webglFramebuffer,A)}else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),be(y.__webglDepthbuffer[K],A,!1);else{const se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),be(y.__webglDepthbuffer,A,!1);else{const se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(A,y,B){const K=i.get(A);y!==void 0&&ge(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ie(A)}function b(A){const y=A.texture,B=i.get(A),K=i.get(y);A.addEventListener("dispose",C);const se=A.textures,Q=A.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,a.memory.textures++),Q){B.__webglFramebuffer=[];for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[he]=[];for(let Re=0;Re<y.mipmaps.length;Re++)B.__webglFramebuffer[he][Re]=n.createFramebuffer()}else B.__webglFramebuffer[he]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let he=0;he<y.mipmaps.length;he++)B.__webglFramebuffer[he]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(_e)for(let he=0,Re=se.length;he<Re;he++){const Pe=i.get(se[he]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&V(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let he=0;he<se.length;he++){const Re=se[he];B.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[he]);const Pe=s.convert(Re.format,Re.colorSpace),re=s.convert(Re.type),pe=S(Re.internalFormat,Pe,re,Re.colorSpace,A.isXRRenderTarget===!0),Fe=Ne(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,pe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,B.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),be(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ce(n.TEXTURE_CUBE_MAP,y);for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)ge(B.__webglFramebuffer[he][Re],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re);else ge(B.__webglFramebuffer[he],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);d(y)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let he=0,Re=se.length;he<Re;he++){const Pe=se[he],re=i.get(Pe);let pe=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),ce(pe,Pe),ge(B.__webglFramebuffer,A,Pe,n.COLOR_ATTACHMENT0+he,pe,0),d(Pe)&&f(pe)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),ce(he,y),y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)ge(B.__webglFramebuffer[Re],A,y,n.COLOR_ATTACHMENT0,he,Re);else ge(B.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,he,0);d(y)&&f(he),t.unbindTexture()}A.depthBuffer&&ie(A)}function Me(A){const y=A.textures;for(let B=0,K=y.length;B<K;B++){const se=y[B];if(d(se)){const Q=x(A),_e=i.get(se).__webglTexture;t.bindTexture(Q,_e),f(Q),t.unbindTexture()}}}const le=[],oe=[];function ee(A){if(A.samples>0){if(V(A)===!1){const y=A.textures,B=A.width,K=A.height;let se=n.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(A),he=y.length>1;if(he)for(let Pe=0;Pe<y.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const Re=A.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Pe=0;Pe<y.length;Pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Pe]);const re=i.get(y[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,se,n.NEAREST),l===!0&&(le.length=0,oe.length=0,le.push(n.COLOR_ATTACHMENT0+Pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(le.push(Q),oe.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Pe=0;Pe<y.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Pe]);const re=i.get(y[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ne(A){return Math.min(r.maxSamples,A.samples)}function V(A){const y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Se(A){const y=a.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function De(A,y){const B=A.colorSpace,K=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==er&&B!==Gn&&(it.getTransfer(B)===ot?(K!==rn||se!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function je(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=X,this.rebindTextures=Be,this.setupRenderTarget=b,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=V}function s_(n,e){function t(i,r=Gn){let s;const a=it.getTransfer(r);if(i===Pn)return n.UNSIGNED_BYTE;if(i===jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wu)return n.BYTE;if(i===Tu)return n.SHORT;if(i===Sr)return n.UNSIGNED_SHORT;if(i===$o)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Ur)return n.HALF_FLOAT;if(i===Cu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===rn)return n.RGBA;if(i===Er)return n.DEPTH_COMPONENT;if(i===wr)return n.DEPTH_STENCIL;if(i===Zo)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===Lu)return n.RG;if(i===Jo)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===hs||i===ds||i===ps||i===ms)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ps)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ms)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ja||i===Ka||i===Za||i===Qa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===eo||i===to)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ja||i===eo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===to)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===no||i===io||i===ro||i===so||i===ao||i===oo||i===lo||i===co||i===uo||i===fo||i===ho||i===po||i===mo||i===go)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===no)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===io)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ro)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===so)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ao)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===co)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===po)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===go)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vo||i===_o||i===xo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===vo)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_o)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yo||i===Mo||i===So||i===bo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===yo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`;class l_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new qu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Lt({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c_ extends ar{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",d=new l_,f={},x=t.getContextAttributes();let S=null,M=null;const R=[],P=[],C=new tt;let L=null;const w=new Jt;w.viewport=new mt;const _=new Jt;_.viewport=new mt;const T=[w,_],N=new Pp;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=R[$];return ne===void 0&&(ne=new ua,R[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=R[$];return ne===void 0&&(ne=new ua,R[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=R[$];return ne===void 0&&(ne=new ua,R[$]=ne),ne.getHandSpace()};function U($){const ne=P.indexOf($.inputSource);if(ne===-1)return;const ge=R[ne];ge!==void 0&&(ge.update($.inputSource,$.frame,c||a),ge.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",G);for(let $=0;$<R.length;$++){const ne=P[$];ne!==null&&(P[$]=null,R[$].disconnect(ne))}k=null,H=null,d.reset();for(const $ in f)delete f[$];e.setRenderTarget(S),m=null,p=null,h=null,r=null,M=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",I),r.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,be=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=x.stencil?wr:Er,be=x.stencil?br:Si);const ie={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(ie),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Ln(p.textureWidth,p.textureHeight,{format:rn,type:Pn,depthTexture:new Xu(p.textureWidth,p.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ln(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G($){for(let ne=0;ne<$.removed.length;ne++){const ge=$.removed[ne],be=P.indexOf(ge);be>=0&&(P[be]=null,R[be].disconnect(ge))}for(let ne=0;ne<$.added.length;ne++){const ge=$.added[ne];let be=P.indexOf(ge);if(be===-1){for(let ie=0;ie<R.length;ie++)if(ie>=P.length){P.push(ge),be=ie;break}else if(P[ie]===null){P[ie]=ge,be=ie;break}if(be===-1)break}const ye=R[be];ye&&ye.connect(ge)}}const X=new q,J=new q;function W($,ne,ge){X.setFromMatrixPosition(ne.matrixWorld),J.setFromMatrixPosition(ge.matrixWorld);const be=X.distanceTo(J),ye=ne.projectionMatrix.elements,ie=ge.projectionMatrix.elements,Be=ye[14]/(ye[10]-1),b=ye[14]/(ye[10]+1),Me=(ye[9]+1)/ye[5],le=(ye[9]-1)/ye[5],oe=(ye[8]-1)/ye[0],ee=(ie[8]+1)/ie[0],Ne=Be*oe,V=Be*ee,Se=be/(-oe+ee),De=Se*-oe;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(De),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ye[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const je=Be+Se,A=b+Se,y=Ne-De,B=V+(be-De),K=Me*b/A*je,se=le*b/A*je;$.projectionMatrix.makePerspective(y,B,K,se,je,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function te($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ne=$.near,ge=$.far;d.texture!==null&&(d.depthNear>0&&(ne=d.depthNear),d.depthFar>0&&(ge=d.depthFar)),N.near=_.near=w.near=ne,N.far=_.far=w.far=ge,(k!==N.near||H!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),N.layers.mask=$.layers.mask|6,w.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;const be=$.parent,ye=N.cameras;te(N,be);for(let ie=0;ie<ye.length;ie++)te(ye[ie],be);ye.length===2?W(N,w,_):N.projectionMatrix.copy(w.projectionMatrix),ce($,N,be)};function ce($,ne,ge){ge===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Tr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function($){return f[$]};let Z=null;function ke($,ne){if(u=ne.getViewerPose(c||a),g=ne,u!==null){const ge=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let be=!1;ge.length!==N.cameras.length&&(N.cameras.length=0,be=!0);for(let b=0;b<ge.length;b++){const Me=ge[b];let le=null;if(m!==null)le=m.getViewport(Me);else{const ee=h.getViewSubImage(p,Me);le=ee.viewport,b===0&&(e.setRenderTargetTextures(M,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(M))}let oe=T[b];oe===void 0&&(oe=new Jt,oe.layers.enable(b),oe.viewport=new mt,T[b]=oe),oe.matrix.fromArray(Me.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Me.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(le.x,le.y,le.width,le.height),b===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),be===!0&&N.cameras.push(oe)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const b=h.getDepthInformation(ge[0]);b&&b.isValid&&b.texture&&d.init(b,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let b=0;b<ge.length;b++){const Me=ge[b].camera;if(Me){let le=f[Me];le||(le=new qu,f[Me]=le);const oe=h.getCameraImage(Me);le.sourceTexture=oe}}}}for(let ge=0;ge<R.length;ge++){const be=P[ge],ye=R[ge];be!==null&&ye!==void 0&&ye.update(be,ne,c||a)}Z&&Z($,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Ue=new Yu;Ue.setAnimationLoop(ke),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}}const oi=new Dn,u_=new vt;function f_(n,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,Bu(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function r(d,f,x,S,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(d,f):f.isMeshToonMaterial?(s(d,f),h(d,f)):f.isMeshPhongMaterial?(s(d,f),u(d,f)):f.isMeshStandardMaterial?(s(d,f),p(d,f),f.isMeshPhysicalMaterial&&m(d,f,M)):f.isMeshMatcapMaterial?(s(d,f),g(d,f)):f.isMeshDepthMaterial?s(d,f):f.isMeshDistanceMaterial?(s(d,f),v(d,f)):f.isMeshNormalMaterial?s(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?l(d,f,x,S):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Ot&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Ot&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const x=e.get(f),S=x.envMap,M=x.envMapRotation;S&&(d.envMap.value=S,oi.copy(M),oi.x*=-1,oi.y*=-1,oi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),d.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(oi)),d.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,x,S){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*x,d.scale.value=S*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,x){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){const x=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function h_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const M=S.program;i.uniformBlockBinding(x,M)}function c(x,S){let M=r[x.id];M===void 0&&(g(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",d));const R=S.program;i.updateUBOMapping(x,R);const P=e.render.frame;s[x.id]!==P&&(p(x),s[x.id]=P)}function u(x){const S=h();x.__bindingPointIndex=S;const M=n.createBuffer(),R=x.__size,P=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const S=r[x.id],M=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let P=0,C=M.length;P<C;P++){const L=Array.isArray(M[P])?M[P]:[M[P]];for(let w=0,_=L.length;w<_;w++){const T=L[w];if(m(T,P,w,R)===!0){const N=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let H=0;for(let U=0;U<k.length;U++){const I=k[U],G=v(I);typeof I=="number"||typeof I=="boolean"?(T.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,N+H,T.__data)):I.isMatrix3?(T.__data[0]=I.elements[0],T.__data[1]=I.elements[1],T.__data[2]=I.elements[2],T.__data[3]=0,T.__data[4]=I.elements[3],T.__data[5]=I.elements[4],T.__data[6]=I.elements[5],T.__data[7]=0,T.__data[8]=I.elements[6],T.__data[9]=I.elements[7],T.__data[10]=I.elements[8],T.__data[11]=0):(I.toArray(T.__data,H),H+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,S,M,R){const P=x.value,C=S+"_"+M;if(R[C]===void 0)return typeof P=="number"||typeof P=="boolean"?R[C]=P:R[C]=P.clone(),!0;{const L=R[C];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return R[C]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function g(x){const S=x.uniforms;let M=0;const R=16;for(let C=0,L=S.length;C<L;C++){const w=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,T=w.length;_<T;_++){const N=w[_],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,U=k.length;H<U;H++){const I=k[H],G=v(I),X=M%R,J=X%G.boundary,W=X+J;M+=J,W!==0&&R-W<G.storage&&(M+=R-W),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=G.storage}}}const P=M%R;return P>0&&(M+=R-P),x.__size=M,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function d(x){const S=x.target;S.removeEventListener("dispose",d);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class al{constructor(e={}){const{canvas:t=Yd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let d=null,f=null;const x=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let R=!1;this._outputColorSpace=Yt;let P=0,C=0,L=null,w=-1,_=null;const T=new mt,N=new mt;let k=null;const H=new lt(0);let U=0,I=t.width,G=t.height,X=1,J=null,W=null;const te=new mt(0,0,I,G),ce=new mt(0,0,I,G);let Z=!1;const ke=new Wu;let Ue=!1,$=!1;const ne=new vt,ge=new q,be=new mt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function Be(){return L===null?X:1}let b=i;function Me(E,O){return t.getContext(E,O)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ue,!1),b===null){const O="webgl2";if(b=Me(O,E),b===null)throw Me(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let le,oe,ee,Ne,V,Se,De,je,A,y,B,K,se,Q,_e,he,Re,Pe,re,pe,Fe,xe,me,ze;function F(){le=new b0(b),le.init(),xe=new s_(b,le),oe=new g0(b,le,e,xe),ee=new i_(b,le),oe.reversedDepthBuffer&&p&&ee.buffers.depth.setReversed(!0),Ne=new T0(b),V=new Wv,Se=new r_(b,le,ee,V,oe,xe,Ne),De=new _0(M),je=new S0(M),A=new Dp(b),me=new p0(b,A),y=new E0(b,A,Ne,me),B=new R0(b,y,A,Ne),re=new A0(b,oe,Se),he=new v0(V),K=new Gv(M,De,je,le,oe,me,he),se=new f_(M,V),Q=new qv,_e=new Qv(le),Pe=new d0(M,De,je,ee,B,m,l),Re=new t_(M,B,oe),ze=new h_(b,Ne,oe,ee),pe=new m0(b,le,Ne),Fe=new w0(b,le,Ne),Ne.programs=K.programs,M.capabilities=oe,M.extensions=le,M.properties=V,M.renderLists=Q,M.shadowMap=Re,M.state=ee,M.info=Ne}F();const de=new c_(M,b);this.xr=de,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(I,G,!1))},this.getSize=function(E){return E.set(I,G)},this.setSize=function(E,O,Y=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=E,G=O,t.width=Math.floor(E*X),t.height=Math.floor(O*X),Y===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(I*X,G*X).floor()},this.setDrawingBufferSize=function(E,O,Y){I=E,G=O,X=Y,t.width=Math.floor(E*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,O,Y,j){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,O,Y,j),ee.viewport(T.copy(te).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,O,Y,j){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,O,Y,j),ee.scissor(N.copy(ce).multiplyScalar(X).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(E){ee.setScissorTest(Z=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){W=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Y=!0){let j=0;if(E){let z=!1;if(L!==null){const fe=L.texture.format;z=fe===el||fe===Jo||fe===Qo}if(z){const fe=L.texture.type,we=fe===Pn||fe===Si||fe===Sr||fe===br||fe===jo||fe===Ko,Le=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Ge=Le.r,We=Le.g,He=Le.b;we?(g[0]=Ge,g[1]=We,g[2]=He,g[3]=Ae,b.clearBufferuiv(b.COLOR,0,g)):(v[0]=Ge,v[1]=We,v[2]=He,v[3]=Ae,b.clearBufferiv(b.COLOR,0,v))}else j|=b.COLOR_BUFFER_BIT}O&&(j|=b.DEPTH_BUFFER_BIT),Y&&(j|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Pe.dispose(),Q.dispose(),_e.dispose(),V.dispose(),De.dispose(),je.dispose(),B.dispose(),me.dispose(),ze.dispose(),K.dispose(),de.dispose(),de.removeEventListener("sessionstart",an),de.removeEventListener("sessionend",Tl),ei.stop()};function ve(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=Ne.autoReset,O=Re.enabled,Y=Re.autoUpdate,j=Re.needsUpdate,z=Re.type;F(),Ne.autoReset=E,Re.enabled=O,Re.autoUpdate=Y,Re.needsUpdate=j,Re.type=z}function ue(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ae(E){const O=E.target;O.removeEventListener("dispose",ae),Ie(O)}function Ie(E){Ye(E),V.remove(E)}function Ye(E){const O=V.get(E).programs;O!==void 0&&(O.forEach(function(Y){K.releaseProgram(Y)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Y,j,z,fe){O===null&&(O=ye);const we=z.isMesh&&z.matrixWorld.determinant()<0,Le=Jf(E,O,Y,j,z);ee.setMaterial(j,we);let Ae=Y.index,Ge=1;if(j.wireframe===!0){if(Ae=y.getWireframeAttribute(Y),Ae===void 0)return;Ge=2}const We=Y.drawRange,He=Y.attributes.position;let Qe=We.start*Ge,at=(We.start+We.count)*Ge;fe!==null&&(Qe=Math.max(Qe,fe.start*Ge),at=Math.min(at,(fe.start+fe.count)*Ge)),Ae!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Ae.count)):He!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,He.count));const pt=at-Qe;if(pt<0||pt===1/0)return;me.setup(z,j,Le,Y,Ae);let ft,ct=pe;if(Ae!==null&&(ft=A.get(Ae),ct=Fe,ct.setIndex(ft)),z.isMesh)j.wireframe===!0?(ee.setLineWidth(j.wireframeLinewidth*Be()),ct.setMode(b.LINES)):ct.setMode(b.TRIANGLES);else if(z.isLine){let Ve=j.linewidth;Ve===void 0&&(Ve=1),ee.setLineWidth(Ve*Be()),z.isLineSegments?ct.setMode(b.LINES):z.isLineLoop?ct.setMode(b.LINE_LOOP):ct.setMode(b.LINE_STRIP)}else z.isPoints?ct.setMode(b.POINTS):z.isSprite&&ct.setMode(b.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))ct.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ve=z._multiDrawStarts,ht=z._multiDrawCounts,nt=z._multiDrawCount,zt=Ae?A.get(Ae).bytesPerElement:1,Ei=V.get(j).currentProgram.getUniforms();for(let Bt=0;Bt<nt;Bt++)Ei.setValue(b,"_gl_DrawID",Bt),ct.render(Ve[Bt]/zt,ht[Bt])}else if(z.isInstancedMesh)ct.renderInstances(Qe,pt,z.count);else if(Y.isInstancedBufferGeometry){const Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ht=Math.min(Y.instanceCount,Ve);ct.renderInstances(Qe,pt,ht)}else ct.render(Qe,pt)};function ut(E,O,Y){E.transparent===!0&&E.side===Nt&&E.forceSinglePass===!1?(E.side=Ot,E.needsUpdate=!0,zr(E,O,Y),E.side=Zn,E.needsUpdate=!0,zr(E,O,Y),E.side=Nt):zr(E,O,Y)}this.compile=function(E,O,Y=null){Y===null&&(Y=E),f=_e.get(Y),f.init(O),S.push(f),Y.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),E!==Y&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const j=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const fe=z.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){const Le=fe[we];ut(Le,Y,z),j.add(Le)}else ut(fe,Y,z),j.add(fe)}),f=S.pop(),j},this.compileAsync=function(E,O,Y=null){const j=this.compile(E,O,Y);return new Promise(z=>{function fe(){if(j.forEach(function(we){V.get(we).currentProgram.isReady()&&j.delete(we)}),j.size===0){z(E);return}setTimeout(fe,10)}le.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let st=null;function vn(E){st&&st(E)}function an(){ei.stop()}function Tl(){ei.start()}const ei=new Yu;ei.setAnimationLoop(vn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){st=E,de.setAnimationLoop(E),E===null?ei.stop():ei.start()},de.addEventListener("sessionstart",an),de.addEventListener("sessionend",Tl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,O,L),f=_e.get(E,S.length),f.init(O),S.push(f),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ke.setFromProjectionMatrix(ne,un,O.reversedDepth),$=this.localClippingEnabled,Ue=he.init(this.clippingPlanes,$),d=Q.get(E,x.length),d.init(),x.push(d),de.enabled===!0&&de.isPresenting===!0){const fe=M.xr.getDepthSensingMesh();fe!==null&&Bs(fe,O,-1/0,M.sortObjects)}Bs(E,O,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(J,W),ie=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ie&&Pe.addToRenderList(d,E),this.info.render.frame++,Ue===!0&&he.beginShadows();const Y=f.state.shadowsArray;Re.render(Y,E,O),Ue===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=d.opaque,z=d.transmissive;if(f.setupLights(),O.isArrayCamera){const fe=O.cameras;if(z.length>0)for(let we=0,Le=fe.length;we<Le;we++){const Ae=fe[we];Rl(j,z,E,Ae)}ie&&Pe.render(E);for(let we=0,Le=fe.length;we<Le;we++){const Ae=fe[we];Al(d,E,Ae,Ae.viewport)}}else z.length>0&&Rl(j,z,E,O),ie&&Pe.render(E),Al(d,E,O);L!==null&&C===0&&(Se.updateMultisampleRenderTarget(L),Se.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(M,E,O),me.resetDefaultState(),w=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],Ue===!0&&he.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function Bs(E,O,Y,j){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ke.intersectsSprite(E)){j&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);const we=B.update(E),Le=E.material;Le.visible&&d.push(E,we,Le,Y,be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ke.intersectsObject(E))){const we=B.update(E),Le=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),be.copy(we.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Le)){const Ae=we.groups;for(let Ge=0,We=Ae.length;Ge<We;Ge++){const He=Ae[Ge],Qe=Le[He.materialIndex];Qe&&Qe.visible&&d.push(E,we,Qe,Y,be.z,He)}}else Le.visible&&d.push(E,we,Le,Y,be.z,null)}}const fe=E.children;for(let we=0,Le=fe.length;we<Le;we++)Bs(fe[we],O,Y,j)}function Al(E,O,Y,j){const z=E.opaque,fe=E.transmissive,we=E.transparent;f.setupLightsView(Y),Ue===!0&&he.setGlobalState(M.clippingPlanes,Y),j&&ee.viewport(T.copy(j)),z.length>0&&Or(z,O,Y),fe.length>0&&Or(fe,O,Y),we.length>0&&Or(we,O,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Rl(E,O,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Ln(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Ur:Pn,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const fe=f.state.transmissionRenderTarget[j.id],we=j.viewport||T;fe.setSize(we.z*M.transmissionResolutionScale,we.w*M.transmissionResolutionScale);const Le=M.getRenderTarget(),Ae=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(fe),M.getClearColor(H),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),ie&&Pe.render(Y);const We=M.toneMapping;M.toneMapping=jn;const He=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),Ue===!0&&he.setGlobalState(M.clippingPlanes,j),Or(E,Y,j),Se.updateMultisampleRenderTarget(fe),Se.updateRenderTargetMipmap(fe),le.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let at=0,pt=O.length;at<pt;at++){const ft=O[at],ct=ft.object,Ve=ft.geometry,ht=ft.material,nt=ft.group;if(ht.side===Nt&&ct.layers.test(j.layers)){const zt=ht.side;ht.side=Ot,ht.needsUpdate=!0,Cl(ct,Y,j,Ve,ht,nt),ht.side=zt,ht.needsUpdate=!0,Qe=!0}}Qe===!0&&(Se.updateMultisampleRenderTarget(fe),Se.updateRenderTargetMipmap(fe))}M.setRenderTarget(Le,Ae,Ge),M.setClearColor(H,U),He!==void 0&&(j.viewport=He),M.toneMapping=We}function Or(E,O,Y){const j=O.isScene===!0?O.overrideMaterial:null;for(let z=0,fe=E.length;z<fe;z++){const we=E[z],Le=we.object,Ae=we.geometry,Ge=we.group;let We=we.material;We.allowOverride===!0&&j!==null&&(We=j),Le.layers.test(Y.layers)&&Cl(Le,O,Y,Ae,We,Ge)}}function Cl(E,O,Y,j,z,fe){E.onBeforeRender(M,O,Y,j,z,fe),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(M,O,Y,j,E,fe),z.transparent===!0&&z.side===Nt&&z.forceSinglePass===!1?(z.side=Ot,z.needsUpdate=!0,M.renderBufferDirect(Y,O,j,z,E,fe),z.side=Zn,z.needsUpdate=!0,M.renderBufferDirect(Y,O,j,z,E,fe),z.side=Nt):M.renderBufferDirect(Y,O,j,z,E,fe),E.onAfterRender(M,O,Y,j,z,fe)}function zr(E,O,Y){O.isScene!==!0&&(O=ye);const j=V.get(E),z=f.state.lights,fe=f.state.shadowsArray,we=z.state.version,Le=K.getParameters(E,z.state,fe,O,Y),Ae=K.getProgramCacheKey(Le);let Ge=j.programs;j.environment=E.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(E.isMeshStandardMaterial?je:De).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",ae),Ge=new Map,j.programs=Ge);let We=Ge.get(Ae);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===we)return Ll(E,Le),We}else Le.uniforms=K.getUniforms(E),E.onBeforeCompile(Le,M),We=K.acquireProgram(Le,Ae),Ge.set(Ae,We),j.uniforms=Le.uniforms;const He=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=he.uniform),Ll(E,Le),j.needsLights=th(E),j.lightsStateVersion=we,j.needsLights&&(He.ambientLightColor.value=z.state.ambient,He.lightProbe.value=z.state.probe,He.directionalLights.value=z.state.directional,He.directionalLightShadows.value=z.state.directionalShadow,He.spotLights.value=z.state.spot,He.spotLightShadows.value=z.state.spotShadow,He.rectAreaLights.value=z.state.rectArea,He.ltc_1.value=z.state.rectAreaLTC1,He.ltc_2.value=z.state.rectAreaLTC2,He.pointLights.value=z.state.point,He.pointLightShadows.value=z.state.pointShadow,He.hemisphereLights.value=z.state.hemi,He.directionalShadowMap.value=z.state.directionalShadowMap,He.directionalShadowMatrix.value=z.state.directionalShadowMatrix,He.spotShadowMap.value=z.state.spotShadowMap,He.spotLightMatrix.value=z.state.spotLightMatrix,He.spotLightMap.value=z.state.spotLightMap,He.pointShadowMap.value=z.state.pointShadowMap,He.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function Pl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=gs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Ll(E,O){const Y=V.get(E);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Jf(E,O,Y,j,z){O.isScene!==!0&&(O=ye),Se.resetTextureUnits();const fe=O.fog,we=j.isMeshStandardMaterial?O.environment:null,Le=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:er,Ae=(j.isMeshStandardMaterial?je:De).get(j.envMap||we),Ge=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,We=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),He=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,at=!!Y.morphAttributes.color;let pt=jn;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pt=M.toneMapping);const ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ct=ft!==void 0?ft.length:0,Ve=V.get(j),ht=f.state.lights;if(Ue===!0&&($===!0||E!==_)){const Dt=E===_&&j.id===w;he.setState(j,E,Dt)}let nt=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ht.state.version||Ve.outputColorSpace!==Le||z.isBatchedMesh&&Ve.batching===!1||!z.isBatchedMesh&&Ve.batching===!0||z.isBatchedMesh&&Ve.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ve.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ve.instancing===!1||!z.isInstancedMesh&&Ve.instancing===!0||z.isSkinnedMesh&&Ve.skinning===!1||!z.isSkinnedMesh&&Ve.skinning===!0||z.isInstancedMesh&&Ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ve.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ve.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ve.instancingMorph===!1&&z.morphTexture!==null||Ve.envMap!==Ae||j.fog===!0&&Ve.fog!==fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==he.numPlanes||Ve.numIntersection!==he.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==We||Ve.morphTargets!==He||Ve.morphNormals!==Qe||Ve.morphColors!==at||Ve.toneMapping!==pt||Ve.morphTargetsCount!==ct)&&(nt=!0):(nt=!0,Ve.__version=j.version);let zt=Ve.currentProgram;nt===!0&&(zt=zr(j,O,z));let Ei=!1,Bt=!1,fr=!1;const dt=zt.getUniforms(),Wt=Ve.uniforms;if(ee.useProgram(zt.program)&&(Ei=!0,Bt=!0,fr=!0),j.id!==w&&(w=j.id,Bt=!0),Ei||_!==E){ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),dt.setValue(b,"projectionMatrix",E.projectionMatrix),dt.setValue(b,"viewMatrix",E.matrixWorldInverse);const Ft=dt.map.cameraPosition;Ft!==void 0&&Ft.setValue(b,ge.setFromMatrixPosition(E.matrixWorld)),oe.logarithmicDepthBuffer&&dt.setValue(b,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&dt.setValue(b,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Bt=!0,fr=!0)}if(z.isSkinnedMesh){dt.setOptional(b,z,"bindMatrix"),dt.setOptional(b,z,"bindMatrixInverse");const Dt=z.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),dt.setValue(b,"boneTexture",Dt.boneTexture,Se))}z.isBatchedMesh&&(dt.setOptional(b,z,"batchingTexture"),dt.setValue(b,"batchingTexture",z._matricesTexture,Se),dt.setOptional(b,z,"batchingIdTexture"),dt.setValue(b,"batchingIdTexture",z._indirectTexture,Se),dt.setOptional(b,z,"batchingColorTexture"),z._colorsTexture!==null&&dt.setValue(b,"batchingColorTexture",z._colorsTexture,Se));const Xt=Y.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&re.update(z,Y,zt),(Bt||Ve.receiveShadow!==z.receiveShadow)&&(Ve.receiveShadow=z.receiveShadow,dt.setValue(b,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Wt.envMap.value=Ae,Wt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&O.environment!==null&&(Wt.envMapIntensity.value=O.environmentIntensity),Bt&&(dt.setValue(b,"toneMappingExposure",M.toneMappingExposure),Ve.needsLights&&eh(Wt,fr),fe&&j.fog===!0&&se.refreshFogUniforms(Wt,fe),se.refreshMaterialUniforms(Wt,j,X,G,f.state.transmissionRenderTarget[E.id]),gs.upload(b,Pl(Ve),Wt,Se)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(gs.upload(b,Pl(Ve),Wt,Se),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&dt.setValue(b,"center",z.center),dt.setValue(b,"modelViewMatrix",z.modelViewMatrix),dt.setValue(b,"normalMatrix",z.normalMatrix),dt.setValue(b,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Dt=j.uniformsGroups;for(let Ft=0,Hs=Dt.length;Ft<Hs;Ft++){const ti=Dt[Ft];ze.update(ti,zt),ze.bind(ti,zt)}}return zt}function eh(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function th(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,O,Y){const j=V.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),V.get(E.texture).__webglTexture=O,V.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const Y=V.get(E);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};const nh=b.createFramebuffer();this.setRenderTarget=function(E,O=0,Y=0){L=E,P=O,C=Y;let j=!0,z=null,fe=!1,we=!1;if(E){const Ae=V.get(E);if(Ae.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(b.FRAMEBUFFER,null),j=!1;else if(Ae.__webglFramebuffer===void 0)Se.setupRenderTarget(E);else if(Ae.__hasExternalTextures)Se.rebindTextures(E,V.get(E.texture).__webglTexture,V.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const He=E.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&V.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(E)}}const Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(we=!0);const We=V.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[O])?z=We[O][Y]:z=We[O],fe=!0):E.samples>0&&Se.useMultisampledRTT(E)===!1?z=V.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?z=We[Y]:z=We,T.copy(E.viewport),N.copy(E.scissor),k=E.scissorTest}else T.copy(te).multiplyScalar(X).floor(),N.copy(ce).multiplyScalar(X).floor(),k=Z;if(Y!==0&&(z=nh),ee.bindFramebuffer(b.FRAMEBUFFER,z)&&j&&ee.drawBuffers(E,z),ee.viewport(T),ee.scissor(N),ee.setScissorTest(k),fe){const Ae=V.get(E.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,Y)}else if(we){const Ae=O;for(let Ge=0;Ge<E.textures.length;Ge++){const We=V.get(E.textures[Ge]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Ge,We.__webglTexture,Y,Ae)}}else if(E!==null&&Y!==0){const Ae=V.get(E.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ae.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(E,O,Y,j,z,fe,we,Le=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=V.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ae=Ae[we]),Ae){ee.bindFramebuffer(b.FRAMEBUFFER,Ae);try{const Ge=E.textures[Le],We=Ge.format,He=Ge.type;if(!oe.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-j&&Y>=0&&Y<=E.height-z&&(E.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Le),b.readPixels(O,Y,j,z,xe.convert(We),xe.convert(He),fe))}finally{const Ge=L!==null?V.get(L).__webglFramebuffer:null;ee.bindFramebuffer(b.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,O,Y,j,z,fe,we,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=V.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ae=Ae[we]),Ae)if(O>=0&&O<=E.width-j&&Y>=0&&Y<=E.height-z){ee.bindFramebuffer(b.FRAMEBUFFER,Ae);const Ge=E.textures[Le],We=Ge.format,He=Ge.type;if(!oe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Qe),b.bufferData(b.PIXEL_PACK_BUFFER,fe.byteLength,b.STREAM_READ),E.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Le),b.readPixels(O,Y,j,z,xe.convert(We),xe.convert(He),0);const at=L!==null?V.get(L).__webglFramebuffer:null;ee.bindFramebuffer(b.FRAMEBUFFER,at);const pt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await $d(b,pt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Qe),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,fe),b.deleteBuffer(Qe),b.deleteSync(pt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Y=0){const j=Math.pow(2,-Y),z=Math.floor(E.image.width*j),fe=Math.floor(E.image.height*j),we=O!==null?O.x:0,Le=O!==null?O.y:0;Se.setTexture2D(E,0),b.copyTexSubImage2D(b.TEXTURE_2D,Y,0,0,we,Le,z,fe),ee.unbindTexture()};const ih=b.createFramebuffer(),rh=b.createFramebuffer();this.copyTextureToTexture=function(E,O,Y=null,j=null,z=0,fe=null){fe===null&&(z!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=z,z=0):fe=0);let we,Le,Ae,Ge,We,He,Qe,at,pt;const ft=E.isCompressedTexture?E.mipmaps[fe]:E.image;if(Y!==null)we=Y.max.x-Y.min.x,Le=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Ge=Y.min.x,We=Y.min.y,He=Y.isBox3?Y.min.z:0;else{const Xt=Math.pow(2,-z);we=Math.floor(ft.width*Xt),Le=Math.floor(ft.height*Xt),E.isDataArrayTexture?Ae=ft.depth:E.isData3DTexture?Ae=Math.floor(ft.depth*Xt):Ae=1,Ge=0,We=0,He=0}j!==null?(Qe=j.x,at=j.y,pt=j.z):(Qe=0,at=0,pt=0);const ct=xe.convert(O.format),Ve=xe.convert(O.type);let ht;O.isData3DTexture?(Se.setTexture3D(O,0),ht=b.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Se.setTexture2DArray(O,0),ht=b.TEXTURE_2D_ARRAY):(Se.setTexture2D(O,0),ht=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,O.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,O.unpackAlignment);const nt=b.getParameter(b.UNPACK_ROW_LENGTH),zt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Ei=b.getParameter(b.UNPACK_SKIP_PIXELS),Bt=b.getParameter(b.UNPACK_SKIP_ROWS),fr=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,ft.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ft.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ge),b.pixelStorei(b.UNPACK_SKIP_ROWS,We),b.pixelStorei(b.UNPACK_SKIP_IMAGES,He);const dt=E.isDataArrayTexture||E.isData3DTexture,Wt=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const Xt=V.get(E),Dt=V.get(O),Ft=V.get(Xt.__renderTarget),Hs=V.get(Dt.__renderTarget);ee.bindFramebuffer(b.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let ti=0;ti<Ae;ti++)dt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,V.get(E).__webglTexture,z,He+ti),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,V.get(O).__webglTexture,fe,pt+ti)),b.blitFramebuffer(Ge,We,we,Le,Qe,at,we,Le,b.DEPTH_BUFFER_BIT,b.NEAREST);ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||V.has(E)){const Xt=V.get(E),Dt=V.get(O);ee.bindFramebuffer(b.READ_FRAMEBUFFER,ih),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,rh);for(let Ft=0;Ft<Ae;Ft++)dt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Xt.__webglTexture,z,He+Ft):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Xt.__webglTexture,z),Wt?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Dt.__webglTexture,fe,pt+Ft):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Dt.__webglTexture,fe),z!==0?b.blitFramebuffer(Ge,We,we,Le,Qe,at,we,Le,b.COLOR_BUFFER_BIT,b.NEAREST):Wt?b.copyTexSubImage3D(ht,fe,Qe,at,pt+Ft,Ge,We,we,Le):b.copyTexSubImage2D(ht,fe,Qe,at,Ge,We,we,Le);ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Wt?E.isDataTexture||E.isData3DTexture?b.texSubImage3D(ht,fe,Qe,at,pt,we,Le,Ae,ct,Ve,ft.data):O.isCompressedArrayTexture?b.compressedTexSubImage3D(ht,fe,Qe,at,pt,we,Le,Ae,ct,ft.data):b.texSubImage3D(ht,fe,Qe,at,pt,we,Le,Ae,ct,Ve,ft):E.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,fe,Qe,at,we,Le,ct,Ve,ft.data):E.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,fe,Qe,at,ft.width,ft.height,ct,ft.data):b.texSubImage2D(b.TEXTURE_2D,fe,Qe,at,we,Le,ct,Ve,ft);b.pixelStorei(b.UNPACK_ROW_LENGTH,nt),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,zt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ei),b.pixelStorei(b.UNPACK_SKIP_ROWS,Bt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,fr),fe===0&&O.generateMipmaps&&b.generateMipmap(ht),ee.unbindTexture()},this.initRenderTarget=function(E){V.get(E).__webglFramebuffer===void 0&&Se.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Se.setTextureCube(E,0):E.isData3DTexture?Se.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Se.setTexture2DArray(E,0):Se.setTexture2D(E,0),ee.unbindTexture()},this.resetState=function(){P=0,C=0,L=null,ee.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}let os;function d_(){if(os)return os;const n=document.createElement("canvas");n.width=n.height=512;const e=n.getContext("2d");e.scale(2,2);function t(s,a,o,l){const c=e.createLinearGradient(...a,...o);l.forEach((h,p)=>c.addColorStop(p/(l.length-1),h)),e.fillStyle=c;const u=new Path2D(s);e.fill(u),e.stroke(u)}function i(s,a,o,l,c,u){e.fillStyle=u,e.beginPath(),e.ellipse(s,a,o,l,c,0,Math.PI*2),e.fill()}const r=["#efffc6","#b5ec63","#8cca49","#56882b"];e.strokeStyle="#467b29",e.lineWidth=3,e.lineJoin="round",t("M70 45 C88 28 117 43 131 67 Q140 83 132 113 L120 139 Q94 153 67 134 L47 81Z",[119,41],[85,143],r);for(let s=3;s>=0;s--)e.save(),e.translate(61+(s===3?8:0),58+s*21),e.scale(1-s*.054,1-s*.05),t("M17 -14 C-27 -24 -34 -2 -20 11 Q-14 17 19 12Z",[-9,-12],[-16,15],r),i(-13,-7,6,3,-.48,"#fffdddba"),e.restore();return t("M63 0H81V136Q72 149 63 136Z",[63,0],[81,0],["#639629","#ceff81","#acf05b","#5aa72b"]),t("M77 88 C76 64 94 62 111 70 Q143 86 126 128 Q121 153 84 142 Q63 132 75 105Z",[110,64],[97,146],r),t("M88 94 Q84 86 67 81 C35 75 44 41 67 39 C87 35 116 56 114 80 Q112 99 88 94Z",[84,39],[60,92],r),i(65,49,10,4,-.35,"#faffddb8"),t("M76 141 Q96 125 127 145 L124 157 Q100 146 76 155Z",[79,138],[121,152],r),e.globalCompositeOperation="destination-in",e.fillStyle="rgba(0,0,0,.69)",e.fillRect(0,0,256,256),os=new bp(n),os}function Qu(n,e=!1){const t={hand:{value:d_()},wear:{value:0},rip:{value:0},alpha:{value:0},paperAlpha:{value:0}},i=new Lt({uniforms:t,transparent:!0,depthWrite:!1,depthTest:!e,vertexShader:`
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
      }`}),r=new gt(new bi(3,4.65).translate(.35,-1.17,0),i);return r.renderOrder=e?3:-1,r.visible=!1,n.add(r),{mesh:r,show(s,a,o,l,c,u=0,h=0){t.wear.value=u,t.rip.value=h,r.visible=!0,r.position.set(s,a,5),r.scale.setScalar(o),t.alpha.value=l,t.paperAlpha.value=c}}}function p_(){let n,e=-1;function t(){window.AudioContext&&(n??=new AudioContext,n.state==="suspended"&&n.resume().catch(()=>{}))}function i(r,s=50){if(!n||!s)return;const a=n.currentTime;if(!r&&a-e<.11)return;e=a;function o(l,c,u,h){const p=a+l,m=n.createOscillator(),g=n.createGain();m.frequency.setValueAtTime(c,p),m.frequency.exponentialRampToValueAtTime(c*1.84,p+h*.53),g.gain.setValueAtTime(0,p),g.gain.linearRampToValueAtTime(u*s/50,p+.008),g.gain.exponentialRampToValueAtTime(1e-4,p+h),m.connect(g).connect(n.destination),m.start(p),m.stop(p+h)}r?(o(0,286,.075,.24),o(.078,453,.038,.16)):o(0,585,.012,.076)}return{start:t,drop:i}}const m_=["/sound/bough.mp3","/sound/reed.mp3","/sound/bank.mp3","/sound/grass.mp3"],g_="/sound/furin.mp3",Uc=p_(),Ju=["nature","chime","typing","catch"],ef=()=>Ju.every(n=>!Te[n]),xi=()=>!Te.muted&&!ef();let tf=!1,xr,fn,ol=0,nf=!0,rf;function ll(){clearTimeout(xr),xr=null,fn&&(fn.onended=null,fn.pause(),fn=null)}function nr(){if(!tf||document.hidden||!xi()||!Te.nature&&!Te.chime)return ll();if(fn||xr)return;const n=nf?12+8*Math.random():45+35*Math.random();xr=setTimeout(()=>{xr=null;const e=Te.chime&&(!Te.nature||rf!=="chime"&&Math.random()<(ol===3?.16:.42));sf(e?"chime":"nature")},n*1e3)}function sf(n){if(ll(),!xi()||!Te[n]||document.hidden)return nr();rf=n,nf=!1;const e=fn=new Audio(n==="nature"?m_[ol]:g_);e.dataset.stem=n,e.volume=Te[n]/100,e.onended=()=>{fn===e&&(fn=null,nr())},e.play().catch(e.onended)}function bs(n){n.type==="keydown"&&(n.repeat||n.metaKey||n.altKey||n.ctrlKey)||(tf=!0,document.removeEventListener("pointerdown",bs,!0),document.removeEventListener("keydown",bs,!0),nr())}document.addEventListener("pointerdown",bs,!0);document.addEventListener("keydown",bs,!0);document.addEventListener("visibilitychange",nr);function v_(n){ol=n.indexOf(Math.max(...n))}function To(n){!xi()||!Te[n]||(Uc.start(),Uc.drop(n==="catch",Te[n]))}function __(){Te.muted=xi(),ef()&&(Te.typing=Te.catch=50),Fn(),nr()}function x_(n,e){Ju.includes(n)&&(Te[n]=e,Te.muted=!1,fn?.dataset.stem===n&&(e?fn.volume=e/100:ll()),nr())}function y_(n){n==="nature"||n==="chime"?sf(n):To(n)}const yr=2*Math.PI,xt=(n,e)=>n+Math.random()*(e-n),Nc=(n,e)=>Math.max(-e,Math.min(e,n)),ls=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),li=n=>Math.atan2(Math.sin(n),Math.cos(n)),dn=26,Fc=.28;function cl(n){const e=1/(dn-1);let t=0,i=0,r=1,s=0;for(let c=0;c<dn;c++){const u=c*e,h=-.055*Math.sin(n.phase+.4),p=(.04+(n.moor?.97:.76)*u**1.75)*Math.sin(n.phase-u*5.7),m=(h+p)*n.power-n.bend*(u-Fc),g=Math.cos(m),v=Math.sin(m);c>0&&(t+=(r+g)*e*.5,i+=(s+v)*e*.5),r=g,s=v;const d=c*4;n.spine[d]=t,n.spine[d+1]=i,n.spine[d+2]=r,n.spine[d+3]=s}const a=4*Math.round(Fc*(dn-1)),o=n.spine[a],l=n.spine[a+1];for(let c=0;c<n.spine.length;c+=4)n.spine[c]-=o,n.spine[c+1]-=l}function af(n,e=!1){n.coast=e?Math.random()<.24:!n.coast,n.duration=n.coast?xt(.55,2.1):xt(1.25,3.5),n.left=n.duration,n.effort=n.coast?xt(.03,.17):xt(.48,1);const t=!n.coast&&Math.random()<.22;n.goal=n.heading+xt(-1,1)*(t?2.45:n.coast?.36:1.1)}function ul(n,e,t){const i=Math.floor(xt(0,4)),r=n.size*.45;n.x=i<2?i?e+r:-r:xt(e*.1,e*.9),n.y=i>1?i===3?t+r:-r:xt(t*.1,t*.9),n.heading=Math.atan2(xt(.18,.82)*t-n.y,xt(.18,.82)*e-n.x),n.turn=n.bend=0,n.speed=.54,n.power=.7,n.goal=n.heading,n.flee=0,n.active=!1,n.away=0,n.effort=.74,n.left=3.5,n.coast=!1}function M_(n,e,t,i){const r={size:xt(95,137),heading:xt(-Math.PI,Math.PI),phase:xt(0,yr),fan:xt(0,yr),turn:0,bend:0,speed:xt(.22,.51),power:.59,tempo:xt(.86,1.13),depth:xt(.65,1.25),tone:xt(0,1),active:!0,away:0,spine:new Float32Array(dn*4)};r.moor=i%4===1,r.moor&&(r.tempo*=.74,r.size*=1.085);let s=-1;for(let a=0;a<32;a++){const o=xt(.07,.93)*n,l=xt(.09,.91)*e,c=Math.min(...t.map(u=>Math.hypot(o-u.x,l-u.y)));c>s&&(s=c,r.x=o,r.y=l)}return af(r,!0),i>0&&i%7===0&&ul(r,n,e),cl(r),r}function S_(n,e,t){for(const i of n){const r=i.x-e,s=i.y-t,a=Math.hypot(r,s),o=2.25*i.size;if(a>=o||!i.active)continue;const l=1-(a/o)**2;i.flee>l||(i.flee=l,i.escape=a<.07*i.size?i.heading+.76*Math.cos(i.fan):Math.atan2(s,r),i.goal=i.escape,i.left=.8+.62*l,i.coast=!1,i.effort=.42)}}function b_(n,e,t,i,r){for(const s of n){const a=s.size*s.speed*.55;s.aheadX=s.x+Math.cos(s.heading)*a,s.aheadY=s.y+Math.sin(s.heading)*a}for(const s of n){const a=s.x>=0&&s.x<=e&&s.y>=0&&s.y<=t;s.away=a?0:s.away+i,a&&(s.active=!0),(s.x<-s.size||s.x>e+s.size||s.y<-s.size||s.y>t+s.size)&&ul(s,e,t),(s.left-=i)<=0&&a&&af(s);let o=li(s.goal-s.heading)+Math.sin(s.fan*.33)*.13;if(a)for(const d of n){if(s===d)continue;const f=d.aheadX-s.x,x=d.aheadY-s.y,S=Math.hypot(d.aheadX-s.aheadX,d.aheadY-s.aheadY)/((d.size+s.size)*.6);if(S>1)continue;const M=li(Math.atan2(x,f)-s.heading);Math.abs(M)<1.65&&(o-=(M<0?-1:1)*(1-S)*2.65)}else if(s.active){s.effort=.74,s.coast=!1;const d=s.x-Math.max(0,Math.min(e,s.x)),f=s.y-Math.max(0,Math.min(t,s.y));o=li(Math.atan2(f,d)-s.heading)*Math.min(.75,s.away*.5)}else o=li(s.goal-s.heading);const l=r?.f===s?r.edge:null,c=Math.min(s.x,e-s.x,s.y,t-s.y);if(a&&(l==="stay"||l==="soft")&&c<1.55*s.size){const d=li(Math.atan2(t*.5-s.y,e*.5-s.x)-s.heading),f=Math.min(1,1.55-c/s.size)*(l==="soft"?.48:1);o=o*(1-f)+d*f}const u=s.flee||0,h=u?li(s.escape-s.heading):0;u&&(o+=u*(3.6*h-.65*o),s.flee=Math.max(0,u-i*1.12)),s.turn=ls(s.turn,Nc(o*1.45,1.42+u*5),4.4+u*13,i),s.heading=li(s.heading+s.turn*i),s.bend=ls(s.bend,Nc(s.turn*1.34,1.6),5,i);const p=Math.min(1,s.effort+Math.abs(s.turn)*.26+u);s.power=ls(s.power,.18+p*.83,4,i),s.phase=(s.phase+yr*(.36+p*1.18+u*1.84)*s.tempo*i)%yr,s.fan+=yr*(.87+.26*s.power)*s.tempo*i;const m=.055+.69*p**1.35*(1+.26*Math.sin(2*s.phase)),g=u*Math.max(0,Math.cos(h));s.speed=ls(s.speed,m+g*1.62,s.coast?1.14:2.75+u*8,i);let v=s.speed*s.size*i*(s.moor?.76:1);l==="stay"&&c<s.size&&(s.x<s.size&&Math.cos(s.heading)<0||e-s.x<s.size&&Math.cos(s.heading)>0||s.y<s.size&&Math.sin(s.heading)<0||t-s.y<s.size&&Math.sin(s.heading)>0)&&(v*=Math.max(0,(c/s.size-.27)/.73)),s.x+=Math.cos(s.heading)*v,s.y+=Math.sin(s.heading)*v,cl(s)}}const Ao=.524,ci=[[0,.006,.006,0],[.015,.042,.046,.004],[.05,.071,.076,.009],[.1,.088,.092,.015],[.17,.101,.114,.02],[.245,.115,.136,.021],[.305,.116,.142,.019],[.38,.105,.131,.012],[.48,.081,.099,.005],[.56,.053,.067,0],[.63,.032,.043,-.004],[.68,.025,.033,-.005],[.71,.004,.005,-.005]];function kc(n){let e=0;for(;e<ci.length-2&&ci[e+1][0]<n;)e++;const t=ci[Math.max(0,e-1)],i=ci[e],r=ci[e+1],s=ci[Math.min(e+2,ci.length-1)],a=(n-i[0])/(r[0]-i[0]);return[1,2,3].map(o=>of(a,t[o],i[o],r[o],s[o]))}function Es(n=!1){const e=[],t=[],i=[],r=[];function s(c,u,h,p){const m=e.length/3;for(let g=0;g<=h;g++)for(let v=0;v<=u;v++){const d=v/u,f=g/h;e.push(...p(d,f)),t.push(d,f),i.push(c);const x=m+g*(u+1)+v;g*v&&r.push(x-u-2,x-1,x,x-u-2,x,x-u-1)}}const a=[[.154,.005],[.35,.033],[.453,.067],[.422,.094],[.347,.114],[.23,.119],[.212,.143],[.25,.21],[.277,.307],[.253,.344],[.18,.322]],o=Math.PI;s(0,48,32,(c,u)=>{const h=.71*c,[p,m,g]=kc(h);if(n){const v=Math.exp(-((h-.32)**2)/.051);return[h*(.91-.103*h),p*(1.1+.235*v)*Math.sin(u*2*o),g-m*(1+.17*v)*Math.cos(u*2*o)]}return[h,p*Math.sin(u*2*o),g-m*Math.cos(u*2*o)]});for(const c of[-1,1])s(1,16,20,(u,h)=>{if(n){const m=Math.min(9,Math.floor(h*10)),g=v=>of(h*10-m,a[Math.max(0,m-1)][v],a[m][v],a[m+1][v],a[Math.min(10,m+2)][v]);return[Ao+u*g(0),c*(.018*h*(1-u)+u*g(1)+.036*u*(1-u)*Math.sin(o*h)),-.008+u*(.067*Math.sin(h*o*2-.94)+.011*Math.sin(7*h*o))]}const p=.168+.191*Math.sin(h*o*.6)**1.4-.04*h**9;return[.648+u*p,c*(.016*h+u*(.164*h**.87+.01*Math.sin(h*o))-.006),-.007+.03*h-u*.045*Math.cos(h*o)+.008*u*Math.sin(h*6*o)]}),s(2,12,14,(u,h)=>{if(n){const m=u*(.84+.16*Math.sin(h*o));return[.175+.044*h+m*(.121+.046*h),c*(.099+m*(.143-.119*h**1.6)),-.03-.024*u]}const p=u*(.74+.26*Math.sin(h*o)**.56);return[.195+.041*h+p*(.038+.162*h),c*(.084+p*(.141-.109*h*h)),-.028-.026*p+.016*Math.sin(o*h)]}),s(3,9,10,(u,h)=>[.394+.04*h+u*(.088+.031*h),c*(.031+u*(.092-.07*h*h)),-.056-.012*u]),s(4,12,14,(u,h)=>{const p=Math.sin(h*o);return n?[.09+.067*p*Math.cos(2*o*u),c*(.095+.065*p*Math.sin(2*o*u)),.043-.057*Math.cos(o*h)]:[.091+.024*p*Math.cos(2*o*u),c*(.08+.021*p*Math.sin(2*o*u)),.046-.022*Math.cos(o*h)]});s(5,22,5,(c,u)=>{const[,h,p]=kc(.233+c*.338);return n?[.208+c*.28+u*.126*Math.sin(o*c),.023*u*Math.sin(o*c),p+h*(1+.16*(1-c))-.01+u*.085*Math.sin(o*c)**.65]:[.233+c*.338+u*.09*Math.sin(o*c),.024*u*Math.sin(o*c),p+h-.004+u*.072*Math.sin(o*c)**.65]});const l=new gn;return l.setAttribute("position",new Ct(e,3)),l.setAttribute("uv",new Ct(t,2)),l.setAttribute("part",new Ct(i,1)),l.userData.moor=n,l.setIndex(r),l.computeVertexNormals(),l}function of(n,e,t,i,r){return t+.5*n*(i-e+n*(2*e-5*t+4*i-r+n*(3*(t-i)+r-e)))}const E_=`
  attribute float part;
  uniform vec4 spine[${dn}];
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
    float index = clamp(p.x,0.,.9999)*${dn-1}.;
    vec4 b = mix(spine[int(index)],spine[int(index)+1],fract(index));
    #ifdef MOOR
      if(part==1.){
        // The broad web bends more gently than the centreline. Project
        // each ray from the tail root so the inner lobe survives turns.
        const float pivot=${Ao}*${dn-1}.;
        vec4 root=mix(spine[int(pivot)],spine[int(pivot)+1],fract(pivot));
        vec2 axis=normalize(mix(root.zw,b.zw,.37));
        b.xy=mix(b.xy,root.xy+axis*(p.x-${Ao}),.7);
        b.zw=axis;
      }
    #endif
    mat2 rot = mat2(b.z,b.w,-b.w,b.z);
    p.xy = b.xy + rot*vec2(0.,p.y);
    n = normalMatrix*vec3(rot*normal.xy,normal.z);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,lf=`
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
`,w_=`
  ${lf}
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
`;function T_(n,e){const t=new Lt({defines:n.userData.moor?{MOOR:1}:{},uniforms:{spine:{value:e.spine},fan:{value:0},turn:{value:0},phase:{value:0},tone:{value:e.tone}},vertexShader:E_,fragmentShader:w_,side:Nt,transparent:!0,forceSinglePass:!0}),i=new gt(n,t);return i.frustumCulled=!1,i.scale.setScalar(e.size),i.renderOrder=e.depth,i}function A_(){const n=[],e=[],t=[],i=[];function r(a,o,l,c,u,h,p,m=0,g=18,v=12){const d=e.length,f=Math.cos(m),x=Math.sin(m);for(let S=0;S<=v;S++){const M=(S/v-.5)*Math.PI;for(let R=0;R<=g;R++){const P=R/g*Math.PI*2,C=Math.cos(M)*Math.cos(P),L=Math.cos(M)*Math.sin(P),w=Math.sin(M);let _=u*C,T=h*L,N=p*w;if(a<=2){const H=1+.014*Math.cos(22*P)*Math.max(0,C);if(_*=H,T*=H*(1+.113*C),a===0){const U=Math.exp(-170*L*L)+.54*Math.exp(-135*(Math.abs(L)-.48)**2);N=w<0?N*.29:N*(.92+.075*C)+.015*U*w}}else if(a===4){const H=Math.max(0,-C)**3;_-=.025*H*(1+.49*w),T*=1+.19*C-.24*H,N=N*(1-.28*H)+.006*H-.008*w*w}else a===9&&(T*=1-C*.68,N*=1-C*.68);n.push(o+_*f-T*x,l+_*x+T*f,c+N),t.push(C,L,w),e.push(a);const k=d+S*(g+1)+R;S*R&&i.push(k-g-2,k-g-1,k,k-g-2,k,k-1)}}}r(0,.427,0,.002,.3,.212,.154,0,64,26),r(1,.427,0,-.021,.305,.217,.037,0,64,12),r(2,.411,0,-.057,.271,.184,.048),r(3,.17,0,-.007,.153,.063,.057),r(4,.066,0,.029,.105,.082,.076,0,40,28),r(9,.701,0,-.045,.127,.029,.025);for(const a of[-1,1]){r(5,.009,a*.052,.048,.025,.023,.023,0,24,16);for(const o of[!0,!1]){const l=o?6:7,c=o?.225:.595,u=o?-1:1,h=a*u;r(l,c,a*.174,-.051,.047,.113,.043,-h*.32),r(l,c+u*.048,a*.262,-.063,.061,.086,.03,-h*.51);for(let p=-1;p<=1;p++){const m=c+u*(.086+.032*p),g=a*(.311-.016*p-.011*p*p);r(l,m,g,-.069,.019,.041,.015,-h*(.57+p*.25),10,8),r(l+.25,m+u*(.018+p*.007),g+a*.031,-.072,.006,.022,.007,-h*(.57+p*.25),8,6)}}}const s=new gn;return s.setAttribute("position",new Ct(n,3)),s.setAttribute("unit",new Ct(t,3)),s.setAttribute("part",new Ct(e,1)),s.setIndex(i),s.computeVertexNormals(),s}const R_=`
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
`,C_=`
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
`;function fl(n=A_()){const e=new Lt({vertexShader:R_,fragmentShader:C_,uniforms:{phase:{value:0},alert:{value:0},gaze:{value:new tt},lid:{value:1.2},opacity:{value:1}},side:Nt,transparent:!0,forceSinglePass:!0}),t=new gt(n,e);return t.frustumCulled=!1,t}function P_(){const n=fl();n.visible=!1,n.renderOrder=2;let e=2.5,t=1,i,r,s,a=0;function o(){t<1||(i=.25+.5*Math.random(),r=.25+.5*Math.random(),s=Math.random()<.5?1:-1,t=0)}function l(u,h,p,m){if(t>=1&&(e-=u)<=0&&o(),n.visible=t<1,!n.visible)return;a+=u*6.8;const g=h+246,v=(r-i)*p,d=Math.hypot(g,v);let f=u*(1+.16*Math.sin(a*2))/Math.max(4.6,d/247);const x=(1-t)*g-123;m==="stay"&&(f*=Math.min(1,Math.max(0,(x-46)/180))),m==="soft"&&(f*=Math.min(1,Math.max(.38,x/213))),t+=f;const S=Math.atan2(v,s*g)+Math.PI+.058*Math.sin(a-.48);n.material.uniforms.phase.value=a,n.scale.setScalar(128),n.rotation.z=S,n.position.set(h*.5+s*(t-.5)*g-52*Math.cos(S),p*i+t*v-52*Math.sin(S),173),t>=1&&(e=19+Math.random()*18)}function c(){n.visible=!1,t=1,e=19+Math.random()*18}return{mesh:n,enter:o,update:l,caught:c}}const Ro=["morning","noon","sunset","night"],L_={3:"morning",60:"noon",128:"sunset",200:"night"};function D_(n="",e="noon"){const t=new URLSearchParams(n),i=Ro.indexOf(t.get("phase")??e);let r=i<0?1:i;const s=t.get("cycle")==="16"?240:60;let a=t.get("cycle")==="fast";const o=new Float32Array(4);function l(c,u=!1){r=(r+c/(u||a?12:s))%4;const h=Math.floor(r),p=Math.min(1,Math.max(0,(r-h-.1)/.8)),m=p*p*(3-2*p);return o.fill(0),o[h]=1-m,o[(h+1)%4]=m,o}return{weights:l(0),advance:l,get phase(){return Ro[o.indexOf(Math.max(...o))]},toggleSpeed(){a=!a}}}const I_=`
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
`;function U_(n,e){const t=new Lt({uniforms:{size:n,time:e,texelArea:{value:1}},transparent:!0,blending:Na,depthTest:!1,depthWrite:!1,side:Nt,forceSinglePass:!0,vertexShader:`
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
      }`});return new gt(new bi(1,1,310,200),t)}function N_(n,e,t,i,r,s){const a=Array.from({length:4},()=>new q(0,0,-4)),o=new Lt({uniforms:{size:n,time:e,day:{value:s},bed:{value:t},fish:{value:i},light:{value:r},ripples:{value:a},pixels:{value:1}},depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 coord;
      void main(){ coord=uv; gl_Position=vec4(position.xy*2.,0.,1.); }`,fragmentShader:`
      uniform sampler2D bed,fish,light;
      uniform float time,pixels;
      uniform vec2 size;
      uniform vec3 ripples[4];
      uniform vec4 day;
      varying vec2 coord;
      ${I_}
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
      }`});return new gt(new bi,o)}function kr(n){for(const e of n.querySelectorAll("button,a[href],input,select,.sheet-content"))e.tabIndex=-1}function cf(n){kr(n),n.open||n.showModal(),n.focus({preventScroll:!0})}window.addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey||n.target.closest?.("#device-check"))){if(n.key==="Tab"){n.preventDefault(),n.stopPropagation();return}(n.key==="Enter"||n.key===" ")&&n.target.closest?.("button,a[href],[type=checkbox]")&&n.preventDefault()}},!0);const hl=n=>n>1e3;function Fs(n,e=0){return hl(n)?"closed":n>=1e3?"silence":n>=750?"fingers":n>=500?"hold":n>=300?"still":n>=200?"away":n>=128?"business":e>=3&&e*3>=n?"turtles":n>=60?"second":n>=20?"skill":n>=8?"bravo":n>=4?"busy":n===1?"care":n===0?"empty":"bag"}function F_(n,e,t){return hl(n)?D.lines.closed:Object.hasOwn(D.lines,t)?D.lines[t]:e||D.lines.silence}function dl(n,e=0){return D.lines[Fs(n,e)]}function Oc(n,e){for(const t of e)if(n.isComplete()||n.input(t)==="miss")return null;return n}const Bi=n=>n.f?.x??0;function k_({TypingSession:n}=Kn){const e=new WeakMap,t=[];let i=[],r="",s=0,a=0;function o(g){return e.has(g)||e.set(g,new n(g.word.reading)),e.get(g)}function l(g=0){const v=t.splice(0,Math.max(0,t.length-g));for(const d of v)d&&d.missCount++;a+=v.length}function c(){l(),i.length&&(r=""),i=[]}function u(g){i=i.filter(v=>v!==g),i.length||(l(),r=""),e.delete(g)}function h(g){return u(g),i=[],g}function p(g,v){r=(r+g).slice(-32),t.push(i.length===1?o(i[0]):null);let d=null,f=0;function x(S,M,R,P){(!d||Bi(S)<Bi(d.t)||Bi(S)===Bi(d.t)&&(R>d.len||R===d.len&&P&&!d.continuing))&&(d={t:S,next:M,len:R,continuing:P})}for(const S of v){const M=o(S),R=!i.includes(S),P=i.length&&R,C=R&&M.typedRomaji()&&!M.isComplete();for(let L=r.length;L>=(P?1:2);L--){const w=r.slice(-L);if(C){const T=Oc(M.clone(),w);if(T){L>1?x(S,T,L,!0):T.isComplete()||(f=Math.max(f,1));break}}const _=Oc(new n(S.word.reading),w);if(_){if(L===1||_.progress()<M.progress()){P&&!_.isComplete()&&(f=Math.max(f,L));continue}x(S,_,L,!1);break}}}return d?(l(i.includes(d.t)?1:d.len),s+=t.length,t.length=0,e.set(d.t,d.next),i=[d.t],r=d.next.typedRomaji(),d.next.isComplete()?h(d.t):"typing"):(l(f),t.length?"pending":"miss")}function m(g,v){const d=g.toLowerCase();for(const x of i)v.includes(x)||u(x);if(!v.length)return"idle";const f=(i.length?i:v).filter(x=>o(x).currentKeys().has(d)).sort((x,S)=>Bi(x)-Bi(S));if(!f.length)return p(d,v);l(),r=i.length?(r+d).slice(-32):d,s++;for(const x of f)if(o(x).input(d)==="complete")return h(x);return i=f,"typing"}return{press:m,session:o,cancel:c,remove:u,settlePendingSwitch:l,get active(){return i},get selected(){return i.length===1?i[0]:null},get pending(){return t.length},get correct(){return s},get misses(){return a},get accuracy(){return s+a?Math.round(1e3*s/(s+a))/10:0}}}const{firstKeys:O_,TypingSession:z_,lists:B_,featured:xa}=Kn;function H_(n){const e=[];function t(i){i.isComplete()&&e.push(i.typedRomaji());for(const r of i.currentKeys()){const s=i.clone();s.input(r),t(s)}}return t(new z_(n)),e}function uf(n){return(Array.isArray(n)?n:n.split(/[　\n]/)).map(t=>{const[i,r=i]=t.split(" ");return{title:i,reading:r,initials:[...O_(r)],get forms(){return H_(r)}}})}const ff=Object.fromEntries(Object.entries(B_).map(([n,e])=>[n,uf(e)])),V_=uf(Kn.extra),G_=[...Object.values(ff).flat(),...V_],vs={auto:{label:D.lengths.auto,example:D.autoExample},...Object.fromEntries(["short","medium","long"].map(n=>[n,{label:(kt==="en"?D.englishLengths:D.lengths)[n],example:Kn.examples[n],list:G_.filter(e=>Kn.group(e.reading.length)===n)}]))};function W_(){const n=[];return(e,t,i="auto")=>{const r=X_(e,t,n,i);return r&&(n.push(r),n.length>128&&n.shift()),r}}function X_(n,e,t,i="auto"){const r=vs[i]?.list??ff[n],s=new Set(e.flatMap(u=>u.word.initials)),a=new Set(e.map(u=>u.word.reading)),o=new Set(t.map(u=>u.reading)),l=r.filter(u=>!a.has(u.reading)&&!o.has(u.reading));let c=l.filter(u=>u.initials.every(h=>!s.has(h)));if(c.length||(c=l.filter(u=>!e.some(h=>h.word.reading[0]===u.reading[0]))),c.length||(c=l.length?l:r.filter(u=>!a.has(u.reading))),xa&&!e.some(u=>xa.has(u.word.reading))){const u=c.filter(h=>xa.has(h.reading));u.length&&(c=u)}return c[Math.floor(Math.random()*c.length)]}function q_(n=crypto.getRandomValues(new Uint32Array(1))[0]){const e=[],t=k_();function i(s,a){const o=t.press(s,a);return typeof o=="object"&&e.push(o.id),o}function r(){const s=e.length,a=e.filter(l=>l===4).length,o=dl(s,a);return{order:[...e],trio:!0,seed:n,line:o,remark:Fs(s,a),typingLanguage:kt,correct:t.correct,accuracy:t.accuracy}}return{press:i,record:r,settlePendingSwitch:t.settlePendingSwitch,cancel:t.cancel,session:t.session,remove:t.remove,get active(){return t.active},get selected(){return t.selected},get prefix(){return t.selected?t.session(t.selected).typedRomaji():""},get count(){return e.length},get correct(){return t.correct},get misses(){return t.misses},get pending(){return t.pending},get accuracy(){return t.accuracy}}}const Y_={calm:'<g transform="rotate(-18 16 16)" fill="#f1673f"><path d="M11 16Q5 9 1 10L4 16 1 22Q7 22 11 16M9 16Q18 2 29 14Q32 17 27 20Q18 26 9 16"/><path d="M14 12L16 7L23 10M14 20L15 25L21 21"/><circle cx="24" cy="15" r="1.7" fill="#fff"/></g>',trial:'<g transform="rotate(35 16 16)"><path d="M16 18V31" stroke="#50964f" stroke-width="4.5" stroke-linecap="round"/><circle cx="16" cy="11" r="9" stroke="#78b844" stroke-width="3.4" fill="#f8fff3"/><path d="M11 10Q12 6 16 6" fill="none" stroke="#bedb96" stroke-width="2"/></g>',gear:'<g stroke="#488694" fill="none"><circle cx="16" cy="16" r="9" stroke-width="5"/><path stroke-width="4.7" d="M16 2V8M16 24V30M2 16H8M24 16H30M6 6L10 10M22 22L26 26M26 6L22 10M10 22L6 26"/></g>',account:'<g stroke="currentColor" stroke-width="2.6" fill="none"><circle cx="16" cy="10" r="6"/><path d="M5 28C5 15 27 15 27 28Z"/></g>',next:'<path d="M12 8L20 16L12 24" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},$_=n=>'<svg viewBox="0 0 32 32" aria-hidden="true">'+Y_[n]+"</svg>",ir=Object.fromEntries(Object.entries(Kn.rules).map(([n,e])=>{const[t,i]=D.levels[n];return[n,{name:t,paper:i,...e}]}));function j_(n){const e=ir[n];let t=0,i=3,r=0;function s(o,l,c){if(t>=1)return!1;const u=c-r;return r=c,t=Math.min(1,t+Math.max(0,u)*e.penalty+(l?o/(e.seconds*(2+l)):0)),t<1?!1:(i--,!0)}function a(o=r){t===1&&i>0&&(t=0,r=o)}return{soak:s,replace:a,get left(){return i},get wear(){return t}}}const K_={calm:[11,739,277],trial:[287,753,232],gear:[520,755,235],account:[781,753,232],next:[1034,765,210],music:[11,1010,231],brook:[247,1009,233],speaker:[486,1007,240],replay:[750,1013,222],house:[995,1007,245]},zc={download:[15,636,290],heart:[324,625,310],how:[645,629,297],close:[946,635,297],camera:[10,934,313],album:[329,934,311],star:[639,942,287],turtle:[929,933,313]},Z_=["like","liked","bookmark","marked","share","link","search","filter","start","pause","skip","note","dawn","noon","dusk","night"];function wt(n){const e=Z_.indexOf(n);if(e>=0)return'<i class="gem gem-action gem-'+n+'" aria-hidden="true" style="background-position:'+100*(e%4)/3+"% "+100*Math.floor(e/4)/3+'%"></i>';const[t,i,r]=K_[n]??zc[n];return'<i class="gem '+(zc[n]?"gem-aux ":"")+"gem-"+n+'" aria-hidden="true" style="background-size:'+125400/r+"%;background-position:"+100*t/(1254-r)+"% "+100*i/(1254-r)+'%"></i>'}const pn=Ze||["127.0.0.1","localhost","[::1]"].includes(location.hostname)&&!/(^|\/)pochan(-check)?\.html$/.test(location.pathname),$t=new Map,ji=new Map;let In=Promise.resolve();const Cr=new Map;async function Un(n){const e=Ze?await lu({...n,token:Te.token}):await fetch("/api/pochan-wall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...n,token:Te.token}),signal:AbortSignal.timeout(5e3)});if(!e.ok)throw Object.assign(Error("wall unavailable"),{status:e.status});return e.json()}const pl=Ze?"kingyo-cloud-profile-v1":"kingyo-wall-profile-v1";let yi;try{yi=JSON.parse(localStorage.getItem(pl))}catch{}function hf(){return yi?.token===Te.token?yi.name!==Te.name:Te.album.some(n=>n.shown&&n.record.id)}function Pr(){pn&&(In=In.then(async()=>{const{token:n,name:e}=Te;if(!hf())return;const t=[];if(!Ze&&yi?.token!==n)for(const{shown:i,record:r}of Te.album){if(!i||!r.id)continue;const{id:s,stamp:a,seed:o}=r;t.push({id:s,stamp:a,seed:o})}try{for(let i=0;i<Math.max(1,t.length);i+=500)await Un(Ze?{op:"profile",name:e}:{op:"profile",name:e,legacy:t.slice(i,i+500)});yi={token:n,name:e},localStorage.setItem(pl,JSON.stringify(yi))}catch{}}))}function Q_(n){return Hh(n)?(Pr(),!0):!1}pn&&(Pr(),window.addEventListener("online",()=>{Pr(),ml()}),window.addEventListener("storage",n=>{if(n.key===pl)try{yi=JSON.parse(n.newValue)}catch{}}));function J_(n,e){!Ze||!e||(In=In.then(()=>Un({op:"start",id:n,level:e})).catch(()=>{}))}const df="kingyo-pending-v1/";function Co(n){return df+n.id}function ml(){for(const n of Cr.values())gl(n)}const ya=new Set;function Po(n){const e=Te.album.find(t=>t.record.id===n);e&&(e.shown=!1,Fn()),$t.delete(n),Lr.delete(n),ji.delete(n),Cr.delete(n);try{localStorage.removeItem(df+n)}catch{}}async function e1(n,e){if(!Ze)throw Error("offline");if(await In,e)return Un({op:"flag",id:n,reason:e});(await Un({op:"withdraw",id:n})).retired&&Po(n)}function gl(n){if(!(!pn||ya.has(n.id))){if(Ze)try{localStorage.setItem(Co(n),"1")}catch{}ya.add(n.id),In=In.then(async()=>{try{const e=Ze?{...n,name:Te.name}:n;if((await Un({op:"post",record:e}))?.retired)return Po(n.id);if(Cr.delete(n.id),Ze)try{localStorage.removeItem(Co(n))}catch{}}catch(e){Ze&&[400,413,422].includes(e.status)?Po(n.id):Cr.set(n.id,n)}finally{ya.delete(n.id)}})}}if(Ze)try{for(const{record:n,shown:e}of Te.album)e&&localStorage.getItem(Co(n))==="1"&&gl(n)}catch{}function t1(n){const{id:e,stamp:t,seed:i,phase:r,level:s,name:a,correct:o,accuracy:l,fish:c,language:u,practice_length:h}=n,p=Array.from(c,Number);return{id:e,stamp:t,seed:i,phase:r,level:s,name:a,correct:o,accuracy:l,order:p,trio:!0,typingLanguage:u,practiceLength:h,remark:Fs(p.length,p.filter(m=>m===4).length)}}let ws=!1;const Lr=new Map,Bc=n=>Lr.get(n),n1=n=>Lr.has(n);let Ma=0;async function pf({sort:n="new",page:e=0,mine:t=!1,id:i,trialOnly:r=!1}={}){if(!pn)return!0;const s=++Ma;Pr(),ml(),await In;try{if(Ze){const a=await Un(i?{op:"find",id:i}:t?{op:"album"}:{op:"list",sort:n,page:e,trialOnly:r});if(s!==Ma)return!1;i?$t.delete(i):$t.clear(),i||Lr.clear(),ws=!t&&!i&&a.length===20&&e<500;for(const o of a)i||Lr.set(o.id,Date.parse(o.posted_at)),t||$t.set(o.id,t1(o)),i||ji.set(o.id,{liked:o.liked,count:t?o.count:o.likes})}else{const a=await Un({op:"list"});$t.clear();for(const o of a.records)$t.set(o.id,o);ji.clear();for(const o of a.hearts)ji.set(o.id,o)}return!Cr.size&&!hf()}catch{return Ze&&s===Ma&&($t.clear(),ws=!1),!1}}function Lo(n){const e=Te.likes.includes(n);return ji.get(n)??{liked:e,count:Number(e)}}async function i1(n){const e=!Lo(n).liked;if(pn&&!n.startsWith("memory/")&&!(Ze&&n.startsWith("trio/"))){const i=await Un({op:"like",id:n,liked:e});ji.set(n,i)}const t=Te.likes;if(Te.likes=e?[...new Set([...t,n])]:t.filter(i=>i!==n),!Fn())throw Te.likes=t,Error("local storage full")}async function r1(n,e){return Pr(),ml(),await In,(await Un({op:"ranking",level:n,typingLanguage:e})).scores}const Xi=[[.66,.354,.502,54,-12,16,0],[.228,.542,.37,141,-9,-18,0],[.334,.79,.37,85,-19,-18,0],[.44,.491,.31,47,5,29,.006],[.731,.641,.343,157,7,-21,.002],[.496,.81,.326,145,-9,7,.005],[.385,.186,.3,144,-8,-39,.004],[.804,.445,.26,36,28,61,.016],[.199,.707,.29,144,12,-4,.022],[.534,.091,.278,22,-17,10,.004],[.17,.403,.3,134,-17,-52,.01],[.58,.59,.3,123,9,-17,.012],[.872,.761,.34,27,-3,11,.012],[.309,.369,.311,54,-11,-18,.012],[.636,.837,.33,21,10,29,0],[.671,.115,.294,50,4,6,.008],[.41,.692,.27,19,17,39,.028],[.765,.216,.242,136,8,-42,.021],[.153,.899,.29,164,14,-13,.012],[.471,.314,.255,144,14,-26,.048],[.1,.602,.28,121,8,-63,.012],[.824,.565,.27,16,36,22,.023],[.335,.124,.26,33,5,12,.015],[.53,.924,.31,15,-12,-23,.019],[.406,.91,.29,134,21,34,.026],[.361,.526,.239,182,27,15,.058],[.875,.91,.3,38,11,26,.021],[.475,.433,.243,120,-13,-18,.05],[.695,.758,.29,17,-4,17,.032],[.543,.72,.29,16,31,-52,.04],[.239,.241,.23,148,-1,-41,.026],[.77,.836,.3,162,25,-8,.038],[.9,.604,.3,73,16,56,.024],[.128,.77,.26,145,-15,43,.034],[.328,.64,.25,132,30,-32,.05],[.604,.5,.272,32,15,27,.024]],tn=Xi.length,s1={0:[.588,.392,.589,87,-10,-11,0],1:[.249,.452,.422,98,-13,23,0],2:[.391,.765,.401,128,3,-29,0],3:[.405,.475,.305,24,-8,61,.019],4:[.754,.65,.332,126,4,-31,.005],5:[.61,.835,.349,77,-17,25,.005],6:[.409,.153,.321,128,-14,-165,.006],7:[.846,.45,.33,61,-6,25,.007],8:[.226,.65,.303,138,12,51,.013],9:[.576,.077,.29,158,14,-12,.009],10:[.109,.39,.286,121,-11,-68,.008],11:[.566,.648,.308,86,-10,-19,.006],12:[.866,.716,.291,37,-3,58,.013],13:[.26,.219,.282,45,13,35,.011],14:[.74,.79,.31,36,7,4,0],15:[.729,.165,.298,40,10,-27,.011],16:[.323,.624,.31,26,-5,-24,.032],17:[.837,.276,.29,80,-2,-40,.012],18:[.24,.844,.29,139,12,-14,.007],19:[.473,.285,.262,123,20,33,.064],20:[.099,.563,.286,55,3,-76,.021],22:[.292,.137,.261,21,-7,41,.014],23:[.476,.934,.31,41,-14,-13,.014],24:[.343,.86,.265,143,15,41,.018],25:[.353,.559,.257,173,26,12,.067],26:[.758,.871,.24,48,4,25,.024],29:[.521,.78,.275,44,18,47,.049],32:[.898,.502,.288,117,8,98,.021]},Hc=[[.346,.32,.55,77,12,38,0],[.576,.6,.51,91,4,164,0],[.69,.251,.415,105,19,48,0],[.21,.55,.35,148,16,-52,.01],[.431,.773,.403,47,20,36,0],[.73,.746,.38,96,-13,-35,.005],[.47,.19,.3,72,8,-97,.004],[.836,.395,.34,74,9,-53,0],[.263,.78,.35,114,6,-17,.01],[.48,.451,.34,118,-4,44,0],[.12,.41,.28,81,-4,113,0],[.799,.58,.273,103,21,10,.01],[.626,.837,.31,122,-4,-67,0]],mf=D.species;function vl(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}const a1=vl(9417),nn=[64,24,15,10,4,9,2].flatMap((n,e)=>Array(n).fill(e));for(let n=nn.length-1;n>0;n--){const e=Math.floor(a1()*(n+1));[nn[n],nn[e]]=[nn[e],nn[n]]}for(const[n,e]of[0,2,0].entries()){const t=nn.indexOf(e,n);[nn[n],nn[t]]=[nn[t],nn[n]]}const Do={3:{order:[0,2,0],score:180,accuracy:96.4,seed:35,line:D.lines.bag},128:{order:nn,score:12840,accuracy:97.8,seed:2048,line:D.lines.business}},gf={...Do,60:{score:6040,accuracy:97.8,line:D.lines.second},200:{score:20040,accuracy:97.8,line:dl(200)}},Vc=Object.fromEntries([3,60,128,200].map(n=>[n,{...gf[n],order:Array(n).fill(0),seed:35,redOnly:!0}])),vf=n=>Array.from({length:n},(e,t)=>t%49===2?4:t%5===1?2:0),o1=vf(200),l1=Object.fromEntries([3,60,128,200].map(n=>[n,{...gf[n],order:o1.slice(0,n),seed:35,trio:!0}]));function c1(n){return l1[n]??{order:vf(n),seed:35,trio:!0,line:dl(n),sample:!0}}const Sa=24,Dr={0:"calm",2:"moor",4:"terrapin"},Nn=n=>Math.max(0,Math.min(1,n)),Oe=n=>Nn(n)**2*(3-2*Nn(n));function _f(n){return!n||n>=tn?0:n<=Sa?1/0:3*(1-Oe((n-Sa)/(tn-Sa)))}function xf(n,e,t){if(n<=e||t>=tn||!t)return n;const i=_f(t),r=Math.min(n-e,i),s=r*(1-r/(2*i)),a=1-.63*Oe((t-10)/15),o=Math.min(.5,i),l=Math.min(o,s);return e+a*s+(1-a)*l*(1-l/(2*o))}const yf=n=>Oe((n-128)/72);function _l(n,e){if(n<3)return .48+n*.52;const t=1.86*((n-2)/(e-3))**.51;if(e>=18)return 1.52+t;const i=1.86*(1-(1-.45/1.86)**(n-2));return 1.52+i+(t-i)*Oe((e-8)/10)}const u1=[[6,.635,.337,.421,"puff",0],[4,.589,.088,.193,"turtle",.05],[6,.856,.64,.178,"side",.15],[0,.319,.807,.203,"agh",-.21],[2,.173,.677,.189,"black",-.09],[2,.32,.137,.161,"black",.1],[1,.49,.862,.201,"white",.22],[3,.502,.721,.155,"gold",-.22],[0,.412,.637,.158,"gasp",-.31],[5,.708,.684,.232,"loach",.25],[5,.269,.277,.21,"loach",-.19],[3,.304,.393,.141,"gold",-.15],[0,.609,.819,.162,"squish",-.33],[1,.823,.841,.181,"white",-.12],[0,.132,.86,.141,"gasp",.06],[0,.709,.929,.139,"up",.12],[1,.25,.537,.148,"sarasa",.2],[0,.76,.657,.126,"gasp",-.25],[0,.093,.515,.14,"up",-.44],[1,.788,.19,.128,"sarasa",.55],[0,.413,.094,.109,"gasp",.03],[0,.29,.925,.124,"profile",-.24],[0,.451,.473,.135,"squish",.09],[0,.383,.38,.143,"profile",-.44],[0,.562,.617,.129,"gasp",.51],[0,.475,.942,.137,"profile",.07]],f1=[[0,.641,.238,.41,"model0",.05],[2,.311,.48,.376,"curious",.17],[0,.627,.736,.419,"up",-.08]],h1=Xi.map(([n,e,t],i)=>[0,n,e,t,i<3?"swimmer":"school",0,1]),ba=240;function d1(n){if(n.length<=ba)return n;const e=n.slice(0,tn),t=(n.length-tn-1)/(ba-tn-1);for(let i=0;i<ba-tn;i++)e.push(n[tn+Math.round(i*t)]);return e}function p1(n){const e=mf.map(()=>[]);n.forEach((i,r)=>e[i].push(_l(r,n.length)));const t=i=>e.map(r=>{let s=0,a=r.length;for(;s<a;){const o=s+a>>>1;r[o]<=i?s=o+1:a=o}return s});return t.ids=e.flatMap((i,r)=>i.length?[r]:[]),t.first=e.map(i=>i[0]),t}function Mf({order:n,seed:e,redOnly:t=!1,trio:i=!1}){(i||t)&&(n=d1(n));const r=t||i,s=n.length,a=vl(e),o=n.map((p,m)=>({id:p,i:m,at:_l(m,s),phase:a()*Math.PI*2}));if(r&&e!==35)for(const p of o)p.offset=.64*Math.sin(p.phase);const l=r?h1:s===3?f1:u1;for(const[p,[m,g,v,d,f,x,S]]of l.entries()){const M=r?o[p]:o.find(R=>R.id===m&&!R.key);M&&Object.assign(M,{x:g,y:v,width:d,key:f,angle:x,layer:500-p+(m===4?2:0),flip:S??(["up","squish","profile","loach"].includes(f)?-1:1)})}const c=[["model0","model1","model2","profile","up","calm","pout","model1","gasp","calm","profile"],["sarasa","white"],["black","curious"],["gold"],["turtle"],["loach"],["side"]],u=o.filter(p=>!p.key);if(r)for(let p=u.length-1;p>0;p--){const m=Math.floor(a()*(p+1));[u[p],u[m]]=[u[m],u[p]]}const h=Math.max(1,Math.round(Math.sqrt(u.length*.78)));if(u.forEach((p,m)=>{const g=Math.floor(m*h/u.length),v=Math.ceil(g*u.length/h),d=Math.ceil((g+1)*u.length/h)-v,f=(g+.45+.56*(a()-.5))/h,S=.5+(.71+.29*Math.sqrt(1-(1-f)**4))*((m-v+.5+.68*(a()-.5))/d-.5),M=i&&p.id===2?["moorSide","moorGasp","moor"]:i&&p.id===4?["terrapin"]:c[p.id],R=M[Math.floor(a()*M.length)],P=(.142+a()*.056)*(p.id===5?1.32:r?1.64:1.045);Object.assign(p,{x:S,y:f,width:P,key:R,angle:a()*1.35-.59,flip:a()<.5?1:-1,layer:r?a()*300:g*12+a()*15})}),r&&u.length){const p=u.map(({x:g,y:v})=>({x:g,y:v,d:1})),m=u.slice().sort((g,v)=>g.i-v.i);for(const g of m){const v=p.reduce((d,f)=>d.d*(.45+d.y)>f.d*(.45+f.y)?d:f);g.x=v.x,g.y=v.y;for(const d of p)d.d=Math.min(d.d,(d.x-g.x)**2+.35*(d.y-g.y)**2)}}return o.sort((p,m)=>p.layer-m.layer)}function Sf(n){const{position:e,normal:t}=n.attributes,i=e.array,r=t.array,s=n.index.array;r.fill(0);for(let a=0;a<s.length;a+=3){const o=3*s[a],l=3*s[a+1],c=3*s[a+2],u=i[c]-i[l],h=i[c+1]-i[l+1],p=i[c+2]-i[l+2],m=i[o]-i[l],g=i[o+1]-i[l+1],v=i[o+2]-i[l+2],d=h*v-p*g,f=p*m-u*v,x=u*g-h*m;r[o]+=d,r[o+1]+=f,r[o+2]+=x,r[l]+=d,r[l+1]+=f,r[l+2]+=x,r[c]+=d,r[c+1]+=f,r[c+2]+=x}for(let a=0;a<r.length;a+=3){const o=r[a],l=r[a+1],c=r[a+2],u=1/(Math.sqrt(o*o+l*l+c*c)||1);r[a]*=u,r[a+1]*=u,r[a+2]*=u}t.needsUpdate=!0}const m1=[[.04,.78,.153,.258,.66,.381,.645,.15,68,-15,-.29,.34,1.2,.034,.03],[2.99,.84,.217,.495,.25,.527,.444,-.17,119,-8,.37,.11,.16,.008,.52],[-.53,.91,.207,.743,.381,.794,.464,-.22,96,-18,.12,.39,1.2,.048,.17]],bn=(n,e,t)=>n+(e-n)*t,Ea=Math.PI/180;function xl(n){return{notice:Oe((n-4)/21),crowd:Oe((n-11)/61),crush:Oe((n-61)/67)}}function bf(n,e,t,i=0){const[r,s,a,o,l,c,u,h,p,m,g,v,d,f,x]=m1[n],{notice:S,crowd:M,crush:R}=xl(t),P=Math.max(0,e),C=P*s+i,L=r+C+.12*Math.sin(C*2),w=Math.sin(L),_=n*2.8+i+5.5*P+.51*Math.sin(2.7*P),T=.36*S+.41*M+.23*R,N=.17*S+.33*M+.5*R,k=1-T,H=L+Math.atan2(Math.sin(p*Ea-L),Math.cos(p*Ea-L))*T,U=Oe(e/.47),I=.5-a*w,G=o+.042*Math.sin(C*1.7+n*1.4)+.016*Math.cos(_*.52);return{x:bn(.5,bn(I,l,T),U),y:bn(.02,bn(G,c,T),U)+.062*Math.sin(P*11)*Math.exp(-4*P)*k,width:bn(.326+.035*Math.cos(L)+.012*n,u,.28*M+.72*R),angle:bn(-.12*Math.cos(C*1.7+n*1.4)+.032*Math.sin(_),h,T),yaw:H,pitch:bn(9+5*Math.sin(C),m,T)*Ea,phase:_,curve:k*(.16+1.26*w*w)+(n===0?-.86:.37)*R,power:k*(.53+.22*Math.cos(C*2)),tone:x,alert:N,gazeX:g*(.6*S+.4*R),gazeY:v*(.73*S+.27*R),lid:bn(1.22,d,.68*M+.32*R),gap:bn(.0025+.0015*Math.sin(_),.0065,S)+(f-.0065)*(.28*M+.72*R),frown:.001+.009*M+.007*R,fan:_*1.15,spread:R}}const mi=Math.PI/180,et=(n,e,t)=>n+(e-n)*t,Ef=(n,e)=>-.36*n*n-.48*e*e,wf=n=>.25*Oe((n-10)/55)+.42*Oe((n-52)/85)+.33*Oe((n-120)/80),Tf=[[-.178,.108],[-.013,.144],[.146,.111],[.266,.066]],g1=[[-.199,.112],[-.005,.172],[.154,.202],[.302,.128]],v1=[[-.186,.136],[-.018,.165],[.124,.116],[.223,.063]];function _s(n){const e=Math.cos(n.yaw),t=Math.sin(n.yaw)*Math.sin(n.pitch),i=Math.cos(n.angle),r=Math.sin(n.angle);n.dx=e*i+t*r,n.dy=t*i-e*r,n.dz=-Math.sin(n.yaw)*Math.cos(n.pitch);const s=n.id===4?g1:n.id===2?v1:Tf;for(let a=0;a<s.length;a++){const[o,l]=s[a],c=n.hull[a],u=o*n.width;c.x=u*n.dx,c.y=u*n.dy,c.z=u*n.dz,c.r=l*n.width}}function Gc(n,e,t){const i=e*.476;let r=1;for(const s of n.hull){const a=s.r*(1-.12*t);n.y=Math.max(-i+a-s.y,Math.min(i-a-s.y,n.y));const o=Nn(.5-(n.y+s.y)/e),l=.452-.174*(1-o)**3.4,c=.482*Math.sqrt(Math.max(.1,1-((o-.446)/.566)**2)),u=et(l,c,n.excess);n.x=Math.max(-u+a-s.x,Math.min(u-a-s.x,n.x)),r=Math.min(r,Ef(n.x+s.x,n.y+s.y)-s.z-a)}n.z=Math.min(n.z,r+t*n.width*.051)}function _1(n,e,t){if(Math.abs(n.x-e.x)>(n.width+e.width)*.36||Math.abs(n.y-e.y)>(n.width+e.width)*.36)return;let i=0,r,s,a,o,l;for(const h of n.hull)for(const p of e.hull){const m=n.x+h.x-e.x-p.x,g=n.y+h.y-e.y-p.y,v=n.z+h.z-e.z-p.z,d=(h.r+p.r)*(1.06-.135*t),f=m*m+g*g+v*v;if(f>=d*d)continue;const x=Math.sqrt(f)||1e-4;d-x<=i||(r=m/x,s=g/x,a=v/x,i=d-x,o=h,l=p)}if(!i)return;const c=.81*i/(n.mass+e.mass),u=(h,p,m)=>{h.x+=r*m,h.y+=s*m,h.z+=a*m;const g=(p.y*r-p.x*s)*m/(h.width*h.width);h.angle+=Math.max(-.043,Math.min(.043,g*3.6)),h.contact+=Math.abs(m)/h.width};u(n,o,c*e.mass),u(e,l,-c*n.mass)}function x1(n,e,t,i,r){const{i:s,land:a}=n,[o,l,,c,u,h]=r,p=1-Oe((i-5)/20),m=(.73+.13*Math.cos(s*7.1))*(e.id===4?.68:1)*Math.max(0,n.age),g=m+s*2.42+.45*Math.sin(e.phase)+.12*Math.sin(m*2),v=[.25,.49,.75,.36,.64,.81,.19,.46,.61][s%9],d=.174+.039*Math.sin(s*4),f=Math.sin(g),x=Math.cos(g),S=.082*Math.sin(s*2.8)-d*f,M=v+.052*Math.sin(m*1.65+e.phase),R=.066*Math.sin(n.phase*.47);n.x=a*et(o-.5+.012*f,S,p),n.y=t*et(.49,.5-et(l+.012*x,M,p),a),n.angle=et(h*mi+.034*x,R-.11*Math.cos(m*1.65+e.phase),p),n.pitch=et(u*mi,.12+.08*f,p);const P=Math.PI/2-1.53*Math.tanh(2.6*x);n.yaw=et(c*mi+.06*f,P,p),n.power*=.31+.69*p,n.stroke=.15+.85*p,n.depthBias=p*(.032+.028*f)}function y1(n,e,t,i,r=1){const s=n.length>=4&&n.length<Xi.length,a=wf(t),{notice:o,crowd:l,crush:c}=xl(t),u=yf(t),h=Oe((.85-r)/.31),p=Oe((.54-r)/.135),m=[];for(const v of n){const d=v.i,f=e-v.at;if(d>=Xi.length||f<-.46)continue;const x=s1[d];let S=u&&x?Xi[d].map(($,ne)=>et($,x[ne],u)):Xi[d];if(h&&Hc[d]&&(S=S.map(($,ne)=>et($,Hc[d][ne],h))),p&&d<3){const $=[[.54,.39,.61,99,-12,161,0],[.315,.649,.49,77,4,42,0],[.79,.58,.52,126,19,-66,0]][d];S=S.map((ne,ge)=>et(ne,$[ge],p))}const[M,R,P,C,L,w,_]=S,T=d<3?bf(d,f,t,v.offset):null,N=Oe(f/.43),k=T?Oe((t-4)/48):N,H=1-a,U=v.phase+Math.max(0,f)*(3.2+.25*Math.sin(v.phase)),I=.036*H*N,G=N*(o*.12+l*.45+c*.43),X=.5+.46*(.5+.5*Math.cos(d*5.2)),J=.003+X*(d%4===0?.028:.012),W=G*X,te=T??{maxAlert:X,maxGap:J,phase:U,fan:U,spread:.19*a,alert:W,tone:.04+.64*(d*.618%1),gap:.003+W*(d%4===0?.028:.012),frown:.001+.014*W,lid:d%7===0?1.2-.95*G:1.2,gazeX:.34*Math.sin(2*d)*G,gazeY:(.19+.24*Math.sin(4*d))*G,curve:.83*Math.cos(d*4)+.64*a*Math.sin(3*d),power:.35*H},ce=P*(.82+.3*a+.045*u),Z={...te,id:v.id,i:d,age:f,land:N,weight:G,excess:u,contact:0,hull:Tf.map(()=>({})),x:et(T?T.x-.5:0,M-.5+I*Math.sin(U),k),y:i*et(T?.5-T.y:.5,.5-R-.18*(1-l)*(1-R)+I*Math.cos(U),k),width:et(T?T.width:.21,ce,k),angle:et(T?T.angle:0,w*mi+.21*H*Math.sin(U),k),yaw:et(T?T.yaw:C*mi,C*mi+.18*H*Math.cos(U),k),pitch:et(T?T.pitch:0,L*mi+.17*H*Math.sin(U),k),mass:d<3?3:1};if(Z.width*=r,s&&x1(Z,v,i,t,S),Z.spread*=1-a*.83,u){const $=[[.013,.021,-.34,-.06,.1],[.056,.011,.02,.29,1.2],[.008,.024,.39,.01,.04]][d];if($){const[ne,ge,be,ye,ie]=$;Z.gap=et(Z.gap,ne,u),Z.frown=et(Z.frown,ge,u),Z.gazeX=et(Z.gazeX,be,u),Z.gazeY=et(Z.gazeY,ye,u),Z.lid=et(Z.lid,ie,u)}else Z.lid=et(Z.lid,[.08,1.2,1.2,.23,1.2][d%5],u),Z.gazeX=et(Z.gazeX,.43*Math.cos(d*5),u),Z.gazeY=et(Z.gazeY,d%3===0||d%5===0?-.22:.36,u)}h&&(Z.gazeX=et(Z.gazeX,.4*Math.sin(d*7+1),h),Z.gazeY=et(Z.gazeY,.34*Math.cos(d*2+1),h),Z.lid=et(Z.lid,d===1||d%4===3?.14:1.2,h),d<3&&(Z.gap=et(Z.gap,[.053,.014,.035][d],h))),p&&d<3&&(Z.lid=et(Z.lid,d===0?.1:1.2,p),Z.gap=et(Z.gap,d===1?.059:.012,p)),v.id===2&&(Z.width*=.94,Z.phase*=.74,Z.fan*=.74),v.id===4&&(Z.width*=.81-.047*a,Z.pitch+=.27+.075*Math.sin(U)*H,Z.y+=.012*H,Z.mass*=1.4),Z.homeX=Z.x,Z.homeY=Z.y,_s(Z),Z.z=1;const ke=Z.x,Ue=Z.y;Gc(Z,i,a),Z.x=ke,Z.y=Ue,Z.z-=_*(1.48-a)+(d<3?.018:.051)*H*H+.06*(1-N),Z.z-=Z.depthBias??0,Z.homeZ=Z.z,m.push(Z)}const g=m.filter(v=>v.land>.12);for(let v=0;v<9;v++){for(const d of g)d.x+=.094*(d.homeX-d.x),d.y+=.094*(d.homeY-d.y),d.z+=(.12+.13*a)*(d.homeZ-d.z),_s(d);for(let d=0;d<g.length;d++)for(let f=d+1;f<g.length;f++)_1(g[d],g[f],a);for(const d of g)Gc(d,i,a)}for(const v of m){const d=Oe((v.land-.12)/.76)*Oe((t-3)/(s?4:10));v.x=et(v.homeX,v.x,d),v.y=et(v.homeY,v.y,d),v.z=et(v.homeZ,v.z,d),v.curve+=Math.sin(v.i*2+1)*Math.min(1,v.contact*3)*d,_s(v)}return m}function M1(n,e,t,i){if(!e||t<=0||t>.16)return;const r=Math.exp(-t*18)*Oe(i/.29);for(const s of n){const a=e[s.i];if(!a)continue;const o=r*Oe((s.land-.34)/.65);for(const l of["x","y","z","angle","contact","curve"])s[l]=et(s[l],a[l],o);_s(s)}}const S1=`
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
`,b1=`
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
`;function E1(n,e,t,i,r){const s=new al({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),a=new Us(-.5,.5,1,-1,.01,5);a.position.z=2;const o=new Gu,l=new Map,c=`
    varying vec3 contact;
    varying vec3 point;
    uniform float opacity,pressure,panic,waterShade;
  `+t.replace("gl_FragColor=vec4(c,a);",b1);function u(S){const M=new Yn;M.matrixAutoUpdate=!1,o.add(M);const R={value:Array.from({length:18},()=>new mt(4,4,4,0))};if(S.id===4){const N=fl();return N.material.defines={BAG:1},Object.assign(N.material.uniforms,{neighbours:R,pressure:{value:0}}),M.add(N),{group:M,uniforms:N.material.uniforms}}const P=S.id===2?e:n,C=P.clone(),L=r(.003,0),w={waterShade:{value:1},tone:{value:0},alert:{value:0},lid:{value:1},gaze:{value:new tt},strain:{value:new q},panic:{value:0},blend:{value:0},stroke:{value:new tt},fold:{value:0},pressure:{value:0},opacity:{value:1},lengthScale:{value:1},neighbours:R},_=S.i>=3;if(_){const N={phase:S.i*1.7,curve:.83*Math.cos(S.i*4),power:.32,alert:0},k={...N,curve:N.curve+.64*Math.sin(3*S.i),power:0,spread:.1,alert:S.maxAlert};i(C,N,P);const H=i(P.clone(),k,P),U=r(S.maxGap,.001+.014*S.maxAlert);for(const[I,G]of[[C,H],[L,U]])I.setAttribute("packedPosition",G.attributes.position),I.setAttribute("packedNormal",G.attributes.normal)}const T=new Lt({vertexShader:S1,fragmentShader:c,defines:{CROWDED:1,..._?{BLEND_POSES:1}:{},...S.id===2?{MOOR:1}:{}},uniforms:w,side:Nt,transparent:!0,forceSinglePass:!0});return M.add(new gt(C,T),new gt(L,T)),{group:M,base:P,body:C,lips:L,uniforms:w,material:T}}const h=new vt().makeTranslation(-.28,0,0),p=new vt,m=new q,g=new q,v=new Array(6),d=new Float64Array(6);let f,x;return(S,M,R,P,C,L,w=1)=>{const _=wf(R),T=.78,N=Math.round(C*T);(s.domElement.width!==C||s.domElement.height!==N)&&s.setSize(C,N,!1),a.top=T/2,a.bottom=-T/2,a.updateProjectionMatrix();const k=y1(S,M,R,P,w);M1(k,f,M-x,L),f=k,x=M;const H=[],U=[];for(const I of l.values())I.group.visible=!1;for(const I of k){const{i:G,yaw:X,pitch:J,width:W,angle:te,land:ce,age:Z}=I,ke=G+"-"+I.id;l.has(ke)||l.set(ke,u(I));const{group:Ue,base:$,body:ne,lips:ge,uniforms:be,material:ye}=l.get(ke);ye&&G>=3&&!!I.stroke!=!!ye.defines.CRUISE&&(I.stroke?ye.defines.CRUISE=1:delete ye.defines.CRUISE,ye.needsUpdate=!0),Ue.visible=!0;const ie=Math.cos(X),Be=Math.sin(X),b=Math.cos(J),Me=Math.sin(J);if(Ue.matrix.set(ie,-Be,0,0,Be*Me,ie*Me,b,0,-Be*b,-ie*b,Me,0,0,0,0,1),Ue.matrix.premultiply(p.makeRotationZ(-te)),Ue.matrix.scale(m.setScalar(W)).multiply(h),Ue.matrix.setPosition(I.x+Ue.matrix.elements[12],I.y+Ue.matrix.elements[13],I.z+Ue.matrix.elements[14]),Ue.matrixWorldNeedsUpdate=!0,be.gaze.value.set(I.gazeX,I.gazeY),be.lid.value=I.lid,be.alert.value=I.alert,be.opacity.value=Oe(Z/.145),be.pressure.value=_,_>.14&&ce>.93){let le=0,oe=0,ee=0;for(const Ne of I.hull.slice(0,3)){const V=I.x+Ne.x,Se=I.y+Ne.y,De=Oe(((I.z+Ne.z+Ne.r-Ef(V,Se))/W+.018)/.07);le+=V*De,oe+=Se*De,ee+=De}ee>0&&U.push({i:G,x:le/ee,y:oe/ee,r:W*.149,angle:Math.atan2(-I.dy,I.dx),intensity:_*Oe(ee/.98),span:Math.hypot(I.dx,I.dy)})}v.fill(null),d.fill(1/0);for(const le of k){if(le===I||le.land<=.4)continue;const oe=(I.x-le.x)**2+(I.y-le.y)**2+(I.z-le.z)**2;if(oe>=d[5])continue;let ee=5;for(;ee>0&&oe<d[ee-1];)v[ee]=v[ee-1],d[ee]=d[ee-1],ee--;v[ee]=le,d[ee]=oe}for(let le=0;le<18;le++){const oe=be.neighbours.value[le],ee=v[Math.floor(le/3)];if(!ee){oe.set(4,4,4,0);continue}const Ne=ee.hull[le%3];oe.set(ee.x+Ne.x,ee.y+Ne.y,ee.z+Ne.z,Ne.r)}if(I.id===4){be.phase.value=I.phase,ce>.8&&_>.08&&(g.set(-.058+.048*I.alert,0,.009+.033*I.alert).applyMatrix4(Ue.matrix),H.push({x:g.x,y:g.y,phase:S[G].phase,side:ie>0?-1:1,lead:!0,amount:Nn(_*1.85)}));continue}be.waterShade.value=I.stroke?1-.77*I.stroke:S.length===3?.16:1,be.tone.value=I.tone,be.lengthScale.value=W,be.strain.value.set((G===0?.154:.065)*I.excess,(G===0?.14:.05)*I.excess,(G<3?0:G%3===0?.54:.21)*I.excess),be.panic.value=I.excess*(G===1?.57:G%3===0?.14:.29),be.stroke.value.set(I.phase,I.stroke??0),be.blend.value=I.weight??0,be.fold.value=Math.sin(I.i*2+1)*Math.min(1,I.contact*3)*ce,G<3&&(i(ne,I,$),r(I.gap,I.frown,ge)),(G<3||G===5||G===9||G===13)&&ce>.8&&_>.08&&(g.set(-.019,0,-.009).applyMatrix4(Ue.matrix),H.push({x:g.x,y:g.y,phase:S[G].phase,side:ie>0?-1:1,lead:G<3,amount:Nn(_*1.85)}))}return s.render(o,a),{canvas:s.domElement,height:T,streams:H,patches:U}}}const Af=`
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
`,Io=`
  ${lf}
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
`;function Mi(n,e,t){const i=t?.attributes.position.array??[],r=[],s=[],a=[],o=40;for(let c=0;c<=14;c++){const u=(c-5)/9,h=c<=5?c/5:1+.42*u;for(let p=0;p<=o;p++){const m=2*Math.PI*p/o,g=Math.cos(m),v=Math.sin(m),d=-.006+.013*g*g*h*h+.006*Math.max(u,0),f=n*.89*h+(c>5?.009*u:0),x=(c*(o+1)+p)*3;if(i[x]=d-(c>5?.012*Math.sin(u*Math.PI):0),i[x+1]=(.024+n*.32)*g*h,i[x+2]=-.007+f*v-e*g*g*h,t)continue;r.push(h,p/o),s.push(c<5?7:6);const S=s.length-1;p&&c&&a.push(S-o-2,S-1,S,S-o-2,S,S-o-1)}}if(t)return t.attributes.position.needsUpdate=!0,Sf(t),t;const l=new gn;return l.setIndex(a),l.setAttribute("position",new Ct(i,3)),l.setAttribute("uv",new Ct(r,2)),l.setAttribute("part",new Ct(s,1)),l.computeVertexNormals(),l}function Ts(n,e,t){const i=t.attributes.position,{position:r,part:s,uv:a}=n.attributes,o=e.spread??0,l=e.fan??e.phase,c={power:e.power??.68,phase:e.phase,bend:e.curve,spine:new Float32Array(dn*4)};cl(c);for(let u=0;u<r.count;u++){let h=i.getX(u),p=i.getY(u),m=i.getZ(u);const g=a.getX(u),v=a.getY(u),d=Math.sign(p);switch(s.getX(u)){case 0:p*=1+(.035+.19*e.alert)*Math.exp(-((h-.16)**2)/.022),m*=1.02+.1*e.alert;break;case 1:h+=(t.userData.moor?.018:.051)*g*(1-v),m=m*.5+p*(t.userData.moor?.75:1.08),p=.44*p+.041*g*Math.sin(v*3.14)+.038*g*g*Math.sin(e.phase-5+v)*(1-o);break;case 2:{const _=Math.cos(l-g)*(1-o),T=Math.sin(v*Math.PI);p*=1.08+g*(.18*Math.sin(l-g)*(1-o)+(.26+.19*T)*o),m-=g*(.05+.026*v+.037*T+.026*_+.022*o*d+.004*Math.sin(24*v)),h-=g*(.037*_+.08*o);break}case 3:m-=g*.076;break;case 4:{const _=t.userData.moor,T=_?.057+.015*e.alert:.026+.025*e.alert;h=.085-.018*e.alert+T*Math.sin(Math.PI*v)*Math.cos(2*Math.PI*g),p=d*((_?.099:.078)+.008*e.alert+T*.94*Math.sin(Math.PI*v)*Math.sin(2*Math.PI*g)),m=.044+.014*e.alert-T*Math.cos(Math.PI*v);break}case 5:m+=.023*v*Math.sin(Math.PI*g);break}const f=Math.min(dn-1.001,Math.max(0,h*(dn-1))),x=Math.floor(f)*4,S=c.spine,M=f%1,R=S[x]+M*(S[x+4]-S[x]),P=S[x+1]+M*(S[x+5]-S[x+1]),C=S[x+2]+M*(S[x+6]-S[x+2]),L=S[x+3]+M*(S[x+7]-S[x+3]),w=Eo.smoothstep(h,.15,.48);r.setXYZ(u,h+w*(R+.28-L*p-h),p+w*(P+C*p-p),m)}return r.needsUpdate=!0,Sf(n),n}const cs={model0:[9,8,.006,.004,.02,.05,1.2,.12],model1:[33,19,.012,.006,-.19,.11,1.2,.46],model2:[52,7,.021,.009,.17,.28,1.2,.68],calm:[12,4,.003,.001,-.05,.02,1.2,0],profile:[-3,13,.003,.001,.04,.03,1.2,0],up:[38,-11,.016,.013,.29,.41,1.2,.8],gasp:[51,-9,.032,.014,-.28,.43,1.2,.96],agh:[87,-6,.042,.009,.04,.39,1.2,1],squish:[69,1,.008,.017,-.32,.01,.11,.93],stare:[68,3,.016,.014,.41,.09,1.2,.89],pout:[27,1,.017,.013,-.31,.22,1.2,.79]};function w1(n){const e=new al({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),t=Es(),i=Es(!0),r=new Us(-1,1,1,-1,.05,8),s=new Lt({vertexShader:Af,fragmentShader:Io,side:Nt,transparent:!0,forceSinglePass:!0,uniforms:{tone:{value:0},gaze:{value:new tt},lid:{value:0},alert:{value:0}}}),a={},o=t.clone(),l=Mi(.003,0),c=new Yn;c.add(new gt(o,s),new gt(l,s));const u=s.uniforms,h={moor:cs.calm,moorSide:cs.model1,moorGasp:cs.gasp},p=Object.entries({...cs,...h});function m(d,f,[x,S,M,R,P,C,L,w]){const _=h[f]?i:t;h[f]&&!s.defines.MOOR&&(s.defines={MOOR:1},s.needsUpdate=!0);const T={phase:d*2.7,curve:Math.sin(d*3.9)*.77,alert:w};u.tone.value=.049+d*.367%1*.8;const N=x*Math.PI/180,k=S*Math.PI/180;r.position.set(-3*Math.sin(N)*Math.cos(k),-3*Math.cos(N)*Math.cos(k),3*Math.sin(k)),r.up.set(0,0,1),r.lookAt(0,0,0),r.updateMatrixWorld();const H=w>.2&&f!=="agh"?[1,.5,0]:[1];let U,I;const G=[];for(const te of H){const ce=te===1?512:256;if(e.domElement.width!==ce&&e.setSize(ce,ce,!1),Ts(o,{...T,alert:w*te},_),Mi(.003+(M-.003)*te,.001+(R-.001)*te,l),u.gaze.value.set(P*te,C*te),u.lid.value=1.2+(L-1.2)*te,u.alert.value=w*te,te===1){const $=new lr,ne=new q;for(const ye of[o,l]){const ie=ye.attributes.position;for(let Be=0;Be<ie.count;Be++)$.expandByPoint(ne.fromBufferAttribute(ie,Be).applyMatrix4(r.matrixWorldInverse))}const ge=$.getCenter(new q),be=$.getSize(new q);U=Math.max(be.x,be.y)*.515,I=Math.min(1,be.y/(2*U)+.024),r.left=ge.x-U,r.right=ge.x+U,r.top=ge.y+U,r.bottom=ge.y-U,r.updateProjectionMatrix()}e.render(c,r);const Z=Math.ceil(ce*I),ke=n(e.domElement,0,(ce-Z)/2,ce,Z),Ue=new q(-.019,0,-.009).project(r);ke.mouth=[Ue.x*.5,-Ue.y*.5],G.push(ke)}const[X,J,W]=G;a[f]={...X,wary:J,calm:W}}function g(){const d=fl();e.setSize(384,384,!1),r.position.set(-1.35,-3,1.42),r.lookAt(.376,0,0),r.left=r.bottom=-.49,r.right=r.top=.49,r.updateProjectionMatrix(),e.render(d,r),a.terrapin=n(e.domElement,0,40,384,304),d.geometry.dispose(),d.material.dispose()}let v;return a.school=(...d)=>(v??=E1(t,i,Io,Ts,Mi))(...d),a.swimmers=T1(e,t,s,r),d=>{e.autoClear=!0;for(const[f,[x,S]]of p.entries())d.has(x)&&!a[x]&&m(f,x,S);return s.defines.MOOR&&(s.defines={},s.needsUpdate=!0),d.has("terrapin")&&!a.terrapin&&g(),e.autoClear=!1,a}}function T1(n,e,t,i){i.up.set(0,0,1);const r=new Yn,s=e.clone(),a=Mi(.003,0);r.add(new gt(s,t),new gt(a,t));const o=t.uniforms,l=new q(.28,0,0),c=new q;let u;return(h,p,m)=>{if(p===128&&u)return u;u=null;const g=p===128?1152:512;n.domElement.width!==g*3&&n.setSize(g*3,g,!1),n.clear();const v=m.map(({at:d,offset:f},x)=>{const S=bf(x,h-d,p,f),{yaw:M,pitch:R,alert:P}=S;Ts(s,S,e),Mi(S.gap,S.frown,a),o.gaze.value.set(S.gazeX,S.gazeY),o.tone.value=S.tone,o.lid.value=S.lid,o.alert.value=P,i.position.set(-3*Math.sin(M)*Math.cos(R),-3*Math.cos(M)*Math.cos(R),3*Math.sin(R)).add(l),i.lookAt(l),i.updateMatrixWorld();const C=1.54-.47*P;return i.left=i.bottom=-C/2,i.right=i.top=C/2,i.updateProjectionMatrix(),n.setViewport(x*g,0,g,g),n.render(r,i),c.set(-.019,0,-.009).project(i),{...S,canvas:n.domElement,sx:x*g,tile:g,w:g/C,mouth:[c.x*C*.5,-c.y*C*.5]}});return p===128&&(u=v),v}}function A1(n,e){const t=e.clone(),i=Mi(.004,0),r=new Lt({vertexShader:Af,fragmentShader:Io,defines:e.userData.moor?{MOOR:1}:{},side:Nt,transparent:!0,forceSinglePass:!0,uniforms:{tone:{value:0},gaze:{value:new tt},lid:{value:1.2},alert:{value:0}}}),s=new Yn;s.visible=!1,s.renderOrder=4;const a=new gt(t,r),o=new gt(i,r);s.add(a,o),n.add(s);function l(c,u,h,p,m,g,v){s.visible=!0;const d=r.uniforms;d.tone.value=c.tone,d.alert.value=v,d.gaze.value.set(-.12,.22);const f=Math.cos(m)>=0?1:-1,x=Math.atan2(Math.sin(m)*f,Math.cos(m)*f);s.rotation.set(-f*g*1.51,g*.56,m-x*g*.89,"ZYX"),s.position.set(u,h,225),s.scale.setScalar(p),a.position.x=o.position.x=-.28-.125*g,Ts(t,{phase:c.phase,fan:c.fan,curve:c.bend*(1-g)+.34*Math.sin(c.phase)*g,power:.42,alert:v},e),Mi(.004+.035*v,.009*v,i)}return{group:s,show:l}}function Rf(n,e,t,i,r){const s=Math.ceil(i*.13),a=document.createElement("canvas");a.width=i+s*2,a.height=r+s*2;const o=a.getContext("2d");return o.shadowColor="#31121678",o.shadowBlur=i*.043,o.shadowOffsetY=i*.035,o.drawImage(n,e,t,i,r,s,s,i,r),{canvas:a,w:i}}let Wc,Xc;async function R1(){const n=new Image;n.src="/cast.png",await n.decode();const e={puff:[32,16,470,326],turtle:[537,76,469,256],side:[1074,69,424,245],black:[37,357,421,301],loach:[513,396,510,211],gold:[1061,352,435,303],sarasa:[48,678,432,318],curious:[1047,675,449,314]},t={};for(const[i,r]of Object.entries(e))t[i]=Rf(n,...r);return t.white=t.sarasa,t}async function Cf(n,e,t=[]){Wc??=w1(Rf);const i=new Set(["calm","profile"]);n&&(i.add("up"),i.add("model0"));for(const s of e)i.add(s.key),n||i.add(Dr[s.id]);if(!n)for(const s of new Set(t))i.add(Dr[s]);const r=Wc(i);return n?(Xc??=R1(),{...r,...await Xc}):r}function rr(n,e,t,i,r,s=0,a=1){const{canvas:o,w:l}=e;if(n.save(),n.translate(t,i),n.rotate(s),n.scale(a*r/l,r/l),e.tile){const{sx:c,tile:u}=e;n.drawImage(o,c,0,u,u,-u/2,-u/2,u,u)}else n.drawImage(o,-o.width/2,-o.height/2);n.restore()}function C1(n,e){for(const t of[25,33])n.beginPath(),n.ellipse(35,38,t,t*.9,-.6,.5,5.9),n.strokeStyle=t===25?"#82c9c9":"#75d9e7",n.lineWidth=t===25?1.5:2.3,n.stroke();rr(n,e.profile,36,37,80,-.78,-1)}const P1={morning:"/river/morning.webp",noon:"/river/noon.webp",sunset:"/river/sunset.webp",night:"/river/night.webp"};async function Pf(n){const e=new Image;e.src=P1[n];try{return await e.decode(),e}catch{return null}}function L1(n,e,t,i){const r=document.createElement("canvas");r.width=e,r.height=t;const s=r.getContext("2d");if(s.fillStyle="#103346",s.fillRect(0,0,e,t),n){const l=Math.max((e+84)/n.width,(t+84)/n.height),c=n.width*l,u=n.height*l;s.save(),s.filter="blur(12px)",s.drawImage(n,(e-c)*(i?.62:.5),(t-u)/2,c,u),s.restore()}const a=s.createLinearGradient(0,0,i?0:e,i?t:0),o=i?[[0,.82],[.19,.79],[.33,.12],[.74,.06],[.84,.79],[1,.9]]:[[0,.74],[.18,.67],[.25,.57],[.42,.04],[.9,.02],[1,.1]];for(const[l,c]of o)a.addColorStop(l,"rgba(5,25,45,"+c+")");return s.fillStyle=a,s.fillRect(0,0,e,t),r}let wa,qc;function D1(n,e,t,i,r){(qc!==r||wa?.width!==e)&&(wa=L1(r,e,t,i),qc=r),n.drawImage(wa,0,0,e,t)}function yl(n){return Nn(Math.log(Math.max(200,n)/200)/Math.log(50))}const As=yl(500),Uo=yl(1e3),Ml=n=>Oe((n-As)/(Uo-As)),ks=n=>Oe((n-Uo)/(1-Uo)),I1=n=>1-.1*n-.125*Oe(n/As)-.294*Ml(n)-.076*ks(n);function U1(n,e){const t=Ml(n),i=ks(n);return{width:1-.065*e-.074*Oe(n/As)+.123*t+.016*i,height:1-.116*t+.116*i,rise:10*n+36*t+8*i}}const Yc=new WeakMap;function N1(n,e,t,i,r,s,a,o){let l=Yc.get(t);if(!l){const u=t.filter(g=>g.i>=tn),h=vl(Math.floor(u[0].phase*1e8)),p=document.createElement("canvas");p.width=640,p.height=448;const m=p.getContext("2d");m.fillStyle="#532d26",m.fillRect(0,0,640,448);for(let g=0;g<88;g++){const v=u[Math.floor(h()*u.length)],d=(g%8+h())*80,f=(Math.floor(g/8)+h())*448/11,x=147+h()*77,S=h()*3.1-1.55;for(const M of[-640,0,640])for(const R of[-448,0,448])d+M<-x*.7||d+M>640+x*.7||f+R<-x*.7||f+R>448+x*.7||rr(m,e[v.key],d+M,f+R,x,S,v.flip)}m.fillStyle="#29192169",m.fillRect(0,0,640,448),l=n.createPattern(p,"repeat"),Yc.set(t,l)}const c=s*(.99-.37*o-.22*Ml(o)-.12*ks(o));n.save(),n.globalAlpha=Oe(o/.24),n.translate(i,r-12),n.scale(c/640,c/640),n.fillStyle=l,n.fillRect(0,0,640*s/c,640*(a+16)/c),n.restore()}function Ta(n,e,t,i,r,s){const a=1-t,o=222*a**3-114*a*a*t-192*a*t*t+138*t**3,l=e+(1e3-e)*(3*.127*a*a*t+3*.654*a*t*t+.843*t**3);n.save(),i&&(n.translate(1e3,0),n.scale(-1,1)),n.translate(o,l),n.rotate(-.06),n.lineCap="round";function c(g,v,d){n.strokeStyle=v,n.lineWidth=d,n.stroke(g)}const u=new Path2D("M-10 25 L-5 5 L6 2 L4 -6 L23 -18 M4 -6 L31 -7 M-5 5 L9 20");c(u,"#167a9677",4),c(u,"#f0ffff",2);const h=new Path2D("M-6 5L1 -10L16 -14L10 -3L12 3L2 8Z");n.fillStyle="#074255c9",n.fill(h),c(h,"#c8fbff",2);const p=Oe(r/.29);if(p>0){let v=function(d){return[3-d*s,-d*s*1.5+d*d*s*1.17]};var m=v;const g=new Path2D;g.moveTo(4,0);for(let d=1;d<=26;d++)g.lineTo(...v(p*d/26));c(g,"#2999b5c9",9),c(g,"#88eafa",6),n.translate(0,-2),c(g,"#f8ffff",2.7),n.translate(0,2);for(let d=0;d<10;d++){const f=(r*1.78+d*.287)%1;if(p<.64+f*.36)continue;const[x,S]=v(.66+f*.62),M=(2.5+1.9*Math.sin(d*6.78))*Math.sin(f*Math.PI)**.45;n.beginPath(),n.ellipse(x+Math.sin(d)*10,S+Math.cos(3*d)*f*37,M*1.55,M,.3-f,0,2*Math.PI),n.fillStyle="#78dcf6",n.fill(),n.strokeStyle="#298fb799",n.lineWidth=1.1,n.stroke(),n.beginPath(),n.arc(x+Math.sin(d)*10-1,S+Math.cos(3*d)*f*37-1,M*.51,0,2*Math.PI),n.fillStyle="#f4ffff",n.fill()}}n.restore()}function Lf(n,e,t,i){!(e>=500)||i<.23||(n.save(),n.globalAlpha=Oe((i-.23)/.14),Ta(n,t,.125,!1,i-.23,e>=1e3?94:76),e>=1e3&&i>.48&&(n.globalAlpha=Oe((i-.48)/.14),Ta(n,t,.18,!0,i-.48,79)),e>=1e4&&i>.67&&(n.globalAlpha=Oe((i-.67)/.14),Ta(n,t,.87,!1,i-.67,59)),n.restore())}function Tn(n,e,t,i,r,s){const a=n.createLinearGradient(e,t,i,r);for(const[o,l]of s)a.addColorStop(o,l);return a}const $c=new Map;function Xe(n,e,t,i,r=1){let s=e;typeof e=="string"&&(s=$c.get(e),s||(s=new Path2D(e),$c.set(e,s))),t&&(n.fillStyle=t,n.fill(s)),i&&(n.strokeStyle=i,n.lineWidth=r,n.stroke(s))}function No(n,e,t=0){const i=1e3-e;n.beginPath(),n.moveTo(222,e),n.quadraticCurveTo(500,e-14,778,e);const r=942-80*t,s=967-277*t,a=924+114*t,o=985+79*t,l=e+i*(.226-.099*t),c=e+i*(.63+.024*t),u=e+i*(.874-.031*t),h=e+i*.965;n.bezierCurveTo(a,l,o,c,r,u),t?n.quadraticCurveTo(954.5-209*t,(u+h)/2+i*.045*t,s,h):n.lineTo(s,h),n.quadraticCurveTo(500,993+28*t,1e3-s,h),t?n.quadraticCurveTo(45.5+209*t,(u+h)/2+i*.045*t,1e3-r,u):n.lineTo(58,u),n.bezierCurveTo(1e3-o,c,1e3-a,l,222,e),n.closePath()}function F1(n,e,t){const i=Tn(n,0,e,0,995,[[0,"#9ce3edf5"],[.22,"#94dceabe"],[.7,"#7ac6d982"],[.96,"#84c6d6aa"],[1,"#cafaff"]]);n.save(),n.globalAlpha=.81+Math.min(.19,t*.005),n.fillStyle=i,n.fillRect(0,0,1e3,1e3);const r=n.createRadialGradient(332,e+114,0,465,e+318,510);r.addColorStop(0,"#f3ffffa1"),r.addColorStop(.6,"#c0f9fc30"),r.addColorStop(1,"#095b8d52"),n.fillStyle=r,n.fillRect(0,0,1e3,1e3),n.fillStyle="rgba(22,76,91,"+Math.min(.42,t*.004)+")",n.fillRect(0,0,1e3,1e3),n.restore()}function k1(n){n.save(),n.translate(500,0);const e=Tn(n,-140,0,140,0,[[0,"#f9ffffda"],[.18,"#96cee391"],[.36,"#ffffffce"],[.55,"#77b1cb80"],[.77,"#dbf5ff94"],[1,"#fcffffed"]]);Xe(n,"M-40 145 C-57 111 -132 71 -144 43 Q-133 13 -90 22 C-43 35 -68 0 -17 14 Q11 29 39 18 Q70 8 85 24 Q122 19 143 48 C124 78 63 107 39 145 Z",e,"#ffffffec",3),Xe(n,"M-142 43 Q-108 13 -69 31 L-25 132 L-101 54 Z M-51 19 Q-23 7 -13 24 L-5 129 Z M39 21 Q68 8 79 30 L15 131 Z","#4289aa40"),Xe(n,"M-123 38 Q-92 24 -80 40 L-42 119 Z M-53 23 L-15 127 L-38 29 Z M55 24 L13 126 L35 28 Z M117 39 L34 129 L101 38 Z","#ffffffbf"),Xe(n,"M-130 40 Q-107 45 -80 60 L-51 121 Z M-8 13 L4 76 L-24 30 Z M34 123 L114 35 L99 62 Z","#ffffff70"),Xe(n,"M-133 44 L-58 122 M-42 23 Q-36 64 -12 121 M-4 29 L4 94 M92 36 Q73 72 44 111",null,"#ffffffa0",2),Xe(n,"M-50 145 Q-38 116 55 130 L59 150 L-52 156Z","#3682a352");const t=Tn(n,0,123,0,158,[[0,"#ad261c"],[.14,"#ff7340"],[.38,"#ff4526"],[.68,"#db3016"],[1,"#951e13"]]);Xe(n,"M-63 146 Q-65 127 -34 126 Q18 118 58 130 Q69 140 61 150 Q6 142 -58 155 Z",t,"#ba321f",2),Xe(n,"M-59 147 Q-15 130 58 145",null,"#a82619",5),Xe(n,"M-50 135 Q-21 125 27 130 M-41 145 Q-17 139 8 140",null,"#ff9f6d",3.5),n.restore()}function O1(n,e,t,i=0){n.save(),n.lineJoin="round",n.lineCap="round";const r=18+e*(.31+.17*t),s=i?(1e3-e)*(.226-.099*i)*59/(146+114*i):(1e3-e)*.226*.405,a=247-201*t,o=500-a,l=500+a,c=new Path2D;c.moveTo(222,e),c.bezierCurveTo(281,e-s,o+27,r+(e-r)*.11,o,r),c.quadraticCurveTo(500,r-24*(1-t),l,r),c.bezierCurveTo(l-25,r+(e-r)*.14,719,e-s,778,e),c.quadraticCurveTo(500,e+13,222,e);const u=Tn(n,222,0,778,0,[[0,"#fcffffb5"],[.15,"#b6e6ec60"],[.46,"#faffff61"],[.71,"#87bdcd4a"],[1,"#eefeffbb"]]);Xe(n,c,u,"#ffffffd9",3.6),n.save(),n.clip(c);for(const f of[-1,1])n.save(),n.translate(500,r),n.scale(f,e-r),Xe(n,"M20 0 Q102 .31 144 1 L213 1 Q162 .33 39 0Z","#4085a323"),Xe(n,"M34 0 Q145 .4 179 1 L161 1 Q117 .36 34 0Z","#ffffff87"),Xe(n,"M11 0 L67 .95 L45 .86Z","#ffffff75"),Xe(n,"M219 1 Q195 .47 34 0 Q214 .46 254 1Z","#ffffffa8"),n.restore();const h=Tn(n,235,e,710,e,[[0,"#fff8"],[.18,"#ffffff09"],[.53,"#ffffff45"],[.94,"#bed5e113"],[1,"#fff8"]]);Xe(n,c,h),n.save(),n.translate(500,r),n.scale(.99,(e-r)/100),Xe(n,"M-24 0 Q-75 18 -84 62 Q-60 32 -24 0 M57 4 Q158 30 194 78 Q162 34 57 4 M-214 91 Q-160 21 -65 15 Q-168 36 -214 91","#fff9"),Xe(n,"M-15 0 L-75 89 L-69 94 Z M20 2 Q40 52 51 60 L62 63 Z M31 0 L115 61 L135 67 Z","#ffffff85"),n.restore(),n.restore(),t<1&&(n.save(),n.globalAlpha=1-t,n.beginPath(),n.ellipse(500,r,a,13,0,0,2*Math.PI),n.fillStyle="#b8e7ed82",n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),n.restore()),t>0&&(n.save(),n.globalAlpha=t,i?(n.translate(500,r),n.transform(1-.12*i,0,-.32*i,r/144,0,0),n.translate(-500,-144)):n.scale(1,r/144),k1(n),n.restore()),No(n,e,i),n.strokeStyle="#4a9dbc80",n.lineWidth=5,n.stroke(),n.strokeStyle="#ecffff",n.lineWidth=2.8,n.stroke(),n.save(),n.clip();const p=Tn(n,0,e,0,1e3,[[0,"#bdf6ff59"],[.062,"#bdf6ff00"],[.64,"#006b8800"],[1,"#117e9729"]]);n.fillStyle=p,n.fillRect(0,0,1e3,1e3);const m=Tn(n,47-38*i,0,954+38*i,0,[[0,"#fcffffc0"],[.033,"#bceffa55"],[.105,"#bcfbff0c"],[.49,"#ffffff00"],[.84,"#78cbd40e"],[.957,"#47849730"],[1,"#e1ffffbd"]]);n.fillStyle=m,n.fillRect(0,0,1e3,1e3);const g=1e3-e;n.translate(0,e),n.scale(1,g/700),i&&(n.save(),n.globalAlpha=1-i);const v=Tn(n,0,585,0,700,[[0,"#8adfe600"],[.62,"#6bb8cf2b"],[.91,"#e0ffff95"],[1,"#faffff"]]);n.fillStyle=v,n.fillRect(0,585,1e3,116),Xe(n,"M36 676 Q479 643 965 676 Q449 698 36 676Z","#ffffff8f");for(const f of[1,-1])n.save(),f===-1&&(n.translate(1e3,0),n.scale(-1,1),n.globalAlpha*=.64),Xe(n,"M48 667 Q139 598 173 511 Q90 581 57 611 Z","#c3f3ff61"),Xe(n,"M46 667 Q100 638 222 622 Q128 628 75 641Z","#3882a432"),Xe(n,"M44 671 Q154 643 248 634 Q176 649 44 671Z M47 666 L145 564 Q105 627 47 666Z","#ffffffb8"),Xe(n,"M64 548 Q38 282 211 41 Q88 220 64 548Z","#ffffff65"),Xe(n,"M182 82 C121 158 73 291 82 327 Q85 338 96 320 Q131 167 182 82Z","#ffffffa6"),Xe(n,"M101 336 Q135 224 164 202 Q132 246 101 336Z","#f0ffff97"),Xe(n,"M75 389 Q75 362 84 356 Q92 355 87 373 L80 399 Q73 410 75 389Z","#ffffff88"),Xe(n,"M69 630 L180 486 Q138 565 69 630 Z M57 671 Q144 608 275 584 Q149 622 57 671 Z","#ffffff53"),Xe(n,"M64 641 Q105 603 120 562 M75 664 Q146 646 221 650 M65 475 Q61 432 68 412",null,"#ffffffb8",3.2),Xe(n,"M104 242 C121 202 125 144 196 55 M81 370 C61 420 64 503 62 524",null,"#ffffff6c",2.5),Xe(n,"M66 540 Q76 580 134 606 L114 609Z","#e4ffff69"),Xe(n,"M59 548 Q62 593 76 607 L57 611Z","#fff9"),n.restore();i>0&&(n.restore(),n.save(),n.globalAlpha=i,z1(n),n.restore()),n.restore();const d=new Path2D;d.moveTo(222,e),d.quadraticCurveTo(500,e-17,778,e),d.quadraticCurveTo(500,e+29,222,e),Xe(n,d,"#8cdaee86","#edffffd4",2),n.translate(0,e),Xe(n,"M226 2 C329 -3 348 13 469 8 S631 8 776 0 Q693 19 491 14 Q305 12 226 2Z","#ffffffac"),Xe(n,"M344 1 Q408 5 453 0 M529 1 Q630 -6 662 0",null,"#ffffffee",2.5);for(const[f,x]of[[253,4],[265,7],[281,4],[311,3],[432,5],[449,8],[462,3],[598,3],[708,7],[721,4],[733,4]])Df(n,f,1-x*.4,x,.9);n.restore()}function z1(n){const e=Tn(n,0,552,0,700,[[0,"#a8dafa00"],[.68,"#a4e4fb19"],[1,"#e5ffffbe"]]);n.fillStyle=e,n.fillRect(0,550,1e3,154);for(const t of[1,-1])n.save(),t<0&&(n.translate(1e3,0),n.scale(-1,1),n.globalAlpha*=.69),Xe(n,"M219 1 C-88 120 -27 554 271 664 Q-119 387 219 1","#d0f6ff3b"),Xe(n,"M210 18 C127 49 40 179 42 253 Q48 263 59 229 C93 105 139 77 210 18","#ffffffa0"),Xe(n,"M118 85 Q56 144 35 247 Q40 148 118 85 M39 281 Q36 326 45 372 Q28 331 39 281","#ffffff9c"),Xe(n,"M47 243 Q61 203 67 214 Q69 221 51 260 Q45 269 47 243 M69 168 Q101 105 160 68 Q116 103 69 168","#fcffffcf"),Xe(n,"M50 405 Q72 588 361 682 Q138 590 50 405 M116 553 Q145 610 271 647 Q167 603 116 553","#fff9"),Xe(n,"M107 538 Q232 652 370 671 M49 207 Q83 94 216 8 M60 400 Q45 346 53 310",null,"#edffff86",2.5),Xe(n,"M56 411 Q118 566 264 615 Q113 537 56 411 M106 135 Q155 59 244 32 Q169 68 106 135","#ffffff4d"),n.restore();Xe(n,"M227 642 Q479 731 774 642 Q527 757 227 642","#ffffff78")}function Df(n,e,t,i,r){n.save(),n.globalAlpha*=r;const s=n.createLinearGradient(e,t-i,e,t+i);s.addColorStop(0,"#ffffffcc"),s.addColorStop(.36,"#dbfcff33"),s.addColorStop(.75,"#3f8da461"),s.addColorStop(1,"#ecffffb0"),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fillStyle=s,n.fill(),n.strokeStyle="#f7ffffdc",n.lineWidth=Math.max(.8,i*.12),n.stroke(),n.beginPath(),n.arc(e-.26*i,t-.41*i,.234*i,0,Math.PI*2),n.fillStyle="#fff",n.fill(),n.restore()}function B1(n,e,t,i,r){n.save(),n.translate(t,i),n.scale(r,r);for(const s of e){if(s.intensity<.04||s.i%4===3)continue;n.save(),n.translate(s.x,-s.y);const a=Math.sin(s.angle)>0?s.angle-Math.PI:s.angle;n.rotate(a),n.scale(s.r*(.93+.65*s.span),s.r*.93);const o=n.createRadialGradient(-.42,-.48,.07,0,0,1.4);o.addColorStop(0,"#f3ffff45"),o.addColorStop(.49,"#d0faff03"),o.addColorStop(.7,"#ffcf9c0a"),o.addColorStop(.91,"#46140835"),o.addColorStop(1,"#40100200"),n.globalAlpha=s.intensity*.7,n.fillStyle=o,n.fillRect(-1.45,-1.45,2.9,2.9),n.rotate(-a*.58-.58*s.x+Math.sin(s.i*9)*.55),n.globalAlpha=s.intensity*(.51+.22*Math.sin(8*s.i)),s.i%3===0?(Xe(n,"M-1.56 .96 C-1.18 -.68 -.83 -1.11 .66 -1.02 C-.76 -.88 -1.02 -.64 -1.56 .96","#e3faff53"),Xe(n,"M-1.28 .03 Q-1.02 -.98 -.17 -1.03 Q-.96 -.78 -1.28 .03 M.16 -.99 L1.18 -1.09 L.34 -.96Z","#fffef4c2")):s.i%3===1?(Xe(n,"M-1.36 .85 Q-1.13 -.45 -.42 -.82 Q-1.01 -.38 -1.36 .85 M-.29 -.88 Q-.13 -.95 .1 -.91 Q-.12 -.88 -.29 -.88","#fff8e7a4"),Xe(n,"M-.78 -.7 Q.31 -1.42 1.84 -.75 Q.34 -1.29 -.78 -.7","#f4faff6a")):(Xe(n,"M.1 .94 Q1.26 .82 1.57 -.62 Q1.04 .72 .1 .94","#ffe7bec7"),Xe(n,"M-.72 -.86 Q-.35 -1.22 .66 -1.04 Q-.35 -1.15 -.72 -.86","#f8ffff99")),n.restore()}n.restore()}function Fo(n,e,t,i,r,s){n.beginPath(),n.ellipse(e,t,i,r,0,0,Math.PI*2),n.fillStyle=s,n.fill()}function H1(n,e,t,i,r){const s=i/.48;if(!(s<0||s>=1)){n.save(),n.globalAlpha=.85*(1-s),n.strokeStyle="white",n.lineWidth=3*r,n.beginPath(),n.ellipse(e,t,(22+150*s)*r,13*s*r,0,0,Math.PI*2),n.stroke();for(let a=0;a<7;a++){const o=(a-3)*36*s*r,l=-(52+42*Math.sin(a*71))*4*s*(1-s)*r;Fo(n,e+o,t+l,5*r,7*r,"#ffffffb8"),Fo(n,e+o+1,t+l+1,3*r,4*r,"#80aabd")}n.restore()}}function If(n,e,t,i,r,s){const{cx:a,base:o,maxW:l,maxH:c}=s,u=t.find(ie=>ie.i===t.length-1)??{at:0},h=Oe((i-u.at-.3)/.3),p=1-h,m=r?i-t.find(ie=>ie.i===r-1).at:0,g=Math.sin(m*18)*Math.exp(-m*5)*p,v=t.reduce((ie,Be)=>ie+Oe((i-Be.at)/.18),0),d=Nn((v-3)/125),f=t.some(ie=>ie.key==="swimmer"),x=f?t.reduce((ie,Be)=>{const b=.43+.22*Oe((Be.i-128)/71);return ie+Oe((i-Be.at)/b)},0):v,S=f&&(t.length>3||t.some(ie=>ie.id!==0)),M=S?t.filter(ie=>ie.i<tn).sort((ie,Be)=>ie.i-Be.i):[],{notice:R,crowd:P,crush:C}=xl(x),L=f?Oe((x-16)/80):0,w=1-(1-d)**(f?1.32:1.8),_=Oe((v-4)/15),T=yf(x),N=yl(s.total??t.length),k=Oe((x-24)/216),H=N*k,U=1+(I1(N)-1)*k,I=U1(N,T);I.width=1-.065*T+(I.width-1+.065*T)*k,I.height=1+(I.height-1)*k,I.rise*=k;const G=i-u.at,X=N*.051*Oe((G+.15)/.62)*(1-Oe((G-.47)/.78)),J=l*(.377+.623*w)*(1+.015*g)*I.width,W=c*(.574+.426*w)*(1-.018*g)*I.height*(1-X),te=444-159*w-44*(f?C:0)-80*T-I.rise,ce=o-W*(1-te/1e3),Z=o-ce,ke=a-J*.5,Ue=o-W;n.save(),n.translate(a,o),n.scale(J/1e3,W/1e3);const $=n.createRadialGradient(0,0,10,0,0,540);if($.addColorStop(0,"#15566c8a"),$.addColorStop(.74,"#20667740"),$.addColorStop(1,"#307d8a00"),n.save(),n.scale(.896-.28*T,.069),Fo(n,11,-74,530,530,$),n.restore(),n.translate(-500,-1e3),n.save(),No(n,te,T),n.clip(),F1(n,te,r),n.scale(1e3/J,1e3/W),n.translate(-ke,-Ue),f&&C>0){const ie=n.createLinearGradient(ke,ce,ke,o);ie.addColorStop(0,"rgba(76,29,13,"+.87*C**4+")"),ie.addColorStop(.52,"rgba(76,29,13,"+.87*C+")"),ie.addColorStop(1,"rgba(76,29,13,"+.87*Math.sqrt(C)+")"),n.fillStyle=ie,n.fillRect(ke,ce-10,J,Z+10)}H>0&&N1(n,e,t,ke,ce,J,Z,H);const ne=[],ge=[],be=f&&!S?e.swimmers(i,x,t.filter(ie=>ie.i<3).sort((ie,Be)=>ie.i-Be.i)):[];let ye=!0;for(const ie of t){if(f&&ye&&P>0&&ie.layer>=400){ye=!1;const re=n.createLinearGradient(ke,ce,ke,o);re.addColorStop(0,"#5d150018"),re.addColorStop(.57,"#59120460"),re.addColorStop(1,"#46130272"),n.globalAlpha=.45*P+.55*C,n.fillStyle=re,n.fillRect(ke,ce,J,Z)}const Be=i-ie.at;if(Be<-.46)continue;if(S&&ie.i<tn){if(Be<.15){const re=1+Be/.46,pe=Math.sin(ie.phase),Fe=.122*l,xe=s.minY-Fe*.62;ne.push([e[Dr[ie.id]],a+pe*l*(1-re)*.18,xe+(ce-xe)*re*re,Fe,pe*(.81+(1-re)*.95),ie.i%2?-1:1])}continue}const b=Oe(Be/.43),Me=!f&&t.length===3?Math.sin(i*1.9+ie.phase)*4*p:0,le=!f&&t.length>3&&ie.i<3&&_<1,oe=be[ie.i],ee=f?.055*Math.sin(ie.phase+Be*3)*(1-L):0,Ne=le?[.641,.311,.627][ie.i]*(1-_)+ie.x*_:ie.x+ee,V=le?[.238,.48,.736][ie.i]*(1-_)+ie.y*_:f?.86-(.86-ie.y)*(.55+.45*L):ie.y,Se=a+J*(oe?oe.x-.5:(Ne-.5)*b),De=ce+Z*(oe?oe.y:V*b+.05*Math.sin(Be*12)*Math.exp(-Be*4))+Me,je=ie.width*l*(t.length===3?.377:1),A=oe?oe.width*J:f?J*ie.width*(1.36-.36*L)*U*(1-.27*ks(H)):t.length===3?je:Math.min(je,J*(.38+.09*w)),y=oe?l*.122:Math.min(.125*l,A),B=Math.sin(ie.phase),K=(1-b)*B*.81,se=oe?oe.angle:le?[.12,-.13,-.12][ie.i]*(1-_)+ie.angle*_:ie.angle,Q=oe?1:ie.flip;let _e=oe??e[ie.key];if(f&&!oe&&_e.calm){const re=(R*.18+P*.42+C*.4)*b,pe=.46+.48*(ie.phase/(2*Math.PI));re<pe*.43?_e=_e.calm:re<pe&&(_e=_e.wary)}else le&&_<.42&&(_e=e[["model0","curious","up"][ie.i]]);if(Be<0){const re=1+Be/.46,pe=s.minY-y*.62;ne.push([_e,a+B*l*(1-re)*.18,pe+(ce-pe)*re*re,y,se+B*(.81+(1-re)*.95),Q]);continue}const he=y+(A-y)*b,Re=[_e,Se,De,he,se+K,Q],Pe=!f&&(t.length===3||ie.i%2===0);if(b>.42&&ie.layer>=487&&Pe){const[re,pe]=_e.mouth??[.24,-.08],Fe=re*Q,xe=se+K,me=Se+he*(Fe*Math.cos(xe)-pe*Math.sin(xe)),ze=De+he*(Fe*Math.sin(xe)+pe*Math.cos(xe));ge.push({bx:me,by:ze,lead:oe,phase:ie.phase,side:Math.sign(Fe),amount:Oe((b-.42)/.58)})}Be<.22&&ne.push(Re),n.globalAlpha=(ie.layer<400?.89+.11*ie.y:1)*Oe(Be/.16),rr(n,...Re)}if(S){const Be=s.still||!N&&h===1?Math.min(2320,Math.ceil(J*2)):N?1200:960,b=e.school(M,i,x,Z/J,Be,u.at+.79-i,U);n.globalAlpha=1,n.drawImage(b.canvas,ke,ce+(Z-b.height*J)/2,J,b.height*J),B1(n,b.patches,a,ce+.5*Z,J);for(const Me of b.streams)ge.push({...Me,bx:a+J*Me.x,by:ce+Z*.5-J*Me.y})}if(n.restore(),O1(n,te,h,T),s.spray?Object.assign(s.spray,{left:ke,top:Ue,width:J,height:W,line:te,age:G,total:s.total}):Lf(n,s.total,te,G+(s.sprayOffset||0)),n.restore(),n.save(),n.globalAlpha=1,T>0){const ie=n.getTransform();n.translate(ke,Ue),n.scale(J/1e3,W/1e3),No(n,te,T),n.clip(),n.setTransform(ie)}for(const{bx:ie,by:Be,lead:b,phase:Me,side:le,amount:oe}of ge){const ee=b?4:3;for(let Ne=0;Ne<ee;Ne++){const V=(Ne/ee+Me*.32+(f?i:Math.min(i,u.at+.58))*.69)%1,Se=l*U*(b?.0088:t.length===3?.0043:.0064)*(.49+.7*Math.sin(V*3.14)),De=ie+le*(l*.009+J*(b?.065:.035)*V)+J*.011*Math.sin(Me+6*V),je=Be-Z*(.024+V*(b?.24:.19));je>ce+Se*1.2&&De>ke+J*.1&&De<ke+J*.9&&Df(n,De,je,Se,oe*Math.sin(V*Math.PI)**.6)}}n.restore(),n.save(),n.beginPath(),n.rect(0,s.minY,1700,o-s.minY),n.clip();for(const ie of ne)n.globalAlpha=(1-Oe((ie[2]-ce)/(ie[3]*.53)))*Oe((ie[2]-s.minY+ie[3]*.26)/(ie[3]*.6)),rr(n,...ie);n.globalAlpha=1;for(const ie of t)(ie.i<4||ie.i%7===0)&&H1(n,a,ce,i-ie.at,(ie.i<3?1:.6)*l/1130);n.restore()}const Uf="#fff8e7",Os='"Hiragino Mincho ProN","Yu Mincho","YuMincho","Noto Serif CJK JP","Noto Serif JP","MS PMincho",serif',Pt=Et==="en",Rs=Pt?_i.latin:_i.title,Wn=Pt?'Georgia, "Times New Roman", serif':Os,Nf=Os,V1=["calm","sarasa","curious","gold","turtle","loach","side"];function yt(n,e,t,i,r,s=!1,a="left"){n.fillStyle=n.strokeStyle=Uf,n.font=(s?"900 ":"bold ")+r+"px "+(s?Nf:Wn),n.textAlign=a,n.lineJoin="round",n.lineWidth=r*(s?.011:.038),n.strokeText(e,t,i),n.fillText(e,t,i)}function jc(n,e,t,i){n.save(),n.translate(t,i),n.strokeStyle="#0b85b7",n.lineWidth=5,n.lineCap="round",n.fillStyle="#fffefd",n.beginPath(),n.ellipse(47,43,39,36,-.5,0,2*Math.PI),n.fill(),n.stroke(),n.lineWidth=9,n.beginPath(),n.moveTo(22,73),n.lineTo(4,97),n.stroke(),rr(n,e.profile,47,43,60,-.83,-1),n.fillStyle="#55bccc",n.fill(new Path2D("M82 77 Q68 99 82 99 Q96 99 82 77")),yt(n,Rs,109,52,Pt?40:54),yt(n,D.subtitle,111,88,Pt?17:25),n.restore()}function ko(n,e,t,i){if(n.save(),n.translate(t,i),hl(e.order.length)){yt(n,e.line,169,45,25,!1,"center"),n.restore();return}n.fillStyle="#0c2035ad",n.strokeStyle="#c5ecf4db",n.lineWidth=1.9;const r=new Path2D("M53 0 H283 C358 0 358 71 283 71 H68 Q49 71 37 68 Q25 78 3 81 Q18 74 22 63 C-16 46 -5 0 53 0Z");n.fill(r),n.stroke(r),yt(n,e.line,169,45,Pt?23:26,!1,"center"),n.restore()}function Oo(n,e,t){return Math.min(e,t/(String(n).length*.68))}const G1=n=>n.level?D.trialPrefix+ir[n.level].name:n.practiceLength==="long"?D.practice+(Pt?" · ":"・")+D.difficult:D.practice;function W1(n,e){n.save(),n.font="bold 32px "+Wn;const t=n.measureText(e).width,i=32*Math.min(1,(Jn?202:318)/Math.max(1,t)),r=t*i/32+47;n.translate(0,103);const s=n.createLinearGradient(0,0,r,0);s.addColorStop(0,"#c3ffff"),s.addColorStop(.27,"#69c5d99c"),s.addColorStop(.71,"#89e2ef"),s.addColorStop(1,"#b8faff9c"),n.strokeStyle=s,n.lineWidth=1.8,n.lineCap="round",n.beginPath(),n.moveTo(10,-22),n.bezierCurveTo(r*.31,-31,r*.59,-20,r-14,-25),n.bezierCurveTo(r+8,-25,r+5,21,r-12,24),n.bezierCurveTo(r*.69,29,r*.31,21,17,26),n.bezierCurveTo(-7,28,-4,-15,10,-22),n.stroke(),n.lineWidth=1.35,n.beginPath(),n.moveTo(2,-5),n.quadraticCurveTo(1,-25,24,-26),n.moveTo(r-44,29),n.quadraticCurveTo(r+4,31,r-2,6),n.stroke();for(const[a,o,l]of[[r-3,-22,5.2],[r+7,-13,2.8],[8,22,3.8]])n.beginPath(),n.arc(a,o,l,0,Math.PI*2),n.fillStyle="#70e0f23b",n.fill(),n.stroke(),n.beginPath(),n.arc(a-1,o-1,l*.59,3.7,5.2),n.strokeStyle="#f3ffff",n.stroke();yt(n,e,r*.5,i*.355,i,!1,"center"),n.restore()}function Ff(n,e,t){n.save(),n.translate(3,-8),n.save(),n.scale(.84,.84),C1(n,e),n.fillStyle=Uf,n.font="900 43px "+Os,n.textAlign="left",Pt&&(n.font="bold 36px "+Wn),n.fillText(Rs,83,46,222),n.font="bold 16px "+Wn,n.letterSpacing="1.5px",Pt&&(n.letterSpacing="0px"),n.fillText(D.subtitle,86,73,Pt?186:211),n.restore(),n.fillStyle="#b8f3f8",n.font="bold 20px "+Wn,n.textAlign="right";const i=!t.level&&t.practiceLength==="long";i&&n.fillText(D.difficult,372,57,106),t.level&&n.fillText(D.trial,372,23),n.font="bold 25px "+Wn,n.fillText(t.level?ir[t.level].name:D.practice,372,t.level?57:i?28:43),W1(n,Ho(t)),Jn&&!t.sample&&(n.fillStyle="#b8f3f8",n.font="bold 18px "+Wn,n.fillText(D.languageNames[t.typingLanguage??"ja"],372,110,90)),n.restore()}function X1(n,e,t){n.save(),n.translate(e,t),n.rotate(-.055),n.fillStyle="#dc4b3f",n.strokeStyle="#ff9870",n.lineWidth=2,n.beginPath(),n.roundRect(-29,-29,58,58,9),n.fill(),n.beginPath(),n.roundRect(-33,-33,66,66,12),n.stroke(),n.font="900 43px "+Os,n.textAlign="center",n.fillStyle="#fff9e7",Pt?(n.font="bold 20px "+Wn,n.fillText(D.total,0,7,51)):n.fillText(D.unit,0,15),n.restore()}function kf(n,e,t,i,r){const s=e.toLocaleString(D.locale);n.save(),n.font="900 130px "+Nf;const a=130*Math.min(1,r/n.measureText(s).width);yt(n,s,t,i-(130-a)*.31,a,!0,"right"),X1(n,t+55,i-44),n.restore()}function Of(n,e,t,i,r,s){n.save(),n.translate(i,r),n.scale(1,.64);const a=s*.68,o=n.createRadialGradient(0,0,0,0,0,a);o.addColorStop(0,t===0?"#ffb56151":"#a9eaffad"),o.addColorStop(.52,t===0?"#ffbd8418":"#7accee43"),o.addColorStop(1,"#78cdea00"),n.fillStyle=o,n.fillRect(-a,-a,2*a,2*a),n.restore(),rr(n,e,i,r,s,0,[2,3,5].includes(t)?-1:1)}function q1(n,e,t,i,r,s,a,o){n.save(),n.translate(69,39),Ff(n,e,t);const l=t.countsAt.ids,c=258-(l.length-1)*37;l.forEach((p,m)=>{if(!i[p])return;const g=t.countsAt.first[p];n.globalAlpha=Oe((s-g+.07)/.29);const v=c+m*74+9*(1-n.globalAlpha);Of(n,e[Dr[p]],p,77,v,122),yt(n,i[p].toLocaleString(D.locale),293,v+15,Oo(i[p],43,139),!0,"right"),Pt||yt(n,D.unit,309,v+12,25)}),n.globalAlpha=a,n.fillStyle="#a6e1e78a",n.fillRect(10,385,354,2);const u=528+11*(1-a);kf(n,r,277,u,273),n.globalAlpha=o;const h=t.sample?D.example:t.correct==null?t.score.toLocaleString(D.locale)+D.points:t.correct.toLocaleString(D.locale)+D.keys;yt(n,h,12,587,Oo(h,27,167),!0),t.sample||yt(n,D.accuracy+t.accuracy+"%",366,586,23,!1,"right"),ko(n,t,7,640+9*(1-o)),n.restore()}function Y1(n,e,t,i,r,s,a,o,l){if(t.trio&&!s)return q1(n,e,t,i,r,o,l,a);n.save();const c=t.sample?D.example:t.correct==null?t.score.toLocaleString(D.locale)+D.points:t.correct.toLocaleString(D.locale)+D.keys;if(s)t.trio?(n.save(),n.translate(40,32),Ff(n,e,t),n.restore()):jc(n,e,38,37),n.globalAlpha=l,kf(n,r,762,129,321),n.globalAlpha=t.trio?a:1,yt(n,c,155,198,Oo(c,34,258),!0,"center"),t.sample||yt(n,D.accuracy+t.accuracy+"%",450,198,28);else{jc(n,e,53,18);const h=r>=100?157:169;yt(n,r,202,247,h,!0,"center"),yt(n,D.unit,r>=100?367:r>9?321:275,242,Pt?24:75),yt(n,c,63,294,35,!0),t.sample||yt(n,D.accuracy+t.accuracy+"%",250,292,26)}const u=t.countsAt.ids;u.forEach((h,p)=>{if(!i[h])return;n.globalAlpha=t.trio?Oe((o-t.countsAt.first[h]+.07)/.29):1;const m=s?450+(p-(u.length-1)/2)*(r>=1e3?188:118):135,g=s?257:347+p*(u.length<4?78:51),v=h===5?118:h===6?74:u.length>3?78:96;Of(n,e[(t.trio?Dr:V1)[h]],h,m,g,s?Math.min(97,v):v),s?yt(n,i[h]+(Pt?"":D.unit),m,g+66,28,!1,"center"):(yt(n,i[h],277,g+12,33,!0,"right"),Pt||yt(n,D.unit,285,g+11,28))}),n.globalAlpha=a,s?(n.translate(241,1088+10*(1-a)),n.scale(1.25,1.25),ko(n,t,0,0)):ko(n,t,53,695+9*(1-a)),n.restore()}const zf=n=>n?_l(n-1,n):0,Sl=n=>zf(n.order.length)+(n.trio?1.33:.85);function Kc(n,e,t,i,r,s,a=null,o=0){const l=s?900:1600,c=s?1310:900,u=t.countsAt(r),h=u.reduce((f,x)=>f+x,0),p=i.length===t.order.length?h:i.reduce((f,x)=>f+ +(x.at<=r),0),m=Sl(t),g=t.trio?Oe((r-zf(i.length)-.26)/.72):1,v=Oe((r-m+.25)/.25);D1(n,l,c,s,e.river);const d=s?{cx:450,base:1040,minY:343,maxW:893,maxH:682}:{cx:1004,base:868,minY:0,maxW:1132,maxH:863};d.total=t.order.length,d.still=r>=m,d.spray=a,d.sprayOffset=o,If(n,e,i,t.trio?xf(r,m,i.length):r,p,d),Y1(n,e,t,u,h,s,v,r,g)}function $1(n,e){const t=n.querySelector("nav");kr(t);const i=n.querySelector("[data-action=back]"),r=n.querySelector("[data-action=save]");let s="";const a=n.querySelector("[data-action=change]");function o(W,te,ce){W.textContent=ce,document.body.classList.contains("glass")&&W.insertAdjacentHTML("afterbegin",wt(te))}let l,c,u,h,p,m,g,v;const d=document.createElement("canvas");d.className="drops",d.setAttribute("aria-hidden","true"),e.after(d);let f,x=0,S=0;function M(W){if(!f||n.hidden||L.matches)return;const te=(W-S)*.001;te-x>=.03&&(x=te,R()),m=requestAnimationFrame(M)}function R(){const W=d.getContext("2d"),{total:te,age:ce,left:Z,top:ke,width:Ue,height:$,line:ne}=f;W.setTransform(1,0,0,1,0,0),W.clearRect(0,0,d.width,d.height),W.setTransform(Ue/1e3,0,0,$/1e3,Z,ke),Lf(W,te,ne,ce+x)}function P(){d.hidden=!0,f=null,x=0}function C(){f&&(S=performance.now()-x*1e3,m=requestAnimationFrame(M))}const L=matchMedia("(prefers-reduced-motion: reduce)"),w=()=>l?.redOnly?"red":l?.trio?"trio":"result",_=()=>g+(L.matches||!(l.redOnly||l.trio)?0:_f(c.length));function T(W){u||(u=W);const te=(W-u)/1e3;l.order.length>=500&&te-v>.05&&(u=W-(v+.05)*1e3),v=Math.min(_(),(W-u)/1e3),N(v),v>=g&&t.classList.add("finished"),v<_()?m=requestAnimationFrame(T):C()}function N(W){const te=e.getContext("2d");te.setTransform(e.width/(p?900:1600),0,0,e.height/(p?1310:900),0,0),f=W>=g&&l.order.length>=500&&!L.matches?{}:null,Kc(te,h,l,c,W,p,f,x),d.hidden=!f,f&&R()}function k(){if(n.hidden)return;p=innerWidth/innerHeight<1.18;const W=p?900:1600,te=p?1310:900,ce=Math.min(innerWidth/W,(innerHeight-(p?56:0))/te),Z=Math.min(2,Math.max(1,ce*devicePixelRatio));n.classList.toggle("compact",p);const ke=e.parentElement;ke.style.width=W*ce+"px",ke.style.height=te*ce+"px",e.width!==Math.round(W*Z)&&(e.width=Math.round(W*Z)),e.height!==Math.round(te*Z)&&(e.height=Math.round(te*Z)),l.order.length>=500&&(d.width=W,d.height=te),h&&N(v||0)}function H(W=!1){!h||n.hidden||(cancelAnimationFrame(m),P(),u=0,v=0,t.classList.remove("finished"),L.matches&&!W?U():(l.order.length>=500&&N(0),m=requestAnimationFrame(T)))}function U(){!h||n.hidden||(cancelAnimationFrame(m),v=g,N(g),t.classList.add("finished"),v<_()?(u=performance.now()-g*1e3,m=requestAnimationFrame(T)):C())}function I(){if(!h||s==="wall")return;v<g&&U();const W=document.createElement("a");W.download=Rs+l.order.length+D.unit+".png";const te=document.createElement("canvas");te.width=p?1800:3200,te.height=p?2620:1800;const ce=te.getContext("2d");ce.scale(2,2),Kc(ce,h,l,c,v,p,null,x),W.href=te.toDataURL(),W.click(),vi("image_save",{mode:s||"result"})}r.onclick=I;const G=()=>{vi("bag_replay",{mode:s||"result"}),H(!0)};t.querySelector("[data-action=play]").onclick=G;const X=()=>(l.level||(Te.length=l.practiceLength==="long"?"long":"auto"),vi("game_retry",{mode:l.level?"trial":"calm",difficulty:l.level||Te.length}),l.level?"challenge/"+l.level:"play");a.onclick=()=>location.hash=l.correct!=null?X():w()+"/"+(l.order.length===3?128:3),i.onclick=()=>location.hash=s,e.onclick=()=>{v<g&&U()},window.addEventListener("resize",k),window.addEventListener("keydown",W=>{if(W.repeat||W.metaKey||W.ctrlKey||W.altKey||location.hash==="#pond"||location.hash==="#play"||location.hash.startsWith("#challenge/")||document.querySelector("dialog[open]"))return;const te=!n.hidden&&(l?.correct!=null||s),ce={3:3,6:60,1:128,2:200}[W.key],Z=n.hidden?"trio":w();!te&&ce&&(Z!=="result"||Do[ce])&&(location.hash=Z+"/"+ce),!n.hidden&&(!te&&W.key.toLowerCase()==="m"&&l&&Vc[l.order.length]&&(location.hash=(l.trio?"red/":"trio/")+l.order.length),te&&!s&&W.key==="Enter"&&W.target.tagName!=="BUTTON"&&(location.hash=X()),W.key==="Escape"&&(location.hash=s),W.code==="Space"&&W.target.tagName!=="BUTTON"&&(W.preventDefault(),v<g?U():G()))});let J=0;return async function(te,ce,Z,ke=""){s=ke;const Ue=++J;P(),cancelAnimationFrame(m),t.classList.remove("finished");const $=ce==="trio"?c1(te):{red:Vc,result:Do}[ce]?.[te];if(n.hidden=!Z&&!$,n.hidden)return;n.classList.toggle("interlude",!!Z?.level&&!s),n.classList.remove("unveiled");const ne=Z??$,ge=Z?ne.phase:s==="wall"?L_[te]:new URLSearchParams(location.search).get("phase"),be=Ro.includes(ge)?ge:"night",ye=p1(ne.order),ie=ne.remark??(Z&&Pt?Fs(te,ye(1/0)[4]):void 0);l={...ne,phase:be,line:F_(te,ne.line,ie),countsAt:ye},c=Mf(l),h=null,v=0,g=Sl(l),n.querySelector(".notice").textContent=ne.storageError?D.storageError:"",r.hidden=s==="wall",a.hidden=!!s,o(i,s?"next":"house",s?D.back:D.home),o(a,Z?"start":"skip",Z?D.retry:te===3?D.next128:D.next3);const Be=l.countsAt(1/0),b=Z?D.correctLabel+Z.correct+D.accuracyLabel+Z.accuracy+"% "+[0,2,4].map(oe=>mf[oe]+(Pt?" ":"")+Be[oe]+D.unit).join(" "):"";e.setAttribute("aria-label",Rs+" "+te+D.unit+" "+l.line+b+(Z?" "+Ho(Z)+" "+G1(l)+(Jn?" "+D.languageNames[l.typingLanguage??"ja"]:""):"")),k();const[Me,le]=await Promise.all([Pf(be),Cf(ce==="result",c,l.order)]);Ue===J&&(n.classList.contains("interlude")&&n.classList.add("unveiled"),e.dataset.phase=be,h={...le,river:Me},l.trio&&te>=500&&!L.matches&&h.school(c.filter(oe=>oe.i===0),.5,0,.7,1200,0),H())}}async function j1(n,e=280){const t=Mf(n),i=await Pf(n.phase||"night"),r=await Cf(!1,t,n.order),s=document.createElement("canvas");s.width=s.height=e;const a=s.getContext("2d");if(a.fillStyle="#166275",a.fillRect(0,0,e,e),i){a.save(),a.filter="blur("+e*.012+"px)";const m=e*1.1,g=m*i.width/i.height;a.drawImage(i,e*.5-g*.59,-e*.05,g,m),a.restore()}const o=n.order.length,c=1-(1-Math.min(1,Math.max(0,(o-3)/125)))**1.32,u=560+595*c,h=(u+863*(.574+.426*c))*.5,p=Sl(n);return a.scale(e/u,e/u),If(a,r,t,xf(p,p,t.length),t.length,{cx:u*.5,base:h,minY:0,maxW:1132,maxH:863,total:o,still:!0,spray:null,sprayOffset:0}),s.toDataURL("image/webp",e>300?.92:.82)}const Zc=n=>Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5;function K1(n,e=new Date){const t=Zc(e),i=new Intl.DateTimeFormat(n.locale,{year:"numeric",month:"short",day:"numeric"}),r=new Intl.DateTimeFormat(n.locale,{month:"short",day:"numeric"}),s=new Intl.DateTimeFormat(n.locale,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return a=>{const o=t-Zc(a),l=s.format(a),c=i.format(a);let u;if(o===0)u=n.today;else if(o===1)u=n.yesterday;else if(o>=2&&o<=6)u=n.daysAgo(o);else if(a.getFullYear()===e.getFullYear())u=r.format(a);else return{day:c,time:"",exact:c+" "+l};return{day:u,time:l,exact:c+" "+l}}}const ur=new URLSearchParams(location.search).get("ui")==="classic";document.body.classList.toggle("glass",!ur);const us=ur?$_:wt,Mr={3:"/print-3.webp",60:"/print-60.webp",128:"/print-128.webp",200:"/print-200.webp"},jt=document.createElement("main");jt.id="home";jt.hidden=!0;const qe=document.createElement("dialog");qe.id="sheet";qe.setAttribute("aria-labelledby","sheet-title");document.body.append(jt,qe);if(!ur)for(const[n,e]of Object.entries({save:"download",play:"replay",back:"house"}))document.querySelector('[data-action="'+n+'"]').insertAdjacentHTML("afterbegin",wt(e));const Z1=[["practice","calm",D.practice],["trial","trial",D.trial],["settings","gear",D.settings]],Bf=Et==="en",Q1=D.languageNames[kt],Hf='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>',J1=Jn?`<button class="language-switch" data-go="language" aria-haspopup="dialog"
  aria-label="${D.language} · ${Ra[Et]}" title="${D.settings}">${Hf}${Ra[Et]}</button>`:"";jt.innerHTML=`
  ${J1}
  <button class="profile" data-go="profile">${us("account")}<span></span></button>
  <div class="center">
    <h1><img class="glass-title" src="${_i.logos[Et]}" alt="${Bf?_i.latin:_i.title}"><span>${D.subtitle}</span></h1>
    <nav>${Z1.map(([n,e,t])=>'<button data-go="'+n+'">'+us(e)+"<span>"+t+"</span>"+us("next")+"</button>").join("")}</nav>
    <button class="how" data-go="how">${ur?"<b>?</b>":wt("how")} ${D.how}</button>
  </div>
  <button class="stack" data-go="wall"><span class="photos">
    <i><img alt="" src="${Mr[3]}"></i><i><img alt="" src="${Mr[60]}"></i>
    <i><img alt="" src="${Mr[128]}"><strong>${D.wall}${us("next")}</strong></i>
  </span></button>`;kr(jt);function bl(n){if(jt.hidden=!n,n||(zs(),qe.close()),jt.querySelector(".profile span").textContent=Ls(Te.name),n){const e=Te.album.find(i=>i.shown),t=jt.querySelector(".photos i:last-child img");t.src=e?.image||wn.get(e?.record.id)||Mr[128],e?.record.id&&!e.image&&!wn.has(e.record.id)&&requestAnimationFrame(async()=>{if(!jt.hidden)try{const i=await Wf(e.record);!jt.hidden&&Te.album.find(r=>r.shown)===e&&(t.src=i)}catch{}})}}const fs=()=>!jt.hidden,Qc=()=>qe.open,sr=(n,e)=>{const t={mine:"album",wall:"camera",ranking:"star",pond:"turtle"}[n];return'<button data-go="'+n+'">'+(t&&!ur?wt(t):"")+e+"</button>"};function mn(n,e){zs(),clearTimeout(El),qe.innerHTML='<button aria-label="'+D.close+'" class="close" data-go="close">'+(ur?"×":wt("close"))+'</button><h2 id="sheet-title">'+n+'</h2><div class="sheet-content">'+e+"</div>";const t=qe.querySelector(".return");t&&qe.querySelector(".close").replaceWith(t),cf(qe),qe.querySelector(".sheet-content").scrollTop=0}let El;function Vf(){mn(D.practice,`
    <p>${D.practiceHelp}</p>${Ze?"<small>"+D.cloudNotice+"</small>":""}
    <div class="choices lengths">
      <button data-go="length" data-length="auto">${vs.auto.label}<small>${vs.auto.example}</small></button>
      <button data-go="length" data-length="long">${D.hardPractice}<small>${kt==="en"?vs.long.label:D.hardExample}</small></button>
    </div>`)}function ex(){mn(D.trial,`
    <p>${D.trialHelp}</p>${Ze?"<small>"+D.cloudNotice+"</small>":""}
    <div class="choices">${Object.entries(ir).map(([n,e])=>'<button data-go="level" data-level="'+n+'">'+e.name+"<small>"+e.paper+"</small></button>").join("")}</div>
    <div class="score-links">${sr("ranking",D.sharedScores)}</div>`)}function tx(n){qe.querySelector(".launching")||(n.classList.add("launching"),El=setTimeout(()=>{if(!qe.open||!n.isConnected)return;const{length:e,level:t}=n.dataset;t?Te.level=t:Te.length=e,Fn(),qe.close(),location.hash=t?"challenge/"+t:"play"},155))}async function Jc(n=Te.level){mn(D.sharedScores+(Jn?" · "+Q1:""),`
    <button data-go="trial" class="return" aria-label="${D.backLevel}">${wt("next")}</button>
    <div class="ranking-layout"><div class="rank-tabs">${Object.entries(ir).map(([s,a])=>'<button data-go="division" data-id="'+s+'" aria-pressed="'+(n===s)+'">'+a.name+"</button>").join("")}</div>
    <div class="board"><div class="columns">${D.rankHeaders.map(s=>"<span>"+s+"</span>").join("")}</div>
    <ol aria-label="${ir[n].name}"></ol><small role="status">${D.loading}</small></div>
    </div>${pn?'<p class="caption">'+D.sharedHelp+"</p>":""}`);const e=qe.querySelector("ol"),t=qe.querySelector("[role=status]");if(!pn){t.textContent=D.offlineRanking;return}let i;try{i=await r1(n,kt)}catch{t.textContent=D.scoreError;return}if(!e.isConnected)return;t.textContent=i.length?"":D.emptyScore;let r=0;i.forEach((s,a)=>{(!a||s.n!==i[a-1].n||s.accuracy!==i[a-1].accuracy)&&(r=a+1);const o=document.createElement("li");o.value=s.place||r,o.innerHTML="<b></b><span></span><small></small><strong></strong>";const[l,c,u,h]=o.children;l.textContent=o.value,c.textContent=Ls(s.name,kt),u.textContent=s.accuracy+"%",h.textContent=s.n.toLocaleString(D.locale)+(Bf?"":D.unit),e.append(o)})}const Gf={wall:{sort:"new",scroll:0},mine:{sort:"new",scroll:0}},wn=new Map;async function Wf(n){const e=n.id||"memory/"+n.stamp;if(wn.has(e))return wn.get(e);const t=await j1(n);return wn.set(e,t),wn.size>40&&wn.delete(wn.keys().next().value),t}let Cs,zo;function zs(){clearTimeout(zo),document.removeEventListener("visibilitychange",Ps),Cs?.disconnect(),Cs=null}function nx(n,e){zs(),document.addEventListener("visibilitychange",Ps),Ps();const t=new IntersectionObserver(r=>{for(const{isIntersecting:s,target:a}of r){if(!s)continue;t.unobserve(a);const o=e.get(a);i=i.then(async()=>{await new Promise(requestAnimationFrame),!(t!==Cs||!a.isConnected)&&(a.src=await Wf(o.record))}).catch(()=>{a.alt=D.openBag})}},{root:qe.querySelector(".sheet-content"),rootMargin:"120px"});let i=Promise.resolve();Cs=t;for(const r of n.querySelectorAll("img:not([src])"))t.observe(r)}function ix(n,e,t){const i='<button class="return" aria-label="'+D.returnAlbum+'">'+wt("next")+"</button>",r=e?'<button data-choice="">'+D.withdraw+"</button>":Object.entries(D.reasons).map(([l,c])=>'<button data-choice="'+l+'">'+c+"</button>").join("");mn(e?D.withdraw:D.flag,i+"<p>"+(e?D.withdrawal:D.flagIntro)+'</p><div class="choices">'+r+'</div><small role="status"></small>');const s=qe.querySelector(".choices"),a=qe.querySelector("[role=status]"),o=qe.querySelector(".return");o.onclick=()=>Ki(n),s.onclick=async l=>{const c=l.target.closest("[data-choice]");if(c){for(const u of s.children)u.disabled=!0;a.textContent=D.loading;try{if(await e1(t,c.dataset.choice),!s.isConnected||!qe.open)return;s.remove(),a.textContent=e?D.withdrawDone:D.flagDone;const u=document.createElement("button");u.tabIndex=-1,u.textContent=D.returnAlbum,u.onclick=()=>Ki(n),a.after(u)}catch(u){a.textContent=u.status===429?D.busy:D.manageFailed;for(const h of s.children)h.disabled=!1}}}}function rx(n,e,t){const i=!Number.isFinite(e.posted);if(i&&!t)return;const r=new Date(i?e.record.stamp:e.posted);if(!Number.isFinite(r.getTime()))return;const s=document.createElement("time");s.dateTime=r.toISOString(),i&&(s.dataset.played=""),n.querySelector("img").after(s)}function Ps(){if(clearTimeout(zo),document.hidden||!qe.open)return;const n=new Date,e=K1(D,n);for(const i of qe.querySelectorAll(".gallery time")){const{day:r,time:s,exact:a}=e(new Date(i.dateTime)),o=i.hasAttribute("data-played"),l=o?D.playedAt:D.postedAt;i.title=l+" "+a,i.setAttribute("aria-label",i.title),i.replaceChildren();for(const c of[o?l:"",r,s]){if(!c)continue;const u=document.createElement("span");u.textContent=c,i.childNodes.length&&i.append(" "),i.append(u)}}const t=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);zo=setTimeout(Ps,t-n+50)}async function Ki(n){const e=Gf[n?"mine":"wall"];e.page??=0;const t=n?"wall":"mine";mn(n?D.mine:D.wall,`
    <div class="tabs">
      ${sr(t,n?D.wall:D.mine)}
      <select aria-label="${D.order}">
        <option value="new">${D.newest}</option>
        <option value="likes">${D.popular}</option>
        <option value="count">${D.mostCaught}</option>
      </select>
      <label class="trial-only"><input type="checkbox" ${e.trialOnly?"checked":""}> ${D.trialOnly}</label>
      <button data-go="refresh" aria-label="${D.refresh}" title="${D.refresh}">${wt("replay")}</button>
    </div>
    <div class="gallery"></div><small role="status"></small>`);const i=qe.querySelector(".gallery"),r=qe.querySelector("[role=status]"),s=qe.querySelector("select");s.value=e.sort;const a=qe.querySelector(".trial-only input");let o;a.onchange=s.onchange=()=>{e.trialOnly=a.checked,e.sort=s.value,e.page=e.scroll=qe.querySelector(".sheet-content").scrollTop=0,o?o():Ki(n)};const l=qe.querySelector("[data-go=refresh]");l.onclick=()=>{e.scroll=e.page=0,Ki(n)},Ze&&(r.textContent=D.loading);const c=await pf({mine:n,sort:e.sort,page:e.page,trialOnly:e.trialOnly});if(!i.isConnected||!qe.open)return;const u=new Map;for(const{record:f,image:x,shown:S}of Te.album){if(!n&&(!S||Ze&&c))continue;const M="memory/"+f.stamp,R=f.id||M;u.set(R,{record:f,image:x,key:M,id:R,posted:Bc(R)})}if(!n){for(const[f,x]of $t)u.has(f)||u.set(f,{record:x,key:"post/"+f,id:f,posted:Bc(f)});if(!Ze||!c||!$t.size&&!e.page)for(const f of[128,3,200,60]){const x="trio/"+f;u.set(x,{key:x,id:x,image:Mr[f],n:f})}}const h=new Map,p=new Set(Te.album.map(f=>f.record.id)),m=[...u.values()],g=f=>f.record?.order.length??f.n;function v(){if(!Ze||n||!c||e.sort==="likes"){const x=e.sort==="count"?g:e.sort==="likes"?M=>Lo(M.id).count:()=>0,S=M=>Number.isFinite(M.posted)?M.posted:M.record?.stamp??0;m.sort((M,R)=>x(R)-x(M)||S(R)-S(M))}let f=0;for(const x of m)x.node.hidden=e.trialOnly&&!x.record?.level,x.node.hidden||f++,i.append(x.node);c?f?r.textContent=!pn&&!n?D.localPhotos:"":r.textContent=e.trialOnly?D.noTrials:D.noPhotos:r.textContent=D.offline}if((!Ze||n)&&(o=v),r.textContent="",Ze&&!n&&(e.page||ws)){const f=document.createElement("div");f.className="feed-pages";for(const[x,S]of[[-1,D.previousPage],[1,D.nextPage]]){if(x<0?!e.page:!ws)continue;const M=document.createElement("button");M.textContent=S,M.tabIndex=-1,M.onclick=()=>{e.page+=x,e.scroll=0,Ki(!1)},f.append(M)}r.after(f)}for(const f of m){let N=function(){const{liked:k,count:H}=Lo(S);T.setAttribute("aria-pressed",String(!!k)),T.setAttribute("aria-label",D.likeLabel(w,_,H)),T.innerHTML=wt(k?"liked":"like")+"<span>"+H.toLocaleString(D.locale)+"</span>"};var d=N;const{key:x,id:S,record:M}=f,R=f.node=document.createElement("div");R.dataset.key=x,R.innerHTML='<button class="photo"><img alt=""><span><b></b><strong></strong></span></button><button class="like"></button>';const P=R.querySelector(".photo");if(P.dataset.go=x,M?.level){const k=document.createElement("em");k.className="trial-stamp",k.textContent=D.trial,P.prepend(k)}const C=P.querySelector("img"),L=f.image||wn.get(S);L?C.src=L:h.set(C,f);const w=M?Ho(M):D.example,_=g(f).toLocaleString(D.locale)+D.unit;M&&rx(P,f,n),P.querySelector("b").textContent=w,P.querySelector("strong").textContent=_,P.onclick=()=>{e.scroll=qe.querySelector(".sheet-content").scrollTop};const T=R.querySelector(".like");if(Ze&&!M){T.remove();continue}if(Ze){const k=n||p.has(S);if(n&&!n1(S)){if(T.remove(),c){const U=document.createElement("small");U.className="private-bag",U.textContent=D.privateBag,P.querySelector("strong").after(U)}continue}const H=document.createElement("button");H.className="bag-options",H.textContent="•••",H.title=k?D.withdraw:D.flag,H.setAttribute("aria-label",H.title),H.onclick=()=>{e.scroll=qe.querySelector(".sheet-content").scrollTop,ix(n,k,S)},R.append(H)}T.onclick=async()=>{T.disabled=!0;try{await i1(S),N(),e.sort==="likes"&&v()}catch{r.textContent=D.likeError}finally{T.disabled=!1}},N()}v(),kr(i),nx(i,h),qe.querySelector(".sheet-content").scrollTop=e.scroll}function sx(){const n=D.guide;mn(D.how,`<div class="guide">
    <div class="lesson">${kt==="ja"?D.romajiGuide:n.catch}<small>${n.switch}</small></div>
    <div class="rules">
      <section><div>${wt("calm")}</div><h3>${D.practice}</h3>
        <strong>${n.practice}</strong><small>${n.unlimited}</small></section>
      <section><div>${wt("trial").repeat(3)}</div><h3>${D.trial}</h3>
        <strong>${n.trial}</strong><small>${n.wear}<br>${n.rank}</small></section>
    </div>
    <dl>
      <div><dt><kbd>Space</kbd></dt><dd><b>${n.release}</b><small>${n.rest}</small></dd></div>
      <div><dt><kbd>Enter</kbd></dt><dd><b>${n.end}</b><small>${n.confirm}</small></dd></div>
      <div><dt><i aria-hidden="true" class="touch-ring"></i></dt><dd><b>${n.touch}</b><small>${n.ripple}</small></dd></div>
    </dl>
    <div class="guide-choices">${sr("practice",D.practice)}${sr("trial",D.trial)}</div>
  </div>`)}function ax(){if(!Jn)return"";const n=Object.entries(Ra).map(([e,t])=>`<option lang="${e}" value="${e}"${Et===e?" selected":""}>${t}</option>`);return`<label class="language-row">${Hf}${D.language}<select data-language>${n.join("")}</select></label>`}function ox(){mn(D.settings,`
    ${ax()}<div class="mix">
      ${[["nature",D.nature],["chime",D.chime],["typing",D.typing],["catch",D.catchSound]].map(([n,e])=>"<label>"+e+'<input aria-label="'+e+D.volume+'" type="range" min="0" max="100" data-volume="'+n+'" value="'+Te[n]+'"><output>'+Te[n]+"</output></label>").join("")}
      <small>${Te.muted?D.muted:D.listen}</small>
    </div>
    ${sr("pond",D.watch)}<small>${D.pondHelp}</small>
    <p class="auto">${Ze?D.cloudNotice:pn?D.auto+"<br>"+D.published:D.ownInfo}</p>
    ${qi?`<label class="stats"><input type="checkbox" ${Mu()?"checked":""}> ${D.allowStats}</label>
      <small>${Ze?D.cloudStats:D.gaStats}</small>`:""}
    <button data-go="data-use" class="data-use">${D.dataUse}</button>`)}qe.oninput=n=>{const e=n.target.dataset.volume;e&&(x_(e,n.target.valueAsNumber),n.target.nextElementSibling.textContent=n.target.value,qe.querySelector(".mix small").textContent=D.listen)};qe.onchange=n=>{if(n.target.matches("select[data-language]")){uh(n.target.value)||mn(D.settings,'<p role="alert">'+D.languageError+"</p>");return}if(n.target.matches(".stats input")){Oh(n.target.checked),n.target.checked=Mu();return}n.target.dataset.volume&&(Fn(),y_(n.target.dataset.volume))};function Xf(n){const e=n.target.closest("[data-go]");if(!e)return;const t=e.dataset.go;if(t==="language"||t==="settings")return ox();if(t==="close"){wl();return}if(t==="profile"){mn(D.profile,`<form class="profile-edit">
      <label for="nickname">${D.name}</label>
      <div><input id="nickname" maxlength="12" autocomplete="off" required><button type="submit" class="primary">${D.save}</button></div>
      <small role="status">${D.renameHelp}${Ze?"<br>"+D.cloudNotice:""}</small>
      </form>${sr("mine",D.mine)}`);const i=qe.querySelector("input"),r=Ls(Te.name);i.value=r,qe.querySelector("form").onsubmit=s=>{s.preventDefault();const a=i.value.trim()||D.guest;if(a!==r&&!Q_(a)){qe.querySelector("[role=status]").textContent=D.nameError;return}bl(!0),qe.close()},i.focus();return}if(t!=="refresh"){if(e.matches(".photo")){location.hash=(location.hash==="#wall"?"wall/":"")+t;return}if(t==="data-use")return mn(D.dataUse,`
    <button data-go="settings" class="return" aria-label="${D.settings}">${wt("next")}</button>
    <div class="data-details">
      <h3>${D.storageTitle}</h3><p>${D.storageInfo}</p><p>${Ze?D.cloudWall:pn?D.wallInfo:D.ownInfo}</p>
      <h3>${D.analysisTitle}</h3>
      <p>${Ze?D.cloudInfo:qi?D.googleInfo:D.noInfo}${qi?D.excluded:""}</p>
      ${Ze||Jn?'<p class="policies"><a href="/'+Et+'/privacy/" target="_blank" rel="noopener noreferrer">'+D.privacy+'</a>　<a href="/'+Et+'/terms/" target="_blank" rel="noopener noreferrer">'+D.terms+"</a></p>":""}
      ${qi&&!Ze&&!xu?'<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">'+D.privacyLink+"</a>":""}
    </div>`);if(t==="how")return sx();if(t==="wall"||t==="mine"){Gf[t]={sort:"new",scroll:0},location.hash=t;return}if(t==="practice")return Vf();if(t==="length"||t==="level")return tx(e);if(t==="trial")return ex();if(t==="ranking")return Jc();if(t==="division")return Jc(e.dataset.id);qe.close(),location.hash=t}}jt.onclick=Xf;function wl(){clearTimeout(El),zs(),qe.close(),(location.hash==="#wall"||location.hash==="#mine")&&(location.hash="")}qe.oncancel=n=>{n.preventDefault(),wl()};function qf(n){const e=qe.getBoundingClientRect();return n.target===qe&&(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)}let Bo=!1;qe.onpointerdown=n=>{Bo=n.button===0&&qf(n)};qe.onclick=n=>{Bo&&qf(n)?(wl(),window.dispatchEvent(new CustomEvent("pondtap",{detail:{x:n.clientX,y:n.clientY}}))):Xf(n),Bo=!1};function lx(n,e,t,i,r,s){const a=[[],[]],o=[],l=[];function c(m,g=0){const v=m===r?i.mesh:t[e.indexOf(m)];if(!v)return;const d=v.rotation.z;let f;if(m!==r){const S=a[Number(m.moor)];f=S.find(M=>!M.busy),f||(f=A1(n,v.geometry),S.push(f)),f.busy=!0}const x=o.pop()??Qu(n,!0);l.push({f:m,wear:g,mesh:v,rig:f,poi:x,spin:d,x:m.x,y:m.y,age:0})}function u(m){const{f:g,mesh:v,rig:d,poi:f}=m;d?(d.group.visible=!1,d.busy=!1):(v.material.uniforms.alert.value=0,v.renderOrder=2),f.mesh.visible=!1,o.push(f),v.visible=!1,s(g)}function h(m,g,v,d){for(let f=l.length-1;f>=0;f--){const x=l[f],{f:S,mesh:M,rig:R,poi:P,spin:C}=x,L=x.age+=m;if(L>=.76||R&&!e.includes(S)){u(x),l.splice(f,1);continue}const w=Oe(L/.39),_=Oe((L-.51)/.25),T=Oe(L/.24),N=Oe(L/.125),k=(1+.34*w)*(1-_),H=x.x+(Math.max(105,Math.min(g-105,x.x+12))-x.x)*w+24*_,U=x.y+Math.min(56,v-108-x.y)*w+85*_,I=S.size*k;(d||f<l.length-1)&&(x.retired=!0),P.mesh.visible=!x.retired,x.retired||P.show(H,U,I*(.49+.075*w),1-_,.71+.176*w,x.wear),R?(M.visible=!1,R.show(S,H,U,I,C,T,N)):(M.visible=!0,M.renderOrder=4,M.rotation.z=C,M.material.uniforms.alert.value=N,M.scale.setScalar(I),M.position.set(H-52*k*Math.cos(C),U-52*k*Math.sin(C),225))}}function p(){l.forEach(u),l.length=0}return{begin:c,tick:h,clear:p,has:m=>l.some(g=>g.f===m)}}const Yf=new URLSearchParams(location.search),eu=Yf.get("edge"),cx=["stay","soft"].includes(eu)?eu:"free",Aa=Yf.get("labels")!=="few",ux=`
  <div class="papers" role="status" hidden>${wt("trial").repeat(3)}</div>
  <div class="announcement" role="status">${wt("calm")}<span>${D.announce}</span></div>
  <div class="hint" hidden></div>
  <div class="controls">
    <button class="sound" type="button" aria-label="${D.sound}" aria-pressed="true">
      ${wt("speaker")}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/>
      <path class="on" d="M16 8q3 4 0 8M19 5q5 7 0 14"/><path class="muted" d="m16 10 5 5m0-5-5 5"/></svg>
    </button>
    <button class="finish"><span class="count"></span><span class="action"></span><kbd>Enter</kbd></button>
  </div>`;function fx(n,e,t,i,r,s){const a=document.createElement("div");a.id="play",a.dataset.typing=kt,a.hidden=!0,a.innerHTML=ux,kr(a),document.body.insertBefore(a,document.querySelector("#results"));const o=document.createElement("dialog");o.id="finish-check",o.setAttribute("aria-labelledby","finish-question"),o.innerHTML=`${wt("calm")}<h2 id="finish-question"></h2>
    <div><button data-confirm>${D.yes}<kbd>Enter</kbd></button><button data-resume>${D.no}</button></div>`,document.body.append(o);const l=o.querySelector("[data-confirm]");let c;const u=a.querySelector(".papers"),h=a.querySelector(".hint"),p=a.querySelector(".count"),m=a.querySelector(".action"),g=a.querySelector(".sound"),v=a.querySelector(".finish");let d,f,x,S,M,R,P;const C={size:128},L=lx(n,e,t,i,C,J),w=W_();let _,T=[],N=0,k,H,U;function I(){p.textContent=_.count?_.count+D.unit:"",m.textContent=_.count?D.seeBag:D.goHome}function G(){if(u.hidden=!x,!x)return;const{left:b,wear:Me}=x,le=D.papers(b);if(u.getAttribute("aria-label")!==le){u.setAttribute("aria-label",le);for(const[oe,ee]of[...u.children].entries())ee.classList.toggle("used",oe>=b),ee.style.setProperty("--wear",oe>=b?1:0)}b&&u.children[b-1].style.setProperty("--wear",Me.toFixed(3))}function X(b){S=b,M=null,R=!1,x=S?j_(S):null,G(),g.setAttribute("aria-pressed",String(xi())),_=q_(),d=qo(),J_(d,S),P=!S&&Te.length==="long"?"long":"auto",zh(S,P,_),a.hidden=!1,h.hidden=!0,I(),f??=Qu(n)}function J(b){b===C?i.caught():e.includes(b)&&ul(b,k,H)}function W(){if(_){clearTimeout(c),o.close(),a.classList.remove("announcing","confirming"),Ia("left"),a.hidden=!0;for(const b of T)b.el.remove();L.clear(),f.mesh.visible=!1,_=null,R=!1,T=[]}}g.onclick=()=>{__(),g.setAttribute("aria-pressed",String(xi())),xi()&&To("catch"),g.blur()};function te(b=!1){if(!(!_||R)&&(_.settlePendingSwitch(),!(!M&&ye(0)))){if(R=!0,Ia(b?"exhausted":_.count?"finished":"empty"),!_.count&&!b){s(null),location.hash="";return}if(s({..._.record(),id:d,level:S,practiceLength:P,name:Te.name,stamp:Date.now(),exhausted:b,...b?{misses:_.misses,papers:3-x.left}:{}}),!S){location.hash="bag";return}a.classList.add("announcing"),c=setTimeout(()=>{location.hash="bag"},1500)}}function ce(){o.close(),a.classList.remove("confirming"),Ol(!1)}o.querySelector("[data-resume]").onclick=ce,o.oncancel=b=>{b.preventDefault(),ce()},o.onclick=b=>{if(b.target!==o)return;const Me=o.getBoundingClientRect();(b.clientX<Me.left||b.clientX>Me.right||b.clientY<Me.top||b.clientY>Me.bottom)&&ce()},o.onkeydown=b=>{b.key==="Enter"&&(b.preventDefault(),!b.repeat&&!b.isComposing&&!b.metaKey&&!b.ctrlKey&&!b.altKey&&l.click())},l.onclick=()=>{ce(),te()},v.onclick=()=>{if(v.blur(),!(!_||R||M||o.open)){if(S||!(_.correct||_.misses||_.pending)){te();return}o.querySelector("h2").textContent=_.count?D.confirmBag:D.confirmHome,Ol(!0),a.classList.add("confirming"),cf(o)}};function Z(b){const Me=_.session(b),le=Me.typedRomaji();if(b.el.classList.toggle("active",_.active.includes(b)),b.el.classList.toggle("progress",!!le),kt==="ja"){const oe=Me.activeKanaCount(),ee=document.createElement("u");ee.textContent=b.word.reading.slice(0,oe),b.el.querySelector("b").replaceChildren(ee,b.word.reading.slice(oe))}b.el.querySelector("i").textContent=le,b.el.querySelector("strong").textContent=Me.remainingRomaji(),b.w=b.el.offsetWidth,b.h=b.el.offsetHeight}function ke(b){const Me=b===C?4:b.moor?2:0,le=w(Me,T,P);if(!le)return!1;const oe=document.createElement("div");oe.className="word",oe.dataset.species=Me,oe.lang=kt,oe.innerHTML=(kt==="ja"?"<span>"+le.title+"</span><b></b>":"")+"<em><i></i><strong></strong></em>",a.append(oe);const ee={word:le,id:Me,f:b,el:oe,side:0,keys:Kn.spelling(le.reading).length};return T.push(ee),Z(ee),!0}function Ue(b,Me=!1){const le=_.selected;Me||_.remove(b),!le&&_.selected&&(_.selected.began=N),b.el.remove(),T.splice(T.indexOf(b),1)}function $(){const b=_.active;_.cancel(),b.forEach(Z)}function ne(b){if(!_||o.open||R||M||b.repeat||b.altKey||b.ctrlKey||b.metaKey)return;if(b.isComposing||b.key==="Process"){h.textContent=D.ime,h.hidden=!1;return}if(b.key==="Enter"&&b.target.tagName!=="BUTTON"){b.preventDefault(),v.click();return}if(b.key==="Escape"||b.key==="Backspace"||b.code==="Space"&&b.target.tagName!=="BUTTON"){b.preventDefault(),_.active.length?($(),ye(0)):b.key==="Escape"&&v.click();return}const Me=b.key.toLowerCase();if(!Kn.keyPattern.test(Me)||!T.length)return;b.preventDefault(),h.hidden=!0;const le=_.selected,oe=_.active,ee=_.press(Me,T);if(!(ee==="miss"&&ye(0))&&!(ee==="pending"||ee==="idle")){if(ee==="miss"){le&&(le.miss=N+.16,le.el.classList.add("miss"));return}for(const Ne of new Set([...oe,..._.active]))Ne!==ee&&Z(Ne);if(To(ee==="typing"?"typing":"catch"),ee==="typing"){const Ne=_.selected;Ne&&Ne!==le&&(Ne.began=N,r(Ne.f.x,Ne.f.y))}else I(),Ue(ee,!0),L.begin(ee.f,x?.wear),r(ee.f.x,ee.f.y)}}function ge(){const b=innerWidth/k,Me=innerHeight/H,le=V=>V.x>0&&V.y>0&&V.x<k&&V.y<H,oe=V=>le(V)&&(Aa||Math.min(V.x,k-V.x)*b>55&&V.y*Me>58&&(H-V.y)*Me>83),ee=V=>!T.some(Se=>Se.f===V)&&!L.has(V);for(const V of[...T]){const Se=V.f;(!(Se===C?i.mesh.visible:e.includes(Se))||!le(Se))&&Ue(V)}if(i.mesh.visible&&oe(C)&&ee(C)&&ke(C),Aa){for(const V of e)oe(V)&&ee(V)&&ke(V);return}const Ne=innerWidth<610?3:innerWidth<1e3?4:5;for(;T.filter(V=>V.f!==C).length>Ne;){const V=T.findLast(Se=>Se.f!==C&&!_.active.includes(Se));if(!V)break;Ue(V)}for(;T.filter(V=>V.f!==C).length<Ne;){let V,Se=-1;for(const De of e){if(!ee(De)||!oe(De))continue;const je=Math.min(400,...T.map(y=>Math.hypot(y.f.x-De.x,y.f.y-De.y))),A=je+(De.moor&&!T.some(y=>y.f.moor)?110:0);je>110&&A>Se&&(V=De,Se=A)}if(!V||!ke(V))break}}function be(){const b=innerWidth/k,Me=innerHeight/H,le=[];x&&le.push({left:0,right:178,up:0,bottom:76}),h.hidden||le.push({left:innerWidth/2-150,right:innerWidth/2+150,up:innerHeight-(innerWidth<=850?105:68),bottom:innerHeight});const oe=e.map(V=>{const Se=V.size*b,De=(V.moor?.78:.66)*Se,je=.26*Se,A=V.x*b,y=innerHeight-V.y*Me,B=Math.cos(V.heading),K=-Math.sin(V.heading),se=.146*Se;return{f:V,left:A+Math.min(-De*B,je*B)-se,right:A+Math.max(-De*B,je*B)+se,up:y+Math.min(-De*K,je*K)-se,bottom:y+Math.max(-De*K,je*K)+se}});if(i.mesh.visible&&!L.has(C)){const V=C.x*b,Se=innerHeight-C.y*Me,De=C.size*b;oe.push({f:C,left:V-.52*De,right:V+.52*De,up:Se-.34*De,bottom:Se+.34*De})}if(f.mesh.visible){const{x:V,y:Se}=f.mesh.position,De=f.mesh.scale.x*b;le.push({left:V*b-De*.55,right:V*b+De,up:innerHeight-Se*Me+De,bottom:innerHeight-Se*Me+3*De})}const ee=_.selected,Ne=ee?[ee,...T.filter(V=>V!==ee)]:T;for(const V of Ne){V.miss&&N>=V.miss&&(V.el.classList.remove("miss"),V.miss=0);const Se=V.f.x*b,De=innerHeight-V.f.y*Me,je=oe.find(_e=>_e.f===V.f),A=V.f.size*b*(ee===V?.52:.28)+6;let y,B=1/0;const K=je?Math.min(-A,je.up-De-5):-A,se=je?Math.max(A,je.bottom-De+5):A,Q=[[0,K-V.h],[0,se],[A+10,-V.h/2],[-A-10,-V.h/2]];Aa&&Q.push([0,K-V.h*2-9],[0,se+V.h+9],[A+6,K-V.h],[-A-6,K-V.h]);for(const[_e,[he,Re]]of Q.entries()){const Pe=Se+he-(_e===2||_e===6?0:_e===3||_e===7?V.w:V.w/2),re=De+Re,pe=Math.max(8,Math.min(innerWidth-8-V.w,Pe)),Fe=Math.max(9,Math.min(innerHeight-10-V.h,re)),xe={left:pe,up:Fe,right:pe+V.w,bottom:Fe+V.h};let me=_e*6+(_e===V.side?0:11)+Math.abs(pe-Pe)+Math.abs(Fe-re);V===ee&&_e===1&&(me+=175),xe.right>innerWidth-266&&xe.bottom>innerHeight-86&&(me+=400);for(const ze of le)xe.right+10>ze.left&&xe.left<ze.right+10&&xe.up<ze.bottom+8&&xe.bottom+8>ze.up&&(me+=500);for(const ze of oe)xe.right>ze.left&&xe.left<ze.right&&xe.up<ze.bottom&&xe.bottom>ze.up&&(me+=ze.f===V.f?155:42);me<B&&(y=xe,B=me,V.nextSide=_e)}V.side=V.nextSide,le.push(y),V.el.style.transform="translate("+Math.round(y.left)+"px,"+Math.round(y.up)+"px)",V.el.style.opacity=ee&&ee!==V?".76":"1"}}function ye(b){if(!x||M)return!1;const Me=_.selected,le=x.wear,oe=x.soak(b,Me?.keys,_.misses);if(oe){const ee=Me?.f;M={at:N,x:ee?.x??k*.5,y:ee?.y??H*.5,r:(ee?.size??120)*.5},r(M.x,M.y),$()}return x.wear!==le&&G(),oe}function ie(){return _?.selected&&!R?{f:_.selected.f,edge:o.open?"stay":cx}:null}function Be(b,Me,le,oe){if(!_)return;if(R||o.open){f.mesh.visible=!1,L.tick(b,Me,le,!1);return}if(N+=b,a.classList.toggle("night",oe>.5),k!==Me||H!==le||U!==innerWidth){U=innerWidth,k=Me,H=le;for(const V of T)Z(V)}const ee=i.mesh;C.x=ee.position.x+52*Math.cos(ee.rotation.z),C.y=ee.position.y+52*Math.sin(ee.rotation.z),ge(),f.mesh.visible=!1,M||ye(b);const Ne=_.selected;if(M){const V=Nn((N-M.at)/.62);f.show(M.x+15*V,M.y-42*V*V,M.r,1-Oe((V-.56)/.44),.75,1,Oe(V*1.65)),V===1&&(x.left===0?te(!0):(x.replace(_.misses),M=null,G()))}else if(Ne){const V=Ne.f,Se=N-Ne.began,De=Oe(Se/.19);f.show(V.x+10*(1-De),V.y-23*(1-De),V.size*(.55-.065*De),.6+.4*De,.71-.22*Nn(Se/4),x?.wear)}be(),L.tick(b,Me,le,!!Ne||!!M)}return{start:X,stop:W,key:ne,tick:Be,steering:ie,visitor:C,get blocked(){return R||o.open},get running(){return!!_}}}if(document.documentElement.lang!==Et){document.documentElement.lang=Et;const n=document.querySelector("link[rel=manifest]");n&&Et==="en"&&(n.href="/en/site.webmanifest"),document.title=(Et==="en"?_i.latin:_i.title)+" — "+D.subtitle,document.querySelector("canvas").setAttribute("aria-label",D.pondAlt),document.querySelector("#results nav").setAttribute("aria-label",D.results);for(const[e,t]of[["save","save"],["play","replay"],["back","home"]]){const i=document.querySelector('[data-action="'+e+'"]');i.lastChild.textContent=D[t],e==="save"&&(i.title=D.download)}}const hx=$1(document.querySelector("#results"),document.querySelector("#poster")),$f=/^#wall\/post\/([0-9a-f]{32})$/;let An=null,jf=!1,tu=!1,Kf,gi=!1,on,Zf,nu=0;async function Qf(){const n=++nu,e=location.hash.startsWith("#wall/"),t=e?location.hash.replace("#wall/","#"):location.hash,i=location.hash.match($f)?.[1];if(i&&!$t.has(i)){if(await pf({id:i}),n!==nu)return;if(!$t.has(i)){location.hash="wall";return}}const r=t.match(/^#(trio)\/([1-9]\d{0,4})$/)??t.match(/^#(result|red)\/(3|60|128|200)$/),s=Number(r?.[2]);An=location.hash.match(/^#challenge\/(easy|normal|hard)$/)?.[1]??(location.hash==="#play"?"calm":null);const o=t.match(/^#memory\/(\d+)$/),l=i?$t.get(i):location.hash==="#bag"?Zf:o?Te.album.find(c=>c.record.stamp===Number(o[1]))?.record:null;gi=!!l||!!s&&(r[1]!=="result"||s===3||s===128),bl(!jf&&!gi&&!An&&location.hash!=="#pond"&&!document.body.hasAttribute("data-check")),on?.stop(),hx(l?l.order.length:s,r?.[1],l,e?"wall":o?"mine":""),(t==="#mine"||t==="#wall")&&(vi("gallery_open",{mode:t.slice(1)}),Ki(t==="#mine")),An&&on?.start(An==="calm"?null:An),gi||(tu?Kf?.():(tu=!0,dx()))}performance.getEntriesByType("navigation")[0]?.type==="reload"&&location.href.includes("#")&&!$f.test(location.hash)&&history.replaceState(history.state,"",location.href.split("#")[0]);window.addEventListener("hashchange",Qf);Qf();function dx(){const n=document.querySelector("canvas"),e=n.getContext("webgl2",{alpha:!1,antialias:!1});if(e){const t=new al({canvas:n,context:e});new Cp().load("/bed.png",i=>px(t,i))}else{jf=!0,bl(!1);const t=document.createElement("p");t.textContent=D.webgl,n.replaceWith(t)}}function px(n,e){const t=n.domElement,i=new Us(0,1,1,0,.1,700);i.position.z=400;const r={value:new tt},s={value:0},a=[],o=[],l=new Gu,c=Es(),u=Es(!0),h=P_(),p=D_(location.search,fs()?"morning":"noon");l.add(h.mesh),window.addEventListener("keydown",U=>{if(!(gi||Qc()||U.repeat||U.metaKey||U.ctrlKey||U.altKey)){if(on?.running){on.key(U);return}if(location.hash==="#pond"){U.preventDefault(),location.hash="";return}if(U.target.tagName!=="BUTTON"){if(U.code==="Space"){U.preventDefault(),fs()&&Vf();return}U.key.toLowerCase()==="t"&&h.enter(),U.key.toLowerCase()==="d"&&p.toggleSpeed()}}});const m=new Ln(1,1,{minFilter:qn,generateMipmaps:!0,samples:2,resolveDepthBuffer:!1}),g=new Ln(1,1,{depthBuffer:!1,format:Zo}),v=U_(r,s),d=N_(r,s,e,m.texture,g.texture,p.weights);v.frustumCulled=d.frustumCulled=!1,n.setClearColor(0,0);let f=0,x=0,S=1;function M(){const U=innerWidth/innerHeight,I=Eo.clamp(941*Math.sqrt(16/9/U),790,1330),G=I*U;for(const W of a)W.x*=G/f,W.y*=I/x;f=G,x=I,r.value.set(f,x),i.right=f,i.top=x,i.updateProjectionMatrix();const X=Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))*S;n.setPixelRatio(X),n.setSize(innerWidth,innerHeight,!1),d.material.uniforms.pixels.value=t.width/f,m.setSize(t.width,t.height),g.setSize(Math.ceil(f*.55),Math.ceil(x*.55)),v.material.uniforms.texelArea.value=f*x/(g.width*g.height);const J=Eo.clamp(Math.round(f*x/126e3),6,17);for(;a.length<J;){const W=M_(f,x,a,a.length),te=T_(W.moor?u:c,W);a.push(W),o.push(te),l.add(te)}for(;a.length>J;){a.pop();const W=o.pop();l.remove(W),W.material.dispose()}}M(),n.setRenderTarget(m),n.compile(l,i),n.setRenderTarget(null),window.addEventListener("resize",M);let R=0,P=1.5,C=0,L=0,w=0;document.addEventListener("visibilitychange",()=>{R=0});function _(U,I){d.material.uniforms.ripples.value[C].set(U,I,s.value),C=1-C}let T=2;window.addEventListener("pointerdown",U=>{gi||on?.blocked||Qc()||U.button!==0||U.target.closest("button,a,input,select")||U.target!==t&&!U.target.closest("#home")||N(U.clientX,U.clientY)}),window.addEventListener("pondtap",({detail:U})=>N(U.x,U.y));function N(U,I){if(gi)return;const G=t.getBoundingClientRect(),X=(U-G.left)*f/G.width,J=(G.bottom-I)*x/G.height;d.material.uniforms.ripples.value[T].set(X,J,s.value),T=T===2?3:2,S_(a,X,J),Bh(An?null:fs()?"home":"pond")}on=fx(l,a,o,h,_,U=>{if(U){U.phase=p.phase,U.id??=qo();const I=Vh(U);(I||!Ze)&&gl(U),I||(U.storageError=!0,Ze&&(Te.album[0].shown=!1))}Zf=U}),An&&on.start(An==="calm"?null:An);let k=!0;Kf=()=>{k||(k=!0,R=0,requestAnimationFrame(H))};function H(U){if(gi){k=!1;return}const I=R?(U-R)*.001:0;R=U;const G=Math.min(I,.05);s.value+=G,p.advance(G,fs()),v_(p.weights);const X=on.steering();h.update(G,f,x,X?.f===on.visitor?X.edge:null),b_(a,f,x,G,X);for(let J=0;J<a.length;J++){const W=a[J],te=o[J],ce=te.material.uniforms,Z=W.size*(W.moor?1.15:.97);te.visible=W.x>=-Z&&W.x<=f+Z&&W.y>=-Z&&W.y<=x+Z,te.visible&&(te.scale.setScalar(W.size),te.position.set(W.x,W.y,100*W.depth),te.rotation.z=W.heading+Math.PI,ce.phase.value=W.phase,ce.fan.value=W.fan,ce.turn.value=W.turn)}if(on.tick(G,f,x,p.weights[3]),s.value>P){const J=a[Math.floor(Math.random()*a.length)];_(J.x+Math.cos(J.heading)*J.size*.23,J.y+Math.sin(J.heading)*J.size*.23),P=s.value+2.3+Math.random()*4}n.setRenderTarget(g),n.render(v,i),n.setRenderTarget(m),n.render(l,i),n.setRenderTarget(null),n.render(d,i),++w===1&&t.classList.add("ready"),I>.022&&I<.16&&L++,w%180===0&&(L>72&&S>.71&&(S*=.83,M()),L=0),requestAnimationFrame(H)}requestAnimationFrame(H)}
