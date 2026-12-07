
const _pfx='../'.repeat(Math.max(0,location.pathname.split('/').filter(Boolean).length-1));
let _phonesCache=null;
async function loadPhones(){if(_phonesCache)return _phonesCache;const r=await fetch(_pfx+'phones.json');_phonesCache=await r.json();return _phonesCache}
fetch(_pfx+'rates.json').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.rates){Object.assign(RATES,j.rates);applyCur()}}).catch(()=>{});
const RATES={"PKR": 1, "INR": 0.337015, "BDT": 0.452041, "AED": 0.013286, "SAR": 0.013567, "QAR": 0.013169, "KWD": 0.001119, "OMR": 0.001391, "BHD": 0.00136, "USD": 0.003618, "GBP": 0.002787, "EUR": 0.003343, "TRY": 0.184478, "CNY": 0.024145, "JPY": 0.581461, "KRW": 4.766908, "RUB": 0.300912, "CAD": 0.005149, "AUD": 0.005495, "SGD": 0.004687, "MYR": 0.015151, "IDR": 66.592939, "THB": 0.122984, "PHP": 0.231869, "ZAR": 0.063046, "NGN": 4.933351, "KES": 0.471045, "EGP": 0.195079, "LKR": 1.203238, "NPR": 0.539233, "AFN": 0.239107, "ILS": 0.011857, "CHF": 0.003086, "VND": 94.290706, "MMK": 7.605873, "KHR": 14.738914, "UZS": 43.250148, "KZT": 1.656627, "TZS": 9.674544, "GHS": 0.043075, "MAD": 0.036828, "IQD": 5.488055, "JOD": 0.002565, "AZN": 0.006152, "GEL": 0.009367};
function _ev(n,p){try{if(typeof gtag==='function')gtag('event',n,p||{})}catch(e){}}
let _lastSearch='',_lastCmp='';
const SYM={PKR:'Rs ',INR:'₹',BDT:'৳',AED:'AED ',SAR:'SAR ',QAR:'QAR ',KWD:'KWD ',OMR:'OMR ',BHD:'BHD ',USD:'$',GBP:'£',EUR:'€',TRY:'₺',CNY:'¥',JPY:'¥',KRW:'₩',RUB:'₽',CAD:'CA$',AUD:'A$',SGD:'S$',MYR:'RM ',IDR:'Rp ',THB:'฿',PHP:'₱',ZAR:'R ',NGN:'₦',KES:'KSh ',EGP:'E£ ',LKR:'Rs ',NPR:'Rs ',AFN:'؋',ILS:'₪',CHF:'CHF ',VND:'₫',MMK:'Ks ',KHR:'៛',UZS:'UZS ',KZT:'₸',TZS:'TSh ',GHS:'GH₵',MAD:'MAD ',IQD:'IQD ',JOD:'JOD ',AZN:'₼',GEL:'₾'};
function fmtCur(pkrAmt,cur){const v=pkrAmt*RATES[cur];const dec=v>=100?0:(v>=1?2:3);return SYM[cur]+v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
function curSel(){return localStorage.getItem('cur')||'PKR'}
function applyCur(){const cur=curSel();const sel=document.getElementById('cursel');if(sel)sel.value=cur;if(cur==='PKR')return;document.querySelectorAll('[data-pkr]').forEach(el=>{const amt=parseFloat(el.getAttribute('data-pkr'));if(isNaN(amt))return;el.innerHTML='<b class="pkrv">'+fmtCur(amt,cur)+'</b> <span class="usdv">Rs '+amt.toLocaleString('en-US')+'</span>'})}
document.addEventListener('DOMContentLoaded',()=>{applyCur();const sel=document.getElementById('cursel');if(sel)sel.addEventListener('change',()=>{localStorage.setItem('cur',sel.value);if(document.getElementById('cmp')){location.reload()}else{applyCur()}})});
function pkr(p){if(p.price_pkr==null)return p.unv?'Price not verified':'Price not announced';const cur=curSel();const ex=p.exp?' (Expected)':'';const lb=p.pl?' · '+p.pl:'';if(cur!=='PKR'&&RATES[cur])return fmtCur(p.price_pkr,cur)+' · Rs '+p.price_pkr.toLocaleString('en-PK')+ex+lb;return 'Rs '+p.price_pkr.toLocaleString('en-PK')+ex+' · $'+p.price.toLocaleString('en-US')+lb}
function doSearch(q){q=(q||'').toLowerCase();document.querySelectorAll('.card').forEach(c=>{c.style.display=c.dataset.name.includes(q)?'':'none'});heroLive(q)}
async function heroLive(q){const box=document.getElementById('hresults');if(!box)return;q=(q||'').trim().toLowerCase();if(q.length<2){box.innerHTML='';box.style.display='none';return}
 let phones;try{phones=await loadPhones()}catch(e){return}
 const hits=phones.filter(p=>(p.name+' '+p.brand+' '+p.cat).toLowerCase().includes(q)).slice(0,10);
 if(q!==_lastSearch){_lastSearch=q;_ev('site_search',{search_term:q,results_count:hits.length})}
 box.innerHTML='';
 if(!hits.length){const d=document.createElement('div');d.className='hrow hnone';d.textContent='No models found — try a brand or model name.';box.appendChild(d);box.style.display='block';return}
 hits.forEach(p=>{const a=document.createElement('a');a.className='hrow';a.href=_pfx+p.path;a.setAttribute('role','option');
  const l=document.createElement('span');const nm=document.createElement('b');nm.textContent=p.name;const br=document.createElement('span');br.className='hb';br.textContent=' '+p.brand+' · '+p.cat;l.appendChild(nm);l.appendChild(br);
  const pr=document.createElement('span');pr.className='hp';pr.textContent=(p.price_pkr==null)?(p.unv?'Price not verified':'Price not announced'):('Rs '+p.price_pkr.toLocaleString('en-PK')+(p.exp?' (Expected)':'')+(p.pl?' · '+p.pl:''));
  a.appendChild(l);a.appendChild(pr);box.appendChild(a);a.addEventListener('click',()=>_ev('search_result_click',{model_name:p.name,model_slug:p.slug,search_term:q}))});
 box.style.display='block'}
document.addEventListener('DOMContentLoaded',()=>{const h=document.getElementById('hq');if(!h)return;h.addEventListener('focus',()=>{loadPhones().catch(()=>{})});
 document.addEventListener('click',e=>{const box=document.getElementById('hresults');if(box&&e.target!==h&&!box.contains(e.target)){box.style.display='none'}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const box=document.getElementById('hresults');if(box)box.style.display='none'}})});
