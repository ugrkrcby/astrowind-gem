import type { PaginateFunction } from 'astro';
import { getCollection, render } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Post, Taxonomy } from '~/types';
import type { Lang } from '~/i18n/routes';
import { APP_BLOG } from 'astrowind:config';
import { cleanSlug, CATEGORY_BASE, TAG_BASE } from './permalinks';

const getLangFromEntryId = (id: string): Lang => (id.startsWith('en/') ? 'en' : 'tr');

const getSlugFromEntryId = (id: string): string => cleanSlug(id.replace(/^(tr|en)\//, ''));

const generateLocalizedPermalink = (lang: Lang, slug: string): string => {
  return lang === 'en' ? `en/publications/${slug}` : `yayinlar/${slug}`;
};

const getNormalizedPost = async (post: CollectionEntry<'post'>): Promise<Post> => {
  const { id, data } = post;
  const { Content, remarkPluginFrontmatter } = await render(post);

  const {
    publishDate: rawPublishDate = new Date(),
    updateDate: rawUpdateDate,
    title,
    translationKey,
    excerpt,
    image,
    imageAlt,
    tags: rawTags = [],
    category: rawCategory,
    author,
    draft = false,
    metadata = {},
  } = data;

  const lang = getLangFromEntryId(id);
  const slug = getSlugFromEntryId(id);
  const publishDate = new Date(rawPublishDate);
  const updateDate = rawUpdateDate ? new Date(rawUpdateDate) : undefined;

  const category = rawCategory
    ? {
        slug: cleanSlug(rawCategory),
        title: rawCategory,
      }
    : undefined;

  const tags = rawTags.map((tag: string) => ({
    slug: cleanSlug(tag),
    title: tag,
  }));

  return {
    id,
    slug,
    lang,
    translationKey,
    permalink: generateLocalizedPermalink(lang, slug),

    publishDate,
    updateDate,

    title,
    excerpt,
    image,
    imageAlt,

    category,
    tags,
    author,
    draft,
    metadata,
    Content,
    readingTime: remarkPluginFrontmatter?.readingTime,
  };
};

const load = async function (): Promise<Array<Post>> {
  const posts = await getCollection('post');
  const normalizedPosts = posts.map(async (post) => await getNormalizedPost(post));

  return (await Promise.all(normalizedPosts))
    .sort((a, b) => b.publishDate.valueOf() - a.publishDate.valueOf())
    .filter((post) => !post.draft);
};

let _posts: Array<Post>;

export const isBlogEnabled = APP_BLOG.isEnabled;
export const isRelatedPostsEnabled = APP_BLOG.isRelatedPostsEnabled;
export const isBlogListRouteEnabled = APP_BLOG.list.isEnabled;
export const isBlogPostRouteEnabled = APP_BLOG.post.isEnabled;
export const isBlogCategoryRouteEnabled = APP_BLOG.category.isEnabled;
export const isBlogTagRouteEnabled = APP_BLOG.tag.isEnabled;

export const blogListRobots = APP_BLOG.list.robots;
export const blogPostRobots = APP_BLOG.post.robots;
export const blogCategoryRobots = APP_BLOG.category.robots;
export const blogTagRobots = APP_BLOG.tag.robots;

export const blogPostsPerPage = APP_BLOG?.postsPerPage;

export const fetchPosts = async (lang?: Lang): Promise<Array<Post>> => {
  if (!_posts) {
    _posts = await load();
  }
  return lang ? _posts.filter((post) => (post.lang ?? 'tr') === lang) : _posts;
};

export const findPostsBySlugs = async (slugs: Array<string>): Promise<Array<Post>> => {
  if (!Array.isArray(slugs)) return [];
  const posts = await fetchPosts();
  return slugs.reduce((r: Array<Post>, slug: string) => {
    posts.some((post: Post) => slug === post.slug && r.push(post));
    return r;
  }, []);
};

export const findPostsByIds = async (ids: Array<string>): Promise<Array<Post>> => {
  if (!Array.isArray(ids)) return [];
  const posts = await fetchPosts();
  return ids.reduce((r: Array<Post>, id: string) => {
    posts.some((post: Post) => id === post.id && r.push(post));
    return r;
  }, []);
};

export const findLatestPosts = async ({ count, lang }: { count?: number; lang?: Lang }): Promise<Array<Post>> => {
  const _count = count || 4;
  const posts = await fetchPosts(lang);
  return posts ? posts.slice(0, _count) : [];
};

export const findTranslatedPost = async (post: Post): Promise<Post | undefined> => {
  if (!post.translationKey) return undefined;
  const targetLang: Lang = (post.lang ?? 'tr') === 'tr' ? 'en' : 'tr';
  const posts = await fetchPosts(targetLang);
  return posts.find((candidate) => candidate.translationKey === post.translationKey);
};

export const getStaticPathsBlogList = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogListRouteEnabled) return [];

  const trPosts = await fetchPosts('tr');
  const enPosts = await fetchPosts('en');

  const trPages = paginate(trPosts, {
    params: { blog: 'yayinlar' },
    pageSize: blogPostsPerPage,
    props: { lang: 'tr' as Lang },
  });

  const enPages = paginate(enPosts, {
    params: { blog: 'en/publications' },
    pageSize: blogPostsPerPage,
    props: { lang: 'en' as Lang },
  });

  return [...trPages, ...enPages];
};

