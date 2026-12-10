/**
 * Üç Aylar – Backend (Google Apps Script)
 * Alle Daten liegen nur in diesem Google Sheet. Die Webseite bekommt Daten
 * ausschließlich nach Login; Türchen-Inhalte erst ab ihrem Datum.
 */

// ====== EINSTELLUNGEN ======
const TZ = 'Europe/Berlin';
const SESSION_DAYS = 60;
const MAX_FAILS = 5;            // falsche PIN-Versuche, danach 15 Min Sperre
const PTS = {
  door: 10, doorLate: 5,        // Türchen am Tag / nachgeholt
  bonus: { damla: 0, dere: 2, nehir: 5 },
  cetele: 1,                    // pro Çetele-Häkchen
};
const CETELE_ITEMS = ['kuran', 'cevsen', 'risale', 'pirlanta', 'vaaz', 'salavat', 'tesbihat', 'oruc', 'kitap'];
// Namaz: Punkte und Tageshöchstwerte (adet = Anzahl; bei nafile/teheccud = Anzahl 2-Rekât-Einheiten)
const NAMAZ = {
  sabah: { pts: 2, max: 1 }, ogle: { pts: 2, max: 1 }, ikindi: { pts: 2, max: 1 }, aksam: { pts: 2, max: 1 }, yatsi: { pts: 2, max: 1 },
  kaza: { pts: 2, max: 10 },
  nafile: { pts: 1, max: 10 },
  teheccud: { pts: 2, max: 6 },
};
const GARDEN = { su: { cost: 5, grow: 1 }, gunes: { cost: 10, grow: 2 }, gubre: { cost: 20, grow: 4 } };
const FLOWERS = ['gul', 'lale', 'papatya', 'aycicegi', 'menekse'];
const HATIM = {
  kuran: buildKuran(),
  cevsen: buildBlocks(100, 10, true, 5, 3),
  tevhidname: buildBlocks(133, 10, false, 5, 0),
};

function buildKuran() {
  const parts = [];
  for (let i = 1; i <= 30; i++) {
    parts.push({ id: 'c' + i, label: i + '. Cüz', pts: 10, unit: i, whole: true });
    parts.push({ id: 'c' + i + 'a', label: i + '. Cüz (1. yarı)', pts: 5, unit: i, half: 'a' });
    parts.push({ id: 'c' + i + 'b', label: i + '. Cüz (2. yarı)', pts: 5, unit: i, half: 'b' });
  }
  parts.push({ id: 'dua', label: 'Hatim Duası', pts: 5, dua: true });
  return { parts: parts, units: 30, hasDua: true };
}
function buildBlocks(total, size, hasDua, pts, duaPts) {
  const parts = []; let u = 0;
  for (let s = 1; s <= total; s += size) {
    u++; const e = Math.min(total, s + size - 1);
    parts.push({ id: 'b' + s, label: 'Bab ' + s + '–' + e, pts: pts, unit: u, whole: true });
  }
  if (hasDua) parts.push({ id: 'dua', label: 'Dua', pts: duaPts, dua: true });
  return { parts: parts, units: u, hasDua: hasDua };
}

const SHEETS = {
  Kullanicilar: ['id', 'username', 'pinHash', 'salt', 'role', 'realName', 'nickname', 'groupCode', 'sinif', 'level', 'lang', 'flower', 'showRank', 'cetele', 'createdAt', 'lastSeen', 'aktif'],
  Gruplar: ['groupCode', 'ad', 'sinif', 'joinCode', 'aktif'],
  Oturumlar: ['token', 'userId', 'expires'],
  Kapilar: ['userId', 'tarih', 'level', 'points', 'ts'],
  Cetele: ['userId', 'tarih', 'item', 'ts'],
  Namaz: ['userId', 'tarih', 'tip', 'adet', 'ts'],
  Hatim: ['kind', 'round', 'part', 'userId', 'status', 'points', 'ts'],
  Bahce: ['userId', 'item', 'cost', 'grow', 'ts'],
  Duyurular: ['id', 'metin', 'hedef', 'bitis', 'yazan', 'ts'],
  Icerik: ['tarih', 'ay', 'gun', 'baslik', 'tema', 'alinti', 'arapca', 'arapcaGorsel', 'meal', 'kaynak', 'link', 'damla', 'dere', 'nehir', 'ozel', 'bilgi', 'bilgiKaynak'],
};

// ====== EINRICHTUNG (einmal im Skript-Editor ausführen) ======
// Vorher hier den Admin-Benutzernamen und eine PIN eintragen:
const SETUP_ADMIN = { username: 'admin', pin: '', realName: 'Lise Koordinasyon' };