document.addEventListener('click',e=>{const b=e.target.closest('.tabbtn');if(!b)return;document.querySelectorAll('.tabbtn').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.tpanel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t))});
function heroSearch(e){e.preventDefault();const q=document.getElementById('hq').value;doSearch(q);const t=document.getElementById('allmodels');if(t)t.scrollIntoView({behavior:'smooth'});return false}
document.addEventListener('DOMContentLoaded',()=>{const q=new URLSearchParams(location.search).get('q');const h=document.getElementById('hq');if(q&&h){h.value=q;doSearch(q)}});
async function initCompare(){
 const selA=document.getElementById('selA'),selB=document.getElementById('selB');if(!selA)return;
 const brandA=document.getElementById('brandA'),brandB=document.getElementById('brandB');
 const phones=await loadPhones();
 const _spc={};async function specsOf(p){const b=(p.sb==null?0:p.sb);if(!_spc[b]){const r=await fetch(_pfx+'specs/b'+b+'.json');_spc[b]=await r.json()}return _spc[b][p.slug]||{}}
 const brands=[...new Set(phones.map(p=>p.brand))].sort();
 const fillBrands=s=>{brands.forEach(b=>{const o=document.createElement('option');o.value=b;o.textContent=b;s.appendChild(o)})};
 const fillModels=(s,brand,val)=>{s.innerHTML='';phones.filter(p=>p.brand===brand).forEach(p=>{const o=document.createElement('option');o.value=p.slug;o.textContent=p.name+' ('+p.cat+')';s.appendChild(o)});if(val)s.value=val};
 fillBrands(brandA);fillBrands(brandB);
 const qs=new URLSearchParams(location.search);
 const pa=phones.find(p=>p.slug===qs.get('a'))||phones[0];
 const pb=phones.find(p=>p.slug===qs.get('b'))||phones.find(p=>p.brand!==pa.brand)||phones[1]||phones[0];
 brandA.value=pa.brand;brandB.value=pb.brand;
 fillModels(selA,pa.brand,pa.slug);fillModels(selB,pb.brand,pb.slug);
 brandA.onchange=()=>{fillModels(selA,brandA.value);render()};
 brandB.onchange=()=>{fillModels(selB,brandB.value);render()};
 async function render(){const a=phones.find(p=>p.slug===selA.value),b=phones.find(p=>p.slug===selB.value);if(!a||!b)return;
  try{history.replaceState(null,'','?a='+a.slug+'&b='+b.slug)}catch(e){}
  const _pair=a.slug+'|'+b.slug;if(_pair!==_lastCmp){_lastCmp=_pair;_ev('compare_view',{model_a:a.name,model_b:b.name,slug_a:a.slug,slug_b:b.slug})}
  const [sa,sb]=await Promise.all([specsOf(a),specsOf(b)]);
  const keys=['Price','Brand','Category'];
  [sa,sb].forEach(s=>Object.keys(s).forEach(k=>{if(!keys.includes(k))keys.push(k)}));
  const val=(p,s,k)=>k==='Price'?pkr(p):k==='Brand'?p.brand:k==='Category'?p.cat:(s[k]||'-');
  document.getElementById('cmp').innerHTML=keys.map(k=>{const va=val(a,sa,k),vb=val(b,sb,k);return `<tr class="${va!==vb?'diff':''}"><th>${k}</th><td>${va}</td><td>${vb}</td></tr>`}).join('');
  document.getElementById('cmpHead').innerHTML=`<tr><th></th><th>${a.name}</th><th>${b.name}</th></tr>`;}
 selA.onchange=render;selB.onchange=render;render();}
