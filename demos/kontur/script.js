'use strict';
const $ = selector => document.querySelector(selector);
const categories = ['Все','Кухни','Гардеробные','Ремонт','Окна'];
const projects = [
  [1,'Садовые кварталы','18 м²','0.webp','За 7 недель собрали кухню с островом для завтраков. За фасадами из шпона ореха скрыли холодильник и выдвижную кладовую. Столешницу и фартук выполнили из травертина.','Травертин с защитной пропиткой','Фасады в шпоне ореха'],
  [2,'Дом на Плющихе','9 м²','1.webp','Разделили хранение на две зоны и оставили место для примерки. Встроили подсветку в боковины секций, чтобы свет попадал и на нижние полки. Изготовление заняло 6 недель.','Бронзовое стекло','Встроенная подсветка'],
  [3,'Резиденция на Реке','124 м²','1600607687939-ce8a6c25118c.jpg','За четыре месяца полностью обновили отделку квартиры. Объединили кухню с гостиной общим покрытием пола, а в стеновых панелях спрятали проводку и крепления телевизора.','Ореховые панели','Бесшовный переход пола'],
  [4,'Вид на парк','14 м²','1600210492486-724fe5c67fb0.jpg','Заменили остекление гостиной за два дня. Сохранили исходный рисунок переплётов и выбрали тёплый профиль с двухкамерным стеклопакетом.','Тёплый оконный профиль','Энергосберегающее стекло'],
  [1,'Белый переулок','15 м²','1556912172-45b7abe8b7e1.jpg','Сделали остров с местами для троих и широкими ящиками со стороны рабочей зоны. Белую эмаль на фасадах дополнили деревом. От замера до монтажа прошло 6 недель.'],
  [3,'Лофт на Пресне','96 м²','1600607687920-4e2a09cf159d.jpg','За 14 недель выполнили отделку двух уровней. Сохранили открытым лестничный пролёт, уложили крупноформатный керамогранит и встроили свет в потолок.']
];
const modal = $('dialog[aria-labelledby="modalTitle"]');
const calculator=$('#price');
const panel = $('#panel');
const photo = i => 'assets/' + projects[i][3];
const detail=(id,n)=>`assets/case-${id}-${n}.jpg`;
const facade=i=>`assets/finish-${i}.jpg`;
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function reveal(element,delay=0,x=0){
  if(reducedMotion.matches || !element.animate)return;
  element.animate([
    {opacity:0,transform:`translate(${x}px,${x?0:18}px)`},
    {opacity:1,transform:'translate(0,0)'}
  ],{duration:x?350:600,delay,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'});
}
const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    observer.unobserve(entry.target);
    reveal(entry.target,Number(entry.target.dataset.delay)||0);
  }
}):null;
function watch(selector){
  if(observer && !reducedMotion.matches)
    document.querySelectorAll(selector).forEach(el=>observer.observe(el));
}
watch('#materials .samples,.compare,.craft');
function toggleDetails(open){
  $('#points').hidden=!open;
  $('#caption').setAttribute('aria-expanded',open);
}
function openPrice(){
  if($('#question [role=status]')){
    step=1;
    draw();
  }
  calculator.showModal();
  calculator.scrollTop=0;
}
function setMenu(open){
  $('#menu').classList.toggle('open',open);
  $('#burger').setAttribute('aria-expanded',open);
}
document.addEventListener('click',e=>{
  setMenu(!!e.target.closest('#burger') && !$('#menu').classList.contains('open'));
  toggleDetails(!!e.target.closest('#caption') && $('#points').hidden);
  if(e.target.closest('[data-price]')){
    if(e.target.closest('nav'))$('#burger').focus();
    openPrice();
  }
  if(e.target.closest('[data-book]')) booking();
  if(e.target===modal || e.target.closest('.close'))e.target.closest('dialog').close();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    setMenu(false);
    toggleDetails(false);
  }
});
let slide=0;
function showSlide(index){
  slide=(index+4)%4;
  const project=projects[slide];
  const scene=$('#scene');
  if(scene.getAttribute('src')!==photo(slide)){
    const previous=$('.previous') || scene.cloneNode();
    previous.removeAttribute('id');
    previous.className='previous';
    previous.alt='';
    if(!previous.isConnected)scene.after(previous);
    previous.getAnimations().forEach(animation=>animation.cancel());
    scene.onload=()=>{
      scene.onload=null;
      if(reducedMotion.matches || !previous.animate)return previous.remove();
      const fade=previous.animate([{opacity:1},{opacity:0}],{duration:540,easing:'ease-in-out'});
      fade.onfinish=()=>previous.remove();
    };
    scene.src=photo(slide);
  }
  scene.alt=categories[project[0]]+' · '+project[1];
  $('#current').textContent='0'+(slide+1);
  toggleDetails(false);
  $('#caption').textContent=project[1];
  $('#points').innerHTML=`${categories[project[0]]} · ${project[2]}<br>${project[5]}<br>${project[6]}`;
}
document.querySelectorAll('.circle').forEach((btn,i)=>btn.onclick=()=>showSlide(slide+(i?1:-1)));
showSlide(0);
function swipe(element,move){
let startTouch;
element.addEventListener('touchstart',event=>{
  startTouch=event.touches.length===1 && !event.target.closest('a,button,nav') ? event.touches[0] : null;
},{passive:true});
element.addEventListener('touchend',event=>{
  if(!startTouch)return;
  const dx=event.changedTouches[0].clientX-startTouch.clientX;
  const dy=event.changedTouches[0].clientY-startTouch.clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*2)move(dx<0?1:-1);
  startTouch=null;
},{passive:true});
}
swipe($('.gallery'),delta=>showSlide(slide+delta));

