import React, { useEffect, useMemo, useState } from 'react';
import type { VisaRequestDetail } from './VisaRequestView';
import { motion } from 'framer-motion';
import { ClipboardList, User, Building2, Briefcase, CheckCircle2, Clock3, XCircle, Eye, Pencil, Trash2, CalendarDays, Globe, Plane } from 'lucide-react';

type ApproverStatus = 'pending' | 'approved' | 'rejected';

interface VisaRequest {
  id: string;
  employeeName: string;
  employeeId: string;
  department: string;
  countryApplyingFor: string;
  assignmentType: string;
  projectName: string;
  submittedOn: string;
  status: ApproverStatus;
  managerStatus: ApproverStatus;
  hrMobilityStatus: ApproverStatus;
  financeStatus: ApproverStatus;
  immigrationLegalStatus: ApproverStatus;
  seniorMgmtStatus: ApproverStatus;
  hrOperationsStatus: ApproverStatus;
}

const initialData: VisaRequest[] = [
  {
    id: 'VR-2025-001',
    employeeName: 'Rajesh Kumar',
    employeeId: 'EMP1023',
    department: 'Engineering',
    countryApplyingFor: 'United States',
    assignmentType: 'Long-term',
    projectName: 'Client Implementation',
    submittedOn: '2025-09-08',
    status: 'pending',
    managerStatus: 'approved',
    hrMobilityStatus: 'pending',
    financeStatus: 'pending',
    immigrationLegalStatus: 'pending',
    seniorMgmtStatus: 'pending',
    hrOperationsStatus: 'pending',
  },
  {
    id: 'VR-2025-002',
    employeeName: 'Priya Sharma',
    employeeId: 'EMP0991',
    department: 'Sales',
    countryApplyingFor: 'United Kingdom',
    assignmentType: 'Short-term',
    projectName: 'Market Research',
    submittedOn: '2025-09-07',
    status: 'pending',
    managerStatus: 'approved',
    hrMobilityStatus: 'approved',
    financeStatus: 'pending',
    immigrationLegalStatus: 'pending',
    seniorMgmtStatus: 'pending',
    hrOperationsStatus: 'pending',
  },
  {
    id: 'VR-2025-003',
    employeeName: 'Amit Patel',
    employeeId: 'EMP0772',
    department: 'Operations',
    countryApplyingFor: 'Canada',
    assignmentType: 'Permanent transfer',
    projectName: 'Regional Expansion',
    submittedOn: '2025-09-06',
    status: 'rejected',
    managerStatus: 'rejected',
    hrMobilityStatus: 'pending',
    financeStatus: 'pending',
    immigrationLegalStatus: 'pending',
    seniorMgmtStatus: 'pending',
    hrOperationsStatus: 'pending',
  },
];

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
  if (status === 'approved') return <CheckCircle2 className="w-4 h-4 mr-1" />;
  if (status === 'rejected') return <XCircle className="w-4 h-4 mr-1" />;
  return <Clock3 className="w-4 h-4 mr-1" />;
};

interface Props {
  onCreateNew?: () => void;
  onSelect?: (req: VisaRequestDetail) => void;
  onNotify?: (n: { type: 'info' | 'reminder' | 'approval'; message: string }) => void;
}

