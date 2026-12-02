# V1.2 公告自動同步

資料路徑：GitHub Actions → TiboSay 公開 status API → 驗證與縮減資料 → GitHub Pages 的 status.json → 瀏覽器。不是直接連線 X，也不需要 X API key 或付費 AI。公開儲存庫使用標準 Ubuntu runner；Pages artifact 保留一天，僅包含 index.html、status.json 與 .nojekyll。

排程為 UTC 每小時第 17 與 47 分（台灣亦為每小時 17、47 分）。另外支援 main 更新與 Actions 手動執行。GitHub 排程可能延遲，長期無活動可能停用，並非秒級監控。頁面可見時每 30 分鐘重讀快照，也可重新整理查看；API 只由排程讀取一次，訪客不會各自重複查詢 TiboSay。

首次成功 API 查核：2026/12/02。來源回傳 api_version v1、JSON 200；以網站 Origin 測試未見 Access-Control-Allow-Origin，因此不採用瀏覽器直接呼叫第三方。條款與公開接口文件參考：https://tibosay.com/zh/terms 、https://tibosay.com/zh/cli 。單次成功不代表長期 SLA。

## 時間衝突

現有 scheduled_reset id 2127647342405054646，scheduled_for 為 2026-12-02T00:00:00Z，換算台灣 12/02 08:00；此時間已過，且不同於初始截圖推算台灣 12/03 08:00。本產品保留初始預估並明示未套用來源時間，不宣稱任何一方已獲官方驗證。

通過檢查的新未來全球事件可以自動套用，但依然標為第三方推算、尚未確認。儲備券、歷史事件、沒有時區的日期、錯誤網址、過期或不合理時間、明確 PST/PDT 時刻與原文不合、相對「tomorrow」與發布日期不合，均不自動建立新倒數。AI oracle 機率、窗口與 aiConfidence 完全不作為確認依據。

## 失敗與手動覆寫

API 或 schema 失敗時，排程嘗試取得上次已發布的有效快照，保留其最後成功時間並記錄新的失敗嘗試；首次即失敗則標示從未成功。若整個部署工作失敗，舊網站仍保持。瀏覽器亦快取最後快照，超過兩小時顯示陳舊提示；不冒充本次成功。已知預估到期後仍須核對帳戶。

關閉「自動更新全球預估」或手動儲存全球設定可保留手動覆寫。舊版有手動修改的使用者預設尊重手動模式，可再打開開關。全球自動事件只在顯示層採用，不寫入個人週時間、不清空使用率、不改動本機手動設定備份。原有跨分頁草稿保護仍保留。

## 維護與驗證

Node.js 22+：node test.cjs；node scripts/sync.test.mjs；node scripts/build.mjs。

最後一項會讀公開 API，輸出 dist/index.html 與 dist/status.json。不需要 npm install。先將 Pages Source 選 GitHub Actions，再使用 .github/workflows/pages.yml。後續 Claude/Codex 修改應先讀本文件與 SPEC.md，禁止把第三方同步成功寫成官方重置已確認。

官方文件：https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages 、https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule 。
