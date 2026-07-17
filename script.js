const chapters = [
  {
    id: "hook",
    title: "她沒有來",
    chapter: "序章",
    place: "畢業展倒數 62 分鐘",
    type: "cinematic",
    image: "assets/hero-empty-chair.png",
    time: "17:18",
    previous: "今天是小岑第一次把自己的手繪地圖放進畢業展。",
    turningPoint: "她沒有出現，但書包留在座位上。",
    dilemma: {
      hook: "玩家不是偵探，是曾經陪小岑做地圖的青年志工。",
      pressure: "如果你第一反應是責備，她會更不敢說；如果你只安慰，又可能錯過最後一班車。",
      payoff: "理解：教育不平等常先以『孩子失約』的樣子出現。"
    },
    mission: "先確認：這不是單純缺席。找出她留下的三個訊號。",
    narration: {
      feeling: "她的地圖已經貼上牆，座位卻空著。老師看著那個書包，聲音很輕：她昨天明明說一定會來。",
      thinking: "故事的核心不是『找一個失蹤的孩子』，而是從一個看似個人失約的事件，拆出背後交織的條件。"
    },
    beats: [
      { id: "empty_seat", title: "空座位", text: "座位牌還在。這不像逃走，比較像她原本打算回來。", factor: "心理安全" },
      { id: "bag_left", title: "書包沒帶走", text: "水壺、聯絡簿、鑰匙都在。她離開時一定以為自己只是暫時出去。", factor: "照顧責任", item: "書包" },
      { id: "last_bus", title: "18:20", text: "黑板角落寫著最後一班車時間。這個數字會一路追著她。", factor: "交通距離", item: "班車時刻表" }
    ]
  },
  {
    id: "bag",
    title: "書包裡的一天",
    chapter: "第一章",
    place: "教室後排",
    type: "search",
    image: "assets/ch01-bag.png",
    time: "17:23",
    previous: "書包證明她原本要回來。",
    turningPoint: "裡面的東西顯示，她今天不是只有一個任務。",
    dilemma: {
      hook: "書包不是道具箱，而是她把一天壓進去後留下的證詞。",
      pressure: "你必須判斷哪些線索代表『今天的路線』，哪些只是背景雜訊。",
      payoff: "理解：困境通常是生活條件疊加，而不是單一事件。"
    },
    mission: "翻找書包，重建小岑今天被哪些事同時拉住。",
    narration: {
      feeling: "書包打開時，掉出來的不是祕密，是一整天的順序：作業、藥袋、地圖、弟弟的水壺蓋。",
      thinking: "孩子的困境不會自己標註成議題。它通常藏在生活物件裡：誰要被照顧、哪一段路很暗、哪一題一直不會。"
    },
    objects: [
      { id: "receipt", label: "藥袋收據", x: 20, y: 58, text: "收據時間是 15:40。放學後，她先去了衛生所，不是自由地消失。", factor: "健康照顧", item: "收據夾" },
      { id: "practice", label: "分數練習卷", x: 49, y: 44, text: "練習卷上有很重的橡皮擦痕。空白不是沒努力，是努力後仍然沒被接住。", factor: "學習落差" },
      { id: "map", label: "手繪地圖", x: 73, y: 63, text: "地圖圈出學校、衛生所、站牌、市場。這不是作品草稿，是她今天的求生路線。", factor: "社區資源", item: "手繪地圖" }
    ]
  },
  {
    id: "chat",
    title: "她說她沒事",
    chapter: "第二章",
    place: "站牌旁的手機",
    type: "chat",
    image: "assets/ch02-bus-phone.png",
    time: "17:31",
    previous: "書包裡的地圖指向衛生所與站牌。",
    turningPoint: "老師手機跳出小岑的訊息：『我沒事。』",
    dilemma: {
      hook: "她說『我沒事』，但其實是在試探你會不會把她當麻煩。",
      pressure: "回覆太急，信任下降；回覆太慢，時間流失。",
      payoff: "理解：求助管道存在，不代表孩子有安全感使用。"
    },
    mission: "選擇回覆方式。你的第一句話會決定她願不願意把門打開。",
    narration: {
      feeling: "她回得很短，短到像在把自己收起來。可是手機畫面停在輸入中，代表她其實還想說。",
      thinking: "求助不是按鈕。孩子是否敢說，取決於她預期自己會被理解、被責備，還是被要求再撐一下。"
    },
    messages: [
      { from: "teacher", text: "小岑，畢業展快開始了。你現在安全嗎？" },
      { from: "cyan", text: "我沒事。" },
      { from: "cyan", text: "我可能趕不上 18:20。" }
    ],
    choices: [
      { text: "你不用先解釋。先告訴我你現在在哪裡，安全比較重要。", trust: 2, factor: "心理安全" },
      { text: "你這樣大家會很擔心，畢業展快開始了。", trust: -1, factor: "社會期待" },
      { text: "你是不是又忘了時間？先回來再說。", trust: -2, factor: "標籤化" }
    ],
    success: "小岑回：『我在衛生所外面。阿嬤還沒好，弟弟在市場等我。我不是不想去，我怕老師覺得我又搞砸。』"
  },
  {
    id: "route",
    title: "不是最短路",
    chapter: "第三章",
    place: "社區路線圖",
    type: "route",
    image: "assets/ch03-route.png",
    time: "17:38",
    previous: "訊息確認：她在衛生所，還要去市場接弟弟。",
    turningPoint: "手繪地圖上有一條近路，但那段沒有路燈。",
    dilemma: {
      hook: "地圖上最短的路，現實裡可能是最不敢走的路。",
      pressure: "選錯路線，她可能趕上時間，卻犧牲安全。",
      payoff: "理解：交通平權包含安全感、班次、路燈和照顧責任。"
    },
    mission: "排出可行路線。不是最短，而是小岑真的敢走、也趕得上的路。",
    narration: {
      feeling: "地圖上看起來很近的地方，在天黑後會變遠。因為有些路不是距離，是害怕。",
      thinking: "交通平權不是只有公里數。班次、路燈、照顧責任與安全感會一起決定可達性。"
    },
    stops: [
      { id: "clinic", label: "衛生所", minutes: 0 },
      { id: "market", label: "市場接弟弟", minutes: 18 },
      { id: "litroad", label: "有路燈的路", minutes: 20 },
      { id: "bus", label: "18:20 站牌", minutes: 11 }
    ],
    correctOrder: ["clinic", "market", "litroad", "bus"],
    factor: "交通距離"
  },
  {
    id: "phone",
    title: "手機剩 4%",
    chapter: "第四章",
    place: "衛生所等待區",
    type: "code",
    image: "assets/ch04-clinic.png",
    time: "17:46",
    previous: "路線成立，但只要衛生所再等久一點，全部都會斷掉。",
    turningPoint: "她的手機快沒電，裡面有一則沒送出的訊息。",
    dilemma: {
      hook: "她不是不回訊息，是手機快沒電，也不知道怎麼把『照顧阿嬤』說得不像藉口。",
      pressure: "你要用已知線索解開手機，才看得到她沒送出的話。",
      payoff: "理解：數位資源不是有手機就好，關鍵是能否在需要時求助。"
    },
    mission: "解開手機。提示：她今天最在意的四位數，不是生日，是最後班車。",
    narration: {
      feeling: "手機剩 4%。螢幕上有一道裂痕，像把每個訊息都切成兩半。",
      thinking: "數位資源的問題不只是有沒有手機，還包含電量、網路、隱私、可使用時間與是否有人協助解讀。"
    },
    answer: "1820",
    factor: "數位資源",
    unlockedText: "手機打開後，草稿訊息寫著：『老師，我想去畢業展，可是如果我不接弟弟，他會一個人在市場。』這一刻，缺席不再是缺席，而是選擇被迫互相撞在一起。"
  },
  {
    id: "market",
    title: "市場那盞燈",
    chapter: "第五章",
    place: "媽媽的市場攤位",
    type: "dialogue",
    image: "assets/ch05-market.png",
    time: "17:57",
    previous: "手機草稿說明她還要接弟弟。",
    turningPoint: "市場阿姨說：小岑每週三都會先來幫弟弟穿外套，再趕車。",
    dilemma: {
      hook: "市場不是支線，是她每天放學後的第二個教室。",
      pressure: "問法如果像審問，她只會道歉；問法如果讓她有主體，她會說出真正需要。",
      payoff: "理解：被稱讚懂事的孩子，可能正在失去自己的時間。"
    },
    mission: "選三個問法。你要問出她的生活順序，而不是把她逼成辯解。",
    narration: {
      feeling: "市場的燈亮起來時，她把弟弟的外套拉鍊拉好。那個動作很熟，熟到不像臨時幫忙。",
      thinking: "照顧責任常被稱讚成懂事，但當它每天擠壓學習、休息與參與機會時，就不能只被浪漫化。"
    },
    prompts: [
      { text: "你每週都要先來接弟弟嗎？", trust: 2, reveal: "她說週三媽媽最忙，弟弟會在攤位等她。" },
      { text: "如果今天不用接弟弟，你最想先去哪裡？", trust: 2, reveal: "她說想去畢業展，也想問老師分數那一題。" },
      { text: "你希望我們幫你改變哪一段時間？", trust: 2, reveal: "她說：『放學到最後一班車中間，如果有人能陪弟弟一下就好了。』" },
      { text: "你為什麼不早點說？", trust: -1, reveal: "她低頭說：『說了也像我在找藉口。』" },
      { text: "那你今天到底還來不來？", trust: -2, reveal: "她只回：『對不起。』" }
    ],
    factor: "照顧責任"
  },
  {
    id: "desk",
    title: "把責備拆開",
    chapter: "第六章",
    place: "輔導角落",
    type: "sort",
    image: "assets/ch06-teacher-desk.png",
    time: "18:05",
    previous: "市場讓大家看見：她不是不想來，而是同時扛著別人的需要。",
    turningPoint: "老師把便利貼攤開：如果不分類，所有錯都會回到小岑身上。",
    dilemma: {
      hook: "老師不是沒看見，而是看到太多散落的線索。",
      pressure: "如果分類錯，支持方案就會找錯對象：叫孩子努力，卻沒有改變條件。",
      payoff: "理解：孩子、家庭、制度是不同層次，要用不同方法支持。"
    },
    mission: "把線索分成三類：孩子正在承受、家庭條件壓力、制度與資源缺口。",
    narration: {
      feeling: "老師的抽屜裡有很多便利貼。每一張都像一句『我有看到』，但也像一句『我還沒來得及』。",
      thinking: "教育平權的深度在於辨識層次：孩子做了什麼、家庭承擔什麼、制度沒有補上什麼。"
    },
    cards: [
      { id: "fractions", text: "分數概念卡住", target: "child", factor: "學習落差" },
      { id: "care", text: "放學要接弟弟", target: "family", factor: "照顧責任" },
      { id: "busgap", text: "課輔結束後沒有車", target: "system", factor: "制度設計" },
      { id: "silent", text: "怕被說又沒做到", target: "child", factor: "心理安全" },
      { id: "clinic", text: "阿嬤回診無人陪", target: "family", factor: "健康照顧" },
      { id: "library", text: "圖書角開放時間錯開", target: "system", factor: "社區資源" }
    ],
    buckets: [
      { id: "child", label: "孩子正在承受" },
      { id: "family", label: "家庭條件壓力" },
      { id: "system", label: "制度與資源缺口" }
    ]
  },
  {
    id: "board",
    title: "小岑不是問題",
    chapter: "第七章",
    place: "學校會議室",
    type: "board",
    image: "assets/ch07-meeting.png",
    time: "18:12",
    previous: "便利貼分類後，問題不再只剩『她沒來』。",
    turningPoint: "白板上的一句話，會決定後續是責備她，還是改變條件。",
    dilemma: {
      hook: "白板上的一句話會決定接下來所有人要處理什麼。",
      pressure: "如果問題句寫成『她不重視』，下一步只會是規訓；如果寫成條件擠壓，解方才會出現。",
      payoff: "理解：議題框架會決定行動方向。"
    },
    mission: "改寫問題句。不要把小岑寫成問題本身。",
    narration: {
      feeling: "白板上不能只寫『小岑缺席』。那太短了，短到把所有真正發生的事都擦掉。",
      thinking: "議題表述會決定行動方向。如果問題被寫成孩子個人失敗，解方就會變成要求孩子再努力。"
    },
    options: [
      { id: "bad", text: "小岑不夠重視學習與畢業展。", good: false },
      { id: "mid", text: "小岑需要更好的時間管理。", good: false },
      { id: "good", text: "小岑的學習、照顧、交通與安全需求同時被擠壓，讓她無法穩定參與。", good: true }
    ],
    factor: "系統協作"
  },
  {
    id: "plan",
    title: "她趕上了，然後呢？",
    chapter: "終章",
    place: "畢業展開始後",
    type: "plan",
    image: "assets/ch08-final-exhibit.png",
    time: "18:24",
    previous: "小岑趕上展覽，但明天的路還是一樣長。",
    turningPoint: "結局不是她有沒有趕上，而是大家願不願意一起改變那條路。",
    dilemma: {
      hook: "她趕上了，但明天的路沒有因此變短。",
      pressure: "你只能選三個可持續行動，不能把所有事都變成一次性熱血。",
      payoff: "理解：青年行動的重點不是拯救，而是穩定補上一條支持線。"
    },
    mission: "選擇三個可持續行動。你不是來拯救她，而是幫支持網多接上一條線。",
    narration: {
      feeling: "小岑趕上了。她站在自己的地圖前，說那條路不是最短，可是有人一起走時，就沒那麼暗。",
      thinking: "教育平權的行動不必宏大，但要可持續、尊重孩子主體，並且真的改變條件。"
    },
    actions: [
      { id: "tutor", text: "每週固定一次分數陪讀", persona: "companion" },
      { id: "route", text: "協助學校盤點課後交通缺口", persona: "analyst" },
      { id: "story", text: "做一篇不責備孩子的倡議圖文", persona: "amplifier" },
      { id: "resource", text: "媒合圖書角延長開放與手足活動", persona: "connector" },
      { id: "meal", text: "串接晚餐與等車安全據點", persona: "connector" }
    ],
    factor: "公民行動"
  }
];

