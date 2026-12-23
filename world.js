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
 // Original procedural character prototypes, facing the positive Z axis.
 const characters=new Map(), sphere=new T.SphereGeometry(1,16,12), skin=0xc69b7e,hair=0x201c20;
 function part(parent,geometry,color,x,y,z,sx=1,sy=1,sz=1){const m=new T.Mesh(geometry,mat(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
 function ell(parent,color,x,y,z,sx,sy,sz){return part(parent,sphere,color,x,y,z,sx,sy,sz)}
 function robe(parent,color,points,y,folds=0){const g=new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),32);if(folds){const pos=g.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=pos.getY(i),theta=Math.atan2(x,z);const f=1+folds*(.58*Math.sin(theta*8+h*2)+.42*Math.sin(theta*13-h*3));pos.setXYZ(i,x*f,h,z*f)}pos.needsUpdate=true;g.computeVertexNormals()}return part(parent,g,color,0,y,0)}
 function trimCurve(parent,color,points,r=.012){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));return part(parent,new T.TubeGeometry(curve,16,r,6,false),color,0,0,0)}

 const clothCanvas=document.createElement('canvas');clothCanvas.width=clothCanvas.height=128;const cc=clothCanvas.getContext('2d');cc.fillStyle='#ddd6c6';cc.fillRect(0,0,128,128);for(let i=0;i<128;i+=3){cc.fillStyle='rgba(70,60,48,.12)';cc.fillRect(i,0,1,128);cc.fillRect(0,i,128,1)}const cloth=new T.CanvasTexture(clothCanvas);cloth.colorSpace=T.SRGBColorSpace;cloth.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
 function person(name,x,y,z,color,trim,height,wide,style){
 const root=new T.Group();root.position.set(x,y,z);root.scale.set(wide,height,wide);scene.add(root);
 const body=new T.Group();root.add(body);const eyes=[],arms=[];const fabric=mat(color);fabric.map=cloth;fabric.bumpMap=cloth;fabric.bumpScale=.008;fabric.roughness=.96;fabric.needsUpdate=true;
 robe(body,color,[[.31,0],[.34,.08],[.31,.23],[.29,.35],[.25,.55],[.22,.69],[.19,.91]],.12,.09);robe(body,trim,[[.315,0],[.344,.065]],.12,.07);
 robe(body,color,[[.20,0],[.23,.12],[.30,.37],[.23,.48],[.12,.51]],1.02,.045);
 robe(body,trim,[[.21,0],[.225,.025],[.225,.10],[.21,.12]],.99);
 const buckle=part(body,new T.BoxGeometry(.12,.075,.035),0xa99156,0,1.05,.226);buckle.material.roughness=.48;
 trimCurve(body,trim,[[0,1.04,.23],[-.04,.8,.27],[-.015,.49,.32],[.025,.22,.345]],.014);
 for(const side of [-1,1]){trimCurve(body,trim,[[side*.12,1.52,.12],[side*.105,1.42,.22],[0,1.26,.275]],.013)}
 if(style==='beard'){for(const side of [-1,1]){const m=ell(body,0x44372f,side*.18,1.38,-.01,.15,.105,.23);m.rotation.z=side*.12}}
 if(style==='ornament'){trimCurve(body,0xd8b77a,[[.11,1.01,.22],[.15,.77,.23],[.12,.61,.27]],.012);ell(body,0xd8b77a,.12,.58,.28,.025,.04,.018)}
 if(style==='bun'||style==='long'){trimCurve(body,trim,[[-.13,1.03,.19],[-.17,.84,.22],[-.11,.63,.26]],.012)}

 for(const side of [-1,1]){
 ell(body,0x24232a,side*.12,.08,.065,.105,.085,.17);
 const arm=new T.Group();arm.position.set(side*.25,1.42,0);arm.rotation.z=side*.17;body.add(arm);arms.push({arm,side});
 part(arm,new T.CylinderGeometry(.13,.19,.49,16),color,0,-.23,0);
 part(arm,new T.CylinderGeometry(.18,.18,.065,16),trim,0,-.47,0);
 ell(arm,skin,0,-.53,.015,.075,.10,.06);
 const lapel=box(side*.075,1.37,.245,.064,.34,.022,trim,body);lapel.rotation.z=side*.45;
 }
 ell(body,skin,0,1.55,0,.075,.10,.075);
 const head=new T.Group();head.position.set(0,1.71,0);body.add(head);
 ell(head,skin,0,0,0,.125,.16,.115);ell(head,skin,0,-.065,.014,.099,.092,.098);for(const side of [-1,1])ell(head,skin,side*.065,-.032,.071,.05,.045,.036);
 ell(head,hair,0,.075,-.025,.132,.112,.123);
 ell(head,hair,0,-.06,-.087,.125,.17,.055);
 for(const side of [-1,1]){
 ell(head,skin,side*.125,-.015,0,.025,.045,.023);
 const eye=new T.Group();eye.position.set(side*.047,.012,.104);head.add(eye);ell(eye,0xddd0bd,0,0,0,.023,.010,.009);ell(eye,0x30251f,0,0,.007,.010,.009,.004);eyes.push(eye);
 const brow=box(side*.048,.04,.107,.052,.012,.012,hair,head);brow.rotation.z=side*.12;
 }
 ell(head,skin,0,-.025,.116,.025,.038,.026);
 const mouth=ell(head,0x80534c,0,-.075,.104,.037,.008,.008);
 if(style==='bun'){ell(head,hair,0,.19,-.045,.065,.07,.065);box(0,.19,-.045,.17,.018,.018,trim,head)}
 if(style==='long'){ell(body,hair,0,1.42,-.15,.13,.31,.055);ell(head,hair,0,.17,-.035,.06,.06,.06);for(const side of [-1,1])trimCurve(body,hair,[[side*.08,1.69,-.1],[side*.14,1.47,-.15],[side*.11,1.18,-.18]],.033)}
 if(style==='beard'){ell(head,hair,0,-.11,.068,.066,.077,.046)}
 if(style==='ornament'){ell(head,hair,0,.19,-.035,.09,.085,.075);box(0,.19,0,.24,.02,.02,trim,head);for(const side of [-1,1])ell(head,trim,side*.14,-.07,0,.014,.055,.014)}
 const c=document.createElement('canvas');c.width=384;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='rgba(15,22,31,.85)';ctx.fillRect(0,8,384,80);ctx.strokeStyle='#b89b65';ctx.strokeRect(2,10,380,76);ctx.fillStyle='#f3dfb8';ctx.font='36px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,192,48);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const label=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));label.position.set(0,2.08,0);label.scale.set(1.35,.34,1);label.visible=false;root.add(label);
 characters.set(name,{root,body,head,label,eyes,arms,mouth,phase:characters.size*1.7});
 }
 person('Đoàn Dự',-1.3,.13,2.4,0x627e92,0xd6c8a8,1,.93,'bun');
 person('Kiều Phong',-1.5,.5,-5.8,0x53463c,0xa48a61,1.08,1.13,'beard');
 person('Khang Mẫn',.35,.5,-5.65,0x78404c,0xc7a56c,.96,.88,'ornament');
 person('Toàn Quán Thanh',2.0,.5,-6.0,0x354f47,0xa69c76,1,1,'long');
 let activeSpeaker='',speakerFocus=false,speaking=false;
 function setSpeaking(value){speaking=Boolean(value)}
 function setSpeaker(name){activeSpeaker=characters.has(name)?name:'';for(const [key,c] of characters)c.label.visible=key===activeSpeaker;resetLook()}
 function setSpeakerFocus(value){speakerFocus=Boolean(value);resetLook()}
 function animateCharacters(now){for(const [key,c] of characters){const active=key===activeSpeaker,t=now*.001+c.phase;c.body.rotation.z=Math.sin(t*1.1)*.009;c.body.scale.y=1+Math.sin(t*1.6)*.004;c.head.rotation.x=active?Math.sin(t*3)*.045:Math.sin(t)*.012;c.head.rotation.y=active?Math.sin(t*1.4)*.06:0;const blink=(t%4.8)<.13;for(const eye of c.eyes)eye.scale.y=blink?.12:1;c.mouth.scale.y=.008*(active&&speaking?1.2+Math.abs(Math.sin(t*14))*1.1:1);for(const {arm,side} of c.arms){arm.rotation.z=side*(.17+(active&&speaking?.035*Math.sin(t*2.8):0));arm.rotation.x=active&&speaking?.035*Math.sin(t*2):0}}}
 const props=new T.Group();scene.add(props);const letter=box(-6.5,1.06,-2,.55,.035,.36,0xe4d2a3,props);letter.name='clue_mat_thu';
 const envelope=box(-6.1,1.065,-2.3,.4,.04,.28,0xbca67e,props);envelope.name='clue_an_ky';
 const cup=new T.Mesh(new T.CylinderGeometry(.13,.09,.16,8),mat(0xc6c2aa));cup.position.set(.6,1.12,-7);cup.rotation.z=1.1;cup.name='clue_chen_ruou';props.add(cup);
 // Scene-local markers for investigation; alternate keyboard controls are in game.js.
 const clueViews={clue_mat_thu:'desk',clue_an_ky:'desk',clue_chen_ruou:'hall'};
 const clueMarkers=new Map(),raycaster=new T.Raycaster(),pointer=new T.Vector2();let clueHandler=null,foundClues=new Set(),clueDown=null;
 const clueCanvas=document.createElement('canvas');clueCanvas.width=clueCanvas.height=128;const cl=clueCanvas.getContext('2d');const grad=cl.createRadialGradient(64,64,4,64,64,60);grad.addColorStop(0,'rgba(255,222,147,.5)');grad.addColorStop(1,'rgba(255,222,147,0)');cl.fillStyle=grad;cl.fillRect(0,0,128,128);cl.strokeStyle='#f6d38b';cl.lineWidth=5;cl.beginPath();cl.arc(64,64,31,0,Math.PI*2);cl.stroke();cl.fillStyle='#fff0c0';cl.beginPath();cl.arc(64,64,8,0,Math.PI*2);cl.fill();const clueTex=new T.CanvasTexture(clueCanvas);clueTex.colorSpace=T.SRGBColorSpace;
 for(const obj of props.children){if(!clueViews[obj.name])continue;const marker=new T.Sprite(new T.SpriteMaterial({map:clueTex,transparent:true,depthWrite:false,depthTest:false}));marker.position.copy(obj.position);marker.position.y+=.18;marker.scale.set(.32,.32,1);marker.visible=false;marker.name=obj.name;scene.add(marker);clueMarkers.set(obj.name,marker)}
 function syncClues(){for(const [id,m] of clueMarkers){m.visible=Boolean(clueHandler)&&!observe&&clueViews[id]===currentView;m.material.opacity=foundClues.has(id)?.4:1}}
 function setInvestigation(handler,found=[]){clueHandler=typeof handler==='function'?handler:null;foundClues=new Set(found);syncClues();if(clueHandler&&activeSpeaker)resetLook()}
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
 function resetLook(){yaw=0;pitch=0;desiredP.set(...VIEWS[currentView].p);desiredT.set(...VIEWS[currentView].t);const c=characters.get(activeSpeaker);if(!speakerFocus||observe||clueHandler||!c)return;const view=activeSpeaker==='Đoàn Dự'?'courtyard':'hall';if(currentView!==view)return;const q=c.root.position;desiredP.set(q.x+.65,q.y+1.95,q.z+2.8);desiredT.set(q.x,q.y+1.25,q.z)}
 function setObserve(enabled){observe=Boolean(enabled);drag=null;resetLook();canvas.style.cursor=observe?'grab':'';canvas.style.touchAction=observe?'none':'';syncClues()}
 canvas.addEventListener('pointerdown',e=>{if(clueHandler&&!observe&&e.button===0)clueDown={x:e.clientX,y:e.clientY};if(!observe||e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'});
 canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;yaw=T.MathUtils.clamp(yaw-(e.clientX-drag.x)*.003,-.65,.65);pitch=T.MathUtils.clamp(pitch+(e.clientY-drag.y)*.003,-.28,.28);drag.x=e.clientX;drag.y=e.clientY;const direction=new T.Vector3(...VIEWS[currentView].t).sub(desiredP);const q=new T.Spherical().setFromVector3(direction);q.theta+=yaw;q.phi=T.MathUtils.clamp(q.phi+pitch,.12,Math.PI-.12);desiredT.copy(desiredP).add(new T.Vector3().setFromSpherical(q))});
 function endDrag(){drag=null;canvas.style.cursor=observe?'grab':''}
 canvas.addEventListener('pointerup',e=>{const start=clueDown;clueDown=null;if(!start||!clueHandler||observe||e.button!==0||Math.hypot(e.clientX-start.x,e.clientY-start.y)>6)return;const b=canvas.getBoundingClientRect();pointer.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);raycaster.setFromCamera(pointer,camera);const candidates=[...clueMarkers.values()].filter(m=>m.visible);const hit=raycaster.intersectObjects(candidates,false)[0];if(hit)clueHandler(hit.object.name)});
 canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',()=>{clueDown=null;endDrag()});canvas.addEventListener('lostpointercapture',endDrag);
 function goTo(id){if(!VIEWS[id])return false;currentView=id;desiredP.set(...VIEWS[id].p);resetLook();syncClues();return true}
 function setQuality(high){renderer.shadowMap.enabled=high;renderer.shadowMap.needsUpdate=true;renderer.setPixelRatio(high?Math.min(devicePixelRatio,1.75):1);geo.setDrawRange(0,high?1400:350);renderer.setSize(innerWidth,innerHeight)}
 addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
 let last=performance.now(),elapsed=0,frames=0;function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;if(document.hidden)return;const dt=Math.min(raw,.05),a=1-Math.exp(-3*dt);camera.position.lerp(desiredP,a);target.lerp(desiredT,a);camera.lookAt(target);for(let i=0;i<geo.drawRange.count;i++){arr[i*3]+=.12*dt;arr[i*3+1]-=(.45+(i%7)*.07)*dt;if(arr[i*3+1]<0)arr[i*3+1]=12;if(arr[i*3]>15)arr[i*3]=-15}geo.attributes.position.needsUpdate=true;for(let i=0;i<lanternLights.length;i++)lanternLights[i].intensity=18+Math.sin(now*.003+i*2)*.9+Math.sin(now*.011+i)*.35;animateCharacters(now);if(renderer.shadowMap.enabled&&frames%4===0)renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);elapsed+=raw;frames++;if(elapsed>=1){const el=document.querySelector('#status');if(el)el.textContent=Math.round(frames/elapsed)+' FPS';elapsed=0;frames=0}}requestAnimationFrame(frame);
 return {scene,camera,renderer,props,goTo,setQuality,setObserve,setSpeaker,setSpeakerFocus,setSpeaking,setInvestigation};
}