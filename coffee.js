"use strict";

function createCoffee() {
  return {
    name: "咖啡加工廠",
    intro: "智慧咖啡加工廠：從果實到一杯咖啡。為各站配置感測器，找出需要暫停加工的批次。",
    flow: "選果 → 厭氧發酵 → 乾燥與脫殼 → 烘焙 → 研磨 → 沖煮",
    budget: 9000,
    storeKey: "coffee-iot-layout-v1",
    starter: { sorting: "vision", roasting: "hot" },
    firstScenario: "unripe",
    quizTitle: "從果實到一杯咖啡｜製程判讀",
    reference: "https://www.fda.gov.tw/TC/siteContent.aspx?sid=2572",
    guide: "各站同時監看不同批次。色選以紅熟品種為例，烘焙與沖煮只比較指定階段。門檻與價格皆為教學假設，不能作為實際生產或食品安全判定依據。",
    devices: {
      vision: { name: "果色辨識相機", short: "紅熟果率", cost: 2100, unit: "%", base: 96, spread: 2, threshold: 90, high: false, limit: "高於 90%", digits: 1 },
      air: { name: "槽頂氧氣感測器", short: "氧氣濃度", cost: 1800, unit: "%", base: 0.6, spread: .2, threshold: 2, high: true, limit: "低於 2%", digits: 1 },
      humidity: { name: "咖啡豆水分計", short: "含水率", cost: 1500, unit: "%", base: 11, spread: .4, threshold: 10, upper: 12, limit: "10–12%", digits: 1 },
      hot: { name: "烘豆機熱電偶", short: "出豆溫度", cost: 1400, unit: "°C", base: 204, spread: 3, threshold: 198, upper: 210, limit: "198–210 °C", digits: 1 },
      motor: { name: "磨豆機電流計", short: "馬達電流", cost: 1200, unit: "A", base: 2.2, spread: .3, threshold: 4, high: true, limit: "低於 4 A", digits: 1 },
      brew: { name: "沖煮水溫探針", short: "注水溫度", cost: 1000, unit: "°C", base: 93, spread: 1, threshold: 90, upper: 96, limit: "90–96 °C", digits: 1 }
    },
    zones: {
      sorting: { name: "果實成熟度辨識", fits: ["vision"], fixtures: ["counter"] },
      tank: { name: "厭氧發酵", fits: ["air"], fixtures: ["urn", "urn"] },
      drying: { name: "乾燥與脫殼", fits: ["humidity"], fixtures: ["shelf", "shelf"] },
      roasting: { name: "烘焙", fits: ["hot"], fixtures: ["stove"] },
      grinding: { name: "研磨", fits: ["motor"], fixtures: ["sealer"] },
      brewing: { name: "沖煮", fits: ["brew"], fixtures: ["urn", "counter"] }
    },
    scenarios: {
      unripe: {
        name: "青果混入", zone: "sorting", faults: { vision: 78 },
        description: "紅熟品種換了一批原料，觀察相機辨識的紅熟果比例。",
        observation: "選果員在輸送帶上看見大量青果。",
        options: ["調低合格門檻", "分批暫存，核對光源並人工抽檢重選", "混入上一批紅果"],
        correct: 1, explanation: "光線會影響色彩判讀。先核對影像與實物，再分選成熟度不同的果實。"
      },
      oxygen: {
        name: "發酵槽氧氣回升", zone: "tank", faults: { air: 5 },
        description: "密閉槽進入低氧監測階段，查看槽頂氧氣是否回升。",
        observation: "巡檢員發現槽蓋密封異常。",
        options: ["暫停放行，請專員查核密封與感測器", "直接開槽查看", "只記錄時間就放行"],
        correct: 0, explanation: "氧氣回升可能來自漏氣或量測偏差。須由專員確認設備與批次狀況。"
      },
      damp: {
        name: "乾燥不足", zone: "drying", faults: { humidity: 14 },
        description: "脫殼前抽測帶殼豆，判斷這批豆是否符合含水率目標。",
        observation: "品管抽測發現部分豆子含水率偏高。",
        options: ["直接封袋", "與乾豆混合", "暫緩脫殼，重新乾燥並多點複測"],
        correct: 2, explanation: "同一批豆可能乾燥不均，多點複測能降低漏掉潮濕區的機會。"
      },
      scorch: {
        name: "出豆溫度過高", zone: "roasting", faults: { hot: 218 },
        description: "比對同一烘焙配方的出豆溫度，找出偏離目標的批次。",
        observation: "烘豆師發現出豆色澤明顯過深。",
        options: ["提高下一批火力", "隔離該批，暫停投料並檢查溫控與曲線", "直接送往研磨"],
        correct: 1, explanation: "出豆溫度偏高可能改變焙度，須對照曲線與實際豆色查明原因。"
      },
      overload: {
        name: "磨豆機過載", zone: "grinding", faults: { motor: 5.3 },
        description: "出粉速度突然變慢，觀察磨豆機負載。",
        observation: "操作員聽到磨豆機異音，出粉中斷。",
        options: ["停機隔離電源，由維修員排障試機", "運轉中清理刀盤", "反覆重啟"],
        correct: 0, explanation: "卡料會增加馬達負載，檢修前須防止意外啟動。"
      },
      coldWater: {
        name: "沖煮水溫不足", zone: "brewing", faults: { brew: 85 },
        description: "同一配方的咖啡風味變淡，比對注水時的水溫。",
        observation: "吧台以手持溫度計確認注水偏冷。",
        options: ["加快出杯", "直接更改配方紀錄", "暫停出杯，檢查加熱器並複測後重沖"],
        correct: 2, explanation: "水溫會影響萃取。先恢復配方設定，再以新的一杯確認品質。"
      }
    },
    questions: [
      ["換燈後紅熟果率驟降，先查什麼？", ["磨豆機電流", "相機白平衡與實物抽樣", "出豆時間"], 1, "光源變化可能使相機誤判果色。"],
      ["槽頂氧氣偏低能確認什麼？", ["測點處於低氧狀態", "發酵已完成", "整批可安全放行"], 0, "單一測點無法證明發酵終點或安全性。"],
      ["哪組含水率都落在 10–12%？", ["9%、11%", "11%、13%", "10.5%、11.8%"], 2, "要逐點判讀，平均值可能掩蓋差異。"],
      ["出豆溫度正常，研磨電流卻超標，優先查哪裡？", ["烘豆機火力", "磨豆機是否卡料", "選果光源"], 1, "電流反映馬達負載，應先安全停機查修。"],
      ["注水溫度符合配方但風味仍淡，還可查什麼？", ["研磨粗細與粉水比", "相機曝光", "槽蓋密封"], 0, "多項變數會影響萃取，水溫正常仍需查核其他條件。"]
    ]
  };
}
