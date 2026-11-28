// Optional analytics integration: no trackers are loaded by this starter.
// Only forward events to an existing consent-aware analytics integration.
document.querySelectorAll('[data-cta]').forEach(link => link.addEventListener('click', () => {
  document.dispatchEvent(new CustomEvent('escolhabox:cta', {detail:{position:link.dataset.cta}}));
}));
