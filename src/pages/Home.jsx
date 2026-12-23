import { useState, useEffect, useRef } from "react";


/* ─── Styles ─── */
const css = `

`;

/* ── Data ── */
const TICKER_DATA = [
  { name: "Chioma A.", specialty: "Elderly Care", init: "CA" },
  { name: "Ngozi O.", specialty: "Neonatal Care", init: "NO" },
  { name: "Amaka E.", specialty: "Post-Surgical", init: "AE" },
  { name: "Blessing I.", specialty: "Daily Nursing", init: "BI" },
  { name: "Funke B.", specialty: "Elderly Care", init: "FB" },
];

const CAREGIVERS = [
  { id: 1, name: "Chioma Adeyemi", init: "CA", specialty: "Senior Registered Nurse", tags: ["Elderly Care", "Post-Surgical"], rating: 4.9, reviews: 47, distance: "2.3km", rate: "₦18,000", exp: "8 yrs", bio: "Compassionate senior nurse with 8 years of home care experience across elderly and post-surgical patients. Trained at LUTH, certified in wound management and palliative care.", langs: ["English", "Yoruba", "Igbo"] },
  { id: 2, name: "Ngozi Okonkwo", init: "NO", specialty: "Neonatal Care Specialist", tags: ["Neonatal", "Mother & Baby"], rating: 4.8, reviews: 31, distance: "4.1km", rate: "₦22,000", exp: "6 yrs", bio: "Specialised neonatal nurse with deep expertise in newborn care, breastfeeding support, and early infant development. Trusted by over 30 families in Lagos.", langs: ["English", "Igbo"] },
  { id: 3, name: "Amaka Eze", init: "AE", specialty: "Home Care Nurse", tags: ["Daily Nursing", "Medication Management"], rating: 4.7, reviews: 23, distance: "5.8km", rate: "₦15,000", exp: "4 yrs", bio: "Dedicated home care nurse skilled in medication management, vital signs monitoring, and daily patient care. Available for both short and long-term placements.", langs: ["English", "Igbo", "Hausa"] },
  { id: 4, name: "Blessing Inyang", init: "BI", specialty: "Care Aide and Support Nurse", tags: ["Elderly Care", "Mobility Support"], rating: 4.6, reviews: 18, distance: "3.5km", rate: "₦12,000", exp: "3 yrs", bio: "Warm and patient care aide with a focus on elderly support, mobility assistance, and companionship care. Highly rated for reliability and empathy.", langs: ["English", "Efik"] },
];

const TESTIMONIALS = [
  { text: "We found a nurse for our father within 24 hours. The verification process gave us complete peace of mind. We now get daily updates through WhatsApp.", author: "Emeka T.", location: "Lagos (managing care from London)", rating: 5 },
  { text: "As a nurse, this platform changed my career. I get matched with genuine families, payments are on time, and the booking system is very easy to use.", author: "Chidinma O.", location: "Caregiver, Lekki", rating: 5 },
  { text: "My mother needed post-surgery care urgently. CareConnect matched us with a wonderful nurse who felt like part of the family within days.", author: "Adaeze M.", location: "Abuja", rating: 5 },
];

