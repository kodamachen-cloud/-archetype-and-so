export const questions = [
    {
        category: "Philosophical Context",
        text: "当你凝视地平线时，你认为那种“远方”是？",
        options: [
            { text: "一个等待被理性解构的客观空间", scores: { philosophical: 3, ontological: 1 } },
            { text: "自我意识向无限延伸的投影", scores: { aesthetic: 3, writing: 1 } },
            { text: "历史长河中被遗忘的某个瞬间", scores: { ontological: 3, philosophical: 1 } }
        ]
    },
    {
        category: "Writing Theory",
        text: "在创作中，语言对你而言更像是？",
        options: [
            { text: "精准切开现实的手术刀", scores: { writing: 3, philosophical: 1 } },
            { text: "试图捕捉不可言说之物的渔网", scores: { aesthetic: 3, ontological: 2 } },
            { text: "构建独立世界的坚固砖石", scores: { philosophical: 2, writing: 2 } }
        ]
    },
    {
        category: "Ontological Depth",
        text: "艺术作品的真实性来源于？",
        options: [
            { text: "它与客观现实的绝对重合", scores: { ontological: 1, philosophical: 3 } },
            { text: "它在创作者心中激起的战栗", scores: { aesthetic: 3, writing: 2 } },
            { text: "它揭示了存在本身的某种匮乏", scores: { ontological: 3, philosophical: 2 } }
        ]
    },
    {
        category: "Philosophical Context",
        text: "关于“命运”，你更倾向于认为它是？",
        options: [
            { text: "社会契约与因果链条的必然", scores: { philosophical: 3, writing: 1 } },
            { text: "一种悲剧性的审美完成度", scores: { aesthetic: 3, ontological: 1 } },
            { text: "无意义虚无中的偶然闪烁", scores: { ontological: 3, aesthetic: 1 } }
        ]
    },
    {
        category: "Aesthetics",
        text: "什么样的色彩最能代表你眼中的“文学”？",
        options: [
            { text: "极简的黑白，如同真理的骨骼", scores: { philosophical: 3, ontological: 1 } },
            { text: "复杂的灰度，如同人性的暧昧", scores: { aesthetic: 3, writing: 2 } },
            { text: "浓烈到令人窒息的色块", scores: { writing: 3, aesthetic: 1 } }
        ]
    },
    {
        category: "Writing Theory",
        text: "一个优秀的结尾应当是？",
        options: [
            { text: "逻辑的闭环，让一切回到原位", scores: { philosophical: 3, writing: 1 } },
            { text: "开放的伤口，让读者感到痛楚", scores: { writing: 3, aesthetic: 2 } },
            { text: "消失的脚注，回归存在的静默", scores: { ontological: 3, philosophical: 1 } }
        ]
    },
    {
        category: "Ontological Depth",
        text: "如果没有读者，你认为作品本身是否依然具备意义？",
        options: [
            { text: "是的，它的存在即是意义的自证", scores: { ontological: 3, philosophical: 1 } },
            { text: "不，意义是在对话中被发明出来的", scores: { philosophical: 2, writing: 2 } },
            { text: "它会化作一种纯粹的审美客体", scores: { aesthetic: 3, ontological: 1 } }
        ]
    },
    {
        category: "Aesthetics",
        text: "你如何看待“破碎”？",
        options: [
            { text: "那是逻辑崩塌后的残余", scores: { philosophical: 2, ontological: 1 } },
            { text: "破碎本身就是一种高级的结构", scores: { writing: 3, aesthetic: 2 } },
            { text: "世界最本质的呈现方式", scores: { ontological: 3, aesthetic: 1 } }
        ]
    },
    {
        category: "Writing Theory",
        text: "风格（Style）是作者的？",
        options: [
            { text: "用来装点思想的华丽外衣", scores: { aesthetic: 3, writing: 1 } },
            { text: "无法摆脱的生理本能", scores: { ontological: 3, writing: 2 } },
            { text: "对世界理解后的形式表达", scores: { philosophical: 2, writing: 2 } }
        ]
    },
    {
        category: "Philosophical Context",
        text: "现代性的本质是？",
        options: [
            { text: "神圣性的消退与理性的胜利", scores: { philosophical: 3, ontological: 1 } },
            { text: "无尽的碎片与感官的加速", scores: { aesthetic: 3, writing: 2 } },
            { text: "人类在历史中的彻底迷失", scores: { ontological: 3, philosophical: 2 } }
        ]
    },
    {
        category: "Ontological Depth",
        text: "虚构（Fiction）是对现实的？",
        options: [
            { text: "精准的模拟", scores: { philosophical: 3, writing: 1 } },
            { text: "华丽的逃避", scores: { aesthetic: 3, ontological: 1 } },
            { text: "深度的重构", scores: { ontological: 3, writing: 2 } }
        ]
    },
    {
        category: "Aesthetics",
        text: "如果你可以居住在一段文字里，那文字是？",
        options: [
            { text: "冷静平实如百科全书的词条", scores: { philosophical: 3, writing: 1 } },
            { text: "繁复如同迷宫般的意识流", scores: { writing: 3, aesthetic: 2 } },
            { text: "空灵如同禅宗的公案", scores: { ontological: 3, aesthetic: 1 } }
        ]
    }
];

export const archetypes = {
    philosophical: {
        title: "启蒙解构者",
        representative: "尼采 (Friedrich Nietzsche)",
        quote: "每一个不曾翩翩起舞的日子，都是对生命的辜负。",
        description: "你不仅是文学的阅读者，更是文学背后的逻辑审判官。你相信文本应当承载真理，哪怕这真理是冰冷的。在你的世界里，结构优于装饰，理性高于情感。",
        ontology: "文学是理性的最高形式，是对混乱世界的终极编码。"
    },
    writing: {
        title: "巴洛克编织匠",
        representative: "博尔赫斯 (Jorge Luis Borges)",
        quote: "我心里一直都在暗暗设想，天堂应该是图书馆的模样。",
        description: "你迷恋文字本身的质感与张力。对他人的平铺直叙感到乏味，你追求的是在语言的极限处起舞。你倾向于通过形式的极端化来逼近存在的真相。",
        ontology: "形式即内容，文字的碰撞产生世界的裂纹。"
    },
    ontological: {
        title: "虚无注视者",
        representative: "卡夫卡 (Franz Kafka)",
        quote: "一本书必须是一把凿开我们心中冰海的斧子。",
        description: "你极其敏感于存在本身的脆弱。在阅读与创作中，你总是在寻找那些被遗漏的、不可言说的缝隙。你并不追求解决问题，只追求与深渊的对视。",
        ontology: "写作是一种对缺席的确认，是向无尽静默的致敬。"
    },
    aesthetic: {
        title: "印象派梦游人",
        representative: "加缪 (Albert Camus)",
        quote: "在隆冬，我终于知道，我身上有一个不可战胜的夏天。",
        description: "你拒绝被任何主义定义。对你而言，文学是一种纯粹的通感体验。你并不在意逻辑是否严密，只在意那一刻的色彩是否绚烂，光影是否留痕。",
        ontology: "美是通向真理的唯一捷径，哪怕它只是一场幻觉。"
    }
};
