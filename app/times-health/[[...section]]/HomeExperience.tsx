import Link from "next/link";
import {Activity,Footprints,ArrowRight,Heart,HeartPulse,CalendarDays,TestTube,Stethoscope,ClipboardCheck,Pill,ShieldCheck,Apple,Dumbbell,Download,Users} from "lucide-react";
import styles from "./health.module.css";
import ServiceArtwork from "./ServiceArtwork";
import MediaImage from "./MediaImage";
import WellnessMotion from "./WellnessMotion";
import DailyTracker from "./DailyTracker";
import CommunityStories from "./CommunityStories";
import {upcomingRaces,raceDate,runPhoto,yogaPrograms} from "./sourceCatalog";
type Service={slug:string;title:string;description:string;tag:string};
const root="/times-health";
const yogaImg=yogaPrograms[0].image;
const runImg=runPhoto.url;
const care=[{label:"Blood tests",sub:"Lab & home collection",slug:"diagnostics",icon:TestTube},{label:"Health checkups",sub:"Preventive care",slug:"checkups",icon:ClipboardCheck},{label:"Find a doctor",sub:"Consult a professional",slug:"consultations",icon:Stethoscope},{label:"Medicines",sub:"Prescription refills",slug:"pharmacy",icon:Pill},{label:"Health benefits",sub:"Explore offers",slug:"coverage",icon:ShieldCheck},{label:"Physiotherapy",sub:"Movement & recovery",slug:"recovery",icon:Activity}];
export default function HomeExperience({services}:{services:Service[]}){
const nextRace=upcomingRaces().slice().sort((a,b)=>a.date.localeCompare(b.date))[0];
return <div className={styles.homeExperience}>
<section className={styles.welcome}><div><p className={styles.eyebrow}>MOVE · FEEL · LIVE BETTER</p><h1>Make health a part of every day.</h1><p>Move with yoga. Run with a community. Care for the people you love.</p></div></section>
<DailyTracker services={services}/>
<div className={styles.wellnessStage}><div className={styles.stageIntro}><p className={styles.eyebrow}>YOUR HEALTH IN MOTION</p><h2>One day.<br/>Many ways to feel better.</h2><p>Find the activity that fits your day, from movement to a moment of calm.</p></div><WellnessMotion variant="hero"/></div>
<section className={styles.flagshipGrid} data-layout="flagships" aria-label="Yoga and marathons">
<article className={styles.flagshipYoga}><div className={styles.flagshipPhoto}><MediaImage src={yogaImg} alt="Daily Yoga Asana programme from TimesHealth+" kind="art" priority/><span className={styles.photoLabel}>DAILY WELLNESS</span></div><div className={styles.flagshipBody}><div className={styles.flagshipIcon}><Activity size={22}/></div><p className={styles.flagshipKicker}>YOGA & MINDFUL MOVEMENT</p><div className={styles.motionHeading}><h2>Find your balance.</h2><WellnessMotion slug="yoga" variant="accent"/></div><p>Expert-led yoga, breathwork and mobility, from the comfort of home.</p><div className={styles.flagshipActions}><Link className={styles.primary} href={root+"/yoga"}>Explore Yoga <ArrowRight size={17}/></Link><a href={root+"/yoga#yoga-programmes"}>Classes &amp; memberships</a></div></div></article>
<article className={styles.flagshipRun}><div className={styles.flagshipPhoto}><MediaImage src={runImg} alt="Delhi 2026 Times Internet Half Marathon coverage photograph" priority/><span className={styles.photoLabel}>DELHI 2026 · RACE HIGHLIGHTS</span></div><div className={styles.flagshipBody}><div className={styles.flagshipIcon}><Footprints size={22}/></div><p className={styles.flagshipKicker}>MARATHONS & RUNNING</p><div className={styles.motionHeading}><h2>Find your finish line.</h2><WellnessMotion slug="run" variant="accent"/></div><p>Find your next race and choose your distance.</p>{nextRace&&<Link href={root+"/run/"+nextRace.slug} className={styles.nextRace} data-next-race={nextRace.slug}><CalendarDays size={23}/><span><small>NEXT RACE · {nextRace.city.toUpperCase()}</small><strong>{raceDate(nextRace.date)}</strong><span>{nextRace.categories.join(" · ")}</span></span><ArrowRight size={18}/></Link>}<div className={styles.flagshipActions}><Link className={styles.primary} href={root+"/run"}>Explore races <ArrowRight size={17}/></Link><a href={root+"/run#race-catalogue"}>View all editions</a></div></div></article>
</section>
<section id="explore" className={styles.homeSection}><div className={styles.sectionTitle}><div><p className={styles.eyebrow}>CARE WHEN YOU NEED IT</p><h2>Take care of your health</h2></div><Link href="/explore">All services <ArrowRight size={15}/></Link></div><div className={styles.careGrid} data-layout="care">{care.map(({label,sub,slug,icon:Icon})=><Link key={slug} href={root+"/"+slug} className={styles.careTile}><div className={styles.careArtwork}><ServiceArtwork slug={slug}/></div><strong>{label}</strong><small>{sub}</small><ArrowRight className={styles.careArrow} size={15}/></Link>)}</div><p className={styles.sourceNote}>Check availability and book directly with the healthcare provider.</p></section>
<section className={styles.homeSection}><div className={styles.sectionTitle}><div><p className={styles.eyebrow}>FOR YOU AND YOUR LOVED ONES</p><h2>More ways to feel well</h2></div><Link href="/explore">Explore all <ArrowRight size={15}/></Link></div><div className={styles.supportGrid} data-layout="support">
<Link href={root+"/parwah"} className={styles.familyTile}><div className={styles.supportMotion}><WellnessMotion slug="parwah"/></div><span>FAMILY CARE · PARWAH</span><h3>Be there for your family.</h3><p>Plan appointments, medicine refills and family care.</p><strong>Explore family care <ArrowRight size={16}/></strong></Link>
<Link href={root+"/loosenup"} className={styles.calmTile}><div className={styles.supportMotion}><WellnessMotion slug="loosenup"/></div><span>MENTAL WELLBEING · LOOSENUP</span><h3>Take two minutes for yourself.</h3><p>A two-minute reset, 18 gentle games and wellbeing for your family.</p><strong>Explore calm & play <ArrowRight size={16}/></strong></Link>
</div><div className={styles.smallServices}>{[{label:"Nutrition",slug:"nutrition",icon:Apple},{label:"Sports",slug:"play",icon:Dumbbell},{label:"My routine",slug:"lifeengine",icon:CalendarDays}].map(({label,slug,icon:Icon})=><Link href={root+"/"+slug} key={slug}><div className={styles.miniArtwork}><ServiceArtwork slug={slug}/></div><span>{label}</span><ArrowRight size={15}/></Link>)}</div></section>

<CommunityStories/><p className={styles.sourceNote}>Images: Times Health+ yoga programmes and The Times of India’s Delhi 2026 race coverage.</p>
</div>}
