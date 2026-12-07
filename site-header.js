const siteHeaderTemplate = document.createElement('template');
siteHeaderTemplate.innerHTML = `
  <header class="topbar">
    <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">🎄</span><span>Praga <i>| 21–24 diciembre</i></span></a>
    <button class="icon-button" id="searchToggle" type="button" aria-label="Buscar en la guía" title="Buscar"><span aria-hidden="true">🔍</span></button>
  </header>
`;

customElements.define('site-header', class extends HTMLElement {
  connectedCallback() {
    this.replaceWith(siteHeaderTemplate.content.cloneNode(true));
  }
});
