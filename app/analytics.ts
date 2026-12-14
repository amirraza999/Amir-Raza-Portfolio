// Google Tag Manager container ID (looks like "GTM-XXXXXXX"). Leave empty to switch GTM off.
// The Meta Pixel itself is added inside GTM, not here.
export const GTM_ID = "GTM-NFTDC9NZ";
// Second container: Google Ads (AW-18635217889) only. GA4 and the Meta Pixel stay in GTM_ID, so nothing is counted twice.
export const GTM_ADS_ID = "GTM-5TF45M7B";

/**
 * Sends key actions to the GTM dataLayer so tags (Meta Pixel, GA4, Google Ads) can use them as triggers.
 * Custom events:
 *   whatsapp_click       any link to wa.me             → Pixel "Contact"
 *   lead_form_submit     contact form sent             → Pixel "Lead"   (pushed from contact-form.tsx)
 *   cv_download          CV PDF download               → Pixel custom "CVDownload"
 *   google_review_click  "Leave a Google review"       → Pixel custom "ReviewClick"
 *   email_click          mailto link                   → Pixel "Contact"
 * Links that leave the page wait up to 600 ms for GTM to send the event before navigating.
 * gtmAllDone: GTM calls eventCallback once per container, so navigation waits for every container, not just the first.
 */
export const trackingScript = `window.dataLayer=window.dataLayer||[];
(function(){
function ready(){return !!(window.google_tag_manager)}
window.gtmAllDone=function(go){var seen={};return function(id){seen[id]=1;if(Object.keys(window.google_tag_manager||{}).every(function(k){return k.indexOf("GTM-")!==0||seen[k]}))go()}};
function push(ev,a,nav){var d={event:ev,link_text:(a.textContent||"").trim().slice(0,80),link_url:a.href,page_path:location.pathname};
if(nav&&ready()){var done=false;var go=function(){if(!done){done=true;location.href=nav}};d.eventCallback=window.gtmAllDone(go);d.eventTimeout=600;window.dataLayer.push(d);setTimeout(go,700);return true}
window.dataLayer.push(d);return false}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;var h=a.getAttribute("href")||"";
var sameTab=!a.target||a.target==="_self";var plain=!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0;
if(h.indexOf("wa.me/")>-1){if(push("whatsapp_click",a,sameTab&&plain?a.href:null))e.preventDefault();return}
if(/\\.pdf($|\\?)/i.test(h)){push("cv_download",a,null);return}
if(h.indexOf("writereview")>-1){push("google_review_click",a,null);return}
if(h.indexOf("mailto:")===0){push("email_click",a,null)}
},true)})();`;

/**
 * Group entrance for card grids (one per container, once, 30-80ms non-uniform stagger).
 * Runs after load, only for grids below the fold, so nothing visible on arrival ever hides.
 * Items rendered later (e.g. after a filter change) have no marker and show immediately.
 */
export const revealScript = `(function(){if(!("IntersectionObserver" in window))return;
var SEL=".project-grid:not(.home-featured-grid),.rw-grid,.svc-steps,.cs-steps,.cs-lessons,.deliverable-grid,.pricing-grid,.cs-snapshot,.rv-options";
var D=[0,50,90,120,150,170,190,205,220,235];
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var g=e.target;io.unobserve(g);g.setAttribute("data-rv","in");setTimeout(function(){g.setAttribute("data-rv","done")},1100)})},{rootMargin:"0px 0px -10% 0px"});
function prep(){document.querySelectorAll(SEL).forEach(function(g){if(g.hasAttribute("data-rv"))return;if(g.getBoundingClientRect().top<innerHeight*0.92){g.setAttribute("data-rv","done");return}
g.setAttribute("data-rv","wait");Array.prototype.forEach.call(g.children,function(c,i){c.setAttribute("data-rv-item","");c.style.setProperty("--rv-d",(D[i]||235)+"ms")});io.observe(g)})}
var t;function later(){clearTimeout(t);t=setTimeout(prep,120)}
function show(g){io.unobserve(g);g.setAttribute("data-rv","in");setTimeout(function(){g.setAttribute("data-rv","done")},1100)}
function check(){document.querySelectorAll("[data-rv=wait]").forEach(function(g){var r=g.getBoundingClientRect();if(r.top<innerHeight*0.95&&r.bottom>0)show(g)})}
function start(){prep();new MutationObserver(later).observe(document.body,{childList:true,subtree:true});addEventListener("scroll",function(){clearTimeout(c);c=setTimeout(check,150)},{passive:true});addEventListener("resize",check);setInterval(check,1500)}
var c;
if(document.readyState==="complete")start();else addEventListener("load",start)})();`;
