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
/* Saddle-mounted shell & tube exchanger (TEMA AET), proportions from an AGMF GA drawing */
function hxSaddle(){const g=new THREE.Group();const R=.84,RF=.96,CL=0;
 const white=M(0xF3F5F7,.15,.45),grey=M(0xC9D1D9,.3,.4),nut=M(0x1B2433,.5,.4),blue=M(0x1736E8,.2,.45);
 const X=(m,x)=>{m.rotation.z=-Math.PI/2;m.position.x=x;return m};
 const tube=(r,l,mat,seg=72)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,seg),mat);m.castShadow=true;m.receiveShadow=true;return m};
 const ring=(ro,ri,h,mat)=>{const p=[new THREE.Vector2(ri,-h/2),new THREE.Vector2(ro,-h/2),new THREE.Vector2(ro,h/2),new THREE.Vector2(ri,h/2),new THREE.Vector2(ri,-h/2)];const m=new THREE.Mesh(new THREE.LatheGeometry(p,72),mat);m.castShadow=true;return m};
 const nuts=(n,rb,ys,nr,mat)=>{const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(nr,nr,nr*1.1,6),mat,n*ys.length);const o=new THREE.Object3D();let k=0;for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2;for(const y of ys){o.position.set(Math.cos(a)*rb,y,Math.sin(a)*rb);o.rotation.set(0,-a,0);o.updateMatrix();im.setMatrixAt(k++,o.matrix)}}return im};
 const flange=(x,t)=>{const f=new THREE.Group();f.add(ring(RF,R-.02,t,grey));f.add(nuts(40,R+.06,[-t/2-.02,t/2+.02],.032,nut));X(f,x);g.add(f)};
 // shell, channel, cover, head
 g.add(X(tube(R,6.97,white),4.825));g.add(X(tube(R,.85,white),.655));g.add(X(tube(R,.33,white),8.715));
 [[.17,.12],[1.135,.11],[1.285,.11],[8.37,.12],[8.49,.12]].forEach(([x,t])=>flange(x,t));
 const ts=ring(RF*.985,R-.05,.04,M(0xB9C2CB,.5,.35));X(ts,1.21);g.add(ts);
 const cov=new THREE.Group();cov.add(tube(RF,.11,white,72));cov.add(nuts(40,R+.06,[-.075],.032,nut));X(cov,.055);g.add(cov);
 const hp=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI/2;hp.push(new THREE.Vector2(Math.cos(a)*R+1e-4,Math.sin(a)*.42))}
 const hd=new THREE.Mesh(new THREE.LatheGeometry(hp,72),white);hd.castShadow=true;X(hd,8.88);g.add(hd);
 // nozzles
 const noz=(x,side,r,len,nb)=>{const n=new THREE.Group();const fr=r+Math.min(.1,Math.max(.04,r*.38)),ft=Math.max(.035,r*.22);
  const neck=tube(r,len,white,28);neck.position.y=len/2;n.add(neck);const f=ring(fr,r*.9,ft,grey);f.position.y=len;n.add(f);
  const bl=tube(fr,ft*.9,white,32);bl.position.y=len+ft*.95;n.add(bl);const nn=nuts(nb,r*.9+(fr-r*.9)*.55,[len+ft*1.45],Math.min(.03,(fr-r*.9)*.22),nut);n.add(nn);
  n.position.set(x,side*(R-.02),0);if(side<0)n.rotation.x=Math.PI;g.add(n)};
 noz(.73,1,.162,.3,12);noz(.73,-1,.162,.26,12);noz(7.6,1,.305,.3,20);noz(1.745,-1,.229,.26,16);noz(.37,1,.03,.3,4);noz(8.7,1,.03,.3,4);
 // saddles
 const sad=x=>{const s=new THREE.Group();const top=-R,base=-1.16,hw=.75;const sh=new THREE.Shape();const a0=Math.asin(hw*.82/R);
  sh.moveTo(-hw,base+.04);sh.lineTo(hw,base+.04);sh.lineTo(hw*.86,-Math.cos(a0)*R*1.02);sh.absarc(0,0,R*1.02,-Math.PI/2+a0,-Math.PI/2-a0,true);sh.lineTo(-hw,base+.04);
  const w=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.024,bevelEnabled:false,curveSegments:32}),white);w.castShadow=true;w.rotation.y=Math.PI/2;w.position.x=-.012;s.add(w);
  const bp=new THREE.Mesh(new THREE.BoxGeometry(.28,.05,1.55),white);bp.position.y=base+.025;bp.castShadow=true;s.add(bp);
  for(const z of[-.46,0,.46]){const yt=-Math.sqrt(R*R*1.04-z*z);const rb=new THREE.Mesh(new THREE.BoxGeometry(.24,yt-base,.02),white);rb.position.set(0,base+(yt-base)/2,z);s.add(rb)}
  void top;s.position.x=x;g.add(s)};
 sad(2.6);sad(6.92);
 for(const x of[2.17,6.65]){const l=new THREE.Mesh(new THREE.BoxGeometry(.2,.24,.05),blue);l.position.set(x,R+.09,0);g.add(l)}
 const np=new THREE.Mesh(new THREE.BoxGeometry(.34,.22,.02),M(0xFFC93C,.2,.5));np.position.set(4.4,0,R+.02);g.add(np);
 g.scale.setScalar(.82);g.position.set(-3.81,.2,0);return g}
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
/* Steam superheater: stiffened casing, round-to-square ducts, headers, platform */
function superheater(){const g=new THREE.Group();const LB=3.6,WD=5,H0=.45,H1=6.55,LT=2.75,RR=1.9,CY=(H0+H1)/2;
 const silver=M(0xD7DCE1,.45,.35),sd=M(0xB4BCC5,.45,.4),nav=M(0x1D2B4D,0,.9);
 const box=new THREE.Mesh(new THREE.BoxGeometry(LB,H1-H0,WD),silver);box.position.y=CY;box.castShadow=true;g.add(box);
 for(let y=H0+.4;y<H1-.1;y+=.55)for(const z of[WD/2+.06,-WD/2-.06]){const b=new THREE.Mesh(new THREE.BoxGeometry(LB,.04,.12),sd);b.position.set(0,y,z);g.add(b)}
 for(const x of[-LB/2,LB/2,-LB/6,LB/6])for(const z of[WD/2+.1,-WD/2-.1]){const c=new THREE.Mesh(new THREE.BoxGeometry(.3,H1-H0+.4,.2),sd);c.position.set(x,CY,z);g.add(c)}
 for(const sx of[1,-1]){const N=72,pos=[],idx=[];
  for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);const k=Math.min((WD/2)/Math.abs(ca||1e-6),((H1-H0)/2)/Math.abs(sa||1e-6));
   pos.push(sx*LB/2,CY+sa*k,ca*k,sx*(LB/2+LT),CY+sa*RR,ca*RR)}
  for(let i=0;i<N;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,silver);m.material=m.material.clone();m.material.side=THREE.DoubleSide;m.castShadow=true;g.add(m);
  const f=cyl(RR+.22,.12,sd,72);f.rotation.z=Math.PI/2;f.position.set(sx*(LB/2+LT),CY,0);g.add(f);
  const tp=new THREE.Mesh(new THREE.CircleGeometry(RR+.05,64),nav);tp.rotation.y=sx*Math.PI/2;tp.position.set(sx*(LB/2+LT+.07),CY,0);g.add(tp);
  const mw=cyl(.5,.25,sd,40);mw.rotation.x=Math.PI/2;mw.position.set(sx*(LB/2+LT*.55),CY-.9,(WD/2+RR)/2);g.add(mw);
  const mc=cyl(.62,.08,bolt,40);mc.rotation.x=Math.PI/2;mc.position.set(sx*(LB/2+LT*.55),CY-.9,(WD/2+RR)/2+.16);g.add(mc)}
 for(const x of[-1,1]){const p=cyl(.17,1.1,sd,24);p.position.set(x,H1+.5,1.6);g.add(p);const f=cyl(.32,.08,bolt,24);f.position.set(x,H1+1.05,1.6);g.add(f)}
 const rail=(x0,x1,z0,z1,y)=>{for(const hh of[.55,1.1]){for(const [ax,az,bx,bz] of [[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]]){const len=Math.hypot(bx-ax,bz-az);const r=cyl(.035,len,yel,8);r.rotation.z=Math.PI/2;r.rotation.y=-Math.atan2(bz-az,bx-ax);r.position.set((ax+bx)/2,y+hh,(az+bz)/2);g.add(r)}}};
 rail(-LB/2+.1,LB/2-.1,-WD/2+.1,WD/2-.1,H1);
 for(const z of[-1.9,1.9]){const sk=new THREE.Mesh(new THREE.BoxGeometry(LB+2*LT-.8,.45,.4),dark);sk.position.set(0,.22,z);g.add(sk)}
 return g}
