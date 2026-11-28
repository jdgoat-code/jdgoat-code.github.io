import Section from './Section.jsx'
import ContactForm from './ContactForm.jsx'
import { links } from '../data/siteData.js'

function ContactItem({ label, href, display }) {
  return (
    <li className="contact__item">
      <span className="contact__label">{label}</span>
      {href ? (
        <a
          href={href}
          className="link"
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {display}
        </a>
      ) : (
        <span className="contact__missing">Coming soon</span>
      )}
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
            <ContactItem label="GitHub" href={links.github} display="github.com/jdgoat-code" />
            <ContactItem
              label="LinkedIn"
              href={links.linkedin}
              display="linkedin.com/in/justin-vergara"
            />
            <ContactItem
              label="Email"
              href={links.email ? `mailto:${links.email}` : ''}
              display={links.email}
            />
          </ul>
        </div>

        <ContactForm />
      </div>
    </Section>
  )
}
