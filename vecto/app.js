(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const {photos,questions}=window.VectorBank;
  const {labs,fmt}=window.VectorModels;
  const C=window.TOAN_COMMON, icon=window.studyIcon;
  const byId=id=>questions.find(q=>q.id===id);
  const quiz=$('quiz'), graph=$('graph'), list=$('list');
  const gradeLabel={B:'Nhận biết',H:'Thông hiểu',VD:'Vận dụng'};
  const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').trim();
  const button=(cls,content,callback)=>{
    const el=document.createElement('button');
    el.type='button';el.className=cls;el.innerHTML=content;el.onclick=callback;
    return el;
  };
  C.initTheme();
  let status='all',current,lab,view,sliders=[],anim=0,drag=null,graded=false;
  let progress=C.loadStore().vectors || {};
  const record=q=>{
    const r=progress.records?.[q.id];
    return r && typeof r.ok==='boolean'?r:null;
  };
  function save(changes) {
    const store=C.loadStore();
    if($('warning').hidden && store.vectors) progress=store.vectors;
    if(changes){
      const old=record(current);
      const attempts=(Number.isSafeInteger(old?.tries)?old.tries:0)+1;
      progress.records={...progress.records,[current.id]:{ok:changes.ok,tries:attempts}};
    }
    progress.last=current.id;
    store.vectors=progress;
    if(!C.saveStore(store))$('warning').hidden=false;
  }
  const collection=$('collection');
  const areas=new Map(questions.filter(q=>q.source).map(q=>[q.source.key,q.source.area]));
  for(const [k,area] of [...areas].sort((a,b)=>a[1].localeCompare(b[1],'vi'))){
    const count=questions.filter(q=>q.source?.key===k).length;
    collection.add(new Option(area+' · '+count+' câu',k));
  }
  function inCollection(q){
    const key=collection.value;
    return !key || (key==='de'?!!q.source:key==='anh'?q.photo!==null:q.source?.key===key);
  }
  function filtered() {
    const needle=slug($('search').value);
    return questions.filter(q=>{
      if(!inCollection(q))return false;
      const r=record(q);
      const filter=status==='all' || (status==='new'?!r:r?.ok===false);
      const text=[q.title,q.group,q.ref,q.id,q.given,q.ask,q.source?.exam,q.source?.paper,photos[q.photo]].join(' ');
      return filter && (slug(text).includes(needle) || slug(text).replaceAll(' ','').includes(needle.replaceAll(' ','')));
    });
  }
  function navState() {
    const chosen=filtered();
    let arr=chosen.includes(current)?chosen:questions.filter(inCollection);
    if(!arr.includes(current))arr=questions;
    // Đang luyện theo bộ lọc, giữ vị trí câu vừa chấm để chuyển sang câu kế.
    if(graded && chosen.length && !chosen.includes(current) && status!=='all'){
      arr=questions.filter(q=>q===current || chosen.includes(q));
    }
    return {arr,index:arr.indexOf(current)};
  }
  function renderList(reveal=false) {
    const n=questions.filter(q=>record(q)?.ok).length;
    $('progress').max=questions.length;$('progress').value=n;
    $('done').textContent='Đúng '+n+'/'+questions.length;
    const rows=filtered();
    let group='';
    list.replaceChildren();
    for (const q of rows) {
      if (group!==q.group) {
        group=q.group;
        const title=document.createElement('h3');title.textContent=group;list.append(title);
      }
      const a=document.createElement('a'),r=record(q);
      a.href='#'+q.id;
      a.setAttribute('aria-label',q.ref+' · '+q.title+(r?(r.ok?' · Đã đúng':' · Cần làm lại'):''));
      const ref=q.source?q.source.key.toUpperCase():q.ref.startsWith('Mở rộng')?'+'+q.ref.at(-1):q.ref==='Câu 6 · Hình'?'H6':q.id==='day'?'F':q.ref.split(' ').at(-1);
      a.innerHTML='<span>'+ref+'</span><span>'+q.title+'</span>'+
        (r?'<span class="state '+(r.ok?'':'wrong')+'">'+icon(r.ok?'check':'close')+'</span>':'');
      if(q===current)a.setAttribute('aria-current','page');
      a.onclick=()=>{
        if($('chooser').open)$('chooser').close();
        if(q===current)window.scrollTo({top:0,behavior:'instant'});
      };
      list.append(a);
    }
    if(!rows.length){
      const empty=document.createElement('p');
      empty.textContent=$('search').value?'Không tìm thấy. Thử từ khoá khác.':status==='wrong'?'Không có câu sai cần luyện lại.':'Bạn đã thử hết các câu.';
      list.append(empty);
    }
    const active=list.querySelector('[aria-current]');
    if(reveal && active){
      const top=active.getBoundingClientRect().top-list.getBoundingClientRect().top;
      if(top<0 || top+active.offsetHeight>list.clientHeight)list.scrollTop+=top-list.clientHeight/3;
    }
    const {arr,index}=navState();
    $('counter').textContent=(index+1)+' / '+arr.length;
    $('prev').disabled=index===0;$('next').disabled=index===arr.length-1;
    $('advance').innerHTML=arr.length===1?'Xem tất cả '+icon('list'):index===arr.length-1?'Về đầu danh sách '+icon('reset'):'Bài tiếp '+icon('next');
  }
  function navigate(dir) {
    const {arr,index}=navState();
    const target=arr[(index+dir+arr.length)%arr.length];
    if(target===current){collection.value='';$('search').value='';filterBy('all');renderList(true);if($('menu').offsetWidth)$('menu').click();}
    else location.hash=target.id;
  }
  $('prev').onclick=()=>navigate(-1);
  $('next').onclick=$('advance').onclick=()=>navigate(1);
  function filterBy(value){
    status=value;
    document.querySelectorAll('[data-status]').forEach(el=>el.setAttribute('aria-pressed',String(status===el.dataset.status)));
    list.scrollTop=0;renderList();
  }
  document.querySelectorAll('[data-status]').forEach(el=>el.onclick=()=>filterBy(el.dataset.status));
  collection.onchange=()=>{
    $('search').value='';filterBy('all');
    const rows=filtered();
    if(!rows.includes(current) && rows.length && !$('chooser').open)location.hash=rows[0].id;
    else renderList(true);
  };
  $('search').oninput=()=>{list.scrollTop=0;renderList();};
  $('menu').onclick=()=>{
    $('chooser').append($('panel'));$('chooser').showModal();
    $('dismiss').focus();renderList(true);
  };
  $('dismiss').onclick=()=>$('chooser').close();
  $('chooser').onclose=()=>$('rail').append($('panel'));
  matchMedia('(min-width:1051px)').addEventListener('change',e=>{
    if(e.matches && $('chooser').open)$('chooser').close();
  });

  // Không đưa giá trị do người học nhập vào HTML.
  function feedback(msg,ok=false) {
    $('feedback').textContent=msg;
    $('feedback').classList.toggle('ok',ok);
  }
  function showPart(btn,id,open) {
    $(id).hidden=!open;$(btn).setAttribute('aria-expanded',String(open));
  }
  function refreshRecord() {
    const last=record(current);
    $('last').textContent=!last||graded?'':last.ok?'Lần trước đã đúng':'Lần trước chưa đúng';
    $('explain').disabled=!last;
    $('explain').title=last?'Mở hoặc đóng lời giải':'Thử trả lời để mở lời giải';
    $('log').hidden=last?.ok!==false;
  }
  function grade(ok) {
    if(graded)return;
    graded=true;
    for(const field of quiz.elements)field.disabled=true;
    showPart('hint','nudge',false);
    showPart('explain','solution',false);
    feedback(ok?'Đúng':'Sai',ok);
    $('again').hidden=false;
    save({ok});refreshRecord();renderList();
  }
  quiz.onsubmit=e=>{
    e.preventDefault();
    if(graded || current.choices)return;
    const inputs=[...quiz.querySelectorAll('input')];
    for(const input of inputs){
      const check=C.validateShortAnswer(input.value);
      if(!check.valid || check.empty){
        feedback(check.reason || 'Điền đủ các ô trước khi kiểm tra.');
        input.focus();return;
      }
    }
    grade(inputs.every((input,i)=>C.compareShortAnswer(input.value,current.fields[i][1])));
  };
  function newAttempt() {
    graded=false;quiz.replaceChildren();feedback('');
    $('again').hidden=true;
    $('log').open=false;$('saveError').disabled=false;$('saveError').textContent='Lưu lỗi';
    $('reason').selectedIndex=0;
    showPart('hint','nudge',false);showPart('explain','solution',false);
    if(current.choices) {
      current.choices.forEach((option,i)=>{
        const correct=current.answer===i;
        const pick=button('opt','<b>'+'ABCD'[i]+'</b><span>'+option+'</span>',()=>{
          pick.classList.add('chosen');pick.classList.toggle('miss',!correct);grade(correct);
        });
        quiz.append(pick);
      });
    } else {
      for(const [field] of current.fields){
        const label=document.createElement('label');label.textContent=field;
        const input=document.createElement('input');
        input.type='text';input.inputMode='decimal';input.autocomplete='off';input.placeholder='Nhập số';
        input.oninput=()=>{if(!graded)feedback('');};
        input.title='Tối đa 4 ký tự. Dùng dấu phẩy hoặc chấm cho phần thập phân.';
        label.append(input);quiz.append(label);
      }
      const check=document.createElement('button');
      check.type='submit';check.className='btn btn-primary';check.textContent='Kiểm tra';
      quiz.append(check);
    }
    refreshRecord();
  }
  $('again').onclick=()=>{newAttempt();quiz.elements[0].focus();};
  $('hint').onclick=()=>showPart('hint','nudge',$('nudge').hidden);
  $('explain').onclick=()=>{
    if(!record(current))return;
    const open=$('solution').hidden;
    if(open){exploring=true;lastValues=null;draw();}
    showPart('hint','nudge',false);
    showPart('explain','solution',open);
    if(open && $('solution').getBoundingClientRect().top>window.innerHeight*0.7)
      $('explain').scrollIntoView({block:'start'});
  };
  function steps(q) {
    const labels=q.skill==='MHH'?
      ['Đọc tình huống','Xác định yêu cầu','Đặt ẩn và điều kiện','Lập mô hình','Giải toán','Đối chiếu thực tế']:
      ['Dữ kiện','Yêu cầu','Điều kiện','Ý tưởng','Biến đổi','Kiểm chứng'];
    const parts=[q.given,q.ask,q.condition,q.hint,q.work,q.check];
    return '<ol>'+parts.map((x,i)=>'<li><b>'+labels[i]+'</b>'+[x].flat().map(p=>'<p>'+p+'</p>').join('')+'</li>').join('')+
      '</ol><div class="pitfall"><b>Chỗ dễ nhầm</b>'+q.trap+'</div>';
  }
  C.ERROR_GROUPS.forEach(s=>$('reason').add(new Option(s,s)));
  $('saveError').onclick=()=>{
    const q=current;
    const item=C.addErrorLog({chu_de:q.topic||(q.id==='chop'?5:4),ma_lenh:'VT-'+q.id,cap_do:q.level,nang_luc:q.skill,
      nhom_loi:$('reason').value,tom_tat:q.ref+' · '+q.title,ghi_chu:q.hint});
    const ok=C.loadStore().errorLogs.some(e=>e.id===item.id);
    $('saveError').textContent=ok?'Đã lưu':'Chưa lưu được';$('saveError').disabled=ok;
  };

  // Phóng to dùng chung vùng vẽ và vòng lặp hoạt ảnh.
  let lastValues,scene,exploring=false;
  function draw() {
    if(!lab || !sliders.length)return;
    const values=sliders.map(el=>Number(el.value));
    if(!lastValues || lastValues.some((v,i)=>v!==values[i])){
      scene=lab.state(...values);
      lastValues=values;
      const metrics=$('metrics');
      if(metrics.children.length!==scene.metrics.length)
        metrics.innerHTML=scene.metrics.map(()=>'<div><span></span><b></b></div>').join('');
      scene.metrics.forEach(([label,value],i)=>{
        const el=metrics.children[i];
        const hide=!exploring && lab.masked?.includes(label);
        el.firstChild.textContent=label;el.lastChild.textContent=hide?'—':value;
      });
      sliders.forEach((el,i)=>{
        const {min,max,unit,step}=lab.controls[i],digits=(String(step).split('.')[1]||'').length;
        const msg=fmt(values[i],digits)+(unit==='°'||unit==='%'?'':' ')+unit;
        el.parentElement.querySelector('output').textContent=msg;
        el.setAttribute('aria-valuetext',msg);
        el.style.setProperty('--fill',((values[i]-min)/(max-min)*100)+'%');
      });
    }
    window.drawVectorLab(graph,lab,scene,values,view);
  }
  function setPlay(playing) {
    $('play').innerHTML='<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="'+
      (playing?'M3 2h4v12H3ZM9 2h4v12H9Z':'M3 1l11 7L3 15Z')+'"/></svg>'+(playing?'Tạm dừng':'Chạy');
  }
  function stop() {
    cancelAnimationFrame(anim);anim=0;setPlay(false);
  }
  function setRotation() {
    const spins=lab.rotatable && view.solid;
    graph.classList.toggle('spin',Boolean(spins));graph.tabIndex=spins?0:-1;
    $('switch').hidden=!lab.crossSection;
    $('switch').textContent=view.solid?'Mặt cắt':'Xem 3D';
    const prompt=lab.masked?' Kéo thanh trượt để hiện số đo.':'';
    $('note').textContent=lab.note+prompt+(spins && !lab.note.includes('Kéo xoay')?' Kéo trên hình hoặc dùng phím mũi tên để xoay.':'');
  }
  function reset() {
    stop();drag=null;lastValues=null;exploring=false;
    sliders.forEach((el,i)=>{el.value=lab.controls[i].start;});
    view={angle:(lab.angle||[-0.56,0.41]).slice(),solid:!lab.crossSection};
    setRotation();draw();
  }
  function simulation(q) {
    lab=labs[q.id];$('figureName').textContent=lab.title;
    graph.setAttribute('aria-label',lab.title);
    $('controls').replaceChildren();$('stops').replaceChildren();
    sliders=lab.controls.map((spec,i)=>{
      const label=document.createElement('label');
      label.innerHTML='<span>'+spec.label+'</span><output for="value'+i+'"></output>';
      const el=document.createElement('input');
      el.type='range';el.id='value'+i;el.min=spec.min;el.max=spec.max;el.step=spec.step;
      el.setAttribute('aria-label',spec.label);
      el.oninput=()=>{stop();exploring=true;draw();};
      label.append(el);$('controls').append(label);
      return el;
    });
    for (const [name,v] of lab.stops||[]){
      $('stops').append(button('btn btn-sm',name,()=>{
        stop();exploring=true;lastValues=null;sliders[0].value=v;draw();
      }));
    }
    reset();
  }
  $('reset').onclick=reset;
  $('switch').onclick=()=>{view.solid=!view.solid;setRotation();draw();};
  $('play').onclick=()=>{
    if(anim){stop();return;}
    const el=sliders[0],{min,max}=lab.controls[0];
    const initial=Number(el.value)>=max?min:Number(el.value),start=performance.now();
    function tick(now){
      const value=initial+(max-min)*Math.max(0,now-start)/9000;
      el.value=Math.min(max,value);draw();
      if(value<max)anim=requestAnimationFrame(tick);else stop();
    }
    exploring=true;setPlay(true);anim=requestAnimationFrame(tick);
  };
  function rotate(dx,dy){
    view.angle[0]+=dx;view.angle[1]=Math.max(-1.54,Math.min(1.54,view.angle[1]+dy));draw();
  }
  graph.onpointerdown=e=>{
    if(!graph.classList.contains('spin')||!e.isPrimary)return;
    drag=[e.clientX,e.clientY];graph.setPointerCapture(e.pointerId);
  };
  graph.onpointermove=e=>{
    if(!drag || !graph.hasPointerCapture(e.pointerId))return;
    rotate((e.clientX-drag[0])*0.012,(e.clientY-drag[1])*0.01);drag=[e.clientX,e.clientY];
  };
  graph.onpointercancel=graph.onlostpointercapture=graph.onpointerup=()=>{drag=null;};
  graph.onkeydown=e=>{
    if(!graph.classList.contains('spin')||!e.key.startsWith('Arrow'))return;
    e.preventDefault();
    rotate(e.key==='ArrowRight'?0.11:e.key==='ArrowLeft'?-0.11:0,e.key==='ArrowUp'?0.1:e.key==='ArrowDown'?-0.1:0);
  };
  $('toVis').onclick=()=>$('visual').scrollIntoView({block:'start'});
  $('expand').onclick=()=>{
    if($('wide').open){$('wide').close();return;}
    $('wide').append($('visual'));$('wide').showModal();
    $('expand').innerHTML=icon('close');$('expand').setAttribute('aria-label','Đóng mô phỏng phóng to');
    $('expand').focus();draw();
  };
  $('wide').onclose=()=>{
    $('work').append($('visual'));$('expand').innerHTML=icon('expand');$('expand').setAttribute('aria-label','Phóng to mô phỏng');
    $('expand').focus({preventScroll:true});draw();
  };
  new ResizeObserver(draw).observe(graph);
  window.addEventListener('toan:themechange',draw);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  // Mỗi phiếu trình bày lại các đề trong cùng một ảnh, kèm hình vẽ mới.
  let pic=0;
  const viewer=$('viewer'),sheet=$('sheet');
  photos.forEach((title,i) => $('picker').add(new Option((i+1)+' · '+title,i)));
  function layoutSheets(){
    if(!viewer.open)return;
    for(const canvas of sheet.querySelectorAll('canvas')){
      const model=labs[canvas.dataset.lab];
      const values=model.worksheet || model.controls.map(c=>c.start);
      window.drawVectorLab(canvas,model,model.state(...values),values,
        {angle:model.angle||[-0.56,0.41],solid:!model.crossSection});
    }
  }
  function photo(i) {
    stop();
    if($('chooser').open)$('chooser').close();
    pic=(i+photos.length)%photos.length;
    $('imageTitle').textContent='Phiếu ôn tập '+(pic+1)+' / '+photos.length;
    $('picker').value=String(pic);
    sheet.replaceChildren();
    for(const q of questions.filter(q=>q.photo===pic)){
      const article=document.createElement('article');
      const options=q.choices?'<div class="sheet-options">'+q.choices.map((x,k)=>'<span><b>'+'ABCD'[k]+'.</b> '+x+'</span>').join('')+'</div>':'';
      article.innerHTML='<div><h3>'+q.ref+' · '+q.title+'</h3><p>'+q.given+'</p><p><strong>'+q.ask+'</strong></p>'+options+
        '</div><canvas role="img" aria-label="'+labs[q.id].title+'" data-lab="'+q.id+'"></canvas>';
      article.firstChild.append(button('btn btn-primary btn-sm','Làm bài và mô phỏng '+icon('next'),()=>{
        viewer.close();
        if(current.id!==q.id)location.hash=q.id;
        else $('paper').scrollIntoView({block:'start'});
      }));
      sheet.append(article);
    }
    if(!viewer.open)viewer.showModal();
    sheet.scrollTop=0;layoutSheets();
  }
  new ResizeObserver(layoutSheets).observe(sheet);
  $('photo').onclick=()=>photo(current.photo);
  $('gallery').onclick=()=>photo(current.photo??0);
  $('picker').onchange=e=>photo(Number(e.target.value));
  $('closePic').onclick=()=>viewer.close();
  $('after').onclick=()=>photo(pic+1);$('before').onclick=()=>photo(pic-1);
  viewer.onkeydown=e=>{
    if(e.target===$('picker'))return;
    if(e.key==='ArrowRight')photo(pic+1);
    if(e.key==='ArrowLeft')photo(pic-1);
  };
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const b=d.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
  }));
  function route() {
    for(const el of document.querySelectorAll('dialog[open]'))el.close();
    const first=!current;
    current=byId(location.hash.slice(1))||byId(progress.last)||questions[0];
    if(first && current.source)collection.value='de';
    if(!inCollection(current))collection.value=current.source?'de':'';
    const q=current;
    if(!location.hash || location.hash.slice(1)!==q.id)history.replaceState(null,'','#'+q.id);
    $('category').textContent=q.group;
    $('title').textContent=q.title;
    document.title=q.ref+' · '+q.title+' | Vectơ · Toán 12';
    $('ref').textContent=q.ref;$('difficulty').textContent=gradeLabel[q.level];
    $('given').textContent=q.given;$('ask').textContent=q.ask;
    $('nudge').textContent=q.hint;
    $('solution').innerHTML=steps(q);
    $('photo').hidden=q.photo===null;
    $('origin').hidden=$('pdf').hidden=!q.source;
    if(q.source){
      const {area,exam,paper,n,page,url}=q.source;
      $('origin').textContent=exam+' · '+paper;
      $('pdf').href=url;
      $('pdf').setAttribute('aria-label','Mở đề '+area+' · '+paper+' · Phần III câu '+n+' · Trang '+page+' (PDF)');
    }
    $('credit').textContent=q.source?
      'Biên soạn theo '+(q.source.key==='hcm'?'bộ đề tham khảo của Hội đồng bộ môn Toán TP.HCM':'đề của Sở GD&ĐT '+q.source.area)+
      ' · Phần III, câu '+q.source.n+' · Trang '+q.source.page+' của PDF trên TOANMATH. Chỉ cần mạng khi mở đề gốc.':
      q.photo===null?'Bài luyện thêm ngoài bộ ảnh.':
      q.photo>=1 && q.photo<=9?'Biên soạn theo tài liệu Vectơ vận tốc của thầy Đỗ Văn Đức · '+photos[q.photo]:
      q.photo>=10 && q.photo<=11?'Đề được diễn đạt lại từ hai trang nháp vận dụng.':
      q.id==='day'?'Phần đề bị khuất trong ảnh. Giả thiết được khôi phục từ hình và phép tính bên cạnh.':'Theo đề trong ảnh · '+photos[q.photo];
    save();newAttempt();renderList(true);simulation(q);
    window.scrollTo({top:0,behavior:'instant'});
  }
  window.addEventListener('hashchange',route);
  window.addEventListener('storage',e=>{
    if(e.key==='toan_thptqg_2026_v1' || e.key===null){progress=C.loadStore().vectors||{};renderList();refreshRecord();}
  });
  route();
})();
