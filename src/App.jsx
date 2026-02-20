import { useState } from "react";

const Fonts = () => (
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
);

const T = {
  blue:        "#0071e3",
  blueLight:   "#e8f0fd",
  blueMid:     "#c7d9f8",
  white:       "#ffffff",
  offWhite:    "#f5f7fa",
  border:      "#d1d5db",
  borderLight: "#e9ecf0",
  text:        "#0a0a0f",
  textMid:     "#3a3f4b",
  textMuted:   "#6b7280",
  textLight:   "#9ca3af",
  shadow:      "0 2px 12px rgba(0,113,227,0.10)",
  shadowMd:    "0 8px 32px rgba(0,113,227,0.14)",
  shadowLg:    "0 20px 60px rgba(0,113,227,0.18)",
  radiusSm:    "9px",
  radiusLg:    "20px",
};

const SEED_HACKATHONS = [
  { id:"h1", title:"AI Frontier Challenge", orgId:"o1", description:"Build next-generation AI tools that reshape how teams create, collaborate and ship.", tags:["AI","Machine Learning","Automation"], prize:"50000", currency:"$", status:"open", daysLeft:21, participants:312, projects:87, emoji:"🤖", accentHex:"#0071e3", featured:true },
  { id:"h2", title:"Green Tech Sprint", orgId:"o2", description:"Engineer climate-positive solutions — clean energy, sustainable infra, carbon-neutral tech.", tags:["Sustainability","CleanTech","Energy"], prize:"30000", currency:"€", status:"registration", daysLeft:45, participants:189, projects:0, emoji:"🌱", accentHex:"#30a46c", featured:false },
  { id:"h3", title:"FinTech Frontier", orgId:"o1", description:"Reimagine financial services with open banking, blockchain rails and AI-driven insight.", tags:["Fintech","Blockchain","Open Banking"], prize:"100000", currency:"$", status:"finished", daysLeft:null, participants:654, projects:142, emoji:"💳", accentHex:"#7c6fea", featured:false },
  { id:"h4", title:"Health & Wellness Sprint", orgId:"o2", description:"Create digital health tools that make healthcare accessible and effective for all.", tags:["Health","Wearables","Data"], prize:"20000", currency:"$", status:"open", daysLeft:12, participants:98, projects:22, emoji:"❤️", accentHex:"#e64d3d", featured:false },
  { id:"h5", title:"Space & Satellite Hack", orgId:"o3", description:"Push boundaries in space tech, satellite comms and earth observation pipelines.", tags:["Space","Satellite","Aerospace"], prize:"75000", currency:"$", status:"open", daysLeft:60, participants:423, projects:0, emoji:"🛸", accentHex:"#0071e3", featured:true },
  { id:"h6", title:"Education Revolution", orgId:"o3", description:"Design the classroom of tomorrow with immersive AR/VR and gamified personalised learning.", tags:["EdTech","AR/VR","Gamification"], prize:"15000", currency:"€", status:"winners", daysLeft:null, participants:211, projects:54, emoji:"📚", accentHex:"#f5a623", featured:false },
];

const SEED_SPONSORS = [
  { id:"s1", name:"TechCorp Global",  email:"sponsors@techcorp.io",    tier:"Gold",   status:"active" },
  { id:"s2", name:"OrbitLabs",        email:"hello@orbitlabs.space",   tier:"Silver", status:"active" },
  { id:"s3", name:"QuantumVC",        email:"invest@quantumvc.io",     tier:"Bronze", status:"active" },
];
const SEED_COHOSTS = [
  { id:"c1", name:"EcoFoundation",    email:"hello@ecofoundation.org", role:"Co-organiser", status:"active" },
  { id:"c2", name:"BuildersDAO",      email:"team@buildersdao.xyz",    role:"Community",    status:"active" },
];

const STATUS_META = {
  open:         { label:"Open",               bg:"#e8f9ef", text:"#1a7f45", dot:"#22c55e" },
  registration: { label:"Registrations Open", bg:"#e8f0fd", text:"#1a56a0", dot:"#0071e3" },
  finished:     { label:"Finished",           bg:"#f3f4f6", text:"#6b7280", dot:"#9ca3af" },
  winners:      { label:"Winners Announced",  bg:"#f3e8ff", text:"#7c3aed", dot:"#a855f7" },
  draft:        { label:"Draft",              bg:"#fef9e7", text:"#92650a", dot:"#f59e0b" },
};

const fmt = n => parseInt(n || 0).toLocaleString();

