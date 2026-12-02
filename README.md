# AI Reset Taiwan V1.5

[開啟正式網站](https://likesunsmile.github.io/codex-reset-taiwan/)

繁體中文、GMT+8 的 ChatGPT／Codex 共用額度與 Claude 個人重置工具。全球臨時公告與個人額度分開；舊版 12/03 08:00 初始推算已撤回。

## 額度追蹤

可切換 ChatGPT／Codex 共用組與 Claude，各自保存一個個人額度窗口。時間可填還有幾小時幾分鐘，或指定台灣日期時間；24 小時圓盤呈現剩餘時間。全球公告手動表單已移除，Codex 公告維持自動同步。個人用量僅採手動記錄，不連接私人帳戶。詳見 [新版行為與測試](SERVICES.md)。

## 自動更新

GitHub Actions 在每小時 17、47 分查詢 TiboSay 公開 API，再發布同源 status.json。瀏覽器約每 30 分鐘讀取新快照。不是直接抓 X，也不呼叫付費 AI；排程可能延遲，不是即時保證。來源文字、原文連結、最後成功與失敗提示都顯示在網站上。

來源時間已過、格式錯誤、原文與時間矛盾、儲備券、純 AI 預測均不直接改倒數。已完成公告與下一次預告分開；EOD 只顯示期限，不做精確倒數。通過驗證的新未來全球事件才會採用，仍標為第三方推算、未經本站驗證。詳見 [同步設計與現有時間衝突](SYNC.md)。

## 使用方式

1. 開啟網站，查看全球預估與公告同步狀態。
2. 先選服務，再按「設定時間與用量」，填入帳戶顯示的下一次週額度時間；不知道就留白。
3. 用量可直接填「剩餘」或「已使用」。剩餘 35% 就填 35，不用心算。
4. 儲存後設定只留在你的瀏覽器，不會傳到 GitHub。可匯出 JSON 備份。
5. 要固定全球時間，可關閉自動更新開關，（原有全球手動設定仍相容）。

個人時間不由公開推文推算，使用率不會自動歸零。換裝置或清除瀏覽器資料需要重新填入或匯入備份。

## 維護與 Claude / Codex 協作

main 為正式版本，修改先取得最新版；一個工具修改、另一個檢查。重要變動先開分支與 Pull Request，檢查後合併。請先讀 SPEC.md、SYNC.md、RESEARCH.md 與 TEST_REPORT.md；其中初版手動模式的描述由 SYNC.md 的 V1.2 設計取代。

保持零付費 API、個人資料本機保存、全球與個人分離、來源透明。不把第三方預測寫成官方確認，不把個人資料寫死進公開原始碼。保持 localStorage v1 相容。

Node.js 22+，不需安裝套件：

```text
node test.cjs
node scripts/sync.test.mjs
node scripts/build.mjs
```

前兩項共 45 個測試情境；最後一項查詢公開 API 並輸出 dist/。修改後仍需檢查手機版、重新整理、跨分頁草稿與同步失敗狀態。

## 部署設定

GitHub Settings → Pages → Source 選 GitHub Actions。使用 .github/workflows/pages.yml，自動測試、抓取與發布；Actions 頁可手動執行。公開儲存庫採標準 Ubuntu runner，無付費 API 或網域，artifact 保留一天。GitHub 免費使用政策與來源合理使用條款仍適用。

只想離線使用，可下載 index.html 直接開啟，以手動模式運作。線上自動同步需要上面列出的排程與檔案，單獨重新上傳 HTML 不會建立同步服務。