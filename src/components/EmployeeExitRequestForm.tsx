import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building2, CalendarDays, Upload, CheckCircle2, Mail, Eye, FileText, X, UserX, DollarSign, Shield, Settings } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailNotifications';
import EmailPreview from './EmailPreview';

interface EmployeeExitRequestFormData {
  // Employee Information
  employeeName: string;
  employeeId: string;
  department: string;
  
  // Exit Details
  exitType: 'Resignation' | 'Termination' | 'Retirement' | '';
  lastWorkingDay: string;
  exitReason: string;
  
  // Clearance Checklist
  itAssetsReturned: boolean;
  financeSettlement: boolean;
  adminClearance: boolean;
  
  // Supporting Documents
  uploadedFiles?: Array<{
    file: File;
    documentType: string;
  }>;
}

const EmployeeExitRequestForm: React.FC = () => {
  const [form, setForm] = useState<EmployeeExitRequestFormData>({
    employeeName: '',
    employeeId: '',
    department: '',
    exitType: '',
    lastWorkingDay: '',
    exitReason: '',
    itAssetsReturned: false,
    financeSettlement: false,
    adminClearance: false,
    uploadedFiles: [],
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [emailPreview, setEmailPreview] = useState<{to: string, subject: string, body: string} | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{file: File; documentType: string}>>([]);
  const [selectedDocumentType, setSelectedDocumentType] = useState('');

  const documentTypes = [
    { value: 'resignation-letter', label: 'Resignation Letter', required: false },
    { value: 'termination-letter', label: 'Termination Letter', required: false },
    { value: 'exit-interview', label: 'Exit Interview Form', required: false },
    { value: 'handover-document', label: 'Handover Document', required: false },
  ];

  const handleChange = (key: keyof EmployeeExitRequestFormData, value: string | boolean | File | null) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileUpload = (files: FileList | null) => {
    if (files && selectedDocumentType) {
      const newFiles = Array.from(files).map(file => ({
        file,
        documentType: selectedDocumentType
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
      setForm(prev => ({ ...prev, uploadedFiles: [...(prev.uploadedFiles || []), ...newFiles] }));
      setSelectedDocumentType(''); // Reset selection after upload
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setForm(prev => ({ 
      ...prev, 
      uploadedFiles: prev.uploadedFiles?.filter((_, i) => i !== index) || [] 
    }));
  };

  const generateEmailPreview = () => {
    if (!form.employeeName || !form.employeeId || !form.department || !form.exitType) {
      setNotification({ message: 'Please fill in all required fields to preview email', type: 'error' });
      return;
    }

    const requestId = `EXR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
    const subject = `New Employee Exit Request - ${requestId}`;
    const body = `Dear HR Team,

A new employee exit request has been submitted and requires your approval.

Request Details:
- Request ID: ${requestId}
- Employee: ${form.employeeName} (${form.employeeId})
- Department: ${form.department}
- Exit Type: ${form.exitType}
- Last Working Day: ${form.lastWorkingDay}
- Submitted On: ${new Date().toISOString().slice(0, 10)}
${form.exitReason ? `- Exit Reason: ${form.exitReason}` : ''}

Please review and take appropriate action through the HR Dashboard.

Best regards,
HR Management System`;

    setEmailPreview({
      to: 'nithya.p@aufaittechnologies.com',
      subject,
      body
    });
    setShowEmailPreview(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setNotification(null);
    
    try {
      // Generate request ID
      const requestId = `EXR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
      
      // Prepare email data
      const emailData = {
        id: requestId,
        type: 'Employee Exit' as const,
        employeeName: form.employeeName,
        employeeId: form.employeeId,
        department: form.department,
        submittedOn: new Date().toISOString().slice(0, 10),
        exitType: form.exitType,
        lastWorkingDay: form.lastWorkingDay,
        exitReason: form.exitReason,
      };

      // Send email notification to HR
      sendEmailNotification(emailData, 'new_request', (message, type) => {
        setNotification({ message, type: type as 'success' | 'error' });
      });

      // Simulate API submission
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
        setNotification({ message: 'Request submitted successfully and HR team has been notified', type: 'success' });
      }, 1500);
      
    } catch (error) {
      setSubmitting(false);
      setNotification({ message: 'Failed to submit request. Please try again.', type: 'error' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white flex items-center justify-center">
            <UserX className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Employee Exit Request</h3>
            <p className="text-sm text-gray-500">Fill in the details and submit for approval</p>
          </div>
        </div>
      </div>

      {/* Workflow */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Reporting Manager', step: 1, icon: User },
          { label: 'HR Head', step: 2, icon: Shield },
          { label: 'IT/Admin', step: 3, icon: Settings },
          { label: 'Finance', step: 4, icon: DollarSign }
        ].map((s) => (
          <div key={s.step} className="rounded-xl border border-gray-200 p-4 flex items-center gap-3 bg-gray-50">
            <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-semibold">{s.step}</div>
            <div className="text-sm font-medium text-gray-800">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Employee Information Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-red-600" />
            Employee Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Employee Name *</label>
              <div className="mt-1 relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={form.employeeName}
                  onChange={(e) => handleChange('employeeName', e.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Employee ID *</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={form.employeeId}
                onChange={(e) => handleChange('employeeId', e.target.value)}
                placeholder="EMP12345"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Department *</label>
              <div className="mt-1 relative">
                <Building2 className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={form.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                  placeholder="e.g., Engineering"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Exit Details Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <UserX className="w-5 h-5 text-red-600" />
            Exit Details
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Exit Type *</label>
              <select
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                value={form.exitType}
                onChange={(e) => handleChange('exitType', e.target.value as EmployeeExitRequestFormData['exitType'])}
                required
              >
                <option value="" disabled>Select exit type</option>
                <option>Resignation</option>
                <option>Termination</option>
                <option>Retirement</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Last Working Day *</label>
              <div className="mt-1 relative">
                <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={form.lastWorkingDay}
                  onChange={(e) => handleChange('lastWorkingDay', e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
          <div className="mt-4">
            <label className="text-sm font-medium text-gray-700">Exit Reason *</label>
            <textarea
              className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 min-h-24"
              value={form.exitReason}
              onChange={(e) => handleChange('exitReason', e.target.value)}
              placeholder="Please provide detailed reason for exit"
              required
            />
          </div>
        </div>

        {/* Clearance Checklist Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-red-600" />
            Clearance Checklist
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">IT Assets Returned</p>
                  <p className="text-xs text-gray-500">Laptop, mobile, access cards, etc.</p>
                </div>
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.itAssetsReturned}
                  onChange={(e) => handleChange('itAssetsReturned', e.target.checked)}
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <span className="text-sm text-gray-700">Completed</span>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Finance Settlement</p>
                  <p className="text-xs text-gray-500">Final salary, pending payments, etc.</p>
                </div>
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.financeSettlement}
                  onChange={(e) => handleChange('financeSettlement', e.target.checked)}
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <span className="text-sm text-gray-700">Completed</span>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Admin Clearance</p>
                  <p className="text-xs text-gray-500">HR clearance, documentation, etc.</p>
                </div>
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.adminClearance}
                  onChange={(e) => handleChange('adminClearance', e.target.checked)}
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <span className="text-sm text-gray-700">Completed</span>
              </label>
            </div>
          </div>
        </div>

        {/* Supporting Documents Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-red-600" />
            Supporting Documents
          </h4>
          
          {/* Document Type Selector and Upload */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Document Type
                </label>
                <select
                  value={selectedDocumentType}
                  onChange={(e) => setSelectedDocumentType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                >
                  <option value="" disabled>Select document type</option>
                  {documentTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label} {type.required ? '*' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Upload File
                </label>
                <div className="relative">
                  <input
                    type="file"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                    id="document-upload"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                    disabled={!selectedDocumentType}
                  />
                  <label
                    htmlFor="document-upload"
                    className={`w-full flex items-center justify-center px-4 py-2 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                      selectedDocumentType
                        ? 'border-red-300 hover:border-red-400 hover:bg-red-50'
                        : 'border-gray-300 bg-gray-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Upload className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {selectedDocumentType ? 'Choose File' : 'Select document type first'}
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="text-xs text-gray-500">
              Supported formats: PDF, DOC, DOCX, PNG, JPG, JPEG (Max 10MB per file)
            </div>
          </div>

          {/* Uploaded Files Preview */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Uploaded Documents:</p>
            {uploadedFiles.length === 0 ? (
              <div className="text-sm text-gray-500 italic bg-gray-50 rounded-lg p-4 text-center">
                No documents uploaded yet
              </div>
            ) : (
              <div className="space-y-3">
                {uploadedFiles.map((item, index) => {
                  const documentType = documentTypes.find(type => type.value === item.documentType);
                  return (
                    <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{item.file.name}</p>
                          <p className="text-xs text-red-600 font-medium">
                            {documentType?.label}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(item.file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove file"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Document Upload Status */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-900 mb-2">Document Upload Status:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              {documentTypes.map((type) => {
                const isUploaded = uploadedFiles.some(item => item.documentType === type.value);
                return (
                  <div key={type.value} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${isUploaded ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className={isUploaded ? 'text-green-700' : 'text-gray-600'}>
                      {type.label}
                    </span>
                    {isUploaded && <span className="text-green-600 text-xs">✓</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-xs text-gray-500">Approvals will follow the workflow listed above.</div>
            <button
              type="button"
              onClick={generateEmailPreview}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 text-sm"
            >
              <Eye className="w-4 h-4" />
              Preview Email
            </button>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700 disabled:opacity-60"
          >
            {submitting ? 'Submitting…' : 'Submit Request'}
          </button>
        </div>

        {notification && (
          <div className={`mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
            notification.type === 'success' 
              ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' 
              : 'text-red-700 bg-red-50 border border-red-200'
          }`}>
            {notification.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <Mail className="w-4 h-4" />
            )}
            {notification.message}
          </div>
        )}

        {submitted && !notification && (
          <div className="mt-4 flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-sm">
            <CheckCircle2 className="w-4 h-4" />
            Request submitted for approval.
          </div>
        )}
      </form>

      {/* Email Preview Modal */}
      {emailPreview && (
        <EmailPreview
          isOpen={showEmailPreview}
          onClose={() => setShowEmailPreview(false)}
          emailData={emailPreview}
        />
      )}
    </motion.div>
  );
};

export default EmployeeExitRequestForm;
