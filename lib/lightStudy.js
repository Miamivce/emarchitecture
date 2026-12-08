// Light study: window and louvre shadows drifting across the concrete wall (one sun sweep ~2 min).
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
uniform vec2 res;uniform float t;uniform sampler2D tex;uniform vec2 ts;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float box(float v,float a,float b,float w){return smoothstep(a-w,a+w,v)*(1.-smoothstep(b-w,b+w,v));}
void main(){
 vec2 uv=gl_FragCoord.xy/res;
 float ra=res.x/res.y,ta=ts.x/ts.y;vec2 tu=uv;
 if(ra>ta)tu.y=(uv.y-.5)*ta/ra+.5;else tu.x=(uv.x-.5)*ra/ta+.5;
 vec3 bg=vec3(.980,.976,.969);
 vec3 base=mix(bg,texture2D(tex,vec2(tu.x,1.-tu.y)).rgb,.2);
 vec2 p=(gl_FragCoord.xy-.5*res)/res.y;
 float sh=.55+.22*sin(t*.05);
 float ox=-.05+.28*sin(t*.031);
 float sy=1.+.12*sin(t*.043);
 vec2 q=vec2(p.x+p.y*sh-ox,p.y*sy+.02);
 float top=.42;
 float pen=.003+.03*clamp(top-q.y,0.,1.);
 float r=box(q.x,-.62,.5,pen)*box(q.y,-.44,top,pen);
 float c=.224;
 float d=abs(mod(q.x+.62+c*.5,c)-c*.5);
 float fin=smoothstep(.009-pen,.009+pen,d);
 float tr=smoothstep(.007-pen,.007+pen,abs(q.y-.12));
 float sd=abs(mod(q.y,.05)-.025);
 float sl=mix(1.,smoothstep(.009-pen,.009+pen,sd),step(.12,q.y));
 float lit=r*fin*tr*sl;
 float glow=box(q.x,-.62,.5,.25)*box(q.y,-.44,top,.25);
 vec2 cp=p*2.2+vec2(t*.018,t*.006);
 float cl=.78+.22*smoothstep(.25,.75,n(cp)*.6+n(cp*2.1)*.4);
 vec3 amb=base*vec3(.93,.933,.948);
 vec3 sun=min(base*vec3(1.025,1.005,.965),vec3(1.));
 vec3 col=mix(amb,sun,lit*cl);
 col+=vec3(.022,.016,.006)*glow*cl;
 float v=length(uv-.5);col*=1.-.06*v*v;
 col+=(h(gl_FragCoord.xy)-.5)/255.;
 // fade into the page at the bottom with alpha (cheaper than a CSS mask on a live canvas)
 float a=smoothstep(0.,.2,uv.y);
 gl_FragColor=vec4(col*a,a);
}`;

export function createLightStudy(canvas,{reduce=false,image='/images/concrete-1600.webp'}={}){
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
  if(!gl)return null;
  const mk=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;};
  const pr=gl.createProgram();
  gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(pr);gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U={};['res','t','tex','ts'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
  let ready=false,running=false,raf=0,w=0,h=0,scrollUntil=0;const t0=performance.now();
  // the light moves over minutes, so freezing it while the page scrolls is invisible and keeps scrolling smooth
  const onScroll=()=>{scrollUntil=performance.now()+200;};
  addEventListener('scroll',onScroll,{passive:true});
  function resize(){
    // phones fire resize when the address bar slides; only rebuild for real size changes
    if(Math.abs(innerWidth-w)<1&&Math.abs(innerHeight-h)<160&&canvas.width)return;
    w=innerWidth;h=innerHeight;
    const dpr=Math.min(devicePixelRatio||1,1);   // soft light: 1x is plenty
    canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);
    gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(U.res,canvas.width,canvas.height);
    if(ready&&!raf)raf=requestAnimationFrame(frame);
  }
  let timer=0;
  function frame(now){
    raf=0;if(!ready)return;
    gl.uniform1f(U.t,reduce?20:(now-t0)/1000+20);
    gl.drawArrays(gl.TRIANGLES,0,3);
    schedule();
  }
  // 20 fps is smooth for light this slow; while the page scrolls nothing runs at all
  function schedule(){
    if(!running||reduce||timer||raf)return;
    timer=setTimeout(()=>{timer=0;if(!running)return;
      if(performance.now()<scrollUntil)schedule();else raf=requestAnimationFrame(frame);},50);
  }
  const img=new Image();
  img.onload=()=>{
    const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(U.tex,0);gl.uniform2f(U.ts,img.width,img.height);
    ready=true;resize();if(!raf)raf=requestAnimationFrame(frame);
  };
  img.src=image;
  resize();
  return {
    start(){running=true;if(ready&&!raf&&!timer)raf=requestAnimationFrame(frame);},
    stop(){running=false;if(raf){cancelAnimationFrame(raf);raf=0;}if(timer){clearTimeout(timer);timer=0;}},
    resize,
    destroy(){this.stop();removeEventListener('scroll',onScroll);},
  };
}
