(() => {
  const link = document.getElementById('mary-link');
  const overlay = document.getElementById('transition');
  if (!link || !overlay) return;

  let transitioning = false;
  link.addEventListener('click', (event) => {
    event.preventDefault();
    if (transitioning) return;
    transitioning = true;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 1350);
  });
})();