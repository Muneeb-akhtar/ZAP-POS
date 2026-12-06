// Pressing a main button (Download, Free demo…) sends a quick bolt of light across it. Pure decoration, landing page only;
// nothing with "reduce motion". Styles: `.zapped` in the "Lightning" block of styles.css.
export function zapButtons() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('.btn-primary, .btn-glass')
    if (!b) return
    b.classList.remove('zapped')
    void b.offsetWidth   // restart the flash on a second press
    b.classList.add('zapped')
    setTimeout(() => b.classList.remove('zapped'), 800)
  })
}
