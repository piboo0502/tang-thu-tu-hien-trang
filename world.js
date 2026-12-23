import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
export const VIEWS={gate:{p:[0,3.3,15],t:[0,2,5]},courtyard:{p:[9,7,9],t:[0,1,-3]},hall:{p:[0,2.7,-1],t:[0,1.6,-8]},desk:{p:[-3.3,2.5,1.5],t:[-6,1.1,-2]}};
export function createWorld(){
 const scene=new T.Scene();scene.background=new T.Color(0x101b2e);scene.fog=new T.FogExp2(0x101b2e,.043);
 const camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.1,80);
 const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'low-power'});renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=T.SRGBColorSpace;document.body.prepend(renderer.domElement);
 scene.add(new T.HemisphereLight(0x9db8ef,0x554033,1.7));const moon=new T.DirectionalLight(0xb5ccff,1.3);moon.position.set(-8,15,5);scene.add(moon);
 const mats={};function mat(c){return mats[c]??=new T.MeshLambertMaterial({color:c})}const cube=new T.BoxGeometry(1,1,1);
 function box(x,y,z,w,h,d,c,parent=scene){const m=new T.Mesh(cube,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m}
 const wood=0x69432e,dark=0x392b2b,wall=0x999080,roof=0x354252,snow=0xc5d2df;
 box(0,-.25,0,32,.5,36,snow);box(0,.02,1,4,.08,22,0x697887);
 for(const x of [-9,9]){box(x,1.4,0,.4,2.8,22,wall);box(x,2.9,0,.85,.3,22,roof)}
 for(const x of [-6.5,6.5]){box(x,1.4,10,5,2.8,.5,wall);box(x,2.9,10,5.4,.3,.9,roof)}
 function gable(x,z,w,d,y){for(const s of [-1,1]){const r=box(x,y+.65,z+s*d/4,w,.25,d/2+.5,roof);r.rotation.x=s*.24;const cap=box(x,y+.82,z+s*d/4,w,.06,d/2+.5,snow);cap.rotation.x=s*.24}box(x,y+1,z,w+.2,.22,.35,dark)}
 for(const x of [-3,3])box(x,2,10,.55,4,.65,wood);box(0,3.8,10,6.6,.5,.8,wood);gable(0,10,7.2,2.5,4);
 for(const s of [-1,1]){const door=box(s*2.8,1.5,10,2.6,3,.18,wood);door.rotation.y=s*1.15;}
 box(0,.25,-7,15,.5,8,0x77736e);box(0,2.2,-11,15,4,.4,wall);for(const x of [-7.3,7.3])box(x,2.2,-7,.35,4,8,wall);
 for(const x of [-7,-3.5,0,3.5,7])box(x,2.35,-3.2,.36,3.7,.36,wood);box(0,4.1,-3.2,15,.4,.45,wood);gable(0,-7,16,9,4.2);
 for(const s of [-1,1]){box(s*6.8,.13,2,3,.25,10,0x77736e);box(s*6.8,3.2,2,3.5,.24,10.5,roof);box(s*6.8,3.35,2,3.5,.08,10.5,snow);for(const z of [-3,0,3,7])box(s*5.3,1.7,z,.28,3.1,.28,wood)}
 function table(x,z,w,d){box(x,.95,z,w,.16,d,wood);for(const a of [-1,1])for(const b of [-1,1])box(x+a*(w/2-.15),.49,z+b*(d/2-.15),.16,.9,.16,dark)}
 table(0,-7,5,1.7);table(-6.5,-2,2.2,1.2);
 const props=new T.Group();scene.add(props);const letter=box(-6.5,1.06,-2,.55,.035,.36,0xe4d2a3,props);letter.name='clue_mat_thu';
 const envelope=box(-6.1,1.065,-2.3,.4,.04,.28,0xbca67e,props);envelope.name='clue_an_ky';
 const cup=new T.Mesh(new T.CylinderGeometry(.13,.09,.16,8),mat(0xc6c2aa));cup.position.set(.6,1.12,-7);cup.rotation.z=1.1;cup.name='clue_chen_ruou';props.add(cup);
 const glow=new T.MeshBasicMaterial({color:0xffad46});
 function lantern(x,y,z){const m=new T.Mesh(new T.CylinderGeometry(.23,.23,.48,8),glow);m.position.set(x,y,z);scene.add(m);for(const dy of [-.25,.25])box(x,y+dy,z,.46,.07,.46,dark);box(x,y+.45,z,.035,.4,.035,dark);const pool=new T.Mesh(new T.CircleGeometry(1.5,20),new T.MeshBasicMaterial({color:0xffa43b,transparent:true,opacity:.065,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.position.set(x,.28,z);scene.add(pool)}
 for(const p of [[-3,3,9.5],[3,3,9.5],[-5,3,-3],[5,3,-3],[-5.3,2.7,2],[5.3,2.7,2],[-3,3,-8],[3,3,-8]])lantern(...p);
 for(const p of [[-3,2.8,9],[3,2.8,9],[-5,2.8,-3],[5,2.8,-3],[-5.3,2.6,0],[0,3,-7]]){const l=new T.PointLight(0xffaa44,22,9,2);l.position.set(...p);scene.add(l)}
 const count=700,arr=new Float32Array(count*3);for(let i=0;i<count;i++){arr[i*3]=(Math.random()-.5)*30;arr[i*3+1]=Math.random()*12;arr[i*3+2]=(Math.random()-.5)*30}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(arr,3));geo.setDrawRange(0,350);const flakes=new T.Points(geo,new T.PointsMaterial({color:0xe5efff,size:.045,transparent:true,opacity:.8,depthWrite:false}));scene.add(flakes);
 const pos=new T.Vector3(...VIEWS.gate.p),target=new T.Vector3(...VIEWS.gate.t),desiredP=pos.clone(),desiredT=target.clone();camera.position.copy(pos);camera.lookAt(target);
 function goTo(id){if(!VIEWS[id])return false;desiredP.set(...VIEWS[id].p);desiredT.set(...VIEWS[id].t);return true}
 function setQuality(high){renderer.setPixelRatio(high?Math.min(devicePixelRatio,1.5):1);geo.setDrawRange(0,high?700:350);renderer.setSize(innerWidth,innerHeight)}
 addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
 let last=performance.now(),elapsed=0,frames=0;function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(document.hidden)return;const dt=Math.min(raw,.05),a=1-Math.exp(-3*dt);camera.position.lerp(desiredP,a);target.lerp(desiredT,a);camera.lookAt(target);for(let i=0;i<geo.drawRange.count;i++){arr[i*3]+=.12*dt;arr[i*3+1]-=(.45+(i%7)*.07)*dt;if(arr[i*3+1]<0)arr[i*3+1]=12;if(arr[i*3]>15)arr[i*3]=-15}geo.attributes.position.needsUpdate=true;renderer.render(scene,camera);elapsed+=raw;frames++;if(elapsed>=1){const el=document.querySelector('#status');if(el)el.textContent=Math.round(frames/elapsed)+' FPS';elapsed=0;frames=0}}requestAnimationFrame(frame);
 return {scene,camera,renderer,props,goTo,setQuality};
}