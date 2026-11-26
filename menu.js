const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navegacion');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    toggle.setAttribute('aria-expanded', String(abierto));
  });
}
