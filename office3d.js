/* Dein Chefbüro in 3D: Penthouse über der Stadt, mit dem Team, das live an den Plätzen arbeitet.
   Nutzt three.js (Datei three.min.js), setzt chefRoom() aus app.js ein und fällt bei Fehlern auf die alte Zeichnung zurück. */
(()=>{
"use strict";
const T=window.THREE;
const alt=typeof chefRoom==="function"?chefRoom:()=>{};
if(!T||!T.WebGLRenderer){return}

/* ---------- kleine Helfer ---------- */
const rnd=(s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(11);
const rr=(a,b)=>a+(b-a)*rnd();
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.6,metalness:0,...o});
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const smooth=x=>x*x*(3-2*x);
function ctex(w,h,fn,rep){const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");fn(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}t.userData={g,w,h};return t}
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const glow=(c,col=1.7)=>new T.MeshBasicMaterial({map:c,color:new T.Color(col,col,col),toneMapped:false});

let R=null,failed=false,lastSig="",lastPlan="";

/* ---------- Welt bauen ---------- */
function build(host){
 host.innerHTML=`<div class="b3"><canvas class="b3c" aria-label="Dein Chefbüro in 3D. Ziehen zum Umsehen, Personen antippen."></canvas><div class="b3t" hidden></div><div class="b3i"><b>Dein Chefbüro</b><span>ziehen = umsehen</span></div></div>
 <div class="b3row"><button data-cam="over">Überblick</button><button data-cam="desk">Schreibtisch</button><button data-cam="team">Team</button><button data-cam="lounge">Lounge</button><button data-cam="city">Stadt</button></div>`;
 if(!document.getElementById("b3css")){const s=document.createElement("style");s.id="b3css";s.textContent=`
 #chef{background:#0b0914}.b3{position:relative;height:clamp(300px,64vw,560px)}.b3c{display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;outline:0}.b3c:active{cursor:grabbing}
 .b3i{position:absolute;left:10px;top:8px;display:flex;flex-direction:column;pointer-events:none;text-shadow:0 1px 6px #000}.b3i b{font-size:15px}.b3i span{font-size:12px;color:#b9c8d4}
 .b3t{position:absolute;pointer-events:none;background:#0b1117ee;border:1px solid #3fd0b0;border-radius:10px;padding:4px 10px;font-size:13px;white-space:nowrap;transform:translate(-50%,-130%);z-index:2}.b3t small{display:block;color:#8fb4c2}
 .b3row{display:flex;gap:6px;padding:8px;overflow-x:auto;scrollbar-width:none;background:#121a22}.b3row button{flex:1 0 auto;min-height:40px;font-size:13px;border-radius:20px;padding:4px 14px}.b3row button.on{background:var(--acc);border-color:var(--acc);color:#06201a}`;document.head.appendChild(s)}
 const cv=host.querySelector("canvas"),tip=host.querySelector(".b3t");
 const W={host,cv,tip,t:0,people:[],anims:[],tex:{},quality:2};
 const ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"});
 ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=.95;
 const scene=new T.Scene();scene.fog=new T.FogExp2(0x1b1236,.0072);
 const camera=new T.PerspectiveCamera(42,2,.1,400);
 Object.assign(W,{ren,scene,camera});

 /* Himmel, Mond, Sterne */
 scene.background=ctex(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#05030f");gr.addColorStop(.45,"#1c1245");gr.addColorStop(.8,"#5a2a6e");gr.addColorStop(1,"#d9608a");g.fillStyle=gr;g.fillRect(0,0,w,h)});
 {const p=[],n=500;for(let i=0;i<n;i++){const a=rr(-1.2,1.2)+Math.PI*1.5,e=rr(.18,1.1),r=190;p.push(Math.cos(a)*Math.cos(e)*r*1.2,Math.sin(e)*r*.8+8,Math.sin(a)*Math.cos(e)*r)}
  const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));const st=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.9,sizeAttenuation:false,fog:false,transparent:true,opacity:.85}));scene.add(st);W.stars=st}
 const moonT=ctex(256,256,(g,w,h)=>{const r=g.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);r.addColorStop(0,"#fffdf0");r.addColorStop(.3,"#fff6d8");r.addColorStop(.32,"#ffe9b080");r.addColorStop(1,"#0000");g.fillStyle=r;g.fillRect(0,0,w,h)});
 const moon=new T.Sprite(new T.SpriteMaterial({map:moonT,fog:false,color:new T.Color(2,2,1.8),toneMapped:false}));moon.scale.set(50,50,1);moon.position.set(-38,48,-120);scene.add(moon);

 /* Skyline */
 const winT=ctex(128,256,(g,w,h)=>{g.fillStyle="#0b0a1c";g.fillRect(0,0,w,h);for(let y=6;y<h-4;y+=16)for(let x=6;x<w-4;x+=14){const r=rnd();if(r<.5)continue;g.fillStyle=r<.8?"#ffd68a":r<.93?"#9fd8ff":"#ff9ad0";g.globalAlpha=.55+rnd()*.45;g.fillRect(x,y,7,9)}g.globalAlpha=1},[1,1]);
 winT.wrapS=winT.wrapT=T.RepeatWrapping;
 const sky=new T.Group();scene.add(sky);const blink=[];
 for(let i=0;i<110;i++){const w=rr(7,17),h=rr(16,72)*(1+Math.abs(i%7-3)*.05),d=rr(6,12),x=rr(-170,170),z=-rr(34,135);
  const geo=new T.BoxGeometry(w,h,d);const uv=geo.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*w/7,uv.getY(k)*h/12);
  const b=new T.Mesh(geo,new T.MeshBasicMaterial({map:winT,color:new T.Color().setHSL(.68+rnd()*.1,.35,.55+rnd()*.25)}));b.position.set(x,h/2-1,z);sky.add(b);
  if(h>26&&rnd()<.7){const l=new T.Mesh(new T.SphereGeometry(.35,8,6),new T.MeshBasicMaterial({color:new T.Color(3,.2,.2),toneMapped:false}));l.position.set(x,h-.6,z);sky.add(l);blink.push(l)}}
 W.blink=blink;
 const plane=new T.Mesh(new T.SphereGeometry(.28,8,6),new T.MeshBasicMaterial({color:new T.Color(2.6,2.6,2.6),toneMapped:false}));plane.position.set(-80,40,-60);scene.add(plane);W.plane=plane;

 /* Boden, Wände */
 const floorT=ctex(1024,1024,(g,w,h)=>{const pw=w/8;for(let r=0;r<8;r++)for(let c=-1;c<9;c++){const o=(r%2)*pw*.5;const l=34+rnd()*10;g.fillStyle=`hsl(${22+rnd()*8},${26+rnd()*10}%,${l-4}%)`;g.fillRect(c*pw+o,r*h/8,pw-2,h/8-2);g.fillStyle="#0002";for(let k=0;k<4;k++)g.fillRect(c*pw+o+rnd()*pw,r*h/8+rnd()*h/8,rnd()*40,1.5)}},[3,2.2]);
 const floor=new T.Mesh(new T.PlaneGeometry(24,18),M(0x9a8f8a,{map:floorT,roughness:.38}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,0);floor.receiveShadow=true;scene.add(floor);
 const wallM=M(0x2a2342,{roughness:.9});
 const wl=new T.Mesh(new T.PlaneGeometry(18,10),wallM);wl.rotation.y=Math.PI/2;wl.position.set(-12,5,0);wl.receiveShadow=true;scene.add(wl);
 const wr=new T.Mesh(new T.PlaneGeometry(18,10),M(0x23364a,{roughness:.9}));wr.rotation.y=-Math.PI/2;wr.position.set(12,5,0);wr.receiveShadow=true;scene.add(wr);
 const metal=M(0x12121c,{roughness:.35,metalness:.6});
 const bx=(w,h,d,m,x,y,z,par,cast=true)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;(par||scene).add(o);return o};
 /* Fensterfront */
 for(let x=-12;x<=12;x+=4)bx(.22,5.2,.3,metal,x,2.6,-9);
 bx(24,.25,.3,metal,0,5.1,-9);bx(24,.5,.3,metal,0,.25,-9);bx(24,.1,.3,metal,0,2.4,-9);
 bx(24,.15,.15,metal,0,5.22,-8.9,null,false);bx(24.3,5,.4,wallM,0,7.75,-9,null,false);
 const glass=new T.Mesh(new T.PlaneGeometry(24,5),new T.MeshBasicMaterial({color:0x7aa8ff,transparent:true,opacity:.06,depthWrite:false}));glass.position.set(0,2.6,-9);scene.add(glass);
 /* Sockelleisten */
 bx(.1,.25,18,M(0x111018),-11.95,.13,0,null,false);bx(.1,.25,18,M(0x111018),11.95,.13,0,null,false);
 /* Teppiche */
 const rugBoss=new T.Mesh(new T.PlaneGeometry(9,6),new T.MeshStandardMaterial({roughness:1,map:ctex(512,340,(g,w,h)=>{g.fillStyle="#0f4a52";g.fillRect(0,0,w,h);g.strokeStyle="#e8b650";g.lineWidth=10;g.strokeRect(14,14,w-28,h-28);g.strokeStyle="#e8b65088";g.lineWidth=3;g.strokeRect(32,32,w-64,h-64);g.fillStyle="#e8b65030";g.beginPath();g.ellipse(w/2,h/2,120,70,0,0,7);g.fill();g.fillStyle="#e8b650";g.font="900 54px system-ui";g.textAlign="center";g.fillText("0 €",w/2,h/2+18)})}));
 rugBoss.rotation.x=-Math.PI/2;rugBoss.position.set(-5.2,.02,-3.6);rugBoss.receiveShadow=true;scene.add(rugBoss);
 const rugLounge=new T.Mesh(new T.CircleGeometry(2.9,48),M(0x7a2f52,{roughness:1}));rugLounge.rotation.x=-Math.PI/2;rugLounge.position.set(-8,.02,2.6);rugLounge.receiveShadow=true;scene.add(rugLounge);
 const rl2=new T.Mesh(new T.RingGeometry(2.3,2.6,48),M(0xf0c36a,{roughness:1}));rl2.rotation.x=-Math.PI/2;rl2.position.set(-8,.025,2.6);scene.add(rl2);

 /* ---------- Beleuchtung ---------- */
 scene.add(new T.HemisphereLight(0x8fa0ff,0x4a3550,.7));
 const moonL=new T.DirectionalLight(0xaec0ff,1.6);moonL.position.set(-14,16,-26);moonL.target.position.set(0,0,-1);moonL.castShadow=true;
 moonL.shadow.mapSize.set(2048,2048);Object.assign(moonL.shadow.camera,{left:-16,right:16,top:14,bottom:-14,near:1,far:70});moonL.shadow.bias=-.0006;moonL.shadow.normalBias=.03;scene.add(moonL,moonL.target);W.moonL=moonL;
 const pl=(c,i,x,y,z,d=16)=>{const l=new T.PointLight(c,i,d,2);l.position.set(x,y,z);scene.add(l);return l};
 W.lampBoss=pl(0xffc27a,95,-5,3.4,-3.6,14);pl(0xff3fd0,70,-10.6,3.4,-3,12);W.lampTV=pl(0x38d6ff,55,-9.2,2.6,1.6,11);
 pl(0xfff0dc,60,6.2,4.6,-3.8,16);pl(0xfff0dc,55,6.2,4.6,3.2,16);

 /* ---------- Chef-Bereich ---------- */
 const wood=M(0x7a4a2a,{roughness:.45}),dark=M(0x1a1d27,{roughness:.5,metalness:.3}),gold=M(0xf0b43a,{roughness:.25,metalness:.9});
 const boss=new T.Group();boss.position.set(-5,0,-4.7);scene.add(boss);W.bossDesk=boss;
 bx(4.8,.14,1.9,wood,0,1.05,0,boss);bx(.14,1.0,1.7,dark,-2.2,.55,0,boss);bx(1.15,.95,1.6,dark,1.75,.5,0,boss);bx(4.2,.5,.1,dark,-.2,.8,-.8,boss);
 for(let i=0;i<3;i++)bx(.9,.2,.02,gold,1.75,.28+i*.3,.82,boss,false);
 W.tex.plan=ctex(512,320,()=>{});W.tex.chart=ctex(256,160,()=>{});W.tex.code=ctex(256,160,()=>{});W.tex.idle=ctex(128,80,(g,w,h)=>{g.fillStyle="#0c1a24";g.fillRect(0,0,w,h);g.fillStyle="#5d7e8e";g.font="700 28px system-ui";g.textAlign="center";g.fillText("zZ",w/2,h/2+10)});
 W.tex.ready=ctex(128,80,(g,w,h)=>{g.fillStyle="#3a2a00";g.fillRect(0,0,w,h);g.fillStyle="#ffcf5a";g.font="900 52px system-ui";g.textAlign="center";g.fillText("!",w/2,h/2+18)});
 const mon=(w,h,tex,x,y,z,ry,par,col=1.5)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;(par||scene).add(g);
  bx(w+.08,h+.08,.05,dark,0,0,0,g,false);const s=new T.Mesh(new T.PlaneGeometry(w,h),glow(tex,col));s.position.z=.03;g.add(s);bx(.08,.28,.06,dark,0,-h/2-.14,-.04,g,false);bx(.4,.03,.22,dark,0,-h/2-.3,0,g,false);return g};
 mon(1.5,.9,W.tex.code,-1.35,1.65,.25,.22,boss,.95);W.mPlan=mon(1.7,1.05,W.tex.plan,0,1.7,.3,0,boss,.62);mon(1.5,.9,W.tex.chart,1.35,1.65,.25,-.22,boss,.95);
 bx(1.1,.04,.38,dark,0,1.14,.65,boss,false);bx(.2,.03,.3,dark,.85,1.14,.65,boss,false);
 bx(1.3,.2,.04,gold,-1.5,1.2,.82,boss,false);
 {const pl2=new T.Mesh(new T.PlaneGeometry(1.25,.16),new T.MeshBasicMaterial({map:ctex(256,32,(g,w,h)=>{g.fillStyle="#f0b43a";g.fillRect(0,0,w,h);g.fillStyle="#3a2600";g.font="900 26px system-ui";g.textAlign="center";g.fillText("CHEF",w/2,25)})}));pl2.position.set(-1.5,1.2,.845);boss.add(pl2)}
 /* Tasse mit Dampf */
 const mug=new T.Mesh(new T.CylinderGeometry(.09,.08,.14,16),M(0xf4f0e8));mug.position.set(1.9,1.19,.5);mug.castShadow=true;boss.add(mug);
 const steamT=ctex(64,64,(g)=>{const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,"#fff");r.addColorStop(1,"#fff0");g.fillStyle=r;g.fillRect(0,0,64,64)});
 W.steam=[];for(let i=0;i<5;i++){const s=new T.Sprite(new T.SpriteMaterial({map:steamT,transparent:true,opacity:0,depthWrite:false}));s.userData.o=i/5;boss.add(s);W.steam.push(s)}
 /* Lavalampe */
 {const g=new T.Group();g.position.set(2.15,1.12,-.1);boss.add(g);const base=new T.Mesh(new T.CylinderGeometry(.1,.14,.1,16),gold);base.position.y=.05;g.add(base);
  const gl=new T.Mesh(new T.CylinderGeometry(.075,.11,.5,16),new T.MeshPhysicalMaterial({color:0xff6a2a,transparent:true,opacity:.3,roughness:.1}));gl.position.y=.35;g.add(gl);
  W.blobs=[0,1,2].map(i=>{const b=new T.Mesh(new T.SphereGeometry(.05+i*.012,12,10),new T.MeshBasicMaterial({color:new T.Color(2.4,.8,.2),toneMapped:false}));b.userData.p=i*2.1;g.add(b);return b});
  const ll=new T.PointLight(0xff7a3a,6,3,2);ll.position.y=.4;g.add(ll)}
 /* Hologramm-Münze */
 {const g=new T.Group();g.position.set(-2.05,1.12,.2);boss.add(g);bx(.3,.05,.3,dark,0,.025,0,g,false);
  const face=ctex(128,128,(c,w,h)=>{c.fillStyle="#f0b43a";c.fillRect(0,0,w,h);c.strokeStyle="#fff2b0";c.lineWidth=8;c.beginPath();c.arc(64,64,52,0,7);c.stroke();c.fillStyle="#7a5200";c.font="900 66px system-ui";c.textAlign="center";c.fillText("0",64,86)});
  const coin=new T.Mesh(new T.CylinderGeometry(.24,.24,.04,40),[M(0xf0b43a,{metalness:.9,roughness:.25}),new T.MeshStandardMaterial({map:face,metalness:.7,roughness:.3,emissive:0x553300,emissiveMap:face}),new T.MeshStandardMaterial({map:face,metalness:.7,roughness:.3,emissive:0x553300,emissiveMap:face})]);
  coin.position.y=.55;coin.rotation.x=Math.PI/2;coin.castShadow=true;const cg=new T.Group();cg.position.y=.55;cg.add(coin);coin.position.y=0;g.add(cg);W.coin=cg;
  const ring=new T.Mesh(new T.TorusGeometry(.36,.01,8,48),new T.MeshBasicMaterial({color:new T.Color(.2,1.8,2.2),toneMapped:false}));ring.rotation.x=Math.PI/2;ring.position.y=.2;g.add(ring);W.ring=ring}
 /* Tischlampe */
 {const g=new T.Group();g.position.set(-2.1,1.12,-.5);boss.add(g);const a=new T.Mesh(new T.CylinderGeometry(.01,.01,.5,6),dark);a.position.y=.25;a.rotation.z=.25;g.add(a);const sh=new T.Mesh(new T.ConeGeometry(.12,.14,16,1,true),M(0x2a2a30,{side:T.DoubleSide}));sh.position.set(.12,.5,0);g.add(sh);const bu=new T.Mesh(new T.SphereGeometry(.04,8,8),new T.MeshBasicMaterial({color:new T.Color(3,2.4,1.4),toneMapped:false}));bu.position.set(.12,.46,0);g.add(bu)}
 /* Chefstuhl */
 const chairM=M(0x15151c,{roughness:.55}),leather=M(0x6b2a26,{roughness:.4});
 const bossChair=new T.Group();bossChair.position.set(-5,0,-3.3);scene.add(bossChair);W.bossChair=bossChair;
 function chair(par,accent){bx(.62,.12,.6,accent||leather,0,.58,0,par);bx(.6,.85,.12,accent||leather,0,1.0,-.34,par);const p=new T.Mesh(new T.CylinderGeometry(.04,.04,.4,8),chairM);p.position.y=.32;par.add(p);for(let i=0;i<5;i++){const a=i/5*Math.PI*2,s=bx(.38,.05,.07,chairM,Math.cos(a)*.19,.1,Math.sin(a)*.19,par,false);s.rotation.y=-a;const w=new T.Mesh(new T.SphereGeometry(.05,8,6),dark);w.position.set(Math.cos(a)*.38,.05,Math.sin(a)*.38);par.add(w)}}
 chair(bossChair,leather);
 W.bossFig=person(boss_(),true);bossChair.add(W.bossFig.g);
 /* Pendelleuchten */
 for(let i=-1;i<=1;i++){const g=new T.Group();g.position.set(-5+i*1.7,5.2,-4.7);scene.add(g);const c=new T.Mesh(new T.CylinderGeometry(.01,.01,1.7,4),dark);c.position.y=-.85;g.add(c);const s=new T.Mesh(new T.ConeGeometry(.3,.28,24,1,true),M(0xf0b43a,{side:T.DoubleSide,roughness:.3,metalness:.8}));s.position.y=-1.8;g.add(s);const b=new T.Mesh(new T.SphereGeometry(.1,10,8),new T.MeshBasicMaterial({color:new T.Color(3,2.3,1.2),toneMapped:false}));b.position.y=-1.85;g.add(b)}
 /* Bücherregal + Pokale */
 {const g=new T.Group();g.position.set(-11.6,0,-6.2);scene.add(g);bx(.6,4.2,3.4,M(0x35231a,{roughness:.6}),0,2.1,0,g);
  for(let r=0;r<5;r++){bx(.62,.06,3.3,wood,.02,.4+r*.8,0,g,false);let z=-1.55;while(z<1.4){const h=rr(.4,.7),w=rr(.08,.2);const b=bx(.4,h,w,M(new T.Color().setHSL(rnd(),.55,.4+rnd()*.2)),.1,.45+r*.8+h/2,z+w/2,g,false);if(rnd()<.12)b.rotation.x=.25;z+=w+.02;if(rnd()<.15)z+=rr(.2,.5)}}
  for(let i=0;i<3;i++){const t=new T.Group();t.position.set(.1,.4+3*.8+.03,-1.2+i*1.1);g.add(t);const b=new T.Mesh(new T.CylinderGeometry(.1,.12,.06,12),gold);b.position.y=.03;t.add(b);const c=new T.Mesh(new T.CylinderGeometry(.14,.05,.28,14),gold);c.position.y=.23;t.add(c)}}
 /* Neonschrift */
 {const nt=ctex(768,240,(g,w,h)=>{g.fillStyle="#000";g.fillRect(0,0,w,h);g.textAlign="center";g.font="900 128px system-ui";for(const [c,b] of [["#ff2bd6",36],["#ff2bd6",18],["#ffd0f6",0]]){g.shadowColor="#ff2bd6";g.shadowBlur=b;g.fillStyle=c;g.fillText("NULL €",w/2,150)}g.shadowBlur=22;g.shadowColor="#38d6ff";g.strokeStyle="#38d6ff";g.lineWidth=7;rrect(g,20,30,w-40,h-60,50);g.stroke()});
  const n=new T.Mesh(new T.PlaneGeometry(4.4,1.38),new T.MeshBasicMaterial({map:nt,color:new T.Color(1.8,1.8,1.8),toneMapped:false,blending:T.AdditiveBlending,transparent:true}));n.rotation.y=Math.PI/2;n.position.set(-11.92,3.5,-2.6);scene.add(n);W.neon=n;
  bx(.05,2,4.6,M(0x0a0912),-11.96,3.5,-2.6,null,false)}
 /* Poster */
 const poster=(z,y,title,c1,c2)=>{const t=ctex(256,360,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle="#ffe08a";g.beginPath();g.arc(w/2,170,64,Math.PI,0);g.fill();g.fillStyle="#0007";for(let i=0;i<6;i++)g.fillRect(w/2-70,170-i*9,140,3);g.fillStyle="#120a22";g.fillRect(0,170,w,190);g.strokeStyle="#ff2bd6";g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(w/2,170);g.lineTo(i*w/8,h);g.stroke()}g.fillStyle="#fff";g.font="900 30px system-ui";g.textAlign="center";g.fillText(title,w/2,52)});
  const f=new T.Group();f.position.set(-11.9,y,z);f.rotation.y=Math.PI/2;scene.add(f);bx(1.34,1.84,.08,gold,0,0,0,f,false);const p=new T.Mesh(new T.PlaneGeometry(1.2,1.7),new T.MeshBasicMaterial({map:t}));p.position.z=.05;f.add(p)};
 poster(-.2,3,"NULL EURO","#2b0f5e","#ff5d8f");poster(5.8,3,"GAME OVER","#0f2b5e","#2fd6c0");

 /* ---------- Lounge ---------- */
 {const sofaM=M(0x3b5f8f,{roughness:.8});const s=new T.Group();s.position.set(-6.2,0,2.6);s.rotation.y=-Math.PI/2;scene.add(s);bx(3,.45,1.1,sofaM,0,.4,0,s);bx(3,.7,.3,sofaM,0,.95,-.5,s);bx(.3,.65,1.1,sofaM,-1.4,.75,0,s);bx(.3,.65,1.1,sofaM,1.4,.75,0,s);
  for(let i=0;i<3;i++)bx(.9,.14,.9,M(0x4a74ac,{roughness:.9}),-.95+i*.95,.7,.05,s,false);
  bx(.4,.4,.12,M(0xe0447c),-.9,1.0,-.3,s,false).rotation.z=.3;
  /* Katze */
  const cat=new T.Group();cat.position.set(1.05,.78,.1);s.add(cat);const fur=M(0xe08a3c,{roughness:1});const cb=new T.Mesh(new T.SphereGeometry(.2,14,10),fur);cb.scale.set(1.4,.6,.9);cat.add(cb);const ch=new T.Mesh(new T.SphereGeometry(.11,12,10),fur);ch.position.set(.26,.02,.04);cat.add(ch);
  for(const z of[-.05,.05]){const e=new T.Mesh(new T.ConeGeometry(.04,.07,4),fur);e.position.set(.3,.12,z);cat.add(e)}
  W.cat=cb;W.tail=new T.Mesh(new T.CapsuleGeometry(.03,.3,4,8),fur);W.tail.position.set(-.26,.0,.06);W.tail.rotation.z=1.4;cat.add(W.tail)}
 {const ct=new T.Group();ct.position.set(-8.4,0,2.6);scene.add(ct);bx(.9,.06,1.5,M(0x1a1620,{roughness:.2,metalness:.5}),0,.5,0,ct);for(const[x,z] of[[-.35,-.65],[.35,-.65],[-.35,.65],[.35,.65]])bx(.06,.5,.06,gold,x,.25,z,ct,false);
  const cup=new T.Mesh(new T.CylinderGeometry(.06,.05,.1,12),M(0xff6a4a));cup.position.set(0,.58,.2);ct.add(cup)}
 /* Fernseher mit Mini-Stadt */
 W.tex.tv=ctex(512,288,()=>{});
 {const g=new T.Group();g.position.set(-11.88,2.6,2.6);g.rotation.y=Math.PI/2;scene.add(g);bx(3.3,1.9,.1,dark,0,0,0,g,false);const s=new T.Mesh(new T.PlaneGeometry(3.15,1.77),glow(W.tex.tv,1.2));s.position.z=.06;g.add(s);bx(3.6,.1,.5,wood,0,-1.25,.1,g,false)}
 /* Arcade */
 {const g=new T.Group();g.position.set(-11.1,0,6.5);g.rotation.y=Math.PI/2;scene.add(g);const body=M(0x2a1a6e,{roughness:.5});bx(1,1.8,.9,body,0,.9,0,g);bx(1,.3,.2,body,0,1.9,-.3,g);bx(1.05,.1,.5,M(0x120a30),0,1.05,.5,g);
  W.tex.arc=ctex(128,128,(c,w,h)=>{c.fillStyle="#08102a";c.fillRect(0,0,w,h);c.fillStyle="#38d6ff";c.font="900 20px system-ui";c.textAlign="center";c.fillText("INSERT",w/2,50);c.fillText("COIN",w/2,76);c.fillStyle="#ffcf5a";c.fillRect(48,92,32,8)});
  const sc=new T.Mesh(new T.PlaneGeometry(.78,.7),glow(W.tex.arc,1.5));sc.position.set(0,1.45,.46);sc.rotation.x=-.12;g.add(sc);
  for(let i=0;i<4;i++){const b=new T.Mesh(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:[0xff4a4a,0x4aff6a,0x4a8aff,0xffd84a][i],toneMapped:false}));b.position.set(-.3+i*.2,1.12,.55);g.add(b)}
  const sg=new T.Mesh(new T.CylinderGeometry(.02,.02,.2,6),dark);sg.position.set(.3,1.15,.35);g.add(sg);const ll=new T.PointLight(0x7a5cff,16,5,2);ll.position.set(0,1.5,1);g.add(ll)}
 /* Stehlampe */
 {const g=new T.Group();g.position.set(-4.2,0,5.8);scene.add(g);const p=new T.Mesh(new T.CylinderGeometry(.02,.02,1.9,6),dark);p.position.y=.95;g.add(p);const b=new T.Mesh(new T.CylinderGeometry(.2,.25,.04,16),dark);b.position.y=.02;g.add(b);const sh=new T.Mesh(new T.CylinderGeometry(.18,.28,.38,20,1,true),new T.MeshBasicMaterial({color:new T.Color(2.2,1.7,1.0),toneMapped:false,side:T.DoubleSide}));sh.position.y=2.0;g.add(sh);const l=new T.PointLight(0xffc88a,25,8,2);l.position.y=2;g.add(l)}
 /* Pflanzen */
 const plant=(x,z,s=1)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);const pot=new T.Mesh(new T.CylinderGeometry(.36,.28,.55,16),M(0xb8643c,{roughness:.8}));pot.position.y=.28;pot.castShadow=true;g.add(pot);
  const soil=new T.Mesh(new T.CylinderGeometry(.34,.34,.04,16),M(0x2a1a10));soil.position.y=.55;g.add(soil);
  for(let i=0;i<16;i++){const a=rnd()*7,h=rr(.9,1.9),lf=new T.Mesh(new T.SphereGeometry(.2,10,8),M(new T.Color().setHSL(.3+rnd()*.06,.55,.25+rnd()*.15),{roughness:.7}));lf.scale.set(.5,1.6,.2);lf.position.set(Math.cos(a)*.25,.55+h/2,Math.sin(a)*.25);lf.rotation.set(Math.sin(a)*.5,a,Math.cos(a)*.5);lf.castShadow=true;g.add(lf);lf.scale.y=h*1.1}};
 plant(-11,-8.2,1.5);plant(11,-8.2,1.5);plant(11,7,1.2);plant(-2.2,-8.2,1.1);plant(-11,3.9,.8);
 /* Wasserspender */
 {const g=new T.Group();g.position.set(11.2,0,4);scene.add(g);bx(.5,1.1,.5,M(0xe8eef4),0,.55,0,g);const j=new T.Mesh(new T.CylinderGeometry(.22,.22,.55,16),new T.MeshPhysicalMaterial({color:0x6ac4ff,transparent:true,opacity:.55,roughness:.1}));j.position.y=1.38;g.add(j)}
 /* Whiteboard rechts */
 W.tex.board=ctex(768,480,()=>{});
 {const g=new T.Group();g.position.set(11.9,3,-2.4);g.rotation.y=-Math.PI/2;scene.add(g);bx(5.1,2.7,.08,M(0xcfd6dc,{metalness:.6,roughness:.4}),0,0,0,g,false);const b=new T.Mesh(new T.PlaneGeometry(4.9,2.5),new T.MeshBasicMaterial({map:W.tex.board,color:new T.Color(.5,.5,.5)}));b.position.z=.05;g.add(b);W.board=b;
  const ll=new T.PointLight(0xffffff,12,6,2);ll.position.set(0,0,1.5);g.add(ll)}
 /* Wanduhr */
 {const g=new T.Group();g.position.set(11.9,4.2,-6.3);g.rotation.y=-Math.PI/2;scene.add(g);const f=new T.Mesh(new T.CylinderGeometry(.5,.5,.08,32),dark);f.rotation.x=Math.PI/2;g.add(f);const face=new T.Mesh(new T.CircleGeometry(.45,32),new T.MeshBasicMaterial({color:0xf2efe6}));face.position.z=.05;g.add(face);
  for(let i=0;i<12;i++){const t=new T.Mesh(new T.PlaneGeometry(.03,.07),new T.MeshBasicMaterial({color:0x222}));const a=i/12*Math.PI*2;t.position.set(Math.sin(a)*.38,Math.cos(a)*.38,.06);t.rotation.z=-a;g.add(t)}
  const hand=(l,w,c)=>{const p=new T.Group();p.position.z=.07;const m=new T.Mesh(new T.PlaneGeometry(w,l),new T.MeshBasicMaterial({color:c}));m.position.y=l/2-.03;p.add(m);g.add(p);return p};W.hH=hand(.26,.035,0x222);W.hM=hand(.37,.025,0x222);W.hS=hand(.4,.01,0xd8343c)}
 /* Saugroboter */
 {const r=new T.Group();scene.add(r);const b=new T.Mesh(new T.CylinderGeometry(.28,.28,.1,24),M(0x23242c,{roughness:.3,metalness:.5}));b.position.y=.08;b.castShadow=true;r.add(b);const l=new T.Mesh(new T.TorusGeometry(.2,.012,6,24),new T.MeshBasicMaterial({color:new T.Color(.3,2.4,.8),toneMapped:false}));l.rotation.x=Math.PI/2;l.position.y=.14;r.add(l);W.vac=r}
 /* Staub */
 {const n=160,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=rr(-11,11);p[i*3+1]=rr(.3,4.6);p[i*3+2]=rr(-8,7)}const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(p,3));W.dust=new T.Points(g,new T.PointsMaterial({color:0xcfd8ff,size:.05,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));scene.add(W.dust)}

 /* Team-Gruppe */
 W.team=new T.Group();scene.add(W.team);
 /* ---------- Nachbearbeitung ---------- */
 try{
  const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});
  const comp=new T.EffectComposer(ren,rt);comp.addPass(new T.RenderPass(scene,camera));
  const bloom=new T.UnrealBloomPass(new T.Vector2(512,256),.55,.75,.82);comp.addPass(bloom);comp.addPass(new T.OutputPass());W.comp=comp;W.bloom=bloom;
 }catch(e){console.warn("Bloom aus",e);W.comp=null}

 /* ---------- Kamera + Eingabe ---------- */
 const PRE={over:{tx:0,ty:1.3,tz:-1.2,r:22.5,th:0,ph:.98},desk:{tx:-5,ty:1.55,tz:-4.4,r:8,th:.55,ph:1.15},team:{tx:6.3,ty:1.3,tz:-1.4,r:13.5,th:-.2,ph:1.05},lounge:{tx:-8,ty:1.1,tz:2.6,r:11,th:.9,ph:1.12},city:{tx:0,ty:3.2,tz:-14,r:25,th:.12,ph:1.5}};
 W.pre=PRE;const cam=Object.assign({},PRE.over);W.cam=cam;let goal=null,lastUser=0,drag=null,active=false;
 W.go=k=>{const to=PRE[k];if(!to)return;goal={from:Object.assign({},cam),to,t0:performance.now(),d:1500};lastUser=performance.now()+2500;host.querySelectorAll("[data-cam]").forEach(b=>b.classList.toggle("on",b.dataset.cam===k))};
 function place(sway=0){const s=Math.sin(cam.ph),th=cam.th+sway;camera.position.set(cam.tx+cam.r*s*Math.sin(th),cam.ty+cam.r*Math.cos(cam.ph),cam.tz+cam.r*s*Math.cos(th));camera.lookAt(cam.tx,cam.ty,cam.tz)}
 W.place=place;
 const ray=new T.Raycaster(),m2=new T.Vector2();
 const pick=ev=>{const r=cv.getBoundingClientRect();m2.set((ev.clientX-r.left)/r.width*2-1,-((ev.clientY-r.top)/r.height)*2+1);ray.setFromCamera(m2,camera);const hs=[...W.people.map(p=>p.hit),W.bossFig.hit,W.board,W.mPlan.children[1]].filter(Boolean);const h=ray.intersectObjects(hs,false)[0];return h?h.object:null};
 const info=o=>{if(!o)return null;if(o.userData.id){const p=by(o.userData.id);if(!p)return null;const[m,t]=seatState(p.id);return{n:p.name,s:m==="idle"?p.role:t,k:o.userData.id}}if(o===W.bossFig.hit)return{n:"Du, Chef",s:"zieht dich im Stuhl rum",k:null};if(o===W.board||o===W.mPlan.children[1])return{n:"Mein Plan",s:"antippen: Gesamtplan öffnen",k:"#plan"};return null};
 cv.addEventListener("pointerdown",e=>{active=true;drag={x:e.clientX,y:e.clientY,th:cam.th,ph:cam.ph,moved:0,id:e.pointerId};goal=null;lastUser=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener("pointermove",e=>{if(drag&&e.pointerId===drag.id){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved=Math.max(drag.moved,Math.abs(dx)+Math.abs(dy));if(e.pointerType==="touch"&&Math.abs(dx)<Math.abs(dy)*1.3&&drag.moved<14)return;cam.th=Math.max(-1.25,Math.min(1.25,drag.th-dx*.006));cam.ph=Math.max(.35,Math.min(1.5,drag.ph-dy*.005));lastUser=performance.now();tip.hidden=true;return}
  if(e.pointerType==="mouse"){const i=info(pick(e));cv.style.cursor=i?"pointer":"grab";if(i){const r=host.getBoundingClientRect();tip.hidden=false;tip.innerHTML=`<b>${esc(i.n)}</b><small>${esc(i.s)}</small>`;tip.style.left=e.clientX-r.left+"px";tip.style.top=e.clientY-r.top+"px"}else tip.hidden=true}});
 const up=e=>{if(!drag||e.pointerId!==drag.id)return;const was=drag;drag=null;if(was.moved<8&&e.type==="pointerup"){const i=info(pick(e));if(i){if(i.k==="#plan")document.getElementById("nPlan")?.click();else if(i.k)document.querySelector(`.seat[data-p="${i.k}"]`)?.click()}}};
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("pointerleave",()=>{active=false;tip.hidden=true});
 cv.addEventListener("wheel",e=>{if(!active)return;e.preventDefault();cam.r=Math.max(5,Math.min(26,cam.r*(1+Math.sign(e.deltaY)*.08)));goal=null;lastUser=performance.now()},{passive:false});
 host.querySelector(".b3row").addEventListener("click",e=>{const b=e.target.closest("[data-cam]");if(b)W.go(b.dataset.cam)});
 host.querySelector('[data-cam="over"]').classList.add("on");

 /* Größe */
 const size=()=>{const w=cv.clientWidth||600,h=cv.clientHeight||340;ren.setSize(w,h,false);W.comp?.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();camera.fov=w/h<1.3?58:42;camera.updateProjectionMatrix()};
 new ResizeObserver(size).observe(cv);size();
 let vis=true;new IntersectionObserver(a=>{vis=a[0].isIntersecting;if(vis)loop()}).observe(cv);
 W.vis=()=>vis&&!document.hidden;
 W.goal=()=>goal;W.setGoal=g=>{goal=g};W.lastUser=()=>lastUser;W.cam0=cam;
 W.dt=0;W.fps=[];return W}

/* ---------- Figuren ---------- */
function boss_(){return typeof boss!=="undefined"?boss:{id:"chef",name:"Chef",skin:"#e8b48e",hair:"short",hc:"#2a1b12",shirt:"#1f2733",extra:"beard"}}
function person(p,isBoss){
 const g=new T.Group(),sk=M(p.skin,{roughness:.7}),sh=M(p.shirt,{roughness:.75}),hc=M(p.hc,{roughness:.9}),pants=M(isBoss?0x14161e:0x2b3140,{roughness:.8});
 const torso=new T.Mesh(new T.CapsuleGeometry(.29,.36,6,16),sh);torso.position.set(0,1.18,0);torso.scale.set(1.08,1,.74);torso.castShadow=true;g.add(torso);
 if(isBoss){const tie=new T.Mesh(new T.BoxGeometry(.1,.4,.03),M(0xc02a3a));tie.position.set(0,1.2,.22);g.add(tie)}
 const head=new T.Group();head.position.set(0,1.85,0);g.add(head);
 const sph=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(new T.SphereGeometry(r,16,12),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;head.add(o);return o};
 sph(.27,sk,0,0,0);sph(.045,sk,0,-.02,.26,1,.9,.8);
 const eye=M(0x1a1410,{roughness:.3});sph(.032,eye,-.1,.05,.245);sph(.032,eye,.1,.05,.245);
 const mouth=new T.Mesh(new T.TorusGeometry(.055,.011,6,14,Math.PI),M(0x7a3d30));mouth.position.set(0,-.09,.255);mouth.rotation.z=Math.PI;head.add(mouth);W_mouth(mouth);
 const cap=(r=.292)=>{const o=new T.Mesh(new T.SphereGeometry(r,24,14,0,Math.PI*2,0,Math.PI*.53),hc);o.position.y=.02;o.castShadow=true;head.add(o);return o};
 switch(p.hair){case"long":{cap();const b=new T.Mesh(new T.BoxGeometry(.56,.75,.17),hc);b.position.set(0,-.17,-.17);b.castShadow=true;head.add(b);for(const s of[-1,1]){const x=new T.Mesh(new T.BoxGeometry(.06,.5,.2),hc);x.position.set(s*.27,-.1,-.04);head.add(x)}break}
  case"bun":cap();sph(.12,hc,0,.3,-.06);break;case"short":cap();break;
  case"curly":for(let i=0;i<10;i++){const a=i/10*Math.PI*2;sph(.13,hc,Math.cos(a)*.2,.17+(i%2)*.06,Math.sin(a)*.2)}sph(.16,hc,0,.28,0);break;
  case"cap":{cap();const br=new T.Mesh(new T.BoxGeometry(.4,.03,.24),hc);br.position.set(0,.1,.3);head.add(br);break}default:}
 if(p.extra==="beard"){const b=new T.Mesh(new T.SphereGeometry(.285,20,12,0,Math.PI*2,Math.PI*.58,Math.PI*.42),hc);b.position.y=.0;b.scale.set(1,1,1.02);head.add(b)}
 if(p.extra==="glasses"){const gm=M(0x111820,{metalness:.5});for(const s of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.07,.012,6,18),gm);r.position.set(s*.1,.05,.255);head.add(r)}const br=new T.Mesh(new T.BoxGeometry(.06,.012,.012),gm);br.position.set(0,.06,.26);head.add(br)}
 const arms=[];for(const s of[-1,1]){const piv=new T.Group();piv.position.set(s*.36,1.42,.02);g.add(piv);const a=new T.Mesh(new T.CapsuleGeometry(.075,.5,4,10),sh);a.position.set(0,-.1,.16);a.rotation.x=-1.05;a.castShadow=true;piv.add(a);const h=new T.Mesh(new T.SphereGeometry(.075,10,8),sk);h.position.set(0,.06,.45);piv.add(h);arms.push(piv)}
 for(const s of[-1,1]){const th=new T.Mesh(new T.BoxGeometry(.22,.2,.65),pants);th.position.set(s*.15,.68,.3);th.castShadow=true;g.add(th);const lg=new T.Mesh(new T.BoxGeometry(.2,.62,.2),pants);lg.position.set(s*.15,.32,.62);g.add(lg);const sh2=new T.Mesh(new T.BoxGeometry(.22,.1,.34),M(0xeeeeee,{roughness:.6}));sh2.position.set(s*.15,.05,.68);g.add(sh2)}
 const hit=new T.Mesh(new T.BoxGeometry(1.3,2.3,1.2),new T.MeshBasicMaterial({visible:false}));hit.position.set(0,1.15,.1);hit.userData.id=p.id;g.add(hit);
 return{g,head,arms,hit,torso,mouth}}
