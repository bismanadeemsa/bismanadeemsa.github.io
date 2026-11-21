// 3D BACKGROUND (Three.js): moving dots joined by lines when they are close, plus a spinning wireframe shape
function initScene(){
// Find the canvas element; stop if Three.js did not load
const cv=document.getElementById('scene');if(!cv||!window.THREE)return;
// Reduced-motion setting: dots stay still if enabled
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Fewer dots on phones so it stays smooth. N = number of dots, D = max distance for a line
const mobile=innerWidth<820,N=mobile?45:110,D=mobile?110:140;
// Renderer: draws the scene onto the canvas (pixel ratio capped for speed)
const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:!mobile});r.setPixelRatio(Math.min(devicePixelRatio,1.5));
// Scene + camera (the "viewpoint")
const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,1,1000);cam.position.z=300;
// Create random start positions and speeds for each dot (LX/LY = how far dots may wander)
let LX=190*innerWidth/innerHeight;const LY=175,pos=[],vel=[];for(let i=0;i<N;i++){pos.push((Math.random()-.5)*2*LX,(Math.random()-.5)*2*LY,(Math.random()-.5)*150);vel.push((Math.random()-.5)*.25,(Math.random()-.5)*.25,0)}
// Put the dots into a geometry and add them to the scene
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));
s.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0x38BDF8,size:3})));
// Geometry for the connecting lines (filled every frame in draw())
const lg=new THREE.BufferGeometry(),max=N*N;lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(max*6),3));
s.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x8B5CF6,transparent:true,opacity:.35})));
// The purple wireframe shape; it fades out when you scroll down
const ico=new THREE.Mesh(new THREE.IcosahedronGeometry(60,1),new THREE.MeshBasicMaterial({color:0x8B5CF6,wireframe:true,transparent:true}));ico.position.x=mobile?0:150;s.add(ico);
// Remember mouse position so the camera can move slightly with it
const m={x:0,y:0};addEventListener('pointermove',e=>{m.x=e.clientX/innerWidth-.5;m.y=e.clientY/innerHeight-.5});
// Keep the canvas and camera correct when the window is resized
function size(){const w=cv.clientWidth,h=cv.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;LX=190*cam.aspect;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
// Pause drawing when the canvas is not visible
let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
// Each frame: move the dots, bounce at the edges, then connect nearby dots with lines
function draw(){const p=pg.attributes.position.array;
for(let i=0;i<N;i++){for(let k=0;k<2;k++){p[i*3+k]+=vel[i*3+k];const lim=k?LY:LX;if(Math.abs(p[i*3+k])>lim)vel[i*3+k]*=-1}}
pg.attributes.position.needsUpdate=true;
// Check every pair of dots; if close enough, add a line between them
const l=lg.attributes.position.array;let c=0;
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const dx=p[i*3]-p[j*3],dy=p[i*3+1]-p[j*3+1],dz=p[i*3+2]-p[j*3+2];
if(dx*dx+dy*dy+dz*dz<D*D){l.set([p[i*3],p[i*3+1],p[i*3+2],p[j*3],p[j*3+1],p[j*3+2]],c);c+=6}}
lg.setDrawRange(0,c/3);lg.attributes.position.needsUpdate=true}
// Animation loop: runs about 60 times per second
function loop(){requestAnimationFrame(loop);if(!on||document.hidden)return;
const fade=Math.max(0,1-scrollY/(innerHeight*.8));ico.material.opacity=fade;ico.visible=fade>0;ico.rotation.x+=.004;ico.rotation.y+=.006;cam.position.x+=(m.x*60-cam.position.x)*.05;cam.position.y+=(-m.y*40-cam.position.y)*.05;cam.lookAt(0,0,0);
if(!reduce)draw();r.render(s,cam)}
// Start the loop
loop()}
