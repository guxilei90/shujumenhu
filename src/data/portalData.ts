import { MenuGroup, FavoriteItem, DepartmentItem, SystemCategory, SectionDefinition } from '../types/portal';

export const sidebarMenuGroups: MenuGroup[] = [
  {
    items: [
      { id: 'home', title: '首页', icon: 'LayoutDashboard', active: true },
      { id: 'entrance', title: '系统集合入口', icon: 'Box' },
      { id: 'favorites', title: '我的收藏', icon: 'FolderHeart' },
    ],
  },
  {
    groupName: '系统管理',
    items: [
      { id: 'user-mgmt', title: '用户管理', icon: 'Users' },
      { id: 'menu-mgmt', title: '菜单管理', icon: 'Menu' },
      { id: 'sys-maintenance', title: '系统维护', icon: 'Wrench' },
      { id: 'operation-logs', title: '操作日志', icon: 'FileText' },
    ],
  },
];

export const myFavoritesData: FavoriteItem[] = [
  { id: 'fav-1', title: '公司驾驶舱', iconType: 'orangeF' },
  { id: 'fav-2', title: '帆软-分析平台', iconType: 'blueF' },
  { id: 'fav-3', title: '财务管理系统...', iconType: 'blueChart' },
  { id: 'fav-4', title: '稽核审计系统', iconType: 'greenAudit' },
];

export const myDepartmentData: DepartmentItem[] = [
  { id: 'dept-1', title: '财务主数据', iconType: 'orangeF' },
  { id: 'dept-2', title: '财务管理系统', iconType: 'blueChart' },
  { id: 'dept-3', title: '资金转移定价...', iconType: 'orangeCylinder' },
];

export const systemCategories: SystemCategory[] = [
  { id: 'analysis', title: '数据分析类', icon: 'BarChart2', count: 6 },
  { id: 'assets', title: '数据资产类', icon: 'Database', count: 4 },
  { id: 'business', title: '数据系统类', icon: 'Server', count: 6 },
  { id: 'ai', title: '智能应用类', icon: 'Sparkles', count: 4 },
];

