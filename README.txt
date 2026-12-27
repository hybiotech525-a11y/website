鴻蘊生技有限公司｜CIS 官方網站整合版
==================================

開始預覽
1. 將整份 ZIP 解壓縮在同一資料夾。
2. 用 Chrome 或 Edge 開啟 index.html，能瀏覽首頁，以及下拉選單中的全部 11 個正式頁面。
3. Google Maps、Facebook、Instagram、LINE 和購物商城需連網。

部署
將 ZIP 解壓縮後的全部檔案及 assets/、舊網址轉向資料夾、.nojekyll、robots.txt、sitemap.xml 上傳至原本網站的部署根目錄（不是上傳 ZIP 本身）。如原站已經設定自訂網域、GitHub Pages 或 DNS，保留既有設定；此包未修改網域/DNS，也未發布。
部署後應檢查 https://hybt525.com/、HTTPS、Google Maps、社群及購物商城連結。
Google Search Console 可提交 https://hybt525.com/sitemap.xml。

正式頁面
首頁 index.html：首頁淡出圖＋5 款輪播，無其他內容區塊；頁首及頁尾維持全站導覽。
關於公司 about.html
產品總覽 product.html、芯顧存 Q10 q10.html、舒涼 × 療肺草 spray.html
草本研究 research.html：同頁各主題錨點。
合作方式 cooperation.html：#dealer 實體店面經銷、#reseller 個人代銷／一件代發、#affiliate 團購分潤。
聯絡我們 contact.html：公司資訊、Google Maps、導航，官方 Facebook、Instagram、LINE。
安全交易機制 payment.html、隱私權政策 privacy.html、退費／退換貨政策 return.html：保留原本正文及圖像。

首頁的圖片配置
首頁淡出圖桌機 2560×1200，手機 1283×2436。
五款輪播桌機 2560×1100，手機 1125×1500，依裝置使用 picture/source 載入合適的圖，不拉伸不裁切。使用原先確認的插圖及第04款桌機 LOGO H 修正版，保持原尺寸轉 WebP 以縮短載入。淡出圖同分頁工作階段只播放一次，可略過；輪播每6秒淡入淡出，支援上一張、下一張、圓點、暫停、鍵盤與手機滑動，系統減少動畫設定優先。
輪播 01→q10.html、02→spray.html、03→research.html、04→cooperation.html#dealer、05→cooperation.html#affiliate（團購合作入口）。
客戶服務下拉包含 4 項，未把舊「最新公告」「常見問題」項目加回選單。
原本 dealer.html/reseller.html/affiliate.html 及同名舊資料夾網址轉向同一合作頁錨點；其他原有資料夾網址亦有相容轉向。未列於定稿選單的舊公告及FAQ網址轉至聯絡服務。舊 cart.html、shop.html 轉至原有購物商城。

CIS 與 SEO
全站使用原始 LOGO、圖示和使用者確認的各頁內容，統一導覽與頁尾社群連結，沒有添加額外廣告宣稱。
11 個正式頁面設獨立標題與描述、canonical、Open Graph、Twitter Card、JSON-LD；舊網址與404 noindex；sitemap 只包含正式頁面。
已檢查本地檔案、頁面路由、錨點、SEO 資料、輪播 JavaScript 邏輯及各裝置原圖尺寸。此工作環境未提供可執行的本地 Chromium／Firefox，尚待部署後實機桌機及手機瀏覽檢查。原官網此前曾回傳 502，未進行上線操作。
