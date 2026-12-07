// Mejora progresiva: la navegación y el contenido funcionan sin JavaScript.
document.documentElement.classList.add('js');

// Menú desplegable en pantallas estrechas.
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

if (menu && nav) {
  menu.hidden = false;
  menu.addEventListener('click', () => {
    const abierto = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(abierto));
    nav.classList.toggle('open', abierto);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
    }
  });
}

// Formulario de cita: solo se activa si hay JavaScript, porque sin envío
// real no debe poder mandarse nada por la URL.
const formulario = document.querySelector('#cita-form');

if (formulario) {
  formulario.querySelector('button[type=submit]').disabled = false;

  // La fecha preferida no puede ser anterior a hoy.
  const fecha = document.querySelector('#fecha');
  const hoy = new Date();
  hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
  fecha.min = hoy.toISOString().slice(0, 10);

  // Si se llega desde una especialidad concreta, viene preseleccionada.
  const elegida = new URLSearchParams(location.search).get('especialidad');
  const select = document.querySelector('#especialidad');
  if ([...select.options].some(o => o.value === elegida)) {
    select.value = elegida;
  }

  formulario.addEventListener('submit', e => {
    e.preventDefault();
    const resultado = document.querySelector('#resultado');
    resultado.textContent = 'Prueba completada. Los campos son válidos, pero no se ha enviado ni reservado ninguna cita.';
    resultado.focus();
  });
}
