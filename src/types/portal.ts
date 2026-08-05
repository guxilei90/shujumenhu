export interface MenuItem {
  id: string;
  title: string;
  icon: string;
  path?: string;
  active?: boolean;
}

export interface MenuGroup {
  groupName?: string;
  items: MenuItem[];
}

export interface FavoriteItem {
  id: string;
  title: string;
  iconType: 'orangeF' | 'blueF' | 'blueChart' | 'greenAudit' | 'orangeCylinder' | 'purpleGrid' | 'aiRobot';
  iconBgColor?: string;
  url?: string;
}

export interface DepartmentItem {
  id: string;
  title: string;
  iconType: 'orangeF' | 'blueChart' | 'orangeCylinder';
  url?: string;
}

export interface SystemCategory {
  id: string;
  title: string;
  icon: string;
  count?: number;
}

export type TagType = '常用' | '核心' | '上新';

export interface SystemDetailData {
  tags?: string[];
  intro?: string;
  statusText?: string;
  lastUpdated?: string;
  targetDepts?: string;
  systemType?: string;
  ownerDept?: string;
  accessMethod?: string;
  accessRequirement?: string;
  launchDate?: string;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
}

export interface SystemCardData {
  id: string;
  title: string;
  description: string;
  categoryTag?: string; // e.g. "报表/分析/查询"
  statusBadge?: TagType; // e.g. "常用", "核心", "上新"
  iconType: string;
  buttonText?: string;
  buttonVariant?: 'dark' | 'lightBlue' | 'primary' | 'outline';
  isFavorite?: boolean;
  isMini?: boolean; // Small row cards vs full feature card
  categoryId: 'analysis' | 'assets' | 'business' | 'ai';
  details?: SystemDetailData;
}

export interface SectionDefinition {
  id: string;
  categoryId: 'analysis' | 'assets' | 'business' | 'ai';
  title: string;
  subtitle: string;
  illustrationType: 'banner' | 'analysis' | 'assets' | 'business' | 'ai';
  bgColor: string;
  cards: SystemCardData[];
}
