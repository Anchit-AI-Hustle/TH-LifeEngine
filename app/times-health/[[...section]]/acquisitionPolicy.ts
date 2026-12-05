// Device-specific acquisition contract. Release evidence must be reviewed before enabling.
// The current APK is debug-signed, IPA unsigned and web clip is not a native application.
export type Platform="ios"|"android";
export type VerifiedRelease={platform:Platform;url:string;reviewedOn:string;publisher:string;official:true};
export const verifiedReleases:Readonly<Partial<Record<Platform,VerifiedRelease>>>={};
export type Environment={ua:string;touchPoints:number;coarse:boolean;mobileLayout:boolean;standalone:boolean;native:boolean;dismissed:boolean;active:boolean;section:string;hash:string;visible:boolean};
export function compatiblePlatform(e:Environment):Platform|null{
 if(!e.visible||e.native||e.standalone||e.dismissed||e.active||!e.mobileLayout||!e.coarse||e.touchPoints<1)return null;
 if(/^(get|install|download|ios|android|deck|case-study)$/.test(e.section)||/session-tools|health-mode|games|workout|training|meditation/.test(e.hash))return null;
 if(/TimesHealthNative|; wv\)|\bWebView\b|FBAN|FBAV|Instagram|LinkedInApp|Snapchat|TikTok|GSA|CriOS|FxiOS|EdgiOS|OPiOS/i.test(e.ua))return null;
 // Tablets and desktop-style iPad user agents are intentionally ineligible.
 if(/iPad|Macintosh|Tablet/i.test(e.ua))return null;
 if(/iPhone|iPod/i.test(e.ua)&&/Version\/[\d.]+.*Safari\//i.test(e.ua))return "ios";
 if(/Android/i.test(e.ua)&&/Mobile/i.test(e.ua)&&/Chrome\//i.test(e.ua)&&!/Version\/4\.0/i.test(e.ua))return "android";
 return null;
}
export function releaseFor(e:Environment,releases:Readonly<Partial<Record<Platform,VerifiedRelease>>>=verifiedReleases):VerifiedRelease|null{
 const p=compatiblePlatform(e);if(!p)return null;const r=releases[p];if(!r||r.platform!==p||r.official!==true||!r.publisher.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(r.reviewedOn))return null;
 try{const u=new URL(r.url);if(u.protocol!=="https:"||u.username||u.password||u.port)return null;
 if(p==="ios"&&u.hostname==="apps.apple.com"&&/\/id\d+\/?$/.test(u.pathname))return r;
 if(p==="android"&&u.hostname==="play.google.com"&&u.pathname==="/store/apps/details"&&/^[a-zA-Z][\w]*(\.[\w]+)+$/.test(u.searchParams.get("id")??""))return r;
 }catch{}
 return null;
}
export const acquisitionAvailable=Boolean(verifiedReleases.ios||verifiedReleases.android);
