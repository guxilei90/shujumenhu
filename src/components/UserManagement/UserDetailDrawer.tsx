import React, { useState } from 'react';
import {
  X,
  User,
  ShieldCheck,
  Clock,
  Calendar,
  AlertTriangle,
  RotateCcw,
  Trash2,
  FileText,
  CheckCircle2,
  ChevronRight,
  Plus,
  Building2,
  Mail,
  Phone,
  Briefcase
} from 'lucide-react';
import { ExpireStatusTag, PermissionStatusType } from './ExpireStatusTag';
import { PermissionTable } from './PermissionTable';
import { SystemLogo } from '../Illustrations/SystemLogos';

export interface UserPermissionItem {
  id: string;
  systemName: string;
  systemCategory: string;
  iconType: string;
  openedAt: string;
  validUntil: string;
  daysRemaining: number;
  status: PermissionStatusType;
}

export interface UserDetailData {
  id: string;
  name: string;
  account: string;
  employeeId: string;
  department: string;
  position: string;
  email: string;
  phone: string;
  role: '普通用户' | '管理员';
  status: 'active' | 'disabled';
  createdAt: string;
  lastLoginAt: string;
  openedSystemsCount: number;
  pendingApplicationsCount: number;
  expiringPermissionsCount: number;
  permissions: UserPermissionItem[];
  applicationHistory: {
    id: string;
    systemName: string;
    systemCategory: string;
    iconType: string;
    applyTime: string;
    status: 'pending' | 'approved' | 'rejected';
    approver?: string;
    processedAt?: string;
    reason?: string;
    validity?: string;
  }[];
}

interface UserDetailDrawerProps {
  user: UserDetailData | null;
  onClose: () => void;
  onExtendPermission?: (userId: string, permId: string, newDate: string) => void;
  onRevokePermission?: (userId: string, permId: string) => void;
  onOpenApproval?: (historyId: string) => void;
}

