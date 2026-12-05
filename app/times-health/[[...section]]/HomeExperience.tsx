import Link from "next/link";
import {Activity,Footprints,ArrowRight,Heart,CalendarDays,TestTube,Stethoscope,ClipboardCheck,Pill,ShieldCheck,Apple,Dumbbell,Users,ChevronRight} from "lucide-react";
import styles from "./health.module.css";
import d from "./consumerHome.module.css";
import MediaImage from "./MediaImage";
import CinematicMedia from "./CinematicMedia";
import WellnessMotion from "./WellnessMotion";
import DailyTracker from "./DailyTracker";
import CommunityStories from "./CommunityStories";
import {upcomingRaces,raceDate,runPhoto,yogaPrograms} from "./sourceCatalog";
type Service={slug:string;title:string;description:string;tag:string};
const root="/times-health";
const care=[{label:"Blood tests",slug:"diagnostics",icon:TestTube},{label:"Checkups",slug:"checkups",icon:ClipboardCheck},{label:"Doctors",slug:"consultations",icon:Stethoscope},{label:"Medicines",slug:"pharmacy",icon:Pill},{label:"Benefits",slug:"coverage",icon:ShieldCheck},{label:"Recovery",slug:"recovery",icon:Activity}];
export default function HomeExperience({services}:{services:Service[]}){
const nextRace=upcomingRaces().slice().sort((a,b)=>a.date.localeCompare(b.date))[0];
return <div className={d.home} data-consumer-home="v2" data-cinema-version="v1">
<div className={d.intro}><div><p>MOVE WELL. FEEL WELL.</p><h1>Your health, today.</h1></div><span className={d.date}><CalendarDays size={17}/><span>Every day counts</span></span></div>
<DailyTracker services={services}/>
<section className={d.section} aria-label="Yoga and running"><div className={d.sectionHead}><h2>Find your flow</h2><Link href="/explore">Explore all <ChevronRight size={17}/></Link></div>
<div className={d.flagships} data-layout="flagships">
<article className={d.yogaCard}><div className={d.photo}><CinematicMedia src={yogaPrograms[0].image} alt={yogaPrograms[0].name} kind="art" theme="yoga" priority/><span className={d.photoTag}>YOGA</span><div className={d.motionBadge}><WellnessMotion slug="yoga" variant="accent"/></div></div><div className={d.featureBody}><h3>Find your balance.</h3><p>Guided yoga, breathwork and mobility.</p><Link className={d.featureCTA} href={root+"/yoga"}>Explore classes <ArrowRight size={19}/></Link></div></article>
<article className={d.runCard}><div className={d.photo}><CinematicMedia src={runPhoto.url} alt="Times Internet Half Marathon Delhi 2026" theme="run" priority/><span className={d.photoTag}>RUN · DELHI 2026 HIGHLIGHTS</span><div className={d.motionBadge}><WellnessMotion slug="run" variant="accent"/></div></div><div className={d.featureBody}><h3>Find your finish line.</h3>{nextRace?<Link className={d.raceDate} href={root+"/run/"+nextRace.slug} data-next-race={nextRace.slug}><CalendarDays size={18}/><span><small>NEXT RACE · {nextRace.city}</small><strong>{raceDate(nextRace.date)}</strong></span><ChevronRight size={18}/></Link>:<p>Explore city race editions.</p>}<Link className={d.featureCTA} href={root+"/run"}>Explore races <ArrowRight size={19}/></Link></div></article>
</div></section>
<section id="explore" className={d.section}><div className={d.sectionHead}><h2>Healthcare essentials</h2><Link href="/explore">All services <ChevronRight size={17}/></Link></div><div className={d.care} data-layout="care">{care.map(({label,slug,icon:Icon})=><Link key={slug} href={root+"/"+slug}><span><Icon size={25} strokeWidth={1.8}/></span><strong>{label}</strong></Link>)}</div></section>
<section className={d.section}><div className={d.sectionHead}><h2>Care for your people</h2></div><div className={d.family} data-layout="support">
<Link href={root+"/parwah"}><div><small>PARWAH</small><h3>Family health</h3><p>Plan care for those you love.</p><span>Explore <ArrowRight size={15}/></span></div><WellnessMotion slug="parwah" variant="accent"/></Link>
<Link href={root+"/loosenup"}><div><small>LOOSENUP</small><h3>Make time for calm.</h3><p>Two-minute resets and gentle games.</p><span>Take a break <ArrowRight size={15}/></span></div><WellnessMotion slug="loosenup" variant="accent"/></Link>
</div></section>
<section className={d.section}><div className={d.sectionHead}><h2>More ways to feel well</h2></div><div className={d.lifestyle}>{[{label:"Nutrition",slug:"nutrition",icon:Apple},{label:"Sports & fitness",slug:"play",icon:Dumbbell},{label:"My routine",slug:"lifeengine",icon:CalendarDays}].map(({label,slug,icon:Icon})=><Link href={root+"/"+slug} key={slug}><Icon size={22}/><strong>{label}</strong><ChevronRight size={17}/></Link>)}</div></section>
<CommunityStories/>
<p className={styles.sourceNote}>Images: Times Health+ yoga programmes and Times of India race coverage.</p>
</div>}
