import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import EmployeeExitForm from './EmployeeExitForm';
import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  UserCheck,
  Menu,
  X,
  LogOut,
  User,
  ChevronRight,
  ChevronLeft,
  Building,
} from 'lucide-react';

type Status = 'pending' | 'in_progress' | 'approved' | 'rejected' | 'completed';

interface ExitRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  status: Status;
  requestDate: string;
  lastWorkingDay: string;
  reason: string;
  departmentStatuses: Record<string, Status>;
}

const statusBadge = (status: Status) => {
  const map: Record<Status, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    in_progress: 'bg-blue-100 text-blue-800 border-blue-200',
    approved: 'bg-green-100 text-green-800 border-green-200',
    rejected: 'bg-red-100 text-red-800 border-red-200',
    completed: 'bg-gray-100 text-gray-700 border-gray-200',
  };
  return map[status];
};

const EmployeeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'submit' | 'pending' | 'status' | 'approved_rejected' | 'history'>('dashboard');

  // match HR behavior: open on lg screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(true); else setSidebarOpen(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const employeeName = 'John Doe';
  const [requests, setRequests] = useState<ExitRequest[]>([]);

  // Summary counts removed per requirement (single request per employee)

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  const handleLogout = () => navigate('/login');

  const formatDate = (date: Date) => date.toISOString().slice(0, 10);
  const addDays = (dateStr: string, days: number) => {
    const d = new Date(dateStr);
    d.setDate(d.getDate() + days);
    return formatDate(d);
  };

  const sidebarSections = [
    {
      title: 'Main',
      items: [{ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, description: 'Overview' }],
    },
    {
      title: 'My Exit Requests',
      items: [
        { id: 'submit', label: 'Submit Exit Request', icon: FileText, description: 'Raise a new request' },
        { id: 'pending', label: 'Pending Requests', icon: ClipboardList, description: 'Waiting for approval' },
        { id: 'status', label: 'Request Status', icon: UserCheck, description: 'Track progress' },
        { id: 'approved_rejected', label: 'Approved / Rejected', icon: UserCheck, description: 'Final decisions' },
        { id: 'history', label: 'Request History', icon: ClipboardList, description: 'Completed requests' },
      ],
    },
  ];

  // filtered helper no longer needed (single request view)

  // no local submit state required; form lives in EmployeeExitForm

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex overflow-hidden">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}
      </AnimatePresence>

      {/* Sidebar - same structure as HR dashboard */}
      <motion.div
        initial={{ x: -320 }}
        animate={{ x: sidebarOpen ? 0 : -320, width: sidebarOpen ? (sidebarExpanded ? 320 : 80) : 0 }}
        transition={{ type: 'spring', damping: 20 }}
        className={`fixed left-0 top-0 h-full bg-white shadow-xl z-50 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-pink-600">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Building className="w-6 h-6 text-white" />
              </div>
              {sidebarExpanded && (
                <motion.h1 initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="text-xl font-bold text-white whitespace-nowrap">EEMS</motion.h1>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <button onClick={() => setSidebarExpanded(!sidebarExpanded)} className="hidden lg:flex p-2 rounded-lg hover:bg-white/20 transition-colors relative z-10 bg-white/10 backdrop-blur-sm" title={sidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar'}>
                {sidebarExpanded ? <ChevronLeft className="w-5 h-5 text-white" /> : <ChevronRight className="w-5 h-5 text-white" />}
              </button>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors"><X className="w-5 h-5 text-white" /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-4">
            {sidebarSections.map(section => (
              <div key={section.title} className="mb-6">
                {sidebarExpanded && (
                  <motion.h3 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-6 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{section.title}</motion.h3>
                )}
                <div className="space-y-1">
                  {section.items.map(item => {
                    const Icon = item.icon;
                    return (
                      <motion.button key={item.id} whileHover={{ x: 4 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveTab(item.id as any)} className={`w-full flex items-center ${sidebarExpanded ? 'space-x-3 px-6' : 'justify-center px-2'} py-3 text-left transition-all duration-200 group ${activeTab === item.id ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'}`}
                        title={!sidebarExpanded ? item.label : undefined}>
                        <Icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-gray-500 group-hover:text-purple-600'}`} />
                        {sidebarExpanded && (
                          <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="flex-1">
                            <span className={`font-medium text-sm ${activeTab === item.id ? 'text-white' : 'text-gray-900 group-hover:text-purple-900'}`}>{item.label}</span>
                            <p className={`text-xs mt-0.5 ${activeTab === item.id ? 'text-purple-100' : 'text-gray-500 group-hover:text-purple-600'}`}>{item.description}</p>
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className={`flex items-center ${sidebarExpanded ? 'space-x-3' : 'justify-center'} p-3 rounded-xl bg-white shadow-sm`}>
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              {sidebarExpanded && (
                <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">{employeeName}</p>
                  <p className="text-xs text-gray-500">Employee</p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main content area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${sidebarOpen ? (sidebarExpanded ? 'lg:ml-80' : 'lg:ml-20') : ''}`}>
        {/* Top navbar - Sticky */}
        <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {activeTab === 'dashboard' ? 'Employee Dashboard' :
                 activeTab === 'submit' ? 'Submit Exit Request' :
                 activeTab === 'pending' ? 'Pending Requests' :
                 activeTab === 'status' ? 'Request Status' :
                 activeTab === 'approved_rejected' ? 'Approved / Rejected' : 'Request History'}
              </h2>
            </div>

            <div className="flex items-center space-x-4">
              <button onClick={handleLogout} className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium">
                <LogOut className="w-4 h-4 inline mr-2" /> Logout
              </button>
            </div>
          </div>
        </motion.header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-6">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 max-w-8xl m-6 px-8">
            {/* Welcome banner */}
            <motion.div variants={itemVariants} className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">Welcome, {employeeName}!</h1>
                  <p className="text-purple-100 text-lg">Here is your exit request overview and quick actions.</p>
                </div>
              </div>
            </motion.div>

            {/* Summary cards removed as only one exit request is allowed per employee */}

            {/* Single Exit Request: show form if none exists; otherwise show readonly summary */}
            <motion.div variants={itemVariants} className="bg-transparent border-0 p-0 shadow-none">
              {requests.length === 0 ? (
                <EmployeeExitForm
                  onSubmitSuccess={(values: any) => {
                    const id = `ER-${Math.floor(Math.random() * 9000) + 1000}`;
                    const deptList = [
                      'General Admin /Sales Coordinator',
                      'IT',
                      'Sales Incentive Clearance/only for Commercial',
                      'Operations',
                      'Finance',
                      'Credit Card',
                      'HRBP'
                    ];
                    const departmentStatuses: Record<string, Status> = Object.fromEntries(
                      deptList.map(d => [d, 'pending'])
                    ) as Record<string, Status>;
                    setRequests([
                      {
                        id,
                        employeeId: values.employeeId || 'E-1001',
                        employeeName: values.employeeName || employeeName,
                        department: values.func || 'Engineering',
                        status: 'pending',
                        requestDate: values.dor || new Date().toISOString().slice(0, 10),
                        lastWorkingDay: values.lastWorkingDate || values.doj || '',
                        reason: 'Employee resignation',
                        departmentStatuses,
                      },
                    ]);
                    // After submission, switch view to show status table
                    setActiveTab('status');
                  }}
                />
              ) : (
                <>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Request Status</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="text-left text-gray-500">
                          <th className="py-2 pr-4">Step</th>
                          <th className="py-2 pr-4">Owner</th>
                          <th className="py-2 pr-4">Status</th>
                          <th className="py-2 pr-4">Updated On</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-3 pr-4 text-gray-900 font-medium">Submission</td>
                          <td className="py-3 pr-4 text-gray-600">{requests[0].employeeName}</td>
                          <td className="py-3 pr-4"><span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusBadge('completed')}`}>completed</span></td>
                          <td className="py-3 pr-4 text-gray-600">{requests[0].requestDate}</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 text-gray-900 font-medium">Manager Approval</td>
                          <td className="py-3 pr-4 text-gray-600">Reporting Manager</td>
                          <td className="py-3 pr-4"><span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusBadge('in_progress')}`}>in progress</span></td>
                          <td className="py-3 pr-4 text-gray-600">{addDays(requests[0].requestDate, 1)}</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 text-gray-900 font-medium">HRBP Review</td>
                          <td className="py-3 pr-4 text-gray-600">HRBP</td>
                          <td className="py-3 pr-4"><span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusBadge('pending')}`}>pending</span></td>
                          <td className="py-3 pr-4 text-gray-600">{addDays(requests[0].requestDate, 2)}</td>
                        </tr>
                        {Object.entries(requests[0].departmentStatuses || {}).map(([dept, s], i) => (
                          <tr key={dept}>
                            <td className="py-3 pr-4 text-gray-900 font-medium">{dept}</td>
                            <td className="py-3 pr-4 text-gray-600">{dept}</td>
                            <td className="py-3 pr-4"><span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusBadge(s)}`}>{s.replace('_',' ')}</span></td>
                            <td className="py-3 pr-4 text-gray-600">{addDays(requests[0].requestDate, 3 + i)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Department clearance table removed as requested; keeping the Request Status (Step, Owner, Status, Updated On) */}
                </>
              )}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default EmployeeDashboard;


