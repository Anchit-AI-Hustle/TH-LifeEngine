"use client";
import {useState} from "react";
import Link from "next/link";
import {Activity,Footprints,ArrowRight,CalendarDays,HeartPulse} from "lucide-react";
import styles from "./health.module.css";
import {yogaPrograms} from "./sourceCatalog";
function RacePace(){
 const [distance,setDistance]=useState("21.0975"),[hours,setHours]=useState("2"),[minutes,setMinutes]=useState("30");
 const km=Number(distance),duration=Number(hours)*60+Number(minutes);const valid=hours!==""&&minutes!==""&&Number.isFinite(duration)&&duration>0&&Number(hours)>=0&&Number(minutes)>=0&&Number(minutes)<60&&Number.isInteger(Number(hours))&&Number.isInteger(Number(minutes))&&Number(hours)<=24;
 const format=(m:number)=>{const s=Math.round(m*60);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
 return <section id="race-tools" className={styles.utility}><p className={styles.eyebrow}>Runner's toolkit</p><h2>Calculate your race pace</h2><p>Work out the average pace for a finish time you choose. This is a calculation, not a training or fitness recommendation.</p><div className={styles.fields}><label>Distance<select id="race-distance" aria-label="Distance" value={distance} onChange={e=>setDistance(e.target.value)}><option value="3">3 km</option><option value="5">5 km</option><option value="10">10 km</option><option value="21.0975">Half marathon</option></select></label><label>Hours<input inputMode="numeric" type="number" min="0" max="24" step="1" value={hours} onChange={e=>setHours(e.target.value)}/></label><label>Minutes<input inputMode="numeric" type="number" min="0" max="59" step="1" value={minutes} onChange={e=>setMinutes(e.target.value)}/></label></div><div className={styles.paceResult} aria-live="polite">{valid?<><small>Average pace</small><strong>{format(duration/km)} <span>min/km</span></strong><p>{(km/(duration/60)).toFixed(1)} km/h average speed</p></>:<p>Enter a valid finish time. Minutes must be between 0 and 59.</p>}</div><Link href="/times-health/recovery" className={styles.secondary}>Explore recovery & mobility <ArrowRight size={16}/></Link></section>
}
export default function ActivityTools({slug}:{slug:string}){
 if(slug==="run")return <RacePace/>;
 if(slug==="yoga")return <section id="yoga-programmes" className={styles.utility}><p className={styles.eyebrow}>Find your practice</p><h2>Choose a yoga programme</h2><p>Explore the programmes offered by the official TimesHealth+ website. The provider has the latest class timetable, instructor details and subscription options.</p><div className={styles.programGrid} data-layout="tool-programmes">{yogaPrograms.map(p=><Link key={p.slug} href={"/times-health/yoga/"+p.slug} className={styles.program}><Activity size={23} aria-hidden="true"/><strong>{p.name}</strong><span>{p.teacher}</span><span>{p.description}</span><small>View programme <ArrowRight size={14}/></small></Link>)}</div></section>;

 return null;
}
