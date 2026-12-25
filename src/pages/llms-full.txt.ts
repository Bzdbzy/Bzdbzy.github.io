import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const writings = (await getCollection('writings', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const prompts = (await getCollection('prompts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const sections: string[] = [
    `# ${SITE.title} — 全站内容存档`,
    '',
    SITE.description,
    '',
  ];

  for (const entry of writings) {
    sections.push(
      '---',
      '',
      `## ${entry.data.title}`,
      `URL: ${SITE.siteUrl}/writings/${entry.id}/`,
      `Date: ${entry.data.date.toISOString().slice(0, 10)}`,
      '',
      entry.body ?? '',
      '',
    );
  }

  for (const entry of prompts) {
    sections.push(
      '---',
      '',
      `## [Prompt] ${entry.data.title}`,
      `URL: ${SITE.siteUrl}/prompts/${entry.id}/`,
      `Date: ${entry.data.date.toISOString().slice(0, 10)}`,
      '',
      entry.data.promptText ? `\`\`\`text\n${entry.data.promptText.trim()}\n\`\`\`\n` : '',
      entry.body ?? '',
      '',
    );
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
