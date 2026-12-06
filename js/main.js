// Short helpers: $(selector) finds one element, $$(selector) finds all
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Build the Skills and Career Goals cards from the lists in projects.js
function renderSkills(){$('#skillGrid').innerHTML=SKILLS.map(g=>`<div class="glass reveal"><i class="fa-solid ${g.i}"></i><h4>${g.h}</h4><div class="skill-tags">${g.s.map(([n,l])=>`<span class="tag">${n}${l?` · ${l}`:''}</span>`).join('')}</div></div>`).join('');
$('#goalGrid').innerHTML=GOALS.map(g=>`<div class="glass reveal"><i class="fa-solid fa-bullseye"></i><p>${g}</p></div>`).join('')}
// Build the project cards. The filter argument decides which category is shown
function renderProjects(f='all'){$('#projectGrid').innerHTML=PROJECTS.map((p,i)=>({p,i})).filter(({p})=>f==='all'||p.c===f).map(({p,i})=>`<article class="glass pcard"><div class="pimg" style="background:linear-gradient(135deg,${p.g})"><i class="fa-solid ${p.i}" style="color:#fff;margin:0"></i></div><div class="pbody"><span class="tag ${p.c[0]==='S'?'sample':''}">${p.c==='Sample / Concept'?'SAMPLE / CONCEPT':p.c}</span><h4>${p.t}</h4><p class="muted">${p.d}</p><div>${p.tech.map(t=>`<span class="tag">${t}</span>`).join('')}</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;"><button class="btn" data-i="${i}">View Details</button>${p.url?`<a class="btn" href="${p.url}" target="_blank" rel="noopener">Live Demo</a>`:''}</div></div></article>`).join('')}
// PROJECT POPUP: fills in the details of the clicked project and shows it
const modal=$('#modal');let last;
function openModal(i){const p=PROJECTS[i];last=document.activeElement;$('#mCat').textContent=p.c==='Sample / Concept'?'SAMPLE / CONCEPT — not a completed project':p.c;$('#mTitle').textContent=p.t;$('#mDesc').textContent=p.d;$('#mList').innerHTML=p.f.map(x=>`<li>${x}</li>`).join('');$('#mTech').textContent='Technologies: '+p.tech.join(', ');modal.hidden=false;$('#mClose').focus()}
// Close the popup and return focus to the button that opened it (good for keyboard users)
function closeModal(){modal.hidden=true;last&&last.focus()}
// NAVIGATION: mobile menu, active link highlight, scroll bar and back-to-top button
function initNav(){const burger=$('#burger'),menu=$('#menu');
// Open/close the mobile menu when the burger button is clicked
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
// Close the mobile menu after a link is clicked
$$('#menu a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
// List of sections, used to work out which one is on screen
const secs=$$('#menu a').map(a=>$(a.getAttribute('href')));
// On every scroll: update progress bar, show/hide back-to-top, highlight the current menu link
addEventListener('scroll',()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
$('#progress').style.width=(y/h*100)+'%';$('#top').classList.toggle('show',y>600);
let cur=secs[0];secs.forEach(s=>{if(s.offsetTop-140<=y)cur=s});
$$('#menu a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur.id))},{passive:true});
// Smoothly scroll to the top
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'})}
// CUSTOM CURSOR: the circle follows the mouse and grows over links/buttons
function initCursor(){const c=$('#cursor');addEventListener('pointermove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';c.classList.toggle('big',!!e.target.closest('a,button,.chip'))})}
// START HERE: runs when the page has loaded and switches everything on
document.addEventListener('DOMContentLoaded',()=>{
// Write the current year in the footer automatically
$('#year').textContent=new Date().getFullYear();
// Create the cards and set up the navigation
renderSkills();renderProjects();initNav();initCursor();
// Clicking "View Details" on a card opens the popup
$('#projectGrid').onclick=e=>{const b=e.target.closest('[data-i]');if(b)openModal(b.dataset.i)};
// Filter buttons: highlight the clicked one and re-draw the projects
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('active'));c.classList.add('active');renderProjects(c.dataset.f)});
// Close popup with the X, by clicking outside, or with the Escape key
$('#mClose').onclick=closeModal;modal.onclick=e=>{if(e.target===modal)closeModal()};addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal()});
// Start the 3D background and animations (try/catch so the site still works if they fail)
try{initScene()}catch(e){console.warn('3D scene unavailable',e)}
try{initAnimations()}catch(e){console.warn('Animations unavailable',e)}
// Hide the loading screen after 0.7 seconds
setTimeout(()=>$('#loader').classList.add('done'),700)});
