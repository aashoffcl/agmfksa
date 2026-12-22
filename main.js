/* AGMF website: navigation, sections and contact form */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('yr').textContent=new Date().getFullYear();

/* nav */
const nav=$('nav');addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>30),{passive:true});
$('menuBtn').addEventListener('click',()=>$('menu').classList.toggle('open'));
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>$('menu').classList.remove('open')));

/* typed tagline */
const tl='Your journey begins here.';let ti=0;const ty=$('typed');
(function t(){ty.textContent=tl.slice(0,ti);if(ti++<tl.length)setTimeout(t,ti<2?900:70)})();

/* marquee */
const items=['Heat exchangers','Pressure vessels','Vent & flare stacks','Flare stacks','Superheaters','Air fin coolers','Shop-fabricated tanks','Site-erected tanks','Silos','Plant piping','Re-tubing & repair'];
$('mq1').innerHTML=[...items,...items].map(x=>`<span>${esc(x)}</span>`).join('');

/* clients */
const own=['Saudi Aramco','SABIC','Luberef','Sadara','Petro Rabigh',"Ma'aden",'SEC','SWCC','Saudi Kayan','Tasnee'];
const epc=['JGC','Hyundai E&C','Samsung E&A','L&T','Tecnimont','Saipem','Techint','CTCI','Petrojet','Doosan Enerbility','Elsewedy Electric'];
const row=(a,c)=>[...a,...a].map(x=>`<span class="cn ${c}">${esc(x)}</span>`).join('');
$('cl1').innerHTML=row(own,'o');$('cl2').innerHTML=row(epc,'');

/* gallery */
const G=[['g_superheater_lift','Heavy lift','w'],['g_reheater','Re-heater','w'],['g_column','Column','t'],['g_hoist','Hoisting',''],['g_lift','Lifting','t'],['g_shells','Shells',''],['g_separator','Separator',''],['g_tandem','Tandem lift','t'],['g_bundle','Bundle','w'],['g_head','Skirt','t'],['g_coating','Coating',''],['g_dispatch','Dispatch',''],['g_fab','Fabrication','t'],['g_delivery','Delivery','w'],['g_bolting','Ready to ship',''],['g_rigging','Rigging','t'],['g_finished','Finished',''],['g_coated','Coated','w'],['g_assembly','Assembly',''],['g_transit','Transit',''],['g_pwht','On the road',''],['g_team','Safe hands','w']];
$('gal').innerHTML=G.map((g,i)=>`<button class="gi ${g[2]} rv" data-i="${i}" aria-label="View photo: ${esc(g[1])}"><img loading="lazy" src="images/${g[0]}.jpg" alt="${esc(g[1])}"><span>${esc(g[1])}</span></button>`).join('');
let li=0;const lb=$('lb');
const show=i=>{li=(i+G.length)%G.length;$('lbImg').src=`images/${G[li][0]}.jpg`;$('lbImg').alt=G[li][1];$('lbCap').textContent=G[li][1]};
$('gal').addEventListener('click',e=>{const b=e.target.closest('.gi');if(!b)return;show(+b.dataset.i);lb.classList.add('open');$('lbX').focus()});
$('lbX').addEventListener('click',()=>lb.classList.remove('open'));
$('lbN').addEventListener('click',()=>show(li+1));$('lbP').addEventListener('click',()=>show(li-1));
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowRight')show(li+1);if(e.key==='ArrowLeft')show(li-1)});

/* products */
const P=[['p_hx','Shell & tube heat exchangers','Jafurah PKG-1 · Saudi Aramco'],['p_vessel','Pressure vessels, drums & separators','Sadara Chemical'],['g_column','Vent & flare stacks / process columns',''],['p_stack','Flare & thermal oxidizer stacks','Jafurah PKG-1 · Saudi Aramco'],['p_aircooler','Air fin coolers',''],['p_shoptank','Shop-fabricated tanks',''],['p_sitetank','Site-erected tanks',''],['p_silo','Silos',''],['p_piping','Pipelines & plant piping',"Ta'aheel · Jubail"],['g_superheater_lift','Superheaters',''],['g_bundle','Re-tubing, repair & maintenance','Spare tube bundle · Saudi Aramco approved']];
$('pr').innerHTML=P.map((p,i)=>`<article class="pc rv"><div class="im"><img loading="lazy" class="${p[0]==='p_silo'||p[0]==='p_aircooler'?'fit':''}" src="images/${p[0]}.${p[0]==='p_silo'||p[0]==='p_aircooler'?'png':'jpg'}" alt="${esc(p[1])}"></div><em>${String(i+1).padStart(2,'0')}</em><div class="tx"><h3>${esc(p[1])}</h3>${p[2]?`<small>${esc(p[2])}</small>`:''}</div></article>`).join('')+`<a class="pc pcta rv" href="#contact"><div><b>Something custom?</b><p>Send us your data sheet — we engineer it, build it and stamp it.</p><span class="btn b1" style="background:#fff;color:var(--blue)">Get a quote →</span></div></a>`;

