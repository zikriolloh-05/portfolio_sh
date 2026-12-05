import Picture from './Picture.jsx';
import Icon from './Icon.jsx';

export default function Hero({ profile }) {
  return (
    <section id="home" className="hero">
      <div className="hero__inner shell">
        <div className="hero__text">
          <p className="hero__hello">Привет, меня зовут</p>
          <h1 className="hero__name">
            <span>{profile.name}</span>
            <span className="hero__surname">{profile.surname}</span>
          </h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__lead">{profile.lead}</p>

          <div className="hero__actions">
            <a className="btn btn--solid" href="#contact">Связаться со мной</a>
            <a className="btn btn--line" href={`#${profile.projects?.length ? 'projects' : 'experience'}`}>
              {profile.projects?.length ? 'Смотреть проекты' : 'Смотреть опыт'}
            </a>
          </div>

          {profile.location && (
            <p className="hero__place">
              <Icon name="pin" size={16} />
              {profile.location}
            </p>
          )}
        </div>

        <figure className="portrait">
          <div className="portrait__frame">
            <Picture image={profile.photo} className="portrait__img" priority sizes="(max-width: 860px) 80vw, 420px" />
          </div>
        </figure>
      </div>
    </section>
  );
}
