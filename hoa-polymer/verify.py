"""Kiểm tra cấu tạo, số liệu và quy tắc chấm của web Polymer."""
import json
import math
import re
import subprocess
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
node = r"""
const fs=require('fs'), vm=require('vm');
const root=process.argv[1];
const fake={innerHTML:'',textContent:'',style:{},dataset:{},lastChild:{textContent:''},
 classList:{add(){},remove(){},toggle(){}},addEventListener(){},querySelector(){return null},querySelectorAll(){return []}};
const sandbox={window:{},Map,Set,URLSearchParams,Number,Date,Math,JSON,Array,Object,
 location:{hash:'',protocol:'file:'},navigator:{onLine:true},setTimeout,clearTimeout,setInterval,clearInterval,
 document:{getElementById(){return fake},querySelector(){return fake},querySelectorAll(){return []},
 addEventListener(){},documentElement:{dataset:{}}},
 localStorage:{getItem(){return null},setItem(){}},confirm(){return true}};
sandbox.window=sandbox;
sandbox.addEventListener=()=>{};
vm.createContext(sandbox);
for(const file of ['data/content.js','data/guides.js','data/essentials.js','data/studio.js','data/question_guides.js','assets/visuals.js','assets/knowledge.js','assets/studio.js']){
 let source=fs.readFileSync(root+'/'+file,'utf8');
 if(file==='assets/studio.js')source=source.replace('window.POLYMER_STUDIO = {','window.POLYMER_STUDIO = { diagnostic, reactionFeedback, exampleContent,');
 vm.runInContext(source,sandbox);
}
let app=fs.readFileSync(root+'/assets/app.js','utf8');
const end='  render();\n})();';
if(!app.endsWith(end+'\n'))throw new Error('Update verifier hook after changing app entry.');
app=app.slice(0,-(end.length+1))+
 'window.testAPI={correct,answerComplete,quizPoints,startTest,finishQuiz,configs,legacyConfigs,quizConfig,normalize,learn,embedUrl,exam,render,home,atlas,practice,questionHtml,updateAnswer,toggleQuestionView,questionViews,solutionHtml,receiveRelease,isNewerRelease,state:()=>store};})();';
vm.runInContext(app,sandbox);
const api=sandbox.testAPI, data=sandbox.POLYMER_DATA, qGuides=sandbox.POLYMER_QGUIDES;
for(const p of data.polymers){
 if(!sandbox.POLYMER_VISUALS.render(p.id).includes('<svg'))throw Error('Missing polymer SVG '+p.id);
 if(!sandbox.POLYMER_VISUALS.renderCompactModel(p.id).includes('<svg'))throw Error('Missing compact polymer SVG '+p.id);
}
for(const q of data.questions){
 if(!sandbox.POLYMER_VISUALS.render(q.visual))throw Error('Missing figure '+q.id);
 const g=qGuides[q.id];
 if(!g||!g.coreRule||!g.trap||!g.model)throw Error('Missing question guide '+q.id);
 if(q.type==='mc'&&(!Array.isArray(g.choiceNotes)||g.choiceNotes.length!==q.choices.length||g.choiceNotes.some(x=>!x)))throw Error('Missing choiceNotes '+q.id);
 if(g.model.type==='classify'){
  const want=q.type==='num'?Number(q.answer):Number(q.choices[q.answer]);
  if(g.model.matched.length!==want||g.model.count!==want)throw Error('Classify count mismatch '+q.id);
 }
 if(!sandbox.POLYMER_VISUALS.renderQuestionModel(q,g))throw Error('Missing rendered question model '+q.id);
 if(q.type==='write')continue;
 const answer=q.type==='tf'?Object.fromEntries(q.items.map((s,i)=>[i,s.answer])):q.answer;
 if(!api.answerComplete(q,answer)||!api.correct(q,answer))throw Error('Correct answer rejected '+q.id);
 if(q.type==='num'&&!api.correct(q,String(answer).replace('.',',')))throw Error('Decimal comma '+q.id);
 if(api.correct(q,''))throw Error('Empty answer accepted '+q.id);
}
// Chọn MC chấm ngay, chỉ báo Đúng/Sai; hai nội dung mở độc lập theo yêu cầu.
const originalAttempts=api.state().attempts;
for(const q of data.questions.filter(q=>q.type==='mc')){
 api.updateAnswer(q,q.answer,false);
 let html=api.questionHtml(q);
 if(!api.state().attempts[q.id].checked||!api.state().attempts[q.id].lastCorrect||!html.includes('id="feedback-'+q.id+'">Đúng.</div>'))throw Error('MC immediate correct feedback '+q.id);
 if(html.includes('class="solution"')||html.includes('class="question-model"')||html.includes('<svg'))throw Error('MC auto-open '+q.id);
 api.updateAnswer(q,(q.answer+1)%q.choices.length,false);
 html=api.questionHtml(q);
 if(api.state().attempts[q.id].lastCorrect!==false||!html.includes('id="feedback-'+q.id+'">Sai.</div>'))throw Error('MC immediate wrong feedback '+q.id);
 if(/<button class="choice[^"]* correct/.test(html))throw Error('Correct alternative disclosed before request '+q.id);
 api.state().attempts[q.id].show=true; // Dữ liệu cũ từng tự mở phải vẫn thu gọn khi tải lại.
 if(api.questionHtml(q).includes('class="solution"'))throw Error('Legacy show flag auto-opened '+q.id);
 api.toggleQuestionView(q,false,'solution');
 html=api.questionHtml(q);
 if(!html.includes('class="solution"')||html.includes('class="question-model"'))throw Error('Solution/model not independent '+q.id);
 if(!html.includes(sandbox.POLYMER_VISUALS.escape(qGuides[q.id].choiceNotes[0])))throw Error('Lost A-D explanation '+q.id);
 api.toggleQuestionView(q,false,'model');
 if(!api.questionHtml(q).includes('class="question-model"'))throw Error('Model inaccessible '+q.id);
 api.toggleQuestionView(q,false,'solution');
 if(api.questionHtml(q).includes('class="solution"')||!api.questionHtml(q).includes('class="question-model"'))throw Error('Closing solution hid model '+q.id);
 api.updateAnswer(q,q.answer,false);
 if(api.questionHtml(q).includes('class="question-model"'))throw Error('Changing answer must collapse details '+q.id);
}
api.state().attempts=originalAttempts;api.questionViews.clear();
const pvc=data.questions.find(q=>q.id==='DC-DS1');
for(const kind of Object.keys(api.legacyConfigs)){
 const c=api.legacyConfigs[kind];
 const all=Object.fromEntries(pvc.items.map((s,i)=>[i,s.answer]));
 if(api.quizPoints(pvc,all,kind)!==c.weights.tf)throw Error('TF full points '+kind);
 delete all[0];
 if(api.quizPoints(pvc,all,kind)!==c.weights.tf*.75)throw Error('TF partial points '+kind);
 if(api.quizConfig(kind).minutes!==c.minutes)throw Error('Legacy duration changed');
}
const c=api.configs.regular45;
if(c.minutes!==45||c.mc!==14||c.num!==6||c.tf!==0)throw Error('Wrong requested format');
for(let trial=0;trial<100;trial++){
  api.startTest('regular45');
  const s=api.state().quiz,chosen=s.ids.map(id=>data.questions.find(q=>q.id===id));
  if(s.ids.length!==20||s.end-s.start!==45*60000)throw Error('Duration/count');
  if(chosen.slice(0,14).some(q=>q.type!=='mc')||chosen.slice(14).some(q=>q.type!=='num'))throw Error('Wrong section order');
  const concepts=chosen.map(q=>q.concept||q.id);
  if(new Set(concepts).size!==concepts.length)throw Error('Duplicate concept');
  let full=0;
  for(const type of ['mc','tf','num']){
   if(chosen.filter(q=>q.type===type).length!==c[type])throw Error('Question count '+type);
  }
  for(const [topic,count] of Object.entries(c.mcTopics)){
   if(chosen.filter(q=>q.type==='mc'&&q.topic===topic).length!==count)throw Error('Topic coverage');
  }
  for(const group of c.numGroups){
   if(chosen.filter(q=>q.type==='num'&&q.examGroup===group).length!==1)throw Error('Missing numeric form');
  }
  for(const q of chosen){
   const answer=q.type==='tf'?Object.fromEntries(q.items.map((s,i)=>[i,s.answer])):q.answer;
   s.answers[q.id]=answer;
   full+=api.quizPoints(q,answer,'regular45');
   if(api.quizPoints(q,'','regular45')!==0)throw Error('Blank scored');
   const wrong=q.type==='mc'?(answer+1)%q.choices.length:String(Number(answer)+1);
   if(api.quizPoints(q,wrong,'regular45')!==0)throw Error('Wrong answer scored');
  }
  if(Math.abs(full-10)>1e-9)throw Error('Exam maximum');
  const restored=api.normalize(JSON.parse(JSON.stringify(api.state())));
  if(restored.quiz?.end!==s.end||restored.quiz?.ids.length!==20)throw Error('Resume changed exam');
  const wrongTime=JSON.parse(JSON.stringify(api.state()));
  wrongTime.quiz.end=wrongTime.quiz.start+15*60000;
  if(api.normalize(wrongTime).quiz)throw Error('Invalid new duration accepted');
  if(/class="solution"|data-action="solution"|class="lesson-back"/.test(api.exam()))throw Error('Answer leaked during exam');
}
const last=api.state().quiz;
delete last.answers[last.ids[19]];
api.finishQuiz();
if(last.score!==9.5)throw Error('19/20 should score 9.5');
api.finishQuiz();
if(api.state().history.filter(h=>h.id===last.id).length!==1)throw Error('Duplicate submission');
if(api.exam().includes('class="solution"')||api.exam().includes('class="question-model"'))throw Error('Exam details opened automatically after submission');
if(!api.exam().includes('data-action="solution"')||!api.exam().includes('data-action="model"'))throw Error('Missing exam detail controls');
const submittedQuestion=data.questions.find(q=>q.id===last.ids[0]);
api.toggleQuestionView(submittedQuestion,true,'solution');
if(!api.exam().includes('class="solution"'))throw Error('Exam solution not accessible on demand');
api.toggleQuestionView(submittedQuestion,true,'solution');
api.toggleQuestionView(submittedQuestion,true,'model');
if(!api.exam().includes('class="question-model"')||api.exam().includes('class="solution"'))throw Error('Exam model must open independently');
api.questionViews.clear();
const old=JSON.parse(JSON.stringify(api.state()));
old.quiz={id:'legacy',kind:'class',title:'Kiểm tra 15 phút',start:1000,end:901000,ids:data.questions.filter(q=>q.type==='mc').slice(0,8).map(q=>q.id).concat([pvc.id],data.questions.filter(q=>q.type==='num').slice(0,2).map(q=>q.id)),answers:{},submitted:false};
if(api.normalize(old).quiz?.end!==901000||api.quizConfig('class').weights.num!==2)throw Error('Legacy exam migration');
api.startTest('regular45');
const expired=api.state().quiz;
for(const id of expired.ids)expired.answers[id]=data.questions.find(q=>q.id===id).answer;
expired.start=Date.now()-45*60000-1000;
expired.end=expired.start+45*60000;
sandbox.location.hash='#exam';
api.render();
if(!expired.submitted||expired.score!==10)throw Error('Expired 45-minute exam not auto-submitted');
api.render();
if(api.state().history.filter(h=>h.id===expired.id).length!==1)throw Error('Expired exam submitted twice');
for(const l of data.lessons){
 for(const p of l.parts)if(!sandbox.POLYMER_VISUALS.render(p.visual))throw Error('Lesson illustration');
 const html=api.learn(l.id);
 const clipCount=l.parts.reduce((n,p)=>n+p.clips.length,0);
 if(html.includes('<iframe'))throw Error('Video loaded before learner clicks '+l.id);
 if((html.match(/data-action="clip"/g)||[]).length!==clipCount)throw Error('Missing clip controls '+l.id);
 if((html.match(/class="checkpoint"/g)||[]).length!==4)throw Error('Missing lesson checkpoints '+l.id);
 for(const p of l.parts)for(const c of p.clips){
  const url=new URL(api.embedUrl(c.video,c.start,c.end));
  if(url.hostname!=='www.youtube-nocookie.com'||!url.pathname.endsWith('/'+c.video))throw Error('Wrong video');
  if(Number(url.searchParams.get('start'))!==c.start||Number(url.searchParams.get('end'))!==c.end)throw Error('Wrong absolute timestamps');
  if(!html.includes('watch?v='+c.video+'&t='+c.start+'s'))throw Error('Missing YouTube fallback');
 }
}
if(new URL(api.embedUrl(data.videos[0].id)).searchParams.has('end'))throw Error('Full video cut short');
const knowledge=sandbox.POLYMER_KNOWLEDGE, essentials=sandbox.POLYMER_ESSENTIALS;
const knowledgeHtml=knowledge.render(new URLSearchParams());
if((knowledgeHtml.match(/data-material="/g)||[]).length!==27)throw Error('Missing material properties');
if(!api.home().includes('href="#essentials"'))throw Error('Missing home entry');
if((api.atlas(new URLSearchParams()).match(/class="atlas-properties"/g)||[]).length!==19)throw Error('Atlas missing properties');
for(const l of data.lessons)if(!api.learn(l.id).includes('href="#essentials"'))throw Error('Missing lesson entry');
const pe=knowledge.selectMaterials(new URLSearchParams({search:'PE'}));
if(pe.length!==1||pe[0].id!=='PE')throw Error('Exact polymer search');
if(!knowledge.selectMaterials(new URLSearchParams({search:'nylon66'})).some(p=>p.id==='N66'))throw Error('Nylon aliases');
if(!knowledge.selectMaterials(new URLSearchParams({search:'ben dau'})).some(p=>p.id==='BN'))throw Error('Accent-free property search');
if(knowledge.selectMaterials(new URLSearchParams({material:'missing'})).length)throw Error('Unknown material');
for(const m of essentials.materials){
 if(!knowledge.selectMaterials(new URLSearchParams({material:m.id})).some(p=>p.id===m.id))throw Error('Material permalink');
 for(const id of m.questions)if(!data.questions.some(q=>q.id===id))throw Error('Missing application exercise '+id);
}
for(const method of essentials.methods){
 if(!sandbox.POLYMER_VISUALS.render(method.visual))throw Error('Method figure missing');
 for(const id of method.questions)if(!data.questions.some(q=>q.id===id))throw Error('Method exercise missing');
}
const targeted=api.practice(new URLSearchParams({ids:'DC-1,TX-N3,missing'}));
if((targeted.match(/data-question="/g)||[]).length!==2||!targeted.includes('q-DC-1')||!targeted.includes('q-TX-N3'))throw Error('Targeted practice');
const keptFilters=targeted.includes('name="ids" value="DC-1,TX-N3,missing"');
if(!keptFilters)throw Error('Targeted filter lost');
const lab=sandbox.POLYMER_STUDIO, studio=sandbox.POLYMER_STUDIO_DATA;
const blank=lab.normalize();
if(Object.keys(blank.diagnostic).length||Object.keys(blank.examples).length)throw Error('New studio state');
if(Object.keys(api.normalize({version:1}).studio.examples).length)throw Error('Old progress migration');
const bad=lab.normalize({diagnostic:{start:99,make:'1',missing:0},examples:{'read-pvc':{answer:'0',revealed:999,checked:true},missing:{answer:'1'}}});
if(Object.keys(bad.diagnostic).length||bad.examples['read-pvc'].revealed!==3||bad.examples.missing)throw Error('Import studio validation');
const expectedExamples={
 'read-pvc':0,'fiber-sort':2,'s-name':1,'n-pvc':35000/62.5,'n-cell':Math.round(590000/162),
 'mass-n6':131-18,'mass-n66':116+146-36,'mass-pet':62+166-36,
 'yield-direct':2*.8,'yield-reverse':60/.75,'hydrolysis':16.2/162*180,
 'bromine':5.4/54*160,'pmma-salt':10/100*108,'chlorine':35.5/62.5*100,
 'multi':230/46/2*54*.5*.6,'gas-pvc':495800*.8/24.79/2*62.5*.5/1000,
 'composite':500*(1-.4),'application':0
};
for(const q of studio.examples){
 if(Math.abs(q.answer-expectedExamples[q.id])>1e-8)throw Error('Wrong new example '+q.id);
 if(!lab.checkExample(q,String(q.answer).replace('.',',')))throw Error('Example comma/correct '+q.id);
 for(const bad of ['', ' ', 'abc', 'Infinity', '<script>', String(q.answer+1)])if(lab.checkExample(q,bad))throw Error('Bad example accepted '+q.id);
 if(!sandbox.POLYMER_VISUALS.render(q.visual))throw Error('Missing studio example illustration '+q.id);
 const html=lab.render(new URLSearchParams({station:'examples',example:q.id}),blank);
 if(html.includes('class="lab-solution"><h4 tabindex="-1">Lời giải mở từng bước</h4><ol class="lab-steps"><li>'))throw Error('Coach revealed before click');
 if(!html.includes(q.title)||!html.includes('data-example-feedback'))throw Error('Example not reachable '+q.id);
}
const results=[
 ['degree',{polymer:'PVC',M:'35000'},560],['degree',{polymer:'CELL',M:'590000'},590000/162],
 ['yield',{direction:'forward',mass:'40',H:'80'},32],['yield',{direction:'reverse',mass:'60',H:'75'},80],
 ['multistep',{mass:'230',H1:'50',H2:'60'},40.5],['bromine',{polymer:'BUNA',mass:'5,4'},16],
 ['bromine',{polymer:'ISOPRENE',mass:'6,8'},16],['hydrolysis',{mass:'16,2',H:'100'},18],
 ['gas',{volume:'495,8',purity:'80',H:'50'},250],['composite',{mass:'500',percent:'40'},300],
 ['composite',{mass:'500',percent:'0'},500],['composite',{mass:'500',percent:'100'},0]
];
for(const [mode,raw,want] of results){
 const c=lab.compute(mode,raw);
 if(!c.ok||Math.abs(c.result-want)>1e-7||c.steps.length!==3||!c.unit||!c.note)throw Error('Calculator '+mode+' '+JSON.stringify(c));
 for(const [key,, , select] of lab.calcFields[mode].fields){
  if(select)continue;
  for(const bad of ['', '-1', 'NaN', '1e3', '1,2,3', 'Infinity'])if(lab.compute(mode,{...raw,[key]:bad}).ok)throw Error('Invalid calculator input '+mode+' '+key);
  if(['H','H1','H2','purity','percent'].includes(key)&&lab.compute(mode,{...raw,[key]:'101'}).ok)throw Error('Percent overflow');
 }
}
if(lab.compute('degree',{polymer:'PVC',M:'1'}).ok||lab.compute('degree',{polymer:'BS',M:'35000'}).ok||lab.compute('yield',{direction:'bad',mass:'40',H:'80'}).ok)throw Error('Invalid calculator model');
for(const id of ['path','builder','reactions','calculator','examples']){
 const html=lab.render(new URLSearchParams({station:id}),blank);
 if(!html.includes('data-studio-root')||!html.includes('aria-current="page"'))throw Error('Studio route '+id);
}
const partial=lab.normalize({diagnostic:{react:0}});
const recommendations=lab.plan(partial,{'CD-1':{lastCorrect:false}},[]);
if(!recommendations.find(r=>r.lesson==='properties').diagWrong||!recommendations.some(r=>r.wrong===1))throw Error('Targeted study plan');
for(const q of studio.examples){
 const oldExample={diagnostic:{},examples:{[q.id]:{answer:String(q.answer),checked:true,revealed:3}}};
 const compact=lab.exampleContent(q,oldExample);
 if(!compact.includes('>Đúng.</p>')||compact.includes('class="lab-solution"')||compact.includes('class="lab-example-model"'))throw Error('Saved example auto-opened '+q.id);
 const solution=lab.exampleContent(q,oldExample,{steps:3,model:false});
 if(!solution.includes('class="lab-solution"')||solution.includes('class="lab-example-model"'))throw Error('Coach details must be independent');
 const model=lab.exampleContent(q,oldExample,{steps:0,model:true});
 if(!model.includes('class="lab-example-model"')||model.includes('class="lab-solution"'))throw Error('Coach model must be independent');
}
const diag=studio.diagnostic[0], diagState=lab.normalize({diagnostic:{[diag.id]:diag.answer}});
if(lab.diagnostic(diagState,0).includes(diag.why)||!lab.diagnostic(diagState,0,true).includes(diag.why))throw Error('Diagnostic explanation should require click');
for(const r of studio.reactions){
 const compact=lab.reactionFeedback(r.id,r.kind);
 if(!compact.includes('>Đúng.</p>')||compact.includes('class="lab-before-after"')||compact.includes(r.why))throw Error('Reaction auto-opens details');
 const wrong=lab.reactionFeedback(r.id,r.kind==='cut'?'keep':'cut');
 if(!wrong.includes('>Sai.</p>'))throw Error('Reaction wrong feedback');
 const model=lab.reactionFeedback(r.id,r.kind,{model:true});
 if(!model.includes('class="lab-before-after"')||model.includes(r.why))throw Error('Reaction model independent');
 const explanation=lab.reactionFeedback(r.id,r.kind,{detail:true});
 if(!explanation.includes(r.why)||explanation.includes('class="lab-before-after"'))throw Error('Reaction explanation independent');
}
const restoredStudio=api.normalize({version:1,studio:{diagnostic:{start:0},examples:{'n-pvc':{answer:'560',revealed:3,checked:true}}}}).studio;
if(restoredStudio.diagnostic.start!==0||!lab.checkExample(studio.examples.find(q=>q.id==='n-pvc'),restoredStudio.examples['n-pvc'].answer))throw Error('Studio restore');
if(!api.home().includes('href="#studio"'))throw Error('Studio not on homepage');
for(const l of data.lessons)if(!api.learn(l.id).includes('class="lesson-activity"'))throw Error('Missing contextual activity');
// Bản mới không được tải lại khi còn đề chưa nộp, và phải lưu điểm trước khi cập nhật.
let reloads=0; sandbox.location.reload=()=>reloads++; sandbox.POLYMER_RELEASE='20261129-7';
api.startTest('regular45');
const protectedQuiz=api.state().quiz, deadline=protectedQuiz.end;
api.receiveRelease({type:'POLYMER_RELEASE',release:'20261129-6'});
api.receiveRelease({type:'POLYMER_RELEASE',release:'20261129-7'});
if(reloads)throw Error('Reloaded equal/older release');
api.receiveRelease({type:'POLYMER_RELEASE',release:'20261129-8'});
if(reloads||protectedQuiz.end!==deadline||protectedQuiz.submitted)throw Error('Update interrupted active exam');
protectedQuiz.answers[protectedQuiz.ids[0]]=data.questions.find(q=>q.id===protectedQuiz.ids[0]).answer;
api.finishQuiz();
if(reloads!==1||!protectedQuiz.submitted||protectedQuiz.score!==.5||!api.state().history.some(h=>h.id===protectedQuiz.id))throw Error('Deferred update did not preserve submission');
api.receiveRelease({type:'POLYMER_RELEASE',release:'20261129-8'});
if(reloads!==1)throw Error('Repeated update reload');
if(!api.isNewerRelease('20261129-10','20261129-9')||api.isNewerRelease('garbage','20261129-7'))throw Error('Release ordering');
data.guides=sandbox.POLYMER_GUIDES;
data.essentials=essentials;
data.studio=studio;
console.log(JSON.stringify(data));
"""
result = subprocess.run(["node", "-e", node, str(ROOT)], check=True, capture_output=True, text=True)
data = json.loads(result.stdout)
questions = {q["id"]: q for q in data["questions"]}
assert len(questions) == 84
assert Counter(q["source"] for q in questions.values()) == {"doc": 48, "extra": 36}
assert Counter(q["type"] for q in questions.values()) == {"mc": 43, "tf": 10, "num": 29, "write": 2}
assert len(data["lessons"]) == 8
studio = data["studio"]
assert len(studio["diagnostic"]) == 8
assert len(studio["reactions"]) == 8
assert len(studio["examples"]) == 18
assert len(studio["vinyl"]) == 7
assert len(studio["condensation"]) == 3
for q in studio["diagnostic"]:
    assert 0 <= q["answer"] < len(q["choices"]) and q["why"]
