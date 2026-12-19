const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".card").forEach(c=>{
c.onpointermove=e=>{if(still||e.pointerType!=="mouse")return;const r=c.getBoundingClientRect();c.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};
c.onpointerleave=()=>c.style.transform="";
});
try{
const cv=document.getElementById("scene");
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100);
C.position.set(0,3,13);C.lookAt(0,0,0);
S.add(new THREE.AmbientLight(0xffffff,.65));
const sun=new THREE.DirectionalLight(0xffffff,.7);sun.position.set(4,8,6);S.add(sun);
const G=new THREE.Group();S.add(G);
function label(text){
const c=document.createElement("canvas");c.width=512;c.height=128;const x=c.getContext("2d");
x.fillStyle="rgba(23,19,58,.9)";x.fillRect(48,24,416,80);
x.fillStyle="#fff";x.font="700 44px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(text,256,66);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));
s.scale.set(3,.75,1);return s;
}
const layers=[
["React frontend",new THREE.BoxGeometry(3.6,.25,2.4),0x22c3e6,1],
["Spring Boot API",new THREE.BoxGeometry(2.8,.8,2.8),0x4fbf5b,0],
["MySQL database",new THREE.CylinderGeometry(1.6,1.6,.9,40),0xf29a2e,-1]
].map(([name,geo,color,level])=>{
const g=new THREE.Group();
g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.35,metalness:.2})));
g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.6})));
const l=label(name);l.position.set(0,0,2);g.add(l);
g.userData.level=level;G.add(g);return g;
});
const dots=Array.from({length:14},(_,i)=>{
const d=new THREE.Mesh(new THREE.SphereGeometry(.09,12,12),new THREE.MeshBasicMaterial({color:i%2?0xff5fa2:0x8a63ff}));
G.add(d);return d;
});
const pts=[];for(let i=0;i<900;i++)pts.push((Math.random()-.5)*40,(Math.random()-.5)*30,(Math.random()-.5)*20-6);
const stars=new THREE.Points(new THREE.BufferGeometry().setAttribute("position",new THREE.Float32BufferAttribute(pts,3)),new THREE.PointsMaterial({color:0x8a7be0,size:.07}));
S.add(stars);
let spin=.6,drag=null,wide=true;
addEventListener("pointerdown",e=>{if(!e.target.closest("a,.card"))drag=e.clientX});
addEventListener("pointermove",e=>{if(drag!==null){spin+=(e.clientX-drag)*.01;drag=e.clientX}});
["pointerup","pointercancel"].forEach(n=>addEventListener(n,()=>drag=null));
function size(){
const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();
wide=w>760;G.position.set(wide?2.8:0,wide?0:1.6,0);G.scale.setScalar(wide?1:.65);
}
addEventListener("resize",size);size();
(function tick(t){
const p=Math.min(scrollY/innerHeight,1),time=still?0:t*.001||0;
if(!still&&drag===null)spin+=.003;
G.rotation.y=spin+p*2;
layers.forEach(l=>l.position.y=l.userData.level*(1.6+p*.8)+Math.sin(time*1.5+l.userData.level)*.08);
dots.forEach((d,i)=>{const k=(time*.35+i/14)%1,a=i*2.4;d.position.set(Math.cos(a)*.7,(i%2?k:1-k)*3.6-1.8,Math.sin(a)*.7)});
stars.rotation.y=time*.02;
cv.style.opacity=1-p*.75;
R.render(S,C);requestAnimationFrame(tick);
})(0);
}catch(e){document.getElementById("scene").remove()}
