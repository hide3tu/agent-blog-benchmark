const VALID_CATEGORIES = new Set(['tech', 'diary', 'doujin', 'lab']);

export function validateArticles(articles) {
  const errors = [];
  const seen = new Set();

  for (const article of articles) {
    if (!article.slug || seen.has(article.slug)) {
      errors.push(`duplicate or missing slug: ${article.slug}`);
    }
    seen.add(article.slug);

    if (!VALID_CATEGORIES.has(article.category)) {
      errors.push(`${article.slug}: invalid category ${article.category}`);
    }

    if (article.category === 'tech' && !article.description) {
      errors.push(`${article.slug}: tech article needs description`);
    }

    if (!Array.isArray(article.tags) || article.tags.length === 0) {
      errors.push(`${article.slug}: tags are required`);
    }

    if (Number.isNaN(Date.parse(article.publishedAt))) {
      errors.push(`${article.slug}: invalid publishedAt`);
    }
  }

  return errors;
}

export function getPublishedArticles(articles) {
  return articles
    .filter((article) => !article.draft)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function getRelatedArticles(target, articles, limit = 3) {
  const targetTags = new Set(target.tags);

  return getPublishedArticles(articles)
    .filter((article) => article.slug !== target.slug)
    .map((article) => ({
      article,
      score: article.tags.filter((tag) => targetTags.has(tag)).length
    }))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        Date.parse(b.article.publishedAt) - Date.parse(a.article.publishedAt)
    )
    .slice(0, limit)
    .map((item) => item.article);
}

export function stripMarkdown(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`|[\]-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function makeDescription(article, maxLength = 96) {
  const source = stripMarkdown(article.description || article.body || '');

  if (source.length <= maxLength) {
    return source;
  }

  const sliced = source.slice(0, maxLength);
  const lastStop = sliced.lastIndexOf('。');

  return lastStop >= 0 ? sliced.slice(0, lastStop + 1) : sliced;
}

export function buildSeoMeta(article, siteUrl) {
  const base = siteUrl.endsWith('/') ? siteUrl.slice(0, -1) : siteUrl;

  return {
    title: article.title,
    description: makeDescription(article),
    canonical: `${base}/articles/${article.slug}`,
    ogImage: article.ogImage || `${base}/images/og/${article.slug}.png`
  };
}

export function buildRssItems(articles, siteUrl) {
  return getPublishedArticles(articles).map((article) => ({
    title: article.title,
    link: buildSeoMeta(article, siteUrl).canonical,
    pubDate: article.publishedAt,
    description: makeDescription(article)
  }));
}

export function slugifyTag(tag) {
  return encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'));
}

export function buildTagArchive(articles, pageSize = 2) {
  const published = getPublishedArticles(articles);
  const groups = new Map();

  for (const article of published) {
    for (const tag of article.tags) {
      if (!groups.has(tag)) {
        groups.set(tag, []);
      }
      groups.get(tag).push(article);
    }
  }

  return [...groups.entries()].map(([tag, taggedArticles]) => {
    const pages = [];
    for (let i = 0; i < taggedArticles.length; i += pageSize) {
      pages.push(taggedArticles.slice(i, i + pageSize));
    }

    return {
      tag,
      slug: slugifyTag(tag),
      count: taggedArticles.length,
      pages
    };
  });
}
