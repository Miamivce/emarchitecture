// Vijverhuis: the studio's pond house, rebuilt from its ArchiCAD model (geometry, UVs and materials
// extracted from the BIMx export) and rendered with sun, sky light, AO, a reflective pond and film finish.
import * as T from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export async function createVijverhuis(cv,{reduce=false,lite=false,assets='/vijverhuis/'}={}){
  const buf=await (await fetch(assets+'model.bin')).arrayBuffer();
  const hl=new DataView(buf).getUint32(0,true);
  const hdr=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl)));const base=4+hl;
  const R=new T.WebGLRenderer({canvas:cv,antialias:true});
  R.setPixelRatio(Math.min(devicePixelRatio||1,lite?1.25:1.75));
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
  R.shadowMap.enabled=true;R.localClippingEnabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene();
  // haze and sky in scene-linear HDR, solved so that after the ACES curve they land exactly on the page's off-white
  const HZ=new T.Color().setRGB(2.3087,2.0011,1.5342,T.LinearSRGBColorSpace),SKY=new T.Color().setRGB(1.2052,1.3251,1.4619,T.LinearSRGBColorSpace);
  const SUNDIR=new T.Vector3();
  scene.fog=new T.Fog(HZ,75,230);   // reused as a radial fade around the house (see chunks below)
  // Fade everything by its distance from the house, in plan, into the page colour.
  // The fade is stretched along the house so the long facade keeps its lawn.
  T.ShaderChunk.fog_pars_vertex='#ifdef USE_FOG\n varying vec3 vWP;\n#endif';
  T.ShaderChunk.fog_vertex='#ifdef USE_FOG\n vWP=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif';
  T.ShaderChunk.fog_pars_fragment=`#ifdef USE_FOG
 uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying vec3 vWP;
 float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
 float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}
#endif`;
  T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 #ifdef GRASSVAR
  { float n=fbm(vWP.xy*.045), m=fbm(vWP.xy*.31+7.);           // patches of drier and lusher grass, no visible tiling
    gl_FragColor.rgb*=mix(.78,1.14,n)*mix(.92,1.06,m); gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(1.12,1.05,.82),smoothstep(.45,.75,n)*.55); }
 #endif
 #ifdef LEAFVAR
  { float n=vn(vWP.xy*.9+vWP.z*.7), c=vn(vWP.xz*.35+3.);       // every leaf cluster slightly different in tone
    gl_FragColor.rgb*=mix(.72,1.18,n); gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(1.1,1.04,.8),c*.5); }
 #endif
