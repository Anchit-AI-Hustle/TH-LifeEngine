"use client";
import {useState} from "react";
import Link from "next/link";
import {Activity,Footprints,ArrowRight,CalendarDays,HeartPulse} from "lucide-react";
import styles from "./health.module.css";
import MediaImage from "./MediaImage";
import {yogaPrograms} from "./sourceCatalog";
function RacePace(){
 const [distance,setDistance]=useState("21.0975"),[hours,setHours]=useState("2"),[minutes,setMinutes]=useState("30");
 const km=Number(distance),duration=Number(hours)*60+Number(minutes);const valid=hours!==""&&minutes!==""&&Number.isFinite(duration)&&duration>0&&Number(hours)>=0&&Number(minutes)>=0&&Number(minutes)<60&&Number.isInteger(Number(hours))&&Number.isInteger(Number(minutes))&&Number(hours)<=24;
 const format=(m:number)=>{const s=Math.round(m*60);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
 return <section id="race-tools" className={styles.utility}><p className={styles.eyebrow}>Runner's toolkit</p><h2>Calculate your race pace</h2><p>Enter your distance and target finish time to calculate your average pace.</p><div className={styles.fields}><label>Distance<select id="race-distance" aria-label="Distance" value={distance} onChange={e=>setDistance(e.target.value)}><option value="3">3 km</option><option value="5">5 km</option><option value="10">10 km</option><option value="21.0975">Half marathon</option></select></label><label>Hours<input inputMode="numeric" type="number" min="0" max="24" step="1" value={hours} onChange={e=>setHours(e.target.value)}/></label><label>Minutes<input inputMode="numeric" type="number" min="0" max="59" step="1" value={minutes} onChange={e=>setMinutes(e.target.value)}/></label></div><div className={styles.paceResult} aria-live="polite">{valid?<><small>Average pace</small><strong>{format(duration/km)} <span>min/km</span></strong><p>{(km/(duration/60)).toFixed(1)} km/h average speed</p></>:<p>Enter a valid finish time. Minutes must be between 0 and 59.</p>}</div><Link href="/times-health/recovery" className={styles.secondary}>Explore recovery & mobility <ArrowRight size={16}/></Link></section>
}
const goals=[{name:"All programmes",slugs:[]},{name:"Strength & flexibility",slugs:["daily-asana","mobility"]},{name:"Calm & focus",slugs:["pranayama","meditation"]},{name:"Healthy habits",slugs:["nutrition","daily-asana"]}] as const;
function YogaProgrammes(){const [goal,setGoal]=useState(0);const selected=goals[goal];const shown=goal===0?yogaPrograms:yogaPrograms.filter(p=>(selected.slugs as readonly string[]).includes(p.slug));return <section id="yoga-programmes" className={styles.utility}><p className={styles.eyebrow}>Find your practice</p><h2>What would you like to work on?</h2><p>Choose your goal and find a guided practice with the right instructor.</p><div className={styles.exploreFilters} aria-label="Yoga goals">{goals.map((g,i)=><button type="button" key={g.name} aria-pressed={goal===i} onClick={()=>setGoal(i)}>{g.name}</button>)}</div><div className={styles.programGrid} data-layout="tool-programmes">{shown.map(p=><Link key={p.slug} href={"/times-health/yoga/"+p.slug} className={styles.program}><div className={styles.programImage}><MediaImage src={p.image} alt={p.name} kind="art"/></div><strong>{p.name}</strong><span>{p.teacher}</span><span>{p.description}</span><small>View programme <ArrowRight size={14}/></small></Link>)}</div><a className={styles.primary} href="https://timeshealthplus.com/TH/plans">Explore class timings & memberships <ArrowRight size={16}/></a></section>}
export default function ActivityTools({slug}:{slug:string}){
 if(slug==="run")return <RacePace/>;
 if(slug==="yoga")return <YogaProgrammes/>;

 return null;
}