function W_mouth(){}

/* ---------- Team aus S aufbauen ---------- */
function layout(W){
 const ids=S.staff.filter(Boolean),sig=ids.join(",");
 if(sig!==lastSig){lastSig=sig;
  for(const c of[...W.team.children]){W.team.remove(c);c.traverse(o=>{o.geometry?.dispose?.()})}
  W.people=[];const dark=M(0x1a1d27,{roughness:.5,metalness:.3}),wood=M(0xc8a070,{roughness:.5}),metal=M(0x12121c);
  const bx=(w,h,d,m,x,y,z,par,c=true)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=c;o.receiveShadow=true;par.add(o);return o};
  const colsX=[2.7,5.1,7.5,9.9],benchZ=[-4.3,2.6],max=16;
  /* Tische */
  for(let b=0;b<2;b++)for(let c=0;c<4;c++){const need=c+b*8,has=ids.length>need||ids.length>need+4;if(!has&&!(b===0))continue;
   const g=new T.Group();g.position.set(colsX[c],0,benchZ[b]);W.team.add(g);bx(2.2,.08,1.6,wood,0,.95,0,g);bx(.08,.95,1.5,dark,-1,.47,0,g);bx(.08,.95,1.5,dark,1,.47,0,g);bx(2.1,.02,.02,metal,0,.5,0,g,false);}
  ids.slice(0,max).forEach((id,i)=>{const p=by(id);if(!p)return;const c=i%4,side=Math.floor(i/4)%2,b=Math.floor(i/8),x=colsX[c],zc=benchZ[b];
   const face=side===0?1:-1,z=zc-1.35*face;
   const f=person(p,false);const grp=new T.Group();grp.position.set(x,0,z);grp.rotation.y=side===0?0:Math.PI;W.team.add(grp);grp.add(f.g);
   /* Stuhl */
   const chM=M(new T.Color(p.shirt).multiplyScalar(.7),{roughness:.6}),cg=new T.Group();grp.add(cg);cg.position.set(0,0,-.02);bx(.6,.1,.6,chM,0,.56,0,cg);bx(.6,.8,.1,chM,0,.98,-.33,cg);bx(.06,.4,.06,dark,0,.3,0,cg,false);bx(.6,.05,.06,dark,0,.06,0,cg,false);bx(.06,.05,.6,dark,0,.06,0,cg,false);
   /* Monitor auf dem Tisch */
   const mg=new T.Group();mg.position.set(x,1.0,zc-.45*face);mg.rotation.y=side===0?Math.PI:0;W.team.add(mg);bx(.9,.55,.04,dark,0,.45,0,mg,false);const mm=glow(W.tex.code,.9),scr=new T.Mesh(new T.PlaneGeometry(.84,.5),mm);scr.position.set(0,.45,.03);mg.add(scr);bx(.06,.2,.05,dark,0,.1,-.02,mg,false);bx(.3,.02,.18,dark,0,0,0,mg,false);
   bx(.6,.025,.2,dark,0,.01,.5,mg,false);
   /* Marker + Name */
   const lab=ctex(256,72,(g,w,h)=>{g.fillStyle="#0b1117e6";rrect(g,2,2,w-4,h-4,18);g.fill();g.strokeStyle="#3fd0b0";g.lineWidth=3;g.stroke();g.fillStyle="#fff";g.font="800 26px system-ui";g.textAlign="center";g.fillText(p.name,w/2,32);g.fillStyle="#8fb4c2";g.font="600 18px system-ui";g.fillText(p.role.slice(0,24),w/2,58)});
   const ls=new T.Sprite(new T.SpriteMaterial({map:lab,depthTest:false,transparent:true}));ls.scale.set(1.5,.42,1);ls.position.set(x,2.65,z);ls.renderOrder=5;W.team.add(ls);
   const mk=new T.Sprite(new T.SpriteMaterial({map:W.tex.mk.idle,depthTest:false,transparent:true}));mk.scale.set(.55,.55,1);mk.position.set(x,3.15,z);mk.renderOrder=6;W.team.add(mk);
   f.hit.userData.id=p.id;W.people.push({id:p.id,f,grp,mk,ls,scr,mm,mode:"idle",ph:i*1.7,base:grp.position.clone()})});
  if(ids.length>max){const t=ctex(256,64,(g,w,h)=>{g.fillStyle="#0b1117e6";rrect(g,2,2,w-4,h-4,18);g.fill();g.fillStyle="#ffcf5a";g.font="800 26px system-ui";g.textAlign="center";g.fillText("+"+(ids.length-max)+" weitere im Team",w/2,42)});const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(2.2,.55,1);s.position.set(6.3,1.2,6.4);W.team.add(s)}
 }
 for(const q of W.people){const[m]=seatState(q.id);q.mode=m}
 W.nPeople=ids.length}

