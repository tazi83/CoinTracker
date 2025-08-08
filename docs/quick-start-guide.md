# 家計簿アプリ クイックスタートガイド

## 🚀 5分で開発環境を構築

### 前提条件
- Docker Desktopがインストールされていること
- ポート3000、8080、5432が空いていること

### ステップ1: プロジェクトの起動

```bash
# プロジェクトディレクトリに移動
cd kakeibo

# Docker Composeで全サービスを起動
docker-compose up -d

# ログを確認（オプション）
docker-compose logs -f
```

### ステップ2: サービスの確認

起動が完了したら、以下のURLにアクセスできます：

- **フロントエンド**: http://localhost:3000
- **バックエンドAPI**: http://localhost:8080
- **データベース**: `postgresql://kakeibo:kakeibo_password@localhost:5432/kakeibo_db`

### ステップ3: 初期データの確認

PostgreSQLに接続して、テーブルが作成されていることを確認：

```bash
docker exec -it kakeibo-postgres psql -U kakeibo -d kakeibo_db

# テーブル一覧を表示
\dt

# 終了
\q
```

## 🔧 よく使うコマンド

### Docker関連

```bash
# サービスの起動
docker-compose up -d

# サービスの停止
docker-compose down

# サービスの再起動
docker-compose restart [service-name]

# ログの確認
docker-compose logs -f [service-name]

# コンテナに入る
docker exec -it [container-name] /bin/sh
```

### 開発関連

```bash
# バックエンドのビルド（コンテナ外で実行する場合）
cd backend
./gradlew build

# フロントエンドの開発（コンテナ外で実行する場合）
cd frontend
npm install
npm run dev
```

## 🐛 トラブルシューティング

### ポートが既に使用されている場合

```bash
# 使用中のポートを確認
lsof -i :3000
lsof -i :8080
lsof -i :5432

# プロセスを終了
kill -9 [PID]
```

### Dockerコンテナが起動しない場合

```bash
# コンテナの状態を確認
docker-compose ps

# 詳細なログを確認
docker-compose logs [service-name]

# クリーンな再起動
docker-compose down -v
docker-compose up -d --build
```

### データベース接続エラーの場合

1. PostgreSQLコンテナが正常に起動しているか確認
2. ヘルスチェックが通っているか確認
3. 環境変数が正しく設定されているか確認

## 🎯 開発の始め方

### 1. 新機能の追加

1. バックエンド：`backend/src/main/kotlin/com/kakeibo/`にクラスを追加
2. フロントエンド：`frontend/src/components/`にコンポーネントを追加

### 2. APIエンドポイントの追加

1. Kotlinでコントローラーを作成
2. Next.jsのAPI Routesでプロキシを設定
3. フロントエンドからAPIを呼び出し

### 3. デザインの変更

1. `frontend/tailwind.config.js`でテーマをカスタマイズ
2. `frontend/src/styles/globals.css`でグローバルスタイルを変更

## 📚 参考リンク

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## 💡 開発のヒント

1. **ホットリロード**: フロントエンドとバックエンドの両方でホットリロードが有効です
2. **デバッグ**: VS CodeやIntelliJ IDEAでリモートデバッグが可能です
3. **テスト**: `docker-compose exec backend ./gradlew test`でバックエンドのテストを実行
4. **DB GUI**: pgAdminやTablePlusでデータベースをGUIで管理できます

## 🤝 サポート

問題が解決しない場合は、以下をお試しください：

1. GitHubのIssuesを確認
2. `docs/`ディレクトリの他のドキュメントを参照
3. コミュニティに質問を投稿