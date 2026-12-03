'use strict';
const byId = id => document.getElementById(id);
const cards = [...document.querySelectorAll('.card')];
const editions = [...document.querySelectorAll('.edition')];
const norm = value => value.trim().toLocaleLowerCase();
function updateCompanies() {
  const q = norm(byId('company-q').value);
  let count = 0;
  for (const card of cards) {
    card.hidden = !norm(card.textContent).includes(q) || ['market','group','film'].some(key => byId(key).value && card.dataset[key] !== byId(key).value);
    if (!card.hidden) count++;
  }
  byId('num').textContent = count ? '显示 '+count+' 家公司' : '没有匹配的公司，请更换关键词或清除筛选。';
}
function updateExpo() {
  const q = norm(byId('expo-q').value);
  const role = byId('role').value;
  let count = 0;
  for (const edition of editions) {
    let visible = 0;
    for (const row of edition.querySelectorAll('tbody tr')) {
      row.hidden = !norm(edition.id.slice(-4)+' '+row.textContent).includes(q) || (role && row.dataset.role !== role);
      if (!row.hidden) visible++;
    }
    edition.hidden = !visible;
    count += visible;
  }
  byId('expocount').textContent = count ? '显示 '+count+' 条参与记录' : '没有匹配的记录，请更换关键词或清除筛选。';
}
function clearFields(ids, update) {
  ids.forEach(id => byId(id).value='');
  update();
}
const companyFields=['company-q','market','group','film'], expoFields=['expo-q','role'];
companyFields.forEach(id => byId(id).addEventListener('input',updateCompanies));
expoFields.forEach(id => byId(id).addEventListener('input',updateExpo));
byId('reset').addEventListener('click',()=>clearFields(companyFields,updateCompanies));
byId('clear-expo').addEventListener('click',()=>clearFields(expoFields,updateExpo));
function revealAnchor() {
  const item=byId(location.hash.slice(1));
  byId('catalog').hidden = !item?.closest('#catalog');
  if (!item) return;
  if (item.matches('.card') && item.hidden) clearFields(companyFields,updateCompanies);
  if (item.closest('.edition') && (item.hidden || item.closest('.edition').hidden)) clearFields(expoFields,updateExpo);
  item.scrollIntoView();
}
updateCompanies();
updateExpo();
window.addEventListener('hashchange',revealAnchor);
if (location.hash) revealAnchor();
