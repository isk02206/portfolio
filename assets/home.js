const find = selector => document.querySelector(selector);
const cv = find('#cv');
find('#show-cv').onclick = () => cv.showModal();
cv.addEventListener('click', e => {
  if (e.target !== cv) return;
  const box = cv.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) cv.close();
});
function setLayout(list) {
  document.body.classList.toggle('rows', list);
  find('#list').setAttribute('aria-pressed', list);
  find('#grid').setAttribute('aria-pressed', !list);
  try { sessionStorage.setItem('project-view', list ? 'list' : 'grid') } catch {}
}
find('#list').onclick = () => setLayout(true);
find('#grid').onclick = () => setLayout(false);
try { setLayout(sessionStorage.getItem('project-view') === 'list') } catch {}
find('.switch').onclick = e => {
  const off = find('.hero-photo').classList.toggle('off');
  e.currentTarget.setAttribute('aria-pressed', !off);
};
