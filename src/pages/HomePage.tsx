import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RiskBadge } from '../components/ui/RiskBadge';
import { EyebrowHeading } from '../components/ui/EyebrowHeading';
import { WeatherParticleCanvas } from '../components/fx/WeatherParticleCanvas';
import { DataToActionSVG } from '../components/fx/DataToActionSVG';
import { LottieIcon } from '../components/fx/LottieIcon';
import { WelcomeTourModal } from '../components/domain/WelcomeTourModal';
import { useTheme } from '../context/ThemeContext';
import { useIsMobile, useReducedMotionPref } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

const HeroShaderCanvas = lazy(() => import('../components/fx/HeroShaderCanvas'));

const FOUR_RISKS = [
  {
    title: 'Heatwave',
    mobileTitle: 'Heat',
    img: '/images/home_desktop/embedded_1.png',
    level: 'high' as const,
    badge: 'High',
    particle: 'heat' as const,
    desc: 'Afternoon highs reaching 42°C across Ward 4.',
  },
  {
    title: 'Flash Flood',
    mobileTitle: 'Flood',
    img: '/images/home_desktop/embedded_2.png',
    level: 'caution' as const,
    badge: 'Caution',
    particle: 'rain' as const,
    desc: 'Evening riverbank rain watch from 17:00 IST.',
  },
  {
    title: 'Air Quality',
    mobileTitle: 'Air',
    img: '/images/home_desktop/embedded_3.png',
    level: 'caution' as const,
    badge: 'Moderate',
    particle: 'air' as const,
    desc: 'Moderate dust & particulate levels near main roads.',
  },
  {
    title: 'Drought',
    mobileTitle: 'Drought',
    img: '/images/home_desktop/image_3.png',
    level: 'safe' as const,
    badge: 'Safe',
    particle: 'heat' as const,
    desc: 'Ward 4 reservoir & tanker schedule operating normally.',
  },
];

const STEPS = [
  {
    num: '1',
    title: 'We check',
    desc: 'Weather stations, river gauges, and verified citizen reports monitor local conditions early.',
    img: '/images/home_desktop/image_4.png',
    alt: 'Weather station and Saathi checking local temperature, rain, river level, and air sensors.',
    badgeBg: 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary',
  },
  {
    num: '2',
    title: 'AI suggests',
    desc: 'Saathi drafts plain-language safety steps and nearest cooling or shelter options.',
    img: '/images/home_desktop/image_5.png',
    alt: 'AI assistant suggesting practical three-step safety actions with a confidence score.',
    badgeBg: 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary',
  },
  {
    num: '3',
    title: 'A person approves',
    desc: 'A human ward coordinator reviews and signs off before any alert reaches your phone.',
    img: '/images/home_desktop/image_6.png',
    alt: 'Human ward coordinator reviewing and approving the alert before sending.',
    badgeBg: 'bg-risk-safe text-on-risk-safe',
  },
];

const ROLES = [
  {
    name: 'Citizen',
    icon: 'group',
    desc: 'Get local alerts and protect your family.',
    img: '/images/home_desktop/embedded_4.png',
    alt: 'Citizen checking local alerts on phone.',
    tags: ['Alerts', 'Local risk', 'Tips'],
    to: '/alerts',
    aria: 'Citizen alerts',
  },
  {
    name: 'Planner',
    icon: 'apartment',
    desc: 'Plan resilient, cooler wards with live data.',
    img: '/images/home_desktop/image_7.png',
    alt: 'Urban planner reviewing ward climate maps on a laptop.',
    tags: ['Dashboards', 'Maps', 'Reports'],
    to: '/map',
    aria: 'Planner dashboard',
  },
  {
    name: 'Responder',
    icon: 'local_police',
    desc: 'Coordinate rescues and shelters in real time.',
    img: '/images/home_desktop/image_8.png',
    alt: 'Emergency responder coordinating a river flood rescue.',
    tags: ['Live SOS', 'Incidents', 'Dispatch'],
    to: '/sos',
    aria: 'Responder SOS',
  },
  {
    name: 'Researcher',
    icon: 'school',
    desc: 'Explore open climate logs and local trends.',
    img: '/images/home_desktop/image_9.png',
    alt: 'Researcher studying climate trends and sensor charts.',
    tags: ['Open data', 'Trends', 'Export'],
    to: '/about',
    aria: 'Researcher open data',
  },
];

