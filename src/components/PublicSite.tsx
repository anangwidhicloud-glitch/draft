import { FormEvent, useEffect, useMemo, useState } from 'react'
import AOS from 'aos'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleCheckBig,
  FileCheck2,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react'
import { loadContent } from '../lib/contentStore'
import type { ContentData, IconName } from '../types'
import ParticleBackground from './ParticleBackground'

const iconMap: Record<IconName, typeof Award> = {
  badge: Award,
  shield: ShieldCheck,
  chart: BarChart3,
  factory: Building2,
  users: UsersRound,
  file: FileCheck2,
  globe: Globe2,
  check: BadgeCheck,
}

function normalizeWhatsappNumber(number: string) {
  const digits = number.replace(/\D/g, '')
  if (digits.startsWith('0')) return `62${digits.slice(1)}`
  if (digits.startsWith('8')) return `62${digits}`
  return digits
}

function waLink(number: string, message: string) {
  return `https://wa.me/${normalizeWhatsappNumber(number)}?text=${encodeURIComponent(message)}`
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow: string
  title: string
  description: string
  align?: 'center' | 'left'
}) {
  return (
    <div className={`section-heading section-heading-${align}`} data-aos="fade-up">
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export default function PublicSite() {
  const [content, setContent] = useState<ContentData>(() => loadContent())
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)

  useEffect(() => {
    AOS.init({ duration: 850, once: true, offset: 70, easing: 'ease-out-cubic' })
    const syncContent = () => setContent(loadContent())
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('siprima-content-updated', syncContent)
    window.addEventListener('storage', syncContent)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('siprima-content-updated', syncContent)
      window.removeEventListener('storage', syncContent)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    document.title = content.general.browserTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.general.metaDescription)
    document.documentElement.style.setProperty('--primary', content.general.primaryColor)
    document.documentElement.style.setProperty('--accent', content.general.accentColor)
  }, [content])

  const whatsappUrl = useMemo(
    () => waLink(content.general.whatsappNumber, content.general.whatsappMessage),
    [content.general.whatsappNumber, content.general.whatsappMessage],
  )

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      'Halo SIPRIMA SOLUSI, saya ingin berkonsultasi.',
      '',
      `Nama: ${data.get('name') || '-'}`,
      `Perusahaan: ${data.get('company') || '-'}`,
      `Email: ${data.get('email') || '-'}`,
      `Layanan: ${data.get('service') || '-'}`,
      `Kebutuhan: ${data.get('message') || '-'}`,
    ].join('\n')
    window.open(waLink(content.general.whatsappNumber, message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="site-shell">
      <ParticleBackground />
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href="#beranda" aria-label={content.general.companyName}>
            <span className="brand-mark">{content.general.logoText}</span>
            <span className="brand-copy">
              <strong>{content.general.companyName}</strong>
              <small>{content.general.tagline}</small>
            </span>
          </a>
          <nav className="desktop-nav">
            {content.nav.items.map((item) => (
              <a href={item.href} key={`${item.label}-${item.href}`}>{item.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="button button-small button-gold" href={whatsappUrl} target="_blank" rel="noreferrer">
              {content.nav.ctaLabel}<ArrowRight size={16} />
            </a>
            <button className="mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Buka navigasi">
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="mobile-menu-panel" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28 }}>
              <div className="mobile-menu-head">
                <span className="brand-mark">{content.general.logoText}</span>
                <button onClick={() => setMenuOpen(false)} aria-label="Tutup navigasi"><X /></button>
              </div>
              <nav>
                {content.nav.items.map((item, index) => (
                  <motion.a
                    href={item.href}
                    key={`${item.href}-${index}`}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <span>0{index + 1}</span>{item.label}
                  </motion.a>
                ))}
              </nav>
              <a className="button button-gold button-full" href={whatsappUrl} target="_blank" rel="noreferrer">{content.nav.ctaLabel}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section className="hero" id="beranda">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <motion.div className="hero-eyebrow" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Sparkles size={16} /> {content.hero.eyebrow}
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
                {content.hero.title} <span>{content.hero.highlightedTitle}</span>
              </motion.h1>
              <motion.p className="hero-description" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
                {content.hero.description}
              </motion.p>
              <motion.div className="hero-buttons" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
                <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noreferrer">{content.hero.primaryButton}<ArrowRight size={18} /></a>
                <a className="button button-ghost" href="#layanan">{content.hero.secondaryButton}</a>
              </motion.div>
              <motion.div className="hero-trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.45 }}>
                <small>{content.hero.trustLabel}</small>
                <div>
                  {content.hero.trustItems.map((item) => <span key={item}><CheckCircle2 size={15} />{item}</span>)}
                </div>
              </motion.div>
            </div>

            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94, x: 40 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>
              <div className="hero-image-frame">
                <img src={content.hero.imageUrl} alt="Tim profesional berdiskusi mengenai sertifikasi perusahaan" />
                <div className="hero-image-shade" />
                <div className="hero-corner top-left" />
                <div className="hero-corner bottom-right" />
              </div>
              <motion.div className="floating-assurance-card" animate={{ y: [0, -9, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
                <div className="assurance-icon"><ShieldCheck size={25} /></div>
                <div><strong>{content.hero.floatingCardTitle}</strong><p>{content.hero.floatingCardText}</p></div>
              </motion.div>
              <motion.div className="floating-seal" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}>
                <span>{content.hero.sealText}</span>
                <Award size={30} />
              </motion.div>
            </motion.div>
          </div>
          <div className="hero-scroll-indicator"><span />{content.hero.scrollLabel}</div>
        </section>

        <section className="services-section section" id="layanan">
          <div className="container">
            <SectionHeading {...content.servicesIntro} />
            <div className="services-grid">
              {content.services.map((service, index) => {
                const Icon = iconMap[service.icon] || Award
                return (
                  <article className="service-card" data-aos="fade-up" data-aos-delay={(index % 3) * 90} key={`${service.title}-${index}`}>
                    <div className="service-number">0{index + 1}</div>
                    <div className="service-icon"><Icon size={27} /></div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>{service.bullets.map((bullet) => <li key={bullet}><Check size={15} />{bullet}</li>)}</ul>
                    <a href="#kontak">{content.servicesIntro.cardLinkLabel} <ArrowRight size={16} /></a>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="about-section section" id="tentang">
          <div className="container about-grid">
            <div className="about-visual" data-aos="fade-right">
              <div className="about-image-wrap"><img src={content.about.imageUrl} alt="Kolaborasi tim SIPRIMA SOLUSI" /></div>
              <div className="about-stat-card"><strong>{content.about.cardValue}</strong><span>{content.about.cardLabel}</span></div>
              <div className="about-dots" />
            </div>
            <div className="about-copy" data-aos="fade-left">
              <span className="eyebrow"><span />{content.about.eyebrow}</span>
              <h2>{content.about.title}</h2>
              <p>{content.about.description1}</p>
              <p>{content.about.description2}</p>
              <div className="about-features">
                {content.about.features.map((feature) => <div key={feature}><CircleCheckBig size={20} />{feature}</div>)}
              </div>
              <a className="text-link" href="#kontak">{content.about.linkLabel} <ArrowRight size={18} /></a>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="container stats-grid">
            {content.stats.map((stat, index) => (
              <div className="stat-item" data-aos="zoom-in" data-aos-delay={index * 80} key={`${stat.value}-${index}`}>
                <strong>{stat.value}</strong><span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="process-section section" id="proses">
          <div className="container">
            <SectionHeading {...content.processIntro} />
            <div className="process-grid">
              {content.process.map((item, index) => (
                <article className="process-card" data-aos="fade-up" data-aos-delay={index * 90} key={`${item.number}-${index}`}>
                  <span className="process-number">{item.number}</span>
                  <div className="process-line"><span /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="difference-section section">
          <div className="difference-light" />
          <div className="container difference-grid">
            <div data-aos="fade-right">
              <span className="eyebrow eyebrow-light"><span />{content.differentiator.eyebrow}</span>
              <h2>{content.differentiator.title}</h2>
              <p>{content.differentiator.description}</p>
              <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noreferrer">{content.differentiator.buttonLabel}<ArrowRight size={18} /></a>
            </div>
            <div className="difference-points" data-aos="fade-left">
              {content.differentiator.points.map((point, index) => (
                <div key={point}><span>0{index + 1}</span><p>{point}</p><CheckCircle2 size={21} /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonials-section section">
          <div className="container">
            <SectionHeading {...content.testimonialsIntro} />
            <div className="testimonials-grid">
              {content.testimonials.map((item, index) => (
                <article className="testimonial-card" data-aos="fade-up" data-aos-delay={index * 100} key={`${item.name}-${index}`}>
                  <Quote size={38} className="quote-icon" />
                  <p>“{item.quote}”</p>
                  <div className="testimonial-person">
                    <span>{item.name.charAt(0)}</span>
                    <div><strong>{item.name}</strong><small>{item.role} · {item.company}</small></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="container faq-grid">
            <div className="faq-intro" data-aos="fade-right">
              <span className="eyebrow"><span />{content.faqIntro.eyebrow}</span>
              <h2>{content.faqIntro.title}</h2>
              <p>{content.faqIntro.description}</p>
              <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">{content.faqIntro.linkLabel} <ArrowRight size={18} /></a>
            </div>
            <div className="faq-list" data-aos="fade-left">
              {content.faqs.map((faq, index) => {
                const open = activeFaq === index
                return (
                  <article className={`faq-item ${open ? 'faq-item-open' : ''}`} key={`${faq.question}-${index}`}>
                    <button onClick={() => setActiveFaq(open ? null : index)}>
                      <span>{faq.question}</span><ChevronDown size={21} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                          <p>{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-panel" data-aos="zoom-in">
              <div className="cta-ring cta-ring-one" /><div className="cta-ring cta-ring-two" />
              <div>
                <span className="eyebrow eyebrow-light"><span />{content.cta.eyebrow}</span>
                <h2>{content.cta.title}</h2>
                <p>{content.cta.description}</p>
              </div>
              <a className="button button-white" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19} />{content.cta.buttonLabel}</a>
            </div>
          </div>
        </section>

        <section className="contact-section section" id="kontak">
          <div className="container contact-grid">
            <div className="contact-info" data-aos="fade-right">
              <span className="eyebrow"><span />{content.contact.eyebrow}</span>
              <h2>{content.contact.title}</h2>
              <p>{content.contact.description}</p>
              <div className="contact-list">
                <div><span><MapPin size={20} /></span><div><small>{content.contact.addressLabel}</small><strong>{content.contact.address}</strong></div></div>
                <div><span><Phone size={20} /></span><div><small>{content.contact.phoneLabel}</small><strong>{content.contact.phone}</strong></div></div>
                <div><span><Mail size={20} /></span><div><small>{content.contact.emailLabel}</small><strong>{content.contact.email}</strong></div></div>
                <div><span><Globe2 size={20} /></span><div><small>{content.contact.hoursLabel}</small><strong>{content.contact.hours}</strong></div></div>
              </div>
            </div>
            <form className="contact-form" onSubmit={submitContact} data-aos="fade-left">
              <h3>{content.contact.formTitle}</h3>
              <div className="form-row"><input name="name" placeholder={content.contact.namePlaceholder} required /><input name="company" placeholder={content.contact.companyPlaceholder} required /></div>
              <div className="form-row"><input type="email" name="email" placeholder={content.contact.emailPlaceholder} required /><input name="service" placeholder={content.contact.servicePlaceholder} /></div>
              <textarea name="message" placeholder={content.contact.messagePlaceholder} rows={5} required />
              <button className="button button-gold button-full" type="submit">{content.contact.submitLabel}<ArrowRight size={18} /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand-column">
            <a className="brand brand-light" href="#beranda"><span className="brand-mark">{content.general.logoText}</span><span className="brand-copy"><strong>{content.general.companyName}</strong><small>{content.general.tagline}</small></span></a>
            <p>{content.footer.description}</p>
          </div>
          <div><h4>{content.footer.linkTitle}</h4>{content.nav.items.slice(0, 5).map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}</div>
          <div><h4>{content.footer.serviceTitle}</h4>{content.footer.serviceLinks.map((item) => <span key={item}>{item}</span>)}</div>
          <div><h4>{content.footer.contactTitle}</h4><span>{content.contact.phone}</span><span>{content.contact.email}</span><span>{content.contact.address}</span></div>
        </div>
        <div className="container footer-bottom"><span>{content.footer.copyright}</span><a href="/admin/login">{content.footer.adminLabel}</a></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Hubungi WhatsApp"><MessageCircle size={24} /><span>{content.general.floatingWhatsappLabel}</span></a>
    </div>
  )
}
