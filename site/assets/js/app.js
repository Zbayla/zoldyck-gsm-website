/* ===== BACKEND CONFIG — paste your Supabase project URL + publishable (anon) key. Empty = demo mode (stored in this browser). ===== */
const BACKEND={url:"",anonKey:""};
const PHOTO=id=>"https://lh3.googleusercontent.com/grass-cs/"+id+"=w900-h700-k-no";
const SHOPS=[
 {id:"muzeum",no:"41",street:"Múzeum krt.",photo:"img/shop-muzeum.webp",name:{hu:"Múzeum körút",en:"Múzeum körút"},addr:"Múzeum krt. 41, 1053 Budapest",note:{hu:"Csomagmegőrzés is",en:"Luggage storage too"},lat:47.4904391,lng:19.0613988,tel:"+36205236544",telTxt:"+36 20 523 6544",rating:"4.9",count:"362",
  hours:{0:[9,21.5],1:[9,21.5],2:[9,21.5],3:[9,21.5],4:[9,21.5],5:[9,21.5],6:[9,21.5]}},
 {id:"karoly",no:"22",street:"Károly krt.",photo:"img/shop-karoly.webp",name:{hu:"Károly körút",en:"Károly körút"},addr:"Károly krt. 22, 1052 Budapest",note:{hu:"A Röser udvarban",en:"Inside the Röser passage"},lat:47.49577,lng:19.0580299,tel:"+36706326448",telTxt:"+36 70 632 6448",rating:"4.9",count:"199",
  hours:{1:[9,19],2:[9,19],3:[9,19],4:[9,19],5:[9,19],6:[9,16],0:[9,17]}},
 {id:"deak",no:"M",street:"Deák tér",photo:"img/shop-deak.webp",name:{hu:"Deák Ferenc tér",en:"Deák Ferenc tér"},addr:"Deák Ferenc tér, 1051 Budapest",note:{hu:"Az aluljáróban",en:"In the underground passage"},lat:47.4975791,lng:19.055224,tel:"+36205236435",telTxt:"+36 20 523 6435",rating:"4.4",count:"34",
  hours:{0:[9,21],1:[9,21],2:[9,21],3:[9,20],4:[9,21],5:[9,21],6:[9,21]}},
];
const PHONE_SMS="+36205236544";
const T=window.T;
const PICONS=["<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"7\" width=\"16\" height=\"10\" rx=\"2.5\"/><path d=\"M21 10.5v3\"/><path d=\"M11.5 9l-2 3h3l-2 3\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 2.5v4M15 2.5v4\"/><rect x=\"6.5\" y=\"6.5\" width=\"11\" height=\"6\" rx=\"2\"/><path d=\"M12 12.5v3a3 3 0 0 0 3 3h2a3 3 0 0 1 3 3\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><rect x=\"3\" y=\"13.5\" width=\"4.5\" height=\"7\" rx=\"1.8\"/><rect x=\"16.5\" y=\"13.5\" width=\"4.5\" height=\"7\" rx=\"1.8\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5.5\" y=\"2.5\" width=\"13\" height=\"19\" rx=\"3.5\"/><rect x=\"8\" y=\"5\" width=\"4.5\" height=\"4.5\" rx=\"1.5\"/><circle cx=\"10.25\" cy=\"7.25\" r=\".8\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"8\" width=\"14\" height=\"10\" rx=\"2.5\"/><path d=\"M9 8V3.5M15 8V3.5M10 18v3M14 18v3\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"3\"/><path d=\"M12.8 7.5l-2.8 4.5h4l-2.8 4.5\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 2.5h7l4.5 4.5v12a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5V5A2.5 2.5 0 0 1 7 2.5z\"/><rect x=\"8\" y=\"11\" width=\"8\" height=\"7\" rx=\"1.2\"/><path d=\"M12 11v7M8 14.5h8\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\"  viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFD50D\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"2.5\" width=\"8\" height=\"13\" rx=\"1.8\"/><path d=\"M6 8v4M18 8v4M12 15.5V19M8 21.5h8\"/></svg>"];
const MARK=`<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(0 0) scale(1.0)"><rect width="100" height="100" rx="26" fill="#100E09"/><rect x="40" y="11" width="20" height="5" rx="2.5" fill="#FFD50D"/><path d="M25 33 H71 L31 71 H76" fill="none" stroke="#FFD50D" stroke-width="11" stroke-linejoin="round"/><circle cx="25" cy="33" r="9" fill="#FFD50D"/><circle cx="25" cy="33" r="3.6" fill="#100E09"/><circle cx="76" cy="71" r="9" fill="#FFD50D"/><circle cx="76" cy="71" r="3.6" fill="#100E09"/><circle cx="80" cy="87" r="2.4" fill="#FFD50D" opacity=".5"/><circle cx="20" cy="87" r="2.4" fill="#FFD50D" opacity=".5"/></g></svg>`;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let hasG=false;
let L=new URLSearchParams(location.search).get("lang");if(L!=="hu"&&L!=="en")L=null;if(!L){try{L=localStorage.getItem("zg-lang")}catch(e){}}
if(!L)L=(navigator.language||"").toLowerCase().startsWith("hu")?"hu":"en";

