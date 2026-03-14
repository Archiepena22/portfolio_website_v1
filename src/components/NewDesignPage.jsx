import './NewDesign.css'

function NewDesignPage() {
  return (
    <div className="studio">
      <div className="studio__orb studio__orb--one" aria-hidden="true" />
      <div className="studio__orb studio__orb--two" aria-hidden="true" />
      <div className="studio__grid" aria-hidden="true" />

      <header className="studio__topbar">
        <div className="studio__brand">
          <span className="studio__mark">S</span>
          <div>
            <p className="studio__name">Student Studio</p>
            <p className="studio__tag">Campus Projects</p>
          </div>
        </div>
        <nav className="studio__nav">
          <a href="#studio-work">Projects</a>
          <a href="#studio-services">Skills</a>
          <a href="#studio-pricing">Plans</a>
          <a href="#studio-insights">Highlights</a>
          <a className="studio__cta" href="#studio-contact">Join a team</a>
        </nav>
      </header>

      <main className="studio__main">
        <section className="studio-hero" id="studio-top">
          <div className="studio-hero__content">
            <p className="studio-eyebrow studio-reveal" style={{ '--delay': '0.1s' }}>
              Student-made websites and class projects
            </p>
            <h1 className="studio-reveal" style={{ '--delay': '0.2s' }}>
              Friendly, simple, and clean web experiences for school work.
            </h1>
            <p className="studio-hero__lead studio-reveal" style={{ '--delay': '0.3s' }}>
              Built with teamwork, clear layouts, and easy navigation so classmates and
              teachers can understand the project quickly.
            </p>
            <div className="studio-hero__actions studio-reveal" style={{ '--delay': '0.4s' }}>
              <button className="studio-btn studio-btn--primary">View sample work</button>
              <button className="studio-btn studio-btn--ghost">Meet the team</button>
            </div>
            <div className="studio-hero__meta studio-reveal" style={{ '--delay': '0.5s' }}>
              <span>Typical build: 2-3 weeks</span>
              <span>Course-ready documentation</span>
              <span>Based in Manila campus</span>
            </div>
          </div>
          <div className="studio-hero__panel studio-reveal" style={{ '--delay': '0.35s' }}>
            <div className="studio-panel">
              <p className="studio-panel__label">Latest class project</p>
              <h3>Student Hub</h3>
              <p className="studio-panel__copy">
                A student portal with schedules, reminders, and simple announcements.
              </p>
              <div className="studio-panel__metrics">
                <div>
                  <strong>3</strong>
                  <span>Modules</span>
                </div>
                <div>
                  <strong>2.0s</strong>
                  <span>Load time</span>
                </div>
                <div>
                  <strong>14</strong>
                  <span>Days</span>
                </div>
              </div>
            </div>
            <div className="studio-panel studio-panel--light">
              <p className="studio-panel__label">Next team slot</p>
              <h3>Next semester</h3>
              <p className="studio-panel__copy">
                Form a group and we will map the project plan for the term.
              </p>
              <button className="studio-btn studio-btn--primary">Reserve a slot</button>
            </div>
          </div>
        </section>

        <section className="studio-strip" id="studio-work">
          <div className="studio-strip__item studio-reveal" style={{ '--delay': '0.1s' }}>
            <p>Featured subjects</p>
            <h4>Web Dev, Systems, Networking</h4>
          </div>
          <div className="studio-strip__item studio-reveal" style={{ '--delay': '0.2s' }}>
            <p>Built with</p>
            <h4>HTML, CSS, JavaScript, React</h4>
          </div>
          <div className="studio-strip__item studio-reveal" style={{ '--delay': '0.3s' }}>
            <p>Teamwork</p>
            <h4>Group projects and pair coding</h4>
          </div>
        </section>

        <section className="studio-section" id="studio-services">
          <div className="studio-section__intro">
            <p className="studio-eyebrow">Skills</p>
            <h2>Everything needed for student-ready projects.</h2>
            <p>
              We practice planning, design, and development with clear deliverables
              for school requirements.
            </p>
          </div>
          <div className="studio-cards">
            {[
              {
                title: 'Project planning',
                copy: 'Scope, timeline, and task breakdown for the semester.',
              },
              {
                title: 'UI/UX design',
                copy: 'Wireframes, color choices, and layout flow.',
              },
              {
                title: 'Frontend builds',
                copy: 'Responsive pages that pass class demos.',
              },
              {
                title: 'Documentation',
                copy: 'Write-ups, diagrams, and presentation materials.',
              },
            ].map((item, index) => (
              <article
                className="studio-card studio-reveal"
                style={{ '--delay': `${0.15 + index * 0.1}s` }}
                key={item.title}
              >
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="studio-section" id="studio-insights">
          <div className="studio-section__intro">
            <p className="studio-eyebrow">Highlights</p>
            <h2>Quick wins and results from recent school builds.</h2>
          </div>
          <div className="studio-case-grid">
            {[
              {
                title: 'Campus Helpdesk',
                tag: 'IT Service',
                stat: 'Faster tickets',
                copy: 'Organized service requests with clearer response tracking.',
              },
              {
                title: 'Study Planner',
                tag: 'Productivity',
                stat: 'Better focus',
                copy: 'Weekly plans with reminders and simple progress checks.',
              },
              {
                title: 'Event Microsite',
                tag: 'School Event',
                stat: 'Easy signups',
                copy: 'Clear landing page for announcements and registration.',
              },
            ].map((item, index) => (
              <article
                className="studio-case-card studio-reveal"
                style={{ '--delay': `${0.1 + index * 0.12}s` }}
                key={item.title}
              >
                <div>
                  <p className="studio-case-card__tag">{item.tag}</p>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
                <div className="studio-case-card__stat">{item.stat}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="studio-section studio-testimonials">
          <div className="studio-testimonial studio-reveal" style={{ '--delay': '0.2s' }}>
            <p>
              "The layout was easy to follow and made our defense smoother."
            </p>
            <div>
              <strong>Mira L.</strong>
              <span>Classmate reviewer</span>
            </div>
          </div>
          <div className="studio-testimonial studio-reveal" style={{ '--delay': '0.35s' }}>
            <p>
              "The project looked clean and was easy to present to our professor."
            </p>
            <div>
              <strong>Julian P.</strong>
              <span>Team lead</span>
            </div>
          </div>
        </section>

        <section className="studio-section" id="studio-pricing">
          <div className="studio-section__intro">
            <p className="studio-eyebrow">Plans</p>
            <h2>Pick a plan that matches your class project.</h2>
          </div>
          <div className="studio-pricing-grid">
            <article className="studio-price-card studio-reveal" style={{ '--delay': '0.15s' }}>
              <h3>Starter</h3>
              <p>Single-page project.</p>
              <h4>Week 1-2</h4>
              <ul>
                <li>Simple layout</li>
                <li>Basic content</li>
                <li>Responsive build</li>
              </ul>
              <button className="studio-btn studio-btn--ghost">Choose plan</button>
            </article>
            <article className="studio-price-card studio-price-card--featured studio-reveal" style={{ '--delay': '0.25s' }}>
              <div className="studio-price-card__badge">Most popular</div>
              <h3>Semester build</h3>
              <p>Multi-page project.</p>
              <h4>Week 1-8</h4>
              <ul>
                <li>All starter items</li>
                <li>Forms and interactivity</li>
                <li>Documentation pack</li>
              </ul>
              <button className="studio-btn studio-btn--primary">Join this plan</button>
            </article>
            <article className="studio-price-card studio-reveal" style={{ '--delay': '0.35s' }}>
              <h3>Capstone</h3>
              <p>Full system project.</p>
              <h4>Week 1-16</h4>
              <ul>
                <li>Research & planning</li>
                <li>Full build & testing</li>
                <li>Final presentation</li>
              </ul>
              <button className="studio-btn studio-btn--ghost">Choose plan</button>
            </article>
          </div>
        </section>

        <section className="studio-section studio-cta" id="studio-contact">
          <div className="studio-cta__content studio-reveal" style={{ '--delay': '0.2s' }}>
            <h2>Ready to build your next class project?</h2>
            <p>
              Share your project idea and we will help plan the features and timeline.
            </p>
          </div>
          <form className="studio-cta__form studio-reveal" style={{ '--delay': '0.3s' }}>
            <input type="text" placeholder="Name" aria-label="Name" />
            <input type="email" placeholder="Email" aria-label="Email" />
            <input type="text" placeholder="Project idea" aria-label="Project idea" />
            <button className="studio-btn studio-btn--primary" type="submit">
              Send idea
            </button>
          </form>
        </section>
      </main>

      <footer className="studio-footer">
        <div>
          <strong>Student Studio</strong>
          <p>Building friendly, easy-to-present student projects.</p>
        </div>
        <div className="studio-footer__links">
          <a href="#studio-services">Skills</a>
          <a href="#studio-work">Projects</a>
          <a href="#studio-pricing">Plans</a>
          <a href="#studio-contact">Contact</a>
        </div>
        <p className="studio-footer__note">(c) 2026 Student Studio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default NewDesignPage
