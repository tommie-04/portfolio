import {endpoint,orchestrate} from './models.js'
import {finish} from './finish.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {examples,chars,limit,taskFor} from './instructions.js'
import {crew} from './journey.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s), V=T.Vector3,pi=Math.PI
const scene=new T.Scene(), camera=new T.OrthographicCamera(-10,10,10,-10,.1,130)
const renderer=new T.WebGLRenderer({antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
const draw=finish(renderer,scene,camera)
const canvas=renderer.domElement
document.body.prepend(canvas)
scene.add(new T.HemisphereLight(0xfff6e0,0xffeedb,1.64))
const sun=new T.DirectionalLight(0xffefd7,2.45)
sun.position.set(-10,21,9);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:45})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;sun.shadow.bias=-.00025
scene.add(sun)
let seed=81
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const pick=a=>a[Math.floor(rand()*a.length)]
function place(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...a)=>place(p,new T.Group(),...a)
const materials=new Map()
function mesh(p,geo,c,x,y,z){
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.88}))
 let o=place(p,new T.Mesh(geo,materials.get(c)),x,y,z)
 o.castShadow=o.receiveShadow=true;return o
}
const cube=new T.BoxGeometry(),softCube=new RoundedBoxGeometry(1,1,1,1,.065),sphere=new T.SphereGeometry(1,14,10),stone=new T.DodecahedronGeometry(1,0)
function box(p,c,x,y,z,w,h,d){let o=mesh(p,w*h*d>.08&&w>1?softCube:cube,c,x,y,z);o.scale.set(w,h,d);return o}
function ball(p,c,x,y,z,w,h=w,d=w,g=sphere){let o=mesh(p,g,c,x,y,z);o.scale.set(w,h,d);return o}
function cyl(p,c,x,y,z,r,h,b=r,n=22){return mesh(p,new T.CylinderGeometry(r,b,h,n),c,x,y,z)}
function beam(p,c,a,b,r){
 let v=new V(...a),end=new V(...b),o=cyl(p,c,...v.clone().lerp(end,.5).toArray(),r,end.distanceTo(v),r,9)
 o.quaternion.setFromUnitVectors(new V(0,1,0),end.sub(v).normalize());return o
}
const land=group(scene),wood=0x975530,honey=0xde9952,dark=0x55372c,cream=0xffedbe,gold=0xeaa638,grass=0x90b653
const sea=new T.Mesh(new T.PlaneGeometry(140,140),new T.ShaderMaterial({
vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec2 v;uniform float t;void main(){float r=length(v)+.18*sin(v.x*2.)+.16*cos(v.y*3.);
vec2 p=v*1.75;for(int i=1;i<5;i++){float f=float(i);p+=.64*sin(p.yx*f*.75+vec2(t,-t)*.63+f);}
float k=sin(p.x)+cos(p.y);
vec3 c=mix(vec3(.32,.82,.77),vec3(.12,.57,.68),smoothstep(11.,21.,r));
c+=.022*k+.1*smoothstep(1.5,2.,k)+.32*(1.-smoothstep(.02,.21,abs(r-12.45-.16*sin(t))));
c=mix(c,vec3(.89,.96,.91),smoothstep(11.6,21.,r)*.95);
gl_FragColor=vec4(pow(c,vec3(2.2)),1.);}`,uniforms:{t:{value:0}}}))
sea.rotation.x=-pi/2;place(scene,sea,0,-.42,0)

cyl(land,0xf3d498,0,-.32,0,11.53,.58,12.24,112)
cyl(land,grass,0,-.08,0,11.05,.15,11.45,112)
const positions=[[0,0],[-5.65,-5.3],[5.65,-5.3],[5.65,5.25],[-5.65,5.25],[8.12,0],[-8.12,0],[0,-8.14]]
const inside=(x,z)=>positions.some(([u,v])=>Math.abs(x-u)<2.68&&Math.abs(z-v)<2.43)
const shadePoints=[]

function ring(r,w,y,c){
 const o=mesh(land,new T.RingGeometry(r-w,r+w,144),c,0,y,0);o.rotation.x=-pi/2
}
ring(7.65,.61,.012,0xf2cc8e)
cyl(land,0xad8b6a,0,.018,0,2.87,.06,2.87,64)
for(let j=1;j<=5;j++)for(let i=0;i<j*7;i++){
 const a=(i+j*.5)*2*pi/(j*7)
 box(land,pick([0xe1c6a6,0xd0ad8f,0xcca687]),j*.518*Math.sin(a),.055,j*.518*Math.cos(a),.443,.065,.485).rotation.y=a
}
for(let a of [0,.82,-.82,1.57,-1.57,2.32,-2.32,pi]){
 const g=group(land);g.rotation.y=a
 box(g,0xefc88d,0,.006,5.15,1.13,.021,5.06)
 for(let j=0;j<10;j++)box(g,pick([0xe7c58f,0xf5d59c]),rand()*.16,.024,3+j*.46,.85,.021,.36).rotation.y=rand()*.24
}
// Small clustered details share geometry and draw calls across the island.
const beds=new Map(),dummy=new T.Object3D()
const bud=new T.IcosahedronGeometry(1,0),blade=new T.ConeGeometry(1,2,4)
function detail(geo,c,x,y,z,w,h,d,rz=0,ry=0,rx=0){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz,'YXZ')
 dummy.updateMatrix()
 if(!beds.has(geo))beds.set(geo,[])
 beds.get(geo).push([dummy.matrix.clone(),new T.Color(c)])
}
function meadow(){
 const greens=[0x7d9e31,0x99ae39,0xc1c74b,0x82a538,0x688932,0xb6bf45]
 for(let i=0;i<29000;i++){
 const a=rand()*pi*2,r=Math.sqrt(rand()*113+8.6),x=Math.sin(a)*r,z=Math.cos(a)*r
 if(z>8&&Math.abs(x)<1.18||Math.abs(r-7.65)<.57||Math.abs(Math.sin(4*a))*r<1.98||z>2.72&&Math.abs(x-creek(z))<.78||positions.some(([u,v])=>Math.abs(x-u)<2.08&&Math.abs(z-v)<1.79))continue
 const s=.034+rand()*.065
 detail(blade,pick(greens),x,s*.72,z,.022,s,.021,rand()-.5,a*15)
 if(i%72===0){
 const c=pick([0xfffaf0,0xffd337,0xfffcdb,0xffac32,0xf69982])
 for(let j=0;j<4;j++){
 const u=x+rand()*.42-.21,v=z+rand()*.42-.21,y=.18+rand()*.26
 detail(blade,0x588331,u,y/2,v,.027,y/2,.021)
 for(let n=0;n<5;n++){
 const t=n*1.257
 detail(bud,c,u+.063*Math.sin(t),y,v+.063*Math.cos(t),.044,.032,.069,0,t,.32)
 }
 detail(bud,0xf58c17,u,y+.04,v,.048,.041,.048)
 }
 }
 }
 for(const [geo,list] of beds){
 const o=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.97}),list.length)
 list.forEach(([m,c],j)=>{o.setMatrixAt(j,m);o.setColorAt(j,c)})
 o.receiveShadow=true;o.castShadow=false;scene.add(o)
 }
 beds.clear()
}
function creek(z){return 1.45+.65*Math.sin(z*1.11)+Math.min(1,Math.max(0,(z-7.7)*.84))*1.27}
function pine(x,z,h){
 shadePoints.push([x,z,h*.54,.037])
 cyl(land,wood,x,.42,z,.14,1)
 for(let j=0;j<4;j++){
 const r=h*(.279-.047*j),y=h*(.34+.18*j)
 const c=[0x205435,0x256439,0x397c3d,0x5a913c][j]
 detail(bud,c,x,y,z,r*.83,r*1.12,r*.83)
 for(let i=0;i<13;i++){
 let a=i*2*pi/13+j,u=x+r*.64*Math.sin(a),v=z+r*.64*Math.cos(a)
 detail(bud,c,u,y-.17*r,v,r*.31,r*.79,r*.29,0,a,-.48)
 for(let k=0;k<3;k++){
 const b=a+(rand()-.5)*.45
 detail(bud,pick([c,c,c,0x62933c,0x52863b]),x+r*.86*Math.sin(b),y-r*rand()*.61,z+r*.86*Math.cos(b),r*.109,r*.27,r*.09,0,b,-.64)
 }
 }
 }
}
for(let i=0;i<185;i++){
 let a=i*2*pi/185,r=11.5+rand()*.96,s=.23+rand()**2*.83
 if(i>8&&i<182)ball(land,pick([0x86796b,0xb4a394,0xd6c8ad,0xa39585]),Math.sin(a)*r,-.28,Math.cos(a)*r,s,s*(1+rand()*.5),s*.87,stone).rotation.y=a
 if(i%9===0&&s>.72)ball(land,0x989180,Math.sin(a)*r*1.16,-.67,Math.cos(a)*r*1.16,s*.62,s*.76,s*.62,stone)
}
function bush(x,z,r){
 shadePoints.push([x,z,r*1.35,.04])
 detail(bud,0x476e2e,x,r*.32,z,r*.79,r*.65,r*.76)
 for(let j=0;j<56;j++){
 const a=rand()*2*pi,b=rand()*1.73,d=r*(.74+rand()*.15),u=x+d*Math.cos(a)*Math.sin(b),v=z+d*Math.sin(a)*Math.sin(b),y=r*.24+d*Math.cos(b)
 detail(bud,pick([0x49762b,0x618e32,0x789d39,0x8aae3c]),u,y,v,r*.112,r*.21,r*.082,rand()-.5,a,b*.74)
 if(j%13===0)detail(bud,0xe64827,u,y+.11,v,.069,.077,.069)
 }
}
for(let i=0;i<115;i++){
 let a=2*pi*i/115,r=9.55+rand()*1.36,x=Math.sin(a)*r,z=Math.cos(a)*r
 if(z>0&&Math.abs(x)<3.7||inside(x,z))continue
 if(i%2&&z<8.9)pine(x,z,(1.8+rand()*2.23)*(z>2?.69:1))
 else bush(x,z,.55+rand()*.7)
}
for(let j=0;j<56;j++){
 const a=j*2*pi/56,x=Math.sin(a)*10.9,z=Math.cos(a)*10.9
 if(inside(x,z)||z>9&&Math.abs(x)<3.6)continue
 if(z<4&&j%2===0)pine(x,z,2.05+rand()*1.45)
 else bush(x,z,.65)
}
for(let i=0;i<1300;i++){
 let a=rand()*pi*2,r=3+rand()*7.98,x=Math.sin(a)*r,z=Math.cos(a)*r
 if(z>8&&x>1.22&&x<3.9||inside(x,z)||Math.abs(r-7.65)<.66||Math.abs(Math.sin(4*a))*r<2.45||z>2&&Math.abs(x)<2.3)continue
 if(i%14===0)bush(x,z,.37+rand()*.42)
 else if(i%43===0)pine(x,z,1.62+rand()*.71)
 else for(let j=0;j<4;j++)ball(land,pick([0xfdf2cf,0xffba31,0x92ae39,0x608e35,0xb394de]),x+rand()*.37,.1,z+rand()*.42,.067,.06+rand()*.15,.068,stone)
}
meadow()
// A stream winds under the ring road and the wharf.
for(let i=0;i<98;i++){
 let z=2.8+.09*i,x=creek(z)
 ball(land,0x55bfc2,x,.032,z,.69,.036,.37,stone)
 for(let j of [-1,1])if(i%2===0)ball(land,pick([0xb9a383,0x879c52,0xe9d19a]),x+j*.68,.08,z,.18,.14,.19,stone)
}
for(let i=0;i<13;i++){
 let x=i*.21+.72,y=.17+.26*Math.sin(i*pi/12)
 box(land,i%2?honey:wood,x,y,7.5,.20,.13,1.38)
 if(i%3===0)for(let j of [-1,1])cyl(land,wood,x,y+.21,7.5+j*.59,.072,.68)
}
for(let j of [-1,1])for(let i=0;i<4;i++)beam(land,honey,[.72+i*.63,.64+.26*Math.sin(i*pi/4),7.5+j*.59],[1.35+i*.63,.64+.26*Math.sin((i+1)*pi/4),7.5+j*.59],.062)
for(let i=0;i<21;i++)box(land,i%2?honey:wood,0,.09,8.15+i*.255,2,.14,.24)
for(let j of [-1,1])for(let k=0;k<4;k++)cyl(land,wood,j*.94,-.04,8.5+k*1.51,.14,1.1)
const boat=group(scene,2.14,-.25,12.4);boat.rotation.y=-.45
ball(boat,honey,0,0,0,.59,.34,1.29);ball(boat,dark,0,.15,0,.51,.25,1.15)
for(let z of [-.46,.4])box(boat,honey,0,.4,z,.93,.07,.2)


const colors=[0xce4030,0x3274c8,0xea9123,0x318662,0x9851b0,0x277f90,0xcb5941,0x899637]
const backs=[],roofs=[]
for(let i=0;i<8;i++){
 let [x,z]=positions[i],g=group(land,x,.07,z);g.rotation.y=-Math.sign(x)*.22
 g.scale.setScalar(1.27)
 if(!i){
 cyl(g,wood,0,.34,.49,.34,.63)
 cyl(g,honey,0,.69,.49,1.09,.14,1.09,40)
 box(g,cream,0,.77,.48,1.4,.02,1.08).rotation.y=.12
 for(let j=0;j<4;j++)ball(g,0x7d9e71,rand()-.5,.79,.12+rand()*.69,.17,.01,.11)
 continue
 }
 for(let j=-6;j<=6;j++)box(g,j%2?0xc5834d:0xcf9154,j*.249,.014,0,.239,.17,2.86)
 const back=group(scene,x,.07,z);back.rotation.y=g.rotation.y;back.scale.setScalar(1.27);backs.push(back)
 const roof=group(scene,x,.07,z);roof.rotation.y=g.rotation.y;roof.scale.setScalar(1.27);roofs.push(roof)
 if(i!==3){
 // Curved ridge caps, timber fascia, trailing vines and suspended lamps.
 for(let k=0;k<10;k++)beam(roof,k%2?0xd65426:0xe77236,[0,2.96,-1.69+k*.18],[0,2.96,-1.49+k*.18],.139)
 for(let sign of [-1,1]){
 beam(roof,0x743817,[0,2.86,.04],[sign*1.94,1.98,.04],.143)
 beam(roof,0xb8672c,[0,2.89,.14],[sign*1.94,2.01,.14],.075)
 cyl(back,0x814321,sign*1.39,1.18,-.25,.103,2.27)
 for(let l=0;l<3;l++)cyl(back,honey,sign*1.39,.31+.79*l,-.25,.132,.078)
 }
 const lx=i%2?1.29:-1.29
 cyl(back,dark,lx,1.99,-.036,.023,.59)
 cyl(back,0xffce55,lx,1.69,-.036,.122,.27)
 for(let j of [-1,1])cyl(back,0x9c5520,lx,1.69+.166*j,-.036,.145,.093,.186)
 for(let j=0;j<5;j++){
 const a=j*1.257
 cyl(back,wood,lx+Math.cos(a)*.13,1.69,Math.sin(a)*.13-.036,.014,.32)
 }
 const bloom=i===4?0xd09ce8:i===1?0xfff6c2:0xffbd58
 for(let k=0;k<6;k++){
 const side=-Math.sign(lx),x=side*(.69+.18*k)
 for(let n=0;n<5+k;n++){
 const y=3.03-.46*Math.abs(x)-.078*n,z=-.23+n*.074
 ball(roof,pick([0x528331,0x729e33,0x92b238]),x+Math.sin(n)*.06,y,z,.088,.148,.061,bud).rotation.z=side*Math.cos(n)*.84
 if((i===4||i===1||i===7)&&n>2)ball(roof,bloom,x+.09,y,z+.055,.075,.096,.073,bud)
 }
 }
 box(roof,wood,0,2.78,-.9,.22,.19,1.86)
 box(roof,0x99492c,.97,2.83,-1.19,.41,.98,.45)
 box(roof,0xf1c192,.97,3.31,-1.19,.51,.17,.56)
 for(let side of [-1,1]){
 for(let j=0;j<8;j++)for(let k=0;k<5;k++){
 let u=.22+.36*k
 beam(roof,pick([0xb94427,0xe97a42,0xdb592b,0xf98c4d]),[side*(u-.2),2.93-.46*(u-.2),-1.55+j*.195],[side*(u+.2),2.93-.46*(u+.2),-1.55+j*.195],.117)
 }
 for(let j=0;j<6;j++)box(back,j%2?0xffdda6:0xeac391,side*1.55,.21+j*.32,-.77,.28,.3,.99)
 }
 if(i===5){
 box(back,dark,0,1.29,-.81,2.45,1.42,.12)
 for(let j=0;j<6;j++)box(back,j%2?0x68d6a8:cream,-.68+rand()*.6,.8+j*.19,-.73,.64+rand()*.68,.064,.05)
 }

 box(back,wood,0,1.05,-1.25,3.2,2,.14)
 for(let side of [-1,1]){
 box(back,dark,side*1.48,1,-1,.18,2,.22)
 for(let k=0;k<12;k++){
 const c=pick([0xc8532c,0xdb682a,0xe5763d])
 box(roof,c,side*.9,2.38,-1.58+k*.127,2.09,.15,.12).rotation.z=-side*.43
 }
 box(roof,0x804123,side*.9,2.28,-.14,2.1,.16,.15).rotation.z=-side*.43
 }
 for(let j=0;j<3;j++)box(back,honey,0,.45+j*.56,-1.03,2.9,.09,.43)
 for(let j=0;j<3;j++)for(let k=0;k<12;k++){
 const u=k*.215-1.18,v=.7+j*.56
 if(i===1||i===7)box(back,pick([0x8b2d28,0x264859,cream,0x526c41]),u,v,-.99,.17,.34+rand()*.1,.23)
 if((i===4||i===6)&&k%3===0){box(back,wood,u+.23,v,-1,.58,.4,.35);box(back,gold,u+.23,v,-.8,.16,.09,.07)}
 if(i===2&&k%3===0){box(back,dark,u+.2,v,-.93,.065,.45,.1);box(back,0x99a4aa,u+.2,v+.15,-.9,.34,.13,.14)}
 }
 }else{
 for(let j=-2;j<=2;j++)cyl(g,wood,j*.7,.53,-1.27,.075,.85)
 box(g,honey,0,.91,-1.27,3,.1,.15)
 for(let j=0;j<3;j++)beam(g,wood,[.97,1.24,.27],[.97+Math.cos(j*2.1)*.46,.1,.27+Math.sin(j*2.1)*.46],.063)
 beam(g,gold,[.52,1.09,.27],[1.62,1.73,.27],.18)
 beam(g,dark,[1.6,1.72,.27],[1.71,1.78,.27],.21)
 }
 for(let side of [-1,1])box(g,wood,side*.79,.38,.67,.17,.64,.45)
 box(g,honey,0,.74,.67,2.16,.14,.74)
 box(g,cream,0,.83,.68,.88,.025,.52)
 for(let j=0;j<3;j++)box(g,0xbc9b70,-.1,.85,.55+j*.11,.48,.01,.022)
 if(i!==3)for(let j=0;j<3;j++)box(g,j%2?cream:colors[i],.78,.86+.09*j,.66,.42,.09,.54).rotation.y=.17*j
 cyl(g,gold,-.8,.98,.65,.115,.33)
}
// Batch stationary meshes by material; animated figures stay independent.
function batch(root){
 root.updateWorldMatrix(true,true)
 const sets=new Map(),inverse=root.matrixWorld.clone().invert()
 root.traverse(o=>{
 if(!o.isMesh)return
 const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))
 if(!sets.has(o.material))sets.set(o.material,[])
 sets.get(o.material).push(geo)
 })
 root.clear()
 sets.forEach((list,m)=>{let o=new T.Mesh(mergeGeometries(list),m);o.castShadow=o.receiveShadow=true;root.add(o)})
}

// Soft ground contact under the canopies and timber floors.
const tile=document.createElement('canvas')
tile.width=tile.height=64
const ctx=tile.getContext('2d'),fade=ctx.createRadialGradient(32,32,0,32,32,32)
fade.addColorStop(0,'rgba(49,30,11,.57)');fade.addColorStop(1,'rgba(49,30,11,0)')
ctx.fillStyle=fade;ctx.fillRect(0,0,64,64)
const shadowMat=new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(tile),depthWrite:false})
positions.forEach(([x,z])=>{shadePoints.push([x,z,3.6,.044],[x,z+.45,1.78,.21])})
const shadows=new T.InstancedMesh(new T.PlaneGeometry(2,2),shadowMat,shadePoints.length)
shadePoints.forEach(([x,z,r,y],i)=>shadows.setMatrixAt(i,new T.Matrix4().makeRotationX(-pi/2).scale(new V(r,r,1)).setPosition(x,y,z)))
scene.add(shadows)
for(const m of materials.values()){
 m.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 localP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;')
 shader.fragmentShader='varying vec3 localP;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 q=fract(floor(localP*54.)*.1031);
 q+=dot(q,q.yzx+33.33);
 float noiseValue=fract((q.x+q.y)*q.z);
 float grain=sin(localP.y*132.+sin(localP.x*5.+localP.z*3.)*2.7+noiseValue*1.8);
 float timber=step(diffuseColor.g*1.48,diffuseColor.r);
 diffuseColor.rgb*=.84+.21*noiseValue+.082*grain*timber;`)
 }
}
batch(land);backs.forEach(batch)
roofs.forEach(g=>{batch(g);g.children.forEach(m=>{const source=m.material;m.material=source.clone();m.material.onBeforeCompile=source.onBeforeCompile;m.material.transparent=true})})
const birds=Array.from({length:5},()=>{
 const g=group(scene)
 for(const j of [-1,1])ball(g,0xfffdf0,.26*j,0,0,.32,.048,.1).rotation.z=j*.33
 return g
})
const board=group(scene,-1.62,.19,-1.52)
board.rotation.y=.23
box(board,wood,0,1.39,0,2.22,1.85,.15)
box(board,0xfffae7,0,1.39,.09,2.05,1.68,.05)
for(const j of [-1,1])cyl(board,wood,j*.86,.33,0,.078,.73)
const lines=Array.from({length:5},(_,j)=>{
 box(board,j?0x669674:colors[0],-.78,1.96-j*.3,.13,.13,.13,.03)
 return box(board,j?0x567974:dark,-.52,1.96-j*.3,.13,1,.073,.03)
})
const figures=positions.map(([x,z],i)=>{
 const base=group(scene,x,.19,z),body=group(base,0,0,-.3),head=group(body,0,1.35,0)
 base.scale.setScalar(1.27);base.rotation.y=-Math.sign(x)*.22
 const skin=0xffcd9a,hair=[0x5e3324,0x293853,0xad5421,0x62362c,0x654770,0x2c2934,0x8f4d2a,0xc17b39][i],c=colors[i]
 const eyes=[],arms=[],legs=[]
 for(const j of [-1,1]){
 const leg=group(body,.165*j,.48,0);legs.push(leg)
 cyl(leg,0x3c4751,0,-.16,0,.13,.34)
 ball(leg,dark,0,-.36,.06,.15,.14,.22)
 ball(head,skin,.49*j,0,0,.1)
 const arm=group(body,j*.31,.82,0);arms.push(arm)
 beam(arm,i===0?cream:c,[0,0,0],[j*.1,-.16,.31],.128)
 beam(arm,i===0?cream:c,[j*.1,-.16,.31],[j*.06,.015,.6],.105)
 ball(arm,skin,j*.06,.016,.64,.123)
 }
 cyl(body,i?c:cream,0,.59,0,.31,.53,.36)
 ball(body,c,0,.87,0,.395,.136,.39)
 ball(head,skin,0,0,0,.54,.525,.525)
 ball(head,hair,0,.19,-.118,.6,.55,.57)
 const tint=new T.Color(hair).multiplyScalar(1.56).getHex()
 const locks=i===0?9:7
 for(let j=0;j<locks;j++){
 const u=j/(locks-1)*2-1,sweep=[-.93,.8,-.39,.48,-.66,-.8,.46,.28][i]
 const a=sweep+u*.57+.19*Math.sin(j*4+i)
 const y=.43-.22*Math.abs(u)**2+.058*Math.cos(5*u+i)
 const size=.265+.061*Math.sin(i+j*7)
 ball(head,j%3===1?tint:hair,u*.495,y,.397-u*u*.251,.147,size,.144).rotation.z=a
 ball(head,tint,u*.493+.027,y+.061,.504-u*u*.241,.033,size*.59,.039).rotation.z=a
 if(i===0||i===2||i===5)ball(head,hair,u*.51,y+.19,.096,.151,size*1.07,.198).rotation.z=a*1.3
 }
 ball(head,0xffbe8d,0,-.069,.526,.042,.032,.025)
 for(let j of [-1,1]){
 ball(head,hair,j*.209,.151,.478,.096,.024,.027).rotation.z=j*.18
 ball(head,hair,j*.512,.02,.114,.088,.202,.13).rotation.z=j*.31
 ball(body,cream,.126*j,.776,.282,.104,.124,.047).rotation.z=.61*j
 ball(body,wood,.196*j,.576,.265,.044,.19,.052).rotation.z=-.22*j
 ball(body,gold,.164*j,.507,.31,.031)
 if(i===3||i===4||i===1)for(let k=0;k<3;k++)ball(head,k===2?c:hair,j*(.485+.04*Math.sin(k*4)),-.22-k*.119,-.096,.124,.14,.153)
 }
 if(i===1||i===2)beam(head,dark,[-.05,i===1?.047:.46,.546],[.05,i===1?.047:.46,.546],.018)
 if(i===2)for(const j of [-1,1])ball(head,0x4b7585,.21*j,.445,.51,.16,.16,.036)
 for(let j of [-1,1]){
 let eye=group(head,j*.208,.025,.483);eyes.push(eye)
 ball(eye,0x301816,0,0,0,.074,.111,.048)
 ball(eye,0xfff6df,.017,.041,.045,.028)
 ball(head,0xf99174,j*.318,-.107,.416,.081,.042,.036)
 if(i===1||i===2)mesh(head,new T.TorusGeometry(.177,.021,6,22),i===1?dark:gold,.21*j,.034+(i===2?.415:0),.52)
 if(i===1||i===3||i===4)ball(head,hair,.46*j,-.14,-.18,.167,.32,.209)
 }
 mesh(head,new T.TorusGeometry(.085,.015,6,16,2.44),dark,0,-.104,.498).rotation.z=3.50
 if([3,4,6].includes(i)){
 const cap=group(head);cap.rotation.z=-.16
 cyl(cap,i===3?honey:c,0,.48,0,.72,.08)
 ball(cap,c,0,.54,0,.56,.31,.52)
 ball(cap,gold,.39,.64,.36,.072)
 }
 if(i===1)ball(head,hair,.44,.54,-.19,.3)
 if(i===0)for(let j=0;j<2;j++)ball(body,c,-.54,.84+j*.12,-.13,.48,.103,.106).rotation.z=.34+j*.13
 const prop=group(base,0,.79,.57)
 if(i===1){
 for(const j of [-1,1]){
 box(prop,0x214b69,.224*j,0,0,.46,.12,.59).rotation.z=.27*j
 box(prop,cream,.224*j,.073,0,.43,.082,.55).rotation.z=.27*j
 }
 prop.rotation.x=.39
 }
 if(i===2){
 box(prop,wood,0,.076,0,.96,.19,.54)
 for(let j=-2;j<=2;j++)cyl(prop,0x61616a,.17*j,.22,0,.051,.44)
 box(body,wood,-.32,.52,.22,.23,.33,.16)
 }
 if(i===3||i===5){
 box(prop,0x344750,0,.075,0,.85,.08,.44)
 for(let j=0;j<5;j++)for(let k=0;k<3;k++)box(prop,cream,j*.15-.3,.133,k*.115-.11,.119,.042,.079)
 if(i===5){
 box(prop,0x415363,.59,.35,.14,.76,.55,.08).rotation.y=-.4
 for(let k=0;k<4;k++)box(prop,0x7ed9a2,.54,.2+k*.093,.211,.4,.036,.03).rotation.y=-.4
 }
 }
 if(i===4||i===6){
 for(let j=0;j<4;j++)box(prop,j===0?c:cream,0,.04+j*.031,0,.75,.025,.52)
 box(prop,0xb34736,.22,.16,.13,.147,.015,.11)
 }
 const action=group(arms[1],.058,.018,.65)
 if(i===0||i===7)cyl(action,i?cream:gold,0,.035,0,i?.128:.036,i?.24:.6)
 if(i===1){
 const page=group(prop,0,.142,0)
 box(page,cream,.19,0,0,.38,.022,.51)
 for(let j=0;j<5;j++)for(let side of [-1,1]){
 box(prop,0x967759,.235*side,.162,j*.078-.165,.29,.012,.019).rotation.z=side*.27
 box(page,0x967759,.19,side*.014,j*.078-.165,.25,.006,.014)
 }
 prop.userData.page=page
 }
 if(i===2){
 cyl(action,0x586674,0,.097,0,.054,.6)
 mesh(action,new T.TorusGeometry(.127,.047,6,16),0x9aabb0,0,.41,0)
 }
 if(i===4){
 cyl(action,wood,0,.015,0,.083,.35)
 cyl(action,dark,0,-.146,0,.15,.068)
 ball(action,gold,0,.18,0,.11)
 }
 if(i===6)box(action,cream,0,.13,0,.49,.31,.053)
 const tag=document.createElement('button');tag.className='tag';tag.style.setProperty('--c','#'+c.toString(16))
 tag.innerHTML=crew[i][1]+'<span></span>';$('#tags').append(tag);tag.onclick=()=>inspect(i)
 return {base,body,head,eyes,arms,legs,action,prop,tag}
})
function pose(f,i,t){
 const {body,head,eyes,arms,legs,action,prop}=f
 const u=t*(1+i*.038)+i*2.7,w=Math.sin(u*3),beat=Math.sin(u*6)
 const cycle=(u+8.7)%10,walk=i===0?Math.max(0,Math.min(1,(cycle-1)/1.5,(8-cycle)/1.5)):0
 const stride=walk>0&&walk<1?Math.sin(u*10):0
 body.position.x=-walk*.96;body.position.z=-.32-walk*.23
 body.position.y=.026*w+.077*Math.abs(stride)-(i===0?.13*(1-walk):0)
 body.rotation.y=i===0?-2.45*walk:i===2?.42*w:i===6?.61*w:.14*Math.sin(u*2)
 head.rotation.x=-.44+.123*w+(i===1?.14:0)
 head.rotation.z=.075*Math.sin(u*2.4)
 head.rotation.y=.21*Math.sin(u*1.77)
 eyes.forEach(o=>o.scale.y=(u%3.1)<.13?.08:1)
 legs.forEach((o,k)=>o.rotation.x=(k?1:-1)*stride*.78+(i===0?-.89*(1-walk):0))
 arms[0].rotation.x=i===5?.27*beat:-.14+.14*w
 arms[1].rotation.x=[-.31-walk*(.66+.26*beat),-.12-.39*Math.max(0,w),-.47-.65*w,-.14+.23*beat,-.31-.62*Math.max(0,w),-.23*beat,-.53-.36*w,-.48-.58*w][i]
 arms[1].rotation.y=i===0?.44*w:i===2?.53*w:-.19
 if(i===1){
 const turn=Math.max(0,Math.min(1,((u%3)-1.22)*1.08))
 prop.userData.page.rotation.z=.27+2.6*turn
 arms[1].rotation.y=-.13-.91*turn
 arms[1].rotation.x=-.16-.46*Math.sin(pi*turn)
 }
 if(i===2)action.rotation.z=.4*w
 if(i===4)prop.children.at(-1).visible=w<0
 if(i===0)lines.forEach((line,k)=>{line.scale.x=.001+Math.min(1,Math.max(0,cycle-2.3-k*.76))*(k?1.1:.85);line.position.x=-.53+line.scale.x/2})
}
// Short social visits while idle, or a handoff at the end of verification.
// Each path starts behind the desk and exits through the open side.
const visits=[
 [6,0,4,[[ -6.47,-.35],[-4.3,0],[-2.75,.18],[-1.93,-.11]]],
 [1,0,19,[[-4.1,-5.77],[-3.75,-4.01],[-2.75,-3.01],[-.9,-2.79],[.56,-2.64],[1.49,-1.57]]],
 [6,4,28,[[-6.51,-.51],[-6.08,1.23],[-4.38,2.1],[-3.82,3.56],[-3.74,4.79]]],
 [4,0,43,[[-4.11,4.56],[-3.28,3.53],[-2.06,2.27],[-1.93,-.11]]]
].map(([walker,host,at,points])=>{
 const f=figures[walker]
 const start=f.base.localToWorld(new V(0,0,-.32))
 const path=new T.CatmullRomCurve3([start,...points.map(([x,z])=>new V(x,.085,z))])
 return {walker,host,at,path,length:path.getLength()}
})
const note=group(scene)
box(note,cream,0,0,0,.74,.48,.052)
for(const j of [-1,1]){
 beam(note,0xba823f,[j*.34,.20,.033],[0,-.041,.033],.018)
 ball(note,0xb03222,0,-.05,.035*j,.091,.09,.025)
}
const ease=x=>T.MathUtils.smoothstep(x,0,1)
function deliveries(t,handOff=false){
 note.visible=false

 for(const {walker,host,at,path,length} of visits){
 if(handOff&&walker!==4)continue
 const dt=handOff?t:t-at,dist=Math.abs(dt)
 if(dist>=4)continue
 const guest=figures[walker],local=figures[host]
 const ratio=Math.min(1,(4-dist)/3.14),fade=ease(ratio*7)
 const facing=ease((1.45-dist)*1.98)
 const pos=path.getPointAt(ratio),dir=path.getTangentAt(ratio).multiplyScalar(dt>0?-1:1)
 const other=local.base.localToWorld(new V(0,0,-.32))
 const entry=guest.base.worldToLocal(pos.clone())
 const gait=Math.sin(ratio*length*4.5)*fade*(1-facing)
 const toward=other.clone().sub(pos).normalize()
 dir.lerp(toward,facing)
 const angle=Math.atan2(dir.x,dir.z)-guest.base.rotation.y
 guest.body.position.lerp(entry,fade);guest.body.position.y+=.099*Math.abs(gait)
 guest.body.rotation.y=T.MathUtils.lerp(guest.body.rotation.y,T.MathUtils.euclideanModulo(angle+pi,pi*2)-pi,fade)
 guest.body.rotation.z=.049*gait
 guest.head.rotation.x+=fade*(.29+.043*gait)
 guest.legs.forEach((leg,j)=>leg.rotation.x=(j?1:-1)*gait*.71)
 const reach=ease((1.55-dist)*1.5)
 guest.action.visible=fade<.35
 guest.travel=dist<1?(handOff?'递交结果':'打招呼'):dt<0?'前往'+crew[host][0]:'返回'+crew[walker][0]
 local.body.position.lerp(new V(0,0,-.32),reach)
 local.body.rotation.y=T.MathUtils.lerp(local.body.rotation.y,Math.atan2(-toward.x,-toward.z)-local.base.rotation.y,reach)
 local.head.rotation.x+=reach*(.21+.14*Math.sin(6*dt))
 local.action.visible=reach<.35
 if(reach>.4)local.travel=handOff?'接收结果':'打招呼'
 const held=handOff?1-ease((dt+.29)*1.8):0
 for(let j=0;j<2;j++){
 const swing=1.34+(j?1:-1)*gait*.47
 const arm=guest.arms[j]
 arm.rotation.x=T.MathUtils.lerp(arm.rotation.x,T.MathUtils.lerp(swing,-.12,Math.max(reach,held)),fade)
 arm.rotation.y=(j?-1:1)*.36*fade
 local.arms[j].rotation.x=T.MathUtils.lerp(local.arms[j].rotation.x,-.12,reach)
 local.arms[j].rotation.y=(j?-1:1)*.36*reach
 }
 if(handOff){
 note.visible=fade>.3&&(held>.01||reach>.1)
 const palm=f=>f.body.localToWorld(new V(0,1.13,.715))
 note.position.copy(palm(local)).lerp(palm(guest),held)
 note.rotation.set(-.87,guest.base.rotation.y+guest.body.rotation.y+.42,0)
 note.scale.setScalar(1.24*Math.min(fade,Math.max(held,reach)))
 }else if(reach>.1){
 guest.arms[1].rotation.x=-reach
 guest.arms[1].rotation.y=.62*Math.sin(8*t)
 local.arms[1].rotation.x=-reach
 local.arms[1].rotation.y=-.62*Math.sin(8*t)
 }
 }
}

