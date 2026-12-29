/**
 * WhatsApp Notification Adapter Pattern
 * - Mode 1 (`cloud_api`): Secure server-side call to WhatsApp Business Cloud API
 *   when WHATSAPP_CLOUD_TOKEN and WHATSAPP_PHONE_NUMBER_ID are set in .env.
 * - Mode 2 (`click_to_chat` fallback): Builds a URL-encoded wa.me link automatically.
 */

export function buildOrderWhatsAppMessage(order) {
  const itemLines = order.items.map(
    (item) =>
      `- ${item.productName} (${item.brand}) | Size: ${item.size} | Qty: ${item.quantity} | ₹${item.unitPrice}`,
  );

  const lines = [
    'NEW CUSTOMER ORDER — OM ENTERPRISES',
    `Order ID: ${order.orderId}`,
    `Customer Name: ${order.customerName}`,
    `Mobile Number: ${order.mobileNumber}`,
    `Delivery Address: ${order.addressLine}, ${order.city}, ${order.state} - ${order.pinCode}`,
  ];

  if (order.notes && order.notes.trim().length > 0) {
    lines.push(`Delivery Notes: ${order.notes.trim()}`);
  }

  lines.push('', 'Products:', ...itemLines, '', `Total Amount: ₹${order.totalAmount}`, `Order Status: ${order.status}`);

  return lines.join('\n');
}

export async function dispatchWhatsAppNotification({ order, ownerWhatsAppNumber }) {
  const digits = String(ownerWhatsAppNumber || '').replace(/\D/g, '');
  const message = buildOrderWhatsAppMessage(order);
  const clickToChatUrl =
    digits.length >= 10
      ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
      : null;

  const cloudToken = (process.env.WHATSAPP_CLOUD_TOKEN || '').trim();
  const phoneNumberId = (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  const apiVersion = (process.env.WHATSAPP_API_VERSION || 'v21.0').trim();

  if (cloudToken && phoneNumberId && digits.length >= 10) {
    try {
      const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cloudToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: digits,
          type: 'text',
          text: { body: message },
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (response.ok) {
        return {
          mode: 'cloud_api',
          status: 'sent',
          clickToChatUrl,
          message,
          responseMeta: JSON.stringify(payload),
          error: null,
        };
      }

      return {
        mode: 'cloud_api',
        status: 'failed_fallback_ready',
        clickToChatUrl,
        message,
        responseMeta: JSON.stringify(payload),
        error: `Cloud API returned HTTP ${response.status}`,
      };
    } catch (err) {
      return {
        mode: 'cloud_api',
        status: 'failed_fallback_ready',
        clickToChatUrl,
        message,
        responseMeta: null,
        error: err instanceof Error ? err.message : 'Unknown WhatsApp Cloud API error',
      };
    }
  }

  return {
    mode: 'click_to_chat',
    status: clickToChatUrl ? 'ready' : 'unconfigured',
    clickToChatUrl,
    message,
    responseMeta: null,
    error: clickToChatUrl ? null : 'Owner WhatsApp number is not configured in Admin Settings.',
  };
}
