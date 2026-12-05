"use client";
import {useState} from "react";
import {Image as ImageIcon} from "lucide-react";
import styles from "./health.module.css";
export default function MediaImage({src,alt,kind="photo",priority=false}:{src:string;alt:string;kind?:"photo"|"art"|"icon";priority?:boolean}){
 const [failed,setFailed]=useState(false);
 return <span className={styles.mediaImage} data-media-kind={kind} data-media-failed={failed?"true":"false"}>{failed?<span className={styles.mediaFallback} role="img" aria-label={alt+" — image unavailable"}><ImageIcon aria-hidden="true" size={28}/><span>{alt}</span></span>:<img src={src} alt={alt} loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async" onError={()=>setFailed(true)}/>}</span>
}
