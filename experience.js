/* Original project: ASTRAL by Felipe Henrique — Felipe H Design.
Source: https://felipehdesign.com/labs/astral/
Portfolio: https://felipehdesign.com/
This creator credit may be removed; third-party license notices remain applicable. */

if(document.fonts)document.fonts.load("400 64px 'Gear8 Attached'").catch(()=>{});
const ASSETS={"clouds":["./assets/ace1dd4f1fbfe78b.webp","./assets/42fe1931b64224e2.webp","./assets/229466b366490d1f.webp","./assets/dce8ba6cb189c104.webp","./assets/e931423d3306e7d1.webp"],"planets":["./assets/1164ca6795b945c8.webp","./assets/9294df57a8ba04a3.webp","./assets/6dc2d7dc5f325558.webp","./assets/7581f7c2f609f0d2.webp","./assets/9d03a44e3d6e70ec.webp","./assets/4a4819a5d6145362.webp","./assets/7f06cf84148726da.webp","./assets/d85827ea355e3516.webp"],"planetCloud":"./assets/7c00cbc0b873b174.jpg"};
(()=>{'use strict';const canvas=document.getElementById('space'),ctx=canvas.getContext('2d',{alpha:false})||canvas.getContext('2d');if(!ctx)return;const mobile=(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse), (max-width:720px)').matches),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;const TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));let seed=714;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}function normal(){return Math.sqrt(-2*Math.log(Math.max(rnd(),1e-7)))*Math.cos(TAU*rnd())}function img(src){const a=new Image();a.src=src;return a}const clouds=ASSETS.clouds.map(img),planets=ASSETS.planets.map(img);const palette=['#d9e8ff','#8cbbff','#8bd7e4','#b5a1e9','#e2a6cf','#efc4a1','#fff0d8'];let W,H,D,F,bgGradient,edgeGradient;function resize(){W=Math.max(1,canvas.clientWidth||innerWidth);H=Math.max(1,canvas.clientHeight||innerHeight);D=Math.min(devicePixelRatio||1,mobile?.9:1.65,Math.sqrt((mobile?400000:4000000)/(W*H)));F=mobile?Math.min(H*.84,W*1.33):H*.91;canvas.width=Math.max(1,Math.round(W*D));canvas.height=Math.max(1,Math.round(H*D));ctx.setTransform(D,0,0,D,0,0);bgGradient=ctx.createLinearGradient(0,0,W,H);bgGradient.addColorStop(0,'#040916');bgGradient.addColorStop(.55,'#03050d');bgGradient.addColorStop(1,'#090614');edgeGradient=ctx.createRadialGradient(W*.5,H*.47,H*.12,W*.5,H*.47,Math.hypot(W,H)*.58);edgeGradient.addColorStop(0,'#02040a18');edgeGradient.addColorStop(.55,'#02040a00');edgeGradient.addColorStop(1,'#02040a75')}resize();addEventListener('resize',resize);if(window.visualViewport)visualViewport.addEventListener('resize',resize);addEventListener('pageshow',resize);
const depth=2800, cellSize=700, planetSpacing=2100, planetHorizon=5200;
const wrap=(n,d)=>((n%d)+d)%d;
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
let stars=[],gas=[],objects=[];const cells=new Map(),planetCells=new Map();let lastCell=null,lastPlanetCell=null;
// Cells are only memory-management bins, never geometric boxes.
function seeded(id,salt,fn){const saved=seed;seed=(Math.imul(id|0,0x9e3779b1)^salt)>>>0;try{return fn()}finally{seed=saved}}
function makeCell(id){return seeded(id,714,()=>{const stars=[],gas=[],z0=id*cellSize;
function star(x,y,z,bright,col){stars.push({x,y,z,r:.35+Math.pow(bright,7)*2.5,a:.28+bright*.66,col,phase:rnd()*TAU,dx:0,dy:0})}
for(let i=0;i<(mobile?700:4250);i++){const z=z0+rnd()*cellSize;star(normal()*470+48*Math.sin(z*.0017),normal()*300,z,rnd(),Math.floor(rnd()*palette.length))}
for(let i=0;i<(mobile?270:1625);i++){const z=z0+rnd()*cellSize,side=rnd()<.5?-1:1;star(side*(220+65*Math.sin(z*.0021+side))+Math.sin(z*.006)*82+normal()*125,Math.sin(z*.004+side)*110+normal()*115,z,.20+rnd()*.72,side>0?3+Math.floor(rnd()*3):1+Math.floor(rnd()*3))}
for(let i=0;i<(mobile?120:550);i++){const z=z0+rnd()*cellSize;star(normal()*155,normal()*135,z,.22+rnd()*.68,Math.floor(rnd()*palette.length))}
for(let i=0;i<(mobile?7:13);i++){const z=z0+rnd()*cellSize,side=i%2?1:-1;gas.push({x:side*(200+normal()*90)+Math.sin(z*.004)*72,y:Math.sin(z*.0026+side)*100+normal()*100,z,r:240+rnd()*260,rot:(rnd()-.5)*2.4,tex:side<0?(rnd()<.5?0:3):[1,2,4][Math.floor(rnd()*3)],a:.31+rnd()*.23,phase:rnd()*TAU})}
return {stars,gas}})}
// The itinerary alternates spatial sectors with deterministic jitter, so reversing the flight revisits the same worlds.
const planetSectors=[[-.80,-.66],[.78,.73],[.68,-.82],[-.68,.82],[1,.12],[-1,-.13]];
const planetColors=[
 {name:'Earth',surface:[65,124,180],air:[105,174,255]},
 {name:'Jupiter',surface:[201,152,112],air:[237,194,150]},
 {name:'Mercury',surface:[148,142,135],air:[165,158,150]},
 {name:'Neptune',surface:[72,112,190],air:[122,171,255]},
 {name:'Mars',surface:[192,101,62],air:[240,151,105]},
 {name:'Venus',surface:[216,179,110],air:[250,220,160]},
 {name:'Uranus',surface:[112,190,198],air:[152,224,236]},
 {name:'Saturn',surface:[204,182,135],air:[241,215,166]}
];
function makePlanet(id){return seeded(id,0x89af3,()=>{const z=id*planetSpacing+260+rnd()*380;const sector=wrap(id,planetSectors.length),[sx,sy]=planetSectors[sector];const x=sx*(108+rnd()*52)+(rnd()-.5)*22,y=sy*(100+rnd()*45)+(rnd()-.5)*18;let extras=null;if(rnd()<.46){const mode=rnd()<.56?'debris':(rnd()<.72?'moons':'mixed');extras={mode,count:2+Math.floor(rnd()*5),orbit:1.35+rnd()*.85,flatten:.34+rnd()*.18,tilt:rnd()*TAU,tiltSpin:(rnd()<.5?-1:1)*(.015+rnd()*.02),speed:(rnd()<.5?-1:1)*(.25+rnd()*.32),phase:rnd()*TAU,size:.028+rnd()*.026,color:[1,2,3,5,6][Math.floor(rnd()*5)],ring:rnd()<.62,ringWidth:.010+rnd()*.013,moonCount:mode==='moons'?1+Math.floor(rnd()*2):(mode==='mixed'&&rnd()<.72?1:0),moonOrbit:1.85+rnd()*.85,moonSize:.10+rnd()*.07,moonPhase:rnd()*TAU,moonSpeed:(rnd()<.5?-1:1)*(.11+rnd()*.08)};}return {id,sector,x,y,z,r:24+rnd()*20,tex:Math.floor(rnd()*3),color:wrap(id*3+1,planetColors.length),rot:0,spin:(rnd()<.5?-1:1)*(.12+rnd()*.10),phase:rnd()*TAU}})}
function syncWorld(travel){const k=Math.floor(travel/cellSize);if(k!==lastCell){lastCell=k;const lo=k-1,hi=k+Math.ceil(depth/cellSize)+1;for(const id of cells.keys())if(id<lo||id>hi)cells.delete(id);for(let id=lo;id<=hi;id++)if(!cells.has(id))cells.set(id,makeCell(id));stars=[];gas=[];for(let id=lo;id<=hi;id++){const c=cells.get(id);stars.push(...c.stars);gas.push(...c.gas)}}const p=Math.floor(travel/planetSpacing);if(p!==lastPlanetCell){lastPlanetCell=p;for(const id of planetCells.keys())if(id<p-1||id>p+3)planetCells.delete(id);for(let id=p-1;id<=p+3;id++)if(!planetCells.has(id))planetCells.set(id,makePlanet(id));objects=Array.from(planetCells.values())}}
let meteor=null,nextMeteor=1.8,meteorCount=0;
function newMeteor(){const side=rnd()<.5?-1:1;const x=side===1?(-.08+rnd()*.48):(1.08-rnd()*.48);const y=.05+rnd()*.5;return {born:time,x,y,vx:side*(.64+rnd()*.23),vy:.17+rnd()*.24,life:1.05+rnd()*.45,col:[1,3,5,6][Math.floor(rnd()*4)]}}
let target=0,travel=0,hover=0,hoverTarget=0,active=0,activeTarget=0,mouseX=W/2,mouseY=H/2,mx=0,my=0,tx=0,ty=0,lastInput=performance.now(),last=lastInput,time=0,touch=null,velocity=0;function move(delta){target+=delta;storyTarget+=delta;lastInput=performance.now()}function pointer(x,y){mouseX=x;mouseY=y;tx=(x/W-.5)*2;ty=(y/H-.5)*2;activeTarget=1}addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&touch===null)pointer(e.clientX,e.clientY)});document.documentElement.addEventListener('pointerleave',()=>{activeTarget=0;tx=ty=0});addEventListener('blur',()=>{activeTarget=0;hoverTarget=0;touchFinish()});addEventListener('wheel',e=>{e.preventDefault();move(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?H:1)*.48)},{passive:false});// Touch travels through the 3D volume and repels particles at the same time.
function beginFinger(x,y){touch={x,y,startX:x,startY:y,axis:null};pointer(x,y);active=1;lastInput=performance.now()}
function moveFinger(x,y){if(touch===null)return;pointer(x,y);lastInput=performance.now();const dx=x-touch.startX,dy=y-touch.startY;if(!touch.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=7){touch.axis=Math.abs(dy)>Math.abs(dx)?'y':'x';if(touch.axis==='y')move(-dy*2.25)}else if(touch.axis==='y'){move((touch.y-y)*2.25)}touch.x=x;touch.y=y}
function touchFinish(){touch=null;activeTarget=0;tx=ty=0;lastInput=performance.now();}
if(window.PointerEvent){let finger=null;canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||(finger!==null&&touch!==null))return;finger=e.pointerId;beginFinger(e.clientX,e.clientY);try{canvas.setPointerCapture(finger)}catch(_){}},{passive:true});canvas.addEventListener('pointermove',e=>{if(finger===e.pointerId)moveFinger(e.clientX,e.clientY)},{passive:true});const end=e=>{if(finger===e.pointerId){finger=null;touchFinish()}};canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);canvas.addEventListener('lostpointercapture',end)}else{canvas.addEventListener('touchstart',e=>{if(e.touches.length===1){const p=e.touches[0];beginFinger(p.clientX,p.clientY)}},{passive:true});canvas.addEventListener('touchmove',e=>{if(e.touches.length!==1)return;if(e.cancelable)e.preventDefault();const p=e.touches[0];moveFinger(p.clientX,p.clientY)},{passive:false});canvas.addEventListener('touchend',touchFinish);canvas.addEventListener('touchcancel',touchFinish)}
addEventListener('keydown',e=>{if(['ArrowDown','PageDown','ArrowUp','PageUp',' '].includes(e.key)&&!['BUTTON','A'].includes(document.activeElement.tagName)){e.preventDefault();move(['ArrowUp','PageUp'].includes(e.key)?-150:150)}});
let camX=0,camY=0,yaw=0,pitch=0;function project(x,y,z,far=depth){let dx=x-camX,dy=y-camY,dz=z-travel;if(mobile&&W<H)dx*=.62;let X=dx-yaw*dz,Y=dy-pitch*dz,Z=dz+yaw*dx+pitch*dy;if(Z<5||dz<5||dz>far)return null;let scale=F/Z;return [W*.5+X*scale,H*.5+Y*scale,scale,Z,dz]}
function visible(p,r){return p&&p[0]>-r&&p[0]<W+r&&p[1]>-r&&p[1]<H+r}function drawSprite(im,p,r,rot,a){if(!im.complete||!im.naturalWidth||!visible(p,r*1.4))return;ctx.save();ctx.globalAlpha=a;ctx.translate(p[0],p[1]);ctx.rotate(rot);let h=r*2*im.naturalHeight/im.naturalWidth;ctx.drawImage(im,-r,-h/2,r*2,h);ctx.restore()}
const halos=palette.map(col=>{let c=document.createElement('canvas');c.width=c.height=40;let x=c.getContext('2d'),g=x.createRadialGradient(20,20,0,20,20,20);g.addColorStop(0,'#ffffff');g.addColorStop(.13,col);g.addColorStop(.30,col+'50');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,40,40);return c});
// Cached diffraction sprites keep twinkles lightweight on phones.
const sparkles=palette.map(col=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.09,col);g.addColorStop(.32,col+'30');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,64,64);for(let axis=0;axis<2;axis++){x.save();x.translate(32,32);x.rotate(axis*Math.PI/2);const beam=x.createLinearGradient(-29,0,29,0);beam.addColorStop(0,col+'00');beam.addColorStop(.5,'#ffffff');beam.addColorStop(1,col+'00');x.fillStyle=beam;x.beginPath();x.moveTo(-29,0);x.lineTo(0,-1.5);x.lineTo(29,0);x.lineTo(0,1.5);x.closePath();x.fill();x.restore()}return c});
// Spherical UV projection: the visible hemisphere rotates in depth; lighting is independent of rotation.
const atmosphereImage=img(ASSETS.planetCloud),planetMaps=[],planetBuffers=new Map(),sphereGeometry=new Map();
function readMap(im){if(!im.complete||!im.naturalWidth)return null;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);return {data:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height}}
let atmosphereMap=null;const tintedPlanetMaps=new Map();
// V37: eight original spherical albedo maps. Preserve their actual RGB, not monochrome tint.
// V38: load actual Solar System Scope maps, prefer local files for the bundled server.
const planetMapFiles=["2k_earth_daymap.jpg", "2k_jupiter.jpg", "2k_mercury.jpg", "2k_neptune.jpg", "2k_mars.jpg", "2k_venus_atmosphere.jpg", "2k_uranus.jpg", "2k_saturn.jpg"], planetMapURLs=["https://cloud.solarsystemscope.com/textures/download/2k_earth_daymap.jpg", "https://cloud.solarsystemscope.com/textures/download/2k_jupiter.jpg", "https://cloud.solarsystemscope.com/textures/download/2k_mercury.jpg", "https://cloud.solarsystemscope.com/textures/download/2k_neptune.jpg", "https://cloud.solarsystemscope.com/textures/download/2k_mars.jpg", "https://cloud.solarsystemscope.com/textures/download/2k_venus_atmosphere.jpg", "https://cloud.solarsystemscope.com/textures/download/2k_uranus.jpg", "https://cloud.solarsystemscope.com/textures/download/2k_saturn.jpg"], planetMirrorFiles=["earth.jpg", "jupiter.jpg", "mercury.jpg", "neptune.jpg", "mars.jpg", "venus.jpg", "uranus.jpg", "saturn.jpg"];
const realMapStatus=planetMapFiles.map(()=> 'loading');
function loadRealMap(index){
 const candidates=[];
 if(location.protocol==='http:'||location.protocol==='https:') candidates.push('./textures/'+planetMapFiles[index]);
 candidates.push(planetMapURLs[index]);
 if(index!==5)candidates.push('https://raw.githubusercontent.com/Sanghel/solar-system-3d/develop/public/textures/'+planetMirrorFiles[index]);
 const attempt=(j)=>{if(j>=candidates.length){realMapStatus[index]='fallback';return;}
  const im=new Image();im.crossOrigin='anonymous';let done=false;
  const fail=()=>{if(done)return;done=true;clearTimeout(timer);im.onload=im.onerror=null;attempt(j+1)};
  const timer=setTimeout(fail,8000);im.onerror=fail;
  im.onload=()=>{if(done)return;try{const c=document.createElement('canvas');c.width=Math.min(1024,im.naturalWidth);c.height=Math.round(c.width*im.naturalHeight/im.naturalWidth);if(!c.width||!c.height||Math.abs(c.width/c.height-2)>.15)throw Error('Invalid planet map');const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);planetMaps[index]={data:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height};done=true;clearTimeout(timer);realMapStatus[index]='real';for(const b of planetBuffers.values())b.last=-999;}catch(e){fail()}};
  im.src=candidates[j];
 };attempt(0);
}
planetMapFiles.forEach((_,i)=>loadRealMap(i));
function planetMapFor(o){const k=o.color;return planetMaps[k]||(planetMaps[k]=readMap(planets[k]));}

