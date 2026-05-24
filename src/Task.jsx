import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const pad2 = (n) => String(n).padStart(2, "0");
const toISODate = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const isoToday = toISODate(new Date());

function addDaysISO(iso, n) {
  const d = new Date((iso || isoToday) + "T00:00:00");
  d.setDate(d.getDate() + n);
  return toISODate(d);
}
function nowStamp() { return new Date().toISOString(); }
function fmtStamp(isoTs) {
  const d = new Date(isoTs);
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function fmtDateIT(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}
function makeId() { return "id_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16); }

const STORAGE_KEY = "mock_tasks_v3";
const LOG_KEY = "mock_tasks_log_v1";
const NOTIFY_TIME_KEY = "mock_tasks_notify_time";

function loadTasks() {
  try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : null; } catch { return null; }
}
function saveTasks(t) { localStorage.setItem(STORAGE_KEY, JSON.stringify(t)); }
function loadGlobalLog() {
  try { const r = localStorage.getItem(LOG_KEY); return r ? JSON.parse(r) : []; } catch { return []; }
}
function saveGlobalLog(l) { localStorage.setItem(LOG_KEY, JSON.stringify(l)); }
function loadNotifyTime() {
  try { const t = localStorage.getItem(NOTIFY_TIME_KEY); if (t && /^\d{2}:\d{2}$/.test(t)) return t; } catch {}
  return "09:00";
}

function isRecurring(t) { return t.recurrence && t.recurrence !== "none"; }
function withinStartEnd(t, iso) {
  if (iso < (t.start || isoToday)) return false;
  if (t.duration === "scadenza" && t.end && iso > t.end) return false;
  return true;
}
function occursOnDate(t, iso) {
  if (!isRecurring(t) || !withinStartEnd(t, iso)) return false;
  if (t.snooze) { for (const f in t.snooze) { if (iso === f) return false; if (iso === t.snooze[f]) return true; } }
  if (t.recurrence === "daily") return true;
  if (t.recurrence === "weekly") return new Date(iso + "T00:00:00").getDay() === ((t.notify && typeof t.notify.weekday === "number") ? t.notify.weekday : 1);
  if (t.recurrence === "monthly") {
    const mdRaw = t.notify ? t.notify.monthday : 1;
    const d = new Date(iso + "T00:00:00"); const day = d.getDate();
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    if (mdRaw === "last") return day === last;
    let md = parseInt(mdRaw, 10); if (!Number.isFinite(md) || md < 1) md = 1; if (md > last) md = last;
    return day === md;
  }
  return false;
}
function isDoneOn(t, iso) { return !!(t.doneOn && t.doneOn[iso]); }
function firstMissedOccurrence(t) {
  if (!isRecurring(t)) return null;
  let cur = new Date((t.start || isoToday) + "T00:00:00");
  const lb = new Date(isoToday + "T00:00:00"); lb.setDate(lb.getDate() - 730);
  if (cur < lb) cur = lb;
  const end = new Date(isoToday + "T00:00:00"); end.setDate(end.getDate() - 1);
  while (cur <= end) { const iso = toISODate(cur); if (occursOnDate(t, iso) && !isDoneOn(t, iso)) return iso; cur.setDate(cur.getDate() + 1); }
  return null;
}
function nextOccurrenceISO(t) {
  if (!isRecurring(t)) return (!t.eventDate || t.eventDate < isoToday) ? null : t.eventDate;
  const m = firstMissedOccurrence(t); if (m) return m;
  if (occursOnDate(t, isoToday) && !isDoneOn(t, isoToday)) return isoToday;
  let cur = new Date(isoToday + "T00:00:00");
  for (let i = 0; i < 366; i++) { const iso = toISODate(cur); if (occursOnDate(t, iso) && !isDoneOn(t, iso)) return iso; cur.setDate(cur.getDate() + 1); }
  return null;
}
function isLate(t) { return isRecurring(t) ? firstMissedOccurrence(t) !== null : !!t.eventDate && t.eventDate < isoToday && !t.done; }
function isToday(t) { return isRecurring(t) ? occursOnDate(t, isoToday) && !isDoneOn(t, isoToday) && !isLate(t) : !!t.eventDate && t.eventDate === isoToday && !t.done; }
function isNext(t) {
  if (!isRecurring(t)) return !!t.eventDate && t.eventDate > isoToday && !t.done;
  return !isLate(t) && !(occursOnDate(t, isoToday) && !isDoneOn(t, isoToday)) && !!nextOccurrenceISO(t);
}
function isDoneForView(t) { if (!isRecurring(t)) return !!t.done; const s = nextOccurrenceISO(t); return s ? isDoneOn(t, s) : false; }
function snoozeFromForTarget(t, target) { const s = t?.snooze || {}; for (const f in s) { if (s[f] === target) return f; } return null; }

const css = `
.task-root{--bg:#0f1115;--text:#e8ecf4;--muted:#a9b2c3;--border:#2a3444;--good:#69f0ae;--warn:#ffd166;--bad:#ff5c7a;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial;background:radial-gradient(1200px 700px at 30% 0%,#1b2230 0%,#0f1115 55%);color:#e8ecf4;min-height:100vh;}
.task-app{max-width:780px;margin:0 auto;padding:14px 14px 40px;}
.task-topbar{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:10px 4px 12px;flex-wrap:wrap;}
.task-titlewrap h1{margin:0;font-size:20px;}.task-titlewrap .sub{color:#a9b2c3;font-size:13px;}
.task-top-actions{display:flex;gap:8px;align-items:center;flex:0 0 auto;flex-wrap:wrap;}
.tbtn{appearance:none;border:1px solid #2a3444;background:linear-gradient(180deg,#1b2434 0%,#131a26 100%);color:#e8ecf4;border-radius:14px;padding:10px 12px;font-weight:900;cursor:pointer;white-space:nowrap;font-family:inherit;font-size:13px;}
.tbtn:active{transform:translateY(1px) scale(.99);}.tbtn.secondary{background:transparent;box-shadow:none;}.tbtn.mini{padding:8px 10px;border-radius:12px;font-size:12px;box-shadow:none;}
.task-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:8px 0 14px;}
.task-stat{background:linear-gradient(180deg,rgba(255,255,255,.06) 0%,rgba(255,255,255,.03) 100%);border:1px solid #2a3444;border-radius:18px;padding:12px;cursor:pointer;}
.task-stat .slabel{color:#a9b2c3;font-size:12px;margin-bottom:6px;display:flex;align-items:center;gap:6px;}.task-stat .svalue{font-size:22px;font-weight:950;}
.dot{width:8px;height:8px;border-radius:99px;display:inline-block;background:#a9b2c3;}.dot.bad{background:#ff5c7a;}.dot.warn{background:#ffd166;}.dot.good{background:#69f0ae;}
.task-tabs{display:flex;gap:8px;background:rgba(0,0,0,.18);border:1px solid #2a3444;border-radius:16px;padding:6px;margin:10px 0 12px;position:sticky;top:10px;backdrop-filter:blur(10px);z-index:5;}
.task-tab{flex:1;border:0;background:transparent;color:#a9b2c3;border-radius:12px;padding:10px;cursor:pointer;font-weight:950;font-family:inherit;}
.task-tab.active{color:#e8ecf4;background:linear-gradient(180deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,.06) 100%);border:1px solid rgba(255,255,255,.06);}
.task-filters,.task-preview{display:none;gap:10px;flex-wrap:wrap;align-items:flex-end;background:rgba(255,255,255,.03);border:1px solid #2a3444;border-radius:18px;padding:12px;margin:10px 0 14px;}
.task-filters.show,.task-preview.show{display:flex;}
.tfield{display:flex;flex-direction:column;gap:6px;min-width:160px;flex:1 1 160px;}.tfield label{font-size:12px;color:#a9b2c3;}
.tinput,.tselect{width:100%;border-radius:12px;border:1px solid #2a3444;background:rgba(0,0,0,.25);color:#e8ecf4;padding:10px;outline:none;font-family:inherit;box-sizing:border-box;}
.tinput::placeholder{color:rgba(169,178,195,.7);}
.ttoggle{display:flex;align-items:center;gap:10px;min-width:180px;flex:1 1 180px;}
.tswitch{width:44px;height:26px;border-radius:99px;border:1px solid #2a3444;background:rgba(0,0,0,.25);position:relative;cursor:pointer;flex:0 0 auto;}
.tswitch::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:99px;background:rgba(255,255,255,.85);transition:transform .15s ease,background .15s ease;}
.tswitch.on{background:rgba(105,240,174,.18);border-color:rgba(105,240,174,.35);}.tswitch.on::after{transform:translateX(18px);background:rgba(105,240,174,.95);}
.ttoggle span{font-size:13px;color:#a9b2c3;}
.task-list{display:flex;flex-direction:column;gap:10px;}
.task-card{background:linear-gradient(180deg,rgba(255,255,255,.06) 0%,rgba(255,255,255,.03) 100%);border:1px solid #2a3444;border-radius:18px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.35);display:flex;gap:12px;align-items:flex-start;}
.task-check{width:22px;height:22px;border-radius:7px;border:1px solid #2a3444;background:rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 auto;margin-top:2px;}
.task-check.done{background:rgba(105,240,174,.18);border-color:rgba(105,240,174,.35);}
.task-content{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0;}
.task-row1{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;}
.task-titleline{display:flex;flex-direction:column;gap:3px;min-width:0;}
.task-name{font-weight:1000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.task-meta{display:flex;flex-wrap:wrap;gap:6px;color:#a9b2c3;font-size:12px;align-items:center;}
.chip{background:rgba(35,48,73,.75);border:1px solid rgba(255,255,255,.06);padding:3px 8px;border-radius:999px;color:#e8ecf4;font-weight:950;font-size:11px;}
.chip.bad{background:rgba(255,92,122,.18);border-color:rgba(255,92,122,.25);}.chip.warn{background:rgba(255,209,102,.18);border-color:rgba(255,209,102,.25);}.chip.good{background:rgba(105,240,174,.16);border-color:rgba(105,240,174,.22);}
.task-actions{display:flex;gap:8px;flex:0 0 auto;flex-wrap:wrap;}
.task-note{color:rgba(232,236,244,.86);font-size:13px;line-height:1.25rem;}
.done-text .task-name,.done-text .task-note{text-decoration:line-through;opacity:.55;}
.task-empty{margin:18px 0;text-align:center;color:#a9b2c3;border:1px dashed rgba(169,178,195,.35);border-radius:18px;padding:18px;background:rgba(0,0,0,.15);}
.toverlay{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px;z-index:100;}
.tmodal{width:100%;max-width:600px;background:linear-gradient(180deg,rgba(21,26,34,.98) 0%,rgba(16,20,27,.98) 100%);border:1px solid #2a3444;border-radius:22px;padding:14px;max-height:90vh;overflow-y:auto;}
.tmodal-header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 6px 10px;}.tmodal-header h2{margin:0;font-size:16px;}
.tgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:6px;}.tgrid .tfield{min-width:0;}.span2{grid-column:span 2;}
.tmodal-footer{display:flex;justify-content:flex-end;gap:8px;padding:10px 6px 6px;}
.tdialog{max-width:420px;}.tdialog-body{padding:6px;color:rgba(232,236,244,.92);line-height:1.25rem;font-size:14px;}
.tloglist{padding:6px;display:flex;flex-direction:column;gap:10px;max-height:60vh;overflow:auto;}
.tlogitem{border:1px solid #2a3444;border-radius:16px;padding:10px;background:rgba(0,0,0,.18);}
.tlogitem .lt{font-weight:950;font-size:13px;}.tlogitem .ls{color:#a9b2c3;font-size:12px;margin-top:4px;line-height:1.2rem;}
@media(max-width:520px){.task-stats{grid-template-columns:1fr;}.tgrid{grid-template-columns:1fr;}.span2{grid-column:span 1;}.task-actions{flex-direction:column;}.task-top-actions{flex-direction:column;align-items:stretch;}}
`;

function Dialog({ title, message, onOk }) {
  return (
    <div className="toverlay">
      <div className="tmodal tdialog">
        <div className="tmodal-header"><h2>{title}</h2></div>
        <div className="tdialog-body">{message}</div>
        <div className="tmodal-footer"><button className="tbtn" onClick={onOk}>OK</button></div>
      </div>
    </div>
  );
}

function SnoozeModal({ task, fromIso, onClose, onApply, showDialog, t }) {
  const base = fromIso && fromIso > isoToday ? fromIso : isoToday;
  const [date, setDate] = useState(addDaysISO(base, 1));
  function apply() {
    if (date < isoToday) { showDialog(t("task_error_snooze_past"), t("task_error_title")); return; }
    if (isRecurring(task)) {
      if (date < (task.start || isoToday)) { showDialog(t("task_error_snooze_before_start"), t("task_error_title")); return; }
      if (task.duration === "scadenza" && task.end && date > task.end) { showDialog(t("task_error_snooze_after_end"), t("task_error_title")); return; }
      if (date === (snoozeFromForTarget(task, fromIso) || fromIso)) { showDialog(t("task_error_snooze_same"), t("task_info_title")); return; }
    }
    onApply(date);
  }
  return (
    <div className="toverlay" onClick={e => e.target.classList.contains("toverlay") && onClose()}>
      <div className="tmodal tdialog">
        <div className="tmodal-header"><h2>{t("task_snooze_prefix")} {task.title}</h2></div>
        <div className="tdialog-body">
          <div style={{ marginBottom: 10, color: "#a9b2c3", fontSize: 13 }}>{t("task_snooze_desc")}</div>
          <div className="tfield">
            <label>{t("task_snooze_new_date")}</label>
            <input type="date" className="tinput" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            {[1, 3, 7].map(n => <button key={n} className="tbtn mini secondary" onClick={() => setDate(addDaysISO(date, n))}>+{n}</button>)}
          </div>
        </div>
        <div className="tmodal-footer">
          <button className="tbtn secondary" onClick={onClose}>{t("conferma_annulla")}</button>
          <button className="tbtn" onClick={apply}>{t("task_snooze_apply")}</button>
        </div>
      </div>
    </div>
  );
}

function LogModal({ task, globalLog, onClose, onClear, t }) {
  const entries = task ? (Array.isArray(task.history) ? task.history : []) : globalLog;
  return (
    <div className="toverlay" onClick={e => e.target.classList.contains("toverlay") && onClose()}>
      <div className="tmodal">
        <div className="tmodal-header">
          <h2>📜 {t("task_log_title")}{task ? ` – ${task.title}` : ""}</h2>
          <button className="tbtn secondary" onClick={onClose}>{t("task_log_close")}</button>
        </div>
        <div className="tloglist">
          {!entries.length
            ? <div className="task-empty">{t("task_log_empty")}</div>
            : entries.map(e => (
              <div key={e.id} className="tlogitem">
                <div className="lt">{fmtStamp(e.ts)} • {e.type}{e.taskTitle ? ` • ${e.taskTitle}` : ""}</div>
                {e.details && <div className="ls">{e.details}</div>}
              </div>
            ))}
        </div>
        <div className="tmodal-footer">
          <button className="tbtn secondary" onClick={onClear} title={t("task_log_clear_title")}>{t("task_log_clear")}</button>
        </div>
      </div>
    </div>
  );
}

function TaskModal({ task, hens, onClose, onSave, showDialog, t }) {
  const isEdit = !!task;
  const [title, setTitle] = useState(task?.title || "");
  const [cat, setCat] = useState(task?.category || "galline");
  const [henId, setHenId] = useState(task?.henId || "");
  const [rec, setRec] = useState(task?.recurrence || "none");
  const [note, setNote] = useState(task?.note || "");
  const [eventDate, setEventDate] = useState(task?.recurrence === "none" ? (task?.eventDate || isoToday) : isoToday);
  const [start, setStart] = useState(task?.start || isoToday);
  const [duration, setDuration] = useState(task?.duration || "perenne");
  const [end, setEnd] = useState(task?.end || "");
  const [weekday, setWeekday] = useState(String(task?.notify?.weekday ?? 1));
  const [monthday, setMonthday] = useState(String(task?.notify?.monthday ?? 1));
  const recurring = rec !== "none";
  const showEnd = recurring && duration === "scadenza";

  function save() {
    if (!title.trim()) { showDialog(t("task_error_no_title")); return; }
    const base = { title: title.trim(), category: cat, henId: henId || "", note: note.trim(), recurrence: rec };
    if (rec === "none") { onSave({ ...base, eventDate: eventDate || isoToday, done: false }, isEdit ? task.id : null); return; }
    if (showEnd && end && end < start) { showDialog(t("task_error_end_before_start"), t("task_error_title")); return; }
    let notify = {};
    if (rec === "weekly") notify = { weekday: parseInt(weekday, 10) };
    else if (rec === "monthly") notify = { monthday: monthday === "last" ? "last" : parseInt(monthday, 10) };
    onSave({ ...base, start: start || isoToday, duration, end: showEnd ? (end || isoToday) : "", notify, doneOn: {} }, isEdit ? task.id : null);
  }

  const monthdayOpts = [];
  for (let i = 1; i <= 31; i++) monthdayOpts.push(<option key={i} value={i}>{i}</option>);
  monthdayOpts.push(<option key="last" value="last">{t("task_last_day")}</option>);

  return (
    <div className="toverlay" onClick={e => e.target.classList.contains("toverlay") && onClose()}>
      <div className="tmodal">
        <div className="tmodal-header"><h2>{isEdit ? t("task_modal_edit") : t("task_modal_new")}</h2></div>
        <div className="tgrid">
          <div className="tfield span2">
            <label>{t("task_modal_title_label")}</label>
            <input className="tinput" placeholder={t("task_modal_title_placeholder")} value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div className="tfield">
            <label>{t("task_filter_category")}</label>
            <select className="tselect" value={cat} onChange={e => setCat(e.target.value)}>
              <option value="galline">{t("task_cat_galline")}</option>
              <option value="finanze">{t("task_cat_finanze")}</option>
              <option value="casa">{t("task_cat_casa")}</option>
              <option value="varie">{t("task_cat_varie")}</option>
            </select>
          </div>
          <div className="tfield">
            <label>{t("task_modal_hen_optional")}</label>
            <select className="tselect" value={henId} onChange={e => setHenId(e.target.value)}>
              <option value="">{t("task_modal_hen_none")}</option>
              {hens.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
          </div>
          <div className="tfield span2">
            <label>{t("task_modal_recurrence")}</label>
            <select className="tselect" value={rec} onChange={e => setRec(e.target.value)}>
              <option value="none">{t("task_rec_none")}</option>
              <option value="daily">{t("task_rec_daily")}</option>
              <option value="weekly">{t("task_rec_weekly")}</option>
              <option value="monthly">{t("task_rec_monthly")}</option>
            </select>
          </div>
          {!recurring && <div className="tfield span2"><label>{t("task_modal_event_date")}</label><input type="date" className="tinput" value={eventDate} onChange={e => setEventDate(e.target.value)} /></div>}
          {recurring && <>
            <div className="tfield span2"><label>{t("task_modal_start")}</label><input type="date" className="tinput" value={start} onChange={e => setStart(e.target.value)} /></div>
            <div className="tfield span2">
              <label>{t("task_modal_duration")}</label>
              <select className="tselect" value={duration} onChange={e => setDuration(e.target.value)}>
                <option value="perenne">{t("task_dur_perenne")}</option>
                <option value="scadenza">{t("task_dur_scadenza")}</option>
              </select>
            </div>
            {showEnd && <div className="tfield span2"><label>{t("task_modal_end")}</label><input type="date" className="tinput" value={end} onChange={e => setEnd(e.target.value)} /></div>}
            {rec === "weekly" && <div className="tfield">
              <label>{t("task_modal_weekday")}</label>
              <select className="tselect" value={weekday} onChange={e => setWeekday(e.target.value)}>
                {[1,2,3,4,5,6,0].map(n => <option key={n} value={n}>{t(`task_dow_${n}`)}</option>)}
              </select>
            </div>}
            {rec === "monthly" && <div className="tfield span2"><label>{t("task_modal_monthday")}</label><select className="tselect" value={monthday} onChange={e => setMonthday(e.target.value)}>{monthdayOpts}</select></div>}
          </>}
          <div className="tfield span2">
            <label>{t("task_modal_note")}</label>
            <input className="tinput" placeholder={t("task_modal_note_placeholder")} value={note} onChange={e => setNote(e.target.value)} />
          </div>
        </div>
        <div className="tmodal-footer">
          <button className="tbtn secondary" onClick={onClose}>{t("conferma_annulla")}</button>
          <button className="tbtn" onClick={save}>{t("task_modal_save")}</button>
        </div>
      </div>
    </div>
  );
}

function PreviewPanel({ tasks, notifyTime, setNotifyTime, previewDays, setPreviewDays, t }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const days = parseInt(previewDays, 10) || 14;
    const out = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(isoToday + "T00:00:00"); d.setDate(d.getDate() + i);
      const dayISO = toISODate(d);
      for (const task of tasks) {
        if (task.recurrence !== "none" && task.duration === "scadenza" && task.end && dayISO > task.end) continue;
        let due = null;
        if (task.recurrence === "none") { if (!task.done && task.eventDate && dayISO >= task.eventDate) due = task.eventDate; }
        else {
          let cur = new Date((task.start || isoToday) + "T00:00:00");
          const lb = new Date(dayISO + "T00:00:00"); lb.setDate(lb.getDate() - 730); if (cur < lb) cur = lb;
          const ed = new Date(dayISO + "T00:00:00");
          while (cur <= ed) { const iso = toISODate(cur); if (occursOnDate(task, iso) && !isDoneOn(task, iso)) { due = iso; break; } cur.setDate(cur.getDate() + 1); }
        }
        if (!due) continue;
        out.push({ whenISO: dayISO, time: notifyTime, title: task.title, late: due < dayISO, due });
      }
    }
    out.sort((a, b) => a.whenISO.localeCompare(b.whenISO) || a.title.localeCompare(b.title));
    setItems(out);
  }, [tasks, notifyTime, previewDays]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div className="tfield" style={{ flex: "2 1 220px" }}>
          <label>{t("task_preview_time")}</label>
          <input type="time" className="tinput" value={notifyTime} onChange={e => { setNotifyTime(e.target.value); try { localStorage.setItem(NOTIFY_TIME_KEY, e.target.value); } catch {} }} />
        </div>
        <div className="tfield" style={{ flex: "1 1 160px" }}>
          <label>{t("task_preview_days")}</label>
          <select className="tselect" value={previewDays} onChange={e => setPreviewDays(e.target.value)}>
            <option value="7">7</option><option value="14">14</option><option value="30">30</option>
          </select>
        </div>
      </div>
      <div className="tfield" style={{ flex: "1 1 100%" }}>
        <label>{t("task_preview_title")}</label>
        <div className="tloglist" style={{ maxHeight: "44vh" }}>
          {items.length === 0
            ? <div className="tlogitem"><div className="lt">{t("task_preview_no_alerts_1")}{previewDays}{t("task_preview_no_alerts_2")}</div><div className="ls">{t("task_preview_no_alerts_hint")}</div></div>
            : items.map((e, i) => (
              <div key={i} className="tlogitem">
                <div className="lt">{fmtDateIT(e.whenISO)} {e.time} • <span className={`chip ${e.late ? "bad" : "warn"}`}>{e.late ? t("task_reason_late") : t("task_reason_due")}</span></div>
                <div className="ls"><strong>{e.title}</strong><br />{t("task_preview_due_from")}: {fmtDateIT(e.due)}</div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default function Task({ hens: hensProp = [], onBack }) {
  const { t } = useTranslation();

  const hens = hensProp.length > 0
    ? hensProp.map(g => ({ id: String(g.id ?? g.nome), name: g.nome }))
    : [{ id: "hen_1", name: "Nina" }, { id: "hen_2", name: "Cremina" }, { id: "hen_3", name: "Pepita" }];

  const defaultTasks = [
    { id: makeId(), title: "Controllare scorta mangime", category: "galline", henId: "", recurrence: "none", eventDate: isoToday, done: false, note: "Se sotto 1 sacco, comprare." },
    { id: makeId(), title: "Pulire abbeveratoi", category: "galline", henId: "", recurrence: "weekly", start: isoToday, duration: "perenne", notify: { weekday: 6 }, doneOn: {}, note: "Controllare alghe e calcare." }
  ];

  const [tasks, setTasksState] = useState(() => loadTasks() || defaultTasks);
  const [globalLog, setGlobalLog] = useState(() => loadGlobalLog());
  const [activeTab, setActiveTab] = useState("today");
  const [showFilters, setShowFilters] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [hen, setHen] = useState("all");
  const [forcedLateView, setForcedLateView] = useState(false);
  const [notifyTime, setNotifyTime] = useState(loadNotifyTime);
  const [previewDays, setPreviewDays] = useState("14");
  const [dialog, setDialog] = useState(null);
  const [snoozeState, setSnoozeState] = useState(null);
  const [logState, setLogState] = useState(null);
  const [modalTask, setModalTask] = useState(undefined);

  function showDialogFn(message, title) { setDialog({ message, title: title || t("task_dialog_warning") }); }

  function setTasks(upd) { const arr = typeof upd === "function" ? upd(tasks) : upd; setTasksState(arr); saveTasks(arr); }

  function logEvent(task, type, details) {
    const entry = { id: makeId(), ts: nowStamp(), taskId: task?.id || "", taskTitle: task?.title || "", type, details: details || "" };
    const newLog = [entry, ...globalLog]; setGlobalLog(newLog); saveGlobalLog(newLog);
    if (task) setTasks(prev => prev.map(tk => tk.id === task.id ? { ...tk, history: [entry, ...(Array.isArray(tk.history) ? tk.history : [])] } : tk));
  }

  function henName(id) { if (!id) return ""; const h = hens.find(x => x.id === id); return h ? h.name : ""; }
  function catLabel(c) {
    if (c === "galline") return `🥚 ${t("task_cat_galline")}`;
    if (c === "finanze") return `💰 ${t("task_cat_finanze")}`;
    if (c === "casa") return `🏠 ${t("task_cat_casa")}`;
    return `✨ ${t("task_cat_varie")}`;
  }
  function recChip(task) {
    if (!isRecurring(task)) return "";
    if (task.recurrence === "daily") return t("task_rec_daily_chip");
    const dow = [t("task_dow_0_short"),t("task_dow_1_short"),t("task_dow_2_short"),t("task_dow_3_short"),t("task_dow_4_short"),t("task_dow_5_short"),t("task_dow_6_short")];
    if (task.recurrence === "weekly") { const wd = task.notify?.weekday; return wd != null ? `${t("task_rec_weekly_chip")} • ${dow[wd]}` : t("task_rec_weekly_chip"); }
    if (task.recurrence === "monthly") { const md = task.notify?.monthday; return md === "last" ? `${t("task_rec_monthly_chip")} • ${t("task_last_day")}` : md != null ? `${t("task_rec_monthly_chip")} • ${md}` : t("task_rec_monthly_chip"); }
    return "";
  }

  function toggleDone(task) {
    if (!isRecurring(task)) {
      const nd = !task.done; const upd = { ...task, done: nd };
      logEvent(upd, nd ? t("task_log_completed") : t("task_log_reopened"), `${t("task_event_label")} ${task.eventDate || "—"}`);
      setTasks(prev => prev.map(tk => tk.id === task.id ? upd : tk)); return;
    }
    const shown = nextOccurrenceISO(task);
    if (!shown) { showDialogFn(t("task_error_no_occurrence"), t("task_info_title")); return; }
    const nv = !isDoneOn(task, shown); const upd = { ...task, doneOn: { ...(task.doneOn || {}), [shown]: nv } };
    logEvent(upd, nv ? t("task_log_completed") : t("task_log_reopened"), `${t("task_log_occurrence")}: ${shown}`);
    setTasks(prev => prev.map(tk => tk.id === task.id ? upd : tk));
  }

  function applySnooze(newIso) {
    if (!snoozeState) return;
    const { task, fromIso } = snoozeState;
    setTasks(prev => prev.map(tk => {
      if (tk.id !== task.id) return tk;
      if (!isRecurring(tk)) { const upd = { ...tk, eventDate: newIso }; logEvent(upd, t("task_log_snooze"), `${tk.eventDate} → ${newIso}`); return upd; }
      const from = snoozeFromForTarget(tk, fromIso) || fromIso;
      const upd = { ...tk, snooze: { ...(tk.snooze || {}), [from]: newIso } };
      logEvent(upd, t("task_log_snooze"), `${from} → ${newIso}`); return upd;
    }));
    setSnoozeState(null); setForcedLateView(false);
  }

  function saveTask(payload, editId) {
    if (editId) {
      setTasks(prev => prev.map(tk => {
        if (tk.id !== editId) return tk;
        const upd = { ...tk, ...payload };
        if (isRecurring(upd) && !upd.doneOn) upd.doneOn = {};
        if (!isRecurring(upd)) { upd.done = false; delete upd.doneOn; }
        logEvent(upd, t("task_log_modified"), ""); return upd;
      }));
    } else { const nt = { id: makeId(), ...payload }; setTasks(prev => [nt, ...prev]); logEvent(nt, t("task_log_created"), ""); }
    setModalTask(undefined); setForcedLateView(false);
  }

  function deleteTask(task) { logEvent(task, t("task_log_deleted"), ""); setTasks(prev => prev.filter(tk => tk.id !== task.id)); setForcedLateView(false); }

  function applyFilters(base) {
    let arr = [...base];
    if (forcedLateView) arr = arr.filter(isLate);
    else if (activeTab === "today") arr = arr.filter(tk => isToday(tk) || isLate(tk));
    else if (activeTab === "next") arr = arr.filter(isNext);
    if (!showDone) arr = arr.filter(tk => !isDoneForView(tk));
    if (cat !== "all") arr = arr.filter(tk => tk.category === cat);
    if (hen !== "all") arr = arr.filter(tk => (tk.henId || "") === hen);
    const query = q.trim().toLowerCase();
    if (query) arr = arr.filter(tk => `${tk.title} ${tk.note || ""} ${catLabel(tk.category)} ${henName(tk.henId)}`.toLowerCase().includes(query));
    arr.sort((a, b) => { const al = isLate(a), bl = isLate(b); if (al !== bl) return al ? -1 : 1; const ad = nextOccurrenceISO(a) || "9999", bd = nextOccurrenceISO(b) || "9999"; return ad !== bd ? ad.localeCompare(bd) : a.title.localeCompare(b.title); });
    return arr;
  }

  const visible = applyFilters(tasks);
  const countToday = tasks.filter(isToday).length;
  const countLate = tasks.filter(isLate).length;

  useEffect(() => {
    function onKey(e) {
      if (e.key !== "Escape") return;
      if (dialog) { setDialog(null); return; }
      if (snoozeState) { setSnoozeState(null); return; }
      if (logState) { setLogState(null); return; }
      if (modalTask !== undefined) { setModalTask(undefined); return; }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, snoozeState, logState, modalTask]);

  function renderCard(task) {
    const shown = nextOccurrenceISO(task); const late = isLate(task); const done = isDoneForView(task);
    const snoozeFrom = snoozeFromForTarget(task, shown);
    let statusChip;
    if (late) statusChip = <span className="chip bad">{t("task_stat_late")} • {shown || "?"}</span>;
    else if (!isRecurring(task) && task.eventDate) statusChip = task.eventDate === isoToday ? <span className="chip good">{t("task_tab_today")}</span> : <span className="chip warn">{task.eventDate}</span>;
    else statusChip = shown === isoToday ? <span className="chip good">{t("task_tab_today")}</span> : shown ? <span className="chip warn">{shown}</span> : <span className="chip">{t("task_no_next")}</span>;
    const metaDates = isRecurring(task)
      ? <><span className="chip">{t("task_start_label")} {task.start || "—"}</span><span className="chip">{task.duration === "scadenza" && task.end ? `${t("task_end_label")} ${task.end}` : t("task_dur_perenne_chip")}</span></>
      : <span className="chip">{t("task_event_label")} {task.eventDate || "—"}</span>;
    return (
      <div key={task.id} className="task-card">
        <div className={`task-check${done ? " done" : ""}`} onClick={() => { toggleDone(task); setForcedLateView(false); }}>
          {done && <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10.5l3.2 3.2L16.5 4.8" stroke="rgba(15,17,21,.95)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </div>
        <div className={`task-content${done ? " done-text" : ""}`}>
          <div className="task-row1">
            <div className="task-titleline">
              <div className="task-name">{task.title}</div>
              <div className="task-meta">
                <span className="chip">{catLabel(task.category)}</span>
                {statusChip}
                {snoozeFrom && <span className="chip">{t("task_snooze_from")} {snoozeFrom}</span>}
                {recChip(task) && <span className="chip">{recChip(task)}</span>}
                {metaDates}
                {task.henId && <span className="chip">→ {henName(task.henId)}</span>}
              </div>
            </div>
            <div className="task-actions">
              <button className="tbtn mini secondary" onClick={() => setSnoozeState({ task, fromIso: !isRecurring(task) ? (task.eventDate || isoToday) : (shown || isoToday) })}>{t("task_btn_snooze")}</button>
              <button className="tbtn mini secondary" onClick={() => setLogState({ task })}>📜</button>
              <button className="tbtn mini secondary" onClick={() => setModalTask(task)}>{t("task_btn_edit")}</button>
              <button className="tbtn mini secondary" onClick={() => deleteTask(task)}>{t("task_btn_delete")}</button>
            </div>
          </div>
          {task.note && <div className="task-note">{task.note}</div>}
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{css}</style>
      <div className="task-root">
        <div className="task-app">
          <div className="task-topbar">
            <div className="task-titlewrap">
              {onBack && <button className="tbtn secondary" style={{ marginBottom: 6, fontSize: 13, padding: "6px 10px" }} onClick={onBack}>{t("nav_torna_home")}</button>}
              <h1>🗒️ {t("nav_task")}</h1>
              <div className="sub">{t("task_sub")}</div>
            </div>
            <div className="task-top-actions">
              <select className="tselect" style={{ minWidth: 160 }} onChange={e => { if (e.target.value) setModalTask(null); e.target.value = ""; }} defaultValue="">
                <option value="">{t("task_quick_hen_placeholder")}</option>
                {hens.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
              </select>
              <button className="tbtn" onClick={() => setModalTask(null)}>{t("task_btn_add")}</button>
              <button className="tbtn secondary" onClick={() => setShowFilters(v => !v)}>{t("gallina_filtri_btn")}</button>
              <button className="tbtn secondary" onClick={() => setLogState({ task: null })}>📜 {t("task_log_title")}</button>
              <button className="tbtn secondary" onClick={() => setShowPreview(v => !v)}>🔔</button>
            </div>
          </div>

          <div className="task-stats">
            <div className="task-stat" title={t("task_stat_today_title")} onClick={() => { setActiveTab("today"); setForcedLateView(false); }}>
              <div className="slabel"><span className="dot good" />{t("task_stat_today")}</div>
              <div className="svalue">{countToday}</div>
            </div>
            <div className="task-stat" title={t("task_stat_late_title")} onClick={() => { setActiveTab("all"); setForcedLateView(true); setShowFilters(true); }}>
              <div className="slabel"><span className="dot bad" />{t("task_stat_late")}</div>
              <div className="svalue">{countLate}</div>
            </div>
            <div className="task-stat" title={t("task_stat_all_title")} onClick={() => { setActiveTab("all"); setForcedLateView(false); }}>
              <div className="slabel"><span className="dot" />{t("task_stat_all")}</div>
              <div className="svalue">{tasks.length}</div>
            </div>
          </div>

          <div className="task-tabs" role="tablist">
            {["today", "next", "all"].map(tab => (
              <button key={tab} className={`task-tab${activeTab === tab && !forcedLateView ? " active" : ""}`} onClick={() => { setActiveTab(tab); setForcedLateView(false); }}>
                {tab === "today" ? t("task_tab_today") : tab === "next" ? t("task_tab_next") : t("task_tab_all")}
              </button>
            ))}
          </div>

          <div className={`task-filters${showFilters ? " show" : ""}`}>
            <div className="tfield">
              <label>{t("task_filter_search")}</label>
              <input className="tinput" placeholder={t("task_filter_search_placeholder")} value={q} onChange={e => setQ(e.target.value)} />
            </div>
            <div className="tfield">
              <label>{t("task_filter_category")}</label>
              <select className="tselect" value={cat} onChange={e => setCat(e.target.value)}>
                <option value="all">{t("task_cat_tutte")}</option>
                <option value="galline">{t("task_cat_galline")}</option>
                <option value="finanze">{t("task_cat_finanze")}</option>
                <option value="casa">{t("task_cat_casa")}</option>
                <option value="varie">{t("task_cat_varie")}</option>
              </select>
            </div>
            <div className="tfield">
              <label>{t("task_filter_hen")}</label>
              <select className="tselect" value={hen} onChange={e => setHen(e.target.value)}>
                <option value="all">{t("task_filter_hen_any")}</option>
                {hens.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
              </select>
            </div>
            <div className="ttoggle">
              <div className={`tswitch${showDone ? " on" : ""}`} onClick={() => setShowDone(v => !v)} />
              <span>{t("task_filter_show_done")}</span>
            </div>
            <button className="tbtn mini" onClick={() => { setQ(""); setCat("all"); setHen("all"); setShowDone(false); setForcedLateView(false); }}>{t("task_filter_clear")}</button>
          </div>

          <div className={`task-preview${showPreview ? " show" : ""}`}>
            <PreviewPanel tasks={tasks} notifyTime={notifyTime} setNotifyTime={setNotifyTime} previewDays={previewDays} setPreviewDays={setPreviewDays} t={t} />
          </div>

          <div className="task-list">
            {visible.length === 0
              ? <div className="task-empty">{t("task_empty")}</div>
              : visible.map(renderCard)}
          </div>
        </div>
      </div>

      {dialog && <Dialog title={dialog.title} message={dialog.message} onOk={() => setDialog(null)} />}
      {snoozeState && <SnoozeModal task={snoozeState.task} fromIso={snoozeState.fromIso} onClose={() => setSnoozeState(null)} onApply={applySnooze} showDialog={showDialogFn} t={t} />}
      {logState && <LogModal task={logState.task} globalLog={globalLog} onClose={() => setLogState(null)} onClear={() => { if (logState.task) setTasks(prev => prev.map(tk => tk.id === logState.task.id ? { ...tk, history: [] } : tk)); else { setGlobalLog([]); saveGlobalLog([]); } }} t={t} />}
      {modalTask !== undefined && <TaskModal task={modalTask} hens={hens} onClose={() => setModalTask(undefined)} onSave={saveTask} showDialog={showDialogFn} t={t} />}
    </>
  );
}