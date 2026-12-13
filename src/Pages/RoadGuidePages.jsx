import { guideListPath } from '../data/yol-rehberleri';
import './RoadGuidePages.css';

function renderGuideLayout(base, content) {
  return (
    <div className="home-page guide-page">
      <header className="home-header guide-header">
        <div className="container">
          <nav aria-label="Rehber menüsü">
            <a className="home-brand" href={base}>Gümüş Oto Kurtarma</a>
            <a href={base + guideListPath}>Yol Rehberi</a>
          </nav>
        </div>
      </header>
      <main className="container guide-main">{content}</main>
      <footer className="home-footer">
        <div className="container">Gümüş Oto Kurtarma · Gaziantep</div>
      </footer>
    </div>
  );
}

export function renderGuideList(guides, base) {
  const content = (
    <>
      <div className="guide-intro">
        <h1>Gaziantep Yol Rehberi</h1>
        <p>Gaziantep ve çevresinde yol mesafeleri, güzergâh seçenekleri ve yolda ihtiyaç duyabileceğiniz bilgiler.</p>
      </div>
      <div className="guide-list">
        {guides.map(guide => (
          <article className="guide-card" key={guide.slug}>
            <p className="guide-distance">Yaklaşık {guide.distance.label}</p>
            <h2><a href={base + guideListPath + guide.slug + '/'}>{guide.title}</a></h2>
            <p>{guide.summary}</p>
          </article>
        ))}
      </div>
    </>
  );
  return renderGuideLayout(base, content);
}

export function renderGuideDetail(guide, base) {
  const { title, summary, distance, roads, healthStops, assistance, sources, verifiedOn } = guide;
  const verifiedDate = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(verifiedOn));
  const content = (
    <article className="guide-article">
      <header className="guide-intro">
        <p className="guide-distance">Yaklaşık {distance.label}</p>
        <h1>{title}</h1>
        <p>{summary}</p>
      </header>

      <section>
        <h2>Mesafe</h2>
        <p>{distance.description}</p>
      </section>

      <section>
        <h2>Hangi yollar kullanılabilir?</h2>
        <div className="guide-list">
          {roads.map(road => (
            <div className="guide-card" key={road.title}>
              <h3>{road.title}</h3>
              <p>{road.description}</p>
              <a href={sources[road.source].url}>{sources[road.source].label}</a>
            </div>
          ))}
        </div>
        <p>Yola çıkmadan önce <a href={sources.kgm.url}>KGM’de güncel yol çalışmalarını</a> kontrol edebilirsiniz.</p>
      </section>

      <section>
        <h2>Bölgedeki sağlık noktaları</h2>
        {healthStops.map(stop => (
          <div className="guide-card" key={stop.name}>
            <h3>{stop.name}</h3>
            <p><strong>{stop.location}</strong></p>
            <p>{stop.description}</p>
            <ul className="guide-source-links">
              <li><a href={sources[stop.source].url}>{sources[stop.source].label}</a></li>
              <li><a href={sources[stop.hoursSource].url}>{sources[stop.hoursSource].label}</a></li>
            </ul>
          </div>
        ))}
        <p className="guide-emergency">Yaralanmalı kazada veya tıbbi acil durumda <a href="tel:112">112’yi arayın</a>.</p>
      </section>

      <section>
        <h2>Çekici çağırırken ne söylemeliyim?</h2>
        <ol className="home-help-list">
          {assistance.steps.map(step => <li key={step}>{step}</li>)}
        </ol>
        <p>Örnek konum tarifi: <q>{assistance.example}</q></p>
        <div className="guide-contact">
          <p>{assistance.contact}</p>
          <a className="home-call" href="tel:+905432071130">Ara · 0543 207 11 30</a>
        </div>
      </section>

      <section>
        <h2>Kaynaklar</h2>
        <p>Bilgiler <time dateTime={verifiedOn}>{verifiedDate}</time> tarihinde kontrol edildi.</p>
        <ul className="guide-sources">
          {Object.values(sources).map(source => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}
        </ul>
      </section>
    </article>
  );
  return renderGuideLayout(base, content);
}
