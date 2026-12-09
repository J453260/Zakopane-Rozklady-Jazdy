// =========================================================
//  BRYGADY — moduł demonstracyjny
// =========================================================
//
//  Brygada to konkretny pojazd/zespół (kierowca+pojazd) jeżdżący
//  przez cały dzień. Może obsługiwać:
//    a) wyłącznie jedną linię (najczęstszy przypadek),
//    b) wiele linii naprzemiennie w ciągu dnia ("brygada łączona").
//
//  Struktura danych dla każdej linii w `brigadeData`:
//  {
//    name: "Nazwa linii (np. „Linia 1”)",
//    brigades: [
//      {
//        id: "1/01",                 // numer brygady
//        combined: false,            // czy łączona (jeździ też na innej linii)
//        combinedWith: [],           // numery linii dodatkowych (jeśli combined)
//        schedule: {
//          workday: [ {time, line, route, isBreak?}, ... ],
//          saturday: [...],
//          sunday: [...],
//        }
//      },
//      ...
//    ]
//  }
//
//  W realnym wdrożeniu te dane powinny pochodzić z bazy / CSV
//  eksportowanego z systemu dyspozytorskiego MPK — tu są ręcznie
//  wpisanym demo, żeby pokazać jak ma działać UI.
// =========================================================