const factorDescriptions = {
  "心理安全": "孩子敢不敢說，決定支持能不能進來。",
  "照顧責任": "懂事背後可能是過早承擔的大人責任。",
  "交通距離": "距離、班次、安全與天色共同決定可達性。",
  "健康照顧": "家中健康需求會和缺課、疲勞、學習落差相互牽動。",
  "學習落差": "不懂若沒有被接住，會慢慢變成自我否定。",
  "社區資源": "資源存在，不代表孩子真的能使用。",
  "社會期待": "『懂事』的讚美有時會遮住孩子自己的需要。",
  "數位資源": "手機、電量、網路、隱私與引導缺一不可。",
  "制度設計": "開放時間、交通銜接與流程會決定誰被排除。",
  "兒少主體": "孩子不是被解決的問題，而是行動的共同設計者。",
  "系統協作": "真正的支持網由多個穩定的小行動組成。",
  "公民行動": "低門檻但可持續的行動，是青年能開始的地方。",
  "標籤化": "把問題寫成個人缺點，會讓結構缺口消失。"
};

const chapterFocus = {
  hook: {
    concrete: "小岑沒有出現在她期待很久的畢業展。",
    system: "失約同時牽涉交通、照顧責任與被誤會的壓力。",
    action: "先確認安全，再開始理解，不急著責備。"
  },
  bag: {
    concrete: "書包裡不是雜物，而是一整天的壓力排序。",
    system: "藥袋、練習卷、手繪地圖把健康、學習、交通接在一起。",
    action: "學會從生活物件讀出孩子沒有說完的話。"
  },
  chat: {
    concrete: "她只回『我沒事』，其實是在測試大人會不會責備。",
    system: "求助管道存在，不代表孩子有心理安全感使用。",
    action: "用不審問的回覆，先把門留著。"
  },
  route: {
    concrete: "她要接弟弟、避開暗路，還要趕最後一班車。",
    system: "路線問題不是最短距離，而是安全、班次與照顧責任的交集。",
    action: "把支持設計在孩子真的走得到的路上。"
  },
  phone: {
    concrete: "她在衛生所等待時，手機快沒電，訊息也沒送出。",
    system: "健康照顧、數位資源和最後班車時間同時壓縮她的選擇。",
    action: "不要只問有沒有手機，要問她能不能在關鍵時刻用它求助。"
  },
  market: {
    concrete: "她還要去市場接弟弟，因為媽媽正在工作。",
    system: "照顧責任、家庭經濟與交通班次疊在同一個傍晚。",
    action: "從責備『為什麼不來』改成設計一段有人補位的時間。"
  },
  desk: {
    concrete: "老師其實有看見，但如果不拆開，所有便利貼都會變成她的錯。",
    system: "孩子、家庭、制度是不同層次，不該混成孩子個人問題。",
    action: "把線索分類，才能找到對的人一起補位。"
  },
  board: {
    concrete: "白板上的一句話，會決定大家怎麼看她。",
    system: "問題定義若寫錯，解方就會走向責備孩子。",
    action: "把『她不努力』改寫成『條件如何擠壓她』。"
  },
  plan: {
    concrete: "畢業展不是終點，她還需要穩定支持。",
    system: "教育平權需要學校、家庭、社區與青年行動連成網。",
    action: "選擇一個自己做得到、也能持續的低門檻行動。"
  }
};