function setup() {
  if (!SETUP_ADMIN.pin || !/^\d{4,8}$/.test(SETUP_ADMIN.pin)) throw new Error('Bitte zuerst in SETUP_ADMIN eine PIN (4–8 Ziffern) eintragen.');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(function (name) {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, SHEETS[name].length).setValues([SHEETS[name]]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    // Alles als Text speichern (verhindert, dass "0123" oder Datumsangaben umgewandelt werden)
    sh.getRange(1, 1, sh.getMaxRows(), SHEETS[name].length).setNumberFormat('@');
  });
  const ic = ss.getSheetByName('Icerik');
  if (ic.getLastRow() <= 1) {
    const rows = ICERIK_BASLANGIC.map(function (r) { return SHEETS.Icerik.map(function (h) { return r[h] === undefined ? '' : String(r[h]); }); });
    ic.getRange(2, 1, rows.length, SHEETS.Icerik.length).setValues(rows);
    ic.getRange(2, 1, rows.length, SHEETS.Icerik.length).setWrap(true).setVerticalAlignment('top');
  }
  if (!findUserBy('username', SETUP_ADMIN.username)) {
    createUser({ username: SETUP_ADMIN.username, pin: SETUP_ADMIN.pin, role: 'admin', realName: SETUP_ADMIN.realName, nickname: SETUP_ADMIN.username });
  }
  const s1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Tabelle1') || ss.getSheetByName('Sayfa1');
  if (s1 && ss.getSheets().length > 1 && s1.getLastRow() === 0) ss.deleteSheet(s1);
  Logger.log('Fertig. Jetzt: Bereitstellen → Neue Bereitstellung → Web-App.');
}

// Neue Türchen-Inhalte übernehmen, ohne eigene Änderungen zu überschreiben:
// füllt nur Tage, deren Zitat im Blatt "Icerik" noch leer ist. Im Editor auswählen und ausführen.
function icerikGuncelle() {
  const ic = sh('Icerik'); const head = SHEETS.Icerik;
  const cur = rows('Icerik'); let n = 0;
  // fehlende Spalten (z. B. arapcaGorsel) ergänzen
  const h0 = ic.getRange(1, 1, 1, ic.getLastColumn()).getValues()[0].map(String);
  if (h0.join('|') !== head.join('|')) {
    const old = ic.getLastRow() > 1 ? ic.getRange(2, 1, ic.getLastRow() - 1, h0.length).getValues() : [];
    const conv = old.map(function (r) { return head.map(function (h) { const j = h0.indexOf(h); return j >= 0 ? norm(r[j]) : ''; }); });
    ic.clear(); ic.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    ic.getRange(1, 1, ic.getMaxRows(), head.length).setNumberFormat('@');
    if (conv.length) ic.getRange(2, 1, conv.length, head.length).setValues(conv);
    delete _cache.Icerik;
  }
  rows('Icerik').forEach(function (r) {
    const src = ICERIK_BASLANGIC.filter(function (x) { return x.tarih === r.tarih; })[0];
    if (src && !r.alinti && src.alinti) {
      const vals = head.map(function (h) { return src[h] === undefined ? '' : String(src[h]); });
      ic.getRange(r._row, 1, 1, head.length).setValues([vals]); n++;
    } else if (src && !r.arapcaGorsel && src.arapcaGorsel) {
      ic.getRange(r._row, head.indexOf('arapcaGorsel') + 1).setValue(src.arapcaGorsel); n++;
    }
  });
  Logger.log(n + ' Tage ergänzt.');
}

