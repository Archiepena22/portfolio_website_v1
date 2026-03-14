import ContactLinks from './ContactLinks'
import SectionKicker from './SectionKicker'

function ContactSection() {
  return (
    <section className="contact-panel" id="contact">
      <div className="contact-panel__copy">
        <SectionKicker>Contact</SectionKicker>
        <h2>Ready for better-looking web outputs.</h2>
      </div>

      <ContactLinks />
    </section>
  )
}

export default ContactSection
