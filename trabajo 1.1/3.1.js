const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('.section');

function showSection(id) {
  sections.forEach(sec => sec.classList.toggle('is-active', sec.id === id));
}

navLinks.forEach(btn => {
  btn.addEventListener('click', () => showSection(btn.dataset.target));
});



document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav').classList.toggle('active');
});



const display = document.getElementById('calc-display');
const keys = document.querySelector('.calc__keys');
const eqBtn = document.getElementById('calc-eq');

function insert(value) { display.value += value; }
function back() { display.value = display.value.slice(0, -1); }
function clearAll() { display.value = ''; }
function calculate() {
  try { display.value = eval(display.value) || ''; }
  catch { display.value = "Error"; }
}
function applyFunction(fn) {
  let val = eval(display.value || 0);
  switch (fn) {
    case "clear": return clearAll();
    case "back": return back();
    case "sqrt": display.value = Math.sqrt(val); break;
    case "pow2": display.value = Math.pow(val, 2); break;
    case "percent": display.value = val / 100; break;
    case "inv": display.value = val !== 0 ? 1 / val : "Error"; break;
  }
}
if (keys) {
  keys.addEventListener('click', ev => {
    const key = ev.target.dataset.k;
    const fn = ev.target.dataset.fn;
    if (key) insert(key);
    else if (fn) applyFunction(fn);
  });
}
if (eqBtn) eqBtn.addEventListener('click', calculate);
