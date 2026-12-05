export default function Skills({ profile }) {
  return (
    <section id="skills" className="section section--tint">
      <div className="shell split">
        <h2 className="section__title">Навыки</h2>
        <div className="split__body">
          <div className="skills">
            {profile.skills.map((group) => (
              <div key={group.group} className="skills__row">
                <h3 className="skills__group">{group.group}</h3>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {profile.focus?.length > 0 && (
            <div className="focus">
              <h3 className="focus__title">{profile.focusTitle}</h3>
              <ul className="focus__list">
                {profile.focus.map((f) => (
                  <li key={f.area} className="focus__item">
                    <span className="focus__area">{f.area}</span>
                    <strong className="focus__name">{f.name}</strong>
                    <span className="focus__text">{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