// ====== HTTP ======
function doGet() {
  return out({ ok: true, info: 'Üç Aylar API' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad_request' }); }
  try {
    const res = route(req);
    return out(Object.assign({ ok: true }, res));
  } catch (err) {
    const msg = String(err && err.message || err);
    return out({ ok: false, error: msg.indexOf('E:') === 0 ? msg.slice(2) : 'server', detail: msg.indexOf('E:') === 0 ? undefined : msg });
  }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function fail(code) { throw new Error('E:' + code); }

const PUBLIC = { register: 1, login: 1 };
const WRITES = { namazSet: 1, duyuruEkle: 1, duyuruSil: 1, register: 1, login: 1, logout: 1, door: 1, ceteleToggle: 1, profile: 1, hatimAction: 1, gardenBuy: 1, adminCreateGroup: 1, adminCreateStaff: 1, resetPin: 1, setGroupActive: 1 };

function route(req) {
  const a = String(req.action || '');
  const fn = API[a];
  if (!fn) fail('unknown_action');
  let user = null;
  if (!PUBLIC[a]) {
    user = userFromToken(String(req.token || ''));
    if (!user) fail('auth');
  }
  if (WRITES[a]) {
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try { return fn(req, user); } finally { lock.releaseLock(); }
  }
  return fn(req, user);
}

// ====== DATEN-HELFER ======
let _cache = {};
function sh(name) { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name); }
function norm(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return v === null || v === undefined ? '' : String(v);
}
function rows(name) {
  if (_cache[name]) return _cache[name];
  const s = sh(name); const head = SHEETS[name];
  const last = s.getLastRow();
  const data = last > 1 ? s.getRange(2, 1, last - 1, head.length).getValues() : [];
  const list = data.map(function (r, i) {
    const o = { _row: i + 2 };
    head.forEach(function (h, j) { o[h] = norm(r[j]); });
    return o;
  });
  _cache[name] = list;
  return list;
}
function append(name, obj) {
  const head = SHEETS[name];
  sh(name).appendRow(head.map(function (h) { return obj[h] === undefined ? '' : String(obj[h]); }));
  delete _cache[name];
}
function update(name, row, obj) {
  const head = SHEETS[name];
  const s = sh(name);
  Object.keys(obj).forEach(function (k) {
    const j = head.indexOf(k);
    if (j >= 0) s.getRange(row, j + 1).setValue(String(obj[k]));
  });
  delete _cache[name];
}
function removeRow(name, row) { sh(name).deleteRow(row); delete _cache[name]; }

function today() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }
function nowIso() { return Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd'T'HH:mm:ss"); }
function rand(n) { return Utilities.getUuid().replace(/-/g, '').slice(0, n); }
function hash(pin, salt) {
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + pin, Utilities.Charset.UTF_8);
  return Utilities.base64Encode(b);
}
function clean(s, max) { return String(s === undefined || s === null ? '' : s).replace(/[<>]/g, '').trim().slice(0, max || 60); }

function findUserBy(k, v) { return rows('Kullanicilar').filter(function (u) { return u[k] === v; })[0] || null; }
function userById(id) { return findUserBy('id', id); }

function createUser(o) {
  const salt = rand(16);
  const u = {
    id: rand(12), username: o.username, pinHash: hash(o.pin, salt), salt: salt, role: o.role,
    realName: o.realName || '', nickname: o.nickname || o.username, groupCode: o.groupCode || '', sinif: o.sinif || '',
    level: 'damla', lang: 'tr', flower: '', showRank: 'false', cetele: 'kuran,salavat,tesbihat', createdAt: nowIso(), lastSeen: nowIso(), aktif: 'true',
  };
  append('Kullanicilar', u);
  return u;
}

function userFromToken(token) {
  if (!token || token.length < 20) return null;
  const c = CacheService.getScriptCache();
  let uid = c.get('t_' + token);
  if (!uid) {
    const s = rows('Oturumlar').filter(function (r) { return r.token === token; })[0];
    if (!s || s.expires < today()) return null;
    uid = s.userId;
    c.put('t_' + token, uid, 21600);
  }
  const u = userById(uid);
  if (!u || u.aktif !== 'true') return null;
  return u;
}

function newSession(u) {
  const token = rand(32) + rand(16);
  const exp = Utilities.formatDate(new Date(Date.now() + SESSION_DAYS * 864e5), TZ, 'yyyy-MM-dd');
  append('Oturumlar', { token: token, userId: u.id, expires: exp });
  update('Kullanicilar', u._row || findUserBy('id', u.id)._row, { lastSeen: nowIso() });
  return token;
}

// ====== INHALT & PUNKTE ======
function content() { return rows('Icerik').slice().sort(function (a, b) { return a.tarih < b.tarih ? -1 : 1; }); }

function userPoints(uid) {
  let earned = 0, spent = 0, grow = 0;
  rows('Kapilar').forEach(function (r) { if (r.userId === uid) earned += Number(r.points) || 0; });
  rows('Cetele').forEach(function (r) { if (r.userId === uid) earned += PTS.cetele; });
  rows('Namaz').forEach(function (r) { if (r.userId === uid && NAMAZ[r.tip]) earned += NAMAZ[r.tip].pts * Math.min(Number(r.adet) || 0, NAMAZ[r.tip].max); });
  rows('Hatim').forEach(function (r) { if (r.userId === uid && r.status === 'okundu') earned += Number(r.points) || 0; });
  rows('Bahce').forEach(function (r) { if (r.userId === uid) { spent += Number(r.cost) || 0; grow += Number(r.grow) || 0; } });
  return { total: earned, credit: earned - spent, grow: grow };
}

function doorsOf(uid) {
  const m = {};
  rows('Kapilar').forEach(function (r) { if (r.userId === uid) m[r.tarih] = r; });
  return m;
}

function streakOf(doors) {
  const t = today(); let d = new Date(t + 'T12:00:00Z'); let n = 0;
  const key = function (x) { return x.toISOString().slice(0, 10); };
  const onTime = function (r) { return r && String(r.ts).slice(0, 10) === r.tarih; };
  if (!onTime(doors[t])) d = new Date(d.getTime() - 864e5); // heute noch offen → ab gestern zählen
  while (true) {
    const k = key(d);
    if (onTime(doors[k])) { n++; d = new Date(d.getTime() - 864e5); } else break;
  }
  return n;
}

function publicUser(u) {
  return { id: u.id, username: u.username, role: u.role, realName: u.realName, nickname: u.nickname, groupCode: u.groupCode, sinif: u.sinif,
    level: u.level, lang: u.lang, flower: u.flower, showRank: u.showRank === 'true', cetele: u.cetele ? u.cetele.split(',').filter(Boolean) : [] };
}

function groupName(code) { const g = rows('Gruplar').filter(function (x) { return x.groupCode === code; })[0]; return g ? g.ad : ''; }

// ====== API ======
const API = {
  register: function (req) {
    const join = clean(req.joinCode, 20).toUpperCase();
    const g = rows('Gruplar').filter(function (x) { return x.joinCode === join && x.aktif === 'true'; })[0];
    if (!g) fail('join_code');
    const username = clean(req.username, 20).toLowerCase();
    if (!/^[a-z0-9._]{3,20}$/.test(username)) fail('username_format');
    if (findUserBy('username', username)) fail('username_taken');
    const pin = String(req.pin || '');
    if (!/^\d{4,8}$/.test(pin)) fail('pin_format');
    const realName = clean(req.realName, 40);
    if (realName.length < 2) fail('name');
    const u = createUser({ username: username, pin: pin, role: 'ogrenci', realName: realName, nickname: clean(req.nickname, 20) || username, groupCode: g.groupCode, sinif: g.sinif });
    return { token: newSession(u) };
  },

  login: function (req) {
    const username = clean(req.username, 20).toLowerCase();
    const c = CacheService.getScriptCache(); const key = 'f_' + username;
    const fails = Number(c.get(key) || 0);
    if (fails >= MAX_FAILS) fail('locked');
    const u = findUserBy('username', username);
    if (!u || u.aktif !== 'true' || hash(String(req.pin || ''), u.salt) !== u.pinHash) {
      c.put(key, String(fails + 1), 900);
      fail('login');
    }
    c.remove(key);
    return { token: newSession(u) };
  },

  logout: function (req) {
    const s = rows('Oturumlar').filter(function (r) { return r.token === req.token; })[0];
    if (s) removeRow('Oturumlar', s._row);
    CacheService.getScriptCache().remove('t_' + req.token);
    return {};
  },

  boot: function (req, u) {
    const t = today();
    const doors = doorsOf(u.id);
    const cal = content().map(function (c) {
      const open = c.tarih <= t;
      const base = { tarih: c.tarih, ay: c.ay, gun: Number(c.gun), baslik: c.baslik, open: open, done: !!doors[c.tarih], doneLevel: doors[c.tarih] ? doors[c.tarih].level : '' };
      if (!open) return base;
      const has = !!(c.alinti || c.damla);
      return Object.assign(base, { ready: has, tema: c.tema, alinti: c.alinti, arapca: c.arapca, arapcaGorsel: c.arapcaGorsel, meal: c.meal, kaynak: c.kaynak, link: c.link,
        damla: c.damla, dere: c.dere, nehir: c.nehir, ozel: c.ozel, bilgi: base.done ? c.bilgi : '', bilgiKaynak: base.done ? c.bilgiKaynak : '' });
    });
    const cet = rows('Cetele').filter(function (r) { return r.userId === u.id && r.tarih === t; }).map(function (r) { return r.item; });
    const nam = {};
    rows('Namaz').forEach(function (r) { if (r.userId === u.id && r.tarih === t) nam[r.tip] = Number(r.adet) || 0; });
    const duy = rows('Duyurular').filter(function (d) { return d.bitis >= t && (d.hedef === 'hepsi' || d.hedef === u.sinif || u.role === 'admin'); })
      .map(function (d) { return { id: d.id, metin: d.metin, hedef: d.hedef, bitis: d.bitis }; });
    return { duyurular: duy, today: t, user: publicUser(u), groupName: groupName(u.groupCode), points: userPoints(u.id), streak: streakOf(doors), calendar: cal,
      ceteleToday: cet, ceteleItems: CETELE_ITEMS, namazToday: nam, namazCfg: NAMAZ, garden: GARDEN, flowers: FLOWERS, pts: PTS };
  },

  door: function (req, u) {
    const tarih = clean(req.tarih, 10); const level = clean(req.level, 10);
    if (!PTS.bonus.hasOwnProperty(level)) fail('level');
    const c = content().filter(function (x) { return x.tarih === tarih; })[0];
    if (!c || tarih > today()) fail('locked_day');
    if (doorsOf(u.id)[tarih]) fail('already');
    const pts = (tarih === today() ? PTS.door : PTS.doorLate) + PTS.bonus[level];
    append('Kapilar', { userId: u.id, tarih: tarih, level: level, points: pts, ts: nowIso() });
    return { points: pts, bilgi: c.bilgi, bilgiKaynak: c.bilgiKaynak, total: userPoints(u.id) };
  },

  ceteleToggle: function (req, u) {
    const item = clean(req.item, 20); const t = today();
    if (CETELE_ITEMS.indexOf(item) < 0) fail('item');
    const r = rows('Cetele').filter(function (x) { return x.userId === u.id && x.tarih === t && x.item === item; })[0];
    if (r) removeRow('Cetele', r._row); else append('Cetele', { userId: u.id, tarih: t, item: item, ts: nowIso() });
    return { on: !r, total: userPoints(u.id) };
  },

  namazSet: function (req, u) {
    const tip = clean(req.tip, 10); const cfg = NAMAZ[tip]; if (!cfg) fail('item');
    const adet = Math.max(0, Math.min(cfg.max, Math.floor(Number(req.adet) || 0)));
    const t = today();
    const r = rows('Namaz').filter(function (x) { return x.userId === u.id && x.tarih === t && x.tip === tip; })[0];
    if (r && adet === 0) removeRow('Namaz', r._row);
    else if (r) update('Namaz', r._row, { adet: adet, ts: nowIso() });
    else if (adet > 0) append('Namaz', { userId: u.id, tarih: t, tip: tip, adet: adet, ts: nowIso() });
    return { adet: adet, total: userPoints(u.id) };
  },

  profile: function (req, u) {
    const ch = {};
    if (req.nickname !== undefined) { const n = clean(req.nickname, 20); if (n.length < 2) fail('nickname'); ch.nickname = n; }
    if (req.level !== undefined) { if (!PTS.bonus.hasOwnProperty(req.level)) fail('level'); ch.level = req.level; }
    if (req.lang !== undefined) ch.lang = req.lang === 'de' ? 'de' : 'tr';
    if (req.showRank !== undefined) ch.showRank = req.showRank ? 'true' : 'false';
    if (req.flower !== undefined) { if (FLOWERS.indexOf(req.flower) < 0) fail('flower'); ch.flower = req.flower; }
    if (req.cetele !== undefined) ch.cetele = (req.cetele || []).filter(function (x) { return CETELE_ITEMS.indexOf(x) >= 0; }).join(',');
    if (req.newPin !== undefined) {
      if (hash(String(req.oldPin || ''), u.salt) !== u.pinHash) fail('login');
      if (!/^\d{4,8}$/.test(String(req.newPin))) fail('pin_format');
      const salt = rand(16); ch.salt = salt; ch.pinHash = hash(String(req.newPin), salt);
    }
    update('Kullanicilar', u._row, ch);
    return { user: publicUser(userById(u.id)) };
  },

  ranking: function (req, u) {
    const pool = u.role === 'mentor' ? 'mentor' : 'ogrenci';
    const students = rows('Kullanicilar').filter(function (x) { return x.role === pool && x.aktif === 'true'; });
    const all = students.map(function (s) { return { id: s.id, nickname: s.nickname, show: s.showRank === 'true', total: userPoints(s.id).total, groupCode: s.groupCode }; })
      .sort(function (a, b) { return b.total - a.total; });
    let myRank = null;
    all.forEach(function (x, i) { if (x.id === u.id) myRank = i + 1; });
    const list = all.filter(function (x) { return x.show; }).slice(0, 30).map(function (x) { return { nickname: x.nickname, total: x.total, me: x.id === u.id }; });
    const groups = {};
    all.forEach(function (x) { groups[x.groupCode] = groups[x.groupCode] || { n: 0, sum: 0 }; groups[x.groupCode].n++; groups[x.groupCode].sum += x.total; });
    if (pool === 'mentor') {
      const sg = {};
      rows('Kullanicilar').filter(function (x) { return x.role === 'ogrenci' && x.aktif === 'true'; }).forEach(function (x) { sg[x.groupCode] = sg[x.groupCode] || { n: 0, sum: 0 }; sg[x.groupCode].n++; sg[x.groupCode].sum += userPoints(x.id).total; });
      Object.keys(groups).forEach(function (k) { delete groups[k]; }); Object.keys(sg).forEach(function (k) { groups[k] = sg[k]; });
    }
    const glist = Object.keys(groups).map(function (k) { return { ad: groupName(k) || k, avg: Math.round(groups[k].sum / groups[k].n), mine: k === u.groupCode }; })
      .sort(function (a, b) { return b.avg - a.avg; });
    return { list: list, myRank: myRank, count: all.length, groups: glist };
  },

  hatim: function (req, u) {
    const kind = clean(req.kind, 15); const def = HATIM[kind]; if (!def) fail('kind');
    return hatimState(kind, u);
  },

  hatimAction: function (req, u) {
    const kind = clean(req.kind, 15); const def = HATIM[kind]; if (!def) fail('kind');
    const op = clean(req.op, 10); const partId = clean(req.part, 10);
    const part = def.parts.filter(function (p) { return p.id === partId; })[0]; if (!part) fail('part');
    const round = currentRound(kind);
    const list = rows('Hatim').filter(function (r) { return r.kind === kind && Number(r.round) === round; });
    const mine = list.filter(function (r) { return r.part === partId && r.userId === u.id; })[0];
    if (op === 'claim') {
      if (list.some(function (r) { return r.part === partId; })) fail('taken');
      if (!part.dua) {
        const conflict = list.some(function (r) {
          const p = def.parts.filter(function (q) { return q.id === r.part; })[0];
          return p && p.unit === part.unit && (part.whole || p.whole);
        });
        if (conflict) fail('taken');
      }
      append('Hatim', { kind: kind, round: round, part: partId, userId: u.id, status: 'alindi', points: part.pts, ts: nowIso() });
    } else if (op === 'release') {
      if (!mine || mine.status !== 'alindi') fail('not_yours');
      removeRow('Hatim', mine._row);
    } else if (op === 'done') {
      if (!mine) fail('not_yours');
      if (part.dua && !unitsComplete(kind, round, true)) fail('dua_wait');
      update('Hatim', mine._row, { status: 'okundu', ts: nowIso() });
    } else fail('op');
    return hatimState(kind, u);
  },

  gardenBuy: function (req, u) {
    const item = clean(req.item, 10); const g = GARDEN[item]; if (!g) fail('item');
    if (!u.flower) fail('no_flower');
    const p = userPoints(u.id);
    if (p.credit < g.cost) fail('credit');
    append('Bahce', { userId: u.id, item: item, cost: g.cost, grow: g.grow, ts: nowIso() });
    return { points: userPoints(u.id) };
  },

  // ---- Übersichten für Mentorin / Mesul / Admin ----
  group: function (req, u) {
    if (u.role === 'ogrenci') fail('forbidden');
    const code = u.role === 'mentor' ? u.groupCode : clean(req.groupCode, 20);
    const g = rows('Gruplar').filter(function (x) { return x.groupCode === code; })[0];
    if (!g) fail('group');
    if (u.role === 'mesul' && g.sinif !== u.sinif) fail('forbidden');
    return { group: { groupCode: g.groupCode, ad: g.ad, sinif: g.sinif, joinCode: g.joinCode }, members: membersOf(code) };
  },

  overview: function (req, u) {
    if (u.role !== 'mesul' && u.role !== 'admin') fail('forbidden');
    const t = today();
    const doorsAvail = content().filter(function (c) { return c.tarih <= t; }).length;
    const groups = rows('Gruplar').filter(function (g) { return u.role === 'admin' || g.sinif === u.sinif; }).map(function (g) {
      const m = membersOf(g.groupCode);
      const mentor = rows('Kullanicilar').filter(function (x) { return x.role === 'mentor' && x.groupCode === g.groupCode; }).map(function (x) { return x.realName; }).join(', ');
      const doneSum = m.reduce(function (s, x) { return s + x.doorsDone; }, 0);
      return { groupCode: g.groupCode, ad: g.ad, sinif: g.sinif, joinCode: g.joinCode, aktif: g.aktif === 'true', mentor: mentor, members: m.length,
        todayActive: m.filter(function (x) { return x.todayDone; }).length,
        doorRate: m.length && doorsAvail ? Math.round(100 * doneSum / (m.length * doorsAvail)) : 0,
        avgPoints: m.length ? Math.round(m.reduce(function (s, x) { return s + x.points; }, 0) / m.length) : 0 };
    });
    const hat = {};
    Object.keys(HATIM).forEach(function (k) { hat[k] = { completed: currentRound(k) - 1, round: currentRound(k), progress: roundProgress(k, currentRound(k)) }; });
    const staff = u.role === 'admin' ? rows('Kullanicilar').filter(function (x) { return x.role !== 'ogrenci'; }).map(function (x) { return { username: x.username, role: x.role, realName: x.realName, groupCode: x.groupCode, sinif: x.sinif }; }) : [];
    const t2 = today();
    const mentors = u.role === 'admin' ? rows('Kullanicilar').filter(function (x) { return x.role === 'mentor' && x.aktif === 'true'; }).map(function (m) {
      const d = doorsOf(m.id);
      return { realName: m.realName, group: groupName(m.groupCode), doorsDone: Object.keys(d).length, todayDone: !!d[t2], points: userPoints(m.id).total, streak: streakOf(d) };
    }).sort(function (a, b) { return b.points - a.points; }) : [];
    return { groups: groups, hatim: hat, doorsAvail: doorsAvail, staff: staff, mentors: mentors };
  },

  duyuruEkle: function (req, u) {
    if (u.role !== 'admin' && u.role !== 'mesul') fail('forbidden');
    const metin = clean(req.metin, 500); if (metin.length < 3) fail('fields');
    let hedef = clean(req.hedef, 6) || 'hepsi';
    if (u.role === 'mesul') hedef = u.sinif;
    if (['hepsi', '10', '12', '13'].indexOf(hedef) < 0) fail('fields');
    const bitis = clean(req.bitis, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(bitis)) fail('fields');
    append('Duyurular', { id: rand(8), metin: metin, hedef: hedef, bitis: bitis, yazan: u.realName, ts: nowIso() });
    return {};
  },

  duyuruSil: function (req, u) {
    const d = rows('Duyurular').filter(function (x) { return x.id === req.id; })[0]; if (!d) fail('fields');
    if (!(u.role === 'admin' || (u.role === 'mesul' && d.hedef === u.sinif))) fail('forbidden');
    removeRow('Duyurular', d._row);
    return {};
  },

  adminCreateGroup: function (req, u) {
    if (u.role !== 'admin') fail('forbidden');
    const ad = clean(req.ad, 40); const sinif = clean(req.sinif, 5);
    if (ad.length < 2 || !sinif) fail('fields');
    const code = 'G' + rand(5).toUpperCase();
    const join = (sinif + '-' + rand(4)).toUpperCase();
    append('Gruplar', { groupCode: code, ad: ad, sinif: sinif, joinCode: join, aktif: 'true' });
    return { groupCode: code, joinCode: join };
  },

  setGroupActive: function (req, u) {
    if (u.role !== 'admin') fail('forbidden');
    const g = rows('Gruplar').filter(function (x) { return x.groupCode === req.groupCode; })[0]; if (!g) fail('group');
    update('Gruplar', g._row, { aktif: req.aktif ? 'true' : 'false' });
    return {};
  },

  adminCreateStaff: function (req, u) {
    if (u.role !== 'admin') fail('forbidden');
    const role = clean(req.role, 10);
    if (['mentor', 'mesul', 'admin'].indexOf(role) < 0) fail('role');
    const username = clean(req.username, 20).toLowerCase();
    if (!/^[a-z0-9._]{3,20}$/.test(username)) fail('username_format');
    if (findUserBy('username', username)) fail('username_taken');
    if (!/^\d{4,8}$/.test(String(req.pin || ''))) fail('pin_format');
    const realName = clean(req.realName, 40); if (realName.length < 2) fail('name');
    let groupCode = '', sinif = clean(req.sinif, 5);
    if (role === 'mentor') {
      const g = rows('Gruplar').filter(function (x) { return x.groupCode === req.groupCode; })[0]; if (!g) fail('group');
      groupCode = g.groupCode; sinif = g.sinif;
    }
    if (role === 'mesul' && !sinif) fail('fields');
    createUser({ username: username, pin: String(req.pin), role: role, realName: realName, nickname: realName, groupCode: groupCode, sinif: sinif });
    return {};
  },

  resetPin: function (req, u) {
    const target = findUserBy('username', clean(req.username, 20).toLowerCase());
    if (!target) fail('user');
    const allowed = u.role === 'admin' ||
      (u.role === 'mentor' && target.role === 'ogrenci' && target.groupCode === u.groupCode) ||
      (u.role === 'mesul' && target.role === 'ogrenci' && target.sinif === u.sinif);
    if (!allowed) fail('forbidden');
    if (!/^\d{4,8}$/.test(String(req.pin || ''))) fail('pin_format');
    const salt = rand(16);
    update('Kullanicilar', target._row, { salt: salt, pinHash: hash(String(req.pin), salt) });
    CacheService.getScriptCache().remove('f_' + target.username);
    return {};
  },
};

function membersOf(code) {
  const t = today();
  return rows('Kullanicilar').filter(function (x) { return x.role === 'ogrenci' && x.groupCode === code && x.aktif === 'true'; }).map(function (s) {
    const d = doorsOf(s.id); const p = userPoints(s.id);
    const hat = rows('Hatim').filter(function (r) { return r.userId === s.id; });
    return { username: s.username, realName: s.realName, nickname: s.nickname, level: s.level, doorsDone: Object.keys(d).length, todayDone: !!d[t],
      points: p.total, streak: streakOf(d), lastSeen: s.lastSeen.slice(0, 10),
      hatimOpen: hat.filter(function (r) { return r.status === 'alindi'; }).length, hatimDone: hat.filter(function (r) { return r.status === 'okundu'; }).length };
  }).sort(function (a, b) { return b.points - a.points; });
}

// ====== HATIM-LOGIK ======
function unitsComplete(kind, round, excludeDua) {
  const def = HATIM[kind];
  const done = rows('Hatim').filter(function (r) { return r.kind === kind && Number(r.round) === round && r.status === 'okundu'; }).map(function (r) { return r.part; });
  for (let u = 1; u <= def.units; u++) {
    const whole = def.parts.filter(function (p) { return p.unit === u && p.whole; })[0];
    const halves = def.parts.filter(function (p) { return p.unit === u && p.half; });
    const ok = done.indexOf(whole.id) >= 0 || (halves.length && halves.every(function (h) { return done.indexOf(h.id) >= 0; }));
    if (!ok) return false;
  }
  return excludeDua || !def.hasDua || done.indexOf('dua') >= 0;
}
function currentRound(kind) {
  let r = 1;
  while (unitsComplete(kind, r, false)) r++;
  return r;
}
function roundProgress(kind, round) {
  const def = HATIM[kind];
  const list = rows('Hatim').filter(function (r) { return r.kind === kind && Number(r.round) === round; });
  let doneUnits = 0, takenUnits = 0;
  for (let u = 1; u <= def.units; u++) {
    const ps = def.parts.filter(function (p) { return p.unit === u; }).map(function (p) { return p.id; });
    const rs = list.filter(function (r) { return ps.indexOf(r.part) >= 0; });
    const whole = def.parts.filter(function (p) { return p.unit === u && p.whole; })[0].id;
    if (rs.some(function (r) { return r.part === whole && r.status === 'okundu'; }) || (rs.filter(function (r) { return r.part !== whole && r.status === 'okundu'; }).length === 2)) doneUnits++;
    else if (rs.length) takenUnits++;
  }
  return { done: doneUnits, taken: takenUnits, total: def.units };
}
function hatimState(kind, u) {
  const def = HATIM[kind]; const round = currentRound(kind);
  const list = rows('Hatim').filter(function (r) { return r.kind === kind && Number(r.round) === round; });
  const users = {};
  rows('Kullanicilar').forEach(function (x) { users[x.id] = x.nickname; });
  const parts = def.parts.map(function (p) {
    const r = list.filter(function (x) { return x.part === p.id; })[0];
    return { id: p.id, label: p.label, pts: p.pts, unit: p.unit || 0, whole: !!p.whole, half: p.half || '', dua: !!p.dua,
      status: r ? r.status : '', by: r ? (r.userId === u.id ? '' : users[r.userId] || '') : '', mine: !!(r && r.userId === u.id) };
  });
  return { kind: kind, round: round, completed: round - 1, parts: parts, progress: roundProgress(kind, round), duaReady: unitsComplete(kind, round, true) };
}
