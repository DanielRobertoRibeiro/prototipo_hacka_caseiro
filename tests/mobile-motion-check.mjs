import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=process.argv[2]||process.cwd();
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const experience=fs.readFileSync(path.join(root,'experience.js'),'utf8');
const control=app.slice(app.indexOf('const motionQuery='),app.indexOf("document.querySelectorAll('[data-view]')"));
const vehicle=app.split('\n').find(line=>line.startsWith('function updateVehicles()'));
function element(){const classes=new Set();return {hidden:true,innerHTML:'',attributes:{},classList:{toggle(name,on){on?classes.add(name):classes.delete(name)},add(name){classes.add(name)},remove(name){classes.delete(name)},contains(name){return classes.has(name)}},setAttribute(name,value){this.attributes[name]=value},removeAttribute(name){delete this.attributes[name]}}}
function setup(reduce,saved=null,blocked=false){
 const nodes=new Map(),listeners=new Map(),storage=new Map(saved?[['nexo-motion',saved]]:[]);
 const get=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)};
 const query={matches:reduce,addEventListener(name,fn){this.onchange=fn}};
 const body=element();
 const context=vm.createContext({paused:false,$:get,matchMedia:()=>query,icon:name=>name+':',toast(){},CustomEvent:class{constructor(type){this.type=type}},document:{body,dispatchEvent(event){listeners.get(event.type)?.()},addEventListener(type,fn){listeners.set(type,fn)}},localStorage:{getItem(key){if(blocked)throw Error('storage unavailable');return storage.get(key)||null},setItem(key,value){if(blocked)throw Error('storage unavailable');storage.set(key,value)}},activeIncidents:()=>[{id:'test',status:'repairing',progress:32.5}]});
 get('route-test').getTotalLength=()=>100;
 get('route-test').getPointAtLength=distance=>({x:distance,y:0});
 vm.runInContext(vehicle+'\n'+control,context);
 return {context,get,query,body,storage,reduced:()=>vm.runInContext('motionReduced()',context)};
}
const system=setup(true);
assert.equal(system.reduced(),true);
assert.match(system.get('motion-toggle').innerHTML,/Ativar animações/);
system.get('motion-toggle').onclick();
assert.equal(system.reduced(),false);
assert.equal(system.body.classList.contains('motion-full'),true);
assert.equal(system.get('vehicle-test').attributes.transform,'translate(50 0)');
assert.equal(system.storage.get('nexo-motion'),'full');
assert.equal(system.get('home-motion-toggle').innerHTML,system.get('motion-toggle').innerHTML);
system.query.onchange();
assert.equal(system.reduced(),false);
system.get('motion-toggle').onclick();
assert.equal(system.reduced(),true);
assert.equal(system.storage.get('nexo-motion'),'paused');
assert.match(system.get('home-motion-toggle').innerHTML,/Retomar animações/);
assert.equal(setup(true,'full').reduced(),false);
assert.equal(setup(false,'paused').reduced(),true);
const automatic=setup(false);automatic.query.matches=true;automatic.query.onchange();
assert.equal(automatic.reduced(),true);
automatic.query.matches=false;automatic.query.onchange();
assert.equal(automatic.reduced(),false);
const unavailable=setup(true,null,true);unavailable.get('motion-toggle').onclick();
assert.equal(unavailable.reduced(),false);
console.log('PASS: preferência do dispositivo, ativação explícita, classes visuais, trajeto, pausa, persistência e armazenamento indisponível');

