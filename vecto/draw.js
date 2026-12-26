/* Các phép chiếu chỉ phục vụ minh hoạ. Mọi số đo lấy từ toạ độ thật. */
(function () {
  'use strict';
  const {fmt,add,scale,norm,dist}=window.VectorModels;
  const {sin,cos,sqrt,min,max,PI,atan2,hypot}=Math, O=[0,0,0];
  const clamp=(x,a,b)=>min(b,max(a,x));

  function draw(canvas, lab, scene, values, view) {
    const ctx=canvas.getContext('2d'), W=canvas.clientWidth,H=canvas.clientHeight;
    if(!W || !H) return;
    const ratio=window.devicePixelRatio||1;
    if(canvas.width!==Math.round(W*ratio)||canvas.height!==Math.round(H*ratio)) {
      canvas.width=Math.round(W*ratio); canvas.height=Math.round(H*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const dark=document.documentElement.dataset.theme==='dark';
    const [ink,muted,teal,blue,orange,back,gray,red]=dark
      ? ['#e1f3ff','#a3bbc8','#5ee9c6','#94bbff','#ffb875','#132733','#66889b','#f68594']
      : ['#143349','#556f83','#007e6a','#355ec3','#d46418','#f5fafc','#90a9b9','#bf3f55'];
    const id=lab.id,s=scene,t=values[0],font=W<370?12:13;
    ctx.lineJoin='round';ctx.lineCap='round';
    function rect(x,y,w,h,c,r=0) {
      ctx.fillStyle=c; ctx.beginPath();
      if(r && ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
      ctx.fill();
    }
    function path(points,c,width=1.5,pattern=[],fill) {
      ctx.beginPath();
      for(let i=0;i<points.length;i++)ctx[i?'lineTo':'moveTo'](...points[i]);
      if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill();}
      if(c) {ctx.strokeStyle=c;ctx.lineWidth=width;ctx.setLineDash(pattern);ctx.stroke();ctx.setLineDash([]);}
    }
    function line(a,b,c=gray,w,d){path([a,b],c,w,d);}
    function arrow(a,b,c=teal,w=3) {
      if(dist(a,b)<2) return;
      const phi=atan2(b[1]-a[1],b[0]-a[0]),length=min(11,dist(a,b)*0.4);
      const side=offset=>[b[0]-length*cos(phi+offset),b[1]-length*sin(phi+offset)];
      line(a,side(0),c,w);path([b,side(0.41),side(-0.41)],c,1,[],c);
    }
    function circle(p,r,c,w=1.5,fill,dash=[]) {
      ctx.beginPath();ctx.arc(...p,r,0,2*PI);
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      if(c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([]);}
    }
    function text(msg,x,y,c=ink,size=font,align='center',weight=600) {
      ctx.font=weight+' '+size+'px "DM Sans",Arial,sans-serif';
      ctx.textAlign=align; ctx.textBaseline='middle';
      ctx.strokeStyle=back; ctx.lineWidth=3.7;ctx.strokeText(msg,x,y);
      ctx.fillStyle=c;ctx.fillText(msg,x,y);
    }
    const used=[];
    function label(msg,p,c=ink,dx=0,dy=-16) {
      if(!msg)return;
      ctx.font='700 '+(font+1)+'px "DM Sans",Arial,sans-serif';
      const w=ctx.measureText(msg).width/2+3;
      let x,y;
      for(const [u,v] of [[dx,dy],[dx,-dy],[15,-13],[-15,13],[0,-29],[0,29],[24,0],[-24,0]]){
        x=clamp(p[0]+u,w+2,W-w-2);y=clamp(p[1]+v,11,H-11);
        if(!used.some(([a,b,r])=>Math.abs(a-x)<w+r && Math.abs(b-y)<16))break;
      }
      used.push([x,y,w]);
      text(msg,x,y,c,font+1,'center',700);
    }
    function point(p,c=teal,msg='',dx=0,dy=-16,r=4.5) {
      circle(p,r,back,1.7,c);label(msg,p,c,dx,dy);
    }
    function plane(p,theta,c) {
      ctx.save(); ctx.translate(...p);ctx.rotate(theta);
      const k=W<330?0.75:0.93;ctx.scale(k,k);
      const pts=[[17,0],[12,-3],[4,-3],[-4,-14],[-8,-14],[-4,-3],[-11,-2],[-15,-6],[-17,-6],[-15,0],[-17,6],[-15,6],[-11,2],[-4,3],[-8,14],[-4,14],[4,3],[12,3]];
      path(pts,back,1.6,[],c);ctx.restore();
    }
    function fit(pts, top=0,bottom=H,pad=34,centred=false){
      const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
      let x1=min(...xs),x2=max(...xs),y1=min(...ys),y2=max(...ys);
      if(centred){x2=max(x2,-x1);x1=-x2;y2=max(y2,-y1);y1=-y2;}
      const k=min((W-2*pad)/max(0.001,x2-x1),(bottom-top-2*pad)/max(0.001,y2-y1));
      const f=([x,y])=>[W/2+k*(x-(x1+x2)/2),(top+bottom)/2-k*(y-(y1+y2)/2)];
      f.k=k; return f;
    }
    function space(pts, pad=36){
      const [yaw,elev]=view.angle;
      const rotate=([x,y,z])=>[x*cos(yaw)-y*sin(yaw),(x*sin(yaw)+y*cos(yaw))*sin(elev)+z*cos(elev)];
      const mapper=fit(pts.map(rotate),0,H,pad);
      const p=v=>mapper(rotate(v)); p.k=mapper.k;
      return p;
    }
    const range=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
    rect(0,0,W,H,back);
    for(let x=W/2%24;x<=W;x+=24)line([x,0],[x,H],gray+'2d',0.8);
    for(let y=H/2%24;y<=H;y+=24)line([0,y],[W,y],gray+'2d',0.8);
    const dash=[5,5];

    function radar() {
      const {L,h,H:foot,A,B,xyz,lo,hi,R}=s;
      const flat=!view.solid;
      let o,project;
      if(flat) {
        const angle=0.31, u=[cos(angle),sin(angle)],v=[-sin(angle),cos(angle)];
        const part=f=>add(scale(u,(f-0.45)*L),v,h);
        const f=fit([part(0),part(1),[-R,-R],[R,R]],0,H,26);
        o=f(O);project=k=>f(part(k));
        const r=R*f.k;
        const wash=ctx.createRadialGradient(...o,0,...o,r);
        wash.addColorStop(0,teal+'08');wash.addColorStop(1,teal+'28');
        circle(o,r,teal,1.6,wash);
        for(const a of [0.333,0.666])circle(o,r*a,teal+'4a',1,null,[3,4]);
        const nearest=project(0.45);
        const a1=[u[0]*10,-u[1]*10],a2=[-v[0]*10,v[1]*10];
        path([add(nearest,a1),add(add(nearest,a1),a2),add(nearest,a2)],ink,1.6);
        text('R = '+fmt(R)+' km',o[0],o[1]+r*0.76,teal);
      } else {
        const f=space([A,B,[-12,-3,0],[12,9,0],...range(32,j=>[R*cos(2*PI*j),R*sin(2*PI*j),0]),[0,0,R]],25);
        o=f(O);project=k=>f(xyz(k));
        const ring=(z,r)=>range(80,j=>f([r*cos(2*PI*j),r*sin(2*PI*j),z]));
        path(ring(0,R),teal,1.3,[],teal+'12');
        for(let i=0;i<6;i++){
          const a=i*PI/6;
          path(range(44,j=>f([R*cos(j*PI)*cos(a),R*cos(j*PI)*sin(a),R*sin(j*PI)])),teal+'6e',1);
        }
        if(R>=5)path(ring(5,sqrt(R*R-25)),teal,1.3,dash,teal+'18');
        for(const [x,y,z] of [A,B])line(f([x,y,z]),f([x,y,0]),gray,1.4,dash);
        line(f(foot),f([foot[0],foot[1],0]),gray,1,dash);
      }
      const a=project(0),b=project(1),m=project(lo),n=project(hi),p=project(t/100),j=project(0.45);
      line(a,b,blue,2,dash);
      if(hi>lo){
        path([o,m,n],null,0,[],blue+'10');
        line(o,m,blue,1.6);line(o,n,blue,1.6);
        line(m,n,teal,4.5);
        if(lo>0)point(m,teal,'M',-5,-17);
        if(hi<1)point(n,teal,'N',5,-17);
      }
      line(o,j,orange,2.4,dash);
      point(a,blue,'A',-5,17);point(b,blue,'B',7,16);
      point(o,ink,'O',0,16);point(j,orange,'H',-6,-17);
      plane(p,atan2(b[1]-a[1],b[0]-a[0]),s.inside?teal:orange);
      label('P',p,ink,0,23);
    }

    function motion() {
      const end=lab.controls[0].max,total=lab.extend||end, topH=H-(lab.active?110:90);
      const pts=[...s.at(0),...s.at(total)];
      if(lab.turn)pts.push(...s.at(lab.turn));
      const r=lab.radius?sqrt(lab.radius**2-s.b[2]**2):0;
      if(r) pts.push([-r,-r],[r,r]);
      const f=fit(pts,0,topH,23);
      if(r)circle(f(O),r*f.k,teal,1.6,teal+'1a');
      for(let k=0;k<2;k++){
        const track=[s.at(0)[k]];
        if(lab.turn)track.push(s.at(lab.turn)[k]);
        track.push(s.at(end)[k]);
        if(dist(track[0],track[track.length-1])===0)continue;
        const color=k?blue:teal;
        path(track.map(f),color,2.1,dash);
        if(lab.extend)line(f(track[1]),f(s.at(total)[k]),gray,1.7,[2,4]);
        const trace=[track[0]];
        if(lab.turn && t>lab.turn)trace.push(track[1]);
        trace.push(s.at(t)[k]);
        path(trace.map(f),color,3);
        point(f(track[0]),color,'',0,0,3);
        if(lab.turn && k===1)point(f(track[1]),orange,'1 h',20,11,3);
      }
      const a=f(s.a),b=f(s.b);
      line(a,b,orange,2.6);
      point(a,teal,lab.names[0],-10,-14,6); point(b,blue,lab.names[1],12,14,6);
      rect(0,topH,W,H-topH,back);
      line([0,topH],[W,topH],gray+'55',1);
      if(lab.active){
        const X=u=>82+(W-104)*u/total;
        for(const [i,[name,lo,hi,c]] of [['Đủ gần',...lab.window,teal],['Bật trạm',...lab.active,blue],['Phát hiện',max(lab.window[0],lab.active[0]),min(lab.window[1],lab.active[1]),orange]].entries()){
          const y=topH+18+i*26;
          text(name,9,y,ink,12,'left');
          rect(X(0),y-3,X(total)-X(0),6,gray+'26',3);
          const on=lo<=t && t<=hi;
          rect(X(lo),y-5,X(hi)-X(lo),10,on?c:c+'52',5);
          if(on)circle([X(t),y],5,back,1.5,c);
          text(String(lo),X(lo)-10,y,c,11);text(String(hi),X(hi)+11,y,c,11);
        }
        line([X(t),topH+6],[X(t),H-24],ink,1.5,dash);
        text('phút sau 9 giờ',X(total),H-13,muted,11,'right');
        return;
      }
      const d=u=>dist(...s.at(u));
      const high=max(d(0),d(total),lab.level||0,lab.radius||0);
      const x=u=>37+(W-58)*u/total,y=v=>H-21-v/high*53;
      text('d',17,topH+14,muted);text('0',x(0),H-10,muted,11);
      line([x(0),y(0)],[x(total),y(0)],gray,1);line([x(0),y(0)],[x(0),topH+10],gray,1);
      text(fmt(end)+' '+lab.controls[0].unit,x(end),H-10,muted,11,'right');
      const threshold=lab.radius||lab.level;
      if(threshold){
        line([x(0),y(threshold)],[x(total),y(threshold)],orange,1.8,[4,3]);
        text(String(threshold),18,y(threshold),orange,11);
      }
      if(lab.extend){
        path(range(35,z=>[x(end+(total-end)*z),y(d(end+(total-end)*z))]),gray,1.8,dash);
        text('3',x(3),H-10,muted,11);
      }
      path(range(120,z=>[x(end*z),y(d(end*z))]),teal,2.4);
      line([x(t),y(0)],[x(t),y(s.d)],orange,1.6,dash);
      point([x(t),y(s.d)],orange);
    }
    function altitude() {
      const end=lab.controls[0].max;
      const low=min(0,s.alt(end)),high=max(s.alt(0),s.alt(end));
      const x=u=>47+(W-77)*u/end,y=z=>H-40-(z-low)/(high-low)*(H-85);
      const start=[x(0),y(s.alt(0))],finish=[x(end),y(s.alt(end))],now=[x(t),y(s.alt(t))];
      if(id==='c4')rect(x(0),y(0),x(end)-x(0),y(low)-y(0),blue+'10');
      arrow([x(0),H-39],[x(0),22],gray,1.5);arrow([x(0),y(0)],[W-14,y(0)],gray,1.5);
      text('z ('+s.unit+')',12,15,muted,font,'left');
      text('t ('+lab.controls[0].unit+')',W-18,H-16,muted,font,'right');
      if(s.goal!==null){
        line([x(0),y(s.goal)],[x(end),y(s.goal)],orange,1.8,dash);
        text(id==='c4'?'Mặt nước':fmt(s.goal)+' '+s.unit,id==='c9'||id==='c10'?53:W-22,y(s.goal)-14,orange,font,id==='c9'||id==='c10'?'left':'right');
      }
      const curve=range(180,j=>[x(end*j),y(s.alt(end*j))]);
      path(curve,blue,2,dash);
      path([...curve.filter(p=>p[0]<x(t)),now],teal,3);
      line([x(t),y(0)],now,gray,1.5,dash);
      point(start,blue,t===0?'':fmt(s.alt(0)),-21,0);point(finish,blue);
      if(id==='vd54')plane(now,atan2(finish[1]-start[1],finish[0]-start[0]),teal);
      else point(now,teal,'',0,0,7);
      label(fmt(s.alt(t))+' '+s.unit,now,teal,0,id==='c4'?20:-21);
    }
    function track(){
      const end=lab.controls[0].max;
      const pos=u=>[32+(W-64)*u/end, H*0.66-u/end*H*0.33];
      line(pos(0),pos(end),gray,2,dash);line(pos(0),pos(t),teal,4);
      if(id==='c8')for(const i of [10,20])point(pos(i),gray);
      s.landmarks.forEach((u,i)=>{
        const p=pos(u);point(p,blue,s.names[i],0,-24);
        label(u+' '+lab.controls[0].unit,p,muted,0,24);
      });
      circle(pos(t),10,orange,2,orange+'30'); point(pos(t),orange);
    }
    function wind(){
      const f=fit([[0,-s.speed*0.57],[s.speed,0.46*s.speed]],0,H,36);
      const o=f(O),a=f(s.air),b=f(s.ground),e=f([s.speed,0]);
      line(o,e,gray,1.5,dash);
      arrow(o,a,blue);arrow(a,b,orange);arrow(o,b,teal);
      point(o,ink,'O',-12,14);
      const p=(v,r)=>add(o,add(v,o,-1),r);
      label('Mũi máy bay',p(a,0.54),blue,0,22);
      label('Thực tế',p(b,0.42),teal,0,-21);
      label('Gió',p(b,1),orange,0,-21);
      text('Đông →',W-18,H-18,muted,font,'right');text('↑ Bắc',14,18,muted,font,'left');
    }
    function vectors(){
      if(id==='c2'||id==='c3'){
        const same=id==='c2', k=(W-88)/(same?4*norm(s.a):1500), start=same?30:W-37-500*k;
        const y=H/2;
        for(const [v,dir,c,n,r] of [[s.a,1,teal,'A',y-29],[s.b,same?1:-1,blue,'B',y+29]]){
          const b=[start+dir*norm(v)*k,r];
          arrow([start,r],b,c,4);point([start,r],c);label(n,b,c,14*dir,0);
        }
        line([start,y-54],[start,y+54],gray,1,dash);
        text('Độ dài biểu diễn tốc độ',W/2,H-20,muted);
      } else if(id==='c5'){
        const x=v=>38+(W-70)*(v-700)/400,y=r=>H-45-(H-90)*(r-0.55);
        arrow([x(700),H-34],[W-12,H-34],gray,1.5);arrow([x(700),H-34],[x(700),18],gray,1.5);
        path(range(100,k=>[x(700+400*k),y(((700+400*k)/900)**2)]),teal,3);
        for(const [v,r,c,tag] of [[900,1,blue,'F₁'],[t,s.ratio,orange,'F₂']]){
          const p=[x(v),y(r)];
          line(p,[x(v),H-34],c,1,dash);point(p,c,tag,0,-17);
        }
        text('F / F₁',12,13,muted,font,'left');text('v (km/h)',W-16,H-14,muted,font,'right');
      } else if(id==='vii'){
        const f=fit([[-45,-50],[105,90]],0,H,22),o=f(O),p=f(s.a);
        circle(o,s.radius*f.k,blue,2,blue+'14');
        arrow(f([30,40]),f([96,40]),teal);
        line(o,p,orange,2.3,dash);
        arrow(o,f([103,0]),gray,1.5);
        point(o,blue,'O',-12,14);point(p,teal,'A',0,-16,6);
        label('Đông',f([93,0]),muted,0,19);
        const end=add(o,scale(add(p,o,-1),s.radius/norm(s.a)));
        point(end,blue,'B',10,13);
      } else {
        const a=s.a,b=s.b,turn=id==='vd52';
        const ground=[a[0],a[1],0], corner=[a[0],0,0];
        const bounds=turn?[O,a,b,scale(a,-0.62)]:b?[O,a,b,ground]:[O,a,ground,corner,[0,0,-5],[0,0,5]];
        const f=space(bounds),o=f(O);
        if(turn)line(o,f(scale(a,-0.62)),gray,2,dash);
        else{
          path([o,f(corner),f(ground),f(a)],gray,1.6,dash);
          if(!b){
            for(const [p,msg] of [[corner,'x'],[ground,'y'],[a,'z']])label(msg,f(p),muted,12,10);
          }
        }
        if(id==='c16')arrow(f(a),f(b),orange);
        arrow(o,f(a),blue);label(turn?'Trước':b?'Riêng':'v',f(a),blue,1,-18);
        if(b){arrow(o,f(b),teal);label(turn?'Sau':'Tổng',f(b),teal,8,14);}
        point(o,ink,'O',-10,16);
      }
    }
    function solids(){
      const face=(points,colour)=>path(points,colour+'88',1.5,[],colour+'14');
      if(id==='c25'||id==='day'){
        const ants=id==='c25';
        const base=ants?s.cube:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]];
        const drop=[0,0,-0.8];
        const f=space(ants?base:[...base,s.top,drop],38);
        const pts=base.map(f);
        face(pts.slice(0,4),teal);
        if(ants){
          face([pts[0],pts[3],pts[7],pts[4]],blue);
          for(let j=0;j<4;j++){
            line(pts[j],pts[j+4],gray);
            line(pts[j+4],pts[4+(j+1)%4],gray);
          }
          line(pts[0],pts[7],orange,2,dash);line(pts[3],pts[1],blue,2,dash);
          line(pts[0],f(s.a),orange,3);line(pts[3],f(s.b),blue,3);
          line(f(s.a),f(s.b),teal,3);
          for(const [j,n] of ['A','B','C','D','A′','B′','C′','D′'].entries())
            point(pts[j],muted,n,0,j<4?15:-15,3);
          point(f(s.a),orange,'Vàng',0,-17,6);
          point(f(s.b),dark?'#b4c9fe':'#182b43','Đen',0,18,6);
        }else{
          line(f(s.top),f(O),teal,2,dash);line(f(O),pts[1],gray,1.5,dash);
          for(let j=0;j<4;j++)arrow(pts[j],f(s.top),j===1?blue:teal,2.4);
          arrow(f(O),f(drop),orange);
          label('80 kN',f(drop),orange,0,16);point(f(O),ink,'O',15,0);point(f(s.top),ink,'S');
          label(fmt(t)+'°',pts[1],blue,6,16);
        }
        return;
      }
      const chop=id==='chop', unit=id==='goc';
      const f=space([...s.vertices,O]),p=s.vertices.map(f),g=f(O);
      face(p.slice(0,3),teal);
      for(let i=0;i<4;i++) for(let j=i+1;j<4;j++)line(p[i],p[j],gray,1.7,unit?dash:[]);
      if(chop){
        face([p[0],p[2],p[3]],blue);
        arrow(p[0],p[5],teal,3.2);arrow(p[2],p[4],orange,3.2);
        line(p[0],p[3],blue,2.3);
        const u=scale(add(p[1],p[0],-1),0.08),v=scale(add(p[3],p[0],-1),0.08);
        path([add(p[0],u),add(add(p[0],u),v),add(p[0],v)],blue);
        for(const [j,name] of ['A','B','C','S','M','N'].entries())
          point(p[j],j===4?orange:j===5?teal:ink,name,j===4?13:j===5?-12:0,j<2?16:-14);
      }else{
        const m=unit?g:f(s.m);
        for(const [i,v] of p.entries()){
          if(unit)arrow(m,v,i===0?blue:teal);
          else line(m,v,i%2?blue:teal,2.5);
          point(v,ink,'ABCD'[i],0,v[1]>H/2?16:-16,3.5);
        }
        point(g,muted,unit?'O':'G',-12,12);
        if(!unit)point(m,orange,'M',11,-11,5);
      }
    }

    if(lab.paint){
      lab.paint(s,{W,H,view,fit,space,line,path,arrow,circle,point,label,plane,text,dash,
        ink,muted,teal,blue,orange,gray,red,back});
    } else if(id==='radar')radar();
    else if(lab.motion)motion();
    else if(lab.altitude)altitude();
    else if(lab.track)track();
    else if(s.air)wind();
    else if(s.vertices||s.cube||s.top)solids();
    else vectors();
  }
  window.drawVectorLab=draw;
})();
