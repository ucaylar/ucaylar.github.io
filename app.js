/* Üç Aylar – App */
(function () {
'use strict';
const API = window.UCAYLAR_API;
const $app = document.getElementById('app');
const $modal = document.getElementById('modal');
const $toast = document.getElementById('toast');

// ---------- Texte (TR / DE) ----------
const T = {
  tr: {
    appName: 'Üç Aylar', sub: 'Recep · Şaban · Ramazan', login: 'Giriş yap', register: 'Kayıt ol', username: 'Kullanıcı adı', pin: 'PIN (4–8 rakam)',
    pin2: 'PIN tekrar', joinCode: 'Kayıt kodu', realName: 'Adın ve soyadının ilk harfi (ör. Ayşe K.)', realNameHint: 'Sadece mentorun ve sorumlular görür.',
    nickname: 'Takma ad (sıralamada görünen)', usernameHint: 'küçük harf, rakam, nokta (ör. ayse.k)', go: 'Devam', logout: 'Çıkış yap',
    hello: 'Selam', points: 'puan', tabs: { bugun: 'Bugün', takvim: 'Takvim', hatim: 'Hatim', bahce: 'Bahçe', sira: 'Sıralama', grup: 'Grubum', genel: 'Genel', yonetim: 'Yönetim' },
    levels: { damla: ['Damla', '5 dk'], dere: ['Dere', '10 dk'], nehir: ['Nehir', '30 dk'] }, levelQ: 'Bugün ne kadar vaktin var?',
    openDoor: 'Kapıyı aç', tapToOpen: 'Açmak için dokun', todayTask: 'Bugünkü görevin', ozel: 'Özel günlerimdeyim',
    ozelHint: 'Bu bilgi kaydedilmez, kimse görmez.', ozelSame: 'Bu görevi özel günlerde de yapabilirsin 🌸', did: 'Yaptım ✓', doneMsg: 'Bu kapıyı açtın, maşallah!',
    fact: 'Biliyor muydun?', notReady: 'Bu kapının içeriği hazırlanıyor. Yakında burada!', locked: 'Bu kapı henüz kilitli',
    missed: n => `${n} kapıyı kaçırdın – Takvim’den telafi edebilirsin.`, lateNote: 'Telafi: daha az puan, ama yine de çok kıymetli!',
    cetele: 'Bugünkü çetelem', ceteleEdit: 'Düzenle', ceteleHint: 'Her işaret 1 puan.', streak: n => `🔥 ${n} gün üst üste`,
    items: { kuran: 'Kur’ân', cevsen: 'Cevşen', risale: 'Risale', pirlanta: 'Pırlanta', vaaz: 'Vaaz', salavat: 'Salavat', tesbihat: 'Tesbihat', kusluk: 'Kuşluk', teheccud: 'Teheccüd', oruc: 'Oruç', kitap: 'Kitap' },
    months: { 'Recep': 'Recep', 'Şaban': 'Şaban', 'Ramazan': 'Ramazan' }, day: 'gün',
    leg: { done: 'açıldı', miss: 'kaçırıldı', locked: 'kilitli', special: 'kandil' },
    hatimIntro: 'Bediüzzaman Hazretleri üç aylar girince Kur’ân’ı talebelerine cüz cüz taksim ettirirmiş; böylece her gün bir hatim indirilirmiş. Haydi biz de birlikte okuyalım!',
    hatimKinds: { kuran: 'Kur’ân', cevsen: 'Cevşen', tevhidname: 'Tevhidnâme' }, round: n => `${n}. hatim`, completedN: n => `Bu üç ayda ${n} hatim tamamlandı`,
    take: 'Al', whole: 'Tamamı', half1: '1. yarı', half2: '2. yarı', release: 'Bırak', read: 'Okudum ✓', mine: 'Sende', takenBy: n => n ? `${n} aldı` : 'Alındı', doneTag: 'Okundu',
    hlimit: (n, m) => m === 1 ? 'Her seferinde bir bölüm alabilirsin 🌸' : `Sende ${n}/${m} bölüm var. Okuduğunu işaretleyince yenisini alabilirsin.`, hlimitFull: m => m === 1 ? 'Sende bir bölüm var 🌸 Önce onu okuyup “Okudum” de, sonra yenisini alabilirsin.' : `Şu an ${m} bölümün var 🌸 Önce onları okuyup işaretle, sonra yenisini alabilirsin.`,
    nextRoundHint: 'Bu hatmin bütün bölümleri alındı – bir sonraki hatim açıldı!', waitTitle: 'Okumanı bekleyenler', waitDays: d => d === 0 ? 'bugün alındı' : `${d} gündür`,
    bekleyen: 'Bekleyen okumalar', bekleyenNone: 'Bekleyen okuma yok 🌸', serbest: 'Boşalt', serbestQ: 'Bu bölüm tekrar boşa çıksın mı?',
    free: 'Boşta', duaReminder: 'Hatim duasını unutmayalım! Bütün bölümler okununca yapılır.', duaWait: 'Önce bütün bölümler okunmalı.',
    garden: 'Bahçem', chooseFlower: 'Hangi çiçeği yetiştirmek istersin?', flowers: { gul: 'Gül', lale: 'Lale', papatya: 'Papatya', aycicegi: 'Ayçiçeği', menekse: 'Menekşe' },
    credit: 'Bahçe kredisi', shop: { su: 'Su', gunes: 'Güneş', gubre: 'Gübre' }, gardenHint: 'Toplam puanların hiç azalmaz. Sadece bahçe kredisini harcarsın.',
    stage: ['Tohum', 'Filiz', 'Fide', 'Gövde', 'Tomurcuk', 'Açılıyor', 'Çiçek', 'Tam çiçek'], nextStage: n => `Bir sonraki aşamaya ${n} büyüme puanı`,
    noCredit: 'Yeterli kredin yok – biraz daha zikir? 😊',
    fullBloom: 'Maşallah, çiçeğin tam açtı! 🌸 Onu bahçene dikip yeni bir çiçek yetiştirebilirsin.', plantNew: 'Bahçeme dik, yeni çiçek seç 🌱', chooseNext: 'Sıradaki çiçeğin hangisi olsun?', myGarden: n => `Bahçem · ${n} çiçek`, gardenEmpty: 'Tam açan çiçeklerin burada toplanacak 🌷',
    rankShow: 'Sıralamada görün', rankHint: 'Açarsan takma adınla görünürsün. Kapalıyken sadece sen kendi sıranı görürsün.',
    myRank: (r, n) => `Sen ${n} kişi içinde ${r}. sıradasın`, top: 'Sıralama', groupRank: 'Gruplar (kişi başı ortalama)', empty: 'Henüz kimse yok.',
    profile: 'Ayarlar', lang: 'Dil', myLevel: 'Varsayılan seviyem', ceteleChoose: 'Çetelemde takip ettiklerim', changePin: 'PIN değiştir', oldPin: 'Eski PIN', newPin: 'Yeni PIN', save: 'Kaydet', saved: 'Kaydedildi',
    members: 'Üyeler', joinShare: 'Kayıt kodu', today: 'Bugün', doors: 'Kapı', streakS: 'Seri', pts: 'Puan', lastSeen: 'Son', resetPin: 'PIN sıfırla', newPinFor: n => `${n} için yeni PIN`,
    overview: 'Genel bakış', groups: 'Gruplar', activeToday: 'bugün aktif', doorRate: 'kapı oranı', hatimDone: 'tamamlanan hatim',
    newGroup: 'Yeni grup', groupName: 'Grup adı', sinif: 'Sınıf', create: 'Oluştur', newStaff: 'Yeni mentor / mesul', role: 'Rol', group: 'Grup', staff: 'Ekip',
    studentRank: 'Öğrenci sıralaması', showRank: 'Sıralamayı göster', group2: 'Grup', loading: 'Yükleniyor…', rkNick: 'Takma ad', rkReal: 'Gerçek isim', rkNickHint: 'Kızların gördüğü sıralama: sadece kendini gösteren öğrenciler, takma adla. Paylaşılabilir.', rkRealHint: 'Sadece senin için – paylaşma.', rkHidden: 'gizli', rkShowHidden: 'Sıralamada gizli olanları da göster', rkNeedUpdate: 'Kimin gizli olduğunu görmek için Code.gs güncellenmeli.',
    namaz: 'Namaz', farz: 'Vakit namazları', vakit: { sabah: 'Sabah', ogle: 'Öğle', ikindi: 'İkindi', aksam: 'Akşam', yatsi: 'Yatsı' }, kaza: 'Kaza namazı', kazaHint: 'Her kaza namazı', nafile: 'Nafile (2 rekât)', nafileHint: 'Kuşluk, evvâbîn, hacet, tesbih… ve uyumadan kılınan gece namazı', teheccud: 'Teheccüd (2 rekât)', teheccudHint: 'Uyuduktan sonra kalkarak kılınan gece namazı', namazOzel: 'Özel günlerinde namaz yok; dilersen zikir ve dua ile değerlendir 🌸', perUnit: 'puan', mentorRank: 'Mentorlar arası sıralama', mentors: 'Mentorlar',
    duyuru: 'Duyuru', duyuruNew: 'Yeni duyuru', duyuruText: 'Mesaj', duyuruTarget: 'Kime?', duyuruAll: 'Herkes', duyuruUntil: 'Şu tarihe kadar göster', send: 'Gönder', del: 'Sil',
    roles: { mentor: 'Mentor', mesul: 'Mesul', admin: 'Admin', ogrenci: 'Öğrenci' }, close: 'Kapat', back: '‹ Geri', source: 'Kaynak', more: 'Devamını oku',
    errors: { login: 'Kullanıcı adı veya PIN yanlış.', locked: 'Çok fazla deneme. 15 dakika sonra tekrar dene.', join_code: 'Grup kodu bulunamadı.', username_taken: 'Bu kullanıcı adı alınmış.',
      username_format: 'Kullanıcı adı 3–20 karakter: küçük harf, rakam, nokta.', pin_format: 'PIN 4–8 rakam olmalı.', name: 'Lütfen adını yaz.', nickname: 'Takma ad en az 2 harf.',
      taken: 'Bu bölümü az önce başkası aldı.', credit: 'Yeterli kredin yok.', auth: 'Oturum sona erdi. Lütfen tekrar giriş yap.', pinmatch: 'PIN’ler aynı değil.', net: 'Bağlantı sorunu. Tekrar dene.', already: 'Bu kapı zaten açık.', dua_wait: 'Önce bütün bölümler okunmalı.', hatim_limit: 'Önce aldığın bölümleri oku 🌸', round_closed: 'Bu hatim henüz açılmadı.', locked_day: 'Bu kapı henüz kilitli.', fields: 'Lütfen bütün alanları doldur.' },
  },
  de: {
    appName: 'Üç Aylar', sub: 'Recep · Şaban · Ramazan', login: 'Anmelden', register: 'Registrieren', username: 'Benutzername', pin: 'PIN (4–8 Ziffern)',
    pin2: 'PIN wiederholen', joinCode: 'Anmeldecode', realName: 'Vorname und erster Buchstabe des Nachnamens (z. B. Ayşe K.)', realNameHint: 'Sehen nur deine Mentorin und die Verantwortlichen.',
    nickname: 'Spitzname (in der Rangliste)', usernameHint: 'Kleinbuchstaben, Zahlen, Punkt (z. B. ayse.k)', go: 'Weiter', logout: 'Abmelden',
    hello: 'Selam', points: 'Punkte', tabs: { bugun: 'Heute', takvim: 'Kalender', hatim: 'Hatim', bahce: 'Garten', sira: 'Rangliste', grup: 'Meine Gruppe', genel: 'Übersicht', yonetim: 'Verwaltung' },
    levels: { damla: ['Damla', '5 Min'], dere: ['Dere', '10 Min'], nehir: ['Nehir', '30 Min'] }, levelQ: 'Wie viel Zeit hast du heute?',
    openDoor: 'Türchen öffnen', tapToOpen: 'Zum Öffnen tippen', todayTask: 'Deine Aufgabe heute', ozel: 'Ich habe meine Tage',
    ozelHint: 'Wird nicht gespeichert, niemand sieht es.', ozelSame: 'Diese Aufgabe kannst du auch an diesen Tagen machen 🌸', did: 'Erledigt ✓', doneMsg: 'Türchen geschafft, maşallah!',
    fact: 'Wusstest du?', notReady: 'Der Inhalt dieses Türchens wird noch vorbereitet. Bald hier!', locked: 'Dieses Türchen ist noch verschlossen',
    missed: n => `${n} Türchen verpasst – du kannst sie im Kalender nachholen.`, lateNote: 'Nachholen: weniger Punkte, aber trotzdem wertvoll!',
    cetele: 'Mein Çetele heute', ceteleEdit: 'Bearbeiten', ceteleHint: 'Jedes Häkchen 1 Punkt.', streak: n => `🔥 ${n} Tage am Stück`,
    items: { kuran: 'Koran', cevsen: 'Cevşen', risale: 'Risale', pirlanta: 'Pırlanta', vaaz: 'Vaaz', salavat: 'Salavat', tesbihat: 'Tesbihat', kusluk: 'Kuşluk', teheccud: 'Teheccüd', oruc: 'Fasten', kitap: 'Buch' },
    months: { 'Recep': 'Recep', 'Şaban': 'Şaban', 'Ramazan': 'Ramadan' }, day: 'Tag',
    leg: { done: 'geöffnet', miss: 'verpasst', locked: 'verschlossen', special: 'Kandil' },
    hatimIntro: 'Bediüzzaman ließ zu Beginn der drei Monate den Koran Cüz für Cüz unter seinen Schülern aufteilen – so wurde jeden Tag ein Hatim gelesen. Lasst uns das auch gemeinsam machen!',
    hatimKinds: { kuran: 'Koran', cevsen: 'Cevşen', tevhidname: 'Tevhidnâme' }, round: n => `${n}. Hatim`, completedN: n => `${n} Hatim in diesen drei Monaten abgeschlossen`,
    take: 'Nehmen', whole: 'Ganz', half1: '1. Hälfte', half2: '2. Hälfte', release: 'Freigeben', read: 'Gelesen ✓', mine: 'Bei dir', takenBy: n => n ? `${n} hat es` : 'Vergeben', doneTag: 'Gelesen',
    hlimit: (n, m) => m === 1 ? 'Du kannst immer einen Teil auf einmal nehmen 🌸' : `Du hast ${n}/${m} Teile. Sobald du einen als gelesen markierst, kannst du einen neuen nehmen.`, hlimitFull: m => m === 1 ? 'Du hast gerade einen Teil 🌸 Lies ihn zuerst und tippe auf „Gelesen“, dann kannst du einen neuen nehmen.' : `Du hast gerade ${m} Teile 🌸 Lies sie zuerst und markiere sie, dann kannst du neue nehmen.`,
    nextRoundHint: 'Alle Teile dieses Hatims sind vergeben – der nächste Hatim ist geöffnet!', waitTitle: 'Wartet auf dich', waitDays: d => d === 0 ? 'heute genommen' : `seit ${d} Tagen`,
    bekleyen: 'Offene Lesungen', bekleyenNone: 'Keine offenen Lesungen 🌸', serbest: 'Freigeben', serbestQ: 'Diesen Teil wieder freigeben?',
    free: 'Frei', duaReminder: 'Die Hatim-Dua nicht vergessen! Sie wird gelesen, wenn alle Teile fertig sind.', duaWait: 'Erst müssen alle Teile gelesen sein.',
    garden: 'Mein Garten', chooseFlower: 'Welche Blume möchtest du wachsen lassen?', flowers: { gul: 'Rose', lale: 'Tulpe', papatya: 'Gänseblümchen', aycicegi: 'Sonnenblume', menekse: 'Veilchen' },
    credit: 'Garten-Guthaben', shop: { su: 'Wasser', gunes: 'Sonne', gubre: 'Dünger' }, gardenHint: 'Deine Gesamtpunkte sinken nie. Ausgegeben wird nur das Garten-Guthaben.',
    stage: ['Samen', 'Keim', 'Setzling', 'Stängel', 'Knospe', 'Öffnet sich', 'Blüte', 'Volle Blüte'], nextStage: n => `Noch ${n} Wachstumspunkte bis zur nächsten Stufe`,
    noCredit: 'Nicht genug Guthaben – noch ein bisschen Zikir? 😊',
    fullBloom: 'Maşallah, deine Blume ist voll erblüht! 🌸 Du kannst sie in deinen Garten setzen und eine neue wachsen lassen.', plantNew: 'In den Garten setzen, neue Blume wählen 🌱', chooseNext: 'Welche Blume soll als Nächstes wachsen?', myGarden: n => `Mein Garten · ${n} Blumen`, gardenEmpty: 'Deine voll erblühten Blumen werden hier gesammelt 🌷',
    rankShow: 'In der Rangliste zeigen', rankHint: 'Wenn an, erscheinst du mit deinem Spitznamen. Sonst siehst nur du deinen Platz.',
    myRank: (r, n) => `Du bist auf Platz ${r} von ${n}`, top: 'Rangliste', groupRank: 'Gruppen (Durchschnitt pro Person)', empty: 'Noch niemand.',
    profile: 'Einstellungen', lang: 'Sprache', myLevel: 'Mein Standard-Niveau', ceteleChoose: 'Was ich im Çetele verfolge', changePin: 'PIN ändern', oldPin: 'Alte PIN', newPin: 'Neue PIN', save: 'Speichern', saved: 'Gespeichert',
    members: 'Mitglieder', joinShare: 'Anmeldecode', today: 'Heute', doors: 'Türchen', streakS: 'Serie', pts: 'Punkte', lastSeen: 'Zuletzt', resetPin: 'PIN zurücksetzen', newPinFor: n => `Neue PIN für ${n}`,
    overview: 'Übersicht', groups: 'Gruppen', activeToday: 'heute aktiv', doorRate: 'Türchen-Quote', hatimDone: 'Hatim fertig',
    newGroup: 'Neue Gruppe', groupName: 'Gruppenname', sinif: 'Klasse', create: 'Anlegen', newStaff: 'Neue Mentorin / Mesul', role: 'Rolle', group: 'Gruppe', staff: 'Team',
    studentRank: 'Rangliste der Schülerinnen', showRank: 'Rangliste anzeigen', group2: 'Gruppe', loading: 'Wird geladen…', rkNick: 'Spitzname', rkReal: 'Echter Name', rkNickHint: 'Die Rangliste, die die Mädchen sehen: nur freigeschaltete, mit Spitznamen. Zum Teilen geeignet.', rkRealHint: 'Nur für dich – nicht teilen.', rkHidden: 'versteckt', rkShowHidden: 'Auch die zeigen, die sich in der Rangliste verstecken', rkNeedUpdate: 'Um zu sehen, wer versteckt ist, muss Code.gs aktualisiert werden.',
    namaz: 'Namaz', farz: 'Pflichtgebete', vakit: { sabah: 'Sabah', ogle: 'Öğle', ikindi: 'İkindi', aksam: 'Akşam', yatsi: 'Yatsı' }, kaza: 'Kaza (Nachholgebet)', kazaHint: 'Je Kaza-Gebet', nafile: 'Nafile (2 Rekât)', nafileHint: 'Kuşluk, Evvâbîn, Hacet, Tesbih… und Nachtgebet ohne vorher zu schlafen', teheccud: 'Teheccüd (2 Rekât)', teheccudHint: 'Nachtgebet, nachdem man geschlafen hat und aufgestanden ist', namazOzel: 'An diesen Tagen kein Namaz – gern Zikir und Dua 🌸', perUnit: 'Punkte', mentorRank: 'Rangliste unter Mentorinnen', mentors: 'Mentorinnen',
    duyuru: 'Mitteilung', duyuruNew: 'Neue Mitteilung', duyuruText: 'Nachricht', duyuruTarget: 'An wen?', duyuruAll: 'Alle', duyuruUntil: 'Anzeigen bis', send: 'Senden', del: 'Löschen',
    roles: { mentor: 'Mentorin', mesul: 'Mesul', admin: 'Admin', ogrenci: 'Schülerin' }, close: 'Schließen', back: '‹ Zurück', source: 'Quelle', more: 'Weiterlesen',
    errors: { login: 'Benutzername oder PIN falsch.', locked: 'Zu viele Versuche. Bitte in 15 Minuten nochmal.', join_code: 'Gruppencode nicht gefunden.', username_taken: 'Benutzername ist schon vergeben.',
      username_format: 'Benutzername 3–20 Zeichen: Kleinbuchstaben, Zahlen, Punkt.', pin_format: 'PIN muss 4–8 Ziffern haben.', name: 'Bitte deinen Namen eingeben.', nickname: 'Spitzname mindestens 2 Zeichen.',
      taken: 'Diesen Teil hat gerade jemand anderes genommen.', credit: 'Nicht genug Guthaben.', auth: 'Sitzung abgelaufen. Bitte neu anmelden.', pinmatch: 'PINs stimmen nicht überein.', net: 'Verbindungsproblem. Bitte nochmal.', already: 'Dieses Türchen ist schon offen.', dua_wait: 'Erst müssen alle Teile gelesen sein.', hatim_limit: 'Lies zuerst deine genommenen Teile 🌸', round_closed: 'Dieser Hatim ist noch nicht geöffnet.', locked_day: 'Dieses Türchen ist noch verschlossen.', fields: 'Bitte alle Felder ausfüllen.' },
  },
};
let lang = localStorage.getItem('ua_lang') || 'tr';
const t = () => T[lang];

// ---------- Helfer ----------
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const qs = (s, el) => (el || document).querySelector(s);
const qsa = (s, el) => Array.from((el || document).querySelectorAll(s));
function toast(msg) { $toast.textContent = msg; $toast.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => $toast.classList.remove('show'), 2600); }
function errText(code) { return t().errors[code] || t().errors.net; }
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const em = ['🌸', '✨', '🌿', '💛', '🌙'];
  for (let i = 0; i < 26; i++) { const x = document.createElement('i'); x.textContent = em[i % em.length]; x.style.left = Math.random() * 100 + 'vw'; x.style.animationDelay = Math.random() * .6 + 's'; box.appendChild(x); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}

let token = localStorage.getItem('ua_token');
async function api(action, data) {
  let res;
  try {
    const r = await fetch(API, { method: 'POST', body: JSON.stringify(Object.assign({ action: action, token: token }, data || {})) });
    res = await r.json();
  } catch (e) { throw { code: 'net' }; }
  if (!res.ok) {
    if (res.error === 'auth') { logoutLocal(); throw { code: 'auth' }; }
    throw { code: res.error };
  }
  return res;
}
function logoutLocal() { token = null; localStorage.removeItem('ua_token'); S = null; renderAuth(); }

// ---------- Zustand ----------
let S = null;            // boot-Daten
let tab = 'bugun';
let hatimKind = 'kuran';
let calMonth = null;
let staffView = null;     // gewählte Gruppe in Übersicht
const ozelKey = d => 'ua_ozel_' + d;   // nur lokal

async function boot() {
  try { S = await api('boot'); } catch (e) { if (e.code !== 'auth') { $app.innerHTML = `<div class="hero"><p>${esc(errText(e.code))}</p><button class="btn" id="retry">↻</button></div>`; qs('#retry').onclick = boot; } return; }
  if (S.user.lang && S.user.lang !== lang) { lang = S.user.lang; localStorage.setItem('ua_lang', lang); }
  if (!calMonth) { const td = S.calendar.find(c => c.tarih === S.today); calMonth = td ? td.ay : (S.calendar.find(c => c.open) ? S.calendar.filter(c => c.open).pop().ay : 'Recep'); }
  if (!tabsFor().some(x => x[0] === tab)) tab = tabsFor()[0][0];
  render();
}
const isStaff = () => S && S.user.role !== 'ogrenci';
const plays = () => !!S && S.user.role !== 'mesul';

// ---------- Anmeldung ----------
function renderAuth(mode) {
  mode = mode || 'login';
  const L = t();
  $app.innerHTML = `
  <div class="hero"><div class="moon"></div><h1>${L.appName}</h1><p>${L.sub}</p></div>
  <main>
    <div class="row" style="justify-content:flex-end;margin-bottom:6px">${langSwitch()}</div>
    <div class="seg"><button data-m="login" class="${mode === 'login' ? 'on' : ''}">${L.login}</button><button data-m="register" class="${mode === 'register' ? 'on' : ''}">${L.register}</button></div>
    <form class="card" id="authf" autocomplete="on">
      ${mode === 'register' ? `
        <label class="f"><span>${L.joinCode}</span><input name="joinCode" required autocapitalize="characters"></label>
        <label class="f"><span>${L.realName}</span><input name="realName" required autocomplete="name"><small class="muted">${L.realNameHint}</small></label>
        <label class="f"><span>${L.nickname}</span><input name="nickname" maxlength="20"></label>` : ''}
      <label class="f"><span>${L.username}</span><input name="username" required autocapitalize="none" autocomplete="username">${mode === 'register' ? `<small class="muted">${L.usernameHint}</small>` : ''}</label>
      <label class="f"><span>${L.pin}</span><input name="pin" type="password" inputmode="numeric" pattern="[0-9]*" required autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}"></label>
      ${mode === 'register' ? `<label class="f"><span>${L.pin2}</span><input name="pin2" type="password" inputmode="numeric" pattern="[0-9]*" required></label>` : ''}
      <div class="err" id="aerr"></div>
      <button class="btn block" type="submit">${mode === 'login' ? L.login : L.register}</button>
    </form>
  </main>`;
  qsa('[data-m]').forEach(b => b.onclick = () => renderAuth(b.dataset.m));
  bindLang(() => renderAuth(mode));
  qs('#authf').onsubmit = async ev => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target).entries());
    const btn = qs('button[type=submit]', ev.target); const er = qs('#aerr');
    if (mode === 'register' && f.pin !== f.pin2) { er.textContent = errText('pinmatch'); return; }
    btn.disabled = true; er.textContent = '';
    try {
      const r = await api(mode, { username: (f.username || '').trim().toLowerCase(), pin: f.pin, joinCode: f.joinCode, realName: f.realName, nickname: f.nickname });
      token = r.token; localStorage.setItem('ua_token', token); tab = ''; calMonth = null;
      if (mode === 'register') { await api('profile', { lang: lang }); tab = 'bugun'; }
      boot();
    } catch (e) { er.textContent = errText(e.code); btn.disabled = false; }
  };
}
function langSwitch() { return `<div class="seg" style="width:110px"><button data-lang="tr" class="${lang === 'tr' ? 'on' : ''}">TR</button><button data-lang="de" class="${lang === 'de' ? 'on' : ''}">DE</button></div>`; }
function bindLang(after) {
  qsa('[data-lang]').forEach(b => b.onclick = async () => {
    lang = b.dataset.lang; localStorage.setItem('ua_lang', lang);
    if (S) { S.user.lang = lang; api('profile', { lang: lang }).catch(() => {}); }
    after();
  });
}

