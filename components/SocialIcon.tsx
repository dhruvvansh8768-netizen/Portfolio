type SocialName = "WhatsApp" | "Instagram" | "Telegram" | "Gmail" | "GitHub" | "LinkedIn";

export function SocialIcon({name}:{name:SocialName}) {
 const common = {viewBox:"0 0 24 24", width:24, height:24, "aria-hidden":true as const, "data-brand":name};
 if(name==="Gmail") return <svg {...common}>
  <path fill="#4285F4" d="M2 7.5 5.5 10v10H3a1 1 0 0 1-1-1z"/>
  <path fill="#34A853" d="M18.5 10 22 7.5V19a1 1 0 0 1-1 1h-2.5z"/>
  <path fill="#EA4335" d="M5.5 5.5 12 10.3l6.5-4.8v4.6L12 15 5.5 10.1z"/>
  <path fill="#C5221F" d="M2 6.7c0-2 2-3 3.5-1.2v4.6L2 7.5z"/>
  <path fill="#FBBC04" d="M22 6.7c0-2-2-3-3.5-1.2v4.6L22 7.5z"/>
 </svg>;
 if(name==="GitHub") return <svg {...common} fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.31-3.76-1.31-.51-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.49 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.72.78 1.15 1.77 1.15 2.99 0 4.26-2.6 5.2-5.08 5.48.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9z"/></svg>;
 if(name==="LinkedIn") return <svg {...common} fill="#0A66C2"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2z"/><path fill="#fff" d="M5.3 9h3v10h-3zm1.5-4.7a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10.3 9h2.9v1.4c.5-.9 1.5-1.6 3-1.6 3.1 0 3.7 2 3.7 4.7V19h-3v-4.9c0-1.2 0-2.8-1.7-2.8s-1.9 1.3-1.9 2.7v5h-3z"/></svg>;
 if(name==="WhatsApp") return <svg {...common} fill="#25D366"><path d="M12 2a9.7 9.7 0 0 0-8.4 14.5L2.2 22l5.7-1.5A9.8 9.8 0 1 0 12 2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3.3.9.9-3.2-.2-.4a8 8 0 1 1 7 4z"/><path d="M8.1 7.2c-.3 0-.6.2-.9.5-.4.4-.8 1-.8 1.9 0 1.1.8 2.5 2 3.8 1.5 1.7 3.4 2.9 5.4 3.4 1 .3 2 .1 2.7-.6.5-.5.8-1.3.7-1.7-.1-.2-.3-.3-.6-.5l-2-1c-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.4.2-.7.1-1.5-.6-2.7-1.6-3.5-3-.2-.3-.2-.5 0-.7l.8-.9c.2-.2.3-.5.1-.8L9 7.8c-.2-.4-.5-.6-.9-.6z"/></svg>;
 if(name==="Instagram") return <svg {...common}><defs><linearGradient id="instagram-gradient" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#F9CE34"/><stop offset=".45" stopColor="#EE2A7B"/><stop offset="1" stopColor="#6228D7"/></linearGradient></defs><g fill="none" stroke="url(#instagram-gradient)" strokeWidth="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.5" cy="6.6" r="1.2" fill="#C13584"/></svg>;
 return <svg {...common} fill="#229ED9"><path d="M21.7 3.7 2.9 11c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.4c.2.6.1.8.7.8.4 0 .6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.6.2 1.9-.9L23 5c.3-1.4-.5-1.9-1.3-1.3zM9.1 13.7l10.4-6.6c.5-.3.9-.1.5.3l-8.6 7.8-.3 3.2z"/></svg>;
}
