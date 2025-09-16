import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock3, FileSignature, User, Building2, Briefcase, DollarSign, CalendarDays, UserSquare2 } from 'lucide-react';

type ApproverStatus = 'pending' | 'approved' | 'rejected';

export interface OfferLetterRequestDetail {
  id: string;
  candidateName: string;
  jobTitle: string;
  department: string;
  reportingManager: string;
  offeredSalary: string;
  startDate: string;
  status: ApproverStatus;
  hiringManagerStatus: ApproverStatus;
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
  request: OfferLetterRequestDetail;
  onClose: () => void;
}

const OfferLetterRequestView: React.FC<Props> = ({ request, onClose }) => {
  return (
    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="flex items-center gap-3 text-white">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <FileSignature className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm opacity-90">Offer Letter Request</div>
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

        {/* Candidate and job info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border bg-white p-4">
            <div className="font-semibold text-gray-900 mb-3">Candidate</div>
            <div className="space-y-2 text-gray-700">
              <div className="flex items-center gap-2"><User className="w-4 h-4 text-gray-400" /> {request.candidateName}</div>
              <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-gray-400" /> {request.department}</div>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-4">
            <div className="font-semibold text-gray-900 mb-3">Role & Compensation</div>
            <div className="space-y-2 text-gray-700">
              <div className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-gray-400" /> Job Title: {request.jobTitle}</div>
              <div className="flex items-center gap-2"><UserSquare2 className="w-4 h-4 text-gray-400" /> Reporting Manager: {request.reportingManager}</div>
              <div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-gray-400" /> Offered Salary: <span className="font-mono">{request.offeredSalary}</span></div>
              <div className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-gray-400" /> Start Date: {request.startDate}</div>
            </div>
          </div>
        </div>

        {/* Approval workflow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-4 flex items-center gap-3 ${request.hiringManagerStatus === 'approved' ? 'bg-emerald-50 border-emerald-200' : request.hiringManagerStatus === 'rejected' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">{icon(request.hiringManagerStatus)}</div>
            <div className="text-sm">
              <div className="font-semibold text-gray-900">Hiring Manager</div>
              <div className={`inline-flex items-center px-2 py-0.5 rounded-full border mt-1 ${badge(request.hiringManagerStatus)}`}>{icon(request.hiringManagerStatus)}<span className="ml-1 capitalize">{request.hiringManagerStatus}</span></div>
            </div>
          </div>
          <div className={`rounded-xl border p-4 flex items-center gap-3 ${request.financeStatus === 'approved' ? 'bg-emerald-50 border-emerald-200' : request.financeStatus === 'rejected' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">{icon(request.financeStatus)}</div>
            <div className="text-sm">
              <div className="font-semibold text-gray-900">Finance (Budget)</div>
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

export default OfferLetterRequestView;