function sphereData(n){if(sphereGeometry.has(n))return sphereGeometry.get(n);const c=Math.cos(.20),s=Math.sin(.20),a=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=(x+.5-n/2)/(n*.47),Y=(y+.5-n/2)/(n*.47),r2=X*X+Y*Y;if(r2>1)continue;const Z=Math.sqrt(1-r2),u=Math.atan2(X*c+Y*s,Z)/TAU+.5,v=Math.asin(clamp(Y*c-X*s,-1,1))/Math.PI+.5;const sun=Math.max(0,-X*.52-Y*.33+Z*.787),light=.16+.94*Math.pow(sun,.68),rim=Math.pow(1-Z,3.5)*(.20+.80*Math.max(0,-X*.65-Y*.30+Z*.55));a.push({i:(y*n+x)*4,u,v,light,rim,alpha:clamp((1-Math.sqrt(r2))*n*.47,0,1)})}sphereGeometry.set(n,a);return a}
function drawPlanet(o,p,r){if(r<.35)return;let map=planetMapFor(o);atmosphereMap=atmosphereMap||readMap(atmosphereImage);if(!map||!atmosphereMap)return;const n=r<18?48:r<55?96:r<110?144:mobile?192:256;let b=planetBuffers.get(o);if(!b||b.n!==n){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');b={n,c,x,im:x.createImageData(n,n),last:-999};planetBuffers.set(o,b)}

// The cloud layer uses a different angular velocity; no rotation of the screen-space sprite.
if(time-b.last>1/(mobile?15:22)){b.last=time;const d=b.im.data,spin=o.phase/TAU+time*o.spin/TAU,cloudSpin=o.phase/TAU+time*o.spin*1.65/TAU+.17,air=atmosphereMap,glow=planetColors[o.color].air;for(const q of sphereData(n)){const u=wrap(q.u+spin,1),v=clamp(q.v,0,.99999),k=(Math.floor(v*map.h)*map.w+Math.floor(u*map.w))*4;const ca=(Math.floor(v*air.h)*air.w+Math.floor(wrap(q.u+cloudSpin,1)*air.w))*4,cloud=air.data[ca]/255*([.38,.025,0,.018,.025,.025,.018,.015][o.color]);for(let j=0;j<3;j++){const surface=map.data[k+j];d[q.i+j]=clamp((surface*(1-cloud)+glow[j]*cloud)*q.light+glow[j]*q.rim*([.30,.11,.015,.23,.14,.19,.22,.10][o.color]),0,255)}d[q.i+3]=Math.round(q.alpha*255)}b.x.putImageData(b.im,0,0)}ctx.globalAlpha=1;ctx.drawImage(b.c,p[0]-r/.94,p[1]-r/.94,r*2/.94,r*2/.94)}
// V39: sphere-aware depth compositing. The surface is opaque except for its antialiased edge.
let depthStats={front:0,behind:0,planets:0};
function starDepthLayer(draw,x,y,z,margin){let layer=-1,behind=false;for(let i=0;i<draw.length;i++){const [,p,r]=draw[i],dx=x-p[0],dy=y-p[1],d2=dx*dx+dy*dy,reach=r+margin;if(d2>reach*reach)continue;const surfaceZ=p[3]-(r/p[2])*Math.sqrt(Math.max(0,1-d2/(r*r)));if(z<surfaceZ){layer=i}else if(d2<r*r){behind=true}}if(behind)depthStats.behind++;return layer}
function paintDepthStar(s,x,y,r,a,near,pulse,glow,speedTrail,z){ctx.globalAlpha=a;ctx.fillStyle=palette[s.col];if(r<1.2){ctx.fillRect(x-r*.5,y-r*.5,r,r)}else{ctx.drawImage(halos[s.col],x-r*2.4,y-r*2.4,r*4.8,r*4.8);ctx.globalAlpha=a*.7;ctx.fillRect(x-.45,y-.45,.9,.9)}if(near>.2&&((pulse>.78&&s.r>1.45)||glow>.28&&s.r>.68)){let size=clamp(r*(3.6+glow*5+pulse*1.8),4,26);ctx.globalAlpha=clamp(near*(pulse*.52+glow*.95),0,.92);ctx.drawImage(sparkles[s.col],x-size/2,y-size/2,size,size)}if(speedTrail&&z<180&&r>1.4){ctx.globalAlpha=a*.15;ctx.strokeStyle=palette[s.col];ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-(x-W*.5)*.017,y-(y-H*.5)*.017);ctx.stroke()}}
function render(dt){syncWorld(travel);ctx.setTransform(D,0,0,D,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=bgGradient;ctx.fillRect(0,0,W,H);
camX=38*Math.sin(travel*.0044)+18*Math.sin(travel*.0018)+mx*7;camY=19*Math.sin(travel*.006)-my*5;yaw=.07*Math.cos(travel*.0044)+mx*.036-.07;pitch=.045*Math.sin(travel*.006)+my*.035;
ctx.globalCompositeOperation='screen';
const cloudDraw=[];
for(const o of gas){const t=time*.22+o.phase;const p=project(o.x+Math.sin(t)*18+Math.cos(t*.61)*8,o.y+Math.cos(t*.82)*14,o.z);if(!p||p[4]<30||p[4]>depth)continue;const r=Math.min(mobile?W*1.55:W*2.4,o.r*p[2])*(1+.055*Math.sin(t*.73));if(visible(p,r*1.4))cloudDraw.push([o,p,r,t])}
cloudDraw.sort((a,b)=>b[1][3]-a[1][3]);for(const [o,p,r,t] of cloudDraw){const fade=smooth(30,160,p[4])*(1-smooth(depth-800,depth,p[4]));const alpha=o.a*fade*(.80+.09*Math.sin(t*.9));drawSprite(clouds[o.tex],p,r,o.rot+.16*Math.sin(t*.65),alpha)}
ctx.globalCompositeOperation='source-over';
ctx.globalAlpha=1;let draw=[];for(const o of planetBuffers.keys())if(!objects.includes(o))planetBuffers.delete(o);for(const o of objects){const p=project(o.x+Math.sin(time*.12+o.phase)*3,o.y+Math.cos(time*.15+o.phase)*3,o.z,planetHorizon);if(!p)continue;const r=Math.min(H*.33,o.r*p[2])*(1-smooth(1000,planetHorizon,p[4]));if(r>=.35&&visible(p,r*1.1))draw.push([o,p,r])}draw.sort((a,b)=>b[1][3]-a[1][3]);
const foreground=draw.map(()=>[]);depthStats={front:0,behind:0,planets:draw.length};
// Cursor repulsion is spring-based, so stars drift back smoothly after the mouse leaves.
const radius=Math.max(mobile?96:92,Math.min(W,H)*(mobile?.255:.205));const repelStrength=mobile?122:158;const spring=1-Math.exp(-dt*10),speedTrail=Math.abs(velocity)>85;for(const s of stars){if(s.z-travel<5||s.z-travel>depth){s.dx=s.dy=0;continue}let p=project(s.x,s.y,s.z);if(!p||!visible(p,180)){s.dx=0;s.dy=0;continue}let x=p[0],y=p[1],force=0,glow=0,wantX=0,wantY=0;if(active>.0001||hover>.0001){let dx=x-mouseX,dy=y-mouseY,dist=Math.hypot(dx,dy)||.1;force=Math.max(0,1-dist/radius);const reach=1-smooth(350,1250,p[4]);force=Math.pow(force,1.72)*active*reach;let hx=x-W*.5,hy=y-H*.53,hd=Math.hypot(hx,hy)||1;let push=hover*reach*(40+100*Math.exp(-hd/Math.max(200,H*.65)));wantX=dx/dist*force*repelStrength+hx/hd*push;wantY=dy/dist*force*repelStrength+hy/hd*push;glow=active*reach*Math.pow(Math.max(0,1-dist/(radius*1.15)),1.25);}s.dx+=(wantX-s.dx)*spring;s.dy+=(wantY-s.dy)*spring;x+=s.dx;y+=s.dy;let near=smooth(5,65,p[4])*(1-smooth(depth-700,depth,p[4])),tw=.5+.5*Math.sin(time*(1.15+s.a*2.4)+s.phase*9),pulse=Math.pow(tw,9),r=clamp(s.r*(.48+Math.min(1.85,p[2]*.30)),.45,4.0)*(1+force*.85+pulse*.14);let a=clamp(s.a*(.64+.36*tw)*near*(1+glow*1.8),0,1);const layer=starDepthLayer(draw,x,y,p[3],Math.max(r*2.4,near>.2&&((pulse>.78&&s.r>1.45)||glow>.28&&s.r>.68)?clamp(r*(3.6+glow*5+pulse*1.8),4,26)/2:0));
if(layer>=0){foreground[layer].push([s,x,y,r,a,near,pulse,glow,speedTrail,p[3]]);depthStats.front++}else{paintDepthStar(s,x,y,r,a,near,pulse,glow,speedTrail,p[3])}
}
ctx.globalAlpha=1;
for(let i=0;i<draw.length;i++){const [o,p,r]=draw[i];drawPlanet(o,p,r);for(const q of foreground[i])paintDepthStar(...q)}
ctx.globalAlpha=1;
// One occasional shooting star at a time. Its full trail travels and then fades away.
if(!reduced&&!meteor&&time>=nextMeteor){meteor=newMeteor();meteorCount++}if(meteor){let m=meteor,t=(time-m.born)/m.life;if(t>=1){meteor=null;nextMeteor=time+3.8+rnd()*5.2}else{let x=(m.x+m.vx*t)*W,y=(m.y+m.vy*t)*H,tail=Math.min(.21,t),qx=x-m.vx*tail*W,qy=y-m.vy*tail*H;let a=Math.min(1,t*9,(1-t)*6),col=palette[m.col];if(a>0){ctx.globalAlpha=a*.85;let g=ctx.createLinearGradient(qx,qy,x,y);g.addColorStop(0,col+'00');g.addColorStop(.65,col+'30');g.addColorStop(1,'#ffffff');ctx.strokeStyle=g;ctx.lineWidth=mobile?1:1.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(qx,qy);ctx.lineTo(x,y);ctx.stroke();let r=mobile?5:7;ctx.drawImage(halos[m.col],x-r,y-r,r*2,r*2);ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.fillRect(x-.6,y-.6,1.2,1.2);ctx.globalAlpha=1}}}
// Gentle cinematic edge shading, without aggressive bloom.
ctx.fillStyle=edgeGradient;ctx.fillRect(0,0,W,H);}

// Narrative is driven by deliberate scroll/swipe input, not the idle camera drift.
const chapters=[
 {label:'01 / The departure',title:['BEYOND','THE KNOWN'],telemetry:['GALAXY EXPLORATION','OUTER REACHES / NAV ACTIVE','NAV 01 / 00:02:12'],side:'left'},
 {label:'02 / Stellar origins',title:['BORN FROM','STARDUST'],telemetry:['STELLAR ORIGINS','COSMIC DUST / STAR FORMATION'],side:'low-right'},
 {label:'04 / The distant worlds',title:['WORLDS','UNSEEN'],telemetry:['DISTANT WORLDS','ORBITAL SCAN / DEEP FIELD','ORBIT 07 / 18.42 AU'],side:'high-left',span:900,hold:465},
 {label:'07 / Ancient light',title:['ACROSS','THE AGES'],telemetry:['ANCIENT LIGHT','PHOTON FIELD / COSMIC HISTORY','FIELD 082 / 436.8 NM'],side:'right'},
 {label:'05 / Deep space',title:['A QUIET','INFINITY'],telemetry:['DEEP SPACE','LOW SIGNAL / INFINITE RANGE','SIGNAL 00:04:28 / 0.03 Hz'],side:'center',span:1260,hold:1010},
 {label:'06 / The unknown',title:['THERE IS','NO END'],telemetry:['UNKNOWN TERRITORY','NAV ACTIVE / UNCHARTED SPACE'],side:'left'},
 {label:'08 / A new horizon',title:['FOLLOW','THE LIGHT'],telemetry:['BEYOND THE HORIZON','TRAJECTORY / OPEN SPACE'],side:'low-left'}
];
const story=document.getElementById('story'),storyTitle=document.getElementById('storyTitle'),storyLines=storyTitle.querySelectorAll('.story-line'),storySupport=document.getElementById('storySupport');
const openingStoryPhase=100;let storyTarget=openingStoryPhase,storyTravel=openingStoryPhase,storyChapter=null,storyVisible=false,lastStoryAlpha=null;const storyTimeline=chapters.reduce((list,c)=>{const start=list.length?list[list.length-1].end:0;list.push({start,end:start+(c.span||740),c});return list},[]);const storyCycle=storyTimeline[storyTimeline.length-1].end;
function buildTitle(c){let i=0;storyTitle.setAttribute('aria-label',c.title.join(' '));for(let row=0;row<storyLines.length;row++){const line=storyLines[row];line.textContent='';line.setAttribute('aria-hidden','true');for(const char of Array.from(c.title[row])){if(char===' '){line.appendChild(document.createTextNode(' '));continue}const letter=document.createElement('span');letter.className='story-letter';letter.textContent=char;letter.style.setProperty('--delay',(i++*17)+'ms');line.appendChild(letter)}}}
function updateStory(sm){storyTravel+=(storyTarget-storyTravel)*sm;const cycle=Math.floor(storyTravel/storyCycle),local=wrap(storyTravel,storyCycle);const slot=storyTimeline.findIndex(e=>local<e.end),entry=storyTimeline[slot],idx=cycle*chapters.length+slot,phase=local-entry.start,hold=entry.c.hold||500;let a=smooth(14,80,phase)*(1-smooth(hold,hold+135,phase));if(reduced){a=a>.15?1:0}if(idx!==storyChapter){storyChapter=idx;const c=entry.c;if(matchMedia("(max-width:720px),(pointer:coarse)").matches&&storyVisible){story.classList.remove("visible");storyVisible=false;void story.offsetWidth;}story.dataset.side=c.side;buildTitle(c);document.getElementById('telemetryPrimary').textContent=c.telemetry[0];document.getElementById('telemetrySecondary').textContent=c.telemetry[1];const numeric=document.getElementById('telemetryNumeric');numeric.textContent=c.telemetry[2]||'';numeric.hidden=!c.telemetry[2];}const alpha=a.toFixed(3);if(alpha!==lastStoryAlpha){lastStoryAlpha=alpha;story.style.setProperty('--story-alpha',alpha);story.style.setProperty('--story-offset',(reduced?0:(1-a)*14)+'px');}const vis=a>.008;if(vis!==storyVisible){storyVisible=vis;story.classList.toggle('visible',vis);story.setAttribute('aria-hidden',String(!vis));}}


let distance=document.getElementById('distance'),sector=document.getElementById('sector'),progress=document.getElementById('progress');let lastDraw=0,frames=0,lastReadout=0;let sceneFrame=0;function frame(now){sceneFrame=0;if(document.hidden)return;if(mobile&&now-lastDraw<31){sceneFrame=requestAnimationFrame(frame);return}lastDraw=now;let dt=Math.min(.10,(now-last)/1000);last=now;let sm=1-Math.exp(-dt*5);mx+=(tx-mx)*sm;my+=(ty-my)*sm;active+=(activeTarget-active)*sm;hover+=(hoverTarget-hover)*sm;if(!reduced&&now-lastInput>2200&&hoverTarget===0&&touch===null)target+=dt*(mobile?19:10);let old=travel;travel+=(target-travel)*sm*(1-hover*.88);velocity+=( (travel-old)/Math.max(dt,.001)-velocity)*sm;time+=dt*(reduced?0:1);updateStory(sm);render(dt);frames++;if(!canvas.classList.contains("ready")){canvas.classList.add("ready");document.documentElement.classList.add("running")}if(now-lastReadout>=80||frames===1){lastReadout=now;let leg=Math.floor(travel/700),zone=wrap(leg,4);distance.textContent='FLIGHT — '+(travel<0?'−':'+')+String(Math.floor(Math.abs(travel))).padStart(4,'0')+' AU';sector.textContent=['01 / OUTER REACHES','02 / THE NEBULAE','03 / DEEP SPACE','04 / BEYOND THE LIGHT'][zone];}if(filter&&audio&&Math.abs(hover-audioHover)>.025){audioHover=hover;filter.frequency.setTargetAtTime(1650-1150*hover,audio.currentTime,.4);}sceneFrame=requestAnimationFrame(frame)}
if(mobile)document.querySelector(".controls span").textContent="SWIPE TO WANDER";function reset(){target=0;travel=0;storyTarget=openingStoryPhase;storyTravel=openingStoryPhase;hoverTarget=0;lastInput=performance.now()}document.getElementById('home').onclick=e=>{e.preventDefault();reset()};let notice=document.getElementById('notice'),timer;function flash(text){notice.textContent=text;notice.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>notice.classList.remove('on'),2400)}let audio=null,gain=null,filter=null,playing=false,audioHover=0;
// V33: original cinematic score synthesized locally, no sampled film music.
function buildSpaceSound(){
 const A=window.AudioContext||window.webkitAudioContext;
 if(!A)throw new Error('Web Audio unavailable');audio=new A();
 gain=audio.createGain();gain.gain.value=0;
 filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1650;filter.Q.value=.25;
 const high=audio.createBiquadFilter();high.type='highpass';high.frequency.value=32;
 const comp=audio.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=3;
 filter.connect(high);high.connect(comp);comp.connect(gain);gain.connect(audio.destination);
 const bus=audio.createGain();bus.gain.value=.7;bus.connect(filter);
 // Short synthesized stereo room response, generated once at activation.
 const sr=audio.sampleRate,N=Math.floor(sr*3.4),ir=audio.createBuffer(2,N,sr);
 for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let soft=0;for(let i=0;i<N;i++){soft=.65*soft+.35*(Math.random()*2-1);d[i]=soft*Math.pow(1-i/N,2.5)*.65;}}
 const hall=audio.createConvolver();hall.buffer=ir;const wet=audio.createGain();wet.gain.value=.38;bus.connect(hall);hall.connect(wet);wet.connect(filter);
 // Slow, original modal harmonic progression; independent pipe-organ voices.
 const chords=[[38,45,50,53,57],[36,43,48,50,55],[41,48,53,55,60],[34,41,46,50,53],[39,46,51,53,58],[36,43,48,51,58]];
 const hz=n=>440*Math.pow(2,(n-69)/12);
 const wave=audio.createPeriodicWave(new Float32Array([0,0,0,0,0,0,0,0]),new Float32Array([0,1,.31,.18,.10,.04,.025,.015]));
 const t0=audio.currentTime+.08,period=14,cycle=period*chords.length;
 const voices=chords[0].map((_,i)=>{const o=audio.createOscillator(),v=audio.createGain();o.setPeriodicWave(wave);o.detune.value=[0,-3,2,-2,4][i];v.gain.value=0;o.connect(v);if(audio.createStereoPanner){const p=audio.createStereoPanner();p.pan.value=[0,-.36,.34,-.55,.52][i];v.connect(p);p.connect(bus)}else v.connect(bus);o.start(t0);return {o,v}});
 const volumes=[.095,.045,.038,.027,.025];let scheduled=0;
 function schedule(){const until=audio.currentTime+18;while(t0+scheduled*period<until){const k=scheduled++,ch=chords[k%chords.length],t=t0+k*period;voices.forEach(({o,v},i)=>{const g=v.gain;const base=volumes[i];o.frequency.setValueAtTime(hz(ch[i]),t);g.setValueAtTime(.0001,t);g.linearRampToValueAtTime(base,t+3.4+i*.35);g.linearRampToValueAtTime(base*.86,t+period-3.1);g.linearRampToValueAtTime(.0001,t+period-.06)});}}
 schedule();setInterval(()=>{if(audio&&audio.state==='running')schedule()},900);
 // Deep pedal and restrained breathing pulse, not a recognizable melody.
 const pedal=audio.createOscillator(),pv=audio.createGain();pedal.type='sine';pedal.frequency.value=36.708;pv.gain.value=.038;pedal.connect(pv);pv.connect(bus);pedal.start(t0);
 const pulse=audio.createOscillator(),pg=audio.createGain();pulse.type='sine';pulse.frequency.value=.38;pg.gain.value=.013;pulse.connect(pg);pg.connect(pv.gain);pulse.start(t0);
}
const sound=document.getElementById('sound');let audioBusy=false;sound.onclick=async()=>{if(audioBusy)return;audioBusy=true;try{if(!audio)buildSpaceSound();await audio.resume();playing=!playing;gain.gain.cancelScheduledValues(audio.currentTime);gain.gain.setTargetAtTime(playing?.78:0,audio.currentTime,.45);sound.setAttribute('aria-pressed',String(playing))}catch(e){flash('Audio unavailable in this browser')}finally{audioBusy=false}};
window.__astral={get depthStats(){return {...depthStats}},get planetTextureStatus(){return realMapStatus.slice()},get storyTravel(){return storyTravel},get storyChapter(){return storyChapter},get travel(){return travel},get target(){return target},get hover(){return hover},get count(){return stars.filter(s=>s.z>travel&&s.z<travel+depth).length},get visiblePlanets(){return objects.filter(o=>o.z-travel>5&&o.z-travel<planetHorizon).length},get planetLayout(){return objects.map(o=>({id:o.id,sector:o.sector,color:planetColors[o.color].name,x:o.x,y:o.y,z:o.z,r:o.r}))},get planetSizes(){return objects.map(o=>{const p=project(o.x,o.y,o.z,planetHorizon);return p?{distance:p[4],radius:Math.min(H*.33,o.r*p[2])*(1-smooth(1000,planetHorizon,p[4]))}:null}).filter(Boolean)},get cell(){return lastCell},get active(){return active},get gestureAxis(){return touch?.axis||null},get fingerPosition(){return [mouseX,mouseY]},get frames(){return frames},get meteorCount(){return meteorCount},get time(){return time},get period(){return depth},get audioState(){return audio?audio.state:"off"},get audioPlaying(){return playing}};
document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(sceneFrame);sceneFrame=0;}else if(!sceneFrame){last=performance.now();sceneFrame=requestAnimationFrame(frame);}});
frame(performance.now());})();
;
(()=>{const ns='http://www.w3.org/2000/svg',buttons=[...document.querySelectorAll('.social,#sound')];const make=(name,attrs)=>{const n=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};const rings=buttons.map((el,i)=>{const id='astral-ring-'+i,svg=make('svg',{class:'proximity-ring',viewBox:'0 0 100 100','aria-hidden':'true'}),defs=make('defs',{}),g=make('radialGradient',{id,gradientUnits:'userSpaceOnUse',cx:50,cy:0,r:72});for(const [offset,opacity] of [['0%','1'],['25%','.9'],['70%','.24'],['100%','0']])g.appendChild(make('stop',{offset,'stop-color':'#fff','stop-opacity':opacity}));defs.appendChild(g);svg.append(defs,make('circle',{cx:50,cy:50,r:48.6,fill:'none',stroke:'url(#'+id+')','stroke-width':'2.15'}));el.appendChild(svg);return {el,g}});let x=0,y=0,queued=false;function paint(){queued=false;for(const {el,g} of rings){const b=el.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy),edge=Math.max(0,d-b.width/2),reach=Math.max(0,1-edge/92),strength=reach*reach;el.style.setProperty('--proximity',strength.toFixed(3));const scale=50/Math.max(1,d);g.setAttribute('cx',50+dx*scale);g.setAttribute('cy',50+dy*scale);}}function track(e){if(e.pointerType==='touch')return;x=e.clientX;y=e.clientY;if(!queued){queued=true;requestAnimationFrame(paint)}}function clear(){for(const {el} of rings)el.style.setProperty('--proximity','0')}window.addEventListener('pointermove',track,{passive:true});document.documentElement.addEventListener('pointerleave',clear);window.addEventListener('blur',clear);for(const {el,g} of rings){el.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){g.setAttribute('cx',50);g.setAttribute('cy',0);el.style.setProperty('--proximity','1')}});el.addEventListener('pointerup',e=>{if(e.pointerType==='touch')clear()});el.addEventListener('pointercancel',clear);el.addEventListener('focus',()=>{g.setAttribute('cx',50);g.setAttribute('cy',0);el.style.setProperty('--proximity','1')});el.addEventListener('blur',()=>el.style.setProperty('--proximity','0'))}})();
;

