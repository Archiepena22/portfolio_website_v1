import SectionKicker from './SectionKicker'

function EducationSection({ education }) {
  return (
    <section className="education" id="education">
      <div className="education__intro">
        <SectionKicker>Education</SectionKicker>
        <h2>Academic background aligned with Information Technology.</h2>
      </div>
      <div className="education__grid">
        {education.map((item) => (
          <article key={item.school} className="education-card">
            <p className="education-card__level">{item.level}</p>
            <h3>{item.school}</h3>
            <p className="education-card__location">{item.location}</p>
            {item.achievement ? <p className="education-card__achievement">{item.achievement}</p> : null}
          </article>
        ))}
      </div>
    </section>
  )
}

export default EducationSection
