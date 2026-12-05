import Icon from './Icon.jsx';

export default function Header({ profile, sections, active }) {
  return (
    <>
      <header className="topbar">
        <div className="topbar__inner shell">
          <a className="brand" href="#home" aria-label={`${profile.fullName}, на главную`}>
            {profile.name}
            <span className="brand__dot" aria-hidden="true" />
          </a>

          <nav className="topnav" aria-label="Разделы">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
                {s.label}
              </a>
            ))}
          </nav>

          <div className="cv">
            <a className="cv__open" href={profile.cv.href} target="_blank" rel="noopener noreferrer">
              Резюме
            </a>
            <a className="cv__download" href={profile.cv.href} download={profile.cv.fileName} aria-label="Скачать резюме (PDF)" title="Скачать PDF">
              <Icon name="download" size={18} />
            </a>
          </div>
        </div>
      </header>

      <nav className="dock" aria-label="Разделы">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
            <Icon name={s.icon} size={21} />
            <span>{s.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
