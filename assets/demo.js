(() => {
  const video = document.querySelector('#film');
  const play = document.querySelector('.watch-demo');
  const chapters = document.querySelector('.chapters');
  const stops = Array.from(chapters.querySelectorAll('button[data-seconds]'));
  let active = -1;
  let pending = null;

  function highlight() {
    const position = pending ?? video.currentTime;
    const index = stops.reduce((result, button, i) =>
      position >= Number(button.dataset.seconds) ? i : result, 0);
    if (index === active) return;
    active = index;
    stops.forEach((button, i) => {
      if (index === i) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  function seek() {
    if (pending === null || !video.readyState) return;
    video.currentTime = pending;
    pending = null;
  }

  async function start(seconds) {
    video.controls = true;
    play.hidden = true;
    pending = seconds;
    seek();
    highlight();
    try {
      await video.play();
    } catch (error) {
      if (error.name !== 'AbortError') video.focus({preventScroll:true});
    }
  }

  play.hidden = false;
  video.controls = false;
  chapters.hidden = false;
  play.addEventListener('click', () => {
    start(0);
    video.focus({preventScroll:true});
  });
  for (const button of stops) {
    button.addEventListener('click', () => start(Number(button.dataset.seconds)));
  }
  video.addEventListener('loadedmetadata', seek);
  video.addEventListener('timeupdate', highlight);
  video.addEventListener('seeked', highlight);
  video.addEventListener('play', () => {
    play.hidden = true;
    video.controls = true;
  });
})();
