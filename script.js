const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RATE={Buffalo:[6.0,2.8],Cow:[5.0,1.8]};
const PRODUCTS=[["Gokul Cow Milk Satvik 500 ml",34,"milk,bottle"],["Gokul Cow Ghee 500 ml",340,"ghee,butter"],["Gokul Dahi 200 g",20,"yogurt,bowl"],["Gokul Malai Paneer 200 g",90,"paneer,cheese"],["Gokul Lassi 200 ml",15,"buttermilk,drink"],["Gokul Table Butter 100 g",58,"butter"],["Gokul Shrikhand Mango 250 g",85,"dessert,yogurt"]];
const T={en:{},mr:{nHome:"मुख्यपृष्ठ",nProd:"उत्पादने",nFarmer:"शेतकरी पोर्टल",nSoc:"संकलन केंद्र",nVet:"पशुवैद्यकीय",nAdmin:"प्रशासक",h1:"कोल्हापूरच्या गावांपासून तुमच्या ताटापर्यंत.",sub:"शेतकरी दूध आणि पैशांचा हिशोब पाहतात, संकलन केंद्र काही सेकंदात बिल करते आणि ग्राहक ताजे दुग्धजन्य पदार्थ मागवतात.",ctaF:"शेतकरी पोर्टल उघडा",ctaP:"उत्पादने पहा",today:"आज संकलित (डेमो)",sFarmers:"नोंदणीकृत शेतकरी",sLit:"नोंदवलेले लिटर",sVil:"गावे",sPaid:"शेतकऱ्यांना दिलेले (₹)",how:"हे कसे चालते",c1t:"शेतकरी",c1:"नोंदणी करा, लॉगिन करा आणि दूध, फॅट, एसएनएफ व पेमेंट पहा.",c2t:"संकलन केंद्र",c2:"प्रमाण आणि गुणवत्ता भरा. बिल आपोआप तयार होते.",c3t:"पशुवैद्यकीय सेवा",c3:"लसीकरण, आजार किंवा तपासणीसाठी डॉक्टरांची मागणी करा.",c4t:"ग्राहक",c4:"दूध, तूप, पनीर आणि बरेच काही कार्टमधून मागवा."}};
document.querySelectorAll("[data-i]").forEach(e=>T.en[e.dataset.i]=e.innerHTML);
let lang="en";$("#lang").onclick=()=>{lang=lang=="en"?"mr":"en";$("#lang").textContent=lang=="en"?"मराठी":"English";document.documentElement.lang=lang;$$("[data-i]").forEach(e=>{const t=T[lang][e.dataset.i];if(t)e.innerHTML=t})};

/* ---------- storage ---------- */
let mem=null;
function load(){try{const d=localStorage.getItem("gokul");if(d)return JSON.parse(d)}catch(e){}return mem}
function save(){try{localStorage.setItem("gokul",JSON.stringify(DB))}catch(e){mem=DB}}
function seed(){
  const vil=["Kagal","Shiroli","Hatkanangale","Karveer","Panhala","Radhanagari","Gadhinglaj","Jaysingpur"],nm=["Ramesh Patil","Sunita Jadhav","Dattatray More","Anita Shinde","Vijay Kamble","Mangal Pawar","Sanjay Desai","Kavita Mane"];
  const farmers=nm.map((n,i)=>({id:"F"+(101+i),name:n,village:vil[i],mobile:"98900000"+(10+i),pw:"1234"}));
  const entries=[];let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
  const today=new Date();
  farmers.forEach((f,i)=>{for(let d=29;d>=0;d--){if(rnd()<.12)continue;const dt=new Date(today);dt.setDate(today.getDate()-d);const type=i%3==0?"Cow":"Buffalo";
    const qty=+(8+rnd()*14).toFixed(1),fat=+(type=="Cow"?3.6+rnd()*1.2:6.2+rnd()*1.6).toFixed(1),snf=+(8.3+rnd()*1.1).toFixed(1);
    entries.push({fid:f.id,date:dt.toISOString().slice(0,10),type,qty,fat,snf,amt:calc(type,qty,fat,snf).amt,paid:d>10})}});
  return{farmers,entries,orders:[],vets:[],cart:[],fs:null,admin:false};
}
function calc(t,q,f,s){const r=+(f*RATE[t][0]+s*RATE[t][1]).toFixed(2);return{rate:r,amt:+(r*q).toFixed(2)}}
let DB=load()||seed();save();
const inr=n=>"₹"+(+n).toLocaleString("en-IN",{maximumFractionDigits:2});
const tdy=()=>new Date().toISOString().slice(0,10);
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2400)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

