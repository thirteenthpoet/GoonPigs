// ============================================================================
//  GOONPIGS KOREAN QUEST — LEVEL 2: STAGE 02 // GUTS WORLD TOUR (kr_lv2.js)
//  Theme: Olivia Rodrigo (SOUR Lilac Pop-Punk / GUTS Arena Violet / Vampire Noir)
//  Content: 100 Korean Vocab Words (10 Missions) + 5 Core Grammar Rules + Drills
//  Features: Pop-Rock Concert HUD, 60fps Glitter & Spotlight Canvas, Guitar Synth SFX,
//            5 Touch-Safe Game Modes, 7-Photo 3D Holographic Collectible Card Slab
// ============================================================================
(function () {
  var LV2_STAGES = [
  {
    "code": "OP-01",
    "title": "Opening Act: Daily Core Verbs I",
    "subtitle": "দৈনন্দিন মূল ভার্ব – ১ (যাওয়া, আসা, খাওয়া, ঘুম, দেখা, শোনা)",
    "vocab": [
      {
        "ko": "가다",
        "bn": "যাওয়া",
        "en": "To go",
        "rom": "gada",
        "ex": "아침에 학교에 가요.",
        "exTrans": "সকালে স্কুলে যাই। (I go to school in the morning.)"
      },
      {
        "ko": "오다",
        "bn": "আসা",
        "en": "To come",
        "rom": "oda",
        "ex": "내일 집에 오세요.",
        "exTrans": "আগামীকাল বাসায় আসুন। (Please come home tomorrow.)"
      },
      {
        "ko": "먹다",
        "bn": "খাওয়া",
        "en": "To eat",
        "rom": "meokda",
        "ex": "식당에서 점심을 먹어요.",
        "exTrans": "রেস্টুরেন্টে দুপুরের খাবার খাই। (I eat lunch at the restaurant.)"
      },
      {
        "ko": "마시다",
        "bn": "পান করা",
        "en": "To drink",
        "rom": "masida",
        "ex": "카페에서 물을 마셔요.",
        "exTrans": "ক্যাফেতে পানি পান করি। (I drink water at the cafe.)"
      },
      {
        "ko": "자다",
        "bn": "ঘুমানো",
        "en": "To sleep",
        "rom": "jada",
        "ex": "밤에 열 시에 자요.",
        "exTrans": "রাত দশটায় ঘুমাই। (I sleep at 10 PM.)"
      },
      {
        "ko": "일어나다",
        "bn": "ঘুম থেকে ওঠা",
        "en": "To wake up",
        "rom": "ireonada",
        "ex": "아침 일곱 시에 일어나요.",
        "exTrans": "সকাল সাতটায় ঘুম থেকে উঠি। (I wake up at 7 AM.)"
      },
      {
        "ko": "보다",
        "bn": "দেখা",
        "en": "To see / watch",
        "rom": "boda",
        "ex": "저기 테이블을 보세요.",
        "exTrans": "ওই টেবিলটা দেখুন। (Please look at that table.)"
      },
      {
        "ko": "듣다",
        "bn": "শোনা",
        "en": "To listen / hear",
        "rom": "deutda",
        "ex": "지금 말을 듣고 있어요.",
        "exTrans": "এখন কথা শুনছি। (I am listening right now.)"
      },
      {
        "ko": "읽다",
        "bn": "পড়া",
        "en": "To read",
        "rom": "ikda",
        "ex": "방에서 천천히 읽어요.",
        "exTrans": "রুমে ধীরে ধীরে পড়ি। (I read slowly in the room.)"
      },
      {
        "ko": "쓰다",
        "bn": "লেখা / ব্যবহার করা",
        "en": "To write / use",
        "rom": "sseuda",
        "ex": "이 컵을 쓰고 싶어요.",
        "exTrans": "এই কাপটা ব্যবহার করতে চাই। (I want to use this cup.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_g3",
        "num": "৩",
        "core": true,
        "pattern": "জায়গা + 에 বনাম জায়গা + 에서",
        "pron": "এ (গন্তব্য/অবস্থান) বনাম এস (কাজের জায়গা)",
        "explain": "দুটোরই বাংলা অর্থ “-এ / -তে”, কিন্তু কাজের ধরন পুরোপুরি আলাদা: (১) কোথাও যাওয়া-আসা (가다, 오다) বা স্থির হয়ে থাকা/না থাকা (있다, 없다) বোঝালে 에 বসে। (২) কোনো জায়গার ভেতরে দাঁড়িয়ে কোনো কাজ করা বোঝালে 에서 বসে।",
        "examples": [
          {
            "ko": "아침에 학교에 가요.",
            "trans": "সকালে স্কুলে যাই। (গন্তব্য → 에)"
          },
          {
            "ko": "지금 집에 있어요.",
            "trans": "এখন বাসায় আছি। (স্থির অবস্থান → 에)"
          },
          {
            "ko": "카페에서 공부해요.",
            "trans": "ক্যাফেতে পড়াশোনা করি। (কাজের জায়গা → 에서)"
          }
        ],
        "drill": {
          "q": "식당_____ 점심을 먹어요. (রেস্টুরেন্টে দুপুরের খাবার খাই)",
          "opts": [
            "에서",
            "에",
            "부터",
            "까지"
          ],
          "ans": 0,
          "hint": "রেস্টুরেন্টের ভেতরে দাঁড়িয়ে খাওয়ার কাজ হচ্ছে, তাই 에서 বসবে।"
        }
      }
    ]
  },
  {
    "code": "OP-02",
    "title": "Backstage Hustle: Daily Core Verbs II",
    "subtitle": "দৈনন্দিন মূল ভার্ব – ২ (পড়াশোনা, শেখা, কেনা-বেচা, রান্না, পরিষ্কার)",
    "vocab": [
      {
        "ko": "공부하다",
        "bn": "পড়াশোনা করা",
        "en": "To study",
        "rom": "gongbuhada",
        "ex": "매일 아침에 공부해요.",
        "exTrans": "প্রতিদিন সকালে পড়াশোনা করি। (I study every morning.)"
      },
      {
        "ko": "배우다",
        "bn": "শেখা",
        "en": "To learn",
        "rom": "baeuda",
        "ex": "학교에서 한국 말을 배워요.",
        "exTrans": "স্কুলে কোরিয়ান ভাষা শিখি। (I learn Korean at school.)"
      },
      {
        "ko": "가르치다",
        "bn": "শেখানো",
        "en": "To teach",
        "rom": "gareuchida",
        "ex": "여기서 일을 가르쳐 주세요.",
        "exTrans": "এখানে কাজটা শিখিয়ে দিন। (Please teach me the work here.)"
      },
      {
        "ko": "만나다",
        "bn": "দেখা করা",
        "en": "To meet",
        "rom": "mannada",
        "ex": "내일 카페에서 만날 거예요.",
        "exTrans": "আগামীকাল ক্যাফেতে দেখা করব। (I will meet at the cafe tomorrow.)"
      },
      {
        "ko": "사다",
        "bn": "কেনা",
        "en": "To buy",
        "rom": "sada",
        "ex": "새 컵을 사고 싶어요.",
        "exTrans": "নতুন কাপ কিনতে চাই। (I want to buy a new cup.)"
      },
      {
        "ko": "팔다",
        "bn": "বিক্রি করা",
        "en": "To sell",
        "rom": "palda",
        "ex": "이 식당에서 물을 팔아요.",
        "exTrans": "এই রেস্টুরেন্টে পানি বিক্রি করে। (They sell water at this restaurant.)"
      },
      {
        "ko": "쉬다",
        "bn": "বিশ্রাম নেওয়া",
        "en": "To rest",
        "rom": "swida",
        "ex": "일요일에 집에서 쉬어요.",
        "exTrans": "রবিবারে বাসায় বিশ্রাম নিই। (I rest at home on Sunday.)"
      },
      {
        "ko": "운동하다",
        "bn": "ব্যায়াম করা",
        "en": "To exercise",
        "rom": "undonghada",
        "ex": "매일 아침에 운동해요.",
        "exTrans": "প্রতিদিন সকালে ব্যায়াম করি। (I exercise every morning.)"
      },
      {
        "ko": "요리하다",
        "bn": "রান্না করা",
        "en": "To cook",
        "rom": "yorihada",
        "ex": "주방에서 저녁을 요리해요.",
        "exTrans": "কিচেনে রাতের খাবার রান্না করি। (I cook dinner in the kitchen.)"
      },
      {
        "ko": "청소하다",
        "bn": "পরিষ্কার করা",
        "en": "To clean",
        "rom": "cheongsohada",
        "ex": "오늘 방을 청소해야 해요.",
        "exTrans": "আজ রুমটা পরিষ্কার করতেই হবে। (I have to clean the room today.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_g1",
        "num": "১",
        "core": true,
        "pattern": "안 (করি না / নয়) এবং 못 (করতে পারি না)",
        "pron": "আন (Don't / Not) এবং মোত (Can't)",
        "explain": "ভার্ব বা বিশেষণকে না-বোধক করার সবচেয়ে সহজ উপায় হলো ঠিক তার আগে 안 বা 못 বসানো। 안 = নিজের ইচ্ছায় না করা বা কোনো গুণ না থাকা। 못 = চাইলেও সামর্থ্য বা পরিস্থিতির কারণে না পারা (বিশেষণের আগে 못 বসে না)। জরুরি নিয়ম: 공부하다, 일하다, 요리하다, 운동하다, 청소하다-এর মতো নাউন + 하다 ভার্বে 안/못 একদম শুরুতে না বসে মাঝখানে 하다-এর ঠিক আগে বসে!",
        "examples": [
          {
            "ko": "오늘은 일 안 해요.",
            "trans": "আজ কাজ করি না। (নাউন + 안 + 해요)"
          },
          {
            "ko": "지금은 요리 못 해요.",
            "trans": "এখন রান্না করতে পারছি না। (নাউন + 못 + 해요)"
          },
          {
            "ko": "이거 안 비싸요.",
            "trans": "এটা দামি নয়। (বিশেষণের আগে 안)"
          }
        ],
        "drill": {
          "q": "지금은 시간이 없어서 _____. (এখন সময় না থাকায় রান্না করতে পারছি না)",
          "opts": [
            "요리 못 해요",
            "못 요리해요",
            "안 요리해요",
            "요리 아니에요"
          ],
          "ans": 0,
          "hint": "요리하다-এর মতো নাউন + 하다 ভার্বে 못 সবসময় মাঝখানে 하다-এর ঠিক আগে বসে!"
        }
      }
    ]
  },
  {
    "code": "OP-03",
    "title": "Bad Idea Right: Actions & Feelings",
    "subtitle": "জরুরি কাজ ও পছন্দ-অপছন্দ (বসা, দাঁড়ানো, খোলা-বন্ধ, জানা, পছন্দ)",
    "vocab": [
      {
        "ko": "앉다",
        "bn": "বসা",
        "en": "To sit",
        "rom": "anda",
        "ex": "여기 테이블에 앉으세요.",
        "exTrans": "এই টেবিলে বসুন। (Please sit at this table.)"
      },
      {
        "ko": "서다",
        "bn": "দাঁড়ানো",
        "en": "To stand",
        "rom": "seoda",
        "ex": "저기에 서세요.",
        "exTrans": "ওইখানে দাঁড়ান। (Please stand over there.)"
      },
      {
        "ko": "걷다",
        "bn": "হাঁটা",
        "en": "To walk",
        "rom": "geotda",
        "ex": "아침에 천천히 걷고 있어요.",
        "exTrans": "সকালে ধীরে ধীরে হাঁটছি। (I am walking slowly in the morning.)"
      },
      {
        "ko": "뛰다",
        "bn": "দৌড়ানো",
        "en": "To run",
        "rom": "ttwida",
        "ex": "식당에서 안 뛰어요.",
        "exTrans": "রেস্টুরেন্টে দৌড়াই না। (I don't run in the restaurant.)"
      },
      {
        "ko": "열다",
        "bn": "খোলা",
        "en": "To open",
        "rom": "yeolda",
        "ex": "냉장고를 열어 주세요.",
        "exTrans": "ফ্রিজটা খুলে দিন। (Please open the fridge.)"
      },
      {
        "ko": "닫다",
        "bn": "বন্ধ করা",
        "en": "To close",
        "rom": "datda",
        "ex": "냉장고를 닫아 주세요.",
        "exTrans": "ফ্রিজটা বন্ধ করে দিন। (Please close the fridge.)"
      },
      {
        "ko": "알다",
        "bn": "জানা",
        "en": "To know",
        "rom": "alda",
        "ex": "저는 그거 알아요.",
        "exTrans": "আমি ওটা জানি। (I know that.)"
      },
      {
        "ko": "모르다",
        "bn": "না জানা",
        "en": "To not know",
        "rom": "moreuda",
        "ex": "저는 그거 모릅니다.",
        "exTrans": "আমি ওটা জানি না। (I do not know that.)"
      },
      {
        "ko": "좋아하다",
        "bn": "পছন্দ করা",
        "en": "To like",
        "rom": "joahada",
        "ex": "저는 한국을 좋아해요.",
        "exTrans": "আমি কোরিয়াকে পছন্দ করি। (I like Korea.)"
      },
      {
        "ko": "싫어하다",
        "bn": "অপছন্দ করা",
        "en": "To dislike",
        "rom": "sireohada",
        "ex": "저는 그거 싫어해요.",
        "exTrans": "আমি ওটা অপছন্দ করি। (I dislike that.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_p1",
        "num": "★",
        "core": false,
        "pattern": "안 + অ্যাকশন ভার্ব (সরাসরি না-বোধক)",
        "pron": "আন + সাধারণ ভার্ব (가다, 뛰다, 먹다...)",
        "explain": "যেসব ভার্বের শেষে 하다 নেই (যেমন 뛰다, 가다, 쉬다), সেগুলোর একদম সামনে সরাসরি 안 বসে। আর আগে থেকে না-বোধক শব্দ (যেমন 모르다 = না জানা) থাকলে আলাদা করে 안 লাগে না।",
        "examples": [
          {
            "ko": "식당에서 안 뛰어요.",
            "trans": "রেস্টুরেন্টে দৌড়াই না। (I don't run in the restaurant.)"
          },
          {
            "ko": "오늘은 학교에 안 가요.",
            "trans": "আজ স্কুলে যাই না। (I don't go to school today.)"
          }
        ],
        "drill": {
          "q": "식당에서 _____. (রেস্টুরেন্টে দৌড়াই না)",
          "opts": [
            "안 뛰어요",
            "뛰 안 어요",
            "못 아니에요",
            "뛰어요 안"
          ],
          "ans": 0,
          "hint": "뛰다 সাধারণ ভার্ব (하다 নেই), তাই এর ঠিক আগে 안 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-04",
    "title": "Pretty Isn't Pretty: Core Adjectives I",
    "subtitle": "মৌলিক বিশেষণ – ১ (আকার, পরিমাণ, দাম, সহজ-কঠিন)",
    "vocab": [
      {
        "ko": "크다",
        "bn": "বড় হওয়া",
        "en": "To be big",
        "rom": "keuda",
        "ex": "이 방은 큽니다.",
        "exTrans": "এই রুমটা বড়। (This room is big.)"
      },
      {
        "ko": "작다",
        "bn": "ছোট হওয়া",
        "en": "To be small",
        "rom": "jakda",
        "ex": "이 컵은 작아요.",
        "exTrans": "এই কাপটা ছোট। (This cup is small.)"
      },
      {
        "ko": "많다",
        "bn": "বেশি হওয়া",
        "en": "To be many / much",
        "rom": "manta",
        "ex": "오늘 일이 많아요.",
        "exTrans": "আজ কাজ বেশি। (There is a lot of work today.)"
      },
      {
        "ko": "적다",
        "bn": "কম হওয়া",
        "en": "To be few / little",
        "rom": "jeokda",
        "ex": "어제는 일이 적었어요.",
        "exTrans": "গতকাল কাজ কম ছিল। (There was little work yesterday.)"
      },
      {
        "ko": "비싸다",
        "bn": "দামি হওয়া",
        "en": "To be expensive",
        "rom": "bissada",
        "ex": "이 식당은 안 비싸요.",
        "exTrans": "এই রেস্টুরেন্টটা দামি নয়। (This restaurant is not expensive.)"
      },
      {
        "ko": "싸다",
        "bn": "সস্তা হওয়া",
        "en": "To be cheap",
        "rom": "ssada",
        "ex": "이 컵은 싸요.",
        "exTrans": "এই কাপটা সস্তা। (This cup is cheap.)"
      },
      {
        "ko": "나쁘다",
        "bn": "খারাপ হওয়া",
        "en": "To be bad",
        "rom": "nappeuda",
        "ex": "이 식당은 안 나쁩니다.",
        "exTrans": "এই রেস্টুরেন্টটা খারাপ নয়। (This restaurant is not bad.)"
      },
      {
        "ko": "쉽다",
        "bn": "সহজ হওয়া",
        "en": "To be easy",
        "rom": "swipda",
        "ex": "이 일은 쉽습니다.",
        "exTrans": "এই কাজটা সহজ। (This work is easy.)"
      },
      {
        "ko": "어렵다",
        "bn": "কঠিন হওয়া",
        "en": "To be difficult",
        "rom": "eoryeopda",
        "ex": "한국 말은 안 어렵습니다.",
        "exTrans": "কোরিয়ান কথা কঠিন নয়। (Korean is not difficult.)"
      },
      {
        "ko": "같다",
        "bn": "একই হওয়া",
        "en": "To be the same",
        "rom": "gatda",
        "ex": "이거하고 그거는 같아요.",
        "exTrans": "এইটা এবং ওটা একই। (This and that are the same.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_g5",
        "num": "৫",
        "core": true,
        "pattern": "하고 / 와·과 (এবং / সাথে) এবং 도 (ও / also)",
        "pron": "হাগো / ওয়া·গোয়া এবং দো",
        "explain": "দুটো নাউন জোড়া লাগাতে: কথাবার্তায় 하고 সবচেয়ে বেশি চলে (বাচ্চিমের হিসাব নেই)। লেখায় ও TOPIK-এ 와/과 বেশি আসে (বাচ্চিম থাকলে 과, না থাকলে 와)। আর 도 (“-ও / also”) বসলে 은/는, 이/가, 을/를 সরে যায়—কিন্তু 에, 에서 সরে না, ওগুলোর ঠিক পেছনেই 도 বসে (에서도, 에도)।",
        "examples": [
          {
            "ko": "숟가락하고 젓가락을 주세요.",
            "trans": "চামচ এবং চপস্টিক দিন। (কথাবার্তায় 하고)"
          },
          {
            "ko": "물과 컵이 있어요.",
            "trans": "পানি এবং কাপ আছে। (বাচ্চিম থাকায় 과)"
          },
          {
            "ko": "저도 내일 학교에 가요.",
            "trans": "আমিও আগামীকাল স্কুলে যাব। (는 সরে গিয়ে 도)"
          },
          {
            "ko": "식당에서도 일해요.",
            "trans": "রেস্টুরেন্টেও কাজ করি। (에서 + 도 = 에서도)"
          }
        ],
        "drill": {
          "q": "이거_____ 그거는 같아요. (এইটা এবং ওটা একই)",
          "opts": [
            "하고",
            "과",
            "도",
            "에서"
          ],
          "ans": 0,
          "hint": "বাচ্চিম না থাকলে কথাবার্তায় 하고 (অথবা 와) বসে; 과 শুধু বাচ্চিম থাকলে বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-05",
    "title": "SOUR vs Sweet: Core Adjectives II",
    "subtitle": "মৌলিক বিশেষণ – ২ (স্বাদ, মজা, দৈর্ঘ্য, উচ্চতা, গতি)",
    "vocab": [
      {
        "ko": "맛있다",
        "bn": "সুস্বাদু হওয়া",
        "en": "To be delicious",
        "rom": "masitda",
        "ex": "이 식당 저녁이 맛있어요.",
        "exTrans": "এই রেস্টুরেন্টের রাতের খাবার সুস্বাদু। (Dinner at this restaurant is delicious.)"
      },
      {
        "ko": "맛없다",
        "bn": "বিস্বাদ হওয়া",
        "en": "To be tasteless",
        "rom": "madeopda",
        "ex": "이거는 맛없어요.",
        "exTrans": "এইটা বিস্বাদ। (This is tasteless.)"
      },
      {
        "ko": "재미있다",
        "bn": "মজার হওয়া",
        "en": "To be fun / interesting",
        "rom": "jaemiitda",
        "ex": "공부가 재미있어요.",
        "exTrans": "পড়াশোনা মজার। (Studying is fun.)"
      },
      {
        "ko": "재미없다",
        "bn": "বিরক্তিকর হওয়া",
        "en": "To be boring",
        "rom": "jaemieopda",
        "ex": "어제는 재미없었어요.",
        "exTrans": "গতকাল বিরক্তিকর ছিল। (Yesterday was boring.)"
      },
      {
        "ko": "길다",
        "bn": "লম্বা হওয়া",
        "en": "To be long",
        "rom": "gilda",
        "ex": "이 숟가락이 길어요.",
        "exTrans": "এই চামচটা লম্বা। (This spoon is long.)"
      },
      {
        "ko": "짧다",
        "bn": "খাটো / ছোট হওয়া",
        "en": "To be short",
        "rom": "jjalpda",
        "ex": "주말이 짧아요.",
        "exTrans": "সপ্তাহান্তটা ছোট। (The weekend is short.)"
      },
      {
        "ko": "높다",
        "bn": "উঁচু হওয়া",
        "en": "To be high / tall",
        "rom": "nopda",
        "ex": "이 테이블이 높아요.",
        "exTrans": "এই টেবিলটা উঁচু। (This table is high.)"
      },
      {
        "ko": "낮다",
        "bn": "নিচু হওয়া",
        "en": "To be low",
        "rom": "natda",
        "ex": "저 테이블은 낮아요.",
        "exTrans": "ওই টেবিলটা নিচু। (That table is low.)"
      },
      {
        "ko": "빠르다",
        "bn": "দ্রুত হওয়া",
        "en": "To be fast",
        "rom": "ppareuda",
        "ex": "저는 일이 빠릅니다.",
        "exTrans": "আমার কাজ দ্রুত। (I am fast at work.)"
      },
      {
        "ko": "느리다",
        "bn": "ধীর হওয়া",
        "en": "To be slow",
        "rom": "neurida",
        "ex": "이거는 안 느려요.",
        "exTrans": "এইটা ধীর নয়। (This is not slow.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_p2",
        "num": "★",
        "core": false,
        "pattern": "বিশেষণের না-বোধক: 안 + বিশেষণ (못 বসে না!)",
        "pron": "আন + বিস্সায়ো / নুরিয়য়ো / অরিয়প্সুমনিদা",
        "explain": "কোনো গুণ বা অবস্থা নেই বোঝাতে বিশেষণের আগে সবসময় 안 বসে—কখনোই 못 বসে না। যেমন: 안 비싸요 (দামি নয়), 안 느려요 (ধীর নয়), 안 어렵습니다 (কঠিন নয়)।",
        "examples": [
          {
            "ko": "이거는 안 느려요.",
            "trans": "এইটা ধীর নয়। (This is not slow.)"
          },
          {
            "ko": "한국 말은 안 어렵습니다.",
            "trans": "কোরিয়ান কথা কঠিন নয়। (Korean is not difficult.)"
          }
        ],
        "drill": {
          "q": "이거는 _____ 느려요. (এইটা ধীর নয়)",
          "opts": [
            "안",
            "못",
            "아니에요",
            "도"
          ],
          "ans": 0,
          "hint": "বিশেষণের (느리다) আগে না-বোধক করতে সবসময় 안 বসে, 못 বসে না।"
        }
      }
    ]
  },
  {
    "code": "OP-06",
    "title": "Midnight Encore: Parts of the Day",
    "subtitle": "দিন ও সময়ের ভাগ (আজ, গতকাল, সকাল, দুপুর, রাত, উইকএন্ড)",
    "vocab": [
      {
        "ko": "오늘",
        "bn": "আজ",
        "en": "Today",
        "rom": "oneul",
        "ex": "오늘은 학교에 안 가요.",
        "exTrans": "আজ স্কুলে যাই না। (I don't go to school today.)"
      },
      {
        "ko": "어제",
        "bn": "গতকাল",
        "en": "Yesterday",
        "rom": "eoje",
        "ex": "어제 집에서 쉬었어요.",
        "exTrans": "গতকাল বাসায় বিশ্রাম নিয়েছি। (I rested at home yesterday.)"
      },
      {
        "ko": "모레",
        "bn": "আগামী পরশু",
        "en": "Day after tomorrow",
        "rom": "more",
        "ex": "모레부터 출근 가능해요.",
        "exTrans": "আগামী পরশু থেকে কাজে আসা সম্ভব। (I can start work from the day after tomorrow.)"
      },
      {
        "ko": "지금",
        "bn": "এখন",
        "en": "Now",
        "rom": "jigeum",
        "ex": "지금 카페에서 공부하고 있어요.",
        "exTrans": "এখন ক্যাফেতে পড়াশোনা করছি। (I am studying at the cafe now.)"
      },
      {
        "ko": "아침",
        "bn": "সকাল / সকালের নাশতা",
        "en": "Morning / breakfast",
        "rom": "achim",
        "ex": "아침에 물을 마셔요.",
        "exTrans": "সকালে পানি পান করি। (I drink water in the morning.)"
      },
      {
        "ko": "점심",
        "bn": "দুপুর / দুপুরের খাবার",
        "en": "Noon / lunch",
        "rom": "jeomsim",
        "ex": "한 시에 점심을 먹어요.",
        "exTrans": "একটায় দুপুরের খাবার খাই। (I eat lunch at 1 o'clock.)"
      },
      {
        "ko": "저녁",
        "bn": "সন্ধ্যা / রাতের খাবার",
        "en": "Evening / dinner",
        "rom": "jeonyeok",
        "ex": "저녁에 집에서 요리해요.",
        "exTrans": "সন্ধ্যায় বাসায় রান্না করি। (I cook at home in the evening.)"
      },
      {
        "ko": "밤",
        "bn": "রাত",
        "en": "Night",
        "rom": "bam",
        "ex": "밤에는 일 못 해요.",
        "exTrans": "রাতে কাজ করতে পারি না। (I can't work at night.)"
      },
      {
        "ko": "주말",
        "bn": "সপ্তাহান্ত",
        "en": "Weekend",
        "rom": "jumal",
        "ex": "주말에도 일할 수 있어요.",
        "exTrans": "সপ্তাহান্তেও কাজ করতে পারব। (I can work on the weekend too.)"
      },
      {
        "ko": "평일",
        "bn": "কর্মদিবস",
        "en": "Weekday",
        "rom": "pyeongil",
        "ex": "평일에 학교에 가요.",
        "exTrans": "কর্মদিবসে স্কুলে যাই। (I go to school on weekdays.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_p3",
        "num": "★",
        "core": false,
        "pattern": "সময় + 에 / 에는 / 에도 (তবে 오늘·어제·지금-এ 에 বসে না!)",
        "pron": "আছিমে / বামেনুন / জুমারেদো",
        "explain": "নির্দিষ্ট সময়ের সাথে 에 বসে (아침에, 저녁에, 평일에), এর পেছনে 는 বা 도 বসিয়ে জোর দেওয়া যায় (밤에는, 주말에도)। তবে 오늘, 어제, 내일, 모레, 지금-এর সাথে কখনোই 에 বসে না!",
        "examples": [
          {
            "ko": "주말에도 일할 수 있어요.",
            "trans": "সপ্তাহান্তেও কাজ করতে পারব। (주말 + 에 + 도)"
          },
          {
            "ko": "밤에는 일 못 해요.",
            "trans": "রাতে কাজ করতে পারি না। (밤 + 에 + 는)"
          }
        ],
        "drill": {
          "q": "주말_____ 일할 수 있어요. (সপ্তাহান্তেও কাজ করতে পারব)",
          "opts": [
            "에도",
            "에서",
            "하고",
            "가"
          ],
          "ans": 0,
          "hint": "সময়ের এ (에) সরবে না, এর ঠিক পেছনেই 도 বসে → 에도।"
        }
      }
    ]
  },
  {
    "code": "OP-07",
    "title": "Tour Schedule: 7 Days & Calendar",
    "subtitle": "সপ্তাহের ৭ দিন ও ক্যালেন্ডার (সোম থেকে রবি, সপ্তাহ, মাস, বছর)",
    "vocab": [
      {
        "ko": "월요일",
        "bn": "সোমবার",
        "en": "Monday",
        "rom": "woryoil",
        "ex": "월요일부터 일할 거예요.",
        "exTrans": "সোমবার থেকে কাজ করব। (I will work from Monday.)"
      },
      {
        "ko": "화요일",
        "bn": "মঙ্গলবার",
        "en": "Tuesday",
        "rom": "hwayoil",
        "ex": "화요일에 면접이 있어요.",
        "exTrans": "মঙ্গলবারে ইন্টারভিউ আছে। (I have an interview on Tuesday.)"
      },
      {
        "ko": "수요일",
        "bn": "বুধবার",
        "en": "Wednesday",
        "rom": "suyoil",
        "ex": "수요일에 학교에서 공부해요.",
        "exTrans": "বুধবারে স্কুলে পড়াশোনা করি। (I study at school on Wednesday.)"
      },
      {
        "ko": "목요일",
        "bn": "বৃহস্পতিবার",
        "en": "Thursday",
        "rom": "mogyoil",
        "ex": "목요일에는 안 쉬어요.",
        "exTrans": "বৃহস্পতিবারে বিশ্রাম নিই না। (I don't rest on Thursday.)"
      },
      {
        "ko": "금요일",
        "bn": "শুক্রবার",
        "en": "Friday",
        "rom": "geumyoil",
        "ex": "금요일까지 일해요.",
        "exTrans": "শুক্রবার পর্যন্ত কাজ করি। (I work until Friday.)"
      },
      {
        "ko": "토요일",
        "bn": "শনিবার",
        "en": "Saturday",
        "rom": "toyoil",
        "ex": "오늘은 토요일이 아니에요.",
        "exTrans": "আজ শনিবার নয়। (Today is not Saturday.)"
      },
      {
        "ko": "일요일",
        "bn": "রবিবার",
        "en": "Sunday",
        "rom": "iryoil",
        "ex": "일요일에 방을 청소해요.",
        "exTrans": "রবিবারে রুম পরিষ্কার করি। (I clean my room on Sunday.)"
      },
      {
        "ko": "주",
        "bn": "সপ্তাহ",
        "en": "Week",
        "rom": "ju",
        "ex": "이번 주에 통장을 만들게요.",
        "exTrans": "এই সপ্তাহেই ব্যাংক অ্যাকাউন্ট বানিয়ে ফেলব। (I will open a bank account this week.)"
      },
      {
        "ko": "달",
        "bn": "মাস (সময়কাল)",
        "en": "Month (duration)",
        "rom": "dal",
        "ex": "이번 달부터 여기서 일해요.",
        "exTrans": "এই মাস থেকে এখানে কাজ করি। (I work here starting this month.)"
      },
      {
        "ko": "년",
        "bn": "বছর",
        "en": "Year",
        "rom": "nyeon",
        "ex": "한국에서 일 년 살았어요.",
        "exTrans": "কোরিয়ায় এক বছর থেকেছি। (I lived in Korea for one year.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_g2",
        "num": "২",
        "core": true,
        "pattern": "নাউন + 이/가 아니에요 (...নয়)",
        "pron": "ই আনিয়েয়ো / গা আনিয়েয়ো (ফরমাল: 아닙니다)",
        "explain": "লেভেল ১-এ শেখা 이에요/예요 (...হয়)-এর সরাসরি না-বোধক রূপ। এটা শুধু নাউনের শেষে বসে। নাউনের নিচে বাচ্চিম থাকলে 이 아니에요 (ফরমাল: 이 아닙니다), আর বাচ্চিম না থাকলে 가 아니에요 (ফরমাল: 가 아닙니다) বসে।",
        "examples": [
          {
            "ko": "여기는 학교가 아니에요. 회사예요.",
            "trans": "এটা স্কুল নয়। অফিস। (বাচ্চিম নেই → 가 아니에요)"
          },
          {
            "ko": "오늘은 토요일이 아니에요.",
            "trans": "আজ শনিবার নয়। (বাচ্চিম আছে → 이 아니에요)"
          }
        ],
        "drill": {
          "q": "오늘은 토요일_____. (আজ শনিবার নয়)",
          "opts": [
            "이 아니에요",
            "가 아니에요",
            "안 이에요",
            "못 예요"
          ],
          "ans": 0,
          "hint": "토요일-এর নিচে ㄹ বাচ্চিম আছে, তাই 이 아니에요 বসবে।"
        }
      }
    ]
  },
  {
    "code": "OP-08",
    "title": "Chart Countdown: Sino-Korean 1–10",
    "subtitle": "সিনো-কোরিয়ান সংখ্যা ১–১০ (মিনিট, মাস ও বছর গুনতে লাগে)",
    "vocab": [
      {
        "ko": "일 (숫자)",
        "speak": "일",
        "bn": "১ (সিনো-কোরিয়ান)",
        "en": "One (Sino)",
        "rom": "il",
        "ex": "일 분 기다리겠습니다.",
        "exTrans": "এক মিনিট অপেক্ষা করব। (I will wait one minute.)"
      },
      {
        "ko": "이",
        "bn": "২",
        "en": "Two (Sino)",
        "rom": "i",
        "ex": "이월에 한국에 왔어요.",
        "exTrans": "ফেব্রুয়ারি (২য়) মাসে কোরিয়ায় এসেছি। (I came to Korea in February.)"
      },
      {
        "ko": "삼",
        "bn": "৩",
        "en": "Three (Sino)",
        "rom": "sam",
        "ex": "삼월부터 학교에 가요.",
        "exTrans": "মার্চ (৩য়) মাস থেকে স্কুলে যাই। (I go to school from March.)"
      },
      {
        "ko": "사",
        "bn": "৪",
        "en": "Four (Sino)",
        "rom": "sa",
        "ex": "사월에 여기 왔어요.",
        "exTrans": "এপ্রিল (৪র্থ) মাসে এখানে এসেছি। (I came here in April.)"
      },
      {
        "ko": "오",
        "bn": "৫",
        "en": "Five (Sino)",
        "rom": "o",
        "ex": "아홉 시 오 분에 일어나요.",
        "exTrans": "নয়টা পাঁচ মিনিটে ঘুম থেকে উঠি। (I wake up at 9:05.)"
      },
      {
        "ko": "육",
        "bn": "৬",
        "en": "Six (Sino)",
        "rom": "yuk",
        "ex": "여기서 육 년 살았어요.",
        "exTrans": "এখানে ছয় বছর থেকেছি। (I lived here for six years.)"
      },
      {
        "ko": "칠",
        "bn": "৭",
        "en": "Seven (Sino)",
        "rom": "chil",
        "ex": "칠월에 회사에 가요.",
        "exTrans": "জুলাই (৭ম) মাসে অফিসে যাই। (I go to the office in July.)"
      },
      {
        "ko": "팔",
        "bn": "৮",
        "en": "Eight (Sino)",
        "rom": "pal",
        "ex": "팔월부터 일할 거예요.",
        "exTrans": "আগস্ট (৮ম) মাস থেকে কাজ করব। (I will work from August.)"
      },
      {
        "ko": "구",
        "bn": "৯",
        "en": "Nine (Sino)",
        "rom": "gu",
        "ex": "구월에 학교에 가요.",
        "exTrans": "সেপ্টেম্বর (৯ম) মাসে স্কুলে যাই। (I go to school in September.)"
      },
      {
        "ko": "십",
        "bn": "১০",
        "en": "Ten (Sino)",
        "rom": "sip",
        "ex": "여덟 시 십 분에 출근해요.",
        "exTrans": "আটটা দশ মিনিটে কাজে যাই। (I go to work at 8:10.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_g4",
        "num": "৪",
        "core": true,
        "pattern": "সময় + 부터 ~ সময় + 까지 এবং ঘড়ির সময় বলার নিয়ম",
        "pron": "বুথ (থেকে) ~ কাজি (পর্যন্ত) | 시 (খাঁটি) + 분 (সিনো)",
        "explain": "লেভেল ১-এর 부터 (থেকে)-এর জোড়া হলো 까지 (পর্যন্ত)—বাচ্চিম থাকুক বা না থাকুক সরাসরি শব্দের গায়ে বসে। ঘড়ির সময় বলার ফিক্সড রুল: ঘণ্টা (시) সবসময় খাঁটি কোরিয়ান সংখ্যায় (১–৪ ছোট হয়ে হয়: 한 시, 두 시, 세 시, 네 시; বাকি 다섯 시, 여섯 시 ঠিক থাকে)। মিনিট (분) সবসময় সিনো-কোরিয়ান সংখ্যায় (오 분, 십 분)।",
        "examples": [
          {
            "ko": "월요일부터 금요일까지 일해요.",
            "trans": "সোমবার থেকে শুক্রবার পর্যন্ত কাজ করি।"
          },
          {
            "ko": "아홉 시부터 다섯 시까지 공부해요.",
            "trans": "নয়টা থেকে পাঁচটা পর্যন্ত পড়াশোনা করি।"
          },
          {
            "ko": "여덟 시 십 분에 출근해요.",
            "trans": "আটটা দশ মিনিটে কাজে যাই। (ঘণ্টা খাঁটি + মিনিট সিনো)"
          }
        ],
        "drill": {
          "q": "월요일부터 금요일_____ 일해요. (সোমবার থেকে শুক্রবার পর্যন্ত কাজ করি)",
          "opts": [
            "까지",
            "에서",
            "하고",
            "아니에요"
          ],
          "ans": 0,
          "hint": "부터 (থেকে)-এর জোড়া হলো 까지 (পর্যন্ত)।"
        }
      }
    ]
  },
  {
    "code": "OP-09",
    "title": "Setlist Tempo: Native Korean Numbers",
    "subtitle": "খাঁটি কোরিয়ান সংখ্যা (২–১০, ২০ — ঘড়ির ঘণ্টা ও জিনিস গুনতে)",
    "vocab": [
      {
        "ko": "둘",
        "bn": "২ (খাঁটি কোরিয়ান)",
        "en": "Two (Native)",
        "rom": "dul",
        "ex": "두 시에 카페에서 만날 거예요.",
        "exTrans": "দুইটায় ক্যাফেতে দেখা করব। (I will meet at the cafe at 2 o'clock.)"
      },
      {
        "ko": "셋",
        "bn": "৩",
        "en": "Three (Native)",
        "rom": "set",
        "ex": "세 시부터 다섯 시까지 일해요.",
        "exTrans": "তিনটা থেকে পাঁচটা পর্যন্ত কাজ করি। (I work from 3 to 5 o'clock.)"
      },
      {
        "ko": "넷",
        "bn": "৪",
        "en": "Four (Native)",
        "rom": "net",
        "ex": "네 시에 집에 가요.",
        "exTrans": "চারটায় বাসায় যাই। (I go home at 4 o'clock.)"
      },
      {
        "ko": "다섯",
        "bn": "৫",
        "en": "Five (Native)",
        "rom": "daseot",
        "ex": "다섯 시까지 공부할 거예요.",
        "exTrans": "পাঁচটা পর্যন্ত পড়াশোনা করব। (I will study until 5 o'clock.)"
      },
      {
        "ko": "여섯",
        "bn": "৬",
        "en": "Six (Native)",
        "rom": "yeoseot",
        "ex": "여섯 시에 저녁을 먹어요.",
        "exTrans": "ছয়টায় রাতের খাবার খাই। (I eat dinner at 6 o'clock.)"
      },
      {
        "ko": "일곱",
        "bn": "৭",
        "en": "Seven (Native)",
        "rom": "ilgop",
        "ex": "일곱 시에 운동해요.",
        "exTrans": "সাতটায় ব্যায়াম করি। (I exercise at 7 o'clock.)"
      },
      {
        "ko": "여덟",
        "bn": "৮",
        "en": "Eight (Native)",
        "rom": "yeodeol",
        "ex": "여덟 시에 학교에 가요.",
        "exTrans": "আটটায় স্কুলে যাই। (I go to school at 8 o'clock.)"
      },
      {
        "ko": "아홉",
        "bn": "৯",
        "en": "Nine (Native)",
        "rom": "ahop",
        "ex": "아홉 시부터 일해요.",
        "exTrans": "নয়টা থেকে কাজ করি। (I work from 9 o'clock.)"
      },
      {
        "ko": "열",
        "bn": "১০",
        "en": "Ten (Native)",
        "rom": "yeol",
        "ex": "열 시에 방을 청소해요.",
        "exTrans": "দশটায় রুম পরিষ্কার করি। (I clean my room at 10 o'clock.)"
      },
      {
        "ko": "스물",
        "bn": "২০",
        "en": "Twenty (Native)",
        "rom": "seumul",
        "ex": "하나부터 스물까지 읽어요.",
        "exTrans": "এক থেকে বিশ পর্যন্ত পড়ি। (I read from one to twenty.)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_p4",
        "num": "★",
        "core": false,
        "pattern": "ঘড়ির ঘণ্টা শর্টকাট: 하나→한, 둘→두, 셋→세, 넷→네 (+ 시)",
        "pron": "হান সি • দু সি • সে সি • নে সি",
        "explain": "시 (টা) বা কোনো কাউন্টারের আগে ১ থেকে ৪ পর্যন্ত খাঁটি কোরিয়ান সংখ্যাগুলো একটু ছোট হয়ে যায়: 하나→한 시, 둘→두 시, 셋→세 시, 넷→네 시। ৫ থেকে ১০ একদম বদলায় না!",
        "examples": [
          {
            "ko": "두 시에 카페에서 만날 거예요.",
            "trans": "দুইটায় ক্যাফেতে দেখা করব। (둘 → 두 시)"
          },
          {
            "ko": "세 시부터 다섯 시까지 일해요.",
            "trans": "তিনটা থেকে পাঁচটা পর্যন্ত কাজ করি। (셋 → 세 시)"
          }
        ],
        "drill": {
          "q": "_____ 시에 집에 가요. (চারটায় বাসায় যাই)",
          "opts": [
            "네",
            "넷",
            "사",
            "세"
          ],
          "ans": 0,
          "hint": "시-এর আগে 넷 (৪) ছোট হয়ে 네 시 হয়।"
        }
      }
    ]
  },
  {
    "code": "OP-10",
    "title": "FINAL ENCORE: Time Units & Daily Places",
    "subtitle": "ফাইনাল মিশন — সময় গোনার একক ও দৈনন্দিন জায়গা (কার্ড আনলক!)",
    "vocab": [
      {
        "ko": "시",
        "bn": "টা / ঘণ্টা",
        "en": "O'clock / hour",
        "rom": "si",
        "ex": "지금 두 시예요.",
        "exTrans": "এখন দুইটা বাজে। (It is 2 o'clock now.)"
      },
      {
        "ko": "분",
        "bn": "মিনিট",
        "en": "Minute",
        "rom": "bun",
        "ex": "지금 아홉 시 십 분이에요.",
        "exTrans": "এখন নয়টা দশ মিনিট বাজে। (It is 9:10 now.)"
      },
      {
        "ko": "월",
        "bn": "মাস (মাসের নাম)",
        "en": "Month (calendar)",
        "rom": "wol",
        "ex": "일월에 한국에 왔어요.",
        "exTrans": "জানুয়ারি (১ম) মাসে কোরিয়ায় এসেছি। (I came to Korea in January.)"
      },
      {
        "ko": "집",
        "bn": "বাসা / বাড়ি",
        "en": "Home / house",
        "rom": "jip",
        "ex": "지금 집에 있어요.",
        "exTrans": "এখন বাসায় আছি। (I am at home now.)"
      },
      {
        "ko": "학교",
        "bn": "স্কুল / বিশ্ববিদ্যালয়",
        "en": "School",
        "rom": "hakgyo",
        "ex": "여기는 학교가 아니에요.",
        "exTrans": "এটা স্কুল নয়। (This is not a school.)"
      },
      {
        "ko": "회사",
        "bn": "অফিস / কোম্পানি",
        "en": "Company / office",
        "rom": "hoesa",
        "ex": "평일에 회사에서 일해요.",
        "exTrans": "কর্মদিবসে অফিসে কাজ করি। (I work at the company on weekdays.)"
      },
      {
        "ko": "식당",
        "bn": "রেস্টুরেন্ট",
        "en": "Restaurant",
        "rom": "sikdang",
        "ex": "식당에서도 일할 수 있어요.",
        "exTrans": "রেস্টুরেন্টেও কাজ করতে পারব। (I can work at a restaurant too.)"
      },
      {
        "ko": "카페",
        "bn": "ক্যাফে",
        "en": "Cafe",
        "rom": "kape",
        "ex": "카페에서 공부하고 있어요.",
        "exTrans": "ক্যাফেতে পড়াশোনা করছি। (I am studying at the cafe.)"
      },
      {
        "ko": "방",
        "bn": "রুম / ঘর",
        "en": "Room",
        "rom": "bang",
        "ex": "내일 방을 청소할 거예요.",
        "exTrans": "আগামীকাল রুম পরিষ্কার করব। (I will clean the room tomorrow.)"
      },
      {
        "ko": "화장실",
        "bn": "ওয়াশরুম / টয়লেট",
        "en": "Restroom",
        "rom": "hwajangsil",
        "ex": "화장실이 어디에 있어요?",
        "exTrans": "ওয়াশরুম কোথায় আছে? (Where is the restroom?)"
      }
    ],
    "grammar": [
      {
        "id": "lv2_boss",
        "num": "★",
        "core": false,
        "pattern": "Level 2 Finale Synthesis (সব ৫টি গ্রামার একসাথে)",
        "pron": "안/못 • 이/가 아니에요 • 에/에서 • 부터~까지 • 하고/도",
        "explain": "লেভেল ২-এর ৫টি গ্রামারের মাস্টার রিভিশন: না-বোধক (안/못), নাউন নেগেটিভ (이/가 아니에요), জায়গার এ/এস (에/에서), সময়সীমা ও ঘড়ি (부터~까지, 한 시 십 분), এবং সংযোগকারী (하고/와·과/도)।",
        "examples": [
          {
            "ko": "여기는 학교가 아니에요. 식당에서도 일할 수 있어요.",
            "trans": "এটা স্কুল নয়। রেস্টুরেন্টেও কাজ করতে পারব।"
          },
          {
            "ko": "지금 아홉 시 십 분이에요. 카페에서 공부하고 있어요.",
            "trans": "এখন ৯:১০ বাজে। ক্যাফেতে পড়াশোনা করছি।"
          }
        ],
        "drill": {
          "q": "여기는 학교_____. 회사예요. (এটা স্কুল নয়। অফিস।)",
          "opts": [
            "가 아니에요",
            "이 아니에요",
            "에서 아니에요",
            "안 예요"
          ],
          "ans": 0,
          "hint": "학교-এর নিচে কোনো বাচ্চিম নেই, তাই 가 아니에요 বসবে!"
        }
      }
    ]
  }
];
  var LV2_PHOTOS = [
  {
    "id": "or1",
    "tag": "01 • SOUR ERA",
    "sub": "PURPLE STICKER POP // SOUR",
    "theme": "lilac",
    "file": "./6179253450185578573.jpg",
    "stats": [
      99,
      98,
      97
    ]
  },
  {
    "id": "or2",
    "tag": "02 • GUTS TOUR",
    "sub": "STADIUM ENCORE // VIOLET",
    "theme": "violet",
    "file": "./6179253450185578570.jpg",
    "stats": [
      100,
      99,
      98
    ]
  },
  {
    "id": "or3",
    "tag": "03 • VAMPIRE NOIR",
    "sub": "RED CARPET HALTER // NOIR",
    "theme": "crimson",
    "file": "./6179253450185578569.jpg",
    "stats": [
      98,
      100,
      99
    ]
  },
  {
    "id": "or4",
    "tag": "04 • SILVER SEQUINS",
    "sub": "BACKSTAGE FLASH // GUTS",
    "theme": "violet",
    "file": "./6179253450185578572.jpg",
    "stats": [
      99,
      97,
      98
    ]
  },
  {
    "id": "or5",
    "tag": "05 • ALL-AMERICAN",
    "sub": "LIVE STAGE // MIDNIGHT",
    "theme": "violet",
    "file": "./6179253450185578571.jpg",
    "stats": [
      98,
      98,
      97
    ]
  },
  {
    "id": "or6",
    "tag": "06 • GRAPHIC LINER",
    "sub": "PUNK GLAM // CLOSE-UP",
    "theme": "lilac",
    "file": "./6179253450185578574.jpg",
    "stats": [
      97,
      99,
      96
    ]
  },
  {
    "id": "or7",
    "tag": "07 • VELVET GALA",
    "sub": "CHROME & CRIMSON // NOIR",
    "theme": "crimson",
    "file": "./6179253450185578568.jpg",
    "stats": [
      97,
      100,
      98
    ]
  }
];

  var STORAGE_PREFIX = 'gp_kr_progress_v1_';
  var SFX_KEY = 'gp_kr_sfx_on';

  var sfxEnabled = (function () {
    try { return window.localStorage.getItem(SFX_KEY) !== '0'; } catch (e) { return true; }
  })();

  var audioCtx = null;
  var canvasAnimId = null;
  var currentMood = 'auto'; // 'auto' | 'lilac' | 'violet' | 'crimson'
  var lv2StageIdx = 0;
  var lv2Mode = 'anki';     // 'anki' | 'match' | 'blitz' | 'radar' | 'grammar'
  var lv2Queue = [];
  var lv2Pos = 0;
  var lv2Flipped = false;
  var lv2ShowRom = true;

  // Lyric Match game state
  var matchWave = 0;
  var matchPairs = [];
  var matchLeftSel = null;
  var matchMatched = {};
  var matchCombo = 0;
  var matchMaxCombo = 0;
  var matchErrors = 0;
  var matchStartTs = 0;

  // Encore Blitz & Soundcheck Radar state
  var quizList = [];
  var quizIdx = 0;
  var quizHP = 3;
  var quizCombo = 0;
  var quizBestCombo = 0;
  var quizScore = 0;
  var quizBusy = false;

  // Collectible Card viewer state
  var cardVariantIdx = 0;
  var cardBackShown = false;

  // ===== 1. LOAD CONCERT ZINE & KOREAN/BANGLA TYPOGRAPHY =====
  (function loadFonts() {
    if (document.getElementById('gp-kr-lv2-fonts')) return;
    var link = document.createElement('link');
    link.id = 'gp-kr-lv2-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Grotesk:wght@500;700&family=Noto+Sans+Bengali:wght@500;700;800&family=Noto+Sans+KR:wght@700;900&display=swap';
    document.head.appendChild(link);
  })();

  // ===== 2. POP-ROCK SYNTH WEB AUDIO ENGINE =====
  function getAudio() {
    if (!sfxEnabled) return null;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }

  function playNote(freq, dur, type, vol, slideTo) {
    var ctx = getAudio();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      gain.gain.setValueAtTime(vol || 0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) {}
  }

  var SFX = {
    click: function () { playNote(587.33, 0.06, 'triangle', 0.06, 880); },
    flip:  function () { playNote(440, 0.09, 'sine', 0.06, 659.25); },
    hit:   function (combo) {
      var base = 440 + Math.min((combo || 1) * 52, 520);
      playNote(base, 0.13, 'triangle', 0.08, base * 1.25);
      setTimeout(function () { playNote(base * 1.5, 0.18, 'sine', 0.07); }, 60);
    },
    miss:  function () { playNote(185, 0.22, 'sawtooth', 0.065, 110); },
    clear: function () {
      // Pop-punk major 9th chord arpeggio
      [440, 554.37, 659.25, 880, 987.77].forEach(function (f, i) {
        setTimeout(function () { playNote(f, 0.25, 'triangle', 0.085); }, i * 75);
      });
    },
    shatter: function () {
      playNote(146.83, 0.42, 'sawtooth', 0.09, 587.33);
      [587.33, 739.99, 880, 1174.66, 1479.98].forEach(function (f, i) {
        setTimeout(function () { playNote(f, 0.36, 'sine', 0.085); }, 110 + i * 72);
      });
    }
  };

  window.gpLv2ToggleSfx = function () {
    sfxEnabled = !sfxEnabled;
    try { window.localStorage.setItem(SFX_KEY, sfxEnabled ? '1' : '0'); } catch (e) {}
    if (sfxEnabled) SFX.click();
    var btn = document.getElementById('lv2-sfx-btn');
    if (btn) btn.textContent = sfxEnabled ? '\uD83D\uDD0A SFX ON' : '\uD83D\uDD07 SFX OFF';
  };

  // ===== 3. HELPERS & PROGRESS SYNC (SHARED WITH korean.js) =====
  function myEmail() {
    return (typeof currentEmail !== 'undefined' && currentEmail) ? currentEmail.toLowerCase() : 'guest';
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function speakTextOf(card) {
    return (card && (card.speak || card.ko)) ? String(card.speak || card.ko) : '';
  }

  function pushLv2History(tag) {
    try {
      if (window.history && window.history.pushState) {
        window.history.pushState({ gpApp: true, lv2View: tag, ts: Date.now() }, '');
      }
    } catch (e) {}
  }

  function readProgress() {
    var key = STORAGE_PREFIX + myEmail();
    var base = { unlocked_level: 1, xp: 0, streak: 0, last_study_day: '', stages_done: {}, unlocked_cards: {}, srs: {} };
    try {
      var raw = window.localStorage.getItem(key);
      if (raw) return Object.assign(base, JSON.parse(raw));
    } catch (e) {}
    return base;
  }

  function writeProgress(prog, xpGain) {
    var today = new Date().toISOString().slice(0, 10);
    if (prog.last_study_day !== today) {
      var yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      prog.streak = (prog.last_study_day === yest) ? ((prog.streak || 0) + 1) : 1;
      prog.last_study_day = today;
    }
    if (xpGain) prog.xp = (prog.xp || 0) + xpGain;

    var em = myEmail();
    try { window.localStorage.setItem(STORAGE_PREFIX + em, JSON.stringify(prog)); } catch (e) {}

    var sEl = document.getElementById('kr-stat-streak');
    var xEl = document.getElementById('kr-stat-xp');
    var cEl = document.getElementById('kr-stat-cards');
    var wEl = document.getElementById('kr-stat-words');
    if (sEl) sEl.textContent = (prog.streak || 0) + 'd';
    if (xEl) xEl.textContent = prog.xp || 0;
    if (cEl) cEl.textContent = Object.keys(prog.unlocked_cards || {}).length;
    if (wEl) wEl.textContent = Object.keys(prog.srs || {}).length;

    if (em && em !== 'guest' && typeof currentToken !== 'undefined' && currentToken) {
      fetch(SUPABASE_URL + '/rest/v1/korean_progress?on_conflict=email', {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + currentToken,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify({
          email: em,
          unlocked_level: prog.unlocked_level,
          xp: prog.xp,
          streak: prog.streak,
          data: prog,
          updated_at: new Date().toISOString()
        })
      }).catch(function () {});
    }
  }

  function getLv2DoneList(prog) {
    return (prog && prog.stages_done && prog.stages_done['2']) ? prog.stages_done['2'] : [];
  }

  function resolveMood(pct) {
    if (currentMood !== 'auto') return currentMood;
    if (pct >= 80) return 'crimson';
    if (pct >= 40) return 'violet';
    return 'lilac';
  }

  // ===== 4. INJECT OLIVIA RODRIGO // GUTS WORLD TOUR & SOUR ZINE CSS =====
  var style = document.createElement('style');
  style.textContent = [
    '.or-root { position: relative; min-height: 100%; overflow: hidden; padding: 20px 16px 84px; font-family: "Space Grotesk", "Noto Sans Bengali", "Noto Sans KR", sans-serif; transition: background 0.6s ease; }',
    '.or-root.mood-lilac { --or-a: #c084fc; --or-b: #f472b6; --or-silver: #f5f3ff; --or-glow: rgba(192,132,252,0.52); --or-bg: radial-gradient(circle at 78% 12%, rgba(168,85,247,0.38), transparent 50%), radial-gradient(circle at 16% 84%, rgba(244,114,182,0.22), transparent 48%), linear-gradient(160deg, #120822 0%, #1d0e36 48%, #090512 100%); }',
    '.or-root.mood-violet { --or-a: #818cf8; --or-b: #e2e8f0; --or-silver: #f8fafc; --or-glow: rgba(129,140,248,0.52); --or-bg: radial-gradient(circle at 72% 15%, rgba(99,102,241,0.38), transparent 52%), radial-gradient(circle at 20% 82%, rgba(192,132,252,0.24), transparent 50%), linear-gradient(160deg, #09091e 0%, #131135 48%, #050511 100%); }',
    '.or-root.mood-crimson { --or-a: #f43f5e; --or-b: #e2e8f0; --or-silver: #fff1f2; --or-glow: rgba(244,63,94,0.56); --or-bg: radial-gradient(circle at 75% 15%, rgba(225,29,72,0.38), transparent 52%), radial-gradient(circle at 18% 82%, rgba(147,51,234,0.24), transparent 50%), linear-gradient(160deg, #16040b 0%, #240714 48%, #080207 100%); }',
    '.or-root { background: var(--or-bg); }',

    '#or-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; opacity: 0.92; }',
    '.or-grain { position: fixed; inset: 0; pointer-events: none; z-index: 2; background: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 22px 22px; opacity: 0.55; }',
    '.or-wrap { position: relative; z-index: 5; max-width: 1080px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }',

    /* Top Concert Telemetry Bar */
    '.or-tele-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 16px; border-radius: 16px; background: rgba(14, 8, 28, 0.8); border: 1px solid color-mix(in srgb, var(--or-a) 48%, transparent); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 10px 30px rgba(0,0,0,0.45); }',
    '.or-tele-left { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-family: "Syne", sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 1.3px; color: var(--or-a); }',
    '.or-live-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--or-b); box-shadow: 0 0 14px var(--or-b); animation: orPulse 1.4s infinite; }',
    '@keyframes orPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.35); opacity: 0.4; } }',
    '.or-mood-pills { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.or-mini-btn { padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18); background: rgba(24,14,42,0.88); color: #e2e8f0; font-family: "Syne", sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 0.7px; cursor: pointer; transition: all 0.15s; white-space: nowrap; }',
    '.or-mini-btn:hover, .or-mini-btn.active { border-color: var(--or-a); color: #fff; background: linear-gradient(90deg, color-mix(in srgb, var(--or-a) 38%, #120822), color-mix(in srgb, var(--or-b) 28%, #120822)); box-shadow: 0 0 16px var(--or-glow); }',

    /* Hero Backstage VIP Deck */
    '.or-hero { position: relative; display: grid; grid-template-columns: 1fr 272px; gap: 22px; padding: 24px; border-radius: 26px; background: linear-gradient(140deg, rgba(24, 12, 44, 0.9), rgba(10, 6, 20, 0.94)); border: 1.5px solid color-mix(in srgb, var(--or-a) 55%, transparent); box-shadow: 0 26px 75px rgba(0,0,0,0.72), inset 0 0 46px color-mix(in srgb, var(--or-a) 14%, transparent); overflow: hidden; }',
    '.or-hero-watermark { position: absolute; right: 245px; top: -24px; width: 250px; height: 250px; opacity: 0.09; pointer-events: none; animation: orSpin 38s linear infinite; }',
    '@keyframes orSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }',

    '.or-kicker { display: inline-flex; align-items: center; gap: 8px; padding: 5px 13px; border-radius: 999px; font-family: "Syne", sans-serif; font-size: 11px; font-weight: 800; letter-spacing: 1.6px; color: var(--or-silver); background: color-mix(in srgb, var(--or-a) 24%, rgba(0,0,0,0.5)); border: 1px solid color-mix(in srgb, var(--or-a) 62%, transparent); }',
    '.or-h1 { font-family: "Syne", sans-serif; font-size: 33px; font-weight: 800; letter-spacing: 0.5px; color: #fff; margin: 12px 0 6px; line-height: 1.12; text-shadow: 0 0 30px var(--or-glow); }',
    '.or-sub { font-size: 15px; color: #ddd6fe; line-height: 1.58; max-width: 585px; }',

    /* Stage Progress & Soundbar Equalizer Gauge */
    '.or-gauge-wrap { margin-top: 18px; padding: 14px 16px; border-radius: 18px; background: rgba(8, 4, 18, 0.78); border: 1px solid rgba(255,255,255,0.12); }',
    '.or-gauge-head { display: flex; justify-content: space-between; align-items: center; font-family: "Syne", sans-serif; font-size: 11px; font-weight: 800; letter-spacing: 1px; margin-bottom: 9px; }',
    '.or-seg-track { display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; }',
    '.or-seg { height: 11px; border-radius: 999px; background: rgba(255,255,255,0.09); border: 1px solid rgba(255,255,255,0.12); transition: all 0.35s ease; }',
    '.or-seg.lit { background: linear-gradient(90deg, var(--or-a), var(--or-b)); border-color: #fff; box-shadow: 0 0 14px var(--or-glow); }',

    /* 4 Era Sticker Relics */
    '.or-relics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 14px; }',
    '.or-relic { padding: 8px 10px; border-radius: 12px; background: rgba(12, 6, 24, 0.85); border: 1px solid rgba(255,255,255,0.09); font-size: 11px; display: flex; align-items: center; gap: 7px; color: #71717a; transition: all 0.3s; }',
    '.or-relic.lit { border-color: var(--or-a); color: #fff; background: color-mix(in srgb, var(--or-a) 20%, #0d0618); box-shadow: 0 0 18px color-mix(in srgb, var(--or-a) 28%, transparent); }',

    /* Cloaked Vinyl/VIP Card Capsule */
    '.or-capsule { position: relative; border-radius: 20px; border: 2px solid color-mix(in srgb, var(--or-a) 75%, #fff); background: #090512; overflow: hidden; box-shadow: 0 0 40px var(--or-glow), inset 0 0 24px var(--or-glow); display: flex; flex-direction: column; }',
    '.or-capsule-art { position: relative; aspect-ratio: 3 / 4; overflow: hidden; background: #0b0516; }',
    '.or-capsule-art img { width: 100%; height: 100%; object-fit: cover; object-position: center 16%; display: block; transition: filter 0.6s ease, transform 0.6s ease; }',
    '.or-cloak-veil { position: absolute; inset: 0; background: repeating-linear-gradient(135deg, rgba(192,132,252,0.14) 0px, rgba(192,132,252,0.14) 2px, transparent 2px, transparent 10px), radial-gradient(circle at center, transparent 28%, rgba(9,5,18,0.88) 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 14px; transition: opacity 0.5s; }',
    '.or-capsule-foot { padding: 11px 12px; background: linear-gradient(180deg, rgba(18,9,34,0.96), rgba(9,5,18,1)); border-top: 1px solid rgba(255,255,255,0.12); display: flex; flex-direction: column; gap: 7px; }',
    '.or-cta-btn { width: 100%; padding: 10px 14px; border: none; border-radius: 12px; font-family: "Syne", sans-serif; font-size: 11px; font-weight: 800; letter-spacing: 0.9px; text-transform: uppercase; color: #090512; background: linear-gradient(90deg, var(--or-a), var(--or-b)); cursor: pointer; box-shadow: 0 0 22px var(--or-glow); transition: transform 0.14s, filter 0.14s; }',
    '.or-cta-btn:hover { transform: translateY(-2px); filter: brightness(1.1); }',
    '.or-ghost-btn { width: 100%; padding: 8px 12px; border-radius: 11px; border: 1px solid rgba(255,255,255,0.22); background: rgba(24,14,42,0.82); color: #f3e8ff; font-family: "Syne", sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 0.7px; cursor: pointer; }',
    '.or-ghost-btn:hover { border-color: var(--or-a); color: #fff; }',

    /* Setlist 10-Mission Matrix */
    '.or-sec-title { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; font-family: "Syne", sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.2px; color: #fff; border-left: 4px solid var(--or-a); padding-left: 12px; }',
    '.or-missions { display: grid; grid-template-columns: repeat(auto-fill, minmax(238px, 1fr)); gap: 14px; }',
    '.or-mcard { position: relative; padding: 16px; border-radius: 18px; background: linear-gradient(155deg, rgba(24,14,44,0.92), rgba(10,6,20,0.95)); border: 1px solid rgba(192,132,252,0.24); cursor: pointer; transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease; display: flex; flex-direction: column; gap: 8px; overflow: hidden; }',
    '.or-mcard::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--or-a), var(--or-b), transparent); opacity: 0.75; }',
    '.or-mcard:hover { transform: translateY(-4px); border-color: var(--or-a); box-shadow: 0 16px 36px rgba(0,0,0,0.6), 0 0 24px var(--or-glow); }',
    '.or-mcard.cleared { border-color: #34d399; background: linear-gradient(155deg, rgba(6,44,36,0.78), rgba(9,12,20,0.96)); }',
    '.or-mcard.cleared::before { background: linear-gradient(90deg, #34d399, #67e8f9, transparent); opacity: 1; }',
    '.or-mcode { font-family: "Syne", sans-serif; font-size: 11px; font-weight: 800; letter-spacing: 1px; color: var(--or-a); }',
    '.or-mcard.cleared .or-mcode { color: #34d399; }',
    '.or-mtitle { font-family: "Syne", sans-serif; font-size: 15px; font-weight: 800; color: #fff; line-height: 1.25; }',
    '.or-msub { font-size: 13px; color: #c4b5fd; }',
    '.or-mchips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: auto; padding-top: 6px; }',
    '.or-chip { font-size: 10px; font-weight: 800; padding: 3px 9px; border-radius: 999px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12); color: #e2e8f0; }',
    '.or-chip.gram { border-color: rgba(244,114,182,0.5); color: #fbcfe8; background: rgba(244,114,182,0.12); }',

    /* === STUDY ARENA (5 TOUCH-SAFE MODES) === */
    '.or-study-shell { max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }',
    '.or-mode-bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }',
    '.or-mode-btn { padding: 10px 8px; border-radius: 13px; border: 1px solid rgba(192,132,252,0.26); background: rgba(18,10,34,0.9); color: #c4b5fd; font-family: "Syne", sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 0.5px; cursor: pointer; text-align: center; transition: all 0.15s; }',
    '.or-mode-btn:hover { color: #fff; border-color: var(--or-a); }',
    '.or-mode-btn.active { color: #090512; background: linear-gradient(90deg, var(--or-a), var(--or-b)); border-color: transparent; box-shadow: 0 0 22px var(--or-glow); }',

    /* 3D Flip Holo-Anki Card (100% Touch-Safe!) */
    '.or-flip-scene { perspective: 1200px; width: 100%; }',
    '.or-flip-inner { position: relative; width: 100%; min-height: 320px; transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); transform-style: preserve-3d; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }',
    '.or-flip-inner.flipped { transform: rotateY(180deg); }',
    '.or-flip-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 24px; padding: 26px 22px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; background: linear-gradient(145deg, rgba(28,14,52,0.96), rgba(10,6,20,0.98)); border: 2px solid color-mix(in srgb, var(--or-a) 62%, transparent); box-shadow: 0 24px 60px rgba(0,0,0,0.7), inset 0 0 42px color-mix(in srgb, var(--or-a) 12%, transparent); }',
    '.or-flip-back { transform: rotateY(180deg); border-color: var(--or-b); }',
    '.or-flip-inner:not(.flipped) .or-flip-back { pointer-events: none !important; visibility: hidden; }',
    '.or-flip-inner.flipped .or-flip-front { pointer-events: none !important; visibility: hidden; }',
    '.or-audio-dock { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; align-items: center; }',
    '.or-speak-pill { min-height: 46px; padding: 10px 22px; border-radius: 999px; border: 1.5px solid var(--or-a); background: linear-gradient(90deg, rgba(168,85,247,0.26), rgba(244,114,182,0.18)); color: #f5f3ff; font-family: "Syne", sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 0.7px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; touch-action: manipulation; -webkit-tap-highlight-color: rgba(192,132,252,0.35); box-shadow: 0 6px 22px rgba(0,0,0,0.45); transition: transform 0.12s, background 0.12s; }',
    '.or-speak-pill:active { transform: scale(0.95); background: rgba(192,132,252,0.4); }',
    '.or-root .kr-tts-btn { position: relative; z-index: 25; min-height: 44px; padding: 10px 20px; touch-action: manipulation; }',
    '.or-ko-word { font-family: "Noto Sans KR", sans-serif; font-size: 52px; font-weight: 900; color: #fff; text-shadow: 0 0 28px var(--or-glow); line-height: 1.2; }',
    '.or-bn-word { font-family: "Noto Sans Bengali", sans-serif; font-size: 26px; font-weight: 800; color: #fde047; margin-top: 6px; }',
    '.or-en-word { font-size: 19px; font-weight: 700; color: var(--or-a); margin-top: 2px; }',
    '.or-ex-box { margin-top: 16px; width: 100%; max-width: 560px; padding: 12px 16px; border-radius: 14px; background: rgba(9,5,18,0.88); border: 1px solid rgba(255,255,255,0.14); display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left; }',

    '.or-srs-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }',
    '.or-srs-btn { padding: 12px 8px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.18); color: #fff; font-family: "Syne", sans-serif; font-size: 12px; font-weight: 800; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 3px; transition: transform 0.12s; }',
    '.or-srs-btn:hover { transform: translateY(-2px); }',
    '.or-srs-btn small { font-family: "Space Grotesk", sans-serif; font-size: 11px; opacity: 0.9; font-weight: 700; }',

    /* Mode 2: Lyric Match */
    '.or-match-hud { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; padding: 12px 16px; border-radius: 15px; background: rgba(16,9,32,0.92); border: 1px solid color-mix(in srgb, var(--or-a) 45%, transparent); font-family: "Syne", sans-serif; font-size: 12px; font-weight: 800; }',
    '.or-match-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }',
    '.or-match-col { display: flex; flex-direction: column; gap: 10px; }',
    '.or-tile { padding: 15px 16px; border-radius: 15px; background: rgba(20,11,38,0.94); border: 1px solid rgba(192,132,252,0.28); color: #f8fafc; font-size: 16px; font-weight: 800; cursor: pointer; text-align: center; transition: all 0.14s; }',
    '.or-tile.ko { font-family: "Noto Sans KR", sans-serif; font-size: 20px; }',
    '.or-tile:hover:not(.matched) { border-color: var(--or-a); box-shadow: 0 0 18px var(--or-glow); transform: translateY(-2px); }',
    '.or-tile.selected { border-color: #fde047; background: rgba(250,204,21,0.16); color: #fef08a; box-shadow: 0 0 22px rgba(250,204,21,0.45); }',
    '.or-tile.matched { border-color: #34d399; background: rgba(16,185,129,0.15); color: #34d399; opacity: 0.45; cursor: default; transform: scale(0.97); }',
    '@keyframes orShake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }',
    '.or-tile.wrong, .or-opt.bad { animation: orShake 0.3s; border-color: #f43f5e !important; background: rgba(244,63,94,0.24) !important; color: #fda4af !important; }',

    /* Mode 3 & 4: Encore Blitz & Soundcheck Radar */
    '.or-opt { width: 100%; text-align: left; padding: 15px 18px; border-radius: 15px; background: rgba(20,11,38,0.94); border: 1px solid rgba(192,132,252,0.28); color: #f8fafc; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.14s; display: flex; align-items: center; gap: 12px; }',
    '.or-opt:hover { border-color: var(--or-a); background: rgba(34,18,62,0.96); }',
    '.or-opt.ok { border-color: #10b981 !important; background: rgba(16,185,129,0.22) !important; color: #6ee7b7 !important; }',
    '.or-opt-key { width: 28px; height: 28px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); font-family: "Syne", sans-serif; font-size: 11px; font-weight: 800; color: var(--or-a); flex-shrink: 0; }',

    '@keyframes orSoundWave { 0% { transform: scale(0.42); opacity: 0.9; } 100% { transform: scale(1.75); opacity: 0; } }',
    '.or-radar-box { position: relative; width: 150px; height: 150px; margin: 10px auto; display: flex; align-items: center; justify-content: center; }',
    '.or-radar-ring { position: absolute; inset: 12px; border-radius: 50%; border: 2px solid var(--or-a); animation: orSoundWave 2s infinite; pointer-events: none; }',
    '.or-radar-ring.r2 { animation-delay: 0.7s; border-color: var(--or-b); }',
    '.or-radar-core { width: 84px; height: 84px; border-radius: 50%; border: 2px solid #fff; background: linear-gradient(135deg, var(--or-a), #4c1d95); color: #fff; font-size: 28px; cursor: pointer; z-index: 3; box-shadow: 0 0 32px var(--or-glow); transition: transform 0.15s; }',
    '.or-radar-core:hover { transform: scale(1.08); }',

    /* Mode 5: Grammar Codex */
    '.or-gram-card { border-radius: 20px; background: linear-gradient(155deg, rgba(22,12,42,0.95), rgba(9,5,18,0.98)); border: 1px solid color-mix(in srgb, var(--or-a) 45%, transparent); padding: 22px; box-shadow: 0 18px 46px rgba(0,0,0,0.55); }',

    /* ============================================================================
       EXCLUSIVE 3D HOLOGRAPHIC COLLECTIBLE CARD MODAL (OLIVIA RODRIGO PLATINUM SLAB)
       ============================================================================ */
    '#or-card-modal { display: none; position: fixed; inset: 0; z-index: 260; background: radial-gradient(circle at 50% 32%, rgba(168,85,247,0.28), rgba(7,3,16,0.96) 70%); backdrop-filter: blur(13px); align-items: center; justify-content: center; padding: 18px; overflow-y: auto; }',
    '#or-card-modal.open { display: flex; }',
    '.or-slab-layout { max-width: 890px; width: 100%; display: grid; grid-template-columns: 340px 1fr; gap: 26px; align-items: center; }',

    '.or-holo-stage { perspective: 1300px; display: flex; justify-content: center; }',
    '.or-holo-card { --rx: 0deg; --ry: 0deg; --mx: 50%; --my: 50%; --slab-a: #c084fc; --slab-b: #f472b6; width: 320px; height: 468px; position: relative; transform-style: preserve-3d; transform: rotateX(var(--rx)) rotateY(var(--ry)); transition: transform 0.12s ease-out; cursor: grab; user-select: none; }',
    '.or-holo-card.is-flipped { transform: rotateX(var(--rx)) rotateY(calc(180deg + var(--ry))); transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }',
    '.or-holo-card.v-lilac { --slab-a: #c084fc; --slab-b: #f472b6; }',
    '.or-holo-card.v-violet { --slab-a: #818cf8; --slab-b: #e2e8f0; }',
    '.or-holo-card.v-crimson { --slab-a: #f43f5e; --slab-b: #fde2e4; }',

    '.or-slab-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 22px; padding: 10px; background: linear-gradient(135deg, #2e1065 0%, #090512 45%, #1e1b4b 100%); border: 2px solid var(--slab-a); box-shadow: 0 28px 72px rgba(0,0,0,0.86), 0 0 42px color-mix(in srgb, var(--slab-a) 48%, transparent), inset 0 0 0 1px rgba(255,255,255,0.24); overflow: hidden; }',
    '.or-slab-inner { position: relative; width: 100%; height: 100%; border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,255,255,0.25); background: #090512; }',
    '.or-slab-photo { width: 100%; height: 100%; object-fit: cover; object-position: center 16%; display: block; }',

    '.or-foil-glare { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: color-dodge; opacity: 0.62; background: radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,0.8) 0%, rgba(192,132,252,0.38) 22%, rgba(244,114,182,0.26) 46%, transparent 72%); }',
    '.or-foil-rainbow { position: absolute; inset: -40%; pointer-events: none; mix-blend-mode: screen; opacity: 0.3; background: repeating-linear-gradient(115deg, transparent 0%, rgba(192,132,252,0.55) 8%, rgba(244,114,182,0.5) 14%, rgba(226,232,240,0.48) 20%, rgba(129,140,248,0.5) 26%, transparent 34%); transform: translate(calc((var(--mx) - 50%) * -0.35), calc((var(--my) - 50%) * -0.35)); }',

    '.or-card-top-plate { position: absolute; top: 8px; left: 8px; right: 8px; display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: rgba(9,5,18,0.78); backdrop-filter: blur(8px); border: 1px solid color-mix(in srgb, var(--slab-a) 68%, transparent); border-radius: 9px; z-index: 5; }',
    '.or-card-emblem { position: absolute; top: 48px; right: 10px; width: 46px; height: 46px; z-index: 5; filter: drop-shadow(0 0 12px var(--slab-a)); }',
    '.or-card-bot-plate { position: absolute; left: 8px; right: 8px; bottom: 8px; padding: 11px 12px; background: linear-gradient(180deg, rgba(9,5,18,0.72), rgba(9,5,18,0.96)); backdrop-filter: blur(10px); border: 1px solid color-mix(in srgb, var(--slab-a) 68%, transparent); border-radius: 11px; z-index: 5; }',
    '.or-card-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 8px; padding-top: 7px; border-top: 1px solid rgba(255,255,255,0.14); }',
    '.or-cstat { text-align: center; }',
    '.or-cstat b { display: block; font-family: "Syne", sans-serif; font-size: 14px; color: var(--slab-b); }',
    '.or-cstat span { font-size: 8px; font-family: "Syne", sans-serif; letter-spacing: 1px; color: #c4b5fd; }',

    '.or-slab-back { transform: rotateY(180deg); display: flex; flex-direction: column; }',
    '.or-back-inner { flex: 1; border-radius: 14px; border: 1px solid color-mix(in srgb, var(--slab-a) 55%, transparent); background: radial-gradient(circle at 50% 24%, color-mix(in srgb, var(--slab-a) 26%, #120822), #070310 75%); padding: 18px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; position: relative; overflow: hidden; }',

    '.or-collector-panel { border-radius: 22px; background: rgba(16, 9, 32, 0.94); border: 1px solid rgba(192,132,252,0.28); padding: 22px; display: flex; flex-direction: column; gap: 14px; }',
    '.or-var-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }',
    '.or-var-btn { padding: 9px 8px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.16); background: rgba(26,14,48,0.88); color: #ddd6fe; font-family: "Syne", sans-serif; font-size: 9px; font-weight: 800; cursor: pointer; text-align: center; }',
    '.or-var-btn.active { border-color: #c084fc; color: #fff; background: rgba(168,85,247,0.32); box-shadow: 0 0 16px rgba(168,85,247,0.42); }',
    '.or-lookbook { display: grid; grid-template-columns: repeat(7, 1fr); gap: 7px; }',
    '.or-lb-thumb { aspect-ratio: 3/4; border-radius: 8px; overflow: hidden; border: 2px solid rgba(255,255,255,0.14); cursor: pointer; background: #090512; transition: transform 0.14s, border-color 0.14s; }',
    '.or-lb-thumb:hover { transform: scale(1.07); border-color: #c084fc; }',
    '.or-lb-thumb.active { border-color: #f472b6; box-shadow: 0 0 14px rgba(244,114,182,0.6); }',
    '.or-lb-thumb img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block; }',

    '@keyframes orShockwave { 0% { transform: scale(0.2); opacity: 1; } 100% { transform: scale(3.5); opacity: 0; } }',
    '.or-shock { position: fixed; left: 50%; top: 50%; width: 220px; height: 220px; margin: -110px 0 0 -110px; border-radius: 50%; border: 6px solid #c084fc; box-shadow: 0 0 65px #c084fc, inset 0 0 42px #f472b6; pointer-events: none; z-index: 300; animation: orShockwave 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards; }',

    '@media (max-width: 820px) {',
    '  .or-hero { grid-template-columns: 1fr; }',
    '  .or-capsule { max-width: 280px; margin: 0 auto; width: 100%; }',
    '  .or-relics { grid-template-columns: repeat(2, 1fr); }',
    '  .or-mode-bar { grid-template-columns: repeat(2, 1fr); }',
    '  .or-match-grid { grid-template-columns: 1fr; }',
    '  .or-slab-layout { grid-template-columns: 1fr; }',
    '  .or-holo-card { width: 285px; height: 420px; }',
    '  .or-ko-word { font-size: 40px; }',
    '  .or-srs-row { grid-template-columns: repeat(2, 1fr); }',
    '  .or-lookbook { grid-template-columns: repeat(4, 1fr); }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  // Custom Y2K Chrome Starburst "02" Emblem SVG (Olivia Rodrigo GUTS/SOUR Crest)
  function svgGutsStar(color, size) {
    var c = color || '#c084fc';
    var s = size || 46;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<circle cx="50" cy="50" r="44" stroke="' + c + '" stroke-width="2.2" stroke-dasharray="6 6" opacity="0.75"/>'
      + '<path d="M50 6L57 38L92 50L57 62L50 94L43 62L8 50L43 38L50 6Z" fill="rgba(16,8,32,0.88)" stroke="' + c + '" stroke-width="2.6"/>'
      + '<path d="M50 18L54 43L79 50L54 57L50 82L46 57L21 50L46 43L50 18Z" fill="' + c + '" opacity="0.28"/>'
      + '<text x="50" y="55" text-anchor="middle" fill="#ffffff" font-family="Syne,sans-serif" font-weight="800" font-size="18">02</text>'
      + '</svg>';
  }

  // ===== 5. 60FPS CONCERT SPOTLIGHT & GLITTER STAR CANVAS =====
  function stopCanvas() {
    if (canvasAnimId) {
      cancelAnimationFrame(canvasAnimId);
      canvasAnimId = null;
    }
  }

  function startCanvas(mood) {
    stopCanvas();
    var canvas = document.getElementById('or-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();

    var pal = (mood === 'violet')
      ? { p: '129, 140, 248', s: '226, 232, 240' }
      : (mood === 'crimson'
        ? { p: '244, 63, 94', s: '248, 250, 252' }
        : { p: '192, 132, 252', s: '244, 114, 182' });

    var stars = [];
    for (var i = 0; i < 46; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 2 + Math.random() * 4.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.22 - Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        alt: i % 3 === 0
      });
    }

    var t = 0;
    function drawFourPointStar(cx, cy, r, colorStr) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.quadraticCurveTo(0, 0, 0, r);
      ctx.quadraticCurveTo(0, 0, -r, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r);
      ctx.closePath();
      ctx.fillStyle = colorStr;
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      if (!document.getElementById('or-canvas')) { stopCanvas(); return; }
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) resize();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.012;

      // Sweeping concert stage spotlights
      for (var b = 0; b < 2; b++) {
        var bx = b === 0 ? canvas.width * 0.18 : canvas.width * 0.82;
        var angle = Math.sin(t + b * 2.1) * 0.38;
        ctx.save();
        ctx.translate(bx, -30);
        ctx.rotate(angle);
        var grad = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.95);
        grad.addColorStop(0, 'rgba(' + (b === 0 ? pal.p : pal.s) + ', 0.12)');
        grad.addColorStop(1, 'rgba(' + pal.p + ', 0)');
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(18, 0);
        ctx.lineTo(155, canvas.height * 0.95);
        ctx.lineTo(-155, canvas.height * 0.95);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }

      // Floating Y2K chrome/lilac glitter stars
      for (var si = 0; si < stars.length; si++) {
        var st = stars[si];
        st.x += st.vx;
        st.y += st.vy;
        st.phase += 0.04;
        if (st.y < -15) { st.y = canvas.height + 15; st.x = Math.random() * canvas.width; }
        if (st.x < -15) st.x = canvas.width + 15;
        if (st.x > canvas.width + 15) st.x = -15;
        var twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(st.phase));
        drawFourPointStar(st.x, st.y, st.r, 'rgba(' + (st.alt ? pal.s : pal.p) + ', ' + twinkle.toFixed(3) + ')');
      }

      canvasAnimId = requestAnimationFrame(loop);
    }
    loop();
  }

  // ===== 6. REGISTER LEVEL 2 INTO korean.js =====
  if (typeof window.GP_KR_REGISTER_LEVEL === 'function') {
    window.GP_KR_REGISTER_LEVEL(2, {
      title: 'STAGE 02 // GUTS WORLD TOUR',
      stages: LV2_STAGES,
      rewardCard: {
        name: 'Olivia Rodrigo',
        image: LV2_PHOTOS[0].file,
        rarity: 'HEADLINER • PLATINUM TIER'
      }
    });
  }

  // ===== 7. RENDER LEVEL 2 CUSTOM OLIVIA RODRIGO CONCERT HUB =====
  function renderLv2Hub() {
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (!body) return;

    var prog = readProgress();
    var doneList = getLv2DoneList(prog);
    var doneCount = doneList.length;
    var pct = Math.min(100, Math.round((doneCount / 10) * 100));
    var isCardUnlocked = !!(prog.unlocked_cards && prog.unlocked_cards['2']);
    var mood = resolveMood(pct);
    var hasReview = !!(window.GP_KR_LEVELS[2] && window.GP_KR_LEVELS[2].reviewSheet);

    if (navR) {
      navR.innerHTML = ''
        + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'
        + '  <button id="lv2-sfx-btn" class="or-mini-btn" onclick="window.gpLv2ToggleSfx()">' + (sfxEnabled ? '\uD83D\uDD0A SFX ON' : '\uD83D\uDD07 SFX OFF') + '</button>'
        + '  <button class="kr-back-btn" onclick="window.gpLv2ExitToMap()">&larr; 50-Level Map</button>'
        + '</div>';
    }

    var moodMeta = {
      lilac:   { code: 'PHASE I // SOUR LILAC POP',    accent: '#c084fc', img: LV2_PHOTOS[0].file },
      violet:  { code: 'PHASE II // GUTS WORLD TOUR',  accent: '#818cf8', img: LV2_PHOTOS[1].file },
      crimson: { code: 'PHASE III // VAMPIRE VELVET',  accent: '#f43f5e', img: LV2_PHOTOS[2].file }
    }[mood];

    var cloakBlur = isCardUnlocked ? 0 : Math.max(0, Math.round((1 - pct / 100) * 18));
    var cloakOpacity = isCardUnlocked ? 0 : Math.max(0.12, 1 - (pct / 100) * 0.88);

    var segsHtml = '';
    for (var s = 0; s < 10; s++) {
      segsHtml += '<div class="or-seg' + (doneList.indexOf(s) !== -1 ? ' lit' : '') + '"></div>';
    }

    var relics = [
      { req: 25,  icon: '\uD83E\uDD8B', name: 'SOUR Stickers' },
      { req: 50,  icon: '\uD83C\uDFB8', name: 'GUTS Tour Pass' },
      { req: 75,  icon: '\u2728',       name: 'Silver Sequins' },
      { req: 100, icon: '\uD83E\uDE78', name: 'Vampire Velvet' }
    ];
    var relicsHtml = relics.map(function (r) {
      var lit = pct >= r.req || isCardUnlocked;
      return '<div class="or-relic' + (lit ? ' lit' : '') + '">'
        + '<span style="font-size:15px;">' + (lit ? r.icon : '\uD83D\uDD12') + '</span>'
        + '<div><div style="font-family:\'Syne\',sans-serif;font-size:10px;font-weight:800;">' + (lit ? esc(r.name) : ('ERA ' + r.req + '%')) + '</div></div>'
        + '</div>';
    }).join('');

    var missionsHtml = LV2_STAGES.map(function (st, idx) {
      var cleared = doneList.indexOf(idx) !== -1;
      var gramTag = (st.grammar && st.grammar[0]) ? st.grammar[0].pattern : 'Review';
      if (gramTag.length > 26) gramTag = gramTag.slice(0, 25) + '…';
      return ''
        + '<div class="or-mcard' + (cleared ? ' cleared' : '') + '" onclick="window.gpLv2OpenMission(' + idx + ')">'
        + '  <div style="display:flex;justify-content:space-between;align-items:center;">'
        + '    <span class="or-mcode">' + esc(st.code) + ' // TRACK ' + (idx + 1) + '</span>'
        + '    <span style="font-family:\'Syne\',sans-serif;font-size:10px;font-weight:800;color:' + (cleared ? '#34d399' : '#c4b5fd') + ';">' + (cleared ? '\u2713 CLEARED' : 'PLAY \u25B6') + '</span>'
        + '  </div>'
        + '  <div class="or-mtitle">' + esc(st.title) + '</div>'
        + '  <div class="or-msub">' + esc(st.subtitle) + '</div>'
        + '  <div class="or-mchips">'
        + '    <span class="or-chip">' + st.vocab.length + ' WORDS</span>'
        + '    <span class="or-chip gram">' + esc(gramTag) + '</span>'
        + '  </div>'
        + '</div>';
    }).join('');

    var capsuleActionHtml = '';
    if (isCardUnlocked) {
      capsuleActionHtml = '<button class="or-cta-btn" onclick="window.gpLv2OpenCardSlab(false)">\u2728 Inspect 3D Holo Card</button>'
        + (hasReview ? '<button class="or-ghost-btn" style="border-color:var(--or-a);color:#f5f3ff;" onclick="window.gpLv2OpenReviewSheet()">\uD83D\uDCD8 Level 2 Master Review</button>' : '');
    } else if (pct >= 100) {
      capsuleActionHtml = '<button class="or-cta-btn" onclick="window.gpLv2ClaimPlatinumCard()">\u26A1 BREAK STAGE &amp; CLAIM!</button>';
    } else {
      capsuleActionHtml = ''
        + '<div style="font-family:\'Syne\',sans-serif;font-size:10px;color:#c4b5fd;text-align:center;">SPOTLIGHT REVEAL: <strong style="color:var(--or-a);">' + pct + '%</strong></div>'
        + '<button class="or-ghost-btn" onclick="window.gpLv2OpenCardSlab(true)">\uD83D\uDC41\uFE0F Preview 3D Card Slab</button>';
    }

    body.innerHTML = ''
      + '<div class="or-root mood-' + mood + '">'
      + '  <canvas id="or-canvas"></canvas>'
      + '  <div class="or-grain"></div>'
      + '  <div class="or-wrap">'
      + '    <div class="or-tele-bar">'
      + '      <div class="or-tele-left">'
      + '        <span class="or-live-dot"></span>'
      + '        <span>STAGE 02 // ' + moodMeta.code + '</span>'
      + '      </div>'
      + '      <div class="or-mood-pills">'
      + '        <span style="font-size:10px;color:#a78bfa;font-family:\'Syne\',sans-serif;margin-right:2px;">ERA UI:</span>'
      + '        <button class="or-mini-btn' + (currentMood === 'lilac' || (currentMood === 'auto' && mood === 'lilac') ? ' active' : '') + '" onclick="window.gpLv2SetMood(\'lilac\')">SOUR LILAC</button>'
      + '        <button class="or-mini-btn' + (currentMood === 'violet' || (currentMood === 'auto' && mood === 'violet') ? ' active' : '') + '" onclick="window.gpLv2SetMood(\'violet\')">GUTS ARENA</button>'
      + '        <button class="or-mini-btn' + (currentMood === 'crimson' || (currentMood === 'auto' && mood === 'crimson') ? ' active' : '') + '" onclick="window.gpLv2SetMood(\'crimson\')">VAMPIRE NOIR</button>'
      + '        <button class="or-mini-btn" onclick="window.gpLv2OpenAllGrammar()">\uD83D\uDCD8 ALL 5 GRAMMAR</button>'
      + (hasReview ? '        <button class="or-mini-btn active" onclick="window.gpLv2OpenReviewSheet()">\uD83D\uDCDC MASTER REVIEW</button>' : '')
      + '      </div>'
      + '    </div>'
      + '    <div class="or-hero">'
      + '      <div class="or-hero-watermark">' + svgGutsStar(moodMeta.accent, 240) + '</div>'
      + '      <div>'
      + '        <div class="or-kicker">' + svgGutsStar(moodMeta.accent, 22) + ' <span>TOPIK 1급 &bull; LEVEL 02 &bull; DAILY LIFE &amp; TIME</span></div>'
      + '        <h1 class="or-h1">STAGE 02: GUTS WORLD TOUR</h1>'
      + '        <p class="or-sub">Conquer <strong style="color:#fff;">100 Essential Daily Korean Words</strong> (Verbs, Adjectives, Sino &amp; Native Numbers, Time &amp; Places) + <strong style="color:#f9a8d4;">5 Core Level 2 Grammar Rules</strong> across 10 concert tracks to unlock the exclusive <strong style="color:var(--or-a);">7-Photo Platinum Collectible Card</strong>.</p>'
      + '        <div class="or-gauge-wrap">'
      + '          <div class="or-gauge-head">'
      + '            <span style="color:#ddd6fe;">SETLIST COMPLETION</span>'
      + '            <span style="color:var(--or-a);">' + doneCount + ' / 10 TRACKS (' + pct + '%)</span>'
      + '          </div>'
      + '          <div class="or-seg-track">' + segsHtml + '</div>'
      + '          <div class="or-relics">' + relicsHtml + '</div>'
      + '        </div>'
      + '      </div>'
      + '      <div class="or-capsule">'
      + '        <div class="or-capsule-art">'
      + '          <img src="' + esc(moodMeta.img) + '" alt="Stage 02 Collectible" style="filter:blur(' + cloakBlur + 'px) saturate(' + (isCardUnlocked ? '1.08' : '0.9') + ');transform:scale(' + (isCardUnlocked ? '1' : '1.08') + ');" onerror="this.style.display=\'none\';" />'
      + '          <div class="or-cloak-veil" style="opacity:' + cloakOpacity + ';">'
      +              svgGutsStar(moodMeta.accent, 66)
      + '            <div style="font-family:\'Syne\',sans-serif;font-size:11px;font-weight:800;letter-spacing:1.4px;color:#fff;margin-top:10px;">' + (pct >= 100 ? 'ENCORE READY' : 'VIP CARD #002') + '</div>'
      + '            <div style="font-size:11px;color:#ddd6fe;margin-top:4px;">' + (pct >= 100 ? 'Ready to Claim' : ('Clear ' + (10 - doneCount) + ' more tracks')) + '</div>'
      + '          </div>'
      + '        </div>'
      + '        <div class="or-capsule-foot">' + capsuleActionHtml + '</div>'
      + '      </div>'
      + '    </div>'
      + '    <div class="or-sec-title">'
      + '      <span>WORLD TOUR SETLIST // 100 WORDS + 5 GRAMMAR</span>'
      + '      <span style="font-size:12px;color:#c4b5fd;font-family:\'Space Grotesk\',sans-serif;">5 Interactive Game Modes Inside Every Track</span>'
      + '    </div>'
      + '    <div class="or-missions">' + missionsHtml + '</div>'
      + '  </div>'
      + '</div>';

    startCanvas(mood);
  }

  window.gpLv2SetMood = function (m) {
    SFX.click();
    currentMood = m;
    renderLv2Hub();
  };

  window.gpLv2ExitToMap = function () {
    SFX.click();
    stopCanvas();
    if (typeof window.gpKrSwitchView === 'function') window.gpKrSwitchView('map');
  };

  window.gpLv2OpenReviewSheet = function () {
    SFX.click();
    stopCanvas();
    if (typeof window.gpKrOpenReviewSheet === 'function') {
      window.gpKrOpenReviewSheet(2, 'level');
    }
  };

  // ===== 8. MISSION GAMEPLAY ARENA (5 TOUCH-SAFE MODES) =====
  window.gpLv2OpenMission = function (idx) {
    SFX.click();
    pushLv2History('lv2-study');
    lv2StageIdx = idx;
    lv2Mode = 'anki';
    initAnkiForStage(idx);
    renderLv2Study();
  };

  function initAnkiForStage(idx) {
    var st = LV2_STAGES[idx];
    lv2Queue = st.vocab.map(function (v, i) {
      return Object.assign({ id: 'lv2_s' + idx + '_w' + i }, v);
    });
    lv2Pos = 0;
    lv2Flipped = false;
  }

  function initMatchGame(idx) {
    var st = LV2_STAGES[idx];
    matchWave = 0;
    matchCombo = 0;
    matchMaxCombo = 0;
    matchErrors = 0;
    matchStartTs = Date.now();
    loadMatchWave(st.vocab, 0);
  }

  function loadMatchWave(vocab, wave) {
    var start = wave * 5;
    var slice = vocab.slice(start, start + 5);
    if (slice.length === 0) slice = vocab.slice(0, 5);
    matchPairs = {
      left: slice.slice().sort(function () { return Math.random() - 0.5; }),
      right: slice.slice().sort(function () { return Math.random() - 0.5; })
    };
    matchLeftSel = null;
    matchMatched = {};
  }

  function initQuizGame(idx, isRadar) {
    var st = LV2_STAGES[idx];
    quizIdx = 0;
    quizHP = 3;
    quizCombo = 0;
    quizBestCombo = 0;
    quizScore = 0;
    quizBusy = false;
    quizList = st.vocab.slice().sort(function () { return Math.random() - 0.5; }).map(function (item) {
      var others = st.vocab.filter(function (v) { return v.ko !== item.ko; })
        .sort(function () { return Math.random() - 0.5; }).slice(0, 3);
      var opts = [item].concat(others).sort(function () { return Math.random() - 0.5; });
      return { target: item, opts: opts, radar: !!isRadar };
    });
  }

  window.gpLv2SetMode = function (mode) {
    SFX.click();
    lv2Mode = mode;
    if (mode === 'anki') initAnkiForStage(lv2StageIdx);
    else if (mode === 'match') initMatchGame(lv2StageIdx);
    else if (mode === 'blitz') initQuizGame(lv2StageIdx, false);
    else if (mode === 'radar') initQuizGame(lv2StageIdx, true);
    renderLv2Study();
  };

  function renderLv2Study() {
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (!body) return;

    var prog = readProgress();
    var pct = Math.min(100, Math.round((getLv2DoneList(prog).length / 10) * 100));
    var mood = resolveMood(pct);
    var st = LV2_STAGES[lv2StageIdx];

    var ttsModeLabel = (typeof window.gpKrGetTtsMode === 'function')
      ? window.gpKrGetTtsMode().toUpperCase()
      : 'AUTO';
    if (navR) {
      navR.innerHTML = ''
        + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'
        + '  <button id="lv2-tts-btn" class="or-mini-btn" title="Switch Korean Voice Engine (AUTO / OS / MP3)" onclick="window.gpLv2CycleVoice()">\uD83D\uDDE3\uFE0F VOICE: ' + ttsModeLabel + '</button>'
        + '  <button id="lv2-sfx-btn" class="or-mini-btn" onclick="window.gpLv2ToggleSfx()">' + (sfxEnabled ? '\uD83D\uDD0A SFX ON' : '\uD83D\uDD07 SFX OFF') + '</button>'
        + '  <button class="kr-back-btn" onclick="window.gpLv2BackToHub()">&larr; Stage 02 Hub</button>'
        + '</div>';
    }

    var modeBar = ''
      + '<div class="or-mode-bar">'
      + '  <button class="or-mode-btn' + (lv2Mode === 'anki' ? ' active' : '') + '" onclick="window.gpLv2SetMode(\'anki\')">\u26A1 HOLO-ANKI</button>'
      + '  <button class="or-mode-btn' + (lv2Mode === 'match' ? ' active' : '') + '" onclick="window.gpLv2SetMode(\'match\')">\uD83C\uDFB8 LYRIC MATCH</button>'
      + '  <button class="or-mode-btn' + (lv2Mode === 'blitz' ? ' active' : '') + '" onclick="window.gpLv2SetMode(\'blitz\')">\uD83C\uDFAF ENCORE BLITZ</button>'
      + '  <button class="or-mode-btn' + (lv2Mode === 'radar' ? ' active' : '') + '" onclick="window.gpLv2SetMode(\'radar\')">\uD83C\uDFA7 SOUNDCHECK</button>'
      + '  <button class="or-mode-btn' + (lv2Mode === 'grammar' ? ' active' : '') + '" onclick="window.gpLv2SetMode(\'grammar\')">\uD83D\uDCD8 GRAMMAR</button>'
      + '</div>';

    var innerContent = '';
    if (lv2Mode === 'anki') innerContent = buildHoloAnkiHtml();
    else if (lv2Mode === 'match') innerContent = buildMatchHtml();
    else if (lv2Mode === 'blitz' || lv2Mode === 'radar') innerContent = buildQuizHtml(lv2Mode === 'radar');
    else innerContent = buildGrammarCodexHtml(st.grammar || []);

    body.innerHTML = ''
      + '<div class="or-root mood-' + mood + '">'
      + '  <canvas id="or-canvas"></canvas>'
      + '  <div class="or-grain"></div>'
      + '  <div class="or-wrap">'
      + '    <div class="or-study-shell">'
      + '      <div class="or-tele-bar">'
      + '        <div class="or-tele-left"><span class="or-live-dot"></span><span>' + esc(st.code) + ' &bull; ' + esc(st.title) + '</span></div>'
      + '        <span style="font-size:12px;color:#ddd6fe;font-weight:700;">' + esc(st.subtitle) + '</span>'
      + '      </div>'
      +        modeBar
      +        innerContent
      + '    </div>'
      + '  </div>'
      + '</div>';

    startCanvas(mood);
  }

  window.gpLv2BackToHub = function () {
    SFX.click();
    renderLv2Hub();
  };

  // --- MODE 1: HOLO-ANKI 3D FLIP DECK ---
  function buildHoloAnkiHtml() {
    if (lv2Pos >= lv2Queue.length) {
      return ''
        + '<div class="or-gram-card" style="text-align:center;">'
        + '  <div style="font-size:44px;margin-bottom:8px;">\uD83C\uDFB8</div>'
        + '  <h2 style="font-family:\'Syne\',sans-serif;font-size:22px;color:#34d399;margin-bottom:8px;">TRACK DECK MASTERED!</h2>'
        + '  <p style="font-size:14px;color:#ddd6fe;margin-bottom:18px;">All ' + LV2_STAGES[lv2StageIdx].vocab.length + ' words synced into your Anki SRS memory. Jump into Lyric Match or Encore Blitz, or clear this Track now!</p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + '    <button class="or-cta-btn" style="width:auto;padding:12px 22px;" onclick="window.gpLv2SetMode(\'match\')">Play Lyric Match &rarr;</button>'
        + '    <button class="or-cta-btn" style="width:auto;padding:12px 22px;background:linear-gradient(90deg,#10b981,#67e8f9);" onclick="window.gpLv2ClearMission()">\u2713 Complete Track ' + (lv2StageIdx + 1) + '</button>'
        + '  </div>'
        + '</div>';
    }

    var card = lv2Queue[lv2Pos];
    var spk = speakTextOf(card);
    return ''
      + '<div style="display:flex;justify-content:space-between;align-items:center;font-family:\'Syne\',sans-serif;font-size:11px;color:#c4b5fd;">'
      + '  <span>CARD ' + (lv2Pos + 1) + ' / ' + lv2Queue.length + '</span>'
      + '  <button class="or-mini-btn" onclick="window.gpLv2ToggleRom()">' + (lv2ShowRom ? 'ROMANIZATION: ON' : 'ROMANIZATION: OFF') + '</button>'
      + '</div>'
      + '<div class="or-flip-scene">'
      + '  <div id="or-flip-inner" class="or-flip-inner' + (lv2Flipped ? ' flipped' : '') + '" onclick="window.gpLv2Flip(event)">'
      + '    <div class="or-flip-face or-flip-front">'
      + '      <div style="font-family:\'Syne\',sans-serif;font-size:10px;letter-spacing:2px;color:var(--or-a);margin-bottom:14px;">TRACK SIGNAL // TAP CARD TO FLIP</div>'
      + '      <div class="or-ko-word">' + esc(card.ko) + '</div>'
      + (lv2ShowRom ? '<div style="font-size:15px;color:#c4b5fd;margin-top:6px;">[ ' + esc(card.rom) + ' ]</div>' : '')
      + '      <div style="position:absolute;bottom:14px;font-size:11px;color:#8b5cf6;font-family:\'Syne\',sans-serif;">TAP CARD TO REVEAL</div>'
      + '    </div>'
      + '    <div class="or-flip-face or-flip-back">'
      + '      <div style="font-family:\'Noto Sans KR\',sans-serif;font-size:26px;font-weight:900;color:#fff;">' + esc(card.ko) + '</div>'
      + '      <div class="or-bn-word">' + esc(card.bn) + '</div>'
      + '      <div class="or-en-word">' + esc(card.en) + '</div>'
      + '      <div class="or-ex-box" onclick="event.stopPropagation()">'
      + '        <div>'
      + '          <div style="font-family:\'Noto Sans KR\',sans-serif;font-size:15px;font-weight:700;color:#fff;">' + esc(card.ex) + '</div>'
      + '          <div style="font-size:12px;color:#c4b5fd;margin-top:4px;">' + esc(card.exTrans) + '</div>'
      + '        </div>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>'
      + '<div class="or-audio-dock">'
      + '  <button type="button" class="or-speak-pill" onclick="window.gpKrSpeak(\'' + esc(spk) + '\', event)">\uD83D\uDD0A PRONOUNCE WORD</button>'
      + (lv2Flipped && card.ex ? ('  <button type="button" class="or-speak-pill" style="border-color:#fde047;color:#fef08a;" onclick="window.gpKrSpeak(\'' + esc(card.ex) + '\', event)">\uD83D\uDD0A LISTEN SENTENCE</button>') : '')
      + '</div>'
      + (lv2Flipped
          ? '<div class="or-srs-row">'
            + '  <button class="or-srs-btn" style="background:linear-gradient(135deg,#dc2626,#991b1b);" onclick="window.gpLv2RateAnki(0)">AGAIN<small>Repeat now</small></button>'
            + '  <button class="or-srs-btn" style="background:linear-gradient(135deg,#d97706,#92400e);" onclick="window.gpLv2RateAnki(1)">HARD<small>12 hrs</small></button>'
            + '  <button class="or-srs-btn" style="background:linear-gradient(135deg,#059669,#065f46);" onclick="window.gpLv2RateAnki(2)">GOOD<small>2 days</small></button>'
            + '  <button class="or-srs-btn" style="background:linear-gradient(135deg,#7c3aed,#4f46e5);" onclick="window.gpLv2RateAnki(3)">EASY<small>5 days</small></button>'
            + '</div>'
          : '<div style="text-align:center;"><button class="or-cta-btn" style="max-width:280px;" onclick="window.gpLv2Flip()">REVEAL MEANING</button></div>');
  }

  window.gpLv2ToggleRom = function () {
    SFX.click();
    lv2ShowRom = !lv2ShowRom;
    renderLv2Study();
  };

  window.gpLv2CycleVoice = function () {
    SFX.click();
    var mode = (typeof window.gpKrCycleTtsMode === 'function') ? window.gpKrCycleTtsMode() : 'auto';
    var btn = document.getElementById('lv2-tts-btn');
    if (btn) btn.textContent = '\uD83D\uDDE3\uFE0F VOICE: ' + mode.toUpperCase();
    if (typeof window.gpKrSpeak === 'function') {
      window.gpKrSpeak('\uC548\uB155\uD558\uC138\uC694');
    }
  };

  window.gpLv2Flip = function (ev) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('button, .or-ex-box')) return;
    SFX.flip();
    lv2Flipped = !lv2Flipped;
    var card = lv2Queue[lv2Pos];
    if (lv2Flipped && card && typeof window.gpKrSpeak === 'function') {
      window.gpKrSpeak(speakTextOf(card));
    }
    renderLv2Study();
  };

  window.gpLv2RateAnki = function (q) {
    var card = lv2Queue[lv2Pos];
    if (!card) return;
    if (q === 0) SFX.miss(); else SFX.hit(q + 1);

    var prog = readProgress();
    var prev = (prog.srs && prog.srs[card.id]) || { intervalDays: 0, reps: 0 };
    var nextDays = (q === 0) ? 0 : (q === 1 ? 0.5 : (q === 2 ? (prev.intervalDays ? Math.min(30, Math.round(prev.intervalDays * 2)) : 2) : (prev.intervalDays ? Math.min(45, Math.round(prev.intervalDays * 2.8)) : 5)));

    if (q === 0) lv2Queue.push(card);

    prog.srs = prog.srs || {};
    prog.srs[card.id] = {
      ko: card.ko, en: card.en, bn: card.bn, rom: card.rom, ex: card.ex, exTrans: card.exTrans,
      intervalDays: nextDays, reps: (prev.reps || 0) + 1, dueAt: Date.now() + Math.round(nextDays * 86400000)
    };
    writeProgress(prog, q === 0 ? 2 : 8);

    lv2Pos++;
    lv2Flipped = false;
    renderLv2Study();
  };

  // --- MODE 2: LYRIC MATCH (SPEED PAIR-LINKING GAME) ---
  function buildMatchHtml() {
    var st = LV2_STAGES[lv2StageIdx];
    var totalWaves = Math.ceil(st.vocab.length / 5);

    if (matchWave >= totalWaves) {
      var secs = Math.max(1, Math.round((Date.now() - matchStartTs) / 1000));
      return ''
        + '<div class="or-gram-card" style="text-align:center;">'
        + '  <div style="font-size:44px;margin-bottom:8px;">\uD83C\uDFB8</div>'
        + '  <h2 style="font-family:\'Syne\',sans-serif;font-size:22px;color:#34d399;">SETLIST LOCKED IN ' + secs + 's!</h2>'
        + '  <p style="font-size:14px;color:#ddd6fe;margin:8px 0 18px;">Max Combo: <strong style="color:#fde047;">x' + matchMaxCombo + '</strong> &bull; Errors: <strong>' + matchErrors + '</strong></p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + '    <button class="or-cta-btn" style="width:auto;padding:12px 24px;" onclick="window.gpLv2ClearMission()">\u2713 Clear Track ' + (lv2StageIdx + 1) + ' (+60 XP)</button>'
        + '    <button class="or-ghost-btn" style="width:auto;padding:12px 20px;" onclick="window.gpLv2SetMode(\'match\')">Play Faster Again</button>'
        + '  </div>'
        + '</div>';
    }

    var leftHtml = matchPairs.left.map(function (w) {
      var isDone = !!matchMatched[w.ko];
      var isSel = matchLeftSel === w.ko;
      var spk = speakTextOf(w);
      return '<button class="or-tile ko' + (isDone ? ' matched' : (isSel ? ' selected' : '')) + '" onclick="window.gpLv2MatchLeft(\'' + esc(w.ko) + '\',\'' + esc(spk) + '\')">' + esc(w.ko) + '</button>';
    }).join('');

    var rightHtml = matchPairs.right.map(function (w, idx) {
      var isDone = !!matchMatched[w.ko];
      return '<button id="or-mr-' + idx + '" class="or-tile' + (isDone ? ' matched' : '') + '" onclick="window.gpLv2MatchRight(\'' + esc(w.ko) + '\',' + idx + ')">'
        + '<div style="font-family:\'Noto Sans Bengali\',sans-serif;font-size:15px;">' + esc(w.bn) + '</div>'
        + '<div style="font-size:11px;color:#c4b5fd;margin-top:2px;">' + esc(w.en) + '</div>'
        + '</button>';
    }).join('');

    return ''
      + '<div class="or-match-hud">'
      + '  <span>WAVE <strong style="color:var(--or-a);">' + (matchWave + 1) + ' / ' + totalWaves + '</strong></span>'
      + '  <span>COMBO <strong style="color:#fde047;">x' + matchCombo + '</strong></span>'
      + '  <span style="font-family:\'Space Grotesk\',sans-serif;font-size:13px;color:#ddd6fe;">Left Korean \u2192 Right Meaning</span>'
      + '</div>'
      + '<div class="or-match-grid">'
      + '  <div class="or-match-col">' + leftHtml + '</div>'
      + '  <div class="or-match-col">' + rightHtml + '</div>'
      + '</div>';
  }

  window.gpLv2MatchLeft = function (ko, spk) {
    if (matchMatched[ko]) return;
    SFX.click();
    matchLeftSel = ko;
    if (typeof window.gpKrSpeak === 'function') window.gpKrSpeak(spk || ko);
    renderLv2Study();
  };

  window.gpLv2MatchRight = function (ko, idx) {
    if (matchMatched[ko] || !matchLeftSel) return;
    if (matchLeftSel === ko) {
      matchMatched[ko] = true;
      matchLeftSel = null;
      matchCombo++;
      if (matchCombo > matchMaxCombo) matchMaxCombo = matchCombo;
      SFX.hit(matchCombo);
      writeProgress(readProgress(), 6);

      if (Object.keys(matchMatched).length >= matchPairs.left.length) {
        matchWave++;
        var st = LV2_STAGES[lv2StageIdx];
        if (matchWave < Math.ceil(st.vocab.length / 5)) {
          loadMatchWave(st.vocab, matchWave);
        } else {
          SFX.clear();
        }
      }
      renderLv2Study();
    } else {
      matchCombo = 0;
      matchErrors++;
      SFX.miss();
      var el = document.getElementById('or-mr-' + idx);
      if (el) {
        el.classList.add('wrong');
        setTimeout(function () { el.classList.remove('wrong'); }, 350);
      }
    }
  };

  // --- MODE 3 & 4: ENCORE BLITZ & SOUNDCHECK RADAR ---
  function buildQuizHtml(isRadar) {
    if (quizHP <= 0) {
      return ''
        + '<div class="or-gram-card" style="text-align:center;border-color:#f43f5e;">'
        + '  <div style="font-size:44px;margin-bottom:8px;">\uD83D\uDC94</div>'
        + '  <h2 style="font-family:\'Syne\',sans-serif;font-size:22px;color:#f43f5e;">AMP OVERLOADED!</h2>'
        + '  <p style="font-size:14px;color:#ddd6fe;margin:8px 0 18px;">Score: ' + quizScore + ' / ' + quizList.length + ' &bull; Best Combo: x' + quizBestCombo + '</p>'
        + '  <button class="or-cta-btn" style="max-width:260px;" onclick="window.gpLv2SetMode(\'' + (isRadar ? 'radar' : 'blitz') + '\')">REPLAY ENCORE</button>'
        + '</div>';
    }

    if (quizIdx >= quizList.length) {
      var pct = Math.round((quizScore / quizList.length) * 100);
      var passed = pct >= 70;
      return ''
        + '<div class="or-gram-card" style="text-align:center;border-color:' + (passed ? '#34d399' : '#f59e0b') + ';">'
        + '  <div style="font-size:44px;margin-bottom:8px;">' + (passed ? '\uD83C\uDFC6' : '\uD83D\uDD25') + '</div>'
        + '  <h2 style="font-family:\'Syne\',sans-serif;font-size:24px;color:#fff;">ACCURACY: ' + pct + '% (' + quizScore + '/' + quizList.length + ')</h2>'
        + '  <p style="font-size:14px;color:#ddd6fe;margin:8px 0 18px;">Best Combo: <strong style="color:#fde047;">x' + quizBestCombo + '</strong> &bull; Hearts Left: ' + quizHP + '/3</p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + (passed ? '<button class="or-cta-btn" style="width:auto;padding:12px 24px;" onclick="window.gpLv2ClearMission()">\u2713 CLAIM TRACK CLEAR!</button>' : '')
        + '    <button class="or-ghost-btn" style="width:auto;padding:12px 20px;" onclick="window.gpLv2SetMode(\'' + (isRadar ? 'radar' : 'blitz') + '\')">Play Again</button>'
        + '  </div>'
        + '</div>';
    }

    var q = quizList[quizIdx];
    var spk = speakTextOf(q.target);
    var hearts = '';
    for (var h = 0; h < 3; h++) hearts += (h < quizHP ? '\uD83D\uDC9C' : '\uD83D\uDDA4');

    if (isRadar) {
      setTimeout(function () { if (typeof window.gpKrSpeak === 'function') window.gpKrSpeak(spk); }, 150);
    }

    var keys = ['A', 'B', 'C', 'D'];
    var optsHtml = q.opts.map(function (o, i) {
      var text = isRadar
        ? ('<span style="font-family:\'Noto Sans KR\',sans-serif;font-size:19px;margin-right:8px;">' + esc(o.ko) + '</span> <span style="font-size:13px;color:#c4b5fd;">' + esc(o.bn) + '</span>')
        : ('<span style="font-family:\'Noto Sans Bengali\',sans-serif;">' + esc(o.bn) + '</span> <span style="font-size:13px;color:#c4b5fd;margin-left:6px;">(' + esc(o.en) + ')</span>');
      return '<button id="or-qopt-' + i + '" class="or-opt" onclick="window.gpLv2AnswerQuiz(' + i + ')"><span class="or-opt-key">' + keys[i] + '</span><span>' + text + '</span></button>';
    }).join('');

    return ''
      + '<div class="or-match-hud">'
      + '  <span>TRACK <strong style="color:var(--or-a);">' + (quizIdx + 1) + ' / ' + quizList.length + '</strong></span>'
      + '  <span>LIVES ' + hearts + '</span>'
      + '  <span>COMBO <strong style="color:#fde047;">x' + quizCombo + '</strong></span>'
      + '</div>'
      + '<div class="or-gram-card" style="text-align:center;padding:24px;">'
      + (isRadar
          ? '<div style="font-family:\'Syne\',sans-serif;font-size:11px;letter-spacing:2px;color:var(--or-a);margin-bottom:6px;">SOUNDCHECK // IDENTIFY AUDIO SIGNAL</div>'
            + '<div class="or-radar-box"><div class="or-radar-ring"></div><div class="or-radar-ring r2"></div><button class="or-radar-core" onclick="window.gpKrSpeak(\'' + esc(spk) + '\', event)">\uD83D\uDD0A</button></div>'
          : '<div style="font-family:\'Syne\',sans-serif;font-size:11px;letter-spacing:2px;color:var(--or-a);margin-bottom:8px;">DECODE KOREAN LYRIC</div>'
            + '<div class="or-ko-word">' + esc(q.target.ko) + '</div>'
            + '<button class="kr-tts-btn" style="margin-top:10px;" onclick="window.gpKrSpeak(\'' + esc(spk) + '\', event)">\uD83D\uDD0A AUDIO</button>')
      + '</div>'
      + '<div style="display:flex;flex-direction:column;gap:10px;">' + optsHtml + '</div>';
  }

  window.gpLv2AnswerQuiz = function (optIdx) {
    if (quizBusy) return;
    quizBusy = true;
    var q = quizList[quizIdx];
    var picked = q.opts[optIdx];
    var right = picked && picked.ko === q.target.ko;

    for (var i = 0; i < q.opts.length; i++) {
      var b = document.getElementById('or-qopt-' + i);
      if (!b) continue;
      if (q.opts[i].ko === q.target.ko) b.classList.add('ok');
      else if (i === optIdx) b.classList.add('bad');
    }

    if (right) {
      quizScore++;
      quizCombo++;
      if (quizCombo > quizBestCombo) quizBestCombo = quizCombo;
      SFX.hit(quizCombo);
      writeProgress(readProgress(), 10 + quizCombo * 2);
    } else {
      quizCombo = 0;
      quizHP--;
      SFX.miss();
    }

    setTimeout(function () {
      quizIdx++;
      quizBusy = false;
      if (quizIdx >= quizList.length && quizHP > 0) SFX.clear();
      renderLv2Study();
    }, 820);
  };

  // --- MODE 5: GRAMMAR CODEX + INTERACTIVE FILL-IN-THE-BLANK DRILL ---
  function buildGrammarCodexHtml(gramList) {
    if (!gramList || gramList.length === 0) {
      return '<div class="or-gram-card"><p style="color:#c4b5fd;">No grammar entries here.</p></div>';
    }
    return gramList.map(function (g, gIdx) {
      var exHtml = (g.examples || []).map(function (ex) {
        return '<div class="or-ex-box" style="max-width:none;margin-top:10px;">'
          + '<div><div style="font-family:\'Noto Sans KR\',sans-serif;font-size:16px;font-weight:800;color:#fff;">' + esc(ex.ko) + '</div>'
          + '<div style="font-size:13px;color:#ddd6fe;margin-top:3px;">' + esc(ex.trans) + '</div></div>'
          + '<button class="kr-tts-btn" style="margin:0;flex-shrink:0;" onclick="window.gpKrSpeak(\'' + esc(ex.ko) + '\', event)">\uD83D\uDD0A</button>'
          + '</div>';
      }).join('');

      var drillHtml = '';
      if (g.drill) {
        var dOpts = g.drill.opts.map(function (o, oi) {
          return '<button id="or-gd-' + gIdx + '-' + oi + '" class="or-opt" style="padding:11px 14px;font-size:14px;" onclick="window.gpLv2CheckDrill(' + gIdx + ',' + oi + ',' + g.drill.ans + ',\'' + esc(g.drill.hint) + '\')">'
            + '<span class="or-opt-key">' + (oi + 1) + '</span><span style="font-family:\'Noto Sans KR\',sans-serif;">' + esc(o) + '</span></button>';
        }).join('');
        drillHtml = ''
          + '<div style="margin-top:18px;padding-top:16px;border-top:1px dashed rgba(255,255,255,0.18);">'
          + '  <div style="font-family:\'Syne\',sans-serif;font-size:10px;letter-spacing:1.5px;color:#fde047;margin-bottom:6px;">\u26A1 INTERACTIVE GRAMMAR CHECK</div>'
          + '  <div style="font-family:\'Noto Sans KR\',sans-serif;font-size:17px;font-weight:800;color:#fff;margin-bottom:10px;">' + esc(g.drill.q) + '</div>'
          + '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;">' + dOpts + '</div>'
          + '  <div id="or-gd-msg-' + gIdx + '" style="margin-top:10px;font-size:13px;font-weight:700;min-height:20px;"></div>'
          + '</div>';
      }

      return ''
        + '<div class="or-gram-card">'
        + '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">'
        + '    <span style="font-family:\'Syne\',sans-serif;font-size:10px;letter-spacing:1.5px;color:var(--or-a);">LEVEL 2 GRAMMAR #' + esc(g.num) + '</span>'
        + '    <span style="font-size:12px;color:#fde047;font-weight:700;">' + esc(g.pron) + '</span>'
        + '  </div>'
        + '  <div style="font-family:\'Noto Sans KR\',\'Noto Sans Bengali\',sans-serif;font-size:24px;font-weight:900;color:#fff;margin-top:6px;">' + esc(g.pattern) + '</div>'
        + '  <div style="font-size:15px;color:#f3e8ff;margin-top:8px;line-height:1.65;">' + esc(g.explain) + '</div>'
        +    exHtml
        +    drillHtml
        + '</div>';
    }).join('');
  }

  window.gpLv2CheckDrill = function (gIdx, picked, ans, hint) {
    var msg = document.getElementById('or-gd-msg-' + gIdx);
    for (var i = 0; i < 4; i++) {
      var b = document.getElementById('or-gd-' + gIdx + '-' + i);
      if (!b) continue;
      b.classList.remove('ok', 'bad');
      if (i === ans) b.classList.add('ok');
      else if (i === picked) b.classList.add('bad');
    }
    if (picked === ans) {
      SFX.hit(3);
      writeProgress(readProgress(), 15);
      if (msg) { msg.style.color = '#34d399'; msg.textContent = '\u2713 একদম সঠিক! +15 XP'; }
    } else {
      SFX.miss();
      if (msg) { msg.style.color = '#fbbf24'; msg.textContent = '\u26A0 হিন্ট: ' + hint; }
    }
  };

  window.gpLv2OpenAllGrammar = function () {
    SFX.click();
    pushLv2History('lv2-grammar');
    // Gather the 5 core Level 2 grammar rules in exact order 1 -> 5
    var orderIds = ['lv2_g1', 'lv2_g2', 'lv2_g3', 'lv2_g4', 'lv2_g5'];
    var allG = [];
    for (var oi = 0; oi < orderIds.length; oi++) {
      for (var si = 0; si < LV2_STAGES.length; si++) {
        var g = LV2_STAGES[si].grammar && LV2_STAGES[si].grammar[0];
        if (g && g.id === orderIds[oi]) allG.push(g);
      }
    }
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (navR) {
      navR.innerHTML = '<button class="kr-back-btn" onclick="window.gpLv2BackToHub()">&larr; Stage 02 Hub</button>';
    }
    if (!body) return;
    var prog = readProgress();
    var mood = resolveMood(Math.min(100, Math.round((getLv2DoneList(prog).length / 10) * 100)));
    body.innerHTML = ''
      + '<div class="or-root mood-' + mood + '">'
      + '  <canvas id="or-canvas"></canvas>'
      + '  <div class="or-grain"></div>'
      + '  <div class="or-wrap">'
      + '    <div class="or-study-shell">'
      + '      <div class="or-tele-bar"><div class="or-tele-left"><span class="or-live-dot"></span><span>LEVEL 2 // COMPLETE 5-GRAMMAR CODEX</span></div></div>'
      +        buildGrammarCodexHtml(allG)
      + '    </div>'
      + '  </div>'
      + '</div>';
    startCanvas(mood);
  };

  // --- CLEAR MISSION & AUTO-TRIGGER 100% PLATINUM CARD UNLOCK ---
  window.gpLv2ClearMission = function () {
    var prog = readProgress();
    prog.stages_done = prog.stages_done || {};
    prog.stages_done['2'] = prog.stages_done['2'] || [];
    var already = prog.stages_done['2'].indexOf(lv2StageIdx) !== -1;
    if (!already) {
      prog.stages_done['2'].push(lv2StageIdx);
      writeProgress(prog, 60);
      SFX.clear();
    } else {
      SFX.click();
    }

    if (prog.stages_done['2'].length >= 10 && (!prog.unlocked_cards || !prog.unlocked_cards['2'])) {
      window.gpLv2ClaimPlatinumCard();
    } else {
      renderLv2Hub();
    }
  };

  window.gpLv2ClaimPlatinumCard = function () {
    SFX.shatter();
    var shock = document.createElement('div');
    shock.className = 'or-shock';
    document.body.appendChild(shock);
    setTimeout(function () { shock.remove(); }, 950);

    var prog = readProgress();
    prog.unlocked_cards = prog.unlocked_cards || {};
    prog.unlocked_cards['2'] = {
      name: 'Olivia Rodrigo',
      image: LV2_PHOTOS[0].file,
      rarity: 'HEADLINER • PLATINUM TIER',
      unlockedAt: new Date().toISOString()
    };
    if ((prog.unlocked_level || 1) < 3) prog.unlocked_level = 3;
    writeProgress(prog, 250);

    setTimeout(function () {
      renderLv2Hub();
      window.gpLv2OpenCardSlab(false);
    }, 350);
  };

  // ===== 9. EXCLUSIVE 3D HOLOGRAPHIC COLLECTIBLE CARD VIEWER (7 PHOTOS) =====
  function ensureCardModal() {
    if (document.getElementById('or-card-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'or-card-modal';
    modal.onclick = function (e) { if (e.target === modal) window.gpLv2CloseCardSlab(); };
    document.body.appendChild(modal);
  }

  window.gpLv2OpenCardSlab = function (isPreview) {
    SFX.click();
    ensureCardModal();
    pushLv2History('lv2-card');
    cardBackShown = false;
    renderCardSlabModal(!!isPreview);
    var m = document.getElementById('or-card-modal');
    if (m) m.classList.add('open');
  };

  window.gpLv2CloseCardSlab = function () {
    SFX.click();
    var m = document.getElementById('or-card-modal');
    if (m) m.classList.remove('open');
  };

  window.gpLv2SelectArt = function (idx, isPreview) {
    SFX.click();
    cardVariantIdx = idx;
    cardBackShown = false;
    renderCardSlabModal(isPreview);
  };

  window.gpLv2FlipSlab = function () {
    SFX.flip();
    cardBackShown = !cardBackShown;
    var c = document.getElementById('or-holo-card');
    if (c) c.classList.toggle('is-flipped', cardBackShown);
  };

  function bindHoloTilt() {
    var card = document.getElementById('or-holo-card');
    if (!card) return;
    function update(clientX, clientY) {
      var rect = card.getBoundingClientRect();
      var px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      var py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      var ry = (px - 0.5) * 26;
      var rx = (0.5 - py) * 22;
      card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      card.style.setProperty('--mx', Math.round(px * 100) + '%');
      card.style.setProperty('--my', Math.round(py * 100) + '%');
    }
    card.onmousemove = function (e) { update(e.clientX, e.clientY); };
    card.ontouchmove = function (e) {
      if (e.touches && e.touches[0]) update(e.touches[0].clientX, e.touches[0].clientY);
    };
    card.onmouseleave = function () {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '50%');
    };
  }

  function renderCardSlabModal(isPreview) {
    var modal = document.getElementById('or-card-modal');
    if (!modal) return;
    var art = LV2_PHOTOS[cardVariantIdx] || LV2_PHOTOS[0];
    var prog = readProgress();
    var cardRecord = prog.unlocked_cards && prog.unlocked_cards['2'];
    var unlocked = !!cardRecord;
    var accentHex = art.theme === 'violet' ? '#818cf8' : (art.theme === 'crimson' ? '#f43f5e' : '#c084fc');
    var dateStr = (cardRecord && cardRecord.unlockedAt)
      ? new Date(cardRecord.unlockedAt).toLocaleDateString()
      : 'IN PROGRESS';

    var variantBtns = [0, 1, 2].map(function (vi) {
      var v = LV2_PHOTOS[vi];
      return '<button class="or-var-btn' + (cardVariantIdx === vi ? ' active' : '') + '" onclick="window.gpLv2SelectArt(' + vi + ',' + (isPreview ? 'true' : 'false') + ')">' + esc(v.tag) + '</button>';
    }).join('');

    var lookbookHtml = LV2_PHOTOS.map(function (p, i) {
      return '<div class="or-lb-thumb' + (cardVariantIdx === i ? ' active' : '') + '" title="' + esc(p.tag) + '" onclick="window.gpLv2SelectArt(' + i + ',' + (isPreview ? 'true' : 'false') + ')">'
        + '<img src="' + esc(p.file) + '" alt="' + esc(p.tag) + '" onerror="this.style.opacity=0.2;" />'
        + '</div>';
    }).join('');

    modal.innerHTML = ''
      + '<div class="or-slab-layout">'
      + '  <div class="or-holo-stage">'
      + '    <div id="or-holo-card" class="or-holo-card v-' + art.theme + (cardBackShown ? ' is-flipped' : '') + '" onclick="window.gpLv2FlipSlab()">'
      + '      <div class="or-slab-face">'
      + '        <div class="or-slab-inner">'
      + '          <img class="or-slab-photo" src="' + esc(art.file) + '" alt="Olivia Rodrigo" onerror="this.src=\'https://placehold.co/640x940/140826/c084fc?text=Upload+' + encodeURIComponent(art.file.replace('./', '')) + '\'" />'
      + '          <div class="or-foil-rainbow"></div>'
      + '          <div class="or-foil-glare"></div>'
      + '          <div class="or-card-top-plate">'
      + '            <span style="font-family:\'Syne\',sans-serif;font-size:9px;font-weight:800;letter-spacing:1.2px;color:#fff;">ISSUE #002 // 050</span>'
      + '            <span style="font-family:\'Syne\',sans-serif;font-size:9px;font-weight:800;color:' + accentHex + ';">PLATINUM HEADLINER</span>'
      + '          </div>'
      + '          <div class="or-card-emblem">' + svgGutsStar(accentHex, 46) + '</div>'
      + '          <div class="or-card-bot-plate">'
      + '            <div style="font-family:\'Syne\',sans-serif;font-size:9px;letter-spacing:1.4px;color:' + accentHex + ';font-weight:800;">' + esc(art.sub) + '</div>'
      + '            <div style="font-family:\'Syne\',sans-serif;font-size:21px;font-weight:800;color:#fff;letter-spacing:0.6px;margin-top:2px;">OLIVIA RODRIGO</div>'
      + '            <div class="or-card-stats">'
      + '              <div class="or-cstat"><b>' + art.stats[0] + '</b><span>VOCAL</span></div>'
      + '              <div class="or-cstat"><b>' + art.stats[1] + '</b><span>STAGE</span></div>'
      + '              <div class="or-cstat"><b>' + art.stats[2] + '</b><span>EDGE</span></div>'
      + '            </div>'
      + '          </div>'
      + '        </div>'
      + '      </div>'
      + '      <div class="or-slab-face or-slab-back">'
      + '        <div class="or-back-inner">'
      + '          <div>'
      + '            <div style="font-family:\'Syne\',sans-serif;font-size:10px;letter-spacing:2px;color:' + accentHex + ';">GOONPIGS ARCHIVE // AUTHENTICATED</div>'
      + '            <div style="margin:16px auto;width:84px;">' + svgGutsStar(accentHex, 84) + '</div>'
      + '            <div style="font-family:\'Syne\',sans-serif;font-size:19px;font-weight:800;color:#fff;">OLIVIA RODRIGO</div>'
      + '            <div style="font-size:12px;color:#c4b5fd;margin-top:4px;">STAGE 02 // GUTS WORLD TOUR EDITION</div>'
      + '          </div>'
      + '          <div style="background:rgba(9,5,18,0.82);border:1px solid rgba(255,255,255,0.14);border-radius:12px;padding:12px;text-align:left;font-size:12px;line-height:1.7;color:#ddd6fe;">'
      + '            <div><strong style="color:#fff;">CLASS:</strong> TOPIK 1급 — Level 02 Collectible</div>'
      + '            <div><strong style="color:#fff;">WORDS SEALED:</strong> 100 Daily, Number &amp; Time Words</div>'
      + '            <div><strong style="color:#fff;">GRAMMAR:</strong> 5 Core Level 2 Protocols</div>'
      + '            <div><strong style="color:#fff;">STATUS:</strong> ' + (unlocked ? ('<span style="color:#34d399;">UNLOCKED (' + dateStr + ')</span>') : '<span style="color:#fbbf24;">PREVIEW MODE (CLEAR 10/10 TO CLAIM)</span>') + '</div>'
      + '          </div>'
      + '          <div style="font-family:\'Syne\',sans-serif;font-size:9px;letter-spacing:1.4px;color:#a78bfa;">TAP CARD TO FLIP FRONT &bull; MOVE CURSOR FOR 3D FOIL</div>'
      + '        </div>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '  <div class="or-collector-panel">'
      + '    <div style="display:flex;justify-content:space-between;align-items:center;">'
      + '      <div>'
      + '        <div style="font-family:\'Syne\',sans-serif;font-size:10px;letter-spacing:2px;color:' + accentHex + ';">COLLECTIBLE CARD SLAB #002</div>'
      + '        <h2 style="font-family:\'Syne\',sans-serif;font-size:22px;color:#fff;margin-top:3px;">OLIVIA RODRIGO</h2>'
      + '      </div>'
      + '      <button class="or-mini-btn" onclick="window.gpLv2CloseCardSlab()">\u2715 CLOSE</button>'
      + '    </div>'
      + '    <p style="font-size:13px;color:#c4b5fd;line-height:1.5;">Move your mouse or finger across the card for live <strong style="color:#fff;">3D Holographic Foil</strong> refraction. Tap the card to flip and inspect the Collector Dossier.</p>'
      + '    <div>'
      + '      <div style="font-family:\'Syne\',sans-serif;font-size:10px;letter-spacing:1.4px;color:#ddd6fe;margin-bottom:8px;">SIGNATURE ERA VARIANTS</div>'
      + '      <div class="or-var-row">' + variantBtns + '</div>'
      + '    </div>'
      + '    <div>'
      + '      <div style="font-family:\'Syne\',sans-serif;font-size:10px;letter-spacing:1.4px;color:#ddd6fe;margin-bottom:8px;">FULL 7-PHOTO COLLECTOR GALLERY</div>'
      + '      <div class="or-lookbook">' + lookbookHtml + '</div>'
      + '    </div>'
      + '    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">'
      + '      <button class="or-cta-btn" style="flex:1;" onclick="window.gpLv2FlipSlab()">\uD83D\uDD04 Flip Card Front / Back</button>'
      + '      <button class="or-ghost-btn" style="flex:1;" onclick="window.gpLv2CloseCardSlab()">Back to Setlist</button>'
      + '    </div>'
      + '  </div>'
      + '</div>';

    bindHoloTilt();
  }

  // ===== 10. HOOK CLEANLY INTO korean.js & NATIVE BACK BUTTON =====
  var origClickNode = window.gpKrClickNode;
  window.gpKrClickNode = function (lvl) {
    if (lvl === 2) {
      var prog = readProgress();
      if ((prog.unlocked_level || 1) >= 2) {
        SFX.click();
        renderLv2Hub();
        return;
      }
    }
    if (typeof origClickNode === 'function') origClickNode(lvl);
  };

  var origInspectCard = window.gpKrInspectCard;
  window.gpKrInspectCard = function (lvl) {
    if (lvl === 2) {
      window.gpLv2OpenCardSlab(false);
      return;
    }
    if (typeof origInspectCard === 'function') origInspectCard(lvl);
  };

  var origSwitchView = window.gpKrSwitchView;
  window.gpKrSwitchView = function (view) {
    stopCanvas();
    if (typeof origSwitchView === 'function') origSwitchView(view);
  };

  var origCloseKorean = window.gpCloseKorean;
  window.gpCloseKorean = function () {
    stopCanvas();
    window.gpLv2CloseCardSlab();
    if (typeof origCloseKorean === 'function') origCloseKorean();
  };

  // Native Phone / Browser Back Button interception for Level 2 views
  window.addEventListener('popstate', function (e) {
    var modal = document.getElementById('or-card-modal');
    if (modal && modal.classList.contains('open')) {
      window.gpLv2CloseCardSlab();
      if (e && e.stopImmediatePropagation) e.stopImmediatePropagation();
      return;
    }
    var kr = document.getElementById('kr-shell');
    if (kr && kr.classList.contains('active')) {
      var krBody = document.getElementById('kr-body');
      if (krBody && krBody.querySelector('.or-study-shell')) {
        window.gpLv2BackToHub();
        if (e && e.stopImmediatePropagation) e.stopImmediatePropagation();
        return;
      }
      if (krBody && krBody.querySelector('.or-root')) {
        window.gpLv2ExitToMap();
        if (e && e.stopImmediatePropagation) e.stopImmediatePropagation();
        return;
      }
    }
  });
})();
