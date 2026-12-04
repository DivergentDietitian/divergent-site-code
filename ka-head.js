/* ka-head.js: Mixo site Head Scripts blocks, moved here Dec 1, 2026 so Mixo stops copying them 3x into every page.
   Same code, same order (it loads right after ka-site.js). Each block is wrapped in try/catch so one error can't stop the rest.
   Add new site-wide blocks at the end; bump the commit id in the Mixo head box. Backup of the box: backup/mixo-head-scripts-2026-12-01.html */
/* ---- H01 (function(){var S=["adhd-forgetting-to-eat","why-is-it-so-ha [93cc5087a6e9] ---- */
try{

(function(){var S=["adhd-forgetting-to-eat","why-is-it-so-hard-to-feed-myself","adhd-easy-meals","arfid-safe-foods","safe-food-discontinued","mcas-diet","best-foods-for-pots","pots-breakfast-nausea"];
var m=location.pathname.match(/^\/blog\/([^\/?#]+)/);if(!m||S.indexOf(m[1])<0)return;var slug=m[1];
function go(n){if(document.getElementById("ka-fridge-line"))return;var hs=document.querySelectorAll("main h2, article h2");if(hs.length<2){if(n<20)setTimeout(function(){go(n+1)},250);return;}
var p=document.createElement("p");p.id="ka-fridge-line";p.style.cssText="margin:1.25rem 0;font-weight:500;";
var a=document.createElement("a");a.href="https://payhip.com/b/wTCMq?utm_source=blog&utm_medium=site&utm_campaign=fridge-kit-launch&utm_content="+slug;a.textContent="See the Low-Spoon Fridge Kit ($14) →";a.style.cssText="color:#047857;text-decoration:underline;";
p.appendChild(document.createTextNode("Food getting lost in the fridge? "));p.appendChild(a);hs[1].parentNode.insertBefore(p,hs[1]);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){go(0)});else go(0);})();

}catch(e){console.warn('KA head H01',e)}
/* ---- H02 (function(){try{ var PROD={'5IFCE':'start-with-one','2vSKl': [2690b44c256d] ---- */
try{
(function(){try{
var PROD={'5IFCE':'start-with-one','2vSKl':'wheel-kit','wTCMq':'fridge-kit','4Nxsj':'fridge-kit-clinician','4sMtL':'low-spoon-roadmap'};
var path=location.pathname.replace(/\/+$/,'')||'/';
var MED=path=='/'?'home':path.indexOf('/blog/')==0?'blog-'+path.slice(6).replace(/\//g,'-'):path.slice(1).replace(/\//g,'-');
function slug(s){return (s||'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)}
function spot(a){if(a.closest('#ka-wbbox'))return 'product-box';if(a.closest('#ka-door-clin-cards'))return 'clinicians';
var d=a.closest('details');if(d){var s=d.querySelector('summary');if(s)return slug(s.textContent)}
var e=a.closest('[id]');if(e&&!/^(main-content|content|hero|__next|app)$/.test(e.id))return slug(e.id.replace(/^ka-(rs-|hm-|fgd-|home-)?/,''));
var x=a;while(x&&x.parentElement&&!/prose/.test(x.parentElement.className||''))x=x.parentElement;
if(x&&x.parentElement){var y=x;while(y=y.previousElementSibling){if(/^H[23]$/.test(y.tagName))return slug(y.textContent)}}
return e&&e.id=='hero'?'hero':'page'}
function camp(u){var h=u.hostname,p=u.pathname;
if(/wellresourced\.com$/.test(h))return /\/vendor\//.test(p)?'store':/neurodivergent-nutrition-starter-kit/.test(p)?'nd-starter-kit':null;
var m=p.match(/^\/b\/([A-Za-z0-9]+)/);var code=m?m[1]:u.searchParams.get('link');
if(code)return PROD[code]||null;
if(/^\/TheDivergentDietitian/i.test(p))return 'store';return null}
function fix(a){if(!a||!a.href||a.dataset.kaBl=='1')return;var u;try{u=new URL(a.dataset.kaOrig||a.href)}catch(e){return}
if(!/(^|\.)payhip\.com$|(^|\.)wellresourced\.com$/.test(u.hostname))return;
var q=u.searchParams,oldM=q.get('utm_medium')||'',c=camp(u)||q.get('utm_campaign');
var ct=q.get('utm_content');
if(!ct||/^(resources-card|start-with-one|wheel)$/.test(ct)){var pre=MED+'-',sx=oldM.indexOf(pre)==0?oldM.slice(pre.length):'';ct=sx&&!/^(page|site|section)$/.test(sx)?sx:spot(a)}
q.set('utm_source','website');q.set('utm_medium',MED);if(c)q.set('utm_campaign',c);q.set('utm_content',ct);
if(!a.dataset.kaOrig)a.dataset.kaOrig=a.href;a.href=u.toString();a.dataset.kaBl='1'}
function all(){[].forEach.call(document.querySelectorAll('a[href*="payhip.com"],a[href*="wellresourced.com"]'),fix)}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a');if(a){a.dataset.kaBl='';fix(a)}},true);
var n=0,t=setInterval(function(){all();if(++n>30)clearInterval(t)},700);
document.addEventListener('DOMContentLoaded',all);
var UPD={'/insurance':'November 27, 2026','/reviews':'November 29, 2026','/gi-dietitian':'November 29, 2026','/free-guides-download':'November 27, 2026','/resources':'November 28, 2026','/services':'November 27, 2026','/':'November 29, 2026','/workbook':'November 28, 2026','/work-with-me':'November 28, 2026','/about':'November 28, 2026','/for-providers':'November 28, 2026','/autism-dietitian':'November 29, 2026','/neurodivergent-dietitian':'November 29, 2026','/arfid-dietitian':'November 29, 2026','/eating-disorder-dietitian':'November 29, 2026','/pots-eds-mcas-dietitian':'November 29, 2026','/lgbtq-dietitian':'November 29, 2026','/dietitian-faq':'November 30, 2026','/contact':'November 28, 2026','/arfid-self-check':'November 29, 2026','/next-step':'November 28, 2026','/how-booking-works':'November 28, 2026','/adhd-eating-self-check':'November 29, 2026','/accessibility':'November 27, 2026','/first-session':'November 28, 2026','/refresh':'November 27, 2026','/free-guides':'November 28, 2026','/privacy-policy':'November 29, 2026','/how-i-write':'November 29, 2026','/terms':'November 27, 2026'};
var UPDD=UPD[path];if(UPDD){var k=0,u2=setInterval(function(){var p=document.querySelector('.ka-updated');if(p&&p.textContent.indexOf(UPDD)<0){p.textContent=p.textContent.replace(/[A-Z][a-z]+ \d{1,2}, \d{4}/,UPDD)}if(++k>40)clearInterval(u2)},500)}
}catch(e){console.warn('KA buy links',e)}})();
}catch(e){console.warn('KA head H02',e)}
/* ---- H03 (function(){function go(){var ps=[].slice.call(document.quer [e75c4ebb7572] ---- */
try{
(function(){function go(){var ps=[].slice.call(document.querySelectorAll('.ka-dd-panel')).filter(function(p){return p.querySelector('a[href="/about"]')&&!p.querySelector('a[href="/work-with-me"]')});ps.forEach(function(p){var a=document.createElement('a');a.href='/work-with-me';a.textContent='Work With Me';if(location.pathname.replace(/\/+$/,'')=='/work-with-me')a.setAttribute('aria-current','page');var c=p.querySelector('a[href="/contact"]');p.insertBefore(a,c||null)});return document.querySelector('.ka-dd-panel a[href="/work-with-me"]')}var n=0,t=setInterval(function(){go();if(++n>40)clearInterval(t)},300);})();
}catch(e){console.warn('KA head H03',e)}
/* ---- H04 (function(){try{function ok(a){return /free-fit-call/.test(a [32aa9b526905] ---- */
try{
(function(){try{function ok(a){return /free-fit-call/.test(a.href)&&!a.closest('header,nav,footer,#ka-sticky,.ka-dd-panel')&&a.offsetParent!==null&&!a.closest('.ka-dup-hid')}function Y(a){return a.getBoundingClientRect().top+window.scrollY}function txt(e){return (e.textContent||'').replace(/\s/g,'')}function hide(a){var t=txt(a);a.classList.add('ka-dup-hid');a.style.setProperty('display','none','important');a.setAttribute('aria-hidden','true');a.tabIndex=-1;var p=a.parentElement;for(var i=0;i<2&&p&&p.id!=='main-content';i++){if(txt(p)===t&&!p.querySelector('img,iframe,form,svg:not(a svg)')){p.classList.add('ka-dup-hid');p.style.setProperty('display','none','important');p=p.parentElement}else break}}function run(){var m=document.getElementById('main-content');if(!m)return;var L=[].slice.call(m.querySelectorAll('a[href*="free-fit-call"]')).filter(ok).map(function(a){return{a:a,y:Y(a),nb:!!a.closest('#ka-nobook')}}).sort(function(p,q){return p.y-q.y});for(var i=1;i<L.length;i++){var A=L[i-1],B=L[i];if(B.y-A.y>450)continue;if(A.nb&&!B.nb){hide(B.a);L[i]=A}else if(B.nb&&!A.nb){hide(A.a)}else{hide(B.a);L[i]=A}}}var n=0,t=setInterval(function(){run();if(++n>25)clearInterval(t)},700)}catch(e){console.warn('KA one fit call',e)}})();
}catch(e){console.warn('KA head H04',e)}
/* ---- H05 (function(){try{if(!/^\/insurance\/?$/.test(location.pathnam [4342640a8e8b] ---- */
try{
(function(){try{if(!/^\/insurance\/?$/.test(location.pathname))return;function fix(d){if(d.style.marginLeft!=="0px"||d.style.marginRight!=="0px"||d.style.width!=="auto"){d.style.setProperty("margin-left","0px","important");d.style.setProperty("margin-right","0px","important");d.style.setProperty("width","auto","important")}}function all(){[].forEach.call(document.querySelectorAll("#main-content .ins-wrap>details.ka-fold"),function(d){fix(d);if(!d.__kaObs){d.__kaObs=1;new MutationObserver(function(){fix(d)}).observe(d,{attributes:true,attributeFilter:["style"]})}})}all();setInterval(all,2000)}catch(e){console.warn("KA ins fold align",e)}})();
}catch(e){console.warn('KA head H05',e)}
/* ---- H06 (function(){try{function m(){var w=document.getElementById(" [3a02dc87a6cf] ---- */
try{
(function(){try{function m(){var w=document.getElementById("ka-wbs");if(!w)return false;if(w.classList.contains("ka-wbs-in"))return true;var n=w.nextElementSibling,box=null;for(var k=0;k<3&&n&&!box;k++){var l=[n].concat([].slice.call(n.querySelectorAll("*")));for(var i=0;i<l.length;i++){var cs=getComputedStyle(l[i]),c=cs.backgroundColor.match(/[\d.]+/g),bg=c&&!(c[3]!==undefined&&+c[3]===0),bd=parseFloat(cs.borderTopWidth)>0&&cs.borderTopStyle!=="none";var r=l[i].getBoundingClientRect();if((bg||bd)&&r.height>80&&r.width>260&&cs.position!=="absolute"&&cs.position!=="fixed"&&!l[i].closest(".absolute")&&l[i].querySelector("a[href]")){box=l[i];break}}n=n.nextElementSibling}if(!box)return false;var mm=(getComputedStyle(box).backgroundColor.match(/\d+/g)||[255,255,255]).map(Number);var dark=mm[0]+mm[1]+mm[2]<420;["max-width","width","margin-left","margin-right"].forEach(function(p){w.style.removeProperty(p)});w.classList.add("ka-wbs-in");if(dark)w.classList.add("ka-wbs-dark");var host=box;var kids=[].slice.call(box.children).filter(function(e){return getComputedStyle(e).position!=="absolute"});if(kids.length===1&&kids[0].children.length)host=kids[0];host.appendChild(w);return true}var n=0,t=setInterval(function(){if(m()||++n>30)clearInterval(t)},500)}catch(e){console.warn("KA wbs merge",e)}})();
}catch(e){console.warn('KA head H06',e)}
/* ---- H07 (function(){try{function go(){var c=document.querySelector(" [f1c9a768c265] ---- */
try{
(function(){try{function go(){var c=document.querySelector(".ka-fcard");if(!c)return false;if(c.querySelector(".ka-fcard-cta"))return true;var L=[].slice.call(document.querySelectorAll('a[href*="free-fit-call"]')).filter(function(a){return !a.closest("#main-content,header,nav,#ka-sticky,.ka-dd-panel,.ka-fcard")&&(c.compareDocumentPosition(a)&4)});var a=L[0];if(!a)return false;var box=a.parentElement;var d=document.createElement("div");d.className="ka-fcard-cta";d.appendChild(a);c.appendChild(d);if(box&&!box.textContent.trim()&&!box.querySelector("img,iframe,form"))box.style.setProperty("display","none","important");return true}var n=0,t=setInterval(function(){if(go()||++n>40)clearInterval(t)},400)}catch(e){console.warn("KA footer card button",e)}})();
}catch(e){console.warn('KA head H07',e)}
/* ---- H08 (function(){try{function m(){[].forEach.call(document.queryS [c3a603c417ec] ---- */
try{
(function(){try{function m(){[].forEach.call(document.querySelectorAll("#main-content p"),function(p){var t=(p.textContent||"").replace(/^\s+/,"");if(!p.classList.contains("ka-qp")&&/^["\u201c]/.test(t)&&t.length>20)p.classList.add("ka-qp");if(!p.classList.contains("ka-fg")&&/^\W*Free guides?\s*:/i.test(t)&&p.querySelector("a"))p.classList.add("ka-fg")})}m();var n=0,t=setInterval(function(){m();if(++n>25)clearInterval(t)},600)}catch(e){console.warn("KA quotes+fg",e)}})();
}catch(e){console.warn('KA head H08',e)}
/* ---- H09 (function(){function rtb(){var m=document.getElementById("ma [21802da3e005] ---- */
try{
(function(){function rtb(){var m=document.getElementById("main-content");if(!m)return;
[].forEach.call(m.querySelectorAll(".ka-gift-txt"),function(g){if(/not ready to book/i.test(g.textContent)&&!g.dataset.kaRtb){var e=g.querySelector(".ka-emo");g.textContent="";if(e)g.appendChild(e);g.appendChild(document.createTextNode("Free low-spoon guides, made for adults."));g.dataset.kaRtb="1"}});
[].forEach.call(m.querySelectorAll("p"),function(p){if(p.dataset.kaRtb||p.closest("#ka-wbs,.ka-gift-txt"))return;var w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/Not ready to book( yet)?\?\s*/i.test(n.nodeValue)){n.nodeValue=n.nodeValue.replace(/Not ready to book( yet)?\?\s*/i,"");n.nodeValue=n.nodeValue.replace(/^(\s*)([a-z])/,function(a,s,c){return s+c.toUpperCase()});p.dataset.kaRtb="1";break}}});
[].forEach.call(m.querySelectorAll("p"),function(p){if(/^2-minute form/.test(p.textContent.trim()))p.classList.add("ka-ref-note")});
if(/^\/how-booking-works\/?$/.test(location.pathname)){var r=[].slice.call(m.querySelectorAll("p")).filter(function(p){return /^Ready when you are\. No pressure/.test(p.textContent.trim())})[0];if(r&&!r.dataset.kaRtbHid){var els=[r];var x=r.nextElementSibling;for(var i=0;i<3&&x;i++){if(/Pick a time, add your insurance/.test(x.textContent)||(x.querySelector&&x.querySelector('a[href*="nourish"]')&&x.textContent.trim().length<60)){els.push(x)}x=x.nextElementSibling}els.forEach(function(e){e.style.setProperty("display","none","important")});r.dataset.kaRtbHid="1"}}}
var t=0,iv=setInterval(function(){rtb();if(++t>30)clearInterval(iv)},600);document.addEventListener("DOMContentLoaded",rtb)})();
}catch(e){console.warn('KA head H09',e)}
/* ---- H10 (function(){function sf(){[].forEach.call(document.querySele [3dbef7a09ade] ---- */
try{
(function(){function sf(){[].forEach.call(document.querySelectorAll('.sender-form-field iframe'),function(f){var d;try{d=f.contentDocument}catch(e){return}if(!d||!d.body)return;var fm=d.querySelector('form.sender-form-box');if(!fm)return;if(!d.getElementById('ka-sf-in')){var s=d.createElement('style');s.id='ka-sf-in';s.textContent='.sender-form-title{display:none!important}';d.head.appendChild(s)}var h=Math.ceil(fm.getBoundingClientRect().height)+2;if(h>60&&Math.abs(parseFloat(f.style.height)-h)>1)f.style.setProperty('height',h+'px','important');var w=f.closest('.sender-form-field');var b=w;while(b&&b.parentElement&&!b.previousElementSibling)b=b.parentElement;var p=b&&b.previousElementSibling;if(p&&p.tagName==='P'&&/^About once a month/.test(p.textContent.trim()))p.style.setProperty('display','none','important')})}
var t=0,iv=setInterval(function(){sf();if(++t>60)clearInterval(iv)},750);window.addEventListener('resize',function(){setTimeout(sf,300)})})();
}catch(e){console.warn('KA head H10',e)}
/* ---- H11 (function(){var H='hello@thedivergentdietitian.com',P='https [3dea30314e7a] ---- */
try{
(function(){var H='hello@thedivergentdietitian.com',P='https://payhip.com/TheDivergentDietitian';
function dec(h){var k=parseInt(h.substr(0,2),16),s='';for(var i=2;i<h.length;i+=2)s+=String.fromCharCode(parseInt(h.substr(i,2),16)^k);return s}
function run(){if(!document.body)return;var N=/kaitlyn\.ashner@usenourish\.com/gi;
[].forEach.call(document.querySelectorAll('a[href]'),function(a){var h=a.getAttribute('href');if(/email-protection#/.test(h)){if(/usenourish/i.test(dec(h.split('#')[1])))a.setAttribute('href','mailto:'+H)}else if(/usenourish\.com/i.test(h)&&/mailto:/i.test(h)){a.setAttribute('href','mailto:'+H)}});
[].forEach.call(document.querySelectorAll('.__cf_email__[data-cfemail]'),function(s){if(/usenourish/i.test(dec(s.getAttribute('data-cfemail'))))s.replaceWith(document.createTextNode(H))});
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/ashner@usenourish/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(N,H)}
[].forEach.call(document.querySelectorAll('img[alt*="usenourish"]'),function(i){i.alt=i.alt.replace(N,H)});
[].forEach.call(document.querySelectorAll('a[href*="wellresourced.com"]'),function(a){if(a.dataset.kaWr)return;var pg=(location.pathname.replace(/\//g,'')||'home');a.setAttribute('href',P+'?utm_source=website&utm_medium='+pg+'&utm_campaign=store&utm_content=clinician-resources');a.dataset.kaWr='1';var tw=document.createTreeWalker(a,NodeFilter.SHOW_TEXT),x;while(x=tw.nextNode()){x.nodeValue=x.nodeValue.replace(/Well Resourced shop/i,'Payhip store')}})}
var t=0,iv=setInterval(function(){run();if(++t>40)clearInterval(iv)},600);document.addEventListener('DOMContentLoaded',run)})();
}catch(e){console.warn('KA head H11',e)}
/* ---- H12 (function(){if(!/^\/resources\/?$/.test(location.pathname))r [d71871e58031] ---- */
try{
(function(){if(!/^\/resources\/?$/.test(location.pathname))return;function sk(){var m=document.getElementById('main-content');if(!m)return;var hide=function(e){if(e)e.style.setProperty('display','none','important')};
[].forEach.call(m.querySelectorAll('.ka-card'),function(c){if(/Neurodivergent Nutrition Starter Kit/.test(c.textContent)){var g=c.parentElement;hide(g&&g.classList.contains('ka-grid')&&g.children.length===1?g:c)}});
[].forEach.call(m.querySelectorAll('p'),function(p){var t=p.textContent.trim();if(/^The bundle: save \$/.test(t)||/Starter Kit puts five handouts together/.test(t))hide(p)});
[].forEach.call(m.querySelectorAll('li'),function(li){var s=li.querySelector('summary,strong');if(s&&/^I bought on Well Resourced/.test(s.textContent.trim()))hide(li)})}
var t=0,iv=setInterval(function(){sk();if(++t>40)clearInterval(iv)},600)})();
}catch(e){console.warn('KA head H12',e)}
/* ---- H13 (function(){if(!/^\/reviews\/?$/.test(location.pathname))ret [9105b6b092f5] ---- */
try{
(function(){if(!/^\/reviews\/?$/.test(location.pathname))return;function c(){var p=[].slice.call(document.querySelectorAll('#main-content p')).filter(function(p){return /^Real words from verified Nourish Clients/.test(p.textContent.trim())})[0];if(!p)return;var pr=p.parentElement;pr.style.setProperty('text-align','center','important');p.style.setProperty('margin-left','auto','important');p.style.setProperty('margin-right','auto','important');var b=pr.nextElementSibling;if(b){b.style.setProperty('text-align','center','important');b.style.setProperty('display','flex','important');b.style.setProperty('justify-content','center','important')}}
var t=0,iv=setInterval(function(){c();if(++t>30)clearInterval(iv)},600)})();
}catch(e){console.warn('KA head H13',e)}
/* ---- H14 (function(){ var K='kaReadSet',root=document.documentElement [3abba10f65dc] ---- */
try{
(function(){
var K='kaReadSet',root=document.documentElement,st={size:0,font:0,space:0,calm:0,low:0};
try{var v=JSON.parse(localStorage.getItem(K)||'{}');st.size=+v.size||0;st.font=+v.font||0;st.space=v.space?1:0;st.calm=v.calm?1:0;st.low=v.low?1:0}catch(e){}
function addLink(id,href){if(!document.getElementById(id)){var l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href=href;document.head.appendChild(l)}}
function apply(){root.classList.toggle('ka-rs-s1',st.size===1);root.classList.toggle('ka-rs-s2',st.size===2);root.classList.toggle('ka-rs-font',st.font===1);root.classList.toggle('ka-rs-od',st.font===2);root.classList.toggle('ka-rs-space',!!st.space);root.classList.toggle('ka-rs-calm',!!st.calm);root.classList.toggle('ka-rs-low',!!st.low);loMark();
if(st.font===1)addLink('ka-rs-fontlink','https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap');
if(st.font===2){addLink('ka-rs-od4','https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic@5/400.css');addLink('ka-rs-od7','https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic@5/700.css');addLink('ka-rs-od4i','https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic@5/400-italic.css')}
document.querySelectorAll('.ka-rs [data-k]').forEach(function(b){var k=b.getAttribute('data-k'),val=+b.getAttribute('data-v');b.setAttribute('aria-pressed',String(st[k]===val))})}
function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}apply()}
apply();
var EX=':not(.ka-emo):not([class*="icon"]):not(i)';
var CSS='html.ka-rs-s1 body>*:not(.ka-rs-fixed){zoom:1.15}html.ka-rs-s2 body>*:not(.ka-rs-fixed){zoom:1.3}'+
'html.ka-rs-font body,html.ka-rs-font body *'+EX+'{font-family:"Atkinson Hyperlegible",Verdana,sans-serif!important}'+
'html.ka-rs-od body,html.ka-rs-od body *'+EX+'{font-family:"OpenDyslexic",Verdana,sans-serif!important}'+
'html.ka-rs-space body #main-content p,html.ka-rs-space body #main-content li,html.ka-rs-space body #main-content dd,html.ka-rs-space body #main-content td,html.ka-rs-space body #main-content summary{line-height:1.95!important;letter-spacing:.03em!important;word-spacing:.1em!important}'+
'html.ka-rs-calm *,html.ka-rs-calm *::before,html.ka-rs-calm *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}html.ka-rs-calm a:hover,html.ka-rs-calm button:hover,html.ka-rs-calm [class*="hover:scale"]:hover{transform:none!important}html.ka-rs-calm svg:has(pattern),html.ka-rs-calm .bg-accent-400\\/5{display:none!important}'+
'html.ka-rs-low [data-ka-lo],html.ka-rs-low body #main-content#main-content [data-ka-lo][data-ka-lo]{display:none!important}html.ka-rs-low .ka-start-grid{grid-template-columns:minmax(0,1fr)!important}html.ka-rs-low body #main-content#main-content .ka-start .ka-start-r,html.ka-rs-low body #main-content#main-content .ka-start .ka-find{display:none!important}html.ka-rs-low .ka-start-grid{grid-template-columns:minmax(0,1fr)!important}.ka-lo-note{display:none}html.ka-rs-low .ka-lo-note{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:#fff;border:1px solid #a7f3d0;border-left:5px solid #047857;border-radius:14px;padding:14px 18px;margin:16px auto;max-width:720px;box-sizing:border-box;font-size:16px;line-height:1.5;color:#064e3b}.ka-lo-note button{font:inherit;font-weight:700;font-size:15px;cursor:pointer;background:#fff;color:#047857;border:2px solid #047857;border-radius:999px;padding:6px 14px}.ka-lo-note .ka-lo-book{display:inline-flex;align-items:center;background:#047857;color:#fff!important;-webkit-text-fill-color:#fff;font-weight:700;font-size:15px;border-radius:10px;padding:8px 16px;text-decoration:none!important}.ka-lo-note .ka-lo-book:focus-visible,.ka-lo-note button:focus-visible{outline:3px solid #064e3b;outline-offset:2px}'+
'.ka-rs{color:#064e3b;text-align:left}.ka-rs-box{background:#fff;border:1px solid #a7f3d0;border-radius:18px;padding:20px 22px;margin:18px 0;max-width:720px;box-sizing:border-box}'+
'.ka-rs .ka-rs-h{font-size:20px!important;line-height:1.3!important;font-weight:700!important;margin:0 0 4px!important;color:#064e3b!important;padding-right:44px}'+
'.ka-rs .ka-rs-note{font-size:15px!important;line-height:1.5!important;margin:0 0 16px!important;color:#065f46!important}'+
'.ka-rs .ka-rs-g{margin:0 0 16px;padding:0;border:0}.ka-rs .ka-rs-lbl{display:block;font-weight:700;font-size:16px!important;line-height:1.3;margin:0 0 8px;color:#064e3b}'+
'.ka-rs .ka-rs-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:8px}'+
'.ka-rs .ka-rs-g-font .ka-rs-opts{grid-template-columns:1fr}'+
'.ka-rs button{font-size:16px!important;line-height:1.2!important;font-weight:700!important;cursor:pointer;background:#fff;color:#047857;border:2px solid #047857;border-radius:12px;padding:10px 8px;min-height:46px;width:100%;text-align:center;letter-spacing:0!important;word-spacing:0!important}'+
'.ka-rs button[aria-pressed="true"]{background:#047857;color:#fff}.ka-rs button[aria-pressed="true"]::before{content:"\\2713\\00A0"}'+
'.ka-rs button:hover{background:#ecfdf5}.ka-rs button[aria-pressed="true"]:hover{background:#065f46}'+
'.ka-rs button:focus{outline:none}.ka-rs button:focus-visible,#ka-rs-fab:focus-visible{outline:3px solid #064e3b!important;outline-offset:2px}'+
'.ka-rs .ka-rs-foot{border-top:1px solid #d1fae5;padding-top:14px;margin-top:4px}.ka-rs .ka-rs-reset{border-color:#a7f3d0;color:#065f46;font-weight:600!important}'+
'#ka-rs-fab{position:fixed;right:16px;bottom:16px;z-index:9998;width:54px;height:54px;border-radius:50%;background:#047857;color:#fff;border:2px solid #fff;box-shadow:0 6px 18px rgba(4,120,87,.35);font:700 20px/1 "Fira Sans",sans-serif;cursor:pointer;padding:0}'+
'#ka-rs-pop{position:fixed;right:16px;bottom:82px;z-index:9999;width:min(400px,calc(100vw - 32px));max-height:calc(100vh - 110px);overflow:auto;box-shadow:0 12px 32px rgba(6,78,59,.2);margin:0}#ka-rs-pop[hidden]{display:none}'+
'#ka-rs-pop .ka-rs-x{position:absolute;top:14px;right:14px;width:38px;min-height:38px;height:38px;padding:0;border-radius:50%;border-color:#a7f3d0;font-size:18px!important}#ka-rs-pop .ka-rs-x::before{content:none!important}'+
'@media print{#ka-rs-fab,#ka-rs-pop{display:none!important}}';
var uid=0;function group(label,k,opts){var id='ka-rs-l'+(++uid);return '<div class="ka-rs-g ka-rs-g-'+k+'" role="group" aria-labelledby="'+id+'"><span class="ka-rs-lbl" id="'+id+'">'+label+'</span><div class="ka-rs-opts">'+opts.map(function(o,i){return '<button type="button" data-k="'+k+'" data-v="'+i+'">'+o+'</button>'}).join('')+'</div></div>'}
function panel(id,closable){var d=document.createElement('div');d.className='ka-rs ka-rs-box';if(id)d.id=id;d.setAttribute('role','region');d.setAttribute('aria-label','Reading settings');
d.innerHTML=(closable?'<button type="button" class="ka-rs-x" aria-label="Close reading settings">✕</button>':'')+'<p class="ka-rs-h">Reading settings</p><p class="ka-rs-note">Saved on this device. Works on every page.</p>'+
group('Text size','size',['Normal','Larger','Largest'])+group('Font','font',['Standard','Easy-read','OpenDyslexic'])+group('Spacing','space',['Normal','Extra'])+group('Calm mode (less motion)','calm',['Off','On'])+group('Low-spoon view (short version)','low',['Off','On'])+
'<div class="ka-rs-foot"><button type="button" class="ka-rs-reset">Reset to normal</button></div>';
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.classList.contains('ka-rs-reset')){st={size:0,font:0,space:0,calm:0,low:0};save();return}if(b.classList.contains('ka-rs-x')){close();return}var k=b.getAttribute('data-k');if(k){st[k]=+b.getAttribute('data-v');save()}});return d}
function loMark(){var m=document.getElementById('main-content');if(!m)return;[].forEach.call(document.querySelectorAll('[data-ka-lo]'),function(e){e.removeAttribute('data-ka-lo')});var start=m.querySelector('.ka-start');if(!start)return;var note=document.getElementById('ka-lo-note');if(!note){note=document.createElement('p');note.id='ka-lo-note';note.className='ka-lo-note';note.setAttribute('role','status');note.innerHTML='<span>\uD83E\uDD44 <strong>Low-spoon view is on.</strong> You are seeing the short version of this page.</span><button type="button">Show the full page</button>';note.querySelector('button').addEventListener('click',function(){st.low=0;save()});if(!document.getElementById('cta')){var hb=document.querySelector('#hero a[href*="signup.nourish.com"]');if(hb){var b2=document.createElement('a');b2.href=hb.href;b2.target='_blank';b2.rel='noopener';b2.className='ka-lo-book';b2.innerHTML='See times + check coverage<span class="ka-sr2"> (opens in new tab)</span>';note.appendChild(b2)}}start.parentNode.insertBefore(note,start.nextSibling)}if(!st.low)return;var keep=[start,note];['#hero','#cta'].forEach(function(s){var e=document.querySelector(s);if(e&&m.contains(e))keep.push(e)});keep.forEach(function(k){var e=k;while(e&&e!==m){var p=e.parentElement;if(!p)break;[].forEach.call(p.children,function(c){if(c.tagName==='SCRIPT'||c.tagName==='STYLE')return;for(var i=0;i<keep.length;i++){if(c===keep[i]||c.contains(keep[i]))return}c.setAttribute('data-ka-lo','1')});e=p}});[].forEach.call(start.querySelectorAll('a[href^="#"]'),function(a){var b=a;while(b.parentElement&&b.parentElement!==start&&!b.parentElement.classList.contains('ka-start-grid'))b=b.parentElement;if(b!==start)b.setAttribute('data-ka-lo','1')})}
var fab,pop;function close(){if(pop){pop.hidden=true;fab.setAttribute('aria-expanded','false');fab.focus()}}
function init(){if(!document.getElementById('ka-rs-css')){var s=document.createElement('style');s.id='ka-rs-css';s.textContent=CSS;document.head.appendChild(s)}
if(!document.getElementById('ka-rs-fab')){fab=document.createElement('button');fab.id='ka-rs-fab';fab.className='ka-rs-fixed';fab.type='button';fab.textContent='Aa';fab.setAttribute('aria-label','Reading settings: text size, font and spacing');fab.setAttribute('aria-expanded','false');fab.setAttribute('aria-controls','ka-rs-pop');
pop=panel('ka-rs-pop',true);pop.classList.add('ka-rs-fixed');pop.hidden=true;document.body.appendChild(pop);document.body.appendChild(fab);
fab.addEventListener('click',function(e){var o=pop.hidden;pop.hidden=!o;fab.setAttribute('aria-expanded',String(o));if(o&&e.detail===0){var f=pop.querySelector('[data-k]');f&&f.focus()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop&&!pop.hidden)close()})}
var pth=location.pathname;if((pth==='/accessibility'||pth==='/accessibility/')&&!document.getElementById('ka-rs-inline')){var h=[].slice.call(document.querySelectorAll('#main-content h2')).filter(function(x){return /Accessibility on This Website/i.test(x.textContent)})[0];if(h){var p=panel('ka-rs-inline',false);var anchor=h;var nx=h.nextElementSibling;if(nx&&nx.tagName==='P')anchor=nx;anchor.parentNode.insertBefore(p,anchor.nextSibling)}}
apply();setTimeout(loMark,1500);setTimeout(loMark,4000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,300)});else setTimeout(init,300);
})();
}catch(e){console.warn('KA head H14',e)}
/* ---- H15 (function(){function go(){ if(!document.getElementById('ka-a [9b5926732c1e] ---- */
try{
(function(){function go(){
if(!document.getElementById('ka-a11yx-css')){var s=document.createElement('style');s.id='ka-a11yx-css';s.textContent='.ka-sr2{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}#ka-skip2{position:absolute;left:12px;top:-80px;z-index:10000;background:#047857;color:#fff!important;padding:10px 16px;border-radius:10px;font-weight:700;text-decoration:none}#ka-skip2:focus{top:12px;outline:3px solid #064e3b;outline-offset:2px}html body .ka-fcard-tag{font-size:15px!important}';document.head.appendChild(s)}
if(!document.querySelector('a[href="#main-content"],a[href="#main"],.skip-link,#ka-skip2')){var m=document.getElementById('main-content')||document.querySelector('main,article,[role=main]');if(m){if(!m.id)m.id='ka-main';if(!m.hasAttribute('tabindex'))m.setAttribute('tabindex','-1');var a=document.createElement('a');a.id='ka-skip2';a.href='#'+m.id;a.textContent='Skip to main content';document.body.insertBefore(a,document.body.firstChild)}}
document.querySelectorAll('a[target="_blank"]').forEach(function(a){if(a.getAttribute('data-ka-nt2'))return;a.setAttribute('data-ka-nt2','1');var lbl=a.getAttribute('aria-label')||'';if(/new tab/i.test(a.textContent+' '+lbl))return;if(lbl){a.setAttribute('aria-label',lbl+' (opens in new tab)')}else{var sp=document.createElement('span');sp.className='ka-sr2';sp.textContent=' (opens in new tab)';a.appendChild(sp)}})}
var n=0,t=setInterval(function(){go();if(++n>16)clearInterval(t)},500);})();
}catch(e){console.warn('KA head H15',e)}
/* ---- H16 (function(){var css='html body #ka-nophone{margin:14px 0 0!i [4ad1783ba425] ---- */
try{
(function(){var css='html body #ka-nophone{margin:14px 0 0!important;font-size:15px!important;line-height:1.5!important;color:#065f46!important;max-width:none!important}html body #ka-nophone strong{color:#064e3b!important}';
function go(){if(!document.getElementById('ka-np-css')){var s=document.createElement('style');s.id='ka-np-css';s.textContent=css;document.head.appendChild(s)}if(document.getElementById('ka-nophone'))return true;var h=document.getElementById('hero');if(!h)return false;var a=[].slice.call(h.querySelectorAll('a[href*="signup.nourish.com"]')).filter(function(x){return x.offsetParent})[0];if(!a)return false;var row=a.parentElement;while(row&&row!==h&&row.parentElement&&row.parentElement!==h&&!(row.children.length>1||/flex|ka-btn-row|ka-acts|buttons/.test(row.className+''))){row=row.parentElement}var p=document.createElement('p');p.id='ka-nophone';p.innerHTML='<span aria-hidden="true">\uD83D\uDCF5</span> <strong>No phone calls needed.</strong> Booking, messages and session recaps all happen online.';row.parentNode.insertBefore(p,row.nextSibling);return true}
var n=0,t=setInterval(function(){if(go()||++n>40)clearInterval(t)},300);})();
}catch(e){console.warn('KA head H16',e)}
/* ---- H17 (function(){var items=[["How booking works","/how-booking-wo [f3f0c13f4f09] ---- */
try{
(function(){var items=[["How booking works","/how-booking-works"],["Your first session","/first-session"]];var cur=location.pathname.replace(/\/+$/,"")||"/";
function go(){var nav=document.querySelector('.ka-subnav[data-ka-menu]');if(!nav)return false;if(nav.querySelector('.ka-dd-booking'))return true;var a=[].slice.call(nav.children).filter(function(x){return x.tagName==='A'&&/\/how-booking-works$/.test(x.getAttribute('href')||'')})[0];if(!a)return false;
var d=document.createElement('details');d.className='ka-dd ka-dd-booking';var s=document.createElement('summary');s.textContent='How Booking Works';var p=document.createElement('div');p.className='ka-dd-panel';
items.forEach(function(it){var l=document.createElement('a');l.href=it[1];l.textContent=it[0];if(cur===it[1]){l.setAttribute('aria-current','page');s.setAttribute('data-current','1')}p.appendChild(l)});d.appendChild(s);d.appendChild(p);
d.addEventListener('toggle',function(){if(d.open)document.querySelectorAll('.ka-subnav .ka-dd[open]').forEach(function(o){if(o!==d)o.removeAttribute('open')})});
if(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){var tm;d.addEventListener('mouseenter',function(){clearTimeout(tm);d.setAttribute('open','')});d.addEventListener('mouseleave',function(){tm=setTimeout(function(){d.removeAttribute('open')},180)})}
nav.replaceChild(d,a);return true}
var n=0,t=setInterval(function(){if(go()||++n>60)clearInterval(t)},250);})();
}catch(e){console.warn('KA head H17',e)}
/* ---- H18 (function(){var re=/^\s*[\u2014\u2013-]\s*((?:[A-Z][^"\u201c [5e5df5f23db7] ---- */
try{
(function(){var re=/^\s*[\u2014\u2013-]\s*((?:[A-Z][^"\u201c\u201d]{0,70}?)?(Nourish [Cc]lient|LCSW|Dietitian[^"]*|Hospital))\s*$/;
function run(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,list=[];while(n=w.nextNode()){var t=n.data;if(t.length>95||!re.test(t))continue;var p=n.parentNode;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.nodeName)||p.closest('nav,header,[data-kaq]'))continue;var prev=n.previousSibling;while(prev&&prev.nodeType===3&&!prev.data.trim())prev=prev.previousSibling;if(prev&&prev.nodeName!=='BR')continue;list.push(n)}
list.forEach(function(n){var m=n.data.match(re);var s=m[1].replace(/Nourish client$/,'Nourish Client');n.data='('+s+')';var p=n.parentNode;p.setAttribute('data-kaq','1');if(p.nodeName==='EM'||p.nodeName==='I')p.style.fontStyle='normal';if(p.nodeName==='SPAN'&&!n.previousSibling&&p.previousElementSibling)p.style.display='block';})}
document.addEventListener('DOMContentLoaded',run);var k=0,i=setInterval(function(){run();if(++k>20)clearInterval(i)},500);})();
}catch(e){console.warn('KA head H18',e)}
/* ---- H19 (function(){function run(){document.querySelectorAll('a').fo [7538dc22d97f] ---- */
try{
(function(){function run(){document.querySelectorAll('a').forEach(function(a){if(a.dataset.kaArw)return;var w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT,null),n,list=[];while(n=w.nextNode())list.push(n);list.forEach(function(t,i){if(/\s\u2192\s*$/.test(t.data)){t.data=t.data.replace(/\s+(\u2192\s*)$/,'\u00A0$1')}else if(/\s$/.test(t.data)){var nx=list[i+1];if(nx&&nx.data.trim()==='\u2192')t.data=t.data.replace(/\s+$/,'\u00A0')}});a.dataset.kaArw='1'})}
document.addEventListener('DOMContentLoaded',run);var k=0,i=setInterval(function(){run();if(++k>12)clearInterval(i)},700);})();
}catch(e){console.warn('KA head H19',e)}
/* ---- H20 (function(){var n=0,t=setInterval(function(){var d=document. [a3dbaf329498] ---- */
try{
(function(){var n=0,t=setInterval(function(){var d=document.getElementById('ka-nobook');if(d){var ps=d.querySelectorAll('p');for(var i=0;i<ps.length;i++){if(!/ka-nb-/.test(ps[i].className)&&/calendar fills up fast/.test(ps[i].textContent))ps[i].textContent='My calendar fills fast. Let\u2019s find you a spot.'}}if(++n>80)clearInterval(t)},250)})();
}catch(e){console.warn('KA head H20',e)}
/* ---- H21 (function(){if(location.pathname!=='/')return;var n=0,t=setI [db0661aaec52] ---- */
try{
(function(){if(location.pathname!=='/')return;var n=0,t=setInterval(function(){var o=document.getElementById('ka-nophone');if(o)o.remove();var fd=null,h=document.querySelectorAll('h2');for(var i=0;i<h.length;i++){if(/No Surprises/i.test(h[i].textContent)){fd=h[i].parentElement.querySelector('.feature-description');break}}if(fd&&!fd.querySelector('.ka-nophone2')){var p=document.createElement('p');p.className='ka-nophone2';p.setAttribute('data-kac','1');p.innerHTML='<span class="ka-emo" aria-hidden="true">\ud83d\udcf5</span> No phone calls. Booking, messages and recaps are all online.';fd.appendChild(p)}if(++n>60)clearInterval(t)},250)})();
}catch(e){console.warn('KA head H21',e)}
/* ---- H22 (function(){var go=function(){if(location.pathname.replace(/ [ef1e85fb67d9] ---- */
try{
(function(){var go=function(){if(location.pathname.replace(/\/$/,'')!=='/neurodivergent-dietitian')return true;var h=null,hs=document.querySelectorAll('h3');for(var i=0;i<hs.length;i++)if(/^No Surprises$/.test(hs[i].textContent.trim())){h=hs[i];break}if(!h)return false;var box=h.parentElement;if(box.classList.contains('ka-ns-card'))return true;var pr=h.nextElementSibling,z=pr&&pr.querySelector('.ka-zero');if(!z)return false;var a=z.querySelector('a'),href=a?a.getAttribute('href'):'/insurance';var ps=[].slice.call(pr.children),fg=null,cl=null;ps.forEach(function(p){if(/free low-spoon guides|low-spoon guides/i.test(p.textContent))fg=p;else if(/falling off your plate/i.test(p.textContent))cl=p});var L=[['\ud83d\udcb3','Most pay $0. Denied claims are never charged.'],['\ud83d\udcb5','No insurance? $145. HSA/FSA welcome.'],['\ud83d\udcc5','Cancel free up to 24 hours before.'],['\u23f1\ufe0f','55-min video visits + a written recap.'],['\ud83d\udcf5','No phone calls. Booking, messages and recaps are all online.']];var html='<div class="ka-ns-list">'+L.map(function(x){return '<p data-kac="1"><span class="ka-emo" aria-hidden="true">'+x[0]+'</span> '+x[1]+'</p>'}).join('')+'</div><p class="ka-ns-btn"><a class="ka-btn" href="'+href+'">All costs and policies\u00a0\u2192</a></p>';z.insertAdjacentHTML('beforebegin',html);z.remove();box.classList.add('ka-ns-card');if(fg){fg.classList.add('ka-ns-fg');box.parentNode.insertBefore(fg,box.nextSibling)}if(cl){var c=document.getElementById('cta'),t=c&&c.querySelector('.text-center');if(t){cl.classList.add('ka-ns-close');t.appendChild(cl)}}return true};var n=0,t=setInterval(function(){if(go()||++n>60)clearInterval(t)},250)})();
}catch(e){console.warn('KA head H22',e)}
/* ---- H23 (function(){var go=function(){if(location.pathname.replace(/ [368cb2c9dea3] ---- */
try{
(function(){var go=function(){if(location.pathname.replace(/\/$/,'')!=='/dietitian-faq')return true;var ks=document.querySelector('section.ka-start');if(!ks)return false;var ul=ks.querySelector('ul');if(!ul||ul.children.length<3)return false;if(ul.getAttribute('data-ka-merged'))return true;var T=['Most clients pay $0 with Aetna, BCBS, Cigna or UnitedHealthcare. Self-pay $145.','No referral or diagnosis needed. Adults 18+.','55-minute virtual sessions in 27 states. Most start in 1\u20132 weeks.','No weighing and no weight-loss focus.'];var lis=ul.children;while(lis.length<T.length)ul.appendChild(lis[lis.length-1].cloneNode(true));for(var i=0;i<T.length;i++){var li=lis[i],tn=null;for(var k=li.childNodes.length-1;k>=0;k--){if(li.childNodes[k].nodeType===3&&li.childNodes[k].textContent.trim()){tn=li.childNodes[k];break}}if(tn)tn.textContent=' '+T[i]}ul.setAttribute('data-ka-merged','1');return true};var n=0,t=setInterval(function(){if(go()||++n>60)clearInterval(t)},250)})();
}catch(e){console.warn('KA head H23',e)}
/* ---- H24 ka-mega-menu-v1 [4e4f2b3f5413] ---- */
try{

/* KA mega menu v1 (Nov 27, 2026): "Who I Help" dropdown as tiles + review/fit-call box (desktop). Blueprint https://claude.ai/artifact/KZiXZc68dS6F45HooGvtHc. Undo: delete this block + republish. */
(function(){
  var FIT='https://calendly.com/kaitlynashner/free-fit-call?utm_content=menu-mega&utm_source=website';
  var PHOTO='https://storage.googleapis.com/mixo-sites/images/file-bead5eba-927a-4acc-9eec-4d597540002d.webp';
  var I='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var M={
    '/neurodivergent-dietitian':['ADHD','I forget to eat until I crash','<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'],
    '/autism-dietitian':['Autism','Textures and smells make meals hard','<path d="M4 12h6v8H4zM14 4h6v8h-6z"/>'],
    '/arfid-dietitian':['ARFID','Only a few foods feel safe','<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>'],
    '/eating-disorder-dietitian':['Eating disorder recovery','Food rules took over my life','<path d="M12 20V10M12 10c0-4 3-6 7-6 0 4-3 6-7 6zM12 13c0-3-2-5-6-5 0 3 2 5 6 5z"/>'],
    '/pots-eds-mcas-dietitian':['POTS, EDS + MCAS','My body flares or reacts to food','<path d="M3 12h4l2-5 4 10 2-5h6"/>'],
    '/gi-dietitian':['GI + tube feeding','My gut or feeding tube needs a plan','<path d="M8 4c-3 3-3 7 0 9s3 6 0 7M16 4c3 3 3 7 0 9s-3 6 0 7"/>'],
    '/lgbtq-dietitian':['LGBTQIA+ affirming care','Every option above is affirming too','<path d="M20 8.5c0 5.5-8 11-8 11s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8z"/>']
  };
  function css(){
    if(document.getElementById('ka-mega-css'))return;
    var st=document.createElement('style');st.id='ka-mega-css';
    st.textContent=[
      '@media (min-width:768px){.ka-dd-panel.ka-mega{width:760px!important;max-width:calc(100vw - 48px)!important;padding:22px!important;display:flex!important;gap:20px;border-radius:0 0 20px 20px!important;box-shadow:0 18px 40px rgba(6,78,59,.16)!important;background:#fff!important}',
      '.ka-mega .ka-mg-tiles{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-content:start}',
      '.ka-mega a.ka-mg-t{display:flex!important;gap:12px;align-items:center;padding:12px!important;border:1px solid #D1FAE5;border-radius:14px;background:#fff;text-decoration:none!important;color:#064E3B!important;white-space:normal!important;line-height:1.3}',
      '.ka-mega a.ka-mg-t:hover,.ka-mega a.ka-mg-t:focus-visible{border-color:#047857;background:#F0FDF4}',
      '.ka-mega .ka-mg-ic{width:40px;height:40px;border-radius:12px;background:#ECFDF5;display:flex;align-items:center;justify-content:center;flex:none}',
      '.ka-mega .ka-mg-n{display:block;font-family:"Fira Sans",sans-serif;font-weight:700;font-size:15px}.ka-mega .ka-mg-p{display:block;font-size:13.5px;color:#065F46;font-weight:400}',
      '.ka-mega a.ka-mg-wide{grid-column:1 / -1}',
      '.ka-mega a.ka-mg-all{grid-column:1 / -1;justify-self:start;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:14px;color:#047857!important;padding:4px 2px!important}',
      '.ka-mega .ka-mg-side{width:230px;flex:none;background:#ECFDF5;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:10px;font-family:"Hind Vadodara",sans-serif;color:#064E3B}',
      '.ka-mega .ka-mg-side img{width:60px;height:60px;border-radius:999px;object-fit:cover;object-position:50% 25%}',
      '.ka-mega .ka-mg-side q{font-style:italic;font-size:15px;line-height:1.4}.ka-mega .ka-mg-side small{font-size:12.5px;font-weight:600;color:#065F46}',
      '.ka-mega .ka-mg-side b{font-family:"Fira Sans",sans-serif;font-size:15px;margin-top:auto}',
      '.ka-mega a.ka-mg-fit{display:flex!important;align-items:center;justify-content:center;min-height:44px;border:2px solid #047857;border-radius:999px;background:#fff;color:#065F46!important;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:14px;text-decoration:none!important;padding:0 12px!important}}',
      '@media (min-width:768px){.ka-dd-panel.ka-mega{flex-direction:row!important;transform:none!important;left:-24px!important;right:auto!important}}'
    ].join('');
    document.head.appendChild(st);
  }
  function run(){
    var panels=[].slice.call(document.querySelectorAll('.ka-subnav .ka-dd-panel'));
    var p=panels.filter(function(x){return x.querySelector('a[href*="/neurodivergent-dietitian"]')})[0];
    if(!p)return false;
    if(p.classList.contains('ka-mega'))return true;
    css();
    var links=[].slice.call(p.querySelectorAll('a'));
    var tiles=document.createElement('div');tiles.className='ka-mg-tiles';
    links.forEach(function(a){
      var path=(a.getAttribute('href')||'').split('?')[0].replace(/^https?:\/\/[^/]+/,'').replace(/\/+$/,'');
      var d=M[path];
      if(d){a.className='ka-mg-t'+(path==='/lgbtq-dietitian'?' ka-mg-wide':'');a.innerHTML='<span class="ka-mg-ic">'+I+d[2]+'</svg></span><span><span class="ka-mg-n">'+d[0]+'</span><span class="ka-mg-p">“'+d[1]+'”</span></span>';}
      else{a.className='ka-mg-all';a.textContent='See all specialties →';}
      tiles.appendChild(a);
    });
    var side=document.createElement('div');side.className='ka-mg-side';
    side.innerHTML='<img src="'+PHOTO+'" alt="" loading="lazy"><q>Great experience! She made me feel seen.</q><small>Nourish Client · 4.99 from 700+ reviews</small><b>Not sure which fits?</b><a class="ka-mg-fit" href="'+FIT+'" target="_blank" rel="noopener">Free 15-min fit call</a>';
    p.innerHTML='';p.appendChild(tiles);p.appendChild(side);p.classList.add('ka-mega');
    return true;
  }
  var k=0;function tick(){var ok=false;try{ok=run()}catch(e){console.warn('KA mega menu',e)}if(!ok&&++k<40)setTimeout(tick,500)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
})();

}catch(e){console.warn('KA head H24',e)}
/* ---- H25 ka-phone-menu-v1 [3bb94681538b] ---- */
try{

/* KA phone menu v1 (Nov 27, 2026): phone menu = big rows, specialty tile grid under "Who I Help", coverage + fit call pinned at the bottom. Blueprint https://claude.ai/artifact/KZiXZc68dS6F45HooGvtHc. Undo: delete this block + republish. */
(function(){
  var FIT='https://calendly.com/kaitlynashner/free-fit-call?utm_content=menu-phone&utm_source=website';
  var NOURISH='https://signup.nourish.com/providers/kaitlyn-ashner?referralSource=Nourish+dietitian&referralName=Kaitlyn+Ashner&utm_source=Nourish_dietitian&utm_term=Kaitlyn_Ashner&utm_content=menu-phone';
  var T=[['/neurodivergent-dietitian','ADHD'],['/autism-dietitian','Autism'],['/arfid-dietitian','ARFID'],['/eating-disorder-dietitian','ED recovery'],['/pots-eds-mcas-dietitian','POTS, EDS, MCAS'],['/gi-dietitian','GI + tube']];
  function css(){
    if(document.getElementById('ka-pm-css'))return;
    var st=document.createElement('style');st.id='ka-pm-css';
    st.textContent=[
      '@media (max-width:767px){[id^="headlessui-dialog-panel"] .ka-pm-list > a.-mx-3{min-height:56px;display:flex!important;align-items:center;font-size:18px!important;border-bottom:1px solid #D1FAE5;border-radius:0!important}',
      '[id^="headlessui-dialog-panel"] .ka-pm-list{padding-bottom:96px!important}',
      '.ka-pm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px 0 12px;border-bottom:1px solid #D1FAE5}',
      '.ka-pm-grid a{display:flex;align-items:center;min-height:48px;padding:10px 12px;border:1px solid #D1FAE5;border-radius:12px;background:#fff;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:15px;color:#064E3B!important;text-decoration:none!important;line-height:1.2}',
      '.ka-pm-hide,[id^="headlessui-dialog-panel"] .ka-pm-list > a.ka-pm-hide{display:none!important}',
      '.ka-pm-bar{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;gap:10px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #D1FAE5}',
      '.ka-pm-bar a{flex:1;display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:999px;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:15px;text-decoration:none!important;text-align:center;padding:0 10px}',
      '.ka-pm-bar a.s{background:#047857;color:#fff!important}.ka-pm-bar a.o{border:2px solid #047857;color:#065F46!important;background:#fff}}'
    ].join('');
    document.head.appendChild(st);
  }
  function path(a){return (a.getAttribute('href')||'').split('?')[0].replace(/^https?:\/\/[^/]+/,'').replace(/\/+$/,'')}
  function fix(panel){
    if(panel.dataset.kaPm)return;
    var who=[].slice.call(panel.querySelectorAll('a')).filter(function(a){return a.textContent.trim()==='Who I Help'})[0];
    if(!who)return;
    panel.dataset.kaPm='1';css();
    var list=who.parentElement;list.classList.add('ka-pm-list');
    [].slice.call(list.querySelectorAll(':scope > a')).forEach(function(a){var p=path(a);if(p==='/neurodivergent-dietitian'||p==='/autism-dietitian')a.classList.add('ka-pm-hide');});
    var g=document.createElement('div');g.className='ka-pm-grid';
    g.innerHTML=T.map(function(t){return '<a href="'+t[0]+'">'+t[1]+'</a>'}).join('');
    list.insertBefore(g,who.nextSibling);
    var bar=document.createElement('div');bar.className='ka-pm-bar';
    bar.innerHTML='<a class="s" href="'+NOURISH+'" target="_blank" rel="noopener">See times + check coverage</a><a class="o" href="'+FIT+'" target="_blank" rel="noopener">Fit call</a>';
    panel.appendChild(bar);
  }
  function scan(){var ps=document.querySelectorAll('[id^="headlessui-dialog-panel"]');for(var i=0;i<ps.length;i++){try{fix(ps[i])}catch(e){console.warn('KA phone menu',e)}}}
  var q=0;function onMut(){if(q)return;q=requestAnimationFrame(function(){q=0;scan()})}
  function start(){scan();new MutationObserver(onMut).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){console.warn('KA head H25',e)}
/* ---- H26 ka-chips-early-v1 [b3b0b173af3a] ---- */
try{
/* KA chips early v1 (Dec 1, 2026): builds the hero trust chips (stars, 27 states...) before the first paint on the 5 pages that get them, instead of ~2 s later in "KA polish" (that pass skips boxes marked data-ka1a). Then repeats the small "No phone calls" + button-gap touches for 10 s, since those parts load later. Stops the 0.11 page jump. Undo: delete this block + republish. */
(function(){
  var P=location.pathname.replace(/\/+$/,'');
  if(['/autism-dietitian','/dietitian-faq','/arfid-self-check','/adhd-eating-self-check','/how-booking-works'].indexOf(P)<0)return;
  var B=null,done=false;
  function ready(){var h=document.getElementById('hero');return !!(h&&(h.nextElementSibling||document.readyState!=='loading'));}
  function chips(){
    [].slice.call(document.querySelectorAll('p')).forEach(function(p){if(!p.classList.contains('kaPol-cred')&&/^Kaitlyn Ashner, RDN/.test(p.textContent.trim())&&p.textContent.length<220)p.classList.add('kaPol-cred');});
      var cred=null;var box=null;[].slice.call(document.querySelectorAll('p.kaPol-cred')).forEach(function(c){if(cred)return;var bx=c.closest('.text-left')||c.closest('#hero .mx-auto.max-w-2xl');if(bx&&!c.closest('.kaP-sec,.kaD,.kaBox')&&!bx.querySelector('.kaP-fig,.kaP-ph,.kaC')){cred=c;box=bx;}});if(!cred)return;if(!box||box.getAttribute('data-ka1a'))return;box.setAttribute('data-ka1a','e');B=box;
      if(!document.getElementById('ka1A-css')){var st=document.createElement('style');st.id='ka1A-css';st.textContent=[
        'html body .ka1A.ka1A{background:#fff!important;border:1px solid #A7F3D0!important;border-top:5px solid #047857!important;border-radius:20px!important;padding:22px 24px!important;box-shadow:0 10px 28px rgba(6,78,59,.08)!important}',
        'html body .ka1A h2{margin-top:0!important}',
        'html body .ka1A-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}',
        'html body .ka1A-chips span{display:inline-flex;align-items:center;gap:6px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:999px;padding:6px 12px;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:16px!important;color:#065F46}',
        'html body .ka1A .mt-4{margin-top:18px!important}',
        'html body .ka1A .ka1A-np{background:#ECFDF5!important;border-radius:12px!important;padding:10px 14px!important;margin-top:12px!important}'
      ].join('\n');document.head.appendChild(st);}
      box.classList.add('ka1A');cred.style.setProperty('display','none','important');
      var ch=document.createElement('div');ch.className='ka1A-chips';var segs=cred.textContent.split('\u00b7').map(function(s){return s.trim();}).filter(function(s){return s&&!/^Kaitlyn Ashner/.test(s);});ch.innerHTML=segs.map(function(s){return '<span>'+(/stars/.test(s)?'\u2605 ':'')+s.replace(/</g,'&lt;')+'</span>';}).join('');cred.parentNode.insertBefore(ch,cred.nextSibling);
  }
  function touch(){var box=B;if(!box)return;
      [].slice.call(box.querySelectorAll('p')).forEach(function(p){if(/^\W*No phone calls needed/.test(p.textContent.trim())&&!p.closest('.kaC'))p.classList.add('ka1A-np');});
      var f=box.querySelector('.mt-4 > .flex');if(f){f.style.setProperty('gap','10px','important');[].slice.call(f.children).forEach(function(c){c.style.setProperty('margin','0','important');[].slice.call(c.querySelectorAll('a')).forEach(function(a){a.style.setProperty('margin','0','important');});});}
  }
  function go(){if(done||!ready())return;done=true;try{chips()}catch(e){console.warn('KA chips early',e)}
    var n=0;var t=setInterval(function(){try{touch()}catch(e){}if(++n>20)clearInterval(t)},500);}
  go();
  if(!done&&window.MutationObserver){var mo=new MutationObserver(function(){go();if(done)mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true});
    document.addEventListener('DOMContentLoaded',function(){go();mo.disconnect()});}
})();

}catch(e){console.warn('KA head H26',e)}
/* ---- H27 ka-green-head-v2 [031cb2de7206] ---- */
try{

/* KA green header v2 (Dec 1, 2026; v1 Nov 28): bold green band at the top of every page (Cost + Insurance style), one big phrase beside the page title. Home and /insurance have their own. Undo: delete this block + republish. */
(function(){
  var P=location.pathname.replace(/\/+$/,'')||'/';
  var M={
    '/services':['7','specialties'],
    '/neurodivergent-dietitian':['AuDHD','dietitian'],
    '/autism-dietitian':['Autistic too','your dietitian gets it'],
    '/lgbtq-dietitian':['Listed','on OutCare'],
    '/pots-eds-mcas-dietitian':['Low-spoon','plans that fit your energy'],
    '/eating-disorder-dietitian':['Shame-free','recovery support'],
    '/arfid-dietitian':['Safe foods','are welcome here'],
    '/gi-dietitian':['GI + tube','feeding support'],
    '/dietitian-faq':['FAQ','plain answers'],
    '/about':['Hi, I’m Kait','AuDHD dietitian'],
    '/contact':['27','states, all online'],
    '/arfid-self-check':['1 min','self-check'],
    '/adhd-eating-self-check':['1 min','self-check'],
    '/for-providers':['$0','for most in-network clients'],
    '/reviews':['4.99','from 700+ reviews'],
    '/next-step':['1 step','to book your first visit'],
    '/how-booking-works':['10 min','4 steps on Nourish'],
    '/accessibility':['Your pace','your way'],
    '/first-session':['55 min','video visit'],
    '/resources':['$7+','low-spoon tools'],
    '/refresh':['Free','seasonal sheets'],
    '/workbook':['$29','Low-Spoon Food Roadmap'],
    '/work-with-me':['AuDHD','speaker + consultant'],
    '/free-guides':['7','free guides'],
    '/free-guides-download':['7','guides, ready for you'],
    '/privacy-policy':null,
    '/terms':null
  };
  if(!(P in M))return;
  var cfg=M[P];
  function css(){
    if(document.getElementById('kaG-css'))return;
    var st=document.createElement('style');st.id='kaG-css';
    st.textContent=[
      '.kaG-band{position:relative;z-index:5;background:#047857;color:#fff;padding:56px 24px;margin:0}',
      '.kaG-in{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:44px;align-items:center}',
      '.kaG-in.solo{grid-template-columns:minmax(0,1fr)}',
      '.kaG-big{margin:0;font-family:"Fira Sans",sans-serif;color:#fff;max-width:340px}',
      '.kaG-big b{display:block;font-weight:800;font-size:76px;line-height:.95;letter-spacing:-.03em}',
      '.kaG-big.short b{font-size:128px;line-height:.9}',
      '.kaG-big span{display:block;margin-top:10px;font-weight:600;font-size:18px;line-height:1.35;color:#D1FAE5}',
      '.kaG-in h1{color:#fff!important;text-align:left!important;margin:0!important;max-width:none!important}',
      '#hero.kaG-on{padding-top:40px!important}',
      '@media (max-width:900px){.kaG-band{padding:28px 20px}.kaG-in{display:block}.kaG-big{max-width:none;margin-bottom:12px}.kaG-big b,.kaG-big.short b{font-size:42px;line-height:1}.kaG-big span{font-size:15px;margin-top:4px}#hero.kaG-on{padding-top:24px!important}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function run(){
    if(document.querySelector('.kaG-band'))return true;
    var hero=document.getElementById('hero');var h1=hero&&hero.querySelector('h1');
    if(!hero||!h1)return false;
    css();
    var band=document.createElement('div');band.className='kaG-band';
    var inner=document.createElement('div');inner.className='kaG-in'+(cfg?'':' solo');
    if(cfg){
      var big=document.createElement('p');big.className='kaG-big'+(cfg[0].length<=4?' short':'');
      var b=document.createElement('b');b.textContent=cfg[0];big.appendChild(b);
      if(cfg[1]){var s=document.createElement('span');s.textContent=cfg[1];big.appendChild(s);}
      inner.appendChild(big);
    }
    var hw=document.createElement('div');hw.className='kaG-h';
    inner.appendChild(hw);band.appendChild(inner);
    hero.parentNode.insertBefore(band,hero);
    hw.appendChild(h1);
    hero.classList.add('kaG-on');
    /* if a site script later drops something into the band after the title, send it back to the top of the page body */
    var n=0;var g=setInterval(function(){[].slice.call(hw.children).concat([].slice.call(inner.children)).reverse().forEach(function(c){if(c!==h1&&c!==hw&&!(c.classList&&c.classList.contains('kaG-big'))){var t=hero.querySelector('.text-center,.text-left,.mr-auto')||hero;t.insertBefore(c,t.firstChild);}});if(++n>20)clearInterval(g)},500);
    return true;
  }
  /* v2 (Dec 1, 2026): build the band the moment the title arrives, before the first paint, so the page no longer jumps (was a 1.5 s wait = 0.21 layout shift). The 500 ms guard above still moves late items out of the band. */
  var done=false;function go(){if(done)return;try{done=run()}catch(e){console.warn('KA green header',e);done=true}}
  go();
  if(!done&&window.MutationObserver){var mo=new MutationObserver(function(){go();if(done)mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true});
    document.addEventListener('DOMContentLoaded',function(){go();if(done)mo.disconnect()});
    setTimeout(function(){mo.disconnect()},15000);}
})();

}catch(e){console.warn('KA head H27',e)}
/* ---- H28 ka-old-link-v1 [57f310544f35] ---- */
try{
/* KA old link v1 (Nov 27, 2026): /insurance-faq moved to /insurance. Tells Google not to index the old address and sends visitors to the new one. */(function(){if(location.pathname.replace(/\/+$/,'')!=='/insurance-faq')return;var m=document.createElement('meta');m.name='robots';m.content='noindex, follow';document.head.appendChild(m);var c=document.querySelector('link[rel=canonical]');if(c)c.href='https://kaitlynashnernutrition.com/insurance';location.replace('/insurance'+location.search+location.hash);})();
}catch(e){console.warn('KA head H28',e)}
/* ---- H29 ka-page-types-v1 [f4cbd201cf2a] ---- */
try{

/* KA page types v1 (Nov 28, 2026): pieces from the approved mockups on the other pages. Service pages = option B + each page's own graphic (photo + rating card where a page has none). About, Work With Me, booking pages, For Providers, Resources, Workbook, Free Guides. Mockups: https://claude.ai/artifact/RxUy5ymNGdZcjvu8MHURqZ (page 5). Undo: delete this block + republish. */
(function(){
  var P=location.pathname.replace(/\/+$/,'')||'/';
  var NOURISH='https://signup.nourish.com/providers/kaitlyn-ashner?referralSource=Nourish+dietitian&referralName=Kaitlyn+Ashner&utm_source=Nourish_dietitian&utm_term=Kaitlyn_Ashner';
  var FIT='https://calendly.com/kaitlynashner/free-fit-call';
  var PHOTO='https://storage.googleapis.com/mixo-sites/images/file-bead5eba-927a-4acc-9eec-4d597540002d.webp';
  var slug=P.replace(/^\//,'')||'home';
  function pay(id,camp){return 'https://payhip.com/b/'+id+'?utm_source=website&utm_medium='+slug+'&utm_campaign='+camp+'&utm_content=price-cards';}
  var REV={
    lisa:['She knows the neurodivergent brain, and how to get around barriers such as lack of hunger from meds and time blindness, and other barriers our brains throw at us. I am now eating much differently and feel so much better for it!','Lisa, Nourish Client'],
    romina:['What I especially appreciate is the focus on helping me work with my brain rather than trying to force myself into eating habits or routines that don’t work for me.','Romina, Nourish Client'],
    kim:['I have a wide variety of food allergies/sensitivities that made it very hard to keep food down. She has spent time researching and has helped me to finally find something that doesn’t hurt to eat.','Kimberly, Nourish Client'],
    leah:['…she has gone above and beyond helping me navigate GI doctor appointments, helping me advocate for myself, providing emotional support, and providing guidance every step of the way.','Leah, Nourish Client'],
    seen:['Great experience! She made me feel seen. I really appreciate how kind and caring she is.','Nourish Client'],
    fit:['She is amazing… she asked great questions, listened to everything I said and I feel we are both on the same page for me. I couldn’t have asked for a better fit.','Nourish Client']
  };
  var SALE=new Date()<new Date('2026-12-01T06:00:00Z');
  var KIT=SALE?['$45','Black Friday price until Nov 30 (regular $55)']:['$55','All 4 tools in one'];
  var PRODUCTS=[
    {n:'Low-Spoon Complete Kit',p:KIT[0],d:KIT[1],tag:'Best value',u:pay('ASa2i','complete-kit')},
    {n:'Low-Spoon Food Roadmap',p:'$29',d:'28-page fill-in workbook',u:pay('4sMtL','low-spoon-roadmap')},
    {n:'Low-Spoon Fridge Kit',p:'$14',d:'For “food goes bad before I remember it”',u:pay('wTCMq','fridge-kit')},
    {n:'Start With One',p:'$7',d:'For “hungry, but nothing sounds good”',u:pay('5IFCE','start-with-one')}
  ];
  var CARE={n:'1:1 care with Kait',p:'$0',d:'what most in-network clients pay',u:NOURISH+'&utm_content='+slug+'_cards',btn:'See times + check coverage'};
  var C={
    '/neurodivergent-dietitian':{t:'svc',fig:'gfx',rev:['lisa','romina']},
    '/autism-dietitian':{t:'svc',fig:'none',rev:['romina','lisa']},
    '/arfid-dietitian':{t:'svc',fig:'gfx',rev:['seen','fit']},
    '/eating-disorder-dietitian':{t:'svc',fig:'gfx',rev:['seen','fit']},
    '/pots-eds-mcas-dietitian':{t:'svc',fig:'gfx',rev:['kim','seen']},
    '/gi-dietitian':{t:'svc',fig:'gfx',rev:['kim','leah']},
    '/lgbtq-dietitian':{t:'svc',fig:'gfx',rev:['seen','fit']},
    '/about':{t:'about',fig:'photo',rev:['seen','fit']},
    '/work-with-me':{t:'about',fig:'photo',rev:['seen','fit']},
    '/how-booking-works':{t:'steps',rev:[]},
    '/first-session':{t:'proof',rev:['fit','seen']},
    '/next-step':{t:'proof',rev:['fit','seen']},
    '/contact':{t:'proof',rev:['seen','fit']},
    '/for-providers':{t:'prov',fig:'photo'},
    '/resources':{t:'shop',items:PRODUCTS,more:true},
    '/workbook':{t:'shop',items:[{n:PRODUCTS[1].n,p:'$29',d:PRODUCTS[1].d,u:PRODUCTS[1].u,btn:'Get the workbook'},PRODUCTS[0],CARE],main:0},
    '/free-guides':{t:'proof',rev:['seen','fit']}
  };
  var cfg=C[P];if(!cfg)return;
  var STAR='<svg width="16" height="16" viewBox="0 0 24 24" fill="#047857" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/></svg>';
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function css(){
    if(document.getElementById('kaP-css'))return;
    var st=document.createElement('style');st.id='kaP-css';
    st.textContent=[
      '#hero .kaP-split{max-width:1100px!important;display:grid!important;grid-template-columns:minmax(0,1fr) 440px;column-gap:48px;align-items:start;text-align:left!important}',
      '#hero .kaP-split>*{grid-column:1}',
      '#hero .kaP-split>.kaP-fig{grid-column:2;grid-row:1 / span 8;align-self:start;margin:0}',
      '#hero.kaP-hidefig .mt-16.flow-root{display:none!important}',
      '.kaP-fig img.kaP-gfx{display:block;width:100%;height:auto;border-radius:20px;border:1px solid #CDEBDD;box-shadow:0 10px 28px rgba(6,78,59,.12)}',
      '.kaP-ph{position:relative;width:100%;max-width:440px}',
      '.kaP-ph img{display:block;width:100%;height:430px;object-fit:cover;object-position:50% 22%;border-radius:24px}',
      '.kaP-rc{position:absolute;left:-36px;bottom:28px;background:#fff;border-radius:16px;padding:14px 18px;box-shadow:0 10px 30px rgba(6,78,59,.18);display:flex;flex-direction:column;gap:4px;font-family:"Hind Vadodara",sans-serif;color:#064E3B}',
      '.kaP-rc .s{display:flex;gap:2px}.kaP-rc b{font-family:"Fira Sans",sans-serif;font-weight:700;font-size:18px}.kaP-rc span.n{font-size:13px;color:#065F46}',
      '.kaP-sec{padding:8px 24px 40px;font-family:"Hind Vadodara",sans-serif;color:#064E3B}',
      '.kaP-sec p,.kaP-fig p,.kaP-steps p,.kaP-94 p{margin:0!important}.kaP-sec .kaP-pc p.v{margin:6px 0 4px!important}.kaP-sec .kaP-pc p.t,.kaP-sec p.kaP-lbl{font-size:13px!important}',
      '.kaP-in{max-width:1100px;margin:0 auto;display:flex;flex-direction:column;gap:22px}',
      '.kaP-lbl{margin:0;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#047857}',
      '.kaP-nums{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;background:#fff;border:1px solid #D1FAE5;border-radius:16px;padding:20px 24px}',
      '.kaP-nums p{margin:0;font-size:15px;line-height:1.35}.kaP-nums p.v{font-family:"Fira Sans",sans-serif;font-size:38px;font-weight:700;color:#047857;line-height:1;margin-bottom:6px}',
      '.kaP-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-top:10px}',
      '.kaP-cards.c4{grid-template-columns:repeat(4,minmax(0,1fr))}.kaP-cards.c2{grid-template-columns:repeat(2,minmax(0,1fr))}',
      '.kaP-pc{position:relative;background:#fff;border:1px solid #A7F3D0;border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:8px}',
      '.kaP-pc.main{border:2px solid #047857}',
      '.kaP-pc p{margin:0;font-size:15px;line-height:1.45}',
      '.kaP-pc .t{font-family:"Fira Sans",sans-serif;font-weight:600;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#065F46}',
      '.kaP-pc .nm{font-family:"Fira Sans",sans-serif;font-weight:700;font-size:18px;color:#064E3B}',
      '.kaP-pc .v{font-family:"Fira Sans",sans-serif;font-weight:800;font-size:40px;color:#047857;line-height:1}',
      '.kaP-tag{position:absolute;top:-13px;left:20px;background:#047857;color:#fff;border-radius:999px;padding:3px 12px;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:12px}',
      '.kaP-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 20px;border-radius:999px;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:15px;text-decoration:none!important;margin-top:auto;box-sizing:border-box}',
      '.kaP-btn.s{background:#047857;color:#fff!important}.kaP-btn.o{border:2px solid #047857;color:#065F46!important;background:#fff}',
      'a.kaP-more{font-family:"Fira Sans",sans-serif;font-weight:600;font-size:15px;color:#047857}',
      '.kaP-revs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}',
      '.kaP-rv{margin:0;background:#fff;border:1px solid #A7F3D0;border-top:5px solid #047857;border-radius:16px;padding:18px 24px 0;display:flex;flex-direction:column;overflow:hidden}',
      '.kaP-rv::before{content:"\\201C";font-family:"Fira Sans",sans-serif;font-size:56px;line-height:.9;height:36px;color:#047857}',
      '.kaP-sec .kaP-rv p{flex:1;margin:0!important;padding-bottom:20px;font-family:"Hind Vadodara",sans-serif;font-size:16.8px;line-height:1.7;color:#064E3B}.kaP-rv cite{display:block;margin:0 -24px;padding:12px 24px;background:#047857;color:#fff;font-family:"Fira Sans",sans-serif;font-weight:700;font-size:16px;line-height:1.25;font-style:normal}',
      '.kaP-rv cite br{display:none}.kaP-rv cite .ka-attrib{color:#fff!important;font:inherit!important;display:inline!important}',
      '.kaP-listed{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;font-size:15px;color:#065F46;background:#fff;border:1px solid #D1FAE5;border-radius:14px;padding:14px 20px}',
      '.kaP-listed .kaP-lbl{font-size:12px!important;color:#065F46}',
      '.kaP-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:18px 0}',
      '.kaP-st{background:#fff;border:1px solid #A7F3D0;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:8px}',
      '.kaP-st .sn{width:40px;height:40px;border-radius:999px;background:#047857;color:#fff;display:flex;align-items:center;justify-content:center;font-family:"Fira Sans",sans-serif;font-weight:700;font-size:18px}',
      '.kaP-st p{margin:0!important;font-size:16px;line-height:1.5}.kaP-st .h{font-family:"Fira Sans",sans-serif;font-weight:700;font-size:18px}',
      '.kaP-94{display:flex;gap:16px;align-items:center;background:#fff;border:2px solid #047857;border-radius:18px;padding:18px 22px;margin:18px 0}',
      '.kaP-94 b{font-family:"Fira Sans",sans-serif;font-weight:800;font-size:40px;color:#047857;line-height:1}.kaP-94 p{margin:0!important;flex:1}',
      '@media (max-width:900px){#hero .kaP-split{display:block!important}#hero .kaP-split>.kaP-fig{margin:18px 0}.kaP-ph img{height:300px}.kaP-rc{position:static;margin-top:-34px;margin-left:14px;display:inline-flex}.kaP-nums{grid-template-columns:repeat(2,minmax(0,1fr));padding:16px}.kaP-nums p.v{font-size:30px}.kaP-cards,.kaP-cards.c4,.kaP-cards.c2{grid-template-columns:minmax(0,1fr)}.kaP-revs{grid-template-columns:minmax(0,1fr)}.kaP-steps{grid-template-columns:minmax(0,1fr)}.kaP-sec{padding:4px 16px 32px}.kaP-94{flex-direction:column;align-items:flex-start}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function nums(){
    var it=[['4.99','out of 5 stars'],['700+','client reviews'],['$0','what most in-network clients pay'],['27','states, all online']];
    return '<div class="kaP-nums">'+it.map(function(x){return '<div><p class="v">'+x[0]+'</p><p>'+x[1]+'</p></div>';}).join('')+'</div>';
  }
  function revs(keys){
    if(!keys||!keys.length)return '';
    return '<div class="kaP-revs">'+keys.map(function(k){var r=REV[k];return '<figure class="kaP-rv"><p>"'+esc(r[0].replace(/’/g,"'")).replace(/&quot;/g,'"')+'"</p><cite>('+esc(r[1])+')</cite></figure>';}).join('')+'</div>';
  }
  function cost(){
    return '<p class="kaP-lbl">What it costs</p><div class="kaP-cards">'
      +'<div class="kaP-pc main"><span class="kaP-tag">What most clients do</span><p class="t">With insurance</p><p class="v">$0</p><p>what most in-network clients pay · Aetna · BCBS · Cigna · UnitedHealthcare</p></div>'
      +'<div class="kaP-pc"><p class="t">Self-pay</p><p class="v">$145</p><p>per 55-min visit · HSA and FSA cards welcome</p></div>'
      +'<div class="kaP-pc"><p class="t">Not sure yet?</p><p class="v">Free</p><p>15-min fit call to see if we click</p><a class="kaP-btn o" target="_blank" rel="noopener" href="'+FIT+'?utm_source=website&utm_medium='+slug+'&utm_content=cost-cards">Book a fit call</a></div>'
      +'</div><a class="kaP-more" href="/insurance">See the full Cost + Insurance page →</a>';
  }
  function listed(){
    return '<div class="kaP-listed"><span class="kaP-lbl">As listed on</span><span>Ehlers-Danlos Society</span><span aria-hidden="true">·</span><span>ANAD</span><span aria-hidden="true">·</span><span>EDRD Pro</span><span aria-hidden="true">·</span><span>OutCare</span><span aria-hidden="true">·</span><span>findEDhelp</span><span aria-hidden="true">·</span><span>Quoted in EatingWell</span></div>';
  }
  function shop(items,main){
    return '<div class="kaP-cards'+(items.length===4?' c4':'')+'">'+items.map(function(x,i){
      var isMain=(main!=null?i===main:!!x.tag);
      return '<div class="kaP-pc'+(isMain?' main':'')+'">'+(x.tag?'<span class="kaP-tag">'+x.tag+'</span>':'')
        +'<p class="nm">'+esc(x.n)+'</p><p class="v">'+x.p+'</p><p>'+esc(x.d)+'</p>'
        +'<a class="kaP-btn '+(isMain?'s':'o')+'" target="_blank" rel="noopener" href="'+x.u+'">'+(x.btn||'See it')+'</a></div>';
    }).join('')+'</div>';
  }
  function figure(hero){
    if(cfg.fig==='none'||!cfg.fig)return;
    var box=hero.querySelector('.text-center');if(!box)return;
    var fig=document.createElement('figure');fig.className='kaP-fig';
    var g=hero.querySelector('.mt-16.flow-root img');
    if(cfg.fig==='gfx'&&g){
      fig.innerHTML='<img class="kaP-gfx" alt="'+esc(g.getAttribute('alt')||'')+'" src="'+g.getAttribute('src')+'">';
    }else{
      fig.innerHTML='<div class="kaP-ph"><img alt="Kait Ashner, RDN, smiling" src="'+PHOTO+'"><div class="kaP-rc"><span class="s" role="img" aria-label="5 stars">'+STAR+STAR+STAR+STAR+STAR+'</span><b>4.99 from 700+ reviews</b><span class="n">Kaitlyn Ashner, RDN, LD</span></div></div>';
    }
    var prose=box.querySelector(':scope > .prose');
    if(prose&&prose.nextSibling)box.insertBefore(fig,prose.nextSibling);else box.appendChild(fig);
    box.classList.add('kaP-split');box.style.setProperty('max-width','1100px','important');box.style.setProperty('width','100%','important');
    hero.classList.add('kaP-hidefig');
  }
  function section(hero,html){
    var s=document.createElement('section');s.className='kaP-sec';s.setAttribute('aria-label','At a glance');
    s.innerHTML='<div class="kaP-in">'+html+'</div>';
    hero.parentNode.insertBefore(s,hero.nextSibling);
  }
  function steps(){
    var h2=[].slice.call(document.querySelectorAll('#content h2')).filter(function(h){return /4 Steps to Book/i.test(h.textContent);})[0];
    if(!h2)return false;
    var el=h2.nextElementSibling,ol=null,p94=null;
    while(el&&el.tagName!=='H2'){if(!ol&&el.tagName==='OL')ol=el;if(!p94&&el.tagName==='P'&&/94%/.test(el.textContent))p94=el;el=el.nextElementSibling;}
    if(!ol)return false;
    var fold=h2.closest('details');if(fold)fold.open=true;
    var g=document.createElement('div');g.className='kaP-steps';
    [].slice.call(ol.children).forEach(function(li,i){
      var t=li.textContent.trim(),k=t.indexOf(':'),h=k>0?t.slice(0,k):'',b=k>0?t.slice(k+1).trim():t;
      var c=document.createElement('div');c.className='kaP-st';
      c.innerHTML='<span class="sn" aria-hidden="true">'+(i+1)+'</span><p class="h">'+esc(h)+'</p><p>'+esc(b)+'</p>';
      g.appendChild(c);
    });
    ol.parentNode.insertBefore(g,ol);ol.style.display='none';ol.setAttribute('aria-hidden','true');
    if(p94){var bx=document.createElement('div');bx.className='kaP-94';bx.innerHTML='<b>94%</b><p>of in-network Nourish patients pay $0. Nourish checks your coverage and sends every claim for you.</p><a class="kaP-btn s" target="_blank" rel="noopener" href="'+NOURISH+'&utm_content=booking_94">Check my coverage and book</a>';p94.parentNode.insertBefore(bx,p94);p94.style.display='none';}
    return true;
  }
  function run(){
    if(document.querySelector('.kaP-sec,.kaP-steps'))return true;
    var hero=document.getElementById('hero');if(!hero)return false;
    if(cfg.t!=='steps'&&!document.querySelector('.kaG-band'))return false; /* wait for the green header */
    css();
    if(cfg.t==='svc'){figure(hero);section(hero,nums()+cost()+revs(cfg.rev));}
    else if(cfg.t==='about'){figure(hero);section(hero,nums()+revs(cfg.rev)+listed());}
    else if(cfg.t==='prov'){figure(hero);section(hero,'<p class="kaP-lbl">At a glance</p><div class="kaP-cards c4">'
        +[['$0','what most in-network clients pay'],['1–2 wks','typical start'],['27','states, all virtual'],['4.99','from 700+ reviews']].map(function(x){return '<div class="kaP-pc"><p class="v">'+x[0]+'</p><p>'+x[1]+'</p></div>';}).join('')
        +'</div>'+listed());}
    else if(cfg.t==='proof'){section(hero,nums()+revs(cfg.rev));}
    else if(cfg.t==='shop'){section(hero,shop(cfg.items,cfg.main)+(cfg.more?'<div class="kaP-cards c2"><div class="kaP-pc"><p class="t">Want 1:1 care instead?</p><p>Most in-network clients pay $0.</p><a class="kaP-btn s" target="_blank" rel="noopener" href="'+NOURISH+'&utm_content='+slug+'_cards">See times + check coverage</a></div><div class="kaP-pc"><p class="t">Free guides</p><p>7 free low-spoon guides for adults.</p><a class="kaP-btn o" href="/free-guides">Get them</a></div></div>':''));}
    else if(cfg.t==='steps'){return steps();}
    return true;
  }
  var k=0;function tick(){var ok=false;try{ok=run()}catch(e){console.warn('KA page types',e)}if(!ok&&++k<30)setTimeout(tick,500)}
  function start(){setTimeout(tick,1800)}
  /* Dec 1, 2026: on svc/about/prov pages, build the photo card + At a glance before first paint (removes a ~0.3 layout shift). Other types keep the 1.8 s wait. */
  function early(){var ok=function(){var h=document.getElementById('hero');return h&&(h.nextElementSibling||document.readyState!=='loading')};if(ok()){tick();return}var mo=new MutationObserver(function(){if(ok()){mo.disconnect();tick()}});mo.observe(document.documentElement,{childList:true,subtree:true})}
  if(/^(svc|about|prov)$/.test(cfg.t))early();else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){console.warn('KA head H29',e)}
/* ---- H30 ka-cta-combine-v1 [92e853d89c40] ---- */
try{

/* KA CTA combine v1 (Nov 28, 2026, Kait): joins the main "See times + check coverage" button and the green "Can't find a time that works?" box (#ka-nobook) into one green card, on every page where they sit together. Undo: delete this block + republish. */
(function(){
  function css(){
    if(document.getElementById('kaC-css'))return;
    var st=document.createElement('style');st.id='kaC-css';
    st.textContent=[
      '.kaC{background:#047857;border-radius:20px;padding:24px;margin:24px 0;box-sizing:border-box;color:#fff;font-family:"Hind Vadodara",sans-serif}',
      '.kaC .kaC-main:hover{background:#ECFDF5!important}',
      '.kaC .kaC-box a:hover{background:rgba(255,255,255,.12)!important}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function imp(el,o){for(var k in o)el.style.setProperty(k,o[k],'important');}
  function isNourish(a){return a&&a.tagName==='A'&&/signup\.nourish\.com/.test(a.getAttribute('href')||'');}
  function mainFrom(el){
    if(!el||el.tagName==='DETAILS'||el.closest('.kaC,.kaP-sec,.kaP-94'))return null;
    if(isNourish(el))return el;
    if(el.tagName==='DIV'||el.tagName==='P'){
      var as=el.querySelectorAll('a');
      if(as.length&&as.length<=2&&isNourish(as[0]))return as[0];
    }
    return null;
  }
  function run(){
    var boxes=[].slice.call(document.querySelectorAll('div#ka-nobook,div.ka-nobook')).filter(function(b){return !b.closest('.kaC')&&!b.getAttribute('data-kac');});
    boxes.forEach(function(box){
      box.setAttribute('data-kac','1');
      var prev=box.previousElementSibling,note=null,main=null,holder=null;
      if(prev&&/No phone calls/i.test(prev.textContent)&&prev.textContent.length<200){note=prev;prev=prev.previousElementSibling;}
      main=mainFrom(prev);if(!main)return;
      holder=prev;
      css();
      var w=box.getBoundingClientRect().width;
      var card=document.createElement('div');card.className='kaC';
      if(w>200)card.style.maxWidth=Math.max(w,520)+'px';
      box.parentNode.insertBefore(card,box);
      main.classList.add('kaC-main');
      card.appendChild(main);
      imp(main,{display:'flex',width:'100%','min-height':'54px','align-items':'center','justify-content':'center','box-sizing':'border-box',padding:'0 22px','border-radius':'999px',background:'#fff',color:'#065F46','-webkit-text-fill-color':'#065F46',border:'0','font-family':'"Fira Sans",sans-serif','font-weight':'700','font-size':'18px','text-decoration':'none','box-shadow':'none',margin:'0',transform:'none'});
      [].slice.call(main.querySelectorAll('*')).forEach(function(k){imp(k,{color:'#065F46','-webkit-text-fill-color':'#065F46'});});
      if(note){note.classList.add('kaC-note');card.appendChild(note);}
      box.classList.add('kaC-box');
      card.appendChild(box);
      imp(box,{background:'transparent','box-shadow':'none',border:'0','border-top':'1px solid rgba(255,255,255,.3)','border-radius':'0',margin:'20px 0 0',padding:'18px 0 0','max-width':'none',width:'100%'});
      [].slice.call(box.querySelectorAll('a')).forEach(function(a){imp(a,{background:'transparent',color:'#fff','-webkit-text-fill-color':'#fff',border:'2px solid #fff','box-shadow':'none'});[].slice.call(a.querySelectorAll('*')).forEach(function(k){imp(k,{color:'#fff','-webkit-text-fill-color':'#fff'});});});
      if(note){imp(note,{margin:'12px 0 0',color:'#ECFDF5','-webkit-text-fill-color':'#ECFDF5','text-align':'center','font-size':'15px'});[].slice.call(note.querySelectorAll('*')).forEach(function(k){imp(k,{color:'#fff','-webkit-text-fill-color':'#fff'});});}
      if(holder!==main){
        [].slice.call(holder.querySelectorAll('a')).forEach(function(a){if(/calendly\.com\/kaitlynashner\/free-fit-call/.test(a.getAttribute('href')||'')&&box.querySelector('a[href*="free-fit-call"]'))a.style.display='none';});
        if(!holder.textContent.trim()||![].slice.call(holder.querySelectorAll('a')).some(function(a){return a.style.display!=='none';}))holder.style.display='none';
      }
    });
  }
  var k=0;function tick(){try{run()}catch(e){console.warn('KA CTA combine',e)}if(++k<12)setTimeout(tick,800)}
  function start(){setTimeout(tick,2200)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){console.warn('KA head H30',e)}
/* ---- H31 ka-fixes-v1 [84a858cd4690] ---- */
try{

/* KA fixes v1 (Nov 28, 2026, Kait's phone screenshots): (1) "Not ready to book?" workbook card had ~130px empty space on phones; (2) review-card style (quote mark + green name band) was also hitting non-review items like "Trans-Affirming Support"; now only real reviews get it; (3) dark bold text on green headers. Undo: delete this block + republish. */
(function(){
  var st=document.createElement('style');st.id='kaF-css';
  st.textContent=[
    '@media (max-width:900px){#ka-wbs .ka-wbs-in > div{flex:0 0 auto!important;min-height:0!important}}',
    'html body #serviceDescription dl > div.ka-notq.ka-notq{border:1px solid #A7F3D0!important;border-radius:16px!important;background:#fff!important;padding:20px 24px!important;display:flex!important;flex-direction:column!important;gap:8px}',
    'html body #serviceDescription dl > div.ka-notq.ka-notq::before{content:none!important;display:none!important}',
    'html body #serviceDescription dl > div.ka-notq.ka-notq > dt{margin:0!important;padding:0!important;background:transparent!important;color:#064E3B!important;-webkit-text-fill-color:#064E3B!important;font-family:"Fira Sans",sans-serif!important;font-weight:700!important;font-size:22px!important;line-height:1.25!important}',
    'html body #serviceDescription dl > div.ka-notq.ka-notq > dt *{color:#064E3B!important;-webkit-text-fill-color:#064E3B!important}',
    'html body #serviceDescription dl > div.ka-notq.ka-notq > dd{margin:0!important;padding:0!important}',
    'html body #serviceDescription dl > div.ka-notq.ka-notq > dd > :last-child{margin-bottom:0!important;padding-bottom:0!important}',
    'html body #serviceDescription dl > div.ka-plain.ka-plain{border:0!important;background:transparent!important;padding:0!important;box-shadow:none!important;border-radius:0!important}',
    'html body #serviceDescription dl > div.ka-plain.ka-plain::before{content:none!important;display:none!important}',
    'html body #serviceDescription dl > div.ka-notq:empty,html body #serviceDescription dl > div.ka-plain:empty{display:none!important}',
    'div#hero.kaI strong,div#hero.kaI b,.kaG-band strong,.kaG-band b{color:#fff!important;-webkit-text-fill-color:#fff!important}'
  ].join('\n');
  (document.head||document.documentElement).appendChild(st);
  function isQuote(div){
    var dd=div.querySelector('dd'),dt=div.querySelector('dt');if(!dd||!dt)return false;
    var t=dd.textContent.trim();
    if(!/^["“]/.test(t))return false;
    var n=(t.match(/["“][^"”]{12,}["”]/g)||[]).length;
    return n<=1;
  }
  function run(){
    [].slice.call(document.querySelectorAll('#serviceDescription dl > div')).forEach(function(div){
      if(div.getAttribute('data-kaq'))return;
      div.setAttribute('data-kaq','1');
      if(!div.querySelector('dt')){div.classList.add('ka-plain');return;}
      if(!isQuote(div)){div.classList.add('ka-notq');var dd=div.querySelector('dd');if(dd&&(dd.querySelector('details,dl,ul,ol')||dd.textContent.trim().length>500))div.classList.add('ka-plain');}
    });
  }
  var k=0;function tick(){try{run()}catch(e){console.warn('KA fixes',e)}if(++k<8)setTimeout(tick,700)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
})();

}catch(e){console.warn('KA head H31',e)}
/* ---- H32 (function(){   var ICON={     ed:'<path d="M12 20s-7-4.4-7-1 [d188fb5bf79a] ---- */
try{

(function(){
  var ICON={
    ed:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    lg:'<circle cx="9" cy="9" r="3"/><circle cx="16" cy="10" r="2.5"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5"/><path d="M14.5 15.2c.5-.2 1-.3 1.5-.3 2 0 3.6 1.2 4.3 3.6"/>',
    cb:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    nd:'<path d="M7 9a3 3 0 1 0 0 6c2.5 0 4-3 5-3s2.5 3 5 3a3 3 0 1 0 0-6c-2.5 0-4 3-5 3S9.5 9 7 9z"/>',
    gi:'<path d="M6 4v6a6 6 0 0 0 12 0V4"/><path d="M12 16v4"/>',
    mid:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>'
  };
  var OUT='https://www.outcarehealth.org/provider/listing/kaitlyn-ashner-rdn-ld/';
  var LGB='https://lgbtqhealthcaredirectory.org/provider/kaitlyn-ashner';
  var GROUPS=[
    ['ed','Eating disorders','ANAD · Alliance for Eating Disorders (findEDhelp) · EDRD Pro'],
    ['lg','LGBTQIA+','<a href="'+OUT+'" target="_blank" rel="noopener">OutCare</a> · <a href="'+LGB+'" target="_blank" rel="noopener">LGBTQ+ Healthcare Directory</a> \u00b7 QHub Health (MI) \u00b7 <a href="https://cosprismcollective.org/physical-health/kaitlyn-ashner-rdn-ld/" target="_blank" rel="noopener">Prism (CO)</a>'],
    ['cb','EDS + complex bodies','<a href="https://www.ehlers-danlos.com/directory/kaitlyn-ashner/" target="_blank" rel="noopener">Ehlers-Danlos Society</a>'],
    ['nd','Neurodivergent + sensory','Neurodivergent Practitioners \u00b7 STAR Institute'],
    ['gi','Gut health','Nerva'],
    ['mid','More directories','<a href="https://www.dietitiancentral.com/rd/rd_detail.cfm?id=1519" target="_blank" rel="noopener">DietitianCentral</a> \u00b7 Menopause Daily \u00b7 Well Badger (WI) \u00b7 SACRD (San Antonio)']
  ];
  function svg(k){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[k]+'</svg>';}
  function css(){
    if(document.getElementById('kaD-css'))return;
    var st=document.createElement('style');st.id='kaD-css';
    st.textContent=[
      '.kaD{background:#fff;border:1px solid #A7F3D0;border-radius:20px;overflow:hidden;font-family:"Hind Vadodara",sans-serif;color:#064E3B;text-align:left;margin:8px 0;width:100%;box-sizing:border-box}',
      '.kaD-top{background:#047857;color:#fff;display:flex;align-items:center;gap:18px;padding:20px 24px}',
      '.kaD-n{font-family:"Fira Sans",sans-serif;font-weight:800;font-size:64px;line-height:.9;color:#fff}',
      '.kaD p{margin:0!important}',
      '.kaD-eb{font-family:"Fira Sans",sans-serif;font-weight:600;font-size:13px!important;letter-spacing:.08em;text-transform:uppercase;color:#D1FAE5!important}',
      '.kaD-h{font-family:"Fira Sans",sans-serif;font-weight:700;font-size:22px!important;line-height:1.2!important;color:#fff!important;-webkit-text-fill-color:#fff}',
      '.kaD-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:18px}',
      '.kaD-t{display:flex;gap:12px;align-items:flex-start;background:#ECFDF5;border-radius:14px;padding:14px}',
      '.kaD-ic{flex:0 0 40px;width:40px;height:40px;border-radius:12px;background:#047857;display:flex;align-items:center;justify-content:center}',
      '.kaD-l{font-family:"Fira Sans",sans-serif;font-weight:600;font-size:16px!important;letter-spacing:.05em;text-transform:uppercase;color:#047857!important}',
      '.kaD-v{font-family:"Fira Sans",sans-serif;font-weight:700;font-size:16px!important;line-height:1.35!important;color:#064E3B!important;margin-top:2px!important}',
      '.kaD-v a{color:#064E3B!important;text-decoration:underline;text-decoration-color:#6EE7B7;text-underline-offset:3px}',
      '.kaD-press{border-top:1px solid #D1FAE5;padding:12px 24px 14px;font-size:15px!important;color:#065F46!important;max-width:none!important;display:block;width:100%;box-sizing:border-box}',
      '.kaD-press b{font-family:"Fira Sans",sans-serif;font-weight:700}',
      '.kaD-strip{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 14px;font-family:"Hind Vadodara",sans-serif;font-size:15px;color:#065F46}',
      '.kaD-strip b{font-family:"Fira Sans",sans-serif;font-weight:700;color:#047857}',
      '.kaD-strip a{font-family:"Fira Sans",sans-serif;font-weight:600;color:#047857!important}',
      '@media (max-width:900px){.kaD-grid{grid-template-columns:minmax(0,1fr);gap:10px;padding:14px}.kaD-top{padding:18px}.kaD-n{font-size:52px}.kaD-h{font-size:19px!important}.kaD-press{padding:12px 18px 14px}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function block(){
    var d=document.createElement('div');d.className='kaD';if(!document.getElementById('ka-dirs'))d.id='ka-dirs';
    d.innerHTML='<div class="kaD-top"><span class="kaD-n" aria-hidden="true">15</span><div><div class="kaD-eb">As listed on</div><p class="kaD-h">I’m listed in 15 care directories</p></div></div>'
      +'<div class="kaD-grid">'+GROUPS.map(function(g){return '<div class="kaD-t"><span class="kaD-ic">'+svg(g[0])+'</span><div><div class="kaD-l">'+g[1]+'</div><p class="kaD-v">'+g[2]+'</p></div></div>';}).join('')+'</div>'
      +'<p class="kaD-press">Also quoted in <b>EatingWell</b></p>';
    return d;
  }
  function run(){
    var targets=[].slice.call(document.querySelectorAll('.kaP-listed, #ka-trust .bd'));
    var olds=[].slice.call(document.querySelectorAll('#main-content p, #main-content div')).filter(function(e){return e.children.length<4&&/^\W*Listed on EDRD ?pro/i.test(e.textContent.trim())&&e.textContent.length<160;});
    if(!targets.length&&!olds.length&&!document.querySelector('.ka-hA-strip:not([data-kad])'))return false;
    css();
    targets.forEach(function(t){if(t.getAttribute('data-kad'))return;t.setAttribute('data-kad','1');var b=block();t.parentNode.insertBefore(b,t);t.style.display='none';});
    olds.forEach(function(o){o.style.display='none';});
    var s=document.querySelector('.ka-hA-strip:not([data-kad])');
    if(s){s.setAttribute('data-kad','1');s.innerHTML='<div class="kaD-strip"><span>Listed in <b>15 care directories</b>, including ANAD, EDRD Pro, OutCare and the Ehlers-Danlos Society</span>'+(document.getElementById('ka-dirs')?'<a href="#ka-dirs">See all ↓</a>':'')+'</div>';}
    return true;
  }
  var k=0;function tick(){try{run()}catch(e){console.warn('KA dirs',e)}if(++k<14)setTimeout(tick,700)}
  function start(){setTimeout(tick,2400)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
(function(){
  var st=document.createElement('style');st.id='kaPol-css';
  st.textContent=[
    'html body a.ui-button-outline:not(.kaPol-dark){background:#fff!important;border:2px solid #047857!important;border-radius:8px!important;color:#047857!important;-webkit-text-fill-color:#047857!important;padding:10px 22px!important}',
    'html body .kaP-rc.kaP-rc{margin-top:16px!important}',
    'html body p.kaPol-cred,html body p.kaPol-cred *{font-family:"Fira Sans",sans-serif!important;font-weight:700!important;color:#065F46!important;-webkit-text-fill-color:#065F46!important}'
  ].join('\n');
  document.head.appendChild(st);
  function hueY(c){var m=c&&c.match(/[\d.]+/g);if(!m||m.length<3)return false;var r=+m[0],g=+m[1],b=+m[2],al=m.length>3?+m[3]:1;if(al<0.05)return false;var mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx-mn<12)return false;var h=mx===r?60*((g-b)/(mx-mn)):mx===g?60*((b-r)/(mx-mn)+2):60*((r-g)/(mx-mn)+4);if(h<0)h+=360;return h>=25&&h<=70;}
  function swapEmoji(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(/[\u{1F7E1}\u{1F7E0}]/u.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\u{1F7E1}/gu,'\u{1F4AC}').replace(/\u{1F7E0}/gu,'\u{2709}\u{FE0F}');}}
  function run(){
    swapEmoji(document.body);
    [].slice.call(document.querySelectorAll('.ka-prov-small a.ka-tap')).forEach(function(x){x.style.setProperty('background-color','#D1FAE5','important');});
    (function(){
      var cred=null;var box=null;[].slice.call(document.querySelectorAll('p.kaPol-cred')).forEach(function(c){if(cred)return;var bx=c.closest('.text-left')||c.closest('#hero .mx-auto.max-w-2xl');if(bx&&!c.closest('.kaP-sec,.kaD,.kaBox')&&!bx.querySelector('.kaP-fig,.kaP-ph,.kaC')){cred=c;box=bx;}});if(!cred)return;if(!box||box.getAttribute('data-ka1a'))return;box.setAttribute('data-ka1a','1');
      if(!document.getElementById('ka1A-css')){var st=document.createElement('style');st.id='ka1A-css';st.textContent=[
        'html body .ka1A.ka1A{background:#fff!important;border:1px solid #A7F3D0!important;border-top:5px solid #047857!important;border-radius:20px!important;padding:22px 24px!important;box-shadow:0 10px 28px rgba(6,78,59,.08)!important}',
        'html body .ka1A h2{margin-top:0!important}',
        'html body .ka1A-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}',
        'html body .ka1A-chips span{display:inline-flex;align-items:center;gap:6px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:999px;padding:6px 12px;font-family:"Fira Sans",sans-serif;font-weight:600;font-size:16px!important;color:#065F46}',
        'html body .ka1A .mt-4{margin-top:18px!important}',
        'html body .ka1A .ka1A-np{background:#ECFDF5!important;border-radius:12px!important;padding:10px 14px!important;margin-top:12px!important}'
      ].join('\n');document.head.appendChild(st);}
      box.classList.add('ka1A');cred.style.setProperty('display','none','important');
      var ch=document.createElement('div');ch.className='ka1A-chips';var segs=cred.textContent.split('\u00b7').map(function(s){return s.trim();}).filter(function(s){return s&&!/^Kaitlyn Ashner/.test(s);});ch.innerHTML=segs.map(function(s){return '<span>'+(/stars/.test(s)?'\u2605 ':'')+s.replace(/</g,'&lt;')+'</span>';}).join('');cred.parentNode.insertBefore(ch,cred.nextSibling);
      [].slice.call(box.querySelectorAll('p')).forEach(function(p){if(/^\W*No phone calls needed/.test(p.textContent.trim())&&!p.closest('.kaC'))p.classList.add('ka1A-np');});
      var f=box.querySelector('.mt-4 > .flex');if(f){f.style.setProperty('gap','10px','important');[].slice.call(f.children).forEach(function(c){c.style.setProperty('margin','0','important');[].slice.call(c.querySelectorAll('a')).forEach(function(a){a.style.setProperty('margin','0','important');});});}
    })();
    (function(){
      if(!document.getElementById('kaQ2-css')){var st=document.createElement('style');st.id='kaQ2-css';st.textContent='html body blockquote.kaQ{font-style:normal!important;quotes:none!important;margin:16px 0!important} html body .kaQ p::before, html body .kaQ p::after{content:none!important} html body blockquote.kaQ .kaQ-n{margin-top:auto!important}';document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('blockquote')).forEach(function(b){
        if(b.classList.contains('kaQ')||b.closest('.kaP-rv,.rv-card,.kaQ'))return;var q=b.querySelector('.ka-qp');var ps=b.querySelectorAll('p');if(!q||ps.length<2)return;var n=ps[ps.length-1];if(n===q||!/^\(.*\)$/.test(n.textContent.trim()))return;
        b.classList.add('kaQ');q.classList.add('kaQ-q');n.classList.add('kaQ-n');n.textContent=n.textContent.trim().replace(/^\(|\)$/g,'');
      });
      [].slice.call(document.querySelectorAll('p.ka-quote')).forEach(function(p){
        if(p.getAttribute('data-kaq'))return;var a=p.querySelector('.ka-attrib');if(!a)return;p.setAttribute('data-kaq','1');
        var d=document.createElement('div');d.className='kaQ kaQ-solo';var q=document.createElement('p');q.className='kaQ-q';
        var t=p.cloneNode(true);t.querySelector('.ka-attrib').remove();[].slice.call(t.querySelectorAll('br')).forEach(function(x){x.remove()});q.innerHTML=t.innerHTML.trim();
        var nm=document.createElement('p');nm.className='kaQ-n';nm.textContent=a.textContent.trim().replace(/^\(|\)$/g,'');
        d.appendChild(q);d.appendChild(nm);p.parentNode.insertBefore(d,p);p.style.setProperty('display','none','important');
      });
      [].slice.call(document.querySelectorAll('.prose > h2')).forEach(function(h){
        if(h.getAttribute('data-kafq')||!/Quick Questions\s*$/i.test(h.textContent.trim()))return;var n=h.nextElementSibling;
        function isQ(e){return e&&e.tagName==='P'&&e.children.length===1&&e.firstElementChild.tagName==='STRONG'&&e.textContent.trim()===e.firstElementChild.textContent.trim();}
        if(!isQ(n))return;h.setAttribute('data-kafq','1');var wrap=document.createElement('div');wrap.className='kaFQ';
        while(isQ(n)){var d=document.createElement('details');var s=document.createElement('summary');s.textContent=n.textContent.trim();d.appendChild(s);var a=document.createElement('div');a.className='kaFQ-a';var nx=n.nextElementSibling;var rm=n;while(nx&&!isQ(nx)&&!/^H[1-3]$/.test(nx.tagName)&&!(nx.classList&&nx.classList.contains('ka-updated'))){var nn=nx.nextElementSibling;a.appendChild(nx);nx=nn;}d.appendChild(a);wrap.appendChild(d);rm.remove();n=nx;}
        h.parentNode.insertBefore(wrap,h.nextSibling);
      });
      [].slice.call(document.querySelectorAll('.prose > h2')).forEach(function(h){
        if(h.getAttribute('data-katl')||!/Read This in 30 Seconds\s*$/i.test(h.textContent.trim()))return;h.setAttribute('data-katl','1');
        var items=[];var n=h.nextElementSibling;while(n&&n.tagName==='P'&&!n.classList.contains('ka-updated')){items.push(n);n=n.nextElementSibling;}if(!items.length)return;
        var d=document.createElement('div');d.className='kaTL';var hp=document.createElement('p');hp.innerHTML='<strong>⏱️ Read This in 30 Seconds</strong>';d.appendChild(hp);var ul=document.createElement('ul');
        items.forEach(function(p){var li=document.createElement('li');var w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);var tn=w.nextNode();while(tn&&!tn.nodeValue.trim())tn=w.nextNode();if(tn)tn.nodeValue=tn.nodeValue.replace(/^[\s‍️\u{1F000}-\u{1FAFF}☀-➿⏩-⏺]+/u,'');[].slice.call(p.querySelectorAll('.ka-emo')).forEach(function(e){e.remove()});li.innerHTML='<span aria-hidden="true" style="color:#047857;font-weight:800;margin-right:4px">✓ </span>'+p.innerHTML.trim();ul.appendChild(li);p.remove();});
        d.appendChild(ul);h.parentNode.insertBefore(d,h);h.remove();
      });
      if(location.pathname.replace(/\/$/,'')==='/contact'){[].slice.call(document.querySelectorAll('[data-kapop]')).forEach(function(p){var par=p.parentElement;if(getComputedStyle(par).display==='grid'){par.style.setProperty('align-items','stretch','important');[].slice.call(par.children).forEach(function(c){c.style.setProperty('margin','0','important');});}});}
    })();
    (function(){
      if(!document.getElementById('kaRS-css')){var st=document.createElement('style');st.id='kaRS-css';st.textContent=[
        'html body .kaP-pc a.kaP-btn.kaGT{background:#047857!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:#047857!important}',
        'html body .ka-grid p.kaRSb{text-align:left!important;margin-top:auto!important}',
        'html body .ka-grid p.kaRSb a.ka-il{display:inline-flex!important;align-items:center;justify-content:center;min-height:46px;padding:10px 20px!important;border-radius:10px!important;background:#047857!important;background-image:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-family:"Fira Sans",sans-serif!important;font-weight:700!important;text-decoration:none!important;box-shadow:none!important}'
      ].join('\n');document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('.kaP-pc a.kaP-btn')).forEach(function(a){if(/free-guides/.test(a.getAttribute('href')||''))a.classList.add('kaGT');});
      [].slice.call(document.querySelectorAll('.ka-grid p')).forEach(function(p){var a=p.querySelector('a.ka-il');if(a&&p.textContent.trim()===a.textContent.trim()&&/^(Get|Buy)/.test(a.textContent.trim()))p.classList.add('kaRSb');});
    })();
    (function(){
      if(!document.getElementById('kaBF-css')){var st=document.createElement('style');st.id='kaBF-css';st.textContent=[
        'html body #ka-bfin#ka-bfin{text-align:left!important;max-width:720px!important;margin:28px auto!important;background:#fff!important;border:1px solid #A7F3D0!important;border-top:5px solid #047857!important;border-radius:20px!important;padding:26px 28px!important;box-shadow:none!important}',
        'html body #ka-bfin > h2{text-align:left!important;margin:0 0 6px!important;font-family:"Fira Sans",sans-serif!important;font-weight:700!important;font-size:26px!important;color:#064E3B!important}',
        'html body #ka-bfin > p{text-align:left!important;margin:0 0 14px!important}',
        'html body #ka-bfin .ka-bfin-a{justify-content:flex-start!important}',
        'html body #ka-bfin #ka-wbs{margin:22px 0 0!important;background:none!important;border:0!important;padding:0!important;box-shadow:none!important;text-align:left!important;width:100%!important;max-width:none!important}',
        'html body #ka-bfin #ka-wbs .ka-wbs-in .ka-wbs-in, html body #ka-bfin #ka-wbs > .ka-wbs-in{background:#ECFDF5!important;border:1px solid #A7F3D0!important;border-radius:16px!important;max-width:none!important;width:100%!important;box-sizing:border-box}',
        'html body #ka-bfin #ka-wbs .ka-wbs-a{display:block!important;width:fit-content!important;margin-top:10px!important}',
        '@media (max-width:700px){html body #ka-bfin#ka-bfin{padding:20px 16px!important}}'
      ].join('\n');document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('.prose > p[data-ka-rtb]')).forEach(function(p){if(p.classList.contains('kaGS'))return;var a=p.querySelector('a[href*="free-guides"]');if(!a||!/^Get the free guides/.test(a.textContent.trim()))return;p.classList.add('kaGS');
        [['display','flex'],['align-items','center'],['justify-content','space-between'],['gap','14px'],['flex-wrap','wrap'],['background','#fff'],['border','1px solid #A7F3D0'],['border-radius','16px'],['padding','14px 20px'],['margin','18px 0']].forEach(function(k){p.style.setProperty(k[0],k[1],'important');});});
    })();
    (function(){
      if(!document.getElementById('kaFQ-css')){var st=document.createElement('style');st.id='kaFQ-css';st.textContent=[
        'html body .kaFQ{display:flex;flex-direction:column;gap:10px;margin:16px 0 8px;max-width:760px}',
        'html body .kaFQ details{background:#fff;border:1px solid #A7F3D0;border-radius:16px;overflow:hidden}',
        'html body .kaFQ summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 20px;font-family:"Fira Sans",sans-serif;font-weight:700;font-size:17px;color:#064E3B}',
        'html body .kaFQ summary::-webkit-details-marker{display:none}',
        'html body .kaFQ summary::after{content:"+";flex:0 0 28px;height:28px;border-radius:999px;background:#ECFDF5;color:#047857;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px}',
        'html body .kaFQ details[open] summary::after{content:"−";background:#047857;color:#fff}',
        'html body .kaFQ details[open] summary{border-bottom:1px solid #D1FAE5}',
        'html body .kaFQ .kaFQ-a{padding:14px 20px 16px}',
        'html body .kaFQ .kaFQ-a p{margin:0!important}'
      ].join('\n');document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('.prose > h2')).forEach(function(h){
        if(h.getAttribute('data-kafq')||!/FAQs?\s*$/i.test(h.textContent.trim()))return;var n=h.nextElementSibling;if(!n||n.tagName!=='H3')return;h.setAttribute('data-kafq','1');
        var wrap=document.createElement('div');wrap.className='kaFQ';
        while(n&&n.tagName==='H3'){var d=document.createElement('details');var s=document.createElement('summary');s.textContent=n.textContent.trim();d.appendChild(s);var a=document.createElement('div');a.className='kaFQ-a';var nx=n.nextElementSibling;var rm=n;while(nx&&!/^H[1-3]$/.test(nx.tagName)&&!(nx.classList&&nx.classList.contains('ka-updated'))){var nn=nx.nextElementSibling;a.appendChild(nx);nx=nn;}d.appendChild(a);wrap.appendChild(d);rm.remove();n=nx;}
        h.parentNode.insertBefore(wrap,h.nextSibling);
      });
    })();
    [].slice.call(document.querySelectorAll('a')).forEach(function(x){var tx=x.textContent.trim();if(tx.length<=24&&(/^(Read|Learn|See) more/i.test(tx)||/\u2192$/.test(tx))&&!x.closest('nav,header')){x.style.setProperty('white-space','nowrap','important');x.style.setProperty('display','inline-block','important');}});
    (function(){
      if(!document.getElementById('kaBA-css')){var st=document.createElement('style');st.id='kaBA-css';st.textContent=[
        'html body .kaQ .kaQ-n, html body .kaQ .kaQ-q{max-width:none!important}',
        'html body .kaQ.kaQ-solo{max-width:760px}',
        'html body .kaBA{display:flex;flex-direction:column;gap:10px;margin:18px 0 14px;max-width:760px}',
        'html body .kaBA-h{font-family:"Fira Sans",sans-serif!important;font-weight:800!important;font-size:24px!important;line-height:1.2!important;color:#064E3B!important;margin:0 0 4px!important;max-width:none!important}',
        'html body .kaBA-r{display:grid;grid-template-columns:minmax(0,1fr) 28px minmax(0,1fr);gap:8px;align-items:stretch}',
        'html body .kaBA-l{font-family:"Fira Sans",sans-serif;font-weight:700;font-size:16px!important;letter-spacing:.05em;text-transform:uppercase}',
        'html body .kaBA-b{background:#fff;border:1px dashed #A7F3D0;border-radius:12px;padding:12px 14px;font-size:16px;color:#3F6B5C;display:flex;align-items:center;gap:8px}',
        'html body .kaBA-a{background:#fff;border:2px solid #047857;border-radius:12px;padding:12px 14px;font-size:16px;font-weight:600;color:#064E3B;display:flex;align-items:center}',
        'html body .kaBA-x{display:flex;align-items:center;justify-content:center;color:#047857;font-weight:800;font-size:20px}',
        '@media (max-width:700px){html body .kaBA-r{grid-template-columns:minmax(0,1fr)} html body .kaBA-x{transform:rotate(90deg);height:18px} html body .kaBA-lab{display:none!important}}'
      ].join('\n');document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('.ins-ba')).forEach(function(ba){
        if(ba.getAttribute('data-kaba'))return;var items=[].slice.call(ba.querySelectorAll('.ins-bap'));if(!items.length)return;
        var rows=items.map(function(p){var emo=p.querySelector('.ka-emo');var e=emo?emo.textContent.trim():'';var t=p.textContent.replace(e,'').trim();var parts=t.split('→');if(parts.length<2)return null;return [e,parts[0].trim(),parts.slice(1).join('→').trim()];});
        if(rows.some(function(r){return !r}))return;ba.setAttribute('data-kaba','1');
        var d=document.createElement('div');d.className='kaBA';
        var h='<p class="kaBA-h">Where many clients start, and where we head</p><div class="kaBA-r kaBA-lab"><span class="kaBA-l" style="color:#3F6B5C">Before</span><span></span><span class="kaBA-l" style="color:#047857">With support</span></div>';
        rows.forEach(function(r){var a=r[2].charAt(0).toUpperCase()+r[2].slice(1);h+='<div class="kaBA-r"><div class="kaBA-b"><span aria-hidden="true">'+r[0]+'</span><span>'+r[1]+'</span></div><div class="kaBA-x" aria-hidden="true">→</div><div class="kaBA-a"><span style="position:absolute;left:-9999px">becomes </span>'+a+'</div></div>';});
        d.innerHTML=h;ba.parentNode.insertBefore(d,ba);ba.style.setProperty('display','none','important');
      });
    })();
    (function(){
      if(!document.getElementById('kaBox-css')){var st=document.createElement('style');st.id='kaBox-css';st.textContent='html body .kaBox{background:#fff;border:1px solid #A7F3D0;border-radius:20px;padding:26px 30px;margin:28px 0} html body .kaBox > :first-child{margin-top:0!important} html body .kaBox > :last-child{margin-bottom:0!important} @media (max-width:900px){html body .kaBox{padding:20px 18px}}';document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('.prose > h2')).forEach(function(h){
        if(h.closest('.kaBox'))return;var n=h.nextElementSibling;if(!n||!n.classList.contains('ka-contact'))return;
        var box=document.createElement('div');box.className='kaBox';h.parentNode.insertBefore(box,h);
        var cur=h;while(cur&&!(cur!==h&&/^H[12]$/.test(cur.tagName))&&!(cur.classList&&cur.classList.contains('ka-updated'))){var nx=cur.nextElementSibling;box.appendChild(cur);cur=nx;}
      });
    })();
    (function(){
      if(!document.getElementById('kaK3-css')){var st=document.createElement('style');st.id='kaK3-css';st.textContent=[
        'html body .kaTL.kaTL{background:#fff;border:1px solid #A7F3D0;border-top:5px solid #047857;border-radius:16px;padding:16px 22px 10px;margin:24px 0}',
        'html body .kaTL > p, html body .kaTL > ul{background:none!important;border:0!important;border-radius:0!important;margin:0!important;padding:0!important;box-shadow:none!important}',
        'html body .kaTL > p{margin-bottom:8px!important}',
        'html body .kaTL > ul{list-style:none!important}',
        'html body .kaTL > ul > li{list-style:none!important;padding:5px 0!important;margin:0!important;border:0!important}',
        'html body .kaTL > ul > li p, html body .kaTL > ul > li > *{margin:0!important}',
        'html body .kaTL > ul > li::before, html body .kaTL > ul > li::marker{content:none!important;display:none!important}',
        'html body .kaQA{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0 8px}',
        'html body .kaQA-c{background:#fff;border:1px solid #A7F3D0;border-radius:16px;padding:18px 22px}',
        'html body .kaQA-c:last-child:nth-child(odd){grid-column:1/-1}',
        'html body .kaQA-c > h3{margin:0 0 6px!important;font-family:"Fira Sans",sans-serif!important;font-size:19px!important;color:#047857!important;-webkit-text-fill-color:#047857!important}',
        'html body .kaQA-c > p{margin:0!important}',
        '@media (max-width:900px){html body .kaQA{grid-template-columns:minmax(0,1fr)}}'
      ].join('\n');document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('.prose > p')).forEach(function(p){
        if(p.closest('.kaTL'))return;if(!/^\W*Read This in 30 Seconds/i.test(p.textContent.trim()))return;var ul=p.nextElementSibling;if(!ul||ul.tagName!=='UL')return;
        var d=document.createElement('div');d.className='kaTL';p.parentNode.insertBefore(d,p);d.appendChild(p);d.appendChild(ul);p.style.setProperty('border','0','important');p.style.setProperty('padding','0','important');p.style.setProperty('background','none','important');[].slice.call(ul.children).forEach(function(li){var w=document.createTreeWalker(li,NodeFilter.SHOW_TEXT);var tn=w.nextNode();if(tn)tn.nodeValue=tn.nodeValue.replace(/^[\s\u200d\ufe0f\u{1F000}-\u{1FAFF}\u2600-\u27BF\u23E9-\u23FA]+/u,'');var ck=document.createElement('span');ck.setAttribute('aria-hidden','true');ck.textContent='\u2713 ';ck.style.cssText='color:#047857;font-weight:800;margin-right:4px';(li.firstElementChild&&li.firstElementChild.tagName==='P'?li.firstElementChild:li).insertBefore(ck,(li.firstElementChild&&li.firstElementChild.tagName==='P'?li.firstElementChild:li).firstChild);});
      });
      [].slice.call(document.querySelectorAll('.prose > h2')).forEach(function(h){
        if(h.getAttribute('data-kaqa')||!/Quick Questions/i.test(h.textContent))return;h.setAttribute('data-kaqa','1');
        var g=document.createElement('div');g.className='kaQA';var n=h.nextElementSibling;var cards=0;
        while(n&&n.tagName==='H3'){var a=n.nextElementSibling;var c=document.createElement('div');c.className='kaQA-c';var nn=a&&a.tagName==='P'?a.nextElementSibling:a;c.appendChild(n);if(a&&a.tagName==='P')c.appendChild(a);g.appendChild(c);cards++;n=nn;}
        if(cards)h.parentNode.insertBefore(g,h.nextSibling);
      });
    })();
    (function(){
      if(!document.getElementById('kaQ-css')){var st=document.createElement('style');st.id='kaQ-css';st.textContent=[
        'html body .kaQ.kaQ{background:#fff!important;border:1px solid #D1FAE5!important;border-top:5px solid #047857!important;border-radius:16px!important;padding:18px 24px 0!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:none!important;text-align:left!important}',
        'html body .kaQ.kaQ::before{content:"\\201C";display:block;font-family:"Fira Sans",sans-serif;font-weight:800;font-size:56px;line-height:.6;margin-top:12px;color:#047857}',
        'html body .kaQ .kaQ-q{color:#064E3B!important;-webkit-text-fill-color:#064E3B!important;margin:10px 0 18px!important;font-size:17px!important;line-height:1.6!important;background:none!important;padding:0!important;border:0!important}',
        'html body .kaQ .kaQ-n{display:block!important;margin:auto -24px 0!important;padding:12px 24px!important;background:#047857!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-family:"Fira Sans",sans-serif!important;font-weight:700!important;font-size:16px!important}',
        'html body .kaQ .kaQ-n *{color:#fff!important;-webkit-text-fill-color:#fff!important;font:inherit!important}',
        'html body .ins-faq-tools.ins-faq-tools{justify-content:flex-start!important;margin:-6px 0 14px!important}'
      ].join('\n');document.head.appendChild(st);}
      [].slice.call(document.querySelectorAll('.ins-card')).forEach(function(c){
        if(c.classList.contains('kaQ'))return;var q=c.querySelector('.ka-qp');if(!q)return;var ps=c.querySelectorAll('p');var n=ps[ps.length-1];if(n===q)return;
        c.classList.add('kaQ');q.classList.add('kaQ-q');n.classList.add('kaQ-n');
      });
      [].slice.call(document.querySelectorAll('p.ins-quote')).forEach(function(p){
        if(p.getAttribute('data-kaq'))return;var a=p.querySelector('.ka-attrib');if(!a)return;p.setAttribute('data-kaq','1');
        var d=document.createElement('div');d.className='kaQ kaQ-solo';var q=document.createElement('p');q.className='kaQ-q';
        var t=p.cloneNode(true);t.querySelector('.ka-attrib').remove();[].slice.call(t.querySelectorAll('br')).forEach(function(b){b.remove()});q.innerHTML=t.innerHTML.trim();
        var n=document.createElement('p');n.className='kaQ-n';n.textContent=a.textContent.trim().replace(/^\(|\)$/g,'');
        d.appendChild(q);d.appendChild(n);p.parentNode.insertBefore(d,p);p.style.setProperty('display','none','important');
      });
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var nd;while(nd=w.nextNode()){if(nd.nodeValue.indexOf('��')>-1)nd.nodeValue=nd.nodeValue.replace(/��/g,'\u{1F4B5}');}
    })();
    (function(){
      function lum(c){var m=c&&c.match(/[\d.]+/g);if(!m||m.length<3)return null;if(m.length>3&&+m[3]<0.5)return null;return (0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255;}
      [].slice.call(document.querySelectorAll('.kaP-rc, .ka-hA-card')).forEach(function(c){
        if(c.getAttribute('data-kacard'))return;c.setAttribute('data-kacard','1');
        var p=c.parentElement;var ph=null;
        if(p&&p.querySelector('img')&&!c.contains(p.querySelector('img'))){ph=p;p.parentElement.insertBefore(c,p.nextSibling);var np=c.parentElement;if(getComputedStyle(np).display.indexOf('flex')>-1){np.style.setProperty('flex-direction','column','important');np.style.setProperty('align-items','flex-start','important');}}
        else{ph=c.previousElementSibling;}
        [['position','static'],['left','auto'],['right','auto'],['bottom','auto'],['top','auto'],['transform','none'],['margin','14px 0 0 0'],['width','fit-content'],['max-width','100%']].forEach(function(k){c.style.setProperty(k[0],k[1],'important');});
        if(ph&&c.offsetParent){var d=Math.round(ph.getBoundingClientRect().left-c.getBoundingClientRect().left);if(d>4)c.style.setProperty('margin-left',d+'px','important');}
      });
      [].slice.call(document.querySelectorAll('a, button')).forEach(function(b){
        if(!b.textContent.trim()||b.closest('.kaD,nav,header'))return;
        var els=[b].concat([].slice.call(b.querySelectorAll('*'))).filter(function(x){return [].some.call(x.childNodes,function(n){return n.nodeType===3&&n.nodeValue.trim();});});
        els.forEach(function(x){var xs=getComputedStyle(x);var tv=lum(xs.webkitTextFillColor);if(tv===null)tv=lum(xs.color);if(tv===null)return;var bg=null;var e=x;while(e&&e!==document.body){var cs=getComputedStyle(e);var l=lum(cs.backgroundColor);if(l!==null){bg=l;break;}if(cs.backgroundImage&&cs.backgroundImage!=='none'){break;}e=e.parentElement;}if(bg===null)return;
          var fix=null;if(bg>0.8&&tv>0.8)fix='#047857';else if(bg<0.3&&tv<0.45)fix='#ffffff';
          if(fix){x.style.setProperty('color',fix,'important');x.style.setProperty('-webkit-text-fill-color',fix,'important');}});
      });
    })();
    [].slice.call(document.querySelectorAll('a.ui-button-outline')).forEach(function(a){if(a.closest('#hero.kaI,.kaG-band,.kaC,footer'))a.classList.add('kaPol-dark');});
    [].slice.call(document.querySelectorAll('p')).forEach(function(p){if(!p.classList.contains('kaPol-cred')&&/^Kaitlyn Ashner, RDN/.test(p.textContent.trim())&&p.textContent.length<220)p.classList.add('kaPol-cred');});
    [].slice.call(document.querySelectorAll('body div, body section, body aside, body p, body details, body li, body span, body a')).forEach(function(e){
      if(e.getAttribute('data-kapol'))return;var s=getComputedStyle(e);var hit=false;
      if(hueY(s.backgroundColor)){e.style.setProperty('background-color','#ECFDF5','important');e.style.setProperty('background-image','none','important');hit=true;}
      if(parseFloat(s.borderTopWidth)>0&&hueY(s.borderTopColor)){e.style.setProperty('border-color','#A7F3D0','important');hit=true;}
      if(parseFloat(s.borderLeftWidth)>0&&hueY(s.borderLeftColor)){e.style.setProperty('border-left-color','#047857','important');hit=true;}
      if(hit)e.setAttribute('data-kapol','1');
    });
    [].slice.call(document.querySelectorAll('.prose > p')).forEach(function(p){
      if(p.getAttribute('data-kapop')||location.pathname.replace(/\/$/,'')!=='/contact')return;var s=getComputedStyle(p);
      if(s.backgroundColor!=='rgb(255, 255, 255)'||parseFloat(s.borderRadius)<10)return;
      p.setAttribute('data-kapop','1');
      p.style.setProperty('border-radius','16px','important');
      p.style.setProperty('border-left','6px solid #047857','important');
      if(/clients tell me most/i.test(p.textContent)){
        p.style.setProperty('background','#047857','important');
        [p].concat([].slice.call(p.querySelectorAll('*'))).forEach(function(e){e.style.setProperty('color','#fff','important');e.style.setProperty('-webkit-text-fill-color','#fff','important');});
      }
    });
  }
  var k=0;function tick(){try{run()}catch(e){console.warn('KA polish',e)}if(++k<10)setTimeout(tick,900)}
  function start(){setTimeout(tick,2000)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){console.warn('KA head H32',e)}
/* ---- H33 (function(){if(typeof window.gtag==='function')return; windo [926ef9edec66] ---- */
try{

(function(){if(typeof window.gtag==='function')return;
window.gtag=function(cmd,name,params){if(cmd!=='event'||!name)return;var p={};params=params||{};for(var k in params){if(k!=='transport_type'&&k!=='event_callback'&&k!=='event_timeout')p[k]=params[k];}
try{if(window.zaraz&&typeof window.zaraz.track==='function')window.zaraz.track(name,p);}catch(e){}};})();

}catch(e){console.warn('KA head H33',e)}
/* ---- H34 (function(){function add(){if(document.getElementById('ka-cr [0c807d71b3c6] ---- */
try{

(function(){function add(){if(document.getElementById('ka-crisis'))return;var host=null,ps=document.querySelectorAll('p');for(var i=ps.length-1;i>=0;i--){if(/informational purposes/i.test(ps[i].textContent)){host=ps[i];break;}}
var p=document.createElement('p');p.id='ka-crisis';p.setAttribute('role','note');p.style.cssText='margin-top:8px;font-size:0.95em;';
function a(t,h){var x=document.createElement('a');x.href=h;x.textContent=t;x.style.textDecoration='underline';return x;}
p.append('In crisis? Call or text ',a('988','tel:988'),'. Eating disorder helpline (weekdays): National Alliance for Eating Disorders, ',a('(866) 662-1235','tel:+18666621235'),'. In an emergency, call ',a('911','tel:911'),'.');
if(host){host.insertAdjacentElement('afterend',p);}else{(document.querySelector('footer')||document.body).appendChild(p);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();})();

}catch(e){console.warn('KA head H34',e)}
/* ---- H35 (function(){if(!/^\/(arfid-self-check|adhd-eating-self-check [4cc0b5c19311] ---- */
try{

(function(){if(!/^\/(arfid-self-check|adhd-eating-self-check)\/?$/.test(location.pathname))return;
var css=document.createElement('style');css.id='ka-help-css';css.textContent='.ka-help{border-left:4px solid #047857!important}.ka-help ul{margin:6px 0 0;padding-left:20px}.ka-help li{margin:4px 0}.ka-help a{color:#047857;text-decoration:underline}';document.head.appendChild(css);
function a(t,h){var x=document.createElement('a');x.href=h;x.textContent=t;return x;}
function li(parts){var l=document.createElement('li');parts.forEach(function(p){l.append(p)});return l;}
function card(){var d=document.createElement('div');d.className='kq-box ka-help';d.setAttribute('role','note');
var h=document.createElement('h3');h.textContent='🆘 Need help right now?';
var p=document.createElement('p');p.textContent="If eating feels unsafe today, or you're having thoughts of hurting yourself, you don't have to wait.";
var u=document.createElement('ul');
u.append(li(['Call or text ',a('988','tel:988'),', any time.']));
u.append(li(['Text HOME to ',a('741741','sms:741741'),'.']));
u.append(li(['Eating disorder helpline (weekdays): National Alliance for Eating Disorders, ',a('(866) 662-1235','tel:+18666621235'),'.']));
u.append(li(['In an emergency, call ',a('911','tel:911'),'.']));
d.append(h,p,u);return d;}
function check(){['ka-arfid','ka-adhd'].forEach(function(id){var r=document.getElementById(id);if(!r||!r.querySelector('.kq-rtitle')||r.querySelector('.ka-help'))return;var c=r.querySelector('.kq-ctas');if(c)c.parentNode.insertBefore(card(),c);else r.appendChild(card());});}
function start(){new MutationObserver(check).observe(document.body,{childList:true,subtree:true});check();}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);})();

}catch(e){console.warn('KA head H35',e)}
/* ---- H36 (function(){if(location.pathname.indexOf('/blog/')!==0)retur [eea13df966f4] ---- */
try{
(function(){if(location.pathname.indexOf('/blog/')!==0)return;var M={"doi.org/10.14309/ajg.0000000000001036":"Lacy et al. (2021). ACG Clinical Guideline: Management of Irritable Bowel Syndrome. American Journal of Gastroenterology.","doi.org/10.1016/j.cgh.2025.02.015":"Aziz et al. (2025). AGA Clinical Practice Update on GI Manifestations and Autonomic or Immune Dysfunction in Hypermobile Ehlers-Danlos Syndrome: Expert Review. Clinical Gastroenterology and Hepatology.","doi.org/10.1007/s10620-020-06264-9":"Weinstock et al. (2021). Mast Cell Activation Syndrome: A Primer for the Gastroenterologist. Digestive Diseases and Sciences.","doi.org/10.1515/dx-2020-0005":"Afrin et al. (2021). Diagnosis of mast cell activation syndrome: a global \"consensus-2\". Diagnosis.","doi.org/10.1210/jc.2017-01658":"Hembree et al. (2017). Endocrine Treatment of Gender-Dysphoric/Gender-Incongruent Persons: An Endocrine Society Clinical Practice Guideline. Journal of Clinical Endocrinology and Metabolism.","doi.org/10.1001/jama.2026.12181":"Camilleri (2026). Gastroparesis: A Review. JAMA.","doi.org/10.1002/eat.22643":"Nazar et al. (2016). The risk of eating disorders comorbid with attention-deficit/hyperactivity disorder: A systematic review and meta-analysis. International Journal of Eating Disorders.","doi.org/10.1007/s11894-024-00924-w":"Hamilton (2024). Mast Cell Activation Syndrome and Gut Dysfunction: Diagnosis and Management. Current Gastroenterology Reports.","doi.org/10.1080/15374416.2020.1738236":"Zickgraf et al. (2022). Rigidity and Sensory Sensitivity: Independent Contributions to Selective Eating in Children, Adolescents, and Young Adults. Journal of Clinical Child and Adolescent Psychology.","doi.org/10.1177/13623613251328059":"Baeza-Velasco et al. (2025). Autism in the context of joint hypermobility, hypermobility spectrum disorders, and Ehlers-Danlos syndromes: A systematic review and prevalence meta-analyses. Autism.","doi.org/10.1016/j.jaip.2023.11.041":"Zaghmout et al. (2024). Low Prevalence of Idiopathic Mast Cell Activation Syndrome Among 703 Patients With Suspected Mast Cell Disorders. Journal of Allergy and Clinical Immunology: In Practice.","doi.org/10.1016/j.autneu.2018.09.003":"Chelimsky and Chelimsky (2018). The gastrointestinal symptoms present in patients with postural tachycardia syndrome: A review of the literature and overview of treatment. Autonomic Neuroscience.","doi.org/10.14309/ajg.0000000000002586":"Topan et al. (2024). Comprehensive Assessment of Nutrition and Dietary Influences in Hypermobile Ehlers-Danlos Syndrome-A Cross-Sectional Study. American Journal of Gastroenterology.","doi.org/10.1007/s00223-022-00972-2":"Verroken et al. (2022). Osteoporosis and Bone Health in Transgender Individuals. Calcified Tissue International.","doi.org/10.1016/j.jns.2015.10.052":"Wang et al. (2015). Gastrointestinal dysfunction in postural tachycardia syndrome. Journal of the Neurological Sciences.","doi.org/10.1016/j.ijdevneu.2016.05.001":"DuBois et al. (2016). Interoception in Autism Spectrum Disorder: A review. International Journal of Developmental Neuroscience.","doi.org/10.1007/s11894-026-01050-5":"Katz et al. (2026). Gastrointestinal Manifestations and Nutrition Support in Hypermobile Ehlers-Danlos, Postural Orthostatic Tachycardia, and Mast Cell Activation Syndromes. Current Gastroenterology Reports.","doi.org/10.1016/j.anai.2025.03.022":"Farley et al. (2025). Prevalence of mast cell activation disorders and hereditary alpha tryptasemia among patients with postural orthostatic tachycardia syndrome and Ehlers-Danlos syndrome: A systematic review. Annals of Allergy, Asthma & Immunology.","doi.org/10.1007/s12402-019-00299-3":"Kutscheidt et al. (2019). Interoceptive awareness in patients with attention-deficit/hyperactivity disorder (ADHD). Attention Deficit and Hyperactivity Disorders.","doi.org/10.1016/j.clnu.2025.11.022":"Topan et al. (2026). Nutrient intake, dietary patterns and relationship to symptoms and comorbidities in hypermobile Ehlers-Danlos syndrome. Clinical Nutrition.","doi.org/10.1111/obr.12266":"Phelan et al. (2015). Impact of weight bias and stigma on quality of care and outcomes for patients with obesity. Obesity Reviews.","doi.org/10.1089/aut.2019.0079":"Raymaker et al. (2020). \"Having All of Your Internal Resources Exhausted Beyond Measure and Being Left with No Clean-Up Crew\": Defining Autistic Burnout. Autism in Adulthood.","doi.org/10.1186/s40337-023-00806-y":"Rasmussen et al. (2023). Eating disorder symptomatology among transgender individuals: a systematic review and meta-analysis. Journal of Eating Disorders.","doi.org/10.3390/nu13051395":"Sánchez-Pérez et al. (2021). Low-Histamine Diets: Is the Exclusion of Foods Justified by Their Histamine Content? Nutrients.","doi.org/10.1007/s10286-021-00772-y":"Smith et al. (2021). High-sodium diet does not worsen endothelial function in female patients with postural tachycardia syndrome. Clinical Autonomic Research.","doi.org/10.3390/nu17101622":"Schröder et al. (2025). Eating Behaviors of Autistic Women with an Eating Disorder. Nutrients.","doi.org/10.1016/j.autneu.2021.102828":"Vernino et al. (2021). Postural orthostatic tachycardia syndrome (POTS): State of the science and clinical care from a 2019 National Institutes of Health Expert Consensus Meeting - Part 1. Autonomic Neuroscience.","doi.org/10.1002/eat.24307":"Inal-Kaleli et al. (2025). Investigating the Presence of Autistic Traits and Prevalence of Autism Spectrum Disorder Symptoms in Anorexia Nervosa: A Systematic Review and Meta-Analysis. International Journal of Eating Disorders.","doi.org/10.2147/ndt.s68763":"Ptacek et al. (2016). Attention deficit hyperactivity disorder and disordered eating behaviors: links, risks, and challenges faced. Neuropsychiatric Disease and Treatment.","doi.org/10.3390/jcm14165636":"Daylor et al. (2025). Defining the Chronic Complexities of hEDS and HSD: A Global Survey of Diagnostic Challenges, Life-Long Comorbidities, and Unmet Needs. Journal of Clinical Medicine.","doi.org/10.1186/s40337-024-00973-6":"MacDonald et al. (2024). Clinical characteristics, treatment course and outcome of adults treated for avoidant/restrictive food intake disorder (ARFID) at a tertiary care eating disorders program. Journal of Eating Disorders.","doi.org/10.1186/s40337-026-01639-1":"Passarini et al. (2026). Bridging autism and eating disorders: a scoping review on repetitive and restrictive behavioral patterns. Journal of Eating Disorders.","doi.org/10.1111/psyp.14750":"Bruton et al. (2025). Diminished Interoceptive Accuracy in Attention-Deficit/Hyperactivity Disorder: A Systematic Review. Psychophysiology.","doi.org/10.1161/hypertensionaha.121.17852":"Breier et al. (2022). Worsening Postural Tachycardia Syndrome Is Associated With Increased Glucose-Dependent Insulinotropic Polypeptide Secretion. Hypertension.","doi.org/10.1371/journal.pdig.0001707":"Pearson et al. (2026). More common than we thought: Hypermobile Ehlers-Danlos Syndrome, comorbidity burden, and long COVID risk in a national cohort. PLOS Digital Health.","doi.org/10.3390/nu13072228":"Hrubisko et al. (2021). Histamine Intolerance-The More We Know the Less We Know. A Review. Nutrients.","doi.org/10.1016/j.jaci.2024.05.025":"Castells et al. (2024). Mast cell activation syndrome: Current understanding and research needs. Journal of Allergy and Clinical Immunology.","doi.org/10.1186/s40337-025-01215-z":"Thomas et al. (2025). Avoidant/restrictive food intake disorder (ARFID) symptoms in gender diverse adults and their relation to autistic traits, ADHD traits, and sensory sensitivities. Journal of Eating Disorders.","doi.org/10.1111/apt.70856":"Kulin et al. (2026). Meta-Analysis: Chronic Gastrointestinal Symptoms and Comorbidities in Hypermobile Ehlers-Danlos Syndrome and Hypermobility Spectrum Disorders. Alimentary Pharmacology & Therapeutics.","doi.org/10.1002/14651858.cd013011.pub2":"Cândido et al. (2021). Immediate-release methylphenidate for attention deficit hyperactivity disorder (ADHD) in adults. Cochrane Database of Systematic Reviews.","doi.org/10.1016/j.anai.2019.03.020":"Chehade et al. (2019). Feeding difficulties in children with non-IgE-mediated food allergic gastrointestinal disorders. Annals of Allergy, Asthma & Immunology.","doi.org/10.1016/j.jaac.2024.04.010":"Kambanis et al. (2025). Prospective 2-Year Course and Predictors of Outcome in Avoidant/Restrictive Food Intake Disorder. Journal of the American Academy of Child and Adolescent Psychiatry.","doi.org/10.14309/ajg.0000000000001874":"Camilleri et al. (2022). ACG Clinical Guideline: Gastroparesis. American Journal of Gastroenterology.","doi.org/10.1007/s11920-017-0795-5":"Thomas et al. (2017). Avoidant/Restrictive Food Intake Disorder: a Three-Dimensional Model of Neurobiology with Implications for Etiology and Treatment. Current Psychiatry Reports.","doi.org/10.1007/s10286-018-0519-x":"Mehr et al. (2018). Gastrointestinal symptoms in postural tachycardia syndrome: a systematic review. Clinical Autonomic Research.","doi.org/10.1038/s41467-020-17794-1":"Warrier et al. (2020). Elevated rates of autism, other neurodevelopmental and psychiatric diagnoses, and autistic traits in transgender and gender-diverse individuals. Nature Communications.","doi.org/10.1016/j.jcte.2024.100349":"Gosiker et al. (2024). Changes in Blood Lipids Following Initiation of Gender Affirming Hormone Therapy: A Systematic Review and Meta-Analysis. Journal of Clinical & Translational Endocrinology.","doi.org/10.1371/journal.pone.0221937":"Kinnaird et al. (2019). Eating as an autistic adult: An exploratory qualitative study. PloS One.","doi.org/10.3390/biom10081181":"Comas-Basté et al. (2020). Histamine Intolerance: The Current State of the Art. Biomolecules.","doi.org/10.1371/journal.pone.0205221":"Wiersema and Godefroid (2018). Interoceptive awareness in attention deficit hyperactivity disorder. PloS One.","doi.org/10.1186/s40337-026-01551-8":"Cobbaert et al. (2026). Investigation of associations between self-reported sensory processing, eating disorder symptoms, neurodivergence, and gender congruence from a lived experience lens. Journal of Eating Disorders.","doi.org/10.3389/fneur.2025.1513199":"Yao et al. (2025). Association of postural orthostatic tachycardia syndrome, hypermobility spectrum disorders, and mast cell activation syndrome in young patients; prevalence, overlap and response to therapy depends on the definition. Frontiers in Neurology.","doi.org/10.14309/ajg.0000000000001538":"Katz et al. (2022). ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease. American Journal of Gastroenterology.","doi.org/10.1016/j.rasd.2015.04.005":"Kuschner et al. (2015). A Preliminary Study of Self-Reported Food Selectivity in Adolescents and Young Adults with Autism Spectrum Disorder. Research in Autism Spectrum Disorders.","doi.org/10.3390/nu13020400":"Schmidt et al. (2021). Macro- and Micronutrient Intake in Children with Avoidant/Restrictive Food Intake Disorder. Nutrients.","doi.org/10.1136/bmjopen-2019-031365":"Demmler et al. (2019). Diagnosed prevalence of Ehlers-Danlos syndrome and hypermobility spectrum disorder in Wales, UK: a national electronic cohort study and case-control comparison. BMJ Open.","doi.org/10.3389/fpsyt.2021.786916":"Csecs et al. (2021). Joint Hypermobility Links Neurodivergence to Dysautonomia and Pain. Frontiers in Psychiatry.","doi.org/10.1177/13623613251314223":"Bayoumi et al. (2025). Food selectivity and eating difficulties in adults with autism and/or ADHD. Autism.","doi.org/10.1016/j.jacadv.2024.101265":"Rahman et al. (2024). Impact of Gender-Affirming Hormonal Therapy on Cardiovascular Risk Factors in Transgender Health: An Updated Meta-Analysis. JACC. Advances.","doi.org/10.1111/nmo.70305":"Kulin et al. (2026). Gastrointestinal Symptoms and Systemic Comorbidities in Patients With POTS: A Systematic Review and Meta-Analysis. Neurogastroenterology & Motility.","doi.org/10.1097/yco.0000000000000896":"Keski-Rahkonen and Ruusunen (2023). Avoidant-restrictive food intake disorder and autism: epidemiology, etiology, complications, treatment, and outcome. Current Opinion in Psychiatry.","doi.org/10.1177/0148607116673053":"Boullata et al. (2017). ASPEN Safe Practices for Enteral Nutrition Therapy. Journal of Parenteral and Enteral Nutrition.","doi.org/10.1002/jcv2.12160":"Archibald and Bryant-Waugh (2023). Current evidence for avoidant restrictive food intake disorder: Implications for clinical practice and future directions. JCPP Advances.","doi.org/10.1016/j.jacc.2021.03.005":"Garland et al. (2021). Effect of High Dietary Sodium Intake in Patients With Postural Tachycardia Syndrome. Journal of the American College of Cardiology.","dysautonomiainternational.org/page.php?id=44":"Dysautonomia International. Lifestyle Adaptations for POTS.","nhlbi.nih.gov/sites/default/files/media/docs/nih%20rtc%20on%20pots_final.signed.pdf":"National Institutes of Health. Report to Congress on Postural Orthostatic Tachycardia Syndrome (POTS).","dysautonomiainternational.org/page.php?id=184":"Dysautonomia International. Diagnostic Delay in POTS.","ehlers-danlos.com/what-is-eds":"The Ehlers-Danlos Society. What is EDS?","ehlers-danlos.com/society-responds-to-bmj-paper-on-prevalence":"The Ehlers-Danlos Society. The Ehlers-Danlos Society responds to the recent paper on the prevalence of EDS and HSD.","aaaai.org/tools-for-the-public/latest-research-summaries/the-journal-of-allergy-and-clinical-immunology-in/2023/mcas":"American Academy of Allergy, Asthma & Immunology. True prevalence of idiopathic MCAS is lower than expected.","pubmed.ncbi.nlm.nih.gov/23729158":"Parsaik et al. (2013). Orthostatic intolerance without postural tachycardia: how much dysautonomia? Clinical Autonomic Research.","pubmed.ncbi.nlm.nih.gov/25980576":"Sheldon et al. (2015). 2015 Heart Rhythm Society expert consensus statement on the diagnosis and treatment of postural tachycardia syndrome, inappropriate sinus tachycardia, and vasovagal syncope. Heart Rhythm.","extension.umd.edu/resource/does-your-health-insurance-plan-cover-nutrition-counseling-fs-2023-0677":"University of Maryland Extension (2023). Does Your Health Insurance Plan Cover Nutrition Counseling?","medicare.gov/coverage/medical-nutrition-therapy-services":"Medicare.gov. Medical nutrition therapy services.","nourish.com/does-my-insurance-cover-nutrition":"Nourish. Does My Insurance Cover Nutrition?","medlineplus.gov/howtolowercholesterolwithdiet.html":"MedlinePlus (NIH). How to Lower Cholesterol with Diet.","ods.od.nih.gov/factsheets/calcium-consumer":"NIH Office of Dietary Supplements. Calcium: Fact Sheet for Consumers.","ods.od.nih.gov/factsheets/vitamind-consumer":"NIH Office of Dietary Supplements. Vitamin D: Fact Sheet for Consumers.","medlineplus.gov/druginfo/meds/a682188.html":"MedlinePlus (NIH). Methylphenidate: Drug Information.","niddk.nih.gov/health-information/digestive-diseases/gastroparesis/eating-diet-nutrition":"NIDDK (NIH). Eating, Diet, & Nutrition for Gastroparesis.","niddk.nih.gov/health-information/digestive-diseases/gastroparesis/symptoms-causes":"NIDDK (NIH). Symptoms & Causes of Gastroparesis.","medlineplus.gov/ency/patientinstructions/000900.htm":"MedlinePlus (NIH). PEG tube insertion: discharge.","medlineplus.gov/ency/article/000007.htm":"MedlinePlus (NIH). Breathing difficulties: first aid.","myplate.gov/eat-healthy/vegetables":"USDA MyPlate. Vegetables.","pmc.ncbi.nlm.nih.gov/articles/pmc12089672":"Bayoumi et al. (2025). Food selectivity and eating difficulties in adults with autism and/or ADHD. Autism."};function n(u){return(u||'').trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/+$/,'')}function r(){document.querySelectorAll('.article-sources a[href]').forEach(function(a){if(a.dataset.kaCite)return;var t=M[n(a.getAttribute('href'))];if(!t)return;var s=a.querySelector('.ka-sr');a.textContent=t;if(s)a.appendChild(s);a.dataset.kaCite='1'})}if(document.readyState!=='loading')r();else document.addEventListener('DOMContentLoaded',r);var o=new MutationObserver(r);o.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){o.disconnect();r()},15000)})();
}catch(e){console.warn('KA head H36',e)}
/* ---- H37 (function(){if(location.pathname.indexOf('/blog/')!==0)retur [d365daca1f5d] ---- */
try{
(function(){if(location.pathname.indexOf('/blog/')!==0)return;function r(){if(document.getElementById('ka-hiw'))return true;var h=[].slice.call(document.querySelectorAll('.article-body h2')).filter(function(e){return /About the Author/i.test(e.textContent)})[0];if(!h)return false;var p=h.nextElementSibling;if(!p||p.tagName!=='P')return false;var n=document.createElement('p');n.id='ka-hiw';n.innerHTML='Curious how posts get made? Read <a class="brand-link" href="/how-i-write">how I write and check this blog</a>.';p.parentNode.insertBefore(n,p.nextSibling);return true}if(!r()){var o=new MutationObserver(function(){if(r())o.disconnect()});o.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){o.disconnect()},15000)}})();
}catch(e){console.warn('KA head H37',e)}
/* ---- H38 ka-heroeq-v1 [a758c8cc4971] ---- */
try{
(function(){function eq(){document.querySelectorAll('.ka1A').forEach(function(c){var sec=c.closest('section');if(!sec)return;var img=sec.querySelector('img');if(!img)return;var sp=img.parentElement;if(window.innerWidth<1024){if(sp.dataset.kaeq){sp.removeAttribute('style');img.removeAttribute('style');sp.removeAttribute('data-kaeq');}return;}sp.dataset.kaeq='1';var cs=getComputedStyle(c);var w=c.offsetWidth,h=c.offsetHeight;if(!w||!h)return;var S=function(el,o){for(var k in o)el.style.setProperty(k,o[k],'important')};S(sp,{width:w+'px','min-width':w+'px','max-width':w+'px',height:h+'px',flex:'none','border-radius':cs.borderRadius,border:cs.borderRight,'border-top':cs.borderTop,'box-shadow':cs.boxShadow,background:'#fff',overflow:'hidden','box-sizing':'border-box',transform:'none'});var ar=(img.naturalWidth||1500)/(img.naturalHeight||1000);var vis=w/(h*ar);S(img,{width:'100%',height:'100%','max-width':'none','object-fit':vis>=0.72?'cover':'contain','object-position':'center'});var d=c.getBoundingClientRect().top-sp.getBoundingClientRect().top;S(sp,{transform:'translateY('+d+'px)'});});}var n=0,iv=setInterval(function(){eq();if(++n>30)clearInterval(iv);},600);window.addEventListener('resize',eq);window.addEventListener('load',eq);})();
}catch(e){console.warn('KA head H38',e)}
