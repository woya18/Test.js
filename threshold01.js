export const options = {
  stages: [
    { duration: "10s", target: 5 },
    { duration: "5s", target: 0 },
  ],
  thresholds: {
    // 期望在整個測試執行過程中，錯誤率必須低於 5%
    http_req_failed: ["rate<0.05"],
    // 平均請求必須在 300ms 內完成，90% 的請求必須在 200ms 內完成
    http_req_duration: ["avg < 300", "p(90) < 100"],
  }
};