/* reveal + counters + seal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target)}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.n,s=el.dataset.s||'';const t0=performance.now();
 (function f(t){const k=Math.min(1,(t-t0)/1600);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0);co.unobserve(el)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(el=>co.observe(el));
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$('sealbox').classList.add('go');so.disconnect()}}),{threshold:.4});
so.observe($('sealbox'));

/* contact form */
const f=$('cf'),ok=$('ok');
const TO='agmf1@fahadkgroup.com.sa';
/* Web3Forms access key for agmf1@fahadkgroup.com.sa — paste it between the quotes. Leave empty to use FormSubmit. */
const W3F_KEY='4bbb1590-383b-46b8-9c59-18cb44e9b30f';
f.addEventListener('input',e=>{const m={cName:'eName',cPurpose:'ePurpose',cContact:'eContact'}[e.target.id];if(m)$(m).textContent=''});
f.addEventListener('submit',async e=>{
 e.preventDefault();ok.className='';ok.textContent='';
 const v={name:$('cName').value.trim(),purpose:$('cPurpose').value.trim(),contact:$('cContact').value.trim()};
 let bad=false;
 if(!v.name){$('eName').textContent='Please enter your name.';bad=true}
 if(!v.purpose){$('ePurpose').textContent='Please tell us what your enquiry is about.';bad=true}
 if(!/@|\d{7,}/.test(v.contact.replace(/[\s()+-]/g,''))){$('eContact').textContent='Please enter an email address or phone number.';bad=true}
 if(bad)return;
 const btn=$('sendBtn');btn.disabled=true;btn.textContent='Sending…';
 let sent=false,note='';
 try{
  const r=W3F_KEY
   ?await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({access_key:W3F_KEY,subject:'AGMF website enquiry — '+v.name,from_name:'AGMF website',Name:v.name,Purpose:v.purpose,Contact:v.contact})})
   :await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({Name:v.name,Purpose:v.purpose,Contact:v.contact,_subject:'AGMF website enquiry — '+v.name,_template:'table',_captcha:'false'})});
  const j=await r.json();sent=r.ok&&(j.success===true||j.success==='true');note=String(j.message||'');
  if(!sent)console.warn('FormSubmit:',j);
 }catch(err){sent=false;console.warn('FormSubmit request failed:',err)}
 btn.disabled=false;btn.textContent='Send message →';
 if(sent){ok.className='s';ok.textContent='Thank you, '+v.name+' — your message has been sent to AGMF. We will get back to you soon.';f.reset();return}
 const msg='Name: '+v.name+'\nPurpose: '+v.purpose+'\nContact: '+v.contact;
 ok.className='f';
 ok.innerHTML=(/activat/i.test(note)?'<b>Form setup pending:</b> an activation email has been sent to '+TO+'. Once someone clicks <b>Activate Form</b> in that email, messages will be delivered automatically.<br><br>':'')+(note&&!/activat/i.test(note)?'<small style="opacity:.7">Server said: '+note.replace(/[<>&]/g,'')+'</small><br><br>':'')+'Your message could not be sent from this page. Please email it to <b>'+TO+'</b>:<pre></pre><button type="button" class="btn b2" id="cp">Copy message</button> <a class="btn b1" id="ml">Open email</a>';
 ok.querySelector('pre').textContent=msg;
 $('ml').href='mailto:'+TO+'?subject='+encodeURIComponent('AGMF website enquiry — '+v.name)+'&body='+encodeURIComponent(msg);
 $('cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(msg);$('cp').textContent='Copied ✓'}catch(_){$('cp').textContent='Select and copy the text above'}});
});
}

/* film tabs */
(()=>{const v=document.getElementById('filmV');if(!v)return;document.querySelectorAll('.ftabs button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.ftabs button').forEach(x=>x.setAttribute('aria-selected',x===b?'true':'false'));
 const k=b.dataset.v;v.pause();v.poster='images/poster_'+k+'.jpg';v.src=k+'.mp4';v.load();v.play().catch(()=>{})}))})();

/* certificate viewer */
(()=>{const d=document.getElementById('cv');if(!d)return;const im=document.getElementById('cvImg'),tt=document.getElementById('cvT'),pf=document.getElementById('cvPdf');
 document.querySelectorAll('.cw').forEach(b=>b.addEventListener('click',()=>{im.src=b.dataset.img;im.alt=b.dataset.t+' certificate';tt.textContent=b.dataset.t;pf.href=b.dataset.pdf;
  if(d.showModal)d.showModal();else d.setAttribute('open','')}));
 document.getElementById('cvX').addEventListener('click',()=>d.close?d.close():d.removeAttribute('open'));
 d.addEventListener('click',e=>{if(e.target===d)d.close()})})();