const personas = {
  companion: {
    title: "陪伴型行動者",
    summary: "你最擅長讓孩子感覺自己不是被審判，而是被接住。",
    actions: ["固定陪讀，不用一次補完所有落差。", "練習先問安全與感受，再問原因。", "成為孩子可預期的求助對象。"]
  },
  analyst: {
    title: "分析型行動者",
    summary: "你會把混亂的一天整理成能被討論、能被改善的系統圖。",
    actions: ["整理孩子的一日時間線。", "把交通、照顧、學習落差做成缺口圖。", "協助學校或組織設計更貼近生活的支持方案。"]
  },
  amplifier: {
    title: "傳播型行動者",
    summary: "你能把議題講得讓人願意靠近，而不是把孩子變成可憐素材。",
    actions: ["製作不獵奇、不責備的圖文。", "把『不是不努力』轉成容易理解的故事。", "邀請朋友參與一次講座、志工或捐款行動。"]
  },
  connector: {
    title: "串聯型行動者",
    summary: "你會看見資源之間斷掉的地方，並把人、時間、空間接起來。",
    actions: ["媒合課後交通、晚餐與安全據點。", "協助社區空間調整開放時間。", "把一次幫忙做成可交接的支持網。"]
  }
};

const state = {
  chapterIndex: 0,
  mode: "feeling",
  found: new Set(),
  factors: new Set(),
  items: new Set(["田野筆記"]),
  selectedItem: "田野筆記",
  trust: 0,
  score: 0,
  route: [],
  sorted: {},
  asked: new Set(),
  selectedActions: new Set(),
  traits: { companion: 0, analyst: 0, amplifier: 0, connector: 0 },
  timeLeft: 62,
  support: 0,
  message: ""
};

