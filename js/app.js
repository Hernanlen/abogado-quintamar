(() => {
  'use strict';
  const D = window.DATOS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const movil = matchMedia('(max-width: 760px)');
  const puntero = matchMedia('(hover: hover) and (pointer: fine)');
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const tramo = (v, a, b) => lim((v - a) / (b - a));
  const suave = t => t * t * (3 - 2 * t);
  const SVG = 'http://www.w3.org/2000/svg';

  /* ---------- Bolígrafo rojo: trazos con pulso, dibujados a medida ---------- */
  const azar = semilla => () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const curva = p => {
    let d = `M${p[0][0].toFixed(2)} ${p[0][1].toFixed(2)}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(2)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(2)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(2)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(2)} ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
    }
    return d;
  };
  const trazos = {
    /* Un lazo más cuadrado, para rodear bloques de texto sin pisar las esquinas */
    lazo(w, h, r) { return trazos.circulo(w, h, r, 0.62); },
    circulo(w, h, r, e = 1) {
      const q = v => Math.sign(v) * Math.abs(v) ** e;
      const p = [], n = 22, giro = Math.PI * 2 * 1.13, ini = -2.3 + r() * 0.4;
      for (let i = 0; i <= n; i++) {
        const a = ini + giro * i / n, k = 1 + 0.035 * Math.sin(a * 2 + r()) + 0.05 * (i / n - 0.5);
        p.push([w / 2 + q(Math.cos(a)) * w / 2 * k, h / 2 + q(Math.sin(a)) * h / 2 * k]);
      }
      return curva(p);
    },
    tacha(w, h, r) {
      const p = [], n = 7;
      for (let i = 0; i <= n; i++) p.push([w * i / n, h * (0.56 - 0.1 * i / n) + (r() - 0.5) * h * 0.09]);
      return curva(p);
    },
    flecha: (w, h) => `M0 ${h}C${w * 0.5} ${h} ${w * 0.96} ${h * 0.7} ${w} 0`,
    punta: (w, h) => `M0 ${h * 0.72}L${w * 0.5} 0L${w} ${h}`,
    visto(w, h) {
      return `M${w * 0.06} ${h * 0.55}C${w * 0.16} ${h * 0.62} ${w * 0.26} ${h * 0.8} ${w * 0.33} ${h * 0.94}C${w * 0.46} ${h * 0.58} ${w * 0.68} ${h * 0.24} ${w * 0.97} ${h * 0.05}`;
    }
  };
  /* Pone un trazo en coordenadas del elemento anfitrión */
  function tinta(anfitrion, tipo, { x = 0, y = 0, w, h, grosor = 3, semilla = 7, retraso = 0 }) {
    const s = document.createElementNS(SVG, 'svg');
    s.setAttribute('class', `tinta tinta--${tipo}`);
    s.setAttribute('width', w); s.setAttribute('height', h);
    s.setAttribute('aria-hidden', 'true');
    s.style.left = x + 'px'; s.style.top = y + 'px';
    if (retraso) s.style.setProperty('--d', retraso + 'ms');
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', trazos[tipo](w, h, azar(semilla)));
    p.setAttribute('pathLength', '1');
    p.setAttribute('stroke-width', grosor);
    s.append(p); anfitrion.append(s);
    return s;
  }
  const dibuja = s => { s.getBoundingClientRect(); s.classList.add('va'); };

  const alVer = (els, fn, margen = '0px 0px -22% 0px') => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), { rootMargin: margen });
    els.forEach(e => io.observe(e));
  };

  function marcasSueltas() {
    $$('[data-tinta]').forEach((el, i) => {
      $$('.tinta', el).forEach(s => s.remove());
      const w = el.offsetWidth, h = el.offsetHeight, f = parseFloat(getComputedStyle(el).fontSize);
      if (!w) return;
      if (el.dataset.tinta === 'circulo') tinta(el, 'circulo', { x: -w * 0.42, y: -h * 0.24, w: w * 1.84, h: h * 1.48, grosor: Math.max(2.4, f * 0.09), semilla: 11 + i });
      else tinta(el, 'tacha', { x: -w * 0.03, y: 0, w: w * 1.06, h, grosor: Math.max(3, f * 0.075), semilla: 31 + i });
      if (el.dataset.vista) $$('.tinta', el).forEach(s => s.classList.add('va'));
    });
  }

  /* ---------- Portada: relleno de letra chica ---------- */
  const zoom = $('.zoom'), escena = $('.escena'), hoja = $('.hoja'), nota = $('.nota-hoja'), marcas = $('.marcas'), titular = $('.titular'), presenta = $('.presenta');
  let objetivo, circuloObj, tachaObj, flechaObj = [], correccion;

  const parrafo = t => { const m = t.match(/^(\S+ \S+)\s(.*)$/s); const p = document.createElement('p'); const b = document.createElement('b'); b.textContent = m[1]; p.append(b, ' ' + m[2]); return p; };
  function parrafoObjetivo() {
    const [a, frase, z] = D.clausula14, p = parrafo(a + ' ');
    objetivo = document.createElement('span'); objetivo.className = 'objetivo'; objetivo.textContent = frase;
    p.append(' ', objetivo, ' ' + z); return p;
  }
  function rellena() {
    const datos = D.letraChica, bloques = movil.matches ? [['.lc-a', 0], ['.lc-d', 6]] : [['.lc-a', 0], ['.lc-b', 5], ['.lc-d', 2]];
    $$('.lc', hoja).forEach(e => e.replaceChildren());
    const paso = parseFloat(getComputedStyle(hoja).getPropertyValue('--lh'));
    const casa = movil.matches ? '.lc-d' : '.lc-b';
    /* Titular y presentación ocupan renglones enteros: toda la hoja cae en la misma cuadrícula */
    [titular, presenta].forEach(e => { e.style.height = ''; e.style.height = Math.ceil(e.offsetHeight / paso) * paso + 'px'; });
    bloques.forEach(([sel, ini]) => {
      const e = $(sel, hoja); e.style.height = '';
      const alto = Math.floor(e.clientHeight / paso) * paso; e.style.height = alto + 'px';
      const n = parseInt(getComputedStyle(e).columnCount) || 1;
      const letras = (e.clientWidth / (0.48 * parseFloat(getComputedStyle(e).fontSize))) * (alto / paso);
      let suma = 0, i = ini, puesto = sel !== casa;
      /* La frase del zoom cae siempre a la altura del 43 % de la pantalla */
      const corte = movil.matches ? 0 : letras / n * lim((escena.clientHeight * 0.43 - e.offsetTop) / alto, 0.12, 0.6);
      const f = document.createDocumentFragment();
      while (suma < letras * 1.6 || !puesto) {
        if (!puesto && suma >= corte) { f.append(parrafoObjetivo()); puesto = true; suma += 240; continue; }
        const t = datos[i++ % datos.length]; f.append(parrafo(t)); suma += t.length;
      }
      e.append(f);
    });
  }

  /* Medidas del viaje: dónde está la frase y cuánto hay que acercarse */
  let enInicio = true, M = null, p = -1, pMeta = 0, cuadro = 0;
  function caja(el, base) { let x = 0, y = 0; const a = el.getBoundingClientRect(), b = base.getBoundingClientRect(); x = a.left - b.left; y = a.top - b.top; return { x, y, w: a.width, h: a.height }; }
  function mide() {
    hoja.style.transform = 'none';
    marcas.replaceChildren(); flechaObj = [];
    const V = { w: escena.clientWidth, h: escena.clientHeight }, c = caja(objetivo, hoja), lh = parseFloat(getComputedStyle(hoja).getPropertyValue('--lh'));
    const S = Math.min(V.w * (movil.matches ? 0.78 : 0.72) / c.w, V.h * 0.24 / c.h);
    const px = c.w * 0.12, py = lh * 0.86;
    circuloObj = tinta(marcas, 'circulo', { x: c.x - px, y: c.y - py, w: c.w + px * 2, h: c.h + py * 2, grosor: 1.7, semilla: 5 });
    tachaObj = tinta(marcas, 'tacha', { x: c.x - 2, y: c.y, w: c.w + 4, h: c.h, grosor: 1.1, semilla: 23 });
    correccion = document.createElement('span'); correccion.className = 'correccion'; correccion.textContent = '30 días antes, por escrito';
    marcas.append(correccion);
    const k = c.w * 0.86 / correccion.offsetWidth;
    correccion.style.left = c.x + c.w / 2 + 'px'; correccion.style.top = c.y + lh * 0.12 + 'px';
    correccion.style.transform = `translate(-50%, -100%) scale(${k})`;
    M = { V, S, tx: c.x + c.w / 2, ty: c.y + c.h / 2, cx: V.w / 2, cy: V.h * (movil.matches ? 0.4 : 0.43) };
    /* Nota manuscrita en el hueco que deja la última línea del titular, con flecha al círculo */
    const rg = document.createRange(); rg.selectNodeContents(titular);
    const rs = [...rg.getClientRects()], ult = rs[rs.length - 1], h0 = hoja.getBoundingClientRect();
    const nx = ult.right - h0.left + 26, ny = ult.top - h0.top + ult.height * 0.42, cabe = nota.offsetWidth && nx + nota.offsetWidth < c.x - 16 && ny > c.y + c.h + 30;
    nota.hidden = !cabe;
    if (cabe) {
      nota.style.transform = `translate(${nx}px, ${ny}px) rotate(-5deg)`;
      const x1 = nx + nota.offsetWidth + 8, y1 = ny + 6, x2 = c.x + 4, y2 = c.y + c.h + py + 7;
      flechaObj = [tinta(marcas, 'flecha', { x: x1, y: y2, w: x2 - x1, h: y1 - y2, grosor: 2.4, retraso: 1900 }), tinta(marcas, 'punta', { x: x2 - 8, y: y2, w: 14, h: 13, grosor: 2.4, retraso: 2340 })];
    }
  }
  /* Papel de la escena: amarillo, naranja al llegar a la trampa y verde mientras se corrige */
  const AMARILLO = [255, 207, 26], NARANJA = [255, 169, 104], papelNuevo = $('.papel-nuevo');
  let papelZoom = 'rgb(255 207 26)', barrido = 0;
  function pinta() {
    const z = suave(tramo(p, 0.03, 0.5));
    const s = Math.pow(M.S, z), w = M.S > 1 ? (1 - 1 / s) / (1 - 1 / M.S) : 0;
    const x = M.tx + (M.cx - M.tx) * w - M.tx * s, y = M.ty + (M.cy - M.ty) * w - M.ty * s;
    hoja.style.transform = z ? `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)})` : 'none';
    hoja.style.setProperty('--tenue', (0.82 - 0.74 * tramo(z, 0.55, 0.97)).toFixed(3));
    nota.style.opacity = 1 - tramo(p, 0.02, 0.1); flechaObj.forEach(f => { f.style.opacity = nota.style.opacity; });
    circuloObj.firstChild.setAttribute('stroke-width', ((1.7 + (movil.matches ? 5 : 10) * z) / s).toFixed(3));
    tachaObj.firstChild.setAttribute('stroke-width', (M.V.w * (movil.matches ? 0.017 : 0.0105) / M.S).toFixed(3));
    const t = tramo(p, 0.64, 0.73), trz = tachaObj.firstChild;
    trz.style.opacity = t ? 1 : 0; trz.style.strokeDashoffset = 1 - t;
    correccion.style.clipPath = `inset(-30% ${(104 - 109 * tramo(p, 0.72, 0.86)).toFixed(1)}% -30% -4%)`;
    $('[data-paso="1"]').classList.toggle('va', p > 0.5 && p < 0.72);
    $('[data-paso="2"]').classList.toggle('va', p >= 0.75);
    const m = tramo(z, 0.4, 0.95); papelZoom = `rgb(${AMARILLO.map((v, i) => Math.round(v + (NARANJA[i] - v) * m)).join(' ')})`;
    barrido = 100 * suave(tramo(p, 0.73, 0.88));
    escena.style.backgroundColor = papelZoom; papelNuevo.style.clipPath = `inset(0 ${(100 - barrido).toFixed(2)}% 0 0)`;
    if (enInicio) pintaCabecera();
  }
  function lee() { const r = zoom.getBoundingClientRect(); return lim(-r.top / (r.height - innerHeight || 1)); }
  function bucle() {
    cuadro = 0;
    const d = pMeta - p;
    p = Math.abs(d) < 0.0006 ? pMeta : p + d * 0.2;
    pinta();
    if (p !== pMeta) cuadro = requestAnimationFrame(bucle);
  }
  function alDesplazar() {
    if (quieto.matches || !M) return;
    pMeta = lee();
    if (pMeta !== p && !cuadro) cuadro = requestAnimationFrame(bucle);
  }

  /* Lupa: la misma hoja, tres veces más grande */
  const lupa = $('.lupa'), dentro = $('.lupa-dentro'), AUM = 3.1, LADO = 236;
  let lx = 0, ly = 0, mx = 0, my = 0, lupaViva = false, lupaCuadro = 0;
  function copiaLupa() {
    const c = hoja.cloneNode(true); c.style.transform = 'none'; c.style.setProperty('--tenue', '1'); c.inert = true;
    c.style.width = escena.clientWidth + 'px'; c.style.height = escena.clientHeight + 'px';
    $$('.correccion,.tinta--tacha,.tinta--flecha,.tinta--punta,.nota-hoja', c).forEach(e => e.remove());
    dentro.replaceChildren(c);
  }
  function mueveLupa() {
    const f = quieto.matches ? 1 : 0.24;
    lx += (mx - lx) * f; ly += (my - ly) * f;
    lupa.style.transform = `translate(${(lx - LADO / 2).toFixed(1)}px,${(ly - LADO / 2).toFixed(1)}px)`;
    dentro.style.transform = `translate(${(LADO / 2 - lx * AUM).toFixed(1)}px,${(LADO / 2 - ly * AUM).toFixed(1)}px) scale(${AUM})`;
    lupaCuadro = lupaViva && (Math.abs(mx - lx) > 0.2 || Math.abs(my - ly) > 0.2) ? requestAnimationFrame(mueveLupa) : 0;
  }
  escena.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || !puntero.matches) return;
    const r = escena.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
    const sobre = lee() < 0.02 && !!e.target.closest('.lc');
    if (sobre && !lupaViva) { if (!dentro.firstChild) copiaLupa(); lx = mx; ly = my; }
    lupaViva = sobre; lupa.classList.toggle('va', sobre);
    if (sobre && !lupaCuadro) lupaCuadro = requestAnimationFrame(mueveLupa);
  });
  const cierraLupa = () => { lupaViva = false; lupa.classList.remove('va'); };
  escena.addEventListener('pointerleave', cierraLupa);
  addEventListener('scroll', () => { if (lupaViva && lee() > 0.01) cierraLupa(); }, { passive: true });
  hoja.addEventListener('focusin', () => { if (lee() > 0.03) scrollTo({ top: zoom.offsetTop, behavior: 'instant' }); });

  /* ---------- Contrato ---------- */
  const contrato = $('.contrato'), explica = $('.explica'), mesa = $('.mesa'), guia = $('.guia'), limpia = $('.limpia');
  let cual = 'alquiler', activa = 0;
  function pintaContrato(nuevo) {
    const c = D.contratos[cual];
    contrato.replaceChildren();
    const t = document.createElement('p'); t.className = 'contrato-titulo'; t.textContent = c.titulo; contrato.append(t);
    c.clausulas.forEach((k, i) => {
      const a = document.createElement('article'); a.className = 'clausula'; a.dataset.i = i;
      a.innerHTML = '<h3><button type="button"></button></h3><p class="clausula-texto"><span></span> <del></del> <ins></ins><span></span></p>';
      const [ini, fin] = $$('p > span', a);
      $('button', a).textContent = `${k.n}. ${k.t}`;
      ini.textContent = k.antes; $('del', a).textContent = k.quita; $('ins', a).textContent = k.pone; fin.textContent = k.fin;
      contrato.append(a);
    });
    const f = document.createElement('div'); f.className = 'contrato-firmas'; f.setAttribute('aria-hidden', 'true');
    f.innerHTML = '<span>Firma de una parte</span><span>Firma de la otra</span>'; contrato.append(f);
    if (nuevo) activa = 0;
    tachones(true); elige(activa, true);
  }
  /* Tacha cada renglón del texto eliminado, también si se parte en dos líneas */
  function tachones(anima) {
    $$('.clausula', contrato).forEach((a, i) => {
      $$('.tinta', a).forEach(s => s.remove());
      const b = a.getBoundingClientRect();
      [...$('del', a).getClientRects()].forEach((r, j) => {
        if (r.width < 6) return;
        const s = tinta(a, 'tacha', { x: r.left - b.left - 3, y: r.top - b.top, w: r.width + 6, h: r.height, grosor: 2.6, semilla: 60 + i * 9 + j, retraso: anima ? 120 * i + 200 * j : 0 });
        if (contrato.dataset.visto) dibuja(s);
      });
    });
  }
  function elige(i, callado) {
    activa = i;
    const k = D.contratos[cual].clausulas[i], arts = $$('.clausula', contrato);
    arts.forEach((a, j) => { a.classList.toggle('activa', j === i); $('button', a).setAttribute('aria-pressed', j === i); });
    const d = document.createElement('div'); d.className = 'explica-dentro';
    d.innerHTML = '<p class="explica-significa"></p><p class="explica-porque"></p>';
    d.children[0].textContent = k.significa; d.children[1].textContent = k.porque;
    explica.replaceChildren(d);
    if (!callado && !quieto.matches) d.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(0.23,1,0.32,1)' });
    colocaNota();
  }
  function colocaNota() {
    const a = $$('.clausula', contrato)[activa]; if (!a) return;
    if (movil.matches) { explica.style.transform = ''; if (explica.parentNode !== a) a.after(explica); return; }
    if (explica.parentNode !== mesa) mesa.insertBefore(explica, guia);
    const m = mesa.getBoundingClientRect(), r = a.getBoundingClientRect();
    /* La línea sale del final de la cláusula, así no cruza ninguna palabra */
    const ult = $$('p > span', a).pop(), rs = [...(ult.textContent.trim() ? ult : $('ins', a)).getClientRects()], d = rs[rs.length - 1] || r;
    const y = lim(d.top - m.top - 6, 0, Math.max(0, contrato.offsetHeight - explica.offsetHeight));
    explica.style.transform = `translateY(${y}px)`;
    const limpio = contrato.classList.contains('es-limpio');
    guia.classList.remove('va');
    if (limpio) return;
    const x1 = d.right - m.left + 8, y1 = d.top - m.top + d.height * 0.5, x2 = mesa.querySelector('.explica').offsetLeft - 16, y2 = y + 22;
    $('path', guia).setAttribute('d', `M${x1} ${y1}C${x1 + (x2 - x1) * 0.35} ${y1 + 16} ${x1 + (x2 - x1) * 0.7} ${y2 + 20} ${x2} ${y2}M${x2} ${y2}l-13 -3M${x2} ${y2}l-9 10`);
    guia.getBoundingClientRect(); if (contrato.dataset.visto) guia.classList.add('va');
  }
  contrato.addEventListener('click', e => { const a = e.target.closest('.clausula'); if (a) elige(+a.dataset.i); });
  const tabs = $$('.pestanas button');
  const cambiaTab = (b, foco) => {
    if (b.dataset.contrato !== cual) {
      cual = b.dataset.contrato;
      tabs.forEach(t => { const s = t === b; t.setAttribute('aria-selected', s); t.tabIndex = s ? 0 : -1; });
      contrato.setAttribute('aria-labelledby', b.id); pintaContrato(true);
    }
    if (foco) b.focus();
  };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => cambiaTab(b));
    b.addEventListener('keydown', e => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return; e.preventDefault(); cambiaTab(tabs[(n + tabs.length) % tabs.length], true);
    });
  });
  limpia.addEventListener('click', () => {
    const s = !contrato.classList.contains('es-limpio');
    contrato.classList.toggle('es-limpio', s); limpia.setAttribute('aria-pressed', s);
    limpia.textContent = s ? 'Volver a las marcas' : 'Ver versión limpia';
    if (!s) tachones(true); colocaNota();
  });

  /* ---------- Avisos ---------- */
  const avisos = $('.avisos'), respuesta = $('.respuesta'), tablon = $('.tablon'), ESTILO = [1, 3, 2, 4, 3, 1, 4, 2, 3];
  const foto = id => `assets/img/avisos/${id}.webp`;
  let avisoActivo = D.avisos[0].id;
  D.avisos.forEach((a, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = `aviso a-${ESTILO[i]}`; b.dataset.id = a.id; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<span class="aviso-t"></span><span class="aviso-a"></span>';
    b.children[0].textContent = a.t; b.children[1].textContent = a.a;
    b.addEventListener('click', () => abreAviso(a.id)); avisos.append(b);
  });
  function rodea(anima) {
    $$('.aviso .tinta', avisos).forEach(s => s.remove());
    const b = $(`.aviso[data-id="${avisoActivo}"]`), t = $('.aviso-t', b), rg = document.createRange(); rg.selectNodeContents(t);
    const r = rg.getBoundingClientRect(), o = b.getBoundingClientRect(), px = 15, py = 9;
    const s = tinta(b, 'lazo', { x: r.left - o.left - px, y: r.top - o.top - py, w: r.width + px * 2, h: r.height + py * 1.9, grosor: 3.4, semilla: avisoActivo.length * 7 });
    if (!anima) s.firstChild.style.transition = 'none';
    if (avisos.dataset.visto) dibuja(s);
  }
  function abreAviso(id, callado) {
    avisoActivo = id; const a = D.avisos.find(x => x.id === id);
    $$('.aviso', avisos).forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
    const d = document.createElement('div');
    d.innerHTML = '<img class="respuesta-foto" width="800" height="440" decoding="async"><h3></h3><dl><div><dt>Haz esto hoy</dt><dd></dd></div><div><dt>Evita</dt><dd></dd></div><div><dt>Trae a la consulta</dt><dd></dd></div></dl><a class="boton boton--chico" href="#reservar">Reservar con este tema</a>';
    const im = $('img', d); im.src = foto(id); im.alt = a.foto;
    $('h3', d).textContent = a.t; const dd = $$('dd', d); dd[0].textContent = a.hoy; dd[1].textContent = a.evita; dd[2].textContent = a.trae;
    $('a', d).addEventListener('click', () => { tema.value = id; compone(); });
    respuesta.replaceChildren(d);
    if (!callado && !quieto.matches) d.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(0.23,1,0.32,1)' });
    ubicaRespuesta(); rodea(true);
  }
  function ubicaRespuesta() {
    if (movil.matches) { const b = $(`.aviso[data-id="${avisoActivo}"]`); if (b.nextSibling !== respuesta) b.after(respuesta); }
    else if (respuesta.parentNode !== tablon) tablon.append(respuesta);
  }

  /* ---------- Calculadora ---------- */
  const paginas = $('#paginas'), total = $('.calcula-total');
  const calcula = () => {
    const n = +paginas.value, plazo = n <= 10 ? 2 : n <= 30 ? 3 : 5;
    $('.calcula-paginas').textContent = n === 1 ? '1 página' : `${n} páginas`;
    $('strong', total).textContent = '$' + (90 + Math.max(0, n - 10) * 6);
    $('span', total).textContent = `por leerlo entero y devolvértelo marcado en ${plazo} días hábiles.`;
  };
  paginas.addEventListener('input', calcula);

  /* ---------- Reserva ---------- */
  const form = $('.formulario'), tema = $('#tema'), dias = $('.dias'), horas = $('.horas'), nombre = $('#nombre'), detalle = $('#detalle');
  const recorte = $('.recorte'), listo = $('.listo'), HORAS = ['9:00', '10:00', '11:30', '15:00', '16:30', '17:30'];
  const fmt = (f, o) => new Intl.DateTimeFormat('es', o).format(f);
  const libre = (f, i) => (f.getDate() * 7 + f.getMonth() * 3 + i * 5) % 4 !== 0;
  const agenda = [];
  for (let f = new Date(), n = 0; n < 8;) {
    f = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 1);
    const md = `${f.getMonth() + 1}-${f.getDate()}`;
    if (f.getDay() % 6 === 0 || md === '12-25' || md === '1-1' || md === '5-1') continue;
    agenda.push(f); n++;
  }
  const largo = f => fmt(f, { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');
  D.avisos.forEach(a => tema.add(new Option(a.t, a.id)));
  agenda.forEach((f, i) => {
    const l = document.createElement('label');
    l.innerHTML = `<input type="radio" name="dia" value="${i}"><span><small></small><b></b><i></i></span>`;
    $('small', l).textContent = fmt(f, { weekday: 'short' }).replace('.', ''); $('b', l).textContent = f.getDate(); $('i', l).textContent = fmt(f, { month: 'short' }).replace('.', '');
    $('input', l).setAttribute('aria-label', largo(f)); dias.append(l);
  });
  function pintaHoras() {
    const f = agenda[form.dia.value], previa = form.hora ? form.hora.value : '';
    horas.replaceChildren(); let puesta = false;
    HORAS.forEach((h, i) => {
      const l = document.createElement('label'), ok = libre(f, i);
      l.innerHTML = `<input type="radio" name="hora" value="${h}"><span>${h}</span>`;
      const e = $('input', l); e.disabled = !ok; if (!ok) e.setAttribute('aria-label', `${h}, ocupado`);
      if (ok && h === previa) { e.checked = true; puesta = true; }
      horas.append(l);
    });
    if (!puesta) $('input:not(:disabled)', horas).checked = true;
  }
  const minus = s => s.charAt(0).toLowerCase() + s.slice(1);
  function mensaje() {
    const f = agenda[form.dia.value], n = nombre.value.trim(), t = tema.value === 'otra' ? '' : tema.selectedOptions[0].text, x = detalle.value.trim();
    return `Hola, Elías. ${n ? `Soy ${n}. ` : ''}Quiero reservar la primera consulta para el ${largo(f)} a las ${form.hora.value}, ${form.lugar.value}.${t ? ` Mi caso: ${minus(t)}.` : ''}${x ? ` ${x}` : ''}`;
  }
  function compone() {
    const f = agenda[form.dia.value], n = nombre.value.trim() || 'Alguien', x = detalle.value.trim();
    const rf = $('.recorte-foto'); if (!rf.src.endsWith(foto(tema.value))) rf.src = foto(tema.value);
    $('.recorte-titulo').textContent = tema.value === 'otra' ? 'Busco abogado' : tema.selectedOptions[0].text;
    $('.recorte-texto').textContent = `${n} busca 40 minutos con un abogado el ${largo(f)} a las ${form.hora.value}, ${form.lugar.value}.${x ? ` ${x}` : ''}`;
    if (recorte.classList.contains('publicado')) { recorte.classList.remove('publicado'); $$('.tinta', recorte).forEach(s => s.remove()); listo.hidden = true; }
  }
  form.addEventListener('input', e => {
    if (e.target.name === 'dia') pintaHoras();
    if (e.target === nombre && nombre.value.trim()) { nombre.removeAttribute('aria-invalid'); $('#error-nombre').hidden = true; }
    compone();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!nombre.value.trim()) { nombre.setAttribute('aria-invalid', 'true'); $('#error-nombre').hidden = false; nombre.focus(); return; }
    compone();
    const w = recorte.offsetWidth, h = recorte.offsetHeight;
    const s = tinta(recorte, 'lazo', { x: -w * 0.03, y: -h * 0.045, w: w * 1.06, h: h * 1.09, grosor: 5, semilla: 3 });
    const f = agenda[form.dia.value]; $('.recorte-firma').textContent = `nos vemos el ${fmt(f, { weekday: 'long' })}`;
    recorte.classList.add('publicado'); dibuja(s);
    $('[data-whatsapp]').href = 'https://wa.me/?text=' + encodeURIComponent(mensaje());
    $('[data-copiar]').textContent = 'Copiar mensaje'; listo.hidden = false;
    const q = recorte.getBoundingClientRect();
    if (movil.matches || q.top < 84 || q.bottom > innerHeight) recorte.scrollIntoView({ block: 'center', behavior: quieto.matches ? 'auto' : 'smooth' });
  });
  $('[data-copiar]').addEventListener('click', async e => {
    const b = e.currentTarget, t = mensaje(); let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch {
      const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; } a.remove(); b.focus();
    }
    b.textContent = ok ? 'Mensaje copiado' : 'No se pudo copiar';
  });

  /* ---------- Cabecera ---------- */
  const cab = $('.cabecera'), menu = $('.menu'), mb = $('.menu-boton');
  const COLOR = { blanco: '#e9ebe7', rosa: '#f6b3bf', celeste: '#a9d0ef', verde: '#a3dbb0', lila: '#cdc1f2', naranja: '#ffa968', tinta: '#17140f' }, secciones = $$('main [data-papel], .pie'), tono = $('meta[name="theme-color"]');
  function pintaCabecera() {
    cab.style.setProperty('--cab-papel', papelZoom);
    cab.style.backgroundImage = barrido ? `linear-gradient(90deg, ${COLOR.verde} ${barrido.toFixed(2)}%, transparent ${barrido.toFixed(2)}%)` : 'none';
    tono.content = barrido > 50 ? COLOR.verde : papelZoom;
  }
  function papelCabecera() {
    let s = secciones[0]; for (const x of secciones) if (x.getBoundingClientRect().top <= 34) s = x;
    enInicio = s.id === 'inicio';
    if (enInicio) pintaCabecera(); else { const c = COLOR[s.dataset.papel]; cab.style.setProperty('--cab-papel', c); cab.style.backgroundImage = 'none'; tono.content = c; }
    cab.classList.toggle('oscura', s.dataset.papel === 'tinta'); cab.classList.toggle('pegada', scrollY > 8);
    $$('a', menu).forEach(a => a.getAttribute('href') === '#' + s.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  const cierraMenu = foco => { menu.classList.remove('abierto'); mb.setAttribute('aria-expanded', 'false'); mb.textContent = 'Menú'; if (foco) mb.focus(); };
  mb.addEventListener('click', () => { const s = !menu.classList.contains('abierto'); if (!s) return cierraMenu(); menu.classList.add('abierto'); mb.setAttribute('aria-expanded', 'true'); mb.textContent = 'Cerrar'; });
  menu.addEventListener('click', e => { if (e.target.closest('a')) cierraMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) cierraMenu(true); });
  document.addEventListener('pointerdown', e => { if (menu.classList.contains('abierto') && !cab.contains(e.target)) cierraMenu(); });

  /* El bolígrafo rodea el botón principal al pasar por encima */
  if (puntero.matches) $$('.presenta .boton, .formulario .boton').forEach((b, i) => {
    let s; b.addEventListener('pointerenter', () => { s?.remove(); const w = b.offsetWidth, h = b.offsetHeight; s = tinta(b, 'circulo', { x: -w * 0.07, y: -h * 0.2, w: w * 1.14, h: h * 1.4, grosor: 3.4, semilla: 40 + i }); dibuja(s); });
    b.addEventListener('pointerleave', () => s?.classList.remove('va'));
  });

  /* ---------- Arranque ---------- */
  function monta() {
    rellena(); dentro.replaceChildren(); mide();
    p = -1; pMeta = quieto.matches ? 0 : lee(); p = pMeta; pinta();
    if (monta.hecho) { circuloObj.classList.add('va'); flechaObj.forEach(f => f.classList.add('va')); nota.classList.add('va'); }
    marcasSueltas(); tachones(false); colocaNota(); ubicaRespuesta(); rodea(false);
    $$('.pasos li').forEach((l, i) => { $$('.tinta', l).forEach(s => s.remove()); const a = movil.matches ? 40 : 58; const s = tinta(l, 'visto', { w: a, h: a * 0.86, grosor: movil.matches ? 4 : 5.5, semilla: i }); if (l.dataset.vista) s.classList.add('va'); });
  }
  form.dia.value = '0'; pintaHoras();
  const prox = agenda[0]; $('[data-proximo]').textContent = `Próximo: ${largo(prox)}, ${form.hora.value}.`;
  calcula(); compone(); pintaContrato(); abreAviso(avisoActivo, true); papelCabecera();

  document.fonts.ready.then(() => {
    monta(); monta.hecho = true;
    requestAnimationFrame(() => setTimeout(() => { circuloObj.style.setProperty('--d', '500ms'); dibuja(circuloObj); flechaObj.forEach(dibuja); nota.classList.add('va'); }, 60));
    alVer($$('[data-tinta]'), e => { e.dataset.vista = 1; $$('.tinta', e).forEach(dibuja); });
    alVer($$('.pasos li'), e => { e.dataset.vista = 1; $$('.tinta', e).forEach(dibuja); });
    alVer([contrato], () => { contrato.dataset.visto = 1; tachones(true); colocaNota(); }, '0px 0px -34% 0px');
    /* Las fotos de los demás avisos se piden al acercarse, para que cambien sin parpadeo */
    alVer([avisos], () => D.avisos.forEach(a => { new Image().src = foto(a.id); }), '0px 0px 40% 0px');
    alVer([avisos], () => { avisos.dataset.visto = 1; rodea(true); }, '0px 0px -34% 0px');
  });
  addEventListener('scroll', () => { alDesplazar(); papelCabecera(); }, { passive: true });
  let ancho = innerWidth, alto = innerHeight, espera;
  addEventListener('resize', () => {
    /* En el teléfono, la barra del navegador cambia la altura: solo cuenta un cambio real */
    if (innerWidth === ancho && Math.abs(innerHeight - alto) < 140) return;
    ancho = innerWidth; alto = innerHeight; clearTimeout(espera); espera = setTimeout(monta, 120);
  });
  quieto.addEventListener('change', monta);
})();
