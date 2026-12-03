// Google Tag Manager container ID (looks like "GTM-XXXXXXX"). Leave empty to switch GTM off.
// The Meta Pixel itself is added inside GTM, not here.
export const GTM_ID = "GTM-NFTDC9NZ";

/**
 * Sends key actions to the GTM dataLayer so tags (Meta Pixel, GA4, Google Ads) can use them as triggers.
 * Custom events:
 *   whatsapp_click       any link to wa.me             → Pixel "Contact"
 *   lead_form_submit     contact form sent             → Pixel "Lead"   (pushed from contact-form.tsx)
 *   cv_download          CV PDF download               → Pixel custom "CVDownload"
 *   google_review_click  "Leave a Google review"       → Pixel custom "ReviewClick"
 *   email_click          mailto link                   → Pixel "Contact"
 * Links that leave the page wait up to 600 ms for GTM to send the event before navigating.
 */
export const trackingScript = `window.dataLayer=window.dataLayer||[];
(function(){
function ready(){return !!(window.google_tag_manager)}
function push(ev,a,nav){var d={event:ev,link_text:(a.textContent||"").trim().slice(0,80),link_url:a.href,page_path:location.pathname};
if(nav&&ready()){var done=false;var go=function(){if(!done){done=true;location.href=nav}};d.eventCallback=go;d.eventTimeout=600;window.dataLayer.push(d);setTimeout(go,700);return true}
window.dataLayer.push(d);return false}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;var h=a.getAttribute("href")||"";
var sameTab=!a.target||a.target==="_self";var plain=!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0;
if(h.indexOf("wa.me/")>-1){if(push("whatsapp_click",a,sameTab&&plain?a.href:null))e.preventDefault();return}
if(/\\.pdf($|\\?)/i.test(h)){push("cv_download",a,null);return}
if(h.indexOf("writereview")>-1){push("google_review_click",a,null);return}
if(h.indexOf("mailto:")===0){push("email_click",a,null)}
},true)})();`;
