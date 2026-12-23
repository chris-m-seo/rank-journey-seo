// SERP simulator. Runs entirely in the visitor's browser: nothing typed here is sent anywhere.
const root = document.getElementById('serp-tool');
const $ = id => document.getElementById('serp-' + id);
const F = {q:$('q'), bTitle:$('bTitle'), bDesc:$('bDesc'), title:$('title'), desc:$('desc'), site:$('site'), url:$('url')};
const STORE = 'rj-serp-v3';
// Approximate cut-off widths in pixels. Google does not publish them.
const LIM = {
  desktop:{t:600, tf:'20px Arial', d:920, df:'14px Arial'},
  mobile:{t:640, tf:'18px Arial', d:780, df:'14px Arial'}
};
const STOP = new Set('the and for with you your how what why are can our from that this into near best a an to of in on is it or at by'.split(' '));
const ACR = new Set(['SEO','UK','USA','FAQ','PDF','DIY','UX','AI','BBC','NHS','TV','CEO','HR','IT','VAT','B2B','B2C','URL','HTML']);
const EX = {
  strong:{q:'handmade candles', title:'Handmade Soy Candles, Poured in Small Batches', desc:'Shop handmade soy candles, poured in small batches. Clean-burning, long-lasting and free UK delivery over £30.', site:'Example Candle Co', url:'https://www.example-candles.co.uk/handmade-candles/'},
  weak:{q:'handmade candles', title:'Home | Welcome To Our Website | Candles | Cheap Candles | Buy Candles Online UK Best Candles', desc:'Welcome to our website.', site:'Example Candle Co', url:'https://www.example-candles.co.uk/'}
};
EX.pair = {q:EX.strong.q, bTitle:EX.weak.title, bDesc:EX.weak.desc, title:EX.strong.title, desc:EX.strong.desc, site:EX.strong.site, url:EX.strong.url};
const EMPTY = Object.fromEntries(Object.keys(F).map(k => [k, '']));
let device = 'desktop', showOthers = true, mode = 'single';

