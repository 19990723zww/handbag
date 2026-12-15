// 用百分之一厘米计算裁片，避免单价恰好在半分时出现舍入误差。
function bagUnitFen(length, width, height) {
  const sheetWidth = Math.round((length + width + 2) * 100);
  const sheetHeight = Math.round((2 * height + width + 6) * 100);
  const fenPerSquareMeter = 106;
  return Math.round(sheetWidth * sheetHeight * fenPerSquareMeter / 100000000) + 30;
}

(function () {
  const el = id => document.getElementById('bq-' + id);
  const dimensions = ['length', 'width', 'height'];
  const fields = [...dimensions, 'quantity'];
  const presets = document.querySelectorAll('#bag-quote [data-qty]');
  const money = fen => '¥' + (fen / 100).toLocaleString('zh-CN', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });
  const onContactPage = !!document.getElementById('quote');
  const copy = el('copy');
  const apply = el('apply');
  let message = '';
  let feedback;

  const wechat = document.querySelector('.fixed.wechat-pulse');
  if (wechat && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      wechat.classList.toggle('bq-overlap', entry.isIntersecting);
    }).observe(document.querySelector('.bq-panel'));
  }
  const mobileQuote = document.querySelector('.fixed a[href="../zh/lien-he.html"]');
  if (mobileQuote) mobileQuote.href = '#bag-quote';

  function update() {
    clearTimeout(feedback);
    copy.textContent = '复制报价';
    const [length, width, height, quantity] = fields.map(key => Number(el(key).value));
    const invalid = fields.filter(key => {
      const text = el(key).value.trim();
      const pattern = key === 'quantity' ? /^\d{1,8}$/ : /^\d{1,3}(\.\d{1,2})?$/;
      const valid = pattern.test(text) && Number(text) > 0;
      el(key).setAttribute('aria-invalid', String(!valid));
      return !valid;
    });
    dimensions.forEach((key, index) => {
      el('label-' + key).textContent = '长宽高'[index] + ' ' +
        (invalid.includes(key) ? '—' : Number(el(key).value));
    });
    presets.forEach(button => {
      button.setAttribute('aria-pressed', String(!invalid.includes('quantity') && +button.dataset.qty === quantity));
    });
    copy.disabled = invalid.length > 0;
    apply.setAttribute('aria-disabled', String(copy.disabled));
    if (copy.disabled) {
      message = '';
      el('unit').textContent = el('total').textContent = '—';
      apply.removeAttribute('href');
      el('error').textContent = invalid[0] === 'quantity'
        ? '请输入 1 至 99,999,999 的整数数量。'
        : '尺寸应大于 0 且小于 1,000 厘米，最多保留两位小数。';
      return;
    }

    el('error').textContent = quantity < 1000 ? '不足 1,000 个，请联系工厂确认小批量价格。' : '';
    const unit = bagUnitFen(length, width, height);
    const price = money(unit);
    const total = money(unit * quantity);
    el('unit').textContent = price;
    el('total').textContent = total;
    message = [
      '南福包装 · 覆膜无纺布袋预估报价',
      '成品尺寸：长 ' + length + ' × 宽 ' + width + ' × 高 ' + height + ' cm（不含提手）',
      '60 g/m²，含印刷覆膜和制袋费用',
      '数量：' + quantity.toLocaleString('zh-CN') + ' 个',
      '预估单价：' + price + '/个',
      '预估总价：' + total,
      el('error').textContent,
      '实际价格以工厂确认为准。'
    ].filter(Boolean).join('\n');
    const params = new URLSearchParams({length, width, height, quantity});
    apply.href = onContactPage ? '#quote' : 'lien-he.html?' + params + '#quote';
  }

  function fillInquiry() {
    if (copy.disabled) return;
    // 表单用“正面宽 × 高 × 侧宽”，与计算器的输入顺序不同。
    document.querySelector('#quote [data-edit]')?.click();
    document.getElementById('cf-size').value =
      ['length', 'height', 'width'].map(key => Number(el(key).value)).join(' × ') + ' cm';
    const qty = Number(el('quantity').value);
    const quantity = document.getElementById('cf-qty');
    const weight = document.getElementById('cf-weight');
    if (!weight.querySelector('[value="60 gsm"]')) weight.add(new Option('60 gsm', '60 gsm'));
    weight.value = '60 gsm';
    quantity.querySelector('[data-custom]')?.remove();
    quantity.value = String(qty);
    if (!quantity.value) {
      const option = new Option(qty.toLocaleString('zh-CN') + ' 个', String(qty));
      option.dataset.custom = '';
      quantity.add(option);
      quantity.value = String(qty);
    } else if (qty === 10000) {
      quantity.selectedOptions[0].textContent = '10,000 个';
    }
  }

  fields.forEach(key => {
    el(key).addEventListener('input', update);
    el(key).addEventListener('focus', () => el(key).select());
  });
  presets.forEach(button => button.addEventListener('click', () => {
    el('quantity').value = button.dataset.qty;
    update();
  }));
  el('reset').addEventListener('click', () => {
    fields.forEach(key => { el(key).value = el(key).defaultValue; });
    update();
  });
  copy.addEventListener('click', () => {
    const value = message;
    copyText(value).then(() => {
      if (message !== value) return;
      copy.textContent = '已复制报价 ✓';
      feedback = setTimeout(() => { copy.textContent = '复制报价'; }, 2000);
    }).catch(() => window.prompt('请复制以下报价', value));
  });
  const params = new URLSearchParams(location.search);
  const fromHome = onContactPage && fields.every(key => params.has(key));
  if (fromHome) fields.forEach(key => { el(key).value = params.get(key); });
  update();
  if (onContactPage) {
    apply.addEventListener('click', fillInquiry);
    if (fromHome) fillInquiry();
  }
})();
