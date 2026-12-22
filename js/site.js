
var dot=document.getElementById('cur-dot'),ring=document.getElementById('cur-ring');
var mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.svc-card,.f-q').forEach(function(el){el.addEventListener('mouseenter',function(){ring.style.borderColor='#39ff14';ring.style.transform='translate(-50%,-50%) scale(1.4)';});el.addEventListener('mouseleave',function(){ring.style.borderColor='#ff2d9b';ring.style.transform='translate(-50%,-50%) scale(1)';});});
var canvas=document.getElementById('bgcanvas'),ctx=canvas.getContext('2d'),W=0,H=0;
var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
try{var sv=localStorage.getItem('orkd-motion');if(sv)still=sv==='off';}catch(e){}
if(still)document.documentElement.classList.add('still');
function setSize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
setSize();window.addEventListener('resize',setSize);
var COLORS=['#00f5ff','#ff2d9b','#39ff14','#4B0082','#9b30ff','#ff6b1a'];
var pts=[];
function mkPt(){return{x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.5+.4,c:COLORS[Math.floor(Math.random()*6)],a:Math.random()*.35+.08};}
for(var i=0;i<150;i++)pts.push(mkPt());
var pmx=null,pmy=null;
document.addEventListener('mousemove',function(e){pmx=e.clientX;pmy=e.clientY;});
var orbs=COLORS.map(function(c){return{x:Math.random()*1400,y:Math.random()*900,r:150+Math.random()*200,c:c,t:Math.random()*6.28};});
function frame(){if(still)return;ctx.clearRect(0,0,W,H);orbs.forEach(function(o){o.t+=.007;o.x+=Math.sin(o.t*.55)*.28;o.y+=Math.cos(o.t*.4)*.28;if(o.x<0)o.x=W;if(o.x>W)o.x=0;if(o.y<0)o.y=H;if(o.y>H)o.y=0;var g=ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);g.addColorStop(0,o.c+'18');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,6.28);ctx.fill();});for(var i=0;i<pts.length;i++){var p=pts[i];if(pmx!==null){var dx=p.x-pmx,dy=p.y-pmy,d=Math.sqrt(dx*dx+dy*dy);if(d<110){var f=(110-d)/110*.45;p.vx+=dx/d*f;p.vy+=dy/d*f;}}p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.vy*=.99;if(p.x<-10||p.x>W+10||p.y<-10||p.y>H+10){var np=mkPt();p.x=np.x;p.y=np.y;p.vx=np.vx;p.vy=np.vy;}ctx.save();ctx.globalAlpha=p.a;ctx.fillStyle=p.c;ctx.shadowBlur=5;ctx.shadowColor=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fill();ctx.restore();for(var j=i+1;j<pts.length;j++){var q=pts[j],dx2=p.x-q.x,dy2=p.y-q.y,d2=Math.sqrt(dx2*dx2+dy2*dy2);if(d2<85){ctx.save();ctx.globalAlpha=(1-d2/85)*.1;ctx.strokeStyle=p.c;ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();ctx.restore();}}}requestAnimationFrame(frame);}
frame();
window.addEventListener('scroll',function(){document.getElementById('nav').classList.toggle('up',window.scrollY>70);});
var hbg=document.getElementById('hbg'),mob=document.getElementById('mob');
function setMob(on){mob.classList.toggle('show',on);hbg.setAttribute('aria-expanded',String(on));hbg.setAttribute('aria-label',on?'Close menu':'Open menu');}
setMob(false);hbg.setAttribute('aria-controls','mob');
hbg.addEventListener('click',function(){setMob(!mob.classList.contains('show'));});
function closeMob(){setMob(false);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mob.classList.contains('show')){closeMob();hbg.focus();}});
/* pause / play background motion */
(function(){var b=document.getElementById('motionBtn');if(!b)return;
  function lab(){b.textContent=still?'Play background motion':'Pause background motion';}
  lab();b.addEventListener('click',function(){still=!still;document.documentElement.classList.toggle('still',still);try{localStorage.setItem('orkd-motion',still?'off':'on');}catch(e){}lab();if(!still)frame();});})();
