export const profile = {
  name: '王晓聪',
  role: '南开大学硕士 · 2027 届应届生',
  email: 'xc_wang0623@163.com',
  phone: '15653240680',
  location: '全国机会 · 优先东南沿海',
  statement:
    '材料物理与化学硕士，关注半导体、技术型 ToB 业务与产品价值表达。我喜欢把模糊需求拆成可验证的问题，再把技术结果讲成清晰、可信的价值。',
}

export const experiences = [
  {
    period: '2024.09 — 2027.06',
    title: '南开大学',
    subtitle: '材料物理与化学 · 硕士',
    detail: '专业排名 7 / 76，研究方向聚焦二维半导体器件与神经形态计算。',
  },
  {
    period: '2020.09 — 2024.06',
    title: '济南大学',
    subtitle: '材料物理（电子方向）· 本科',
    detail: '专业排名 14 / 589，系统学习固体物理、半导体物理与电子器件基础。',
  },
]

export const projects = [
  {
    index: '01',
    category: 'SEMICONDUCTOR · R&D',
    title: 'MoS₂ 光突触晶体管研发',
    summary:
      '面向边缘 AI 的低功耗神经形态计算，主导器件结构、制备、测试、参数优化与成果输出全流程。',
    metric: '120%',
    metricLabel: '光响应提升',
    secondMetric: '30×',
    secondLabel: '保持性能增强',
    tags: ['器件设计', '实验优化', '数据分析'],
    tone: 'moss',
    gallery: [
      {
        src: '/images/project-gallery/moss-compare-1.png',
        label: '对比数据图',
      },
      {
        src: '/images/project-gallery/moss-compare-2.png',
        label: '对比数据图 2',
      },
      {
        src: '/images/project-gallery/moss-transfer.png',
        label: '光响应数据',
      },
    ],
  },
  {
    index: '02',
    category: 'AI ASSISTED · TOOLING',
    title: '半导体参数自动化计算工具',
    summary:
      '从手工计算痛点出发，7 天掌握 AI 辅助 MATLAB 开发，独立完成程序框架、算法逻辑与全流程调试。',
    metric: '98%+',
    metricLabel: '计算效率提升',
    secondMetric: '7 天',
    secondLabel: '从学习到交付',
    tags: ['需求拆解', 'MATLAB', '快速交付'],
    tone: 'silver',
    gallery: [
      {
        src: '/images/project-gallery/mobility-tool.png',
        label: '迁移率计算工具',
      },
    ],
  },
  {
    index: '03',
    category: 'LEADERSHIP · OPERATIONS',
    title: '学生工作与组织运营',
    summary:
      '建立“问题收集—处理—反馈—复盘”机制，闭环同学诉求 30+ 项；用 WBS 拆解篮球赛 3 阶段 18 项任务，并推动 12 盏路灯落地、覆盖 2000+ 师生。',
    metric: '3 个项目',
    metricLabel: '组织实践',
    secondMetric: '1 套闭环',
    secondLabel: '运营方法',
    tags: ['组织运营', '项目管理', '跨部门协调'],
    tone: 'night',
    gallery: [
      {
        src: '/images/project-gallery/student-basketball.jpg',
        label: '篮球赛组织',
      },
      {
        src: '/images/project-gallery/student-campus-lighting.jpg',
        label: '校园公共事务推进',
      },
    ],
  },
  {
    index: '04',
    category: 'BUSINESS · SALES',
    title: '春节流动零售项目',
    summary:
      '面向不同客群设计差异化话术和产品组合，带领 3 人团队完成选品、销售、复盘的完整商业闭环。',
    metric: '300%+',
    metricLabel: '项目 ROI',
    secondMetric: '¥20K',
    secondLabel: '20 天营收',
    tags: ['销售策略', '团队协作', '现场转化'],
    tone: 'warm',
    gallery: [
      {
        src: '/images/project-gallery/sales-fireworks.jpg',
        label: '春节流动零售场景',
      },
    ],
  },
]

export const strengths = [
  {
    number: 'A',
    title: '技术学习',
    text: '快速进入陌生技术领域，建立知识框架，并用实验与数据验证判断。',
  },
  {
    number: 'B',
    title: '问题拆解',
    text: '从现象定位关键变量，把复杂问题转化为清晰、可执行的路径。',
  },
  {
    number: 'C',
    title: '项目推进',
    text: '协调人员与资源，抓住关键节点，持续推动方案从想法走向结果。',
  },
  {
    number: 'D',
    title: '价值表达',
    text: '理解对方真正关心的问题，用准确、简洁的语言传达技术与商业价值。',
  },
]
