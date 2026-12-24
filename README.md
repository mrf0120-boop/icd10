# ICD-10 快查

中英文對照的 ICD-10-CM 診斷碼查詢工具。非官方工具，不是健保署產品。

## 放上 GitHub Pages
1. 登入 github.com，按 New repository，取名（例如 icd10），選 Public，建立。
2. 在新儲存庫按 Add file → Upload files，把這個資料夾裡的「所有檔案」一起拖進去（不是拖資料夾、也不是 zip），按 Commit changes。
3. Settings → Pages → Source 選 Deploy from a branch，分支選 main、資料夾選 / (root)，按 Save。
4. 等幾分鐘，網址是 https://帳號.github.io/icd10/

## 手機安裝
- iPhone：用 Safari 開網址 → 分享 → 加入主畫面。
- Android：用 Chrome 開網址 → 右上角選單 → 安裝應用程式（或加到主畫面）。
- 加好後先連網從主畫面圖示開一次，看到畫面後就可以離線使用。

## 更新
把新的檔案上傳覆蓋（全部一起）。手機連網開一次會在背景下載，下次開啟就是新版。

## 資料來源與限制
- 代碼與中英文品名：衛生福利部中央健康保險署 2023年版中文版 ICD-10-CM（115.08.27 更新），經 GitHub 專案 whyfenta/GTsloth-s-eye 的 CSV 轉檔。未逐筆與官方檔比對。
- 縮寫、俗稱、科別與部位常用清單、慢性病清單為自行整理。
- 申報請依病歷記載與編碼指引確認。常見慢性病清單不等於慢箋適用範圍。
- 公開儲存庫任何人都看得到，請勿放入任何病人資料。收藏與釘選只存在使用者自己的裝置。
