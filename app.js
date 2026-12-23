/* Illustrative records only; no product or clinical verification. */
const MEDICINES_DATA = [
  {
    "id": "telmisartan-40",
    "name": "Telmisartan",
    "strength": "40 mg",
    "form": "Tablet",
    "category": "Blood Pressure",
    "reference": "Reference 01",
    "candidate": "Example 01"
  },
  {
    "id": "amlodipine-5",
    "name": "Amlodipine Besylate",
    "strength": "5 mg",
    "form": "Tablet",
    "category": "Blood Pressure",
    "reference": "Reference 02",
    "candidate": "Example 02"
  },
  {
    "id": "losartan-50",
    "name": "Losartan Potassium",
    "strength": "50 mg",
    "form": "Film-coated Tablet",
    "category": "Blood Pressure",
    "reference": "Reference 03",
    "candidate": "Example 03"
  },
  {
    "id": "ramipril-5",
    "name": "Ramipril",
    "strength": "5 mg",
    "form": "Capsule-shaped Tablet",
    "category": "Blood Pressure",
    "reference": "Reference 04",
    "candidate": "Example 04"
  },
  {
    "id": "olmesartan-20",
    "name": "Olmesartan Medoxomil",
    "strength": "20 mg",
    "form": "Film-coated Tablet",
    "category": "Blood Pressure",
    "reference": "Reference 05",
    "candidate": "Example 05"
  },
  {
    "id": "metformin-500",
    "name": "Metformin Hydrochloride (Sustained Release)",
    "strength": "500 mg",
    "form": "Sustained Release Tablet",
    "category": "Diabetes",
    "reference": "Reference 06",
    "candidate": "Example 06"
  },
  {
    "id": "glimepiride-2",
    "name": "Glimepiride",
    "strength": "2 mg",
    "form": "Tablet",
    "category": "Diabetes",
    "reference": "Reference 07",
    "candidate": "Example 07"
  },
  {
    "id": "dapagliflozin-10",
    "name": "Dapagliflozin Propanediol Monohydrate",
    "strength": "10 mg",
    "form": "Film-coated Tablet",
    "category": "Diabetes",
    "reference": "Reference 08",
    "candidate": "Example 08"
  },
  {
    "id": "teneligliptin-20",
    "name": "Teneligliptin Hydrobromide Hydrate",
    "strength": "20 mg",
    "form": "Tablet",
    "category": "Diabetes",
    "reference": "Reference 09",
    "candidate": "Example 09"
  },
  {
    "id": "vildagliptin-50",
    "name": "Vildagliptin",
    "strength": "50 mg",
    "form": "Tablet",
    "category": "Diabetes",
    "reference": "Reference 10",
    "candidate": "Example 10"
  },
  {
    "id": "atorvastatin-10",
    "name": "Atorvastatin Calcium",
    "strength": "10 mg",
    "form": "Film-coated Tablet",
    "category": "Cholesterol & Heart",
    "reference": "Reference 11",
    "candidate": "Example 11"
  },
  {
    "id": "rosuvastatin-10",
    "name": "Rosuvastatin Calcium",
    "strength": "10 mg",
    "form": "Film-coated Tablet",
    "category": "Cholesterol & Heart",
    "reference": "Reference 12",
    "candidate": "Example 12"
  },
  {
    "id": "clopidogrel-75",
    "name": "Clopidogrel Bisulphate",
    "strength": "75 mg",
    "form": "Tablet",
    "category": "Cholesterol & Heart",
    "reference": "Reference 13",
    "candidate": "Example 13"
  },
  {
    "id": "aspirin-75",
    "name": "Aspirin (Enteric Coated)",
    "strength": "75 mg",
    "form": "Gastro-resistant Tablet",
    "category": "Cholesterol & Heart",
    "reference": "Reference 14",
    "candidate": "Example 14"
  },
  {
    "id": "pantoprazole-40",
    "name": "Pantoprazole Sodium (Gastro-Resistant)",
    "strength": "40 mg",
    "form": "Enteric Coated Tablet",
    "category": "Acidity & Digestion",
    "reference": "Reference 15",
    "candidate": "Example 15"
  },
  {
    "id": "rabeprazole-20",
    "name": "Rabeprazole Sodium",
    "strength": "20 mg",
    "form": "Enteric Coated Tablet",
    "category": "Acidity & Digestion",
    "reference": "Reference 16",
    "candidate": "Example 16"
  },
  {
    "id": "omeprazole-20",
    "name": "Omeprazole",
    "strength": "20 mg",
    "form": "Capsule (Pellets)",
    "category": "Acidity & Digestion",
    "reference": "Reference 17",
    "candidate": "Example 17"
  },
  {
    "id": "paracetamol-650",
    "name": "Paracetamol",
    "strength": "650 mg",
    "form": "Tablet",
    "category": "Pain & Fever Relief",
    "reference": "Reference 18",
    "candidate": "Example 18"
  },
  {
    "id": "ibuprofen-400",
    "name": "Ibuprofen",
    "strength": "400 mg",
    "form": "Film-coated Tablet",
    "category": "Pain & Fever Relief",
    "reference": "Reference 19",
    "candidate": "Example 19"
  },
  {
    "id": "aceclofenac-paracetamol",
    "name": "Aceclofenac (100mg) + Paracetamol (325mg)",
    "strength": "100 mg + 325 mg",
    "form": "Tablet",
    "category": "Pain & Fever Relief",
    "reference": "Reference 20",
    "candidate": "Example 20"
  },
  {
    "id": "montelukast-levocetirizine",
    "name": "Montelukast Sodium (10mg) + Levocetirizine (5mg)",
    "strength": "10 mg + 5 mg",
    "form": "Tablet",
    "category": "Allergy & Breathing",
    "reference": "Reference 21",
    "candidate": "Example 21"
  },
  {
    "id": "levocetirizine-5",
    "name": "Levocetirizine Dihydrochloride",
    "strength": "5 mg",
    "form": "Film-coated Tablet",
    "category": "Allergy & Breathing",
    "reference": "Reference 22",
    "candidate": "Example 22"
  },
  {
    "id": "levothyroxine-50",
    "name": "Thyroxine Sodium (Levothyroxine)",
    "strength": "50 mcg",
    "form": "Small Uncoated Tablet",
    "category": "Thyroid Hormone",
    "reference": "Reference 23",
    "candidate": "Example 23"
  },
  {
    "id": "amoxicillin-clavulanic-625",
    "name": "Amoxicillin (500mg) + Potassium Clavulanate (125mg)",
    "strength": "625 mg",
    "form": "Film-coated Tablet",
    "category": "Infections & Antibiotics",
    "reference": "Reference 24",
    "candidate": "Example 24"
  },
  {
    "id": "azithromycin-500",
    "name": "Azithromycin",
    "strength": "500 mg",
    "form": "Film-coated Tablet",
    "category": "Infections & Antibiotics",
    "reference": "Reference 25",
    "candidate": "Example 25"
  }
];

