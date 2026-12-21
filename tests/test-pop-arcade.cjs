const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'../docs/pop-arcade');
const engine=require(path.join(root,'engine.js'));
const catalog=JSON.parse(fs.readFileSync(path.join(root,'game-catalog.json')));
for(const row of catalog.games){
 const bytes=fs.readFileSync(path.join(root,row.path));
 assert.equal(bytes.length,row.size);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.sha256);
 const data=engine.validate(JSON.parse(bytes),row);
 for(const level of data.levels){
  if(row.type==='relay'){
   const st=engine.relay(level);
   const initial={x:st.x,y:st.y,remain:st.remain,crystals:[...st.crystals]};
   assert.equal(engine.move(st,'invalid'),false);
   const dirs=['up','down','left','right'],q=[{state:st,steps:[]}],seen=new Set();let solved=null;
   for(let i=0;i<q.length;i++){const {state,steps}=q[i];const key=[state.x,state.y,[...state.crystals].sort().join(',')].join(':');if(seen.has(key))continue;seen.add(key);
    if(state.won){solved=steps;break;}
    for(const dir of dirs){const n={...state,crystals:new Set(state.crystals)};if(engine.move(n,dir))q.push({state:n,steps:[...steps,dir]});}
   }
   assert.ok(solved,'Relay level must be solvable');
   const play=engine.relay(level);for(const dir of solved)assert.ok(engine.move(play,dir));assert.equal(play.remain,0);assert.equal(play.won,true);
   assert.ok(initial.remain>0);
  }else{
   const s=engine.match(level);const pairs=new Map();level.tiles.forEach((t,i)=>{if(!pairs.has(t))pairs.set(t,[]);pairs.get(t).push(i);});
   assert.equal(engine.flip(s,-1),false);for(const [a,b] of pairs.values()){assert.ok(engine.flip(s,a));assert.equal(engine.flip(s,a),false);assert.ok(engine.flip(s,b));}
   assert.equal(s.won,true);assert.equal(s.turns,pairs.size);
  }
 }
 assert.throws(()=>engine.validate({...data,id:'wrong'},row));
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const id of ['all','downloaded','library-back','restart','next'])assert.match(html,new RegExp('<button[^>]+id="'+id+'"[^>]*type="button"|<button[^>]+type="button"[^>]*id="'+id+'"'));
console.log('Pop Arcade game bundles, SHA-256 verification, all four playable levels, and actual buttons passed.');
