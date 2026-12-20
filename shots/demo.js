(() => {
  const root = document.getElementById('experiment');
  if (!root) return;

  const end = 120;
  const fps = 60;
  const colors = ['#78dcff', '#d0fd70'];
  const sides = ['왼손', '오른손'];

  // Illustrative rear-view motion, sampled every 1/60 s. Keys specify frame,
  // shoulder centre, half-width, tilt, both wrists, racket angle and hip x.
  // A two-handed grip derives the left wrist from the racket handle instead.
  const shots = [
    {
      name: '포핸드', focus: 66, hit: 66,
      note: '몸 오른쪽에서 공을 맞힌 뒤 오른손이 왼쪽 어깨 쪽으로 올라갑니다.',
      phases: [[0, '준비'], [19, '백스윙'], [51, '스윙'], [64, '임팩트'], [69, '팔로스루'], [97, '복귀']],
      keys: [
        [0, 240,174,22,0, 224,203, 258,199, -68, 240],
        [16,234,179,20,1, 214,196, 273,188, -64, 238],
        [33,231,176,14,4, 188,174, 296,164, -29, 239],
        [47,235,182,13,6, 175,167, 302,193,  11, 242],
        [56,241,184,17,5, 185,178, 309,215,  23, 244],
        [66,248,170,22,1, 195,199, 331,187, -10, 247],
        [74,255,163,16,-4,210,204, 284,149, -86, 249],
        [83,257,163,11,-5,220,211, 224,141,-157, 249],
        [93,255,166,12,-4,221,211, 216,156,-171, 250],
        [108,248,173,19,-2,222,205,241,191,-120, 246],
        [120,240,174,22,0, 224,203,258,199, -68, 240]
      ]
    },
    {
      name: '백핸드', focus: 66, hit: 66,
      note: '양손으로 라켓을 잡고 왼쪽에서 스윙하면 두 손목의 높이가 비슷한 시점에 변합니다.',
      phases: [[0, '준비'], [19, '백스윙'], [51, '스윙'], [64, '임팩트'], [69, '팔로스루'], [97, '복귀']],
      twoHands: true,
      keys: [
        [0, 260,174,22,0, 0,0, 251,206,-109, 260],
        [16,263,179,19,0, 0,0, 239,193,-104, 260],
        [32,265,177,12,-4,0,0, 220,176,-132, 260],
        [46,260,183,10,-6,0,0, 211,193,-168, 255],
        [56,255,183,12,-4,0,0, 211,216,-201, 252],
        [66,246,172,11,-1,0,0, 197,194,-172, 248],
        [74,241,162,17,3, 0,0, 244,157, -94, 245],
        [84,238,161,13,5, 0,0, 272,137, -19, 244],
        [93,238,166,11,4, 0,0, 274,150,  -8, 244],
        [108,247,173,17,2,0,0, 261,185, -49, 249],
        [120,260,174,22,0,0,0, 251,206,-109, 260]
      ]
    },
    {
      name: '서브', focus: 43, hit: 72, release: 31,
      note: '공을 띄우는 왼손이 먼저 어깨 위로 올라가고, 이어서 라켓을 든 오른손이 정점에 닿습니다.',
      phases: [[0, '준비'], [17, '토스'], [46, '라켓 드롭'], [61, '스윙'], [70, '임팩트'], [75, '팔로스루'], [98, '복귀']],
      keys: [
        [0, 239,170,17,2, 224,205, 247,208,-138, 242],
        [15,237,180,16,3, 212,225, 257,232,-193, 241],
        [23,236,176,16,5, 190,186, 282,227,-262, 241],
        [31,237,171,15,8, 202,134, 308,192,-329, 243],
        [43,241,178,15,13,228,102, 299,148,-408, 246],
        [53,243,183,15,14,237,108, 277,145,-476, 246],
        [61,249,171,16,7, 217,132, 288,151,-576, 248],
        [66,254,158,19,-3,195,178, 302,126,-650, 251],
        [72,259,152,17,-8,228,208, 292, 84,-811, 253],
        [78,263,160,15,-4,227,208, 264,135,-868, 255],
        [88,264,180,12,1, 241,220, 221,209,-932, 255],
        [99,259,183,13,3, 239,227, 227,226,-961, 252],
        [111,248,173,16,3,228,215, 249,217,-910, 247],
        [120,239,170,17,2,224,205, 247,208,-858, 242]
      ]
    }
  ];

  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const offset = ([x,y], angle, length) => [
    x + length * Math.cos(angle * Math.PI / 180),
    y + length * Math.sin(angle * Math.PI / 180)
  ];

  function interpolate(keys, frame) {
    const i = keys.findIndex(k => k[0] >= frame);
    if (i === 0) return keys[0];
    const a = keys[i-1], b = keys[i];
    const prev = keys[i-2] || a, next = keys[i+1] || b;
    const span = b[0] - a[0], t = (frame - a[0]) / span;
    return a.map((v, j) => {
      const slopeA = span * (b[j] - prev[j]) / (b[0] - prev[0]);
      const slopeB = span * (next[j] - v) / (next[0] - a[0]);
      return v + t*t*(3 - 2*t)*(b[j] - v) + t*(1-t)*((1-t)*slopeA - t*slopeB);
    });
  }

  // Bend joints in the image plane, allowing foreshortening toward the net.
  function bend([x,y], [u,v], length, outward, outwardBias) {
    const dx = u-x, dy = v-y, d = Math.hypot(dx,dy);
    const arc = Math.sqrt(Math.max(0, length*length - d*d/4));
    // Project the preferred bend direction onto the perpendicular bisector.
    const nx = -dy / Math.max(d, 1), ny = dx / Math.max(d, 1);
    const bendSize = arc * (nx*outward*outwardBias + ny*(1-outwardBias));
    return [(x+u)/2 + nx*bendSize, (y+v)/2 + ny*bendSize];
  }

  function pose(shot, frame) {
    const [,x,y,width,tilt,lx,ly,rx,ry,angle,hipX] = interpolate(shot.keys, frame);
    const lift = shot.release ? Math.max(0, 164-y) : 0;
    const shoulders = [[x-width, y-tilt], [x+width, y+tilt]];
    const wrists = [shot.twoHands ? offset([rx,ry], angle, 14) : [lx,ly], [rx,ry]];
    const head = [x + (x-hipX)*0.27, y-26];
    const hips = [[hipX-14,y+53],[hipX+14,y+53]];
    const stance = shot.release ? 24 : 45;
    const feet = [[shot.keys[0][1]-stance,310-lift],[shot.keys[0][1]+stance,313-lift]];
    const elbows = wrists.map((w, i) => bend(shoulders[i], w, 34, i ? 1 : -1, 0.30));
    const knees = feet.map((f, i) => bend(hips[i], f, 51, i ? 1 : -1, 0.46));
    const joints = [...shoulders,...elbows,...wrists,...hips,...knees,...feet];
    const top = Math.min(head[1]-14, ...joints.map(p => p[1]-5));
    const bottom = Math.max(...feet.map(f => f[1]+6));
    const box = [Math.min(...joints.map(p => p[0]))-9, top, Math.max(...joints.map(p => p[0]))+9, bottom];
    return {shoulders, wrists, elbows, head, hips, feet, knees, angle, box};
  }

  function shotMotion(shot) {
    const frames = Array.from({length:end+1}, (_,i) => pose(shot,i));
    const heights = frames.map(({box}) => box[3]-box[1]).sort((a,b) => a-b);
    const scale = heights[Math.floor(heights.length/2)];
    for (const p of frames) {
      const shoulderY = (p.shoulders[0][1] + p.shoulders[1][1]) / 2;
      p.signals = p.wrists.map(w => (shoulderY - w[1]) / scale);
    }
    return frames;
  }

  root.innerHTML = `
    <style>
    #experiment .sl-lab{background:#091e2e;color:#f5fafd;border-radius:18px;overflow:hidden;line-height:1.5;text-align:left;--blue:#78dcff;--lime:#d0fd70;--pad:clamp(16px,2.7vw,34px)}
    #experiment .sl-toolbar,#experiment .sl-controls,#experiment .sl-legend,#experiment .sl-stage{display:flex;align-items:center;gap:14px;justify-content:space-between}
    #experiment .sl-toolbar{padding:18px var(--pad);border-bottom:1px solid #ffffff20;flex-wrap:wrap}
    #experiment .sl-tabs{display:flex;background:#041624;border-radius:10px;padding:4px;gap:3px}
    #experiment .sl-tabs button{font-size:15px;color:#c1cfdb;padding:0 clamp(15px,2vw,24px);min-height:40px;font-weight:650;border-radius:7px}
    #experiment .sl-tabs button:hover{color:white;background:#143547}
    #experiment .sl-tabs [aria-selected=true]{color:#14291e;background:var(--lime)}
    #experiment .sl-tabs [aria-selected=true]:hover,#experiment .sl-play:hover{background:#e4ffad;color:#14291e}
    #experiment .sl-tag{font-size:13px;color:#c5d6e3}
    #experiment .sl-body{display:grid;grid-template-columns:1.16fr 1fr}
    #experiment .sl-court{position:relative;background:radial-gradient(ellipse at 50% 45%,#195361,#0b3140 75%);display:grid;align-items:center;overflow:hidden}
    #experiment .sl-court>svg,#experiment #shot-chart{display:block;width:100%;height:auto}
    #experiment .sl-stage{position:absolute;top:16px;left:var(--pad);font-size:14px;font-weight:650;gap:8px}
    #experiment .sl-stage:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--lime)}
    #experiment .sl-analysis{padding:25px var(--pad);min-width:0;align-self:center}
    #experiment .sl-title{color:white;font-size:clamp(17px,1.75vw,21px);font-weight:710;letter-spacing:-.035em}
    #experiment .sl-legend{margin:13px 0 9px;justify-content:flex-start;gap:clamp(12px,2vw,25px);flex-wrap:wrap;font-size:14px}
    #experiment .sl-legend span{display:inline-flex;align-items:center;gap:6px}
    #experiment .sl-legend span:before{content:'';width:9px;height:9px;border-radius:50%;background:currentColor}
    #experiment .sl-legend span:first-child:before{border-radius:2px}
    #experiment .sl-legend b,#experiment .sl-clock{font:600 13px var(--mono);letter-spacing:0}
    #experiment #shot-chart{cursor:crosshair;touch-action:pan-y}
    #experiment .sl-note{font-size:15px;color:#ecf3f5;line-height:1.6;min-height:3.2em;margin-top:12px}
    #experiment .sl-rule{font-size:13px;line-height:1.55;color:#aac1d0;margin-top:6px}
    #experiment .sl-controls{padding:15px var(--pad);border-top:1px solid #ffffff20;gap:clamp(12px,2vw,22px)}
    #experiment .sl-play{display:grid;place-items:center;width:43px;height:43px;border-radius:50%;flex:none;background:var(--lime);color:#102817}
    #experiment .sl-clock{white-space:nowrap;color:#b0c4d3}
    #experiment .sl-clock b{color:#fff}
    #experiment .sl-controls input{appearance:none;min-width:0;flex:1;height:38px;cursor:pointer;margin:0;background:linear-gradient(to right,var(--lime) var(--pos),#3f5666 var(--pos)) left center / 100% 4px no-repeat}
    #experiment .sl-controls input::-webkit-slider-thumb{appearance:none;width:16px;height:16px;border-radius:50%;background:var(--lime)}
    #experiment .sl-controls input::-moz-range-thumb{border:none;width:16px;height:16px;border-radius:50%;background:var(--lime)}
    #experiment .sl-lab :focus-visible{outline:2px solid var(--blue);outline-offset:3px}
    @media(max-width:830px){
      #experiment .sl-body{grid-template-columns:minmax(0,1fr)}
      #experiment .sl-analysis{padding:18px var(--pad)}
      #experiment #shot-chart{max-width:435px;margin-inline:auto}
      #experiment .sl-court>svg{max-height:370px}
      #experiment .sl-note{min-height:0;font-size:14px}
      #experiment .sl-legend{font-size:13px}
    }
    @media(max-width:610px){
      #experiment .sl-toolbar{padding:12px var(--pad);gap:9px;justify-content:center}
      #experiment .sl-tabs{width:100%}
      #experiment .sl-tabs button{flex:1;padding-inline:0;font-size:14px}
      #experiment .sl-tag{font-size:12px}
      #experiment .sl-stage{top:10px;font-size:12px}
      #experiment .sl-clock,#experiment .sl-legend b{font-size:12px}
      #experiment .sl-clock .sl-total{display:none}
      #experiment .sl-controls{padding-block:12px}
      #experiment .sl-play{width:40px;height:40px}
    }
    </style>
    <div class="sl-lab">
      <div class="sl-toolbar">
        <div class="sl-tabs" role="tablist" aria-label="샷 선택">
          ${shots.map((shot,i) => `<button type="button" id="shot-tab-${i}" role="tab" aria-controls="shot-panel">${shot.name}</button>`).join('')}
        </div>
        <span class="sl-tag">오른손잡이 기준 · 합성 데이터 예시</span>
      </div>
      <div id="shot-panel" role="tabpanel">
        <div class="sl-body">
          <div class="sl-court">
            <svg viewBox="0 0 500 360" role="img" aria-label="선수 뒤에서 본 관절과 양손의 이동 경로">
              <defs>
                <pattern id="sl-grid" width="25" height="25" patternUnits="userSpaceOnUse">
                  <path d="M0 25V0H25" stroke="#8acdda" stroke-opacity=".12" fill="none"/>
                </pattern>
                <pattern id="sl-strings" width="4" height="4" patternUnits="userSpaceOnUse">
                  <path d="M0 4V0H4" stroke="white" stroke-opacity=".55" fill="none"/>
                </pattern>
              </defs>
              <rect width="500" height="360" fill="url(#sl-grid)"/>
              <path d="M0 151H500V360H0Z" fill="#087a79" opacity=".21"/>
              <g fill="none" stroke="#a1e9db" stroke-opacity=".3" stroke-width="1.6">
                <path d="M0 151H500M0 230H500M0 321H500M250 151V230M88 151L-50 360M412 151L550 360M53 151L-120 360M447 151L620 360"/>
                <path d="M0 124Q250 136 500 124" stroke-width="2.5"/>
              </g>
              <g id="shot-paths" fill="none" stroke-width="2.2"></g>
              <g id="shot-figure" stroke-linecap="round" stroke-linejoin="round"></g>
            </svg>
            <span class="sl-stage"></span>
          </div>
          <div class="sl-analysis">
            <div class="sl-title">어깨 기준 손목 높이</div>
            <div class="sl-legend">
              ${sides.map((s,i) => `<span style="color:${colors[i]}">${s} <b></b></span>`).join('')}
            </div>
            <svg id="shot-chart" viewBox="0 0 360 148" role="img" aria-label="시간에 따른 양손의 상대 높이 그래프">
              <g font-family="var(--mono)" font-size="11.5" fill="#aec4d0">
                ${[40,20,0,-20,-40].map(v => `<text x="32" y="${68-v*1.32}" text-anchor="end">${v>0?'+':''}${v}%</text>
                  <path d="M42 ${64-v*1.32}H346" stroke="#c9e6f8" opacity="${v === 0 ? .48 : .15}"/>`).join('')}
                ${[0,.5,1,1.5,2].map(s => `<text x="${42+s*152}" y="142" text-anchor="middle">${s}s</text>`).join('')}
              </g>
              <g id="shot-lines" fill="none" stroke-width="2.4"></g>
              <g id="shot-marker"></g>
            </svg>
            <p class="sl-note"></p>
            <p class="sl-rule">두 어깨의 평균 높이와 손목의 높이 차를 이 구간의 선수 검출 상자 높이 중앙값으로 나눴습니다. 어깨 위는 양수, 아래는 음수입니다.</p>
          </div>
        </div>
        <div class="sl-controls">
          <button type="button" class="sl-play" id="shot-play"></button>
          <input id="shot-time" type="range" aria-label="샷 재생 위치" min="0" max="${end}" step="1">
          <span class="sl-clock"><b></b><span class="sl-total"> / 2.00s</span></span>
          <span class="sl-tag">0.5×</span>
        </div>
      </div>
    </div>`;

  const $ = selector => root.querySelector(selector);
  const tabs = Array.from(root.querySelectorAll('[role=tab]'));
  const values = root.querySelectorAll('.sl-legend b');
  const range = $('#shot-time');
  const chart = $('#shot-chart');
  const play = $('#shot-play');
  let sample, motion, frame, animation, preview;

  const point = p => p.map(v => v.toFixed(1)).join(',');
  const path = points => 'M' + points.map(point).join('L');
  const dot = ([x,y], color, size) =>
    `<circle cx="${x}" cy="${y}" r="${size}" fill="${color}" stroke="#083440" stroke-width="1.5"/>`;
  const graphPoint = (i, signal) => [42 + i/end*304, 64 - signal*132];

  function ballPosition(i) {
    const swing = motion[sample.hit];
    const [cx,cy] = offset(swing.wrists[1], swing.angle, 51);
    const direction = sample.twoHands ? -1 : 1;
    if (i > sample.hit) {
      const t = (i-sample.hit)/32;
      const y = cy + (149-cy)*t - 52*t*(1-t);
      return [cx - 184*direction*t, y, 5 - 3*t];
    }
    if (sample.release) {
      if (i < sample.release) return [...motion[i].wrists[0], 5];
      const [x,y] = motion[sample.release].wrists[0];
      const t = (i-sample.release)/(sample.hit-sample.release);
      return [x + (cx-x)*t, y + (cy-y)*t - 214*t*(1-t), 5];
    }
    const t = (i - sample.hit + 46)/46;
    return [cx - (1-t)*138*direction, cy + (140-cy)*(1-t) - 120*t*(1-t), 2 + t*3];
  }

  function athlete(i) {
    const {shoulders, wrists, elbows, head, hips, feet, knees, angle, box} = motion[i];
    const [l,t,r,b] = box;
    const [x,y] = head;
    const [bx,by,br] = ballPosition(i);
    const limbs = [0,1].map(s => [wrists[s], elbows[s], shoulders[s], hips[s], knees[s], feet[s]]);
    const bones = limbs.map(path).join('') + path(shoulders) + path(hips);
    const shirt = path([shoulders[0], shoulders[1], hips[1], hips[0]])+'Z';
    const [a,z] = wrists[1];
    return `
      <ellipse cx="250" cy="317" rx="79" ry="7" fill="#031c2c" opacity=".38"/>
      <path d="M${l} ${t+11}v-11h11 M${r-11} ${t}h11v11 M${r} ${b-11}v11h-11 M${l+11} ${b}h-11v-11" fill="none" stroke="#ceecf4" opacity=".7" stroke-width="1.5"/>
      <path d="${bones}" fill="none" stroke="#0a3847" stroke-width="13"/>
      <path d="${shirt}" stroke="#70bfb9" stroke-width="15" fill="#70bfb9" opacity=".6"/>
      <path d="M${x} ${y}v24" stroke="#d3e9ed" stroke-width="7"/>
      <ellipse cx="${x}" cy="${y}" rx="11" ry="13" fill="#8abac5" stroke="#e0f2f5" stroke-width="2.5"/>
      <path d="${bones}" fill="none" stroke="#e2f4f8" stroke-width="3.8"/>
      ${feet.map(([u,v],s) => `<path d="M${u} ${v}l${s?11:-11} 2" stroke="#b5d9e2" stroke-width="7"/>`).join('')}
      ${[...elbows,...shoulders,...knees,...hips,...feet].map(p=>dot(p,'white',4.5)).join('')}
      <g transform="translate(${a} ${z}) rotate(${angle})" stroke="#e8f2fc" fill="none">
        <path d="M-4 0H20L36 -7 M20 0L36 7" stroke-width="2.5"/>
        <path d="M-4 0H14" stroke-width="5"/>
        <ellipse cx="51" rx="19" ry="12.5" fill="url(#sl-strings)" stroke-width="2.6"/>
      </g>
      ${wrists.map((p,s) => `<path d="${path(motion.slice(Math.max(0,i-17), i+1).map(m => m.wrists[s]))}" fill="none" stroke="${colors[s]}" stroke-width="3"/>
        <circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${colors[s]}" opacity=".2"/>${dot(p,colors[s],6.7)}`).join('')}
      ${i < sample.hit+32 && (sample.release || i>=sample.hit-46) ? dot([bx,by],'#ffe571',br) : ''}`;
  }

  function show(i) {
    frame = i;
    const phase = sample.phases.filter(([start]) => start<=i).pop()[1];
    const readings = motion[i].signals.map(n => (n>=0?'+':'') + (n*100).toFixed(1)+'%');
    const [x] = graphPoint(i,0);
    $('#shot-figure').innerHTML = athlete(i);
    $('#shot-marker').innerHTML = `
      <path d="M${x} 4V123" stroke="white" stroke-opacity=".8"/>
      ${motion[i].signals.map((n,s) => dot(graphPoint(i,n),colors[s],4.8)).join('')}`;
    $('.sl-stage').textContent = phase;
    $('.sl-clock b').textContent = (i/fps).toFixed(2)+'s';
    readings.forEach((v,s) => values[s].textContent = v);
    range.value = i;
    range.style.setProperty('--pos', (i/end)*100+'%');
    range.setAttribute('aria-valuetext', `${(i/fps).toFixed(2)}초, ${phase}, 왼손 ${readings[0]}, 오른손 ${readings[1]}`);
  }

  function setPlaying(on) {
    play.setAttribute('aria-label', on ? '일시 정지' : '샷 재생');
    play.innerHTML = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="${on?'M4 3h4v14H4z M12 3h4v14h-4z':'M5 2l13 8-13 8z'}"/></svg>`;
  }

  function pause() {
    cancelAnimationFrame(animation);
    animation = null;
    setPlaying(false);
  }

  function select(index) {
    pause();
    sample = shots[index];
    motion = shotMotion(sample);
    tabs.forEach((tab,i) => {
      tab.setAttribute('aria-selected', String(index===i));
      tab.tabIndex = index===i ? 0 : -1;
    });
    $('#shot-panel').setAttribute('aria-labelledby',tabs[index].id);
    $('.sl-note').textContent = sample.note;
    $('#shot-lines').innerHTML = colors.map((c,s) =>
      `<path stroke="${c}" ${s===0?'stroke-dasharray="5 3"':''} d="${path(motion.map((m,i) => graphPoint(i,m.signals[s])))}"/>`).join('');
    $('#shot-paths').innerHTML = colors.map((c,s) =>
      `<path stroke="${c}" opacity=".58" stroke-dasharray="2 4" d="${path(motion.map(m => m.wrists[s]))}"/>`).join('');
    preview = true;
    show(sample.focus);
  }

  tabs.forEach((tab,i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const target = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[event.key];
      if (target === undefined) return;
      event.preventDefault();
      tabs[target].focus();
      select(target);
    });
  });
  play.addEventListener('click', () => {
    if (animation != null) return pause();
    if (preview || frame===end) show(0);
    preview = false;
    setPlaying(true);
    const start = performance.now(), from = frame;
    function tick(now) {
      const i = clamp(Math.floor(from + (now-start)*fps/2000), from, end);
      if (i!==frame) show(i);
      if (i===end) pause();
      else animation = requestAnimationFrame(tick);
    }
    animation = requestAnimationFrame(tick);
  });
  function seek(i) {
    if (animation != null) pause();
    preview = false;
    show(i);
  }
  range.addEventListener('input', () => seek(Number(range.value)));
  function scrub(event) {
    const bounds = chart.getBoundingClientRect();
    const x = (event.clientX-bounds.left)/bounds.width*360;
    seek(clamp(Math.round((x-42)/304*end), 0, end));
  }
  chart.addEventListener('pointerdown', event => {
    chart.setPointerCapture(event.pointerId);
    scrub(event);
  });
  chart.addEventListener('pointermove', event => {
    if (chart.hasPointerCapture(event.pointerId)) scrub(event);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animation != null) pause();
  });
  select(0);
})();
