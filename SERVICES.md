# V1.5：共用額度與公告修正

ChatGPT／Codex 合併為一組，Claude 獨立。官方說明 Plus、Pro、Business 從 12 月起陸續共用 ChatGPT 與 Codex 額度，Instant 聊天不扣此額度。以帳戶 Settings → Usage 為準：
https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits

原 personal 與 services.chatgpt 保留作舊紀錄；sharedPersonal 是新的共用紀錄，為 null 時選有內容且更新較晚的一份，同時刻優先 personal。有衝突會提示核對。儲存或清除共用時間只修改 sharedPersonal，兩份舊資料保留在 JSON 匯出；Claude 不受影響。原 chatgpt 分頁偏好轉向共用組。localStorage key 與 version 1 相容。

## 公告修正

2026/12/02 14:11 台灣時間直接核查 TiboSay API：latest_reset 為 regular / executed，原推 2127987172976529572，announced_at 2026-12-02T04:44:12Z，即台灣 12:44。這是宣告完成的發文時間，不是確切執行時間。X 直接讀取遭 403，標示第三方轉載，不能聲稱本站直接驗證原推。

同一貼文也預告下一次在美西明天 EOD 前，沒有精確時刻。API scheduled_reset 使用 scheduled- 加原推 ID 的衍生編號；驗證先剝掉這個限定前綴，再嚴格核對原推 URL 及作者，禁止任意 URL。EOD 不作精確倒數；API 的 2026-12-03T08:00Z = 台灣 12/03 16:00 僅為推算的期限。

初始 12/03 08:00 預估已撤回。原貼發布 12/01 06:13 UTC 時，美西仍是 11/30，因此 tomorrow 16:00 PST 對應台灣 12/02 08:00。保留 INITIAL 常數供舊備份相容，畫面不再以它倒數，含未取得快照時也不顯示舊預估。

顯示最近完成公告、下一次期限和資料時間；不改寫個人用量、不自動歸零。排程仍約每半小時，可能延遲。來源失敗保留最後成功快照並警示，無可採用時刻不製造倒數。

## 驗證

32 項核心測試、13 項公告驗證，含共用資料遷移與保留、清除後重整、新公告 ID、偽造 ID 拒絕、EOD 不產生候選倒數。使用真實 API 快照確認完成公告與下一次 EOD 可同時存在。瀏覽器檢查共用紀錄儲存重整、Claude 分離、320px 無欄位溢出與公告不顯示舊圓盤。
