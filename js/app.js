/* CONTURE app logic: pages, theme, room designer, lookbook */
const $=id=>document.getElementById(id),K={items:"contureRooms",looks:"contureLooks",theme:"contureTheme"};
const rd=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{toast("Browser storage is full. Remove a few photos.");return false}};
let looks=rd(K.looks,[]).filter(l=>l.items),room="Living room",vi=0,sel=null,tt,P=[];
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2600)}
function el(t,c,x){const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n}
$("mq").append(...Array(2).fill(0).flatMap(()=>["Mix","Match","Main character energy","Your room","Your rules","Room of the day","Zero guesswork"].map(x=>el("span","","✦ "+x))));
// theme
const tb=$("theme");function ap(t){document.documentElement.dataset.theme=t;tb.textContent=t==="dark"?"☀️":"🌙"}
let th="light";try{th=localStorage.getItem(K.theme)||"light"}catch{}ap(th);
tb.onclick=()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";ap(n);try{localStorage.setItem(K.theme,n)}catch{}};
// styles
function showVibe(i){vi=i;const[n,b,s,p]=STYLES[i],v=$("vibe");v.replaceChildren();const sw=el("div","sw");p.forEach(c=>{const x=document.createElement("i");x.style.background=c;sw.append(x)});
const a=el("a","btn","Design in this style ↗");a.href="#designer";v.append(sw,el("h3","",n),el("p","",b),el("small","","Try: "+s),a);
[...$("chips").children].forEach((c,k)=>c.setAttribute("aria-pressed",String(k===i)))}
STYLES.forEach((s,i)=>{const b=el("button","chip",s[0]);b.type="button";b.onclick=()=>showVibe(i);$("chips").append(b)});showVibe(0);
// room designer
const D=()=>DES[room],f=n=>P.find(i=>i.name===n);
const lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
function mk(n,x,y,v){const c=D().cat.find(k=>k[0]===n);return{id:String(Math.random()),name:n,v:v?v[0]:"",icon:c[1],w:v?+v[1]:c[2],h:v?+v[2]:c[3],flat:!!c[4],x:x||0,y:y||0}}
function place(n,v){const d=D(),it=mk(n,0,0,v);it.x=Math.max(0,Math.round((d.W-it.w)/2));it.y=Math.max(0,Math.round((d.H-it.h)/2));P.push(it);sel=it.id;draw()}
const closeM=()=>{$("modal").hidden=true};
function openOpts(n){const c=D().cat.find(k=>k[0]===n),o=$("opts");$("mt").textContent="CHOOSE YOUR "+n.toUpperCase();$("mh").textContent="Which "+n.toLowerCase()+" suits you?";o.replaceChildren();
VAR[n].map(x=>x.split("|")).forEach(v=>{const d=el("div","opt"),fp=el("div","fp"),i=document.createElement("i");i.style.width=Math.min(v[1]*.32,110)+"px";i.style.height=Math.min(v[2]*.32,70)+"px";fp.append(i);const b=el("button","btn","Add to room");b.type="button";b.onclick=()=>{place(n,v);closeM()};d.append(fp,el("h4","",c[1]+" "+v[0]),el("small","",v[1]+" × "+v[2]+" cm · "+v[4]),el("p","",v[3]),b);o.append(d)});$("modal").hidden=false}
$("mx").onclick=closeM;$("modal").onclick=e=>{if(e.target===$("modal"))closeM()};addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});
function mark(){[...$("rooms").children].forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.r===room)))}
Object.entries(ROOMS).forEach(([n,r])=>{const b=el("button","room");b.type="button";b.append(el("span","",r.i),el("strong","",n),el("small","",r.s));b.dataset.r=n;b.onclick=()=>{room=n;P=[];sel=null;mark();cat();draw()};$("rooms").append(b)});
function cat(){const c=$("cat");c.replaceChildren();D().cat.forEach(([n,ic,w,h])=>{const b=el("button","fi"),t=el("div");b.type="button";t.append(n,el("small","",VAR[n].length+" options to choose from"));b.append(el("span","",ic),t);b.onclick=()=>openOpts(n);c.append(b)})}
function sty(){const b=$("sty"),sw=el("div","sw");b.replaceChildren();STYLES[vi][3].forEach(c=>{const x=document.createElement("i");x.style.background=c;sw.append(x)});const a=el("a","","Change style");a.href="#styles";b.append("Style:",sw,el("strong","",STYLES[vi][0]),a)}
const sv0=showVibe;showVibe=i=>{sv0(i);sty();if(P.length)draw()};
function pos(n,it){const d=D();n.style.left=it.x/d.W*100+"%";n.style.top=it.y/d.H*100+"%";n.style.width=it.w/d.W*100+"%";n.style.height=it.h/d.H*100+"%"}
function drag(e,it,n){e.preventDefault();sel=it.id;[...$("plan").children].forEach(c=>c.classList.toggle("on",c===n));const d=D(),r=$("plan").getBoundingClientRect(),sx=e.clientX,sy=e.clientY,ox=it.x,oy=it.y;n.setPointerCapture(e.pointerId);
n.onpointermove=m=>{it.x=Math.round(Math.min(d.W-it.w,Math.max(0,ox+(m.clientX-sx)/r.width*d.W)));it.y=Math.round(Math.min(d.H-it.h,Math.max(0,oy+(m.clientY-sy)/r.height*d.H)));pos(n,it);hints()};
n.onpointerup=()=>{n.onpointermove=n.onpointerup=null}}
function draw(){const d=D(),pl=$("plan");pl.style.aspectRatio=d.W+"/"+d.H;pl.replaceChildren();$("dims").textContent=d.W/100+" × "+d.H/100+" m";
P.forEach(it=>{const n=el("div","it"+(it.flat?" flat":"")+(it.id===sel?" on":""));n.dataset.id=it.id;pos(n,it);const k=d.cat.findIndex(c=>c[0]===it.name),bg=STYLES[vi][3][k%4];n.style.background=bg;n.style.color=lum(bg)>.55?"#111":"#fff";n.title=it.name+(it.v?" – "+it.v:"");n.append(it.icon,el("small","",it.v||it.name));n.onpointerdown=e=>drag(e,it,n);pl.append(n)});hints()}
function hints(){const d=D(),sol=P.filter(i=>!i.flat),bad=new Set(),L=[];
for(let a=0;a<sol.length;a++)for(let b=a+1;b<sol.length;b++){const A=sol[a],B=sol[b];if(A.x<B.x+B.w&&B.x<A.x+A.w&&A.y<B.y+B.h&&B.y<A.y+A.h){bad.add(A.id);bad.add(B.id);L.push(["warn",A.name+" and "+B.name+" overlap. Move one apart."])}}
[...$("plan").children].forEach(n=>n.classList.toggle("bad",bad.has(n.dataset.id)));
const s=f("Sofa"),c=f("Coffee table");
if(s&&c){const gx=Math.max(0,Math.max(s.x,c.x)-Math.min(s.x+s.w,c.x+c.w)),gy=Math.max(0,Math.max(s.y,c.y)-Math.min(s.y+s.h,c.y+c.h)),g=Math.round(Math.hypot(gx,gy));
if(g>0){if(g<25)L.push(["warn","The coffee table is only "+g+" cm from the sofa. Leave about 40 cm for legroom."]);else if(g>60)L.push(["warn","The coffee table is "+g+" cm from the sofa, too far to reach. Aim for about 40 cm."]);else L.push(["good","Nice spacing between sofa and coffee table ("+g+" cm)."])}}
const miss=d.ess.filter(([n])=>!f(n)),done=d.ess.length-miss.length;
if(miss.length)L.push(["tip","Next: add the "+miss[0][0].toLowerCase()+". "+miss[0][1]]);else if(!bad.size)L.push(["good","All essentials are placed. Now add personal touches."]);
L.push(["tip",STYLES[vi][0]+" idea: "+STYLES[vi][2]+"."]);
const hl=$("hl");hl.replaceChildren();L.forEach(([t,x])=>hl.append(el("li","",({warn:"⚠ ",good:"✓ ",tip:"✦ "})[t]+x)));
$("mb").style.width=done/d.ess.length*100+"%";$("prog").textContent=done+" of "+d.ess.length+" essentials placed";
const o=$("ord");o.replaceChildren();d.ess.forEach(([n,w],i)=>{const li=el("li",f(n)?"done":"");const b=el("b","",(f(n)?"✓ ":(i+1)+". ")+n);li.append(b," – "+w);o.append(li)})}
$("starter").onclick=()=>{P=D().st.map(([n,x,y])=>mk(n,x,y));sel=null;draw()};
$("rot").onclick=()=>{const it=P.find(i=>i.id===sel);if(!it)return toast("Tap a piece first.");[it.w,it.h]=[it.h,it.w];it.x=Math.min(it.x,D().W-it.w);it.y=Math.min(it.y,D().H-it.h);draw()};
$("del").onclick=()=>{if(!sel)return toast("Tap a piece first.");P=P.filter(i=>i.id!==sel);sel=null;draw()};
$("clr").onclick=()=>{P=[];sel=null;draw()};
$("save").onclick=()=>{if(!P.length)return toast("Add some furniture first.");const d=D();looks.unshift({id:String(Date.now()),room,style:STYLES[vi][0],vi,W:d.W,H:d.H,items:P.map(({name,v,icon,w,h,x,y,flat})=>({name,v,icon,w,h,x,y,flat}))});if(wr(K.looks,looks)){toast("Saved to your lookbook");renderLooks()}else looks.shift()};
function thumb(l){const p=STYLES[l.vi][3];let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.W} ${l.H}"><rect width="${l.W}" height="${l.H}" fill="${p[0]}"/>`;
l.items.forEach((i,k)=>{s+=`<rect x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" rx="6" fill="${p[1+k%3]}" stroke="#000" stroke-opacity=".5" stroke-width="3"${i.flat?' stroke-dasharray="8 6"':''}/><text x="${i.x+i.w/2}" y="${i.y+i.h/2}" font-size="${Math.min(i.w,i.h)*.55}" text-anchor="middle" dominant-baseline="central">${i.icon}</text>`});
return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s+"</svg>")}
function renderLooks(){const g=$("looks");g.replaceChildren();if(!looks.length){g.append(el("div","empty","Nothing saved yet. Design a room and save it here."));return}
looks.forEach(l=>{const c=el("div","look"),im=document.createElement("img");im.src=thumb(l);im.alt=l.room;const d=el("div");d.append(el("h3","",l.style),el("small","",l.room.toUpperCase()+" · "+l.items.length+" PIECES"));
const x=el("button","link","Remove");x.onclick=e=>{e.stopPropagation();looks=looks.filter(o=>o.id!==l.id);wr(K.looks,looks);renderLooks()};
c.onclick=()=>{room=l.room;showVibe(l.vi);P=l.items.map(i=>({...i,id:String(Math.random())}));sel=null;mark();cat();draw();location.hash="designer"};
d.append(document.createElement("br"),x);c.append(im,d);g.append(c)})}
mark();cat();sty();draw();renderLooks();
const PG=["home","designer","styles","lookbook"];
function route(){let h=location.hash.slice(1);if(!PG.includes(h))h="home";document.querySelectorAll(".pg").forEach(e=>{e.hidden=e.dataset.pg!==h});document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+h));window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
