// Funcionalidad del mapa interactivo
document.querySelectorAll(".municipio").forEach((municipio) => {
  municipio.addEventListener("click", function () {
    const nombre = this.dataset.municipio;
    console.log("Municipio clickeado:", nombre);
    mostrarInfoMunicipio(nombre);
    // quiero que cuando se de clic en un municipio, se centre el mapa de este municipio en el svg
    const mapContainer = document.querySelector(".map-svg");
    // Si no existe el contenedor, evitar errores
    if (!mapContainer) return;

    // Preparar el contenedor SVG para evitar recortes al transformar
    // (asegurar overflow visible y origen correcto para transformaciones)
    mapContainer.style.overflow = "visible";
    mapContainer.style.transformBox = "fill-box";
    mapContainer.style.transformOrigin = "center center";
    mapContainer.style.willChange = "transform";

    // Resetear escalados anteriores en los municipios
    document.querySelectorAll(".municipio").forEach((m) => {
      m.style.transition = "transform 0.2s ease";
      m.style.transform = "scale(1)";
      m.style.transformBox = "fill-box";
      m.style.transformOrigin = "center";
    });

    // Traer el elemento clickeado al frente
    if (this.parentNode) this.parentNode.appendChild(this);

    // Calcular centro en coordenadas de pantalla y desplazar el SVG para centrarlo
    const svgRect = mapContainer.getBoundingClientRect();
    const elRect = this.getBoundingClientRect();
    const elCenterX = elRect.left + elRect.width / 2;
    const elCenterY = elRect.top + elRect.height / 2;
    const svgCenterX = svgRect.left + svgRect.width / 2;
    const svgCenterY = svgRect.top + svgRect.height / 2;
    const translateX = svgCenterX - elCenterX;
    const translateY = svgCenterY - elCenterY;

    // Aplicar transición y desplazamiento al contenedor SVG de forma segura (RAF evita saltos)
    mapContainer.style.transition = "transform 0.5s ease";
    requestAnimationFrame(() => {
      mapContainer.style.transform = `translate(${translateX}px, ${translateY}px)`;
    });

    // Escalar sólo el elemento clickeado y asegurarse de que la transformación use su propio centro
    const scaleFactor = 2; // ajusta cuánto se agranda el municipio
    this.style.transformBox = "fill-box";
    this.style.transformOrigin = "center";
    this.style.transition = "transform 0.3s ease";
    // Aplicar scale después de un frame para que la traducción y el escalado no compitan visualmente
    requestAnimationFrame(() => {
      this.style.transform = `scale(${scaleFactor})`;
    });

    // Remover clase activa de todos
    document
      .querySelectorAll(".municipio")
      .forEach((m) => m.classList.remove("active"));
    // Agregar clase activa al clickeado
    this.classList.add("active");

    // Añadir un listener global (una sola vez) que restaure el mapa si se hace clic fuera de un municipio
    if (!mapContainer.dataset.outsideListenerAdded) {
      const restoreMap = () => {
        // Restaurar transform del contenedor
        mapContainer.style.transition = "transform 0.5s ease";
        mapContainer.style.transform = "";

        // Restaurar cada municipio
        document.querySelectorAll(".municipio").forEach((m) => {
          m.style.transition = "transform 0.2s ease";
          m.style.transform = "scale(1)";
          m.classList.remove("active");
        });
      };

      const onDocClick = (e) => {
        // Si el click es sobre un municipio, no restaurar
        if (e.target.closest(".municipio")) return;
        // Si el click está dentro del SVG pero no en un municipio, también restaurar
        // (la condición anterior ya permite eso)
        restoreMap();
      };

      document.addEventListener("click", onDocClick);
      mapContainer.dataset.outsideListenerAdded = "true";
    }
  });

  municipio.addEventListener("mouseenter", () => {
    const parent = municipio.parentNode;
    parent.removeChild(municipio);
    parent.appendChild(municipio);
  });
});

