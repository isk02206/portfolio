(() => {
  const byId = id => document.getElementById(id);
  const film = byId('film');
  const slider = byId('frame');
  const playback = byId('motion');
  const rate = byId('rate');
  const jumps = [...document.querySelectorAll('button[data-frame]')];
  const players = [
    { coach: true, ctx: byId('reference').getContext('2d'), label: byId('coach-angle') },
    { coach: false, ctx: byId('player').getContext('2d'), label: byId('player-angle') }
  ];
  if (!players.every(player => player.ctx)) return;
  const last = Number(slider.max);
  const overlays = { joints: true, trail: true };
  let frame = Number(slider.value);
  let request = null;
  let previousTime;
  let position;

  function describe() {
    if (frame < 10) return ['준비', '두 사람은 같은 자세에서 출발합니다. 스윙을 시작하면 무릎 각도가 어떻게 달라지는지 살펴보세요.'];
    if (frame < 22) return ['백스윙', '라켓을 뒤로 빼는 동안 뒷다리의 무릎 각도를 비교해 보세요. 각도가 작을수록 더 깊이 굽힌 자세입니다.'];
    if (frame < 30) return ['전진 스윙', '공에 가까워질수록 팔꿈치와 손목이 어느 방향으로 움직이는지 비교해 보세요.'];
    if (frame === 30) return ['타점', '공이 라켓에 닿는 순간 연습자의 팔꿈치가 더 굽어 있고 손목은 몸에 더 가깝습니다.'];
    return ['팔로스루', '공을 친 뒤 손목이 어깨 위로 올라가는 구간을 살펴보세요. 연습자의 손목이 코치보다 낮게 지나갑니다.'];
  }

  function render(value) {
    frame = Math.max(0, Math.min(last, value));
    const [phase, message] = describe();
    for (const { coach, ctx, label } of players) {
      drawSwing(ctx, { frame, coach, ...overlays });
      const { knee, elbow } = swingMetrics(frame, coach);
      label.textContent = frame < 22 ? '무릎 ' + Math.round(knee) + '°' : '팔꿈치 ' + Math.round(elbow) + '°';
    }
    slider.value = frame;
    slider.setAttribute('aria-valuetext', phase + ' ' + (frame + 1) + '번째 프레임');
    byId('counter').textContent = (frame + 1) + ' / ' + (last + 1);
    byId('phase').textContent = phase;
    byId('observation').textContent = message;
    byId('prev').disabled = frame === 0;
    byId('next').disabled = frame === last;
    for (const jump of jumps) jump.setAttribute('aria-pressed', frame === Number(jump.dataset.frame));
  }

  function pause() {
    if (request !== null) cancelAnimationFrame(request);
    request = null;
    playback.textContent = frame === last ? '다시 재생' : '재생';
  }

  function tick(now) {
    position += (now - previousTime) * 24 * Number(rate.value) / 1000;
    previousTime = now;
    if (Math.floor(position) !== frame) render(Math.floor(position));
    if (frame === last) pause();
    else request = requestAnimationFrame(tick);
  }

  playback.addEventListener('click', () => {
    if (request !== null) return pause();
    film.pause();
    if (frame === last) render(0);
    position = frame;
    previousTime = performance.now();
    playback.textContent = '일시 정지';
    request = requestAnimationFrame(tick);
  });
  function seek(value) {
    film.pause();
    render(value);
    pause();
  }
  slider.addEventListener('input', () => seek(Number(slider.value)));
  byId('prev').addEventListener('click', () => seek(frame - 1));
  byId('next').addEventListener('click', () => seek(frame + 1));
  for (const jump of jumps) jump.addEventListener('click', () => seek(Number(jump.dataset.frame)));
  for (const key of Object.keys(overlays)) {
    byId(key).addEventListener('click', () => {
      overlays[key] = !overlays[key];
      byId(key).setAttribute('aria-pressed', overlays[key]);
      render(frame);
    });
  }
  film.addEventListener('play', pause);
  document.querySelector('.demo-title a').addEventListener('click', () => film.pause());
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  render(frame);
  byId('court').hidden = false;
})();
