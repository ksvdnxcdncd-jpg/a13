(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function rom(n,four){if(n===0)return 'N';var v=[[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,four||'IV'],[1,'I']],s='';v.forEach(function(p){while(n>=p[0]){s+=p[1];n-=p[0];}});return s;}
function hero(){var d=new Date(),h=d.getHours()%12,m=d.getMinutes(),s=d.getSeconds();var hh=$('rg-hh');if(!hh)return;hh.setAttribute('transform','rotate('+(h*30+m*.5)+' 150 150)');$('rg-mh').setAttribute('transform','rotate('+(m*6+s*.1)+' 150 150)');$('rg-sh').setAttribute('transform','rotate('+(s*6)+' 150 150)');$('rg-now').textContent=rom(h||12,'IIII')+' : '+rom(m);}
if($('rg-hh')){hero();setInterval(hero,1000);}
var F='IIII';var HR=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
function face(){var g='<circle cx="130" cy="130" r="120" fill="#F8F3E7" stroke="#D4A84B" stroke-width="5"/>';for(var i=0;i<12;i++){var a=i*30*Math.PI/180,x=130+92*Math.sin(a),y=130-92*Math.cos(a),t=HR[i]==='IIII'?F:HR[i];g+='<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="middle" dominant-baseline="middle" font-size="'+(t.length>3?14:17)+'" fill="#2A1840" font-family="Noto Serif Ethiopic, serif" transform="rotate('+(i*30)+' '+x.toFixed(1)+' '+y.toFixed(1)+')">'+t+'</text>';}
 for(var m=0;m<60;m++)g+='<path d="M130 14v'+(m%5?4:8)+'" stroke="#D4A84B" stroke-width="'+(m%5?1:2)+'" transform="rotate('+(m*6)+' 130 130)"/>';return g;}
function rc(){var h=+$('rc-h').value,m=+$('rc-m').value;$('rc-hv').textContent=h;$('rc-mv').textContent=m<10?'0'+m:m;var hs=h===4?F:rom(h),ms=m===0?'N (nulla)':rom(m);
 $('rc-svg').innerHTML=face()+'<g style="transform:rotate('+((h%12)*30+m*.5)+'deg);transform-origin:130px 130px"><path d="M130 130V78" stroke="#2A1840" stroke-width="6" stroke-linecap="round"/></g><g style="transform:rotate('+(m*6)+'deg);transform-origin:130px 130px"><path d="M130 130V40" stroke="#9B1B30" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="130" cy="130" r="6" fill="#D4A84B"/>';
 $('rc-r').textContent=hs+' : '+(m===0?'N':rom(m));$('rc-t').textContent='Read as '+h+':'+(m<10?'0'+m:m)+'. The long hand points to '+(m===0?'XII':HR[Math.floor(m/5)]==='IIII'?F:HR[Math.floor(m/5)])+(m%5?', plus '+(m%5)+' minute'+(m%5>1?'s':''):'')+'.';
 $('rc-l').innerHTML='<dt>Hour</dt><dd>'+hs+' = '+h+'</dd><dt>Minutes</dt><dd>'+ms+(m?' = '+m:'')+'</dd><dt>Note</dt><dd>'+(m===0?'Romans had no numeral for zero; N for nulla was used later.':h===4?(F==='IIII'?'IIII is the traditional watchmaker form.':'IV is the standard modern form.'):'Smaller before larger means subtract.')+'</dd>';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('rc-h')){['rc-h','rc-m'].forEach(function(i){$(i).addEventListener('input',rc);});grp('rc-f',function(v){F=v;},rc);$('rc-now').addEventListener('click',function(){var d=new Date();$('rc-h').value=(d.getHours()%12)||12;$('rc-m').value=d.getMinutes();rc();});rc();}
var CX={date:['Date','A window shows the day of the month.',30],moon:['Moon phase','A moving disc follows the lunar month.',40],chrono:['Chronograph','Pushers start, stop and reset a stopwatch.',250],gmt:['Second time zone','An extra hand tracks another city.',35],power:['Power reserve','A gauge shows energy left in the mainspring.',30],small:['Small seconds','Seconds run on their own sub dial.',5]};var ON={date:1,small:1};
function cx(){var g='<circle cx="140" cy="140" r="128" fill="#F8F3E7" stroke="#D4A84B" stroke-width="6"/><circle cx="140" cy="140" r="116" fill="none" stroke="#2A1840" stroke-width=".8"/>';for(var i=0;i<12;i++)g+='<path d="M140 30v'+(i%3?8:14)+'" stroke="#2A1840" stroke-width="'+(i%3?2:3)+'" transform="rotate('+(i*30)+' 140 140)"/>';
 if(ON.small)g+='<circle cx="140" cy="200" r="24" fill="none" stroke="#D4A84B" stroke-width="1.5"/><path d="M140 200v-18" stroke="#9B1B30" stroke-width="1.5"/>';
 if(ON.chrono){g+='<circle cx="88" cy="140" r="24" fill="none" stroke="#D4A84B" stroke-width="1.5"/><circle cx="192" cy="140" r="24" fill="none" stroke="#D4A84B" stroke-width="1.5"/><path d="M88 140l10-14M192 140l-6 18" stroke="#2A1840" stroke-width="1.5"/><rect x="262" y="70" width="14" height="10" rx="2" fill="#D4A84B" transform="rotate(30 269 75)"/><rect x="262" y="200" width="14" height="10" rx="2" fill="#D4A84B" transform="rotate(-30 269 205)"/>';}
 if(ON.date)g+='<rect x="'+(ON.chrono?178:200)+'" y="'+(ON.chrono?178:131)+'" width="28" height="18" fill="#fff" stroke="#2A1840"/><text x="'+(ON.chrono?192:214)+'" y="'+(ON.chrono?191:144)+'" text-anchor="middle" font-size="12" fill="#2A1840" font-family="sans-serif">'+new Date().getDate()+'</text>';
 if(ON.moon)g+='<path d="M110 92a30 30 0 0 1 60 0z" fill="#2A1840"/><circle cx="132" cy="84" r="9" fill="#EBCF8A"/><circle cx="154" cy="80" r="3" fill="#F8F3E7"/>';
 if(ON.power)g+='<path d="M72 96a80 80 0 0 1 30-36" stroke="#D4A84B" stroke-width="5" fill="none"/><path d="M86 78l8 8" stroke="#9B1B30" stroke-width="2"/>';
 g+='<path d="M140 140V68" stroke="#2A1840" stroke-width="5" stroke-linecap="round" transform="rotate(305 140 140)"/><path d="M140 140V44" stroke="#2A1840" stroke-width="3" stroke-linecap="round" transform="rotate(60 140 140)"/>';if(ON.gmt)g+='<path d="M140 140V50" stroke="#9B1B30" stroke-width="2.5" transform="rotate(200 140 140)"/><path d="M134 54l6-10 6 10z" fill="#9B1B30" transform="rotate(200 140 140)"/>';g+='<circle cx="140" cy="140" r="6" fill="#D4A84B"/>';
 $('cx-svg').innerHTML=g;var keys=Object.keys(CX).filter(function(k){return ON[k];}),p=keys.reduce(function(a,k){return a+CX[k][2];},0);$('cx-p').textContent=p?'+ '+p:'0';
 $('cx-l').innerHTML=keys.length?keys.map(function(k,i){return '<li style="animation-delay:'+(i*60)+'ms"><b>'+CX[k][0]+'</b>'+CX[k][1]+'</li>';}).join(''):'<li><b>Time only</b>A pure, three hand dial: hours, minutes and seconds.</li>';}
if($('cx-svg')){[].slice.call(document.querySelectorAll('#cx-c button')).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');ON[b.dataset.v]=b.classList.contains('on')?1:0;cx();});});cx();}
})();
