(() => {
  const level = document.getElementById('level');
  const number = document.getElementById('number');
  const filters = document.querySelector('.toolbar');
  const articles = [...document.querySelectorAll('.workbook article')];
  const shortcuts = [...document.querySelectorAll('.level-picker [data-level]')];
  const results = document.getElementById('results');
  const empty = document.getElementById('empty-state');
  const archive = document.querySelector('.year-archive');
  const practice = document.getElementById('latihan');

  function update() {
    let visible = 0;
    for (const article of articles) {
      const matchesLevel = level.value === 'all' || level.value === article.dataset.level;
      const matchesNumber = number.value === 'all' || number.value === article.dataset.number;
      article.hidden = !(matchesLevel && matchesNumber);
      if (!article.hidden) visible++;
    }
    for (const shortcut of shortcuts) {
      shortcut.setAttribute('aria-current', String(shortcut.dataset.level === level.value));
    }
    results.textContent = `${visible} soal ditampilkan`;
    empty.hidden = visible > 0;
  }

  filters.addEventListener('change', update);
  for (const shortcut of shortcuts) {
    shortcut.addEventListener('click', () => {
      level.value = shortcut.dataset.level;
      number.value = 'all';
      update();
    });
  }
  empty.querySelector('button').addEventListener('click', () => {
    level.value = 'all';
    number.value = 'all';
    update();
    practice.focus();
  });
  document.addEventListener('click', event => {
    if (!archive.contains(event.target)) archive.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && archive.open) {
      archive.open = false;
      archive.querySelector('summary').focus();
    }
  });
  window.addEventListener('pageshow', update);
  update();
})();