document.addEventListener('DOMContentLoaded',initCompare);
function _sortCmp(s){const pv=c=>{const v=parseFloat(c.dataset.price);return isNaN(v)?null:v};const yv=c=>parseInt(c.dataset.year)||0;const nm=c=>(c.dataset.name||'');
 return function(x,y){if(s==='az')return nm(x).localeCompare(nm(y));if(s==='za')return nm(y).localeCompare(nm(x));
  if(s==='plo'||s==='phi'){const a=pv(x),b=pv(y);if(a===null&&b===null)return 0;if(a===null)return 1;if(b===null)return -1;return s==='plo'?a-b:b-a}
  if(s==='new'||s==='old'){const a=yv(x),b=yv(y);if(a===0&&b===0)return 0;if(a===0)return 1;if(b===0)return -1;return s==='new'?b-a:a-b}
  return 0}}
function initSortZones(){document.querySelectorAll('.sortzone').forEach(zone=>{const grid=zone.querySelector('.sortgrid');if(!grid)return;const fb=zone.querySelector('.fbrand'),fs=zone.querySelector('.fsort'),fc=zone.querySelector('.fcount');const cards=[...grid.children];
 const fkey=zone.dataset.frag||'',fn=parseInt(zone.dataset.fragn||'0'),ftot=parseInt(zone.dataset.total||'0');let fnext=1,floading=null;
 const btn=zone.querySelector('.loadmore');
 function updBtn(){if(!btn)return;if(!fn||fnext>fn){btn.style.display='none';return}btn.style.display='block';btn.textContent='Load more models ('+(ftot-cards.length)+' more)';}
 async function loadFrag(i){const r=await fetch(_pfx+'frag/'+fkey+'-'+i+'.txt');if(!r.ok)throw new Error('frag '+i);const t=await r.text();const tmp=document.createElement('div');tmp.innerHTML=t;[...tmp.children].forEach(c=>{grid.appendChild(c);cards.push(c)});applyCur();}
 function loadAll(){if(fnext>fn)return Promise.resolve();if(!floading)floading=(async()=>{while(fnext<=fn){await loadFrag(fnext);fnext++}updBtn()})();return floading;}
 function apply(){const b=fb?fb.value:'';const s=fs?fs.value:'def';
  if(fn&&fnext<=fn&&(b||s!=='def')){loadAll().then(()=>apply());if(fc)fc.textContent='Loading all models…';return;}
  const vis=cards.filter(c=>!b||c.dataset.brand===b);
  cards.forEach(c=>c.style.display=vis.includes(c)?'':'none');
  const ordered=s==='def'?[...vis]:[...vis].sort(_sortCmp(s));
  ordered.forEach(c=>grid.appendChild(c));if(fc)fc.textContent=((fn&&fnext<=fn&&!b&&s==='def')?ftot:vis.length)+' models';}
 if(fb)fb.addEventListener('change',apply);if(fs)fs.addEventListener('change',apply);
 if(btn)btn.addEventListener('click',async()=>{btn.disabled=true;try{await loadFrag(fnext);fnext++}catch(e){}btn.disabled=false;updBtn();apply();});
 updBtn();apply();});}
