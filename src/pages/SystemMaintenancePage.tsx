import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import {
  Server,
  ChevronRight,
  Activity,
  CheckCircle2,
  AlertCircle,
  Clock,
  Database,
  Cpu,
  RefreshCcw,
  Zap,
  HardDrive,
  Radio,
  Bell
} from 'lucide-react';
import styles from './UserManagementPage.module.css';

interface ServiceNode {
  id: string;
  name: string;
  category: string;
  status: 'healthy' | 'warning' | 'error';
  uptime: string;
  latency: string;
  qps: string;
}

const serviceNodes: ServiceNode[] = [
  {
    id: 's-1',
    name: '门户核心API网关 (Gateway)',
    category: '核心接入层',
    status: 'healthy',
    uptime: '99.99%',
    latency: '12ms',
    qps: '1,420',
  },
  {
    id: 's-2',
    name: '用户统一SSO认证中心',
    category: '安全认证层',
    status: 'healthy',
    uptime: '100%',
    latency: '8ms',
    qps: '850',
  },
  {
    id: 's-3',
    name: '系统权限与审批服务',
    category: '权限服务层',
    status: 'healthy',
    uptime: '99.95%',
    latency: '15ms',
    qps: '320',
  },
  {
    id: 's-4',
    name: '帆软/网易/FMS系统单点登录SSO',
    category: '第三方对接',
    status: 'healthy',
    uptime: '99.90%',
    latency: '34ms',
    qps: '560',
  },
  {
    id: 's-5',
    name: '数据资产搜索引擎',
    category: '检索分析层',
    status: 'healthy',
    uptime: '99.98%',
    latency: '18ms',
    qps: '980',
  },
];

export const SystemMaintenancePage: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [clearingCache, setClearingCache] = useState(false);

  const handleClearCache = () => {
    setClearingCache(true);
    setTimeout(() => {
      setClearingCache(false);
      alert('门户系统全局缓存清洗完成！已更新最新系统权限与应用菜单索引。');
    }, 1200);
  };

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
            <span className={styles.breadcrumbCurrent}>系统运维</span>
          </div>

          {/* Hero Banner */}
          <div className={styles.heroBanner}>
            <div className={styles.heroLeft}>
              <div className={styles.heroBadge}>
                <Server size={14} />
                <span>系统管理 · 服务健康与运维监控</span>
              </div>
              <h1 className={styles.heroTitle}>门户系统运维与健康监控</h1>
              <p className={styles.heroDesc}>
                实时监控企业数据门户核心服务节点运行状态、系统访问响应时延、SLA可用性及缓存清洗。
              </p>
            </div>

            <div className={styles.heroStatsRow}>
              <div className={styles.heroStatItem}>
                <div className={`${styles.statVal} text-emerald-600`}>100%</div>
                <div className={styles.statLabel}>健康可用度</div>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.heroStatItem}>
                <div className={styles.statVal}>15ms</div>
                <div className={styles.statLabel}>平均接口响应</div>
              </div>
            </div>
          </div>

          {/* System Control Actions */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-xs flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Zap size={18} className="text-amber-500" />
                <span>快捷运维管理指令</span>
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                当新增系统或者用户权限批量调整后，可通过清洗缓存使前台页面实时刷新生效。
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleClearCache}
                disabled={clearingCache}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
              >
                <RefreshCcw size={14} className={clearingCache ? 'animate-spin' : ''} />
                <span>{clearingCache ? '正在清洗缓存...' : '刷新全站系统缓存'}</span>
              </button>
            </div>
          </div>

          {/* Services Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <Radio size={16} className="text-emerald-500 animate-pulse" />
                <span>门户集群服务节点状态 (5/5 正常)</span>
              </h3>
              <span className="text-xs text-gray-400">自动检测频率: 10s</span>
            </div>

            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200 uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">服务节点名称</th>
                  <th className="py-3.5 px-4">分类</th>
                  <th className="py-3.5 px-3">SLA 可用率</th>
                  <th className="py-3.5 px-3">响应延迟</th>
                  <th className="py-3.5 px-3">当前 QPS</th>
                  <th className="py-3.5 px-4">运行状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {serviceNodes.map((node) => (
                  <tr key={node.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-4 px-4 font-bold text-gray-900">{node.name}</td>
                    <td className="py-4 px-4 text-gray-500">{node.category}</td>
                    <td className="py-4 px-3 font-semibold text-gray-800">{node.uptime}</td>
                    <td className="py-4 px-3 font-mono text-emerald-600 font-bold">{node.latency}</td>
                    <td className="py-4 px-3 font-semibold text-gray-800">{node.qps} req/s</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        运行健康 (Healthy)
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};
