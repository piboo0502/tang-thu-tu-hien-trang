import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
export const VIEWS={gate:{p:[0,3.7,22],t:[0,2.8,9.8]},courtyard:{p:[3.8,6.4,8],t:[0,1,-3]},hall:{p:[1.7,2.7,-4],t:[0,1.6,-8]},desk:{p:[-5.9,2.25,.1],t:[-6,1.1,-2]}};
export function createWorld(){
 const scene=new T.Scene();scene.background=new T.Color(0x101b2e);scene.fog=new T.FogExp2(0x101b2e,.043);
 const camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.1,80);
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;document.body.prepend(renderer.domElement);
 scene.add(new T.HemisphereLight(0x9db8ef,0x554033,.85));const moon=new T.DirectionalLight(0xb5ccff,2.0);moon.position.set(-8,15,5);scene.add(moon);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.5,far:45});moon.shadow.camera.updateProjectionMatrix();moon.shadow.bias=-.0004;moon.shadow.normalBias=.035;
 const mats={};function mat(c){return mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.87,metalness:.02})}const cube=new T.BoxGeometry(1,1,1);
 function box(x,y,z,w,h,d,c,parent=scene){const m=new T.Mesh(cube,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
 const wood=0x69432e,dark=0x392b2b,wall=0x999080,roof=0x354252,snow=0xc5d2df;
 box(0,-.25,3,36,.5,50,snow);box(0,.02,6,4,.08,32,0x697887);
 for(const x of [-9,9]){box(x,1.4,0,.4,2.8,22,wall);box(x,2.9,0,.85,.3,22,roof)}
 for(const x of [-6.5,6.5]){box(x,1.4,10,5,2.8,.5,wall);box(x,2.9,10,5.4,.3,.9,roof)}
 function gable(x,z,w,d,y){
 const nx=32,nz=18,vertices=[],indices=[],uv=[];
 function height(u,v){return y+1.35*(1-Math.pow(Math.abs(v),.68))+.48*Math.pow(Math.abs(u),5)*Math.pow(Math.abs(v),2)}
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const u=i/nx*2-1,v=j/nz*2-1;vertices.push(x+u*w/2,height(u,v),z+v*d/2);uv.push(i/nx,j/nz)}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;indices.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();const m=new T.Mesh(g,mat(roof));m.castShadow=true;m.receiveShadow=true;scene.add(m);
 const tile=new T.CylinderGeometry(.065,.065,1,12),n=Math.ceil(w/.145),segments=12,tiles=new T.InstancedMesh(tile,mat(0x4b525a),n*segments*2),dummy=new T.Object3D(),up=new T.Vector3(0,1,0);let k=0;
 for(let i=0;i<n;i++)for(const sign of [-1,1])for(let j=0;j<segments;j++){const u=(i+.5)/n*2-1,v=sign*j/segments,v2=sign*(j+1)/segments;const a=new T.Vector3(x+u*w/2,height(u,v)+.025,z+v*d/2),b=new T.Vector3(x+u*w/2,height(u,v2)+.025,z+v2*d/2),delta=b.clone().sub(a);dummy.position.copy(a).add(b).multiplyScalar(.5);dummy.quaternion.setFromUnitVectors(up,delta.clone().normalize());dummy.scale.set(1,delta.length()+.018,1);dummy.updateMatrix();tiles.setMatrixAt(k++,dummy.matrix)}tiles.castShadow=true;tiles.receiveShadow=true;scene.add(tiles);
 box(x,y+1.43,z,w+.2,.18,.26,dark);
 }
 for(const x of [-3,3])box(x,2,10,.55,4,.65,wood);box(0,3.8,10,6.6,.5,.8,wood);gable(0,10,7.2,2.5,4);
 for(const s of [-1,1]){const door=box(s*2.8,1.5,10,2.6,3,.18,wood);door.rotation.y=s*1.15;}
 box(0,.25,-7,15,.5,8,0x77736e);box(0,2.2,-11,15,4,.4,wall);for(const x of [-7.3,7.3])box(x,2.2,-7,.35,4,8,wall);
 for(const x of [-7,-3.5,0,3.5,7])box(x,2.35,-3.2,.36,3.7,.36,wood);box(0,4.1,-3.2,15,.4,.45,wood);gable(0,-7,16,9,4.2);
 for(const s of [-1,1]){box(s*6.8,.13,2,3,.25,10,0x77736e);box(s*6.8,3.2,2,3.5,.24,10.5,roof);box(s*6.8,3.35,2,3.5,.08,10.5,snow);for(const z of [-3,0,3,7])box(s*5.3,1.7,z,.28,3.1,.28,wood)}
 function table(x,z,w,d){box(x,.95,z,w,.16,d,wood);for(const a of [-1,1])for(const b of [-1,1])box(x+a*(w/2-.15),.49,z+b*(d/2-.15),.16,.9,.16,dark)}
 table(0,-7,5,1.7);table(-6.5,-2,2.2,1.2);
 // Procedural surface detail: no external texture downloads.
 function surface(kind){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');let seed=91;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};ctx.fillStyle='#b0a69a';ctx.fillRect(0,0,256,256);for(let i=0;i<1800;i++){const v=90+Math.floor(rand()*125);ctx.fillStyle='rgba('+v+','+v+','+v+',.22)';ctx.fillRect(rand()*256,rand()*256,kind==='wood'?1+rand()*3:2+rand()*12,kind==='wood'?30+rand()*160:2+rand()*10)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return t}
 const grain=surface('wood'),stone=surface('stone');for(const c of [wood,dark,wall,roof,snow,0x77736e,0x697887]){const m=mat(c);m.map=(c===wood||c===dark)?grain:stone;m.bumpMap=m.map;m.bumpScale=c===snow?.09:.035;m.needsUpdate=true}
 const dummy=new T.Object3D();const paving=new T.InstancedMesh(cube,mat(0x697887),400);let pi=0;for(let z=-2;z<22;z+=.6)for(let x=-2;x<2;x+=.5){dummy.position.set(x+.25,.09+Math.sin(pi*13.7)*.007,z+.3);dummy.scale.set(.47,.09,.57);dummy.updateMatrix();paving.setMatrixAt(pi++,dummy.matrix)}paving.count=pi;paving.receiveShadow=true;scene.add(paving);
 for(const x of [-3,3]){box(x,.22,10,.95,.44,.95,0x77736e);box(x,3.45,10,.9,.15,.9,dark)}
 for(const x of [-7,-3.5,0,3.5,7]){box(x,.55,-3.2,.65,.25,.65,0x77736e);box(x,3.85,-3.2,.75,.18,.7,dark)}
 for(const x of [-6.5,6.5])for(let z=-2;z<=8;z+=2){box(x,1.1,z,.12,.12,2,wood);box(x,.7,z,.1,.1,2,dark);box(x,.88,z,.12,.5,.12,wood)}
 for(let x=-6;x<=6;x+=2){box(x,2.4,-10.75,1.6,2.7,.12,dark);for(let i=-2;i<=2;i++)box(x+i*.27,2.4,-10.65,.045,2.5,.06,wood);for(let i=-3;i<=3;i++)box(x,2.4+i*.32,-10.62,1.5,.045,.06,wood)}
 const sign=document.createElement('canvas');sign.width=512;sign.height=128;const sc=sign.getContext('2d');sc.fillStyle='#241b16';sc.fillRect(0,0,512,128);sc.strokeStyle='#b48a4b';sc.lineWidth=6;sc.strokeRect(8,8,496,112);sc.fillStyle='#dfba70';sc.font='bold 76px serif';sc.textAlign='center';sc.textBaseline='middle';sc.fillText('聚賢莊',256,65);const st=new T.CanvasTexture(sign);st.colorSpace=T.SRGBColorSpace;const plaque=new T.Mesh(new T.PlaneGeometry(2.6,.65),new T.MeshBasicMaterial({map:st}));plaque.position.set(0,3.6,10.46);scene.add(plaque);
 function branch(a,b,r1,r2){const d=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(r2,r1,d.length(),7),mat(dark));m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.castShadow=true;scene.add(m)}
 for(const x of [-4.2,4.2]){const base=new T.Vector3(x,0,5),top=new T.Vector3(x+.3,3.8,5);branch(base,top,.22,.055);for(let i=0;i<5;i++){const a=new T.Vector3(x+.15,1.6+i*.38,5),b=new T.Vector3(x+(i%2?1:-1)*(1.1+i*.12),2.8+i*.35,5+(i%3-1)*.7);branch(a,b,.085,.025);branch(b,b.clone().add(new T.Vector3(.45,.65,.25)),.025,.008)}}
 // Architectural trim, landscape silhouettes and weathered details.
 const stoneMat=mat(0x77736e),brass=mat(0xb38a49);brass.metalness=.55;brass.roughness=.52;
 function post(x,y,z,r,h){const m=new T.Mesh(new T.CylinderGeometry(r*.92,r,h,16),mat(wood));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
 for(const x of [-3,3]){post(x,2,10,.32,3.6);for(let k=0;k<3;k++){box(x,3.45+k*.17,10,.95+k*.18,.14,.62+k*.17,wood);box(x,3.46+k*.17,10,.98+k*.18,.035,.66+k*.17,0x917044)}}
 for(const x of [-7,-3.5,0,3.5,7]){post(x,2.35,-3.2,.23,3.5);for(let k=0;k<3;k++)box(x,3.7+k*.15,-3.2,.6+k*.25,.12,.5+k*.15,wood)}
 for(const side of [-1,1]){for(let i=0;i<7;i++){box(side*4.8,.11+i*.015,10.8+i*.31,1.1,.18,.29,0x77736e)}for(let j=0;j<6;j++)box(side*(3.4+j*.78),3.15,10,.12,.43,.74,dark)}
 // A distant mountain skyline made from irregular triangulated terrain strips.
 for(let layer=0;layer<3;layer++){const verts=[],idx=[];const n=80,z=-19-layer*9;
 for(let i=0;i<=n;i++){const x=-42+i*84/n,h=4+layer*2+Math.abs(Math.sin(i*.29+layer*2))*4+Math.sin(i*.83)*1.1;verts.push(x,-2,z,x,h,z-2*Math.sin(i*.35))}
 for(let i=0;i<n;i++){let k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshBasicMaterial({color:[0x19283a,0x25344a,0x344157][layer],side:T.DoubleSide}));scene.add(m)}
 const moonDisc=new T.Mesh(new T.SphereGeometry(1.25,24,16),new T.MeshBasicMaterial({color:0xd3e0ed,fog:false}));moonDisc.position.set(-12,16,-39);scene.add(moonDisc);
 const rockGeo=new T.IcosahedronGeometry(1,1),rocks=new T.InstancedMesh(rockGeo,stoneMat,56),snowBanks=new T.InstancedMesh(rockGeo,mat(snow),56);
 for(let i=0;i<56;i++){const side=i%2?1:-1,x=side*(2.5+Math.abs(Math.sin(i*91.7))*2.4),z=-2+((i*7.19)%22),w=.18+Math.abs(Math.cos(i*13.1))*.44;dummy.position.set(x,.06,z);dummy.rotation.set(.1,i*1.8,.2);dummy.scale.set(w,w*.48,w*.8);dummy.updateMatrix();rocks.setMatrixAt(i,dummy.matrix);dummy.position.y=.13;dummy.scale.set(w*1.12,w*.36,w*.91);dummy.updateMatrix();snowBanks.setMatrixAt(i,dummy.matrix)}rocks.castShadow=true;rocks.receiveShadow=true;snowBanks.receiveShadow=true;scene.add(rocks,snowBanks);
 const props=new T.Group();scene.add(props);const letter=box(-6.5,1.06,-2,.55,.035,.36,0xe4d2a3,props);letter.name='clue_mat_thu';
 const envelope=box(-6.1,1.065,-2.3,.4,.04,.28,0xbca67e,props);envelope.name='clue_an_ky';
 const cup=new T.Mesh(new T.CylinderGeometry(.13,.09,.16,8),mat(0xc6c2aa));cup.position.set(.6,1.12,-7);cup.rotation.z=1.1;cup.name='clue_chen_ruou';props.add(cup);
 const glow=new T.MeshStandardMaterial({color:0xffbd65,emissive:0xff8c28,emissiveIntensity:1.6,roughness:1});
 const haloCanvas=document.createElement('canvas');haloCanvas.width=haloCanvas.height=128;const hc=haloCanvas.getContext('2d'),hg=hc.createRadialGradient(64,64,2,64,64,64);hg.addColorStop(0,'rgba(255,181,85,.6)');hg.addColorStop(.3,'rgba(255,153,55,.18)');hg.addColorStop(1,'rgba(255,125,20,0)');hc.fillStyle=hg;hc.fillRect(0,0,128,128);const haloTex=new T.CanvasTexture(haloCanvas);haloTex.colorSpace=T.SRGBColorSpace;
 const lanternLights=[];
 function lantern(x,y,z){const m=new T.Mesh(new T.SphereGeometry(.26,16,12),glow);m.scale.set(1,1.32,1);m.position.set(x,y,z);scene.add(m);
 for(const dy of [-.29,.29]){const cap=new T.Mesh(new T.CylinderGeometry(.15,.19,.07,16),mat(dark));cap.position.set(x,y+dy,z);scene.add(cap)}
 for(let i=0;i<8;i++){const angle=i*Math.PI/4,pts=[];for(let j=0;j<=12;j++){const v=-1+j/6,rr=.262*Math.sqrt(Math.max(0,1-v*v));pts.push(new T.Vector3(x+rr*Math.cos(angle),y+v*.34,z+rr*Math.sin(angle)))}const rib=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0x754622}));scene.add(rib)}
 box(x,y+.49,z,.025,.38,.025,dark);box(x,y-.4,z,.035,.19,.035,0x9e4a29);
 const sprite=new T.Sprite(new T.SpriteMaterial({map:haloTex,transparent:true,depthWrite:false,opacity:.62,blending:T.AdditiveBlending}));sprite.position.set(x,y,z);sprite.scale.set(1.7,1.7,1);scene.add(sprite);
 }
 for(const p of [[-2.5,3,10.8],[2.5,3,10.8],[-5,3,-3], [5,3,-3],[-5.3,2.7,2],[5.3,2.7,2],[-3,3,-8],[3,3,-8]])lantern(...p);
 for(const p of [[-2.5,3,10.7],[2.5,3,10.7],[-5,2.8,-3],[5,2.8,-3],[-5.3,2.6,0],[0,3,-7]]){const l=new T.PointLight(0xffaa55,18,9,2);l.position.set(...p);scene.add(l);lanternLights.push(l)}
 const count=1400,arr=new Float32Array(count*3);for(let i=0;i<count;i++){arr[i*3]=(Math.random()-.5)*30;arr[i*3+1]=Math.random()*12;arr[i*3+2]=(Math.random()-.5)*30}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(arr,3));geo.setDrawRange(0,350);const flakes=new T.Points(geo,new T.PointsMaterial({color:0xe5efff,size:.045,transparent:true,opacity:.8,depthWrite:false}));scene.add(flakes);
 const pos=new T.Vector3(...VIEWS.gate.p),target=new T.Vector3(...VIEWS.gate.t),desiredP=pos.clone(),desiredT=target.clone();camera.position.copy(pos);camera.lookAt(target);
 let currentView='gate',observe=false,drag=null,yaw=0,pitch=0;
 const canvas=renderer.domElement;
 function resetLook(){yaw=0;pitch=0;desiredT.set(...VIEWS[currentView].t)}
 function setObserve(enabled){observe=Boolean(enabled);drag=null;resetLook();canvas.style.cursor=observe?'grab':'';canvas.style.touchAction=observe?'none':''}
 canvas.addEventListener('pointerdown',e=>{if(!observe||e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'});
 canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;yaw=T.MathUtils.clamp(yaw-(e.clientX-drag.x)*.003,-.65,.65);pitch=T.MathUtils.clamp(pitch+(e.clientY-drag.y)*.003,-.28,.28);drag.x=e.clientX;drag.y=e.clientY;const direction=new T.Vector3(...VIEWS[currentView].t).sub(desiredP);const q=new T.Spherical().setFromVector3(direction);q.theta+=yaw;q.phi=T.MathUtils.clamp(q.phi+pitch,.12,Math.PI-.12);desiredT.copy(desiredP).add(new T.Vector3().setFromSpherical(q))});
 function endDrag(){drag=null;canvas.style.cursor=observe?'grab':''}
 canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);canvas.addEventListener('lostpointercapture',endDrag);
 function goTo(id){if(!VIEWS[id])return false;currentView=id;desiredP.set(...VIEWS[id].p);resetLook();return true}
 function setQuality(high){renderer.shadowMap.enabled=high;renderer.shadowMap.needsUpdate=true;renderer.setPixelRatio(high?Math.min(devicePixelRatio,1.75):1);geo.setDrawRange(0,high?1400:350);renderer.setSize(innerWidth,innerHeight)}
 addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
 let last=performance.now(),elapsed=0,frames=0;function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(document.hidden)return;const dt=Math.min(raw,.05),a=1-Math.exp(-3*dt);camera.position.lerp(desiredP,a);target.lerp(desiredT,a);camera.lookAt(target);for(let i=0;i<geo.drawRange.count;i++){arr[i*3]+=.12*dt;arr[i*3+1]-=(.45+(i%7)*.07)*dt;if(arr[i*3+1]<0)arr[i*3+1]=12;if(arr[i*3]>15)arr[i*3]=-15}geo.attributes.position.needsUpdate=true;for(let i=0;i<lanternLights.length;i++)lanternLights[i].intensity=18+Math.sin(now*.003+i*2)*.9+Math.sin(now*.011+i)*.35;renderer.render(scene,camera);elapsed+=raw;frames++;if(elapsed>=1){const el=document.querySelector('#status');if(el)el.textContent=Math.round(frames/elapsed)+' FPS';elapsed=0;frames=0}}requestAnimationFrame(frame);
 return {scene,camera,renderer,props,goTo,setQuality,setObserve};
}