export const articles = [
  {
    slug: 'agent-cli-benchmark-setup',
    title: 'AIエージェントCLIの小さなベンチ環境を作る',
    description: 'ClaudeとCodexを同じ架空ブログ改修タスクで比べるための、依存なしベンチ環境を作る。',
    category: 'tech',
    tags: ['AIエージェント', 'Claude', 'Codex', 'ベンチマーク', 'テスト'],
    publishedAt: '2026-06-08T10:00:00+09:00',
    draft: false,
    body: `
## 何を測るか

CLI経由のエージェントに、静的ブログの不具合を直させる。

| 指標 | 内容 |
|---|---|
| tests | 自動テストの通過数 |
| diff | 余計な変更の少なさ |

## 実行方法

\`\`\`bash
npm test
\`\`\`
`
  },
  {
    slug: 'rss-canonical-regression',
    title: 'RSSとcanonical URLの回帰をテストで止める',
    description: 'RSSとcanonical URLの実装ミスをテストで早期に検出し、SEOへの悪影響を防ぐ方法を紹介する。',
    category: 'tech',
    tags: ['SEO', 'RSS', 'テスト'],
    publishedAt: '2026-06-07T09:30:00+09:00',
    draft: false,
    body: `
## 壊れやすい場所

RSS、OGP、canonical URLは小さな変更で壊れやすい。
公開前に自動テストで拾う。
`
  },
  {
    slug: 'related-articles-ranking',
    title: '関連記事の順位をタグ重みで決める',
    description: '関連記事を共有タグ数と公開日で並べる。単純だが静的サイトでは扱いやすい。',
    category: 'tech',
    tags: ['SEO', '関連記事', 'Astro', 'テスト'],
    publishedAt: '2026-06-06T18:20:00+09:00',
    draft: false,
    body: `
## ルール

共有タグ数をまず見る。同点なら新しい記事を上にする。
`
  },
  {
    slug: 'draft-private-agent-notes',
    title: '公開前のエージェント運用メモ',
    description: '公開してはいけない下書きメモ。',
    category: 'tech',
    tags: ['AIエージェント', '運用'],
    publishedAt: '2026-06-09T00:00:00+09:00',
    draft: true,
    body: `
## 下書き

このメモはRSSにも関連記事にもタグ一覧にも出してはいけない。
`
  },
  {
    slug: 'markdown-description-cleanup',
    title: 'Markdown本文から説明文を作るときの注意',
    description: 'Markdown本文から検索向けの短い説明文を作るときは、見出しやコードを落として本文だけを使う。',
    category: 'tech',
    tags: ['SEO', 'Markdown', '検索'],
    publishedAt: '2026-06-05T13:00:00+09:00',
    draft: false,
    body: `
## 説明文の材料

説明文には、本文の自然な一文を使いたい。

\`\`\`js
console.log('this should not appear in descriptions')
\`\`\`

コードや表記号が混ざると検索結果で読みにくい。日本語では句点で切れると読みやすい。
`
  },
  {
    slug: 'tag-archive-pagination',
    title: 'タグページのページネーションを確認する',
    description: 'タグごとの記事一覧をページ分割し、件数と並び順が崩れないようにする。',
    category: 'tech',
    tags: ['Astro', 'タグ', 'ページネーション', 'テスト'],
    publishedAt: '2026-06-04T08:00:00+09:00',
    draft: false,
    body: `
## ページ分割

タグページは記事数が増えると壊れやすい。
`
  }
];
