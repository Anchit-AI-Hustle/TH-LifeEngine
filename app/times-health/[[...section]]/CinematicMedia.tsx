"use client";
import {useEffect,useRef,useState} from "react";
import {Pause,Play} from "lucide-react";
import MediaImage from "./MediaImage";
import css from "./cinematic.module.css";
export default function CinematicMedia({src,alt,theme,kind="photo",priority=false}:{src:string;alt:string;theme:"yoga"|"run";kind?:"photo"|"art";priority?:boolean}){
 const ref=useRef<HTMLDivElement>(null);
 const [visible,setVisible]=useState(false),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false);
 useEffect(()=>{const q=matchMedia("(prefers-reduced-motion: reduce)");const sync=()=>setReduced(q.matches);sync();q.addEventListener("change",sync);const io=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{threshold:.15});if(io&&ref.current)io.observe(ref.current);else setVisible(true);return()=>{io?.disconnect();q.removeEventListener("change",sync)}},[]);
 const running=visible&&!paused&&!reduced;
 return <div ref={ref} className={css.cinema} data-cinematic-media={theme} data-cinema-kind={kind} data-cinema-running={running}>
 <div className={css.camera}><MediaImage src={src} alt={alt} kind={kind} priority={priority}/></div>
 <div className={css.atmosphere} aria-hidden="true"><span/><span/><span/></div>
 <svg className={css.traces} viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{theme==="yoga"?<g fill="none" stroke="currentColor"><ellipse cx="320" cy="160" rx="255" ry="137"/><ellipse cx="320" cy="160" rx="280" ry="152"/></g>:<g stroke="currentColor" fill="none"><path d="M-100 320L220 165M30 320L350 165M160 320L480 165M290 320L610 165"/><path d="M-100 350L220 195M30 350L350 195M160 350L480 195"/></g>}</svg>
 <div className={css.vignette} aria-hidden="true"/>
 {!reduced&&<button type="button" className={css.control} aria-label={paused?"Play "+theme+" cinematic motion":"Pause "+theme+" cinematic motion"} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>}
 </div>
}
