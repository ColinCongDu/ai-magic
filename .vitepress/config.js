export default {
    srcDir: './docs',
    title: "Colin Du's Ai Timeline",
    description: "这是一个使用 VitePress 构建的网站",
    themeConfig: {
        nav: [
            {
                text: "首页",
                link: "/"
            },
            {
                text: "术语表",
                link: "/glossary/"
            }
        ],
        outline: {
            level: [2, 3],
            label: '内容导航'
        }
    }
};