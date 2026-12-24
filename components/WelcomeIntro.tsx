"use client";
import {useEffect, useState} from "react";

export function WelcomeIntro(){
 const [visible,setVisible]=useState(true);
 const [leaving,setLeaving]=useState(false);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setVisible(false);return}
  try {if(sessionStorage.getItem("dv-welcome-seen")){setVisible(false);return} sessionStorage.setItem("dv-welcome-seen","1")} catch {}
  const fade=window.setTimeout(()=>setLeaving(true),1850);
  const end=window.setTimeout(()=>setVisible(false),2350);
  return ()=>{window.clearTimeout(fade);window.clearTimeout(end)};
 },[]);
 useEffect(()=>{
  if(!visible)return;
  const dismiss=(e:KeyboardEvent)=>{if(e.key==="Escape")setVisible(false)};
  window.addEventListener("keydown",dismiss);
  return ()=>window.removeEventListener("keydown",dismiss);
 },[visible]);
 if(!visible)return null;
 return <div className={"welcome-intro"+(leaving?" is-leaving":"")} role="status" aria-label="Welcome to Dhruv Vansh's portfolio">
  <div className="welcome-content">
   <div className="welcome-mark">DV</div>
   <p className="welcome-overline">Welcome to my</p>
   <p className="welcome-title">Portfolio Website</p>
   <p className="welcome-caption">Dhruv Vansh · Creative development</p>
   <div className="welcome-progress" aria-hidden="true"><span/></div>
  </div>
  <button className="welcome-skip" onClick={()=>setVisible(false)}>Skip intro ↗</button>
 </div>;
}

