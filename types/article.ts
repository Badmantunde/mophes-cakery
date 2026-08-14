export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keyword: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  category: string;
  body: ArticleBlock[];
  faqs: ArticleFaq[];
}
