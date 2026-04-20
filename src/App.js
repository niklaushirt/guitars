import { useState, useEffect, useCallback, useRef } from "react";

const STORAGE_KEY = "guitar-collection-v2";

/* ═══════════════════════════════════════════
   ADMIN CREDENTIALS — change password here
   ═══════════════════════════════════════════ */
const ADMIN_USER = "admin";
const ADMIN_PASS = "Jascamv1!";  // ← set your password here

const DEFAULT_GUITARS = [
  {
    id: "demo-1",
    brand: "Fender",
    type: "Telecaster",
    year: "1972",
    color: "White Blonde",
    notes: "All-original finish, maple neck. Absolute dream machine. Neck Pickup recently rewound by Niklaus Hirt, sounds incredible. Neck refretted and plecked by Gitarrenwerk, Switzerland.",
    images: [
      "./PICS/1972_TELE_WHT.png",
   
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1975",
    color: "Blonde",
    notes: "1975 Fender Telecaster, blonde. Made in USA. This guitar is all original, except for the switch tip and some redone solder joints. Very early '75 production ('75 bridge pickup and neck codes, 47th week of '74 pot codes). Plenty of mojo and wear, but excellent frets and a well rounded and balanced neck profile make it a very good player. Comes with its original black tolex Fender hardshell case (the previous owner housed a Strat in it for many years). Weighs only 3.5kg!",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Stratocaster",
    year: "1973",
    color: "Sunburst",
    notes: "1973/74 Fender Stratocaster, sunburst. Made in USA. This guitar was heavily modified, please read carefully. The guitar consists of a 1973 / 1974 neck that was nicely refinished with nitro lacquer with a replacement body (most likely MIJ from the 1970s, also refinished with nitro lacquer), a 70s tremolo and a set of Fender pickups and electronics from 1987 and recent Fender F tuners. It features a horrible logo with a fake serial number (E939190) and a bad font. You essentially buy the neck at the price of a cheap MIJ guitar. Great guitar once you can look past the logo! Weighs 3.65kg.",
    images: [
      "/PICS/1973_STRAT_SB.webp",
      "/PICS/1973_STRAT_SB_1.avif",
      "/PICS/1973_STRAT_SB_2.avif",
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1978",
    color: "Blonde",
    notes: "1978 Fender Telecaster, xxxxx. ",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },
    {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1978",
    color: "Blonde",
    notes: "1978 Fender Telecaster, xxxxx. ",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1978",
    color: "Blonde",
    notes: "1978 Fender Telecaster, xxxxx. ",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1978",
    color: "Blonde",
    notes: "1978 Fender Telecaster, xxxxx. ",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1978",
    color: "Blonde",
    notes: "1978 Fender Telecaster, xxxxx. ",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1978",
    color: "Blonde",
    notes: "1978 Fender Telecaster, xxxxx. ",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },
  {
    id: "demo-2",
    brand: "Fender",
    type: "Telecaster",
    year: "1978",
    color: "Blonde",
    notes: "1978 Fender Telecaster, xxxxx. ",
    images: [
      "./PICS/1973_TELE_BLND_1.webp",
      "./PICS/1973_TELE_BLND_2.webp",
      "./PICS/1973_TELE_BLND_3.webp",
      "./PICS/1973_TELE_BLND_4.webp",
    ],
  },

];

/* ─── helpers ─── */
const uid = () => crypto.randomUUID?.() || `g-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

async function loadGuitars() {
  try {
    const r = await window.storage.get(STORAGE_KEY);
    if (r?.value) return JSON.parse(r.value);
  } catch {}
  return DEFAULT_GUITARS;
}
async function saveGuitars(guitars) {
  try { await window.storage.set(STORAGE_KEY, JSON.stringify(guitars)); } catch {}
}

/* ─── palette & constants ─── */
const P = {
  cream:       "#FFF8E7",
  creamDark:   "#F5EBCF",
  paper:       "#FFFDF5",
  warmBlack:   "#2C2416",
  warmBrown:   "#5C4A32",
  warmBrownLt: "#8B7355",
  daphneBlue:  "#6ABED8",
  surfGreen:   "#5FBFAA",
  fiestaRed:   "#D64541",
  butterscotch:"#E8B84B",
  sunburst:    "#B8722D",
  gold:        "#C9A84C",
  rust:        "#B85C38",
};

/* ─── Google Fonts link (injected once) ─── */
const FONT_LINK = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=DM+Serif+Display:ital@0;1&display=swap');
`;

/* ═══════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════ */
export default function GuitarShowcase() {
  const [guitars, setGuitars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("gallery"); // gallery | form
  const [editGuitar, setEditGuitar] = useState(null);
  const [selectedGuitar, setSelectedGuitar] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    loadGuitars().then((g) => { setGuitars(g); setLoading(false); });
  }, []);

  const persist = useCallback((next) => { setGuitars(next); saveGuitars(next); }, []);

  const handleSave = (guitar) => {
    const exists = guitars.find((g) => g.id === guitar.id);
    const next = exists
      ? guitars.map((g) => (g.id === guitar.id ? guitar : g))
      : [...guitars, { ...guitar, id: uid() }];
    persist(next);
    setView("gallery");
    setEditGuitar(null);
  };

  const handleDelete = (id) => {
    persist(guitars.filter((g) => g.id !== id));
    setDeleteConfirm(null);
    setSelectedGuitar(null);
  };

  const openAdd = () => { setEditGuitar(null); setView("form"); };
  const openEdit = (g) => { setEditGuitar(g); setView("form"); };

  return (
    <div style={styles.root}>
      <style>{FONT_LINK}{globalCSS}</style>

      {/* ── HEADER ── */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.headerRule} />
          <div style={styles.headerStars}>★ ★ ★</div>
          <h1 style={styles.title}>Nik's Guitar Collection</h1>
          <p style={styles.subtitle}>Fine Electric Instruments — Curated Since 1972</p>
          <div style={styles.headerStars}>★ ★ ★</div>
          <div style={styles.headerRule} />
        </div>
      </header>

      {/* ── NAV ── */}
      <nav style={styles.nav}>
        <button
          style={{ ...styles.navBtn, ...(view === "gallery" ? styles.navBtnActive : {}) }}
          onClick={() => { setView("gallery"); setEditGuitar(null); }}
        >
          ♦ Collection Gallery
        </button>
        {isAdmin && (
          <button
            style={{ ...styles.navBtn, ...(view === "form" ? styles.navBtnActive : {}) }}
            onClick={openAdd}
          >
            ♦ Add New Guitar
          </button>
        )}
        {/* <button
          style={{ ...styles.navBtn, ...styles.navBtnLogin }}
          onClick={() => { if (isAdmin) { setIsAdmin(false); setView("gallery"); setEditGuitar(null); } else { setShowLogin(true); } }}
        >
          {isAdmin ? "⚷ Logout" : "⚷ Admin Login"}
        </button> */}
      </nav>

      {/* ── CONTENT ── */}
      <main style={styles.main}>
        {loading ? (
          <p style={styles.loadingText}>Loading your collection...</p>
        ) : view === "form" && isAdmin ? (
          <GuitarForm
            guitar={editGuitar}
            onSave={handleSave}
            onCancel={() => { setView("gallery"); setEditGuitar(null); }}
          />
        ) : (
          <>
            {guitars.length === 0 && (
              <div style={styles.emptyState}>
                <p style={styles.emptyIcon}>🎸</p>
                <p style={styles.emptyText}>{isAdmin ? "Your collection is empty." : "No guitars in the collection yet."}</p>
                {isAdmin && <button style={styles.emptyBtn} onClick={openAdd}>Add Your First Guitar</button>}
              </div>
            )}
            <div style={styles.grid}>
              {guitars.map((g) => (
                <GuitarCard
                  key={g.id}
                  guitar={g}
                  isAdmin={isAdmin}
                  onSelect={() => setSelectedGuitar(g)}
                  onEdit={() => openEdit(g)}
                  onDelete={() => setDeleteConfirm(g.id)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* ── DETAIL MODAL ── */}
      {selectedGuitar && (
        <DetailModal
          guitar={selectedGuitar}
          isAdmin={isAdmin}
          onClose={() => setSelectedGuitar(null)}
          onEdit={() => { setSelectedGuitar(null); openEdit(selectedGuitar); }}
          onDelete={() => { setDeleteConfirm(selectedGuitar.id); }}
        />
      )}

      {/* ── DELETE CONFIRM ── */}
      {deleteConfirm && (
        <div style={styles.overlay} onClick={() => setDeleteConfirm(null)}>
          <div style={styles.confirmBox} onClick={(e) => e.stopPropagation()}>
            <p style={styles.confirmText}>Remove this guitar from your collection?</p>
            <div style={styles.confirmBtns}>
              <button style={styles.confirmCancel} onClick={() => setDeleteConfirm(null)}>Keep It</button>
              <button style={styles.confirmDelete} onClick={() => handleDelete(deleteConfirm)}>Remove</button>
            </div>
          </div>
        </div>
      )}

      {/* ── LOGIN MODAL ── */}
      {showLogin && (
        <LoginModal
          onSuccess={() => { setIsAdmin(true); setShowLogin(false); }}
          onClose={() => setShowLogin(false)}
        />
      )}

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <div style={styles.footerRule} />
        <p style={styles.footerText}>Est. Motier, Switzerland — Handpicked Instruments</p>
      </footer>
    </div>
  );
}

/* ═══════════════════════════════════════════
   GUITAR CARD
   ═══════════════════════════════════════════ */
function GuitarCard({ guitar, isAdmin, onSelect, onEdit, onDelete }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [imgError, setImgError] = useState({});
  const imgs = guitar.images?.filter((_, i) => !imgError[i]) || [];
  const hasImg = imgs.length > 0;

  const colorDot = getColorDot(guitar.color);

  return (
    <div style={styles.card} className="guitar-card" onClick={onSelect}>
      {/* image area */}
      <div style={styles.cardImgWrap}>
        {hasImg ? (
          <>
            <img
              src={guitar.images[imgIdx]}
              alt={`${guitar.brand} ${guitar.type}`}
              style={styles.cardImg}
              onError={() => setImgError((p) => ({ ...p, [imgIdx]: true }))}
            />
            {guitar.images.length > 1 && (
              <div style={styles.imgDots}>
                {guitar.images.map((_, i) => (
                  <span
                    key={i}
                    style={{ ...styles.imgDot, ...(i === imgIdx ? styles.imgDotActive : {}) }}
                    onClick={(e) => { e.stopPropagation(); setImgIdx(i); }}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div style={styles.cardImgPlaceholder}>
            <span style={styles.placeholderIcon}>🎸</span>
          </div>
        )}
        <div style={styles.cardYearBadge}>{guitar.year || "N/A"}</div>
      </div>

      {/* info */}
      <div style={styles.cardBody}>
        <div style={styles.cardBrandRow}>
          <h3 style={styles.cardBrand}>{guitar.year || "Unknown"}</h3>
        </div>
        <p style={styles.cardType}>{guitar.brand || "—"} - {guitar.type || "—"}</p>
        <div style={styles.cardColorRow}>
          {colorDot && <span style={{ ...styles.colorDot, background: colorDot }} />}
          <span style={styles.cardColor}>{guitar.color || "—"}</span>
        </div>
        {guitar.notes && <p style={styles.cardNotes}>"{guitar.notes}"</p>}

        {/* actions */}
        {isAdmin && (
        <div style={styles.cardActions}>
          <button
            style={styles.cardBtn}
            onClick={(e) => { e.stopPropagation(); onEdit(); }}
          >
            Edit
          </button>
          <button
            style={{ ...styles.cardBtn, ...styles.cardBtnDel }}
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
          >
            Remove
          </button>
        </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   DETAIL MODAL
   ═══════════════════════════════════════════ */
function DetailModal({ guitar, isAdmin, onClose, onEdit, onDelete }) {
  const [imgIdx, setImgIdx] = useState(0);
  const imgs = guitar.images || [];

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.modalClose} onClick={onClose}>✕</button>

        {imgs.length > 0 && (
          <div style={styles.modalImgWrap}>
            <img src={imgs[imgIdx]} alt="" style={styles.modalImg} />
            {imgs.length > 1 && (
              <div style={styles.modalImgNav}>
                <button
                  style={styles.modalArrow}
                  onClick={() => setImgIdx((p) => (p - 1 + imgs.length) % imgs.length)}
                >‹</button>
                <span style={styles.modalImgCount}>{imgIdx + 1} / {imgs.length}</span>
                <button
                  style={styles.modalArrow}
                  onClick={() => setImgIdx((p) => (p + 1) % imgs.length)}
                >›</button>
              </div>
            )}
          </div>
        )}

        <div style={styles.modalBody}>
          <h2 style={styles.modalTitle}>{guitar.brand} {guitar.type}</h2>
          <div style={styles.modalMeta}>
            <span style={styles.modalMetaItem}>Year: <strong>{guitar.year || "N/A"}</strong></span>
            <span style={styles.modalMetaItem}>Color: <strong>{guitar.color || "—"}</strong></span>
          </div>
          {guitar.notes && <p style={styles.modalNotes}>"{guitar.notes}"</p>}
          {isAdmin && (
          <div style={styles.modalActions}>
            <button style={styles.modalEditBtn} onClick={onEdit}>Edit Guitar</button>
            <button style={styles.modalDeleteBtn} onClick={onDelete}>Remove</button>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   LOGIN MODAL
   ═══════════════════════════════════════════ */
function LoginModal({ onSuccess, onClose }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      onSuccess();
    } else {
      setError("Invalid credentials. Please try again.");
      setPass("");
    }
  };

  const handleKeyDown = (e) => { if (e.key === "Enter") handleLogin(); };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.loginBox} onClick={(e) => e.stopPropagation()}>
        <button style={styles.modalClose} onClick={onClose}>✕</button>
        <div style={styles.loginHeader}>
          <span style={styles.loginIcon}>⚷</span>
          <h2 style={styles.loginTitle}>Admin Access</h2>
          <p style={styles.loginSubtitle}>Sign in to manage your collection</p>
        </div>
        <div style={styles.formGroup}>
          <label style={styles.formLabel}>Username</label>
          <input
            style={styles.input}
            value={user}
            onChange={(e) => { setUser(e.target.value); setError(""); }}
            onKeyDown={handleKeyDown}
            placeholder="Username"
            autoFocus
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.formLabel}>Password</label>
          <input
            style={styles.input}
            type="password"
            value={pass}
            onChange={(e) => { setPass(e.target.value); setError(""); }}
            onKeyDown={handleKeyDown}
            placeholder="Password"
          />
        </div>
        {error && <p style={styles.loginError}>{error}</p>}
        <button style={styles.loginBtn} onClick={handleLogin}>Sign In</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   FORM (Add / Edit)
   ═══════════════════════════════════════════ */
function GuitarForm({ guitar, onSave, onCancel }) {
  const [form, setForm] = useState({
    id: guitar?.id || "",
    brand: guitar?.brand || "",
    type: guitar?.type || "",
    year: guitar?.year || "",
    color: guitar?.color || "",
    notes: guitar?.notes || "",
    images: guitar?.images || [""],
  });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const setImage = (i, v) => {
    const next = [...form.images];
    next[i] = v;
    set("images", next);
  };
  const addImageSlot = () => { if (form.images.length < 4) set("images", [...form.images, ""]); };
  const removeImageSlot = (i) => set("images", form.images.filter((_, idx) => idx !== i));

  const handleSubmit = () => {
    if (!form.brand.trim() && !form.type.trim()) return;
    onSave({ ...form, images: form.images.filter((u) => u.trim()) });
  };

  const isEdit = !!guitar;

  return (
    <div style={styles.formWrap}>
      <div style={styles.formCard}>
        <div style={styles.formHeader}>
          <h2 style={styles.formTitle}>{isEdit ? "Edit Guitar" : "Add a New Guitar"}</h2>
          <p style={styles.formSubtitle}>{isEdit ? "Update the details below" : "Fill in the details of your instrument"}</p>
        </div>

        <div style={styles.formGrid}>
          <Field label="Brand" value={form.brand} onChange={(v) => set("brand", v)} placeholder="e.g. Fender, Gibson, Gretsch" />
          <Field label="Type / Model" value={form.type} onChange={(v) => set("type", v)} placeholder="e.g. Stratocaster, Les Paul" />
          <Field label="Year" value={form.year} onChange={(v) => set("year", v)} placeholder="e.g. 1957" short />
          <Field label="Color / Finish" value={form.color} onChange={(v) => set("color", v)} placeholder="e.g. Sunburst, Daphne Blue" />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.formLabel}>Notes</label>
          <textarea
            style={styles.textarea}
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="Any details, history, or stories about this guitar..."
            rows={3}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.formLabel}>Photos (image URLs, up to 4)</label>
          {form.images.map((url, i) => (
            <div key={i} style={styles.imageRow}>
              <input
                style={styles.input}
                value={url}
                onChange={(e) => setImage(i, e.target.value)}
                placeholder={`Image URL #${i + 1}`}
              />
              {form.images.length > 1 && (
                <button style={styles.imgRemoveBtn} onClick={() => removeImageSlot(i)}>✕</button>
              )}
            </div>
          ))}
          {form.images.length < 4 && (
            <button style={styles.addImgBtn} onClick={addImageSlot}>+ Add another photo</button>
          )}
        </div>

        {/* preview thumbnails */}
        {form.images.some((u) => u.trim()) && (
          <div style={styles.previewRow}>
            {form.images.filter((u) => u.trim()).map((u, i) => (
              <img key={i} src={u} alt="" style={styles.previewThumb} onError={(e) => e.target.style.display = "none"} />
            ))}
          </div>
        )}

        <div style={styles.formActions}>
          <button style={styles.cancelBtn} onClick={onCancel}>Cancel</button>
          <button style={styles.saveBtn} onClick={handleSubmit}>
            {isEdit ? "Save Changes" : "Add to Collection"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, short }) {
  return (
    <div style={{ ...styles.formGroup, ...(short ? { maxWidth: 180 } : {}) }}>
      <label style={styles.formLabel}>{label}</label>
      <input
        style={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

/* ─── color dot helper ─── */
function getColorDot(color) {
  if (!color) return null;
  const c = color.toLowerCase();
  if (c.includes("blue") || c.includes("daphne")) return P.daphneBlue;
  if (c.includes("green") || c.includes("surf") || c.includes("sea foam")) return P.surfGreen;
  if (c.includes("red") || c.includes("fiesta") || c.includes("candy apple") || c.includes("dakota")) return P.fiestaRed;
  if (c.includes("butterscotch") || c.includes("blonde") || c.includes("natural")) return P.butterscotch;
  if (c.includes("burst") || c.includes("sunburst") || c.includes("tobacco")) return P.sunburst;
  if (c.includes("white") || c.includes("olympic") || c.includes("ivory") || c.includes("cream")) return "#F5F0DC";
  if (c.includes("black")) return "#2C2416";
  if (c.includes("gold") || c.includes("shoreline")) return P.gold;
  if (c.includes("orange")) return "#E07C3E";
  if (c.includes("pink") || c.includes("shell") || c.includes("flamingo")) return "#E8A0BF";
  if (c.includes("purple") || c.includes("burgundy")) return "#8B3A62";
  if (c.includes("yellow")) return "#E8D44D";
  return P.warmBrownLt;
}

/* ═══════════════════════════════════════════
   STYLES
   ═══════════════════════════════════════════ */
const font = {
  display: "'DM Serif Display', 'Playfair Display', Georgia, serif",
  body: "'Libre Baskerville', 'Georgia', serif",
};

const styles = {
  root: {
    fontFamily: font.body,
    background: `
      radial-gradient(ellipse at 20% 0%, rgba(232,184,75,0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 100%, rgba(106,190,216,0.06) 0%, transparent 50%),
      linear-gradient(180deg, ${P.cream} 0%, ${P.creamDark} 100%)
    `,
    minHeight: "100vh",
    color: P.warmBlack,
    position: "relative",
  },

  /* header */
  header: {
    textAlign: "center",
    padding: "48px 24px 32px",
    background: `
      repeating-linear-gradient(
        90deg,
        transparent 0px, transparent 98px,
        rgba(92,74,50,0.06) 98px, rgba(92,74,50,0.06) 100px
      ),
      linear-gradient(180deg, ${P.paper} 0%, ${P.cream} 100%)
    `,
    borderBottom: `3px double ${P.warmBrown}`,
  },
  headerInner: { maxWidth: 700, margin: "0 auto" },
  headerRule: { height: 2, background: `linear-gradient(90deg, transparent, ${P.warmBrown}, transparent)`, margin: "0 auto 12px", maxWidth: 500 },
  headerStars: { color: P.gold, fontSize: 14, letterSpacing: 12, marginBottom: 8 },
  title: {
    fontFamily: font.display,
    fontSize: "clamp(28px, 5vw, 48px)",
    fontWeight: 900,
    color: P.warmBlack,
    margin: "4px 0",
    letterSpacing: 1,
    fontStyle: "italic",
  },
  subtitle: {
    fontFamily: font.body,
    fontSize: "clamp(12px, 2vw, 15px)",
    color: P.warmBrownLt,
    letterSpacing: 3,
    textTransform: "uppercase",
    margin: "8px 0 12px",
  },

  /* nav */
  nav: {
    display: "flex",
    justifyContent: "center",
    gap: 16,
    padding: "20px 24px",
    flexWrap: "wrap",
  },
  navBtn: {
    fontFamily: font.body,
    fontSize: 13,
    padding: "10px 24px",
    border: `2px solid ${P.warmBrown}`,
    borderRadius: 2,
    background: "transparent",
    color: P.warmBrown,
    cursor: "pointer",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    transition: "all 0.2s",
  },
  navBtnActive: {
    background: P.warmBrown,
    color: P.cream,
  },

  /* main */
  main: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "8px 24px 48px",
  },
  loadingText: { textAlign: "center", color: P.warmBrownLt, fontSize: 16, padding: 48 },

  /* empty */
  emptyState: { textAlign: "center", padding: "64px 24px" },
  emptyIcon: { fontSize: 56, marginBottom: 12 },
  emptyText: { color: P.warmBrownLt, fontSize: 16, marginBottom: 24 },
  emptyBtn: {
    fontFamily: font.body,
    fontSize: 14,
    padding: "12px 32px",
    background: P.warmBrown,
    color: P.cream,
    border: "none",
    borderRadius: 2,
    cursor: "pointer",
    letterSpacing: 1,
  },

  /* grid */
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: 28,
    paddingTop: 8,
  },

  /* card */
  card: {
    background: P.paper,
    border: `2px solid ${P.warmBrown}`,
    borderRadius: 3,
    overflow: "hidden",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 2px 12px rgba(44,36,22,0.08)",
    position: "relative",
  },
  cardImgWrap: {
    position: "relative",
    width: "100%",
    height: 240,
    overflow: "hidden",
    background: `linear-gradient(135deg, ${P.creamDark}, ${P.cream})`,
    borderBottom: `1px solid rgba(92,74,50,0.15)`,
  },
  cardImg: { width: "100%", height: "100%", objectFit: "cover" },
  cardImgPlaceholder: {
    width: "100%", height: "100%",
    display: "flex", alignItems: "center", justifyContent: "center",
    background: `repeating-linear-gradient(45deg, transparent 0px, transparent 10px, rgba(92,74,50,0.03) 10px, rgba(92,74,50,0.03) 20px)`,
  },
  placeholderIcon: { fontSize: 48, opacity: 0.3 },
  imgDots: {
    position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)",
    display: "flex", gap: 8,
  },
  imgDot: {
    width: 8, height: 8, borderRadius: "50%",
    background: "rgba(255,255,255,0.5)",
    border: "1px solid rgba(92,74,50,0.3)",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  imgDotActive: { background: P.butterscotch, border: `1px solid ${P.warmBrown}` },
  cardYearBadge: {
    position: "absolute", top: 12, right: 12,
    background: P.warmBrown,
    color: P.cream,
    fontFamily: font.display,
    fontSize: 14,
    padding: "4px 12px",
    borderRadius: 2,
    letterSpacing: 1,
  },

  cardBody: { padding: "16px 20px 20px" },
  cardBrandRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  cardBrand: {
    fontFamily: font.display,
    fontSize: 22,
    fontWeight: 700,
    color: P.warmBlack,
    margin: 0,
    fontStyle: "italic",
  },
  cardType: {
    fontFamily: font.body,
    fontSize: 14,
    color: P.warmBrownLt,
    margin: "2px 0 10px",
    letterSpacing: 0.5,
  },
  cardColorRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 10 },
  colorDot: {
    width: 14, height: 14, borderRadius: "50%",
    border: `1.5px solid ${P.warmBrown}`,
    flexShrink: 0,
  },
  cardColor: { fontSize: 13, color: P.warmBrown, fontStyle: "italic" },
  cardNotes: {
    fontSize: 12.5,
    color: P.warmBrownLt,
    lineHeight: 1.6,
    margin: "8px 0 14px",
    fontStyle: "italic",
    borderLeft: `2px solid ${P.butterscotch}`,
    paddingLeft: 10,
  },
  cardActions: { display: "flex", gap: 10, paddingTop: 8, borderTop: `1px solid rgba(92,74,50,0.12)` },
  cardBtn: {
    fontFamily: font.body,
    fontSize: 11,
    padding: "6px 16px",
    border: `1.5px solid ${P.warmBrown}`,
    borderRadius: 2,
    background: "transparent",
    color: P.warmBrown,
    cursor: "pointer",
    letterSpacing: 1,
    textTransform: "uppercase",
    transition: "all 0.15s",
  },
  cardBtnDel: { borderColor: P.rust, color: P.rust },

  /* overlay / modal */
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(44,36,22,0.7)",
    backdropFilter: "blur(4px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 1000,
    padding: 24,
  },
  modal: {
    background: P.paper,
    border: `3px solid ${P.warmBrown}`,
    borderRadius: 4,
    maxWidth: 640,
    width: "100%",
    maxHeight: "90vh",
    overflow: "auto",
    position: "relative",
  },
  modalClose: {
    position: "absolute", top: 12, right: 16,
    background: "none", border: "none",
    fontSize: 22, color: P.warmBrown,
    cursor: "pointer", zIndex: 10,
    lineHeight: 1,
  },
  modalImgWrap: {
    width: "100%",
    maxHeight: 400,
    overflow: "hidden",
    background: P.creamDark,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  modalImg: { width: "100%", maxHeight: 400, objectFit: "contain" },
  modalImgNav: {
    position: "absolute", bottom: 12,
    left: "50%", transform: "translateX(-50%)",
    display: "flex", alignItems: "center", gap: 16,
    background: "rgba(44,36,22,0.6)",
    borderRadius: 20,
    padding: "4px 16px",
  },
  modalArrow: {
    background: "none", border: "none",
    color: P.cream, fontSize: 24, cursor: "pointer",
    lineHeight: 1,
  },
  modalImgCount: { color: P.cream, fontSize: 13, fontFamily: font.body },
  modalBody: { padding: "24px 28px 28px" },
  modalTitle: {
    fontFamily: font.display,
    fontSize: 28,
    fontStyle: "italic",
    color: P.warmBlack,
    margin: "0 0 12px",
  },
  modalMeta: { display: "flex", gap: 24, marginBottom: 16, flexWrap: "wrap" },
  modalMetaItem: { fontSize: 14, color: P.warmBrown },
  modalNotes: {
    fontSize: 14,
    color: P.warmBrownLt,
    lineHeight: 1.7,
    fontStyle: "italic",
    borderLeft: `3px solid ${P.butterscotch}`,
    paddingLeft: 14,
    margin: "16px 0 20px",
  },
  modalActions: { display: "flex", gap: 12, paddingTop: 16, borderTop: `1px solid rgba(92,74,50,0.15)` },
  modalEditBtn: {
    fontFamily: font.body,
    fontSize: 13,
    padding: "10px 24px",
    background: P.warmBrown,
    color: P.cream,
    border: "none",
    borderRadius: 2,
    cursor: "pointer",
    letterSpacing: 1,
  },
  modalDeleteBtn: {
    fontFamily: font.body,
    fontSize: 13,
    padding: "10px 24px",
    background: "transparent",
    color: P.rust,
    border: `1.5px solid ${P.rust}`,
    borderRadius: 2,
    cursor: "pointer",
    letterSpacing: 1,
  },

  /* confirm */
  confirmBox: {
    background: P.paper,
    border: `3px solid ${P.fiestaRed}`,
    borderRadius: 4,
    padding: "32px 36px",
    maxWidth: 380,
    textAlign: "center",
  },
  confirmText: { fontSize: 16, color: P.warmBlack, margin: "0 0 24px", lineHeight: 1.5 },
  confirmBtns: { display: "flex", gap: 12, justifyContent: "center" },
  confirmCancel: {
    fontFamily: font.body, fontSize: 13, padding: "10px 24px",
    background: "transparent", color: P.warmBrown,
    border: `1.5px solid ${P.warmBrown}`, borderRadius: 2, cursor: "pointer",
  },
  confirmDelete: {
    fontFamily: font.body, fontSize: 13, padding: "10px 24px",
    background: P.fiestaRed, color: "#fff",
    border: "none", borderRadius: 2, cursor: "pointer",
  },

  /* form */
  formWrap: { maxWidth: 620, margin: "0 auto" },
  formCard: {
    background: P.paper,
    border: `2px solid ${P.warmBrown}`,
    borderRadius: 3,
    padding: "32px 36px",
    boxShadow: "0 4px 20px rgba(44,36,22,0.08)",
  },
  formHeader: { marginBottom: 28, textAlign: "center" },
  formTitle: {
    fontFamily: font.display,
    fontSize: 26,
    fontStyle: "italic",
    color: P.warmBlack,
    margin: "0 0 6px",
  },
  formSubtitle: { fontSize: 13, color: P.warmBrownLt, margin: 0 },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0 20px",
  },
  formGroup: { marginBottom: 18 },
  formLabel: {
    display: "block",
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: P.warmBrown,
    marginBottom: 6,
    fontWeight: 700,
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    fontFamily: font.body,
    fontSize: 14,
    padding: "10px 14px",
    border: `1.5px solid rgba(92,74,50,0.25)`,
    borderRadius: 2,
    background: P.cream,
    color: P.warmBlack,
    outline: "none",
    transition: "border-color 0.2s",
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    fontFamily: font.body,
    fontSize: 14,
    padding: "10px 14px",
    border: `1.5px solid rgba(92,74,50,0.25)`,
    borderRadius: 2,
    background: P.cream,
    color: P.warmBlack,
    outline: "none",
    resize: "vertical",
    minHeight: 70,
  },
  imageRow: { display: "flex", gap: 8, marginBottom: 8, alignItems: "center" },
  imgRemoveBtn: {
    background: "none", border: "none",
    color: P.rust, fontSize: 16, cursor: "pointer",
    padding: "4px 8px", flexShrink: 0,
  },
  addImgBtn: {
    fontFamily: font.body,
    fontSize: 12,
    color: P.warmBrown,
    background: "none",
    border: "none",
    cursor: "pointer",
    textDecoration: "underline",
    padding: 0,
  },
  previewRow: { display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" },
  previewThumb: {
    width: 72, height: 72,
    objectFit: "cover",
    borderRadius: 2,
    border: `1.5px solid ${P.warmBrown}`,
  },
  formActions: {
    display: "flex", gap: 12, justifyContent: "flex-end",
    paddingTop: 20,
    borderTop: `1px solid rgba(92,74,50,0.12)`,
  },
  cancelBtn: {
    fontFamily: font.body,
    fontSize: 13,
    padding: "10px 24px",
    background: "transparent",
    color: P.warmBrown,
    border: `1.5px solid ${P.warmBrown}`,
    borderRadius: 2,
    cursor: "pointer",
  },
  saveBtn: {
    fontFamily: font.body,
    fontSize: 13,
    padding: "10px 28px",
    background: P.warmBrown,
    color: P.cream,
    border: "none",
    borderRadius: 2,
    cursor: "pointer",
    letterSpacing: 0.5,
  },

  /* footer */
  footer: { textAlign: "center", padding: "24px 24px 40px" },
  footerRule: {
    height: 2,
    background: `linear-gradient(90deg, transparent, ${P.warmBrown}, transparent)`,
    maxWidth: 400,
    margin: "0 auto 16px",
  },
  footerText: { fontSize: 12, color: P.warmBrownLt, letterSpacing: 2, textTransform: "uppercase" },

  /* login */
  navBtnLogin: {
    borderColor: P.warmBrownLt,
    color: P.warmBrownLt,
    fontSize: 12,
  },
  loginBox: {
    background: P.paper,
    border: `3px solid ${P.warmBrown}`,
    borderRadius: 4,
    padding: "36px 40px 32px",
    maxWidth: 380,
    width: "100%",
    position: "relative",
  },
  loginHeader: { textAlign: "center", marginBottom: 24 },
  loginIcon: { fontSize: 28, color: P.warmBrown },
  loginTitle: {
    fontFamily: font.display,
    fontSize: 24,
    fontStyle: "italic",
    color: P.warmBlack,
    margin: "8px 0 4px",
  },
  loginSubtitle: { fontSize: 13, color: P.warmBrownLt, margin: 0 },
  loginError: {
    fontSize: 13,
    color: P.fiestaRed,
    textAlign: "center",
    margin: "0 0 12px",
    fontStyle: "italic",
  },
  loginBtn: {
    fontFamily: font.body,
    fontSize: 14,
    width: "100%",
    padding: "12px 24px",
    background: P.warmBrown,
    color: P.cream,
    border: "none",
    borderRadius: 2,
    cursor: "pointer",
    letterSpacing: 1,
    marginTop: 4,
  },
};

/* ─── global hover CSS ─── */
const globalCSS = `
  .guitar-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 28px rgba(44,36,22,0.14) !important;
  }
  input:focus, textarea:focus {
    border-color: ${P.warmBrown} !important;
    box-shadow: 0 0 0 2px rgba(92,74,50,0.1);
  }
  button:hover {
    opacity: 0.88;
  }
  * { box-sizing: border-box; }
  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: ${P.cream}; }
  ::-webkit-scrollbar-thumb { background: ${P.warmBrownLt}; border-radius: 4px; }
`;
