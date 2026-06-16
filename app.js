/* Florence Doré — Espace interne · logique du prototype (démo, données fictives) */
(function () {
  const view = document.getElementById("view");
  const nav = document.getElementById("nav");
  const app = document.getElementById("app");

  let LANG = "fr";
  const state = { role: "agency", view: "dashboard", projectId: null, stewardId: null, chan: "official", fbStars: 0 };

  /* ---------- i18n ---------- */
  const T = {
    fr: {
      brandLine: "Florence Doré · depuis 1966", loginSub: "Plateforme interne pour les équipes événementielles. Accès uniquement par code.",
      accessCode: "Code d'accès", enter: "Entrer", loginHint: "Code de démo déjà saisi — cliquez simplement sur « Entrer ».",
      intern: "Interne", roleAgency: "Agence", roleSteward: "Steward", logout: "Déconnexion",
      n_overview: "Vue d'ensemble", n_crew: "Équipe", n_chat: "Messagerie", n_feedback: "Évaluations", n_history: "Historique", n_meine: "Mes missions", n_jobs: "Offres",
      grp_agency: "Agence", grp_steward: "Steward",
      dashEye: "Agence · Vue d'ensemble", dashTitle: "Vos événements", dashSub: "Tous les projets au même endroit — équipe, logistique et documents, visibles bien avant le jour J.",
      newjob: "＋ Nouvelle offre", kActive: "Événements actifs", kCrew: "Équipe enregistrée", kOpen: "Postes ouverts",
      back: "← Vue d'ensemble", blkCrew: "Équipe & planning", blkInfo: "Infos importantes", blkLog: "Trajet & hébergement", blkDocs: "Documents", blkGal: "Galerie photos",
      thName: "Nom", thPlace: "Poste", thShift: "Créneau", thBreak: "Pause", thWage: "Cachet", thStatus: "Statut",
      lMeet: "Point de rendez-vous", lAccom: "Hébergement", lTransit: "Trajet / transports", lPark: "Parking",
      uploadDoc: "＋ Ajouter un document", uploadInfo: "＋ Joindre un PDF", addPhoto: "＋ Ajouter\\ndes photos", dress: "Dress code",
      crewEye: "Agence · Équipe", crewTitle: "Équipe enregistrée", crewSub: "Tous les stewards & hôtesses — avec évaluation et historique. Invitez à un événement en un clic.",
      thRole: "Rôle", thJobs: "Missions", thRating: "Note", invite: "Inviter", rate: "Évaluer",
      meEye: "Steward", meTitle: "Mes missions", meSub: "Tes prochains événements — lieu, créneau, pause, cachet et tous les documents. Tout en avance, zéro chaos le jour J.",
      openInv: "Invitations en attente", noInv: "Aucune invitation.",
      jobsEye: "Steward · Offres", jobsTitle: "Nouvelles opportunités", jobsSub: "Vois immédiatement quand il y a du travail — au lieu d'attendre un appel.",
      apply: "Postuler", confirm: "Confirmer", invited: "Invité",
      chatEye: "Messagerie d'équipe", chatTitle: "Rolex Testimonee Dinner", chatSub: "Un seul endroit pour tout — fini les groupes WhatsApp éparpillés.",
      chOfficial: "Officiel", chCasual: "Détente", participants: "participants", send: "Envoyer", msgPh: "Écrire un message…",
      fbEye: "Évaluations", fbTitle: "Évaluations — dans les deux sens", fbSub: "L'agence évalue l'équipe, l'équipe évalue l'événement. Transparent, équitable, documenté.",
      fbAbout: "Sur toi", fbFrom: "De toi", fbGive: "＋ Évaluer un événement", fbAgencyTitle: "Évaluer un steward", fbChoose: "Choisir un steward", fbComment: "Commentaire…", fbSubmit: "Envoyer l'évaluation",
      histEye: "Historique", histTitle: "Historique des missions", histSub: "Toutes les missions passées — lieu, cachet et évaluation. Tout est conservé.",
      thEvent: "Événement", thDate: "Date", thWageH: "Cachet", thRatingH: "Note",
      tNew: "Nouvelle offre — le formulaire s'ouvrirait ici.", tUp: "Téléversement (simulé dans le prototype).", tInv: "Invitation envoyée (démo).", tApp: "Demande envoyée (démo).", tFb: "Évaluation envoyée (démo).", tPhoto: "Téléversement de photos (simulé).", searchPh: "Rechercher un steward…", backCrew: "← Équipe", sdRating: "Note moyenne", sdJobs: "Missions", sdCity: "Ville", sdHistory: "Historique des missions", sdReceived: "Évaluations reçues", noResult: "Aucun steward trouvé.", njEye: "Agence · Nouvelle offre", njTitle: "Créer une offre", njName: "Nom de l'événement", njClient: "Client", njDate: "Date", njLoc: "Lieu", njDress: "Dress code", njCrew: "Personnes requises", njWage: "Cachet", njInvite: "Inviter des stewards", njCancel: "Annuler", njCreate: "Créer l'offre", njCreated: "Offre créée — visible dans la vue d'ensemble.", decline: "Refuser", tConfirmed: "Mission confirmée ✓", tDeclined: "Mission refusée.",
    },
    en: {
      brandLine: "Florence Doré · since 1966", loginSub: "Internal platform for event crews. Access by code only.",
      accessCode: "Access code", enter: "Enter", loginHint: "Demo code is pre-filled — just click “Enter”.",
      intern: "Internal", roleAgency: "Agency", roleSteward: "Steward", logout: "Log out",
      n_overview: "Overview", n_crew: "Crew", n_chat: "Chat", n_feedback: "Feedback", n_history: "History", n_meine: "My jobs", n_jobs: "Job board",
      grp_agency: "Agency", grp_steward: "Steward",
      dashEye: "Agency · Overview", dashTitle: "Your events", dashSub: "Every project in one place — crew, logistics and documents, visible long before the event.",
      newjob: "＋ New job offer", kActive: "Active events", kCrew: "Crew in system", kOpen: "Open positions",
      back: "← Overview", blkCrew: "Crew & schedule", blkInfo: "Key information", blkLog: "Travel & accommodation", blkDocs: "Documents", blkGal: "Photo gallery",
      thName: "Name", thPlace: "Station", thShift: "Shift", thBreak: "Break", thWage: "Pay", thStatus: "Status",
      lMeet: "Meeting point", lAccom: "Accommodation", lTransit: "Travel / transit", lPark: "Parking",
      uploadDoc: "＋ Add document", uploadInfo: "＋ Attach PDF", addPhoto: "＋ Add\\nphotos", dress: "Dress code",
      crewEye: "Agency · Crew", crewTitle: "Crew in system", crewSub: "All stewards & hostesses — with rating and job history. Invite to an event in one click.",
      thRole: "Role", thJobs: "Jobs", thRating: "Rating", invite: "Invite", rate: "Rate",
      meEye: "Steward", meTitle: "My jobs", meSub: "Your upcoming events — station, shift, break, pay and all documents. All upfront, zero chaos on the day.",
      openInv: "Pending invitations", noInv: "No invitations.",
      jobsEye: "Steward · Job board", jobsTitle: "New opportunities", jobsSub: "See instantly when there's work — instead of waiting for a call.",
      apply: "Apply", confirm: "Confirm", invited: "Invited",
      chatEye: "Team chat", chatTitle: "Rolex Testimonee Dinner", chatSub: "One place for everything — no more scattered WhatsApp groups.",
      chOfficial: "Official", chCasual: "Casual", participants: "participants", send: "Send", msgPh: "Write a message…",
      fbEye: "Feedback", fbTitle: "Feedback — both ways", fbSub: "The agency rates the crew, the crew rates the event. Transparent, fair, documented.",
      fbAbout: "About you", fbFrom: "From you", fbGive: "＋ Rate an event", fbAgencyTitle: "Rate a steward", fbChoose: "Choose a steward", fbComment: "Comment…", fbSubmit: "Send rating",
      histEye: "History", histTitle: "Mission history", histSub: "Every past mission — station, pay and rating. Everything is kept.",
      thEvent: "Event", thDate: "Date", thWageH: "Pay", thRatingH: "Rating",
      tNew: "New job offer — the form would open here.", tUp: "Upload (simulated in prototype).", tInv: "Invitation sent (demo).", tApp: "Request sent (demo).", tFb: "Rating sent (demo).", tPhoto: "Photo upload (simulated).", searchPh: "Search a steward…", backCrew: "← Crew", sdRating: "Avg. rating", sdJobs: "Jobs", sdCity: "City", sdHistory: "Mission history", sdReceived: "Ratings received", noResult: "No steward found.", njEye: "Agency · New offer", njTitle: "Create an offer", njName: "Event name", njClient: "Client", njDate: "Date", njLoc: "Location", njDress: "Dress code", njCrew: "Crew needed", njWage: "Pay", njInvite: "Invite stewards", njCancel: "Cancel", njCreate: "Create offer", njCreated: "Offer created — visible on the overview.", decline: "Decline", tConfirmed: "Job confirmed ✓", tDeclined: "Job declined.",
    },
    de: {
      brandLine: "Florence Doré · seit 1966", loginSub: "Interne Plattform für Event-Crews. Zutritt nur mit Zugangscode.",
      accessCode: "Zugangscode", enter: "Eintreten", loginHint: "Demo-Code ist vorausgefüllt — einfach „Eintreten“ klicken.",
      intern: "Intern", roleAgency: "Agentur", roleSteward: "Steward", logout: "Abmelden",
      n_overview: "Übersicht", n_crew: "Crew", n_chat: "Chat", n_feedback: "Feedback", n_history: "Historie", n_meine: "Meine Einsätze", n_jobs: "Job-Board",
      grp_agency: "Agentur", grp_steward: "Steward",
      dashEye: "Agentur · Übersicht", dashTitle: "Deine Events", dashSub: "Alle Projekte an einem Ort — Crew, Logistik und Unterlagen, sichtbar lange vor dem Event.",
      newjob: "＋ Neues Jobangebot", kActive: "Aktive Events", kCrew: "Crew im System", kOpen: "Offene Positionen",
      back: "← Übersicht", blkCrew: "Crew & Einsatzplan", blkInfo: "Wichtige Infos", blkLog: "Anreise & Unterkunft", blkDocs: "Unterlagen", blkGal: "Foto-Galerie",
      thName: "Name", thPlace: "Ort", thShift: "Schicht", thBreak: "Pause", thWage: "Lohn", thStatus: "Status",
      lMeet: "Treffpunkt", lAccom: "Unterkunft", lTransit: "Anfahrt / ÖPNV", lPark: "Parken",
      uploadDoc: "＋ Dokument hochladen", uploadInfo: "＋ PDF anhängen", addPhoto: "＋ Fotos\\nhinzufügen", dress: "Dresscode",
      crewEye: "Agentur · Crew", crewTitle: "Crew im System", crewSub: "Alle Stewards & Hostessen — mit Bewertung und Einsatzhistorie. Per Klick zu einem Event einladen.",
      thRole: "Rolle", thJobs: "Einsätze", thRating: "Bewertung", invite: "Einladen", rate: "Bewerten",
      meEye: "Steward", meTitle: "Meine Einsätze", meSub: "Deine kommenden Events — Ort, Schicht, Pause, Lohn und alle Unterlagen. Alles vorab, kein Chaos am Event-Tag.",
      openInv: "Offene Einladungen", noInv: "Keine Einladungen.",
      jobsEye: "Steward · Job-Board", jobsTitle: "Neue Einsatzmöglichkeiten", jobsSub: "Sieh sofort, wann es wieder Jobs gibt — statt auf einen Anruf zu warten.",
      apply: "Bewerben", confirm: "Zusagen", invited: "Eingeladen",
      chatEye: "Team-Chat", chatTitle: "Rolex Testimonee Dinner", chatSub: "Ein Ort für alle Absprachen — keine verstreuten WhatsApp-Gruppen mehr.",
      chOfficial: "Offiziell", chCasual: "Locker", participants: "Teilnehmer", send: "Senden", msgPh: "Nachricht schreiben…",
      fbEye: "Feedback", fbTitle: "Bewertungen — in beide Richtungen", fbSub: "Agentur bewertet die Crew, die Crew bewertet das Event. Transparent, fair, dokumentiert.",
      fbAbout: "Über dich", fbFrom: "Von dir", fbGive: "＋ Event bewerten", fbAgencyTitle: "Steward bewerten", fbChoose: "Steward wählen", fbComment: "Kommentar…", fbSubmit: "Bewertung senden",
      histEye: "Historie", histTitle: "Einsatz-Historie", histSub: "Alle vergangenen Einsätze — Ort, Lohn und Bewertung. Alles bleibt erhalten.",
      thEvent: "Event", thDate: "Datum", thWageH: "Lohn", thRatingH: "Bewertung",
      tNew: "Neues Jobangebot — hier würde sich das Formular öffnen.", tUp: "Upload (im Prototyp simuliert).", tInv: "Einladung verschickt (Demo).", tApp: "Anfrage gesendet (Demo).", tFb: "Bewertung gesendet (Demo).", tPhoto: "Foto-Upload (simuliert).", searchPh: "Steward suchen…", backCrew: "← Crew", sdRating: "Ø Bewertung", sdJobs: "Einsätze", sdCity: "Stadt", sdHistory: "Einsatz-Historie", sdReceived: "Erhaltene Bewertungen", noResult: "Kein Steward gefunden.", njEye: "Agentur · Neues Angebot", njTitle: "Angebot erstellen", njName: "Event-Name", njClient: "Kunde", njDate: "Datum", njLoc: "Ort", njDress: "Dresscode", njCrew: "Benötigte Crew", njWage: "Lohn", njInvite: "Stewards einladen", njCancel: "Abbrechen", njCreate: "Angebot erstellen", njCreated: "Angebot erstellt — in der Übersicht sichtbar.", decline: "Absagen", tConfirmed: "Einsatz bestätigt ✓", tDeclined: "Einsatz abgesagt.",
    },
  };
  const t = (k) => (T[LANG] && T[LANG][k]) || T.fr[k] || k;
  const STATUS = {
    fr: { confirmed: "Confirmé", planning: "En préparation", done: "Terminé", invited: "Invité", declined: "Refusé" },
    en: { confirmed: "Confirmed", planning: "Planning", done: "Done", invited: "Invited", declined: "Declined" },
    de: { confirmed: "Bestätigt", planning: "In Planung", done: "Abgeschlossen", invited: "Eingeladen", declined: "Abgesagt" },
  };
  const st = (s) => (STATUS[LANG] || STATUS.fr)[s] || s;
  const pillCls = (s) => s === "confirmed" ? "pill--ok" : s === "done" ? "pill--done" : "pill--warn";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const stars = (n) => Array.from({ length: 5 }, (_, i) => `<span class="${i < Math.round(n) ? "" : "off"}">★</span>`).join("");
  const TONES = ["linear-gradient(135deg,#2c2c2c,#8f8f8b)","linear-gradient(135deg,#565652,#c7c6c2)","linear-gradient(135deg,#1c1c1c,#6e6e6a)","linear-gradient(120deg,#404040,#a9a9a4)","linear-gradient(160deg,#333,#999)","linear-gradient(135deg,#4a4a46,#bdbcb8)"];
  const tone = (i) => TONES[((i % TONES.length) + TONES.length) % TONES.length];

  function applyStaticI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.documentElement.lang = LANG;
  }
  function toast(msg) {
    let el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg; requestAnimationFrame(() => el.classList.add("show"));
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- LOGIN / ROLE / LANG ---------- */
  applyStaticI18n();
  document.getElementById("login-form").addEventListener("submit", (e) => { e.preventDefault(); document.getElementById("login").style.display = "none"; app.hidden = false; render(); });
  document.getElementById("logout").addEventListener("click", () => { app.hidden = true; document.getElementById("login").style.display = ""; });

  document.querySelectorAll(".roleswitch__btn").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".roleswitch__btn").forEach((x) => x.classList.remove("is-active")); b.classList.add("is-active");
    state.role = b.dataset.role; state.view = state.role === "agency" ? "dashboard" : "meine"; state.projectId = null; render();
  }));
  document.querySelectorAll(".langswitch__btn").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".langswitch__btn").forEach((x) => x.classList.remove("is-active")); b.classList.add("is-active");
    LANG = b.dataset.lang; applyStaticI18n(); if (!app.hidden) render();
  }));

  /* ---------- NAV ---------- */
  const NAV = {
    agency: [["dashboard","n_overview"],["stewards","n_crew"],["history","n_history"],["chat","n_chat"],["feedback","n_feedback"]],
    steward: [["meine","n_meine"],["jobs","n_jobs"],["history","n_history"],["chat","n_chat"],["feedback","n_feedback"]],
  };
  function renderNav() {
    nav.innerHTML = `<div class="nav-label">${t(state.role === "agency" ? "grp_agency" : "grp_steward")}</div>` +
      NAV[state.role].map(([id, k]) => `<button class="navitem ${state.view === id ? "is-active" : ""}" data-go="${id}"><span class="navitem__dot">◇</span>${t(k)}</button>`).join("");
    nav.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { state.view = b.dataset.go; state.projectId = null; closeNav(); render(); }));
  }

  /* ---------- VIEWS ---------- */
  function thumb(p, big) { return `<div class="thumb" style="background-image:${tone(p.seed)}"><span class="thumb__tag">${esc(p.client)}</span></div>`; }

  function vDashboard() {
    const active = DB.projects.filter((p) => p.status !== "done").length;
    const open = DB.projects.reduce((a, p) => a + Math.max(0, p.crewNeeded - p.crewConfirmed), 0);
    return `<div class="page-head"><div class="page-head__row">
        <div><p class="eyebrow">${t("dashEye")}</p><h2>${t("dashTitle")}</h2><p>${t("dashSub")}</p></div>
        <button class="btn btn--accent" data-act="newjob">${t("newjob")}</button></div></div>
      <div class="kpis">
        <div class="kpi"><div class="kpi__n">${active}</div><div class="kpi__l">${t("kActive")}</div></div>
        <div class="kpi"><div class="kpi__n">${DB.stewards.length}</div><div class="kpi__l">${t("kCrew")}</div></div>
        <div class="kpi"><div class="kpi__n">${open}</div><div class="kpi__l">${t("kOpen")}</div></div></div>
      <div class="cards">${DB.projects.map(cardHTML).join("")}</div>`;
  }
  function cardHTML(p) {
    const pct = Math.round((p.crewConfirmed / p.crewNeeded) * 100);
    return `<article class="card" data-project="${p.id}">${thumb(p)}
      <div class="card__client">${esc(p.client)}</div><h3>${esc(p.name)}</h3>
      <div class="card__meta"><span>${esc(p.date)}</span><span>${esc(p.location)}</span></div>
      <div style="margin-top:1rem"><span class="pill ${pillCls(p.status)}">${st(p.status)}</span></div>
      <div class="card__foot"><div class="crewbar"><i style="width:${pct}%"></i></div>
        <span class="muted" style="font-size:12px">${p.crewConfirmed}/${p.crewNeeded}</span><span class="card__go">→</span></div></article>`;
  }

  function vCockpit() {
    const p = DB.projects.find((x) => x.id === state.projectId) || DB.projects[0];
    const rows = p.team.map((m) => `<tr><td><div class="nm">${esc(m.name)}</div><div class="role-tag">${esc(m.role)}</div></td>
        <td>${esc(m.place)}</td><td>${esc(m.shift)}</td><td>${esc(m.breakT)}</td><td class="wage">${esc(m.wage)}</td>
        <td><span class="pill ${pillCls(m.status)}">${st(m.status)}</span></td></tr>`).join("");
    const gal = Array.from({ length: Math.min(p.gallery, 11) }, (_, i) => `<div class="ph" style="background-image:${tone(i + p.seed)}"></div>`).join("");
    return `<button class="btn btn--ghost btn--sm" data-go="${state.role === "agency" ? "dashboard" : "meine"}" style="margin-bottom:1.4rem">${state.role === "agency" ? t("back") : "← " + t("n_meine")}</button>
      <div class="cockpit-head"><p class="eyebrow">${esc(p.client)} · ${st(p.status)}</p><h2>${esc(p.name)}</h2>
        <div class="card__meta" style="flex-direction:row;gap:1.5rem;flex-wrap:wrap"><span>📅 ${esc(p.date)}</span><span>📍 ${esc(p.location)}</span><span>${t("dress")}: ${esc(p.dresscode)}</span></div>
        ${thumb(p, true)}</div>
      <div class="cockpit-grid"><div>
        <div class="block"><div class="block__title"><span class="num">01</span><h3>${t("blkCrew")}</h3></div>
          <table class="table"><thead><tr><th>${t("thName")}</th><th>${t("thPlace")}</th><th>${t("thShift")}</th><th>${t("thBreak")}</th><th>${t("thWage")}</th><th>${t("thStatus")}</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="6" class="muted">—</td></tr>`}</tbody></table></div>
        <div class="block"><div class="block__title"><span class="num">02</span><h3>${t("blkInfo")}</h3></div>
          <ul class="infolist">${p.info.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
          <button class="btn btn--ghost btn--sm" data-act="uploadInfo" style="margin-top:1rem">${t("uploadInfo")}</button></div>
        <div class="block"><div class="block__title"><span class="num">05</span><h3>${t("blkGal")}</h3></div>
          <div class="gallery">${gal}<button class="add" data-act="photo">${t("addPhoto").replace("\\n","<br>")}</button></div></div>
      </div><div>
        <div class="block"><div class="block__title"><span class="num">03</span><h3>${t("blkLog")}</h3></div>
          <div class="panel"><dl class="deflist">
            <div><dt>${t("lMeet")}</dt><dd>${esc(p.logistics.meeting)}</dd></div>
            <div><dt>${t("lAccom")}</dt><dd>${esc(p.logistics.accommodation)}</dd></div>
            <div><dt>${t("lTransit")}</dt><dd>${esc(p.logistics.transit)}</dd></div>
            <div><dt>${t("lPark")}</dt><dd>${esc(p.logistics.parking)}</dd></div></dl></div></div>
        <div class="block"><div class="block__title"><span class="num">04</span><h3>${t("blkDocs")}</h3></div>
          <div class="panel">${p.documents.map((d) => `<div class="doc"><div class="doc__ic">PDF</div>
            <div><div class="doc__name">${esc(d.name)}</div><div class="doc__meta">${esc(d.kind)} · ${esc(d.added)}</div></div></div>`).join("")}
            <button class="btn btn--ghost btn--sm" data-act="uploadDoc" style="margin-top:.8rem">${t("uploadDoc")}</button></div></div>
      </div></div>`;
  }

  function vStewards() {
    const rows = DB.stewards.map((s) => `<tr class="clickable" data-steward="${s.id}" data-search="${esc((s.name + " " + s.city + " " + s.role).toLowerCase())}">
      <td><div class="nm">${esc(s.name)}</div><div class="role-tag">${esc(s.city)}</div></td>
      <td>${esc(s.role)}</td><td>${s.jobs}</td><td><span class="stars">${stars(s.rating)}</span> <span class="muted">${s.rating.toFixed(1)}</span></td>
      <td><span class="row-actions"><button class="btn btn--ghost btn--sm" data-act="rate" data-n="${esc(s.name)}">${t("rate")}</button>
        <button class="btn btn--accent btn--sm" data-act="invite" data-n="${esc(s.name)}">${t("invite")}</button></span></td></tr>`).join("");
    return `<div class="page-head"><p class="eyebrow">${t("crewEye")}</p><h2>${t("crewTitle")}</h2><p>${t("crewSub")}</p></div>
      <div class="toolbar"><div class="search"><input id="crewSearch" placeholder="${t("searchPh")}" autocomplete="off"/></div></div>
      <table class="table" id="crewTable"><thead><tr><th>${t("thName")}</th><th>${t("thRole")}</th><th>${t("thJobs")}</th><th>${t("thRating")}</th><th></th></tr></thead><tbody>${rows}</tbody></table>
      <div class="search-empty" id="crewEmpty" style="display:none">${t("noResult")}</div>`;
  }

  function vStewardDetail() {
    const s = DB.stewards.find((x) => x.id === state.stewardId) || DB.stewards[0];
    const initials = s.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
    const hist = DB.history.map((h) => `<tr><td><div class="nm">${esc(h.project)}</div><div class="role-tag">${esc(h.client)}</div></td>
      <td>${esc(h.date)}</td><td>${esc(h.place)}</td><td class="wage">${esc(h.wage)}</td><td><span class="stars">${stars(h.rating)}</span></td></tr>`).join("");
    const recv = DB.feedbackToSteward.map((f) => fbCard(f.from, f.project, f.rating, f.text)).join("");
    return `<button class="btn btn--ghost btn--sm" data-go="stewards" style="margin-bottom:1.4rem">${t("backCrew")}</button>
      <div class="sd-head"><div class="avatar">${esc(initials)}</div>
        <div class="sd-id"><h2>${esc(s.name)}</h2><div class="sub">${esc(s.role)} · ${esc(s.city)} · ${esc(s.phone)}</div></div>
        <div class="sd-actions"><button class="btn btn--ghost btn--sm" data-act="rate" data-n="${esc(s.name)}">${t("rate")}</button>
          <button class="btn btn--accent btn--sm" data-act="invite" data-n="${esc(s.name)}">${t("invite")}</button></div></div>
      <div class="sd-stats">
        <div class="sd-stat"><div class="n">${s.jobs}</div><div class="l">${t("sdJobs")}</div></div>
        <div class="sd-stat"><div class="n"><span class="stars">${stars(s.rating)}</span> ${s.rating.toFixed(1)}</div><div class="l">${t("sdRating")}</div></div>
        <div class="sd-stat"><div class="n" style="font-size:1.3rem">${esc(s.city)}</div><div class="l">${t("sdCity")}</div></div></div>
      <div class="block"><div class="block__title"><span class="num">01</span><h3>${t("sdHistory")}</h3></div>
        <table class="table histtable"><thead><tr><th>${t("thEvent")}</th><th>${t("thDate")}</th><th>${t("thPlace")}</th><th>${t("thWageH")}</th><th>${t("thRatingH")}</th></tr></thead><tbody>${hist}</tbody></table></div>
      <div class="block"><div class="block__title"><span class="num">02</span><h3>${t("sdReceived")}</h3></div>${recv}</div>`;
  }

  function vMeine() {
    const mine = DB.projects.filter((p) => p.team.some((m) => m.id === "s1"));
    const cards = mine.map((p) => {
      const me = p.team.find((m) => m.id === "s1");
      return `<article class="card" data-project="${p.id}">${thumb(p)}<div class="card__client">${esc(p.client)}</div><h3>${esc(p.name)}</h3>
        <div class="card__meta"><span>${esc(p.date)}</span><span>${esc(p.location)}</span><span style="margin-top:.5em">${esc(me.shift)} · ${esc(me.place)} · <b>${esc(me.wage)}</b></span></div>
        <div class="card__foot"><span class="pill ${pillCls(me.status)}">${st(me.status)}</span>
          ${me.status === "invited"
            ? `<span class="row-actions"><button class="btn btn--ghost btn--sm" data-act="decline" data-pid="${p.id}">${t("decline")}</button><button class="btn btn--accent btn--sm" data-act="accept" data-pid="${p.id}">${t("confirm")} →</button></span>`
            : `<span class="card__go">→</span>`}</div></article>`;
    }).join("");
    const inv = DB.jobBoard.filter((j) => j.invited).map(jobRow).join("") || `<p class="muted">${t("noInv")}</p>`;
    return `<div class="page-head"><p class="eyebrow">${t("meEye")} · ${esc(DB.stewards[0].name)}</p><h2>${t("meTitle")}</h2><p>${t("meSub")}</p></div>
      <div class="cards">${cards}</div><div class="section-label">${t("openInv")}</div>${inv}`;
  }
  function vJobs() { return `<div class="page-head"><p class="eyebrow">${t("jobsEye")}</p><h2>${t("jobsTitle")}</h2><p>${t("jobsSub")}</p></div>${DB.jobBoard.map(jobRow).join("")}`; }
  function jobRow(j) {
    return `<div class="jobrow"><div><h4>${esc(j.name)}</h4><div class="jobrow__meta">${esc(j.date)} · ${esc(j.location)} · ${esc(j.role)} · <b>${esc(j.wage)}</b></div></div>
      <span class="row-actions">${j.invited
        ? `<button class="btn btn--ghost btn--sm" data-act="decline" data-pid="${j.id}">${t("decline")}</button><button class="btn btn--accent btn--sm" data-act="accept" data-pid="${j.id}">${t("confirm")} →</button>`
        : `<button class="btn btn--accent btn--sm" data-act="apply" data-n="${esc(j.name)}">${t("apply")} →</button>`}</span></div>`;
  }

  function vHistory() {
    const rows = DB.history.map((h) => `<tr><td><div class="nm">${esc(h.project)}</div><div class="role-tag">${esc(h.client)}</div></td>
      <td>${esc(h.date)}</td><td>${esc(h.place)}</td><td class="wage">${esc(h.wage)}</td><td><span class="stars">${stars(h.rating)}</span></td></tr>`).join("");
    return `<div class="page-head"><p class="eyebrow">${t("histEye")}${state.role === "agency" ? " · " + esc(DB.stewards[0].name) : ""}</p><h2>${t("histTitle")}</h2><p>${t("histSub")}</p></div>
      <table class="table histtable"><thead><tr><th>${t("thEvent")}</th><th>${t("thDate")}</th><th>${t("thPlace")}</th><th>${t("thWageH")}</th><th>${t("thRatingH")}</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  function vChat() {
    const list = DB.chat[state.chan] || [];
    const msgs = list.map((m) => `<div class="msg ${m.me ? "me" : ""}"><div class="msg__who">${esc(m.who)} · ${esc(m.role)} · ${esc(m.time)}</div><div class="msg__bubble">${esc(m.text)}</div></div>`).join("");
    return `<div class="page-head"><p class="eyebrow">${t("chatEye")}</p><h2>${t("chatTitle")}</h2><p>${t("chatSub")}</p></div>
      <div class="chan-tabs"><button class="${state.chan === "official" ? "is-active" : ""}" data-chan="official">${t("chOfficial")}</button><button class="${state.chan === "casual" ? "is-active" : ""}" data-chan="casual">${t("chCasual")}</button></div>
      <div class="chat-wrap"><div class="chat-head">${state.chan === "official" ? t("chOfficial") : t("chCasual")} · 6 ${t("participants")}</div>
        <div class="chat-body" id="chat-body">${msgs}</div>
        <form class="chat-input" id="chat-form"><input id="chat-text" placeholder="${t("msgPh")}" autocomplete="off"/><button class="btn btn--accent btn--sm" type="submit">${t("send")}</button></form></div>`;
  }

  function vFeedback() {
    if (state.role === "agency") {
      const opts = DB.stewards.map((s) => `<option>${esc(s.name)}</option>`).join("");
      const given = DB.feedbackToSteward.map((f) => fbCard(f.from + " → " + DB.stewards[0].name, f.project, f.rating, f.text)).join("");
      return `<div class="page-head"><p class="eyebrow">${t("fbEye")}</p><h2>${t("fbTitle")}</h2><p>${t("fbSub")}</p></div>
        <div class="fb-grid"><div class="fb-col"><h3>${t("fbAgencyTitle")}</h3>
          <div class="fb-form"><select>${opts}</select>
            <div class="starpick" id="starpick">${Array.from({length:5},(_,i)=>`<span data-v="${i+1}">★</span>`).join("")}</div>
            <textarea placeholder="${t("fbComment")}"></textarea>
            <button class="btn btn--accent btn--sm" data-act="fbsubmit" style="margin-top:.6rem">${t("fbSubmit")}</button></div></div>
          <div class="fb-col"><h3>${t("fbAbout").replace(LANG==="fr"?"toi":LANG==="de"?"dich":"you", DB.stewards[0].name)}</h3>${given}</div></div>`;
    }
    const toMe = DB.feedbackToSteward.map((f) => fbCard(f.from, f.project, f.rating, f.text)).join("");
    const fromMe = DB.feedbackFromSteward.map((f) => fbCard(t("fbFrom"), f.project, f.rating, f.text)).join("");
    return `<div class="page-head"><p class="eyebrow">${t("fbEye")}</p><h2>${t("fbTitle")}</h2><p>${t("fbSub")}</p></div>
      <div class="fb-grid"><div class="fb-col"><h3>${t("fbAbout")}</h3>${toMe}</div>
        <div class="fb-col"><h3>${t("fbFrom")}</h3>${fromMe}<button class="btn btn--ghost btn--sm" data-act="givefb" style="margin-top:.6rem">${t("fbGive")}</button></div></div>`;
  }
  function fbCard(from, proj, rating, text) {
    return `<div class="fb-card"><div class="fb-card__top"><div><div class="fb-from">${esc(from)}</div><div class="fb-proj">${esc(proj)}</div></div><div class="stars">${stars(rating)}</div></div><div class="fb-text">„${esc(text)}"</div></div>`;
  }

  /* ---------- RENDER ---------- */
  function render() {
    renderNav();
    const map = { dashboard: vDashboard, cockpit: vCockpit, stewards: vStewards, stewardDetail: vStewardDetail, meine: vMeine, jobs: vJobs, history: vHistory, chat: vChat, feedback: vFeedback };
    view.innerHTML = (map[state.view] || vDashboard)();
    window.scrollTo(0, 0); bindView();
  }
  function bindView() {
    view.querySelectorAll("[data-project]").forEach((c) => c.addEventListener("click", () => { state.view = "cockpit"; state.projectId = c.dataset.project; render(); }));
    view.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { state.view = b.dataset.go; state.projectId = null; render(); }));
    view.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => handleAct(b.dataset.act, b.dataset.n, b.dataset.pid)));
    view.querySelectorAll("[data-chan]").forEach((b) => b.addEventListener("click", () => { state.chan = b.dataset.chan; render(); }));
    view.querySelectorAll("[data-steward]").forEach((r) => r.addEventListener("click", (e) => {
      if (e.target.closest("[data-act]")) return;
      state.view = "stewardDetail"; state.stewardId = r.dataset.steward; render();
    }));
    const sb = document.getElementById("crewSearch");
    if (sb) sb.addEventListener("input", () => {
      const q = sb.value.trim().toLowerCase(); let shown = 0;
      view.querySelectorAll("#crewTable tbody tr").forEach((tr) => {
        const m = (tr.dataset.search || "").includes(q); tr.style.display = m ? "" : "none"; if (m) shown++;
      });
      const em = document.getElementById("crewEmpty"); if (em) em.style.display = shown ? "none" : "";
    });
    const sp = document.getElementById("starpick");
    if (sp) sp.querySelectorAll("span").forEach((s) => s.addEventListener("click", () => {
      state.fbStars = +s.dataset.v; sp.querySelectorAll("span").forEach((x) => x.classList.toggle("on", +x.dataset.v <= state.fbStars));
    }));
    const form = document.getElementById("chat-form");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault(); const inp = document.getElementById("chat-text"); if (!inp.value.trim()) return;
      DB.chat[state.chan].push({ who: DB.stewards[0].name, role: "Steward", time: new Date().toTimeString().slice(0, 5), text: inp.value.trim(), me: true });
      render(); const b = document.getElementById("chat-body"); if (b) b.scrollTop = 1e6;
    });
  }
  function openJobModal() {
    const chks = DB.stewards.map((s) => `<label class="chk"><input type="checkbox" value="${s.id}"/> ${esc(s.name.split(" ")[0])}</label>`).join("");
    const ov = document.createElement("div");
    ov.className = "modal-overlay";
    ov.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
      <div class="modal__head"><p class="eyebrow">${t("njEye")}</p><h3>${t("njTitle")}</h3></div>
      <form id="njform" class="modal__body">
        <div class="form-grid">
          <div class="form-field full"><label>${t("njName")}</label><input name="name" required placeholder="Rolex Testimonee Dinner"/></div>
          <div class="form-field"><label>${t("njClient")}</label><input name="client" placeholder="Rolex"/></div>
          <div class="form-field"><label>${t("njDate")}</label><input name="date" placeholder="19–20 juin 2026"/></div>
          <div class="form-field full"><label>${t("njLoc")}</label><input name="location" placeholder="Schloss Bensberg, Bergisch Gladbach"/></div>
          <div class="form-field"><label>${t("njDress")}</label><input name="dress" placeholder="All Black"/></div>
          <div class="form-field"><label>${t("njCrew")}</label><input name="crew" type="number" min="1" value="8"/></div>
          <div class="form-field"><label>${t("njWage")}</label><input name="wage" placeholder="260 €"/></div>
        </div>
        <div class="form-field full" style="margin-top:1.2rem"><label>${t("njInvite")}</label><div class="invite-list">${chks}</div></div>
      </form>
      <div class="modal__foot"><button class="btn btn--ghost" data-close>${t("njCancel")}</button>
        <button class="btn btn--accent" id="njcreate">${t("njCreate")} <span class="arrow">→</span></button></div></div>`;
    document.body.appendChild(ov);
    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest("[data-close]")) close(); });
    ov.querySelector("#njcreate").addEventListener("click", () => {
      const f = ov.querySelector("#njform");
      const g = (k) => (f.elements[k] ? f.elements[k].value.trim() : "");
      if (!g("name")) { f.elements["name"].focus(); return; }
      const invited = [...ov.querySelectorAll(".invite-list input:checked")].map((c) => {
        const s = DB.stewards.find((x) => x.id === c.value);
        return { id: s.id, name: s.name, role: s.role, place: "—", shift: "—", breakT: "—", wage: g("wage") || "—", status: "invited" };
      });
      DB.projects.unshift({
        id: "p" + Date.now(), seed: 1 + Math.floor(Math.random() * 6), gallery: 0,
        name: g("name"), client: g("client") || "—", date: g("date") || "—", location: g("location") || "—",
        status: "planning", crewNeeded: +g("crew") || invited.length || 1, crewConfirmed: 0,
        dresscode: g("dress") || "—",
        logistics: { accommodation: "—", meeting: "—", transit: "—", parking: "—" },
        documents: [], team: invited, info: [],
      });
      close(); state.role = "agency"; state.view = "dashboard"; render(); toast(t("njCreated"));
    });
  }

  function confirmAssignment(pid, accept) {
    const p = DB.projects.find((x) => x.id === pid);
    if (p) {
      let m = p.team.find((x) => x.id === "s1");
      if (!m) { m = { id: "s1", name: DB.stewards[0].name, role: "Steward", place: "—", shift: "—", breakT: "—", wage: "—", status: "invited" }; p.team.push(m); }
      if (accept && m.status !== "confirmed") { m.status = "confirmed"; p.crewConfirmed = Math.min(p.crewNeeded, p.crewConfirmed + 1); }
      if (!accept) m.status = "declined";
    }
    const j = DB.jobBoard.find((x) => x.id === pid); if (j) j.invited = false;
    render(); toast(accept ? t("tConfirmed") : t("tDeclined"));
  }
  function handleAct(act, n, pid) {
    if (act === "newjob") return openJobModal();
    if (act === "accept") return confirmAssignment(pid, true);
    if (act === "decline") return confirmAssignment(pid, false);
    const map = { uploadDoc: t("tUp"), uploadInfo: t("tUp"), photo: t("tPhoto"), invite: t("tInv") + (n ? " — " + n : ""), apply: t("tApp") + (n ? " — " + n : ""), rate: t("rate") + (n ? " — " + n : ""), givefb: t("fbGive"), fbsubmit: t("tFb") };
    toast(map[act] || "Demo");
  }

  function closeNav() { nav.classList.remove("open"); const bd = document.getElementById("navBackdrop"); if (bd) bd.classList.remove("show"); }
  (function () {
    const mb = document.getElementById("menuBtn"), bd = document.getElementById("navBackdrop");
    if (mb) mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); if (bd) bd.classList.toggle("show", o); });
    if (bd) bd.addEventListener("click", closeNav);
  })();
})();