/* ── Components ── */
function StarRating({ rating }) {
  return (
    <span style={{ color: "#F5A623" }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function VerifiedBadge() {
  return <span className="badge-verified">✓ Verified</span>;
}

function TrustTicker() {
  const [items, setItems] = useState(TICKER_DATA.slice(0, 3));
  const [count, setCount] = useState(1247);
  const idxRef = useRef(3);

  useEffect(() => {
    const iv = setInterval(() => {
      const next = TICKER_DATA[idxRef.current % TICKER_DATA.length];
      idxRef.current++;
      setItems(prev => [next, ...prev.slice(0, 2)]);
      setCount(c => c + 1);
    }, 2800);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="trust-card">
      <div className="trust-card-header">
        <span className="trust-card-title">Recently Verified Caregivers</span>
        <span className="live-dot">Live</span>
      </div>
      {items.map((item, i) => (
        <div className="ticker-item" key={i + item.name}>
          <div className="ticker-avatar">{item.init}</div>
          <div>
            <div className="ticker-name">{item.name}</div>
            <div className="ticker-tag">{item.specialty}</div>
          </div>
          <span className="verified-badge">✓ Verified</span>
        </div>
      ))}
      <div className="stat-row">
        <div className="stat-box">
          <div className="stat-num">{count.toLocaleString()}</div>
          <div className="stat-label">Verified Caregivers</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">4.9</div>
          <div className="stat-label">Avg Rating</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">98%</div>
          <div className="stat-label">Satisfied Families</div>
        </div>
      </div>
    </div>
  );
}

function AuthModal({ mode, onClose, onSwitch }) {
  const [step, setStep] = useState("form"); // form | otp
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef([]);

  const handleOtpChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp]; next[i] = val;
    setOtp(next);
    if (val && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleOtpKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
  };

  if (step === "otp") {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-title">Verify your phone</div>
          <div className="modal-subtitle">Enter the 6-digit code sent to +234 *** *** 4521</div>
          <div className="otp-inputs">
            {otp.map((d, i) => (
              <input
                key={i} className="otp-input" maxLength={1} value={d}
                ref={el => otpRefs.current[i] = el}
                onChange={e => handleOtpChange(i, e.target.value)}
                onKeyDown={e => handleOtpKey(i, e)}
              />
            ))}
          </div>
          <button className="btn btn-primary btn-full btn-lg" onClick={onClose}>
            Confirm and Continue
          </button>
          <div className="modal-switch" style={{ marginTop: 14 }}>
            Didn't get a code? <button>Resend</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{mode === "login" ? "Welcome back" : "Create your account"}</div>
        <div className="modal-subtitle">
          {mode === "login" ? "Log in to manage your bookings." : "Join thousands of Nigerian families using CareConnect."}
        </div>
        <button className="google-btn">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          Continue with Google
        </button>
        <div className="form-divider">or</div>
        {mode === "signup" && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" placeholder="Adaeze Okonkwo" />
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Email address</label>
          <input className="form-input" type="email" placeholder="you@email.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Phone number</label>
          <input className="form-input" placeholder="+234 801 234 5678" />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" />
        </div>
        <button className="btn btn-primary btn-full btn-lg" style={{ marginTop: 8 }} onClick={() => setStep("otp")}>
          {mode === "login" ? "Log In" : "Create Account"} and Verify
        </button>
        <div className="modal-switch">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button onClick={onSwitch}>{mode === "login" ? "Sign up" : "Log in"}</button>
        </div>
      </div>
    </div>
  );
}

function Breadcrumb({ items, onNav }) {
  return (
    <div className="breadcrumb">
      {items.map((item, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {i < items.length - 1
            ? <span className="breadcrumb-item" onClick={() => onNav(item.page)}>{item.label}</span>
            : <span className="breadcrumb-current">{item.label}</span>
          }
          {i < items.length - 1 && <span className="breadcrumb-sep">›</span>}
        </span>
      ))}
    </div>
  );
}

/* ── PAGES ── */

function LandingPage({ onNav, onAuth }) {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState(false);

  const handleWaitlist = () => {
    if (!email) return;
    setToast(true); setEmail("");
    setTimeout(() => setToast(false), 3500);
  };

  return (
    <div className="container">
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">
              <span>🇳🇬</span> Nigeria's Verified Caregiver Marketplace
            </div>
            <h1 className="hero-title">
              Professional Care for Your <span>Family</span>, Right at Home
            </h1>
            <p className="hero-subtitle">
              Find and book verified nurses and care aides for elderly care, post-surgical recovery, neonatal support, and daily nursing. Trusted by families across Nigeria and the diaspora.
            </p>
            <div className="hero-cta-group">
              <button className="btn btn-amber btn-lg" onClick={() => onNav("search")}>
                Find a Caregiver
              </button>
              <button className="btn btn-outline btn-lg btnjs"  onClick={() => onAuth("signup")}>
                Join as a Nurse
              </button>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-avatars">
                {["AO", "EM", "FK", "NI"].map(i => (
                  <div className="hero-avatar" key={i}>{i}</div>
                ))}
              </div>
              <div className="hero-trust-text">
                <strong>1,247 verified caregivers</strong> ready across Lagos, Abuja and Port Harcourt
              </div>
            </div>
          </div>
          <TrustTicker />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">How It Works</div>
            <h2 className="section-title">Book trusted care in three steps</h2>
            <p className="section-subtitle">No more phone calls and word-of-mouth. Find, verify, and book a professional caregiver the same day.</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">1</div>
              <div className="step-title">Search and Filter</div>
              <p className="step-desc">Enter your location and care type. Filter by specialty, availability, distance, and daily rate to find caregivers that match your exact needs.</p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <div className="step-title">Review and Book</div>
              <p className="step-desc">Read verified reviews, check credentials, and view availability. Book and pay securely in Naira — by card, bank transfer, or wallet.</p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <div className="step-title">Track and Stay Updated</div>
              <p className="step-desc">Receive real-time check-in notifications on WhatsApp. View health notes, medication logs, and care updates from anywhere in the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SIGNALS */}
      <section className="section trust-section">
        <div className="section-inner">
          <div className="section-header text-center">
            <div className="section-label">Why Families Trust Us</div>
            <h2 className="section-title mb-0">Built for the Nigerian family</h2>
          </div>
          <div className="trust-grid">
            <div className="trust-item">
              <span className="trust-icon">🪪</span>
              <div className="trust-title">Verified Credentials</div>
              <p className="trust-desc">Every caregiver's license, ID, and certifications are reviewed and confirmed by our team before they appear on the platform.</p>
            </div>
            <div className="trust-item">
              <span className="trust-icon">💬</span>
              <div className="trust-title">WhatsApp Updates</div>
              <p className="trust-desc">Get real-time care updates, check-in alerts, and health notes directly on WhatsApp. No app download needed.</p>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🌍</span>
              <div className="trust-title">Diaspora-Ready</div>
              <p className="trust-desc">Manage care for your family in Nigeria from anywhere in the world. Multi-user access lets relatives stay informed together.</p>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🔒</span>
              <div className="trust-title">Secure Naira Payments</div>
              <p className="trust-desc">Pay by card, bank transfer, or wallet in Naira. Payments are held securely and only released after service is confirmed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-bg-white">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-label">Stories from Families</div>
            <h2 className="section-title">Trusted by Nigerians at home and abroad</h2>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="stars">{"★".repeat(t.rating)}</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="t-avatar">{t.author.split(" ").map(w => w[0]).join("")}</div>
                  <div>
                    <div className="t-name">{t.author}</div>
                    <div className="t-location">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST CTA */}
      <section className="section waitlist-section">
        <div className="section-inner">
          <div className="waitlist-inner">
            <div className="section-label" style={{ color: "rgba(245,166,35,0.9)" }}>Early Access</div>
            <h2 className="section-title">Be the first to know when we launch in your city</h2>
            <p className="section-subtitle">
              We are starting in Lagos and expanding fast. Join the waitlist to get early access and priority caregiver matching.
            </p>
            <div className="waitlist-form">
              <input
                className="input-base"
                placeholder="Enter your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleWaitlist()}
              />
              <button className="btn btn-amber btn-lg" onClick={handleWaitlist}>
                Join Waitlist
              </button>
            </div>
            <p className="waitlist-note">No spam. We will only reach out when CareConnect is ready in your area.</p>
          </div>
        </div>
      </section>

      {toast && (
        <div className="toast">You're on the waitlist! We'll be in touch soon.</div>
      )}
    </div>
  );
}

function SearchPage({ onNav }) {
  const [careType, setCareType] = useState("Elderly Care");
  const types = [
    { label: "Elderly Care", icon: "👴" },
    { label: "Post-Surgical", icon: "🏥" },
    { label: "Neonatal Care", icon: "👶" },
    { label: "Daily Nursing", icon: "💊" },
  ];

  return (
    <>
      <Breadcrumb items={[{ label: "Home", page: "home" }, { label: "Search Caregivers" }]} onNav={onNav} />
      <div className="search-hero">
        <h1 className="search-hero-title">Find a Verified Caregiver</h1>
        <p className="search-hero-sub">Search by location and care type to find the right match for your family.</p>
        <div className="search-card">
          <p style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 12 }}>What type of care do you need?</p>
          <div className="care-types-grid" style={{ marginBottom: 20 }}>
            {types.map(t => (
              <button key={t.label} className={`care-type-btn ${careType === t.label ? "active" : ""}`} onClick={() => setCareType(t.label)}>
                <span className="care-type-icon">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
          <div className="search-grid" style={{ marginBottom: 16 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Your Location</label>
              <input className="form-input" placeholder="e.g. Lekki, Lagos" />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Start Date</label>
              <input className="form-input" type="date" />
            </div>
          </div>
          <button className="btn btn-primary btn-full btn-lg" onClick={() => onNav("results")}>
            Search Caregivers
          </button>
        </div>
      </div>
    </>
  );
}

function ResultsPage({ onNav }) {
  const [priceRange, setPriceRange] = useState(30000);
  const [sort, setSort] = useState("Recommended");
  const [selectedSpec, setSelectedSpec] = useState([]);

  const specs = ["Elderly Care", "Neonatal", "Post-Surgical", "Daily Nursing", "Medication Mgmt"];

  const toggleSpec = s => setSelectedSpec(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  return (
    <>
      <Breadcrumb items={[{ label: "Home", page: "home" }, { label: "Search", page: "search" }, { label: "Results" }]} onNav={onNav} />
      <div style={{ background: "var(--sky)", borderBottom: "1px solid var(--border)", padding: "12px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Elderly Care near <strong style={{ color: "var(--text)" }}>Lekki, Lagos</strong></span>
          <button className="btn btn-ghost btn-sm" onClick={() => onNav("search")}>Change search</button>
        </div>
      </div>
      <div className="results-layout">
        {/* Filters */}
        <div className="filter-panel">
          <div className="filter-title">Filters</div>
          <div className="filter-section">
            <div className="filter-label">Specialty</div>
            {specs.map(s => (
              <label className="filter-option" key={s}>
                <input type="checkbox" checked={selectedSpec.includes(s)} onChange={() => toggleSpec(s)} />
                {s}
              </label>
            ))}
          </div>
          <div className="filter-section">
            <div className="filter-label">Max Daily Rate</div>
            <input type="range" min="5000" max="50000" value={priceRange} onChange={e => setPriceRange(Number(e.target.value))} />
            <div className="range-values">
              <span>₦5,000</span>
              <span style={{ color: "var(--navy)", fontWeight: 700 }}>₦{priceRange.toLocaleString()}</span>
            </div>
          </div>
          <div className="filter-section">
            <div className="filter-label">Rating</div>
            {["4.5 and above", "4.0 and above", "Any rating"].map(r => (
              <label className="filter-option" key={r}>
                <input type="radio" name="rating" /> {r}
              </label>
            ))}
          </div>
          <div className="filter-section">
            <div className="filter-label">Distance</div>
            {["Within 5km", "Within 10km", "Within 20km"].map(d => (
              <label className="filter-option" key={d}>
                <input type="radio" name="distance" /> {d}
              </label>
            ))}
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="results-header">
            <div className="results-count"><strong>{CAREGIVERS.length} caregivers</strong> found near Lekki, Lagos</div>
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Lowest Price</option>
              <option>Nearest First</option>
            </select>
          </div>
          <div className="caregiver-cards">
            {CAREGIVERS.map(c => (
              <div className="caregiver-card" key={c.id} onClick={() => onNav("profile", c)}>
                <div className="card-avatar">{c.init}</div>
                <div>
                  <div className="card-name">
                    {c.name} <VerifiedBadge />
                  </div>
                  <div className="card-specialty">{c.specialty}</div>
                  <div className="card-tags">
                    {c.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                    <span className="tag">{c.exp} exp.</span>
                  </div>
                  <div className="card-meta">
                    <div className="card-rating"><span>★</span> {c.rating} ({c.reviews} reviews)</div>
                    <span>📍 {c.distance} away</span>
                    <span className="whatsapp-badge">WhatsApp</span>
                  </div>
                </div>
                <div className="card-right">
                  <div className="avail-dot">Available</div>
                  <div className="card-rate">{c.rate} <span>/ day</span></div>
                  <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); onNav("profile", c); }}>View Profile</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ProfilePage({ caregiver, onNav, onAuth }) {
  const c = caregiver || CAREGIVERS[0];
  const [rateTab, setRateTab] = useState("daily");
  const rates = { daily: c.rate, weekly: "₦110,000", monthly: "₦420,000" };

  const calDays = Array.from({ length: 31 }, (_, i) => {
    const types = ["available", "available", "available", "unavailable", "booked"];
    return types[(i * 7 + 3) % types.length];
  });

  const REVIEWS = [
    { author: "Adaeze M.", rating: 5, date: "2 weeks ago", text: "Absolutely excellent. She was professional, caring, and kept us informed every step of the way. Our father loved her." },
    { author: "Emeka T.", rating: 5, date: "1 month ago", text: "We managed everything from the UK. The WhatsApp updates were incredibly reassuring. Highly recommend." },
    { author: "Ngozi K.", rating: 4, date: "2 months ago", text: "Very reliable and skilled. Arrived on time every day for six weeks without fail." },
  ];

  return (
    <>
      <Breadcrumb items={[{ label: "Home", page: "home" }, { label: "Search", page: "search" }, { label: "Results", page: "results" }, { label: c.name }]} onNav={onNav} />
      <div className="profile-hero">
        <div className="profile-hero-inner">
          <div className="profile-card-main">
            <div className="profile-avatar">{c.init}</div>
            <div>
              <div className="profile-name">{c.name} <VerifiedBadge /></div>
              <div className="profile-title">{c.specialty} · {c.exp} Experience</div>
              <div className="profile-meta">
                <div className="profile-meta-item"><span style={{ color: "#F5A623" }}>★</span> {c.rating} ({c.reviews} reviews)</div>
                <div className="profile-meta-item">📍 {c.distance} from Lekki</div>
                <div className="profile-meta-item">🗣 {c.langs.join(", ")}</div>
                <span className="whatsapp-badge">WhatsApp Enabled</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>Starting from</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "var(--navy)" }}>{c.rate}<span style={{ fontSize: 13, fontWeight: 400 }}>/day</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-body" style={{ background: "var(--sky)", padding: "28px 24px 60px" }}>
        <div 
        style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}
        >
          <div>
            <div className="profile-section">
              <div className="profile-section-title">About {c.name.split(" ")[0]}</div>
              <p style={{ fontSize: 14, lineHeight: 1.75, color: "var(--text)" }}>{c.bio}</p>
            </div>
            <div className="profile-section">
              <div className="profile-section-title">Specialties</div>
              <div className="spec-tags">
                {c.tags.concat(["Wound Care", "Vital Signs Monitoring", "Patient Communication"]).map(t => (
                  <span className="spec-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="profile-section">
              <div className="profile-section-title" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>Reviews ({c.reviews})</span>
                <div className="card-rating"><span style={{ color: "#F5A623" }}>★</span> {c.rating} average</div>
              </div>
              {REVIEWS.map((r, i) => (
                <div className="review-item" key={i}>
                  <div className="review-header">
                    <div className="t-avatar" style={{ width: 30, height: 30, fontSize: 11 }}>{r.author.split(" ").map(w => w[0]).join("")}</div>
                    <div className="review-author">{r.author}</div>
                    <div style={{ color: "#F5A623", fontSize: 12 }}>{"★".repeat(r.rating)}</div>
                    <div className="review-date">{r.date}</div>
                  </div>
                  <div className="review-text">{r.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="booking-sidebar">
            <div className="booking-box">
              <div className="rate-display">
                <div className="rate-big">{rates[rateTab]} <span>/{rateTab}</span></div>
                <div className="rate-tabs">
                  {["daily", "weekly", "monthly"].map(t => (
                    <button key={t} className={`rate-tab ${rateTab === t ? "active" : ""}`} onClick={() => setRateTab(t)}>
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>June 2026</div>
              <div className="avail-calendar">
                {["S","M","T","W","T","F","S"].map(d => (
                  <div key={d} style={{ textAlign: "center", fontSize: 10, fontWeight: 700, color: "var(--text-muted)", padding: "2px 0" }}>{d}</div>
                ))}
                {calDays.map((type, i) => (
                  <div key={i} className={`cal-day ${type}`}>{i + 1}</div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, fontSize: 11, color: "var(--text-muted)", marginBottom: 16, flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: "#DCFCE7", display: "inline-block" }} /> Available</span>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: "#FEE2E2", display: "inline-block" }} /> Booked</span>
              </div>
              <button className="btn btn-primary btn-full btn-lg" style={{ marginBottom: 10 }} onClick={() => onAuth("signup")}>
                Book {c.name.split(" ")[0]}
              </button>
              <button className="btn btn-outline btn-full">
                Message on WhatsApp
              </button>
              <div style={{ textAlign: "center", fontSize: 12, color: "var(--text-muted)", marginTop: 12 }}>
                You won't be charged yet
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── ROOT APP ── */
export default function App() {
  const [page, setPage] = useState("home");
  const [authModal, setAuthModal] = useState(null); // null | "login" | "signup"
  const [selectedCaregiver, setSelectedCaregiver] = useState(null);

  const onNav = (p, data) => {
    if (p === "profile" && data) setSelectedCaregiver(data);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onAuth = mode => setAuthModal(mode);

  return (
    <>
      <style>{css}</style>
      <div className="page-wrap">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo" onClick={() => onNav("home")}>
            <div className="nav-logo-dot" />
            Care<span>Connect</span>
          </div>
          <div className="nav-links">
            <span className="nav-link" onClick={() => onNav("search")}>Find a Caregiver</span>
            <span className="nav-link">For Caregivers</span>
            <span className="nav-link">How It Works</span>
          </div>
          <div className="nav-actions">
            <button className="btn btn-ghost" onClick={() => onAuth("login")}>Log In</button>
            <button className="btn btn-primary" onClick={() => onAuth("signup")}>Get Started</button>
          </div>
        </nav>

        {/* PAGES */}
        {page === "home" && <LandingPage onNav={onNav} onAuth={onAuth} />}
        {page === "search" && <SearchPage onNav={onNav} />}
        {page === "results" && <ResultsPage onNav={onNav} />}
        {page === "profile" && <ProfilePage caregiver={selectedCaregiver} onNav={onNav} onAuth={onAuth} />}

        {/* FOOTER */}
        <footer className="footer" style={{ marginTop: "auto" }}>
          <div className="footer-logo">Care<span>Connect</span></div>
          <p style={{ marginBottom: 8 }}>Connecting Nigerian Families With Verified Professional Caregivers</p>
          <p>© 2026 CareConnect. All rights reserved.</p>
        </footer>
      </div>

      {/* AUTH MODAL */}
      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
          onSwitch={() => setAuthModal(m => m === "login" ? "signup" : "login")}
        />
      )}
    </>
  );
}