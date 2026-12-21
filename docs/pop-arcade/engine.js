/* Original Pop Arcade game engine. Downloaded games are data, not executable code. */
(function(root,factory){const engine=factory();if(typeof module==="object"&&module.exports)module.exports=engine;else root.ArcadeEngine=engine;})(typeof window==="object"?window:this,function(){
"use strict";
const moves={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function validate(data,entry){
 if(!data||data.id!==entry.id||data.version!==entry.version||data.type!==entry.type||!Array.isArray(data.levels)||!data.levels.length||data.levels.length>20)throw Error("Invalid game bundle");
 for(const l of data.levels){
  if(data.type==="relay"){
   if(!Array.isArray(l.board)||l.board.length<3||l.board.length>10||!l.board.every(r=>typeof r==="string"&&r.length===l.board[0].length&&r.length>=3&&r.length<=10&&/^[.#SCG]+$/.test(r)))throw Error("Invalid maze");
   const b=l.board.join("");if((b.match(/S/g)||[]).length!==1||(b.match(/G/g)||[]).length!==1||!b.includes("C"))throw Error("Invalid maze pieces");
  }else if(data.type==="match"){
   if(!Array.isArray(l.tiles)||l.tiles.length<4||l.tiles.length>24||l.tiles.length%2||!l.tiles.every(t=>typeof t==="string"&&/^[A-Z0-9]{1,3}$/.test(t)))throw Error("Invalid tiles");
   const counts=new Map();for(const t of l.tiles)counts.set(t,(counts.get(t)||0)+1);
   if([...counts.values()].some(n=>n!==2))throw Error("Unpaired tiles");
  }else throw Error("Unknown game type");
 }return data;
}
function relay(level){
 const board=level.board.map(row=>row.split(""));let x,y;const crystals=new Set();let remain=0;
 for(let j=0;j<board.length;j++)for(let i=0;i<board[j].length;i++){if(board[j][i]==="S"){x=i;y=j;}if(board[j][i]==="C"){crystals.add(j*board[0].length+i);remain++;}}
 return {type:"relay",board,x,y,crystals,remain,steps:0,won:false};
}
function move(state,direction){
 if(state.won||!Object.hasOwn(moves,direction))return false;const [dx,dy]=moves[direction], x=state.x+dx,y=state.y+dy;
 if(!state.board[y]||!state.board[y][x]||state.board[y][x]==="#")return false;
 state.x=x;state.y=y;state.steps++;const key=y*state.board[0].length+x;
 if(state.crystals.delete(key))state.remain--;if(state.board[y][x]==="G"&&!state.remain)state.won=true;return true;
}
function match(level){return {type:"match",tiles:[...level.tiles],revealed:[],matched:new Set(),turns:0,won:false}}
function flip(s,index){
 if(s.won||!Number.isInteger(index)||index<0||index>=s.tiles.length||s.revealed.includes(index)||s.matched.has(index))return false;
 if(s.revealed.length===2)s.revealed=[];
 s.revealed.push(index);if(s.revealed.length===2){s.turns++;
  const [a,b]=s.revealed;if(s.tiles[a]===s.tiles[b]){s.matched.add(a);s.matched.add(b);s.revealed=[];s.won=s.matched.size===s.tiles.length;}
 }return true;
}
return {validate,relay,move,match,flip};
});
