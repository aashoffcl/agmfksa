/* AGMF website: interactive 3D models (three.js r128) */
{
if(window.THREE){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const M=(c,m=.3,r=.42)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const steel=M(0xDCE2E8,.35,.35),steelD=M(0xA9B3BE,.4,.4),bolt=M(0x1736E8,.2,.45),yel=M(0xFFC93C,.2,.5),cover=M(0xE8ECF0,.15,.55),dark=M(0x5B6677,.3,.5);
const cyl=(r,l,mat,seg=64)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,seg),mat);m.castShadow=true;return m};
const cylX=(r,l,mat,x0,seg=64)=>{const m=cyl(r,l,mat,seg);m.rotation.z=Math.PI/2;m.position.x=x0+l/2;return m};
function ringX(g,x,R,n,len){for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const b=cylX(.07,len,bolt,x-len/2,6);b.position.y=Math.cos(a)*R;b.position.z=Math.sin(a)*R;g.add(b)}}
function hx(){const g=new THREE.Group();g.add(cylX(1,6.6,steel,0));g.add(cylX(1.06,1.5,steel,-1.5));
 for(const x of[0,6.6]){g.add(cylX(1.4,.16,steel,x-.16));g.add(cylX(1.4,.16,steel,x));ringX(g,x,1.27,30,.5)}
 g.add(cylX(1.42,.18,cover,-1.68));ringX(g,-1.6,1.28,30,.4);g.add(cylX(1.06,.7,steel,6.76));
 const hs=new THREE.SphereGeometry(1.06,48,24,0,Math.PI*2,0,Math.PI/2);hs.rotateZ(-Math.PI/2);hs.scale(.55,1,1);const h=new THREE.Mesh(hs,steel);h.position.x=7.46;g.add(h);
 for(const x of[-.75,5.7]){const n=cyl(.28,.8,steel,32);n.position.set(x,1.3,0);g.add(n);const f=cyl(.48,.1,steel,32);f.position.set(x,1.72,0);g.add(f)}
 const np=new THREE.Mesh(new THREE.BoxGeometry(.55,.35,.03),steelD);np.position.set(3.3,.2,1.01);g.add(np);return g}
function stackedHX(){const g=new THREE.Group();const a=hx(),b=hx();b.position.y=2.9;g.add(a,b);
 for(const x of[1.3,5]){for(const z of[-1.18,1.18]){const c=new THREE.Mesh(new THREE.BoxGeometry(.22,5.7,.14),steelD);c.position.set(x,1.2,z);g.add(c)}
  for(const y of[-1.1,1.8]){const bb=new THREE.Mesh(new THREE.BoxGeometry(.24,.22,2.5),steelD);bb.position.set(x,y,0);g.add(bb)}
  const bp=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,2.8),yel);bp.position.set(x,-1.66,0);g.add(bp)}
 for(const x of[1,5.3]){const l=new THREE.Mesh(new THREE.BoxGeometry(.32,.3,.06),yel);l.position.set(x,4.05,0);g.add(l)}
 g.position.set(-2.9,-.6,0);return g}
function tank(){const g=new THREE.Group();const R=3,H=4.2;
 const sh=cyl(R,H,steel,96);sh.position.y=H/2;g.add(sh);
 for(let i=1;i<5;i++){const r=cyl(R+.02,.05,steelD,96);r.position.y=H*i/5;g.add(r)}
 const roof=new THREE.Mesh(new THREE.ConeGeometry(R+.08,.7,96),cover);roof.position.y=H+.35;roof.castShadow=true;g.add(roof);
 const rail=new THREE.Mesh(new THREE.TorusGeometry(R+.02,.035,8,96),yel);rail.rotation.x=Math.PI/2;rail.position.y=H+.45;g.add(rail);
 for(let i=0;i<24;i++){const a=i/24*Math.PI*2;const p=cyl(.03,.45,yel,6);p.position.set(Math.cos(a)*(R+.02),H+.22,Math.sin(a)*(R+.02));g.add(p)}
 const steps=26;for(let i=0;i<steps;i++){const a=-.3+i/steps*1.9,y=.2+i/steps*H;const s=new THREE.Mesh(new THREE.BoxGeometry(.5,.06,.22),yel);s.position.set(Math.cos(a)*(R+.3),y,Math.sin(a)*(R+.3));s.rotation.y=-a;g.add(s)}
 const mw=cyl(.45,.3,steelD,32);mw.rotation.x=Math.PI/2;mw.position.set(0,.9,R+.12);g.add(mw);
 for(const a of[.9,2.4,3.6]){const n=cyl(.18,.6,steelD,24);n.rotation.z=Math.PI/2;n.rotation.y=-a;n.position.set(Math.cos(a)*(R+.25),.6,Math.sin(a)*(R+.25));g.add(n)}
 const base=cyl(R+.35,.12,dark,96);base.position.y=-.06;g.add(base);g.position.y=-2.3;return g}
