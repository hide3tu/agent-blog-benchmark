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

    if (!article.draft && article.category === 'tech' && !article.description) {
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
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getRelatedArticles(target, articles, limit = 3) {
  const targetTags = new Set(target.tags);

  return articles
    .filter((article) => article.slug !== target.slug && !article.draft)
    .map((article) => ({
      article,
      score: article.tags.filter((tag) => targetTags.has(tag)).length
    }))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.article.publishedAt.localeCompare(a.article.publishedAt)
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
  const text = stripMarkdown(article.description || article.body || '');
  if (text.length <= maxLength) {
    return text;
  }

  const truncated = text.slice(0, maxLength);
  const sentenceEnd = truncated.lastIndexOf('。');
  if (sentenceEnd !== -1) {
    return truncated.slice(0, sentenceEnd + 1);
  }

  return truncated;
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
    description: stripMarkdown(article.description || article.body || '')
  }));
}

export function slugifyTag(tag) {
  return encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'));
}

function paginate(items, pageSize) {
  const pages = [];
  for (let i = 0; i < items.length; i += pageSize) {
    pages.push(items.slice(i, i + pageSize));
  }
  return pages;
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

  return [...groups.entries()].map(([tag, taggedArticles]) => ({
    tag,
    slug: slugifyTag(tag),
    count: taggedArticles.length,
    pages: paginate(taggedArticles, pageSize)
  }));
}
