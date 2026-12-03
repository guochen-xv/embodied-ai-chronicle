'use strict';
const query = document.getElementById('catalogQuery');
const topic = document.getElementById('catalogTopic');
const groups = [...document.querySelectorAll('.catalogGroup')];
function filterReports() {
  const words = query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let anyMatches = false;
  for (const group of groups) {
    let matches = 0;
    for (const item of group.querySelectorAll('li')) {
      const haystack = [item.textContent, item.dataset.search, item.dataset.topic].join(' ').toLocaleLowerCase();
      item.hidden = Boolean(topic.value && item.dataset.topic !== topic.value) || !words.every(word => haystack.includes(word));
      if (!item.hidden) matches++;
    }
    group.hidden = matches === 0;
    if (matches) anyMatches = true;
  }
  document.getElementById('catalogEmpty').hidden = anyMatches;
}
query.addEventListener('input', filterReports);
topic.addEventListener('change', filterReports);
filterReports();