for q in studio["examples"]:
    assert len(q["steps"]) == 3 and q["hint"] and q["trap"]
for q in studio["diagnostic"] + studio["examples"] + studio["reactions"]:
    assert q["ref"][0] in data["guides"] and 0 <= q["ref"][1] < 4
assert {r["id"]: r["kind"] for r in studio["reactions"]} == {
    "pmma": "keep", "pet": "cut", "cell": "cut", "br": "keep", "sulfur": "link", "ps": "cut", "n6": "cut", "pvac": "keep"}
for c in studio["condensation"]:
    assert sum(c["masses"]) - c["water"] * 18 == c["mass"]
knowledge = data["essentials"]
assert len(knowledge["properties"]) == 6
assert len(knowledge["reactions"]) == 6
assert len(knowledge["materials"]) == 27
assert len(knowledge["methods"]) == 10
assert len({m["id"] for m in knowledge["materials"]}) == 27
materials = {m["id"]: m for m in knowledge["materials"]}
for p in data["polymers"]:
    assert p["id"] in materials
for material in knowledge["materials"]:
    assert all(material[key] for key in ["physical", "chemical", "cue", "trap", "questions"])
    assert material["ref"][0] in data["guides"] and 0 <= material["ref"][1] < 4
for method in knowledge["methods"]:
    assert len(method["steps"]) >= 3 and len(method["example"]["steps"]) >= 3
