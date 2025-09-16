export interface EmailNotificationData {
  id: string;
  type: 'Salary Hike' | 'Travel & Expense' | 'Reimbursement' | 'Visa Processing' | 'Visa Renewal' | 'Visa Request' | 'Offer Letter' | 'Employee Exit';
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
  candidateName?: string;
  jobTitle?: string;
  offeredSalary?: string;
  startDate?: string;
}

export const sendEmailNotification = (
  data: EmailNotificationData, 
  action: 'new_request' | 'approved' | 'rejected',
  onNotification?: (message: string, type: 'success' | 'info' | 'warning' | 'error') => void
) => {
  const financeEmail = 'nithya.p@aufaittechnologies.com';
  let subject = '';
  let body = '';

  switch (action) {
    case 'new_request':
      subject = `New ${data.type} Request - ${data.id}`;
      body = `
Dear Finance Team,

A new ${data.type.toLowerCase()} request has been submitted and requires your approval.

Request Details:
- Request ID: ${data.id}
- ${data.candidateName ? `Candidate: ${data.candidateName}` : `Employee: ${data.employeeName} (${data.employeeId})`}
- Department: ${data.department}
- Amount: ${data.amount || 'N/A'}
- Submitted On: ${data.submittedOn}
${data.jobTitle ? `- Job Title: ${data.jobTitle}` : ''}
${data.reportingManager ? `- Reporting Manager: ${data.reportingManager}` : ''}
${data.justification ? `- Justification: ${data.justification}` : ''}
${data.description ? `- Description: ${data.description}` : ''}
${data.effectiveDate ? `- Effective Date: ${data.effectiveDate}` : ''}
${data.startDate ? `- Start Date: ${data.startDate}` : ''}

Please review and take appropriate action through the Finance Dashboard.

Best regards,
HR Management System
      `;
      break;
    case 'approved':
      subject = `${data.type} Request Approved - ${data.id}`;
      body = `
Dear ${data.candidateName || data.employeeName},

Your ${data.type.toLowerCase()} request (${data.id}) has been approved by the Finance Team.

Request Details:
- Request ID: ${data.id}
- Amount: ${data.amount || 'N/A'}
- Approved On: ${new Date().toISOString().slice(0, 10)}

The approved amount will be processed according to company policies.

Best regards,
Finance Team
      `;
      break;
    case 'rejected':
      subject = `${data.type} Request Rejected - ${data.id}`;
      body = `
Dear ${data.candidateName || data.employeeName},

Your ${data.type.toLowerCase()} request (${data.id}) has been rejected by the Finance Team.

Request Details:
- Request ID: ${data.id}
- Amount: ${data.amount || 'N/A'}
- Rejected On: ${new Date().toISOString().slice(0, 10)}

Please contact the Finance Team if you have any questions or would like to discuss this decision.

Best regards,
Finance Team
      `;
      break;
  }

  // Simulate email sending
  console.log(`[EMAIL SENT] To: ${financeEmail}`);
  console.log(`Subject: ${subject}`);
  console.log(`Body: ${body}`);

  // Show notification if callback provided
  if (onNotification) {
    onNotification(`Email sent to ${financeEmail}`, 'success');
  }

  return { success: true, email: financeEmail, subject, body };
};
