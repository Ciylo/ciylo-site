import path from "node:path";
import ejs from "ejs";
import { site } from "@/data/site";

// Templates live in src/emails and are read from disk at request time.
// next.config.ts traces them into the /api/contact function (outputFileTracingIncludes).
const dir = path.join(process.cwd(), "src/emails");

/** Values every template's header and footer need. */
const shared = {
  siteUrl: site.url,
  legalName: site.legalName,
  address: `${site.address.street}, ${site.address.city}, ${site.address.country}`,
  usAddress: `${site.usAddress.street}, ${site.usAddress.city}, ${site.usAddress.region} ${site.usAddress.postalCode}, ${site.usAddress.country}`,
  phone: site.phone,
  whatsapp: site.whatsapp,
  whatsappHref: site.whatsappHref,
  replyTime: site.replyTime,
};

export async function renderEmail(template: "reply-project" | "reply-careers" | "team-notification", data: Record<string, unknown>) {
  return ejs.renderFile(path.join(dir, `${template}.ejs`), { ...shared, ...data });
}