const startScreen = document.querySelector("#startScreen");
const gameScreen = document.querySelector("#gameScreen");
const mapScreen = document.querySelector("#mapScreen");
const resultScreen = document.querySelector("#resultScreen");
const stage = document.querySelector("#stage");
const sceneTitle = document.querySelector("#sceneTitle");
const missionText = document.querySelector("#missionText");
const sceneNarration = document.querySelector("#sceneNarration");
const sceneNav = document.querySelector("#sceneNav");
const storyBox = document.querySelector("#storyBox");
const choiceBox = document.querySelector("#choiceBox");
const choiceQuestion = document.querySelector("#choiceQuestion");
const choiceOptions = document.querySelector("#choiceOptions");
const clueList = document.querySelector("#clueList");
const clueCount = document.querySelector("#clueCount");
const clueTotal = document.querySelector("#clueTotal");
const progressFill = document.querySelector("#progressFill");
const mapButton = document.querySelector("#mapButton");
const factorNodes = document.querySelector("#factorNodes");
const aboutDialog = document.querySelector("#aboutDialog");
const itemList = document.querySelector("#itemList");
const itemHint = document.querySelector("#itemHint");

clueTotal.textContent = chapters.length;

document.querySelector("#startButton").addEventListener("click", startGame);
document.querySelector("#aboutButton").addEventListener("click", () => aboutDialog.showModal());
document.querySelector("#closeAboutButton").addEventListener("click", () => aboutDialog.close());
document.querySelector("#resetButton").addEventListener("click", resetGame);
document.querySelector("#modeFeeling").addEventListener("click", () => setMode("feeling"));
document.querySelector("#modeThinking").addEventListener("click", () => setMode("thinking"));
document.querySelector("#mapButton").addEventListener("click", showMap);
document.querySelector("#backToGameButton").addEventListener("click", () => showScreen(gameScreen));
document.querySelector("#finishButton").addEventListener("click", showResult);
document.querySelector("#playAgainButton").addEventListener("click", resetGame);
document.querySelector("#reviewMapButton").addEventListener("click", showMap);

