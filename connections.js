// =========================================================
//  WYSZUKIWARKA POŁĄCZEŃ
//
//  Korzysta z danych `lines` (script.js) i `occasionalLines`
//  (LinieOkazjonalne.js) — po zmianie rozkładu nie trzeba
//  tu nic poprawiać.
//
//  Słupki o tej samej nazwie są traktowane jako jeden
//  przystanek. Przejścia pieszego między przystankami o
//  różnych nazwach wyszukiwarka nie uwzględnia.
// =========================================================

const CONN_MAX_RIDES = 4;   // maks. 3 przesiadki
const CONN_PAGE = 5;        // ile połączeń pokazać na raz

// ---------- KALENDARZ ----------

function _isoDate(d) {
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function _shiftDate(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function _easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) -
             Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}

function _isHoliday(date) {
  const fixed = ["01-01","01-06","05-01","05-03","08-15","11-01","11-11","12-24","12-25","12-26"];
  if (fixed.includes(_isoDate(date).slice(5))) return true;
  const e = _easter(date.getFullYear());
  return [0, 1, 49, 60].some(n => _isoDate(_shiftDate(e, n)) === _isoDate(date));
}

function _dayLabelFor(date) {
  if (_isHoliday(date) || date.getDay() === 0) return "Niedziele i święta";
  if (date.getDay() === 6) return "Soboty";
  return "Dni robocze (pon. – pt.)";
}

// Daty linii okazjonalnych: klucz rozkładu -> kiedy obowiązuje.
// Po dodaniu nowej linii okazjonalnej z nową datą dopisz ją tutaj.
// part: "all" = wszystkie kursy, "evening" = wieczór (godziny po
// północy liczone jako następna doba).
const CONN_OCCASIONAL_DATES = {
  "1 listopada 2026":       { "2026-11-01": "all" },
  "31.12.2026 / 1.01.2027": { "2026-12-31": "evening" },
};

// ---------- BUDOWANIE KURSÓW ----------

