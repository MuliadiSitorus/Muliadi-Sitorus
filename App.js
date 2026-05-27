import { useState, useEffect } from "react";
import LOGO from "./logo";

const DEFAULT_PERKARA = [
  { id: 1, nomor: "1007/Pdt.G/2026/PA.Kis", jenis: "Cerai Gugat", penggugat: "Ira Juliani Binti Irianto", tergugat: "Dedi Ramadani Bin Ponimin", posisi: "Penggugat", tahap: "Pembuktian", pengadilan: "PA", tglDaftar: "2026-04-29", catatan: "", honor: "", dp: "", suksesFee: "", statusBayar: "Belum" },
  { id: 2, nomor: "1218/Pdt.G/2026/PA.Kis", jenis: "Cerai Gugat", penggugat: "Santy", tergugat: "Hardiansyah", posisi: "Penggugat", tahap: "Menunggu Panggilan", pengadilan: "PA", tglDaftar: "2026-05-20", catatan: "", honor: "", dp: "", suksesFee: "", statusBayar: "Belum" },
  { id: 3, nomor: "1006/Pdt.G/2026/PA.Kis", jenis: "Cerai Gugat", penggugat: "Siti Rapida Munthe", tergugat: "Diky Pranata Bin Suriadi", posisi: "Penggugat", tahap: "Pembuktian", pengadilan: "PA", tglDaftar: "2026-04-29", catatan: "", honor: "", dp: "", suksesFee: "", statusBayar: "Belum" },
  { id: 4, nomor: "2/Pdt.G/2026/PN Kis", jenis: "PMH", penggugat: "Rusli", tergugat: "Budi Handayani & Jumin", posisi: "Tergugat", tahap: "Menunggu Putusan", pengadilan: "PN", tglDaftar: "2026-05-01", catatan: "", honor: "", dp: "", suksesFee: "", statusBayar: "Belum" },
  { id: 5, nomor: "5/Pdt.G/2026/PN Kis", jenis: "PMH", penggugat: "Rusli", tergugat: "Budi Handayani & Jumin", posisi: "Tergugat", tahap: "Kesimpulan", pengadilan: "PN", tglDaftar: "2026-01-12", catatan: "", honor: "", dp: "", suksesFee: "", statusBayar: "Belum" },
  { id: 6, nomor: "39/Pdt.G/2026/PN Kis", jenis: "Wanprestasi & PMH", penggugat: "Sri Wahyuni", tergugat: "Indra Lesmana", posisi: "Penggugat", tahap: "Replik", pengadilan: "PN", tglDaftar: "2026-03-04", catatan: "", honor: "", dp: "", suksesFee: "", statusBayar: "Belum" },
  { id: 7, nomor: "52/Pdt.G/2026/PN Kis", jenis: "PMH", penggugat: "-", tergugat: "-", posisi: "Tergugat", tahap: "Mediasi III", pengadilan: "PN", tglDaftar: "2026-04-13", catatan: "", honor: "", dp: "", suksesFee: "", statusBayar: "Belum" },
];

const DEFAULT_JADWAL = [
  { id: 1, judul: "Sidang Pertama", nomor: "1218/Pdt.G/2026/PA.Kis", tanggal: "2026-06-10", waktu: "09:00", lokasi: "PA Kisaran", keterangan: "Panggilan pertama", selesai: false },
  { id: 2, judul: "Penyerahan Kesimpulan", nomor: "5/Pdt.G/2026/PN Kis", tanggal: "2026-05-26", waktu: "09:00", lokasi: "PN Kisaran", keterangan: "Kesimpulan Para Tergugat", selesai: false },
  { id: 3, judul: "Penyerahan Replik", nomor: "39/Pdt.G/2026/PN Kis", tanggal: "2026-05-26", waktu: "10:00", lokasi: "PN Kisaran", keterangan: "Replik Penggugat", selesai: false },
];

const TAHAP_WARNA = {
  "Pembuktian": "#3b82f6", "Mediasi I": "#f59e0b", "Mediasi II": "#f59e0b",
  "Mediasi III": "#f59e0b", "Menunggu Panggilan": "#a855f7", "Menunggu Putusan": "#8b5cf6",
  "Kesimpulan": "#ef4444", "Replik": "#10b981", "Jawaban": "#06b6d4",
  "Duplik": "#ec4899", "Selesai": "#475569",
};

