import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSignature, DollarSign, CalendarDays, User, Building2, Upload, CheckCircle2, Mail, Eye } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailNotifications';
import EmailPreview from './EmailPreview';

interface SalaryHikeFormData {
  employeeName: string;
  employeeId: string;
  department: string;
  currentSalary: string;
  proposedSalary: string;
  effectiveDate: string;
  justification: string;
  supportingDocument?: File | null;
}

const SalaryHikeRequestForm: React.FC = () => {
  const [form, setForm] = useState<SalaryHikeFormData>({
    employeeName: '',
    employeeId: '',
    department: '',
    currentSalary: '',
    proposedSalary: '',
    effectiveDate: '',
    justification: '',
    supportingDocument: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [emailPreview, setEmailPreview] = useState<{to: string, subject: string, body: string} | null>(null);

  const handleChange = (key: keyof SalaryHikeFormData, value: string | File | null) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const generateEmailPreview = () => {
    if (!form.employeeName || !form.employeeId || !form.department || !form.currentSalary || !form.proposedSalary) {
      setNotification({ message: 'Please fill in all required fields to preview email', type: 'error' });
      return;
    }

    const requestId = `SHR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
    const emailData = {
      id: requestId,
      type: 'Salary Hike' as const,
      employeeName: form.employeeName,
      employeeId: form.employeeId,
      department: form.department,
      submittedOn: new Date().toISOString().slice(0, 10),
      amount: `₹ ${Number(form.currentSalary).toLocaleString()} → ₹ ${Number(form.proposedSalary).toLocaleString()}`,
      currentSalary: `₹ ${Number(form.currentSalary).toLocaleString()}`,
      proposedSalary: `₹ ${Number(form.proposedSalary).toLocaleString()}`,
      justification: form.justification,
      effectiveDate: form.effectiveDate,
    };

    const subject = `New ${emailData.type} Request - ${emailData.id}`;
    const body = `Dear Finance Team,

A new ${emailData.type.toLowerCase()} request has been submitted and requires your approval.

Request Details:
- Request ID: ${emailData.id}
- Employee: ${emailData.employeeName} (${emailData.employeeId})
- Department: ${emailData.department}
- Amount: ${emailData.amount}
- Submitted On: ${emailData.submittedOn}
${emailData.justification ? `- Justification: ${emailData.justification}` : ''}
${emailData.effectiveDate ? `- Effective Date: ${emailData.effectiveDate}` : ''}

Please review and take appropriate action through the Finance Dashboard.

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
      const requestId = `SHR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
      
      // Prepare email data
      const emailData = {
        id: requestId,
        type: 'Salary Hike' as const,
        employeeName: form.employeeName,
        employeeId: form.employeeId,
        department: form.department,
        submittedOn: new Date().toISOString().slice(0, 10),
        amount: `₹ ${Number(form.currentSalary).toLocaleString()} → ₹ ${Number(form.proposedSalary).toLocaleString()}`,
        currentSalary: `₹ ${Number(form.currentSalary).toLocaleString()}`,
        proposedSalary: `₹ ${Number(form.proposedSalary).toLocaleString()}`,
        justification: form.justification,
        effectiveDate: form.effectiveDate,
      };

      // Send email notification to finance
      sendEmailNotification(emailData, 'new_request', (message, type) => {
        setNotification({ message, type: type as 'success' | 'error' });
      });

      // Simulate API submission
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
        setNotification({ message: 'Request submitted successfully and finance team has been notified', type: 'success' });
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center">
            <FileSignature className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Salary Hike Request</h3>
            <p className="text-sm text-gray-500">Fill in the details and submit for approval</p>
          </div>
        </div>
      </div>

      {/* Workflow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[{ label: 'Department Head', step: 1 }, { label: 'Finance Team', step: 2 }, { label: 'HR Head', step: 3 }].map((s) => (
          <div key={s.step} className="rounded-xl border border-gray-200 p-4 flex items-center gap-3 bg-gray-50">
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-semibold">{s.step}</div>
            <div className="text-sm font-medium text-gray-800">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Employee Name</label>
            <div className="mt-1 relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.employeeName}
                onChange={(e) => handleChange('employeeName', e.target.value)}
                placeholder="Enter full name"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Employee ID</label>
            <input
              className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={form.employeeId}
              onChange={(e) => handleChange('employeeId', e.target.value)}
              placeholder="EMP12345"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Department</label>
            <div className="mt-1 relative">
              <Building2 className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.department}
                onChange={(e) => handleChange('department', e.target.value)}
                placeholder="e.g., Engineering"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Current Salary</label>
              <div className="mt-1 relative">
                <DollarSign className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min="0"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={form.currentSalary}
                  onChange={(e) => handleChange('currentSalary', e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Proposed Salary</label>
              <div className="mt-1 relative">
                <DollarSign className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min="0"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={form.proposedSalary}
                  onChange={(e) => handleChange('proposedSalary', e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Effective Date</label>
            <div className="mt-1 relative">
              <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.effectiveDate}
                onChange={(e) => handleChange('effectiveDate', e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Supporting Document</label>
            <div className="mt-1 relative">
              <input
                type="file"
                onChange={(e) => handleChange('supportingDocument', e.target.files?.[0] || null)}
                className="block w-full text-sm text-gray-700 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 border border-dashed border-gray-300 rounded-lg p-2"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              />
              <Upload className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <p className="text-xs text-gray-500 mt-1">Attach performance review or relevant justification.</p>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Justification / Business Case</label>
          <textarea
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-28"
            value={form.justification}
            onChange={(e) => handleChange('justification', e.target.value)}
            placeholder="Provide detailed business justification for the salary hike"
            required
          />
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
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 disabled:opacity-60"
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

export default SalaryHikeRequestForm;

