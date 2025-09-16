import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock3, FileSignature, User, Building2, DollarSign, CalendarDays } from 'lucide-react';

type ApproverStatus = 'pending' | 'approved' | 'rejected';

export interface SalaryHikeRequestDetail {
  id: string;
  employeeName: string;
  employeeId: string;
  department: string;
  currentSalary: string;
  proposedSalary: string;
  submittedOn: string;
  effectiveDate?: string;
  justification?: string;
  status: ApproverStatus;
  departmentHeadStatus: ApproverStatus;
  financeStatus: ApproverStatus;
  hrHeadStatus: ApproverStatus;
}

const badge = (status: ApproverStatus) => {
  switch (status) {
    case 'approved':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'rejected':
      return 'bg-red-50 text-red-700 border-red-200';
    default:
      return 'bg-amber-50 text-amber-700 border-amber-200';
  }
};

const icon = (status: ApproverStatus) => {
  if (status === 'approved') return <CheckCircle2 className="w-4 h-4" />;
  if (status === 'rejected') return <XCircle className="w-4 h-4" />;
  return <Clock3 className="w-4 h-4" />;
};

interface Props {
  request: SalaryHikeRequestDetail;
  onClose: () => void;
}

const SalaryHikeRequestView: React.FC<Props> = ({ request, onClose }) => {
  return (
    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="flex items-center gap-3 text-white">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <FileSignature className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm opacity-90">Request</div>
            <h3 className="text-xl font-bold">{request.id}</h3>
          </div>
        </div>
        <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 border border-white/20">Close</button>
      </div>

      <div className="p-6 space-y-6">
        {/* Overall Status */}
        <div className="rounded-xl border bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold text-gray-900">Overall Status</div>
            <div className={`inline-flex items-center px-3 py-1.5 rounded-full border ${badge(request.status)}`}>
              {icon(request.status)}
              <span className="ml-2 capitalize font-medium">{request.status}</span>
            </div>
          </div>
        </div>

        {/* Employee and salary info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border bg-white p-4">
            <div className="font-semibold text-gray-900 mb-3">Employee</div>
            <div className="space-y-2 text-gray-700">
              <div className="flex items-center gap-2"><User className="w-4 h-4 text-gray-400" /> {request.employeeName} ({request.employeeId})</div>
              <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-gray-400" /> {request.department}</div>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-4">
            <div className="font-semibold text-gray-900 mb-3">Salary</div>
            <div className="space-y-2 text-gray-700">
              <div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-gray-400" /> Current: <span className="font-mono">{request.currentSalary}</span></div>
              <div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-gray-400" /> Proposed: <span className="font-mono">{request.proposedSalary}</span></div>
              {request.effectiveDate && (
                <div className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-gray-400" /> Effective: {request.effectiveDate}</div>
              )}
            </div>
          </div>
        </div>

        {request.justification && (
          <div className="rounded-xl border bg-white p-4 text-sm">
            <div className="font-semibold text-gray-900 mb-2">Justification / Business Case</div>
            <p className="text-gray-700 leading-relaxed">{request.justification}</p>
          </div>
        )}

        {/* Approval workflow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-4 flex items-center gap-3 ${request.departmentHeadStatus === 'approved' ? 'bg-emerald-50 border-emerald-200' : request.departmentHeadStatus === 'rejected' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">{icon(request.departmentHeadStatus)}</div>
            <div className="text-sm">
              <div className="font-semibold text-gray-900">Department Head</div>
              <div className={`inline-flex items-center px-2 py-0.5 rounded-full border mt-1 ${badge(request.departmentHeadStatus)}`}>{icon(request.departmentHeadStatus)}<span className="ml-1 capitalize">{request.departmentHeadStatus}</span></div>
            </div>
          </div>
          <div className={`rounded-xl border p-4 flex items-center gap-3 ${request.financeStatus === 'approved' ? 'bg-emerald-50 border-emerald-200' : request.financeStatus === 'rejected' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">{icon(request.financeStatus)}</div>
            <div className="text-sm">
              <div className="font-semibold text-gray-900">Finance Team</div>
              <div className={`inline-flex items-center px-2 py-0.5 rounded-full border mt-1 ${badge(request.financeStatus)}`}>{icon(request.financeStatus)}<span className="ml-1 capitalize">{request.financeStatus}</span></div>
            </div>
          </div>
          <div className={`rounded-xl border p-4 flex items-center gap-3 ${request.hrHeadStatus === 'approved' ? 'bg-emerald-50 border-emerald-200' : request.hrHeadStatus === 'rejected' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">{icon(request.hrHeadStatus)}</div>
            <div className="text-sm">
              <div className="font-semibold text-gray-900">HR Head</div>
              <div className={`inline-flex items-center px-2 py-0.5 rounded-full border mt-1 ${badge(request.hrHeadStatus)}`}>{icon(request.hrHeadStatus)}<span className="ml-1 capitalize">{request.hrHeadStatus}</span></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SalaryHikeRequestView;