reaction_kinds = {r["id"]: r["kind"] for r in knowledge["reactions"]}
assert reaction_kinds == {"hydrolysis": "Cắt mạch", "backbone": "Cắt mạch", "side-ester": "Giữ nguyên mạch", "addition": "Giữ nguyên mạch", "crosslink": "Tăng mạch", "depolymerize": "Cắt mạch"}
durations = {
    v["id"]: sum(int(part) * 60 ** i for i, part in enumerate(reversed(v["duration"].split(":"))))
    for v in data["videos"]
}
clips = []
for lesson in data["lessons"]:
    guide = data["guides"][lesson["id"]]
    assert len(guide["goals"]) >= 3 and len(guide["terms"]) >= 3
    assert len(guide["parts"]) == len(lesson["parts"]) == 4
    for part in guide["parts"]:
        assert len(part["explain"]) >= 3 and len(part["worked"]["steps"]) >= 3
        assert part["worked"]["prompt"] and part["mistake"]
        check = part["checkpoint"]
        assert len(check["choices"]) >= 3 and 0 <= check["answer"] < len(check["choices"]) and check["why"]
    for part in lesson["parts"]:
        assert part["clips"] and part["visual"], (lesson["id"], part["title"])
        for clip in part["clips"]:
            assert clip["title"] and clip["video"] in durations
            assert isinstance(clip["start"], int) and isinstance(clip["end"], int)
            assert 0 <= clip["start"] < clip["end"] <= durations[clip["video"]], clip
            clips.append(clip)
