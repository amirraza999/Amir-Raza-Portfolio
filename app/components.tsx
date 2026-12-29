import Link from "next/link";
import ContactForm from "./contact-form";
import MailtoLink from "./mailto-link";
import ThemeToggle from "./theme-toggle";
import DevicePreview from "./device-preview";
import { Project, projectScrollImages, whatsapp } from "./data";

export function Header(){return <header className="topbar"><div className="shell navigation"><Link prefetch={false} href="/" className="wordmark">Amir<span>.</span></Link><nav className="desktop-nav"><Link prefetch={false} href="/services">Services</Link><Link prefetch={false} href="/portfolio">Portfolio</Link><Link prefetch={false} href="/case-studies">Case Studies</Link><Link prefetch={false} href="/results">Results</Link><Link prefetch={false} href="/cv">CV</Link></nav><div className="header-actions"><ThemeToggle/><a className="button button-dark button-small" href={whatsapp}>Let’s talk <span>→</span></a><details className="mobile-nav"><summary aria-label="Open navigation menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary><nav className="mobile-nav-panel" aria-label="Mobile navigation"><Link prefetch={false} href="/services"><span>01</span>Services</Link><Link prefetch={false} href="/portfolio"><span>02</span>Portfolio</Link><Link prefetch={false} href="/case-studies"><span>03</span>Case Studies</Link><Link prefetch={false} href="/results"><span>04</span>Results</Link><Link prefetch={false} href="/cv"><span>05</span>CV / Resume</Link></nav></details></div></div></header>}
function SocialIcon({name}:{name:"email"|"linkedin"|"instagram"|"facebook"|"threads"|"pinterest"}){
  if(name==="pinterest") return <span className="social-icon pinterest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12Z"/></svg></span>;
  if(name==="threads") return <span className="social-icon threads"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.9 11.1c-.1 0-.2-.1-.3-.1-.2-3-1.8-4.7-4.6-4.7h-.1c-1.6 0-3 .7-3.9 2l1.5 1c.7-1 1.7-1.2 2.4-1.2 1 0 1.7.3 2.2.8.3.4.6 1 .7 1.7-.8-.1-1.6-.2-2.5-.1-2.5.1-4.1 1.6-4 3.6.1 1 .6 1.9 1.4 2.4.7.5 1.6.7 2.6.6 1.3-.1 2.3-.6 3-1.4.5-.6.9-1.5 1-2.5.6.4 1.1.9 1.3 1.5.4 1 .4 2.7-1 4.1-1.2 1.2-2.7 1.8-4.9 1.8-2.5 0-4.4-.8-5.6-2.4-1.1-1.5-1.7-3.6-1.7-6.2s.6-4.7 1.7-6.2C7.3 4.8 9.2 4 11.7 4c2.5 0 4.4.8 5.7 2.4.6.8 1.1 1.8 1.4 2.9l1.8-.5c-.4-1.4-1-2.6-1.8-3.6C17.2 3.1 14.8 2.1 11.7 2h-.1C8.6 2.1 6.2 3.1 4.6 5.1 3.2 6.9 2.5 9.4 2.5 12.5s.7 5.6 2.1 7.4c1.6 2 4 3 7.1 3.1h.1c2.7 0 4.6-.7 6.2-2.3 2.1-2.1 2-4.7 1.3-6.3-.5-1.2-1.4-2.1-2.4-2.7Zm-4.7 4.6c-1.1.1-2.2-.4-2.3-1.4 0-.8.6-1.6 2.3-1.7h.6c.6 0 1.2.1 1.7.2-.2 2.4-1.3 2.8-2.3 2.9Z"/></svg></span>;
  if(name==="email") return <span className="social-icon email"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6"/></svg></span>;
  if(name==="linkedin") return <span className="social-icon linkedin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 8.4H3.2V21h3.2V8.4ZM4.8 3A1.9 1.9 0 1 0 4.8 6.8 1.9 1.9 0 0 0 4.8 3ZM20.8 13.8c0-3.8-2-5.6-4.7-5.6-2.2 0-3.1 1.2-3.7 2V8.4H9.2V21h3.2v-6.2c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V21h3.2l.7-7.2Z"/></svg></span>;
  if(name==="instagram") return <span className="social-icon instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.7"/><circle cx="17.4" cy="6.7" r="1"/></svg></span>;
  return <span className="social-icon facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h2.8l.4-3.1H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.8V13h2.8v8H14Z"/></svg></span>;
}
export function Footer(){return <><footer className="footer"><div className="shell footer-grid"><div><Link prefetch={false} href="/" className="wordmark light">Amir<span>.</span></Link><p>High-converting Shopify stores and performance campaigns engineered for measurable, profitable growth.</p></div><div><b>Explore</b><Link prefetch={false} href="/services">Services</Link><Link prefetch={false} href="/portfolio">Portfolio</Link><Link prefetch={false} href="/case-studies">Case Studies</Link><Link prefetch={false} href="/results">Results</Link><Link prefetch={false} href="/daraz-management">Daraz Management</Link><Link prefetch={false} href="/cv">CV / Resume</Link><Link prefetch={false} href="/reviews">Client Reviews</Link><Link prefetch={false} href="/#faqs">FAQs</Link></div><div className="footer-connect"><b>Connect</b><MailtoLink email="contact@amirraza.com" className="social-link"><SocialIcon name="email"/>Email</MailtoLink><a className="social-link" href="https://www.linkedin.com/in/iamamirraza" target="_blank" rel="noopener noreferrer"><SocialIcon name="linkedin"/>LinkedIn</a><a className="social-link" href="https://www.instagram.com/amirraza.me/" target="_blank" rel="noopener noreferrer"><SocialIcon name="instagram"/>Instagram</a><a className="social-link" href="https://www.facebook.com/amirraza.me/" target="_blank" rel="noopener noreferrer"><SocialIcon name="facebook"/>Facebook</a><a className="social-link" href="https://www.threads.com/@amirraza.me" target="_blank" rel="noopener noreferrer"><SocialIcon name="threads"/>Threads</a><a className="social-link" href="https://www.pinterest.com/iamamirraza" target="_blank" rel="noopener noreferrer"><SocialIcon name="pinterest"/>Pinterest</a></div></div><div className="shell footer-bottom"><span>Karachi, Pakistan · Working worldwide</span><span>© 2026 Amir Raza</span></div></footer><a className="mobile-contact" href={whatsapp}>Discuss your project →</a></>}
export function PageShell({children}:{children:React.ReactNode}){return <main><Header/>{children}<Footer/></main>}
export function PageHero({kicker,title,accent,copy}:{kicker:string;title:string;accent:string;copy:string}){return <section className="page-hero"><div className="shell"><span className="eyebrow">{kicker}</span><h1>{title}<br/><em>{accent}</em></h1><p>{copy}</p></div></section>}
export function ProjectPreview({project,loading="lazy",size="card",href,external=false}:{project:Project;loading?:"eager"|"lazy";size?:"card"|"large";href?:string;external?:boolean}){
  if(project.anon){
    const card=<div className="anon-preview"><span>Meta Ads · purchase ROAS</span><b>{project.result.replace(" ROAS","")}</b><small>Client name withheld</small></div>;
    return href?<Link prefetch={false} href={href} className="anon-preview-link" aria-label={`${project.name} case study`}>{card}</Link>:card;
  }
  const images=projectScrollImages(project);
  return <DevicePreview name={project.name} desktop={images.desktop} tablet={images.tablet} mobile={images.mobile} loading={loading} size={size} href={href} external={external}/>;
}
export function ProjectCard({project,index=0}:{project:Project;index?:number}){
  const isExternal=!project.caseStudy;
  const href=project.caseStudy?`/case-studies/${project.slug}`:`https://${project.domain}`;
  const hasLink=Boolean(project.caseStudy)||!project.offline;
  const loading=index<2?"eager":"lazy";
  return <article className="project-card dp-card"><ProjectPreview project={project} loading={loading} href={hasLink?href:undefined} external={isExternal}/><div className="dp-meta"><div className="dp-meta-copy"><p className="dp-category">{project.industry}</p><h3 className="dp-name">{hasLink?<Link prefetch={false} className="dp-name-link" href={href} target={isExternal?"_blank":undefined} rel={isExternal?"noopener noreferrer":undefined}>{project.name}{isExternal&&<span className="sr-only"> (opens in a new tab)</span>}</Link>:project.name}</h3><div className="tag-row">{project.tags.map(t=><span key={t}>{t}</span>)}</div><strong className="dp-result">{project.result}</strong></div>{hasLink&&<Link prefetch={false} className="dp-link" href={href} target={isExternal?"_blank":undefined} rel={isExternal?"noopener noreferrer":undefined} tabIndex={-1} aria-hidden="true"><span>↗</span></Link>}</div></article>
}
export function HeroGraphic(){
  return <div className="hero-graphic" aria-hidden="true">
    <svg viewBox="0 0 1000 420" preserveAspectRatio="none">
      <defs>
        <linearGradient id="heroLine" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--purple2)"/>
          <stop offset="100%" stopColor="var(--orange)"/>
        </linearGradient>
        <filter id="heroGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path className="hero-graphic-path" d="M20,380 C220,370 260,220 420,210 C560,202 620,120 800,70 C860,52 900,44 970,30" fill="none" stroke="url(#heroLine)" strokeWidth="3" strokeLinecap="round" filter="url(#heroGlow)"/>
      <circle className="hero-graphic-dot" cx="420" cy="210" r="6" fill="var(--purple2)"/>
      <circle className="hero-graphic-dot" cx="800" cy="70" r="6" fill="var(--orange)"/>
      <circle className="hero-graphic-dot pulse-dot" cx="970" cy="30" r="7" fill="var(--orange)"/>
    </svg>
  </div>;
}
export function RoasMeter({value,label,display}:{value:number;label:string;display?:string}){
  const scaleMax=Math.max(4,Math.ceil((value+1)/2)*2);
  const w=600,trackY=44,trackH=16,pad=2;
  const toX=(v:number)=>pad+(v/scaleMax)*(w-pad*2);
  const fillW=toX(value)-pad;
  const breakevenX=toX(1);
  const gid=`roasFill-${label.replace(/\s+/g,"-")}`;
  return <div className="roas-meter">
    <div className="roas-meter-head"><b>{display??`${value}X`}</b><span>{label}</span></div>
    <svg viewBox={`0 0 ${w} 78`} className="roas-meter-svg" role="img" aria-label={`${value}X ${label}, measured against a 1X breakeven line on a 0 to ${scaleMax}X scale`}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="var(--purple)"/><stop offset="100%" stopColor="var(--purple2)"/></linearGradient></defs>
      <rect x={pad} y={trackY} width={w-pad*2} height={trackH} rx={trackH/2} fill="var(--soft)" stroke="var(--line)"/>
      <rect className="roas-fill" x={pad} y={trackY} width={Math.max(fillW,6)} height={trackH} rx={trackH/2} fill={`url(#${gid})`}/>
      <line className="roas-breakeven-line" x1={breakevenX} y1={trackY-8} x2={breakevenX} y2={trackY+trackH+8} stroke="var(--orange)" strokeWidth="2" strokeDasharray="3 3"/>
      <text x={breakevenX} y={trackY-14} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--orange)">1X breakeven</text>
      <text x={pad} y={trackY+trackH+26} fontSize="10" fill="var(--muted)">0</text>
      <text x={w-pad} y={trackY+trackH+26} textAnchor="end" fontSize="10" fill="var(--muted)">{scaleMax}X</text>
    </svg>
  </div>;
}
export function CTA(){return <section className="cta"><div className="shell"><div className="cta-panel"><div className="cta-copy"><h2>Chat with a growth expert today.</h2><p>Tell me about your business and I’ll help you identify the next practical growth opportunity.</p></div><a className="button cta-button" href={whatsapp}>Get started <span>→</span></a></div></div></section>}
export function ContactSection(){return <section className="contact-section"><div className="shell contact-grid"><div><span className="eyebrow">Free consultation</span><h2>Tell me about<br/><em>your brand.</em></h2><p>Store, ads or growth problem—send the context and I’ll reply personally.</p></div><ContactForm/></div></section>}
