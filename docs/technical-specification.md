# 家計簿アプリ技術仕様書

## システムアーキテクチャ

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   クライアント    │────▶│   Next.js BFF   │────▶│  Kotlin API     │
│  (React/Next.js) │     │  (API Routes)   │     │ (Spring Boot)   │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                                          │
                                                          ▼
                                                  ┌─────────────────┐
                                                  │   PostgreSQL    │
                                                  └─────────────────┘
```

## API仕様

### 認証エンドポイント

#### POST /api/auth/register
新規ユーザー登録
```json
// Request
{
  "email": "user@example.com",
  "password": "password123",
  "name": "山田太郎"
}

// Response
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "山田太郎",
  "token": "jwt-token"
}
```

#### POST /api/auth/login
ユーザーログイン
```json
// Request
{
  "email": "user@example.com",
  "password": "password123"
}

// Response
{
  "token": "jwt-token",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "山田太郎"
  }
}
```

### カテゴリエンドポイント

#### GET /api/categories
カテゴリ一覧取得
```json
// Response
{
  "categories": [
    {
      "id": "uuid",
      "name": "食費",
      "type": "expense",
      "icon": "restaurant",
      "color": "#FF6B6B",
      "isDefault": true
    }
  ]
}
```

#### POST /api/categories
カテゴリ作成
```json
// Request
{
  "name": "交通費",
  "type": "expense",
  "icon": "train",
  "color": "#4ECDC4"
}
```

### 取引エンドポイント

#### GET /api/transactions
取引一覧取得（ページネーション対応）
```json
// Query Parameters
?page=1&size=20&year=2024&month=1

// Response
{
  "transactions": [
    {
      "id": "uuid",
      "amount": 1500,
      "type": "expense",
      "description": "昼食",
      "transactionDate": "2024-01-15",
      "category": {
        "id": "uuid",
        "name": "食費",
        "icon": "restaurant",
        "color": "#FF6B6B"
      }
    }
  ],
  "totalPages": 5,
  "currentPage": 1,
  "totalElements": 100
}
```

#### POST /api/transactions
取引作成
```json
// Request
{
  "amount": 1500,
  "type": "expense",
  "categoryId": "uuid",
  "description": "昼食",
  "transactionDate": "2024-01-15"
}
```

### 予算エンドポイント

#### GET /api/budgets
予算一覧取得
```json
// Query Parameters
?year=2024&month=1

// Response
{
  "budgets": [
    {
      "id": "uuid",
      "amount": 50000,
      "periodType": "monthly",
      "year": 2024,
      "month": 1,
      "category": {
        "id": "uuid",
        "name": "食費"
      },
      "spent": 25000,
      "remaining": 25000
    }
  ]
}
```

### レポートエンドポイント

#### GET /api/reports/summary
月次サマリー取得
```json
// Query Parameters
?year=2024&month=1

// Response
{
  "income": 300000,
  "expense": 180000,
  "balance": 120000,
  "categoryBreakdown": [
    {
      "category": "食費",
      "amount": 45000,
      "percentage": 25
    }
  ]
}
```

## データベース仕様

### ERD（Entity Relationship Diagram）

```
users (1) ───────┬──── (*) categories
  │              │
  │              ├──── (*) transactions
  │              │
  └──────────────┴──── (*) budgets
```

### インデックス戦略
- `transactions`: `(user_id, transaction_date)` - 月次取引検索の高速化
- `categories`: `(user_id)` - ユーザー別カテゴリ検索
- `budgets`: `(user_id, year, month)` - 期間別予算検索

## セキュリティ仕様

### 認証・認可
- JWT（JSON Web Token）による認証
- トークン有効期限: 24時間
- リフレッシュトークン: 実装予定

### データ保護
- パスワード: BCryptによるハッシュ化
- HTTPS通信の強制
- SQLインジェクション対策: PreparedStatement使用
- XSS対策: 入力値のサニタイズ

### CORS設定
```
許可オリジン: http://localhost:3000（開発環境）
許可メソッド: GET, POST, PUT, DELETE
許可ヘッダー: Content-Type, Authorization
```

## パフォーマンス仕様

### キャッシュ戦略
- カテゴリ情報: 1時間キャッシュ
- 月次サマリー: 10分キャッシュ
- 静的アセット: 1年キャッシュ

### レスポンスタイム目標
- API: 200ms以内（95パーセンタイル）
- ページロード: 3秒以内（3G回線）

## UI/UX仕様

### デザインシステム

#### カラーパレット
- Primary: #EC4899（ピンク）
- Secondary: #F59E0B（オレンジ）
- Accent: #14B8A6（ティール）
- Success: #10B981
- Warning: #F59E0B
- Error: #EF4444

#### ブレークポイント
- Mobile: 0-639px
- Tablet: 640-1023px
- Desktop: 1024px+

#### フォント
- 日本語: Noto Sans JP
- 数字: Roboto Mono（等幅）

### アクセシビリティ
- WCAG 2.1 Level AA準拠
- キーボードナビゲーション対応
- スクリーンリーダー対応
- コントラスト比: 4.5:1以上

## 開発環境仕様

### 必要なツール
- Docker Desktop 4.0+
- Node.js 18+
- JDK 17+
- PostgreSQL 15+

### 推奨IDE
- バックエンド: IntelliJ IDEA
- フロントエンド: Visual Studio Code

### コード規約
- Kotlin: Kotlin Coding Conventions
- TypeScript: Airbnb Style Guide
- Git: Conventional Commits