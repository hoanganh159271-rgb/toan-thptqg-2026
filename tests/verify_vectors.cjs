// node tests/verify_vectors.cjs
'use strict';
const {strict:assert}=require('node:assert');
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const store=new Map();
const ctx={window:{devicePixelRatio:2},document:{documentElement:{dataset:{}}},
  localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};
for(const f of ['assets/common','vecto/bank','vecto/models','vecto/draw'])
  vm.runInNewContext(read(f+'.js'),ctx,{filename:f});
const {VectorBank:{questions,photos},VectorModels:{labs,dist,norm},TOAN_COMMON:C,drawVectorLab}=ctx.window;
const key=q=>q.choices?q.answer:Array.from(q.fields,([,v])=>v);
const byId=id=>questions.find(q=>q.id===id);
const {sqrt,hypot,acos,sin,atan2,asin,PI,min,max}=Math, deg=180/PI;
const round=(v,k=1)=>Number(v.toFixed(k));
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+' ≠ '+y);
assert.equal(questions.length,35);
assert.equal(new Set(questions.map(q=>q.id)).size,35);
assert.equal(photos.length,13);
assert.equal(questions.filter(q=>q.photo!=null).length,32);
for(let i=0;i<photos.length;i++)assert.ok(questions.some(q=>q.photo===i));
// Nghiệm của bài khoảng cách, tính trực tiếp bằng phép chiếu.
function closest(p,u,start=0,end=Infinity) {
  const raw=-p.reduce((sum,x,i)=>sum+x*u[i],0)/hypot(...u)**2;
  const t=min(end,max(start,raw));
  return [t,hypot(...p.map((x,i)=>x+t*u[i]))];
}
const [tr,dr]=closest([-12,-3,5],[24,12,0],0,1);
const [t1,d1]=closest([-10,-5],[12,16]);
const [t2,d2]=closest([-123,-86,12],[12,9,0]);
const [t3,d3]=closest([60,-40,1],[-12,9,0]);
const [t4,d4]=closest([-30,-15,2],[6,8,0],0,2);
const [ti,di]=closest([20,-15],[-1,1]);
const [,dii]=closest([60,-36],[-12,9]);
const d25=closest([0,20,0],[3/sqrt(2),-5/sqrt(2),-sqrt(2)],0,20*sqrt(2)/3)[1];
const dv=min(closest([12,-8],[-3,4],0,1)[1],closest([9,-4],[-1,0],0,4)[1]);
const chase=(600+sqrt(600**2+4*300*2500))/600;
const numeric={
  radar:[round(2*sqrt(100-dr**2))],
  vd52:[round(acos((400*300+300*400-20*10)/(hypot(400,300,20)*hypot(300,400,10)))*deg)],
  vd53:[round(atan2(25*3.6,750)*deg)],vd54:[Math.round(600*3.6/270/sin(3/deg))],
  vd61:[t1*60,d1],vd62:[round(2*sqrt(85**2-d2*d2)/15),d2],
  vd63:[round(d3),round(t3)],vd64:[round(d4)],
  c2:[Math.round(3*hypot(300,200,400))],c4:[50+36*3/60*1000/hypot(8,4,1)],
  c5:[round((900/920)**2,2)],c7:[2*(200+100+10)-(100+50+5)],
  c8:[1000+600+28+0.75*(12+8+4)],c9:[(10-6)*5/(7-6)],c11:[6+45-40],
  c16:[round(hypot(11+4,7+2,-4))],c24:[round(closest([30,-40],[-20,20])[1])],c25:[round(d25)],
  i:[round(di,2),10+Math.floor(ti),Math.round(ti%1*60)],
  iii:[min(12,6+sqrt(2500-24**2-18**2)/10)-max(4,6-sqrt(2500-24**2-18**2)/10)],
  iv:[round(dv,2)],v:[round(asin(100/500)*deg),Math.round(sqrt(500**2-100**2))],
  vi:[10+sqrt(25-closest([60,-40],[-12,9])[1]**2)],vii:[round(chase,2),round(atan2(40,30+10*chase)*deg)],
  chop:[round(sqrt(3)/12*sqrt((1/3-1/8)*6),2)],day:[round(80/4/sin(45/deg))],
  khung:[Math.round(sqrt(2)*hypot(40,50,60))],khung2:[Math.round(sqrt(2)*hypot(50,60,70))],
  goc:[Math.round(acos(-1/3)*deg)]
};
const choice={
  c1:String(hypot(2,-6,3)*3.6).replace('.',',')+' km/h',c3:'(−360; −480; 0)',
  c6:'(12; 16; 0)',c10:Math.round((2-.2)/.6)+' giờ',c15:Math.round(hypot(500,15*3.6))+' km/h',
  ii:'Không, bằng '+round(dii).toString().replace('.',',')+' km'
};
for(const [id,v] of Object.entries(numeric)) {
  const keys=key(byId(id));assert.equal(keys.length,v.length,id);
  v.forEach((x,i)=>{close(keys[i],x);assert.ok(C.compareShortAnswer(String(keys[i]).replace('.',','),keys[i]),id);});
}
for (const [id,x] of Object.entries(choice)){
  const q=byId(id);
  assert.equal(q.choices[q.answer],x,id);
  assert.equal(new Set(q.choices).size,4);
}
assert.equal(Object.keys(choice).length+Object.keys(numeric).length,questions.length);
const validate=(...args)=>args.forEach(x=>{if(typeof x==='number')assert.ok(Number.isFinite(x));});
const pen=new Proxy({measureText:str=>({width:str.length*7}),createRadialGradient:()=>({addColorStop(){}})},
  {get:(target,k)=>target[k]||validate});
