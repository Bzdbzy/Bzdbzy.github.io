export interface ProjectItem {
  name: string;
  tagline: string;
  href?: string;
  status?: string;
  notes?: Array<{
    title: string;
    href: string;
    date: string;
  }>;
}

export const SITE = {
  title: 'bzd',
  subtitle: '嵌入式研发 · AI 工具实践与思考记录',
  author: 'bzd',
  siteUrl: 'https://bzdbzy.github.io',
  description:
    '把工作中利用 AI 学习与折腾的过程沉淀下来：从意图到记录，从记录到长期记忆。涵盖嵌入式工程、AI 工作流、实用提示词与个人项目实验。',
  intro: [
    '嵌入式软件工程师，也在持续探索 AI Agent、工具链与人机协作的边界。',
    '这里用来沉淀「从意图到记录，再变成长期记忆」的真实过程——包含正在打磨的小工具、复盘文章和可复用的提示词。',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/Bzdbzy' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    name: 'AI_CONFIG',
    tagline: '基于 CC-Switch 单源架构的多电脑 AI 编程配置与 Skills 明文同步工具。',
    href: 'https://github.com/Bzdbzy/AI_CONFIG',
    status: '使用中',
    notes: [
      {
        title: '把多机 AI 配置从 1555 行精简到单源明文同步',
        href: '/writings/02-ai-config-refactor/',
        date: '26.12.26',
      },
    ],
  },
  {
    name: 'photoDel',
    tagline: '用 AI 辅助筛选与整理手机相册的 Android 小工具。',
    status: '开发中',
  },
  {
    name: '小椰对话 / 生图 V3',
    tagline: '轻量化的个人网页端对话与生图交互实验。',
    status: '规划中',
  },
];
