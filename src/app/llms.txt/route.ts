import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

// llms.txt: ringkasan markdown untuk crawler AI (usulan llmstxt.org).
// Jujur: Google Search mengabaikannya; sebagian alat AI lain membacanya.
// Murah dipertahankan, bukan penentu ranking. Isi dari data yang sama
// dengan website supaya tidak pernah beda klaim.
export async function GET() {
  const c = await getContent();
  const lines = [
    `# ${c.seo.organization.name}`,
    "",
    `> ${c.seo.description}`,
    "",
    "Studio perangkat lunak di Jakarta Barat, melayani Jabodetabek dan jarak jauh se-Indonesia. Fokus: klinik dan perusahaan jasa yang operasionalnya masih manual.",
    "",
    "## Layanan",
    ...c.services.map((s) => `- ${s.title}: ${s.desc} Harga: ${s.price}.`),
    "",
    "## Paket klinik",
    ...c.tiers.map(
      (t) =>
        `- ${t.name}: ${t.promoPrice ? `promo ${t.promoPrice} (normal ${t.price})` : t.price}. ${t.sub}. ${t.forWhom}`
    ),
    "",
    "Ketentuan: DP 50%, pelunasan setelah demo diterima. Langganan minimum 3 bulan, bulan ke-4 dan seterusnya bebas berhenti.",
    "",
    "## Halaman",
    "- [Beranda](https://codingin-ten.vercel.app/)",
    "- [Website klinik](https://codingin-ten.vercel.app/layanan/website-klinik)",
    "- [Asisten AI WhatsApp](https://codingin-ten.vercel.app/layanan/asisten-ai-whatsapp)",
    "- [Booking online klinik](https://codingin-ten.vercel.app/layanan/booking-online-klinik)",
    "- [Website perusahaan](https://codingin-ten.vercel.app/layanan/website-perusahaan)",
    "- [Demo live ADA Dental Studio](https://klinik-ads.vercel.app)",
    "",
    "## Kontak",
    `- WhatsApp: ${c.contact.whatsappDisplay} (https://wa.me/${c.contact.whatsappNumber})`,
    `- Email: ${c.contact.email}`,
    `- TikTok: ${c.contact.tiktok}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
