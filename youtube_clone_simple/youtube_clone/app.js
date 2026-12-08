const $ = (id) => document.getElementById(id);
const STORAGE = { videos:"ytclone_videos", liked:"ytclone_liked", saved:"ytclone_saved", history:"ytclone_history", subs:"ytclone_subs", user:"ytclone_user" };
const demoVideos = [
 {id:"jfKfPfyJRdk",title:"lofi hip hop radio 📚 - beats to relax / study to",channel:"Lofi Girl",views:"Live",age:"Live",category:"Music",duration:"LIVE",desc:"Relaxing beats for studying and working."},
 {id:"aircAruvnKk",title:"Learn JavaScript in 1 Hour",channel:"Programming with Mosh",views:"2.1M views",age:"1 year ago",category:"Education",duration:"1:02:15",desc:"A beginner-friendly JavaScript lesson."},
 {id:"dQw4w9WgXcQ",title:"A classic music video",channel:"Music Channel",views:"1.2B views",age:"14 years ago",category:"Music",duration:"3:33",desc:"A sample YouTube video."},
 {id:"ysz5S6PUM-U",title:"Big Buck Bunny - Animated Short Film",channel:"Blender",views:"8.4M views",age:"8 years ago",category:"Movies",duration:"9:56",desc:"An animated short film sample."},
 {id:"tgbNymZ7vqY",title:"Keyboard Cat - The Original",channel:"Keyboard Cat",views:"70M views",age:"15 years ago",category:"Gaming",duration:"0:54",desc:"A fun short video sample."},
 {id:"ScMzIvxBSi4",title:"Relaxing nature and ocean scenes",channel:"Nature Relax",views:"540K views",age:"2 years ago",category:"News",duration:"10:00",desc:"A relaxing video sample."}
];
let videos = load(STORAGE.videos, demoVideos);
let liked = load(STORAGE.liked, []);
let saved = load(STORAGE.saved, []);
let history = load(STORAGE.history, []);
let subs = load(STORAGE.subs, []);
let currentVideo = null, activeCategory = "All", activePage = "home";
let user = load(STORAGE.user, null);