const ctx = document.createElement('canvas').getContext('2d');
const px = (t, f) => { ctx.font = f; return ctx.measureText(t).width; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// For the copyable code: only escape what would break the tag, so apostrophes stay readable.
const escCode = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// Whole-word matching, so "car" does not match "career".
const WORD = /[\p{L}\p{N}]+(?:['’]\p{L}+)*/gu;
const norm = w => w.toLowerCase().replace(/’/g, "'").replace(/'s$/, '');
const tokens = text => [...text.matchAll(WORD)].map(m => ({word:norm(m[0]), raw:m[0], index:m.index}));
// True when b is the simple plural of a.
const pluralOf = (a, b) => b === a + 's' || (/(s|x|z|ch|sh|o)$/.test(a) && b === a + 'es') || (/[^aeiou]y$/.test(a) && b === a.slice(0, -1) + 'ies');
const sameWord = (a, b) => a === b || pluralOf(a, b) || pluralOf(b, a);
const terms = q => tokens(q).map(t => t.word).filter(t => t.length > 1 && !STOP.has(t));

function bold(text, q){
  const T = terms(q);
  let out = '', last = 0;
  for (const tok of tokens(text)) {
    if (!T.some(t => sameWord(t, tok.word))) continue;
    out += esc(text.slice(last, tok.index)) + '<b>' + esc(tok.raw) + '</b>';
    last = tok.index + tok.raw.length;
  }
  return out + esc(text.slice(last));
}

function fit(text, max, font){
  if (px(text, font) <= max) return {text, cut:false};
  let out = '';
  for (const w of text.split(' ')) {
    const next = out ? out + ' ' + w : w;
    if (px(next + ' ...', font) > max) break;
    out = next;
  }
  if (!out) {
    // A single word too long to fit: cut it by characters.
    out = text;
    while (out && px(out + ' ...', font) > max) out = out.slice(0, -1);
  }
  return {text:out + ' ...', cut:true, shown:out.length};
}

function crumbs(raw){
  try {
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw);
    const host = u.hostname.replace(/^www\./, '');
    const parts = u.pathname.split('/').filter(Boolean).map(p => { p = decodeURIComponent(p); return p.length > 24 ? p.slice(0, 22) + '...' : p; });
    return {host, line:'https://' + host + (parts.length ? ' › ' + parts.join(' › ') : '')};
  } catch (e) { return {host:raw, line:raw}; }
}

const cap = s => s.replace(/(^|[\s(-])(\p{L})/gu, (m, before, letter) => before + letter.toUpperCase());

function card(r, you){
  return '<div class="serp-res' + (you ? ' is-you' : '') + '">' + (you ? '<span class="serp-tag">Your page</span>' : '') +
    '<div class="serp-src"><span class="serp-fav" aria-hidden="true">' + esc((r.site || r.host || '?').trim().charAt(0).toUpperCase() || '?') + '</span><span><span class="serp-sn">' + esc(r.site || r.host) + '</span><span class="serp-cr">' + esc(r.line) + '</span></span></div>' +
    '<p class="serp-rt">' + esc(r.title) + '</p><p class="serp-rd">' + r.desc + '</p></div>';
}

function listing(v, title, desc){
  const L = LIM[device];
  const t = fit(title || 'Your page title will show here', L.t, L.tf);
  const d = fit(desc || 'Your description will show here. Think of it as the advert for your page: what will people get if they click?', L.d, L.df);
  const c = crumbs(v.url || 'yourwebsite.com/page');
  return {t, d, r:{site:v.site, host:c.host, line:c.line, title:t.text, desc:bold(d.text, v.q)}};
}

// Each check is [result, heading, explanation]. A null result means "not scored yet".
function evaluate(title, desc, q, t, d){
  const T = terms(q), hasQ = T.length > 0;
  const titleTokens = tokens(title);
  const found = T.map(x => titleTokens.find(tok => sameWord(x, tok.word)));
  const firstIdx = Math.min(Infinity, ...found.filter(Boolean).map(tok => tok.index));
  const repeated = (text, limit) => {
    const counts = {};
    for (const {word} of tokens(text)) if (word.length > 2 && !STOP.has(word)) counts[word] = (counts[word] || 0) + 1;
    return Object.entries(counts).find(([, n]) => n >= limit);
  };
  const inTitle = repeated(title, 3), inDesc = repeated(desc, 4);
  const stuffed = inTitle || inDesc;
  const shouty = (title + ' ' + desc).split(/\s+/).filter(w => /^[A-Z]{3,}[!?.:,]*$/.test(w) && !ACR.has(w.replace(/[^A-Z0-9]/g, ''))).length;
  const hasText = Boolean(title || desc);
  return [
    [title ? !t.cut : false, 'Your title shows in full', title ? (t.cut ? 'Google will likely cut it after about ' + t.shown + ' characters. Trim it or move the important bit forward.' : 'Nothing gets cut off, so people see the whole thing.') : 'Add a title to check this.'],
    [hasQ ? found.every(Boolean) : null, 'The search words are in your title', hasQ ? 'People scan for the words they just typed. If they\'re in your title, you look like the answer.' : 'Add a search term above to check this.'],
    [hasQ ? firstIdx < Math.max(20, title.length / 2) : null, 'Search words come early', hasQ ? 'Front-loading means they\'re seen first, and survive if Google trims the end.' : 'Add a search term above to check this.'],
    [title.length >= 30, 'Your title uses the space it has', 'Under 30 characters usually means you\'re leaving useful words on the table.'],
    [desc ? !d.cut : false, 'Your description shows in full', desc ? (d.cut ? 'The end gets cut off. Put your main point and reason to click first.' : 'The whole message makes it onto the page.') : 'Add a description to check this.'],
    [desc.length >= 70, 'Your description says enough', 'Very short descriptions often get swapped by Google for random text from your page.'],
    [/\b(learn|find|get|discover|shop|see|try|book|free|how|why|quick|easy|today|step|guide|save|compare|call|order|visit|start|check)\b|\?/i.test(desc), 'It gives a reason to click', 'A question, a benefit or a clear next step turns a glance into a visit.'],
    [hasText ? !stuffed : null, 'No word is repeated too often', !hasText ? 'Add some text to check this.' : stuffed ? '"' + stuffed[0] + '" appears ' + stuffed[1] + ' times in your ' + (inTitle ? 'title' : 'description') + '. That can look spammy.' : 'Reads naturally, not stuffed with keywords.'],
    [hasText ? shouty <= 1 : null, 'Not shouting in capitals', hasText ? 'A word or two in caps is fine; more looks like spam and puts people off.' : 'Add some text to check this.']
  ];
}
const tallyScore = C => { const s = C.filter(c => c[0] !== null); return [s.filter(c => c[0]).length, s.length]; };

// Desktop results are laid out at 600px so lines wrap where they would on a wide screen,
// then scaled down to fit narrower boxes. On very small screens they reflow instead.
function scalePreview(){
  for (const res of $('preview').querySelectorAll('.serp-res')) {
    res.classList.remove('is-fixed');
    res.style.zoom = '';
    if (device !== 'desktop') continue;
    const box = res.parentElement, cs = getComputedStyle(box);
    const room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const scale = Math.min(1, room / 600);
    if (scale >= 0.75) { res.classList.add('is-fixed'); res.style.zoom = scale; }
  }
}

let announce;
function render(){
  const v = {}; for (const k in F) v[k] = F[k].value.replace(/\s+/g, ' ').trim();
  try { sessionStorage.setItem(STORE, JSON.stringify({...v, mode})); } catch (e) {}
  const L = LIM[device], Q = v.q || 'your search';
  const A = listing(v, v.title, v.desc), CA = evaluate(v.title, v.desc, v.q, A.t, A.d);
  const search = '<div class="serp-qbar"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' + esc(Q) + '</div>';
  let CB = null;
  if (mode === 'compare') {
    const B = listing(v, v.bTitle, v.bDesc); CB = evaluate(v.bTitle, v.bDesc, v.q, B.t, B.d);
    const side = (lab, cls, R, C) => { const [p, n] = tallyScore(C); return '<div class="serp-side is-' + cls + '"><div class="serp-sidehead"><span>' + lab + '</span><span class="serp-pill">' + p + ' of ' + n + ' ticks</span></div>' + search + card(R.r, false) + '</div>'; };
    $('preview').className = 'serp-cmp' + (device === 'mobile' ? ' is-mobile' : '');
    $('preview').innerHTML = side('Before', 'before', B, CB) + side('After', 'after', A, CA);
    const ch = CA.map((c, i) => [CB[i][0], c[0], c[1]]).filter(([b, a]) => b !== null && a !== null && b !== a);
    $('changes').innerHTML = ch.length
      ? '<h2>What changed</h2><ul>' + ch.map(([, a, h]) => '<li class="' + (a ? 'is-up' : 'is-down') + '"><b>' + (a ? 'Fixed: ' : 'Now failing: ') + '</b>' + esc(h) + '</li>').join('') + '</ul>'
      : '<p class="serp-note">No ticks have changed yet. Edit the After version and any differences will show here.</p>';
  } else {
    const others = [
      {site:'Plainspoken Web', host:'plainspokenweb.example', line:'https://plainspokenweb.example › guides', title:cap(Q) + ': A Beginner\'s Guide', desc:bold('Everything you need to know about ' + Q + ', explained in plain English with examples you can copy.', v.q)},
      {site:'Northfield Digital', host:'northfield.example', line:'https://northfield.example › blog', title:'10 Things Nobody Tells You About ' + cap(Q), desc:bold('We asked small business owners what they wish they\'d known about ' + Q + ' sooner. Here\'s what they said.', v.q)}
    ];
    $('preview').className = 'serp-single' + (device === 'mobile' ? ' is-mobile' : '');
    $('preview').innerHTML = search + (showOthers ? card(others[0]) + card(A.r, true) + card(others[1]) : card(A.r, true));
    $('changes').innerHTML = '';
  }
  scalePreview();

  const tw = Math.round(px(v.title, L.tf)), dw = Math.round(px(v.desc, L.df));
  // In Before vs after, "After:" is green to match the After boxes these bars measure.
  const after = '<span class="serp-after-label">After:</span> ';
  $('tlab').innerHTML = mode === 'compare' ? after + 'title width' : 'Title width';
  $('dlab').innerHTML = mode === 'compare' ? after + 'description width' : 'Description width';
  $('tm').textContent = tw + ' of ~' + L.t + 'px';
  $('dm').textContent = dw + ' of ~' + L.d + 'px';
  $('tf').style.width = Math.min(100, tw / L.t * 100) + '%'; $('tf').classList.toggle('is-over', tw > L.t);
  $('df').style.width = Math.min(100, dw / L.d * 100) + '%'; $('df').classList.toggle('is-over', dw > L.d);
  $('tc').textContent = v.title.length + ' characters';
  $('dc').textContent = v.desc.length + ' characters';
  $('btc').textContent = v.bTitle.length + ' characters';
  $('bdc').textContent = v.bDesc.length + ' characters';

  paint(CA, CB);
  $('code').textContent = '<title>' + escCode(v.title) + '</title>\n<meta name="description" content="' + escCode(v.desc) + '">';

  // Screen readers get a short summary once typing pauses, not the whole preview.
  clearTimeout(announce);
  announce = setTimeout(() => {
    const [p, n] = tallyScore(CA);
    $('status').textContent = (mode === 'compare' ? 'After version: ' : '') + p + ' of ' + n + ' ticks.';
  }, 1200);
}

function paint(C, CB){
  const [pass, total] = tallyScore(C);
  $('score').innerHTML = pass + '<small>/' + total + '</small>';
  if (CB) { const [bp, bt] = tallyScore(CB); $('was').textContent = 'Your new version. The old one scored ' + bp + '/' + bt + '.'; }
  else $('was').textContent = '';
  const ratio = total ? pass / total : 0;
  $('verdict').textContent = ratio === 1 ? 'Ready to publish' : ratio >= .7 ? 'Nearly there' : ratio >= .4 ? 'Worth another go' : 'Let\'s fix a few things';
  $('list').innerHTML = C.map(([ok, h, why], i) => '<li class="' + (ok === null ? 'is-na' : ok ? 'is-ok' : 'is-no') + '"><span class="serp-ico" aria-hidden="true">' + (ok === null ? '–' : ok ? '✓' : '!') + '</span><div><strong><span class="serp-hidden">' + (ok === null ? 'Not checked: ' : ok ? 'Passed: ' : 'Needs work: ') + '</span>' + esc(h) + (CB && ok === true && CB[i][0] === false ? '<em class="serp-fixed">Fixed</em>' : '') + '</strong><span class="serp-why">' + esc(why) + '</span></div></li>').join('');
}

function fill(o){ for (const k in F) if (typeof o[k] === 'string') F[k].value = o[k]; }
function setMode(m){
  mode = m;
  const c = m === 'compare';
  $('mSingle').setAttribute('aria-pressed', !c);
  $('mCompare').setAttribute('aria-pressed', c);
  $('beforeBox').hidden = !c; $('afterHead').hidden = !c; $('othersWrap').hidden = c; $('sampleNote').hidden = c;
  root.classList.toggle('is-wide', c);
  if (c && !F.bTitle.value && !F.bDesc.value) { F.bTitle.value = F.title.value; F.bDesc.value = F.desc.value; }
  render();
}
function setDevice(dv){ device = dv; $('dDesk').setAttribute('aria-pressed', dv === 'desktop'); $('dMob').setAttribute('aria-pressed', dv === 'mobile'); render(); }
// One-version examples open in the Single view; the pair opens in Before vs after.
function example(o, m){ fill(o); setMode(m); }

for (const k in F) F[k].addEventListener('input', render);
$('weak').addEventListener('click', () => example(EX.weak, 'single'));
$('strong').addEventListener('click', () => example(EX.strong, 'single'));
$('pairEx').addEventListener('click', () => example(EX.pair, 'compare'));
$('clear').addEventListener('click', () => { fill(EMPTY); render(); });
$('mSingle').addEventListener('click', () => setMode('single'));
$('mCompare').addEventListener('click', () => setMode('compare'));
$('dDesk').addEventListener('click', () => setDevice('desktop'));
$('dMob').addEventListener('click', () => setDevice('mobile'));
$('others').addEventListener('change', e => { showOthers = e.target.checked; render(); });
$('copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('code').textContent); b.textContent = 'Copied'; }
  catch (err) { b.textContent = 'Select the code below to copy'; }
  setTimeout(() => { b.textContent = 'Copy code'; }, 2000);
});
window.addEventListener('resize', scalePreview);

let saved = null;
// Inputs are kept only for the life of the tab (sessionStorage); clear anything an earlier version saved long-term.
try { localStorage.removeItem(STORE); } catch (e) {}
try { saved = JSON.parse(sessionStorage.getItem(STORE)); } catch (e) {}
if (saved && (saved.title || saved.desc || saved.bTitle)) example(saved, saved.mode === 'single' ? 'single' : 'compare');
else example(EX.pair, 'compare');
if (document.fonts) document.fonts.ready.then(render);
