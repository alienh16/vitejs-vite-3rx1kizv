import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./i18n/index.js";
import Task from "./Task";


const Home = ({ lista, onGoChickens, onGoCalendar, onGoFinanze, onGoSettings, onGoTask }) => {
  const { t } = useTranslation();
  return (
    <div style={{ padding: 20, paddingTop: 8, textAlign: "center", fontFamily: "monospace", position: "relative" }}>

<button
  type="button"
  onClick={onGoSettings}
  title={t("nav_impostazioni")}
  aria-label={t("nav_impostazioni")}
  style={{
    position: "absolute",
    top: 0,
    right: 12,
    width: 42,
    height: 42,
    border: "2px solid #000",
    background: "#e0e0e0",
    fontFamily: "monospace",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}
>
  ⚙️
</button>

      <div style={{ fontSize: 48 }}>🐔</div>

      <h1>{t("titolo_app")}</h1>
      <p>{t("sottotitolo_app")}</p>

      <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
  <button onClick={onGoChickens}>
  🐓 {t("nav_galline")} ({lista})
  </button>

  <button onClick={onGoCalendar}>
    📅 {t("nav_calendario")}
  </button>

  <button onClick={onGoFinanze}>
    💰 {t("nav_finanze")}
  </button>

  <button onClick={onGoTask}>
    ✅ {t("nav_task")}
  </button>
</div>

    </div>
  );
};


function Impostazioni({ settings, setSettings, onBack }) {
  const { t } = useTranslation();
  const card = {
    border: "2px solid #000",
    background: "var(--bg-panel)",
    boxShadow: "4px 4px 0 rgba(0,0,0,.18)",
    borderRadius: 10,
    overflow: "hidden"
  };

  const sectionTitle = {
    padding: "10px 12px",
    fontWeight: 900,
    textTransform: "uppercase",
    letterSpacing: ".6px",
    background: "var(--bg-title)",
    borderBottom: "2px solid var(--border-main)",
    fontSize: 12
  };

  const row = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    padding: "12px 12px",
    background: "var(--bg-soft)",
    borderBottom: "1px solid rgba(0,0,0,.12)"
  };

  const labelWrap = { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 };
  const strong = { fontSize: 14, lineHeight: 1.1, fontWeight: 900 };
  const small = { fontSize: 12, opacity: 0.75, lineHeight: 1.2 };

  const selectStyle = {
    border: "2px solid #000",
    background: "#e0e0e0",
    padding: "10px 38px 10px 10px",
    borderRadius: 8,
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "3px 3px 0 rgba(0,0,0,.18)",
    minWidth: 170,
    fontFamily: "monospace"
  };

  const toggleBox = {
    width: 56,
    height: 28,
    border: "2px solid #000",
    background: "#efefef",
    borderRadius: 6,
    position: "relative",
    boxShadow: "inset 2px 2px 0 rgba(0,0,0,.08)",
    cursor: "pointer",
    flex: "0 0 auto"
  };

  const knob = (on) => ({
    position: "absolute",
    top: 3,
    left: on ? 31 : 3,
    width: 18,
    height: 18,
    border: "2px solid #000",
    background: "#e0e0e0",
    borderRadius: 4,
    boxShadow: "2px 2px 0 rgba(0,0,0,.18)"
  });

  const topbar = {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 12px",
    background: "var(--bg-panel)",
    borderBottom: "2px solid #000"
  };

  const iconBtn = {
    width: 44,
    height: 44,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid var(--border-main)",
    background: settings.theme === "dark" ? "#2a2a2a" : "#e0e0e0",
    color: "var(--text-main)",
    boxShadow: "3px 3px 0 rgba(0,0,0,.18)",
    fontWeight: 900,
    cursor: "pointer",
    fontFamily: "monospace"
  };

  const title = {
    fontWeight: 900,
    letterSpacing: ".5px",
    textTransform: "uppercase",
    fontSize: 14,
    padding: "6px 10px",
    background: settings.theme === "dark" ? "#2a2a2a" : "#e0e0e0",
    border: "2px solid #000",
    boxShadow: "3px 3px 0 rgba(0,0,0,.18)",
    fontFamily: "monospace"
  };

  const content = { padding: "14px 12px 22px", display: "flex", flexDirection: "column", gap: 12 };

  const set = (patch) => setSettings((s) => ({ ...s, ...patch }));

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", minHeight: "100vh" }}>
      <div style={topbar}>
        <button type="button" onClick={onBack} style={iconBtn} aria-label={t("nav_torna_impostazioni")} title={t("nav_torna_impostazioni")}>
          ←
        </button>
        <div style={title}>{t("impostazioni_titolo")}</div>
        <div style={{ width: 44 }} />
      </div>

      <div style={content}>
        {/* FEEDBACK */}
        <div style={card}>
          <div style={sectionTitle}>{t("impostazioni_feedback")}</div>

          <div style={row}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_suono")}</span>
              <span style={small}>{t("impostazioni_suono_desc")}</span>
            </div>
            <div
              role="switch"
              aria-checked={settings.soundEnabled}
              onClick={() => set({ soundEnabled: !settings.soundEnabled })}
              style={toggleBox}
              {...{title: t("impostazioni_suono")}}
            >
              <div style={knob(settings.soundEnabled)} />
            </div>
          </div>

          <div style={row}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_vibrazione")}</span>
              <span style={small}>{t("impostazioni_vibrazione_desc")}</span>
            </div>
            <div
              role="switch"
              aria-checked={settings.vibrationEnabled}
              onClick={() => set({ vibrationEnabled: !settings.vibrationEnabled })}
              style={toggleBox}
              {...{title: t("impostazioni_vibrazione")}}
            >
              <div style={knob(settings.vibrationEnabled)} />
            </div>
          </div>

          <div style={{ ...row, borderBottom: 0 }}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_riduci_movimento")}</span>
              <span style={small}>{t("impostazioni_riduci_movimento_desc")}</span>
            </div>
            <div
              role="switch"
              aria-checked={settings.reduceMotion}
              onClick={() => set({ reduceMotion: !settings.reduceMotion })}
              style={toggleBox}
              {...{title: t("impostazioni_riduci_movimento")}}
            >
              <div style={knob(settings.reduceMotion)} />
            </div>
          </div>
        </div>

        {/* ASPETTO */}
        <div style={card}>
          <div style={sectionTitle}>{t("impostazioni_aspetto")}</div>

          <div style={row}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_tema")}</span>
              <span style={small}>{t("impostazioni_tema_desc")}</span>
            </div>
            <select
              value={settings.theme}
              onChange={(e) => set({ theme: e.target.value })}
              style={selectStyle}
            >
              <option value="system">{t("impostazioni_tema_sistema")}</option>
              <option value="light">{t("impostazioni_tema_chiaro")}</option>
              <option value="dark">{t("impostazioni_tema_scuro")}</option>
            </select>
          </div>

          <div style={{ ...row, borderBottom: 0 }}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_lingua")}</span>
              <span style={small}>{t("impostazioni_lingua_desc")}</span>
            </div>
            <select
              value={settings.language}
              onChange={(e) => set({ language: e.target.value })}
              style={selectStyle}
            >
              <option value="it">Italiano</option>
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>

        {/* CALENDARIO */}
        <div style={card}>
          <div style={sectionTitle}>{t("impostazioni_calendario")}</div>

          <div style={row}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_primo_giorno")}</span>
              <span style={small}>{t("impostazioni_primo_giorno_desc")}</span>
            </div>
            <select
              value={settings.weekStart}
              onChange={(e) => set({ weekStart: e.target.value })}
              style={selectStyle}
            >
              <option value="monday">{t("impostazioni_lunedi")}</option>
              <option value="sunday">{t("impostazioni_domenica")}</option>
            </select>
          </div>

          <div style={{ ...row, borderBottom: 0 }}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_formato_data")}</span>
              <span style={small}>{t("impostazioni_formato_data_desc")}</span>
            </div>
            <select
              value={settings.dateFormat}
              onChange={(e) => set({ dateFormat: e.target.value })}
              style={selectStyle}
            >
              <option value="ddmmyyyy">GG/MM/AAAA</option>
              <option value="mmddyyyy">MM/GG/AAAA</option>
              <option value="yyyymmdd">AAAA-MM-GG</option>
            </select>
          </div>
        </div>

        {/* DATI */}
        <div style={{ ...card, opacity: 0.55, filter: "grayscale(.2)" }} aria-disabled="true">
          <div style={sectionTitle}>{t("impostazioni_dati")}</div>
          <div style={{ ...row, borderBottom: 0 }}>
            <div style={labelWrap}>
              <span style={strong}>{t("impostazioni_backup")}</span>
              <span style={small}>{t("impostazioni_backup_desc")}</span>
            </div>
            <span style={{ border: "2px solid #000", background: "#e0e0e0", padding: "6px 10px", borderRadius: 999, fontWeight: 900 }}>
              {t("impostazioni_in_arrivo")}
            </span>
          </div>
        </div>

        {/* INFO */}
        <div
          style={{
            padding: 12,
            border: "2px solid #000",
            background: settings.theme === "dark" ? "#2a2a2a" : "#e0e0e0",
            boxShadow: "4px 4px 0 rgba(0,0,0,.18)",
            borderRadius: 10,
            fontSize: 12,
            opacity: 0.85,
            lineHeight: 1.35,
            fontFamily: "monospace"
          }}
        >
          <div style={{ fontWeight: 900, textTransform: "uppercase", letterSpacing: ".6px", marginBottom: 6 }}>
            {t("impostazioni_info")}
          </div>
          <div> Archivio Galline
                V 1.0

               Creato da AlienH16 progetto di BorgataCostaLab ©2026

               Contatti: galline@gmail.com

               Privacy:
               L’app non raccoglie né condivide dati personali.
               Tutti i dati restano sul dispositivo.

               Licenza:
               Tutti i diritti riservati.
               Le uova contano, le galline di più. </div>
        </div>
      </div>
    </div>
  );
}






