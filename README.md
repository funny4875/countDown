# 倒數計時網頁

一個簡單、美觀的倒數計時網頁，可以部署在 GitHub Pages 上。

## 功能

- 🎯 自訂目標日期和時間
- ⏱️ 實時倒數計時（天、小時、分鐘、秒）
- 💾 自動儲存計時設定（使用 LocalStorage）
- 📱 響應式設計，支援手機和電腦
- 🎨 現代化的漸層設計

## 使用方法

1. 選擇目標日期和時間
2. 按下「開始計時」按鈕
3. 倒數計時會自動開始並實時更新
4. 可以按「重設」按鈕重新開始

## 部署到 GitHub Pages

### 方法 1：直接部署（推薦）

1. 將此 repo 的 Pages 設定改為使用 `main` branch（或你的主分支）
2. 確保 `index.html` 在 repository 根目錄
3. 訪問 `https://你的用戶名.github.io/countDown`

### 方法 2：使用 GitHub Actions 自動部署

建立 `.github/workflows/deploy.yml` 文件：

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy
      run: echo "Deployed to GitHub Pages"
```

## 技術架構

- **HTML**: 頁面結構
- **CSS**: 響應式設計和漸層樣式
- **JavaScript**: 倒數計時邏輯和 LocalStorage

## 特性

✅ 無需伺服器
✅ 無需編譯或構建
✅ 瀏覽器自動保存計時設定
✅ 完全離線使用

## 許可證

MIT