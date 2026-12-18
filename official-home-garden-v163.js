(() => {
  function addQuickLinks() {
    const hero = document.querySelector('#homeHeroMount .concept-g');
    if (!hero || hero.querySelector('.garden-quick-links')) return;
    const links = document.createElement('nav');
    links.className = 'garden-quick-links';
    links.setAttribute('aria-label', '來店與成員');
    links.innerHTML = `
      <a href="#visit">
        <span><strong>第一次來曇時</strong><small>店址與來店資訊</small></span>
        <span aria-hidden="true">↗</span>
      </a>
      <a href="#members">
        <span><strong>認識曇時的成員</strong></span>
        <span aria-hidden="true">↗</span>
      </a>`;
    hero.append(links);
  }

  document.addEventListener('ephemere:home-rendered', addQuickLinks);
  addQuickLinks();
})();