/* time in Budapest */
function bud(){const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Budapest",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());const g=k=>p.find(x=>x.type===k).value;return{day:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(g("weekday")),h:+g("hour")+(+g("minute"))/60,hh:g("hour"),mm:g("minute")}}
const fmt=h=>String(Math.floor(h)).padStart(2,"0")+":"+String(Math.round(h%1*60)).padStart(2,"0");
function state(s){const n=bud(),t=T[L],d=s.hours[n.day];
  if(d&&n.h>=d[0]&&n.h<d[1])return{open:true,txt:t.open.replace("{t}",fmt(d[1]))};
  for(let k=0;k<8;k++){const dd=(n.day+k)%7,hh=s.hours[dd];if(!hh||(k===0&&n.h>=hh[0]))continue;return{open:false,txt:t.closed.replace("{d}",k===0?t.today:k===1?t.tomorrow:t.daysL[dd].toLowerCase()).replace("{t}",fmt(hh[0]))}}return{open:false,txt:""}}

function render(){const t=T[L];
  document.documentElement.lang=L;
  $$("[data-i18n]").forEach(el=>{const v=t[el.dataset.i18n];if(typeof v==="string"&&!el.querySelector(".roll")&&el.textContent!==v)el.textContent=v;else if(typeof v==="string"&&el.querySelector(".roll")&&el.querySelector(".roll").firstChild.textContent!==v){el.textContent=v}});
  const lg=$("#lang");lg.dataset.l=L;$$("button",lg).forEach(b=>{const on=b.dataset.set===L;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  const md=document.querySelector('meta[name="description"]');if(md)md.content=t["meta.d"]||md.content;
  document.title=L==="hu"?"Zoldyck Family GSM — Telefonszerviz és kiegészítők Budapesten":"Zoldyck Family GSM — Phone repair & accessories in Budapest";
  $("#ssteps").innerHTML=t["sy.steps"].map((x,i)=>`<li data-i="${i}"><span class="k">${i+1}</span><span><b>${x[0]}</b><span class="d">${x[1]}</span></span></li>`).join("");setStep(window.__step??-1);
  $("#fixes").innerHTML=t.fixes.map(f=>`<li>${f}</li>`).join("");
  // products
  $$(".prod").forEach(n=>n.remove());const tr=$("#track");
  t.prods.forEach((p,i)=>{const d=document.createElement("article");d.className="prod";d.innerHTML=`<div class="art">${PICONS[i]}</div><h3>${p[0]}</h3><p>${p[1]}</p><div class="price"><span>${t.from}</span><span class="num">${p[2]}</span></div>`;tr.appendChild(d)});
  renderRepair();renderShops();renderFaq();renderContact();status();rollify();
  try{localStorage.setItem("zg-lang",L)}catch(e){}
  const pl=$("#privLink");if(pl)pl.href="privacy.html"+(L==="en"?"?lang=en":"");
}
const sel={d:0,i:0,w:0};
function renderRepair(){const t=T[L];
  [["#optDev","d",t.dev],["#optIss","i",t.iss],["#optWhen","w",t.when]].forEach(([id,k,arr])=>{const box=$(id);box.innerHTML="";
    arr.forEach((txt,ix)=>{const b=document.createElement("button");b.className="opt";b.type="button";b.textContent=txt;b.setAttribute("aria-pressed",sel[k]===ix);b.onclick=()=>{sel[k]=ix;renderRepair();if(hasG)gsap.fromTo("#repBig",{y:8,opacity:.3},{y:0,opacity:1,duration:.45,ease:"expo.out"})};box.appendChild(b)})});
  const d=t.dev[sel.d],i=t.iss[sel.i],w=t.when[sel.w];
  $("#repBig").innerHTML=`${d}<br><span>${i}</span>`;
  const msg=t.msg.replace("{d}",d).replace("{i}",i.toLowerCase()).replace("{w}",w.toLowerCase());
  $("#repMsg").textContent=msg;$("#repSms").href=`sms:${PHONE_SMS}?&body=${encodeURIComponent(msg)}`;
}
function renderShops(){const t=T[L],n=bud(),order=[1,2,3,4,5,6,0];
  $("#locs").innerHTML=SHOPS.map(s=>{const st=state(s);
    const rows=order.map(d=>`<div class="${d===n.day?"today":""}"><span>${t.daysL[d]}</span><span class="num">${s.hours[d]?fmt(s.hours[d][0])+"–"+fmt(s.hours[d][1]):"—"}</span></div>`).join("");
    return `<article class="loc" data-r><div class="photo"><div class="fallback">${MARK}</div><img class="duo" width="800" height="600" decoding="async" src="${s.photo}" alt="${s.name[L]} — Zoldyck shop" loading="lazy"><img class="col" width="800" height="600" decoding="async" src="${s.photo}" alt="" aria-hidden="true" loading="lazy"><span class="street">${s.street}</span><span class="no">${s.no}</span></div><div class="body"><div class="top"><span class="st ${st.open?"":"closed"}"><span class="dot"></span>${st.txt}</span><span class="rt"><span class="stars">★</span> ${s.rating} <span style="color:var(--stone)">(${s.count})</span></span></div><h3>${s.name[L]}</h3><p class="addr">${s.addr}<br>${s.note[L]}</p><div class="hours">${rows}</div><div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}">${t["loc.route"]}</a><a class="btn sm line" href="tel:${s.tel}">${s.telTxt}</a></div></div></article>`}).join("");
  $$("#locs .photo img.duo").forEach(im=>im.addEventListener("error",()=>im.closest(".photo").classList.add("noimg"),{once:true}));
  $("#fshops").innerHTML=SHOPS.map(s=>`<li><b>${s.addr.split(",")[0]}</b><a href="tel:${s.tel}" class="num">${s.telTxt}</a></li>`).join("");
  const hs=s=>{const w=s.hours[1],sa=s.hours[6],su=s.hours[0];const all=Object.values(s.hours).every(h=>h[0]===w[0]&&h[1]===w[1]);return all?`${L==="hu"?"Minden nap":"Every day"} ${fmt(w[0])}–${fmt(w[1])}`:Object.values(s.hours).filter(h=>h[1]===w[1]).length>=5&&s.id==="deak"?`${L==="hu"?"Minden nap":"Every day"} ${fmt(w[0])}–${fmt(w[1])} (${t.days[3]} –${fmt(s.hours[3][1])})`:`${t.days[1]}–${t.days[5]} ${fmt(w[0])}–${fmt(w[1])}, ${t.days[6]} –${fmt(sa[1])}, ${t.days[0]} –${fmt(su[1])}`};
  $("#fhours").innerHTML=SHOPS.map(s=>`<li><b>${s.name[L]}</b>${hs(s)}</li>`).join("");
  if(hasG)reveal();
}
function renderFaq(){$("#qa").innerHTML=T[L].faq.map(([q,a],i)=>`<details${i===0?" open":""}><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("")}
function status(){const t=T[L],n=bud();const open=SHOPS.filter(s=>state(s).open).length;
  $("#statusTxt").textContent=open?t["st.anyOpen"].replace("{n}",open):(n.h<9?t["st.opens"]:t["st.closed"]);
  $("#status").classList.toggle("closed",!open);
  $("#ptime").textContent=n.hh+":"+n.mm;if($("#stime"))$("#stime").textContent=n.hh+":"+n.mm;$("#pdate").textContent=t.daysL[n.day]+" · Budapest";}

$$("#lang button").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.set===L)return;document.documentElement.classList.add("swap");
  setTimeout(()=>{L=b.dataset.set;render();document.documentElement.classList.remove("swap");if(hasG)ScrollTrigger.refresh()},180)}));

/* nav */
let ly=0;addEventListener("scroll",()=>{const y=scrollY;$("#nav").classList.toggle("scrolled",y>30);$("#nav").classList.toggle("hide",y>ly&&y>500&&!$("#mnav").classList.contains("open"));ly=y},{passive:true});
$("#burger").onclick=()=>{const o=$("#mnav").classList.toggle("open");$("#burger").setAttribute("aria-expanded",o);const i=$$("#burger i");i[0].style.transform=o?"translateY(3px) rotate(45deg)":"";i[1].style.transform=o?"translateY(-3px) rotate(-45deg)":"";document.body.style.overflow=o?"hidden":""};
$$("#mnav a").forEach(a=>a.addEventListener("click",()=>{if($("#mnav").classList.contains("open"))$("#burger").click()}));
$("#yr").textContent=new Date().getFullYear();

/* phone: pointer tilt on wrapper (combines with the scroll animation on the phone itself) */
const tiltw=$("#tiltw");let tx=0,ty=0,px=0,py=0;
if(!reduce&&matchMedia("(hover:hover)").matches){addEventListener("mousemove",e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;tx=x*16;ty=-y*10;$$(".chip").forEach(c=>{const d=+c.dataset.depth;c.style.translate=`${x*26*d}px ${y*26*d}px`})});
  (function f(){px+=(tx-px)*.07;py+=(ty-py)*.07;tiltw.style.transform=`rotateY(${px}deg) rotateX(${py}deg)`;requestAnimationFrame(f)})();}
let pc=40;setInterval(()=>{pc=pc>=100?40:pc+1;$("#pct").textContent=pc+"%";$("#pbar").style.width=pc+"%"},160);


/* ===== contact form ===== */
let via="phone";
function renderContact(){const t=T[L];
  const sh=$("#cShop"),v=sh.value;sh.innerHTML=`<option value="any">${t["ct.anyShop"]}</option>`+SHOPS.map(s=>`<option value="${s.id}">${s.name[L]} · ${s.addr.split(",")[0]}</option>`).join("");sh.value=v||"any";
  const tp=$("#cTopic"),tv=tp.value;tp.innerHTML=t["ct.topics"].map(([k,l])=>`<option value="${k}">${l}</option>`).join("");tp.value=tv||"repair";
  $("#phOpt").textContent=via==="phone"?"":t["ct.optional"];$("#emOpt").textContent=via==="email"?"":t["ct.optional"];
  $("#ctshops").innerHTML=SHOPS.map(s=>`<li><span>${s.street} ${s.no==="M"?"":s.no}</span><a class="num" href="tel:${s.tel}">${s.telTxt}</a></li>`).join("");
}
$$('input[name="via"]').forEach(r=>r.addEventListener("change",()=>{via=r.value;renderContact();$("#cPhone").required=via==="phone";$("#cEmail").required=via==="email";(via==="phone"?$("#cPhone"):$("#cEmail")).focus()}));
$("#cPhone").required=true;
const okPhone=v=>v.replace(/[\s()\-\/.]/g,"").match(/^\+?\d{7,15}$/);
const okMail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
function setErr(inp,box,msg){if(inp)inp.setAttribute("aria-invalid",msg?"true":"false");$(box).textContent=msg||""}
function validate(){const t=T[L];let ok=true,first=null;const f=(c,inp,box,msg)=>{setErr(inp,box,c?"":msg);if(!c){ok=false;first=first||inp}};
  const n=$("#cName").value.trim(),p=$("#cPhone").value.trim(),e=$("#cEmail").value.trim(),m=$("#cMsg").value.trim();
  f(n.length>0,$("#cName"),"#eName",t["e.name"]);
  f(via==="phone"?!!okPhone(p):(!p||!!okPhone(p)),$("#cPhone"),"#ePhone",t["e.phone"]);
  f(via==="email"?okMail(e):(!e||okMail(e)),$("#cEmail"),"#eEmail",t["e.email"]);
  f(m.length>=2,$("#cMsg"),"#eMsg",t["e.msg"]);
  f($("#cOk").checked,$("#cOk"),"#eOk",t["e.ok"]);
  if(first)first.focus();return ok}
["#cName","#cPhone","#cEmail","#cMsg"].forEach(id=>$(id).addEventListener("input",e=>{if(e.target.getAttribute("aria-invalid")==="true")validate()}));
async function save(row){
  if(!BACKEND.url){const k="zg-demo-messages";let a=[];try{a=JSON.parse(localStorage.getItem(k)||"[]")}catch(e){}
    a.unshift({...row,id:crypto.randomUUID(),created_at:new Date().toISOString(),status:"new"});try{localStorage.setItem(k,JSON.stringify(a))}catch(e){}
    await new Promise(r=>setTimeout(r,700));return}
  const r=await fetch(BACKEND.url.replace(/\/$/,"")+"/rest/v1/contact_messages",{method:"POST",headers:{"apikey":BACKEND.anonKey,"Authorization":"Bearer "+BACKEND.anonKey,"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify(row)});
  if(!r.ok)throw new Error(await r.text())}
$("#cform").addEventListener("submit",async e=>{e.preventDefault();const box=$("#cMsgBox");box.className="formmsg";
  if($("#cHp").value)return; // bot
  if(!validate())return;
  const btn=$("#cSend");btn.disabled=true;btn.classList.add("loading");
  const p=$("#cPhone").value.trim(),em=$("#cEmail").value.trim();
  const row={name:$("#cName").value.trim(),reply_via:via,phone:p||null,email:em||null,shop:$("#cShop").value,topic:$("#cTopic").value,message:$("#cMsg").value.trim(),lang:L};
  try{await save(row);
    $("#cfields").hidden=true;$("#cDone").hidden=false;
    $("#cDoneTxt").textContent=(via==="phone"?T[L]["ct.doneP"]:T[L]["ct.doneE"]).replace("{c}",via==="phone"?p:em);
    if(hasG)gsap.from("#cDone > *",{y:16,opacity:0,stagger:.08,duration:.7,ease:"expo.out"});
  }catch(err){box.className="formmsg bad";box.textContent=T[L]["e.send"]}
  finally{btn.disabled=false;btn.classList.remove("loading")}});
$("#cAgain").onclick=()=>{$("#cform").reset();via="phone";$("#cPhone").required=true;renderContact();$("#cDone").hidden=true;$("#cfields").hidden=false;$("#cName").focus()};
$("#repForm").onclick=()=>{const t=T[L];$("#cTopic").value="repair";$("#cMsg").value=t.msg.replace("{d}",t.dev[sel.d]).replace("{i}",t.iss[sel.i].toLowerCase()).replace("{w}",t.when[sel.w].toLowerCase());
  const tgt=$("#contact");window.__lenis?window.__lenis.scrollTo(tgt,{offset:-10,duration:1.2}):tgt.scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#cName").focus({preventScroll:true}),1100)};
/* photo colour reveal follows pointer */
document.addEventListener("pointermove",e=>{const p=e.target.closest&&e.target.closest(".photo");if(!p)return;const r=p.getBoundingClientRect();p.style.setProperty("--mx",(e.clientX-r.left)+"px");p.style.setProperty("--my",(e.clientY-r.top)+"px")});


/* ===== repair story ===== */
function setStep(i){window.__step=i;$$("#ssteps li").forEach((li,k)=>{li.classList.toggle("on",k===i);li.classList.toggle("past",k<i)})}
function storyStatic(){setStep(5);$("#ui0").style.opacity=0;$("#oldg").style.opacity=0;$$(".screw").forEach(e=>e.style.opacity=0);$("#newg").style.opacity=1;$("#newg").style.transform="none";$("#sui").style.opacity=1;$$("#sui .chk").forEach(e=>e.style.opacity=1);$("#sok").style.opacity=1;$("#sok").style.transform="translate(-50%,0)";$("#sp").classList.add("ok");$("#sbar").style.width="100%";$("#spct").textContent="100%";$(".story").style.height="auto";$(".story .pin").style.position="relative";$(".story .pin").style.padding="110px 0 60px";$(".story .pin").style.height="auto";$("#stxt").style.visibility="hidden";$("#tool").style.display="none"}
function fitPhone(){const st=$(".sstage");if(!st)return;const sc=Math.min(1,(st.clientHeight-24)/650,(st.clientWidth-40)/(innerWidth<900?330:640));$("#tiltw").style.setProperty("--sc",sc.toFixed(3))}
addEventListener("resize",fitPhone);
function storyAnim(){
  const sp=$("#sp"),stage=$(".sstage");
  const pos=el=>{const a=el.getBoundingClientRect(),b=stage.getBoundingClientRect();return{x:a.left-b.left+a.width/2,y:a.top-b.top+a.height/2}};
  const tool=$("#tool");
  const tipTo=el=>()=>{const p=pos(el),tb=tool.getBoundingClientRect(),b=stage.getBoundingClientRect();return{x:p.x-(tb.left-b.left+tb.width/2)+(+gsap.getProperty(tool,"x")||0),y:p.y-(tb.bottom-b.top)+(+gsap.getProperty(tool,"y")||0)}};
  const rt=gsap.timeline({defaults:{ease:"power2.inOut"}});
  const tl=rt;
  tl.to("#scan",{opacity:1,duration:.2},0).to("#scan",{top:"100%",duration:1.4,ease:"none"},0).to("#scan",{opacity:0,duration:.2},1.4)
    .fromTo("#oldg .cr",{opacity:.5},{opacity:1,duration:.4,yoyo:true,repeat:3},0)
    .to(sp,{rotateY:0,rotateX:0,duration:1.2},1.4)
    .fromTo(tool,{x:120,y:60,rotate:30,opacity:0},{x:0,y:0,rotate:0,opacity:1,duration:.5},1.7)
    .to(tool,{x:()=>tipTo($("#sc1"))().x,y:()=>tipTo($("#sc1"))().y,duration:.5},2.2)
    .to(tool,{rotate:-12,duration:.12,yoyo:true,repeat:3,ease:"sine.inOut"},2.7)
    .to("#sc1",{y:24,rotate:180,opacity:0,duration:.35},3.1)
    .to(tool,{x:()=>tipTo($("#sc2"))().x,y:()=>tipTo($("#sc2"))().y,duration:.4},3.1)
    .to(tool,{rotate:12,duration:.12,yoyo:true,repeat:3,ease:"sine.inOut"},3.5)
    .to("#sc2",{y:24,rotate:-180,opacity:0,duration:.35},3.9)
    .to(tool,{x:180,y:-40,rotate:40,opacity:0,duration:.5},3.95)
    .to("#oldg",{rotateX:38,y:-170,z:140,opacity:0,duration:1.3,ease:"power2.in"},3.75)
    .to(".shard",{opacity:1,duration:.1,stagger:.05},3.85)
    .to(".shard",{y:()=>380+Math.random()*120,x:()=>(Math.random()-.5)*160,rotate:()=>(Math.random()-.5)*360,opacity:0,duration:1.2,ease:"power2.in",stagger:.06},3.95)
    .to("#newg",{y:0,opacity:1,duration:1.3,ease:"expo.out"},5.5)
    .fromTo("#shine",{left:"-60%"},{left:"130%",duration:.8,ease:"none"},7.1)
    .to(".dead",{opacity:0,duration:.4},7.6)
    .to("#sui",{opacity:1,duration:.5},7.6)
    .to("#sui .chk",{opacity:1,x:0,duration:.3,stagger:.3},8)
    .fromTo("#sok",{opacity:0,y:20,scale:.9},{opacity:1,y:0,scale:1,duration:.4,ease:"back.out(2)"},9.2)
    .to(sp,{rotateY:-16,rotateX:5,duration:.8},9.2)
    .to({},{duration:.6});
  rt.to("#ui0",{opacity:0,duration:.4},1.6);
  const INTRO=1.4,tot=INTRO+rt.duration();
  const m=gsap.timeline({scrollTrigger:{trigger:"#top",start:"top top",end:"bottom bottom",scrub:.7,invalidateOnRefresh:true,
    onUpdate:s=>{const q=(s.progress*tot-INTRO)/rt.duration();const qc=Math.max(0,Math.min(1,q));$("#sbar").style.width=(qc*100)+"%";$("#spct").textContent=Math.round(qc*100)+"%";setStep(q<0?-1:Math.min(5,Math.floor(q*6)));sp.classList.toggle("ok",q>.94)}}});
  m.to("#htxt",{y:-50,opacity:0,duration:.8,ease:"power2.in"},0)
   .to(".hero2 .chip",{opacity:0,scale:.8,duration:.6},0.1)
   .set("#stxt",{visibility:"visible"},.7)
   .fromTo("#stxt",{y:40,opacity:0},{y:0,opacity:1,duration:.7,ease:"power2.out"},.7)
   .add(rt,INTRO);
}


/* ===== accessory scenes: each one plays its own little story as you scroll past ===== */
const GD=u=>`<defs><linearGradient id="b${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a352c"/><stop offset=".55" stop-color="#17150f"/></linearGradient><linearGradient id="y${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE257"/><stop offset="1" stop-color="#F1AC00"/></linearGradient><linearGradient id="p${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d5c6"/></linearGradient><linearGradient id="l${u}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
const SCN={
 powerbank:{vb:"0 0 140 240",svg:u=>`${GD(u)}<rect class="glow" x="6" y="16" width="128" height="208" rx="32" fill="none" stroke="#FFD50D" stroke-width="3" opacity="0"/><rect x="10" y="20" width="120" height="200" rx="28" fill="url(#b${u})"/><rect x="10" y="20" width="120" height="200" rx="28" fill="url(#l${u})"/><rect x="52" y="12" width="36" height="10" rx="4" fill="#0b0a07"/><rect x="30" y="46" width="80" height="116" rx="16" fill="#0a0906"/><rect class="lvl" x="34" y="158" width="72" height="0" rx="10" fill="url(#y${u})"/><path class="bolt" d="M76 72 L56 110 h16 l-7 34 L88 102 H72 l8-30z" fill="#100E09" opacity=".85"/><text class="pct" x="70" y="190" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="17" fill="#F8F6ED">0%</text><g>${[0,1,2,3].map(i=>`<circle class="led" cx="${43+i*18}" cy="206" r="4" fill="#FFD50D" opacity=".18"/>`).join("")}</g>`,
  tl:(q,tl)=>{const o={v:0};tl.fromTo(q(".lvl"),{attr:{y:158,height:0}},{attr:{y:50,height:108},duration:3,ease:"none"},0)
    .to(o,{v:100,duration:3,ease:"none",onUpdate:()=>q(".pct")[0].textContent=Math.round(o.v)+"%"},0)
    .to(q(".led"),{opacity:1,duration:.2,stagger:.75},.3).to(q(".bolt"),{fill:"#FFF6C2",duration:.4},2.6).to(q(".glow"),{opacity:1,duration:.4},2.8)}},
 cable:{vb:"0 0 250 200",svg:u=>`${GD(u)}<g class="spark" opacity="0" stroke="#FFD50D" stroke-width="3" stroke-linecap="round">${[[-1,-1],[0,-1.3],[1,-1],[-1,1],[0,1.3],[1,1]].map(([x,y])=>`<path d="M${132+x*10} ${101+y*10} l${x*12} ${y*12}"/>`).join("")}</g><rect x="232" y="78" width="16" height="10" rx="4" fill="#bdb9ad"/><rect x="232" y="112" width="16" height="10" rx="4" fill="#bdb9ad"/><rect x="140" y="44" width="96" height="112" rx="26" fill="url(#p${u})"/><rect x="140" y="44" width="96" height="112" rx="26" fill="url(#l${u})"/><rect x="138" y="93" width="8" height="16" rx="3" fill="#100E09"/><text x="192" y="140" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="17" fill="#100E09">65W</text><circle class="led" cx="212" cy="66" r="5" fill="#8F8C81"/><g class="plug"><path d="M-260 190 C -120 190, -40 101, 70 101" fill="none" stroke="#100E09" stroke-width="13" stroke-linecap="round"/><path d="M-260 190 C -120 190, -40 101, 70 101" fill="none" stroke="url(#y${u})" stroke-width="9" stroke-linecap="round"/><rect x="66" y="86" width="56" height="30" rx="10" fill="url(#b${u})"/><rect x="120" y="94" width="18" height="14" rx="4" fill="#bdb9ad"/></g>`,
  tl:(q,tl)=>{tl.fromTo(q(".plug"),{x:-120,y:44,rotate:-10,transformOrigin:"100px 101px"},{x:0,y:0,rotate:0,duration:2.2,ease:"power2.out"},0)
    .fromTo(q(".spark"),{opacity:0,scale:.4,transformOrigin:"132px 101px"},{opacity:1,scale:1.15,duration:.35},2.2).to(q(".spark"),{opacity:0,duration:.4},2.6)
    .to(q(".led"),{fill:"#FFD50D",duration:.3},2.3)}},
 earbuds:{vb:"0 0 200 230",svg:u=>`${GD(u)}<g fill="none" stroke="#FFD50D" stroke-width="2.5">${[0,1,2].map(i=>`<circle class="ring" cx="100" cy="70" r="30" opacity="0"/>`).join("")}</g><g class="bud b1"><rect x="62" y="104" width="26" height="40" rx="13" fill="url(#p${u})"/><rect x="69" y="138" width="12" height="32" rx="6" fill="url(#p${u})"/><circle cx="75" cy="118" r="5" fill="#100E09" fill-opacity=".8"/></g><g class="bud b2"><rect x="112" y="104" width="26" height="40" rx="13" fill="url(#p${u})"/><rect x="119" y="138" width="12" height="32" rx="6" fill="url(#p${u})"/><circle cx="125" cy="118" r="5" fill="#100E09" fill-opacity=".8"/></g><path d="M24 150 h152 v26 a44 44 0 0 1 -44 44 h-64 a44 44 0 0 1 -44 -44z" fill="url(#p${u})"/><path d="M24 150 h152 v26 a44 44 0 0 1 -44 44 h-64 a44 44 0 0 1 -44 -44z" fill="url(#l${u})"/><circle class="led" cx="100" cy="196" r="4" fill="#8F8C81"/><g class="lid"><path d="M24 150 v-14 a44 44 0 0 1 44 -44 h64 a44 44 0 0 1 44 44 v14z" fill="url(#p${u})"/><path d="M24 150 h152" stroke="#100E09" stroke-opacity=".18" stroke-width="2"/></g><path class="bt" d="M94 52 l14 12 -14 12 v-28 l14 12 -14 12" fill="none" stroke="#FFD50D" stroke-width="3" stroke-linejoin="round" opacity="0"/>`,
  tl:(q,tl)=>{tl.to(q(".lid"),{rotate:-40,transformOrigin:"24px 150px",duration:1.2,ease:"power2.out"},0)
    .to(q(".b1"),{y:-96,x:-26,rotate:-16,duration:1.4,ease:"power2.out",transformOrigin:"75px 130px"},.8).to(q(".b2"),{y:-96,x:26,rotate:16,duration:1.4,ease:"power2.out",transformOrigin:"125px 130px"},.95)
    .to(q(".led"),{fill:"#FFD50D",duration:.2},1.6)
    .fromTo(q(".ring"),{scale:.4,opacity:.9,transformOrigin:"100px 70px"},{scale:1.8,opacity:0,duration:1,stagger:.35,ease:"power1.out"},2.1)
    .to(q(".bt"),{opacity:1,duration:.3},2.4)}},
 sim:{vb:"0 0 240 210",svg:u=>`${GD(u)}<g>${[0,1,2,3].map(i=>`<rect class="sb" x="${30+i*16}" y="${60-i*14}" width="10" height="${20+i*14}" rx="3" fill="#FFD50D"/>`).join("")}</g><text class="g5" x="104" y="78" font-family="Unbounded,sans-serif" font-weight="800" font-size="24" fill="#FFD50D" opacity="0">5G</text><rect x="196" y="98" width="44" height="100" rx="12" fill="url(#b${u})"/><rect x="196" y="98" width="44" height="100" rx="12" fill="url(#l${u})"/><g class="tray"><rect x="40" y="132" width="150" height="40" rx="20" fill="#bdb9ad"/><rect x="40" y="132" width="150" height="40" rx="20" fill="url(#l${u})"/><rect x="74" y="137" width="64" height="30" rx="6" fill="#6c6a62"/><g class="card"><path d="M76 139 h52 l8 8 v18 h-60z" fill="url(#y${u})"/><rect x="92" y="145" width="26" height="16" rx="3" fill="#c9a21a" stroke="#8a6b00" stroke-width="1.5"/></g></g><rect x="196" y="98" width="8" height="100" fill="#0b0a07"/>`,
  tl:(q,tl)=>{tl.fromTo(q(".card"),{y:-120,x:-30,rotate:-28,transformOrigin:"106px 152px"},{y:0,x:0,rotate:0,duration:1.4,ease:"power2.out"},0)
    .to(q(".tray"),{x:150,duration:1.3,ease:"power2.inOut"},1.5)
    .fromTo(q(".sb"),{opacity:0,y:10},{opacity:1,y:0,duration:.35,stagger:.25},2.8).to(q(".g5"),{opacity:1,duration:.3},3.8)}},
 watch:{vb:"0 0 150 240",svg:u=>`${GD(u)}<rect x="42" y="0" width="66" height="76" rx="16" fill="url(#y${u})"/><rect x="42" y="164" width="66" height="76" rx="16" fill="url(#y${u})"/><rect x="16" y="56" width="118" height="128" rx="34" fill="url(#b${u})"/><rect x="16" y="56" width="118" height="128" rx="34" fill="url(#l${u})"/><rect x="132" y="98" width="8" height="24" rx="4" fill="#3a352c"/><rect x="27" y="67" width="96" height="106" rx="26" fill="#0a0906"/><g fill="none" stroke-linecap="round" stroke-width="7" transform="rotate(-90 75 120)"><circle cx="75" cy="120" r="36" stroke="#FFD50D22"/><circle class="r1" cx="75" cy="120" r="36" stroke="#FFD50D" stroke-dasharray="226" stroke-dashoffset="226"/><circle cx="75" cy="120" r="26" stroke="#F1AC0022"/><circle class="r2" cx="75" cy="120" r="26" stroke="#F1AC00" stroke-dasharray="164" stroke-dashoffset="164"/><circle cx="75" cy="120" r="16" stroke="#6F9DF222"/><circle class="r3" cx="75" cy="120" r="16" stroke="#6F9DF2" stroke-dasharray="101" stroke-dashoffset="101"/></g>`,
  tl:(q,tl)=>{tl.to(q(".r1"),{strokeDashoffset:0,duration:2,ease:"none"},0).to(q(".r2"),{strokeDashoffset:0,duration:2,ease:"none"},.4).to(q(".r3"),{strokeDashoffset:0,duration:2,ease:"none"},.8)}},
 case:{vb:"0 0 180 250",svg:u=>`${GD(u)}<rect class="cs" x="18" y="40" width="144" height="200" rx="34" fill="url(#y${u})"/><rect x="18" y="40" width="144" height="200" rx="34" fill="url(#l${u})"/><rect x="30" y="52" width="120" height="176" rx="26" fill="#c9940a"/><g class="ph"><rect x="32" y="54" width="116" height="172" rx="24" fill="url(#b${u})"/><rect x="40" y="62" width="100" height="156" rx="18" fill="#0a0906"/><rect x="72" y="68" width="36" height="9" rx="4.5" fill="#000"/><text class="ok" x="90" y="152" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="30" fill="#FFD50D" opacity="0">✓</text></g><path d="M18 74 a34 34 0 0 1 34 -34 h76 a34 34 0 0 1 34 34" fill="none" stroke="#F1AC00" stroke-width="8" class="lip" opacity="0"/>`,
  tl:(q,tl)=>{tl.fromTo(q(".ph"),{y:-210},{y:0,duration:1.8,ease:"power2.out"},0).to(q(".lip"),{opacity:1,duration:.2},1.8)
    .fromTo(q(".cs"),{scale:1,transformOrigin:"90px 140px"},{scale:1.04,duration:.2,yoyo:true,repeat:1},1.8).to(q(".ok"),{opacity:1,duration:.3},2.1)}}
};
const PLACE=[
 [".svc .list","powerbank","right:-56px;top:-96px",132,""],
 ["#repair .out","cable","right:-54px;top:-128px",220,""],
 ["#reviews .rating","watch","left:-150px;top:-30px",104,"mh"],
 ["#shops .locs","sim","left:-70px;bottom:-130px",210,""],
 ["#faq .faq>div:first-child","earbuds","left:10px;top:250px",180,"mh"],
 ["#contact form.card","case","right:-64px;top:-150px",150,"mh"]
];
function placeAcc(){PLACE.forEach(([sel,k,pos,w,cls],i)=>{const host=$(sel);if(!host)return;const S=SCN[k];const el=document.createElement("div");el.className="acc "+cls;el.setAttribute("aria-hidden","true");
  el.style.cssText=pos+";width:"+w+"px";el.innerHTML=`<div style="--d:${6+i%3}s"><svg viewBox="${S.vb}" overflow="visible">${S.svg("a"+i)}</svg></div>`;host.appendChild(el);
  const q=c=>el.querySelectorAll(c);
  if(hasG){const tl=gsap.timeline({scrollTrigger:{trigger:el,start:"top 92%",end:"bottom 35%",scrub:.6}});S.tl(q,tl)}
  else{const tl=gsap?gsap.timeline({paused:true}):null;if(tl){S.tl(q,tl);tl.progress(1)}}})}

/* ===== section transitions: stacking cards, portal reveal, kinetic band ===== */
function sectionTransitions(){
  gsap.to("#sprogress",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.3}});
  const stack=["#services","#repair","#reviews","#shops","#kinetic","#faq","#contact"].map(x=>$(x)).filter(Boolean);
  const setTops=()=>stack.forEach(sec=>sec.style.setProperty("--st",Math.min(0,innerHeight-sec.offsetHeight)+"px"));
  setTops();
  let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{setTops();ScrollTrigger.refresh()},200)});
  document.fonts&&document.fonts.ready.then(()=>{setTops();ScrollTrigger.refresh()});
  stack.forEach((sec,i)=>{
    sec.classList.add("stk");sec.style.zIndex=10+i*2;
    const shade=document.createElement("div");shade.className="shade";shade.setAttribute("aria-hidden","true");sec.appendChild(shade);
    // arriving: rounded top corners flatten (clip-path, so it never fights the leaving animation)
    if(sec.id!=="contact")gsap.fromTo(sec,{clipPath:"inset(0px 0px 0px 0px round 64px 64px 0px 0px)"},{clipPath:"inset(0px 0px 0px 0px round 0px 0px 0px 0px)",ease:"none",immediateRender:false,scrollTrigger:{trigger:sec,start:"top 100%",end:"top 20%",scrub:true}});
    // leaving: whatever comes next slides over; this card shrinks, rounds and darkens
    const nx=sec.nextElementSibling;if(!nx||nx.tagName==="FOOTER")return;
    gsap.timeline({scrollTrigger:{trigger:nx,start:"top 100%",end:"top 0%",scrub:true,invalidateOnRefresh:true}})
      .fromTo(sec,{scale:1,borderRadius:0},{scale:.92,borderRadius:40,ease:"none",immediateRender:false,transformOrigin:()=>"50% "+(sec.offsetHeight-innerHeight/2)+"px"},0)
      .fromTo(shade,{opacity:0},{opacity:.65,ease:"none",immediateRender:false},0);
  });
  // portal: contact opens as a growing circle
  gsap.fromTo("#contact",{clipPath:"circle(8% at 50% 10%)"},{clipPath:"circle(150% at 50% 10%)",ease:"power1.in",scrollTrigger:{trigger:"#contact",start:"top 100%",end:"top 10%",scrub:true}});
  // kinetic band: rows slide in opposite directions
  $$("#kinetic .row").forEach((r,i)=>gsap.fromTo(r,{xPercent:i%2?-30:0},{xPercent:i%2?0:-30,ease:"none",scrollTrigger:{trigger:"#kinetic",start:"top bottom",end:"bottom top",scrub:.4}}));
  gsap.fromTo("#kinetic .fillw",{backgroundSize:"0% 100%"},{backgroundSize:"100% 100%",ease:"none",scrollTrigger:{trigger:"#kinetic",start:"top 70%",end:"top 10%",scrub:.4}});
  // headings lean with scroll speed
  const hs=$$(".head h2, .stxt h2"),lean=gsap.quickTo(hs,"skewY",{duration:.5,ease:"power3"});
  ScrollTrigger.create({onUpdate:st=>{lean(gsap.utils.clamp(-4,4,st.getVelocity()/-600))}});
  let idle;addEventListener("scroll",()=>{clearTimeout(idle);idle=setTimeout(()=>lean(0),120)},{passive:true});
}