/* ---------- images (internet, with fallback) ---------- */
const ART={
bottle:c=>`<svg viewBox="0 0 100 130"><rect x="38" y="8" width="24" height="14" rx="3" fill="#0b3c8c"/><path d="M34 24h32l6 18v70a10 10 0 0 1-10 10H38a10 10 0 0 1-10-10V42z" fill="#fff" stroke="#0b3c8c" stroke-width="4"/><rect x="30" y="62" width="40" height="46" fill="${c||"#4a8fe0"}"/><text x="50" y="92" font-size="13" text-anchor="middle" fill="#fff" font-weight="700">MILK</text></svg>`,
jar:()=>`<svg viewBox="0 0 100 130"><rect x="26" y="14" width="48" height="16" rx="4" fill="#0b3c8c"/><rect x="20" y="30" width="60" height="84" rx="14" fill="#f2b134" stroke="#a36b00" stroke-width="4"/><rect x="30" y="56" width="40" height="30" rx="6" fill="#fff"/><text x="50" y="76" font-size="12" text-anchor="middle" font-weight="700" fill="#0b3c8c">GHEE</text></svg>`,
cube:()=>`<svg viewBox="0 0 100 130"><path d="M20 70l30-18 30 18v28L50 116 20 98z" fill="#fff" stroke="#8a8a8a" stroke-width="3"/><path d="M20 70l30 18 30-18M50 88v28" stroke="#8a8a8a" stroke-width="3" fill="none"/><path d="M50 52l30 18-30 18-30-18z" fill="#fffbe8" stroke="#8a8a8a" stroke-width="3"/></svg>`,
cup:c=>`<svg viewBox="0 0 100 130"><path d="M18 40h64l-8 70H26z" fill="#fff" stroke="${c||"#0b3c8c"}" stroke-width="4"/><rect x="14" y="30" width="72" height="12" rx="5" fill="${c||"#0b3c8c"}"/><ellipse cx="50" cy="40" rx="30" ry="5" fill="#fffbe8"/></svg>`,
stick:()=>`<svg viewBox="0 0 100 130"><rect x="14" y="52" width="72" height="42" rx="6" fill="#ffd966" stroke="#c99a00" stroke-width="4"/><rect x="14" y="52" width="72" height="12" fill="#f2b134"/><text x="50" y="84" font-size="12" text-anchor="middle" font-weight="700" fill="#7a5600">BUTTER</text></svg>`,
cow:()=>`<svg viewBox="0 0 220 140"><rect y="105" width="220" height="35" fill="#79c585"/><rect x="50" y="55" width="100" height="50" rx="20" fill="#fff" stroke="#222" stroke-width="3"/><circle cx="80" cy="75" r="12" fill="#222"/><circle cx="120" cy="85" r="9" fill="#222"/><rect x="60" y="98" width="10" height="30" fill="#fff" stroke="#222" stroke-width="3"/><rect x="130" y="98" width="10" height="30" fill="#fff" stroke="#222" stroke-width="3"/><path d="M52 70q-22 10-14 38" stroke="#222" stroke-width="5" fill="none"/><rect x="140" y="42" width="42" height="38" rx="14" fill="#fff" stroke="#222" stroke-width="3"/><rect x="146" y="64" width="30" height="16" rx="8" fill="#f6b6b6"/><circle cx="155" cy="56" r="3" fill="#222"/><circle cx="170" cy="56" r="3" fill="#222"/><path d="M144 42l-6-12M178 42l6-12" stroke="#222" stroke-width="3"/></svg>`};
const MAP={"dairy,farmer":"cow","milk,dairy":"bottle","cow,pasture":"cow","cheese,butter":"cube","milk,glass":"bottle","milk,bottle":"bottle","ghee,butter":"jar","paneer,cheese":"cube","yogurt,bowl":"cup","buttermilk,drink":"cup","dessert,yogurt":"cup","butter":"stick"};
function imgs(root=document){root.querySelectorAll("img[data-q]").forEach(im=>{const k=MAP[im.dataset.q]||"bottle",d=document.createElement("div");d.className="art";d.setAttribute("role","img");d.setAttribute("aria-label",im.alt);d.innerHTML=ART[k](im.dataset.q=="milk,bottle"?"#0b3c8c":"");im.replaceWith(d);if(WIKI[im.dataset.q]){d.dataset.wiki=WIKI[im.dataset.q];photo(d,im.alt)}})}


