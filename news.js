/* Manual Cybersecurity News renderer.
   Add stories to news.json; newest dates are displayed first. */
(async function loadManualNews() {
  const grid = document.getElementById('news-grid');
  const count = document.getElementById('news-count');
  const status = document.getElementById('news-status');
  if (!grid || !count || !status) return;

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  try {
    const response = await fetch('./news.json?v=' + Date.now(), { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load news.json');
    const data = await response.json();
    const stories = Array.isArray(data.articles) ? data.articles.slice() : [];
    stories.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    count.textContent = String(stories.length);
    grid.replaceChildren();

    if (!stories.length) {
      grid.append(make('div', 'news-empty', 'No stories published yet. Add your first story to news.json to see it here.'));
      status.textContent = 'Ready for your first story';
      return;
    }

    stories.forEach((story) => {
      if (!story || !story.title || !story.summary || !story.date || !story.link) return;
      let sourceUrl;
      try {
        sourceUrl = new URL(story.link, window.location.href);
        if (!['https:', 'http:'].includes(sourceUrl.protocol)) return;
      } catch (_) { return; }

      const card = make('article', 'news-card');
      if (story.image) {
        const image = make('img', 'news-card-image');
        image.src = story.image;
        image.alt = story.imageAlt || story.title;
        image.loading = 'lazy';
        image.onerror = () => { image.remove(); };
        card.append(image);
      }
      const body = make('div', 'news-card-body');
      const meta = make('div', 'news-card-meta');
      meta.append(make('time', '', story.date));
      if (story.category) meta.append(make('span', 'news-category', story.category));
      body.append(meta);
      body.append(make('h2', 'news-card-title', story.title));
      body.append(make('p', 'news-card-summary', story.summary));
      const footer = make('div', 'news-card-footer');
      footer.append(make('span', 'news-source', story.source ? 'SOURCE: ' + story.source : 'ORIGINAL SOURCE'));
      const link = make('a', 'btn news-read-link', 'Read original article ↗');
      link.href = sourceUrl.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      footer.append(link);
      body.append(footer);
      card.append(body);
      grid.append(card);
    });

    if (!grid.children.length) {
      grid.append(make('div', 'news-empty', 'No valid stories found. Check the fields in news.json.'));
    }
    status.textContent = 'Updated from your news.json file';
  } catch (error) {
    console.error('Manual news:', error);
    count.textContent = '0';
    grid.replaceChildren(make('div', 'news-empty', 'News could not be loaded. Please check that news.json is in the portfolio root and contains valid JSON.'));
    status.textContent = 'Could not load stories';
  }
})();