function column(){const g=new THREE.Group();const R=.85,H=9;
 const sk=cyl(R,1.4,dark,64);sk.position.y=.7;g.add(sk);
 const sh=cyl(R,H,steel,64);sh.position.y=1.4+H/2;g.add(sh);
 for(let i=1;i<6;i++){const r=cyl(R+.02,.04,steelD,64);r.position.y=1.4+H*i/6;g.add(r)}
 const hd=new THREE.Mesh(new THREE.SphereGeometry(R,48,24,0,Math.PI*2,0,Math.PI/2),steel);hd.scale.y=.5;hd.position.y=1.4+H;g.add(hd);
 const top=cyl(.2,.7,steelD,24);top.position.y=1.4+H+.6;g.add(top);
 for(const y of[4.2,7.4,10.2]){const pl=new THREE.Mesh(new THREE.TorusGeometry(R+.45,.05,6,64,Math.PI*1.3),yel);pl.rotation.x=Math.PI/2;pl.position.y=y+.55;g.add(pl);
  const fl=new THREE.Mesh(new THREE.RingGeometry(R+.02,R+.5,48,1,0,Math.PI*1.3),yel);fl.rotation.x=-Math.PI/2;fl.position.y=y;g.add(fl)}
 const lad=new THREE.Mesh(new THREE.BoxGeometry(.06,H-.4,.4),yel);lad.position.set(-R-.25,1.4+H/2,0);g.add(lad);
 for(const [y,a] of [[3,0],[5.6,1.6],[8.6,.4],[2.2,2.6]]){const n=cyl(.15,.6,steelD,20);n.rotation.z=Math.PI/2;n.rotation.y=-a;n.position.set(Math.cos(a)*(R+.25),y,Math.sin(a)*(R+.25));g.add(n);const f2=cyl(.26,.06,bolt,20);f2.rotation.z=Math.PI/2;f2.rotation.y=-a;f2.position.set(Math.cos(a)*(R+.55),y,Math.sin(a)*(R+.55));g.add(f2)}
 g.position.y=-5.4;return g}
function viewer(id,build,camPos,fov){
 const cv=document.getElementById(id);if(!cv)return;
 let r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){cv.parentElement.querySelector('.hint')?.remove();return}
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.outputEncoding=THREE.sRGBEncoding;
 const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x9fb4cc,.85));
 const d=new THREE.DirectionalLight(0xffffff,.95);d.position.set(-6,12,9);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sc.add(d);
 const d2=new THREE.DirectionalLight(0xfff1cc,.35);d2.position.set(8,3,-6);sc.add(d2);
 const obj=build();const piv=new THREE.Group();piv.add(obj);sc.add(piv);
 const cam=new THREE.PerspectiveCamera(fov,1,.1,100);cam.position.set(...camPos);cam.lookAt(0,0,0);
 let rotY=-.5,rotX=0,vel=0,drag=false,lx=0,ly=0,vis=false,t0=0;
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 new ResizeObserver(size).observe(cv);size();
 cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
 cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;vel=dx*.006;rotY+=vel;rotX=Math.max(-.35,Math.min(.45,rotX+(e.clientY-ly)*.004));lx=e.clientX;ly=e.clientY});
 const up=()=>{drag=false;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)requestAnimationFrame(loop)}).observe(cv);
 function loop(t){if(!vis)return;if(!drag){vel*=.95;rotY+=vel+(reduce?0:.0035)}piv.rotation.y=rotY;piv.rotation.x=rotX;
  if(!t0)t0=t;piv.position.y=reduce?0:Math.sin((t-t0)/1400)*.12;r.render(sc,cam);requestAnimationFrame(loop)}
 r.render(sc,cam);
}
viewer('c3hx',stackedHX,[0,4.2,15.5],34);
viewer('c3tank',tank,[0,4.6,13],36);
viewer('c3col',column,[0,0.6,16],38);
}
}