let frames=0;
for(const q of questions){
  assert.ok([q.given,q.ask,q.condition,q.hint,...q.work,q.check,q.trap].every(str=>str.trim()),q.id);
  const lab=labs[q.id];
  assert.ok(lab && lab.controls.length && lab.note,q.id);
  for(const c of lab.controls)assert.ok(c.min<=c.start && c.start<=c.max && c.step>0);
  for(const [w,h,mode] of [[290,238,'light'],[480,315,'dark'],[980,500,'light']]){
    ctx.document.documentElement.dataset.theme=mode;
    const graph={clientWidth:w,clientHeight:h,getContext:()=>pen};
    const vals=lab.controls.map(c=>c.start);
    const probes=[vals,...(lab.stops||[]).map(([_,x])=>[x,...vals.slice(1)])];
    lab.controls.forEach((c,i)=>{for (const x of [c.min,c.max])probes.push(vals.map((v,j)=>i===j?x:v));});
    for(const values of probes){
      const scene=lab.state(...values);
      assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(scene.metrics)),q.id);
      for(const solid of lab.crossSection?[false,true]:[true]){
        drawVectorLab(graph,lab,scene,values,{angle:lab.angle||[-0.56,0.41],solid});frames++;
      }
    }
  }
}
// Đối chiếu thông số ban đầu của hình với đề bài.
for(const [key,v] of Object.entries({c2:3,c3:600,c5:920,day:45,vd52:-10,vd53:25,c15:15}))
  assert.equal(labs[key].controls[0].start,v);
const {vertices:[A,B,D,S,M,N]}=labs.chop.state(...labs.chop.worksheet);
close(dist(S,M),3*dist(M,B));
close(dist(N,D),2*dist(N,S));
close(N.reduce((sum,x,i)=>sum+(x-A[i])*(M[i]-D[i]),0),0);
const r=labs.radar.state(100*tr,10);
close(norm(r.P),dr);close(norm(r.xyz(r.lo)),10);close(norm(r.xyz(r.hi)),10);
close(labs.vd61.state(t1*60).d,d1);close(labs.vd62.state(t2).d,d2);close(labs.vd63.state(t3).d,d3);
close(labs.vd64.state(t4).d,d4);close(labs.vi.state(4.8,13).d,5);
close(labs.iv.state(5).d,dv);close(labs.ii.state(4.64).d,dii);
const ants=labs.c25.state(50*sqrt(2)/19);
close(dist(ants.a,ants.b),d25);
for(const [id,a] of [['khung',40],['khung2',50]]){
  const {vertices:[A,B,C1,D]}=labs[id].state(0,1);
  close(dist(A,B),a);close(dist(A,C1),a+10);close(dist(A,D),a+20);
  close(dist(C1,D),a);close(dist(B,D),a+10);close(dist(B,C1),a+20);
}
const store1=C.loadStore();
store1.calculus={unit:4};store1.vectors={last:'iii',records:{iii:{ok:true,tries:1}}};
C.saveStore(store1);C.toggleTopicProgress(4,true);
assert.equal(C.loadStore().vectors.records.iii.ok,true);
assert.equal(C.loadStore().calculus.unit,4);
ctx.FileReader=class{readAsText(s){this.onload({target:{result:s}});}};
C.importJSON('{"version":1}',err=>assert.ifError(err));
assert.equal(C.loadStore().vectors.last,'iii');
assert.equal(C.loadStore().calculus.unit,4);
const sw=read('sw.js');
for(const f of ['index.html','lab.css','bank.js','models.js','draw.js','app.js']) {
  assert.ok(sw.includes("'./vecto/"+f+"'"),f);
  assert.ok(read('vecto/'+f).length>100);
}
console.log('OK · 13 nhóm ảnh · 35 đáp số · '+frames+' lần vẽ · đọc bản sao lưu cũ và lưu tiến độ');
