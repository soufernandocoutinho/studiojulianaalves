/*
 * Integração opcional com WhatsApp.
 * Antes de usar, configure o número comercial real no formato internacional,
 * somente dígitos (ex.: 5511999999999). Não publique número fictício.
 */
function createWhatsAppUrl(phone, message) {
  const normalizedPhone = String(phone).replace(/\D/g, "");
  if (!normalizedPhone) return "";
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message || "")}`;
}
