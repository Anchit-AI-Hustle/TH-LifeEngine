"use client";
import {X,Download} from "lucide-react";
import WellnessMotion from "./WellnessMotion";
import type {VerifiedRelease} from "./acquisitionPolicy";
import styles from "./healthOrbit.module.css";
const themes:Record<string,string>={yoga:"yoga",run:"run",recovery:"recovery",play:"recovery",nutrition:"nutrition",parwah:"parwah",loosenup:"loosenup",lifeengine:"loosenup"};
export default function HealthOrbit({section,release,dismiss}:{section:string;release:VerifiedRelease;dismiss:()=>void}){
return <div className={styles.orbit} data-install-top-cta data-acquisition-promotion><a href={release.url} aria-label={"Get Times Health+ for "+(release.platform==="ios"?"iPhone":"Android")}><span className={styles.scene} aria-hidden="true"><WellnessMotion slug={themes[section]??"yoga"} variant="accent"/></span><span>Get app</span><Download size={15}/></a><button type="button" onClick={dismiss} aria-label="Dismiss app promotion"><X size={16}/></button></div>
}
