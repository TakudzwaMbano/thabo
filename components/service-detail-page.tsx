import Link from 'next/link'
import type { ServicePageContent } from '@/lib/service-pages'
import { SeoJsonLd } from '@/components/seo-json-ld'
import { SITE_NAME, SITE_URL } from '@/lib/seo'
import { MotionLink, Reveal } from '@/components/motion-primitives'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { WHATSAPP_LINK } from '@/lib/whatsapp'

export function ServiceWhyChoose() {
  return (
    <section className="service-why-choose">
      <Reveal className="service-why-card">
        <h2>Why choose us?</h2>
        <ul>
          <li>Experienced local contractors</li>
          <li>Durable results built for Cape Town conditions</li>
          <li>Clear communication and on-time delivery</li>
        </ul>
        <MotionLink href="/#contact" className="button button-book-consultation">BOOK A CONSULTATION</MotionLink>
      </Reveal>
    </section>
  )
}

export function ServiceDetailPage({ service }: { service: ServicePageContent }) {
  const pageUrl = `${SITE_URL}/${service.slug}`

  return (
    <div className="service-detail-page">
      <header className="service-detail-header">
        <Link className="brand" href="/#home" aria-label="Nutec Masters home">
          <span className="brand-logo-frame">
            <img className="brand-logo" src="/logos/logo.jpeg" alt="Nutec Masters" />
          </span>
        </Link>
        <nav aria-label={`${service.title} page navigation`}>
          <MotionLink href="/#services" className="service-nav-link">ALL SERVICES</MotionLink>
          <MotionLink href="/#contact" className="button button-dark">GET A FREE QUOTE</MotionLink>
        </nav>
      </header>

      <main>
        <SeoJsonLd
          data={[
            {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: `${service.title} in Cape Town | ${SITE_NAME}`,
              description: service.description,
              url: pageUrl,
              inLanguage: 'en-ZA',
              isPartOf: { '@id': `${SITE_URL}/#website` },
              breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.title,
              description: service.description,
              provider: { '@id': `${SITE_URL}/#organization`, name: SITE_NAME },
              areaServed: [
                { '@type': 'City', name: 'Cape Town' },
                { '@type': 'AdministrativeArea', name: 'Western Cape' },
              ],
              url: pageUrl,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              '@id': `${pageUrl}#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: service.title, item: pageUrl },
              ],
            },
          ]}
        />
        <section className="service-detail-hero">
          <Reveal className="service-detail-copy">
            <p className="eyebrow">NUTEC MASTERS SERVICES / {service.number}</p>
            <h1>{service.heading}</h1>
            <p>{service.description}</p>
            <div className="service-detail-actions">
              <MotionLink href="/#contact" className="button button-dark">REQUEST A QUOTE <span aria-hidden="true">↗</span></MotionLink>
              <Reveal delay={0.18}><a href="tel:+27751079569" className="text-link">CALL 075 107 9569 <span aria-hidden="true">→</span></a></Reveal>
            </div>
          </Reveal>
          <Reveal className="service-detail-image-wrap" delay={0.12}>
            <img className="service-detail-image" src={service.image} alt={service.imageAlt} />
          </Reveal>
        </section>

        <section className="service-detail-overview">
          <Reveal>
            <p className="eyebrow">ABOUT THIS SERVICE</p>
            <h2>{service.title}<br /><em>by Nutec Masters.</em></h2>
          </Reveal>
          <Reveal delay={0.12}>
            <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </Reveal>
        </section>

        {service.gallery && (
          <section className="service-detail-gallery" aria-label={`${service.title} project gallery`}>
            <div className="service-detail-gallery-grid">
              {service.gallery.map((image, index) => (
                <Reveal className="service-detail-gallery-item" key={image.src} delay={(index % 6) * 0.04}>
                  <img src={image.src} alt={`${image.alt} ${index + 1}`} loading="lazy" />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <ServiceWhyChoose />

        <section className="service-detail-contact">
          <Reveal>
            <p className="eyebrow eyebrow-light">LET&apos;S DISCUSS YOUR PROJECT</p>
            <h2>Tell us what<br /><em>you have in mind.</em></h2>
          </Reveal>
          <Reveal delay={0.12}>
            <MotionLink href="/#contact" className="button button-light">GET A FREE QUOTE <span aria-hidden="true">↗</span></MotionLink>
          </Reveal>
        </section>
      </main>

      <footer className="service-detail-footer">
        <Link className="brand brand-light" href="/#home" aria-label="Nutec Masters home">
          <span className="brand-logo-frame">
            <img className="brand-logo" src="/logos/logo.jpeg" alt="Nutec Masters" />
          </span>
        </Link>
        <MotionLink href="/#services">BACK TO ALL SERVICES <span aria-hidden="true">→</span></MotionLink>
        <a className="whatsapp-footer-link" href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><WhatsAppIcon />075 107 9569</a>
        <span>DEVELOPED BY TK MBAX <a href="https://wa.me/263714913385" target="_blank" rel="noreferrer">+263 714 913 385</a></span>
        <span>© 2026 Nutec Masters. All rights reserved.</span>
      </footer>
    </div>
  )
}
