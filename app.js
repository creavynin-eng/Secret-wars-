const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const L=window.LIBRARY,$=s=>document.querySelector(s),K="mcr:",pad=i=>String(i).padStart(3,"0");
const ld=(k,d)=>{try{const v=localStorage.getItem(K+k);return v?JSON.parse(v):d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}};
let prog=ld("prog",{}),bms=ld("bms",{}),set=Object.assign({mode:"auto",fit:"page",rtl:false,theme:"#000",bright:100,cover:true,anim:true,wp:"bg1"},ld("set",{}));
let B,pg=0,si=0,sps=[],zoom=1,mode="single",uiOn=true,lastTap=0,tt,uit,t2,raf,ip;const vp=$("#vp"),sp=$("#sp");
const S=[["mode","Reading mode",[["auto","Auto"],["single","Single page"],["double","Double page"],["scroll","Vertical scroll"]]],["fit","Fit",[["page","Fit page"],["width","Fit width"],["height","Fit height"]]],["rtl","Direction",[[false,"Left → Right"],[true,"Right → Left"]]],["theme","Background",[["#000","Black"],["#1c1c1e","Charcoal"],["#e8dcc0","Sepia"],["#fff","White"],["#7a0c12","Marvel red"]]],["cover","Double: cover alone",[[true,"On"],[false,"Off"]]],["anim","Page animation",[[true,"On"],[false,"Off"]]]];
const pct=b=>prog[b.id]?Math.round(prog[b.id].page/b.pages.length*100):0,toast=h=>{const t=$("#toast");t.innerHTML=h;t.classList.add("on");clearTimeout(t2);t2=setTimeout(()=>t.classList.remove("on"),3500)};
let lastCols=0;const cols=()=>{const w=$("#shelf").clientWidth||320;return Math.max(2,Math.min(5,Math.floor((w+14)/164)))};
function render(){document.body.style.setProperty("--wp",`url(${set.wp}.webp)`);const q=$("#q").value.toLowerCase(),f=$("#flt").value;
 const ok=b=>{const p=pct(b);return(b.title+" "+b.issue+" "+b.sub).toLowerCase().includes(q)&&(f=="all"||f=="reading"&&p>0&&p<100||f=="unread"&&!p||f=="done"&&p>=100)};
 const list=L.filter(ok),n=cols();lastCols=n;
 const card=b=>`<a class="bk" href="#/read/${b.id}"><span class="cv"><img src="${b.id}-cover.webp" width="360" height="553" alt="${b.title} ${b.issue} cover"><i style="width:${pct(b)}%"></i><b>${b.issue}</b></span><span class="cap"><span>${b.sub} · ${b.pages.length}p</span>${pct(b)>=100?ic("check"):""}</span></a>`;
 let rows="";for(let i=0;i<list.length;i+=n)rows+=`<div class="row" style="--n:${n}">${list.slice(i,i+n).map(card).join("")}</div>`;
 $("#shelf").innerHTML=rows||"<p class=\"stat\">No comics found</p>";
 const lb=L.find(b=>b.id==ld("last")),c=$("#cont");c.hidden=!(lb&&pct(lb)>0&&pct(lb)<100);
 if(!c.hidden)c.innerHTML=`<img src="${lb.id}-cover.webp" width="360" height="553" alt=""><div><small>CONTINUE READING</small><h2>${lb.title} ${lb.issue}</h2><p>Page ${prog[lb.id].page} of ${lb.pages.length} · ${pct(lb)}%</p><span class="meter"><i style="width:${pct(lb)}%"></i></span><a class="btn" href="#/read/${lb.id}">${ic("play")}Resume</a></div>`;
 $("#stat").textContent=`${L.filter(b=>pct(b)>=100).length} of ${L.length} finished`}
const eff=()=>set.mode=="auto"?(innerWidth>innerHeight*1.15?"double":"single"):set.mode;
function calc(){mode=eff();sps=[];const P=B.pages,w=j=>P[j][0]>P[j][1];
 if(mode=="scroll")sps=P.map((_,i)=>[i]);else for(let i=0;i<P.length;){if(mode=="single"||i==0&&set.cover||w(i)||i+1>=P.length||w(i+1)){sps.push([i]);i++}else{sps.push([i,i+1]);i+=2}}
 si=Math.max(0,sps.findIndex(s=>s.includes(pg)))}
function layout(){const vw=vp.clientWidth,vh=vp.clientHeight,P=B.pages;
 if(mode=="scroll"){const w=Math.min(vw,900)*zoom;sp.style.flexDirection="";[...sp.children].forEach((im,i)=>{im.style.width=w+"px";im.style.aspectRatio=P[i][0]+"/"+P[i][1]});return}
 const s=sps[si],ar=s.reduce((a,i)=>a+P[i][0]/P[i][1],0);let h=set.fit=="width"?vw/ar:set.fit=="height"?vh:Math.min(vh,vw/ar);h*=zoom;
 [...sp.children].forEach((im,k)=>{const i=s[k];im.style.height=h+"px";im.style.width=h*P[i][0]/P[i][1]+"px"});sp.style.flexDirection=set.rtl?"row-reverse":"row"}
