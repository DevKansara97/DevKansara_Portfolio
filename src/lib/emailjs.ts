import emailjs from '@emailjs/browser';

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * EmailJS configuration for the Contact form.
 * Supports optional overrides via VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.
 */
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_3e90dsn',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_bg6uxbp',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'a3yB34l3lDkazhc21',
  recipientEmail: 'devrk485@gmail.com',
  recipientName: 'Dev Kansara',
} as const;

/**
 * Sends a contact form submission to the configured EmailJS service and template.
 */
export async function sendContactEmail(payload: ContactEmailPayload) {
  const { serviceId, templateId, publicKey, recipientEmail, recipientName } = EMAILJS_CONFIG;

  if (!serviceId || !templateId || templateId.startsWith('YOUR_') || !publicKey || publicKey.startsWith('YOUR_')) {
    throw new Error('EmailJS is not fully configured yet. Please set templateId and publicKey in src/lib/emailjs.ts.');
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      to_email: recipientEmail,
      to_name: recipientName,
      from_name: payload.name,
      from_email: payload.email,
      reply_to: payload.email,
      subject: payload.subject,
      message: payload.message,
    },
    { publicKey },
  );
}
