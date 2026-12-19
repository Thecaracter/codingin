// IndexNow: memberi tahu Bing/Yandex/Naver/Seznam/Yep saat URL berubah.
// Google TIDAK ikut IndexNow. Kunci ini bukan rahasia: file kuncinya memang
// publik di root situs untuk membuktikan kepemilikan domain.
export const INDEXNOW_KEY = "251ec43cf7d6b96c6a68d081559abe6c";
export const INDEXNOW_HOST = "codingin-ten.vercel.app";
export const INDEXNOW_URLS = [
  `https://${INDEXNOW_HOST}/`,
  `https://${INDEXNOW_HOST}/layanan/website-klinik`,
  `https://${INDEXNOW_HOST}/layanan/asisten-ai-whatsapp`,
  `https://${INDEXNOW_HOST}/layanan/booking-online-klinik`,
  `https://${INDEXNOW_HOST}/layanan/website-perusahaan`,
];
