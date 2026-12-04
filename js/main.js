const cfg = window.SWALSONE_CONFIG || {};
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateFmt = s => { if(!s) return "DATE TO BE ANNOUNCED"; const d=new Date(s+"T00:00:00"); return isNaN(d) ? esc(s) : d.toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"}).toUpperCase(); };
function card(e, linkLabel="MORE DETAILS", urlKey="url"){const url=e[urlKey]||"#contact";const dateLabel=dateFmt(e.date)+(e.time?" • "+esc(e.time):"");return `<article class="event-card"><span class="event-date">${dateLabel}</span><h3>${esc(e.title||e.name||"Event")}</h3><p>${esc(e.location||"Location to be announced")}${e.description?" · "+esc(e.description):""}</p><a href="${esc(url)}" ${url!=="#contact"?'target="_blank" rel="noopener"':""}>${linkLabel} ↗</a></article>`;}
function render(id, items, empty){const el=document.getElementById(id);if(!el)return;el.innerHTML=items?.length?items.map(x=>card(x,x.status==="Closed"?"VIEW EVENT":"LEARN MORE",x.registrationUrl?"registrationUrl":"url")).join(""):`<div class="empty">${empty}</div>`;}
const events=cfg.events||[];
render("upcoming-events",events.filter(e=>e.status==="upcoming"),"Upcoming events will be announced soon. Please check back for updates.");
render("past-events",events.filter(e=>e.status==="past"),"Past event highlights will be added here.");
render("registration-list",cfg.registrations||[],"There are no registration links published at the moment.");
const results=document.getElementById("results-list");
if(results){const list=cfg.results||[];results.innerHTML=list.length?list.map(r=>`<div class="result-row"><div><h3>${esc(r.title)}</h3><p>${dateFmt(r.date)} ${r.note?" · "+esc(r.note):""}</p></div><a href="${esc(r.url||"#")}" target="_blank" rel="noopener">VIEW RESULTS ↗</a></div>`).join(""):`<div class="empty">Official results will appear here after publication.</div>`;}
const email=cfg.email||"swalsoneservice@gmail.com";const contact=document.getElementById("contact-email");if(contact){contact.href="mailto:"+email;contact.addEventListener("click",e=>{if(email.includes("YOUR_EMAIL")){e.preventDefault();alert("Please update your email address in js/config.js.");}});}
document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
