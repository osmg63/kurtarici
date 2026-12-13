import { FaCarCrash, FaExchangeAlt, FaPhoneAlt, FaTools, FaTruck, FaWhatsapp } from 'react-icons/fa';
import { services } from './services';
import { defaultGuidePath, guideNavLabel } from '../data/yol-rehberleri';
import { aboutPath, servicePath, telephone, whatsapp } from '../data/site';
import { renderSiteFooter, renderSiteHeader } from './SiteChrome';
import ServiceOrbit from './ServiceOrbit';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import loadingPhoto from '/Pictures/foto3.jpg';
import transportPhoto from '/Pictures/foto1.jpg';

const icons = { 'oto-kurtarma': FaTruck, 'yol-yardim': FaTools, 'kaza-kurtarma': FaCarCrash, 'arac-tasima': FaExchangeAlt };
const steps = [
  ['Bizi arayın', 'Yaşadığınız sorunu anlatın.'],
  ['Konum paylaşın', 'Aracın bulunduğu yeri bildirin.'],
  ['Bilgi alın', 'Hizmet ve ücret ayrıntılarını görüşün.'],
  ['Yardım alın', 'Aracınız için uygun desteği birlikte planlayın.'],
];

function requestQuote(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const message = [
    'Merhaba, çekici için fiyat bilgisi almak istiyorum.',
    'Alınacak konum: ' + fields.get('pickup').trim(),
    'Teslim konumu: ' + fields.get('destination').trim(),
    'Araç tipi: ' + fields.get('vehicle'),
    'Hizmet: ' + fields.get('service'),
  ].join('\n');
  window.location.assign(whatsapp + '?' + new URLSearchParams({ text: message }));
}

function App() {
  const base = import.meta.env.BASE_URL;
  return (
    <div className="home-page">
      {renderSiteHeader(base, true)}
      <main>
        <section id="home" className="home-hero" aria-labelledby="home-title">
          <div className="container home-split">
            <div className="home-intro">
              <p className="home-status">7 gün 24 saat yol yardım</p>
              <h1 id="home-title">Yolda kaldınız?<br /><em>Yanınızdayız.</em></h1>
              <p>Gaziantep ve çevresinde oto kurtarma, çekici ve yol yardım hizmeti. Konumunuzu paylaşın, ihtiyacınıza uygun desteği birlikte planlayalım.</p>
              <div className="home-actions">
                <a className="home-call" href={telephone}><FaPhoneAlt aria-hidden="true" /> Hemen çekici çağır</a>
                <a className="home-call call-outline" href={whatsapp}><FaWhatsapp aria-hidden="true" /> WhatsApp ile ulaş</a>
              </div>
            </div>
            <ServiceOrbit />
          </div>
        </section>

        <div className="container home-stats">
          <div><strong>7/24</strong><span>Yol yardım</span></div>
          <div><strong>10+</strong><span>Yıllık tecrübe</span></div>
          <div><strong>{services.length}</strong><span>Hizmet</span></div>
        </div>

        <section id="services" className="home-section" aria-labelledby="services-title">
          <div className="container">
            <h2 id="services-title">Hizmetlerimiz</h2>
            <div className="home-service-grid">
              {services.map(service => {
                const Icon = icons[service.slug];
                return (
                  <article className="home-service" key={service.slug}>
                    <Icon className="home-service-icon" aria-hidden="true" />
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a className="home-guide-link" href={base + servicePath + service.slug + '/'} aria-label={service.title + ' hizmetini incele'}>Hizmeti incele →</a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="bolgeler" className="home-section home-details" aria-labelledby="coverage-title">
          <div className="container home-split">
            <div>
              <h2 id="coverage-title">{guideNavLabel}</h2>
              <p>Gaziantep şehir merkezi ve çevresinde oto kurtarma ve yol yardım hizmeti veriyoruz. Bölgenizdeki hizmeti teyit etmek için ilçe, mahalle veya güzergâhınızı bizi ararken paylaşın.</p>
              <p>Yol rehberlerinde mesafeleri, güzergâh seçeneklerini ve yol üzerindeki sağlık noktalarını inceleyebilirsiniz.</p>
            </div>
            <div><a className="home-call" href={base + defaultGuidePath}>Gaziantep–Nizip rehberini aç →</a></div>
          </div>
        </section>

        <section className="home-section" aria-labelledby="help-title">
          <div className="container">
            <h2 id="help-title">Dört adımda yol yardım</h2>
            <ol className="home-steps">
              {steps.map(([title, description]) => (
                <li key={title}><h3>{title}</h3><p>{description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="teklif" className="home-section home-dark" aria-labelledby="quote-title">
          <div className="container home-split">
            <div>
              <h2 id="quote-title">Çekici ücreti için bilgi alın</h2>
              <p>Güzergâhınızı ve araç tipinizi paylaşın. Mesajı WhatsApp’ta gözden geçirip gönderebilirsiniz.</p>
            </div>
            <form className="home-quote" onSubmit={requestQuote}>
              <h3>Fiyat teklifi isteyin</h3>
              <div className="quote-fields">
                <div>
                  <label htmlFor="quote-pickup">Alınacak konum</label>
                  <input id="quote-pickup" name="pickup" placeholder="Mahalle veya konum" pattern={'.*\\S.*'} required />
                </div>
                <div>
                  <label htmlFor="quote-destination">Teslim konumu</label>
                  <input id="quote-destination" name="destination" placeholder="Gideceği yer" pattern={'.*\\S.*'} required />
                </div>
                <div>
                  <label htmlFor="quote-vehicle">Araç tipi</label>
                  <select id="quote-vehicle" name="vehicle">{['Binek araç', 'Hafif ticari', 'SUV', 'Diğer'].map(type => <option key={type}>{type}</option>)}</select>
                </div>
                <div>
                  <label htmlFor="quote-service">Hizmet</label>
                  <select id="quote-service" name="service">{services.map(service => <option key={service.slug}>{service.title}</option>)}</select>
                </div>
              </div>
              <button className="home-call" type="submit">WhatsApp üzerinden teklif iste ↗</button>
            </form>
          </div>
        </section>

        <section id="about" className="home-section" aria-labelledby="about-title">
          <div className="container home-split">
            <div className="home-gallery">
              <img src={loadingPhoto} width="1920" height="950" loading="lazy" alt="Aracı platforma alan çekici" />
              <img src={transportPhoto} width="1000" height="669" loading="lazy" alt="Platformunda araç taşıyan çekici" />
            </div>
            <div>
              <h2 id="about-title">Gümüş Oto Kurtarma</h2>
              <p>10 yıldır Gaziantep’te çekici, oto kurtarma ve yol yardım hizmeti veriyoruz. Şehir içinde özellikle Perilikaya, Barak, Sanayi, Vatan Mahallesi, Gazikent, Düztepe ve Taşlıca’da yoğun çalışıyoruz.</p>
              <p>Gaziantep’in tüm köylerine araç taşıyoruz. İhtiyacınız olduğunda bize haftanın 7 günü, günün 24 saati ulaşabilirsiniz.</p>
              <a className="home-guide-link" href={base + aboutPath}>Hakkımızda →</a>
            </div>
          </div>
        </section>

      </main>
      {renderSiteFooter(base)}
    </div>
  );
}

export default App;
