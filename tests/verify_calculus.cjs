// node tests/verify_calculus.cjs — chạy ngoại tuyến, không cần cài gói.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const env = {document:{documentElement:{dataset:{}}},window:{},localStorage:{getItem:k=>env[k],setItem:(k,v)=>{env[k]=v;}}};
for(const file of ['assets/common','nguyen-ham-tich-phan/lessons','nguyen-ham-tich-phan/questions','nguyen-ham-tich-phan/plots']){
  vm.runInNewContext(fs.readFileSync(path.join(root,file+'.js'),'utf8'),env);
}
const {TOAN_COMMON:C,CALC_BANK:bank,CALC_LESSONS:lessons,CalcPlots:plots}=env.window;
const byId = Object.fromEntries(bank.map(q=>[q.id,q]));
assert.equal(Object.keys(byId).length,80);
assert.equal(lessons.length,10);
assert.equal(plots.labs.length,lessons.length);
assert.equal(lessons.flatMap(l=>l.formulas).length,50);
const ids=(k,values)=>values.map(v=>bank.filter(q=>q[k]===v).length);
assert.deepEqual(ids('level',['B','H','V']),[23,32,25]);
assert.deepEqual(ids('kind',['L','T','R']),[22,37,21]);
assert.deepEqual(ids('type',['TN','DS','TLN']),[29,13,38]);
lessons.forEach((lesson,i)=>{
  const group=bank.filter(q=>q.unit===i+1);
  assert.equal(group.length,8);
  assert.equal(new Set(group.map(q=>q.level)).size,3);
  assert.equal(lesson.examples.length,2);
  for(const [given,ask,options,key,...steps] of lesson.examples) {
    assert.ok(given && ask && options[key] && steps.length===4);
  }
  const [, , min,max, ,initial,read,scene]=plots.labs[i];
  for(const v of [min,max,initial]) {
    assert.ok(!read(v).join('').match(/NaN|undefined|Infinity/));
    assert.ok(scene(v).box || scene(v).outer);
  }
});
for(const q of bank){
  const parts=[q.given,q.ask,q.domain,q.idea,q.work,q.check,...(q.choices||[])];
  assert.ok(parts.every(s=>s && s.split('$').length%2===1),'Thiếu nội dung hoặc dấu công thức ở '+q.id);
  assert.ok(plots.figures[q.figure] || q.sketch?.length>=3,'Thiếu minh họa '+q.id);
  if(q.choices){
    assert.ok(q.choices[q.answer]);
    assert.equal(new Set(q.choices).size,q.choices.length);
  }else{
    assert.ok(C.compareShortAnswer(q.answer.replace(',','.'),q.answer));
  }
}
// Tính lại các đáp số, độc lập với dữ liệu lời giải.
function area(f,a,b) {
  const n=4000, h=(b-a)/n;
  let s=f(a)+f(b);
  for(let k=1;k<n;k++) s+=(k%2?4:2)*f(a+h*k);
  return s*h/3;
}
const {sin,cos,PI,exp,log,abs,sqrt,round,ceil,E}=Math;
const tenth=n=>round(n*10)/10;
const numeric={
  15:3*2**2-4,17:2*(6/3)-(-8/2),
  25:area(x=>2*cos(x)+3*sin(x),0,PI),26:3+area(x=>4/x**2,1,2),
  28:area(x=>(x+1)**2/x,1,3)-log(3),
  34:7+area(x=>4*x-3,2,0),35:4+area(x=>6*cos(3*x),0,PI/6),
  36:12+area(t=>2*t+1,0,3),37:(16-4-2*(3-1))/area(x=>x,1,3),
  38:2+area(x=>(2*x-1)**3,0,2),44:area(x=>3*x**2-2,-1,2),
  45:area(x=>2*sin(x)-cos(x),0,PI/2),47:(sqrt(49)-1)/2,48:6/2,
  54:2*5-3*2-area(()=>1,1,4),55:area(plots.figures.broken[4],0,2)+area(plots.figures.broken[4],2,4)+area(plots.figures.broken[4],4,6),
  57:1.5*area(x=>x*x-4*x+10,0,4),63:area(x=>1-x,0,1)+area(x=>x-1,1,3),
  66:0.35*area(x=>3-0.75*x*x,-2,2),67:Math.cbrt(area(x=>3*x*x,0,2)/8),
  68:ceil(area(x=>1+x*(6-x)/9,0,6)/1.2),73:area(x=>x*x,0,3),
  76:tenth(PI*area(x=>x+1,0,3)),77:6*area(x=>x-x*x,0,1),78:area(h=>(1+h/2)**2,0,3),
  83:area(t=>2*t+1,0,4),84:4+area(t=>2*t,0,3),86:20*0.8+area(t=>20-5*t,0,4),
  87:tenth(area(t=>abs(t*t-6*t+8),0,6)),88:(6-2)/(2/2),
  93:40+area(t=>6+2*t-3,0,5),94:area(t=>20+t*t,0,3)/3,
  96:sqrt(4+60)-2,97:area(t=>3+0.1*t,0,30)*2/60,
  98:8+area(t=>Math.min(3*t,10-2*t)-1,0,5),
  106:area(log,1,E),107:area(x=>x*x*exp(x),0,1)-E,108:100*area(x=>sin(x)**3*cos(x),0,PI/2)
};
for(const q of bank.filter(q=>q.type==='TLN')){
  const expected=Number(q.answer.replace(',','.'));
  assert.ok(abs(numeric[q.id]-expected)<1e-7, 'Sai đáp số '+q.id);
}
assert.equal(C.validateShortAnswer('10000').valid,false);
assert.equal(C.compareShortAnswer('−2','-2'),true);
assert.equal(C.compareShortAnswer('','0'),false);
const store=C.loadStore();store.calculus={done:[true],records:{11:{ok:false}}};
C.saveStore(store); C.toggleTopicProgress(2,true); C.recordExamResult({totalScore:8});
assert.equal(C.loadStore().calculus.records[11].ok,false);
assert.equal(C.loadStore().topicDone[2],true);
assert.equal(C.loadStore().examHistory[0].totalScore,8);
console.log('OK · 10 bài · 20 ví dụ · 80 câu có minh họa · tính lại 38 đáp số · lưu tiến độ');