/* Vertical pressure vessel on legs with manway and nozzles */
function vessel(){const g=new THREE.Group();const R=.9,B=1.6,T=5.2;
 const w=M(0xF1F3F6,.2,.45);const sh=cyl(R,T-B,w,64);sh.position.y=(B+T)/2;g.add(sh);
 const hp=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI/2;hp.push(new THREE.Vector2(Math.cos(a)*R+1e-4,Math.sin(a)*R/2))}
 const ht=new THREE.Mesh(new THREE.LatheGeometry(hp,64),w);ht.position.y=T;g.add(ht);const hb=new THREE.Mesh(new THREE.LatheGeometry(hp,64),w);hb.rotation.x=Math.PI;hb.position.y=B;g.add(hb);
 for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;const l=new THREE.Mesh(new THREE.BoxGeometry(.16,B+.4,.16),steelD);l.position.set(Math.cos(a)*(R+.06),(B+.4)/2,Math.sin(a)*(R+.06));g.add(l);
  const bp=new THREE.Mesh(new THREE.BoxGeometry(.34,.04,.34),dark);bp.position.set(Math.cos(a)*(R+.06),.02,Math.sin(a)*(R+.06));g.add(bp)}
 const mw=cyl(.36,.45,w,40);mw.rotation.x=Math.PI/2;mw.position.set(0,2.7,R+.15);g.add(mw);const mf=cyl(.5,.1,bolt,40);mf.rotation.x=Math.PI/2;mf.position.set(0,2.7,R+.42);g.add(mf);
 const dav=new THREE.Mesh(new THREE.TorusGeometry(.35,.03,8,24,Math.PI),yel);dav.position.set(.42,3.05,R+.25);dav.rotation.y=Math.PI/2;g.add(dav);
 for(const [y,a,r] of [[4.4,-1.4,.12],[2.2,-1.4,.12],[3.6,2.2,.16],[4.8,1.0,.1]]){const n=cyl(r,.5,w,20);n.rotation.z=Math.PI/2;n.rotation.y=-a;n.position.set(Math.cos(a)*(R+.22),y,Math.sin(a)*(R+.22));g.add(n);const f=cyl(r*1.7,.07,bolt,20);f.rotation.z=Math.PI/2;f.rotation.y=-a;f.position.set(Math.cos(a)*(R+.47),y,Math.sin(a)*(R+.47));g.add(f)}
 const top=cyl(.12,.5,w,20);top.position.y=T+R/2+.2;g.add(top);const tf=cyl(.22,.07,bolt,20);tf.position.y=T+R/2+.46;g.add(tf);
 for(const s of[-1,1]){const lug=new THREE.Mesh(new THREE.BoxGeometry(.04,.3,.25),yel);lug.position.set(s*.55,T+.3,0);lug.rotation.z=-s*.5;g.add(lug)}
 return g}
