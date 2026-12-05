"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {Home,Activity,Footprints,Compass,Heart,Users,Stethoscope,TestTube,ClipboardCheck,Pill,ShieldCheck,Apple,Dumbbell,CalendarDays,ChevronDown,ChevronRight,Sparkles,Menu,X,Search} from "lucide-react";
import InstallCTA from "./InstallCTA";
import s from "./navigation.module.css";
const root="/times-health";
const groups=[
 {title:"Move & recover",items:[["yoga","Yoga",Activity],["run","Marathons & running",Footprints],["play","Sports & fitness",Dumbbell],["recovery","Physiotherapy & recovery",Activity]]},
 {title:"Healthcare",items:[["consultations","Find a doctor",Stethoscope],["diagnostics","Blood tests",TestTube],["checkups","Health checkups",ClipboardCheck],["pharmacy","Medicines",Pill],["coverage","Health benefits",ShieldCheck]]},
 {title:"Everyday wellbeing",items:[["parwah","Parwah · Family health",Users],["loosenup","LoosenUp · Mental wellbeing",Heart],["nutrition","Nutrition",Apple],["lifeengine","My routine",CalendarDays]]}
] as const;
const primary=[{id:"home",label:"Home",href:root,Icon:Home},{id:"yoga",label:"Yoga",href:root+"/yoga",Icon:Activity},{id:"run",label:"Run",href:root+"/run",Icon:Footprints},{id:"explore",label:"Explore",href:"/explore",Icon:Compass}];
function activeId(section:string){return section==="home"||section==="mobile"?"home":section==="yoga"||section==="run"?section:"explore"}
export default function HealthNavigation({section,position}:{section:string;position:"header"|"bottom"}){
 const [open,setOpen]=useState(false);const panel=useRef<HTMLDivElement>(null);const toggle=useRef<HTMLButtonElement>(null);const header=useRef<HTMLElement>(null);const [mobile,setMobile]=useState(false);
 useEffect(()=>{const m=matchMedia("(max-width: 767px)");const change=()=>{setMobile(m.matches);setOpen(false)};change();m.addEventListener("change",change);return()=>m.removeEventListener("change",change)},[]);
 useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);toggle.current?.focus()}};const outside=(e:PointerEvent)=>{if(!header.current?.contains(e.target as Node))setOpen(false)};document.addEventListener("keydown",close);document.addEventListener("pointerdown",outside);return()=>{document.removeEventListener("keydown",close);document.removeEventListener("pointerdown",outside)}},[open]);
 const active=activeId(section);
 if(position==="bottom")return <nav className={s.bottom} data-navigation="bottom-v3" aria-label="Mobile navigation">{primary.map(({id,label,href,Icon})=><Link key={id} href={href} aria-current={active===id?"page":undefined}><span className={s.tabIcon}><Icon size={23} strokeWidth={1.9}/></span><span>{label}</span></Link>)}</nav>;
 return <header ref={header} className={s.header} data-navigation="header-v3"><div className={s.bar}><Link className={s.brand} href={root} aria-label="Times Health+ home">TimesHealth<span>+</span></Link>
 <nav className={s.desktop} aria-label="Primary navigation">{primary.slice(0,3).map(({id,label,href,Icon})=><Link key={id} href={href} aria-current={active===id?"page":undefined}><Icon size={18}/><span>{label}</span></Link>)}<Link href={root+"/parwah"} aria-current={section==="parwah"?"page":undefined}><Users size={18}/>Family</Link><Link href={root+"/loosenup"} aria-current={section==="loosenup"?"page":undefined}><Heart size={18}/>Mind</Link><Link href="/explore" aria-current={section==="explore"?"page":undefined}><Compass size={18}/>Explore</Link></nav>
 <div className={s.actions}><Link className={s.buddhi} href={root+"#buddhi"}><Sparkles size={18}/><span>Buddhi</span></Link><button ref={toggle} type="button" className={s.menuToggle} aria-expanded={open} aria-controls="health-service-menu" aria-label={open?"Close service menu":"Open service menu"} onClick={()=>setOpen(v=>!v)}>{open?<X size={21}/>:<Menu size={21}/>}<span>Services</span><ChevronDown className={s.chevron} size={15}/></button><InstallCTA section={section}/></div></div>
 {open&&<div className={s.panel} id="health-service-menu" ref={panel}><div className={s.panelHead}><div><strong>Explore your health</strong><p>Find the right activity or care.</p></div><Link href="/explore" onClick={()=>setOpen(false)}><Search size={17}/> Search all services <ChevronRight size={16}/></Link></div><div className={s.groups}>{groups.map(g=><section key={g.title}><h2>{g.title}</h2>{g.items.map(([slug,label,Icon])=><Link href={root+"/"+slug} key={slug} aria-current={section===slug?"page":undefined} onClick={()=>setOpen(false)}><Icon size={19} strokeWidth={1.8}/><span>{label}</span><ChevronRight size={15}/></Link>)}</section>)}</div><div className={s.panelFoot}><Link href="/membership" onClick={()=>setOpen(false)}>Membership & benefits <ChevronRight size={16}/></Link></div></div>}
 </header>
}
