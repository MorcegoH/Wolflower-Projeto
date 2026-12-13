import { contact } from '@/content/contact';
import { isPlaceholder } from './placeholder';

function buildWhatsAppHref(phone: string, message: string): string {
  const digits = isPlaceholder(phone) ? '' : phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_HREF = buildWhatsAppHref(contact.whatsappNumber, contact.whatsappMessage);