assert len(clips) == 41
for q in questions.values():
    assert q["hint"] and len(q["steps"]) >= 3 and q["visual"]
    if q["source"] == "doc":
        assert (ROOT / "tai-lieu" / f"trang-{q['page']}.webp").exists()
    if q["type"] == "tf":
        assert len(q["items"]) == 4 and all(i["why"] for i in q["items"])
    ref = q["lessonRef"]
    assert ref["lesson"] in data["guides"] and 0 <= ref["part"] < 4
    if q["type"] == "num":
        assert q["examGroup"] in {"classification", "degree", "repeatMass", "yield", "composition", "multistep"}

atomic = {"C": 12, "H": 1, "O": 16, "N": 14, "Cl": 35.5, "F": 19}
for polymer in data["polymers"]:
    if polymer["formula"]:
        formula = re.findall(r"([A-Z][a-z]?)([0-9]*)", polymer["formula"])
        mass = sum(atomic[element] * int(count or 1) for element, count in formula)
        assert mass == polymer["mass"], (polymer["id"], mass)

# Kiểm tra riêng tỉ lệ mol và bảo toàn khối lượng của ví dụ tính chất mới.
assert math.isclose(16.2 / 162 * 180, 18)
assert math.isclose(5.4 / 54 * (2 * 80), 16)
assert 100 + 40 == 108 + 32  # PMMA + NaOH -> polymer muối + CH3OH.
assert 86 + 40 == 44 + 82  # PVAc + NaOH -> PVA + CH3COONa.
assert math.isclose(10 / 100 * 40, 4)
assert math.isclose(10 / 100 * 32, 3.2)
assert math.isclose(10 + 4, 10.8 + 3.2)

