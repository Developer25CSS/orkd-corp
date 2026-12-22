/* Where the bags live. On the real website this talks to the store's own server (/api).
   In the preview it uses the preview's own storage, and in the shared demo the purses are built in. Every page uses the same calls. */
(function(){
"use strict";
const S=window.Store={preview:!!window.PREVIEW,bags:null,samples:false,slots:["Front","Back","Inside","Bottom and corners","Strap and hardware","Tag or any wear","Side","One more look","Extra photo","Another extra photo"],min:3};
const subs=[];S.on=f=>{subs.push(f);if(S.bags)f()};
const emit=()=>subs.forEach(f=>f());
S.today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Denver"}).format(new Date());
S.live=l=>l.filter(p=>!p.until||p.until>=S.today()).sort((a,b)=>b.created-a.created);
S.time=t=>{const [h,m]=t.split(":").map(Number);return (h%12||12)+":"+String(m).padStart(2,"0")+(h<12?" a.m.":" p.m.")};
S.long=(d,y)=>new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",...(y?{year:"numeric"}:{}),timeZone:"UTC"});
S.mins=x=>{const f=t=>t.split(":").reduce((a,b)=>a*60+ +b,0);return f(x.end)-f(x.start)};S.hrs=m=>(Math.floor(m/60)?Math.floor(m/60)+(m>=120?" hours":" hour"):"")+(m%60?(m>=60?" ":"")+m%60+" minutes":"")||"0 hours";
S.deals=["$1 items","$2 items","$1 and $2 items","Marked down","Half off","Buy one, get one half off"];
/* the next date of each holiday sale, used to fill in the staff form (and as samples in the preview) */
S.holidays=()=>{const t=S.today(),Y=+t.slice(0,4),d=(y,m,k)=>new Date(Date.UTC(y,m-1,k)).toISOString().slice(0,10),plus=(s,n)=>new Date(Date.parse(s+"T00:00:00Z")+n*864e5).toISOString().slice(0,10),nth=(y,m,w,n)=>{const f=new Date(Date.UTC(y,m-1,1)).getUTCDay();return d(y,m,1+(w-f+7)%7+(n-1)*7)};
 const easter=y=>{const a=y%19,b=y/100|0,c=y%100,e=(b-(b/4|0)-((8*b+13)/25|0)+19*a+15)%30,f=e-((e/28|0)*(1-((29/(e+1))|0)*((21-a)/11|0))),j=(y+(y/4|0)+f+2-b+(b/4|0))%7,l=f-j,m=3+((l+40)/44|0);return d(y,m,l+28-31*(m/4|0))};
 const R=[["After New Year’s sale",y=>[d(y,1,2),d(y,1,9)]],["After Valentine’s Day sale",y=>[d(y,2,15),d(y,2,21)]],["After St. Patrick’s Day sale",y=>[d(y,3,18),d(y,3,21)]],["After Easter sale",y=>[plus(easter(y),1),plus(easter(y),6)]],["After Mother’s Day sale",y=>[plus(nth(y,5,0,2),1),plus(nth(y,5,0,2),6)]],["After Fourth of July sale",y=>[d(y,7,5),d(y,7,11)]],["After Halloween sale",y=>[d(y,11,1),d(y,11,7)]],["After Thanksgiving sale",y=>[plus(nth(y,11,4,4),1),plus(nth(y,11,4,4),2)]],["After Christmas sale",y=>[d(y,12,26),d(y,12,31)]]];
 return R.map(([title,f])=>{let x=f(Y);if(x[1]<t)x=f(Y+1);return {title,from:x[0],until:x[1]}}).sort((a,b)=>a.from<b.from?-1:1)};
S.places={hope:["Charity’s Hope","2310 E. Platte Avenue"],store:["It’s a Thrift Store","2332 E. Platte Avenue"]};
S.newId=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>"abcdefghjkmnpqrstuvwxyz23456789"[b%31]).join("");
S.forSale=()=>(S.bags||[]).filter(b=>b.status==="online").sort((a,b)=>b.created-a.created);
S.ready=b=>{const m=[];const n=(b.photos||[]).length;if(n<S.min)m.push(S.min-n===1?"1 more photo":S.min-n+" more photos");if(!(b.photos||[]).some(p=>p.slot===0))m.push("a Front photo");if(!b.name)m.push("a name");if(!b.brand)m.push("a brand");if(!b.cond)m.push("its condition");if(!(b.price>0))m.push("a price");if(b.cond==="Gently used"&&!b.notes)m.push("condition notes");return m};
if(S.preview){
 let db=null,as=null;S.url=id=>"/_blob/"+encodeURIComponent(id);S.me={name:"Preview",owner:false};
 const fallback=()=>{if(!S.bags||!S.bags.length){S.bags=S.bags||[];S.samples=true;emit()}};
 const timer=setTimeout(fallback,8000);
 if(window.DEMO){S.url=id=>"photos/"+encodeURIComponent(id);S.demo=true}
 S.boot=(async()=>{if(window.DEMO){clearTimeout(timer);S.bags=window.DEMO;emit();return}try{throw 0;
  db.collection("bags").onSnapshot(s=>{clearTimeout(timer);S.bags=s.docs.map(d=>({...d.data(),id:d.id}));S.samples=!S.bags.length;emit()},fallback)}catch(e){clearTimeout(timer);fallback()}})();
 S.canEdit=async()=>{await S.boot;return !!(db&&as)};
 S.all=async()=>S.bags||[];
 S.save=async b=>{const d={...b};delete d.id;await db.doc("bags/"+b.id).set(d)};
 S.remove=async b=>{await db.doc("bags/"+b.id).delete()};
 S.upload=async blob=>(await as.upload(blob)).id;
 const col=async c=>{await S.boot;if(!db)return null;return (await db.collection(c).get()).docs.map(d=>({...d.data(),id:d.id}))};
 S.posts=async()=>{const r=await col("posts").catch(()=>null);const x=r||[];return [...x,...(x.some(p=>p.who==="sale")?[]:[{id:"d1",who:"sale",title:"Dollar Days",body:"Fill a bag with $1 and $2 finds, in the store only.",deal:"$1 and $2 items",from:S.today(),until:S.today(),sample:1,created:0},...S.holidays().map((h,i)=>({id:"h"+i,who:"sale",...h,deal:i%3===2?"Half off":"Marked down",body:"Holiday items are marked down, in the store only.",sample:1,created:0}))]),...(x.some(p=>p.who!=="sale")?[]:window.SAMPLE_POSTS)]};S.allPosts=async()=>(await col("posts"))||[];
 S.savePost=async x=>{const d={...x};delete d.id;await db.doc("posts/"+x.id).set(d)};S.removePost=x=>db.doc("posts/"+x.id).delete();
 S.messages=async()=>({messages:(await col("messages"))||[],mail:false});S.removeMessage=x=>db.doc("messages/"+x.id).delete();S.answered=async x=>{const d={...x,answered:1};delete d.id;await db.doc("messages/"+x.id).set(d)};
 S.send=async x=>{await S.boot;if(!db)throw new Error("This form opens when the website goes live. For now, please call (719) 332-2360.");await db.doc("messages/"+S.newId()).set({name:x.name,reach:x.reach,body:x.body,created:Date.now(),answered:0})};
 /* preview copy of the volunteer rules; the live website checks all of this on the server */
 const PLAN={days:[3,6],open:"10:00",close:"13:30",spots:10,closed:[],store:false},ph=async()=>(await col("helpers"))||[],put=async h=>{const d={...h};delete d.id;await db.doc("helpers/"+h.id).set(d)},plan=async()=>((await col("settings"))||[]).find(x=>x.id==="plan")||PLAN;
 const merge=(h,days,place)=>{for(const d of days)if(!h.shifts.some(x=>x.date===d.date))h.shifts.push({id:S.newId(),...d,status:"planned",who:"",place:place==="store"?"store":"hope"});h.shifts.sort((a,b)=>a.date<b.date?-1:1)};
 S.help=async(act,b)=>{if(act==="calendar"){const t={};(await ph().catch(()=>[])).forEach(h=>h.shifts.forEach(x=>t[x.date]=(t[x.date]||0)+1));return {plan:await plan(),taken:t,last:new Date(Date.now()+120*864e5).toISOString().slice(0,10)}}
  if(!db)throw new Error("Sign-ups open when the website goes live. For now, please call (719) 332-2360.");
  if(act==="signup"){const h={id:S.newId(),kind:b.kind,name:b.name,reach:b.reach,need:Number(b.need)||0,due:b.due||"",created:Date.now(),code:S.newId()+S.newId().slice(0,2),shifts:[]};merge(h,b.days,b.place);await put(h);return {code:h.code,record:h,full:[]}}
  const f=(await ph()).find(x=>x.code===String(b.code||"").toLowerCase().replace(/[^a-z0-9]/g,""));if(!f)throw new Error("We could not find that code. Please check it, or call us.");const h=JSON.parse(JSON.stringify(f)),x=h.shifts.find(q=>q.id===b.shift);
  if(act==="add")merge(h,b.days,b.place);if(act==="cancel")h.shifts=h.shifts.filter(q=>q!==x);if(act==="worked"){if(x.date>S.today())throw new Error("You can enter hours on or after the day you work.");Object.assign(x,{start:b.start,end:b.end,status:"worked"})}if(act!=="me")await put(h);return {record:h,full:[]}};
 S.helpers=async()=>({plan:await plan(),helpers:await ph()});S.savePlan=async v=>{const d={...v};delete d.id;await db.doc("settings/plan").set(d)};S.removeHelper=h=>db.doc("helpers/"+h.id).delete();
 S.shift=async(h,x,v)=>{const c=JSON.parse(JSON.stringify(h)),q=c.shifts.find(z=>z.id===x.id);if(!v)c.shifts=c.shifts.filter(z=>z!==q);else if(v.undo)Object.assign(q,{status:"worked",who:""});else{if(q.date>S.today())throw new Error("That day has not happened yet.");Object.assign(q,v,{status:"confirmed",who:"Preview staff"})}await put(c)};
 S.drop=async ids=>{for(const i of ids)try{await as.delete(i)}catch(e){}};
}else{
 S.url=id=>"/photos/"+encodeURIComponent(id);
 const api=async(m,p,b,raw)=>{const r=await fetch("/api/"+p,{method:m,credentials:"same-origin",headers:b?{"Content-Type":raw?b.type:"application/json"}:{},body:b?(raw?b:JSON.stringify(b)):undefined});const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.error||"Something went wrong. Please try again.");e.status=r.status;throw e}return j};S.api=api;
 S.boot=api("GET","bags").then(j=>{S.bags=j.bags;emit()}).catch(()=>{S.bags=[];S.failed=true;emit()});
 S.canEdit=async()=>{try{S.me=(await api("GET","me")).me}catch(e){S.me=null}return !!S.me};
 S.all=async()=>(await api("GET","admin/bags")).bags;
 S.save=b=>api("PUT","admin/bags/"+b.id,b);S.remove=b=>api("DELETE","admin/bags/"+b.id);
 S.posts=S.allPosts=async()=>(await api("GET","posts")).posts;S.savePost=x=>api("PUT","admin/posts/"+x.id,x);S.removePost=x=>api("DELETE","admin/posts/"+x.id);
 S.messages=()=>api("GET","admin/messages");S.removeMessage=x=>api("DELETE","admin/messages/"+x.id);S.answered=x=>api("POST","admin/messages/"+x.id,{});S.reply=(x,text)=>api("POST","admin/messages/"+x.id+"/reply",{text});S.send=x=>api("POST","message",x);
 S.help=(act,b)=>act==="calendar"?api("GET","help/calendar"):api("POST","help/"+act,b);S.helpers=()=>api("GET","admin/help");S.savePlan=v=>api("PUT","admin/plan",v);S.removeHelper=h=>api("DELETE","admin/help/"+h.id);S.shift=(h,x,v)=>v?api("PUT","admin/shifts/"+x.id,v):api("DELETE","admin/shifts/"+x.id);
 S.upload=async blob=>(await api("POST","admin/photos",blob,true)).id;S.drop=async ids=>{if(ids.length)await api("POST","admin/photos/remove",{ids}).catch(()=>{})};
}
})();
