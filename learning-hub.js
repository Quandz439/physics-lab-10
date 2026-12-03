/* PHYSICS LAB 10 — Learning progress */
(() => {
  const root = document.querySelector('[data-learning-hub]');
  if (!root) return;
  const storageKey = 'physics-lab-10-learning-progress-v1';
  const checks = [...root.querySelectorAll('[data-module-check]')];
  const fill = root.querySelector('#learningProgressFill');
  const count = root.querySelector('#learningProgressCount');
  const reset = root.querySelector('#learningReset');
  let completed = {};
  try { completed = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch (_) { completed = {}; }

  function render() {
    let done = 0;
    checks.forEach((input) => {
      const key = input.dataset.moduleCheck;
      input.checked = Boolean(completed[key]);
      const label = input.closest('.module-check');
      if (label) label.classList.toggle('is-done', input.checked);
      if (input.checked) done++;
    });
    const percent = checks.length ? Math.round(done / checks.length * 100) : 0;
    if (fill) fill.style.width = percent + '%';
    if (count) count.textContent = done + '/' + checks.length + ' chủ đề · ' + percent + '%';
  }
  checks.forEach((input) => input.addEventListener('change', () => {
    completed[input.dataset.moduleCheck] = input.checked;
    try { localStorage.setItem(storageKey, JSON.stringify(completed)); } catch (_) {}
    render();
  }));
  if (reset) reset.addEventListener('click', () => {
    completed = {};
    try { localStorage.removeItem(storageKey); } catch (_) {}
    render();
  });
  render();
})();