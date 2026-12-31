
(function(){'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>Array.from(c.querySelectorAll(s));
const page=document.body.dataset.page;const EMAIL='laura@lofypsychology.com',PHONE='(763) 498-4628';
const SN={AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
const PEND={IA:'from 1 July 2027',LA:'from 1 January 2028',NY:'start date not yet set'},NOTM=['CA','HI','MA','NM','OR'];
const status=c=>c==='MN'?'home':NOTM.includes(c)?'no':PEND[c]?'pend':'in';
const msg=c=>{const n=SN[c],s=status(c);return s==='home'?`${n}: my home state. I am licensed here (LP6070) and see clients in person and by telehealth.`:s==='in'?`${n}: yes. PSYPACT is in effect, so I can see you by telehealth while you are located in ${n}.`:s==='pend'?`${n}: not yet. ${n} has passed PSYPACT, but it is not in effect yet (${PEND[c]}).`:`${n}: not at this time. ${n} is not a PSYPACT member, so I am unable to offer telehealth there.`};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2600)};
/* header & nav */
const hamb=$('#hamb'),nav=$('#nav');const close=()=>{nav.classList.remove('open');hamb.setAttribute('aria-expanded','false');document.body.style.overflow='';document.body.classList.remove('menu-open')};
const setTop=()=>{const b=$('#header').getBoundingClientRect().bottom;document.documentElement.style.setProperty('--navtop',Math.max(0,Math.round(b))+'px')};addEventListener('resize',()=>{if(nav.classList.contains('open'))setTop()});addEventListener('scroll',()=>{if(nav.classList.contains('open'))setTop()},{passive:true});
const more=$('#navmore');const chkMore=()=>{if(!more)return;nav.classList.toggle('can-more',nav.scrollTop+nav.clientHeight<nav.scrollHeight-24)};
const openMenu=o=>{setTop();nav.classList.toggle('open',o);hamb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';document.body.classList.toggle('menu-open',o);if(o){nav.scrollTop=0;setTimeout(chkMore,60);const c=$('#navclose');c&&c.focus({preventScroll:true})}else hamb.focus({preventScroll:true})};
hamb.addEventListener('click',()=>openMenu(!nav.classList.contains('open')));const nc=$('#navclose');nc&&nc.addEventListener('click',()=>openMenu(false));
nav.addEventListener('scroll',chkMore,{passive:true});more&&more.addEventListener('click',()=>nav.scrollBy({top:nav.clientHeight*.6,behavior:'smooth'}));
$$('.dd-btn').forEach(b=>b.addEventListener('click',()=>setTimeout(chkMore,250)));
$$('.dd-btn').forEach(b=>b.addEventListener('click',e=>{const li=b.parentElement,o=!li.classList.contains('open');$$('.has-dd').forEach(x=>{if(x!==li){x.classList.remove('open');$('.dd-btn',x).setAttribute('aria-expanded','false')}});li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}));
document.addEventListener('click',e=>{if(matchMedia('(max-width:1199px)').matches)return;if(!e.target.closest('.has-dd'))$$('.has-dd').forEach(x=>{x.classList.remove('open');$('.dd-btn',x).setAttribute('aria-expanded','false')})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();$$('.has-dd').forEach(x=>x.classList.remove('open'))}});
$$('.nav a').forEach(a=>a.addEventListener('click',()=>{if(a.getAttribute('href').includes('#'))close()}));
addEventListener('scroll',()=>{const y=scrollY;$('#header').classList.toggle('scrolled',y>10);$('#totop').classList.toggle('show',y>700)},{passive:true});
const dm=$('#dock-more');if(dm)dm.addEventListener('click',()=>{const o=!nav.classList.contains('open');nav.classList.toggle('open',o);hamb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)scrollTo({top:0})});
$('#totop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
/* review mode & text size */
const rv=$('#reviewbtn');const setR=on=>{document.body.classList.toggle('review',on);rv.setAttribute('aria-pressed',on);try{localStorage.setItem('lofyReview',on?'1':'0')}catch(e){}};
rv.addEventListener('click',()=>{const on=!document.body.classList.contains('review');setR(on);toast(on?'Review notes shown: yellow notes mark what Dr. Laura will write':'Review notes hidden')});
try{setR(localStorage.getItem('lofyReview')==='1')}catch(e){}
let fs=1;try{fs=+localStorage.getItem('lofyFs')||1}catch(e){}
const setFs=v=>{fs=Math.min(1.3,Math.max(.9,Math.round(v*100)/100));document.documentElement.style.setProperty('--fs',fs);try{localStorage.setItem('lofyFs',fs)}catch(e){}};setFs(fs);
$$('[data-fs]').forEach(b=>b.addEventListener('click',()=>{const d=b.dataset.fs;setFs(d==='0'?1:fs+(+d));toast('Text size '+Math.round(fs*100)+'%')}));
$$('.year').forEach(y=>y.textContent=Math.max(2027,new Date().getFullYear()));
/* reveal */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(e=>io.observe(e))}else $$('.rv').forEach(e=>e.classList.add('in'));
/* mobile: open the menu group for the current page */
if(matchMedia('(max-width:1199px)').matches){const a=$('.has-dd.active');if(a){a.classList.add('open');$('.dd-btn',a).setAttribute('aria-expanded','true')}}
/* footer accordions: open on desktop, collapsible on phones */
const fmq=matchMedia('(max-width:760px)');const fset=()=>$$('.fcol').forEach(d=>{d.open=!fmq.matches});fset();fmq.addEventListener?fmq.addEventListener('change',fset):fmq.addListener(fset);
$$('.fcol summary').forEach(s=>s.addEventListener('click',e=>{if(!fmq.matches)e.preventDefault()}));
/* insurance logo carousel (phones) */
$$('.logos-wrap').forEach(w=>{const tr=$('.logos',w),items=$$('span',tr),dots=$('.logos-dots',w),prev=$('.prev',w),next=$('.next',w);if(!tr||!dots)return;
 const per=()=>Math.max(1,Math.round(tr.clientWidth/(items[0].getBoundingClientRect().width+12)));
 const pages=()=>Math.max(1,Math.ceil(items.length/per()));
 const build=()=>{dots.innerHTML='';for(let i=0;i<pages();i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show logos '+(i+1)+' of '+pages());b.addEventListener('click',()=>go(i));dots.appendChild(b)}upd()};
 const cur=()=>Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));
 const go=i=>{i=Math.max(0,Math.min(pages()-1,i));tr.scrollTo({left:i*tr.clientWidth+i*0,behavior:'smooth'})};
 const upd=()=>{const c=Math.min(cur(),pages()-1);$$('button',dots).forEach((b,i)=>b.setAttribute('aria-current',i===c));if(prev)prev.disabled=tr.scrollLeft<=4;if(next)next.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4};
 prev&&prev.addEventListener('click',()=>go(cur()-1));next&&next.addEventListener('click',()=>go(cur()+1));
 tr.addEventListener('scroll',()=>{clearTimeout(tr._t);tr._t=setTimeout(upd,60)},{passive:true});addEventListener('resize',build);build();
 let auto=setInterval(()=>{if(!fmq.matches||document.hidden)return;const c=cur();go(c+1>=pages()?0:c+1)},3500);['touchstart','pointerdown','focusin'].forEach(ev=>tr.addEventListener(ev,()=>{clearInterval(auto)},{passive:true}))});
