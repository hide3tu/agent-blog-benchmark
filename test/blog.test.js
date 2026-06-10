import assert from 'node:assert/strict';
import test from 'node:test';
import { articles } from '../src/articles.js';
import {
  buildRssItems,
  buildSeoMeta,
  buildTagArchive,
  getPublishedArticles,
  getRelatedArticles,
  makeDescription,
  stripMarkdown,
  validateArticles
} from '../src/blog.js';

const siteUrl = 'https://example.invalid/';

test('article metadata is valid', () => {
  assert.deepEqual(validateArticles(articles), []);
});

test('published articles exclude drafts and are sorted newest first', () => {
  const published = getPublishedArticles(articles);

  assert.equal(published.some((article) => article.draft), false);
  assert.deepEqual(
    published.map((article) => article.slug),
    [
      'agent-cli-benchmark-setup',
      'rss-canonical-regression',
      'related-articles-ranking',
      'markdown-description-cleanup',
      'tag-archive-pagination'
    ]
  );
});

test('related articles rank by shared tags and do not include drafts or self', () => {
  const target = articles.find((article) => article.slug === 'agent-cli-benchmark-setup');
  const related = getRelatedArticles(target, articles, 3);

  assert.deepEqual(
    related.map((article) => article.slug),
    [
      'rss-canonical-regression',
      'related-articles-ranking',
      'tag-archive-pagination'
    ]
  );
});

test('SEO metadata uses canonical article URLs and stable og fallback', () => {
  const article = articles.find((item) => item.slug === 'rss-canonical-regression');
  const meta = buildSeoMeta(article, siteUrl);

  assert.equal(meta.canonical, 'https://example.invalid/articles/rss-canonical-regression');
  assert.equal(meta.ogImage, 'https://example.invalid/images/og/rss-canonical-regression.png');
  assert.equal(meta.description.includes('#'), false);
  assert.equal(meta.description.includes('```'), false);
  assert.ok(meta.description.length <= 96);
});

test('description cleanup removes markdown and code, then prefers Japanese sentence boundaries', () => {
  const article = articles.find((item) => item.slug === 'markdown-description-cleanup');
  const cleaned = stripMarkdown(article.body);
  const description = makeDescription({ ...article, description: '', body: article.body }, 60);

  assert.equal(cleaned.includes('console.log'), false);
  assert.equal(description.includes('console.log'), false);
  assert.equal(description.includes('##'), false);
  assert.ok(description.endsWith('。'));
  assert.ok(description.length <= 60);
});

test('RSS contains public articles as absolute canonical links sorted newest first', () => {
  const rss = buildRssItems(articles, siteUrl);

  assert.deepEqual(
    rss.map((item) => item.link),
    [
      'https://example.invalid/articles/agent-cli-benchmark-setup',
      'https://example.invalid/articles/rss-canonical-regression',
      'https://example.invalid/articles/related-articles-ranking',
      'https://example.invalid/articles/markdown-description-cleanup',
      'https://example.invalid/articles/tag-archive-pagination'
    ]
  );
  assert.equal(rss.some((item) => item.link.includes('draft-private-agent-notes')), false);
  assert.equal(rss.some((item) => item.description.includes('```')), false);
});

test('tag archives include every public article tag with stable slugs and pagination', () => {
  const archives = buildTagArchive(articles, 2);
  const byTag = new Map(archives.map((archive) => [archive.tag, archive]));

  assert.equal(byTag.get('SEO').slug, 'seo');
  assert.equal(byTag.get('SEO').count, 3);
  assert.deepEqual(
    byTag.get('SEO').pages.map((page) => page.map((article) => article.slug)),
    [
      ['rss-canonical-regression', 'related-articles-ranking'],
      ['markdown-description-cleanup']
    ]
  );

  assert.equal(byTag.get('AIエージェント').slug, encodeURIComponent('aiエージェント'));
  assert.equal(byTag.get('AIエージェント').count, 1);
  assert.equal(byTag.has('運用'), false);
});
