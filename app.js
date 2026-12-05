const events = [
  {
    title: "Almrausch",
    date: "2026-11-07",
    time: "Beginn 20:00 Uhr",
    place: "",
    kind: "Zelt",
    note: "Treffen: 19:30 Uhr.",
  },
  {
    title: "Sessionseröffnung",
    date: "2026-11-13",
    time: "Beginn 19:11 Uhr",
    place: "TuS Sportheim, Schießgasse 9, 52152 Simmerath-Lammersdorf",
    kind: "Intern",
    note: "",
  },
  {
    title: "Freundschafts- und Tollitätentreffen KV de Vennkatze",
    date: "2026-11-14",
    time: "21:00 Uhr",
    place: "Bürgerhaus Vennwegen, Mulartshütter Str. 13, 52224 Stolberg",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 20:00 Uhr. Auftrittszeit: 20 Minuten.",
  },
  {
    title: "Sessionseröffnung Schmedter Grieläächer",
    date: "2026-11-14",
    time: "22:55 Uhr",
    place: "Saal Schützenhof, Monschauer Str. 14, 52385 Nideggen-Schmidt",
    kind: "Auftritt",
    note: "BUS. Auftrittszeit: 20 Minuten.",
  },
  {
    title: "Prinzenproklamation",
    date: "2026-11-21",
    time: "Beginn 19:00 Uhr",
    place: "",
    kind: "Zelt",
    note: "Treffen: 18:15 Uhr.",
  },
  {
    title: "Gastauftritt PriPro KG Lichtenbusch",
    date: "2027-01-09",
    time: "19:40 Uhr",
    place: "Saal Kessel, 4731 Raeren, Belgien",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 18:45 Uhr. Auftrittszeit: 25 Minuten.",
  },
  {
    title: "PriPro Kesternich",
    date: "2027-01-09",
    time: "Im Anschluss an Lichtenbusch",
    place: "DGH Kesternich, Vereinsweg 10, 52152 Simmerath",
    kind: "Auftritt",
    note: "BUS. Achtung: Abfrage bezüglich Eintrittskarten beachten.",
  },
  {
    title: "Kinder Pri-Pro",
    date: "2027-01-10",
    time: "Beginn 14:00 Uhr",
    place: "",
    kind: "Zelt",
    note: "Treffen: 13:15 Uhr.",
  },
  {
    title: "Seniorenstift Seliger Gerhard",
    date: "2027-01-15",
    time: "17:00 Uhr",
    place: "Kammerbruchstr. 8, 52152 Simmerath",
    kind: "Auftritt",
    note: "Treffen: 16:40 Uhr vor Ort. Privatanreise.",
  },
  {
    title: "Freundschaftstreffen KG Mönsterböscher Jonge",
    date: "2027-01-15",
    time: "21:35 Uhr",
    place: "Jugendheim Münsterbusch, Rotdornweg 2a, 52223 Stolberg",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 20:00 Uhr. Auftrittszeit: 20 Minuten.",
  },
  {
    title: "Duell der Jecken",
    date: "2027-01-16",
    time: "Beginn 16:00 Uhr",
    place: "",
    kind: "Zelt",
    note: "Einlass: 15:30 Uhr.",
  },
  {
    title: "Schlüsselübergabe Rollesbroich",
    date: "2027-01-17",
    time: "17:55 Uhr",
    place: "Saal Nationalpark Rollesbroich, Dürener Str. 39, 52152 Simmerath",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 15:00 Uhr.",
  },
  {
    title: "Besuch Itertal Seniorenzentrum",
    date: "2027-01-22",
    time: "16:00 Uhr",
    place: "Rathausplatz 3-13, 52152 Simmerath",
    kind: "Auftritt",
    note: "Privatanreise. Treffen: 15:30 Uhr.",
  },
  {
    title: "Freundschafts- und Tollitätentreffen KV de Vennkatze",
    date: "2027-01-22",
    time: "20:00 Uhr",
    place: "Bürgerhaus Vennwegen, Mulartshütter Str. 13, 52224 Stolberg",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 19:00 Uhr. Auftrittszeit: 20 Minuten.",
  },
  {
    title: "Biwak Mausbacher Wolleklös",
    date: "2027-01-22",
    time: "22:45 Uhr",
    place: "Festzelt Mausbach, Rektor-Soldierer-Weg, 52224 Stolberg-Mausbach",
    kind: "Auftritt",
    note: "BUS. Auftrittszeit: 25 Minuten.",
  },
  {
    title: "Freundschaftstreffen KV de Eschekülle",
    date: "2027-01-23",
    time: "Uhrzeit noch unklar",
    place: "Veranstaltungsort noch unklar",
    kind: "Auftritt",
    note: "BUS.",
  },
  {
    title: "Frühschoppen Rott",
    date: "2027-01-24",
    time: "13:45 Uhr",
    place: "Saal Hütten, Quirinusstr. 15, 52159 Roetgen-Rott",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 12:45 Uhr. Auftrittszeit: 25 Minuten.",
  },
  {
    title: "Sparkassenempfang",
    date: "2027-01-29",
    time: "Uhrzeit folgt",
    place: "Festzelt Roetgen",
    kind: "Intern",
    note: "Privatanreise. Details folgen.",
  },
  {
    title: "Bessemsbengersause",
    date: "2027-01-30",
    time: "Beginn 18:30 Uhr",
    place: "",
    kind: "Zelt",
    note: "Treffen: 18:00 Uhr.",
  },
  {
    title: "Biwak KG Kiescheflitscher Rurberg",
    date: "2027-01-31",
    time: "15:00 Uhr",
    place: "Antoniushof, Seeufer 5, 52152 Simmerath",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 13:45 Uhr. Auftrittszeit: 25 Minuten.",
  },
  {
    title: "Besuch Helena Stollenwerk Haus",
    date: "2027-02-02",
    time: "18:00 Uhr",
    place: "Quadfliegstr. 14, 52152 Simmerath",
    kind: "Auftritt",
    note: "Privatanreise. Einladung folgt!",
  },
  {
    title: "Besuch Behindertenwerkstatt",
    date: "2027-02-04",
    time: "08:15 Uhr",
    place: "CBW-GmbH Werk 5, Am Handwerkerzentrum 13, 52156 Monschau",
    kind: "Auftritt",
    note: "Privatanreise. Einladung folgt!",
  },
  {
    title: "Grundschule",
    date: "2027-02-04",
    time: "09:15 Uhr",
    place: "",
    kind: "Auftritt",
    note: "Auftrittszeit: 30 Minuten. Einladung folgt!",
  },
  {
    title: "Kindergarten Profinos",
    date: "2027-02-04",
    time: "10:15 Uhr",
    place: "",
    kind: "Auftritt",
    note: "Einladung folgt!",
  },
  {
    title: "Schlüsselübergabe Simmerath",
    date: "2027-02-04",
    time: "11:11 Uhr",
    place: "Dreifachhalle, Im Römbchen, 52152 Simmerath",
    kind: "Auftritt",
    note: "Privatanreise. Einladung folgt!",
  },
  {
    title: "Altweiber",
    date: "2027-02-04",
    time: "Beginn 14:11 Uhr",
    place: "",
    kind: "Zelt",
    note: "",
  },
  {
    title: "Besuch Bürgerverein Mulartshütte",
    date: "2027-02-05",
    time: "Uhrzeit folgt",
    place: "Zweifaller Straße 34, 52159 Mulartshütte",
    kind: "Auftritt",
    note: "BUS. Auftrittszeit: 45 Minuten.",
  },
  {
    title: "Karnevalszug Rollesbroich",
    date: "2027-02-06",
    time: "Beginn 14:11 Uhr",
    place: "Treffen Bushaltestelle Grundschule",
    kind: "Zug",
    note: "BUS. Abfahrt: 12:45 Uhr.",
  },
  {
    title: "Frühschoppen Kester Lehmschwalben",
    date: "2027-02-07",
    time: "10:30 Uhr",
    place: "DGH Kesternich, Vereinsweg 10, 52152 Simmerath",
    kind: "Auftritt",
    note: "BUS. Abfahrt: 10:15 Uhr. Auftrittszeit: 20 Minuten.",
  },
  {
    title: "Familiensitzung",
    date: "2027-02-07",
    time: "Beginn 14:30 Uhr",
    place: "",
    kind: "Zelt",
    note: "",
  },
  {
    title: "Rosenmontagszug",
    date: "2027-02-08",
    time: "Start Zug: 14:30 Uhr",
    place: "",
    kind: "Zug",
    note: "Frühschoppen im Zelt: 11:11 Uhr. Aufstellen: 13:30 Uhr.",
  },
  {
    title: "Veilchendienstagszug Rurberg",
    date: "2027-02-09",
    time: "Uhrzeit noch unklar",
    place: "Treffen alte Sparkasse",
    kind: "Zug",
    note: "BUS.",
  },
  {
    title: "Tollitäten auskleiden",
    date: "2027-02-09",
    time: "Uhrzeit folgt",
    place: "TuS Sportheim, Schießgasse 9, 52152 Simmerath-Lammersdorf",
    kind: "Intern",
    note: "",
  },
];