const frames=new Map(),preview=element(),map=element(),events=new Map();let nextFrame=0,reduced=false;
const doc={hidden:false,body:{dataset:{page:'home'}},addEventListener(type,fn){events.set(type,fn)}};
const actor={offset:0,length:100,speed:10,car:false,path:{getPointAtLength:x=>({x,y:0})},el:map,preview};
const traffic=vm.createContext({document:doc,window:{addEventListener(type,fn){events.set(type,fn)}},actors:[actor],motionReduced:()=>reduced,requestAnimationFrame(fn){const id=++nextFrame;frames.set(id,fn);return id},cancelAnimationFrame(id){frames.delete(id)},route(){},entering:false,finishEntry(){}});
vm.runInContext(experience.slice(experience.indexOf('let cityElapsed=')),traffic);
function tick(now){const [id,fn]=frames.entries().next().value;frames.delete(id);fn(now)}
tick(1000);tick(1100);
assert.equal(preview.attributes.transform,'translate(1 0)');
assert.equal(map.attributes.transform,'translate(0 0)');
doc.hidden=true;events.get('visibilitychange')();assert.equal(frames.size,0);
doc.hidden=false;events.get('visibilitychange')();assert.equal(frames.size,1);
tick(100000);tick(100100);assert.equal(preview.attributes.transform,'translate(2 0)');
doc.body.dataset.page='operations';tick(100200);assert.ok(Math.abs(Number(map.attributes.transform.match(/translate\(([^ ]+)/)[1])-3)<1e-9);
reduced=true;events.get('nexo:motionchange')();assert.equal(frames.size,0);
reduced=false;events.get('nexo:motionchange')();events.get('pageshow')();assert.equal(frames.size,1);
console.log('PASS: tráfego no mapa visível, parada em segundo plano, retomada sem salto e restauração pelo histórico');

function cloudCheck(reduced){
 const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)},queue=[],timers=[];
 const body=element();body.dataset={page:'home'};
 const context=vm.createContext({$:get,document:{body,querySelector:get},innerWidth:390,overview(){},focusIncident(){},window:{scrollTo(){}},motionReduced:()=>reduced,location:{hash:'#operacao'},requestAnimationFrame:fn=>queue.push(fn),clearTimeout(){},setTimeout(fn){timers.push(fn);return 1}});
 vm.runInContext(experience.slice(0,experience.indexOf("window.addEventListener('hashchange'")),context);
 vm.runInContext('route()',context);
 assert.equal(body.dataset.page,'operations');
 assert.equal(get('cloud-transition').hidden,reduced);
 if(!reduced){assert.equal(timers.length,0);queue.shift()();queue.shift()();assert.equal(get('cloud-transition').classList.contains('opening'),true);timers.shift()();assert.equal(get('cloud-transition').hidden,true);assert.equal(body.classList.contains('is-transitioning'),false)}
}
cloudCheck(false);cloudCheck(true);
console.log('PASS: nuvens no link direto, duração iniciada após abertura e dispensa com movimento reduzido');

for(const bounds of [{x:110,y:180,width:560,height:180},{x:390,y:110,width:610,height:430}]){
 const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,{...element(),style:{}});return nodes.get(id)};
 const stage=get('map-stage');stage.clientWidth=358;stage.clientHeight=450;
 let scroll=null;stage.scrollIntoView=options=>{scroll=options};
 get('route-test').getBBox=()=>bounds;
 const context=vm.createContext({$:get,zoom:1,panX:0,panY:0,motionReduced:()=>false});
 vm.runInContext(app.split('\n').filter(line=>line.startsWith('function camera()')||line.startsWith('function focusRoute(')).join('\n'),context);
 vm.runInContext("focusRoute({id:'test'})",context);
 const ratio=Math.min(stage.clientWidth/1200,stage.clientHeight/820);
 const x=stage.clientWidth/2+((bounds.x-600)*context.zoom+context.panX)*ratio;
 const y=stage.clientHeight/2+((bounds.y-410)*context.zoom+context.panY)*ratio;
 assert.ok(x>=0&&x+bounds.width*context.zoom*ratio<=stage.clientWidth);
 assert.ok(y>=55&&y+bounds.height*context.zoom*ratio<=stage.clientHeight-55);
 assert.equal(scroll.block,'center');
}
console.log('PASS: percurso completo das equipes de água e energia dentro do enquadramento móvel');
