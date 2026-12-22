// Only campaign labels and fixed action names leave the worksheet.
(() => {
  const byId = id => document.getElementById(id);
  const form = byId('plan-form');
  const paper = byId('plan-result');
  const download = byId('plan-download');
  const blank = byId('plan-blank');
  const status = byId('plan-status');
  const fields = [...form.querySelectorAll('input')];
  const library = new URL('pdf-lib-1.17.1.min.js', document.currentScript.src);
  const example = { spend:700000, income:400000, cash:3600000, cost:600000 };
  const dollars = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', minimumFractionDigits:0});
  const money = cents => dollars.format(cents / 100);
  const months = n => n.toLocaleString('en-US') + (n === 1 ? ' month' : ' months');
  let current;
  function track(event, context) {
    (window.dataLayer = window.dataLayer || []).push({event:'plan_321_' + event, context, ...window.yfyCampaign});
  }
  function cents(field) {
    const text = field.value.trim();
    if (!text && !field.required) return 0;
    if (!/^\$?\s*(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(text)) return null;
    const value = Math.round(Number(text.replace(/[$,\s]/g,'')) * 100);
    return value <= 9999999999 ? value : null;
  }

  function show(data) {
    const {spend, income, cash, cost} = data;
    const gap = Math.max(0, spend - income);
    const annual = 12 * gap;
    const left = cash - cost;
    const before = gap ? Math.floor(cash / gap) : 0;
    const after = gap ? Math.floor(Math.max(0, left) / gap) : 0;
    const needed = annual - left;
    const sample = data === example;
    const label = sample ? 'deposit' : 'expense';
    byId('plan-kind').textContent = sample ? 'Beach trip example' : 'My 321 Retirement Plan';
    byId('plan-headline').textContent = left < 0 ? money(-left) + ' short' :
      !gap ? 'Income covers the bills' :
      left && !after ? 'Less than a month' : months(after) + ' of bills';
    const balance = left < 0 ? money(cash) + ' won’t cover the ' + money(cost) + ' ' + label + '.' :
      cost ? 'After the ' + money(cost) + ' ' + label + ', you’d have ' + money(left) + ' left.' :
      'You have ' + money(cash) + ' set aside for bills.';
    byId('plan-summary').textContent = balance + (gap ?
      ' Your regular bills need ' + money(gap) + ' a month from savings, or ' + money(annual) + ' a year.' :
      ' You need no regular withdrawals at this spending level.');
    byId('plan-chart').hidden = !gap;
    // One segment represents one full month in the next twelve.
    paper.querySelectorAll('.plan-bar i').forEach((item,i) => item.classList.toggle('filled', i < after));
    byId('plan-before').textContent = cost ? 'Before · ' + months(before) : 'Next 12 months';
    byId('plan-after').textContent = cost ? 'After · ' + months(after) : months(Math.min(12,after)) + ' covered';
    byId('plan-buckets').textContent = (gap ? 'Which account pays the ' + money(gap) + ' now?' :
      'Which account receives your income now?') + ' What refills it next? What can stay invested for later?';
    byId('plan-test').textContent = left < 0 ?
      'If stocks fell, how would you cover the ' + money(-left) + ' shortfall' + (gap ? ' plus ' + money(annual) + ' for a year of bills?' : '?') :
      !gap ? 'If one income check stopped, how much would you need from savings each month?' :
      needed > 0 ? 'If stocks fell and you didn’t want to sell, where would the other ' + money(needed) + ' for the next year of bills come from?' :
      'Your cash covers the next year at this pace. If stocks fell, what would you use to refill it for the following year?';
    byId('plan-limits').textContent = (sample ? 'This example' : 'This worksheet') +
      ' holds income and spending steady. It counts full months and leaves out changes in taxes, prices and investment returns.';
    download.textContent = sample ? 'Download example (PDF)' : 'Download my plan (PDF)';
    byId('plan-edit').hidden = sample && fields.every(input => !input.value);
    status.textContent = '';
    current = {mode:sample ? 'example' : 'personal', values:{
      spend:money(spend), income:money(income), gap:money(gap), annual:money(annual),
      cash:money(cash), cost:money(cost), left:money(left), months:gap ? months(after) : 'No monthly gap'
    }};
  }

  function goToPlan() {
    paper.focus({preventScroll:true});
    paper.scrollIntoView({block:'start'});
  }
  function inputState() {
    const empty = fields.every(input => !input.value);
    byId('plan-reset').hidden = empty;
    byId('plan-example').hidden = !empty;
  }
  byId('plan-example').addEventListener('click', () => {
    for (const field of fields) field.value = (example[field.id] / 100).toLocaleString('en-US');
    inputState();
    show(example);
    form.dataset.loadedExample = 'yes';
    track('example','worksheet');
    goToPlan();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = {};
    for (const input of fields) {
      const value = cents(input);
      if (value === null) {
        input.setCustomValidity('Use a dollar amount from 0 to 99,999,999.99, with up to two decimal places.');
        input.reportValidity();
        return;
      }
      data[input.id] = value;
    }
    if (form.dataset.loadedExample && fields.every(field => data[field.id] === example[field.id])) {
      show(example);
    } else {
      show(data);
      track('created','personal');
    }
    goToPlan();
  });
  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    delete form.dataset.loadedExample;
    inputState();
    // Keep the download synchronized with edits. Don't mix example and personal amounts.
    const data = Object.fromEntries(fields.map(field => [field.id,cents(field)]));
    if (Object.values(data).every(value => value !== null)) show(data);
    else if (current.mode !== 'example') show(example);
  });
  byId('plan-reset').addEventListener('click', () => {
    form.reset();
    delete form.dataset.loadedExample;
    inputState();
    fields.forEach(input => input.setCustomValidity(''));
    show(example);
    fields[0].focus();
  });

  // Load the local copy of pdf-lib only on demand. Fetch a blank template, never upload inputs.
  let loader;
  function loadLibrary() {
    if (!loader) loader = new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = library.href;
      script.onload = resolve;
      script.onerror = () => { loader = null; reject(new Error('PDF library unavailable')); };
      document.head.appendChild(script);
    });
    return loader;
  }
  download.addEventListener('click', async () => {
    const copy = current;
    download.disabled = true;
    status.textContent = 'Preparing your PDF…';
    try {
      const [,response] = await Promise.all([loadLibrary(), fetch(blank.href)]);
      if (!response.ok) throw new Error('Template unavailable');
      const pdf = await PDFLib.PDFDocument.load(await response.arrayBuffer());
      const sheet = pdf.getForm();
      for (const [key,value] of Object.entries(copy.values)) {
        const field = sheet.getTextField(key);
        field.setFontSize(value.length > 14 ? 9 : 12);
        field.setText(value);
        field.enableReadOnly();
      }
      if (copy.mode === 'example') {
        pdf.getPage(0).drawText('BEACH TRIP EXAMPLE', {x:252, y:731, size:10, color:PDFLib.rgb(.54,.34,.07)});
      }
      const bytes = await pdf.save();
      if (current !== copy) return;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      link.download = (copy.mode === 'example' ? 'Example' : 'My') + '-321-Retirement-Plan.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      track('download',copy.mode);
      status.replaceChildren('You can fill in the rest of your PDF by hand or on screen. ');
      const next = document.createElement('a');
      next.href = '#plan-review';
      next.textContent = 'Talk it over with an advisor ↓';
      status.append(next);
    } catch (_) {
      if (current === copy) status.textContent = 'We couldn’t prepare the PDF. Use Print to save this page, or download the blank copy.';
    } finally {
      download.disabled = false;
    }
  });
  byId('plan-print').addEventListener('click', () => {track('print',current.mode); window.print();});
  blank.addEventListener('click', () => track('blank','worksheet'));
  show(example);
  inputState();
  form.hidden = false;
  const online = byId('plan-online');
  const worksheet = byId('worksheet');
  function showWorksheet() {
    if (!['#worksheet','#spend','#plan-result'].includes(location.hash)) return;
    worksheet.hidden = false;
    if (location.hash === '#worksheet') byId('worksheet-heading').focus({preventScroll:true});
    byId(location.hash.slice(1)).scrollIntoView({block:'start'});
  }
  online.hidden = false;
  online.addEventListener('click', () => {
    worksheet.hidden = false;
    if (location.hash === '#worksheet') showWorksheet();
    track('online','worksheet');
  });
  window.addEventListener('hashchange',showWorksheet);
  showWorksheet();
  byId('plan-actions').hidden = false;
  track('view','worksheet');
})();
