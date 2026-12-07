// shortcut: sample contact details, swap for the real WhatsApp number/email/phone before go-live
export const WHATSAPP_NUMBER = '919755515851';
export const PHONE_DISPLAY = '+91 96309 35566';
export const EMAIL = 'info@bnmlux.com';
export const ADDRESS =
	'B&M Luxury Accommodation, Infront of Anupam Apartment, 130, near New Sabji Mandi, I.D.A Scheme No. 59, Amitesh Nagar, Krishi Mandi, Indore, Madhya Pradesh 452012';

// verified from the Google Business listing embedded on this page; refresh if it drifts
export const GOOGLE_RATING = 4.9;
export const GOOGLE_REVIEW_COUNT = "372+";
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=5357132250742888122';

export function whatsappLink(message: string) {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
