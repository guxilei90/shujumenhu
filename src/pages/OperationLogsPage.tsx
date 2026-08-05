import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import {
  FileText,
  ChevronRight,
  Search,
  User,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Filter,
  Download
} from 'lucide-react';
import styles from './UserManagementPage.module.css';

interface LogItem {
  id: string;
  time: string;
  operator: string;
  account: string;
  module: string;
  actionType: '权限开通' | '权限延期' | '权限回收' | '申请拒绝' | '禁用用户' | '菜单修改';
  details: string;
  ip: string;
  status: 'success' | 'failed';
}

const initialLogs: LogItem[] = [
  {
    id: 'log-1',
    time: '2026-08-03 16:40:12',
    operator: '李健',
    account: 'lijian',
    module: '系统入口权限',
    actionType: '权限开通',
    details: '审批通过用户 [张云雅] 申请系统 [帆软-分析平台] 的入口访问查看权限，设置有效期至 2026-12-31',
    ip: '10.20.104.32',
    status: 'success',
  },
  {
    id: 'log-2',
    time: '2026-08-03 14:15:05',
    operator: '李健',
    account: 'lijian',
    module: '系统入口权限',
    actionType: '权限延期',
    details: '延长用户 [张云雅] 对系统 [财务管理系统FMS] 的入口访问权限至 2027-12-31',
    ip: '10.20.104.32',
    status: 'success',
  },
  {
    id: 'log-3',
    time: '2026-08-02 11:20:44',
    operator: '陈墨',
    account: 'chenmo',
    module: '用户管理',
    actionType: '禁用用户',
    details: '因部门岗位离职变更，禁用用户 [周天 (EMP-5082)] 的门户登录及全部入口访问权限',
    ip: '10.20.88.15',
    status: 'success',
  },
  {
    id: 'log-4',
    time: '2026-08-01 09:30:10',
    operator: '李健',
    account: 'lijian',
    module: '系统入口权限',
    actionType: '申请拒绝',
    details: '拒绝用户 [周天] 申请系统 [资金转移定价FTP] 的访问权限，原因：不在拟开通名单中',
    ip: '10.20.104.32',
    status: 'success',
  },
  {
    id: 'log-5',
    time: '2026-07-28 17:05:20',
    operator: '陈墨',
    account: 'chenmo',
    module: '菜单管理',
    actionType: '菜单修改',
    details: '修改门户侧边栏 [门户运营中心] 菜单展现顺序为 第 5 位',
    ip: '10.20.88.15',
    status: 'success',
  },
];

export const OperationLogsPage: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [logs] = useState<LogItem[]>(initialLogs);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = logs.filter(
    (l) =>
      l.operator.includes(searchQuery) ||
      l.account.includes(searchQuery) ||
      l.details.includes(searchQuery) ||
      l.module.includes(searchQuery)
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
            <span className={styles.breadcrumbCurrent}>操作日志</span>
          </div>

          {/* Hero Banner */}
          <div className={styles.heroBanner}>
            <div className={styles.heroLeft}>
              <div className={styles.heroBadge}>
                <FileText size={14} />
                <span>系统管理 · 安全审计与操作日志</span>
              </div>
              <h1 className={styles.heroTitle}>系统操作与权限变更日志</h1>
              <p className={styles.heroDesc}>
                记录管理员在门户系统中针对用户账号、入口访问权限审批、权限回收与系统菜单配置的全量操作审计记录。
              </p>
            </div>

            <div className={styles.heroStatsRow}>
              <div className={styles.heroStatItem}>
                <div className={styles.statVal}>{logs.length}</div>
                <div className={styles.statLabel}>审计日志总数</div>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.heroStatItem}>
                <div className={`${styles.statVal} text-emerald-600`}>100%</div>
                <div className={styles.statLabel}>操作成功率</div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className={styles.filterCard}>
            <div className={styles.filterTopRow}>
              <div className={styles.searchBox}>
                <Search size={16} className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="搜索操作人员、账号、审计内容关键字..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
              </div>

              <button
                onClick={() => alert('已生成并下载最新操作审计日志 (.csv)')}
                className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Download size={15} />
                <span>导出审计日志</span>
              </button>
            </div>
          </div>

          {/* Logs Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200 uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">操作时间</th>
                  <th className="py-3.5 px-4">操作人员</th>
                  <th className="py-3.5 px-3">业务模块</th>
                  <th className="py-3.5 px-3">动作类型</th>
                  <th className="py-3.5 px-4">操作审计明细</th>
                  <th className="py-3.5 px-3">IP地址</th>
                  <th className="py-3.5 px-3">结果</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="py-3.5 px-4 text-gray-500 font-mono">{log.time}</td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {log.operator} <span className="font-normal text-gray-400">({log.account})</span>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200">
                        {log.module}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
                          log.actionType === '权限开通'
                            ? 'bg-emerald-50 text-emerald-700'
                            : log.actionType === '权限延期'
                            ? 'bg-blue-50 text-blue-700'
                            : log.actionType === '权限回收' || log.actionType === '禁用用户'
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {log.actionType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-800 font-medium leading-relaxed">
                      {log.details}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-gray-500">{log.ip}</td>
                    <td className="py-3.5 px-3">
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-bold text-[11px]">
                        <CheckCircle2 size={13} /> 成功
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
