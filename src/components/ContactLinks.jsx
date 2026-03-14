const contactItems = [
  {
    href: 'mailto:penaarchie000@gmail.com',
    label: 'penaarchie000@gmail.com',
  },
  {
    href: 'https://github.com/Archiepena22',
    label: 'github.com/Archiepena22',
    external: true,
  },
]

function ContactLinks() {
  return (
    <div className="contact-panel__links">
      {contactItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
        >
          {item.label}
        </a>
      ))}
    </div>
  )
}

export default ContactLinks
