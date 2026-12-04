// Datos que se muestran al ampliar cada proyecto: título, imagen, descripción y tecnologías.
// Las claves coinciden con el valor data-project de cada carta en el HTML.
const proyectos = {
  sonido: {
    titulo: "Turnero para un equipo de sonido",
    imagen: "img/3_turnero_equipo_de_sonido.png",
    descripcion: "Es una aplicación web utilizando Python y Streamlit, pensada para organizar y gestionar los turnos relacionados con el uso de equipos de sonido. El proyecto busca facilitar la organización, mejorar el control de los turnos y ofrecer una interfaz sencilla e intuitiva para los usuarios.",
    tecnologias: ["Python", "Streamlit", "Conda (entorno de desarrollo)"]
  },
  fintech: {
    titulo: "Fintech ARBA",
    imagen: "img/4_fintech_arba.png",
    descripcion: "Es un sistema que simula un ecosistema fintech relacionado con ARBA, permitiendo gestionar usuarios y realizar operaciones mediante una plataforma digital. Incluye autenticación, administración de usuarios y funcionalidades propias de un servicio financiero simulado.",
    tecnologias: ["Node.js", "JavaScript", "HTML", "CSS y JSON"]
  },
  soporte: {
    titulo: "Soporte técnico",
    imagen: "img/2_soporte_tecnico_hd.png",
    descripcion: "Es una página web para un negocio de reparación de celulares, computadoras y televisores, con venta de accesorios y repuestos. Incluye una sección de servicios, presentación del negocio, formulario de contacto, mapa de ubicación y acceso a WhatsApp.",
    tecnologias: ["HTML5", "CSS3", "JavaScript"]
  },
  lavadero: {
    titulo: "Turnero de lavadero de autos",
    imagen: "img/1_lavadero_luque.png",
    descripcion: "Es una aplicación web para un lavadero de autos, que permite gestionar turnos, clientes, vehículos y tipos de lavado, organizando el trabajo del negocio. Incluye la gestión del lavadero y facilita la administración de turnos y servicios.",
    tecnologias: ["Python", "FastAPI", "MongoDB", "HTML y CSS"]
  }
};

// Guarda referencias a elementos HTML que JavaScript necesita actualizar.
const secciones = document.querySelectorAll(".view");
const botonesSeccion = document.querySelectorAll(".nav-button");
const menu = document.querySelector("#mobile-menu");
const botonMenu = document.querySelector("#menu-toggle");
const oscurecedor = document.querySelector("#page-shade");
const detalle = document.querySelector("#project-detail");
const fondoDetalle = document.querySelector("#project-backdrop");

// Muestra una sola sección y actualiza el botón resaltado.
function cambiarSeccion(nombre) {
  // Deja visible la sección pedida y oculta las otras dos.
  secciones.forEach((seccion) => {
    const activa = seccion.id === nombre;
    seccion.hidden = !activa;
    seccion.classList.toggle("is-visible", activa);
  });

  // Resalta el botón que representa la sección actualmente visible.
  botonesSeccion.forEach((boton) => {
    boton.classList.toggle("is-active", boton.dataset.section === nombre);
  });

  // Al cambiar de sección también se cierran el menú y el detalle.
  cerrarMenu();
  cerrarDetalle();
}

function abrirMenu() {
  // Muestra el panel móvil y actualiza su estado accesible.
  menu.classList.add("is-open");
  menu.setAttribute("aria-hidden", "false");
  botonMenu.setAttribute("aria-expanded", "true");
  botonMenu.setAttribute("aria-label", "Cerrar menú");
  oscurecedor.classList.add("is-visible");
}

function cerrarMenu() {
  // Esconde el panel, restablece el botón y quita la capa oscura.
  menu.classList.remove("is-open");
  menu.setAttribute("aria-hidden", "true");
  botonMenu.setAttribute("aria-expanded", "false");
  botonMenu.setAttribute("aria-label", "Abrir menú");
  oscurecedor.classList.remove("is-visible");
}

function abrirDetalle(clave) {
  // Busca el proyecto asociado a la carta que se tocó.
  const proyecto = proyectos[clave];
  // Si la clave no corresponde a un proyecto, termina sin hacer cambios.
  if (!proyecto) return;

  // Completa el título, la imagen y la descripción del panel de detalle.
  document.querySelector("#detail-title").textContent = proyecto.titulo;
  const imagen = document.querySelector("#detail-image");
  imagen.src = proyecto.imagen;
  imagen.alt = `Captura de ${proyecto.titulo}`;
  document.querySelector("#detail-description").textContent = proyecto.descripcion;

  // Vacía la lista anterior y agrega una viñeta por cada tecnología.
  const lista = document.querySelector("#detail-technologies");
  lista.replaceChildren();
  proyecto.tecnologias.forEach((tecnologia) => {
    const elemento = document.createElement("li");
    elemento.textContent = tecnologia;
    lista.append(elemento);
  });

  // Quita hidden para mostrar la tarjeta y el fondo oscuro.
  detalle.hidden = false;
  fondoDetalle.hidden = false;
  document.body.classList.add("detail-open");
}

function cerrarDetalle() {
  // Oculta la tarjeta ampliada y su fondo.
  detalle.hidden = true;
  fondoDetalle.hidden = true;
  document.body.classList.remove("detail-open");
}

// La hamburguesa alterna el estado del menú cada vez que se toca.
botonMenu.addEventListener("click", () => {
  menu.classList.contains("is-open") ? cerrarMenu() : abrirMenu();
});

// Conecta cada botón de navegación con la función que cambia de sección.
botonesSeccion.forEach((boton) => {
  boton.addEventListener("click", () => cambiarSeccion(boton.dataset.section));
});

// Tocar fuera del menú móvil lo cierra.
oscurecedor.addEventListener("click", cerrarMenu);

// Al tocar una carta, abre el detalle del proyecto indicado en data-project.
document.querySelectorAll(".project-card").forEach((carta) => {
  carta.addEventListener("click", () => abrirDetalle(carta.dataset.project));
});

// Tocar fuera de la tarjeta de detalle la cierra.
fondoDetalle.addEventListener("click", cerrarDetalle);

// Escape cierra lo que esté abierto para facilitar la navegación con teclado.
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    cerrarMenu();
    cerrarDetalle();
  }
});
