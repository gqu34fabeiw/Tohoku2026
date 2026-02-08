// 行程資料（修訂版・含經緯度）
const itinerary = [
  {
    day: 1,
    title: "桃園 → 青森",
    subtitle: "出發與市區初探",
    locations: [
      { time: "07:00", name: "家", desc: "前往桃園機場第二航廈", lat: 25.0330, lng: 121.5654, type: "transport" },
      { time: "10:00", name: "桃園機場第二航廈", desc: "長榮 BR122", lat: 25.0777, lng: 121.2328, type: "transport" },
      { time: "14:30", name: "青森機場", desc: "抵達青森", lat: 40.7347, lng: 140.6908, type: "spot" },
      { time: "16:05", name: "青森機場巴士", desc: "巴士前往青森車站（¥980）", lat: 40.7347, lng: 140.6908, type: "transport" },
      { time: "16:50", name: "青森車站", desc: "市區交通樞紐", lat: 40.8270, lng: 140.7347, type: "spot" },
      { time: "17:10", name: "青森大和ROYNET飯店", desc: "Check-in 14:00", lat: 40.8259, lng: 140.7358, type: "hotel" },
      { time: "18:00", name: "A-FACTORY", desc: "伴手禮與散步", lat: 40.8282, lng: 140.7350, type: "spot" },
      { time: "18:40", name: "睡魔之家", desc: "睡魔展覽（¥620）", lat: 40.8287, lng: 140.7369, type: "spot" },
      { time: "19:00", name: "青森大福丸", desc: "晚餐", lat: 40.8264, lng: 140.7352, type: "food" }
    ]
  },
  {
    day: 2,
    title: "八甲田山・十和田湖・奧入瀨溪",
    subtitle: "雪景與自然",
    locations: [
      { time: "07:30", name: "青森魚菜市場", desc: "早餐", lat: 40.8253, lng: 140.7342, type: "food" },
      { time: "08:00", name: "Nippon Rent-a-Car 青森站東口", desc: "取車", lat: 40.8267, lng: 140.7364, type: "transport" },
      { time: "09:45", name: "八甲田山纜車", desc: "樹冰纜車（¥2000）", lat: 40.7950, lng: 140.6969, type: "spot" },
      { time: "13:00", name: "十和田湖", desc: "湖畔散步", lat: 40.4956, lng: 140.8721, type: "spot" },
      { time: "15:30", name: "星野奧入瀨溪飯店", desc: "溫泉飯店", lat: 40.4295, lng: 140.8283, type: "hotel" },
      { time: "18:15", name: "星野奧入瀨溪 Buffet", desc: "晚餐", lat: 40.4295, lng: 140.8283, type: "food" },
      { time: "20:00", name: "夜間冰瀑導覽", desc: "西館2F 溪流BASE", lat: 40.4292, lng: 140.8281, type: "spot" }
    ]
  },
  {
    day: 3,
    title: "奧入瀨溪 → 青森 → 盛岡",
    subtitle: "自然與藝術",
    locations: [
      { time: "07:30", name: "星野奧入瀨溪 Buffet", desc: "早餐", lat: 40.4295, lng: 140.8283, type: "food" },
      { time: "08:50", name: "十和田湖開運自然漫步", desc: "導覽行程", lat: 40.4956, lng: 140.8721, type: "spot" },
      { time: "12:30", name: "青森美術館", desc: "藝術參觀（¥700）", lat: 40.8220, lng: 140.6949, type: "spot" },
      { time: "14:30", name: "三內丸山遺跡", desc: "史前遺跡（¥400）", lat: 40.8114, lng: 140.6896, type: "spot" },
      { time: "17:22", name: "新青森站", desc: "新幹線", lat: 40.8136, lng: 140.7445, type: "transport" },
      { time: "18:10", name: "盛岡車站", desc: "抵達盛岡", lat: 39.7019, lng: 141.1366, type: "spot" },
      { time: "18:30", name: "Richmond Hotel 盛岡站前", desc: "住宿", lat: 39.7026, lng: 141.1386, type: "hotel" },
      { time: "19:00", name: "Himawari 喫茶店", desc: "晚餐", lat: 39.7038, lng: 141.1407, type: "food" }
    ]
  },
  {
    day: 4,
    title: "盛岡市區",
    subtitle: "歷史散策",
    locations: [
      { time: "08:00", name: "福田麵包", desc: "早餐", lat: 39.7056, lng: 141.1422, type: "food" },
      { time: "09:30", name: "岩手銀行赤煉瓦館", desc: "歷史建築（¥300）", lat: 39.7031, lng: 141.1495, type: "spot" },
      { time: "10:30", name: "啄木・賢治青春館", desc: "文學館", lat: 39.7025, lng: 141.1490, type: "spot" },
      { time: "11:30", name: "盛岡城跡公園", desc: "散步", lat: 39.7014, lng: 141.1511, type: "spot" },
      { time: "12:30", name: "盛岡八幡宮", desc: "參拜", lat: 39.6949, lng: 141.1592, type: "spot" },
      { time: "14:17", name: "盛岡車站", desc: "前往仙台", lat: 39.7019, lng: 141.1366, type: "transport" }
    ]
  },
  {
    day: 5,
    title: "松島・鹽竈",
    subtitle: "海景與神社",
    locations: [
      { time: "09:00", name: "松島海岸", desc: "松島觀光", lat: 38.4066, lng: 141.0677, type: "spot" },
      { time: "09:30", name: "福浦島", desc: "環島（¥200）", lat: 38.4062, lng: 141.0638, type: "spot" },
      { time: "12:00", name: "瑞巖寺", desc: "國寶寺院（¥700）", lat: 38.4079, lng: 141.0664, type: "spot" },
      { time: "14:00", name: "松島遊船 → 塩釜", desc: "芭蕉航線", lat: 38.4066, lng: 141.0677, type: "transport" },
      { time: "15:00", name: "鹽竈神社", desc: "參拜", lat: 38.3031, lng: 141.0296, type: "spot" }
    ]
  },
  {
    day: 6,
    title: "山寺・金蛇水神社",
    subtitle: "祈福之旅",
    locations: [
      { time: "09:30", name: "山寺（立石寺）", desc: "登山參拜", lat: 38.3121, lng: 140.4320, type: "spot" },
      { time: "14:30", name: "金蛇水神社", desc: "財運神社", lat: 38.0973, lng: 140.8834, type: "spot" }
    ]
  },
  {
    day: 7,
    title: "仙台 → 桃園",
    subtitle: "返程",
    locations: [
      { time: "08:00", name: "仙台朝市", desc: "早餐", lat: 38.2597, lng: 140.8723, type: "food" },
      { time: "09:30", name: "地底之森博物館", desc: "史前遺跡（¥460）", lat: 38.2266, lng: 140.8757, type: "spot" },
      { time: "13:30", name: "仙台機場", desc: "前往機場", lat: 38.1397, lng: 140.9170, type: "transport" },
      { time: "16:15", name: "仙台機場", desc: "長榮 BR117", lat: 38.1397, lng: 140.9170, type: "transport" },
      { time: "19:30", name: "桃園機場", desc: "返台", lat: 25.0777, lng: 121.2328, type: "spot" }
    ]
  }
];
