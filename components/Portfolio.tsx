"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { SocialIcon } from "./SocialIcon";
import { WelcomeIntro } from "./WelcomeIntro";
import { profile as p, skills, socials } from "../data/profile";
import { projects, type Project } from "../data/projects";

const sections = ["Home","Work","About","Contact"];
function Reveal({children}:{children:React.ReactNode}) {
 const reduce = useReducedMotion();
 return <motion.div initial={reduce ? false : {opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:0.55}}>{children}</motion.div>;
}
function Preview({project}:{project:Project}) {
 return <div className="preview">{project.preview ? <Image src={project.preview} alt={project.name+" preview"} fill sizes="(max-width: 700px) 100vw, 50vw" /> : <span>{project.name}</span>}</div>;
}
export default function Portfolio() {

 const [selected,setSelected] = useState<Project|null>(null);
 const [active,setActive] = useState("home");
 const [tab,setTab] = useState<"Projects"|"Learning"|"Focus">("Projects");
 const dialog = useRef<HTMLDialogElement>(null);
 const reduce = useReducedMotion();
 useEffect(()=>{
  const observer = new IntersectionObserver(entries=>{for(const e of entries) if(e.isIntersecting) setActive(e.target.id)}, {rootMargin:"-25% 0px -55% 0px"});
  sections.forEach(s=>{const el=document.getElementById(s.toLowerCase()); if(el) observer.observe(el)});
  return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{if(selected) dialog.current?.showModal()},[selected]);
 return <> <WelcomeIntro/>
 <header><a className="brand" href="#home" aria-label="Dhruv Vansh home"><b>DV</b><span> DHRUV · VANSH</span></a><nav aria-label="Main navigation">{sections.map(s=><a key={s} className={active===s.toLowerCase()?"active":""} href={"#"+s.toLowerCase()}>{s==="Work"?"Showcase":s}</a>)}</nav><a className="availability" href="#contact"><i/> Open to opportunities</a></header>
 <main>
 <section id="home" className="hero" onMouseMove={e=>{if(!reduce){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--px",((e.clientX-r.left)/r.width-.5)*14+"px");e.currentTarget.style.setProperty("--py",((e.clientY-r.top)/r.height-.5)*10+"px")}}} onMouseLeave={e=>{e.currentTarget.style.setProperty("--px","0px");e.currentTarget.style.setProperty("--py","0px")}}>
 <div className="hero-content">
 <div className="hero-kicker"><span className="line"/> FRONTEND DEVELOPER / PORTFOLIO</div>
 <h1>Dhruv<br/><span>Vansh.</span></h1>
 <p className="role">{p.role}</p><p className="hero-intro">I build thoughtful, responsive web experiences and enjoy bringing ideas to life through code.</p>
 <div className="actions"><a className="primary" href="#work">Explore showcase ↗</a><a className="secondary" href="/Dhruv_Vansh_Resume.pdf" download>Download resume ↓</a></div>
 </div>
 <div className="portrait-stage"><div className="portrait-frame"><Image src={p.portrait} alt={p.portraitAlt} fill priority sizes="(max-width: 600px) 85vw, 40vw"/></div><span className="portrait-label">DHRUV VANSH · PORTFOLIO</span></div> <div className="hero-foot"><span>INDEPENDENT PORTFOLIO — DV</span><a href="#work">SCROLL TO EXPLORE ↓</a></div>
 </section>
 <section id="work" className="section"><Reveal><div className="eyebrow"><span className="line"/> 01 / SHOWCASE</div><h2>Selected <em>projects.</em></h2>
 <div className="showcase-tabs" role="group" aria-label="Showcase categories">{(["Projects","Learning","Focus"] as const).map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
 {tab==="Learning" ? <div className="empty"><div className="empty-art">04</div><div><h3>B.Tech CSE · Semester 4</h3><p>{p.education}. Currently learning through hands-on development.</p></div></div> : tab==="Focus" ? <div className="empty"><div className="empty-art">✳</div><div><h3>Creative web development</h3><p>Modern web technologies, functional applications and creative digital experiences.</p></div></div> :
 projects.length ? <div className="grid">{projects.map(project=><article className="card" key={project.github}><Preview project={project}/><div className="card-body"><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="actions"><a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>{project.demo&&<a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}<button onClick={()=>setSelected(project)}>Details →</button></div></div></article>)}</div> :
 <div className="empty"><div className="empty-art" aria-hidden>⌘</div><div><h3>Explore my GitHub</h3><p>Visit my public repositories for current work. Featured projects will appear here once added.</p><a className="secondary" href={p.github} target="_blank" rel="noreferrer">Visit GitHub ↗</a></div></div>}</Reveal></section>
 <section id="about" className="section about"><Reveal><div className="eyebrow"><span className="line"/> 02 / ABOUT</div><h2>A little about <em>me.</em></h2><div className="about-grid"><div><div className="about-portrait"><Image src={p.portrait} alt={p.portraitAlt} fill sizes="140px"/></div><p>{p.bio}</p></div><aside className="education"><small>EDUCATION</small><strong>Adani University</strong><span>Ahmedabad · {p.semester}</span><p>{p.education}</p></aside></div><div className="interests"><h3>Technical skills</h3><div className="skills-grid">{skills.map(group=><article key={group.group}><h4>{group.group}</h4><div className="tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></div><div className="experience"><h3>Software Developer Intern</h3><p>Webgat Solutions, Una · 15 June – 24 July 2026</p><p>Contributed to development tasks and gained hands-on exposure to HTML, CSS and Python.</p></div></Reveal></section>
 <section className="section featured"><Reveal><div className="eyebrow"><span className="line"/> 03 / PROJECT SPOTLIGHT</div><h2>Project <em>spotlight.</em></h2>
 {projects[0]?<article className="spotlight"><Preview project={projects[0]}/><h3>{projects[0].name}</h3><p>{projects[0].description}</p><button onClick={()=>setSelected(projects[0])}>Explore project →</button></article>:<p className="muted">A featured project will appear here when the project gallery is updated.</p>}</Reveal></section>
 <section id="contact" className="section contact"><Reveal>
 <div className="eyebrow"><span className="line"/> 04 / CONTACT</div>
 <div className="contact-heading"><h2>Let’s start a<br/><em>conversation.</em></h2><span className="contact-status"><i/> Open to opportunities</span></div>
 <div className="contact-panel">
 <div className="contact-info"><div className="contact-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg></div>
 <h3>Get in touch</h3><p>Have an internship opportunity, a project idea, or a collaboration in mind? I’d love to hear from you.</p>
 <div className="social-icons" aria-label="Social profiles"><a aria-label="Email via Gmail" title="Gmail" target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(p.email)}`}><SocialIcon name="Gmail"/></a><a aria-label="GitHub" title="GitHub" href={p.github} target="_blank" rel="noreferrer"><SocialIcon name="GitHub"/></a><a aria-label="LinkedIn" title="LinkedIn" href={p.linkedin} target="_blank" rel="noreferrer"><SocialIcon name="LinkedIn"/></a>{socials.whatsapp && <a href={`https://wa.me/${socials.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp chat"><SocialIcon name="WhatsApp"/></a>}{socials.instagram && <a href={`https://www.instagram.com/${socials.instagram}/`} target="_blank" rel="noreferrer" aria-label="Instagram profile"><SocialIcon name="Instagram"/></a>}{socials.telegram && <a href={`https://t.me/+${socials.telegram}`} target="_blank" rel="noreferrer" aria-label="Telegram profile"><SocialIcon name="Telegram"/></a>}</div>
</div> <form className="contact-form" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent("Portfolio inquiry from "+f.get("name"));const body=encodeURIComponent(String(f.get("message"))+"\n\nFrom: "+f.get("name")+" ("+f.get("email")+")");window.open("https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(p.email)+"&su="+subject+"&body="+body,"_blank","noopener,noreferrer")}}>
 <div className="form-heading"><span>01 / MESSAGE</span><h3>Send a message</h3><p>Your message opens in Gmail.</p></div><label>Your name<input name="name" placeholder="Your full name" required autoComplete="name"/></label><label>Your email<input name="email" placeholder="you@example.com" type="email" required autoComplete="email"/></label><label>Message<textarea name="message" placeholder="Write your message here..." required rows={4}/></label><button className="primary" type="submit">Open Gmail</button></form></div></Reveal></section>
 </main><footer><a className="brand" href="#home">DV</a><span>© {new Date().getFullYear()} Dhruv Vansh</span><a href="#home">Back to top ↑</a></footer>
 {selected&&<dialog ref={dialog} onClose={()=>setSelected(null)}><button onClick={()=>dialog.current?.close()}>Close ×</button><h3>{selected.name}</h3><p>{selected.description}</p><h4>Features</h4><ul>{selected.features.map(f=><li key={f}>{f}</li>)}</ul><h4>Development process</h4><p>{selected.process}</p><h4>Outcome</h4><p>{selected.outcome}</p><a href={selected.github}>GitHub ↗</a></dialog>}
 </>;
}

















