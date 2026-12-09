// =========================================================
//  LINIE OKAZJONALNE
//
//  Format danych identyczny jak w script.js:
//  fwd/bwd z baseSchedule i stops.
//  Kierunek powrotny generowany automatycznie przez
//  makeReverse() tak samo jak w zwykłych liniach.
//
//  Dodatkowe pola (specyficzne dla linii okazjonalnych):
//  - num:    oznaczenie linii (np. "C1", "N1")
//  - color:  kolor nagłówka (opcjonalny)
//  - name:   pełna nazwa linii
//  - dates:  kiedy kursuje (tekst)
//  - notes:  uwagi (opcjonalne)
// =========================================================

const occasionalLines = [
  {
    id: 1,
    num: "S1",
    color: "#8e44ad",
    name: "Linia cmentarna — Wszystkich Świętych",
    dates: "1 listopada 2026",
    notes: "Przejazdy tą linią są darmowe",
    fwd: {
      baseSchedule: {
        "1 listopada 2026": [
          "08:00","08:30","09:00","09:30","10:00","10:30",
          "11:00","11:30","12:00","12:30","13:00","13:30",
          "14:00","14:30","15:00","15:30","16:00","16:30",
          "17:00","17:30","18:00","18:30","19:00","19:30",
          "20:00","20:30"
        ],
      },
      stops: [
        ["Dworzec","01",0],
        ["Olcza Kościół","01",20],
      ],
    },
    bwd: {
      baseSchedule: {
        "1 listopada 2026": [
          "08:00","08:30","09:00","09:30","10:00","10:30",
          "11:00","11:30","12:00","12:30","13:00","13:30",
          "14:00","14:30","15:00","15:30","16:00","16:30",
          "17:00","17:30","18:00","18:30","19:00","19:30",
          "20:00","20:30"
        ],
      },
    },
  },
  {
    id: 2,
    num: "S2",
    color: "#8e44ad",
    name: "Linia cmentarna — Wszystkich Świętych",
    dates: "1 listopada 2026",
    notes: "Przejazdy tą linią są darmowe",
    fwd: {
      baseSchedule: {
        "1 listopada 2026": [
          "08:00","08:15","08:30","08:45","09:00","09:15","09:30","09:45",
          "10:00","10:15","10:30","10:45","11:00","11:15","11:30","11:45",
          "12:00","12:15","12:30","12:45","13:00","13:15","13:30","13:45",
          "14:00","14:15","14:30","14:45","15:00","15:15","15:30","15:45",
          "16:00","16:15","16:30","16:45","17:00","17:15","17:30","17:45",
          "18:00","18:15","18:30","18:45","19:00","19:15","19:30","19:45",
          "20:00","20:15","20:30","20:45","21:00","21:15","21:30","21:45"
        ],
      },
      stops: [
        ["Olcza Kościół","01",0],
        ["Dworzec","01",20],
      ],
    },
    bwd: {
      baseSchedule: {
        "1 listopada 2026": [
          "08:00","08:15","08:30","08:45","09:00","09:15","09:30","09:45",
          "10:00","10:15","10:30","10:45","11:00","11:15","11:30","11:45",
          "12:00","12:15","12:30","12:45","13:00","13:15","13:30","13:45",
          "14:00","14:15","14:30","14:45","15:00","15:15","15:30","15:45",
          "16:00","16:15","16:30","16:45","17:00","17:15","17:30","17:45",
          "18:00","18:15","18:30","18:45","19:00","19:15","19:30","19:45",
          "20:00","20:15","20:30","20:45","21:00","21:15","21:30","21:45"
        ],
      },
    },
  },


  {
    id: 11,
    num: "N1",
    color: "#2c3e50",
    name: "Linia nocna — Sylwester",
    dates: "31.12.2026 / 1.01.2027",
    notes: "Obowiązują bilety jednorazowe.",
    fwd: {
      baseSchedule: {
        "31.12.2026 / 1.01.2027": [
          "23:00","00:30",
        ],
      },
      stops: [
        ["Dworzec","02",0],
        ["Kuźnice","02",12],
      ],
    },
    bwd: {
      baseSchedule: {
        "31.12.2026 / 1.01.2027": [
          "02:00","03:30",
        ],
      },
    },
  },
];

// =========================================================
//  STAN
// =========================================================

const occasionalDirection = {};

// =========================================================
//  RENDEROWANIE
// =========================================================

