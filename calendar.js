// =========================================================
//  KALENDARZ KURSOWANIA
//
//  Domyślnie każda linia jedzie według etykiety dnia
//  ("Dni robocze", "Soboty", "Niedziele i święta").
//  Tu można to ograniczyć.
//
//  DATY: "MM-DD" (co roku), "RRRR-MM-DD" (jednorazowo)
//        albo zakres ["od", "do"], np. ["12-24","12-26"].
//
//  OKRESY (PERIODS): nazwane zbiory zakresów, np. rok szkolny.
//  Pierwsza lista = kiedy obowiązuje, `except` = wyjątki (ferie itp.).
//
//  REGUŁY (lineRules), klucz = numer linii:
//    except: [daty]   – w te dni linia nie kursuje wcale
//    only:   "okres"  – linia kursuje tylko w tym okresie
//    days: { "<etykieta dnia>": { only, except } }
//                     – to samo, ale tylko dla jednej etykiety dnia
//  Etykieta musi być taka sama jak w script.js.
//
//  KURSY (część kursów linii) – lista `courses` w regule linii:
//    courses: [ { times, variants, dir, label, only, except }, ... ]
//    times:    godziny odjazdu z PIERWSZEGO przystanku danego kierunku,
//              tak jak w baseSchedule: "06:15" albo zakres ["06:00","08:00"]
//    variants: litery wariantów kursu, np. ["s"] (kursy "06:40s")
//    dir:      "fwd" lub "bwd" (brak = oba kierunki)
//    label:    etykieta dnia (brak = wszystkie dni)
//    only / except: jak wyżej – kiedy TE kursy jadą
//    Kurs pasuje do wpisu, gdy spełnia wszystkie podane warunki
//    (brak `times` i `variants` = wszystkie kursy spełniające dir/label).
//    Kurs jedzie, jeśli każdy pasujący wpis na to pozwala.
// =========================================================

const PERIODS = {
  Linia10Q: {
    ranges: [["05-01", "09-30"]],
  },
  Linia11g: {
    except: [["12-24", "12-24"]],
  },
  Linia11h: {
    ranges: [["12-24", "12-24"]],
  },
  Linia15s: {
    ranges: [["09-01", "06-30"]],
  },
  Linia15q: {
    except: [["12-24", "01-06"], ["05-01", "05-03"]],
  },
  /*
  Linia16y: {
    ranges: [["09-01", "06-30"]],
  },
  Linia16l: {
    ranges: [["05-01", "05-03"], ["07-01", "08-31"], ["12-24", "01-06"]],
  },
  Linia16n: {
    except: [["09-01", "06-30"]],
  },
  */
  Linia18n: {
    ranges: [["07-01", "08-31"]],
  },
};

const lineRules = {
  // tylko poranne kursy w kierunku "fwd" jadą w roku szkolnym:
  // 4: { courses: [ { dir: "fwd", times: [["06:00","08:30"]], only: "szkolny" } ] },
  // kurs 06:40s nie jedzie w Wigilię i Sylwestra:
  // 1: { courses: [ { variants: ["s"], except: ["12-24", "12-31"] } ] },
  // 4: { days: { "Dni robocze (pon. – pt.)": { only: "szkolny" } } },
  // 7: { except: [["12-24", "12-24"]] },          // nie jedzie w Wigilię
  // 10: { only: "wakacje" },

  10: { courses: [ { variants: ["Q"], only: "Linia10Q" } ] },
  11: { courses: [ { variants: ["g"], only: "Linia11g" } ] },
  1101: { courses: [ { variants: ["h"], only: "Linia11h" } ] },
  1102: { courses: [ { variants: ["h"], only: "Linia11h" } ] },
  12: { courses: [ { variants: ["g"], only: "Linia11g" } ] },
  1201: { courses: [ { variants: ["g"], only: "Linia11g" } ] },
  14: { courses: [ { variants: ["g"], only: "Linia11g" } ] },
  15: { courses: [ { variants: ["s"], only: "Linia15s" },
                   { variants: ["q"], only: "Linia15q" } ] },
  16: { flags: {
  //n: { when: [["09-01", "06-30"]] },
  y: { when: [["09-01", "06-30"]] },
  l: { when: [["05-01", "05-03"], ["07-01", "08-31"], ["12-24", "01-06"]] },
  g: { when: ["12-24"], not: true },
} },
  18: { courses: [ { variants: ["n"], only: "Linia18n" } ] },
};

// ---------- LOGIKA ----------

function _dateIn(iso, spec) {
  const [from, to] = Array.isArray(spec) ? spec : [spec, spec];
  const short = from.length === 5;          // "MM-DD" porównujemy bez roku
  const v = short ? iso.slice(5) : iso;
  return from <= to ? v >= from && v <= to : v >= from || v <= to; // zakres przez Nowy Rok
}

function _inList(iso, list) {
  return (list || []).some(s => _dateIn(iso, s));
}

function _inPeriod(iso, name) {
  const p = PERIODS[name];
  if (!p) { console.warn(`Nieznany okres: ${name}`); return true; }
  return (!p.ranges || _inList(iso, p.ranges)) && !_inList(iso, p.except);
}

function _ruleAllows(iso, rule) {
  if (!rule) return true;
  if (rule.only && !_inPeriod(iso, rule.only)) return false;
  return !_inList(iso, rule.except);
}

// Czy linia `num` kursuje w dniu `date` według etykiety `label`?
function lineRunsOn(num, label, date) {
  const rule = lineRules[num];
  if (!rule) return true;
  const iso = _isoDate(date);
  return _ruleAllows(iso, rule) && _ruleAllows(iso, (rule.days || {})[label]);
}

function _timeMatches(time, specs) {
  return specs.some(s => Array.isArray(s) ? time >= s[0] && time <= s[1] : time === s);
}

// Czy kurs (wpis z baseSchedule, np. "06:40s") jedzie w dniu `date`?
function courseRunsOn(num, dirKey, label, entry, date) {
  const rule = lineRules[num];
  if (!rule) return true;
  const iso = _isoDate(date);
  const { time, variant } = parseEntry(entry);

  // flags: litery zwykłe działają jak "lub", litery z `not` wykluczają kurs
  if (rule.flags && variant) {
    const on = d => (!d.when || _inList(iso, d.when)) && !_inList(iso, d.except);
    const defs = variant.split("").map(l => rule.flags[l]).filter(Boolean);
    const plus = defs.filter(d => !d.not), minus = defs.filter(d => d.not);
    if (minus.some(on)) return false;
    if (plus.length && !(rule.match === "all" ? plus.every(on) : plus.some(on))) return false;
  }

  return (rule.courses || []).every(c => {
    const matches =
      (!c.dir || c.dir === dirKey) &&
      (!c.label || c.label === label) &&
      (!c.times || _timeMatches(time, c.times)) &&
      // kurs z kilkoma literami (np. "sq") pasuje, gdy zawiera którąkolwiek z podanych
      (!c.variants || (variant && c.variants.some(l => variant.includes(l))));
    return !matches || _ruleAllows(iso, c);
  });
}