function _toMin(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// Zwraca listę kursów z dnia `date`, przesuniętych o `base` minut.
// Wpisy dla etykiety dnia; "Niedziele i święta" pasuje też do klucza "Niedziele".
function _entriesFor(dir, label) {
  if (dir.baseSchedule[label]) return dir.baseSchedule[label];
  if (label.startsWith("Niedziele") && dir.baseSchedule["Niedziele"]) return dir.baseSchedule["Niedziele"];
  return [];
}

function _tripsForDate(date, base) {
  const trips = [];
  const iso = _isoDate(date);

  function addDirection(num, dir, entries, evening) {
    const branches = dir.branches || [];
    entries.forEach(entry => {
      const { time, variant } = parseEntry(entry);
      let start = _toMin(time);
      if (evening && start < 720) start += 1440;

      const branch = branches.find(b => b.variantLetter === variant);
      const route = branch
        ? dir.stops.slice(0, branch.forkAfterStop + 1).concat(branch.stops)
        : dir.stops;

      // filter(Boolean) pomija puste elementy (np. podwójny przecinek)
      const stops = route.filter(Boolean).map(([name, badge, offset]) =>
        ({ name: name.trim(), badge, t: base + start + offset }));

      trips.push({ line: num, dest: stops[stops.length - 1].name, stops });
    });
  }

  function eachDirection(data, fn) {
    if (!data.bwd || !data.bwd.stops) data.bwd = makeReverse(data.fwd, data.bwd);
    [["fwd", data.fwd], ["bwd", data.bwd]].forEach(([key, dir]) => fn(dir, key));
  }

  const label = _dayLabelFor(date);
  Object.entries(lines).forEach(([num, data]) => {
    if (!lineRunsOn(num, label, date)) return;
    eachDirection(data, (dir, key) => {
      const entries = _entriesFor(dir, label)
        .filter(e => courseRunsOn(num, key, label, e, date));
      addDirection(num, dir, entries, false);
    });
  });

  occasionalLines.forEach(line => {
    eachDirection(line, dir => {
      Object.entries(dir.baseSchedule).forEach(([key, entries]) => {
        const part = (CONN_OCCASIONAL_DATES[key] || {})[iso];
        if (part) addDirection(line.num, dir, entries, part === "evening");
      });
    });
  });

  return trips;
}

// ---------- ALGORYTM ----------

// Najwcześniejszy dojazd przy wyjeździe nie wcześniej niż `start`,
// osobno dla 1, 2, ... CONN_MAX_RIDES przejazdów.
function _searchFrom(trips, from, to, start, transfer) {
  const results = [];
  let prev = new Map([[from, { time: start, legs: [] }]]);
  const best = new Map([[from, start]]);

  for (let ride = 1; ride <= CONN_MAX_RIDES; ride++) {
    const next = new Map();

    trips.forEach(trip => {
      let board = null;
      trip.stops.forEach((stop, i) => {
        if (board && stop.name !== from) {
          const known = best.has(stop.name) ? best.get(stop.name) : Infinity;
          if (stop.t < known) {
            best.set(stop.name, stop.t);
            next.set(stop.name, {
              time: stop.t,
              legs: [...board.label.legs, { trip, i: board.i, j: i }],
            });
          }
        }
        const label = prev.get(stop.name);
        const ready = label && label.time + (label.legs.length ? transfer : 0) <= stop.t;
        // z przystanku początkowego wsiadamy jak najpóźniej (trasy z pętlą)
        if (ready && (!board || stop.name === from)) board = { i, label };
      });
    });

    if (next.has(to)) results.push(next.get(to).legs);
    prev = next;
  }
  return results;
}

function _summary(legs) {
  const first = legs[0], last = legs[legs.length - 1];
  return {
    legs,
    dep: first.trip.stops[first.i].t,
    arr: last.trip.stops[last.j].t,
  };
}

// a jest co najmniej tak dobre jak b pod każdym względem
function _dominates(a, b) {
  return a.dep >= b.dep && a.arr <= b.arr && a.legs.length <= b.legs.length;
}

function findConnections(date, minutes, from, to, transfer, limit) {
  const trips = [
    ..._tripsForDate(_shiftDate(date, -1), -1440),
    ..._tripsForDate(date, 0),
    ..._tripsForDate(_shiftDate(date, 1), 1440),
  ];

  const departures = [...new Set(trips.flatMap(trip =>
    trip.stops.slice(0, -1).filter(s => s.name === from).map(s => s.t)
  ))].filter(t => t >= minutes && t < minutes + 1440).sort((a, b) => a - b);

  let found = [];
  for (const start of departures) {
    // połączenia, których późniejszy wyjazd już nie może "przebić"
    if (found.filter(c => c.arr < start).length >= limit) break;

    _searchFrom(trips, from, to, start, transfer).map(_summary).forEach(c => {
      if (found.some(f => _dominates(f, c))) return;
      found = found.filter(f => !_dominates(c, f));
      found.push(c);
    });
  }

  return found.sort((a, b) => a.dep - b.dep || a.arr - b.arr).slice(0, limit);
}

// ---------- WIDOK ----------

let _connLimit = CONN_PAGE;

function _clock(t) {
  const time = addMinutes("00:00", t);
  const day = Math.floor(t / 1440);
  return day > 0 ? `${time}<sup class="conn-nextday">+1</sup>` : time;
}

function _duration(min) {
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`;
}

function _transfersText(n) {
  if (n === 0) return "bezpośrednie";
  return n === 1 ? "1 przesiadka" : `${n} przesiadki`;
}

function _legHtml({ trip, i, j }) {
  const a = trip.stops[i], b = trip.stops[j];
  const via = trip.stops.slice(i + 1, j);
  return `
    <div class="conn-leg">
      <span class="conn-line">${trip.line}</span>
      <div class="conn-leg-body">
        <div class="conn-dir">kierunek: ${trip.dest}</div>
        <div><b>${_clock(a.t)}</b> ${a.name}<span class="stop-badge">${a.badge}</span></div>
        ${via.length ? `<details><summary>przystanki pośrednie (${via.length})</summary>
          ${via.map(s => `<div>${_clock(s.t)} ${s.name}</div>`).join("")}
        </details>` : ""}
        <div><b>${_clock(b.t)}</b> ${b.name}<span class="stop-badge">${b.badge}</span></div>
      </div>
    </div>`;
}

function runConnectionSearch() {
  const out = document.getElementById("conn-results");
  const from = document.getElementById("conn-from").value;
  const to = document.getElementById("conn-to").value;
  const dateStr = document.getElementById("conn-date").value;
  const time = document.getElementById("conn-time").value;
  const transfer = Number(document.getElementById("conn-transfer").value);

  const message = text => { out.innerHTML = `<p class="notices-empty">${text}</p>`; };
  if (!from || !to) return message("Wybierz przystanek początkowy i końcowy.");
  if (from === to) return message("Przystanki początkowy i końcowy są takie same.");
  if (!dateStr || !time) return message("Podaj datę i godzinę.");

  const [y, m, d] = dateStr.split("-").map(Number);
  const list = findConnections(new Date(y, m - 1, d), _toMin(time), from, to, transfer, _connLimit);
  if (!list.length) return message("Nie znaleziono połączenia w ciągu 24 godzin.");

  out.innerHTML = list.map(c => `
    <div class="conn-card">
      <div class="conn-head">
        <span class="conn-times">${_clock(c.dep)} → ${_clock(c.arr)}</span>
        <span>${_duration(c.arr - c.dep)} · ${_transfersText(c.legs.length - 1)}</span>
      </div>
      ${c.legs.map((leg, k) => {
        if (!k) return _legHtml(leg);
        const before = c.legs[k - 1];
        const wait = leg.trip.stops[leg.i].t - before.trip.stops[before.j].t;
        return `<div class="conn-wait">przesiadka · ${_duration(wait)}</div>` + _legHtml(leg);
      }).join("")}
    </div>`).join("") +
    (list.length === _connLimit
      ? `<button type="button" class="dir-btn" id="conn-more">Pokaż więcej</button>` : "");

  const more = document.getElementById("conn-more");
  if (more) more.onclick = () => { _connLimit += CONN_PAGE; runConnectionSearch(); };
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("conn-form");
  if (!form) return;

  const names = new Set();
  [...Object.values(lines), ...occasionalLines].forEach(data => {
    [data.fwd, data.bwd].forEach(dir => {
      ((dir && dir.stops) || []).filter(Boolean).forEach(s => names.add(s[0].trim()));
    });
  });

  const fromEl = document.getElementById("conn-from");
  const toEl = document.getElementById("conn-to");
  [...names].sort((a, b) => a.localeCompare(b, "pl")).forEach(name => {
    fromEl.add(new Option(name, name));
    toEl.add(new Option(name, name));
  });

  const now = new Date();
  document.getElementById("conn-date").value = _isoDate(now);
  document.getElementById("conn-time").value = now.toTimeString().slice(0, 5);

  document.getElementById("conn-swap").onclick = () => {
    [fromEl.value, toEl.value] = [toEl.value, fromEl.value];
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    _connLimit = CONN_PAGE;
    runConnectionSearch();
  });
});
