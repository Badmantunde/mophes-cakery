export const WHATSAPP_NUMBER = "2348078681616";
export const WHATSAPP_DISPLAY = "+234 807 868 1616";
export const CONTACT_EMAIL = "Emekadorcas11@gmail.com";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(
  productName: string,
  selectedSize?: string,
  customNotes?: string
): string {
  const phoneNumber = WHATSAPP_NUMBER;
  let message = `Hi Mophe! I would like to order "${productName}" from Mophe's Cakery catalogue.`;
  if (selectedSize) {
    message += `\nSize/Portion: ${selectedSize}`;
  }
  if (customNotes) {
    message += `\nNotes: ${customNotes}`;
  }
  message += `\nPlease let me know availability and pickup/delivery details!`;

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
