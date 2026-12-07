const siteNavTemplate = document.createElement('template');
siteNavTemplate.innerHTML = `
  <nav class="bottom-nav" aria-label="Navegación principal">
    <a class="nav-item" data-page="inicio" href="index.html"><span aria-hidden="true">🏠</span><small>Inicio</small></a>
    <a class="nav-item" data-page="itinerario" href="itinerario.html"><span aria-hidden="true">📅</span><small>Agenda</small></a>
    <a class="nav-item" data-page="lugares" href="lugares.html"><span aria-hidden="true">📍</span><small>Lugares</small></a>
    <a class="nav-item" data-page="comida" href="comida.html"><span aria-hidden="true">🍲</span><small>Comida</small></a>
    <a class="nav-item" data-page="practico" href="practico.html"><span aria-hidden="true">🧭</span><small>A mano</small></a>
  </nav>
`;

customElements.define('site-nav', class extends HTMLElement {
  connectedCallback() {
    this.replaceWith(siteNavTemplate.content.cloneNode(true));
  }
});
