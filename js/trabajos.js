/* Contenido de la página. Para sumar un trabajo, agregá un objeto acá; las fotos van en img/. */

const TRABAJOS = [
  {
    id: 'p10', rubro: 'Piscinas', titulo: 'Piscina y deck de madera',
    resumen: 'Piscina, lajas y deck renovados en un solo trabajo.',
    descripcion: 'No fue solo la piscina: también se arregló el deck de madera que la rodea. La piscina tenía el agua verde y las lajas del borde grises y gastadas; el deck, tablas sueltas, rotas y faltantes. Se renovó la piscina completa, se pintaron las lajas con pintura atérmica, se repusieron las tablas del deck y se le dio una terminación nueva a la madera.',
    tareas: ['Vaciado y limpieza de la piscina', 'Pintura completa de la piscina', 'Lajas pintadas con pintura atérmica', 'Reparación del deck y reposición de tablas', 'Terminación de la madera del deck'],
    material: 'Piscina de material y deck de madera', zona: 'La Plata, Provincia de Buenos Aires', duracion: '5 días',
    portada: 'pdeck-despues-pileta.webp',
    vistas: [
      { label: 'Piscina', alt: 'vista de la piscina', antes: 'pdeck-antes-pileta.webp', despues: 'pdeck-despues-pileta.webp' },
      { label: 'Deck', alt: 'vista del deck', antes: 'pdeck-antes-deck.webp', despues: 'pdeck-despues-deck.webp' }
    ],
    galeria: [
      { label: 'Antes · piscina', src: 'pdeck-antes-pileta.webp' },
      { label: 'Antes · deck', src: 'pdeck-antes-deck.webp' },
      { label: 'Después · deck', src: 'pdeck-despues-deck.webp' },
      { label: 'Después · piscina', src: 'pdeck-despues-pileta.webp' },
      { label: 'Después · desde el deck', src: 'pdeck-despues-noche.webp' }
    ]
  },
  {
    id: 'p1', rubro: 'Piscinas', titulo: 'Renovación de piscina',
    resumen: 'De agua verde a lista para la temporada.',
    descripcion: 'La piscina llevaba tiempo sin mantenimiento: agua verde, revestimiento manchado y gastado. Se vació, se limpió a fondo y se renovó la pintura completa, escalones incluidos.',
    tareas: ['Vaciado y limpieza a fondo', 'Preparación de superficies', 'Pintura completa con pintura para piscinas', 'Llenado y puesta a punto'],
    material: 'Mampostería (piscina de material)', zona: 'La Plata, Provincia de Buenos Aires', duracion: '4 días',
    portada: 'pileta-despues-agua.webp',
    vistas: [
      { label: 'Con agua', alt: 'con agua', antes: 'pileta-antes-agua.webp', despues: 'pileta-despues-agua.webp' },
      { label: 'Sin agua', alt: 'sin agua', antes: 'pileta-antes-seca.webp', despues: 'pileta-despues-seca.webp' }
    ],
    galeria: [
      { label: 'Antes · con agua', src: 'pileta-antes-agua.webp' },
      { label: 'Antes · sin agua', src: 'pileta-antes-seca.webp' },
      { label: 'Después · sin agua', src: 'pileta-despues-seca.webp' },
      { label: 'Después · con agua', src: 'pileta-despues-agua.webp' }
    ]
  },
  {
    id: 'p2', rubro: 'Piscinas', titulo: 'Piscina de fibra de vidrio',
    resumen: 'Terminación nueva y cambio de color.',
    descripcion: 'Piscina de fibra de vidrio con agua verde, manchas y la superficie opaca. Se vació, se limpió y se renovó la terminación, pasando del celeste original a un color crema.',
    tareas: ['Vaciado y limpieza', 'Lijado y preparación de la fibra', 'Nueva terminación color crema', 'Escalera y bordes incluidos'],
    material: 'Fibra de vidrio', zona: 'Los Molles, San Luis', duracion: '5 días',
    portada: 'fibra-despues-frente.webp',
    vistas: [
      { label: 'Frente', alt: 'vista de frente', antes: 'fibra-antes-frente.webp', despues: 'fibra-despues-frente.webp' },
      { label: 'Escalera', alt: 'vista de la escalera', antes: 'fibra-antes-escalera.webp', despues: 'fibra-despues-escalera.webp' },
      { label: 'Con agua', alt: 'antes con agua, después vacía', antes: 'fibra-antes-agua.webp', despues: 'fibra-despues-frente.webp' }
    ],
    galeria: [
      { label: 'Antes · con agua', src: 'fibra-antes-agua.webp' },
      { label: 'Antes · frente', src: 'fibra-antes-frente.webp' },
      { label: 'Antes · escalera', src: 'fibra-antes-escalera.webp' },
      { label: 'Después · frente', src: 'fibra-despues-frente.webp' },
      { label: 'Después · escalera', src: 'fibra-despues-escalera.webp' }
    ]
  },
  {
    id: 'p3', rubro: 'Piscinas', titulo: 'Piscina en las sierras',
    resumen: 'Del abandono a un celeste nuevo.',
    descripcion: 'Piscina de fibra de vidrio que llevaba tiempo sin uso: agua estancada, algas, manchas y la pintura vieja descascarada. Se vació, se limpió a fondo y se pintó completa en celeste, escalones incluidos.',
    tareas: ['Vaciado y limpieza a fondo', 'Eliminación de algas y manchas', 'Preparación de superficies', 'Pintura completa en celeste, escalones incluidos'],
    material: 'Fibra de vidrio', zona: 'Los Molles, San Luis', duracion: '3 días',
    portada: 'sierra-despues.webp',
    vistas: [
      { label: 'Sin agua', alt: 'sin agua', antes: 'sierra-antes-seca.webp', despues: 'sierra-despues.webp' },
      { label: 'Con agua', alt: 'antes con agua, después vacía', antes: 'sierra-antes-agua.webp', despues: 'sierra-despues-escalera.webp' }
    ],
    galeria: [
      { label: 'Antes · el lugar', src: 'sierra-entorno.webp' },
      { label: 'Antes · con agua', src: 'sierra-antes-agua.webp' },
      { label: 'Antes · sin agua', src: 'sierra-antes-seca.webp' },
      { label: 'Después · vista general', src: 'sierra-despues.webp' },
      { label: 'Después · escalera', src: 'sierra-despues-escalera.webp' }
    ]
  },
  {
    id: 'p6', rubro: 'Losas y Terrazas', titulo: 'Impermeabilización de losa',
    resumen: 'Membrana nueva y techo blanco, listo para las lluvias.',
    descripcion: 'Losa con la membrana vieja gastada, despegada en las cargas y con manchas de humedad. Se levantó la membrana dañada, se colocó membrana nueva con soplete y se terminó con pintura impermeabilizante blanca en la losa y las cargas.',
    tareas: ['Retiro de la membrana dañada', 'Colocación de membrana nueva con soplete', 'Sellado de uniones y cargas', 'Pintura impermeabilizante blanca'],
    material: 'Losa de hormigón con membrana asfáltica', zona: 'La Plata, Provincia de Buenos Aires', duracion: '3 días',
    portada: 'losa-despues-carga.webp',
    vistas: [
      { label: 'Antes / Después', alt: 'misma carga, antes y después', antes: 'losa-antes.webp', despues: 'losa-despues-carga.webp' }
    ],
    galeria: [
      { label: 'Antes · membrana gastada', src: 'losa-antes.webp' },
      { label: 'Antes · membrana vieja despegada en la carga', src: 'losa-proceso-retiro.webp' },
      { label: 'Después · cargas terminadas', src: 'losa-despues-esquina.webp' },
      { label: 'Después · misma carga del antes', src: 'losa-despues-carga.webp' },
      { label: 'Video · recorrida del trabajo terminado', src: 'losa-video.mp4', video: true, poster: 'losa-video-poster.webp' }
    ]
  },
  {
    id: 'p9', rubro: 'Pintura', titulo: 'Pintura interior',
    resumen: 'Paredes sanas y parejas, sin rastros de humedad.',
    descripcion: 'Ambiente interior con paredes manchadas por humedad, pintura descascarada y revoque saltado. Se rasquetearon y repararon las zonas dañadas, se emparejó con enduido y se pintó en gris, con pisos y aberturas protegidos.',
    tareas: ['Rasqueteado de la pintura floja', 'Reparación de revoque y enduido', 'Protección de pisos, aberturas y muebles', 'Pintura látex en gris'],
    material: 'Pared de mampostería revocada', zona: 'Villa Castells, Provincia de Buenos Aires', duracion: '3 días',
    portada: 'int-despues-ventanal.webp',
    vistas: [
      { label: 'Pared', alt: 'pared principal', antes: 'int-antes-pared.webp', despues: 'int-despues-pared.webp' },
      { label: 'Ventanal', alt: 'pared del ventanal', antes: 'int-antes-ventanal.webp', despues: 'int-despues-ventanal.webp' }
    ],
    galeria: [
      { label: 'Antes · pared con humedad y pintura saltada', src: 'int-antes-pared.webp' },
      { label: 'Antes · pared del ventanal', src: 'int-antes-ventanal.webp' },
      { label: 'Antes · muebles y aberturas protegidos con nylon', src: 'int-antes-proteccion.webp' },
      { label: 'Después · pared principal', src: 'int-despues-pared.webp' },
      { label: 'Después · ambiente terminado', src: 'int-despues-ventanal.webp' }
    ]
  },
  {
    id: 'p4', rubro: 'Aberturas', titulo: 'Portón y puerta de hierro',
    resumen: 'De gastado y manchado a negro brillante.',
    descripcion: 'Portón de chapa y puerta peatonal con la pintura gastada y llena de manchas. Se lijó y limpió todo, se protegieron los muros y el frente, y se pintó en negro brillante, marcos incluidos.',
    tareas: ['Lijado y limpieza de la chapa', 'Protección de muros y frente', 'Pintura negra brillante', 'Portón, puerta peatonal y marcos'],
    material: 'Chapa de hierro', zona: 'Villa Castells, Provincia de Buenos Aires', duracion: '3 días',
    portada: 'porton-despues-frente.webp',
    vistas: [
      { label: 'Frente', alt: 'vista de frente', antes: 'porton-antes-frente.webp', despues: 'porton-despues-frente.webp' },
      { label: 'Interior', alt: 'vista desde adentro', antes: 'porton-antes-interior.webp', despues: 'porton-despues-interior.webp' },
      { label: 'Puerta', alt: 'puerta peatonal', antes: 'porton-antes-puerta.webp', despues: 'porton-despues-lateral.webp' }
    ],
    galeria: [
      { label: 'Antes · frente', src: 'porton-antes-frente.webp' },
      { label: 'Antes · interior', src: 'porton-antes-interior.webp' },
      { label: 'Antes · puerta, con el frente protegido', src: 'porton-antes-puerta.webp' },
      { label: 'Después · frente', src: 'porton-despues-frente.webp' },
      { label: 'Después · interior', src: 'porton-despues-interior.webp' },
      { label: 'Después · lateral', src: 'porton-despues-lateral.webp' }
    ]
  },
  {
    id: 'p5', rubro: 'Aberturas', titulo: 'Cortina metálica de local',
    resumen: 'Chau grafiti: cortina como nueva.',
    descripcion: 'Cortina de enrollar de un local comercial con grafiti y la pintura vieja gastada. Se limpió, se protegió todo el frente y se pintó a soplete, rejilla de ventilación incluida.',
    tareas: ['Limpieza y eliminación del grafiti', 'Protección del frente', 'Pintura a soplete', 'Cortina, rejilla y puerta'],
    material: 'Chapa metálica (cortina de enrollar)', zona: 'José Hernández, Provincia de Buenos Aires', duracion: '3 días',
    portada: 'cortina-despues-frente.webp',
    vistas: [
      { label: 'Frente', alt: 'vista de frente', antes: 'cortina-antes-frente.webp', despues: 'cortina-despues-frente.webp' },
      { label: 'Detalle', alt: 'detalle de la terminación', antes: 'cortina-antes-grafiti.webp', despues: 'cortina-despues-detalle.webp' }
    ],
    galeria: [
      { label: 'Antes · con grafiti', src: 'cortina-antes-grafiti.webp' },
      { label: 'Antes · frente protegido', src: 'cortina-antes-frente.webp' },
      { label: 'Después · frente', src: 'cortina-despues-frente.webp' },
      { label: 'Después · detalle de la terminación', src: 'cortina-despues-detalle.webp' }
    ]
  },
  {
    id: 'p7', rubro: 'Mobiliario', titulo: 'Juego de jardín renovado',
    resumen: 'De gris gastado a azul petróleo.',
    descripcion: 'Juego de jardín de plástico símil ratán, con el color gris gastado y opaco por el sol. Se limpió, se protegió el entorno y se pintó completo en azul, sillones, reposeras y mesa incluidos.',
    tareas: ['Limpieza y desengrase', 'Protección del piso y el entorno', 'Pintura para plástico en azul', 'Sillones, sillón doble, mesa y reposeras'],
    material: 'Plástico símil ratán', zona: 'La Plata, Provincia de Buenos Aires', duracion: '2 días',
    portada: 'mob-despues-juego.webp',
    vistas: [
      { label: 'Juego completo', alt: 'juego completo', antes: 'mob-antes-juego.webp', despues: 'mob-despues-juego.webp' },
      { label: 'Sillón', alt: 'sillón de dos cuerpos', antes: 'mob-antes-sillon.webp', despues: 'mob-despues-jardin.webp' }
    ],
    galeria: [
      { label: 'Antes · juego completo', src: 'mob-antes-juego.webp' },
      { label: 'Antes · sillón', src: 'mob-antes-sillon.webp' },
      { label: 'Después · juego completo', src: 'mob-despues-juego.webp' },
      { label: 'Después · en el jardín', src: 'mob-despues-jardin.webp' }
    ]
  },
  {
    id: 'p8', rubro: 'Mobiliario', titulo: 'Mesa y bancos de madera',
    resumen: 'Madera recuperada, terminación oscura y brillante.',
    descripcion: 'Mesa y bancos de exterior con la terminación vieja gastada y la madera opaca por la intemperie. Se lijó todo hasta la madera y se le dio una terminación nueva en tono oscuro, pensada para estar al aire libre.',
    tareas: ['Lijado completo hasta la madera', 'Limpieza y preparación', 'Teñido en tono oscuro', 'Terminación protectora para exterior'],
    material: 'Madera', zona: 'La Plata, Provincia de Buenos Aires', duracion: '5 días',
    portada: 'madera-despues-mesa.webp',
    vistas: [
      { label: 'Mesa', alt: 'mesa', antes: 'madera-antes-mesa.webp', despues: 'madera-despues-mesa.webp' },
      { label: 'Bancos', alt: 'bancos', antes: 'madera-antes-bancos.webp', despues: 'madera-despues-bancos.webp' }
    ],
    galeria: [
      { label: 'Antes · mesa lijada', src: 'madera-antes-mesa.webp' },
      { label: 'Antes · bancos', src: 'madera-antes-bancos.webp' },
      { label: 'Después · mesa', src: 'madera-despues-mesa.webp' },
      { label: 'Después · bancos', src: 'madera-despues-bancos.webp' }
    ]
  }
];

/* Orden del slideshow de la portada (el primero también está escrito en index.html). */
const HERO = ['p10', 'p1', 'p4', 'p9', 'p3', 'p8', 'p5', 'p2', 'p7', 'p6'];
