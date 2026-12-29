"use strict";

function createRamen(shared) {
  return {
    name: "無人拉麵店",
    intro: "擔任遠端值班員，監看自動煮麵線。先補齊情境所需的感測器，再啟動模擬。",
    flow: "自助點餐 → 投麵 → 煮麵 → 注湯與加料 → 掃碼取餐",
    budget: 8500,
    storeKey: "ramen-iot-layout-v1",
    starter: { dispenser: "motor", broth: "hot" },
    firstScenario: "jam",
    quizTitle: "無人拉麵店遠端值班測驗",
    reference: "https://www.fda.gov.tw/TC/siteContent.aspx?sid=2572",
    guide: "馬達電流、煮麵水溫、櫃門時間和積水門檻為教學設定。警示會暫停模擬出餐，選對處置代表已完成現場查核與復機程序。",
    devices: {
      temp: shared.temp,
      motor: { name: "投麵馬達電流計", short: "投麵電流", cost: 1600, unit: "A", base: 2, spread: .3, threshold: 4, high: true, limit: "低於 4 A", digits: 1 },
      brew: { name: "煮麵水溫探針", short: "煮麵水溫", cost: 1450, unit: "°C", base: 97, spread: 1, threshold: 92, high: false, limit: "高於 92 °C", digits: 1 },
      hot: { ...shared.hot, name: "湯底熱藏探針", short: "湯底溫度" },
      door: { ...shared.door, name: "取餐櫃門磁", short: "櫃門開啟" },
      wash: shared.wash
    },
    zones: {
      toppings: { name: "叉燒冷藏櫃", fits: ["temp"], fixtures: ["fridge"] },
      dispenser: { name: "自動投麵機", fits: ["motor"], fixtures: ["counter", "sealer"] },
      cooker: { name: "煮麵槽", fits: ["brew"], fixtures: ["stove"] },
      broth: { name: "湯底保溫桶", fits: ["hot"], fixtures: ["urn", "urn"] },
      locker: { name: "智慧取餐櫃", fits: ["door"], fixtures: ["shelf", "shelf"] },
      sink: { name: "自洗排水區", fits: ["wash"], fixtures: ["sink"] }
    },
    scenarios: {
      jam: {
        name: "投麵機卡料", zone: "dispenser", faults: { motor: 5.6 },
        description: "訂單 A01 已付款，投麵機遲遲未完成。查看馬達負載。",
        options: ["連續重送投麵指令", "停機並鎖定重啟，派維修員排障及試機", "提高過載門檻"],
        correct: 1, explanation: "電流升高可能表示卡料。先防止意外啟動，再由合格人員查修並確認正常。"
      },
      cold: {
        name: "補貨後叉燒櫃升溫", zone: "toppings", faults: { temp: 12 },
        description: "夜班補貨結束，追蹤叉燒櫃的冷藏溫度。",
        options: ["停用並隔離該批叉燒，查核溫度和時間紀錄", "用熱湯加熱後照常交付", "只重設警報"],
        correct: 0, explanation: "櫃溫無法單獨判定食材安全，須管制受影響批次並依程序評估。"
      },
      heat: {
        name: "煮麵槽回溫過慢", zone: "cooker", faults: { brew: 81 },
        description: "連續出單後自動補水，確認水溫是否符合煮麵程序。",
        options: ["維持原定秒數出餐", "直接延長十秒", "暫停投麵，查核加熱器與水溫，評估在製品"],
        correct: 2, explanation: "程序依賴設定水溫與時間，任意延長烹煮無法確認符合要求。"
      },
      soup: {
        name: "湯底熱藏失溫", zone: "broth", faults: { hot: 51 },
        description: "凌晨低峰，檢查保溫桶能否維持熱藏條件。",
        options: ["混入新湯", "停止注湯，隔離該桶並查核失溫時間", "只調高設定值"],
        correct: 1, explanation: "回溫不能消除先前失溫的不確定性，應依紀錄與程序處理。"
      },
      open: {
        name: "取餐櫃未關", zone: "locker", faults: { door: 49 },
        description: "顧客掃碼後離開，確認櫃門是否復位。",
        options: ["停用該櫃，派員核對餐點及門鎖狀態", "直接派送下一碗", "遠端標記已關門"],
        correct: 0, explanation: "門磁只能反映開關狀態，無法證明餐點已被正確領取。"
      },
      leak: {
        name: "自洗排水異常", zone: "sink", faults: { wash: 1.4 },
        description: "自動清洗啟動後，檢查排水區地面是否積水。",
        observation: "巡檢人員發現排水區地面積水。",
        options: ["再洗一次", "等待自然乾燥", "停止自洗，限制進入並派員排查及清潔"],
        correct: 2, explanation: "先控制滑倒和污染風險，確認排水恢復並完成清潔再啟用。"
      }
    },
    questions: [
      ["投麵機卡料時，哪項讀值可能上升？", ["櫃門秒數", "馬達電流", "湯溫"], 1, "機械阻力增加可能造成馬達負載上升。"],
      ["湯底失溫後，應調閱什麼？", ["溫度與持續時間", "付款方式", "取餐碼"], 0, "評估受影響批次需要時間與溫度紀錄。"],
      ["門磁顯示已關門，可以確認什麼？", ["本人領餐", "櫃內無餐點", "感測器回報門已閉合"], 2, "領餐身分與餐點狀態需要其他證據。"],
      ["煮麵水溫不足，應先怎麼做？", ["加快投麵", "暫停投麵並查核加熱系統", "提高湯底溫度"], 1, "湯底與煮麵槽是不同設備。"],
      ["叉燒櫃未裝探針且沒有警示，如何判讀？", ["缺少讀值，須補測", "冷藏正常", "可以延長保存"], 0, "未監測的區域無法靠警示判定安全。"]
    ]
  };
}
