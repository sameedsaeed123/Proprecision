export type Block = { type: 'p' | 'h'; text: string } | { type: 'list'; items: string[] }
export type Article = { title: string; blocks: Block[] }
export type ArticleMap = Record<string, Article>
export type Job = { type: 'domestic' | 'international'; title: string; fields: Record<string, string> }
export type NavLink = { label: string; href: string; image?: string }
export type NavGroup = { label: string; href?: string; items?: NavLink[] }