(()=>{
 const symbols='!#%&*+?/@$<>[]{}=~';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 for(const el of document.querySelectorAll('nav > span')){
  const word=el.textContent.trim().toUpperCase();
  el.classList.add('scramble-item');el.setAttribute('aria-label',word);el.textContent='';
  const cells=Array.from(word,char=>{
   const slot=document.createElement('span'),size=document.createElement('span'),glyph=document.createElement('span');
   slot.className='scramble-cell';size.className='scramble-size';glyph.className='scramble-glyph';
   size.textContent=char;glyph.textContent=char;slot.setAttribute('aria-hidden','true');slot.append(size,glyph);el.append(slot);return glyph;
  });
  let raf=0;
  const restore=()=>{cells.forEach((g,i)=>{g.textContent=word[i];g.classList.remove('scrambling')});};
  function run(){
   cancelAnimationFrame(raf);if(reduced.matches){restore();return;}
   const start=performance.now();let lastTick=-1;
   function tick(now){
    const elapsed=Math.max(0,now-start),stagger=100,duration=250,step=Math.floor(elapsed/65),finished=elapsed>=(word.length-1)*stagger+duration;
    if(step!==lastTick||finished){
     lastTick=step;
     cells.forEach((g,i)=>{const age=elapsed-i*stagger;const changing=age>=0&&age<duration;g.textContent=changing?symbols[Math.floor(Math.random()*symbols.length)]:word[i];g.classList.toggle('scrambling',changing)});
    }
    if(!finished)raf=requestAnimationFrame(tick);else restore();
   }
   tick(start);
  }
  el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')run()});
 }
})();

