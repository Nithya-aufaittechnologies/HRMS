import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Building, LogOut, FileSignature, DollarSign, Users, Eye, X, User, CalendarDays, Briefcase, MessageSquare, History, Clock, Mail, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { sendEmailNotification as sendEmail } from '../utils/emailNotifications';

interface ApprovalItem {
  id: string;
  type: 'Salary Hike' | 'Travel & Expense' | 'Reimbursement' | 'Visa Processing' | 'Visa Renewal';
  employeeName: string;
  employeeId: string;
  department: string;
  submittedOn: string;
  amount?: string;
  currentSalary?: string;
  proposedSalary?: string;
  justification?: string;
  reportingManager?: string;
  effectiveDate?: string;
  description?: string;
  category?: string;
  vendor?: string;
  purpose?: string;
  status?: 'pending' | 'approved' | 'rejected';
  actionedOn?: string;
  actionedBy?: string;
  comments?: string;
}

const sampleApprovals: ApprovalItem[] = [
  { 
    id: 'A-1001', 
    type: 'Salary Hike', 
    employeeName: 'John Doe', 
    employeeId: 'EMP1023', 
    department: 'Engineering', 
    submittedOn: '2025-09-08', 
    amount: '₹ 85,000 → ₹ 96,000',
    currentSalary: '₹ 85,000',
    proposedSalary: '₹ 96,000',
    justification: 'Performance improvement and market adjustment. John has consistently exceeded targets and taken on additional responsibilities.',
    reportingManager: 'Sarah Wilson',
    effectiveDate: '2025-10-01',
    status: 'pending'
  },
  { 
    id: 'A-1002', 
    type: 'Reimbursement', 
    employeeName: 'Priya K', 
    employeeId: 'EMP0991', 
    department: 'Sales', 
    submittedOn: '2025-09-08', 
    amount: '₹ 12,450',
    description: 'Client entertainment expenses for Q3 business development',
    category: 'Business Development',
    vendor: 'Multiple restaurants and hotels',
    purpose: 'Client meetings and relationship building',
    status: 'pending'
  },
  { 
    id: 'A-1003', 
    type: 'Travel & Expense', 
    employeeName: 'Rahul S', 
    employeeId: 'EMP0772', 
    department: 'Operations', 
    submittedOn: '2025-09-07', 
    amount: '₹ 58,300',
    description: 'Business trip to Mumbai for client site visit',
    category: 'Travel',
    vendor: 'Airline, Hotel, Local transport',
    purpose: 'Client site implementation and training',
    status: 'pending'
  },
  // Actioned items
  { 
    id: 'A-1004', 
    type: 'Salary Hike', 
    employeeName: 'Alex Chen', 
    employeeId: 'EMP0888', 
    department: 'Marketing', 
    submittedOn: '2025-09-05', 
    amount: '₹ 70,000 → ₹ 80,000',
    currentSalary: '₹ 70,000',
    proposedSalary: '₹ 80,000',
    justification: 'Excellent performance in Q3 campaigns and leadership in team projects.',
    reportingManager: 'Lisa Park',
    effectiveDate: '2025-10-01',
    status: 'approved',
    actionedOn: '2025-09-06',
    actionedBy: 'Finance Team',
    comments: 'Approved based on strong performance metrics and budget availability.'
  },
  { 
    id: 'A-1005', 
    type: 'Reimbursement', 
    employeeName: 'Mike Johnson', 
    employeeId: 'EMP0555', 
    department: 'HR', 
    submittedOn: '2025-09-04', 
    amount: '₹ 8,500',
    description: 'Conference attendance and training materials',
    category: 'Professional Development',
    vendor: 'Tech Conference Inc.',
    purpose: 'Industry conference attendance for skill development',
    status: 'rejected',
    actionedOn: '2025-09-05',
    actionedBy: 'Finance Team',
    comments: 'Rejected due to budget constraints. Please resubmit in next quarter.'
  },
  { 
    id: 'A-1006', 
    type: 'Travel & Expense', 
    employeeName: 'Sarah Davis', 
    employeeId: 'EMP0333', 
    department: 'Engineering', 
    submittedOn: '2025-09-03', 
    amount: '₹ 45,200',
    description: 'Client site visit and technical consultation',
    category: 'Client Services',
    vendor: 'Multiple vendors',
    purpose: 'On-site technical support and client relationship building',
    status: 'approved',
    actionedOn: '2025-09-04',
    actionedBy: 'Finance Team',
    comments: 'Approved. Important client relationship maintenance.'
  },
];

const FinanceDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [allItems, setAllItems] = useState<ApprovalItem[]>(sampleApprovals);
  const [selectedItem, setSelectedItem] = useState<ApprovalItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [approvalComment, setApprovalComment] = useState('');
  const [isApproving, setIsApproving] = useState(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'actioned'>('pending');
  const [notifications, setNotifications] = useState<Array<{id: string, message: string, type: 'success' | 'info' | 'warning' | 'error'}>>([]);

  // Filter items based on active tab
  const pending = allItems.filter(item => item.status === 'pending');
  const actioned = allItems.filter(item => item.status === 'approved' || item.status === 'rejected');

  // Email notification function using utility
  const sendEmailNotification = (item: ApprovalItem, action: 'new_request' | 'approved' | 'rejected') => {
    sendEmail(item, action, addNotification);
  };

  const addNotification = (message: string, type: 'success' | 'info' | 'warning' | 'error') => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message, type }]);
    
    // Auto remove notification after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const handleLogout = () => navigate('/login');

  const openModal = (item: ApprovalItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
    setApprovalComment('');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    setApprovalComment('');
    setIsApproving(false);
  };

  const handleApproval = (action: 'approve' | 'reject') => {
    if (!selectedItem) return;
    
    setIsApproving(true);
    
    // Simulate API call
    setTimeout(() => {
      const mappedAction = action === 'approve' ? 'approved' : 'rejected';
      
      setAllItems(items => 
        items.map(item => 
          item.id === selectedItem.id 
            ? {
                ...item,
                status: mappedAction,
                actionedOn: new Date().toISOString().slice(0, 10),
                actionedBy: 'Finance Team',
                comments: approvalComment
              }
            : item
        )
      );
      
      // Send email notification
      sendEmailNotification(selectedItem, mappedAction);
      
      closeModal();
      setIsApproving(false);
    }, 1000);
  };

  const approve = (id: string) => {
    const item = allItems.find(i => i.id === id);
    if (item) {
      setAllItems(items => 
        items.map(item => 
          item.id === id 
            ? {
                ...item,
                status: 'approved' as const,
                actionedOn: new Date().toISOString().slice(0, 10),
                actionedBy: 'Finance Team',
                comments: 'Approved via quick action'
              }
            : item
        )
      );
      
      // Send email notification
      sendEmailNotification(item, 'approved');
    }
  };
  
  const reject = (id: string) => {
    const item = allItems.find(i => i.id === id);
    if (item) {
      setAllItems(items => 
        items.map(item => 
          item.id === id 
            ? {
                ...item,
                status: 'rejected' as const,
                actionedOn: new Date().toISOString().slice(0, 10),
                actionedBy: 'Finance Team',
                comments: 'Rejected via quick action'
              }
            : item
        )
      );
      
      // Send email notification
      sendEmailNotification(item, 'rejected');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex overflow-hidden">
      <motion.aside initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="hidden lg:flex w-72 flex-col bg-white border-r border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 px-6 py-5 border-b bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Building className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="font-semibold">Finance Team</div>
            <div className="text-xs opacity-80">nithya.p@aufaittechnologies.com</div>
            <div className="text-xs opacity-60 mt-1">Email notifications enabled</div>
          </div>
          {notifications.length > 0 && (
            <div className="relative">
              <Bell className="w-5 h-5 text-white animate-pulse" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {notifications.length}
              </span>
            </div>
          )}
        </div>
        <nav className="p-4 space-y-2">
          <div className="text-xs font-semibold text-gray-500 uppercase px-2">Approvals</div>
          <button 
            onClick={() => setActiveTab('pending')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              activeTab === 'pending' 
                ? 'text-purple-700 bg-purple-50' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Clock className="w-5 h-5" />
            Pending Approvals
            <span className="ml-auto bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full">
              {pending.length}
            </span>
          </button>
          <button 
            onClick={() => setActiveTab('actioned')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              activeTab === 'actioned' 
                ? 'text-purple-700 bg-purple-50' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <History className="w-5 h-5" />
            Actioned Items
            <span className="ml-auto bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-full">
              {actioned.length}
            </span>
          </button>
        </nav>
        <div className="mt-auto p-4">
          <button onClick={handleLogout} className="w-full px-3 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <LogOut className="w-4 h-4 inline mr-2" /> Logout
          </button>
        </div>
      </motion.aside>

      <main className="flex-1 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {activeTab === 'pending' ? 'Pending Approvals' : 'Actioned Items'}
            </h1>
            {notifications.length > 0 && (
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-purple-600 animate-pulse" />
                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications.length}
                </span>
              </div>
            )}
          </div>

          {activeTab === 'pending' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border bg-white p-4 flex items-center gap-3">
                  <FileSignature className="w-5 h-5 text-purple-600" />
                  <div className="text-sm"><span className="font-semibold">Salary Hike</span> awaiting: {pending.filter(p => p.type === 'Salary Hike').length}</div>
                </div>
                <div className="rounded-xl border bg-white p-4 flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                  <div className="text-sm"><span className="font-semibold">Reimbursements</span> awaiting: {pending.filter(p => p.type === 'Reimbursement').length}</div>
                </div>
                <div className="rounded-xl border bg-white p-4 flex items-center gap-3">
                  <Users className="w-5 h-5 text-purple-600" />
                  <div className="text-sm"><span className="font-semibold">Travel & Expense</span> awaiting: {pending.filter(p => p.type === 'Travel & Expense').length}</div>
                </div>
              </div>

              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Pending Approvals</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-500">
                        <th className="py-2 pr-4">ID</th>
                        <th className="py-2 pr-4">Type</th>
                        <th className="py-2 pr-4">Employee</th>
                        <th className="py-2 pr-4">Department</th>
                        <th className="py-2 pr-4">Submitted</th>
                        <th className="py-2 pr-4">Amount / Details</th>
                        <th className="py-2 pr-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <AnimatePresence>
                        {pending.map(item => (
                          <motion.tr key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="hover:bg-gray-50">
                            <td className="py-2 pr-4">{item.id}</td>
                            <td className="py-2 pr-4">{item.type}</td>
                            <td className="py-2 pr-4">{item.employeeName} <span className="text-gray-500">({item.employeeId})</span></td>
                            <td className="py-2 pr-4">{item.department}</td>
                            <td className="py-2 pr-4">{item.submittedOn}</td>
                            <td className="py-2 pr-4">{item.amount || '-'}</td>
                            <td className="py-2 pr-4 space-x-2">
                              <button 
                                onClick={() => openModal(item)} 
                                className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                              >
                                <Eye className="w-4 h-4 inline mr-1" /> View Details
                              </button>
                              <button onClick={() => approve(item.id)} className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100">
                                <CheckCircle className="w-4 h-4 inline mr-1" /> Approve
                              </button>
                              <button onClick={() => reject(item.id)} className="px-2 py-1 rounded-md bg-red-50 text-red-700 border border-red-200 hover:bg-red-100">
                                <XCircle className="w-4 h-4 inline mr-1" /> Reject
                              </button>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'actioned' && (
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Actioned Items</h2>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    Approved: {actioned.filter(a => a.status === 'approved').length}
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    Rejected: {actioned.filter(a => a.status === 'rejected').length}
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500">
                      <th className="py-2 pr-4">ID</th>
                      <th className="py-2 pr-4">Type</th>
                      <th className="py-2 pr-4">Employee</th>
                      <th className="py-2 pr-4">Department</th>
                      <th className="py-2 pr-4">Submitted</th>
                      <th className="py-2 pr-4">Amount / Details</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2 pr-4">Actioned On</th>
                      <th className="py-2 pr-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <AnimatePresence>
                      {actioned.map(item => (
                        <motion.tr key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="hover:bg-gray-50">
                          <td className="py-2 pr-4">{item.id}</td>
                          <td className="py-2 pr-4">{item.type}</td>
                          <td className="py-2 pr-4">{item.employeeName} <span className="text-gray-500">({item.employeeId})</span></td>
                          <td className="py-2 pr-4">{item.department}</td>
                          <td className="py-2 pr-4">{item.submittedOn}</td>
                          <td className="py-2 pr-4">{item.amount || '-'}</td>
                          <td className="py-2 pr-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              item.status === 'approved' 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}>
                              {item.status === 'approved' ? (
                                <CheckCircle className="w-3 h-3 mr-1" />
                              ) : (
                                <XCircle className="w-3 h-3 mr-1" />
                              )}
                              {item.status}
                            </span>
                          </td>
                          <td className="py-2 pr-4">{item.actionedOn}</td>
                          <td className="py-2 pr-4">
                            <button 
                              onClick={() => openModal(item)} 
                              className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                            >
                              <Eye className="w-4 h-4 inline mr-1" /> View Details
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Notification Toast */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {notifications.map(notification => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: 300, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 300, scale: 0.8 }}
              className={`p-4 rounded-lg shadow-lg border max-w-sm ${
                notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' :
                notification.type === 'error' ? 'bg-red-50 border-red-200 text-red-800' :
                notification.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' :
                'bg-blue-50 border-blue-200 text-blue-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium">{notification.message}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Approval Detail Modal */}
      <AnimatePresence>
        {isModalOpen && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <FileSignature className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedItem.type} Request</h3>
                    <p className="text-sm opacity-90">{selectedItem.id}</p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Employee Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border bg-gray-50 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <User className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-gray-900">Employee Details</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div><span className="font-medium">Name:</span> {selectedItem.employeeName}</div>
                      <div><span className="font-medium">ID:</span> {selectedItem.employeeId}</div>
                      <div><span className="font-medium">Department:</span> {selectedItem.department}</div>
                      {selectedItem.reportingManager && (
                        <div><span className="font-medium">Reporting Manager:</span> {selectedItem.reportingManager}</div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border bg-gray-50 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <CalendarDays className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-gray-900">Request Details</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div><span className="font-medium">Submitted:</span> {selectedItem.submittedOn}</div>
                      {selectedItem.effectiveDate && (
                        <div><span className="font-medium">Effective Date:</span> {selectedItem.effectiveDate}</div>
                      )}
                      <div><span className="font-medium">Amount:</span> {selectedItem.amount}</div>
                    </div>
                  </div>
                </div>

                {/* Request Specific Details */}
                {selectedItem.type === 'Salary Hike' && (
                  <div className="rounded-xl border bg-white p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-gray-900">Salary Information</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Current Salary:</span>
                        <div className="text-lg font-mono text-gray-700">{selectedItem.currentSalary}</div>
                      </div>
                      <div>
                        <span className="font-medium">Proposed Salary:</span>
                        <div className="text-lg font-mono text-gray-700">{selectedItem.proposedSalary}</div>
                      </div>
                    </div>
                    {selectedItem.justification && (
                      <div className="mt-4">
                        <span className="font-medium">Justification:</span>
                        <p className="text-gray-700 mt-1 leading-relaxed">{selectedItem.justification}</p>
                      </div>
                    )}
                  </div>
                )}

                {(selectedItem.type === 'Reimbursement' || selectedItem.type === 'Travel & Expense') && (
                  <div className="rounded-xl border bg-white p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-gray-900">Expense Details</h4>
                    </div>
                    <div className="space-y-3 text-sm">
                      {selectedItem.description && (
                        <div>
                          <span className="font-medium">Description:</span>
                          <p className="text-gray-700 mt-1">{selectedItem.description}</p>
                        </div>
                      )}
                      {selectedItem.category && (
                        <div><span className="font-medium">Category:</span> {selectedItem.category}</div>
                      )}
                      {selectedItem.vendor && (
                        <div><span className="font-medium">Vendor:</span> {selectedItem.vendor}</div>
                      )}
                      {selectedItem.purpose && (
                        <div>
                          <span className="font-medium">Purpose:</span>
                          <p className="text-gray-700 mt-1">{selectedItem.purpose}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Details for actioned items */}
                {selectedItem.status && selectedItem.status !== 'pending' && (
                  <div className="rounded-xl border bg-white p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <History className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-gray-900">Action Details</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Status:</span>
                        <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          selectedItem.status === 'approved' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}>
                          {selectedItem.status === 'approved' ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <XCircle className="w-3 h-3 mr-1" />
                          )}
                          {selectedItem.status}
                        </span>
                      </div>
                      <div><span className="font-medium">Actioned On:</span> {selectedItem.actionedOn}</div>
                      <div><span className="font-medium">Actioned By:</span> {selectedItem.actionedBy}</div>
                      {selectedItem.comments && (
                        <div className="md:col-span-2">
                          <span className="font-medium">Comments:</span>
                          <p className="text-gray-700 mt-1 leading-relaxed">{selectedItem.comments}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Approval Comment for pending items */}
                {(!selectedItem.status || selectedItem.status === 'pending') && (
                  <div className="rounded-xl border bg-white p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <MessageSquare className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-gray-900">Approval Comment</h4>
                    </div>
                    <textarea
                      value={approvalComment}
                      onChange={(e) => setApprovalComment(e.target.value)}
                      placeholder="Add your comments for this approval..."
                      className="w-full h-24 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t">
                  <button
                    onClick={closeModal}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
                    disabled={isApproving}
                  >
                    {selectedItem.status && selectedItem.status !== 'pending' ? 'Close' : 'Cancel'}
                  </button>
                  {(!selectedItem.status || selectedItem.status === 'pending') && (
                    <>
                      <button
                        onClick={() => handleApproval('reject')}
                        disabled={isApproving}
                        className="px-4 py-2 rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        {isApproving ? 'Processing...' : 'Reject'}
                      </button>
                      <button
                        onClick={() => handleApproval('approve')}
                        disabled={isApproving}
                        className="px-4 py-2 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        {isApproving ? 'Processing...' : 'Approve'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FinanceDashboard;