function mostrarInfoMunicipio(municipio) {
  const info = {
    pasto: {
      nombre: "San Juan de Pasto",
      descripcion:
        "Capital del departamento, conocida por su Carnaval de Negros y Blancos, Patrimonio de la Humanidad.",
      atractivos: [
        "Carnaval de Negros y Blancos",
        "Laguna de La Cocha",
        "Centro Histórico",
        "Volcán Galeras",
      ],
      hoteles: 45,
      restaurantes: 120,
    },
    ipiales: {
      nombre: "Ipiales",
      descripcion:
        "Ciudad fronteriza famosa por el Santuario de Las Lajas, una de las iglesias más hermosas del mundo.",
      atractivos: ["Santuario de Las Lajas", "Rumichaca", "Centro Histórico"],
      hoteles: 25,
      restaurantes: 50,
    },
    tumaco: {
      nombre: "Tumaco",
      descripcion:
        "Perla del Pacífico, paraíso de playas, cultura afrodescendiente y exquisita gastronomía.",
      atractivos: [
        "Playas de Tumaco",
        "Bocagrande",
        "Isla del Morro",
        "Gastronomía del Pacífico",
      ],
      hoteles: 18,
      restaurantes: 40,
    },
    tuquerres: {
      nombre: "Túquerres",
      descripcion: "Tierra del Volcán Azufral y su impresionante Laguna Verde.",
      atractivos: ["Volcán Azufral", "Laguna Verde", "Aguas termales"],
      hoteles: 10,
      restaurantes: 25,
    },
    "la-union": {
      nombre: "La Unión",
      descripcion:
        "Municipio cafetero con hermosos paisajes y tradición agrícola.",
      atractivos: ["Rutas cafeteras", "Miradores naturales", "Artesanías"],
      hoteles: 8,
      restaurantes: 15,
    },
    barbacoas: {
      nombre: "Barbacoas",
      descripcion:
        "Ciudad histórica en la zona del Pacífico, con rica tradición minera y cultural.",
      atractivos: ["Centro Histórico", "Minas de oro", "Arquitectura colonial"],
      hoteles: 5,
      restaurantes: 12,
    },
    ricaurte: {
      nombre: "Ricaurte",
      descripcion:
        "Conocido por su producción agrícola y hermosos paisajes naturales.",
      atractivos: [
        "Paisajes naturales",
        "Cultura agrícola",
        "Festividades locales",
      ],
      hoteles: 6,
      restaurantes: 10,
    },
    sandona: {
      nombre: "Sandoná",
      descripcion:
        "Famoso por su producción de café y su entorno montañoso ideal para el ecoturismo.",
      atractivos: ["Rutas de café", "Senderismo", "Cascadas naturales"],
      hoteles: 7,
      restaurantes: 14,
    },
    "el-charco": {
      nombre: "El Charco",
      descripcion:
        "Municipio costero con playas vírgenes y rica biodiversidad marina.",
      atractivos: [
        "Playas vírgenes",
        "Biodiversidad marina",
        "Pesca artesanal",
      ],
      hoteles: 4,
      restaurantes: 9,
    },
    taminango: {
      nombre: "Taminango",
      descripcion:
        "Conocido por su producción agrícola y su cultura tradicional.",
      atractivos: ["Cultivos de café", "Senderos ecológicos", "Cascadas"],
      hoteles: 5,
      restaurantes: 10,
    },
    "el-tambo": {
      nombre: "El Tambo",
      descripcion:
        "Municipio con una rica tradición agrícola y hermosos paisajes naturales.",
      atractivos: [
        "Cultivos de caña de azúcar",
        "Senderos ecológicos",
        "Miradores",
      ],
      hoteles: 5,
      restaurantes: 10,
    },
    Samaniego: {
      nombre: "Samaniego",
      descripcion:
        "Famoso por su producción de café y su entorno montañoso ideal para el ecoturismo.",
      atractivos: ["Cultivos de café", "Senderos ecológicos", "Miradores"],
      hoteles: 5,
      restaurantes: 10,
    },
    "el-tablon": {
      nombre: "El Tablón",
      descripcion:
        "Municipio con una rica tradición cafetera y paisajes montañosos.",
      atractivos: ["Cultivos de café", "Senderos ecológicos", "Miradores"],
      hoteles: 5,
      restaurantes: 10,
    },
  };

  const datos = info[municipio];
  const mapInfo = document.getElementById("mapInfo");

  if (datos) {
    mapInfo.innerHTML = `
                    <h3>${datos.nombre}</h3>
                    <p>${datos.descripcion}</p>
                    <h4>Atractivos principales:</h4>
                    <ul>
                        ${datos.atractivos.map((a) => `<li>${a}</li>`).join("")}
                    </ul>
                    <div class="info-stats">
                        <span>🏨 ${datos.hoteles} Hoteles</span>
                        <span>🍽️ ${datos.restaurantes}+ Restaurantes</span>
                    </div>
                    <button class="btn-explorar">Ver más detalles</button>
                `;
  }
}

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// eliminar el .nav-menu cuando se ejecuta en pantallas pequeñas
window.addEventListener("resize", () => {
  const navMenu = document.querySelector(".nav-menu");
  if (window.innerWidth < 768) {
    navMenu.style.display = "none";
  } else {
    navMenu.style.display = "flex";
  }
});

// Inicializar el estado correcto del menú al cargar
window.addEventListener("load", () => {
  const navMenu = document.querySelector(".nav-menu");
  if (window.innerWidth < 768) {
    navMenu.style.display = "none";
  } else {
    navMenu.style.display = "flex";
  }
});
