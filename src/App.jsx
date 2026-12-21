import { useEffect, useState } from "react";
import { products } from "./data/products.js";
import logo from "../assets/NutriPeak New Logo.png";

const navigation = [
  ["Home", "#home"],
  ["Products", "#products"],
  ["About", "#about"],
  ["Wholesale", "#partners"],
  ["Contact", "#contact"],
];

function Brand({ footer = false }) {
  return (
    <a
      className={`brand${footer ? " footer-brand" : ""}`}
      href="#home"
      aria-label="Nutripeak home"
    >
      <img className="brand-logo" src={logo} alt="NutriPeak Nutrition" />
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`nav${menuOpen ? " open" : ""}`}
        aria-label="Main navigation"
      >
        {navigation.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#contact">
        Get in touch <span>↗</span>
      </a>
    </header>
  );
}

function Eyebrow({ children, dark = false }) {
  return (
    <p className={`eyebrow${dark ? " dark" : ""}`}>
      <span />
      {children}
    </p>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy reveal">
        <Eyebrow>NUTRITION &amp; WELLNESS · NEPAL</Eyebrow>
        <h1>
          Make wellness
          <br />
          <em>your priority.</em>
        </h1>
        <p className="hero-text">
          Discover Nutripeak — a nutrition and wellness brand built around
          thoughtful products, clear information and quality that matters.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#products">
            Explore products <span>↘</span>
          </a>
          <a className="text-link" href="#about">
            Discover Nutripeak
          </a>
        </div>
        <div className="hero-note">
          <b>Quality that matters.</b>
          <span>Nutrition · Wellness · Everyday care</span>
        </div>
      </div>
      <div className="hero-art reveal" aria-label="Nutripeak brand artwork">
        <div className="art-halo" />
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-card">
          <span className="art-kicker">NUTRIPEAK</span>
          <div className="art-symbol">
            N<span>+</span>
          </div>
          <strong>
            YOUR WELLNESS.
            <br />
            OUR COMMITMENT.
          </strong>
          <small>QUALITY THAT MATTERS</small>
        </div>
        <span className="float-label label-top">
          WELLNESS
          <br />
          STARTS HERE
        </span>
        <span className="float-label label-bottom">
          MADE FOR
          <br />
          YOUR ROUTINE
        </span>
      </div>
      <a
        className="scroll-cue"
        href="#products"
        aria-label="Scroll to products"
      >
        <span />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}

function ProductCard({ product, index }) {
  const statusDetails = {
    available: { label: "Available now", index: "AVAILABLE" },
    "coming-soon": { label: "Coming soon", index: "IN DEVELOPMENT" },
    unavailable: { label: "Temporarily unavailable", index: "STATUS UPDATE" },
  };
  const statusKey = statusDetails[product.status]
    ? product.status
    : "unavailable";
  const status = statusDetails[statusKey];
  const isAvailable = statusKey === "available";
  const isComingSoon = statusKey === "coming-soon";
  const availabilityEnquiry =
    product.availabilityEnquiry ??
    `https://wa.me/9779717421130?text=${encodeURIComponent(`Hello Nutripeak, is ${product.name} currently available?`)}`;

  return (
    <article
      className={`product-card reveal${isAvailable ? " featured-product" : " coming-card"} product-status-${statusKey}`}
      style={{ "--delay": `${index * 100}ms` }}
    >
      <div
        className={`product-visual${product.image ? " product-photo" : " coming-visual"}`}
      >
        {product.image ? (
          <img src={product.image} alt={product.imageAlt} loading="lazy" />
        ) : (
          <div className="coming-art" aria-hidden="true">
            <span className="coming-ring" />
            <b>{product.art}</b>
            <i>NP</i>
          </div>
        )}
        <span className="product-status-badge" role="status">
          {status.label}
        </span>
        <span className={`product-index${product.image ? "" : " index-light"}`}>
          {product.number} <i>/</i> {status.index}
        </span>
      </div>
      <div className="product-info">
        <Eyebrow dark>{product.category.toUpperCase()}</Eyebrow>
        <h3>{product.name}</h3>
        <p className="product-sub">{product.subtitle}</p>
        {product.mrp && (
          <div className="product-price">
            <span>MRP</span>
            <strong>
              {product.mrp.currency}{" "}
              {new Intl.NumberFormat("en-NP").format(product.mrp.amount)}
            </strong>
          </div>
        )}
        <p className="product-description">{product.description}</p>
        {isAvailable ? (
          <>
            <ul>
              {product.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <a
              className="button button-dark"
              href={product.enquiry}
              target="_blank"
              rel="noreferrer"
            >
              Enquire about this product <span>↗</span>
            </a>
            <small className="disclaimer">
              Product benefit statements should match the approved product
              label. Refer to the packaging for directions and cautions; this
              website does not make disease-treatment claims.
            </small>
          </>
        ) : isComingSoon ? (
          <a
            className="text-link upcoming-link"
            href={product.updatesHref ?? "#contact"}
          >
            Get launch updates <span>↗</span>
          </a>
        ) : (
          <a
            className="button button-dark availability-link"
            href={availabilityEnquiry}
            target="_blank"
            rel="noreferrer"
          >
            Ask about availability <span>↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function Products() {
  return (
    <section className="section products-section" id="products">
      <div className="section-heading reveal">
        <div>
          <Eyebrow dark>THE NUTRIPEAK RANGE</Eyebrow>
          <h2>
            Explore our
            <br />
            <em>products.</em>
          </h2>
        </div>
        <p>
          Thoughtful essentials for your wellness routine. Explore what is here
          today and what is coming next.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
      <p className="catalogue-note reveal">
        <span>✳</span> New to the range? Our team is happy to help you find the
        right information.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-emblem reveal">
        <div className="emblem-ring">
          <span>N</span>
          <i>+</i>
        </div>
        <small>ROOTED IN WELLNESS</small>
      </div>
      <div className="about-copy reveal">
        <Eyebrow>ABOUT NUTRIPEAK</Eyebrow>
        <h2>
          Quality is more
          <br />
          than a <em>promise.</em>
        </h2>
        <p>
          NutriPeak is a Nepal-based nutrition and wellness brand focused on
          bringing clearly presented supplement products to customers. We
          believe trust begins with transparent information, thoughtful service
          and a commitment to quality.
        </p>
        <a className="text-link light-link" href="#contact">
          Talk to our team <span>↗</span>
        </a>
      </div>
      <span className="about-watermark">N</span>
    </section>
  );
}

function Partners() {
  return (
    <section className="section partner-section" id="partners">
      <div className="partner-copy reveal">
        <Eyebrow dark>GROW WITH NUTRIPEAK</Eyebrow>
        <h2>
          Let's build a<br />
          <em>partnership.</em>
        </h2>
        <p>
          Are you a pharmacy, retailer, wholesaler or content creator interested
          in working with Nutripeak? We'd be happy to hear from you.
        </p>
        <a
          className="button button-dark"
          href="https://wa.me/9779717421130?text=Hello%20Nutripeak%2C%20I%27m%20interested%20in%20a%20business%20partnership."
          target="_blank"
          rel="noreferrer"
        >
          Discuss a partnership <span>↗</span>
        </a>
      </div>
      <div className="partner-panel reveal">
        <span className="panel-number">NP / PARTNERS</span>
        <div className="panel-icon">↗</div>
        <h3>
          Good products.
          <br />
          Good people.
          <br />
          <em>Better partnerships.</em>
        </h3>
        <span className="panel-bottom">
          WHOLESALE · RETAIL · COLLABORATIONS
        </span>
        <div className="panel-decoration" />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-intro reveal">
        <Eyebrow>GET IN TOUCH</Eyebrow>
        <h2>
          Let's talk
          <br />
          <em>wellness.</em>
        </h2>
        <p>
          For product information, orders or business enquiries, contact the
          Nutripeak team.
        </p>
      </div>
      <div className="contact-details reveal">
        <a href="https://wa.me/9779717421130" target="_blank" rel="noreferrer">
          <span>WHATSAPP</span>
          <b>
            +977 9717421130 <i>↗</i>
          </b>
        </a>
        <a href="mailto:nutripeaknp@gmail.com">
          <span>EMAIL</span>
          <b>
            nutripeaknp@gmail.com <i>↗</i>
          </b>
        </a>
        <div>
          <span>LOCATION</span>
          <b>Balkhu, Kathmandu, Nepal</b>
        </div>
        <p className="social-note">
          Follow Nutripeak for updates and product news.
        </p>
        <nav className="social-links" aria-label="Nutripeak social media">
          <a
            className="social-link social-instagram"
            href="https://www.instagram.com/gym_hubnepal?dmpr=cXZzZGduMjE0amY5"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Nutripeak on Instagram (opens in a new tab)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="icon-fill" cx="18" cy="6.5" r="1" />
            </svg>
            <span>Instagram</span>
          </a>
          <a
            className="social-link social-facebook"
            href="https://www.facebook.com/profile.php?id=61597916393224"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Nutripeak on Facebook (opens in a new tab)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.6v8H14Z" />
            </svg>
            <span>Facebook</span>
          </a>
          <a
            className="social-link social-tiktok"
            href="https://www.tiktok.com/@gym.hub.np?_r=1&_t=ZS-9CPY3uA4lGg"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Nutripeak on TikTok (opens in a new tab)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19.6 8.2a7.1 7.1 0 0 1-4.4-1.5v7.1a5.8 5.8 0 1 1-5-5.7v3.6a2.3 2.3 0 1 0 1.5 2.1V3h3.5c.2 2 1.8 3.6 4.4 3.8v1.4Z" />
            </svg>
            <span>TikTok</span>
          </a>
        </nav>
      </div>
      <span className="contact-watermark">LET'S CONNECT</span>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <Brand footer />
      <p>© {new Date().getFullYear()} Nutripeak. All rights reserved.</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="trust-strip">
          <div>
            <span>01</span>
            <b>Product-first approach</b>
          </div>
          <div>
            <span>02</span>
            <b>Clear product information</b>
          </div>
          <div>
            <span>03</span>
            <b>Support you can reach</b>
          </div>
          <div>
            <span>04</span>
            <b>Free delivery inside Kathmandu Valley</b>
          </div>
        </div>
        <Products />
        <About />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
