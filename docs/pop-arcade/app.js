"use strict";
const $=id=>document.getElementById(id);
const engine=window.ArcadeEngine;
const prefix="pop-arcade:game:";
const manifestKey="pop-arcade:catalog";
let entries=[],filter="all",active=null,bundle=null,level=0,game=null,busy=new Set();
function status(text){$("status").textContent=text;}
function read(key){try{return JSON.parse(localStorage.getItem(key));}catch{return null;}}
function installed(entry){try{const data=read(prefix+entry.id);return data&&engine.validate(data,entry);}catch{return null;}}
function safeManifest(data){
 if(data?.version!==1||!Array.isArray(data.games)||data.games.length>100)throw Error("Invalid catalog");
 const ids=new Set();for(const row of data.games){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.id)||ids.has(row.id)||row.path!=="games/"+row.id+".json"||!["relay","match"].includes(row.type)||typeof row.name!=="string"||typeof row.description!=="string"||typeof row.symbol!=="string"||!/^\d+\.\d+\.\d+$/.test(row.version)||!Number.isInteger(row.size)||row.size<1||row.size>262144||!/^[a-f0-9]{64}$/.test(row.sha256))throw Error("Invalid game listing");
  ids.add(row.id);
 }return data.games;
}
function button(text,action,primary=false){const b=document.createElement("button");b.type="button";b.textContent=text;if(primary)b.className="primary";b.addEventListener("click",action);return b;}
function render(){
 $("all").setAttribute("aria-pressed",String(filter==="all"));$("downloaded").setAttribute("aria-pressed",String(filter==="downloaded"));
 const grid=$("games");grid.replaceChildren();const visible=entries.filter(e=>filter==="all"||installed(e));
 if(!visible.length){const p=document.createElement("p");p.textContent=filter==="downloaded"?"No games downloaded yet.":"The game catalog is not available.";grid.append(p);}
 for(const entry of visible){
  const ready=installed(entry);const card=document.createElement("article");card.className="game";const cover=document.createElement("div");cover.className="cover "+entry.type;cover.textContent=entry.symbol;cover.setAttribute("aria-hidden","true");
  const body=document.createElement("div");body.className="game-body";const meta=document.createElement("div");meta.className="meta";meta.textContent=ready?"Downloaded · ready to play":Math.max(1,Math.ceil(entry.size/1024))+" KB · Free";
  const name=document.createElement("h3");name.textContent=entry.name;const desc=document.createElement("p");desc.textContent=entry.description;const actions=document.createElement("div");actions.className="actions";
  if(ready){actions.append(button("Play",()=>start(entry),true),button("Remove download",()=>{try{localStorage.removeItem(prefix+entry.id);status(entry.name+" removed.");render();focusLibrary();}catch{status("Could not remove the download.");}}));}
  else{const b=button(busy.has(entry.id)?"Downloading…":"Download",()=>download(entry),true);b.disabled=busy.has(entry.id);actions.append(b);}
  body.append(meta,name,desc,actions);card.append(cover,body);grid.append(card);
 }
}
function focusLibrary(){($("games").querySelector("button:not(:disabled)")||$("all")).focus();}
async function download(entry){
 if(busy.has(entry.id))return;busy.add(entry.id);render();status("Downloading "+entry.name+"…");
 try{
  const response=await fetch(entry.path,{cache:"no-store"});if(!response.ok)throw Error("Network");
  const bytes=await response.arrayBuffer();if(bytes.byteLength!==entry.size)throw Error("Size mismatch");
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
  if(hash!==entry.sha256)throw Error("Verification failed");
  const data=engine.validate(JSON.parse(new TextDecoder().decode(bytes)),entry);localStorage.setItem(prefix+entry.id,JSON.stringify(data));
  status(entry.name+" downloaded. Select Play.");
 }catch{status("Could not download "+entry.name+". Check your connection and available storage, then try again.");}
 finally{busy.delete(entry.id);render();focusLibrary();}
}
function start(entry){const data=installed(entry);if(!data){status("Download this game first.");return;}active=entry;bundle=data;level=0;$("library").hidden=true;$("play").hidden=false;$("game-title").textContent=entry.name;loadLevel();}
function loadLevel(){
 game=bundle.type==="relay"?engine.relay(bundle.levels[level]):engine.match(bundle.levels[level]);
 $("instructions").textContent=bundle.type==="relay"?"Collect every star, then reach the green exit. Use arrows or the movement buttons.":"Choose two tiles to find matching signals. Select using the remote or click a tile.";
 $("move-controls").hidden=bundle.type!=="relay";drawGame();if(bundle.type==="relay")$("surface").focus();else $("surface").querySelector("button")?.focus();
}
function drawGame(focusIndex=null){
 const board=$("surface");board.replaceChildren();
 if(game.type==="relay"){
  board.style.setProperty("--cols",game.board[0].length);
  game.board.forEach((row,y)=>row.forEach((v,x)=>{const cell=document.createElement("div");cell.className="cell";
   if(v==="#")cell.classList.add("wall");else if(v==="G"){cell.classList.add("goal");cell.textContent="EXIT";}else if(game.crystals.has(y*row.length+x)){cell.classList.add("spark");cell.textContent="✦";}
   if(x===game.x&&y===game.y){cell.classList.add("player");cell.textContent="●";}board.append(cell);
  }));
  $("game-status").textContent=game.won?"Level complete! "+game.steps+" moves.":game.remain+" stars remaining · "+game.steps+" moves";
 }else{
  board.style.setProperty("--cols",4);
  game.tiles.forEach((tile,i)=>{const showing=game.revealed.includes(i)||game.matched.has(i);const b=button(showing?tile:"?",()=>{if(engine.flip(game,i))drawGame(i);});b.className="cell"+(game.matched.has(i)?" matched":showing?" revealed":"");b.setAttribute("aria-label",showing?"Signal "+tile:"Hidden tile "+(i+1));board.append(b);});
  $("game-status").textContent=game.won?"All pairs matched! "+game.turns+" turns.":game.matched.size/2+" of "+game.tiles.length/2+" pairs · "+game.turns+" turns";
  if(focusIndex!==null)board.children[focusIndex]?.focus();
 }
 $("next").hidden=!game.won;$("next").textContent=level+1<bundle.levels.length?"Next level":"Back to library";
}
function goLibrary(){active=null;bundle=null;game=null;$("play").hidden=true;$("library").hidden=false;render();focusLibrary();}
function move(direction){if(game?.type==="relay"&&engine.move(game,direction)){drawGame();}}
$("all").addEventListener("click",()=>{filter="all";render()});$("downloaded").addEventListener("click",()=>{filter="downloaded";render()});
$("library-back").addEventListener("click",goLibrary);$("restart").addEventListener("click",loadLevel);
$("next").addEventListener("click",()=>{if(level+1<bundle.levels.length){level++;loadLevel();}else goLibrary();});
for(const b of document.querySelectorAll("[data-move]"))b.addEventListener("click",()=>{move(b.dataset.move);$("surface").focus();});
function spatial(key){const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[key];if(!dir)return;const current=document.activeElement;const buttons=Array.from(document.querySelectorAll("button:not(:disabled),#surface")).filter(b=>b.getClientRects().length);if(!buttons.includes(current)){buttons[0]?.focus();return;}const r=current.getBoundingClientRect();let best=null,score=Infinity;for(const b of buttons){if(b===current)continue;const q=b.getBoundingClientRect(),dx=(q.left+q.right-r.left-r.right)/2,dy=(q.top+q.bottom-r.top-r.bottom)/2,forward=dx*dir[0]+dy*dir[1],side=Math.abs(dx*dir[1]-dy*dir[0]);if(forward>1&&forward+side*3<score){score=forward+side*3;best=b;}}best?.focus();}
document.addEventListener("keydown",event=>{
 if(active&&event.key.toLowerCase()==="l"){event.preventDefault();goLibrary();return;}
 if(!event.key.startsWith("Arrow"))return;
 event.preventDefault();if(game?.type==="relay"&&document.activeElement===$("surface")&&!game.won){move(event.key.slice(5).toLowerCase());}else spatial(event.key);
});
function connectivity(){$("connection").textContent=navigator.onLine?"Online":"Offline · downloaded games available";}
window.addEventListener("online",connectivity);window.addEventListener("offline",connectivity);
(async()=>{
 connectivity();try{const r=await fetch("game-catalog.json",{cache:"no-store"});if(!r.ok)throw Error("Network");const data=await r.json();entries=safeManifest(data);try{localStorage.setItem(manifestKey,JSON.stringify(data))}catch{}}catch{try{entries=safeManifest(read(manifestKey))}catch{entries=[];}status(entries.length?"Showing last available catalog.":"Connect to the internet to load the arcade catalog.");}
 render();focusLibrary();if("serviceWorker" in navigator)try{await navigator.serviceWorker.register("sw.js")}catch{status("Offline arcade loading is not available yet; downloaded games remain saved.");}
})();
