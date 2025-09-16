import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building2, Briefcase, UserSquare2, CalendarDays, Upload, CheckCircle2, Mail, Eye, Globe, MapPin, FileText, Plane, X } from 'lucide-react';
import { sendEmailNotification } from '../utils/emailNotifications';
import EmailPreview from './EmailPreview';

interface VisaRequestFormData {
  // Employee Information
  employeeId: string;
  fullName: string;
  dateOfBirth: string;
  nationality: string;
  email: string;
  phone: string;
  currentJobTitle: string;
  department: string;
  businessUnit: string;
  reportingManager: string;
  
  // Passport & Visa Information
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  passportPlaceOfIssue: string;
  currentVisaType: string;
  currentVisaExpiryDate: string;
  countryApplyingFor: string;
  workLocation: string;
  officeAddress: string;
  
  // Assignment Details
  assignmentType: 'Short-term' | 'Long-term' | 'Permanent transfer' | '';
  expectedStartDate: string;
  duration: string;
  projectName: string;
  assignmentPurpose: string;
  clientName: string;
  sponsorship: 'self' | 'company' | '';
  
  // Supporting Documents
  uploadedFiles?: Array<{
    file: File;
    documentType: string;
  }>;
}

const VisaRequestForm: React.FC = () => {
  const [form, setForm] = useState<VisaRequestFormData>({
    employeeId: '',
    fullName: '',
    dateOfBirth: '',
    nationality: '',
    email: '',
    phone: '',
    currentJobTitle: '',
    department: '',
    businessUnit: '',
    reportingManager: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    passportPlaceOfIssue: '',
    currentVisaType: '',
    currentVisaExpiryDate: '',
    countryApplyingFor: '',
    workLocation: '',
    officeAddress: '',
    assignmentType: '',
    expectedStartDate: '',
    duration: '',
    projectName: '',
    assignmentPurpose: '',
    clientName: '',
    sponsorship: '',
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
    { value: 'passport', label: 'Passport Copy (scanned)', required: true },
    { value: 'photograph', label: 'Photograph (as per visa requirements)', required: true },
    { value: 'offer-letter', label: 'Offer/Assignment Letter', required: true },
    { value: 'educational', label: 'Educational Certificates (if needed for visa type)', required: false },
    { value: 'previous-visa', label: 'Previous Visa Copies (if applicable)', required: false },
  ];

  const handleChange = (key: keyof VisaRequestFormData, value: string | File | null) => {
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
    if (!form.employeeId || !form.fullName || !form.department || !form.countryApplyingFor) {
      setNotification({ message: 'Please fill in all required fields to preview email', type: 'error' });
      return;
    }

    const requestId = `VR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
    const subject = `New Visa Request - ${requestId}`;
    const body = `Dear HR Team,

A new visa request has been submitted and requires your approval.

Request Details:
- Request ID: ${requestId}
- Employee: ${form.fullName} (${form.employeeId})
- Department: ${form.department}
- Country: ${form.countryApplyingFor}
- Assignment Type: ${form.assignmentType}
- Submitted On: ${new Date().toISOString().slice(0, 10)}
${form.expectedStartDate ? `- Expected Start Date: ${form.expectedStartDate}` : ''}
${form.projectName ? `- Project: ${form.projectName}` : ''}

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
      const requestId = `VR-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;
      
      // Prepare email data
      const emailData = {
        id: requestId,
        type: 'Visa Request' as const,
        employeeName: form.fullName,
        employeeId: form.employeeId,
        department: form.department,
        submittedOn: new Date().toISOString().slice(0, 10),
        countryApplyingFor: form.countryApplyingFor,
        assignmentType: form.assignmentType,
        projectName: form.projectName,
        expectedStartDate: form.expectedStartDate,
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center">
            <Plane className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Visa Approval/Renewal Request</h3>
            <p className="text-sm text-gray-500">Fill in the details and submit for approval</p>
          </div>
        </div>
      </div>

      {/* Workflow */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        {[
          { label: 'Manager', step: 1 },
          { label: 'HR/Mobility', step: 2 },
          { label: 'Finance', step: 3 },
          { label: 'Immigration/Legal', step: 4 },
          { label: 'Senior Mgmt', step: 5 },
          { label: 'HR Operations', step: 6 }
        ].map((s) => (
          <div key={s.step} className="rounded-xl border border-gray-200 p-3 flex items-center gap-2 bg-gray-50">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold">{s.step}</div>
            <div className="text-xs font-medium text-gray-800">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Employee Information Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            Employee Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Employee ID *</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.employeeId}
                onChange={(e) => handleChange('employeeId', e.target.value)}
                placeholder="EMP12345"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Full Name (as per passport) *</label>
              <div className="mt-1 relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Enter full name as per passport"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Date of Birth *</label>
              <div className="mt-1 relative">
                <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.dateOfBirth}
                  onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Nationality *</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.nationality}
                onChange={(e) => handleChange('nationality', e.target.value)}
                placeholder="e.g., Indian"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email *</label>
              <input
                type="email"
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="employee@company.com"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Phone *</label>
              <input
                type="tel"
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+91 9876543210"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Current Job Title *</label>
              <div className="mt-1 relative">
                <Briefcase className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.currentJobTitle}
                  onChange={(e) => handleChange('currentJobTitle', e.target.value)}
                  placeholder="e.g., Software Engineer"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Department / Business Unit *</label>
              <div className="mt-1 relative">
                <Building2 className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                  placeholder="e.g., Engineering"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Reporting Manager *</label>
              <div className="mt-1 relative">
                <UserSquare2 className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.reportingManager}
                  onChange={(e) => handleChange('reportingManager', e.target.value)}
                  placeholder="Manager name"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Passport & Visa Information Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Passport & Visa Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Passport Number *</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.passportNumber}
                onChange={(e) => handleChange('passportNumber', e.target.value)}
                placeholder="A1234567"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Passport Issue Date *</label>
              <div className="mt-1 relative">
                <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.passportIssueDate}
                  onChange={(e) => handleChange('passportIssueDate', e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Passport Expiry Date *</label>
              <div className="mt-1 relative">
                <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.passportExpiryDate}
                  onChange={(e) => handleChange('passportExpiryDate', e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Place of Issue *</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.passportPlaceOfIssue}
                onChange={(e) => handleChange('passportPlaceOfIssue', e.target.value)}
                placeholder="e.g., New Delhi"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Current Visa Type (if applicable)</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.currentVisaType}
                onChange={(e) => handleChange('currentVisaType', e.target.value)}
                placeholder="e.g., H1B, L1, B1/B2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Current Visa Expiry Date (if applicable)</label>
              <div className="mt-1 relative">
                <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.currentVisaExpiryDate}
                  onChange={(e) => handleChange('currentVisaExpiryDate', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Country Applying For *</label>
              <div className="mt-1 relative">
                <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.countryApplyingFor}
                  onChange={(e) => handleChange('countryApplyingFor', e.target.value)}
                  placeholder="e.g., United States"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Work Location / Office Address Abroad *</label>
              <div className="mt-1 relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.workLocation}
                  onChange={(e) => handleChange('workLocation', e.target.value)}
                  placeholder="e.g., New York, NY"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Assignment Details Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            Assignment Details
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Type of Assignment *</label>
              <select
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                value={form.assignmentType}
                onChange={(e) => handleChange('assignmentType', e.target.value as VisaRequestFormData['assignmentType'])}
                required
              >
                <option value="" disabled>Select assignment type</option>
                <option>Short-term</option>
                <option>Long-term</option>
                <option>Permanent transfer</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Expected Start Date *</label>
              <div className="mt-1 relative">
                <CalendarDays className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.expectedStartDate}
                  onChange={(e) => handleChange('expectedStartDate', e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Duration *</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.duration}
                onChange={(e) => handleChange('duration', e.target.value)}
                placeholder="e.g., 6 months, 2 years"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Project Name / Assignment Purpose *</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.projectName}
                onChange={(e) => handleChange('projectName', e.target.value)}
                placeholder="e.g., Client Implementation Project"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Client Name (if deputed to client site)</label>
              <input
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.clientName}
                onChange={(e) => handleChange('clientName', e.target.value)}
                placeholder="e.g., ABC Corporation"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Sponsorship *</label>
              <select
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                value={form.sponsorship}
                onChange={(e) => handleChange('sponsorship', e.target.value as VisaRequestFormData['sponsorship'])}
                required
              >
                <option value="" disabled>Select sponsorship</option>
                <option>self</option>
                <option>company</option>
              </select>
            </div>
          </div>
          <div className="mt-4">
            <label className="text-sm font-medium text-gray-700">Assignment Purpose (Detailed)</label>
            <textarea
              className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-20"
              value={form.assignmentPurpose}
              onChange={(e) => handleChange('assignmentPurpose', e.target.value)}
              placeholder="Provide detailed description of the assignment purpose and business justification"
            />
          </div>
        </div>

        {/* Supporting Documents Section */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-blue-600" />
            Supporting Documents
          </h4>
          
          {/* Document Type Selector and Upload */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Document Type *
                </label>
                <select
                  value={selectedDocumentType}
                  onChange={(e) => setSelectedDocumentType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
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
                  Upload File *
                </label>
                <div className="relative">
                  <input
                    type="file"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                    id="document-upload"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                    disabled={!selectedDocumentType}
                    required
                  />
                  <label
                    htmlFor="document-upload"
                    className={`w-full flex items-center justify-center px-4 py-2 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                      selectedDocumentType
                        ? 'border-blue-300 hover:border-blue-400 hover:bg-blue-50'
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
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{item.file.name}</p>
                          <p className="text-xs text-blue-600 font-medium">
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

          {/* Required Documents Status */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm font-medium text-blue-900 mb-2">Required Documents Status:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              {documentTypes.map((type) => {
                const isUploaded = uploadedFiles.some(item => item.documentType === type.value);
                return (
                  <div key={type.value} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${isUploaded ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className={isUploaded ? 'text-green-700' : 'text-gray-600'}>
                      {type.label} {type.required && '*'}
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
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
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

export default VisaRequestForm;