function renderOccasionalLines() {
  const container = document.getElementById("occasional-list");
  if (!container) return;

  if (!occasionalLines.length) {
    container.innerHTML = `<p class="notices-empty">Brak aktualnych linii okazjonalnych.</p>`;
    return;
  }

  container.innerHTML = "";

  occasionalLines.forEach(line => {
    // uzupełnij bwd jeśli nie ma stops
    if (!line.bwd.stops) {
      line.bwd = makeReverse(line.fwd, line.bwd);
    }

    const color = line.color || "var(--blue)";
    const dirKey = occasionalDirection[line.id] || "fwd";
    const dir = line[dirKey];
    const destName = dir.stops[dir.stops.length - 1][0];

    const card = document.createElement("div");
    card.className = "tt-card occ-card";
    card.id = `occ-card-${line.id}`;

    // --- nagłówek ---
    card.innerHTML = `
      <div class="tt-header" style="background:${color}">
        <div class="tt-linenum" style="color:${color}">${line.num}</div>
        <div>
          <div class="tt-dest" id="occ-dest-${line.id}">${destName}</div>
          <div class="tt-stop-label">🗓️ ${line.dates}
            &nbsp;·&nbsp; Kliknij przystanek, aby zobaczyć rozkład
          </div>
        </div>
      </div>

      <div class="direction-toggle" id="occ-dirtoggle-${line.id}"
           style="padding:10px 18px 0"></div>

      <div class="tt-route" id="occ-route-${line.id}"
           style="padding:12px 18px 8px"></div>

      ${line.notes
        ? `<div class="occ-notes">${line.notes}</div>`
        : ""}
      <div class="tt-footer" style="border-color:${color}33">
        MPK S.A. · linia okazjonalna
      </div>
    `;

    container.appendChild(card);
    _renderOccLine(line, color);
  });
}

function _renderOccLine(line, color) {
  const dirKey = occasionalDirection[line.id] || "fwd";
  const dir = line[dirKey];
  const destName = dir.stops[dir.stops.length - 1][0];

  // aktualizuj dest w nagłówku
  const destEl = document.getElementById(`occ-dest-${line.id}`);
  if (destEl) destEl.textContent = destName;

  // przyciski kierunku
  const toggle = document.getElementById(`occ-dirtoggle-${line.id}`);
  if (toggle) {
    toggle.innerHTML = "";
    [["fwd", line.fwd], ["bwd", line.bwd]].forEach(([key, d]) => {
      const dest = d.stops[d.stops.length - 1][0];
      const btn = document.createElement("button");
      btn.className = "dir-btn" + (key === dirKey ? " active" : "");
      btn.style.setProperty("--btn-active-bg", color);
      btn.textContent = "→ " + dest;
      btn.onclick = () => {
        occasionalDirection[line.id] = key;
        _renderOccLine(line, color);
      };
      toggle.appendChild(btn);
    });
  }

  // lista przystanków
  const routeEl = document.getElementById(`occ-route-${line.id}`);
  if (!routeEl) return;
  routeEl.innerHTML = "";

  dir.stops.forEach(([name, badge, offset], i) => {
    const isFirst = i === 0;
    const isLast = i === dir.stops.length - 1;

    const wrapper = document.createElement("div");

    const row = document.createElement("div");
    row.className = "stop-row";
    row.innerHTML = `
      <div class="stop-graphic">
        <div class="stop-line-top${isFirst ? " invisible" : ""}"
             style="background:${color}"></div>
        <div class="stop-dot"
             style="background:${color};box-shadow:0 0 0 2px ${color}"></div>
        <div class="stop-line-bot${isLast ? " invisible" : ""}"
             style="background:${color}"></div>
      </div>
      <div class="stop-info">
        <div class="stop-name">${name}<span class="stop-badge">${badge}</span></div>
        <div class="stop-time">${offset} min od początku trasy</div>
      </div>
      <div class="stop-arrow">▶</div>
    `;

    const panel = document.createElement("div");
    panel.className = "stop-timetable";
    panel.innerHTML = renderStopTimetable(
      dir.baseSchedule, offset,
      dir.variants || {}, null, []
    );

    row.addEventListener("click", () => {
      const isOpen = panel.classList.toggle("open");
      row.classList.toggle("open", isOpen);
    });

    wrapper.appendChild(row);
    wrapper.appendChild(panel);
    routeEl.appendChild(wrapper);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderOccasionalLines();
});