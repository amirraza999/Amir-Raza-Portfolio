import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell, ProjectCard, ProjectPreview, RoasMeter } from "../../components";
import { caseDetails, projectThumbnail, projects, waLink } from "../../data";
import { reviews } from "../../reviews-data";
import { JsonLd, PageSchema, lastUpdated, pageMeta } from "../../seo";
import { cdn } from "../../asset";

function fitDescription(t:string,max=150){if(t.length<=max)return t;const cut=t.slice(0,max-1);return cut.slice(0,cut.lastIndexOf(" ")).replace(/[,;:·.\s]+$/,"")+"…";}
export const dynamicParams=false;
export function generateStaticParams(){return projects.filter(p=>p.caseStudy&&caseDetails[p.slug]).map(p=>({slug:p.slug}));}

type Detail=(typeof caseDetails)[string];
const findMetric=(d:Detail,re:RegExp)=>d.metrics.find(m=>re.test(m.label));

/** Result-led headline built only from verified metrics; falls back to the client name when no measured result exists. */
function headline(name:string,d:Detail){
  if(!d.metricsPeriod) return {h1:name,sub:null as string|null};
  const roas=findMetric(d,/roas/i),purchases=findMetric(d,/purchases/i);
  if(roas&&purchases) return {h1:`${name}: ${roas.value} average purchase ROAS on ${purchases.value} website purchases`,sub:null};
  const first=d.metrics[0];
  return {h1:`${name}: ${first.value} ${first.label}`,sub:null};
}

const buildTakeaways=[
  ["Structure decides how big a catalogue feels.","Clear departments, brand paths and deal sections let shoppers reach the right product in a few taps, even when the range is large."],
  ["A second language needs its own layout, not just translation.","Right-to-left stores need mirrored navigation, sliders, icons and typography so Arabic shoppers get the same quality as English ones."],
  ["Trust signals belong next to the buy button.","Warranty, delivery times, cash on delivery and pay-later options answer doubts at the moment the shopper decides."],
  ["Custom development fits the business, not the theme.","Building to the client's own requirements avoids workarounds and keeps the store fast as features grow."],
  ["Mobile speed is part of the design.","Light product cards, sized images and fewer scripts keep a heavy electronics catalogue quick on phones."],
];
const takeaways=[
  ["A store built to convert makes every ad rupee work harder.","Paid traffic only pays back when product pages, offers and checkout remove doubt instead of adding it."],
  ["Creative and offers decide ad performance as much as targeting.","Testing angles, visuals and offers is usually where the biggest swings in cost per purchase come from."],
  ["Optimise for purchases, not clicks.","Campaigns structured and judged on completed purchases and purchase ROAS scale more safely than campaigns judged on reach or CTR."],
  ["Scale on data, not on a good day.","Budget moves only after cost per purchase and ROAS hold steady, so growth does not erase margin."],
  ["Store, ads and CRO work best as one system.","When the same person owns the storefront and the campaigns, fixes on one side show up in the numbers on the other."],
];

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const project=projects.find(p=>p.slug===slug&&p.caseStudy);const detail=caseDetails[slug];if(!project||!detail)return{title:"Case Study"};const image=projectThumbnail(project);return pageMeta({title:`${project.name} Case Study: ${project.result} | Amir Raza`.length<=65?`${project.name} Case Study: ${project.result} | Amir Raza`:`${project.name} Case Study | Amir Raza`,description:fitDescription(`${detail.intro} ${project.name} case study by Amir Raza.`.length<=150?`${detail.intro} ${project.name} case study by Amir Raza.`:detail.intro),path:`/case-studies/${slug}`,type:"article",image:{url:image,alt:`${project.name} website design`},keywords:[`${project.name} case study`,project.name,...project.tags]});}

