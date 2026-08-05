import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, Clock, ShieldCheck, HelpCircle } from 'lucide-react';
import { SystemLogo } from '../Illustrations/SystemLogos';

export interface ApplicationRecord {
  id: string;
  applicantName: string;
  applicantAccount: string;
  department: string;
  systemName: string;
  systemCategory: string;
  iconType: string;
  applyTime: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  validUntil?: string;
  rejectReason?: string;
}

interface ApprovalDialogProps {
  record: ApplicationRecord | null;
  onClose: () => void;
  onApprove: (recordId: string, validityType: 'permanent' | 'custom', endDate?: string) => void;
  onReject: (recordId: string, reason: string) => void;
}

export const ApprovalDialog: React.FC<ApprovalDialogProps> = ({
  record,
  onClose,
  onApprove,
  onReject,
}) => {
  if (!record) return null;

  const [actionType, setActionType] = useState<'approve' | 'reject'>('approve');
  const [validityType, setValidityType] = useState<'permanent' | 'custom'>('custom');
  const [endDate, setEndDate] = useState<string>('2027-12-31');
  const [rejectReason, setRejectReason] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (actionType === 'approve') {
      onApprove(record.id, validityType, validityType === 'custom' ? endDate : undefined);
    } else {
      if (!rejectReason.trim()) {
        alert('请填写拒绝原因');
        return;
      }
      onReject(record.id, rejectReason);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-lg overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900">系统访问权限审批</h3>
              <p className="text-xs text-gray-500">此审批仅开通该系统的“入口访问查看权限”</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/80 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Application Detail Summary */}
          <div className="bg-gray-50/80 rounded-xl p-4 border border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <SystemLogo type={record.iconType || 'orangeF'} size={36} />
                <div>
                  <div className="text-sm font-bold text-gray-900">{record.systemName}</div>
                  <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-blue-50 text-blue-700">
                    {record.systemCategory || '业务系统'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">申请时间</div>
                <div className="text-xs font-semibold text-gray-700">{record.applyTime}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200/60 text-xs">
              <div>
                <span className="text-gray-400">申请人：</span>
                <span className="font-semibold text-gray-800">{record.applicantName}</span>
                <span className="text-gray-500 ml-1">({record.applicantAccount})</span>
              </div>
              <div>
                <span className="text-gray-400">所属部门：</span>
                <span className="font-semibold text-gray-800">{record.department}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-200/60 text-xs">
              <span className="text-gray-400">申请说明：</span>
              <p className="mt-1 text-gray-700 bg-white p-2.5 rounded-lg border border-gray-100 leading-relaxed">
                {record.reason || '无特殊说明'}
              </p>
            </div>
          </div>

          {/* Action Choice Tabs */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setActionType('approve')}
              className={`flex-1 py-2.5 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                actionType === 'approve'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-2 ring-emerald-500/20'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <CheckCircle2 size={16} />
              <span>同意开通</span>
            </button>
            <button
              type="button"
              onClick={() => setActionType('reject')}
              className={`flex-1 py-2.5 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                actionType === 'reject'
                  ? 'bg-rose-50 border-rose-500 text-rose-700 ring-2 ring-rose-500/20'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <XCircle size={16} />
              <span>拒绝申请</span>
            </button>
          </div>

          {/* Dynamic Action Fields */}
          {actionType === 'approve' ? (
            <div className="space-y-3 bg-blue-50/40 p-4 rounded-xl border border-blue-100">
              <label className="block text-xs font-bold text-gray-700">
                设置访问有效期 <span className="text-rose-500">*</span>
              </label>

              <div className="flex items-center gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                  <input
                    type="radio"
                    name="validityType"
                    checked={validityType === 'permanent'}
                    onChange={() => setValidityType('permanent')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>永久有效</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                  <input
                    type="radio"
                    name="validityType"
                    checked={validityType === 'custom'}
                    onChange={() => setValidityType('custom')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>指定有效期</span>
                </label>
              </div>

              {validityType === 'custom' && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] text-gray-500 mb-1">开始日期</label>
                    <input
                      type="date"
                      value="2026-08-01"
                      disabled
                      className="w-full text-xs px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-500 mb-1">截止到期日期</label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full text-xs px-3 py-2 bg-white border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-gray-800 font-semibold"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-start gap-1.5 text-[11px] text-blue-600 pt-1">
                <HelpCircle size={13} className="shrink-0 mt-0.5" />
                <span>审批通过后，系统将自动为用户开通该门户系统入口查看权限。</span>
              </div>
            </div>
          ) : (
            <div className="space-y-2 bg-rose-50/40 p-4 rounded-xl border border-rose-100">
              <label className="block text-xs font-bold text-gray-700">
                拒绝原因说明 <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="请输入明确的拒绝原因，以便申请人了解..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full text-xs p-3 bg-white border border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/30 text-gray-800 resize-none"
              />
            </div>
          )}

          {/* Modal Footer */}
          <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className={`px-5 py-2 text-xs font-semibold text-white rounded-xl shadow-sm transition-all ${
                actionType === 'approve'
                  ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20'
                  : 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/20'
              }`}
            >
              确定提交审批
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