function draw(dir){sp.className=mode=="scroll"?"col":"";const u=i=>`<img src="${B.id}-${pad(i+1)}.webp" draggable="false"`;
 if(mode=="scroll")sp.innerHTML=B.pages.map((_,i)=>u(i)+' loading="lazy">').join("");else{sp.innerHTML=sps[si].map(i=>u(i)+">").join("");if(set.anim&&dir){void sp.offsetWidth;sp.classList.add(dir>0?"nx":"pv")}}
 layout();if(mode=="scroll"){const im=sp.children[pg];vp.scrollTop=im?im.offsetTop:0}else{vp.scrollTo(0,0);pg=sps[si][0]}
 save();if(mode!="scroll")for(const k of[1,2,-1]){const s=sps[si+k];if(s)s.forEach(i=>{new Image().src=`${B.id}-${pad(i+1)}.webp`})}}
function save(){if(!B)return;prog[B.id]={page:pg+1,ts:Date.now()};sv("prog",prog);sv("last",B.id);$("#sl").value=pg+1;$("#pc").textContent=`${pg+1}/${B.pages.length}`;{const on=(bms[B.id]||[]).includes(pg),b=$("#bm");b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)}}
function jump(i){pg=i;si=Math.max(0,sps.findIndex(s=>s.includes(i)));draw(0)}
function go(d){if(mode=="scroll"){vp.scrollBy({top:d*vp.clientHeight*.9,behavior:"smooth"});return}const n=si+d;if(n<0)return toast("First page");if(n>=sps.length)return end();si=n;draw(d)}
function end(){prog[B.id].page=B.pages.length;sv("prog",prog);const n=L[B.n+1];toast(n?`End of issue · <a href="#/read/${n.id}">Next: ${n.issue}${ic("chev-right")}</a>`:"The End")}
function setZoom(z,fx=vp.clientWidth/2,fy=vp.clientHeight/2){z=Math.min(5,Math.max(mode=="scroll"?.5:1,z));const rx=(vp.scrollLeft+fx)/vp.scrollWidth,ry=(vp.scrollTop+fy)/vp.scrollHeight;zoom=z;layout();vp.scrollLeft=rx*vp.scrollWidth-fx;vp.scrollTop=ry*vp.scrollHeight-fy}
function apply(){vp.style.background=set.theme;$("#dim").style.opacity=(100-set.bright)/125;$("#sl").style.direction=set.rtl?"rtl":"ltr";render()}
const ui=v=>{uiOn=v;$("#rd").classList.toggle("hide",!v);if(!v){$("#panel").hidden=$("#thumbs").hidden=true}},flash=()=>{ui(true);clearTimeout(uit);uit=setTimeout(()=>ui(false),2500)};
function open(id){const b=L.find(x=>x.id==id);if(!b)return;B=b;const p=prog[id];pg=p&&p.page<b.pages.length?p.page-1:0;zoom=1;$("#rd").hidden=false;document.body.classList.add("ro");$("#sl").max=b.pages.length;$("#rt").textContent=`${b.title} ${b.issue}`;apply();calc();draw(0);flash();if(pg>0)toast(`Resumed from page ${pg+1}`)}
function route(){const m=location.hash.match(/^#\/read\/(sw\d+)/);if(m)open(m[1]);else{B=null;$("#rd").hidden=true;document.body.classList.remove("ro");if(document.fullscreenElement)document.exitFullscreen();render()}}
function tap(x,y){const r=x/innerWidth,d=set.rtl?-1:1;if(r<.3)return go(-d);if(r>.7)return go(d);const n=Date.now();if(n-lastTap<300){clearTimeout(tt);lastTap=0;setZoom(zoom>1.05?1:2.5,x,y)}else{lastTap=n;tt=setTimeout(()=>ui(!uiOn),250)}}
let t0,pin;const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
vp.addEventListener("touchstart",e=>{if(e.touches.length==2){pin={d:dist(e),z:zoom};t0=null}else t0={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}},{passive:true});
vp.addEventListener("touchmove",e=>{if(pin&&e.touches.length==2){e.preventDefault();setZoom(pin.z*dist(e)/pin.d,(e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2)}},{passive:false});
vp.addEventListener("touchend",e=>{if(pin){if(e.touches.length<2)pin=null;t0=null;return}if(!t0)return;const c=e.changedTouches[0],dx=c.clientX-t0.x,dy=c.clientY-t0.y,d=set.rtl?-1:1;
 if(mode!="scroll"&&vp.scrollWidth<=vp.clientWidth+2&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)go(dx<0?d:-d);else if(Math.abs(dx)<10&&Math.abs(dy)<10&&Date.now()-t0.t<300){e.preventDefault();tap(c.clientX,c.clientY)}t0=null},{passive:false});
vp.addEventListener("click",e=>tap(e.clientX,e.clientY));
vp.addEventListener("wheel",e=>{if(e.ctrlKey){e.preventDefault();setZoom(zoom*(e.deltaY<0?1.1:.9),e.clientX,e.clientY)}},{passive:false});
vp.addEventListener("scroll",()=>{if(mode!="scroll"||!B)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const y=vp.scrollTop+vp.clientHeight*.35,c=sp.children;let i=0;while(i<c.length-1&&c[i+1].offsetTop<=y)i++;if(i!=pg){pg=i;save()}})});
const fs=()=>document.fullscreenElement?document.exitFullscreen():$("#rd").requestFullscreen&&$("#rd").requestFullscreen(),bm=()=>{const a=bms[B.id]=bms[B.id]||[],i=a.indexOf(pg);i<0?a.push(pg):a.splice(i,1);sv("bms",bms);save();toast(i<0?"Bookmarked":"Bookmark removed")};
addEventListener("keydown",e=>{if(!B||/INPUT|SELECT/.test(e.target.tagName))return;const k=e.key,r=set.rtl?-1:1;
 if(k=="ArrowRight")go(r);else if(k=="ArrowLeft")go(-r);else if(k==" "||k=="PageDown")go(e.shiftKey?-1:1);else if(k=="PageUp")go(-1);else if(k=="Home")jump(0);else if(k=="End")jump(B.pages.length-1);else if(k=="+"||k=="=")setZoom(zoom*1.25);else if(k=="-")setZoom(zoom/1.25);else if(k=="0")setZoom(1);else if(k=="f")fs();else if(k=="b")bm();else if(k=="Escape")location.hash="#/";else return;e.preventDefault()});
addEventListener("resize",()=>{if(!B&&cols()!=lastCols)render();if(B){if(eff()!=mode){calc();draw(0)}else layout()}});
$("#back").onclick=()=>location.hash="#/";$("#pv").onclick=()=>go(-(set.rtl?-1:1));$("#nx").onclick=()=>go(set.rtl?-1:1);$("#zi").onclick=()=>setZoom(zoom*1.25);$("#zo").onclick=()=>setZoom(zoom/1.25);$("#fs").onclick=fs;$("#bm").onclick=bm;$("#sl").oninput=e=>jump(+e.target.value-1);
$("#st").onclick=()=>{const p=$("#panel");p.hidden=!p.hidden;$("#thumbs").hidden=true;if(!p.hidden)p.innerHTML=S.map(([k,l,o])=>`<label>${l}<select data-k="${k}">${o.map(([v,t])=>`<option value='${JSON.stringify(v)}'${JSON.stringify(set[k])==JSON.stringify(v)?" selected":""}>${t}</option>`).join("")}</select></label>`).join("")+`<label>Brightness<input type="range" min="30" max="100" value="${set.bright}" data-k="bright"></label><button id="off">${ic("download")}Save this issue offline</button><button id="rs">${ic("reset")}Mark as unread</button>`};
$("#panel").addEventListener("input",e=>{const k=e.target.dataset.k;if(!k)return;set[k]=e.target.type=="range"?+e.target.value:JSON.parse(e.target.value);sv("set",set);apply();if(k!="bright"&&k!="theme"){zoom=1;calc();draw(0)}});
$("#panel").addEventListener("click",async e=>{const bt=e.target.closest("button");if(!bt)return;if(bt.id=="rs"){delete prog[B.id];sv("prog",prog);pg=0;calc();draw(0);toast("Marked as unread")}
 if(bt.id=="off"){if(!window.caches||location.protocol=="file:")return toast("Offline needs https or localhost");const c=await caches.open("mcr-pages"),btn=bt;let n=0;for(let j=0;j<B.pages.length;j++){const u=`${B.id}-${pad(j+1)}.webp`;if(!await c.match(u))await c.add(u);btn.textContent=`Saving ${++n}/${B.pages.length}`}btn.textContent="Saved offline"}});
$("#th").onclick=()=>{const t=$("#thumbs");t.hidden=!t.hidden;$("#panel").hidden=true;if(!t.hidden){t.innerHTML=B.pages.map((_,i)=>`<img loading="lazy" data-i="${i}" class="${i==pg?"on":""} ${(bms[B.id]||[]).includes(i)?"bm":""}" src="${B.id}-${pad(i+1)}.webp">`).join("");const o=t.querySelector(".on");o&&o.scrollIntoView({block:"center"})}};
$("#thumbs").onclick=e=>{const i=e.target.dataset.i;if(i!=null){jump(+i);$("#thumbs").hidden=true}};
$("#q").oninput=render;$("#flt").onchange=render;$("#wp").onclick=()=>{set.wp="bg"+(+set.wp.slice(2)%5+1);sv("set",set);render()};
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ip=e;$("#install").hidden=false});$("#install").onclick=async()=>{ip.prompt();await ip.userChoice;$("#install").hidden=true};
addEventListener("hashchange",route);addEventListener("pagehide",save);
if("serviceWorker" in navigator&&location.protocol!="file:")navigator.serviceWorker.register("sw.js");
route();
