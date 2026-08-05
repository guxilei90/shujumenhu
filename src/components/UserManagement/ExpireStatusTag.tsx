import React from 'react';

export type PermissionStatusType = 'normal' | 'expiring' | 'expired' | 'pending' | 'rejected';

interface ExpireStatusTagProps {
  status: PermissionStatusType;
  daysRemaining?: number;
}

export const ExpireStatusTag: React.FC<ExpireStatusTagProps> = ({ status, daysRemaining }) => {
  switch (status) {
    case 'normal':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          正常 (入口查看)
        </span>
      );
    case 'expiring':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          即将到期 {daysRemaining !== undefined ? `(${daysRemaining}天)` : ''}
        </span>
      );
    case 'expired':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
          已过期 (不可访问)
        </span>
      );
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          待审批
        </span>
      );
    case 'rejected':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
          已拒绝
        </span>
      );
    default:
      return null;
  }
};
