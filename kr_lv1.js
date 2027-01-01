// ============================================================================
//  GOONPIGS KOREAN QUEST — LEVEL 1: SECTOR 04 // FIRST STEPS (kr_lv1.js)
//  Theme: Vanessa Kirby (Marvel Cosmic Retro-Futurism / Psionic Force / Malice Noir)
//  Content: 102 Korean Vocab Words (10 Missions) + 8 Core Grammar Patterns + Drills
//  Features: AAA Game HUD Skin, 60fps Canvas Force-Field, Web Audio SFX,
//            5 Interactive Game Modes, 3D Mouse-Tilt Holographic Collectible Card
// ============================================================================
(function () {
  var LV1_STAGES = [
  {
    "code": "OP-01",
    "title": "First Contact: Greeting & Intro",
    "subtitle": "ইন্টারভিউয়ের শুরু ও নিজের পরিচয়",
    "vocab": [
      {
        "ko": "안녕하세요",
        "bn": "নমস্কার / হ্যালো",
        "en": "Hello",
        "rom": "annyeonghaseyo",
        "ex": "안녕하세요, 면접 보러 왔습니다.",
        "exTrans": "হ্যালো, আমি ইন্টারভিউ দিতে এসেছি। (Hello, I came for the interview.)"
      },
      {
        "ko": "면접",
        "bn": "ইন্টারভিউ",
        "en": "Interview",
        "rom": "myeonjeop",
        "ex": "오늘 오후에 면접이 있어요.",
        "exTrans": "আজ বিকেলে আমার ইন্টারভিউ আছে। (I have an interview this afternoon.)"
      },
      {
        "ko": "보러",
        "bn": "দেখতে / দিতে",
        "en": "To take / to see",
        "rom": "boreo",
        "ex": "면접 보러 여기 왔어요.",
        "exTrans": "ইন্টারভিউ দিতে এখানে এসেছি। (I came here to take the interview.)"
      },
      {
        "ko": "왔습니다",
        "bn": "এসেছি",
        "en": "Came / have come",
        "rom": "watseumnida",
        "ex": "시간 맞춰서 왔습니다.",
        "exTrans": "সময়মতো এসেছি। (I arrived on time.)"
      },
      {
        "ko": "저",
        "bn": "আমি",
        "en": "I (polite)",
        "rom": "jeo",
        "ex": "저는 한국에 살고 있어요.",
        "exTrans": "আমি কোরিয়ায় থাকি। (I live in Korea.)"
      },
      {
        "ko": "는",
        "bn": "বিষয় নির্দেশক চিহ্ন",
        "en": "Topic marker",
        "rom": "neun",
        "ex": "저는 대학생입니다.",
        "exTrans": "আমি একজন বিশ্ববিদ্যালয়ের ছাত্র। (I am a university student.)"
      },
      {
        "ko": "탈하",
        "bn": "তালহা",
        "en": "Talha",
        "rom": "Talha",
        "ex": "제 이름은 탈하입니다.",
        "exTrans": "আমার নাম তালহা। (My name is Talha.)"
      },
      {
        "ko": "입니다",
        "bn": "হই / হয়",
        "en": "Am / is (formal)",
        "rom": "imnida",
        "ex": "저는 탈하입니다.",
        "exTrans": "আমি তালহা। (I am Talha.)"
      },
      {
        "ko": "광진구",
        "bn": "গোয়াংজিন-গু",
        "en": "Gwangjin-gu",
        "rom": "Gwangjin-gu",
        "ex": "저는 광진구에 살아요.",
        "exTrans": "আমি গোয়াংজিন-গুতে থাকি। (I live in Gwangjin-gu.)"
      },
      {
        "ko": "에",
        "bn": "তে / এ",
        "en": "At / in",
        "rom": "e",
        "ex": "집에 있어요.",
        "exTrans": "বাসায় আছি। (I am at home.)"
      }
    ],
    "grammar": [
      {
        "id": "g8",
        "num": "৮",
        "pattern": "-ㅂ니다 / 습니다",
        "pron": "মনিদা / সুমনিদা",
        "explain": "সাধারণ ফরমাল বা মার্জিত বাক্যের শেষে বসে (করি, যাই, হই)। স্বরবর্ণ বা ㄹ শেষে থাকলে -ㅂ니다, ব্যঞ্জনবর্ণ (받침) থাকলে -습니다 বসে। ইন্টারভিউয়ে খুব ব্যবহার হয়।",
        "examples": [
          {
            "ko": "학생입니다.",
            "trans": "আমি ছাত্র। (I am a student.)"
          },
          {
            "ko": "면접 보러 왔습니다.",
            "trans": "ইন্টারভিউ দিতে এসেছি। (I came for the interview.)"
          },
          {
            "ko": "열심히 일합니다.",
            "trans": "মন দিয়ে কাজ করি। (I work hard.)"
          }
        ],
        "drill": {
          "q": "저는 학생_____. (আমি ছাত্র — ফরমাল রূপ)",
          "opts": [
            "입니다",
            "습니다",
            "고 싶어요",
            "주세요"
          ],
          "ans": 0,
          "hint": "이다 (হওয়া) এর ফরমাল রূপ হলো 입니다।"
        }
      }
    ]
  },
  {
    "code": "OP-02",
    "title": "Signal Lock: Schedule & Time",
    "subtitle": "বাসস্থান, বার ও সময়ের কথা বলা",
    "vocab": [
      {
        "ko": "살아요",
        "bn": "থাকি / বাস করি",
        "en": "Live",
        "rom": "sarayo",
        "ex": "광진구에 살아요.",
        "exTrans": "গোয়াংজিন-গুতে থাকি। (I live in Gwangjin-gu.)"
      },
      {
        "ko": "이름",
        "bn": "নাম",
        "en": "Name",
        "rom": "ireum",
        "ex": "이름이 뭐예요?",
        "exTrans": "আপনার নাম কী? (What is your name?)"
      },
      {
        "ko": "어디",
        "bn": "কোথায়",
        "en": "Where",
        "rom": "eodi",
        "ex": "어디에 살아요?",
        "exTrans": "কোথায় থাকেন? (Where do you live?)"
      },
      {
        "ko": "언제",
        "bn": "কখন / কবে",
        "en": "When",
        "rom": "eonje",
        "ex": "언제 시간이 괜찮아요?",
        "exTrans": "কখন আপনার সময় হবে? (When are you free?)"
      },
      {
        "ko": "요일",
        "bn": "বার / সপ্তাহের দিন",
        "en": "Day of the week",
        "rom": "yoil",
        "ex": "무슨 요일에 일할 수 있어요?",
        "exTrans": "কোন বারে কাজ করতে পারবেন? (Which days can you work?)"
      },
      {
        "ko": "시간",
        "bn": "সময়",
        "en": "Time",
        "rom": "sigan",
        "ex": "저는 시간이 많아요.",
        "exTrans": "আমার অনেক সময় আছে। (I have plenty of time.)"
      },
      {
        "ko": "언제든지",
        "bn": "যেকোনো সময়",
        "en": "Anytime",
        "rom": "eonjedeunji",
        "ex": "언제든지 연락 주세요.",
        "exTrans": "যেকোনো সময় যোগাযোগ করবেন। (Please contact me anytime.)"
      },
      {
        "ko": "다",
        "bn": "সব / সবকিছু",
        "en": "All / everything",
        "rom": "da",
        "ex": "평일에는 다 괜찮아요.",
        "exTrans": "সপ্তাহের দিনগুলোতে সবই ঠিক আছে। (Any weekday is fine.)"
      },
      {
        "ko": "괜찮아요",
        "bn": "সমস্যা নেই / ঠিক আছে",
        "en": "It's okay / fine",
        "rom": "gwaenchanayo",
        "ex": "주말에도 다 괜찮아요.",
        "exTrans": "উইকএন্ডেও কোনো সমস্যা নেই। (Weekends are totally fine too.)"
      },
      {
        "ko": "매일",
        "bn": "প্রতিদিন",
        "en": "Every day",
        "rom": "maeil",
        "ex": "매일 일할 수 있어요.",
        "exTrans": "প্রতিদিন কাজ করতে পারব। (I can work every day.)"
      }
    ],
    "grammar": [
      {
        "id": "g1",
        "num": "১",
        "pattern": "-(으)ㄹ 수 있습니다 / 있어요",
        "pron": "সু ইস্সুমনিদা / সু ইস্সয়ো",
        "explain": "কোনো কাজ করতে পারা বা সক্ষমতা (Can / be able to) বোঝায়। 받침 না থাকলে -ㄹ 수 있어요, 받침 থাকলে -을 수 있어요 বসে।",
        "examples": [
          {
            "ko": "할 수 있습니다.",
            "trans": "করতে পারব / পারি। (I can do it.)"
          },
          {
            "ko": "매일 일할 수 있어요.",
            "trans": "প্রতিদিন কাজ করতে পারি। (I can work every day.)"
          },
          {
            "ko": "내일부터 출근할 수 있습니다.",
            "trans": "আগামীকাল থেকে কাজে আসতে পারব। (I can start working from tomorrow.)"
          }
        ],
        "drill": {
          "q": "저는 매일 일_____. (আমি প্রতিদিন কাজ করতে পারি)",
          "opts": [
            "할 수 있어요",
            "할 수 없어요",
            "하고 싶어요",
            "해야 해요"
          ],
          "ans": 0,
          "hint": "সক্ষমতা বোঝাতে -(으)ㄹ 수 있어요 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-03",
    "title": "Kinetic Launch: Starting Work",
    "subtitle": "কাজের ক্ষমতা ও কবে থেকে শুরু করবে",
    "vocab": [
      {
        "ko": "일",
        "bn": "কাজ",
        "en": "Work / job",
        "rom": "il",
        "ex": "일이 재미있어요.",
        "exTrans": "কাজটা মজার। (The work is interesting.)"
      },
      {
        "ko": "일하다",
        "bn": "কাজ করা",
        "en": "To work",
        "rom": "ilhada",
        "ex": "식당에서 일하다가 왔어요.",
        "exTrans": "রেস্টুরেন্টে কাজ করে এসেছি। (I came from working at a restaurant.)"
      },
      {
        "ko": "일할",
        "bn": "কাজ করার",
        "en": "To work (modifier form)",
        "rom": "ilhal",
        "ex": "주말에 일할 수 있어요.",
        "exTrans": "সপ্তাহান্তে কাজ করতে পারব। (I can work on weekends.)"
      },
      {
        "ko": "할",
        "bn": "করার",
        "en": "To do (modifier form)",
        "rom": "hal",
        "ex": "할 일이 많아요.",
        "exTrans": "করার অনেক কাজ আছে। (There is a lot of work to do.)"
      },
      {
        "ko": "수",
        "bn": "উপায় / সক্ষমতা",
        "en": "Way / ability",
        "rom": "su",
        "ex": "잘 할 수 있어요.",
        "exTrans": "ভালোভাবে করতে পারব। (I can do it well.)"
      },
      {
        "ko": "있어요",
        "bn": "আছে",
        "en": "Have / exist",
        "rom": "isseoyo",
        "ex": "주방 경험이 있어요.",
        "exTrans": "কিচেনে কাজ করার অভিজ্ঞতা আছে। (I have kitchen experience.)"
      },
      {
        "ko": "할 수 있어요",
        "bn": "করতে পারি / পারব",
        "en": "Can do",
        "rom": "hal su isseoyo",
        "ex": "빨리 할 수 있어요.",
        "exTrans": "তাড়াতাড়ি করতে পারব। (I can do it quickly.)"
      },
      {
        "ko": "내일",
        "bn": "আগামীকাল",
        "en": "Tomorrow",
        "rom": "naeil",
        "ex": "내일 바로 출근할게요.",
        "exTrans": "আগামীকালই সাথে সাথে ডিউটিতে আসব। (I'll start working right away tomorrow.)"
      },
      {
        "ko": "부터",
        "bn": "থেকে",
        "en": "From / starting from",
        "rom": "buteo",
        "ex": "내일부터 시작해요.",
        "exTrans": "আগামীকাল থেকে শুরু করছি। (Starting from tomorrow.)"
      },
      {
        "ko": "언제부터",
        "bn": "কবে থেকে",
        "en": "Since when / from when",
        "rom": "eonjebuteo",
        "ex": "언제부터 일할 수 있어요?",
        "exTrans": "কবে থেকে কাজ করতে পারবেন? (When can you start working?)"
      }
    ],
    "grammar": [
      {
        "id": "g2",
        "num": "২",
        "pattern": "-(으)ㄹ 수 없습니다 / 없어요",
        "pron": "সু অপ্‌সুমনিদা / সু অপ্‌সয়ো",
        "explain": "কোনো কাজ করতে না পারা বা অক্ষমতা (Cannot / unable to) বোঝায়।",
        "examples": [
          {
            "ko": "할 수 없습니다.",
            "trans": "করতে পারব না। (I cannot do it.)"
          },
          {
            "ko": "월요일에는 일할 수 없어요.",
            "trans": "সোমবার কাজ করতে পারব না। (I cannot work on Mondays.)"
          },
          {
            "ko": "오늘은 갈 수 없습니다.",
            "trans": "আজ যেতে পারব না। (I cannot go today.)"
          }
        ],
        "drill": {
          "q": "수업이 있어서 월요일에는 일_____. (ক্লাস থাকায় সোমবার কাজ করতে পারব না)",
          "opts": [
            "할 수 없어요",
            "할 수 있어요",
            "할 거예요",
            "해 주세요"
          ],
          "ans": 0,
          "hint": "না পারা বোঝাতে -(으)ㄹ 수 없어요 ব্যবহার হয়।"
        }
      }
    ]
  },
  {
    "code": "OP-04",
    "title": "Orbital Commitment: Duration & Goals",
    "subtitle": "ডিউটি শুরু, সময়কাল ও ইচ্ছা প্রকাশ",
    "vocab": [
      {
        "ko": "출근",
        "bn": "কাজে আসা / ডিউটি শুরু",
        "en": "Going to work",
        "rom": "chulgeun",
        "ex": "내일부터 바로 출근 가능해요.",
        "exTrans": "আগামীকাল থেকেই সরাসরি ডিউটি শুরু করতে পারব। (I can start shifts right away tomorrow.)"
      },
      {
        "ko": "시작",
        "bn": "শুরু",
        "en": "Start / beginning",
        "rom": "sijak",
        "ex": "언제 시작할 수 있어요?",
        "exTrans": "কখন শুরু করতে পারবেন? (When can you start?)"
      },
      {
        "ko": "바로",
        "bn": "সাথে সাথে / এখনই",
        "en": "Right away / immediately",
        "rom": "baro",
        "ex": "바로 시작할 수 있습니다.",
        "exTrans": "এখনই শুরু করতে পারব। (I can start immediately.)"
      },
      {
        "ko": "얼마나",
        "bn": "কত / কতক্ষণ",
        "en": "How much / how long",
        "rom": "eolmana",
        "ex": "얼마나 오래 일할 거예요?",
        "exTrans": "কত দিন ধরে কাজ করবেন? (How long will you work?)"
      },
      {
        "ko": "오래",
        "bn": "অনেক দিন / দীর্ঘদিন",
        "en": "For a long time",
        "rom": "orae",
        "ex": "오래 일하고 싶어요.",
        "exTrans": "অনেক দিন কাজ করতে চাই। (I want to work for a long time.)"
      },
      {
        "ko": "몇",
        "bn": "কত / কয়",
        "en": "How many",
        "rom": "myeot",
        "ex": "몇 시간 일해요?",
        "exTrans": "কত ঘণ্টা কাজ করেন? (How many hours do you work?)"
      },
      {
        "ko": "개월",
        "bn": "মাস",
        "en": "Months (counter)",
        "rom": "gaewol",
        "ex": "육 개월 이상 일할 거예요.",
        "exTrans": "৬ মাসের বেশি কাজ করব। (I will work for more than 6 months.)"
      },
      {
        "ko": "몇 개월",
        "bn": "কত মাস",
        "en": "How many months",
        "rom": "myeot gaewol",
        "ex": "몇 개월 일하고 싶어요?",
        "exTrans": "কত মাস কাজ করতে চান? (How many months do you want to work?)"
      },
      {
        "ko": "일하고",
        "bn": "কাজ করে / কাজ করতে",
        "en": "Working / to work",
        "rom": "ilhago",
        "ex": "여기서 오래 일하고 싶습니다.",
        "exTrans": "এখানে অনেক দিন কাজ করতে চাই। (I want to work here for a long time.)"
      },
      {
        "ko": "고 싶어요",
        "bn": "করতে চাই",
        "en": "Want to",
        "rom": "go sipeoyo",
        "ex": "한국어를 잘하고 싶어요.",
        "exTrans": "কোরিয়ান ভালো বলতে চাই। (I want to be good at Korean.)"
      }
    ],
    "grammar": [
      {
        "id": "g3",
        "num": "৩",
        "pattern": "-고 싶습니다 / 싶어요",
        "pron": "গো সিপ্‌সুমনিদা / গো সিপয়ো",
        "explain": "কোনো কিছু করতে চাওয়া বা নিজের ইচ্ছা (Want to) বোঝায়। ক্রিয়ার মূল অংশের (verb stem) সাথে সরাসরি বসে।",
        "examples": [
          {
            "ko": "일하고 싶습니다.",
            "trans": "কাজ করতে চাই। (I want to work.)"
          },
          {
            "ko": "오래 일하고 싶어요.",
            "trans": "দীর্ঘদিন কাজ করতে চাই। (I want to work for a long time.)"
          },
          {
            "ko": "한국어를 배우고 싶어요.",
            "trans": "কোরিয়ান শিখতে চাই। (I want to learn Korean.)"
          }
        ],
        "drill": {
          "q": "여기서 오래 일_____. (এখানে অনেক দিন কাজ করতে চাই)",
          "opts": [
            "하고 싶습니다",
            "할 수 없습니다",
            "해야 합니다",
            "해 주세요"
          ],
          "ans": 0,
          "hint": "নিজের ইচ্ছা বোঝাতে -고 싶습니다 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-05",
    "title": "Force Field Surge: Experience & Grit",
    "subtitle": "অভিজ্ঞতা ও রান্নাঘরের কাজের চাপ",
    "vocab": [
      {
        "ko": "싶어요",
        "bn": "চাই",
        "en": "Want",
        "rom": "sipeoyo",
        "ex": "열심히 일하고 싶어요.",
        "exTrans": "মন দিয়ে কাজ করতে চাই। (I want to work hard.)"
      },
      {
        "ko": "네",
        "bn": "হ্যাঁ",
        "en": "Yes",
        "rom": "ne",
        "ex": "네, 알겠습니다!",
        "exTrans": "হ্যাঁ, বুঝতে পেরেছি! (Yes, understood!)"
      },
      {
        "ko": "경험",
        "bn": "অভিজ্ঞতা",
        "en": "Experience",
        "rom": "gyeongheom",
        "ex": "주방 경험이 있어요.",
        "exTrans": "কিচেনে কাজের অভিজ্ঞতা আছে। (I have kitchen experience.)"
      },
      {
        "ko": "경력",
        "bn": "পূর্ব কাজের অভিজ্ঞতা / ক্যারিয়ার",
        "en": "Work history / career",
        "rom": "gyeongnyeok",
        "ex": "관련 경력이 있습니다.",
        "exTrans": "সংশ্লিষ্ট কাজের অভিজ্ঞতা আছে। (I have relevant work experience.)"
      },
      {
        "ko": "처음",
        "bn": "প্রথমবার",
        "en": "First time",
        "rom": "cheoeum",
        "ex": "한국에서 일하는 건 처음이에요.",
        "exTrans": "কোরিয়ায় কাজ করা আমার প্রথমবার। (It's my first time working in Korea.)"
      },
      {
        "ko": "우리나라",
        "bn": "নিজের দেশ / আমাদের দেশ",
        "en": "My country / our country",
        "rom": "urinara",
        "ex": "우리나라에서 주방 일을 했어요.",
        "exTrans": "নিজের দেশে কিচেনের কাজ করেছি। (I did kitchen work in my country.)"
      },
      {
        "ko": "에서",
        "bn": "তে / থেকে",
        "en": "At / in (action location)",
        "rom": "eseo",
        "ex": "주방에서 일해요.",
        "exTrans": "রান্নাঘরে কাজ করি। (I work in the kitchen.)"
      },
      {
        "ko": "주방",
        "bn": "রান্নাঘর / কিচেন",
        "en": "Kitchen",
        "rom": "jubang",
        "ex": "주방 일이 익숙해요.",
        "exTrans": "কিচেনের কাজে আমার অভ্যাস আছে। (I'm used to kitchen work.)"
      },
      {
        "ko": "했어요",
        "bn": "করেছি",
        "en": "Did",
        "rom": "haesseoyo",
        "ex": "설거지를 다 했어요.",
        "exTrans": "থালাবাসন সব ধুয়ে ফেলেছি। (I finished washing the dishes.)"
      },
      {
        "ko": "힘들다",
        "bn": "কষ্টের / কঠিন হওয়া",
        "en": "To be hard / tiring",
        "rom": "himdeulda",
        "ex": "일이 좀 힘들지만 괜찮아요.",
        "exTrans": "কাজটা একটু কষ্টের কিন্তু সমস্যা নেই। (The work is tough, but it's okay.)"
      }
    ],
    "grammar": [
      {
        "id": "g4",
        "num": "৪",
        "pattern": "-아/어야 합니다 / 해요",
        "pron": "আ/অইয়া হামনিদা / হেয়ো",
        "explain": "কোনো কাজ অবশ্যই করতে হবে বা বাধ্যবাধকতা (Must / have to) বোঝায়।",
        "examples": [
          {
            "ko": "해야 합니다.",
            "trans": "করতে হবে। (I must do it.)"
          },
          {
            "ko": "보건증을 만들어야 해요.",
            "trans": "হেলথ সার্টিফিকেট বানাতে হবে। (I have to get a health certificate.)"
          },
          {
            "ko": "빨리 치워야 합니다.",
            "trans": "তাড়াতাড়ি পরিষ্কার করতে হবে। (I must clean up quickly.)"
          }
        ],
        "drill": {
          "q": "일하기 전에 보건증을 _____. (কাজ করার আগে হেলথ সার্টিফিকেট বানাতে হবে)",
          "opts": [
            "만들어야 해요",
            "만들 수 없어요",
            "만들고 싶어요",
            "만듭니다"
          ],
          "ans": 0,
          "hint": "অবশ্যই করতে হবে বোঝাতে -아/어야 해요 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-06",
    "title": "Emerald Refraction: Speed & Fluency",
    "subtitle": "ব্যস্ততা, দ্রুততা ও কোরিয়ান বোঝার দক্ষতা",
    "vocab": [
      {
        "ko": "바쁘다",
        "bn": "ব্যস্ত হওয়া",
        "en": "To be busy",
        "rom": "bappeuda",
        "ex": "주말에는 가게가 아주 바빠요.",
        "exTrans": "উইকএন্ডে দোকান খুব ব্যস্ত থাকে। (The shop is very busy on weekends.)"
      },
      {
        "ko": "익숙해요",
        "bn": "অভ্যাস আছে / অভ্যস্ত",
        "en": "Be used to / familiar with",
        "rom": "iksukaeyo",
        "ex": "바쁜 일에 익숙해요.",
        "exTrans": "ব্যস্ত কাজে আমার অভ্যাস আছে। (I am used to busy work.)"
      },
      {
        "ko": "빨리",
        "bn": "তাড়াতাড়ি / দ্রুত",
        "en": "Quickly / fast",
        "rom": "ppalli",
        "ex": "빨리 배울 수 있어요.",
        "exTrans": "তাড়াতাড়ি শিখতে পারব। (I can learn quickly.)"
      },
      {
        "ko": "열심히",
        "bn": "মন দিয়ে / কঠোর পরিশ্রম করে",
        "en": "Hard / diligently",
        "rom": "yeolsimhi",
        "ex": "열심히 하겠습니다!",
        "exTrans": "মন দিয়ে কাজ করব! (I will work hard!)"
      },
      {
        "ko": "한국어",
        "bn": "কোরিয়ান ভাষা",
        "en": "Korean language",
        "rom": "hangugeo",
        "ex": "한국어를 매일 공부해요.",
        "exTrans": "প্রতিদিন কোরিয়ান ভাষা পড়ি। (I study Korean every day.)"
      },
      {
        "ko": "기본",
        "bn": "বেসিক / মৌলিক",
        "en": "Basic",
        "rom": "gibon",
        "ex": "기본 한국어는 할 수 있어요.",
        "exTrans": "বেসিক কোরিয়ান বলতে পারি। (I can speak basic Korean.)"
      },
      {
        "ko": "말",
        "bn": "কথা",
        "en": "Words / speech",
        "rom": "mal",
        "ex": "천천히 말하면 이해해요.",
        "exTrans": "ধীরে বললে বুঝতে পারি। (If you speak slowly, I understand.)"
      },
      {
        "ko": "은",
        "bn": "বিষয় নির্দেশক চিহ্ন",
        "en": "Topic marker",
        "rom": "eun",
        "ex": "기본 말은 다 알아요.",
        "exTrans": "বেসিক কথা সবই জানি। (I know all the basic words.)"
      },
      {
        "ko": "말은",
        "bn": "কথাটা / কথা",
        "en": "Speech / words (topic)",
        "rom": "mareun",
        "ex": "기본적인 말은 이해해요.",
        "exTrans": "মৌলিক কথাগুলো বুঝতে পারি। (I understand basic speech.)"
      },
      {
        "ko": "이해해요",
        "bn": "বুঝতে পারি",
        "en": "Understand",
        "rom": "ihaehaeyo",
        "ex": "무슨 말인지 이해해요.",
        "exTrans": "কী বলছেন তা বুঝতে পারছি। (I understand what you mean.)"
      }
    ],
    "grammar": [
      {
        "id": "g5",
        "num": "৫",
        "pattern": "-겠습니다",
        "pron": "গেস্সুমনিদা",
        "explain": "নিজে কোনো কাজ করার দৃঢ় ইচ্ছা, প্রতিজ্ঞা বা সংকল্প বোঝায়। কোরিয়ায় চাকরির ইন্টারভিউয়ে এটি সবচেয়ে পাওয়ারফুল এক্সপ্রেশন!",
        "examples": [
          {
            "ko": "열심히 하겠습니다.",
            "trans": "মন দিয়ে কাজ করব। (I will work diligently.)"
          },
          {
            "ko": "연락 기다리겠습니다.",
            "trans": "যোগাযোগের অপেক্ষা করব। (I will wait for your call.)"
          },
          {
            "ko": "빨리 배우겠습니다.",
            "trans": "তাড়াতাড়ি শিখে নেব। (I will learn quickly.)"
          }
        ],
        "drill": {
          "q": "사장님, 정말 열심히 _____! (বস, সত্যিই মন দিয়ে কাজ করব!)",
          "opts": [
            "하겠습니다",
            "했습니다",
            "할 수 없어요",
            "주세요"
          ],
          "ans": 0,
          "hint": "দৃঢ় সংকল্প বোঝাতে -겠습니다 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-07",
    "title": "Baxter Clearance: Docs & Politeness",
    "subtitle": "ডকুমেন্টস ও ভদ্রভাবে কথা বলা",
    "vocab": [
      {
        "ko": "하는 데",
        "bn": "করার ক্ষেত্রে",
        "en": "In doing",
        "rom": "haneun de",
        "ex": "일하는 데 문제 없어요.",
        "exTrans": "কাজ করার ক্ষেত্রে কোনো সমস্যা নেই। (No problem in working.)"
      },
      {
        "ko": "문제",
        "bn": "সমস্যা",
        "en": "Problem",
        "rom": "munje",
        "ex": "전혀 문제 없어요.",
        "exTrans": "একদমই কোনো সমস্যা নেই। (No problem at all.)"
      },
      {
        "ko": "없어요",
        "bn": "নেই",
        "en": "Do not have / not exist",
        "rom": "eopseoyo",
        "ex": "질문 없어요.",
        "exTrans": "কোনো প্রশ্ন নেই। (I have no questions.)"
      },
      {
        "ko": "보건증",
        "bn": "হেলথ সার্টিফিকেট",
        "en": "Health certificate",
        "rom": "bogeonjeung",
        "ex": "보건증을 바로 만들게요.",
        "exTrans": "হেলথ সার্টিফিকেট সাথে সাথেই বানিয়ে ফেলব। (I'll get the health certificate right away.)"
      },
      {
        "ko": "계좌",
        "bn": "ব্যাংক অ্যাকাউন্ট",
        "en": "Bank account",
        "rom": "gyejwa",
        "ex": "한국 은행 계좌가 있어요.",
        "exTrans": "কোরিয়ান ব্যাংক অ্যাকাউন্ট আছে। (I have a Korean bank account.)"
      },
      {
        "ko": "통장",
        "bn": "ব্যাংক পাসবুক / অ্যাকাউন্ট",
        "en": "Bankbook",
        "rom": "tongjang",
        "ex": "통장 사본을 가져왔어요.",
        "exTrans": "ব্যাংকবুকের কপি নিয়ে এসেছি। (I brought a copy of my bankbook.)"
      },
      {
        "ko": "만들게요",
        "bn": "বানিয়ে ফেলব",
        "en": "Will make",
        "rom": "mandeulgeyo",
        "ex": "이번 주에 통장을 만들게요.",
        "exTrans": "এই সপ্তাহেই ব্যাংক অ্যাকাউন্ট বানিয়ে ফেলব। (I'll open a bank account this week.)"
      },
      {
        "ko": "죄송한데",
        "bn": "দুঃখিত, কিন্তু",
        "en": "I'm sorry, but",
        "rom": "joesonghande",
        "ex": "죄송한데 다시 말씀해 주세요.",
        "exTrans": "দুঃখিত, কিন্তু দয়া করে আরেকবার বলবেন? (I'm sorry, could you say that again?)"
      },
      {
        "ko": "천천히",
        "bn": "আস্তে আস্তে / ধীরে",
        "en": "Slowly",
        "rom": "cheoncheonhi",
        "ex": "천천히 말씀해 주세요.",
        "exTrans": "দয়া করে একটু ধীরে বলুন। (Please speak slowly.)"
      },
      {
        "ko": "다시",
        "bn": "আবার",
        "en": "Again",
        "rom": "dasi",
        "ex": "다시 한 번 보여 주세요.",
        "exTrans": "দয়া করে আরেকবার দেখান। (Please show me one more time.)"
      }
    ],
    "grammar": [
      {
        "id": "g6",
        "num": "৬",
        "pattern": "-(으)ㄹ 것입니다 / 거예요",
        "pron": "গসিমনিদা / গয়েয়ো",
        "explain": "ভবিষ্যতে কোনো কাজ করব বা পরিকল্পনা (Will / going to) বোঝায়।",
        "examples": [
          {
            "ko": "갈 것입니다.",
            "trans": "যাব। (I will go.)"
          },
          {
            "ko": "내일 보건증을 만들 거예요.",
            "trans": "আগামীকাল হেলথ সার্টিফিকেট বানাব। (I will get a health certificate tomorrow.)"
          },
          {
            "ko": "오래 일할 거예요.",
            "trans": "অনেক দিন কাজ করব। (I will work for a long time.)"
          }
        ],
        "drill": {
          "q": "내일 은행에 _____. (আগামীকাল ব্যাংকে যাব)",
          "opts": [
            "갈 거예요",
            "갔어요",
            "가고 싶어요",
            "가 주세요"
          ],
          "ans": 0,
          "hint": "ভবিষ্যৎ পরিকল্পনা বোঝাতে -(으)ㄹ 거예요 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-08",
    "title": "Malice Eclipse: Action Protocol",
    "subtitle": "ইন্টারভিউ শেষ করা ও কাজের প্রয়োজনীয় ক্রিয়া",
    "vocab": [
      {
        "ko": "말씀해 주세요",
        "bn": "দয়া করে বলুন",
        "en": "Please say / speak",
        "rom": "malsseumhae juseyo",
        "ex": "천천히 다시 말씀해 주세요.",
        "exTrans": "দয়া করে ধীরে আবার বলুন। (Please say it slowly again.)"
      },
      {
        "ko": "감사합니다",
        "bn": "ধন্যবাদ",
        "en": "Thank you",
        "rom": "gamsahamnida",
        "ex": "시간 내주셔서 감사합니다.",
        "exTrans": "সময় দেওয়ার জন্য ধন্যবাদ। (Thank you for your time.)"
      },
      {
        "ko": "연락",
        "bn": "যোগাযোগ / কল বা মেসেজ",
        "en": "Contact",
        "rom": "yeollak",
        "ex": "연락 기다리겠습니다.",
        "exTrans": "আপনার যোগাযোগের অপেক্ষা করব। (I will wait for your call/message.)"
      },
      {
        "ko": "기다리겠습니다",
        "bn": "অপেক্ষা করব",
        "en": "Will wait",
        "rom": "gidarigetseumnida",
        "ex": "좋은 연락 기다리겠습니다.",
        "exTrans": "ভালো খবরের অপেক্ষায় থাকব। (I will wait for good news.)"
      },
      {
        "ko": "주다",
        "bn": "দেওয়া",
        "en": "To give",
        "rom": "juda",
        "ex": "손님에게 물을 주다.",
        "exTrans": "কাস্টমারকে পানি দেওয়া। (To give water to a customer.)"
      },
      {
        "ko": "치우다",
        "bn": "গোছানো / পরিষ্কার করা",
        "en": "To clear / clean up",
        "rom": "chiuda",
        "ex": "빈 테이블을 빨리 치우세요.",
        "exTrans": "খালি টেবিলটা তাড়াতাড়ি পরিষ্কার করুন। (Please clear the empty table quickly.)"
      },
      {
        "ko": "닦다",
        "bn": "মোছা",
        "en": "To wipe",
        "rom": "dakda",
        "ex": "행주로 테이블을 닦아요.",
        "exTrans": "কাপড় দিয়ে টেবিল মুছি। (I wipe the table with a rag.)"
      },
      {
        "ko": "가져오다",
        "bn": "নিয়ে আসা",
        "en": "To bring",
        "rom": "gajeooda",
        "ex": "새 접시를 가져오세요.",
        "exTrans": "নতুন প্লেট নিয়ে আসুন। (Please bring a new plate.)"
      },
      {
        "ko": "가져다주다",
        "bn": "দিয়ে আসা",
        "en": "To take and give",
        "rom": "gajeodajuda",
        "ex": "저기 테이블에 물 좀 가져다주세요.",
        "exTrans": "ওই টেবিলে একটু পানি দিয়ে আসুন। (Please bring water over to that table.)"
      },
      {
        "ko": "버리다",
        "bn": "ফেলে দেওয়া",
        "en": "To throw away",
        "rom": "beorida",
        "ex": "쓰레기를 밖에 버려 주세요.",
        "exTrans": "ময়লাটা বাইরে ফেলে দিন। (Please throw the trash outside.)"
      }
    ],
    "grammar": [
      {
        "id": "g7",
        "num": "৭",
        "pattern": "-아/어 주세요",
        "pron": "আ/অ জুসেয়ো",
        "explain": "কাউকে ভদ্রভাবে কোনো কাজ করে দিতে বলা (অনুরোধ বা আদেশ — Please do... for me)।",
        "examples": [
          {
            "ko": "알려 주세요.",
            "trans": "জানিয়ে দিন। (Please let me know.)"
          },
          {
            "ko": "천천히 말씀해 주세요.",
            "trans": "দয়া করে ধীরে বলুন। (Please speak slowly.)"
          },
          {
            "ko": "물 좀 가져다주세요.",
            "trans": "একটু পানি দিয়ে আসুন। (Please bring some water over.)"
          }
        ],
        "drill": {
          "q": "잘 못 들었어요. 다시 말씀_____. (ঠিক শুনতে পাইনি। দয়া করে আবার বলুন)",
          "opts": [
            "해 주세요",
            "하겠습니다",
            "할 수 없어요",
            "해야 합니다"
          ],
          "ans": 0,
          "hint": "অনুরোধ বোঝাতে -아/어 주세요 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-09",
    "title": "Crimson Core: Kitchen Ops & Pointers",
    "subtitle": "কিচেনের কাজ ও দিক-নির্দেশক শব্দ (১১টি শব্দ)",
    "vocab": [
      {
        "ko": "설거지하다",
        "bn": "থালাবাসন ধোয়া",
        "en": "To wash dishes",
        "rom": "seolgeojihada",
        "ex": "주방에서 설거지하다가 나왔어요.",
        "exTrans": "কিচেনে থালাবাসন ধুয়ে বের হলাম। (I just came out from washing dishes in the kitchen.)"
      },
      {
        "ko": "넣다",
        "bn": "ভেতরে রাখা / দেওয়া",
        "en": "To put in",
        "rom": "neota",
        "ex": "냉장고 안에 넣어 주세요.",
        "exTrans": "ফ্রিজের ভেতরে রেখে দিন। (Please put it inside the fridge.)"
      },
      {
        "ko": "꺼내다",
        "bn": "বের করা",
        "en": "To take out",
        "rom": "kkeonaeda",
        "ex": "그릇을 꺼내 주세요.",
        "exTrans": "বাটিটা বের করে দিন। (Please take out the bowl.)"
      },
      {
        "ko": "자르다",
        "bn": "কাটা",
        "en": "To cut",
        "rom": "jareuda",
        "ex": "야채를 작게 자르세요.",
        "exTrans": "সবজিগুলো ছোট করে কাটুন। (Cut the vegetables small.)"
      },
      {
        "ko": "채우다",
        "bn": "ভরে দেওয়া",
        "en": "To fill up / refill",
        "rom": "chaeuda",
        "ex": "물병을 가득 채워 주세요.",
        "exTrans": "পানির বোতলটা পুরো ভরে দিন। (Please refill the water bottle full.)"
      },
      {
        "ko": "이거",
        "bn": "এইটা",
        "en": "This",
        "rom": "igeo",
        "ex": "이거 어디에 놓을까요?",
        "exTrans": "এইটা কোথায় রাখব? (Where should I put this?)"
      },
      {
        "ko": "그거",
        "bn": "ওটা",
        "en": "That",
        "rom": "geugeo",
        "ex": "그거 저한테 주세요.",
        "exTrans": "ওটা আমাকে দিন। (Give that to me.)"
      },
      {
        "ko": "저거",
        "bn": "ওইটা",
        "en": "That over there",
        "rom": "jeogeo",
        "ex": "저거 좀 가져와 주세요.",
        "exTrans": "ওইটা একটু নিয়ে আসুন। (Please bring that thing over there.)"
      },
      {
        "ko": "여기",
        "bn": "এখানে",
        "en": "Here",
        "rom": "yeogi",
        "ex": "여기 앉으세요.",
        "exTrans": "এখানে বসুন। (Please sit here.)"
      },
      {
        "ko": "저기",
        "bn": "ওইখানে",
        "en": "Over there",
        "rom": "jeogi",
        "ex": "저기 테이블 좀 닦아 주세요.",
        "exTrans": "ওইখানের টেবিলটা একটু মুছে দিন। (Please wipe the table over there.)"
      },
      {
        "ko": "안",
        "bn": "ভেতরে",
        "en": "Inside",
        "rom": "an",
        "ex": "주방 안에 있어요.",
        "exTrans": "রান্নাঘরের ভেতরে আছে। (It is inside the kitchen.)"
      }
    ],
    "grammar": [
      {
        "id": "g_recap1",
        "num": "★",
        "pattern": "이거 / 그거 / 저거 + 여기 / 저기",
        "pron": "ইগ / গুগ / জগ + ইয়গি / জগি",
        "explain": "কাজের সময় বস যখন আঙুল দিয়ে দেখিয়ে কিছু আনতে বা রাখতে বলে: 이거 (আমার কাছেরটা), 그거 (তোমার কাছেরটা), 저거 (দূরেরটা)।",
        "examples": [
          {
            "ko": "이거 안에 넣어 주세요.",
            "trans": "এইটা ভেতরে রেখে দিন। (Please put this inside.)"
          },
          {
            "ko": "저기에서 그릇을 꺼내 주세요.",
            "trans": "ওইখান থেকে বাটি বের করে দিন। (Please take out the bowl from over there.)"
          }
        ],
        "drill": {
          "q": "_____ 테이블을 행주로 닦아 주세요. (ওইখানের টেবিলটা কাপড় দিয়ে মুছে দিন)",
          "opts": [
            "저기",
            "이거",
            "무슨",
            "언제"
          ],
          "ans": 0,
          "hint": "ওইখানে বোঝাতে 저기 বসে।"
        }
      }
    ]
  },
  {
    "code": "OP-10",
    "title": "FINAL BREACH: Spatial & Kitchen Gear",
    "subtitle": "ফাইনাল মিশন — ফোর্স-ফিল্ড ভেঙে কার্ড আনলক! (১১টি শব্দ)",
    "vocab": [
      {
        "ko": "밖",
        "bn": "বাইরে",
        "en": "Outside",
        "rom": "bak",
        "ex": "밖에 손님이 기다려요.",
        "exTrans": "বাইরে কাস্টমার অপেক্ষা করছে। (A customer is waiting outside.)"
      },
      {
        "ko": "위",
        "bn": "উপরে",
        "en": "Up / on top",
        "rom": "wi",
        "ex": "테이블 위에 올려 두세요.",
        "exTrans": "টেবিলের উপরে রেখে দিন। (Put it on top of the table.)"
      },
      {
        "ko": "밑",
        "bn": "নিচে",
        "en": "Under / below",
        "rom": "mit",
        "ex": "싱크대 밑에 행주가 있어요.",
        "exTrans": "সিঙ্কের নিচে টেবিল মোছার কাপড় আছে। (The rag is under the sink.)"
      },
      {
        "ko": "쪽",
        "bn": "দিকে",
        "en": "Side / direction",
        "rom": "jjok",
        "ex": "이쪽으로 오세요.",
        "exTrans": "এই দিকে আসুন। (Come this way.)"
      },
      {
        "ko": "그릇",
        "bn": "বাটি",
        "en": "Bowl",
        "rom": "geureut",
        "ex": "뜨거운 그릇 조심하세요.",
        "exTrans": "গরম বাটি সাবধানে ধরুন। (Be careful with the hot bowl.)"
      },
      {
        "ko": "접시",
        "bn": "প্লেট",
        "en": "Plate",
        "rom": "jeopsi",
        "ex": "접시를 깨끗하게 닦았어요.",
        "exTrans": "প্লেটটা পরিষ্কার করে মুছেছি। (I wiped the plate clean.)"
      },
      {
        "ko": "물",
        "bn": "পানি",
        "en": "Water",
        "rom": "mul",
        "ex": "물 좀 채워 주세요.",
        "exTrans": "একটু পানি ভরে দিন। (Please refill the water.)"
      },
      {
        "ko": "컵",
        "bn": "কাপ",
        "en": "Cup",
        "rom": "keop",
        "ex": "물컵을 가져다주세요.",
        "exTrans": "পানির কাপটা দিয়ে আসুন। (Please bring the water cup.)"
      },
      {
        "ko": "숟가락",
        "bn": "চামচ",
        "en": "Spoon",
        "rom": "sutgarak",
        "ex": "숟가락 하나 더 주세요.",
        "exTrans": "আরেকটা চামচ দিন। (Please give me one more spoon.)"
      },
      {
        "ko": "젓가락",
        "bn": "চপস্টিক",
        "en": "Chopsticks",
        "rom": "jeotgarak",
        "ex": "숟가락과 젓가락을 놓으세요.",
        "exTrans": "চামচ আর চপস্টিক রাখুন। (Set down the spoon and chopsticks.)"
      },
      {
        "ko": "행주",
        "bn": "টেবিল মোছার কাপড়",
        "en": "Table cloth / rag",
        "rom": "haengju",
        "ex": "행주로 위를 닦아 주세요.",
        "exTrans": "কাপড় দিয়ে উপরটা মুছে দিন। (Please wipe the top with the rag.)"
      }
    ],
    "grammar": [
      {
        "id": "g_recap2",
        "num": "★",
        "pattern": "Level 1 Boss Synthesis (All 8 Grammar Patterns)",
        "pron": "কমপ্লিট ইন্টারভিউ ও কিচেন প্রোটোকল",
        "explain": "সবগুলো গ্রামার একসাথে ব্যবহারের অনুশীলন: -ㅂ니다/습니다, -(으)ㄹ 수 있어요/없어요, -고 싶어요, -아/어야 해요, -겠습니다, -(으)ㄹ 거예요, -아/어 주세요।",
        "examples": [
          {
            "ko": "저는 탈하입니다. 매일 열심히 일하겠습니다!",
            "trans": "আমি তালহা। প্রতিদিন মন দিয়ে কাজ করব!"
          },
          {
            "ko": "주방 일을 빨리 배울 수 있어요. 물컵을 가져다주세요.",
            "trans": "কিচেনের কাজ দ্রুত শিখতে পারব। পানির কাপটা দিয়ে আসুন।"
          }
        ],
        "drill": {
          "q": "손님에게 물컵과 숟가락을 _____. (কাস্টমারকে পানির কাপ ও চামচ দিয়ে আসুন)",
          "opts": [
            "가져다주세요",
            "가져다줄 수 없어요",
            "가져다주겠습니다",
            "가져다주었습니다"
          ],
          "ans": 0,
          "hint": "কাউকে ভদ্রভাবে কাজ করে দিতে বলতে -아/어 주세요 বসে।"
        }
      }
    ]
  }
];
  var LV1_PHOTOS = [
  {
    "id": "v1",
    "tag": "01 • FIRST STEPS",
    "sub": "SUE STORM // BAXTER BLUE",
    "theme": "blue",
    "file": "./6167801065919681814.jpg",
    "stats": [
      99,
      98,
      97
    ]
  },
  {
    "id": "v2",
    "tag": "02 • COSMIC FORCE",
    "sub": "PSIONIC BARRIER // EMERALD",
    "theme": "emerald",
    "file": "./6167801065919681821.jpg",
    "stats": [
      100,
      96,
      99
    ]
  },
  {
    "id": "v3",
    "tag": "03 • MALICE NOIR",
    "sub": "CRIMSON SPIKE ARMOR // NOIR",
    "theme": "crimson",
    "file": "./6167801065919681812.jpg",
    "stats": [
      98,
      100,
      99
    ]
  },
  {
    "id": "g4",
    "tag": "04 • TIDAL BARRIER",
    "sub": "OCEAN FORCE // FIRST STEPS",
    "theme": "blue",
    "file": "./6167801065919681818.jpg",
    "stats": [
      97,
      99,
      96
    ]
  },
  {
    "id": "g5",
    "tag": "05 • BAXTER BRIEF",
    "sub": "COMMAND DECK // SECTOR 04",
    "theme": "blue",
    "file": "./6167801065919681813.jpg",
    "stats": [
      96,
      97,
      98
    ]
  },
  {
    "id": "g6",
    "tag": "06 • GOLDEN HOUR",
    "sub": "SOLAR FLARE // SUIT 04",
    "theme": "blue",
    "file": "./6167801065919681819.jpg",
    "stats": [
      97,
      98,
      96
    ]
  },
  {
    "id": "g7",
    "tag": "07 • DARK PROFILE",
    "sub": "MALICE CORONET // NOIR",
    "theme": "crimson",
    "file": "./6167801065919681817.jpg",
    "stats": [
      98,
      99,
      98
    ]
  },
  {
    "id": "g8",
    "tag": "08 • NEON PULSE",
    "sub": "INVERTED SPECTRUM // GREEN",
    "theme": "emerald",
    "file": "./6167801065919681816.jpg",
    "stats": [
      99,
      97,
      98
    ]
  },
  {
    "id": "g9",
    "tag": "09 • VELVET SHADOW",
    "sub": "MIDNIGHT RIM // BURGUNDY",
    "theme": "crimson",
    "file": "./6167801065919681815.jpg",
    "stats": [
      95,
      99,
      97
    ]
  },
  {
    "id": "g10",
    "tag": "10 • STARGAZER",
    "sub": "AFTER HOURS // CRIMSON",
    "theme": "crimson",
    "file": "./6167801065919681820.jpg",
    "stats": [
      96,
      98,
      97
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
  var currentMood = 'auto'; // 'auto' | 'blue' | 'emerald' | 'crimson'
  var lv1StageIdx = 0;
  var lv1Mode = 'anki';     // 'anki' | 'match' | 'blitz' | 'radar' | 'grammar'
  var lv1Queue = [];
  var lv1Pos = 0;
  var lv1Flipped = false;
  var lv1ShowRom = true;

  // Match game state
  var matchWave = 0;
  var matchPairs = [];
  var matchLeftSel = null;
  var matchMatched = {};
  var matchCombo = 0;
  var matchMaxCombo = 0;
  var matchErrors = 0;
  var matchStartTs = 0;
  var matchTimerId = null;

  // Blitz & Radar game state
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

  // ===== 1. LOAD GAMING & KOREAN/BANGLA TYPOGRAPHY =====
  (function loadFonts() {
    if (document.getElementById('gp-kr-lv1-fonts')) return;
    var link = document.createElement('link');
    link.id = 'gp-kr-lv1-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;900&family=Rajdhani:wght@600;700&family=Noto+Sans+Bengali:wght@500;700;800&family=Noto+Sans+KR:wght@700;900&display=swap';
    document.head.appendChild(link);
  })();

  // ===== 2. WEB AUDIO API GAME SOUND ENGINE (ZERO EXTERNAL FILES) =====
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

  function playTone(freq, dur, type, vol, slideTo) {
    var ctx = getAudio();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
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
    click:   function () { playTone(520, 0.06, 'triangle', 0.06, 760); },
    flip:    function () { playTone(380, 0.09, 'sine', 0.06, 620); },
    hit:     function (combo) {
      var base = 520 + Math.min((combo || 1) * 55, 550);
      playTone(base, 0.12, 'triangle', 0.09, base * 1.25);
      setTimeout(function () { playTone(base * 1.5, 0.16, 'sine', 0.07); }, 65);
    },
    miss:    function () { playTone(190, 0.22, 'sawtooth', 0.07, 110); },
    clear:   function () {
      [523, 659, 784, 1046].forEach(function (f, i) {
        setTimeout(function () { playTone(f, 0.22, 'triangle', 0.09); }, i * 85);
      });
    },
    shatter: function () {
      playTone(140, 0.4, 'sawtooth', 0.1, 480);
      [523, 659, 784, 987, 1318].forEach(function (f, i) {
        setTimeout(function () { playTone(f, 0.35, 'sine', 0.09); }, 120 + i * 75);
      });
    }
  };

  window.gpLv1ToggleSfx = function () {
    sfxEnabled = !sfxEnabled;
    try { window.localStorage.setItem(SFX_KEY, sfxEnabled ? '1' : '0'); } catch (e) {}
    if (sfxEnabled) SFX.click();
    var btn = document.getElementById('lv1-sfx-btn');
    if (btn) btn.textContent = sfxEnabled ? '\uD83D\uDD0A SFX ON' : '\uD83D\uDD07 SFX OFF';
  };

  // ===== 3. PROGRESS SYNC HELPERS (SHARED WITH korean.js) =====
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

    // Update korean.js Top HUD counters immediately
    var sEl = document.getElementById('kr-stat-streak');
    var xEl = document.getElementById('kr-stat-xp');
    var cEl = document.getElementById('kr-stat-cards');
    var wEl = document.getElementById('kr-stat-words');
    if (sEl) sEl.textContent = (prog.streak || 0) + 'd';
    if (xEl) xEl.textContent = prog.xp || 0;
    if (cEl) cEl.textContent = Object.keys(prog.unlocked_cards || {}).length;
    if (wEl) wEl.textContent = Object.keys(prog.srs || {}).length;

    // Cloud sync to Supabase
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

  function getLv1DoneList(prog) {
    return (prog && prog.stages_done && prog.stages_done['1']) ? prog.stages_done['1'] : [];
  }

  function resolveMood(pct) {
    if (currentMood !== 'auto') return currentMood;
    if (pct >= 80) return 'crimson';
    if (pct >= 40) return 'emerald';
    return 'blue';
  }

  // ===== 4. INJECT AAA GAME SKIN + MARVEL SECTOR-04 + 3D HOLOGRAPHIC CARD CSS =====
  var style = document.createElement('style');
  style.textContent = [
    /* === GLOBAL AAA GAME UPGRADE FOR KOREAN QUEST SHELL & ROADMAP === */
    '#kr-shell { font-family: "Rajdhani", "Noto Sans Bengali", "Noto Sans KR", sans-serif !important; background: #030712 !important; }',
    '#kr-shell .kr-topbar { background: linear-gradient(180deg, rgba(6,13,28,0.97), rgba(4,9,20,0.92)) !important; border-bottom: 1px solid rgba(56,189,248,0.28) !important; box-shadow: 0 8px 32px rgba(0,0,0,0.65); }',
    '#kr-shell .kr-title { font-family: "Orbitron", sans-serif !important; letter-spacing: 1.5px !important; }',
    '#kr-shell .kr-logo { font-family: "Orbitron", sans-serif !important; border: 1px solid rgba(255,255,255,0.25); clip-path: polygon(18% 0, 100% 0, 100% 82%, 82% 100%, 0 100%, 0 18%); border-radius: 4px !important; }',
    '#kr-shell .kr-pill { background: rgba(10,18,36,0.9) !important; border: 1px solid rgba(56,189,248,0.24) !important; font-family: "Orbitron", sans-serif; font-size: 10px !important; letter-spacing: 0.6px; }',
    '#kr-shell .kr-tab { font-family: "Orbitron", sans-serif; font-size: 11px !important; letter-spacing: 0.8px; text-transform: uppercase; clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px); border-radius: 3px !important; }',
    '#kr-shell .kr-body { background-image: radial-gradient(circle at 20% 10%, rgba(14,165,233,0.12), transparent 45%), radial-gradient(circle at 80% 80%, rgba(225,29,72,0.09), transparent 45%), linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px); background-size: 100% 100%, 100% 100%, 38px 38px, 38px 38px; }',
    '#kr-shell .kr-zone-block { backdrop-filter: blur(8px); box-shadow: 0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1); }',
    '#kr-shell .kr-zone-title { font-family: "Orbitron", sans-serif !important; letter-spacing: 1px; }',
    '#kr-shell .kr-node-btn { box-shadow: inset 0 2px 6px rgba(255,255,255,0.16), 0 8px 20px rgba(0,0,0,0.65); }',
    '#kr-shell .kr-node-num { font-family: "Orbitron", sans-serif !important; }',

    /* === LEVEL 1: SECTOR 04 // MARVEL RETRO-FUTURISTIC ARENA === */
    '.s4-root { position: relative; min-height: 100%; overflow: hidden; padding: 20px 16px 80px; transition: background 0.6s ease; }',
    '.s4-root.mood-blue { --s4-accent: #38bdf8; --s4-accent2: #f5efe6; --s4-glow: rgba(56,189,248,0.45); --s4-bg: radial-gradient(circle at 75% 15%, rgba(2,132,199,0.34), transparent 52%), radial-gradient(circle at 18% 85%, rgba(245,158,11,0.15), transparent 48%), linear-gradient(165deg, #030b1b 0%, #06142e 48%, #020611 100%); }',
    '.s4-root.mood-emerald { --s4-accent: #10b981; --s4-accent2: #67e8f9; --s4-glow: rgba(16,185,129,0.5); --s4-bg: radial-gradient(circle at 72% 18%, rgba(16,185,129,0.36), transparent 52%), radial-gradient(circle at 20% 80%, rgba(6,182,212,0.2), transparent 50%), linear-gradient(165deg, #02140e 0%, #04241a 48%, #020907 100%); }',
    '.s4-root.mood-crimson { --s4-accent: #f43f5e; --s4-accent2: #e2e8f0; --s4-glow: rgba(244,63,94,0.55); --s4-bg: radial-gradient(circle at 75% 15%, rgba(225,29,72,0.32), transparent 50%), radial-gradient(circle at 20% 80%, rgba(56,189,248,0.14), transparent 50%), linear-gradient(165deg, #120408 0%, #1c0710 48%, #070306 100%); }',
    '.s4-root { background: var(--s4-bg); }',

    '#s4-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; opacity: 0.9; }',
    '.s4-scanlines { position: fixed; inset: 0; pointer-events: none; z-index: 2; background: repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 3px); }',

    '.s4-wrap { position: relative; z-index: 5; max-width: 1080px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }',

    /* Tactical Telemetry Strip */
    '.s4-tele-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 16px; background: rgba(5,12,26,0.78); border: 1px solid color-mix(in srgb, var(--s4-accent) 40%, transparent); backdrop-filter: blur(12px); clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px); }',
    '.s4-tele-left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; font-family: "Orbitron", sans-serif; font-size: 11px; letter-spacing: 1.4px; color: var(--s4-accent); }',
    '.s4-pulse-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--s4-accent); box-shadow: 0 0 12px var(--s4-accent); animation: s4Blink 1.5s infinite; }',
    '@keyframes s4Blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }',
    '.s4-mood-pills { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.s4-mini-btn { padding: 5px 11px; border: 1px solid rgba(255,255,255,0.16); background: rgba(15,23,42,0.85); color: #cbd5e1; font-family: "Orbitron", sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; cursor: pointer; clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px); transition: all 0.15s; }',
    '.s4-mini-btn:hover, .s4-mini-btn.active { border-color: var(--s4-accent); color: #fff; background: color-mix(in srgb, var(--s4-accent) 26%, #09090b); box-shadow: 0 0 14px var(--s4-glow); }',

    /* Hero Baxter Command Deck */
    '.s4-hero { position: relative; display: grid; grid-template-columns: 1fr 270px; gap: 22px; padding: 24px; background: linear-gradient(135deg, rgba(8,18,38,0.88), rgba(6,10,20,0.92)); border: 1px solid color-mix(in srgb, var(--s4-accent) 50%, transparent); box-shadow: 0 24px 70px rgba(0,0,0,0.7), inset 0 0 40px color-mix(in srgb, var(--s4-accent) 12%, transparent); clip-path: polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px); overflow: hidden; }',
    '.s4-hero-watermark { position: absolute; right: 240px; top: -30px; width: 260px; height: 260px; opacity: 0.08; pointer-events: none; animation: s4SpinSlow 42s linear infinite; }',
    '@keyframes s4SpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }',

    '.s4-kicker { display: inline-flex; align-items: center; gap: 8px; font-family: "Orbitron", sans-serif; font-size: 11px; font-weight: 800; letter-spacing: 2px; color: var(--s4-accent2); background: color-mix(in srgb, var(--s4-accent) 22%, rgba(0,0,0,0.5)); border: 1px solid color-mix(in srgb, var(--s4-accent) 60%, transparent); padding: 5px 12px; clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px); }',
    '.s4-h1 { font-family: "Orbitron", sans-serif; font-size: 32px; font-weight: 900; letter-spacing: 1.2px; color: #fff; margin: 12px 0 6px; text-shadow: 0 0 28px var(--s4-glow); line-height: 1.12; }',
    '.s4-sub { font-size: 15px; color: #cbd5e1; line-height: 1.5; max-width: 580px; }',

    /* Force-Field Gauge */
    '.s4-gauge-wrap { margin-top: 18px; background: rgba(2,6,18,0.75); border: 1px solid rgba(255,255,255,0.1); padding: 14px 16px; clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); }',
    '.s4-gauge-head { display: flex; justify-content: space-between; align-items: center; font-family: "Orbitron", sans-serif; font-size: 11px; letter-spacing: 1px; margin-bottom: 8px; }',
    '.s4-seg-track { display: grid; grid-template-columns: repeat(10, 1fr); gap: 5px; }',
    '.s4-seg { height: 11px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1); transform: skewX(-18deg); transition: all 0.35s ease; }',
    '.s4-seg.lit { background: linear-gradient(90deg, var(--s4-accent), var(--s4-accent2)); border-color: #fff; box-shadow: 0 0 14px var(--s4-glow); }',

    /* 4 Artifact Relics */
    '.s4-relics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 14px; }',
    '.s4-relic { padding: 8px 10px; background: rgba(4,9,20,0.8); border: 1px solid rgba(255,255,255,0.08); font-size: 11px; display: flex; align-items: center; gap: 7px; color: #64748b; transition: all 0.3s; }',
    '.s4-relic.lit { border-color: var(--s4-accent); color: #f8fafc; background: color-mix(in srgb, var(--s4-accent) 16%, #050a14); box-shadow: 0 0 16px color-mix(in srgb, var(--s4-accent) 25%, transparent); }',

    /* Right Column: Cloaked Force-Field Card Capsule */
    '.s4-capsule { position: relative; border-radius: 14px; border: 2px solid color-mix(in srgb, var(--s4-accent) 70%, #fff); background: #030712; overflow: hidden; box-shadow: 0 0 36px var(--s4-glow), inset 0 0 24px var(--s4-glow); display: flex; flex-direction: column; }',
    '.s4-capsule-art { position: relative; aspect-ratio: 3 / 4; overflow: hidden; background: #040915; }',
    '.s4-capsule-art img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block; transition: filter 0.6s ease, transform 0.6s ease; }',
    '.s4-cloak-veil { position: absolute; inset: 0; background: repeating-linear-gradient(135deg, rgba(56,189,248,0.12) 0px, rgba(56,189,248,0.12) 2px, transparent 2px, transparent 10px), radial-gradient(circle at center, transparent 30%, rgba(2,6,18,0.85) 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 14px; transition: opacity 0.5s; }',
    '.s4-capsule-foot { padding: 10px 12px; background: linear-gradient(180deg, rgba(6,13,28,0.95), rgba(3,7,18,1)); border-top: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; gap: 7px; }',
    '.s4-cta-btn { width: 100%; padding: 10px 12px; border: none; font-family: "Orbitron", sans-serif; font-size: 11px; font-weight: 900; letter-spacing: 1px; text-transform: uppercase; color: #020617; background: linear-gradient(90deg, var(--s4-accent), var(--s4-accent2)); cursor: pointer; clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px); box-shadow: 0 0 20px var(--s4-glow); transition: transform 0.14s, filter 0.14s; }',
    '.s4-cta-btn:hover { transform: translateY(-2px); filter: brightness(1.1); }',
    '.s4-ghost-btn { width: 100%; padding: 8px 10px; border: 1px solid rgba(255,255,255,0.2); background: rgba(15,23,42,0.8); color: #e2e8f0; font-family: "Orbitron", sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; cursor: pointer; clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px); }',
    '.s4-ghost-btn:hover { border-color: var(--s4-accent); color: #fff; }',

    /* Tactical 10-Mission Grid */
    '.s4-sec-title { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; font-family: "Orbitron", sans-serif; font-size: 13px; letter-spacing: 1.5px; color: #f8fafc; border-left: 4px solid var(--s4-accent); padding-left: 12px; }',
    '.s4-missions { display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr)); gap: 14px; }',
    '.s4-mcard { position: relative; padding: 16px; background: linear-gradient(155deg, rgba(12,22,44,0.9), rgba(5,10,22,0.94)); border: 1px solid rgba(148,163,184,0.22); cursor: pointer; clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px); transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease; display: flex; flex-direction: column; gap: 8px; }',
    '.s4-mcard::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, var(--s4-accent), transparent); opacity: 0.65; }',
    '.s4-mcard:hover { transform: translateY(-4px); border-color: var(--s4-accent); box-shadow: 0 14px 34px rgba(0,0,0,0.6), 0 0 22px var(--s4-glow); }',
    '.s4-mcard.cleared { border-color: #10b981; background: linear-gradient(155deg, rgba(6,44,34,0.75), rgba(5,14,18,0.95)); }',
    '.s4-mcard.cleared::before { background: linear-gradient(90deg, #34d399, transparent); opacity: 1; }',
    '.s4-mcode { font-family: "Orbitron", sans-serif; font-size: 11px; font-weight: 900; letter-spacing: 1.2px; color: var(--s4-accent); }',
    '.s4-mcard.cleared .s4-mcode { color: #34d399; }',
    '.s4-mtitle { font-family: "Rajdhani", sans-serif; font-size: 17px; font-weight: 800; color: #fff; line-height: 1.2; }',
    '.s4-msub { font-size: 13px; color: #94a3b8; }',
    '.s4-mchips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: auto; padding-top: 6px; }',
    '.s4-chip { font-size: 10px; font-weight: 800; padding: 3px 8px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: #cbd5e1; font-family: "Orbitron", sans-serif; }',
    '.s4-chip.gram { border-color: rgba(251,191,36,0.45); color: #fde047; background: rgba(251,191,36,0.08); }',

    /* === STUDY ARENA (5 INTERACTIVE MODES) === */
    '.s4-study-shell { max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }',
    '.s4-mode-bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }',
    '.s4-mode-btn { padding: 10px 8px; border: 1px solid rgba(148,163,184,0.22); background: rgba(10,18,36,0.88); color: #94a3b8; font-family: "Orbitron", sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 0.6px; cursor: pointer; text-align: center; clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px); transition: all 0.15s; }',
    '.s4-mode-btn:hover { color: #fff; border-color: var(--s4-accent); }',
    '.s4-mode-btn.active { color: #020617; background: linear-gradient(90deg, var(--s4-accent), var(--s4-accent2)); border-color: transparent; box-shadow: 0 0 22px var(--s4-glow); }',

    /* 3D Flip Holo-Anki Card (Touch-Safe on Phone & Tablet!) */
    '.s4-flip-scene { perspective: 1200px; width: 100%; }',
    '.s4-flip-inner { position: relative; width: 100%; min-height: 320px; transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); transform-style: preserve-3d; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }',
    '.s4-flip-inner.flipped { transform: rotateY(180deg); }',
    '.s4-flip-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; padding: 26px 22px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; background: linear-gradient(145deg, rgba(12,24,48,0.95), rgba(5,10,22,0.98)); border: 2px solid color-mix(in srgb, var(--s4-accent) 60%, transparent); clip-path: polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px); box-shadow: 0 24px 60px rgba(0,0,0,0.7), inset 0 0 40px color-mix(in srgb, var(--s4-accent) 10%, transparent); }',
    '.s4-flip-back { transform: rotateY(180deg); border-color: var(--s4-accent2); }',
    '.s4-flip-inner:not(.flipped) .s4-flip-back { pointer-events: none !important; visibility: hidden; }',
    '.s4-flip-inner.flipped .s4-flip-front { pointer-events: none !important; visibility: hidden; }',
    '.s4-audio-dock { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; align-items: center; }',
    '.s4-speak-pill { min-height: 46px; padding: 10px 22px; border-radius: 999px; border: 1.5px solid var(--s4-accent); background: linear-gradient(90deg, rgba(14,165,233,0.22), rgba(56,189,248,0.14)); color: #e0f2fe; font-family: "Orbitron", sans-serif; font-size: 12px; font-weight: 900; letter-spacing: 0.8px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; touch-action: manipulation; -webkit-tap-highlight-color: rgba(56,189,248,0.35); box-shadow: 0 6px 20px rgba(0,0,0,0.45); transition: transform 0.12s, background 0.12s; }',
    '.s4-speak-pill:active { transform: scale(0.95); background: rgba(56,189,248,0.35); }',
    '.s4-root .kr-tts-btn { position: relative; z-index: 25; min-height: 44px; padding: 10px 20px; touch-action: manipulation; -webkit-tap-highlight-color: rgba(56,189,248,0.35); }',
    '.s4-ko-word { font-family: "Noto Sans KR", sans-serif; font-size: 52px; font-weight: 900; color: #fff; text-shadow: 0 0 26px var(--s4-glow); line-height: 1.2; }',
    '.s4-bn-word { font-family: "Noto Sans Bengali", sans-serif; font-size: 26px; font-weight: 800; color: #fde047; margin-top: 6px; }',
    '.s4-en-word { font-family: "Rajdhani", sans-serif; font-size: 20px; font-weight: 700; color: var(--s4-accent); margin-top: 2px; }',
    '.s4-ex-box { margin-top: 16px; width: 100%; max-width: 560px; padding: 12px 16px; background: rgba(2,6,18,0.85); border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left; }',

    '.s4-srs-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }',
    '.s4-srs-btn { padding: 12px 8px; border: 1px solid rgba(255,255,255,0.18); color: #fff; font-family: "Orbitron", sans-serif; font-size: 12px; font-weight: 900; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 3px; clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px); transition: transform 0.12s; }',
    '.s4-srs-btn:hover { transform: translateY(-2px); }',
    '.s4-srs-btn small { font-family: "Rajdhani", sans-serif; font-size: 11px; opacity: 0.9; font-weight: 700; }',

    /* Mode 2: Force-Field Match Game */
    '.s4-match-hud { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; padding: 12px 16px; background: rgba(8,16,34,0.9); border: 1px solid color-mix(in srgb, var(--s4-accent) 40%, transparent); font-family: "Orbitron", sans-serif; font-size: 12px; }',
    '.s4-match-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }',
    '.s4-match-col { display: flex; flex-direction: column; gap: 10px; }',
    '.s4-tile { padding: 15px 16px; background: rgba(10,18,36,0.92); border: 1px solid rgba(148,163,184,0.28); color: #f8fafc; font-size: 16px; font-weight: 800; cursor: pointer; text-align: center; clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); transition: all 0.14s; }',
    '.s4-tile.ko { font-family: "Noto Sans KR", sans-serif; font-size: 20px; }',
    '.s4-tile:hover:not(.matched) { border-color: var(--s4-accent); box-shadow: 0 0 16px var(--s4-glow); transform: translateY(-2px); }',
    '.s4-tile.selected { border-color: #fde047; background: rgba(250,204,21,0.16); color: #fef08a; box-shadow: 0 0 22px rgba(250,204,21,0.45); }',
    '.s4-tile.matched { border-color: #10b981; background: rgba(16,185,129,0.15); color: #34d399; opacity: 0.45; cursor: default; transform: scale(0.97); }',
    '@keyframes s4Shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }',
    '.s4-tile.wrong, .s4-opt.bad { animation: s4Shake 0.3s; border-color: #f43f5e !important; background: rgba(244,63,94,0.24) !important; color: #fda4af !important; }',

    /* Mode 3 & 4: Tactical Blitz & Sonic Radar */
    '.s4-opt { width: 100%; text-align: left; padding: 15px 18px; background: rgba(10,18,36,0.92); border: 1px solid rgba(148,163,184,0.28); color: #f8fafc; font-size: 16px; font-weight: 700; cursor: pointer; clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); transition: all 0.14s; display: flex; align-items: center; gap: 12px; }',
    '.s4-opt:hover { border-color: var(--s4-accent); background: rgba(18,32,62,0.95); }',
    '.s4-opt.ok { border-color: #10b981 !important; background: rgba(16,185,129,0.22) !important; color: #6ee7b7 !important; }',
    '.s4-opt-key { width: 26px; height: 26px; display: inline-flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); font-family: "Orbitron", sans-serif; font-size: 11px; font-weight: 900; color: var(--s4-accent); flex-shrink: 0; }',

    '@keyframes s4RadarWave { 0% { transform: scale(0.4); opacity: 0.9; } 100% { transform: scale(1.7); opacity: 0; } }',
    '.s4-radar-box { position: relative; width: 150px; height: 150px; margin: 10px auto; display: flex; align-items: center; justify-content: center; }',
    '.s4-radar-ring { position: absolute; inset: 12px; border-radius: 50%; border: 2px solid var(--s4-accent); animation: s4RadarWave 2s infinite; pointer-events: none; }',
    '.s4-radar-ring.r2 { animation-delay: 0.7s; }',
    '.s4-radar-core { width: 82px; height: 82px; border-radius: 50%; border: 2px solid #fff; background: linear-gradient(135deg, var(--s4-accent), #1e3a8a); color: #fff; font-size: 28px; cursor: pointer; z-index: 3; box-shadow: 0 0 30px var(--s4-glow); transition: transform 0.15s; }',
    '.s4-radar-core:hover { transform: scale(1.08); }',

    /* Mode 5: Grammar Codex */
    '.s4-gram-card { background: linear-gradient(155deg, rgba(10,20,42,0.95), rgba(4,9,20,0.98)); border: 1px solid color-mix(in srgb, var(--s4-accent) 45%, transparent); padding: 22px; clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px); }',

    /* ============================================================================
       EXCLUSIVE 3D HOLOGRAPHIC COLLECTIBLE CARD MODAL (MARVEL COLLECTOR SLAB)
       ============================================================================ */
    '#s4-card-modal { display: none; position: fixed; inset: 0; z-index: 260; background: radial-gradient(circle at 50% 35%, rgba(14,165,233,0.22), rgba(2,6,18,0.96) 70%); backdrop-filter: blur(12px); align-items: center; justify-content: center; padding: 18px; overflow-y: auto; }',
    '#s4-card-modal.open { display: flex; }',
    '.s4-slab-layout { max-width: 880px; width: 100%; display: grid; grid-template-columns: 340px 1fr; gap: 26px; align-items: center; }',

    '.s4-holo-stage { perspective: 1300px; display: flex; justify-content: center; }',
    '.s4-holo-card { --rx: 0deg; --ry: 0deg; --mx: 50%; --my: 50%; --slab-a: #38bdf8; --slab-b: #f5efe6; width: 320px; height: 468px; position: relative; transform-style: preserve-3d; transform: rotateX(var(--rx)) rotateY(var(--ry)); transition: transform 0.12s ease-out; cursor: grab; user-select: none; }',
    '.s4-holo-card.is-flipped { transform: rotateX(var(--rx)) rotateY(calc(180deg + var(--ry))); transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }',
    '.s4-holo-card.v-blue { --slab-a: #38bdf8; --slab-b: #f5efe6; }',
    '.s4-holo-card.v-emerald { --slab-a: #10b981; --slab-b: #67e8f9; }',
    '.s4-holo-card.v-crimson { --slab-a: #f43f5e; --slab-b: #e2e8f0; }',

    '.s4-slab-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 20px; padding: 10px; background: linear-gradient(135deg, #1e293b 0%, #020617 45%, #0f172a 100%); border: 2px solid var(--slab-a); box-shadow: 0 28px 70px rgba(0,0,0,0.85), 0 0 38px color-mix(in srgb, var(--slab-a) 45%, transparent), inset 0 0 0 1px rgba(255,255,255,0.22); overflow: hidden; }',
    '.s4-slab-inner { position: relative; width: 100%; height: 100%; border-radius: 13px; overflow: hidden; border: 1px solid rgba(255,255,255,0.25); background: #020617; }',
    '.s4-slab-photo { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block; }',

    /* Prismatic Foil Glare + Micro-Holo Pattern */
    '.s4-foil-glare { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: color-dodge; opacity: 0.62; background: radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,0.75) 0%, rgba(56,189,248,0.35) 22%, rgba(236,72,153,0.25) 45%, transparent 70%); }',
    '.s4-foil-rainbow { position: absolute; inset: -40%; pointer-events: none; mix-blend-mode: screen; opacity: 0.28; background: repeating-linear-gradient(115deg, transparent 0%, rgba(56,189,248,0.5) 8%, rgba(250,204,21,0.45) 14%, rgba(244,63,94,0.5) 20%, rgba(16,185,129,0.5) 26%, transparent 34%); transform: translate(calc((var(--mx) - 50%) * -0.35), calc((var(--my) - 50%) * -0.35)); }',

    /* Collector Card Top & Bottom Plates */
    '.s4-card-top-plate { position: absolute; top: 8px; left: 8px; right: 8px; display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; background: rgba(2,6,18,0.78); backdrop-filter: blur(8px); border: 1px solid color-mix(in srgb, var(--slab-a) 65%, transparent); border-radius: 8px; z-index: 5; }',
    '.s4-card-emblem { position: absolute; top: 48px; right: 10px; width: 44px; height: 44px; z-index: 5; filter: drop-shadow(0 0 12px var(--slab-a)); }',
    '.s4-card-bot-plate { position: absolute; left: 8px; right: 8px; bottom: 8px; padding: 11px 12px; background: linear-gradient(180deg, rgba(2,6,18,0.72), rgba(2,6,18,0.95)); backdrop-filter: blur(10px); border: 1px solid color-mix(in srgb, var(--slab-a) 65%, transparent); border-radius: 10px; z-index: 5; }',
    '.s4-card-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 8px; padding-top: 7px; border-top: 1px solid rgba(255,255,255,0.14); }',
    '.s4-cstat { text-align: center; }',
    '.s4-cstat b { display: block; font-family: "Orbitron", sans-serif; font-size: 13px; color: var(--slab-b); }',
    '.s4-cstat span { font-size: 8px; font-family: "Orbitron", sans-serif; letter-spacing: 1px; color: #94a3b8; }',

    /* Collector Card Back */
    '.s4-slab-back { transform: rotateY(180deg); display: flex; flex-direction: column; }',
    '.s4-back-inner { flex: 1; border-radius: 13px; border: 1px solid color-mix(in srgb, var(--slab-a) 55%, transparent); background: radial-gradient(circle at 50% 25%, color-mix(in srgb, var(--slab-a) 22%, #040916), #020611 75%); padding: 18px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; position: relative; overflow: hidden; }',

    /* Side Collector Controls & 10-Photo Lookbook */
    '.s4-collector-panel { background: rgba(7,14,28,0.92); border: 1px solid rgba(148,163,184,0.22); padding: 22px; clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px); display: flex; flex-direction: column; gap: 14px; }',
    '.s4-var-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }',
    '.s4-var-btn { padding: 9px 8px; border: 1px solid rgba(255,255,255,0.16); background: rgba(15,23,42,0.85); color: #cbd5e1; font-family: "Orbitron", sans-serif; font-size: 9px; font-weight: 800; cursor: pointer; text-align: center; clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px); }',
    '.s4-var-btn.active { border-color: #38bdf8; color: #fff; background: rgba(56,189,248,0.22); box-shadow: 0 0 14px rgba(56,189,248,0.35); }',
    '.s4-lookbook { display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; }',
    '.s4-lb-thumb { aspect-ratio: 3/4; border-radius: 7px; overflow: hidden; border: 2px solid rgba(255,255,255,0.12); cursor: pointer; background: #09090b; transition: transform 0.14s, border-color 0.14s; }',
    '.s4-lb-thumb:hover { transform: scale(1.06); border-color: #38bdf8; }',
    '.s4-lb-thumb.active { border-color: #fde047; box-shadow: 0 0 14px rgba(250,204,21,0.55); }',
    '.s4-lb-thumb img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block; }',

    /* Shockwave Animation on 100% Shatter */
    '@keyframes s4Shockwave { 0% { transform: scale(0.2); opacity: 1; } 100% { transform: scale(3.4); opacity: 0; } }',
    '.s4-shock { position: fixed; left: 50%; top: 50%; width: 220px; height: 220px; margin: -110px 0 0 -110px; border-radius: 50%; border: 6px solid #38bdf8; box-shadow: 0 0 60px #38bdf8, inset 0 0 40px #f5efe6; pointer-events: none; z-index: 300; animation: s4Shockwave 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards; }',

    '@media (max-width: 820px) {',
    '  .s4-hero { grid-template-columns: 1fr; }',
    '  .s4-capsule { max-width: 280px; margin: 0 auto; width: 100%; }',
    '  .s4-relics { grid-template-columns: repeat(2, 1fr); }',
    '  .s4-mode-bar { grid-template-columns: repeat(2, 1fr); }',
    '  .s4-match-grid { grid-template-columns: 1fr; }',
    '  .s4-slab-layout { grid-template-columns: 1fr; }',
    '  .s4-holo-card { width: 285px; height: 420px; }',
    '  .s4-ko-word { font-size: 40px; }',
    '  .s4-srs-row { grid-template-columns: repeat(2, 1fr); }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  // Custom Retro-Futuristic "4" Shield SVG Emblem
  function svgFourEmblem(color, size) {
    var c = color || '#38bdf8';
    var s = size || 44;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + '<circle cx="50" cy="50" r="45" stroke="' + c + '" stroke-width="3" stroke-dasharray="10 5" opacity="0.75"/>'
      + '<circle cx="50" cy="50" r="37" fill="rgba(2,6,18,0.85)" stroke="#f5efe6" stroke-width="3"/>'
      + '<circle cx="50" cy="50" r="31" stroke="' + c + '" stroke-width="1.5" opacity="0.8"/>'
      + '<path d="M56 26L32 56H53V72H63V56H70V47H63V26H56ZM53 47H43L53 34V47Z" fill="#f5efe6" stroke="' + c + '" stroke-width="1.5"/>'
      + '</svg>';
  }

  // ===== 5. 60FPS CANVAS FORCE-FIELD & STARFIELD ENGINE =====
  function stopCanvas() {
    if (canvasAnimId) {
      cancelAnimationFrame(canvasAnimId);
      canvasAnimId = null;
    }
  }

  function startCanvas(mood) {
    stopCanvas();
    var canvas = document.getElementById('s4-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();

    var palette = (mood === 'emerald')
      ? { primary: '16, 185, 129', secondary: '103, 232, 249' }
      : (mood === 'crimson'
        ? { primary: '244, 63, 94', secondary: '226, 232, 240' }
        : { primary: '56, 189, 248', secondary: '251, 191, 36' });

    var sparks = [];
    for (var i = 0; i < 48; i++) {
      sparks.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.55,
        gold: i % 4 === 0,
        a: 0.25 + Math.random() * 0.65
      });
    }
    var ripples = [
      { x: canvas.width * 0.78, y: canvas.height * 0.3, r: 20, max: 320, a: 0.45 },
      { x: canvas.width * 0.22, y: canvas.height * 0.72, r: 90, max: 280, a: 0.3 }
    ];

    function loop() {
      if (!document.getElementById('s4-canvas')) { stopCanvas(); return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Force-field expanding refraction rings
      for (var ri = 0; ri < ripples.length; ri++) {
        var rp = ripples[ri];
        rp.r += 0.7;
        if (rp.r > rp.max) rp.r = 16;
        var alpha = Math.max(0, (1 - rp.r / rp.max) * rp.a);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + palette.primary + ', ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Floating cosmic sparks
      for (var si = 0; si < sparks.length; si++) {
        var sp = sparks[si];
        sp.x += sp.vx;
        sp.y += sp.vy;
        if (sp.y < -10) { sp.y = canvas.height + 10; sp.x = Math.random() * canvas.width; }
        if (sp.x < -10) sp.x = canvas.width + 10;
        if (sp.x > canvas.width + 10) sp.x = -10;

        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + (sp.gold ? palette.secondary : palette.primary) + ', ' + sp.a + ')';
        ctx.fill();
      }

      canvasAnimId = requestAnimationFrame(loop);
    }
    loop();
  }

  // ===== 5B. LEVEL 1 MASTER REVIEW SHEET DATA (TOPIK 1급 — ধাপ ১/৮) =====
  var LV1_REVIEW_SHEET = {
  "title": "Level 1 মাস্টার রিভিউ শিট (TOPIK 1급 — ধাপ ১/৮)",
  "badge": "TOPIK 1급 • ধাপ ১/৮ • SECTOR 04 DOSSIER",
  "intro": "রোডম্যাপ অনুযায়ী **TOPIK 1급** শেষ করতে লেভেল ১ থেকে ৮ পর্যন্ত যেতে হবে, আর তুমি **৯২টি শব্দ ও ৬,৫১৩ XP** নিয়ে লেভেল ১ কমপ্লিট করে ফেলেছ। নিচে লেভেল ১-এ শেখা সব গ্রামার, কনভার্শন মেকানিক্স, পার্টিকেল লজিক, শর্টকাট ও উচ্চারণের খুঁটিনাটি একসাথে সাজানো হলো—যাতে অ্যাপের রিভিউ সেকশনে রেখে দিলে লেভেল ১ আর কখনো নতুন করে খেলতে না হয়।",
  "stats": [
    "📚 ৯২টি শব্দ সম্পন্ন",
    "⚡ ৬,৫১৩ XP",
    "🧬 ৫টি গ্রামার ফ্যামিলি",
    "🔄 ৮টি ফরমাল কনভার্শন",
    "🎧 ২টি গোল্ডেন উচ্চারণ রুল"
  ],
  "coverImage": "./6167801065919681814.jpg",
  "moods": [
    {
      "label": "BAXTER BLUE",
      "accent": "#38bdf8",
      "accent2": "#f5efe6",
      "glow": "rgba(56,189,248,0.46)",
      "bg": "radial-gradient(circle at 75% 15%, rgba(2,132,199,0.34), transparent 52%), radial-gradient(circle at 18% 85%, rgba(245,158,11,0.14), transparent 48%), linear-gradient(165deg, #030b1b 0%, #06142e 48%, #020611 100%)",
      "primary": "56, 189, 248",
      "secondary": "251, 191, 36"
    },
    {
      "label": "COSMIC FORCE",
      "accent": "#10b981",
      "accent2": "#67e8f9",
      "glow": "rgba(16,185,129,0.5)",
      "bg": "radial-gradient(circle at 72% 18%, rgba(16,185,129,0.36), transparent 52%), radial-gradient(circle at 20% 80%, rgba(6,182,212,0.2), transparent 50%), linear-gradient(165deg, #02140e 0%, #04241a 48%, #020907 100%)",
      "primary": "16, 185, 129",
      "secondary": "103, 232, 249"
    },
    {
      "label": "MALICE NOIR",
      "accent": "#f43f5e",
      "accent2": "#e2e8f0",
      "glow": "rgba(244,63,94,0.55)",
      "bg": "radial-gradient(circle at 75% 15%, rgba(225,29,72,0.32), transparent 50%), radial-gradient(circle at 20% 80%, rgba(56,189,248,0.14), transparent 50%), linear-gradient(165deg, #120408 0%, #1c0710 48%, #070306 100%)",
      "primary": "244, 63, 94",
      "secondary": "226, 232, 240"
    }
  ],
  "sections": [
    {
      "num": "১",
      "tabLabel": "১. ৫ গ্রামার ফ্যামিলি",
      "title": "মূল সূত্র ও ৫টি প্রধান গ্রামার ফ্যামিলি",
      "subtitle": "-아/어 • -(으)ㄹ • -고 • -(으)세요 • 이에요/예요",
      "blocks": [
        {
          "type": "callout",
          "text": "**মূল সূত্র:** যেকোনো কোরিয়ান ভার্বের সাথে গ্রামার বসানোর প্রথম ধাপ হলো ডিকশনারির শেষের {{다}} বাদ দেওয়া। বাকি অংশটাকেই বলে **স্টেম (Stem)**—এর পেছনেই নিচের সব ফ্যামিলি বসে।"
        },
        {
          "type": "families",
          "items": [
            {
              "tag": "ক. -아/어 ফ্যামিলি",
              "title": "বর্তমান, অতীত, অনুরোধ ও বাধ্যবাধকতা",
              "bullets": [
                "**স্বরবর্ণের ১ সেকেন্ডের রুল:** স্টেমের শেষ স্বরবর্ণ {{ㅏ}} বা {{ㅗ}} হলে {{아}}, বাকি সব স্বরবর্ণে {{어}}, আর {{하다}} ভার্ব সবসময় {{해}} হয়।",
                "**বাচ্চিম থাকলে (আলাদা বসে):** [[닦다]] → [[닦아]], [[넣다]] → [[넣어]]।",
                {
                  "text": "**বাচ্চিম না থাকলে (দুই স্বরবর্ণ মিশে যায়):**",
                  "sub": [
                    "{{ㅜ + ㅓ = ㅝ}} ([[채우다]] → [[채워]], [[치우다]] → [[치워]], [[주다]] → [[줘]])",
                    "{{ㅗ + ㅏ = ㅘ}} ([[나오다]] → [[나왔어요]], [[가져오다]] → [[가져와]])",
                    "{{ㅣ + ㅓ = ㅕ}} ([[버리다]] → [[버려]])"
                  ]
                },
                {
                  "text": "**এই ফ্যামিলির ৫টি রূপ:**",
                  "sub": [
                    "{{-아/어요}} — বর্তমান কাল ([[살아요]], [[이해해요]], [[있어요]])",
                    "{{-았/었어요}} — অতীত কাল ([[했어요]], [[나왔어요]], [[왔어요]])",
                    "{{-아/어 주세요}} — কোনো কাজ করে দিন ([[닦아 주세요]], [[넣어 주세요]], [[채워 주세요]], [[말씀해 주세요]])",
                    "**জিনিস (নাউন) + {{주세요}}** — সরাসরি কোনো জিনিস চাওয়া; এখানে কোনো {{아/어}} লাগে না ([[그거 저한테 주세요]], [[숟가락 하나 더 주세요]])",
                    "{{-아/어야 해요}} — করতেই হবে / বাধ্যবাধকতা ([[열심히 일해야 해요]])"
                  ]
                }
              ]
            },
            {
              "tag": "খ. -(으)ㄹ ফ্যামিলি",
              "title": "ভবিষ্যৎ, সক্ষমতা, অনুমতি ও প্রতিশ্রুতি",
              "bullets": [
                "**বাচ্চিম রুল:** বাচ্চিম না থাকলে {{ㄹ}}, সাধারণ বাচ্চিম থাকলে {{을}}, আর আগে থেকেই {{ㄹ}} বাচ্চিম থাকলে নতুন {{ㄹ}} না বসিয়ে সরাসরি পরের অংশ বসে ([[만들다]] → [[만들게요]])।",
                {
                  "text": "**এই ফ্যামিলির ৪টি রূপ:**",
                  "sub": [
                    "{{-(으)ㄹ 거예요}} — ভবিষ্যৎ পরিকল্পনা (“করব / করবেন” — [[얼마나 오래 일할 거예요?]])",
                    "{{-(으)ㄹ 수 있어요}} — সক্ষমতা (“করতে পারি / পারব” — [[매일 일할 수 있어요]])",
                    "{{-(으)ㄹ까요?}} — অনুমতি বা মতামত চাওয়া (“করব কি?” — [[이거 어디에 놓을까요?]])",
                    "{{-(으)ㄹ게요}} — নিজের প্রতিশ্রুতি (“করে দেব” — [[통장을 만들게요]])"
                  ]
                },
                "**শর্টকাট বিকল্প ([[가능해요]]):** ভার্বের সাথে বসে {{-(으)ㄹ 수 있어요}} ([[출근할 수 있어요]]), কিন্তু যেকোনো নাউন বা সময়ের সাথে কোনো কনজুগেশন ছাড়াই সরাসরি [[가능해요]] বসে ([[내일부터 바로 출근 가능해요]], [[포장 가능해요?]])।"
              ],
              "note": "⚠️ **জরুরি সতর্কতা:** ভার্বের গায়ে বসা এই {{을}} কিন্তু অবজেক্ট পার্টিকেল {{을/를}} নয়—এটা ভার্বেরই গ্রামার।",
              "noteTone": "warn"
            },
            {
              "tag": "গ. -고 ফ্যামিলি",
              "title": "ইচ্ছা ও চলমান কাজ",
              "bullets": [
                "**সবচেয়ে সহজ নিয়ম:** বাচ্চিম বা স্বরবর্ণের কোনো হিসাব নেই—সরাসরি {{다}} বাদ দিয়ে {{-고}} বসাও।",
                "{{-고 싶어요}} — করতে চাই ([[오래 일하고 싶어요]])",
                "{{-고 있어요}} — এখন করছি / চলছে ([[지금 일하고 있어요]])"
              ]
            },
            {
              "tag": "ঘ. -(으)세요 ফ্যামিলি",
              "title": "সরাসরি ভদ্র আদেশ / অনুরোধ",
              "bullets": [
                "**নিয়ম:** {{다}} বাদ দিয়ে বাচ্চিম না থাকলে {{세요}} ([[치우세요]], [[가져오세요]]), বাচ্চিম থাকলে {{으세요}} ([[닦으세요]], [[넣으세요]])।",
                "**{{주세요}}-এর আসল জন্ম:** [[주다]] (দেওয়া) + {{세요}} = [[주세요]] ([[가져다주다]] → [[가져다주세요]])।",
                "**টোন পার্থক্য:** [[치우세요]] = একটু সরাসরি “পরিষ্কার করুন” (বসের আদেশ); [[치워 주세요]] = একটু নরম করে “পরিষ্কার করে দিন”।"
              ]
            },
            {
              "tag": "ঙ. নাউনের এন্ডিং",
              "title": "이에요 / 예요 (শুধু নাউনের শেষে)",
              "bullets": [
                "{{이에요 / 예요}} কখনো ভার্বের সাথে বসে না—শুধু নাউনের শেষে বসে।",
                "বাচ্চিম থাকলে {{이에요}} ([[처음이에요]]), বাচ্চিম না থাকলে {{예요}} ([[탈하예요]])।"
              ]
            }
          ]
        }
      ]
    },
    {
      "num": "২",
      "tabLabel": "২. -요 ↔ 습니다",
      "title": "নরমাল ভদ্র (-요) ↔ অফিশিয়াল ফরমাল (-ㅂ니다/습니다) কনভার্শন মেকানিক্স",
      "subtitle": "ফরমাল বানানোর নিয়ম ও ৮টি প্যাটার্নের অ্যানাটমি টেবিল",
      "blocks": [
        {
          "type": "callout",
          "text": "অফিশিয়াল ফরমাল বানাতে গেলে {{ㅏ/ㅗ}} স্বরবর্ণের কোনো হিসাব লাগে না। শুধু শেষের স্টেমটায় **বাচ্চিম আছে কি না** দেখতে হয়:"
        },
        {
          "type": "bullets",
          "items": [
            "বাচ্চিম থাকলে → {{-습니다}}",
            "বাচ্চিম না থাকলে → {{-ㅂ니다}}",
            "{{ㄹ}} বাচ্চিম থাকলে → {{ㄹ}} বাদ দিয়ে {{-ㅂ니다}} ([[살다]] → [[삽니다]], [[만들다]] → [[만듭니다]])",
            "প্রশ্ন বানাতে → শেষের {{다}} বদলে {{까?}} ({{-ㅂ니까? / -습니까?}})"
          ]
        },
        {
          "type": "table",
          "heading": "ক্ষুদ্র অ্যানাটমি: ফরমাল করার সময় কোন অংশ ঠিক থাকে, আর কোন অংশ বদলায়?",
          "desc": "তুমি ঠিক যেটা ধরেছিলে—পুরো কাঠামো বদলায় না, শুধু একদম শেষের অংশটা (어요/예요) বদলে 습니다/ㅂ니다 হয়:",
          "headers": [
            "ধরন",
            "যে অংশটা একদম ফিক্সড থাকে",
            "নরমাল ভদ্র (-요)",
            "অফিশিয়াল ফরমাল (-ㅂ니다/습니다)",
            "উদাহরণ (ভদ্র → ফরমাল)"
          ],
          "rows": [
            [
              "সক্ষমতা",
              "[ভার্ব + -(으)ㄹ 수] + 있",
              "있 + 어요",
              "있 + 습니다",
              "[[일할 수 있어요]] → [[일할 수 있습니다]]"
            ],
            [
              "ইচ্ছা",
              "[ভার্ব + -고] + 싶",
              "싶 + 어요",
              "싶 + 습니다",
              "[[일하고 싶어요]] → [[일하고 싶습니다]]"
            ],
            [
              "চলমান কাজ",
              "[ভার্ব + -고] + 있",
              "있 + 어요",
              "있 + 습니다",
              "[[일하고 있어요]] → [[일하고 있습니다]]"
            ],
            [
              "অতীত কাল",
              "[ভার্ব + -았/었] (নিচে ㅆ আছে)",
              "았/었 + 어요",
              "았/었 + 습니다",
              "[[왔어요]] → [[왔습니다]], [[했어요]] → [[했습니다]]"
            ],
            [
              "ভবিষ্যৎ পরিকল্পনা",
              "[ভার্ব + -(으)ㄹ] + 거 (বাচ্চিম নেই)",
              "거 + 예요",
              "거 + ㅂ니다",
              "[[일할 거예요]] → [[일할 겁니다]]"
            ],
            [
              "ভবিষ্যৎ প্রতিশ্রুতি",
              "[ভার্ব স্টেম] (-(으)ㄹ게요 ভেঙে যায়)",
              "-(으)ㄹ게요",
              "-겠습니다 (বাচ্চিমের হিসাব নেই)",
              "[[기다릴게요]] → [[기다리겠습니다]]"
            ],
            [
              "নাউন পরিচয়",
              "[নাউন]",
              "이에요 / 예요",
              "입니다 (বাচ্চিম থাকুক বা না থাকুক)",
              "[[탈하예요]] → [[탈하입니다]], [[처음이에요]] → [[처음입니다]]"
            ],
            [
              "সাধারণ ভার্ব",
              "[ভার্ব স্টেম]",
              "-아/어요",
              "-ㅂ니다 / -습니다",
              "[[가능해요]] → [[가능합니다]]"
            ]
          ]
        }
      ]
    },
    {
      "num": "৩",
      "tabLabel": "৩. পার্টিকেল",
      "title": "পার্টিকেল লজিক, শর্টকাট ও কখন পার্টিকেল বসে না",
      "subtitle": "৭টি মূল পার্টিকেল • জায়গার শর্টকাট • ৩টি ফিক্সড রুল",
      "blocks": [
        {
          "type": "bullets",
          "heading": "মূল পার্টিকেলের কাজ:",
          "items": [
            "{{은/는}} — টপিক (কার কথা বলা হচ্ছে)",
            "{{이/가}} — সাবজেক্ট ({{있어요 / 없어요}}-এর সাথে বসে: [[주방 경험이 있어요]])",
            "{{을/를}} — অবজেক্ট (শুধু নাউনের শেষে বসে: [[물병을]], [[통장을]])",
            "{{에}} — স্থির জায়গা বা সময় ([[광진구에]], [[냉장고 안에]]; ব্যতিক্রম: [[하루 종일]], [[일주일 내내]]-এ {{에}} বসে না)",
            "{{에서}} — যে জায়গায় দাঁড়িয়ে কোনো কাজ করা হয় ([[주방에서]], [[한국에서]])",
            "{{부터}} — থেকে ([[내일부터]], [[언제부터]])",
            "{{한테}} — কাউকে ([[저한테]])"
          ]
        },
        {
          "type": "callout",
          "tone": "tip",
          "text": "⚡ **জায়গা + {{에서}} শর্টকাট:** মাঝখানের {{에}} বাদ পড়ে যায়— [[여기에서]] → [[여기서]], [[거기에서]] → [[거기서]], [[저기에서]] → [[저기서]], [[어디에서]] → [[어디서]]।"
        },
        {
          "type": "numberedCards",
          "heading": "পার্টিকেল কখন বসে না (৩টি ফিক্সড রুল):",
          "items": [
            {
              "title": "নাউন ১ + নাউন ২ ব্লক হলে",
              "body": "প্রথম নাউন যদি দ্বিতীয় নাউনের পরিচয় (“কিসের...?”) দেয়, তবে মাঝখানে পার্টিকেল বসে না—একদম শেষের নাউনটায় বসে ([[주방 경험이]], [[냉장고 안에]], [[물병을]], [[기본 말은]])।"
            },
            {
              "title": "অ্যাডভার্ব ও সংখ্যার সাথে",
              "body": "অ্যাডভার্ব ([[가득]], [[빨리]], [[더]], [[바로]], [[오래]]) বা জিনিসের সংখ্যার ([[숟가락 하나]]) সাথে পার্টিকেল বসে না।"
            },
            {
              "title": "কথাবার্তার শর্টকাট",
              "body": "অর্থ পরিষ্কার থাকলে {{은/는}}, {{이/가}}, {{을/를}} বাদ দেওয়া যায় ([[숟가락 하나 더 주세요]], [[물 좀 가져다주세요]]), কিন্তু **অর্থবহ পার্টিকেল ({{에}}, {{에서}}, {{부터}}, {{한테}}) কখনোই বাদ দেওয়া যায় না**।"
            }
          ]
        }
      ]
    },
    {
      "num": "৪",
      "tabLabel": "৪. বাক্য প্যাটার্ন",
      "title": "বাক্য গঠনের বিশেষ প্যাটার্ন ও সংযোগকারী গ্রামার",
      "subtitle": "অ্যাডভার্ব পজিশন • -다가 • -(으)러 • -는 것 (건/게/걸) • -(으)ㄴ • 얼마나 • 하나도",
      "blocks": [
        {
          "type": "bullets",
          "items": [
            "**অ্যাডভার্বের পজিশন (অবজেক্ট + অ্যাডভার্ব + ভার্ব):** কাজটা কীভাবে বা কতটুকু হবে তা বোঝানোর শব্দটা {{을/를}}-এর পরে, অর্থাৎ ভার্বের ঠিক আগে বসে ([[물병을 가득 채워 주세요]], [[빈 테이블을 빨리 치우세요]])।",
            "**{{-다가}}:** একটা কাজ চলতে চলতে মাঝপথে থামিয়ে অন্য কিছু করা ([[주방에서 설거지하다가 나왔어요]])। *(কাজটা পুরো শেষ করে পরের কাজ করলে {{-고}} বসে।)*",
            "**{{-(으)러}}:** কোনো কাজ করার উদ্দেশ্যে আসা বা যাওয়া ([[면접 보러 왔습니다]])।",
            "**ভার্ব + {{-는 것}} (এবং শর্টকাট {{건 / 게 / 걸}}):** কোনো কাজকে বাংলায় “-আ” (কাজ করা, ধোয়া)-এর মতো নাউনে বদলে দেয় ([[한국에서 일하는 건 처음이에요]])। এখানে {{는}} টপিক পার্টিকেল নয়, ভার্ব মডিফায়ার (যেমন [[하는 데]] = করার ক্ষেত্রে)। কথাবার্তায় {{것은 → 건}}, {{것이 → 게}}, {{것을 → 걸}} হয়।",
            "**বিশেষণ + {{-(으)ㄴ}} + নাউন:** নাউনের আগে বসে গুণ বা অবস্থা বোঝানো ([[다르다]] → [[다른 일]], [[좋다]] → [[좋은 연락]])।",
            "**[[얼마나]] + [মাত্রা]:** “কত [দীর্ঘ/বড়/দূর]” ([[얼마나 오래]] = কত দিন/কতক্ষণ)।",
            "**[[하나도]] + না-বোধক:** একটাও না ([[일이 하나도 없어요]])।"
          ]
        }
      ]
    },
    {
      "num": "৫",
      "tabLabel": "৫. জমজ ও উচ্চারণ",
      "title": "জমজ শব্দ, সম্মানসূচক রূপ ও উচ্চারণের ২টি গোল্ডেন রুল",
      "subtitle": "কনফিউজিং পেয়ার • সম্মানসূচক চেইন • লিসেনিং চিটকোড",
      "blocks": [
        {
          "type": "twins",
          "heading": "দেখতে প্রায় একই, কিন্তু অর্থ আলাদা (জমজ শব্দ):",
          "pairs": [
            {
              "aWord": "넣다",
              "aKey": "(ㅓ)",
              "aMean": "ভেতরে রাখা / ঢোকানো",
              "bWord": "놓다",
              "bKey": "(ㅗ)",
              "bMean": "ওপরে বা কোনো জায়গায় রাখা"
            },
            {
              "aWord": "채우다",
              "aKey": "(ㅊ)",
              "aMean": "ভরে দেওয়া",
              "bWord": "재우다",
              "bKey": "(ㅈ)",
              "bMean": "ঘুম পাড়ানো"
            }
          ]
        },
        {
          "type": "callout",
          "tone": "tip",
          "text": "👑 **নাউন থেকে সম্মানসূচক ভার্ব:** [[말]] (কথা — নাউন) → [[말하다]] (বলা) → সম্মানসূচক [[말씀하다]] → অনুরোধ [[말씀해 주세요]] *(যেহেতু {{말}} নাউন, তাই সরাসরি 말어 주세요 হয় না)*।"
        },
        {
          "type": "pronunciation",
          "heading": "🎧 শোনার সময় চেনার ২টি গোল্ডেন উচ্চারণ রুল:",
          "rules": [
            {
              "rule": "{{ㅎ}} বাচ্চিমের পরে স্বরবর্ণ এলে {{ㅎ}} চুপ থাকে:",
              "examples": [
                {
                  "ko": "넣어",
                  "sound": "[너어]"
                },
                {
                  "ko": "놓을까요",
                  "sound": "[노을까요]"
                }
              ]
            },
            {
              "rule": "{{ㅂ}} বাচ্চিমের পরে {{ㄴ}} এলে {{ㅂ}}-টা {{ㅁ}} (ম) হয়ে যায়:",
              "examples": [
                {
                  "ko": "합니다",
                  "sound": "[함니다]"
                },
                {
                  "ko": "싶습니다",
                  "sound": "[십씀니다]"
                },
                {
                  "ko": "있습니다",
                  "sound": "[있씀니다]"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

  // ===== 6. REGISTER LEVEL 1 INTO korean.js =====
  if (typeof window.GP_KR_REGISTER_LEVEL === 'function') {
    window.GP_KR_REGISTER_LEVEL(1, {
      title: 'SECTOR 04 // FIRST STEPS',
      stages: LV1_STAGES,
      rewardCard: {
        name: 'Vanessa Kirby',
        image: LV1_PHOTOS[0].file,
        rarity: 'MYTHIC • COSMIC TIER'
      },
      reviewSheet: LV1_REVIEW_SHEET
    });
  }

  // ===== 7. RENDER LEVEL 1 CUSTOM MARVEL COMMAND HUB =====
  function renderLv1Hub() {
    if (matchTimerId) { clearInterval(matchTimerId); matchTimerId = null; }
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (!body) return;

    var prog = readProgress();
    var doneList = getLv1DoneList(prog);
    var doneCount = doneList.length;
    var pct = Math.min(100, Math.round((doneCount / 10) * 100));
    var isCardUnlocked = !!(prog.unlocked_cards && prog.unlocked_cards['1']);
    var mood = resolveMood(pct);

    if (navR) {
      navR.innerHTML = ''
        + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'
        + '  <button id="lv1-sfx-btn" class="s4-mini-btn" onclick="window.gpLv1ToggleSfx()">' + (sfxEnabled ? '\uD83D\uDD0A SFX ON' : '\uD83D\uDD07 SFX OFF') + '</button>'
        + '  <button class="kr-back-btn" onclick="window.gpLv1ExitToMap()">&larr; 50-Level Map</button>'
        + '</div>';
    }

    // Visual mood metadata
    var moodMeta = {
      blue:    { code: 'PHASE I // BAXTER RETRO-BLUE',   accent: '#38bdf8', img: LV1_PHOTOS[0].file },
      emerald: { code: 'PHASE II // COSMIC FORCE SURGE', accent: '#10b981', img: LV1_PHOTOS[1].file },
      crimson: { code: 'PHASE III // MALICE ECLIPSE',    accent: '#f43f5e', img: LV1_PHOTOS[2].file }
    }[mood];

    // Cloak blur drops as missions are completed (18px -> 0px)
    var cloakBlur = isCardUnlocked ? 0 : Math.max(0, Math.round((1 - pct / 100) * 18));
    var cloakOpacity = isCardUnlocked ? 0 : Math.max(0.12, 1 - (pct / 100) * 0.88);

    // 10 segmented Force-Field power bars
    var segsHtml = '';
    for (var s = 0; s < 10; s++) {
      segsHtml += '<div class="s4-seg' + (doneList.indexOf(s) !== -1 ? ' lit' : '') + '"></div>';
    }

    // 4 Collectible Aesthetic Relics tied to Vanessa Kirby's Marvel looks
    var relics = [
      { req: 25, icon: '\uD83D\uDEE1\uFE0F', name: 'Baxter Suit 04' },
      { req: 50, icon: '\uD83C\uDF0A',       name: 'Tidal Barrier' },
      { req: 75, icon: '\uD83D\uDC9A',       name: 'Psionic Emerald' },
      { req: 100,icon: '\uD83D\uDD3A',       name: 'Malice Crimson' }
    ];
    var relicsHtml = relics.map(function (r) {
      var lit = pct >= r.req || isCardUnlocked;
      return '<div class="s4-relic' + (lit ? ' lit' : '') + '">'
        + '<span style="font-size:15px;">' + (lit ? r.icon : '\uD83D\uDD12') + '</span>'
        + '<div><div style="font-family:\'Orbitron\',sans-serif;font-size:10px;font-weight:800;">' + (lit ? esc(r.name) : ('RELIC ' + r.req + '%')) + '</div></div>'
        + '</div>';
    }).join('');

    // Build 10 Mission Cards
    var missionsHtml = LV1_STAGES.map(function (st, idx) {
      var cleared = doneList.indexOf(idx) !== -1;
      var gramTag = (st.grammar && st.grammar[0]) ? st.grammar[0].pattern : 'Review';
      return ''
        + '<div class="s4-mcard' + (cleared ? ' cleared' : '') + '" onclick="window.gpLv1OpenMission(' + idx + ')">'
        + '  <div style="display:flex;justify-content:space-between;align-items:center;">'
        + '    <span class="s4-mcode">' + esc(st.code) + ' // MISSION ' + (idx + 1) + '</span>'
        + '    <span style="font-family:\'Orbitron\',sans-serif;font-size:10px;font-weight:900;color:' + (cleared ? '#34d399' : '#94a3b8') + ';">' + (cleared ? '\u2713 CLEARED' : 'LAUNCH \u25B6') + '</span>'
        + '  </div>'
        + '  <div class="s4-mtitle">' + esc(st.title) + '</div>'
        + '  <div class="s4-msub">' + esc(st.subtitle) + '</div>'
        + '  <div class="s4-mchips">'
        + '    <span class="s4-chip">' + st.vocab.length + ' WORDS</span>'
        + '    <span class="s4-chip gram">' + esc(gramTag) + '</span>'
        + '  </div>'
        + '</div>';
    }).join('');

    // Capsule button logic
    var capsuleActionHtml = '';
    if (isCardUnlocked) {
      capsuleActionHtml = '<button class="s4-cta-btn" onclick="window.gpLv1OpenCardSlab(false)">\u2728 Inspect 3D Holo Card</button>'
        + '<button class="s4-ghost-btn" style="border-color:var(--s4-accent);color:#e0f2fe;" onclick="window.gpLv1OpenReviewSheet()">\uD83D\uDCD8 Level 1 Master Review</button>';
    } else if (pct >= 100) {
      capsuleActionHtml = '<button class="s4-cta-btn" onclick="window.gpLv1ClaimMythicCard()">\u26A1 SHATTER FIELD &amp; CLAIM!</button>';
    } else {
      capsuleActionHtml = ''
        + '<div style="font-family:\'Orbitron\',sans-serif;font-size:10px;color:#94a3b8;text-align:center;">CLOAK DISRUPTION: <strong style="color:var(--s4-accent);">' + pct + '%</strong></div>'
        + '<button class="s4-ghost-btn" onclick="window.gpLv1OpenCardSlab(true)">\uD83D\uDC41\uFE0F Preview 3D Card Slab</button>';
    }

    body.innerHTML = ''
      + '<div class="s4-root mood-' + mood + '">'
      + '  <canvas id="s4-canvas"></canvas>'
      + '  <div class="s4-scanlines"></div>'
      + '  <div class="s4-wrap">'
      + '    <div class="s4-tele-bar">'
      + '      <div class="s4-tele-left">'
      + '        <span class="s4-pulse-dot"></span>'
      + '        <span>SECTOR-04 // ' + moodMeta.code + '</span>'
      + '      </div>'
      + '      <div class="s4-mood-pills">'
      + '        <span style="font-size:10px;color:#64748b;font-family:\'Orbitron\',sans-serif;margin-right:2px;">SUIT UI:</span>'
      + '        <button class="s4-mini-btn' + (currentMood === 'blue' || (currentMood === 'auto' && mood === 'blue') ? ' active' : '') + '" onclick="window.gpLv1SetMood(\'blue\')">BAXTER BLUE</button>'
      + '        <button class="s4-mini-btn' + (currentMood === 'emerald' || (currentMood === 'auto' && mood === 'emerald') ? ' active' : '') + '" onclick="window.gpLv1SetMood(\'emerald\')">COSMIC FORCE</button>'
      + '        <button class="s4-mini-btn' + (currentMood === 'crimson' || (currentMood === 'auto' && mood === 'crimson') ? ' active' : '') + '" onclick="window.gpLv1SetMood(\'crimson\')">MALICE NOIR</button>'
      + '        <button class="s4-mini-btn" onclick="window.gpLv1OpenAllGrammar()">\uD83D\uDCD8 ALL 8 GRAMMAR</button>'
      + '        <button class="s4-mini-btn active" onclick="window.gpLv1OpenReviewSheet()">\uD83D\uDCDC MASTER REVIEW</button>'
      + '      </div>'
      + '    </div>'
      + '    <div class="s4-hero">'
      + '      <div class="s4-hero-watermark">' + svgFourEmblem(moodMeta.accent, 250) + '</div>'
      + '      <div>'
      + '        <div class="s4-kicker">' + svgFourEmblem(moodMeta.accent, 22) + ' <span>TOPIK 1급 &bull; LEVEL 01 &bull; FIRST STEPS</span></div>'
      + '        <h1 class="s4-h1">SECTOR 04: FORCE-FIELD PROTOCOL</h1>'
      + '        <p class="s4-sub">Master all <strong style="color:#fff;">102 Core Korean Words</strong> &amp; <strong style="color:#fde047;">8 Essential Grammar Rules</strong> across 10 tactical missions. Every cleared mission weakens the Invisibility Field until the exclusive <strong style="color:var(--s4-accent);">3-Variant Mythic Collectible Card</strong> shatters free.</p>'
      + '        <div class="s4-gauge-wrap">'
      + '          <div class="s4-gauge-head">'
      + '            <span style="color:#cbd5e1;">FORCE-FIELD BREACH PROGRESS</span>'
      + '            <span style="color:var(--s4-accent);">' + doneCount + ' / 10 MISSIONS (' + pct + '%)</span>'
      + '          </div>'
      + '          <div class="s4-seg-track">' + segsHtml + '</div>'
      + '          <div class="s4-relics">' + relicsHtml + '</div>'
      + '        </div>'
      + '      </div>'
      + '      <div class="s4-capsule">'
      + '        <div class="s4-capsule-art">'
      + '          <img src="' + esc(moodMeta.img) + '" alt="Sector 04 Collectible" style="filter:blur(' + cloakBlur + 'px) saturate(' + (isCardUnlocked ? '1.08' : '0.9') + ');transform:scale(' + (isCardUnlocked ? '1' : '1.08') + ');" onerror="this.style.display=\'none\';" />'
      + '          <div class="s4-cloak-veil" style="opacity:' + cloakOpacity + ';">'
      +              svgFourEmblem(moodMeta.accent, 66)
      + '            <div style="font-family:\'Orbitron\',sans-serif;font-size:11px;font-weight:900;letter-spacing:1.6px;color:#fff;margin-top:10px;">' + (pct >= 100 ? 'FIELD BREACHED' : 'CLOAKED CARD #001') + '</div>'
      + '            <div style="font-size:11px;color:#cbd5e1;margin-top:4px;">' + (pct >= 100 ? 'Ready to Claim' : ('Clear ' + (10 - doneCount) + ' more missions')) + '</div>'
      + '          </div>'
      + '        </div>'
      + '        <div class="s4-capsule-foot">' + capsuleActionHtml + '</div>'
      + '      </div>'
      + '    </div>'
      + '    <div class="s4-sec-title">'
      + '      <span>TACTICAL MISSION MATRIX // 102 WORDS + 8 GRAMMAR</span>'
      + '      <span style="font-size:11px;color:#94a3b8;font-family:\'Rajdhani\',sans-serif;">5 Interactive Game Modes Inside Every Mission</span>'
      + '    </div>'
      + '    <div class="s4-missions">' + missionsHtml + '</div>'
      + '  </div>'
      + '</div>';

    startCanvas(mood);
  }

  window.gpLv1SetMood = function (m) {
    SFX.click();
    currentMood = m;
    renderLv1Hub();
  };

  window.gpLv1ExitToMap = function () {
    SFX.click();
    stopCanvas();
    if (matchTimerId) { clearInterval(matchTimerId); matchTimerId = null; }
    if (typeof window.gpKrSwitchView === 'function') window.gpKrSwitchView('map');
  };

  window.gpLv1OpenReviewSheet = function () {
    SFX.click();
    stopCanvas();
    if (matchTimerId) { clearInterval(matchTimerId); matchTimerId = null; }
    if (typeof window.gpKrOpenReviewSheet === 'function') {
      window.gpKrOpenReviewSheet(1, 'level');
    }
  };

  // ===== 8. MISSION GAMEPLAY ARENA (5 MODES) =====
  window.gpLv1OpenMission = function (idx) {
    SFX.click();
    lv1StageIdx = idx;
    lv1Mode = 'anki';
    initAnkiForStage(idx);
    renderLv1Study();
  };

  function initAnkiForStage(idx) {
    var st = LV1_STAGES[idx];
    lv1Queue = st.vocab.map(function (v, i) {
      return Object.assign({ id: 'lv1_s' + idx + '_w' + i }, v);
    });
    lv1Pos = 0;
    lv1Flipped = false;
  }

  function initMatchGame(idx) {
    var st = LV1_STAGES[idx];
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
    var st = LV1_STAGES[idx];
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

  window.gpLv1SetMode = function (mode) {
    SFX.click();
    if (matchTimerId) { clearInterval(matchTimerId); matchTimerId = null; }
    lv1Mode = mode;
    if (mode === 'anki') initAnkiForStage(lv1StageIdx);
    else if (mode === 'match') initMatchGame(lv1StageIdx);
    else if (mode === 'blitz') initQuizGame(lv1StageIdx, false);
    else if (mode === 'radar') initQuizGame(lv1StageIdx, true);
    renderLv1Study();
  };

  function renderLv1Study() {
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (!body) return;

    var prog = readProgress();
    var pct = Math.min(100, Math.round((getLv1DoneList(prog).length / 10) * 100));
    var mood = resolveMood(pct);
    var st = LV1_STAGES[lv1StageIdx];

    var ttsModeLabel = (typeof window.gpKrGetTtsMode === 'function')
      ? window.gpKrGetTtsMode().toUpperCase()
      : 'AUTO';
    if (navR) {
      navR.innerHTML = ''
        + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'
        + '  <button id="lv1-tts-btn" class="s4-mini-btn" title="Switch Korean Voice Engine (AUTO / MP3 / OS)" onclick="window.gpLv1CycleVoice()">\uD83D\uDDE3\uFE0F VOICE: ' + ttsModeLabel + '</button>'
        + '  <button id="lv1-sfx-btn" class="s4-mini-btn" onclick="window.gpLv1ToggleSfx()">' + (sfxEnabled ? '\uD83D\uDD0A SFX ON' : '\uD83D\uDD07 SFX OFF') + '</button>'
        + '  <button class="kr-back-btn" onclick="window.gpLv1BackToHub()">&larr; Sector 04 Hub</button>'
        + '</div>';
    }

    var modeBar = ''
      + '<div class="s4-mode-bar">'
      + '  <button class="s4-mode-btn' + (lv1Mode === 'anki' ? ' active' : '') + '" onclick="window.gpLv1SetMode(\'anki\')">\u26A1 HOLO-ANKI</button>'
      + '  <button class="s4-mode-btn' + (lv1Mode === 'match' ? ' active' : '') + '" onclick="window.gpLv1SetMode(\'match\')">\uD83D\uDEE1\uFE0F FIELD MATCH</button>'
      + '  <button class="s4-mode-btn' + (lv1Mode === 'blitz' ? ' active' : '') + '" onclick="window.gpLv1SetMode(\'blitz\')">\uD83C\uDFAF BLITZ QUIZ</button>'
      + '  <button class="s4-mode-btn' + (lv1Mode === 'radar' ? ' active' : '') + '" onclick="window.gpLv1SetMode(\'radar\')">\uD83C\uDFA7 SONIC RADAR</button>'
      + '  <button class="s4-mode-btn' + (lv1Mode === 'grammar' ? ' active' : '') + '" onclick="window.gpLv1SetMode(\'grammar\')">\uD83D\uDCD8 GRAMMAR</button>'
      + '</div>';

    var innerContent = '';
    if (lv1Mode === 'anki') innerContent = buildHoloAnkiHtml();
    else if (lv1Mode === 'match') innerContent = buildMatchHtml();
    else if (lv1Mode === 'blitz' || lv1Mode === 'radar') innerContent = buildQuizHtml(lv1Mode === 'radar');
    else innerContent = buildGrammarCodexHtml(st.grammar || []);

    body.innerHTML = ''
      + '<div class="s4-root mood-' + mood + '">'
      + '  <canvas id="s4-canvas"></canvas>'
      + '  <div class="s4-scanlines"></div>'
      + '  <div class="s4-wrap">'
      + '    <div class="s4-study-shell">'
      + '      <div class="s4-tele-bar">'
      + '        <div class="s4-tele-left"><span class="s4-pulse-dot"></span><span>' + esc(st.code) + ' &bull; ' + esc(st.title) + '</span></div>'
      + '        <span style="font-size:12px;color:#cbd5e1;font-weight:700;">' + esc(st.subtitle) + '</span>'
      + '      </div>'
      +        modeBar
      +        innerContent
      + '    </div>'
      + '  </div>'
      + '</div>';

    startCanvas(mood);
  }

  window.gpLv1BackToHub = function () {
    SFX.click();
    if (matchTimerId) { clearInterval(matchTimerId); matchTimerId = null; }
    renderLv1Hub();
  };

  // --- MODE 1: HOLO-ANKI 3D FLIP DECK ---
  function buildHoloAnkiHtml() {
    if (lv1Pos >= lv1Queue.length) {
      return ''
        + '<div class="s4-gram-card" style="text-align:center;">'
        + '  <div style="font-size:44px;margin-bottom:8px;">\u26A1</div>'
        + '  <h2 style="font-family:\'Orbitron\',sans-serif;font-size:22px;color:#34d399;margin-bottom:8px;">ANKI DECK SYNCHRONIZED!</h2>'
        + '  <p style="font-size:14px;color:#cbd5e1;margin-bottom:18px;">All ' + LV1_STAGES[lv1StageIdx].vocab.length + ' words loaded into your Anki SRS memory. Test yourself in Field Match or Blitz Quiz, or mark Mission Cleared now!</p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + '    <button class="s4-cta-btn" style="width:auto;padding:12px 22px;" onclick="window.gpLv1SetMode(\'match\')">Play Field Match &rarr;</button>'
        + '    <button class="s4-cta-btn" style="width:auto;padding:12px 22px;background:linear-gradient(90deg,#10b981,#67e8f9);" onclick="window.gpLv1ClearMission()">\u2713 Complete Mission ' + (lv1StageIdx + 1) + '</button>'
        + '  </div>'
        + '</div>';
    }

    var card = lv1Queue[lv1Pos];
    return ''
      + '<div style="display:flex;justify-content:space-between;align-items:center;font-family:\'Orbitron\',sans-serif;font-size:11px;color:#94a3b8;">'
      + '  <span>CARD ' + (lv1Pos + 1) + ' / ' + lv1Queue.length + '</span>'
      + '  <button class="s4-mini-btn" onclick="window.gpLv1ToggleRom()">' + (lv1ShowRom ? 'ROMANIZATION: ON' : 'ROMANIZATION: OFF') + '</button>'
      + '</div>'
      + '<div class="s4-flip-scene">'
      + '  <div id="s4-flip-inner" class="s4-flip-inner' + (lv1Flipped ? ' flipped' : '') + '" onclick="window.gpLv1Flip(event)">'
      + '    <div class="s4-flip-face s4-flip-front">'
      + '      <div style="font-family:\'Orbitron\',sans-serif;font-size:10px;letter-spacing:2px;color:var(--s4-accent);margin-bottom:14px;">KOREAN SIGNAL // TAP CARD TO FLIP</div>'
      + '      <div class="s4-ko-word">' + esc(card.ko) + '</div>'
      + (lv1ShowRom ? '<div style="font-size:15px;color:#94a3b8;margin-top:6px;">[ ' + esc(card.rom) + ' ]</div>' : '')
      + '      <div style="position:absolute;bottom:14px;font-size:11px;color:#64748b;font-family:\'Orbitron\',sans-serif;">TAP CARD TO REVEAL</div>'
      + '    </div>'
      + '    <div class="s4-flip-face s4-flip-back">'
      + '      <div style="font-family:\'Noto Sans KR\',sans-serif;font-size:26px;font-weight:900;color:#fff;">' + esc(card.ko) + '</div>'
      + '      <div class="s4-bn-word">' + esc(card.bn) + '</div>'
      + '      <div class="s4-en-word">' + esc(card.en) + '</div>'
      + '      <div class="s4-ex-box" onclick="event.stopPropagation()">'
      + '        <div>'
      + '          <div style="font-family:\'Noto Sans KR\',sans-serif;font-size:15px;font-weight:700;color:#fff;">' + esc(card.ex) + '</div>'
      + '          <div style="font-size:12px;color:#94a3b8;margin-top:4px;">' + esc(card.exTrans) + '</div>'
      + '        </div>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>'
      + '<div class="s4-audio-dock">'
      + '  <button type="button" class="s4-speak-pill" onclick="window.gpKrSpeak(\'' + esc(card.ko) + '\', event)">\uD83D\uDD0A PRONOUNCE WORD</button>'
      + (lv1Flipped && card.ex ? ('  <button type="button" class="s4-speak-pill" style="border-color:#fde047;color:#fef08a;" onclick="window.gpKrSpeak(\'' + esc(card.ex) + '\', event)">\uD83D\uDD0A LISTEN SENTENCE</button>') : '')
      + '</div>'
      + (lv1Flipped
          ? '<div class="s4-srs-row">'
            + '  <button class="s4-srs-btn" style="background:linear-gradient(135deg,#dc2626,#991b1b);" onclick="window.gpLv1RateAnki(0)">AGAIN<small>Repeat now</small></button>'
            + '  <button class="s4-srs-btn" style="background:linear-gradient(135deg,#d97706,#92400e);" onclick="window.gpLv1RateAnki(1)">HARD<small>12 hrs</small></button>'
            + '  <button class="s4-srs-btn" style="background:linear-gradient(135deg,#059669,#065f46);" onclick="window.gpLv1RateAnki(2)">GOOD<small>2 days</small></button>'
            + '  <button class="s4-srs-btn" style="background:linear-gradient(135deg,#0284c7,#1d4ed8);" onclick="window.gpLv1RateAnki(3)">EASY<small>5 days</small></button>'
            + '</div>'
          : '<div style="text-align:center;"><button class="s4-cta-btn" style="max-width:280px;" onclick="window.gpLv1Flip()">REVEAL MEANING</button></div>');
  }

  window.gpLv1ToggleRom = function () {
    SFX.click();
    lv1ShowRom = !lv1ShowRom;
    renderLv1Study();
  };

  window.gpLv1CycleVoice = function () {
    SFX.click();
    var mode = (typeof window.gpKrCycleTtsMode === 'function') ? window.gpKrCycleTtsMode() : 'auto';
    var btn = document.getElementById('lv1-tts-btn');
    if (btn) btn.textContent = '\uD83D\uDDE3\uFE0F VOICE: ' + mode.toUpperCase();
    // Play a quick sample word so user immediately hears the active voice engine
    if (typeof window.gpKrSpeak === 'function') {
      window.gpKrSpeak('\uC548\uB155\uD558\uC138\uC694');
    }
  };

  window.gpLv1Flip = function (ev) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('button, .s4-ex-box')) return;
    SFX.flip();
    lv1Flipped = !lv1Flipped;
    var card = lv1Queue[lv1Pos];
    if (lv1Flipped && card && typeof window.gpKrSpeak === 'function') {
      window.gpKrSpeak(card.ko);
    }
    renderLv1Study();
  };

  window.gpLv1RateAnki = function (q) {
    var card = lv1Queue[lv1Pos];
    if (!card) return;
    if (q === 0) SFX.miss(); else SFX.hit(q + 1);

    var prog = readProgress();
    var prev = (prog.srs && prog.srs[card.id]) || { intervalDays: 0, reps: 0 };
    var nextDays = (q === 0) ? 0 : (q === 1 ? 0.5 : (q === 2 ? (prev.intervalDays ? Math.min(30, Math.round(prev.intervalDays * 2)) : 2) : (prev.intervalDays ? Math.min(45, Math.round(prev.intervalDays * 2.8)) : 5)));

    if (q === 0) lv1Queue.push(card);

    prog.srs = prog.srs || {};
    prog.srs[card.id] = {
      ko: card.ko, en: card.en, bn: card.bn, rom: card.rom, ex: card.ex, exTrans: card.exTrans,
      intervalDays: nextDays, reps: (prev.reps || 0) + 1, dueAt: Date.now() + Math.round(nextDays * 86400000)
    };
    writeProgress(prog, q === 0 ? 2 : 8);

    lv1Pos++;
    lv1Flipped = false;
    renderLv1Study();
  };

  // --- MODE 2: FORCE-FIELD MATCH (SPEED PAIR-LINKING GAME) ---
  function buildMatchHtml() {
    var st = LV1_STAGES[lv1StageIdx];
    var totalWaves = Math.ceil(st.vocab.length / 5);

    if (matchWave >= totalWaves) {
      var secs = Math.max(1, Math.round((Date.now() - matchStartTs) / 1000));
      return ''
        + '<div class="s4-gram-card" style="text-align:center;">'
        + '  <div style="font-size:44px;margin-bottom:8px;">\uD83D\uDEE1\uFE0F</div>'
        + '  <h2 style="font-family:\'Orbitron\',sans-serif;font-size:22px;color:#34d399;">FORCE-FIELD LOCKED IN ' + secs + 's!</h2>'
        + '  <p style="font-size:14px;color:#cbd5e1;margin:8px 0 18px;">Max Combo: <strong style="color:#fde047;">x' + matchMaxCombo + '</strong> &bull; Errors: <strong>' + matchErrors + '</strong></p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + '    <button class="s4-cta-btn" style="width:auto;padding:12px 24px;" onclick="window.gpLv1ClearMission()">\u2713 Clear Mission ' + (lv1StageIdx + 1) + ' (+60 XP)</button>'
        + '    <button class="s4-ghost-btn" style="width:auto;padding:12px 20px;" onclick="window.gpLv1SetMode(\'match\')">Play Faster Again</button>'
        + '  </div>'
        + '</div>';
    }

    var leftHtml = matchPairs.left.map(function (w) {
      var isDone = !!matchMatched[w.ko];
      var isSel = matchLeftSel === w.ko;
      return '<button class="s4-tile ko' + (isDone ? ' matched' : (isSel ? ' selected' : '')) + '" onclick="window.gpLv1MatchLeft(\'' + esc(w.ko) + '\')">' + esc(w.ko) + '</button>';
    }).join('');

    var rightHtml = matchPairs.right.map(function (w, idx) {
      var isDone = !!matchMatched[w.ko];
      return '<button id="s4-mr-' + idx + '" class="s4-tile' + (isDone ? ' matched' : '') + '" onclick="window.gpLv1MatchRight(\'' + esc(w.ko) + '\',' + idx + ')">'
        + '<div style="font-family:\'Noto Sans Bengali\',sans-serif;font-size:15px;">' + esc(w.bn) + '</div>'
        + '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + esc(w.en) + '</div>'
        + '</button>';
    }).join('');

    return ''
      + '<div class="s4-match-hud">'
      + '  <span>WAVE <strong style="color:var(--s4-accent);">' + (matchWave + 1) + ' / ' + totalWaves + '</strong></span>'
      + '  <span>COMBO <strong style="color:#fde047;">x' + matchCombo + '</strong></span>'
      + '  <span style="font-family:\'Rajdhani\',sans-serif;font-size:13px;color:#cbd5e1;">Left Korean \u2192 Right Meaning</span>'
      + '</div>'
      + '<div class="s4-match-grid">'
      + '  <div class="s4-match-col">' + leftHtml + '</div>'
      + '  <div class="s4-match-col">' + rightHtml + '</div>'
      + '</div>';
  }

  window.gpLv1MatchLeft = function (ko) {
    if (matchMatched[ko]) return;
    SFX.click();
    matchLeftSel = ko;
    if (typeof window.gpKrSpeak === 'function') window.gpKrSpeak(ko);
    renderLv1Study();
  };

  window.gpLv1MatchRight = function (ko, idx) {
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
        var st = LV1_STAGES[lv1StageIdx];
        if (matchWave < Math.ceil(st.vocab.length / 5)) {
          loadMatchWave(st.vocab, matchWave);
        } else {
          SFX.clear();
        }
      }
      renderLv1Study();
    } else {
      matchCombo = 0;
      matchErrors++;
      SFX.miss();
      var el = document.getElementById('s4-mr-' + idx);
      if (el) {
        el.classList.add('wrong');
        setTimeout(function () { el.classList.remove('wrong'); }, 350);
      }
    }
  };

  // --- MODE 3 & 4: TACTICAL BLITZ & SONIC RADAR ---
  function buildQuizHtml(isRadar) {
    if (quizHP <= 0) {
      return ''
        + '<div class="s4-gram-card" style="text-align:center;border-color:#f43f5e;">'
        + '  <div style="font-size:44px;margin-bottom:8px;">\uD83D\uDCA5</div>'
        + '  <h2 style="font-family:\'Orbitron\',sans-serif;font-size:22px;color:#f43f5e;">SHIELD DEPLETED!</h2>'
        + '  <p style="font-size:14px;color:#cbd5e1;margin:8px 0 18px;">Score: ' + quizScore + ' / ' + quizList.length + ' &bull; Best Combo: x' + quizBestCombo + '</p>'
        + '  <button class="s4-cta-btn" style="max-width:260px;" onclick="window.gpLv1SetMode(\'' + (isRadar ? 'radar' : 'blitz') + '\')">RECHARGE &amp; RETRY</button>'
        + '</div>';
    }

    if (quizIdx >= quizList.length) {
      var pct = Math.round((quizScore / quizList.length) * 100);
      var passed = pct >= 70;
      return ''
        + '<div class="s4-gram-card" style="text-align:center;border-color:' + (passed ? '#10b981' : '#f59e0b') + ';">'
        + '  <div style="font-size:44px;margin-bottom:8px;">' + (passed ? '\uD83C\uDFC6' : '\uD83D\uDD25') + '</div>'
        + '  <h2 style="font-family:\'Orbitron\',sans-serif;font-size:24px;color:#fff;">ACCURACY: ' + pct + '% (' + quizScore + '/' + quizList.length + ')</h2>'
        + '  <p style="font-size:14px;color:#cbd5e1;margin:8px 0 18px;">Best Combo: <strong style="color:#fde047;">x' + quizBestCombo + '</strong> &bull; Remaining Shields: ' + quizHP + '/3</p>'
        + '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">'
        + (passed ? '<button class="s4-cta-btn" style="width:auto;padding:12px 24px;" onclick="window.gpLv1ClearMission()">\u2713 CLAIM MISSION CLEAR!</button>' : '')
        + '    <button class="s4-ghost-btn" style="width:auto;padding:12px 20px;" onclick="window.gpLv1SetMode(\'' + (isRadar ? 'radar' : 'blitz') + '\')">Play Again</button>'
        + '  </div>'
        + '</div>';
    }

    var q = quizList[quizIdx];
    var hearts = '';
    for (var h = 0; h < 3; h++) hearts += (h < quizHP ? '\uD83D\uDEE1\uFE0F' : '\u26AB');

    if (isRadar) {
      setTimeout(function () { if (typeof window.gpKrSpeak === 'function') window.gpKrSpeak(q.target.ko); }, 150);
    }

    var keys = ['A', 'B', 'C', 'D'];
    var optsHtml = q.opts.map(function (o, i) {
      var text = isRadar
        ? ('<span style="font-family:\'Noto Sans KR\',sans-serif;font-size:19px;margin-right:8px;">' + esc(o.ko) + '</span> <span style="font-size:13px;color:#94a3b8;">' + esc(o.bn) + '</span>')
        : ('<span style="font-family:\'Noto Sans Bengali\',sans-serif;">' + esc(o.bn) + '</span> <span style="font-size:13px;color:#94a3b8;margin-left:6px;">(' + esc(o.en) + ')</span>');
      return '<button id="s4-qopt-' + i + '" class="s4-opt" onclick="window.gpLv1AnswerQuiz(' + i + ')"><span class="s4-opt-key">' + keys[i] + '</span><span>' + text + '</span></button>';
    }).join('');

    return ''
      + '<div class="s4-match-hud">'
      + '  <span>TARGET <strong style="color:var(--s4-accent);">' + (quizIdx + 1) + ' / ' + quizList.length + '</strong></span>'
      + '  <span>SHIELDS ' + hearts + '</span>'
      + '  <span>COMBO <strong style="color:#fde047;">x' + quizCombo + '</strong></span>'
      + '</div>'
      + '<div class="s4-gram-card" style="text-align:center;padding:24px;">'
      + (isRadar
          ? '<div style="font-family:\'Orbitron\',sans-serif;font-size:11px;letter-spacing:2px;color:var(--s4-accent);margin-bottom:6px;">SONIC INTERCEPT // IDENTIFY VOICE SIGNAL</div>'
            + '<div class="s4-radar-box"><div class="s4-radar-ring"></div><div class="s4-radar-ring r2"></div><button class="s4-radar-core" onclick="window.gpKrSpeak(\'' + esc(q.target.ko) + '\')">\uD83D\uDD0A</button></div>'
          : '<div style="font-family:\'Orbitron\',sans-serif;font-size:11px;letter-spacing:2px;color:var(--s4-accent);margin-bottom:8px;">DECODE KOREAN SIGNAL</div>'
            + '<div class="s4-ko-word">' + esc(q.target.ko) + '</div>'
            + '<button class="kr-tts-btn" style="margin-top:10px;" onclick="window.gpKrSpeak(\'' + esc(q.target.ko) + '\')">\uD83D\uDD0A AUDIO</button>')
      + '</div>'
      + '<div style="display:flex;flex-direction:column;gap:10px;">' + optsHtml + '</div>';
  }

  window.gpLv1AnswerQuiz = function (optIdx) {
    if (quizBusy) return;
    quizBusy = true;
    var q = quizList[quizIdx];
    var picked = q.opts[optIdx];
    var right = picked && picked.ko === q.target.ko;

    for (var i = 0; i < q.opts.length; i++) {
      var b = document.getElementById('s4-qopt-' + i);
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
      renderLv1Study();
    }, 820);
  };

  // --- MODE 5: GRAMMAR CODEX + INTERACTIVE FILL-IN-THE-BLANK DRILL ---
  function buildGrammarCodexHtml(gramList) {
    if (!gramList || gramList.length === 0) {
      return '<div class="s4-gram-card"><p style="color:#94a3b8;">No grammar entries here.</p></div>';
    }
    return gramList.map(function (g, gIdx) {
      var exHtml = (g.examples || []).map(function (ex) {
        return '<div class="s4-ex-box" style="max-width:none;margin-top:10px;">'
          + '<div><div style="font-family:\'Noto Sans KR\',sans-serif;font-size:16px;font-weight:800;color:#fff;">' + esc(ex.ko) + '</div>'
          + '<div style="font-size:13px;color:#cbd5e1;margin-top:3px;">' + esc(ex.trans) + '</div></div>'
          + '<button class="kr-tts-btn" style="margin:0;flex-shrink:0;" onclick="window.gpKrSpeak(\'' + esc(ex.ko) + '\', event)">\uD83D\uDD0A</button>'
          + '</div>';
      }).join('');

      var drillHtml = '';
      if (g.drill) {
        var dOpts = g.drill.opts.map(function (o, oi) {
          return '<button id="s4-gd-' + gIdx + '-' + oi + '" class="s4-opt" style="padding:11px 14px;font-size:14px;" onclick="window.gpLv1CheckDrill(' + gIdx + ',' + oi + ',' + g.drill.ans + ',\'' + esc(g.drill.hint) + '\')">'
            + '<span class="s4-opt-key">' + (oi + 1) + '</span><span style="font-family:\'Noto Sans KR\',sans-serif;">' + esc(o) + '</span></button>';
        }).join('');
        drillHtml = ''
          + '<div style="margin-top:18px;padding-top:16px;border-top:1px dashed rgba(255,255,255,0.16);">'
          + '  <div style="font-family:\'Orbitron\',sans-serif;font-size:10px;letter-spacing:1.5px;color:#fde047;margin-bottom:6px;">\u26A1 INTERACTIVE GRAMMAR CHECK</div>'
          + '  <div style="font-family:\'Noto Sans KR\',sans-serif;font-size:17px;font-weight:800;color:#fff;margin-bottom:10px;">' + esc(g.drill.q) + '</div>'
          + '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;">' + dOpts + '</div>'
          + '  <div id="s4-gd-msg-' + gIdx + '" style="margin-top:10px;font-size:13px;font-weight:700;min-height:20px;"></div>'
          + '</div>';
      }

      return ''
        + '<div class="s4-gram-card">'
        + '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">'
        + '    <span style="font-family:\'Orbitron\',sans-serif;font-size:10px;letter-spacing:1.5px;color:var(--s4-accent);">GRAMMAR PROTOCOL #' + esc(g.num) + '</span>'
        + '    <span style="font-size:12px;color:#fde047;font-weight:700;">উচ্চারণ: ' + esc(g.pron) + '</span>'
        + '  </div>'
        + '  <div style="font-family:\'Noto Sans KR\',sans-serif;font-size:28px;font-weight:900;color:#fff;margin-top:6px;">' + esc(g.pattern) + '</div>'
        + '  <div style="font-size:15px;color:#e2e8f0;margin-top:8px;line-height:1.6;">' + esc(g.explain) + '</div>'
        +    exHtml
        +    drillHtml
        + '</div>';
    }).join('');
  }

  window.gpLv1CheckDrill = function (gIdx, picked, ans, hint) {
    var msg = document.getElementById('s4-gd-msg-' + gIdx);
    for (var i = 0; i < 4; i++) {
      var b = document.getElementById('s4-gd-' + gIdx + '-' + i);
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

  window.gpLv1OpenAllGrammar = function () {
    SFX.click();
    var allG = [];
    for (var i = 0; i < 8; i++) {
      if (LV1_STAGES[i].grammar && LV1_STAGES[i].grammar[0]) allG.push(LV1_STAGES[i].grammar[0]);
    }
    var body = document.getElementById('kr-body');
    var navR = document.getElementById('kr-nav-right');
    if (navR) {
      navR.innerHTML = '<button class="kr-back-btn" onclick="window.gpLv1BackToHub()">&larr; Sector 04 Hub</button>';
    }
    if (!body) return;
    var prog = readProgress();
    var mood = resolveMood(Math.min(100, Math.round((getLv1DoneList(prog).length / 10) * 100)));
    body.innerHTML = ''
      + '<div class="s4-root mood-' + mood + '">'
      + '  <canvas id="s4-canvas"></canvas>'
      + '  <div class="s4-scanlines"></div>'
      + '  <div class="s4-wrap">'
      + '    <div class="s4-study-shell">'
      + '      <div class="s4-tele-bar"><div class="s4-tele-left"><span class="s4-pulse-dot"></span><span>LEVEL 1 // COMPLETE 8-GRAMMAR CODEX</span></div></div>'
      +        buildGrammarCodexHtml(allG)
      + '    </div>'
      + '  </div>'
      + '</div>';
    startCanvas(mood);
  };

  // --- CLEAR MISSION & AUTO-TRIGGER 100% FORCE-FIELD SHATTER ---
  window.gpLv1ClearMission = function () {
    var prog = readProgress();
    prog.stages_done = prog.stages_done || {};
    prog.stages_done['1'] = prog.stages_done['1'] || [];
    var already = prog.stages_done['1'].indexOf(lv1StageIdx) !== -1;
    if (!already) {
      prog.stages_done['1'].push(lv1StageIdx);
      writeProgress(prog, 60);
      SFX.clear();
    } else {
      SFX.click();
    }

    if (prog.stages_done['1'].length >= 10 && (!prog.unlocked_cards || !prog.unlocked_cards['1'])) {
      window.gpLv1ClaimMythicCard();
    } else {
      renderLv1Hub();
    }
  };

  window.gpLv1ClaimMythicCard = function () {
    SFX.shatter();
    var shock = document.createElement('div');
    shock.className = 's4-shock';
    document.body.appendChild(shock);
    setTimeout(function () { shock.remove(); }, 950);

    var prog = readProgress();
    prog.unlocked_cards = prog.unlocked_cards || {};
    prog.unlocked_cards['1'] = {
      name: 'Vanessa Kirby',
      image: LV1_PHOTOS[0].file,
      rarity: 'MYTHIC • COSMIC TIER',
      unlockedAt: new Date().toISOString()
    };
    if ((prog.unlocked_level || 1) < 2) prog.unlocked_level = 2;
    writeProgress(prog, 250);

    setTimeout(function () {
      renderLv1Hub();
      window.gpLv1OpenCardSlab(false);
    }, 350);
  };

  // ===== 9. EXCLUSIVE 3D HOLOGRAPHIC COLLECTIBLE CARD VIEWER =====
  function ensureCardModal() {
    if (document.getElementById('s4-card-modal')) return;
    var modal = document.createElement('div');
    modal.id = 's4-card-modal';
    modal.onclick = function (e) { if (e.target === modal) window.gpLv1CloseCardSlab(); };
    document.body.appendChild(modal);
  }

  window.gpLv1OpenCardSlab = function (isPreview) {
    SFX.click();
    ensureCardModal();
    cardBackShown = false;
    renderCardSlabModal(!!isPreview);
    var m = document.getElementById('s4-card-modal');
    if (m) m.classList.add('open');
  };

  window.gpLv1CloseCardSlab = function () {
    SFX.click();
    var m = document.getElementById('s4-card-modal');
    if (m) m.classList.remove('open');
  };

  window.gpLv1SelectArt = function (idx, isPreview) {
    SFX.click();
    cardVariantIdx = idx;
    cardBackShown = false;
    renderCardSlabModal(isPreview);
  };

  window.gpLv1FlipSlab = function () {
    SFX.flip();
    cardBackShown = !cardBackShown;
    var c = document.getElementById('s4-holo-card');
    if (c) c.classList.toggle('is-flipped', cardBackShown);
  };

  function bindHoloTilt() {
    var card = document.getElementById('s4-holo-card');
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
    var modal = document.getElementById('s4-card-modal');
    if (!modal) return;
    var art = LV1_PHOTOS[cardVariantIdx] || LV1_PHOTOS[0];
    var prog = readProgress();
    var cardRecord = prog.unlocked_cards && prog.unlocked_cards['1'];
    var unlocked = !!cardRecord;
    var accentHex = art.theme === 'emerald' ? '#10b981' : (art.theme === 'crimson' ? '#f43f5e' : '#38bdf8');
    var dateStr = (cardRecord && cardRecord.unlockedAt)
      ? new Date(cardRecord.unlockedAt).toLocaleDateString()
      : 'IN PROGRESS';

    var variantBtns = [0, 1, 2].map(function (vi) {
      var v = LV1_PHOTOS[vi];
      return '<button class="s4-var-btn' + (cardVariantIdx === vi ? ' active' : '') + '" onclick="window.gpLv1SelectArt(' + vi + ',' + (isPreview ? 'true' : 'false') + ')">' + esc(v.tag) + '</button>';
    }).join('');

    var lookbookHtml = LV1_PHOTOS.map(function (p, i) {
      return '<div class="s4-lb-thumb' + (cardVariantIdx === i ? ' active' : '') + '" title="' + esc(p.tag) + '" onclick="window.gpLv1SelectArt(' + i + ',' + (isPreview ? 'true' : 'false') + ')">'
        + '<img src="' + esc(p.file) + '" alt="' + esc(p.tag) + '" onerror="this.style.opacity=0.2;" />'
        + '</div>';
    }).join('');

    modal.innerHTML = ''
      + '<div class="s4-slab-layout">'
      + '  <div class="s4-holo-stage">'
      + '    <div id="s4-holo-card" class="s4-holo-card v-' + art.theme + (cardBackShown ? ' is-flipped' : '') + '" onclick="window.gpLv1FlipSlab()">'
      + '      <div class="s4-slab-face">'
      + '        <div class="s4-slab-inner">'
      + '          <img class="s4-slab-photo" src="' + esc(art.file) + '" alt="Vanessa Kirby" onerror="this.src=\'https://placehold.co/640x940/041026/38bdf8?text=Upload+' + encodeURIComponent(art.file.replace('./', '')) + '\'" />'
      + '          <div class="s4-foil-rainbow"></div>'
      + '          <div class="s4-foil-glare"></div>'
      + '          <div class="s4-card-top-plate">'
      + '            <span style="font-family:\'Orbitron\',sans-serif;font-size:9px;font-weight:900;letter-spacing:1.2px;color:#fff;">ISSUE #001 // 050</span>'
      + '            <span style="font-family:\'Orbitron\',sans-serif;font-size:9px;font-weight:900;color:' + accentHex + ';">MYTHIC COSMIC</span>'
      + '          </div>'
      + '          <div class="s4-card-emblem">' + svgFourEmblem(accentHex, 44) + '</div>'
      + '          <div class="s4-card-bot-plate">'
      + '            <div style="font-family:\'Orbitron\',sans-serif;font-size:9px;letter-spacing:1.6px;color:' + accentHex + ';font-weight:800;">' + esc(art.sub) + '</div>'
      + '            <div style="font-family:\'Orbitron\',sans-serif;font-size:21px;font-weight:900;color:#fff;letter-spacing:0.8px;margin-top:2px;">VANESSA KIRBY</div>'
      + '            <div class="s4-card-stats">'
      + '              <div class="s4-cstat"><b>' + art.stats[0] + '</b><span>FORCE</span></div>'
      + '              <div class="s4-cstat"><b>' + art.stats[1] + '</b><span>AURA</span></div>'
      + '              <div class="s4-cstat"><b>' + art.stats[2] + '</b><span>MASTERY</span></div>'
      + '            </div>'
      + '          </div>'
      + '        </div>'
      + '      </div>'
      + '      <div class="s4-slab-face s4-slab-back">'
      + '        <div class="s4-back-inner">'
      + '          <div>'
      + '            <div style="font-family:\'Orbitron\',sans-serif;font-size:10px;letter-spacing:2px;color:' + accentHex + ';">GOONPIGS ARCHIVE // AUTHENTICATED</div>'
      + '            <div style="margin:16px auto;width:84px;">' + svgFourEmblem(accentHex, 84) + '</div>'
      + '            <div style="font-family:\'Orbitron\',sans-serif;font-size:19px;font-weight:900;color:#fff;">VANESSA KIRBY</div>'
      + '            <div style="font-size:12px;color:#94a3b8;margin-top:4px;">SECTOR 04 // FIRST STEPS EDITION</div>'
      + '          </div>'
      + '          <div style="background:rgba(2,6,18,0.8);border:1px solid rgba(255,255,255,0.14);padding:12px;text-align:left;font-size:12px;line-height:1.7;color:#cbd5e1;">'
      + '            <div><strong style="color:#fff;">CLASS:</strong> TOPIK 1급 — Level 01 Collectible</div>'
      + '            <div><strong style="color:#fff;">WORDS SEALED:</strong> 102 Core Interview &amp; Ops Words</div>'
      + '            <div><strong style="color:#fff;">GRAMMAR:</strong> 8 Essential Protocols</div>'
      + '            <div><strong style="color:#fff;">STATUS:</strong> ' + (unlocked ? ('<span style="color:#34d399;">UNLOCKED (' + dateStr + ')</span>') : '<span style="color:#fbbf24;">PREVIEW MODE (CLEAR 10/10 TO CLAIM)</span>') + '</div>'
      + '          </div>'
      + '          <div style="font-family:\'Orbitron\',sans-serif;font-size:9px;letter-spacing:1.6px;color:#64748b;">TAP CARD TO FLIP FRONT &bull; MOVE CURSOR FOR 3D FOIL</div>'
      + '        </div>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '  <div class="s4-collector-panel">'
      + '    <div style="display:flex;justify-content:space-between;align-items:center;">'
      + '      <div>'
      + '        <div style="font-family:\'Orbitron\',sans-serif;font-size:10px;letter-spacing:2px;color:' + accentHex + ';">COLLECTIBLE CARD SLAB #001</div>'
      + '        <h2 style="font-family:\'Orbitron\',sans-serif;font-size:22px;color:#fff;margin-top:3px;">VANESSA KIRBY</h2>'
      + '      </div>'
      + '      <button class="s4-mini-btn" onclick="window.gpLv1CloseCardSlab()">\u2715 CLOSE</button>'
      + '    </div>'
      + '    <p style="font-size:13px;color:#94a3b8;line-height:1.5;">Move your mouse or finger across the card for live <strong style="color:#fff;">3D Holographic Foil</strong> refraction. Tap the card to flip and view the engraved Collector Dossier.</p>'
      + '    <div>'
      + '      <div style="font-family:\'Orbitron\',sans-serif;font-size:10px;letter-spacing:1.4px;color:#cbd5e1;margin-bottom:8px;">SIGNATURE HOLO VARIANTS</div>'
      + '      <div class="s4-var-row">' + variantBtns + '</div>'
      + '    </div>'
      + '    <div>'
      + '      <div style="font-family:\'Orbitron\',sans-serif;font-size:10px;letter-spacing:1.4px;color:#cbd5e1;margin-bottom:8px;">FULL 10-PHOTO COLLECTOR GALLERY</div>'
      + '      <div class="s4-lookbook">' + lookbookHtml + '</div>'
      + '    </div>'
      + '    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">'
      + '      <button class="s4-cta-btn" style="flex:1;" onclick="window.gpLv1FlipSlab()">\uD83D\uDD04 Flip Card Front / Back</button>'
      + '      <button class="s4-ghost-btn" style="flex:1;" onclick="window.gpLv1CloseCardSlab()">Back to Missions</button>'
      + '    </div>'
      + '  </div>'
      + '</div>';

    bindHoloTilt();
  }

  // ===== 10. HOOK CLEANLY INTO korean.js =====
  var origClickNode = window.gpKrClickNode;
  window.gpKrClickNode = function (lvl) {
    if (lvl === 1) {
      SFX.click();
      renderLv1Hub();
      return;
    }
    if (typeof origClickNode === 'function') origClickNode(lvl);
  };

  var origInspectCard = window.gpKrInspectCard;
  window.gpKrInspectCard = function (lvl) {
    if (lvl === 1) {
      window.gpLv1OpenCardSlab(false);
      return;
    }
    if (typeof origInspectCard === 'function') origInspectCard(lvl);
  };

  var origSwitchView = window.gpKrSwitchView;
  window.gpKrSwitchView = function (view) {
    stopCanvas();
    if (matchTimerId) { clearInterval(matchTimerId); matchTimerId = null; }
    if (typeof origSwitchView === 'function') origSwitchView(view);
  };

  var origCloseKorean = window.gpCloseKorean;
  window.gpCloseKorean = function () {
    stopCanvas();
    if (matchTimerId) { clearInterval(matchTimerId); matchTimerId = null; }
    window.gpLv1CloseCardSlab();
    if (typeof origCloseKorean === 'function') origCloseKorean();
  };
})();
