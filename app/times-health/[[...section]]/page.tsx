import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, HeartPulse, Activity, Footprints, Dumbbell, Apple, CalendarDays, Home, Compass, Download, Users, Stethoscope, TestTube, ClipboardCheck, Pill, ShieldCheck, ArrowRight, ArrowLeft, Smartphone } from "lucide-react";
import styles from "./health.module.css";
import ConsumerTools from "./ConsumerTools";
import InstallPanel from "./InstallPanel";
import ServiceFinder from "./ServiceFinder";
import ActivityTools from "./ActivityTools";
import type {Metadata} from "next";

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
    "tag": "Live yoga classes",
    "description": "Find a class that fits your day. Explore expert-led online sessions and programmes.",
    "href": "https://timeshealthplus.com/TH/plans",
    "action": "See classes & plans",
    "features": [
      "Daily online classes",
      "Instructor-led programmes",
      "Mobility and flexibility"
    ]
  },
  {
    "slug": "run",
    "title": "Marathons & Running",
    "tag": "Running & events",
    "description": "Find your next Times Internet Half Marathon, choose a distance and prepare for race day.",
    "href": "https://timeshealthplus.com/times-events/marathon",
    "action": "Browse events",
    "features": [
      "Delhi edition: 28 March 2027",
      "Official event details and registration"
    ]
  },
  {
    "slug": "diagnostics",
    "title": "Blood tests & diagnostics",
    "tag": "Tests & lab services",
    "description": "Find a laboratory for tests requested by your clinician, including home collection where available.",
    "href": "https://www.1mg.com/labs",
    "action": "Find lab services",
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
    "tag": "Preventive care",
    "description": "Explore checkup options and prepare for your next healthcare visit.",
    "href": "https://www.apolloclinic.com/health-checkup-packages",
    "action": "Explore checkups",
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
    "tag": "Find a doctor",
    "description": "Find a qualified doctor and prepare for your consultation.",
    "href": "https://www.apollohospitals.com/book-doctor-appointment/india",
    "action": "Find doctors",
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
    "tag": "Family care",
    "description": "Coordinate everyday care for your loved ones with Parwah.",
    "href": "https://parwah-hq.anchit-tandon.com/",
    "action": "Open family care",
    "features": [
      "Coordinate appointments",
      "Organise records with permission",
      "Plan family care"
    ]
  },
  {
    "slug": "nutrition",
    "title": "Nutrition & diet plans",
    "tag": "Food & nutrition",
    "description": "Explore personalised diet programmes and prepare for a consultation.",
    "href": "https://timeshealthplus.com/TH/diet-plans",
    "action": "Explore diet plans",
    "features": [
      "Professional diet plans"
    ]
  },
  {
    "slug": "recovery",
    "title": "Physiotherapy & recovery",
    "tag": "Movement & recovery",
    "description": "Find professional support for movement, rehabilitation and recovery.",
    "href": "https://www.apollohospitals.com/book-doctor-appointment/india",
    "action": "Find specialist care",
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
    "tag": "Mental wellbeing",
    "description": "Take a calming break with LoosenUp.",
    "href": "https://loosenup.anchit-tandon.com/",
    "action": "Open calming exercises",
    "features": [
      "Calming exercises",
      "Everyday stress and sleep routines"
    ]
  },
  {
    "slug": "play",
    "title": "Sports & fitness",
    "tag": "Sports & movement",
    "description": "Plan a game with friends, from choosing a sport to confirming a venue.",
    "href": "",
    "action": "",
    "features": [
      "Choose a sport",
      "Coordinate with friends",
      "Prepare for a session"
    ]
  },
  {
    "slug": "pharmacy",
    "title": "Medicines & home care",
    "tag": "Medicines & care",
    "description": "Find pharmacy services and prepare a prescription refill.",
    "href": "https://www.apollo247.com/",
    "action": "Find pharmacy services",
    "features": [
      "Prescription refills",
      "Medicine delivery where available"
    ]
  },
  {
    "slug": "coverage",
    "title": "Coverage & benefits",
    "tag": "Health benefits",
    "description": "Check existing health offers and prepare questions about eligibility.",
    "href": "https://www.timesprime.com/categories/health",
    "action": "Explore health offers",
    "features": [
      "Explore existing offers",
      "Check eligibility with the provider"
    ]
  },
  {
    "slug": "lifeengine",
    "title": "LifeEngine",
    "tag": "Your wellness routine",
    "description": "Build a simple weekly routine with yoga, movement, rest and family time.",
    "href": "",
    "action": "",
    "features": [
      "Plan a personal routine",
      "Make time for movement and rest",
      "Set a personal calendar reminder"
    ]
  }
];
const icons = {yoga:Activity,run:Footprints,diagnostics:TestTube,checkups:ClipboardCheck,consultations:Stethoscope,parwah:HeartPulse,nutrition:Apple,recovery:Activity,loosenup:Heart,play:Dumbbell,pharmacy:Pill,coverage:ShieldCheck,lifeengine:CalendarDays};
const nav = [{label:"Home",path:base,icon:Home},{label:"Yoga",path:base+"/yoga",icon:Activity},{label:"Run",path:base+"/run",icon:Footprints},{label:"Explore",path:base+"#explore",icon:Compass},{label:"Get app",path:get,icon:Download}];
const plans = [{name:"Free",detail:"Essential wellness tools and basic family care."},{name:"Prime Individual",detail:"Personal wellness programmes."},{name:"Prime Family",detail:"Family wellness programmes."},{name:"Corporate",detail:"Workplace wellness programmes."}];
export async function generateMetadata({params}:{params:Promise<{section?:string[]}>}):Promise<Metadata>{
 const section=(await params).section?.[0]??"home";const product=products.find(p=>p.slug===section);const downloading=["get","install","download","ios","android"].includes(section);
 return {title:downloading?"Download Times Health+ | Android & iPhone":product?product.title+" | Times Health+":"Times Health+ | Yoga, Running & Everyday Wellness",description:downloading?"Install the Times Health+ preview on your phone.":product?.description??"Explore yoga, marathon events and everyday wellness in one place.",robots:{index:false,follow:false}};
}
export default async function TimesHealth({params}:{params:Promise<{section?:string[]}>}){
 const segments=(await params).section??[];
 if(segments.length>1)notFound();
 const section=segments[0]??"home";
 const product=products.find(p=>p.slug===section);
 if(!product&&!["home","mobile","get","install","download","ios","android","membership"].includes(section))notFound();
 const download=["get","install","download","ios","android"].includes(section);
 const rawTestflight=process.env.TIMES_HEALTH_IOS_TESTFLIGHT_URL?.trim()??"";
 const testflight=/^https:\/\/testflight\.apple\.com\/join\/[a-zA-Z0-9]+$/.test(rawTestflight)?rawTestflight:"";
 const [apk,ipa]=download?await Promise.all([published("times-health-preview.apk"),published("times-health-unsigned.ipa")]):[false,false];
 const current=(path:string)=>path===base&&["home","mobile"].includes(section)||path===base+"/membership"&&section==="membership"||path===get&&download||path===base+"/"+section||path.includes("#explore")&&!!product&&!(["yoga","run"].includes(section))?"page" as const:undefined;
 const renderNav=()=>nav.map(({label,path,icon:Icon})=><Link key={path} href={path} aria-current={current(path)}><Icon aria-hidden="true"/><span>{label}</span></Link>);
 return <div className={styles.shell}>
 <a className={styles.skip} href="#main-content">Skip to content</a>
 <header className={styles.header}>
 <Link href={base} className={styles.wordmark}><span className={styles.wordmarkText}>TimesHealth<span aria-hidden="true">+</span></span></Link>
 <nav className={styles.nav} aria-label="Primary navigation">{nav.map(({label,path})=><Link key={path} href={path} aria-current={current(path)}>{label}</Link>)}</nav>
 </header>
 <p className={styles.notice}>Independent product preview · Not an official Times Internet service</p>
 <main id="main-content" tabIndex={-1}>
 {product?<><section className={styles.detail}><Link className={styles.back} href={base+"#explore"}><ArrowLeft size={16} aria-hidden="true"/> Explore services</Link><p className={styles.eyebrow}>{product.tag}</p><h1>{product.title}</h1><p>{product.description}</p><div className={styles.featureList}>{product.features.map(feature=><div key={feature}><span aria-hidden="true">✓</span>{feature}</div>)}</div>{product.slug==="run"&&<div className={styles.actions}><a className={styles.primary} href="https://timeshealthplus.com/times-events/marathon/delhi/2027?acqSource=TIML&acqSubSource=TIML_831_550561">Delhi Half Marathon 2027 · Official event page<ArrowRight size={16}/></a></div>}{["diagnostics","checkups","consultations","recovery","pharmacy","coverage"].includes(product.slug)&&<p className={styles.disclosure}>You will continue to a separate provider to check prices, availability and book. No booking is made here. Discuss appropriate care with a qualified clinician.</p>}{product.href?<div className={styles.actions}><a className={styles.primary} href={product.href}>{product.action}<ArrowRight size={18} aria-hidden="true"/></a></div>:<p>Use the free planning tool below.</p>}</section><ActivityTools key={product.slug+"-activity"} slug={product.slug}/><ConsumerTools key={product.slug} slug={product.slug}/></>:
 download?<InstallPanel apk={apk} ipa={ipa} testflight={testflight} section={section}/>:
 section==="membership"?<><section className={styles.detail}><p className={styles.eyebrow}>Membership</p><h1>Care that grows with you.</h1><p>Browse available services for free. Paid classes and programmes are purchased on the official provider website; unified memberships are not available here yet.</p><Link className={styles.primary} href={base+"#explore"}>Explore available experiences</Link></section><div className={styles.grid}>{plans.map(x=><article className={styles.card} key={x.name}><span className={styles.symbol}><Users aria-hidden="true"/></span><h2>{x.name}</h2><p>{x.detail}</p><span className={styles.tag}>Not available yet</span></article>)}</div></>:
 <><section className={styles.hero}><div><p className={styles.eyebrow}>Your daily health & wellness companion</p><h1>A healthier day starts here.</h1><p>Join a yoga class, find your next marathon, or take care of your family’s everyday health.</p><div className={styles.actions}><Link className={styles.primary} href={base+"/yoga"}>Explore Yoga classes<ArrowRight size={17} aria-hidden="true"/></Link><Link className={styles.secondary} href={base+"/run"}>Explore marathons<ArrowRight size={17} aria-hidden="true"/></Link></div></div><div className={styles.heroVisual}><Link className={styles.visualRow} href={base+"/yoga"}><span className={styles.symbol}><Activity/></span><span><strong>Make yoga a daily habit</strong><small>Official classes and programmes</small></span><ArrowRight size={16}/></Link><Link className={styles.visualRow} href={base+"/run"}><span className={styles.symbol}><Footprints/></span><span><strong>Delhi Half Marathon 2027</strong><small>28 March 2027 · Official event</small></span><ArrowRight size={16}/></Link></div></section>
 <section className={styles.coreSection}><div className={styles.sectionHeader}><h2>Yoga & running</h2><p>Find your next class or running event.</p></div><div className={styles.coreGrid}>{products.slice(0,2).map(p=>{const Icon=icons[p.slug as keyof typeof icons];return <article key={p.slug} className={styles.coreCard}><span className={styles.symbol}><Icon aria-hidden="true"/></span><p className={styles.eyebrow}>{p.tag}</p><h2>{p.title}</h2><p>{p.description}</p><div className={styles.actions}><Link className={styles.primary} href={base+"/"+p.slug}>Explore {p.slug==="yoga"?"Yoga":"Run"}<ArrowRight size={16}/></Link><a className={styles.secondary} href={p.href}>{p.slug==="yoga"?"Official plans":"Official events"}</a></div></article>})}</div></section>
 <ServiceFinder services={products.map(({slug,title,description,tag})=>({slug,title,description,tag}))}/>
 <section id="explore">{[{title:"Preventive health & care",sub:"Find tests, checkups and professional care when needed.",slugs:["diagnostics","checkups","consultations","parwah","pharmacy","coverage"]},{title:"Build a healthier lifestyle",sub:"Complement your yoga and running routines.",slugs:["nutrition","recovery","loosenup","play","lifeengine"]}].map(group=><div key={group.title} className={styles.group}><div className={styles.sectionHeader}><h2>{group.title}</h2><p>{group.sub}</p></div><div className={styles.grid}>{group.slugs.map(slug=>{const p=products.find(item=>item.slug===slug)!;const Icon=icons[p.slug as keyof typeof icons];return <article className={styles.card} key={p.slug}><span className={styles.symbol}><Icon aria-hidden="true"/></span><span className={styles.tag}>{p.tag}</span><h3>{p.title}</h3><p>{p.description}</p><Link className={styles.cardLink} href={base+"/"+p.slug}>{p.href?"Explore service":"Start planning"}<ArrowRight size={16} aria-hidden="true"/></Link></article>})}</div></div>)}</section></>}
 </main>
 <footer className={styles.footer}><Link href={base}>Website</Link><Link href={base+"/mobile"}>Mobile web</Link><Link href={get}>Downloads</Link><Link href={base+"/membership"}>Membership</Link></footer>
 <nav className={styles.mobileNav} aria-label="Mobile navigation">{renderNav()}</nav>
 </div>;
}
