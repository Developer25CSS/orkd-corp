(function(){
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* bigger text: three sizes, remembered on this device */
let size=+get("ts-size")||1;const tb=$("#size");
function setSize(){root.classList.toggle("t2",size===2);root.classList.toggle("t3",size===3);tb.textContent=size===3?"Normal text":"Bigger text"}
tb.addEventListener("click",()=>{size=size%3+1;put("ts-size",size);setSize()});setSize();
/* menu */
const mb=$("#menu"),nav=$("nav");
function menu(o){nav.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu"}
mb.addEventListener("click",()=>menu(!nav.classList.contains("open")));nav.addEventListener("click",e=>{if(e.target.closest("a"))menu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){menu(false);mb.focus()}});
/* pause every moving light on the site */
let still=get("ts-still")==="1";const wake=[];
function lights(){root.classList.toggle("still",still);$$(".pause").forEach(b=>b.textContent=still?"Turn movement on":"Stop movement");wake.forEach(f=>f())}
$$(".pause").forEach(b=>b.addEventListener("click",()=>{still=!still;put("ts-still",still?"1":"0");lights()}));
/* bag finder */
const f=$("#finder");
if(f){
 const say=()=>{const d=Object.fromEntries(new FormData(f));$("#draw").innerHTML=bagSVG(d.shape,d.color);
  const brand=d.brand==="Any"?"designer":d.brand,cond=d.cond==="Any"?"":d.cond.toLowerCase()+" ";
  const t=`${cond}${brand} ${d.shape.toLowerCase()} bag in ${d.color.toLowerCase()}`;$("#words").textContent=t[0].toUpperCase()+t.slice(1);
  const m=(Store.samples?window.SAMPLES:Store.forSale()).filter(b=>(d.brand==="Any"||b.brand===d.brand)&&(d.cond==="Any"||b.cond===d.cond)&&b.shape===d.shape).sort((x,y)=>(y.color===d.color)-(x.color===d.color)).slice(0,4);
  const r=$("#match");r.textContent="";
  const h=document.createElement("h3");h.textContent=m.length?"We have something close":"Not on the site today";r.append(h);
  m.forEach(b=>{const a=document.createElement("a");a.className="btn";a.href=Store.link(b.id);a.textContent="See the "+b.name;r.append(a)});
  const p=document.createElement("p");p.textContent=m.length?"Not quite it? Call us and say:":"New bags come in often. Call us and say:";
  const q=document.createElement("p");q.className="lead";q.textContent=`“I am looking for a ${t}.”`;r.append(p,q)};
 f.addEventListener("change",say);f.addEventListener("submit",e=>e.preventDefault());Store.on(say);say();
}
/* diamond sparkle on the opal panels, same idea as the cleaning site */
const calm=matchMedia("(prefers-reduced-motion: reduce)"),HU=["196,18,79","31,134,163","134,181,31","90,31,160","214,150,16"],T=Math.PI*2;
$$(".opal").forEach(el=>{
 if(!window.ResizeObserver)return;
 const cv=document.createElement("canvas"),x=cv.getContext("2d");cv.className="spark";cv.setAttribute("aria-hidden","true");el.prepend(cv);
 let W=0,H=0,P=[],on=false,raf=0,last=0,t=3;
 const draw=()=>{x.clearRect(0,0,W,H);const span=W+H*.6+500,sw=(t*span/9)%span-250;
  for(const p of P){const tw=Math.pow(Math.max(0,Math.sin(t*p.v+p.p)),7),n=Math.max(0,1-Math.abs(p.x+p.y*.6-sw)/130),a=Math.min(1,tw*.9+n*n*.8),r=1.2+p.s*2;
   x.globalAlpha=.25+.35*a;x.fillStyle=`rgb(${HU[p.h]})`;x.beginPath();x.moveTo(p.x,p.y-r*1.4);x.lineTo(p.x+r,p.y);x.lineTo(p.x,p.y+r*1.4);x.lineTo(p.x-r,p.y);x.fill();
   if(a>.05){const z=(5+p.s*13)*a;x.globalAlpha=a*.9;x.fillStyle="#fff";x.beginPath();for(let i=0;i<8;i++){const q=i%2?z*.13:z,g=i*T/8;x.lineTo(p.x+Math.cos(g)*q,p.y+Math.sin(g)*q)}x.fill()}}
  x.globalAlpha=1};
 const run=()=>on&&!still&&!calm.matches&&!document.hidden;
 const tick=now=>{raf=0;if(!run())return;if(now-last>33){t+=Math.min(.08,(now-last)/1000);last=now;draw()}raf=requestAnimationFrame(tick)};
 const sync=()=>{if(run()&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}};wake.push(sync);document.addEventListener("visibilitychange",sync);
 const size=new ResizeObserver(()=>{const w=el.clientWidth,h=el.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!w||(Math.abs(w-W)<1&&Math.abs(h-H)<1))return;W=w;H=h;cv.width=w*d;cv.height=h*d;x.setTransform(d,0,0,d,0,0);
  P=Array.from({length:Math.min(130,Math.round(w*h/4200))},()=>({x:Math.random()*w,y:Math.random()*h,s:Math.random()**2,h:Math.random()*HU.length|0,p:Math.random()*T,v:.5+Math.random()*.8}));draw()});size.observe(el);
 const io=new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;sync()});io.observe(el);
});
/* flowing silk behind the big sign: one small WebGL canvas that follows the page you are on.
   Without WebGL the moving CSS colors show instead. */
