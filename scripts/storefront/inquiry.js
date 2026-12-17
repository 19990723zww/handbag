const query = new URLSearchParams(location.search);
const code = query.get('style');
const color = query.get('shade');
const info = [];
const product = document.getElementById('cf-product');
for (const bag of ['服装袋','鞋盒袋','通用款无纺布袋']) {
  product.add(new Option(bag, bag), product.options.length-1);
}
if (Object.hasOwn(models, code)) {
  const [name, type] = models[code];
  product.value = type;
  info.push('参考款号 ' + code + ' · ' + name);
}
if (Object.hasOwn(shades, color)) {
  info.push('参考色 ' + color + ' · ' + shades[color]);
  if (!Object.hasOwn(models,code) && !query.has('product')) product.selectedIndex=product.options.length-1;
}
if (info.length) {
  const note = document.getElementById('cf-note');
  note.value = [info.join('，'), note.value].filter(Boolean).join('\n');
  const recap = document.createElement('p');
  recap.className = 'nf-recap';
  recap.textContent = info.join('　');
  document.getElementById('quote').prepend(recap);
}
