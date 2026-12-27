(() => {
  const copy = {
    en: { empty: 'No entries yet.' },
    es: { empty: 'Aún no hay publicaciones.' },
    pt: { empty: 'Ainda não há publicações.' }
  };
  const localFallback = {
    chronicles: [
      { title: 'Once Upon A Time...', date: '2023-08-16' },
      { title: 'At the docks...', date: '2023-07-12' }
    ],
    poems: [
      { title: 'Once Upon A Time...', date: '2023-08-16' },
      { title: 'At the docks...', date: '2023-07-12' }
    ]
  };

  function language() {
    const code = document.documentElement.lang.toLowerCase();
    if (code.startsWith('es')) return 'es';
    if (code.startsWith('pt')) return 'pt';
    return 'en';
  }

  function render(section, entries) {
    const list = document.getElementById(section + '-preview-list');
    const labels = copy[language()];
    list.replaceChildren();

    const recent = (entries || [])
      .filter((entry) => entry && entry.title)
      .slice()
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, 2);

    if (!recent.length) {
      const item = document.createElement('li');
      item.className = 'archive-preview-empty';
      item.textContent = labels.empty;
      list.append(item);
      return;
    }

    recent.forEach((entry) => {
      const item = document.createElement('li');
      const title = document.createElement('span');
      title.className = 'archive-preview-entry-title';
      title.textContent = entry.title;
      item.append(title);

      if (entry.date) {
        const dateText = entry.date.slice(0, 10);
        const time = document.createElement('time');
        time.dateTime = dateText;
        time.textContent = dateText;
        item.append(time);
      }

      const body = (entry.body || '').trim().replace(/\s+/g, ' ');
      if (body) {
        const excerpt = document.createElement('p');
        excerpt.className = 'archive-preview-excerpt';
        excerpt.textContent = body.length > 180 ? body.slice(0, 177).trimEnd() + '…' : body;
        item.append(excerpt);
      }

      list.append(item);
    });
  }

  ['chronicles', 'poems'].forEach((section) => {
    fetch('content/' + section + '.json')
      .then((response) => {
        if (!response.ok) throw new Error('Archive request failed.');
        return response.json();
      })
      .then((data) => render(section, data.entries))
      .catch(() => render(section, localFallback[section]));
  });
})();
