import { pluginCategoryMap } from './categories';

const SITE = 'Open WP Club';
const MAX_TITLE = 60;
const MIN_DESCRIPTION = 70;
const MAX_DESCRIPTION = 155;

export function truncateDescription(text: string, max = MAX_DESCRIPTION): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-–—]+$/, '');
  return `${base}…`;
}

export function pluginMetaDescription(description: string, name: string): string {
  const clean = description.replace(/\s+/g, ' ').trim();
  if (clean.length >= MIN_DESCRIPTION) return truncateDescription(clean);
  const base = clean && !/[.!?]$/.test(clean) ? `${clean}.` : clean;
  return truncateDescription(`${base || `${name} is a WordPress plugin.`} Free, open-source and GPL-licensed, from ${SITE}.`);
}

export function pluginCategoryKey(topics: string[]): string | undefined {
  const lower = topics.map((topic) => topic.toLowerCase());
  return Object.entries(pluginCategoryMap).find(([, category]) => lower.some((topic) => category.keywords.includes(topic)))?.[0];
}

export function pluginTitle(name: string, topics: string[]): string {
  const key = pluginCategoryKey(topics);
  const kind = key === 'woocommerce' ? 'Free WooCommerce Plugin' : key === 'seo' ? 'Free WordPress SEO Plugin' : 'Free WordPress Plugin';
  for (const candidate of [`${name} – ${kind} | ${SITE}`, `${name} – Free WordPress Plugin | ${SITE}`, `${name} | ${SITE}`]) {
    if (candidate.length <= MAX_TITLE) return candidate;
  }
  return name;
}
