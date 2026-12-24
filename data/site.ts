export function siteUrl(): string | undefined {
 const raw=process.env.NEXT_PUBLIC_SITE_URL || "https://dhruvvansh.vercel.app";
 if(!raw) return undefined;
 try {
  const url=new URL(raw.includes("://") ? raw : "https://"+raw);
  if(!["https:","http:"].includes(url.protocol)) return undefined;
  return url.origin;
 } catch { return undefined; }
}

