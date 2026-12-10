/* Raddah Graphics – all editable content lives in this file. */
const SITE={name:'Raddah Graphics',tel:'+2348062100348',telShow:'0806 210 0348',wa:'2347062872101',email:'Raddahgraphics@gmail.com',
 fb:'https://www.facebook.com/share/1KvQmnhBSm/?mibextid=wwXIfr',
 ig:'https://www.instagram.com/raddahgraphics/', /* TODO: confirm exact Instagram URL */
 tt:'https://www.tiktok.com/@raddahgraphics?_r=1&_t=ZS-9C6sJP74ORd',
 addr:'Samaru, Sabon Gari LGA, Zaria, Kaduna State, Nigeria'};
const ic={
 design:'<path d="M12 20l8-8-4-4-8 8v4zM14 6l4 4M4 4l3 3"/>',
 print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
 brand:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 video:'<path d="M3 7h12v10H3zM15 11l6-3v8l-6-3"/>',
 edit:'<path d="M4 6h16M4 12h10M4 18h16M18 10v8"/>',
 ai:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/><circle cx="12" cy="12" r="2.5"/>',
 content:'<path d="M4 4h16v12H8l-4 4zM8 9h8M8 12h5"/>',
 social:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>'};
const G=['linear-gradient(135deg,#ff6a00,#7a2e00)','linear-gradient(135deg,#222,#ff6a00)','linear-gradient(135deg,#ff8f3d,#1a1a1a)','linear-gradient(135deg,#fff 0%,#ff6a00 120%)','linear-gradient(135deg,#000,#ff6a00 90%)','linear-gradient(135deg,#3a1500,#ff8f3d)'];
const SERVICES=[
 ['Professional Graphic Design','design','Flyers, posters, banners, social media creatives and corporate materials designed to get noticed and understood.'],
 ['Printing Services','print','Business cards, banners, branded apparel, stickers and large-format prints finished to a professional standard.'],
 ['Branding and Brand Identity','brand','Logos, colour systems and brand guidelines that make your business look consistent and trustworthy everywhere.'],
 ['Video Shooting and Production','video','Adverts, event coverage, product and corporate videos shot and produced with a professional eye.'],
 ['Professional Video Editing','edit','Clean cuts, colour, sound and motion graphics for reels, adverts, documentaries and long-form content.'],
 ['AI-Powered Advertising','ai','Modern ad creatives and campaigns built with AI tools, reviewed by designers, ready for your audience.'],
 ['Content Creation','content','Photos, short videos, captions and graphics that tell your story and keep your pages active.'],
 ['Social Media Management','social','Planning, posting, design and community replies across Facebook, Instagram and TikTok.']];
/* Replace img:'' with e.g. 'assets/images/work1.jpg' to show real photos. */
const WORKS=[
 ['Luxury brand identity','Branding','work-brand-identity-mockup.jpg',1,'Luxury brand identity mockup with stationery and logo'],
 ['Creative poster design','Graphic Design','work-creative-poster-design.jpg',1,'Creative graphic design poster on a wall'],
 ['Business card branding','Printing','work-business-card-branding.jpg',0,'Professional branded business cards'],
 ['Premium packaging design','Printing','work-product-packaging-design.jpg',0,'Premium product packaging design'],
 ['Billboard advertising','Advertising','work-billboard-advertising-mockup.jpg',1,'Billboard advertising mockup in a city'],
 ['Social media campaign','Social Media','work-social-media-campaign.jpg',1,'Social media design campaign on a phone'],
 ['Logo design presentation','Branding','work-logo-presentation.jpg',0,'Modern logo design presentation'],
 ['Magazine cover design','Graphic Design','work-magazine-cover-design.jpg',0,'Creative magazine cover design']];
const SIMG=[['service-graphic-design-workspace','Graphic design creative workspace'],['service-printing-machine','Professional printing machine'],['service-brand-identity','Luxury branding identity materials'],['service-video-production-studio','Professional video production studio'],['service-video-editing-workspace','Video editing workspace with monitors'],['service-ai-advertising-design','AI advertising creative design'],['service-content-creation-studio','Content creation studio setup'],['service-social-media-marketing','Social media marketing design']];
const REVIEWS=[['“Replace with a real customer review about the quality of work and delivery.”','Customer name, Business'],['“Replace with a real review about the design or printing experience.”','Customer name, Business'],['“Replace with a real review about video or social media work.”','Customer name, Business']];

const st=document.createElement('style');st.textContent=`.card .vis{height:190px;overflow:hidden}.card .vis img,.studio .hp{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.card .vis img{transition:.5s}.card:hover .vis img{transform:scale(1.07)}.tile img{transition:.5s}.tile:hover img{transform:scale(1.05)}
.hero{background:linear-gradient(rgba(0,0,0,.55),#000),url(assets/images/bg-black-orange-abstract.jpg) center/cover}.pg{background:linear-gradient(rgba(0,0,0,.8),#000),url(assets/images/bg-orange-neon-light.jpg) center/cover}#ftr{background:linear-gradient(rgba(13,13,13,.92),#0d0d0d),url(assets/images/bg-black-luxury-technology.jpg) center/cover}
.ph{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.2rem}.ph figure{border-radius:var(--r);overflow:hidden;background:var(--k3);border:1px solid #2a2a2a}.ph img{width:100%;aspect-ratio:4/3;object-fit:cover}.ph figcaption{padding:.8rem 1rem;color:var(--m);font-size:.9rem}`;document.head.append(st);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
const wa=t=>`https://wa.me/${SITE.wa}?text=${encodeURIComponent(t)}`;
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;
const NAV=[['index.html','Home','home'],['about.html','About','about'],['services.html','Services','services'],['portfolio.html','Our Works','portfolio'],['why-us.html','Why Choose Us','why'],['contact.html','Contact','contact']];
$('#hdr').innerHTML=`<div class="wrap nav"><a class="brand" href="index.html" aria-label="Raddah Graphics home"><img src="assets/logo.jpg" alt="Raddah Graphics logo" width="46" height="46"><span class="bt">RADDAH <b>GRAPHICS</b></span></a>
<button class="burger" aria-expanded="false" aria-controls="nv" aria-label="Open menu">☰</button>
<nav aria-label="Main"><ul class="links" id="nv">${NAV.map(n=>`<li><a href="${n[0]}"${n[2]===page?' aria-current="page"':''}>${n[1]}</a></li>`).join('')}<li><a class="btn sm" href="contact.html#enquiry">Start a project</a></li></ul></nav></div>`;
const bg=$('.burger'),nv=$('#nv');bg.onclick=()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.textContent=o?'✕':'☰'};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('open'))bg.click()});
const soc=`<li><a href="${SITE.fb}" target="_blank" rel="noopener">Facebook</a></li><li><a href="${SITE.ig}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${SITE.tt}" target="_blank" rel="noopener">TikTok</a></li>`;
$('#ftr').innerHTML=`<div class="wrap"><div class="fg"><div><img src="assets/logo.jpg" alt="Raddah Graphics" height="64" style="height:64px;width:auto;border-radius:8px" loading="lazy"><p class="lead">Creativity. Innovation. Excellence.<br>Creative design and digital media for businesses, organizations and individuals.</p></div>
<div><h3>Explore</h3><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
<div><h3>Reach us</h3><ul><li><a href="tel:${SITE.tel}">Call ${SITE.telShow}</a></li><li><a href="${wa('Hello Raddah Graphics')}" target="_blank" rel="noopener">WhatsApp 0706 287 2101</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li>${SITE.addr}</li>${soc}</ul></div></div>
<p class="copy">© ${new Date().getFullYear()} Raddah Graphics. All rights reserved.</p></div>
<a class="wa" href="${wa('Hello Raddah Graphics, I would like to make an enquiry.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 2a8 8 0 11-4.2 14.800l-.4-.2-2.400.7.700-2.300-.3-.4A8 8 0 0112 4zm-3 3.500c-.3 0-.7.1-1 .6-.4.600-.5 1.300-.2 2.100.9 2.500 3 4.300 5.300 5.100.8.300 1.400.2 1.900-.2.400-.4.600-.9.5-1.300l-1.800-.9c-.3-.1-.5 0-.7.200l-.6.700c-.5-.2-2-1-2.700-2.600l.5-.6c.2-.2.200-.4.100-.7L9.600 7.700c-.1-.2-.3-.2-.6-.2z"/></svg></a>`;
/* renderers */
$$('[data-render=services]').forEach(el=>{const n=+el.dataset.limit||8;el.innerHTML=SERVICES.slice(0,n).map((s,i)=>`<article class="card rv" id="s${i}"><div class="vis" style="--g:${G[i%6]}">${svg(s[1])}<img src="assets/images/${SIMG[i][0]}.jpg" alt="${SIMG[i][1]}" loading="lazy" decoding="async" onerror="this.remove()"></div><div class="bd"><h3>${s[0]}</h3><p>${s[2]}</p><a class="btn sm" href="contact.html?service=${encodeURIComponent(s[0])}#enquiry">Enquire about this</a></div></article>`).join('')});
const tile=(w,i)=>`<button class="tile rv" data-cat="${w[1]}" data-i="${i}" style="--g:${G[i%6]}" aria-label="Preview ${w[0]}"><img src="assets/images/${w[2]}" alt="${w[4]}" loading="lazy" decoding="async" onerror="this.remove()"><span>${w[0]}<small>${w[1]} · Illustrative</small></span></button>`;
$$('[data-render=works]').forEach(el=>{const f=el.dataset.featured!==undefined;el.innerHTML=WORKS.map((w,i)=>[w,i]).filter(x=>!f||x[0][3]).slice(0,f?4:99).map(x=>tile(x[0],x[1])).join('')});
$$('[data-render=reviews]').forEach(el=>el.innerHTML=REVIEWS.map(r=>`<blockquote class="quote rv"><p>${r[0]}</p><small>${r[1]}</small></blockquote>`).join(''));
$$('[data-render=marquee]').forEach(el=>{const t=SERVICES.map(s=>`<span>${s[0]}</span>`).join('');el.innerHTML=`<div>${t}${t}</div>`});
/* portfolio filters */
const fl=$('#filters');if(fl){const cats=['All',...new Set(WORKS.map(w=>w[1]))];fl.innerHTML=cats.map((c,i)=>`<button class="pill" aria-pressed="${i==0}">${c}</button>`).join('');
 fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',fl).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.tile').forEach(t=>t.hidden=b.textContent!=='All'&&t.dataset.cat!==b.textContent)}}
