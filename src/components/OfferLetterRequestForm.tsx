import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSignature, User, Building2, Briefcase, UserSquare2, DollarSign, CalendarDays, Upload, CheckCircle2, Mail, Eye } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailNotifications';
import EmailPreview from './EmailPreview';

interface OfferLetterFormData {
  candidateName: string;
  jobTitle: string;
  department: string;
  reportingManager: string;
  offeredSalary: string;
  startDate: string;
  employmentType: 'Full-time' | 'Contract' | 'Intern' | '';
  supportingDocument?: File | null;
}

const OfferLetterRequestForm: React.FC = () => {
  const [form, setForm] = useState<OfferLetterFormData>({
    candidateName: '',
    jobTitle: '',
    department: '',
    reportingManager: '',
    offeredSalary: '',
    startDate: '',
    employmentType: '',
    supportingDocument: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [emailPreview, setEmailPreview] = useState<{to: string, subject: string, body: string} | null>(null);

  const handleChange = (key: keyof OfferLetterFormData, value: string | File | null) => {
    setForm((prev) => ({ ...prev, [key]: value as any }));
  };

  const generateEmailPreview = () => {
    if (!form.candidateName || !form.jobTitle || !form.department || !form.offeredSalary) {
      setNotification({ message: 'Please fill in all required fields to preview email', type: 'error' });
      return;
    }

    const requestId = `OLR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
    const subject = `New Offer Letter Request - ${requestId}`;
    const body = `Dear Finance Team,

A new offer letter request has been submitted and requires your approval.

Request Details:
- Request ID: ${requestId}
- Candidate: ${form.candidateName}
- Department: ${form.department}
- Amount: ₹ ${Number(form.offeredSalary).toLocaleString()}
- Submitted On: ${new Date().toISOString().slice(0, 10)}
- Job Title: ${form.jobTitle}
- Reporting Manager: ${form.reportingManager}
${form.startDate ? `- Start Date: ${form.startDate}` : ''}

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
      const requestId = `OLR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
      
      // Prepare email data
      const emailData = {
        id: requestId,
        type: 'Offer Letter' as const,
        candidateName: form.candidateName,
        employeeName: form.candidateName, // For compatibility
        employeeId: 'NEW', // New joinee
        department: form.department,
        submittedOn: new Date().toISOString().slice(0, 10),
        amount: `₹ ${Number(form.offeredSalary).toLocaleString()}`,
        offeredSalary: `₹ ${Number(form.offeredSalary).toLocaleString()}`,
        jobTitle: form.jobTitle,
        reportingManager: form.reportingManager,
        startDate: form.startDate,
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
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center">
            <FileSignature className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">New Joinee Offer Letter Request</h3>
            <p className="text-sm text-gray-500">Fill in the details and submit for approval</p>
          </div>
        </div>
      </div>

      {/* Workflow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[{ label: 'Hiring Manager', step: 1 }, { label: 'Finance (Budget)', step: 2 }, { label: 'HR Head', step: 3 }].map((s) => (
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
            <label className="text-sm font-medium text-gray-700">Candidate Name</label>
            <div className="mt-1 relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.candidateName}
                onChange={(e) => handleChange('candidateName', e.target.value)}
                placeholder="Enter candidate name"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Position / Job Title</label>
            <div className="mt-1 relative">
              <Briefcase className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.jobTitle}
                onChange={(e) => handleChange('jobTitle', e.target.value)}
                placeholder="e.g., Software Engineer"
                required
              />
            </div>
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
          <div>
            <label className="text-sm font-medium text-gray-700">Reporting Manager</label>
            <div className="mt-1 relative">
              <UserSquare2 className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.reportingManager}
                onChange={(e) => handleChange('reportingManager', e.target.value)}
                placeholder="Manager name"
                required
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Offered Salary</label>
            <div className="mt-1 relative">
              <DollarSign className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min="0"
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.offeredSalary}
                onChange={(e) => handleChange('offeredSalary', e.target.value)}
                placeholder="0.00"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Start Date</label>
            <div className="mt-1 relative">
              <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={form.startDate}
                onChange={(e) => handleChange('startDate', e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Employment Type</label>
            <select
              className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
              value={form.employmentType}
              onChange={(e) => handleChange('employmentType', e.target.value as OfferLetterFormData['employmentType'])}
              required
            >
              <option value="" disabled>Select type</option>
              <option>Full-time</option>
              <option>Contract</option>
              <option>Intern</option>
            </select>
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
            <p className="text-xs text-gray-500 mt-1">Attach resume and interview notes.</p>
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

export default OfferLetterRequestForm;

