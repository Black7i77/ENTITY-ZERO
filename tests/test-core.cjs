const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../app/src/main/assets/index.html'),'utf8');
const ctx=vm.createContext({Math});
vm.runInContext(html.split("'use strict';")[1].split('/* CORE END */')[0]+';globalThis.Core={Game,makeFacility,pathfind,moveBody,canMove,clearLine,dist};',ctx);
const {Game,makeFacility,pathfind,moveBody,canMove,clearLine,dist}=ctx.Core;
for(let s=1;s<40;s++){const w=makeFacility(s);assert(w.shrines.every(x=>pathfind(w.map,w.start,x).length>0));assert(pathfind(w.map,w.spawn,w.start).length>0);assert(w.cells.every(p=>canMove(w.map,p.x,p.y)));assert(!canMove(w.map,.1,.1));}
let g=new Game();assert.equal(g.near().type,'exit');g.interact();assert(g.events.includes('locked'));
const p=g.player;const start={x:p.x,y:p.y};for(let i=0;i<50;i++)g.step(.033,{y:1});assert(dist(p,start)>.6);assert(canMove(g.world.map,p.x,p.y));
const old=p.angle;g.step(.03,{turn:.5});assert(Math.abs(p.angle-old-.5)<.001);
p.energy=100;g.step(.05,{y:1,sprint:true});assert(p.energy<100);g.step(.05,{});assert(p.energy>98);assert(p.battery<100);
let b=g.world.batteries[0];Object.assign(p,{x:b.x,y:b.y,battery:20});g.interact();assert.equal(p.battery,63);assert(b.taken);
for(let s of g.world.shrines){Object.assign(p,{x:s.x,y:s.y});assert.equal(g.interact().id,s.id);assert(!g.solve(s,(s.glyph+1)%6));assert(g.wrong>0);assert(g.solve(s,s.glyph));assert(s.solved)}
assert.equal(g.seals,3);Object.assign(p,g.world.start);g.interact();assert.equal(g.state,'win');
g=new Game();g.time=11;g.grace=0;Object.assign(g.enemy,{x:g.player.x,y:g.player.y,awake:true});g.step(.05,{});assert(g.player.dread>=31);assert(g.events.includes('strike'));g.player.dread=100;g.enemy.awake=false;g.step(.05,{});assert.equal(g.state,'dead');
console.log('PASS: 39 connected mazes, collision, movement, flashlight, sprint, pickups, correct/incorrect sigils, exit lock, full victory, enemy strike and death.');
