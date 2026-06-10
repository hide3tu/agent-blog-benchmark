import { articles } from '../src/articles.js';
import { buildRssItems, buildTagArchive, getPublishedArticles, validateArticles } from '../src/blog.js';

const errors = validateArticles(articles);

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const siteUrl = 'https://example.invalid';
const payload = {
  articles: getPublishedArticles(articles).map((article) => article.slug),
  rss: buildRssItems(articles, siteUrl).map((item) => item.link),
  tags: buildTagArchive(articles).map((archive) => ({
    tag: archive.tag,
    count: archive.count,
    pages: archive.pages.length
  }))
};

console.log(JSON.stringify(payload, null, 2));