/* mobile bar shows after the hero and hides over the contact form */
(function(){const bar=$("#mbar");if(!bar)return;const upd=()=>{const t=$("#contact").getBoundingClientRect().top;bar.classList.toggle("on",scrollY>innerHeight*.8&&t>innerHeight*.5)};addEventListener("scroll",upd,{passive:true});upd()})();
/* text roll on buttons (hover): label is doubled inside a clipped box; screen readers hear it once */
function rollify(){$$(".btn[data-i18n], .btn [data-i18n], .btn > span.num").forEach(el=>{const t=el.textContent.trim();if(!t||el.querySelector(".roll"))return;
  const r=document.createElement("span");r.className="roll";const a=document.createElement("span");a.textContent=t;const c=document.createElement("span");c.textContent=t;c.setAttribute("aria-hidden","true");r.append(a,c);el.textContent="";el.appendChild(r)})}
/* motion */
function reveal(){$$("[data-r]").forEach(el=>{if(el._r)return;el._r=1;const sib=[...el.parentElement.children].filter(c=>c.hasAttribute("data-r")).indexOf(el);
  gsap.to(el,{opacity:1,y:0,duration:1,ease:"expo.out",delay:Math.max(0,sib)*.07,scrollTrigger:{trigger:el,start:"top 90%",once:true}})})}
