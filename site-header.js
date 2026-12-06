const siteHeaderTemplate = document.createElement('template');
siteHeaderTemplate.innerHTML = `
  <header class="topbar">
    <a class="brand" href="index.html"><span class="brand-mark">🎄</span><span>Praga <i>| 21-24 Diciembre</i></span></a>
    <button class="icon-button" id="searchToggle" aria-label="Buscar en la guía" title="Buscar">⌕</button>
  </header>
`;

customElements.define('site-header', class extends HTMLElement {
  connectedCallback() {
    this.replaceWith(siteHeaderTemplate.content.cloneNode(true));
  }
});
