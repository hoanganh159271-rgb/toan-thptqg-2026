(function () {
  'use strict';
  const canvas = document.getElementById('areaArt');
  function draw(){
    const width=canvas.clientWidth, height=canvas.clientHeight;
    if(!width || !height)return;
    const dpr=window.devicePixelRatio||1;
    canvas.width=width*dpr; canvas.height=height*dpr;
    const ctx=canvas.getContext('2d'), scale=Math.min(width/505,height/273);
    ctx.scale(dpr,dpr);ctx.translate((width-505*scale)/2,(height-273*scale)/2);
    ctx.scale(scale,scale);
    const dark=document.documentElement.dataset.theme==='dark';
    const green=dark?'#6af2d4':'#06796e', axis=dark?'#cceae6':'#245565', gold=dark?'#ffc78e':'#e67733';
    const curve=x=>177-117*Math.exp(-((x-222)**2)/8800)-95*Math.exp(-((x-481)**2)/5400)+21*Math.cos((x-114)/46);
    const a=126, b=366;
    function line(x,y,u,v,color,weight=1){
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);
      ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
    }
    function path(lo,hi){
      ctx.beginPath();ctx.moveTo(lo,curve(lo));
      for(let x=lo+1;x<=hi;x++)ctx.lineTo(x,curve(x));
    }
    ctx.lineCap='round';ctx.lineJoin='round';
    path(a,b);ctx.lineTo(b,223);ctx.lineTo(a,223);ctx.closePath();
    const wash=ctx.createLinearGradient(0,35,0,223);
    wash.addColorStop(0,dark?'#25bea999':'#68d8becc');wash.addColorStop(1,dark?'#26c2ac22':'#9be0c933');
    ctx.fillStyle=wash;ctx.fill();
    for(let x=a+8;x<b;x+=8)line(x,curve(x),x,223,green+'52',1.25);
    line(20,223,485,223,axis,1.8);line(67,250,67,15,axis,1.8);
    for(let i of [-1,1]){
      line(476,223+5*i,485,223,axis,1.8);line(67+5*i,24,67,15,axis,1.8);
    }
    path(15,477);ctx.strokeStyle=green;ctx.lineWidth=4.2;ctx.stroke();
    for(let x of [a,b]){
      ctx.setLineDash([5,5]);line(x,curve(x),x,223,gold,2.4);ctx.setLineDash([]);
      ctx.fillStyle=gold;ctx.beginPath();ctx.arc(x,curve(x),5.2,0,2*Math.PI);ctx.fill();
      ctx.strokeStyle=dark?'#123d3d':'#fff';ctx.lineWidth=1.9;ctx.stroke();
      line(x,220,x,226,axis,2);
    }
    ctx.fillStyle=axis;ctx.font='italic 22px Georgia,serif';
    for(let [t,x,y] of [['O',44,246],['y',46,22],['x',481,244],['a',120,247],['b',360,247]])ctx.fillText(t,x,y);
    ctx.fillStyle=green;ctx.font='italic 25px Georgia,serif';ctx.fillText('y = f(x)',368,74);
    ctx.fillStyle=axis;ctx.font='italic 46px Georgia,serif';ctx.fillText('∫',185,158);
    ctx.font='italic 17px Georgia,serif';ctx.fillText('b',209,127);ctx.fillText('a',201,173);
    ctx.font='italic 26px Georgia,serif';ctx.fillText('f(x) dx',223,153);
  }
  new ResizeObserver(draw).observe(canvas);
  window.addEventListener('toan:themechange',draw);
  const menu=document.getElementById('backup');
  document.addEventListener('click',e=>{
    if(!menu.contains(e.target)||e.target.closest('.btn'))menu.open=false;
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false;});
  function update() {
    const store=window.TOAN_COMMON.loadStore(), data=store.calculus||{};
    const records=Object.values(store.vectors?.records||{});
    document.getElementById('vectorState').textContent=records.length?
      'Đúng '+records.filter(r=>r.ok).length+'/50 bài · '+records.filter(r=>!r.ok).length+' câu cần luyện lại':
      '50 bài có mô phỏng · 13 phiếu từ ảnh và đề của 8 tỉnh, thành';
    document.getElementById('vectorLabel').textContent=store.vectors?.last?'Học tiếp':'Mở chuyên đề';
    const count=Array.isArray(data.done)?data.done.filter(v=>v===true).length:0;
    const done=Object.keys(data.records||{}).length;
    document.getElementById('learnLabel').textContent=count||done||data.unit>1?'Học tiếp':'Bắt đầu học';
    const progress=document.getElementById('chapterState');
    progress.hidden=!count&&!done;
    progress.textContent='Đã học '+count+'/10 bài · Đã làm '+done+'/80 câu →';
  }
  window.addEventListener('pageshow',update);
  window.addEventListener('storage',update);
  window.updateChapterState=update;
  update();
})();
