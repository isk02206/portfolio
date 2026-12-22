(() => {
  const root = document.querySelector('#experiment');
  if (!root) return;
  root.innerHTML = `
    <style>
      #experiment {container-type:inline-size}
      #experiment .sim {
        --lime:#d0fd70; --orange:#ffad67; --muted:#b3c6cf; --border:#ffffff23;
        background:#0c1a27; color:#f7fbff; border-radius:22px; overflow:hidden;
        font:500 15px/1.55 Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;
        letter-spacing:-.02em; word-break:keep-all;
      }
      #experiment .sim * {box-sizing:border-box}
      #experiment .sim button {
        appearance:none; padding:0; margin:0; background:none; box-shadow:none;
        color:inherit; font:inherit; letter-spacing:inherit; border:0; cursor:pointer;
      }
      #experiment .sim :focus-visible {outline:3px solid #ffad67; outline-offset:3px}
      #experiment .sim button:hover {color:var(--lime)}
      #experiment .sim-head, #experiment .sim-controls, #experiment .sim-keys {
        display:flex; gap:16px; align-items:center; padding:18px 24px;
      }
      #experiment .sim-head {justify-content:space-between; flex-wrap:wrap; font-size:14px}
      #experiment .sim-head strong {display:inline-flex; align-items:center; gap:9px; font-weight:700}
      #experiment .sim-head strong:before {content:""; width:8px; height:8px; border-radius:50%; background:var(--lime)}
      #experiment .sim-sport {display:flex; padding:4px; border-radius:30px; background:#203441}
      #experiment .sim-sport button {font-weight:700; min-height:34px; padding:0 17px; border-radius:30px; color:var(--muted)}
      #experiment .sim-sport button[aria-pressed="true"] {background:var(--lime); color:#091b22}
      #experiment .sim-main {display:grid; grid-template-columns:minmax(0,2.65fr) minmax(210px,1fr); background:#102633}
      #experiment .sim-court {align-self:center; width:100%; display:block}
      #experiment .sim-info {display:grid; align-content:center; min-width:0; gap:17px; padding:20px}
      #experiment .sim-overhead {min-width:0}
      #experiment .sim-map {width:100%; display:block}
      #experiment .sim-keys {font-size:13px; padding:10px 0 0; justify-content:space-between; color:var(--muted); gap:6px}
      #experiment .sim-keys span {display:flex; align-items:center; gap:6px}
      #experiment .sim-keys i {display:inline-block; width:10px; height:10px; border:2px solid var(--orange); border-radius:50%}
      #experiment .sim-keys span:last-child i {border-radius:1px; transform:rotate(45deg); border-width:1.5px}
      #experiment .sim-metrics {display:grid; gap:8px; padding-top:16px; border-top:1px solid var(--border)}
      #experiment .sim-metrics div {display:flex; align-items:center; justify-content:space-between; gap:4px; font-size:14px; color:var(--muted)}
      #experiment .sim-metrics b {font-size:17px; color:white; font-weight:700; font-variant-numeric:tabular-nums}
      #experiment .sim-metrics #hud-speed {color:var(--lime)}
      #experiment .sim-metrics small {font-size:12px; color:var(--muted)}
      #experiment .sim-controls {padding-top:16px; padding-bottom:16px}
      #experiment #hud-play {flex:none; display:grid; place-items:center; width:43px; height:43px; border-radius:50%; background:var(--lime); color:#0b2129}
      #experiment #hud-play:hover {background:white}
      #experiment #hud-seek {
        flex:1; min-width:0; width:100%; padding:0; margin:0; height:36px; cursor:pointer;
        accent-color:var(--lime); appearance:none; background:transparent; border:none;
      }
      #experiment #hud-seek::-webkit-slider-runnable-track {height:5px; border-radius:4px; background:linear-gradient(to right,var(--lime) var(--pct),#395064 var(--pct))}
      #experiment #hud-seek::-webkit-slider-thumb {appearance:none; width:16px; height:16px; border-radius:50%; background:var(--lime); margin-top:-5.5px; box-shadow:0 0 0 4px #d0fd701f}
      #experiment #hud-seek::-moz-range-track {height:5px; border-radius:4px; background:#395064}
      #experiment #hud-seek::-moz-range-progress {height:5px; background:var(--lime)}
      #experiment #hud-seek::-moz-range-thumb {background:var(--lime); border:none; width:16px; height:16px}
      #experiment .sim-time {font:600 13px/1.4 ui-monospace,monospace; color:var(--muted); white-space:nowrap}
      #experiment #hud-now {color:white}
      #experiment .sim-events {display:grid; grid-template-columns:repeat(4,1fr); gap:10px; padding:0 24px}
      #experiment .sim-events button {border:1px solid #405661; border-radius:10px; padding:11px 4px; font-weight:600; color:#ccdce4; font-size:14px}
      #experiment .sim-events button[aria-pressed="true"] {border-color:var(--orange); color:#ffbd83; background:#ffad6710}
      #experiment .sim-desc {padding:16px 24px 22px; font-size:15px; color:#c8d6e1; min-height:5.6em}
      @container (max-width:780px) {
        #experiment .sim-main {display:block}
        #experiment .sim-info {grid-template-columns:minmax(0,1.25fr) minmax(0,1fr); align-items:center; padding:16px 22px; gap:22px; max-width:580px; margin:auto}
        #experiment .sim-metrics {padding:0; border:none}
        #experiment .sim-head,#experiment .sim-controls {padding:13px 16px}
        #experiment .sim-events {padding:0 16px; gap:7px}
        #experiment .sim-desc {padding:14px 16px 19px; font-size:14px}
      }
      @container (max-width:500px) {
        #experiment .sim {border-radius:16px}
        #experiment .sim-info {grid-template-columns:minmax(0,1.2fr) minmax(0,1fr); gap:12px; padding:12px}
        #experiment .sim-head,#experiment .sim-controls {gap:9px; padding:12px; font-size:13px}
        #experiment .sim-head strong {gap:5px}
        #experiment .sim-sport button {font-size:12px; padding:0 10px}
        #experiment .sim-events {grid-template-columns:1fr 1fr; padding:0 12px}
        #experiment .sim-events button {padding:9px 2px; font-size:13px}
        #experiment .sim-desc {padding:12px 12px 16px; min-height:6.8em}
        #experiment .sim-keys {font-size:11px; gap:3px; padding-top:6px}
        #experiment .sim-keys span {gap:4px}
        #experiment .sim-keys i {width:8px; height:8px}
        #experiment .sim-metrics div {font-size:12px}
        #experiment .sim-metrics b {font-size:14px}
        #experiment .sim-metrics small {font-size:11px}
        #experiment .sim-time {font-size:11px}
        #experiment #hud-play {width:38px; height:38px}
      }
    </style>
    <div class="sim" role="group" aria-label="합성 데이터로 살펴보는 랠리 분석">
      <div class="sim-head">
        <strong>합성 데이터 예시</strong>
        <div class="sim-sport" role="group" aria-label="종목">
          <button type="button" data-sport="tennis" aria-pressed="true">테니스</button>
          <button type="button" data-sport="pickleball" aria-pressed="false">피클볼</button>
        </div>
      </div>
      <div class="sim-main">
        <svg class="sim-court" viewBox="0 0 800 470" role="img" aria-label="두 선수가 공을 주고받는 코트와 연두색 공 궤적">
          <defs>
            <linearGradient id="hud-ground" x2="0" y2="1"><stop stop-color="#124043"/><stop offset="1" stop-color="#1c605e"/></linearGradient>
            <linearGradient id="hud-blue" x2="0.35" y2="1"><stop stop-color="#12466c"/><stop offset="1" stop-color="#2d78a2"/></linearGradient>
            <linearGradient id="hud-vignette"><stop stop-color="#001728" stop-opacity=".45"/><stop offset=".4" stop-color="#001728" stop-opacity="0"/><stop offset=".65" stop-color="#001728" stop-opacity="0"/><stop offset="1" stop-color="#001728" stop-opacity=".34"/></linearGradient>
            <radialGradient id="hud-glow"><stop stop-color="#eaff86" stop-opacity=".52"/><stop offset="1" stop-color="#d0fd70" stop-opacity="0"/></radialGradient>
          </defs>
          <g id="hud-field"></g>
          <g id="hud-far"></g>
          <g id="hud-net"></g>
          <g id="hud-near"></g>
          <g id="hud-flight"></g>
        </svg>
        <div class="sim-info">
          <div class="sim-overhead">
            <svg viewBox="0 0 260 140" class="sim-map" role="img" aria-label="코트 위에서 본 선수 위치와 공의 이동 경로">
              <g id="hud-map-lines"></g><g id="hud-map-overlay"></g>
            </svg>
            <div class="sim-keys"><span><i></i>바운드</span><span><i></i>타격 후보</span></div>
          </div>
          <div class="sim-metrics">
            <div>바운드 수<b id="hud-total"></b></div>
            <div>속도 추정<b id="hud-speed"></b></div>
            <small>코트 평면에 투영한 좌표 기준</small>
          </div>
        </div>
      </div>
      <div class="sim-controls">
        <button type="button" id="hud-play" aria-label="재생"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path id="hud-icon" fill="currentColor"/></svg></button>
        <input type="range" id="hud-seek" min="0" max="400" step="1" value="81" aria-label="랠리 재생 위치">
        <div class="sim-time"><span id="hud-now"></span> / <span id="hud-end"></span>초</div>
      </div>
      <div class="sim-events" role="group" aria-label="예시 장면으로 이동">
        <button type="button" data-jump="73">바운드 검출</button>
        <button type="button" data-jump="100">타격 후보</button>
        <button type="button" data-jump="173">약한 바운드 신호</button>
        <button type="button" data-jump="242">관측 누락</button>
      </div>
      <div class="sim-desc" aria-live="polite" id="hud-desc"></div>
    </div>`;

  const get = id => root.querySelector('#hud-' + id);
  const put = (id, markup) => { get(id).innerHTML = markup; };
  const jumps = [...root.querySelectorAll('[data-jump]')];
  const sports = [...root.querySelectorAll('[data-sport]')];
  const lime = '#d0fd70', orange = '#ffad67', white = '#f7fbff';
  const clamp = x => Math.max(0, Math.min(1, x));
  const mix = (a,b,t) => a + (b-a)*t;
  const smooth = t => t*t*(3-2*t);
  const num = n => n.toFixed(2);
  const xy = p => p.map(num).join(',');
  const path = (pts, color, width=1, extra='') =>
    `<path d="M${pts.map(xy).join('L')}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`;
  const poly = (pts, color, extra='') => `<polygon points="${pts.map(xy).join(' ')}" fill="${color}" ${extra}/>`;
  const circle = ([x,y], r, color, extra='') => `<circle cx="${num(x)}" cy="${num(y)}" r="${r}" fill="${color}" ${extra}/>`;
  const ellipse = ([x,y], rx, ry, color, extra='') => `<ellipse cx="${num(x)}" cy="${num(y)}" rx="${rx}" ry="${ry}" fill="${color}" ${extra}/>`;

  // All geometry is illustrative. A normalized coordinate system keeps the two views aligned.
  let pickle = false, time = .81, playing = false, previous = 0, request = 0;
  const duration = () => pickle ? 1.23 : 1.62;
  const width = 5.485, depth = 11.885;
  const camera = ([x,y,z=0]) => {
    const k = 1/(1+.021*y);
    return [400 + 33*x*k, 204 - (13.7*y + 32*z)*k];
  };
  const map = ([x,y]) => [130+9.6*y,70+9.6*x];
  const box = (view,w,d) => [[-w,-d],[w,-d],[w,d],[-w,d]].map(view);
  function lines(view, court) {
    const service = pickle ? 3.78 : 6.4;
    const singles = pickle ? width : 4.115;
    let s = poly(box(view,width,depth),court ? 'url(#hud-blue)' : '#173f54');
    if (pickle) s += poly(box(view,width,service),court ? '#267c80' : '#226461');
    s += poly(box(view,width,depth),'none',`stroke="#d6f1f1" stroke-width="${court?2.2:1.2}"`);
    const line = (...pts) => path(pts.map(view),'#d6f1f1',court?1.9:1.1);
    for (const sign of [-1,1]) {
      const y=sign*service;
      s += line([-singles,y],[singles,y]);
      if (pickle) s += line([0,y],[0,depth*sign]);
      else {
        s += line([singles*sign,-depth],[singles*sign,depth]);
        s += line([0,depth*sign],[0,(depth-.22)*sign]);
      }
    }
    if (!pickle) s += line([0,-service],[0,service]);
    if (!court) s += path([[130,12],[130,128]],white,2.2);
    return s;
  }

  function drawField() {
    let surface = '<rect width="800" height="470" fill="url(#hud-ground)"/>';
    surface += '<path d="M0 0H800V35H0Z" fill="#0c3138"/><path d="M0 36H800" stroke="#30706a" stroke-width="3"/>';
    for (let x=0; x<800; x+=80) surface += path([[x,0],[x,34]],'#153d43',2);
    surface += lines(camera,true);
    surface += '<rect width="800" height="470" fill="url(#hud-vignette)"/>';
    put('field',surface);
    const h = pickle ? 1.49 : .93;
    const w = width+.68;
    const top = x => camera([x,0,h+.14*(x/w)**2]);
    let net = poly([camera([-w,0]),camera([w,0]),top(w),top(0),top(-w)],'#031d2a','opacity=".38"');
    for (let i=-49;i<=49;i++) {
      const x=i*w/49;
      net += path([camera([x,0]),top(x)],'#082031',.8,'opacity=".7"');
    }
    for (let i=0;i<h;i+=.135) net += path([camera([-w,0,i]),camera([w,0,i])],'#082031',.85);
    net += path(Array.from({length:41},(_,i)=>top(w*(i/20-1))),'#ebf6ed',3.3);
    net += path([top(0),camera([0,0])],'#e5f7ff',2);
    for (const x of [-w,w]) {
      net += path([camera([x,0]),top(x)],'#0c2434',6);
      net += circle(top(x),3,'#dce9db');
    }
    put('net',net);
    put('map-lines',`<rect width="260" height="140" rx="10" fill="#0b1c2a"/>`+lines(map,false));
    get('end').textContent = num(4*duration());
  }

  const contacts = [-2.85, 2.9, -1.65, -2.65, 3.15];
  const bounces = [.73,1.73,2.73,3.73];
  const gap = t => t>=2.26 && t<2.61;
  const heightScale = () => pickle ? 1.27 : 1;
  function ball(t) {
    const i = Math.min(Math.floor(t),3);
    const u = t-i, direction = i%2 ? -1 : 1;
    const x = mix(contacts[i],contacts[i+1], u*(1.18-.18*u));
    const y = direction*mix(-10.7,10.7, u*(1.21-.21*u));
    const up = u<.73 ? .73-u : u-.73;
    const flight = u<.73 ? .73 : .27;
    // Each flight runs between a contact at racket height and the court plane.
    const z = .95*up/flight + (pickle ? 10.8 : 12.9)*up*(flight-up);
    return [x,y,z*heightScale()];
  }
  function position(near) {
    const i = near ? (time<2 ? 0 : 2) : 1;
    const u = clamp((time-i)/2);
    const stroke = u < .5 ? i : i+2;
    const hand = Math.sign(contacts[stroke]);
    const amount = smooth(clamp(Math.abs(time-stroke)/.83));
    const anchor = contacts[stroke]-hand*1.04*heightScale();
    return {
      pt:[mix(anchor,0,amount*.85), (near?-1:1)*mix(11,10.6,amount)],
      hand, delta:time-stroke,
      stride: Math.sin((time-i)*Math.PI*10)*Math.sin(amount*Math.PI)
    };
  }
  function athlete(near,p) {
    const [px,py] = camera(p.pt);
    const scale = heightScale()/(1+.021*p.pt[1]);
    const shirt = near ? lime : '#ffb27a';
    const light = near ? '#e6ffae' : '#ffd2b0';
    const shade = near ? '#83b937' : '#df774a';
    const skin = '#d8976b', shadow = '#ab6349', shorts = '#0a2335';
    const lift = Math.abs(p.stride)*2;
    const swing = Math.exp(-Math.pow((p.delta-.2)*4,2));
    const angle = clamp((p.delta+.4)*1.25);
    const tilt = 38*Math.sin(angle*Math.PI*2);
    let shape = ellipse([0,1],24,4.7,'#071a28','opacity=".5"');
    const limb=(points,color,weight)=>path(points,color,weight);
    for(const side of [-1,1]) {
      const ankle = side*11 + p.stride*7;
      const heel = side*p.stride>0 ? -lift*1.6 : 0;
      const thigh = [side*4,-24-lift];
      const knee = [side*9 + p.stride*4,-14-lift];
      shape += limb([thigh,knee,[ankle,heel-3]],side<0?shadow:skin,4.5);
      shape += limb([[ankle,heel-7],[ankle,heel-3]],white,4.3);
      shape += limb([[ankle-1,heel-1],[ankle+4,heel-1]],shorts,4);
      shape += limb([[ankle-1,heel-2],[ankle+4,heel-2]],white,3.4);
    }
    shape += `<g transform="translate(0 ${-lift})">`;
    shape += poly([[-6,-27],[6,-27],[10,-17],[3,-16],[0,-20],[-3,-16],[-10,-17]],shorts);
    shape += limb([[-5,-39],[-14,-32],[-13+3*swing,-27-10*swing]],shadow,4);
    shape += limb([[0,-46],[0,-40]],shadow,6);
    shape += poly([[-8,-41],[0,-44],[8,-42],[10,-37],[6,-35],[6,-25],[-7,-25],[-7,-35],[-11,-36]],shirt);
    shape += poly([[-8,-41],[-5,-40],[-3,-31],[5,-27],[-7,-26],[-7,-35],[-11,-36]],shade);
    shape += limb([[-5,-41],[5,-40]],light,2);
    shape += limb([[-6,-26],[5,-26]],shorts,1.3);
    shape += circle([1,-48],5.3,near?'#422f2b':skin);
    shape += circle([4,-47],1.7,skin);
    shape += `<path d="M-5 -49 Q-5 -56 1 -55 Q6 -55 6 -51 L10 -49 Z" fill="#fcfff8"/>`;
    shape += limb([[-4,-49],[8,-49]],'#e6ecde',1.6);
    const wristY = -30 - Math.abs(tilt)*.17;
    shape += limb([[9,-37],[14,-31],[20,wristY]],skin,3.8);
    shape += limb([[7,-40],[10,-36]],shirt,5.4);
    shape += limb([[16,-31],[17,-31]],white,4);
    shape += `<g transform="translate(20 ${wristY}) rotate(${tilt})">`;
    shape += limb([[-1,0],[8,0]],'#e5e8df',1.7);
    if (pickle) {
      shape += '<rect x="5" y="-4.8" width="10.8" height="9.6" fill="#132938" stroke="#def897" stroke-width="1.3" rx="3.2"/>';
    } else {
      shape += ellipse([13,0],7.3,5.2,'#c0d7dd','fill-opacity=".35" stroke="#f7fcf3" stroke-width="1.5"');
      shape += limb([[6,0],[19,0]],'#d6eefe',.45);
      shape += limb([[12,-5],[12,5]],'#d6eefe',.45);
    }
    shape += '</g></g>';
    // A short open frame marks each tracked player.
    const frame = [[-20,-47],[-20,-58],[-9,-58]];
    for (const sign of [-1,1]) {
      const edge = frame.map(([x,y])=>[sign*x,y]);
      shape += path(edge,shirt,1.2,'opacity=".88"');
      shape += path(edge.map(([x,y])=>[x,-54-y]),shirt,1.2,'opacity=".88"');
    }
    return `<g transform="translate(${num(px)} ${num(py)}) scale(${num(p.hand*scale)} ${num(scale)})">${shape}</g>`;
  }

  function marker([x,y],kind,small,selected) {
    const r = small ? 4.5 : 8;
    const stroke = small ? 1.9 : 2.6;
    const style = `stroke="${orange}" stroke-width="${stroke}"`;
    let s = '';
    if (selected && !small) s += circle([x,y],17,orange,'fill-opacity=".16" stroke="#ffad67" stroke-opacity=".68" stroke-width="1.4"');
    if(kind==='hit') {
      s += poly([[x-r,y],[x,y-r],[x+r,y],[x,y+r]],'#242d2e',style);
    } else {
      s += circle([x,y],r,'#273037',style+(kind==='weak'?' stroke-dasharray="3 4" opacity=".72"':''));
      if(kind==='bounce') s += circle([x,y],r*.32,orange);
    }
    return s;
  }
  function overlay(small) {
    const view = small ? map : camera;
    const start = Math.max(0,time-(small ? 1.8 : .86));
    let content = '';
    const groups = [[]];
    // Split the path wherever samples are missing. Never draw a line across the gap.
    for(let i=0;i<=52;i++) {
      const t = mix(start,time,i/52);
      if(gap(t)) {
        if(groups[groups.length-1].length) groups.push([]);
      } else groups[groups.length-1].push(view(ball(t)));
    }
    for(const pts of groups) {
      if(pts.length<2) continue;
      content += path(pts,'#071926',small?3:6,'opacity=".4"');
      content += path(pts,lime,small?1.6:3.2);
      if(!small) for(let i=2;i<pts.length;i+=7) content += circle(pts[i],2.6,white);
    }
    for (const t of bounces) {
      if(time<t || (!small && time-t>.49)) continue;
      if (t===1.73 && time-t>.19) continue;
      content += marker(view(ball(t)),t===1.73?'weak':'bounce',small,time-t<.19);
    }
    for (let t=1;t<=4;t++) {
      if(time>=t && time-t<.24) content += marker(view(ball(t)),'hit',small,true);
    }
    if (small) {
      for(const near of [false,true]) content += circle(map(position(near).pt),4.2,near?lime:'#ffb27a','stroke="#0b1c2a" stroke-width="1.6"');
    }
    if(!gap(time)) {
      const xyz = ball(time), center = view(xyz);
      if(!small) {
        content = ellipse(view([xyz[0],xyz[1]]),5.8,2.5,'#011726','opacity=".55"') + content;
        content += circle(center,18,'url(#hud-glow)');
      }
      const marked = bounces.some(t=>Math.abs(t-time)<.031) || (time>=1 && time%1<.031);
      content += circle(center,marked?(small?1.6:3.7):(small?3.2:5.8),lime,'stroke="#faffce" stroke-width="1.3"');
    }
    return content;
  }

  const descriptions = {
    73:'공이 코트에 닿은 뒤 다시 올라갑니다. 앞뒤 위치에서 방향 변화가 뚜렷해 바운드 수에 포함했습니다.',
    100:'선수 가까이에서 공의 방향이 바뀌었습니다. 라켓과 공이 맞닿았는지는 확인할 수 없어 타격 후보로 표시합니다.',
    173:'점선 원은 바운드 신호가 약한 지점입니다. 공의 움직임만으로 바닥에 닿았는지 판단하기 어려워 집계에서 제외합니다.',
    242:'공을 놓친 구간입니다. 앞뒤 위치를 임의로 잇지 않고, 관측값이 충분히 쌓일 때까지 속도 추정에 ‘—’를 표시합니다.',
    flight:'연두색 선은 관측한 공의 경로입니다. 속도는 공이 코트 평면 위에 있다고 가정해 추정하므로 실제 비행 속도와 차이가 납니다.'
  };
  function render() {
    put('far',athlete(false,position(false)));
    put('near',athlete(true,position(true)));
    put('flight',overlay(false));
    put('map-overlay',overlay(true));
    const step = Math.round(time*100);
    const seconds = num(time*duration());
    const unavailable = time<.08 || (time>=2.26 && time<2.69);
    const lastBounce = bounces.find(t=>time>=t && time-t<.19);
    const event = time>=2.26 && time<2.69 ? '242' :
      lastBounce ? (lastBounce===1.73?'173':'73') :
      time>=1 && time%1<.24 ? '100' : 'flight';
    get('seek').value=step;
    get('seek').style.setProperty('--pct',time*25+'%');
    get('seek').setAttribute('aria-valuetext',seconds+'초');
    get('now').textContent=seconds;
    get('total').textContent=bounces.filter(t=>t!==1.73 && t<=time).length+'회';
    get('speed').textContent=unavailable?'—':'가능';
    if (get('desc').textContent!==descriptions[event]) {
      get('desc').textContent=descriptions[event];
      for(const b of jumps) b.setAttribute('aria-pressed',String(b.dataset.jump===event));
    }
  }

  function play(on) {
    playing=on;
    cancelAnimationFrame(request);
    get('icon').setAttribute('d',on?'M5 4H10V20H5ZM14 4H19V20H14Z':'M7 4L21 12L7 20Z');
    get('play').setAttribute('aria-label',on?'일시정지':'재생');
    if (!on) return;
    if (time>=4) time=0;
    previous=performance.now();
    request=requestAnimationFrame(frame);
  }
  function frame(now) {
    if (!playing) return;
    if (now-previous>=30) {
      time = Math.min(4,time+Math.min(100,now-previous)/(1000*duration()));
      previous=now;
      render();
    }
    if (time>=4) play(false);
    else request=requestAnimationFrame(frame);
  }
  function seek(value) {
    play(false);
    time=Number(value)/100;
    render();
  }
  get('play').addEventListener('click',()=>play(!playing));
  get('seek').addEventListener('input',e=>seek(e.target.value));
  for(const button of jumps) button.addEventListener('click',()=>seek(button.dataset.jump));
  for(const button of sports) button.addEventListener('click',()=>{
    play(false);
    pickle=button.dataset.sport==='pickleball';
    for (const b of sports) b.setAttribute('aria-pressed',String(b===button));
    drawField();
    render();
  });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) play(false); });
  drawField();
  play(false);
  render();
})();