const $ = id => document.getElementById(id);
let selected = MEDICINES_DATA[0], visible = 6, hindi = false;
const text = (en, hi) => hindi ? hi : en;
function el(tag, value, cls) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function button(label, action, cls = 'button outline') {
  const node = el('button', label, cls);
  node.type = 'button'; node.addEventListener('click', action); return node;
}
function render() {
  const query = $('checkerSearch').value.trim().toLowerCase();
  const category = $('categoryFilter').value;
  const matches = MEDICINES_DATA.filter(m =>
    (category === 'all' || category === m.category) &&
    [m.name, m.form, m.category, m.reference, m.candidate].some(v => v.toLowerCase().includes(query)));
  $('medicineCountBadge').textContent = text(matches.length + ' example records', matches.length + ' उदाहरण');
  const grid = $('checkerResults');
  grid.replaceChildren();
  if (!matches.length) {
    grid.append(el('p', text('No matching example. Try another ingredient or category.', 'कोई उदाहरण नहीं मिला। दूसरा घटक या श्रेणी चुनें।')));
  }
  matches.slice(0, visible).forEach(m => {
    const card = el('article', undefined, 'result');
    card.append(el('span', text('Illustrative · not verified', 'उदाहरण · असत्यापित'), 'status'));
    card.append(el('h3', m.name), el('p', m.category + ' · ' + m.form + ' · ' + m.strength + ' (example fields)'));
    const pair = el('div', undefined, 'pair');
    for (const [label, price] of [[m.reference, '₹100'], [m.candidate, '₹45']]) {
      const item = el('div');
      item.append(el('small', label), el('strong', price), el('small', text('Fictional price / 10 units', 'काल्पनिक कीमत / 10 इकाइयाँ')));
      pair.append(item);
    }
    card.append(pair, el('p', text('Product identity, release type and evidence are unverified. Not a substitute recommendation.', 'उत्पाद की पहचान, रिलीज़ प्रकार और प्रमाण सत्यापित नहीं हैं। यह दवा बदलने की सलाह नहीं है।')));
    const actions = el('div', undefined, 'actions');
    actions.append(button(text('Inspect evidence fields','प्रमाण फ़ील्ड देखें'), () => { selected = m; renderPack(); $('equa-card-section').scrollIntoView(); }),
      button(text('Discussion slip','चर्चा पर्ची'), () => { selected = m; renderPack(); openNote(); }));
    card.append(actions); grid.append(card);
  });
  $('showMore').hidden = matches.length <= visible;
  $('showMore').textContent = text('Show more examples','और उदाहरण देखें');
}
const fieldDefs = [
  ['Ingredient','सक्रिय घटक',m => m.name,'The named active ingredient is only an illustrative value. Product identity needs independent evidence.'],
  ['Strength','शक्ति',m => m.strength,'Strength describes the amount associated with a specified unit. These example values are not checked against actual products.'],
  ['Dosage form','दवा का रूप',m => m.form,'Form and route are important comparison fields. The example form is not independently verified.'],
  ['Route / release','मार्ग / रिलीज़',()=> 'Not verified','Do not infer matching release characteristics from a shared ingredient or similar label.'],
  ['Manufacturer / licence','निर्माता / लाइसेंस',()=> 'Not available','Manufacturer and licence information must be sourced from reliable records. None are supplied here.'],
  ['Batch / expiry','बैच / समाप्ति',()=> 'Not available','Batch and expiry refer to a specific physical pack. No real batch information is provided.'],
  ['Product evidence','उत्पाद प्रमाण',()=> 'Not available','Facility standards, batch certificates and product-specific bioequivalence records are separate kinds of evidence. None are verified here.']
];
function renderPack() {
  $('packSelection').textContent = selected.reference + ' / ' + selected.candidate;
  const container = $('packFields'); container.replaceChildren();
  fieldDefs.forEach(([en,hi,get,explanation],index) => {
    const item = button('',()=> { container.querySelectorAll('button').forEach(b=> {b.classList.remove('active');b.setAttribute('aria-pressed','false')});item.classList.add('active');item.setAttribute('aria-pressed','true');$('hotspotTitle').textContent=text(en,hi);$('hotspotExplanation').textContent=explanation; },'field');
    item.setAttribute('aria-pressed','false');item.append(el('small',text(en,hi)),el('strong',get(selected)));container.append(item);
    if(index===0)item.click();
  });
}
function openNote() {
  const list = $('noteFields'); list.replaceChildren();
  for(const [k,v] of [['Reference',selected.reference],['Candidate',selected.candidate],['Example ingredient',selected.name],['Example strength',selected.strength],['Example form',selected.form],['Fictional pack prices','₹100 / ₹45 (10 units each)'],['Product evidence','Not available']]) list.append(el('dt',k),el('dd',v));
  $('doctorNoteModal').showModal();
}
function setLanguage(value) {
  hindi = value;
  document.documentElement.lang = hindi ? 'hi' : 'en';
  document.querySelectorAll('[data-hi]').forEach(node => {
    if (!node.dataset.en) node.dataset.en = node.textContent;
    node.textContent = hindi ? node.dataset.hi : node.dataset.en;
  });
  $('languageToggle').textContent = hindi ? 'English' : 'हिंदी';
  $('languageToggle').setAttribute('aria-pressed',String(hindi));
  $('languageToggle').setAttribute('aria-label',hindi?'Switch to English':'Switch to Hindi');
  try { localStorage.setItem('equa-language',hindi?'hi':'en'); } catch {}
  render();renderPack();
}
document.addEventListener('DOMContentLoaded',()=>{
  [...new Set(MEDICINES_DATA.map(m=>m.category))].sort().forEach(c=>{const option=el('option',c);option.value=c;$('categoryFilter').append(option);});
  for(const id of ['checkerSearch','categoryFilter']) $(id).addEventListener(id==='checkerSearch'?'input':'change',()=>{visible=6;render();});
  $('showMore').addEventListener('click',()=>{visible+=6;render();});
  $('openNote').addEventListener('click',openNote);
  $('closeDoctorNote').addEventListener('click',()=>$('doctorNoteModal').close());
  $('printDoctorNote').addEventListener('click',()=>window.print());
  $('languageToggle').addEventListener('click',()=>setLanguage(!hindi));
  try{hindi=localStorage.getItem('equa-language')==='hi'}catch{}
  setLanguage(hindi);
  if (typeof THREE==='undefined'){ $('viewerFallback').hidden=false; } else if(typeof initBoth3D==='function'){initBoth3D();}
});