var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('on');});},{threshold:.1,rootMargin:'0px 0px -20px 0px'});
document.querySelectorAll('.rv').forEach(function(el){obs.observe(el);});
document.querySelectorAll('.f-q').forEach(function(q){q.addEventListener('click',function(){var item=q.parentElement,was=item.classList.contains('open');document.querySelectorAll('.f-item').forEach(function(i){i.classList.remove('open');i.querySelector('.f-q').setAttribute('aria-expanded','false');});if(!was){item.classList.add('open');q.setAttribute('aria-expanded','true');}});});
function filterWork(cat,btn){document.querySelectorAll('.pf-btn').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');document.querySelectorAll('.w-item').forEach(function(item){if(cat==='all'||item.dataset.cat===cat){item.style.display='block';}else{item.style.display='none';}});}
function toggleTestimonials(btn){var el=document.getElementById('testMore');el.classList.toggle('open');btn.innerHTML=el.classList.contains('open')?'Show Less &#9650;':'Show More Client Reviews &#9660;';}
document.addEventListener('mousemove',function(e){var xr=(e.clientX/window.innerWidth-.5)*20,yr=(e.clientY/window.innerHeight-.5)*20;
  document.querySelectorAll('.hero-glow').forEach(function(g,i){var f=(i+1)*.4;g.style.transform='translate('+xr*f+'px,'+yr*f+'px)';});
});


/* Contact form: sends to info@orkdcorp.com via FormSubmit, without leaving the page */
(function(){
  var f=document.getElementById('contactForm'); if(!f) return;
  var st=document.getElementById('ctStatus'), btn=f.querySelector('button[type=submit]');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[];
    [f.name,f.email,f.message].forEach(function(el){el.classList.remove('bad'); el.removeAttribute('aria-invalid'); if(!el.value.trim()) bad.push(el);});
    if(f.email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value)) bad.push(f.email);
    if(bad.length){bad.forEach(function(el){el.classList.add('bad');el.setAttribute('aria-invalid','true');}); st.className='ct-status err'; st.textContent='Please fill in your name, a valid email and a few words about your project.'; bad[0].focus(); return;}
    btn.disabled=true; var lbl=btn.innerHTML; btn.innerHTML='<span>Sending\u2026</span>'; st.className='ct-status'; st.textContent='';
    fetch('https://formsubmit.co/ajax/info@orkdcorp.com',{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)})
      .then(function(r){return r.json().then(function(d){if(!r.ok||d.success==='false'||d.success===false) throw new Error(d.message||'failed'); return d;});})
      .then(function(){f.reset(); st.className='ct-status ok'; st.textContent='Thank you! Your project details were sent to info@orkdcorp.com. We\u2019ll reply within one business day.';})
      .catch(function(){st.className='ct-status err'; st.innerHTML='Sorry, that didn\u2019t send. Please email <a href="mailto:info@orkdcorp.com" style="color:inherit">info@orkdcorp.com</a> or call <a href="tel:+19804221679" style="color:inherit">(980) 422-1679</a>.';})
      .then(function(){btn.disabled=false; btn.innerHTML=lbl;});
  });
})();


/* lightbox for portfolio screenshots */
(function(){
  var figs=document.querySelectorAll('.cs-gallery figure'); if(!figs.length) return;
  var lb=document.createElement('div'); lb.className='lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','Enlarged screenshot');
  lb.innerHTML='<button type="button" aria-label="Close">&times;</button><img alt="">'; document.body.appendChild(lb);
  var im=lb.querySelector('img'), last=null;
  function close(){lb.classList.remove('on'); if(last) last.focus();}
  figs.forEach(function(f){
    var pic=f.querySelector('img'); pic.tabIndex=0; pic.setAttribute('role','button'); pic.setAttribute('aria-label','Enlarge screenshot: '+pic.alt);
    function open(){var i=f.querySelector('img'); im.src=i.getAttribute('data-full')||i.src; im.alt=i.alt; last=pic; lb.classList.add('on'); lb.querySelector('button').focus();}
    f.addEventListener('click',open); f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
  });
  lb.addEventListener('click',function(e){if(e.target!==im) close();});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on')) return; if(e.key==='Escape') close(); if(e.key==='Tab'){e.preventDefault();lb.querySelector('button').focus();}});
})();

/* Holiday Business Blowout: countdown + automatic end */
(function(){
  var END=new Date('2027-01-16T06:59:59Z').getTime();
  function over(){document.documentElement.classList.add('sale-over');}
  if(Date.now()>END){over();return;}
  var f=document.getElementById('contactForm');
  if(f && !f.querySelector('[name=promo]')){var h=document.createElement('input');h.type='hidden';h.name='promo';h.value='Holiday Business Blowout (sale pricing + 3 months free care + 25% deposit)';f.appendChild(h);}
  var boxes=document.querySelectorAll('[data-count]'); if(!boxes.length) return;
  function pad(n){return n<10?'0'+n:''+n;}
  function tick(){
    var ms=END-Date.now(); if(ms<=0){over();return;}
    var d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60;
    boxes.forEach(function(b){var k=b.getAttribute('data-count');b.textContent=k==='d'?d:k==='h'?pad(h):k==='m'?pad(m):pad(s);});
  }
  tick(); setInterval(tick,1000);
})();

(function(){var f=document.getElementById('contactForm'); if(!f||!/[?&]topic=partner/.test(location.search)) return;
  var sel=f.querySelector('[name=service]'); if(sel){[].forEach.call(sel.options,function(o){if(/Partnership/.test(o.text)) sel.value=o.value;});}})();