document.addEventListener('DOMContentLoaded',initSortZones);
function initAzSort(){const sel=document.getElementById('azsort');if(!sel)return;const secs=[];document.querySelectorAll('.azlist').forEach(l=>{const sc={list:l,head:l.previousElementSibling,rows:[...l.children],fkey:l.dataset.frag||'',fn:parseInt(l.dataset.fragn||'0'),fnext:1,ftot:parseInt(l.dataset.total||'0'),btn:null};const nx=l.nextElementSibling;if(nx&&nx.classList.contains('loadmore'))sc.btn=nx;secs.push(sc)});if(!secs.length)return;const chips=document.querySelector('.azchips');const host=secs[0].list;
 function updBtn(sc){if(!sc.btn)return;if(!sc.fn||sc.fnext>sc.fn){sc.btn.style.display='none';return}sc.btn.style.display='block';sc.btn.textContent='Load more models ('+(sc.ftot-sc.rows.length)+' more)'}
 async function loadFrag(sc){const r=await fetch(_pfx+'frag/'+sc.fkey+'-'+sc.fnext+'.txt');if(!r.ok)throw new Error('azfrag');const t=await r.text();const tmp=document.createElement('div');tmp.innerHTML=t;[...tmp.children].forEach(c=>{sc.list.appendChild(c);sc.rows.push(c)});sc.fnext++;applyCur();updBtn(sc)}
 async function loadAll(){for(const sc of secs){while(sc.fnext<=sc.fn){await loadFrag(sc)}}}
 function doApply(){const s=sel.value;secs.forEach(sc=>{sc.rows.forEach(r=>sc.list.appendChild(r));sc.list.style.display='';if(sc.head)sc.head.style.display='';updBtn(sc)});if(chips)chips.style.display='';
  if(s==='def'||s==='az')return;
  const sorted=secs.flatMap(sc=>sc.rows).sort(_sortCmp(s));sorted.forEach(r=>host.appendChild(r));
  secs.forEach(sc=>{if(sc.head)sc.head.style.display='none';if(sc.list!==host)sc.list.style.display='none';if(sc.btn)sc.btn.style.display='none'});if(chips)chips.style.display='none';}
 let _azLoading=null;
 function apply(){const s=sel.value;if(s!=='def'&&s!=='az'&&secs.some(sc=>sc.fnext<=sc.fn)){if(!_azLoading)_azLoading=loadAll().then(()=>{_azLoading=null;doApply()});return}doApply()}
 secs.forEach(sc=>{if(sc.btn)sc.btn.addEventListener('click',async()=>{sc.btn.disabled=true;try{await loadFrag(sc)}catch(e){}sc.btn.disabled=false;if(sel.value!=='def'&&sel.value!=='az')doApply()});updBtn(sc)});
 sel.addEventListener('change',apply);}
document.addEventListener('DOMContentLoaded',initAzSort);
