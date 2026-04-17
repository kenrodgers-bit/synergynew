import { APP_NAME, APP_TAGLINE, WHATSAPP_NUMBER } from "@/constants/app";

export function buildWhatsAppLink(message?: string) {
  const normalizedNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const defaultMessage = `Hello ${APP_NAME}, I would like to learn more about your recycling pickup services. ${APP_TAGLINE}.`;
  const text = encodeURIComponent(message ?? defaultMessage);

  return `https://wa.me/${normalizedNumber}?text=${text}`;
}
