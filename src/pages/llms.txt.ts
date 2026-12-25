import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PROJECTS, SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const writings = (await getCollection('writings', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const prompts = (await getCollection('prompts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const lines: string[] = [
    `# ${SITE.title}`,
    '',
    `> 全站正文文本合集见 ${SITE.siteUrl}/llms-full.txt`,
    '',
    `> ${SITE.description}`,
    '',
    '## 作品与实践',
    ...PROJECTS.map((p) => `- ${p.name}${p.href ? ` (${p.href})` : ''}: ${p.tagline}`),
    '',
    '## 文章与记录',
    ...writings.map(
      (e) =>
        `- [${e.data.title}](${SITE.siteUrl}/writings/${e.id}/) (${e.data.date.toISOString().slice(0, 10)}): ${e.data.description}`,
    ),
    '',
    '## 提示词与方法',
    ...prompts.map(
      (e) =>
        `- [${e.data.title}](${SITE.siteUrl}/prompts/${e.id}/) (${e.data.date.toISOString().slice(0, 10)}): ${e.data.description}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