/* Real photos from the internet (Wikipedia / Wikimedia Commons).
   The drawn picture shows first; it is swapped for the photo once the photo has loaded.
   If the internet is off or the photo fails, the drawn picture simply stays. */
const WIKI={"milk,glass":"Milk","milk,bottle":"Cream","ghee,butter":"Ghee","paneer,cheese":"Paneer","yogurt,bowl":"Curd","buttermilk,drink":"Buttermilk","dessert,yogurt":"Shrikhand","butter":"Butter","dairy,farmer":"Dairy farming","milk,dairy":"Dairy","cow,pasture":"Dairy cattle","cheese,butter":"Dairy product"};
function wikiPhoto(d,alt){const t=d.dataset.wiki;let c={};try{c=JSON.parse(localStorage.getItem("gphotos")||"{}")}catch(e){}
  const show=u=>{const im=new Image();im.alt=alt;im.onload=()=>{d.replaceChildren(im)};im.src=u};
  if(c[t])return show(c[t]);
  fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(t)).then(r=>r.json()).then(j=>{const u=j.thumbnail&&j.thumbnail.source;if(!u)return;c[t]=u;try{localStorage.setItem("gphotos",JSON.stringify(c))}catch(e){}show(u)}).catch(()=>{})}

/* ===== PRODUCT PACKING PHOTOS (from the official gokulmilk.coop product pages) =====
   Paste an image link between the quotes for any product (use the exact product name).
   Example: "Pure Ghee 500 ml":"https://example.com/ghee.jpg"
   Order tried: your link, then Wikipedia photo, then the drawn picture. */
const PHOTOS={
"Gokul Cow Milk Satvik 500 ml":"https://www.gokulmilk.coop/uploads/products/1741761418_1670588606.jpg",
"Gokul Cow Ghee 500 ml":"https://www.gokulmilk.coop/uploads/products/1731329588_484007652.jpg",
"Gokul Dahi 200 g":"https://www.gokulmilk.coop/uploads/products/1731325410_1384825366.jpg",
"Gokul Malai Paneer 200 g":"https://www.gokulmilk.coop/uploads/products/1731327912_1758849468.jpg",
"Gokul Lassi 200 ml":"https://www.gokulmilk.coop/uploads/products/1774612593_1014754585.jpeg",
"Gokul Table Butter 100 g":"https://www.gokulmilk.coop/uploads/products/1731328810_295714873.jpg",
"Gokul Shrikhand Mango 250 g":"https://www.gokulmilk.coop/uploads/products/1731331327_1043315788.jpg"
};
function photo(d,alt){const u=PHOTOS[alt];if(!u)return wikiPhoto(d,alt);const m=new Image();m.alt=alt;m.referrerPolicy="no-referrer";m.onload=()=>d.replaceChildren(m);m.onerror=()=>wikiPhoto(d,alt);m.src=u}
/* ---------- router ---------- */
function route(){const h=(location.hash||"#home").slice(1);const id=$("#"+h)&&$("main>section#"+h)?h:"home";
  $$("main>section").forEach(s=>s.classList.toggle("on",s.id==id));$$("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+id));
  window.scrollTo(0,0);if(id=="home")home();if(id=="products")products();if(id=="farmer")farmer();if(id=="society")society();if(id=="vet")vets();if(id=="admin")admin();imgs()}
addEventListener("hashchange",route);

/* ---------- home ---------- */
function count(el,to,dur=1400){const t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/dur);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString("en-IN");if(p<1)requestAnimationFrame(f)})(t0)}
function home(){const E=DB.entries;count($("#sF"),DB.farmers.length);count($("#sL"),Math.round(E.reduce((a,e)=>a+e.qty,0)));count($("#sV"),new Set(DB.farmers.map(f=>f.village)).size);count($("#sP"),Math.round(E.filter(e=>e.paid).reduce((a,e)=>a+e.amt,0)));
  count($("#liveL"),Math.round(E.filter(e=>e.date==tdy()).reduce((a,e)=>a+e.qty,0))||Math.round(E.slice(-8).reduce((a,e)=>a+e.qty,0)),2800)}

