"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Download,Activity,Footprints,Apple,HeartPulse} from "lucide-react";
import styles from "./health.module.css";
export default function InstallCTA({downloadPage=false}:{downloadPage?:boolean}){
 const [installed,setInstalled]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia("(display-mode: standalone)");
  const refresh=()=>{const w=window as Window & {Capacitor?:{isNativePlatform?:()=>boolean;getPlatform?:()=>string}};setInstalled(Boolean(media.matches||(navigator as Navigator & {standalone?:boolean}).standalone||w.Capacitor?.isNativePlatform?.()||["ios","android"].includes(w.Capacitor?.getPlatform?.()??"")))};
  refresh();media.addEventListener("change",refresh);window.addEventListener("pageshow",refresh);
  return()=>{media.removeEventListener("change",refresh);window.removeEventListener("pageshow",refresh)};
 },[]);
 if(installed||downloadPage)return null;
 return <Link href="/get" className={styles.installTopCTA} data-install-top-cta aria-label="Get Times Health+ app"><span className={styles.installOrbit} aria-hidden="true"><span className={styles.orbitTrail}/><span className={styles.orbitIcons}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="4.4" r="2"/><path d="M12 8v6M4.2 10l7.8 3 7.8-3M12 14l-6 4.5c-1.1.8-.5 2.5.9 2.5h10.2c1.4 0 2-1.7.9-2.5L12 14Z"/></svg><Footprints/><Apple/><HeartPulse/></span></span><span>Get app</span><Download className={styles.installDownloadIcon} size={15} aria-hidden="true"/></Link>
}
