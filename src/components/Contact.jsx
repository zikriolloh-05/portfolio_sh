import Icon from './Icon.jsx';

export default function Contact({ profile }) {
  const { email, links } = profile.contacts;
  return (
    <section id="contact" className="section contact">
      <div className="shell">
        <h2 className="section__title">Контакты</h2>
        <p className="contact__lead">{profile.contactLead}</p>
        <a className="contact__email" href={`mailto:${email}`}>
          {email}
        </a>

        <ul className="contact__links">
          {links.map((l) => (
            <li key={l.name}>
              <a href={l.url} target="_blank" rel="noopener noreferrer">
                <Icon name={l.icon} size={22} />
                <span className="contact__name">{l.name}</span>
                <span className="contact__handle">{l.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
