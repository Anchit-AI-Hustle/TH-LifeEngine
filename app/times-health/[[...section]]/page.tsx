import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, HeartPulse, Activity, Footprints, Dumbbell, Apple, CalendarDays, Home, Compass, Download, Users, Stethoscope, TestTube, ClipboardCheck, Pill, ShieldCheck, ArrowRight, ArrowLeft, Smartphone } from "lucide-react";
import styles from "./health.module.css";

const base = "/times-health";
const get = "/get";
const release = "https://github.com/Anchit-AI-Hustle/TH-LifeEngine/releases/download/times-health-preview";
async function published(file: string) {
  try { const r = await fetch(`${release}/${file}`, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(3500) }); return r.ok && !r.headers.get("content-type")?.includes("text/html"); } catch { return false; }
}
export const dynamic = "force-dynamic";
const products = [
  {
    "slug": "yoga",
    "title": "Yoga",
    "tag": "Core offering",
    "description": "Daily expert-led online yoga classes, mobility programmes and wellness bootcamps.",
    "href": "https://timeshealthplus.com/TH/plans",
    "action": "Explore official Yoga plans",
    "features": [
      "Daily online classes",
      "Instructor-led programmes",
      "Mobility and flexibility",
      "Corporate and family wellness"
    ]
  },
  {
    "slug": "run",
    "title": "Marathons & Running",
    "tag": "Core offering",
    "description": "Times Internet Half Marathon series, event registration and year-round running journeys.",
    "href": "https://timeshealthplus.com/times-events/marathon",
    "action": "Explore official marathon events",
    "features": [
      "Upcoming Delhi edition: 28 March 2027",
      "Race categories and registration",
      "Training and running communities (planned)",
      "Event-day support and recovery (planned)"
    ]
  },
  {
    "slug": "diagnostics",
    "title": "Blood tests & diagnostics",
    "tag": "Preventive healthcare",
    "description": "Discover lab tests, home sample collection and clinician-directed diagnostics.",
    "href": "https://www.1mg.com/labs",
    "action": "Explore external lab services",
    "features": [
      "Blood tests: CBC, HbA1c, lipid and thyroid profiles",
      "Urine tests and other laboratory investigations",
      "Home sample collection and centre visits",
      "Report delivery and clinician follow-up"
    ]
  },
  {
    "slug": "checkups",
    "title": "Health checkups",
    "tag": "Preventive healthcare",
    "description": "Find appropriate preventive-care and clinician-led checkup options.",
    "href": "https://www.apolloclinic.com/health-checkup-packages",
    "action": "Explore external checkup services",
    "features": [
      "General preventive visits",
      "Age-appropriate checkups for adults and seniors",
      "Dental and eye care",
      "Clinician-guided screening; avoid indiscriminate testing"
    ]
  },
  {
    "slug": "consultations",
    "title": "Doctor consultations",
    "tag": "Healthcare access",
    "description": "Discover qualified doctors for online or in-person consultations.",
    "href": "https://www.apollohospitals.com/book-doctor-appointment/india",
    "action": "Explore external doctor appointments",
    "features": [
      "General physicians and specialists",
      "Paediatric and elderly care",
      "Women's health",
      "Follow-ups and second opinions"
    ]
  },
  {
    "slug": "parwah",
    "title": "Parwah",
    "tag": "Family healthcare",
    "description": "Organise healthcare responsibilities, documents and everyday family care.",
    "href": "https://parwah-hq.anchit-tandon.com/",
    "action": "Open Parwah",
    "features": [
      "Family health plans",
      "Medication and appointment coordination",
      "Health records and expenses",
      "Emergency information and remote caregiving"
    ]
  },
  {
    "slug": "nutrition",
    "title": "Nutrition & diet plans",
    "tag": "Existing related offering",
    "description": "Discover official Times Health+ diet plans and proposed family meal planning.",
    "href": "https://timeshealthplus.com/TH/diet-plans",
    "action": "Explore official diet plans",
    "features": [
      "Professional diet plans",
      "Individual and family meals (planned)",
      "Sports nutrition (planned)",
      "Grocery planning (planned)"
    ]
  },
  {
    "slug": "recovery",
    "title": "Physiotherapy & recovery",
    "tag": "Active lifestyle",
    "description": "Discover professional care for movement, injury rehabilitation and recovery.",
    "href": "https://www.apollohospitals.com/book-doctor-appointment/india",
    "action": "Explore external specialist appointments",
    "features": [
      "Sports injury assessment",
      "Physiotherapy and mobility",
      "Clinician-directed rehabilitation",
      "Post-race recovery"
    ]
  },
  {
    "slug": "loosenup",
    "title": "LoosenUp",
    "tag": "Mental well-being",
    "description": "Short calming breaks and emotional wellness routines.",
    "href": "https://loosenup.anchit-tandon.com/",
    "action": "Open LoosenUp",
    "features": [
      "Immediate calm breaks",
      "Sleep and stress routines",
      "Caregiver support (planned)",
      "Family emotional wellness (planned)"
    ]
  },
  {
    "slug": "play",
    "title": "Sports & fitness",
    "tag": "Active lifestyle",
    "description": "Proposed sports venue discovery, playing groups and regular physical activity.",
    "href": "",
    "action": "",
    "features": [
      "Badminton, pickleball and tennis",
      "Football, cricket and swimming",
      "Venue booking and playing partners (planned)",
      "Corporate sports (planned)"
    ]
  },
  {
    "slug": "pharmacy",
    "title": "Medicines & home care",
    "tag": "Healthcare access",
    "description": "Discover external pharmacy services and plan prescribed medication management.",
    "href": "https://www.apollo247.com/",
    "action": "Explore external healthcare services",
    "features": [
      "Prescription refills",
      "Medicine delivery",
      "Home-care discovery",
      "Medication tracking through Parwah"
    ]
  },
  {
    "slug": "coverage",
    "title": "Coverage & benefits",
    "tag": "Healthcare affordability",
    "description": "Explore existing Times Prime health offers; organise coverage separately in Parwah.",
    "href": "https://www.timesprime.com/categories/health",
    "action": "Explore Times Prime health offers",
    "features": [
      "Existing health offers",
      "Insurance policy organisation (planned)",
      "Claims and expenses (planned)",
      "No insurance sale or broking"
    ]
  },
  {
    "slug": "lifeengine",
    "title": "LifeEngine",
    "tag": "Intelligence layer",
    "description": "Proposed shared wellness planning across yoga, running, family care and other routines.",
    "href": "",
    "action": "",
    "features": [
      "Personal daily routines",
      "Training and rest calendar",
      "Consent-controlled family plans",
      "Explainable recommendations"
    ]
  }
];
const icons = {yoga:Activity,run:Footprints,diagnostics:TestTube,checkups:ClipboardCheck,consultations:Stethoscope,parwah:HeartPulse,nutrition:Apple,recovery:Activity,loosenup:Heart,play:Dumbbell,pharmacy:Pill,coverage:ShieldCheck,lifeengine:CalendarDays};
const nav = [{label:"Home",path:base,icon:Home},{label:"Yoga",path:base+"/yoga",icon:Activity},{label:"Run",path:base+"/run",icon:Footprints},{label:"Explore",path:base+"#explore",icon:Compass},{label:"Get app",path:get,icon:Download}];
const plans = [{name:"Free",detail:"Essential wellness tools and basic family care."},{name:"Prime Individual",detail:"Proposed advanced personal routines and wellness planning."},{name:"Prime Family",detail:"Proposed shared care coordination and family programmes."},{name:"Corporate",detail:"Proposed organisation-sponsored wellness programmes."}];
export default async function TimesHealth({params}:{params:Promise<{section?:string[]}>}){
 const segments=(await params).section??[];
 if(segments.length>1)notFound();
 const section=segments[0]??"home";
 const product=products.find(p=>p.slug===section);
 if(!product&&!["home","mobile","get","download","ios","android","membership"].includes(section))notFound();
 const download=["get","download","ios","android"].includes(section);
 const [apk,ipa]=download?await Promise.all([published("times-health-preview.apk"),published("times-health-unsigned.ipa")]):[false,false];
 const current=(path:string)=>path===base&&["home","mobile"].includes(section)||path===base+"/membership"&&section==="membership"||path===get&&download||path===base+"/"+section||path.includes("#explore")&&!!product&&!(["yoga","run"].includes(section))?"page" as const:undefined;
 const renderNav=()=>nav.map(({label,path,icon:Icon})=><Link key={path} href={path} aria-current={current(path)}><Icon aria-hidden="true"/><span>{label}</span></Link>);
 return <div className={styles.shell}>
 <a className={styles.skip} href="#main-content">Skip to content</a>
 <header className={styles.header}>
 <Link href={base} className={styles.wordmark}><span aria-hidden="true" className={styles.mark}>+</span>Times Health+</Link>
 <nav className={styles.nav} aria-label="Primary navigation">{nav.map(({label,path})=><Link key={path} href={path} aria-current={current(path)}>{label}</Link>)}</nav>
 </header>
 <p className={styles.notice}>Independent portfolio concept · Not an official Times Internet service · No healthcare data collected here</p>
 <main id="main-content" tabIndex={-1}>
 {product?<section className={styles.detail}><Link className={styles.back} href={base+"#explore"}><ArrowLeft size={16} aria-hidden="true"/> All verticals</Link><p className={styles.eyebrow}>{product.tag}</p><h1>{product.title}</h1><p>{product.description}</p><div className={styles.featureList}>{product.features.map(feature=><div key={feature}><span aria-hidden="true">✓</span>{feature}</div>)}</div>{product.slug==="run"&&<div className={styles.actions}><a className={styles.primary} href="https://timeshealthplus.com/times-events/marathon/delhi/2027?acqSource=TIML&acqSubSource=TIML_831_550561">Delhi Half Marathon 2027 · Official event page<ArrowRight size={16}/></a></div>}{["diagnostics","checkups","consultations","recovery","pharmacy","coverage"].includes(product.slug)&&<p className={styles.disclosure}>External service discovery only. No Times Health+ partnership, price or booking is implied. Discuss appropriate tests or care with a qualified clinician.</p>}{product.href?<div className={styles.actions}><a className={styles.primary} href={product.href}>{product.action}<ArrowRight size={18} aria-hidden="true"/></a></div>:<p>Integrated functionality is not released on this site.</p>}</section>:
 download?<><section className={styles.detail}><p className={styles.eyebrow}>Choose your device</p><h1>Get Times Health+</h1><p>One app for Yoga, marathons, preventive healthcare, family care and the broader wellness ecosystem. Preview builds package the currently deployed website; they do not provide the unfinished healthcare backend or independent native features.</p><div className={styles.actions}><Link className={styles.primary} href={base+"/mobile"}>Open mobile web<ArrowRight size={18} aria-hidden="true"/></Link><Link className={styles.secondary} href={base}>Open website</Link></div></section><div className={styles.grid}><article className={styles.card}><span className={styles.symbol}><Smartphone aria-hidden="true"/></span><h2>Android</h2><span className={styles.tag}>{apk?"Preview APK available":"Build not published"}</span><p>Installable debug-signed preview, for testing only. Not a Play Store release. The app opens the live concept website.</p>{apk?<a className={styles.primary} href={release+"/times-health-preview.apk"}>Download Android preview APK<Download size={16}/></a>:<p>Download becomes available when the build pipeline publishes a verified APK.</p>}</article><article className={styles.card}><span className={styles.symbol}><Smartphone aria-hidden="true"/></span><h2>iPhone and iPad</h2><span className={styles.tag}>{ipa?"Unsigned build available":"Build not published"}</span><p>Unsigned IPA requires Apple development signing and a compatible installation method. It is not directly installable or a TestFlight release.</p>{ipa?<a className={styles.primary} href={release+"/times-health-unsigned.ipa"}>Download unsigned iOS IPA<Download size={16}/></a>:<p>Download becomes available when the iOS build pipeline publishes the unsigned IPA.</p>}<p>For now, open mobile web in Safari and use Share → Add to Home Screen for a web shortcut.</p></article></div></>:
 section==="membership"?<><section className={styles.detail}><p className={styles.eyebrow}>Freemium concept</p><h1>Care that grows with you.</h1><p>Proposed membership options. Prices, checkout and entitlements are not active on this concept site.</p><Link className={styles.primary} href={base+"#explore"}>Explore available experiences</Link></section><div className={styles.grid}>{plans.map(x=><article className={styles.card} key={x.name}><span className={styles.symbol}><Users aria-hidden="true"/></span><h2>{x.name}</h2><p>{x.detail}</p><span className={styles.tag}>Proposed membership</span></article>)}</div></>:
 <><section className={styles.hero}><div><p className={styles.eyebrow}>Move better. Run stronger. Live healthier.</p><h1>Start with yoga. Find your next finish line.</h1><p>Build a daily movement habit with Times Health+ Yoga and discover the Times Internet Half Marathon series. Explore more ways to care for yourself and your family.</p><div className={styles.actions}><Link className={styles.primary} href={base+"/yoga"}>Explore Yoga classes<ArrowRight size={17} aria-hidden="true"/></Link><Link className={styles.secondary} href={base+"/run"}>Explore marathons<ArrowRight size={17} aria-hidden="true"/></Link></div></div><div className={styles.heroVisual}><Link className={styles.visualRow} href={base+"/yoga"}><span className={styles.symbol}><Activity/></span><span><strong>Make yoga a daily habit</strong><small>Official classes and programmes</small></span><ArrowRight size={16}/></Link><Link className={styles.visualRow} href={base+"/run"}><span className={styles.symbol}><Footprints/></span><span><strong>Delhi Half Marathon 2027</strong><small>28 March 2027 · Official event</small></span><ArrowRight size={16}/></Link></div></section>
 <section className={styles.coreSection}><div className={styles.sectionHeader}><h2>Our flagship experiences</h2><p>Explore the existing Yoga and marathon businesses.</p></div><div className={styles.coreGrid}>{products.slice(0,2).map(p=>{const Icon=icons[p.slug as keyof typeof icons];return <article key={p.slug} className={styles.coreCard}><span className={styles.symbol}><Icon aria-hidden="true"/></span><p className={styles.eyebrow}>{p.tag}</p><h2>{p.title}</h2><p>{p.description}</p><div className={styles.actions}><Link className={styles.primary} href={base+"/"+p.slug}>Explore {p.slug==="yoga"?"Yoga":"Run"}<ArrowRight size={16}/></Link><a className={styles.secondary} href={p.href}>{p.slug==="yoga"?"Official plans":"Official events"}</a></div></article>})}</div></section>
 <section id="explore">{[{title:"Preventive health & care",sub:"Find tests, checkups and professional care when needed.",slugs:["diagnostics","checkups","consultations","parwah","pharmacy","coverage"]},{title:"Build a healthier lifestyle",sub:"Complement your yoga and running routines.",slugs:["nutrition","recovery","loosenup","play","lifeengine"]}].map(group=><div key={group.title} className={styles.group}><div className={styles.sectionHeader}><h2>{group.title}</h2><p>{group.sub}</p></div><div className={styles.grid}>{group.slugs.map(slug=>{const p=products.find(item=>item.slug===slug)!;const Icon=icons[p.slug as keyof typeof icons];return <article className={styles.card} key={p.slug}><span className={styles.symbol}><Icon aria-hidden="true"/></span><span className={styles.tag}>{p.tag}</span><h3>{p.title}</h3><p>{p.description}</p><Link className={styles.cardLink} href={base+"/"+p.slug}>{p.href?"Explore service":"View concept"}<ArrowRight size={16} aria-hidden="true"/></Link></article>})}</div></div>)}</section></>}
 </main>
 <footer className={styles.footer}><Link href={base}>Website</Link><Link href={base+"/mobile"}>Mobile web</Link><Link href={get}>Downloads</Link><Link href={base+"/membership"}>Membership</Link></footer>
 <nav className={styles.mobileNav} aria-label="Mobile navigation">{renderNav()}</nav>
 </div>;
}
