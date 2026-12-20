(() => {
  const byId = id => document.getElementById(id);

  // Synthetic vertical coordinates in image space. Larger values are lower.
  const samples = [22, 32, 46, 64, 45, 34, 28, 30, 34, 39, 32, 27, 30,
    39, 51, 68, 55, 49, 43, 35, 33, 31, 28, 27, 25];
  const x = i => 24 + 24 * i;
  const y = v => (v - 12) * 3;
  const peaks = [];
  function point(group, type, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', type);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    byId(group).append(node);
    return node;
  }
  byId('trace').setAttribute('d', samples.map((v,i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v)).join(' '));
  samples.forEach((v, i) => {
    const cx = x(i), cy = y(v);
    point('samples', 'circle', {cx, cy, r: 4.5, fill: '#addef1'});
    if (!i || i === samples.length - 1) return;
    const depth = Math.min(v - samples[i - 1], v - samples[i + 1]);
    if (depth <= 0) return;
    const dot = point('bounces', 'circle', {cx, cy, r: 9, 'stroke-width': 3});
    const tag = point('bounces', 'text', {x: cx, y: cy + 35, 'text-anchor': 'middle'});
    tag.textContent = depth + ' px';
    peaks.push({depth, dot, tag});
  });

  const threshold = byId('threshold');
  function filterBounces() {
    const min = Number(threshold.value);
    let count = 0;
    for (const {depth, dot, tag} of peaks) {
      const pass = depth >= min;
      if (pass) count++;
      dot.setAttribute('fill', pass ? '#d0fd70' : '#102837');
      dot.setAttribute('stroke', pass ? '#d0fd7055' : '#9bbccd');
      tag.setAttribute('fill', pass ? '#d0fd70' : '#b1c9d5');
    }
    byId('limit').textContent = min + ' px';
    threshold.setAttribute('aria-valuetext', min + '픽셀');
    byId('hits').textContent = count + '개';
    byId('summary').textContent = [
      '세 지점 모두 기준을 넘지 못했습니다.',
      '반등 폭이 가장 큰 지점만 남습니다.',
      '5px의 작은 움직임은 제외됩니다.',
      '작은 움직임까지 후보로 남습니다.'
    ][count];
  }
  threshold.addEventListener('input', filterBounces);
  filterBounces();
  document.querySelector('.graph-demo').hidden = false;

  function choices(attribute, update) {
    const buttons = [...document.querySelectorAll('[data-' + attribute + ']')];
    function select(button) {
      for (const item of buttons) item.setAttribute('aria-pressed', button === item);
      update(button.dataset[attribute]);
    }
    for (const button of buttons) button.addEventListener('click', () => select(button));
    select(buttons[0]);
  }

  const drafts = {
    saved: ['임시저장 목록에서 확인 · 사진 5장', '저장 확인', '발행 전 검토로 이동',
      '대상 계정, 제목, 미디어 수와 저장 시각을 확인해 완료로 기록합니다. 글의 내용과 발행 여부는 사용자가 결정합니다.'],
    unknown: ['저장 응답 없음 · 저장 시각 미확인', '확인 대기', '자동 재시도 중지',
      '글이 저장된 뒤 응답만 끊겼을 수 있습니다. 같은 글을 또 만들지 않도록 작업을 보류하고 임시저장 목록을 확인합니다.'],
    duplicate: ['같은 작업 ID · 이전 저장 기록 있음', '중복 방지', '이미 저장한 폴더 건너뛰기',
      '공유 폴더에 저장된 완료 기록을 확인합니다. 이 폴더에 대해서는 AI를 다시 호출하거나 새 초안을 만들지 않습니다.']
  };
  choices('blog', key => {
    const [receipt, status, title, reason] = drafts[key];
    byId('receipt').textContent = receipt;
    byId('blog-status').textContent = status;
    byId('blog-result').textContent = title;
    byId('blog-reason').textContent = reason;
  });
  document.querySelector('.blog-demo').hidden = false;

  const unitPrice = 4000;
  const history = [
    {units: 5, status: '신규 등록', note: '품목과 금액을 확인해 발주 대장에 한 줄을 추가합니다.'},
    {status: '중복 제외', note: '같은 첨부가 다시 도착했습니다. 발주 수량을 더하지 않고 기존 한 줄을 유지합니다.'},
    {units: 7, status: '수정 반영', note: '유효한 수정본이 도착했습니다. 기존 5개를 7개로 교체하고 변경 이력을 남깁니다.'},
    {status: '확인 필요', note: '수정본에서 품목을 읽지 못했습니다. 마지막으로 검증한 7개를 유지하고 확인이 필요한 건으로 표시합니다.'},
    {status: '취소 검토', note: '취소 요청은 담당자가 확인하도록 표시합니다. 결정 전까지 발주 행과 기존 수량을 보존합니다.'}
  ];
  choices('step', key => {
    const index = Number(key);
    const units = history.slice(0, index + 1).reduce((last, event) => event.units ?? last, 0);
    byId('units').textContent = units + '개';
    byId('total').textContent = (units * unitPrice).toLocaleString('ko-KR') + '원';
    byId('order-state').textContent = history[index].status;
    byId('explanation').textContent = history[index].note;
  });
  document.querySelector('.order-demo').hidden = false;
})();
