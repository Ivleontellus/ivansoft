import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { OgTemplate, ogSize } from "./og-template";

export const dynamic = "force-static";

export const alt = `${siteConfig.name} – ${siteConfig.slogan}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<OgTemplate title="Programvare født av nysgjerrighet." subtitle={siteConfig.subtitle} />, size);
}
