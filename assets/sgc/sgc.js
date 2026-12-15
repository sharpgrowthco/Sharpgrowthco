/* Sharp Growth Co. site interactions: GSAP + ScrollTrigger + Lenis. Content is plain HTML; this only adds motion. */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* mobile menu */
const mb=$('#menuBtn'),dr=$('#drawer');
const setMenu=o=>{document.body.classList.toggle('menu',o);dr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);dr.setAttribute('aria-hidden',!o)};
if(mb){mb.addEventListener('click',()=>setMenu(!dr.classList.contains('open')));dr.addEventListener('click',e=>{if(e.target.tagName==='A')setMenu(false)});addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})}

/* nav state + progress */
const nav=$('#nav'),prog=$('.prog'),top=$('.hero,.phero,.solo');let lastY=0;
const onScroll=()=>{const y=scrollY,h=(top?top.offsetHeight:300)-90;
 nav.classList.toggle('solid',y>h);
 nav.classList.toggle('hide',y>h+200&&y>lastY&&!document.body.classList.contains('menu'));lastY=y;
 if(prog)prog.style.transform=`scaleX(${y/(document.documentElement.scrollHeight-innerHeight||1)})`};
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* handwritten "Hello, I'm Jenna": letters write in left to right when scrolled into view */
const hel=$('#hello');
if(hel){const txt=hel.textContent;hel.textContent='';
 [...txt].forEach((ch,i)=>{const s=document.createElement('span');s.className='hl'+(ch===' '?' sp':'');s.setAttribute('aria-hidden','true');s.textContent=ch===' '?'\u00a0':ch;s.style.setProperty('--i',i);hel.append(s)});
 const go=()=>hel.classList.add('write');
 if(reduce||!('IntersectionObserver' in window))go();
 else{hel.classList.add('ready');const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){go();io.disconnect()}},{threshold:.6});io.observe(hel)}}

/* tap pop for location pills */
{const tw=$$('.towns span');tw.forEach(t=>t.addEventListener('click',()=>{const on=!t.classList.contains('on');tw.forEach(x=>x.classList.remove('on'));if(on)t.classList.add('on')}))}

/* back to top */
{const tt=$('#toTop');if(tt){const f=()=>tt.classList.toggle('show',scrollY>innerHeight*.8);addEventListener('scroll',f,{passive:true});f();
 tt.addEventListener('click',()=>{if(window.__lenis)window.__lenis.scrollTo(0,{duration:1.4});else scrollTo({top:0,behavior:reduce?'auto':'smooth'})})}}

/* hero video pause */
const hv=$('#heroVid'),vt=$('#vidToggle');
if(hv){if(reduce){hv.pause();hv.removeAttribute('autoplay')}
 if(vt)vt.addEventListener('click',()=>{if(hv.paused){hv.play();vt.setAttribute('aria-label','Pause background video');vt.innerHTML='<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12"/><rect x="8.5" y="1" width="3.5" height="12"/></svg>'}else{hv.pause();vt.setAttribute('aria-label','Play background video');vt.innerHTML='<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1l9 6-9 6z"/></svg>'}})}

/* contact form */
const form=$('form.apply');
if(form){form.addEventListener('submit',async e=>{
 e.preventDefault();const st=$('#status'),btn=form.querySelector('button[type=submit]');
 if(form.website_hp&&form.website_hp.value)return;
 const d=Object.fromEntries(new FormData(form));
 d.services_interested_in=$$('input[name=svc]:checked').map(i=>i.value).join(', ');delete d.svc;delete d.website_hp;
 if(!d.name||!d.email||!d.message){st.className='status err';st.textContent='Please add your name, email and a short message.';return}
 btn.disabled=true;btn.firstElementChild.textContent='Sending…';
 try{const r=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
  if(!r.ok)throw 0;location.href=form.dataset.next}
 catch(_){st.className='status err';st.textContent='Your message could not be sent from here. Please email SharpGrowthCo@gmail.com directly and I will reply within 1–2 business days.';btn.disabled=false;btn.firstElementChild.textContent='Apply to work together'}
})}

/* FAQ accordion smoothing */
$$('.q').forEach(d=>d.querySelector('summary').addEventListener('click',e=>{
 if(!window.gsap||reduce)return;e.preventDefault();const a=d.querySelector('.a');
 if(d.open){gsap.to(a,{height:0,duration:.45,ease:'power2.inOut',onComplete:()=>{d.open=false;a.style.height=''}})}
 else{d.open=true;gsap.from(a,{height:0,duration:.55,ease:'power2.out',clearProps:'height'})}}));

const loader=$('.loader');
const killLoader=()=>{if(loader)loader.style.display='none'};
let seen=false;try{seen=sessionStorage.getItem('sgc-intro')==='1';sessionStorage.setItem('sgc-intro','1')}catch(_){}

if(!window.gsap){killLoader()}
else{
gsap.registerPlugin(ScrollTrigger);
let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-2**(-10*t))});window.__lenis=lenis;
 lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=a.getAttribute('href');if(t.length<2)return;const el=$(t);if(!el)return;e.preventDefault();lenis?lenis.scrollTo(el,{offset:-70}):el.scrollIntoView({behavior:'smooth'})}));

const splitWords=(el,cls)=>{if(!el)return;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=document.createElement('span');w.className=cls;if(cls==='w'){const i=document.createElement('span');i.textContent=t;w.append(i)}else w.textContent=t;f.append(w)});c.replaceWith(f)}else walk(c)})};walk(el)};