function App() {
  const { t, i18n } = useTranslation();
  const [pagina, setPagina] = useState("home");
  const [settings, setSettings] = useState(() => {
    try {
      const raw = localStorage.getItem("settings");
      return raw
        ? JSON.parse(raw)
        : {
            soundEnabled: true,
            vibrationEnabled: true,
            reduceMotion: false,
            theme: "system",
            language: "it",
            weekStart: "monday",
            dateFormat: "ddmmyyyy"
          };
    } catch {
      return {
        soundEnabled: true,
        vibrationEnabled: true,
        reduceMotion: false,
        theme: "system",
        language: "it",
        weekStart: "monday",
        dateFormat: "ddmmyyyy"
      };
    }
  });
  
  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
    i18n.changeLanguage(settings.language);
  }, [settings]);
  
  useEffect(() => {
    const isDark =
      settings.theme === "dark" ||
      (settings.theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
  
    document.body.style.background = isDark ? "#1e1e1e" : "#cfcfcf";
    document.body.style.color = isDark ? "#f5f5f5" : "#000";
  
    document.body.dataset.theme = isDark ? "dark" : "light";
  }, [settings.theme]);
  
  
  const [giornoSelezionato, setGiornoSelezionato] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [galline, setGalline] = useState(() => {
    try {
      const salvate = localStorage.getItem("galline");
      return salvate
        ? JSON.parse(salvate)
        : [
            {
              id: 1,
              codice: "",
              nome: "Cocò",
              stato: "attiva",
              razza: "Livornese",
              peso: "",
              sesso: "femmina",
              nascita: "2022-04-10",
              arrivo: "",
              colore: "#ffd54f",
              foto: "",
              note: "",
              tags: [],
              eventi: []

            },
            {
              id: 2,
              codice: "",
              nome: "Chanel",
              stato: "attiva",
              razza: "Padovana",
              peso: "",
              sesso: "femmina",
              nascita: "2021-09-02",
              arrivo: "",
              colore: "#f8bbd0",
              tags: [],
              foto: "",
              note: "",
              eventi: []

            },
            {
              id: 3,
              codice: "",
              nome: "Lina",
              stato: "attiva",
              razza: "Isa Brown",
              peso: "",
              sesso: "femmina",
              nascita: "2023-02-15",
              arrivo: "",
              colore: "#c8e6c9",
              foto: "",
              tags: [],
              note: "",
              eventi: []

            }
          ];
    } catch (e) {
      localStorage.removeItem("galline");
      return [
        {
          id: 1,
          codice: "",
          nome: "Cocò",
          razza: "Livornese",
          peso: "",
          sesso: "femmina",
          nascita: "2022-04-10",
          colore: "#ffd54f",
          foto: "",
          tags: [],
          note: "",
          eventi: []

        }
      ];
    }
  });
            

  const [gallinaAttiva, setGallinaAttiva] = useState(null);

  const [nuovaGallina, setNuovaGallina] = useState(false);
 
  const [inModifica, setInModifica] = useState(false);
  const [snapshotGallina, setSnapshotGallina] = useState(null);
  const [tagNuovo, setTagNuovo] = useState("");
  const [mostraFiltri, setMostraFiltri] = useState(false);
  const [filtroStato, setFiltroStato] = useState(null);
  const [filtroSesso, setFiltroSesso] = useState(null);
  const [filtriTagMultipli, setFiltriTagMultipli] = useState([]);
  const [ordinamento, setOrdinamento] = useState("");
  const [eventoData, setEventoData] = useState(() => new Date().toISOString().slice(0, 10));
  const [eventoTesto, setEventoTesto] = useState("");


  const TAG_PREDEFINITI = [
    t("tag_docile"),
    t("tag_timida"),
    t("tag_dominante"),
    t("tag_aggressiva"),
    t("tag_curiosa"),
    t("tag_chioccia"),
    t("tag_buona_ovaiola"),
    t("tag_mangiona"),
    t("tag_schizzinosa"),
    t("tag_sana"),
    t("tag_da_controllare")
  ];
  
  const [backupGallina, setBackupGallina] = useState(null);
  const [backupGalline, setBackupGalline] = useState(null);
  const [backupIdAttiva, setBackupIdAttiva] = useState(null);
  
  const [mostraConfermaUscita, setMostraConfermaUscita] = useState(false);
  const [destinazioneUscita, setDestinazioneUscita] = useState(null);
  

  const [mostraConfermaElimina, setMostraConfermaElimina] = useState(false);

  const [alertFoto, setAlertFoto] = useState(false);


  const [uova, setUova] = useState(() => {
    const datiSalvati = localStorage.getItem("uova");
    return datiSalvati ? JSON.parse(datiSalvati) : {};
  });

  useEffect(() => {
    // migrazione: se esiste pesoKg, copialo in peso (solo se peso è vuoto)
    const migrate = galline.map((g) => {
      if (g && (g.peso === "" || g.peso === undefined || g.peso === null) && g.pesoKg !== undefined) {
        return { ...g, peso: g.pesoKg, pesoKg: undefined };
      }
      return g;
    });
  
    // aggiorna solo se qualcosa è cambiato davvero
    const changed = migrate.some((g, i) => {
      const oldG = galline[i];
      return (oldG?.peso !== g?.peso) || (oldG?.pesoKg !== g?.pesoKg);
    });
  
    if (changed) setGalline(migrate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  

  useEffect(() => {
    localStorage.setItem("galline", JSON.stringify(galline));
  }, [galline]);
  
  function aggiornaGallina(campo, valore) {
    setGalline(
      galline.map((g) =>
        g.id === gallinaAttiva.id
          ? { ...g, [campo]: valore }
          : g
      )
    );
  
    setGallinaAttiva({
      ...gallinaAttiva,
      [campo]: valore
    });
  }
 
  function aggiungiEvento() {
    if (!gallinaAttiva) return;
  
    const testoPulito = (eventoTesto || "").trim();
    if (!testoPulito) return;
  
    const data = eventoData || new Date().toISOString().slice(0, 10);
  
    const nuovoEvento = {
      id: Date.now().toString(),
      data,
      testo: testoPulito,
      tipo: "manuale"
    };
  
    const eventiAttuali = Array.isArray(gallinaAttiva.eventi) ? gallinaAttiva.eventi : [];
    const aggiornati = [nuovoEvento, ...eventiAttuali];
  
    aggiornaGallina("eventi", aggiornati);
  
    // reset testo, data resta com'è (oggi di default)
    setEventoTesto("");
  }
  
  function eliminaEvento(eventoId) {
    if (!gallinaAttiva) return;
  
    const eventiAttuali = Array.isArray(gallinaAttiva.eventi) ? gallinaAttiva.eventi : [];
    const aggiornati = eventiAttuali.filter((ev) => ev.id !== eventoId);
  
    aggiornaGallina("eventi", aggiornati);
  }
  
  function aggiungiTagAllaGallina(tag) {
    if (!gallinaAttiva) return;
  
    const pulito = (tag || "").trim().toLowerCase();
    if (!pulito) return;
  
    const attuali = Array.isArray(gallinaAttiva.tags) ? gallinaAttiva.tags : [];
    if (attuali.includes(pulito)) return;
  
    aggiornaGallina("tags", [...attuali, pulito]);
  }
  
  function rimuoviTagDallaGallina(tag) {
    if (!gallinaAttiva) return;
  
    const attuali = Array.isArray(gallinaAttiva.tags) ? gallinaAttiva.tags : [];
    aggiornaGallina("tags", attuali.filter((t) => t !== tag));
  }
  

  function eliminaGallina() {
    if (!gallinaAttiva) return;
    setMostraConfermaElimina(true);
  }
  
  

  useEffect(() => {
    localStorage.setItem("uova", JSON.stringify(uova));
  }, [uova]);
    
  function calcolaEta(dataNascita) {
    if (!dataNascita) return "—";
  
    const nascita = new Date(dataNascita);
    const oggi = new Date();
  
    let anni = oggi.getFullYear() - nascita.getFullYear();
    let mesi = oggi.getMonth() - nascita.getMonth();
  
    if (oggi.getDate() < nascita.getDate()) {
      mesi--;
    }
  
    if (mesi < 0) {
      anni--;
      mesi += 12;
    }
  
    return `${anni} ${t("anni")} (${mesi} ${t("mesi")})`;
  }
  
  const tuttiITag = Array.from(new Set([
    ...TAG_PREDEFINITI,
    ...galline.flatMap((g) => Array.isArray(g.tags) ? g.tags : [])
  ])).sort((a, b) => a.localeCompare(b));

  const gallineFiltrate = galline.filter((g) => {
    // filtro Stato
    if (filtroStato && g.stato !== filtroStato) {
      return false;
    }
  
    // filtro Sesso
    if (filtroSesso && g.sesso !== filtroSesso) {
     return false;
    }

// filtro Tag multipli (AND)
if (filtriTagMultipli.length > 0) {
  if (!Array.isArray(g.tags)) return false;

  const haTutti = filtriTagMultipli.every(tag =>
    g.tags.includes(tag)
  );

  if (!haTutti) return false;
}

    return true;
  });

  const gallineOrdinate = [...gallineFiltrate].sort((a, b) => {
    switch (ordinamento) {
      case "nome-az":
        return (a.nome || "").localeCompare(b.nome || "");
  
      case "nome-za":
        return (b.nome || "").localeCompare(a.nome || "");
  
      case "eta-giovane":
        return new Date(b.nascita || 0) - new Date(a.nascita || 0);
  
      case "eta-anziana":
        return new Date(a.nascita || 0) - new Date(b.nascita || 0);
  
      case "peso-max":
        return Number(b.peso || 0) - Number(a.peso || 0);
  
      case "peso-min":
        return Number(a.peso || 0) - Number(b.peso || 0);
  
      case "ultima":
        return b.id - a.id;
  
      case "prima":
        return a.id - b.id;
  
      default:
        return 0;
    }
  });

  function formatData(yyyy_mm_dd) {
    if (!yyyy_mm_dd) return "—";
    const parts = String(yyyy_mm_dd).split("-");
    if (parts.length !== 3) return yyyy_mm_dd;
    const [y, m, d] = parts;
    switch (settings.dateFormat) {
      case "mmddyyyy": return `${m}/${d}/${y}`;
      case "yyyymmdd": return `${y}-${m}-${d}`;
      default: return `${d}/${m}/${y}`;
    }
  }

  function giorniDelMese(anno, mese) {
    return new Date(anno, mese + 1, 0).getDate();
  }

  function formatoData(anno, mese, giorno) {
    return `${anno}-${String(mese + 1).padStart(2, "0")}-${String(giorno).padStart(2, "0")}`;
  }

  function creaEventiAutomatici(prima, dopo) {
    if (!prima || !dopo) return [];
  
    const now = new Date();
    const dataOggi = formatoData(now.getFullYear(), now.getMonth(), now.getDate());
  
    const norm = (v) => (v ?? "").toString().trim();
  
    const sameArray = (a, b) => {
      const aa = Array.isArray(a) ? [...a].map(norm).filter(Boolean).sort() : [];
      const bb = Array.isArray(b) ? [...b].map(norm).filter(Boolean).sort() : [];
      return aa.join("||") === bb.join("||");
    };
  
    const campi = [
      { key: "nome", label: t("eventi_auto_nome") },
      { key: "codice", label: t("eventi_auto_id") },
      { key: "stato", label: t("eventi_auto_stato") },
      { key: "sesso", label: t("eventi_auto_sesso") },
      { key: "razza", label: t("eventi_auto_razza") },
      { key: "peso", label: t("eventi_auto_peso") },
      { key: "ultimaDeposizione", label: t("eventi_auto_ultima_deposizione") },
      { key: "arrivo", label: t("eventi_auto_arrivo") },
      { key: "nascita", label: t("eventi_auto_nascita") }
    ];
  
    const eventi = [];
  
    // campi "semplici"
    for (const c of campi) {
      const da = norm(prima[c.key]);
      const a = norm(dopo[c.key]);
      if (da !== a) {
        eventi.push({
          id: Date.now().toString() + Math.random().toString(16).slice(2),
          data: dataOggi,
          tipo: "auto",
          testo: `${c.label}: "${da || "—"}" → "${a || "—"}"`
        });
      }
    }
  
    // TAG
    if (!sameArray(prima.tags, dopo.tags)) {
      const da = (Array.isArray(prima.tags) ? prima.tags : []).join(", ") || "—";
      const a = (Array.isArray(dopo.tags) ? dopo.tags : []).join(", ") || "—";
      eventi.push({
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        data: dataOggi,
        tipo: "auto",
        testo: `${t("eventi_auto_etichette")}: "${da}" → "${a}"`
      });
    }
  
    // FOTO (non logghiamo l'intero base64, solo stato)
    const avevaFoto = !!norm(prima.foto);
    const haFoto = !!norm(dopo.foto);
    if (avevaFoto !== haFoto) {
      eventi.push({
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        data: dataOggi,
        tipo: "auto",
        testo: haFoto ? t("eventi_auto_foto_aggiunta") : t("eventi_auto_foto_rimossa")
      });
    }
  
    return eventi;

  }
  
  function testoPerSfondo(hex) {
    if (!hex || typeof hex !== "string") return "var(--text-main)";
  
    // accetta solo #rrggbb
    const h = hex.trim();
    if (!/^#([0-9a-fA-F]{6})$/.test(h)) return "var(--text-main)";
  
    const r = parseInt(h.slice(1, 3), 16);
    const g = parseInt(h.slice(3, 5), 16);
    const b = parseInt(h.slice(5, 7), 16);
  
    // luminanza percepita (0..255)
    const luminanza = 0.299 * r + 0.587 * g + 0.114 * b;
  
    // se lo sfondo è chiaro → testo nero, se è scuro → testo bianco
    return luminanza > 160 ? "#000" : "#fff";
  }
  

  const MESI_IT = t("calendario_mesi", { returnObjects: true });


  function comprimiImmagine(file, maxSize = 512, quality = 0.75) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
  
      img.onload = () => {
        let width = img.width;
        let height = img.height;
  
        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
  
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
  
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
  
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
  
        URL.revokeObjectURL(url);
        resolve(dataUrl);
      };
  
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Impossibile caricare immagine"));
      };
  
      img.src = url;
    });
  }
  

  return (
    <div style={{ padding: 20, fontFamily: "monospace" }}>
      {pagina === "home" && (
        <Home
          lista={galline.length}
          onGoChickens={() => setPagina("lista")}
          onGoCalendar={() => setPagina("calendario")}
          onGoFinanze={() => setPagina("finanze")}
          onGoSettings={() => setPagina("impostazioni")}
          onGoTask={() => setPagina("task")}
        />
      )}

{pagina === "impostazioni" && (
  <Impostazioni
    settings={settings}
    setSettings={setSettings}
    onBack={() => setPagina("home")}
  />
)}

      {pagina === "lista" && (
        <>
          
          <button onClick={() => setPagina("home")}>{t("nav_torna_home")}</button>
          
          <h1>🐔 {t("lista_galline_titolo")}</h1>

          
  


          <button
  onClick={() => {
    const nuova = {
      id: Date.now(),
      codice: "",
      nome: "",
      stato: "attiva",
      sesso: "femmina",
      razza: "",
      nascita: "",
      arrivo: "",
      ultimaDeposizione: "",
      peso: "",
      tags: [],
      colore: "#ffffff",
      foto: "",
      note: "",
      eventi: []
    };
    

    setGallinaAttiva(nuova);
    setNuovaGallina(true);
    setInModifica(true);
    setPagina("scheda");
  }}
>
  ➕ Aggiungi gallina
</button>



<div style={{ margin: "10px 0" }}>
  
<select
  value={ordinamento}
  onChange={(e) => setOrdinamento(e.target.value)}
  style={{
    border: "2px solid black",
    padding: "6px",
    fontFamily: "monospace",
    cursor: "pointer"
  }}
>
  <option value="">{t("gallina_ordina")}</option>
  <option value="nome-az">{t("gallina_ordina_nome_az")}</option>
  <option value="nome-za">{t("gallina_ordina_nome_za")}</option>
  <option value="eta-giovane">{t("gallina_ordina_giovane")}</option>
  <option value="eta-anziana">{t("gallina_ordina_anziana")}</option>
  <option value="peso-max">{t("gallina_ordina_pesante")}</option>
  <option value="peso-min">{t("gallina_ordina_leggera")}</option>
  <option value="ultima">{t("gallina_ordina_ultima")}</option>
  <option value="prima">{t("gallina_ordina_prima")}</option>
</select>

</div>

<div style={{ margin: "10px 0", display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
         
          <button
  type="button"
  onClick={() => setMostraFiltri((v) => !v)}
>
  🎛️ Filtri
</button>
</div>

{mostraFiltri && (
  <div
    style={{
      border: "2px solid black",
      padding: "10px",
      marginBottom: "10px",
      backgroundColor: "#f5f5f5",
      fontFamily: "monospace"
    }}
  >
    <strong>{t("gallina_filtri_titolo")}</strong>

    <div style={{ marginTop: 8 }}>
  <strong>{t("gallina_filtro_stato")}</strong>
  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
    {[
      { value: "attiva", label: t("gallina_stato_attiva") },
      { value: "in muta", label: t("gallina_stato_muta") },
      { value: "non ovaiola", label: t("gallina_stato_non_ovaiola") },
      { value: "deceduta", label: t("gallina_stato_deceduta") }
    ].map(({ value: s, label }) => (
      <button
        key={s}
        type="button"
        onClick={() =>
          setFiltroStato((prev) => (prev === s ? null : s))
        }
        style={{
          border: "2px solid black",
          padding: "4px 8px",
          backgroundColor:
            filtroStato === s ? "#ffd54f" : "#e0e0e0",
          fontFamily: "monospace",
          cursor: "pointer"
        }}
      >
        {label}
      </button>
    ))}
  </div>
</div>

<strong style={{ marginTop: 12, display: "block" }}>Sesso:</strong>

<div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap: "wrap" }}>
  {["femmina", "maschio"].map((s) => (
    <button
      key={s}
      type="button"
      onClick={() =>
        setFiltroSesso((prev) => (prev === s ? null : s))
      }
      style={{
        border: "2px solid black",
        padding: "4px 8px",
        backgroundColor:
          filtroSesso === s ? "#ffd54f" : "#e0e0e0",
        fontFamily: "monospace",
        cursor: "pointer"
      }}
    >
      {s}
    </button>
  ))}
</div>

<strong style={{ marginTop: 12, display: "block"}}>Tag:</strong>

    <div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap: "wrap" }}>
      <button
        type="button"
        onClick={() => setFiltriTagMultipli([])}
        style={{
          border: "2px solid black",
          padding: "4px 8px",
          cursor: "pointer",
          backgroundColor: filtriTagMultipli.length === 0 ? "#ffd54f" : "#e0e0e0"
        }}
      >
        Tutte
      </button>

      {tuttiITag.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() =>
            setFiltriTagMultipli((prev) =>
              prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
            )
          }
          style={{
            border: "2px solid black",
            padding: "4px 8px",
            cursor: "pointer",
            backgroundColor: filtriTagMultipli.includes(t) ? "#ffd54f" : "#e0e0e0"
          }}
        >
          {t}
        </button>
      ))}
    </div>

    <button
      type="button"
      onClick={() => {
        setFiltroStato(null);
        setFiltroSesso(null);
        setFiltriTagMultipli([]);
      }}
      style={{ marginTop: 12, border: "2px solid black", padding: "4px 10px", fontFamily: "monospace", cursor: "pointer" }}
    >
      🔄 Azzera filtri
    </button>
  </div>
)}       



          {gallineOrdinate.map((g) => (
            <div
              key={g.id}
              onClick={() => {
                setGallinaAttiva(g);
                setEventoData(new Date().toISOString().slice(0, 10));
                setPagina("scheda");
              }}
              style={{
                cursor: "pointer",
                backgroundColor: g.colore || "var(--bg-card)",
                color: testoPerSfondo(g.colore),
                padding: 6,
                marginTop: 4,
                border: "2px solid var(--border-main)"
              }}
              
            >
            

            <div style={{ display: "flex", alignItems: "center" }}>
  <span>• {g.nome}</span>

  {Array.isArray(g.tags) && g.tags.length > 0 && (
    <div
      style={{
        display: "flex",
        gap: "6px",
        marginLeft: "auto"
      }}
    >
      {g.tags.slice(0, 2).map((t) => (
        <span
          key={t}
          style={{
            border: "2px solid black",
            padding: "1px 6px",
            backgroundColor: "#e0e0e0",
            fontSize: 12
          }}
        >
          {t}
        </span>
      ))}
      {g.tags.length > 2 && (
        <span style={{ fontSize: 12 }}>+{g.tags.length - 2}</span>
      )}
    </div>
  )}
</div>



            </div>
          ))}

          <button onClick={() => setPagina("home")}>{t("nav_torna_home")}</button>
        </>
      )}
{pagina === "calendario" && (
  <>

<button onClick={() => setPagina("home")}>{t("nav_torna_home")}</button>

    <h1>📅 {t("calendario_titolo")}</h1>

    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
      <input
        type="month"
        value={giornoSelezionato.slice(0, 7)}
        onChange={(e) =>
          setGiornoSelezionato(e.target.value + "-01")
        }
      />
      <button
        type="button"
        onClick={() => setGiornoSelezionato(new Date().toISOString().slice(0, 10))}
        style={{ border: "2px solid black", padding: "4px 10px", fontFamily: "monospace", cursor: "pointer" }}
      >
        {t("calendario_oggi_btn")}
      </button>
    </div>

<div
  style={{
    marginTop: 20,
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "8px"
  }}
>
  {/* Intestazioni giorni */}
  {(settings.weekStart === "sunday"
    ? t("calendario_giorni_domenica_prima", { returnObjects: true })
    : t("calendario_giorni", { returnObjects: true })
  ).map((g) => (
    <div key={g} style={{ textAlign: "center", fontWeight: 900, fontSize: 12, fontFamily: "monospace", padding: "4px 0" }}>
      {g}
    </div>
  ))}

  {/* Celle vuote per allineare il primo giorno */}
  {(() => {
    const primoGiorno = new Date(
      new Date(giornoSelezionato).getFullYear(),
      new Date(giornoSelezionato).getMonth(),
      1
    ).getDay(); // 0=domenica, 1=lunedì, ...
    const offset = settings.weekStart === "sunday"
      ? primoGiorno
      : (primoGiorno === 0 ? 6 : primoGiorno - 1);
    return Array.from({ length: offset }).map((_, i) => (
      <div key={"empty-" + i} />
    ));
  })()}

      {Array.from({
        length: giorniDelMese(
          new Date(giornoSelezionato).getFullYear(),
          new Date(giornoSelezionato).getMonth()
        )
      }).map((_, index) => {
        const data = formatoData(
          new Date(giornoSelezionato).getFullYear(),
          new Date(giornoSelezionato).getMonth(),
          index + 1
        );

        return (
          <div
            key={data}
            style={{
              border: "2px solid var(--border-main)",
              padding: "6px",
              minHeight: "80px",
              backgroundColor: uova[data] ? "var(--accent-soft)" : "var(--bg-panel)",
              color: "var(--text-main)",
              fontFamily: "monospace"
            }}         
          >
            <div style={{ fontSize: "12px", marginBottom: "4px" }}>
              {index + 1}
            </div>
        
            <input
              type="number"
              min="0"
              value={uova[data] || ""}
              onChange={(e) =>
                setUova({
                  ...uova,
                  [data]: Number(e.target.value)
                })
              }
              style={{
                width: "100%",
                fontSize: "16px",
                textAlign: "center"
              }}
            />
        
            <div style={{ textAlign: "center", marginTop: "4px" }}>
              🥚
            </div>
          </div>
        );       
              
      })}
    </div>

    <div
  style={{
    marginTop: "20px",
    padding: "12px",
    border: "4px solid var(--border-main)",
    backgroundColor: "var(--bg-panel)",
    color: "var(--text-main)",
    fontFamily: "monospace",
    maxWidth: "300px"
  }}
>

  <div style={{ marginBottom: "8px" }}>
    🥚 <strong>{t("calendario_totale")}</strong>
  </div>

  <div style={{ fontSize: "24px", marginBottom: "12px" }}>
    {Object.entries(uova)
      .filter(([d]) => d.startsWith(giornoSelezionato.slice(0, 7)))
      .reduce((sum, [, v]) => sum + v, 0)}
  </div>

  <div style={{ marginBottom: "4px" }}>
    📊 <strong>{t("calendario_media")}</strong>
  </div>

  <div style={{ fontSize: "18px" }}>
    {(() => {
      const giorni = Object.entries(uova).filter(([d]) =>
        d.startsWith(giornoSelezionato.slice(0, 7))
      );
      if (giorni.length === 0) return 0;
      return (
        giorni.reduce((sum, [, v]) => sum + v, 0) / giorni.length
      ).toFixed(1);
    })()}
  </div>
</div>

    <button onClick={() => setPagina("home")}>{t("nav_torna_home")}</button>
  </>
)}

      {pagina === "scheda" && gallinaAttiva && (
        <>
      
      <button
  onClick={() => {
    if (inModifica) {
      setDestinazioneUscita("lista");
      setMostraConfermaUscita(true);
      return;
    }

    if (nuovaGallina) {
      setGallinaAttiva(null);
      setNuovaGallina(false);
      setInModifica(false);
    }

    setPagina("lista");
  }}
>
  ← lista
</button>


      <>
  <h1>🐔 {t("scheda_titolo")}</h1>

  {!inModifica ? (
  
  <button
  onClick={() => {
    setBackupGalline(JSON.stringify(galline));
    setBackupIdAttiva(gallinaAttiva?.id ?? null);
    setInModifica(true);
    setSnapshotGallina(structuredClone(gallinaAttiva || {}));
  }}
>
  ✏️ Modifica
</button>



) : (
  <button
  onClick={() => {
    // 1) crea eventi automatici confrontando PRIMA vs DOPO
    const prima = snapshotGallina || null;
const nuoviEventi = creaEventiAutomatici(prima, gallinaAttiva);

    // 2) aggiunge gli eventi allo storico della gallina
    const gallinaConEventi = {
      ...gallinaAttiva,
      eventi: [
        ...(Array.isArray(gallinaAttiva.eventi) ? gallinaAttiva.eventi : []),
        ...nuoviEventi
      ]
    };
    

    // 3) aggiorna la lista galline
    if (nuovaGallina) {
      setGalline([...galline, gallinaConEventi]);
      setNuovaGallina(false);
    } else {
      setGalline(galline.map((g) => (g.id === gallinaConEventi.id ? gallinaConEventi : g)));
    }

    // 4) aggiorna anche la scheda aperta
    setGallinaAttiva(gallinaConEventi);

    // 5) pulizia backup (OK farla qui: hai salvato davvero)
    setBackupGalline(null);
    setBackupIdAttiva(null);
    setSnapshotGallina("");

    // 6) esci dalla modifica
    setInModifica(false);
  }}
>
  💾 Salva
</button>


)}


<button
  onClick={eliminaGallina}
  style={{ marginLeft: 10 }}
>
  🗑 Elimina gallina
</button>


<div
  style={{
    display: "flex",
    gap: "20px",
    maxWidth: "650px",
    padding: "12px",
    backgroundColor: inModifica ? "var(--bg-panel)" : "transparent"
  }}
>


  {/* COLONNA SINISTRA: INFO + FOTO */}
  <div
    style={{
      flex: 1,
      border: "2px solid black",
      padding: "12px",
      backgroundColor: gallinaAttiva.colore,
      color: "#000",
    }}
  >
    <p>
  <strong>{t("scheda_nome")}</strong>{" "}
  {inModifica ? (
    <input
      value={gallinaAttiva.nome}
      onChange={(e) => aggiornaGallina("nome", e.target.value)}
    />
  ) : (
    gallinaAttiva.nome
  )}
</p>

<p>
  <strong>{t("scheda_id")}</strong>{" "}
  {inModifica ? (
    <input
      value={gallinaAttiva.codice || ""}
      placeholder={t("scheda_id_placeholder")}
      onChange={(e) => aggiornaGallina("codice", e.target.value)}
    />
  ) : (
    gallinaAttiva.codice || "—"
  )}
</p>

<p style={{ display: "flex", alignItems: "center", gap: "8px" }}>
  <strong>{t("gallina_filtro_stato")}</strong>


{!inModifica ? (
  <span
  style={{
    marginTop: "6px",
    padding: "4px 8px",
    display: "inline-block",
    border: "2px solid black",
    fontFamily: "monospace",
    backgroundColor: "#ffd54f",
    textAlign: "left"
  }}
>
  {(() => {
    const mappa = {
      attiva: `🟢 ${t("gallina_stato_attiva")}`,
      "in muta": `🟡 ${t("gallina_stato_muta")}`,
      "non ovaiola": `🔴 ${t("gallina_stato_non_ovaiola")}`,
      deceduta: `⚫ ${t("gallina_stato_deceduta")}`
    };
    return mappa[gallinaAttiva?.stato] || "—";
  })()}
</span>

) : (
  <span style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
    {[
      { key: "attiva", label: `🟢 ${t("gallina_stato_attiva")}` },
      { key: "in muta", label: `🟡 ${t("gallina_stato_muta")}` },
      { key: "non ovaiola", label: `🔴 ${t("gallina_stato_non_ovaiola")}` },
      { key: "deceduta", label: `⚫ ${t("gallina_stato_deceduta")}` }
    ].map((s) => (
      <button
        key={s.key}
        type="button"
        onClick={() => aggiornaGallina("stato", s.key)}
        style={{
          padding: "4px 8px",
          border: "2px solid black",
          fontFamily: "monospace",
          cursor: "pointer",
          color: "#000",
          backgroundColor:
            gallinaAttiva.stato === s.key ? "#ffd54f" : "#e0e0e0"
        }}
      >
        {s.label}
      </button>
    ))}
  </span>
)}
</p>




<p>
  <strong>{t("gallina_filtro_sesso")}</strong>{" "}
  {inModifica ? (
    <select
      value={gallinaAttiva.sesso}
      onChange={(e) => aggiornaGallina("sesso", e.target.value)}
    >
      <option value="femmina">{t("gallina_sesso_femmina")}</option>
      <option value="maschio">{t("gallina_sesso_maschio")}</option>
    </select>
  ) : (
    gallinaAttiva.sesso || "—"
  )}
</p>


    <p>
  <strong>{t("scheda_razza")}</strong>{" "}
  {inModifica ? (
    <input
      value={gallinaAttiva.razza}
      onChange={(e) => aggiornaGallina("razza", e.target.value)}
    />
  ) : (
    gallinaAttiva.razza || "—"
  )}
</p>

<p>
      <strong>{t("scheda_eta")}</strong> {calcolaEta(gallinaAttiva.nascita)}
    </p>
    
    <p>
  <strong>{t("scheda_peso")}</strong>{" "}
  {inModifica ? (
    <input
      type="number"
      step="0.1"
      min="0"
      value={gallinaAttiva.peso}
      onChange={(e) => aggiornaGallina("peso", e.target.value)}
      style={{ width: "80px" }}
    />
  ) : gallinaAttiva.peso ? (
    `${gallinaAttiva.peso} kg`
  ) : (
    "—"
  )}
</p>

<p>
  <strong>{t("scheda_ultima_deposizione")}</strong>{" "}
  {inModifica ? (
    <input
      type="date"
      value={gallinaAttiva.ultimaDeposizione || ""}
      onChange={(e) => aggiornaGallina("ultimaDeposizione", e.target.value)}
    />
  ) : (
    gallinaAttiva.ultimaDeposizione
      ? formatData(gallinaAttiva.ultimaDeposizione)
      : "—"
  )}
</p>


<p>
  <strong>{t("scheda_arrivo")}</strong>{" "}
  {inModifica ? (
    (() => {
      const base = gallinaAttiva.arrivo
        ? new Date(gallinaAttiva.arrivo + "T00:00:00")
        : new Date();

      const anno = base.getFullYear();
      const mese = base.getMonth();
      const giorno = base.getDate();

      const salvaArrivo = (a, m, g) => {
        const gg = Number.isNaN(Number(g)) ? 1 : Number(g);
        const d = new Date(a, m, gg);
        aggiornaGallina("arrivo", formatoData(d.getFullYear(), d.getMonth(), d.getDate()));
      };

      return (
        <div style={{ marginTop: 6 }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            {/* MESE */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" onClick={() => salvaArrivo(anno, mese - 1, giorno)}>◀</button>
              <span style={{ minWidth: 90, textAlign: "center" }}>{MESI_IT[mese]}</span>
              <button type="button" onClick={() => salvaArrivo(anno, mese + 1, giorno)}>▶</button>
            </div>

            {/* ANNO */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" onClick={() => salvaArrivo(anno - 1, mese, giorno)}>◀</button>
              <span style={{ minWidth: 60, textAlign: "center" }}>{anno}</span>
              <button type="button" onClick={() => salvaArrivo(anno + 1, mese, giorno)}>▶</button>
            </div>

            {/* GIORNO */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" onClick={() => salvaArrivo(anno, mese, giorno - 1)}>◀</button>
              <span style={{ minWidth: 40, textAlign: "center" }}>
                {String(giorno).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => salvaArrivo(anno, mese, giorno + 1)}>▶</button>
            </div>
          </div>
        </div>
      );
    })()
  ) : (
    gallinaAttiva.arrivo
      ? formatData(gallinaAttiva.arrivo)
      : "—"
  )}
</p>

<p>
  <strong>{t("scheda_nascita")}</strong>{" "}
  {inModifica ? (
    (() => {
      const base = gallinaAttiva.nascita
        ? new Date(gallinaAttiva.nascita + "T00:00:00")
        : new Date();

      const anno = base.getFullYear();
      const mese = base.getMonth();
      const giorno = base.getDate();

      const salva = (a, m, g) => {
        const gg = Number.isNaN(Number(g)) ? 1 : Number(g);
        const d = new Date(a, m, gg);

        aggiornaGallina(
          "nascita",
          formatoData(d.getFullYear(), d.getMonth(), d.getDate())
        );
      };

      return (
        <div style={{ marginTop: 6 }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" onClick={() => salva(anno, mese - 1, giorno)}>◀</button>
              <span style={{ minWidth: 90, textAlign: "center" }}>{MESI_IT[mese]}</span>
              <button type="button" onClick={() => salva(anno, mese + 1, giorno)}>▶</button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" onClick={() => salva(anno - 1, mese, giorno)}>◀</button>
              <span style={{ minWidth: 60, textAlign: "center" }}>{anno}</span>
              <button type="button" onClick={() => salva(anno + 1, mese, giorno)}>▶</button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" onClick={() => salva(anno, mese, giorno - 1)}>◀</button>
              <span style={{ minWidth: 40, textAlign: "center" }}>
                {String(giorno).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => salva(anno, mese, giorno + 1)}>▶</button>
            </div>
          </div>
        </div>
      );
    })()
  ) : (
    gallinaAttiva.nascita
      ? formatData(gallinaAttiva.nascita)
      : "—"
  )}
</p>
  
<div style={{ marginTop: "10px" }}>
  <strong>{t("scheda_etichette")}</strong>

  {/* VISUALIZZAZIONE (sempre visibili) */}
  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "6px" }}>
    {Array.isArray(gallinaAttiva.tags) && gallinaAttiva.tags.length > 0 ? (
      gallinaAttiva.tags.map((t) => (
        <span
          key={t}
          style={{
            border: "2px solid black",
            padding: "2px 6px",
            fontFamily: "monospace",
            backgroundColor: "#e0e0e0"
          }}
        >
          {t}
          {inModifica && (
            <button
              type="button"
              onClick={() => rimuoviTagDallaGallina(t)}
              style={{
                marginLeft: "6px",
                border: "2px solid black",
                fontFamily: "monospace",
                cursor: "pointer"
              }}
            >
              x
            </button>
          )}
        </span>
      ))
    ) : (
      <span>—</span>
    )}
  </div>

  {/* MODIFICA: bottoni + aggiunta custom */}
  {inModifica && (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "10px" }}>
        {TAG_PREDEFINITI.map((t) => {
          const attuali = Array.isArray(gallinaAttiva.tags) ? gallinaAttiva.tags : [];
          const attivo = attuali.includes(t);

          return (
            <button
              key={t}
              type="button"
              onClick={() => (attivo ? rimuoviTagDallaGallina(t) : aggiungiTagAllaGallina(t))}
              style={{
                border: "2px solid black",
                padding: "2px 6px",
                color: "#000",
                fontFamily: "monospace",
                cursor: "pointer",
                backgroundColor: attivo ? "#ffd54f" : "#f5f5f5"
              }}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
        <input
          value={tagNuovo}
          onChange={(e) => setTagNuovo(e.target.value)}
          placeholder={t("scheda_etichette_placeholder")}
          style={{ fontFamily: "monospace", flex: 1 }}      
        />
        <button
          type="button"
          onClick={() => {
            aggiungiTagAllaGallina(tagNuovo);
            setTagNuovo("");
          }}
          style={{ border: "2px solid black", fontFamily: "monospace", cursor: "pointer" }}
        >
          +
        </button>
      </div>
    </>
  )}
</div>


    <p>
  <strong>{t("scheda_colore")}</strong>{" "}
  {inModifica ? (
    <input
      type="color"
      value={gallinaAttiva.colore}
      onChange={(e) => aggiornaGallina("colore", e.target.value)}
    />
  ) : (
    <span
      style={{
        display: "inline-block",
        width: "20px",
        height: "20px",
        backgroundColor: gallinaAttiva.colore,
        border: "1px solid black",
        verticalAlign: "middle"
      }}
    />
  )}
</p>


    {/* FOTO – RESTA QUI */}
    <div style={{ marginTop: "10px" }}>
  <strong>{t("scheda_foto")}</strong>

  <div
    style={{
      width: "150px",
      height: "150px",
      border: "2px dashed black",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginTop: "5px",
      backgroundSize: "contain",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundImage: gallinaAttiva.foto
        ? `url(${gallinaAttiva.foto})`
        : "none"
    }}
  >
    {!gallinaAttiva.foto && "📷"}
  </div>

  {inModifica && (
  <label
    style={{
      display: "inline-block",
      marginTop: "8px",
      padding: "4px 8px",
      border: "2px solid black",
      cursor: "pointer",
      backgroundColor: "#eee"
    }}
  >
    📁 Scegli file
    <input
      type="file"
      accept="image/*"
      style={{ display: "none" }}
      onChange={(e) => {
        const file = e.target.files[0];
        if (!file) return;

        comprimiImmagine(file, 512, 0.75)
          .then((dataUrl) => {
            aggiornaGallina("foto", dataUrl);
          })
          .catch(() => {
            setAlertFoto(true);
          });
      }}
    />
  </label>
)}


{inModifica && gallinaAttiva.foto && (
  <button
    onClick={() => aggiornaGallina("foto", "")}
    style={{ marginTop: 8 }}
  >
    🗑 Rimuovi foto
  </button>
)}


</div>

  </div>

  {/* COLONNA DESTRA: NOTE */}
  <div
    style={{
      flex: 1,
      minWidth: "200px",
      
      padding: "10px"
    }}
  >
  
  <div
  style={{
    flex: 1,
    minWidth: "260px",
    border: "2px solid black",
    padding: "10px"
  }}
>
  <strong>{t("scheda_note")}</strong>

  {inModifica ? (
   <textarea
   className="note-textarea"
   value={gallinaAttiva.note || ""}
   onChange={(e) => aggiornaGallina("note", e.target.value)}
   onInput={(e) => {
     e.target.style.height = "auto";
     e.target.style.height = e.target.scrollHeight + "px";
   }}
   placeholder={t("scheda_note_placeholder")}
   style={{
     width: "100%",
     marginTop: "6px",
     overflow: "hidden",
     resize: "none",
     minHeight: "120px",
     fontFamily: "monospace",
     background: "transparent",
     padding: "0"
   }}
 />
 
  
  ) : (
    <div style={{ marginTop: "8px" }}>
      {(() => {
        const righe = (gallinaAttiva.note || "")
          .split("\n")
          .map((r) => r.trim())
          .filter(Boolean);

        return righe.length ? (
          <ul style={{ paddingLeft: "18px", margin: 0 }}>
            {righe.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: 0 }}>—</p>
        );
      })()}
    </div>
  )}
</div>

{/* STORICO EVENTI */}
<div
  style={{
    marginTop: 12,
    border: "2px solid black",
    padding: "10px"
  }}
>
  <strong>{t("scheda_eventi")}</strong>

  {inModifica && (
    <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <input
          type="date"
          value={eventoData}
          onChange={(e) => setEventoData(e.target.value)}
          style={{ fontFamily: "monospace" }}
        />

        <button type="button" onClick={() => setEventoData(new Date().toISOString().slice(0, 10))}>
          Oggi
        </button>
      </div>

      <input
        value={eventoTesto}
        onChange={(e) => setEventoTesto(e.target.value)}
        placeholder={t("scheda_eventi_placeholder")}
        style={{ width: "100%", fontFamily: "monospace" }}
      />

      <button type="button" onClick={aggiungiEvento}>
        ➕ Aggiungi evento
      </button>
    </div>
  )}

  <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
    {Array.isArray(gallinaAttiva.eventi) && gallinaAttiva.eventi.length > 0 ? (
      gallinaAttiva.eventi
        .slice()
        .sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0))
        .map((ev) => (
          <div
            key={ev.id}
            style={{
              border: "1px solid black",
              padding: "6px 8px",
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
              alignItems: "flex-start"
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>
                {formatData(ev.data)}
              </div>
              <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {ev.testo}
              </div>
            </div>

            {inModifica && (
              <button type="button" onClick={() => eliminaEvento(ev.id)}>
                ✖
              </button>
            )}
          </div>
        ))
    ) : (
      <div style={{ opacity: 0.8 }}>{t("scheda_eventi_vuoti")}</div>
    )}
  </div>
</div>
            


  </div>
</div>

  </>

  <button
  onClick={() => {
    if (inModifica) {
      setDestinazioneUscita("lista");
      setMostraConfermaUscita(true);
      return;
    }

    if (nuovaGallina) {
      setGallinaAttiva(null);
      setNuovaGallina(false);
      setInModifica(false);
    }

    setPagina("lista");
  }}
>
  ← lista
</button>



{mostraConfermaElimina && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}
  >
    <div
      style={{
        backgroundColor: "#fff",
        color: "#000",
        border: "4px solid #000",
        padding: "20px",
        maxWidth: "320px",
        textAlign: "center",
        fontFamily: "monospace"
      }}
    >
      <p style={{ marginBottom: "16px" }}>
        {t("conferma_elimina_testo")}<br />
        <strong>{gallinaAttiva?.nome}</strong>?
      </p>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setMostraConfermaElimina(false)}>
          Annulla
        </button>

        <button
          onClick={() => {
            setGalline(galline.filter((g) => g.id !== gallinaAttiva.id));
            setGallinaAttiva(null);
            setInModifica(false);
            setMostraConfermaElimina(false);
            setPagina("lista");
          }}
          style={{ backgroundColor: "#ff6b6b" }}
        >
          Elimina
        </button>
      </div>
    </div>
  </div>
)}

{alertFoto && (
  <div
    style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}
  >
    <div
      style={{
        backgroundColor: "#fff",
        color: "#000",
        border: "4px solid #000",
        padding: "20px",
        maxWidth: "320px",
        textAlign: "center",
        fontFamily: "monospace"
      }}
    >
      <p style={{ marginBottom: "16px" }}>
        {t("foto_errore").split("\n").map((l,i) => <span key={i}>{l}<br/></span>)}
      </p>
      <button onClick={() => setAlertFoto(false)}>
        OK
      </button>
    </div>
  </div>
)}

{mostraConfermaUscita && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}
  >
    <div
      style={{
        backgroundColor: "#fff",
        color: "#000",
        border: "4px solid #000",
        padding: "20px",
        maxWidth: "360px",
        textAlign: "center",
        fontFamily: "monospace"
      }}
    >
      <p style={{ marginBottom: "16px" }}>
        {t("conferma_uscita_testo").split("\n").map((l,i) => <span key={i}>{l}<br/></span>)}
      </p>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
        <button
          onClick={() => {
            setMostraConfermaUscita(false);
            setDestinazioneUscita(null);
          }}
        >
          Annulla
        </button>

        <button
          onClick={() => {
            // se stavi creando una gallina nuova e non vuoi salvarla: buttala
            if (nuovaGallina) {
              setGallinaAttiva(null);
              setNuovaGallina(false);
            }
            if (backupGallina) {
              setGalline(galline.map((g) => (g.id === backupGallina.id ? backupGallina : g)));
              setGallinaAttiva(backupGallina);
            }
            setBackupGallina(null);
            
            if (backupGalline) {
              const ripristinate = JSON.parse(backupGalline);
              setGalline(ripristinate);
            
              // ripristina anche la gallina attiva com'era prima
              const trovata = ripristinate.find((g) => g.id === backupIdAttiva) || null;
              setGallinaAttiva(trovata);
            
              setBackupGalline(null);
              setBackupIdAttiva(null);
            }
            

            setInModifica(false);
            setMostraConfermaUscita(false);

            const dest = destinazioneUscita || "lista";
            setDestinazioneUscita(null);
            setPagina(dest);
          }}
          style={{ backgroundColor: "#ffb74d" }}
        >
          Esci senza salvare
        </button>
      </div>
    </div>
  </div>
)}