// ---------- Hauptgerüst ----------
function tabsFor() {
  const r = S.user.role;
  if (r === 'ogrenci') return [['bugun', '🚪'], ['takvim', '🗓️'], ['hatim', '📖'], ['bahce', '🌷'], ['sira', '⭐']];
  if (r === 'mentor') return [['bugun', '🚪'], ['takvim', '🗓️'], ['hatim', '📖'], ['bahce', '🌷'], ['sira', '⭐'], ['grup', '👭']];
  if (r === 'mesul') return [['genel', '📊'], ['takvim', '🗓️'], ['hatim', '📖']];
  return [['genel', '📊'], ['bugun', '🚪'], ['takvim', '🗓️'], ['hatim', '📖'], ['bahce', '🌷'], ['yonetim', '⚙️']];
}
function render() {
  if (!S) return;
  const L = t(); const u = S.user;
  const first = (u.realName || u.nickname || '').split(' ')[0];
  const sub = (isStaff() && !(S.streak && plays())) ? (L.roles[u.role] + (S.groupName ? ' · ' + S.groupName : '') + (u.role === 'mesul' ? ' · ' + u.sinif + '.' : '')) : (S.streak ? L.streak(S.streak) : L.sub);
  $app.innerHTML = `
  <header class="top">
    <h1>${esc(L.hello)}, ${esc(first)} 🌙<small>${esc(sub)}</small></h1>
    ${!plays() ? '' : `<span class="pill">✦ ${S.points.total} ${L.points}</span>`}
    <button class="iconbtn" id="gear" aria-label="${L.profile}">⚙︎</button>
  </header>
  <main id="view"></main>
  <nav class="tabs"><div class="in">${tabsFor().map(([k, ic]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}"><span class="ic">${ic}</span>${L.tabs[k]}</button>`).join('')}</div></nav>`;
  qsa('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; staffView = null; render(); window.scrollTo(0, 0); });
  qs('#gear').onclick = openProfile;
  const v = qs('#view');
  const dz = (S.duyurular || []).filter(d => !localStorage.getItem('ua_dz_' + d.id));
  if (dz.length && ['bugun', 'grup', 'genel'].includes(tab)) {
    const box = document.createElement('div');
    box.innerHTML = dz.map(d => `<div class="card duyuru"><div class="row"><b>📣 ${esc(L.duyuru)}</b><span class="spacer"></span><button class="btn sm ghost" data-dz="${esc(d.id)}">✕</button></div><p style="margin:8px 0 0;white-space:pre-line;line-height:1.5">${esc(d.metin)}</p></div>`).join('');
    v.parentNode.insertBefore(box, v);
    qsa('[data-dz]', box).forEach(b => b.onclick = () => { localStorage.setItem('ua_dz_' + b.dataset.dz, '1'); b.closest('.duyuru').remove(); });
  }
  ({ bugun: viewToday, takvim: viewCalendar, hatim: viewHatim, bahce: viewGarden, sira: viewRanking, grup: viewGroup, genel: viewOverview, yonetim: viewAdmin }[tab] || viewToday)(v);
}

// ---------- Türchen ----------
function dayCard(d, opts) {
  opts = opts || {};
  const L = t();
  const label = `${L.months[d.ay] || d.ay} ${d.gun}`;
  const head = `<div class="daytitle"><b>${esc(label)}</b>${d.baslik ? `<span class="badge gold">${esc(d.baslik)}</span>` : ''}${d.tema ? `<span class="badge">${esc(d.tema)}</span>` : ''}</div>`;
  if (!d.open) return head + `<div class="card center muted">🔒 ${L.locked}</div>`;
  if (!d.ready) return head + `<div class="card center muted">🌱 ${L.notReady}</div>`;
  if (!d.done && !opts.revealed) {
    return head + `<div class="door" data-reveal="${d.tarih}"><div class="arch"><b>${d.gun}</b></div><div class="knob"></div><div class="hint">${L.tapToOpen}</div></div>`;
  }
  const quote = `<div class="quote">${d.arapcaGorsel ? `<img class="arimg" src="${esc(d.arapcaGorsel)}" alt=""><div class="small muted center" style="margin:-8px 0 10px;font-size:11px">Diyanet Mushafı</div>` : ''}${d.arapca ? `<div class="ar">${esc(d.arapca)}</div>` : ''}<div class="tx">${esc(d.alinti)}</div>${d.meal && d.meal !== d.alinti ? `<div class="small muted" style="margin-top:8px">${esc(d.meal)}</div>` : ''}
    <div class="src">${esc(d.kaynak)}${d.link ? ` · <a href="${esc(d.link)}" target="_blank" rel="noopener">${L.more}</a>` : ''}</div></div>`;
  if (d.done) {
    return head + quote + `<div class="donebar">🌸 ${L.doneMsg} <span class="spacer"></span><span class="badge sage">${esc(L.levels[d.doneLevel] ? L.levels[d.doneLevel][0] : '')}</span></div>` +
      (d.bilgi ? `<div class="fact"><h3>💡 ${L.fact}</h3><p>${esc(d.bilgi)}</p>${d.bilgiKaynak ? `<div class="small muted" style="margin-top:6px">${L.source}: ${esc(d.bilgiKaynak)}</div>` : ''}</div>` : '');
  }
  const lv = opts.level || S.user.level || 'damla';
  const oz = localStorage.getItem(ozelKey(d.tarih)) === '1';
  const taskText = oz ? (d.ozel || d[lv]) : d[lv];
  const late = d.tarih < S.today;
  return head + quote + `<div class="card">
    <h2>${L.todayTask}</h2>
    <div class="small muted">${L.levelQ}</div>
    <div class="levels">${['damla', 'dere', 'nehir'].map(k => `<button data-lv="${k}" class="${k === lv ? 'on' : ''}"><span class="e">${{ damla: '💧', dere: '🌊', nehir: '🏞️' }[k]}</span><b>${L.levels[k][0]}</b><small>${L.levels[k][1]}</small></button>`).join('')}</div>
    <div class="task">${esc(taskText)}</div>
    ${oz && !d.ozel ? `<div class="small" style="color:var(--lav);font-weight:700;margin:-6px 0 10px">${L.ozelSame}</div>` : ''}
    <div class="ozel"><button class="switch ${oz ? 'on' : ''}" data-ozel="${d.tarih}" aria-label="${L.ozel}"></button><span>${L.ozel}<br><small style="font-weight:600">${L.ozelHint}</small></span></div>
    ${late ? `<div class="small muted" style="margin-bottom:8px">⏳ ${L.lateNote}</div>` : ''}
    <button class="btn block sage" data-done="${d.tarih}" data-level="${lv}">${L.did}</button>
  </div>`;
}
function bindDay(root, d, rerender) {
  const r = qs('[data-reveal]', root);
  if (r) r.onclick = () => { qs('.arch', r).style.transform = 'perspective(600px) rotateY(-75deg)'; setTimeout(() => rerender({ revealed: true }), 450); };
  qsa('[data-lv]', root).forEach(b => b.onclick = () => rerender({ revealed: true, level: b.dataset.lv }));
  const oz = qs('[data-ozel]', root);
  if (oz) oz.onclick = () => { const k = ozelKey(d.tarih); localStorage.getItem(k) === '1' ? localStorage.removeItem(k) : localStorage.setItem(k, '1'); rerender({ revealed: true, level: (qs('.levels .on', root) || {}).dataset ? qs('.levels .on', root).dataset.lv : null }); };
  const done = qs('[data-done]', root);
  if (done) done.onclick = async () => {
    done.disabled = true;
    try {
      const res = await api('door', { tarih: d.tarih, level: done.dataset.level });
      Object.assign(d, { done: true, doneLevel: done.dataset.level, bilgi: res.bilgi, bilgiKaynak: res.bilgiKaynak });
      S.points = res.total; confetti(); toast(`+${res.points} ${t().points} 🌸`);
      const fresh = await api('boot'); S = fresh; rerender({});
    } catch (e) { toast(errText(e.code)); done.disabled = false; }
  };
}

function viewToday(v) {
  const L = t();
  const d = S.calendar.find(c => c.tarih === S.today);
  const first = S.calendar[0];
  const missed = S.calendar.filter(c => c.open && c.ready && !c.done && c.tarih < S.today).length;
  let html = '';
  const hb = S.hatimBekleyen || [];
  if (hb.length) html += `<div class="card hwait" style="background:var(--gold-soft);box-shadow:none"><b>📖 ${L.waitTitle}</b>${hb.map(x => `<div class="row small" style="margin-top:6px"><span>${esc(L.hatimKinds[x.kind])} · ${esc(x.label)}</span><span class="spacer"></span><span class="${x.days >= 7 ? '' : 'muted'}" style="${x.days >= 7 ? 'color:var(--rose);font-weight:800' : ''}">${esc(L.waitDays(x.days))}</span></div>`).join('')}
    <button class="btn sm soft" id="gohatim" style="margin-top:10px">${L.tabs.hatim} →</button></div>`;
  if (!d) {
    const before = first && S.today < first.tarih;
    html += `<div class="card center"><div style="font-size:40px">🌙</div><p>${before ? (lang === 'tr' ? 'Üç aylar çok yakında başlıyor!' : 'Die drei Monate beginnen bald!') : (lang === 'tr' ? 'Üç aylar tamamlandı. Allah kabul etsin!' : 'Die drei Monate sind vorbei. Möge Allah es annehmen!')}</p></div>`;
  } else html += `<div id="dayc"></div>`;
  if (missed) html += `<div class="card small" style="background:var(--rose-soft);box-shadow:none"><b>🗓️ ${L.missed(missed)}</b></div>`;
  html += `<div class="card"><div class="row"><h2 style="margin:0">${L.cetele}</h2><span class="spacer"></span><button class="btn sm ghost" id="cedit">${L.ceteleEdit}</button></div>
    <p class="small muted" style="margin:4px 0 10px">${L.ceteleHint}</p>
    <div class="chips">${((S.user.cetele.filter(k => S.ceteleItems.includes(k))).length ? S.user.cetele.filter(k => S.ceteleItems.includes(k)) : ['kuran']).map(k => `<button class="chip ${S.ceteleToday.includes(k) ? 'on' : ''}" data-ce="${k}">${S.ceteleToday.includes(k) ? '✓ ' : ''}${esc(L.items[k] || k)}</button>`).join('')}</div></div>`;
  html += namazCard();
  v.innerHTML = html;
  if (qs('#gohatim', v)) qs('#gohatim', v).onclick = () => { const h = S.hatimBekleyen[0]; if (h) hatimKind = h.kind; tab = 'hatim'; render(); window.scrollTo(0, 0); };
  bindNamaz(v);
  if (d) {
    const box = qs('#dayc', v);
    const draw = o => { box.innerHTML = dayCard(d, o); bindDay(box, d, o2 => { if (o2 && Object.keys(o2).length === 0) { render(); } else draw(o2); }); };
    draw({});
  }
  qsa('[data-ce]', v).forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { const r = await api('ceteleToggle', { item: b.dataset.ce }); const k = b.dataset.ce;
      S.ceteleToday = r.on ? S.ceteleToday.concat(k) : S.ceteleToday.filter(x => x !== k); S.points = r.total;
      if (r.on) toast(`+1 ${L.points}`); render();
    } catch (e) { toast(errText(e.code)); b.disabled = false; }
  });
  qs('#cedit', v).onclick = openProfile;
}

function namazCard() {
  const L = t(); const N = S.namazToday || {}; const C = S.namazCfg || {};
  if (localStorage.getItem(ozelKey(S.today)) === '1') return `<div class="card"><h2>🕌 ${L.namaz}</h2><p class="small" style="color:var(--lav);font-weight:700;margin:0">${L.namazOzel}</p></div>`;
  const cnt = (k, label, hint) => `<div class="hrow"><div class="lft"><span class="nm">${label}</span><span class="st">${hint} · ${C[k] ? C[k].pts : ''} ${L.perUnit}</span></div>
    <span class="acts" style="align-items:center"><button class="btn sm ghost" data-nm="${k}" data-d="-1">−</button><b style="min-width:22px;text-align:center">${N[k] || 0}</b><button class="btn sm soft" data-nm="${k}" data-d="1">+</button></span></div>`;
  return `<div class="card"><h2>🕌 ${L.namaz}</h2>
    <div class="small muted" style="font-weight:700;margin-bottom:8px">${L.farz}</div>
    <div class="chips">${['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'].map(k => `<button class="chip ${N[k] ? 'on' : ''}" data-nm="${k}" data-set="${N[k] ? 0 : 1}">${N[k] ? '✓ ' : ''}${L.vakit[k]}</button>`).join('')}</div>
    <div style="margin-top:8px">${cnt('kaza', L.kaza, L.kazaHint)}${cnt('nafile', L.nafile, L.nafileHint)}${cnt('teheccud', L.teheccud, L.teheccudHint)}</div></div>`;
}
function bindNamaz(v) {
  qsa('[data-nm]', v).forEach(b => b.onclick = async () => {
    const k = b.dataset.nm; const cur = (S.namazToday || {})[k] || 0;
    const adet = b.dataset.set !== undefined ? Number(b.dataset.set) : Math.max(0, cur + Number(b.dataset.d));
    if (adet === cur) return;
    b.disabled = true;
    try { const r = await api('namazSet', { tip: k, adet: adet }); S.namazToday = Object.assign({}, S.namazToday, { [k]: r.adet }); const diff = r.total.total - S.points.total; S.points = r.total; if (diff > 0) toast(`+${diff} ${t().points}`); render(); }
    catch (e) { toast(errText(e.code)); b.disabled = false; }
  });
}

// ---------- Kalender ----------
function viewCalendar(v) {
  const L = t();
  const months = [...new Set(S.calendar.map(c => c.ay))];
  const ram = S.calendar.find(c => c.ay === 'Ramazan');
  const visible = months.filter(m => m !== 'Ramazan' || (ram && S.today >= ram.tarih) || !plays());
  if (!visible.includes(calMonth)) calMonth = visible[0];
  const days = S.calendar.filter(c => c.ay === calMonth);
  v.innerHTML = `<div class="seg" style="margin-top:6px">${visible.map(m => `<button data-mo="${esc(m)}" class="${m === calMonth ? 'on' : ''}">${esc(L.months[m] || m)}</button>`).join('')}</div>
    <div class="card"><div class="grid">${days.map(c => {
      const cls = ['cell', !c.open ? 'locked' : c.done ? 'done' : (c.tarih < S.today && c.ready ? 'miss' : ''), c.tarih === S.today ? 'today' : '', c.baslik && c.baslik !== 'Cuma' ? 'special' : ''].join(' ');
      return `<button class="${cls}" data-day="${c.tarih}">${c.gun}<small>${c.tarih.slice(8, 10)}.${c.tarih.slice(5, 7)}.</small>${!c.open ? '<span class="mark">🔒</span>' : c.done ? '<span class="mark">🌸</span>' : ''}</button>`;
    }).join('')}</div>
    <div class="legend"><span><i style="background:var(--sage-soft)"></i>${L.leg.done}</span><span><i style="background:var(--rose-soft)"></i>${L.leg.miss}</span><span><i style="background:#F3ECE4"></i>${L.leg.locked}</span><span style="color:var(--gold)">✦ ${L.leg.special}</span></div></div>`;
  qsa('[data-mo]', v).forEach(b => b.onclick = () => { calMonth = b.dataset.mo; render(); });
  qsa('[data-day]', v).forEach(b => b.onclick = () => {
    const d = S.calendar.find(c => c.tarih === b.dataset.day);
    if (!d.open) { toast('🔒 ' + L.locked); return; }
    openSheet(box => {
      const draw = o => { box.innerHTML = dayCard(d, !plays() ? Object.assign({ revealed: true }, o) : o); if (!plays()) { qsa('[data-done],[data-ozel]', box).forEach(x => x.closest('.ozel') ? x.closest('.ozel').remove() : x.remove()); } bindDay(box, d, o2 => { if (o2 && Object.keys(o2).length === 0) { render(); draw({}); } else draw(o2); }); };
      draw({});
    });
  });
}

// ---------- Hatim ----------
async function viewHatim(v) {
  const L = t();
  v.innerHTML = `<div class="seg" style="margin-top:6px">${['kuran', 'cevsen', 'tevhidname'].map(k => `<button data-hk="${k}" class="${k === hatimKind ? 'on' : ''}">${L.hatimKinds[k]}</button>`).join('')}</div><div id="hbox"><div class="card center muted">…</div></div>`;
  qsa('[data-hk]', v).forEach(b => b.onclick = () => { hatimKind = b.dataset.hk; render(); });
  let st;
  try { st = await api('hatim', { kind: hatimKind }); } catch (e) { qs('#hbox', v).innerHTML = `<div class="card">${esc(errText(e.code))}</div>`; return; }
  drawHatim(qs('#hbox', v), st);
}
function drawHatim(box, st) {
  const L = t();
  const rounds = st.rounds || [{ round: st.round, parts: st.parts, progress: st.progress, duaReady: st.duaReady }];
  const full = st.limit && st.myOpen >= st.limit;
  const tagFor = p => p.status === 'okundu' ? `<span class="tag ok">✓ ${L.doneTag}</span>` : p.mine ? `<span class="tag mine">${L.mine}</span>` : p.status ? `<span class="tag">${esc(L.takenBy(p.by))}</span>` : '';
  const roundHtml = (rd, idx) => {
    const R = rd.round;
    const actsFor = (p, label) => {
      if (p.mine && p.status === 'alindi') return `<button class="btn sm sage" data-op="done" data-r="${R}" data-p="${p.id}">${L.read}</button><button class="btn sm ghost" data-op="release" data-r="${R}" data-p="${p.id}">${L.release}</button>`;
      if (!p.status && (p.dua || !full) && plays()) return `<button class="btn sm soft" data-op="claim" data-r="${R}" data-p="${p.id}">${label || L.take}</button>`;
      return '';
    };
    const byUnit = {};
    rd.parts.forEach(p => { if (!p.dua) (byUnit[p.unit] = byUnit[p.unit] || []).push(p); });
    const dua = rd.parts.find(p => p.dua);
    const pct = Math.round(100 * rd.progress.done / rd.progress.total);
    const rowsHtml = Object.keys(byUnit).map(u => {
      const ps = byUnit[u];
      const whole = ps.find(p => p.whole); const halves = ps.filter(p => p.half);
      const anyHalf = halves.some(h => h.status);
      let st2 = '', acts = '';
      if (whole.status || !anyHalf) {
        st2 = whole.status ? tagFor(whole) : `<span class="muted">${L.free}</span>`;
        acts = whole.status ? actsFor(whole) : actsFor(whole, halves.length ? L.whole : L.take) + halves.map(h => actsFor(h, h.half === 'a' ? L.half1 : L.half2)).join('');
      } else {
        st2 = halves.map(h => `${h.half === 'a' ? '½¹' : '½²'} ${h.status ? tagFor(h) : `<span class="muted">${L.free}</span>`}`).join('<br>');
        acts = halves.map(h => h.status ? actsFor(h) : actsFor(h, h.half === 'a' ? L.half1 : L.half2)).join('');
      }
      return `<div class="hrow"><div class="lft"><span class="nm">${esc(hatimKind === 'kuran' ? u + '. Cüz' : whole.label)}</span><span class="st">${st2}</span></div><span class="acts">${acts}</span></div>`;
    }).join('');
    const hasFree = r => r.parts.some(p => !p.dua && !p.status);
    const firstFree = rounds.findIndex(hasFree);
    const isOpen = rounds.length === 1 || rd.parts.some(p => p.mine && p.status === 'alindi') || idx === (firstFree < 0 ? 0 : firstFree);
    return `<details class="card hround" ${isOpen ? 'open' : ''}>
      <summary class="row" style="cursor:pointer;list-style:none"><h2 style="margin:0">${L.round(R)}</h2><span class="spacer"></span><b>${rd.progress.done}/${rd.progress.total}</b>${rounds.length > 1 ? '<span class="muted" style="margin-left:8px">▾</span>' : ''}</summary>
      <div class="prog"><div style="width:${pct}%"></div></div>
      ${rowsHtml}
      ${dua ? `<div class="hrow dua"><div class="lft"><span class="nm">🤲 ${esc(dua.label === 'Hatim Duası' ? (lang === 'tr' ? 'Hatim Duası' : 'Hatim-Dua') : 'Dua')}</span><span class="st">${dua.status ? tagFor(dua) : `<span>${L.duaReminder}</span>`}</span></div><span class="acts">${actsFor(dua)}</span></div>` : ''}
    </details>`;
  };
  box.innerHTML = `
    ${hatimKind === 'kuran' ? `<div class="card small" style="background:var(--gold-soft);box-shadow:none;line-height:1.5">📜 ${L.hatimIntro}</div>` : ''}
    ${st.completed ? `<div class="card small center" style="color:var(--sage);font-weight:800">🎉 ${L.completedN(st.completed)}</div>` : ''}
    ${plays() && st.limit ? `<div class="card small" style="line-height:1.5;${full ? 'background:var(--rose-soft);box-shadow:none' : ''}">${full ? L.hlimitFull(st.limit) : L.hlimit(st.myOpen, st.limit)}</div>` : ''}
    ${rounds.length > 1 && !rounds[0].parts.some(p => !p.dua && !p.status) ? `<div class="small muted center" style="margin:4px 0 8px">✨ ${L.nextRoundHint}</div>` : ''}
    ${rounds.map(roundHtml).join('')}`;
  qsa('[data-op]', box).forEach(b => b.onclick = async () => {
    b.disabled = true;
    try {
      const st2 = await api('hatimAction', { kind: hatimKind, op: b.dataset.op, part: b.dataset.p, round: Number(b.dataset.r) });
      if (b.dataset.op === 'done') { toast('🌸 ' + t().doneTag); if ((st2.completed || 0) > (st.completed || 0)) confetti(); }
      drawHatim(box, st2);
      if (plays()) api('boot').then(r => { S = r; qs('.pill') && (qs('.pill').textContent = `✦ ${S.points.total} ${t().points}`); });
    } catch (e) { toast(errText(e.code)); if (['taken', 'hatim_limit', 'round_closed'].includes(e.code)) api('hatim', { kind: hatimKind }).then(s => drawHatim(box, s)); else b.disabled = false; }
  });
}

// Liste der offenen Lesungen für Mentorin / Mesul / Admin
async function bekleyenCard(box) {
  const L = t();
  box.innerHTML = `<div class="card center muted">…</div>`;
  let r; try { r = await api('hatimBekleyen'); } catch (e) { box.innerHTML = ''; return; }
  const draw = r => {
    box.innerHTML = `<details class="card" style="overflow-x:auto" ${r.list.some(x => x.days >= r.waitDays) ? 'open' : ''}><summary class="row" style="cursor:pointer;list-style:none"><h2 style="margin:0;flex:1">📖 ${L.bekleyen}</h2><span class="badge ${r.list.some(x => x.days >= r.waitDays) ? 'rose' : ''}">${r.list.length}</span></summary>
      ${r.list.length ? `<table class="tbl"><tbody>${r.list.map((x, i) => `<tr><td><b>${esc(x.realName)}</b><br><small class="muted">${esc(x.group || '')}</small></td><td style="white-space:nowrap"><small>${esc(L.hatimKinds[x.kind])} (${x.round}.)<br>${esc(x.label)}</small></td><td style="white-space:nowrap">${x.days >= r.waitDays ? '⏳ ' : ''}<small style="${x.days >= r.waitDays ? 'color:var(--rose);font-weight:800' : ''}">${esc(L.waitDays(x.days))}</small></td>
        ${r.canRelease ? `<td><button class="btn sm ghost" data-sb="${i}">${L.serbest}</button></td>` : ''}</tr>`).join('')}</tbody></table>` : `<p class="muted">${L.bekleyenNone}</p>`}</details>`;
    qsa('[data-sb]', box).forEach(b => b.onclick = async () => {
      const x = r.list[Number(b.dataset.sb)];
      confirmSheet(`${x.realName} · ${L.hatimKinds[x.kind]} · ${x.label}`, L.serbestQ, async () => {
        try { const r2 = await api('hatimSerbest', { kind: x.kind, round: x.round, part: x.part }); toast('✓'); draw(r2); } catch (e) { toast(errText(e.code)); }
      });
    });
  };
  draw(r);
}
function confirmSheet(title, q, yes) {
  const L = t();
  openSheet(box => {
    box.innerHTML = `<h2>${esc(title)}</h2><p>${esc(q)}</p><div class="row" style="gap:8px"><button class="btn ghost" id="cn">${lang === 'tr' ? 'Vazgeç' : 'Abbrechen'}</button><span class="spacer"></span><button class="btn" id="cy">${L.serbest}</button></div>`;
    qs('#cn', box).onclick = closeSheet;
    qs('#cy', box).onclick = () => { closeSheet(); yes(); };
  });
}

// ---------- Garten ----------
const STAGES = [0, 2, 5, 9, 14, 20, 28, 38];
const stageOf = g => { let s = 0; STAGES.forEach((x, i) => { if (g >= x) s = i; }); return s; };
const FL = {
  gul: { petal: '#D9576B', petal2: '#B83E53', center: '#8E2C3E', n: 8, shape: 'round' },
  lale: { petal: '#F08A4B', petal2: '#D9683A', center: '#F08A4B', n: 3, shape: 'tulip' },
  papatya: { petal: '#FFFFFF', petal2: '#F1ECE6', center: '#F2C230', n: 12, shape: 'long' },
  aycicegi: { petal: '#F7C531', petal2: '#E9A91B', center: '#6B4423', n: 14, shape: 'long' },
  menekse: { petal: '#8C6BC6', petal2: '#6E4FAA', center: '#F2D15C', n: 5, shape: 'round' },
};
function flowerSvg(type, stage, small) {
  const f = FL[type] || FL.gul; const s = small ? 7 : stage;
  const h = [0, 18, 40, 70, 100, 110, 118, 124][s];           // Stängelhöhe
  const baseY = 210, topY = baseY - h;
  let g = `<ellipse cx="120" cy="232" rx="70" ry="10" fill="#000" opacity=".06"/>
    <path d="M72 205 h96 l-10 40 h-76z" fill="#C98763"/><rect x="66" y="196" width="108" height="16" rx="6" fill="#B8714F"/>
    <ellipse cx="120" cy="200" rx="48" ry="6" fill="#6B4A36"/>`;
  if (s === 0) return svgWrap(g + `<ellipse cx="120" cy="196" rx="7" ry="5" fill="#8B6A4E"/><text x="120" y="160" font-size="22" text-anchor="middle">✨</text>`);
  g += `<path d="M120 ${baseY} C ${s > 2 ? 114 : 120} ${baseY - h / 2}, ${s > 2 ? 126 : 120} ${baseY - h / 1.5}, 120 ${topY}" stroke="#5E9A5A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const leaf = (y, dir, sz) => `<path d="M120 ${y} q ${dir * sz} ${-sz * .6} ${dir * sz * 1.4} ${-sz * .1} q ${-dir * sz * .7} ${sz * .5} ${-dir * sz * 1.4} ${sz * .1}z" fill="#79B36F"/>`;
  if (s >= 1) g += leaf(baseY - Math.min(14, h - 2), -1, s === 1 ? 9 : 16);
  if (s >= 2) g += leaf(baseY - h * 0.45, 1, 18);
  if (s >= 3) g += leaf(baseY - h * 0.7, -1, 15);
  if (s === 4) g += `<ellipse cx="120" cy="${topY - 8}" rx="9" ry="14" fill="${f.petal2}"/><path d="M111 ${topY} q9 -6 18 0" fill="#79B36F"/>`;
  if (s >= 5) {
    const R = s === 5 ? 14 : s === 6 ? 24 : 30; const cy = topY - R * 0.4;
    if (f.shape === 'tulip') {
      g += `<path d="M${120 - R} ${cy - R * .2} q ${R * .2} ${R * 1.5} ${R} ${R * 1.2} q ${R * .8} ${R * .3} ${R} ${-R * 1.2} q ${-R * .4} ${R * .3} ${-R * .5} ${-R * .9} q ${-R * .2} ${R * .5} ${-R * .5} ${R * .6} q ${-R * .3} ${-R * .2} ${-R * .5} ${-R * .6} q ${-R * .1} ${R * .7} ${-R * .5} ${R * .9}z" fill="${f.petal}"/>`;
    } else {
      for (let i = 0; i < f.n; i++) {
        const a = (360 / f.n) * i; const ry = f.shape === 'long' ? R * .55 : R * .5; const rx = f.shape === 'long' ? R * .2 : R * .38;
        g += `<ellipse cx="120" cy="${cy - ry}" rx="${rx}" ry="${ry}" fill="${i % 2 ? f.petal2 : f.petal}" stroke="${f.shape === 'long' && f.petal === '#FFFFFF' ? '#E6DED5' : 'none'}" transform="rotate(${a} 120 ${cy})"/>`;
      }
      if (type === 'gul') for (let i = 0; i < 5; i++) g += `<ellipse cx="120" cy="${cy - R * .25}" rx="${R * .28}" ry="${R * .3}" fill="${i % 2 ? f.petal : f.petal2}" transform="rotate(${i * 72} 120 ${cy})"/>`;
      g += `<circle cx="120" cy="${cy}" r="${f.shape === 'long' ? R * .32 : R * .2}" fill="${f.center}"/>`;
    }
    if (s === 7) g += `<text x="64" y="70" font-size="18">✨</text><text x="170" y="96" font-size="14">✨</text><text x="160" y="40" font-size="12">✦</text>`;
  }
  return svgWrap(g);
  function svgWrap(inner) { return `<svg viewBox="0 0 240 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(t().flowers[type] || '')}">${inner}</svg>`; }
}
function viewGarden(v) {
  const L = t();
  if (!S.user.flower) {
    v.innerHTML = `<div class="card"><h2>${L.chooseFlower}</h2><div class="flowers">${S.flowers.map(f => `<button data-fl="${f}">${flowerSvg(f, 7, true)}<div>${esc(L.flowers[f])}</div></button>`).join('')}</div></div>`;
    qsa('[data-fl]', v).forEach(b => b.onclick = async () => { try { const r = await api('profile', { flower: b.dataset.fl }); S.user = r.user; render(); } catch (e) { toast(errText(e.code)); } });
    return;
  }
  const FULL = S.flowerFull || 38; const done = S.user.bahce || [];
  const curGrow = () => Math.max(0, S.points.grow - FULL * done.length);
  const g = curGrow(); const s = stageOf(g); const next = STAGES[s + 1]; const full = g >= FULL;
  v.innerHTML = `<div class="garden">${flowerSvg(S.user.flower, s)}</div>
    <div class="row" style="margin:12px 2px"><span class="badge sage">${esc(L.flowers[S.user.flower])} · ${esc(L.stage[s])}</span><span class="spacer"></span><span class="pill">💧 ${S.points.credit} ${esc(L.credit)}</span></div>
    ${next !== undefined ? `<div class="small muted" style="margin:0 2px 6px">${L.nextStage(next - g)}</div><div class="prog"><div style="width:${Math.round(100 * (g - STAGES[s]) / (next - STAGES[s]))}%"></div></div>` : ''}
    ${full ? `<div class="card center" style="background:var(--sage-soft);box-shadow:none;margin-top:12px"><p style="margin:0 0 10px;line-height:1.5">${L.fullBloom}</p><button class="btn" id="plant">${L.plantNew}</button></div>`
      : `<div class="shop" style="margin-top:12px">${Object.keys(S.garden).map(k => `<button data-buy="${k}" ${S.points.credit < S.garden[k].cost ? 'disabled style="opacity:.5"' : ''}><span class="e">${{ su: '💧', gunes: '☀️', gubre: '🌱' }[k]}</span><b>${esc(L.shop[k])}</b><small>${S.garden[k].cost} ✦ · +${S.garden[k].grow}</small></button>`).join('')}</div>`}
    <div class="card" style="margin-top:12px"><h2>🌷 ${L.myGarden(done.length)}</h2>${done.length ? `<div class="bed">${done.map(f => `<div title="${esc(L.flowers[f] || '')}">${flowerSvg(f, 7, true)}</div>`).join('')}</div>` : `<p class="small muted" style="margin:0">${L.gardenEmpty}</p>`}</div>
    <p class="small muted center" style="margin-top:14px">${L.gardenHint}</p>`;
  if (qs('#plant', v)) qs('#plant', v).onclick = () => openSheet(box => {
    box.innerHTML = `<h2>${L.chooseNext}</h2><div class="flowers">${S.flowers.map(f => `<button data-nf="${f}">${flowerSvg(f, 7, true)}<div>${esc(L.flowers[f])}</div></button>`).join('')}</div>`;
    qsa('[data-nf]', box).forEach(b => b.onclick = async () => {
      try { const r = await api('gardenPlant', { flower: b.dataset.nf }); S.user = r.user; S.points = r.points; closeSheet(); confetti(); render(); } catch (e) { toast(errText(e.code)); }
    });
  });
  qsa('[data-buy]', v).forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { const before = stageOf(curGrow()); const r = await api('gardenBuy', { item: b.dataset.buy }); S.points = r.points; if (stageOf(curGrow()) > before) confetti(); render(); }
    catch (e) { toast(e.code === 'credit' ? L.noCredit : errText(e.code)); b.disabled = false; }
  });
}

