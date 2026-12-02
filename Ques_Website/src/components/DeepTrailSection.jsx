import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

const screenshots = [
  {
    name: 'home',
    position: 'analysis',
    sizes: '(max-width: 760px) 84vw, (max-width: 920px) min(76vw, 578px), min(46vw, 550px)',
  },
  {
    name: 'features',
    position: 'input',
    sizes: '(max-width: 760px) 59vw, (max-width: 920px) min(53vw, 403px), min(32vw, 385px)',
  },
  {
    name: 'map',
    position: 'result',
    sizes: '(max-width: 760px) 78vw, (max-width: 920px) min(68vw, 517px), min(41vw, 492px)',
  },
];

const screenshotPath = '/products/deeptrail/screenshots';
const revealTransition = { duration: 0.45, ease: [0.16, 1, 0.3, 1] };

export default function DeepTrailSection() {
  const { t } = useTranslation();

  useEffect(() => {
    // A client-rendered page may mount after the browser handles the initial fragment.
    if (window.location.hash === '#deeptrail' && window.scrollY === 0) {
      document.getElementById('deeptrail')?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  return (
    <section id="deeptrail" className="deeptrail-section section-shell" aria-labelledby="deeptrail-title">
      <div className="product-showcase">
        <motion.div
          className="product-showcase__copy"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-12%' }}
          transition={revealTransition}
        >
          <div className="product-brand">
            <span className="product-brand__mark">
              <img
                src="/products/deeptrail/mark.webp"
                alt=""
                width="96"
                height="116"
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h3 id="deeptrail-title">DeepTrail</h3>
              <p>{t('deeptrail_section.tagline')}</p>
            </div>
          </div>
          <p className="product-description">{t('deeptrail_section.description')}</p>
          <a href="https://deeptrail.io/" target="_blank" rel="noopener noreferrer" className="premium-link">
            <span>{t('deeptrail_section.visit_website')}</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </motion.div>

        <div className="product-artwork deeptrail-artwork">
          <div className="product-artwork__glow" aria-hidden="true" />
          {screenshots.map(({ name, position, sizes }) => (
            <div key={name} className={`product-shot product-shot--${position}`}>
              <img
                src={`${screenshotPath}/${name}-1440.webp`}
                srcSet={`${screenshotPath}/${name}-720.webp 720w, ${screenshotPath}/${name}-1440.webp 1440w`}
                sizes={sizes}
                alt={t(`deeptrail_section.screenshot_${name}`)}
                width="1440"
                height="811"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
