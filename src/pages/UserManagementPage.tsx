import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  UserCheck,
  UserX,
  ShieldCheck,
  Plus,
  RefreshCw,
  ChevronRight,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { UserTable } from '../components/UserManagement/UserTable';
import { UserDetailDrawer, UserDetailData } from '../components/UserManagement/UserDetailDrawer';
import { ApprovalDialog, ApplicationRecord } from '../components/UserManagement/ApprovalDialog';
import { initialUsersData, allPendingApplications } from '../data/userManagementData';
import styles from './UserManagementPage.module.css';

export const UserManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // State
  const [users, setUsers] = useState<UserDetailData[]>(initialUsersData);
  const [pendingApps, setPendingApps] = useState<ApplicationRecord[]>(allPendingApplications);

  // Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPermStatus, setSelectedPermStatus] = useState('all');
  const [quickFilter, setQuickFilter] = useState<'all' | 'pending' | 'expiring' | 'disabled'>('all');

  // Active Main Tab
  const [mainTab, setMainTab] = useState<'users' | 'approvals' | 'validity'>('users');

  // Selected User for Drawer
  const [selectedUser, setSelectedUser] = useState<UserDetailData | null>(null);

  // Approval Dialog Record
  const [activeApprovalRecord, setActiveApprovalRecord] = useState<ApplicationRecord | null>(null);

  // Filter Query Actions
  const handleSearchSubmit = () => {
    setAppliedSearchQuery(searchQuery);
  };

  const handleResetFilter = () => {
    setSearchQuery('');
    setAppliedSearchQuery('');
    setSelectedDept('all');
    setSelectedRole('all');
    setSelectedStatus('all');
    setSelectedPermStatus('all');
    setQuickFilter('all');
  };

  // Toggle User Status (Active/Disabled)
  const handleToggleUserStatus = (userId: string, currentStatus: 'active' | 'disabled') => {
    const nextStatus = currentStatus === 'active' ? 'disabled' : 'active';
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
    );
    if (selectedUser && selectedUser.id === userId) {
      setSelectedUser((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  // Extend Permission
  const handleExtendPermission = (userId: string, permId: string, newDate: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const updatedPerms = u.permissions.map((p) => {
          if (p.id !== permId) return p;
          return {
            ...p,
            validUntil: newDate,
            status: 'normal' as const,
            daysRemaining: 365,
          };
        });
        const expiringCount = updatedPerms.filter((p) => p.status === 'expiring').length;
        return {
          ...u,
          permissions: updatedPerms,
          expiringPermissionsCount: expiringCount,
        };
      })
    );

    if (selectedUser && selectedUser.id === userId) {
      setSelectedUser((prev) => {
        if (!prev) return null;
        const updatedPerms = prev.permissions.map((p) => {
          if (p.id !== permId) return p;
          return {
            ...p,
            validUntil: newDate,
            status: 'normal' as const,
            daysRemaining: 365,
          };
        });
        return {
          ...prev,
          permissions: updatedPerms,
          expiringPermissionsCount: updatedPerms.filter((p) => p.status === 'expiring').length,
        };
      });
    }
  };

  // Revoke Permission
  const handleRevokePermission = (userId: string, permId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const updatedPerms = u.permissions.filter((p) => p.id !== permId);
        return {
          ...u,
          permissions: updatedPerms,
          openedSystemsCount: updatedPerms.length,
          expiringPermissionsCount: updatedPerms.filter((p) => p.status === 'expiring').length,
        };
      })
    );

    if (selectedUser && selectedUser.id === userId) {
      setSelectedUser((prev) => {
        if (!prev) return null;
        const updatedPerms = prev.permissions.filter((p) => p.id !== permId);
        return {
          ...prev,
          permissions: updatedPerms,
          openedSystemsCount: updatedPerms.length,
          expiringPermissionsCount: updatedPerms.filter((p) => p.status === 'expiring').length,
        };
      });
    }
  };

  // Approve Application
  const handleApprove = (
    recordId: string,
    validityType: 'permanent' | 'custom',
    endDate?: string
  ) => {
    const record = pendingApps.find((a) => a.id === recordId);
    if (!record) return;

    // Remove from pending list
    setPendingApps((prev) => prev.filter((a) => a.id !== recordId));

    // Update User permissions
    setUsers((prev) =>
      prev.map((u) => {
        if (u.account !== record.applicantAccount) return u;

        const newPerm = {
          id: `p-${Date.now()}`,
          systemName: record.systemName,
          systemCategory: record.systemCategory,
          iconType: record.iconType,
          openedAt: new Date().toISOString().split('T')[0],
          validUntil: validityType === 'permanent' ? '永久有效' : endDate || '2027-12-31',
          daysRemaining: 365,
          status: 'normal' as const,
        };

        const updatedHistory = u.applicationHistory.map((h) =>
          h.id === recordId
            ? {
                ...h,
                status: 'approved' as const,
                approver: '当前管理员',
                processedAt: new Date().toISOString().split('T')[0],
                validity: newPerm.validUntil,
              }
            : h
        );

        return {
          ...u,
          openedSystemsCount: u.openedSystemsCount + 1,
          pendingApplicationsCount: Math.max(0, u.pendingApplicationsCount - 1),
          permissions: [newPerm, ...u.permissions],
          applicationHistory: updatedHistory,
        };
      })
    );

    setActiveApprovalRecord(null);
  };

  // Reject Application
  const handleReject = (recordId: string, reason: string) => {
    const record = pendingApps.find((a) => a.id === recordId);
    if (!record) return;

    setPendingApps((prev) => prev.filter((a) => a.id !== recordId));

    setUsers((prev) =>
      prev.map((u) => {
        if (u.account !== record.applicantAccount) return u;

        const updatedHistory = u.applicationHistory.map((h) =>
          h.id === recordId
            ? {
                ...h,
                status: 'rejected' as const,
                approver: '当前管理员',
                processedAt: new Date().toISOString().split('T')[0],
                reason,
              }
            : h
        );

        return {
          ...u,
          pendingApplicationsCount: Math.max(0, u.pendingApplicationsCount - 1),
          applicationHistory: updatedHistory,
        };
      })
    );

    setActiveApprovalRecord(null);
  };

  // Filtered list
  const filteredUsers = users.filter((u) => {
    const q = appliedSearchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.account.toLowerCase().includes(q) ||
      u.employeeId.toLowerCase().includes(q);

    const matchDept = selectedDept === 'all' || u.department === selectedDept;
    const matchRole = selectedRole === 'all' || u.role === selectedRole;
    const matchStatus = selectedStatus === 'all' || u.status === selectedStatus;

    let matchPermStatus = true;
    if (selectedPermStatus === 'has_pending') matchPermStatus = u.pendingApplicationsCount > 0;
    if (selectedPermStatus === 'has_expiring') matchPermStatus = u.expiringPermissionsCount > 0;
    if (selectedPermStatus === 'has_opened') matchPermStatus = u.openedSystemsCount > 0;

    let matchQuick = true;
    if (quickFilter === 'pending') matchQuick = u.pendingApplicationsCount > 0;
    if (quickFilter === 'expiring') matchQuick = u.expiringPermissionsCount > 0;
    if (quickFilter === 'disabled') matchQuick = u.status === 'disabled';

    return matchQuery && matchDept && matchRole && matchStatus && matchPermStatus && matchQuick;
  });

  // Department options
  const departments = Array.from(new Set(users.map((u) => u.department)));

  // Aggregate Stats
  const totalUsers = users.length;
  const totalPendingApps = pendingApps.length;
  const totalExpiringPerms = users.reduce((acc, u) => acc + u.expiringPermissionsCount, 0);
  const disabledUsersCount = users.filter((u) => u.status === 'disabled').length;

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Container */}
      <div className={styles.mainContent}>
        <Header />

        <main className={styles.contentBody}>
          {/* Breadcrumb Navigation */}
          <div className={styles.breadcrumbRow}>
            <span className={styles.breadcrumbLink} onClick={() => navigate('/')}>
              首页
            </span>
            <ChevronRight size={14} className={styles.breadcrumbArrow} />
            <span className={styles.breadcrumbLink}>系统管理</span>
            <ChevronRight size={14} className={styles.breadcrumbArrow} />
            <span className={styles.breadcrumbCurrent}>用户管理</span>
          </div>

          {/* Hero Banner Section */}
          <div className={styles.heroBanner}>
            <div className={styles.heroLeft}>
              <div className={styles.heroBadge}>
                <ShieldCheck size={14} />
                <span>系统管理 · 入口访问权限中心</span>
              </div>
              <h1 className={styles.heroTitle}>用户管理与访问权限审批</h1>
              <p className={styles.heroDesc}>
                集中维护门户用户信息，统一处理用户对于企业数据应用系统的入口访问查看权限开通、延期与回收。
              </p>
            </div>

            <div className={styles.heroStatsRow}>
              <div className={styles.heroStatItem}>
                <div className={styles.statVal}>{totalUsers}</div>
                <div className={styles.statLabel}>总用户数</div>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.heroStatItem}>
                <div className={`${styles.statVal} ${styles.valAmber}`}>{totalPendingApps}</div>
                <div className={styles.statLabel}>待审批申请</div>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.heroStatItem}>
                <div className={`${styles.statVal} ${styles.valRose}`}>{totalExpiringPerms}</div>
                <div className={styles.statLabel}>即到期权限</div>
              </div>
            </div>
          </div>

          {/* Pending Approvals Shortcut Banner (IF pendingApps > 0) */}
          {pendingApps.length > 0 && (
            <div className={styles.pendingShortcutBanner}>
              <div className={styles.shortcutLeft}>
                <div className={styles.shortcutPulseDot} />
                <FileCheck size={18} className="text-amber-600" />
                <div>
                  <div className={styles.shortcutTitle}>
                    你有 <span className="text-amber-700 font-extrabold">{pendingApps.length}</span> 条待审批的系统访问权限申请
                  </div>
                  <div className={styles.shortcutSub}>
                    点击下方申请记录卡片可快速打开审批窗口进行权限开通或拒绝。
                  </div>
                </div>
              </div>

              <div className={styles.pendingItemsGrid}>
                {pendingApps.map((app) => (
                  <button
                    key={app.id}
                    className={styles.pendingCardBtn}
                    onClick={() => setActiveApprovalRecord(app)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">{app.applicantName}</span>
                      <span className="text-gray-400">({app.department})</span>
                    </div>
                    <div className="text-blue-600 font-semibold truncate max-w-[140px]">
                      申请: {app.systemName}
                    </div>
                    <span className={styles.approveActionPill}>去审批 ↗</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Module Nav Tabs (二、页面整体结构) */}
          <div className="flex items-center justify-between border-b border-gray-200 mb-5 bg-white px-4 pt-3 rounded-xl border">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMainTab('users')}
                className={`py-3 px-5 font-bold text-sm border-b-2 flex items-center gap-2 transition-all ${
                  mainTab === 'users'
                    ? 'border-blue-600 text-blue-600 bg-blue-50/40 rounded-t-lg'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                <Users size={16} />
                <span>用户列表 ({users.length})</span>
              </button>

              <button
                onClick={() => setMainTab('approvals')}
                className={`py-3 px-5 font-bold text-sm border-b-2 flex items-center gap-2 transition-all ${
                  mainTab === 'approvals'
                    ? 'border-blue-600 text-blue-600 bg-blue-50/40 rounded-t-lg'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                <FileCheck size={16} />
                <span>系统访问申请审批 (待审批中心)</span>
                {totalPendingApps > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-black bg-amber-500 text-white animate-pulse">
                    {totalPendingApps}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMainTab('validity')}
                className={`py-3 px-5 font-bold text-sm border-b-2 flex items-center gap-2 transition-all ${
                  mainTab === 'validity'
                    ? 'border-blue-600 text-blue-600 bg-blue-50/40 rounded-t-lg'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                <Clock size={16} />
                <span>权限有效期管理</span>
                {totalExpiringPerms > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
                    {totalExpiringPerms} 个即到期
                  </span>
                )}
              </button>
            </div>

            <div className={styles.permissionModelTip}>
              <HelpCircle size={14} className="text-blue-600 shrink-0" />
              <span>本系统仅维护：系统入口访问查看权限</span>
            </div>
          </div>

          {/* Pending Approvals Quick Alert Banner (IF pendingApps > 0) */}
          {pendingApps.length > 0 && mainTab !== 'approvals' && (
            <div className={styles.pendingShortcutBanner}>
              <div className={styles.shortcutLeft}>
                <div className={styles.shortcutPulseDot} />
                <FileCheck size={18} className="text-amber-600" />
                <div>
                  <div className={styles.shortcutTitle}>
                    你有 <span className="text-amber-700 font-extrabold">{pendingApps.length}</span> 条待审批的系统访问权限申请
                  </div>
                  <div className={styles.shortcutSub}>
                    点击快捷窗口可切换至待审批中心或直接打开审批单。
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMainTab('approvals')}
                  className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition-colors shadow-xs"
                >
                  前往待审批中心 →
                </button>
              </div>
            </div>
          )}

          {/* TAB 1: 用户列表 (包含顶部查询区域 + 筛选按钮) */}
          {mainTab === 'users' && (
            <>
              {/* Filter Bar & Controls (三、用户列表页面 顶部查询区域) */}
              <div className={styles.filterCard}>
                {/* Top Row: Search Inputs & Selectors */}
                <div className={styles.filterTopRow}>
                  {/* Search Box */}
                  <div className={styles.searchBox}>
                    <Search size={16} className={styles.searchIcon} />
                    <input
                      type="text"
                      placeholder="按姓名或登录账号搜索..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
                      className={styles.searchInput}
                    />
                  </div>

                  {/* Selectors */}
                  <div className={styles.selectorGroup}>
                    {/* 所属部门 */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span>所属部门:</span>
                      <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className={styles.selectInput}
                      >
                        <option value="all">全部部门</option>
                        {departments.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 用户状态 */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span>用户状态:</span>
                      <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className={styles.selectInput}
                      >
                        <option value="all">全部状态</option>
                        <option value="active">正常</option>
                        <option value="disabled">禁用</option>
                      </select>
                    </div>

                    {/* 权限状态 */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span>权限状态:</span>
                      <select
                        value={selectedPermStatus}
                        onChange={(e) => setSelectedPermStatus(e.target.value)}
                        className={styles.selectInput}
                      >
                        <option value="all">全部权限状态</option>
                        <option value="has_pending">有待审批申请</option>
                        <option value="has_expiring">30天内到期</option>
                        <option value="has_opened">已有开通系统</option>
                      </select>
                    </div>

                    {/* Action Buttons: 查询 & 重置 */}
                    <div className="flex items-center gap-2 ml-2">
                      <button
                        onClick={handleSearchSubmit}
                        className="inline-flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg shadow-xs transition-colors"
                      >
                        <Search size={13} />
                        <span>查询</span>
                      </button>

                      <button
                        onClick={handleResetFilter}
                        className="inline-flex items-center gap-1 px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-lg transition-colors"
                      >
                        <RefreshCw size={13} />
                        <span>重置</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Quick Filter Tabs */}
                <div className={styles.filterBottomRow}>
                  <div className={styles.quickPills}>
                    <button
                      className={`${styles.quickPill} ${quickFilter === 'all' ? styles.quickPillActive : ''}`}
                      onClick={() => setQuickFilter('all')}
                    >
                      全部用户 ({users.length})
                    </button>
                    <button
                      className={`${styles.quickPill} ${quickFilter === 'pending' ? styles.quickPillActive : ''}`}
                      onClick={() => setQuickFilter('pending')}
                    >
                      <span>有待审批申请 ({users.filter((u) => u.pendingApplicationsCount > 0).length})</span>
                    </button>
                    <button
                      className={`${styles.quickPill} ${quickFilter === 'expiring' ? styles.quickPillActive : ''}`}
                      onClick={() => setQuickFilter('expiring')}
                    >
                      <span>即到期权限 ({users.filter((u) => u.expiringPermissionsCount > 0).length})</span>
                    </button>
                    <button
                      className={`${styles.quickPill} ${quickFilter === 'disabled' ? styles.quickPillActive : ''}`}
                      onClick={() => setQuickFilter('disabled')}
                    >
                      <span>已禁用用户 ({disabledUsersCount})</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* User Table Component (三、用户列表表格) */}
              <UserTable
                users={filteredUsers}
                onViewDetail={(user) => setSelectedUser(user)}
                onToggleStatus={handleToggleUserStatus}
              />
            </>
          )}

          {/* TAB 2: 权限审批中心 (五、权限审批中心 待审批列表) */}
          {mainTab === 'approvals' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <FileCheck size={18} className="text-amber-600" />
                    <span>系统访问申请审批中心</span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    用于管理员集中处理全门户用户的系统入口访问查看权限申请
                  </p>
                </div>
                <div className="text-xs text-gray-500 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
                  待处理总数: <span className="font-extrabold text-amber-700">{pendingApps.length}</span> 条
                </div>
              </div>

              {pendingApps.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <CheckCircle2 size={48} className="mx-auto text-emerald-500 mb-3" />
                  <h4 className="text-base font-bold text-gray-800">暂无待审批的权限申请</h4>
                  <p className="text-xs text-gray-400 mt-1">所有用户的系统入口访问申请均已处理完成</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200 uppercase">
                      <tr>
                        <th className="py-3.5 px-4">申请人</th>
                        <th className="py-3.5 px-4">所属部门</th>
                        <th className="py-3.5 px-4">申请系统</th>
                        <th className="py-3.5 px-4">申请事由</th>
                        <th className="py-3.5 px-3">申请时间</th>
                        <th className="py-3.5 px-3">状态</th>
                        <th className="py-3.5 px-4 text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      {pendingApps.map((app) => (
                        <tr key={app.id} className="hover:bg-amber-50/20 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-gray-900">
                            <div className="flex items-center gap-2">
                              <span className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
                                {app.applicantName[0]}
                              </span>
                              <div>
                                <div>{app.applicantName}</div>
                                <span className="text-[11px] text-gray-400 font-normal">
                                  {app.applicantAccount}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-gray-700">{app.department}</td>
                          <td className="py-3.5 px-4 font-bold text-blue-700">
                            <div>{app.systemName}</div>
                            <span className="text-[11px] font-normal text-gray-400">
                              {app.systemCategory}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-gray-600 max-w-xs truncate" title={app.reason}>
                            {app.reason}
                          </td>
                          <td className="py-3.5 px-3 text-gray-500">{app.applyTime}</td>
                          <td className="py-3.5 px-3">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                              待审批
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setActiveApprovalRecord(app)}
                                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-2xs transition-colors"
                              >
                                去审批 (通过/拒绝)
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: 权限有效期管理 (二、权限有效期管理) */}
          {mainTab === 'validity' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs space-y-6">
              <div>
                <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  <Clock size={18} className="text-blue-600" />
                  <span>权限有效期管理</span>
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  全门户用户已开通系统入口访问权限明细监控，支持30天内到期预警与批量延期管理。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl">
                  <div className="text-xs text-emerald-800 font-bold">正常运行访问权限</div>
                  <div className="text-2xl font-black text-emerald-700 mt-1">
                    {users.reduce(
                      (acc, u) =>
                        acc + u.permissions.filter((p) => p.status === 'normal').length,
                      0
                    )}{' '}
                    项
                  </div>
                </div>

                <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl">
                  <div className="text-xs text-amber-800 font-bold">即到期预警 (30天内)</div>
                  <div className="text-2xl font-black text-amber-700 mt-1">
                    {totalExpiringPerms} 项
                  </div>
                </div>

                <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                  <div className="text-xs text-gray-600 font-bold">已禁用账号受控权限</div>
                  <div className="text-2xl font-black text-gray-700 mt-1">
                    {disabledUsersCount} 人
                  </div>
                </div>
              </div>

              {/* Expanded Permissions Overview Table */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-200">
                    <tr>
                      <th className="py-3 px-4">用户</th>
                      <th className="py-3 px-4">所属部门</th>
                      <th className="py-3 px-4">已开通系统</th>
                      <th className="py-3 px-3">开通时间</th>
                      <th className="py-3 px-3">截止日期</th>
                      <th className="py-3 px-3">状态</th>
                      <th className="py-3 px-4 text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.flatMap((u) =>
                      u.permissions.map((p) => (
                        <tr key={`${u.id}-${p.id}`} className="hover:bg-blue-50/20">
                          <td className="py-3 px-4 font-bold text-gray-900">
                            {u.name} <span className="text-gray-400 font-normal">({u.account})</span>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{u.department}</td>
                          <td className="py-3 px-4 font-semibold text-blue-700">{p.systemName}</td>
                          <td className="py-3 px-3 text-gray-500">{p.openedAt}</td>
                          <td className="py-3 px-3 font-semibold">{p.validUntil}</td>
                          <td className="py-3 px-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                                p.status === 'expiring'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {p.status === 'expiring' ? `即将到期 (${p.daysRemaining}天)` : '正常'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => setSelectedUser(u)}
                              className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-md"
                            >
                              管理用户权限 →
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* User Detail Drawer */}
      <UserDetailDrawer
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
        onExtendPermission={handleExtendPermission}
        onRevokePermission={handleRevokePermission}
        onOpenApproval={(historyId) => {
          const found = pendingApps.find((a) => a.id === historyId);
          if (found) {
            setActiveApprovalRecord(found);
          }
        }}
      />

      {/* Approval Dialog */}
      <ApprovalDialog
        record={activeApprovalRecord}
        onClose={() => setActiveApprovalRecord(null)}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
};