const brigadeData = {
  10: {
    name: "Linia 10",
    brigades: [
      {
        id: "10/01",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "06:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "07:00", line: 10, route: "Kuźnice → Dworzec" },
            { time: "07:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "07:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "08:20", line: 10, route: "Dworzec → Kuźnice" },
            { time: "08:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "09:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:20", line: 10, route: "Kuźnice → Dworzec" },
            { time: "09:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "10:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "11:05", line: 10, route: "Kuźnice → Dworzec" },
            { time: "11:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:00", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:35", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "13:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "14:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "14:25", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:10", line: 10, route: "Dworzec → Kuźnice" },
            { time: "15:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:55", line: 10, route: "Dworzec → Kuźnice" },
            { time: "16:20", line: 10, route: "Kuźnice → Dworzec" },
            { time: "16:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "17:05", line: 10, route: "Kuźnice → Dworzec" },
            { time: "17:50", line: 10, route: "Dworzec → Kuźnice" },
            { time: "18:15", line: 10, route: "Kuźnice → Dworzec" },
            { time: "18:35", line: 10, route: "Dworzec → Kuźnice" },
            { time: "19:00", line: 10, route: "Kuźnice → Dworzec" },

          ],
          saturday: [
            { time: "06:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "07:00", line: 10, route: "Kuźnice → Dworzec" },
            { time: "07:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "07:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "08:20", line: 10, route: "Dworzec → Kuźnice" },
            { time: "08:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "09:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:20", line: 10, route: "Kuźnice → Dworzec" },
            { time: "09:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "10:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "11:05", line: 10, route: "Kuźnice → Dworzec" },
            { time: "11:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:00", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:35", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "13:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "14:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "14:25", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:10", line: 10, route: "Dworzec → Kuźnice" },
            { time: "15:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:55", line: 10, route: "Dworzec → Kuźnice" },
            { time: "16:20", line: 10, route: "Kuźnice → Dworzec" },
            { time: "16:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "17:05", line: 10, route: "Kuźnice → Dworzec" },
            { time: "17:50", line: 10, route: "Dworzec → Kuźnice" },
            { time: "18:15", line: 10, route: "Kuźnice → Dworzec" },
            { time: "18:35", line: 10, route: "Dworzec → Kuźnice" },
            { time: "19:00", line: 10, route: "Kuźnice → Dworzec" },
          ],
          sunday: [
            { time: "06:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "07:00", line: 10, route: "Kuźnice → Dworzec" },
            { time: "07:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "07:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "08:20", line: 10, route: "Dworzec → Kuźnice" },
            { time: "08:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "09:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:20", line: 10, route: "Kuźnice → Dworzec" },
            { time: "09:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "10:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "11:05", line: 10, route: "Kuźnice → Dworzec" },
            { time: "11:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:00", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:35", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "13:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "14:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "14:25", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:10", line: 10, route: "Dworzec → Kuźnice" },
            { time: "15:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:55", line: 10, route: "Dworzec → Kuźnice" },
            { time: "16:20", line: 10, route: "Kuźnice → Dworzec" },
            { time: "16:40", line: 10, route: "Dworzec → Kuźnice" },
            { time: "17:05", line: 10, route: "Kuźnice → Dworzec" },
            { time: "17:50", line: 10, route: "Dworzec → Kuźnice" },
            { time: "18:15", line: 10, route: "Kuźnice → Dworzec" },
            { time: "18:35", line: 10, route: "Dworzec → Kuźnice" },
            { time: "19:00", line: 10, route: "Kuźnice → Dworzec" },
          ],
        },
      },
      {
        id: "10/02",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "09:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "10:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "10:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "11:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "11:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:25", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:45", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:10", line: 10, route: "Kuźnice → Dworzec" },
            { time: "13:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "14:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "14:45", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "15:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "16:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "16:45", line: 10, route: "Kuźnice → Dworzec" },
            { time: "17:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "17:30", line: 10, route: "Kuźnice → Dworzec" },
            { time: "18:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "18:30", line: 10, route: "Kuźnice → Dworzec" },
          ],
          saturday: [
            { time: "09:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "10:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "10:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "11:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "11:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:25", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:45", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:10", line: 10, route: "Kuźnice → Dworzec" },
            { time: "13:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "14:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "14:45", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "15:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "16:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "16:45", line: 10, route: "Kuźnice → Dworzec" },
            { time: "17:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "17:30", line: 10, route: "Kuźnice → Dworzec" },
            { time: "18:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "18:30", line: 10, route: "Kuźnice → Dworzec" },
          ],
          sunday: [
            { time: "09:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "09:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "10:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "10:40", line: 10, route: "Kuźnice → Dworzec" },
            { time: "11:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "11:35", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "12:25", line: 10, route: "Kuźnice → Dworzec" },
            { time: "12:45", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:10", line: 10, route: "Kuźnice → Dworzec" },
            { time: "13:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "13:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "14:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "14:45", line: 10, route: "Kuźnice → Dworzec" },
            { time: "15:30", line: 10, route: "Dworzec → Kuźnice" },
            { time: "15:55", line: 10, route: "Kuźnice → Dworzec" },
            { time: "16:15", line: 10, route: "Dworzec → Kuźnice" },
            { time: "16:45", line: 10, route: "Kuźnice → Dworzec" },
            { time: "17:05", line: 10, route: "Dworzec → Kuźnice" },
            { time: "17:30", line: 10, route: "Kuźnice → Dworzec" },
            { time: "18:00", line: 10, route: "Dworzec → Kuźnice" },
            { time: "18:30", line: 10, route: "Kuźnice → Dworzec" },
          ],
        },
      },
    ],
  },

  11: {
    name: "Linia 11",
    brigades: [
      {
        id: "11/01",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "05:20", line: 11, route: "Dworzec → J. Krzeptowskiego" },
            { time: "05:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "06:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "07:15", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "08:05", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "08:50", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "09:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "10:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "11:25", line: 11, route: "Cyrhla → Dworzec" },
            { time: "13:10", line: 11, route: "Dworzec → Cyrhla" },
            { time: "13:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "14:30", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "15:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "16:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "17:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "18:05", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "19:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "20:00", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "21:00", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "22:05", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "22:45", line: 11, route: "Cyrhla → Dworzec" },
          ],
          saturday: [
            { time: "05:20", line: 11, route: "Dworzec → J. Krzeptowskiego" },
            { time: "05:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "06:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "07:15", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "08:05", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "08:50", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "09:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "10:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "11:25", line: 11, route: "Cyrhla → Dworzec" },
            { time: "13:10", line: 11, route: "Dworzec → Cyrhla" },
            { time: "13:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "14:30", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "15:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "16:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "17:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "18:05", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "19:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "20:00", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "21:00", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "22:05", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "22:45", line: 11, route: "Cyrhla → Dworzec" },
          ],
          sunday: [
            { time: "05:20", line: 11, route: "Dworzec → J. Krzeptowskiego" },
            { time: "05:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "06:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "07:15", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "08:05", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "08:50", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "09:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "10:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "11:25", line: 11, route: "Cyrhla → Dworzec" },
            { time: "13:10", line: 11, route: "Dworzec → Cyrhla" },
            { time: "13:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "14:30", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "15:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "16:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "17:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "18:05", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "19:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "20:00", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "21:00", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "22:05", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "22:45", line: 11, route: "Cyrhla → Dworzec" },
          ],
        },
      },
      {
        id: "11/02",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "05:20", line: 11, route: "Dworzec → Cyrhla" },
            { time: "05:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "06:25", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "07:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "07:50", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "08:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "09:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "10:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "11:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "12:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "00:00", line: 11, route: "Przejazd techniczny" },
            { time: "14:05", line: 11, route: "Dworzec → Cyrhla" },
            { time: "14:30", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "15:25", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "16:20", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "17:15", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "18:15", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "19:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "20:15", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "21:10", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "22:00", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "22:40", line: 11, route: "J. Krzeptowskiego → Dworzec" },
          ],
          saturday: [
            { time: "05:20", line: 11, route: "Dworzec → Cyrhla" },
            { time: "05:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "06:25", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "07:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "07:50", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "08:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "09:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "10:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "11:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "12:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "00:00", line: 11, route: "Przejazd techniczny" },
            { time: "14:05", line: 11, route: "Dworzec → Cyrhla" },
            { time: "14:30", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "15:25", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "16:20", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "17:15", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "18:15", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "19:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "20:15", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "21:10", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "22:00", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "22:40", line: 11, route: "J. Krzeptowskiego → Dworzec" },
          ],
          sunday: [
            { time: "05:20", line: 11, route: "Dworzec → Cyrhla" },
            { time: "05:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "06:25", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "07:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "07:50", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "08:40", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "09:40", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "10:25", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "11:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "12:10", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "00:00", line: 11, route: "Przejazd techniczny" },
            { time: "14:05", line: 11, route: "Dworzec → Cyrhla" },
            { time: "14:30", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "15:25", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "16:20", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "17:15", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "18:15", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "19:20", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "20:15", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "21:10", line: 11, route: "J. Krzeptowskiego → Cyrhla" },
            { time: "22:00", line: 11, route: "Cyrhla → J. Krzeptowskiego" },
            { time: "22:40", line: 11, route: "J. Krzeptowskiego → Dworzec" },
          ],
        },
      },
    ],
  },

  12: {
    name: "Linia 12",
    brigades: [
      {
        id: "12/01",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "05:30", line: 12, route: "Dworzec → Cyrhla" },
            { time: "06:05", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "07:00", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "09:00", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "10:05", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "11:05", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "12:10", line: 12, route: "Mała Łąka → Dworzec" },
            { time: "13:25", line: 12, route: "Dworzec → Mała Łąka" },
            { time: "13:55", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "14:55", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "16:05", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "17:35", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "18:45", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "19:50", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "20:45", line: 12, route: "Mała Łąka → Dworzec" },

          ],
          saturday: [
            { time: "05:30", line: 12, route: "Dworzec → Cyrhla" },
            { time: "06:05", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "07:00", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "09:00", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "10:05", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "11:05", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "12:10", line: 12, route: "Mała Łąka → Dworzec" },
            { time: "13:25", line: 12, route: "Dworzec → Mała Łąka" },
            { time: "13:55", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "14:55", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "16:05", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "17:35", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "18:45", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "19:50", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "20:45", line: 12, route: "Mała Łąka → Dworzec" },
          ],
          sunday: [
            { time: "05:30", line: 12, route: "Dworzec → Cyrhla" },
            { time: "06:05", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "07:00", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "09:00", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "10:05", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "11:05", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "12:10", line: 12, route: "Mała Łąka → Dworzec" },
            { time: "13:25", line: 12, route: "Dworzec → Mała Łąka" },
            { time: "13:55", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "14:55", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "16:05", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "17:35", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "18:45", line: 12, route: "Mała Łąka → Cyrhla" },
            { time: "19:50", line: 12, route: "Cyrhla → Mała Łąka" },
            { time: "20:45", line: 12, route: "Mała Łąka → Dworzec" },
          ],
        },
      },
    ],
  },

  13: {
    name: "Linia 13",
    brigades: [
      {
        id: "18/01",
        combined: true,
        combinedWith: [18],
        schedule: {
          workday: [
            { time: "06:00", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "06:20", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "07:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "08:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "08:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "09:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "10:40", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "11:00", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "11:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "14:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "15:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "15:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "16:20", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "17:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "17:50", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "18:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "19:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "19:50", line: 18, route: "Dolina Strążyska → Dworzec" },

          ],
          saturday: [
            { time: "06:00", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "06:20", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "07:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "08:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "08:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "09:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "10:40", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "11:00", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "11:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "14:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "15:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "15:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "16:20", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "17:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "17:50", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "18:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "19:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "19:50", line: 18, route: "Dolina Strążyska → Dworzec" },
          ],
          sunday: [
            { time: "06:00", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "06:20", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "07:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "08:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "08:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "09:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "10:40", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "11:00", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "11:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "14:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "15:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "15:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "16:20", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "17:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "17:50", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "18:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "19:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "19:50", line: 18, route: "Dolina Strążyska → Dworzec" },
          ],
        },
      },
    ],
  },

   14: {
    name: "Linia 14",
    brigades: [
      {
        id: "14/01",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "06:15", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "07:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "07:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "08:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "09:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "10:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "11:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "14:20", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "15:25", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "16:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "17:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "18:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "20:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "20:40", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "21:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "22:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
          ],
          saturday: [
            { time: "06:15", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "07:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "07:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "08:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "09:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "10:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "11:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "14:20", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "15:25", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "16:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "17:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "18:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "20:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "20:40", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "21:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "22:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
          ],
          sunday: [
            { time: "06:15", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "07:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "07:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "08:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "09:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "10:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "11:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "14:20", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "15:25", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "16:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "17:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "18:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "20:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "20:40", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "21:45", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "22:35", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
          ],
        },
      },
      {
        id: "14/02",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "05:40", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "06:25", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "07:35", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "08:50", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "10:05", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "12:00", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "13:35", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "14:45", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "15:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "17:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "18:10", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "19:30", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "21:15", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "22:00", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },

          ],
          saturday: [
            { time: "05:40", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "06:25", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "07:35", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "08:50", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "10:05", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "12:00", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "13:35", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "14:45", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "15:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "17:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "18:10", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "19:30", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "21:15", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "22:00", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
          ],
          sunday: [
            { time: "05:40", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "06:25", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "07:35", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "08:50", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "10:05", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "12:00", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "13:35", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "14:45", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "15:50", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "17:00", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "18:10", line: 14, route: "Dworzec → Olcza → Harenda → Dworzec" },
            { time: "19:30", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "21:15", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
            { time: "22:00", line: 14, route: "Dworzec → Harenda → Olcza → Dworzec" },
          ],
        },
      },
    ],
  },

  15: {
    name: "Linia 15",
    brigades: [
      {
        id: "15/01",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "06:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "07:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "07:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "08:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "09:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "11:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "14:15", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "15:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "17:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "18:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "19:25", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "20:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
          ],
          saturday: [
            { time: "06:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "07:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "07:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "08:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "09:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "11:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "14:15", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "15:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "17:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "18:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "19:25", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "20:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
          ],
          sunday: [
            { time: "06:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "07:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "07:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "08:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "09:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "11:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "14:15", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "15:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "17:00", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "18:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "19:25", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "20:35", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
          ],
        },
      },
      {
        id: "15/02",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "05:55", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "09:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "10:25", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "12:20", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "13:35", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "14:45", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "16:05", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "17:20", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "16:05", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "18:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "21:10", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },

          ],
          saturday: [
            { time: "05:55", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "09:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "10:25", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "12:20", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "13:35", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "14:45", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "16:05", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "17:20", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "16:05", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "18:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "21:10", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
          ],
          sunday: [
            { time: "05:55", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "09:10", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "10:25", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "12:20", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "13:35", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "14:45", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "16:05", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "17:20", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "16:05", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
            { time: "18:50", line: 15, route: "Dworzec → Bachledy → Olcza → Dworzec" },
            { time: "21:10", line: 15, route: "Dworzec → Olcza → Bachledy → Dworzec" },
          ],
        },
      },
    ],
  },

  16: {
    name: "Linia 16",
    brigades: [
      {
        id: "16/01",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "06:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "07:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "08:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "11:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "12:20", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "14:15", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "15:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "17:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "18:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "19:25", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "20:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
          ],
          saturday: [
            { time: "06:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "07:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "08:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "11:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "12:20", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "14:15", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "15:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "17:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "18:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "19:25", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "20:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
          ],
          sunday: [
            { time: "06:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "07:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "08:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "11:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "12:20", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "14:15", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "15:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "17:00", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "18:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "19:25", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "20:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
          ],
        },
      },
      {
        id: "16/02",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "05:55", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "07:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "10:25", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "11:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "13:35", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "14:45", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "16:05", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "17:20", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "18:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "21:10", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },

          ],
          saturday: [
            { time: "05:55", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "07:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "10:25", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "11:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "13:35", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "14:45", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "16:05", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "17:20", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "18:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "21:10", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
          ],
          sunday: [
            { time: "05:55", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "07:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:10", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "09:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "10:25", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "11:35", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "13:35", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "14:45", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "16:05", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "17:20", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
            { time: "18:50", line: 16, route: "Dworzec → Olcza → Kuźnice → Dworzec" },
            { time: "21:10", line: 16, route: "Dworzec → Kuźnice → Olcza → Dworzec" },
          ],
        },
      },
    ],
  },

  17: {
    name: "Linia 17",
    brigades: [
      {
        id: "17/01",
        combined: false,
        combinedWith: [],
        schedule: {
          workday: [
            { time: "06:45", line: 17, route: "Dworzec → Kuźnice" },
            { time: "07:15", line: 17, route: "Kuźnice → Dworzec" },
            { time: "08:15", line: 17, route: "Dworzec → Kuźnice" },
            { time: "08:50", line: 17, route: "Kuźnice → Dworzec" },
            { time: "09:30", line: 17, route: "Dworzec → Kuźnice" },
            { time: "10:10", line: 17, route: "Kuźnice → Dworzec" },
            { time: "10:50", line: 17, route: "Dworzec → Kuźnice" },
            { time: "11:20", line: 17, route: "Kuźnice → Dworzec" },
            { time: "12:45", line: 17, route: "Dworzec → Kuźnice" },
            { time: "13:25", line: 17, route: "Kuźnice → Dworzec" },
            { time: "14:40", line: 17, route: "Dworzec → Kuźnice" },
            { time: "15:25", line: 17, route: "Kuźnice → Dworzec" },
            { time: "16:30", line: 17, route: "Dworzec → Kuźnice" },
            { time: "17:15", line: 17, route: "Kuźnice → Dworzec" },
            { time: "17:55", line: 17, route: "Dworzec → Kuźnice" },
            { time: "18:40", line: 17, route: "Kuźnice → Dworzec" },
          ],
          saturday: [
            { time: "06:45", line: 17, route: "Dworzec → Kuźnice" },
            { time: "07:15", line: 17, route: "Kuźnice → Dworzec" },
            { time: "08:15", line: 17, route: "Dworzec → Kuźnice" },
            { time: "08:50", line: 17, route: "Kuźnice → Dworzec" },
            { time: "09:30", line: 17, route: "Dworzec → Kuźnice" },
            { time: "10:10", line: 17, route: "Kuźnice → Dworzec" },
            { time: "10:50", line: 17, route: "Dworzec → Kuźnice" },
            { time: "11:20", line: 17, route: "Kuźnice → Dworzec" },
            { time: "12:45", line: 17, route: "Dworzec → Kuźnice" },
            { time: "13:25", line: 17, route: "Kuźnice → Dworzec" },
            { time: "14:40", line: 17, route: "Dworzec → Kuźnice" },
            { time: "15:25", line: 17, route: "Kuźnice → Dworzec" },
            { time: "16:30", line: 17, route: "Dworzec → Kuźnice" },
            { time: "17:15", line: 17, route: "Kuźnice → Dworzec" },
            { time: "17:55", line: 17, route: "Dworzec → Kuźnice" },
            { time: "18:40", line: 17, route: "Kuźnice → Dworzec" },
          ],
          sunday: [
            { time: "06:45", line: 17, route: "Dworzec → Kuźnice" },
            { time: "07:15", line: 17, route: "Kuźnice → Dworzec" },
            { time: "08:15", line: 17, route: "Dworzec → Kuźnice" },
            { time: "08:50", line: 17, route: "Kuźnice → Dworzec" },
            { time: "09:30", line: 17, route: "Dworzec → Kuźnice" },
            { time: "10:10", line: 17, route: "Kuźnice → Dworzec" },
            { time: "10:50", line: 17, route: "Dworzec → Kuźnice" },
            { time: "11:20", line: 17, route: "Kuźnice → Dworzec" },
            { time: "12:45", line: 17, route: "Dworzec → Kuźnice" },
            { time: "13:25", line: 17, route: "Kuźnice → Dworzec" },
            { time: "14:40", line: 17, route: "Dworzec → Kuźnice" },
            { time: "15:25", line: 17, route: "Kuźnice → Dworzec" },
            { time: "16:30", line: 17, route: "Dworzec → Kuźnice" },
            { time: "17:15", line: 17, route: "Kuźnice → Dworzec" },
            { time: "17:55", line: 17, route: "Dworzec → Kuźnice" },
            { time: "18:40", line: 17, route: "Kuźnice → Dworzec" },
          ],
        },
      }
    ],
  },

  18: {
    name: "Linia 18",
    brigades: [
      {
        id: "18/01",
        combined: true,
        combinedWith: [13],
        schedule: {
          workday: [
            { time: "06:00", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "06:20", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "07:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "08:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "08:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "09:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "10:40", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "11:00", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "11:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "14:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "15:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "15:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "16:20", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "17:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "17:50", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "18:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "19:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "19:50", line: 18, route: "Dolina Strążyska → Dworzec" },
          ],
          saturday: [
            { time: "06:00", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "06:20", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "07:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "08:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "08:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "09:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "10:40", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "11:00", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "11:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "14:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "15:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "15:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "16:20", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "17:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "17:50", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "18:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "19:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "19:50", line: 18, route: "Dolina Strążyska → Dworzec" },
          ],
          sunday: [
            { time: "06:00", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "06:20", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "07:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "08:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "08:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "09:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "10:40", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "11:00", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "11:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "14:00", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "15:10", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "15:30", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "16:20", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "17:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "17:50", line: 18, route: "Dolina Strążyska → Dworzec" },
            { time: "18:30", line: 13, route: "Dworzec → Cyrhla Kościół → Dworzec" },
            { time: "19:30", line: 18, route: "Dworzec → Dolina Strążyska" },
            { time: "19:50", line: 18, route: "Dolina Strążyska → Dworzec" },
          ],
        },
      }
    ],
  },
};

// =========================================================
//  STAN
// =========================================================

let currentBrigDay = "workday";
let openBrigChipKey = null; // np. "1__1/02"

// =========================================================
//  RENDEROWANIE
// =========================================================

function dayLabel(key) {
  return { workday: "Dni robocze (pon. – pt.)", saturday: "Soboty", sunday: "Niedziele i święta" }[key];
}

function renderBrigadesView() {
  const container = document.getElementById("brig-lines-list");
  if (!container) return;
  container.innerHTML = "";

  Object.entries(brigadeData).forEach(([lineNum, lineInfo]) => {
    if (!lineInfo.brigades.length) return; // pomiń linie bez własnych brygad (np. czysto "goszczone")

    const card = document.createElement("div");
    card.className = "brig-line-card";

    const header = document.createElement("div");
    header.className = "brig-line-header";
    header.innerHTML = `
      <div class="tt-linenum">${lineNum}</div>
      <div>
        <div style="font-weight:700;font-size:14px;">${lineInfo.name}</div>
        <div class="brig-line-meta">${lineInfo.brigades.length} brygad(y) obsługujących tę linię</div>
      </div>
      <div class="brig-expand-icon">▶</div>
    `;
    header.addEventListener("click", () => {
      card.classList.toggle("open");
    });

    const list = document.createElement("div");
    list.className = "brig-list";

    lineInfo.brigades.forEach(brig => {
      const chip = document.createElement("div");
      chip.className = "brig-chip";
      const chipKey = `${lineNum}__${brig.id}`;
      chip.innerHTML = `
        <span>Brygada ${brig.id}</span>
        ${brig.combined ? `<span class="brig-combined-badge">+ L${brig.combinedWith.join(", L")}</span>` : ""}
      `;
      chip.addEventListener("click", () => {
        toggleBrigDetail(chipKey, chip, lineNum, brig);
      });
      chip.dataset.chipKey = chipKey;
      list.appendChild(chip);
    });

    const detail = document.createElement("div");
    detail.className = "brig-detail";
    detail.id = `brig-detail-${lineNum}`;

    card.appendChild(header);
    card.appendChild(list);
    card.appendChild(detail);
    container.appendChild(card);
  });
}

function toggleBrigDetail(chipKey, chipEl, lineNum, brig) {
  const detail = document.getElementById(`brig-detail-${lineNum}`);
  const allChipsInThisLine = chipEl.parentElement.querySelectorAll(".brig-chip");

  // jeśli kliknięto już otwartą brygadę -> zwiń
  if (openBrigChipKey === chipKey) {
    detail.classList.remove("open");
    chipEl.classList.remove("active");
    openBrigChipKey = null;
    return;
  }

  // odznacz inne chipy w tej linii, podświetl klikniętą
  allChipsInThisLine.forEach(c => c.classList.remove("active"));
  chipEl.classList.add("active");
  openBrigChipKey = chipKey;

  const courses = brig.schedule[currentBrigDay] || [];
  let html = `<div class="brig-detail-title">Brygada ${brig.id} — rozkład (${dayLabel(currentBrigDay)})</div>`;

  if (!courses.length) {
    html += `<div style="font-size:12px;color:var(--gray-mid);">Brak kursów w wybranym dniu.</div>`;
  } else {
    courses.forEach(c => {
      if (c.isBreak) {
        html += `
          <div class="brig-course-row is-break">
            <span>${c.time} — ${c.route}</span>
          </div>`;
      } else {
        html += `
          <div class="brig-course-row">
            <span class="brig-course-time">${c.time}</span>
            <span class="brig-course-line">${c.line}</span>
            <span class="brig-course-route">${c.route}</span>
          </div>`;
      }
    });
  }

  detail.innerHTML = html;
  detail.classList.add("open");
}

function setBrigDay(dayKey, btnEl) {
  currentBrigDay = dayKey;
  document.querySelectorAll(".brig-day-btn").forEach(b => b.classList.remove("active"));
  btnEl.classList.add("active");

  // jeśli jakaś brygada miała otwarty szczegół, odśwież go z nowym dniem
  if (openBrigChipKey) {
    const [lineNum, brigId] = openBrigChipKey.split("__");
    const brig = brigadeData[lineNum].brigades.find(b => b.id === brigId);
    const chipEl = document.querySelector(`.brig-chip[data-chip-key="${openBrigChipKey}"]`);
    if (brig && chipEl) {
      openBrigChipKey = null; // wymuś ponowne otwarcie
      toggleBrigDetail(`${lineNum}__${brigId}`, chipEl, lineNum, brig);
    }
  }
}

// =========================================================
//  PRZEŁĄCZANIE GŁÓWNYCH WIDOKÓW (Rozkłady / Brygady)
// =========================================================

function showView(viewName, btnEl) {
  document.querySelectorAll(".main-view").forEach(v => v.classList.remove("visible"));
  document.querySelectorAll(".main-nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("visible");
  btnEl.classList.add("active");

  if (viewName === "brigades") {
    renderBrigadesView();
  }
}
