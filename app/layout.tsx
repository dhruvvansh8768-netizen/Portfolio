import type { Metadata } from "next";
import {siteUrl} from "../data/site";
import "./globals.css";

const url=siteUrl();
export const metadata: Metadata = {
 title:"Dhruv Vansh | Frontend Developer & CSE Student",
 description:"Dhruv Vansh is a Computer Science Engineering student at Adani University and frontend developer. Explore his projects, skills and professional profiles.",
 applicationName:"Dhruv Vansh Portfolio",
 ...(url ? {metadataBase:new URL(url), alternates:{canonical:"/"}} : {}),
 openGraph:{
  title:"Dhruv Vansh | Portfolio",
  description:"Frontend development, projects, skills and education of Dhruv Vansh.",
  type:"website",
  ...(url ? {url,images:[{url:"/dhruv-alternate.jpg",alt:"Dhruv Vansh"}]} : {})
 },
 twitter:{card:"summary",title:"Dhruv Vansh | Portfolio",description:"Frontend developer and Computer Science Engineering student."}
};
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
