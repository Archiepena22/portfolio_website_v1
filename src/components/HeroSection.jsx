import MetricStrip from './MetricStrip'
import Navigation from './Navigation'
import SectionKicker from './SectionKicker'

function HeroSection({ image, metrics, navigationLinks }) {
  return (
    <section className="hero">
      <header className="hero__header">
        <div className="hero__identity">
          <span className="hero__badge">Portfolio 2026</span>
          <p className="hero__name">Archie Pena</p>
        </div>

        <Navigation links={navigationLinks} className="hero__nav" label="Main navigation" />
      </header>

      <div className="hero__body">
        <div className="hero__lead">
          <SectionKicker>BSIT32E2 / Information Technology</SectionKicker>
          <h1>IT-focused portfolio built for clarity, reliability, and real-world impact.</h1>
          <p className="hero__summary">
            I build academic projects that emphasize system thinking, clean UI structure, and
            dependable user experiences. The goal is to deliver solutions that feel organized and
            practical.
          </p>

          <div className="hero__actions">
            <a href="#work" className="action action--primary">
              Explore Projects
            </a>
            <a href="#contact" className="action action--secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero__aside">
          <div className="portrait-card">
            <img src={image} alt="Archie Pena portrait" />
            <div className="portrait-card__caption">
              <span>Visual UI</span>
              <span>Responsive Layouts</span>
            </div>
          </div>

          <div className="metrics-stack">
            {metrics.map((metric) => (
              <MetricStrip key={metric.label} value={metric.value} label={metric.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
