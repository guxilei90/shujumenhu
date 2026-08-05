/**
 * 首页 Banner 配置管理
 * 支持 localStorage 持久化
 */

// ============ 类型定义 ============

export interface MainBannerConfig {
  title: string;
  subtitle: string;
  features: { icon: string; text: string }[];
  buttonText: string;
  imageUrl?: string;  // 透明 PNG 图片 URL
  imageWidth?: number; // 图片宽度 (px)
  imageHeight?: number; // 图片高度 (px)
}

export interface SectionConfig {
  title: string;
  subtitle: string;
  bgColor: string;
  illustrationType: string;
  imageUrl?: string;  // 透明 PNG 图片 URL
  imageWidth?: number; // 图片宽度 (px)
  imageHeight?: number; // 图片高度 (px)
}

export type CategoryId = 'analysis' | 'assets' | 'business' | 'ai';

export type TagType = '常用' | '核心' | '上新';

export type RunStatus = '运行正常' | '运行异常' | '维护中';

export interface CardConfig {
  id: string;
  isMini: boolean;
}

export interface CustomCardData {
  id: string;
  title: string;
  description: string;
  categoryTag?: string;
  statusBadge?: TagType;
  iconType: string;
  buttonText?: string;
  buttonVariant?: 'dark' | 'lightBlue' | 'primary' | 'outline';
  isFavorite?: boolean;
  isMini?: boolean;
  categoryId: CategoryId;
  accessUrl?: string;

  // 系统介绍
  introText?: string;

  // 当前状态
  runStatus?: RunStatus;
  lastUpdateTime?: string;
  serviceObject?: string;

  // 基础信息
  systemType?: string;
  buildDepartment?: string;
  accessMethod?: string;
  permissionRequired?: string;
  onlineTime?: string;

  // 联系信息
  manager?: string;
  contactPhone?: string;
  contactEmail?: string;
}

export interface BannerConfig {
  mainBanner: MainBannerConfig;
  sections: Record<CategoryId, SectionConfig>;
  cards: Record<string, CardConfig>;
  cardCategoryOverride?: Record<string, CategoryId>;
  customCards: CustomCardData[];
  // 所有系统的详情覆盖（key 为系统 id）
  systemDetailOverride?: Record<string, Partial<CustomCardData>>;
}

// ============ 默认配置 ============

const defaultMainBanner: MainBannerConfig = {
  title: '使用数据报表平台',
  subtitle: '制作你的数据图表',
  features: [
    { icon: 'Box', text: '多数据源接入' },
    { icon: 'RefreshCw', text: '可视化分析' },
  ],
  buttonText: '立即使用',
  imageUrl: '',
  imageWidth: 400,
  imageHeight: 300,
};

const defaultSections: Record<'analysis' | 'assets' | 'business' | 'ai', SectionConfig> = {
  analysis: {
    title: '使用数据分析工具',
    subtitle: '制作你的数据图表',
    bgColor: 'linear-gradient(180deg, #F0F6FF 0%, #EBF2FF 100%)',
    illustrationType: 'analysis',
    imageUrl: '',
    imageWidth: 300,
    imageHeight: 200,
  },
  assets: {
    title: '数据资产',
    subtitle: '实时查看数据情况',
    bgColor: 'linear-gradient(180deg, #EFF4FF 0%, #E8F0FE 100%)',
    illustrationType: 'assets',
    imageUrl: '',
    imageWidth: 300,
    imageHeight: 200,
  },
  business: {
    title: '核心业务系统',
    subtitle: '实时查看业务情况',
    bgColor: 'linear-gradient(180deg, #F4F3FF 0%, #EDEAFF 100%)',
    illustrationType: 'business',
    imageUrl: '',
    imageWidth: 300,
    imageHeight: 200,
  },
  ai: {
    title: 'AI智能应用',
    subtitle: 'AI分析系统与问答助手',
    bgColor: 'linear-gradient(180deg, #EEF7FE 0%, #E6F3FE 100%)',
    illustrationType: 'ai',
    imageUrl: '',
    imageWidth: 300,
    imageHeight: 200,
  },
};

const defaultCards: Record<string, CardConfig> = {
  // Analysis cards
  'sys-fr-analysis': { id: 'sys-fr-analysis', isMini: false },
  'sys-netease-bigdata': { id: 'sys-netease-bigdata', isMini: false },
  'sys-company-cockpit': { id: 'sys-company-cockpit', isMini: true },
  'sys-fr-report': { id: 'sys-fr-report', isMini: true },
  'sys-netease-bi': { id: 'sys-netease-bi', isMini: true },
  'sys-data-assets-control': { id: 'sys-data-assets-control', isMini: true },
  // Assets cards
  'sys-fin-master-data': { id: 'sys-fin-master-data', isMini: false },
  'sys-asset-mgmt-portal': { id: 'sys-asset-mgmt-portal', isMini: false },
  'sys-hr-master-data': { id: 'sys-hr-master-data', isMini: false },
  'sys-compliance-smart-mgmt': { id: 'sys-compliance-smart-mgmt', isMini: false },
  // Business cards
  'sys-ftp': { id: 'sys-ftp', isMini: false },
  'sys-fms': { id: 'sys-fms', isMini: false },
  'sys-minicisp': { id: 'sys-minicisp', isMini: true },
  'sys-audit': { id: 'sys-audit', isMini: true },
  'sys-shareholder-vote': { id: 'sys-shareholder-vote', isMini: true },
  'sys-inst-adviser': { id: 'sys-inst-adviser', isMini: true },
  // AI cards
  'sys-ai-qa': { id: 'sys-ai-qa', isMini: false },
  'sys-ai-policy': { id: 'sys-ai-policy', isMini: false },
  'sys-risk-sentiment': { id: 'sys-risk-sentiment', isMini: false },
  'sys-compliance-reminder': { id: 'sys-compliance-reminder', isMini: false },
};

export const defaultBannerConfig: BannerConfig = {
  mainBanner: defaultMainBanner,
  sections: defaultSections,
  cards: defaultCards,
  cardCategoryOverride: {},
  customCards: [],
};

// ============ 持久化函数 ============

const STORAGE_KEY = 'bannerConfig';

export const loadBannerConfig = (): BannerConfig => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as BannerConfig;
    }
  } catch (e) {
    console.warn('Failed to load banner config from localStorage:', e);
  }
  return defaultBannerConfig;
};

export const saveBannerConfig = (config: BannerConfig): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save banner config to localStorage:', e);
  }
};

export const resetBannerConfig = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

// ============ URL 参数解析 ============

export const loadCustomCardsFromUrl = (): CustomCardData[] => {
  try {
    const params = new URLSearchParams(window.location.search);
    const addSystem = params.get('addSystem');
    if (addSystem) {
      const cardData = JSON.parse(decodeURIComponent(addSystem)) as Omit<CustomCardData, 'id'>;
      const newCard: CustomCardData = {
        ...cardData,
        id: `custom-${Date.now()}`,
      };
      // 清除 URL 参数
      window.history.replaceState({}, '', window.location.pathname);
      return [newCard];
    }
  } catch (e) {
    console.warn('Failed to load custom cards from URL:', e);
  }
  return [];
};
