export const heroes = [
  [
    'Darian',
    'Guerreiro',
    'Bastião',
    'Dano duplo e bloqueio do próximo golpe.',
    72,
    13,
    5,
    0.08,
    0.06,
  ],
  [
    'Eron',
    'Mago',
    'Nova astral',
    'Dano triplo sem armadura. Começa com 4 de mana.',
    70,
    12,
    4,
    0.19,
    0.1,
  ],
  [
    'Lyra',
    'Arqueira',
    'Flecha vital',
    'Dano duplo e recupera 18 de vida.',
    65,
    12,
    5,
    0.13,
    0.2,
  ],
]
export const names = [
  'Darian',
  'Eron',
  'Lyra',
  'Baú selado',
  'Esqueleto',
  'Goblin',
  'Bruxa',
  'Sentinela',
  'Orc',
  'Aranha',
  'Azrak',
  'Isolde',
  'Rei Odran',
  'Varkos',
  'Elixir',
  'Lâmina',
]
export const acts = [
  [
    'Cripta dos sinos',
    7,
    'O sino tocou treze vezes. Ao amanhecer, cada casa de Valdora tinha uma cadeira vazia. Na cripta, a Sentinela guarda uma lista de nomes. O primeiro é o seu.',
    'Carapaça • reduz 4 de dano a cada golpe par.',
    [4, 5, 9],
  ],
  [
    'Forja do abismo',
    10,
    'As letras queimam no papel. Azrak está fundindo os nomes dos desaparecidos em elos de uma coroa. Entre as brasas você escuta sua irmã Mira.',
    'Erupção • terceiro contra-ataque causa +10.',
    [8, 5, 4],
  ],
  [
    'Galeria de gelo',
    11,
    'Mira surge presa num espelho. “O rei queria que ninguém morresse”, diz ela. Isolde congelou os reflexos para impedir que os donos fugissem.',
    'Geada • cada segundo contra-ataque rouba 1 carga.',
    [6, 9, 4],
  ],
  [
    'Ninho das cinzas',
    13,
    'O espelho partido revela um túnel sob o trono. Varkos aquece a coroa com o próprio sopro. Mira marca a passagem com um fio vermelho.',
    'Sopro • a cada dois contra-ataques, +7 de dano.',
    [8, 6, 9],
  ],
  [
    'Trono do eclipse',
    12,
    'Odran oferece a vida eterna. Por trás do ouro, mil vozes pedem uma só coisa. Que a manhã volte. Quebre a coroa antes da última badalada.',
    'Ceifa • recupera 5 de vida ao ferir você.',
    [8, 6, 4, 9],
  ],
]
export const act = (p) => acts[(p.phase - 1) % 5]
export const goal = (p) => 4 + ((p.phase - 1) % 5)
export const near = (a, b) =>
  Math.abs((a % 3) - (b % 3)) +
    Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) ===
  1
