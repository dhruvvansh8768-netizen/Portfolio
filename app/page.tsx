import Portfolio from "../components/Portfolio";
import {profile,socials} from "../data/profile";
import {siteUrl} from "../data/site";

export default function Page(){
 const url=siteUrl();
 const structured={
  "@context":"https://schema.org",
  "@type":"ProfilePage",
  ...(url ? {url} : {}),
  mainEntity:{
   "@type":"Person",
   name:"Dhruv Vansh",
   description:profile.bio,
   jobTitle:"Frontend Developer",
   ...(url ? {url,image:url+profile.portrait} : {}),
   sameAs:[profile.github,profile.linkedin,`https://www.instagram.com/${socials.instagram}/`],
   alumniOf:undefined,
   affiliation:{"@type":"EducationalOrganization",name:"Adani University"}
  }
 };
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,"\\u003c")}}/><Portfolio/></>;
}
