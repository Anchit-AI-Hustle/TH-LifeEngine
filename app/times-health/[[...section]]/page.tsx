import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, HeartPulse, Activity, Footprints, Dumbbell, Apple, CalendarDays, Home, Compass, Download, Users, Stethoscope, TestTube, ClipboardCheck, Pill, ShieldCheck, ArrowRight, ArrowLeft, Smartphone } from "lucide-react";
import styles from "./health.module.css";
import ServiceArtwork from "./ServiceArtwork";
import ConsumerTools from "./ConsumerTools";
import InstallPanel from "./InstallPanel";
import HomeExperience from "./HomeExperience";
import MotionExperience from "./MotionExperience";
import MediaImage from "./MediaImage";
import WellnessMotion from "./WellnessMotion";
import BoardReview from "./BoardReview";
import ExploreExperience from "./ExploreExperience";
import HealthModes from "./HealthModes";
import GameGallery from "./GameGallery";
import ActivityTools from "./ActivityTools";
import RaceExperience from "./RaceExperience";
import CommunityStories from "./CommunityStories";
import InstallCTA from "./InstallCTA";
import {raceEditions,raceDate,yogaPrograms,runPhoto,sourceVerifiedOn} from "./sourceCatalog";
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
      "Upcoming race editions",
      "Race registration"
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
    "description": "Manage everyday healthcare for yourself and your loved ones with a dedicated family care mode.",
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
    "description": "Find a short wellbeing break for yourself, your partner, family or caregiving role.",
    "href": "https://loosenup.anchit-tandon.com/",
    "action": "Open calming exercises",
    "features": [
      "Calming exercises",
      "18 gentle games",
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
const nav = [{label:"Home",path:base,icon:Home},{label:"Yoga",path:base+"/yoga",icon:Activity},{label:"Run",path:base+"/run",icon:Footprints},{label:"Explore",path:"/explore",icon:Compass}];
const plans = [{name:"Free",detail:"Essential wellness tools and basic family care."},{name:"Prime Individual",detail:"Personal wellness programmes."},{name:"Prime Family",detail:"Family wellness programmes."},{name:"Corporate",detail:"Workplace wellness programmes."}];
export async function generateMetadata({params}:{params:Promise<{section?:string[]}>}):Promise<Metadata>{
 const route=(await params).section??[];const section=route[0]??"home";const race=section==="run"?raceEditions.find(r=>r.slug===route[1]):undefined;const programme=section==="yoga"?yogaPrograms.find(p=>p.slug===route[1]):undefined;const product=products.find(p=>p.slug===section);const downloading=["get","install","download","ios","android"].includes(section);
 return {title:section==="case-study"?"Times Health+ | Product case study":section==="deck"?"Times Health+ | Executive presentation":race?race.city+" "+race.year+" Half Marathon | Times Health+":programme?programme.name+" | Times Health+":downloading?"Download Times Health+ | Android & iPhone":section==="explore"?"Explore all services | Times Health+":product?product.title+" | Times Health+":"Times Health+ | Yoga, Running & Everyday Wellness",description:downloading?"Install the Times Health+ preview on your phone.":product?.description??"Explore yoga, marathon events and everyday wellness in one place.",robots:{index:false,follow:false}};
}
export default async function TimesHealth({params}:{params:Promise<{section?:string[]}>}){
 const segments=(await params).section??[];
 const section=segments[0]??"home";
 if(segments.length===1&&(section==="case-study"||section==="deck"))return <BoardReview mode={section}/>;
 const race=section==="run"?raceEditions.find(r=>r.slug===segments[1]):undefined;
 const programme=section==="yoga"?yogaPrograms.find(p=>p.slug===segments[1]):undefined;
 if(segments.length>2||(segments.length===2&&!race&&!programme))notFound();
 const product=products.find(p=>p.slug===section);
 if(!product&&!["home","mobile","get","install","download","ios","android","membership","explore"].includes(section))notFound();
 const download=["get","install","download","ios","android"].includes(section);
 const rawTestflight=process.env.TIMES_HEALTH_IOS_TESTFLIGHT_URL?.trim()??"";
 const testflight=/^https:\/\/testflight\.apple\.com\/join\/[a-zA-Z0-9]+$/.test(rawTestflight)?rawTestflight:"";
 const [apk,ipa]=download?await Promise.all([published("times-health-preview.apk"),published("times-health-unsigned.ipa")]):[false,false];
 const current=(path:string)=>path===base&&["home","mobile"].includes(section)||path===base+"/membership"&&section==="membership"||path===get&&download||path===base+"/"+section||path==="/explore"&&(section==="explore"||!!product&&!(["yoga","run"].includes(section)))?"page" as const:undefined;
 const renderNav=()=>nav.map(({label,path,icon:Icon})=><Link key={path} href={path} aria-current={current(path)}><Icon aria-hidden="true"/><span>{label}</span></Link>);
 return <div className={styles.shell}>
 <a className={styles.skip} href="#main-content">Skip to content</a>
 <header className={styles.header}>
 <Link href={base} className={styles.wordmark}><span className={styles.wordmarkText}>TimesHealth<span aria-hidden="true">+</span></span></Link>
 <nav className={styles.nav} aria-label="Primary navigation">{nav.map(({label,path})=><Link key={path} href={path} aria-current={current(path)}>{label}</Link>)}</nav>
 <InstallCTA downloadPage={download}/>
 </header>
 <p className={styles.notice}>Independent product concept · Not an official Times Internet service</p>
 <main id="main-content" tabIndex={-1} data-health-screen={section}><MotionExperience section={section}/>
 {race?<><RaceExperience city={race.slug}/><CommunityStories slug="run"/></>:programme?<><section className={styles.detail} data-vertical="yoga"><Link href="/times-health/yoga" className={styles.back}><ArrowLeft size={16}/> All yoga programmes</Link><p className={styles.eyebrow}>YOGA PROGRAMME</p><h1>{programme.name}</h1><div className={styles.programDetailImage}><MediaImage src={programme.image} alt={programme.name} kind="art" priority/></div><p>{programme.description}</p><p><strong>Instructor:</strong> {programme.teacher}</p><p className={styles.disclosure}>View current class timings, membership prices and enrolment details.</p><div className={styles.actions}><a href={programme.source} className={styles.primary}>Classes & memberships <ArrowRight size={16}/></a><Link href="/times-health/yoga#session-tools" className={styles.secondary}>Plan a session</Link></div></section><CommunityStories slug="yoga"/></>:product?<><section className={styles.serviceLanding} data-vertical={product.slug} data-service-landing={product.slug}><Link className={styles.back} href="/explore"><ArrowLeft size={16} aria-hidden="true"/> Explore services</Link><p className={styles.eyebrow}>{product.tag}</p><h1>{product.title}</h1><p className={styles.serviceSummary}>{product.description}</p><div className={styles.serviceVisualPair} data-photo-led={product.slug==="yoga"||product.slug==="run"}>{(product.slug==="yoga"||product.slug==="run")&&<div className={styles.serviceLandingArt}>{product.slug==="yoga"?<MediaImage src="https://static.toiimg.com/photo/imgsize-12345%2Cmsid-121644504/121644504.jpg" alt="Times Health+ yoga programme" kind="art" priority/>:product.slug==="run"?<MediaImage src={runPhoto.url} alt="Photograph from the Delhi 2026 marathon coverage" priority/>:null}</div>}<WellnessMotion slug={product.slug}/></div>{product.slug==="run"&&<p className={styles.sourceNote}><a href={runPhoto.source}>{runPhoto.caption}</a></p>}</section>{product.slug==="loosenup"&&<div className={styles.loosenupJumps}><a href="#health-mode">Two-minute reset</a><a href="#games">18 calm games</a></div>}<HealthModes key={product.slug+"-mode"} slug={product.slug}/>{product.slug==="loosenup"&&<GameGallery/>}{product.slug==="run"&&<RaceExperience/>}<ActivityTools key={product.slug+"-activity"} slug={product.slug}/><ConsumerTools key={product.slug} slug={product.slug}/><CommunityStories slug={product.slug}/></>:
 section==="explore"?<ExploreExperience services={products.map(({slug,title,description,tag,features})=>({slug,title,description,tag,features}))}/>:
 download?<InstallPanel apk={apk} ipa={ipa} testflight={testflight} section={section}/>:
 section==="membership"?<><section className={styles.detail}><p className={styles.eyebrow}>Membership</p><h1>Care that grows with you.</h1><p>Explore free wellness tools. Yoga and diet subscriptions are available through their respective programme websites.</p><Link className={styles.primary} href={base+"#explore"}>Explore available experiences</Link></section><div className={styles.grid}>{plans.map(x=><article className={styles.card} key={x.name}><span className={styles.symbol}><Users aria-hidden="true"/></span><h2>{x.name}</h2><p>{x.detail}</p><span className={styles.tag}>{x.name==="Free"?"Explore free tools":"Proposed membership"}</span></article>)}</div></>:
 <HomeExperience services={products.map(({slug,title,description,tag})=>({slug,title,description,tag}))}/>}
 </main>
 <footer className={styles.footer}><Link href={base}>Website</Link><Link href="/explore">Explore all services</Link><Link href={base+"/mobile"}>Mobile web</Link><Link href={get}>Downloads</Link><Link href={base+"/membership"}>Membership</Link></footer>
 <nav className={styles.mobileNav} aria-label="Mobile navigation">{renderNav()}</nav>
 </div>;
}