function load(key, fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}}
function store(key,value){localStorage.setItem(key,JSON.stringify(value))}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function videoUrl(id){return `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`}
function thumb(id){return `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`}
function extractId(raw){
 try{
  const u=new URL(raw);
  if(u.hostname.includes("youtu.be")) return u.pathname.split("/").filter(Boolean)[0]||null;
  if(u.hostname.includes("youtube.com")||u.hostname.includes("youtube-nocookie.com")){
   if(u.searchParams.get("v")) return u.searchParams.get("v");
   const parts=u.pathname.split("/").filter(Boolean);
   if(["shorts","embed","live"].includes(parts[0])) return parts[1]||null;
  }
 }catch{}
 return null;
}
function card(v,short=false){
 const el=document.createElement("article");el.className=short?"short-card":"video-card";
 if(short){el.innerHTML=`<div class="short-thumb"><img loading="lazy" src="${thumb(v.id)}" alt=""></div><h3>${escapeHtml(v.title)}</h3><div class="video-sub">${escapeHtml(v.channel)}</div>`}
 else{el.innerHTML=`<div class="thumb-wrap"><img loading="lazy" src="${thumb(v.id)}" alt=""><span class="duration">${escapeHtml(v.duration||"YouTube")}</span></div><div class="video-meta"><div class="channel-avatar">${escapeHtml((v.channel||"V").charAt(0).toUpperCase())}</div><div><p class="video-title">${escapeHtml(v.title)}</p><div class="video-sub">${escapeHtml(v.channel)}<br>${escapeHtml(v.views||"Added video")} · ${escapeHtml(v.age||"")}</div></div></div>`}
 el.addEventListener("click",()=>openVideo(v));return el;
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderGrid(id,list,short=false){const node=$(id);node.innerHTML="";if(!list.length){node.className="empty-state";node.textContent="Nothing here yet. Browse videos and add some to your collection.";return}node.className=short?"shorts-grid":"video-grid";list.forEach(v=>node.appendChild(card(v,short)))}
function renderHome(){let list=videos.filter(v=>activeCategory==="All"||v.category===activeCategory);const q=$("searchInput").value.trim().toLowerCase();if(q)list=list.filter(v=>(v.title+" "+v.channel+" "+v.category).toLowerCase().includes(q));renderGrid("videoGrid",list)}
function renderAll(){renderHome();renderGrid("shortsGrid",videos.slice(0,8),true);renderGrid("savedGrid",videos.filter(v=>saved.includes(v.id)));renderGrid("historyGrid",history.map(id=>videos.find(v=>v.id===id)).filter(Boolean));renderGrid("historyOnlyGrid",history.map(id=>videos.find(v=>v.id===id)).filter(Boolean));renderGrid("likedGrid",videos.filter(v=>liked.includes(v.id)));renderSubscriptions()}
function renderSubscriptions(){const node=$("subscriptionsList");node.innerHTML="";const names=subs;if(!names.length){node.className="empty-state";node.textContent="You haven't subscribed to any channels yet.";return}node.className="";names.forEach(name=>{const row=document.createElement("div");row.className="empty-state";row.style.marginBottom="10px";row.textContent="●  "+name;node.appendChild(row)})}
function openVideo(v){currentVideo=v;history=[v.id,...history.filter(x=>x!==v.id)].slice(0,30);store(STORAGE.history,history);$("playerFrame").innerHTML=`<iframe src="${videoUrl(v.id)}" title="${escapeHtml(v.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;$("playerTitle").textContent=v.title;$("playerChannel").textContent=v.channel;$("playerDescription").textContent=v.desc||"Added from a YouTube URL.";updatePlayerButtons();$("videoModal").classList.remove("hidden");renderAll()}
function updatePlayerButtons(){if(!currentVideo)return;$("likeBtn").classList.toggle("active",liked.includes(currentVideo.id));$("likeBtn").textContent=liked.includes(currentVideo.id)?"♥ Liked":"♡ Like";$("saveBtn").classList.toggle("active",saved.includes(currentVideo.id));$("saveBtn").textContent=saved.includes(currentVideo.id)?"✓ Saved":"▣ Save";$("subscribeBtn").classList.toggle("active",subs.includes(currentVideo.channel));$("subscribeBtn").textContent=subs.includes(currentVideo.channel)?"✓ Subscribed":"＋ Subscribe"}
function showPage(page){activePage=page;["home","shorts","subscriptions","library","history","liked"].forEach(p=>$(p+"Page").classList.toggle("hidden",p!==page));document.querySelectorAll(".nav-item").forEach(a=>a.classList.toggle("active",a.dataset.page===page));$("chips").classList.toggle("hidden",page!=="home");$("sidebar").classList.remove("open");renderAll()}
function openModal(id){$(id).classList.remove("hidden")}
function closeModal(id){$(id).classList.add("hidden");if(id==="videoModal")$("playerFrame").innerHTML=""}
function addVideo(){const raw=$("videoUrlInput").value.trim(),id=extractId(raw);if(!id){$("addMessage").textContent="Please enter a valid YouTube video or Shorts URL.";return}if(videos.some(v=>v.id===id)){toast("This video is already in your home page.");closeModal("addModal");return}const v={id,title:$("videoTitleInput").value.trim()||"YouTube video",channel:$("videoChannelInput").value.trim()||"Added channel",views:"Added just now",age:"",category:"All",duration:"YouTube",desc:"Video added using a YouTube URL."};videos.unshift(v);store(STORAGE.videos,videos);$("videoUrlInput").value="";$("videoTitleInput").value="";$("videoChannelInput").value="";$("addMessage").textContent="";closeModal("addModal");showPage("home");toast("Video added. Tap its thumbnail to play.");}
function renderUser(){const label=user?.name||"Sign in";$("profileBtn").textContent=label.length>13?label.slice(0,11)+"…":label}
function handleGoogleCredential(response){
 try{const payload=JSON.parse(atob(response.credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));user={name:payload.name||payload.email,email:payload.email,picture:payload.picture||""};store(STORAGE.user,user);renderUser();closeModal("loginModal");toast("Signed in as "+user.email)}catch{toast("Google sign-in response could not be read.")}
}
function initGoogle(){const clientId="YOUR_GOOGLE_OAUTH_CLIENT_ID";const slot=$("googleButton");if(!window.google?.accounts?.id)return; if(clientId.startsWith("YOUR_")){slot.innerHTML='<p class="muted tiny">Google sign-in is ready to configure. Add your OAuth Client ID in app.js.</p>';return}google.accounts.id.initialize({client_id:clientId,callback:handleGoogleCredential});google.accounts.id.renderButton(slot,{theme:"outline",size:"large",shape:"pill",text:"continue_with",width:260})}
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-item").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showPage(a.dataset.page)}));
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x===b));renderHome()}));
$("searchInput").addEventListener("input",renderHome);$("searchBtn").addEventListener("click",renderHome);
$("addVideoBtn").addEventListener("click",()=>openModal("addModal"));$("pasteUrlBtn").addEventListener("click",()=>openModal("addModal"));$("saveVideoUrlBtn").addEventListener("click",addVideo);
$("profileBtn").addEventListener("click",()=>{openModal("loginModal");setTimeout(initGoogle,250)});
$("guestBtn").addEventListener("click",()=>{user={name:"Guest"};store(STORAGE.user,user);renderUser();closeModal("loginModal");toast("Continuing as guest")});
$("signOutBtn").addEventListener("click",()=>{user=null;store(STORAGE.user,null);renderUser();closeModal("loginModal");toast("Signed out")});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
["videoModal","addModal","loginModal"].forEach(id=>$(id).addEventListener("click",e=>{if(e.target.id===id)closeModal(id)}));
$("likeBtn").addEventListener("click",()=>{if(!currentVideo)return;liked=liked.includes(currentVideo.id)?liked.filter(x=>x!==currentVideo.id):[...liked,currentVideo.id];store(STORAGE.liked,liked);updatePlayerButtons();renderAll()});
$("saveBtn").addEventListener("click",()=>{if(!currentVideo)return;saved=saved.includes(currentVideo.id)?saved.filter(x=>x!==currentVideo.id):[...saved,currentVideo.id];store(STORAGE.saved,saved);updatePlayerButtons();renderAll();toast(saved.includes(currentVideo.id)?"Saved to Library":"Removed from Library")});
$("subscribeBtn").addEventListener("click",()=>{if(!currentVideo)return;subs=subs.includes(currentVideo.channel)?subs.filter(x=>x!==currentVideo.channel):[...subs,currentVideo.channel];store(STORAGE.subs,subs);updatePlayerButtons();renderAll()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal:not(.hidden)").forEach(m=>closeModal(m.id))});
renderUser();renderAll();initGoogle();