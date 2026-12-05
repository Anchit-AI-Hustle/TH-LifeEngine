import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, HeartPulse, Activity, Footprints, Dumbbell, Apple, CalendarDays, Home, Compass, Download, Users, ArrowRight, ArrowLeft, Smartphone } from "lucide-react";
import styles from "./health.module.css";

const base = "/times-health";
const get = "/get";
const release = "https://github.com/Anchit-AI-Hustle/TH-LifeEngine/releases/download/times-health-preview";
async function published(file: string) {
  try { const r = await fetch(`${release}/${file}`, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(3500) }); return r.ok && !r.headers.get("content-type")?.includes("text/html"); } catch { return false; }
}
export const dynamic = "force-dynamic";
const products = [
  { slug: "parwah", title: "Parwah", tag: "Family care", description: "Organise healthcare responsibilities, documents and everyday family care.", href: "https://parwah-hq.anchit-tandon.com/", action: "Open Parwah" },
  { slug: "loosenup", title: "LoosenUp", tag: "Mental well-being", description: "Short calming breaks and emotional wellness routines.", href: "https://loosenup.anchit-tandon.com/", action: "Open LoosenUp" },
  { slug: "yoga", title: "Yoga", tag: "Mind & body", description: "Discover the existing official Times Health+ yoga offering.", href: "https://timeshealthplus.com/TH/plans", action: "Visit official yoga website" },
  { slug: "run", title: "Run", tag: "Running", description: "Proposed year-round training, event discovery and recovery. Event integrations are not connected.", href: "", action: "" },
  { slug: "play", title: "Play", tag: "Sports", description: "Proposed venue discovery and sports participation. No live booking inventory is connected.", href: "", action: "" },
  { slug: "nutrition", title: "Nutrition", tag: "Food & habits", description: "Proposed household meal planning and grocery coordination. Integrated planner not yet available.", href: "", action: "" },
  { slug: "lifeengine", title: "LifeEngine", tag: "Personal wellness", description: "Existing wellness planner and habit tracker. Separate account and storage; healthcare release review pending.", href: "", action: "" }
];