function startGame() {
  showScreen(gameScreen);
  renderGame();
}

function resetGame() {
  state.chapterIndex = 0;
  state.mode = "feeling";
  state.found.clear();
  state.factors.clear();
  state.items = new Set(["田野筆記"]);
  state.selectedItem = "田野筆記";
  state.trust = 0;
  state.score = 0;
  state.route = [];
  state.sorted = {};
  state.asked.clear();
  state.selectedActions.clear();
  state.traits = { companion: 0, analyst: 0, amplifier: 0, connector: 0 };
  state.timeLeft = 62;
  state.support = 0;
  state.message = "";
  document.querySelector("#modeFeeling").classList.add("active");
  document.querySelector("#modeThinking").classList.remove("active");
  showScreen(startScreen);
  renderProgress();
}

function showScreen(screen) {
  [startScreen, gameScreen, mapScreen, resultScreen].forEach((item) => item.classList.add("hidden"));
  screen.classList.remove("hidden");
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function setMode(mode) {
  state.mode = mode;
  document.querySelector("#modeFeeling").classList.toggle("active", mode === "feeling");
  document.querySelector("#modeThinking").classList.toggle("active", mode === "thinking");
  renderGame();
}

function renderGame() {
  const chapter = chapters[state.chapterIndex];
  sceneTitle.textContent = chapter.title;
  missionText.textContent = chapter.mission;
  sceneNarration.textContent = chapter.narration[state.mode];
  stage.className = `stage story-stage type-${chapter.type}`;
  stage.innerHTML = renderChapter(chapter);
  renderStoryPanel(chapter);
  renderSceneNav();
  renderItems();
  renderProgress();
}

function renderChapter(chapter) {
  const renderers = {
    cinematic: renderCinematic,
    search: renderSearch,
    chat: renderChat,
    route: renderRoute,
    code: renderCode,
    sort: renderSort,
    dialogue: renderDialogue,
    board: renderBoard,
    plan: renderPlan
  };
  return renderers[chapter.type](chapter);
}

function shotStyle(chapter) {
  return chapter.image ? `style="background-image: linear-gradient(90deg, rgba(10,13,12,.18), rgba(10,13,12,.68)), url('${chapter.image}')"` : "";
}

function shotHud(chapter) {
  return `
    <div class="shot-hud">
      <span>${chapter.chapter} / ${chapter.time}</span>
      <strong>${chapter.previous}</strong>
      <small>${chapter.turningPoint}</small>
    </div>
  `;
}

function dilemmaCard(chapter) {
  if (!chapter.dilemma) return "";
  return `
    <aside class="dilemma-card">
      <div class="dilemma-bar">
        <span>下一個動作</span>
        <small>${chapter.time}</small>
      </div>
      <h4>${chapter.dilemma.hook}</h4>
      <p>${chapter.dilemma.pressure}</p>
      <button onclick="window.gameAction('dilemma')">${chapter.dilemma.payoff}</button>
    </aside>
  `;
}

function renderCinematic(chapter) {
  return `
    <div class="chapter-hero shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="hero-clock">${chapter.time}</div>
      <div class="hero-copy">
        <span>${chapter.place}</span>
        <h3>小岑沒有出現。</h3>
        <p>畢業展還有 62 分鐘開始。她的作品在牆上，書包在椅子上，人不在。</p>
      </div>
    </div>
    <div class="beat-row">
      ${chapter.beats.map((beat) => evidenceButton(beat.id, beat.title, "readBeat")).join("")}
    </div>
  `;
}

function renderSearch(chapter) {
  return `
    <div class="desk-scene shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="desk-light"></div>
      ${chapter.objects.map((object) => `
        <button class="object-chip ${state.found.has(object.id) ? "found" : ""}" style="left:${object.x}%;top:${object.y}%;" onclick="window.gameAction('readObject','${object.id}')">
          <span>${state.found.has(object.id) ? "已查" : "查看"}</span>${object.label}
        </button>
      `).join("")}
    </div>
  `;
}

function renderChat(chapter) {
  return `
    <div class="phone-scene shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="phone-screen">
        <div class="phone-top">老師與小岑</div>
        <div class="messages">
          ${chapter.messages.map((message) => `<div class="msg ${message.from}">${message.text}</div>`).join("")}
          ${state.found.has("chat_done") ? `<div class="msg cyan">${chapter.success}</div>` : ""}
        </div>
        <div class="reply-options">
          ${chapter.choices.map((choice, index) => `<button onclick="window.gameAction('chat',${index})">${choice.text}</button>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderRoute(chapter) {
  const picked = state.route.map((id) => chapter.stops.find((stop) => stop.id === id)?.label).filter(Boolean);
  return `
    <div class="route-map shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="route-status">已排路線：${picked.length ? picked.join(" → ") : "尚未選擇"}</div>
      ${chapter.stops.map((stop) => `
        <button class="route-stop ${state.route.includes(stop.id) ? "selected" : ""}" onclick="window.gameAction('route','${stop.id}')">
          <strong>${stop.label}</strong><span>+${stop.minutes} 分</span>
        </button>
      `).join("")}
      <button class="stage-submit" onclick="window.gameAction('checkRoute')">確認路線</button>
    </div>
  `;
}

function renderCode(chapter) {
  return `
    <div class="code-scene shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="lock-screen">
        <div class="battery">4%</div>
        <h3>輸入四位數</h3>
        <p>提示：她一直盯著「最後一班車」。</p>
        <input id="codeInput" inputmode="numeric" maxlength="4" placeholder="____" />
        <button class="stage-submit" onclick="window.gameAction('code')">解鎖手機</button>
      </div>
    </div>
  `;
}

function renderSort(chapter) {
  return `
    <div class="sort-board shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="sort-cards">
        ${chapter.cards.map((card) => `<button class="sort-card ${state.sorted[card.id] ? "used" : ""}" onclick="window.gameAction('pickSort','${card.id}')">${card.text}</button>`).join("")}
      </div>
      <div class="sort-buckets">
        ${chapter.buckets.map((bucket) => `<button class="bucket" onclick="window.gameAction('bucket','${bucket.id}')">${bucket.label}</button>`).join("")}
      </div>
      <button class="stage-submit" onclick="window.gameAction('checkSort')">完成分類</button>
    </div>
  `;
}

function renderDialogue(chapter) {
  return `
    <div class="call-scene shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="signal-ring"></div>
      <h3>市場旁的問話</h3>
      <p>信任感：${state.trust}</p>
      <div class="dialogue-list">
        ${chapter.prompts.map((prompt, index) => `<button class="${state.asked.has(index) ? "asked" : ""}" onclick="window.gameAction('ask',${index})">${prompt.text}</button>`).join("")}
      </div>
    </div>
  `;
}

function renderBoard(chapter) {
  return `
    <div class="truth-board shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <h3>你要把問題寫成哪一句？</h3>
      ${chapter.options.map((option) => `<button onclick="window.gameAction('truth','${option.id}')">${option.text}</button>`).join("")}
    </div>
  `;
}

function renderPlan(chapter) {
  return `
    <div class="plan-scene shot-bg" ${shotStyle(chapter)}>
      ${shotHud(chapter)}
      ${dilemmaCard(chapter)}
      <div class="plan-grid">
        ${chapter.actions.map((action) => `<button class="plan-card ${state.selectedActions.has(action.id) ? "selected" : ""}" onclick="window.gameAction('plan','${action.id}')">${action.text}</button>`).join("")}
        <button class="stage-submit" onclick="window.gameAction('finishPlan')">送出支持方案</button>
      </div>
    </div>
  `;
}

function evidenceButton(id, title, action) {
  return `<button class="evidence-card ${state.found.has(id) ? "found" : ""}" onclick="window.gameAction('${action}','${id}')">${title}</button>`;
}

window.gameAction = (action, value) => {
  const chapter = chapters[state.chapterIndex];
  if (action === "dilemma") {
    state.items.add(`${chapter.chapter}：${chapter.title}`);
    state.message = chapter.dilemma.payoff;
    renderGame();
    return;
  }
  if (action === "readBeat") {
    const beat = chapter.beats.find((item) => item.id === value);
    collectEvidence(beat);
    state.support += 1;
    state.message = beat.text;
    if (chapter.beats.every((item) => state.found.has(item.id))) completeChapter();
  }
  if (action === "readObject") {
    const object = chapter.objects.find((item) => item.id === value);
    collectEvidence(object);
    state.support += 1;
    state.message = object.text;
    if (chapter.objects.every((item) => state.found.has(item.id))) completeChapter();
  }
  if (action === "chat") {
    const choice = chapter.choices[value];
    state.trust += choice.trust;
    state.timeLeft -= choice.trust > 0 ? 4 : 7;
    state.factors.add(choice.factor);
    state.found.add("chat_done");
    state.message = choice.trust > 0 ? chapter.success : "小岑回得更短了。你感覺她把門關小了一點。";
    if (choice.trust > 0) state.traits.companion += 1;
    completeChapter();
  }
  if (action === "route") {
    if (!state.route.includes(value)) state.route.push(value);
    state.message = "你把一個站點排進路線。確認前可以繼續加入其他點。";
  }
  if (action === "checkRoute") {
    const correct = chapter.correctOrder.join(",");
    if (state.route.join(",") === correct) {
      collectFactor(chapter.factor);
      state.timeLeft -= 11;
      state.support += 2;
      state.message = "路線成立：衛生所 → 市場接弟弟 → 有路燈的路 → 18:20 站牌。你找到的不是最短路，是小岑敢走的路。";
      state.traits.analyst += 1;
      completeChapter();
    } else {
      state.message = "這條路線還有問題。想想：她不能直接去站牌，因為弟弟還在市場；她也不敢走沒路燈的捷徑。";
      state.route = [];
    }
  }
  if (action === "code") {
    const input = document.querySelector("#codeInput");
    if (input.value === chapter.answer) {
      collectFactor(chapter.factor);
      state.items.add("手機截圖");
      state.timeLeft -= 6;
      state.support += 1;
      state.message = chapter.unlockedText;
      state.traits.analyst += 1;
      completeChapter();
    } else {
      state.message = "密碼不對。再看一次任務提示：她一直盯著的時間，是最後一班車。";
    }
  }
  if (action === "pickSort") {
    state.currentCard = value;
    state.message = "已拿起一張便利貼。現在選一個分類欄位。";
  }
  if (action === "bucket" && state.currentCard) {
    state.sorted[state.currentCard] = value;
    state.currentCard = "";
    state.message = "已分類一張便利貼。";
  }
  if (action === "checkSort") {
    const correct = chapter.cards.filter((card) => state.sorted[card.id] === card.target);
    chapter.cards.forEach((card) => state.factors.add(card.factor));
    state.message = `你分對了 ${correct.length}/${chapter.cards.length} 張。即使分類不完美，你已經看見：孩子、家庭、制度不是同一層問題。`;
    state.traits.analyst += correct.length >= 4 ? 2 : 1;
    completeChapter();
  }
  if (action === "ask") {
    const prompt = chapter.prompts[value];
    if (state.asked.has(value)) return;
    state.asked.add(value);
    state.trust += prompt.trust;
    state.timeLeft -= prompt.trust > 0 ? 3 : 5;
    state.message = prompt.reveal;
    collectFactor(chapter.factor);
    if (prompt.trust > 0) state.traits.companion += 1;
    if (state.asked.size >= 3) completeChapter();
  }
  if (action === "truth") {
    const option = chapter.options.find((item) => item.id === value);
    collectFactor(chapter.factor);
    state.message = option.good ? "這句話把問題從『孩子失敗』改寫成『條件被擠壓』。白板上的解方開始變得具體。" : "這句話太快把問題放回小岑身上。你擦掉它，重新寫一個能看見系統的版本。";
    if (option.good) {
      state.traits.analyst += 1;
      state.support += 2;
      completeChapter();
    }
  }
  if (action === "plan") {
    const selected = chapter.actions.find((item) => item.id === value);
    if (state.selectedActions.has(value)) state.selectedActions.delete(value);
    else if (state.selectedActions.size < 3) state.selectedActions.add(value);
    if (selected) state.traits[selected.persona] += 1;
    if (selected) state.support += 1;
    state.message = `已選擇 ${state.selectedActions.size}/3 個行動。`;
  }
  if (action === "finishPlan") {
    if (state.selectedActions.size === 3) {
      collectFactor(chapter.factor);
      completeChapter();
      showMap();
      return;
    }
    state.message = "請選滿三個可持續行動。";
  }
  renderGame();
};

function collectEvidence(item) {
  state.found.add(item.id);
  collectFactor(item.factor);
  if (item.item) {
    state.items.add(item.item);
    state.selectedItem = item.item;
  }
}

function collectFactor(factor) {
  if (factor) state.factors.add(factor);
}

function completeChapter() {
  const current = chapters[state.chapterIndex];
  state.found.add(`complete_${current.id}`);
  if (state.chapterIndex < chapters.length - 1) {
    state.chapterIndex += 1;
    const next = chapters[state.chapterIndex];
    state.message = `上一幕：${current.turningPoint} 下一幕：${next.previous}`;
  } else {
    state.message = "你把支持方案送出去了。這不是故事結束，而是大家開始分擔條件。";
    mapButton.classList.remove("hidden");
  }
}

function renderStoryPanel(chapter) {
  choiceBox.classList.add("hidden");
  const trustLine = chapter.type === "chat" || chapter.type === "dialogue" ? `<div class="item-gain">信任感：${state.trust}</div>` : "";
  const focus = chapterFocus[chapter.id];
  storyBox.innerHTML = `
    <span class="label">CASE FILE / ${chapter.place}</span>
    <h3>${chapter.chapter}｜${chapter.title}</h3>
    <p class="live-log">${state.message || chapter.mission}</p>
    <div class="metric-grid">
      <div><strong>${Math.max(state.timeLeft, 0)}</strong><span>分鐘到 18:20</span></div>
      <div><strong>${state.trust}</strong><span>信任感</span></div>
      <div><strong>${state.support}</strong><span>支持網線索</span></div>
    </div>
    <div class="focus-ladder">
      <div><strong>畫面看見</strong><span>${focus.concrete}</span></div>
      <div><strong>背後交織</strong><span>${focus.system}</span></div>
      <div><strong>你能補上的一格</strong><span>${focus.action}</span></div>
    </div>
    ${trustLine}
  `;
}

function renderSceneNav() {
  sceneNav.innerHTML = "";
  chapters.forEach((chapter, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "scene-button";
    button.innerHTML = `<em>${String(index + 1).padStart(2, "0")}</em><span>${chapter.title}</span>`;
    button.classList.toggle("active", index === state.chapterIndex);
    button.classList.toggle("complete", state.found.has(`complete_${chapter.id}`));
    button.addEventListener("click", () => {
      if (index <= state.chapterIndex || state.found.has(`complete_${chapter.id}`)) {
        state.chapterIndex = index;
        state.message = "";
        renderGame();
      }
    });
    sceneNav.appendChild(button);
  });
}

function renderItems() {
  itemList.innerHTML = "";
  [...state.items].forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "item-button";
    button.classList.toggle("active", state.selectedItem === item);
    button.innerHTML = `<strong>${item.slice(0, 1)}</strong><span>${item}</span>`;
    button.addEventListener("click", () => {
      state.selectedItem = item;
      itemHint.classList.remove("hidden");
      itemHint.textContent = `目前拿著：${item}`;
      renderItems();
    });
    itemList.appendChild(button);
  });
}