/* Flare / vent stack with platforms, ladder cages and flare tip */
function flareStack(){const g=new THREE.Group();const w=M(0xE3E7EB,.35,.38);
 const segs=[[1.0,0,5.5],[.85,5.5,9.5],[.6,9.5,13.5]];
 for(const [r,y0,y1] of segs){const c=cyl(r,y1-y0,w,56);c.position.y=(y0+y1)/2;g.add(c);for(let y=y0+.9;y<y1;y+=1.1){const s=cyl(r+.04,.06,steelD,56);s.position.y=y;g.add(s)}}
 const cone1=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.0,.6,56),w);cone1.position.y=5.5;g.add(cone1);const cone2=new THREE.Mesh(new THREE.CylinderGeometry(.6,.85,.6,56),w);cone2.position.y=9.5;g.add(cone2);
 const tip=cyl(.42,1.2,steelD,32);tip.position.y=14.1;g.add(tip);const tipc=cyl(.62,.25,dark,32);tipc.position.y=14.8;g.add(tipc);
 for(const [y,r] of [[5.2,1.0],[9.2,.85],[13.2,.6]]){const pl=new THREE.Mesh(new THREE.CylinderGeometry(r+.75,r+.75,.08,48,1,false),yel);pl.position.y=y;g.add(pl);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const p=cyl(.03,.9,yel,6);p.position.set(Math.cos(a)*(r+.72),y+.45,Math.sin(a)*(r+.72));g.add(p)}
  const hr=new THREE.Mesh(new THREE.TorusGeometry(r+.72,.04,6,64),yel);hr.rotation.x=Math.PI/2;hr.position.y=y+.9;g.add(hr)}
 for(const dz of[-.22,.22]){const rl=cyl(.035,13,yel,6);rl.position.set(1.12,6.6,dz);g.add(rl)}
 for(let y=.4;y<13;y+=.35){const rg=cyl(.025,.44,yel,6);rg.rotation.x=Math.PI/2;rg.position.set(1.12,y,0);g.add(rg)}
 for(let y=2.5;y<13;y+=.9){const hp=new THREE.Mesh(new THREE.TorusGeometry(.36,.025,6,20,Math.PI),yel);hp.rotation.y=Math.PI/2;hp.position.set(1.12,y,0);hp.rotation.z=0;hp.position.x=1.12+.0;g.add(hp)}
 const base=cyl(1.5,.5,dark,48);base.position.y=-.25;g.add(base);
 for(const y of[2.4,7.2]){const n=cyl(.18,.6,w,20);n.rotation.x=Math.PI/2;n.position.set(0,y,1.0);g.add(n);const cap=cyl(.28,.12,yel,20);cap.rotation.x=Math.PI/2;cap.position.set(0,y,1.32);g.add(cap)}
 return g}
