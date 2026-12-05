"use client";
import {useEffect,useState,type ComponentType} from "react";
import {acquisitionAvailable,releaseFor,type VerifiedRelease} from "./acquisitionPolicy";
type OrbitProps={section:string;release:VerifiedRelease;dismiss:()=>void};
const dismissalKey="times-health-acquisition-dismissed-v1";
export default function InstallCTA({section}:{section:string}){
 const [release,setRelease]=useState<VerifiedRelease|null>(null);
 const [Orbit,setOrbit]=useState<ComponentType<OrbitProps>|null>(null);
 const [dismissed,setDismissed]=useState(false);
 useEffect(()=>{
  if(!acquisitionAvailable||dismissed)return;
  const coarse=matchMedia("(pointer: coarse)"),mobile=matchMedia("(max-width: 767px)"),standalone=matchMedia("(display-mode: standalone)"),fullscreen=matchMedia("(display-mode: fullscreen)");
  let alive=true;
  const refresh=()=>{
   let stored=false;try{stored=localStorage.getItem(dismissalKey)==="1"}catch{stored=true}
   const w=window as Window&{Capacitor?:{isNativePlatform?:()=>boolean;getPlatform?:()=>string};webkit?:{messageHandlers?:Record<string,unknown>}};
   const native=Boolean(w.Capacitor?.isNativePlatform?.()||["ios","android"].includes(w.Capacitor?.getPlatform?.()??"")||w.webkit?.messageHandlers?.bridge);
   const active=Boolean(document.querySelector('[data-session-state="running"],[data-session-state="paused"],[data-game-player],[data-activity-active="true"]')||document.fullscreenElement||document.activeElement?.matches("input,select,textarea,[contenteditable=true]"));
   const next=releaseFor({ua:navigator.userAgent,touchPoints:navigator.maxTouchPoints,coarse:coarse.matches,mobileLayout:mobile.matches,standalone:standalone.matches||fullscreen.matches||Boolean((navigator as Navigator&{standalone?:boolean}).standalone),native,dismissed:stored,active,section,hash:location.hash,visible:document.visibilityState==="visible"});
   setRelease(next);if(next)void import("./HealthOrbit").then(m=>{if(alive)setOrbit(()=>m.default)}).catch(()=>{if(alive)setRelease(null)});
  };
  refresh();const media=[coarse,mobile,standalone,fullscreen];media.forEach(m=>m.addEventListener("change",refresh));
  const events=["pageshow","hashchange","storage","resize"];events.forEach(e=>window.addEventListener(e,refresh));
  const documentEvents=["visibilitychange","focusin","focusout","fullscreenchange"];documentEvents.forEach(e=>document.addEventListener(e,refresh));
  const observer=new MutationObserver(refresh);observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["data-session-state","data-game-player","data-activity-active"]});
  return()=>{alive=false;media.forEach(m=>m.removeEventListener("change",refresh));events.forEach(e=>window.removeEventListener(e,refresh));documentEvents.forEach(e=>document.removeEventListener(e,refresh));observer.disconnect()};
 },[section,dismissed]);
 if(!acquisitionAvailable||!Orbit||!release||dismissed)return null;
 return <Orbit section={section} release={release} dismiss={()=>{setDismissed(true);setRelease(null);try{localStorage.setItem(dismissalKey,"1")}catch{}}}/>;
}