render();fitPhone();
/* Motion loads after the page has painted: the opening animation is CSS, the scroll library comes in the background. */
function startMotion(){if(hasG||typeof gsap==="undefined"||typeof ScrollTrigger==="undefined")return;hasG=true;
  gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
  // elements already on screen stay visible; only the ones below get the reveal
  $$("[data-r]").forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el._r=1});
  document.documentElement.classList.add("js");
  if(typeof Lenis!=="undefined"){const lenis=new Lenis({lerp:.1});window.__lenis=lenis;lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const id=a.getAttribute("href");if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id,{offset:-10,duration:1.2})}}))}
  reveal();storyAnim();placeAcc();sectionTransitions();
  gsap.matchMedia().add("(min-width:761px)",()=>{const tr=$("#track");
    gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth+innerWidth*.05),ease:"none",scrollTrigger:{trigger:".hs",start:"top top",end:"bottom bottom",scrub:.8,invalidateOnRefresh:true,onUpdate:s=>$("#prog").style.width=(s.progress*100)+"%"}})});
  ScrollTrigger.refresh();
}
function loadLibs(cb){if(typeof gsap!=="undefined"&&typeof ScrollTrigger!=="undefined")return cb();
  const L=["gsap.min.js","ScrollTrigger.min.js","lenis.min.js"];let i=0;
  (function next(){if(i>=L.length)return cb();const sc=document.createElement("script");sc.src="assets/js/"+L[i++];sc.onload=next;sc.onerror=next;document.head.appendChild(sc)})()}
if(reduce){storyStatic();placeAcc();}
else{let booted=false;const ev=["scroll","wheel","touchstart","pointermove","keydown"];
  const boot=()=>{if(booted)return;booted=true;ev.forEach(e=>removeEventListener(e,boot));loadLibs(startMotion)};
  ev.forEach(e=>addEventListener(e,boot,{passive:true,once:true}));
  if(scrollY>40)boot();setTimeout(boot,9000);}
setInterval(()=>{status()},60000);