export const UserDetailDrawer: React.FC<UserDetailDrawerProps> = ({
  user,
  onClose,
  onExtendPermission,
  onRevokePermission,
  onOpenApproval,
}) => {
  if (!user) return null;

  const [activeTab, setActiveTab] = useState<'info' | 'opened' | 'history'>('opened');
  const [extendingPermId, setExtendingPermId] = useState<string | null>(null);
  const [newExtendDate, setNewExtendDate] = useState<string>('2027-12-31');

  const handleConfirmExtend = (permId: string) => {
    if (onExtendPermission) {
      onExtendPermission(user.id, permId, newExtendDate);
    }
    setExtendingPermId(null);
  };

  const handleConfirmRevoke = (permId: string, sysName: string) => {
    if (window.confirm(`确定回收用户 [${user.name}] 对系统 [${sysName}] 的访问入口权限吗？回收后该用户将无法直接访问此系统。`)) {
      onRevokePermission?.(user.id, permId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl h-full shadow-2xl flex flex-col border-l border-gray-100 animate-in slide-in-from-right duration-300">
        {/* Top Drawer Navigation Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <User size={20} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">{user.name}</h2>
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  {user.role}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                    user.status === 'active'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                  }`}
                >
                  {user.status === 'active' ? '正常' : '已禁用'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                账号: {user.account} | 工号: {user.employeeId} | 所属部门: {user.department}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50/50 px-6 shrink-0">
          <button
            onClick={() => setActiveTab('opened')}
            className={`py-3 px-4 font-bold text-xs border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'opened'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <ShieldCheck size={16} />
            <span>已开通系统入口 ({user.permissions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 px-4 font-bold text-xs border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'history'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <FileText size={16} />
            <span>系统申请记录 ({user.applicationHistory.length})</span>
            {user.pendingApplicationsCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 px-4 font-bold text-xs border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'info'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <User size={16} />
            <span>用户基础档案</span>
          </button>
        </div>

        {/* Drawer Body Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
          {/* TAB 1: 已开通系统入口 */}
          {activeTab === 'opened' && (
            <div className="space-y-4">
              <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3 text-xs text-blue-800 flex items-start gap-2">
                <ShieldCheck size={16} className="text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">入口访问权限模型说明：</span>
                  此处的权限仅代表用户拥有登录及进入该系统的“入口查看与使用权限”，不包含系统的二次开发、高级数据修改或运维编辑权限。
                </div>
              </div>

              <PermissionTable
                permissions={user.permissions}
                onExtendPermission={(permId, newDate) => {
                  onExtendPermission?.(user.id, permId, newDate);
                }}
                onRevokePermission={(permId, sysName) => {
                  if (
                    window.confirm(
                      `确定回收用户 [${user.name}] 对系统 [${sysName}] 的访问入口权限吗？回收后该用户将无法直接进入此系统。`
                    )
                  ) {
                    onRevokePermission?.(user.id, permId);
                  }
                }}
                onViewSystem={(sysName) => {
                  alert(`系统 [${sysName}] 在数据门户中处于受控状态。已通过系统入口查看验证。`);
                }}
              />
            </div>
          )}

          {/* TAB 2: 系统申请记录 */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              {user.applicationHistory.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                  <FileText size={40} className="mx-auto text-gray-300 mb-2" />
                  <p className="text-sm font-semibold text-gray-600">该用户暂无申请记录</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {user.applicationHistory.map((history) => (
                    <div
                      key={history.id}
                      className="bg-white rounded-xl border border-gray-200 p-4 shadow-xs hover:border-blue-200 transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <SystemLogo type={history.iconType || 'orangeF'} size={36} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gray-900 text-sm">{history.systemName}</span>
                            <span className="text-[11px] px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                              {history.systemCategory}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 mt-1 flex items-center gap-3">
                            <span>申请时间: {history.applyTime}</span>
                            {history.approver && <span>审批人: {history.approver}</span>}
                            {history.processedAt && <span>处理时间: {history.processedAt}</span>}
                          </div>
                          {history.reason && (
                            <p className="text-xs text-gray-600 mt-1.5 bg-gray-50 p-2 rounded border border-gray-100">
                              事由: {history.reason}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {history.status === 'pending' && (
                          <div className="flex items-center gap-2">
                            <ExpireStatusTag status="pending" />
                            <button
                              onClick={() => onOpenApproval?.(history.id)}
                              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
                            >
                              立即审批
                            </button>
                          </div>
                        )}

                        {history.status === 'approved' && (
                          <div className="text-right">
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                              <CheckCircle2 size={13} /> 已通过
                            </span>
                            {history.validity && (
                              <div className="text-[11px] text-gray-400 mt-1">
                                有效期: {history.validity}
                              </div>
                            )}
                          </div>
                        )}

                        {history.status === 'rejected' && (
                          <div className="text-right">
                            <ExpireStatusTag status="rejected" />
                            {history.reason && (
                              <div className="text-[11px] text-rose-500 mt-1 max-w-xs truncate">
                                原因: {history.reason}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: 用户基础档案 */}
          {activeTab === 'info' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-3">
                <User size={16} className="text-blue-600" />
                <span>详细信息</span>
              </h3>

              <div className="grid grid-cols-2 gap-6 text-xs">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <User size={18} className="text-gray-400" />
                  <div>
                    <div className="text-gray-400">姓名与账号</div>
                    <div className="font-bold text-gray-900 mt-0.5">{user.name} ({user.account})</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Briefcase size={18} className="text-gray-400" />
                  <div>
                    <div className="text-gray-400">工号与职位</div>
                    <div className="font-bold text-gray-900 mt-0.5">{user.employeeId} - {user.position}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Building2 size={18} className="text-gray-400" />
                  <div>
                    <div className="text-gray-400">所属部门</div>
                    <div className="font-bold text-gray-900 mt-0.5">{user.department}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Mail size={18} className="text-gray-400" />
                  <div>
                    <div className="text-gray-400">电子邮箱</div>
                    <div className="font-bold text-gray-900 mt-0.5">{user.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Phone size={18} className="text-gray-400" />
                  <div>
                    <div className="text-gray-400">联系电话</div>
                    <div className="font-bold text-gray-900 mt-0.5">{user.phone}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Clock size={18} className="text-gray-400" />
                  <div>
                    <div className="text-gray-400">账号创建时间</div>
                    <div className="font-bold text-gray-900 mt-0.5">{user.createdAt}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Clock size={18} className="text-gray-400" />
                  <div>
                    <div className="text-gray-400">最近登录时间</div>
                    <div className="font-bold text-gray-900 mt-0.5">{user.lastLoginAt}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
