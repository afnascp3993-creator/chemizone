import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronRight,
  CircleDot,
  Clock3,
  Factory,
  FlaskConical,
  Handshake,
  Headphones,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  MoveRight,
  PackageCheck,
  Palette,
  Phone,
  Pin,
  Radar,
  Route,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Product = {
  number: string;
  name: string;
  shortName: string;
  description: string;
  details: string[];
  icon: typeof FlaskConical;
  theme: string;
};

type FormState = {
  name: string;
  company_name: string;
  email: string;
  phone: string;
  industry: string;
  subject: string;
  message: string;
};

const products: Product[] = [
  {
    number: '01',
    name: 'Speciality Chemicals',
    shortName: 'Speciality',
    description: 'Performance-led materials for industries that move the world forward.',
    details: ['Aerospace & automotive', 'Construction & paint', 'Paper, textiles & detergents', 'Pharmaceuticals & engineering polymers'],
    icon: FlaskConical,
    theme: 'product-cyan',
  },
  {
    number: '02',
    name: 'Paints, Coatings & Construction Chemicals',
    shortName: 'Coatings',
    description: 'A complete palette of chemistry for durable surfaces and modern built environments.',
    details: ['Resins & pigments', 'UV absorbers & functional pigments', 'Additives & cellulosic thickeners', 'Colour pastes'],
    icon: Palette,
    theme: 'product-orange',
  },
  {
    number: '03',
    name: 'Polymer Chemicals',
    shortName: 'Polymers',
    description: 'Reliable inputs for plastic and petrochemical manufacturing at industrial scale.',
    details: ['Polymer solutions for plastics', 'Chemistry for durable finished products', 'Support for petrochemical applications'],
    icon: Layers3,
    theme: 'product-lime',
  },
  {
    number: '04',
    name: 'Machinery & Lab Equipment',
    shortName: 'Equipment',
    description: 'Specialist equipment that turns research, quality control and production into progress.',
    details: ['Automatic paint dispensers & mixers', 'Dispensing, QC & formulation software', 'Colour spectrophotometers & labelling machines', 'Distillation plants & bead mills'],
    icon: Factory,
    theme: 'product-steel',
  },
];

const formDefaults: FormState = {
  name: '',
  company_name: '',
  email: '',
  phone: '',
  industry: '',
  subject: '',
  message: '',
};

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Company', href: '#company' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a className={`brand ${dark ? 'brand-dark' : ''}`} href="#home" aria-label="Chemizone home">
      <img src="/Logo.png" alt="Chemizone" className="brand-logo" />
    </a>
  );
}