/* ---------- products & cart ---------- */
function products(){$("#prodGrid").innerHTML=PRODUCTS.map((p,i)=>`<div class="card"><img data-q="${p[2]}" alt="${esc(p[0])}"><div class="pad"><h3>${p[0]}</h3><div class="price">${inr(p[1])}</div><button class="sm" onclick="add(${i})" style="margin-top:8px">Add to cart</button></div></div>`).join("");orders()}
function add(i){const c=DB.cart.find(x=>x.i==i);c?c.q++:DB.cart.push({i,q:1});save();cart();toast(PRODUCTS[i][0]+" added")}
function cart(){$("#cc").textContent=DB.cart.reduce((a,c)=>a+c.q,0)}
function openCart(){if(!DB.cart.length)return toast("Your cart is empty");const tot=DB.cart.reduce((a,c)=>a+PRODUCTS[c.i][1]*c.q,0);
  const a=prompt("Cart:\n"+DB.cart.map(c=>PRODUCTS[c.i][0]+" × "+c.q).join("\n")+"\n\nTotal: ₹"+tot+"\n\nEnter delivery address to place order (Cancel to keep shopping):");
  if(a&&a.trim()){DB.orders.unshift({id:"O"+(1000+DB.orders.length+1),date:tdy(),items:DB.cart.map(c=>PRODUCTS[c.i][0]+" × "+c.q).join(", "),tot,addr:a.trim(),st:"Placed"});DB.cart=[];save();cart();orders();toast("Order placed")}}
function orders(){$("#orderTbl").innerHTML=DB.orders.length?"<tr><th>ID</th><th>Items</th><th>Total</th><th>Status</th></tr>"+DB.orders.map(o=>`<tr><td>${o.id}</td><td>${esc(o.items)}</td><td>${inr(o.tot)}</td><td><span class="tag pend">${o.st}</span></td></tr>`).join(""):"<tr><td>No orders yet. Add items and open the cart.</td></tr>"}

