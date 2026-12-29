'use strict';

const $ = selector => document.querySelector(selector);
const contacts = {phone:'8 (981) 947-07-07', address:'Ростов-на-Дону, ул. Немировича-Данченко, 70А', hours:'Ежедневно с 10:30 до 22:30'};
const categories = ['Роллы', 'Пицца', 'Сеты'];
const products = [];
const sizes = [25,30,35];
for (const item of catalog) {
  item.start = products.length;
  item.size = 0;
  item.prices.forEach((price,i) => {
    const name = item.prices.length > 1 ? item.name + ', ' + sizes[i] + ' см' : item.group === 'Сет' ? 'Сет «' + item.name + '»' : item.name;
    products.push({name, price});
  });
}
let limit = 9;
const quantities = products.map(() => 0);
const format = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
const cart = $('#cart');
let active = 'Все';

if (contacts.phone) {
  document.querySelectorAll('.phone').forEach(el => {
    el.hidden = false;
    el.textContent = contacts.phone;
    el.href = 'tel:' + contacts.phone.replace(/[^+0-9]/g, '').replace(/^8/,'+7');
  });
}
$('#address').textContent = contacts.address;
$('#hours').textContent = contacts.hours;

const filters = $('#filters');
for (const name of ['Все', ...categories]) {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => { active = name; limit = 9; render(); };
  filters.append(button);
}

function controls(id) {
  const name = products[id].name;
  if (!quantities[id]) return `<button data-id="${id}" data-step="1" aria-label="Добавить в заказ — ${name}">Добавить +</button>`;
  return `<div class="counter">
    <button data-id="${id}" data-step="-1" aria-label="Уменьшить — ${name}">−</button>
    <b>${quantities[id]}</b>
    <button data-id="${id}" data-step="1" aria-label="Увеличить — ${name}">+</button>
  </div>`;
}

function render() {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === active));
  }
  const normalize = s => s.toLowerCase().replaceAll('ё','е');
  const query = normalize($('#search').value.trim());
  const matches = catalog.filter(p => (active === 'Все' || active === p.category) &&
    normalize([p.name,p.group,p.description].join(' ')).includes(query));
  if (active === 'Все') {
    // Чередуем категории в общем каталоге.
    const lists = categories.map(category => matches.filter(p => p.category === category));
    matches.length = 0;
    for (let i=0; i<Math.max(...lists.map(list=>list.length)); i++) {
      for (const list of lists) if (list[i]) matches.push(list[i]);
    }
  }
  $('#more').hidden = limit >= matches.length;
  $('#cards').innerHTML = matches.slice(0,limit).map(card).join('') || '<p>Ничего не найдено. Измените запрос или выберите «Все».</p>';
  const lines = [], message = [];
  let total = 0, count = 0;
  products.forEach(({name, price}, id) => {
    const n = quantities[id];
    if (!n) return;
    count += n;
    total += n * price;
    lines.push(`<div class="line"><div>${name}<br>${format(price*n)}</div>${controls(id)}</div>`);
    message.push(name + ' × ' + n + ' — ' + format(price*n));
  });
  $('#items').innerHTML = lines.join('');
  $('#count').hidden = !count;
  $('#count').textContent = count;
  $('#choose').hidden = !!count;
  $('#checkout').hidden = !count;
  $('#total').textContent = !count ? 'Выберите блюда в меню' :
    'Итого без доставки — ' + format(total);
  $('#summary').value = ['Здравствуйте! Хочу заказать:', ...message,
    'Сумма без доставки — ' + format(total) + '. Подскажите условия доставки.'].join('\n');
  $('#copy').textContent = 'Скопировать';
}

for (const root of [$('#cards'), $('#items')]) {
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-id]');
    if (!button) return;
    const {id, step} = button.dataset;
    quantities[id] = Math.max(0, quantities[id] + Number(step));
    render();
    const next = root.querySelector(`[data-id="${id}"][data-step="${step}"]`) ||
      root.querySelector(`[data-id="${id}"]`) || root.querySelector('button') || $('#choose');
    next.focus({preventScroll:true});
  });
}
function toggleNav(show) {
  $('#burger').setAttribute('aria-expanded', String(show));
  $('#nav').classList.toggle('visible', show);
}
$('#burger').onclick = () => toggleNav(!$('#nav').classList.contains('visible'));
document.addEventListener('click', event => {
  if (!event.target.closest('#burger')) toggleNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#nav').classList.contains('visible')) {
    toggleNav(false);
    $('#burger').focus();
  }
});
$('#open').onclick = () => cart.showModal();
$('#close').onclick = () => cart.close();
$('#choose').onclick = () => {cart.close(); $('#menu').scrollIntoView();};
$('#copy').onclick = async () => {
  const field = $('#summary');
  try {
    await navigator.clipboard.writeText(field.value);
    $('#copy').textContent = 'Скопировано ✓';
  } catch {
    field.focus();
    field.select();
    $('#copy').textContent = 'Скопируйте выделенный текст';
  }
};

function card(item) {
  const {name,group,category,weight,description,prices,size,start,frame} = item;
  const [,,w,h] = frame;
  const sheet = category === 'Роллы' && group !== 'Маки' ? 'rolls' : 'other';
  const picture = `<div class="food ${sheet}" aria-hidden="true">
    <svg viewBox="${frame.join(' ')}" width="${w*2}" height="${h*2}">
      <image href="images/${sheet}.png" width="${sheet==='rolls'?1086:1080}" height="768"/>
    </svg></div>`;
  const options = prices.length === 1 ? '' : `<div class="sizes" role="group" aria-label="Диаметр пиццы ${name}">${sizes.map((cm,i)=>
    `<button data-start="${start}" data-size="${i}" aria-pressed="${i===size}">${cm} см</button>`).join('')}</div>`;
  return `<article class="card">
    <div class="cover">${picture}</div>
    <div class="desc"><small>${group}${weight ? ' · '+weight+' г' : ''}</small>
    <h3>${name}</h3><p>${description}</p>${options}
    <div class="line"><strong>${format(prices[size])}</strong>${controls(start+size)}</div></div>
  </article>`;
}
$('#cards').addEventListener('click', event => {
  const sizeButton = event.target.closest('[data-size]');
  if (!sizeButton) return;
  const {start,size} = sizeButton.dataset;
  catalog.find(p => p.start === Number(start)).size = Number(size);
  render();
  $(`[data-start="${start}"][data-size="${size}"]`).focus({preventScroll:true});
});
$('#search').oninput = () => {limit=9;render();};
$('#more').onclick = () => {limit+=9;render();};
const zoom = $('#zoom');
document.querySelectorAll('.sheets img').forEach(img => {
  img.parentElement.onclick = () => {
    $('#zoom img').src = img.src;
    zoom.showModal();
    $('#zoom div').scrollTo(0,0);
  };
});
$('#zoom button').onclick = () => zoom.close();
render();