function marks(W){
 const mk=(f)=>ctex(128,128,(g,w,h)=>{f(g,w,h)});
 W.tex.mk={idle:mk((g,w,h)=>{g.fillStyle="#0b1117cc";g.beginPath();g.arc(64,64,52,0,7);g.fill();g.fillStyle="#cfe4ee";g.font="900 46px system-ui";g.textAlign="center";g.fillText("zZ",64,80)}),
  work:mk((g,w,h)=>{g.fillStyle="#0e3d33";g.beginPath();g.arc(64,64,52,0,7);g.fill();g.strokeStyle="#3fd0b0";g.lineWidth=7;g.stroke();g.fillStyle="#3fd0b0";for(let i=0;i<3;i++){g.beginPath();g.arc(36+i*28,66,8,0,7);g.fill()}}),
  ready:mk((g,w,h)=>{g.fillStyle="#ffcf5a";g.beginPath();g.arc(64,64,54,0,7);g.fill();g.fillStyle="#3a2600";g.font="900 84px system-ui";g.textAlign="center";g.fillText("!",64,95)})}}

/* ---------- Bildschirme zeichnen ---------- */
const CODE=["function tick(dt){","  player.move(dt)","  traffic.update()","  if(wanted>2) cops.chase()","  cash += 0  // Null Euro","  camera.follow(car)","const keller = new Raum()","keller.stell(Tüte, Zutat)","shop.preis = 0.00","helferin.skill('Mix')","render(city, lights)","save(game.state)","for(const npc of crowd){","  npc.walk(path)","}","export default Studio"];
function drawCode(W,t){const g=W.tex.code.userData.g;g.fillStyle="#08111a";g.fillRect(0,0,256,160);const o=Math.floor(t*2.2);g.font="600 10px ui-monospace,monospace";for(let i=0;i<13;i++){const l=CODE[(i+o)%CODE.length];g.fillStyle=l.includes("//")?"#6aa86a":l.startsWith("function")||l.startsWith("export")||l.startsWith("for")?"#ff8bd0":l.includes("(")?"#7fd7ff":"#c9e3a0";g.fillText(l,8,16+i*11.5)}g.fillStyle="#3fd0b0";if((t*2|0)%2)g.fillRect(8+((o*7)%90),14+12*11.5,6,10);W.tex.code.needsUpdate=true}
function drawChart(W,t){const g=W.tex.chart.userData.g;g.fillStyle="#08111a";g.fillRect(0,0,256,160);g.strokeStyle="#1d3a48";g.lineWidth=1;for(let i=1;i<5;i++){g.beginPath();g.moveTo(0,i*32);g.lineTo(256,i*32);g.stroke()}
 g.strokeStyle="#3fd0b0";g.lineWidth=3;g.beginPath();for(let x=0;x<=256;x+=4){const y=120-(x/256)*60-Math.sin(x*.05+t)*10-Math.sin(x*.13+t*2)*5;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.fillStyle="#ffcf5a";g.font="800 20px system-ui";g.fillText("Fans",10,24);g.fillStyle="#fff";g.font="700 14px system-ui";g.fillText("Umsatz: 0,00 €",10,148);W.tex.chart.needsUpdate=true}
function drawPlan(W){const g=W.tex.plan.userData.g;g.fillStyle="#f6f1e4";g.fillRect(0,0,512,320);g.fillStyle="#27303a";g.font="900 34px system-ui";g.textAlign="left";g.fillText("MEIN PLAN",20,48);g.fillStyle="#d8343c";g.fillRect(20,58,120,4);g.font="600 22px system-ui";const pl=(S.plan||[]).slice(-7);if(!pl.length){g.fillStyle="#8a8f96";g.fillText("noch leer, Chef.",20,110)}pl.forEach((x,i)=>{g.fillStyle="#27303a";g.fillText("• "+String(x.t||"").slice(0,30),20,100+i*30)});W.tex.plan.needsUpdate=true}
function drawBoard(W){const g=W.tex.board.userData.g;g.fillStyle="#fbfbf6";g.fillRect(0,0,768,480);g.strokeStyle="#c4cad0";g.lineWidth=6;g.strokeRect(3,3,762,474);g.fillStyle="#1f3a8a";g.font="900 52px 'Segoe Print',system-ui";g.textAlign="left";g.fillText("PLAN  Null Euro",34,74);g.strokeStyle="#d8343c";g.lineWidth=5;g.beginPath();g.moveTo(34,92);g.quadraticCurveTo(220,110,430,88);g.stroke();
 const pl=(S.plan||[]).slice(-8);g.font="600 30px system-ui";if(!pl.length){g.fillStyle="#7a828a";g.fillText("Noch nichts geplant. Wirf Ideen rein!",34,170)}pl.forEach((x,i)=>{const y=150+i*40;g.strokeStyle="#1f7a3a";g.lineWidth=4;g.strokeRect(34,y-24,26,26);if(x.s==="drin"){g.beginPath();g.moveTo(38,y-10);g.lineTo(46,y-2);g.lineTo(62,y-30);g.stroke()}g.fillStyle=x.s==="next"?"#c0661a":"#27303a";g.fillText(String(x.t||"").slice(0,34),76,y)});W.tex.board.needsUpdate=true}
function drawTV(W,t){const g=W.tex.tv.userData.g,w=512,h=288;g.fillStyle="#0c1018";g.fillRect(0,0,w,h);g.fillStyle="#1a2230";for(let x=0;x<=w;x+=64){g.fillRect(x-6,0,12,h)}for(let y=0;y<=h;y+=64){g.fillRect(0,y-6,w,12)}
 g.fillStyle="#2a3a2a";for(let i=0;i<5;i++)g.fillRect(70+i*90,30+(i%3)*70,50,36);g.setLineDash([8,8]);g.strokeStyle="#ffd84a66";g.lineWidth=2;for(let x=0;x<=w;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}g.setLineDash([]);
 const car=(x,y,c,vert)=>{g.fillStyle=c;vert?g.fillRect(x-7,y-12,14,24):g.fillRect(x-12,y-7,24,14)};
 car((t*90)%w,64,"#ff4a6a");car(w-(t*70)%w,128,"#4aa8ff");car(64,(t*60)%h,"#ffd84a",true);car(192,h-(t*80)%h,"#4aff9a",true);
 const px=(t*110)%(w+60)-30;car(px,192,"#ffffff");const fl=(t*8|0)%2;g.fillStyle=fl?"#ff2a2a":"#2a6aff";g.beginPath();g.arc(px,185,5,0,7);g.fill();car(px-44,192,"#223");
 g.fillStyle="#ffcf5a";g.font="800 22px system-ui";g.textAlign="left";g.fillText("★★☆☆☆",14,34);g.fillStyle="#fff";g.font="700 18px system-ui";g.textAlign="right";g.fillText("NULL EURO",w-14,h-12);W.tex.tv.needsUpdate=true}

/* ---------- Schleife ---------- */
let raf=0,t0=performance.now(),acc=0,frames=0,tScr=0;
function loop(){if(raf||!R)return;raf=requestAnimationFrame(step)}
function step(now){raf=0;const W=R;if(!W)return;if(!W.vis())return;loop();
 const dt=Math.min(.05,(now-t0)/1000);t0=now;W.t+=dt;const t=W.t;
 /* Qualität anpassen */
 acc+=dt;frames++;if(acc>2.2){const f=frames/acc;acc=0;frames=0;if(f<26&&W.quality>0&&!/[?&]hq/.test(location.search)){W.quality--;if(W.quality<2){W.ren.setPixelRatio(1);W.ren.shadowMap.enabled=W.quality>0;W.ren.shadowMap.needsUpdate=true;W.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}if(W.quality<1)W.comp=null}}
 /* Kamera */
 const g=W.goal();if(g){const k=Math.min(1,(now-g.t0)/g.d),e=ease(k);for(const n of["tx","ty","tz","r","th","ph"])W.cam[n]=g.from[n]+(g.to[n]-g.from[n])*e;if(k>=1)W.setGoal(null)}
 const idle=now-W.lastUser()>4000;W.place(idle&&!g?Math.sin(t*.22)*.07:0);if(idle&&!g){W.cam.ph+=Math.sin(t*.17)*.0003}
 /* Bildschirme */
 tScr+=dt;if(tScr>.12){tScr=0;drawCode(W,t);drawChart(W,t);drawTV(W,t)}
 /* Chef im Stuhl */
 const s=smooth(smooth(.5+.5*Math.sin(t*.28)));W.bossChair.rotation.y=Math.PI*(1-s)-(.0);W.bossFig.head.rotation.y=Math.sin(t*.9)*.15;W.bossFig.arms.forEach((a,i)=>a.rotation.x=-.15+Math.sin(t*9+i*2)*.06*(1-s));
 /* Team */
 for(const q of W.people){const f=q.f,m=q.mode,p=t+q.ph;
  const want=m==="work"?W.tex.mk.work:m==="ready"?W.tex.mk.ready:W.tex.mk.idle;if(q.mk.material.map!==want){q.mk.material.map=want;q.mk.material.needsUpdate=true}
  q.scr.material.map=m==="work"?W.tex.code:m==="ready"?W.tex.ready:W.tex.idle;
  if(m==="work"){f.arms[0].rotation.x=-.1+Math.sin(p*14)*.09;f.arms[1].rotation.x=-.1+Math.sin(p*14+2)*.09;f.head.rotation.x=.12+Math.sin(p*2)*.03;f.head.rotation.y=Math.sin(p*.7)*.1;q.mk.position.y=3.15+Math.sin(p*3)*.04;f.torso.position.y=1.18}
  else if(m==="ready"){f.arms[0].rotation.x=-.6+Math.sin(p*7)*.35;f.arms[1].rotation.x=-.2;f.head.rotation.x=-.05;f.head.rotation.y=Math.sin(p*1.6)*.35;q.mk.position.y=3.2+Math.abs(Math.sin(p*5))*.25;q.mk.scale.setScalar(.55+Math.sin(p*5)*.05)}
  else{f.arms[0].rotation.x=-.05;f.arms[1].rotation.x=-.05;f.head.rotation.x=.38+Math.sin(p*1.2)*.04;f.head.rotation.y=0;f.torso.position.y=1.17+Math.sin(p*1.2)*.012;q.mk.position.y=3.1+Math.sin(p*1.5)*.08}}
 /* Details */
 W.coin.rotation.y=t*1.6;W.ring.rotation.z=t*.8;W.ring.position.y=.2+Math.sin(t*2)*.03;
 for(const b of W.blobs){const y=.12+(.5+.5*Math.sin(t*.6+b.userData.p))*.5;b.position.set(Math.sin(t*.4+b.userData.p)*.02,y,0)}
 for(const s of W.steam){const o=(t*.4+s.userData.o)%1;s.position.set(1.9+Math.sin(o*6+s.userData.o*9)*.04,1.3+o*.5,.5);s.scale.setScalar(.1+o*.25);s.material.opacity=(1-o)*.28*Math.min(1,o*6)}
 W.tail.rotation.z=1.4+Math.sin(t*2.4)*.35;W.cat.scale.set(1.4,.6+Math.sin(t*1.6)*.025,.9);
 {const a=t*.35;W.vac.position.set(-1.5+Math.sin(a)*2.6,0,5.2+Math.sin(a*2)*1.3);W.vac.rotation.y=-Math.atan2(Math.cos(a)*2.6,Math.cos(a*2)*2.6)+Math.PI/2}
 W.neon.material.color.setScalar(1.7+(Math.sin(t*37)>.97?-.9:0)+Math.sin(t*3)*.12);
 W.blink.forEach((b,i)=>{b.visible=((t*.9+i*.37)%1)<.5});W.plane.position.x=-80+((t*4)%190);W.plane.visible=((t*1.3)%1)<.5;
 W.stars.rotation.y=t*.0006;
 const d=W.dust.geometry.attributes.position;for(let i=0;i<d.count;i++){d.array[i*3+1]+=Math.sin(t*.3+i)*.0007;d.array[i*3]+=Math.cos(t*.2+i*.7)*.0006}d.needsUpdate=true;
 const D=new Date();W.hS.rotation.z=-D.getSeconds()/60*Math.PI*2;W.hM.rotation.z=-(D.getMinutes()+D.getSeconds()/60)/60*Math.PI*2;W.hH.rotation.z=-((D.getHours()%12)+D.getMinutes()/60)/12*Math.PI*2;
 W.lampBoss.intensity=80+Math.sin(t*1.7)*3;
 (W.comp&&W.quality>0?W.comp.render():W.ren.render(W.scene,W.camera));
}

/* ---------- Einstieg ---------- */
window.buero3d={go:k=>R&&R.go(k),get:()=>R};
window.chefRoom=function(){
 const host=document.getElementById("chef");if(!host)return;
 if(failed){alt();return}
 try{
  if(!R){R=build(host);marks(R);
   /* build() braucht W.tex.mk schon beim Team: marks vor layout */
   R.scene.userData.ok=1}
  layout(R);
  const sig=JSON.stringify((S.plan||[]).slice(-8).map(x=>[x.t,x.s]));if(sig!==lastPlan){lastPlan=sig;drawPlan(R);drawBoard(R)}
  if(!R._first){R._first=1;drawCode(R,0);drawChart(R,0);drawTV(R,0);R.t0=performance.now()}
  loop();
 }catch(e){console.error("3D-Büro:",e);failed=true;R=null;alt()}
};
/* app.js hat das Büro schon einmal gezeichnet, bevor dieses Skript da war */
try{if(typeof S!=="undefined"&&document.getElementById("chef"))window.chefRoom()}catch(e){console.error(e)}
})();
