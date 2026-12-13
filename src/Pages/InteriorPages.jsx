import { defaultServicePath, phoneNumber, servicePath, telephone, whatsapp } from '../data/site';
import { services } from './services';
import { renderSiteFooter, renderSiteHeader } from './SiteChrome';

export function renderInteriorPage(base, title, description, content, { parent, sidebar } = {}) {
  return (
    <div className="home-page">
      {renderSiteHeader(base)}
      <main>
        <header className="inner-hero">
          <div className="container">
            <nav className="inner-crumbs" aria-label="Sayfa yolu">
              <a href={base}>Ana sayfa</a>
              {parent && <><span aria-hidden="true">›</span><a href={base + parent.path}>{parent.label}</a></>}
              <span aria-hidden="true">›</span><span aria-current="page">{title}</span>
            </nav>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
        </header>
        <div className={sidebar ? 'container guide-main detail-layout' : 'container guide-main'}>
          {sidebar && (
            <nav className="detail-sidebar" aria-label={parent.label}>
              <p className="detail-sidebar-title">{parent.label}</p>
              <ul>
                {sidebar.items.map(({ slug, title }) => (
                  <li key={slug}>
                    <a href={base + sidebar.path + slug + '/'} aria-current={slug === sidebar.currentSlug ? 'page' : undefined}>{title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {content}
        </div>
      </main>
      {renderSiteFooter(base)}
    </div>
  );
}

function renderContact() {
  return (
    <div className="guide-contact">
      <h2>Yardım isteyin</h2>
      <div className="home-actions">
        <a className="home-call" href={telephone}>Ara · {phoneNumber}</a>
        <a href={whatsapp}>WhatsApp ile yazın</a>
      </div>
    </div>
  );
}

export function renderSitePage(page, base) {
  if (page.kind === 'service') {
    const { slug, detail } = page.service;
    const content = (
      <article className="guide-article">
        <section>
          <h2>Hizmet nasıl işler?</h2>
          <p>{detail}</p>
          {slug === 'kaza-kurtarma' && <p>Yaralanmalı kazada <a href="tel:112">112’yi arayın</a>.</p>}
          <p>Ücret bilgisi için konumunuzu, araç tipini ve varsa teslim adresini paylaşın.</p>
        </section>
        <section>{renderContact()}</section>
      </article>
    );
    return renderInteriorPage(base, page.title, page.description, content, {
      parent: { path: defaultServicePath, label: 'Hizmetler' },
      sidebar: { path: servicePath, items: services, currentSlug: slug },
    });
  }

  const content = (
    <article className="guide-article">
      <section>
        <h2>Gümüş Oto Kurtarma</h2>
        <p>Gümüş Oto Kurtarma olarak 10 yıldır Gaziantep’te oto kurtarma, çekici ve yol yardım hizmeti veriyoruz. Şehir içinde aktif çalışıyor, özellikle Perilikaya, Barak, Sanayi, Vatan Mahallesi, Gazikent, Düztepe ve Taşlıca’da sık hizmet veriyoruz.</p>
        <p>Gaziantep’in tüm köylerine araç taşıyoruz. Arıza, kaza veya araç taşıma ihtiyacınızda haftanın 7 günü, günün 24 saati bize ulaşabilirsiniz. Aracınızın bulunduğu yeri ve varsa teslim adresini paylaşın, size uygun çekici veya taşıma hizmetini birlikte planlayalım.</p>
        <a href={base + defaultServicePath}>Hizmetlerimizi inceleyin</a>
      </section>
      <section>{renderContact()}</section>
    </article>
  );
  return renderInteriorPage(base, page.title, page.description, content);
}
