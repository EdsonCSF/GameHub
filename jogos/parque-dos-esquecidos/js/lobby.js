// O lobby: a praça onde o jogador anda, escolhe o modo no próprio cenário, visita a loja e troca de personagem
'use strict';
const PALCO = 47.8, PEDRA = { m: 3, c: '#6f7a90' };
const Lobby = {
  aba: 'heroi', turma: [], discos: [], volta: null,
  async entra() {
    J.modo = 'lobby'; limpa(); const h = J.heroi = dados.heroi && livre(dados.heroi) ? dados.heroi : 'luna'; J.fase = 'carga'; J.painel = null; J.pausa = false; J.tema = 'praca'; J.meia = false; J.rel = J.fuga = J.trevas = J.corr = J.dano = 0; J.trilha = null; Som.modo = 'menu'; cam.clearViewOffset();
    for (const q of ['#inicio', '#hud', '#cartao', '#guiche', '#cams', '#painel']) $(q).hidden = true; document.body.classList.remove('oculta', 'trevas', 'quase');
    $('#carga b').textContent = 'Entrando no parque'; $('#carga').style.backgroundImage = 'linear-gradient(#050a1a55,#050a1acc),url(img/estacoes/lobby.webp?v=1)'; Som.prepara(['lobby-troca', 'lobby-compra', 'lobby-trancado']); $('#carga').classList.remove('some'); const ate = (p, s) => Promise.race([p, new Promise(f => setTimeout(f, s * 1000))]);
    await ate(Promise.all([Pecas.carrega(), Pecas.lobby(), PIN.lobby().espera, PIN.enfeites().espera, PIN.estacao('praca'), boneco(corpo(h)).catch(() => { }), new Promise(f => setTimeout(f, 350))]), 12); if (J.modo !== 'lobby') return; this.fala = null; $('#fala').hidden = true;
    const M = J.M = new Mapa(cena, 'praca', 12, 'lobby'); M.fechar([{ x: 0, z: 0 }]); M.zonas[0].value = 1; sombraLocal(M); J.run = { n: 1, h, up: {}, vida: 3, max: 3, ing: dados.ing, itens: [], cons: 0 }; this.poe(h); noite(0);
    const v = this.volta || [0, 37.5, 0]; Object.assign(P, { x: v[0], z: v[1], y: 0, vx: 0, vy: 0, vz: 0, yaw: v[2], fol: 100, cansado: 0, agacha: false, corre: false, correT: false, luz: true, inv: 0, esc: null, poder: 0, cd: 0, doce: 0, amuleto: false, hist: [], turbo: false, pulo: 0, invis: false, ch: true, reparo: null, rebob: null, presa: 0, choque: 0, escudo: 0, jato: 0, queima: 0, mestra: false }); camYaw = v[2]; camPit = .1; J.relCamera = 0; J.lento = 0; J.fov = 0;
    for (const k in LOCAIS) { const o = LOCAIS[k]; this.ponto(o, { t: 'modo', k, txt: k === 'exp' ? 'Embarcar na Expedição' : o.breve ? 'Ver ' + o.nome : 'Jogar ' + o.nome }); }
    this.ponto(EXTRAS.loja, { t: 'loja', txt: 'Abrir a loja' }); this.ponto(EXTRAS.camarim, { t: 'camarim', txt: 'Abrir o Camarim' }); this.estatuas(); this.circulos(); this.turma = []; this.atendentes(); resetInput(); const subiu = Perfil.premio(); this.pinta(); $('#hud').hidden = false; J.fase = 'jogo'; quadro(0, 1); $('#carga').classList.add('some');
    if (!dados.viuLobby) { dados.viuLobby = 1; salva(); avisa('Este é o lobby', 'Suba no trem para jogar ou passeie pela praça.', 5); } else if (!dados.viuEstrelas) { dados.viuEstrelas = 1; salva(); avisa('Novidade: Camarim', 'As roupas agora custam estrelas. Você ganhou 60 para começar!', 6); } else if (subiu) subiu();
  },
  ponto(o, c) { J.coisas.push(Object.assign(c, { x: o.x + Math.sin(o.ry) * o.d, z: o.z + Math.cos(o.ry) * o.d, r: o.r })); },
  poe(h) { if (P.rig) { descartar(P.rig.root); J.rigs.splice(J.rigs.indexOf(P.rig), 1); } P.f = FICHA[h]; P.rig = rig(() => new Boneco(corpo(h), { sombra: .5, pele: pele(h) })); J.run.h = h; },
  // os vilões param na pose e viram pedra; depois do primeiro quadro não gastam mais nada
  estatuas() {
    for (const k in ESTATUAS) { const [x, z, ry] = ESTATUAS[k], r = rig(() => new Boneco(k, { sombra: .1, pele: PEDRA })); r.root.position.set(x, .76, z); r.root.rotation.y = ry; r.fica = 0; r.pedra = 1; J.coisas.push({ t: 'estatua', k, x: x + Math.sin(ry) * 2, z: z + Math.cos(ry) * 2, r: 2, txt: 'Ver ' + FICHAV[k].nome }); }
  },
  // luz que gira dentro dos círculos abertos
  circulos() { this.discos = Object.keys(POSTOS).filter(k => !lugar(k).breve).map(k => { const o = lugar(k), m = discoFx('#ffc86a', 3); m.position.set(o.x + Math.sin(o.ry) * o.d, o.d ? .09 : .19, o.z + Math.cos(o.ry) * o.d); m.scale.setScalar(o.d ? 1.25 : 1.6); m.u.a.value = .55; J.M.raiz.add(m); return m; }); },
  // um herói atende em cada lugar. O que está com o jogador sai do posto, e quem espera na porta da Aventura cobre a falta
  atendentes() {
    // a Lucky é a dona da loja e fica lá mesmo quando você joga com ela
    const quem = {}; for (const k in POSTOS) quem[k] = POSTOS[k].h; for (const k in quem) if (k !== 'loja' && quem[k] === J.heroi) { quem[k] = quem.aventura; quem.aventura = null; break; }
    const velha = this.turma; this.turma = Object.keys(quem).filter(k => quem[k]).map(k => { const o = lugar(k), [a, b] = POSTOS[k].p, s = Math.sin(o.ry), c = Math.cos(o.ry), x = o.x + a * c + b * s, z = o.z - a * s + b * c, yaw = o.ry - Math.sign(a) * .5; return { posto: k, k: quem[k], x, z, casa: yaw, yaw, r: null, n: 0 }; });
    for (const v of velha) { const n = this.turma.find(a => a.k === v.k); if (n) n.r = v.r; else if (v.r) { J.rigs.splice(J.rigs.indexOf(v.r), 1); descartar(v.r.root); } }
  },
  atende(dt) {
    let perto = null, md = 5, criou = false; for (const a of this.turma) {
      const d = Math.hypot(P.x - a.x, P.z - a.z), ve = d < (leve ? 24 : 36); if (d < md) { md = d; perto = a; } if (a.r) a.r.root.visible = ve; if (!ve) continue;
      if (!a.r) { if (criou) continue; criou = true; a.r = rig(() => new Boneco(a.k, { sombra: .5 })); }
      a.yaw += angDiff(a.yaw, d < 5 ? Math.atan2(P.x - a.x, P.z - a.z) : a.casa) * (1 - Math.exp(-dt * 5)); a.r.root.position.set(a.x, J.M.piso(a.x, a.z, .3), a.z); a.r.root.rotation.y = a.yaw; a.r.anima(dt, { v: 0, pose: d < 5 ? POSES[a.k] : null });
    }
    if (perto === this.fala) return; this.fala = perto; const e = $('#fala'); e.hidden = !perto; if (!perto) return; const f = POSTOS[perto.posto].f; cara(e.querySelector('i'), perto.k, 2); e.querySelector('b').textContent = FICHA[perto.k].nome; if (perto.k === 'lucky') Som.solta('voz-lucky-escolha', .6); e.querySelector('span').textContent = f[perto.n++ % f.length];
  },
  vivos(dt) { for (const r of J.rigs) if (r.pedra) r.root.visible = Math.hypot(r.root.position.x - P.x, r.root.position.z - P.z) < (leve ? 30 : 44); for (const r of J.rigs) if (r.pedra && r.fica < 12 && (r.malha || r.velho)) { r.fica++; r.anima(.05, { v: 0, corre: 1, ataca: 1 }); } },
  passo(dt) {
    J.rel += dt; this.vivos(dt); if (J.painel) return; P.fol = 100; jogador(dt); this.atende(dt); for (const m of this.discos) m.u.t.value += dt;
    const t = foco ? foco.txt : ''; hE.a.hidden = !t; if (t) põe(hE.as, (document.body.classList.contains('toque') ? '' : 'E • ') + t); if (foco && foco !== this.ult) Som.fx('tecla', 1); this.ult = foco; Rosto.passo();
  },
  pinta() { J.run.ing = dados.ing; hud(true); Missoes.botao(); cara($('#b-trocar i'), J.heroi, 2); $('#b-trocar').hidden = false; },
  usa(c) { Som.liga(); Som.fx('clique'); if (c.t === 'loja' || c.t === 'camarim') return this.abre(c.t); if (c.t === 'estatua') return this.vilao(c.k); this.modo(c.k); if (LOCAIS[c.k].breve) Som.fx('trancado'); },

  // ---------- cartões ----------
  cartaz(html, liga, cls) { J.pausa = true; resetInput(); cartao(html, c => { const b = c.querySelector('[data-a=volta]'); if (b) b.onclick = () => { Som.fx('clique'); this.fecha(); }; liga && liga(c); }, cls); },
  fecha() { $('#cartao').hidden = true; J.pausa = false; },
  modo(k) {
    const o = LOCAIS[k], run = k === 'exp' && dados.run, mala = dados.mala.length && k !== 'porta' ? `<p>${dados.mala.length > 1 ? dados.mala.length + ' itens comprados vão' : 'Um item comprado vai'} na mochila de uma partida nova.</p>` : '', f = FICHA[J.heroi];
    if (o.breve) return this.cartaz(`<div class="cx local breve" style="--c:${o.cor}"><i style="background-image:url(img/modos/${k}.webp?v=1)">${ic('cadeado')}</i><div class="cx"><h3>Em breve</h3><h2>${o.nome}</h2><p>${o.desc}</p><p>Este lugar ainda está trancado. Ele abre em uma próxima versão.</p><div class="linha"><button class="cta" data-a="volta">Voltar</button></div></div></div>`);
    this.cartaz(`<div class="cx local"><i style="background-image:url(img/modos/${k}.webp?v=1)"></i><div class="cx"><h3>${o.marca()}</h3><h2>${o.nome}</h2><p>${o.desc}</p>${run ? `<p>Você tem uma viagem salva com ${FICHA[run.h].nome}, na estação ${run.n}. Começar outra apaga essa.</p>` : mala}<div class="linha">${run ? `<button class="cta" data-a="segue">Continuar viagem</button><button class="sec" data-a="joga">Nova com ${f.nome}</button>` : `<button class="cta" data-a="joga">${k === 'porta' ? 'Começar o turno' : 'Jogar com ' + f.nome}</button>`}<button class="sec" data-a="volta">Voltar</button></div></div></div>`, c => {
      const ir = f => () => { Som.fx('apito'); this.volta = [P.x, P.z, camYaw]; this.fecha(); $('#b-trocar').hidden = $('#b-missoes').hidden = true; document.body.classList.remove('lobby'); if (k !== 'exp') return f(); this.volta = null; $('#fala').hidden = true; Viagem.partida(f); if (Jogo.manual) Viagem.termina(); }; c.querySelector('[data-a=joga]').onclick = ir(() => { if (k === 'porta') return Porteiro.inicia(); J.modo = k; novo(); }); const s = c.querySelector('[data-a=segue]'); if (s) s.onclick = ir(seguir);
    });
  },
  vilao(k) { const f = FICHAV[k], q = Object.keys(TEMAS).find(t => TEMAS[t].vilao === k), T = TEMAS[q]; $('#cartao').style.setProperty('--capa', `url(img/estacoes/${q || 'praca'}.webp?v=1)`); this.cartaz(`<div class="cx vilao"><img src="img/${k}.jpg" alt="${f.nome}"><div class="cx"><h3>${T ? 'Mais visto em: ' + T.nome : 'Aparece em qualquer estação'}</h3><h2>${f.nome}</h2><h3>${f.titulo}</h3><p>${f.dica}</p><div class="linha"><button class="cta" data-a="volta">Entendi</button></div></div></div>`); },
  pausa(v) {
    if (!v) return this.fecha(); if (J.painel) return;
    this.cartaz(`<div class="cx"><h2>Lobby</h2><p>Escolha o modo andando pela praça. O trem leva à Expedição, a sala de telas ao Amanhecer o quiosque à Bilheteria 13 e a porta roxa ao Depois da Meia-Noite. A tenda é o Camarim, a loja de roupas.</p><div class="linha"><button class="cta" data-a="volta">Continuar</button><button class="sec" data-a="di">Diário</button><button class="sec" data-a="op">Ajustes</button><button class="sec" data-a="aj">Como jogar</button><button class="sec" data-a="in">Tela inicial</button></div></div>`, c => {
      const de = () => { J.pausa = false; this.pausa(true); }, q = (a, f) => c.querySelector(`[data-a=${a}]`).onclick = () => { Som.fx('clique'); f(); }; q('di', () => diario(de)); q('op', () => ajustes(de)); q('aj', () => ajuda(de)); q('in', () => { this.volta = null; J.pausa = false; $('#b-trocar').hidden = $('#b-missoes').hidden = true; limpa(); J.M = null; inicio(); });
    });
  },

  // ---------- trocar personagem e loja: o herói aparece no palco da estação ----------
  abre(tipo) {
    if (J.modo !== 'lobby' || J.fase !== 'jogo' || J.pausa || J.painel) return; Som.liga(); Som.fx('clique'); resetInput(); J.painel = tipo; this.aba = { loja: 'comprar', camarim: 'visual' }[tipo] || 'heroi'; this.onde = [P.x, P.z, P.yaw, camYaw, camPit]; this.demo = 0; J.giro = 0; J.vista = false;
    for (const a of this.turma) if (a.r) a.r.root.visible = false; this.k = tipo === 'loja' ? HEROIS.find(k => !livre(k)) || J.heroi : J.heroi; this.vis = dados.visual[this.k] || ''; $('#hud').hidden = true; $('#painel').hidden = false; $('#l-tit').textContent = { loja: 'Loja do parque', camarim: 'Camarim' }[tipo] || 'Trocar personagem';
    P.x = 0; P.z = PALCO; J.cena = dt => this.camera(dt); this.mostra(true);
  },
  sai() {
    if (this.demo > 0) this.fimDemo(); Som.fx('clique'); J.painel = null; J.cena = null; cam.clearViewOffset(); tamanho(); if (this.disco) { descartar(this.disco); this.disco = null; } const o = this.onde; Object.assign(P, { x: o[0], z: o[1], yaw: o[2], y: 0, vx: 0, vz: 0, vy: 0, rebob: null, hist: [], ux: o[0], uz: o[1] }); camYaw = o[3]; camPit = o[4]; this.poe(J.heroi); this.atendentes(); this.fala = null; $('#fala').hidden = true; $('#painel').hidden = true; $('#hud').hidden = false; this.pinta(); quadro(0, 1);
  },
  tecla(k) { if (k === 'escape') this.sai(); if (k === 'arrowright') this.anda(1); if (k === 'arrowleft') this.anda(-1); },
  lista() { return HEROIS.filter(k => this.aba === 'comprar' ? !livre(k) : livre(k)); },
  anda(d) { const l = this.lista(); if (!l.length || this.demo > 0) return; Som.fx('clique'); this.escolhe(l[(l.indexOf(this.k) + d + l.length) % l.length]); },
  escolhe(k) { if (this.demo > 0) return; if (!$('#painel').hidden) Som.escolha(k); this.k = k; this.vis = dados.visual[k] || ''; this.mostra(true); },
  mostra(novo) {
    const k = this.k, f = FICHA[k], v = this.vis; $('#painel').style.setProperty('--h', f.cor); if (novo && J.run.h !== k || !P.rig) this.poe(k); if (J.vista) { J.vista = false; $('#b-meia').setAttribute('aria-pressed', false); } const c = corpoCom(k, v); if (P.rig.k !== c) P.rig.veste(c); P.rig.pinta(VISUAIS[v] || null);
    if (novo) { J.giro = 0; this.troca = 1; if (this.disco) descartar(this.disco); this.disco = discoFx(f.cor, 3); this.disco.position.set(0, .19, PALCO); this.disco.scale.setScalar(1.7); J.M.raiz.add(this.disco); Par.nuvem(20, 0, 1.1, PALCO, 3.2, [f.cor, '#fff0c0'], { f: 3, r: .15, v: 1, sobe: .6, at: 1 }); }
    this.tela();
  },
  ficha(k) { const f = FICHA[k]; return `<article id="ficha"><header><h2>${f.nome}</h2><p>${f.papel}</p></header><p id="f-poder"><b>${f.poder}</b> ${f.desc}</p><div id="f-atr">${ATR.map((n, i) => `<span class="${i === f.melhor ? 'melhor' : ''}"><em style="--i:${i}"></em>${n}<i>${[1, 2, 3, 4, 5].map(q => `<u class="${q <= f.at[i] ? 'c' : ''}"></u>`).join('')}</i><small>${f.vale[i]}</small></span>`).join('')}</div><p id="f-grupo"><b>Correndo:</b> ${f.corre} metros por segundo, por ${f.vale[1]}. O vilão mais rápido faz ${String(VILAO_MEIA).replace('.', ',')}.</p><p id="f-ponto"><b>Ponto forte:</b> ${ATR_FX[f.melhor]}.</p></article>`; },
  tela() {
    const loja = J.painel === 'loja', cam_ = J.painel === 'camarim', k = this.k, f = FICHA[k], a = this.aba, b = $('#l-ok'); $('#l-ing').innerHTML = (cam_ ? ic('estrela') + dados.estr : ic('ingresso') + dados.ing) + '<b>Como ganhar</b>';
    $('#l-abas').hidden = cam_; $('#l-abas').innerHTML = (loja ? [['comprar', 'Personagens'], ['item', 'Itens']] : [['heroi', 'Personagem'], ['visual', 'Visual']]).map(([i, n]) => `<button data-aba="${i}" aria-pressed="${i === a}">${n}</button>`).join('');
    const rostos = l => `<div id="rostos">${l.map(h => `<button data-k="${h}" aria-label="${FICHA[h].nome}" aria-pressed="${h === k}"><i class="cara" data-c="${h}"></i>${livre(h) ? '' : `<em>${ic('ingresso')}${FICHA[h].preco}</em>`}</button>`).join('')}</div>`;
    const ficha = this.ficha(k);
    let h = '', ok = '', pode = true, falta = 0, moeda = 'ingresso';
    if (a === 'heroi') { h = rostos(this.lista()) + ficha; ok = k === J.heroi ? f.nome + ' já está com você' : 'Usar ' + f.nome; pode = k !== J.heroi; }
    if (a === 'comprar') { const l = this.lista(); if (l.length) { h = rostos(l) + ficha; ok = `Comprar por ${ic('ingresso')}${f.preco}`; falta = f.preco - dados.ing; } else { h = '<p class="vazio">Você já tem todos os personagens. Veja os visuais!</p>'; pode = false; ok = 'Turma completa'; } }
    if (a === 'visual') {
      h = (cam_ ? rostos(this.lista()) : '') + `<p class="dica">${visual(k, this.vis)?.desc || `Visuais de ${f.nome}. Só muda a aparência.`}</p><div class="visuais">${[['', { nome: 'Original', cor: f.cor, preco: 0 }], ...visuaisDe(k)].map(([i, s]) => `<button data-v="${i}" aria-pressed="${i === this.vis}">${s.id ? `<img src="img/visuais/${k}-${i}.webp?v=1" alt="">` : `<i style="background:${s.cor}"></i>`}<b>${s.nome}</b><small>${temVisual(k, i) ? (dados.visual[k] || '') === i ? 'Em uso' : 'Seu' : ic('estrela') + s.preco}</small></button>`).join('')}</div>`; const s = visual(k, this.vis), tem = temVisual(k, this.vis), uso = (dados.visual[k] || '') === this.vis;
      if (tem) { ok = uso ? 'Visual em uso' : 'Usar este visual'; pode = !uso; } else if (cam_) { ok = `Comprar por ${ic('estrela')}${s.preco}`; falta = s.preco - dados.estr; moeda = 'estrela'; } else { ok = 'À venda no Camarim'; pode = false; }
    }
    if (a === 'item') {
      const m = dados.mochila || 0, conta = i => dados.mala.filter(x => x === i).length; h = `<p class="dica">Comprados para a próxima partida: ${dados.mala.length} de ${vagas()} espaços.</p>@@<div class="itens">${[...Object.keys(PRECO_ITEM), 'mochila'].map(i => { const mo = i === 'mochila', n = mo ? 0 : conta(i), p = mo ? PRECO_MOCHILA[m] : PRECO_ITEM[i]; return `<button data-i="${i}" aria-pressed="${i === this.item}"><img src="img/itens/${i}.webp?v=1" alt=""><b>${mo ? 'Mochila' : ITEM[i][0]}</b><small>${p ? ic('ingresso') + p : 'Completa'}</small>${n ? `<em>${n}</em>` : ''}</button>`; }).join('')}</div>`; const i = this.item, mo = i === 'mochila', p = mo ? PRECO_MOCHILA[m] : PRECO_ITEM[i];
      if (!i) { ok = 'Escolha um item'; pode = false; } else { h = h.replace('@@', `<p class="dica forte">${mo ? p ? `Mais um espaço para sempre: de ${vagas()} para ${vagas() + 1}.` : 'Sua mochila já tem o maior tamanho: 6 espaços.' : ITEM[i][1] + '.'}</p>`); if (!p) { ok = 'Mochila completa'; pode = false; } else if (!mo && dados.mala.length >= vagas()) { ok = 'Não cabe mais nada'; pode = false; } else { ok = `Comprar por ${ic('ingresso')}${p}`; falta = p - dados.ing; } }
    }
    $('#l-corpo').innerHTML = h.replace('@@', ''); if (this.velha !== a + k) $('#l-corpo').scrollTop = 0; this.velha = a + k; if (a === 'visual') $('#l-corpo .visuais [aria-pressed=true]')?.scrollIntoView({ block: 'nearest' }); document.querySelectorAll('#l-corpo [data-c]').forEach(e => cara(e, e.dataset.c, e.dataset.c === k ? 2 : 0)); b.innerHTML = falta > 0 ? `Faltam ${ic(moeda)}${falta}<small>Ver como ganhar</small>` : ok; b.disabled = !pode; b.classList.toggle('falta', falta > 0); $('#alternar').hidden = a === 'item';
  },
  confirma() {
    if (this.demo > 0) return; const a = this.aba, k = this.k, paga = (p, m = 'ing') => { if (dados[m] < p) { Moedas.abre(); return false; } dados[m] -= p; Som.fx('compra'); return true; };
    if (a === 'heroi') { J.heroi = dados.heroi = k; salva(); Som.fx('troca'); Som.elenco && Som.elenco(k, []); J.poseT = 1.4; return this.sai(); }
    if (a === 'comprar') { if (!paga(FICHA[k].preco)) return; dados.livres.push(k); salva(); Som.solta('voz-lucky-vitoria', .7); Par.nuvem(40, 0, 1.2, PALCO, 5, ['#ffe08a', FICHA[k].cor, '#fff'], { f: 3, r: .18, v: 1.4, sobe: 1 }); this.recado(`${FICHA[k].nome} agora faz parte da turma. Use o botão Trocar personagem.`); const l = this.lista(); if (l.length) this.escolhe(l[0]); else this.tela(); return; }
    if (a === 'visual') { const v = this.vis; if (!temVisual(k, v)) { if (!paga(visual(k, v).preco, 'estr')) return; (dados.visuais[k] ||= []).push(v); this.recado(`Visual ${visual(k, v).nome} é seu e já está em uso.`); } else Som.fx('certo'); dados.visual[k] = v; salva(); Par.nuvem(24, 0, 1.2, PALCO, 4, ['#ffe08a', '#fff'], { f: 3, r: .16, v: 1.2, sobe: 1 }); return this.tela(); }
    const i = this.item; if (!paga(i === 'mochila' ? PRECO_MOCHILA[dados.mochila || 0] : PRECO_ITEM[i])) return; if (i === 'mochila') dados.mochila = (dados.mochila || 0) + 1; else dados.mala.push(i); salva(); this.tela();
  },
  recado(t) { const e = document.createElement('div'); e.className = 'recado'; e.setAttribute('role', 'status'); e.textContent = t; $('#painel').append(e); setTimeout(() => e.remove(), 3600); },
  meiaNoite() {
    if (this.demo > 0) return; const v = J.vista = !J.vista, k = this.k; $('#b-meia').setAttribute('aria-pressed', v); P.rig.veste(v ? k + '-noite' : corpoCom(k, this.vis)); if (v) { const c = NOITE[k].c; Som.fx('fantasma'); domoFx(0, 1, PALCO, 2.6, c, .8); Par.nuvem(26, 0, 1.1, PALCO, 3.6, [c, '#2a0a48'], { r: .22, r1: .04, v: 1, at: 1.4, ad: .6 }); } else Som.fx('mariposa');
  },
  mostraPoder() {
    if (this.demo > 0) return; if (J.vista) this.meiaNoite(); const k = this.k, f = FICHA[k]; this.demo = 2.6; Object.assign(P, { x: 0, y: .16, z: PALCO, vx: 0, vz: 0, inv: 0, hist: Array.from({ length: 16 }, (_, i) => [Math.sin(i * .42) * 2.1, 0, PALCO - 1.6 + Math.cos(i * .42) * 1.3]).concat([[0, .16, PALCO]]), f, esc: null, rebob: null }); const y = camYaw; camYaw = Math.PI * .82; Poder[k](); faixa(k, f.poder, f.cor); Som.fx('impacto'); camYaw = y;
  },
  fimDemo() { this.demo = 0; P.jato = P.escudo = 0; P.invis = P.turbo = false; P.doce = P.poder = 0; P.rebob = null; for (const c of J.coisas) c.ima = 0; for (const e of J.fx) e.t = Math.max(e.t, e.d - .3); P.rig.tint.value.setScalar(1); },
  camera(dt) {
    const a = P.rig, k = this.k; this.troca = Math.max(0, (this.troca || 0) - dt * 2.6); const pulo = Math.sin(Math.min(1, 1 - this.troca) * Math.PI) * .5;
    if (P.rebob && this.demo > 0) { rebobina(dt, a); a.root.position.set(P.x, P.y, P.z); a.root.rotation.y = P.yaw; } else { a.root.position.set(0, .16 + pulo, PALCO); a.root.rotation.y = Math.PI + .34 + J.giro + Math.sin(J.t * .85) * .12 + this.troca * 2.4; a.anima(dt, { pose: POSES[k], ar: pulo > .2 }); } a.root.visible = true; a.tint.value.setScalar(P.invis ? .5 : 1);
    if (this.demo > 0) { this.demo -= dt; const y = camYaw; camYaw = Math.PI * .82; J.run.h = k; poderPasso(dt); camYaw = y; if (this.demo <= 0) this.fimDemo(); } if (this.disco) this.disco.u.t.value += dt;
    const alto = ({ mel: .04, zaza: .05, eco: .32, luna: .1, lucky: .3 }[k] || 0) + (a.tam - 1) * 1.7, y = .98 + alto * .5, dist = 4.3 + alto; cam.fov = 44; cam.position.set(0, y + .18, PALCO - dist); cam.lookAt(0, y, PALCO); cam.setViewOffset(innerWidth, innerHeight, innerWidth * .235, -innerHeight * .01, innerWidth, innerHeight);
    U.uFP.value.set(.8, 3.4, PALCO - 3.4); U.uFD.value.set(-.15, -.55, .8).normalize(); U.uFC.value.set(1, .86, .7); J.M.luzes(0, PALCO + 1); J.M.corta(0, PALCO, D_VER); Clima.trem(dt, J.M.trem, .7);
  },
  liga() {
    $('#b-trocar').onclick = () => this.abre('trocar'); $('#b-missoes').onclick = () => Missoes.abre(); $('#l-ing').onclick = () => Moedas.abre(); $('#b-moedas').onclick = () => { if (J.modo === 'lobby' && J.fase === 'jogo' && !J.pausa && !J.painel) Moedas.abre(); }; $('#b-perfil').onclick = () => Perfil.abre(); $('#l-fecha').onclick = () => this.sai(); $('#l-ok').onclick = () => this.confirma(); $('#anterior').onclick = () => this.anda(-1); $('#proximo').onclick = () => this.anda(1); $('#b-ver').onclick = () => { Som.liga(); this.mostraPoder(); }; $('#b-meia').onclick = () => { Som.liga(); this.meiaNoite(); };
    $('#l-abas').onclick = e => { const a = e.target.closest('button')?.dataset.aba; if (!a || a === this.aba || this.demo > 0) return; Som.fx('clique'); this.aba = a; this.item = null; const l = this.lista(); if (a !== 'item' && l.length && !l.includes(this.k)) this.escolhe(l.includes(J.heroi) ? J.heroi : l[0]); else { this.vis = dados.visual[this.k] || ''; this.mostra(); } };
    $('#l-corpo').onclick = e => { const b = e.target.closest('button'); if (!b || this.demo > 0) return; Som.fx('clique'); const d = b.dataset; if (d.k) this.escolhe(d.k); else if ('v' in d) { this.vis = d.v; this.mostra(); } else if (d.i) { this.item = d.i; this.tela(); } };
    const area = $('#palco'); let x; area.onpointerdown = e => { x = e.clientX; area.setPointerCapture(e.pointerId); }; area.onpointermove = e => { if (area.hasPointerCapture(e.pointerId)) { J.giro += (e.clientX - x) * .015; x = e.clientX; } };
  }
};