def number(id):
    return float(questions[id]["answer"])

expected = {
    "DC-S1": 4,
    "DC-S2": 400000 / (2 * 12 + 4 * 19),
    "DC-S3": 54 * (2 * 46) / (54 * .5 * .8),
    "CD-S1": 4,
    "CD-S2": 35000 / (2 * 12 + 3 + 35.5),
    "CD-S3": 495.8 * .8 * 1000 / 24.79 / 2 * 62.5 * .5 / 1000,
    "TC-S1": 2,
    "TC-S2": 5,
    "TC-S3": round(590000 / (6 * 12 + 10 + 5 * 16)),
    "KT-S1": 26000 / 104,
    "KT-S2": 120000 / 100,
    "KT-S3": 28 * .75,
    "KT-S4": 100 / .8,
    "KT-S5": round(35.5 / 62.5 * 100, 1),
    "KT-S6": 146 + 116 - 2 * 18,
    "KT-S7": 2 * .6 * 1000,
    "KT-S8": 2,
    "TX-N1": 28000 / (2 * 12 + 4),
    "TX-N2": 53000 / (3 * 12 + 3 + 14),
    "TX-N3": 6 * 12 + 11 + 14 + 16,
    "TX-N4": 62 + 166 - 2 * 18,
    "TX-N5": 40 * .8,
    "TX-N6": 60 / .75,
    "TX-N7": 230 * 54 / 92 * .5 * .6,
    "TX-N8": 74370 / 24.79 / 2 * 62.5 * .8 / 1000,
    "TX-N9": round(14 / 53 * 100, 1),
    "TX-N10": 3.2 * .375 * 1000,
    "TX-N11": 4,
    "TX-N12": 2,
}
for id, value in expected.items():
    assert math.isclose(number(id), value), (id, value)

