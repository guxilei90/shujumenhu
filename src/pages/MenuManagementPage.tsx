import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import { BannerManagement } from '../components/BannerManagement/BannerManagement';
import { SystemManagement } from '../components/BannerManagement/SystemManagement';
import { portalSections } from '../data/portalData';
import { loadBannerConfig } from '../data/bannerConfig';
import {
  Menu,
  ChevronRight,
  Plus,
  Eye,
  EyeOff,
  Edit2,
  Trash2,
  FolderTree,
  ArrowUpDown,
  CheckCircle2,
  Search,
  Lock,
  Layers,
  LayoutGrid,
  Image,
  Settings
} from 'lucide-react';
import styles from './UserManagementPage.module.css';

interface MenuItemData {
  id: string;
  name: string;
  category: '导航菜单' | '功能板块' | '子菜单';
  path: string;
  iconName: string;
  order: number;
  status: 'enabled' | 'disabled';
  targetRole: '全部用户' | '管理员' | '特定权限';
  description: string;
}

const initialMenuItems: MenuItemData[] = [
  {
    id: 'm-1',
    name: '我的应用',
    category: '导航菜单',
    path: '/',
    iconName: 'LayoutGrid',
    order: 1,
    status: 'enabled',
    targetRole: '全部用户',
    description: '数据门户主首页，展示高频应用卡片与分类推荐',
  },
  {
    id: 'm-2',
    name: '我的收藏',
    category: '导航菜单',
    path: '/my-favorites',
    iconName: 'Star',
    order: 2,
    status: 'enabled',
    targetRole: '全部用户',
    description: '用户个人高频系统星标快速入口',
  },
  {
    id: 'm-3',
    name: '系统集合入口',
    category: '导航菜单',
    path: '/system-entrance',
    iconName: 'Grid',
    order: 3,
    status: 'enabled',
    targetRole: '全部用户',
    description: '包含数据分析类、数据资产类、核心业务系统与AI应用的完整目录',
  },
  {
    id: 'm-4',
    name: '个人中心',
    category: '导航菜单',
    path: '/personal-center',
    iconName: 'User',
    order: 4,
    status: 'enabled',
    targetRole: '全部用户',
    description: '用户基本信息、常用应用与已开通入口权限查验',
  },
  {
    id: 'm-5',
    name: '门户运营中心',
    category: '导航菜单',
    path: '/portal-operation',
    iconName: 'Activity',
    order: 5,
    status: 'enabled',
    targetRole: '管理员',
    description: '门户访问热度分析、系统使用榜单与运营看板',
  },
  {
    id: 'm-6',
    name: '用户管理',
    category: '子菜单',
    path: '/system/user-management',
    iconName: 'Users',
    order: 6,
    status: 'enabled',
    targetRole: '管理员',
    description: '门户用户账号与系统入口访问查看权限的统一集中审批与管理',
  },
  {
    id: 'm-7',
    name: '菜单管理',
    category: '子菜单',
    path: '/system/menu-management',
    iconName: 'Menu',
    order: 7,
    status: 'enabled',
    targetRole: '管理员',
    description: '门户顶栏与侧边栏路由结构配置与展现顺序控制',
  },
  {
    id: 'm-8',
    name: '系统运维',
    category: '子菜单',
    path: '/system/sys-maintenance',
    iconName: 'Server',
    order: 8,
    status: 'enabled',
    targetRole: '管理员',
    description: '数据门户底层服务健康度监控与链路告警',
  },
  {
    id: 'm-9',
    name: '操作日志',
    category: '子菜单',
    path: '/system/operation-logs',
    iconName: 'FileText',
    order: 9,
    status: 'enabled',
    targetRole: '管理员',
    description: '管理员审计与权限开通变更日志追溯',
  },
];