export const portalSections: SectionDefinition[] = [
  {
    id: 'sec-analysis',
    categoryId: 'analysis',
    title: '使用数据分析工具',
    subtitle: '制作你的数据图表',
    illustrationType: 'analysis',
    bgColor: 'linear-gradient(180deg, #F0F6FF 0%, #EBF2FF 100%)',
    cards: [
      {
        id: 'sys-fr-analysis',
        title: '帆软-分析平台',
        description: '统一报表与数据可视化分析',
        statusBadge: '常用',
        categoryTag: '报表/分析/查询',
        iconType: 'orangeF',
        buttonText: '立即使用 ↗',
        isFavorite: true,
        categoryId: 'analysis',
      },
      {
        id: 'sys-netease-bigdata',
        title: '网易-大数据平台',
        description: '数据分析和看板平台',
        statusBadge: '常用',
        categoryTag: '调度/分析/治理',
        iconType: 'blueBox',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'analysis',
      },
      {
        id: 'sys-company-cockpit',
        title: '公司驾驶舱',
        description: '智能数据分析，助力科学决策',
        iconType: 'orangeCockpit',
        isMini: true,
        isFavorite: false,
        categoryId: 'analysis',
      },
      {
        id: 'sys-fr-report',
        title: '帆软 -数据报表平台',
        description: '天风证券财务管理系统',
        statusBadge: '常用',
        iconType: 'blueF',
        isMini: true,
        isFavorite: true,
        categoryId: 'analysis',
      },
      {
        id: 'sys-netease-bi',
        title: '网易-BI平台',
        description: '数据分析和看板平台',
        iconType: 'purpleCircle',
        isMini: true,
        isFavorite: false,
        categoryId: 'analysis',
      },
      {
        id: 'sys-data-assets-control',
        title: '数据资产管控平台',
        description: '查询元数据、指标，执行质量规则',
        iconType: 'greenDoc',
        isMini: true,
        isFavorite: false,
        categoryId: 'analysis',
      },
    ],
  },
  {
    id: 'sec-assets',
    categoryId: 'assets',
    title: '数据资产',
    subtitle: '实时查看数据情况',
    illustrationType: 'assets',
    bgColor: 'linear-gradient(180deg, #EFF4FF 0%, #E8F0FE 100%)',
    cards: [
      {
        id: 'sys-fin-master-data',
        title: '财务主数据',
        description: '统一客商、账户、证券档案',
        statusBadge: '核心',
        categoryTag: '查询/资产/治理',
        iconType: 'orangeF',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: true,
        categoryId: 'assets',
      },
      {
        id: 'sys-asset-mgmt-portal',
        title: '资管数据门户',
        description: '资管数据门户',
        categoryTag: '查询/资产/分析',
        iconType: 'blueBox',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'assets',
      },
      {
        id: 'sys-hr-master-data',
        title: '人力主数据',
        description: '全公司人力资源与员工主数据架构',
        statusBadge: '核心',
        categoryTag: '查询/人力/主数据',
        iconType: 'orangeUser',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'assets',
      },
      {
        id: 'sys-compliance-smart-mgmt',
        title: '合规智能管理系统',
        description: '智能合规审查与风控档案管理',
        statusBadge: '上新',
        categoryTag: '合规/风控/智能',
        iconType: 'blueShield',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'assets',
      },
    ],
  },
  {
    id: 'sec-business',
    categoryId: 'business',
    title: '核心业务系统',
    subtitle: '实时查看业务情况',
    illustrationType: 'business',
    bgColor: 'linear-gradient(180deg, #F4F3FF 0%, #EDEAFF 100%)',
    cards: [
      {
        id: 'sys-ftp',
        title: '资金转移定价FTP',
        description: '内部资金成本的系统测算和统计分析',
        statusBadge: '核心',
        categoryTag: '报表/分析/查询',
        iconType: 'orangeCylinder',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'business',
      },
      {
        id: 'sys-fms',
        title: '财务管理系统FMS',
        description: '天风证券财务管理系统',
        categoryTag: '办公/资产/指标',
        iconType: 'blueChart',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: true,
        categoryId: 'business',
      },
      {
        id: 'sys-minicisp',
        title: 'MiniCispWeb',
        description: '人行监管报表发送监管服务器',
        iconType: 'blueServer',
        isMini: true,
        isFavorite: false,
        categoryId: 'business',
      },
      {
        id: 'sys-audit',
        title: '稽核审计系统',
        description: '智能审计助手，轻松编辑文书',
        iconType: 'greenAudit',
        isMini: true,
        isFavorite: true,
        categoryId: 'business',
      },
      {
        id: 'sys-shareholder-vote',
        title: '股东大会投票小应用',
        description: '股东大会投票工具',
        iconType: 'orangeVote',
        isMini: true,
        isFavorite: false,
        categoryId: 'business',
      },
      {
        id: 'sys-inst-adviser',
        title: '机构投顾系统',
        description: '投顾协同，高效内部运营',
        iconType: 'orangeAdviser',
        isMini: true,
        isFavorite: false,
        categoryId: 'business',
      },
    ],
  },
  {
    id: 'sec-ai',
    categoryId: 'ai',
    title: 'AI智能应用',
    subtitle: 'AI分析系统与问答助手',
    illustrationType: 'ai',
    bgColor: 'linear-gradient(180deg, #EEF7FE 0%, #E6F3FE 100%)',
    cards: [
      {
        id: 'sys-ai-qa',
        title: '智能问答',
        description: '统一报表与数据可视化分析',
        statusBadge: '上新',
        categoryTag: 'AI/分析/办公',
        iconType: 'greenAi',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: true,
        categoryId: 'ai',
      },
      {
        id: 'sys-ai-policy',
        title: '制度查询应用',
        description: '管理制度文档即智能查询',
        statusBadge: '上新',
        categoryTag: '办公/资产/指标',
        iconType: 'purpleDoc',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'ai',
      },
      {
        id: 'sys-risk-sentiment',
        title: '风险舆情报告',
        description: '全网风险舆情监测与智能微推送',
        statusBadge: '常用',
        categoryTag: 'AI/舆情/风控',
        iconType: 'greenPush',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'ai',
      },
      {
        id: 'sys-compliance-reminder',
        title: '合规系统填报提醒',
        description: '定期合规任务智能提醒与跟踪',
        statusBadge: '上新',
        categoryTag: '合规/提醒/系统',
        iconType: 'purpleAlert',
        buttonText: '立即使用 ↗',
        buttonVariant: 'lightBlue',
        isFavorite: false,
        categoryId: 'ai',
      },
    ],
  },
];

export const findSystemCardByTitle = (queryTitle: string) => {
  const cleanQuery = queryTitle.replace(/\.\.\.$/, '').trim();
  for (const section of portalSections) {
    for (const card of section.cards) {
      if (
        card.title.includes(cleanQuery) ||
        cleanQuery.includes(card.title) ||
        card.id === cleanQuery
      ) {
        return card;
      }
    }
  }
  return null;
};

