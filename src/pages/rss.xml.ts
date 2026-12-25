import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async () => {
  const writings = await getCollection('writings', ({ data }) => !data.draft);
  const prompts = await getCollection('prompts', ({ data }) => !data.draft);

  const items = [
    ...writings.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      date: e.data.date,
      url: new URL(`/writings/${e.id}/`, SITE.siteUrl).toString(),
    })),
    ...prompts.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      date: e.data.date,
      url: new URL(`/prompts/${e.id}/`, SITE.siteUrl).toString(),
    })),
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf());

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE.title)}</title>
    <link>${escapeXml(SITE.siteUrl)}</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>zh-CN</language>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <guid>${escapeXml(item.url)}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
