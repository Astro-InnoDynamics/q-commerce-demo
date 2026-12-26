const products = [...document.querySelectorAll('[data-product]')];
const filters = document.querySelector('.filters');
const search = document.querySelector('.search');
const input = search.querySelector('input');
const count = document.querySelector('.count');
const empty = document.querySelector('.empty');
const theme = document.querySelector('.theme-control');
let category = 'All';

function showProducts() {
  const query = input.value.trim().toLowerCase();
  let visible = 0;
  for (const product of products) {
    const matches = (category === 'All' || category === product.dataset.product) &&
      product.textContent.toLowerCase().includes(query);
    product.hidden = !matches;
    if (matches) visible++;
  }
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
  count.textContent = visible + (visible === 1 ? ' sample listing' : ' sample listings');
  empty.hidden = visible > 0;
}

for (const control of document.querySelectorAll('[data-category]')) {
  control.addEventListener('click', () => {
    category = control.dataset.category;
    if (control.matches('a')) input.value = '';
    showProducts();
  });
}
input.addEventListener('input', showProducts);

function setTheme(value) {
  const dark = value === 'dark';
  document.documentElement.dataset.theme = value;
  theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  theme.firstElementChild.textContent = dark ? '☀' : '☾';
}

let preference = null;
try { preference = localStorage.getItem('q-commerce-demo-theme'); } catch {}
setTheme(preference === 'dark' ? 'dark' : 'light');
theme.addEventListener('click', () => {
  const value = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(value);
  try { localStorage.setItem('q-commerce-demo-theme', value); } catch {}
});
for (const control of [filters, search, count, theme]) control.hidden = false;
showProducts();
