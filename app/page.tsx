"use client";

import { useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, BriefcaseBusiness,
  CalendarDays, Check, ChevronDown, GraduationCap, LayoutTemplate, Menu, MessageCircle,
  Package, Rocket, ShoppingBag, Sparkles, Store, Target, Utensils, X, Zap
} from "lucide-react";
import { agencyName, contactEmail, demos, plans, services, whatsappNumber } from "@/lib/site";

const iconMap: Record<string, any> = { LayoutTemplate, Store, ShoppingBag, Utensils, GraduationCap, CalendarDays, BookOpen, BriefcaseBusiness, Package, Target };
const faqs = [
 ["How much does a website cost?", "Our sample starting packages are shown above. The final quote depends on pages, features, integrations and content requirements."],
 ["How long does development take?", "A simple landing page can take a few working days. Multi-page websites and stores need more time depending on scope and feedback."],
 ["Will my website work on mobile?", "Yes. The layouts are designed mobile-first and adapt to phones, tablets and desktop screens."],
 ["Can I update my website later?", "Yes. We can build an editable content workflow and explain how to manage your website after launch."],
 ["Can you create an online store?", "Yes. Product catalogues, shopping flows and payment integrations can be scoped for your store."],
 ["Do you provide domain and hosting?", "Domain and hosting can be arranged separately. Their cost and renewal terms should be confirmed in your project quote."]
];

function waLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [form, setForm] = useState({ name:"", phone:"", business:"", type:"Business website", budget:"₹5,000 – ₹10,000", features:[] as string[], notes:"" });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const featureOptions = ["WhatsApp integration", "Contact / lead form", "Product catalogue", "Online payments", "Booking system", "SEO setup"];
  const toggleFeature = (item: string) => setForm(p => ({ ...p, features: p.features.includes(item) ? p.features.filter(x => x !== item) : [...p.features, item] }));

  async function submitForm(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setStatus("");
    try {
      const res = await fetch("/api/inquiry", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit. Please try WhatsApp.");
      setStatus("Thank you! Your enquiry has been received. We’ll contact you soon.");
      setForm({ name:"", phone:"", business:"", type:"Business website", budget:"₹5,000 – ₹10,000", features:[], notes:"" });
    } catch (err: any) {
      setStatus(err.message || "Something went wrong. Please contact us on WhatsApp.");
    } finally { setBusy(false); }
  }

  return (
    <main>
      <div className="announcement"><span className="pulse" /> WE DESIGN DIGITAL EXPERIENCES THAT GROW BUSINESSES <span className="announce-right">AVAILABLE FOR NEW PROJECTS ↗</span></div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">N</span><span>{agencyName}<small>DIGITAL STUDIO</small></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a onClick={()=>setMenuOpen(false)} href="#services">Services</a><a onClick={()=>setMenuOpen(false)} href="#work">Our work</a><a onClick={()=>setMenuOpen(false)} href="#pricing">Pricing</a><a onClick={()=>setMenuOpen(false)} href="#faq">FAQs</a>
          <a className="nav-cta" onClick={()=>setMenuOpen(false)} href="#contact">Start a project <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> YOUR DIGITAL GROWTH PARTNER</div>
          <h1>మీ బిజినెస్‌కు<br/>ఒక <span className="gradient-text">అద్భుతమైన</span><br/>వెబ్‌సైట్!</h1>
          <p className="hero-sub">మీ చిన్న వ్యాపారాన్ని ఆన్‌లైన్‌లో పెద్ద బ్రాండ్‌గా మార్చుకోండి. అందమైన, వేగవంతమైన, మొబైల్ ఫ్రెండ్లీ వెబ్‌సైట్‌లను మీకోసం రూపొందిస్తాము.</p>
          <div className="hero-actions"><a className="btn btn-primary" href="#contact">మీ వెబ్‌సైట్ తయారు చేయించుకోండి <ArrowUpRight size={18}/></a><a className="btn btn-ghost" href="#work">మా డిజైన్స్ చూడండి <ArrowDownRight size={18}/></a></div>
          <div className="hero-proof"><div className="avatar-stack"><i>✦</i><i>✳</i><i>◈</i></div><span>మీ ఆలోచన నుంచి లైవ్ వెబ్‌సైట్ వరకు<br/><b>ఒకే చోట పూర్తి వెబ్ సొల్యూషన్</b></span></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="floating-tag tag-top"><span className="tag-dot"/> Responsive by design</div>
          <div className="browser">
            <div className="browser-bar"><div className="browser-dots"><i/><i/><i/></div><div className="browser-url">yourbusiness.in</div><span>↗</span></div>
            <div className="mock-site">
              <div className="mock-nav"><b>STUDIO<span>.</span></b><div>HOME　 ABOUT　 SERVICES　 CONTACT</div><small>LET'S TALK ↗</small></div>
              <div className="mock-content"><div className="mock-kicker">A BETTER WAY TO GROW</div><h3>Make your<br/><em>business</em><br/>stand out.</h3><p>Thoughtful design. Powerful digital experiences.</p><div className="mock-button">EXPLORE MORE ↗</div></div>
              <div className="mock-photo" />
              <div className="mock-foot"><span>01 / DIGITAL EXPERIENCE</span><span>SCROLL TO DISCOVER ↓</span></div>
            </div>
          </div>
          <div className="phone"><div className="phone-notch"/><div className="phone-screen"><div className="phone-brand">STUDIO<span>.</span></div><div className="phone-image"/><b>Ideas into<br/><i>impact.</i></b><small>DESIGN • DEVELOP • GROW</small><div className="phone-pill">DISCOVER ↗</div></div></div>
          <div className="floating-tag tag-bottom"><Zap size={15}/> Fast. Modern. Mobile-ready.</div>
          <div className="hero-glow"/>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/><span>01 — 06</span></div>
      </section>

      <section className="ticker"><div>WEB DESIGN <b>✳</b> DIGITAL STORES <b>✳</b> BRAND EXPERIENCES <b>✳</b> BUSINESS GROWTH <b>✳</b> WEB DESIGN <b>✳</b> DIGITAL STORES <b>✳</b></div></section>

      <section className="section wrap" id="services">
        <div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line"/> WHAT WE CREATE</div><h2>Everything your business<br/>needs to <span className="gradient-text">go digital.</span></h2></div><p>From a focused landing page to a complete digital storefront, we build experiences that make your business look its best.</p></div>
        <div className="services-grid">{services.map(([no,title,desc,icon])=>{const Icon=iconMap[icon];return <article className="service-card" key={no}><div className="service-top"><span>{no} / 10</span><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p><a href="#contact">Discuss this project <ArrowUpRight size={15}/></a></article>})}</div>
      </section>

      <section className="work-section" id="work"><div className="wrap section">
        <div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line"/> SELECTED CONCEPTS</div><h2>One studio.<br/><span className="gradient-text">Many possibilities.</span></h2></div><p>Explore sample concepts for different industries. Each can be tailored to your brand, audience and business goals.</p></div>
        <div className="work-grid">{demos.map(d=><article className="work-card" key={d.id}><div className={`work-image ${d.tone}`} style={{backgroundImage:`linear-gradient(180deg,transparent 35%,rgba(4,8,18,.78)),url(${d.image})`}}><span className="work-number">{d.no}</span><span className="work-type">{d.type}</span><a href="#contact" aria-label={`Request ${d.title} demo`} className="work-open"><ArrowUpRight/></a><div className="work-image-title">{d.title}</div></div><div className="work-info"><p>{d.desc}</p><div className="tag-list">{d.tags.map(t=><span key={t}>{t}</span>)}</div><a href="#contact" className="text-link">REQUEST A SIMILAR WEBSITE <ArrowUpRight size={15}/></a></div></article>)}</div>
        <div className="work-note"><Sparkles size={18}/> These are illustrative design concepts, not claims of completed client projects.</div>
      </div></section>

      <section className="section wrap why"><div className="why-intro"><div className="eyebrow"><span className="eyebrow-line"/> THE NOVA DIFFERENCE</div><h2>Good design is nice.<br/><span className="gradient-text">Great design works.</span></h2><p>Your website should do more than look beautiful. It should make it easy for the right customers to understand, trust and contact your business.</p><a className="btn btn-primary" href="#contact">Let's build yours <ArrowUpRight size={18}/></a></div><div className="benefits">{[["01","Professional design","A distinctive look shaped around your brand."],["02","Mobile-first layouts","A smooth experience on every screen size."],["03","Speed-conscious build","Lean pages and optimized visual assets."],["04","SEO-ready structure","Clear page hierarchy and search-friendly basics."],["05","WhatsApp & lead forms","Simple paths for customers to reach you."],["06","Support & guidance","Clear communication from planning to launch."]].map(x=><div className="benefit" key={x[0]}><span>{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div><BadgeCheck size={19}/></div>)}</div></section>

      <section className="pricing-section" id="pricing"><div className="wrap section"><div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line"/> SIMPLE STARTING PACKAGES</div><h2>Choose your next<br/><span className="gradient-text">digital step.</span></h2></div><p>Clear starting points for different business needs. Final pricing is confirmed after we understand your requirements.</p></div><div className="pricing-grid">{plans.map(p=><article className={`price-card ${p.featured?"featured":""}`} key={p.name}>{p.featured&&<div className="popular">MOST POPULAR</div>}<span className="plan-name">{p.name} WEBSITE</span><h3>{p.price}<small>{p.suffix}</small></h3><p>{p.desc}</p><div className="price-divider"/><ul>{p.items.map(i=><li key={i}><Check size={16}/>{i}</li>)}</ul><a className={p.featured?"btn btn-primary":"btn btn-outline"} href={`#contact`}>Get started <ArrowUpRight size={17}/></a><small className="price-foot">* Illustrative starting price. Scope and taxes may vary.</small></article>)}</div></div></section>

      <section className="section wrap process"><div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line"/> HOW WE WORK</div><h2>From first idea<br/>to <span className="gradient-text">launch day.</span></h2></div><p>A simple, collaborative process keeps your project focused and moving forward.</p></div><div className="process-grid">{[["01","Discover","We understand your business, audience and goals."],["02","Design","We shape the look, structure and content direction."],["03","Develop","We build, test and refine your responsive website."],["04","Launch","We help publish your website and hand it over."]].map((x,i)=><div className="process-step" key={x[0]}><div className="step-number">{x[0]}<span>{i===3?<Rocket size={20}/>:<ArrowUpRight size={20}/>}</span></div><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></section>

      <section className="contact-section" id="contact"><div className="wrap contact-layout"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line"/> LET'S MAKE IT HAPPEN</div><h2>Have a business.<br/>Let's give it a<br/><span className="gradient-text">brilliant website.</span></h2><p>Tell us a little about what you need. We’ll use it to understand your project and recommend a good next step.</p><div className="contact-detail"><MessageCircle/><div><small>QUICK CHAT</small><a href={waLink("Hi! I would like to discuss a website for my business.")} target="_blank" rel="noreferrer">Chat with us on WhatsApp ↗</a></div></div><div className="contact-detail"><span className="mail-icon">✉</span><div><small>EMAIL</small><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div></div><div className="contact-small">No pressure. Just a conversation about your next step.</div></div>
        <form className="inquiry-form" onSubmit={submitForm}><div className="form-title"><span>PROJECT ENQUIRY</span><span>01 — 07</span></div><h3>Tell us about your project.</h3><div className="form-row"><label>Your name<input required minLength={2} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Rahul Kumar"/></label><label>Mobile number<input required pattern="[0-9+() -]{8,18}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91 98765 43210"/></label></div><label>Business / brand name<input value={form.business} onChange={e=>setForm({...form,business:e.target.value})} placeholder="Your business name"/></label><div className="form-row"><label>Website type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>{["Business website","Landing page","Restaurant website","Tuition / coaching","Online store","Event / wedding","E-book / digital store","Portfolio","Other"].map(x=><option key={x}>{x}</option>)}</select></label><label>Approx. budget<select value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}>{["Below ₹5,000","₹5,000 – ₹10,000","₹10,000 – ₹25,000","₹25,000+","Not sure yet"].map(x=><option key={x}>{x}</option>)}</select></label></div><fieldset><legend>What features do you need?</legend><div className="feature-options">{featureOptions.map(f=><button type="button" key={f} className={form.features.includes(f)?"feature-chip selected":"feature-chip"} onClick={()=>toggleFeature(f)}><span>{form.features.includes(f)?"✓":"+"}</span>{f}</button>)}</div></fieldset><label>Anything else we should know?<textarea rows={3} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Share your goals, references or special requirements..."/></label><button className="btn btn-primary submit-btn" disabled={busy}>{busy?"Sending...":"Request Your Website"} <ArrowUpRight size={18}/></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="privacy-note">By submitting, you agree that we may contact you about this enquiry.</p></form>
      </div></section>

      <section className="section wrap faq-section" id="faq"><div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line"/> GOOD TO KNOW</div><h2>Questions?<br/><span className="gradient-text">We've got answers.</span></h2></div><p>A few helpful details before we get started together.</p></div><div className="faq-list">{faqs.map((f,i)=><div className={`faq-item ${faqOpen===i?"active":""}`} key={f[0]}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)}><span className="faq-no">0{i+1}</span><b>{f[0]}</b><ChevronDown size={19}/></button>{faqOpen===i&&<p>{f[1]}</p>}</div>)}</div></section>

      <footer className="footer"><div className="wrap"><div className="footer-top"><a className="brand" href="#"><span className="brand-mark">N</span><span>{agencyName}<small>DIGITAL STUDIO</small></span></a><p>Thoughtful websites for<br/>ambitious small businesses.</p><a className="footer-cta" href="#contact">Have a project in mind? <ArrowUpRight/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {agencyName}. All rights reserved.</span><div><a href="#services">Services</a><a href="#work">Work</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a></div><span>DESIGNED TO MOVE YOU FORWARD ✳</span></div></div></footer>
      <a className="whatsapp-float" href={waLink("Hi! I am interested in getting a website for my business.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23}/><span>Let's talk</span></a>
    </main>
  );
}