const TAHAP_OPTS = ["Mediasi I","Mediasi II","Mediasi III","Jawaban","Replik","Duplik","Pembuktian","Kesimpulan","Menunggu Putusan","Menunggu Panggilan","Selesai"];
const JENIS_OPTS = ["Cerai Gugat","Cerai Talak","PMH","Wanprestasi","Wanprestasi & PMH","Lainnya"];

const fmtRp = v => (!v || v == 0) ? "-" : "Rp " + Number(v).toLocaleString("id-ID");
const fmtTgl = t => !t ? "-" : new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
const sisa = p => Math.max(0, (Number(p.honor) || 0) - (Number(p.dp) || 0));
const today = new Date().toISOString().split("T")[0];

const selisih = t => {
  const d = Math.ceil((new Date(t) - new Date(today)) / 86400000);
  if (d === 0) return "Hari ini";
  if (d === 1) return "Besok";
  if (d < 0) return `${Math.abs(d)} hari lalu`;
  return `${d} hari lagi`;
};

const S = {
  body: { fontFamily: "Georgia, serif", background: "#0f172a", color: "#e2e8f0", minHeight: "100vh", maxWidth: 430, margin: "0 auto", paddingBottom: 70 },
  header: { background: "linear-gradient(135deg,#1e3a5f,#0f172a)", padding: 16, borderBottom: "1px solid #1e3a5f" },
  card: { background: "#1e293b", borderRadius: 14, padding: 14, marginBottom: 10, border: "1px solid #2d3748" },
  inp: { width: "100%", background: "#0f172a", border: "1px solid #2d3748", borderRadius: 8, padding: "9px 12px", color: "#e2e8f0", fontSize: 13, marginBottom: 10, fontFamily: "Georgia,serif", boxSizing: "border-box" },
  lbl: { fontSize: 11, color: "#64748b", marginBottom: 3, display: "block" },
  btn: (bg, color, extra = {}) => ({ background: bg, color, border: "none", borderRadius: 10, padding: 10, fontSize: 13, cursor: "pointer", fontFamily: "Georgia,serif", ...extra }),
  badge: (bg, color) => ({ fontSize: 11, background: bg, color, borderRadius: 6, padding: "3px 10px", display: "inline-block" }),
  nav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#0f172a", borderTop: "1px solid #1e293b", display: "flex", padding: "8px 0", zIndex: 100 },
};

function Badge({ color, bg, children }) {
  return <span style={S.badge(bg || color + "20", color)}>{children}</span>;
}

function Card({ children, style }) {
  return <div style={{ ...S.card, ...style }}>{children}</div>;
}

function Btn({ onClick, children, color = "white", bg = "#3b82f6", style }) {
  return <button onClick={onClick} style={{ ...S.btn(bg, color), ...style }}>{children}</button>;
}

function SecTitle({ children, color = "#64748b" }) {
  return <div style={{ fontSize: 11, color, letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 10 }}>{children}</div>;
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "#000000bb", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#1e293b", borderRadius: "20px 20px 0 0", padding: 20, width: "100%", maxWidth: 430, maxHeight: "88vh", overflowY: "auto" }}>
        <div style={{ fontSize: 16, color: "#e2e8f0", fontWeight: "bold", marginBottom: 16 }}>{title}</div>
        {children}
      </div>
    </div>
  );
}

