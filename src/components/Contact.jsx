import Section from './Section.jsx'
import ContactForm from './ContactForm.jsx'
import { links } from '../data/siteData.js'

// A whole row you can click: opens the profile in a new tab.
function ContactLink({ label, href, display }) {
  return (
    <li className="contact__item contact__item--link">
      <a href={href} className="contact__row" target="_blank" rel="noopener noreferrer">
        <span className="contact__label">{label}</span>
        <span className="contact__value">
          {display} <span className="contact__arrow" aria-hidden="true">↗</span>
        </span>
      </a>
    </li>
  )
}

// Plain text row (not a link), e.g. the email address.
function ContactText({ label, value }) {
  return (
    <li className="contact__item">
      <span className="contact__label">{label}</span>
      <span className="contact__value contact__value--plain">{value || 'Coming soon'}</span>
    </li>
  )
}

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      {/* Two columns on desktop: links on the left, form on the right */}
      <div className="contact-grid">
        <div className="contact-info">
          <p className="prose">
            I'd love to hear from you. Reach out through any of the links below, or send
            me a message using the form.
          </p>
          <ul className="contact">
            <ContactLink label="GitHub" href={links.github} display="github.com/jdgoat-code" />
            <ContactLink
              label="LinkedIn"
              href={links.linkedin}
              display="linkedin.com/in/justin-vergara"
            />
            <ContactText label="Email" value={links.email} />
          </ul>
        </div>

        <ContactForm />
      </div>
    </Section>
  )
}
