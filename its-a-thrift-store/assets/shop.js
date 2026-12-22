/* Shop, home page row and the page for one bag. A spot appears only for a bag that staff have put online. */
(function(){
"use strict";
const S=Store,$=s=>document.querySelector(s),link=S.preview?id=>"#bag-"+id:id=>"bag.html?b="+encodeURIComponent(id);S.link=link;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const list=()=>S.samples?window.SAMPLES:S.forSale();
const money=b=>b.price>0?"$"+Number(b.price).toLocaleString("en-US",{minimumFractionDigits:b.price%1?2:0,maximumFractionDigits:2}):S.samples?"Price goes here":"Price coming soon";
const front=b=>(b.photos||[]).slice().sort((a,c)=>a.slot-c.slot);
function photo(b,p,big){if(!p){const d=el("div");d.innerHTML=bagSVG(b.shape,b.color);return d.firstChild}const i=el("img");i.src=S.url(big?p.id:p.thumb||p.id);i.alt=b.color+" "+b.name+", "+S.slots[p.slot].toLowerCase();i.decoding="async";if(!big)i.loading="lazy";return i}
function card(b){const li=el("li","bag foil"),pic=el("div","pic"),t=el("div","t"),a=el("a","btn","See this bag"),n=(b.photos||[]).length;pic.append(photo(b,front(b)[0]),el("span","tag"+(b.cond==="Brand new"?" new":""),b.cond||"Condition coming soon"));
 pic.append(S.samples?el("span","smp","Sample. Real photo goes here."):el("span","n",n+" photos"));a.href=link(b.id);a.setAttribute("aria-label","See the "+b.color+" "+b.name);t.append(el("h3","",b.name),el("p","price",money(b)),a);li.append(pic,t);return li}
/* shop */
let f="all",sort="new",show=24;
function shop(){const ul=$("#shoplist");if(!ul)return;const all=list(),bar=$("#fil");
 const opts=[["all","All bags"],...["Brand new","Gently used"].filter(c=>all.some(b=>b.cond===c)).map(c=>[c,c]),...[...new Set(all.map(b=>b.brand))].sort().map(c=>[c,c])];if(!opts.some(o=>o[0]===f))f="all";
 if(bar.dataset.k!==JSON.stringify(opts)){bar.dataset.k=JSON.stringify(opts);bar.replaceChildren(...opts.map(([k,l])=>{const b=el("button","tool",l);b.type="button";b.dataset.f=k;b.addEventListener("click",()=>{f=k;show=24;shop()});return b}))}
 [...bar.children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));
 let r=all.filter(b=>f==="all"||b.cond===f||b.brand===f);if(sort!=="new")r=r.slice().sort((a,b)=>!(a.price>0)-!(b.price>0)||(sort==="low"?a.price-b.price:b.price-a.price));
 $("#count").textContent=S.bags||S.samples?(r.length===1?"1 bag":r.length+" bags"):"Loading the bags";$("#controls").hidden=!all.length;
 ul.replaceChildren(...r.slice(0,show).map(card));$("#empty").hidden=!(S.bags&&!all.length);const m=$("#more");m.hidden=r.length<=show;m.textContent="Show "+Math.min(24,r.length-show)+" more bags"}
if($("#more")){$("#more").addEventListener("click",()=>{const n=show;show+=24;shop();$("#shoplist").children[n]?.querySelector("a").focus()});$("#sort").addEventListener("change",e=>{sort=e.target.value;shop()})}
function home(){const u=$("#newest");if(!u)return;const r=list().slice(0,3);u.replaceChildren(...r.map(card));$("#newrow").hidden=!r.length}
/* one bag */
let shown=null,cur=0;
S.current=()=>S.preview?(location.hash.match(/^#bag-(.+)$/)||[])[1]:new URLSearchParams(location.search).get("b");
function one(){const box=$("#one");if(!box)return;const id=S.current();if(!id)return;const b=list().find(x=>x.id===id);const key=JSON.stringify(b||S.bags&&1);if(key===shown)return;shown=key;cur=0;box.replaceChildren();
 if(!b){const p=el("div","panel stack");if(!S.bags&&!S.samples){p.append(el("p","lead","Loading this bag"));shown=null}else{p.append(el("h1","h",S.failed?"The bags are not loading":"This bag is no longer for sale"),el("p","lead",S.failed?"Please try again in a minute, or call us.":"Someone else took it home. We have more."));const a=el("a","btn","See all bags");a.href=S.preview?"#shop":"shop.html";p.append(a)}box.append(p);return}
 if(!S.preview)document.title=b.name+" | It's a Thrift Store";
 const ph=front(b),left=el("div","stack"),main=el("div","foil pic big"),right=el("div","stack panel");left.append(main);
 if(ph.length){const cap=el("p","cap"),row=el("div","row two"),prev=el("button","btn o","Previous"),next=el("button","btn o","Next photo"),zoom=el("button","tool","Make photo bigger"),th=el("div","thumbs");[prev,next,zoom].forEach(x=>x.type="button");cap.setAttribute("role","status");
  const go=i=>{cur=(i+ph.length)%ph.length;main.replaceChildren(photo(b,ph[cur],true));cap.textContent="Photo "+(cur+1)+" of "+ph.length+": "+S.slots[ph[cur].slot];[...th.children].forEach((x,j)=>x.setAttribute("aria-pressed",j===cur))};
  ph.forEach((p,i)=>{const t=el("button");t.type="button";t.append(photo(b,p));t.addEventListener("click",()=>go(i));th.append(t)});
  prev.addEventListener("click",()=>go(cur-1));next.addEventListener("click",()=>go(cur+1));
  zoom.addEventListener("click",()=>{const d=el("dialog","zoom"),x=el("button","btn","Close");x.type="button";d.setAttribute("aria-label","Bigger photo");const w=el("div","zw");w.tabIndex=0;w.append(photo(b,ph[cur],true));d.append(x,w);document.body.append(d);x.addEventListener("click",()=>d.close());d.addEventListener("close",()=>{d.remove();zoom.focus()});d.showModal()});
  row.append(prev,next);left.append(cap,row,th,zoom);go(0)}
 else main.append(photo(b),el("span","smp","Sample. Real photos go here."));
 right.append(el("h1","h",b.name),el("p","addr",money(b)));const dl=el("dl","facts");[["Condition",b.cond||"Coming soon"],["Brand",b.brand],["Shape",b.shape],["Color",b.color]].forEach(([k,v])=>dl.append(el("dt","",k),el("dd","",v)));right.append(dl);
 if(b.notes){right.append(el("h3","","About its condition"),el("p","",b.notes))}
 const buy=el("button","btn","Buy this bag"),msg=el("p","note");buy.type="button";msg.hidden=true;msg.setAttribute("role","status");
 buy.addEventListener("click",async()=>{const say=t=>{msg.hidden=false;msg.textContent=t};
  if(S.preview)return say("This is the preview, so nothing was charged. On the live website this opens the secure Stripe payment page.");
  const k="ts-pay-"+b.id;try{const o=JSON.parse(sessionStorage.getItem(k));if(o&&o.until>Date.now()){location.href=o.url;return}}catch(e){}
  buy.disabled=true;say("Opening the secure payment page.");try{const r=await S.api("POST","checkout",{id:b.id});try{sessionStorage.setItem(k,JSON.stringify(r))}catch(e){}location.href=r.url}catch(e){say(e.message);buy.disabled=false}});
 const call=el("a","btn o","Call (719) 332-2360");call.href="tel:+17193322360";const ret=el("a","","Shipping and returns");ret.href=S.preview?"#returns":"returns.html";const rp=el("p");rp.append(ret);
 if(!(b.price>0)&&!S.samples){buy.hidden=true;call.className="btn";call.textContent="Call for the price"}right.append(buy,msg,call,el("p","","There is only one. We ship it, or you can come see it at 2332 E. Platte Avenue."),rp,el("p","","We are an independent resale store and are not connected with "+b.brand+"."));box.append(left,right)}
const all=()=>{shop();home();one()};S.on(all);all();addEventListener("hashchange",()=>{shown=null;one()});
if($("#thanks")&&/[?&]paid=1/.test(location.search))$("#thanks").hidden=false;
})();
