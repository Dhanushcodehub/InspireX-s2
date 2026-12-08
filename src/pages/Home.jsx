import React from 'react';
import Link from 'next/link';
import BrainNetwork from '../components/BrainNetwork';
import InspireVideo from '../components/InspireVideo';
import '../index.css';

const SCHEDULE_ITEMS = [
  {
    index: '01 / 07',
    time: '08:00 AM',
    title: 'Registration & Check-in',
    desc: 'Badge pickup, welcome kits, seating.',
    side: 'top',
    accent: 'cyan',
  },
  {
    index: '02 / 07',
    time: '09:00 AM',
    title: 'Opening Ceremony',
    desc: 'Welcome address from Connect Club leadership.',
    side: 'bottom',
    accent: 'cobalt',
  },
  {
    index: '03 / 07',
    time: '09:30 AM',
    title: 'Keynote Session I',
    desc: 'Opening talk from a confirmed speaker.',
    side: 'top',
    accent: 'cyan',
  },
  {
    index: '04 / 07',
    time: '11:00 AM',
    title: 'Fireside Chat',
    desc: 'Open Q&A, moderated conversation.',
    side: 'bottom',
    accent: 'cobalt',
  },
  {
    index: '05 / 07',
    time: '01:00 PM',
    title: 'Networking Lunch',
    desc: 'Informal mixing between attendees and speakers.',
    side: 'top',
    accent: 'cyan',
  },
  {
    index: '06 / 07',
    time: '02:30 PM',
    title: 'Keynote Session II',
    desc: 'Afternoon headline talk.',
    side: 'bottom',
    accent: 'cobalt',
  },
  {
    index: '07 / 07',
    time: '04:30 PM',
    title: 'Closing & Group Photo',
    desc: 'Wrap-up remarks and the official InspireX S2 photo.',
    side: 'top',
    accent: 'cyan',
  },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero ix-stack-sec" id="home">
        <div className="hero-sticky">
          <canvas id="heroCanvas"></canvas>
          <div className="hero-space-nebula" aria-hidden="true"></div>
          <div className="hero-planets" aria-hidden="true">
            <div className="hero-planet hero-planet-1" id="heroPlanet1">
              <div className="planet-body"></div>
            </div>
            <div className="hero-planet hero-planet-2" id="heroPlanet2">
              <div className="planet-ring planet-ring--back"></div>
              <div className="planet-body"></div>
              <div className="planet-ring planet-ring--front"></div>
            </div>
            <div className="hero-planet hero-planet-3" id="heroPlanet3">
              <div className="planet-body"></div>
            </div>
          </div>
          <div className="hero-vignette"></div>
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>

          {/* Centered title — stays visible while Earth rises into center */}
          <div className="wrap hero-center-content" id="heroContentWrap">
            <div className="hero-content">
              <div className="hero-eyebrow-row">
                <span className="hero-presents">Connect Club Presents</span>
              </div>
              <div className="hero-title-lockup">
                <h1>
                  <div className="line hero-wordmark-line">
                    <span className="hero-wordmark-span">
                      <img src="/inspirex-wordmark.png" alt="InspireX" className="hero-wordmark-img" />
                    </span>
                  </div>
                </h1>
                <span className="hero-season-corner" aria-label="Season 2">
                  Season <b>2</b>
                </span>
              </div>
              <p className="hero-subhead">The Builder &amp; Creator Summit</p>

              {/* Revealed progressively as the user scrolls down and the 3D Earth rises */}
              <div className="hero-scroll-details" id="heroScrollDetails">
                <p className="hero-tagline">
                  Join us for a full day of founders, creators, and honest conversations at Vardhaman College.
                </p>
                <div className="hero-highlight">
                  <span className="hero-sq" aria-hidden="true"></span>
                  
                  <span>Open to all colleges, branches &amp; builders.</span>
                </div>

                <div className="hero-meta-grid">
                  <div className="hero-meta-pill">
                    <span className="hero-meta-icon" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="5" width="18" height="16" rx="2"/>
                        <path d="M3 10h18M8 3v4M16 3v4"/>
                      </svg>
                    </span>
                    <div className="hero-meta-copy">
                      <span className="hero-meta-kicker">Date</span>
                      <span className="hero-meta-val">14 March 2027</span>
                    </div>
                  </div>
                  <div className="hero-meta-pill hero-meta-pill--accent">
                    <span className="hero-meta-icon hero-meta-icon--cyan" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C8 2 5 5.5 5 9.5 5 15 12 22 12 22s7-7 7-12.5C19 5.5 16 2 12 2z"/>
                        <circle cx="12" cy="9.5" r="2.5"/>
                      </svg>
                    </span>
                    <div className="hero-meta-copy">
                      <span className="hero-meta-kicker">Venue</span>
                      <span className="hero-meta-val">Vardhaman College, Hyd</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scroll-triggered CTA in the middle of the hero, docking beneath navbar when scrolled past */}
              <div className="hero-scroll-cta-wrap" id="heroScrollCtaWrap">
                <Link href="/register" className="nav-cta hero-scroll-cta" id="heroRegisterBtn">
                  Register Now
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Earth stage — peeks as glowing horizon at bottom, rises to full center sphere on scroll */}
          <div className="hero-globe-anchor" id="heroGlobeAnchor">
            <div className="earth-edge-glow" aria-hidden="true"></div>
            <div className="earth-rim-flare" id="earthRimFlare" aria-hidden="true"></div>
            
            <div className="ambient-plasma"></div>
            <div id="earth-canvas-container"></div>
          </div>

          <div className="hero-countdown-bar countdown" aria-label="Countdown to InspireX Season 2">
            <div className="hero-cd-intro">
              <span>The summit<br />begins in</span>
            </div>
            <div className="hero-cd-cell">
              <div className="hero-cd-lbl"><span className="hero-sq hero-sq--sm" aria-hidden="true"></span>Days</div>
              <div className="hero-cd-num num" id="cdDays">00</div>
            </div>
            <div className="hero-cd-cell">
              <div className="hero-cd-lbl"><span className="hero-sq hero-sq--sm" aria-hidden="true"></span>Hours</div>
              <div className="hero-cd-num num" id="cdHrs">00</div>
            </div>
            <div className="hero-cd-cell">
              <div className="hero-cd-lbl"><span className="hero-sq hero-sq--sm" aria-hidden="true"></span>Mins</div>
              <div className="hero-cd-num num" id="cdMins">00</div>
            </div>
            <div className="hero-cd-cell hero-cd-cell--active">
              <div className="hero-cd-lbl"><span className="hero-sq hero-sq--sm hero-sq--cyan" aria-hidden="true"></span>Secs</div>
              <div className="hero-cd-num num" id="cdSecs">00</div>
            </div>
          </div>

          <div className="scroll-cue">
            <div className="stick"></div>SCROLL
          </div>
        </div>
      </section>

      {/* ============ BRAIN NETWORK ============ */}
      <BrainNetwork />

      {/* ============ ABOUT ============ */}
      <section className="about ix-stack-sec ix-sticky-card" id="about">
        <div className="about-club-logo-wrap" aria-hidden="true">
          <img src="/connectclub-logo.png" id="aboutClubLogo" className="about-club-logo" alt="" />
        </div>
        <div className="wrap about-grid">
          <div className="reveal">
            <div className="eyebrow">The Idea</div>
            <p className="manifesto-quote">
              Season one asked students to look up.
              <em> Season two asks them to build something with what they saw.</em>
            </p>
            <p className="manifesto-body">
              InspireX is Connect Club's flagship speaker series — a single day where founders, creators, and people who've taken the harder, less-charted path sit across from students and talk honestly about how they got there. No stage-only distance. Real Q&amp;A, real conversations, and a room full of people figuring out their next move.
            </p>

            <div className="about-cta">
              <Link href="/register" className="about-register-btn">
                <span className="about-btn-bg" />
                <span className="about-btn-shine" />
                <span className="about-btn-content">
                  Register Now
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </span>
              </Link>
              <span className="about-cta-note">100/- · Limited seats</span>
            </div>
          </div>
          <div className="reveal">
            <InspireVideo />
          </div>
        </div>
      </section>

      {/* ============ SPEAKERS ============ */}
      <section className="speakers ix-stack-sec" id="speakers">
        <div className="speakers-sticky" id="speakersSticky">
          {/* Connect Club emblem backdrop rotating clockwise on scroll */}
          <div className="speakers-dial-bg" aria-hidden="true">
            <img src="/connectclub-logo.png" id="speakersClubLogo" className="speakers-club-logo" alt="" />
            <div className="speakers-dial-core"></div>
          </div>

          <div className="wrap speakers-sticky-inner">
            <div className="speakers-top-bar">
              <div>
                <div className="eyebrow">The Lineup</div>
                <h2>Who's Talking</h2>
              </div>
              <p className="section-sub speakers-intro-sub" id="speakersIntroSub">
                A mix of founders, creators and specialists — three confirmed, three still being locked in.
              </p>
              <div className="speakers-progress-pill" id="speakersProgressPill">
                <span id="speakersActiveNum">01</span> / 06
              </div>
            </div>

            <div className="speakers-stage" id="speakersStage">
              {/* Hidden original 3x2 grid slots used as exact reference geometry at scroll=0 */}
              <div className="speaker-grid speakers-grid-ghost" id="speakersGridGhost" aria-hidden="true">
                <div className="speaker-slot"></div>
                <div className="speaker-slot"></div>
                <div className="speaker-slot"></div>
                <div className="speaker-slot"></div>
                <div className="speaker-slot"></div>
                <div className="speaker-slot"></div>
              </div>
              {/* 3D Stacked / Alternating Speaker Cards */}
              <div className="speakers-cards-layer" id="speakersCardsLayer">
                <div className="speaker-card speaker-deck-card" data-speaker-idx="0">
                  <div className="speaker-bg-text">SWAROOP SWAROOP SWAROOP SWAROOP SWAROOP SWAROOP SWAROOP SWAROOP</div>
                  <img src="speaker1-removebg-preview.png" className="speaker-img" alt="Swaroop" />
                  <div className="speaker-info">
                    <h3>Swaroop</h3>
                    <div className="speaker-role">Keynote · Founder &amp; CEO</div>
                  </div>
                </div>

                <div className="speaker-card speaker-deck-card" data-speaker-idx="1">
                  <div className="speaker-bg-text">NIHAR NIHAR NIHAR NIHAR NIHAR NIHAR NIHAR NIHAR NIHAR NIHAR NIHAR</div>
                  <img src="speaker2-removebg-preview.png" className="speaker-img" alt="Nihar" />
                  <div className="speaker-info">
                    <h3>Nihar</h3>
                    <div className="speaker-role">Innovation Leader</div>
                  </div>
                </div>

                <div className="speaker-card speaker-deck-card" data-speaker-idx="2">
                  <div className="speaker-bg-text">GUEST GUEST GUEST GUEST GUEST GUEST GUEST GUEST GUEST GUEST</div>
                  <img src="speaker1-removebg-preview.png" className="speaker-img" alt="Mystery Guest" />
                  <div className="speaker-info">
                    <h3>Mystery Guest</h3>
                    <div className="speaker-role">Author &amp; Podcaster</div>
                  </div>
                </div>

                <div className="speaker-card locked speaker-deck-card" data-speaker-idx="3">
                  <div className="lock-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="10" width="16" height="10" rx="2"/>
                      <path d="M8 10V7a4 4 0 018 0v3"/>
                    </svg>
                  </div>
                  <h3>Mystery Speaker</h3>
                  <p>Reveal dropping soon</p>
                </div>

                <div className="speaker-card locked speaker-deck-card" data-speaker-idx="4">
                  <div className="lock-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="10" width="16" height="10" rx="2"/>
                      <path d="M8 10V7a4 4 0 018 0v3"/>
                    </svg>
                  </div>
                  <h3>Mystery Speaker</h3>
                  <p>Reveal dropping soon</p>
                </div>

                <div className="speaker-card locked speaker-deck-card" data-speaker-idx="5">
                  <div className="lock-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="10" width="16" height="10" rx="2"/>
                      <path d="M8 10V7a4 4 0 018 0v3"/>
                    </svg>
                  </div>
                  <h3>Mystery Speaker</h3>
                  <p>Reveal dropping soon</p>
                </div>
              </div>

              {/* Opposite-Side Rising/Exiting Content Details */}
              <div className="speakers-details-layer" id="speakersDetailsLayer">
                <div className="speaker-detail-pane" data-detail-idx="0" data-side="right">
                  <span className="speaker-detail-count">Speaker 1 of 6</span>
                  <h3>Swaroop</h3>
                  <div className="speaker-detail-role">Keynote · Founder &amp; CEO</div>
                  <p>Building from zero to one — candid lessons on product conviction, early pivots, and turning late-night prototypes into enduring companies.</p>
                  <Link href="/register" className="speaker-detail-link">Reserve a Seat →</Link>
                </div>

                <div className="speaker-detail-pane" data-detail-idx="1" data-side="left">
                  <span className="speaker-detail-count">Speaker 2 of 6</span>
                  <h3>Nihar</h3>
                  <div className="speaker-detail-role">Innovation Leader</div>
                  <p>Engineering-first thinking at scale — how systems mindset, curiosity, and rapid experimentation unlock breakthroughs across AI and modern tech.</p>
                  <Link href="/register" className="speaker-detail-link">Reserve a Seat →</Link>
                </div>

                <div className="speaker-detail-pane" data-detail-idx="2" data-side="right">
                  <span className="speaker-detail-count">Speaker 3 of 6</span>
                  <h3>Mystery Guest</h3>
                  <div className="speaker-detail-role">Author &amp; Podcaster</div>
                  <p>Stories from behind the mic — navigating creative risk, unconventional career paths, and crafting ideas that travel far beyond campus walls.</p>
                  <Link href="/register" className="speaker-detail-link">Reserve a Seat →</Link>
                </div>

                <div className="speaker-detail-pane" data-detail-idx="3" data-side="left">
                  <span className="speaker-detail-count">Speaker 4 of 6</span>
                  <h3>Mystery Speaker</h3>
                  <div className="speaker-detail-role">Confirmed · Reveal Soon</div>
                  <p>A specialist pushing boundaries in design, product, or deep tech — full keynote profile and session topic dropping shortly.</p>
                  <Link href="/register" className="speaker-detail-link">Get Notified →</Link>
                </div>

                <div className="speaker-detail-pane" data-detail-idx="4" data-side="right">
                  <span className="speaker-detail-count">Speaker 5 of 6</span>
                  <h3>Mystery Speaker</h3>
                  <div className="speaker-detail-role">Confirmed · Reveal Soon</div>
                  <p>Another builder taking the InspireX Season 2 stage for unscripted conversation and live student Q&amp;A. Reveal unlocking soon.</p>
                  <Link href="/register" className="speaker-detail-link">Get Notified →</Link>
                </div>

                <div className="speaker-detail-pane" data-detail-idx="5" data-side="left">
                  <span className="speaker-detail-count">Speaker 6 of 6</span>
                  <h3>Mystery Speaker</h3>
                  <div className="speaker-detail-role">Closing Keynote · Reveal Soon</div>
                  <p>Closing out Season 2 with bold perspective on what comes next — full speaker announcement coming soon.</p>
                  <Link href="/register" className="speaker-detail-link">Secure Your Pass →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SCHEDULE ============ */}
      <section className="schedule ix-stack-sec" id="schedule">
        <div className="schedule-sticky" id="scheduleSticky">
          <div className="wrap schedule-inner">
            <div className="schedule-kicker">04 &mdash; EVENT TIMELINE</div>

            <div className="schedule-stage">
              <div className="schedule-rail-intro">
                <h2>
                  THE RUN
                  <br />
                  OF SHOW<span>.</span>
                </h2>
                <div className="schedule-meta-line">
                  14 MAR 2027 &middot; 08:00 AM &ndash; 05:30 PM &middot; VCE
                </div>
                <p className="schedule-rail-desc">
                  Seven sessions across one day. Keep scrolling — the track travels, the rule draws, and each milestone lands as it comes into view.
                </p>
              </div>

              <div className="schedule-track-viewport" id="scheduleTrackViewport">
                <div className="schedule-track" id="scheduleTrack">
                  <div className="schedule-rule" aria-hidden="true">
                    <div className="schedule-rule-fill" id="scheduleRuleFill"></div>
                  </div>

                  {SCHEDULE_ITEMS.map((item) => (
                    <article
                      key={item.index}
                      className={`sch-milestone sch-milestone--${item.side} sch-milestone--${item.accent}`}
                    >
                      <span className="sch-dot" aria-hidden="true"></span>
                      <span className="sch-stem" aria-hidden="true"></span>
                      <div className="sch-card">
                        <div className="sch-time">{item.time}</div>
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                        <div className="sch-index">{item.index}</div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ REGISTER CTA ============ */}
      <section className="reg-cta ix-stack-sec" id="register">
        <div className="reg-cta-sticky" id="regCtaSticky">
          {/* Scroll-driven top-middle expanding color spread + luminous pulse ring */}
          <div className="reg-outer-spread-stage" aria-hidden="true">
            <div className="reg-spread-fill" id="regSpreadFill"></div>
            <div className="reg-expand-ring" id="regExpandRing"></div>
            <div className="reg-center-hub" id="regCenterHub">
              <img src="/connectclub-logo.png" alt="" />
            </div>
          </div>

          <div className="reg-bg-clock-watermark" id="regBgClockWatermark" aria-hidden="true">00-00-0000</div>

          <div className="wrap">
            <div className="reveal">
              <div className="reg-ticket-wrap">
                <div className="reg-ticket" role="region" aria-label="InspireX Season 2 Event Pass">
                  {/* Animated gradient + anticlockwise Connect Club logo background inside the ticket */}
                  <div className="reg-bg-stage" aria-hidden="true">
                    <img
                      src="/connectclub-logo.png"
                      alt=""
                      className="reg-expand-circle"
                      id="regExpandCircle"
                    />
                  </div>

                  <div className="reg-ticket-main">
                    {/* Left metadata column matching editorial ticket layout */}
                    <div className="reg-ticket-info">
                      <div className="reg-ticket-brand">
                        <img src="/connectclub-logo.png" alt="Connect Club" className="reg-ticket-club-mark" />
                        <span>CONNECT CLUB &bull; S02</span>
                      </div>

                      <div className="reg-ticket-schedule">
                        {/* Scroll-driven analog clock + rolling date counter settling on 14-03-2027 */}
                        <div className="reg-clock-bar" id="regClockBar" aria-label="Event date 14-03-2027">
                          <div className="reg-analog-clock" aria-hidden="true">
                            <svg viewBox="0 0 64 64" fill="none">
                              <circle cx="32" cy="32" r="28" stroke="#ffffff" strokeOpacity="0.38" strokeWidth="2" />
                              <circle cx="32" cy="32" r="22" stroke="#80f0ff" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 4" />
                              <line id="regClockHourHand" x1="32" y1="32" x2="32" y2="17" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
                              <line id="regClockMinHand" x1="32" y1="32" x2="32" y2="11" stroke="#80f0ff" strokeWidth="2" strokeLinecap="round" />
                              <circle cx="32" cy="32" r="3" fill="#ffffff" />
                            </svg>
                          </div>
                          <div className="reg-odometer" id="regOdometer">
                            <span className="reg-odo-digit" data-target="1" data-cycles="1"></span>
                            <span className="reg-odo-digit" data-target="4" data-cycles="2"></span>
                            <span className="reg-odo-sep">-</span>
                            <span className="reg-odo-digit" data-target="0" data-cycles="2"></span>
                            <span className="reg-odo-digit" data-target="3" data-cycles="3"></span>
                            <span className="reg-odo-sep">-</span>
                            <span className="reg-odo-digit" data-target="2" data-cycles="1"></span>
                            <span className="reg-odo-digit" data-target="0" data-cycles="2"></span>
                            <span className="reg-odo-digit" data-target="2" data-cycles="3"></span>
                            <span className="reg-odo-digit" data-target="7" data-cycles="4"></span>
                          </div>
                        </div>

                        <div className="reg-ticket-time">09:30 &ndash; 17:00 IST</div>

                        <div className="reg-ticket-venue">
                          <strong>VARDHAMAN COLLEGE</strong>
                          <span>SHAMSHABAD, HYDERABAD</span>
                          <span>OPEN TO ALL STUDENTS</span>
                        </div>
                      </div>

                      <div className="reg-ticket-meta-foot">
                        <span className="reg-ticket-badge">LIMITED PASSES</span>
                        <span className="reg-ticket-domain">connectclubvce.tech</span>
                      </div>
                    </div>

                    {/* Right focal stage with headline & CTA */}
                    <div className="reg-ticket-stage">
                      <div className="reg-ticket-copy">
                        <div className="reg-ticket-eyebrow">SECURE YOUR SPOT &bull; ADMIT ONE</div>
                        <h2>Ready to Join the <span>Movement?</span></h2>
                        <p>Takes under a minute. Get an instant confirmation with your entry pass — seats are limited.</p>
                        <Link href="/register" className="btn btn-primary reg-cta-action">
                          Register Now — It's 100/-
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Perforated tear divider aligned with top/bottom circular mask notches */}
                  <div className="reg-ticket-divider" aria-hidden="true">
                    <span className="reg-ticket-perf-line"></span>
                  </div>

                  {/* Right tear-off stub with vertical crisp white barcode */}
                  <div className="reg-ticket-stub" aria-hidden="true">
                    <div className="reg-ticket-barcode">
                      <svg viewBox="0 0 92 260" preserveAspectRatio="none">
                        <rect x="6" y="0" width="80" height="4" fill="#ffffff" />
                        <rect x="6" y="7" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="13" width="80" height="6" fill="#ffffff" />
                        <rect x="6" y="22" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="27" width="80" height="5" fill="#ffffff" />
                        <rect x="6" y="36" width="80" height="3" fill="#ffffff" />
                        <rect x="6" y="42" width="80" height="7" fill="#ffffff" />
                        <rect x="6" y="53" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="58" width="80" height="4" fill="#ffffff" />
                        <rect x="6" y="65" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="71" width="80" height="8" fill="#ffffff" />
                        <rect x="6" y="83" width="80" height="3" fill="#ffffff" />
                        <rect x="6" y="89" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="95" width="80" height="5" fill="#ffffff" />
                        <rect x="6" y="103" width="80" height="3" fill="#ffffff" />
                        <rect x="6" y="109" width="80" height="6" fill="#ffffff" />
                        <rect x="6" y="119" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="124" width="80" height="4" fill="#ffffff" />
                        <rect x="6" y="132" width="80" height="7" fill="#ffffff" />
                        <rect x="6" y="143" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="148" width="80" height="5" fill="#ffffff" />
                        <rect x="6" y="157" width="80" height="3" fill="#ffffff" />
                        <rect x="6" y="164" width="80" height="6" fill="#ffffff" />
                        <rect x="6" y="173" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="179" width="80" height="4" fill="#ffffff" />
                        <rect x="6" y="187" width="80" height="7" fill="#ffffff" />
                        <rect x="6" y="198" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="203" width="80" height="5" fill="#ffffff" />
                        <rect x="6" y="212" width="80" height="3" fill="#ffffff" />
                        <rect x="6" y="219" width="80" height="6" fill="#ffffff" />
                        <rect x="6" y="229" width="80" height="2" fill="#ffffff" />
                        <rect x="6" y="235" width="80" height="4" fill="#ffffff" />
                        <rect x="6" y="243" width="80" height="7" fill="#ffffff" />
                        <rect x="6" y="254" width="80" height="4" fill="#ffffff" />
                      </svg>
                    </div>
                    <span className="reg-ticket-serial">IX2 &bull; 140327</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section className="reviews ix-stack-sec ix-sticky-card" id="reviews">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <div className="eyebrow">Wall of Love</div>
              <h2 className="color-white">What People Say</h2>
            </div>
            <p className="section-sub">Hear from attendees and participants who have joined our previous editions.</p>
          </div>
          <div className="reviews-container reveal">
            <div className="reviews-grid" style={{ display: "contents" }}>
              {/* Column 1 */}
              <div className="review-col col-1">
                <div className="review-track">
                  <div className="review-card"><p>"Super fast and easy to join challenges with our college team. The sessions were well-structured and really helped me prepare for interviews."</p><div className="reviewer"><div className="reviewer-avatar">PN</div><div className="reviewer-info"><h4>Priya Nair</h4><span>Data Science Intern | IIT Delhi</span></div></div></div>
                  <div className="review-card"><p>"We used the platform for our 2024 tech fest and it made the registration process extremely easy. The team management features only required a 5 min setup."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#80AAFF,#0055FF)" }}>VP</div><div className="reviewer-info"><h4>Vikram Patel</h4><span>DevOps Engineer | BITS Goa</span></div></div></div>
                  <div className="review-card"><p>"The sessions helped me explore AI and web development challenges more effectively. It was a great way to build and organize my work in one place."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#00E5FF,#2EC4A0)" }}>SJ</div><div className="reviewer-info"><h4>Siddharth Joshi</h4><span>Frontend Developer | NIT Trichy</span></div></div></div>
                </div>
                <div className="review-track">
                  <div className="review-card"><p>"Super fast and easy to join challenges with our college team. The sessions were well-structured and really helped me prepare for interviews."</p><div className="reviewer"><div className="reviewer-avatar">PN</div><div className="reviewer-info"><h4>Priya Nair</h4><span>Data Science Intern | IIT Delhi</span></div></div></div>
                  <div className="review-card"><p>"We used the platform for our 2024 tech fest and it made the registration process extremely easy. The team management features only required a 5 min setup."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#80AAFF,#0055FF)" }}>VP</div><div className="reviewer-info"><h4>Vikram Patel</h4><span>DevOps Engineer | BITS Goa</span></div></div></div>
                  <div className="review-card"><p>"The sessions helped me explore AI and web development challenges more effectively. It was a great way to build and organize my work in one place."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#00E5FF,#2EC4A0)" }}>SJ</div><div className="reviewer-info"><h4>Siddharth Joshi</h4><span>Frontend Developer | NIT Trichy</span></div></div></div>
                </div>
              </div>
              {/* Column 2 */}
              <div className="review-col col-2">
                <div className="review-track">
                  <div className="review-card"><p>"Amazing and seamless experience registering for multiple hackathons! One profile for everything is a game changer."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#00E5FF,#2EC4A0)" }}>SG</div><div className="reviewer-info"><h4>Sneha Gupta</h4><span>ML Researcher | IIT Kanpur</span></div></div></div>
                  <div className="review-card"><p>"Using the 1-Click registration made it easier to handle participants for our hackathon. It saved time and made the onboarding process more streamlined."</p><div className="reviewer"><div className="reviewer-avatar">RM</div><div className="reviewer-info"><h4>Rajiv Menon</h4><span>Hackathon Organizer | VIT Vellore</span></div></div></div>
                  <div className="review-card"><p>"I encouraged my peers to use the platform for events and projects. It's simple to manage signups and track contributions across challenges."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#80AAFF,#0055FF)" }}>RA</div><div className="reviewer-info"><h4>Ritika Agarwal</h4><span>Student | Amrita University</span></div></div></div>
                </div>
                <div className="review-track">
                  <div className="review-card"><p>"Amazing and seamless experience registering for multiple hackathons! One profile for everything is a game changer."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#00E5FF,#2EC4A0)" }}>SG</div><div className="reviewer-info"><h4>Sneha Gupta</h4><span>ML Researcher | IIT Kanpur</span></div></div></div>
                  <div className="review-card"><p>"Using the 1-Click registration made it easier to handle participants for our hackathon. It saved time and made the onboarding process more streamlined."</p><div className="reviewer"><div className="reviewer-avatar">RM</div><div className="reviewer-info"><h4>Rajiv Menon</h4><span>Hackathon Organizer | VIT Vellore</span></div></div></div>
                  <div className="review-card"><p>"I encouraged my peers to use the platform for events and projects. It's simple to manage signups and track contributions across challenges."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#80AAFF,#0055FF)" }}>RA</div><div className="reviewer-info"><h4>Ritika Agarwal</h4><span>Student | Amrita University</span></div></div></div>
                </div>
              </div>
              {/* Column 3 */}
              <div className="review-col col-3">
                <div className="review-track">
                  <div className="review-card"><p>"Recommended this platform to our entire design club — onboarding was super easy, took less than 10 minutes to register the whole team."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#80AAFF,#0055FF)" }}>MI</div><div className="reviewer-info"><h4>Meera Iyer</h4><span>Product Design Lead | IIIT Bangalore</span></div></div></div>
                  <div className="review-card"><p>"Set up took literally 5 minutes. The platform is very intuitive and quick — helped me discover hackathons I wouldn't have found otherwise. Highly recommend!"</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#00E5FF,#2EC4A0)" }}>AK</div><div className="reviewer-info"><h4>Aditya Kumar</h4><span>Open Source Contributor | DTU</span></div></div></div>
                  <div className="review-card"><p>"I found the ML challenges very engaging and useful for applying what I learned in class. It helped me get some attention during internship applications."</p><div className="reviewer"><div className="reviewer-avatar">NV</div><div className="reviewer-info"><h4>Neha Verma</h4><span>AI Research Intern | IIIT Hyderabad</span></div></div></div>
                </div>
                <div className="review-track">
                  <div className="review-card"><p>"Recommended this platform to our entire design club — onboarding was super easy, took less than 10 minutes to register the whole team."</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#80AAFF,#0055FF)" }}>MI</div><div className="reviewer-info"><h4>Meera Iyer</h4><span>Product Design Lead | IIIT Bangalore</span></div></div></div>
                  <div className="review-card"><p>"Set up took literally 5 minutes. The platform is very intuitive and quick — helped me discover hackathons I wouldn't have found otherwise. Highly recommend!"</p><div className="reviewer"><div className="reviewer-avatar" style={{ background: "linear-gradient(135deg,#00E5FF,#2EC4A0)" }}>AK</div><div className="reviewer-info"><h4>Aditya Kumar</h4><span>Open Source Contributor | DTU</span></div></div></div>
                  <div className="review-card"><p>"I found the ML challenges very engaging and useful for applying what I learned in class. It helped me get some attention during internship applications."</p><div className="reviewer"><div className="reviewer-avatar">NV</div><div className="reviewer-info"><h4>Neha Verma</h4><span>AI Research Intern | IIIT Hyderabad</span></div></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="faq ix-stack-sec ix-sticky-card" id="faq">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <div className="eyebrow">Good to Know</div>
              <h2 className="color-white">FAQ</h2>
            </div>
          </div>
          <div className="faq-list reveal">
            <div className="faq-item open">
              <button className="faq-q">Who can register for InspireX?<span className="plus"></span></button>
              <div className="faq-a"><p>Any student is welcome — this isn't limited to a single college or branch. Update this once your registration policy is final.</p></div>
            </div>
            <div className="faq-item">
              <button className="faq-q">Is there a registration fee?<span className="plus"></span></button>
              <div className="faq-a"><p>Add your fee details here, or state clearly that entry is 100/- for this edition.</p></div>
            </div>
            <div className="faq-item">
              <button className="faq-q">Will certificates be provided?<span className="plus"></span></button>
              <div className="faq-a"><p>Yes — all registered attendees who check in on the day receive a participation certificate.</p></div>
            </div>
            <div className="faq-item">
              <button className="faq-q">Where do I get updates before the event?<span className="plus"></span></button>
              <div className="faq-a"><p>Follow Connect Club's official channels linked in the footer for speaker reveals and schedule updates.</p></div>
            </div>
            <div className="faq-item">
              <button className="faq-q">Can I attend if I'm from a different college?<span className="plus"></span></button>
              <div className="faq-a"><p>Yes — InspireX is open to students from all institutions. Bring your student ID and your confirmation email on the day.</p></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