/* lightbox */
const lb=document.createElement('dialog');lb.setAttribute('aria-label','Project preview');document.body.append(lb);
document.addEventListener('click',e=>{const t=e.target.closest('.tile');if(t){const w=WORKS[t.dataset.i];lb.innerHTML=`<button class="x" aria-label="Close preview">✕</button><div class="big" style="--g:${G[t.dataset.i%6]}"><img src="assets/images/${w[2]}" alt="${w[4]}" onerror="this.remove()"></div><div class="cap"><div><h3>${w[0]}</h3><small class="o">${w[1]} · Illustrative visual, not a client project</small></div><a class="btn sm" href="contact.html?service=${encodeURIComponent(w[1])}#enquiry">Order something similar</a></div>`;lb.showModal();return}
 if(e.target===lb||e.target.closest('.x'))lb.close()});
/* contact form: validates, then opens WhatsApp or email (no backend needed) */
const f=$('#enq');if(f){const sel=f.service;SERVICES.forEach(s=>sel.add(new Option(s[0],s[0])));sel.add(new Option('Other / not sure','Other'));
 const q=new URLSearchParams(location.search).get('service');if(q)sel.value=[...sel.options].some(o=>o.value===q)?q:'Other';
 const t0=Date.now(),st=$('#status');
 const rules={name:v=>v.trim().length>=2||'Enter your name.',phone:v=>/^\+?[0-9 ()-]{7,16}$/.test(v.trim())||'Enter a valid phone number.',email:v=>!v||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)||'Enter a valid email address.',service:v=>!!v||'Choose a service.',message:v=>v.trim().length>=10||'Tell us a little more (10+ characters).'};
 const check=()=>{let ok=true;for(const k in rules){const el=f[k],r=rules[k](el.value),e=$('#e-'+k);el.setAttribute('aria-invalid',r!==true);e.textContent=r===true?'':r;if(r!==true&&ok){el.focus();ok=false}}return ok};
 const body=()=>`Hello Raddah Graphics,\nName: ${f.name.value.trim()}\nPhone: ${f.phone.value.trim()}${f.email.value?'\nEmail: '+f.email.value.trim():''}\nService: ${f.service.value}\nBudget: ${f.budget.value||'Not stated'}\nProject: ${f.message.value.trim()}`;
 const go=mode=>{if(f.website.value||Date.now()-t0<3000){st.textContent='Please wait a moment and try again.';st.className='status show';return}
  if(!check())return;st.className='status show';
  if(mode==='wa'){window.open(wa(body()),'_blank','noopener');st.textContent='WhatsApp opened with your enquiry. Press send there to deliver it.'}
  else{location.href=`mailto:${SITE.email}?subject=${encodeURIComponent('Project enquiry: '+f.service.value)}&body=${encodeURIComponent(body())}`;st.textContent='Your email app opened with the enquiry. Press send there to deliver it.'}};
 f.onsubmit=e=>{e.preventDefault();go('wa')};$('#viaMail').onclick=()=>go('mail')}
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