export function HomePage() {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotionPref();
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const storyImgRef = useRef<HTMLImageElement>(null);
  const risksPinRef = useRef<HTMLElement>(null);
  const risksTrackRef = useRef<HTMLDivElement>(null);
  const rolesSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero multi-layer parallax (desktop only)
      if (!isMobile && heroBgRef.current && heroTextRef.current) {
        gsap.to(heroBgRef.current, {
          y: 48,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to(heroTextRef.current, {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Line-by-line heading reveals
      gsap.utils.toArray<HTMLElement>('.gs-reveal-line').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 3. Story image zoom & unmask
      if (storyImgRef.current) {
        gsap.from(storyImgRef.current, {
          scale: 1.12,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: storyImgRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      // 4. Directional card staggers (left, bottom, right)
      gsap.utils.toArray<HTMLElement>('.gs-step-card').forEach((card, i) => {
        const fromX = i === 0 ? -28 : i === 2 ? 28 : 0;
        const fromY = i === 1 ? 28 : 12;
        gsap.from(card, {
          x: fromX,
          y: fromY,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 5. "Four risks we watch" pinned horizontal slider on desktop
      if (!isMobile && risksPinRef.current && risksTrackRef.current) {
        const track = risksTrackRef.current;
        const scrollDist = Math.max(0, track.scrollWidth - risksPinRef.current.clientWidth + 64);
        if (scrollDist > 40) {
          gsap.to(track, {
            x: -scrollDist,
            ease: 'none',
            scrollTrigger: {
              trigger: risksPinRef.current,
              start: 'top 14%',
              end: () => `+=${scrollDist + 220}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }
      }

      // 6. Role cards stacking / staggered entrance
      if (rolesSectionRef.current) {
        const cards = rolesSectionRef.current.querySelectorAll('.gs-role-card');
        gsap.from(cards, {
          y: 36,
          opacity: 0,
          stagger: 0.12,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: rolesSectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, [isMobile, reducedMotion]);

  const heroDesktopImg =
    theme === 'dark' ? '/images/home_desktop/image_13.png' : '/images/home_desktop/image_1.png';
  const heroMobileImg =
    theme === 'dark' ? '/images/home_mobile/image_7.png' : '/images/home_mobile/image_1.png';

  return (
    <div ref={pageRef}>
      {/* Full-Bleed Illustrated Hero */}
      <section
        id="top"
        className="relative overflow-hidden h-[clamp(310px,52svh,420px)] lg:h-auto lg:min-h-[min(86vh,780px)] flex flex-col justify-between"
      >
        <picture className="absolute inset-0 w-full h-full pointer-events-none">
          <img
            ref={heroBgRef}
            src={isMobile ? heroMobileImg : heroDesktopImg}
            width={1672}
            height={941}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            alt="Illustration of an Indian riverside neighbourhood in warm sun, with solar-roofed homes, a bus, an auto-rickshaw, paddy fields and a small rain cloud on the horizon."
            className="w-full h-full object-cover object-[50%_72%] dark:object-[70%_60%] lg:object-[50%_65%]"
          />
        </picture>

        {/* Lightweight GLSL Shader (Desktop only, lazy-loaded) */}
        {!isMobile && !reducedMotion && (
          <Suspense fallback={null}>
            <HeroShaderCanvas />
          </Suspense>
        )}

        <div className="hero-scrim absolute inset-0 bg-dusk-deep/75 lg:bg-gradient-to-r lg:from-dusk-deep/90 lg:via-dusk-deep/70 lg:to-dusk-deep/40 pointer-events-none z-[2]" />

        <div
          ref={heroTextRef}
          className="relative z-10 max-w-7xl w-full mx-auto px-page-margin md:px-page-margin-desktop pt-gutter-md lg:pt-gutter-xl pb-12 lg:pb-24"
        >
          <div className="max-w-2xl flex flex-col gap-2 lg:gap-gutter-md">
            <div className="flex items-center gap-2.5">
              <span className="w-4 lg:w-6 h-0.5 bg-white" />
              <span className="font-label text-label-sm lg:text-label-md uppercase tracking-eyebrow text-white">
                <span className="lg:hidden">WARD 4 • PUNE DEMO</span>
                <span className="hidden lg:inline">COMMUNITY CLIMATE SAFETY</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg font-extrabold text-white leading-tight tracking-tight">
              Know the <span className="font-serif italic text-blue-100">risk.</span>
              <br />
              Act in time.
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-white/95 max-w-xs lg:max-w-xl">
              Local heat, flood, and air alerts—checked by sensors and human coordinators.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 lg:gap-gutter-md pt-1 lg:pt-2">
              <a
                href="#featured"
                className="inline-flex items-center gap-1.5 lg:gap-2 min-h-[48px] px-5 lg:px-6 py-2 lg:py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md lg:text-label-lg shadow-lg hover:opacity-95 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  my_location
                </span>
                <span>Check my area</span>
              </a>
              <Link
                to="/assistant"
                className="inline-flex items-center gap-1.5 lg:gap-2 min-h-[48px] px-4 lg:px-6 py-2 lg:py-3 rounded-full bg-light-surface/95 text-light-on-surface border border-light-outline-variant font-label text-label-md lg:text-label-lg shadow-sm hover:bg-light-surface transition-colors duration-state-change"
              >
                <span className="hidden lg:inline-block material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  chat_bubble
                </span>
                <span>Ask Saathi</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Frosted-Glass Live Risk Cards (SAFETY EXCEPTION: Always instant, never animated) */}
      <section id="featured" className="relative z-20 max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop -mt-8 lg:-mt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm md:gap-gutter-lg">
          {/* Heat Card */}
          <article className="bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md shadow-lg flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <RiskBadge level="high" label="High • Heat" />
              <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                Demo
              </span>
            </div>
            <h2 className="font-title text-title-md lg:text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Afternoon heat advisory
            </h2>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                42°C • 09:42 IST
              </span>
              <Link to="/alerts" className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline">
                View plan →
              </Link>
            </div>
          </article>

          {/* Rain & Cooling Cards */}
          <article className="bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md shadow-lg flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <RiskBadge level="caution" label="Caution • Rain" />
              <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                Demo
              </span>
            </div>
            <h2 className="font-title text-title-md lg:text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Riverbank rain watch
            </h2>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                17:00 • Ward 4
              </span>
              <Link to="/map" className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline">
                Open map →
              </Link>
            </div>
          </article>

          <article className="bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md shadow-lg flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <RiskBadge level="safe" label="Safe • Cooling" />
              <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                Demo
              </span>
            </div>
            <h2 className="font-title text-title-md lg:text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Lokmanya Hall shelter
            </h2>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                450 m • Open 21:00
              </span>
              <Link to="/safe-places" className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline">
                Directions →
              </Link>
            </div>
          </article>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg lg:py-section flex flex-col gap-gutter-xl lg:gap-section">
        {/* Story Band: Same sun. Different risk. */}
        <section className="relative bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-sm">
          <WeatherParticleCanvas variant="heat" className="opacity-35" />
          <div className="lg:col-span-7 overflow-hidden">
            <img
              ref={storyImgRef}
              src="/images/home_desktop/image_2.png"
              width={1600}
              height={900}
              loading="lazy"
              alt="Split illustration comparing an air-conditioned office worker and an outdoor labourer working under the same hot sun."
              className="w-full h-48 lg:h-80 object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-sm relative z-10 gs-reveal-line">
            <EyebrowHeading
              eyebrow="WHY IT MATTERS"
              title={
                <>
                  Same sun. <span className="font-serif italic text-light-primary dark:text-dark-primary">Different</span> risk.
                </>
              }
            />
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Outdoor workers, children, and elders feel extreme heat first. SurakshaSetu tells them when to rest, hydrate, and find shade.
            </p>
          </div>
        </section>

        {/* Four Risks We Watch — Pinned Horizontal Slider on Desktop, Snap Strip on Mobile */}
        <section ref={risksPinRef} className="flex flex-col gap-gutter-md lg:gap-gutter-lg overflow-hidden">
          <div className="flex items-center justify-between gap-gutter-md gs-reveal-line">
            <EyebrowHeading
              eyebrow="HAZARD WATCH"
              title={
                <>
                  Four risks we <span className="font-serif italic text-light-primary dark:text-dark-primary">watch</span>
                </>
              }
            />
            <Link
              to="/alerts"
              className="inline-flex items-center gap-1 min-h-[48px] px-4 font-label text-label-md text-light-primary dark:text-dark-primary shrink-0"
            >
              <span>View all alerts</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div
            ref={risksTrackRef}
            className="flex lg:flex-nowrap overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 lg:gap-gutter-lg pb-2"
          >
            {FOUR_RISKS.map((risk) => (
              <Link
                key={risk.title}
                to="/alerts"
                className="group snap-start shrink-0 w-44 sm:w-56 lg:w-[320px] bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-card-expand shadow-sm"
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-light-surface-container dark:bg-dark-surface-container">
                  <img
                    src={risk.img}
                    width={391}
                    height={646}
                    loading="lazy"
                    alt={risk.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-expand"
                  />
                  <WeatherParticleCanvas variant={risk.particle} className="opacity-30" />
                </div>
                <div className="p-3 lg:p-gutter-md flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      <span className="lg:hidden">{risk.mobileTitle}</span>
                      <span className="hidden lg:inline">{risk.title}</span>
                    </span>
                    <RiskBadge level={risk.level} label={risk.badge} />
                  </div>
                  <p className="hidden lg:block font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {risk.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* From Data to Action (3 Steps + Scroll-Drawn SVG Path) */}
        <section className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-center justify-between gap-4 gs-reveal-line">
            <EyebrowHeading
              eyebrow="HOW IT WORKS"
              title={
                <>
                  From data to <span className="font-serif italic text-light-primary dark:text-dark-primary">action</span>
                </>
              }
            />
            <LottieIcon className="w-8 h-8 shrink-0" />
          </div>

          <DataToActionSVG />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm md:gap-gutter-lg">
            {STEPS.map((step) => (
              <article
                key={step.num}
                className="gs-step-card bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex md:flex-col items-center md:items-stretch gap-3 md:gap-0 p-3 md:p-0 shadow-sm"
              >
                <img
                  src={step.img}
                  width={540}
                  height={440}
                  loading="lazy"
                  alt={step.alt}
                  className="w-24 h-20 md:w-full md:h-52 object-cover rounded-lg md:rounded-none shrink-0"
                />
                <div className="md:p-gutter-md flex flex-col gap-1 md:gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-full font-mono text-mono-md flex items-center justify-center shrink-0 ${step.badgeBg}`}
                    >
                      {step.num}
                    </span>
                    <h3 className="font-title text-title-md lg:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {step.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {step.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Who Is It For (4 Role Cards with Stacking Scroll Reveal) */}
        <section ref={rolesSectionRef} className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="gs-reveal-line">
            <EyebrowHeading
              eyebrow="WHO USES SURAKSHASETU"
              title={
                <>
                  Built for every <span className="font-serif italic text-light-primary dark:text-dark-primary">role</span>
                </>
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg">
            {ROLES.map((role) => (
              <article
                key={role.name}
                className="gs-role-card bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1 transition-transform duration-card-expand"
              >
                <div className="p-gutter-md flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {role.icon}
                      </span>
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {role.name}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {role.desc}
                  </p>
                </div>

                <img
                  src={role.img}
                  width={330}
                  height={184}
                  loading="lazy"
                  alt={role.alt}
                  className="w-full h-36 object-cover"
                />

                <div className="p-gutter-md flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {role.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={role.to}
                    aria-label={role.aria}
                    className="shrink-0 w-12 h-12 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary inline-flex items-center justify-center hover:opacity-90 transition-opacity duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Meet Saathi Strip */}
        <section className="gs-reveal-line bg-light-primary-container dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md lg:p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <img
              src="/images/home_desktop/image_10.png"
              width={96}
              height={126}
              loading="lazy"
              alt="Saathi mascot waving hello"
              className="w-16 lg:w-20 h-auto shrink-0"
            />
            <div>
              <h2 className="font-title text-title-md lg:text-title-lg text-light-on-primary-container dark:text-dark-on-surface">
                Meet Saathi, your safety companion
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Ask Saathi for plain-language heat, flood, and shelter guidance in English, Hindi, or Marathi.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setWelcomeOpen(true)}
              className="min-h-[48px] px-5 py-2.5 rounded-full bg-light-surface dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer hover:border-light-primary transition-colors duration-state-change"
            >
              Welcome tour
            </button>
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-95 transition-opacity duration-state-change"
            >
              <span>Ask Saathi</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>
      </main>

      <WelcomeTourModal open={welcomeOpen} onClose={() => setWelcomeOpen(false)} />
    </div>
  );
}
