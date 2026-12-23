import {
  heroes,
  names,
  acts,
  act,
  goal,
  near,
  create,
  start,
  advance,
  buy,
  step,
  price,
} from './world.js'
import { sound, burst } from './fx.js'
const $ = (s) => document.querySelector(s),
  menu = $('#main-menu'),
  game = $('#game'),
  board = $('#board'),
  modal = $('dialog')
const key = 'kings.eclipse.v3'
let p,
  slot,
  armed = false,
  busy = false,
  log = '',
  saves = {},
  legacy = {},
  storage = true
function warn() {
  storage = false
  $('#warning').textContent =
    'Armazenamento indisponível. Progresso apenas nesta sessão.'
}
try {
  saves = JSON.parse(localStorage.getItem(key) || '{}') || {}
  legacy = JSON.parse(localStorage.getItem('sov_rpg_saves') || '{}') || {}
} catch {
  warn()
}
function save() {
  saves[slot] = p
  if (storage)
    try {
      localStorage.setItem(key, JSON.stringify(saves))
    } catch {
      warn()
    }
}
const face = (id) =>
  '<i style="background-position:' +
  ((id % 4) * 100) / 3 +
  '% ' +
  (Math.floor(id / 4) * 100) / 3 +
  '%"></i>'
function pop(tag, title, body, options) {
  modal.innerHTML = '<small>' + tag + '</small><h2>' + title + '</h2>' + body
  options.forEach(([label, fn, style = '']) => {
    let b = document.createElement('button')
    b.innerHTML = label
    b.className = style
    b.disabled = !fn
    b.onclick = fn
    modal.append(b)
  })
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
modal.oncancel = (e) => e.preventDefault()
function home() {
  modal.close()
  menu.hidden = false
  game.hidden = true
  armed = false
  p = null
}
function slots() {
  pop('CAMPANHA', 'Escolha uma jornada', '', [
    ...['slot1', 'slot2', 'slot3'].map((s, i) => {
      let data = saves[s] ?? legacy[s],
        id = data?.id ?? (data?.class === 'wizard' ? 1 : 0)
      return [
        data
          ? face(id) +
            heroes[id][0] +
            ' • Nv. ' +
            Number(data.level) +
            '<br>Fase ' +
            Number(data.phase) +
            (saves[s] ? '' : ' • Importar 2.6')
          : '＋ Nova jornada ' + (i + 1),
        () => {
          slot = s
          if (data) {
            p = saves[s] || create(id, data)
            enter()
          } else choose()
        },
      ]
    }),
    ['Voltar', home],
  ])
}
function choose() {
  pop('NOVA JORNADA', 'Escolha seu herói', '', [
    ...heroes.map(([name, role, skill, desc, h, a, d], id) => [
      face(id) +
        '<b>' +
        name +
        ' · ' +
        role +
        '</b><br>' +
        h +
        ' PV · ' +
        a +
        ' ATQ · ' +
        d +
        ' DEF<br>' +
        skill +
        ' — ' +
        desc,
      () => {
        p = create(id)
        enter()
      },
      'pick',
    ]),
    ['Voltar', slots],
  ])
}
function enter() {
  menu.hidden = true
  game.hidden = false
  armed = false
  log = 'Toque em uma carta vizinha iluminada.'
  save()
  draw()
  stage()
}
function stage() {
  const [place, boss, story, power] = act(p)
  if (p.stage === 'intro')
    pop(
      'FASE ' + p.phase + '   /   CICLO ' + Math.ceil(p.phase / 5),
      place,
      '<p>' +
        story +
        '</p>' +
        face(boss) +
        '<p><b>' +
        names[boss] +
        '</b><br>' +
        power +
        '</p>',
      [
        [
          'Entrar na masmorra',
          () => {
            p.stage = 'play'
            save()
            modal.close()
          },
          'gold',
        ],
        ['Menu', home],
      ],
    )
  else if (p.stage === 'dead')
    pop(
      'FASE ' + p.phase,
      'O sino silenciou',
      '<p>Volte ao início da fase com os atributos que tinha ao entrar.</p>',
      [
        [
          'Tentar novamente',
          () => {
            p = start(structuredClone(p.checkpoint))
            enter()
          },
          'gold',
        ],
        ['Menu', home],
      ],
    )
  else if (p.stage === 'won')
    pop(
      'SELO ' + p.phase + ' • ' + names[boss] + ' CAIU',
      boss === 12 ? 'O sol voltou a Valdora' : 'Escolha uma bênção',
      '<p>' +
        (boss === 12
          ? 'Mira puxa o fio vermelho. Os nomes escapam da coroa e as cadeiras voltam a ser ocupadas. A campanha terminou. Um novo ciclo, mais difícil, aguarda você.'
          : 'A passagem para ' + acts[p.phase % 5][0] + ' se abriu.') +
        ' Sua vida será restaurada ao avançar.</p>',
      [
        ...[
          ['atk', 'Espada • +2 ataque'],
          ['def', 'Escudo • +1 defesa'],
          ['maxHp', 'Coração • +14 vida máxima'],
        ].map(([k, l]) => [
          l,
          () => {
            advance(p, k)
            enter()
          },
        ]),
        ['Salvar e voltar ao menu', home],
      ],
    )
  else modal.close()
}
function guide() {
  pop(
    'REGRAS',
    'Como jogar',
    '<p>Toque em uma das cartas vizinhas com borda clara. Cada ataque usa um turno. Se o inimigo sobreviver, ele revida. Ao vencer, você ocupa a casa dele.</p><p>O coração indica vida e a espada, ataque. A defesa reduz o golpe. Aranhas causam +2 de veneno e bruxas drenam 2 de vida. Baús podem esconder armadilhas.</p><p>A cada 4 ataques, ative o especial e escolha um inimigo vizinho. Ao cumprir a meta, o chefe surge atrás de você e seu especial recarrega. Vença para seguir.</p>',
    [['Entendi', () => (p ? pause() : modal.close()), 'gold']],
  )
}
function pause() {
  pop(
    'JORNADA ' + slot.slice(-1) + ' • NÍVEL ' + p.level,
    heroes[p.id][0],
    '<p>' +
      heroes[p.id][2] +
      ' — ' +
      heroes[p.id][3] +
      '</p><p>' +
      p.totalKills +
      ' abates · ' +
      p.achievements.length +
      ' conquistas<br>Crítico ' +
      Math.round(100 * p.critChance) +
      '% · Esquiva ' +
      Math.round(100 * p.dodgeChance) +
      '%</p><p>' +
      names[act(p)[1]] +
      ' • ' +
      act(p)[3] +
      '</p>',
    [
      ['Continuar', () => modal.close(), 'gold'],
      ['Como jogar', guide],
      ['Crônica e conquistas', journal],
      [
        'Som ' +
          ($('#music').textContent.includes('ligado')
            ? '• desligar'
            : '• ligar'),
        () => {
          $('#music').click()
          pause()
        },
      ],
      ['Salvar e voltar ao menu', home],
      [
        'Apagar esta jornada',
        () =>
          pop(
            'JORNADA ' + slot.slice(-1),
            'Apagar progresso?',
            '<p>O progresso desta jornada na versão 3 será perdido. A cópia da versão 2.6 permanece intacta.</p>',
            [
              ['Cancelar', pause],
              [
                'Apagar',
                () => {
                  p = false
                  save()
                  home()
                },
              ],
            ],
          ),
      ],
    ],
  )
}
function journal() {
  pop(
    'CICLO ' + Math.ceil(p.phase / 5),
    'Crônica',
    acts
      .map(
        ([name, id], i) =>
          '<p>' +
          (i < (p.phase - 1) % 5 ? '✓ ' : i === (p.phase - 1) % 5 ? '◆ ' : '') +
          name +
          ' · ' +
          names[id] +
          '</p>',
      )
      .join('') +
      '<p>' +
      act(p)[2] +
      '</p><div id="earned"></div>',
    [['Voltar', pause]],
  )
  $('#earned').textContent = p.achievements.join(' · ')
}
function shop() {
  pop('MERCADOR', 'Ouro • ' + p.gold, '<p>As melhorias são permanentes.</p>', [
    ...[
      ['hp', 'Curar até 25 PV', 32],
      ['atk', '+1 ataque', price(p)],
      ['def', '+1 defesa', price(p)],
    ].map(([k, l, c]) => [
      l + ' · ' + c + ' ouro',
      p.gold >= c && (k !== 'hp' || p.hp < p.maxHp)
        ? () => {
            buy(p, k)
            save()
            draw()
            shop()
          }
        : null,
    ]),
    ['Voltar', () => modal.close()],
  ])
}
function draw() {
  document.body.dataset.act = (p.phase - 1) % 5
  const boss = p.grid.find((e) => e?.boss)
  $('header').innerHTML =
    '<div class="row"><div><small>FASE ' +
    p.phase +
    ' · ' +
    (boss ? 'CHEFE' : p.kills + ' / ' + goal(p) + ' ABATES') +
    '</small><h3>' +
    act(p)[0] +
    '</h3></div><button id="pause">Menu</button></div><div class="row">' +
    face(p.id) +
    '<div class="bars"><b>' +
    names[p.id] +
    ' · Nv. ' +
    p.level +
    '</b> &nbsp; ' +
    p.hp +
    '/' +
    p.maxHp +
    ' PV<meter max="' +
    p.maxHp +
    '" value="' +
    p.hp +
    '"></meter><small>XP ' +
    p.xp +
    '/' +
    60 * p.level +
    ' · ATQ ' +
    p.atk +
    ' · DEF ' +
    p.def +
    '</small></div></div>'
  $('#pause').onclick = () => {
    if (!busy) pause()
  }
  board.replaceChildren()
  p.grid.forEach((e, i) => {
    let b = document.createElement('button'),
      id = e?.id ?? p.id,
      valid = near(p.pos, i) && (!armed || e?.hp)
    b.className =
      'card ' + (!e ? 'hero' : e.boss ? 'boss' : '') + (valid ? ' valid' : '')
    b.innerHTML =
      face(id) +
      '<strong>' +
      (!e ? 'Você' : names[id]) +
      '</strong><span>' +
      (e?.hp
        ? '♥ ' + e.hp + ' &nbsp; ⚔ ' + e.atk
        : !e
          ? p.guard
            ? 'Bloqueio ×' + p.guard
            : '◆'
          : id === 14
            ? '+20 PV'
            : id === 15
              ? '+1 ATQ'
              : '?') +
      '</span>'
    b.onclick = () => {
      if (!busy && valid) play(i)
    }
    board.append(b)
  })
  $('aside').innerHTML =
    '<div id="log"></div><div class="row"><button id="skill" class="' +
    (armed ? 'gold' : '') +
    '" ' +
    (p.charge < 4 ? 'disabled' : '') +
    '>' +
    heroes[p.id][2] +
    ' · ' +
    p.charge +
    '/4</button><button id="shop">Loja · ' +
    p.gold +
    ' ouro</button></div>'
  $('#log').textContent = armed
    ? 'Escolha o alvo ou toque no especial para cancelar.'
    : log
  $('#skill').onclick = () => {
    if (!busy) {
      armed = !armed
      draw()
    }
  }
  $('#shop').onclick = () => {
    if (!busy) shop()
  }
}
async function play(i) {
  const a = board.children[p.pos],
    b = board.children[i],
    x = b.offsetLeft - a.offsetLeft,
    y = b.offsetTop - a.offsetTop
  let result = step(p, i, armed)
  if (!result) return
  busy = true
  save()
  const { hit, hurt, move, msg, spawn, crit } = result
  a.style.zIndex = 4
  const shift = (k) => 'translate(' + x * k + 'px,' + y * k + 'px)'
  const anim = a.animate(
    [
      { transform: shift(0) },
      { transform: shift(move ? 1 : 0.48), offset: 0.65 },
      { transform: shift(move ? 1 : 0) },
    ],
    { duration: 300, easing: 'ease-out', fill: 'forwards' },
  )
  sound(armed ? 'spell' : hit ? 'hit' : 'item')
  await new Promise((r) => setTimeout(r, 125))
  burst(
    b,
    armed ? '#65faff' : crit ? '#fff789' : '#ffcb72',
    hit ? '−' + hit : '+',
    armed || spawn,
  )
  b.animate([{ filter: 'brightness(3)' }, { filter: 'none' }], 220)
  if (hurt) {
    burst(a, '#ff786a', '−' + hurt)
    board.animate(
      [
        { translate: '-4px 2px' },
        { translate: '4px -2px' },
        { translate: '0px' },
      ],
      160,
    )
  }
  if (hit) {
    let slash = document.createElement('em')
    slash.className = armed ? 'arc spell' : 'arc'
    b.append(slash)
  }
  await anim.finished
  log = msg
  armed = false
  draw()
  busy = false
  if (spawn || p.stage === 'won') sound('win')
  if (spawn) {
    const [, id, , power] = act(p)
    pop(
      'O GUARDIÃO DESPERTOU',
      names[id],
      face(id) +
        '<p>' +
        power +
        '</p><p>Seu especial está pronto. Ative-o antes de atacar.</p>',
      [['Enfrentar', () => modal.close(), 'gold']],
    )
    return
  }
  if (p.stage === 'dead') sound('dead')
  stage()
}
$('#begin').onclick = slots
$('#guide').onclick = guide
