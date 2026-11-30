// ============ Inicio: banners, resumen de servicios y estilo del menú ============
const BANNERS_INICIO = [
  {
    clase: 'banner-cielo',
    texto: 'Confía el cuidado de tu mascota a nuestro equipo de veterinarios',
    foto: 'img/banner.jpg',
  },
  {
    clase: 'banner-azul',
    texto: 'Vacunas, desparasitantes y chequeos al día para su bienestar',
    imagen: '💉🐾',
  },
];

const SERVICIOS_INICIO = [
  { nombre: 'Consultas', icono: '🩺', texto: 'Revisión general y diagnóstico para conocer la salud de tu mascota.' },
  { nombre: 'Vacunas', icono: '💉', texto: 'Esquema de vacunación al día para protegerla de enfermedades.' },
  { nombre: 'Desparasitantes', icono: '💊', texto: 'Control de parásitos internos y externos para su bienestar.' },
  { nombre: 'Profilaxis dental', icono: '🦷', texto: 'Limpieza dental profesional para una boca sana.' },
  { nombre: 'Esterilizaciones', icono: '✂️', texto: 'Cirugía segura para el control reproductivo y su salud.' },
];

// Íconos de línea del menú (Tabler Icons)
const ICONOS_MENU = {
  inicio: 'home',
  clientes: 'users',
  mascotas: 'paw',
  citas: 'calendar',
  consultas: 'stethoscope',
  'servicio:Vacunas': 'vaccine',
  'servicio:Desparasitantes': 'pill',
  'servicio:Profilaxis dental': 'dental',
  'servicio:Esterilizaciones': 'scissors',
  reportes: 'chart-bar',
};

// Carrusel sencillo: una fila que se desplaza con las flechas
function crearCarrusel() {
  const caja = el('div', '', 'carrusel');
  const pista = el('div', '', 'carrusel-pista');

  const mover = (sentido) => {
    const primero = pista.firstElementChild;
    if (!primero) return;
    pista.scrollBy({ left: sentido * (primero.offsetWidth + 16), behavior: 'smooth' });
  };

  const flecha = (texto, clase, sentido, nombre) => {
    const boton = el('button', texto, `carrusel-flecha ${clase}`);
    boton.type = 'button';
    boton.setAttribute('aria-label', nombre);
    boton.addEventListener('click', () => mover(sentido));
    return boton;
  };

  caja.append(pista, flecha('‹', 'izq', -1, 'Anterior'), flecha('›', 'der', 1, 'Siguiente'));
  return { caja, pista };
}

function dibujarInicioServicios() {
  const contenedor = $('inicio-servicios');
  contenedor.replaceChildren();

  // Banners
  const banners = crearCarrusel();
  banners.caja.classList.add('inicio-banners');
  BANNERS_INICIO.forEach((b) => {
    const banner = el('div', '', `banner ${b.clase}`);
    banner.append(el('p', b.texto, 'banner-texto'));

    if (b.foto) {
      const foto = document.createElement('img');
      foto.src = b.foto;
      foto.alt = 'Un perro y un gato';
      foto.className = 'banner-foto';
      foto.addEventListener('error', () => foto.remove()); // si falta la imagen, el banner igual se ve bien
      banner.append(foto);
    } else if (b.imagen) {
      banner.append(el('span', b.imagen, 'banner-imagen'));
    }

    banners.pista.append(banner);
  });

  // Título de la sección
  const titulo = el('div', '', 'inicio-titulo');
  titulo.append(
    el('h2', 'Nuestros servicios', 'servicios-titulo'),
    el('p', 'Atención profesional para cada etapa de la vida de tu mascota', 'servicios-sub')
  );

  // Tarjetas de servicios
  const servicios = crearCarrusel();
  servicios.caja.classList.add('inicio-lista');
  SERVICIOS_INICIO.forEach((s) => {
    const tarjeta = document.createElement('button');
    tarjeta.type = 'button';
    tarjeta.className = 'servicio-tarjeta';
    tarjeta.append(el('span', s.icono, 'icono'), el('span', s.nombre, 'titulo'), el('span', s.texto, 'texto'));

    // Consultas abre su pantalla; los demás abren la lista de citas de ese servicio
    tarjeta.addEventListener('click', () => {
      if (s.nombre === 'Consultas') cambiarVista('consultas');
      else cambiarVista('citas', s.nombre);
    });
    servicios.pista.append(tarjeta);
  });

  contenedor.append(banners.caja, titulo, servicios.caja);
}

// Título del menú, nombre de la primera opción e íconos de línea
function aplicarEstiloMenu() {
  const marca = document.querySelector('.marca');
  if (marca) {
    marca.replaceChildren(el('span', '', 'ti ti-paw'), document.createTextNode(' Nuestros Servicios'));
  }

  const inicio = document.querySelector('#menu button[data-vista="inicio"]');
  if (inicio && inicio.lastElementChild) inicio.lastElementChild.textContent = 'Veterinaria';

  document.querySelectorAll('#menu button').forEach((boton) => {
    const nombre = ICONOS_MENU[boton.dataset.vista];
    const icono = boton.firstElementChild;
    if (nombre && icono) {
      icono.textContent = '';
      icono.className = `ti ti-${nombre}`;
    }
  });
}

dibujarInicioServicios();
aplicarEstiloMenu();

// Etiquetas pequeñas del menú (GENERAL, SERVICIOS, ADMINISTRACIÓN)
function agregarEtiquetasMenu() {
  [
    ['inicio', 'General'],
    ['servicio:Vacunas', 'Servicios'],
    ['reportes', 'Administración'],
  ].forEach(([vista, texto]) => {
    const boton = document.querySelector(`#menu button[data-vista="${vista}"]`);
    if (boton) boton.before(el('div', texto, 'menu-etiqueta'));
  });
}

agregarEtiquetasMenu();