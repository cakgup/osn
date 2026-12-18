(() => {
  const bar = document.querySelector('.osn-archive-bar');
  const menu = document.createElement('details');
  const summary = document.createElement('summary');
  const panel = document.createElement('div');
  summary.textContent = 'Semua arsip';
  panel.className = 'osn-archive-panel';

  const archiveYears = {
    Kabupaten: [2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005, 2004, 2003],
    Provinsi: [2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005, 2004, 2003],
    Nasional: [2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005, 2004, 2003],
  };

  for (const [level, years] of Object.entries(archiveYears)) {
    const section = document.createElement('section');
    const heading = document.createElement('h2');
    const list = document.createElement('ul');
    heading.textContent = level;
    for (const year of years) {
      const item = document.createElement('li');
      const current = level === bar.dataset.level && String(year) === bar.dataset.year;
      const destination = document.createElement(current ? 'span' : 'a');
      destination.textContent = year;
      if (current) {
        destination.className = 'osn-archive-current';
        destination.setAttribute('aria-current', 'page');
      } else {
        destination.href = `OSN_${level}_${year}_Visual.html`;
        destination.setAttribute('aria-label', `${level} ${year}`);
      }
      item.append(destination);
      list.append(item);
    }
    section.append(heading, list);
    panel.append(section);
  }

  menu.append(summary, panel);
  bar.querySelector('.osn-archive-home').after(menu);

  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });

  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--osn-archive-bar-height', `${bar.offsetHeight}px`);
  }).observe(bar);
})();