# Kiểm tra đáp án gốc theo thứ tự lựa chọn trên các trang đã gửi.
for id, answer in {
    "SGK-1": 1, "SGK-2": 3, "SGK-3": 0, "SGK-5": 3,
    **{f"DC-{i}": a for i, a in enumerate([0, 1, 0, 2, 1, 0, 0, 0, 0], 1)},
    **{f"CD-{i}": a for i, a in enumerate([0, 2, 0, 1, 3, 3, 0, 2, 3], 1)},
    **{f"TC-{i}": a for i, a in enumerate([1, 0, 0, 3, 1, 1, 1, 1, 1], 1)},
}.items():
    assert questions[id]["answer"] == answer, id

sw = (ROOT / "sw.js").read_text()
for path in re.findall(r"""["'](\./[^"']*)["']""", sw):
    if path != "./":
        assert (ROOT / urlsplit(path).path).is_file(), path
assert len(list((ROOT / "tai-lieu").glob("*.webp"))) == 9
for file in ROOT.rglob("*.html"):
    source = file.read_text()
    assert not re.search(r'<script[^>]+src=["\']https?://', source)
    for path in re.findall(r'(?:src|href)="([^"#]+)"', source):
        if "://" not in path:
            assert (file.parent / urlsplit(path).path).exists(), path