export const getStaticPathsBlogPost = async () => {
  if (!isBlogEnabled || !isBlogPostRouteEnabled) return [];
  return (await fetchPosts()).flatMap((post) => ({
    params: {
      blog: post.permalink,
    },
    props: { post },
  }));
};

export const getStaticPathsBlogCategory = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogCategoryRouteEnabled) return [];

  const posts = await fetchPosts();
  const categories: Record<string, Taxonomy> = {};
  posts.forEach((post) => {
    if (post.category?.slug) {
      categories[post.category.slug] = post.category;
    }
  });

  return Object.keys(categories).flatMap((categorySlug) =>
    paginate(
      posts.filter((post) => post.category?.slug && categorySlug === post.category.slug),
      {
        params: { category: categorySlug, blog: CATEGORY_BASE || undefined },
        pageSize: blogPostsPerPage,
        props: { category: categories[categorySlug] },
      }
    )
  );
};

export const getStaticPathsBlogTag = async ({ paginate }: { paginate: PaginateFunction }) => {
  if (!isBlogEnabled || !isBlogTagRouteEnabled) return [];

  const posts = await fetchPosts();
  const tags: Record<string, Taxonomy> = {};
  posts.forEach((post) => {
    if (Array.isArray(post.tags)) {
      post.tags.forEach((tag) => {
        tags[tag.slug] = tag;
      });
    }
  });

  return Object.keys(tags).flatMap((tagSlug) =>
    paginate(
      posts.filter((post) => Array.isArray(post.tags) && post.tags.find((elem) => elem.slug === tagSlug)),
      {
        params: { tag: tagSlug, blog: TAG_BASE || undefined },
        pageSize: blogPostsPerPage,
        props: { tag: tags[tagSlug] },
      }
    )
  );
};

export async function getRelatedPosts(originalPost: Post, maxResults: number = 3): Promise<Post[]> {
  const allPosts = await fetchPosts(originalPost.lang ?? 'tr');
  const originalTagsSet = new Set(originalPost.tags ? originalPost.tags.map((tag) => tag.slug) : []);

  const postsWithScores = allPosts.reduce((acc: { post: Post; score: number }[], iteratedPost: Post) => {
    if (iteratedPost.id === originalPost.id) return acc;

    let score = 0;
    if (iteratedPost.category && originalPost.category && iteratedPost.category.slug === originalPost.category.slug) {
      score += 5;
    }
    if (iteratedPost.tags) {
      iteratedPost.tags.forEach((tag) => {
        if (originalTagsSet.has(tag.slug)) score += 1;
      });
    }

    acc.push({ post: iteratedPost, score });
    return acc;
  }, []);

  postsWithScores.sort((a, b) => b.score - a.score);
  return postsWithScores.slice(0, maxResults).map((entry) => entry.post);
}