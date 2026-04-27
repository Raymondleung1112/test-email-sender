export interface IntakeFormData {
  requesterName: string;
  department: string;
  projectTitle: string;
  priority: string;
  completionDate?: Date;
  details: string;
}

export const generateEmailBody = (data: IntakeFormData): string => {
  const dateString = data.completionDate 
    ? data.completionDate.toLocaleDateString('en-US', { dateStyle: 'long' }) 
    : 'Not Specified';

  return `PROJECT INTAKE REQUEST
------------------------
Requester: ${data.requesterName || '[Name]'}
Dept: ${data.department || '[Department]'}
Priority: ${data.priority || '[Priority]'}
Deadline: ${dateString}

PROJECT TITLE:
${data.projectTitle || '[Untitled Project]'}

REQUIREMENTS & DETAILS:
${data.details || '[No details provided]'}`;
};

export const triggerMailto = (data: IntakeFormData) => {
  const recipient = 'pmo@company.com';
  const subject = `New Project Request: ${data.projectTitle || 'Untitled'}`;
  const body = generateEmailBody(data);
  
  // Replace standard newline with mailto-friendly %0D%0A
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body).replace(/%0A/g, '%0D%0A');
  
  const mailtoLink = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
  
  window.location.href = mailtoLink;
};