/* hero: every product turns once, then the next one takes the stage */
function carousel(id,list){
 const cv=document.getElementById(id);if(!cv)return;
 let r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){cv.parentElement.querySelector('.hint')?.remove();return}
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.outputEncoding=THREE.sRGBEncoding;
 const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x9fb4cc,.85));
 const d=new THREE.DirectionalLight(0xffffff,.95);d.position.set(-6,12,9);sc.add(d);const d2=new THREE.DirectionalLight(0xfff1cc,.35);d2.position.set(8,3,-6);sc.add(d2);
 const cam=new THREE.PerspectiveCamera(32,1,.1,100);cam.position.set(0,2.6,14);cam.lookAt(0,0,0);
 const piv=new THREE.Group();sc.add(piv);
 const built=list.map(it=>{const o=it.build();const box=new THREE.Box3().setFromObject(o);const c=new THREE.Vector3();box.getCenter(c);const sp=new THREE.Sphere();box.getBoundingSphere(sp);
  const k=(it.fit||8.2)/(2*sp.radius);const w=new THREE.Group();o.position.sub(c);w.add(o);w.userData.k=k;w.scale.setScalar(k);w.visible=false;piv.add(w);return w});
 const lab=document.getElementById('hlabel'),idx=document.getElementById('hidx'),dots=document.getElementById('hdots');
 if(dots)dots.innerHTML=list.map((_,i)=>`<i data-i="${i}"></i>`).join('');
 let cur=-1,turn=0,phase=1,rotY=-.5,rotX=0,vel=0,drag=false,lx=0,ly=0,vis=false,last=0;const SPEED=.0105;
 const go=i=>{cur=(i+list.length)%list.length;rotY=-.55;vel=0;built.forEach((w,j)=>w.visible=j===cur);turn=0;phase=0;
  if(lab){lab.textContent=list[cur].name;lab.parentElement.classList.remove('swap');void lab.offsetWidth;lab.parentElement.classList.add('swap')}
  if(idx)idx.textContent=String(cur+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');
  if(dots)[...dots.children].forEach((e,j)=>e.classList.toggle('on',j===cur))};
 go(0);if(dots)dots.addEventListener('click',e=>{const t=e.target.closest('i');if(t)go(+t.dataset.i)});
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 new ResizeObserver(size).observe(cv);size();
 cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
 cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;vel=dx*.006;rotY+=vel;rotX=Math.max(-.35,Math.min(.45,rotX+(e.clientY-ly)*.004));lx=e.clientX;ly=e.clientY});
 const up=()=>{drag=false;cv.style.cursor='grab'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){last=0;requestAnimationFrame(loop)}}).observe(cv);
 function loop(t){if(!vis)return;const dt=last?Math.min(50,t-last):16;last=t;
  if(!drag){vel*=.95;const step=reduce?0:SPEED*dt/16;rotY+=vel+step;turn+=step}
  phase=Math.min(1,phase+dt/600);
  const w=built[cur];const e=1-Math.pow(1-phase,3);
  if(!reduce&&turn>Math.PI*2-.5){const k=Math.min(1,(turn-(Math.PI*2-.5))/.5);w.userData.s=1-k*k;if(k>=1){go(cur+1);}}else w.userData.s=e;
  const bw=built[cur];bw.scale.setScalar(bw.userData.k*Math.max(.001,bw.userData.s??1));
  piv.rotation.y=rotY;piv.rotation.x=rotX;piv.position.y=reduce?0:Math.sin(t/1400)*.12;r.render(sc,cam);requestAnimationFrame(loop)}
 r.render(sc,cam);
}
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
carousel('c3hx',[{name:'Shell & tube heat exchanger',build:hxSaddle,fit:7.6},{name:'Steam superheater',build:superheater},{name:'Pressure vessel',build:vessel,fit:6.8},{name:'Site-erected storage tank',build:tank},{name:'Flare / vent stack',build:flareStack,fit:7.0}]);
viewer('c3tank',tank,[0,4.6,13],36);
viewer('c3col',()=>{const g=new THREE.Group();const s=flareStack();s.position.y=-7.3;g.add(s);return g},[0,1.2,24],38);
}
}