/* ---------- charts ---------- */
function bars(el,data,fmt=v=>v){const mx=Math.max(1,...data.map(d=>d.v));el.innerHTML=`<div class="bars">${data.map(d=>`<div class="bar" style="height:0" data-h="${d.v/mx*100}"><span>${fmt(d.v)}</span></div>`).join("")}</div><div class="lbls">${data.map(d=>`<i>${d.l}</i>`).join("")}</div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelectorAll(".bar").forEach(b=>b.style.height=Math.max(2,b.dataset.h*.82)+"%")))}
function hbars(el,data,fmt=v=>v){const mx=Math.max(1,...data.map(d=>d.v));el.innerHTML=data.map(d=>`<div class="hbar"><span>${esc(d.l)}</span><div style="width:0" data-w="${d.v/mx*100}"></div><b>${fmt(d.v)}</b></div>`).join("");
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelectorAll(".hbar div").forEach(b=>b.style.width=b.dataset.w+"%")))}

/* ---------- farmer ---------- */
$("#loginF").onsubmit=e=>{e.preventDefault();const f=DB.farmers.find(x=>x.id.toLowerCase()==$("#lid").value.trim().toLowerCase()&&x.pw==$("#lpw").value);
  if(!f)return toast("Wrong ID or password");DB.fs=f.id;save();farmer()};
$("#regF").onsubmit=e=>{e.preventDefault();const id="F"+(101+DB.farmers.length);DB.farmers.push({id,name:$("#rn").value.trim(),village:$("#rv").value.trim(),mobile:$("#rm").value,pw:$("#rp").value});DB.fs=id;save();toast("Welcome! Your farmer ID is "+id);farmer()};
function farmer(){const f=DB.farmers.find(x=>x.id==DB.fs);$("#fAuth").classList.toggle("hidden",!!f);$("#fDash").classList.toggle("hidden",!f);if(!f)return;
  const E=DB.entries.filter(e=>e.fid==f.id).sort((a,b)=>b.date.localeCompare(a.date)),m=tdy().slice(0,7);
  const mo=E.filter(e=>e.date.startsWith(m)),inc=mo.reduce((a,e)=>a+e.amt,0),pend=E.filter(e=>!e.paid).reduce((a,e)=>a+e.amt,0);
  $("#fDash").innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><div><h2>${esc(f.name)}</h2><p>Farmer ID ${f.id} · ${esc(f.village)} · ${esc(f.mobile)}</p></div><button class="alt" onclick="DB.fs=null;save();farmer()">Log out</button></div>
  <div class="stats"><div class="stat"><b>${inr(inc)}</b>This month's income</div><div class="stat"><b>${mo.reduce((a,e)=>a+e.qty,0).toFixed(1)} L</b>Milk this month</div><div class="stat"><b>${inr(pend)}</b>Payment pending</div><div class="stat"><b>${E.length?(E.reduce((a,e)=>a+e.fat,0)/E.length).toFixed(1):"–"}</b>Average FAT %</div></div>
  <div class="panel"><h3>Daily milk (last 14 deliveries, litres)</h3><div id="fChart"></div></div>
  <div class="panel"><h3>History</h3><div class="tablewrap"><table><tr><th>Date</th><th>Milk</th><th>Litres</th><th>FAT</th><th>SNF</th><th>Amount</th><th>Status</th></tr>${E.slice(0,30).map(e=>`<tr><td>${e.date}</td><td>${e.type}</td><td>${e.qty}</td><td>${e.fat}</td><td>${e.snf}</td><td>${inr(e.amt)}</td><td><span class="tag ${e.paid?"paid":"pend"}">${e.paid?"Paid":"Pending"}</span></td></tr>`).join("")||"<tr><td>No milk recorded yet. Ask your collection centre to add a delivery.</td></tr>"}</table></div></div>`;
  bars($("#fChart"),E.slice(0,14).reverse().map(e=>({l:e.date.slice(8),v:e.qty})),v=>v)}

/* ---------- society ---------- */
function society(){$("#cFarmer").innerHTML=DB.farmers.map(f=>`<option value="${f.id}">${f.id} – ${esc(f.name)} (${esc(f.village)})</option>`).join("");if(!$("#cDate").value)$("#cDate").value=tdy();rate();last()}
function rate(){const r=calc($("#cType").value,+$("#cQty").value||0,+$("#cFat").value||0,+$("#cSnf").value||0);$("#cRate").textContent=`Rate ${inr(r.rate)} per litre → Payment ${inr(r.amt)}`}
["cType","cQty","cFat","cSnf"].forEach(i=>$("#"+i).addEventListener("input",rate));
$("#colF").onsubmit=e=>{e.preventDefault();const t=$("#cType").value,q=+$("#cQty").value,f=+$("#cFat").value,s=+$("#cSnf").value;
  DB.entries.push({fid:$("#cFarmer").value,date:$("#cDate").value,type:t,qty:q,fat:f,snf:s,amt:calc(t,q,f,s).amt,paid:false});save();last();toast("Saved: "+inr(calc(t,q,f,s).amt)+" added to farmer account")};
function last(){$("#lastTbl").innerHTML="<tr><th>Farmer</th><th>Date</th><th>L</th><th>Amount</th></tr>"+DB.entries.slice(-6).reverse().map(e=>`<tr><td>${e.fid}</td><td>${e.date}</td><td>${e.qty}</td><td>${inr(e.amt)}</td></tr>`).join("")}

