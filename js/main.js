'use strict';

(() => {
  const WA = 'https://wa.me/5492215550664';
  const $ = id => document.getElementById(id);
  const img = archivo => 'img/' + archivo;
  const chica = archivo => img(archivo.replace('.webp', '-600.webp')); // versión de 600 px para tarjetas y miniaturas
  const pad = n => String(n).padStart(2, '0');
  const porId = new Map(TRABAJOS.map(t => [t.id, t]));
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Portada: la primera foto viene en el HTML; cada una de las demás se baja recién antes de mostrarse. */
  const slides = $('slides');
  const puntos = $('puntos');
  const heroFotos = [slides.querySelector('img')];
  let hi = 0;

  HERO.forEach((id, j) => {
    puntos.append(document.createElement('span'));
    if (j === 0) return;
    const foto = document.createElement('img');
    foto.alt = porId.get(id).titulo + ', trabajo terminado';
    foto.decoding = 'async';
    foto.dataset.src = img(porId.get(id).portada);
    slides.insertBefore(foto, puntos);
    heroFotos.push(foto);
  });

  const cargar = foto => { if (foto.dataset.src) { foto.src = foto.dataset.src; delete foto.dataset.src; } };

  function heroMostrar(i) {
    hi = i;
    heroFotos.forEach((f, j) => f.classList.toggle('on', j === hi));
    [...puntos.children].forEach((p, j) => p.classList.toggle('on', j === hi));
    $('heroPos').textContent = pad(hi + 1) + ' / ' + pad(HERO.length);
    $('heroTitulo').textContent = porId.get(HERO[hi]).titulo;
    cargar(heroFotos[(hi + 1) % heroFotos.length]);
  }

  heroMostrar(0);
  if (!sinMovimiento) {
    setInterval(() => { if (!document.hidden) heroMostrar((hi + 1) % HERO.length); }, 5000);
  }
  $('heroVer').addEventListener('click', () => abrir(HERO[hi], 0));

  /* Tarjetas de trabajos: se arman una sola vez y el filtro solo las oculta o muestra. */
  const track = $('track');
  const molde = $('tpl-card').content.firstElementChild;

  function mostrarVista(card, t, i) {
    const v = t.vistas[i];
    for (const lado of ['antes', 'despues']) {
      const boton = card.querySelector(`[data-lado="${lado}"]`);
      const foto = boton.querySelector('img');
      boton.dataset.src = v[lado];
      foto.src = chica(v[lado]);
      foto.alt = `${t.titulo}, ${lado === 'antes' ? 'antes' : 'después'}, ${v.alt}`;
    }
    card.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v == i));
  }

  for (const t of TRABAJOS) {
    const card = molde.cloneNode(true);
    card.dataset.id = t.id;
    card.dataset.rubro = t.rubro;
    card.querySelector('.rubro').textContent = t.rubro;
    card.querySelector('.card-titulo').textContent = t.titulo;
    card.querySelector('.card-resumen').textContent = t.resumen;
    card.querySelector('.vistas').append(...t.vistas.map((v, j) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.v = j;
      b.textContent = v.label;
      return b;
    }));
    mostrarVista(card, t, 0);
    track.append(card);
  }

  track.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    const t = porId.get(card.dataset.id);
    const vista = e.target.closest('[data-v]');
    const foto = e.target.closest('[data-lado]');
    if (vista) mostrarVista(card, t, +vista.dataset.v);
    else if (foto) abrir(t.id, Math.max(0, t.galeria.findIndex(g => g.src === foto.dataset.src)));
    else if (e.target.closest('[data-completo]')) abrir(t.id, 0);
  });

  /* Filtro por servicio */
  const chips = [...$('chips').querySelectorAll('[data-c]')];

  function filtrar(cat) {
    chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.c === cat));
    for (const card of track.children) card.hidden = cat !== 'Todos' && card.dataset.rubro !== cat;
    track.scrollTo({ left: 0 });
  }

  $('chips').addEventListener('click', e => {
    const chip = e.target.closest('[data-c]');
    if (chip) filtrar(chip.dataset.c);
  });
  $('servicios-lista').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    filtrar(b.dataset.cat);
    $('trabajos').scrollIntoView();
  });

  /* Carrusel: avanza solo mientras está a la vista y nadie lo está usando. */
  const modal = $('modal');
  let enUso = false, enPantalla = false, retomar;

  function mover(dir) {
    const card = track.querySelector('.card:not([hidden])');
    const paso = card ? card.offsetWidth + 32 : track.clientWidth;
    const max = track.scrollWidth - track.clientWidth;
    const comportamiento = sinMovimiento ? 'auto' : 'smooth';
    if (dir > 0 && track.scrollLeft >= max - 8) track.scrollTo({ left: 0, behavior: comportamiento });
    else if (dir < 0 && track.scrollLeft <= 8) track.scrollTo({ left: max, behavior: comportamiento });
    else track.scrollBy({ left: dir * paso, behavior: comportamiento });
  }
  const pausar = () => { enUso = true; clearTimeout(retomar); };
  const reanudar = (ms = 0) => { clearTimeout(retomar); retomar = setTimeout(() => { enUso = false; }, ms); };

  if (!sinMovimiento) {
    new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; }).observe(track);
    setInterval(() => { if (enPantalla && !enUso && !modal.open && !document.hidden) mover(1); }, 3500);
  }
  track.addEventListener('mouseenter', pausar);
  track.addEventListener('mouseleave', () => reanudar());
  track.addEventListener('focusin', pausar);
  track.addEventListener('focusout', () => reanudar());
  track.addEventListener('touchstart', pausar, { passive: true });
  track.addEventListener('touchend', () => reanudar(5000));
  $('prev').addEventListener('click', () => { pausar(); mover(-1); reanudar(6000); });
  $('next').addEventListener('click', () => { pausar(); mover(1); reanudar(6000); });

  /* Detalle de un trabajo: <dialog> nativo (Escape, foco y fondo inerte los resuelve el navegador). */
  let actual = null, mi = 0;

  function abrir(id, i) {
    const t = porId.get(id);
    if (t !== actual) {
      actual = t;
      pintarInfo(t);
    }
    mostrarFoto(i);
    if (!modal.open) modal.showModal();
  }

  function pintarInfo(t) {
    $('mRubro').textContent = t.rubro;
    $('mTitulo').textContent = t.titulo;
    $('mResumen').textContent = t.resumen;
    $('mDesc').textContent = t.descripcion;
    $('mMaterial').textContent = t.material;
    $('mZona').textContent = t.zona;
    $('mDuracion').textContent = t.duracion;
    $('mTareas').replaceChildren(...t.tareas.map(texto => {
      const li = document.createElement('li');
      li.textContent = texto;
      return li;
    }));
    $('mThumbs').replaceChildren(...t.galeria.map((g, j) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.j = j;
      b.setAttribute('aria-label', 'Ver foto: ' + g.label);
      const mini = document.createElement('img');
      mini.src = chica(g.poster || g.src);
      mini.alt = '';
      mini.loading = 'lazy';
      b.append(mini);
      if (g.video) b.insertAdjacentHTML('beforeend', '<span class="thumb-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>');
      return b;
    }));
  }

  function mostrarFoto(i) {
    const g = actual.galeria;
    mi = (i + g.length) % g.length;
    const item = g[mi];
    let media;
    if (item.video) {
      media = document.createElement('video');
      media.src = img(item.src);
      media.poster = img(item.poster);
      media.controls = true;
      media.playsInline = true;
      media.preload = 'none';
      media.setAttribute('aria-label', actual.titulo);
    } else {
      media = document.createElement('img');
      media.src = img(item.src);
      media.alt = actual.titulo + ', ' + item.label;
    }
    $('mMedia').replaceChildren(media);
    $('mEtiqueta').textContent = item.label;
    $('mPos').textContent = (mi + 1) + ' / ' + g.length;
    [...$('mThumbs').children].forEach((b, j) => b.setAttribute('aria-current', j === mi));
  }

  $('mThumbs').addEventListener('click', e => {
    const b = e.target.closest('[data-j]');
    if (b) mostrarFoto(+b.dataset.j);
  });
  $('mPrev').addEventListener('click', () => mostrarFoto(mi - 1));
  $('mNext').addEventListener('click', () => mostrarFoto(mi + 1));
  $('mCerrar').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => $('mMedia').querySelector('video')?.pause());
  modal.addEventListener('keydown', e => {
    if (e.target.closest('video, input, textarea')) return;
    if (e.key === 'ArrowLeft') mostrarFoto(mi - 1);
    if (e.key === 'ArrowRight') mostrarFoto(mi + 1);
  });

  /* Formulario: arma el mensaje y lo abre en WhatsApp. */
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    const lineas = ['Hola! Quiero pedir un presupuesto.'];
    if (d.get('nombre')) lineas.push('Nombre: ' + d.get('nombre'));
    if (d.get('telefono')) lineas.push('Teléfono: ' + d.get('telefono'));
    if (d.get('mensaje')) lineas.push('Trabajo: ' + d.get('mensaje'));
    window.open(WA + '?text=' + encodeURIComponent(lineas.join('\n')), '_blank', 'noopener');
    $('ok').hidden = false;
  });
})();
