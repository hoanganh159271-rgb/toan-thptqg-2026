/* Từng mô hình dùng đúng đơn vị của thanh điều khiển. Thời điểm xuất phát
   là mốc chung của hai vật, kể cả khi mốc đó khác với đồng hồ trong đề. */
(function () {
  'use strict';
  const {sin, cos, PI, sqrt, hypot, min, max, acos, atan2} = Math;
  const deg = PI / 180, root2 = sqrt(2);
  const fmt = (v, digits = 2) => Number(v.toFixed(digits)).toString().replace('.', ',').replace('-', '−');
  const vec = v => '(' + v.map(x => fmt(x)).join('; ') + ')';
  const scale = (p, k) => p.map(x => x*k);
  const add = (a, b, k = 1) => a.map((x, i) => x + k*b[i]);
  const norm = p => hypot(...p);
  const dist = (a,b) => norm(add(a,b,-1));
  const origin = [0,0,0];
  const clock = (hours, minutes) => {
    const s = Math.round(3600*hours + minutes*60);
    return [Math.floor(s/3600), Math.floor(s/60)%60, s%60].map(v => String(v).padStart(2,'0')).join(':');
  };
  const labs = {};
  const control = (label, unit, min, max, step, start) => ({label, unit, min, max, step, start});
  const time = (end, unit='phút', start=0, step=0.01) => control('Thời gian', unit, 0, end, step, start);
  function lab(key, title, note, controls, state, extra = {}) {
    labs[key] = {id:key, title, note, controls, state, ...extra};
  }

  lab('radar', 'Đường bay AB', 'Kéo thanh Đã bay để đưa máy bay qua M và N. H là chân đường vuông góc từ O tới AB. Chuyển sang hình 3D để xem độ cao của đường bay.',
    [control('Đã bay', '%', 0, 100, 0.1, 26),control('Bán kính', 'km', 4, 16, 0.1, 10)], (u,R) => {
      const A=[-12,-3,5], B=[12,9,5], delta=add(B,A,-1), L=norm(delta);
      const xyz = t => add(A,delta,t);
      const H=xyz(0.45), P=xyz(u/100), d=norm(P), h=norm(H);
      const w=sqrt(max(0,R*R-h*h))/L, lo=max(0,0.45-w), hi=min(1,0.45+w);
      const inside=d<=R+1e-8;
      return {A,B,L,H,h,P,d,R,inside,lo,hi,xyz,metrics:[
        ['OP',fmt(d)+' km'],['Tín hiệu',inside?'Trong vùng':'Ngoài vùng'],['Vị trí P',vec(P)]]};
    },{rotatable:true, crossSection:true, stops:[['Đến H',45]], angle:[-0.18,0.4]});

  // Mặt bằng và khoảng cách thực theo thời gian, giữ cả toạ độ z khi tính.
  function motion(id, title, note, timer, position, extra={}) {
    lab(id, title, note, [timer,...(extra.height?[extra.height]:[])], (t,h) => {
      const at = s => position(s,h);
      const [a,b] = at(t);
      const d = dist(a,b);
      const metrics = [['Khoảng cách',fmt(d)+' km']];
      if(extra.clock) metrics.push(['Đồng hồ', extra.clock(t)]);
      if(extra.radius) {
        const on=!extra.active || (t >= extra.active[0] && t <= extra.active[1]);
        metrics.push(['Ra đa',!on?'Đang tắt':d<=extra.radius+1e-8?'Phát hiện':'Ngoài vùng']);
      } else if(id==='vi') metrics.push(['Mức 5 km', d < 5-1e-9?'Chưa đạt':'Đạt tại t này']);
      else if(id==='iv') metrics.push(['Tàu B',t<1?'Đi về Bắc':'Đi về Đông']);
      else if(id==='vd63') metrics.push(['Chênh cao','1 km']);
      else if(id==='ii') metrics.push(['Hai máy bay',d<1e-8?'Gặp nhau':'Khác vị trí']);
      return {at,a,b,d,metrics};
    },{motion:true,names:['A','B'],...extra});
  }
  motion('vd61','Tàu và hải đăng','Mặt bằng Oxy. Khi tàu gần O nhất, đoạn nối O với tàu vuông góc đường đi.',
    time(60,'phút',10,0.1), t=>[origin,[-10+t/5,-5+16*t/60,0]],
    {names:['O','T'], clock:t=>clock(9,t), stops:[['Gần nhất',30]]});
  motion('vd62','Máy bay và trạm O','Vòng tròn là tiết diện ở độ cao 12 km. Đồ thị bên dưới dùng khoảng cách thực đến O. Vạch ngang ứng với 85 km.',
    time(20,'phút',2),t=>[origin,[-123+12*t,-86+9*t,12]],
    {names:['O','M'],radius:85, stops:[['Vào',4.4],['Gần nhất',10],['Ra',15.6]]});
  const flight = (t,h) => [[-60+12*t,0,10],[0,-40+9*t,h]];
  motion('vd63','Hai đường bay','Nhìn từ trên xuống, hai đường bay cắt nhau. Đồ thị d(t) tính cả độ chênh 1 km theo phương đứng.',
    time(10,'phút',2),t=>flight(t,11),{stops:[['Gần nhất',4.8],['Thử 9,6 phút',9.6]]});
  motion('vd64','Thời gian bay có hạn','Đoạn nét đứt sau 2 giờ chỉ là phần kéo dài giả định. Tìm điểm thấp nhất thuộc phần nét liền.',
    time(2,'giờ',0.6),t=>[origin,[-30+6*t,-15+8*t,2]],
    {names:['O','K'], extend:3.6, stops:[['Hết chuyến',2]]});
  motion('c24','Hai tàu P và Q','Đoạn màu cam nối hai tàu cùng lúc. So sánh vị trí khi từng tàu đi qua giao điểm với lúc gần nhất.',
    time(3.5,'giờ',0.75),t=>[[20*t,0,0],[30,-40+20*t,0]],
    {names:['P','Q'],clock:t=>clock(8,60*t),stops:[['P qua',1.5],['Gần nhất',1.75],['Q qua',2]]});
  motion('i','Đồng hồ chung','Bắt đầu lúc 8 giờ 10. A đã đi được 10 km trước khi B khởi hành. Mỗi phút sau đó, mỗi tàu đi 1 km.',
    time(35,'phút',6,0.1),t=>[[-20+t,0,0],[0,-15+t,0]],
    {clock:t=>clock(8,10+t),stops:[['B bắt đầu',0],['Gần nhất',17.5]]});
  motion('ii','Qua giao điểm khác lúc','Đánh dấu hai thời điểm cả A và B lần lượt qua giao điểm rồi xem đoạn nối còn dài bao nhiêu.',
    time(9,'phút',3),t=>[[-60+12*t,0,10],[0,-36+9*t,10]],
    {stops:[['B qua',4],['Gần nhất',4.64],['A qua',5]]});
  motion('iii','Hai khoảng thời gian','Vòng tròn là lát cắt ngang ở độ cao 18 km. Dòng cuối sáng khi máy bay đủ gần và trạm đang bật. Khi đó trạm mới phát hiện máy bay.',
    time(14,'phút',3,0.1),t=>[origin,[-60+10*t,24,18]],
    {names:['O','M'],clock:t=>clock(9,t),radius:50,active:[4,12],window:[2,10],stops:[['Bật trạm',4],['Ra khỏi vùng',10],['Tắt sau phút 12',12.1]]});
  motion('iv','Đổi hướng tại giờ thứ nhất','Điểm gấp khúc là vị trí B khi đổi hướng. So sánh chiều dài đoạn nối ở đầu, lúc rẽ và cuối hành trình.',
    time(5,'giờ',0.5),t=>[[-12+3*t,0,0],[2*max(t-1,0),-8+4*min(t,1),0]],
    {turn:1,stops:[['Đổi hướng',1],['Kết thúc',5]]});
  motion('vi','Thay đổi độ cao h','Hình trên là mặt bằng Oxy. Đặt t ở lúc gần nhất rồi tăng h, quan sát đáy đồ thị d(t) so với mức 5 km.',
    time(10,'phút',4.8),flight,{level:5,height:control('Độ cao h','km',10,18,0.1,11),stops:[['Gần nhất',4.8]]});

  lab('vd52','Hai hướng tại điểm rẽ','Đường đứt nét là chiều ngược của hướng cũ. Quay hình để thấy vì sao góc giữa hai vectơ cần đo từ cùng gốc.',
    [control('Thành phần z sau rẽ','km/h',-400,400,5,-10)], z=>{
      const a=[400,300,20], b=[300,400,z];
      const angle=acos((240000+20*z)/norm(a)/norm(b))/deg;
      return {a,b,angle,metrics:[['Góc đổi hướng',fmt(angle)+'°'],['Góc bù',fmt(180-angle)+'°']]};
    },{rotatable:true,angle:[-0.9,1.1]});

  for(const id of ['vd53','c15','v']) {
    const basic=id==='vd53', steer=id==='v', speed=basic?750:500;
    const ctrl=steer?control('Mũi lệch về Nam','°',0,30,0.01,5):control('Gió về Bắc','m/s',0,60,1,basic?25:15);
    lab(id,steer?'Giữ đúng hướng Đông':'Tam giác vận tốc',
      steer?'Kéo góc mũi cho đến khi thành phần theo Bắc gần 0. Đường chéo xanh lam là vận tốc so với không khí.':
        'Giữ hướng mũi cố định rồi tăng gió Bắc. Độ lệch được đo từ phương Đông đến vectơ tổng màu xanh ngọc.',
      [ctrl],u=>{
        const w=steer?100:3.6*u, angle=steer?u*deg:0;
        const air=[speed*cos(angle),-speed*sin(angle)], ground=add(air,[0,w]);
        return {air,w,ground,speed,metrics:[['Gió',fmt(w)+' km/h'],[steer?'Theo Bắc':'Góc lệch',steer?fmt(ground[1])+' km/h':fmt(atan2(ground[1],ground[0])/deg)+'°'],['Tốc độ thực',fmt(norm(ground))+' km/h']]};
      },steer?{stops:[['Bù gió',11.54]]}:{});
  }
  // Trục hoành là thời gian, không phải khoảng cách ngang.
  function altitude(id, title, note, timer, z0, rate, goal, unit, stamp) {
    lab(id,title,note,[timer],t=>{
      const alt=s=>max(id==='vd54'?0:-Infinity,z0+rate*s);
      const metrics=[['Toạ độ z',fmt(alt(t))+ ' '+unit]];
      if(stamp)metrics.push(['Đồng hồ',stamp(t)]);
      if(id==='c4')metrics.push(['Độ sâu',fmt(-alt(t))+' m']);
      if(id==='vd54')metrics.push(['Hạ mỗi giây',fmt(-rate)+' m']);
      return {alt,goal,unit,metrics};
    },{altitude:true});
  }
  altitude('vd54','Độ cao khi hạ cánh','Đây là đồ thị theo thời gian. Độ dốc biểu thị mức giảm độ cao mỗi giây. Đường nằm ngang khi máy bay đã chạm đất.',
    time(180,'s',34,0.1),600,-75*sin(3*deg),0,'m');
  altitude('c4','Mặt nước và độ sâu','Trên mặt nước z = 0. Khi tàu đi xuống, toạ độ z âm hơn còn độ sâu tăng lên.',
    time(4,'phút',0,0.1),-50,-4000/60,0,'m');
  altitude('c9','Độ cao theo phút','Từ 9 giờ đến 9 giờ 05 máy bay tăng độ cao 1 km. Kéo đến lúc đường bay gặp mức 10 km.',
    time(25,'phút',5,0.1),6,0.2,10,'km',t=>clock(9,t));
  altitude('c10','Khinh khí cầu','Lúc bắt đầu, điểm biểu diễn đã ở trên trục thời gian. Đường ngang là độ cao mục tiêu.',
    time(4,'giờ',0.5),0.2,0.6,2,'km');
  altitude('c11','Mốc quan sát 6 giờ 40','Theo dõi đồng hồ từ khi biết độ cao 6 km. Chỉ tính số phút trôi qua sau mốc này.',
    time(8,'phút',0,0.1),6,1,null,'km',t=>clock(6,40+t));

  for(const [id,title,note,start,delta,maxT,unit,step,initial,names,landmarks] of [
    ['c6','Từ A tới B','Sau 30 phút tàu ở B. Kéo tiếp đến 60 phút để đọc độ dời trong một giờ.',[10,20,0],[6,8,0],60,'phút',1,15,['A','B'],[0,30]],
    ['c7','Hai chặng bằng nhau','Kéo qua B rồi đến C. Hai khoảng thời gian 10 phút tương ứng hai đoạn bằng nhau.',[100,50,5],[100,50,5],20,'phút',0.5,7,['A','B','C'],[0,10,20]],
    ['c8','Tỉ lệ DH và DK','Trục được chia thành bốn phần bằng nhau. Xác định vị trí H sau ba phần.',[1000,600,14],[12,8,2],40,'s',1,10,['D','H','K'],[0,30,40]]
  ]) {
    lab(id,title,note,[time(maxT,unit,initial,step)],t=>{
      const r=t/(id==='c6'?30:id==='c7'?10:40);
      return {names,landmarks,start,metrics:[['Vị trí',vec(add(start,delta,r))],['Độ dời',vec(scale(delta,r))]]};
    },{track:true,stops:names.slice(1).map((n,i)=>['Đến '+n,landmarks[i+1]])});
  }
  lab('c1','Từ vectơ tới tốc độ','Kéo thành phần z từ âm sang dương. Hai giá trị đối nhau cho cùng độ dài dù vectơ hướng lên hoặc xuống.',
    [control('Thành phần z','m/s',-7,7,0.5,3)],z=>{
      const a=[2,-6,z];
      return {a,metrics:[['Vận tốc',vec(a)],['Tốc độ',fmt(norm(a))+' m/s']]};
    },{rotatable:true,angle:[0.65,0.18]});
  for(const id of ['c2','c3']) {
    const same=id==='c2', a=same?[300,200,400]:[300,400,0];
    lab(id, same?'Nhân vận tốc với một số':'Đổi độ lớn và chiều',
      same?'Độ dài hai mũi tên có cùng tỉ lệ với tốc độ. Đổi hệ số rồi quan sát cả ba thành phần.':
        'Cùng phương, ngược chiều. Tăng tốc độ B để thấy độ dài thay đổi nhưng hướng giữ nguyên.',
      [same?control('Hệ số','lần',0.5,4,0.1,3):control('Tốc độ B','km/h',200,1000,10,600)],u=>{
        const b=scale(a,same?u:-u/500);
        return {a,b,metrics:[['Tốc độ A',fmt(norm(a))+' km/h'],['Vận tốc B',vec(b)]]};
      });
  }
  lab('c5','Độ lớn lực cản','Lấy lực cản ở 900 km/h làm đơn vị. So sánh tỉ lệ hai lực khi tăng vận tốc.',
    [control('Tốc độ sau','km/h',750,1100,5,920)],u=>({ratio:(u/900)**2,metrics:[['F₂ / F₁',fmt((u/900)**2,3)],['Tốc độ sau',u+' km/h']]}));
  lab('c16','Cộng vận tốc trong nước','Đổi độ mạnh hải lưu. Vectơ dòng chảy nằm ngang, do đó thành phần theo Oz của tổng luôn là −4.',
    [control('Hệ số hải lưu','lần',0,2,0.05,1)],k=>{
      const a=[11,7,-4], b=add(a,[4,2,0],k);
      return {a,b,metrics:[['Thiết bị',vec(a)],['Vận tốc thực',vec(b)]]};
    },{rotatable:true,angle:[0.34,0.98]});
  lab('vii','Vòng tròn có thể tới','Sau t giờ, B đi thẳng được 20t km. Kéo đến lần đầu điểm A chạm vòng tròn tâm O. Đoạn OA khi ấy cho hướng đi của B.',
    [time(5,'giờ',2)],t=>{
      const a=[30+10*t,40], radius=20*t;
      return {a,radius,metrics:[['OA',fmt(norm(a))+' km'],['B đi được',fmt(radius)+' km'],['Hướng OA',fmt(atan2(40,a[0])/deg)+'°']]};
    },{stops:[['Điểm hẹn',4.06]]});
  const cube=[[0,0,0],[20,0,0],[20,20,0],[0,20,0],[0,0,20],[20,0,20],[20,20,20],[0,20,20]];
  lab('c25','Hai đường chéo mặt','Kéo xoay hình để phân biệt hai mặt. Đoạn nối hai kiến là khoảng cách trong không gian. Kiến tới đích trước sẽ đứng chờ.',
    [time(14.15,'s',2)],t=>{
      const a=add(cube[0],[0,1,1],min(20,t*root2));
      const b=add(cube[3],[1,-1,0],min(20,t*3/root2));
      return {a,b,cube,metrics:[['Khoảng cách',fmt(dist(a,b),3)+' cm'],['Kiến đen',b[0]===20?'Đã tới B':'Đang đi']]};
    },{rotatable:true,stops:[['Gần nhất',3.72],['Kiến đen đến B',9.43]]});
  lab('chop','Hai đường vuông góc','Bắt đầu với một chiều cao thử. Thay đổi SA đến khi tích vô hướng gần 0. Kéo xoay để thấy M trên SB và N trên SC. Đừng đo góc trực tiếp trên hình chiếu.',
    [control('Chiều cao SA','',0.4,1.8,0.001,0.88)],h=>{
      const A=origin,B=[1,0,0],C=[0.5,sqrt(3)/2,0],S=[0,0,h],M=add(scale(B,0.75),S,0.25),N=add(scale(C,1/3),S,2/3);
      return {vertices:[A,B,C,S,M,N],metrics:[['AN · CM',fmt(h*h/6-5/24,5)],['Thể tích',fmt(sqrt(3)*h/12,4)]]};
    },{rotatable:true,stops:[['Gần vuông góc',1.118]],angle:[0.18,0.39],worksheet:[sqrt(5)/2]});
  lab('day','Hợp lực bốn dây','Kéo tăng góc nghiêng của dây với mặt ngang. Khi trục dây gần thẳng đứng hơn, lực căng cần thiết giảm.',
    [control('Góc với mặt ngang','°',20,65,1,45)],u=>{
      const top=[0,0,Math.tan(u*deg)*root2];
      return {top,metrics:[['Thành phần đứng','20 kN'],['Mỗi dây',fmt(20/sin(u*deg))+' kN']]};
    },{rotatable:true,stops:[['Góc của đề',45]]});
  for (const id of ['khung','khung2']) {
    const [a,b,c]=id==='khung'?[40,50,60]:[50,60,70];
    // AB² = 4(y² + z²), AC² = 4(x² + z²), AD² = 4(x² + y²).
    const x=sqrt((b*b+c*c-a*a)/8), y=sqrt((a*a+c*c-b*b)/8), z=sqrt((a*a+b*b-c*c)/8);
    const vertices=[[x,y,z],[x,-y,-z],[-x,y,-z],[-x,-y,z]];
    lab(id,'Tổng khoảng cách tới bốn đỉnh','Chọn một đỉnh, rồi kéo M qua G theo đường nối G với đỉnh đó. Mô hình cho thử các vị trí, còn chứng minh cần xét mọi điểm M.',
      [control('Từ tâm về đỉnh','%',-33,100,1,60), control('Đỉnh chọn (1–4)','',1,4,1,1)],(s,k)=>{
        const m=scale(vertices[k-1],s/100), sum=vertices.reduce((acc,v)=>acc+dist(m,v),0);
        return {vertices,m,metrics:[['Đỉnh','ABCD'[k-1]],['GM',fmt(norm(m))+' cm'],['Tổng',fmt(sum)+' cm']]};
      },{rotatable:true,stops:[['M trùng G',0]], angle:[0.74,0.31]});
  }
  lab('goc','Bốn vectơ đơn vị','Giữ một hướng thẳng đứng. Ba hướng còn lại cách đều nhau quanh trục. So sánh góc nhỏ nhất khi hạ và nâng cả ba đầu mút.',
    [control('Góc với hướng đứng','°',60,150,0.01,90)],u=>{
      const z=cos(u*deg), r=sin(u*deg);
      const vertices=[[0,0,1],...[0,1,2].map(j=>[r*cos(j*2*PI/3),r*sin(j*2*PI/3),z])];
      const a=acos(z*z-0.5*r*r)/deg;
      return {vertices,metrics:[['Góc ở bộ ba',fmt(a)+'°'],['Góc nhỏ nhất',fmt(min(a,u))+'°'],['Tổng 6 tích',fmt(3*(z+z*z-0.5*r*r),3)]]};
    },{rotatable:true,stops:[['Tứ diện đều',109.47]],angle:[0.3,0.39]});
  // Khi mở bài lần đầu, ẩn các số đo có thể tiết lộ đáp án.
  for (const [key,masked] of Object.entries({
    vd52:['Góc đổi hướng','Góc bù'], vd53:['Góc lệch'], c15:['Tốc độ thực'],
    c3:['Vận tốc B'], day:['Mỗi dây']
  })) labs[key].masked=masked;
  window.VectorModels = {labs,fmt,norm,dist,add,scale};
})();
