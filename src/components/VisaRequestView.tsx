import React from 'react';
import { motion } from 'framer-motion';
import { X, User, Briefcase, Globe, FileText, CheckCircle2, Clock3, XCircle, Plane, UserSquare2, CreditCard, Scale, Crown, Settings } from 'lucide-react';

export interface VisaRequestDetail {
  id: string;
  employeeName: string;
  employeeId: string;
  department: string;
  countryApplyingFor: string;
  assignmentType: string;
  projectName: string;
  submittedOn: string;
  status: 'pending' | 'approved' | 'rejected';
  managerStatus: 'pending' | 'approved' | 'rejected';
  hrMobilityStatus: 'pending' | 'approved' | 'rejected';
  financeStatus: 'pending' | 'approved' | 'rejected';
  immigrationLegalStatus: 'pending' | 'approved' | 'rejected';
  seniorMgmtStatus: 'pending' | 'approved' | 'rejected';
  hrOperationsStatus: 'pending' | 'approved' | 'rejected';
}

interface Props {
  request: VisaRequestDetail;
  onClose: () => void;
}

const VisaRequestView: React.FC<Props> = ({ request, onClose }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock3 className="w-4 h-4 text-amber-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'rejected':
        return 'text-red-700 bg-red-50 border-red-200';
      default:
        return 'text-amber-700 bg-amber-50 border-amber-200';
    }
  };

  const workflowSteps = [
    { label: 'Manager', status: request.managerStatus, icon: UserSquare2 },
    { label: 'HR/Mobility', status: request.hrMobilityStatus, icon: User },
    { label: 'Finance', status: request.financeStatus, icon: CreditCard },
    { label: 'Immigration/Legal', status: request.immigrationLegalStatus, icon: Scale },
    { label: 'Senior Mgmt', status: request.seniorMgmtStatus, icon: Crown },
    { label: 'HR Operations', status: request.hrOperationsStatus, icon: Settings },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Plane className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Visa Request Details</h2>
              <p className="text-sm text-gray-500">Request ID: {request.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Workflow Status */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Approval Workflow</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {workflowSteps.map((step) => (
                <div key={step.label} className="text-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                    step.status === 'approved' ? 'bg-emerald-100' : 
                    step.status === 'rejected' ? 'bg-red-100' : 'bg-amber-100'
                  }`}>
                    <step.icon className={`w-6 h-6 ${
                      step.status === 'approved' ? 'text-emerald-600' : 
                      step.status === 'rejected' ? 'text-red-600' : 'text-amber-600'
                    }`} />
                  </div>
                  <div className="text-sm font-medium text-gray-900">{step.label}</div>
                  <div className={`text-xs px-2 py-1 rounded-full border mt-1 inline-block ${getStatusColor(step.status)}`}>
                    {step.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Request Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Employee Information */}
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  Employee Information
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Employee ID:</span>
                    <span className="text-sm font-medium text-gray-900">{request.employeeId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Full Name:</span>
                    <span className="text-sm font-medium text-gray-900">{request.employeeName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Department:</span>
                    <span className="text-sm font-medium text-gray-900">{request.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Submitted On:</span>
                    <span className="text-sm font-medium text-gray-900">{request.submittedOn}</span>
                  </div>
                </div>
              </div>

              {/* Assignment Details */}
              <div className="border border-gray-200 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  Assignment Details
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Country:</span>
                    <span className="text-sm font-medium text-gray-900 flex items-center gap-1">
                      <Globe className="w-4 h-4 text-gray-400" />
                      {request.countryApplyingFor}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Assignment Type:</span>
                    <span className="text-sm font-medium text-gray-900 flex items-center gap-1">
                      <Plane className="w-4 h-4 text-gray-400" />
                      {request.assignmentType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Project:</span>
                    <span className="text-sm font-medium text-gray-900">{request.projectName}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Overview */}
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Current Status</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Overall Status:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(request.status)}`}>
                      {getStatusIcon(request.status)}
                      <span className="ml-1">{request.status}</span>
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <div className="text-sm text-gray-600 mb-2">Approval Progress:</div>
                    <div className="space-y-2">
                      {workflowSteps.map((step) => (
                        <div key={step.label} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{step.label}:</span>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(step.status)}
                            <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(step.status)}`}>
                              {step.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="border border-gray-200 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Actions</h4>
                <div className="space-y-3">
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                    Approve Request
                  </button>
                  <button className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium">
                    Reject Request
                  </button>
                  <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium">
                    Request More Information
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-8 border border-gray-200 rounded-xl p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Additional Information
            </h4>
            <div className="text-sm text-gray-600">
              <p className="mb-2">
                This visa request follows the standard approval workflow with multiple levels of review.
                Each approver will review the request based on their specific criteria and business requirements.
              </p>
              <p className="mb-2">
                <strong>Timeline:</strong> Standard processing time is 5-7 business days per approval level.
              </p>
              <p>
                <strong>Next Steps:</strong> Once all approvals are received, HR Operations will coordinate with the immigration team to process the visa application.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default VisaRequestView;
