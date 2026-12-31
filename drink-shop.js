"use strict";

function createDrinkShop(sharedDevices) {
  return {
    name: "飲料店",
    intro: "設計飲料店動線，在有限預算內配置感測器與員工，追查飲品品質異常。",
    flow: "備料與製冰 → 沖茶 → 調飲 → 封杯取餐。清洗區獨立作業。",
    budget: 15500,
    storeKey: "drink-shop-iot-layout-v1",
    starter: { ingredients: "temp", brewing: "brew" },
    firstScenario: "milk",
    reference: "https://www.fda.gov.tw/tc/includes/GetFile.ashx?id=f639038997877378088#page=27",
    guide: "沖泡溫度、糖度、濾水壓差、封杯壓力及積水水位皆為本店的教學設定。濾水壓差只反映設備運轉情形，製冰用水及冰塊衛生須另行查核。",
    devices: {
      temp: sharedDevices.temp,
      brew: { name: "沖茶溫度探針", short: "沖茶溫度", cost: 1650, unit: "°C", base: 83, spread: 1.3, threshold: 78, upper: 88, limit: "78–88 °C", digits: 1 },
      filter: { name: "濾芯壓差感測器", short: "濾芯壓差", cost: 1850, unit: "kPa", base: 32, spread: 4, threshold: 65, limit: "低於 65 kPa", high: true, digits: 0 },
      brix: { name: "數位糖度計", short: "表觀糖度", cost: 1900, unit: "°Bx", base: 8, spread: .3, threshold: 7, upper: 9, limit: "7–9 °Bx", digits: 1 },
      seal: { name: "封杯壓力感測器", short: "封杯壓力", cost: 1350, unit: "kPa", base: 250, spread: 8, threshold: 210, limit: "高於 210 kPa", high: false, digits: 0 },
      wash: sharedDevices.wash
    },
    zones: {
      ingredients: { name: "原料冷藏區", fits: ["temp"], fixtures: ["fridge", "fridge"] },
      brewing: { name: "茶湯沖泡區", fits: ["brew"], fixtures: ["urn", "urn"] },
      washdown: { name: "器具清洗區", fits: ["wash"], fixtures: ["sink"] },
      ice: { name: "濾水製冰區", fits: ["filter"], fixtures: ["filter-unit", "ice-bin"] },
      mixing: { name: "調飲配料區", fits: ["brix"], fixtures: ["counter", "cups"] },
      pickup: { name: "封杯取餐區", fits: ["seal"], fixtures: ["counter", "sealer"] }
    },
    staff: {
      prep: { name: "備料員", cost: 2600, zones: ["ingredients", "ice"] },
      maker: { name: "調飲員", cost: 3000, zones: ["brewing", "mixing"] },
      counter: { name: "出杯員", cost: 2400, zones: ["pickup"] },
      cleaner: { name: "清潔巡檢員", cost: 2200, zones: ["washdown"] }
    },
    scenarios: {
      milk: {
        name: "備料尖峰 · 鮮乳冷藏升溫", zone: "ingredients",
        description: "補貨後原料櫃溫度上升。追蹤冷藏區讀值，判斷這批原料須如何管制。",
        staffObservation: "備料員巡查時發現冷藏櫃運轉異常，需要複核原料狀況。",
        faults: { temp: 11 },
        options: ["隔離受影響原料，查核時間與溫度紀錄，再依作業程序評估", "把鮮乳加到冷飲裡降溫後繼續使用", "只調低冰箱設定，維持原本的出杯流程"],
        correct: 0, explanation: "櫃內升溫提示冷鏈可能中斷。先管制受影響原料，查核暴露情形及原料狀態，再依程序決定後續處理。"
      },
      tea: {
        name: "沖茶準備 · 水溫過低", zone: "brewing",
        description: "加熱設備輸出變弱。用探針確認沖茶溫度是否偏離本店配方。",
        staffObservation: "調飲員注意到加熱設備運轉異常，需要再量測沖泡水溫。",
        faults: { brew: 68 },
        options: ["只增加糖漿來掩蓋味道", "暫停使用這批茶湯，檢查加熱設定，重新確認配方條件", "把茶湯與其他正常批次混合"],
        correct: 1, explanation: "沖泡水溫偏低會影響風味萃取。分開待評估批次，再調整設備並複測，才能維持批次一致。"
      },
      water: {
        name: "製冰補量 · 濾芯壓差偏高", zone: "ice",
        description: "製冰補水速度下降。觀察濾芯前後壓力差的變化。",
        staffObservation: "備料員注意到製冰設備補水速度明顯變慢。",
        faults: { filter: 92 },
        options: ["依讀值直接判定冰塊已受污染", "繞過濾水設備後繼續製冰", "暫停製冰並通報，查核濾芯維護紀錄與用水狀況"],
        correct: 2, explanation: "壓差偏高提示過濾系統可能阻塞。水質、製冰用水及冰塊衛生仍須依程序分別查核。"
      },
      syrup: {
        name: "調飲尖峰 · 糖漿投料過量", zone: "mixing",
        description: "固定配方茶飲的抽測讀值偏離目標。比對本店設定的表觀糖度範圍。",
        staffObservation: "調飲員發現糖漿分注與配方紀錄不符，需要複核本批飲品。",
        faults: { brix: 11.5 },
        options: ["暫停出杯，核對配方及糖漿分注量，調整後重新抽測", "只更改訂單上的甜度標示", "只看顏色，外觀相同即出杯"],
        correct: 0, explanation: "在配方與抽測條件一致時，表觀糖度可用來比較批次。先核對分注量，再依相同條件複測。"
      },
      sealing: {
        name: "外帶出杯 · 封杯壓力不足", zone: "pickup",
        description: "封杯機的壓力下降。檢查杯蓋密合度與封杯設備。",
        staffObservation: "出杯員檢查杯蓋時發現有滲漏，需要暫停交付並複查。",
        faults: { seal: 175 },
        options: ["直接套上杯套繼續交付", "暫停交付並隔離受影響杯品，檢查設備與封口後再試封", "只調整取餐順序"],
        correct: 1, explanation: "封杯異常可能導致漏液。修正設備後應試封並檢查實際封口，確認後才恢復交付。"
      },
      cleanup: {
        name: "清洗器具 · 水槽下方積水", zone: "washdown",
        description: "沖洗調飲器具時，水槽下方逐漸積水。比較水位讀值與現場巡檢通報。",
        observation: "巡檢人員發現器具清洗區的水槽下方有積水。",
        staffObservation: "值班清潔巡檢員提早發現水槽下方有積水。",
        staffMinute: 2,
        faults: { wash: 1.6 },
        options: ["讓人員踩著積水繼續操作", "將清洗器具放到積水旁晾乾", "暫停使用漏水設備，限制人員進入，通報並依程序清潔"],
        correct: 2, explanation: "隔離積水區可降低滑倒與污染風險。處理漏水來源、清潔並確認環境後，再恢復清洗作業。"
      }
    },
    questions: [
      ["原料櫃讀到超溫警示，哪一步最適當？", ["先隔離受影響鮮乳，查核時間與溫度", "加冰後繼續販售", "調低冰箱設定後直接使用"], 0, "先控制可能受影響的原料，再依紀錄與作業程序評估。"],
      ["想確認加熱設備能否達到這款茶的沖泡配方，應將探針放在哪裡？", ["封杯取餐區", "茶湯沖泡區", "器具清洗區"], 1, "在沖泡區量測用於沖茶的水溫，可直接核對配方設定。"],
      ["濾芯壓差偏高時，讀值能提供哪個線索？", ["保證冰塊沒有衛生問題", "指出茶飲甜度不足", "提示過濾設備可能阻塞，需要查核"], 2, "壓差反映設備狀況，製冰用水的水質和冰塊衛生還須分別查核。"],
      ["同配方的飲料抽測表觀糖度偏高，要先檢查什麼？", ["外帶杯的容量標示", "糖漿分注量與抽測條件", "取餐叫號設定"], 1, "在抽測條件一致時，可用表觀糖度追蹤配方批次的差異。"],
      ["封杯壓力偏低時，哪個處置最適當？", ["暫停交付，檢查設備及實際封口", "加套杯套後繼續交付", "調低警戒值後繼續出杯"], 0, "壓力警示是檢查線索，應確認實際封口密合度再恢復交付。"]
    ]
  };
}