const planes=Array.from({length:16},()=>{
 let g=group(scene)
 for(let side of [-1,1]){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,-.49,side*.32,.08,.31,0,0,.19],3));geo.computeVertexNormals()
 let plane=mesh(g,geo,0xfffdf6,0,0,0);plane.material.side=T.DoubleSide}
 return g
})
let selected=-1,yaw=0,zoom=1,targetZoom=1,drag=0,clock=0,trace=false
const center=new V(),goal=new V(),clamp=v=>Math.min(4,Math.max(.75,v))
const duties=['巡看白板','整理书架','检查工具','查看仪表','整理文件','检查工作台','巡视信箱','喝茶']
const home={events:[],flights:[],brief:'等待第一条指令',duration:0}
let current=home,events=[],started=0,answered=false
const timeOf=()=>current.live?Math.max(0,(performance.now()-current.origin)/1000):Math.min(current.duration,Math.max(0,clock-started))
const phase=e=>timeOf()<e.start?'等待':timeOf()<e.end?'运行中':'完成'
function idleMode(i){
 const u=(clock+4.28*i)%22
 return u<5?'休息':u<8?'打招呼':u<15?duties[i]:'待命'
}
const statusFor=i=>figures[i].travel||events.find(e=>e.agent===i&&phase(e)==='运行中')?.title||idleMode(i)
function relax(f,i,t){
 const state=idleMode(i),u=t+i*4.28
 if(state===duties[i]||events.some(e=>e.agent===i&&phase(e)==='运行中'))return
 f.action.visible=false
 f.body.position.set(0,-.067+.025*Math.sin(u*2),-.34)
 f.body.rotation.y=.39*Math.sin(u*.9)
 f.head.rotation.x=-.47+.09*Math.sin(u*2)
 f.head.rotation.y=.42*Math.sin(u*1.3)
 f.arms.forEach((a,j)=>{a.rotation.x=1.17+.07*Math.sin(u*2+j);a.rotation.y=0})
 f.legs.forEach(l=>l.rotation.x=-.38)
 if(state==='打招呼'){
 f.arms[1].rotation.set(-1.08,.75*Math.sin(u*9),-.44)
 f.head.rotation.z=.18*Math.sin(u*4)
 }else if(state==='休息'){
 f.head.rotation.x=-.23+.12*Math.cos(u*1.8)
 f.eyes.forEach(o=>o.scale.y=.07)
 }
}
const prompt=$('#prompt')
function count(){
 const letters=chars(prompt.value)
 if(letters.length>limit)prompt.value=letters.slice(0,limit).join('')
 $('#count').textContent=Math.min(limit,letters.length)+' / '+limit+' 字'
 $('#submit').disabled=!prompt.value.trim()
}
prompt.oninput=e=>{if(!e.isComposing)count()}
prompt.oncompositionend=count
prompt.onkeydown=e=>{
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){
 e.preventDefault();$('#composer').requestSubmit()
 }
}
examples.forEach(q=>{
 const b=document.createElement('button');b.type='button';b.textContent='↗  '+q
 b.onclick=()=>{$('#reset').click();loadTask(taskFor(q))}
 $('#examples').append(b)
})
let controller
const key=$('#key'),base=$('#base'),model=$('#model')
const provider=$('#provider')
const presets={
 deepseek:{base:'https://api.deepseek.com',model:'deepseek-flash'},
 router:{base:'https://openrouter.ai/api/v1',model:'openrouter/free'}
}
function service(){
 return presets[provider.value]||{base:base.value.trim(),model:model.value.trim()}
}
function clearKey(){key.value=''}
function changeBase(){
 clearKey()
 $('#apiError').textContent=''
 const config=service()
 try{$('#host').textContent=new URL(endpoint(config.base)).host+(presets[provider.value]?' · '+config.model:'')}
 catch{$('#host').textContent='请填写服务地址'}
}
function changeProvider(){
 const custom=provider.value==='custom'
 $('#custom').hidden=!custom
 model.disabled=base.disabled=!custom||prompt.disabled
 changeBase()
}
provider.onchange=changeProvider
base.oninput=changeBase
$('#forget').onclick=clearKey
window.addEventListener('pagehide',clearKey)
function switchMode(api){
 $('#demoMode').setAttribute('aria-pressed',String(!api))
 $('#apiMode').setAttribute('aria-pressed',String(api))
 $('#demoFields').hidden=api
 $('#apiFields').hidden=!api
 $('#apiError').textContent=''
 for(const field of [prompt,provider,key])field.disabled=!api
 changeProvider()
 count()
}
$('#demoMode').onclick=()=>switchMode(false)
$('#apiMode').onclick=()=>switchMode(true)
switchMode(false)
async function runRemote(q,config){
 const task={brief:q,intent:'API · '+config.model,events:[],flights:[],duration:1,reply:'',live:true,origin:performance.now()}
 controller=new AbortController()
 const active=controller
 loadTask(task)
 try{
 await orchestrate(task,config,active.signal,()=>{
 if(active.signal.aborted||task!==current)return
 if(!task.live)started=clock-task.duration
 refresh()
 })
 }catch(error){
 if(active.signal.aborted||task!==current)return
 active.abort()
 loadTask(home)
 if(trace)$('#switch').click()
 inspect(-1);prompt.value=q;compose()
 $('#apiError').textContent=error.message
 }finally{if(controller===active)controller=null}
}
function loadTask(task){
 current=task;events=task.events;started=clock;answered=false
 $('#ask').hidden=task!==home
 $('#work').hidden=task===home
 $('#lastRun').hidden=$('#traceReplay').hidden=true
 $('#traceAsk').hidden=task!==home
 $('#composer').hidden=$('#reply').hidden=true
 $('#answer').textContent=''
 $('#brief').textContent=task.brief
 $('progress').max=task.duration||1
 $('#traceTitle').textContent=task===home?'TRACE　/　暂无任务':'TRACE　/　'+task.intent
 pinned=false;record=0;$('#details').dataset.key='';$('#details').replaceChildren();buildRows()
 refresh()
}
function compose(){
 $('#ask').hidden=$('#lastRun').hidden=$('#reply').hidden=true
 $('#composer').hidden=false;count()
 if(!prompt.disabled)prompt.focus()
}
function closeReply(){
 $('#composer').hidden=$('#reply').hidden=true
 $('#ask').hidden=false;$('#lastRun').hidden=!answered
}
$('#ask').onclick=$('#again').onclick=compose
$('#dismiss').onclick=$('#done').onclick=closeReply
$('#cancel').onclick=()=>{controller?.abort();loadTask(home)}
$('#lastRun').onclick=$('#traceReplay').onclick=$('#replay').onclick=()=>loadTask(current)
$('#traceAsk').onclick=()=>{$('#switch').click();compose()}
$('#composer').onsubmit=e=>{
 e.preventDefault()
 if(prompt.disabled)return
 count()
 const q=prompt.value.trim()
 if(!q)return
 let config
 try{
 const target=service()
 if(!key.value.trim())throw Error('请输入 API Key。')
 if(!target.model)throw Error('请填写模型 ID。')
 config={base:endpoint(target.base),key:key.value.trim(),model:target.model}
 }catch(error){$('#apiError').textContent=error instanceof TypeError?'请检查服务地址。':error.message;return}
 $('#apiError').textContent=''
 prompt.blur();$('#reset').click();prompt.value=''
 runRemote(q,config)
}
function updateWork(){
 if(current===home||answered)return
 const time=timeOf()
 if(current.live)current.duration=Math.max(1,time+.1)
 const active=events.filter(e=>time>=e.start&&time<e.end)
 $('#intent').textContent=current.intent+'　·　'+events.filter(e=>phase(e)==='完成').length+' / '+(current.live?current.total||'…':events.length)
 const stage=active.map(e=>crew[e.agent][2]+' · '+e.title).join('　＋　')
 if($('#stage').textContent!==stage)$('#stage').textContent=stage
 if(current.live)$('progress').removeAttribute('value')
 else $('progress').value=time
 if(!current.live&&time>=current.duration){
 answered=true;$('#work').hidden=true;$('#traceReplay').hidden=$('#traceAsk').hidden=false
 $('#again').textContent=current.total?'再问一个':'其他示例'
 $('#answer').textContent=current.reply;$('#reply').hidden=false
 if(!trace)$('#reset').click()
 }
}
function placeReply(){
 if(!answered||trace||selected>=0||$('#reply').hidden)return
 const bubble=$('#reply'),v=figures[0].body.getWorldPosition(new V())
 v.y+=3;v.project(camera)
 const half=bubble.offsetWidth/2+10
 bubble.style.left=Math.max(half,Math.min(innerWidth-half,(1+v.x)*innerWidth/2))+'px'
 bubble.style.top=Math.min(innerHeight-10,Math.max(bubble.offsetHeight+(innerWidth<=450?106:82),(1-v.y)*innerHeight/2))+'px'
}
function inspect(i){
 selected=selected===i?-1:i
 $('aside').hidden=selected<0
 figures.forEach((f,k)=>f.tag.setAttribute('aria-pressed',k===selected))
 refresh()
}
function focus(i){
 if(i<0)return
 figures[i].body.getWorldPosition(goal);goal.y=0
 targetZoom=innerWidth<650?3.4:2.55
}
$('#close').onclick=()=>inspect(-1)
$('#near').onclick=()=>{focus(selected);inspect(-1)}
$('#plus').onclick=()=>{if(selected>=0)focus(selected);else targetZoom=clamp(targetZoom*1.27)}
$('#minus').onclick=()=>{targetZoom=clamp(targetZoom/1.27);if(targetZoom<1.2)goal.set(0,0,0)}
$('#reset').onclick=()=>{yaw=0;targetZoom=1;goal.set(0,0,0);inspect(-1)}
$('#switch').onclick=()=>{
 trace=!trace;$('#trace').hidden=!trace;$('#switch').textContent=trace?'← Island View':'Trace View ↗'
 inspect(-1);refresh()
}
let pinned=false,record=0
let rows=[]
function buildRows(){
 $('#rows').replaceChildren();rows=[]
}
function appendRow(e){
 const row=document.createElement('button')
 const title=document.createElement('b'),track=document.createElement('div'),bar=document.createElement('i')
 title.textContent='#'+e.id+' '+e.title
 bar.style.background='#'+colors[e.agent].toString(16)
 bar.style.left=100*e.start/current.duration+'%'
 track.append(bar);row.append(title,track,document.createElement('small'))
 row.onclick=()=>{pinned=true;record=e.id;refresh()}
 $('#rows').append(row);rows.push(row)
}
function refresh(){
 updateWork()
 const time=timeOf()
 if(selected>=0){
 const [place,role,name,job]=crew[selected],list=events.filter(e=>e.agent===selected&&time>=e.start)
 const e=list.find(e=>phase(e)==='运行中')||list.find(e=>phase(e)==='等待')||list.at(-1)
 $('#station').textContent=place+'  /  '+role
 $('aside h2').textContent=name+' · '+job
 $('aside strong').textContent=statusFor(selected)
 $('aside p').textContent=crew[selected][4]+(e?' '+phase(e)+' · '+e.title:'')
 $('aside ul').replaceChildren(...list.map(a=>{const li=document.createElement('li');li.textContent=phase(a)+' · '+a.tool+(phase(a)==='完成'?' · '+a.output:'');return li}))
 }
 if(!trace||!events.length)return
 $('#traceTitle').textContent='TRACE　/　'+current.intent+' · '+(answered?'已完成':'运行中')+' · '+time.toFixed(1)+' s'
 while(events[rows.length]?.start<=time)appendRow(events[rows.length])
 if(!pinned)record=rows.length-1
 if(!rows.length)return
 $('#rows').style.setProperty('--now',time/current.duration*100+'%')
 rows.forEach((row,i)=>{
 const e=events[i]
 row.hidden=time<e.start
 row.querySelector('i').style.left=100*e.start/current.duration+'%'
 row.querySelector('i').style.width=Math.max(0,Math.min(e.end,time)-e.start)/current.duration*100+'%'
 row.classList.toggle('chosen',record===i);row.lastChild.textContent=phase(events[i])})
 const e=events[record],prev=events.slice(0,record).findLast(a=>a.agent===e.agent)
 const deps=e.deps.map(k=>events[k])
 const signature=record+'-'+phase(e)+'-'+Math.min(time,e.end).toFixed(1)
 if($('#details').dataset.key===signature)return
 $('#details').dataset.key=signature
 $('#details').innerHTML='<small>执行记录　/　'+phase(e)+'</small><h2 id="nodeTitle"></h2>'+crew[e.agent][2]+' · '+e.tool+
 '<p>'+e.start.toFixed(1)+'–'+Math.min(time,e.end).toFixed(1)+' s　执行 '+(Math.min(time,e.end)-e.start).toFixed(1)+' s　此前等待 '+Math.max(0,e.start-(prev?.end||0)).toFixed(1)+' s</p><b>输入</b><p id="traceIn"></p><b>输出</b><p id="traceOut"></p><b>上游依赖 / Handoff</b><div id="deps"></div>'
 $('#nodeTitle').textContent='#'+record+' '+e.title
 $('#traceIn').textContent=e.input
 $('#traceOut').textContent=phase(e)==='完成'?e.output:'等待节点完成'
 for(const d of deps){const b=document.createElement('button');b.textContent='#'+d.id+' '+crew[d.agent][1]+' · '+d.title+' →';b.onclick=()=>rows[d.id].click();$('#deps').append(b)}
 if(!deps.length)$('#deps').textContent='用户指令'
}
loadTask(home)
function point(x,y){
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera)
 return ray.ray.intersectPlane(new T.Plane(new V(0,1,0),-1.2),new V())
}
function nearest(p){
 return figures.findIndex(f=>Math.hypot(f.base.position.x-p.x,f.base.position.z-p.z)<2.45)
}
canvas.onwheel=e=>{
 e.preventDefault()
 const next=clamp(targetZoom*Math.exp(-e.deltaY*.0016))
 goal.lerp(point(e.x,e.y),1-targetZoom/next).clampLength(0,11)
 if(next<=1.1)goal.set(0,0,0)
 targetZoom=next
}
canvas.ondblclick=e=>{focus(nearest(point(e.x,e.y)));inspect(-1)}
let pointers=new Map()
function gap(){const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);drag=0}
canvas.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 let dx=e.x-pointers.get(e.pointerId).x,dist=pointers.size===2?gap():0
 pointers.set(e.pointerId,e)
 if(dist){
 const [a,b]=[...pointers.values()],next=clamp(targetZoom*gap()/dist)
 goal.lerp(point((a.x+b.x)/2,(a.y+b.y)/2),1-targetZoom/next).clampLength(0,11)
 if(next<=1.1)goal.set(0,0,0)
 targetZoom=next;drag=99
 }
 else{yaw-=dx*.007;drag+=Math.abs(dx)}
}
canvas.onpointercancel=e=>pointers.delete(e.pointerId)
canvas.onpointerup=e=>{
 pointers.delete(e.pointerId)
 if(drag<5){
 const p=point(e.x,e.y),i=figures.findIndex(f=>f.body.getWorldPosition(new V()).setY(1.2).distanceTo(p)<1.01)
 inspect(i<0?nearest(p):i)
 }
}
let scale,prev=performance.now()
function resize(){
 renderer.setSize(innerWidth,innerHeight)
 scale=Math.min(innerWidth/27.8,(innerHeight-(innerWidth<650?96:26))/20.7)
}
window.onresize=()=>{resize();if(!trace)draw()};resize()
document.addEventListener('visibilitychange',()=>{prev=performance.now()})
function render(now){
 const dt=Math.max(0,(now-prev)/1000);prev=now
 if(!document.hidden)clock+=dt
 const t=clock,k0=1-Math.exp(-dt*7)
 zoom+=(targetZoom-zoom)*k0;center.lerp(goal,k0)
 const k=Math.max(6,scale*zoom)
 camera.left=-innerWidth/(2*k);camera.right=-camera.left
 camera.top=(innerHeight/2+(innerWidth<650?39:0))/k;camera.bottom=camera.top-innerHeight/k
 camera.position.set(34*Math.sin(yaw),35,34*Math.cos(yaw)).add(center)
 camera.lookAt(center.x,.4,center.z);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 backs.forEach((o,i)=>{
 const visibility=Math.cos(yaw-o.rotation.y)
 o.visible=visibility>.16
 const roof=roofs[i],opacity=Math.min(1,Math.max(0,Math.min((1.94-zoom)*2,(visibility-.16)*3)))
 roof.visible=opacity>0;roof.children.forEach(m=>{m.material.opacity=opacity;m.castShadow=opacity>.52})
 })
 sea.material.uniforms.t.value=t*.57
 boat.rotation.z=Math.sin(t*1.8)*.08;boat.position.y=-.24+.058*Math.sin(t*2)
 birds.forEach((b,i)=>{
 const a=t*.11+i*.31
 b.position.set(Math.cos(a)*14.3,3+i*.32,Math.sin(a)*14.3);b.rotation.y=-a
 b.children.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.23+.41*Math.sin(t*6+i)))
 })
 figures.forEach((f,i)=>{
 f.action.visible=true;f.travel='';f.body.rotation.z=0;f.arms[0].rotation.y=0;f.arms[1].rotation.z=0
 pose(f,i,t);relax(f,i,t)
 })
 note.visible=false
 const elapsed=clock-started
 const handOff=current.events.find(e=>e.tool==='Handoff')
 if(handOff&&elapsed>=handOff.start&&elapsed<handOff.end+4)deliveries(elapsed-handOff.end,true)
 else if(current===home||answered)deliveries((elapsed-current.duration+10)%52)
 placeReply()
 const v=new V(),occupied=[]
 figures.forEach((f,i)=>{
 const tag=f.tag
 const status=statusFor(i)
 tag.classList.toggle('active',current!==home&&events.some(e=>e.agent===i&&phase(e)==='运行中'))
 if(tag.lastChild.textContent!==status)tag.lastChild.textContent=status
 f.body.getWorldPosition(v);v.y+=3.12;v.project(camera)
 const x=(v.x+1)*innerWidth/2,h=(1-v.y)*innerHeight/2
 tag.style.left=x+'px';tag.style.top=h+'px'
 const compact=innerWidth<=850
 tag.hidden=(!$('#reply').hidden&&i===0)||h<65||h>innerHeight-25||Math.abs(v.x)>.91||zoom>1.92||occupied.some(([a,b])=>Math.abs(a-x)<(compact?57:140)&&Math.abs(b-h)<(compact?28:36))
 if(!tag.hidden)occupied.push([x,h])
 })
 planes.forEach((o,i)=>{
 const flight=current.flights[i]
 if(!flight){o.visible=false;return}
 const [a,b,start]=flight
 const u=timeOf()-start;o.visible=!answered&&u>=0&&u<1&&!(a===4&&b===0&&handOff)
 if(!o.visible)return
 const from=figures[a].body.getWorldPosition(new V()),to=figures[b].body.getWorldPosition(new V())
 o.position.lerpVectors(from,to,u);o.position.y=2+2*Math.sin(pi*u)
 o.rotation.y=Math.atan2(from.x-to.x,from.z-to.z);o.rotation.x=.55*Math.cos(pi*u)
 o.scale.setScalar(1.36)
 })
 if(!trace)draw()
 requestAnimationFrame(render)
}
figures.forEach((f,i)=>f.tag.lastChild.textContent=duties[i])
setInterval(refresh,300)
requestAnimationFrame(render)