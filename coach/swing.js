/* Side-view forehand study. Coordinates and timing are illustrative, not captured motion. */
(() => {
  // Frame, hip centre, near shoulder, near elbow, wrist, racket head,
  // far elbow and hand, rear and lead knee, shoulder spread.
  const keys = [
    [ 0,291,226,279,138,293,179,337,170,381,106,318,169,350,155,262,282,345,279,33],
    [ 9,283,230,260,144,242,182,283,174,259, 99,318,165,359,158,254,285,338,279,47],
    [12,276,234,253,148,212,185,242,199,183,163,324,166,366,163,252,286,334,280,43],
    [16,268,239,245,155,204,179,164,159,117,103,328,170,375,167,250,286,331,281,40],
    [21,266,245,248,162,205,192,162,208, 93,196,334,172,381,176,256,287,330,280,39],
    [24,274,243,265,158,233,197,212,232,142,264,335,174,376,189,267,286,339,278,29],
    [27,292,235,299,148,284,193,309,229,264,243,334,180,359,199,279,283,350,275, 4],
    [30,310,225,327,138,353,179,397,197,469,183,317,181,347,188,288,281,361,273,-27],
    [33,320,217,345,129,387,151,429,151,492,116,309,170,339,174,297,280,367,272,-42],
    [37,327,211,349,124,392,121,416, 91,426, 36,298,164,328,177,307,278,370,270,-50],
    [42,332,209,349,122,383,110,366, 80,305, 58,290,159,320,178,315,276,370,270,-52],
    [49,334,211,347,125,365,116,329, 90,264,112,283,163,313,184,320,274,371,271,-47],
    [59,334,218,340,132,364,125,325,107,264,147,290,171,324,187,321,277,370,275,-38]
  ];
  const clamp = n => Math.max(0,Math.min(1,n));
  const smooth = n => clamp(n)**2 * (3 - 2*clamp(n));
  function pose(f,coach){
    let i = 0;
    while(i < keys.length-2 && keys[i+1][0] < f) i++;
    const a=keys[i], b=keys[i+1], before=keys[i-1]||a, after=keys[i+2]||b;
    const duration=b[0]-a[0], u=(f-a[0])/duration;
    const p=a.map((x,k)=>{
      const v0=(b[k]-before[k])/(b[0]-before[0]);
      const v1=(after[k]-x)/(after[0]-a[0]);
      return x+(b[k]-x)*smooth(u)+duration*u*(1-u)*((1-u)*v0-u*v1);
    });
    if (!coach){
      const stiff=smooth(f/16)*(1-smooth((f-23)/12));
      const folded=smooth((f-23)/7)*(1-smooth((f-30)/9));
      const low=smooth((f-30)/10);
      p[2]-=21*stiff; p[4]-=19*stiff;
      p[6]-=18*stiff; p[8]-=14*stiff; p[10]-=14*stiff;
      p[12]-=16*stiff;p[14]-=16*stiff;
      p[15]-=9*stiff; p[16]-=8*stiff;p[17]-=16*stiff;p[18]-=9*stiff;
      p[5]-=25*folded;p[6]+=4*folded;
      p[7]-=31*folded;p[8]-=16*folded;
      p[9]-=33*folded;p[10]-=7*folded;
      const roll=.52*low*(1-smooth((f-38)/8));
      for (const idx of [5,7,9]){
        const dx=p[idx]-p[3],dy=p[idx+1]-p[4];
        p[idx]=p[3]+Math.cos(roll)*dx-Math.sin(roll)*dy;
        p[idx+1]=p[4]+Math.sin(roll)*dx+Math.cos(roll)*dy+14*low;
      }
      p[4]+=14*low;
    }
    return p;
  }
  function interiorAngle(ax,ay,bx,by,cx,cy){
    const x=ax-bx, y=ay-by, X=cx-bx, Y=cy-by;
    return Math.atan2(Math.abs(x*Y-y*X), x*X+y*Y)*180/Math.PI;
  }
  globalThis.swingMetrics=(frame,coach=true)=>{
    const [,x,y,s,h,e,j,w,k,,,,,,,a,b]=pose(Math.max(0,Math.min(59,frame)),coach);
    const turn=smooth((frame-28)/21);
    return {
      elbow:interiorAngle(s,h,e,j,w,k),
      knee:interiorAngle(x-13,y,a,b,235+30*turn,342-13*turn),
      wrist:k
    };
  };
  globalThis.drawSwing = (g,{frame=0,coach=true,joints=true,trail=true}={}) => {
    const f=Math.max(0,Math.min(59,frame));
    const [,x,y,s,h,e,j,w,k,r,t,u,v,m,n,a,b,c,d,spread]=pose(f,coach);
    const turn=smooth((f-28)/21);
    const far=s+spread, spine=(s+far)*.5;
    const back=235+30*turn, heel=342-13*turn;
    const front=354, sole=333;
    const shirt=coach?'#18395a':'#f56532', shade=coach?'#0d2340':'#c74322';
    const skin='#d98d62', dark='#af6045', light='#f1af7e', ink='#152536';
    g.save();g.beginPath();g.rect(0,0,640,400);g.clip();
    g.lineCap='round';g.lineJoin='round';
    const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
    function ellipse(x,y,rx,ry,color,angle=0){
      g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,angle,0,Math.PI*2);g.fill();
    }
    function path(coords,color,width=0){
      g.beginPath();g.moveTo(coords[0],coords[1]);
      for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);
      if(width){g.strokeStyle=color;g.lineWidth=width;g.stroke()}
      else{g.closePath();g.fillStyle=color;g.fill()}
    }
    function band(x,y,X,Y,r,R,color){
      const mag=Math.hypot(X-x,Y-y)||1, dx=(Y-y)/mag,dy=(x-X)/mag;
      path([x+r*dx,y+r*dy,X+R*dx,Y+R*dy,X-R*dx,Y-R*dy,x-r*dx,y-r*dy],color);
      ellipse(x,y,r,r,color);ellipse(X,Y,R,R,color);
    }
    function grad(y,y2,c0,c1){
      const l=g.createLinearGradient(0,y,0,y2);
      l.addColorStop(0,c0);l.addColorStop(1,c1);return l;
    }
    // Upper clerestory, acoustic panels, padded wall and court.
    rect(0,0,640,400,grad(0,167,'#d3e9e7','#afcfca'));
    rect(0,0,640,62,'#92bcb9');
    for(let i=-2;i<12;i++){
      rect(4+64*i,3,60,54,grad(0,57,'#d5efed','#f6ffff'));
      rect(64*i,29,64,3,'#a1c5c1');
      rect(64*i,65,2,95,'#9fbfbc');
    }
    rect(0,62,640,6,'#779d9b');
    rect(0,144,640,118,grad(144,262,'#428983','#277470'));
    for(let i=0;i<=10;i++)rect(i*64,145,1,117,'#215f6040');
    rect(0,141,640,4,'#2c706f');
    rect(0,257,640,6,'#215d5c');
    rect(0,263,640,137,grad(263,400,'#6fb8ac','#569e93'));
    const court=grad(270,400,'#409e9a','#248583');
    path([136,274,640,274,640,374,53,374],court);
    path([136,274,640,274],'#ecfffd',2);
    path([136,274,53,374,640,374],'#e5faf5',4);
    path([122,291,640,291],'#deefef',2.6);
    path([72,350,640,350],'#effff7',3.3);
    path([527,274,623,374],'#e0f6f3',3.3);
    for(let i=0;i<4;i++)path([644-i*103,67,740-i*103,67,541-i*103,260,445-i*103,260],'#f2ffff14');
    ellipse(x-23,344,125,12,'#08363336',-.078);
    ellipse(back+11,349,34,6,'#0827394b');
    ellipse(front+12,340,31,5,'#0827394b');
    // Distant arm.
    band(far,h+3,u,v,12,8,dark);band(u,v,m,n,8,5,dark);
    ellipse(m,n,8,6,skin,.25);
    band(far,h,far+(u-far)*.51,h+(v-h)*.51,15,13,shade);
    function leg(side,hip,K,L,X,Y){
      const base=side?skin:dark;
      band(hip,y,K,L,17,10,base);
      band(K,L,X,Y-2,10,6,base);
      band(K,L+8,X,Y-2,10,5.5,base);
      if(side)path([K+4,L+4,X+4,Y-11,X+8,Y-11,K+10,L],light);
      const cut=.68;
      band(hip,y,hip+(K-hip)*cut,y+(L-y)*cut,20,17,side?'#223447':ink);
      band(X,Y,X+(K-X)*.4,Y+(L-Y)*.4,7,8,'#eaf3f5');
      path([X+(K-X)*.33-6,Y+(L-Y)*.33,X+(K-X)*.33+6,Y+(L-Y)*.33],shirt,2);
      g.save();g.translate(X,Y);g.rotate(side?0:.49*turn);
      path([-9,-5,-1,-1,7,-7,16,0,29,3,31,9,-10,9],'#fcfefa');
      path([-9,7,31,7,29,10,-9,10],ink);
      path([1,0,8,4,17,1],shirt,3);
      g.restore();
    }
    leg(false,x+13,c,d,front,sole);
    leg(true,x-13,a,b,back,heel);
    band(x-16,y,x+15,y,18,17,'#1c3044');
    const hx=spine+12,hy=h-36;
    band(spine,h-4,hx-6,hy+10,11,9,dark);
    // Head, ear and visor.
    ellipse(hx,hy,16,20,skin,-.1);
    path([hx+12,hy-7,hx+20,hy+3,hx+15,hy+5,hx+11,hy+19,hx-2,hy+18,hx+1,hy+2],light);
    ellipse(hx+11,hy-1,1.6,2,ink);
    path([hx+10,hy+10,hx+14,hy+9],dark,1.35);
    path([hx-17,hy+9,hx-21,hy-9,hx-13,hy-20,hx+2,hy-23,hx+11,hy-16,hx+1,hy-2,hx-4,hy+7],ink);
    ellipse(hx-5,hy+1,4,5,skin);
    path([hx-19,hy-8,hx-18,hy-17,hx-8,hy-24,hx+4,hy-24,hx+14,hy-17,hx+18,hy-8],'#fbfffc');
    path([hx-16,hy-9,hx+29,hy-9,hx+22,hy-6,hx-15,hy-6],'#b2cbc8');
    // Jersey.
    const left=spine-27,right=spine+27;
    path([left,h-3,spine-9,h-14,spine+11,h-12,right,h-3,right+1,h+22,x+26,y-26,x+31,y-5,x-28,y-6,x-25,y-36,left-2,h+18],shirt);
    path([left+1,h+3,spine-9,h+28,x-10,y-31,x+9,y-21,x-13,y-20,x-9,y-7,x-28,y-6,x-25,y-36],shade);
    path([spine-9,h-13,spine,h-6,spine+11,h-12],'#e8faff',2.4);
    path([x-25,y-13,x+11,y-12],'#ffffff37',2.8);
    // Trail follows the near wrist through the same interpolation as the player.
    if(trail){
      for(let i=1;i<=f;i++){
        const p=pose(i-1,coach),q=pose(i,coach);
        path([p[7],p[8],q[7],q[8]],'#0d35598a',6);
        path([p[7],p[8],q[7],q[8]],'#faff91',3);
        if(i%5===0)ellipse(q[7],q[8],3.5,3.5,'#faff91');
      }
    }
    // Racket axis and string bed.
    const len=Math.hypot(r-w,t-k);
    g.save();g.translate(w,k);g.rotate(Math.atan2(t-k,r-w));
    const foreshorten=Math.min(1,len/64);
    g.scale(foreshorten,1);
    const z=len/foreshorten;
    path([-8,0,23,0],ink,7);
    path([17,0,z-21,-8,z-18,9,17,0],ink,3);
    g.translate(z,0);g.scale(1,.88);
    g.beginPath();g.ellipse(0,0,24,18,0,0,2*Math.PI);
    g.fillStyle='#ffffff37';g.fill();g.lineWidth=4;g.strokeStyle=ink;g.stroke();
    g.lineWidth=1.4;g.strokeStyle='#caff86';g.stroke();g.clip();
    for(let i=-20;i<=20;i+=4){
      path([i,-18,i,18],'#f1ffff9e',.83);
      path([-24,i,24,i],'#f1ffff9e',.83);
    }
    g.restore();
    band(s,h+1,e,j,11,8,skin);
    band(e,j,w,k,9,5.5,skin);
    band(s,h,s+(e-s)*.49,h+(j-h)*.49,15,13,shade);
    band(s,h-1,s+(e-s)*.42,h+(j-h)*.42,14,12,shirt);
    band(w+(e-w)*.18,k+(j-k)*.18,w+(e-w)*.3,k+(j-k)*.3,6.8,7.6,'#fff');
    ellipse(w,k,8,7,skin);
    if(joints){
      const axis=(coords)=>{path(coords,'#11354c88',5);path(coords,'#baffdf',2.4)};
      axis([s,h,e,j,w,k]);axis([s,h,x-13,y,a,b,back,heel]);axis([x-13,y,x+13,y,c,d,front,sole]);
      for(const [X,Y] of [[s,h],[e,j],[w,k],[x-13,y],[x+13,y],[a,b],[c,d],[back,heel],[front,sole]]){
        ellipse(X,Y,5.2,5.2,'#112b43');ellipse(X,Y,3.5,3.5,'#c1ff99');
      }
    }
    const impact=pose(30,coach);
    const dt=f-30, X=impact[9]+6+(dt<=0?-dt*7:dt*15);
    const Y=impact[10]+(dt<=0?-dt*2.9+.14*dt*dt:-dt*6+.134*dt*dt);
    ellipse(X,Y,8,8,'#43581c');ellipse(X,Y,7,7,'#e0ff41');
    path([X-4,Y-5,X-1,Y+1,X+5,Y+4],'#fff',1.5);
    g.restore();
  };
})();
