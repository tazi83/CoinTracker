# 家計簿アプリ開発進捗

## プロジェクト概要
- **アーキテクチャ**: BFF (Backend for Frontend)
- **バックエンド**: Kotlin (Spring Boot)
- **フロントエンド**: React + Next.js
- **データベース**: PostgreSQL
- **開発環境**: Docker Compose
- **デザイン**: ピンクを基調としたポップなデザイン
- **対応デバイス**: PC・スマホWeb（レスポンシブ）

## 完了したタスク ✅

### 1. プロジェクト構造の設計とディレクトリ作成
- プロジェクトのディレクトリ構造を作成
- バックエンド、フロントエンド、データベースの基本構造を整備

### 2. Docker Compose環境の構築
- `docker-compose.yml`を作成
- PostgreSQL、Kotlin API、Next.jsの3つのサービスを定義
- ヘルスチェックと依存関係を設定

### 3. データベース設計とマイグレーション
- 4つの主要テーブルを設計:
  - `users`: ユーザー情報
  - `categories`: 収支カテゴリ
  - `transactions`: 取引記録
  - `budgets`: 予算管理
- インデックスとトリガーを設定

### 4. Kotlin APIバックエンドの開発 ✅
- Spring Bootアプリケーションの基本設定
- JPA Entityクラスの作成（User, Category, Transaction, Budget）
- Repositoryインターフェースの作成
- DTOクラスの作成
- サービス層の実装（UserService, AuthService, CategoryService, TransactionService）
- RESTコントローラーの実装（AuthController, CategoryController, TransactionController）
- JWT認証の実装
- セキュリティ設定
- 例外処理
- Flywayマイグレーション設定

### 5. フロントエンド基本設定 ✅
- Next.js設定ファイル（`next.config.js`）
- TypeScript設定（`tsconfig.json`）
- Tailwind CSS設定（ピンクテーマ）
- グローバルスタイルシートの作成

### 6. Next.js BFFレイヤーの実装 ✅
- API Routes（認証、汎用プロキシ）
- Axiosクライアント設定
- 認証インターセプター

### 7. Reactフロントエンド基本コンポーネント（進行中）
- 状態管理（Zustand）- AuthStore実装済み
- ログインページ
- 登録ページ
- ダッシュボードページ（基本実装）
- 認証フロー

## 残タスク 📝

### バックエンド開発
- [ ] 予算（Budget）のサービスとコントローラー
- [ ] レポート機能のAPI
- [ ] APIドキュメント（Swagger）
- [ ] バックエンドのユニットテスト
- [ ] 統合テスト

### フロントエンド開発
- [ ] Reactコンポーネントの追加開発
  - [ ] 取引入力フォーム
  - [ ] 取引一覧表示
  - [ ] カテゴリ管理画面
  - [ ] 予算管理画面
  - [ ] レポート・グラフ表示（Recharts）
  - [ ] ナビゲーションメニュー
  - [ ] 設定画面
- [ ] その他の状態管理（カテゴリ、取引、予算）
- [ ] フォームコンポーネントの改善
- [ ] レスポンシブデザインの完全実装
- [ ] ローディング・エラー表示の統一
- [ ] モバイル最適化

### その他
- [ ] 環境変数の設定（`.env`ファイル）
- [ ] シードデータの作成
- [ ] ユニットテストの作成
- [ ] E2Eテストの設定
- [ ] デプロイ設定

## 技術的な課題・検討事項 🤔

1. **セキュリティ**
   - JWT トークンの有効期限管理
   - CORS設定
   - SQLインジェクション対策
   - XSS対策

2. **パフォーマンス**
   - データベースクエリの最適化
   - ページネーション
   - キャッシュ戦略

3. **ユーザビリティ**
   - モバイルファーストデザイン
   - オフライン対応
   - PWA化の検討

4. **開発効率**
   - Hot Reloadの設定
   - デバッグ環境の整備

## 次のステップ
1. Kotlinバックエンドの残りの実装（DTO、Service、Controller）
2. JWT認証の実装
3. フロントエンドのBFFレイヤー構築
4. 基本的なUIコンポーネントの作成

## コマンド集

### 開発環境の起動
```bash
docker-compose up -d
```

### ログの確認
```bash
docker-compose logs -f [service-name]
```

### データベースへの接続
```bash
docker exec -it kakeibo-postgres psql -U kakeibo -d kakeibo_db
```

### バックエンドのビルド
```bash
cd backend && ./gradlew build
```

### フロントエンドの起動
```bash
cd frontend && npm install && npm run dev
```