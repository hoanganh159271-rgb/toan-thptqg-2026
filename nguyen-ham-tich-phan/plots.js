/* Đồ thị được lấy mẫu theo tọa độ toán học. Các số đọc bên dưới tính bằng công thức chính xác. */
window.CalcPlots = (function () {
  'use strict';
  const fmt = x => window.TOAN_COMMON.formatNum(x, 2);
  const zero = () => 0;
  const color = () => document.documentElement.dataset.theme === 'dark'
    ? ['#53deca','#ffaf77','#a5b6d2','#364655','#e2edf6','#97b5ff']
    : ['#007d73','#d65b20','#73869c','#dee9ee','#223f57','#4268ce'];
  function setup(canvas) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const scale = Math.min(3, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const c = canvas.getContext('2d');
    c.setTransform(scale,0,0,scale,0,0);
    c.lineCap = c.lineJoin = 'round';
    c.font = '500 12px system-ui';
    return {c,w,h};
  }
  function graph(canvas, spec) {
    const {c,w,h} = setup(canvas);
    if (!w) return;
    const [teal,orange,axis,grid,ink,blue] = color();
    const {box:[x0,x1,y0,y1],f,g,xt,yt,area,points=[],letter='x',vertical='y',extra=[],domain=[x0,x1]} = spec;
    const X = x => 27+(w-48)*(x-x0)/(x1-x0), Y = y => h-26-(h-46)*(y-y0)/(y1-y0);
    const bottom = Y(y0), top = Y(y1), left = X(x0), right = X(x1);
    const ox = X(Math.max(0,x0)), oy = Y(Math.max(0,y0));
    const line = (a,b,d,e,col,lw=1,dash=[]) => {
      c.beginPath(); c.setLineDash(dash); c.moveTo(a,b); c.lineTo(d,e);
      c.strokeStyle=col; c.lineWidth=lw; c.stroke(); c.setLineDash([]);
    };
    function label(s,x,y,align='center',col=ink) {
      c.textAlign=align; c.fillStyle=col; c.textBaseline='middle';
      c.strokeStyle=document.documentElement.dataset.theme==='dark'?'#12232e':'#f8fbfc'; c.lineWidth=3; c.strokeText(s,x,y); c.fillText(s,x,y);
    }
    xt.forEach(x=>line(X(x),top,X(x),bottom,grid));
    yt.forEach(y=>line(left,Y(y),right,Y(y),grid));
    c.save(); c.beginPath(); c.rect(left-2,top-1,right-left+4,bottom-top+2); c.clip();
    function path(fn,a,b,start,n=240) {
      for(let i=0;i<=n;i++) {
        const x=a+(b-a)*i/n;
        c[start && i===0 ? 'moveTo':'lineTo'](X(x),Y(fn(x)));
      }
    }
    // Tô riêng mỗi khoảng để giữ đúng dấu khi kéo cận.
    for(const [a,b,sign] of (area || [])) {
      if (a===b) continue;
      c.beginPath(); path(f,a,b,true); path(g||zero,b,a,false); c.closePath();
      const fill=sign<0 ? orange : teal;
      c.fillStyle=fill+'27'; c.fill();
      c.save(); c.clip();
      for (let i=-h;i<w+h;i+=9) line(i,h,i+0.48*h,0,fill+'40');
      c.restore();
      for(const x of [a,b]) line(X(x),Y(f(x)),X(x),Y((g||zero)(x)),fill,1.4,[4,4]);
    }
    line(left,oy,right+1,oy,axis,1.3); line(ox,bottom,ox,top,axis,1.3);
    for(const [fn,col,dashed] of [[f,teal],[g,orange],...extra]) {
      if (!fn) continue;
      c.beginPath(); path(fn,domain[0],domain[1],true); c.strokeStyle=col||blue;
      c.setLineDash(dashed?[5,5]:[]); c.lineWidth=dashed?1.65:2.8; c.stroke(); c.setLineDash([]);
    }
    c.restore();
    for (const dir of [-1,1]) {
      line(right-6,oy+dir*3,right+1,oy,axis,1.35);
      line(ox+dir*3,top+6,ox,top,axis,1.35);
    }
    c.fillStyle=ink;
    xt.forEach(x=>{if(x!==0 && Math.abs(X(x)-ox)>14) label(fmt(x),X(x),oy+14,'center',ink);});
    yt.forEach(y=>{if(y!==0 && Math.abs(Y(y)-oy)>13) label(fmt(y),ox-8,Y(y),'right',ink);});
    if(x0<=0 && y0<=0) label('0',ox-8,oy+13,'right');
    c.font='italic 16px Georgia,serif';
    label(letter,right+9,oy-10); label(vertical,ox+12,top-7);
    for (const [x,y,col,desc] of points) {
      const px=X(x),py=Y(y);
      c.beginPath(); c.arc(px,py,4.7,0,2*Math.PI); c.fillStyle=col||teal; c.fill();
      c.strokeStyle='#fff'; c.lineWidth=1.6; c.stroke();
      if(desc) {
        c.font='600 13px system-ui';
        const r=px>w*0.65;
        label(desc,px+(r?-10:10),py<32?py+15:py-13,r?'right':'left',col||teal);
      }
    }
  }
  // Chiếu trực giao vật thể tròn xoay. theta thay đổi theo thao tác kéo trên hình.
  function solid(canvas,{length:len,outer,inner=zero,slice,theta=0.42}) {
    const {c,w,h} = setup(canvas);
    const [teal,amber,axis,,ink] = color();
    const a = Math.sin(theta), b = Math.cos(theta), tilt=-0.16;
    const radius = Math.max(...Array.from({length:101},(_,i)=>outer(len*i/100)));
    const k = Math.min((w-50)/(len*b+2*radius*a+0.4*radius),(h-44)/(radius*2+len*b*0.18));
    c.save(); c.translate(w/2,h/2-4); c.rotate(tilt);
    const center = x=>(x-len/2)*k*b;
    function ring(x,r,col,fill,lw) {
      c.beginPath(); c.ellipse(center(x),0,k*r*a,k*r,0,0,Math.PI*2);
      if(fill){ c.fillStyle=fill; c.fill(); }
      c.lineWidth=lw; c.strokeStyle=col; c.stroke();
    }
    function wire(fn,alpha,col,lw) {
      c.beginPath();
      for(let j=0;j<=100;j++){
        const x=len*j/100, r=k*fn(x);
        c.lineTo(center(x)+a*r*Math.cos(alpha),r*Math.sin(alpha));
      }
      c.strokeStyle=col; c.lineWidth=lw; c.stroke();
    }
    for(let i=0;i<=28;i++)ring(len*i/28,outer(len*i/28),teal+'50',teal+'08',1);
    for(let i=0;i<12;i++)wire(outer,i*Math.PI/6,teal+'6a',1.1);
    for(const sign of [-1,1])wire(outer,sign*Math.PI/2,teal,2);
    for(const x of [0,len]) {
      ring(x,outer(x),teal,teal+'13',1.8);
      if(inner(x))ring(x,inner(x),teal,null,1.6);
    }
    c.beginPath(); c.moveTo(center(0)-k*radius*a-9,0); c.lineTo(center(len)+k*radius*a+9,0);
    c.strokeStyle=axis; c.setLineDash([5,4]); c.stroke(); c.setLineDash([]);
    const r=outer(slice);
    ring(slice,r,amber,amber+'60',2.4);
    if(inner(slice)) ring(slice,inner(slice),amber,document.documentElement.dataset.theme==='dark'?'#182931':'#fff',2);
    c.beginPath(); c.moveTo(center(slice),0); c.lineTo(center(slice),-k*r);
    c.strokeStyle=amber; c.stroke(); c.fillStyle=ink; c.font='italic 16px serif'; c.fillText('r',center(slice)+5,-k*r/2);
    c.restore();
  }
  const labs = [
    ['Cùng đạo hàm, khác vị trí','Hằng số C',-3,3,0.5,1,
      v=>['F(x) = x² '+(v<0?'− ' : '+ ')+fmt(Math.abs(v)),'Tiếp tuyến tại A','Kéo C để dịch parabol. Vì F′(x) = 2x nên tại x = 1, tiếp tuyến luôn có hệ số góc 2.'],
      v=>({box:[-2.8,2.8,-3.6,7.4],xt:[-2,-1,1,2],yt:[-2,2,4,6],f:x=>x*x+v,
        extra:[[x=>2*x-1+v,color()[1],true],...[-2,0,2].filter(y=>y!==v).map(y=>[x=>x*x+y,color()[5]+'68',true])],
        points:[[1,1+v,color()[1],'A'],[0,v,null,'C']]})],
    ['Sin và nguyên hàm của sin','Điểm x (rad)',-3,3,0.1,0.8,
      v=>['f(x) = sin x','F(x) = −cos x','Tại x = '+fmt(v)+', sin x ≈ '+fmt(Math.sin(v))+'. Đó cũng là độ dốc của đường màu cam.'],
      v=>({box:[-3.5,3.5,-1.5,1.5],xt:[-3,-2,-1,1,2,3],yt:[-1,1],f:Math.sin,g:x=>-Math.cos(x),
        extra:[[x=>-Math.cos(v)+Math.sin(v)*(x-v),color()[2],true]],points:[[v,Math.sin(v)],[v,-Math.cos(v),color()[1]]]})],
    ['Khóa đồ thị qua một điểm','Tung độ F(2)',-2,4,0.5,3,
      v=>['F′(x) = 2x − 2','C = '+fmt(v),'F(x) = x² − 2x + C. Thay x = 2 thì phần x² − 2x bằng 0 nên C = F(2).'],
      v=>({box:[-1.2,3.4,-3.5,6.5],xt:[-1,1,2,3],yt:[-2,2,4,6],f:x=>x*x-2*x+v,points:[[2,v,color()[1],'(2, '+fmt(v)+')']]})],
    ['Hai phía của trục hoành','Cận trên b',0,4,0.1,3,
      v=>['I = '+fmt(v*v/2-v),'S = '+fmt(v<=1?v-v*v/2:0.5+(v-1)**2/2),'Với f(x) = x − 1 từ 0 đến b, tích phân I trừ phần âm, còn diện tích S cộng độ lớn cả hai phần.'],
      v=>({box:[-0.35,4.5,-1.6,3.6],xt:[1,2,3,4],yt:[-1,1,2,3],f:x=>x-1,area:[[0,Math.min(v,1),-1],[1,Math.max(v,1),1]],points:[[v,v-1,null,'b']]})],
    ['Chia một tam giác thành hai miền','Mốc chia c',0,4,0.1,1.5,
      v=>{const s=v<=2?v*v/2:4-(4-v)**2/2;return ['S trái = '+fmt(s),'S phải = '+fmt(4-s),'Đồ thị f(x) = 2 − |x − 2|. Tổng hai tích phân luôn bằng 4 dù mốc c di chuyển.'];},
      v=>({box:[-0.25,4.4,-0.4,2.6],xt:[1,2,3,4],yt:[1,2],f:x=>2-Math.abs(x-2),area:[[0,v,1],[v,4,-1]],points:[[v,2-Math.abs(v-2),null,'c']]})],
    ['Miền giữa đường thẳng và parabol','Biên phải b',0,2,0.05,2,
      v=>['y = 2x','y = x²','Từ 0 đến b, S = b² − b³/3 ≈ '+fmt(v*v-v**3/3)+'. Tại b = 2, hai đường gặp lại nhau.'],
      v=>({box:[-0.2,2.5,-0.5,5.2],xt:[0.5,1,1.5,2],yt:[1,2,3,4,5],f:x=>2*x,g:x=>x*x,area:[[0,v,1]],points:[[v,2*v],[v,v*v,color()[1]]]})],
    ['Xoay đường y = √x quanh Ox','Vị trí lát x',0,4,0.1,2.5,
      v=>['r ≈ '+fmt(Math.sqrt(v)),'A = '+fmt(v)+'π','Kéo trên khối để đổi góc nhìn. Từ 0 đến x, thể tích V = πx²/2 ≈ '+fmt(Math.PI*v*v/2)+' đơn vị khối.'],
      v=>({length:4,outer:Math.sqrt,slice:v})],
    ['Đổi chiều ở giây thứ 2','Thời gian t (s)',0,5,0.1,4,
      v=>['Δs = '+fmt(v*v/2-2*v)+' m','L = '+fmt(v<2?2*v-v*v/2:2+(v-2)**2/2)+' m','Vận tốc v(t) = t − 2 m/s. Ở giây 4, vật trở lại điểm đầu sau khi đi tổng cộng 4 m.'],
      v=>({box:[-0.3,5.5,-2.7,3.6],xt:[1,2,3,4,5],yt:[-2,-1,1,2,3],f:x=>x-2,letter:'t',vertical:'v',area:[[0,Math.min(v,2),-1],[2,Math.max(2,v),1]],points:[[v,v-2]]})],
    ['Bể đang nhận thêm nước','Thời gian t (phút)',0,6,0.1,4,
      v=>['Tăng '+fmt(2*v+v*v/2)+' L','Có '+fmt(30+2*v+v*v/2)+' L','Ban đầu có 30 L. Miền tô dưới đồ thị lưu lượng thuần r(t) = 2 + t chỉ biểu diễn lượng tăng thêm.'],
      v=>({box:[-0.4,6.5,-0.8,8.9],xt:[1,2,3,4,5,6],yt:[2,4,6,8],f:x=>x+2,letter:'t',vertical:'r',area:[[0,v,1]],points:[[v,2+v]]})],
    ['Theo dõi cận mới khi đổi biến','Cận x',0,2,0.1,1,
      v=>['u = '+fmt(v*v+1),'du = 2x dx','Đặt u = x² + 1. Khi x đi từ 0 đến '+fmt(v)+', u đi từ 1 đến '+fmt(v*v+1)+'. Đường đứt là tiếp tuyến.'],
      v=>({box:[-0.2,2.4,-0.6,6],xt:[0.5,1,1.5,2],yt:[1,2,3,4,5],f:x=>1+x*x,vertical:'u',extra:[[x=>1+v*v+2*v*(x-v),color()[1],true]],points:[[v,1+v*v,null,'u']]})]
  ];
  // Hình trong đề chỉ mô tả dữ kiện, không điền đáp số hay đánh dấu lựa chọn đúng.
  const figures = {
    broken:['Đường gấp khúc của f',[-0.3,6.6,-2.7,4.8],[1,2,3,4,5,6],[-2,2,4],x=>x<=2?2*x:x<=4?8-2*x:4-x,null,[[0,4,1],[4,6,-1]]],
    piece:['Hai nhánh của f',[-0.3,3.4,-0.8,5.8],[1,2,3],[1,3,5],x=>x<=1?x*x:2*x-1,null,[[0,1,1],[1,3,-1]]],
    line:['y = x − 1',[-0.5,3.4,-1.7,2.5],[1,2,3],[-1,1,2],x=>x-1,null,[[0,1,-1],[1,3,1]]],
    cubic:['y = x và y = x³',[-1.4,1.4,-1.6,1.6],[-1,1],[-1,1],x=>x,x=>x**3,[[-1,0,-1],[0,1,1]]],
    lens:['y = 2x và y = x²',[-0.3,2.5,-0.8,5.3],[1,2],[2,4],x=>2*x,x=>x*x,[[0,2,1]]],
    arch:['Vòm cửa (m)',[-2.5,2.5,-0.8,3.8],[-2,-1,1,2],[1,2,3],x=>3-0.75*x*x,null,[[-2,2,1]]],
    walk:['Bề rộng w theo x (m)',[0,6.5,-0.3,2.5],[1,2,3,4,5,6],[1,2],x=>1+x*(6-x)/9,null,[[0,6,1]],'w'],
    cone:['Khối xoay quanh Ox',{length:3,outer:x=>x,slice:1.6}],
    ring:['Ống có lỗ tròn',{length:2,outer:()=>3,inner:()=>1,slice:1}],
    tank:['Bồn tròn xoay',{length:3,outer:x=>Math.sqrt(x+1),slice:1.6}],
    washer:['Hai đường sinh y = √x và y = x',[0,1.15,-0.2,1.25],[0.5,1],[0.5,1],Math.sqrt,x=>x,[[0,1,1]]],
    bike:['Vận tốc (m/s)',[0,4.4,-1,10.3],[1,2,3,4],[1,5,9],t=>2*t+1,null,[[0,4,1]],'v','t'],
    return:['Vận tốc (m/s)',[0,5.4,-7,5.2],[1,2,3,4,5],[-6,-3,2,4],t=>2*t-6,null,[[0,3,-1],[3,5,1]],'v','t'],
    brake:['Vận tốc từ lúc thấy chướng ngại (m/s)',[0,5,-3,24],[0.8,2,3,4.8],[10,20],t=>Math.min(20,Math.max(0,24-5*t)),null,[[0,0.8,1],[0.8,4.8,1]],'v','t'],
    twice:['Vận tốc (m/s)',[0,6.4,-2.5,10],[1,2,3,4,5,6],[-1,4,8],t=>t*t-6*t+8,null,[[0,2,1],[2,4,-1],[4,6,1]],'v','t'],
    race:['Hai vận tốc (m/s)',[0,5.3,-1.5,13],[1,2,3,4,5],[2,6,12],()=>6,t=>2+2*t,[],'v','t'],
    temp:['Nhiệt độ (°C)',[0,3.25,0,33],[1,2,3],[10,20,29],t=>20+t*t,null,[[0,3,1]],'T','t'],
    power:['Công suất (kW) theo phút',[0,33,0,7],[10,20,30],[1,3,6],t=>3+0.1*t,null,[[0,30,1]],'P','t'],
    inflow:['Lưu lượng vào và ra (m³/h)',[0,5.4,-1,7],[1,2,3,4,5],[1,3,6],t=>Math.max(0,Math.min(3*t,10-2*t)),()=>1,[],'r','t']
  };
  function show(canvas, spec, angle) {
    if (spec.outer) solid(canvas,{...spec,theta:angle});
    else graph(canvas,spec);
  }
  function quiz(canvas,key) {
    const [,box,xt,yt,f,g,area,vertical,letter]=figures[key];
    const domain=letter==='t'||key==='walk'||key==='broken'||key==='piece'?[0,xt.at(-1)]:undefined;
    show(canvas,box.outer ? box : {box,xt,yt,f,g,area,vertical,letter,domain});
  }
  return {labs,show,quiz,figures};
})();
