import { siteConfig } from "@/config/site";

/** Legger til undermappen (basePath) foran stier til filer i /public. */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || !path.startsWith("/")) return path;
  return `${siteConfig.basePath}${path}`;
}
