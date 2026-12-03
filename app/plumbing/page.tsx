import Link from 'next/link'
import { SeoJsonLd } from '@/components/seo-json-ld'
import { MotionLink, Reveal } from '@/components/motion-primitives'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { ServiceWhyChoose } from '@/components/service-detail-page'
import { createPageMetadata, SITE_NAME, SITE_URL } from '@/lib/seo'
import { WHATSAPP_LINK } from '@/lib/whatsapp'

const plumbingImages = [
  { src: '/images/plumbing1.jpeg', alt: 'Plumbing work completed by Nutec Masters' },
  { src: '/images/plumbong2.jpeg', alt: 'Plumbing installation project' },
  { src: '/images/plumbing3.jpeg', alt: 'Residential plumbing project' },
  { src: '/images/plumbing4.jpeg', alt: 'Plumbing repair project' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.31 PM.jpeg', alt: 'Plumbing pipework beneath a double kitchen sink' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.31 PM (1).jpeg', alt: 'Kitchen sink and mixer tap installation' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.32 PM.jpeg', alt: 'Double-bowl kitchen sink installation' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.32 PM (1).jpeg', alt: 'Shower installation in a tiled bathroom' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.32 PM (2).jpeg', alt: 'Tiled shower enclosure and fittings' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.32 PM (3).jpeg', alt: 'Bathroom toilet installation' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.33 PM.jpeg', alt: 'Bathroom installation with shower and vanity' },
  { src: '/images/WhatsApp Image 2026-12-01 at 12.06.33 PM (1).jpeg', alt: 'Completed bathroom plumbing and fixtures' },
]

export const metadata = createPageMetadata({
  title: 'Plumbing Services in Cape Town | Nutec Masters',
  description: 'Request residential or commercial plumbing installation and repair services in Cape Town and the Western Cape from Nutec Masters.',
  path: '/plumbing',
})

export default function PlumbingPage() {
  return (
    <div className="plumbing-page">
      <header className="plumbing-header">
        <Link className="brand" href="/#home">
          <span className="brand-logo-frame"><img className="brand-logo" src="/logos/logo.jpeg" alt="Nutec Masters" /></span>
        </Link>
        <nav aria-label="Plumbing page navigation">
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
              name: 'Plumbing Services in Cape Town | Nutec Masters',
              description: 'Residential and commercial plumbing installation and repair services in Cape Town and the Western Cape.',
              url: `${SITE_URL}/plumbing`,
              inLanguage: 'en-ZA',
              isPartOf: { '@id': `${SITE_URL}/#website` },
              breadcrumb: { '@id': `${SITE_URL}/plumbing#breadcrumb` },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: 'Plumbing services',
              serviceType: 'Plumbing installation and repairs',
              provider: { '@id': `${SITE_URL}/#organization`, name: SITE_NAME },
              areaServed: [
                { '@type': 'City', name: 'Cape Town' },
                { '@type': 'AdministrativeArea', name: 'Western Cape' },
              ],
              url: `${SITE_URL}/plumbing`,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              '@id': `${SITE_URL}/plumbing#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'Plumbing Services', item: `${SITE_URL}/plumbing` },
              ],
            },
          ]}
        />
        <section className="plumbing-hero">
          <Reveal className="plumbing-hero-copy">
            <p className="eyebrow">NUTEC MASTERS SERVICES / 03</p>
            <h1>Plumbing<br /><em>done properly.</em></h1>
            <p>Expert plumbing installation and repairs for residential and commercial properties across Cape Town and the Western Cape.</p>
            <div className="plumbing-actions">
              <MotionLink href="/#contact" className="button button-dark">REQUEST A QUOTE <span aria-hidden="true">↗</span></MotionLink>
              <a href="tel:+27751079569" className="text-link">CALL 075 107 9569 <span aria-hidden="true">→</span></a>
            </div>
          </Reveal>
          <Reveal className="plumbing-hero-image-wrap" delay={0.12}>
            <img className="plumbing-hero-image" src={plumbingImages[0].src} alt={plumbingImages[0].alt} />
          </Reveal>
        </section>

        <section>
          <Reveal className="plumbing-intro">
            <p className="eyebrow">INSTALLATIONS & REPAIRS</p>
            <h2>Reliable plumbing for<br /><em>your property.</em></h2>
            <p>From plumbing installations to repairs, Nutec Masters provides practical service for residential and commercial properties. Contact our team to discuss your requirements and request a quote.</p>
          </Reveal>
        </section>

        <section className="plumbing-gallery-section" aria-labelledby="plumbing-gallery-title">
          <Reveal className="plumbing-gallery-heading">
            <div>
              <p className="eyebrow">OUR WORK</p>
              <h2 id="plumbing-gallery-title">Plumbing<br /><em>projects.</em></h2>
            </div>
            <p>A look at plumbing work from the Nutec Masters team.</p>
          </Reveal>
          <div className="plumbing-project-gallery">
            {plumbingImages.map((image, index) => (
              <Reveal className="plumbing-gallery-item" key={image.src} delay={index * 0.06}>
                <img src={image.src} alt={image.alt} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </section>

        <ServiceWhyChoose />

        <section className="plumbing-contact">
          <Reveal>
            <p className="eyebrow eyebrow-light">LET&apos;S DISCUSS YOUR PROJECT</p>
            <h2>Need a plumber?<br /><em>We can help.</em></h2>
          </Reveal>
          <Reveal delay={0.12}>
            <MotionLink href="/#contact" className="button button-light">GET A FREE QUOTE <span aria-hidden="true">↗</span></MotionLink>
          </Reveal>
        </section>
      </main>

      <footer className="plumbing-footer">
        <Link className="brand brand-light" href="/#home">
          <span className="brand-logo-frame"><img className="brand-logo" src="/logos/logo.jpeg" alt="Nutec Masters" /></span>
        </Link>
        <MotionLink href="/#services">BACK TO ALL SERVICES <span aria-hidden="true">→</span></MotionLink>
        <a className="whatsapp-footer-link" href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><WhatsAppIcon />075 107 9569</a>
        <span>DEVELOPED BY TK MBAX <a href="https://wa.me/263714913385" target="_blank" rel="noreferrer">+263 714 913 385</a></span>
        <span>© 2026 Nutec Masters. All rights reserved.</span>
      </footer>
    </div>
  )
}
