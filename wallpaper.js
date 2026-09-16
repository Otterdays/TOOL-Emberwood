'use strict';
const fire=document.querySelector('#fire'), air=document.querySelector('#air'), ctx=air.getContext('2d');
const gl=fire.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false});
const settings=Object.assign({
  speed:1,embers:70,mist:45,characters:65,wind:55,shootingStars:true,audioEnabled:true,volume:22
},window.emberwoodDefaults||{});
const limits=Object.assign({
  speed:[.25,2],embers:[0,110],mist:[0,100],characters:[0,100],wind:[0,100],volume:[0,100]
},window.emberwoodLimits||{});
let hostPaused=false;
const ambience=document.querySelector('#campfire');
const preview=new URLSearchParams(location.search).has('preview');
const controls=document.querySelector('#preview-controls');
controls.hidden=!preview;
document.querySelector('#sound-volume').value=settings.volume;
let soundBlocked=false;
function updateSound(){
  ambience.volume=settings.volume/100;
  if(hostPaused||document.hidden||!settings.audioEnabled||settings.volume===0){ambience.pause();}
  else {ambience.play().then(()=>{soundBlocked=false;updateSoundLabel();}).catch(()=>{soundBlocked=true;updateSoundLabel();});}
  updateSoundLabel();
}
function updateSoundLabel(){document.querySelector('#sound-toggle').textContent=soundBlocked?'Enable campfire sound':settings.audioEnabled?'Mute campfire':'Enable campfire sound';document.querySelector('#sound-status').textContent=soundBlocked?'Click to enable browser audio.':'';}
window.livelyPropertyListener=(name,value)=>{
  if(name==='audioEnabled'||name==='shootingStars')settings[name]=value===true||value==='true';
  else if(limits[name]&&Number.isFinite(Number(value)))settings[name]=Math.max(limits[name][0],Math.min(limits[name][1],Number(value)));
  if(name==='audioEnabled'||name==='volume')updateSound();
};
window.livelyWallpaperPlaybackChanged=data=>{try{const obj=typeof data==='string'?JSON.parse(data):data;hostPaused=!!obj.IsPaused;updateSound();}catch(error){console.warn('Invalid playback event',error);}};
addEventListener('visibilitychange',updateSound);
addEventListener('pagehide',()=>ambience.pause());
document.querySelector('#sound-toggle').onclick=()=>{settings.audioEnabled=soundBlocked?true:!settings.audioEnabled;updateSound();};
document.querySelector('#sound-volume').oninput=e=>{settings.volume=Number(e.target.value);updateSound();};
document.querySelector('#star-preview').onclick=()=>startStar();
// A desktop click can unlock audio if the host enforces browser autoplay policy.
addEventListener('pointerdown',()=>{if(!preview&&soundBlocked&&settings.audioEnabled)updateSound();});
const vertex=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const fragment=`precision mediump float;
uniform vec2 res;uniform vec2 scene;uniform vec2 offset;uniform float time;uniform float wind;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .55*noise(p)+.27*noise(p*2.03)+.13*noise(p*4.09)+.05*noise(p*8.1);}
void main(){
vec2 uv=(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)-offset)/scene;
float y=(.797-uv.y)/.215;float x=(uv.x-.51)/.057;
float t=time*1.5;
float warp=fbm(vec2(x*2.,y*3.-t*2.));
x+=sin(y*8.-t*2.)*.15*y+(warp-.5)*.95*y-wind*y*.48;
float n=fbm(vec2(x*3.2,y*5.-t*3.));
float envelope=1.-abs(x)/(max(.05,1.-y*.75));
float density=envelope-y*.75+(n-.5)*1.35;
float mask=smoothstep(-.018,.045,y)*(1.-smoothstep(.9,1.2,y));
float a=smoothstep(.04,.28,density)*mask;
float hot=clamp(density*.85+(1.-y)*.22,0.,1.);
vec3 col=mix(vec3(1.,.12,.005),vec3(1.,.62,.04),smoothstep(.15,.62,hot));
col=mix(col,vec3(1.,.97,.62),smoothstep(.65,1.,hot));
gl_FragColor=vec4(col,a*.95);
}`;
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
let program;
if(gl){program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const p=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);}
const uniforms=gl?Object.fromEntries(['res','scene','offset','time','wind'].map(n=>[n,gl.getUniformLocation(program,n)])):{};
const living=document.querySelector('#living'), sceneImage=document.querySelector('#scene');
if(window.emberwoodArtwork)sceneImage.src=window.emberwoodArtwork;
const sg=living.getContext('webgl',{alpha:true,antialias:false});
let sceneProgram,sceneReady=false,sceneUniforms={};
const sceneFragment=`precision highp float;
uniform sampler2D artwork;uniform vec2 res;uniform vec2 scene;uniform vec2 offset;
uniform float time;uniform float wind;uniform float characters;
float oval(vec2 p,vec2 center,vec2 radius){return 1.-smoothstep(.45,1.,length((p-center)/radius));}
void main(){
vec2 uv=(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)-offset)/scene;
vec2 p=uv*vec2(1672.,941.);vec2 d=vec2(0.);
// Soft local warps: anchored hips and feet, independent shoulders and heads.
float left=oval(p,vec2(546.,505.),vec2(125.,156.));
float right=oval(p,vec2(1149.,526.),vec2(114.,153.));
float breathL=sin(time*1.28),breathR=sin(time*1.11+2.1);
d.y+=characters*(left*breathL*1.9+right*breathR*1.6);
d.x+=characters*(left*(p.x-550.)*.005*breathL+right*(p.x-1150.)*.005*breathR);
float nodL=pow(max(0.,sin(time*.19+.5)),12.);
float nodR=pow(max(0.,sin(time*.16+2.2)),14.);
float headL=oval(p,vec2(579.,441.),vec2(64.,74.));
float headR=oval(p,vec2(1146.,467.),vec2(59.,70.));
d+=characters*(headL*vec2(-1.4,2.4)*nodL+headR*vec2(1.3,2.2)*nodR);
// Flexible branches and ferns. The hearth and faces stay outside these masks.
float canopy=oval(p,vec2(562.,85.),vec2(268.,167.))+oval(p,vec2(1335.,186.),vec2(224.,249.));
float fern=oval(p,vec2(229.,611.),vec2(219.,139.))+oval(p,vec2(1500.,694.),vec2(160.,138.));
d.x-=wind*(canopy*2.8+fern*1.8);
d.y+=wind*(canopy*.55+fern*.7)*sin(p.x*.015+time*.8);
gl_FragColor=texture2D(artwork,clamp(uv+d/vec2(1672.,941.),vec2(.0001),vec2(.9999)));
}`;
if(sg){
  const compile=(type,source)=>{const s=sg.createShader(type);sg.shaderSource(s,source);sg.compileShader(s);if(!sg.getShaderParameter(s,sg.COMPILE_STATUS))throw Error(sg.getShaderInfoLog(s));return s;};
  sceneProgram=sg.createProgram();sg.attachShader(sceneProgram,compile(sg.VERTEX_SHADER,vertex));sg.attachShader(sceneProgram,compile(sg.FRAGMENT_SHADER,sceneFragment));sg.linkProgram(sceneProgram);if(!sg.getProgramParameter(sceneProgram,sg.LINK_STATUS))throw Error(sg.getProgramInfoLog(sceneProgram));sg.useProgram(sceneProgram);
  const buffer=sg.createBuffer();sg.bindBuffer(sg.ARRAY_BUFFER,buffer);sg.bufferData(sg.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),sg.STATIC_DRAW);const p=sg.getAttribLocation(sceneProgram,'p');sg.enableVertexAttribArray(p);sg.vertexAttribPointer(p,2,sg.FLOAT,false,0,0);
  sceneUniforms=Object.fromEntries(['res','scene','offset','time','wind','characters'].map(n=>[n,sg.getUniformLocation(sceneProgram,n)]));
  const upload=()=>{const texture=sg.createTexture();sg.bindTexture(sg.TEXTURE_2D,texture);sg.texParameteri(sg.TEXTURE_2D,sg.TEXTURE_MIN_FILTER,sg.LINEAR);sg.texParameteri(sg.TEXTURE_2D,sg.TEXTURE_MAG_FILTER,sg.LINEAR);sg.texParameteri(sg.TEXTURE_2D,sg.TEXTURE_WRAP_S,sg.CLAMP_TO_EDGE);sg.texParameteri(sg.TEXTURE_2D,sg.TEXTURE_WRAP_T,sg.CLAMP_TO_EDGE);sg.texImage2D(sg.TEXTURE_2D,0,sg.RGBA,sg.RGBA,sg.UNSIGNED_BYTE,sceneImage);sceneReady=true;};
  if(sceneImage.complete&&sceneImage.naturalWidth)upload();else sceneImage.addEventListener('load',upload,{once:true});
}
function drawLiving(time,wind){if(!sg||!sceneReady)return;sg.uniform1f(sceneUniforms.time,time);sg.uniform1f(sceneUniforms.wind,wind);sg.uniform1f(sceneUniforms.characters,settings.characters/100);sg.drawArrays(sg.TRIANGLES,0,6);}
let w,h,sw,sh,ox,oy;
function resize(){w=innerWidth;h=innerHeight;const ratio=1672/941;sw=Math.max(w,h*ratio);sh=sw/ratio;ox=(w-sw)/2;oy=(h-sh)/2;const scale=Math.min(1,1920/w);living.width=Math.round(w*scale);living.height=Math.round(h*scale);fire.width=Math.round(w*.8*scale);fire.height=Math.round(h*.8*scale);air.width=w;air.height=h;if(gl){gl.viewport(0,0,fire.width,fire.height);gl.uniform2f(uniforms.res,fire.width,fire.height);gl.uniform2f(uniforms.scene,sw*fire.width/w,sh*fire.height/h);gl.uniform2f(uniforms.offset,ox*fire.width/w,oy*fire.height/h);}if(sg){sg.viewport(0,0,living.width,living.height);sg.uniform2f(sceneUniforms.res,living.width,living.height);sg.uniform2f(sceneUniforms.scene,sw*living.width/w,sh*living.height/h);sg.uniform2f(sceneUniforms.offset,ox*living.width/w,oy*living.height/h);}}
addEventListener('resize',resize);resize();
const sparks=Array.from({length:110},(_,i)=>({phase:Math.random(),life:2.5+Math.random()*4,drift:Math.random()*2-1,size:.5+Math.random()*1.1,seed:i*2.39}));
function glow(x,y,r,color){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
let last=0,t=0,elapsed=0,star=null,nextStar=28+Math.random()*25;
const starLayer=document.createElement('canvas'),starCtx=starLayer.getContext('2d');
const skyMask=document.createElement('canvas'),maskCtx=skyMask.getContext('2d');
starLayer.width=skyMask.width=240;starLayer.height=skyMask.height=190;
let maskReady=false;
function prepareSkyMask(){
  if(maskReady||!sceneImage.complete)return;
  maskCtx.drawImage(sceneImage,700,0,240,190,0,0,240,190);
  const pixels=maskCtx.getImageData(0,0,240,190);
  for(let i=0;i<pixels.data.length;i+=4){const blue=pixels.data[i+2],green=pixels.data[i+1];pixels.data[i+3]=Math.round(Math.max(0,Math.min(1,(blue-42)/30,(green-22)/20))*255);}
  maskCtx.putImageData(pixels,0,0);maskReady=true;
}
function windAt(time){return (Math.sin(time*.31)*.62+Math.sin(time*.73+.8)*.25+Math.sin(time*.12+1)*.13)*settings.wind/100;}
function startStar(){star={started:elapsed,x:735+Math.random()*60,y:18+Math.random()*20};}
// Confine the trail to the clear left-hand sky opening, before the mountain ridge.
function drawStar(now){if(!star||!settings.shootingStars)return;const age=now-star.started;if(age>1.45){star=null;return;}prepareSkyMask();const p=age/1.45;const x=star.x+p*135-700,y=star.y+p*72;starCtx.clearRect(0,0,240,190);starCtx.globalCompositeOperation='source-over';starCtx.globalAlpha=Math.sin(p*Math.PI)*.78;const trail=starCtx.createLinearGradient(x-58,y-31,x,y);trail.addColorStop(0,'rgba(178,218,240,0)');trail.addColorStop(1,'rgba(225,244,255,.95)');starCtx.strokeStyle=trail;starCtx.lineWidth=1.25;starCtx.beginPath();starCtx.moveTo(x-58,y-31);starCtx.lineTo(x,y);starCtx.stroke();starCtx.fillStyle='rgba(214,240,255,.8)';starCtx.beginPath();starCtx.arc(x,y,.85,0,Math.PI*2);starCtx.fill();starCtx.globalAlpha=1;starCtx.globalCompositeOperation='destination-in';starCtx.drawImage(skyMask,0,0);ctx.save();ctx.beginPath();ctx.moveTo(733,13);ctx.lineTo(891,12);ctx.lineTo(913,170);ctx.lineTo(849,178);ctx.lineTo(755,76);ctx.closePath();ctx.clip();ctx.drawImage(starLayer,700,0);ctx.restore();}
function frame(ms){requestAnimationFrame(frame);if(ms-last<32)return;const dt=Math.min((ms-last)/1000,.1);last=ms;if(document.hidden||hostPaused)return;t+=dt*settings.speed;elapsed+=dt;const wind=windAt(t);drawLiving(t,wind);
if(elapsed>=nextStar){if(settings.shootingStars)startStar();nextStar=elapsed+55+Math.random()*70;}
if(gl){gl.uniform1f(uniforms.time,t);gl.uniform1f(uniforms.wind,wind);gl.drawArrays(gl.TRIANGLES,0,6);}
ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(ox,oy);ctx.scale(sw/1672,sh/941);
ctx.globalCompositeOperation='screen';const pulse=.065+.018*Math.sin(t*7)+.013*Math.sin(t*11.7);
glow(852,724,270,'rgba(255,95,10,'+pulse+')');glow(852,708,90,'rgba(255,119,20,.15)');
for(let i=0;i<Math.min(110,settings.embers);i++){const s=sparks[i],p=(t/s.life+s.phase)%1;const x=853+s.drift*35+Math.sin(p*7+s.seed)*p*35+s.drift*p*85+wind*p*p*95,y=739-p*(170+s.life*29);const a=Math.sin(p*Math.PI)*(1-p)*.9;ctx.strokeStyle='rgba(255,166,62,'+a+')';ctx.lineWidth=s.size;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-1.5*Math.sin(t+s.seed),y+2+p*3);ctx.stroke();}
// Broad, faint wisps move across the distant valley.
for(let i=0;i<7;i++){let x=650+Math.sin(t*.035+i*1.7)*230+wind*18,y=325+i*31;ctx.save();ctx.translate(x,y);ctx.scale(3.3,.3);glow(0,0,90,'rgba(121,186,200,'+(settings.mist/100*.028)+')');ctx.restore();}
for(let i=0;i<12;i++){const x=240+(i*173)%1230+Math.sin(t*.3+i)*14,y=380+(i*79)%320+Math.sin(t*.4+i*2)*12;glow(x,y,4,'rgba(154,207,119,'+(.13+.13*Math.sin(t*.7+i))+')');}
drawStar(elapsed);ctx.restore();}
requestAnimationFrame(frame);
updateSound();