function filter(category){
  $('#grid').classList.toggle('compact',category===0);
  $('#more').hidden=category!==0;
  document.querySelectorAll('.card').forEach(card=>observer?.unobserve(card));
  document.querySelectorAll('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===category));
  $('#grid').innerHTML=projects.map(([type,name,size],i)=> category && type!==category ? '' :
    `<button class="card" data-id="${i}"><span class="thumb"><img loading="lazy" src="${detail(i,0)}" alt=""></span>
    <span class="title">${name}<svg aria-hidden="true"><use href="#arrow"/></svg></span><small>${categories[type]} · ${size}</small></button>`).join('');
  document.querySelectorAll('.card').forEach((card,i)=>card.dataset.delay=(i%2)*65);
  watch('.card');
}
categories.forEach((name,i)=>{
  const button=document.createElement('button');
  button.textContent=name;
  button.onclick=()=>filter(i);
  $('#filters').append(button);
});
filter(0);
$('#more').onclick=()=>{
  $('#grid').classList.remove('compact');
  $('#more').hidden=true;
  $('.card:nth-child(4)').focus({preventScroll:true});
};
const caseView=$('#caseView');
const captions=[
  ['Остров для завтраков','Смеситель и каменный фартук','Кромка травертина','Техника в колонне','Кухня со стороны столовой'],
  ['Зона примерки у окна','Бронзовое стекло','Ящики в шпоне ореха','Подсветка открытых полок','Хранение вдоль двух стен'],
  ['Гостиная с выходом на террасу','Подвесная консоль','Кухня с островом','Отделка камина','Общий вид гостиной'],
  ['Окна с видом на парк','Соединение профилей','Остекление вдоль дивана','Свет в зоне отдыха','Гостиная после монтажа'],
  ['Остров на три места','Кожаные ручки','Камень и дерево','Фартук за плитой','Рабочая зона'],
  ['Столовая у лестницы','Дубовые ступени','Стеклянная перегородка','Хранение в острове','Переход между комнатами']
];
let activeCase=0,frame=0;
function showFrame(index){
  const shots=$('#film').children;
  frame=(index+shots.length)%shots.length;
  const label=captions[activeCase][frame];
  $('#frame').src=shots[frame].firstElementChild.src;
  $('#frame').alt=label;
  $('#frameInfo').textContent=`0${frame+1} / 05　${label}`;
  [...shots].forEach((btn,i)=>btn.setAttribute('aria-pressed',i===frame));
  if(!reducedMotion.matches)$('#frame').animate([{opacity:.55},{opacity:1}],{duration:280});
}
swipe($('.showcase'),delta=>showFrame(frame+delta));
document.querySelectorAll('.frame-controls button').forEach((btn,i)=>btn.onclick=()=>showFrame(frame+(i?1:-1)));
caseView.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    showFrame(frame+(e.key==='ArrowRight'?1:-1));
    if($('#film').contains(e.target))$('#film').children[frame].focus();
  }
};
$('#grid').onclick=e=>{
  const card=e.target.closest('.card');
  if(!card)return;
  const i=Number(card.dataset.id);
  activeCase=i;
  const [type,name,size,,description]=projects[i];
  $('#caseTitle').textContent=name;
  $('#caseMeta').textContent=categories[type]+' · '+size;
  $('#caseText').textContent=description;
  $('#film').replaceChildren(...captions[i].map((label,n)=>{
    const btn=document.createElement('button');
    const img=new Image();
    img.src=n===4?photo(i):detail(i,n);
    img.alt=label;
    btn.append(img);
    btn.onclick=()=>showFrame(n);
    return btn;
  }));
  showFrame(0);
  caseView.showModal();
  caseView.scrollTop=0;
};
function booking(){
  panel.innerHTML='<div><h2 id="modalTitle">Бесплатный замер</h2><p>Оставьте контакты, чтобы согласовать время выезда мастера в Москве или области.</p></div>';
  addForm(panel.firstElementChild);
  if(!modal.open)modal.showModal();
  else reveal(panel,0,20);
  modal.scrollTop=0;
  panel.querySelector('input').focus({preventScroll:true});
}
function addForm(container){
  const form=$('#lead').content.firstElementChild.cloneNode(true);
  const tel=form.elements.phone;
  tel.oninput=()=>{
    const valid=/^[+\d ()-]+$/.test(tel.value) && /^(?:7|8)?\d{10}$/.test(tel.value.replace(/\D/g,''));
    tel.setCustomValidity(valid?'':'Введите номер из 10 цифр или начните с +7 или 8');
  };
  form.onsubmit=async e=>{
    e.preventDefault();
    const submit=form.querySelector('button');
    submit.disabled=true;
    submit.textContent='Проверяем…';
    await new Promise(resolve=>setTimeout(resolve,450));
    form.innerHTML='<div role="status" tabindex="-1"><h3>Заявка заполнена</h3>Это демонстрация. Данные не отправлены, звонка не будет.</div>';
    form.firstElementChild.focus();
  };
  container.append(form);
}
const services=[
  ['Кухня','Длина гарнитура',4,90000,['ЛДСП','МДФ в эмали','Шпон и камень']],
  ['Шкаф или гардеробная','Общая длина секций',3,55000,['ЛДСП','Крашеный МДФ','Шпон и стекло']],
  ['Ремонт квартиры','Площадь квартиры',65,32000,['Ламинат и обои','Паркет и краска','Инженерная доска и камень']],
  ['Окна','Общая площадь окон',6,21000,['ПВХ','Усиленный ПВХ','Тёплый алюминий']]
];
let step=1,type=0,amount=4,tier=2;
const finishes=[
  ['Светлый дуб','ЛДСП','Светлый древесный рисунок с медовым оттенком. Хорошо сочетается с белыми стенами и тёплым серым камнем.','#dbb385'],
  ['Натуральный лён','ЛДСП','Мелкий рисунок плетения смягчает большие плоскости. Подойдёт для шкафа во всю стену.','#b7ab9a'],
  ['Слоновая кость','МДФ в эмали','Мягкий молочный оттенок и гладкая матовая поверхность. Сочетается со светлой столешницей и латунью.','#ede3d2'],
  ['Шалфей','МДФ в эмали','Приглушённая зелень с серым подтоном. Добавьте столешницу из дуба, чтобы подчеркнуть теплоту оттенка.','#949678'],
  ['Американский орех','Натуральный шпон','Выразительный рисунок с тёплыми карамельными прожилками. На широких фасадах особенно хорошо видна текстура дерева.','#825034'],
  ['Дымчатый дуб','Натуральный шпон','Глубокий кофейный тон с заметными волокнами. Боковая подсветка подчеркнёт рельеф дерева.','#473731']
];
const extras=[
  [['Подсветка рабочей зоны',18000],['Выдвижная кладовая',42000]],
  [['Подсветка с датчиком',15000],['Секция с четырьмя ящиками',26000]],
  [['План расстановки мебели',25000],['Шумоизоляция одной стены',48000]],
  [['Москитная сетка',3500],['Детский замок',1800]]
];
const segments=['Базовые','Комфорт','Премиум'];
let finish=4,selectedExtras=new Set();
function texture(i){
  return `--x:${i%3*50}%;--y:${Math.floor(i/3)*100}%;--tone:${finishes[i][3]}`;
}
function selectSample(i){
  finish=i;
  if(type<2)tier=Math.floor(i/2);
  const [name,material,description]=finishes[i];
  $('#facade').src=facade(i);
  $('#facade').alt='Фасады · '+name;
  if(!reducedMotion.matches)$('#facade').animate([{opacity:.55},{opacity:1}],{duration:280});
  $('#description').innerHTML=`<small>${material} · ${segments[Math.floor(i/2)]}</small><h3>${name}</h3><p>${description}</p>`;
  document.querySelectorAll('#chips button').forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i));
}
finishes.forEach(([name],i)=>{
  const chip=document.createElement('button');
  chip.title=name;
  chip.setAttribute('aria-label',name);
  chip.style.cssText=texture(i);
  chip.onclick=()=>{
    selectSample(i);
    if(step===1)question.onchange();
    else if(type<2 && step>=3){
      step=3;
      draw();
    }
  };
  $('#chips').append(chip);
});
selectSample(finish);
function changeService(value){
  if(type===value)return;
  type=value;
  amount=services[type][2];
  selectedExtras.clear();
  tier=type<2?Math.floor(finish/2):1;
}
$('#applyFinish').onclick=()=>{
  if(step===1)remember();
  if(type>1)changeService(0);
  tier=Math.floor(finish/2);
  step=1;
  draw();
  openPrice();
};
const rub=value=>value.toLocaleString('ru-RU')+' ₽';
function estimate(){
  const base=amount*services[type][3]*[1,1.45,2.2][tier];
  const extra=[...selectedExtras].reduce((sum,i)=>sum+extras[type][i][1],0);
  const price=k=>Math.round(base*k/100)*100+extra;
  return price(.9).toLocaleString('ru-RU')+' – '+rub(price(1.1));
}
function calcImage(src,label){
  $('#calcImage').src=src;
  $('#calcCaption').textContent=label;
}
function updatePreview(){
  const item=type<2?finishes[finish][0]:services[type][4][tier];
  const preview=$('#preview');
  const src=type<2?facade(finish):detail(type,0);
  calcImage(src,item);
  preview.innerHTML=`<img alt="" src="${src}"><span>${item}</span>`;
  $('#estimate').textContent=estimate();
}
function configure(materials){
  question.innerHTML='<h3>Выберите материалы</h3><div id="preview"></div>'+
    options(materials.map((m,i)=>segments[i]+' · '+m),tier)+
    '<div id="shades"></div><h4>Дополнительно</h4>'+
    extras[type].map(([label,cost],i)=>`<label class="choice"><input type="checkbox" value="${i}" ${selectedExtras.has(i)?'checked':''}>${label}<small>+ ${rub(cost)}</small></label>`).join('')+
    '<output id="estimate"></output>';
  function shades(){
    if(type<2)$('#shades').innerHTML=[tier*2,tier*2+1].map(i=>`<button style="${texture(i)}" aria-pressed="${finish===i}" data-finish="${i}">${finishes[i][0]}</button>`).join('');
  }
  shades();
  updatePreview();
  $('#shades').onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    selectSample(+btn.dataset.finish);
    shades();
    $('#shades [aria-pressed=true]').focus({preventScroll:true});
    updatePreview();
  };
  question.onchange=e=>{
    if(step!==3)return;
    const i=+e.target.value;
    if(e.target.type==='radio'){
      tier=i;
      if(type<2)selectSample(i*2);
      shades();
      updatePreview();
    }else{
      if(e.target.checked)selectedExtras.add(i);
      else selectedExtras.delete(i);
      $('#estimate').textContent=estimate();
    }
  };
}
const question=$('#question'),next=$('#next'),back=$('#back');
function options(items,selected){
  return items.map((item,i)=>`<label class="choice"><input type="radio" name="option" value="${i}" ${selected===i?'checked':''}>${item}</label>`).join('');
}
function draw(direction=0){
  calculator.dataset.step=step;
  question.onchange=null;
  const [name,label,,,materials]=services[type];
  const unit=type<2?'пог. м':'м²';
  calcImage(detail(type,0),name);
  $('#progress').textContent='Шаг '+step+' из 4';
  $('#progress').style.setProperty('--done',step*25+'%');
  back.hidden=step===1;
  next.hidden=step===4;
  next.textContent=step===3?'Рассчитать':'Далее';
  if(step===1){
    question.innerHTML='<h3>Что планируете заказать?</h3>'+options(services.map(s=>s[0]),type)+'<small id="picked"></small>';
    question.onchange=()=>{
      const current=+$('#question :checked').value;
      calcImage(detail(current,0),services[current][0]);
      const furniture=current<2;
      $('#picked').textContent=furniture?'Фасад — '+finishes[finish][0]+'. Оттенок можно изменить на шаге 3.':'';
    };
    question.onchange();
  }
  if(step===2)question.innerHTML=`<h3>${name}</h3><label>${label}, ${unit}<input required type="number" value="${amount}" min="0.1" max="${type<2?100:1000}" inputmode="decimal" step="0.1"></label>`;
  if(step===3)configure(materials);
  if(step===4){
    if(type<2)calcImage(facade(finish),finishes[finish][0]);
    const selection=[name,amount+' '+unit,materials[tier]];
    if(type<2)selection.push(finishes[finish][0]);
    selectedExtras.forEach(i=>selection.push(extras[type][i][0]));
    question.innerHTML=`<h3>${estimate()}</h3>${selection.join(' · ')}<small>Ориентир с материалами и работой. Уточним смету после замера.</small>`;
    addForm(question);
  }
  if(direction){
    reveal(question,0,24*direction);
    const title=question.querySelector('h3');
    title.tabIndex=-1;
    title.focus({preventScroll:true});
    calculator.scrollTop=0;
  }
}
function remember(){
  if(step===1){
    const choice=+$('#question :checked').value;
    changeService(choice);
  }else if(step===2){
    const input=$('#question input');
    if(!input.checkValidity())return false;
    amount=input.valueAsNumber;
  }else if(step===3)tier=+$('#question :checked').value;
  return true;
}
next.onclick=()=>{
  if(!remember())return $('#question input').reportValidity();
  step++;
  draw(1);
};
back.onclick=()=>{remember();step--;draw(-1)};
draw();
$('.compare input').oninput=e=>$('.compare').style.setProperty('--pos',e.target.value+'%');
function fallback(img){
  if(img.dataset.failed)return;
  img.dataset.failed='true';
  img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="100%" height="100%" fill="#514437"/><path d="M0 680L800 250l400 200M800 250v550M980 340V130H640v200" fill="none" stroke="#ad9374" stroke-width="2"/></svg>');
}
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement)fallback(e.target)},true);
document.querySelectorAll('img[src]').forEach(img=>{if(img.complete&&!img.naturalWidth)fallback(img)});
