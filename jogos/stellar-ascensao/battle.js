import { sector, charge } from "./campaign.js?v=29";
import { support } from "./support.js?v=29";
import { muzzle } from "./rig.js?v=29";
import { colors } from "./data.js?v=29";
import { command, squad } from "./encounters.js?v=29";
import { sound, score, cannon } from "./audio.js?v=29";
import { stats, rival } from "./data.js?v=29";
import {init,reflect,cast,combat} from './nova.js?v=29'
import {cue} from './audio.js?v=29'
export function cargoRoll(random = Math.random) {
  if (random() >= 0.18) return null;
  const roll = random();
  return roll < 0.005 ? 3 : roll < 0.05 ? 2 : roll < 0.25 ? 1 : 0;
}
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const near = (a, b, r) => Math.hypot(a.x - b.x, a.y - b.y) < r;
export class Battle {
  constructor(p, n) {
    this.p = p;
    this.n = n;
    Object.assign(this, sector(n));
    this.mode = (n - 1) % 6;
    this.bossId = rival(this.z, this.cycle, this.mode === 2);
    Object.assign(this, stats(p));
    init(this);this.max = this.hp;
    this.x = 210;
    this.y = 653;
    this.cargo = [];
    this.nextCargo = 8;
    this.target = { x: 210, y: 653 };
    this.shield = this.capacity;
    this.hits = [];
    this.flash = 0;
    this.base = 100;
    this.time = this.spawn = this.fire = this.kills = this.inv = this.extra = 0;
    this.cool = [0, 0, 0, 0];
    this.enemies = [];
    this.shots = [];
    this.lastShot = { 1: -1, [-1]: -1 };
    this.bank = 0;
    this.side = 1;
    this.drone = { x: 260, y: 450, fire: 0, action: 0 };
    this.lastDamage = -10;
    this.intro = 0;

    this.events = [];
    this.lastGun = p.gun;

    this.overdrive = 0;
    this.red = [];
    this.fx = [];
    this.loot = [];
    this.salvage = 0;
    this.rings = [];
    this.chain = [];
    this.streak = 0;this.aces=0;
    this.best = 0;
    this.duration = 24 + Math.min(20, this.zone) + this.mode * 2;
    if (this.mode === 5 || this.mode === 2) {
      const elite = this.mode === 2,
        hp = Math.round((elite ? 880 : 1950) * this.strength * (1+Math.min(.32,.135*this.cycle)));
      this.intro = 3;
      this.boss = {
        x: 210,
        y: 169,
        hp,
        max: hp,
        fire: 1,
        wings: [hp * 0.13, hp * 0.13],
        size: elite ? 160 : 310,
      };
    }
  }
  emitFx(type, x, y, g = this.p.gun, id = 0) {
    if (this.events.length >= 60) this.events.shift();
    this.events.push({ type, x, y, g, id, born: this.time });
  }
  hit(o, d) {
    if (d < 6 && this.hits.length > 2) return;
    this.hits.push({ x: o.x, y: o.y, value: Math.round(d), t: 0.42 });
  }
  burst(x, y, color, count = 12) {
    for (let i = 0; i < count; i++)
      this.fx.push({
        x,
        y,
        color,
        vx: Math.random() * 300 - 150,
        vy: Math.random() * 300 - 150,
        t: 0.15 + Math.random() * 0.5,
      });
  }
  skill(i) {
    if (
      (this.rush && i === 0) ||
      this.intro > 0 ||
      this.cool[i] > 0 ||
      this.end
    )
      return;
    sound(i === 0 ? 3 : i === 2 ? 6 : 1);
    this.rings.push({
      x: this.x,
      y: this.y,
      t: 0,
      r: i === 0 ? 65 : i === 2 ? 95 : 550,
    });
    this.cool[i] = [this.dash, 14, 12, 18][i];
    if (i === 0) {
      this.inv = Math.max(this.inv, 0.76);
      if (this.p.motor === 7)
        this.shield = Math.min(
          this.capacity,
          this.shield + this.capacity * 0.12,
        );
      this.frozen = 0;
      this.rush = { x: this.x, y: this.y, t: 0 };
      this.target = { x: this.x, y: this.y };
      this.emitFx("dash", this.x, this.y);
    }
    if(i===2)this.guardUntil=this.time+(this.path===1?.65+.05*this.patent:.45);
    if (i === 2)
      this.shield = Math.min(this.capacity, this.shield + this.capacity * 0.55);
    if (i === 1 || i === 3) {
      this.emitFx(i === 1 ? "blast" : "pulse", this.x, this.y);
      if(i===3){this.overdrive=3.5;cast(this);return}
      this.lastGun = 9;
      this.red = [];
      this.burst(this.x, this.y, i === 1 ? "orange" : "violet", 45);
      for (const e of this.enemies) {
        if (e.y < 45) continue;
        e.hp -= 90;
        e.lastGun = this.lastGun;
      }
      if (this.boss)
        this.boss.hp -=
          this.damage * 65;
    }
  }
  hurt() {
    if (this.inv > 0) return;
    this.inv = this.p.pilot === 4 ? 1.55 : 0.85;
    this.lastDamage = this.time;
    sound(2);
    this.flash = 0.26;
    this.streak = 0;
    const before = this.shield;
    if (before > 0 && this.p.shield === 4) {
      for (const e of this.enemies)
        if (near(e, this, 164)) e.hp -= this.damage * 30;
      if (this.boss) this.boss.hp -= this.damage * 13;
      this.rings.push({ x: this.x, y: this.y, r: 154, t: 0 });
    }
    if (before > 0 && this.p.shield === 5) {
      for (const e of this.enemies) e.slow = this.time + 2;
      for (const s of this.red) {
        if (!s.chilled) {
          s.vx *= 0.63;
          s.vy *= 0.63;
          s.chilled = true;
        }
      }
    }

    this.shield -=
      Math.min(this.impact, (this.capacity + this.max) * 0.28) *
      (1 - this.armor);
    if (before > 0 && this.shield <= 0) {
      this.emitFx("break", this.x, this.y);
      if (this.p.shield === 7) {
        this.clearShots = true;
        this.rings.push({ x: this.x, y: this.y, r: 550, t: 0 });
      }
    }
    if (this.shield < 0) {
      this.hp += this.shield;
      this.shield = 0;
    }
    this.burst(this.x, this.y, "cyan");
  }
  volley(x, y, count, angle, speed) {
    for (let i = 0; i < count; i++) {
      let a = angle + (i - (count - 1) / 2) * 0.27;
      this.red.push({ x, y, vx: Math.sin(a) * speed, vy: Math.cos(a) * speed });
    }
  }
  shoot() {
    const g = this.p.gun,
      delay = this.delay;
    cannon(g);
    this.fire += delay * (this.overdrive > 0 ? 0.65 : 1);
    this.side *= -1;
    let count = (g === 9 ? 5 : g === 0 || g === 4 ? 2 : 1) + this.extra;
    for (let i = 0; i < count; i++) {
      let k = i - (count - 1) / 2;
      const side = Math.sign(k) || this.side;
      const origin = muzzle(this, side);
      this.lastShot[side] = this.time;
      this.shots.push({
        ...origin,
        vx:
          k * (g === 9 ? 64 : 16) -
          (count === 1 ? (origin.x - this.x) * 1.45 : 0),
        vy: g === 3 ? -360 : -610,
        g,
        d: (delay * this.dps * (1+.04*Math.min(5,Math.floor(this.streak/3)))) / (count - this.extra * 0.7),
        hit: new Set(),
      });
    }
  }
  tick(dt) {
    if (this.end) return;
    if (this.intro > 0) {
      this.intro = Math.max(0, this.intro - dt);
      if (this.intro < 1e-6) {
        this.intro = 0;
        score(this);
      }
      return;
    }
    this.time += dt;
    if (this.endless) {
      this.wave = Math.floor(this.time / 25);
      Object.assign(this, sector(1 + 6 * this.wave));
      this.mode = this.wave % 2 === 1 ? 4 : 0;
    }
    this.overdrive = Math.max(0, this.overdrive - dt);
    this.events = this.events.filter(
      (e) =>
        this.time - e.born <
        (e.type === "kill" || e.type === "wing" ? 1.7 : 1.1),
    );

    this.lagHp=Math.max(this.hp,(this.lagHp??this.max)-dt*this.max*.32);
    if(this.boss)this.lagBoss=Math.max(this.boss.hp,(this.lagBoss??this.boss.max)-dt*this.boss.max*.32);
    this.kick=Math.max(0,(this.kick||0)-dt);
    support(this, dt);
    this.inv -= dt;
    this.cool = this.cool.map((v) => Math.max(0, v - dt));
    this.hp = Math.min(this.max, this.hp + dt * (this.p.pilot === 5 ? 1.5 : 0));
    this.flash = Math.max(0, this.flash - dt);
    this.hits = this.hits.filter((h) => (h.t -= dt) > 0);
    if (this.rush) charge(this, dt);
    else {
      let dx = this.target.x - this.x,
        dy = this.target.y - this.y,
        k = Math.min(
          1,
          (dt * this.speed * (this.frozen > this.time ? 0.47 : 1)) /
            (Math.hypot(dx, dy) || 1),
        );
      this.bank += (clamp(dx * 0.005, -0.29, 0.29) - this.bank) * dt * 10;
      this.x += dx * k;
      this.y += dy * k;
      this.fire -= dt;
      if (this.fire <= 0) this.shoot();
    }
    const b = this.boss,
      t = this.time,
      z = this.z;
    command(this, dt);
    combat(this,dt);
    if (b && this.lv >= 5) {
      b.lockTimer = (b.lockTimer ?? 4.6) - dt;
      if (b.lockTimer <= 0) {
        b.lockTimer = Math.max(3.5, 6 - this.ai * 0.6);
        this.mark = { x: this.x, left: 1.2 };
      }
      if (this.mark) {
        this.mark.left -= dt;
        if (this.mark.left <= 0) {
          if (Math.abs(this.x - this.mark.x) < 43) this.hurt();
          this.mark = null;
        }
      }
    }
    if (b) {
      b.x =
        210 +
        Math.sin(t * (0.8 + z * 0.06 + (this.bossId >= 10 ? 0.22 : 0))) *
          (b.size === 160 ? 116 : 50);
      b.y =
        188 +
        Math.sin(t * 1.4) * 11 +
        (this.bossId >= 10 ? 18 * (1 - Math.cos(t * 1.7)) : 0);
      b.fire -= dt * (b.slow > t ? .5 : 1);
      if (b.fire <= 0) {
        const phase = b.hp < b.max * 0.35 ? 2 : b.hp < b.max * 0.7 ? 1 : 0;
        b.fire = (1.52 - phase * 0.21) / this.tempo;
        this.volley(
          b.x,
          b.y + 30,
          3 + phase * 2 + (z % 3),
          this.cycle && phase > 0
            ? Math.atan2(this.x - b.x, Math.max(80, this.y - b.y))
            : Math.sin(t) * 0.43,
          150 + Math.min(116, this.lv * 3),
        );
        b.wings.forEach((v, i) => {
          if (v > 0)
            this.volley(
              b.x + (i - 0.5) * b.size * 0.5,
              b.y + 18,
              2,
              (0.5 - i) * 0.45,
              177 + z * 5,
            );
        });
      }
    }
    this.spawn -= dt * this.tempo;
    if (this.spawn <= 0) {
      this.formation=(this.formation||0)+1;
      this.spawn = b
        ? 4
        : this.mode === 1
          ? 2.35
          : this.mode === 4
            ? 1.12
            : 1.48;
      if (this.endless)
        this.spawn = Math.max(0.55, this.spawn / (1 + 0.07 * this.wave));
      let group = this.mode === 1 ? 3 : b ? 1 : this.mode === 4 ? 3 : 2;
      for (let i = 0; i < group; i++) {
        let x =
            group === 3
              ? 100 + i * 110
              : group === 2
                ? 75 + i * 186 + Math.random() * 80
                : 45 + Math.random() * 330,
          id = Math.floor(
            Math.random() * Math.min(12, 3 + this.zone + this.mode),
          );
        const ace=!b && this.zone>=2 && this.formation%4===0 && i===0;
        this.enemies.push({
          ace,
          x,
          start: x,
          y: -30 - i * 22,
          id,
          hp: (id === 4 ? 53 : 21) * this.strength * (ace?1.65:1),
          fire: 1.4 + i * 0.3,
        });
      }
    }
    for (const e of this.enemies) {
      e.limit ??= e.hp;
      squad(this, e, dt);
      e.y += dt * (e.id === 3 ? 175 : 73 + z * 4) * (e.slow > t ? 0.45 : 1);
      e.x = clamp(e.start + Math.sin(e.y * 0.014) * 35, 22, 398);
      if(e.ace){
        e.x=clamp(e.start+Math.sin(t*2.8)*81,26,394);
        if(e.y>95&&e.y<390)e.y-=dt*24;
      }
      e.fire -= dt;
      if (e.fire <= 0 && e.y > 60 && e.y < this.y) {
        e.fire = (e.ace?2.15:2.85) / this.tempo;
        this.volley(
          e.x,
          e.y,
          e.ace ? 4 : e.id === 2 ? 3 : this.ai >= 2 && e.id % 3 === 0 ? 2 : 1,
          Math.atan2(
            this.x -
              e.x +
              (clamp(this.target.x - this.x, -52, 52) * this.ai) / 6,
            this.y - e.y,
          ),
          e.id === 7 ? 285 : 146 + Math.min(116, this.lv * 3),
        );
      }
      if (e.hp > 0 && !this.rush && near(this, e, 26)) {
        this.hurt();
        e.hp = 0;
        e.crashed = true;
      }
      if (e.y > 744 && this.mode === 3 && e.hp > 0) this.base -= 10;
    }
    this.shots = this.shots.filter((s) => {
      if (s.auto) {
        s.age = (s.age || 0) + dt;
        if (s.age > 3.5) return false;
        if (s.auto.hp > 0 && !s.hit.has(s.auto)) {
          const a = Math.atan2(s.auto.y - s.y, s.auto.x - s.x);
          s.vx = Math.cos(a) * 500;
          s.vy = Math.sin(a) * 500;
        }
        if (s.y > 750 || s.x < 0 || s.x > 420) return false;
      } else if (s.g === 4) {
        const target = this.enemies.find((e) => e.y < s.y) || b;
        if (target) s.vx = clamp((target.x - s.x) * 6, -350, 350);
      }
      if (s.g === 11 && s.y < 50) s.vy = 490;
      if (s.g === 11 && s.vy > 0) s.vx = (this.x - s.x) * 4;
      if (s.g === 3)
        for (const o of this.enemies)
          if (near(o, s, 145)) o.start += (s.x - o.start) * dt * 6;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      for(const o of this.orbs)if(o.hp>0&&o.age>=.93&&near(o,s,25)){
        o.hp-=s.d;
        if(o.hp<=0){
          this.stops++;this.intercept=t+.7;this.emitFx('nova',o.x,o.y,s.g);
          this.burst(o.x,o.y,'#fc9',22);cue(5)
        }
        return false;
      }
      for (const e of this.enemies) {
        if (e.y < 57 || e.hp <= 0 || s.hit.has(e) || !near(s, e, 24)) continue;
        s.hit.add(e);
        this.hit(e, s.d * (e.guard > t ? 0.3 : 1));
        e.hp -= s.d * (e.guard > t ? 0.3 : 1);
        this.burst(s.x, s.y, colors[s.g], 3);
        this.emitFx("spark", s.x, s.y, s.g);
        e.lastGun = s.g;
        e.lit = t + 0.075;
        if (s.g === 6) e.slow = t + 2;
        if (s.g === 2) {
          e.fire += 1.4;
          e.guard = 0;
        }
        if (s.g === 8) this.rings.push({ x: e.x, y: e.y, t: 0, r: 115 });
        if ([5, 8].includes(s.g))
          for (const o of this.enemies)
            if (o !== e && near(o, e, s.g === 5 ? 185 : 115)) {
              o.hp -= s.d * 0.7;
              o.lastGun = s.g;
              if (s.g === 5)
                this.chain.push({ x: e.x, y: e.y, a: o.x, b: o.y, t: 0.18 });
            }
        if (![7, 10, 11].includes(s.g)) return false;
      }
      if (b && Math.abs(s.y - b.y) < b.size * 0.17) {
        let offset = (s.x - b.x) / b.size,
          i = offset > 0 ? 1 : 0;
        if (
          Math.abs(offset) < 0.15 ||
          (Math.abs(offset) < 0.47 && b.wings[i] > 0)
        ) {
          if (Math.abs(offset) > 0.15) {
            b.wings[i] -= s.d;
            if (b.wings[i] <= 0) {
              b.broken ??= [-2, -2];
              b.broken[i] = t;
              this.emitFx("wing", s.x, s.y, s.g);
              sound(5);
              this.burst(s.x, s.y, "orange", 36);
              b.hp -= b.max * 0.08;
            }
          }
          this.hit(s, s.d);
          b.hp -= s.d;
          this.lastGun = s.g;
          this.emitFx("spark", s.x, s.y, s.g);
          this.burst(s.x, s.y, colors[s.g], 4);
          return false;
        }
      }
      return s.y > 0 && s.y < 750;
    });
    this.enemies = this.enemies.filter((e) => {
      if (e.hp <= 0) {
        if (!e.crashed) {
          this.kills++;
          if(e.ace){this.aces++;this.salvage+=12;this.emitFx('nova',e.x,e.y,9)}
          this.streak++;
          this.best = Math.max(this.best, this.streak);
          if (this.kills % 4 === 0)
            this.loot.push({
              x: e.x,
              y: e.y,
              item: [0, 0, 2, 1, 0, 3][(this.kills / 4) % 6],
            });
        }
        this.emitFx("kill", e.x, e.y, e.lastGun ?? 9, e.id);
        sound(1, 0.94);
        this.burst(e.x, e.y, "orange");
      }
      return e.hp > 0 && e.y <= 744;
    });
    this.red = this.red.filter((r) => {
      r.x += dt * r.vx;
      r.y += dt * r.vy;
      if(reflect(this,r))return false;
      if (near(r, this, r.rock ? 25 : 15)) {
        if (
          this.p.shield === 2 &&
          this.shield > 0 &&
          !r.rock &&
          this.inv <= 0
        ) {
          this.shots.push({
            x: r.x,
            y: r.y,
            vx: -r.vx,
            vy: -Math.abs(r.vy),
            g: 7,
            d: 22 * this.damage,
            hit: new Set(),
            reflected: true,
          });
          this.emitFx("spark", r.x, r.y, 7);
        }
        this.hurt();
        return false;
      }
      return r.y < 750 && r.x > 0 && r.x < 420;
    });
    if (this.clearShots) {
      this.red = [];
      this.clearShots = false;
    }
    if (
      !this.training &&
      this.time >= this.nextCargo &&
      (this.boss || this.kills >= 3)
    ) {
      const grade = cargoRoll();
      if (grade !== null)
        this.loot.push({
          x: 108 + Math.random() * 204,
          y: this.boss ? 299 : 137,
          grade,
        });
      this.nextCargo += this.endless ? 45 : Infinity;
    }
    this.loot = this.loot.filter((o) => {
      o.y += dt * (o.grade != null ? 88 : 95);
      if (near(o, this, 90)) {
        o.x += (this.x - o.x) * dt * 7;
        o.y += (this.y - o.y) * dt * 8;
      }
      if (
        near(o, this, 31) ||
        (this.p.drone === 2 && near(o, this.drone, 26))
      ) {
        if (o.grade != null) {
          this.cargo.push(o.grade);
          this.pickupUntil = this.time + 2.1;
          sound(8);
        } else if (o.item === 1 || o.heal)
          this.hp = Math.min(this.max, this.hp + Math.ceil(this.max * 0.12));
        else if (o.item === 2)
          this.shield = Math.min(
            this.capacity,
            this.shield + this.capacity * 0.16,
          );
        else if (o.item === 3) this.cool[1] = Math.max(0, this.cool[1] - 5);
        else this.salvage += 22;
        this.burst(o.x, o.y, "gold");
        return false;
      }
      return o.y < 748;
    });
    this.rings = this.rings.filter((o) => (o.t += dt) < 0.55);
    this.chain = this.chain.filter((o) => (o.t -= dt) > 0);
    this.fx = this.fx.filter((f) => {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      return (f.t -= dt) > 0;
    });
    if (this.hp <= 0 || this.base <= 0) this.end = "loss";
    else if (b ? b.hp <= 0 : t >= this.duration) this.end = "win";
  }
}