/* ---------- vet ---------- */
$("#vetF").onsubmit=e=>{e.preventDefault();const id=$("#vId").value.trim().toUpperCase();if(!DB.farmers.some(f=>f.id==id))return toast("Farmer ID not found");
  DB.vets.unshift({id,svc:$("#vSvc").value,an:$("#vAn").value,dt:$("#vDt").value,tx:$("#vTx").value,st:"Requested"});save();vets();e.target.reset();toast("Request sent")};
function vets(){$("#vetTbl").innerHTML=DB.vets.length?"<tr><th>Farmer</th><th>Service</th><th>Date</th><th>Status</th></tr>"+DB.vets.map(v=>`<tr><td>${v.id}</td><td>${v.svc} (${v.an})</td><td>${v.dt}</td><td><span class="tag pend">${v.st}</span></td></tr>`).join(""):"<tr><td>No requests yet.</td></tr>"}

/* ---------- admin ---------- */
$("#aF").onsubmit=e=>{e.preventDefault();if($("#au").value=="admin"&&$("#ap").value=="admin"){DB.admin=true;save();admin()}else toast("Wrong username or password")};
function admin(){$("#aAuth").classList.toggle("hidden",DB.admin);$("#aDash").classList.toggle("hidden",!DB.admin);if(!DB.admin)return;
  const E=DB.entries,sum=(a,k)=>a.reduce((x,e)=>x+e[k],0),vm={};E.forEach(e=>{const v=DB.farmers.find(f=>f.id==e.fid)?.village||"?";vm[v]=(vm[v]||0)+e.qty});
  const buf=sum(E.filter(e=>e.type=="Buffalo"),"qty"),cow=sum(E.filter(e=>e.type=="Cow"),"qty"),pend=sum(E.filter(e=>!e.paid),"amt");
  const days={};E.forEach(e=>days[e.date]=(days[e.date]||0)+e.qty);const dk=Object.keys(days).sort().slice(-14);
  $("#aDash").innerHTML=`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><h2>Admin dashboard</h2><span><button class="ok sm" onclick="payAll()">Mark all as paid</button> <button class="alt sm" onclick="if(confirm('Reset all demo data?')){DB=seed();save();admin();toast('Demo data reset')}">Reset demo data</button> <button class="alt sm" onclick="DB.admin=false;save();admin()">Log out</button></span></div>
  <div class="stats"><div class="stat"><b>${sum(E,"qty").toFixed(0)} L</b>Total milk</div><div class="stat"><b>${DB.farmers.length}</b>Farmers</div><div class="stat"><b>${inr(pend)}</b>Pending payments</div><div class="stat"><b>${(E.reduce((a,e)=>a+e.fat,0)/E.length).toFixed(1)} / ${(E.reduce((a,e)=>a+e.snf,0)/E.length).toFixed(1)}</b>Avg FAT / SNF</div></div>
  <div class="two"><div class="panel"><h3>Milk per day (L)</h3><div id="aDay"></div></div><div class="panel"><h3>Village-wise collection (L)</h3><div id="aVil"></div><h3 style="margin-top:14px">Cow vs buffalo (L)</h3><div id="aTyp"></div></div></div>
  <div class="panel"><h3>Farmers</h3><div class="tablewrap"><table><tr><th>ID</th><th>Name</th><th>Village</th><th>Litres</th><th>Earned</th><th>Pending</th></tr>${DB.farmers.map(f=>{const x=E.filter(e=>e.fid==f.id);return`<tr><td>${f.id}</td><td>${esc(f.name)}</td><td>${esc(f.village)}</td><td>${sum(x,"qty").toFixed(0)}</td><td>${inr(sum(x,"amt"))}</td><td>${inr(sum(x.filter(e=>!e.paid),"amt"))}</td></tr>`}).join("")}</table></div></div>`;
  bars($("#aDay"),dk.map(d=>({l:d.slice(8),v:Math.round(days[d])})));hbars($("#aVil"),Object.entries(vm).sort((a,b)=>b[1]-a[1]).map(([l,v])=>({l,v:Math.round(v)})));hbars($("#aTyp"),[{l:"Buffalo",v:Math.round(buf)},{l:"Cow",v:Math.round(cow)}])}
function payAll(){DB.entries.forEach(e=>e.paid=true);save();admin();toast("All payments marked as paid")}

cart();route();