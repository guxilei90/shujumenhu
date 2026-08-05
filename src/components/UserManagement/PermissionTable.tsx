import React, { useState } from 'react';
import { ShieldCheck, RotateCcw, Trash2, ExternalLink, Calendar, AlertTriangle } from 'lucide-react';
import { ExpireStatusTag, PermissionStatusType } from './ExpireStatusTag';
import { SystemLogo } from '../Illustrations/SystemLogos';

export interface PermissionItem {
  id: string;
  systemName: string;
  systemCategory: string;
  iconType: string;
  openedAt: string;
  validUntil: string;
  daysRemaining: number;
  status: PermissionStatusType;
}

interface PermissionTableProps {
  permissions: PermissionItem[];
  onExtendPermission?: (permId: string, newDate: string) => void;
  onRevokePermission?: (permId: string, sysName: string) => void;
  onViewSystem?: (sysName: string) => void;
}

export const PermissionTable: React.FC<PermissionTableProps> = ({
  permissions,
  onExtendPermission,
  onRevokePermission,
  onViewSystem,
}) => {
  const [extendingId, setExtendingId] = useState<string | null>(null);
  const [extendingDate, setExtendingDate] = useState<string>('2027-12-31');

  if (!permissions || permissions.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-xl border border-gray-200 text-gray-500">
        <ShieldCheck size={36} className="mx-auto text-gray-300 mb-2" />
        <p className="text-xs font-semibold">该用户暂无已开通的系统入口访问权限</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-50/90 text-gray-500 font-bold border-b border-gray-200">
            <tr>
              <th className="py-3.5 px-4">系统名称</th>
              <th className="py-3.5 px-3">系统分类</th>
              <th className="py-3.5 px-3">开通时间</th>
              <th className="py-3.5 px-3">截止时间</th>
              <th className="py-3.5 px-3 text-center">剩余时间</th>
              <th className="py-3.5 px-3">权限状态</th>
              <th className="py-3.5 px-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-700">
            {permissions.map((perm) => (
              <tr key={perm.id} className="hover:bg-blue-50/20 transition-colors">
                {/* 系统名称 */}
                <td className="py-3.5 px-4 font-semibold text-gray-900">
                  <div className="flex items-center gap-2.5">
                    <SystemLogo type={perm.iconType || 'orangeF'} size={30} />
                    <span>{perm.systemName}</span>
                  </div>
                </td>

                {/* 系统分类 */}
                <td className="py-3.5 px-3">
                  <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-gray-100 text-gray-600 border border-gray-200">
                    {perm.systemCategory || '业务系统'}
                  </span>
                </td>

                {/* 开通时间 */}
                <td className="py-3.5 px-3 text-gray-500 font-medium">{perm.openedAt}</td>

                {/* 截止时间 */}
                <td className="py-3.5 px-3 font-semibold text-gray-800">{perm.validUntil}</td>

                {/* 剩余时间 */}
                <td className="py-3.5 px-3 text-center">
                  {perm.validUntil === '永久有效' ? (
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                      永久有效
                    </span>
                  ) : perm.status === 'expired' ? (
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-gray-100 text-gray-500">
                      已过期
                    </span>
                  ) : (
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                        perm.status === 'expiring'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      剩余 {perm.daysRemaining} 天
                    </span>
                  )}
                </td>

                {/* 权限状态 */}
                <td className="py-3.5 px-3">
                  <ExpireStatusTag status={perm.status} daysRemaining={perm.daysRemaining} />
                </td>

                {/* 操作 */}
                <td className="py-3.5 px-4 text-right">
                  {extendingId === perm.id ? (
                    <div className="inline-flex items-center gap-1.5 bg-blue-50 p-1 rounded-lg border border-blue-200">
                      <input
                        type="date"
                        value={extendingDate}
                        onChange={(e) => setExtendingDate(e.target.value)}
                        className="text-[11px] px-1.5 py-1 bg-white border rounded text-gray-800 font-semibold"
                      />
                      <button
                        onClick={() => {
                          if (onExtendPermission) {
                            onExtendPermission(perm.id, extendingDate);
                          }
                          setExtendingId(null);
                        }}
                        className="px-2 py-1 bg-blue-600 text-white font-bold rounded text-[11px] hover:bg-blue-700 shadow-2xs"
                      >
                        确认
                      </button>
                      <button
                        onClick={() => setExtendingId(null)}
                        className="px-1.5 py-1 text-gray-500 hover:text-gray-700 text-[11px]"
                      >
                        取消
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-end gap-1.5">
                      {onViewSystem && (
                        <button
                          onClick={() => onViewSystem(perm.systemName)}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-[11px] font-semibold transition-colors"
                          title="查看系统入口"
                        >
                          <ExternalLink size={12} />
                          <span>查看</span>
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setExtendingId(perm.id);
                          setExtendingDate('2027-12-31');
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md text-[11px] font-semibold transition-colors"
                        title="延长权限到期时间"
                      >
                        <RotateCcw size={12} />
                        <span>延期</span>
                      </button>

                      <button
                        onClick={() => onRevokePermission?.(perm.id, perm.systemName)}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-md text-[11px] font-semibold transition-colors"
                        title="立即回收访问权限"
                      >
                        <Trash2 size={12} />
                        <span>回收</span>
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