(function(){
 const cv=document.createElement("canvas");cv.className="silk";cv.setAttribute("aria-hidden","true");
 const g=cv.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});if(!g)return;
 const V="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",F=`precision highp float;uniform vec2 r;uniform float t;uniform vec3 a,b,c;
 vec3 iri(float x){return .5+.5*cos(6.2831*(x+vec3(0.,.33,.67)));}
 float h(vec2 q){float v=0.;v+=sin(q.x*1.3+t*.22+sin(q.y*1.1-t*.17)*1.4);v+=.6*sin(q.y*2.1-t*.19+sin(q.x*1.7+t*.13)*1.6);v+=.32*sin((q.x+q.y)*3.4+t*.27+v);return v;}
 void main(){vec2 u=gl_FragCoord.xy/r.y*2.4;u=mat2(.86,-.5,.5,.86)*u;float e=.02,v=h(u);vec3 n=normalize(vec3(v-h(u+vec2(e,0.)),v-h(u+vec2(0.,e)),e*1.5));
 float m=.5+.5*sin(v*1.1+u.x*.5);vec3 k=mix(a,b,smoothstep(.1,.75,m));k=mix(k,c,smoothstep(.45,1.,.5+.5*sin(u.y*.9-v*.8+1.5)));
 float d=max(0.,dot(n,normalize(vec3(-.45,.6,.66)))),s=pow(max(0.,dot(n,normalize(vec3(-.25,.35,.9)))),22.);
 k*=.62+.62*d;k+=iri(v*.35+n.x*.5+t*.02)*(.13+.5*s);gl_FragColor=vec4(k,1.);}`;
 const sh=(ty,src)=>{const o=g.createShader(ty);g.shaderSource(o,src);g.compileShader(o);return o};
 const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,V));g.attachShader(pr,sh(g.FRAGMENT_SHADER,F));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return;
 g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(pr,"p");g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const U=n=>g.getUniformLocation(pr,n),uR=U("r"),uT=U("t");let host=null,on=false,raf=0,last=0,t=8;
 const draw=()=>{g.uniform1f(uT,t);g.drawArrays(g.TRIANGLES,0,3)};
 const fit=()=>{if(!host||!host.clientWidth)return;const k=Math.min(1,900/host.clientWidth);cv.width=host.clientWidth*k;cv.height=host.clientHeight*k;g.viewport(0,0,cv.width,cv.height);g.uniform2f(uR,cv.width,cv.height);
  const cs=getComputedStyle(host);for(const n of"abc"){const x=parseInt(cs.getPropertyValue("--"+n).trim().slice(1),16);g.uniform3f(U(n),(x>>16)/255,(x>>8&255)/255,(x&255)/255)}draw()};
 const run=()=>on&&!still&&!calm.matches&&!document.hidden;
 const tick=n=>{raf=0;if(!run())return;if(n-last>32){t+=Math.min(.08,(n-last)/1000);last=n;draw()}raf=requestAnimationFrame(tick)};
 const sync=()=>{if(run()&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}};wake.push(sync);document.addEventListener("visibilitychange",sync);
 const ro=new ResizeObserver(fit),io=new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;sync()});
 const place=()=>{const w=$$(".wall").find(x=>x.offsetParent!==null);if(w===host)return;if(host){ro.unobserve(host);io.unobserve(host)}host=w||null;if(host){host.prepend(cv);ro.observe(host);io.observe(host);fit()}else cv.remove()};
 cv.addEventListener("webglcontextlost",()=>cv.remove());addEventListener("hashchange",()=>setTimeout(place));place();
})();
lights();
})();
