# Logitech Campus Ambassador Quiz Web App

這是一個為羅技 (Logitech) 校園大使設計的 8 題適性測驗網頁應用。透過現代化的設計與互動感，幫助學生找到最適合自己的「羅技神隊友」。

## 技術棧 (Tech Stack)
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React

## 功能特點 (Features)
1. **8 題適性測驗**: 採用加權計分制，精準對應四種人格。
2. **四種風格人格**:
   - 定居圖書館的效率魔人
   - 反重力系的極簡玩家
   - 風格至上的靈感實驗家
   - 舞台中央的 C 位領航員
3. **精美結果卡片**: 「展覽特刊」風格卡片，支援實體產品圖片與導購連結。
4. **一鍵截圖模式**: 隱藏 UI 按鈕，方便使用者截圖分享至 IG/Threads。
5. **產品推薦**: 根據測驗結果推薦專屬產品、校園優惠價與導購連結。
6. **名單收集**: Lead Generation 表單（包含專屬優惠碼發送模擬）。

## 開始使用 (Getting Started)

### 自動化啟動
專案提供自動化啟動腳本 `start.sh`，會自動清理佔用的 Port 並啟動開發伺服器。

```bash
bash start.sh
```

### 手動啟動
1. 安裝套件:
   ```bash
   npm install
   ```
2. 啟動開發伺服器:
   ```bash
   npm run dev
   ```

## 檔案架構 (Structure)
- `src/data/quizData.js`: 題目與風格邏輯
- `src/components/`: 通用組件與測驗組件
- `src/App.jsx`: 主邏輯與狀態管理
- `tailwind.config.js`: 羅技品牌色系配置

## 注意事項
- 測驗邏輯目前使用加權計分，若需修改請至 `quizData.js`。
- Lead Generation 表單目前的後端 URL 為佔位符，請在 `App.jsx` 中替換為實際的 Google Apps Script URL。
