// Modo Porteiro da Bilheteria 13: conferir documentos, sombra e conversa, e barrar quem estiver disfarçado
'use strict';
const TRACO = { // o que se vê em cada um, e o que ele responde
  luna: ['Bolsa laranja', 'Ilumino o que está escondido.'], kika: ['Corrente dourada', 'Rebobino o tempo quando dá errado.'], eco: ['Fone de ouvido', 'Meu grito assusta qualquer vilão.'], nox: ['Macacão listrado', 'Conserto qualquer gerador.'], iris: ['Boina preta', 'Vejo o que ninguém mais vê.'],
  nevoa: ['Sombrinha', 'Atravesso paredes sem abrir a porta.'], mel: ['Cachecol verde', 'Minha boia salva todo mundo.'], zaza: ['Saia de origami', 'Dobro papel e faço muralhas.'], teo: ['Cauda listrada', 'Meu ímã acha todos os tesouros.'], pingo: ['Capacete amarelo', 'Apago qualquer incêndio.'], lucky: ['Cartola com trevo', 'Meu chapéu dança sozinho.']
};
const SELOS = { estrela: ['Estrela vermelha', '#c5332c', '<path d="M32 4l8 19 20 2-15 13 5 20-18-11-18 11 5-20L4 25l20-2z"/>'], lua: ['Lua azul', '#2a5ab8', '<path d="M42 6a27 27 0 1 0 15 40A22 22 0 0 1 42 6z"/>'], roda: ['Roda verde', '#1f7a4a', '<path d="M32 3a29 29 0 1 0 0 58 29 29 0 0 0 0-58zm0 9a20 20 0 1 1 0 40 20 20 0 0 1 0-40zM29 12h6v40h-6zM12 29h40v6H12z" fill-rule="evenodd"/>'], raio: ['Raio amarelo', '#c98a10', '<path d="M38 2L10 36h18l-6 26 32-36H34z"/>'] };
const desenhaSelo = k => `<svg viewBox="0 0 64 64" style="color:${SELOS[k][1]}">${SELOS[k][2]}</svg>`;
// turno em que cada truque começa a aparecer
const TRUQUES = { foto: 1, nome: 1, data: 1, vilao: 1, sombra: 2, selo: 2, conversa: 3, traco: 3, lista: 4 };
const Porteiro = {
  proximo() { return (dados.porteiro && dados.porteiro.n) || 1; },
  sorte: l => l[Math.random() * l.length | 0],
  async inicia() {
    limpa(); J.modo = 'porta'; J.fase = 'carga'; J.run = null; Perfil.partida(); J.tema = 'praca'; J.trevas = 0; J.meia = false; J.rel = 0; const n = this.n = this.proximo(); cam.clearViewOffset(); for (const q of ['#hud', '#cartao', '#guiche']) $(q).hidden = true;
    $('#carga b').textContent = 'Bilheteria 13 • Turno ' + n; $('#carga').style.backgroundImage = 'linear-gradient(#050a1a55,#050a1acc),url(img/modos/porta.webp?v=1)'; $('#carga').classList.remove('some'); for (const f of FOLHAS) pintura('fx/' + f);
    this.sorteia(); const ate = (p, s) => Promise.race([p, new Promise(f => setTimeout(f, s * 1000))]); await ate(Promise.all([Pecas.carrega(), PIN.estacao('praca'), boneco(this.fila[0].corpo).catch(() => { }), new Promise(f => setTimeout(f, 400))]), 12);
    this.cenario(); this.tela(); J.fase = 'porta'; this.v = null; this.i = -1; this.vidas = 3; this.pontos = 0; this.certos = 0; this.provas = []; this.parado = true; J.cena = dt => this.passo(dt); this.passo(.03); quadro(0, 1); $('#carga').classList.add('some'); this.regras();
  },
  // a turma do turno: quem é de verdade, quem está disfarçado e qual é a prova
  sorteia() {
    const n = this.n, S = this.sorte, H = HEROIS.slice().sort(() => Math.random() - .5), q = Math.min(10, 5 + n), falsos = Math.max(2, Math.round(q * .5)), dia = 1 + Math.random() * 27 | 0, mes = S(['MAR', 'JUN', 'AGO', 'OUT', 'NOV']); this.dia = dia + ' ' + mes; this.selo = S(Object.keys(SELOS)); this.tempo = n === 1 ? 0 : Math.max(24, 52 - n * 4);
    const usa = Object.keys(TRUQUES).filter(k => TRUQUES[k] <= n), novos = usa.filter(k => TRUQUES[k] === n && n > 1); const plano = Array.from({ length: q }, (_, i) => i < falsos).sort(() => Math.random() - .5); if (plano[0]) { const k = plano.indexOf(false); [plano[0], plano[k]] = [plano[k], plano[0]]; }
    const tipos = []; while (tipos.length < falsos) tipos.push(...(tipos.length ? [] : novos), ...usa.slice().sort(() => Math.random() - .5)); let t = 0; const fora = n >= 4 ? H.slice(-3) : []; const dentro = HEROIS.filter(k => !fora.includes(k)); this.convidados = dentro; const ult = [];
    this.fila = plano.map(falso => {
      const tipo = falso ? tipos[t++] : null, op = (tipo === 'lista' ? fora : dentro).filter(k => !ult.slice(-2).includes(k)), k = S(op.length ? op : dentro), outro = S(HEROIS.filter(x => x !== k)); ult.push(k);
      const f = { k, corpo: k, falso: tipo, nome: FICHA[k].nome, foto: k, data: this.dia, selo: this.selo, traco: TRACO[k][0], fala: TRACO[k][1] };
      if (tipo === 'foto') { f.foto = outro; f.prova = `a foto do ingresso era de ${FICHA[outro].nome}`; } if (tipo === 'nome') { f.nome = FICHA[outro].nome; f.prova = `o ingresso dizia ${f.nome}, mas quem estava ali era ${FICHA[k].nome}`; }
      if (tipo === 'data') { f.data = `${dia > 14 ? dia - 3 - (Math.random() * 9 | 0) : dia + 4 + (Math.random() * 9 | 0)} ${mes}`; f.prova = `o ingresso era do dia ${f.data}, e hoje é ${this.dia}`; } if (tipo === 'selo') { f.selo = S(Object.keys(SELOS).filter(x => x !== this.selo)); f.prova = `o selo era ${SELOS[f.selo][0].toLowerCase()}, e o de hoje é ${SELOS[this.selo][0].toLowerCase()}`; }
      if (tipo === 'traco') { f.traco = TRACO[S(['nevoa', 'pingo', 'eco', 'iris', 'nox', 'zaza'].filter(x => x !== k))][0]; f.prova = `o ingresso falava em “${f.traco.toLowerCase()}”, e isso não estava ali`; } if (tipo === 'conversa') { f.fala = S([TRACO[outro][1], 'Quem eu sou? Eu obedeço à meia-noite.', 'Eu trabalho para o escuro.']); f.prova = 'a resposta não combinava com quem dizia ser'; }
      if (tipo === 'lista') f.prova = `${FICHA[k].nome} não estava na lista de convidados`; if (tipo === 'sombra') f.prova = 'a lanterna mostrou a versão da meia-noite'; if (tipo === 'vilao') { f.corpo = S(comuns()); f.prova = `era ${FICHAV[f.corpo].nome} com o ingresso de ${FICHA[k].nome}`; } return f;
    });
  },
  cenario() {
    J.M = new Mapa(cena, 'praca', 12, true); J.M.fechar([{ x: 0, z: 0 }]); J.M.zonas[0].value = 1; J.vil = []; const Z = this.Z = ZE - 5.2;
    objeto(0, 0, 0, b => {
      for (const k of [-1, 1]) { b.cyl(PETR, .16, .2, 3.4, 2.1 * k, 1.7, Z + 1.5); b.sph(OURO, .24, .24, .24, 2.1 * k, 3.5, Z + 1.5); for (let j = 0; j < 5; j++) { b.cyl('#c98a2a', .05, .05, 1, (2.1 + j * .9) * k, .5, Z + 1.5 - j * .1); if (j) b.tubo('#a8263a', [[(2.1 + (j - 1) * .9) * k, .95, Z + 1.6 - j * .1], [(1.65 + j * .9) * k, .62, Z + 1.55 - j * .1], [(2.1 + j * .9) * k, .95, Z + 1.5 - j * .1]], .05); } }
      b.tubo(VERM, [[-2.1, 3.3, Z + 1.5], [-1.3, 4.1, Z + 1.5], [0, 4.4, Z + 1.5], [1.3, 4.1, Z + 1.5], [2.1, 3.3, Z + 1.5]], .13); for (let i = 0; i < 11; i++) { const a = -1.25 + i * .25, x = Math.sin(a) * 2.1, y = 2.9 + Math.cos(a) * 1.45; b.sph('#ffd27a', .08, .08, .08, x, y, Z + 1.32, { luz: 1, s: 6 }); b.luz(x, y, Z + 1.25, i % 2 ? '#ffc060' : '#ff6a5a', 1.2); }
      b.rb(VERM, 3.6, .8, .14, .06, 0, 3.45, Z + 1.5); b.rb(CREM, 3.35, .58, .18, .05, 0, 3.45, Z + 1.5); b.cyl('#6a4a44', 1.25, 1.35, .12, 0, .06, Z, { s: 28 }); b.tor(OURO, 1.27, .04, 0, .12, Z, { rx: Math.PI / 2, s: 32 });
    }); const t = new THREE.Mesh(new THREE.PlaneGeometry(3.1, .5), new THREE.MeshBasicMaterial({ map: placaTex('Bilheteria 13'), toneMapped: false })); t.position.set(0, 3.45, Z + 1.39); t.rotation.y = Math.PI; J.M.raiz.add(t); sombraLocal(J.M); J.M.lamps.push({ p: new V3(1.5, 2.8, Z - 1.6), c: new V3(1.6, 1.3, .95), r: 8, pow: null, prio: 5 }); noite(.35); U.uTarde.value = 0;
  },
  tela() {
    const g = $('#guiche'); g.className = ''; g.hidden = false;
    g.innerHTML = `<div class="escuro"></div><div id="g-topo"><button class="sec" id="g-pausa" aria-label="Pausar">${ic('pausa')}</button><span id="g-vida"></span><span id="g-fila"></span></div><div id="g-tempo"><i></i></div><div id="g-fala" role="status"></div><div id="g-mesa"><div id="g-papeis"><div id="g-ing" class="fora"></div><div id="g-lista"></div></div><div id="g-acoes"><button id="g-luz">${ic('lanterna')}Lanterna</button><button id="g-ask">Perguntar</button><button id="g-nao">Barrar</button><button id="g-sim">Entrar</button></div></div>`;
    $('#g-lista').innerHTML = `<h3>Prancheta</h3><dl><div><dt>Hoje é</dt><dd>${this.dia}</dd></div>${this.n >= 2 ? `<div><dt>Selo de hoje</dt><dd><i class="mini-selo">${desenhaSelo(this.selo)}</i> ${SELOS[this.selo][0]}</dd></div>` : ''}<div><dt>${this.n >= 4 ? 'Só entra quem está na lista' : 'Convidados de hoje'}</dt></div></dl><ul>${this.convidados.map(k => `<li><b>${FICHA[k].nome}</b><span>${FICHA[k].papel.replace(/^[AO] /, '')}</span></li>`).join('')}</ul>`;
    $('#g-luz').hidden = this.n < 2; $('#g-ask').hidden = this.n < 3; $('#g-acoes').style.gridTemplateColumns = `${this.n >= 2 ? '1fr ' : ''}${this.n >= 3 ? '1fr ' : ''}1.25fr 1.25fr`;
    $('#g-luz').onclick = () => this.lanterna(); $('#g-ask').onclick = () => this.pergunta(); $('#g-nao').onclick = () => this.decide(false); $('#g-sim').onclick = () => this.decide(true); $('#g-pausa').onclick = () => this.pausa(); this.trava(true);
  },
  regras() {
    const n = this.n, novo = { 1: ['Compare a <b>foto</b> e o <b>nome</b> com quem está na sua frente.', 'Confira se a <b>data</b> é a de hoje.', 'Tudo certo? Toque em <b>Entrar</b>. Algo errado? Toque em <b>Barrar</b>.'], 2: ['Agora o ingresso tem <b>selo</b>. Ele precisa ser igual ao da prancheta.', 'Use a <b>Lanterna</b>: a luz mostra quem está escondendo a versão da meia-noite.', 'A fila tem pressa. Olhe a barra de tempo.'], 3: ['Toque em <b>Perguntar</b> e veja se a resposta combina com o papel da pessoa na prancheta.', 'O ingresso traz um <b>detalhe da roupa</b>. Veja se ele está mesmo ali.'], 4: ['Hoje nem todo mundo foi convidado. Confira o nome na <b>lista</b> da prancheta.'] }[n] || ['Todos os truques podem aparecer.', 'A fila está maior e com mais pressa.'];
    cartao(`<div class="cx licao">${`<div class="antes"><img src="img/retratos/${this.fila[0].k}.webp" alt=""><i>›</i><img src="img/retratos/${this.sorte(HEROIS)}-noite.webp" alt=""></div>`}<div class="cx"><h2>Turno ${n}</h2><p>${n === 1 ? 'Alguém está usando a aparência da turma para entrar no parque. Você cuida da porta.' : 'Regras novas para hoje:'}</p><ul>${novo.map(x => `<li>${x}</li>`).join('')}</ul><p>São ${this.fila.length} visitantes. Com 3 erros, o turno acaba.</p><div class="linha"><button class="cta">Abrir a bilheteria</button></div></div></div>`, c => c.querySelector('.cta').onclick = () => { Som.liga(); Som.fx('apito'); c.hidden = true; this.parado = false; this.chama(); });
  },
  topo() { $('#g-vida').innerHTML = [0, 1, 2].map(i => `<svg class="${i < this.vidas ? '' : 'v'}"><use href="#i-coracao"/></svg>`).join(''); $('#g-fila').textContent = `${Math.min(this.i + 1, this.fila.length)}/${this.fila.length}`; },
  trava(v) { for (const q of ['#g-luz', '#g-ask', '#g-nao', '#g-sim']) $(q).disabled = v; },
  fala(t, c = '') { const e = $('#g-fala'); e.textContent = t; e.className = c; },

  // ---------- visitantes ----------
  chama() {
    if (this.v) { const o = this.v.rig; o.root.removeFromParent(); J.rigs.splice(J.rigs.indexOf(o), 1); this.v = null; } if (++this.i >= this.fila.length) { this.i = this.fila.length - 1; return this.fimTurno(true); }
    const f = this.fila[this.i], prox = this.fila[this.i + 1]; if (prox) { boneco(prox.corpo).catch(() => { }); if (prox.falso) boneco(prox.corpo + '-noite').catch(() => { }); } if (f.falso) boneco(f.corpo + '-noite').catch(() => { });
    this.v = { f, rig: rig(() => new Boneco(f.corpo, { sombra: .6 })), s: 'vem', t: 0, x: -6.5, z: this.Z + 2.6, yaw: 0, tempo: this.tempo }; Som.prepara([`voz-${f.corpo}-especial`, `voz-${f.corpo}-vitoria`, `voz-${f.corpo}-dor`, `voz-${f.corpo}-ataque`, `voz-${f.corpo}-achou`].filter(x => HEROIS.includes(f.corpo) ? !/ataque|achou/.test(x) : /ataque|achou/.test(x))); this.topo(); this.fala(''); this.trava(true); $('#guiche').classList.remove('lanterna'); $('#g-ing').classList.add('fora'); $('#g-tempo').hidden = !this.tempo; $('#g-tempo i').style.transform = 'scaleX(1)'; $('#g-carimbo')?.remove();
  },
  chegou() {
    const f = this.v.f; this.v.s = 'espera'; this.v.t = 0; $('#g-ing').innerHTML = `<h3>Ingresso</h3><div class="dados"><img src="img/retratos/${f.foto}.webp" alt="Foto do ingresso"><dl><div><dt>Nome</dt><dd>${f.nome}</dd></div><div><dt>Válido em</dt><dd>${f.data}</dd></div>${this.n >= 3 ? `<div><dt>Detalhe da roupa</dt><dd>${f.traco}</dd></div>` : ''}</dl></div><p id="g-num">Bilheteria 13 • Nº ${String(1300 + this.n * 17 + this.i).padStart(5, '0')}</p>${this.n >= 2 ? `<div id="g-selo">${desenhaSelo(f.selo)}</div>` : ''}`;
    $('#g-ing').classList.remove('fora'); Som.fx('item'); this.fala(this.sorte(['Boa noite! Meu ingresso está aqui.', 'Oi! Posso entrar?', 'Cheguei para ver o parque.'])); this.trava(false);
  },
  lanterna() { const v = this.v; if (!v || v.s !== 'espera') return; $('#guiche').classList.add('lanterna'); Som.fx('clique'); v.luz = 2.6; v.lida = 1; if (v.f.falso === 'sombra') { v.rig.veste(v.f.corpo + '-noite'); Som.fx('fantasma', .8); this.fala('A luz mostrou outra coisa!'); } else this.fala('A lanterna não mostrou nada estranho.'); },
  pergunta() { const v = this.v; if (!v || v.s !== 'espera') return; Som.fx('clique'); this.fala('O que você faz no parque? “' + v.f.fala + '”'); v.pose = 1.6; },
  decide(entra, tempo) {
    const v = this.v; if (!v || v.s !== 'espera' || this.parado) return; const f = v.f, certo = entra === !f.falso; this.trava(true); $('#guiche').classList.remove('lanterna'); v.luz = 0; if (f.falso === 'sombra' && v.rig.k !== f.corpo) v.rig.veste(f.corpo); v.s = entra ? 'entra' : 'sai'; v.t = 0; v.certo = certo; $('#g-ing').classList.add('fora');
    const c = document.createElement('div'); c.id = 'g-carimbo'; c.textContent = tempo ? 'Demorou' : entra ? 'Entrou' : 'Barrado'; c.style.color = entra ? '#1d7a48' : '#b82a22'; if (tempo) c.style.color = '#8a5a10'; $('#g-mesa').append(c); Som.fx('impacto'); treme(.15); const nm = f.falso === 'vilao' ? FICHAV[f.corpo].nome : FICHA[f.k].nome; this.provas.push({ f, certo, nm });
    if (certo) { this.certos++; const q = f.falso ? 5 : 3; this.pontos += q; dados.ing += q; Missoes.conta('ing', q); if (f.falso) Missoes.conta('barra'); Som.fx('certo'); this.fala(f.falso ? `Boa! Era disfarce: ${f.prova}.` : `${nm} era de verdade. Tudo certo!`, 'bom'); if (!f.falso) Som.voz('vitoria', f.k); }
    else { this.vidas--; Som.fx(entra ? 'alerta' : 'erro'); this.fala(tempo ? `A fila cansou de esperar. ${f.falso ? 'E era disfarce: ' + f.prova : nm + ' podia entrar'}.` : entra ? `Era disfarce! Olhe: ${f.prova}.` : `${nm} podia entrar. Estava tudo certo no ingresso.`, 'mau'); }
    if (f.falso) { v.vira = 1; } this.topo(); v.fim = certo ? 3 : 4.6;
  },
  passo(dt) {
    const Z = this.Z, v = this.v, T = J.M.trem; if (this.parado && !dt) return; J.M.lampTrem.p.z = ZE + 2; if (cam.fov !== 40) { cam.fov = 40; cam.updateProjectionMatrix(); }
    const larg = innerWidth, alt = innerHeight; J.tremor = Math.max(0, (J.tremor || 0) - dt * 1.6); const tr = dados.tremor === false ? 0 : J.tremor * .12; cam.position.set(Math.sin(J.t * 77) * tr, 1.5 + Math.sin(J.t * 63) * tr, Z - 4.7); cam.lookAt(0, 1.16, Z); cam.setViewOffset(larg, alt, larg * .255, -alt * .02, larg, alt);
    const luz = v && v.luz > 0; U.uFP.value.set(.4, 2.2, Z - 4); U.uFD.value.set(-.06, -.24, 1).normalize(); U.uFC.value.set(...(luz ? [1.7, 1.5, 1.1] : [.72, .62, .5])); J.M.luzes(0, Z); Clima.trem(dt, T, .5); if (!v || this.parado) return;
    v.t += dt; const r = v.rig, f = v.f; let e = { v: 0 };
    if (v.s === 'vem') { const k = clamp(v.t / 2.2), q = k * k * (3 - 2 * k); v.x = lerp(-6.5, 0, q); v.z = lerp(Z + 2.6, Z, clamp(q * 1.6 - .6)); v.yaw = k < .78 ? Math.PI / 2 : lerp(Math.PI / 2, Math.PI, clamp((k - .78) / .22)); e.v = k < 1 ? 3 : 0; if (k >= 1 && r.malha) this.chegou(); }
    if (v.s === 'espera') { v.yaw = Math.PI + Math.sin(J.t * .8) * .12; if (v.pose > 0) { v.pose -= dt; e.pose = POSES[f.corpo]; } if (v.luz > 0) { v.luz -= dt; if (v.luz <= 0) { $('#guiche').classList.remove('lanterna'); if (f.falso === 'sombra') r.veste(f.corpo); } } if (v.tempo) { v.tempo = Math.max(0, v.tempo - dt); $('#g-tempo i').style.transform = `scaleX(${v.tempo / this.tempo})`; if (v.tempo < 6 && Math.ceil(v.tempo) !== v.ub) { v.ub = Math.ceil(v.tempo); Som.fx('tecla', 2); } if (!v.tempo) this.decide(!!f.falso, true); } }
    if (v.s === 'entra' || v.s === 'sai') {
      if (v.vira && v.t > .5) { v.vira = 0; r.veste(f.corpo + '-noite'); const c = NOITE[f.corpo].c; Som.fx('fantasma'); folhaFx('espectro', v.x, 1.4, v.z, 4.4, 1, { cor: c, a: .8 }); domoFx(v.x, 1.2, v.z, 3, c, .8); Par.nuvem(34, v.x, 1.2, v.z, 5, [c, '#2a0a48'], { r: .28, r1: .05, v: 1, at: 1.5, ad: .5 }); if (v.s === 'entra') { treme(.5); if (!HEROIS.includes(f.corpo)) Som.solta && Som.ctx && Som.solta(`voz-${f.corpo}-ataque`, .7); } }
      const k = clamp((v.t - (f.falso ? 1.5 : .5)) / 1.7);
      if (v.s === 'entra' && f.falso) { v.z = lerp(Z, Z - 2.9, k * k); v.yaw = Math.PI; e = { v: k > 0 ? 5 : 0, corre: 1, ataca: k > .5 }; r.root.visible = k < .98; } // passa pela bilheteria, rindo
      else if (v.s === 'entra') { v.x = lerp(0, 5.6, k * k); v.yaw = k ? -Math.PI / 2 * 1 + Math.PI : Math.PI; e = { v: k ? 3.6 : 0, pose: k ? null : POSES[f.k], ar: !k && v.t < .4 }; }
      else { v.x = lerp(0, -6.5, k * k); v.z = lerp(Z, Z + 2.6, k); v.yaw = k ? -Math.PI / 2 : Math.PI; e = { v: k ? (f.falso ? 5.5 : 2) : 0, corre: !!f.falso }; }
      if (v.t > v.fim) { if (this.vidas <= 0) return this.fimTurno(false); return this.chama(); }
    }
    r.root.position.set(v.x, .12, v.z); r.root.rotation.y = v.yaw; r.anima(dt, e);
  },
  pausa() { if (this.parado || J.fase !== 'porta') return; this.parado = true; cartao('<div class="cx"><h2>Pausa</h2><p>Se você sair agora, este turno recomeça.</p><div class="linha"><button class="cta">Continuar</button><button class="sec" data-a="op">Ajustes</button><button class="sec" data-a="sa">Voltar ao lobby</button></div></div>', c => { c.querySelector('.cta').onclick = () => { c.hidden = true; this.parado = false; }; c.querySelector('[data-a=op]').onclick = () => ajustes(() => { this.parado = false; this.pausa(); }); c.querySelector('[data-a=sa]').onclick = () => this.sai(); }); },
  sai() { Som.fx('clique'); salva(); limpa(); J.M = null; $('#guiche').hidden = true; cam.clearViewOffset(); tamanho(); Lobby.entra(); },
  fimTurno(ok) {
    this.parado = true; const D = dados.porteiro = dados.porteiro || {}, erros = this.provas.filter(p => !p.certo); if (ok) { Perfil.soma('turnos', 40); D.rec = Math.max(D.rec || 0, this.n); D.n = this.n + 1; const b = 5 + this.n * 3 + (this.vidas === 3 ? 10 : 0); this.pontos += b; dados.ing += b; } salva(); Som.fx(ok ? 'vitoria' : 'fim');
    cartao(`<div class="cx"><h2>${ok ? this.vidas === 3 ? 'Turno perfeito!' : 'Turno cumprido!' : 'Passou gente demais'}</h2><p>${ok ? 'O parque está seguro por mais uma noite.' : 'Foram 3 erros. Veja o que passou e tente de novo.'}</p>${erros.length ? `<div class="provas">${erros.map(p => `<p><img src="img/retratos/${p.f.corpo}${p.f.falso ? '-noite' : ''}.webp" alt=""><span><b>${p.nm}.</b> ${p.f.falso ? p.f.prova[0].toUpperCase() + p.f.prova.slice(1) : 'Podia entrar: estava tudo certo'}.</span></p>`).join('')}</div>` : ''}<div class="nums"><span><b>${this.certos}/${this.provas.length}</b>acertos</span><span><b>${this.pontos}</b>ingressos</span></div><div class="linha"><button class="cta">${ok ? 'Turno ' + (this.n + 1) : 'Tentar de novo'}</button><button class="sec">Voltar ao lobby</button></div></div>`, c => { c.querySelector('.cta').onclick = () => { Som.fx('clique'); this.inicia(); }; c.querySelector('.sec').onclick = () => this.sai(); });
  }
};
document.addEventListener('visibilitychange', () => { if (document.hidden && J.fase === 'porta') Porteiro.pausa(); });
addEventListener('keydown', e => { if (J.fase !== 'porta' || e.repeat) return; const k = e.key.toLowerCase(); if (k === 'escape' || k === 'p') Porteiro.pausa(); if (Porteiro.parado) return; if (k === 'arrowright' || k === 'd') Porteiro.decide(true); if (k === 'arrowleft' || k === 'a') Porteiro.decide(false); if (k === 'f' && Porteiro.n >= 2) Porteiro.lanterna(); if (k === 'e' && Porteiro.n >= 3) Porteiro.pergunta(); });
