'use strict';
'use strict';
const initial = [
  { name: 'Società A', area: 'USA', key: 'usa', cap: 50, change: -20 },
  { name: 'Società B', area: 'USA', key: 'usa', cap: 25, change: 5 },
  { name: 'Società C', area: 'USA', key: 'usa', cap: 10, change: 10 },
  { name: 'Società D', area: 'Europa', key: 'europe', cap: 7, change: 10 },
  { name: 'Società E', area: 'Europa', key: 'europe', cap: 5, change: 15 },
  { name: 'Società F', area: 'Giappone', key: 'japan', cap: 3, change: 5 }
];
const $ = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const pct = n => fmt.format(n) + '%';
const signed = n => (n > 0 ? '+' : '') + pct(n);
const regions = ['usa', 'europe', 'japan'];
const regionName = { usa: 'USA', europe: 'Europa', japan: 'Giappone' };

function buildTable() {
  $('companies').innerHTML = initial.map((c, i) => `<tr><td>${c.name}</td><td><i class="swatch ${c.key}"></i>${c.area}</td><td><input id="cap-${i}" aria-label="Capitalizzazione ${c.name}" type="number" min="0.01" max="10000000" step="any" value="${c.cap}" required></td><td><input id="change-${i}" aria-label="Rendimento ${c.name}" type="number" min="-100" max="100000" step="any" value="${c.change}" required></td></tr>`).join('');
}
function calculate(caps, changes) {
  const total = caps.reduce((a,b) => a+b, 0);
  const market = caps.map(c => 100 * c / total);
  const equal = caps.map(() => 100 / caps.length);
  const result = weights => ({
    weights,
    top: [...weights].sort((a,b)=>b-a).slice(0,3).reduce((a,b)=>a+b,0),
    gain: weights.reduce((acc,w,i)=>acc+w*changes[i]/100,0),
    region: Object.fromEntries(regions.map(r=>[r, weights.reduce((acc,w,i)=>acc+(initial[i].key===r?w:0),0)]))
  });
  return {market: result(market), equal: result(equal)};
}
function bars(weights) {
  return initial.map((c,i)=>`<div class="bar-row"><span>${c.name}</span><div class="track" aria-hidden="true"><div class="bar ${c.key}" style="width:${weights[i]}%"></div></div><span class="bar-value">${pct(weights[i])}</span></div>`).join('');
}
function regionRow(name, data) {
  return `<div class="region-row"><strong>${name}</strong><div class="stack" aria-hidden="true">${regions.map(r=>`<div class="segment ${r}" style="width:${data[r]}%">${data[r]>=9?pct(data[r]):''}</div>`).join('')}</div><div class="region-values">${regions.map(r=>regionName[r]+' '+pct(data[r])).join(' · ')}</div></div>`;
}
function render() {
  const inputs = [...$('companies').querySelectorAll('input')];
  if (inputs.some(i=>!i.checkValidity())) {
    $('insight').textContent = 'Inserisci valori validi: capitalizzazioni positive e rendimenti non inferiori a −100%. I risultati mostrano l’ultimo scenario valido.';
    return;
  }
  const caps = initial.map((_,i)=>$('cap-'+i).valueAsNumber);
  const changes = initial.map((_,i)=>$('change-'+i).valueAsNumber);
  const {market,equal} = calculate(caps, changes);
  for (const [key,data] of Object.entries({market,equal})) {
    $(key+'Bars').innerHTML = bars(data.weights);
    $(key+'Top').textContent = pct(data.top);
    $(key+'Return').textContent = signed(data.gain);
  }
  $('regions').innerHTML = regionRow('Market cap weight',market.region)+regionRow('Equal weight',equal.region);
  const diff = market.region.usa-equal.region.usa;
  $('insight').textContent = Math.abs(diff)<0.05
    ? 'In questo scenario l’esposizione agli USA è pressoché uguale nei due indici.'
    : 'In questo scenario l’esposizione agli USA è '+fmt.format(Math.abs(diff))+' punti percentuali '+(diff>0?'maggiore':'minore')+' nell’indice ponderato per capitalizzazione.';
}
buildTable();
$('companies').addEventListener('input',render);
$('reset').addEventListener('click',()=>{buildTable();render();});
render();
