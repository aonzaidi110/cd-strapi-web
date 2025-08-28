export interface StrapiContactFormConfig {
  id: number;
  documentId: string;
  formTitle: string;
  fullNameLabel: string;
  fullNamePlaceholder?: string;
  emailLabel: string;
  emailPlaceholder?: string;
  subjectLabel?: string;
  subjectPlaceholder?: string;
  messageLabel: string;
  messagePlaceholder?: string;
  submitButtonText: string;
  submittingText?: string;
  successTitle?: string;
  successBody?: string;
  successButtonText?: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ContactFormConfig {
  formTitle: string;
  fullNameLabel: string;
  fullNamePlaceholder?: string;
  emailLabel: string;
  emailPlaceholder?: string;
  subjectLabel?: string;
  subjectPlaceholder?: string;
  messageLabel: string;
  messagePlaceholder?: string;
  submitButtonText: string;
  submittingText?: string;
  successTitle?: string;
  successBody?: string;
  successButtonText?: string;
  errorMessage?: string;
}

export function transformStrapiContactFormConfig(data: StrapiContactFormConfig): ContactFormConfig {
  return {
    formTitle: data.formTitle || 'Send Us a Message',
    fullNameLabel: data.fullNameLabel || 'Full Name',
    fullNamePlaceholder: data.fullNamePlaceholder || 'Your Full Name',
    emailLabel: data.emailLabel || 'Email Address',
    emailPlaceholder: data.emailPlaceholder || 'your@email.com',
    subjectLabel: data.subjectLabel || 'Subject',
    subjectPlaceholder: data.subjectPlaceholder || 'Regarding your services...',
    messageLabel: data.messageLabel || 'Your Message',
    messagePlaceholder: data.messagePlaceholder || 'Type your message here...',
    submitButtonText: data.submitButtonText || 'Send Message',
    submittingText: data.submittingText || 'Sending Message...',
    successTitle: data.successTitle || 'Message Sent!',
    successBody: data.successBody || 'Thank you for contacting us. We will review your message and get back to you as soon as possible.',
    successButtonText: data.successButtonText || 'Return to Homepage',
    errorMessage: data.errorMessage || 'Failed to send message. Please try again later.',
  };
}
