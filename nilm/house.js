// A deliberately simple forward model of simultaneous demand, in watts.
(() => {
  const stage = document.querySelector('.home-stage');
  const intro = document.getElementById('home-intro');
  const start = document.querySelector('.open-model');
  const panel = document.getElementById('home-controls');
  const controls = stage.querySelectorAll('[data-load]');
  const total = document.getElementById('home-reading');
  const loads = [160, 500, 7200];
  const active = [false, false, false];
  const baseLoad = 100;
  const display = new Intl.NumberFormat('en-CA');
  function show(open) {
    panel.hidden = !open;
    intro.hidden = open;
  }
  function render() {
    const power = loads.reduce((sum,w,i) => sum + (active[i] ? w : 0), baseLoad);
    total.textContent = display.format(power) + ' W';
    controls.forEach(button => button.setAttribute('aria-pressed', String(active[Number(button.dataset.load)])));
  }
  start.hidden = false;
  stage.querySelector('.points').hidden = false;
  start.addEventListener('click', () => {
    show(true);
    document.getElementById('demo-title').focus({preventScroll:true});
    if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({block:'start'});
  });
  controls.forEach(button => button.addEventListener('click', () => {
    const i = Number(button.dataset.load);
    const first = panel.hidden;
    if (first) show(true);
    active[i] = !active[i];
    render();
    if (button.closest('.points') && total.getBoundingClientRect().top < 0) {
      stage.scrollIntoView({block:'start'});
    }
  }));
  function close() {
    active.fill(false);
    render();
    show(false);
    start.focus({preventScroll:true});
  }
  panel.querySelector('.close-model').addEventListener('click',close);
  stage.addEventListener('keydown',e=>{ if(e.key==='Escape' && !panel.hidden) close(); });
})();