/* ─── STUDIO PRIMITIVES — module-level, never redeclared, prevents remount bug ─ */
const SLabel = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} style={{ display:"block", fontSize:12, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", marginBottom:7, cursor:"default" }}>
    {children}
  </label>
);
const SField = ({ label, fieldId, hint, children }) => (
  <div style={{ marginBottom:20 }}>
    <SLabel htmlFor={fieldId}>{label}</SLabel>
    {children}
    {hint && <p style={{ fontSize:12, color:T.textLight, margin:"5px 0 0" }}>{hint}</p>}
  </div>
);
const sInp = {
  width:"100%", boxSizing:"border-box", display:"block",
  border:`1.5px solid ${T.border}`, borderRadius:T.radiusSm,
  padding:"11px 14px", fontSize:14, fontFamily:"'Plus Jakarta Sans',sans-serif",
  color:T.text, background:T.white, outline:"none",
  transition:"border-color .15s, box-shadow .15s",
};
const sFocus = e => { e.target.style.borderColor = T.blue; e.target.style.boxShadow = `0 0 0 4px ${T.blueLight}`; };
const sBlur  = e => { e.target.style.borderColor = T.border; e.target.style.boxShadow = "none"; };

/* ═══════════════════════════════════════════════════════════════════════════════
   1. WHITELABEL STUDIO
═══════════════════════════════════════════════════════════════════════════════ */
function WhitelabelStudio({ onGenerate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    companyName:"", tagline:"", logoEmoji:"⚡", logoText:"",
    accentColor:"#0071e3", bgColor:"#f5f7fa", surfaceColor:"#ffffff",
    navLinks:"Hackathons, Sponsors, Blog",
    footerLinks:[
      { label:"About", url:"#" }, { label:"Contact", url:"#" },
      { label:"Terms", url:"#" }, { label:"Privacy",  url:"#" },
    ],
    cmsEmail:"", cmsPassword:"",
  });
  const up = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const Btn = ({ onClick, children, secondary }) => (
    <button onClick={onClick} style={{
      flex:1, padding:"13px 0", border: secondary ? `1.5px solid ${T.border}` : "none",
      borderRadius:T.radiusSm, fontSize:15, fontWeight:700, cursor:"pointer",
      fontFamily:"'Plus Jakarta Sans',sans-serif",
      background: secondary ? T.white : T.blue,
      color: secondary ? T.textMid : "#fff",
      boxShadow: secondary ? "none" : `0 4px 18px ${T.blue}44`,
    }}>{children}</button>
  );

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:T.offWhite, minHeight:"100vh", display:"flex", flexDirection:"column" }}>
      <Fonts />
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* Header */}
      <header style={{ background:T.white, borderBottom:`1px solid ${T.borderLight}`, padding:"0 40px", height:56, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:30, height:30, borderRadius:8, background:T.blue, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M7 2l5 5-5 5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontWeight:800, fontSize:15, color:T.text, letterSpacing:-.3 }}>
            TAIKAI <span style={{ color:T.blue }}>Whitelabel Studio</span>
          </span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          {[1,2,3].map(s => (
            <div key={s} style={{ width:s===step?28:8, height:8, borderRadius:4, transition:"all .3s", background: s===step ? T.blue : s<step ? "#a8c4f0" : T.borderLight }} />
          ))}
        </div>
      </header>

      {/* Body */}
      <div style={{ flex:1, display:"flex", justifyContent:"center", padding:"56px 24px" }}>
        <div style={{ width:"100%", maxWidth:520 }}>

          {/* STEP 1 */}
          {step === 1 && (
            <div style={{ animation:"fadeUp .35s ease" }}>
              <p style={{ fontSize:13, fontWeight:700, color:T.blue, letterSpacing:1, textTransform:"uppercase", margin:"0 0 10px" }}>Step 1 of 3</p>
              <h1 style={{ fontSize:34, fontWeight:800, color:T.text, margin:"0 0 8px", letterSpacing:-.8, lineHeight:1.1 }}>Brand Identity</h1>
              <p style={{ fontSize:15, color:T.textMuted, margin:"0 0 32px", lineHeight:1.6 }}>Name your platform and define how it appears to the world.</p>
              <div style={{ background:T.white, borderRadius:T.radiusLg, border:`1px solid ${T.borderLight}`, padding:28, boxShadow:T.shadow }}>
                <SField label="Company / Platform Name" fieldId="s1-company">
                  <input id="s1-company" style={sInp} value={form.companyName} placeholder="e.g. InnovateCo"
                    onChange={e => up("companyName", e.target.value)} onFocus={sFocus} onBlur={sBlur} />
                </SField>
                <SField label="Platform Tagline" fieldId="s1-tagline" hint="Shown under the hero heading on your homepage">
                  <input id="s1-tagline" style={sInp} value={form.tagline} placeholder="Where great builders ship fast"
                    onChange={e => up("tagline", e.target.value)} onFocus={sFocus} onBlur={sBlur} />
                </SField>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 80px", gap:12 }}>
                  <SField label="Logo Text" fieldId="s1-logotext" hint="Defaults to company name">
                    <input id="s1-logotext" style={sInp} value={form.logoText} placeholder="Optional short name"
                      onChange={e => up("logoText", e.target.value)} onFocus={sFocus} onBlur={sBlur} />
                  </SField>
                  <SField label="Icon" fieldId="s1-emoji">
                    <input id="s1-emoji" style={{ ...sInp, textAlign:"center", fontSize:22, padding:"8px" }} value={form.logoEmoji}
                      onChange={e => up("logoEmoji", e.target.value)} onFocus={sFocus} onBlur={sBlur} />
                  </SField>
                </div>
                <SField label="Navigation Links" fieldId="s1-nav" hint="Comma-separated labels for your top nav">
                  <input id="s1-nav" style={sInp} value={form.navLinks}
                    onChange={e => up("navLinks", e.target.value)} onFocus={sFocus} onBlur={sBlur} />
                </SField>
              </div>
              <div style={{ marginTop:14 }}>
                <Btn onClick={() => { if (!form.companyName.trim()) return alert("Company name is required."); setStep(2); }}>
                  Continue →
                </Btn>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div style={{ animation:"fadeUp .35s ease" }}>
              <p style={{ fontSize:13, fontWeight:700, color:T.blue, letterSpacing:1, textTransform:"uppercase", margin:"0 0 10px" }}>Step 2 of 3</p>
              <h1 style={{ fontSize:34, fontWeight:800, color:T.text, margin:"0 0 8px", letterSpacing:-.8, lineHeight:1.1 }}>Colours & Footer</h1>
              <p style={{ fontSize:15, color:T.textMuted, margin:"0 0 32px", lineHeight:1.6 }}>Set your brand palette and footer navigation links.</p>

              <div style={{ background:T.white, borderRadius:T.radiusLg, border:`1px solid ${T.borderLight}`, padding:28, boxShadow:T.shadow, marginBottom:14 }}>
                <p style={{ fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", margin:"0 0 16px" }}>Colour Palette</p>
                {[
                  { key:"accentColor",  label:"Accent / CTA colour", hint:"Buttons, links, highlights" },
                  { key:"bgColor",      label:"Page background",     hint:"Main canvas colour" },
                  { key:"surfaceColor", label:"Card & navbar surface",hint:"Cards, modals, navbar" },
                ].map(({ key, label, hint }) => (
                  <div key={key} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 0", borderBottom:`1px solid ${T.borderLight}` }}>
                    <div>
                      <p style={{ margin:0, fontSize:14, fontWeight:600, color:T.text }}>{label}</p>
                      <p style={{ margin:"2px 0 0", fontSize:12, color:T.textLight }}>{hint}</p>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <span style={{ fontSize:12, fontFamily:"monospace", color:T.textMuted }}>{form[key]}</span>
                      <label style={{ position:"relative", cursor:"pointer", display:"block" }}>
                        <div style={{ width:40, height:40, borderRadius:10, background:form[key], border:`2px solid ${T.borderLight}`, boxShadow:T.shadow }} />
                        <input type="color" value={form[key]} onChange={e => up(key, e.target.value)}
                          style={{ position:"absolute", opacity:0, inset:0, cursor:"pointer", width:"100%", height:"100%" }} />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background:T.white, borderRadius:T.radiusLg, border:`1px solid ${T.borderLight}`, padding:28, boxShadow:T.shadow }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                  <p style={{ fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", margin:0 }}>Footer Links</p>
                  <button onClick={() => up("footerLinks", [...form.footerLinks, { label:"", url:"#" }])}
                    style={{ fontSize:12, fontWeight:700, color:T.blue, background:T.blueLight, border:"none", borderRadius:6, padding:"5px 11px", cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                    + Add
                  </button>
                </div>
                <div style={{ display:"grid", gap:8 }}>
                  {form.footerLinks.map((fl, i) => (
                    <div key={i} style={{ display:"flex", gap:8, alignItems:"center" }}>
                      <input style={{ ...sInp, flex:1, width:"auto" }} placeholder="Label" value={fl.label}
                        onChange={e => { const u=[...form.footerLinks]; u[i]={...u[i],label:e.target.value}; up("footerLinks",u); }}
                        onFocus={sFocus} onBlur={sBlur} />
                      <input style={{ ...sInp, flex:2, width:"auto" }} placeholder="URL" value={fl.url}
                        onChange={e => { const u=[...form.footerLinks]; u[i]={...u[i],url:e.target.value}; up("footerLinks",u); }}
                        onFocus={sFocus} onBlur={sBlur} />
                      <button onClick={() => up("footerLinks", form.footerLinks.filter((_,j) => j!==i))}
                        style={{ width:34, height:34, borderRadius:7, border:"1.5px solid #fca5a5", background:"#fff5f5", color:"#ef4444", fontSize:18, cursor:"pointer", flexShrink:0, lineHeight:1 }}>×</button>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display:"flex", gap:10, marginTop:14 }}>
                <Btn secondary onClick={() => setStep(1)}>← Back</Btn>
                <Btn onClick={() => setStep(3)}>Continue →</Btn>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div style={{ animation:"fadeUp .35s ease" }}>
              <p style={{ fontSize:13, fontWeight:700, color:T.blue, letterSpacing:1, textTransform:"uppercase", margin:"0 0 10px" }}>Step 3 of 3</p>
              <h1 style={{ fontSize:34, fontWeight:800, color:T.text, margin:"0 0 8px", letterSpacing:-.8, lineHeight:1.1 }}>CMS Access</h1>
              <p style={{ fontSize:15, color:T.textMuted, margin:"0 0 32px", lineHeight:1.6 }}>Set your admin credentials to access the CMS dashboard.</p>

              <div style={{ background:T.white, borderRadius:T.radiusLg, border:`1px solid ${T.borderLight}`, padding:28, boxShadow:T.shadow, marginBottom:14 }}>
                <SField label="Admin Email" fieldId="s3-email">
                  <input id="s3-email" style={sInp} value={form.cmsEmail} placeholder="admin@yourplatform.io"
                    onChange={e => up("cmsEmail", e.target.value)} onFocus={sFocus} onBlur={sBlur} />
                </SField>
                <SField label="Admin Password" fieldId="s3-pass">
                  <input id="s3-pass" style={sInp} type="password" value={form.cmsPassword} placeholder="Set a strong password"
                    onChange={e => up("cmsPassword", e.target.value)} onFocus={sFocus} onBlur={sBlur} />
                </SField>
                {/* Summary */}
                <div style={{ background:T.offWhite, borderRadius:T.radiusSm, padding:"16px 18px" }}>
                  <p style={{ fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", margin:"0 0 12px" }}>Summary</p>
                  {[
                    ["Platform", `${form.logoEmoji} ${form.logoText || form.companyName}`],
                    ["Tagline",  form.tagline || "—"],
                    ["Nav",      form.navLinks],
                    ["Admin",    form.cmsEmail || "—"],
                  ].map(([k,v]) => (
                    <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                      <span style={{ fontSize:12, color:T.textMuted }}>{k}</span>
                      <span style={{ fontSize:13, fontWeight:600, color:T.text, textAlign:"right", maxWidth:300 }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <span style={{ fontSize:12, color:T.textMuted }}>Colours</span>
                    <div style={{ display:"flex", gap:5 }}>
                      {[form.accentColor, form.bgColor, form.surfaceColor].map((c,i) => (
                        <div key={i} style={{ width:18, height:18, borderRadius:5, background:c, border:`1.5px solid ${T.borderLight}` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display:"flex", gap:10 }}>
                <Btn secondary onClick={() => setStep(2)}>← Back</Btn>
                <Btn onClick={() => { if (!form.companyName) return alert("Missing company name"); onGenerate({ ...form, logoText: form.logoText || form.companyName }); }}>
                  🚀 Generate Platform
                </Btn>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   2. PUBLIC HOMEPAGE
═══════════════════════════════════════════════════════════════════════════════ */
function PublicPage({ brand, hackathons, onCMSLogin }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const A = brand.accentColor;
  const navLinks = brand.navLinks.split(",").map(s => s.trim()).filter(Boolean);

  const visible = hackathons.filter(h => {
    if (h.status === "draft") return false;
    const mf = filter==="All" || (filter==="Open"&&h.status==="open") || (filter==="Registration"&&h.status==="registration") || (filter==="Finished"&&(h.status==="finished"||h.status==="winners"));
    const ms = !search || h.title.toLowerCase().includes(search.toLowerCase()) || h.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return mf && ms;
  });
  const featured = visible.filter(h => h.featured);
  const rest     = visible.filter(h => !h.featured);

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:brand.bgColor, minHeight:"100vh", color:T.text }}>
      <Fonts />
      {/* NAV */}
      <nav style={{ background:`${brand.surfaceColor}f2`, backdropFilter:"blur(20px)", borderBottom:`1px solid ${T.borderLight}`, position:"sticky", top:0, zIndex:100, height:60, display:"flex", alignItems:"center", padding:"0 40px", gap:32 }}>
        <a href="#" style={{ display:"flex", alignItems:"center", gap:9, textDecoration:"none", flexShrink:0 }}>
          <div style={{ width:30, height:30, borderRadius:8, background:A, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>{brand.logoEmoji}</div>
          <span style={{ fontWeight:800, fontSize:15, color:T.text, letterSpacing:-.3 }}>{brand.logoText}</span>
        </a>
        <div style={{ flex:1, display:"flex", gap:24 }}>
          {navLinks.map((l,i) => <a key={i} href="#" style={{ fontSize:14, fontWeight:500, textDecoration:"none", color:i===0?A:T.textMuted }}>{l}</a>)}
        </div>
        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          <button onClick={onCMSLogin} style={{ background:"transparent", border:`1.5px solid ${T.border}`, color:T.textMid, borderRadius:8, padding:"7px 14px", fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>CMS</button>
          <button style={{ background:A, color:"#fff", border:"none", borderRadius:8, padding:"7px 16px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", boxShadow:`0 2px 10px ${A}44` }}>Sign up</button>
        </div>
      </nav>
      {/* HERO */}
      <div style={{ padding:"72px 40px 52px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-60, left:"50%", transform:"translateX(-50%)", width:700, height:360, borderRadius:"50%", background:`radial-gradient(ellipse,${A}18 0%,transparent 70%)`, pointerEvents:"none" }} />
        <div style={{ position:"relative", maxWidth:600, margin:"0 auto" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:T.blueLight, border:`1px solid ${T.blueMid}`, borderRadius:20, padding:"6px 14px", fontSize:13, fontWeight:600, color:A, marginBottom:20 }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:A, display:"inline-block" }} />
            {visible.filter(h => h.status==="open").length} live hackathons
          </div>
          <h1 style={{ fontSize:"clamp(40px,6vw,64px)", fontWeight:800, letterSpacing:"-1.5px", lineHeight:1.05, margin:"0 0 18px", color:T.text }}>Hackathons</h1>
          {brand.tagline && <p style={{ fontSize:17, color:T.textMuted, margin:"0 0 32px", lineHeight:1.6 }}>{brand.tagline}</p>}
          <div style={{ display:"flex", maxWidth:440, margin:"0 auto", background:brand.surfaceColor, borderRadius:11, border:`1.5px solid ${T.border}`, overflow:"hidden", boxShadow:T.shadow }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search hackathons or tags…"
              style={{ flex:1, border:"none", padding:"12px 16px", fontSize:14, fontFamily:"'Plus Jakarta Sans',sans-serif", color:T.text, background:"transparent", outline:"none" }} />
            <button style={{ background:A, border:"none", color:"#fff", padding:"0 20px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Search</button>
          </div>
        </div>
      </div>
      {/* FILTERS */}
      <div style={{ padding:"0 40px 32px", display:"flex", gap:8, alignItems:"center" }}>
        {["All","Open","Registration","Finished"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding:"7px 16px", borderRadius:8, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", border:`1.5px solid ${filter===f?A:T.border}`, background:filter===f?A:"transparent", color:filter===f?"#fff":T.textMid, transition:"all .15s" }}>{f}</button>
        ))}
        <span style={{ marginLeft:"auto", fontSize:13, color:T.textLight }}>{visible.length} result{visible.length!==1?"s":""}</span>
      </div>
      {/* CARDS */}
      <div style={{ padding:"0 40px 80px", maxWidth:1280, margin:"0 auto" }}>
        {featured.length>0 && !search && filter==="All" && (
          <div style={{ marginBottom:44 }}>
            <p style={{ fontSize:11, fontWeight:700, color:T.textLight, letterSpacing:1.5, textTransform:"uppercase", marginBottom:16 }}>Featured</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(480px,1fr))", gap:18 }}>
              {featured.map(h => <HCard key={h.id} h={h} accent={A} big />)}
            </div>
          </div>
        )}
        {rest.length>0 && (
          <div>
            {featured.length>0 && !search && filter==="All" && <p style={{ fontSize:11, fontWeight:700, color:T.textLight, letterSpacing:1.5, textTransform:"uppercase", marginBottom:16 }}>All Hackathons</p>}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))", gap:16 }}>
              {rest.map(h => <HCard key={h.id} h={h} accent={A} />)}
            </div>
          </div>
        )}
        {visible.length===0 && <div style={{ textAlign:"center", padding:"80px 0", color:T.textLight }}><div style={{ fontSize:48, marginBottom:12 }}>🔍</div><p>No hackathons found</p></div>}
      </div>
      {/* FOOTER */}
      <footer style={{ borderTop:`1px solid ${T.borderLight}`, background:brand.surfaceColor, padding:"22px 40px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:22, height:22, borderRadius:5, background:A, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11 }}>{brand.logoEmoji}</div>
          <span style={{ fontSize:13, color:T.textMuted, fontWeight:500 }}>© {new Date().getFullYear()} {brand.logoText}</span>
        </div>
        <div style={{ display:"flex", gap:22 }}>
          {brand.footerLinks.map((l,i) => <a key={i} href={l.url} style={{ fontSize:13, color:T.textMuted, textDecoration:"none" }}>{l.label}</a>)}
        </div>
      </footer>
    </div>
  );
}

function HCard({ h, accent, big }) {
  const sm = STATUS_META[h.status] || STATUS_META.open;
  const [hov, setHov] = useState(false);
  return (
    <div style={{ background:T.white, borderRadius:big?16:12, border:`1px solid ${T.borderLight}`, overflow:"hidden", cursor:"pointer", transition:"transform .2s,box-shadow .2s", transform:hov?"translateY(-3px)":"", boxShadow:hov?T.shadowMd:T.shadow }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={{ height:big?150:110, background:`linear-gradient(135deg,${h.accentHex}18 0%,${h.accentHex}06 100%)`, position:"relative", display:"flex", alignItems:"center", justifyContent:"center", borderBottom:`1px solid ${T.borderLight}` }}>
        <div style={{ width:big?58:46, height:big?58:46, borderRadius:14, background:h.accentHex, display:"flex", alignItems:"center", justifyContent:"center", fontSize:big?28:22, boxShadow:`0 6px 24px ${h.accentHex}44` }}>{h.emoji}</div>
        <div style={{ position:"absolute", top:10, right:10 }}>
          <span style={{ background:sm.bg, color:sm.text, borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:700, display:"inline-flex", alignItems:"center", gap:5 }}>
            <span style={{ width:5, height:5, borderRadius:"50%", background:sm.dot }} />{sm.label}
          </span>
        </div>
        {h.daysLeft && <div style={{ position:"absolute", top:10, left:10 }}><span style={{ background:"rgba(0,0,0,0.07)", color:T.textMid, borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:500 }}>{h.daysLeft}d left</span></div>}
      </div>
      <div style={{ padding:big?"20px 22px":"16px 18px" }}>
        <h3 style={{ fontSize:big?18:15, fontWeight:700, margin:"0 0 6px", lineHeight:1.3, color:T.text }}>{h.title}</h3>
        <p style={{ fontSize:13, color:T.textMuted, margin:"0 0 12px", lineHeight:1.6, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{h.description}</p>
        <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:14 }}>
          {h.tags.map(t => <span key={t} style={{ background:T.offWhite, color:T.textMid, borderRadius:5, padding:"3px 9px", fontSize:11, fontWeight:500, border:`1px solid ${T.borderLight}` }}>{t}</span>)}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:`1px solid ${T.borderLight}`, paddingTop:12 }}>
          <div style={{ display:"flex", gap:12 }}>
            <span style={{ fontSize:12, color:T.textLight }}>👥 {fmt(h.participants)}</span>
            {h.projects>0 && <span style={{ fontSize:12, color:T.textLight }}>📁 {fmt(h.projects)}</span>}
          </div>
          <span style={{ fontWeight:800, fontSize:big?20:17, color:accent, letterSpacing:-.5 }}>{h.currency}{fmt(h.prize)}</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   3. CMS LOGIN
═══════════════════════════════════════════════════════════════════════════════ */
function CMSLogin({ brand, onLogin, onBack }) {
  const [email, setEmail] = useState(brand.cmsEmail || "");
  const [pass,  setPass]  = useState("");
  const [err,   setErr]   = useState("");
  const A = brand.accentColor;

  const inp2 = { width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:T.radiusSm, padding:"12px 14px", fontSize:14, fontFamily:"'Plus Jakarta Sans',sans-serif", color:T.text, background:T.white, outline:"none", display:"block" };
  const foc = e => { e.target.style.borderColor=A; e.target.style.boxShadow=`0 0 0 4px ${T.blueLight}`; };
  const blr = e => { e.target.style.borderColor=T.border; e.target.style.boxShadow="none"; };

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:T.offWhite, minHeight:"100vh", display:"flex" }}>
      <Fonts />
      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:48 }}>
        <div style={{ width:"100%", maxWidth:380 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:52 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:A, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>{brand.logoEmoji}</div>
            <div>
              <p style={{ fontWeight:800, fontSize:15, color:T.text, margin:0, letterSpacing:-.3 }}>{brand.logoText}</p>
              <p style={{ fontSize:11, color:T.textLight, margin:0, fontWeight:500 }}>CMS Dashboard</p>
            </div>
          </div>
          <h1 style={{ fontSize:30, fontWeight:800, color:T.text, margin:"0 0 6px", letterSpacing:-.7 }}>Welcome back</h1>
          <p style={{ fontSize:14, color:T.textMuted, margin:"0 0 28px" }}>Sign in to manage your hackathon platform</p>
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            <div>
              <label htmlFor="cl-email" style={{ display:"block", fontSize:12, fontWeight:700, color:T.textMid, letterSpacing:.4, textTransform:"uppercase", marginBottom:7 }}>Email address</label>
              <input id="cl-email" style={inp2} value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@yourplatform.io" onFocus={foc} onBlur={blr} />
            </div>
            <div>
              <label htmlFor="cl-pass" style={{ display:"block", fontSize:12, fontWeight:700, color:T.textMid, letterSpacing:.4, textTransform:"uppercase", marginBottom:7 }}>Password</label>
              <input id="cl-pass" style={inp2} type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" onFocus={foc} onBlur={blr} />
            </div>
            {err && <p style={{ fontSize:13, color:"#ef4444", margin:0, fontWeight:500 }}>{err}</p>}
            <button onClick={() => { if(!email||!pass){setErr("Please enter your email and password.");return;} onLogin(); }}
              style={{ padding:13, background:A, color:"#fff", border:"none", borderRadius:T.radiusSm, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", boxShadow:`0 4px 18px ${A}44`, marginTop:4 }}>
              Sign in →
            </button>
            <p style={{ fontSize:12, color:T.textLight, textAlign:"center", margin:0 }}>Any credentials work in demo mode</p>
          </div>
          <button onClick={onBack} style={{ marginTop:32, background:"none", border:"none", color:T.textLight, fontSize:13, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>← Back to public site</button>
        </div>
      </div>
      <div style={{ width:460, background:`linear-gradient(160deg,${A}08 0%,${T.blueLight} 100%)`, borderLeft:`1px solid ${T.borderLight}`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:48, gap:30 }}>
        {[
          { icon:"🏆", title:"Create & publish hackathons", desc:"Full control over timelines, prizes, judges and eligibility." },
          { icon:"🏢", title:"Manage clients & plans",      desc:"Onboard organisations, assign tiers and track usage at a glance." },
          { icon:"🎨", title:"Brand the experience",        desc:"Your colours, logo and copy — everywhere. Zero TAIKAI traces." },
        ].map(f => (
          <div key={f.icon} style={{ display:"flex", gap:16, maxWidth:340 }}>
            <div style={{ width:46, height:46, borderRadius:13, background:`${A}18`, border:`1.5px solid ${A}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{f.icon}</div>
            <div>
              <p style={{ fontWeight:700, fontSize:14, color:T.text, margin:"0 0 4px" }}>{f.title}</p>
              <p style={{ fontSize:13, color:T.textMuted, margin:0, lineHeight:1.6 }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   4. CMS DASHBOARD
═══════════════════════════════════════════════════════════════════════════════ */
function CMSDashboard({ brand, setBrand, hackathons, setHackathons, sponsors, setSponsors, cohosts, setCohosts, onLogout, onViewSite }) {
  const [section,       setSection]     = useState("overview");
  const [editHack,      setEditHack]    = useState(null);
  const [editSponsor,   setEditSponsor] = useState(null);
  const [editCohost,    setEditCohost]  = useState(null);
  const A = brand.accentColor;

  const stats = [
    { label:"Total Hackathons", value:hackathons.length,                                      icon:"🏆", bg:"#e8f0fd" },
    { label:"Active Now",       value:hackathons.filter(h=>h.status==="open").length,         icon:"🔥", bg:"#fef9e7" },
    { label:"Sponsors",         value:sponsors.length,                                        icon:"💰", bg:"#e8f9ef" },
    { label:"Co-Hosts",         value:cohosts.length,                                         icon:"🤝", bg:"#f3e8ff" },
  ];
  const navItems = [
    { key:"overview",   icon:"◉",  label:"Overview"   },
    { key:"hackathons", icon:"🏆", label:"Hackathons" },
    { key:"sponsors",   icon:"💰", label:"Sponsors"   },
    { key:"cohosts",    icon:"🤝", label:"Co-Hosts"   },
    { key:"branding",   icon:"🎨", label:"Branding"   },
  ];

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:T.offWhite, minHeight:"100vh", display:"flex", color:T.text }}>
      <Fonts />
      {/* SIDEBAR */}
      <aside style={{ width:220, background:T.white, borderRight:`1px solid ${T.borderLight}`, display:"flex", flexDirection:"column", position:"fixed", height:"100vh", zIndex:20 }}>
        <div style={{ padding:"18px 20px 16px", borderBottom:`1px solid ${T.borderLight}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
            <div style={{ width:30, height:30, borderRadius:8, background:A, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>{brand.logoEmoji}</div>
            <div>
              <p style={{ fontWeight:800, fontSize:13, color:T.text, margin:0, letterSpacing:-.2 }}>{brand.logoText}</p>
              <p style={{ fontSize:10, color:T.textLight, margin:0, fontWeight:500 }}>CMS Admin</p>
            </div>
          </div>
        </div>
        <nav style={{ padding:"14px 12px", flex:1 }}>
          <p style={{ fontSize:10, fontWeight:700, color:T.textLight, letterSpacing:1, textTransform:"uppercase", padding:"0 8px", marginBottom:8 }}>Menu</p>
          {navItems.map(n => (
            <button key={n.key} onClick={() => setSection(n.key)} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"9px 12px", borderRadius:9, border:"none", cursor:"pointer", marginBottom:2, background:section===n.key?T.blueLight:"transparent", color:section===n.key?A:T.textMid, fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, fontWeight:section===n.key?700:500, textAlign:"left", transition:"all .15s" }}>
              <span style={{ fontSize:14 }}>{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div style={{ padding:"0 12px 20px", display:"flex", flexDirection:"column", gap:6 }}>
          <button onClick={onViewSite} style={{ width:"100%", padding:"8px 12px", borderRadius:8, border:`1px solid ${T.border}`, background:"transparent", color:T.textMuted, fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:12, fontWeight:500, cursor:"pointer", textAlign:"left" }}>↗ View public site</button>
          <button onClick={onLogout}   style={{ width:"100%", padding:"8px 12px", borderRadius:8, border:"none", background:"transparent", color:T.textLight, fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:12, cursor:"pointer", textAlign:"left" }}>← Log out</button>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ marginLeft:220, flex:1, padding:36, overflowY:"auto" }}>

        {section==="overview" && (
          <div>
            <h1 style={{ fontSize:26, fontWeight:800, letterSpacing:-.6, margin:"0 0 4px" }}>Overview</h1>
            <p style={{ fontSize:14, color:T.textMuted, margin:"0 0 28px" }}>Here's what's happening on your platform</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
              {stats.map(s => (
                <div key={s.label} style={{ background:T.white, borderRadius:14, padding:"20px 22px", border:`1px solid ${T.borderLight}`, boxShadow:T.shadow }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, marginBottom:14 }}>{s.icon}</div>
                  <div style={{ fontSize:28, fontWeight:800, letterSpacing:-1, color:T.text, marginBottom:2 }}>{fmt(s.value)}</div>
                  <div style={{ fontSize:12, color:T.textMuted, fontWeight:500 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background:T.white, borderRadius:14, border:`1px solid ${T.borderLight}`, overflow:"hidden", boxShadow:T.shadow }}>
              <div style={{ padding:"16px 22px", borderBottom:`1px solid ${T.borderLight}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <p style={{ fontWeight:700, fontSize:14, margin:0 }}>Recent Hackathons</p>
                <button onClick={() => setSection("hackathons")} style={{ fontSize:12, color:A, background:"none", border:"none", cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:600 }}>View all →</button>
              </div>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead><tr style={{ borderBottom:`1px solid ${T.borderLight}`, background:T.offWhite }}>
                  {["Hackathon","Status","Participants","Prize"].map(h => (
                    <th key={h} style={{ padding:"11px 22px", textAlign:"left", fontSize:11, color:T.textLight, fontWeight:700, textTransform:"uppercase", letterSpacing:.8 }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {hackathons.slice(0,5).map(h => {
                    const sm = STATUS_META[h.status]||STATUS_META.open;
                    return (
                      <tr key={h.id} style={{ borderBottom:`1px solid ${T.borderLight}` }}>
                        <td style={{ padding:"13px 22px", fontSize:14, fontWeight:600 }}>{h.emoji} {h.title}</td>
                        <td style={{ padding:"13px 22px" }}><span style={{ background:sm.bg, color:sm.text, borderRadius:5, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{sm.label}</span></td>
                        <td style={{ padding:"13px 22px", fontSize:13, color:T.textMuted }}>{fmt(h.participants)}</td>
                        <td style={{ padding:"13px 22px", fontWeight:800, fontSize:14, color:A }}>{h.currency}{fmt(h.prize)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section==="hackathons" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <div>
                <h1 style={{ fontSize:26, fontWeight:800, letterSpacing:-.6, margin:"0 0 3px" }}>Hackathons</h1>
                <p style={{ fontSize:14, color:T.textMuted, margin:0 }}>{hackathons.length} total</p>
              </div>
              <button onClick={() => setEditHack({ id:`h${Date.now()}`, title:"", orgId:"", description:"", tags:[], prize:"", currency:"$", status:"draft", daysLeft:30, participants:0, projects:0, emoji:"🚀", accentHex:A, featured:false })}
                style={{ background:A, color:"#fff", border:"none", borderRadius:9, padding:"10px 18px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", boxShadow:`0 2px 10px ${A}44` }}>
                + New Hackathon
              </button>
            </div>
            <div style={{ display:"grid", gap:10 }}>
              {hackathons.map(h => {
                const sm = STATUS_META[h.status]||STATUS_META.open;
                return (
                  <div key={h.id} style={{ background:T.white, borderRadius:12, border:`1px solid ${T.borderLight}`, padding:"14px 18px", display:"flex", alignItems:"center", gap:14, boxShadow:T.shadow }}>
                    <div style={{ width:40, height:40, borderRadius:10, background:h.accentHex, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{h.emoji}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
                        <p style={{ fontWeight:700, fontSize:14, margin:0 }}>{h.title}</p>
                        {h.featured && <span style={{ background:T.blueLight, color:A, borderRadius:4, padding:"1px 7px", fontSize:10, fontWeight:700 }}>FEATURED</span>}
                      </div>
                      <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                        <span style={{ background:sm.bg, color:sm.text, borderRadius:4, padding:"2px 7px", fontSize:11, fontWeight:700 }}>{sm.label}</span>
                        <span style={{ fontSize:12, color:T.textLight }}>👥 {fmt(h.participants)}</span>
                      </div>
                    </div>
                    <span style={{ fontWeight:800, fontSize:16, color:A, marginRight:12 }}>{h.currency}{fmt(h.prize)}</span>
                    <div style={{ display:"flex", gap:7 }}>
                      <button onClick={() => setEditHack({...h})} style={{ padding:"6px 13px", borderRadius:7, border:`1px solid ${T.border}`, background:"transparent", color:T.textMid, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Edit</button>
                      <button onClick={() => { if(window.confirm("Delete?")) setHackathons(hackathons.filter(x=>x.id!==h.id)); }} style={{ padding:"6px 13px", borderRadius:7, border:"1px solid #fca5a5", background:"#fff5f5", color:"#ef4444", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Delete</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {section==="sponsors" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <div>
                <h1 style={{ fontSize:26, fontWeight:800, letterSpacing:-.6, margin:"0 0 3px" }}>Sponsors</h1>
                <p style={{ fontSize:14, color:T.textMuted, margin:0 }}>{sponsors.length} sponsors</p>
              </div>
              <button onClick={() => setEditSponsor({ id:`s${Date.now()}`, name:"", email:"", tier:"Bronze", status:"active" })}
                style={{ background:A, color:"#fff", border:"none", borderRadius:9, padding:"10px 18px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", boxShadow:`0 2px 10px ${A}44` }}>
                + Add Sponsor
              </button>
            </div>
            <div style={{ background:T.white, borderRadius:14, border:`1px solid ${T.borderLight}`, overflow:"hidden", boxShadow:T.shadow }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead><tr style={{ borderBottom:`1px solid ${T.borderLight}`, background:T.offWhite }}>
                  {["Company","Email","Tier","Status",""].map(h => (
                    <th key={h} style={{ padding:"11px 20px", textAlign:"left", fontSize:11, color:T.textLight, fontWeight:700, textTransform:"uppercase", letterSpacing:.8 }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {sponsors.map(s => {
                    const tc = s.tier==="Gold"?{bg:"#fef9e7",text:"#92650a"}:s.tier==="Silver"?{bg:"#f3f4f6",text:"#4b5563"}:{bg:"#fff7ed",text:"#9a3412"};
                    return (
                      <tr key={s.id} style={{ borderBottom:`1px solid ${T.borderLight}` }}>
                        <td style={{ padding:"14px 20px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                            <div style={{ width:32, height:32, borderRadius:8, background:"#fef9e7", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:14, color:"#92650a" }}>{s.name.charAt(0)}</div>
                            <span style={{ fontWeight:600, fontSize:14 }}>{s.name}</span>
                          </div>
                        </td>
                        <td style={{ padding:"14px 20px", fontSize:13, color:T.textMuted }}>{s.email}</td>
                        <td style={{ padding:"14px 20px" }}><span style={{ background:tc.bg, color:tc.text, borderRadius:5, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{s.tier}</span></td>
                        <td style={{ padding:"14px 20px" }}><span style={{ background:s.status==="active"?"#e8f9ef":"#f3f4f6", color:s.status==="active"?"#1a7f45":"#6b7280", borderRadius:5, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{s.status}</span></td>
                        <td style={{ padding:"14px 20px" }}>
                          <div style={{ display:"flex", gap:7 }}>
                            <button onClick={() => setEditSponsor({...s})} style={{ padding:"5px 11px", borderRadius:6, border:`1px solid ${T.border}`, background:"transparent", color:T.textMid, fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Edit</button>
                            <button onClick={() => { if(window.confirm("Remove?")) setSponsors(sponsors.filter(x=>x.id!==s.id)); }} style={{ padding:"5px 11px", borderRadius:6, border:"1px solid #fca5a5", background:"#fff5f5", color:"#ef4444", fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Remove</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section==="cohosts" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <div>
                <h1 style={{ fontSize:26, fontWeight:800, letterSpacing:-.6, margin:"0 0 3px" }}>Co-Hosts</h1>
                <p style={{ fontSize:14, color:T.textMuted, margin:0 }}>{cohosts.length} co-hosts</p>
              </div>
              <button onClick={() => setEditCohost({ id:`c${Date.now()}`, name:"", email:"", role:"Co-organiser", status:"active" })}
                style={{ background:A, color:"#fff", border:"none", borderRadius:9, padding:"10px 18px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", boxShadow:`0 2px 10px ${A}44` }}>
                + Add Co-Host
              </button>
            </div>
            <div style={{ background:T.white, borderRadius:14, border:`1px solid ${T.borderLight}`, overflow:"hidden", boxShadow:T.shadow }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead><tr style={{ borderBottom:`1px solid ${T.borderLight}`, background:T.offWhite }}>
                  {["Organisation","Email","Role","Status",""].map(h => (
                    <th key={h} style={{ padding:"11px 20px", textAlign:"left", fontSize:11, color:T.textLight, fontWeight:700, textTransform:"uppercase", letterSpacing:.8 }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {cohosts.map(c => (
                    <tr key={c.id} style={{ borderBottom:`1px solid ${T.borderLight}` }}>
                      <td style={{ padding:"14px 20px" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ width:32, height:32, borderRadius:8, background:T.blueLight, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:14, color:A }}>{c.name.charAt(0)}</div>
                          <span style={{ fontWeight:600, fontSize:14 }}>{c.name}</span>
                        </div>
                      </td>
                      <td style={{ padding:"14px 20px", fontSize:13, color:T.textMuted }}>{c.email}</td>
                      <td style={{ padding:"14px 20px" }}><span style={{ background:T.blueLight, color:A, borderRadius:5, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{c.role}</span></td>
                      <td style={{ padding:"14px 20px" }}><span style={{ background:c.status==="active"?"#e8f9ef":"#f3f4f6", color:c.status==="active"?"#1a7f45":"#6b7280", borderRadius:5, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{c.status}</span></td>
                      <td style={{ padding:"14px 20px" }}>
                        <div style={{ display:"flex", gap:7 }}>
                          <button onClick={() => setEditCohost({...c})} style={{ padding:"5px 11px", borderRadius:6, border:`1px solid ${T.border}`, background:"transparent", color:T.textMid, fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Edit</button>
                          <button onClick={() => { if(window.confirm("Remove?")) setCohosts(cohosts.filter(x=>x.id!==c.id)); }} style={{ padding:"5px 11px", borderRadius:6, border:"1px solid #fca5a5", background:"#fff5f5", color:"#ef4444", fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Remove</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section==="branding" && <BrandEditor brand={brand} setBrand={setBrand} accent={A} />}
      </main>

      {editHack    && <HackModal    hack={editHack}       accent={A} onClose={() => setEditHack(null)}    onSave={h => { const ex=hackathons.find(x=>x.id===h.id); setHackathons(ex?hackathons.map(x=>x.id===h.id?h:x):[...hackathons,h]); setEditHack(null); }} />}
      {editSponsor && <SponsorModal sponsor={editSponsor} accent={A} onClose={() => setEditSponsor(null)} onSave={s => { const ex=sponsors.find(x=>x.id===s.id); setSponsors(ex?sponsors.map(x=>x.id===s.id?s:x):[...sponsors,s]); setEditSponsor(null); }} />}
      {editCohost  && <CohostModal  cohost={editCohost}   accent={A} onClose={() => setEditCohost(null)}  onSave={c => { const ex=cohosts.find(x=>x.id===c.id); setCohosts(ex?cohosts.map(x=>x.id===c.id?c:x):[...cohosts,c]); setEditCohost(null); }} />}
    </div>
  );
}

function BrandEditor({ brand, setBrand, accent }) {
  const [f, setF] = useState({...brand});
  const [saved, setSaved] = useState(false);
  const up = (k,v) => setF(p => ({...p,[k]:v}));
  const inp2 = { width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:T.radiusSm, padding:"10px 13px", fontSize:14, fontFamily:"'Plus Jakarta Sans',sans-serif", color:T.text, background:T.white, outline:"none" };
  const foc = e => { e.target.style.borderColor=accent; };
  const blr = e => { e.target.style.borderColor=T.border; };

  return (
    <div>
      <h1 style={{ fontSize:26, fontWeight:800, letterSpacing:-.6, margin:"0 0 4px" }}>Branding</h1>
      <p style={{ fontSize:14, color:T.textMuted, margin:"0 0 28px" }}>Customise your public-facing platform</p>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <div style={{ background:T.white, borderRadius:14, border:`1px solid ${T.borderLight}`, padding:24, boxShadow:T.shadow }}>
          <p style={{ fontWeight:700, fontSize:12, color:T.textMid, textTransform:"uppercase", letterSpacing:.5, margin:"0 0 18px" }}>Identity</p>
          {[{k:"companyName",l:"Company Name",p:"Acme"},{k:"logoText",l:"Logo Text",p:"Short name"},{k:"tagline",l:"Tagline",p:"Your tagline"}].map(({k,l,p}) => (
            <div key={k} style={{ marginBottom:14 }}>
              <label htmlFor={`be-${k}`} style={{ display:"block", fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", marginBottom:7 }}>{l}</label>
              <input id={`be-${k}`} style={inp2} value={f[k]||""} onChange={e=>up(k,e.target.value)} placeholder={p} onFocus={foc} onBlur={blr} />
            </div>
          ))}
          <div style={{ marginBottom:14 }}>
            <label htmlFor="be-emoji" style={{ display:"block", fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", marginBottom:7 }}>Logo Icon</label>
            <input id="be-emoji" style={{...inp2,width:80,textAlign:"center",fontSize:20}} value={f.logoEmoji} onChange={e=>up("logoEmoji",e.target.value)} />
          </div>
          <div>
            <label htmlFor="be-nav" style={{ display:"block", fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", marginBottom:7 }}>Nav Links</label>
            <input id="be-nav" style={inp2} value={f.navLinks} onChange={e=>up("navLinks",e.target.value)} onFocus={foc} onBlur={blr} />
          </div>
        </div>
        <div style={{ background:T.white, borderRadius:14, border:`1px solid ${T.borderLight}`, padding:24, boxShadow:T.shadow }}>
          <p style={{ fontWeight:700, fontSize:12, color:T.textMid, textTransform:"uppercase", letterSpacing:.5, margin:"0 0 18px" }}>Colours</p>
          {[{k:"accentColor",l:"Accent / CTA"},{k:"bgColor",l:"Page Background"},{k:"surfaceColor",l:"Card Surface"}].map(({k,l}) => (
            <div key={k} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 0", borderBottom:`1px solid ${T.borderLight}` }}>
              <span style={{ fontSize:14, fontWeight:600 }}>{l}</span>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:12, fontFamily:"monospace", color:T.textMuted }}>{f[k]}</span>
                <label style={{ position:"relative", cursor:"pointer", display:"block" }}>
                  <div style={{ width:36, height:36, borderRadius:9, background:f[k], border:`1.5px solid ${T.borderLight}` }} />
                  <input type="color" value={f[k]} onChange={e=>up(k,e.target.value)} style={{ position:"absolute", opacity:0, inset:0, cursor:"pointer", width:"100%", height:"100%" }} />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background:T.white, borderRadius:14, border:`1px solid ${T.borderLight}`, padding:24, boxShadow:T.shadow, marginBottom:16 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <p style={{ fontWeight:700, fontSize:12, color:T.textMid, textTransform:"uppercase", letterSpacing:.5, margin:0 }}>Footer Links</p>
          <button onClick={() => up("footerLinks",[...f.footerLinks,{label:"",url:"#"}])} style={{ background:T.blueLight, color:accent, border:"none", borderRadius:6, padding:"5px 11px", fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>+ Add</button>
        </div>
        <div style={{ display:"grid", gap:8 }}>
          {f.footerLinks.map((fl,i) => (
            <div key={i} style={{ display:"flex", gap:8 }}>
              <input style={{...inp2,flex:1}} placeholder="Label" value={fl.label} onChange={e=>{const u=[...f.footerLinks];u[i]={...u[i],label:e.target.value};up("footerLinks",u);}} />
              <input style={{...inp2,flex:2}} placeholder="URL" value={fl.url} onChange={e=>{const u=[...f.footerLinks];u[i]={...u[i],url:e.target.value};up("footerLinks",u);}} />
              <button onClick={()=>up("footerLinks",f.footerLinks.filter((_,j)=>j!==i))} style={{ width:34,height:34,borderRadius:7,border:"1px solid #fca5a5",background:"#fff5f5",color:"#ef4444",fontSize:18,cursor:"pointer",flexShrink:0,lineHeight:1 }}>×</button>
            </div>
          ))}
        </div>
      </div>
      {/* Preview */}
      <div style={{ borderRadius:12, overflow:"hidden", border:`1px solid ${T.borderLight}`, marginBottom:20 }}>
        <p style={{ background:T.offWhite, margin:0, padding:"8px 16px", fontSize:11, fontWeight:700, color:T.textLight, letterSpacing:1, textTransform:"uppercase" }}>Live Preview</p>
        <div style={{ background:f.surfaceColor, padding:"12px 20px", display:"flex", alignItems:"center", gap:10, borderBottom:`1px solid ${T.borderLight}` }}>
          <div style={{ width:26,height:26,borderRadius:7,background:f.accentColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13 }}>{f.logoEmoji}</div>
          <span style={{ fontWeight:800, fontSize:13, color:T.text }}>{f.logoText||f.companyName}</span>
          <div style={{ flex:1, display:"flex", gap:16, marginLeft:10 }}>
            {(f.navLinks||"").split(",").slice(0,3).map((l,i) => <span key={i} style={{ fontSize:12, color:i===0?f.accentColor:T.textMuted }}>{l.trim()}</span>)}
          </div>
          <span style={{ background:f.accentColor, color:"#fff", borderRadius:6, padding:"4px 11px", fontSize:11, fontWeight:700 }}>Sign up</span>
        </div>
        <div style={{ background:f.bgColor, padding:22, textAlign:"center" }}>
          <p style={{ fontWeight:800, fontSize:18, color:T.text, margin:"0 0 5px" }}>{f.tagline||"Your Hackathon Platform"}</p>
          <p style={{ fontSize:12, color:T.textMuted, margin:0 }}>Homepage preview</p>
        </div>
      </div>
      <button onClick={() => { setBrand(f); setSaved(true); setTimeout(()=>setSaved(false),2000); }}
        style={{ padding:"12px 28px", background:saved?"#22c55e":accent, color:"#fff", border:"none", borderRadius:T.radiusSm, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", transition:"background .3s", boxShadow:`0 4px 14px ${accent}44` }}>
        {saved ? "✓ Saved!" : "Save Changes"}
      </button>
    </div>
  );
}

function HackModal({ hack, accent, onSave, onClose }) {
  const [f, setF] = useState({...hack});
  const up = (k,v) => setF(p=>({...p,[k]:v}));
  const inp2 = { width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:8, padding:"10px 13px", fontSize:14, fontFamily:"'Plus Jakarta Sans',sans-serif", color:T.text, background:T.white, outline:"none" };
  const foc = e => { e.target.style.borderColor=accent; };
  const blr = e => { e.target.style.borderColor=T.border; };
  const Lbl = ({ id, children }) => <label htmlFor={id} style={{ display:"block", fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", marginBottom:6 }}>{children}</label>;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.25)", backdropFilter:"blur(4px)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }} onClick={onClose}>
      <div style={{ background:T.white, borderRadius:20, border:`1px solid ${T.borderLight}`, padding:32, maxWidth:580, width:"100%", maxHeight:"90vh", overflowY:"auto", boxShadow:T.shadowLg }} onClick={e=>e.stopPropagation()}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <h2 style={{ fontSize:20, fontWeight:800, margin:0, letterSpacing:-.4 }}>{hack.title?"Edit Hackathon":"New Hackathon"}</h2>
          <button onClick={onClose} style={{ background:T.offWhite, border:"none", width:32, height:32, borderRadius:8, fontSize:18, cursor:"pointer", color:T.textMid }}>×</button>
        </div>
        <div style={{ display:"grid", gap:13 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 72px", gap:10 }}>
            <div><Lbl id="hm-t">Title</Lbl><input id="hm-t" style={inp2} value={f.title} onChange={e=>up("title",e.target.value)} onFocus={foc} onBlur={blr} /></div>
            <div><Lbl id="hm-e">Icon</Lbl><input id="hm-e" style={{...inp2,textAlign:"center",fontSize:20,padding:"8px"}} value={f.emoji} onChange={e=>up("emoji",e.target.value)} /></div>
          </div>
          <div><Lbl id="hm-d">Description</Lbl><textarea id="hm-d" style={{...inp2,height:74,resize:"vertical"}} value={f.description} onChange={e=>up("description",e.target.value)} /></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div><Lbl id="hm-p">Prize</Lbl><input id="hm-p" style={inp2} type="number" value={f.prize} onChange={e=>up("prize",e.target.value)} onFocus={foc} onBlur={blr} /></div>
            <div><Lbl id="hm-c">Currency</Lbl><select id="hm-c" style={{...inp2,appearance:"none"}} value={f.currency} onChange={e=>up("currency",e.target.value)}>{["$","€","£","¥"].map(c=><option key={c}>{c}</option>)}</select></div>
          </div>
          <div>
            <Lbl id="hm-s">Status</Lbl><select id="hm-s" style={{...inp2,appearance:"none"}} value={f.status} onChange={e=>up("status",e.target.value)}>{Object.entries(STATUS_META).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select>
          </div>
          <div><Lbl id="hm-tg">Tags (comma-separated)</Lbl><input id="hm-tg" style={inp2} value={f.tags.join(", ")} onChange={e=>up("tags",e.target.value.split(",").map(s=>s.trim()).filter(Boolean))} /></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 60px", gap:10 }}>
            <div><Lbl id="hm-dl">Days Left</Lbl><input id="hm-dl" style={inp2} type="number" value={f.daysLeft||""} onChange={e=>up("daysLeft",e.target.value?parseInt(e.target.value):null)} /></div>
            <div><Lbl id="hm-h">Card Colour</Lbl><input id="hm-h" style={{...inp2,fontFamily:"monospace"}} value={f.accentHex} onChange={e=>up("accentHex",e.target.value)} /></div>
            <div><Lbl>Pick</Lbl><label style={{position:"relative",cursor:"pointer",display:"block"}}><div style={{height:38,borderRadius:8,background:f.accentHex,border:`1.5px solid ${T.borderLight}`}}/><input type="color" value={f.accentHex} onChange={e=>up("accentHex",e.target.value)} style={{position:"absolute",opacity:0,inset:0,cursor:"pointer",width:"100%",height:"100%"}}/></label></div>
          </div>
          <label style={{ display:"flex", alignItems:"center", gap:9, cursor:"pointer", fontSize:14, fontWeight:500, color:T.textMid }}>
            <input type="checkbox" checked={f.featured} onChange={e=>up("featured",e.target.checked)} style={{width:16,height:16,accentColor:accent}} />
            Feature on homepage (large card)
          </label>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:22, justifyContent:"flex-end" }}>
          <button onClick={onClose} style={{ padding:"9px 18px", borderRadius:8, border:`1px solid ${T.border}`, background:"transparent", color:T.textMid, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, fontWeight:600 }}>Cancel</button>
          <button onClick={() => { if(!f.title) return alert("Title required"); onSave(f); }} style={{ padding:"9px 22px", borderRadius:8, border:"none", background:accent, color:"#fff", cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, fontWeight:700, boxShadow:`0 2px 10px ${accent}44` }}>Save</button>
        </div>
      </div>
    </div>
  );
}

function SponsorModal({ sponsor, accent, onSave, onClose }) {
  const [f, setF] = useState({...sponsor});
  const up = (k,v) => setF(p=>({...p,[k]:v}));
  const inp2 = { width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:8, padding:"10px 13px", fontSize:14, fontFamily:"'Plus Jakarta Sans',sans-serif", color:T.text, background:T.white, outline:"none" };
  const foc = e => { e.target.style.borderColor=accent; };
  const blr = e => { e.target.style.borderColor=T.border; };
  const Lbl = ({ id, children }) => <label htmlFor={id} style={{ display:"block", fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", marginBottom:6 }}>{children}</label>;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.25)", backdropFilter:"blur(4px)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }} onClick={onClose}>
      <div style={{ background:T.white, borderRadius:20, border:`1px solid ${T.borderLight}`, padding:32, maxWidth:440, width:"100%", boxShadow:T.shadowLg }} onClick={e=>e.stopPropagation()}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <h2 style={{ fontSize:20, fontWeight:800, margin:0, letterSpacing:-.4 }}>{sponsor.name?"Edit Sponsor":"Add Sponsor"}</h2>
          <button onClick={onClose} style={{ background:T.offWhite, border:"none", width:32, height:32, borderRadius:8, fontSize:18, cursor:"pointer", color:T.textMid }}>×</button>
        </div>
        <div style={{ display:"grid", gap:13 }}>
          <div><Lbl id="sp-n">Company Name</Lbl><input id="sp-n" style={inp2} value={f.name} onChange={e=>up("name",e.target.value)} placeholder="Acme Corp" onFocus={foc} onBlur={blr} /></div>
          <div><Lbl id="sp-e">Contact Email</Lbl><input id="sp-e" style={inp2} value={f.email} onChange={e=>up("email",e.target.value)} placeholder="sponsor@acme.com" onFocus={foc} onBlur={blr} /></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div><Lbl id="sp-t">Tier</Lbl><select id="sp-t" style={{...inp2,appearance:"none"}} value={f.tier} onChange={e=>up("tier",e.target.value)}>{["Gold","Silver","Bronze"].map(t=><option key={t}>{t}</option>)}</select></div>
            <div><Lbl id="sp-s">Status</Lbl><select id="sp-s" style={{...inp2,appearance:"none"}} value={f.status} onChange={e=>up("status",e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:22, justifyContent:"flex-end" }}>
          <button onClick={onClose} style={{ padding:"9px 18px", borderRadius:8, border:`1px solid ${T.border}`, background:"transparent", color:T.textMid, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, fontWeight:600 }}>Cancel</button>
          <button onClick={() => { if(!f.name) return alert("Name required"); onSave(f); }} style={{ padding:"9px 22px", borderRadius:8, border:"none", background:accent, color:"#fff", cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, fontWeight:700 }}>Save</button>
        </div>
      </div>
    </div>
  );
}

function CohostModal({ cohost, accent, onSave, onClose }) {
  const [f, setF] = useState({...cohost});
  const up = (k,v) => setF(p=>({...p,[k]:v}));
  const inp2 = { width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:8, padding:"10px 13px", fontSize:14, fontFamily:"'Plus Jakarta Sans',sans-serif", color:T.text, background:T.white, outline:"none" };
  const foc = e => { e.target.style.borderColor=accent; };
  const blr = e => { e.target.style.borderColor=T.border; };
  const Lbl = ({ id, children }) => <label htmlFor={id} style={{ display:"block", fontSize:11, fontWeight:700, color:T.textMid, letterSpacing:.5, textTransform:"uppercase", marginBottom:6 }}>{children}</label>;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.25)", backdropFilter:"blur(4px)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }} onClick={onClose}>
      <div style={{ background:T.white, borderRadius:20, border:`1px solid ${T.borderLight}`, padding:32, maxWidth:440, width:"100%", boxShadow:T.shadowLg }} onClick={e=>e.stopPropagation()}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <h2 style={{ fontSize:20, fontWeight:800, margin:0, letterSpacing:-.4 }}>{cohost.name?"Edit Co-Host":"Add Co-Host"}</h2>
          <button onClick={onClose} style={{ background:T.offWhite, border:"none", width:32, height:32, borderRadius:8, fontSize:18, cursor:"pointer", color:T.textMid }}>×</button>
        </div>
        <div style={{ display:"grid", gap:13 }}>
          <div><Lbl id="ch-n">Organisation Name</Lbl><input id="ch-n" style={inp2} value={f.name} onChange={e=>up("name",e.target.value)} placeholder="BuildersDAO" onFocus={foc} onBlur={blr} /></div>
          <div><Lbl id="ch-e">Contact Email</Lbl><input id="ch-e" style={inp2} value={f.email} onChange={e=>up("email",e.target.value)} placeholder="team@org.xyz" onFocus={foc} onBlur={blr} /></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div><Lbl id="ch-r">Role</Lbl><select id="ch-r" style={{...inp2,appearance:"none"}} value={f.role} onChange={e=>up("role",e.target.value)}>{["Co-organiser","Community","Technical","Media"].map(r=><option key={r}>{r}</option>)}</select></div>
            <div><Lbl id="ch-s">Status</Lbl><select id="ch-s" style={{...inp2,appearance:"none"}} value={f.status} onChange={e=>up("status",e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:22, justifyContent:"flex-end" }}>
          <button onClick={onClose} style={{ padding:"9px 18px", borderRadius:8, border:`1px solid ${T.border}`, background:"transparent", color:T.textMid, cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, fontWeight:600 }}>Cancel</button>
          <button onClick={() => { if(!f.name) return alert("Name required"); onSave(f); }} style={{ padding:"9px 22px", borderRadius:8, border:"none", background:accent, color:"#fff", cursor:"pointer", fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:13, fontWeight:700 }}>Save</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [brand,      setBrand]      = useState(null);
  const [hackathons, setHackathons] = useState(SEED_HACKATHONS);
  const [sponsors,   setSponsors]   = useState(SEED_SPONSORS);
  const [cohosts,    setCohosts]    = useState(SEED_COHOSTS);
  const [view,       setView]       = useState("studio");

  const handleGenerate = b => { setBrand(b); setView("public"); };

  return (
    <>
      {view==="studio" && <WhitelabelStudio onGenerate={handleGenerate} />}
      {view==="public" && brand && <PublicPage brand={brand} hackathons={hackathons} onCMSLogin={() => setView("login")} />}
      {view==="login"  && brand && <CMSLogin brand={brand} onLogin={() => setView("cms")} onBack={() => setView("public")} />}
      {view==="cms"    && brand && <CMSDashboard brand={brand} setBrand={setBrand} hackathons={hackathons} setHackathons={setHackathons} sponsors={sponsors} setSponsors={setSponsors} cohosts={cohosts} setCohosts={setCohosts} onLogout={() => setView("login")} onViewSite={() => setView("public")} />}
    </>
  );
}
