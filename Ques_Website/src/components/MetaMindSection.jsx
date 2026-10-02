import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

const screenshots = [
  { name: 'home', position: 'analysis', width: 2880, height: 1624,
    sizes: '(max-width: 760px) calc(88vw - 28px), (max-width: 920px) 578px, (max-width: 1080px) 42vw, 550px' },
  { name: 'research', position: 'input', width: 2776, height: 1418,
    sizes: '(max-width: 760px) calc(62vw - 20px), (max-width: 920px) 403px, (max-width: 1080px) 29vw, 380px' },
  { name: 'strategies', position: 'result', width: 2758, height: 1474,
    sizes: '(max-width: 760px) calc(82vw - 26px), (max-width: 920px) 517px, (max-width: 1080px) 37vw, 490px' },
];

const revealTransition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

export default function MetaMindSection() {
  const { t } = useTranslation();

  return (
    <section className="metamind-section section-shell" aria-labelledby="metamind-title">
      <div className="product-showcase product-showcase--metamind">
        <motion.div
          className="product-artwork metamind-artwork"
          initial={{ opacity: 0, y: 52, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ ...revealTransition, duration: 1.05 }}
        >
          <div className="product-artwork__glow" aria-hidden="true" />
          {screenshots.map(({ name, position, width, height, sizes }) => (
            <div key={name} className={`product-shot product-shot--${position}`} style={{ aspectRatio: `${width} / ${height}` }}>
              <img
                src={`/products/metamind/screenshots/${name}-1440.webp`}
                srcSet={`/products/metamind/screenshots/${name}-720.webp 720w, /products/metamind/screenshots/${name}-1440.webp 1440w, /products/metamind/screenshots/${name}.webp ${width}w`}
                sizes={sizes}
                alt={t(`metamind_section.screenshot_${name}`)}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </motion.div>

        <motion.div
          className="product-showcase__copy"
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-12%' }}
          transition={revealTransition}
        >
          <div className="product-brand">
            <div>
              <h3 id="metamind-title">MetaMind</h3>
              <p>{t('metamind_section.tagline')}</p>
            </div>
          </div>
          <p className="product-description">{t('metamind_section.description')}</p>
          <a
            href="https://metamind.metasignalspro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="premium-link"
          >
            <span>{t('metamind_section.visit_website')}</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="metamind-partnership"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={revealTransition}
      >
        <p className="metamind-partnership__eyebrow">{t('metamind_section.collaboration_label')}</p>
        <h3 className="metamind-partnership__brands" aria-label={t('metamind_section.collaboration_title')}>
          <span className="metamind-partnership__ques">
            <img src="/brand/mark.ico" alt="" width="256" height="256" loading="lazy" decoding="async" />
            <span>Ques</span>
          </span>
          <span className="metamind-partnership__times" aria-hidden="true">×</span>
          <img
            className="metamind-partnership__msp"
            src="/partners/metasignalspro/logo.webp"
            alt="MetaSignalsPro"
            width="489"
            height="300"
            loading="lazy"
            decoding="async"
          />
        </h3>
        <p className="metamind-partnership__description">{t('metamind_section.collaboration_description')}</p>
        <a href="https://metasignalspro.com" target="_blank" rel="noopener noreferrer" className="premium-link">
          <span>{t('metamind_section.visit_partner')}</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