print("PASS 48 câu tài liệu + 36 câu bổ sung, đủ lời giải, minh họa và liên kết đúng mục.")
print("PASS 19 cấu tạo/khối lượng mắt xích và 29 đáp án số được kiểm tra độc lập.")
print("PASS 8 bài, 32 mục đủ giải thích, ví dụ từng bước, lỗi hay nhầm và câu tự thử.")
print("PASS học tương tác: 7 monomer, 3 trùng ngưng, 8 phản ứng, 8 câu nền tảng, lộ trình và sao lưu.")
print("PASS 18 ví dụ độc lập, gợi mở từng bước; 7 dạng tính, hiệu suất xuôi/ngược, đơn vị, dấu phẩy và dữ kiện biên.")
print("PASS mục Kiến thức làm bài: 6 nhóm tính chất, 6 quy tắc phản ứng, 27 thẻ vật liệu và 10 dạng giải.")
print("PASS tra cứu đủ 19 polymer có tính chất; tìm không dấu, liên kết và bộ lọc bài áp dụng.")
print("PASS tỉ lệ thủy phân cellulose, cộng Br₂ và cân bằng khối lượng thủy phân PMMA/PVAc.")
print("PASS 41 đoạn video cho 32 mục, đúng ID/mốc đầu/mốc cuối, có liên kết dự phòng, chỉ tải khi bấm.")
print("PASS 100 lượt sinh đề: 45 phút, 14 MC + 6 số, đủ chủ đề và sáu dạng số; mỗi câu 0,5.")
print("PASS điểm 19/20 = 9,5; hết 45 phút tự nộp một lần; khôi phục bài, không lộ lời giải, giữ điểm cũ.")
print("PASS bộ nhớ đệm chứa đủ tệp cục bộ và không có script CDN.")

print("PASS cập nhật chờ nộp đề, giữ thời hạn/đáp án/điểm/lịch sử, không tải lại lặp.")
print("PASS 19 mô hình SVG 2D và 84 mô hình + giải thích chi tiết từng đáp án / bẫy câu hỏi.")

print("PASS MC chấm ngay Đúng/Sai; lời giải và mô hình mở riêng; đổi đáp án thu gọn; không tự mở sau nộp đề.")