// ---------- Rangliste ----------
async function viewRanking(v) {
  const L = t();
  v.innerHTML = `<div class="card"><div class="row"><b style="flex:1">${L.rankShow}</b><button class="switch ${S.user.showRank ? 'on' : ''}" id="rk"></button></div><p class="small muted" style="margin:8px 0 0">${L.rankHint}</p></div><div id="rbox"><div class="card center muted">…</div></div>`;
  qs('#rk', v).onclick = async () => { try { const r = await api('profile', { showRank: !S.user.showRank }); S.user = r.user; render(); } catch (e) { toast(errText(e.code)); } };
  let r; try { r = await api('ranking'); } catch (e) { qs('#rbox', v).innerHTML = `<div class="card">${esc(errText(e.code))}</div>`; return; }
  qs('#rbox', v).innerHTML = `
    ${r.myRank ? `<div class="card center"><div style="font-size:30px">⭐</div><b>${esc(L.myRank(r.myRank, r.count))}</b></div>` : ''}
    <div class="card"><h2>${S.user.role === 'mentor' ? L.mentorRank : L.top}</h2>${r.list.length ? `<table class="tbl"><tbody>${r.list.map((x, i) => `<tr class="${x.me ? 'me' : ''}"><td style="width:34px"><b>${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</b></td><td>${esc(x.nickname)}</td><td style="text-align:right"><b>${x.total}</b></td></tr>`).join('')}</tbody></table>` : `<p class="muted">${L.empty}</p>`}</div>
    <div class="card"><h2>${L.groupRank}</h2><table class="tbl"><tbody>${r.groups.map((g, i) => `<tr class="${g.mine ? 'me' : ''}"><td style="width:34px">${i + 1}</td><td>${esc(g.ad)}</td><td style="text-align:right"><b>${g.avg}</b></td></tr>`).join('')}</tbody></table></div>`;
}

