// sensor.js：產生一筆模擬的溫濕度資料，並以 JSON 印出
// 【L1-1 完成版】步驟 4 加入 location、步驟 6 解衝突後（溫度範圍 18–33 °C、兩位小數）
// 執行：node sensor.js
//ㄚㄚㄚㄚㄚㄚㄚㄚ
const reading = {
  deviceId: 'esp32-01',                                        // 設備編號
  location: '3F-教室A',                                         // 設備安裝位置
  temperature: Number((18 + Math.random() * 15).toFixed(2)),   // 18.00–33.00 °C
  humidity: Number((40 + Math.random() * 30).toFixed(1)),      // 40.0–70.0 %
  ts: new Date().toISOString(),                             // UTC 時間戳記
};

console.log(JSON.stringify(reading));