import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Gli indirizzi di prova si escludono da Google con il meta "noindex" nel layout.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl()}/sitemap.xml` };
}
