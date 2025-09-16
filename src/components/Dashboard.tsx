import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard,
  Users,
  BarChart3,
  Menu,
  X,
  LogOut,
  User,
  TrendingUp,
  ChevronRight,
  ChevronLeft,
  Building,
  Bell,
  ClipboardList,
  UserX,
  PieChart,
  Cog,
  Shield,
  Briefcase,
  GraduationCap,
  FileSignature,
  Plane,
} from 'lucide-react';
 
import Chart from './Chart';
import SalaryHikeRequestForm from './SalaryHikeRequestForm';
import OfferLetterRequestForm from './OfferLetterRequestForm';
import OfferLetterRequestsList from './OfferLetterRequestsList';
import OfferLetterRequestView, { type OfferLetterRequestDetail } from './OfferLetterRequestView';
import SalaryHikeRequestsList from './SalaryHikeRequestsList';
import SalaryHikeRequestView, { type SalaryHikeRequestDetail } from './SalaryHikeRequestView';
import VisaRequestForm from './VisaRequestForm';
import VisaRequestsList from './VisaRequestsList';
import VisaRequestView, { type VisaRequestDetail } from './VisaRequestView';
import EmployeeExitRequestForm from './EmployeeExitRequestForm';
import EmployeeExitRequestsList from './EmployeeExitRequestsList';
import EmployeeExitRequestView, { type EmployeeExitRequestDetail } from './EmployeeExitRequestView';


