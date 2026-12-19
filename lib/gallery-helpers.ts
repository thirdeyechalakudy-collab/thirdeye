import { GalleryItem, SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORY_SERVICE_MAP: Record<
  GalleryItem["category"],
  { href: string; label: string }
> = {
  CCTV: { href: "/services/cctv-systems", label: "CCTV Systems" },
  "Automated Gates": { href: "/services/automated-gates", label: "Gate Automation" },
  "Home Automation": { href: "/services/home-automation", label: "Home Automation" },
  Solar: { href: "/services/solar-solutions", label: "Solar Solutions" },
  Premises: { href: "/contact", label: "Visit Chalakudy Office" },
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildFancyboxCaption(item: GalleryItem): string {
  const target = CATEGORY_SERVICE_MAP[item.category];
  const waUrl = getGeneralWhatsAppUrl(
    `Hi ${SITE_CONFIG.name}, I saw "${item.title}" (${item.location}) and would like a quote.`
  );

  return `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;width:100%;max-width:960px;margin:0 auto;font-family:var(--font-inter),sans-serif;">
      <div>
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#38BDF8;font-weight:600;">${escapeHtml(item.category)} • ${escapeHtml(item.location)}</div>
        <div style="font-size:15px;font-weight:600;color:#ffffff;margin-top:2px;">${escapeHtml(item.title)}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
        <a href="${target.href}" style="display:inline-flex;align-items:center;padding:7px 12px;border-radius:8px;background:#0CB8F6;color:#041B27;font-size:11px;font-weight:600;text-decoration:none;text-transform:uppercase;letter-spacing:0.08em;">${escapeHtml(target.label)} &rarr;</a>
        <a href="tel:${SITE_CONFIG.phoneRaw}" style="display:inline-flex;align-items:center;padding:7px 12px;border-radius:8px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:11px;font-weight:600;text-decoration:none;">Call</a>
        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;padding:7px 12px;border-radius:8px;background:#25D366;color:#ffffff;font-size:11px;font-weight:600;text-decoration:none;">WhatsApp</a>
      </div>
    </div>
  `.trim();
}