const monthNames = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

const eventList = document.querySelector("#eventList");
const resultCount = document.querySelector("#resultCount");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-button");
const monthButtons = document.querySelectorAll(".month-button");
const spotlightTitle = document.querySelector("#spotlight-title");
const spotlightMeta = document.querySelector("#spotlightMeta");

let activeFilter = "Alle";
let activeMonth = "Alle";

function isBusEvent(event) {
  return /\bbus\b/i.test(event.note);
}

function isOwnTravelEvent(event) {
  return /privatanreise/i.test(event.note);
}

function shouldShowRoute(event) {
  return Boolean(event.place.trim()) && isOwnTravelEvent(event);
}

function getRouteUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return {
    day: String(date.getDate()).padStart(2, "0"),
    month: monthNames[date.getMonth()],
    compact: `${String(date.getDate()).padStart(2, "0")}. ${monthNames[date.getMonth()]}`,
  };
}

function matchesActiveFilter(event) {
  if (activeFilter === "Alle") {
    return true;
  }

  if (activeFilter === "Bus") {
    return isBusEvent(event);
  }

  if (activeFilter === "Privatanreise") {
    return isOwnTravelEvent(event);
  }

  return event.kind === activeFilter;
}

function getFilteredEvents(now = new Date()) {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const today = getToday(now);

  return events.filter((event) => {
    const date = formatDate(event.date);
    const text = `${event.title} ${event.place} ${event.kind} ${event.note}`.toLowerCase();
    const matchesSearch = !searchTerm || text.includes(searchTerm);
    const matchesMonth = activeMonth === "Alle" || date.month === activeMonth;

    return event.date >= today && matchesSearch && matchesActiveFilter(event) && matchesMonth;
  });
}

function getToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type) => parts.find((item) => item.type === type).value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function renderSpotlight(now = new Date()) {
  const today = getToday(now);
  const nextEvent = events
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))[0];

  if (!nextEvent) {
    spotlightTitle.textContent = "Keine weiteren Termine geplant";
    spotlightMeta.textContent = "";
    return;
  }

  const date = formatDate(nextEvent.date);

  spotlightTitle.textContent = nextEvent.title;
  spotlightMeta.textContent = [date.compact, nextEvent.time, nextEvent.place]
    .filter(Boolean)
    .join(" · ");
}

function renderEvents() {
  const filteredEvents = getFilteredEvents();
  resultCount.textContent =
    filteredEvents.length === 1 ? "1 Termin" : `${filteredEvents.length} Termine`;

  if (!filteredEvents.length) {
    eventList.innerHTML = '<div class="empty-state">Keine passenden Termine gefunden.</div>';
    return;
  }

  eventList.innerHTML = filteredEvents
    .map((event) => {
      const date = formatDate(event.date);
      let noteText = event.note.replace(/\bBUS\.?\s*/i, "").trim();
      noteText = noteText.replace(/\bPrivatanreise\.?\s*/i, "").trim();
      const performanceMatch = noteText.match(/Auftrittszeit:\s*[^.]+\.?|Auftrittszeit\s*[^.]+\.?/i);
      const performanceFromTime = /^Auftritt:\s*[^.]+$/i.test(event.time);
      const performanceLabel =
        performanceMatch || performanceFromTime
          ? `<span class="performance-badge">${
              performanceMatch
                ? performanceMatch[0].replace(/\.$/, "")
                : event.time.replace("Auftritt:", "Auftrittszeit:")
            }</span>`
          : "";
      const details = [performanceFromTime ? "" : event.time, event.place].filter(Boolean).join(" · ");
      const showKindTag = !(event.kind === "Auftritt" && performanceLabel);

      if (performanceMatch) {
        noteText = noteText.replace(performanceMatch[0], "").trim();
      }

      const note = noteText ? `<p>${noteText}</p>` : "";

      return `
        <article class="event-card" data-kind="${event.kind}">
          <div class="date-tile">
            <div>
              <strong>${date.day}</strong>
              <span>${date.month}</span>
            </div>
          </div>
          <div>
            <h3>${event.title}</h3>
            <p>${details}</p>
            ${performanceLabel}
            ${note}
          </div>
          <div class="card-actions">
            ${isBusEvent(event) ? '<span class="bus-badge">BUS!</span>' : ""}
            ${showKindTag ? `<span class="tag">${event.kind}</span>` : ""}
            ${isOwnTravelEvent(event) ? '<span class="travel-tag">Privatanreise</span>' : ""}
            ${
              shouldShowRoute(event)
                ? `<a class="route-link" href="${getRouteUrl(event.place)}" target="_blank" rel="noreferrer">Route öffnen</a>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function setActiveButton(buttons, selectedButton, activeClass) {
  buttons.forEach((button) => button.classList.remove(activeClass));
  selectedButton.classList.add(activeClass);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    setActiveButton(filterButtons, button, "is-active");
    renderEvents();
  });
});

monthButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeMonth = button.dataset.month;
    setActiveButton(monthButtons, button, "is-active");
    renderEvents();
  });
});

searchInput.addEventListener("input", renderEvents);

renderSpotlight();
renderEvents();

