"use strict";

function createDonut() {
  return {
    name: "甜甜圈店",
    intro: "智慧甜甜圈店｜鮮奶油甜甜圈即將開賣。從攪拌到冷藏，判斷哪些批次能繼續製作或上架。",
    flow: "攪拌 → 醒發 → 油炸 → 冷卻 → 注餡 → 冷藏展示",
    budget: 8500,
    storeKey: "donut-iot-layout-v1",
    starter: { frying: "hot", displayCase: "temp" },
    firstScenario: "oil",
    quizTitle: "甜甜圈店值班測驗",
    reference: "https://www.fda.gov.tw/TC/siteContent.aspx?sid=2572",
    guide: "六站同時處理不同批次。冷卻站只在預定注餡前取樣。價格、配方與警示值僅供教學，不能單憑讀值判定食品安全。",
    devices: {
      motor: { name: "攪拌機電流計", short: "馬達電流", cost: 1200, unit: "A", base: 3, spread: .4, threshold: 5, high: true, limit: "低於 5 A", digits: 1 },
      humidity: { name: "醒發箱濕度計", short: "相對濕度", cost: 1000, unit: "%RH", base: 78, spread: 2, threshold: 75, upper: 85, limit: "75–85 %RH", digits: 1 },
      hot: { name: "炸鍋油溫探針", short: "炸油溫度", cost: 1800, unit: "°C", base: 175, spread: 3, threshold: 170, upper: 180, limit: "170–180 °C", digits: 1 },
      surface: { name: "紅外線測溫計", short: "表面溫度", cost: 1400, unit: "°C", base: 26, spread: 1, threshold: 30, high: true, limit: "低於 30 °C", digits: 1 },
      scale: { name: "注餡前後差重秤", short: "注餡重量", cost: 1800, unit: "g", base: 25, spread: 1, threshold: 23, upper: 27, limit: "23–27 g", digits: 1 },
      temp: { name: "展示櫃溫度計", short: "冷藏櫃溫", cost: 1300, unit: "°C", base: 4, spread: .6, threshold: 7, high: true, limit: "低於 7 °C", digits: 1 }
    },
    zones: {
      mixing: { name: "麵糰攪拌", fits: ["motor"], fixtures: ["urn", "counter"] },
      proofing: { name: "麵糰醒發", fits: ["humidity"], fixtures: ["shelf", "shelf"] },
      frying: { name: "油炸成形", fits: ["hot"], fixtures: ["stove"] },
      cooling: { name: "架上冷卻", fits: ["surface"], fixtures: ["shelf", "shelf"] },
      filling: { name: "鮮奶油注餡", fits: ["scale"], fixtures: ["counter", "sealer"] },
      displayCase: { name: "冷藏展示", fits: ["temp"], fixtures: ["fridge"] }
    },
    scenarios: {
      oil: {
        name: "炸鍋回溫不足", zone: "frying", faults: { hot: 157 },
        description: "尖峰時段連續下鍋，觀察下一批入鍋前的油溫。",
        observation: "店員用備用油溫計測得油溫偏低。",
        options: ["加倍投料", "暫停下鍋，隔離受影響批次並檢查溫控", "只看外皮顏色決定出鍋"],
        correct: 1, explanation: "大量投料會使油溫下降。確認回溫後分批下鍋，另依店內程序查核前批熟度。"
      },
      load: {
        name: "攪拌機過載", zone: "mixing", faults: { motor: 6.4 },
        description: "加大麵糰批量後，攪拌速度變慢。檢查馬達負載。",
        observation: "攪拌機轉速不穩且發出異音。",
        options: ["停機隔離電源，請專員查核負載和傳動裝置", "提高轉速", "繼續加粉"],
        correct: 0, explanation: "過量麵糰或機械卡滯都可能造成過載，須防止意外啟動再檢修。"
      },
      crust: {
        name: "麵糰表皮乾裂", zone: "proofing", faults: { humidity: 59 },
        description: "醒發箱靠門的麵糰開始結皮，查看箱內相對濕度。",
        observation: "店員發現麵糰表面乾硬，箱門未密合。",
        options: ["延長乾燥時間", "提高炸油溫度", "查核箱門和加濕器，複測並檢查麵糰"],
        correct: 2, explanation: "濕度過低會加速表面失水，乾硬表皮可能限制麵糰膨脹。"
      },
      warm: {
        name: "注餡前仍有餘熱", zone: "cooling", faults: { surface: 39 },
        description: "外送訂單催單，判斷架上的甜甜圈是否適合注入鮮奶油。",
        observation: "店員抽測發現甜甜圈仍偏熱。",
        options: ["立即注餡", "暫緩注餡，依時限分散冷卻並複核內外溫度", "先密封堆疊"],
        correct: 1, explanation: "餘熱可能使鮮奶油融化。紅外線只量到表面，內部溫度須另行確認。"
      },
      portion: {
        name: "鮮奶油份量不足", zone: "filling", faults: { scale: 17 },
        description: "比較同一顆甜甜圈注餡前後的重量差，目標為 25 ± 2 g。",
        observation: "品管切開抽樣品，發現餡料明顯不足。",
        options: ["只增加外層糖粉", "直接放寬允差", "暫停注餡，核秤並檢查料桶與噴嘴後試打"],
        correct: 2, explanation: "先確認秤重準確，再排查缺料或堵塞。試打合格後，另行複查受影響批次。"
      },
      chilled: {
        name: "展示櫃失溫", zone: "displayCase", faults: { temp: 11 },
        description: "午間頻繁開櫃取貨，查看鮮奶油甜甜圈的冷藏環境。",
        observation: "備用溫度計顯示展示櫃偏暖。",
        options: ["停售隔離，查核時間、品溫紀錄及冷藏設備", "關門後立即續售", "聞起來正常就放行"],
        correct: 0, explanation: "櫃溫回復無法消除先前的失溫風險，須依時間與品溫紀錄評估批次。"
      }
    },
    questions: [
      ["攪拌機過載時，檢修前先做什麼？", ["加粉", "停機並隔離電源", "加速"], 1, "避免設備意外啟動造成傷害。"],
      ["醒發箱濕度過低可能造成什麼？", ["麵糰結皮", "注餡量增加", "櫃溫升高"], 0, "表面失水會形成乾硬外皮。"],
      ["油溫回到 175 °C 能確認什麼？", ["前批全部熟透", "油品一定合格", "當下測點符合配方油溫"], 2, "熟度與油品狀態需要另外查核。"],
      ["紅外線顯示 26 °C，代表哪裡的溫度？", ["餡料中心", "甜甜圈表面", "炸鍋底部"], 1, "紅外線測溫計只能量測表面。"],
      ["注餡前 52 g、注餡後 77 g，但展示櫃失溫，該怎麼做？", ["餡量合格，仍須停售並評估失溫風險", "重量合格即可販售", "再加 5 g 鮮奶油"], 0, "重量差為 25 g，份量合格仍須獨立檢查冷藏條件。"]
    ]
  };
}
