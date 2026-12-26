/* Mỗi bài có trạng thái toán học riêng. Tất cả hình vẽ dùng cùng bộ chiếu 2D/3D. */
(function () {
  'use strict';
  const {labs,fmt,add,scale,norm,dist}=window.VectorModels;
  const {sin,cos,hypot,sqrt,PI}=Math, r3=sqrt(3),r2=sqrt(2),deg=PI/180;
  const O=[0,0,0],mix=(a,b,t)=>add(a,add(b,a,-1),t);
  const series=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  const ring=(r,z)=>series(64,t=>[r*cos(2*PI*t),r*sin(2*PI*t),z]);
  const ctrl=(label,unit,min,max,step,start)=>({label,unit,min,max,step,start});
  const coord=(p,k=2)=>'('+p.map(x=>fmt(x,k)).join('; ')+')';
  function lab(id,title,note,controls,state,paint,extra={}){
    labs[id]={id,title,note,controls,state,paint,...extra};
  }
  function pens(g,f){
    return {
      edge:(a,b,c=g.gray,w=1.5,d)=>g.line(f(a),f(b),c,w,d),
      wire:(pts,c=g.gray,w=1.5,d)=>g.path(pts.map(f),c,w,d),
      face:(pts,c=g.teal,tint='1c')=>g.path(pts.map(f),c,1.5,[],c+tint),
      dot:(a,name,c=g.ink,x=0,y=-16,r=4)=>g.point(f(a),c,name,x,y,r),
      arrow:(a,b,c)=>g.arrow(f(a),f(b),c),
      loop:(a,r,c,tint='0b')=>g.circle(f(a),r*f.k,c,1.7,c+tint)
    };
  }

  lab('qnphao','Trải hai chặng bay lên mặt phẳng',
    'Kéo M dọc tuyến OQ. Đường đứt nét nối hai đầu mút sau khi trải phẳng. Thử đặt M ngoài đoạn OQ rồi đổi sang hình 3D.',
    [ctrl('Tọa độ dọc tuyến','m',-20,190,0.01,76)],t=>{
      const u=[0.6,0.8,0],A=[78,4,25],B=[58,144,9],M=scale(u,t);
      const d=dist(A,M)+dist(M,B);
      return {A,B,M,u,t,d,metrics:[['AM',fmt(dist(A,M))+' m'],['MB',fmt(dist(M,B))+' m'],['Tổng đường bay',fmt(d)+' m']]};
    },({A,B,M,u,t},g)=>{
      const solid=g.view.solid, a=solid?A:[50,65],b=solid?B:[150,-41];
      const axis=v=>solid?scale(u,v):[v,0],m=axis(t),lo=axis(-24),hi=axis(194);
      const f=solid?g.space([a,b,lo,hi]):g.fit([a,b,lo,hi]);
      const {edge,face,dot,arrow}=pens(g,f);
      face([a,axis(50),m],g.blue);face([b,axis(150),m],g.teal);
      if(!solid)edge(a,b,g.orange,2,g.dash);
      arrow(lo,hi,g.muted);
      edge(a,axis(50),g.blue,1.8,g.dash);edge(b,axis(150),g.teal,1.8,g.dash);
      edge(a,m,g.blue,3.2);edge(m,b,g.teal,3.2);
      dot(axis(0),'O',g.muted,0,16);dot(axis(100),'Q',g.muted,0,16);
      dot(a,solid?'A':'A’',g.blue);dot(b,solid?'B':'B’',g.teal,0,16);
      dot(m,'M',g.orange,0,-17,6);
    },{crossSection:true,rotatable:true,angle:[-0.24,0.73],stops:[['Tại Q',100],['Thẳng hàng',111.32]]});

  lab('nadrone','Dời chặng QB về điểm P',
    'Kéo hai tọa độ của P. Nét cam là quãng đi bộ. Nét đứt A’B’ cho biết P cần nằm ở đâu để hai chặng ghép thành đường thẳng.',
    [ctrl('Hoành độ a','',-1,2.5,.05,0.4),ctrl('Tung độ b','',0,2.5,.05,1.65)],(a,b)=>{
      const A=[2,1,1],P=[a,b,0],Q=[a-.4,b,0],B=[-1.4,2,3];
      const d=100*(dist(A,P)+dist(Q,B));
      return {A,B,P,Q,d,metrics:[['Q trên mặt đất',coord(Q.slice(0,2))],['AP + QB',fmt(d)+' m'],['Đi bộ','40 m']]};
    },({A,B,P,Q},g)=>{
      const U=[2,1,-1],V=[-1,2,3],base=[[-1.6,0,0],[2.55,0,0],[2.55,2.55,0],[-1.6,2.55,0]];
      const {face,edge,dot,arrow}=pens(g,g.space([...base,U,A,B,V]));
      face(base);edge(A,U,g.gray,1.4,g.dash);edge(B,V,g.gray,1.4,g.dash);
      edge(U,V,g.orange,1.9,g.dash);
      edge(U,P,g.blue,1.7,g.dash);edge(P,V,g.teal,1.7,g.dash);
      edge(A,P,g.blue,3);edge(Q,B,g.teal,3);arrow(P,Q,g.orange);
      dot(A,'A',g.blue);dot(B,'B',g.teal,-9);dot(U,'A’',g.muted,0,14);dot(V,'B’',g.muted,11);
      dot(P,'P',g.orange,9,14);dot(Q,'Q',g.orange,-12,-13);
    },{rotatable:true,angle:[.22,.51]});

  lab('hcmray','Xoay ray quanh A',
    'Hình nhìn từ trên xuống. K là hình chiếu của robot xuống sàn. So sánh đoạn màu cam với khoảng cách cố định từ tâm I tới vách.',
    [ctrl('Góc ray với Ox','°',0,180,1,145)],a=>{
      const A=[-2,6],K=[4,-2],I=[1,2],u=[cos(a*deg),sin(a*deg)],H=add(A,u,6*u[0]-8*u[1]);
      const n=[.6,.8],d=.6*H[0]+.8*H[1]+17.8,F=add(H,n,-d);
      return {A,K,I,u,H,F,d,metrics:[['H trên sàn',coord(H,1)],['IH',fmt(dist(I,H))+' m'],['Tới vách',fmt(d)+' m']]};
    },({A,K,I,u,H,F},g)=>{
      const J=[-11,-14],U=[-17.4,-9.2],V=[-4.6,-18.8],T=add(A,u,11),W=add(A,u,-11);
      const f=g.fit([U,V,[10,10],[-12,13]],0,g.H,23),{loop,edge,dot}=pens(g,f);
      loop(I,5,g.teal,'13');edge(U,V,g.ink,4);g.label('Vách',f(U),g.ink,0,14);
      edge(I,J,g.gray,1.5,g.dash);edge(A,K,g.gray,1.5,g.dash);
      edge(mix(A,W,.48),mix(A,T,.48),g.blue,2.3);
      edge(A,H,g.blue,3);edge(H,K,g.teal,1.8);edge(H,F,g.orange,2.7);
      dot(A,'A',g.blue);dot(K,'K',g.teal,9,14);dot(I,'I',g.muted,12,0,3);
      dot(F,'',g.orange);dot(H,'H',g.orange,-12,12,5);
    },{stops:[['Ray ngang',0],['Ray dọc',90]]});

  lab('thmat','Hai hình chiếu có trọng số',
    'Thay đổi hai hệ số. Các đoạn đứt nét là khoảng cách từ B và C tới P. Mũi tên cam chỉ hướng pháp tuyến. Thử làm tổng lớn hơn nữa bằng cách thay đổi c.',
    [ctrl('Hệ số a','',1,3000,1,1800),ctrl('Hệ số c','',-2400,2400,10,500)],(a,c)=>{
      // Tịnh tiến gốc về A.
      const n=[a,2025,c],u=scale(n,1/norm(n)),B=[0,2,0],C=[1,0,0];
      const p=[u[1],-u[0],0],e=scale(p,1/norm(p)),v=[-e[1]*u[2],e[0]*u[2],e[1]*u[0]-e[0]*u[1]];
      const h1=2*u[1],h2=u[0],total=2025*h1+2026*h2;
      return {B,C,u,e,v,h1,h2,total,metrics:[['h₁',fmt(h1,3)],['h₂',fmt(h2,3)],['Tổng có trọng số',fmt(total,3)]]};
    },({B,C,u,e,v,h1,h2},g)=>{
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>add(scale(e,x*1.9),v,y*1.35));
      const D=add(B,u,-h1),E=add(C,u,-h2),N=scale(u,1.55);
      const {face,edge,arrow,dot}=pens(g,g.space([...corners,N,B,C]));
      face(corners,g.blue,'24');dot(corners[0],'P',g.blue,0,15,2);
      for(const [a,b,c,name] of [[B,D,g.teal,'B'],[C,E,g.blue,'C']]){
        edge(O,a,c);edge(a,b,c,2.6,g.dash);dot(a,name,c);dot(b,'',c);
      }
      arrow(O,N,g.orange);dot(O,'A',g.ink,0,15);dot(N,'n',g.orange,12,-9,2);
    },{rotatable:true,angle:[.19,.58]});

  lab('hpradar','Đi vào và rời vùng ra đa',
    'Mặt cắt ngang ở độ cao 8 km. Bán kính đường tròn nhỏ hơn bán kính mặt cầu. Các điểm I và J đánh dấu lúc vào và ra.',
    [ctrl('Thời gian bay','phút',0,62,.01,4)],t=>{
      const a=[-506,-35,8],u=[91,75,0],k=800*t/(60*norm(u)),P=add(a,u,k),d=norm(P);
      return {a,u,P,d,metrics:[['Khoảng cách tới O',fmt(d)+' km'],['Tham số λ',fmt(k,3)],['Tín hiệu',d<=417?'Trong vùng':'Ngoài vùng']]};
    },({a,u,P,d},g)=>{
      const R=sqrt(417**2-64),I=add(a,u),J=add(a,u,6),T=add(a,u,7.02);
      const f=g.fit([a,T,[-R,-R],[R,R]],0,g.H,24),{loop,dot,edge}=pens(g,f);
      loop(O,R,g.teal,'10');loop(O,R/2,g.teal,'08');
      edge(a,T,g.muted,1.6,g.dash);edge(I,J,g.teal,3.6);edge(O,P,g.orange,1.7,g.dash);
      dot(a,'A',g.ink,0,15);dot(O,'O’',g.teal,0,15);dot(I,'I',g.teal,-8);dot(J,'J',g.teal,-12);
      g.plane(f(P),-Math.atan2(75,91),d<=417?g.teal:g.orange);
    },{stops:[['Vào vùng',8.85],['Ra khỏi vùng',53.07]]});

  lab('bnsut','Đường bóng và mặt cầu môn',
    'Trục Oy hướng vào sân. Tăng λ cho đến khi bóng chạm mặt phẳng khung thành. Theo dõi đồng thời tung độ, độ cao và thời gian.',
    [ctrl('Tham số λ','',0,2.2,.01,1.4)],k=>{
      const P=[4,20,0],M=add(P,[14,-10,1],k),t=dist(P,M)/25;
      return {P,M,t,metrics:[['y',fmt(M[1])+' m'],['Độ cao',fmt(M[2])+' m'],['Thời gian',fmt(t,4)+' s']]};
    },({P,M},g)=>{
      const gate=[[30.34,0,0],[30.34,0,2.44],[37.66,0,2.44],[37.66,0,0]],K=[32,0,2],floor=[[2,0,0],[40,0,0],[40,21,0],[2,21,0]];
      const {face,wire,dot,edge}=pens(g,g.space([...floor,...gate],26));
      face(floor,g.teal,'12');
      for(let i=1;i<8;i++)edge(mix(gate[0],gate[3],i/8),mix(gate[1],gate[2],i/8),g.gray,1);
      for(let i=1;i<3;i++)edge(mix(gate[0],gate[1],i/3),mix(gate[3],gate[2],i/3),g.gray,1);
      wire(gate,g.blue,3);edge(P,K,g.gray,2,g.dash);edge(P,M,g.teal,3);
      edge(M,[M[0],M[1],0],g.orange,1.8,g.dash);dot(P,'P');dot(K,'K',g.blue,0,18);dot(M,'',g.orange,0,0,6);
    },{rotatable:true,angle:[.3,.39],stops:[['Cầu môn',2]]});

  lab('dnves','Ba đường tròn ở độ cao 50 km',
    'Kéo M theo hai phương để khớp cả ba tín hiệu. Mỗi đường tròn là giao tuyến của mặt phẳng bay và một mặt cầu khoảng cách. Nhãn trên hình là hình chiếu của các vệ tinh.',
    [ctrl('Hoành độ x','km',95,116,.1,108),ctrl('Tung độ y','km',196,218,.1,204)],(x,y)=>{
      const M=[x,y,50],d=[[103,204,62],[106,208,74],[105,212,134]].map(a=>dist(M,a));
      return {M,d,metrics:d.map((r,i)=>['M'+'ABC'[i]+' (km)',fmt(r)+' / '+[13,26,85][i]])};
    },({M},g)=>{
      const f=g.fit([[90,195],[120,226]],0,g.H,18),{loop,edge,dot}=pens(g,f);
      for(const [p,r,c,n] of [[[105,212],13,g.blue,'C’'],[[106,208],10,g.teal,'B’'],[[103,204],5,g.orange,'A’']]){
        loop(p,r,c,'0f');edge(M,p,c,1.6,g.dash);dot(p,n,c,13,-10);
      }
      dot(M,'M',g.ink,-12,13,5);
    });

  lab('nagoc','Chọn đúng nửa mặt phẳng',
    'H và J nằm khác phía AC. Thay đổi độ cao SH và quan sát góc phía J. Bấm “Theo đề” để trở lại tam giác có diện tích 6.',
    [ctrl('Độ cao SH','',.5,6,.05,3)],h=>{
      const v=-r2/hypot(r2,h);
      return {h,v,metrics:[['Diện tích SAB',fmt(2*h)],['Góc SIJ',fmt(Math.acos(v)/deg,1)+'°'],['Cosin',fmt(v,4)]]};
    },({h},g)=>{
      if(g.view.solid){
        const A=O,B=[4,0,0],C=[4,4,0],D=[0,4,0],H=[2,0,0],I=[1,1,0],S=[2,0,h],J=[0,2,0];
        const {face,edge,dot}=pens(g,g.space([A,B,C,D,S]));
        face([A,B,C,D]);face([S,A,C],g.blue);face([S,H,J],g.orange,'25');
        edge(S,D);edge(S,B);edge(S,I,g.orange,2.6);edge(A,C,g.blue,2.2);
        for(const [p,n] of [[A,'A'],[B,'B'],[C,'C'],[D,'D'],[J,'J'],[S,'S'],[I,'I'],[H,'H']])dot(p,n,g.ink,0,p===H?15:-13,3.2);
      }else{
        const S=[r2,h],H=[r2,0],J=[-r2,0],f=g.fit([S,H,J,[0,3.3]]);
        const {face,dot,edge,wire}=pens(g,f);
        face([O,H,S],g.teal);edge(O,J,g.blue,3);edge(O,S,g.orange,3);
        const a=Math.atan2(h,r2);
        wire(series(48,t=>[.72*cos(a+t*(PI-a)),.72*sin(a+t*(PI-a))]),g.orange,3);
        wire([[r2-.18,0],[r2-.18,.18],[r2,.18]],g.muted);
        dot(S,'S',g.orange);dot(O,'I',g.ink,0,15);dot(H,'H',g.teal,0,15);dot(J,'J',g.blue,0,15);
      }
    },{crossSection:true,rotatable:true,masked:['Cosin','Góc SIJ'],stops:[['Theo đề',3]]});

  function skew(id,first){
    lab(id,first?'Từ một điểm M đến BC':'Chân vuông góc trên phần kéo dài',
      first?'M chạy trên SA. N luôn là điểm của BC gần M nhất. K nằm thẳng dưới M. Tìm vị trí làm MN nhỏ nhất.':
      'N chạy từ S đến B. M là hình chiếu lên đường thẳng AD. Chú ý đoạn nét đứt kéo dài qua A.',
      [ctrl(first?'Tỉ lệ AM/AS':'Tỉ lệ SN/SB','%',0,100,.25,first?54:45)],t=>{
        const k=t/100,A=O;
        const B=first?[6,0,0]:[-r3,3,0],C=first?[3,3*r3,0]:[r3,3,0],S=first?[4,0,sqrt(84)]:[0,0,3*r3];
        const M=first?scale(S,k):[-r3*k,0,0],N=first?mix(B,C,(6-4*k)/12):mix(S,B,k);
        const K=first?[4*k,0,0]:[-r3*k,3*k,0],D=[2*r3,0,0],d=dist(M,N);
        return {A,B,C,D,S,M,N,K,d,metrics:[['MK',fmt(dist(M,K))],['KN',fmt(dist(K,N))],['MN',fmt(d,4)+(first?'':' cm')]]};
      },({A,B,C,D,S,M,N,K},g)=>{
        const base=first?[A,B,C]:[A,B,C,D],f=g.space([...base,S,[-(first?0:r3),0,0]]);
        const {face,edge,dot}=pens(g,f);
        face(base,g.teal);for(const p of base)edge(S,p);
        if(first){edge(S,A,g.blue,2.6);edge(B,C,g.blue,2.6);edge(S,[4,0,0],g.muted,1.5,g.dash);}
        else {edge(A,D,g.blue,2.6);edge(S,B,g.blue,2.6);edge([-r3,0,0],A,g.blue,2,g.dash);}
        edge(M,K,g.teal,2,g.dash);edge(K,N,g.teal,2,g.dash);edge(M,N,g.orange,3.4);
        base.forEach((p,i)=>dot(p,'ABCD'[i],g.ink,0,i===0?15:-15,3));
        dot(S,'S');dot(M,'M',g.orange,-10);dot(N,'N',g.orange,11);dot(K,'K',g.teal,0,15,3);
      },{rotatable:true,angle:first?[-.52,.72]:[.41,.58],stops:[['Thử vị trí gần nhất',first?18.75:75]]});
  }
  skew('thcheo',true);skew('hpthoi',false);

  lab('hcmcau','Tìm tâm cách đều bốn đỉnh',
    'Tâm thử I luôn nằm trên hai mặt phẳng trung trực. Mặt cầu màu xanh đi qua C và D. Kéo I để đồng thời chạm A và B.',
    [ctrl('Hoành độ của I','dm',-1,5,.02,2.4)],x=>{
      const A=[1,r3,0],B=[1,-r3,0],C=[0,0,r2],D=[0,0,2*r2],I=[x,0,1.5*r2];
      const r=dist(I,C),a=dist(I,A);
      return {A,B,C,D,I,r,a,metrics:[['IA = IB',fmt(a,3)+' dm'],['IC = ID',fmt(r,3)+' dm'],['Chênh lệch',fmt(Math.abs(r-a),3)+' dm']]};
    },({A,B,C,D,I,r},g)=>{
      // Trong phép chiếu vuông góc, đường bao của mặt cầu là đường tròn.
      const [yaw,elev]=g.view.angle;
      const right=[cos(yaw),-sin(yaw),0],up=[sin(yaw)*sin(elev),cos(yaw)*sin(elev),cos(elev)];
      const f=g.space([O,A,B,C,D,[0,0,4],...[-1,1].flatMap(k=>[add(I,right,k*r),add(I,up,k*r)])],25);
      const {edge,face,loop,dot}=pens(g,f);
      loop(I,r,g.teal,'10');
      edge(O,[0,0,4],g.gray,1.5,g.dash);edge(A,O);edge(B,O);
      face([A,B,D],g.blue);face([C,D,B],g.blue,'23');edge(A,C,g.blue);
      for (const [p,n] of [[A,'A'],[B,'B'],[C,'C'],[D,'D']]){
        edge(I,p,n==='A'||n==='B'?g.orange:g.teal,2,g.dash);dot(p,n,g.ink,p===C||p===D?-11:4,p===B?15:-12);
      }
      dot(O,'O',g.muted,0,15,3);dot(I,'I',g.teal,10,14,5);
    },{rotatable:true,angle:[-.38,.43]});

  lab('bnly','Phần chiếm chỗ trong ly đầy',
    'Xem riêng góc lập phương lọt vào ly. Chấm O là đỉnh dưới. Khi nhúng sâu hơn, thiết diện ở miệng ly vẫn là tam giác đều.',
    [ctrl('Độ sâu của O','cm',0,4,.05,3)],h=>{
      const tri=[0,2*PI/3,4*PI/3].map(t=>[r2*h*cos(t),r2*h*sin(t),0]);
      const k=h*r3,V=k**3/6;
      return {tri,P:[0,0,-h],V,metrics:[['Cạnh bị cắt',fmt(k)+' cm'],['Diện tích lát',fmt(3*r3*h*h/2)+' cm²'],['Nước tràn',fmt(V)+' cm³']]};
    },({tri,P},g)=>{
      const rim=ring(4*r2,0),floor=ring(4*r2,-12),f=g.space([...rim,...floor],21),{edge,wire,face,dot}=pens(g,f);
      face(floor,g.blue,'15');wire(rim,g.blue,2);
      const yaw=g.view.angle[0];
      for(const k of [-1,1]){
        const p=[k*4*r2*cos(yaw),-k*4*r2*sin(yaw),0];edge(p,add(p,[0,0,-12]),g.blue,1.9);
      }
      edge(O,[0,0,-12],g.gray,1.7,g.dash);
      for(const [i,p] of tri.entries())face([P,p,tri[(i+1)%3]],g.orange,'1c');
      face(tri,g.teal,'26');
      if(P[2]<-.4)tri.forEach((p,i)=>dot(p,'ABC'[i],g.teal,0,-13,3));
      dot(P,'O',g.orange,0,15);
    },{rotatable:true,angle:[.31,.52],stops:[['Theo đề',4]]});

  const square=(a,z)=>[[-a,-a,z],[a,-a,z],[a,a,z],[-a,a,z]];
  const triangle=(a,z)=>[0,2*PI/3,4*PI/3].map(t=>[a*cos(t)/r3,a*sin(t)/r3,z]);
  function frustum(lo,hi,g,liquid){
    const f=g.space([...lo,...hi],32),{edge,face,wire,dot}=pens(g,f);
    face(lo,g.blue,'12');
    for(const [i,p] of lo.entries()){
      const j=(i+1)%lo.length;
      if(liquid)face([p,lo[j],liquid[j],liquid[i]],g.blue,'14');
      edge(p,hi[i],g.ink,1.9);
    }
    if(liquid)face(liquid,g.teal,'56');
    wire([...hi,hi[0]],g.teal,2.4);
    if(!liquid){
      const foot=[hi[0][0],hi[0][1],0];
      edge(lo[0],foot,g.orange,2,g.dash);edge(foot,hi[0],g.orange,2,g.dash);
      dot(foot,'H',g.orange,0,15,3);dot(hi[0],'A’',g.teal);dot(lo[0],'A',g.ink,0,15,3);
      g.label('x',f(mix(hi[0],hi[1],.5)),g.teal,0,14);g.label('3x',f(mix(lo[0],lo[1],.5)),g.blue,0,14);
    }else{
      const m=[0,0,liquid[0][2]];edge(O,m,g.orange,2.5,g.dash);dot(m,'',g.orange);
      g.label('h',f(mix(O,m,.5)),g.orange,14,0);
    }
  }
  lab('hnkhung','Cùng lượng dây, khác thể tích',
    'Đường cam đứt nét là chiều cao và hình chiếu cạnh bên. Tăng x làm đáy rộng hơn, nhưng đồng thời hạ thấp khung. Tìm điểm thể tích bắt đầu giảm.',
    [ctrl('Cạnh đáy nhỏ x','cm',1,12.9,.05,8)],x=>{
      const l=70-4*x,h=sqrt(l*l-2*x*x),V=13*x*x*h/3;
      return {x,l,h,V,metrics:[['Cạnh bên',fmt(l)+' cm'],['Chiều cao',fmt(h)+' cm'],['Thể tích',fmt(V,1)+' cm³']]};
    },({x,h},g)=>frustum(square(1.5*x,0),square(x/2,h),g),
    {rotatable:true,angle:[-.48,.47],stops:[['Đáy hẹp',5],['Đáy rộng',12.5]]});

  lab('thnuoc','Mặt nước mở rộng khi bơm',
    'Cứ mỗi phút, chậu nhận thêm cùng một lượng nước. So sánh tốc độ ở phút 0 và phút 14. Cột màu cam cho biết độ sâu hiện tại.',
    [ctrl('Thời gian bơm','phút',0,29.25,.05,6)],t=>{
      const a=Math.cbrt(8+4*t),h=a-2,rate=4/(3*a*a);
      return {a,h,rate,metrics:[['Độ sâu',fmt(h,3)+' dm'],['Cạnh mặt nước',fmt(a,3)+' dm'],['Tốc độ dâng',fmt(rate,4)+' dm/phút']]};
    },({a,h},g)=>frustum(triangle(2,0),triangle(5,3),g,triangle(a,h)),
    {rotatable:true,angle:[-.37,.49],stops:[['Phút 14',14],['Đầy chậu',29.25]]});

  const width=x=>4+2*x/3-x*x/18;
  lab('naho','Cắt hồ thành các lát mỏng',
    'Kéo mặt cắt màu cam dọc theo chiều dài hồ. Hai vị trí đối xứng qua x = 6 có cùng bề rộng, nhưng chiều sâu khác nhau.',
    [ctrl('Vị trí x','m',0,12,.05,4)],x=>{
      const w=width(x),h=1+x/4;
      return {x,w,h,area:w*h,metrics:[['Bề rộng',fmt(w)+' m'],['Độ sâu',fmt(h)+' m'],['Diện tích lát',fmt(w*h)+' m²']]};
    },({x,w,h},g)=>{
      const top=series(60,t=>[12*t,width(12*t),0]),bottom=top.map(([u,v])=>[u,v,-1-u/4]);
      const L=[0,0,-1],R=[12,0,-4],T=[12,0,0],f=g.space([O,L,T,R,...top,...bottom]);
      const {edge,face,wire,dot}=pens(g,f);
      face([O,T,R,L],g.blue,'20');face([L,...bottom,R],g.teal,'0f');
      face([O,...top,T],g.teal,'1f');
      for(const i of [0,60])edge(top[i],bottom[i],g.blue);
      const slice=[[x,0,0],[x,w,0],[x,w,-h],[x,0,-h]];
      face(slice,g.orange,'60');wire([...slice,slice[0]],g.orange,2.6);
      dot(O,'O',g.ink,-11,12);dot(T,'12',g.ink,10,-14);
      g.label('w',f(mix(slice[0],slice[1],.5)),g.orange,-13,-5);
      g.label('h',f(mix(slice[0],slice[3],.5)),g.orange,13,3);
    },{rotatable:true,angle:[-.36,.53],stops:[['Giữa hồ',6],['Cuối hồ',12]]});
})();
