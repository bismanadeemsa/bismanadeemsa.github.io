// ANIMATIONS: entrance effects (GSAP) and 3D tilt. Called once from main.js
function initAnimations(){
// Check if the visitor asked for less motion (then we skip animations)
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Only run animations if GSAP loaded successfully
if(window.gsap&&window.ScrollTrigger&&!reduce){gsap.registerPlugin(ScrollTrigger);
// Hero text slides up one line at a time
gsap.from('.hero-text > *',{y:40,opacity:0,stagger:.12,duration:.9,delay:.4});
// Hero cards slide in from the right
gsap.from('.hero-cards .glass',{x:60,opacity:0,stagger:.15,duration:.9,delay:.7});
// Every other section: when it scrolls into view, heading/text slide up, then cards slide in from the right
gsap.utils.toArray('section.wrap').forEach(sec=>{
const tl=gsap.timeline({scrollTrigger:{trigger:sec,start:'top 75%',once:true}});
tl.from(sec.querySelectorAll('.title, .two > div:first-child, .filters'),{y:40,opacity:0,stagger:.12,duration:.9,clearProps:'transform,opacity'});
tl.from(sec.querySelectorAll('.glass, .chip'),{x:60,opacity:0,stagger:.12,duration:.9,clearProps:'transform,opacity'},'-=0.6');});
}
// 3D TILT: on mouse move, rotate the card toward the mouse; reset when the mouse leaves
if(!reduce&&matchMedia('(pointer:fine)').matches)document.querySelectorAll('.tilt').forEach(c=>{
c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform=`rotateY(${x*18}deg) rotateX(${-y*18}deg) translateZ(10px)`});
c.addEventListener('pointerleave',()=>c.style.transform='')});}
