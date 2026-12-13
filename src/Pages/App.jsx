import { useState } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { services } from './services';
import { guideListPath } from '../data/yol-rehberleri';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import heroPhoto from '/Pictures/foto3.jpg';
import aboutPhoto from '/Pictures/foto1.jpg';

const phoneHref = 'tel:+905432071130';
const phoneNumber = '0543 207 11 30';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="home-page">
      <header className="home-header">
        <Navbar expand="lg" expanded={menuOpen} onToggle={setMenuOpen} collapseOnSelect data-bs-theme="dark" aria-label="Ana menü">
          <Container>
            <Navbar.Brand className="home-brand" href="#home">Gümüş Oto Kurtarma</Navbar.Brand>
            <Navbar.Toggle label="Menüyü aç veya kapat" aria-controls="home-menu" aria-expanded={menuOpen} />
            <Navbar.Collapse id="home-menu">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Ana Sayfa</Nav.Link>
                <Nav.Link href="#services">Hizmetler</Nav.Link>
                <Nav.Link href={import.meta.env.BASE_URL + guideListPath}>Yol Rehberi</Nav.Link>
                <Nav.Link href="#about">Hakkımızda</Nav.Link>
                <Nav.Link href="#contact">İletişim</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>

      <main>
        <section id="home" className="home-hero" aria-labelledby="home-title">
          <Container className="home-hero-grid">
            <div className="home-intro">
              <h1 id="home-title">Gaziantep’te <em>7/24 Çekici</em> <span>ve Yol Yardım</span></h1>
              <p>Arıza, kaza veya araç taşıma ihtiyacında bizi arayın. Bulunduğunuz yeri ve aracınızın durumunu paylaşın.</p>
              <a className="home-call" href={phoneHref}>
                <FaPhoneAlt aria-hidden="true" />
                <span>Hemen Ara <span className="home-call-number">· {phoneNumber}</span></span>
              </a>
            </div>
            <img
              className="home-hero-photo"
              src={heroPhoto}
              alt="Bir otomobili platform üzerine alan çekici"
              width="1920"
              height="950"
              fetchPriority="high"
            />
          </Container>
        </section>

        <section id="services" className="home-section" aria-labelledby="services-title">
          <Container>
            <h2 id="services-title">Hizmetlerimiz</h2>
            <div className="home-service-grid">
              {services.map(({ title, description }) => (
                <article className="home-service" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <div className="home-section home-details">
          <Container className="home-detail-grid">
            <section aria-labelledby="coverage-title">
              <FaMapMarkerAlt className="home-location-icon" aria-hidden="true" />
              <h2 id="coverage-title">Hizmet bölgeleri</h2>
              <p>Gaziantep şehir merkezi ve çevresinde oto kurtarma ve yol yardım hizmeti veriyoruz. İlçe veya güzergâhınızı aradığınızda paylaşabilirsiniz.</p>
              <a className="home-guide-link" href={import.meta.env.BASE_URL + guideListPath}>Yol Rehberini Aç</a>
            </section>

            <section aria-labelledby="help-title">
              <h2 id="help-title">Yardım nasıl çağrılır?</h2>
              <ol className="home-help-list">
                <li>Bizi arayın ve bulunduğunuz yeri paylaşın.</li>
                <li>Aracın tipini ve yaşadığınız sorunu anlatın.</li>
                <li>Çekici gerekiyorsa aracın götürüleceği yeri belirtin.</li>
              </ol>
            </section>
          </Container>
        </div>

        <section className="home-section" aria-labelledby="faq-title">
          <Container className="home-detail-grid">
            <h2 id="faq-title">Sık sorulanlar</h2>
            <div className="home-faq">
              <details>
                <summary>Gece çekici çağırabilir miyim?</summary>
                <p>Evet. Gaziantep ve çevresinde 7 gün 24 saat telefonla ulaşabilirsiniz.</p>
              </details>
              <details>
                <summary>Akü, lastik veya yakıt sorunu için arayabilir miyim?</summary>
                <p>Evet. Yol yardım hizmetimiz akü, lastik ve yakıt sorunlarını kapsıyor. Ararken sorunu ve konumunuzu belirtin.</p>
              </details>
              <details>
                <summary>Çekici ücreti hakkında nasıl bilgi alırım?</summary>
                <p>Aracın bulunduğu yeri, araç tipini ve varsa götürüleceği adresi belirterek telefonda ücret bilgisi isteyebilirsiniz.</p>
              </details>
            </div>
          </Container>
        </section>

        <section id="about" className="home-section home-details" aria-labelledby="about-title">
          <Container className="home-detail-grid home-about">
            <div>
              <h2 id="about-title">Hakkımızda</h2>
              <p>Gümüş Oto Kurtarma olarak 10 yılı aşkın süredir Gaziantep ve çevresinde oto kurtarma, araç taşıma ve yol yardım hizmeti veriyoruz.</p>
            </div>
            <img
              className="home-about-photo"
              src={aboutPhoto}
              alt="Platformunda otomobil taşıyan çekici"
              width="1000"
              height="669"
              loading="lazy"
            />
          </Container>
        </section>

        <section id="contact" className="home-section home-contact" aria-labelledby="contact-title">
          <Container className="home-contact-grid">
            <div>
              <h2 id="contact-title">İletişim</h2>
              <p>Gaziantep ve çevresinde 7/24 ulaşabilirsiniz.</p>
            </div>
            <address>
              <a className="home-contact-phone" href={phoneHref}>{phoneNumber}</a>
              <a href="mailto:info@otokurtarici.com">info@otokurtarici.com</a>
            </address>
          </Container>
        </section>
      </main>

      <footer className="home-footer">
        <Container>© 2025 Gümüş Oto Kurtarma. Tüm hakları saklıdır.</Container>
      </footer>

      <div className="mobile-call">
        <a className="home-call" href={phoneHref}>
          <FaPhoneAlt aria-hidden="true" />
          <span>Ara · {phoneNumber}</span>
        </a>
      </div>
    </div>
  );
}

export default App;
