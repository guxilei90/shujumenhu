import React from 'react';
import { User, ShieldCheck, Clock, AlertTriangle, Eye, Lock, Unlock, CheckCircle2 } from 'lucide-react';
import { UserDetailData } from './UserDetailDrawer';

interface UserTableProps {
  users: UserDetailData[];
  onViewDetail: (user: UserDetailData) => void;
  onToggleStatus: (userId: string, currentStatus: 'active' | 'disabled') => void;
  onQuickApprove?: (user: UserDetailData) => void;
}

export const UserTable: React.FC<UserTableProps> = ({
  users,
  onViewDetail,
  onToggleStatus,
  onQuickApprove,
}) => {
  if (users.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-xs">
        <User size={48} className="mx-auto text-gray-300 mb-3" />
        <h3 className="text-base font-bold text-gray-700">未找到符合条件的用户</h3>
        <p className="text-xs text-gray-400 mt-1">请重新输入搜索条件或清除筛选规则</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-50/80 text-gray-500 font-bold border-b border-gray-200 uppercase tracking-wider">
            <tr>
              <th className="py-3.5 px-4">用户信息</th>
              <th className="py-3.5 px-4">账号</th>
              <th className="py-3.5 px-4">所属部门</th>
              <th className="py-3.5 px-3">角色</th>
              <th className="py-3.5 px-3 text-center">已开通系统</th>
              <th className="py-3.5 px-3 text-center">待审批申请</th>
              <th className="py-3.5 px-3 text-center">即到期数</th>
              <th className="py-3.5 px-3">状态</th>
              <th className="py-3.5 px-4">最近登录</th>
              <th className="py-3.5 px-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-700">
            {users.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-blue-50/20 transition-colors group cursor-pointer"
                onClick={() => onViewDetail(user)}
              >
                {/* Avatar + Name */}
                <td className="py-3.5 px-4 font-semibold">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold shrink-0 shadow-xs">
                      <User size={16} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                        {user.name}
                      </div>
                      <span className="text-[11px] text-gray-400 font-normal">工号: {user.employeeId}</span>
                    </div>
                  </div>
                </td>

                {/* Account */}
                <td className="py-3.5 px-4 font-medium text-gray-800">{user.account}</td>

                {/* Department */}
                <td className="py-3.5 px-4 text-gray-600 font-medium">{user.department}</td>

                {/* Role */}
                <td className="py-3.5 px-3">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                      user.role === '管理员'
                        ? 'bg-purple-50 text-purple-700 border border-purple-200'
                        : 'bg-gray-100 text-gray-600 border border-gray-200'
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                {/* Opened Count */}
                <td className="py-3.5 px-3 text-center">
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    {user.openedSystemsCount} 个
                  </span>
                </td>

                {/* Pending Applications Count */}
                <td className="py-3.5 px-3 text-center">
                  {user.pendingApplicationsCount > 0 ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-300 animate-pulse">
                      <span>{user.pendingApplicationsCount} 条待审</span>
                    </span>
                  ) : (
                    <span className="text-gray-400">0</span>
                  )}
                </td>

                {/* Expiring Count */}
                <td className="py-3.5 px-3 text-center">
                  {user.expiringPermissionsCount > 0 ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      <AlertTriangle size={11} />
                      <span>{user.expiringPermissionsCount}</span>
                    </span>
                  ) : (
                    <span className="text-gray-400">0</span>
                  )}
                </td>

                {/* Status */}
                <td className="py-3.5 px-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      user.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        user.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    />
                    {user.status === 'active' ? '正常' : '已禁用'}
                  </span>
                </td>

                {/* Last Login */}
                <td className="py-3.5 px-4 text-gray-500">{user.lastLoginAt}</td>

                {/* Actions */}
                <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onViewDetail(user)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                      <Eye size={13} />
                      <span>查看详情</span>
                    </button>

                    <button
                      onClick={() => onToggleStatus(user.id, user.status)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                        user.status === 'active'
                          ? 'text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100'
                          : 'text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                      }`}
                    >
                      {user.status === 'active' ? (
                        <>
                          <Lock size={13} />
                          <span>禁用</span>
                        </>
                      ) : (
                        <>
                          <Unlock size={13} />
                          <span>启用</span>
                        </>
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