function renderProgress() {
  const completed = chapters.filter((chapter) => state.found.has(`complete_${chapter.id}`)).length;
  clueCount.textContent = completed;
  progressFill.style.width = `${(completed / chapters.length) * 100}%`;
  clueList.innerHTML = "";
  [...state.factors].forEach((factor) => {
    const item = document.createElement("li");
    item.textContent = `${factor}：${factorDescriptions[factor] || "這是一個需要被放進系統裡看的線索。"}`;
    clueList.appendChild(item);
  });
  mapButton.classList.toggle("hidden", completed !== chapters.length);
}

function showMap() {
  showScreen(mapScreen);
  factorNodes.innerHTML = "";
  factorNodes.className = "factor-nodes factor-grid";
  document.querySelector(".system-map").classList.add("grid-mode");
  document.querySelector(".center-node span").textContent = "小岑不是問題";
  [...state.factors].forEach((factor, index) => {
    const node = document.createElement("div");
    node.className = "factor-node compact";
    node.innerHTML = `<em>${String(index + 1).padStart(2, "0")}</em><strong>${factor}</strong><span>${factorDescriptions[factor] || "這個因素會和其他因素互相放大。"}</span>`;
    factorNodes.appendChild(node);
  });
}

function showResult() {
  showScreen(resultScreen);
  const winningTrait = Object.entries(state.traits).sort((a, b) => b[1] - a[1])[0][0];
  const persona = personas[winningTrait] || personas.companion;
  document.querySelector("#resultTitle").textContent = persona.title;
  document.querySelector("#resultSummary").textContent = persona.summary;
  const list = document.querySelector("#actionList");
  list.innerHTML = "";
  persona.actions.forEach((action) => {
    const item = document.createElement("div");
    item.className = "action-item";
    item.textContent = action;
    list.appendChild(item);
  });
}
