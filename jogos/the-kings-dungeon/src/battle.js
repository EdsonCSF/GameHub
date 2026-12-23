import { burst, sound } from './fx.js?v=3.1.0'
const atlas = ['heroes', 'foes', 'lords', 'magic']
export function portrait(id, offset = 0) {
  const n = id < 3 ? id : id - 1
  if (id === 3 || id > 13)
    return (
      '<i style="background-position:' +
      ((id % 4) * 100) / 3 +
      '% ' +
      (Math.floor(id / 4) * 100) / 3 +
      '%"></i>'
    )
  return (
    '<i class="actor" style="--sheet:url(../assets/' +
    atlas[n >> 2] +
    '.webp);--y:' +
    ((n % 4) * 100) / 3 +
    '%;--delay:-' +
    ((performance.now() / 1000 + offset * 0.73) % 5.6) +
    's"></i>'
  )
}
export const icon = (k) =>
  '<i class="icon" style="background-position:' +
  ((k % 4) * 100) / 3 +
  '% ' +
  (Math.floor(k / 4) * 100) / 3 +
  '%"></i>'
const layer = document.createElement('canvas'),
  pen = layer.getContext('2d')
layer.id = 'duel'
document.body.append(layer)
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
const wait = (ms) => new Promise((done) => setTimeout(done, reduced ? 40 : ms))
const center = (el) => {
  let b = el.getBoundingClientRect()
  return [b.x + b.width / 2, b.y + b.height / 2]
}
const styles = [
  'blade',
  'orb',
  'arrow',
  '',
  'blade',
  'arrow',
  'drain',
  'rock',
  'blade',
  'venom',
  'fire',
  'ice',
  'drain',
  'flame',
]
const hues = {
  blade: '#ffbd67',
  orb: '#4caaff',
  arrow: '#74ff92',
  drain: '#c45cff',
  rock: '#ffa447',
  venom: '#baff38',
  fire: '#ff4620',
  ice: '#85eeff',
  flame: '#ff781b',
  shield: '#ffcd55',
  bolt: '#da7aff',
  dagger: '#ffe988',
  soul: '#69ffad',
}
const tactics = {
  7: 'dagger',
  8: 'bolt',
  9: 'shield',
  11: 'fire',
  12: 'soul',
  13: 'ice',
}
function line(points, width, color) {
  pen.beginPath()
  for (let [x, y] of points) pen.lineTo(x, y)
  pen.lineWidth = width
  pen.strokeStyle = color
  pen.stroke()
}
function disk(x, y, r, color) {
  pen.beginPath()
  pen.arc(x, y, r, 0, Math.PI * 2)
  pen.fillStyle = color
  pen.fill()
}
function flight(from, to, style, power) {
  if (reduced) return wait(30)
  const [x, y] = center(from),
    [u, v] = center(to),
    dx = u - x,
    dy = v - y,
    d = Math.hypot(dx, dy),
    c = hues[style]
  const scale = Math.min(devicePixelRatio, 2)
  layer.width = innerWidth * scale
  layer.height = innerHeight * scale
  layer.style.width = innerWidth + 'px'
  layer.style.height = innerHeight + 'px'
  pen.scale(scale, scale)
  const duration = power ? 430 : 265
  return new Promise((done) => {
    const start = performance.now()
    function frame(now) {
      const t = Math.max(0, Math.min(1, (now - start) / duration))
      pen.clearRect(0, 0, innerWidth, innerHeight)
      if (t >= 1) return done()
      pen.save()
      pen.translate(x, y)
      pen.rotate(Math.atan2(dy, dx))
      pen.globalCompositeOperation = 'lighter'
      pen.shadowColor = c
      pen.shadowBlur = 10
      pen.lineCap = 'round'
      let s = t * d
      const arc = (q) =>
        Math.sin(Math.PI * q) *
        (style === 'fire' ? 38 : style === 'arrow' ? -8 : 0)
      for (let j = 1; j < 17; j++) {
        const q = t - j * 0.018
        if (q < 0) break
        pen.globalAlpha = (1 - j / 17) * 0.8
        disk(
          q * d,
          arc(q) + (Math.random() - 0.5) * j * (style === 'flame' ? 3 : 1),
          Math.random() * 4 + 1,
          c,
        )
      }
      pen.globalAlpha = 1
      if (style === 'bolt' || style === 'drain' || style === 'soul') {
        const path = Array.from({ length: 12 }, (_, j) => [
          (s * j) / 11,
          j === 0 || j === 11
            ? 0
            : style === 'bolt'
              ? Math.random() * 28 - 14
              : Math.sin(j * 0.9 + t * 13) * 10,
        ])
        line(path, 7, c)
        line(path, 2, 'white')
      }
      pen.translate(s, arc(t))
      if (power) pen.scale(1.25, 1.25)
      if (['arrow', 'ice', 'dagger'].includes(style)) {
        const n = power && style === 'arrow' ? 1 : 0
        for (let j = -n; j <= n; j++) {
          const h = j * 13
          line(
            [
              [-37, h],
              [9, h],
            ],
            5,
            c,
          )
          line(
            [
              [-39, h],
              [12, h],
            ],
            1.8,
            'white',
          )
          line(
            [
              [-3, h - 7],
              [13, h],
              [-3, h + 7],
            ],
            3,
            c,
          )
        }
      } else if (style === 'blade') {
        pen.rotate((t - 0.5) * 1.9)
        pen.beginPath()
        pen.arc(-38, 0, 43, -1.13, 1.13)
        pen.strokeStyle = c
        pen.lineWidth = 9
        pen.stroke()
        pen.strokeStyle = 'white'
        pen.lineWidth = 3
        pen.stroke()
      } else if (style === 'shield') {
        pen.rotate(-Math.atan2(dy, dx))
        line(
          [
            [-17, -15],
            [0, -21],
            [17, -15],
            [13, 6],
            [0, 20],
            [-13, 6],
            [-17, -15],
          ],
          5,
          c,
        )
        line(
          [
            [0, -10],
            [0, 9],
          ],
          4,
          'white',
        )
        line(
          [
            [-8, -4],
            [8, -4],
          ],
          4,
          'white',
        )
      } else {
        pen.rotate(t * 9)
        for (let j = 0; j < 6; j++) {
          pen.rotate(Math.PI / 3)
          if (style === 'rock') {
            pen.fillStyle = '#ce8747'
            pen.fillRect(7, -5, 11, 10)
          } else
            disk(13 + 3 * Math.cos(t * 14), 0, style === 'flame' ? 9 : 3, c)
        }
        disk(0, 0, 11, c)
        disk(0, 0, 6, 'white')
      }
      pen.restore()
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  })
}
async function launch(a, b, style, power, label) {
  const actor = a.querySelector('i')
  actor.classList.add('focus')
  const c = hues[style]
  a.style.setProperty('--aura', c)
  a.classList.add('source')
  sound(power ? 'spell' : style === 'arrow' ? 'arrow' : 'hit')
  await wait(power ? 245 : 115)
  actor.classList.replace('focus', 'strike')
  await flight(a, b, style, power)
  burst(b, c, label, power)
  sound(style === 'ice' ? 'ice' : 'hit')
  b.animate(
    [
      { filter: 'brightness(2.6)', translate: '3px' },
      { filter: 'brightness(1.3)', translate: '-3px' },
      { filter: 'none', translate: '0px' },
    ],
    230,
  )
  await wait(110)
  actor.classList.remove('strike')
  a.classList.remove('source')
}
export async function duel(a, b, id, enemy, k, result) {
  const { hit, hurt, crit, move, response, heal, drain } = result
  if (hit) {
    const effect =
      k === true ? ['shield', 'orb', 'arrow'][id] : tactics[k] || styles[id]
    await launch(a, b, effect, !!k, (crit ? 'Crítico ' : '') + '−' + hit)
    const life = b.querySelector('.life')
    if (life)
      life.style.width = Math.max(0, (100 * (enemy.hp - hit)) / enemy.max) + '%'
    if (heal) burst(a, '#7dffab', '+' + heal)
    if (response) {
      document.querySelector('#log').textContent =
        b.querySelector('strong').textContent +
        ' · ' +
        (response === 'Revide'
          ? [
              '',
              '',
              '',
              '',
              'Corte',
              'Adaga',
              'Dreno',
              'Punho de pedra',
              'Machado',
              'Veneno',
              enemy.turn % 3 === 2 ? 'Erupção' : 'Brasa',
              enemy.turn % 2 ? 'Geada' : 'Estilhaço',
              'Ceifa',
              enemy.turn % 2 ? 'Sopro' : 'Faísca',
            ][enemy.id]
          : response)
      await wait(115)
      if (response === 'Congelado') burst(b, '#aaf3ff', response)
      else
        await launch(
          b,
          a,
          enemy.id === 12 ? 'soul' : styles[enemy.id],
          enemy.boss,
          hurt ? '−' + hurt : response,
        )
      if (drain) burst(b, '#b0ff7f', '+' + drain)
      await wait(120)
    }
  } else {
    sound('item')
    burst(b, hurt ? '#f66' : '#ffcf6b', hurt ? '−' + hurt : '+')
  }
  if (move) {
    a.style.zIndex = 4
    b.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.7)' }], {
      duration: 210,
      fill: 'forwards',
    })
    await a.animate(
      [
        { transform: 'none' },
        {
          transform:
            'translate(' +
            (b.offsetLeft - a.offsetLeft) +
            'px,' +
            (b.offsetTop - a.offsetTop) +
            'px)',
        },
      ],
      { duration: reduced ? 40 : 240, easing: 'ease-out', fill: 'forwards' },
    ).finished
  }
}
