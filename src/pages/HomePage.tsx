import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Building2, Compass, GraduationCap, MessageSquare, ShieldAlert, Users } from 'lucide-react';
import { RiskBadge } from '../components/ui/RiskBadge';
import { EyebrowHeading } from '../components/ui/EyebrowHeading';
import { DataToActionSVG } from '../components/fx/DataToActionSVG';
import { LottieIcon } from '../components/fx/LottieIcon';
import { WelcomeTourModal } from '../components/domain/WelcomeTourModal';
import { useTheme } from '../context/ThemeContext';
import { useIsMobile, useReducedMotionPref } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

const HeroShaderCanvas = lazy(() => import('../components/fx/HeroShaderCanvas'));

const LIVE_LEDGER = [
  {
    level: 'high' as const,
    badge: 'High • Heat',
    title: 'Afternoon heat advisory',
    metric: '42°C • 09:42 IST',
    linkLabel: 'View plan',
    to: '/alerts',
  },
  {
    level: 'caution' as const,
    badge: 'Caution • Rain',
    title: 'Riverbank rain watch',
    metric: '17:00 • Ward 4',
    linkLabel: 'Open map',
    to: '/map',
  },
  {
    level: 'safe' as const,
    badge: 'Safe • Cooling',
    title: 'Lokmanya Hall shelter',
    metric: '450 m • Open 21:00',
    linkLabel: 'Directions',
    to: '/safe-places',
  },
];

const FOUR_RISKS = [
  {
    title: 'Heatwave',
    mobileTitle: 'Heat',
    img: '/images/home_desktop/embedded_1.png',
    level: 'high' as const,
    badge: 'High',
    desc: 'Afternoon highs reaching 42°C across Ward 4.',
  },
  {
    title: 'Flash Flood',
    mobileTitle: 'Flood',
    img: '/images/home_desktop/embedded_2.png',
    level: 'caution' as const,
    badge: 'Caution',
    desc: 'Evening riverbank rain watch from 17:00 IST.',
  },
  {
    title: 'Air Quality',
    mobileTitle: 'Air',
    img: '/images/home_desktop/embedded_3.png',
    level: 'caution' as const,
    badge: 'Moderate',
    desc: 'Moderate dust & particulate levels near main roads.',
  },
  {
    title: 'Drought',
    mobileTitle: 'Drought',
    img: '/images/home_desktop/image_3.png',
    level: 'safe' as const,
    badge: 'Safe',
    desc: 'Ward 4 reservoir & tanker schedule operating normally.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'We check',
    desc: 'Weather stations, river gauges, and verified citizen reports monitor local conditions early.',
    img: '/images/home_desktop/image_4.png',
    alt: 'Weather station and Saathi checking local temperature, rain, river level, and air sensors.',
    accent: 'text-light-primary dark:text-dark-primary',
  },
  {
    num: '02',
    title: 'AI suggests',
    desc: 'Saathi drafts plain-language safety steps and nearest cooling or shelter options.',
    img: '/images/home_desktop/image_5.png',
    alt: 'AI assistant suggesting practical three-step safety actions with a confidence score.',
    accent: 'text-light-primary dark:text-dark-primary',
  },
  {
    num: '03',
    title: 'A person approves',
    desc: 'A human ward coordinator reviews and signs off before any alert reaches your phone.',
    img: '/images/home_desktop/image_6.png',
    alt: 'Human ward coordinator reviewing and approving the alert before sending.',
    accent: 'text-risk-safe',
  },
];

