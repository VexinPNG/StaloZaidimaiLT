(() => {
  const gameList = document.querySelector('#game-list');
  const gameCount = document.querySelector('#game-count');
  const gameView = document.querySelector('#game-view');
  const gameTitle = document.querySelector('#game-title');
  const gameDescription = document.querySelector('#game-description');
  const searchInput = document.querySelector('#search-input');
  const filters = document.querySelector('#filters');
  const results = document.querySelector('#results');
  const resultCount = document.querySelector('#result-count');
  const backButton = document.querySelector('#back-button');
  let selectedGame = null;
  let activeEdition = 'all';
  let language = 'lt';

  const text = {
    lt: {
      tagline:'Stalo žaidimai, kuriuos lengviau žaisti kartu.', eyebrow:'STALO ŽAIDIMŲ PAGALBININKAS',
      heroTitle:'Rask, ko ieškai.<br><em>Grįžk prie žaidimo.</em>',
      introCopy:'Ieškok veikėjų pagal angliškus pavadinimus ir skaityk jų gebėjimų vertimus lietuviškai. Žaidimų sąrašas nuolat plėsis.',
      libraryEyebrow:'ŽAIDIMŲ BIBLIOTEKA', chooseGame:'Pasirink žaidimą', back:'← Visi žaidimai',
      gameEyebrow:'VERTIMŲ PAGALBININKAS', searchLabel:'Ieškok pagal anglišką pavadinimą arba lietuvišką tekstą',
      placeholder:'Pvz., Leaptoad', searchHint:'Patarimas: paieška veikia abiem kalbomis',
      draftNote:'Vertimai skirti patogesniam žaidimui ir dar gali būti tikslinami. Jei kyla neaiškumų, vadovaukitės originaliomis žaidimo taisyklėmis.',
      copyrightTitle:'Neoficialus gerbėjų projektas',
      copyrightText:'StaloZaidimaiLT yra nepriklausomas gerbėjų projektas, nesusijęs su CMYK ir jų nepatvirtintas. Originalaus žaidimo turinys ir prekių ženklai priklauso atitinkamiems teisių turėtojams.',
      copyrightCredit:'Originalus žaidimas: Magical Athlete. Leidėjas: CMYK.',
      footer:'Nuolat augantis pagalbininkas stalo žaidimų vakarams.', allEntries:'Visi veikėjai',
      oneGame:'žaidimas', manyGames:'žaidimai', oneEntry:'rezultatas', manyEntries:'rezultatų',
      translated:'išversti veikėjai', noMatches:'Nieko nerasta. Pabandyk kitą rašybą arba paieškos žodį.'
    },
    en: {
      tagline:'Board games, easier to enjoy together.', eyebrow:'YOUR BOARD-GAME COMPANION',
      heroTitle:'Find what you need.<br><em>Get back to playing.</em>',
      introCopy:'Search for characters by their English names and read their abilities in Lithuanian. More games will be added over time.',
      libraryEyebrow:'GAME LIBRARY', chooseGame:'Choose a game', back:'← All games',
      gameEyebrow:'TRANSLATION COMPANION', searchLabel:'Search by English name or Lithuanian text',
      placeholder:'e.g. Leaptoad', searchHint:'Tip: search works in both languages',
      draftNote:'Translations are provided to make playing easier and may be refined. If anything is unclear, follow the original game rules.',
      copyrightTitle:'Unofficial fan-made resource',
      copyrightText:'StaloZaidimaiLT is an independent fan-made resource and is not affiliated with or endorsed by CMYK. Original game content and trademarks belong to their respective rights holders.',
      copyrightCredit:'Original game: Magical Athlete. Publisher: CMYK.',
      footer:'A growing companion for board-game nights.', allEntries:'All racers',
      oneGame:'game', manyGames:'games', oneEntry:'result', manyEntries:'results',
      translated:'translated entries', noMatches:'No matches found. Try another spelling or search term.'
    }
  };

  function t(key) { return text[language][key]; }
  function updateStaticText() {
    document.documentElement.lang = language;
    document.title = language === 'lt' ? 'StaloZaidimaiLT — stalo žaidimų vertimai' : 'StaloZaidimaiLT — board-game translations';
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    searchInput.placeholder = t('placeholder');
    document.querySelectorAll('.language-button').forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderGameList();
    if (selectedGame) { gameDescription.textContent = getDescription(selectedGame); buildFilters(); renderResults(); }
  }
  function getDescription(game) {
    return language === 'lt' ? (game.descriptionLt || game.description || '') : (game.descriptionEn || game.description || '');
  }
  function renderGameList() {
    gameCount.textContent = `${GAMES.length} ${GAMES.length === 1 ? t('oneGame') : t('manyGames')}`;
    gameList.replaceChildren();
    GAMES.forEach(game => {
      const card = document.createElement('button');
      card.className = 'game-card'; card.type = 'button';
      const heading = document.createElement('h3'); heading.textContent = game.title;
      const description = document.createElement('p'); description.textContent = getDescription(game);
      const meta = document.createElement('span'); meta.className = 'card-meta';
      meta.textContent = `${game.entries.length} ${t('translated')} →`;
      card.append(heading, description, meta);
      card.addEventListener('click', () => openGame(game));
      gameList.append(card);
    });
  }
  function openGame(game) {
    selectedGame = game; activeEdition = 'all'; gameTitle.textContent = game.title;
    gameDescription.textContent = getDescription(game); searchInput.value = '';
    gameView.hidden = false; document.querySelector('.library').hidden = true; document.querySelector('.intro').hidden = true;
    buildFilters(); renderResults(); gameView.scrollIntoView({behavior:'smooth', block:'start'});
  }
  function buildFilters() {
    filters.replaceChildren();
    const editions = [{id:'all',label:t('allEntries')}, ...selectedGame.editions.map(e=>({id:e.id,label:e.label}))];
    editions.forEach(edition => {
      const button = document.createElement('button'); button.type = 'button';
      button.className = `filter-button${activeEdition===edition.id?' active':''}`; button.textContent = edition.label;
      button.addEventListener('click', () => {activeEdition=edition.id;buildFilters();renderResults();});
      filters.append(button);
    });
  }
  function renderResults() {
    const term = searchInput.value.trim().toLocaleLowerCase('lt');
    const found = selectedGame.entries.filter(entry => (activeEdition === 'all' || entry.edition === activeEdition) && (!term || `${entry.name} ${entry.translation}`.toLocaleLowerCase('lt').includes(term)));
    resultCount.textContent = `${found.length} ${found.length===1?t('oneEntry'):t('manyEntries')}`;
    results.replaceChildren();
    if (!found.length) { const empty=document.createElement('div'); empty.className='empty'; empty.textContent=t('noMatches'); results.append(empty); return; }
    found.forEach(entry => {
      const card=document.createElement('article'); card.className='result-card';
      const badge=document.createElement('span'); badge.className='edition'; badge.textContent=selectedGame.editions.find(e=>e.id===entry.edition)?.label || entry.edition;
      const heading=document.createElement('h3'); heading.textContent=entry.name;
      const translation=document.createElement('p'); translation.className='translation'; translation.textContent=entry.translation;
      card.append(badge,heading,translation); results.append(card);
    });
  }
  searchInput.addEventListener('input', renderResults);
  backButton.addEventListener('click', () => { selectedGame=null; gameView.hidden=true; document.querySelector('.library').hidden=false; document.querySelector('.intro').hidden=false; window.scrollTo({top:0,behavior:'smooth'}); });
  document.querySelectorAll('.language-button').forEach(button => button.addEventListener('click', () => { language=button.dataset.lang; updateStaticText(); }));
  updateStaticText();
})();