const VisaRequestsList: React.FC<Props> = ({ onCreateNew, onSelect, onNotify }) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApproverStatus>('all');
  const [items, setItems] = useState<VisaRequest[]>(initialData);

  // SLA reminder: pending > 3 days, notify at most once per day per item until resolved
  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10);
    items.forEach(item => {
      const submitted = new Date(item.submittedOn);
      const diffDays = Math.floor((now.getTime() - submitted.getTime()) / (1000 * 60 * 60 * 24));
      const pendingAny = [
        item.managerStatus, 
        item.hrMobilityStatus, 
        item.financeStatus, 
        item.immigrationLegalStatus, 
        item.seniorMgmtStatus, 
        item.hrOperationsStatus
      ].includes('pending');
      if (pendingAny && diffDays >= 3) {
        const storageKey = `slaNotify-${item.id}`;
        const last = typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) : null;
        if (last !== today) {
          onNotify?.({ type: 'reminder', message: `SLA reminder: ${item.id} pending for ${diffDays} days.` });
          // simulate email
          // eslint-disable-next-line no-console
          console.log(`[EMAIL] Reminder: ${item.id} pending for ${diffDays} days.`);
          try { window.localStorage.setItem(storageKey, today); } catch {}
        }
      }
    });
  }, [items, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((r) => {
      const matchesQuery = !q ||
        r.employeeName.toLowerCase().includes(q) ||
        r.employeeId.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.countryApplyingFor.toLowerCase().includes(q) ||
        r.projectName.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter, items]);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Visa Requests</h3>
            <p className="text-sm text-gray-500">Track approval status by approver</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, name, country, project…"
              className="h-9 w-64 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="h-9 border border-gray-300 rounded-lg px-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <button
            type="button"
            onClick={onCreateNew}
            className="px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm hover:from-blue-700 hover:to-indigo-700"
          >
            New Visa Request
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-2 mt-2">
        <div className="text-xs text-gray-500">Showing {filtered.length} of {items.length}</div>
      </div>

      <div className="overflow-auto rounded-xl border border-gray-100">
        <table className="min-w-full text-sm">
          <thead className="sticky top-0 bg-gray-50/80 backdrop-blur z-10">
            <tr className="text-left text-gray-600">
              <th className="py-2 pl-4 pr-4 font-semibold">Request ID</th>
              <th className="py-2 pr-4 font-semibold">Employee</th>
              <th className="py-2 pr-4 font-semibold">Department</th>
              <th className="py-2 pr-4 font-semibold">Country</th>
              <th className="py-2 pr-4 font-semibold">Assignment Type</th>
              <th className="py-2 pr-4 font-semibold">Project</th>
              <th className="py-2 pr-4 font-semibold">Submitted</th>
              <th className="py-2 pr-4 font-semibold">Status</th>
              <th className="py-2 pr-4 font-semibold text-right w-[120px]">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, idx) => (
              <tr
                key={r.id}
                className={(idx % 2 ? 'bg-white' : 'bg-gray-50') + ' hover:bg-blue-50 cursor-pointer'}
                onClick={() => onSelect?.({
                  id: r.id,
                  employeeName: r.employeeName,
                  employeeId: r.employeeId,
                  department: r.department,
                  countryApplyingFor: r.countryApplyingFor,
                  assignmentType: r.assignmentType,
                  projectName: r.projectName,
                  submittedOn: r.submittedOn,
                  status: r.status,
                  managerStatus: r.managerStatus,
                  hrMobilityStatus: r.hrMobilityStatus,
                  financeStatus: r.financeStatus,
                  immigrationLegalStatus: r.immigrationLegalStatus,
                  seniorMgmtStatus: r.seniorMgmtStatus,
                  hrOperationsStatus: r.hrOperationsStatus,
                })}
              >
                <td className="py-3 pl-4 pr-4 font-medium text-gray-900 whitespace-nowrap">{r.id}</td>
                <td className="py-3 pr-4 text-gray-800 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span>{r.employeeName}</span>
                    <span className="text-gray-500">({r.employeeId})</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-gray-700 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span>{r.department}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-gray-700 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <span>{r.countryApplyingFor}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-gray-700 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <Plane className="w-4 h-4 text-gray-400" />
                    <span>{r.assignmentType}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-gray-700 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span className="truncate max-w-32">{r.projectName}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-gray-700 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-gray-400" />
                    <span>{r.submittedOn}</span>
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full border ${badge(r.status)}`}>
                    {icon(r.status)} {r.status}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="p-1.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
                      onClick={() => onSelect?.({
                        id: r.id,
                        employeeName: r.employeeName,
                        employeeId: r.employeeId,
                        department: r.department,
                        countryApplyingFor: r.countryApplyingFor,
                        assignmentType: r.assignmentType,
                        projectName: r.projectName,
                        submittedOn: r.submittedOn,
                        status: r.status,
                        managerStatus: r.managerStatus,
                        hrMobilityStatus: r.hrMobilityStatus,
                        financeStatus: r.financeStatus,
                        immigrationLegalStatus: r.immigrationLegalStatus,
                        seniorMgmtStatus: r.seniorMgmtStatus,
                        hrOperationsStatus: r.hrOperationsStatus,
                      })}
                      title="View"
                      aria-label="View"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1.5 rounded-md border border-blue-300 text-blue-700 hover:bg-blue-50"
                      onClick={() => onCreateNew?.()}
                      title="Edit"
                      aria-label="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1.5 rounded-md border border-red-300 text-red-700 hover:bg-red-50"
                      onClick={() => setItems(prev => prev.filter(item => item.id !== r.id))}
                      title="Delete"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default VisaRequestsList;