function PerkaraForm({ data, onChange, isEdit, onDelete }) {
  return (
    <>
      {[["Nomor Perkara", "nomor", "text"], ["Penggugat", "penggugat", "text"], ["Tergugat", "tergugat", "text"], ["Tanggal Daftar", "tglDaftar", "date"]].map(([l, k, t]) => (
        <div key={k}><label style={S.lbl}>{l}</label><input type={t} value={data[k] || ""} onChange={e => onChange({ ...data, [k]: e.target.value })} style={S.inp} /></div>
      ))}
      {[["Jenis Perkara", "jenis", JENIS_OPTS], ["Posisi Klien", "posisi", ["Penggugat", "Tergugat"]], ["Pengadilan", "pengadilan", ["PA", "PN"]], ["Tahap Sidang", "tahap", TAHAP_OPTS]].map(([l, k, opts]) => (
        <div key={k}><label style={S.lbl}>{l}</label>
          <select value={data[k] || opts[0]} onChange={e => onChange({ ...data, [k]: e.target.value })} style={S.inp}>
            {opts.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      ))}
      <div style={{ fontSize: 13, color: "#f59e0b", margin: "10px 0 8px" }}>💰 Biaya & Honorarium</div>
      {[["Honor Jasa (Rp)", "honor"], ["DP / Uang Muka (Rp)", "dp"], ["Sukses Fee (Rp)", "suksesFee"]].map(([l, k]) => (
        <div key={k}><label style={S.lbl}>{l}</label><input type="number" value={data[k] || ""} onChange={e => onChange({ ...data, [k]: e.target.value })} style={S.inp} placeholder="0" /></div>
      ))}
      <div><label style={S.lbl}>Status Pembayaran</label>
        <select value={data.statusBayar || "Belum"} onChange={e => onChange({ ...data, statusBayar: e.target.value })} style={S.inp}>
          {["Belum", "DP", "Lunas"].map(o => <option key={o}>{o}</option>)}
        </select>
      </div>
      {isEdit && onDelete && (
        <Btn onClick={onDelete} bg="#ef444420" color="#ef4444" style={{ width: "100%", marginTop: 4, border: "1px solid #ef444450" }}>🗑 Hapus Perkara</Btn>
      )}
    </>
  );
}

function JadwalForm({ data, onChange }) {
  return (
    <>
      {[["Judul / Agenda", "judul", "text"], ["Nomor Perkara", "nomor", "text"], ["Tanggal", "tanggal", "date"], ["Waktu", "waktu", "time"], ["Lokasi", "lokasi", "text"], ["Keterangan", "keterangan", "text"]].map(([l, k, t]) => (
        <div key={k}><label style={S.lbl}>{l}</label><input type={t} value={data[k] || ""} onChange={e => onChange({ ...data, [k]: e.target.value })} style={S.inp} /></div>
      ))}
    </>
  );
}

export default function App() {
  const [perkara, setPerkara] = useState(() => {
    try { const s = localStorage.getItem("ms_perkara"); return s ? JSON.parse(s) : DEFAULT_PERKARA; } catch { return DEFAULT_PERKARA; }
  });
  const [jadwal, setJadwal] = useState(() => {
    try { const s = localStorage.getItem("ms_jadwal"); return s ? JSON.parse(s) : DEFAULT_JADWAL; } catch { return DEFAULT_JADWAL; }
  });
  const [tab, setTab] = useState("dashboard");
  const [selected, setSelected] = useState(null);
  const [filterPN, setFilterPN] = useState("SEMUA");
  const [modal, setModal] = useState(null);
  const [formP, setFormP] = useState({});
  const [formJ, setFormJ] = useState({});
  const [catatanText, setCatatanText] = useState("");

  useEffect(() => { localStorage.setItem("ms_perkara", JSON.stringify(perkara)); }, [perkara]);
  useEffect(() => { localStorage.setItem("ms_jadwal", JSON.stringify(jadwal)); }, [jadwal]);

  const closeModal = () => setModal(null);
  const hariIni = jadwal.filter(j => j.tanggal === today && !j.selesai);
  const mendatang = jadwal.filter(j => j.tanggal > today && !j.selesai).sort((a, b) => a.tanggal.localeCompare(b.tanggal));
  const perkaraList = filterPN === "SEMUA" ? perkara : perkara.filter(p => p.pengadilan === filterPN);

  const goDetail = p => { setSelected(p); setTab("detail"); };
  const selesaiJ = id => setJadwal(jadwal.map(j => j.id === id ? { ...j, selesai: true } : j));
  const hapusJ = id => { if (window.confirm("Hapus jadwal ini?")) setJadwal(jadwal.filter(j => j.id !== id)); };
  const hapusP = id => { if (window.confirm("Hapus perkara ini?")) { setPerkara(perkara.filter(p => p.id !== id)); setTab("perkara"); closeModal(); } };

  const saveP = isEdit => {
    if (!formP.nomor) { alert("Nomor perkara wajib diisi!"); return; }
    if (isEdit) {
      setPerkara(perkara.map(p => p.id === formP.id ? { ...formP } : p));
      if (selected?.id === formP.id) setSelected({ ...formP });
    } else {
      setPerkara([...perkara, { ...formP, id: Date.now(), catatan: "" }]);
    }
    closeModal();
  };

  const saveJ = isEdit => {
    if (!formJ.judul || !formJ.tanggal) { alert("Judul dan tanggal wajib diisi!"); return; }
    if (isEdit) setJadwal(jadwal.map(j => j.id === formJ.id ? { ...formJ } : j));
    else setJadwal([...jadwal, { ...formJ, id: Date.now(), selesai: false }]);
    closeModal();
  };

  const saveCatatan = () => {
    const upd = { ...selected, catatan: catatanText };
    setPerkara(perkara.map(p => p.id === selected.id ? upd : p));
    setSelected(upd);
    closeModal();
  };

  const tHonor = perkara.reduce((s, p) => s + (Number(p.honor) || 0), 0);
  const tDP = perkara.reduce((s, p) => s + (Number(p.dp) || 0), 0);
  const tSisa = perkara.reduce((s, p) => s + sisa(p), 0);
  const tSukses = perkara.reduce((s, p) => s + (Number(p.suksesFee) || 0), 0);

  const navItems = [
    { id: "dashboard", icon: "🏠", label: "Beranda" },
    { id: "perkara", icon: "⚖️", label: "Perkara" },
    { id: "jadwal", icon: "📅", label: "Jadwal" },
    { id: "keuangan", icon: "💰", label: "Keuangan" },
  ];

  const activeTab = tab === "detail" ? null : tab;

  return (
    <div style={S.body}>
      {/* HEADER */}
      <div style={S.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <img src={LOGO} alt="Logo" style={{ width: 52, height: 52, borderRadius: "50%", border: "2px solid #c9a84c", objectFit: "cover" }} />
          <div>
            <div style={{ fontSize: 16, color: "#e2e8f0", fontWeight: "bold" }}>MULIADI SITORUS, S.H.</div>
            <div style={{ fontSize: 11, color: "#c9a84c", letterSpacing: 1 }}>Advocate & Legal Consultant</div>
            <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>Jl. Walet, Kel. Karang Anyer, Kec. Kisaran Timur</div>
            <div style={{ fontSize: 10, color: "#475569" }}>Kab. Asahan · 081370720749</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[{ l: "PA Kisaran", v: perkara.filter(p => p.pengadilan === "PA").length, c: "#10b981" },
            { l: "PN Kisaran", v: perkara.filter(p => p.pengadilan === "PN").length, c: "#3b82f6" },
            { l: "Jadwal", v: mendatang.length + hariIni.length, c: "#f59e0b" },
            { l: "Total", v: perkara.length, c: "#c9a84c" }].map(s => (
            <div key={s.l} style={{ flex: 1, background: "#1e293b", borderRadius: 10, padding: "8px 4px", textAlign: "center", border: `1px solid ${s.c}30` }}>
              <div style={{ fontSize: 18, color: s.c, fontWeight: "bold" }}>{s.v}</div>
              <div style={{ fontSize: 9, color: "#64748b", marginTop: 1 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "14px 14px 0" }}>

        {/* DASHBOARD */}
        {tab === "dashboard" && <>
          {hariIni.length > 0 && <>
            <SecTitle color="#ef4444">🔴 Hari Ini</SecTitle>
            {hariIni.map(j => (
              <Card key={j.id} style={{ background: "linear-gradient(135deg,#1e3a5f,#1e293b)", borderColor: "#ef444440" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: "bold" }}>{j.judul}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 2, fontFamily: "monospace" }}>{j.nomor}</div>
                    <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 6 }}>⏰ {j.waktu} · 📍 {j.lokasi}</div>
                  </div>
                  <Btn onClick={() => selesaiJ(j.id)} bg="#10b981" style={{ padding: "6px 10px", fontSize: 11 }}>✓</Btn>
                </div>
              </Card>
            ))}
          </>}

          <SecTitle style={{ marginTop: 16 }}>📅 Jadwal Mendatang</SecTitle>
          {!mendatang.length
            ? <div style={{ color: "#334155", fontSize: 13, textAlign: "center", padding: 16, fontStyle: "italic" }}>Tidak ada jadwal mendatang</div>
            : mendatang.slice(0, 4).map(j => (
              <Card key={j.id}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: "bold" }}>{j.judul}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 2, fontFamily: "monospace" }}>{j.nomor}</div>
                    <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                      <Badge color="#3b82f6">📅 {fmtTgl(j.tanggal)}</Badge>
                      {j.waktu && <Badge color="#f59e0b">⏰ {j.waktu}</Badge>}
                      <Badge color="#f59e0b" bg="#f59e0b15">{selisih(j.tanggal)}</Badge>
                    </div>
                    {j.lokasi && <div style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>📍 {j.lokasi}</div>}
                  </div>
                </div>
              </Card>
            ))}

          <SecTitle style={{ marginTop: 16 }}>⚡ Prioritas</SecTitle>
          {perkara.filter(p => ["Kesimpulan","Replik","Jawaban","Pembuktian","Duplik"].includes(p.tahap)).map(p => (
            <Card key={p.id} style={{ cursor: "pointer" }} onClick={() => goDetail(p)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace" }}>{p.nomor}</div>
                  <div style={{ fontSize: 13, marginTop: 3 }}>{p.penggugat} vs {p.tergugat}</div>
                </div>
                <Badge color={TAHAP_WARNA[p.tahap] || "#64748b"} style={{ marginLeft: 8 }}>{p.tahap}</Badge>
              </div>
            </Card>
          ))}
        </>}

        {/* PERKARA */}
        {tab === "perkara" && <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ display: "flex", gap: 6 }}>
              {["SEMUA","PA","PN"].map(f => (
                <button key={f} onClick={() => setFilterPN(f)} style={{ background: filterPN === f ? "#3b82f6" : "#1e293b", border: "none", borderRadius: 8, padding: "6px 14px", color: filterPN === f ? "white" : "#64748b", fontSize: 12, cursor: "pointer" }}>{f}</button>
              ))}
            </div>
            <Btn onClick={() => { setFormP({ jenis: "Cerai Gugat", posisi: "Penggugat", pengadilan: "PA", tahap: "Mediasi I", statusBayar: "Belum" }); setModal("addP"); }} style={{ padding: "8px 14px", fontSize: 12 }}>+ Tambah</Btn>
          </div>
          {perkaraList.map(p => {
            const pc = p.pengadilan === "PA" ? "#10b981" : "#3b82f6";
            const tc = TAHAP_WARNA[p.tahap] || "#64748b";
            return (
              <Card key={p.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <Badge color={pc}>{p.pengadilan} Kisaran</Badge>
                  <Badge color={tc}>{p.tahap}</Badge>
                </div>
                <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 4 }}>{p.nomor}</div>
                <div style={{ fontSize: 13, marginBottom: 3 }}><span style={{ color: "#94a3b8" }}>P: </span>{p.penggugat}</div>
                <div style={{ fontSize: 13, marginBottom: 8 }}><span style={{ color: "#94a3b8" }}>T: </span>{p.tergugat}</div>
                {p.honor && <div style={{ fontSize: 11, color: "#c9a84c", marginBottom: 6 }}>💰 {fmtRp(p.honor)} · DP: {fmtRp(p.dp)} · Sisa: {fmtRp(sisa(p))}</div>}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Badge color={p.posisi === "Penggugat" ? "#10b981" : "#ef4444"}>{p.posisi}</Badge>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => { setFormP({ ...p }); setModal("editP"); }} style={{ background: "#f59e0b20", border: "1px solid #f59e0b40", borderRadius: 8, padding: "5px 10px", color: "#f59e0b", fontSize: 11, cursor: "pointer" }}>✏️ Edit</button>
                    <button onClick={() => goDetail(p)} style={{ background: "#3b82f620", border: "1px solid #3b82f640", borderRadius: 8, padding: "5px 10px", color: "#3b82f6", fontSize: 11, cursor: "pointer" }}>Detail →</button>
                  </div>
                </div>
              </Card>
            );
          })}
        </>}

        {/* JADWAL */}
        {tab === "jadwal" && <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 13, color: "#94a3b8" }}>Semua Jadwal Sidang</div>
            <Btn onClick={() => { setFormJ({ selesai: false }); setModal("addJ"); }} bg="#f59e0b" style={{ padding: "8px 14px", fontSize: 12 }}>+ Jadwal</Btn>
          </div>
          {jadwal.filter(j => !j.selesai).sort((a, b) => a.tanggal.localeCompare(b.tanggal)).map(j => (
            <Card key={j.id}>
              <div style={{ fontSize: 14, fontWeight: "bold" }}>{j.judul}</div>
              {j.nomor && <div style={{ fontSize: 11, color: "#64748b", marginTop: 2, fontFamily: "monospace" }}>{j.nomor}</div>}
              <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                <Badge color="#3b82f6">📅 {fmtTgl(j.tanggal)}</Badge>
                {j.waktu && <Badge color="#f59e0b">⏰ {j.waktu}</Badge>}
                <Badge color="#f59e0b" bg="#f59e0b15">{selisih(j.tanggal)}</Badge>
              </div>
              {j.lokasi && <div style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>📍 {j.lokasi}</div>}
              {j.keterangan && <div style={{ fontSize: 12, color: "#475569", marginTop: 3, fontStyle: "italic" }}>{j.keterangan}</div>}
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <Btn onClick={() => selesaiJ(j.id)} bg="#10b981" style={{ flex: 2, padding: 8, fontSize: 12 }}>✓ Selesai</Btn>
                <button onClick={() => { setFormJ({ ...j }); setModal("editJ"); }} style={{ flex: 1, background: "#f59e0b20", border: "1px solid #f59e0b40", borderRadius: 10, padding: 8, color: "#f59e0b", fontSize: 12, cursor: "pointer" }}>✏️</button>
                <button onClick={() => hapusJ(j.id)} style={{ flex: 1, background: "#ef444420", border: "1px solid #ef444440", borderRadius: 10, padding: 8, color: "#ef4444", fontSize: 12, cursor: "pointer" }}>🗑</button>
              </div>
            </Card>
          ))}
          {jadwal.filter(j => j.selesai).length > 0 && <>
            <SecTitle style={{ marginTop: 16, color: "#334155" }}>✓ Selesai</SecTitle>
            {jadwal.filter(j => j.selesai).map(j => (
              <div key={j.id} style={{ ...S.card, opacity: 0.4, borderColor: "#1e293b" }}>
                <div style={{ fontSize: 13, color: "#475569", textDecoration: "line-through" }}>{j.judul}</div>
                <div style={{ fontSize: 11, color: "#334155" }}>{fmtTgl(j.tanggal)}</div>
                <button onClick={() => hapusJ(j.id)} style={{ background: "#ef444420", border: "1px solid #ef444440", borderRadius: 8, padding: "5px 10px", color: "#ef4444", fontSize: 11, cursor: "pointer", marginTop: 8 }}>Hapus</button>
              </div>
            ))}
          </>}
        </>}

        {/* KEUANGAN */}
        {tab === "keuangan" && <>
          <Card style={{ background: "linear-gradient(135deg,#1e3a5f,#1e293b)", borderColor: "#c9a84c40", marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: "#c9a84c", marginBottom: 12 }}>💰 Ringkasan Keuangan</div>
            {[["Total Honor", tHonor, "#10b981"], ["Total DP Masuk", tDP, "#3b82f6"], ["Total Sisa", tSisa, "#ef4444"], ["Potensi Sukses Fee", tSukses, "#c9a84c"]].map(([l, v, c]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1e293b" }}>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>{l}</span>
                <span style={{ fontSize: 13, color: c, fontWeight: "bold" }}>{fmtRp(v)}</span>
              </div>
            ))}
          </Card>
          {perkara.map(p => {
            const sc = p.statusBayar === "Lunas" ? "#10b981" : p.statusBayar === "DP" ? "#f59e0b" : "#ef4444";
            return (
              <Card key={p.id}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace" }}>{p.nomor}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{p.penggugat} vs {p.tergugat}</div>
                  </div>
                  <Badge color={sc}>{p.statusBayar || "Belum"}</Badge>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {[["Honor", p.honor, "#e2e8f0"], ["DP Masuk", p.dp, "#10b981"], ["Sisa", sisa(p), "#ef4444"], ["Sukses Fee", p.suksesFee, "#c9a84c"]].map(([l, v, c]) => (
                    <div key={l} style={{ background: "#0f172a", borderRadius: 10, padding: 10 }}>
                      <div style={{ fontSize: 10, color: "#475569" }}>{l}</div>
                      <div style={{ fontSize: 12, color: c, fontWeight: "bold", marginTop: 3 }}>{fmtRp(v)}</div>
                    </div>
                  ))}
                </div>
                <button onClick={() => { setFormP({ ...p }); setModal("editP"); }} style={{ width: "100%", background: "#f59e0b20", border: "1px solid #f59e0b40", borderRadius: 8, padding: 8, color: "#f59e0b", fontSize: 12, cursor: "pointer", marginTop: 10, fontFamily: "Georgia,serif" }}>✏️ Edit Biaya</button>
              </Card>
            );
          })}
        </>}

        {/* DETAIL */}
        {tab === "detail" && selected && <>
          <button onClick={() => setTab("perkara")} style={{ background: "none", border: "none", color: "#3b82f6", fontSize: 13, cursor: "pointer", marginBottom: 14, padding: 0, fontFamily: "Georgia,serif" }}>← Kembali</button>
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <Badge color={selected.pengadilan === "PA" ? "#10b981" : "#3b82f6"}>{selected.pengadilan} Kisaran</Badge>
              <button onClick={() => { setFormP({ ...selected }); setModal("editP"); }} style={{ background: "#f59e0b20", border: "1px solid #f59e0b40", borderRadius: 8, padding: "4px 12px", color: "#f59e0b", fontSize: 12, cursor: "pointer" }}>✏️ Edit</button>
            </div>
            <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace", marginBottom: 8 }}>{selected.nomor}</div>
            {[["Jenis", selected.jenis], ["Penggugat", selected.penggugat], ["Tergugat", selected.tergugat], ["Posisi", selected.posisi], ["Tgl Daftar", fmtTgl(selected.tglDaftar)]].map(([l, v]) => (
              <div key={l} style={{ fontSize: 13, color: "#94a3b8", marginBottom: 4 }}>{l}: <span style={{ color: l === "Posisi" ? (v === "Penggugat" ? "#10b981" : "#ef4444") : "#e2e8f0" }}>{v}</span></div>
            ))}
            <div style={{ marginTop: 10, background: (TAHAP_WARNA[selected.tahap] || "#64748b") + "15", borderRadius: 10, padding: "8px 12px", border: `1px solid ${TAHAP_WARNA[selected.tahap] || "#64748b"}30` }}>
              <div style={{ fontSize: 12, color: TAHAP_WARNA[selected.tahap] || "#64748b" }}>Tahap: {selected.tahap}</div>
            </div>
          </Card>

          <Card style={{ borderColor: "#c9a84c30" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div style={{ fontSize: 13, color: "#c9a84c" }}>💰 Biaya & Honorarium</div>
              <button onClick={() => { setFormP({ ...selected }); setModal("editP"); }} style={{ background: "#c9a84c20", border: "1px solid #c9a84c40", borderRadius: 8, padding: "4px 10px", color: "#c9a84c", fontSize: 11, cursor: "pointer" }}>Edit</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[["Honor Jasa", selected.honor, "#e2e8f0"], ["DP Masuk", selected.dp, "#10b981"], ["Sisa", sisa(selected), "#ef4444"], ["Sukses Fee", selected.suksesFee, "#c9a84c"]].map(([l, v, c]) => (
                <div key={l} style={{ background: "#0f172a", borderRadius: 10, padding: 10 }}>
                  <div style={{ fontSize: 10, color: "#475569" }}>{l}</div>
                  <div style={{ fontSize: 13, color: c, fontWeight: "bold", marginTop: 3 }}>{fmtRp(v)}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, textAlign: "center" }}>
              <Badge color={selected.statusBayar === "Lunas" ? "#10b981" : selected.statusBayar === "DP" ? "#f59e0b" : "#ef4444"}>Status: {selected.statusBayar || "Belum Bayar"}</Badge>
            </div>
          </Card>

          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 13, color: "#94a3b8" }}>📝 Catatan</div>
              <button onClick={() => { setCatatanText(selected.catatan || ""); setModal("catatan"); }} style={{ background: "#3b82f620", border: "1px solid #3b82f640", borderRadius: 8, padding: "4px 12px", color: "#3b82f6", fontSize: 11, cursor: "pointer" }}>Edit</button>
            </div>
            <div style={{ fontSize: 13, color: selected.catatan ? "#94a3b8" : "#334155", fontStyle: selected.catatan ? "normal" : "italic", lineHeight: 1.6 }}>{selected.catatan || "Belum ada catatan"}</div>
          </Card>

          <Card>
            <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 10 }}>📅 Jadwal Terkait</div>
            {jadwal.filter(j => j.nomor === selected.nomor && !j.selesai).length === 0
              ? <div style={{ fontSize: 13, color: "#334155", fontStyle: "italic" }}>Tidak ada jadwal</div>
              : jadwal.filter(j => j.nomor === selected.nomor && !j.selesai).map(j => (
                <div key={j.id} style={{ background: "#0f172a", borderRadius: 10, padding: 10, marginBottom: 8 }}>
                  <div style={{ fontSize: 13 }}>{j.judul}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>{fmtTgl(j.tanggal)} · {j.waktu} · {selisih(j.tanggal)}</div>
                </div>
              ))}
          </Card>
        </>}
      </div>

      {/* MODALS */}
      {modal === "addP" && <Modal title="Tambah Perkara Baru" onClose={closeModal}>
        <PerkaraForm data={formP} onChange={setFormP} isEdit={false} />
        <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
          <Btn onClick={closeModal} bg="#0f172a" color="#64748b" style={{ flex: 1, border: "1px solid #2d3748" }}>Batal</Btn>
          <Btn onClick={() => saveP(false)} style={{ flex: 2, fontWeight: "bold" }}>Simpan</Btn>
        </div>
      </Modal>}

      {modal === "editP" && <Modal title="Edit Perkara" onClose={closeModal}>
        <PerkaraForm data={formP} onChange={setFormP} isEdit={true} onDelete={() => hapusP(formP.id)} />
        <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
          <Btn onClick={closeModal} bg="#0f172a" color="#64748b" style={{ flex: 1, border: "1px solid #2d3748" }}>Batal</Btn>
          <Btn onClick={() => saveP(true)} style={{ flex: 2, fontWeight: "bold" }}>Simpan Perubahan</Btn>
        </div>
      </Modal>}

      {modal === "addJ" && <Modal title="Tambah Jadwal Sidang" onClose={closeModal}>
        <JadwalForm data={formJ} onChange={setFormJ} />
        <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
          <Btn onClick={closeModal} bg="#0f172a" color="#64748b" style={{ flex: 1, border: "1px solid #2d3748" }}>Batal</Btn>
          <Btn onClick={() => saveJ(false)} bg="#f59e0b" color="#0f172a" style={{ flex: 2, fontWeight: "bold" }}>Simpan</Btn>
        </div>
      </Modal>}

      {modal === "editJ" && <Modal title="Edit Jadwal" onClose={closeModal}>
        <JadwalForm data={formJ} onChange={setFormJ} />
        <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
          <Btn onClick={closeModal} bg="#0f172a" color="#64748b" style={{ flex: 1, border: "1px solid #2d3748" }}>Batal</Btn>
          <Btn onClick={() => saveJ(true)} bg="#f59e0b" color="#0f172a" style={{ flex: 2, fontWeight: "bold" }}>Simpan</Btn>
          <Btn onClick={() => { hapusJ(formJ.id); closeModal(); }} bg="#ef444420" color="#ef4444" style={{ flex: 1, border: "1px solid #ef444450" }}>🗑</Btn>
        </div>
      </Modal>}

      {modal === "catatan" && <Modal title="📝 Catatan Perkara" onClose={closeModal}>
        <textarea value={catatanText} onChange={e => setCatatanText(e.target.value)} rows={6} style={{ ...S.inp, resize: "vertical", marginBottom: 12 }} placeholder="Tulis catatan di sini..." />
        <div style={{ display: "flex", gap: 10 }}>
          <Btn onClick={closeModal} bg="#0f172a" color="#64748b" style={{ flex: 1, border: "1px solid #2d3748" }}>Batal</Btn>
          <Btn onClick={saveCatatan} style={{ flex: 2, fontWeight: "bold" }}>Simpan</Btn>
        </div>
      </Modal>}

      {/* BOTTOM NAV */}
      <div style={S.nav}>
        {navItems.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, background: "none", border: "none", cursor: "pointer", padding: "4px 0", fontFamily: "Georgia,serif" }}>
            <div style={{ fontSize: 20 }}>{t.icon}</div>
            <div style={{ fontSize: 10, color: activeTab === t.id ? "#3b82f6" : "#475569", marginTop: 2 }}>{t.label}</div>
            {activeTab === t.id && <div style={{ width: 16, height: 2, background: "#3b82f6", borderRadius: 2, margin: "3px auto 0" }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
