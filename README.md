# Codex Reset Taiwan V1.1

已可使用的繁體中文靜態網站。**執行網站只需要 `index.html`**，不必安裝 Node.js、Python、套件或申請 API key。CSS、程式、圖示均內嵌；網站不發出資料同步請求，也沒有外部字型、分析或廣告服務。

## V1.1 更新

改為精簡時間工具：個人設定置前、全球預估以約略小時顯示、移除大型卡片及重複說明。未知用量不再顯示 0% 進度條；用量可選剩餘／已用；另一分頁更新時保留未儲存草稿並提供版本選擇。既有 V1 設定仍相容。

## 立即使用

1. 打開[正式網站](https://likesunsmile.github.io/codex-reset-taiwan/)，或下載專案後在電腦開啟 `index.html`。
2. 全球初始時間為 **2026/12/03 08:00 台灣時間（預估，尚未確認）**。
3. 按「設定我的時間與用量」，填寫你在 Codex 用量頁實際看到的下一次週額度重置時間。尚不知道時就留白。
4. 選擇用量頁顯示的是「剩餘」或「已使用」，直接填入比例。預設剩餘，若帳戶顯示剩餘 35%，直接填 35。保留額度預設 10 個百分點，可修改。
5. 按「儲存個人設定」。重新整理後仍保留；更換瀏覽器／網址前可先「匯出設定」。

手機建議使用下列免費託管網址開啟，再加入主畫面。這是響應式單檔網站，不宣稱有 service worker、推播或原生 PWA 安裝功能。

本機 `file:` 網址的 localStorage 保存行為依瀏覽器而異；若不能保存會顯示提醒。長期使用建議用 HTTPS 部署。瀏覽器資料不會跨電腦同步，也不會由專案作者收集。

## 免費部署：GitHub Pages

適用於 GitHub Free 的公開儲存庫。採用預設 `github.io` 網址，不購買網域、不加後端、不呼叫付費 API。平台免費額度與使用政策仍適用。[GitHub 官方說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

1. 登入 GitHub，建立一個公開 repository，例如 `codex-reset-taiwan`。
2. 將 **`index.html` 與 `.nojekyll` 放在 repository 根目錄**。使用網頁上傳 `index.html` 即可；`.nojekyll` 亦可在 GitHub 用「Create new file」建立空白檔。
3. 打開 repository 的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 選 **Deploy from a branch**。
5. 選 **main**、**/(root)**，按 **Save**。
6. 等待 GitHub 顯示已發布，打開該頁面提供的網址。一般形式為 `https://你的帳號.github.io/codex-reset-taiwan/`，以 GitHub 實際顯示的網址為準。
7. 用手機開啟，確認台灣時間及初始未確認標示，再填寫個人設定。

不必上傳測試腳本、文件或截圖。若上傳整個資料夾，請確保 Pages 發布根目錄真正含有 `index.html`；否則會顯示 404。

後續更新只需替換 `index.html`。相同網址上的既有本機設定會優先載入，**不會因新版初始公告不同而被覆蓋**。要切回新版內建公告，按「還原初始預估」；或在「修改時間與公告」手動更新。

已於 2026/12/02 啟用 GitHub Pages：main 分支、根目錄發布、HTTPS。正式網站：https://likesunsmile.github.io/codex-reset-taiwan/ 。首次部署已成功，並實際開啟驗證。

## 判讀與限制

- 全球：臨時公告推算，可能延後、變更或不適用你的帳戶；時間到會停在零並提示核對。
- 個人：依帳戶用量頁手動設定；到期不會自動增加七天，也不會把使用率改成零。
- PT：選「美西 PT」會自動判別 PST／PDT；春季不存在的時間會拒絕，秋季重複時間要求明選 PST 或 PDT。
- PST／PDT：明確縮寫表示固定 UTC−8／UTC−7，即使輸入季節不同，也照公告標示換算。
- 建議：只依個人重置計算，不依全球預估催促用完額度。百分點不代表訊息數或 token 數。
- 時鐘：倒數依裝置時間；裝置時鐘不正確時，倒數也會偏差。沒有伺服器校時。
- 離線：單檔本身沒有外部依賴，下載後可離線執行；線上網站未設離線快取，不保證離線重新開啟託管網址。

## 文件與測試

- [產品規格](SPEC.md)：行為、資料模型、公式與驗收標準。
- [來源與 API 查核](RESEARCH.md)：可用性、使用條件、可信度與擴充架構。
- [測試報告](TEST_REPORT.md)：20 項自動測試與實際瀏覽器驗證。
- 桌面／手機截圖保留在原始下載包；此儲存庫以網站與維護文件為主。
- `test.cjs`：維護者用 Node.js 22 或更新版本在資料夾內執行 `node test.cjs`。一般使用者不需執行。

維護工作可沿用你偏好的 GPT-6.2 / Medium；網站本身不使用模型服務，也沒有持續的模型費用。此次工作未變更聊天室模型設定。

## 與 Claude / Codex 接續修改

此儲存庫的 main 是正式版本，更新 main 會自動重新發布網站。每次先取得最新版，由一位工具修改、另一位檢查；重要修改先建立分支與 Pull Request，檢查後才合併。

請先讀 SPEC.md、RESEARCH.md、TEST_REPORT.md，再修改 index.html。維持單檔、零付費 API、手動模式透明、全球預估與個人時間分離，不自動填入個人重置。不得把第三方預測寫成官方確認。保留 localStorage v1 資料相容性；修改時間或儲存邏輯後執行 node test.cjs（Node.js 22+），並檢查手機版與重新整理保存。

個人設定僅存在各使用者瀏覽器，不要把個人時間或用量寫死進公開原始碼。