` + '#ifdef USE_FOG\n float fd=length(vWP-cameraPosition); gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,pow(smoothstep(fogNear,fogFar,fd),.8)*.97);\n#endif\n#endif';
  // sky dome: page colour at the horizon, soft blue-grey above
  const skyMat=new T.ShaderMaterial({side:T.DoubleSide,depthWrite:false,fog:false,uniforms:{a:{value:HZ},b:{value:SKY},sd:{value:SUNDIR},sg:{value:1}},
    vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 a,b,sd;uniform float sg;varying vec3 p;void main(){float h=clamp(p.z,0.,1.);vec3 c=mix(a,b,smoothstep(0.,.6,h));float g=max(dot(normalize(p),sd),0.);c+=vec3(1.,.82,.6)*(pow(g,8.)*.35+pow(g,90.)*1.2)*sg;gl_FragColor=vec4(c,1.);}'});
  
  // image-based light from the same sky, so timber, steel and glass pick up real reflections
  const envScene=new T.Scene();const es=new T.Mesh(new T.SphereGeometry(10,48,24),skyMat.clone());es.material.uniforms.b.value=new T.Color().setRGB(.55,.68,.85,T.LinearSRGBColorSpace);es.material.uniforms.sd.value=SUNDIR;es.material.uniforms.sg.value=4;envScene.add(es);
  const gnd=new T.Mesh(new T.CircleGeometry(9.9,64),new T.MeshBasicMaterial({color:new T.Color().setRGB(.07,.08,.05,T.LinearSRGBColorSpace),side:T.DoubleSide}));gnd.position.z=-0.15;envScene.add(gnd);
  { const tl=new T.Mesh(new T.CylinderGeometry(9.8,9.8,1.1,96,1,true),new T.MeshBasicMaterial({color:new T.Color().setRGB(.05,.07,.04,T.LinearSRGBColorSpace),side:T.DoubleSide}));tl.rotation.x=Math.PI/2;tl.position.z=.4;envScene.add(tl); }   // distant tree line
  const sunDisc=new T.Mesh(new T.SphereGeometry(.35,16,8),new T.MeshBasicMaterial({color:new T.Color().setRGB(60,50,38,T.LinearSRGBColorSpace)}));envScene.add(sunDisc);
  const sky=new T.Mesh(new T.SphereGeometry(400,32,16),skyMat);scene.add(sky);
  const pm=new T.PMREMGenerator(R);let envRT=null;
  function buildEnv(){sunDisc.position.copy(SUNDIR).multiplyScalar(9);if(envRT)envRT.dispose();envRT=pm.fromScene(envScene,0.015);scene.environment=envRT.texture;}
  scene.add(new T.HemisphereLight(0xdfe8f2,0x5d5a44,0.18));
  const sun=new T.DirectionalLight(0xffdcb4,5.2);
  sun.castShadow=true;sun.shadow.mapSize.set(lite?2048:4096,lite?2048:4096);sun.shadow.bias=-0.00015;sun.shadow.normalBias=0.02;sun.shadow.radius=1.6;sun.shadow.blurSamples=16;
  Object.assign(sun.shadow.camera,{left:-20,right:20,top:16,bottom:-16,near:1,far:140});
  scene.add(sun,sun.target);
  const HC=new T.Vector3(10.6,4.0,1.4);                    // house centre, metres
  sun.target.position.copy(HC);
  // model
  const model=new T.Group();model.scale.setScalar(hdr.scale);model.position.fromArray(hdr.center);scene.add(model);
  const TL=new T.TextureLoader();const aniso=R.capabilities.getMaxAnisotropy();const texCache={};
  const tex=id=>texCache[id]||(texCache[id]=TL.load(assets+'tex/'+id+'.webp',t=>{if(running)kick();},undefined,()=>{}));
  for(const id of new Set(hdr.mats.map(m=>m.tex).filter(Boolean))){const t=tex(id);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.flipY=false;t.anisotropy=aniso;}
  const gb=[];   // meshes that take part in the ambient occlusion pass
  const FRONT=[new T.Plane(new T.Vector3(0,1,0),14.3)];   // the model's straight front bank is replaced by the organic pond below
  // per material: roughness, metal, and relief taken from the texture itself
  const look={58:{rough:.15,trans:.55},59:{rough:.95,bump:3},60:{rough:.72,bump:1.6},61:{rough:.7,bump:1.2},62:{rough:.88,bump:1.5},63:{leaf:1},64:{rough:.6},65:{rough:.92,bump:4.5},66:{rough:.75,bump:1.4},67:{rough:.9,bump:1.8},68:{water:1},69:{rough:.35},70:{rough:1,bump:2},71:{rough:.95,bump:3},72:{rough:.32,metal:.9,bump:.4},73:{rough:.72,bump:1.6},74:{rough:.78,bump:1.8},75:{rough:.9},76:{rough:.85,bump:1}};
  for(const m of hdr.mats){if(m.tr&&!m.tex&&m.col[3]===0)continue;   // fully transparent in the source model
    const g=new T.BufferGeometry();
    let P16=new Int16Array(buf,base+m.pos[0],m.pos[1]*3);
    let keep=null;
    if(m.tex===63||m.tex===74){       // trees between the camera and the pond facade would hide the house: drop them
      keep=[];const yc=-hdr.center[1]/hdr.scale;
      for(let t=0;t<P16.length/9;t++){const y=(P16[t*9+1]+P16[t*9+4]+P16[t*9+7])/3;if(y>yc)keep.push(t);}
      const n=new Int16Array(keep.length*9);keep.forEach((t,i)=>n.set(P16.subarray(t*9,t*9+9),i*9));P16=n;
    }
    g.setAttribute('position',new T.BufferAttribute(P16,3));
    const h=new Uint16Array(buf,base+m.uv[0],m.uv[1]*2),f=new Float32Array(h.length);
    for(let i=0;i<h.length;i++){const x=h[i],e=(x>>10)&31,fr=x&1023,sg=x>>15?-1:1;f[i]=sg*(e===0?fr/1024*2**-14:e===31?0:(1+fr/1024)*2**(e-15));}
    let F=f;if(keep){F=new Float32Array(keep.length*6);keep.forEach((t,i)=>F.set(f.subarray(t*6,t*6+6),i*6));}
    g.setAttribute('uv',new T.BufferAttribute(F,2));
    g.computeVertexNormals();
    const L=look[m.tex]||{};if(!m.tex&&m.col[0]+m.col[1]+m.col[2]<.2){m.col=[.3,.29,.28,1];}   /* roof edge and frames: soft charcoal */ if(m.tex===77)L.tint=0xe6e4d6;const c=new T.Color().setRGB(m.col[0],m.col[1],m.col[2],T.SRGBColorSpace);
    let mat;
    if(m.tr&&!m.tex||L.trans){            // glazing
      mat=(m.tex&&m.tex!==58)?new T.MeshPhysicalMaterial({map:tex(m.tex),roughness:L.rough,transparent:true,opacity:L.trans,envMapIntensity:1.2,side:T.DoubleSide,depthWrite:false})
        :new T.MeshPhysicalMaterial({color:0x1a2226,metalness:0,roughness:.03,transparent:true,opacity:.5,envMapIntensity:1.5,side:T.DoubleSide,depthWrite:false});
    }else if(L.leaf){
      mat=new T.MeshStandardMaterial({map:tex(m.tex),alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide,roughness:.75,envMapIntensity:.55});mat.defines={LEAFVAR:1};
    }else if(L.water){
      continue;                      // replaced by the reflective pond below
    }else{
      mat=new T.MeshStandardMaterial({color:m.tex?(L.tint??0xffffff):c,map:m.tex?tex(m.tex):null,bumpMap:L.bump?tex(m.tex):null,bumpScale:L.bump??1,roughness:L.rough??.85,metalness:L.metal??0,side:T.DoubleSide,envMapIntensity:.55});
      if(m.tex===77)mat.defines={GRASSVAR:1};
    }
    mat.clippingPlanes=FRONT;const me=new T.Mesh(g,mat);me.castShadow=!mat.transparent||L.leaf;if(!mat.transparent)gb.push(me);me.receiveShadow=true;if(mat.transparent)me.renderOrder=2;model.add(me);
  }
  // endless meadow under the plot, fading into the haze, so the plot never floats
  const gt=TL.load(assets+'tex/77.webp',()=>{if(running)kick();});gt.colorSpace=T.SRGBColorSpace;gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.anisotropy=aniso;
  // plot plus a softly rounded pond that runs on past the plot on both sides
  const POND=[[-8.38, 28.48], [32.58, 28.48], [32.58, 5.2], [34.1, 5.16], [36.17, 4.95], [41.57, 4.01], [43.2, 3.61], [43.83, 3.34], [44.28, 3.03], [44.57, 2.67], [45.13, 1.11], [45.45, 0.74], [45.92, 0.38], [47.75, -0.83], [48.26, -1.33], [48.62, -1.91], [48.78, -2.6], [48.54, -5.0], [48.25, -6.53], [47.91, -7.35], [46.72, -9.55], [45.96, -10.38], [45.41, -10.73], [44.73, -11.04], [41.64, -11.98], [41.07, -12.23], [40.65, -12.51], [39.68, -13.86], [39.28, -14.17], [38.71, -14.43], [37.09, -14.8], [33.0, -15.24], [28.74, -15.81], [26.1, -16.01], [7.33, -16.3], [-1.43, -16.79], [-3.12, -16.8], [-5.94, -16.59], [-8.07, -16.14], [-10.64, -15.41], [-13.92, -14.62], [-15.21, -14.15], [-17.49, -12.73], [-20.29, -11.78], [-20.96, -11.5], [-21.49, -11.18], [-21.81, -10.8], [-21.92, -10.38], [-21.85, -9.91], [-21.2, -8.36], [-21.08, -7.79], [-21.09, -7.16], [-21.72, -3.57], [-22.12, -2.12], [-22.19, -1.54], [-21.85, 0.81], [-21.99, 2.14], [-21.94, 2.56], [-21.72, 2.95], [-21.3, 3.28], [-20.66, 3.56], [-19.82, 3.78], [-14.74, 4.44], [-10.71, 5.44], [-8.38, 5.73]].map(([x,y])=>new T.Vector2(x,y));
  const sh=new T.Shape([new T.Vector2(-400,-400),new T.Vector2(400,-400),new T.Vector2(400,400),new T.Vector2(-400,400)]);
  sh.holes.push(new T.Path(POND));
  const sg=new T.ShapeGeometry(sh);{const p=sg.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[2*i]=p.getX(i)/5;uv[2*i+1]=p.getY(i)/5;}sg.setAttribute('uv',new T.BufferAttribute(uv,2));}
  const ground=new T.Mesh(sg,new T.MeshStandardMaterial({map:gt,bumpMap:gt,bumpScale:2.2,color:0xe6e4d6,roughness:1,envMapIntensity:.45}));ground.material.defines={GRASSVAR:1};gb.push(ground);
  ground.position.z=-0.545;ground.receiveShadow=true;scene.add(ground);
  // water: a real planar reflection of the house, a dark green-grey body and a slow ripple
  const WZ=-0.62,rt=new T.WebGLRenderTarget(2,2,{type:T.HalfFloatType});
  const water=new T.Mesh(new T.ShapeGeometry(new T.Shape(POND)),new T.ShaderMaterial({
    uniforms:{tR:{value:rt.texture},res:{value:new T.Vector2(1,1)},time:{value:0},fogColor:{value:scene.fog.color},fogNear:{value:48},fogFar:{value:175},sd:{value:SUNDIR}},
    vertexShader:'varying vec3 vWP;void main(){vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:`uniform sampler2D tR;uniform vec2 res;uniform float time;uniform vec3 fogColor,sd;uniform float fogNear,fogFar;varying vec3 vWP;
      void main(){
        // small wind ripples: a few drifting wave trains, giving a normal for every pixel
        vec2 p=vWP.xy;float t=time;
        vec2 g=vec2(0);
        g+=vec2(.8,.6)*cos(dot(p,vec2(.8,.6))*2.1+t*1.1)*.5;
        g+=vec2(-.5,.86)*cos(dot(p,vec2(-.5,.86))*3.3-t*1.4)*.3;
        g+=vec2(.96,-.28)*cos(dot(p,vec2(.96,-.28))*5.7+t*1.9)*.16;
        g+=vec2(.2,.98)*cos(dot(p,vec2(.2,.98))*9.1-t*2.6)*.09;
        vec3 N=normalize(vec3(-g*.035,1.));N=vec3(N.x,N.y,N.z);
        vec3 V=normalize(cameraPosition-vWP);
        float fr=.02+.98*pow(1.-clamp(dot(V,vec3(N.xy,N.z)),0.,1.),5.);
        vec2 uv=gl_FragCoord.xy/res+N.xy*vec2(.9,.5)*.07*(1./(1.+.03*length(vWP-cameraPosition)));
        vec3 refl=texture2D(tR,uv).rgb;
        vec3 deep=vec3(.018,.03,.026);                               // peaty pond water
        vec3 c=mix(deep,refl*.62,clamp(fr*.95+.05,0.,.7));
        vec3 R=reflect(-V,N);float sp=pow(max(dot(R,sd),0.),600.)*40.+pow(max(dot(R,sd),0.),60.)*.6;
        c+=vec3(1.,.86,.66)*sp;
        gl_FragColor=vec4(c,1.);
        float fd=length(vWP-cameraPosition);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,pow(smoothstep(fogNear,fogFar,fd),.8)*.97);
      }`}));
  water.position.z=WZ;scene.add(water);
  const rcam=new T.PerspectiveCamera();rcam.matrixAutoUpdate=false;rcam.matrixWorldAutoUpdate=false;
  const MIR=new T.Matrix4().set(1,0,0,0, 0,1,0,0, 0,0,-1,2*WZ, 0,0,0,1);
  const ABOVE=[new T.Plane(new T.Vector3(0,0,1),-WZ)];
  function reflect(){
    rcam.projectionMatrix.copy(cam.projectionMatrix);rcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    rcam.matrixWorld.multiplyMatrices(MIR,cam.matrixWorld);rcam.matrixWorldInverse.copy(rcam.matrixWorld).invert();
    water.visible=false;R.clippingPlanes=ABOVE;R.shadowMap.autoUpdate=false;
    R.setRenderTarget(rt);R.render(scene,rcam);R.setRenderTarget(null);
    R.clippingPlanes=[];R.shadowMap.autoUpdate=true;water.visible=true;
  }
  const cam=new T.PerspectiveCamera(26,1,.5,900);cam.up.set(0,0,1);
  // post: MSAA scene -> ground-truth AO -> gentle highlight bloom -> ACES + sRGB -> film grain
  const comp=new EffectComposer(R,new T.WebGLRenderTarget(2,2,{type:T.HalfFloatType,samples:4}));
  comp.addPass(new RenderPass(scene,cam));
  const ao=new GTAOPass(scene,cam,2,2);ao.blendIntensity=1;
  ao.updateGtaoMaterial({radius:1.1,distanceExponent:1.6,thickness:1.2,scale:1.1,samples:16});
  ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16});
  ao.setSceneClipBox(new T.Box3(new T.Vector3(-30,-25,-3),new T.Vector3(50,30,15)));
  // AO g-buffer that respects leaf cut-outs, the clipped bank and glass: swap in matching normal materials per mesh
  ao.renderOverride=function(renderer,_om,target,clearColor,clearAlpha){
    const swapped=[],hidden=[];
    scene.traverse(o=>{if(!o.isMesh&&!o.isLine&&!o.isPoints)return;
      if(gb.includes(o)){if(!o.userData.nm){const m=o.material;o.userData.nm=new T.MeshNormalMaterial({side:T.DoubleSide,alphaTest:m.alphaTest||0,map:m.alphaTest?m.map:null,clippingPlanes:m.clippingPlanes||null});if(m.alphaTest){o.userData.nm.alphaMap=null;}}
        swapped.push([o,o.material]);o.material=o.userData.nm;}
      else if(o.visible){hidden.push(o);o.visible=false;}});
    const oc=renderer.getClearColor(new T.Color()),oa=renderer.getClearAlpha();
    renderer.setRenderTarget(target);renderer.setClearColor(clearColor,clearAlpha);renderer.clear();renderer.render(scene,this.camera);
    renderer.setClearColor(oc,oa);
    swapped.forEach(([o,m])=>o.material=m);hidden.forEach(o=>o.visible=true);
  };
  ao.overrideVisibility=()=>{};ao.restoreVisibility=()=>{};
  if(!lite)comp.addPass(ao);
  if(!lite)comp.addPass(new UnrealBloomPass(new T.Vector2(2,2),.18,.5,3.2));
  comp.addPass(new OutputPass());
  const grain=new ShaderPass({uniforms:{tDiffuse:{value:null},t:{value:0}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D tDiffuse;uniform float t;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec4 c=texture2D(tDiffuse,vUv);float n=h(vUv*vec2(1733.,977.)+fract(t)*91.)-.5;float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb+=n*.022*(1.-l*.6);gl_FragColor=c;}'});
  comp.addPass(grain);
  function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);comp.setPixelRatio(R.getPixelRatio());comp.setSize(w,h);{const pr=R.getPixelRatio();rt.setSize(Math.round(w*pr*.6),Math.round(h*pr*.6));water.material.uniforms.res.value.set(w*pr,h*pr);}cam.aspect=w/h;cam.fov=w<h?44:26;cam.updateProjectionMatrix();}
  resize();
  const AZ=-1.57;   // the pond side                // main view direction (radians, from house centre to camera)
  const TQ=null;
  let running=false,start=0,raf=0;
  function frame(now){
    raf=0;if(!running)return;
    const s=TQ!==null?TQ:(now-start)/1000;
    const portrait=innerWidth<innerHeight;
    // a slow, level walk along the facade: about 24 degrees of arc every 70 s, never above eye height
    const az=AZ+(reduce?0:.2*Math.sin(s*2*Math.PI/80));
    const d=portrait?64:54, eye=portrait?8:7;
    cam.position.set(HC.x+Math.cos(az)*d,HC.y+Math.sin(az)*d,eye+(reduce?0:.5*Math.sin(s*2*Math.PI/41)));
    cam.lookAt(HC.x,HC.y,portrait?7:4.6);
    // low afternoon sun from the camera's left, so the overhang throws a long shadow across the glass
    const sa=AZ-1.05;sun.position.set(HC.x+Math.cos(sa)*45,HC.y+Math.sin(sa)*45,15);
    {const nd=sun.position.clone().sub(HC).normalize();if(nd.distanceTo(SUNDIR)>1e-4){SUNDIR.copy(nd);buildEnv();}}
    const k=reduce?1:Math.min(1,s/4);const e=1-Math.pow(1-k,3);scene.fog.near=75*e;scene.fog.far=8+222*e;   // the house steps out of the haze
    cam.updateMatrixWorld();water.material.uniforms.time.value=s;water.material.uniforms.fogNear.value=scene.fog.near;water.material.uniforms.fogFar.value=scene.fog.far;
    grain.uniforms.t.value=s;reflect();comp.render();
    if(!reduce||k<1)raf=requestAnimationFrame(frame);
  }
  const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
  let started=false;
  return {
    // the haze intro plays once, the first time the scene is shown
    start(){if(running)return;running=true;if(!started){started=true;start=performance.now();}kick();},
    stop(){running=false;if(raf){cancelAnimationFrame(raf);raf=0;}},
    resize(){resize();if(running)kick();}
  };
}

