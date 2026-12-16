(function () {
  'use strict';
  const C = window.TOAN_COMMON, L = window.CALC_LESSONS, Q = window.CALC_BANK, P = window.CalcPlots;
  const $ = selector => document.querySelector(selector), icon = window.studyIcon;
  const el = $('#screen');
  const level = {B:'Nhận biết', H:'Thông hiểu', V:'Vận dụng'};
  const kind = {L:'Lý thuyết',T:'Tính toán',R:'Thực tế'};
  const type = {TN:'Trắc nghiệm', DS:'Đúng / Sai', TLN:'Trả lời ngắn'};
  const lessonNames = Object.fromEntries(L.map((l,i)=>[i+1,l.short]));
  const routes = ['bai-hoc','cong-thuc','mo-phong','luyen-tap','tien-do'];
  const nn = n=>String(n).padStart(2,'0');
  const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function math(s) {
    const markup=esc(s)
      .replace(/∫\[([^;]+);([^\]]+)\]/g,'<span class="integral"><span>∫</span><span class="limits"><span>$2</span><span>$1</span></span></span>')
      .replace(/([_^])\{([^}]+)\}/g,(_,k,exp)=>k==='^'?`<sup>${exp}</sup>`:`<sub>${exp}</sub>`)
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g,'<span class="frac"><span>$1</span><span>$2</span></span>');
    return `<span class="formula">${markup}</span>`;
  }
  const fmt = s=>String(s).split('$').map((part,i)=>i%2?math(part):esc(part)).join('');
  const percent=(n,total)=>total?Math.round(n*100/total):0;
  const meter=(n,total)=>`<div class="line-meter"><i style="width:${percent(n,total)}%"></i></div>`;
  const options=(names,selected)=>Object.entries(names).map(([k,label])=>
    `<option value="${k}" ${String(k)===String(selected)?'selected':''}>${esc(label)}</option>`).join('');
  const link=(url,label,cls='btn')=>`<a class="${cls}" href="#${url}">${label}</a>`;
  const button=(key,label,cls='btn',attrs='')=>`<button type="button" class="${cls}" data-do="${key}" ${attrs}>${label}</button>`;
  const arrow=icon('next'), primary='btn btn-primary';
  const state={};
  // Chỉ phục hồi các mã bài, lựa chọn và mức chữ hợp lệ từ bản sao lưu.
  function restore(){
    const data=C.loadStore().calculus || {};
    state.unit=L[data.unit-1] ? +data.unit : 1;
    state.size=[16,18,20,22].includes(data.size) ? data.size : 18;
    state.done=L.map((_,i)=>data.done?.[i]===true);
    state.records={};
    for (const q of Q) {
      const r=data.records?.[q.id];
      if(r && typeof r.ok==='boolean') {
        state.records[q.id]={ok:r.ok,tries:Number(r.tries)||1,misses:Number(r.misses)||0};
      }
    }
    state.filters={};
    const allowed={unit:lessonNames,level,kind,type};
    for(const k in allowed){
      const v=String(data.filters?.[k]||'');
      if(Object.hasOwn(allowed[k],v))state.filters[k]=v;
    }
    state.last=Q.some(q=>q.id===data.last)?data.last:null;
    document.documentElement.style.setProperty('--read',state.size+'px');
  }
  function save() {
    const store=C.loadStore();
    store.calculus=state;
    $('#warning').hidden=C.saveStore(store);
    head();
  }
  function totals(list=Q) {
    const done=list.filter(q=>state.records[q.id]);
    const ok=done.filter(q=>state.records[q.id].ok).length;
    return {tried:done.length,ok,missed:done.length-ok};
  }
  function head(){
    const n=state.done.filter(Boolean).length;
    $('#headStat').innerHTML=`${icon('stats')} ${n}/${L.length} bài đã học ${meter(n,L.length)}`;
    $('#larger').disabled=state.size>=22;
    $('#smaller').disabled=state.size<=16;
  }
  C.initTheme();
  restore(); head();
  function resize(delta) {
    state.size=Math.max(16,Math.min(22,state.size+delta));
    document.documentElement.style.setProperty('--read',state.size+'px'); save();
  }
  $('#larger').onclick=()=>resize(2);
  $('#smaller').onclick=()=>resize(-2);
  let route,unit,redraw=()=>{}, filterSearch='', formulaUnit=0;
  const values=P.labs.map(l=>l[5]);
  let angle=0.42;
  const revisions=new ResizeObserver(()=>redraw());
  window.addEventListener('toan:themechange',()=>redraw());
  function resetGraphics(){revisions.disconnect();redraw=()=>{};}
  function go(hash) {
    if(location.hash==='#'+hash) render();
    else location.hash=hash;
  }
  function top(){
    window.scrollTo({top:0,behavior:'instant'});
    el.focus({preventScroll:true});
  }
  function sidebar(isLab) {
    const path=isLab?'mo-phong':'bai-hoc';
    return `<aside class="syllabus">
      <div class="mobile-select"><label for="chapterPick">${isLab?'Mô phỏng':'Bài'} ${nn(unit)}</label>
        <select id="chapterPick">${options(lessonNames,unit)}</select></div>
      <div class="rail">
        ${L.map((l,i)=>`${L[i-1]?.group!==l.group?`<h3>${l.group}</h3>`:''}
        <a href="#${path}/${i+1}" ${i+1===unit?'aria-current="page"':''}>
        <span class="lesson-num ${state.done[i]?'learned':''}">${state.done[i]?icon('check'):nn(i+1)}</span>${l.short}</a>`).join('')}
      </div></aside>`;
  }
  function simulation(i,full=false){
    const [title,caption,min,max,step]=P.labs[i];
    return `<figure class="lab ${full?'expanded':''}">
      <figcaption class="spread"><span>${title}</span>
        ${full ? button('restorePlot',icon('reset'),'small-icon','aria-label="Đặt lại mô phỏng" title="Đặt lại"'):
        link('mo-phong/'+(i+1),icon('expand')+'<span class="visually-hidden">Mở rộng mô phỏng</span>','small-icon')}</figcaption>
      <canvas id="labPlot" role="img" aria-label="${title}" class="${i===6?'rotatable':''}"></canvas>
      <div class="plot-key" id="readouts"></div>
      <div class="control"><label for="slider">${caption}</label><input type="range" id="slider" min="${min}" max="${max}" step="${step}" value="${values[i]}"><output id="sliderNum" for="slider"></output></div>
      <div id="caption"></div>
      </figure>`;
  }
  function connectPlot(i) {
    const canvas=$('#labPlot'),slide=$('#slider');
    const lab=P.labs[i];
    $('#readouts').classList.toggle('keys',[0,1,5].includes(i));
    redraw=()=>P.show(canvas,lab[7](values[i]),angle);
    function draw() {
      const v=values[i]=+slide.value, [a,b,c]=lab[6](v);
      $('#sliderNum').value=C.formatNum(v,2);
      $('#readouts').innerHTML=`<span>${a}</span><span>${b}</span>`;
      $('#caption').textContent=c;
      redraw();
    }
    slide.oninput=draw;
    if(i===6) {
      let start=0,initial=angle;
      canvas.onpointerdown=e=>{start=e.clientX;initial=angle;canvas.setPointerCapture(e.pointerId);};
      canvas.onpointermove=e=>{
        if(!canvas.hasPointerCapture(e.pointerId))return;
        angle=Math.max(0.1,Math.min(1.35,initial+(e.clientX-start)*0.008));
        redraw();
      };
    }
    revisions.observe(canvas);draw();
  }
  function steps(fields,model=false) {
    const labels=model?['Đọc đề','Đặt ẩn và giới hạn','Lập mô hình','Giải toán','Đối chiếu thực tế']:
      ['Dữ kiện','Cần tìm','Điều kiện','Ý tưởng','Biến đổi','Kiểm tra'];
    const rows=model?[fields[0]+' '+fields[1],...fields.slice(2)]:fields;
    return `<ol class="steps">${rows.map((s,i)=>`<li><strong>${labels[i]}</strong><div>${fmt(s)}</div></li>`).join('')}</ol>`;
  }
  function example(ex,i){
    return `<section class="example">
      <div class="eyebrow">Ví dụ ${i+1}</div>
      <p>${fmt(ex[0])} <b>${fmt(ex[1])}</b></p>
      <div class="pair">${ex[2].map((c,j)=>button('predict',fmt(c),'btn',`data-pair="${i}" data-choice="${j}"`)).join('')}</div>
      <div role="status" class="prediction"></div></section>`;
  }
  function lesson(isLab) {
    const i=unit-1,l=L[i];
    const practice=button('drill',`${icon('pen')} Luyện ${Q.filter(q=>q.unit===unit).length} câu`,primary,`data-unit="${unit}"`);
    el.innerHTML=`<div class="study-grid">${sidebar(isLab)}
      <article class="page">
      <div class="lesson-head spread"><span class="eyebrow">${isLab?'Mô phỏng':'Bài'} ${nn(unit)} <b>·</b> ${l.group}</span>
      ${isLab?link('bai-hoc/'+unit,icon('book')+' Về bài học','text-link'):link('cong-thuc/'+unit,icon('sigma')+' Tra công thức','text-link')}</div>
      ${isLab?`${simulation(i,true)}
        <div class="feature-formula">${math(l.key)}</div><p class="reading">${fmt(l.explain)}</p>`:
      `<h2>${l.title}</h2>
      <div class="intro">
        <section class="reading"><p>${fmt(l.lead)}</p>
          <div class="feature-formula">${math(l.key)}</div>
          <p>${fmt(l.explain)}</p>
          <div class="actions">${practice}${button('mark',state.done[i]?icon('check')+' Đã học':'Đánh dấu đã học','btn',`aria-pressed="${state.done[i]}"`)}</div>
        </section>
        ${simulation(i)}
      </div>
      <section class="method reading"><h3>${icon('list')} Cách làm</h3>
        <ol>${l.how.map(step=>`<li>${fmt(step)}</li>`).join('')}</ol>
        <div class="trap">${icon('bulb')}<div><strong>Dễ nhầm</strong> ${fmt(l.trap)}</div></div>
      </section>
      <section class="reading try"><h3>${icon('pen')} Thử sức</h3>
        <p class="muted">Chọn dự đoán để đối chiếu từng bước.</p>${l.examples.map(example).join('')}</section>`}
      <footer class="spread">${practice}${unit<L.length?link(route+'/'+(unit+1),'Tiếp theo '+arrow):link('tien-do','Xem tiến độ '+arrow)}</footer>
      </article></div>`;
    $('#chapterPick').onchange=e=>go(route+'/'+e.target.value);
    connectPlot(i);
  }
  function predict(btn) {
    const p=+btn.dataset.pair, choice=+btn.dataset.choice;
    const [given,ask,choices,right,...rest]=L[unit-1].examples[p];
    const ok=choice===right;
    const block=btn.closest('.example');
    block.querySelectorAll('[data-choice]').forEach(b=>b.classList.remove('yes','no'));
    btn.classList.add(ok?'yes':'no');
    block.querySelector('.prediction').innerHTML=`<div class="actions"><b class="${ok?'good':'bad'}">${ok?'Đúng':'Sai'}</b>
      ${button('explain','Xem lời giải','btn btn-sm','aria-expanded="false"')}</div>
      <div hidden class="detail"><b>Đáp án đúng · ${fmt(choices[right])}</b>${steps([given,ask,...rest])}</div>`;
  }
  const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').trim();
  function formulaPage(id) {
    formulaUnit=L[id-1]?id:0; filterSearch='';
    el.innerHTML=`<section class="formulas page">
      <div class="spread"><h2>Tra nhanh công thức</h2><span class="muted" id="formulaCount" role="status"></span></div>
      <div class="searchbar"><label>${icon('search')}<input type="search" placeholder="Tìm sin, hàm hợp, thể tích…" aria-label="Tìm công thức"></label>
      <select id="unitSelect" aria-label="Nhóm công thức"><option value="0">Tất cả bài học</option>${options(lessonNames,formulaUnit)}</select></div>
      <div id="formulaRows"></div>
      <details class="refs"><summary>Tài liệu tham khảo</summary>
      <p>Phần kiến thức chính theo <i>Toán 12, Kết nối tri thức với cuộc sống</i>, tập 2, Chương IV, bài 11–13. Tham khảo cách phân dạng trong <i>Chuyên đề nguyên hàm, tích phân và ứng dụng Toán 12</i> của Phan Nhật Linh. Các câu hỏi và ví dụ được biên soạn riêng cho trang. Bài 10 là phần mở rộng.</p></details>
    </section>`;
    $('input[type=search]').oninput=e=>{filterSearch=plain(e.target.value);formulaRows();};
    $('#unitSelect').onchange=e=>go('cong-thuc'+(+e.target.value?'/'+e.target.value:''));
    formulaRows();
  }
  function formulaRows(){
    let count=0;
    const rows=L.map((l,i)=>{
      if(formulaUnit && formulaUnit!==i+1)return '';
      const list=l.formulas.filter(row=>plain([l.group,l.short,...row].join(' ')).includes(filterSearch));
      count+=list.length;
      if(!list.length)return '';
      return `<section><div class="spread"><h3>${nn(i+1)} · ${l.short}</h3>
        <div class="actions">${link('bai-hoc/'+(i+1),'Học lại','text-link')}${button('drill','Luyện bài '+arrow,'text-link',`data-unit="${i+1}"`)}</div></div>
        ${list.map(([name,equation,note])=>`<div class="formula-row"><b>${name}</b><div>${math(equation)}</div><span>${esc(note)}</span></div>`).join('')}</section>`;
    }).join('');
    $('#formulaCount').textContent=count+' công thức và quy tắc';
    $('#formulaRows').innerHTML=rows||`<p>Chưa có kết quả. Hãy thử một từ khóa ngắn hơn hoặc chọn tất cả bài học.</p>`;
  }
  // Một lượt luyện có danh sách cố định để câu vừa sửa đúng không làm nhảy vị trí.
  let list=[], pos=0, mode='all', attempts={};
  const filters={unit:['Bài học',lessonNames],level:['Mức độ',level],kind:['Nội dung',kind],type:['Dạng câu',type]};
  function matching(){
    return Q.filter(q=>Object.entries(state.filters).every(([key,value])=>String(q[key])===value));
  }
  function session(nextMode='all',restart=false){
    mode=nextMode;
    const pool=matching();
    list=pool.filter(q=>mode==='wrong' ? state.records[q.id]?.ok===false : mode==='new' ? !state.records[q.id]:true);
    if(mode==='mix'){
      for(let i=list.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [list[i],list[j]]=[list[j],list[i]];
      }
      list=list.slice(0,10);
    }
    attempts={};
    pos=restart||mode!=='all'?0:Math.max(0,list.findIndex(q=>q.id===state.last));
  }
  function setList(nextMode='all',unitFilter=null){
    if(unitFilter!==null) state.filters=unitFilter?{unit:String(unitFilter)}:{};
    session(nextMode,true);
    state.last=list[0]?.id||null;
    save(); go('luyen-tap');
  }
  function practice(){
    if (!list.length && mode==='all')session();
    const pool=matching(), stats=totals(pool);
    const pills=Object.entries(state.filters).map(([k,v])=>filters[k][1][v]).join(' · ');
    const controls=Object.entries(filters).map(([key,[name,values]])=>`<label>${name}
      <select data-filter="${key}"><option value="">Tất cả</option>${options(values,state.filters[key])}</select></label>`).join('');
    el.innerHTML=`<div class="practice">
      <aside class="quiz-side">
        <details id="filters" ${innerWidth>835?'open':''}>
          <summary>${icon('filter')} ${pills||'Bộ lọc câu hỏi'} ${icon('down')}</summary>
          <div class="filter-grid">${controls}</div>
          <div class="spread"><b>${pool.length} câu phù hợp</b>${button('clear','Xóa bộ lọc','text-link')}</div>
        </details>
        <div class="modes">
        ${[['all','Tất cả'],['new','Chưa làm'],['wrong','Câu sai'],['mix','Trộn 10']].map(([k,n])=>
          button('mode',n+(k==='wrong'?' <span id="missNum">'+stats.missed+'</span>':''),'mode',`data-mode="${k}" aria-pressed="${mode===k}"`)).join('')}
        </div>
        <details id="map" ${innerWidth>835?'open':''}><summary>${icon('list')} Danh sách câu <span id="attemptCount"></span>${icon('down')}</summary>
          <div id="qMap"></div><p class="legend">Xanh · Đúng &nbsp; Đỏ · Sai &nbsp; Viền đậm · Đang làm</p>
        </details>
      </aside><section id="question" class="page" tabindex="-1"></section></div>`;
    el.querySelectorAll('[data-filter]').forEach(s=>s.onchange=()=>{
      if(s.value)state.filters[s.dataset.filter]=s.value;else delete state.filters[s.dataset.filter];
      session('all',true);
      state.last=list[0]?.id||null; save(); practice();
      $('#filters').open=true;
      $('[data-filter="'+s.dataset.filter+'"]').focus({preventScroll:true});
    });
    question();
  }
  function updateMap(){
    const stats=totals(matching());
    $('#missNum').textContent=stats.missed;
    $('#attemptCount').textContent=Object.keys(attempts).length+'/'+list.length;
    const offset=pos===list.length ? 0 : Math.floor(pos/20)*20;
    const page=`<div class="numbers">${list.slice(offset,offset+20).map((q,i)=>{
      const j=offset+i, a=attempts[q.id];
      return button('jump',nn(j+1),'tile '+(a?(a.ok?'yes':'no'):''),
        `data-jump="${j}" aria-label="Câu ${j+1}${a?a.ok?', đúng':', sai':''}" ${pos===j?'aria-current="step"':''}`);
    }).join('')}</div>`;
    const pages=list.length<=20?'':`<div class="spread pagers">${button('jump',icon('back'),'small-icon',`data-jump="${offset-20}" aria-label="Nhóm trước" ${offset===0?'disabled':''}`)}
      ${offset+1}–${Math.min(list.length,offset+20)} / ${list.length}
      ${button('jump',arrow,'small-icon',`data-jump="${offset+20}" aria-label="Nhóm sau" ${offset+20>=list.length?'disabled':''}`)}</div>`;
    $('#qMap').innerHTML=page+pages;
  }
  function question(){
    resetGraphics();
    updateMap();
    const panel=$('#question'),q=list[pos];
    if(!list.length){
      panel.innerHTML=`<div class="empty"><h2>${mode==='wrong'?'Không có câu sai trong bộ lọc này':mode==='new'?'Bạn đã làm hết các câu phù hợp':'Không có câu phù hợp'}</h2>
        <p>Chọn lại bài, mức độ hoặc dạng câu để tiếp tục.</p>${button('clear','Xem toàn bộ '+Q.length+' câu',primary)}</div>`;
      return;
    }
    if(!q){
      const done=Object.values(attempts),ok=done.filter(a=>a.ok).length;
      const left=list.findIndex(q=>!attempts[q.id]);
      panel.innerHTML=`<div class="empty"><div class="eyebrow">Kết quả lượt này</div><h2>${ok} / ${list.length} câu đúng</h2>
        ${meter(ok,list.length)}<p>${done.length-ok} câu sai · ${list.length-done.length} câu chưa trả lời</p>
        <div class="actions">${left>=0?button('jump','Làm tiếp câu bỏ qua',primary,`data-jump="${left}"`):''}
        ${done.length>ok?button('sessionWrong','Làm lại câu sai',primary):''}
        ${button('mode','Trộn 10 câu','btn','data-mode="mix"')+link('tien-do','Xem tiến độ')}</div></div>`;
      return;
    }
    const a=attempts[q.id], n=list.length;
    const controls=q.choices ? `<div class="answers ${q.choices.some(c=>c.length>30)?'long':''}">${q.choices.map((c,j)=>{
      const selected=a&&a.value===j;
      return button('choose',(q.type==='TN'?`<span class="letter">${'ABCD'[j]}</span>`:'')+`<span>${fmt(c)}</span>`,
        'answer '+(selected?(a.ok?'yes':'no'):''),`data-choice="${j}" ${a?'disabled':''}`);
    }).join('')}</div>`:
      `<form id="numberForm"><div class="actions"><input id="number" type="text" inputmode="decimal" autocomplete="off" aria-label="Nhập đáp số" placeholder="Đáp số" value="${a?esc(a.value):''}" ${a?'disabled':''}>
        ${a?'':`<button type="button" id="minus" class="btn" data-do="sign" aria-label="Đổi dấu">±</button><button class="${primary}">Kiểm tra</button>`}</div>
        <small id="numberNote" role="alert">Tối đa 4 ký tự, dùng dấu phẩy hoặc chấm. Chỉ nhập số.</small></form>`;
    panel.innerHTML=`<div class="q-top spread">
        <h2>Câu ${nn(pos+1)} <small>/ ${n}</small></h2>
        <div class="tags"><span class="lvl-${q.level}">${level[q.level]}</span><span>${kind[q.kind]}</span><span>${type[q.type]}</span></div>
      </div>
      ${meter(Object.keys(attempts).length,n)}
      <div class="prompt ${q.figure?'with-art':''}"><div>${fmt(q.given)} <b>${fmt(q.ask)}</b></div>
        ${q.figure?`<figure class="q-img"><canvas id="qPlot" role="img" aria-label="${P.figures[q.figure][0]}"></canvas>
          <figcaption>${P.figures[q.figure][0]}</figcaption></figure>`:''}</div>
      ${controls}
      <div id="feedback" role="status"></div>
      <div class="q-nav spread">
        ${button('jump',icon('back')+' Trước','btn',`data-jump="${pos-1}" ${pos===0?'disabled':''}`)}
        ${!a?button('hint',icon('bulb')+' Gợi ý','text-link','aria-expanded="false"'):button('retry','Thử lại','text-link')}
        ${button('jump',(pos===n-1?'Kết quả':'Câu sau')+' '+arrow,primary,`data-jump="${pos+1}"`)}
      </div>
      ${!a?`<div hidden class="hint">${fmt(q.idea)}</div>`:solution(q,a)}
      <div class="q-links spread">${link('bai-hoc/'+q.unit,icon('book')+L[q.unit-1].short,'text-link')}
      ${link('mo-phong/'+q.unit,icon('plot')+' Mô phỏng bài học','text-link')}</div>`;
    if(q.figure){
      const canvas=$('#qPlot');
      redraw=()=>P.quiz(canvas,q.figure);
      revisions.observe(canvas);redraw();
    }
    if(a) {
      $('#feedback').innerHTML=`<b class="${a.ok?'good':'bad'}">${icon(a.ok?'check':'close')} ${a.ok?'Đúng':'Sai'}</b>
        ${button('explain','Xem lời giải','btn btn-sm','aria-expanded="false"')}`;
    }
    if(!q.choices&&!a) $('#numberForm').onsubmit=e=>{
      e.preventDefault();
      const v=C.validateShortAnswer($('#number').value);
      if(!v.valid||v.empty){
        $('#numberNote').textContent=v.reason||'Bạn chưa nhập đáp số.';
        $('#numberNote').classList.add('bad');$('#number').focus();return;
      }
      answer(v.normalized);
    };
  }
  function sketch(q) {
    if(!q.sketch)return '';
    const [a,b,c,x,y]=q.sketch;
    const axis=[14,41,44,45,46,52,53,82,103].includes(q.id);
    const node=(line,sub)=>`<div>${math(line)}${sub?`<small>${math(sub)}</small>`:''}</div>`;
    const divider=axis?'<i></i>':arrow;
    return `<div class="sketch ${axis?'interval':''}">${node(a,x)}${divider}${node(b)}${divider}${node(c,y)}</div>`;
  }
  function solution(q,a) {
    const fields=[q.given,q.ask,q.domain,q.idea,q.work,q.check];
    const key=q.choices?(q.type==='TN'?'ABCD'[q.answer]+'. ':'')+q.choices[q.answer]:q.answer;
    const group=q.kind==='R'?'MHH':q.kind==='L'?'TD':'GQ';
    const logged=C.loadStore().errorLogs.some(e=>e.ma_lenh==='TP-'+q.id);
    return `<section class="detail" hidden><div class="spread"><h3>Lời giải 6 bước</h3><span class="muted">TP-${q.id} · ${group}</span></div>
      <p class="answer-key">Đáp án đúng · ${fmt(key)}</p>
      ${sketch(q)}
      ${steps(fields)}
      ${q.kind==='R'?`<details class="model"><summary>5 bước mô hình hóa</summary>${steps(fields,true)}</details>`:''}
      ${!a.ok?`<div class="log">${logged?'Đã có trong nhật ký lỗi.':`<label>Nguyên nhân sai<select id="errorGroup">${options(C.ERROR_GROUPS,0)}</select></label>
      ${button('log','Ghi vào nhật ký')}`}</div>`:''}
      <div class="spread after-solution">
        ${button('fold','Thu gọn','text-link')}
        ${button('jump',(pos===list.length-1?'Kết quả':'Câu sau')+' '+arrow,primary,`data-jump="${pos+1}"`)}
      </div>
      </section>`;
  }
  function answer(value) {
    const q=list[pos]; if(!q||attempts[q.id])return;
    const ok=q.choices?value===q.answer:C.compareShortAnswer(value,q.answer);
    const r=state.records[q.id]||{tries:0,misses:0};
    state.records[q.id]={ok,tries:r.tries+1,misses:r.misses+Number(!ok)};
    attempts[q.id]={value,ok}; state.last=q.id; save(); question();
    showNearby($('.q-nav'));
  }
  function showNearby(node) {
    const rect=node.getBoundingClientRect();
    if(rect.bottom>innerHeight-12||rect.top<0) node.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function jump(i){
    if(i<0||i>list.length)return;
    pos=i;
    if(list[pos]){state.last=list[pos].id;save();}
    question();
    if(innerWidth<=835)$('#map').open=false;
    const panel=$('#question');
    panel.focus({preventScroll:true});
    if(panel.getBoundingClientRect().top<0||innerWidth<=835)panel.scrollIntoView({block:'start',behavior:'instant'});
  }
  function progress(){
    const {ok,tried,missed}=totals();
    const review=button('review',icon('reset')+' Luyện lại '+missed+' câu sai',primary,missed?'':'disabled');
    const breakdown=(data,k)=>Object.entries(data).map(([id,name])=>{
      const set=Q.filter(q=>String(q[k])===id);
      const st=totals(set);
      return `<div class="progress-row"><div><b>${name}</b> <span>${st.ok}/${set.length} đúng · ${st.missed} sai</span>
        ${meter(st.ok,set.length)}</div>
        ${button('specific','Luyện '+arrow,'text-link',`data-k="${k}" data-v="${id}"`)}</div>`;
    }).join('');
    el.innerHTML=`<div class="page report">
      <div class="spread"><h2>Tiến độ của bạn</h2>${review}</div>
      <div class="report-counts">${[['Đã học',state.done.filter(Boolean).length+'/'+L.length],['Đã làm',tried+'/'+Q.length],['Đúng',ok],['Cần ôn',missed]].map(([k,v])=>`<div>${k}<strong>${v}</strong></div>`).join('')}</div>
      <p class="muted">Mỗi câu tính theo lần trả lời gần nhất. Làm đúng lại sẽ đưa câu đó ra khỏi danh sách câu sai.</p>
      <div class="columns"><section><h3>Theo bài học</h3>${breakdown(lessonNames,'unit')}</section>
      <section><h3>Theo mức độ</h3>${breakdown(level,'level')}<h3>Theo nội dung</h3>${breakdown(kind,'kind')}
      <h3>Lưu và chuyển máy</h3><p>Tiến độ nằm trên trình duyệt này. Xuất bản sao chung của web Toán và nhập lại ở trang chủ trên máy khác.</p>
      <div class="actions">${button('export','Xuất JSON')}<a class="btn" href="../index.html">Về trang chủ</a></div></section></div>
    </div>`;
  }
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-do]');
    if(!b)return;
    const {do:action,choice}=b.dataset;
    switch(action){
      case 'mark':
        state.done[unit-1]=!state.done[unit-1];save();
        b.setAttribute('aria-pressed',String(state.done[unit-1]));
        b.innerHTML=state.done[unit-1]?icon('check')+' Đã học':'Đánh dấu đã học';
        $('.rail [aria-current] .lesson-num').classList.toggle('learned',state.done[unit-1]);
        $('.rail [aria-current] .lesson-num').innerHTML=state.done[unit-1]?icon('check'):nn(unit);
        break;
      case 'drill':setList('all',+b.dataset.unit);break;
      case 'restorePlot':angle=0.42;$('#slider').value=P.labs[unit-1][5];$('#slider').oninput();break;
      case 'predict':predict(b);break;
      case 'explain': {
        const box=b.closest('.example,#question').querySelector('.detail');
        box.hidden=!box.hidden;b.textContent=box.hidden?'Xem lời giải':'Ẩn lời giải';
        b.setAttribute('aria-expanded',String(!box.hidden));
        if(!box.hidden)box.scrollIntoView({block:'start',behavior:'instant'});
        break;
      }
      case 'fold':
        $('#feedback [data-do=explain]').click();
        $('#question').scrollIntoView({block:'start',behavior:'instant'});break;
      case 'choose':answer(+choice);break;
      case 'sign': {
        const input=$('#number');
        input.value=input.value.startsWith('-')?input.value.slice(1):'-'+input.value;
        input.focus();break;
      }
      case 'retry':delete attempts[list[pos].id];question();break;
      case 'jump':jump(+b.dataset.jump);break;
      case 'hint': {
        const hint=$('.hint'); hint.hidden=!hint.hidden;
        b.setAttribute('aria-expanded',String(!hint.hidden));
        if(!hint.hidden)showNearby(hint);
        break;
      }
      case 'log':{
        const q=list[pos];
        C.addErrorLog({chu_de:6,ma_lenh:'TP-'+q.id,cap_do:q.level==='V'?'VD':q.level,
          nang_luc:q.kind==='L'?'TD':q.kind==='R'?'MHH':'GQ',
          nhom_loi:C.ERROR_GROUPS[+$('#errorGroup').value],tom_tat:'Nguyên hàm và tích phân · '+L[q.unit-1].short,
          ghi_chu:q.check.replaceAll('$','')});
        $('.log').textContent='Đã ghi vào nhật ký lỗi ở trang chủ.';break;
      }
      case 'clear':setList('all',0);break;
      case 'specific':state.filters={[b.dataset.k]:b.dataset.v};setList();break;
      case 'mode':setList(b.dataset.mode);break;
      case 'review':setList('wrong',0);break;
      case 'sessionWrong':
        list=list.filter(q=>attempts[q.id]&&!attempts[q.id].ok);mode='wrong';pos=0;attempts={};practice();top();break;
      case 'export':C.exportJSON();break;
    }
  });
  function render(){
    resetGraphics();
    const [path,id]=location.hash.slice(1).split('/');
    route=routes.includes(path)?path:routes[0];
    unit=L[Number(id)-1]?Number(id):state.unit;
    $('#tabs').querySelectorAll('a').forEach((a,i)=>{
      if(routes[i]===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    if(route==='bai-hoc'||route==='mo-phong'){
      state.unit=unit;save();lesson(route==='mo-phong');
    } else if(route==='cong-thuc')formulaPage(+id);
    else if(route==='tien-do')progress();
    else {
      const target=Q.find(q=>q.id===Number(id));
      if(target){
        state.filters={unit:String(target.unit)};
        state.last=target.id;
        session();
        save();
        history.replaceState(null,'','#luyen-tap');
      }
      practice();
    }
    top();
  }
  window.addEventListener('hashchange',render);
  window.addEventListener('pageshow',e=>{if(e.persisted){restore();head();render();}});
  window.addEventListener('storage',e=>{
    if(e.key==='toan_thptqg_2026_v1'){restore();head();if(route==='tien-do')progress();}
  });
  render();
})();