;

// V35: magnetic micro-interactions, including the top navigation. No scene or touch changes.
(()=>{
 const fine=matchMedia('(any-hover: hover) and (any-pointer: fine)');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const items=Array.from(document.querySelectorAll('.header-end .menu,.social,#sound,nav > .scramble-item'),el=>({el,x:0,y:0,tx:0,ty:0,vx:0,vy:0}));
 let raf=0,last=0;
 function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
 function step(now){
  raf=0;const dt=Math.min(1/30,Math.max(1/240,(now-last)/1000));last=now;let moving=false;
  for(const q of items){
   // Damped spring, substepped for stable motion even at lower frame rates.
   for(let j=0;j<3;j++){const h=dt/3;q.vx+=(220*(q.tx-q.x)-26*q.vx)*h;q.vy+=(220*(q.ty-q.y)-26*q.vy)*h;q.x+=q.vx*h;q.y+=q.vy*h;}
   if(Math.abs(q.x-q.tx)+Math.abs(q.y-q.ty)+Math.abs(q.vx)+Math.abs(q.vy)<.06){q.x=q.tx;q.y=q.ty;q.vx=q.vy=0}else moving=true;
   q.el.style.translate=(q.x||q.y)?`${q.x.toFixed(2)}px ${q.y.toFixed(2)}px`:'';
  }
  if(moving)raf=requestAnimationFrame(step);
 }
 function reset(){for(const q of items){q.tx=q.ty=0}wake()}
 function move(e){
  if(e.pointerType==='touch'||!fine.matches||reduced.matches){reset();return}
  let best=null,weight=0,dx=0,dy=0;
  // Measure the stationary center (subtract the current animated offset).
  for(const q of items){const b=q.el.getBoundingClientRect();if(!b.width||!b.height)continue;
   const x=e.clientX-(b.left+b.width/2-q.x),y=e.clientY-(b.top+b.height/2-q.y),d=Math.hypot(x,y),reach=Math.max(b.width,b.height)/2+40;
   const w=Math.max(0,1-d/reach);if(w>weight){best=q;weight=w;dx=x;dy=y;}
  }
  for(const q of items){q.tx=q.ty=0}
  if(best){const d=Math.hypot(dx,dy),pull=Math.min(12,d*.42)*Math.min(1,weight*1.8),f=pull/Math.max(1,d);best.tx=dx*f;best.ty=dy*f;}
  wake();
 }
 window.addEventListener('pointermove',move,{passive:true});
 document.documentElement.addEventListener('pointerleave',reset);
 window.addEventListener('pointercancel',reset);window.addEventListener('blur',reset);window.addEventListener('resize',reset,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
})();

;

// V36: bounded comet trail, event-driven and independent of the space engine.
(()=>{
 const fine=matchMedia('(any-hover: hover) and (any-pointer: fine)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const SIZE=288,C=SIZE/2,LIFE=310,LENGTH=126,MAX=42;
 const layer=document.createElement('canvas');layer.id='cometCursor';layer.setAttribute('aria-hidden','true');
 const ctx=layer.getContext('2d');if(!ctx)return;
 document.body.appendChild(layer);
 let dpr=1,points=[],head=null,raf=0,active=false;
 function resize(){dpr=Math.min(2,Math.max(1,devicePixelRatio||1));layer.width=layer.height=Math.round(SIZE*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(active)wake()}
 function wake(){if(!raf)raf=requestAnimationFrame(paint)}
 function clear(){if(raf)cancelAnimationFrame(raf);raf=0;active=false;head=null;points=[];document.documentElement.classList.remove('comet-active');ctx.clearRect(0,0,SIZE,SIZE)}
 function move(e){
  if(e.pointerType==='touch'||!fine.matches||reduced.matches){clear();return}
  const now=performance.now(),x=e.clientX,y=e.clientY;
  if(!head||now-head.t>LIFE){points=[];head={x,y,t:now};}
  else if(Math.hypot(x-head.x,y-head.y)>.25){
   const prev=head,dist=Math.hypot(x-prev.x,y-prev.y);
   if(dist>240)points=[];
   else{const steps=Math.min(24,Math.max(1,Math.ceil(dist/6)));for(let j=0;j<steps;j++){const f=j/steps;points.push({x:prev.x+(x-prev.x)*f,y:prev.y+(y-prev.y)*f,t:prev.t+(now-prev.t)*f})}}
   head={x,y,t:now};if(points.length>MAX)points.splice(0,points.length-MAX);
  }
  if(!active){active=true;document.documentElement.classList.add('comet-active')}
  layer.style.transform=`translate3d(${head.x-C}px,${head.y-C}px,0)`;wake();
 }
 function paint(now){
  raf=0;if(!active||!head)return;
  ctx.clearRect(0,0,SIZE,SIZE);
  points=points.filter(p=>now-p.t<LIFE);
  const path=[{x:C,y:C,t:head.t,d:0}];let prev=head,total=0;
  for(let i=points.length-1;i>=0;i--){const p=points[i],dx=p.x-prev.x,dy=p.y-prev.y,dist=Math.hypot(dx,dy);if(dist<.05)continue;const left=LENGTH-total;if(left<=0)break;const f=Math.min(1,left/dist);total+=dist*f;path.push({x:prev.x+dx*f-head.x+C,y:prev.y+dy*f-head.y+C,t:prev.t+(p.t-prev.t)*f,d:total});prev=p;if(f<1)break;}
  const fade=Math.max(0,1-(now-head.t)/LIFE);
  if(path.length>1&&fade>0){
   ctx.lineCap='round';ctx.lineJoin='round';
   // Draw from the oldest end forward; three narrow layers create a soft taper.
   for(let i=path.length-1;i>0;i--){const a=path[i],b=path[i-1],k=Math.max(0,1-(a.d+b.d)/2/LENGTH),age=Math.max(0,1-(now-(a.t+b.t)/2)/LIFE),strength=Math.pow(k,1.15)*age*fade;if(strength<.005)continue;
    const ex=i===1?b.x:(b.x+path[i-2].x)/2,ey=i===1?b.y:(b.y+path[i-2].y)/2;
    const sx=i===path.length-1?a.x:(a.x+b.x)/2,sy=i===path.length-1?a.y:(a.y+b.y)/2;
    ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo(b.x,b.y,ex,ey);
    ctx.strokeStyle=`rgba(84,140,255,${strength*.13})`;ctx.lineWidth=.5+9*k;ctx.stroke();
    ctx.strokeStyle=`rgba(146,205,255,${strength*.4})`;ctx.lineWidth=.4+4.3*k;ctx.stroke();
    ctx.strokeStyle=`rgba(241,249,255,${strength*.92})`;ctx.lineWidth=.3+1.8*k;ctx.stroke();
   }
  }
  // A compact comet nucleus remains precisely on the actual pointer hotspot.
  const halo=ctx.createRadialGradient(C,C,0,C,C,11);halo.addColorStop(0,'rgba(255,255,255,.96)');halo.addColorStop(.24,'rgba(194,226,255,.70)');halo.addColorStop(.52,'rgba(99,158,255,.20)');halo.addColorStop(1,'rgba(99,158,255,0)');ctx.fillStyle=halo;ctx.fillRect(C-11,C-11,22,22);
  ctx.fillStyle='#f7fbff';ctx.beginPath();ctx.arc(C,C,2.35,0,Math.PI*2);ctx.fill();
  if(points.length&&fade>0)wake();else points=[];
 }
 resize();window.addEventListener('resize',resize,{passive:true});window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')clear()},{passive:true});document.documentElement.addEventListener('pointerleave',clear);window.addEventListener('pointercancel',clear);window.addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});for(const m of [fine,reduced]){if(m.addEventListener)m.addEventListener('change',clear);else m.addListener(clear)}
})();

(()=>{const sync=()=>document.documentElement.toggleAttribute("data-page-hidden",document.hidden);document.addEventListener("visibilitychange",sync);sync();})();
