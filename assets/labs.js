(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const select = (att,update) => {
    const buttons = Array.from(document.querySelectorAll('button[data-' + att + ']'));
    const show = b => {
      buttons.forEach(other => other.setAttribute('aria-pressed',String(other===b)));
      update(b.dataset[att]);
    };
    buttons.forEach(b=>b.onclick=()=>show(b));
    show(buttons[0]);
  };

  if ($('#ref-arm')) {
    const point = (a,len) => [220-len*Math.cos(a*Math.PI/180),164-len*Math.sin(a*Math.PI/180)];
    const render = () => {
      const angles = ['ref','phone'].map(k=>{
        const a=Number($('#'+k).value), [x,y]=point(a,139);
        $('#'+k+'-arm').setAttribute('d','M220 164L'+x+' '+y);
        $('#'+k+'-end').setAttribute('cx', x);
        $('#'+k+'-end').setAttribute('cy', y);
        $('#'+k+'-val').textContent = a+'°';
        return a;
      });
      const [low,high]=angles.slice().sort((a,b)=>a-b);
      $('#arc').setAttribute('d','M220 164L'+point(low,87).join(' ')+' A87 87 0 0 1 '+point(high,87).join(' ')+'Z');
      $('#error-val').textContent = (high-low)+'°';
    };
    $('#ref').oninput = $('#phone').oninput = render;
    $('#reset').onclick = ()=>{ $('#ref').value=90;$('#phone').value=104;render(); };
    render();
  }

  if ($('#chart')) {
    const measures = {
      time: {values:[90.533,70.790,62.961],name:'네 편 전체 완료 시간',suffix:'초',note:'4개 동시 처리에서 네 편을 모두 끝내는 시간이 2개 동시 처리보다 약 11% 짧았습니다.'},
      memory: {values:[471.8,613.4,1133.4],name:'메모리 사용량의 최대치',suffix:' MiB',note:'4개 동시 처리의 최대 메모리 사용량은 순차 처리의 약 2.4배였습니다.'}
    };
    const chart=$('#chart');
    chart.innerHTML=[1,2,4].map(n=>'<div class="bar-row"><span>'+n+'개</span><div class="rail"><div class="bar"></div></div><strong></strong></div>').join('');
    select('metric',k=>{
      const m=measures[k];
      $('#chartlabel').textContent=m.name;
      chart.querySelectorAll('.bar-row').forEach((r,i)=>{
        r.querySelector('.bar').style.setProperty('--value',100*m.values[i]/Math.max(...m.values)+'%');
        r.querySelector('strong').textContent=m.values[i].toFixed(k==='time'?2:1)+m.suffix;
      });
      $('.metric-info').textContent=m.note;
    });
  }

  if ($('#verdict')) {
    const menu = {'바질 파스타':13500,'티라미수':6500};
    const samples = ['바질 파스타 13500원, 티라미수 6,500원. 12월 25일까지 만나 보세요.',
      '바질 파스타 6,500원, 티라미수 13,500원. 12월 25일까지 만나 보세요.',
      '바질 파스타 13,500원, 티라미수 6,500원. 12월 26일까지 만나 보세요.'];
    select('draft',k=>{
      const s=samples[k], problems=[];
      $('#copy').textContent=s;
      for (const [key,price] of Object.entries(menu)) {
        const match = s.match(new RegExp(key+'\\s*([\\d,]+)원'));
        if (!match || Number(match[1].replaceAll(',',''))!==price) problems.push(key+' 가격');
      }
      if (!/12월\s*25일/.test(s)) problems.push('행사 종료일');
      $('#verdict').dataset.ok=String(!problems.length);
      $('#verdict').textContent=problems.length ? '검토 필요  /  '+problems.join(', ')+' 불일치' : '검사 통과  /  두 가격과 종료일이 모두 일치합니다.';
    });
  }

  if ($('#receive')) {
    const events = [
      [1,'신규','2,000만 원','신규 공고를 등록했습니다.'],
      [2,'정정','2,500만 원','금액을 수정하고 첫 공고도 이력에 남겼습니다.'],
      [1,'지연 도착','2,000만 원','이전 차수입니다. 정정된 금액을 유지합니다.'],
      [3,'취소','접수 중단','취소를 반영하고 신청 대상에서 제외했습니다.'],
      [3,'같은 공고 재수신','접수 중단','같은 차수이므로 다시 알리지 않습니다.']
    ];
    let step=0;
    const render = () =>{
      const list=events.slice(0,step+1);
      const newest=list.reduce((a,v)=>v[0]>a[0]?v:a);
      const count=new Set(list.map(v=>v[0])).size;
      $('#notice-desc').textContent=newest[0]+'차  /  '+newest[1]+'  /  '+newest[2];
      $('#updates').innerHTML=list.map(e=>'<li class="'+(e===newest?'current':'')+'"><b>'+e[0]+'차  '+e[1]+'</b><span>'+e[2]+'</span></li>').join('');
      $('#notice-report').textContent='알림 '+count+'건  ·  '+events[step][3];
      $('#receive').textContent=['정정본 받기','늦은 원본 받기','취소 공고 받기','취소 공고 다시 받기','처리 완료'][step];
      $('#receive').disabled=step===events.length-1;
    };
    $('#receive').onclick=()=>{step++;render()};
    $('#again').onclick=()=>{step=0;render()};
    render();
  }

  if ($('#guides')) {
    const marks = [['눈높이',18,5,35,145],['허리',45,36,63,144],['발목',87,64,98,144]];
    $('#guides').innerHTML=marks.map(([name,value,min,max],i)=>
      '<label class="range-label" for="pos'+i+'">'+name+'<output id="read'+i+'"></output></label><input type="range" min="'+min+'" max="'+max+'" value="'+value+'" id="pos'+i+'">').join('');
    function update(reset){
      $('#targets').innerHTML=marks.map(([name,value,min,max,x],i)=>{
        const input=$('#pos'+i);
        if(reset)input.value=value;
        const y=input.value*4;
        $('#read'+i).textContent=input.value+'%';
        return '<g transform="translate(0 '+y+')"><path d="M0 0H300" stroke="black" opacity=".3" stroke-width="3"/><path d="M0 0H300" stroke="#d0fd70" stroke-width="1.5" stroke-dasharray="6 3"/><circle cx="'+x+'" r="9" fill="none" stroke="#d0fd70" stroke-width="2"/><rect x="237" y="-10" rx="4" width="57" height="20" fill="#102330"/><text x="265" y="4" font-size="12" fill="white" text-anchor="middle">'+name+'</text></g>';
      }).join('');
    }
    const toggle=visible=>{
      $('.sample-photo').classList.toggle('hide',!visible);
      $('#marks').setAttribute('aria-pressed', String(visible));
    };
    $('#guides').oninput=()=>{toggle(true); update(false)};
    $('#marks').onclick=()=>toggle($('#marks').getAttribute('aria-pressed')!=='true');
    $('#restore').onclick=()=>{toggle(true);update(true)};
    update(true);
  }
})();