</>
)}


{pagina === "finanze" && (
  <Finanze
    hens={galline}
    onHome={() => setPagina("home")}
    dateFormat={settings.dateFormat}
  />
)}

{pagina === "task" && (
  <Task hens={galline} onBack={() => setPagina("home")} />
)}

<div style={{ position: "fixed", top: 0, left: 0, zIndex: 999999, background: "yellow", color: "black", padding: 8 }}>TEST VISIBILE</div>


</div>


  );
}


function Finanze({ hens = [], onHome, dateFormat = "ddmmyyyy" }) {
  const { t } = useTranslation();
  const STORAGE_KEY = "tiffany_finanze_v1";

  // ---------- helpers ----------
  function makeId() {
    return "tx_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }
  function monthFromDate(yyyy_mm_dd) {
    return String(yyyy_mm_dd || "").slice(0, 7);
  }
  function labelMonth(yyyy_mm) {
    const [y, m] = String(yyyy_mm || "").split("-");
    if (!y || !m) return yyyy_mm;
    return `${m}/${y}`;
  }
  function toCents(valueStr) {
    const normalized = String(valueStr ?? "").trim().replace(",", ".");
    const num = Number(normalized);
    if (!Number.isFinite(num)) return null;
    return Math.round(num * 100);
  }
  function formatEUR(cents) {
    const sign = cents < 0 ? "-" : "";
    const abs = Math.abs(cents);
    const euros = (abs / 100).toFixed(2).replace(".", ",");
    return `${sign}€ ${euros}`;
  }
  function formatDateIT(yyyy_mm_dd) {
    if (!yyyy_mm_dd) return "—";
    const parts = String(yyyy_mm_dd).split("-");
    if (parts.length !== 3) return yyyy_mm_dd;
    const [y, m, d] = parts;
    switch (dateFormat) {
      case "mmddyyyy": return `${m}/${d}/${y}`;
      case "yyyymmdd": return `${y}-${m}-${d}`;
      default: return `${d}/${m}/${y}`;
    }
  }
  function toIntOrNull(str) {
    const s = String(str || "").trim();
    if (!s) return null;
    const n = Number(s);
    if (!Number.isFinite(n)) return null;
    return Math.trunc(n);
  }
  function computeTotals(list) {
    let entrate = 0,
      uscite = 0;
    let uovaVendute = 0;
    let entrateUovaCents = 0;

    for (const t of list) {
      if (t.type === "entrata") entrate += t.amountCents;
      else uscite += t.amountCents;

      if (t.category === t("finanze_cat_vendita_uova")) {
        const q = toIntOrNull(t.qty);
        if (q !== null) uovaVendute += q;
        if (t.type === "entrata") entrateUovaCents += t.amountCents;
      }
    }

    const prezzoMedioUovoCents =
      uovaVendute > 0 && entrateUovaCents > 0
        ? Math.round(entrateUovaCents / uovaVendute)
        : null;

    return { entrate, uscite, saldo: entrate - uscite, uovaVendute, prezzoMedioUovoCents };
  }

  // ---------- load/save ----------
  const [txs, setTxs] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
  }, [txs]);

  const CAT_CUSTOM_KEY = "tiffany_categorie_custom_v1";
  const [customCategories, setCustomCategories] = useState(() => {
    try {
      const raw = localStorage.getItem(CAT_CUSTOM_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });
  useEffect(() => {
    localStorage.setItem(CAT_CUSTOM_KEY, JSON.stringify(customCategories));
  }, [customCategories]);

  const [nuovaCategoria, setNuovaCategoria] = useState("");

  // ---------- filters ----------
  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const [monthFilter, setMonthFilter] = useState(currentMonth);
  const [catFilter, setCatFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  // ---------- form ----------
  const [type, setType] = useState("uscita");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState("Cibo");
  const [amount, setAmount] = useState("");
  const [hen, setHen] = useState("");
  const [qty, setQty] = useState("");
  const [customer, setCustomer] = useState("");
  const [note, setNote] = useState("");

  // ---------- edit ----------
  const [editingId, setEditingId] = useState(null);

  // ---------- dialog (modal custom) ----------
  const [dialog, setDialog] = useState(null);
  // dialog: { title, message, confirmText, cancelText, onConfirm }

  function openAlert(message, title) {
    setDialog({
      title: title || t("conferma_ok"),
      message,
      confirmText: t("conferma_ok"),
      cancelText: null,
      onConfirm: () => setDialog(null)
    });
  }

  function openConfirm(message, onConfirm, title) {
    setDialog({
      title: title || t("conferma_conferma"),
      message,
      confirmText: t("conferma_conferma"),
      cancelText: t("conferma_annulla"),
      onConfirm: () => {
        setDialog(null);
        onConfirm?.();
      }
    });
  }



  const CATEGORIES_BASE = [
    t("finanze_cat_cibo"),
    t("finanze_cat_medicinali"),
    t("finanze_cat_veterinario"),
    t("finanze_cat_attrezzatura"),
    t("finanze_cat_manutenzione"),
    t("finanze_cat_vendita_uova"),
    t("finanze_cat_vendita_galline"),
    t("finanze_cat_altro")
  ];

  const CATEGORIES = Array.from(new Set([...CATEGORIES_BASE, ...customCategories]));

  // build month options from txs
  const monthOptions = (() => {
    const set = new Set();
    set.add(currentMonth);
    for (const t of txs) set.add(monthFromDate(t.date));
    const months = Array.from(set).sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
    return ["__THIS__", ...months.filter((m) => m !== currentMonth), "__ALL__"];
  })();

  // build category filter options from txs + categories
  const catOptions = (() => {
    const set = new Set([...CATEGORIES_BASE, ...customCategories]);
    for (const t of txs) set.add(t.category);
    return ["", ...Array.from(set).filter(Boolean).sort((a, b) => a.localeCompare(b))];
  })();

  function resetFilters() {
    setMonthFilter(currentMonth);
    setCatFilter("");
    setTypeFilter("");
  }

  function validateSmart(tType, tCategory, qtyStr) {
    const q = toIntOrNull(qtyStr);

    if (tType === "entrata" && tCategory === t("finanze_cat_vendita_uova")) {
      if (q === null || q <= 0) {
        return {
          ok: false,
          message: t("finanze_errore_quantita_uova")
        };
      }
    }

    return { ok: true };
  }


  function filteredTxs() {
    let list = txs;
    if (monthFilter) list = list.filter((t) => monthFromDate(t.date) === monthFilter);
    if (catFilter) list = list.filter((t) => t.category === catFilter);
    if (typeFilter) list = list.filter((t) => t.type === typeFilter);
    return list;
  }

  const visible = filteredTxs();
  const totals = computeTotals(visible);

  function startEdit(id) {
    const tx = txs.find((x) => x.id === id);
    if (!tx) return;
    setEditingId(id);
    setType(tx.type);
    setDate(tx.date);
    setCategory(tx.category);
    setAmount((tx.amountCents / 100).toFixed(2).replace(".", ","));
    setHen(tx.hen || "");
    setQty(tx.qty || "");
    setCustomer(tx.customer || "");
    setNote(tx.note || "");
  }

  function cancelEdit() {
    setEditingId(null);
    setType("uscita");
    setDate(new Date().toISOString().slice(0, 10));
    setCategory("Cibo");
    setAmount("");
    setQty("");
    setCustomer("");
    setNote("");
    setNuovaCategoria("");
  }

  function deleteEdit() {
    if (!editingId) return;

    openConfirm(t("finanze_elimina_conferma"), () => {
      setTxs(txs.filter((x) => x.id !== editingId));
      cancelEdit();
    });
  }


  function submit(e) {
    e.preventDefault();

    const cents = toCents(amount);

    if (!date) {
      openAlert(t("finanze_errore_data"));
      return;
    }

    if (cents === null || cents <= 0) {
      openAlert(t("finanze_errore_importo"));
      return;
    }

    const smart = validateSmart(type, category, qty);
    if (!smart.ok) {
      openAlert(smart.message || t("finanze_errore_invalido"));
      return;
    }


    const txData = {
      type,
      date,
      category,
      amountCents: cents,
      hen: hen.trim(),
      qty: qty.trim(),
      customer: type === "entrata" ? customer.trim() : "",
      note: note.trim()
    };

    if (editingId) {
      setTxs(txs.map((t) => (t.id === editingId ? { ...t, ...txData } : t)));
      cancelEdit();
      return;
    }

    setTxs([...txs, { id: makeId(), ...txData }]);

    // clear form fields that feel "repeatable"
    setAmount("");
    setQty("");
    setNote("");
    if (type === "entrata") setCustomer("");
  }

  const qtyLabel =
    category === t("finanze_cat_vendita_uova") ? t("finanze_quantita_uova") : category === t("finanze_cat_vendita_galline") ? t("finanze_quantita_galline") : t("finanze_quantita");

  return (
    <div style={{ padding: 20, fontFamily: "monospace" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
      <button onClick={onHome} type="button">
          {t("nav_torna_home")}
        </button>
        <h1 style={{ margin: 0 }}>💰 {t("finanze_titolo")}</h1>
        
      </div>

      {/* Filtri */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
        <label>
          <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_filtro_mese")}</div>
          <select value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)} style={{ border: "2px solid #000" }}>
            {monthOptions.map((m) => {
              if (m === "__THIS__")
                return (
                  <option key="this" value={currentMonth}>
                    {t("finanze_filtro_questo_mese")} ({labelMonth(currentMonth)})
                  </option>
                );
              if (m === "__ALL__")
                return (
                  <option key="all" value="">
                    Tutti
                  </option>
                );
              return (
                <option key={m} value={m}>
                  {labelMonth(m)}
                </option>
              );
            })}
          </select>
        </label>

        <label>
          <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_filtro_categoria")}</div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} style={{ border: "2px solid #000" }}>
            <option value="">{t("gallina_filtro_tutte")}</option>
            {catOptions
              .filter((x) => x !== "")
              .map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
          </select>
        </label>

        <label>
          <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_filtro_tipo")}</div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={{ border: "2px solid #000" }}>
            <option value="">{t("finanze_filtro_tutti_tipi")}</option>
            <option value="entrata">{t("finanze_filtro_entrate")}</option>
            <option value="uscita">{t("finanze_filtro_uscite")}</option>
          </select>
        </label>

        <button type="button" onClick={resetFilters}>
          Azzera filtri
        </button>
      </div>

      {/* Banner edit */}
      {editingId && (
        <div style={{ marginTop: 10, border: "2px solid #000", background: "var(--bg-panel)",
        color: "var(--text-main)", padding: 8, fontWeight: 900 }}>
          {t("finanze_modifica_banner")}
        </div>
      )}

      {/* Form */}
      <form onSubmit={submit} style={{ marginTop: 10, border: "2px solid #000", background: "var(--bg-panel)", padding: 10 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
          <label style={{ flex: 1, minWidth: 140 }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_tipo")}</div>
            <select value={type} onChange={(e) => setType(e.target.value)} style={{ width: "100%", border: "2px solid #000" }}>
              <option value="uscita">{t("finanze_tipo_uscita")}</option>
              <option value="entrata">{t("finanze_tipo_entrata")}</option>
            </select>
          </label>

          <label style={{ flex: 1, minWidth: 140 }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_data")}</div>
            <input value={date} onChange={(e) => setDate(e.target.value)} type="date" style={{ width: "100%", border: "2px solid #000" }} />
          </label>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
          <label style={{ flex: 1, minWidth: 140 }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_filtro_categoria")}</div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: "100%", border: "2px solid #000" }}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
              <input
                value={nuovaCategoria}
                onChange={(e) => setNuovaCategoria(e.target.value)}
                placeholder={t("finanze_nuova_categoria_placeholder")}
                style={{ flex: 1, border: "2px solid #000", fontFamily: "monospace", fontSize: 12, padding: "2px 4px" }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const pulita = nuovaCategoria.trim();
                    if (pulita && !CATEGORIES.includes(pulita)) {
                      setCustomCategories((prev) => [...prev, pulita]);
                      setCategory(pulita);
                    }
                    setNuovaCategoria("");
                  }
                }}
              />
              <button
                type="button"
                onClick={() => {
                  const pulita = nuovaCategoria.trim();
                  if (pulita && !CATEGORIES.includes(pulita)) {
                    setCustomCategories((prev) => [...prev, pulita]);
                    setCategory(pulita);
                  }
                  setNuovaCategoria("");
                }}
                style={{ border: "2px solid #000", padding: "2px 8px", fontFamily: "monospace", cursor: "pointer" }}
              >
                +
              </button>
            </div>
          </label>

          <label style={{ flex: 1, minWidth: 140 }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_importo")}</div>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={t("finanze_importo_placeholder")} style={{ width: "100%", border: "2px solid #000" }} />
          </label>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
          <label style={{ flex: 1, minWidth: 180 }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_gallina")}</div>
            <select value={hen} onChange={(e) => setHen(e.target.value)} style={{ width: "100%", border: "2px solid #000" }}>
              <option value="">—</option>
              {hens.map((g) => (
                <option key={g.id} value={g.nome}>
                  {g.nome}
                </option>
              ))}
            </select>
          </label>

          <label style={{ flex: 1, minWidth: 180 }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{qtyLabel}</div>
            <input value={qty} onChange={(e) => setQty(e.target.value)} placeholder={t("finanze_quantita_placeholder")} style={{ width: "100%", border: "2px solid #000" }} />
          </label>
        </div>

        {type === "entrata" && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
            <label style={{ flex: 1, minWidth: 180 }}>
              <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_cliente")}</div>
              <input value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder={t("finanze_cliente_placeholder")} style={{ width: "100%", border: "2px solid #000" }} />
            </label>
          </div>
        )}

        <label style={{ display: "block" }}>
          <div style={{ fontSize: 12, fontWeight: 800 }}>{t("finanze_nota")}</div>
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("finanze_nota_placeholder")} style={{ width: "100%", border: "2px solid #000" }} />
        </label>

        <button type="submit" style={{ marginTop: 10, width: "100%", border: "2px solid #000", fontWeight: 900, padding: 10 }}>
          {editingId ? t("finanze_salva_btn") : t("finanze_aggiungi_btn")}
        </button>

        {editingId && (
          <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
            <button type="button" onClick={cancelEdit} style={{ flex: 1, border: "2px solid #000", padding: 10 }}>
              Annulla modifica
            </button>
            <button type="button" onClick={deleteEdit} style={{ flex: 1, border: "2px solid var(--border-main)", padding: 10, color: "#fff", background: "#b00020" }}>
              Elimina movimento
            </button>
          </div>
        )}
      </form>

      {/* Summary */}
      <div style={{ marginTop: 12, border: "2px solid #000", background: "var(--bg-panel)", padding: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0" }}>
          <span>{t("finanze_totale_entrate")}</span>
          <strong>{formatEUR(totals.entrate)}</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0" }}>
          <span>{t("finanze_totale_uscite")}</span>
          <strong>{formatEUR(totals.uscite)}</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0" }}>
          <span>{t("finanze_saldo")}</span>
          <strong>{formatEUR(totals.saldo)}</strong>
        </div>

        {visible.some((tx) => tx.category === t("finanze_cat_vendita_uova")) && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0" }}>
              <span>{t("finanze_uova_vendute")}</span>
              <strong>{totals.uovaVendute}</strong>
            </div>
            {totals.prezzoMedioUovoCents !== null && (
              <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0" }}>
                <span>{t("finanze_prezzo_medio_uovo")}</span>
                <strong>{formatEUR(totals.prezzoMedioUovoCents)}</strong>
              </div>
            )}
          </>
        )}
      </div>

      {/* List */}
      <div style={{
  border: "2px dashed var(--border-main)",
  background: "var(--bg-panel)",
  color: "var(--text-main)",
  padding: 10
}}>
        {visible.length === 0 ? (
          <div style={{
            border: "2px dashed var(--border-main)",
            background: "#f7f7f7",
            color: "#000",
            padding: 10
          }}
          >{t("finanze_nessun_risultato")}</div>
        ) : (
          [...visible]
            .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
            .map((t) => {
              const sign = t.type === "entrata" ? "+" : "-";
              return (
                <div
                  key={t.id}
                  onClick={() => startEdit(t.id)}
                  style={{
                    border: "2px solid var(--border-main)",
                    background: "var(--bg-card)",
                    color: "var(--text-main)",
                    padding: 10,
                    cursor: "pointer",
                    outline: editingId === t.id ? "3px solid var(--border-main)" : "none"
                  }}
                  
                >
                  <div style={{ fontWeight: 900, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                    <span style={{
  border: "2px solid var(--border-main)",
  padding: "2px 8px",
  fontSize: 12,
  fontWeight: 900,
  background: "#eaeaea",
  color: "#000"
}}
>
                      {t.type.toUpperCase()}
                    </span>
                    <span>
                      {t.category}
                      {t.note ? <span style={{ fontWeight: 800, opacity: 0.85 }}> — {t.note}</span> : null}
                    </span>
                    <span style={{ fontWeight: 900 }}>
                      {sign} {formatEUR(t.amountCents).replace("-", "")}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.85, lineHeight: 1.3, marginTop: 6 }}>
                    Data: {formatDateIT(t.date)}
                    {t.hen ? ` • Gallina: ${t.hen}` : ""}
                    {t.qty ? ` • Qtà: ${t.qty}` : ""}
                    {t.type === "entrata" && t.customer ? ` • Cliente: ${t.customer}` : ""}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{t("finanze_tocca_modifica")}</div>
                </div>
              );
            })
        )}
      </div>


      {dialog && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              color: "#000",
              border: "4px solid #000",
              padding: 20,
              maxWidth: 360,
              width: "calc(100% - 40px)",
              textAlign: "center",
              fontFamily: "monospace"
            }}
          >
            <div style={{ fontWeight: 900, marginBottom: 10 }}>
              {dialog.title || "Attenzione"}
            </div>

            <div style={{ marginBottom: 16, whiteSpace: "pre-wrap" }}>
              {dialog.message}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              {dialog.cancelText ? (
                <button
                  type="button"
                  onClick={() => setDialog(null)}
                  style={{ flex: 1 }}
                >
                  {dialog.cancelText}
                </button>
              ) : (
                <span style={{ flex: 1 }} />
              )}

              <button
                type="button"
                onClick={dialog.onConfirm}
                style={{ flex: 1, backgroundColor: "#ffb74d" }}
              >
                {dialog.confirmText || "OK"}
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}



export default App;