const mm=gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)',()=>{
 const h1=$('h1');splitWords(h1,'w');$$('.split').forEach(el=>splitWords(el,'w'));splitWords($('#fill'),'sw');
 gsap.set('.hero-in',{y:28,opacity:0});gsap.set('h1 .w>span',{yPercent:110});
 const hasPortrait=$('.hero .portrait,.phero .portrait');
 if(hasPortrait){gsap.set(hasPortrait,{clipPath:'inset(100% 0 0 0)'});gsap.set(hasPortrait.querySelector('img'),{scale:1.25})}
 if($('.hero .badge'))gsap.set('.hero .badge',{opacity:0,x:-20});
 if($('.hero-media'))gsap.set('.hero-media',{scale:1.12,opacity:0});
 const tl=gsap.timeline({defaults:{ease:'expo.out'}});
 if(loader&&!seen){
  const mark=$('#mark');const txt=mark.firstChild.textContent;mark.firstChild.replaceWith(...[...txt].map(ch=>{const s=document.createElement('span');s.textContent=ch;return s}));
  tl.from('#mark span',{yPercent:110,duration:1.1,stagger:.035})
    .to('.loader .rule',{scaleX:1,duration:.9,ease:'power3.inOut'},'-=.8')
    .to('.loader',{yPercent:-100,duration:1.1,ease:'expo.inOut',onComplete:killLoader},'+=.15')
    .addLabel('in','-=.55');
 }else{killLoader();tl.addLabel('in',.1)}
 tl.to('h1 .w>span',{yPercent:0,duration:1.3,stagger:.045},'in');
 if(hasPortrait)tl.to(hasPortrait,{clipPath:'inset(0% 0 0 0)',duration:1.5,ease:'expo.inOut'},'in-=.2').to(hasPortrait.querySelector('img'),{scale:1,duration:1.8},'<');
 tl.to('.hero-in',{y:0,opacity:1,duration:1,stagger:.09},'in+=.3');
 if($('.hero .badge'))tl.to('.hero .badge',{opacity:1,x:0,duration:1},'in+=.6');
 if($('.hero-media'))tl.to('.hero-media',{scale:1,opacity:1,duration:2.2,ease:'expo.out'},'in-=.3');
 if($('.hero-media'))gsap.to('.hero-media',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

 if($('#heroImg'))gsap.to('#heroImg',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 if($('#marq')){const mq=gsap.to('#marq',{xPercent:-50,duration:38,ease:'none',repeat:-1});
  ScrollTrigger.create({onUpdate:s=>{const v=Math.min(Math.abs(s.getVelocity())/400,4);gsap.to(mq,{timeScale:(s.direction<0?-1:1)*(1+v),duration:.3,overwrite:true});gsap.to(mq,{timeScale:s.direction<0?-1:1,duration:1.2,delay:.3})}})}
 if($('#fill'))gsap.to('#fill .sw',{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'#fill',start:'top 78%',end:'bottom 45%',scrub:true}});
 ScrollTrigger.batch('.reveal',{start:'top 88%',once:true,onEnter:b=>gsap.from(b,{y:40,opacity:0,duration:1.1,ease:'expo.out',stagger:.08})});
 $$('main h2:not(.split)').forEach(h=>gsap.from(h,{y:50,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}}));
 $$('.split').forEach(h=>gsap.from(h.querySelectorAll('.w>span'),{yPercent:110,duration:1.2,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%',once:true}}));
 $$('.band img,.ph img').forEach(im=>gsap.fromTo(im,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
});

mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)',()=>{
 const track=$('#track');if(!track)return;
 const dist=()=>track.scrollWidth-innerWidth;
 gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.pr-pin',start:'center center',end:()=>'+='+dist(),pin:'.process',scrub:1,invalidateOnRefresh:true,
  onUpdate:s=>$$('.step').forEach((el,i,a)=>el.style.setProperty('--p',Math.max(0,Math.min(1,s.progress*a.length-i))))}});
 return()=>$$('.step').forEach(el=>el.style.removeProperty('--p'));
});
mm.add('(hover:hover) and (pointer:fine) and (prefers-reduced-motion: no-preference)',()=>{
 const f=$('#follow'),list=$('#svList');let move=null;
 if(f&&list){const imgs=$$('#follow img');
  const xTo=gsap.quickTo(f,'x',{duration:.6,ease:'power3'}),yTo=gsap.quickTo(f,'y',{duration:.6,ease:'power3'});
  move=e=>{xTo(e.clientX+40);yTo(e.clientY)};addEventListener('mousemove',move);
  list.addEventListener('mouseenter',()=>gsap.to(f,{opacity:1,scale:1,duration:.5,ease:'expo.out'}));
  list.addEventListener('mouseleave',()=>gsap.to(f,{opacity:0,scale:.85,duration:.4}));
  $$('.sv').forEach(r=>r.addEventListener('mouseenter',()=>imgs.forEach((im,i)=>im.classList.toggle('on',i==r.dataset.i))))}
 $$('.mag').forEach(m=>{const b=m.firstElementChild;m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.35,y:(e.clientY-r.top-r.height/2)*.45,duration:.5,ease:'power3'})});m.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.8,ease:'power3.out'}))});
 return()=>{if(move)removeEventListener('mousemove',move)};
});
mm.add('(prefers-reduced-motion: reduce)',()=>killLoader());
setTimeout(killLoader,6000);
addEventListener('load',()=>ScrollTrigger.refresh());
}
}
/* tap to pop on touch screens */
{const ts=[...document.querySelectorAll('.itile')];ts.forEach(t=>t.addEventListener('click',()=>{const on=!t.classList.contains('on');ts.forEach(x=>x.classList.remove('on'));if(on)t.classList.add('on')}))}
