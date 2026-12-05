import Picture from './Picture.jsx';
import Icon from './Icon.jsx';

export default function Projects({ items }) {
  return (
    <section id="projects" className="section">
      <div className="shell">
        <div className="section__head">
          <h2 className="section__title">Проекты</h2>
          <p className="section__note">Нажмите на скриншот, чтобы открыть работающую версию.</p>
        </div>

        <ul className="projects">
          {items.map((p) => (
            <li key={p.title} className="project">
              <a className="project__shot" href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Открыть демо: ${p.title}`}>
                <Picture image={p.image} className="project__img" sizes="(max-width: 700px) 92vw, 380px" />
              </a>
              <div className="project__body">
                <h3 className="project__title">{p.title}</h3>
                <p className="project__text">{p.text}</p>
                <ul className="chips chips--small">
                  {p.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="project__links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer">
                      <Icon name="external" size={16} /> Демо
                    </a>
                  )}
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noopener noreferrer">
                      <Icon name="github" size={16} /> Код
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