export const MenuManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItemData[]>(initialMenuItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'menu' | 'system' | 'banner'>('menu');

  // 计算系统总数（从 portalSections 和 customCards）
  const totalSystems = portalSections.reduce((sum, section) => sum + section.cards.length, 0) + loadBannerConfig().customCards.length;

  const toggleStatus = (id: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'enabled' ? 'disabled' : 'enabled' }
          : item
      )
    );
  };

  const filteredItems = menuItems.filter(
    (item) =>
      item.name.includes(searchQuery) ||
      item.path.includes(searchQuery) ||
      item.description.includes(searchQuery)
  );

  return (
    <div className={styles.container}>
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className={styles.mainContent}>
        <Header />

        <main className={styles.contentBody}>
          {/* Breadcrumb */}
          <div className={styles.breadcrumbRow}>
            <span className={styles.breadcrumbLink} onClick={() => navigate('/')}>
              首页
            </span>
            <ChevronRight size={14} className={styles.breadcrumbArrow} />
            <span className={styles.breadcrumbLink}>系统管理</span>
            <ChevronRight size={14} className={styles.breadcrumbArrow} />
            <span className={styles.breadcrumbCurrent}>菜单管理</span>
          </div>

          {/* Hero Banner */}
          <div className={styles.heroBanner}>
            <div className={styles.heroLeft}>
              <div className={styles.heroBadge}>
                <Menu size={14} />
                <span>系统管理 · 门户导航配置</span>
              </div>
              <h1 className={styles.heroTitle}>门户菜单与导航管理</h1>
              <p className={styles.heroDesc}>
                配置企业数据门户的系统侧边栏、顶部导航菜单、入口展现顺序及不同角色的可见性权限。
              </p>
            </div>

            <div className={styles.heroStatsRow}>
              <div className={styles.heroStatItem}>
                <div className={styles.statVal}>{menuItems.length}</div>
                <div className={styles.statLabel}>总菜单数</div>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.heroStatItem}>
                <div className={styles.statVal}>{totalSystems}</div>
                <div className={styles.statLabel}>总系统数</div>
              </div>
            </div>
          </div>

          {/* Tab Switcher */}
          <div style={{ display: 'flex', gap: 4, padding: '4px', background: '#f2f3f5', borderRadius: 12 }}>
            <button
              onClick={() => setActiveTab('menu')}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: 8,
                border: 'none',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                transition: 'all 0.2s',
                background: activeTab === 'menu' ? '#ffffff' : 'transparent',
                color: activeTab === 'menu' ? '#3866f2' : '#4e5969',
                boxShadow: activeTab === 'menu' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              }}
            >
              <Menu size={16} />
              <span>菜单管理</span>
            </button>
            <button
              onClick={() => setActiveTab('system')}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: 8,
                border: 'none',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                transition: 'all 0.2s',
                background: activeTab === 'system' ? '#ffffff' : 'transparent',
                color: activeTab === 'system' ? '#3866f2' : '#4e5969',
                boxShadow: activeTab === 'system' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              }}
            >
              <Settings size={16} />
              <span>系统管理</span>
            </button>
            <button
              onClick={() => setActiveTab('banner')}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: 8,
                border: 'none',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                transition: 'all 0.2s',
                background: activeTab === 'banner' ? '#ffffff' : 'transparent',
                color: activeTab === 'banner' ? '#3866f2' : '#4e5969',
                boxShadow: activeTab === 'banner' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              }}
            >
              <Image size={16} />
              <span>Banner 管理</span>
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'banner' && <BannerManagement />}
          {activeTab === 'system' && <SystemManagement />}
          {activeTab === 'menu' && (
            <>
          {/* Filter Bar */}
          <div className={styles.filterCard}>
            <div className={styles.filterTopRow}>
              <div className={styles.searchBox}>
                <Search size={16} className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="搜索菜单名称、路由路径..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
              </div>

              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors">
                <Plus size={15} />
                <span>新建门户菜单</span>
              </button>
            </div>
          </div>

          {/* Menu Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200 uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">显示顺序</th>
                  <th className="py-3.5 px-4">菜单名称</th>
                  <th className="py-3.5 px-3">菜单类型</th>
                  <th className="py-3.5 px-4">路由路径</th>
                  <th className="py-3.5 px-3">可见角色</th>
                  <th className="py-3.5 px-4">功能功能说明</th>
                  <th className="py-3.5 px-3">状态</th>
                  <th className="py-3.5 px-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-gray-400">
                      <span className="inline-block w-6 h-6 rounded-full bg-gray-100 text-center leading-6 text-gray-700">
                        {item.order}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">{item.name}</td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-gray-600 bg-gray-50/80 px-2 py-1 rounded inline-block my-1">
                      {item.path}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-gray-700">{item.targetRole}</td>
                    <td className="py-3.5 px-4 text-gray-500 max-w-xs truncate">
                      {item.description}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.status === 'enabled'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-gray-100 text-gray-500 border border-gray-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.status === 'enabled' ? 'bg-emerald-500' : 'bg-gray-400'
                          }`}
                        />
                        {item.status === 'enabled' ? '显示中' : '已隐藏'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => toggleStatus(item.id)}
                          className="px-2.5 py-1 text-xs font-semibold text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-1"
                        >
                          {item.status === 'enabled' ? (
                            <>
                              <EyeOff size={13} /> 隐藏
                            </>
                          ) : (
                            <>
                              <Eye size={13} /> 显示
                            </>
                          )}
                        </button>
                        <button className="px-2.5 py-1 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                          编辑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