/* page features */
if($('#stsel')){const info=$('.mapinfo')||{},sel=$('#stsel'),res=$('#stres');
 const show=c=>{$$('.usmap button').forEach(b=>b.classList.toggle('sel',b.dataset.st===c));info.textContent=msg(c);sel.value=c;const s=status(c);res.className='result show'+(s==='pend'?' warn':s==='no'?' no':'');res.innerHTML=msg(c)+(s==='in'||s==='home'?' <a href="contact.html?type=meet">Book a free meet and greet</a>.':'')};
 $$('.usmap button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.st)));sel.addEventListener('change',()=>sel.value&&show(sel.value))}
if(page==='fees'){const s=$('#plansel'),r=$('#planres');s.addEventListener('change',()=>{const v=s.value;let m,c='result show';if(!v){r.className='result';return}
 if(v==='medicare'){m='<b>Medicare:</b> Medicare is not accepted at this time. Please get in touch and I can suggest options.';c+=' no'}
 else if(v==='self')m='<b>Paying yourself:</b> therapy sessions are $200 for 60 minutes, psychological evaluations are $250 per hour, and pre-adoption evaluations are a flat fee of $1,800 for two parents or $1,000 for one parent. You will receive a Good Faith Estimate before your first appointment.';
 else if(v==='other'){m='<b>Plan not listed:</b> superbills can be provided, so you can submit your sessions to your insurer for out-of-network reimbursement.';c+=' warn'}
 else m=`<b>${v}:</b> Lofy Psychology is in-network with this plan. Please check your outpatient mental health benefits, copay and deductible with your insurer.`;
 r.className=c;r.innerHTML=m+' <a href="contact.html?type=new">Contact me</a>.'})}
if(page==='resources'){const btns=$$('[data-f]');btns.forEach(b=>b.addEventListener('click',()=>{btns.forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;$$('#reslist [data-a]').forEach(c=>c.style.display=(f==='all'||c.dataset.a===f)?'':'none')}));
 $$('[data-dl]').forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.title;const html=`<!doctype html><meta charset="utf-8"><title>${t}</title><body style="font-family:Arial,sans-serif;max-width:680px;margin:40px auto;color:#363B47;line-height:1.7"><p style="color:#0B6FB3;letter-spacing:.15em;font:700 12px Arial">LOFY PSYCHOLOGY · ${b.dataset.aud.toUpperCase()}</p><h1 style="color:#211D5E;font-weight:300">${t}</h1><p>${b.dataset.desc}</p><p><i>Sample handout for the website prototype. Dr. Laura Lofy’s own handout will replace this file.</i></p><hr><p style="font-size:13px">Laura J. Lofy, PhD, LP · ${PHONE} · ${EMAIL}<br>For general education only; not a substitute for professional care. In crisis, call or text 988.</p></body>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=t.replace(/[^a-z0-9]+/gi,'-').toLowerCase()+'.html';document.body.appendChild(a);a.click();a.remove();toast('Sample handout downloaded')}))}
if(page==='faq'){const q=$('#faqq');q.addEventListener('input',()=>{const t=q.value.trim().toLowerCase();let n=0;$$('#faqlist details').forEach(d=>{const hit=!t||d.textContent.toLowerCase().includes(t);d.style.display=hit?'':'none';if(hit)n++;d.open=!!t&&hit});$$('.faq-group').forEach(g=>g.style.display=$$('details',g).some(d=>d.style.display!=='none')?'':'none');$('#faqnone').style.display=n?'none':''})}
if(page==='who-i-help'&&'IntersectionObserver' in window){const links=$$('.subnav a');const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.dataset.sec===e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});$$('.who').forEach(w=>so.observe(w))}
if(page==='contact'){const dow=new Date().getDay();$$('.hours tr').forEach(r=>{if(+r.dataset.d===dow)r.classList.add('today')});const f=$('#cform'),t=$('#ctype'),st=$('#cstate'),sm=$('#cstatemsg');st.value='MN';
 const ty=new URLSearchParams(location.search).get('type');if(ty&&$(`#ctype option[value="${ty}"]`))t.value=ty;
 $$('.way[data-type]').forEach(w=>w.addEventListener('click',()=>{t.value=w.dataset.type}));const upd=()=>{const c=st.value;if(c==='MN'){sm.className='result';return}const s=status(c);sm.className='result show'+(s==='in'?'':s==='pend'?' warn':' no');sm.innerHTML=msg(c)+' In-person sessions are always available in St. Louis Park.'};st.addEventListener('change',upd);
 const fld=id=>$('#'+id).closest('.field');
 const check=()=>{let ok=true;const v=(id,cond)=>{const g=cond($('#'+id));fld(id).classList.toggle('err',!g);if(!g)ok=false};v('cname',e=>e.value.trim().length>1);v('cemail',e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.value.trim()));v('cmsg',e=>e.value.trim().length>3);v('cack',e=>e.checked);return ok};
 $$('input,textarea',f).forEach(e=>e.addEventListener('input',()=>{const fl=e.id&&fld(e.id);if(fl&&fl.classList.contains('err'))check()}));
 f.addEventListener('submit',e=>{e.preventDefault();if(!check()){const x=$('.field.err input,.field.err textarea',f);x&&x.focus();toast('Please check the highlighted fields');return}
  const d=new FormData(f),tl=t.options[t.selectedIndex].text;const body=`${tl}\n\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')||'-'}\nState: ${SN[d.get('state')]}\nSupport for: ${d.get('who')}\nSession type: ${d.get('mode')}\nInsurance: ${d.get('insurance')||'-'}\nBest way to reach me: ${d.get('pref')}\n\n${d.get('message')}`;
  $('#cmailto').href=`mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry: '+tl)}&body=${encodeURIComponent(body)}`;f.style.display='none';const s=$('#csuccess');s.classList.add('show');s.focus()});
 $('#cagain').addEventListener('click',()=>{f.reset();st.value='MN';f.style.display='';$('#csuccess').classList.remove('show');upd()})}
})();

/* first-screen fit: measure banner + top bar + header */
(function(){const r=document.documentElement;const f=()=>{let h=0;['.proto','.topbar','.header'].forEach(s=>{const e=document.querySelector(s);if(e&&getComputedStyle(e).display!=='none')h+=e.offsetHeight});r.style.setProperty('--chrome',h+'px')};f();addEventListener('resize',f);addEventListener('load',f)})();
