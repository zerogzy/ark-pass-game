(function () {
  'use strict';
  const DATA = {
  "PRODUCTS": {
    "nuomi": {
      "name": "糯米",
      "glyph": "糯",
      "color": "#f2e7cf",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 1,
      "processTo": "nuomi_g"
    },
    "tomato": {
      "name": "番茄",
      "glyph": "番",
      "color": "#ffd6cc",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 1,
      "processTo": "tomato_g"
    },
    "cane": {
      "name": "脆蔗",
      "glyph": "蔗",
      "color": "#deefd0",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 1,
      "processTo": "cane_g"
    },
    "corn": {
      "name": "玉米",
      "glyph": "玉",
      "color": "#f7e8ae",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 1,
      "processTo": "corn_g"
    },
    "potato": {
      "name": "土豆",
      "glyph": "豆",
      "color": "#ecdcc2",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 2,
      "processTo": "potato_g"
    },
    "gourd": {
      "name": "白瓜",
      "glyph": "瓜",
      "color": "#dcefe3",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 2,
      "processTo": "gourd_g"
    },
    "chili": {
      "name": "红椒",
      "glyph": "椒",
      "color": "#ffd2c1",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 2,
      "processTo": "chili_g"
    },
    "rice": {
      "name": "金石稻",
      "glyph": "稻",
      "color": "#f4e0a2",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 2,
      "processTo": "rice_g"
    },
    "ginseng": {
      "name": "琼叶参",
      "glyph": "参",
      "color": "#e5def6",
      "kind": "crop",
      "kindLabel": "原料",
      "sell": 3,
      "processTo": "ginseng_g"
    },
    "egg": {
      "name": "鸡蛋",
      "glyph": "蛋",
      "color": "#fff2cf",
      "kind": "ranch",
      "kindLabel": "原料",
      "sell": 3,
      "processTo": "egg_g"
    },
    "milk": {
      "name": "牛奶",
      "glyph": "奶",
      "color": "#f6f1ea",
      "kind": "ranch",
      "kindLabel": "原料",
      "sell": 4,
      "processTo": "milk_g"
    },
    "wool": {
      "name": "羊毛",
      "glyph": "毛",
      "color": "#eee6da",
      "kind": "ranch",
      "kindLabel": "原料",
      "sell": 4,
      "processTo": null
    },
    "honey": {
      "name": "蜂蜜",
      "glyph": "蜜",
      "color": "#f8df9e",
      "kind": "ranch",
      "kindLabel": "原料",
      "sell": 5,
      "processTo": "honey_g"
    },
    "scale": {
      "name": "鳞肉",
      "glyph": "鳞",
      "color": "#cfe3ee",
      "kind": "fish",
      "kindLabel": "原料",
      "sell": 6,
      "processTo": "scale_g"
    },
    "pearl": {
      "name": "珍珠",
      "glyph": "珠",
      "color": "#e8e2f4",
      "kind": "fish",
      "kindLabel": "原料",
      "sell": 12,
      "processTo": "pearl_g"
    },
    "nuomi_g": {
      "name": "糯米粉",
      "glyph": "粉",
      "color": "#f7efdd",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 2
    },
    "tomato_g": {
      "name": "番茄酱",
      "glyph": "酱",
      "color": "#ffcdc0",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 2
    },
    "cane_g": {
      "name": "蔗糖",
      "glyph": "糖",
      "color": "#e8f2d8",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 2
    },
    "corn_g": {
      "name": "玉米面",
      "glyph": "面",
      "color": "#f8ecc0",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 2
    },
    "potato_g": {
      "name": "土豆粉",
      "glyph": "粉",
      "color": "#f0e2cc",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 3
    },
    "gourd_g": {
      "name": "瓜丝",
      "glyph": "丝",
      "color": "#e2f2e8",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 3
    },
    "chili_g": {
      "name": "椒末",
      "glyph": "末",
      "color": "#ffd8c8",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 3
    },
    "rice_g": {
      "name": "面粉",
      "glyph": "面",
      "color": "#f6e8be",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 3
    },
    "ginseng_g": {
      "name": "参粉",
      "glyph": "粉",
      "color": "#eae2f7",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 5
    },
    "egg_g": {
      "name": "蛋液",
      "glyph": "液",
      "color": "#fff6da",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 4
    },
    "milk_g": {
      "name": "奶酥",
      "glyph": "酥",
      "color": "#f8f3ec",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 5
    },
    "honey_g": {
      "name": "蜜浆",
      "glyph": "浆",
      "color": "#fae4ac",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 6
    },
    "scale_g": {
      "name": "鱼片",
      "glyph": "片",
      "color": "#d6e8f2",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 8
    },
    "pearl_g": {
      "name": "珍珠粉",
      "glyph": "珠",
      "color": "#ece7f6",
      "kind": "processed",
      "kindLabel": "加工",
      "sell": 15
    }
  },
  "QUALITY": {
    "levels": [
      {
        "id": "plain",
        "name": "普通",
        "chance": 70,
        "bonusPct": 0
      },
      {
        "id": "fine",
        "name": "精良",
        "chance": 22,
        "bonusPct": 15
      },
      {
        "id": "premium",
        "name": "优质",
        "chance": 8,
        "bonusPct": 35
      }
    ],
    "mutant": {
      "name": "变异",
      "chance": 8,
      "extraPct": 20
    }
  },
  "PROCESSING": {
    "ratioRaw": 1,
    "ratioOut": 1,
    "unitTimeMs": 4000,
    "maxJobs": 12
  },
  "CROPS": [
    {
      "id": "nuomi",
      "level": 1,
      "cost": 4,
      "growMs": 120000,
      "yield": 10,
      "xp": 6
    },
    {
      "id": "tomato",
      "level": 1,
      "cost": 5,
      "growMs": 150000,
      "yield": 10,
      "xp": 7
    },
    {
      "id": "cane",
      "level": 1,
      "cost": 5,
      "growMs": 180000,
      "yield": 8,
      "xp": 7
    },
    {
      "id": "corn",
      "level": 1,
      "cost": 6,
      "growMs": 240000,
      "yield": 12,
      "xp": 8
    },
    {
      "id": "potato",
      "level": 2,
      "cost": 6,
      "growMs": 360000,
      "yield": 9,
      "xp": 10
    },
    {
      "id": "gourd",
      "level": 3,
      "cost": 7,
      "growMs": 480000,
      "yield": 8,
      "xp": 12
    },
    {
      "id": "chili",
      "level": 3,
      "cost": 8,
      "growMs": 600000,
      "yield": 6,
      "xp": 14
    },
    {
      "id": "rice",
      "level": 4,
      "cost": 14,
      "growMs": 900000,
      "yield": 12,
      "xp": 20
    },
    {
      "id": "ginseng",
      "level": 5,
      "cost": 34,
      "growMs": 1200000,
      "yield": 4,
      "xp": 24
    }
  ],
  "ANIMALS": [
    {
      "id": "hen",
      "level": 1,
      "price": 40,
      "feed": 10,
      "cycleMs": 28000,
      "product": "egg",
      "yield": 2,
      "xp": 7,
      "tag": "蛋品",
      "desc": "芦花鸡 · 每天一枚小确幸"
    },
    {
      "id": "cow",
      "level": 1,
      "price": 80,
      "feed": 20,
      "cycleMs": 55000,
      "product": "milk",
      "yield": 2,
      "xp": 12,
      "tag": "乳品",
      "desc": "荷斯坦奶牛 · 慢慢产好奶"
    },
    {
      "id": "sheep",
      "level": 2,
      "price": 60,
      "feed": 10,
      "cycleMs": 45000,
      "product": "wool",
      "yield": 2,
      "xp": 10,
      "tag": "毛纺",
      "desc": "湖羊 · 一身软绵绵"
    },
    {
      "id": "bee",
      "level": 4,
      "price": 160,
      "feed": 10,
      "cycleMs": 40000,
      "product": "honey",
      "yield": 2,
      "xp": 11,
      "tag": "蜂产",
      "desc": "蜂箱 · 替花传信"
    }
  ],
  "SPECIES": [
    {
      "id": "carp",
      "name": "青鲤",
      "level": 1,
      "fryCost": 18,
      "growMs": 50000,
      "yield": {
        "scale": 2
      },
      "xp": 8,
      "tag": "清甜",
      "desc": "青鲤 · 耐养，适合起步"
    },
    {
      "id": "perch",
      "name": "河鲈",
      "level": 2,
      "fryCost": 30,
      "growMs": 65000,
      "yield": {
        "scale": 3
      },
      "xp": 12,
      "tag": "紧实",
      "desc": "河鲈 · 肉厚，客栈常客"
    },
    {
      "id": "koi",
      "name": "锦鲤",
      "level": 3,
      "fryCost": 45,
      "growMs": 80000,
      "yield": {
        "scale": 1,
        "pearl": 1
      },
      "xp": 16,
      "tag": "珍稀",
      "desc": "锦鲤 · 偶得珍珠，贵客最爱"
    }
  ],
  "DISHES": [
    {
      "id": "nuomilianggao",
      "name": "糯米凉糕",
      "cat": "甜品",
      "price": 48,
      "weight": 100,
      "need": {
        "nuomi_g": 6,
        "milk_g": 1
      }
    },
    {
      "id": "cornjuice",
      "name": "玉米汁",
      "cat": "饮品",
      "price": 34,
      "weight": 100,
      "need": {
        "corn_g": 6
      },
      "drink": true
    },
    {
      "id": "canejuice",
      "name": "瓶装脆蔗汁",
      "cat": "饮品",
      "price": 34,
      "weight": 100,
      "need": {
        "cane_g": 6
      },
      "drink": true
    },
    {
      "id": "fanqiechaodan",
      "name": "番茄炒蛋",
      "cat": "菜肴",
      "price": 46,
      "weight": 100,
      "need": {
        "tomato_g": 6,
        "egg_g": 2
      }
    },
    {
      "id": "hongjiaotudou",
      "name": "红椒土豆丝",
      "cat": "菜肴",
      "price": 54,
      "weight": 90,
      "need": {
        "chili_g": 3,
        "potato_g": 6
      }
    },
    {
      "id": "xiangjianlinrou",
      "name": "香煎鳞肉",
      "cat": "菜肴",
      "price": 66,
      "weight": 70,
      "need": {
        "scale_g": 2
      }
    },
    {
      "id": "shouganmian",
      "name": "手擀素面",
      "cat": "主食",
      "price": 46,
      "weight": 100,
      "need": {
        "rice_g": 6
      }
    },
    {
      "id": "shouzhuafan",
      "name": "手抓饭",
      "cat": "主食",
      "price": 62,
      "weight": 85,
      "need": {
        "rice_g": 6,
        "corn_g": 3
      }
    },
    {
      "id": "linroushuijiao",
      "name": "鳞肉水饺",
      "cat": "主食",
      "price": 74,
      "weight": 70,
      "need": {
        "rice_g": 6,
        "scale_g": 1
      }
    },
    {
      "id": "suanlatang",
      "name": "酸辣汤",
      "cat": "汤羹",
      "price": 58,
      "weight": 85,
      "need": {
        "chili_g": 3,
        "gourd_g": 3,
        "potato_g": 3
      }
    },
    {
      "id": "baiguawanzi",
      "name": "白瓜肉丸汤",
      "cat": "汤羹",
      "price": 70,
      "weight": 70,
      "need": {
        "gourd_g": 6,
        "scale_g": 1
      }
    },
    {
      "id": "zhenzhulianggao",
      "name": "珍珠糯米糕",
      "cat": "甜品",
      "price": 84,
      "weight": 45,
      "need": {
        "nuomi_g": 6,
        "pearl_g": 1
      }
    },
    {
      "id": "mutantnuomici",
      "name": "变异糯米糍",
      "cat": "甜品",
      "price": 128,
      "weight": 30,
      "special": true,
      "need": {
        "nuomi_g": 6
      },
      "needMutant": {
        "nuomi": 2
      }
    },
    {
      "id": "mutantzhenzhu",
      "name": "露凝珍珠盏",
      "cat": "甜品",
      "price": 168,
      "weight": 25,
      "special": true,
      "need": {
        "pearl_g": 1,
        "nuomi_g": 3
      },
      "needMutant": {
        "pearl": 1
      }
    },
    {
      "id": "wugunaicha",
      "name": "五谷奶茶",
      "cat": "饮品",
      "price": 52,
      "weight": 100,
      "need": {
        "milk_g": 2,
        "nuomi_g": 3
      },
      "drink": true
    },
    {
      "id": "fanqieyin",
      "name": "鲜番茄饮",
      "cat": "饮品",
      "price": 38,
      "weight": 100,
      "need": {
        "tomato_g": 4
      },
      "drink": true
    },
    {
      "id": "fengmiyin",
      "name": "蜂蜜甜饮",
      "cat": "饮品",
      "price": 56,
      "weight": 85,
      "need": {
        "honey_g": 3
      },
      "drink": true
    },
    {
      "id": "renshencha",
      "name": "人参清茶",
      "cat": "饮品",
      "price": 78,
      "weight": 60,
      "need": {
        "ginseng_g": 2
      },
      "drink": true
    }
  ],
  "CUSTOMERS": [
    {
      "id": "yifeng",
      "name": "伊冯",
      "img": "./assets/customers/yifeng.webp",
      "tone": "#f0cc83"
    },
    {
      "id": "peilika",
      "name": "佩丽卡",
      "img": "./assets/customers/peilika.webp",
      "tone": "#a7c6bd"
    },
    {
      "id": "laiwanting",
      "name": "莱万汀",
      "img": "./assets/customers/laiwanting.webp",
      "tone": "#d78b74"
    }
  ],
  "INITIAL_ORDERS": [],
  "RATINGS": [
    {
      "need": 0,
      "name": "开张"
    },
    {
      "need": 60,
      "name": "糖盐相配"
    },
    {
      "need": 160,
      "name": "舌上清流"
    },
    {
      "need": 340,
      "name": "谷山面海"
    },
    {
      "need": 640,
      "name": "五味俱全"
    },
    {
      "need": 1100,
      "name": "满堂彩"
    },
    {
      "need": 1800,
      "name": "缘缘庄传说"
    }
  ],
  "LEVELS": {
    "farm": [
      0,
      60,
      150,
      300,
      520,
      800,
      1150,
      1600,
      2200,
      3000
    ],
    "ranch": [
      0,
      40,
      110,
      200,
      330,
      500,
      720,
      1000
    ],
    "pond": [
      0,
      30,
      80,
      150,
      250,
      400,
      600
    ]
  },
  "TASK_POOL": [
    {
      "key": "harvest",
      "label": "收成田间",
      "detail": "收获 5 次作物",
      "target": 5,
      "difficulty": 1,
      "tone": "farm"
    },
    {
      "key": "plant",
      "label": "播新种子",
      "detail": "播种 6 次",
      "target": 6,
      "difficulty": 1,
      "tone": "farm"
    },
    {
      "key": "care",
      "label": "田间照应",
      "detail": "处理 3 次田间问题",
      "target": 3,
      "difficulty": 1,
      "tone": "farm"
    },
    {
      "key": "fertilize",
      "label": "催一催熟",
      "detail": "施肥 2 次",
      "target": 2,
      "difficulty": 1,
      "tone": "farm"
    },
    {
      "key": "ranch",
      "label": "照看牧场",
      "detail": "收取 3 次畜产",
      "target": 3,
      "difficulty": 1,
      "tone": "ranch"
    },
    {
      "key": "feed",
      "label": "添草加料",
      "detail": "喂食 4 次",
      "target": 4,
      "difficulty": 1,
      "tone": "ranch"
    },
    {
      "key": "clean",
      "label": "清扫栏舍",
      "detail": "清扫 2 次畜栏",
      "target": 2,
      "difficulty": 1,
      "tone": "ranch"
    },
    {
      "key": "pond",
      "label": "起网鱼塘",
      "detail": "捕捞 2 次鱼获",
      "target": 2,
      "difficulty": 1,
      "tone": "pond"
    },
    {
      "key": "feedpond",
      "label": "撒食增氧",
      "detail": "撒食或增氧 3 次",
      "target": 3,
      "difficulty": 1,
      "tone": "pond"
    },
    {
      "key": "inn",
      "label": "招呼来客",
      "detail": "上菜 3 次",
      "target": 3,
      "difficulty": 1,
      "tone": "inn"
    },
    {
      "key": "servefast",
      "label": "手快心细",
      "detail": "在客人耐心过半前上菜 2 次",
      "target": 2,
      "difficulty": 2,
      "tone": "inn"
    },
    {
      "key": "process",
      "label": "备好食材",
      "detail": "加工 10 份材料",
      "target": 10,
      "difficulty": 2,
      "tone": "inn"
    },
    {
      "key": "sell",
      "label": "仓廪流通",
      "detail": "出售 15 份产物",
      "target": 15,
      "difficulty": 2,
      "tone": "farm"
    },
    {
      "key": "batch",
      "label": "满堂迎客",
      "detail": "完成 1 轮营业接待",
      "target": 1,
      "difficulty": 3,
      "tone": "inn"
    }
  ],
  "SEASONS": [
    {
      "id": "spring",
      "name": "春",
      "cropPct": 10,
      "animalPct": 0,
      "rarePct": 2,
      "desc": "春生 · 苗壮"
    },
    {
      "id": "summer",
      "name": "夏",
      "cropPct": 5,
      "animalPct": -5,
      "rarePct": 0,
      "desc": "夏长 · 雨勤"
    },
    {
      "id": "autumn",
      "name": "秋",
      "cropPct": 15,
      "animalPct": 5,
      "rarePct": 3,
      "desc": "秋收 · 仓实"
    },
    {
      "id": "winter",
      "name": "冬",
      "cropPct": -10,
      "animalPct": 10,
      "rarePct": 5,
      "desc": "冬藏 · 畜肥"
    }
  ],
  "WEATHERS": [
    {
      "id": "sunny",
      "name": "晴",
      "cropPct": 5,
      "animalPct": 0,
      "rarePct": 0,
      "desc": "日头正好"
    },
    {
      "id": "rain",
      "name": "雨",
      "cropPct": 10,
      "animalPct": -5,
      "rarePct": 0,
      "desc": "雨水丰足"
    },
    {
      "id": "wind",
      "name": "风",
      "cropPct": -8,
      "animalPct": 0,
      "rarePct": 0,
      "desc": "风大收成少"
    },
    {
      "id": "snow",
      "name": "雪",
      "cropPct": -10,
      "animalPct": 5,
      "rarePct": 3,
      "desc": "雪盖三层被"
    },
    {
      "id": "fog",
      "name": "雾",
      "cropPct": 0,
      "animalPct": -5,
      "rarePct": 6,
      "desc": "雾里出奇珍"
    },
    {
      "id": "hail",
      "name": "雹",
      "cropPct": -15,
      "animalPct": -5,
      "rarePct": -3,
      "desc": "冰雹伤苗"
    }
  ],
  "TASKS": [
    {
      "key": "crop",
      "label": "收成田间",
      "detail": "收获 5 次作物",
      "target": 5,
      "tone": "farm"
    },
    {
      "key": "ranch",
      "label": "照看牧场",
      "detail": "收取 3 次畜产",
      "target": 3,
      "tone": "ranch"
    },
    {
      "key": "pond",
      "label": "起网鱼塘",
      "detail": "捕捞 2 次鱼获",
      "target": 2,
      "tone": "pond"
    },
    {
      "key": "inn",
      "label": "招呼来客",
      "detail": "上菜 3 次",
      "target": 3,
      "tone": "inn"
    }
  ],
  "WORLD": {
    "year": 1,
    "season": "冬",
    "month": "冬月",
    "day": "十八",
    "weather": "晴 · 薄霜",
    "motto": "霜落下来，灶火就亮起来。"
  },
  "UPGRADES": {
    "field": [
      {
        "level": 1,
        "needLevel": 2,
        "cost": 300,
        "timeMs": 60000,
        "yieldPct": 5,
        "rarePct": 1
      },
      {
        "level": 2,
        "needLevel": 3,
        "cost": 600,
        "timeMs": 120000,
        "yieldPct": 10,
        "rarePct": 2
      },
      {
        "level": 3,
        "needLevel": 4,
        "cost": 1200,
        "timeMs": 240000,
        "yieldPct": 15,
        "rarePct": 4
      },
      {
        "level": 4,
        "needLevel": 5,
        "cost": 2400,
        "timeMs": 480000,
        "yieldPct": 25,
        "rarePct": 6
      },
      {
        "level": 5,
        "needLevel": 6,
        "cost": 4800,
        "timeMs": 900000,
        "yieldPct": 40,
        "rarePct": 10
      }
    ],
    "ranch": [
      {
        "level": 1,
        "needLevel": 2,
        "cost": 250,
        "timeMs": 60000,
        "yieldPct": 5,
        "rarePct": 1
      },
      {
        "level": 2,
        "needLevel": 3,
        "cost": 500,
        "timeMs": 120000,
        "yieldPct": 10,
        "rarePct": 2
      },
      {
        "level": 3,
        "needLevel": 4,
        "cost": 1000,
        "timeMs": 240000,
        "yieldPct": 15,
        "rarePct": 4
      },
      {
        "level": 4,
        "needLevel": 5,
        "cost": 2000,
        "timeMs": 480000,
        "yieldPct": 25,
        "rarePct": 6
      },
      {
        "level": 5,
        "needLevel": 6,
        "cost": 4000,
        "timeMs": 900000,
        "yieldPct": 40,
        "rarePct": 10
      }
    ],
    "pond": [
      {
        "level": 1,
        "needLevel": 2,
        "cost": 250,
        "timeMs": 60000,
        "yieldPct": 5,
        "rarePct": 1
      },
      {
        "level": 2,
        "needLevel": 3,
        "cost": 500,
        "timeMs": 120000,
        "yieldPct": 10,
        "rarePct": 2
      },
      {
        "level": 3,
        "needLevel": 4,
        "cost": 1000,
        "timeMs": 240000,
        "yieldPct": 15,
        "rarePct": 4
      },
      {
        "level": 4,
        "needLevel": 5,
        "cost": 2000,
        "timeMs": 480000,
        "yieldPct": 25,
        "rarePct": 6
      },
      {
        "level": 5,
        "needLevel": 6,
        "cost": 4000,
        "timeMs": 900000,
        "yieldPct": 40,
        "rarePct": 10
      }
    ],
    "inn": [
      {
        "level": 1,
        "needRating": 1,
        "cost": 400,
        "timeMs": 90000,
        "slots": 4,
        "patiencePct": 10,
        "tipPct": 5,
        "gourmetPct": 5
      },
      {
        "level": 2,
        "needRating": 2,
        "cost": 900,
        "timeMs": 180000,
        "slots": 4,
        "patiencePct": 20,
        "tipPct": 10,
        "gourmetPct": 10
      },
      {
        "level": 3,
        "needRating": 3,
        "cost": 1800,
        "timeMs": 300000,
        "slots": 5,
        "patiencePct": 30,
        "tipPct": 15,
        "gourmetPct": 15
      },
      {
        "level": 4,
        "needRating": 4,
        "cost": 3600,
        "timeMs": 600000,
        "slots": 5,
        "patiencePct": 40,
        "tipPct": 20,
        "gourmetPct": 20
      },
      {
        "level": 5,
        "needRating": 5,
        "cost": 7200,
        "timeMs": 900000,
        "slots": 6,
        "patiencePct": 50,
        "tipPct": 25,
        "gourmetPct": 25
      }
    ]
  },
  "EXPAND": {
    "plot": {
      "prices": [
        200,
        400,
        800,
        1200,
        1600,
        2000
      ],
      "needLevels": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "buildMs": 30000
    },
    "pen": {
      "prices": [
        250,
        500
      ],
      "needLevels": [
        2,
        3
      ],
      "buildMs": 30000
    },
    "pond": {
      "prices": [
        300,
        600
      ],
      "needLevels": [
        3,
        4
      ],
      "buildMs": 30000
    }
  },
  "INN": {
    "batchMin": 10,
    "batchMax": 15,
    "slots": 3,
    "patienceMs": 60000,
    "eatMs": 5000,
    "nextGuestMs": 2800,
    "tipBasePct": 10,
    "tipMaxPct": 30,
    "gourmetChance": 12,
    "prefChance": 35,
    "minDishesToOpen": 5,
    "sameDishCapRatio": 0.35,
    "sameDishCapMin": 3,
    "drinkChance": 65
  },
  "CONFIG": {
    "initialPlots": 6,
    "maxPlots": 12,
    "maxPens": 6,
    "maxPonds": 5,
    "startYuan": 500,
    "plotPrices": [
      200,
      400,
      800,
      1200,
      1600,
      2000
    ],
    "penCount": 4,
    "pondCount": 3,
    "patienceMs": 60000,
    "eatMs": 5000,
    "nextGuestMs": 2800,
    "fertilizerCost": 10,
    "mutationChance": 8,
    "issueChance": 0.45,
    "feedBatchMs": 25000,
    "waterTickMs": 25000,
    "oxygenCost": 2,
    "feedPondCost": 3,
    "dailyReward": 80,
    "taskResetHour": 4,
    "seasonDays": 7,
    "initialInventory": {
      "nuomi": 6,
      "tomato": 6,
      "corn": 4,
      "milk": 1,
      "egg": 2,
      "scale": 2
    }
  },
  "FRIEND_RULES": {
    "maxVisitors": 3,
    "stealMinPct": 5,
    "stealMaxPct": 10,
    "maxBlessingLayers": 3,
    "maxBlessingPctPerLayer": 10,
    "inboxLimit": 100
  },
  "MERCHANT": {
    "intervalMs": 300000,
    "durationMs": 180000,
    "stockPerOffer": 30,
    "minOffers": 3,
    "maxOffers": 4,
    "pricePctMin": 140,
    "pricePctMax": 230
  }
};
  function byId(list, id) { for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function getLevel(xp, thresholds) { let level = 1; for (let i = 0; i < thresholds.length; i++) if (Number(xp) >= thresholds[i]) level = i + 1; return level; }
  function getRating(rep) {
    let index = 0;
    for (let i = 0; i < DATA.RATINGS.length; i++) if (Number(rep) >= DATA.RATINGS[i].need) index = i;
    const current = DATA.RATINGS[index];
    const next = DATA.RATINGS[index + 1] || null;
    const progress = next ? Math.min(1, Math.max(0, (Number(rep) - current.need) / (next.need - current.need))) : 1;
    const span = next ? (next.need - current.need) : 400;
    const signedProgress = next ? (Number(rep) - current.need) / span : (Number(rep) >= current.need ? 1 : -1);
    return { index, name: current.name, next: next ? next.name : '已臻化境', progress, signedProgress };
  }
  function productName(id) { return DATA.PRODUCTS[id] ? DATA.PRODUCTS[id].name : id; }
  window.YYZ_DATA = Object.assign(DATA, { byId, getLevel, getRating, productName });
})();
