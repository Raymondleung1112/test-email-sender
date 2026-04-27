export interface IntakeFormData {
  requesterName: string;
  department: string;
  projectTitle: string;
  priority: string;
  completionDate?: Date;
  details: string;
  recipientEmail?: string;
  attachmentName?: string;
}

export type EmailClient = 'default' | 'gmail' | 'outlook';

export const generateEmailBody = (data: IntakeFormData): string => {
  const dateString = data.completionDate 
    ? data.completionDate.toLocaleDateString('en-US', { dateStyle: 'long' }) 
    : 'Not Specified';

  let body = `PROJECT INTAKE REQUEST
------------------------
Requester: ${data.requesterName || '[Name]'}
Dept: ${data.department || '[Department]'}
Priority: ${data.priority || '[Priority]'}
Deadline: ${dateString}

PROJECT TITLE:
${data.projectTitle || '[Untitled Project]'}

REQUIREMENTS & DETAILS:
${data.details || '[No details provided]'}`;

  if (data.attachmentName) {
    body += `\n\nATTACHMENT REMINDER:
Please manually attach the file "${data.attachmentName}" to this email before sending.`;
  }

  return body;
};

export const triggerEmailDraft = (data: IntakeFormData, client: EmailClient = 'default') => {
  const recipient = data.recipientEmail || 'pmo@company.com';
  const subject = `New Project Request: ${data.projectTitle || 'Untitled'}`;
  const body = generateEmailBody(data);
  
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  
  let url = '';
  
  switch (client) {
    case 'gmail':
      url = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodedSubject}&body=${encodedBody}`;
      break;
    case 'outlook':
      url = `https://outlook.office.com/mail/deeplink/compose?to=${recipient}&subject=${encodedSubject}&body=${encodedBody}`;
      break;
    case 'default':
    default:
      // mailto: requires %0D%0A for standard line breaks in some clients
      const mailtoBody = encodedBody.replace(/%0A/g, '%0D%0A');
      url = `mailto:${recipient}?subject=${encodedSubject}&body=${mailtoBody}`;
      break;
  }

  if (client === 'default') {
    window.location.href = url;
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};
