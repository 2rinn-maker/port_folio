import { motion } from 'framer-motion'
import { transitionFooter, viewportOnce } from '../lib/motion'

export default function FooterSection() {
  return (
    <footer
      id="sec-4"
      className="footer-section"
      style={{
        background: '#0A0A14',
        boxSizing: 'border-box',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div className="work-wrap footer-section-inner">
        <div className="footer-section-grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={transitionFooter}
          >
            <p className="footer-brand">이수림</p>
            <p className="footer-role">Digital Marketing · Portfolio</p>
            <p className="footer-copy">© {new Date().getFullYear()} 이수림. All rights reserved.</p>
          </motion.div>

          <motion.div
            className="footer-contact-block"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...transitionFooter, delay: 0.06 }}
          >
            <div className="footer-contact-item">
              <p className="footer-label">EMAIL</p>
              <a className="footer-value" href="mailto:srinn404@gmail.com">
                srinn404@gmail.com
              </a>
            </div>
            <div className="footer-contact-item footer-contact-item--end">
              <p className="footer-label">PHONE</p>
              <a className="footer-value" href="tel:01099648186">
                010-9964-8186
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .footer-section {
          padding: clamp(20px, 3vw, 28px) 0;
        }
        @media (max-width: 900px) {
          .footer-section {
            /* 하단 플로팅 네비·safe-area까지 동일 배경(#0A0A14)으로 덮음 */
            padding-bottom: calc(
              clamp(20px, 3vw, 28px) + 68px + env(safe-area-inset-bottom, 0px)
            );
          }
        }
        .footer-section-inner {
          max-width: 100%;
        }
        .footer-section-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px 32px;
        }
        .footer-brand {
          font-size: 18px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.02em;
          margin: 0 0 4px;
        }
        .footer-role {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.45);
          margin: 0 0 10px;
          letter-spacing: 0.04em;
          font-family: var(--font-en), system-ui, sans-serif;
        }
        .footer-copy {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.32);
          margin: 0;
        }
        .footer-contact-block {
          display: flex;
          flex-wrap: wrap;
          gap: 28px 40px;
          justify-content: flex-end;
          margin-left: auto;
        }
        .footer-contact-item--end {
          text-align: right;
        }
        .footer-label {
          font-size: 8px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.3);
          margin-bottom: 4px;
          font-family: var(--font-en), system-ui, sans-serif;
        }
        .footer-value {
          font-size: 13px;
          font-weight: 600;
          color: #fff;
          text-decoration: none;
          display: inline-block;
        }
        .footer-value:hover {
          text-decoration: underline;
        }
        @media (max-width: 640px) {
          .footer-section-grid {
            flex-direction: column;
          }
          .footer-contact-block {
            margin-left: 0;
            justify-content: flex-start;
          }
          .footer-contact-item--end {
            text-align: left;
          }
          .footer-value {
            padding: 8px 0;
            min-height: 50px;
            display: inline-flex;
            align-items: center;
            box-sizing: border-box;
          }
        }
      `}</style>
    </footer>
  )
}
