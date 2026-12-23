const c = document.querySelector('canvas'),
  ctx = c.getContext('2d')
const sparks = [],
  embers = Array.from({ length: 55 }, () => ({
    x: Math.random(),
    y: Math.random(),
    v: Math.random() + 0.3,
  }))
function resize() {
  c.width = innerWidth
  c.height = innerHeight
}
resize()
window.addEventListener('resize', resize)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
let last = 0
function frame(t) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.05, (t - last) / 1000)
  if (dt < 0.016) return
  last = t
  ctx.clearRect(0, 0, c.width, c.height)
  if (!still)
    for (let a of embers) {
      a.y = (a.y + 1 - dt * 0.044 * a.v) % 1
      ctx.fillStyle =
        'rgba(255,186,89,' +
        (0.39 + 0.33 * Math.sin(t * 0.002 + a.x * 50)) +
        ')'
      ctx.fillRect(
        a.x * c.width + 12 * Math.sin(t * 0.001 + a.v * 12),
        a.y * c.height,
        1.7 * a.v,
        2.7 * a.v,
      )
    }
  for (let j = sparks.length - 1; j >= 0; j--) {
    const s = sparks[j]
    s.life -= dt
    if (s.life <= 0) {
      sparks.splice(j, 1)
      continue
    }
    ctx.globalAlpha = Math.min(1, s.life * 3)
    ctx.fillStyle = s.color
    s.x += s.vx * dt
    s.y += s.vy * dt
    s.vy += 440 * dt
    if (s.label) {
      ctx.font = 'bold 24px Georgia'
      ctx.textAlign = 'center'
      ctx.lineWidth = 4
      ctx.strokeText(s.label, s.x, s.y)
      ctx.fillText(s.label, s.x, s.y)
    } else ctx.fillRect(s.x, s.y, 4, 4)
    ctx.globalAlpha = 1
  }
}
requestAnimationFrame(frame)
export function burst(el, color, label, big) {
  let { x, y, width, height } = el.getBoundingClientRect()
  x += width / 2
  y += height / 2
  if (!still)
    for (let i = 0; i < (big ? 64 : 20); i++) {
      const a = Math.random() * 6.28,
        v = Math.random() * (big ? 330 : 160)
      sparks.push({
        x,
        y,
        vx: v * Math.cos(a),
        vy: v * Math.sin(a) - 70,
        life: 0.55,
        color,
      })
    }
  if (label) sparks.push({ x, y, vx: 0, vy: -190, life: 0.65, label, color })
}
let audio,
  beat = 0,
  timer
const music = document.querySelector('#music')
let enabled = true
function note(f, d, vol = 0.04, type = 'sine', end = f) {
  if (!audio || !enabled || document.hidden) return
  const o = audio.createOscillator(),
    g = audio.createGain(),
    t = audio.currentTime
  o.type = type
  o.frequency.value = f
  o.frequency.exponentialRampToValueAtTime(end, t + d)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.06, d / 4))
  g.gain.exponentialRampToValueAtTime(0.0001, t + d)
  o.connect(g).connect(audio.destination)
  o.start()
  o.stop(t + d)
}
function score() {
  const n = beat++ % 32,
    root = [73.42, 58.27, 65.41, 55][n >> 3]
  if (n % 4 === 0) {
    note(root, 3, 0.067, 'triangle')
    note(root * 1.5, 2, 0.035)
  }
  if (!document.querySelector('#game').hidden && n % 2 === 0)
    note(100, 0.22, 0.058, 'triangle', 39)
  const melody = [
    4, 6, 8, 0, 9, 8, 6, 4, 5, 6, 8, 10, 0, 8, 6, 0, 4, 5, 6, 8, 10, 0, 9, 8, 6,
    8, 9, 0, 6, 5, 4, 0,
  ][n]
  if (melody) note(root * melody, 1.6, 0.034)
}
export function sound(kind) {
  if (!enabled || !window.AudioContext) return
  audio ??= new AudioContext()
  audio.resume()
  if (!timer) {
    score()
    timer = setInterval(score, 370)
  }
  if (kind === 'hit') note(240, 0.19, 0.12, 'triangle', 38)
  else if (kind === 'arrow') note(1200, 0.23, 0.045, 'triangle', 220)
  else if (kind === 'ice') note(1600, 0.5, 0.035, 'sine', 800)
  else if (kind === 'spell') {
    note(220, 0.54, 0.09, 'triangle', 1150)
    note(440, 0.7, 0.07)
  } else if (kind === 'win')
    [294, 370, 440, 587].forEach((f, i) =>
      setTimeout(() => note(f, 1, 0.08), i * 110),
    )
  else if (kind === 'dead') note(145, 1.5, 0.1, 'triangle', 33)
  else note(660, 0.15)
}
function caption() {
  music.textContent = enabled && audio ? '♫  Som ligado' : '♫  Ativar som'
}
music.onclick = () => {
  enabled = !audio || !enabled
  if (enabled) sound()
  else audio.suspend()
  caption()
}
document.addEventListener(
  'click',
  (e) => {
    if (e.target !== music) {
      sound()
      caption()
    }
  },
  true,
)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) audio?.suspend()
  else if (enabled) audio?.resume()
})
caption()
