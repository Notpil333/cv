import { Fragment, type CSSProperties, useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLenis } from 'lenis/react'
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react'
import { BorderBeam } from '@/components/ui/border-beam'
import { Marquee } from '@/components/ui/marquee'
import { NumberTicker } from '@/components/ui/number-ticker'
import SplitText from '@/components/SplitText'
import SpotlightCard from '@/components/SpotlightCard'
import LiquidChrome from '@/components/LiquidChrome'
import {
  caseCards,
  contacts,
  flows,
  jobs,
  links,
  nav,
  profile,
  skills,
  stats,
  tickerItems,
  toolRows,
} from '@/content'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const spotlightCardStyle = {
  '--spotlight-card-surface': '#0A0C14',
  '--spotlight-card-border': 'rgba(246, 244, 239, .14)',
  '--spotlight-card-shadow': 'none',
} as CSSProperties

function AnimatedChars({
  text,
  reduced,
  className,
  trigger = 'view',
  staggerFrom = 'start',
  delay = 20,
}: {
  text: string
  reduced: boolean
  className?: string
  trigger?: 'load' | 'view'
  staggerFrom?: 'start' | 'center' | 'end' | 'edges' | 'random'
  delay?: number
}) {
  if (reduced) {
    return <span className={className}>{text}</span>
  }

  return (
    <SplitText
      text={text}
      tag="span"
      className={className}
      splitType="chars"
      effect="rise"
      trigger={trigger}
      staggerFrom={staggerFrom}
      delay={delay}
      duration={0.85}
      ease="power3.out"
      mask
      textAlign="left"
    />
  )
}

function StatNumber({ value, reduced }: { value: number; reduced: boolean }) {
  if (reduced) {
    return <span className="stat-value">{value}</span>
  }
  return <NumberTicker value={value} className="stat-value" />
}