function MoleculeField({ compact = false }: { compact?: boolean }) {
  const nodes = compact
    ? [[17, 27], [35, 46], [55, 25], [73, 52], [86, 30], [62, 75]]
    : [[9, 23], [23, 46], [37, 20], [50, 39], [64, 17], [79, 43], [91, 24], [70, 76], [40, 75], [14, 75]];

  return (
    <div className={`molecule-field ${compact ? 'molecule-field-compact' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M9 23 L23 46 L37 20 L50 39 L64 17 L79 43 L91 24 M23 46 L40 75 L70 76 L79 43 M40 75 L14 75 M50 39 L70 76" />
      </svg>
      {nodes.map(([left, top], index) => (
        <span key={`${left}-${top}`} className={`molecule-node node-${index}`} style={{ left: `${left}%`, top: `${top}%` }} />
      ))}
    </div>
  );
}

function BrandPattern() {
  return (
    <div className="brand-pattern" aria-hidden="true">
      <span /><span /><span /><span /><span /><span />
    </div>
  );
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<FormState>(formDefaults);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const SelectedProductIcon = selectedProduct?.icon;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProduct || menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProduct, menuOpen]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');

    const { error } = await supabase.from('contact_submissions').insert(form);
    if (error) {
      setFormStatus('error');
      return;
    }

    setForm(formDefaults);
    setFormStatus('success');
  };

  return (
    <div className="site-shell">
      <header className={`site-header ${isScrolled ? 'site-header-scrolled' : ''}`}>
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <a className="header-enquire" href="#contact">
              Enquire <ArrowUpRight size={14} />
            </a>
          </nav>
          <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        <div className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span>{item.label}</span><ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid" />
          <MoleculeField />
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="hero-content page-width">
            <div className="hero-kicker"><span className="status-dot" /> Dubai / GCC / Industrial Solutions</div>
            <h1>We deliver<br /><span>solutions</span><i>.</i></h1>
            <p className="hero-copy">Your trusted partner in specialty chemicals, industrial solutions and advanced technologies.</p>
            <div className="hero-actions">
              <button className="button button-primary" type="button" onClick={() => scrollTo('#products')}>Explore products <ArrowUpRight size={17} /></button>
              <button className="button button-ghost" type="button" onClick={() => scrollTo('#company')}>Discover Chemizone <MoveRight size={17} /></button>
            </div>
            <div className="hero-proof">
              <span>Distribution intelligence</span>
              <span className="hero-proof-line" />
              <span>Built for industry</span>
            </div>
          </div>
          <div className="hero-side-note"><span>Scroll to explore</span><ArrowDownRight size={16} /></div>
          <div className="hero-index">01 <span>/</span> 06</div>
        </section>

        <section id="company" className="about-section section-light">
          <div className="about-visual">
            <div className="about-visual-topline"><span>Established in the UAE</span><span>01 / 06</span></div>
            <div className="skyline-art" aria-hidden="true">
              <div className="skyline-sun" />
              <div className="tower tower-1"><span /><span /><span /></div>
              <div className="tower tower-2"><span /><span /><span /><span /></div>
              <div className="tower tower-3"><span /><span /><span /><span /><span /></div>
              <div className="tower tower-4"><span /><span /><span /></div>
              <div className="road road-one" /><div className="road road-two" />
            </div>
            <div className="about-visual-footer"><span>DXB</span><span className="visual-rule" /><span>25° 12' N / 55° 16' E</span></div>
          </div>
          <div className="about-copy page-width-small">
            <p className="eyebrow orange-text">01 — Company</p>
            <h2>Driving industrial excellence through <em>innovation.</em></h2>
            <p>Chemizone aims to bring in a paradigm shift in the distribution of speciality chemicals and additives for the paints &amp; coatings, construction and polymer manufacturing industries.</p>
            <p>We are proud to represent renowned manufacturers of equipment and machinery around the globe. Strategically located in Dubai, our operations spread across the GCC markets.</p>
            <div className="about-highlights">
              <div><strong>01</strong><span>Dubai-based<br />operations</span></div>
              <div><strong>02</strong><span>GCC market<br />coverage</span></div>
              <div><strong>03</strong><span>Technical<br />expertise</span></div>
            </div>
            <a className="text-link" href="#services">How we create value <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="principles-section dark-section">
          <div className="section-intro page-width">
            <p className="eyebrow">02 — Our foundation</p>
            <h2>The standard behind<br /><span>every solution.</span></h2>
          </div>
          <div className="principles-grid page-width">
            <article className="principle-card">
              <span className="card-index">01</span><Handshake size={29} strokeWidth={1.4} />
              <h3>Our mission</h3>
              <p>To serve customers with exceptional service and valuable solutions, fostering industrial growth through innovative products and reliable support.</p>
              <span className="card-arrow"><ArrowUpRight size={18} /></span>
            </article>
            <article className="principle-card principle-card-featured">
              <span className="card-index">02</span><Radar size={29} strokeWidth={1.4} />
              <h3>Our vision</h3>
              <p>To become a leading partner in the industrial sectors we serve while maintaining exceptional quality standards.</p>
              <span className="card-arrow"><ArrowUpRight size={18} /></span>
            </article>
            <article className="principle-card">
              <span className="card-index">03</span><ShieldCheck size={29} strokeWidth={1.4} />
              <h3>Our core values</h3>
              <p>Trust, reliability and honesty are the core values that help us carve a niche for ourselves.</p>
              <span className="card-arrow"><ArrowUpRight size={18} /></span>
            </article>
          </div>
        </section>

        <section id="products" className="products-section section-light">
          <div className="section-intro page-width product-intro">
            <div><p className="eyebrow orange-text">03 — What we deliver</p><h2>Chemistry for<br /><em>what’s next.</em></h2></div>
            <p className="section-description">A connected portfolio of specialty chemicals, equipment and expertise — shaped around the demands of modern industry.</p>
          </div>
          <div className="product-grid page-width">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <button key={product.number} className={`product-card ${product.theme}`} type="button" onClick={() => setSelectedProduct(product)}>
                  <div className="product-card-top"><span>{product.number}</span><ArrowUpRight size={19} /></div>
                  <div className="product-art"><Icon size={62} strokeWidth={1} /><BrandPattern /></div>
                  <div className="product-card-bottom"><span className="product-label">{product.shortName}</span><h3>{product.name}</h3><p>{product.description}</p><span className="product-link">View capability <ChevronRight size={16} /></span></div>
                </button>
              );
            })}
          </div>
        </section>

        <section id="services" className="services-section orange-section">
          <div className="page-width">
            <div className="section-intro services-intro"><div><p className="eyebrow dark-eyebrow">04 — Why Chemizone</p><h2>Built around<br /><span>your momentum.</span></h2></div><p className="section-description dark-description">Deep expertise, practical support and a distribution system designed to keep your operation moving.</p></div>
            <div className="feature-grid">
              {[
                [PackageCheck, 'Wide range of products', 'A considered portfolio for diverse industrial applications.'],
                [Headphones, 'Experienced professionals', 'Technical guidance when you need to make the right call.'],
                [Handshake, 'Ethical practices', 'Trust, reliability and honesty in every relationship.'],
                [MessageSquare, 'Customer-focused approach', 'Attentive to the details that make your business different.'],
                [Truck, 'Exemplary logistics', 'A strategic distribution hub with overnight UAE delivery.'],
                [Award, 'Top-notch quality', 'Products selected to meet demanding performance standards.'],
              ].map(([Icon, title, text], index) => {
                const FeatureIcon = Icon as typeof PackageCheck;
                return <article className="feature-card" key={String(title)}><span className="feature-index">0{index + 1}</span><FeatureIcon size={25} strokeWidth={1.5} /><h3>{String(title)}</h3><p>{String(text)}</p></article>;
              })}
            </div>
          </div>
        </section>

        <section className="operations-section dark-section">
          <div className="operations-grid page-width">
            <div className="warehouse-visual">
              <div className="warehouse-label"><span className="status-dot" /> Distribution hub / JAFZA</div>
              <div className="warehouse-ceiling" />
              <div className="rack rack-one"><span /><span /><span /><span /><span /><span /></div>
              <div className="rack rack-two"><span /><span /><span /><span /><span /><span /></div>
              <div className="warehouse-floor" />
              <div className="forklift"><div className="forklift-cabin" /><div className="forklift-body" /><div className="forklift-wheel forklift-wheel-one" /><div className="forklift-wheel forklift-wheel-two" /><div className="forklift-fork" /></div>
              <span className="warehouse-coordinate">25.0159° N / 55.0618° E</span>
            </div>
            <div className="operations-copy">
              <p className="eyebrow">05 — Operations</p>
              <h2>Efficient logistics.<br /><span>Reliable delivery.</span></h2>
              <p>Our distribution hub is strategically located in Dubai, at the Jebel Ali Port (JAFZA). Major markets in the Middle East are less than 24 hours away by road.</p>
              <div className="delivery-callout"><Clock3 size={23} /><div><strong>Overnight delivery</strong><span>Materials across the UAE</span></div><ArrowUpRight size={18} /></div>
              <a className="text-link light-link" href="#contact">Talk to our team <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="gcc-section orange-section">
          <div className="page-width gcc-grid">
            <div className="gcc-copy"><p className="eyebrow dark-eyebrow">06 — Regional reach</p><h2>One hub.<br /><span>GCC-wide.</span></h2><p>From Dubai, Chemizone connects customers across the GCC with a focused product portfolio, technical knowledge and dependable logistics.</p><div className="gcc-legend"><span className="legend-dot" /> Strategic distribution hub <span className="legend-line" /> GCC coverage</div></div>
            <div className="gcc-map-wrap">
              <svg className="gcc-map" viewBox="0 0 560 390" role="img" aria-label="Stylized map of the GCC region with Dubai highlighted">
                <path className="map-land" d="M85 108 L136 75 L198 82 L236 112 L285 99 L342 128 L380 117 L433 148 L468 189 L451 223 L408 218 L384 260 L335 278 L290 303 L234 286 L198 254 L163 247 L137 219 L103 203 L79 169 Z" />
                <path className="map-land map-secondary" d="M436 147 L470 135 L503 144 L516 170 L494 188 L468 189 Z" />
                <path className="map-line" d="M103 203 L176 151 L236 112 L342 128 L408 218 L290 303" />
                <path className="map-line" d="M176 151 L198 254 M285 99 L335 278 M380 117 L384 260" />
                <path className="map-route" d="M287 153 C331 134 374 155 405 181" />
                <circle className="map-marker-glow" cx="287" cy="153" r="24" /><circle className="map-marker" cx="287" cy="153" r="7" />
                <text x="303" y="145" className="map-label">DUBAI</text><text x="303" y="162" className="map-sublabel">HUB</text>
                <circle className="map-node" cx="176" cy="151" r="4" /><circle className="map-node" cx="408" cy="218" r="4" /><circle className="map-node" cx="384" cy="260" r="4" /><circle className="map-node" cx="335" cy="278" r="4" />
              </svg>
              <div className="map-caption"><MapPin size={16} /> UAE / Dubai</div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section dark-section">
          <MoleculeField compact />
          <div className="page-width contact-grid">
            <div className="contact-intro"><p className="eyebrow">Start a conversation</p><h2>Let’s build something<br /><span>better together.</span></h2><p>Connect with our team to explore our products, technical expertise and industrial solutions.</p><div className="contact-details"><a href="tel:+97142285285"><Phone size={18} /> +971 4 2285285</a><a href="mailto:reachus@chemizone.ae"><Mail size={18} /> reachus@chemizone.ae</a><span><MapPin size={18} /> IFZA Business Park, Dubai, UAE</span></div></div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>Enquiry form</span><span>We reply with purpose.</span></div>
              <div className="form-row"><label><span>Name</span><input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your full name" /></label><label><span>Company name</span><input required value={form.company_name} onChange={(event) => setForm({ ...form, company_name: event.target.value })} placeholder="Your company" /></label></div>
              <div className="form-row"><label><span>Email</span><input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@company.com" /></label><label><span>Phone number</span><input required type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+971" /></label></div>
              <div className="form-row"><label><span>Industry</span><select required value={form.industry} onChange={(event) => setForm({ ...form, industry: event.target.value })}><option value="">Select an industry</option><option>Paints &amp; coatings</option><option>Construction</option><option>Polymer manufacturing</option><option>Machinery &amp; laboratory</option><option>Other</option></select></label><label><span>Subject</span><input required value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} placeholder="How can we help?" /></label></div>
              <label><span>Message</span><textarea required rows={4} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell us a little about your requirement..." /></label>
              <div className="form-footer"><span className="form-status">{formStatus === 'success' ? <><Check size={15} /> Thanks — your enquiry is on its way.</> : formStatus === 'error' ? 'Something went wrong. Please try again.' : 'Fields marked are required.'}</span><button className="button button-primary" type="submit" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? 'Sending...' : 'Send enquiry'} <ArrowUpRight size={17} /></button></div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main"><div className="footer-brand"><Logo dark /><p>Specialty chemicals, industrial solutions and advanced technologies for the GCC.</p><span>WE DELIVER SOLUTIONS.</span></div><div className="footer-column"><span className="footer-heading">Explore</span>{navItems.slice(0, 4).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div><div className="footer-column"><span className="footer-heading">Connect</span><a href="mailto:reachus@chemizone.ae">Email us</a><a href="tel:+97142285285">Call +971 4 2285285</a><a href="#contact">Send an enquiry</a></div><div className="footer-mark"><CircleDot size={31} strokeWidth={1} /><span>DXB<br />GCC</span></div></div>
        <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Chemizone FZCO. All rights reserved.</span><span>Dubai, United Arab Emirates <span className="footer-separator">/</span> chemizone.ae</span></div>
      </footer>

      {selectedProduct && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProduct(null)}><div className={`product-modal ${selectedProduct.theme}`} role="dialog" aria-modal="true" aria-labelledby="product-modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" aria-label="Close product details" onClick={() => setSelectedProduct(null)}><X size={20} /></button><div className="modal-number">{selectedProduct.number} / capability</div>{SelectedProductIcon && <SelectedProductIcon size={46} strokeWidth={1.2} />}<h2 id="product-modal-title">{selectedProduct.name}</h2><p>{selectedProduct.description}</p><ul>{selectedProduct.details.map((detail) => <li key={detail}><Check size={16} /> {detail}</li>)}</ul><button className="button button-primary" type="button" onClick={() => { setSelectedProduct(null); scrollTo('#contact'); }}>Discuss this capability <ArrowUpRight size={17} /></button></div></div>}
    </div>
  );
}

export default App;