const icons = {parwah: HeartPulse, loosenup: Heart, yoga: Activity, run: Footprints, play: Dumbbell, nutrition: Apple, lifeengine: CalendarDays};
const nav = [{label:"Home",path:base,icon:Home},{label:"Explore",path:base+"#explore",icon:Compass},{label:"Membership",path:base+"/membership",icon:Users},{label:"Get the app",path:get,icon:Download}];
const plans = [{name:"Free",detail:"Essential wellness tools and basic family care."},{name:"Prime Individual",detail:"Proposed advanced personal routines and wellness planning."},{name:"Prime Family",detail:"Proposed shared care coordination and family programmes."},{name:"Corporate",detail:"Proposed organisation-sponsored wellness programmes."}];
export default async function TimesHealth({params}:{params:Promise<{section?:string[]}>}){
 const segments=(await params).section??[];
 if(segments.length>1)notFound();
 const section=segments[0]??"home";
 const product=products.find(p=>p.slug===section);
 if(!product&&!["home","mobile","get","download","ios","android","membership"].includes(section))notFound();
 const download=["get","download","ios","android"].includes(section);
 const [apk,ipa]=download?await Promise.all([published("times-health-preview.apk"),published("times-health-unsigned.ipa")]):[false,false];
 const current=(path:string)=>path===base&&["home","mobile"].includes(section)||path===base+"/membership"&&section==="membership"||path===get&&download||path.includes("#explore")&&!!product?"page" as const:undefined;
 const renderNav=()=>nav.map(({label,path,icon:Icon})=><Link key={path} href={path} aria-current={current(path)}><Icon aria-hidden="true"/><span>{label}</span></Link>);
 return <div className={styles.shell}>
 <a className={styles.skip} href="#main-content">Skip to content</a>
 <header className={styles.header}>
 <Link href={base} className={styles.wordmark}><span aria-hidden="true" className={styles.mark}>+</span>Times Health+</Link>
 <nav className={styles.nav} aria-label="Primary navigation">{nav.map(({label,path})=><Link key={path} href={path} aria-current={current(path)}>{label}</Link>)}</nav>
 </header>
 <p className={styles.notice}>Independent portfolio concept · Not an official Times Internet service · No healthcare data collected here</p>
 <main id="main-content" tabIndex={-1}>
 {product?<section className={styles.detail}><Link className={styles.back} href={base+"#explore"}><ArrowLeft size={16} aria-hidden="true"/> All verticals</Link><p className={styles.eyebrow}>{product.tag}</p><h1>{product.title}</h1><p>{product.description}</p>{product.href?<div className={styles.actions}><a className={styles.primary} href={product.href}>{product.action}<ArrowRight size={18} aria-hidden="true"/></a></div>:<p>Integrated functionality is not released on this site.</p>}</section>:
 download?<><section className={styles.detail}><p className={styles.eyebrow}>Choose your device</p><h1>Get Times Health+</h1><p>One app for the six wellness verticals and LifeEngine concept. Preview builds package the currently deployed website; they do not provide the unfinished healthcare backend or independent native features.</p><div className={styles.actions}><Link className={styles.primary} href={base+"/mobile"}>Open mobile web<ArrowRight size={18} aria-hidden="true"/></Link><Link className={styles.secondary} href={base}>Open website</Link></div></section><div className={styles.grid}><article className={styles.card}><span className={styles.symbol}><Smartphone aria-hidden="true"/></span><h2>Android</h2><span className={styles.tag}>{apk?"Preview APK available":"Build not published"}</span><p>Installable debug-signed preview, for testing only. Not a Play Store release. The app opens the live concept website.</p>{apk?<a className={styles.primary} href={release+"/times-health-preview.apk"}>Download Android preview APK<Download size={16}/></a>:<p>Download becomes available when the build pipeline publishes a verified APK.</p>}</article><article className={styles.card}><span className={styles.symbol}><Smartphone aria-hidden="true"/></span><h2>iPhone and iPad</h2><span className={styles.tag}>{ipa?"Unsigned build available":"Build not published"}</span><p>Unsigned IPA requires Apple development signing and a compatible installation method. It is not directly installable or a TestFlight release.</p>{ipa?<a className={styles.primary} href={release+"/times-health-unsigned.ipa"}>Download unsigned iOS IPA<Download size={16}/></a>:<p>Download becomes available when the iOS build pipeline publishes the unsigned IPA.</p>}<p>For now, open mobile web in Safari and use Share → Add to Home Screen for a web shortcut.</p></article></div></>:
 section==="membership"?<><section className={styles.detail}><p className={styles.eyebrow}>Freemium concept</p><h1>Care that grows with you.</h1><p>Proposed membership options. Prices, checkout and entitlements are not active on this concept site.</p><Link className={styles.primary} href={base+"#explore"}>Explore available experiences</Link></section><div className={styles.grid}>{plans.map(x=><article className={styles.card} key={x.name}><span className={styles.symbol}><Users aria-hidden="true"/></span><h2>{x.name}</h2><p>{x.detail}</p><span className={styles.tag}>Proposed membership</span></article>)}</div></>:
 <><section className={styles.hero}><div><p className={styles.eyebrow}>Your health. Your family’s health.</p><h1>One destination for everyday wellness.</h1><p>Care for yourself and the people you love. Explore family healthcare, mental wellness, movement and healthier habits.</p><div className={styles.actions}><Link className={styles.primary} href={base+"/parwah"}>Explore family care<ArrowRight size={17} aria-hidden="true"/></Link><Link className={styles.secondary} href={base+"/loosenup"}>Take a calm break</Link></div></div><div className={styles.heroVisual} aria-label="Explore care for yourself and family">{[{icon:HeartPulse,title:"Care for your family",sub:"Parwah",path:"parwah"},{icon:Heart,title:"Find a calmer moment",sub:"LoosenUp",path:"loosenup"},{icon:CalendarDays,title:"Build healthier routines",sub:"LifeEngine concept",path:"lifeengine"}].map(({icon:Icon,title,sub,path})=><Link className={styles.visualRow} key={path} href={base+"/"+path} style={{textDecoration:"none"}}><span className={styles.symbol}><Icon aria-hidden="true"/></span><span><strong>{title}</strong><small>{sub}</small></span><ArrowRight size={16} aria-hidden="true" style={{marginLeft:"auto",flexShrink:0}}/></Link>)}</div></section>
 <section id="explore"><div className={styles.sectionHeader}><h2>Explore the ecosystem</h2><p>Choose the experience that fits your needs.</p></div><div className={styles.grid}>{products.map(p=>{const Icon=icons[p.slug as keyof typeof icons];return <article className={styles.card} key={p.slug}><span className={styles.symbol}><Icon aria-hidden="true"/></span><span className={styles.tag}>{p.tag}</span><h3>{p.title}</h3><p>{p.description}</p><Link className={styles.cardLink} href={base+"/"+p.slug}>{p.href?"Explore product":"View concept"}<ArrowRight size={16} aria-hidden="true"/></Link></article>})}</div></section></>}
 </main>
 <footer className={styles.footer}><Link href={base}>Website</Link><Link href={base+"/mobile"}>Mobile web</Link><Link href={get}>Downloads</Link><Link href={base+"/membership"}>Membership</Link></footer>
 <nav className={styles.mobileNav} aria-label="Mobile navigation">{renderNav()}</nav>
 </div>;
}
