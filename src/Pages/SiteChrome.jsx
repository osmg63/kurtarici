import { FaBars, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { defaultGuidePath, guideNavLabel } from '../data/yol-rehberleri';
import { aboutPath, defaultServicePath, phoneNumber, servicePath, telephone, whatsapp } from '../data/site';
import { services } from './services';

function renderBrand(base) {
  return (
    <a className="site-brand" href={base}>
      GÜMÜŞ <span>OTO</span><small>KURTARMA &amp; YOL YARDIM</small>
    </a>
  );
}

export function renderSiteHeader(base, home = false) {
  const links = [
    ['Ana sayfa', base],
    ['Hizmetler', base + defaultServicePath],
    [guideNavLabel, base + defaultGuidePath],
    ['Hakkımızda', home ? '#about' : base + aboutPath],
  ];
  const renderLinks = () => links.map(([label, href]) => <a key={label} href={href}>{label}</a>);
  return (
    <header className="site-header">
      <div className="container site-nav">
        {renderBrand(base)}
        <nav className="site-nav-links" aria-label="Ana menü">{renderLinks()}</nav>
        <a className="home-call site-nav-phone" href={telephone}><FaPhoneAlt aria-hidden="true" />{phoneNumber}</a>
        <details className="site-mobile-menu">
          <summary aria-label="Menüyü aç veya kapat"><FaBars aria-hidden="true" /></summary>
          <nav aria-label="Mobil menü" onClick={event => {
            if (event.target.closest('a')) event.currentTarget.parentElement.open = false;
          }}>{renderLinks()}</nav>
        </details>
      </div>
    </header>
  );
}

export function renderSiteFooter(base) {
  return (
    <>
      <footer id="contact" className="site-footer">
        <div className="container">
          <div className="site-footer-cta">
            <div><strong>Hemen çekici çağırın</strong><p>7 gün 24 saat telefonla ulaşabilirsiniz.</p></div>
            <a className="home-call" href={telephone}><FaPhoneAlt aria-hidden="true" />{phoneNumber}</a>
          </div>
          <div className="site-footer-grid">
            <div>{renderBrand(base)}<p>Gaziantep ve çevresinde oto kurtarma ve yol yardım.</p></div>
            <div><h2>Hizmetler</h2>{services.map(service => (
              <a key={service.slug} href={base + servicePath + service.slug + '/'}>{service.title}</a>
            ))}</div>
            <div><h2>Keşfet</h2>
              <a href={base + defaultGuidePath}>{guideNavLabel}</a>
              <a href={base + aboutPath}>Hakkımızda</a>
            </div>
            <div><h2>İletişim</h2>
              <a href={telephone}>{phoneNumber}</a>
              <a href={whatsapp}>WhatsApp ile yazın</a>
            </div>
          </div>
          <p className="site-copyright">© 2026 Gümüş Oto Kurtarma</p>
        </div>
      </footer>
      <div className="mobile-call">
        <a className="home-call" href={telephone}><FaPhoneAlt aria-hidden="true" /> Hemen ara</a>
        <a className="home-call call-outline" href={whatsapp}><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
      </div>
    </>
  );
}
