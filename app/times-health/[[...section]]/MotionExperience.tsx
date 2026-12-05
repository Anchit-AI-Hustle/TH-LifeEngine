"use client";
import {useEffect} from "react";
export default function MotionExperience({section}:{section:string}){
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>("[data-health-screen]");
  if(!root||typeof IntersectionObserver==="undefined")return;
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  let observer:IntersectionObserver|null=null;
  const setup=()=>{
   observer?.disconnect();
   if(preference.matches){root.querySelectorAll("[data-motion]").forEach(el=>el.removeAttribute("data-motion"));return;}
   // Only animate after content is visible. No hidden pre-hydration state.
   observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.setAttribute("data-motion","entered");observer?.unobserve(entry.target)}}},{threshold:0.12,rootMargin:"0px 0px -20px 0px"});
   root.querySelectorAll("section,[data-layout]").forEach(el=>observer?.observe(el));
  };
  setup();preference.addEventListener("change",setup);
  return()=>{observer?.disconnect();preference.removeEventListener("change",setup);};
 },[section]);
 return null;
}