const ROLES = [
  {
    name: 'Citizen',
    Icon: Users,
    desc: 'Get local alerts, nearest cooling shelters, and protect your family.',
    img: '/images/home_desktop/embedded_4.png',
    alt: 'Citizen checking local alerts on phone.',
    tags: ['Alerts', 'Local risk', 'Tips'],
    to: '/alerts',
  },
  {
    name: 'Planner',
    Icon: Building2,
    desc: 'Monitor ward heat islands and rainfall patterns with live data.',
    img: '/images/home_desktop/image_7.png',
    alt: 'Urban planner reviewing ward climate maps on a laptop.',
    tags: ['Dashboards', 'Maps', 'Reports'],
    to: '/map',
  },
  {
    name: 'Responder',
    Icon: ShieldAlert,
    desc: 'Coordinate rescues, verify drains, and manage shelters in real time.',
    img: '/images/home_desktop/image_8.png',
    alt: 'Emergency responder coordinating a river flood rescue.',
    tags: ['Live SOS', 'Incidents', 'Dispatch'],
    to: '/sos',
  },
  {
    name: 'Researcher',
    Icon: GraduationCap,
    desc: 'Explore open climate logs, thresholds, and historical ward trends.',
    img: '/images/home_desktop/image_9.png',
    alt: 'Researcher studying climate trends and sensor charts.',
    tags: ['Open data', 'Trends', 'Export'],
    to: '/about',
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
      if (!isMobile && heroBgRef.current && heroTextRef.current) {
        gsap.to(heroBgRef.current, {
          y: 44,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to(heroTextRef.current, {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.gs-reveal-line').forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      if (storyImgRef.current) {
        gsap.from(storyImgRef.current, {
          scale: 1.08,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: storyImgRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      if (!isMobile && risksPinRef.current && risksTrackRef.current) {
        const track = risksTrackRef.current;
        const scrollDist = Math.max(0, track.scrollWidth - risksPinRef.current.clientWidth + 48);
        if (scrollDist > 40) {
          gsap.to(track, {
            x: -scrollDist,
            ease: 'none',
            scrollTrigger: {
              trigger: risksPinRef.current,
              start: 'top 14%',
              end: () => `+=${scrollDist + 200}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }
      }

      if (rolesSectionRef.current) {
        const cards = rolesSectionRef.current.querySelectorAll('.gs-role-card');
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          stagger: 0.08,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: rolesSectionRef.current,
            start: 'top 84%',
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
        className="relative overflow-hidden h-[clamp(300px,50svh,400px)] lg:h-auto lg:min-h-[min(80vh,720px)] flex flex-col justify-between"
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
            className="w-full h-full object-cover object-[50%_72%] lg:object-[50%_65%]"
          />
        </picture>

        {!isMobile && !reducedMotion && (
          <Suspense fallback={null}>
            <HeroShaderCanvas />
          </Suspense>
        )}

        <div className="hero-scrim absolute inset-0 bg-dusk-deep/75 lg:bg-gradient-to-r lg:from-dusk-deep/90 lg:via-dusk-deep/65 lg:to-dusk-deep/35 pointer-events-none z-[2]" />

        <div
          ref={heroTextRef}
          className="relative z-10 max-w-7xl w-full mx-auto px-page-margin md:px-page-margin-desktop pt-gutter-md lg:pt-gutter-xl pb-10 lg:pb-20"
        >
          <div className="max-w-2xl flex flex-col gap-2.5 lg:gap-gutter-md">
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-0.5 bg-white" />
              <span className="font-mono text-label-sm uppercase tracking-eyebrow text-white/95">
                WARD 4 • PUNE DEMO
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

            <div className="flex flex-wrap items-center gap-2.5 lg:gap-3 pt-1">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 min-h-[48px] px-5 lg:px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md lg:text-label-lg shadow-md hover:opacity-95 transition-opacity duration-state-change"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Check my area</span>
              </a>
              <Link
                to="/assistant"
                className="inline-flex items-center gap-2 min-h-[48px] px-4 lg:px-6 py-2.5 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md lg:text-label-lg shadow-sm hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <MessageSquare className="w-4 h-4 text-light-primary" aria-hidden="true" />
                <span>Ask Saathi</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Instant Live Risk Ledger (SAFETY EXCEPTION: Always visible, zero animation) */}
      <section
        id="featured"
        className="relative z-20 max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop -mt-6 lg:-mt-10"
      >
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl shadow-md grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant dark:divide-dark-outline-variant overflow-hidden">
          {LIVE_LEDGER.map((item) => (
            <article key={item.title} className="p-4 lg:p-5 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <RiskBadge level={item.level} label={item.badge} />
                <span className="px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-[11px]">
                  Demo
                </span>
              </div>
              <h2 className="font-title text-title-md lg:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {item.title}
              </h2>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <span className="font-mono text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                  {item.metric}
                </span>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 font-label text-label-sm lg:text-label-md text-light-primary dark:text-dark-primary whitespace-nowrap hover:underline"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg lg:py-section flex flex-col gap-gutter-xl lg:gap-section">
        {/* Field Note Story Band */}
        <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 overflow-hidden">
            <img
              ref={storyImgRef}
              src="/images/home_desktop/image_2.png"
              width={1600}
              height={900}
              loading="lazy"
              alt="Split illustration comparing an air-conditioned office worker and an outdoor labourer working under the same hot sun."
              className="w-full h-52 lg:h-full lg:min-h-[300px] object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-4 bg-light-surface-container/60 dark:bg-dark-surface-container/40 border-t lg:border-t-0 lg:border-l border-light-outline-variant dark:border-dark-outline-variant gs-reveal-line">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                FIELD NOTE 01 • HEAT EXPOSURE
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Same sun. <span className="font-serif italic text-light-primary dark:text-dark-primary">Different</span> risk.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Outdoor workers, children, and elders feel extreme heat first. SurakshaSetu tells them when to rest, hydrate, and find shade.
              </p>
            </div>
            <Link
              to="/map"
              className="self-start inline-flex items-center gap-1.5 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
            >
              <span>Check Ward 4 heat exposure</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Four Risks We Watch — Pinned Horizontal Slider on Desktop */}
        <section ref={risksPinRef} className="flex flex-col gap-gutter-md lg:gap-gutter-lg overflow-hidden">
          <div className="flex items-end justify-between gap-gutter-md gs-reveal-line">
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
              className="inline-flex items-center gap-1 min-h-[44px] px-3 font-label text-label-md text-light-primary dark:text-dark-primary shrink-0 hover:underline"
            >
              <span>View all alerts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
                className="group snap-start shrink-0 w-44 sm:w-56 lg:w-[310px] bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-card-expand"
              >
                <div className="aspect-[2/3] overflow-hidden bg-light-surface-container dark:bg-dark-surface-container">
                  <img
                    src={risk.img}
                    width={391}
                    height={646}
                    loading="lazy"
                    alt={risk.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-expand"
                  />
                </div>
                <div className="p-3 lg:p-4 flex flex-col gap-1.5 border-t border-light-outline-variant dark:border-dark-outline-variant">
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

        {/* From Data to Action (Editorial Numbered Ledger) */}
        <section className="flex flex-col gap-gutter-md">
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

          <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant dark:divide-dark-outline-variant overflow-hidden">
            {STEPS.map((step) => (
              <article key={step.num} className="p-4 lg:p-5 flex md:flex-col gap-4 items-center md:items-stretch">
                <img
                  src={step.img}
                  width={540}
                  height={440}
                  loading="lazy"
                  alt={step.alt}
                  className="w-24 h-20 md:w-full md:h-44 object-cover rounded-lg shrink-0"
                />
                <div className="flex flex-col gap-1">
                  <span className={`font-mono text-label-sm font-bold ${step.accent}`}>
                    STEP {step.num}
                  </span>
                  <h3 className="font-title text-title-md lg:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {step.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Built for Every Role (Asymmetric 2x2 Architectural Grid) */}
        <section ref={rolesSectionRef} className="flex flex-col gap-gutter-md">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ROLES.map(({ name, Icon, desc, img, alt, tags, to }) => (
              <article
                key={name}
                className="gs-role-card bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
              >
                <div className="sm:col-span-5 bg-light-surface-container dark:bg-dark-surface-container">
                  <img
                    src={img}
                    width={330}
                    height={184}
                    loading="lazy"
                    alt={alt}
                    className="w-full h-40 sm:h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-4 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                      <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {name}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-[11px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={to}
                      aria-label={`Open ${name} view`}
                      className="shrink-0 w-10 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary inline-flex items-center justify-center hover:opacity-90"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Meet Saathi Strip */}
        <section className="gs-reveal-line bg-light-surface-container dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md lg:p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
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
              <h2 className="font-title text-title-md lg:text-title-lg text-light-on-surface dark:text-dark-on-surface">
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
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <WelcomeTourModal open={welcomeOpen} onClose={() => setWelcomeOpen(false)} />
    </div>
  );
}
