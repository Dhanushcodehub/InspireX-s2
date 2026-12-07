import { useEffect, useRef } from 'react';
import brainImg from '../assets/brain.png';
import './BrainNetwork.css';

const ideas = [
  {
    id: 'ai',
    index: '01',
    title: 'AI & Automation',
    desc: 'Master future toolchains',
    points: ['Future-ready workflows', 'Ship faster with intelligent tools'],
    accent: '#4d8dff',
    x: 'clamp(-520px, -31vw, -270px)',
    y: 'clamp(-250px, -12vw, -110px)',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    id: 'ux',
    index: '02',
    title: 'UI/UX Innovation',
    desc: 'Design human-centric tech',
    points: ['Human-first product thinking', 'Turn insight into interaction'],
    accent: '#b66dff',
    x: 'clamp(270px, 31vw, 520px)',
    y: 'clamp(-250px, -12vw, -110px)',
    icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  },
  {
    id: 'scale',
    index: '03',
    title: 'Startup Scaling',
    desc: 'Build products that grow',
    points: ['Validate, launch, iterate', 'Build systems that can grow'],
    accent: '#20c9a5',
    x: 'clamp(-520px, -31vw, -270px)',
    y: 'clamp(24px, 4vw, 72px)',
    icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
  },
  {
    id: 'deep',
    index: '04',
    title: 'Deep Tech',
    desc: 'Explore the bleeding edge',
    points: ['Explore emerging frontiers', 'Think beyond the obvious'],
    accent: '#00d9ee',
    x: 'clamp(270px, 31vw, 520px)',
    y: 'clamp(24px, 4vw, 72px)',
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  },
];

export default function BrainNetwork() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const cards = Array.from(section.querySelectorAll('.brain-idea'));
    const brainCenter = section.querySelector('.brain-center-container');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isMobile = window.matchMedia('(max-width: 760px)').matches;
    let frameId = 0;
    let cardMotion = [];

    const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const reveal = (value, start, end) => clamp((value - start) / (end - start));

    const calculateCardMotion = () => {
      if (!brainCenter) return;

      const brainRect = brainCenter.getBoundingClientRect();
      const brainPoint = {
        x: brainRect.left + (brainRect.width / 2),
        y: brainRect.top + (brainRect.height / 2),
      };

      cardMotion = cards.map((card) => {
        card.style.transform = isMobile
          ? 'translateY(0) scale(1)'
          : 'translate(-50%, -50%) translate(var(--idea-x), var(--idea-y)) scale(1)';

        const rect = card.getBoundingClientRect();
        const cardPoint = {
          x: rect.left + (rect.width / 2),
          y: rect.top + (rect.height / 2),
        };

        return {
          desktopX: cardPoint.x - brainPoint.x,
          desktopY: cardPoint.y - brainPoint.y,
          mobileX: brainPoint.x - cardPoint.x,
          mobileY: brainPoint.y - cardPoint.y,
        };
      });
    };

    const setCardProgress = (card, progress, motion, mobile) => {
      const scale = (0.56 + (progress * 0.44)).toFixed(3);
      const opacity = (0.08 + (progress * 0.92)).toFixed(3);
      const blur = ((1 - progress) * 5).toFixed(2);

      card.style.opacity = opacity;
      card.style.filter = `blur(${blur}px)`;
      card.style.transform = mobile
        ? `translate(${(motion.mobileX * (1 - progress)).toFixed(2)}px, ${(motion.mobileY * (1 - progress)).toFixed(2)}px) scale(${scale})`
        : `translate(-50%, -50%) translate(${(motion.desktopX * progress).toFixed(2)}px, ${(motion.desktopY * progress).toFixed(2)}px) scale(${scale})`;
    };

    const update = () => {
      frameId = 0;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const startLine = viewportHeight * 0.86;
      const endLine = viewportHeight * 0.2;
      const progress = clamp((startLine - rect.top) / (rect.height + startLine - endLine));
      const sectionIsVisible = progress > 0;

      cards.forEach((card, index) => {
        const cardProgress = prefersReducedMotion
          ? Number(sectionIsVisible)
          : reveal(progress, 0.23, 0.50);
        const easedProgress = 1 - Math.pow(1 - cardProgress, 3);
        setCardProgress(card, easedProgress, cardMotion[index], isMobile);
      });
    };

    const requestUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      const nextIsMobile = window.matchMedia('(max-width: 760px)').matches;

      if (nextIsMobile !== isMobile) {
        isMobile = nextIsMobile;
        calculateCardMotion();
      }

      requestUpdate();
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', handleResize);
    calculateCardMotion();
    requestUpdate();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="brain-network-wrapper ix-stack-sec ix-sticky-card" aria-labelledby="brain-network-title">
      <div className="brain-network-stage">
        <header className="brain-section-header">
          <div className="brain-kicker"><span></span>THE IDEA ENGINE</div>
          <h2 id="brain-network-title">What You'll <span>Learn</span></h2>
          <p>Four core pillars to elevate your career.</p>
        </header>

        <div className="brain-visual">
          <div className="brain-aura brain-aura-one"></div>
          <div className="brain-aura brain-aura-two"></div>
          <div className="brain-orbits" aria-hidden="true">
            <i className="brain-orbit brain-orbit-one"></i>
            <i className="brain-orbit brain-orbit-two"></i>
            <i className="brain-orbit brain-orbit-three"></i>
          </div>
          <div className="brain-particles" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i><i></i>
          </div>

          <div className="brain-idea-list">
            {ideas.map((idea) => (
              <article
                key={idea.id}
                className={`brain-idea brain-idea-${idea.id}`}
                style={{
                  '--idea-x': idea.x,
                  '--idea-y': idea.y,
                  '--idea-accent': idea.accent,
                }}
              >
                <div className="brain-idea-card">
                  <span className="brain-idea-number" aria-hidden="true">{idea.index}</span>
                  <div className="brain-idea-card-content">
                    <div className="brain-idea-topline">
                      <span className="brain-idea-label">PILLAR {idea.index}</span>
                      <div className="brain-idea-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={idea.icon} />
                        </svg>
                      </div>
                    </div>
                    <h3>{idea.title}</h3>
                    <p>{idea.desc}</p>
                    <ul className="brain-idea-points">
                      {idea.points.map((point) => (
                        <li key={point}>
                          <span aria-hidden="true">+</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="brain-center-container">
            <div className="brain-core-label"><span></span>IDEAS START HERE</div>
            <img src={brainImg?.src || brainImg} alt="A glowing idea-generating brain" className="brain-image" />
          </div>
        </div>

        <div className="brain-section-footer">
          <span>Discover the thinking behind the work</span>
          <span className="brain-footer-dot"></span>
          <span>Season 02</span>
        </div>
      </div>
    </section>
  );
}