// ---------- Mentorin / Mesul / Admin ----------
async function viewGroup(v, code) {
  const L = t();
  v.innerHTML = `<div class="card center muted">…</div>`;
  let r; try { r = await api('group', code ? { groupCode: code } : {}); } catch (e) { v.innerHTML = `<div class="card">${esc(errText(e.code))}</div>`; return; }
  const doorsAvail = S.calendar.filter(c => c.open).length;
  v.innerHTML = `${code ? `<button class="btn sm ghost" id="back" style="margin-top:6px">${L.back}</button>` : ''}
    <div class="card"><div class="row"><h2 style="margin:0">${esc(r.group.ad)}</h2><span class="spacer"></span><span class="badge">${esc(r.group.sinif)}.</span></div>
    <p class="small" style="margin:10px 0 0">${L.joinShare}: <span class="code">${esc(r.group.joinCode)}</span></p></div>
    <div class="card" style="overflow-x:auto"><h2>${L.members} (${r.members.length})</h2>
    ${r.members.length ? `<table class="tbl"><thead><tr><th></th><th>${L.today}</th><th>${L.doors}</th><th>${L.streakS}</th><th>${L.pts}</th><th>📖</th><th></th></tr></thead><tbody>
    ${r.members.map(m => `<tr><td><b>${esc(m.realName)}</b><br><small class="muted">${esc(m.nickname)} · ${esc(L.levels[m.level] ? L.levels[m.level][0] : '')}</small></td><td>${m.todayDone ? '🌸' : '–'}</td><td>${m.doorsDone}/${doorsAvail}</td><td>${m.streak ? '🔥' + m.streak : '–'}</td><td><b>${m.points}</b></td><td><small>${m.hatimDone}${m.hatimOpen ? ' (+' + m.hatimOpen + ')' : ''}</small></td>
      <td><button class="btn sm ghost" data-reset="${esc(m.username)}" data-name="${esc(m.realName)}">PIN</button></td></tr>`).join('')}</tbody></table>` : `<p class="muted">${L.empty}</p>`}</div>${code ? '' : '<div id="bkl"></div>'}`;
  if (!code) bekleyenCard(qs('#bkl', v));
  if (code) qs('#back', v).onclick = () => { staffView = null; render(); };
  qsa('[data-reset]', v).forEach(b => b.onclick = () => resetPinDialog(b.dataset.reset, b.dataset.name));
}
function resetPinDialog(username, name) {
  const L = t();
  openSheet(box => {
    box.innerHTML = `<h2>${esc(L.newPinFor(name))}</h2><p class="small muted">${esc(L.username)}: <span class="code">${esc(username)}</span></p>
      <label class="f"><span>${L.newPin}</span><input id="np" inputmode="numeric" pattern="[0-9]*"></label><div class="err" id="ne"></div>
      <button class="btn block" id="ns">${L.save}</button>`;
    qs('#ns', box).onclick = async () => { try { await api('resetPin', { username: username, pin: qs('#np', box).value }); closeSheet(); toast(L.saved); } catch (e) { qs('#ne', box).textContent = errText(e.code); } };
  });
}
async function viewOverview(v) {
  if (staffView) return viewGroup(v, staffView);
  const L = t();
  v.innerHTML = `<div class="card center muted">…</div>`;
  let r; try { r = await api('overview'); } catch (e) { v.innerHTML = `<div class="card">${esc(errText(e.code))}</div>`; return; }
  const mem = r.groups.reduce((s, g) => s + g.members, 0), act = r.groups.reduce((s, g) => s + g.todayActive, 0);
  v.innerHTML = `<div class="tiles" style="margin-top:6px">
      <div class="tile"><b>${mem}</b><span>${L.members}</span></div><div class="tile"><b>${act}</b><span>${L.activeToday}</span></div>
      <div class="tile"><b>${r.groups.length}</b><span>${L.groups}</span></div><div class="tile"><b>${r.hatim.kuran.completed}</b><span>${L.hatimDone} (${L.hatimKinds.kuran})</span></div></div>
    <div class="card" style="overflow-x:auto"><h2>${L.groups}</h2><table class="tbl"><thead><tr><th>${L.group}</th><th>${L.members}</th><th>${L.today}</th><th>${L.doorRate}</th><th>Ø ${L.pts}</th></tr></thead><tbody>
    ${r.groups.map(g => `<tr class="click" data-g="${esc(g.groupCode)}"><td><b>${esc(g.ad)}</b><br><small class="muted">${esc(g.sinif)}. · ${esc(g.mentor || '–')}</small></td><td>${g.members}</td><td>${g.todayActive}</td><td>${g.doorRate}%</td><td>${g.avgPoints}</td></tr>`).join('')}
    </tbody></table></div>
    <div class="card" style="overflow-x:auto" id="srank"><div class="row"><h2 style="margin:0;flex:1">⭐ ${L.studentRank}</h2><button class="btn sm soft" id="srbtn">${L.showRank}</button></div></div>
    ${(r.mentors || []).length ? `<div class="card" style="overflow-x:auto"><h2>👩‍🏫 ${L.mentors}</h2><table class="tbl"><thead><tr><th></th><th>${L.today}</th><th>${L.doors}</th><th>${L.streakS}</th><th>${L.pts}</th></tr></thead><tbody>${r.mentors.map(m => `<tr><td><b>${esc(m.realName)}</b><br><small class="muted">${esc(m.group)}</small></td><td>${m.todayDone ? '🌸' : '–'}</td><td>${m.doorsDone}/${r.doorsAvail}</td><td>${m.streak ? '🔥' + m.streak : '–'}</td><td><b>${m.points}</b></td></tr>`).join('')}</tbody></table></div>` : ''}
    ${S.user.role === 'mesul' ? duyuruForm() : ''}
    <div class="card"><h2>📖 Hatim</h2>${['kuran', 'cevsen', 'tevhidname'].map(k => `<div class="row small" style="margin:6px 0"><b style="width:100px">${L.hatimKinds[k]}</b><span class="spacer">${(r.hatim[k].rounds || [r.hatim[k]]).map(x => `${L.round(x.round)}: ${x.progress.done}/${x.progress.total}`).join('<br>')}</span><span class="badge sage">✓ ${r.hatim[k].completed}</span></div>`).join('')}</div>
    <div id="bkl"></div>`;
  bekleyenCard(qs('#bkl', v));
  qsa('[data-g]', v).forEach(tr => tr.onclick = () => { staffView = tr.dataset.g; render(); });
  bindDuyuru(v);
  const sb = qs('#srbtn', v);
  const box = qs('#srank', v);
  const drawRank = async (mode) => {
    box.innerHTML = `<div class="row"><h2 style="margin:0;flex:1">⭐ ${L.studentRank}</h2></div>
      <div class="seg" style="margin:10px 0"><button data-rk="nick" class="${mode === 'nick' ? 'on' : ''}">${L.rkNick}</button><button data-rk="real" class="${mode === 'real' ? 'on' : ''}">${L.rkReal}</button></div>
      <p class="small muted" style="margin:0 0 8px">${mode === 'nick' ? L.rkNickHint : '🔒 ' + L.rkRealHint}</p><div id="rkbody" class="muted small">${L.loading}</div>`;
    qsa('[data-rk]', box).forEach(b => b.onclick = () => drawRank(b.dataset.rk));
    const body = qs('#rkbody', box);
    try {
      if (mode === 'nick') {
        const x = await api('ranking');
        body.className = '';
        body.innerHTML = (x.list.length ? `<table class="tbl"><tbody>${x.list.map((m, i) => `<tr><td style="width:34px"><b>${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</b></td><td>${esc(m.nickname)}</td><td style="text-align:right"><b>${m.total}</b></td></tr>`).join('')}</tbody></table>` : `<p class="muted">${L.empty}</p>`) +
          `<h2 style="margin-top:16px">${L.groupRank}</h2><table class="tbl"><tbody>${x.groups.map((g, i) => `<tr><td style="width:34px">${i + 1}</td><td>${esc(g.ad)}</td><td style="text-align:right"><b>${g.avg}</b></td></tr>`).join('')}</tbody></table>`;
      } else {
        // nacheinander (je 2 gleichzeitig), sonst lehnt Google zu viele parallele Anfragen ab
        const res = []; let failed = 0;
        for (let i = 0; i < r.groups.length; i += 2) {
          const part = await Promise.all(r.groups.slice(i, i + 2).map(g => api('group', { groupCode: g.groupCode }).catch(() => api('group', { groupCode: g.groupCode }).catch(() => { failed++; return null; }))));
          res.push(...part);
          body.textContent = `${L.loading} ${Math.min(i + 2, r.groups.length)}/${r.groups.length}`;
        }
        const all = [];
        res.forEach(x => { if (x) x.members.forEach(m => all.push(Object.assign({ gad: x.group.ad }, m))); });
        all.sort((a, b) => b.points - a.points);
        const known = all.some(m => m.showRank !== undefined);
        const draw = () => {
          const showHidden = drawRank.hidden !== false;
          const list = showHidden ? all : all.filter(m => m.showRank !== false);
          body.className = '';
          body.innerHTML = (failed ? `<p class="small" style="color:#B23B2E;font-weight:700;margin:0 0 8px">⚠ ${failed} ${L.groups.toLowerCase()}: ${L.errors.net}</p>` : '') + (known ? `<div class="ozel" style="margin:0 0 10px"><button class="switch ${showHidden ? 'on' : ''}" id="rkh" aria-label="${L.rkShowHidden}"></button><span>${L.rkShowHidden}</span></div>` : `<p class="small muted" style="margin:0 0 8px">${L.rkNeedUpdate}</p>`) +
            (list.length ? `<table class="tbl"><thead><tr><th></th><th></th><th>${L.group2}</th><th>${L.doors}</th><th>${L.pts}</th></tr></thead><tbody>${list.map((m, i) => `<tr><td style="width:30px"><b>${i + 1}</b></td><td><b>${esc(m.realName)}</b>${m.showRank === false ? ` <span class="tag">🙈 ${L.rkHidden}</span>` : ''}<br><small class="muted">${esc(m.nickname)}</small></td><td><small>${esc(m.gad)}</small></td><td>${m.doorsDone}</td><td><b>${m.points}</b></td></tr>`).join('')}</tbody></table>` : `<p class="muted">${L.empty}</p>`);
          const t = qs('#rkh', body); if (t) t.onclick = () => { drawRank.hidden = !showHidden; draw(); };
        };
        draw();
      }
    } catch (e) { body.textContent = errText(e.code); }
  };
  if (sb) sb.onclick = () => drawRank('nick');
}
function duyuruForm() {
  const L = t(); const admin = S.user.role === 'admin';
  const d7 = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  return `<form class="card" id="fdz"><h2>📣 ${L.duyuruNew}</h2>
    <label class="f"><span>${L.duyuruText}</span><textarea name="metin" rows="3" maxlength="500" required style="width:100%;padding:12px 14px;border:1.5px solid var(--line);border-radius:12px;font:inherit"></textarea></label>
    ${admin ? `<label class="f"><span>${L.duyuruTarget}</span><select name="hedef"><option value="hepsi">${L.duyuruAll}</option><option value="10">10</option><option value="12">11/12</option><option value="13">13</option></select></label>` : ''}
    <label class="f"><span>${L.duyuruUntil}</span><input type="date" name="bitis" value="${d7}" required></label>
    <div class="err" id="dze"></div><button class="btn block">${L.send}</button>
    ${(S.duyurular || []).length ? `<div style="margin-top:12px">${S.duyurular.map(d => `<div class="hrow"><div class="lft"><span class="st">${esc(d.hedef === 'hepsi' ? L.duyuruAll : d.hedef)} · ${esc(d.bitis)}</span><span>${esc(d.metin)}</span></div><span class="acts"><button type="button" class="btn sm ghost" data-dzdel="${esc(d.id)}">${L.del}</button></span></div>`).join('')}</div>` : ''}
  </form>`;
}
function bindDuyuru(v) {
  const f = qs('#fdz', v); if (!f) return;
  f.onsubmit = async e => { e.preventDefault(); const x = Object.fromEntries(new FormData(f)); try { await api('duyuruEkle', x); toast(t().saved); boot(); } catch (er) { qs('#dze', v).textContent = errText(er.code); } };
  qsa('[data-dzdel]', v).forEach(b => b.onclick = async () => { try { await api('duyuruSil', { id: b.dataset.dzdel }); boot(); } catch (er) { toast(errText(er.code)); } });
}
async function viewAdmin(v) {
  const L = t();
  v.innerHTML = `<div class="card center muted">…</div>`;
  let r; try { r = await api('overview'); } catch (e) { v.innerHTML = `<div class="card">${esc(errText(e.code))}</div>`; return; }
  v.innerHTML = `${duyuruForm()}
    <form class="card" id="fg"><h2>${L.newGroup}</h2>
      <label class="f"><span>${L.groupName}</span><input name="ad" required></label>
      <label class="f"><span>${L.sinif}</span><select name="sinif"><option value="10">10</option><option value="12">11/12</option><option value="13">13</option></select></label>
      <div class="err" id="ge"></div><button class="btn block">${L.create}</button></form>
    <form class="card" id="fs"><h2>${L.newStaff}</h2>
      <label class="f"><span>${L.role}</span><select name="role"><option value="mentor">${L.roles.mentor}</option><option value="mesul">${L.roles.mesul}</option><option value="admin">${L.roles.admin}</option></select></label>
      <label class="f"><span>${L.realName}</span><input name="realName" required></label>
      <label class="f"><span>${L.username}</span><input name="username" required autocapitalize="none"></label>
      <label class="f"><span>${L.pin}</span><input name="pin" required inputmode="numeric"></label>
      <label class="f" id="fgrp"><span>${L.group}</span><select name="groupCode">${r.groups.map(g => `<option value="${esc(g.groupCode)}">${esc(g.ad)} (${esc(g.sinif)}.)</option>`).join('')}</select></label>
      <label class="f hidden" id="fsin"><span>${L.sinif}</span><select name="sinif"><option value="10">10</option><option value="12">11/12</option><option value="13">13</option></select></label>
      <div class="err" id="se"></div><button class="btn block">${L.create}</button></form>
    <div class="card" style="overflow-x:auto"><h2>${L.groups}</h2><table class="tbl"><tbody>${r.groups.map(g => `<tr><td><b>${esc(g.ad)}</b><br><small class="muted">${esc(g.sinif)}. · ${esc(g.mentor || '–')}</small></td><td><small class="muted">${lang === 'tr' ? 'Öğrenci' : 'Schülerinnen'}</small><br><span class="code">${esc(g.joinCode)}</span></td><td><small class="muted">Mentor</small><br><span class="code">${esc(g.mentorCode || '–')}</span></td></tr>`).join('')}</tbody></table></div>
    <div class="card" style="overflow-x:auto"><h2>${L.staff}</h2><table class="tbl"><tbody>${r.staff.map(s => `<tr><td><b>${esc(s.realName)}</b><br><small class="muted">${esc(s.username)}</small></td><td>${esc(L.roles[s.role])}</td><td><small>${esc(s.sinif || '')}</small></td><td>${s.role !== 'admin' ? `<button class="btn sm ghost" data-reset="${esc(s.username)}" data-name="${esc(s.realName)}">PIN</button>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
  const fs = qs('#fs', v);
  qs('[name=role]', fs).onchange = e => { qs('#fgrp', fs).classList.toggle('hidden', e.target.value !== 'mentor'); qs('#fsin', fs).classList.toggle('hidden', e.target.value !== 'mesul'); };
  qs('#fg', v).onsubmit = async e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); try { const x = await api('adminCreateGroup', f); toast(`${x.joinCode} · Mentor: ${x.mentorCode}`); render(); } catch (er) { qs('#ge', v).textContent = errText(er.code); } };
  fs.onsubmit = async e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); f.username = (f.username || '').trim().toLowerCase(); try { await api('adminCreateStaff', f); toast(L.saved); render(); } catch (er) { qs('#se', v).textContent = errText(er.code); } };
  qsa('[data-reset]', v).forEach(b => b.onclick = () => resetPinDialog(b.dataset.reset, b.dataset.name));
  bindDuyuru(v);
}

// ---------- Profil ----------
function openProfile() {
  const L = t(); const u = S.user;
  openSheet(box => {
    box.innerHTML = `<div class="row"><h2 style="margin:0;flex:1">${L.profile}</h2>${langSwitch()}</div>
      <div class="card"><b>${esc(u.realName)}</b><div class="small muted">@${esc(u.username)} · ${esc(L.roles[u.role])}${S.groupName ? ' · ' + esc(S.groupName) : ''}</div>
      <label class="f"><span>${L.nickname}</span><input id="pn" value="${esc(u.nickname)}" maxlength="20"></label>
      ${!plays() ? '' : `<div class="small muted" style="font-weight:700;margin-top:6px">${L.myLevel}</div>
      <div class="levels">${['damla', 'dere', 'nehir'].map(k => `<button data-plv="${k}" class="${k === u.level ? 'on' : ''}"><b>${L.levels[k][0]}</b><small>${L.levels[k][1]}</small></button>`).join('')}</div>
      <div class="small muted" style="font-weight:700;margin-top:10px">${L.ceteleChoose}</div>
      <div class="chips" style="margin-top:8px">${S.ceteleItems.map(k => `<button class="chip ${u.cetele.includes(k) ? 'on' : ''}" data-pce="${k}">${esc(L.items[k])}</button>`).join('')}</div>`}
      <div class="err" id="pe"></div><button class="btn block" id="psave" style="margin-top:10px">${L.save}</button></div>
      <div class="card"><h2>${L.changePin}</h2><label class="f"><span>${L.oldPin}</span><input id="op" type="password" inputmode="numeric"></label><label class="f"><span>${L.newPin}</span><input id="np2" type="password" inputmode="numeric"></label><div class="err" id="pine"></div><button class="btn soft block" id="pinsave">${L.save}</button></div>
      <button class="btn ghost block" id="lo">${L.logout}</button>`;
    let lv = u.level; let ce = u.cetele.slice();
    qsa('[data-plv]', box).forEach(b => b.onclick = () => { lv = b.dataset.plv; qsa('[data-plv]', box).forEach(x => x.classList.toggle('on', x === b)); });
    qsa('[data-pce]', box).forEach(b => b.onclick = () => { const k = b.dataset.pce; ce = ce.includes(k) ? ce.filter(x => x !== k) : ce.concat(k); b.classList.toggle('on'); });
    bindLang(() => { closeSheet(); render(); openProfile(); });
    qs('#psave', box).onclick = async () => { try { const r = await api('profile', !plays() ? { nickname: qs('#pn', box).value } : { nickname: qs('#pn', box).value, level: lv, cetele: ce }); S.user = r.user; closeSheet(); toast(L.saved); render(); } catch (e) { qs('#pe', box).textContent = errText(e.code); } };
    qs('#pinsave', box).onclick = async () => { try { await api('profile', { oldPin: qs('#op', box).value, newPin: qs('#np2', box).value }); toast(L.saved); qs('#op', box).value = qs('#np2', box).value = ''; } catch (e) { qs('#pine', box).textContent = errText(e.code); } };
    qs('#lo', box).onclick = async () => { try { await api('logout'); } catch (e) {} closeSheet(); logoutLocal(); };
  });
}

// ---------- Modal ----------
function openSheet(fill) {
  $modal.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div><div id="sheetc"></div><button class="btn ghost block" id="sclose" style="margin-top:14px">${t().close}</button></div>`;
  $modal.hidden = false; document.body.style.overflow = 'hidden';
  fill(qs('#sheetc', $modal));
  qs('#sclose', $modal).onclick = closeSheet;
  $modal.onclick = e => { if (e.target === $modal) closeSheet(); };
}
function closeSheet() { $modal.hidden = true; $modal.innerHTML = ''; document.body.style.overflow = ''; }

// ---------- Start ----------
if (!API || API.indexOf('HIER_') === 0) { $app.innerHTML = '<div class="hero"><h1>Üç Aylar</h1><p>config.js: API-URL fehlt.</p></div>'; return; }
if (token) boot(); else renderAuth();
})();
