# 家計簿アプリ（Kakeibo）

シンプルで使いやすい家計簿アプリケーションです。ピンクを基調としたポップなデザインで、楽しく家計管理ができます。

## 🌸 特徴

- **簡単な収支管理**: 直感的なUIで日々の収支を記録
- **カテゴリ分類**: カスタマイズ可能なカテゴリで支出を整理
- **予算管理**: 月次・年次の予算設定と追跡
- **ビジュアルレポート**: グラフで収支を可視化
- **レスポンシブデザイン**: PC・スマホ両対応
- **安全なデータ管理**: JWT認証によるセキュアな環境

## 🛠 技術スタック

### バックエンド
- Kotlin + Spring Boot
- PostgreSQL
- JWT認証
- JPA/Hibernate

### フロントエンド
- React + Next.js（BFFアーキテクチャ）
- TypeScript
- Tailwind CSS
- Zustand（状態管理）
- Recharts（グラフ表示）

### インフラ
- Docker Compose
- Nginx（本番環境）

## 🚀 開発環境のセットアップ

### 前提条件
- Docker Desktop
- Git

### 手順

1. リポジトリのクローン
```bash
git clone https://github.com/yourusername/kakeibo.git
cd kakeibo
```

2. 環境変数の設定
```bash
# バックエンド用
cp backend/.env.example backend/.env

# フロントエンド用
cp frontend/.env.example frontend/.env
```

3. Docker Composeで起動
```bash
docker-compose up -d
```

4. アプリケーションへアクセス
- フロントエンド: http://localhost:3000
- バックエンドAPI: http://localhost:8080
- PostgreSQL: localhost:5432

## 📁 プロジェクト構造

```
kakeibo/
├── backend/           # Kotlin Spring Bootアプリケーション
│   ├── src/
│   ├── build.gradle.kts
│   └── Dockerfile
├── frontend/          # Next.js フロントエンド
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── database/          # データベース関連
│   ├── migrations/    # SQLマイグレーション
│   └── seeds/         # シードデータ
├── docs/              # ドキュメント
└── docker-compose.yml
```

## 🔧 開発コマンド

### バックエンド
```bash
# ビルド
cd backend && ./gradlew build

# テスト実行
./gradlew test

# 開発サーバー起動
./gradlew bootRun
```

### フロントエンド
```bash
# 依存関係インストール
cd frontend && npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# 本番サーバー起動
npm start
```

### データベース
```bash
# PostgreSQLに接続
docker exec -it kakeibo-postgres psql -U kakeibo -d kakeibo_db

# マイグレーション実行（自動実行されます）
docker-compose up postgres
```

## 📊 主な機能

### 1. ユーザー管理
- ユーザー登録・ログイン
- プロフィール管理

### 2. 取引管理
- 収入・支出の記録
- カテゴリ別分類
- 日付別フィルタリング

### 3. カテゴリ管理
- デフォルトカテゴリ
- カスタムカテゴリの作成
- アイコン・色のカスタマイズ

### 4. 予算管理
- 月次予算の設定
- カテゴリ別予算
- 予算消化率の確認

### 5. レポート機能
- 月次収支サマリー
- カテゴリ別支出グラフ
- 推移グラフ

## 🎨 デザインガイドライン

- **メインカラー**: ピンク (#EC4899)
- **サブカラー**: オレンジ (#F59E0B)
- **アクセントカラー**: ティール (#14B8A6)
- **フォント**: Noto Sans JP
- **角丸**: 大きめの角丸でポップな印象

## 🤝 コントリビューション

プルリクエストを歓迎します！
1. このリポジトリをフォーク
2. 機能ブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📝 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 📧 お問い合わせ

質問や提案がある場合は、Issueを作成してください。