async function copyText(text, button, successLabel) {
  const original = button.textContent;
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = successLabel;
    status.textContent = successLabel;
    window.setTimeout(() => { button.textContent = original; }, 2200);
  } catch {
    status.textContent = 'Copy is unavailable. Please select and copy the text directly.';
    button.textContent = 'Select text to copy';
    const target = button.closest('details')?.querySelector('pre') || document.querySelector('.contact-email');
    if (target) {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    window.setTimeout(() => { button.textContent = original; }, 3500);
  }
}

document.querySelector('.copy-email').addEventListener('click', event => {
  const button = event.currentTarget;
  copyText(button.dataset.email, button, 'Email copied');
});

document.querySelectorAll('.copy-citation').forEach(button => {
  button.addEventListener('click', () => {
    copyText(button.closest('details').querySelector('pre').textContent, button, 'Citation copied');
  });
});

const figureDialog = document.querySelector('.figure-dialog');
const figureImage = figureDialog.querySelector('.figure-dialog-image');
const figureCaption = figureDialog.querySelector('#figure-dialog-caption');
document.querySelectorAll('[data-figure]').forEach(button => {
  button.addEventListener('click', () => {
    figureImage.src = button.dataset.figure;
    figureImage.alt = button.querySelector('img').alt;
    figureCaption.textContent = button.dataset.caption;
    figureDialog.showModal();
  });
});
figureDialog.querySelector('.close-figure').addEventListener('click', () => figureDialog.close());
figureDialog.addEventListener('click', event => {
  if (event.target !== figureDialog) return;
  const bounds = figureDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) figureDialog.close();
});

const navigationLinks = [...document.querySelectorAll('nav a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach(link => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-10% 0px -50% 0px' });
  document.querySelectorAll('main > section').forEach(section => observer.observe(section));
}