// metrics card type removed

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [requestsOpen, setRequestsOpen] = useState(true);
  const [viewSalaryHike, setViewSalaryHike] = useState<SalaryHikeRequestDetail | null>(null);
  const [viewOffer, setViewOffer] = useState<OfferLetterRequestDetail | null>(null);
  const [viewVisa, setViewVisa] = useState<VisaRequestDetail | null>(null);
  const [viewExit, setViewExit] = useState<EmployeeExitRequestDetail | null>(null);
  const isSalaryHike = activeTab === 'salary-hike-requests' || activeTab === 'salary-hike-requests-form' || activeTab === 'new-joinee-offer-letter' || activeTab === 'new-joinee-offer-letter-form' || activeTab === 'visa-requests' || activeTab === 'visa-requests-form' || activeTab === 'employee-exit-requests' || activeTab === 'employee-exit-requests-form';

  // Notifications state
  const [notifications, setNotifications] = useState<{ id: string; type: 'info' | 'reminder' | 'approval'; message: string; time: string }[]>([]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const addNotification = (n: { type: 'info' | 'reminder' | 'approval'; message: string }) => {
    const time = new Date().toLocaleString();
    setNotifications(prev => [{ id: Math.random().toString(36).slice(2), time, ...n }, ...prev].slice(0, 50));
  };

  const openNotificationTarget = (message: string) => {
    if (message.includes('SHR-')) {
      setActiveTab('salary-hike-requests');
      setNotificationsOpen(false);
    } else if (message.includes('OLR-')) {
      setActiveTab('new-joinee-offer-letter');
      setNotificationsOpen(false);
    } else if (message.includes('VR-')) {
      setActiveTab('visa-requests');
      setNotificationsOpen(false);
    } else if (message.includes('EXR-')) {
      setActiveTab('employee-exit-requests');
      setNotificationsOpen(false);
    }
  };

 
  useEffect(() => {
    const now = new Date();
    const fmt = (d: Date) => d.toLocaleString();
    const samples = [
      { id: 's1', type: 'approval' as const, message: 'SHR-2025-002 approved by Finance.', time: fmt(new Date(now.getTime() - 1000 * 60 * 45)) },
      { id: 's2', type: 'reminder' as const, message: 'SLA reminder: OLR-2025-001 pending for 3 days.', time: fmt(new Date(now.getTime() - 1000 * 60 * 120)) },
      { id: 's3', type: 'info' as const, message: 'New Salary Hike Request submitted: SHR-2025-004.', time: fmt(new Date(now.getTime() - 1000 * 60 * 300)) }
    ];
    setNotifications(prev => (prev.length === 0 ? samples : prev));
  }, []);

  // Show sidebar by default on large screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    handleResize(); // Set initial state
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    navigate('/login');
  };

  const sidebarSections = [
    {
      title: 'Main',
      items: [
        { id: 'home', label: 'Home', icon: LayoutDashboard, description: 'Main dashboard overview' }
      ]
    },
    {
      title: 'Employee Records',
      items: [
        { id: 'employee-directory', label: 'Employee Directory', icon: Users, description: 'View all employees' },
        { id: 'resigned-employees', label: 'Resigned Employees', icon: UserX, description: 'Track resigned employees' }
      ]
    },
    {
      title: 'Requests',
      items: [
        { id: 'salary-hike-requests', label: 'Salary Hike Requests', icon: ClipboardList, description: 'View & create salary hikes' },
        { id: 'new-joinee-offer-letter', label: 'New Joinee Offer Letter Request', icon: FileSignature, description: 'Generate offer letters' },
        { id: 'promotion-request', label: 'Promotion Request', icon: TrendingUp, description: 'Manage promotions' },
        { id: 'employee-exit-requests', label: 'Employee Exit Requests', icon: UserX, description: 'View & create exit requests' },
        { id: 'travel-expense-approval', label: 'Travel & Expense Approval', icon: Briefcase, description: 'Approve travel and expenses' },
        { id: 'reimbursement-request', label: 'Reimbursement Request', icon: ClipboardList, description: 'Process reimbursements' },
        { id: 'visa-requests', label: 'Visa Requests', icon: Plane, description: 'View & create visa requests' }
      ]
    },
    {
      title: 'Reports & Analytics',
      items: [
        { id: 'reports-requests-by-type', label: 'Requests by Type', icon: PieChart, description: 'Salary, Exit, Travel, etc.' },
        { id: 'reports-approval-timelines', label: 'Approval Timelines', icon: TrendingUp, description: 'Time to approve by step' },
        { id: 'reports-department-requests', label: 'Department-wise Requests', icon: Briefcase, description: 'Requests by department' },
        { id: 'reports-pending-vs-completed', label: 'Pending vs Completed', icon: BarChart3, description: 'Status distribution' }
      ]
    },
    {
      title: 'Settings',
      items: [
        { id: 'user-management', label: 'User Management', icon: Shield, description: 'Manage system users' },
        { id: 'system-settings', label: 'System Settings', icon: Cog, description: 'Configure system settings' }
      ]
    }
  ];


  // removed metrics cards

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };


  // Dashboard: All Requests view (sample data) and filters
  type CombinedRequest = {
    id: string;
    type: 'Salary Hike' | 'Offer Letter' | 'Visa Request' | 'Promotion' | 'Employee Exit' | 'Travel & Expense' | 'Reimbursement';
    name: string; // employee or candidate
    department: string;
    submittedOn: string;
    status: 'Pending' | 'Approved' | 'Rejected';
  };

  const combinedRequests: CombinedRequest[] = [
    { id: 'SHR-2025-001', type: 'Salary Hike', name: 'John Doe', department: 'Engineering', submittedOn: '2025-09-08', status: 'Pending' },
    { id: 'SHR-2025-002', type: 'Salary Hike', name: 'Priya Krish', department: 'Sales', submittedOn: '2025-09-07', status: 'Pending' },
    { id: 'OLR-2025-001', type: 'Offer Letter', name: 'Anita Rao', department: 'Engineering', submittedOn: '2025-09-06', status: 'Pending' },
    { id: 'OLR-2025-002', type: 'Offer Letter', name: 'Sameer Khan', department: 'Sales', submittedOn: '2025-09-07', status: 'Pending' },
    { id: 'VR-2025-001', type: 'Visa Request', name: 'Rajesh Kumar', department: 'Engineering', submittedOn: '2025-09-08', status: 'Pending' },
    { id: 'VR-2025-002', type: 'Visa Request', name: 'Priya Sharma', department: 'Sales', submittedOn: '2025-09-07', status: 'Pending' },
    { id: 'EXR-2025-001', type: 'Employee Exit', name: 'John Smith', department: 'Engineering', submittedOn: '2025-09-08', status: 'Pending' },
    { id: 'EXR-2025-002', type: 'Employee Exit', name: 'Sarah Johnson', department: 'Sales', submittedOn: '2025-09-07', status: 'Pending' },
    { id: 'PR-2025-001', type: 'Promotion', name: 'Rahul Singh', department: 'Operations', submittedOn: '2025-09-05', status: 'Approved' },
    { id: 'EXIT-2025-014', type: 'Employee Exit', name: 'Emily Rodriguez', department: 'HR', submittedOn: '2024-01-10', status: 'Approved' },
    { id: 'TRV-2025-009', type: 'Travel & Expense', name: 'David Kim', department: 'Sales', submittedOn: '2024-02-01', status: 'Approved' },
    { id: 'RBM-2025-003', type: 'Reimbursement', name: 'Lisa Wang', department: 'Finance', submittedOn: '2024-02-05', status: 'Pending' }
  ];

  const [requestTypeFilter, setRequestTypeFilter] = useState<'all' | CombinedRequest['type']>('all');
  const [statusFilterDash, setStatusFilterDash] = useState<'all' | CombinedRequest['status']>('all');
  const [searchText, setSearchText] = useState('');
  const filteredCombined = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return combinedRequests.filter(r => {
      const typeOk = requestTypeFilter === 'all' || r.type === requestTypeFilter;
      const statusOk = statusFilterDash === 'all' || r.status === statusFilterDash;
      const queryOk = !q || r.id.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.department.toLowerCase().includes(q);
      return typeOk && statusOk && queryOk;
    });
  }, [combinedRequests, requestTypeFilter, statusFilterDash, searchText]);

  const openListForType = (type: CombinedRequest['type']) => {
    if (type === 'Salary Hike') setActiveTab('salary-hike-requests');
    else if (type === 'Offer Letter') setActiveTab('new-joinee-offer-letter');
    else if (type === 'Visa Request') setActiveTab('visa-requests');
    else if (type === 'Employee Exit') setActiveTab('employee-exit-requests');
    else if (type === 'Promotion') setActiveTab('promotion-request');
    else if (type === 'Travel & Expense') setActiveTab('travel-expense-approval');
    else if (type === 'Reimbursement') setActiveTab('reimbursement-request');
  };

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex overflow-hidden">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Compact on desktop, full on mobile */}
      <motion.div
        initial={{ x: -320 }}
        animate={{ 
          x: sidebarOpen ? 0 : -320,
          width: sidebarOpen ? (sidebarExpanded ? 320 : 80) : 0
        }}
        transition={{ type: "spring", damping: 20 }}
        className={`fixed left-0 top-0 h-full bg-white shadow-xl z-50 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
                     {/* Logo */}
           <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-pink-600">
             <div className="flex items-center space-x-3">
               <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                 <Building className="w-6 h-6 text-white" />
               </div>
               {sidebarExpanded && (
                 <motion.h1 
                   initial={{ opacity: 0, width: 0 }}
                   animate={{ opacity: 1, width: 'auto' }}
                   exit={{ opacity: 0, width: 0 }}
                   className="text-xl font-bold text-white whitespace-nowrap"
                 >
                   HRMS
                 </motion.h1>
               )}
             </div>
                           <div className="flex items-center space-x-2">
                {/* Expand/Collapse toggle for desktop */}
                <button
                  onClick={() => setSidebarExpanded(!sidebarExpanded)}
                  className="hidden lg:flex p-2 rounded-lg hover:bg-white/20 transition-colors relative z-10 bg-white/10 backdrop-blur-sm"
                  title={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
                >
                  {sidebarExpanded ? (
                    <ChevronLeft className="w-5 h-5 text-white drop-shadow-sm" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-white drop-shadow-sm" />
                  )}
                </button>
                {/* Close button for mobile */}
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
           </div>

                     {/* Navigation */}
           <div className="flex-1 overflow-y-auto py-4">
             {sidebarSections.map((section) => (
               <div key={section.title} className="mb-6">
                 {sidebarExpanded && (
                  section.title === 'Requests' ? (
                    <button
                      onClick={() => setRequestsOpen((o) => !o)}
                      className="w-full px-6 mb-1 text-xs font-semibold text-gray-600 uppercase tracking-wider flex items-center justify-between hover:text-purple-700"
                    >
                      <span>Requests</span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${requestsOpen ? 'rotate-90' : ''}`} />
                    </button>
                  ) : (
                    <motion.h3 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="px-6 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      {section.title}
                    </motion.h3>
                  )
                )}
                 <div className="space-y-1">
                   {(section.title !== 'Requests' || requestsOpen) && section.items.map((item) => {
                     const Icon = item.icon;
                     return (
                       <motion.button
                         key={item.id}
                         whileHover={{ x: 4 }}
                         whileTap={{ scale: 0.95 }}
                         onClick={() => setActiveTab(item.id)}
                         className={`w-full flex items-center ${
                           sidebarExpanded ? 'space-x-3 px-6' : 'justify-center px-2'
                         } py-3 text-left transition-all duration-200 group ${
                           activeTab === item.id
                             ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                             : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                         }`}
                         title={!sidebarExpanded ? item.label : undefined}
                       >
                         <Icon className={`w-5 h-5 ${
                           activeTab === item.id ? 'text-white' : 'text-gray-500 group-hover:text-purple-600'
                         }`} />
                         {sidebarExpanded && (
                           <motion.div 
                             initial={{ opacity: 0, width: 0 }}
                             animate={{ opacity: 1, width: 'auto' }}
                             exit={{ opacity: 0, width: 0 }}
                             className="flex-1"
                           >
                             <span className={`font-medium text-sm ${
                               activeTab === item.id ? 'text-white' : 'text-gray-800'
                             }`}>
                               {item.label}
                             </span>
                             {sidebarExpanded && (
                               <p className={`text-xs mt-0.5 ${
                                 activeTab === item.id ? 'text-white/90' : 'text-gray-500 group-hover:text-purple-600'
                               }`}>
                                 {item.description}
                               </p>
                             )}
                           </motion.div>
                         )}
                       </motion.button>
                     );
                   })}
                 </div>
               </div>
             ))}
           </div>

                     {/* User info */}
           <div className="p-4 border-t border-gray-200 bg-gray-50">
             <div className={`flex items-center ${
               sidebarExpanded ? 'space-x-3' : 'justify-center'
             } p-3 rounded-xl bg-white shadow-sm`}>
               <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                 <User className="w-5 h-5 text-white" />
               </div>
               {sidebarExpanded && (
                 <motion.div 
                   initial={{ opacity: 0, width: 0 }}
                   animate={{ opacity: 1, width: 'auto' }}
                   exit={{ opacity: 0, width: 0 }}
                   className="flex-1 min-w-0"
                 >
                   <p className="text-sm font-semibold text-gray-900">HR Manager</p>
                   <p className="text-xs text-gray-500">hr@company.com</p>
                 </motion.div>
               )}
             </div>
           </div>
        </div>
      </motion.div>

             {/* Main content area */}
       <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
         sidebarOpen ? (sidebarExpanded ? 'lg:ml-80' : 'lg:ml-20') : ''
       }`}>
        {/* Top navbar - Sticky */}
                 <motion.header
           initial={{ y: -20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-200 px-6 py-4"
         >
          <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-4">
               {/* Hamburger menu - only visible on mobile */}
               <button
                 onClick={() => setSidebarOpen(true)}
                 className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
               >
                 <Menu className="w-6 h-6 text-gray-600" />
               </button>
               <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                 {activeTab === 'home' ? 'Dashboard' : 
                  activeTab === 'exit-requests' ? 'Exit Requests' :
                  activeTab === 'clearance-process' ? 'Clearance Process' :
                  activeTab === 'exit-interviews' ? 'Exit Interviews' :
                  activeTab === 'employee-directory' ? 'Employee Directory' :
                  activeTab === 'resigned-employees' ? 'Resigned Employees' :
                  activeTab === 'salary-hike-requests-form' ? 'Salary Hike Request' :
                  activeTab === 'new-joinee-offer-letter' ? 'New Joinee Offer Letter Request' :
                  activeTab === 'promotion-request' ? 'Promotion Request' :
                  activeTab === 'employee-exit-requests' ? 'Employee Exit Requests' :
                  activeTab === 'employee-exit-requests-form' ? 'Employee Exit Request Form' :
                  activeTab === 'travel-expense-approval' ? 'Travel & Expense Approval' :
                  activeTab === 'reimbursement-request' ? 'Reimbursement Request' :
                  activeTab === 'visa-requests' ? 'Visa Requests' :
                  activeTab === 'visa-requests-form' ? 'Visa Request Form' :
                  activeTab === 'salary-hike-requests' ? 'Salary Hike Requests' :
                  activeTab === 'reports-requests-by-type' ? 'Requests by Type' :
                  activeTab === 'reports-approval-timelines' ? 'Approval Timelines' :
                  activeTab === 'reports-department-requests' ? 'Department-wise Requests' :
                  activeTab === 'reports-pending-vs-completed' ? 'Pending vs Completed' :
                  activeTab === 'user-management' ? 'User Management' :
                  activeTab === 'system-settings' ? 'System Settings' : 'Dashboard'}
               </h2>
            </div>
            
            <div className="flex items-center space-x-4">
              
              
              {/* Notifications */}
              <div className="relative">
                <button onClick={() => setNotificationsOpen(o => !o)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 relative">
                <Bell className="w-5 h-5 text-gray-600" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center">
                      {Math.min(99, notifications.length)}
                    </span>
                  )}
              </button>
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
                    <div className="px-4 py-2 border-b bg-gray-50 text-sm font-semibold text-gray-700">Notifications</div>
                    <div className="max-h-80 overflow-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-sm text-gray-500">No notifications</div>
                      ) : notifications.map(n => (
                        <div key={n.id} className="px-4 py-3 border-b last:border-b-0 text-sm hover:bg-gray-50 cursor-pointer" onClick={() => openNotificationTarget(n.message)}>
                          <div className="flex items-start gap-2">
                            <span className={`mt-0.5 inline-block w-2 h-2 rounded-full ${n.type === 'reminder' ? 'bg-orange-500' : n.type === 'approval' ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
                            <div className="flex-1">
                              <div className="text-gray-800">{n.message}</div>
                              <div className="text-[11px] text-gray-500 mt-1">{n.time}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-2 bg-gray-50 text-xs text-right">
                      <button onClick={() => setNotifications([])} className="text-gray-500 hover:text-gray-700">Clear all</button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Logout */}
              <button 
                onClick={handleLogout}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium"
              >
                <LogOut className="w-4 h-4 inline mr-2" />
                Logout
              </button>
            </div>
          </div>
        </motion.header>

                 {/* Main content - Scrollable */}
         <main className="flex-1 overflow-y-auto p-6">
           <motion.div
             variants={containerVariants}
             initial="hidden"
             animate="visible"
             className="space-y-6 max-w-8xl m-6 px-8"
           >
            {isSalaryHike ? null : (
            <>
                         {/* Welcome banner */}
             <motion.div variants={itemVariants} className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
               <div className="flex items-center space-x-6">
                 <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                   <GraduationCap className="w-8 h-8 text-white" />
                 </div>
                 <div>
                   <h1 className="text-3xl font-bold mb-2">Welcome, HR Manager!</h1>
                   <p className="text-purple-100 text-lg">Track and manage HR requests: Offer Letters, Salary Hikes, Travel & more.</p>
                 </div>
               </div>
             </motion.div>

             <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">Common Overview</h3>
                <span className="text-sm text-gray-500">All requests at a glance</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[{label:'Total Requests', value:78, color:'bg-gray-50 border-gray-200 text-gray-900'},
                  {label:'Pending', value:25, color:'bg-amber-50 border-amber-200 text-amber-800'},
                  {label:'Approved', value:42, color:'bg-emerald-50 border-emerald-200 text-emerald-800'},
                  {label:'Rejected', value:11, color:'bg-red-50 border-red-200 text-red-800'}].map(card => (
                  <div key={card.label} className={`rounded-xl border p-4 ${card.color}`}>
                    <div className="text-sm">{card.label}</div>
                    <div className="text-2xl font-bold">{card.value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-gray-100 p-4">
                  <Chart
                    title="Requests Trend"
                    seriesNames={["Submitted","Closed"]}
                    data={[
                      { month:'Jan', exits: 10, interviews: 7 },
                      { month:'Feb', exits: 12, interviews: 9 },
                      { month:'Mar', exits: 18, interviews: 13 },
                      { month:'Apr', exits: 14, interviews: 11 },
                      { month:'May', exits: 16, interviews: 12 },
                      { month:'Jun', exits: 8, interviews: 6 },
                    ]}
                  />
                </div>
                <div className="rounded-2xl border border-gray-100 p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Departments</h3>
                  <div className="space-y-4 text-sm">
                    {[{dept:'Engineering', total:22, pending:6, color:'bg-purple-100'},
                      {dept:'Sales', total:15, pending:3, color:'bg-pink-100'},
                      {dept:'HR', total:9, pending:1, color:'bg-blue-100'}].map(d => (
                      <div key={d.dept}>
                        <div className="flex items-center justify-between">
                          <div className="font-medium text-gray-900">{d.dept}</div>
                          <div className="text-gray-500">{d.pending} / {d.total} pending</div>
                        </div>
                        <div className="mt-2 h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-600 to-pink-600" style={{ width: `${(d.pending / d.total) * 100}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Create New Requests */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Create New Requests</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
                {[{id:'salary-hike-requests-form', label:'Salary Hike'}, {id:'new-joinee-offer-letter-form', label:'Offer Letter'}, {id:'visa-requests-form', label:'Visa Request'}, {id:'employee-exit-requests-form', label:'Employee Exit'}, {id:'promotion-request', label:'Promotion'}, {id:'travel-expense-approval', label:'Travel & Expense'}, {id:'reimbursement-request', label:'Reimbursement'}].map(btn => (
                  <button key={btn.id} onClick={() => setActiveTab(btn.id)} className="p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition text-sm font-medium text-gray-800">{btn.label}</button>
                ))}
              </div>
            </motion.div>

            

            {/* All Requests */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">All Requests</h3>
                <div className="text-xs text-gray-500">Showing {filteredCombined.length} of {combinedRequests.length}</div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <input value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Search ID, name, department…" className="h-9 w-64 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                <select value={requestTypeFilter} onChange={(e) => setRequestTypeFilter(e.target.value as any)} className="h-9 border border-gray-300 rounded-lg px-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="all">All types</option>
                  <option>Salary Hike</option>
                  <option>Offer Letter</option>
                  <option>Visa Request</option>
                  <option>Employee Exit</option>
                  <option>Promotion</option>
                  <option>Travel & Expense</option>
                  <option>Reimbursement</option>
                </select>
                <select value={statusFilterDash} onChange={(e) => setStatusFilterDash(e.target.value as any)} className="h-9 border border-gray-300 rounded-lg px-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="all">All status</option>
                  <option>Pending</option>
                  <option>Approved</option>
                  <option>Rejected</option>
                </select>
              </div>
              <div className="overflow-x-auto rounded-xl border border-gray-100">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr className="text-left text-gray-600">
                      <th className="py-2 pl-4 pr-4 font-semibold">ID</th>
                      <th className="py-2 pr-4 font-semibold">Type</th>
                      <th className="py-2 pr-4 font-semibold">Name</th>
                      <th className="py-2 pr-4 font-semibold">Department</th>
                      <th className="py-2 pr-4 font-semibold">Submitted</th>
                      <th className="py-2 pr-4 font-semibold">Status</th>
                      <th className="py-2 pr-4 font-semibold text-right w-[120px]">&nbsp;</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCombined.map((r, idx) => (
                      <tr key={r.id} className={(idx % 2 ? 'bg-white' : 'bg-gray-50') + ' hover:bg-purple-50'}>
                        <td className="py-3 pl-4 pr-4 font-medium text-gray-900 whitespace-nowrap">{r.id}</td>
                        <td className="py-3 pr-4 text-gray-800 whitespace-nowrap">{r.type}</td>
                        <td className="py-3 pr-4 text-gray-800 whitespace-nowrap">{r.name}</td>
                        <td className="py-3 pr-4 text-gray-700 whitespace-nowrap">{r.department}</td>
                        <td className="py-3 pr-4 text-gray-700 whitespace-nowrap">{r.submittedOn}</td>
                        <td className="py-3 pr-4"><span className={`px-2 py-1 rounded-full text-xs font-medium border ${r.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : r.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>{r.status}</span></td>
                        <td className="py-3 pr-4 text-right whitespace-nowrap">
                          <button className="px-3 py-1.5 rounded-lg border border-purple-300 text-purple-700 hover:bg-purple-50" onClick={() => openListForType(r.type)}>Open</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
             </motion.div>
            </>
            )}

            {/* Conditional main content for requests */}
            {activeTab === 'salary-hike-requests' ? (
              <>
                <SalaryHikeRequestsList
                  onCreateNew={() => setActiveTab('salary-hike-requests-form')}
                  onSelect={(req) => setViewSalaryHike(req)}
                  onNotify={addNotification}
                />
                <AnimatePresence>
                  {viewSalaryHike && (
                    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <SalaryHikeRequestView request={viewSalaryHike} onClose={() => setViewSalaryHike(null)} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : activeTab === 'salary-hike-requests-form' ? (
              <SalaryHikeRequestForm />
            ) : activeTab === 'new-joinee-offer-letter' ? (
              <>
                <OfferLetterRequestsList
                  onCreateNew={() => setActiveTab('new-joinee-offer-letter-form')}
                  onSelect={(req) => setViewOffer(req)}
                  onNotify={addNotification}
                />
                <AnimatePresence>
                  {viewOffer && (
                    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <OfferLetterRequestView request={viewOffer} onClose={() => setViewOffer(null)} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : activeTab === 'new-joinee-offer-letter-form' ? (
              <OfferLetterRequestForm />
            ) : activeTab === 'visa-requests' ? (
              <>
                <VisaRequestsList
                  onCreateNew={() => setActiveTab('visa-requests-form')}
                  onSelect={(req) => setViewVisa(req)}
                  onNotify={addNotification}
                />
                <AnimatePresence>
                  {viewVisa && (
                    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <VisaRequestView request={viewVisa} onClose={() => setViewVisa(null)} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : activeTab === 'visa-requests-form' ? (
              <VisaRequestForm />
            ) : activeTab === 'employee-exit-requests' ? (
              <>
                <EmployeeExitRequestsList
                  onCreateNew={() => setActiveTab('employee-exit-requests-form')}
                  onSelect={(req) => setViewExit(req)}
                  onNotify={addNotification}
                />
                <AnimatePresence>
                  {viewExit && (
                    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <EmployeeExitRequestView request={viewExit} onClose={() => setViewExit(null)} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : activeTab === 'employee-exit-requests-form' ? (
              <EmployeeExitRequestForm />
            ) : (
              activeTab === 'reports-requests-by-type' ? (
              <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Requests by Type</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[{label:'Salary Hike',count:23,color:'bg-purple-100 text-purple-700 border-purple-200'},{label:'Offer Letters',count:14,color:'bg-pink-100 text-pink-700 border-pink-200'},{label:'Exit',count:18,color:'bg-blue-100 text-blue-700 border-blue-200'},{label:'Travel',count:9,color:'bg-amber-100 text-amber-700 border-amber-200'}].map(x => (
                      <div key={x.label} className={`rounded-xl border p-4 ${x.color}`}>
                        <div className="text-sm text-gray-700">{x.label}</div>
                        <div className="text-2xl font-bold">{x.count}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : activeTab === 'reports-approval-timelines' ? (
                <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Approval Timelines (avg days)</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-500">
                          <th className="py-2 pr-4">Request Type</th>
                          <th className="py-2 pr-4">Step</th>
                          <th className="py-2 pr-4">Avg Days</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {[
                          {type:'Salary Hike', step:'Dept Head', days:1.2},
                          {type:'Salary Hike', step:'Finance', days:1.8},
                          {type:'Salary Hike', step:'HR Head', days:0.9},
                          {type:'Offer Letter', step:'Hiring Manager', days:0.8},
                          {type:'Offer Letter', step:'Finance', days:1.4},
                          {type:'Offer Letter', step:'HR Head', days:0.7},
                        ].map((r, i) => (
                          <tr key={i} className="hover:bg-gray-50">
                            <td className="py-2 pr-4">{r.type}</td>
                            <td className="py-2 pr-4">{r.step}</td>
                            <td className="py-2 pr-4 font-mono">{r.days}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
              ) : activeTab === 'reports-department-requests' ? (
                <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Department-wise Requests</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    {[
                      {dept:'Engineering', total:22, pending:6},
                      {dept:'Sales', total:15, pending:3},
                      {dept:'HR', total:9, pending:1},
                      {dept:'Finance', total:11, pending:2},
                      {dept:'Operations', total:13, pending:4}
                    ].map(d => (
                      <div key={d.dept} className="rounded-xl border border-gray-200 p-4 bg-gray-50">
                        <div className="font-semibold text-gray-900">{d.dept}</div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-gray-600">Total</span>
                          <span className="font-mono">{d.total}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-gray-600">Pending</span>
                          <span className="font-mono">{d.pending}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : activeTab === 'reports-pending-vs-completed' ? (
                <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Pending vs Completed</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[{label:'Salary Hike', pending:7, completed:16},{label:'Offer Letter', pending:5, completed:9}].map(x => (
                      <div key={x.label} className="rounded-xl border border-gray-200 p-4">
                        <div className="font-semibold text-gray-900 mb-2">{x.label}</div>
                        <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500" style={{ width: `${(x.pending/(x.pending+x.completed))*100}%` }}></div>
                        </div>
                        <div className="mt-2 text-xs text-gray-600">
                          Pending {x.pending} / Completed {x.completed}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : null
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