export function create(id, old = {}) {
  const [, , , , maxHp, atk, def, critChance, dodgeChance] = heroes[id]
  let p = {
    id,
    maxHp,
    hp: maxHp,
    atk,
    def,
    critChance,
    dodgeChance,
    level: 1,
    phase: 1,
    kills: 0,
    totalKills: 0,
    xp: 0,
    gold: 0,
    luck: 1,
    killsByType: {},
    achievements: [],
    pos: 4,
    charge: 2,
    guard: 0,
    shop: 0,
  }
  for (const k of Object.keys(p))
    if (typeof p[k] === 'number' && Number.isFinite(old[k])) p[k] = old[k]
  p.achievements = Array.isArray(old.achievements) ? old.achievements : []
  p.killsByType = old.killsByType || {}
  p.hp = Math.min(p.maxHp, p.hp > 0 ? p.hp : p.maxHp)
  p.kills = Math.min(goal(p) - 1, p.kills)
  return start(p)
}
function card(p, boss = false) {
  const pool = act(p)[4],
    r = Math.random()
  const id = boss
    ? act(p)[1]
    : r < 0.11
      ? 14
      : r < 0.15
        ? 15
        : r < 0.26
          ? 3
          : pool[Math.floor(Math.random() * pool.length)]
  if ([14, 15, 3].includes(id)) return { id }
  const f = p.phase - 1
  const hp = boss
    ? 80 + 60 * Math.min(4, f) + 35 * Math.max(0, f - 4)
    : 15 + 6 * f + { 4: 1, 5: -4, 6: 2, 8: 7, 9: -2 }[id]
  return {
    id,
    boss,
    hp,
    max: hp,
    atk:
      (boss ? 16 : 10) +
      Math.floor(Math.min(4, f) * 4 + Math.max(0, f - 4) * 1.35) +
      (id === 8 ? 2 : 0),
    def: Math.floor(f * 0.7) + (boss ? 3 : id === 8 ? 2 : 0),
    turn: 0,
  }
}
// Integers are tiles of the magic atlas. The hand, draw and discard piles partition the deck.
export const runes = {
  7: ['Emboscada', 1, '+35% de dano. Marca por 2 golpes.'],
  8: ['Centelha', 2, '+75% de dano. Atinge qualquer inimigo.'],
  9: ['Égide', 2, 'Bloqueia o revide deste golpe ou o próximo.'],
  11: ['Meteoro', 3, 'Dano duplo. Ignora armadura.'],
  12: ['Colheita', 2, 'Recupera 45% do dano efetivo.'],
  13: ['Geada', 3, '+20% de dano e impede o revide.'],
}
export function explain(p, k) {
  return (
    runes[k][2] + (p.mastery[k] ? ' +' + p.mastery[k] * 20 + '% do ATQ.' : '')
  )
}
function drawRune(p) {
  if (!p.pile.length) {
    p.pile = p.discard.splice(0)
    for (let i = p.pile.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[p.pile[i], p.pile[j]] = [p.pile[j], p.pile[i]]
    }
  }
  p.hand.push(p.pile.pop())
}
export function prepare(p) {
  p.mastery ??= {}
  if (!p.hand) {
    p.hand = []
    p.pile = []
    p.discard = [7, 8, 9, 11, 12, 13]
    p.mana = p.id === 1 ? 4 : 3
    for (let j = 0; j < 3; j++) drawRune(p)
  }
}
export function valid(p, i, k) {
  const e = p.grid[i]
  return (
    p.stage === 'play' &&
    !!e &&
    (near(p.pos, i) || k === 8) &&
    (!k ||
      (e.hp > 0 &&
        (k === true
          ? p.charge >= 4
          : p.hand.includes(k) && p.mana >= runes[k][1])))
  )
}
export function intent(e) {
  const n = e.turn + 1
  if (e.id === 10 && n % 3 === 0) return 'Erupção +10'
  if (e.id === 13 && n % 2 === 0) return 'Sopro +7'
  if (e.id === 11 && n % 2 === 0) return 'Rouba carga'
  if (e.id === 7 && n % 2 === 0) return 'Armadura +4'
  if (e.id === 12) return 'Ceifa +5'
  return ''
}
export function start(p) {
  p.hand = null
  prepare(p)

  p.grid = Array.from({ length: 12 }, (_, i) => (i === p.pos ? null : card(p)))
  p.stage = 'intro'
  p.checkpoint = {
    ...p,
    mastery: { ...p.mastery },
    hand: null,
    pile: null,
    discard: null,
    grid: undefined,
    checkpoint: undefined,
    killsByType: { ...p.killsByType },
    achievements: [...p.achievements],
  }
  return p
}
export function advance(p, perk, upgrade) {
  prepare(p)
  if (upgrade && runes[upgrade])
    p.mastery[upgrade] = (p.mastery[upgrade] || 0) + 1
  p[perk] += perk === 'maxHp' ? 14 : perk === 'atk' ? 2 : 1
  p.phase++
  p.kills = 0
  p.guard = 0
  p.hp = p.maxHp
  p.charge = 2
  start(p)
}
export function price(p) {
  return 22 + p.shop * 12
}
export function buy(p, k) {
  const cost = k === 'hp' ? 32 : price(p)
  if (p.gold < cost || p.stage !== 'play' || (k === 'hp' && p.hp === p.maxHp))
    return
  p.gold -= cost
  if (k === 'hp') p.hp = Math.min(p.maxHp, p.hp + 25)
  else {
    p[k]++
    p.shop++
  }
}
export function step(p, i, special = false) {
  prepare(p)
  if (!valid(p, i, special)) return
  const rune = typeof special === 'number' ? special : 0
  special = special === true
  let response = '',
    heal = 0,
    drain = 0
  const e = p.grid[i],
    id = e.id
  if (special && (!e.hp || p.charge < 4)) return
  let msg = [],
    hit = 0,
    hurt = 0,
    move = true,
    spawn = false,
    crit = false
  if (e.hp) {
    e.turn++
    if (rune) {
      p.mana -= runes[rune][1]
      p.hand.splice(p.hand.indexOf(rune), 1)
      drawRune(p)
      p.discard.push(rune)
      if (rune === 9) p.guard = 1
      msg.push(runes[rune][0])
    } else if (special) {
      p.charge = 0
      if (p.id === 0) p.guard = 1
      if (p.id === 2) {
        heal = Math.min(18, p.maxHp - p.hp)
        p.hp += heal
      }
      msg.push(heroes[p.id][2])
    } else {
      p.mana = Math.min(5, p.mana + 1)
      p.charge = Math.min(4, p.charge + 1)
      crit = Math.random() < p.critChance
    }
    hit =
      special && p.id === 1
        ? p.atk * 3
        : Math.max(
            1,
            Math.floor(p.atk * (special ? 2 : crit ? 1.65 : 1)) -
              e.def -
              (id === 7 && e.turn % 2 === 0 ? 4 : 0),
          )
    if (rune) {
      const ratio =
        { 7: 1.35, 8: 1.75, 9: 1, 11: 2, 12: 1, 13: 1.2 }[rune] +
        (p.mastery[rune] || 0) * 0.2
      hit = Math.max(
        1,
        Math.floor(p.atk * ratio) -
          (rune === 11 ? 0 : e.def + (id === 7 && e.turn % 2 === 0 ? 4 : 0)),
      )
    }
    if (e.mark) {
      hit = Math.ceil(hit * 1.35)
      e.mark--
    }
    if (rune === 7) e.mark = 2
    if (rune === 12) {
      heal = Math.min(p.maxHp - p.hp, Math.ceil(Math.min(e.hp, hit) * 0.45))
      p.hp += heal
    }
    e.hp -= hit
    msg.push((crit ? 'Crítico! ' : '') + names[id] + ' −' + hit)
    if (e.hp > 0) {
      move = false
      if (rune === 13) msg.push((response = 'Congelado'))
      else if (p.guard) {
        p.guard--
        msg.push((response = 'Bloqueio'))
      } else if (Math.random() < p.dodgeChance) msg.push((response = 'Esquiva'))
      else {
        response = 'Revide'
        hurt =
          Math.max(1, e.atk - p.def) +
          (id === 10 && e.turn % 3 === 0
            ? 10
            : id === 13 && e.turn % 2 === 0
              ? 7
              : id === 9
                ? 2
                : 0)
        if (id === 11 && e.turn % 2 === 0) p.charge = Math.max(0, p.charge - 1)
        if (id === 12 || id === 6) {
          drain = Math.min(e.max - e.hp, id === 12 ? 5 : 2)
          e.hp += drain
        }
        msg.push('Você −' + hurt)
      }
    } else {
      p.totalKills++
      const k = names[id]
      p.killsByType[k] = (p.killsByType[k] || 0) + 1
      const gold = Math.round((e.boss ? 30 : 7) * p.luck)
      p.gold += gold
      p.xp += e.boss ? 45 : 20
      msg.push('+' + gold + ' ouro')
      if (e.boss) {
        p.stage = 'won'
        p.achievements.push('Selo ' + p.phase)
      } else if (p.kills < goal(p)) spawn = ++p.kills === goal(p)
    }
  } else if (id === 14) {
    p.hp = Math.min(p.maxHp, p.hp + 20)
    msg.push('Elixir • cura até 20')
  } else if (id === 15) {
    p.atk++
    msg.push('Lâmina • +1 ATQ')
  } else {
    const r = Math.random()
    if (r < 0.25) {
      hurt = 6 + p.phase
      msg.push('Armadilha −' + hurt)
    } else if (r < 0.5) {
      p.xp += 30
      msg.push('Tomo +30 XP')
    } else {
      p.gold += 20
      msg.push('Tesouro +20 ouro')
    }
  }
  p.hp = Math.max(0, p.hp - hurt)
  if (!p.hp) {
    p.stage = 'dead'
    move = false
  }
  while (p.hp && p.xp >= 60 * p.level) {
    p.xp -= 60 * p.level++
    p.maxHp += 9
    p.hp = p.maxHp
    p.atk += 2
    p.def++
    msg.push('Nível ' + p.level + ' • vida cheia')
  }
  if (move) {
    p.grid[p.pos] = card(p, spawn)
    p.grid[i] = null
    p.pos = i
    if (spawn) {
      p.mana = Math.max(p.id === 1 ? 4 : 3, p.mana)
      p.charge = 4
      msg.push('Chefe!')
    }
  }
  return {
    msg: msg.join(' · '),
    hit,
    hurt,
    move,
    spawn,
    crit,
    response,
    heal,
    drain,
  }
}
