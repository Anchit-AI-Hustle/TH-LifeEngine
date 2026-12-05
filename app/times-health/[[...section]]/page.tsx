import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

const base = "/times-health";
const products = [
  { slug: "parwah", title: "Parwah", tag: "Family care", description: "Organise healthcare responsibilities, documents and everyday family care.", href: "https://parwah-hq.anchit-tandon.com/", action: "Open Parwah" },
  { slug: "loosenup", title: "LoosenUp", tag: "Mental well-being", description: "Short calming breaks and emotional wellness routines.", href: "https://loosenup.anchit-tandon.com/", action: "Open LoosenUp" },
  { slug: "yoga", title: "Yoga", tag: "Mind & body", description: "Discover the existing official Times Health+ yoga offering.", href: "https://timeshealthplus.com/TH/plans", action: "Visit official yoga website" },
  { slug: "run", title: "Run", tag: "Running", description: "Proposed year-round training, event discovery and recovery. Event integrations are not connected.", href: "", action: "" },
  { slug: "play", title: "Play", tag: "Sports", description: "Proposed venue discovery and sports participation. No live booking inventory is connected.", href: "", action: "" },
  { slug: "nutrition", title: "Nutrition", tag: "Food & habits", description: "Proposed household meal planning and grocery coordination. Integrated planner not yet available.", href: "", action: "" },
  { slug: "lifeengine", title: "LifeEngine", tag: "Personal wellness", description: "Existing wellness planner and habit tracker. Separate account and storage; healthcare release review pending.", href: "", action: "" }
];
const shell: CSSProperties = { maxWidth: 1050, margin: "0 auto", padding: "clamp(16px, 4vw, 48px)", fontFamily: "system-ui, sans-serif", color: "#182d2a" };
const card: CSSProperties = { border: "1px solid #dce7e4", borderRadius: 18, padding: 24, background: "#fff", minWidth: 0 };
const button: CSSProperties = { display: "inline-flex", minHeight: 44, alignItems: "center", borderRadius: 10, padding: "10px 15px", background: "#204a44", color: "#fff", textDecoration: "none", fontWeight: 650 };
export default async function TimesHealth({ params }: { params: Promise<{ section?: string[] }> }) {
  const segments = (await params).section ?? [];
  if (segments.length > 1) notFound();
  const section = segments[0] ?? "home";
  const product = products.find(p => p.slug === section);
  if (!product && !["home", "mobile", "download", "ios", "android", "membership"].includes(section)) notFound();
  const isDownload = ["download","ios","android"].includes(section);
  return <main style={shell}>
    <header style={{display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:16, paddingBottom:20, borderBottom:"1px solid #dce7e4"}}>
      <Link href={base} style={{fontWeight:800, fontSize:23, color:"#204a44", textDecoration:"none"}}>Times Health+</Link>
      <nav aria-label="Main navigation" style={{display:"flex", gap:16, flexWrap:"wrap", alignItems:"center"}}><Link href={base}>Home</Link><Link href={base+"/mobile"}>Mobile web</Link><Link href={base+"/membership"}>Membership</Link><Link href={base+"/download"}>Get the app</Link></nav>
    </header>
    <p style={{fontSize:13, margin:"18px 0", color:"#52645e"}}>Independent portfolio concept • Not an official Times Internet service • No healthcare data collected here</p>
    {product ? <section style={card}><p>{product.tag}</p><h1 style={{fontSize:"clamp(30px,5vw,48px)"}}>{product.title}</h1><p>{product.description}</p>{product.href ? <p><a style={button} href={product.href}>{product.action}</a></p> : <p>Integrated functionality is not released on this site.</p>}<Link href={base}>Explore all verticals</Link></section> :
    isDownload ? <section style={card}><h1>Get Times Health+</h1><p>Native iOS and Android builds are not yet available. Use the responsive web experience now; it is not a native app or a verified installable PWA.</p><div style={{display:"flex", gap:12, flexWrap:"wrap"}}><Link style={button} href={base+"/mobile"}>Open mobile web</Link><Link href={base+"/ios"}>iOS status</Link><Link href={base+"/android"}>Android status</Link></div><h2>{section==="ios"?"iOS":section==="android"?"Android":"Native download availability"}</h2><p>{section==="ios"?"A signed build and approved distribution channel are required.":section==="android"?"A tested, signed APK or Play Store release is required.":"Neither platform has a verified Times Health+ binary to download."}</p><Link href={base}>Return to website</Link></section> :
    section==="membership" ? <section style={card}><h1>Membership concept</h1><p>Proposed freemium architecture. No pricing, payment or entitlements are active on this concept website.</p>{["Free","Prime Individual","Prime Family","Corporate"].map(name=><div key={name} style={{borderTop:"1px solid #dce7e4",padding:"12px 0"}}><h2>{name}</h2></div>)}<Link href={base}>Explore free experiences</Link></section> :
    <><section style={{...card, background:"#e7f0ea", marginBottom:24,padding:"clamp(24px,5vw,54px)"}}><p style={{fontWeight:650}}>YOUR HEALTH. YOUR FAMILY’S HEALTH.</p><h1 style={{fontSize:"clamp(36px,7vw,68px)",lineHeight:1.08,letterSpacing:"-.04em",margin:"12px 0"}}>One destination for everyday wellness.</h1><p>Explore existing care and well-being products, and the proposed unified health ecosystem.</p><div style={{display:"flex",gap:12,flexWrap:"wrap"}}><Link style={button} href={base+"/parwah"}>Explore family care</Link><Link style={button} href={base+"/loosenup"}>Take a calm break</Link></div></section>
    <h2>Explore the ecosystem</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 250px),1fr))",gap:14}}>{products.map(p=><article key={p.slug} style={card}><p style={{fontSize:13,color:"#52645e"}}>{p.tag}</p><h2 style={{margin:"6px 0"}}>{p.title}</h2><p>{p.description}</p><Link href={base+"/"+p.slug}>{p.href?"Explore product":"View status"} →</Link></article>)}</div></>}
    <footer style={{borderTop:"1px solid #dce7e4",padding:"24px 0",marginTop:32,display:"flex",gap:16,flexWrap:"wrap"}}><Link href={base}>Website</Link><Link href={base+"/mobile"}>Mobile web</Link><Link href={base+"/download"}>Downloads</Link><Link href={base+"/membership"}>Membership</Link></footer>
  </main>;
}
