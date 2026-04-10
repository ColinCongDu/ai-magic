import { defineConfig, type DefaultTheme } from 'vitepress';
import mathjax3 from 'markdown-it-mathjax3';

export default defineConfig({
    title: `Colin Du's Ai Magic`,
    description: '这是一个使用 VitePress 构建的网站',
    base: "/ai-magic/",
    srcDir: './docs',
    themeConfig: {
        nav: [
            ...nav(),
            {
                text: '主站',
                link: "https://ducolin.github.io/mrdu/" 
            }
        ],
        sidebar: {
            '/guide/': sidebarGuide(),
            '/ai-code/': sidebarAiCode()
        },
        outline: {
            level: [2, 4],
            label: '内容导航'
        },
        socialLinks: [
            { icon: "github", link: "https://github.com/DuColin/ai-magic" },
        ],
        lastUpdated: {
            text: "最后更新于",
            formatOptions: {
                dateStyle: "short",
                timeStyle: "medium",
            },
        },
        footer: {
            message: "基于 MIT 许可发布",
            copyright: `版权所有 © 2019-${new Date().getFullYear()} 杜聪聪`,
        },
    },
    markdown: {
        config: (md) => {
            md.use(mathjax3);
        }
    }
});

function nav(): DefaultTheme.NavItem[] {
    return [
        {
            text: '入门指南',
            link: '/guide/LLM',
        },
        {
            text: 'Ai编程',
            link: '/ai-code/'
        }
    ];
}

function sidebarGuide(): DefaultTheme.SidebarItem[] {
    return [
        {
            text: '基本概念',
            items: [
                {
                    text: '大语言模型',
                    link: '/guide/LLM'
                },
                {
                    text: 'Agent',
                    link: '/guide/Agent'
                },
                {
                    text: 'token',
                    link: '/guide/token'
                },
                {
                    text: 'skill',
                    link: '/guide/skill'
                },
                {
                    text: 'MCP',
                    link: '/guide/MCP'
                }
            ]
        },
    ]
}

function sidebarAiCode(): DefaultTheme.SidebarItem[] {
    return [
        {
            text: 'Ai编程',
            link: '/ai-code/'
        }
    ]
}
