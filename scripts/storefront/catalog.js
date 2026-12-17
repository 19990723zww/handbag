const $ = id => document.getElementById('nf-' + id);
const tiles = [...document.querySelectorAll('[data-style]')];
const search = $('search');
const dialog = $('detail');
const choice = $('choice');
const params = new URLSearchParams(location.search);
const colors = [...document.querySelectorAll('[data-color]')];
let group = '全部', limit = 16, filtered = tiles, current;

function tabs(id, onSelect) {
  const buttons = [...$(id).querySelectorAll('button')];
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
    onSelect(i,button.textContent);
  }));
}

function render() {
  const term = search.value.toUpperCase().replace(/[-\s]/g,'');
  filtered = tiles.filter(tile => {
    const d = tile.dataset;
    return (group === '全部' || d.group === group) &&
       [d.style,d.name,d.group,d.audience].some(text => text.toUpperCase().replace(/[-\s]/g,'').includes(term));
  });
  const shown = new Set(filtered.slice(0,limit));
  for (const tile of tiles) {
    tile.hidden = !shown.has(tile);
    const image = tile.querySelector('img');
    if(!tile.hidden && !image.hasAttribute('src')) image.src = image.dataset.src;
  }
  $('count').textContent = filtered.length ? '共 ' + filtered.length + ' 款　·　点击图片查看款号和配色' : '没有找到相符款式，请更换关键词或分类。';
  $('load').hidden = shown.size >= filtered.length;
}
tabs('filter', (_,name) => {group = name; limit=16; render();});
search.addEventListener('input', () => {limit=16; render();});
$('load').onclick = () => {limit+=16; render();};
render();

function inquiry(style) {
  const query = new URLSearchParams();
  if (style) query.set('style',style);
  if (choice.value) query.set('shade',choice.value);
  return '../zh/lien-he.html?' + query + '#quote';
}
function updateColor() {
  const option = choice.selectedOptions[0];
  document.querySelector('.nf-select i').style.background = option.dataset.hex || 'transparent';
  colors.forEach(b => b.setAttribute('aria-pressed',String(choice.value===b.dataset.color)));
  $('selection').hidden = !choice.value;
  $('selection').querySelector('strong').textContent = option.text;
  $('selection').querySelector('.nf-btn').href = inquiry();
  if (current) {
    $('inquire').href = inquiry(current.dataset.style);
  }
}
function openStyle(tile) {
  current = tile;
  const d = tile.dataset;
  const image = dialog.querySelector('img');
  image.src = '../manual/'+d.style+'.webp';
  image.alt = d.name;
  $('code').textContent = d.style;
  $('name').textContent = d.name;
  $('for').textContent = d.group + '　/　' + d.audience;
  dialog.querySelectorAll('.nf-visual button').forEach(b=>b.hidden=filtered.length<2);
  updateColor();
  if (!dialog.open) dialog.showModal();
}
function step(n) {
  openStyle(filtered[(filtered.indexOf(current)+n+filtered.length)%filtered.length]);
}
tiles.forEach(tile => tile.onclick = () => openStyle(tile));
dialog.querySelectorAll('.nf-visual button').forEach((b,i) => b.onclick=()=>step(i?1:-1));
dialog.querySelector('.nf-close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if (e.target===dialog) dialog.close();});
dialog.addEventListener('keydown',e=>{
  if (e.target===choice) return;
  if(e.key==='ArrowRight') step(1);
  if(e.key==='ArrowLeft') step(-1);
});
choice.onchange = updateColor;
colors.forEach(button=>button.onclick=()=>{choice.value=button.dataset.color;updateColor();});
$('selection').querySelector('button').onclick=()=>{choice.value='';updateColor();};
tabs('family',i=>document.querySelectorAll('.nf-swatches').forEach((box,j)=>box.hidden=i!==j));
const example = $('example');
example.onchange=()=>document.querySelectorAll('#designs img').forEach((image,i)=>{
  image.src='../manual/design-'+example.value+'-'+i+'.webp';
});
const linked = tiles.find(tile=>tile.dataset.style===params.get('style'));
if (linked) openStyle(linked);
