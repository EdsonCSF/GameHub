// Consertos: três minigames curtos. O parque continua se mexendo enquanto você conserta.
'use strict';
const Mini = {
  ativo: null,
  abre(tipo, { facil, lento, aoFim, aoErro, aoSair }) {
    this.fecha(); const el = $('#mini'), c = $('#mini-corpo'); el.hidden = false; el.classList.remove('treme'); c.innerHTML = ''; const eu = this.ativo = { tipo, aoSair }; const vivo = () => this.ativo === eu;
    const fim = () => { if (!vivo()) return; Som.fx('certo'); el.classList.add('ok'); setTimeout(() => { el.classList.remove('ok'); if (vivo()) { this.fecha(); aoFim(); } }, 320); }, erro = () => { el.classList.remove('treme'); void el.offsetWidth; el.classList.add('treme'); Som.fx('erro'); aoErro(); };
    this[tipo](c, facil, lento, fim, erro, vivo, eu);
  },
  fecha() { if (!this.ativo) return; const a = this.ativo; this.ativo = null; if (a.raf) cancelAnimationFrame(a.raf); $('#mini').hidden = true; if (document.activeElement) document.activeElement.blur(); },
  tecla(k) { const a = this.ativo; if (a && a.tecla) a.tecla(k); },
  // 1. ligar os fios: cor + símbolo iguais
  fios(c, facil, lento, fim, erro, vivo, eu) {
    $('#mini-titulo').textContent = 'Ligue os fios'; $('#mini-dica').textContent = 'Toque em um fio da esquerda e depois no par igual.'; const n = facil ? 3 : 4, K = [['#e0453a', '★'], ['#f0b32c', '●'], ['#35b6a8', '▲'], ['#a566d0', '■']].slice(0, n), ord = K.map((_, i) => i); do ord.sort(() => Math.random() - .5); while (ord.every((v, i) => v === i));
    c.innerHTML = `<div class="fios"><div class="lado">${K.map((k, i) => `<button data-l="${i}" style="--c:${k[0]}">${k[1]}</button>`).join('')}</div><svg></svg><div class="lado">${ord.map(i => `<button data-r="${i}" style="--c:${K[i][0]}">${K[i][1]}</button>`).join('')}</div></div>`; let sel = null, ok = 0; const svg = c.querySelector('svg');
    c.querySelectorAll('button').forEach(b => b.onclick = () => { if (!vivo() || b.disabled) return; if (b.dataset.l) { sel = b.dataset.l; c.querySelectorAll('[data-l]').forEach(q => q.classList.toggle('sel', q === b)); Som.fx('tecla', +sel); return; } if (sel === null) return; if (b.dataset.r === sel) { const y1 = (+sel + .5) / n * 100, y2 = (ord.indexOf(+sel) + .5) / n * 100, s = svg.getBoundingClientRect(), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', `M0 ${y1 * s.height / 100}C${s.width / 2} ${y1 * s.height / 100} ${s.width / 2} ${y2 * s.height / 100} ${s.width} ${y2 * s.height / 100}`); p.style.stroke = K[sel][0]; svg.append(p); const L = c.querySelector(`[data-l="${sel}"]`); L.disabled = b.disabled = true; L.classList.remove('sel'); sel = null; Som.fx('certo'); if (++ok === n) fim(); } else { sel = null; c.querySelectorAll('.sel').forEach(q => q.classList.remove('sel')); erro(); } });
    eu.tecla = k => { const i = +k - 1; if (i >= 0 && i < n) c.querySelectorAll(sel === null ? '[data-l]' : '[data-r]')[i].click(); };
  },
  // 2. repetir a sequência de luzes
  luzes(c, facil, lento, fim, erro, vivo, eu) {
    $('#mini-titulo').textContent = 'Repita as luzes'; $('#mini-dica').textContent = 'Olhe a ordem e toque igual.'; const n = facil ? 3 : 4, seq = Array.from({ length: n }, () => Math.random() * 4 | 0); c.innerHTML = `<div class="luzes">${['#e0453a', '#f0b32c', '#35b6a8', '#a566d0'].map((k, i) => `<button data-i="${i}" style="--c:${k}" aria-label="Luz ${i + 1}"></button>`).join('')}</div>`; const b = [...c.querySelectorAll('button')]; let i = 0, livre = false; const pisca = k => { b[k].classList.add('on'); Som.fx('tecla', k); setTimeout(() => b[k].classList.remove('on'), 300); };
    const mostra = () => { livre = false; i = 0; seq.forEach((k, j) => setTimeout(() => vivo() && pisca(k), 450 + j * 480)); setTimeout(() => { livre = true; }, 450 + n * 480); }; eu.seq = seq; eu.pronto = () => livre; mostra(); b.forEach((q, k) => q.onclick = () => { if (!livre || !vivo()) return; pisca(k); if (seq[i] === k) { if (++i === n) { livre = false; fim(); } } else { livre = false; erro(); setTimeout(() => vivo() && mostra(), 600); } }); eu.tecla = k => { const j = +k - 1; if (b[j]) b[j].click(); };
  },
  // 3. parar o ponteiro na área acesa
  ponteiro(c, facil, lento, fim, erro, vivo, eu) {
    $('#mini-titulo').textContent = 'Acerte a engrenagem'; $('#mini-dica').textContent = 'Toque quando o ponteiro passar na área verde.'; const n = facil ? 2 : 3; let ok = 0, a = 0, z = 1.5, dir = 1, u = performance.now(), espera = 0; const w = lento ? .56 : .44, arco = (r, a0, a1) => `M${100 + Math.sin(a0) * r} ${100 - Math.cos(a0) * r}A${r} ${r} 0 0 1 ${100 + Math.sin(a1) * r} ${100 - Math.cos(a1) * r}`;
    c.innerHTML = `<button class="pont" aria-label="Parar o ponteiro"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="78" class="a"/><path class="z"/><path class="p" d="M100 100V30"/><circle cx="100" cy="100" r="26" class="m"/><text x="100" y="108"></text></svg></button>`; const pz = c.querySelector('.z'), pp = c.querySelector('.p'), tx = c.querySelector('text'), des = () => { pz.setAttribute('d', arco(78, z - w, z + w)); tx.textContent = `${ok}/${n}`; }; des();
    const q = () => { if (!vivo()) return; const t = performance.now(), dt = Math.min(.05, (t - u) / 1000); u = t; a += dir * dt * (lento ? 2.3 : 3); pp.setAttribute('transform', `rotate(${a * 180 / Math.PI} 100 100)`); eu.raf = requestAnimationFrame(q); }; q(); eu.alvo = () => Math.abs(angDiff(a, z)) < w;
    const bate = () => { if (!vivo() || ok >= n || performance.now() < espera) return; espera = performance.now() + 180; if (Math.abs(angDiff(a, z)) < w + .06) { ok++; dir *= -1; z = a + dir * (1.4 + Math.random() * 2.4); des(); ok === n ? fim() : Som.fx('certo'); } else erro(); }; c.querySelector('button').onpointerdown = e => { e.preventDefault(); bate(); }; eu.tecla = k => { if (k === ' ' || k === 'e' || k === 'Enter') bate(); };
  }
};