export default async function CaseStudy({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const project=projects.find(p=>p.slug===slug&&p.caseStudy);
  const detail=caseDetails[slug];
  if(!project||!detail)notFound();
  const roasMetric=findMetric(detail,/roas/i);
  const roasValue=roasMetric?parseFloat(roasMetric.value):null;
  const {h1}=headline(project.name,detail);
  const quote=reviews.find(r=>r.caseStudy===slug);
  const services=detail.services??project.tags.filter(t=>/shopify|meta|google|tiktok|cro|brand|seo|daraz/i.test(t));
  const primary=roasMetric??detail.metrics[0];
  const secondary=detail.metrics.filter(m=>m!==primary&&!/spend/i.test(m.label)).map(m=>`${m.value} ${m.label}`);
  const platforms=[services.some(s=>/shopify/i.test(s))&&"Shopify",detail.metricsPeriod&&"Meta Ads Manager"].filter(Boolean).join(", ");
  const snapshot:[string,string|undefined][]=[
    ["Client",project.anon?"Name withheld at the client’s request":project.name],
    ["Industry",project.industry],
    ["Market",detail.market],
    ["Business model",detail.model],
    ["Services delivered",services.join(" · ")],
    ["Results measured",detail.metricsPeriod],
    ["Primary result",detail.metricsPeriod&&primary?`${primary.value} ${primary.label}`:undefined],
    ["Secondary results",detail.metricsPeriod&&secondary.length?secondary.join(" · "):undefined],
    ["Platforms",platforms||undefined],
  ];
  const results=detail.results??(detail.metricsPeriod?detail.metrics.map(m=>({metric:m.label.charAt(0).toUpperCase()+m.label.slice(1),value:m.value})):[]);
  const related=projects.filter(p=>p.caseStudy&&p.slug!==slug&&caseDetails[p.slug]).sort((a,b)=>Number(b.category===project.category)-Number(a.category===project.category)).slice(0,3);
  const faqs:[string,string][]=[
    ["What does this case study measure?",detail.metricsPeriod?`${roasMetric?"Purchase-only Meta Ads results":"Meta Ads messaging results"} from Meta Ads Manager for ${detail.metricsPeriod}, using default attribution (7-day click, 1-day view).`:"This case study describes the store build and the improvements made. No ad-performance figures are claimed."],
    ["What was delivered?",`${services.join(", ")}${detail.market?`, for the ${detail.market} market`:""}.`],
    ...(project.anon?[["Why is the client name not shown?","The client asked to keep their name and exact figures private. ROAS is therefore shown as a rounded-down lower bound (for example 5X+), so the real result is higher, never lower."] as [string,string]]:[]),
    ["Will I get the same result?","Results vary by business, offer, market, budget and execution. A free strategy call is the quickest way to see what is realistic for your store."],
  ];
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};
  return <PageShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <PageSchema path={`/case-studies/${slug}`} name={`${project.name} case study`} description={detail.intro} crumbs={[["Case Studies","/case-studies"],[project.name,`/case-studies/${slug}`]]} speakable={[".case-hero h1",".case-hero p",".cs-snapshot"]}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"Article","@id":`https://amirraza.me/case-studies/${slug}#article`,headline:h1,description:detail.intro,image:`https://amirraza.me${projectThumbnail(project)}`,dateModified:lastUpdated,inLanguage:"en",author:{"@id":"https://amirraza.me/#person"},publisher:{"@id":"https://amirraza.me/#business"},mainEntityOfPage:`https://amirraza.me/case-studies/${slug}`,...(project.anon?{}:{about:{"@type":"Organization",name:project.name,url:`https://${project.domain}`}}),keywords:project.tags.join(", "),articleSection:project.industry}}/>

    {/* 1. Result-led headline */}
    <section className="case-hero"><div className="shell">
      <span className="eyebrow">{detail.eyebrow}</span>
      <h1 className={detail.metricsPeriod?"cs-headline":undefined}>{h1}</h1>
      <p>{detail.intro}</p>
      {!project.offline&&<a className="case-live-link" href={`https://${project.domain}/`} target="_blank" rel="noopener noreferrer">Visit live store <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
      <div className="case-metrics">{detail.metrics.map(m=><div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}</div>
    </div></section>

    {/* 2. At-a-glance snapshot */}
    <section className="section cs-snapshot-section"><div className="shell">
      <span className="eyebrow">At a glance</span>
      <dl className="cs-snapshot">{snapshot.filter(([,v])=>v).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div></section>

    <section className="case-showcase"><div className="shell"><div className="case-showcase-copy"><span className="eyebrow">The storefront</span><h2>Designed across<br/><em>every key view.</em></h2><p>Homepage, product discovery and lower-page details presented together in one complete website showcase.</p></div><div className="case-preview"><ProjectPreview project={project} loading="eager" size="large"/></div></div></section>

    {/* 3–4. Background and challenge */}
    <section className="section case-study-content"><div className="shell study-grid">
      <div><span className="eyebrow">Client background</span><h2>Where it started.</h2><p>{detail.intro}</p></div>
      <div><span className="eyebrow">The challenge</span><h2>What had to change.</h2><p>{detail.challenge}</p></div>
    </div></section>

    {/* 5–6. Strategy and execution */}
    <section className="section soft cs-execution"><div className="shell">
      <div className="section-head"><div><span className="eyebrow">Strategy &amp; execution</span><h2>What was<br/><em>done.</em></h2></div><p className="head-copy">Delivered: {services.join(" · ")}.</p></div>
      <ol className="cs-steps">{detail.strategy.map((s,i)=><li key={s}><span>{String(i+1).padStart(2,"0")}</span><p>{s}</p></li>)}</ol>
    </div></section>

    {/* 7. Results */}
    {results.length>0&&<section className="section cs-results"><div className="shell">
      <div className="section-head"><div><span className="eyebrow">Results</span><h2>Measured in<br/><em>Ads Manager.</em></h2></div><p className="head-copy">{detail.metricsPeriod}. {roasMetric?"Purchase-only figures":"Messaging conversion figures"}, default attribution (7-day click, 1-day view).</p></div>
      <div className="cs-table-wrap"><table className="cs-table"><thead><tr><th scope="col">Metric</th><th scope="col">Result</th><th scope="col">Measurement period</th></tr></thead>
        <tbody>{results.map(r=><tr key={r.metric}><th scope="row">{r.metric}</th><td>{r.value}</td><td>{detail.metricsPeriod}</td></tr>)}</tbody></table></div>
      {roasValue&&!Number.isNaN(roasValue)&&<RoasMeter value={roasValue} label={roasMetric!.label} display={roasMetric!.value}/>}
      <p className="data-note">Baseline figures from before the engagement are not disclosed, so this table shows results achieved during the period, not a before-and-after change. Results vary by business, offer, market and budget.{project.anon&&" Client name and exact figures are withheld at the client’s request; ROAS is shown as a rounded-down lower bound (for example 5X+)."}</p>
    </div></section>}

    {detail.proof&&<section className="case-proof"><div className="shell"><div className="case-proof-head"><div><span className="eyebrow">{detail.proof.earlier?"Earlier campaign proof":"Verified campaign proof"}</span><h2>Results backed by<br/><em>Ads Manager.</em></h2></div><p>{detail.proof.earlier?"An earlier Ads Manager snapshot from the same account (dates in the caption). The results table above covers the latest period.":"This campaign record shows the measurable performance delivered after launch."}</p></div><figure className="case-proof-frame"><img src={cdn(detail.proof.image)} alt={detail.proof.alt} decoding="async"/><figcaption>{detail.proof.caption}</figcaption></figure></div></section>}

    {/* 8. Client proof */}
    <section className="section cs-quote-section"><div className="shell">
      <span className="eyebrow">Client proof</span>
      {quote?<figure className="cs-quote"><blockquote>“{quote.quote}”</blockquote><figcaption>— {quote.name}, {quote.role}</figcaption></figure>:<p className="cs-quote-empty">Client testimonial available upon request.</p>}
    </div></section>

    {/* 9. Key takeaways */}
    <section className="section soft cs-takeaways"><div className="shell">
      <div className="section-head"><div><span className="eyebrow">Key takeaways</span><h2>Lessons for<br/><em>your store.</em></h2></div></div>
      <ul className="cs-lessons">{((detail.metricsPeriod||services.some(s=>/ads/i.test(s)))?takeaways:buildTakeaways.filter(([t])=>!/language/.test(t)||(detail.services??[]).some(s=>/RTL/.test(s)))).map(([t,d])=><li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
    </div></section>

    {/* FAQ */}
    <section className="section cs-faq"><div className="shell">
      <div className="section-head"><div><span className="eyebrow">Common questions</span><h2>About this<br/><em>case study.</em></h2></div></div>
      <div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<i aria-hidden="true">+</i></summary><p>{a}</p></details>)}</div>
    </div></section>

    {/* Related case studies */}
    {related.length>0&&<section className="section soft cs-related"><div className="shell">
      <div className="section-head"><div><span className="eyebrow">More case studies</span><h2>Keep<br/><em>exploring.</em></h2></div><Link prefetch={false} className="text-link" href="/case-studies">All case studies →</Link></div>
      <div className="project-grid case-study-grid">{related.map((p,i)=><ProjectCard key={p.slug} project={p} index={i+2}/>)}</div>
    </div></section>}

    {/* 10. Call to action */}
    <section className="cta"><div className="shell"><div className="cta-panel"><div className="cta-copy"><h2>Want a similar growth system for your store?</h2><p>Book a free strategy call with Amir Raza. He will review your store, advertising and biggest conversion opportunity, then recommend the most practical next step.</p></div><a className="button cta-button" href={waLink(`Hi Amir, I read the ${project.name} case study and I'd like to book a free strategy call.`)}>Book your free strategy call <span>→</span></a></div></div></section>
    <p className="shell cs-more"><Link prefetch={false} href="/case-studies">← All case studies</Link></p>
  </PageShell>
}
