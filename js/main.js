(() => {
const page = document.body.dataset.page, $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const EMAIL = "drjaladhar.n@bme.iith.ac.in";
const wrap = (h, x = "") => `<div class="max-w-6xl mx-auto px-5 ${x}">${h}</div>`;
const link = "font-medium text-sky-700 hover:underline underline-offset-4";
const btn = "inline-block rounded-md bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800";
const h2 = t => `<h2 class="text-2xl font-semibold mb-6">${t}</h2>`;
const head = (t, s) => `<div class="border-b border-slate-200 bg-slate-50">${wrap(`<h1 class="text-4xl font-bold">${t}</h1><p class="mt-3 max-w-2xl">${s}</p>`, "py-12")}</div>`;

// Navigation and footer
const nav = [["index","Home"],["people","People"],["projects","Projects"],["publications","Publications"],["contact","Contact"]];
const items = nav.map(([f,t]) => `<a href="./${f}.html" ${f===page?'aria-current="page"':""} class="block py-2 text-sm font-medium ${f===page?"text-sky-400":"text-slate-200 hover:text-white"}">${t}</a>`).join("");
$("header").className = "sticky top-0 z-20 bg-[#0f172a]";
$("header").innerHTML = wrap(`<div class="flex h-16 items-center justify-between"><a href="./index.html" class="text-lg font-bold text-white">aMRIt Lab <span class="ml-2 text-sm font-normal text-slate-400">IIT Hyderabad</span></a>
<nav class="hidden md:flex gap-7">${items}</nav><button id="toggle" class="md:hidden text-white text-sm font-medium p-2" aria-expanded="false" aria-controls="menu">Menu</button></div>
<nav id="menu" class="hidden md:!hidden pb-3">${items}</nav>`);
$("toggle").onclick = e => { const hidden = $("menu").classList.toggle("hidden"); e.currentTarget.setAttribute("aria-expanded", !hidden); };
$("footer").className = "bg-[#0f172a] text-slate-300 text-sm mt-16";
$("footer").innerHTML = wrap(`<p class="font-semibold text-white">Applied Magnetic Resonance Imaging Technology Lab</p><p class="mt-1">Department of Biomedical Engineering, IIT Hyderabad</p><p class="mt-1"><a class="text-sky-400 hover:underline" href="mailto:${EMAIL}">${EMAIL}</a></p>`, "py-10");

// Initials avatar, used when a photo is missing or fails to load
const avatar = n => { const p = n.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i,"").trim().split(/\s+/);
  const i = (p[0][0] + (p.length>1 ? p[p.length-1][0] : "")).toUpperCase();
  return `<svg viewBox="0 0 80 80" class="h-20 w-20 shrink-0 rounded-full" role="img" aria-label="${esc(n)}"><rect width="80" height="80" fill="#0f172a"/><circle cx="40" cy="40" r="34" fill="none" stroke="#0284c7" stroke-width="2"/><text x="40" y="49" text-anchor="middle" font-size="25" font-weight="600" fill="#fff">${esc(i)}</text></svg>`; };
const person = m => `<div class="flex gap-4 items-start"><span data-name="${esc(m.name)}">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" class="h-20 w-20 rounded-full object-cover">` : avatar(m.name)}</span><div class="min-w-0"><h3 class="font-semibold">${esc(m.name)}</h3>
${m.title?`<p class="text-sm">${esc(m.title)}</p>`:""}${m.interests?`<p class="text-sm text-slate-500 mt-1">${esc(m.interests)}</p>`:""}
<p class="text-sm mt-1 space-x-3 break-all">${m.email?`<a class="${link}" href="mailto:${esc(m.email)}">${esc(m.email)}</a>`:""}${m.link?`<a class="${link}" href="${esc(m.link)}">Profile</a>`:""}</p></div></div>`;

const tags = a => (a||[]).map(t => `<span class="rounded-full bg-sky-50 text-sky-800 px-3 py-1 text-xs font-medium">${esc(t)}</span>`).join("");
const project = (p, anchor) => `<section ${anchor?`id="${esc(p.id)}"`:""} class="border-t-2 border-[#0f172a] pt-5">
${p.image?`<img src="${esc(p.image)}" alt="" class="mb-4 w-full h-44 object-cover rounded" onerror="this.remove()">`:""}<h3 class="text-lg font-semibold">${esc(p.title)}</h3><p class="mt-2">${esc(p.summary)}</p><div class="mt-4 flex flex-wrap gap-2">${tags(p.topics)}</div></section>`;
const grid = h => `<div class="grid gap-8 md:grid-cols-2">${h}</div>`;

// k-space spiral for the hero: the path an MRI scan can take through frequency space
const spiral = () => { let d = ""; for (let t = 0; t <= 50; t += .2) d += `${t?"L":"M"}${(150+2.8*t*Math.cos(t)).toFixed(1)} ${(150+2.8*t*Math.sin(t)).toFixed(1)}`;
  return `<svg viewBox="0 0 300 300" aria-hidden="true" class="hidden md:block w-72 shrink-0"><path d="${d}" fill="none" stroke="#38bdf8" stroke-width="1.5"/></svg>`; };

const views = {
index: () => `<div class="bg-[#0f172a]">${wrap(`<div><h1 class="!text-white text-4xl md:text-5xl font-bold leading-tight max-w-2xl">Building MRI that reaches more people</h1>
<p class="mt-5 max-w-xl text-slate-300 text-lg">The aMRIt Lab at IIT Hyderabad develops magnetic resonance imaging hardware, methods and software with a path to the clinic.</p>
<div class="mt-8 flex flex-wrap gap-5 items-center"><a class="${btn}" href="./projects.html">See our research</a><a class="font-medium text-sky-400 hover:underline" href="./contact.html#join">Join the lab</a></div></div>${spiral()}`, "py-16 md:py-24 flex items-center justify-between gap-10")}</div>
${wrap(`${h2("About the lab")}<p class="max-w-3xl text-lg leading-relaxed">We work on fundamental and applied problems in MR engineering, across both hardware and software. We design systems, pulse sequences and reconstruction together for specific clinical needs, in collaboration with clinicians and industry.</p>`, "pt-14")}
${news.length ? wrap(h2("News and highlights") + `<ul class="divide-y divide-slate-200 border-y border-slate-200">${news.map(n => `<li class="py-4 sm:flex gap-6">${n.date?`<span class="block w-28 shrink-0 text-sm text-slate-500">${esc(n.date)}</span>`:""}<div>${n.link?`<a class="${link}" href="${esc(n.link)}">${esc(n.title)}</a>`:`<p class="font-medium">${esc(n.title)}</p>`}${n.text?`<p class="text-sm mt-1">${esc(n.text)}</p>`:""}</div></li>`).join("")}</ul>`, "pt-14") : ""}
${projects.some(p=>p.featured) ? wrap(h2("Featured research") + grid(projects.filter(p=>p.featured).map(p=>project(p)).join("")), "pt-14") : ""}`,

people: () => { const groups = [["pi","Principal Investigator"],["phd","PhD Scholars"],["jrf","JRFs and Research Associates"],["masters","Master's Students"],["btech","B.Tech Students"],["alumni","Alumni"]];
  return head("People", "The researchers behind the lab.") + groups.map(([r,t]) => { const m = teamMembers.filter(x => x.role===r); return m.length ? wrap(h2(t) + grid(m.map(person).join("")), "pt-12") : ""; }).join("")
  + (teamMembers.some(m => m.role!=="pi") ? "" : wrap(`<div class="rounded-lg bg-slate-50 border border-slate-200 p-6"><h2 class="font-semibold">Team directory is being updated</h2><p class="mt-2">Interested in joining? <a class="${link}" href="./contact.html#join">View open positions</a></p></div>`, "pt-12")); },

projects: () => head("Research projects", "From magnet and electronics to image and measurement.") + wrap(grid(projects.map(p=>project(p,true)).join("")), "pt-12"),

publications: () => { const years = [...new Set(publications.map(p=>p.year))].sort((a,b)=>b-a);
  const pill = (u,t) => u ? `<a href="${esc(u)}" class="rounded-full border border-sky-700 px-3 py-0.5 text-xs font-semibold text-sky-800 hover:bg-sky-50">${t}</a>` : "";
  return head("Publications", "Papers from the lab, newest first.") + (years.length ? years.map(y => wrap(h2(y) + `<ul class="space-y-6">${publications.filter(p=>p.year===y).map(p => `<li><h3 class="font-semibold">${esc(p.title)}</h3><p class="text-sm">${esc(p.authors)}</p><p class="text-sm italic text-slate-500">${esc(p.venue)}</p><div class="mt-2 flex gap-2">${pill(p.pdf,"PDF")}${pill(p.doi && "https://doi.org/"+p.doi,"DOI")}${pill(p.code,"Code")}</div></li>`).join("")}</ul>`, "pt-12")).join("")
  : wrap(`<p>Our publication list is being compiled. For papers or preprints, <a class="${link}" href="mailto:${EMAIL}">email the lab</a>.</p>`, "pt-12")); },

contact: () => head("Contact", "Questions, collaborations and applications are welcome.") + wrap(grid(`<section>${h2("Reach us")}<p><a class="${link}" href="mailto:${EMAIL}">${EMAIL}</a></p><address class="not-italic mt-4 leading-relaxed">aMRIt Lab, Department of Biomedical Engineering<br>Indian Institute of Technology Hyderabad<br>Kandi, Sangareddy, Telangana 502284, India</address></section>
<section id="join">${h2("Join us")}${openPositions.length ? openPositions.map(o=>`<div class="mb-5"><h3 class="font-semibold">${esc(o.title)}</h3><p>${esc(o.details)}</p>${o.link?`<a class="${link}" href="${esc(o.link)}">Details</a>`:""}</div>`).join("") : "<p>Prospective PhD, Master's and B.Tech students and postdoctoral researchers are welcome to enquire about opportunities.</p>"}
<p class="mt-3 mb-5">Send your CV and a short note on the research that interests you.</p><a class="${btn}" href="mailto:${EMAIL}?subject=Joining%20aMRIt%20Lab">Email your application</a></section>`), "pt-12")
};
$("main").innerHTML = views[page]();
document.querySelectorAll("[data-name] img").forEach(img => { const fix = () => img.parentNode.innerHTML = avatar(img.parentNode.dataset.name); img.onerror = fix; if (img.complete && !img.naturalWidth) fix(); });
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