function App() {
  const reduced = usePrefersReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [flow, setFlow] = useState<keyof typeof flows>('asis')
  const mainRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const casesSectionRef = useRef<HTMLElement>(null)
  const casesViewportRef = useRef<HTMLDivElement>(null)
  const casesTrackRef = useRef<HTMLDivElement>(null)

  useLenis(() => {
    ScrollTrigger.update()
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const bar = progressRef.current
    if (!bar) return

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress})`
      },
    })

    return () => trigger.kill()
  }, [])

  useEffect(() => {
    const section = casesSectionRef.current
    const viewport = casesViewportRef.current
    const track = casesTrackRef.current
    if (!section || !viewport || !track) return

    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)',
      () => {
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
        const pinDistance = () => Math.ceil(distance() / 4) * 4
        if (distance() <= 0) return

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${pinDistance()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
        }
      },
    )

    return () => mm.revert()
  }, [])

  useEffect(() => {
    let active = true
    const refresh = () => {
      if (active) ScrollTrigger.refresh()
    }
    const timer = window.setTimeout(refresh, 600)
    document.fonts?.ready.then(refresh)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [])

  useGSAP(
    () => {
      if (reduced) return

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .from('.hero-head', { y: 18, opacity: 0, duration: 0.6 }, 0)
        .from('.now', { y: 24, opacity: 0, duration: 0.7 }, 0.12)
        .from('.role', { y: 18, opacity: 0, duration: 0.6 }, 0.2)
        .from('.lead', { y: 18, opacity: 0, duration: 0.7 }, 0.28)
        .from('.cta-row', { y: 16, opacity: 0, duration: 0.6 }, 0.36)
        .from('.meta-line', { y: 12, opacity: 0, duration: 0.5 }, 0.44)

      const targets = gsap.utils.toArray<HTMLElement>('[data-reveal], .case-card')
      targets.forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    },
    { scope: mainRef, dependencies: [reduced], revertOnUpdate: true },
  )

  const processHint =
    flow === 'tobe'
      ? 'Так процесс выглядит после внедрения'
      : 'Нажми TO-BE — покажу, что изменилось'

  return (
    <>
      <a className="skip" href="#main">
        Перейти к содержимому
      </a>
      <span className="progress" ref={progressRef} aria-hidden="true" />

      <header className={`site-head${scrolled ? ' scrolled' : ''}`} id="head">
        <div className="wrap head-in">
          <a className="brand" href="#top" aria-label="Станислав Елисеев — наверх">
            <span className="brand-mark" aria-hidden="true">
              СЕ
            </span>
            <span className="brand-text">
              <b>Елисеев</b>
              <small>Тендеры · Москва</small>
            </span>
          </a>
          <nav
            className={`nav${menuOpen ? ' open' : ''}`}
            id="nav"
            aria-label="Разделы страницы"
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="head-actions">
            <a
              className="btn btn-sm"
              href={links.hh}
              target="_blank"
              rel="noopener noreferrer"
            >
              Резюме <ArrowUpRight className="arr" aria-hidden="true" />
            </a>
            <button
              className="burger"
              id="burger"
              type="button"
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-controls="nav"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main id="main" ref={mainRef}>
        <section className="hero" id="top">
          <div className="hero-chrome" aria-hidden="true">
            {!reduced && (
              <LiquidChrome
                color="#4D6BFF"
                lightMode={false}
                speed={0.18}
                amplitude={0.34}
                roughness={0.22}
                exposure={1}
                interactive
                maxDevicePixelRatio={1.5}
              />
            )}
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="wrap hero-wrap">
            <div className="hero-head">
              <p className="eyebrow">
                <span className="sq" aria-hidden="true" />
                {profile.eyebrow}
              </p>
              <p className="status">
                <span className="pulse" aria-hidden="true" />
                Открыт к предложениям
              </p>
            </div>

            <div className="hero-top">
              <h1 className="name">
                <AnimatedChars
                  text={profile.firstName}
                  reduced={reduced}
                  className="name-line"
                  trigger="load"
                  staggerFrom="random"
                  delay={22}
                />
                <AnimatedChars
                  text={profile.lastName}
                  reduced={reduced}
                  className="name-line"
                  trigger="load"
                  staggerFrom="random"
                  delay={26}
                />
              </h1>
              <aside className="now" aria-label="Текущее место работы">
                <p className="now-label">{profile.nowLabel}</p>
                <p className="now-company">{profile.nowCompany}</p>
                <p className="now-role">{profile.nowRole}</p>
                <p className="now-desc">{profile.nowDesc}</p>
              </aside>
            </div>

            <div className="hero-body">
              <p className="role">
                {profile.roleParts.map((part, index) => (
                  <Fragment key={part}>
                    {index > 0 && (
                      <span className="role-slash" aria-hidden="true">
                        {' / '}
                      </span>
                    )}
                    {part}
                  </Fragment>
                ))}
              </p>
              <p className="lead">{profile.lead}</p>
              <div className="cta-row">
                <a className="btn btn-accent" href="#cases">
                  Смотреть кейсы <ArrowDown className="arr" aria-hidden="true" />
                </a>
                <a
                  className="btn"
                  href={links.hh}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Открыть резюме <ArrowUpRight className="arr" aria-hidden="true" />
                </a>
              </div>
              <p className="meta-line">
                {profile.location} ·{' '}
                <a href={links.telegram} target="_blank" rel="noopener noreferrer">
                  Telegram {links.telegramLabel}
                </a>
              </p>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <Marquee className="ticker-marquee" pauseOnHover repeat={2}>
            {tickerItems.map((item) => (
              <Fragment key={item}>
                <span className="ticker-item">{item}</span>
                <span className="ticker-sep">+</span>
              </Fragment>
            ))}
          </Marquee>
        </div>

        <section className="section numbers" id="numbers">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="kicker">01 / Цифры</p>
              <h2 className="sec-title">Результат, который видно в цифрах</h2>
            </div>
            <div className="stats-grid">
              {stats.map((stat) => (
                <div className="stat" key={stat.caption}>
                  <p className="stat-num">
                    {stat.prefix && (
                      <span className="stat-prefix" aria-hidden="true">
                        {stat.prefix}
                      </span>
                    )}
                    <StatNumber value={stat.value} reduced={reduced} />
                    {stat.suffix && <sup>{stat.suffix}</sup>}
                  </p>
                  <p className="stat-cap">{stat.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="kicker">02 / Компетенции</p>
              <h2 className="sec-title">Что входит в мою зону ответственности</h2>
            </div>
            <ol className="skills">
              {skills.map((skill) => (
                <li className="skill" data-reveal key={skill.no}>
                  <span className="skill-no">{skill.no}</span>
                  <div>
                    <h3>{skill.title}</h3>
                    <p>{skill.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section cases-pin" id="cases" ref={casesSectionRef}>
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="kicker">03 / Кейсы</p>
              <h2 className="sec-title">Проекты с эффектом в деньгах и сроках</h2>
            </div>
          </div>

          <div className="cases-viewport" ref={casesViewportRef}>
            <div className="cases-track" ref={casesTrackRef}>
              <div className="cases-slide cases-slide-deal">
                <div className="deal" data-reveal>
                  {!reduced && (
                    <BorderBeam
                      size={140}
                      duration={8}
                      colorFrom="#4D6BFF"
                      colorTo="#F6F4EF"
                      borderWidth={1}
                    />
                  )}
                  <div className="deal-head">
                    <div>
                      <p className="kicker small">
                        CASE / 02 <span className="sep">—</span> Процесс
                      </p>
                      <h3 className="deal-title">
                        Перепроектирование процесса реализации оборудования
                      </h3>
                      <p className="deal-desc">
                        AS-IS / TO-BE-моделирование, фиксация ролей и зон ответственности,
                        согласование и внедрение обновлённого процесса.
                      </p>
                    </div>
                    <div className="deal-ctrl">
                      <div className="tabs" role="group" aria-label="Версия процесса">
                        <button
                          className="tab"
                          type="button"
                          data-flow="asis"
                          aria-pressed={flow === 'asis'}
                          aria-controls="flow-asis"
                          onClick={() => setFlow('asis')}
                        >
                          AS-IS
                        </button>
                        <button
                          className="tab"
                          type="button"
                          data-flow="tobe"
                          aria-pressed={flow === 'tobe'}
                          aria-controls="flow-tobe"
                          onClick={() => setFlow('tobe')}
                        >
                          TO-BE
                        </button>
                      </div>
                      <p className="hint" id="deal-hint">
                        {processHint}
                      </p>
                    </div>
                  </div>

                  <div className="flow" id={`flow-${flow}`} data-flow={flow} key={flow}>
                    {flows[flow].map((step) => (
                      <div className="step" key={step.no}>
                        <p className="step-no">{step.no}</p>
                        <p className="step-title">{step.title}</p>
                        <p className="step-note">{step.note}</p>
                      </div>
                    ))}
                  </div>

                  <div className="deal-foot">
                    <div className="deal-metrics">
                      <div className="deal-metric">
                        <b>+7,5%</b>
                        <span>прибыль после внедрения</span>
                      </div>
                      <div className="deal-metric">
                        <b>−25%</b>
                        <span>срок закупочной процедуры</span>
                      </div>
                    </div>
                    <ul className="tags">
                      <li>AS-IS → TO-BE</li>
                      <li>РОЛИ</li>
                      <li>РЕГЛАМЕНТ</li>
                    </ul>
                  </div>
                </div>
              </div>

              {caseCards.map((card) => (
                <div className="cases-slide cases-slide-case" key={card.no}>
                  <SpotlightCard
                    className="case-card"
                    theme="dark"
                    spotlightColor="#4D6BFF"
                    intensity={0.16}
                    borderGlow={0.45}
                    spotlightSize={340}
                    grain={0.12}
                    style={spotlightCardStyle}
                  >
                    <div className="case-top">
                      <p className="kicker small">{card.no}</p>
                      <ul className="tags">
                        {card.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                    <ul className="case-facts">
                      {card.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                    <p className="case-result">
                      <span className="big">{card.result}</span>
                      <span className="cap">{card.caption}</span>
                    </p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section exp-sec" id="experience">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="kicker">04 / Опыт · 2 года 9 месяцев</p>
              <h2 className="sec-title">Карьерная траектория</h2>
            </div>
            <div className="jobs">
              {jobs.map((job) => (
                <article className="job" data-reveal key={job.company}>
                  <div className="job-when">
                    <span>
                      {job.period[0]}
                      <br />
                      {job.period[1]}
                    </span>
                    <span className="job-city">{job.city}</span>
                  </div>
                  <div className="job-body">
                    <h3>{job.company}</h3>
                    <p className="job-role">{job.role}</p>
                    <ul>
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="tools">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <p className="kicker">05 / Инструменты</p>
              <h2 className="sec-title">Чем работаю</h2>
            </div>
          </div>
          <div className="marquees" aria-hidden="true">
            {toolRows.map((row, rowIndex) => (
              <Marquee
                key={rowIndex}
                className="tools-marquee"
                reverse={rowIndex === 1}
                pauseOnHover
                repeat={2}
              >
                {row.map((tool, index) => (
                  <Fragment key={tool}>
                    <span className={index % 2 === 1 ? 'm-item ghost' : 'm-item'}>
                      {tool}
                    </span>
                    <span className="m-sep">+</span>
                  </Fragment>
                ))}
              </Marquee>
            ))}
          </div>
          <ul className="sr-only">
            {toolRows.map((row) => (
              <li key={row.join('|')}>{row.join(', ')}</li>
            ))}
          </ul>
        </section>

        <section className="contact" id="contacts">
          <div className="wrap">
            <p className="kicker">06 / Контакты</p>
            <h2 className="contact-title">
              <AnimatedChars
                text="Готов к"
                reduced={reduced}
                className="contact-title-line"
                trigger="view"
                delay={20}
              />
              <AnimatedChars
                text="новым лотам."
                reduced={reduced}
                className="contact-title-line"
                trigger="view"
                delay={24}
              />
            </h2>
            <div className="contact-grid">
              <div>
                <p className="contact-lead">{profile.contactLead}</p>
                <div className="contact-cta">
                  <a
                    className="btn btn-dark"
                    href={links.hh}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Открыть резюме на hh.ru{' '}
                    <ArrowUpRight className="arr" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <ul className="contact-list">
                {contacts.map((contact) => (
                  <li key={contact.label}>
                    <a
                      href={contact.href}
                      {...(contact.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      <span className="c-label">{contact.label}</span>
                      <span className="c-value">{contact.value}</span>
                      <ArrowUpRight className="c-arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>© 2026 Станислав Елисеев</span>
          <span>Старший менеджер по тендерной работе · Москва</span>
          <a href="#top">
            Наверх <ArrowUp className="arr" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
